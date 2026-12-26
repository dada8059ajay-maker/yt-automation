// CC0 Poly Haven GLB models (meshopt + webp, see credits.json). Loaded lazily per room.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const gl = new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();
export let LOW = false; export function setLowModels(v) { LOW = v; }

export function loadModel(name) {
  if (!cache.has(name)) cache.set(name, new Promise((res) => {
    gl.load('models/' + name + '.glb', g => {
      g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; const m = o.material; if (m) { m.userData.shared = true; if (m.transmission) { m.transmission = 0; m.transparent = true; m.opacity = 0.3; m.depthWrite = false; } } } });
      res(g.scene);
    }, undefined, () => { console.info('model missing', name); res(new THREE.Group()); });
  }));
  return cache.get(name);
}
export function preloadModels(names) { return Promise.all(names.map(loadModel)); }

// clone of a model (shares geometry & materials)
export async function place(name, parent, x, y, z, ry = 0, s = 1, opts = {}) {
  const src = await loadModel(name);
  const o = src.clone(true); o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s);
  if (opts.noShadow) o.traverse(m => { if (m.isMesh) m.castShadow = false; });
  parent.add(o); return o;
}
export function findNode(root, part) { let f = null; root.traverse(o => { if (!f && o.name && o.name.toLowerCase().includes(part)) f = o; }); return f; }

// merged per-material geometry of a model (for instancing many copies in one draw call per material)
const mergedCache = new Map();
async function merged(name) {
  if (mergedCache.has(name)) return mergedCache.get(name);
  const src = await loadModel(name); src.updateMatrixWorld(true);
  const byMat = new Map();
  src.traverse(o => {
    if (!o.isMesh) return; const g = o.geometry.clone();
    for (const k of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(k)) { g.deleteAttribute(k); continue; }
      const at = g.attributes[k], n = at.count, sz = at.itemSize, f = new Float32Array(n * sz);
      for (let i = 0; i < n; i++) for (let c = 0; c < sz; c++) f[i * sz + c] = at.getComponent ? at.getComponent(i, c) : [at.getX(i), at.getY(i), at.getZ(i)][c];
      g.setAttribute(k, new THREE.BufferAttribute(f, sz));
    }
    g.applyMatrix4(o.matrixWorld);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (g.index) { /* ok */ } else g.setIndex([...Array(g.attributes.position.count).keys()]);
    const arr = byMat.get(o.material) || []; arr.push(g); byMat.set(o.material, arr);
  });
  const parts = []; for (const [mat, gs] of byMat) { const g = gs.length > 1 ? mergeGeometries(gs, false) : gs[0]; if (g) parts.push({ mat, geo: g }); }
  mergedCache.set(name, parts); return parts;
}
// list: [[x,y,z,ry,s], ...]
export async function instanced(name, parent, list, shadow = true) {
  if (!list.length) return [];
  const parts = await merged(name); const out = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
  for (const { mat, geo } of parts) {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((l, i) => { e.set(l[5] || 0, l[3] || 0, l[6] || 0); q.setFromEuler(e); p.set(l[0], l[1], l[2]); s.setScalar(l[4] || 1); m4.compose(p, q, s); im.setMatrixAt(i, m4); });
    im.castShadow = shadow && !LOW; im.receiveShadow = true; im.computeBoundingSphere(); parent.add(im); out.push(im);
  }
  return out;
}

