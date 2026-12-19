export const AudioAPI = window.AudioContext || window.webkitAudioContext;
export const sinkSupported = !!AudioAPI?.prototype.setSinkId;
export const voices = [
  { id: 'female', name: 'Female', description: 'Male to female', pitch: 5, tone: 3, shade: '#222c16' },
  { id: 'male', name: 'Male', description: 'Female to male', pitch: -5, tone: -3, shade: '#142432' },
  {
    id: 'pop',
    name: 'Pop Star',
    description: 'Bright lead vocal with a slapback echo',
    pitch: 3,
    tone: 5,
    echo: 0.23,
    delay: 0.098,
    shade: '#301626',
  },
  {
    id: 'narrator',
    name: 'Narrator',
    description: 'Deep cinematic narration',
    pitch: -3,
    tone: -5,
    bass: 4,
    presence: 3,
    shade: '#302216',
  },
  {
    id: 'robot',
    name: 'Robot',
    description: 'Metallic ring modulation',
    pitch: -2,
    tone: 1,
    modulation: 0.88,
    frequency: 73,
    shade: '#251d32',
  },
  {
    id: 'alien',
    name: 'Alien',
    description: 'High, warbling space voice',
    pitch: 8,
    tone: 2,
    modulation: 0.4,
    frequency: 12,
    echo: 0.3,
    delay: 0.14,
    shade: '#132e2d',
  },
];

export function capture(input) {
  const audio = {
    channelCount: { ideal: 1 },
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: false,
    latency: { ideal: 0.01 },
  };
  if (input) audio.deviceId = { exact: input };
  return navigator.mediaDevices.getUserMedia({ audio, video: false });
}

async function createPitch(ctx, onError) {
  if (ctx.audioWorklet && window.AudioWorkletNode) {
    try {
      await ctx.audioWorklet.addModule(new URL('./pitch.js', import.meta.url).href);
      const node = new AudioWorkletNode(ctx, 'voice-pitch', {
        channelCount: 1,
        channelCountMode: 'explicit',
        outputChannelCount: [1],
      });
      node.onprocessorerror = onError;
      return {
        node,
        setPitch(value) {
          node.parameters.get('semitones').setValueAtTime(value, ctx.currentTime);
        },
      };
    } catch (error) {
      if (ctx.state === 'closed' || !ctx.createScriptProcessor) throw error;
    }
  }
  // Older browsers: run the same processor on the main thread with a longer buffer.
  const dsp = new globalThis.VoicePitch(ctx.sampleRate);
  const node = ctx.createScriptProcessor(1024, 1, 1);
  let pitch = 0;
  node.onaudioprocess = (e) =>
    dsp.process(e.inputBuffer.getChannelData(0), e.outputBuffer.getChannelData(0), pitch);
  return {
    node,
    setPitch(value) {
      pitch = value;
    },
  };
}

export class Session {
  constructor(onProblem) {
    this.ctx = new AudioAPI({ latencyHint: 'interactive' });
    this.problem = (message) => {
      if (!this.closed) onProblem(message);
    };
  }
  async start(input, output) {
    const ctx = this.ctx;
    // Resume in the same user gesture as the permission request, including on Safari.
    const resume = ctx.resume().catch(() => {});
    const stream = await capture(input);
    if (this.closed) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    this.stream = stream;
    this.track = stream.getAudioTracks()[0];
    this.track.onended = () =>
      this.problem('Microphone disconnected. Check Audio setup, then start again.');
    // Avoid staying in Connecting if a browser suspends audio during the permission sheet.
    let timeout;
    await Promise.race([
      resume,
      new Promise((resolve) => {
        timeout = setTimeout(resolve, 3000);
      }),
    ]);
    clearTimeout(timeout);
    if (this.closed) return;
    if (ctx.state !== 'running')
      throw new Error('Audio paused. Keep this tab open and tap Start mic again.');
    if (output && sinkSupported) {
      try {
        await ctx.setSinkId(output);
      } catch {
        throw new Error('Playback device unavailable. Choose System default in Audio setup.');
      }
    }
    const shift = await createPitch(ctx, () =>
      this.problem('Audio processing stopped. Tap Start mic to reconnect.'),
    );
    if (this.closed) return;
    this.shift = shift;
    const source = ctx.createMediaStreamSource(stream);
    const filter = (type, hz) => {
      const node = ctx.createBiquadFilter();
      node.type = type;
      node.frequency.value = hz;
      return node;
    };
    const hp = filter('highpass', 65);
    this.analyzer = ctx.createAnalyser();
    this.analyzer.fftSize = 1024;
    this.bass = filter('lowshelf', 310);
    this.treble = filter('highshelf', 2400);
    this.presence = filter('peaking', 1700);
    this.ring = ctx.createGain();
    this.modulator = ctx.createOscillator();
    this.modDepth = ctx.createGain();
    this.modDepth.gain.value = 0;
    this.modulator.connect(this.modDepth).connect(this.ring.gain);
    this.modulator.start();
    this.delay = ctx.createDelay(0.25);
    this.echo = ctx.createGain();
    this.echo.gain.value = 0;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.16;
    limiter.knee.value = 8;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    source
      .connect(hp)
      .connect(this.analyzer)
      .connect(shift.node)
      .connect(this.bass)
      .connect(this.treble)
      .connect(this.presence)
      .connect(this.ring)
      .connect(limiter);
    this.ring.connect(this.delay).connect(this.echo).connect(limiter);
    limiter.connect(this.master).connect(ctx.destination);
    ctx.onstatechange = () => {
      if (ctx.state !== 'running') this.problem('Audio interrupted. Tap Start mic to resume.');
    };
    if (this.track.readyState !== 'live' || ctx.state !== 'running')
      this.problem('Mic unavailable. Check your connection and try again.');
  }
  adjust(voice, semitones, tone, volume) {
    if (!this.master || this.closed) return;
    const t = this.ctx.currentTime;
    const ramp = (param, val) => param.setTargetAtTime(val, t, 0.012);
    this.shift.setPitch(semitones);
    ramp(this.bass.gain, (voice.bass || 0) - tone * 0.55);
    ramp(this.treble.gain, tone * 0.85);
    ramp(this.presence.gain, voice.presence || 0);
    ramp(this.modulator.frequency, voice.frequency || 73);
    ramp(this.ring.gain, 1 - (voice.modulation || 0));
    ramp(this.modDepth.gain, voice.modulation || 0);
    ramp(this.delay.delayTime, voice.delay || 0.1);
    ramp(this.echo.gain, voice.echo || 0);
    ramp(this.master.gain, volume / 100);
  }
  close() {
    this.closed = true;
    if (this.master) this.master.disconnect();
    if (this.track) this.track.onended = null;
    this.stream?.getTracks().forEach((t) => t.stop());
    if (this.shift) this.shift.node.disconnect();
    this.ctx.onstatechange = null;
    this.ctx.close().catch(() => {});
  }
}
