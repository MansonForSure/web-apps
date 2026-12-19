// Standby artwork never reads the microphone. Live traces come from the analyser.
export function createScope(canvas, light) {
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width,
    height,
    paint,
    analyzer,
    data,
    prev = 0;
  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    paint = ctx.createLinearGradient(0, 0, width, 0);
    for (const [x, c] of [
      [0, '#90bb4155'],
      [0.13, '#b4f944'],
      [0.5, '#d4ff56'],
      [0.87, '#b6ff40'],
      [1, '#90bb4155'],
    ])
      paint.addColorStop(x, c);
    render(performance.now());
  }
  const count = 36;
  function standby(t) {
    // A family of tightly spaced oscillations sweeps a green ribbon across the display.
    const phase = reduced.matches ? 0.25 : 0.42 * Math.sin(t * 0.00065);
    const n = Math.round(width / 2);
    for (let j = 0; j <= count; j++) {
      const depth = j / count;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const x = i / n;
        const a = (x - 0.5) * 2;
        const env = Math.exp(-3.8 * a * a) + 0.28 * Math.exp(-12 * (Math.abs(a) - 0.58) ** 2);
        const z = 19 * x - 2.16 * depth + phase;
        const y =
          Math.sin(z + 0.56 * Math.sin(12 * x + 2 * depth)) *
            (0.64 + 0.33 * Math.cos(depth * 4.2 + 1.3)) +
          0.33 * Math.sin(32 * x + 2.2 * depth + phase) +
          0.13 * Math.cos(48 * x - 3 * depth - phase);
        ctx.lineTo(x * width, height * (0.5 + 0.38 * y * env));
      }
      ctx.globalAlpha = j === 0 || j === count ? 0.95 : 0.16 + 0.25 * depth;
      ctx.lineWidth = j === 0 || j === count ? 1.55 : 0.85;
      ctx.stroke();
    }
  }
  function live() {
    analyzer.getFloatTimeDomainData(data);
    let peak = 0;
    for (const v of data) peak = Math.max(peak, Math.abs(v));
    light.style.opacity = Math.min(1, 0.4 + peak * 8);
    const gain = Math.min(15, 0.44 / Math.max(0.001, peak));
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.7;
    ctx.shadowBlur = 7;
    ctx.shadowColor = '#abff4399';
    ctx.beginPath();
    for (let i = 0; i < data.length; i++)
      ctx.lineTo((width * i) / (data.length - 1), height * (0.5 + data[i] * gain));
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  function render(t) {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = paint;
    if (analyzer) live();
    else standby(t);
  }
  function tick(t) {
    if (t - prev >= (analyzer ? 30 : 65) && (analyzer || !reduced.matches)) {
      render(t);
      prev = t;
    }
    requestAnimationFrame(tick);
  }
  resize();
  new ResizeObserver(resize).observe(canvas);
  requestAnimationFrame(tick);
  return (node) => {
    analyzer = node;
    data = node ? new Float32Array(node.fftSize) : null;
    light.style.opacity = '';
    render(performance.now());
  };
}
