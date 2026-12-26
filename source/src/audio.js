// All sound is synthesized live with WebAudio (no audio files -> no licensing, tiny bundle).
export class Audio {
  constructor() {
    this.ctx = null; this.master = null; this.enabledBySystem = true; this.enabledByUser = true;
    this.volume = 0.8; this.heartRate = 0; this.nextBeat = 0; this.droneNodes = null; this.whisperTimer = 0;
  }
  get on() { return this.enabledBySystem && this.enabledByUser; }
  init() {
    if (this.ctx) { this.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.on ? this.volume : 0;
    const comp = this.ctx.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(this.ctx.destination);
    // shared reverb (generated impulse)
    this.verb = this.ctx.createConvolver();
    this.verb.buffer = this._impulse(2.8, 2.5);
    this.verbGain = this.ctx.createGain(); this.verbGain.gain.value = 0.55;
    this.verb.connect(this.verbGain); this.verbGain.connect(this.master);
    this.noiseBuf = this._noise(2);
    this._startDrone();
  }
  _impulse(sec, decay) {
    const r = this.ctx.sampleRate, len = Math.floor(r * sec), b = this.ctx.createBuffer(2, len, r);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  _noise(sec) {
    const r = this.ctx.sampleRate, b = this.ctx.createBuffer(1, r * sec, r), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  _out(node, wet = 0.3) {
    const dry = this.ctx.createGain(); dry.gain.value = 1;
    node.connect(dry); dry.connect(this._sp || this.master);
    if (wet > 0) { const w = this.ctx.createGain(); w.gain.value = wet; node.connect(w); w.connect(this.verb); }
  }
  _startDrone() {
    const c = this.ctx, g = c.createGain(); g.gain.value = 0.0;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320; f.Q.value = 4;
    const o1 = c.createOscillator(), o2 = c.createOscillator(), o3 = c.createOscillator();
    o1.type = 'sawtooth'; o1.frequency.value = 43.65; o2.type = 'sawtooth'; o2.frequency.value = 44.1; o3.type = 'sine'; o3.frequency.value = 65.4;
    const n = c.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true;
    const nf = c.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 500; nf.Q.value = 0.7;
    const ng = c.createGain(); ng.gain.value = 0.05;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.07; const lg = c.createGain(); lg.gain.value = 180;
    lfo.connect(lg); lg.connect(f.frequency);
    const lfo2 = c.createOscillator(); lfo2.frequency.value = 0.13; const lg2 = c.createGain(); lg2.gain.value = 300;
    lfo2.connect(lg2); lg2.connect(nf.frequency);
    [o1, o2, o3].forEach(o => o.connect(f)); n.connect(nf); nf.connect(ng); ng.connect(g); f.connect(g);
    this._out(g, 0.5);
    [o1, o2, o3, n, lfo, lfo2].forEach(o => o.start());
    g.gain.setTargetAtTime(0.12, c.currentTime, 2);
    this.droneNodes = { g, f };
  }
  setDroneTension(t) { // 0..1
    if (!this.droneNodes) return;
    this.droneNodes.g.gain.setTargetAtTime(0.1 + 0.12 * t, this.ctx.currentTime, 0.5);
  }
  applyEnabled() {
    if (!this.master) return;
    this.master.gain.setTargetAtTime(this.on ? this.volume : 0, this.ctx.currentTime, 0.05);
  }
  suspend() { try { this.ctx && this.ctx.suspend(); } catch (e) { /* */ } }
  resume() { try { this.ctx && this.ctx.state !== 'running' && this.ctx.resume(); } catch (e) { /* */ } }
  // heartbeat: rate 0 = off, else beats per minute
  update(dt, oil, active) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const danger = 1 - oil / 100;
    this.heartRate = active && danger > 0.2 ? 60 + danger * 90 : 0;
    if (this.heartRate > 0 && t >= this.nextBeat) {
      const vol = 0.25 + danger * 0.55;
      this._thump(t, vol); this._thump(t + 0.17, vol * 0.7);
      this.nextBeat = t + 60 / this.heartRate;
    } else if (this.heartRate === 0) this.nextBeat = t;
    if (active) {
      this.whisperTimer -= dt;
      if (this.whisperTimer <= 0) { this.whisper(0.15 + danger * 0.4); this.whisperTimer = 9 + Math.random() * 14 - danger * 6; }
    }
  }
  _thump(t, vol) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.15);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g); this._out(g, 0.05); o.start(t); o.stop(t + 0.25);
  }
  _noiseBurst(t, dur, type, freq, q, vol, wet = 0.4, pan = 0) {
    const c = this.ctx, n = c.createBufferSource(); n.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f); f.connect(g);
    let last = g;
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); last = p; }
    this._out(last, wet); n.start(t, Math.random()); n.stop(t + dur + 0.05);
    return f;
  }
  whisper(vol = 0.3) {
    if (!this.ctx) return; const t = this.ctx.currentTime, pan = Math.random() * 2 - 1;
    const syll = 3 + Math.floor(Math.random() * 5);
    for (let i = 0; i < syll; i++) {
      const st = t + i * (0.12 + Math.random() * 0.1);
      const f = this._noiseBurst(st, 0.16 + Math.random() * 0.1, 'bandpass', 1500 + Math.random() * 2500, 6, vol * 0.5, 0.8, pan);
      f.frequency.exponentialRampToValueAtTime(800 + Math.random() * 1500, st + 0.15);
    }
  }
  creak() {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(90, t); o.frequency.linearRampToValueAtTime(140, t + 0.4); o.frequency.linearRampToValueAtTime(70, t + 1.1);
    const am = c.createOscillator(); am.frequency.value = 28; const amg = c.createGain(); amg.gain.value = 0.5;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.08); g.gain.setValueAtTime(0.18, t + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 3;
    am.connect(amg); amg.connect(g.gain);
    o.connect(f); f.connect(g); this._out(g, 0.5); o.start(t); am.start(t); o.stop(t + 1.3); am.stop(t + 1.3);
    this._noiseBurst(t + 1.05, 0.25, 'lowpass', 300, 1, 0.4, 0.6);
  }
  unlock() { // metallic clack + chime
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    this._noiseBurst(t, 0.08, 'highpass', 2500, 1, 0.4, 0.3);
    [523.25, 659.25, 783.99, 1046.5].forEach((fr, i) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = fr;
      const s = t + 0.05 + i * 0.07; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.12, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 1.2);
      o.connect(g); this._out(g, 0.6); o.start(s); o.stop(s + 1.3);
    });
  }
  wrong() {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    [110, 116.5, 155.6].forEach(fr => {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(fr, t); o.frequency.exponentialRampToValueAtTime(fr * 0.7, t + 1.2);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
      o.connect(f); f.connect(g); this._out(g, 0.6); o.start(t); o.stop(t + 1.5);
    });
    this.whisper(0.6);
  }
  gavel() {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const s = t + i * 0.32, v = 0.6 * Math.pow(0.45, i);
      this._noiseBurst(s, 0.09, 'bandpass', 700, 2, v, 0.9);
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.frequency.setValueAtTime(180, s); o.frequency.exponentialRampToValueAtTime(90, s + 0.1);
      g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.15); o.connect(g); this._out(g, 0.9); o.start(s); o.stop(s + 0.2);
    }
  }
  tick() {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    this._noiseBurst(t, 0.03, 'highpass', 4000, 1, 0.15, 0.1);
  }
  scream() {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(), o2 = c.createOscillator(); o.type = 'sawtooth'; o2.type = 'square';
    o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(1400, t + 0.25); o.frequency.exponentialRampToValueAtTime(500, t + 1.2);
    o2.frequency.setValueAtTime(310, t); o2.frequency.exponentialRampToValueAtTime(1350, t + 0.3); o2.frequency.exponentialRampToValueAtTime(420, t + 1.2);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1200; f.Q.value = 1;
    o.connect(f); o2.connect(f); f.connect(g); this._out(g, 0.7); o.start(t); o2.start(t); o.stop(t + 1.5); o2.stop(t + 1.5);
    this._noiseBurst(t, 1.2, 'lowpass', 3000, 0.5, 0.5, 0.7);
  }
  // ---- 3D positional sounds (HRTF panner) ----
  setListener(x, y, z, yaw) {
    if (!this.ctx) return; const L = this.ctx.listener, fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    if (L.positionX) { L.positionX.value = x; L.positionY.value = y; L.positionZ.value = z; L.forwardX.value = fx; L.forwardY.value = 0; L.forwardZ.value = fz; L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0; }
    else if (L.setPosition) { L.setPosition(x, y, z); L.setOrientation(fx, 0, fz, 0, 1, 0); }
  }
  _at(x, y, z, fn) {
    if (!this.ctx) return; const p = this.ctx.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 1.5; p.maxDistance = 40; p.rolloffFactor = 1.4;
    if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; } else p.setPosition(x, y, z);
    p.connect(this.master); this._sp = p; try { fn(); } finally { this._sp = null; }
  }
  ghostStep(x, y, z) { if (!this.ctx) return; const t = this.ctx.currentTime; this._at(x, y, z, () => { this._noiseBurst(t, 0.22, 'lowpass', 180 + Math.random() * 60, 1, 0.5, 0.6); this._noiseBurst(t + 0.05, 0.3, 'bandpass', 900, 3, 0.05, 0.8); }); }
  whisper3d(x, y, z, vol = 0.5) { this._at(x, y, z, () => this.whisper(vol)); }
  slam(x, y, z) { if (!this.ctx) return; const t = this.ctx.currentTime; this._at(x, y, z, () => { this._thump(t, 0.9); this._noiseBurst(t, 0.5, 'lowpass', 500, 1, 0.6, 0.9); this._noiseBurst(t + 0.02, 0.15, 'bandpass', 2500, 2, 0.15, 0.6); }); }
  bookFall(x, y, z) { if (!this.ctx) return; const t = this.ctx.currentTime; this._at(x, y, z, () => { this._noiseBurst(t, 0.25, 'highpass', 3000, 1, 0.05, 0.5); this._thump(t + 0.45, 0.6); this._noiseBurst(t + 0.45, 0.2, 'lowpass', 700, 1, 0.4, 0.7); }); }
  braz(x, y, z) { if (!this.ctx) return; const t = this.ctx.currentTime; this._at(x, y, z, () => { this._noiseBurst(t, 0.9, 'bandpass', 700, 0.7, 0.4, 0.5); this._noiseBurst(t + 0.1, 1.2, 'lowpass', 300, 1, 0.3, 0.4); }); }
  step() {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    this._noiseBurst(t, 0.12, 'lowpass', 380 + Math.random() * 120, 1, 0.12, 0.25);
  }
  win() {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    [261.6, 329.6, 392, 523.3, 659.3, 784].forEach((fr, i) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = fr; const s = t + i * 0.18;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.14, s + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, s + 2.5);
      o.connect(g); this._out(g, 0.7); o.start(s); o.stop(s + 2.6);
    });
  }
  _tone(fr, s, dur, vol, type = 'triangle', fr2 = 0, wet = 0.5) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(fr, s);
    if (fr2) o.frequency.exponentialRampToValueAtTime(fr2, s + dur);
    g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
    o.connect(g); this._out(g, wet); o.start(s); o.stop(s + dur + 0.05);
  }
  pickup() { // sparkly rising chime
    if (!this.ctx) return; const t = this.ctx.currentTime;
    [880, 1174.7, 1568, 2093].forEach((f, i) => this._tone(f, t + i * 0.06, 0.5, 0.09, 'sine'));
    this._noiseBurst(t, 0.25, 'highpass', 6000, 1, 0.06, 0.4);
  }
  pop() { if (!this.ctx) return; const t = this.ctx.currentTime; this._tone(300, t, 0.18, 0.12, 'sine', 900, 0.3); }
  keyTurn() { // insert scrape + two clicks
    if (!this.ctx) return; const t = this.ctx.currentTime;
    this._noiseBurst(t, 0.35, 'bandpass', 3200, 4, 0.12, 0.2);
    this._noiseBurst(t + 0.5, 0.04, 'highpass', 2500, 1, 0.45, 0.2); this._tone(1900, t + 0.5, 0.08, 0.08, 'square', 0, 0.2);
    this._noiseBurst(t + 0.85, 0.05, 'highpass', 1800, 1, 0.55, 0.3); this._tone(1300, t + 0.85, 0.1, 0.09, 'square', 0, 0.3);
  }
  thunk() { // padlock hits the floor
    if (!this.ctx) return; const t = this.ctx.currentTime;
    this._tone(140, t, 0.25, 0.3, 'sine', 60, 0.5); this._noiseBurst(t, 0.12, 'bandpass', 1400, 3, 0.35, 0.5);
    [2300, 3100].forEach((f, i) => this._tone(f, t + 0.02 + i * 0.03, 0.6, 0.04, 'sine', 0, 0.6));
  }
  pageFlip(n = 4) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    for (let i = 0; i < n; i++) this._noiseBurst(t + 0.25 + i * 0.16, 0.12, 'bandpass', 2500 + Math.random() * 1500, 1.2, 0.18, 0.15);
  }
  bigCreak() { // slow heavy door
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(115, t + 1.0); o.frequency.linearRampToValueAtTime(85, t + 2.0); o.frequency.linearRampToValueAtTime(55, t + 3.0);
    const am = c.createOscillator(); am.frequency.setValueAtTime(18, t); am.frequency.linearRampToValueAtTime(30, t + 2.5); const amg = c.createGain(); amg.gain.value = 0.6;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.2, t + 0.2); g.gain.setValueAtTime(0.2, t + 2.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 2.5;
    am.connect(amg); amg.connect(g.gain); o.connect(f); f.connect(g); this._out(g, 0.7);
    o.start(t); am.start(t); o.stop(t + 3.3); am.stop(t + 3.3);
    this._noiseBurst(t + 3.0, 0.4, 'lowpass', 220, 1, 0.5, 0.8);
  }
  ignite() { if (!this.ctx) return; const t = this.ctx.currentTime; this._noiseBurst(t, 0.6, 'lowpass', 1200, 0.7, 0.35, 0.3); this._tone(90, t, 0.4, 0.1, 'sine', 50, 0.2); }

  // ---- v4 mix: duck the drone under questions, drier mix outdoors, outdoor ambience ----
  mix(mode) { // 'room' | 'question' | 'outside'
    if (!this.ctx || this._mixMode === mode) return; this._mixMode = mode; const t = this.ctx.currentTime;
    this.verbGain.gain.setTargetAtTime(mode === 'outside' ? 0.18 : 0.55, t, 0.6);
    if (this.droneNodes) this.droneNodes.f.frequency.setTargetAtTime(mode === 'question' ? 180 : mode === 'outside' ? 220 : 320, t, 0.4);
    this._duck = mode === 'question' ? 0.5 : mode === 'outside' ? 0.45 : 1;
  }
  setDroneTensionV4(t) { if (!this.droneNodes) return; this.droneNodes.g.gain.setTargetAtTime((0.1 + 0.12 * t) * (this._duck || 1), this.ctx.currentTime, 0.5); }
  outdoor(on) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    if (on && !this._amb) {
      const g = c.createGain(); g.gain.value = 0; g.connect(this.master); g.gain.setTargetAtTime(1, t, 1.5);
      const n = c.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380; const wg = c.createGain(); wg.gain.value = 0.07;
      const lfo = c.createOscillator(); lfo.frequency.value = 0.09; const lg = c.createGain(); lg.gain.value = 0.05; lfo.connect(lg); lg.connect(wg.gain); n.connect(f); f.connect(wg); wg.connect(g); n.start(); lfo.start();
      this._amb = { g, nodes: [n, lfo], timer: 0 };
    } else if (!on && this._amb) { const a = this._amb; a.g.gain.setTargetAtTime(0, t, 0.3); setTimeout(() => { a.nodes.forEach(x => { try { x.stop(); } catch (e) { /* */ } }); a.g.disconnect(); }, 1500); this._amb = null; }
  }
  ambTick(dt) { // crickets, owl, distant dog
    const a = this._amb; if (!a || this.ctx.state !== 'running') return; a.timer -= dt; const c = this.ctx, t = c.currentTime;
    if (Math.random() < dt * 2.2) { const fr = 4200 + Math.random() * 900, pan = Math.random() * 2 - 1; for (let i = 0; i < 3; i++) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = fr; g.gain.setValueAtTime(0.0001, t + i * 0.06); g.gain.exponentialRampToValueAtTime(0.018, t + i * 0.06 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.06 + 0.045); let last = g; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); last = p; } o.connect(g); last.connect(a.g); o.start(t + i * 0.06); o.stop(t + i * 0.06 + 0.05); } }
    if (a.timer <= 0) { a.timer = 9 + Math.random() * 12; if (Math.random() < 0.6) { [0, 0.45].forEach((d, k) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(k ? 330 : 390, t + d); o.frequency.exponentialRampToValueAtTime(k ? 300 : 360, t + d + 0.35); g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.06, t + d + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.4); o.connect(g); this._out(g, 0.6); o.start(t + d); o.stop(t + d + 0.45); }); }
      else { const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(); o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 900; o.frequency.setValueAtTime(500, t); o.frequency.linearRampToValueAtTime(760, t + 0.5); o.frequency.linearRampToValueAtTime(420, t + 1.8); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.025, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9); o.connect(f); f.connect(g); this._out(g, 0.9); o.start(t); o.stop(t + 2); } }
  }
  breath() { if (!this.ctx) return; const t = this.ctx.currentTime; for (let i = 0; i < 3; i++) this._noiseBurst(t + i * 0.55, 0.4, 'bandpass', 900, 0.8, 0.07, 0.1); }
  bell() { if (!this.ctx) return; const t = this.ctx.currentTime; [520, 1310, 2080].forEach((f, i) => this._tone(f, t, 2.4 - i * 0.6, 0.08 / (i + 1), 'sine', 0, 0.7)); }
}
