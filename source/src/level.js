// v3: one connected level — a central hall (hub) with corridors to all six rooms.
import * as THREE from 'three';
import { shelfRows, pbr, box, textTex, glowTex, flameTex, smokeTex, ROOMS, ROOM_W, ROOM_L, COR_L, COR_W } from './world.js';
import { place, instanced, findNode, loadModel, blob, decal, cobweb, crackTex, dustTex, dustMotes, lightShaft, framedPicture } from './models.js';
import { labelSprite, wallLabel } from './items.js';

export const HALL = { x0: -24, x1: 24, z0: -4, z1: 4, h: 5.2 };
// room idx -> where its corridor meets the hall. N rooms extend to -z, S rooms (rotated 180°) to +z.
export const PLACES = [{ x: -15, s: -1 }, { x: 0, s: -1 }, { x: 15, s: -1 }, { x: -15, s: 1 }, { x: 0, s: 1 }, { x: 15, s: 1 }];
const CORR_END = ROOM_L / 2 + COR_L; // local z of the corridor mouth (18)

export function roomTransform(idx) {
  const p = PLACES[idx];
  const m = new THREE.Matrix4();
  if (p.s < 0) m.makeTranslation(p.x, 0, HALL.z0 - CORR_END);
  else m.makeRotationY(Math.PI).setPosition(p.x, 0, HALL.z1 + CORR_END);
  return m;
}
function mesh(geo, mat, x, y, z, parent, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }
function plane(w, h, tile) { const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * h / tile); return g; }

// move a freshly built room into the level and convert its gameplay data to world space
export function placeRoom(R, idx) {
  const M = roomTransform(idx); R.matrix = M;
  R.group.position.setFromMatrixPosition(M); R.group.rotation.y = PLACES[idx].s < 0 ? 0 : Math.PI; R.group.updateMatrixWorld(true);
  const tw = (v) => v.clone().applyMatrix4(M);
  R.wcol = R.colliders.map(c => {
    const a = tw(new THREE.Vector3(c.minX, 0, c.minZ)), b = tw(new THREE.Vector3(c.maxX, 0, c.maxZ));
    const w = { minX: Math.min(a.x, b.x), maxX: Math.max(a.x, b.x), minZ: Math.min(a.z, b.z), maxZ: Math.max(a.z, b.z), src: c };
    Object.defineProperty(w, 'disabled', { get: () => !!c.disabled }); return w;
  });
  const all = R.locks.filter(Boolean).concat(R.bonus ? [R.bonus] : []);
  for (const l of all) { l.wpos = new THREE.Vector3(); l.group.getWorldPosition(l.wpos); l.wanchor = tw(l.anchor); }
  (R.interacts || []).forEach(o => { o.wpos = tw(o.pos); o.wlook = tw(o.look); });
  if (R.altar) { R.altar.wpos = tw(R.altar.pos); }
  R.wspawn = tw(new THREE.Vector3(0, 1.6, ROOM_L / 2 + COR_L - 1.5)); // just inside the corridor
  R.wentry = tw(new THREE.Vector3(0, 1.6, ROOM_L / 2 - 1));
  if (R.passageEnd) R.wpassage = tw(R.passageEnd);
  const a = tw(new THREE.Vector3(-ROOM_W / 2, 0, -ROOM_L / 2 - 6)), b = tw(new THREE.Vector3(ROOM_W / 2, 0, CORR_END));
  R.bounds = { minX: Math.min(a.x, b.x), maxX: Math.max(a.x, b.x), minZ: Math.min(a.z, b.z), maxZ: Math.max(a.z, b.z) };
  const c0 = tw(new THREE.Vector3(-ROOM_W / 2 + 0.6, 0, -ROOM_L / 2 + 0.6)), c1 = tw(new THREE.Vector3(ROOM_W / 2 - 0.6, 0, ROOM_L / 2 - 0.4));
  R.inner = { minX: Math.min(c0.x, c1.x), maxX: Math.max(c0.x, c1.x), minZ: Math.min(c0.z, c1.z), maxZ: Math.max(c0.z, c1.z) };
}
export function toWorld(R, v) { return v.clone().applyMatrix4(R.matrix); }

