/* VoicePitch: mono, duration-preserving, similarity-aligned granular pitch shift.
 * Classic script; no imports, dependencies, or allocation in process().
 * Nominal wet delay: 46 ms; alignment and pitch/grain phase vary actual delay.
 * Grains are 22 ms long, launched every 11 ms with complementary Hann ramps.
 * The zero setting is sample-exact, undelayed bypass, including in-place use.
 * Switching between bypass and wet necessarily changes the time alignment.
 * AudioWorklet use: audioWorklet.addModule('pitch.js'), then create
 * AudioWorkletNode(context, 'voice-pitch', {outputChannelCount: [1]}).
 */
(function (root) {
  'use strict';

  class VoicePitch {
    constructor(sampleRate) {
      if (!Number.isFinite(sampleRate) || sampleRate < 8000 || sampleRate > 192000) {
        throw new RangeError('VoicePitch: sampleRate must be 8000–192000 Hz');
      }
      this.sampleRate = sampleRate;
      this.hop = Math.round(sampleRate * 0.011);
      this.delay = Math.round(sampleRate * 0.046);
      this.search = Math.round(sampleRate * 0.008);
      let size = 1;
      while (size < sampleRate * 0.25) size *= 2;
      this._mask = size - 1;
      this._audio = new Float32Array(size);
      this._low = new Float32Array(size);
      this._window = new Float32Array(this.hop * 2);
      for (let i = 0; i < this.hop; i++) {
        const w = 0.5 - 0.5 * Math.cos((Math.PI * i) / this.hop);
        this._window[i] = w;
        this._window[i + this.hop] = 1 - w;
      }
      this._grains = [
        { source: -this.delay, ratio: 1, age: 0 },
        { source: -this.delay - this.hop, ratio: 1, age: this.hop },
      ];
      this._newest = 1;
      this._untilHop = 0;
      this._time = 0;
      this._lp = 0;
      this._lpCoefficient = 1 - Math.exp((-2 * Math.PI * 1200) / sampleRate);
      this._refCount = 64;
      this._reference = new Float64Array(this._refCount);
      this._referenceEnergy = 0;
      this._referenceMean = 0;
      this._candidateRatio = 1;
      this._comparisonStep = (this.hop - 1) / (this._refCount - 1);
      this._filterRatio = 0;
      this._filters = [
        { q: 0.541196100146197, b0: 0, b1: 0, b2: 0, a1: 0, a2: 0, z1: 0, z2: 0 },
        { q: 1.306562964876377, b0: 0, b1: 0, b2: 0, a1: 0, a2: 0, z1: 0, z2: 0 },
      ];
    }

    _linear(buffer, position) {
      const i = Math.floor(position);
      // Unwritten history is silence, not stale data wrapped around the ring.
      if (i < 0 || i + 1 > this._time) return 0;
      const f = position - i;
      const a = buffer[i & this._mask];
      return a + f * (buffer[(i + 1) & this._mask] - a);
    }

    _cubic(position) {
      const i = Math.floor(position);
      if (i < 1 || i + 2 > this._time) return this._linear(this._audio, position);
      const f = position - i;
      const b = this._audio;
      const m = this._mask;
      const a = b[(i - 1) & m],
        c = b[i & m];
      const d = b[(i + 1) & m],
        e = b[(i + 2) & m];
      return c + 0.5 * f * (d - a + f * (2 * a - 5 * c + 4 * d - e + f * (3 * (c - d) + e - a)));
    }

    _score(source) {
      let sum = 0,
        energy = 0,
        dot = 0;
      const step = this._comparisonStep * this._candidateRatio;
      for (let k = 0; k < this._refCount; k++) {
        const value = this._linear(this._low, source + k * step);
        sum += value;
        energy += value * value;
        dot += value * this._reference[k];
      }
      energy -= (sum * sum) / this._refCount;
      if (energy < 1e-12) return -1;
      dot -= sum * this._referenceMean;
      return dot / Math.sqrt(energy * this._referenceEnergy);
    }

    _align(nominal, outgoing, ratio) {
      // Compare the upcoming overlap against the continuing outgoing grain.
      // A low-passed matching ring favors speech periodicity over fricatives.
      if (nominal - this.search < 1) return nominal;
      let sum = 0,
        energy = 0;
      const start = outgoing.source + outgoing.age * outgoing.ratio;
      const step = this._comparisonStep * outgoing.ratio;
      for (let k = 0; k < this._refCount; k++) {
        const value = this._linear(this._low, start + k * step);
        this._reference[k] = value;
        sum += value;
        energy += value * value;
      }
      this._referenceMean = sum / this._refCount;
      this._referenceEnergy = energy - sum * this._referenceMean;
      if (this._referenceEnergy < 1e-10) return nominal;
      this._candidateRatio = ratio;
      const stride = Math.max(2, Math.round(this.sampleRate / 12000));
      let best = nominal,
        bestScore = -Infinity;
      // A small distance preference prevents needless cycle-to-cycle wandering.
      for (let offset = -this.search; offset <= this.search; offset += stride) {
        const score =
          this._score(nominal + offset) - 0.012 * (offset / this.search) * (offset / this.search);
        if (score > bestScore) {
          bestScore = score;
          best = nominal + offset;
        }
      }
      const coarse = best;
      for (let offset = -stride; offset <= stride; offset++) {
        const candidate = coarse + offset;
        if (Math.abs(candidate - nominal) > this.search) continue;
        const distance = (candidate - nominal) / this.search;
        const score = this._score(candidate) - 0.012 * distance * distance;
        if (score > bestScore) {
          bestScore = score;
          best = candidate;
        }
      }
      // Subsample peak estimation avoids phase-error modulation on voiced tones.
      const left = this._score(best - 1),
        middle = this._score(best);
      const right = this._score(best + 1);
      const curvature = left - 2 * middle + right;
      if (curvature < -1e-9) {
        best += Math.max(-0.5, Math.min(0.5, (0.5 * (left - right)) / curvature));
      }
      return Math.max(nominal - this.search, Math.min(nominal + this.search, best));
    }

    process(inputFloat32Array, outputFloat32Array, semitones) {
      if (
        !inputFloat32Array ||
        !outputFloat32Array ||
        inputFloat32Array.length !== outputFloat32Array.length
      ) {
        throw new RangeError('VoicePitch: input and output must have equal lengths');
      }
      const pitch = Number.isFinite(semitones) ? Math.max(-12, Math.min(12, semitones)) : 0;
      const bypass = pitch === 0;
      const ratio = Math.pow(2, pitch / 12);
      const grains = this._grains;
      const filterRatio = Math.max(1, ratio);
      if (filterRatio !== this._filterRatio) {
        // Butterworth low-pass ahead of upward resampling. Four poles reduce
        // (but cannot eliminate) aliasing near the new input Nyquist limit.
        const omega = (2 * Math.PI * 0.45) / filterRatio;
        const cosine = Math.cos(omega),
          sine = Math.sin(omega);
        for (let k = 0; k < 2; k++) {
          const f = this._filters[k];
          const alpha = sine / (2 * f.q),
            norm = 1 / (1 + alpha);
          f.b0 = 0.5 * (1 - cosine) * norm;
          f.b1 = (1 - cosine) * norm;
          f.b2 = f.b0;
          f.a1 = -2 * cosine * norm;
          f.a2 = (1 - alpha) * norm;
        }
        this._filterRatio = filterRatio;
      }
      for (let i = 0; i < inputFloat32Array.length; i++) {
        const sample = inputFloat32Array[i];
        const index = this._time & this._mask;
        let filtered = sample;
        for (let k = 0; k < 2; k++) {
          const f = this._filters[k];
          const value = f.b0 * filtered + f.z1;
          f.z1 = f.b1 * filtered - f.a1 * value + f.z2;
          f.z2 = f.b2 * filtered - f.a2 * value;
          filtered = value;
        }
        this._audio[index] = ratio > 1 ? filtered : sample;
        this._lp += this._lpCoefficient * (sample - this._lp);
        this._low[index] = this._lp;
        if (this._untilHop === 0) {
          const outgoing = grains[this._newest];
          const incoming = grains[1 - this._newest];
          const nominal = this._time - this.delay;
          // No matching is necessary in bypass, but history and grains stay live.
          incoming.source = bypass ? nominal : this._align(nominal, outgoing, ratio);
          incoming.ratio = ratio;
          incoming.age = 0;
          this._newest = 1 - this._newest;
          this._untilHop = this.hop;
        }
        const a = grains[0],
          b = grains[1];
        outputFloat32Array[i] = bypass
          ? sample
          : this._window[a.age] * this._cubic(a.source + a.age * a.ratio) +
            this._window[b.age] * this._cubic(b.source + b.age * b.ratio);
        a.age++;
        b.age++;
        this._untilHop--;
        this._time++;
      }
    }
  }

  root.VoicePitch = VoicePitch;
  if (typeof AudioWorkletProcessor !== 'undefined' && typeof registerProcessor === 'function') {
    class VoicePitchProcessor extends AudioWorkletProcessor {
      static get parameterDescriptors() {
        return [
          { name: 'semitones', defaultValue: 0, minValue: -12, maxValue: 12, automationRate: 'k-rate' },
        ];
      }
      constructor() {
        super();
        this._pitch = new VoicePitch(sampleRate);
        this._silence = new Float32Array(128);
      }
      process(inputs, outputs, parameters) {
        const output = outputs[0] && outputs[0][0];
        if (!output) return true;
        let input = inputs[0] && inputs[0][0];
        if (!input) {
          if (this._silence.length !== output.length) this._silence = new Float32Array(output.length);
          input = this._silence;
        }
        this._pitch.process(input, output, parameters.semitones[0]);
        return true;
      }
    }
    registerProcessor('voice-pitch', VoicePitchProcessor);
  }
})(globalThis);
