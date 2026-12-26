import * as THREE from 'three';
import { buildPadlock, buildBook, buildIndiaMap, labelSprite, wallLabel } from './items.js';
import { place, instanced, findNode, loadModel, blob, decal, cobweb, crackTex, dustTex, dripTex, dustMotes, lightShaft, framedPicture, loadPic } from './models.js';

// ---------- texture / material library (Poly Haven CC0 textures, 512px webp) ----------
const loader = new THREE.TextureLoader();
const texCache = new Map();
function loadTex(url, srgb) {
  if (texCache.has(url)) return texCache.get(url);
  const p = new Promise(res => {
    loader.load(url, t => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.userData.shared = true;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      res(t);
    }, undefined, () => res(null));
  });
  texCache.set(url, p); return p;
}
const matCache = new Map();
export async function pbr(set, opts = {}) {
  const key = set + JSON.stringify(opts);
  if (matCache.has(key)) return matCache.get(key);
  const p = (async () => {
    const [d, n, a] = await Promise.all([
      loadTex(`./tex/${set}_diff.webp`, true), loadTex(`./tex/${set}_nor.webp`), loadTex(`./tex/${set}_arm.webp`)]);
    const m = new THREE.MeshStandardMaterial({
      map: d, normalMap: n, roughnessMap: a, aoMap: a, aoMapIntensity: 0.8,
      metalnessMap: opts.metal ? a : null, metalness: opts.metal ? 1 : 0, roughness: 1,
      color: new THREE.Color(opts.tint || 0xffffff)
    });
    if (opts.normalScale) m.normalScale.set(opts.normalScale, opts.normalScale);
    m.userData.shared = true;
    return m;
  })();
  matCache.set(key, p); return p;
}
export function preloadSets(sets) { return Promise.all(sets.map(s => pbr(s))); }

// ---------- procedural canvas textures ----------
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
let _flame, _smoke, _glow;
function sharedTex(w, h, draw) { const t = canvasTex(w, h, draw); t.userData.shared = true; return t; }
export function flameTex() {
  return _flame || (_flame = sharedTex(64, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h * 0.68, 2, w / 2, h * 0.6, h * 0.45);
    gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,190,80,0.9)');
    gr.addColorStop(0.6, 'rgba(220,80,10,0.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(w / 2, h * 0.62, w * 0.42, h * 0.48, 0, 0, Math.PI * 2); g.fill();
  }));
}
export function smokeTex() {
  return _smoke || (_smoke = sharedTex(128, 128, (g, w, h) => {
    for (let i = 0; i < 14; i++) {
      const x = w / 2 + (Math.random() - 0.5) * 50, y = h / 2 + (Math.random() - 0.5) * 50, r = 20 + Math.random() * 30;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  }));
}
export function glowTex() {
  return _glow || (_glow = sharedTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }));
}
export const FONT = "'NSD', 'Noto Sans Devanagari', 'Mangal', 'Kohinoor Devanagari', sans-serif";
export function textTex(lines, w, h, o = {}) {
  return canvasTex(w, h, (g) => {
    if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h); }
    if (o.border) { g.strokeStyle = o.border; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); }
    g.fillStyle = o.color || '#e8d9b0'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || Math.floor(h / (arr.length + 1));
    g.font = `700 ${size}px ${FONT}`;
    if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 18; }
    arr.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (arr.length - 1) / 2) * size * 1.25));
  });
}

// ---------- geometry helpers ----------
// Box with UVs scaled to world size so one tiled material works at any size.
export function box(w, h, d, tile = 2) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv; const sizes = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
    const i = f * 4 + v; uv.setXY(i, uv.getX(i) * sizes[f][0] / tile, uv.getY(i) * sizes[f][1] / tile);
  }
  return g;
}
function plane(w, h, tile = 2) {
  const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * h / tile);
  return g;
}
function mesh(geo, mat, x = 0, y = 0, z = 0, parent, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = true; if (parent) parent.add(m); return m;
}
const rnd = (a, b) => a + Math.random() * (b - a);

// ---------- room definitions ----------
export const ROOMS = [
  { key: 'history', file: 'history', name: 'इतिहास कक्ष', sub: 'पानीपत की छायाएँ', floor: 'old_wood_floor', wall: 'castle_brick_07', fog: 0x0a0605, light: 0xff8a3a, accent: '#ff8a3a' },
  { key: 'geography', file: 'geography', name: 'भूगोल कक्ष', sub: 'चमकता हुआ नक्शा', floor: 'dark_wooden_planks', wall: 'damaged_plaster', fog: 0x04070a, light: 0x6fd0ff, accent: '#6fd0ff' },
  { key: 'haryana', file: 'haryana_gk', name: 'हरियाणा GK कक्ष', sub: 'पुरानी हवेली', floor: 'stone_tiles', wall: 'red_brick_03', fog: 0x0a0604, light: 0xffb050, accent: '#ffb050' },
  { key: 'science', file: 'science', name: 'विज्ञान प्रयोगशाला', sub: 'टूटे काँच की हरी रोशनी', floor: 'stone_tiles', wall: 'damaged_plaster', fog: 0x030a05, light: 0x5dff7a, accent: '#5dff7a' },
  { key: 'polity', file: 'polity', name: 'संविधान न्यायालय', sub: 'खाली कुर्सियाँ, गूँजता हथौड़ा', floor: 'old_wood_floor', wall: 'damaged_plaster', fog: 0x07060a, light: 0xd8c8ff, accent: '#c9b6ff' },
  { key: 'boss', file: 'boss', name: 'तहखाना', sub: 'अंतिम श्राप', floor: 'cobblestone_floor_04', wall: 'castle_brick_07', fog: 0x0a0202, light: 0xff3020, accent: '#ff4a3a' }
];
export const ROOM_W = 12, ROOM_L = 20, ROOM_H = 4.6, COR_L = 8, COR_W = 3;

// lock layouts [type, x, z, rotY]; mirrored on odd rooms
const BASE_LOCKS = [
  ['door', -ROOM_W / 2 + 0.06, 5, Math.PI / 2],
  ['chest', 4.3, 3.2, -Math.PI / 2],
  ['book', 0, -1.2, 0],
  ['door', ROOM_W / 2 - 0.06, -4.2, -Math.PI / 2],
  ['chest', -4.3, -6.8, Math.PI / 2]
];

const CLUES = {
  history: 'पानीपत की तीनों लड़ाइयाँ याद रखो', geography: 'नक्शे का हर क्षेत्र सही उत्तर से जागेगा', haryana: 'हवेली की दीवारें सब सुनती हैं',
  science: 'हरी रोशनी में सच छिपा है', polity: 'न्याय का द्वार तीन तालों से बंद है', boss: ''
};
function lockItems(idx, i) {
  return [['torch', 'sticker'], ['key', idx % 2 ? 'oil' : 'candle'], ['key'], [idx % 2 ? 'candle' : 'oil', 'coin'], ['key', idx % 2 ? 'candle' : 'oil']][i];
}

export class RoomBuilder {
  constructor(quality) { this.quality = quality; }

