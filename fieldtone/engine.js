/**
 * Local-only photo grading; no networking or storage.
 *
 * Contract:
 *   const engine = new PhotoEngine(path => { /* update badge / rerender *\/ });
 *   engine.setSource(canvas); // caller has already resized to <= 2048px
 *   const result = engine.render('field', 0.8); // synchronous DOM canvas
 *
 * Treat the source canvas as immutable until the next setSource() call. Call
 * setSource() again even for same-canvas content changes. Each render returns
 * the SAME persistent 2D output canvas; the next render replaces its pixels.
 * Invoke result.toBlob(callback) before another render: the browser snapshots
 * pixels at invocation, so that export survives later renders or GPU loss.
 * Strength zero is an ungraded canvas copy, including alpha. Canvas colour
 * management / premultiplication may introduce normal browser rounding for
 * translucent pixels. Do not modify the output canvas or its context state.
 *
 * onPathChange receives only 'WebGL' or 'CPU'. Notifications are microtask-
 * deferred and coalesced so they cannot re-enter a synchronous render. On GPU
 * context loss the engine permanently switches to CPU and notifies the caller;
 * the caller should rerender its current preset/strength in that callback.
 * Initial path selection also notifies. Ordinary CPU/GPU failures fall back
 * locally; a tainted/unreadable source still raises the browser security error.
 */

const GRADES = Object.freeze({
  field: Object.freeze({
    saturation: 0.72, contrast: 1.08, curve: 0.22, black: 0.022, white: 0.985,
    bias: [0.018, 0.008, -0.006],
    shadows: [-0.025, 0.008, 0.020],
    highlights: [0.048, 0.018, -0.036],
    foliage: [0.115, -0.012, -0.060],
  }),
  chrome: Object.freeze({
    saturation: 1.18, contrast: 1.15, curve: 0.30, black: 0.008, white: 1.0,
    bias: [-0.010, 0.000, 0.018],
    shadows: [-0.032, -0.006, 0.026],
    highlights: [0.004, 0.010, 0.023],
    foliage: [-0.015, 0.000, 0.006],
  }),
  mono: Object.freeze({
    saturation: 0.0, contrast: 1.13, curve: 0.32, black: 0.018, white: 0.965,
    bias: [0.000, 0.000, 0.000],
    shadows: [0.000, 0.000, 0.000],
    highlights: [0.000, 0.000, 0.000],
    foliage: [0.000, 0.000, 0.000],
  }),
  fade: Object.freeze({
    saturation: 0.68, contrast: 0.86, curve: 0.10, black: 0.095, white: 0.96,
    bias: [0.014, 0.005, -0.010],
    shadows: [0.028, 0.004, -0.025],
    highlights: [0.042, 0.017, -0.018],
    foliage: [0.000, 0.000, 0.000],
  }),
});

const VERTEX_SHADER = `
attribute vec2 aPosition;
attribute vec2 aUV;
varying vec2 vUV;
void main() {
  vUV = aUV;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUV;
uniform sampler2D uSource;
uniform float uStrength;
uniform float uSaturation;
uniform float uContrast;
uniform float uCurve;
uniform float uBlack;
uniform float uWhite;
uniform vec3 uBias;
uniform vec3 uShadows;
uniform vec3 uHighlights;
uniform vec3 uFoliage;
void main() {
  vec4 source = texture2D(uSource, vUV);
  vec3 original = source.rgb;
  float luma = dot(original, vec3(0.2126, 0.7152, 0.0722));
  float shadow = (1.0 - luma) * (1.0 - luma);
  float highlight = luma * luma;
  float foliage = clamp((original.g - (original.r + original.b) * 0.5) * 3.5, 0.0, 1.0);
  vec3 grade = mix(vec3(luma), original, uSaturation)
    + uBias + uShadows * shadow + uHighlights * highlight + uFoliage * foliage;
  grade = clamp((grade - 0.5) * uContrast + 0.5, 0.0, 1.0);
  grade = mix(grade, grade * grade * (3.0 - 2.0 * grade), uCurve);
  grade = clamp(uBlack + (uWhite - uBlack) * grade, 0.0, 1.0);
  gl_FragColor = vec4(mix(original, grade, uStrength), source.a);
}`;

