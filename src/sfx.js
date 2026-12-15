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
      const comp = (this.comp = ctx.createDynamicsCompressor());
      comp.threshold.value = -16;
      comp.ratio.value = 4;
      this.master.connect(comp).connect(ctx.destination);
      // crowd sounds go through their own bus so the crowd can be silenced
      this.crowdBus = ctx.createGain();
      this.crowdBus.connect(this.master);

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
    if (this.radioWanted !== undefined && this.radioOn !== this.radioWanted) this.setRadio(this.radioWanted);
    return true;
  }

  get ready() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  setMuted(m) {
    this.muted = m;
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.03);
    if (this.radio) this.radio.hiss.gain.setTargetAtTime(this.radioOn && !m ? 0.02 : 0, this.ctx.currentTime, 0.1);
  }

  // AM: everything goes through a tinny, slightly crunchy radio with a little hiss.
  setRadio(on) {
    this.radioWanted = on;
    if (!this.ctx) return;
    const ctx = this.ctx;
    if (!this.radio) {
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 450;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2600;
      const ws = ctx.createWaveShaper();
      const curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) curve[i] = Math.tanh(((i / 1023) * 2 - 1) * 3);
      ws.curve = curve;
      const out = ctx.createGain();
      out.gain.value = 1.3;
      hp.connect(lp).connect(ws).connect(out).connect(this.comp);
      const st = ctx.createBufferSource();
      st.buffer = this.white;
      st.loop = true;
      const sf = ctx.createBiquadFilter();
      sf.type = 'bandpass';
      sf.frequency.value = 3200;
      sf.Q.value = 0.5;
      const hiss = ctx.createGain();
      hiss.gain.value = 0;
      st.connect(sf).connect(hiss).connect(this.comp);
      st.start();
      this.radio = { input: hp, hiss };
    }
    this.master.disconnect();
    this.master.connect(on ? this.radio.input : this.comp);
    this.radio.hiss.gain.setTargetAtTime(on && !this.muted ? 0.02 : 0, ctx.currentTime, 0.2);
    this.radioOn = on;
  }

  restoreCrowd() {
    if (!this.ctx) return;
    const g = this.crowdBus.gain;
    g.cancelScheduledValues(this.ctx.currentTime);
    g.setTargetAtTime(1, this.ctx.currentTime, 0.4);
  }

  // Looping beds: the AC hum and the wind in an empty stadium.
  drone(name, on) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    this.drones = this.drones || {};
    if (on && !this.drones[name]) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(name === 'ac' ? 0.14 : 0.18, t + 1.5);
      g.connect(this.master);
      const nodes = [];
      const noise = (freq, Q, gain) => {
        const src = ctx.createBufferSource();
        src.buffer = this.pink;
        src.loop = true;
        const f = ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.value = freq;
        f.Q.value = Q;
        const ng = ctx.createGain();
        ng.gain.value = gain;
        src.connect(f).connect(ng).connect(g);
        src.start();
        nodes.push(src);
        return f;
      };
      if (name === 'ac') {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = 60;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 160;
        o.connect(lp).connect(g);
        o.start();
        nodes.push(o);
        noise(520, 0.7, 1.2);
      } else {
        const f = noise(380, 1.4, 2);
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.13;
        const lg = ctx.createGain();
        lg.gain.value = 220;
        lfo.connect(lg).connect(f.frequency);
        lfo.start();
        nodes.push(lfo);
      }
      this.drones[name] = { g, nodes };
    } else if (!on && this.drones[name]) {
      const d = this.drones[name];
      delete this.drones[name];
      d.g.gain.setTargetAtTime(0.0001, t, 0.3);
      setTimeout(() => {
        d.nodes.forEach((n) => n.stop());
        d.g.disconnect();
      }, 1600);
    }
  }

  // A marimba-ish note for the playable C.
  note(f) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: f, dur: 1.4, gain: 0.35, attack: 0.003 });
    this._tone({ t0: t, freq: f * 2, dur: 0.6, gain: 0.1, attack: 0.003 });
    this._tone({ t0: t, freq: f * 4, dur: 0.22, gain: 0.07, attack: 0.002 });
  }

  // ISM: wah, wah, wah, waaah.
  sadTrombone() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.1;
    [
      [293.66, 0.38],
      [277.18, 0.38],
      [261.63, 0.38],
      [246.94, 1.3],
    ].reduce((at, [f, d], i) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f, at);
      if (i === 3) {
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 5.5;
        const lg = ctx.createGain();
        lg.gain.value = 6;
        lfo.connect(lg).connect(o.frequency);
        lfo.start(at);
        lfo.stop(at + d);
      }
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(500, at);
      lp.frequency.linearRampToValueAtTime(1400, at + 0.12);
      lp.frequency.linearRampToValueAtTime(600, at + d);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.16, at + 0.05);
      g.gain.setValueAtTime(0.16, at + d - 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, at + d);
      o.connect(lp).connect(g).connect(this.master);
      o.start(at);
      o.stop(at + d + 0.02);
      return at + d;
    }, t);
  }

  // RC: a tiny toy-motor whine.
  rcWhine() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(380, t);
    o.frequency.linearRampToValueAtTime(620, t + 0.4);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 9;
    const lg = ctx.createGain();
    lg.gain.value = 25;
    lfo.connect(lg).connect(o.frequency);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.1);
    g.gain.setValueAtTime(0.05, t + 1.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
    o.connect(lp).connect(g).connect(this.master);
    o.start(t);
    lfo.start(t);
    o.stop(t + 2.3);
    lfo.stop(t + 2.3);
  }

  // RIM: ball hits the iron.
  clank() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 620, dur: 0.35, type: 'triangle', gain: 0.14, attack: 0.001 });
    this._tone({ t0: t, freq: 1395, dur: 0.25, gain: 0.08, attack: 0.001 });
    this._noise({ t0: t, dur: 0.05, type: 'highpass', freq: 2000, gain: 0.2, attack: 0.001 });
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

  bounce(speed, rubber = false) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const g = Math.min(0.35, speed * 0.04);
    if (rubber) {
      // basketball dribble: a hollow, boomy bounce
      this._tone({ t0: t, freq: 140, freqEnd: 62, dur: 0.16, gain: g * 1.6 });
      this._tone({ t0: t, freq: 410, freqEnd: 300, dur: 0.05, gain: g * 0.4 });
      return;
    }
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
      this._noise({ t0: t, dur, freq: f * rand(0.9, 1.1), Q: 1.3, gain: g * level, attack: 0.25, pink: true, dest: this.crowdBus });
    }
    const claps = Math.round(dur * 28 * level);
    for (let i = 0; i < claps; i++) {
      this._noise({ t0: t + rand(0.05, dur * 0.85), dur: rand(0.015, 0.035), type: 'highpass', freq: rand(1200, 2200), Q: 0.7, gain: rand(0.04, 0.12) * level, attack: 0.001, dest: this.crowdBus });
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
      o.connect(g).connect(this.crowdBus);
      o.start(t0);
      lfo.start(t0);
      o.stop(t0 + d + 0.05);
      lfo.stop(t0 + d + 0.05);
    }
  }

  silenceCrowd(sec) {
    if (!this.ctx) return;
    const g = this.crowdBus.gain;
    const t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(0, t, 0.04);
    g.setTargetAtTime(1, t + sec, 0.6);
  }

  // The tempting offer appears: a soft, sour two-note sting.
  tempt() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 155.6, dur: 0.9, type: 'triangle', gain: 0.12, attack: 0.08 });
    this._tone({ t0: t, freq: 164.8, dur: 0.9, type: 'triangle', gain: 0.1, attack: 0.08 });
    this._tone({ t0: t + 0.05, freq: 622, freqEnd: 587, dur: 0.6, gain: 0.04, attack: 0.05 });
  }

  temptThrow() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 70, freqEnd: 50, dur: 0.8, type: 'sawtooth', gain: 0.12, attack: 0.1 });
  }

  // The word swallows the ball and grows.
  feed() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 320, freqEnd: 55, dur: 0.45, gain: 0.6 });
    this._tone({ t0: t, freq: 46, freqEnd: 38, dur: 2.4, type: 'sawtooth', gain: 0.22, attack: 0.3 });
    this._noise({ t0: t, dur: 1.2, type: 'lowpass', freq: 600, freqEnd: 120, gain: 0.35, attack: 0.05 });
  }

  // A cracked screen.
  glass() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 120, freqEnd: 45, dur: 0.35, gain: 0.9 });
    this._noise({ t0: t, dur: 0.3, type: 'highpass', freq: 2400, gain: 0.8, attack: 0.001 });
    for (let i = 0; i < 16; i++) {
      this._tone({ t0: t + rand(0, 0.35), freq: rand(2400, 7000), dur: rand(0.05, 0.3), gain: rand(0.03, 0.09), attack: 0.001 });
    }
  }

  // Shaking off the tempting pitch: a small warm chime.
  restraint() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 784, dur: 0.9, gain: 0.13, attack: 0.01 });
    this._tone({ t0: t + 0.09, freq: 1046.5, dur: 1.0, gain: 0.12, attack: 0.01 });
    this._tone({ t0: t + 0.18, freq: 1318.5, dur: 1.1, gain: 0.1, attack: 0.01 });
  }

  // RA: the sun comes up fast. A big low hit, a rising bright major chord, and a cymbal wash.
  sunrise() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    this._tone({ t0: t, freq: 90, freqEnd: 40, dur: 0.7, gain: 1 });
    this._noise({ t0: t, dur: 2.2, type: 'highpass', freq: 5000, gain: 0.25, attack: 0.02 });
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(5000, t + 0.9);
    f.connect(this.master);
    for (const hz of [130.8, 196, 261.6, 329.6, 392, 523.3]) {
      for (const det of [-4, 4]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = hz;
        o.detune.value = det;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.045, t + 0.5);
        g.gain.setValueAtTime(0.045, t + 1.4);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
        o.connect(g).connect(f);
        o.start(t);
        o.stop(t + 2.7);
      }
    }
  }

  // RAM: a quick computer chirp.
  ramOn() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [880, 1320, 1760, 2640].forEach((hz, i) => this._tone({ t0: t + i * 0.07, freq: hz, dur: 0.09, type: 'square', gain: 0.06, attack: 0.002 }));
  }

  // Nothing but net.
  swish() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise({ t0: t, dur: 0.35, freq: 4200, freqEnd: 1600, Q: 0.8, gain: 0.35, attack: 0.03 });
    this._noise({ t0: t + 0.05, dur: 0.25, freq: 2600, freqEnd: 1200, Q: 1.2, gain: 0.2, attack: 0.02 });
  }

  // Arena horn.
  buzzer() {
    if (!this.ready) return;
    const t = this.ctx.currentTime + 0.15;
    for (const hz of [233, 277, 349]) this._tone({ t0: t, freq: hz, dur: 1.1, type: 'square', gain: 0.07, attack: 0.01 });
  }

  // You hit the sun god: a hollow bonk and an angry growl.
  sunHit() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 520, freqEnd: 260, dur: 0.25, gain: 0.5 });
    this._tone({ t0: t + 0.15, freq: 70, freqEnd: 55, dur: 1.2, type: 'sawtooth', gain: 0.22, attack: 0.2 });
    this._tone({ t0: t + 0.15, freq: 74, freqEnd: 52, dur: 1.2, type: 'sawtooth', gain: 0.18, attack: 0.2 });
  }

  // The swarm: a cloud of buzzing wings that swells, holds, and moves off.
  swarm(dur = 10) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.2;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.exponentialRampToValueAtTime(0.55, t + 1.8);
    bus.gain.setValueAtTime(0.55, t + dur - 3);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1100;
    bp.Q.value = 0.6;
    bp.connect(bus);
    bus.connect(this.master);
    for (let i = 0; i < 12; i++) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = rand(160, 300);
      const g = ctx.createGain();
      g.gain.value = 0.035;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = rand(14, 40);
      const lg = ctx.createGain();
      lg.gain.value = 0.03;
      lfo.connect(lg).connect(g.gain);
      o.connect(g).connect(bp);
      o.start(t);
      lfo.start(t);
      o.stop(t + dur + 0.1);
      lfo.stop(t + dur + 0.1);
    }
    this._noise({ t0: t, dur, freq: 3200, Q: 0.6, gain: 0.25, attack: 2, dest: bus });
  }

  // A locust landing on the screen.
  tick() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise({ t0: t, dur: 0.02, type: 'highpass', freq: 3000, gain: 0.07, attack: 0.001 });
  }

  // A sandwich hits something.
  splat(big) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const g = big ? 1 : 0.7;
    this._noise({ t0: t, dur: 0.25, type: 'lowpass', freq: 1400, freqEnd: 300, gain: 0.7 * g, attack: 0.003 });
    this._tone({ t0: t, freq: 180, freqEnd: 70, dur: 0.22, gain: 0.5 * g });
    for (let i = 0; i < (big ? 8 : 4); i++) this._noise({ t0: t + rand(0.02, 0.2), dur: rand(0.03, 0.08), freq: rand(400, 1400), Q: 4, gain: rand(0.1, 0.25), attack: 0.002 });
  }

  // Discount Francis arrives: a store-intercom chime.
  chime() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [659.25, 523.25, 392, 523.25].forEach((f, i) => this._tone({ t0: t + i * 0.32, freq: f, dur: 0.6, type: 'triangle', gain: 0.12, attack: 0.01 }));
  }

  // The crowd boos (you threw at the mayor).
  boo() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (const [f, g] of [
      [260, 0.5],
      [520, 0.3],
      [780, 0.12],
    ])
      this._noise({ t0: t, dur: 1.8, freq: f, freqEnd: f * 0.8, Q: 3, gain: g, attack: 0.25, pink: true, dest: this.crowdBus });
  }

  // Wouter grumbles; angrier means lower and longer.
  grumble(anger = 0.5) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const n = 2 + Math.round(anger * 4);
    for (let i = 0; i < n; i++) {
      const f = rand(95, 140) * (1 - anger * 0.3);
      this._tone({ t0: t + i * 0.09, freq: f, freqEnd: f * 0.8, dur: 0.12, type: 'sawtooth', gain: 0.08 + anger * 0.06, attack: 0.01 });
    }
  }

  // One sustained ballpark-organ note (drawbar-style harmonics with a little tremolo).
  _organ(t0, f, dur, gain = 0.2) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, t0);
    bus.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    bus.gain.setValueAtTime(gain, t0 + Math.max(0.03, dur - 0.08));
    bus.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    bus.connect(this.master);
    const trem = ctx.createOscillator();
    trem.frequency.value = 6.2;
    const tg = ctx.createGain();
    tg.gain.value = gain * 0.15;
    trem.connect(tg).connect(bus.gain);
    trem.start(t0);
    trem.stop(t0 + dur + 0.05);
    for (const [h, g] of [
      [1, 0.55],
      [2, 0.32],
      [3, 0.16],
      [4, 0.08],
      [6, 0.04],
    ]) {
      const o = ctx.createOscillator();
      o.frequency.value = f * h;
      const og = ctx.createGain();
      og.gain.value = g;
      o.connect(og).connect(bus);
      o.start(t0);
      o.stop(t0 + dur + 0.05);
    }
  }

  // The organ only knows A and C.
  organNote(f, dur = 0.7, gain = 0.2) {
    if (!this.ready) return;
    this._organ(this.ctx.currentTime + 0.01, f, dur, gain);
  }

  // Every other letter gets a kazoo.
  kazoo() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.01;
    const f = [196, 220, 247, 294, 330, 392][Math.floor(Math.random() * 6)];
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f * 0.94, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.06);
    o.frequency.setValueAtTime(f, t + 0.3);
    o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.42);
    const vib = ctx.createOscillator();
    vib.frequency.value = 7;
    const vg = ctx.createGain();
    vg.gain.value = f * 0.025;
    vib.connect(vg).connect(o.frequency);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1300;
    bp.Q.value = 2.5;
    const bp2 = ctx.createBiquadFilter();
    bp2.type = 'peaking';
    bp2.frequency.value = 600;
    bp2.gain.value = 8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.03);
    g.gain.setValueAtTime(0.35, t + 0.34);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    o.connect(bp).connect(bp2).connect(g).connect(this.master);
    o.start(t);
    vib.start(t);
    o.stop(t + 0.5);
    vib.stop(t + 0.5);
  }

  eggCrack() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) this._noise({ t0: t + i * 0.012, dur: 0.03, type: 'highpass', freq: 2500 + i * 400, gain: 0.35, attack: 0.001 });
    this._noise({ t0: t + 0.03, dur: 0.18, type: 'lowpass', freq: 700, freqEnd: 250, gain: 0.35, attack: 0.004 });
  }

  peep() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const f = rand(2600, 3400);
    this._tone({ t0: t, freq: f, freqEnd: f * 1.25, dur: 0.09, gain: 0.07, attack: 0.005 });
    if (Math.random() < 0.5) this._tone({ t0: t + 0.13, freq: f * 1.05, freqEnd: f * 1.3, dur: 0.08, gain: 0.06, attack: 0.005 });
  }

  hatch() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) this._noise({ t0: t + i * 0.05, dur: 0.025, type: 'highpass', freq: 3000, gain: 0.25, attack: 0.001 });
    setTimeout(() => this.peep(), 220);
  }

  jarBreak() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise({ t0: t, dur: 0.05, type: 'highpass', freq: 3000, gain: 0.6, attack: 0.001 });
    for (let i = 0; i < 7; i++) this._tone({ t0: t + rand(0.01, 0.25), freq: rand(2800, 6500), dur: rand(0.05, 0.16), gain: rand(0.04, 0.09), type: 'triangle', attack: 0.002 });
    this._noise({ t0: t + 0.02, dur: 0.3, type: 'lowpass', freq: 500, freqEnd: 150, gain: 0.3, attack: 0.01 });
  }

  clop(alt) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const f = alt ? 900 : 760;
    this._tone({ t0: t, freq: f, freqEnd: f * 0.6, dur: 0.07, gain: 0.12, type: 'triangle', attack: 0.001 });
    this._noise({ t0: t, dur: 0.04, freq: 1800, Q: 2, gain: 0.08, attack: 0.001 });
  }

  // Ride-on mower engine: a loop that runs until it's switched off.
  mower(on) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    if (on && !this.mowerNodes) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.8);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 700;
      g.connect(this.master);
      lp.connect(g);
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = 38;
      const o2 = ctx.createOscillator();
      o2.type = 'square';
      o2.frequency.value = 76.5;
      const og = ctx.createGain();
      og.gain.value = 0.35;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 9;
      const lg = ctx.createGain();
      lg.gain.value = 0.5;
      const am = ctx.createGain();
      am.gain.value = 0.6;
      lfo.connect(lg).connect(am.gain);
      o.connect(am);
      o2.connect(og).connect(am);
      am.connect(lp);
      [o, o2, lfo].forEach((n) => n.start(t));
      this.mowerNodes = { g, nodes: [o, o2, lfo] };
    } else if (!on && this.mowerNodes) {
      const m = this.mowerNodes;
      this.mowerNodes = null;
      m.g.gain.cancelScheduledValues(t);
      m.g.gain.setTargetAtTime(0.0001, t, 0.3);
      setTimeout(() => {
        m.nodes.forEach((n) => n.stop());
        m.g.disconnect();
      }, 1500);
    }
  }

  chitter() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 6; i++) this._tone({ t0: t + i * 0.055, freq: rand(1500, 2300), freqEnd: rand(900, 1300), dur: 0.045, gain: 0.07, type: 'square', attack: 0.003 });
  }

  // Steady rain on the stadium.
  rain(on) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    if (on && !this.rainNodes) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.32, t + 2.5);
      g.connect(this.master);
      const src = ctx.createBufferSource();
      src.buffer = this.pink;
      src.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 400;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 5200;
      src.connect(hp).connect(lp).connect(g);
      src.start(t);
      this.rainNodes = { g, src };
    } else if (!on && this.rainNodes) {
      const r = this.rainNodes;
      this.rainNodes = null;
      r.g.gain.cancelScheduledValues(t);
      r.g.gain.setTargetAtTime(0.0001, t, 0.8);
      setTimeout(() => {
        r.src.stop();
        r.g.disconnect();
      }, 4000);
    }
  }

  // The crowd, waiting.
  ooh() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (const [f, g] of [
      [340, 0.4],
      [680, 0.18],
    ])
      this._noise({ t0: t, dur: 2.2, freq: f, freqEnd: f * 1.25, Q: 4, gain: g, attack: 0.6, pink: true, dest: this.crowdBus });
  }

  mwah() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise({ t0: t, dur: 0.06, type: 'highpass', freq: 2500, gain: 0.25, attack: 0.002 });
    this._tone({ t0: t + 0.02, freq: 420, freqEnd: 300, dur: 0.22, gain: 0.12, type: 'triangle', attack: 0.01 });
  }

  // T-shirt cannon: a thump and a rush of air.
  cannon() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 120, freqEnd: 45, dur: 0.25, gain: 0.8 });
    this._noise({ t0: t, dur: 0.45, type: 'highpass', freq: 900, freqEnd: 3000, gain: 0.5, attack: 0.005 });
  }

  // A watermelon bursting.
  squelch() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise({ t0: t, dur: 0.35, type: 'lowpass', freq: 1800, freqEnd: 250, gain: 0.8, attack: 0.002 });
    this._tone({ t0: t, freq: 140, freqEnd: 60, dur: 0.25, gain: 0.5 });
    for (let i = 0; i < 6; i++) this._noise({ t0: t + rand(0.03, 0.3), dur: rand(0.03, 0.07), freq: rand(500, 1500), Q: 3, gain: rand(0.1, 0.25), attack: 0.002 });
  }

  coo() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [0, 0.28].forEach((d, i) => this._tone({ t0: t + d, freq: i ? 330 : 380, freqEnd: i ? 280 : 300, dur: 0.24, gain: 0.07, attack: 0.04 }));
  }

  gull() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const f = rand(1300, 1700);
    this._tone({ t0: t, freq: f, freqEnd: f * 0.7, dur: 0.22, gain: 0.05, type: 'sawtooth', attack: 0.01 });
    this._tone({ t0: t + 0.25, freq: f * 1.05, freqEnd: f * 0.75, dur: 0.18, gain: 0.04, type: 'sawtooth', attack: 0.01 });
  }

  // Power going out, and coming back on.
  powerDown() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 180, freqEnd: 30, dur: 1.6, gain: 0.35, type: 'sawtooth', attack: 0.01 });
    this._noise({ t0: t, dur: 0.08, type: 'highpass', freq: 2000, gain: 0.5, attack: 0.001 });
  }
  thunk() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 90, freqEnd: 50, dur: 0.18, gain: 0.45 });
    this._noise({ t0: t, dur: 0.05, type: 'bandpass', freq: 1200, Q: 2, gain: 0.3, attack: 0.001 });
  }

  // Security's whistle.
  whistle() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [0, 0.32].forEach((d) => {
      const o = this._tone({ t0: t + d, freq: 2900, dur: 0.26, gain: 0.12, type: 'sine', attack: 0.01 });
      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 38;
      const lg = this.ctx.createGain();
      lg.gain.value = 120;
      lfo.connect(lg).connect(o.frequency);
      lfo.start(t + d);
      lfo.stop(t + d + 0.3);
    });
  }

  // The crowd, disappointed.
  aww() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (const [f, g] of [
      [420, 0.4],
      [840, 0.15],
    ])
      this._noise({ t0: t, dur: 1.6, freq: f, freqEnd: f * 0.6, Q: 4, gain: g, attack: 0.15, pink: true, dest: this.crowdBus });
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