  async build(idx) {
    const def = ROOMS[idx];
    const tint = { polity: 0x9a8c9e, science: 0x9fb5a2, geography: 0xa09a8a }[def.key] || 0xffffff;
    const [floorM, wallM, woodM, metalM, corFloor, corWall] = await Promise.all([
      pbr(def.floor), pbr(def.wall, { tint }), pbr('dark_wooden_planks'), pbr('rusty_metal_02', { metal: true }),
      pbr('old_wood_floor'), pbr('damaged_plaster', { tint: 0x8a8278 })]);
    const R = {
      def, idx, group: new THREE.Group(), colliders: [], locks: [], lights: [], flickers: [], updaters: [],
      spawn: new THREE.Vector3(0, 1.6, ROOM_L / 2 + COR_L - 1.2), exit: null, mats: { floorM, wallM, woodM, metalM }
    };
    const G = R.group, W = ROOM_W, L = ROOM_L, H = ROOM_H;
    const col = (x0, x1, z0, z1, tag) => { const c = { minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minZ: Math.min(z0, z1), maxZ: Math.max(z0, z1), tag }; R.colliders.push(c); return c; };

    // floor / ceiling
    const fl = mesh(plane(W, L, 2.5), floorM, 0, 0, 0, G, false); fl.rotation.x = -Math.PI / 2;
    const ceilM = new THREE.MeshStandardMaterial({ color: 0x14100d, roughness: 1, map: woodM.map });
    const ce = mesh(plane(W, L, 3), ceilM, 0, H, 0, G, false); ce.rotation.x = Math.PI / 2;
    // beams
    for (let z = -L / 2 + 2; z < L / 2; z += 3.2) mesh(box(W, 0.3, 0.35, 2), woodM, 0, H - 0.15, z, G, false);
    // walls
    const mirror = idx % 2 === 1 ? -1 : 1;
    const layout = BASE_LOCKS.map(l => [l[0], l[1] * mirror, l[2], l[0] === 'book' ? 0 : l[3] * mirror]);
    if (def.key === 'geography') layout[2] = ['book', 0, -5.6, 0];
    if (def.key === 'polity') layout[2] = ['book', 0, 4.2, Math.PI];
    const hasLocks = def.key !== 'boss';
    // side walls, with real openings where a side door leads into a closet behind the wall
    for (const side of [-1, 1]) {
      const gaps = hasLocks ? layout.filter(l => l[0] === 'door' && Math.sign(l[1]) === side).map(l => l[2]).sort((a, b) => a - b) : [];
      let z0 = -L / 2; const wx = side * (W / 2 + 0.15);
      const seg = (a, b) => { if (b - a < 0.01) return; mesh(box(0.3, H, b - a, 2.5), wallM, wx, H / 2, (a + b) / 2, G, false); col(side * W / 2, side * (W / 2 + 1), a, b); };
      for (const gz of gaps) { seg(z0, gz - 0.7); mesh(box(0.3, H - 2.6, 1.4, 2.5), wallM, wx, 2.6 + (H - 2.6) / 2, gz, G, false); z0 = gz + 0.7; }
      seg(z0, L / 2);
    }
    // back wall with exit opening (2.4 wide, 3 high)
    const sideW = (W - 2.4) / 2;
    mesh(box(sideW, H, 0.3, 2.5), wallM, -W / 2 + sideW / 2, H / 2, -L / 2 - 0.15, G, false);
    mesh(box(sideW, H, 0.3, 2.5), wallM, W / 2 - sideW / 2, H / 2, -L / 2 - 0.15, G, false);
    mesh(box(2.4, H - 3, 0.3, 2.5), wallM, 0, 3 + (H - 3) / 2, -L / 2 - 0.15, G, false);
    col(-W / 2, -1.2, -L / 2 - 1, -L / 2); col(1.2, W / 2, -L / 2 - 1, -L / 2);
    const exitCol = col(-1.2, 1.2, -L / 2 - 1, -L / 2 + 0.1, 'exit');
    // real passage behind the exit door: walkable corridor that leads on to the next room
    {
      const PL = 5.2, pz = -L / 2 - 0.3 - PL / 2;
      const pf = mesh(plane(2.4, PL + 0.3, 2), corFloor, 0, 0, pz + 0.15, G, false); pf.rotation.x = -Math.PI / 2;
      const pc = mesh(plane(2.4, PL + 0.3, 3), ceilM, 0, 3, pz + 0.15, G, false); pc.rotation.x = Math.PI / 2;
      mesh(box(0.2, 3, PL + 0.3, 2), corWall, -1.3, 1.5, pz + 0.15, G, false); mesh(box(0.2, 3, PL + 0.3, 2), corWall, 1.3, 1.5, pz + 0.15, G, false);
      col(-2.5, -1.2, -L / 2 - PL - 1, -L / 2); col(1.2, 2.5, -L / 2 - PL - 1, -L / 2);
      // far end: stone archway with stairs going down and a faint glow (the way on)
      const endZ = -L / 2 - 0.3 - PL;
      mesh(box(2.4, 3, 0.2, 2), corWall, 0, 1.5, endZ - 0.1, G, false); col(-1.2, 1.2, endZ - 1, endZ + 0.05);
      const arch = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.4), new THREE.MeshBasicMaterial({ map: glowTex(), color: idx < 5 ? new THREE.Color(ROOMS[Math.min(idx + 1, 5)].light).multiplyScalar(0.55) : new THREE.Color(0x220806), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      arch.position.set(0, 1.25, endZ + 0.02); G.add(arch);
      if (idx < 5) { const nx = wallLabel(['श्राप-मुहर', def.name], def.accent, 1.1, { w: 640, h: 220, size: 70 }); nx.position.set(0, 2.45, endZ + 0.03); G.add(nx); } R.passageEnd = new THREE.Vector3(0, 1.0, endZ + 0.8);
      this._sconce(R, woodM, metalM, -1.18, 1.9, pz, Math.PI / 2); this._sconce(R, woodM, metalM, 1.18, 1.9, pz - 1.5, -Math.PI / 2);
      const pl = new THREE.PointLight(0xffa050, 0, 6, 2); pl.position.set(0, 2.4, pz); G.add(pl); R.passageLight = pl;
    }
    // front wall with corridor opening
    const fw = (W - COR_W) / 2;
    mesh(box(fw, H, 0.3, 2.5), wallM, -W / 2 + fw / 2, H / 2, L / 2 + 0.15, G, false);
    mesh(box(fw, H, 0.3, 2.5), wallM, W / 2 - fw / 2, H / 2, L / 2 + 0.15, G, false);
    mesh(box(COR_W, H - 3.2, 0.3, 2.5), wallM, 0, 3.2 + (H - 3.2) / 2, L / 2 + 0.15, G, false);
    col(-W / 2, -COR_W / 2, L / 2, L / 2 + 0.3); col(COR_W / 2, W / 2, L / 2, L / 2 + 0.3);

    // ---- corridor ----
    const cz = L / 2 + COR_L / 2;
    const cf = mesh(plane(COR_W, COR_L, 2), corFloor, 0, 0, cz, G, false); cf.rotation.x = -Math.PI / 2;
    const cc = mesh(plane(COR_W, COR_L, 3), ceilM, 0, 3.2, cz, G, false); cc.rotation.x = Math.PI / 2;
    mesh(box(0.2, 3.2, COR_L, 2), corWall, -COR_W / 2 - 0.1, 1.6, cz, G, false);
    mesh(box(0.2, 3.2, COR_L, 2), corWall, COR_W / 2 + 0.1, 1.6, cz, G, false);
    col(-COR_W / 2 - 1, -COR_W / 2, L / 2, L / 2 + COR_L); col(COR_W / 2, COR_W / 2 + 1, L / 2, L / 2 + COR_L);
    // room sign over entrance (faces corridor)
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.75), new THREE.MeshBasicMaterial({
      map: textTex([def.name, def.sub], 1024, 300, { bg: '#1a120b', border: '#6b4a22', color: '#f0d9a0', glow: def.accent, size: 92 }), toneMapped: false }));
    sign.position.set(0, 3.45, L / 2 + 0.32); sign.material.color.setScalar(0.75); G.add(sign);
    // corridor sconce
    this._candleLight(R, -COR_W / 2 + 0.2, 2.2, L / 2 + 4.5, 0xffa040, 2.2, 6, false);
    this._sconce(R, woodM, metalM, -COR_W / 2 + 0.12, 2.0, L / 2 + 4.5, Math.PI / 2);
    // corridor portraits (faces hidden in darkness)
    for (const z of [L / 2 + 2.5, L / 2 + 6.2]) {
      const fr = mesh(box(0.06, 1.1, 0.8, 1), woodM, COR_W / 2 - 0.05, 1.8, z, G, false);
      const pm = new THREE.MeshStandardMaterial({ map: this._portraitTex(), roughness: 0.9 });
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.92), pm); pic.position.set(COR_W / 2 - 0.09, 1.8, z); pic.rotation.y = -Math.PI / 2; G.add(pic); void fr;
    }

    // ---- exit door (double) ----
    const exit = { col: exitCol, open: false, t: 0, panels: [], sigils: [] };
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group(); pivot.position.set(s * 1.2, 0, -L / 2 + 0.02); G.add(pivot);
      const p = mesh(box(1.2, 3, 0.12, 1.5), woodM, -s * 0.6, 1.5, 0, pivot);
      mesh(box(0.08, 0.5, 0.06, 0.5), metalM, -s * 1.05, 1.4, 0.09, pivot);
      p.userData.s = s; exit.panels.push({ pivot, s });
    }
    const sigM = () => new THREE.MeshBasicMaterial({ color: 0x551010, toneMapped: false });
    for (let i = 0; i < 3; i++) {
      const sg = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), sigM()); sg.position.set(-0.5 + i * 0.5, 3.25, -L / 2 + 0.05); G.add(sg); exit.sigils.push(sg);
    }
    R.exit = exit;
    if (hasLocks) {
      // heavy chain across both door handles, three padlocks hanging on it
      const chain = new THREE.Group(); chain.position.set(0, 1.55, -L / 2 + 0.16); G.add(chain); exit.chain = chain;
      const linkG = new THREE.TorusGeometry(0.05, 0.013, 6, 12); linkG.scale(1.5, 1, 1);
      const steel = new THREE.MeshStandardMaterial({ color: 0x8a8a90, metalness: 1, roughness: 0.35, emissive: 0x0a0a0a });
      for (let k = 0; k < 17; k++) { const ln = new THREE.Mesh(linkG, steel); ln.position.set(-1.12 + k * 0.14, Math.cos((k - 8) / 8 * 1.2) * 0.04 - 0.04, 0); ln.rotation.x = k % 2 ? Math.PI / 2 : 0; chain.add(ln); }
      for (let k = 0; k < 3; k++) R.locks[5 + k] = this._lockPadlock(R, 5 + k, -0.62 + k * 0.62, -L / 2 + 0.2);
    }

    // ---- locks ----
    if (hasLocks) for (let i = 0; i < layout.length; i++) { const l = layout[i]; R.locks[i] = await this._lock(R, i, l[0], l[1], l[2], l[3], woodM, metalM); R.locks[i].items = lockItems(idx, i); }

    // ---- bookshelves along walls (instanced) ----
    const shelves = [];
    const lockZ = side => layout.filter(l => l[0] === 'door' && Math.sign(l[1]) === side).map(l => l[2]);
    if (def.key !== 'boss') {
      for (const side of [-1, 1]) {
        const doors = lockZ(side); let z = L / 2 - 1.2;
        while (z > -L / 2 + 1.2) {
          if (!doors.some(dz => Math.abs(dz - z) < 2.0) && !(def.key === 'history' && (Math.abs(z) < 4.3 || (side * mirror < 0 && z < -4.5 && z > -6.6) || (side * mirror > 0 && z > 4 && z < 6.2))) && !(def.key === 'haryana' && Math.abs(z) > 7.4)) shelves.push([side * (W / 2 - 0.42), z, side < 0 ? Math.PI / 2 : -Math.PI / 2]);
          z -= 2.05;
        }
      }
      if (def.key === 'history' || def.key === 'science') { shelves.push([-2.4 * mirror, 1.0, 0], [2.4 * mirror, -3.2, 0]); }
    }
    await this._shelves(R, shelves, woodM, col);

    // ---- per-room decoration ----
    await this['_deco_' + def.key](R, col, woodM, metalM, mirror);
    await EXTRAS[def.key].call(this, R, col, woodM, metalM, mirror);
    dressRoom(R, idx);

    // ambient
    const hemi = new THREE.HemisphereLight(0x504a68, 0x1c140c, 1.3); G.add(hemi);
    // lock marker/sprite light dressing
    return R;
  }

  // --------------- pieces ---------------
  _portraitTex() {
    return canvasTex(128, 192, (g, w, h) => {
      g.fillStyle = '#1b140e'; g.fillRect(0, 0, w, h);
      const gr = g.createRadialGradient(w / 2, h * 0.4, 5, w / 2, h * 0.45, h * 0.6); gr.addColorStop(0, '#4a3524'); gr.addColorStop(1, '#0c0806');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#0a0705'; g.beginPath(); g.ellipse(w / 2, h * 0.38, 26, 34, 0, 0, 7); g.fill();
      g.beginPath(); g.moveTo(10, h); g.quadraticCurveTo(w / 2, h * 0.45, w - 10, h); g.fill();
      g.fillStyle = 'rgba(200,30,20,0.8)'; g.fillRect(w / 2 - 12, h * 0.36, 5, 3); g.fillRect(w / 2 + 7, h * 0.36, 5, 3);
    });
  }
  _candleLight(R, x, y, z, color, intensity, dist, shadow) {
    intensity *= 6; const L = new THREE.PointLight(color, intensity, dist, 2); L.position.set(x, y, z);
    if (shadow && this.quality !== 'low') { L.castShadow = true; L.shadow.mapSize.set(this.quality === 'high' ? 512 : 256, this.quality === 'high' ? 512 : 256); L.shadow.bias = -0.004; L.shadow.radius = 3; L.shadow.camera.near = 0.2; L.shadow.camera.far = dist; }
    R.group.add(L); R.lights.push(L); R.flickers.push({ light: L, base: intensity, seed: Math.random() * 100 });
    return L;
  }
  _flame(R, x, y, z, s = 0.18, color = 0xffc070) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    sp.scale.set(s, s * 2, 1); sp.position.set(x, y, z); R.group.add(sp);
    const seed = Math.random() * 10;
    R.updaters.push((dt, t) => { const k = 1 + 0.15 * Math.sin(t * 17 + seed) + 0.1 * Math.sin(t * 29 + seed); sp.scale.set(s * k, s * 2 * (2 - k), 1); });
    return sp;
  }
  _sconce(R, woodM, metalM, x, y, z, rotY) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY; R.group.add(g);
    mesh(box(0.12, 0.3, 0.05, 0.5), metalM, 0, 0, 0, g, false);
    mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.35, 8), woodM, 0, 0.15, 0.12, g, false).rotation.x = 0.35;
    const p = new THREE.Vector3(0, 0.38, 0.18).applyEuler(g.rotation).add(g.position);
    this._flame(R, p.x, p.y, p.z, 0.22);
  }
  _candle(R, x, y, z, light = false, color = 0xffa040) {
    const m = new THREE.MeshStandardMaterial({ color: 0xd8cfb0, roughness: 0.6, emissive: 0x2a1a08 });
    const h = rnd(0.12, 0.3);
    mesh(new THREE.CylinderGeometry(0.035, 0.04, h, 8), m, x, y + h / 2, z, R.group, false);
    this._flame(R, x, y + h + 0.05, z, 0.08);
    if (light) this._candleLight(R, x, y + h + 0.3, z, color, 1.6, 5, false);
  }
  async _shelves(R, list, woodM, col) {
    if (!list.length) return;
    const rows = await shelfRows();
    const shelves = [], books = [], books2 = [];
    for (const [x0, z0, ry] of list) {
      const nx = Math.sin(ry), nz = Math.cos(ry); // facing direction
      const x = x0 - nx * 0.06, z = z0 - nz * 0.06;
      shelves.push([x, 0, z, ry, 1]);
      const ax = Math.cos(ry), az = -Math.sin(ry); // along-shelf axis
      for (const y of rows) {
        if (Math.random() < 0.12) continue;
        for (const off of [-0.85, -0.28, 0.29]) {
          if (Math.random() < 0.18) continue;
          const lean = Math.random() < 0.1 ? 0.25 : 0;
          (Math.random() < 0.5 ? books : books2).push([x + ax * off + nx * 0.05, y + 0.005, z + az * off + nz * 0.05, ry + (Math.random() - 0.5) * 0.06, 1, 0, lean]);
        }
      }
      const alongX = Math.abs(Math.sin(ry)) < 0.5; const hw = alongX ? 1.0 : 0.42, hd = alongX ? 0.42 : 1.0;
      col(x - hw, x + hw, z - hd, z + hd);
      blob(R.group, x, z, alongX ? 2.2 : 1.0, alongX ? 1.0 : 2.2);
    }
    await instanced('wooden_bookshelf_worn', R.group, shelves.map(l => [l[0], 0, l[2], l[3], 1.45]));
    await instanced('book_encyclopedia_set_01', R.group, books, false);
    await instanced('book_encyclopedia_set_01', R.group, books2.map(b => [b[0], b[1], b[2], b[3] + Math.PI, 1, 0, b[6]]), false);
  }

  async _lock(R, i, type, x, z, ry, woodM, metalM) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; R.group.add(g);
    const lock = { i, type, group: g, state: 'locked', anim: 0, pivot: null, glow: null, anchor: new THREE.Vector3() };
    const markerMat = new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0.5, toneMapped: false, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 32), markerMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02;
    const runeTex = textTex('?', 64, 64, { color: '#ffffff', size: 50 });
    const rune = new THREE.Sprite(new THREE.SpriteMaterial({ map: runeTex, color: 0xff4030, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    rune.scale.set(0.22, 0.22, 1);
    let col;
    if (type === 'door') {
      // frame trims around a real opening in the wall
      for (const xx of [-0.72, 0.72]) mesh(box(0.12, 2.62, 0.16, 0.6), woodM, xx, 1.31, 0.02, g, false);
      mesh(box(1.56, 0.14, 0.16, 0.6), woodM, 0, 2.62, 0.02, g, false);
      const pivot = new THREE.Group(); pivot.position.set(-0.6, 0, 0.08); g.add(pivot);
      mesh(box(1.2, 2.5, 0.08, 1.2), woodM, 0.6, 1.25, 0, pivot);
      mesh(box(1.2, 0.08, 0.1, 1), metalM, 0.6, 0.5, 0.02, pivot); mesh(box(1.2, 0.08, 0.1, 1), metalM, 0.6, 1.95, 0.02, pivot);
      mesh(box(0.16, 0.2, 0.08, 0.3), metalM, 1.05, 1.15, 0.08, pivot);
      mesh(new THREE.TorusGeometry(0.06, 0.015, 6, 12, Math.PI), metalM, 1.05, 1.25, 0.08, pivot, false);
      // closet behind the wall (local -z): floor, walls, ceiling, shelf
      const R2 = R.mats; const dM = new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: 1, map: R2.wallM.map, emissive: 0x060402 });
      const fl = mesh(new THREE.PlaneGeometry(1.36, 1.8), R2.floorM, 0, 0.003, -0.95, g, false); fl.rotation.x = -Math.PI / 2;
      const ce = mesh(new THREE.PlaneGeometry(1.36, 1.8), dM, 0, 2.55, -0.95, g, false); ce.rotation.x = Math.PI / 2;
      mesh(box(1.6, 2.6, 0.12, 1.5), dM, 0, 1.3, -1.9, g, false);
      for (const xx of [-0.74, 0.74]) mesh(box(0.12, 2.6, 1.9, 1.5), dM, xx, 1.3, -0.95, g, false);
      mesh(box(1.2, 0.05, 0.42, 0.6), woodM, 0, 1.0, -1.6, g, false);
      for (const xx of [-0.5, 0.5]) mesh(box(0.05, 1.0, 0.4, 0.5), woodM, xx, 0.5, -1.6, g, false);
      const bm = new THREE.MeshStandardMaterial({ color: 0x4a2418, roughness: 0.9 });
      for (let k = 0; k < 4; k++) mesh(box(0.05, 0.26 + (k % 2) * 0.05, 0.2, 0.3), bm, -0.42 + k * 0.06, 1.15, -1.62, g, false);
      const jar = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.16, 10), new THREE.MeshStandardMaterial({ color: 0x5a4a30, roughness: 0.6 }), 0.4, 1.105, -1.62, g, false); void jar;
      lock.itemLocal = new THREE.Vector3(0, 1.12, -1.55);
      lock.pivot = pivot; lock.openRot = -1.75; ring.position.set(0, 0.02, 1.0); rune.position.set(0.45, 1.6, 0.25);
      lock.anchor.set(0, 0, 1.0);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false }));
      gl.scale.set(1.2, 1.2, 1); gl.position.set(0, 1.25, -1.45); g.add(gl); lock.glow = gl;
      // colliders: closet walls + the doorway while the door is shut
      g.updateMatrixWorld(true);
      const lc = (x0, x1, z0, z1) => { const p0 = new THREE.Vector3(x0, 0, z0).applyMatrix4(g.matrixWorld), p1 = new THREE.Vector3(x1, 0, z1).applyMatrix4(g.matrixWorld); const c = { minX: Math.min(p0.x, p1.x), maxX: Math.max(p0.x, p1.x), minZ: Math.min(p0.z, p1.z), maxZ: Math.max(p0.z, p1.z) }; R.colliders.push(c); return c; };
      lc(-0.9, -0.68, -2.0, 0); lc(0.68, 0.9, -2.0, 0); lc(-0.9, 0.9, -2.2, -1.84);
      lock.gapCol = lc(-0.7, 0.7, -0.4, 0.05);
    } else if (type === 'chest') {
      const pivot = await chestModel(g, 1.05);
      lock.itemLocal = new THREE.Vector3(0, 0.45, 0);
      lock.pivot = pivot; lock.openRotX = -1.9; ring.position.set(0, 0.02, 0.95); rune.position.set(0, 0.95, 0.2);
      lock.anchor.set(0, 0, 0.95);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffd36a, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false }));
      gl.scale.set(1.2, 1.2, 1); gl.position.set(0, 0.7, 0); g.add(gl); lock.glow = gl;
      col = 0.55;
    } else { // book on lectern with chains
      mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.0, 8), woodM, 0, 0.5, 0, g);
      const top = mesh(box(0.6, 0.06, 0.45, 0.6), woodM, 0, 1.05, 0, g); top.rotation.x = -0.35;
      const pivot = buildBook(['सुराग', 'बड़े दरवाज़े पर 3 ताले हैं', 'हर ताला: चाबी + सही उत्तर', CLUES[R.def.key] || ''], R.def.accent);
      pivot.position.set(0, 1.115, 0.02); pivot.rotation.x = -0.35; pivot.scale.setScalar(1.35); g.add(pivot); lock.book = pivot;
      lock.itemLocal = new THREE.Vector3(0, 1.3, 0.05);
      lock.pivot = pivot; ring.position.set(0, 0.02, 0.8); rune.position.set(0, 1.55, 0);
      lock.anchor.set(0, 0, 0.8);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xfff0b0, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false }));
      gl.scale.set(1, 1, 1); gl.position.set(0, 1.4, 0); g.add(gl); lock.glow = gl;
      col = 0.3;
    }
    g.add(ring, rune); lock.ring = ring; lock.rune = rune;
    g.updateMatrixWorld(true); lock.anchor.applyMatrix4(g.matrixWorld);
    if (lock.itemLocal) lock.itemOrigin = lock.itemLocal.clone().applyMatrix4(g.matrixWorld);
    if (col) R.colliders.push({ minX: x - col, maxX: x + col, minZ: z - col, maxZ: z + col });
    return lock;
  }

  _lockPadlock(R, i, x, z) {
    const g = buildPadlock(); g.position.set(x, 1.53, z); R.group.add(g);
    const lock = { i, type: 'padlock', group: g, state: 'locked', anim: 0, pt: 0, anchor: new THREE.Vector3(x, 0, z + 1.25), pad: g.userData };
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 28), new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0.5, toneMapped: false, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.02, z + 0.9); R.group.add(ring);
    const rune = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTex('?', 64, 64, { color: '#ffffff', size: 50 }), color: 0xff4030, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    rune.scale.set(0.16, 0.16, 1); rune.position.set(0, 0.16, 0.05); g.add(rune);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffd36a, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false }));
    gl.scale.setScalar(0.6); gl.position.set(0, -0.27, 0.1); g.userData.pivot.add(gl);
    lock.ring = ring; lock.rune = rune; lock.glow = gl;
    return lock;
  }

  // ---------------- decorations ----------------
  async _deco_history(R, col, woodM, metalM, m) {
    const G = R.group, W = ROOM_W;
    // torches + fixture light (shadow caster)
    this._candleLight(R, 0, 3.2, 2, 0xff8a3a, 7, 14, true);
    this._candleLight(R, -3 * m, 2.6, -6.5, 0xff7020, 4, 9, false);
    for (const [x, z] of [[-W / 2 + 0.1, 2.4], [W / 2 - 0.1, -2.2]])
      this._sconce(R, woodM, metalM, x, 2.2, z, x < 0 ? Math.PI / 2 : -Math.PI / 2);
    // Panipat battle shadows on walls (silhouette planes that sway with the torchlight)
    const tex = this._battleTex();
    for (const [x, z, ry] of [[-W / 2 + 0.02, -1.6, Math.PI / 2], [W / 2 - 0.02, 1.2, -Math.PI / 2]]) {
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.85, depthWrite: false, color: 0x000000 });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(ry === 0 ? 4.5 : 5, 2.2), mat);
      pl.position.set(x, 2.6, z); pl.rotation.y = ry; G.add(pl);
      const base = pl.position.clone(), seed = Math.random() * 9;
      R.updaters.push((dt, t) => {
        const off = Math.sin(t * 0.7 + seed) * 0.12 + Math.sin(t * 5.3 + seed) * 0.02;
        if (ry === 0) pl.position.x = base.x + off; else pl.position.z = base.z + off;
        pl.scale.set(1 + Math.sin(t * 0.9 + seed) * 0.05, 1, 1); mat.opacity = 0.7 + Math.sin(t * 9 + seed) * 0.08;
      });
    }
    // swords crossed on walls & sword rack
    const blade = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 1, roughness: 0.35, roughnessMap: metalM.roughnessMap });
    const sword = (parent, x, y, z, rz) => {
      const s = new THREE.Group(); s.position.set(x, y, z); s.rotation.z = rz; parent.add(s);
      const b = mesh(new THREE.BoxGeometry(0.05, 0.95, 0.012), blade, 0, 0.55, 0, s); b.rotation.z = 0.0;
      mesh(new THREE.BoxGeometry(0.26, 0.04, 0.04), metalM, 0, 0.06, 0, s); mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 6), woodM, 0, -0.06, 0, s);
      return s;
    };
    for (const [sx, z] of []) {
      const g = new THREE.Group(); g.position.set(sx * (W / 2 - 0.08), 2.1, z); g.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; G.add(g);
      sword(g, -0.1, 0, 0, 0.6); sword(g, 0.1, 0, 0, -0.6);
      const sh = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 20), metalM, 0, 0.35, 0.03, g); sh.rotation.x = Math.PI / 2;
    }
    // war drum, cannon balls, banners
    const banner = new THREE.MeshStandardMaterial({ color: 0x5a0d0a, roughness: 0.9, side: THREE.DoubleSide });
    for (const z of [-7, 6]) { const b = mesh(new THREE.PlaneGeometry(0.8, 2), banner, -W / 2 * m + 0.4 * m, 3.2, z, G, false); b.rotation.y = m > 0 ? Math.PI / 2 : -Math.PI / 2; }
    for (let i = 0; i < 6; i++) mesh(new THREE.SphereGeometry(0.14, 10, 8), metalM, 3.2 * m + (i % 3) * 0.28, 0.14 + (i > 2 ? 0.22 : 0), -8.2 + (i > 2 ? 0.14 : 0), G);
    col(2.9 * m - 0.3, 2.9 * m + 0.9 * m + 0.3, -8.6, -7.8);
    this._smoke(R, 22, 0x8a7a6a, 0.35);
  }
  _battleTex() {
    return canvasTex(1024, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h); g.fillStyle = '#fff';
      const ground = h * 0.92;
      // horses & riders
      for (let i = 0; i < 6; i++) {
        const x = 60 + i * 170 + Math.random() * 40, y = ground - 120, s = 0.8 + Math.random() * 0.4;
        g.save(); g.translate(x, y); g.scale(s * (i % 2 ? 1 : -1), s);
        g.beginPath(); g.ellipse(0, 0, 70, 32, 0, 0, 7); g.fill(); // body
        g.beginPath(); g.moveTo(50, -10); g.lineTo(95, -70); g.lineTo(115, -60); g.lineTo(75, 5); g.fill(); // neck/head
        for (const lx of [-50, -30, 35, 55]) { g.fillRect(lx, 15, 10, 95); }
        g.fillRect(-10, -95, 22, 70); g.beginPath(); g.arc(1, -108, 15, 0, 7); g.fill(); // rider
        g.save(); g.translate(5, -80); g.rotate(-0.9); g.fillRect(0, -3, 150, 6); g.restore(); // spear/sword
        g.restore();
      }
      // foot soldiers with spears
      for (let i = 0; i < 12; i++) {
        const x = Math.random() * w, s = 0.5 + Math.random() * 0.4;
        g.save(); g.translate(x, ground); g.scale(s, s);
        g.fillRect(-10, -150, 20, 80); g.fillRect(-12, -72, 9, 72); g.fillRect(3, -72, 9, 72); g.beginPath(); g.arc(0, -165, 15, 0, 7); g.fill();
        g.save(); g.translate(0, -130); g.rotate(-0.4 + Math.random() * 0.8); g.fillRect(-2, -150, 4, 260); g.beginPath(); g.moveTo(-8, -150); g.lineTo(0, -180); g.lineTo(8, -150); g.fill(); g.restore();
        g.restore();
      }
      // flags
      for (let i = 0; i < 3; i++) { const x = 200 + i * 300; g.fillRect(x, 60, 5, 300); g.beginPath(); g.moveTo(x + 5, 60); g.quadraticCurveTo(x + 60, 80, x + 100, 70); g.lineTo(x + 95, 120); g.quadraticCurveTo(x + 60, 125, x + 5, 115); g.fill(); }
      // soften edges
      const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.12, 'rgba(0,0,0,0)'); gr.addColorStop(0.88, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, false);
  }
  _smoke(R, n, color, op) {
    const mat = new THREE.SpriteMaterial({ map: smokeTex(), color, transparent: true, opacity: op, depthWrite: false });
    const parts = [];
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(mat); const sc = rnd(1.5, 3.5); s.scale.set(sc, sc, 1);
      s.position.set(rnd(-5.5, 5.5), rnd(0.2, 1.2), rnd(-9.5, 9.5)); s.userData.v = rnd(0.05, 0.2); s.userData.ph = rnd(0, 6);
      R.group.add(s); parts.push(s);
    }
    R.updaters.push((dt, t) => { for (const s of parts) { s.position.x += Math.sin(t * 0.2 + s.userData.ph) * dt * s.userData.v; s.position.y = 0.6 + Math.sin(t * 0.3 + s.userData.ph) * 0.4; s.material.rotation = t * 0.05; } });
  }
  async _deco_geography(R, col, woodM, metalM, m) {
    const G = R.group;
    this._candleLight(R, 0, 3.4, 4, 0x8fb8ff, 3.5, 12, true);
    // map table with the India relief map, lit by a spotlight from above
    mesh(box(4.4, 0.12, 3.2, 1.5), woodM, 0, 0.95, 0, G);
    mesh(box(4.5, 0.08, 0.1, 1), metalM, 0, 1.03, 1.62, G, false); mesh(box(4.5, 0.08, 0.1, 1), metalM, 0, 1.03, -1.62, G, false);
    for (const [x, z] of [[-2.0, -1.4], [2.0, -1.4], [-2.0, 1.4], [2.0, 1.4]]) mesh(box(0.14, 0.95, 0.14, 1), woodM, x, 0.47, z, G);
    col(-2.25, 2.25, -1.65, 1.65);
    const map = buildIndiaMap(); map.position.y = 1.01; G.add(map);
    R.regions = map.userData.regions; await realMapOnTable(map);
    const spot = new THREE.PointLight(0xd8f0ff, 9, 6, 2); spot.position.set(0, 2.9, 0.3); G.add(spot); R.lights.push(spot);
    const coneM = new THREE.MeshBasicMaterial({ color: 0x6fc8ff, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 2.0, ROOM_H - 1.1, 24, 1, true), coneM); cone.position.set(0, 1.05 + (ROOM_H - 1.1) / 2, 0.3); G.add(cone);
    mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.2, 12, 1, true), metalM, 0, ROOM_H - 0.1, 0.6, G, false);
    R.updaters.push((dt, t) => { coneM.opacity = 0.045 + 0.012 * Math.sin(t * 1.7); map.userData.star.scale.setScalar(0.16 + 0.05 * Math.sin(t * 4)); });
    // globe on stand
    const globeM = new THREE.MeshStandardMaterial({ color: 0x2a4a5a, roughness: 0.6, map: this._globeTex() });
    const globe = mesh(new THREE.SphereGeometry(0.35, 24, 16), globeM, -4 * m, 1.35, 7.5, G);
    mesh(new THREE.CylinderGeometry(0.05, 0.25, 1.0, 8), woodM, -4 * m, 0.5, 7.5, G);
    mesh(new THREE.TorusGeometry(0.4, 0.015, 6, 32), metalM, -4 * m, 1.35, 7.5, G);
    col(-4 * m - 0.4, -4 * m + 0.4, 7.1, 7.9);
    R.updaters.push((dt) => { globe.rotation.y += dt * 0.15; });
    // parchment maps on walls
    for (const [x, z, ry] of [[ROOM_W / 2 * m - 0.32 * m, 1.0, m > 0 ? -Math.PI / 2 : Math.PI / 2], [0, -ROOM_L / 2 + 0.05, 0]]) {
      const pm = new THREE.MeshStandardMaterial({ map: this._parchTex(), roughness: 0.95 });
      const p = mesh(new THREE.PlaneGeometry(1.6, 1.1), pm, x, 3.7, z, G, false); p.rotation.y = ry; if (ry === 0) p.position.y = 3.75;
    }
    for (const [x, z] of [[-2.1, -1.5], [2.1, 1.5]]) this._candle(R, x, 1.01, z);
    this._smoke(R, 10, 0x406070, 0.18);
  }
  _globeTex() {
    return canvasTex(256, 128, (g, w, h) => {
      g.fillStyle = '#18323e'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a5a3a';
      for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(Math.random() * w, 20 + Math.random() * (h - 40), 10 + Math.random() * 30, 6 + Math.random() * 18, Math.random() * 3, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(220,200,150,0.3)'; for (let x = 0; x < w; x += 21) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    });
  }
  _parchTex() {
    return canvasTex(256, 176, (g, w, h) => {
      g.fillStyle = '#7a6440'; g.fillRect(0, 0, w, h);
      const gr = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.7); gr.addColorStop(0, 'rgba(255,230,180,0.3)'); gr.addColorStop(1, 'rgba(30,15,5,0.8)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(40,20,10,0.8)'; g.lineWidth = 2; g.beginPath();
      let x = 30, y = 40; g.moveTo(x, y); for (let i = 0; i < 40; i++) { x += rnd(-4, 10); y += rnd(-6, 7); g.lineTo(Math.min(w - 20, x), Math.max(20, Math.min(h - 20, y))); } g.stroke();
      g.beginPath(); g.arc(w * 0.7, h * 0.6, 4, 0, 7); g.fill();
    });
  }
  async _deco_haryana(R, col, woodM, metalM, m) {
    const G = R.group, W = ROOM_W;
    const stoneM = await pbr('castle_brick_07', { tint: 0xb0a090 });
    this._candleLight(R, 0, 3.6, 1, 0xffa850, 5.5, 14, true);
    this._candleLight(R, 3 * m, 1.2, -7, 0xff9030, 2.4, 7, false);
    // arches along side walls (haveli jharokha feel)
    const archM = new THREE.MeshStandardMaterial({ color: 0x8a5a40, roughness: 0.8, map: stoneM.map });
    for (const side of [-1, 1]) for (const z of [-8.5, 8.5]) {
      const a = new THREE.Group(); a.position.set(side * (W / 2 - 0.1), 0, z); a.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; G.add(a);
      mesh(box(0.25, 2.6, 0.3, 1), archM, -0.8, 1.3, 0.1, a); mesh(box(0.25, 2.6, 0.3, 1), archM, 0.8, 1.3, 0.1, a);
      const arch = mesh(new THREE.TorusGeometry(0.8, 0.12, 8, 20, Math.PI), archM, 0, 2.6, 0.1, a); void arch;
    }
    // district stones with Devanagari names
    const names = ['अंबाला', 'कुरुक्षेत्र', 'पानीपत', 'रोहतक', 'हिसार', 'सिरसा', 'करनाल', 'जींद', 'भिवानी', 'सोनीपत'];
    names.forEach((n, i) => {
      const ang = (i / names.length) * Math.PI * 2, rx = Math.cos(ang) * 2.3, rz = 2.0 + Math.sin(ang) * 1.4;
      if (Math.abs(rx) < 0.8 && rz > 0.5 && rz < 1.5) return;
      const st = mesh(box(0.5, 0.75, 0.3, 0.6), stoneM, rx, 0.37, rz, G); st.rotation.y = -ang + Math.PI / 2;
      const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.2), new THREE.MeshStandardMaterial({ map: textTex(n, 256, 110, { color: '#e8c070', size: 52 }), transparent: true, emissive: 0x302010, roughness: 1 }));
      lbl.position.set(0, 0.15, 0.152); st.add(lbl);
      R.colliders.push({ minX: rx - 0.3, maxX: rx + 0.3, minZ: rz - 0.3, maxZ: rz + 0.3 });
    });
    // folk instruments on a takht (platform)
    const px = 3.8 * m, pz = -2.5;
    mesh(box(1.8, 0.35, 1.2, 1), woodM, px, 0.17, pz, G); col(px - 0.95, px + 0.95, pz - 0.65, pz + 0.65);
    const skin = new THREE.MeshStandardMaterial({ color: 0xc8b088, roughness: 0.8 });
    const dholBody = new THREE.MeshStandardMaterial({ color: 0x7a2a18, roughness: 0.6 });
    const dhol = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 18, 1, true), dholBody, px - 0.45, 0.6, pz, G); dhol.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) { const c = mesh(new THREE.CircleGeometry(0.22, 18), skin, px - 0.45 + s * 0.25, 0.6, pz, G); c.rotation.y = s * Math.PI / 2; }
    const nag = mesh(new THREE.SphereGeometry(0.25, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), metalM, px + 0.35, 0.36, pz + 0.2, G); nag.rotation.x = Math.PI;
    mesh(new THREE.CircleGeometry(0.25, 16), skin, px + 0.35, 0.37, pz + 0.2, G).rotation.x = -Math.PI / 2;
    const been = mesh(new THREE.SphereGeometry(0.1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x9a7a3a }), px + 0.45, 0.45, pz - 0.35, G); void been;
    mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), woodM, px + 0.2, 0.42, pz - 0.35, G).rotation.z = Math.PI / 2;
    // hanging brass lamps + diyas
    for (const [x, z] of [[-2.5, -5], [2.5, 6], [-3, 7.5]]) {
      mesh(new THREE.CylinderGeometry(0.005, 0.005, 1.2, 4), metalM, x, ROOM_H - 0.6, z, G, false);
      mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshStandardMaterial({ color: 0xb08030, metalness: 1, roughness: 0.4 }), x, ROOM_H - 1.25, z, G, false);
      this._flame(R, x, ROOM_H - 1.1, z, 0.1);
    }
    for (let i = 0; i < 8; i++) this._candle(R, rnd(-1.5, 1.5), 0, 2 + rnd(-0.8, 0.8));
  }
  async _deco_science(R, col, woodM, metalM, m) {
    const G = R.group;
    this._candleLight(R, 0, 3.0, 0, 0x50ff70, 5, 13, true);
    this._candleLight(R, -3.5 * m, 1.5, 6.5, 0x30ff60, 2.5, 6, false);
    const benchTop = new THREE.MeshStandardMaterial({ color: 0x1a1d1a, roughness: 0.4, metalness: 0.2 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x99ffbb, transparent: true, opacity: 0.25, roughness: 0.05, metalness: 0.1, depthWrite: false });
    const liquid = new THREE.MeshStandardMaterial({ color: 0x20ff60, emissive: 0x20ff50, emissiveIntensity: 1.6, transparent: true, opacity: 0.8 });
    const flaskPts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; flaskPts.push(new THREE.Vector2(t < 0.6 ? 0.13 * Math.sin(Math.PI * (0.2 + t * 1.3)) + 0.02 : 0.03, t * 0.3)); }
    const flaskG = new THREE.LatheGeometry(flaskPts, 12);
    for (const [x, z] of [[-3.2 * m, 6.5], [3.0 * m, -0.5], [-3.0 * m, -3.5]]) {
      mesh(box(2.4, 0.08, 0.9, 1), benchTop, x, 0.95, z, G); mesh(box(2.3, 0.9, 0.8, 1), woodM, x, 0.45, z, G);
      col(x - 1.25, x + 1.25, z - 0.5, z + 0.5);
      for (let k = 0; k < 4; k++) {
        const fx = x - 0.9 + k * 0.6, fz = z + rnd(-0.2, 0.2);
        const broken = Math.random() < 0.4;
        const f = mesh(flaskG, glass, fx, 0.99, fz, G, false);
        if (broken) { f.rotation.z = Math.PI / 2; f.position.y = 1.1; }
        else { const lq = mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.08, 10), liquid, fx, 1.03, fz, G, false); lq.material = liquid; this._bubbles(R, fx, 1.08, fz); }
      }
      // shards
      for (let k = 0; k < 10; k++) { const s = mesh(new THREE.TetrahedronGeometry(rnd(0.02, 0.05)), glass, x + rnd(-1.5, 1.5), 0.02, z + rnd(-1, 1), G, false); s.rotation.set(rnd(0, 3), rnd(0, 3), 0); }
    }
    R.updaters.push((dt, t) => { liquid.emissiveIntensity = 1.3 + Math.sin(t * 3) * 0.4; });
    // periodic table chart
    const ch = new THREE.MeshStandardMaterial({ map: this._periodicTex(), roughness: 0.9, emissive: 0x0a200a });
    const p = mesh(new THREE.PlaneGeometry(2.2, 1.3), ch, 0, 3.75, -ROOM_L / 2 + 0.05, G, false); void p;
    // skeleton-free: hanging broken lamps
    for (const z of [-6, 4]) { mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 4), metalM, 0, ROOM_H - 0.5, z, G, false); mesh(new THREE.ConeGeometry(0.25, 0.2, 12, 1, true), metalM, 0, ROOM_H - 1.05, z, G, false); }
    this._smoke(R, 14, 0x40a050, 0.22);
  }
  _bubbles(R, x, y, z) {
    const mat = new THREE.SpriteMaterial({ map: glowTex(), color: 0x80ff90, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const bs = []; for (let i = 0; i < 3; i++) { const b = new THREE.Sprite(mat); b.scale.setScalar(0.03); b.userData.o = Math.random(); R.group.add(b); bs.push(b); }
    R.updaters.push((dt, t) => { for (const b of bs) { const k = (t * 0.6 + b.userData.o) % 1; b.position.set(x + Math.sin(k * 9) * 0.02, y + k * 0.25, z); } });
  }
  _periodicTex() {
    return canvasTex(512, 300, (g, w, h) => {
      g.fillStyle = '#c8c4a8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#333'; g.font = '11px sans-serif'; g.fillStyle = '#333';
      const els = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
      let k = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 18; c++) {
        if (r === 0 && c > 0 && c < 17) continue; if (r < 3 && r > 0 && c > 1 && c < 12) continue; if (k >= els.length) break;
        g.strokeRect(10 + c * 27, 30 + r * 34, 25, 32); g.fillText(els[k++], 14 + c * 27, 50 + r * 34);
      }
      g.fillStyle = 'rgba(40,20,0,0.5)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h, Math.random() * 12, 0, 7); g.fill(); }
      g.font = 'bold 20px sans-serif'; g.fillStyle = '#222'; g.fillText('आवर्त सारणी', 180, 22);
    });
  }
  async _deco_polity(R, col, woodM, metalM, m) {
    const G = R.group;
    this._candleLight(R, 0, 3.8, -5, 0xd8c8ff, 6, 15, true);
    this._candleLight(R, 0, 2.2, 5, 0xbba0ff, 2.5, 8, false);
    // judge's bench on dais at back
    mesh(box(7, 0.4, 2.2, 1.5), woodM, 0, 0.2, -7.6, G); col(-3.5, 3.5, -8.7, -6.5);
    mesh(box(4, 1.2, 0.6, 1), woodM, 0, 1.0, -7.2, G);
    const chairBack = mesh(box(0.8, 1.8, 0.12, 1), new THREE.MeshStandardMaterial({ color: 0x3a0e10, roughness: 0.8 }), 0, 1.3, -8.4, G); void chairBack;
    // gavel
    const gv = new THREE.Group(); gv.position.set(0.8, 1.62, -7.2); G.add(gv);
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.18, 10), woodM, 0, 0.05, 0, gv).rotation.z = Math.PI / 2;
    mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.25, 6), woodM, 0, 0.05, 0.12, gv).rotation.x = Math.PI / 2;
    R.gavel = gv;
    // emblem on wall
    const em = new THREE.MeshBasicMaterial({ map: this._emblemTex(), transparent: true, toneMapped: false, color: 0x9a90b0 });
    const e = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), em); e.position.set(0, 3.5, -ROOM_L / 2 + 0.06); G.add(e);
    // rows of empty chairs (instanced)
    const seatG = box(0.5, 0.06, 0.5, 1), legG = new THREE.BoxGeometry(0.05, 0.45, 0.05), backG = box(0.5, 0.6, 0.05, 1);
    const pos = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { if (c === 2 || c === 3) continue; pos.push([-3.4 + c * 1.35 + (c > 2 ? 0.3 : 0) - (c < 3 ? 0.3 : 0), -1.8 + r * 1.5]); }
    const seats = new THREE.InstancedMesh(seatG, woodM, pos.length), backs = new THREE.InstancedMesh(backG, woodM, pos.length), legs = new THREE.InstancedMesh(legG, woodM, pos.length * 4);
    const mm = new THREE.Matrix4(); let li = 0;
    pos.forEach(([x, z], i) => {
      const tipped = Math.random() < 0.12;
      mm.makeTranslation(x, 0.48, z); seats.setMatrixAt(i, mm);
      mm.makeRotationX(tipped ? 0.5 : 0).setPosition(x, 0.8, z + 0.23); backs.setMatrixAt(i, mm);
      for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) { mm.makeTranslation(x + dx, 0.23, z + dz); legs.setMatrixAt(li++, mm); }
    });
    void seats; void backs; void legs; await instanced('painted_wooden_bench', G, pos.filter((p, i) => i % 2 === 0).map(([x, z]) => [x + 0.35 * Math.sign(x), 0, z, Math.PI, 1.1]));
    col(-3.9, -1.0, -2.1, 2.9); col(1.0, 3.9, -2.1, 2.9);
    // pillars
    for (const x of [-4.8, 4.8]) for (const z of [-5.5, 1, 7]) { mesh(new THREE.CylinderGeometry(0.28, 0.32, ROOM_H, 12), R.mats.wallM, x, ROOM_H / 2, z, G); R.colliders.push({ minX: x - 0.35, maxX: x + 0.35, minZ: z - 0.35, maxZ: z + 0.35 }); }
    for (const x of [-1.5, 1.5]) this._candle(R, x, 1.6, -7.1);
  }
  _emblemTex() {
    return canvasTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h); g.strokeStyle = '#d8c890'; g.fillStyle = '#d8c890'; g.lineWidth = 6;
      g.beginPath(); g.arc(w / 2, h * 0.42, 120, 0, 7); g.stroke(); g.beginPath(); g.arc(w / 2, h * 0.42, 18, 0, 7); g.fill();
      for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 18, h * 0.42 + Math.sin(a) * 18); g.lineTo(w / 2 + Math.cos(a) * 118, h * 0.42 + Math.sin(a) * 118); g.lineWidth = 3; g.stroke(); }
      g.textAlign = 'center'; g.font = `700 54px ${FONT}`; g.fillText('सत्यमेव जयते', w / 2, h * 0.86);
    });
  }
  async _deco_boss(R, col, woodM, metalM) {
    const G = R.group;
    this._candleLight(R, 0, 2.2, -2, 0xff3020, 6, 14, true);
    this._candleLight(R, 0, 3.5, 6, 0xff6a30, 2, 10, false);
    // altar
    const stoneM = await pbr('castle_brick_07', { tint: 0x806060 });
    mesh(box(2.2, 1.0, 1.2, 1), stoneM, 0, 0.5, -2, G); col(-1.15, 1.15, -2.65, -1.35);
    const orbM = new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false });
    const orb = mesh(new THREE.IcosahedronGeometry(0.16, 2), orbM, 0, 1.4, -2, G, false);
    const og = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xff3020, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); og.scale.setScalar(1.4); og.position.copy(orb.position); G.add(og);
    R.updaters.push((dt, t) => { orb.position.y = 1.4 + Math.sin(t * 1.5) * 0.08; og.position.y = orb.position.y; og.scale.setScalar(1.2 + Math.sin(t * 3) * 0.25); });
    R.altar = { anchor: new THREE.Vector3(0, 0, -0.7), pos: new THREE.Vector3(0, 1.2, -2) };
    // candle ring
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; this._candle(R, Math.cos(a) * 2.2, 0, -2 + Math.sin(a) * 2.2); }
    // pillars + chains
    for (const x of [-4.2, 4.2]) for (const z of [-7, -1, 5]) {
      mesh(box(0.7, ROOM_H, 0.7, 1.2), R.mats.wallM, x, ROOM_H / 2, z, G); R.colliders.push({ minX: x - 0.4, maxX: x + 0.4, minZ: z - 0.4, maxZ: z + 0.4 });
      for (let k = 0; k < 8; k++) { const l = mesh(new THREE.TorusGeometry(0.06, 0.015, 5, 10), metalM, x + (x < 0 ? 0.4 : -0.4), ROOM_H - 0.2 - k * 0.11, z, G, false); l.rotation.y = k % 2 ? Math.PI / 2 : 0; }
    }
    // old book piles
    const pileM = new THREE.MeshStandardMaterial({ color: 0x3a2418, roughness: 0.9 });
    for (let i = 0; i < 10; i++) { const x = rnd(-5, 5), z = rnd(-9, 9); if (Math.abs(x) < 2.6 && z < 1 && z > -5) continue; for (let k = 0; k < 4; k++) { const b = mesh(box(0.35, 0.07, 0.25, 0.4), pileM, x + rnd(-0.03, 0.03), 0.035 + k * 0.07, z, G); b.rotation.y = rnd(-0.4, 0.4); } }
    this._smoke(R, 20, 0x502020, 0.3);
  }
}