// ---------- cheap realism helpers ----------
let blobTex = null;
function getBlob() {
  if (blobTex) return blobTex; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); blobTex = new THREE.CanvasTexture(c); blobTex.userData.shared = true; return blobTex;
}
const blobMat = () => { const m = new THREE.MeshBasicMaterial({ map: getBlob(), transparent: true, depthWrite: false, opacity: 0.8 }); m.userData.shared = true; return m; };
let _bm = null;
// contact shadow / ambient occlusion blob under a prop
export function blob(parent, x, z, w, d, y = 0.012) {
  _bm = _bm || blobMat(); const b = new THREE.Mesh(new THREE.PlaneGeometry(w, d), _bm); b.rotation.x = -Math.PI / 2; b.position.set(x, y, z); b.renderOrder = 1; parent.add(b); return b;
}
function ctex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData.shared = true; return t; }
let webT = null, crackT = null, dustT = null, drip = null;
export function cobwebTex() {
  return webT || (webT = ctex(256, 256, (g, w, h) => {
    g.strokeStyle = 'rgba(225,225,215,0.55)'; g.lineWidth = 1.2;
    const rays = 9; for (let i = 0; i <= rays; i++) { const a = i / rays * Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * w * 1.05, Math.sin(a) * h * 1.05); g.stroke(); }
    for (let r = 18; r < w; r += 16 + Math.random() * 10) { g.beginPath(); for (let i = 0; i <= rays; i++) { const a = i / rays * Math.PI / 2, rr = r * (0.9 + Math.random() * 0.15); const x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i) g.quadraticCurveTo(Math.cos(a - 0.08) * rr * 0.93, Math.sin(a - 0.08) * rr * 0.93, x, y); else g.moveTo(x, y); } g.stroke(); }
  }));
}
export function crackTex() {
  return crackT || (crackT = ctex(256, 256, (g, w, h) => {
    g.strokeStyle = 'rgba(15,10,6,0.85)'; g.lineCap = 'round';
    const br = (x, y, a, len, wd) => { if (len < 6 || wd < 0.4) return; const nx = x + Math.cos(a) * len, ny = y + Math.sin(a) * len; g.lineWidth = wd; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); br(nx, ny, a + (Math.random() - 0.5) * 0.9, len * 0.8, wd * 0.8); if (Math.random() < 0.45) br(nx, ny, a + (Math.random() < 0.5 ? 0.8 : -0.8), len * 0.6, wd * 0.6); };
    for (let i = 0; i < 4; i++) br(w / 2, h / 2, Math.random() * 6.3, 28, 3.2);
  }));
}
export function dustTex() {
  return dustT || (dustT = ctex(256, 256, (g, w, h) => {
    for (let i = 0; i < 26; i++) { const x = Math.random() * w, y = Math.random() * h, r = 20 + Math.random() * 60; const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, 'rgba(120,105,85,0.35)'); gr.addColorStop(1, 'rgba(120,105,85,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  }));
}
export function dripTex() {
  return drip || (drip = ctex(128, 256, (g, w, h) => {
    for (let i = 0; i < 14; i++) { const x = Math.random() * w, l = 40 + Math.random() * 200; const gr = g.createLinearGradient(0, 0, 0, l); gr.addColorStop(0, 'rgba(20,14,8,0.55)'); gr.addColorStop(1, 'rgba(20,14,8,0)'); g.fillStyle = gr; g.fillRect(x, 0, 2 + Math.random() * 5, l); }
  }));
}
// flat decal on a surface. normal axis given by rotation
export function decal(parent, tex, x, y, z, rx, ry, w, h, opacity = 1) {
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0, 'YXZ'); p.renderOrder = 2; p.userData.fx = 1; parent.add(p); return p;
}
// cobweb spanning a corner: (x,z) corner point, ry orientation, at ceiling height y
export function cobweb(parent, x, y, z, ry, s = 1) {
  const m = new THREE.MeshBasicMaterial({ map: cobwebTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.75 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.1 * s, 1.1 * s), m);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
  p.geometry.translate(0.55 * s, -0.55 * s, 0); p.rotation.y = Math.PI / 4; p.rotation.x = 0.25; g.add(p); g.userData.fx = 1; return g;
}
// floating dust motes (one Points object)
export function dustMotes(parent, cx, cy, cz, sx, sy, sz, n = 120, color = 0xffe0b0) {
  const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = cx + (Math.random() - 0.5) * sx; pos[i * 3 + 1] = cy + Math.random() * sy; pos[i * 3 + 2] = cz + (Math.random() - 0.5) * sz; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color, size: 0.025, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const p = new THREE.Points(g, m); parent.add(p);
  const base = pos.slice();
  p.userData.update = (t) => { const a = g.attributes.position.array; for (let i = 0; i < n; i++) { a[i * 3] = base[i * 3] + Math.sin(t * 0.3 + i) * 0.15; a[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.21 + i * 1.7) * 0.2; } g.attributes.position.needsUpdate = true; };
  return p;
}
// volumetric-looking light shaft (additive cone)
export function lightShaft(parent, x, y, z, len, r0, r1, color, tiltX = 0, tiltZ = 0, op = 0.06) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const geo = new THREE.CylinderGeometry(r0, r1, len, 20, 1, true); geo.translate(0, -len / 2, 0);
  const c = new THREE.Mesh(geo, m); c.position.set(x, y, z); c.rotation.set(tiltX, 0, tiltZ); parent.add(c); return c;
}
// framed picture using the fancy frame model, picture texture fitted inside.
const texLoader = new THREE.TextureLoader();
export function loadPic(url) { return new Promise(r => texLoader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; r(t); }, undefined, () => r(null))); }
export async function framedPicture(parent, url, x, y, z, ry, w, opts = {}) {
  const tex = await loadPic(url); const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
  const asp = tex && tex.image ? tex.image.width / tex.image.height : 1; const h = w / asp;
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: opts.rough ?? 0.85, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: opts.glow ?? 0.12 }));
  pic.position.z = 0.035; g.add(pic);
  // frame from the CC0 model: scale its frame to fit (model frame is 0.60 x 0.46 with canvas ~0.5 x 0.36)
  const fr = await place('fancy_picture_frame_01', g, 0, 0, 0, 0, 1, { noShadow: true });
  const canvas = findNode(fr, 'canvas'); if (canvas) canvas.visible = false;
  fr.scale.set(w / 0.5, h / 0.36, 1.2); fr.position.z = 0.0;
  if (opts.label) { g.add(opts.label); opts.label.position.set(0, -h / 2 - 0.16, 0.05); }
  return g;
}