// every zone gets the same number of point lights so shaders never recompile when rooms switch
export function padLights(R, n) {
  let have = 0; R.group.traverse(o => { if (o.isPointLight) have++; });
  for (; have < n; have++) { const l = new THREE.PointLight(0x000000, 0, 1, 2); l.position.set(0, -5, 0); R.group.add(l); }
  return have;
}

// ---------------- lore: श्राप के पन्ने ----------------
export const PAGES = [
  { t: 'पन्ना 1 — रात 3:15', b: 'मेरा नाम हरिदत्त है, इस पुस्तकालय का पुराना पुस्तकालयाध्यक्ष। 1998 की उस रात मैं HSSC की तैयारी कर रहे बच्चों के लिए किताबें सँभाल रहा था। घड़ी 3:15 पर रुक गई… और तब से रुकी है।' },
  { t: 'पन्ना 2 — छाया', b: 'एक छाया किताबों के बीच घूमती है। रोशनी से डरती है। जब उसके कदमों की आहट पास आए, तो दीवार के आलों में छिप जाना या मशाल जला लेना।' },
  { t: 'पन्ना 3 — इतिहास', b: 'पानीपत की तीन लड़ाइयों की तस्वीरें मैंने ख़ुद टाँगी थीं। जिसने इतिहास भुलाया, वह इसी अंधेरे में खो गया। अंगीठियाँ सही क्रम माँगती हैं।' },
  { t: 'पन्ना 4 — भूगोल', b: 'नक्शे झूठ नहीं बोलते। उत्तर की दिशा पहचानो — मेज़ पर कम्पास रखते ही कुछ खुलेगा।' },
  { t: 'पन्ना 5 — हरियाणा', b: 'पंचकूला से महेंद्रगढ़ तक… हर ज़िले का पत्थर अपनी जगह जानता है। हवेली की दीवारें सुनती हैं।' },
  { t: 'पन्ना 6 — विज्ञान', b: 'उस रात प्रयोगशाला में एक फ्लास्क टूटा और हरी रोशनी फैल गई। छाया ने वहीं जन्म लिया — अधूरे ज्ञान से।' },
  { t: 'पन्ना 7 — संविधान', b: 'न्यायालय की खाली कुर्सियाँ गवाह हैं: ज्ञान ही न्याय है। पाँच मुहरें मिलते ही तहखाने का लोहे का फाटक खुलेगा।' },
  { t: 'पन्ना 8 — अंतिम', b: 'वेदी पर दस प्रश्न… अगर कोई सब पार कर ले, तो घड़ी फिर चलेगी, भोर होगी, और मैं आज़ाद हो जाऊँगा। धन्यवाद, विद्यार्थी।' }
];
function pageMesh() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 160; const g = c.getContext('2d');
  g.fillStyle = '#d9c49a'; g.fillRect(0, 0, 128, 160); g.strokeStyle = '#6a4a2a'; g.lineWidth = 3; g.strokeRect(4, 4, 120, 152);
  g.fillStyle = '#5a3a1a'; for (let i = 0; i < 9; i++) g.fillRect(14, 22 + i * 14, 70 + Math.random() * 30, 3);
  g.fillStyle = '#8a1a10'; g.beginPath(); g.arc(98, 132, 12, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.35), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, toneMapped: false }));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffd080, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.6, toneMapped: false }));
  glow.scale.setScalar(0.9); const g2 = new THREE.Group(); g2.add(m, glow); return g2;
}
export function makePage(id, parent, x, y, z) {
  const o = pageMesh(); o.position.set(x, y, z); parent.add(o);
  return { id, obj: o, base: y, wpos: new THREE.Vector3() };
}