const LUT_SIZE = 4096;
const TONE_LUTS = new Map();
const defer = typeof queueMicrotask === 'function'
  ? queueMicrotask
  : callback => Promise.resolve().then(callback);

// The tone LUT interpolates the same polynomial used in GLSL. All other CPU
// operations use scalar coefficients, with no per-pixel arrays or objects.
function toneLUT(preset) {
  if (TONE_LUTS.has(preset)) return TONE_LUTS.get(preset);
  const grade = GRADES[preset];
  const table = new Float32Array(LUT_SIZE + 1);
  for (let i = 0; i <= LUT_SIZE; i += 1) {
    const x = i / LUT_SIZE;
    const film = x + grade.curve * (x * x * (3 - 2 * x) - x);
    table[i] = grade.black + (grade.white - grade.black) * film;
  }
  TONE_LUTS.set(preset, table);
  return table;
}

function sampleTone(table, x) {
  if (x <= 0) return table[0];
  if (x >= 1) return table[LUT_SIZE];
  const index = x * LUT_SIZE;
  const low = index | 0;
  return table[low] + (table[low + 1] - table[low]) * (index - low);
}

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function context2D(canvas, readFrequently = false) {
  const context = canvas.getContext('2d', { willReadFrequently: readFrequently });
  if (!context) throw new Error('A 2D canvas context is required for photo output.');
  return context;
}

export class PhotoEngine {
  constructor(onPathChange) {
    this._onPathChange = typeof onPathChange === 'function' ? onPathChange : null;
    this._path = null;
    this._notificationPending = false;
    this._source = null;
    this._width = 0;
    this._height = 0;
    this._sourcePixels = null;
    this._output = null;
    this._outputContext = null;
    this._outputImage = null;
    this._textureDirty = true;
    this._gl = null;
    this._glCanvas = null;
    this._program = null;
    this._buffer = null;
    this._texture = null;
    this._uniforms = null;
    this._position = -1;
    this._uv = -1;
    this._maxTextureSize = 0;
    this._maxViewport = null;
    this._initGL();
  }

  setSource(canvas) {
    if (!canvas || typeof canvas.getContext !== 'function'
      || !Number.isInteger(canvas.width) || !Number.isInteger(canvas.height)
      || canvas.width < 1 || canvas.height < 1) {
      throw new TypeError('setSource requires a nonempty canvas.');
    }
    this._source = canvas;
    this._width = canvas.width;
    this._height = canvas.height;
    this._sourcePixels = null;
    this._textureDirty = true;
    if (this._gl && (this._width > this._maxTextureSize
      || this._height > this._maxTextureSize
      || this._width > this._maxViewport[0]
      || this._height > this._maxViewport[1])) {
      this._disableGL();
    }
  }

  render(preset, strength = 1) {
    if (!this._source) throw new Error('Call setSource(canvas) before render().');
    if (!Object.prototype.hasOwnProperty.call(GRADES, preset)) {
      throw new RangeError(`Unknown photo preset: ${String(preset)}`);
    }
    const numericStrength = Number(strength);
    if (!Number.isFinite(numericStrength)) {
      throw new TypeError('Photo strength must be a finite number.');
    }
    const amount = Math.max(0, Math.min(1, numericStrength));
    if (!this._output) {
      this._output = makeCanvas(this._width, this._height);
      this._outputContext = context2D(this._output);
    } else if (this._output.width !== this._width || this._output.height !== this._height) {
      this._output.width = this._width;
      this._output.height = this._height;
      this._outputImage = null;
    }
    const output = this._output;
    const context = this._outputContext;

    // Bypass all grading and GPU round trips for an exact original copy.
    if (amount === 0) {
      this._copyToOutput(this._source);
      return output;
    }
    if (this._gl) {
      try {
        this._renderGL(GRADES[preset], amount);
        this._copyToOutput(this._glCanvas);
        // Output is 2D, independent of GPU drawing-buffer lifetime/context
        // loss. Calling toBlob before the next render snapshots these pixels.
        if (this._gl.isContextLost()) throw new Error('GPU context was lost.');
        return output;
      } catch (_) {
        this._disableGL();
        // The output might have partial GPU pixels. CPU putImageData replaces
        // every pixel, including alpha, rather than compositing over them.
      }
    }
    this._renderCPU(context, preset, amount);
    return output;
  }

