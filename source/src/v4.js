// v4 systems: performance manager, minimap + full map + compass + objective, stamina/crouch,
// quest log, achievements, journal (lore + wrong-answer review), local leaderboard, tutorial, vibration.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const ACH = [
  ['पहला कदम', 'पहला ताला खोला'], ['पन्नों का खोजी', 'सभी 8 श्राप के पन्ने पढ़े'], ['तेज़ दिमाग', 'लगातार 5 सही उत्तर'],
  ['छाया से बचे', 'पीछा करती छाया से आले में छिपकर बचे'], ['मुहर-धारी', 'पहला कमरा पूरा किया'], ['पाँचों मुहरें', 'सभी 5 कमरे पूरे'],
  ['पहेली उस्ताद', '3 कमरों की पहेलियाँ हल कीं'], ['तहखाना जीता', 'अंतिम श्राप के 10 प्रश्न पार किए'], ['आज़ादी', 'हवेली का फाटक खोलकर भोर तक पहुँचे'],
  ['बेदाग़', 'एक भी बार पकड़े बिना जीते'], ['समीक्षक', 'गलत उत्तरों की समीक्षा खोली'], ['धावक', 'कुल 60 सेकंड दौड़े'],
  ['पहेली-भंजक', 'बाहर की पहली पहेली हल की'], ['50 सही', 'कुल 50 सही उत्तर']
];
const SUBJ = { his: 'इतिहास', geo: 'भूगोल', hry: 'हरियाणा GK', sci: 'विज्ञान', pol: 'संविधान', boss: 'मिश्रित' };
const FILE_OF = { his: 'history', geo: 'geography', hry: 'haryana_gk', sci: 'science', pol: 'polity', boss: 'boss' };