// ---------------- the hub ----------------
export async function buildHub(quality) {
  const H = { group: new THREE.Group(), colliders: [], lights: [], flickers: [], updaters: [], doors: [], hides: [], pages: [], def: { fog: 0x050403 } };
  const G = H.group, { x0, x1, z0, z1, h } = HALL;
  const [floorM, wallM, woodM, metalM, plankM] = await Promise.all([pbr('stone_tiles', { tint: 0xa09080 }), pbr('castle_brick_07', { tint: 0x9a8a7a }), pbr('dark_wooden_planks'), pbr('rusty_metal_02', { metal: true }), pbr('old_wood_floor')]);
  const col = (a, b, c, d) => { const o = { minX: Math.min(a, b), maxX: Math.max(a, b), minZ: Math.min(c, d), maxZ: Math.max(c, d) }; H.colliders.push(o); return o; };
  const W = x1 - x0, D = z1 - z0;
  const fl = mesh(plane(W, D, 2.5), floorM, 0, 0, 0, G, false); fl.rotation.x = -Math.PI / 2;
  const ceM = new THREE.MeshStandardMaterial({ color: 0x15100c, roughness: 1, map: woodM.map });
  const ce = mesh(plane(W, D, 3), ceM, 0, h, 0, G, false); ce.rotation.x = Math.PI / 2;
  for (let x = x0 + 2; x < x1; x += 3) mesh(box(0.35, 0.35, D, 2), woodM, x, h - 0.18, 0, G, false);
  // long walls with openings at the corridor mouths and hiding alcoves
  const hw = COR_W / 2, alcoves = [-7.5, 7.5];
  for (const side of [-1, 1]) {
    const wz = side < 0 ? z0 : z1;
    const gaps = []; [-15, 0, 15].forEach(x => gaps.push([x - hw, x + hw, 3.2])); alcoves.forEach(x => gaps.push([x - 0.9, x + 0.9, 2.6]));
    gaps.sort((a, b) => a[0] - b[0]);
    let cx = x0;
    const seg = (a, b) => { if (b - a < 0.01) return; mesh(box(b - a, h, 0.3, 2.5), wallM, (a + b) / 2, h / 2, wz + side * 0.15, G, false); col(a, b, wz, wz + side * 0.6); };
    for (const [a, b, gh] of gaps) { seg(cx, a); mesh(box(b - a, h - gh, 0.3, 2.5), wallM, (a + b) / 2, gh + (h - gh) / 2, wz + side * 0.15, G, false); cx = b; }
    seg(cx, x1);
    // alcoves (dark niches you can hide in)
    for (const ax of alcoves) {
      const nz = wz + side * 0.65;
      mesh(box(1.8, 2.6, 0.1, 1.5), wallM, ax, 1.3, wz + side * 1.35, G, false);
      for (const sx of [-1, 1]) mesh(box(0.1, 2.6, 1.3, 1.5), wallM, ax + sx * 0.95, 1.3, nz, G, false);
      const nf = mesh(new THREE.PlaneGeometry(1.8, 1.3), floorM, ax, 0.002, nz, G, false); nf.rotation.x = -Math.PI / 2;
      col(ax - 1.1, ax - 0.9, wz, wz + side * 1.4); col(ax + 0.9, ax + 1.1, wz, wz + side * 1.4); col(ax - 1, ax + 1, wz + side * 1.3, wz + side * 1.6);
      // tattered curtain
      const cm = new THREE.MeshStandardMaterial({ color: 0x3a0c0c, roughness: 0.95, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
      for (const sx of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(0.5, 2.5, 1, 6), cm, ax + sx * 0.7, 1.3, wz + side * 0.05, G, false); c.rotation.y = side < 0 ? 0 : Math.PI; }
      H.hides.push({ minX: ax - 0.9, maxX: ax + 0.9, minZ: Math.min(wz + side * 0.25, wz + side * 1.3), maxZ: Math.max(wz + side * 0.25, wz + side * 1.3) });
      const hl = wallLabel(['छिपने की जगह'], '#b0a0ff', 0.7, { w: 512, h: 120, size: 58, ry: side < 0 ? 0 : Math.PI }); hl.position.set(ax, 2.85, wz - side * 0.03); hl.material.opacity = 0.6; G.add(hl);
    }
  }
  // end walls
  for (const ex of [x0, x1]) { mesh(box(0.3, h, D, 2.5), wallM, ex + Math.sign(ex) * 0.15, h / 2, 0, G, false); col(ex, ex + Math.sign(ex), z0, z1); }
  // high window on the east wall: moonlight shaft + dust
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.8), new THREE.MeshBasicMaterial({ color: 0x8ab0ff, toneMapped: false, transparent: true, opacity: 0.85 }));
  win.position.set(x1 - 0.02, 3.6, 0); win.rotation.y = -Math.PI / 2; G.add(win);
  for (let k = -1; k <= 1; k++) mesh(box(0.06, 1.9, 0.06, 1), metalM, x1 - 0.05, 3.6, k * 0.45, G, false);
  const shaft = lightShaft(G, x1 - 0.1, 4.2, 0, 7, 0.6, 1.8, 0x7a9cff, 0, -1.0, 0.07);
  const motes = dustMotes(G, x1 - 4, 0.4, 0, 6, 3.6, 3, 140, 0xbcd0ff); motes.userData.fx = 1;
  H.updaters.push((dt, t) => { motes.userData.update(t); shaft.material.opacity = 0.06 + 0.015 * Math.sin(t * 0.7); });
  // lights: 3 hanging lanterns (one casts shadows) + hemisphere
  const addL = (x, z, color, inten, dist, shadow) => {
    const L = new THREE.PointLight(color, inten, dist, 2); L.position.set(x, 3.3, z);
    if (shadow && quality === 'high') { L.castShadow = true; L.shadow.mapSize.set(quality === 'high' ? 512 : 256, quality === 'high' ? 512 : 256); L.shadow.bias = -0.004; L.shadow.radius = 3; L.shadow.camera.near = 0.2; L.shadow.camera.far = dist; }
    G.add(L); H.lights.push(L); H.flickers.push({ light: L, base: inten, seed: Math.random() * 100 }); return L;
  };
  addL(-12, 0, 0xffa050, 26, 13, false); addL(0, 0, 0xffb060, 34, 15, true); addL(12, 0, 0xff9a40, 26, 13, false);
  for (const x of [-12, 0, 12]) {
    mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.5, 4), metalM, x, h - 0.75, 0, G, false);
    await place('Lantern_01', G, x, 3.25, 0, 0, 2.4, { noShadow: true });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.scale.set(0.12, 0.24, 1); sp.position.set(x, 3.55, 0); G.add(sp);
  }
  G.add(new THREE.HemisphereLight(0x4a4660, 0x1a120a, 1.1));
  // furniture: bookshelves between doors, reading tables, a grandfather clock frozen at 3:15
  const shelves = [];
  for (const side of [-1, 1]) for (const x of [-21.5, -11.2, -3.8, 3.8, 11.2, 21.5]) { const zz = (side < 0 ? z0 : z1) - side * 0.42; shelves.push([x, 0, zz, side < 0 ? 0 : Math.PI, 1.45]); col(x - 1.0, x + 1.0, zz - 0.42, zz + 0.42); blob(G, x, zz, 1.7, 0.9); }
  for (const x of [-18.5, 18.5]) for (const side of [-1, 1]) { { const zz = (side < 0 ? z0 : z1) - side * 0.42; shelves.push([x, 0, zz, side < 0 ? 0 : Math.PI, 1.45]); col(x - 1.0, x + 1.0, zz - 0.42, zz + 0.42); } }
  await instanced('wooden_bookshelf_worn', G, shelves);
  { const rows = await shelfRows(), bk = [];
    for (const [x, , z, ry] of shelves) { const nx = Math.sin(ry), nz = Math.cos(ry), ax = Math.cos(ry), az = -Math.sin(ry);
      for (const y of rows) for (const off of [-0.85, -0.28, 0.29]) if (Math.random() > 0.2) bk.push([x + ax * off + nx * 0.05, y, z + az * off + nz * 0.05, ry + (Math.random() < 0.5 ? Math.PI : 0), 1, 0, Math.random() < 0.08 ? 0.25 : 0]); }
    await instanced('book_encyclopedia_set_01', G, bk, false); }
  for (const [x, z] of [[-9.5, 0.6], [7.0, -0.6], [19.5, 0.4]]) {
    await place('round_wooden_table_01', G, x, 0, z, Math.random(), 1.0); col(x - 0.7, x + 0.7, z - 0.7, z + 0.7); blob(G, x, z, 1.9, 1.9);
    await place('wooden_candlestick', G, x + 0.2, 1.01, z - 0.1, 0, 1.3);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sp.scale.set(0.07, 0.14, 1); sp.position.set(x + 0.2, 1.32, z - 0.1); G.add(sp);
    await place('book_encyclopedia_set_01', G, x - 0.4, 1.01, z + 0.1, 0.4, 1, { noShadow: true });
    await place('WoodenChair_01', G, x + 1.05, 0, z + 0.3, -Math.PI / 2 + 0.4, 0.55);
  }
  const clock = await place('vintage_grandfather_clock_01', G, x0 + 0.5, 0, -2.3, Math.PI / 2, 1.15); col(x0, x0 + 0.9, -2.8, -1.8); blob(G, x0 + 0.5, -2.3, 0.9, 1.0);
  const hh = findNode(clock, 'hourhand'), mh = findNode(clock, 'minutehand');
  if (hh) hh.rotation.z = -(3.25 / 12) * Math.PI * 2; if (mh) mh.rotation.z = -(15 / 60) * Math.PI * 2;
  H.clock = { hh, mh };
  await place('marble_bust_01', G, x0 + 0.5, 0, 2.6, Math.PI / 2, 2.0); col(x0, x0 + 0.8, 2.2, 3.0);
  for (const [x, z] of [[22.6, -3.1], [22.8, 3.0]]) { await place('Barrel_01', G, x, 0, z, Math.random() * 3, 1.2); col(x - 0.4, x + 0.4, z - 0.4, z + 0.4); blob(G, x, z, 0.9, 0.9); }
  await place('wooden_crate_01', G, 21.6, 0, 3.2, 0.3, 1.3);
  // decals & cobwebs
  for (const [x, z, ry] of [[x0 + 0.02, z0 + 0.02, 0], [x1 - 0.02, z0 + 0.02, -Math.PI / 2], [x0 + 0.02, z1 - 0.02, Math.PI / 2], [x1 - 0.02, z1 - 0.02, Math.PI]]) cobweb(G, x, h - 0.02, z, ry, 1.6);
  for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1; decal(G, crackTex(), -20 + i * 5.5, 0.8 + Math.random() * 3, (side < 0 ? z0 : z1) - side * 0.012, 0, side < 0 ? 0 : Math.PI, 1.4, 1.4, 0.7); }
  for (let i = 0; i < 7; i++) decal(G, dustTex(), -21 + i * 7, 0.01, (Math.random() - 0.5) * 4, -Math.PI / 2, 0, 3.5, 3.5, 0.9);
  // low fog
  const fogM = new THREE.SpriteMaterial({ map: smokeTex(), color: 0x6a6070, transparent: true, opacity: 0.16, depthWrite: false });
  const fogs = []; for (let i = 0; i < (quality === 'high' ? 16 : 8); i++) { const s = new THREE.Sprite(fogM); s.scale.set(quality === 'high' ? 4 : 6.5, 2, 1); s.position.set(-22 + i * (quality === 'high' ? 3 : 6), 0.4, (Math.random() - 0.5) * 5); s.userData.ph = Math.random() * 6; s.userData.fx = 1; G.add(s); fogs.push(s); }
  H.updaters.push((dt, t) => fogs.forEach(s => { s.position.x += Math.sin(t * 0.15 + s.userData.ph) * dt * 0.1; s.material.rotation = t * 0.03; }));
  // hub doors (auto-swinging wooden double doors) + the iron gate to the cellar
  for (let i = 0; i < 6; i++) H.doors.push(await makeDoor(H, i, woodM, metalM, col));
  // title sign
  const title = wallLabel(['अंधेरी लाइब्रेरी', 'मुख्य हॉल'], '#ffcf80', 2.2, { w: 900, h: 240, size: 80, ry: Math.PI / 2 }); title.position.set(x0 + 0.03, 3.6, 0); G.add(title);
  // lore pages lying in the hall
  H.pages.push(makePage(0, G, -20.2, 1.03, 0.25)); // near spawn, on nothing -> lift onto a lectern
  mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.95, 8), woodM, -20.2, 0.47, 0.25, G); col(-20.45, -19.95, 0.0, 0.5);
  H.pages.push(makePage(1, G, 7.5, 0.25, -4.75)); // inside a north alcove
  H.spawn = new THREE.Vector3(-21.6, 1.6, 0); H.spawnYaw = -Math.PI / 2;
  G.updateMatrixWorld(true);
  H.pages.forEach(p => p.obj.getWorldPosition(p.wpos));
  return H;
}

