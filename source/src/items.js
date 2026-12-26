// Collectibles, hand-held light sources, padlocks, openable books and the India relief map.
import * as THREE from 'three';
import { flameTex, glowTex, FONT } from './world.js';

export const ITEM_INFO = {
  key: { name: 'चाबी', color: 0xffd34a },
  torch: { name: 'मशाल', color: 0xff8a3a },
  candle: { name: 'मोमबत्ती', color: 0xffe0a0 },
  oil: { name: 'लालटेन का तेल', color: 0xffb040 },
  sticker: { name: 'श्राप-निशान', color: 0xff5a8a },
  coin: { name: 'संकेत सिक्का', color: 0xffe070 }
};

function cTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// High-contrast label: dark plate, coloured border, white bold Devanagari.
export function labelTex(lines, accent = '#ffd070', w = 512, h = 140, size = 66) {
  const arr = Array.isArray(lines) ? lines : [lines];
  return cTex(w, h, (g) => {
    g.clearRect(0, 0, w, h);
    roundRect(g, 4, 4, w - 8, h - 8, 22); g.fillStyle = 'rgba(6,4,2,0.86)'; g.fill();
    g.lineWidth = 6; g.strokeStyle = accent; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${size}px ${FONT}`;
    { const mw = Math.max(...arr.map(l => g.measureText(l).width)); if (mw > w - 40) { size = Math.floor(size * (w - 40) / mw); g.font = `700 ${size}px ${FONT}`; } }
    g.shadowColor = accent; g.shadowBlur = 14; g.fillStyle = '#ffffff';
    arr.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (arr.length - 1) / 2) * size * 1.2 + 4));
  });
}
// wall-mounted label: a flat plane parallel to the wall (sprites turn to the camera and cut into walls)
export function wallLabel(lines, accent, sx, opts = {}) {
  const tex = labelTex(lines, accent, opts.w, opts.h, opts.size); const asp = (opts.h || 140) / (opts.w || 512);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sx * asp), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
  m.renderOrder = 3; if (opts.ry !== undefined) m.rotation.y = opts.ry; return m;
}
export function labelSprite(lines, accent, sx, opts = {}) {
  const tex = labelTex(lines, accent, opts.w, opts.h, opts.size);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false, depthTest: opts.depthTest !== false }));
  const asp = (opts.h || 140) / (opts.w || 512); sp.scale.set(sx, sx * asp, 1); sp.renderOrder = 20; return sp;
}
const hex = n => '#' + n.toString(16).padStart(6, '0');
const std = (o) => new THREE.MeshStandardMaterial(o);

// ---------- hand-held / item light sources ----------
function embers(g, n, y0, spread, color) {
  const mat = new THREE.SpriteMaterial({ map: glowTex(), color, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const list = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(mat); s.userData.o = Math.random(); s.userData.a = Math.random() * 6.28; g.add(s); list.push(s); }
  return (t, k = 1) => {
    for (const s of list) {
      const p = (t * 0.9 + s.userData.o) % 1; const a = s.userData.a + t * 2;
      s.position.set(Math.cos(a) * spread * (0.3 + p), y0 + p * 0.28 * k, Math.sin(a) * spread * (0.3 + p));
      s.scale.setScalar(0.022 * (1 - p) * k + 0.002); s.material.opacity = 1 - p;
    }
  };
}
export function buildTorch(hand = false) {
  const g = new THREE.Group();
  const wood = std({ color: 0x5a3a1e, roughness: 0.9, emissive: 0x0c0602 });
  const cloth = std({ color: 0x7a6440, roughness: 1, emissive: 0x1a0a02 });
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.46, 8), wood); stick.position.y = -0.2; g.add(stick);
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.036, 0.13, 10), cloth); wrap.position.y = 0.06; g.add(wrap);
  for (const y of [0.02, 0.09]) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.008, 5, 12), std({ color: 0x3a2a18, roughness: 1 })); b.rotation.x = Math.PI / 2; b.position.y = y; g.add(b); }
  const char = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 0x1a0e06, emissive: 0x401000 })); char.position.y = 0.125; g.add(char);
  const fm = (c, s) => new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: c, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  const f1 = fm(0xffc070), f2 = fm(0xff6a20); f1.position.y = 0.23; f2.position.y = 0.21; g.add(f2, f1);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xff7a20, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.5 }));
  halo.position.y = 0.22; halo.scale.setScalar(0.5); g.add(halo);
  const em = embers(g, hand ? 10 : 6, 0.2, 0.04, 0xffa040);
  g.userData.update = (t, k = 1) => {
    const a = 1 + 0.18 * Math.sin(t * 19) + 0.12 * Math.sin(t * 33.7), b = 1 + 0.2 * Math.sin(t * 23 + 1);
    f1.scale.set(0.13 * a * k, 0.26 * b * k, 1); f2.scale.set(0.17 * b * k, 0.3 * a * k, 1); f1.position.x = Math.sin(t * 7) * 0.008;
    halo.material.opacity = 0.35 + 0.15 * a; halo.scale.setScalar(0.45 * k + 0.05); em(t, k);
  };
  if (hand) g.traverse(o => { if (o.isMesh || o.isSprite) o.renderOrder = 10; });
  return g;
}
export function buildCandle(hand = false) {
  const g = new THREE.Group();
  const brass = std({ color: 0xa07a30, metalness: 0.8, roughness: 0.35, emissive: 0x1a0c00 });
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.015, 14), brass); plate.position.y = -0.09; g.add(plate);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 5, 10, Math.PI * 1.3), brass); ring.position.set(0.075, -0.08, 0); g.add(ring);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.15, 10), std({ color: 0xf0e6cc, roughness: 0.5, emissive: 0x3a2410 })); wax.position.y = -0.01; g.add(wax);
  const drip = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), wax.material); drip.position.set(0.024, 0.03, 0); g.add(drip);
  const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: 0xffd090, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  f.position.y = 0.1; g.add(f);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffc060, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.4 }));
  halo.position.y = 0.09; halo.scale.setScalar(0.25); g.add(halo);
  g.userData.update = (t, k = 1) => { const a = 1 + 0.12 * Math.sin(t * 15) + 0.08 * Math.sin(t * 27); f.scale.set(0.045 * a * k, 0.1 * (2 - a) * k, 1); halo.scale.setScalar(0.22 * k + 0.03); };
  if (hand) g.traverse(o => { if (o.isMesh || o.isSprite) o.renderOrder = 10; });
  return g;
}
export function buildKey(scale = 1) {
  const g = new THREE.Group();
  const gold = std({ color: 0xffc845, metalness: 0.9, roughness: 0.25, emissive: 0x6a3a00, emissiveIntensity: 0.8 });
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 6, 14), gold); bow.position.y = 0.08; g.add(bow);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 6), gold); g.add(shaft);
  for (const [y, w] of [[-0.05, 0.035], [-0.025, 0.025]]) { const t = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, 0.008), gold); t.position.set(w / 2, y, 0); g.add(t); }
  g.scale.setScalar(scale); return g;
}
function badgeTex(top, sym, c1, c2) {
  return cTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
    g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, 7); g.fill();
    g.lineWidth = 10; g.strokeStyle = '#fff3c0'; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 14, 0, 7); g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 120px ${FONT}`; g.fillText(sym, w / 2, h / 2 + 6);
    if (top) { g.font = `700 34px ${FONT}`; g.fillText(top, w / 2, h * 0.22); }
  });
}
export function makeItem(kind) {
  const info = ITEM_INFO[kind]; const g = new THREE.Group(); let body;
  if (kind === 'key') { body = buildKey(1.9); body.rotation.z = 0.5; }
  else if (kind === 'torch') { body = buildTorch(false); body.scale.setScalar(0.9); body.rotation.z = 0.3; }
  else if (kind === 'candle') { body = buildCandle(false); body.scale.setScalar(1.5); }
  else if (kind === 'oil') {
    body = new THREE.Group();
    const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(t < 0.65 ? 0.06 + 0.02 * Math.sin(t * 4.8) : 0.022, t * 0.2)); }
    const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), std({ color: 0xffd080, transparent: true, opacity: 0.45, roughness: 0.1 })); glass.position.y = -0.1; body.add(glass);
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.058, 0.1, 14), std({ color: 0xff9a20, emissive: 0xff7a10, emissiveIntensity: 1.2 })); liq.position.y = -0.045; body.add(liq);
    const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.02, 0.04, 8), std({ color: 0x8a6a40 })); cork.position.y = 0.11; body.add(cork);
  } else {
    const tex = kind === 'sticker' ? badgeTex('निशान', 'ॐ', '#ff7aa0', '#7a1030') : badgeTex('', '?', '#ffe27a', '#a06a00');
    const edge = std({ color: kind === 'coin' ? 0xd0a030 : 0xc04070, metalness: kind === 'coin' ? 0.9 : 0.2, roughness: 0.4 });
    const face = std({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.5, roughness: 0.5 });
    body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.018, 24), [edge, face, face]); body.rotation.x = Math.PI / 2;
    const b2 = new THREE.Group(); b2.add(body); body = b2;
  }
  g.add(body);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: info.color, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.8, fog: false }));
  glow.scale.setScalar(0.7); g.add(glow);
  const sparks = embers(g, 8, -0.15, 0.16, info.color);
  const label = labelSprite(info.name, hex(info.color), 0.5, { w: 512, h: 128, size: 64 }); label.position.y = 0.3; g.add(label);
  g.userData = { body, glow, label, kind, update: (t, k) => { if (body.userData.update) body.userData.update(t); else if (body.children[0] && body.children[0].userData.update) body.children[0].userData.update(t); sparks(t, 1.4); glow.material.opacity = 0.55 + 0.3 * Math.sin(t * 6) * k; } };
  if (kind === 'torch' || kind === 'candle') g.userData.update = (t, k) => { body.userData.update(t, 1); sparks(t, 1.4); glow.material.opacity = 0.55 + 0.3 * Math.sin(t * 6) * k; };
  g.traverse(o => { if (o.isMesh || o.isSprite) { o.renderOrder = Math.max(o.renderOrder, 12); } });
  return g;
}