// ---------- the shadow spirit (procedural, no gore) ----------
export function buildSpirit() {
  const g = new THREE.Group();
  const robe = new THREE.MeshStandardMaterial({ color: 0x161111, roughness: 0.95, transparent: true, opacity: 0.95 });
  const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.08 + 0.42 * Math.pow(1 - t, 1.4) + 0.04 * Math.sin(t * 20), t * 1.9)); }
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), robe); g.add(body);
  const faceTex = canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = '#050404'; c.fillRect(0, 0, w, h);
    const fx = w * 0.25; const gr = c.createRadialGradient(fx, h * 0.5, 4, fx, h * 0.5, w * 0.13);
    gr.addColorStop(0, '#b8aea0'); gr.addColorStop(0.7, '#5a524a'); gr.addColorStop(1, '#050404');
    c.fillStyle = gr; c.beginPath(); c.ellipse(fx, h * 0.52, w * 0.12, h * 0.4, 0, 0, 7); c.fill();
    c.fillStyle = '#000'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(fx + s * w * 0.035, h * 0.42, w * 0.022, h * 0.07, s * 0.3, 0, 7); c.fill(); }
    c.beginPath(); c.ellipse(fx, h * 0.7, w * 0.018, h * 0.12, 0, 0, 7); c.fill();
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.85, emissive: 0x150808 })); head.position.y = 2.0; head.scale.set(1, 1.25, 1); g.add(head);
  const hood = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 12, 1, true), robe); hood.position.y = 2.05; g.add(hood);
  for (const s of [-1, 1]) { const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1.3, 6), robe); arm.position.set(s * 0.35, 1.3, 0.25); arm.rotation.set(-1.1, 0, s * 0.5); g.add(arm); }
  const eyeM = new THREE.SpriteMaterial({ map: glowTex(), color: 0xff2010, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
  const eyes = [];
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0x5a0c06, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
  aura.scale.set(2.6, 3.6, 1); aura.position.set(0, 1.2, -0.45); g.add(aura); g.userData.aura = aura;
  for (const s of [-1, 1]) { const e = new THREE.Sprite(eyeM); e.scale.setScalar(0.12); e.position.set(s * 0.045, 2.06, 0.25); g.add(e); eyes.push(e); }
  const smM = new THREE.SpriteMaterial({ map: smokeTex(), color: 0x000000, transparent: true, opacity: 0.9, depthWrite: false });
  const tat = []; for (let i = 0; i < 9; i++) { const s = new THREE.Sprite(smM); s.scale.setScalar(rnd(0.6, 1.2)); s.userData.ph = Math.random() * 6; g.add(s); tat.push(s); }
  g.userData.update = (t) => {
    body.scale.x = 1 + Math.sin(t * 3) * 0.04; g.children.forEach(() => {});
    tat.forEach((s, i) => { const a = t * 0.8 + s.userData.ph; s.position.set(Math.cos(a) * 0.35, 0.3 + (i / tat.length) * 1.7, Math.sin(a) * 0.3); });
    eyes.forEach(e => e.scale.setScalar(0.15 + Math.random() * 0.04)); aura.material.opacity = 0.75 + Math.sin(t * 2.3) * 0.25;
  };
  g.userData.eyes = eyes;
  return g;
}

// hand-held lantern attached to camera
export function buildLantern(metalM) {
  const g = new THREE.Group();
  const mm = metalM || new THREE.MeshStandardMaterial({ color: 0x4a3a2a, metalness: 0.3, roughness: 0.6, emissive: 0x120a04 });
  const glassM = new THREE.MeshStandardMaterial({ color: 0xffc070, emissive: 0xff9a30, emissiveIntensity: 1.5, transparent: true, opacity: 0.55 });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.12, 10), glassM); g.add(glass);
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.06, 10), mm); top.position.y = 0.09; g.add(top);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.025, 10), mm); base.position.y = -0.07; g.add(base);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.005, 5, 12, Math.PI), mm); handle.position.y = 0.12; g.add(handle);
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.12, 0.006), mm); const a = i / 4 * Math.PI * 2; b.position.set(Math.cos(a) * 0.055, 0, Math.sin(a) * 0.055); g.add(b); }
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: 0xffd090, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  fl.scale.set(0.035, 0.07, 1); g.add(fl);
  g.scale.setScalar(0.75);
  g.traverse(o => { if (o.isMesh) o.renderOrder = 10; });
  g.userData = { glassM, fl };
  return g;
}