export function initV4(C) {
  const { G, Z, $, renderer, camera } = C;
  const S = () => C.getSave();
  const V = { stam: 1, crouch: false, sprintT: 0, eye: 1.6, mapOpen: false, fps: 60 };
  const sv = S(); sv.ach = sv.ach | 0; sv.wrong = Array.isArray(sv.wrong) ? sv.wrong : []; sv.board = Array.isArray(sv.board) ? sv.board : []; sv.stats = Object.assign({ caught: 0, sprint: 0, runCaught: 0 }, sv.stats || {});

  // ---------------- vibration ----------------
  V.vib = (p) => { try { if (navigator.vibrate && S().settings.vib !== false) navigator.vibrate(p); } catch (e) { /* */ } };

  // ---------------- achievements ----------------
  V.unlock = (i) => {
    const s = S(); if (s.ach & (1 << i)) return; s.ach |= (1 << i); C.persist();
    V._achQ = V._achQ || []; V._achQ.push(i); if (!V._achBusy) V._achNext();
  };
  V._achNext = () => {
    const q = V._achQ; if (!q || !q.length) { V._achBusy = false; return; } V._achBusy = true;
    const wait = Math.max(0, (window.__toastUntil || 0) - performance.now());
    setTimeout(() => {
      if ((window.__toastUntil || 0) > performance.now()) { V._achNext(); return; }
      const i = q.shift(), el = $('achpop'), h = $('hud'); el.innerHTML = `🏆 <b>उपलब्धि:</b> ${ACH[i][0]}<br><small>${ACH[i][1]}</small>`; el.classList.add('show'); h && h.classList.add('busy'); C.audio.pickup && C.audio.pickup();
      clearTimeout(V._achT); V._achT = setTimeout(() => { el.classList.remove('show'); if ((window.__toastUntil || 0) <= performance.now()) h && h.classList.remove('busy'); setTimeout(V._achNext, 400); }, 3000);
    }, wait + 150);
  };
  V.event = (name, a) => {
    const s = S();
    if (name === 'lock') V.unlock(0);
    if (name === 'page' && C.popcount(s.pages) >= 8) V.unlock(1);
    if (name === 'streak' && a >= 5) V.unlock(2);
    if (name === 'hidefromghost') V.unlock(3);
    if (name === 'room') { V.unlock(4); if (s.done.slice(0, 5).every(Boolean)) V.unlock(5); }
    if (name === 'puzzle' && s.puz.filter(Boolean).length >= 3) V.unlock(6);
    if (name === 'boss') V.unlock(7);
    if (name === 'escape') { V.unlock(8); if (!s.stats.runCaught) V.unlock(9); }
    if (name === 'riddle') V.unlock(12);
    if (name === 'caught') { s.stats.caught++; s.stats.runCaught++; C.persist(); V.vib([80, 40, 200]); }
    if (s.totalCorrect >= 50) V.unlock(13);
  };

  // ---------------- wrong answers (for revision) ----------------
  V.onAnswer = (q, ok) => {
    const s = S(); if (!q || !q.id) return;
    const i = s.wrong.indexOf(q.id);
    if (!ok) { if (i >= 0) s.wrong.splice(i, 1); s.wrong.unshift(q.id); if (s.wrong.length > 60) s.wrong.length = 60; V.vib(60); }
    else if (i >= 0 && G.reviewMode) s.wrong.splice(i, 1);
    if (ok) V.event('streak', G.streak);
  };

  // ---------------- performance manager ----------------
  // adaptive pixel ratio (mobile cap 1.5) + first-load fps probe that picks the graphics level
  const P = { acc: 0, n: 0, t: 0, probe: null, pr: renderer.getPixelRatio() };
  V.basePR = () => { const q = C.quality(), dpr = window.devicePixelRatio || 1; return Math.min(dpr, C.isMobile ? (q === 'high' ? 1.5 : q === 'med' ? 1.25 : 0.9) : (q === 'high' ? 2 : q === 'med' ? 1.5 : 1)); };
  V.resetPR = () => { P.pr = V.basePR(); renderer.setPixelRatio(P.pr); C.onResize(); };
  V.startProbe = () => { if (S().settings.quality === 'auto' && !S().autoQ) P.probe = { t: 0, frames: 0, time: 0 }; };
  function perf(rawDt) {
    if (G.state !== 'play') { P.t = 0; P.acc = 0; P.n = 0; return; }
    const d = Math.min(rawDt, 0.25); P.acc += d; P.n++;
    if (P.probe) { const pb = P.probe; pb.t += d; if (pb.t > 1.5) { pb.frames++; pb.time += d; } // skip warm-up
      if (pb.t > 6.5) { const fps = pb.frames / Math.max(0.001, pb.time); const q = fps < 26 ? 'low' : fps < 48 || C.isMobile ? 'med' : 'high'; S().autoQ = q; S().autoFps = Math.round(fps); P.probe = null; C.persist(); C.applyQuality(); V.resetPR(); C.toast(`⚙ ग्राफ़िक्स स्वतः "${{ low: 'कम', med: 'मध्यम', high: 'उच्च' }[q]}" पर सेट (${Math.round(fps)} FPS)`, 3); } }
    if (P.acc >= 2) {
      const fps = P.n / P.acc; V.fps = fps; P.acc = 0; P.n = 0;
      const cap = V.basePR(), min = C.isMobile ? 0.6 : 0.75;
      if (fps < 38 && P.pr > min) { P.pr = Math.max(min, P.pr - 0.15); renderer.setPixelRatio(P.pr); C.onResize(); }
      else if (fps > 56 && P.pr < cap) { P.pr = Math.min(cap, P.pr + 0.1); renderer.setPixelRatio(P.pr); C.onResize(); }
    }
  }
  // visibility culling: the hall and the active room only render when you can actually see them (door open / inside)
  function content(g) { // move every non-light child into one sub-group once, so hiding never touches light counts (no shader recompiles)
    if (g.userData.content) return g.userData.content;
    const c = new THREE.Group(); c.name = 'v4content'; const ks = g.children.filter(o => !o.isLight); ks.forEach(o => c.add(o)); g.add(c); g.userData.content = c; return c;
  }
  function setVis(g, v) { if (!g) return; const c = content(g); if (c.visible !== v) c.visible = v; }
  function cull() {
    const H = Z.hub; if (!H) return;
    if (G.mode === 'outside') return;
    const z = Z.zone;
    if (z >= 0 && G.state !== 'menu' && G.state !== 'boot') {
      const d = H.doors[z]; const near = d && (d.open > 0.01 || Math.hypot(G.pos.x - d.x, G.pos.z - d.z) < 4);
      setVis(H.group, !!near); if (Z.ghost) Z.ghost.obj.visible = Z.ghost.obj.visible && !!near;
      if (G.room) setVis(G.room.group, true);
    } else {
      setVis(H.group, true);
      if (G.room && G.state !== 'ending') { const d = H.doors[G.room.idx]; setVis(G.room.group, !!(d && (d.open > 0.01 || G.state === 'menu'))); }
    }
  }

  // ---------------- stamina / crouch ----------------
  V.speedMul = (moving, dt) => {
    const want = (C.keys.ShiftLeft || C.keys.ShiftRight || C.move.run) && moving && !V.crouch;
    let m = 1;
    if (want && V.stam > 0.02 && !V.tired) { m = 1.7; V.stam = Math.max(0, V.stam - dt * 0.2); V.sprintT += dt; S().stats.sprint += dt; if (V.stam <= 0.02) { V.tired = true; C.audio.breath && C.audio.breath(); } if (S().stats.sprint > 60) V.unlock(11); }
    else { V.stam = Math.min(1, V.stam + dt * (moving ? 0.1 : 0.18)); if (V.stam > 0.35) V.tired = false; }
    if (V.crouch) m = 0.5;
    V.eye += ((V.crouch ? 1.12 : 1.6) - V.eye) * Math.min(1, dt * 8);
    const b = $('stam'); if (b) { b.style.width = (V.stam * 100).toFixed(0) + '%'; b.parentNode.classList.toggle('hidden', V.stam > 0.99); b.classList.toggle('tired', !!V.tired); }
    return m;
  };
  V.sightMul = () => V.crouch ? 0.55 : 1;
  V.toggleCrouch = () => { V.crouch = !V.crouch; $('bCrouch').classList.toggle('on', V.crouch); C.toast(V.crouch ? '🧎 झुककर चल रहे हैं — छाया कम देख पाएगी' : 'खड़े हो गए', 1.4); };

  // ---------------- map data ----------------
  const ROOM_RECTS = () => {
    const out = [], { HALL, PLACES, ROOMS } = C, CL = 8, RL = 20;
    out.push({ k: 'hall', x0: HALL.x0, x1: HALL.x1, z0: HALL.z0, z1: HALL.z1, name: 'मुख्य हॉल', z: -1 });
    PLACES.forEach((p, i) => {
      const e = p.s < 0 ? HALL.z0 : HALL.z1, s = p.s;
      const c0 = e, c1 = e + s * CL, r1 = e + s * (CL + RL), q1 = r1 + s * 6;
      out.push({ k: 'cor', x0: p.x - 1.5, x1: p.x + 1.5, z0: Math.min(c0, c1), z1: Math.max(c0, c1), z: i });
      out.push({ k: 'room', x0: p.x - 6, x1: p.x + 6, z0: Math.min(c1, r1), z1: Math.max(c1, r1), name: ROOMS[i].name, z: i, cx: p.x, cz: (c1 + r1) / 2, acc: ROOMS[i].accent });
      if (i < 5) out.push({ k: 'cor', x0: p.x - 1.2, x1: p.x + 1.2, z0: Math.min(r1, q1), z1: Math.max(r1, q1), z: i });
    });
    return out;
  };
  // ---------------- objective ----------------
  const v3 = new THREE.Vector3();
  function nearestLock(R, pred) { let b = null, bd = 1e9; R.locks.forEach(l => { if (l && l.state === 'locked' && l.wpos && pred(l)) { const d = Math.hypot(l.wpos.x - G.pos.x, l.wpos.z - G.pos.z); if (d < bd) { bd = d; b = l; } } }); return b; }
  V.objective = () => {
    const s = S(), H = Z.hub;
    if (G.mode === 'outside' && C.outside()) return C.outside().objective();
    if (G.mode === 'daily') { const R = Z.rooms[5]; return { text: 'वेदी पर दैनिक श्राप', pos: R && R.altar && R.altar.wpos }; }
    if (!H) return null;
    if (!(s.pages & 1) && Z.zone === -1) { const pg = Z.pages.find(p => p.id === 0); return { text: 'हॉल में चमकता पन्ना पढ़ें', pos: pg && pg.wpos }; }
    const z = Z.zone;
    if (z >= 0 && z < 5 && !s.done[z] && Z.rooms[z]) {
      const R = Z.rooms[z]; const pads = R.locks.filter(l => l && l.type === 'padlock');
      const openPads = pads.filter(l => l.state === 'open').length;
      if (openPads < 3 && G.inv.keys > 0) { const l = nearestLock(R, l => l.type === 'padlock'); if (l) return { text: `बड़े दरवाज़े का ताला खोलें (${openPads}/3)`, pos: l.wpos }; }
      if (openPads < 3) { const l = nearestLock(R, l => l.type !== 'padlock'); if (l) return { text: `${{ door: 'अलमारी', chest: 'संदूक', book: 'जंजीर वाली किताब' }[l.type] || 'संदूक'} खोलकर चाबी ढूँढें`, pos: l.wpos }; }
      if (R.exit) { R.group.localToWorld(v3.set(0, 1, -10)); return { text: 'बड़े दरवाज़े से मुहर तक जाएँ', pos: v3.clone() }; }
    }
    if (z === 5) { const R = Z.rooms[5]; return { text: s.won ? 'वेदी के पीछे का रास्ता' : 'वेदी पर अंतिम श्राप का सामना करें', pos: R && R.altar && R.altar.wpos }; }
    if (z >= 0 && s.done[z]) {
      const pid = 2 + z; if (pid < 8 && !(s.pages & (1 << pid))) { const pg = Z.pages.find(p => p.id === pid); if (pg) return { text: 'मुहर के पास का पन्ना पढ़ें', pos: pg.wpos }; }
      const d = H.doors[z]; return { text: 'मुख्य हॉल लौटें', pos: d && new THREE.Vector3(d.x, 1, d.z) };
    }
    if (C.bossOpen()) { const d = H.doors[5]; return { text: '⛓ तहखाने का फाटक — अंतिम श्राप', pos: d && new THREE.Vector3(d.x, 1, d.z) }; }
    const order = [0, 3, 1, 4, 2]; let best = null, bd = 1e9;
    for (const i of order) if (!s.done[i]) { const d = H.doors[i]; if (!d) continue; const dd = Math.hypot(d.x - G.pos.x, d.z - G.pos.z); if (dd < bd) { bd = dd; best = i; } }
    if (best !== null) { const d = H.doors[best]; return { text: `${C.ROOMS[best].name} का दरवाज़ा`, pos: new THREE.Vector3(d.x, 1, d.z) }; }
    return null;
  };

  // ---------------- minimap / map / compass rendering ----------------
  const mm = $('minimap'), mctx = mm.getContext('2d'), cb = $('compass'), cctx = cb.getContext('2d'), fm = $('fullmap'), fctx = fm.getContext('2d');
  function drawMap(g, W, Hh, cx, cz, sc, full) {
    g.clearRect(0, 0, W, Hh);
    g.fillStyle = full ? 'rgba(10,6,3,0.96)' : 'rgba(10,6,3,0.72)'; g.fillRect(0, 0, W, Hh);
    const X = x => W / 2 + (x - cx) * sc, Y = z => Hh / 2 + (z - cz) * sc; const s = S();
    const out = G.mode === 'outside' && C.outside();
    const rects = out ? out.mapRects() : ROOM_RECTS();
    for (const r of rects) {
      const cur = out ? r.cur : (r.z === Z.zone && (r.k === 'room' || r.k === 'hall'));
      const done = !out && r.z >= 0 && s.done[r.z];
      g.fillStyle = r.fill || (cur ? 'rgba(255,190,90,0.45)' : done ? 'rgba(80,200,110,0.30)' : r.k === 'cor' ? 'rgba(150,110,70,0.35)' : 'rgba(150,110,70,0.28)');
      g.strokeStyle = cur ? '#ffcf7a' : done ? '#60e080' : 'rgba(220,170,110,0.6)'; g.lineWidth = cur ? 2.5 : 1.2;
      g.fillRect(X(r.x0), Y(r.z0), (r.x1 - r.x0) * sc, (r.z1 - r.z0) * sc); g.strokeRect(X(r.x0), Y(r.z0), (r.x1 - r.x0) * sc, (r.z1 - r.z0) * sc);
      if (full && r.name) { g.fillStyle = '#f6e2b8'; g.font = `700 ${Math.max(11, Math.round(sc * 1.6))}px NSD, sans-serif`; g.textAlign = 'center'; g.fillText((done ? '✓ ' : '') + r.name, X(r.cx ?? (r.x0 + r.x1) / 2), Y(r.cz ?? (r.z0 + r.z1) / 2)); }
      else if (done && r.k === 'room') { g.fillStyle = '#7dff9a'; g.font = `700 ${Math.round(sc * 4)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✓', X(r.cx), Y(r.cz)); }
    }
    if (out && out.mapMarks) for (const m of out.mapMarks()) { g.fillStyle = m.c; g.beginPath(); g.arc(X(m.x), Y(m.z), Math.max(3, sc * 0.9), 0, 7); g.fill(); if (full && m.n) { g.fillStyle = '#f6e2b8'; g.font = `600 ${Math.max(10, Math.round(sc * 1.3))}px NSD, sans-serif`; g.textAlign = 'center'; g.fillText(m.n, X(m.x), Y(m.z) - sc * 1.6); } }
    // objective
    const ob = V.curObj;
    if (ob && ob.pos) { const ox = X(ob.pos.x), oy = Y(ob.pos.z); const tt = performance.now() / 300; g.strokeStyle = '#ffd24a'; g.lineWidth = 2; g.beginPath(); g.arc(ox, oy, 5 + Math.sin(tt) * 2, 0, 7); g.stroke(); g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(ox, oy, 2.5, 0, 7); g.fill(); }
    // ghost (only when close & in hall, as a faint red dot)
    if (!out && Z.ghost && Z.zone === -1 && Math.hypot(Z.ghost.x - G.pos.x, Z.ghost.z - G.pos.z) < 12) { g.fillStyle = 'rgba(255,40,30,0.75)'; g.beginPath(); g.arc(X(Z.ghost.x), Y(Z.ghost.z), 3.5, 0, 7); g.fill(); }
    // player arrow with facing
    const fx = -Math.sin(G.yaw), fz = -Math.cos(G.yaw), a = Math.atan2(fz, fx);
    g.save(); g.translate(X(G.pos.x), Y(G.pos.z)); g.rotate(a); const L = full ? 11 : 9;
    g.fillStyle = 'rgba(255,220,140,0.18)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, L * 3.2, -0.5, 0.5); g.closePath(); g.fill();
    g.fillStyle = '#fff2c8'; g.strokeStyle = '#000'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, 0); g.lineTo(-L * 0.6, L * 0.6); g.lineTo(-L * 0.25, 0); g.lineTo(-L * 0.6, -L * 0.6); g.closePath(); g.fill(); g.stroke(); g.restore();
    // north marker
    g.fillStyle = '#ff8a6a'; g.font = '700 13px NSD, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText('उ ↑', W - 18, 4);
  }
  const DIRS = [[0, 'उ'], [45, 'उपू'], [90, 'पू'], [135, 'दपू'], [180, 'द'], [225, 'दप'], [270, 'प'], [315, 'उप']];
  function drawCompass() {
    const W = cb.width, Hh = cb.height, g = cctx; g.clearRect(0, 0, W, Hh);
    const head = ((-G.yaw * 180 / Math.PI) % 360 + 360) % 360, span = 150, ppd = W / span;
    g.fillStyle = 'rgba(10,6,3,0.55)'; g.fillRect(0, 0, W, Hh);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let dgr = 0; dgr < 360; dgr += 15) {
      let off = ((dgr - head + 540) % 360) - 180; if (Math.abs(off) > span / 2) continue; const x = W / 2 + off * ppd;
      const lab = DIRS.find(d => d[0] === dgr);
      if (lab) { g.fillStyle = dgr === 0 ? '#ff8a6a' : '#f3dfb5'; g.font = `700 ${lab[1].length > 1 ? 13 : 17}px NSD, sans-serif`; g.fillText(lab[1], x, Hh / 2 + 1); }
      else { g.fillStyle = 'rgba(243,223,181,0.55)'; g.fillRect(x - 1, Hh * 0.62, 2, Hh * 0.3); }
    }
    const ob = V.curObj;
    if (ob && ob.pos) {
      const dx = ob.pos.x - G.pos.x, dz = ob.pos.z - G.pos.z; const brg = ((Math.atan2(dx, -dz) * 180 / Math.PI) + 360) % 360;
      let off = ((brg - head + 540) % 360) - 180; const clamped = Math.max(-span / 2 + 4, Math.min(span / 2 - 4, off)); const x = W / 2 + clamped * ppd;
      g.fillStyle = '#ffd24a'; g.beginPath(); g.moveTo(x, Hh - 2); g.lineTo(x - 7, Hh - 13); g.lineTo(x + 7, Hh - 13); g.closePath(); g.fill();
      if (Math.abs(off) > span / 2) { g.font = '700 16px sans-serif'; g.fillText(off < 0 ? '◀' : '▶', off < 0 ? 10 : W - 10, Hh / 2); }
      V.objDist = Math.hypot(dx, dz); V.objOff = off;
    }
    g.fillStyle = '#fff'; g.fillRect(W / 2 - 1, 0, 2, 6);
  }
  let mapT = 0, objT = 0;
  V.frame = (dt, t, rawDt) => {
    perf(rawDt); cull();
    if (G.state === 'play' || G.state === 'paused') { if (G.mode === 'story' || G.mode === 'outside') { G.runT = (G.runT || 0) + (G.state === 'play' ? dt : 0); } }
    if (G.state !== 'play') return;
    objT -= dt; if (objT <= 0) { objT = 0.4; V.curObj = V.objective(); const o = V.objOff, arr = (V.curObj && V.curObj.pos && o !== undefined) ? (Math.abs(o) < 25 ? '⬆ ' : o < -110 || o > 110 ? '⬇ ' : o < 0 ? '⬅ ' : '➡ ') : ''; $('objtext').textContent = V.curObj ? arr + V.curObj.text + (V.objDist !== undefined && V.curObj.pos ? ` · ${Math.round(V.objDist)} मी` : '') : ''; }
    mapT -= dt; if (mapT <= 0) { mapT = C.isMobile ? 0.1 : 0.05; const out = G.mode === 'outside'; drawMap(mctx, mm.width, mm.height, G.pos.x, G.pos.z, out ? 2.6 : 3.4, false); drawCompass(); }
  };
  V.openMap = () => {
    if (G.state !== 'play') return; G.state = 'map'; C.exitPointer(); C.show('map');
    const box = fm.parentNode; const w = Math.min(box.clientWidth || 360, 720), h = Math.min(Math.round(w * 1.15), Math.round(window.innerHeight * 0.68)); fm.width = w * 2; fm.height = h * 2; fm.style.width = w + 'px'; fm.style.height = h + 'px';
    const out = G.mode === 'outside' && C.outside();
    const b = out ? out.mapBounds() : { x0: -25, x1: 25, z0: -39, z1: 39 };
    const sc = Math.min(fm.width / (b.x1 - b.x0 + 4), fm.height / (b.z1 - b.z0 + 4));
    V.curObj = V.objective(); drawMap(fctx, fm.width, fm.height, (b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, sc, true);
    const s = S(); $('mapinfo').textContent = out ? out.mapInfo() : `मुहरें ${s.done.slice(0, 5).filter(Boolean).length}/5 · 📜 ${C.popcount(s.pages)}/8 · ${V.curObj ? 'अगला: ' + V.curObj.text : ''}`;
  };

  // ---------------- journal (lore / wrong-answer review / quests / achievements / leaderboard) ----------------
  V.openJournal = async (tab = 'quest') => {
    if (G.state === 'play') { G.state = 'journal'; C.exitPointer(); }
    C.show('journal', G.state === 'menu' || G.state === 'paused');
    document.querySelectorAll('#jtabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
    const el = $('jbody'), s = S(); el.innerHTML = '';
    if (tab === 'quest') {
      const q = []; const ob = V.objective();
      if (ob) q.push(`<p class="cur">🎯 <b>अभी:</b> ${C.escapeHTML(ob.text)}</p>`);
      q.push(`<p>${s.pages & 1 ? '✅' : '⬜'} हॉल का पहला पन्ना पढ़ें</p>`);
      [0, 3, 1, 4, 2].forEach(i => q.push(`<p>${s.done[i] ? '✅' : '⬜'} ${C.ROOMS[i].name}: 3 बड़े ताले खोलकर मुहर पाएँ</p>`));
      q.push(`<p>${s.won ? '✅' : '⬜'} तहखाना: अंतिम श्राप के 10 प्रश्न</p>`);
      q.push(`<p>${s.esc ? '✅' : '⬜'} हवेली से बाहर: 4 पहेलियाँ हल करके फाटक खोलें, भोर तक सड़क पर पहुँचें</p>`);
      q.push(`<p class="menu-hint">📜 पन्ने ${C.popcount(s.pages)}/8 · 🧩 पहेलियाँ ${s.puz.filter(Boolean).length}/3 · 🏆 उपलब्धियाँ ${popc(s.ach)}/${ACH.length}</p>`);
      el.innerHTML = q.join('');
    } else if (tab === 'lore') {
      const P = C.PAGES; let h = ''; P.forEach((p, i) => { h += (s.pages & (1 << i)) ? `<details><summary>📜 ${C.escapeHTML(p.t)}</summary><p>${C.escapeHTML(p.b)}</p></details>` : `<p class="locked">🔒 पन्ना ${i + 1} — अभी नहीं मिला</p>`; });
      el.innerHTML = h;
    } else if (tab === 'wrong') {
      V.unlock(10);
      if (!s.wrong.length) { el.innerHTML = '<p>अभी कोई गलत उत्तर नहीं। 👏 गलत हुए प्रश्न यहाँ सही उत्तर और व्याख्या के साथ दिखेंगे — परीक्षा से पहले दोहराएँ।</p>'; return; }
      el.innerHTML = '<p class="menu-hint">लोड हो रहा है…</p>';
      const files = [...new Set(s.wrong.map(id => FILE_OF[id.split('-')[0]]).filter(Boolean))];
      const banks = await Promise.all(files.map(f => C.getBank(f))); const byId = {}; banks.flat().forEach(q => { byId[q.id] = q; });
      let h = `<p class="menu-hint">${s.wrong.length} प्रश्न · सही उत्तर हरे रंग में · HSSC दोहराव के लिए</p>`;
      for (const id of s.wrong) { const q = byId[id]; if (!q) continue; const pre = id.split('-')[0];
        h += `<div class="rev"><div class="rq"><span class="tag">${SUBJ[pre] || ''}</span> ${C.escapeHTML(q.question_hi)}</div><div class="ra">✔ ${C.escapeHTML(q.options_hi[q.answer_index])}</div>${q.explanation_hi ? `<div class="rx">${C.escapeHTML(q.explanation_hi)}</div>` : ''}<div class="rt">${C.tagHTML(q)}</div></div>`; }
      h += '<button class="btn small" id="jClearWrong">✔ समीक्षा पूरी — सूची साफ़ करें</button>';
      el.innerHTML = h; const cbtn = $('jClearWrong'); if (cbtn) cbtn.onclick = (e) => { e.stopPropagation(); s.wrong = []; C.persist(); V.openJournal('wrong'); };
    } else if (tab === 'ach') {
      el.innerHTML = ACH.map((a, i) => `<p class="${s.ach & (1 << i) ? 'got' : 'locked'}">${s.ach & (1 << i) ? '🏆' : '🔒'} <b>${a[0]}</b> — ${a[1]}</p>`).join('');
    } else if (tab === 'board') {
      const b = s.board; el.innerHTML = b.length ? '<table class="lb"><tr><th>#</th><th>अंक</th><th>समय</th><th>तारीख</th></tr>' + b.map((r, i) => `<tr${r.me ? ' class="me"' : ''}><td>${i + 1}</td><td>${r.s}</td><td>${fmtT(r.t)}</td><td>${r.d}</td></tr>`).join('') + '</table><p class="menu-hint">इस डिवाइस के सबसे अच्छे 5 पूरे खेल (हवेली से बाहर निकलने तक)।</p>' : '<p>अभी कोई पूरा खेल नहीं। हवेली से भोर तक बाहर निकलें — आपका अंक और समय यहाँ दर्ज होगा।</p>';
    }
  };
  V.recordRun = () => {
    const s = S(); const r = { s: G.score, t: Math.round(G.runT || 0), d: istDate() };
    s.board = s.board.map(x => ({ s: x.s, t: x.t, d: x.d })); s.board.push(Object.assign({ me: 1 }, r)); s.board.sort((a, b) => b.s - a.s || a.t - b.t); s.board = s.board.slice(0, 5);
    const rank = s.board.findIndex(x => x.me) + 1; C.persist(true); return rank;
  };
  // ---------------- tutorial ----------------
  const TUT = [
    ['🕯 स्वागत है', C.isTouch ? 'बाएँ हिस्से पर उँगली रखकर चलें, दाएँ हिस्से पर स्वाइप करके देखें। जॉयस्टिक को दूर तक खींचें = दौड़ें।' : 'WASD से चलें, माउस से देखें (स्क्रीन पर क्लिक करें)। Shift = दौड़ें, C = झुकें।'],
    ['🏮 लालटेन = जान', 'गलत उत्तर पर तेल घटता है और आत्मा पास आती है। सही उत्तर पर तेल वापस मिलता है। तेल खत्म = पकड़े गए।'],
    ['🗺 नक्शा और लक्ष्य', 'ऊपर दाएँ छोटा नक्शा है (छूने/M पर बड़ा)। ऊपर की दिशा-पट्टी पर पीला तीर अगले लक्ष्य की ओर इशारा करता है।'],
    ['👁 छाया से बचें', 'हॉल में छाया गश्त करती है। झुककर चलें, आलों में छिपें या मशाल जलाएँ। दौड़ने से साँस फूलती है।'],
    ['📖 डायरी', 'डायरी (📖 / J) में लक्ष्य, पन्ने, उपलब्धियाँ, लीडरबोर्ड और आपके गलत उत्तर — सही उत्तर व व्याख्या के साथ — HSSC दोहराव के लिए।']
  ];
  V.tutorial = (force) => {
    const s = S(); if (s.tut && !force) return false; V.tutI = 0; G.state = 'tut'; C.exitPointer(); showTut(); C.show('tut'); return true;
  };
  function showTut() { const [h, p] = TUT[V.tutI]; $('tutTitle').textContent = h; $('tutText').textContent = p; $('tutStep').textContent = `${V.tutI + 1}/${TUT.length}`; $('tutNext').textContent = V.tutI === TUT.length - 1 ? '✔ शुरू करें' : 'आगे ▶'; }
  V.tutNext = (skip) => { if (!skip && V.tutI < TUT.length - 1) { V.tutI++; showTut(); return; } S().tut = 1; C.persist(); C.hideAll(); G.state = 'play'; };
  return V;
}

// merge the static architecture (walls, beams, floors, trims that share one PBR material) of a hub/room into one mesh
// per material: hundreds of draw calls become a handful. Anything the game references (doors, locks, pages, signs) is left alone.
export function mergeStatic(R) {
  const g = R.group, refs = new Set(), seen = new Set();
  const scan = (o, d) => { if (!o || typeof o !== 'object' || seen.has(o) || d > 5) return; seen.add(o); if (o.isObject3D) { refs.add(o); if (o.parent && o.parent !== g) { let p = o.parent; while (p && p !== g) { refs.add(p); p = p.parent; } } return; } if (o.isMaterial || o.isTexture || o.isBufferGeometry || o.isVector3) return; for (const k in o) { const v = o[k]; if (v && typeof v === 'object') scan(v, d + 1); } };
  for (const k in R) if (k !== 'group' && k !== 'mats') scan(R[k], 0);
  const buckets = new Map(); let before = 0;
  for (const o of g.children) {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || refs.has(o) || o.children.length || !o.visible) continue;
    const m = o.material; if (!m || Array.isArray(m) || !m.userData || !m.userData.shared || (m.transparent && !m.userData.decal)) continue;
    const ga = o.geometry.attributes; if (!ga.position || !ga.normal || !ga.uv || o.geometry.morphAttributes.position) continue;
    const key = m.uuid + (o.castShadow ? 's' : '') + (o.receiveShadow ? 'r' : ''); (buckets.get(key) || buckets.set(key, []).get(key)).push(o);
  }
  // static GLB props (Poly Haven models) nobody references: fold their meshes into the same per-material buckets
  g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(); const kill = [];
  for (const o of g.children) {
    if (o.isMesh || o.isLight || refs.has(o) || !o.visible || o.userData.fx || o.userData.update) continue;
    let ok = true, meshes = []; o.traverse(x => { if (!ok) return; if (x !== o && refs.has(x)) ok = false; if (x.isLight || x.isSprite || x.isPoints || x.isInstancedMesh || x.isSkinnedMesh || (x.userData && x.userData.update)) ok = false; if (x.isMesh) { if (!x.visible || Array.isArray(x.material) || !x.geometry.attributes.normal) ok = false; else meshes.push(x); } });
    if (!ok || !meshes.length) continue;
    for (const x of meshes) { const key = x.material.uuid + (x.castShadow ? 's' : '') + (x.receiveShadow ? 'r' : ''); (buckets.get(key) || buckets.set(key, []).get(key)).push({ mesh: x, rel: new THREE.Matrix4().multiplyMatrices(inv, x.matrixWorld) }); }
    kill.push(o);
  }
  let merged = 0; const killed = new Set();
  for (const list of buckets.values()) {
    if (list.length < 2) continue;
    const items = list.map(e => e.isObject3D ? { mesh: e, rel: (e.updateMatrix(), e.matrix) } : e);
    const geos = items.map(({ mesh, rel }) => { let ge = mesh.geometry.clone(); if (!ge.attributes.uv) ge.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(ge.attributes.position.count * 2), 2)); for (const k of Object.keys(ge.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ge.deleteAttribute(k); for (const k of ['position', 'normal', 'uv']) { const at = ge.attributes[k]; if (at.isInterleavedBufferAttribute || at.normalized || !(at.array instanceof Float32Array)) { const f = new Float32Array(at.count * at.itemSize); for (let i = 0; i < at.count; i++) for (let c = 0; c < at.itemSize; c++) f[i * at.itemSize + c] = at.getComponent(i, c); ge.setAttribute(k, new THREE.BufferAttribute(f, at.itemSize)); } } ge.applyMatrix4(rel); return ge; });
    const anyNon = geos.some(x => !x.index); const gs = anyNon ? geos.map(x => x.index ? x.toNonIndexed() : x) : geos;
    let mg = null; try { mg = mergeGeometries(gs, false); } catch (e) { mg = null; } if (!mg) continue;
    const m0 = items[0].mesh; const mm = new THREE.Mesh(mg, m0.material); mm.castShadow = m0.castShadow; mm.receiveShadow = m0.receiveShadow; mm.name = 'v4merged'; mm.renderOrder = m0.renderOrder;
    items.forEach(({ mesh }) => { if (mesh.parent === g) g.remove(mesh); else mesh.visible = false; }); g.add(mm); merged += items.length - 1;
  }
  // inside referenced pivots (door leaves, chest lids): merge their own static meshes per material, in the pivot's space
  const pivots = []; g.traverse(x => { if (x !== g && (x.isGroup || x.type === 'Object3D') && x.children.filter(c => c.isMesh).length > 2) pivots.push(x); });
  for (const pv of pivots) {
    const by = new Map(); for (const c of pv.children) { if (!c.isMesh || c.isInstancedMesh || refs.has(c) || c.children.length || !c.visible || Array.isArray(c.material) || !c.geometry.attributes.normal || !c.geometry.attributes.uv) continue; const k = c.material.uuid + (c.castShadow ? 's' : ''); (by.get(k) || by.set(k, []).get(k)).push(c); }
    for (const list of by.values()) { if (list.length < 2) continue; const geos = list.map(c => { c.updateMatrix(); const ge = c.geometry.clone(); for (const k of Object.keys(ge.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ge.deleteAttribute(k); ge.applyMatrix4(c.matrix); return ge; }); const gs = geos.some(x => !x.index) ? geos.map(x => x.index ? x.toNonIndexed() : x) : geos; let mg = null; try { mg = mergeGeometries(gs, false); } catch (e) { mg = null; } if (!mg) continue; const mm = new THREE.Mesh(mg, list[0].material); mm.castShadow = list[0].castShadow; mm.receiveShadow = list[0].receiveShadow; list.forEach(c => pv.remove(c)); pv.add(mm); merged += list.length - 1; }
  }
  // drop prop groups whose meshes were all folded in
  for (const o of kill) { let left = false; o.traverse(x => { if (x.isMesh && x.visible) left = true; }); if (!left) { g.remove(o); killed.add(o); } }
  return merged;
}
function _unused() {
  let merged = 0;
  for (const list of [].values()) {
    if (list.length < 2) continue;
    const geos = list.map(o => { o.updateMatrix(); let ge = o.geometry.clone(); for (const k of Object.keys(ge.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ge.deleteAttribute(k); ge.applyMatrix4(o.matrix); return ge; });
    const anyNon = geos.some(x => !x.index); const gs = anyNon ? geos.map(x => x.index ? x.toNonIndexed() : x) : geos;
    let mg = null; try { mg = mergeGeometries(gs, false); } catch (e) { mg = null; } if (!mg) continue;
    const mm = new THREE.Mesh(mg, list[0].material); mm.castShadow = list[0].castShadow; mm.receiveShadow = list[0].receiveShadow; mm.name = 'v4merged';
    list.forEach(o => { g.remove(o); }); g.add(mm); merged += list.length - 1; before += list.length;
  }
  return merged;
}
function popc(n) { let c = 0; while (n) { c += n & 1; n >>>= 1; } return c; }
function fmtT(s) { s = s | 0; const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`; }
function istDate() { const d = new Date(Date.now() + 5.5 * 3600e3); return d.toISOString().slice(5, 10).split('-').reverse().join('/'); }
