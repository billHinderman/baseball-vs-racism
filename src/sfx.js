// All sounds are synthesized with WebAudio, so there are no audio files to load.

const rand = (a, b) => a + Math.random() * (b - a);

export class Sfx {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  // Must be called from a user gesture the first time (browser autoplay rules).
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      const ctx = (this.ctx = new AC());
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.8;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 4;
      this.master.connect(comp).connect(ctx.destination);

      const len = ctx.sampleRate * 2;
      this.white = ctx.createBuffer(1, len, ctx.sampleRate);
      this.pink = ctx.createBuffer(1, len, ctx.sampleRate);
      const w = this.white.getChannelData(0);
      const p = this.pink.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const x = Math.random() * 2 - 1;
        w[i] = x;
        b0 = 0.99886 * b0 + x * 0.0555179;
        b1 = 0.99332 * b1 + x * 0.0750759;
        b2 = 0.969 * b2 + x * 0.153852;
        b3 = 0.8665 * b3 + x * 0.3104856;
        b4 = 0.55 * b4 + x * 0.5329522;
        b5 = -0.7616 * b5 - x * 0.016898;
        p[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362) * 0.11;
        b6 = x * 0.115926;
      }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  }

  get ready() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.03);
  }

  _noise({ t0, dur, type = 'bandpass', freq = 1000, freqEnd, Q = 1, gain = 0.5, attack = 0.005, pink = false, dest }) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = pink ? this.pink : this.white;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t0);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    f.Q.value = Q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(dest || this.master);
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + dur + 0.05);
  }

  _tone({ t0, freq, freqEnd, dur, type = 'sine', gain = 0.4, attack = 0.004, dest }) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(dest || this.master);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
    return o;
  }

  whoosh(power) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise({ t0: t, dur: 0.3, freq: 300, freqEnd: 1200 + power * 1400, Q: 0.9, gain: 0.18 + 0.3 * power, attack: 0.09 });
  }

  hit(heater) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 160, freqEnd: 50, dur: 0.24, gain: 0.9 });
    this._noise({ t0: t, dur: 0.07, type: 'highpass', freq: 1800, gain: 0.9, attack: 0.001 });
    this._noise({ t0: t, dur: 0.2, type: 'lowpass', freq: 900, freqEnd: 200, gain: 0.6, attack: 0.002 });
    for (let i = 0; i < 6; i++) {
      this._noise({ t0: t + rand(0.01, 0.12), dur: rand(0.02, 0.05), freq: rand(1500, 4500), Q: 3, gain: rand(0.15, 0.35), attack: 0.001 });
    }
    if (heater) this._tone({ t0: t, freq: 240, freqEnd: 80, dur: 0.3, type: 'square', gain: 0.12 });
  }

  shatter() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 110, freqEnd: 35, dur: 0.55, gain: 1 });
    this._noise({ t0: t, dur: 0.6, type: 'lowpass', freq: 1400, freqEnd: 250, gain: 0.7, attack: 0.002 });
    for (let i = 0; i < 18; i++) {
      this._noise({ t0: t + rand(0, 0.45), dur: rand(0.03, 0.1), freq: rand(700, 4200), Q: 2, gain: rand(0.2, 0.55), attack: 0.001 });
    }
  }

  bounce(speed) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const g = Math.min(0.35, speed * 0.04);
    this._tone({ t0: t, freq: 210, freqEnd: 110, dur: 0.08, gain: g });
    this._noise({ t0: t, dur: 0.06, type: 'lowpass', freq: 500, gain: g * 0.8, attack: 0.001 });
  }

  // A crowd made of filtered noise (the murmur and roar), claps, and a few "woo" whistles.
  cheer(level = 1, dur = 2.2) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const layers = [
      [380, 0.5],
      [850, 0.45],
      [1700, 0.3],
      [2900, 0.15],
    ];
    for (const [f, g] of layers) {
      this._noise({ t0: t, dur, freq: f * rand(0.9, 1.1), Q: 1.3, gain: g * level, attack: 0.25, pink: true });
    }
    const claps = Math.round(dur * 28 * level);
    for (let i = 0; i < claps; i++) {
      this._noise({ t0: t + rand(0.05, dur * 0.85), dur: rand(0.015, 0.035), type: 'highpass', freq: rand(1200, 2200), Q: 0.7, gain: rand(0.04, 0.12) * level, attack: 0.001 });
    }
    const woos = Math.round(1 + level * 3);
    for (let i = 0; i < woos; i++) {
      const t0 = t + rand(0.05, 0.7);
      const d = rand(0.6, 1.1);
      const f0 = rand(520, 820);
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f0, t0);
      o.frequency.exponentialRampToValueAtTime(f0 * 1.6, t0 + d * 0.45);
      o.frequency.exponentialRampToValueAtTime(f0 * 1.2, t0 + d);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = rand(5, 7);
      const lg = ctx.createGain();
      lg.gain.value = 14;
      lfo.connect(lg).connect(o.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.035 * level, t0 + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g).connect(this.master);
      o.start(t0);
      lfo.start(t0);
      o.stop(t0 + d + 0.05);
      lfo.stop(t0 + d + 0.05);
    }
  }

  // A short, original ballpark-organ flourish for a full demolition.
  organ() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.15;
    const notes = [
      [392.0, 0.13],
      [523.25, 0.13],
      [659.25, 0.13],
      [784.0, 0.26],
      [0, 0.05],
      [659.25, 0.13],
      [784.0, 0.65],
    ];
    const bus = ctx.createGain();
    bus.gain.value = 0.2;
    const trem = ctx.createOscillator();
    trem.frequency.value = 6.5;
    const tg = ctx.createGain();
    tg.gain.value = 0.05;
    trem.connect(tg).connect(bus.gain);
    bus.connect(this.master);
    trem.start(t);
    let at = t;
    for (const [f, d] of notes) {
      if (f) {
        [
          [1, 0.5],
          [2, 0.3],
          [3, 0.14],
          [4, 0.07],
        ].forEach(([h, g]) => this._tone({ t0: at, freq: f * h, dur: d + 0.05, gain: g, attack: 0.01, dest: bus }));
      }
      at += d;
    }
    trem.stop(at + 0.2);
  }

  // Low, ominous swell while the word puts itself back together.
  rebuild() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(42, t);
    o.frequency.exponentialRampToValueAtTime(68, t + 1.8);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(180, t);
    f.frequency.exponentialRampToValueAtTime(520, t + 1.8);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 1.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
    o.connect(f).connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 2.2);
    this._noise({ t0: t, dur: 1.9, freq: 200, freqEnd: 1600, Q: 1, gain: 0.2, attack: 1.6 });
    this._tone({ t0: t + 1.75, freq: 90, freqEnd: 40, dur: 0.5, gain: 0.7 });
  }
}