// ---------- padlock for the exit door ----------
export function buildPadlock() {
  const root = new THREE.Group(); const pivot = new THREE.Group(); root.add(pivot);
  const brass = std({ color: 0xb8903a, metalness: 0.85, roughness: 0.32, emissive: 0x3a1400, emissiveIntensity: 0.6 });
  const steel = std({ color: 0x9a9aa0, metalness: 1, roughness: 0.3, emissive: 0x101010 });
  const shackle = new THREE.Group(); pivot.add(shackle);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.018, 8, 16, Math.PI), steel); arc.position.y = -0.075; shackle.add(arc);
  for (const x of [-0.075, 0.075]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.08, 8), steel); l.position.set(x, -0.115, 0); shackle.add(l); }
  const body = new THREE.Group(); body.position.y = -0.27; pivot.add(body);
  body.add(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.1), brass));
  const plate = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16), std({ color: 0x2a1a08, metalness: 0.6, roughness: 0.5 })); plate.position.z = 0.051; body.add(plate);
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(0.014, 0.05), new THREE.MeshBasicMaterial({ color: 0x000000 })); hole.position.set(0, -0.005, 0.052); body.add(hole);
  const hole2 = new THREE.Mesh(new THREE.CircleGeometry(0.013, 10), hole.material); hole2.position.set(0, 0.016, 0.052); body.add(hole2);
  const key = buildKey(1.2); key.rotation.x = Math.PI / 2; key.visible = false; body.add(key);
  root.userData = { pivot, shackle, body, key, brass };
  return root;
}

