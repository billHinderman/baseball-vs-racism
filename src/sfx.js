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
      // a lowpass at the very end so the killcam can muffle everything
      this.post = ctx.createBiquadFilter();
      this.post.type = 'lowpass';
      this.post.frequency.value = 20000;
      this.master.connect(comp).connect(this.post).connect(ctx.destination);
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

  muffle(on) {
    if (!this.ctx) return;
    this.post.frequency.setTargetAtTime(on ? 650 : 20000, this.ctx.currentTime, on ? 0.05 : 0.25);
  }

  // Killcam: a deep cinematic hit.
  killcam() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 70, freqEnd: 28, dur: 1.4, gain: 0.9 });
    this._noise({ t0: t, dur: 1.2, type: 'lowpass', freq: 400, freqEnd: 60, gain: 0.5, attack: 0.01 });
  }

  // LEVEL UP: a bright brassy arpeggio.
  levelUp() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this._tone({ t0: t + i * 0.08, freq: f, dur: 0.5, type: 'sawtooth', gain: 0.07, attack: 0.01 });
      this._tone({ t0: t + i * 0.08, freq: f * 2, dur: 0.35, gain: 0.05, attack: 0.01 });
    });
    this._tone({ t0: t + 0.34, freq: 1046.5, dur: 1, type: 'square', gain: 0.05, attack: 0.02 });
  }

  // Achievement unlocked: a soft two-tone pop.
  achievement() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 880, dur: 0.18, gain: 0.16 });
    this._tone({ t0: t + 0.1, freq: 1318.5, dur: 0.5, gain: 0.16 });
  }

  coin() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 988, dur: 0.09, type: 'square', gain: 0.07 });
    this._tone({ t0: t + 0.08, freq: 1319, dur: 0.4, type: 'square', gain: 0.07 });
  }

  reelTick() {
    if (!this.ready) return;
    this._tone({ t0: this.ctx.currentTime, freq: 1800, dur: 0.03, type: 'square', gain: 0.04, attack: 0.001 });
  }

  reveal(rarity) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const chords = { common: [392], rare: [392, 494], epic: [392, 494, 587], legendary: [392, 494, 587, 784, 988] };
    chords[rarity].forEach((f, i) => this._tone({ t0: t + i * 0.06, freq: f, dur: 1.2, type: 'triangle', gain: 0.1, attack: 0.01 }));
    if (rarity === 'legendary') this._noise({ t0: t, dur: 1.8, type: 'highpass', freq: 6000, gain: 0.2, attack: 0.05 });
  }

  // LEX zips in: a bright little robot chirp.
  lexChirp() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 900, freqEnd: 1800, dur: 0.12, type: 'square', gain: 0.05, attack: 0.005 });
    this._tone({ t0: t + 0.1, freq: 1500, freqEnd: 2400, dur: 0.1, type: 'square', gain: 0.04, attack: 0.005 });
  }

  // LEX talking: one tiny beep per few letters.
  lexBlip() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone({ t0: t, freq: 600 + Math.random() * 700, dur: 0.04, type: 'square', gain: 0.025, attack: 0.002 });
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