// ======================= v3: real models, maps, puzzles =======================
let _rows = null;
export async function shelfRows() {
  if (_rows) return _rows;
  const src = await loadModel('wooden_bookshelf_worn'); src.updateMatrixWorld(true);
  const rc = new THREE.Raycaster(); const ys = [];
  for (const ox of [-0.3, 0.2]) {
    rc.set(new THREE.Vector3(ox, 3, 0.02), new THREE.Vector3(0, -1, 0));
    for (const h of rc.intersectObject(src, true)) { if (h.face && h.face.normal.y > 0.5 && h.point.y < 1.9) ys.push(h.point.y); }
  }
  ys.sort((a, b) => a - b); const rows = [];
  for (const y of ys) if (!rows.length || y - rows[rows.length - 1] > 0.2) rows.push(y);
  _rows = (rows.length >= 2 ? rows : [0.12, 0.6, 1.05, 1.5]).map(y => y * 1.45).filter(y => y < 2.6);
  return _rows;
}
// treasure chest GLB with its lid on a real hinge; returns the pivot (rotate.x negative = open)
export async function chestModel(parent, s = 1) {
  const src = await loadModel('treasure_chest'); const ch = src.clone(true);
  ch.updateMatrixWorld(true);
  const lid = findNode(ch, 'lid'), lock = findNode(ch, 'lock');
  const front = lock ? new THREE.Box3().setFromObject(lock).getCenter(new THREE.Vector3()).z : 1;
  const wrap = new THREE.Group(); wrap.rotation.y = front < 0 ? Math.PI : 0; wrap.scale.setScalar(s); parent.add(wrap); wrap.add(ch);
  const pivot = new THREE.Group();
  if (lid) {
    const bb = new THREE.Box3().setFromObject(lid);
    const backZ = front < 0 ? bb.max.z : bb.min.z;
    pivot.position.set(0, bb.min.y + 0.02, backZ); ch.add(pivot); pivot.attach(lid);
    if (lock && lock.parent === ch) { /* hasp stays on body */ }
  }
  blob(parent, 0, 0, 1.3, 0.9);
  // the pivot rotates in chest space; for a front<0 chest the sign flips
  pivot.userData.sign = front < 0 ? -1 : 1;
  const proxy = { rotation: { set x(v) { pivot.rotation.x = v * pivot.userData.sign; }, get x() { return pivot.rotation.x * pivot.userData.sign; } } };
  return proxy;
}
async function realMapOnTable(map) {
  // real political map (DataMeet CC BY 4.0 + Natural Earth PD) replaces the procedural relief; region glows stay as answer feedback
  const tex = await loadPic('maps/india_political.webp');
  map.children.forEach(o => { if (o.isMesh || o.isLine || o.isLineSegments) o.visible = false; });
  const top = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.98), new THREE.MeshStandardMaterial({ map: tex, color: 0xb8b0a0, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.05 }));
  top.rotation.x = -Math.PI / 2; top.position.set(0, 0.012, 0); top.receiveShadow = true; map.add(top);
  (map.userData.regions || []).forEach(r => {
    const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: r.material.emissive, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false }));
    g.position.copy(r.userData.center); g.position.y = 0.06; g.scale.set(0.9, 0.9, 1); map.add(g); r.userData.glow = g;
    if (r.userData.label) r.userData.label.visible = false;
  });
}
function plaque(lines, accent = '#e8c070', w = 1.1) {
  const sp = labelSprite(lines, accent, w, { w: 640, h: 200, size: 64 }); return sp;
}
// cobwebs, cracks, dust, drips, motes in every room
function dressRoom(R, idx) {
  const G = R.group, W = ROOM_W, L = ROOM_L, H = ROOM_H;
  for (const [x, z, ry] of [[-W / 2 + 0.02, -L / 2 + 0.02, 0], [W / 2 - 0.02, -L / 2 + 0.02, -Math.PI / 2], [-W / 2 + 0.02, L / 2 - 0.02, Math.PI / 2], [W / 2 - 0.02, L / 2 - 0.02, Math.PI]])
    cobweb(G, x, H - 0.02, z, ry, 1.2 + Math.random() * 0.5);
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1; decal(G, crackTex(), side * (W / 2 - 0.012), 0.8 + Math.random() * 2.8, -L / 2 + 2 + Math.random() * (L - 4), 0, side * -Math.PI / 2, 1.2, 1.2, 0.75); }
  for (let i = 0; i < 3; i++) decal(G, dripTex(), (Math.random() - 0.5) * (W - 3), H - 1.2, -L / 2 + 0.012, 0, 0, 1.2, 2.4, 0.8);
  for (let i = 0; i < 5; i++) decal(G, dustTex(), (Math.random() - 0.5) * (W - 2), 0.01, (Math.random() - 0.5) * (L - 2), -Math.PI / 2, 0, 3, 3, 0.9);
  const motes = dustMotes(G, 0, 0.3, 0, W - 1, H - 0.8, L - 1, 160); motes.userData.fx = 1;
  R.updaters.push((dt, t) => motes.userData.update(t));
}
// puzzle chest (not question-locked): opens when its room puzzle is solved
async function bonusChest(R, x, z, ry, items) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; R.group.add(g);
  const pivot = await chestModel(g, 0.9);
  const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0x9fe8ff, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false }));
  gl.scale.set(1.2, 1.2, 1); gl.position.set(0, 0.7, 0); g.add(gl);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 32), new THREE.MeshBasicMaterial({ color: 0x40a0ff, transparent: true, opacity: 0.2, toneMapped: false, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.02, 0.95); g.add(ring);
  const rune = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTex('✦', 64, 64, { color: '#ffffff', size: 50 }), color: 0x60c0ff, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  rune.scale.set(0.2, 0.2, 1); rune.position.set(0, 0.95, 0.2); g.add(rune);
  g.updateMatrixWorld(true);
  const l = { i: 20, type: 'chest', bonus: true, group: g, state: 'sealed', anim: 0, pivot, openRotX: -1.9, glow: gl, ring, rune, items, anchor: new THREE.Vector3(0, 0, 0.95).applyMatrix4(g.matrixWorld), itemOrigin: new THREE.Vector3(0, 0.45, 0).applyMatrix4(g.matrixWorld) };
  R.colliders.push({ minX: x - 0.5, maxX: x + 0.5, minZ: z - 0.5, maxZ: z + 0.5 });
  R.bonus = l; return l;
}
function addInteract(R, o) { (R.interacts = R.interacts || []).push(o); return o; }