async function makeDoor(H, idx, woodM, metalM, col) {
  const G = H.group, p = PLACES[idx], wz = p.s < 0 ? HALL.z0 : HALL.z1, R = ROOMS[idx];
  const d = { idx, open: 0, want: 0, panels: [], col: null, x: p.x, z: wz, boss: idx === 5 };
  d.col = col(p.x - COR_W / 2, p.x + COR_W / 2, wz - 0.12, wz + 0.12);
  if (idx === 5) {
    const gate = await place('large_iron_gate', G, p.x, 0, wz, p.s < 0 ? 0 : Math.PI, 1.0);
    gate.updateMatrixWorld(true);
    for (const nm of ['left_door', 'right_door']) {
      const n = findNode(gate, nm); if (!n) continue;
      const bb = new THREE.Box3().setFromObject(n); const hinge = nm === 'left_door' ? bb.min.x : bb.max.x;
      const pv = new THREE.Group(); G.add(pv); pv.position.set(hinge, 0, wz); pv.updateMatrixWorld(true); pv.attach(n);
      d.panels.push({ pivot: pv, s: (nm === 'left_door' ? 1 : -1) * (p.s < 0 ? -1 : 1) });
    }
    d.bolt = findNode(gate, 'bolt');
    // five seals above the gate, one per finished room
    d.seals = [];
    for (let k = 0; k < 5; k++) {
      const s = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), new THREE.MeshBasicMaterial({ color: 0x401010, toneMapped: false }));
      s.position.set(p.x - 1.1 + k * 0.55, 3.55, wz - p.s * 0.17); s.rotation.y = p.s < 0 ? 0 : Math.PI; G.add(s); d.seals.push(s);
    }
  } else {
    for (const sx of [-1, 1]) {
      const pv = new THREE.Group(); pv.position.set(p.x + sx * COR_W / 2, 0, wz - p.s * 0.02); G.add(pv);
      const pn = mesh(box(COR_W / 2 - 0.02, 3.15, 0.1, 1.2), woodM, -sx * (COR_W / 4), 1.58, 0, pv);
      for (const yy of [0.6, 2.5]) mesh(box(COR_W / 2 - 0.05, 0.1, 0.12, 1), metalM, -sx * (COR_W / 4), yy, 0, pv, false);
      mesh(new THREE.TorusGeometry(0.07, 0.016, 6, 14), metalM, -sx * (COR_W / 2 - 0.2), 1.25, -p.s * 0.08, pv, false);
      void pn; d.panels.push({ pivot: pv, s: sx * p.s });
    }
  }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.72), new THREE.MeshBasicMaterial({ map: textTex([R.name, R.sub], 1024, 300, { bg: '#1a120b', border: '#6b4a22', color: '#f0d9a0', glow: R.accent, size: 92 }), toneMapped: false }));
  sign.position.set(p.x, 3.75, wz - p.s * 0.18); sign.rotation.y = p.s < 0 ? 0 : Math.PI; sign.material.color.setScalar(0.8); G.add(sign);
  const tick = wallLabel(['✓ पूरा'], '#60ff80', 0.8, { w: 400, h: 120, size: 70, ry: p.s < 0 ? 0 : Math.PI }); tick.position.set(p.x + 1.7, 3.75, wz - p.s * 0.03); tick.visible = false; G.add(tick); d.tick = tick;
  return d;
}