// ---------- book that physically opens ----------
function pageTex(lines, accent) {
  return cTex(512, 360, (g, w, h) => {
    g.fillStyle = '#e8dcb8'; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.7); gr.addColorStop(0, 'rgba(255,250,230,0)'); gr.addColorStop(1, 'rgba(90,60,20,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(60,40,20,0.35)'; g.fillRect(w / 2 - 3, 0, 6, h);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a0a04';
    g.font = `700 44px ${FONT}`; g.fillText(lines[0], w / 2, 52);
    g.font = `700 30px ${FONT}`; g.fillStyle = '#1a0e06';
    lines.slice(1).forEach((l, i) => g.fillText(l, w / 2, 130 + i * 56));
    g.strokeStyle = accent; g.lineWidth = 4; g.strokeRect(14, 14, w - 28, h - 28);
  });
}
export function buildBook(clueLines, accent = '#ffb050') {
  const g = new THREE.Group();
  const coverM = std({ color: 0x4a1210, roughness: 0.7, emissive: 0x120202 });
  const paper = std({ color: 0xe0d2a8, roughness: 0.95, emissive: 0x1a1408 });
  const BW = 0.21, BD = 0.3;
  const back = new THREE.Mesh(new THREE.BoxGeometry(BW, 0.008, BD), coverM); back.position.set(BW / 2, -0.004, 0); g.add(back);
  const rightP = new THREE.Mesh(new THREE.BoxGeometry(BW - 0.01, 0.03, BD - 0.02), paper); rightP.position.set(BW / 2, 0.015, 0); g.add(rightP);
  const leftP = new THREE.Mesh(new THREE.BoxGeometry(BW - 0.01, 0.03, BD - 0.02), paper); leftP.position.set(-BW / 2, 0.015, 0); leftP.scale.y = 0.02; g.add(leftP);
  const cover = new THREE.Group(); cover.position.y = 0.034; g.add(cover);
  const cv = new THREE.Mesh(new THREE.BoxGeometry(BW, 0.008, BD), coverM); cv.position.x = BW / 2; cover.add(cv);
  const emb = new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), new THREE.MeshBasicMaterial({ color: 0xc08030, toneMapped: false })); emb.rotation.x = -Math.PI / 2; emb.position.set(BW / 2, 0.0045, 0); cover.add(emb);
  const pages = [];
  for (let i = 0; i < 5; i++) { const p = new THREE.Group(); p.position.y = 0.031; const pm = new THREE.Mesh(new THREE.BoxGeometry(BW - 0.012, 0.002, BD - 0.025), paper); pm.position.x = (BW - 0.012) / 2; p.add(pm); g.add(p); pages.push(p); }
  const clueMat = new THREE.MeshBasicMaterial({ map: pageTex(clueLines, accent), transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const clue = new THREE.Mesh(new THREE.PlaneGeometry(BW * 2 - 0.02, BD - 0.02), clueMat); clue.rotation.x = -Math.PI / 2; clue.position.y = 0.034; g.add(clue);
  const chainM = std({ color: 0x6a6a70, metalness: 1, roughness: 0.4 });
  const chain = new THREE.Group(); g.add(chain);
  for (const x of [0.06, 0.15]) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.008, 5, 18), chainM); c.position.set(x, 0.02, 0); c.scale.set(0.35, 1, 1); c.rotation.y = Math.PI / 2; chain.add(c); }
  const float = labelSprite(clueLines.slice(1, 3), accent, 0.95, { w: 640, h: 210, size: 50 }); float.position.set(0, 0.42, 0); float.material.opacity = 0; g.add(float);
  g.userData.setOpen = (e) => {
    const c = Math.min(1, e / 0.35), ce = c * c * (3 - 2 * c);
    cover.rotation.z = Math.PI * ce; cover.position.y = 0.034 - 0.026 * ce;
    chain.position.y = -0.5 * Math.min(1, e * 4) ** 2; chain.visible = e < 0.25;
    let flipped = 0;
    pages.forEach((p, i) => { const s = Math.max(0, Math.min(1, (e - 0.25 - i * 0.1) / 0.18)); p.rotation.z = Math.PI * s * s * (3 - 2 * s); p.position.y = 0.031 + Math.sin(Math.PI * s) * 0.02; flipped += s; });
    const k = flipped / pages.length;
    leftP.scale.y = 0.02 + 0.48 * k; leftP.position.y = 0.015 * leftP.scale.y; rightP.scale.y = 1 - 0.5 * k; rightP.position.y = 0.015 * rightP.scale.y;
    const f = Math.max(0, Math.min(1, (e - 0.8) / 0.2)); clueMat.opacity = f; clue.position.y = 0.032 * Math.max(leftP.scale.y, rightP.scale.y) + 0.006;
    pages.forEach(p => { p.visible = f < 1; });
    float.material.opacity = f; float.position.y = 0.42 + 0.04 * f;
  };
  g.userData.float = float;
  return g;
}