  _copyToOutput(source) {
    const context = this._outputContext;
    // Copy replaces transparent pixels as well as opaque ones: a prior render
    // must never show through the next image's alpha. No clear allocation.
    context.globalCompositeOperation = 'copy';
    try {
      context.drawImage(source, 0, 0);
    } finally {
      context.globalCompositeOperation = 'source-over';
    }
  }

  _setPath(path, force = false) {
    const changed = path !== this._path;
    this._path = path;
    if ((!changed && !force) || !this._onPathChange || this._notificationPending) return;
    this._notificationPending = true;
    defer(() => {
      this._notificationPending = false;
      this._onPathChange(this._path);
    });
  }

  _initGL() {
    try {
      const canvas = makeCanvas(1, 1);
      this._glCanvas = canvas;
      canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        // Permanent local fallback, rather than depending on GPU restoration.
        // _setPath's microtask is the caller's signal to rerender the current UI.
        this._disableGL(true);
      });
      const gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
      if (!gl) throw new Error('WebGL is unavailable.');
      this._gl = gl;
      this._maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      this._maxViewport = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
      const vertex = this._compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
      let fragment = null;
      try {
        fragment = this._compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        const program = gl.createProgram();
        if (!program) throw new Error('GPU program allocation failed.');
        this._program = program;
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(gl.getProgramInfoLog(program) || 'GPU program link failed.');
        }
      } finally {
        gl.deleteShader(vertex);
        if (fragment) gl.deleteShader(fragment);
      }
      this._buffer = gl.createBuffer();
      this._texture = gl.createTexture();
      if (!this._buffer || !this._texture) throw new Error('GPU allocation failed.');
      gl.bindBuffer(gl.ARRAY_BUFFER, this._buffer);
      // Full-screen triangle strip; flip the DOM upload so UV (0,0) is the
      // image's lower-left, preserving top/bottom orientation in the output.
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1, 0, 0,
         1, -1, 1, 0,
        -1,  1, 0, 1,
         1,  1, 1, 1,
      ]), gl.STATIC_DRAW);
      this._position = gl.getAttribLocation(this._program, 'aPosition');
      this._uv = gl.getAttribLocation(this._program, 'aUV');
      if (this._position < 0 || this._uv < 0) throw new Error('GPU attributes unavailable.');
      const uniforms = {};
      for (const name of ['Source', 'Strength', 'Saturation', 'Contrast', 'Curve',
        'Black', 'White', 'Bias', 'Shadows', 'Highlights', 'Foliage']) {
        uniforms[name] = gl.getUniformLocation(this._program, `u${name}`);
        if (uniforms[name] === null) throw new Error('GPU uniforms unavailable.');
      }
      this._uniforms = uniforms;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this._texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.DITHER);
      if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) {
        throw new Error('GPU initialization failed.');
      }
      this._setPath('WebGL');
    } catch (_) {
      this._disableGL();
    }
  }

  _compileShader(type, source) {
    const gl = this._gl;
    const shader = gl.createShader(type);
    if (!shader) throw new Error('GPU shader allocation failed.');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message || 'GPU shader compilation failed.');
    }
    return shader;
  }

  _disableGL(forceNotify = false) {
    const gl = this._gl;
    if (gl) {
      try {
        if (!gl.isContextLost()) {
          if (this._texture) gl.deleteTexture(this._texture);
          if (this._buffer) gl.deleteBuffer(this._buffer);
          if (this._program) gl.deleteProgram(this._program);
        }
      } catch (_) { /* Cleanup must never block the CPU fallback. */ }
    }
    this._gl = null;
    this._texture = null;
    this._buffer = null;
    this._program = null;
    this._uniforms = null;
    this._setPath('CPU', forceNotify);
  }

  _renderGL(grade, strength) {
    const gl = this._gl;
    if (!gl || gl.isContextLost()) throw new Error('GPU context unavailable.');
    if (this._glCanvas.width !== this._width || this._glCanvas.height !== this._height) {
      this._glCanvas.width = this._width;
      this._glCanvas.height = this._height;
    }
    gl.viewport(0, 0, this._width, this._height);
    if (gl.drawingBufferWidth !== this._width || gl.drawingBufferHeight !== this._height) {
      throw new Error('GPU drawing buffer allocation failed.');
    }
    gl.useProgram(this._program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this._buffer);
    gl.enableVertexAttribArray(this._position);
    gl.enableVertexAttribArray(this._uv);
    gl.vertexAttribPointer(this._position, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(this._uv, 2, gl.FLOAT, false, 16, 8);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this._texture);
    if (this._textureDirty) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this._source);
      if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) {
        throw new Error('GPU source upload failed.');
      }
      this._textureDirty = false;
    }
    const u = this._uniforms;
    gl.uniform1i(u.Source, 0);
    gl.uniform1f(u.Strength, strength);
    gl.uniform1f(u.Saturation, grade.saturation);
    gl.uniform1f(u.Contrast, grade.contrast);
    gl.uniform1f(u.Curve, grade.curve);
    gl.uniform1f(u.Black, grade.black);
    gl.uniform1f(u.White, grade.white);
    gl.uniform3fv(u.Bias, grade.bias);
    gl.uniform3fv(u.Shadows, grade.shadows);
    gl.uniform3fv(u.Highlights, grade.highlights);
    gl.uniform3fv(u.Foliage, grade.foliage);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) {
      throw new Error('GPU photo rendering failed.');
    }
  }

  _renderCPU(context, preset, strength) {
    if (!this._sourcePixels) {
      const readCanvas = makeCanvas(this._width, this._height);
      const readContext = context2D(readCanvas, true);
      readContext.drawImage(this._source, 0, 0);
      this._sourcePixels = readContext.getImageData(0, 0, this._width, this._height).data;
    }
    const source = this._sourcePixels;
    if (!this._outputImage) {
      this._outputImage = context.createImageData(this._width, this._height);
    }
    const image = this._outputImage;
    const target = image.data;
    const grade = GRADES[preset];
    const table = toneLUT(preset);
    const saturation = grade.saturation;
    const contrast = grade.contrast;
    const br = grade.bias[0], bg = grade.bias[1], bb = grade.bias[2];
    const sr = grade.shadows[0], sg = grade.shadows[1], sb = grade.shadows[2];
    const hr = grade.highlights[0], hg = grade.highlights[1], hb = grade.highlights[2];
    const fr = grade.foliage[0], fg = grade.foliage[1], fb = grade.foliage[2];
    const scale = 1 / 255;
    const preserve = 1 - strength;
    const blend = strength * 255;
    for (let i = 0; i < source.length; i += 4) {
      const alpha = source[i + 3];
      target[i + 3] = alpha;
      if (alpha === 0) {
        target[i] = 0;
        target[i + 1] = 0;
        target[i + 2] = 0;
        continue;
      }
      const r = source[i] * scale;
      const g = source[i + 1] * scale;
      const b = source[i + 2] * scale;
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const shadow = (1 - luma) * (1 - luma);
      const highlight = luma * luma;
      const foliage = Math.max(0, Math.min(1, (g - (r + b) * 0.5) * 3.5));
      const neutral = luma * (1 - saturation);
      const red = (neutral + saturation * r + br + sr * shadow + hr * highlight + fr * foliage - 0.5) * contrast + 0.5;
      const green = (neutral + saturation * g + bg + sg * shadow + hg * highlight + fg * foliage - 0.5) * contrast + 0.5;
      const blue = (neutral + saturation * b + bb + sb * shadow + hb * highlight + fb * foliage - 0.5) * contrast + 0.5;
      target[i] = Math.round(source[i] * preserve + sampleTone(table, red) * blend);
      target[i + 1] = Math.round(source[i + 1] * preserve + sampleTone(table, green) * blend);
      target[i + 2] = Math.round(source[i + 2] * preserve + sampleTone(table, blue) * blend);
    }
    context.putImageData(image, 0, 0);
  }
}