const EXTRAS = {
  async history(R, col, woodM, metalM, m) {
    const G = R.group, W = ROOM_W;
    // Panipat paintings (public domain, Wikimedia Commons)
    await framedPicture(G, 'maps/panipat1.webp', -W / 2 + 0.06, 2.35, -6.0, Math.PI / 2, 1.0, { label: plaque(['पानीपत का पहला युद्ध', '1526 · बाबर बनाम इब्राहिम लोदी']) });
    await framedPicture(G, 'maps/panipat2.webp', W / 2 - 0.06, 2.35, 5.4, -Math.PI / 2, 1.0, { label: plaque(['पानीपत का दूसरा युद्ध', '1556 · अकबर बनाम हेमू']) });
    await framedPicture(G, 'maps/panipat3.webp', -3.8, 2.4, ROOM_L / 2 - 0.06, Math.PI, 1.9, { label: plaque(['पानीपत का तीसरा युद्ध', '1761 · मराठा बनाम अहमद शाह अब्दाली'], '#e8c070', 1.4) });
    await framedPicture(G, 'maps/babur_guns.webp', W / 2 - 0.06, 2.35, -6.4, -Math.PI / 2, 1.3, { label: plaque(['पानीपत 1526: बाबर की तोपें', 'भारत में पहली बार तोपखाना']) });
    await framedPicture(G, 'maps/joppen1605.webp', -W / 2 + 0.06, 2.35, 6.8, Math.PI / 2, 1.0, { label: plaque(['भारत 1605 (अकबर काल)', 'जोपेन ऐतिहासिक एटलस 1907']) });
    // weapons: estoc swords, kite shields, maces, a cannon (Babur brought field guns to Panipat)
    for (const [sx, z] of [[1, 3.0], [-1, -3.0]]) {
      const g = new THREE.Group(); g.position.set(sx * (W / 2 - 0.1), 1.35, z); g.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; G.add(g);
      await place('kite_shield', g, 0, 0.9, 0.06, 0, 0.9);
      const s1 = await place('antique_estoc', g, -0.25, 0.75, 0.03, 0, 1); s1.rotation.z = 0.5; s1.rotation.x = Math.PI / 2; s1.rotation.order = 'YXZ';
      const s2 = await place('antique_estoc', g, 0.25, 0.75, 0.03, 0, 1); s2.rotation.z = -0.5; s2.rotation.x = Math.PI / 2; s2.rotation.order = 'YXZ';
    }
    await place('cannon_01', G, 3.0 * m, 0, -7.2, -0.5 * m, 1.0); col(3.0 * m - 1, 3.0 * m + 1, -8.3, -6.1); blob(G, 3.0 * m, -7.2, 2.0, 2.6);
    { const mc = await place('ornate_medieval_mace', G, -4.4 * m + 0.2, 0.38, 8.6, 0.4, 1.2); mc.rotation.z = Math.PI / 2; }
    await place('wooden_crate_01', G, -4.4 * m, 0, 8.6, 0.2, 1.4); blob(G, -4.4 * m, 8.6, 1.4, 0.8);
    await place('Barrel_01', G, -5.1 * m, 0, 7.6, 0, 1.2); blob(G, -5.1 * m, 7.6, 0.9, 0.9);
    await place('wooden_candlestick', G, -4.4 * m - 0.3, 0.35 * 1.4, 8.5, 0, 1.2);
    // PUZZLE: three braziers, light them with a torch in the order of the battles (1526 -> 1556 -> 1761)
    const years = [1761, 1526, 1556], xs = [-2.6, 0, 2.6];
    const braz = [];
    const bl = new THREE.PointLight(0xff7a20, 0, 8, 2); bl.position.set(0, 1.6, 6.6); G.add(bl); R.lights.push(bl);
    for (let k = 0; k < 3; k++) {
      const x = xs[k], z = 6.6;
      await place('stone_fire_pit', G, x, 0.19 * 0.6, z, k, 0.6); col(x - 0.45, x + 0.45, z - 0.45, z + 0.45);
      const lbl = plaque([String(years[k])], '#ffb050', 0.42); lbl.position.set(x, 0.95, z); G.add(lbl);
      const fl = this._flame(R, x, 0.45, z, 0.55, 0xff9a40); fl.visible = false;
      braz.push({ x, z, year: years[k], lit: false, fl });
    }
    const puzzle = { kind: 'braziers', solved: false, order: [], braz, light: bl };
    R.puzzle = puzzle;
    braz.forEach((b, k) => addInteract(R, {
      pos: new THREE.Vector3(b.x, 0.6, b.z + 0.9), look: new THREE.Vector3(b.x, 0.5, b.z),
      label: () => b.lit ? null : '🔥 अंगीठी जलाएँ (' + b.year + ')', puzzle, idx: k
    }));
    const hint = plaque(['अंगीठियाँ युद्धों के क्रम में जलाओ', 'मशाल हाथ में होनी चाहिए'], '#ffb050', 1.0); hint.position.set(0, 2.9, 6.6); G.add(hint);
    await bonusChest(R, 0, 8.3, Math.PI, ['coin', 'oil', 'coin']);
  },
  async geography(R, col, woodM, metalM, m) {
    const G = R.group, W = ROOM_W, L = ROOM_L;
    await framedPicture(G, 'maps/world.webp', 3.7, 2.3, L / 2 - 0.08, Math.PI, 2.3, { off: 0.08, glow: 0.2, label: plaque(['विश्व मानचित्र']) });
    await framedPicture(G, 'maps/haryana_districts.webp', W / 2 * m - 0.08 * m, 3.78, 4.6, m > 0 ? -Math.PI / 2 : Math.PI / 2, 1.45, { off: 0.08, glow: 0.2, label: plaque(['हरियाणा के ज़िले']) });
    await framedPicture(G, 'maps/india_political.webp', -W / 2 * m + 0.08 * m, 3.78, -3.2, m > 0 ? Math.PI / 2 : -Math.PI / 2, 1.45, { off: 0.08, glow: 0.2, label: plaque(['भारत का मानचित्र']) });
    { const mg = await place('magnifying_glass_01', G, 1.2, 1.03, 0.9, 0.6, 1.6, {}); mg.rotation.set(-Math.PI / 2, 0, 0.6); }
    await place('wooden_candlestick', G, -1.9, 1.01, 1.3, 0, 1.3);
    await place('WoodenChair_01', G, -4.3 * m, 0, -8.6, 0.3, 0.75); col(-4.3 * m - 0.35, -4.3 * m + 0.35, -9, -8.2);
    await place('wooden_table_02', G, 4.2 * m, 0, 8.4, Math.PI, 1.1); col(4.2 * m - 0.65, 4.2 * m + 0.65, 8.0, 8.8); blob(G, 4.2 * m, 8.4, 1.6, 1.1);
    // PUZZLE: find the brass compass hidden on the side table and place it on the north mark of the map table
    const comp = await place('seadogs_compass', G, 4.0 * m, 0.88, 8.4, 0, 2.2);
    const socket = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.12, 24), new THREE.MeshBasicMaterial({ color: 0x6fd0ff, transparent: true, opacity: 0.6, toneMapped: false }));
    socket.rotation.x = -Math.PI / 2; socket.position.set(0, 1.04, -1.25); G.add(socket);
    const lbl = plaque(['उत्तर दिशा', 'यहाँ कम्पास रखो'], '#6fd0ff', 0.8); lbl.position.set(0, 1.45, -1.3); G.add(lbl);
    const puzzle = { kind: 'compass', solved: false, comp, socket, has: false };
    R.puzzle = puzzle;
    addInteract(R, { pos: new THREE.Vector3(4.2 * m, 0.9, 7.4), look: new THREE.Vector3(4.0 * m, 0.9, 8.4), label: () => puzzle.has || puzzle.solved ? null : '🧭 कम्पास उठाएँ', puzzle, idx: 0 });
    addInteract(R, { pos: new THREE.Vector3(0, 1.0, -2.0), look: new THREE.Vector3(0, 1.0, -1.25), label: () => puzzle.solved ? null : (puzzle.has ? '🧭 कम्पास उत्तर में रखें' : null), puzzle, idx: 1 });
    await bonusChest(R, -4.4 * m, 7.8, m > 0 ? Math.PI / 2 : -Math.PI / 2, ['coin', 'torch', 'oil']);
  },
  async haryana(R, col, woodM, metalM, m) {
    const G = R.group;
    await place('spinning_wheel_01', G, -4.2 * m, 0, -4.8, Math.PI / 2 * m, 1.2); col(-4.2 * m - 0.4, -4.2 * m + 0.4, -5.4, -4.2); blob(G, -4.2 * m, -4.8, 1.1, 1.3);
    await place('brass_pot_01', G, 3.8 * m - 0.5, 0.35, -2.2, 0, 1.0);
    await place('brass_vase_01', G, -5.2 * m, 0, 2.6, 0, 1.2); await place('brass_vase_01', G, -5.2 * m, 0, 8.0, 1, 1.0);
    await place('carved_wooden_elephant', G, 3.8 * m + 0.6, 0.35, -2.8, -0.4, 3);
    for (const [x, z] of [[-2.5, -5], [2.5, 6], [-3, 7.5]]) await place('brass_diya_lantern', G, x, ROOM_H - 1.55, z, 0, 2.2, { noShadow: true });
    await framedPicture(G, 'maps/haryana_districts.webp', -ROOM_W / 2 * m + 0.08 * m, 3.7, -5.6, m > 0 ? Math.PI / 2 : -Math.PI / 2, 1.5, { off: 0.08, glow: 0.25, label: plaque(['हरियाणा: उत्तर से दक्षिण']) });
    // PUZZLE: arrange four district stones north -> south
    const names = ['रोहतक', 'पंचकूला', 'महेंद्रगढ़', 'करनाल'], answer = ['पंचकूला', 'करनाल', 'रोहतक', 'महेंद्रगढ़'];
    const stoneM = await pbr('castle_brick_07', { tint: 0xb8a890 });
    const plinths = [];
    for (let k = 0; k < 4; k++) {
      const x = -2.4 + k * 1.6, z = -6.6;
      const st = mesh(box(0.6, 0.9, 0.4, 0.6), stoneM, x, 0.45, z, G); col(x - 0.35, x + 0.35, z - 0.25, z + 0.25);
      const lblM = new THREE.MeshBasicMaterial({ map: textTex(names[k], 256, 110, { color: '#ffd890', size: 52 }), transparent: true, toneMapped: false });
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.24), lblM); lb.position.set(0, 0.25, 0.205); st.add(lb);
      const dir = plaque([['उत्तर ↑', '', '', 'दक्षिण ↓'][k] || ''], '#ffd890', 0.5); if (k === 0 || k === 3) { dir.position.set(x, 1.25, z); G.add(dir); }
      plinths.push({ st, lb, name: names[k] });
    }
    const puzzle = { kind: 'stones', solved: false, plinths, names: names.slice(), answer, options: answer.slice() };
    R.puzzle = puzzle;
    plinths.forEach((p, k) => addInteract(R, { pos: new THREE.Vector3(-2.4 + k * 1.6, 0.9, -5.7), look: new THREE.Vector3(-2.4 + k * 1.6, 0.6, -6.6), label: () => puzzle.solved ? null : '🪨 पत्थर बदलें', puzzle, idx: k }));
    const hint = plaque(['ज़िलों को उत्तर से दक्षिण क्रम में लगाओ', '(दीवार का नक्शा देखो)'], '#ffd890', 1.1); hint.position.set(0, 2.2, -6.6); G.add(hint);
    await bonusChest(R, 4.4 * m, 7.6, m > 0 ? -Math.PI / 2 : Math.PI / 2, ['coin', 'candle', 'coin']);
  },
  async science(R, col, woodM, metalM, m) {
    const G = R.group;
    await place('chemistry_set', G, -3.2 * m, 0.99, 6.5, 0, 1.1);
    await place('vintage_microscope', G, 3.0 * m + 0.6, 0.99, -0.5, -0.5, 1.4);
    await place('bunsen_burner', G, -3.0 * m - 0.5, 0.99, -3.5, 0, 1.5);
    await place('bunsen_burner', G, 3.0 * m - 0.7, 0.99, -0.4, 0, 1.5);
    await place('standing_chalkboard_01', G, 4.4 * m, 0, 7.4, -Math.PI / 2 * m, 1.3); col(4.4 * m - 0.4, 4.4 * m + 0.4, 6.9, 7.9);
    await place('SchoolDesk_01', G, -1.0, 0, 2.6, Math.PI, 1.1); await place('SchoolDesk_01', G, 1.0, 0, 2.6, Math.PI, 1.1); col(-1.5, 1.5, 2.3, 2.9);
    await place('Lantern_01', G, -3.2 * m + 0.9, 0.99, 6.6, 0, 1.6);
  },
  async polity(R, col, woodM, metalM, m) {
    const G = R.group;
    await place('WoodenChair_01', G, 0, 0.4, -8.35, 0, 1.0);
    await place('mantel_clock_01', G, -1.5, 1.6, -7.15, 0, 1.6);
    await place('marble_bust_01', G, 4.6, 0, -9.2, -0.4, 2.2); await place('marble_bust_01', G, -4.6, 0, -9.2, 0.4, 2.2);
    for (const x of [-1.5, 1.5]) await place('wooden_candlestick', G, x, 1.6, -7.1, 0, 1.2);
  },
  async boss(R, col, woodM, metalM, m) {
    const G = R.group;
    await place('gothic_statue', G, 0, 0, -8.3, 0, 1.3); col(-1, 1, -9.6, -7.2); blob(G, 0, -8.3, 2.4, 2.4);
    for (const [x, z] of [[-4.6, 8], [4.6, 8], [-4.8, -9]]) { await place('wine_barrel_01', G, x, 0, z, Math.random() * 3, 1.1); col(x - 0.45, x + 0.45, z - 0.45, z + 0.45); blob(G, x, z, 1.1, 1.1); }
    for (const [x, z] of [[-2.2, -4.5], [2.2, -4.5]]) { await place('stone_fire_pit', G, x, 0.12, z, 0, 0.6); this._flame(R, x, 0.5, z, 0.6, 0xff5020); }
  }
};