// ---------- India relief map (raised tiles per region + glowing Hindi labels) ----------
const INDIA = [[68.4, 23.6], [70.0, 24.4], [71.0, 24.6], [70.4, 25.7], [70.0, 26.6], [69.6, 27.2], [70.6, 28.0], [72.0, 28.9], [73.4, 29.9], [74.6, 31.0], [74.6, 32.5], [73.9, 33.6], [74.0, 34.6], [74.8, 36.0], [76.5, 36.9], [77.8, 35.6], [79.2, 35.4], [79.5, 34.0], [78.8, 32.5], [79.0, 31.3], [80.2, 30.4], [81.0, 30.2], [80.1, 28.8], [81.5, 27.9], [83.3, 27.4], [84.6, 27.3], [85.8, 26.6], [87.0, 26.4], [88.1, 26.4], [88.0, 27.3], [88.8, 27.4], [89.2, 26.8], [90.5, 26.8], [92.0, 26.9], [92.0, 27.8], [93.5, 28.6], [95.4, 29.3], [96.6, 29.0], [97.4, 28.2], [96.4, 27.3], [95.2, 26.6], [94.7, 25.2], [94.3, 24.0], [93.4, 23.2], [92.8, 22.0], [92.3, 23.5], [91.8, 24.1], [91.3, 23.2], [91.1, 24.3], [92.3, 25.1], [90.0, 25.3], [89.8, 26.0], [88.6, 26.2], [88.4, 25.5], [88.9, 25.2], [88.5, 24.3], [88.9, 23.2], [89.0, 22.0], [88.6, 21.6], [87.0, 21.5], [86.8, 20.6], [85.2, 19.6], [84.1, 18.4], [82.3, 16.6], [81.3, 16.3], [80.3, 15.5], [80.1, 13.5], [80.3, 12.8], [79.8, 11.5], [79.9, 10.3], [79.2, 9.3], [78.2, 8.9], [77.5, 8.1], [76.6, 8.8], [76.2, 9.9], [75.8, 11.4], [74.9, 12.8], [74.4, 14.5], [73.7, 15.8], [73.2, 17.4], [72.8, 19.0], [72.8, 20.4], [72.6, 21.3], [72.6, 22.2], [72.1, 21.3], [70.9, 20.8], [69.0, 22.3], [70.0, 22.9]];
export const MAP_REGIONS = [
  { name: 'उत्तर भारत', seeds: [[76.5, 32.5]], color: 0x4fc3ff, h: 0.11 },
  { name: 'गंगा का मैदान', seeds: [[81.0, 26.8], [85.0, 26.0]], color: 0x7dff6a, h: 0.05 },
  { name: 'पश्चिम (थार)', seeds: [[72.8, 26.0], [71.5, 22.5]], color: 0xffc04a, h: 0.06 },
  { name: 'मध्य भारत', seeds: [[78.5, 23.2], [82.2, 21.6]], color: 0xff8a4a, h: 0.075 },
  { name: 'पूर्वी भारत', seeds: [[85.6, 21.2], [87.6, 23.6]], color: 0xc08aff, h: 0.06 },
  { name: 'पूर्वोत्तर', seeds: [[93.5, 26.5]], color: 0xff6ab0, h: 0.1 },
  { name: 'दक्कन पठार', seeds: [[75.5, 19.0], [79.2, 17.8]], color: 0x5affd8, h: 0.085 },
  { name: 'दक्षिण भारत', seeds: [[77.3, 12.0], [79.6, 14.8]], color: 0xffe35a, h: 0.07 }
];
function inPoly(x, y, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
export function buildIndiaMap() {
  const g = new THREE.Group(); const S = 2.7 / 31; const px = lon => (lon - 82.6) * S, pz = lat => -(lat - 21.8) * S;
  // ocean slab
  const ocean = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.02, 2.95), std({ color: 0x06223a, emissive: 0x0a3a66, emissiveIntensity: 0.9, roughness: 0.4, metalness: 0.2 }));
  ocean.position.y = 0.01; g.add(ocean);
  const grid = new THREE.GridHelper(4, 20, 0x2a8ac0, 0x164a6a); grid.scale.z = 2.9 / 4; grid.position.y = 0.022; grid.material.transparent = true; grid.material.opacity = 0.35; g.add(grid);
  // tiles
  const step = 0.6, cells = MAP_REGIONS.map(() => []);
  for (let lon = 68.3; lon < 97.6; lon += step) for (let lat = 6.8; lat < 37.2; lat += step) {
    if (!inPoly(lon, lat, INDIA)) continue;
    let best = 0, bd = 1e9; MAP_REGIONS.forEach((r, i) => r.seeds.forEach(s => { const d = (s[0] - lon) ** 2 + (s[1] - lat) ** 2; if (d < bd) { bd = d; best = i; } }));
    cells[best].push([lon, lat]);
  }
  const tile = new THREE.BoxGeometry(step * S * 0.9, 1, step * S * 0.9); tile.translate(0, 0.5, 0);
  const m4 = new THREE.Matrix4(), col = new THREE.Color(), regions = [];
  MAP_REGIONS.forEach((r, i) => {
    const mat = std({ color: 0xffffff, roughness: 0.6, emissive: r.color, emissiveIntensity: 0.22 });
    const im = new THREE.InstancedMesh(tile, mat, cells[i].length); let cx = 0, cz = 0;
    cells[i].forEach(([lon, lat], k) => {
      const hill = lat > 31 ? 0.06 * (lat - 31) / 5 : 0; const n = 0.012 * Math.sin(lon * 2.1) * Math.cos(lat * 1.7);
      const h = r.h + hill + n; m4.makeScale(1, h, 1).setPosition(px(lon), 0.02, pz(lat)); im.setMatrixAt(k, m4);
      col.setHex(r.color).multiplyScalar(0.35 + 0.25 * ((k * 7) % 5) / 5 + hill * 3); im.setColorAt(k, col); cx += px(lon); cz += pz(lat);
    });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.castShadow = false; im.receiveShadow = true; g.add(im);
    const n = Math.max(1, cells[i].length); im.userData.center = new THREE.Vector3(cx / n, 0, cz / n); im.userData.base = mat.emissiveIntensity;
    const lbl = labelSprite(r.name, hex(r.color), 0.62, { w: 512, h: 132, size: 60 }); lbl.position.set(cx / n, 0.42 + (i % 2) * 0.1, cz / n); g.add(lbl);
    im.userData.label = lbl; regions.push(im);
  });
  // glowing coastline
  const pts = INDIA.map(([lon, lat]) => new THREE.Vector3(px(lon), 0.03, pz(lat)));
  const coast = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x9ae8ff, toneMapped: false, fog: false })); g.add(coast);
  // Haryana star
  const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xff3020, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
  star.position.set(px(76.4), 0.2, pz(29.2)); star.scale.setScalar(0.18); g.add(star);
  const hl = labelSprite('हरियाणा', '#ff5a3a', 0.36, { w: 384, h: 110, size: 52 }); hl.position.set(px(74.2), 0.3, pz(29.0)); g.add(hl);
  // flat sea labels + title
  const flat = (txt, x, z, w, rot = 0) => {
    const tex = cTex(512, 110, (c, W, H) => { c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 58px ${FONT}`; c.fillStyle = '#bfefff'; c.shadowColor = '#40c0ff'; c.shadowBlur = 12; c.fillText(txt, W / 2, H / 2); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 110 / 512), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
    m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x, 0.025, z); g.add(m);
  };
  flat('अरब सागर', px(67.5), pz(15.5), 0.75, 0.25); flat('बंगाल की खाड़ी', px(89.5), pz(15.0), 0.8, -0.25); flat('हिंद महासागर', px(82.5), pz(6.4), 0.9);
  const title = labelSprite(['भारत — भौगोलिक क्षेत्र', 'हर सही उत्तर एक क्षेत्र जगाएगा'], '#6fd0ff', 1.5, { w: 900, h: 220, size: 62 }); title.position.set(0, 1.05, -1.55); g.add(title);
  g.userData = { regions, star };
  return g;
}
