// v4: the outside world (lazy-loaded chunk). After the cellar, the player climbs out into the moonlit courtyard
// of the old haveli. Four riddle shrines (well, banyan, temple, gate) each hold a riddle whose clue points to the
// answer of a REAL HSSC PYQ from the bank; the MCQ itself is shown unchanged. All four open the outer gate;
// walking down the lane to the open road at dawn is the true ending.
import * as THREE from 'three';
import { pbr, box, glowTex, flameTex, textTex, FONT } from './world.js';
import { place, findNode } from './models.js';

const OZ = 110; // world z offset of the outside area (far south of the library)
const SHRINES = [
  { k: 'well', n: 'पुराना कुआँ', x: -8, z: -7, intro: 'कुएँ की गहराई से एक भारी आवाज़ गूँजी…' },
  { k: 'tree', n: 'बरगद का पेड़', x: 8.5, z: -1.5, intro: 'बरगद की लटकती जड़ों में हवा फुसफुसाई…' },
  { k: 'temple', n: 'छोटा मंदिर', x: -8.5, z: 8.5, intro: 'मंदिर की घंटी अपने-आप एक बार बजी…' },
  { k: 'gate', n: 'हवेली का फाटक', x: 0, z: 15.2, intro: 'फाटक के लोहे पर उँगलियों के निशान उभरे…' }
];
const BAD = /उपर्युक्त|इनमें से|सभी|दोनों|कोई नहीं|उपरोक्त|^\d|[(),:;]/;
const seg = (s) => { try { if (Intl.Segmenter) return [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(s)].map(x => x.segment); } catch (e) { /* */ } return Array.from(s); };
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const SUBJ = { his: 'इतिहास', geo: 'भूगोल', hry: 'हरियाणा GK', sci: 'विज्ञान', pol: 'संविधान', boss: 'सामान्य ज्ञान' };

// riddle text built mechanically from the real answer (no invented facts)
export function riddleFor(q, shrine) {
  const ans = q.options_hi[q.answer_index].trim(); const words = ans.split(/\s+/);
  const g = seg(ans.replace(/\s+/g, '')); const first = seg(words[0])[0], last = g[g.length - 1];
  const pre = String(q.id).split('-')[0]; const exam = String(q.exam || 'HSSC').replace(/\s*\(.*\)\s*/, ' ').trim();
  const lines = [shrine.intro,
    `“मेरा उत्तर ‘${first}’ से शुरू होकर ‘${last}’ पर खत्म होता है।`,
    words.length > 1 ? `मुझमें ${words.length} शब्द और ${g.length} अक्षर हैं।` : `मुझमें ${g.length} अक्षर हैं।`,
    `मुझे ${exam} में ${SUBJ[pre] || 'सामान्य ज्ञान'} से पूछा गया था।”`];
  return { lines, hint: `संकेत: ‘${first}…${last}’ · ${g.length} अक्षर` };
}
function okForRiddle(q) { const a = q.options_hi[q.answer_index] || ''; return a.length >= 2 && a.length <= 18 && !BAD.test(a) && q.options_hi.every(o => o.trim() !== a.trim() || o === q.options_hi[q.answer_index]); }

function canvasTex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); } t.anisotropy = 4; return t; }

export async function buildOutside(C) {
  const { scene, quality } = C; const low = quality() === 'low';
  const root = new THREE.Group(); root.position.set(0, 0, OZ); root.visible = false; scene.add(root);
  const O = { root, colliders: [], shrines: [], updaters: [], solved: 0, gateOpen: 0, dawn: 0, spawn: new THREE.Vector3(0, 1.6, OZ - 17), spawnYaw: Math.PI };
  const col = (x0, x1, z0, z1) => { const c = { minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minZ: OZ + Math.min(z0, z1), maxZ: OZ + Math.max(z0, z1) }; O.colliders.push(c); return c; };
  const M = (geo, mat, x, y, z, parent = root, cast = false) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast && !low; m.receiveShadow = !low; parent.add(m); return m; };
  const [brick, brick2, tiles, cobble, wood, metal] = await Promise.all([pbr('red_brick_03'), pbr('castle_brick_07', { tint: 0xb0a090 }), pbr('stone_tiles'), pbr('cobblestone_floor_04'), pbr('dark_wooden_planks'), pbr('rusty_metal_02', { metal: true })]);

  // ---------- sky dome (gradient night -> dawn), stars, moon ----------
  const skyU = { uDawn: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(190, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vP; uniform float uDawn;
      void main(){ float h=clamp(vP.y,-.1,1.); vec3 nTop=vec3(.012,.02,.055), nHor=vec3(.05,.07,.12);
        vec3 dTop=vec3(.25,.42,.68), dHor=vec3(1.,.62,.36); float sun=pow(max(0.,dot(normalize(vP),normalize(vec3(.2,.08,1.)))),12.);
        vec3 top=mix(nTop,dTop,uDawn), hor=mix(nHor,dHor,uDawn); vec3 c=mix(hor,top,pow(max(h,0.),.55)); c+=vec3(1.,.7,.4)*sun*uDawn*.9;
        gl_FragColor=vec4(c,1.); }` }));
  sky.renderOrder = -10; root.add(sky); sky.position.y = 0;
  { const n = low ? 600 : 1400, pos = new Float32Array(n * 3); const r = mulberry(7);
    for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.acos(1 - r() * 0.95); const R = 170; pos[i * 3] = R * Math.sin(ph) * Math.cos(th); pos[i * 3 + 1] = R * Math.cos(ph); pos[i * 3 + 2] = R * Math.sin(ph) * Math.sin(th); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const sm = new THREE.PointsMaterial({ color: 0xdfe8ff, size: 1.1, sizeAttenuation: false, transparent: true, opacity: 0.9, fog: false, depthWrite: false });
    const st = new THREE.Points(g, sm); root.add(st); O.stars = st; }
  const moonTex = canvasTex(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, w * 0.18, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,250,230,1)'); gr.addColorStop(0.22, 'rgba(240,235,215,1)'); gr.addColorStop(0.26, 'rgba(180,200,255,0.35)'); gr.addColorStop(1, 'rgba(120,150,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); g.fillStyle = 'rgba(170,165,150,0.5)'; [[110, 105, 14], [150, 140, 10], [120, 150, 8], [140, 110, 6]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); });
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex, fog: false, depthWrite: false, transparent: true, toneMapped: false })); moon.position.set(-70, 62, 95); moon.scale.setScalar(34); root.add(moon); O.moon = moon;
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffb060, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 })); sun.position.set(45, 8, 170); sun.scale.setScalar(70); root.add(sun); O.sun = sun;

  // ---------- lights: moon (the only shadow caster outdoors) + sky fill ----------
  const hemi = new THREE.HemisphereLight(0x5a6c9a, 0x0c0a08, 0.55); root.add(hemi); O.hemi = hemi;
  const moonL = new THREE.DirectionalLight(0x9fb4ff, 0.9); moonL.position.set(-30, 40, -35); moonL.target.position.set(0, 0, 4); root.add(moonL); root.add(moonL.target); O.moonL = moonL;
  if (quality() === 'high') { moonL.castShadow = true; moonL.shadow.mapSize.set(1024, 1024); const sc = moonL.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 26; sc.bottom = -26; sc.near = 5; sc.far = 110; moonL.shadow.bias = -0.0015; }

  // ---------- ground: fields to the horizon, courtyard tiles, lane ----------
  const fieldTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#1d2412'; g.fillRect(0, 0, w, h); const r = mulberry(3);
    for (let y = 0; y < h; y += 16) { g.fillStyle = r() < 0.5 ? '#26301a' : '#2c2a16'; g.fillRect(0, y, w, 9); for (let x = 0; x < w; x += 3) { g.fillStyle = `rgba(${60 + r() * 40 | 0},${70 + r() * 50 | 0},${30 + r() * 20 | 0},0.5)`; g.fillRect(x, y + r() * 9, 2, 3 + r() * 5); } }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(10,8,4,${r() * 0.35})`; g.fillRect(r() * w, r() * h, 3, 3); } }, 1);
  fieldTex.repeat.set(60, 60);
  const ground = M(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: fieldTex, roughness: 1, color: 0x9a9a90 }), 0, -0.02, 60); ground.rotation.x = -Math.PI / 2;
  const tplane = (w, h, tile) => { const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * h / tile); return g; };
  const court = M(tplane(30, 36, 2.5), tiles, 0, 0.0, -2); court.rotation.x = -Math.PI / 2;
  const lane = M(tplane(5, 60, 2.5), cobble, 0, 0.005, 46); lane.rotation.x = -Math.PI / 2;
  const roadTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#3a3128'; g.fillRect(0, 0, w, h); const r = mulberry(9); for (let i = 0; i < 3000; i++) { const c = 40 + r() * 50 | 0; g.fillStyle = `rgb(${c},${c * 0.85 | 0},${c * 0.7 | 0})`; g.fillRect(r() * w, r() * h, 2, 2); } g.fillStyle = 'rgba(20,16,12,0.5)'; g.fillRect(w * 0.3, 0, 10, h); g.fillRect(w * 0.66, 0, 10, h); }, 1);
  roadTex.repeat.set(40, 2);
  const road = M(new THREE.PlaneGeometry(240, 7), new THREE.MeshStandardMaterial({ map: roadTex, roughness: 1 }), 0, 0.008, 78); road.rotation.x = -Math.PI / 2;

  // ---------- haveli: walls around the courtyard with an arch you came out of, jharokhas, gate opening ----------
  const H = 6, T = 0.6;
  const wall = (x0, x1, z0, z1, h = H, mat = brick) => { const w = Math.abs(x1 - x0) || T, d = Math.abs(z1 - z0) || T; M(box(w, h, d, 2.5), mat, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, root, true); col(x0 - (w === T ? T / 2 : 0), x1 + (w === T ? T / 2 : 0), z0 - (d === T ? T / 2 : 0), z1 + (d === T ? T / 2 : 0)); };
  wall(-15, -15, -20, 16); wall(15, 15, -20, 16);
  // north facade (back of the library) with the tunnel arch at x=0
  wall(-15, -1.6, -20, -20, 9, brick2); wall(1.6, 15, -20, -20, 9, brick2); M(box(3.2, 5.6, T, 2.5), brick2, 0, 6.2, -20, root, true);
  const arch = M(new THREE.PlaneGeometry(3.2, 3.4), new THREE.MeshBasicMaterial({ color: 0x000000 }), 0, 1.7, -19.69); col(-1.6, 1.6, -21, -19.9); void arch;
  // jharokha windows on the facade (one faintly lit)
  const winM = new THREE.MeshStandardMaterial({ color: 0x120c08, roughness: 0.9 }); const litM = new THREE.MeshStandardMaterial({ color: 0x1a0c04, emissive: 0xff7a2a, emissiveIntensity: 0.55 });
  [-10, -5, 5, 10].forEach((x, i) => { M(box(1.6, 2.0, 0.25, 1), i === 2 ? litM : winM, x, 5.6, -19.62); M(box(2.1, 0.25, 0.7, 1), wood, x, 4.5, -19.4); M(box(2.1, 0.5, 0.8, 1), wood, x, 6.8, -19.4); O.litWin = O.litWin || (i === 2 ? litM : null); });
  // south wall with the gate opening (x -2.2..2.2)
  wall(-15, -2.4, 16, 16); wall(2.4, 15, 16, 16);
  for (const sx of [-1, 1]) M(box(1.2, 7, 1.2, 2), brick2, sx * 3.0, 3.5, 16, root, true), col(sx * 3.0 - 0.6, sx * 3.0 + 0.6, 15.4, 16.6);
  M(box(7.2, 1.0, 1.2, 2), brick2, 0, 7.4, 16, root, true);
  // the iron gate (CC0 model) with hinged doors
  const gate = await place('large_iron_gate', root, 0, 0, 16, 0, 1.45); gate.updateMatrixWorld(true);
  O.gatePanels = [];
  for (const nm of ['left_door', 'right_door']) { const n = findNode(gate, nm); if (!n) continue; const bb = new THREE.Box3().setFromObject(n); const hinge = nm === 'left_door' ? bb.min.x : bb.max.x; const pv = new THREE.Group(); scene.add(pv); pv.position.set(hinge, 0, OZ + 16); pv.updateMatrixWorld(true); pv.attach(n); root.attach(pv); O.gatePanels.push({ pv, s: nm === 'left_door' ? 1 : -1 }); }
  O.gateCol = col(-2.4, 2.4, 15.7, 16.3);
  // four diya holders on the gate pillars: one lights per solved riddle
  O.diyas = [];
  [[-3.0, 5.2], [-3.0, 3.6], [3.0, 3.6], [3.0, 5.2]].forEach(([x, y]) => {
    M(new THREE.CylinderGeometry(0.16, 0.1, 0.1, 10), metal, x, y, 15.3);
    const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: 0xffb060, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); f.scale.set(0.16, 0.3, 1); f.position.set(x, y + 0.17, 15.3); f.visible = false; root.add(f);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xff8a30, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0 })); gl.scale.setScalar(1.3); gl.position.copy(f.position); root.add(gl);
    O.diyas.push({ f, gl });
  });
  const gateLight = new THREE.PointLight(0xff9a40, 0, 9, 2); gateLight.position.set(0, 4.4, 14.6); root.add(gateLight); O.gateLight = gateLight;

  // ---------- well ----------
  { const S = SHRINES[0]; const g = new THREE.Group(); g.position.set(S.x, 0, S.z); root.add(g);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.95, 20, 1, true), brick2); ring.position.y = 0.47; ring.castShadow = !low; g.add(ring);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.95, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x18120c, side: THREE.BackSide, roughness: 1 })); inner.position.y = 0.47; g.add(inner);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.17, 0.13, 6, 24), brick2); rim.rotation.x = Math.PI / 2; rim.position.y = 0.95; g.add(rim);
    const water = new THREE.Mesh(new THREE.CircleGeometry(1.05, 20), new THREE.MeshStandardMaterial({ color: 0x050a10, roughness: 0.15, metalness: 0.4 })); water.rotation.x = -Math.PI / 2; water.position.y = 0.25; g.add(water);
    for (const sx of [-1, 1]) { const p = new THREE.Mesh(box(0.16, 2.2, 0.16, 1), wood); p.position.set(sx * 1.1, 1.1, 0); g.add(p); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 8), wood); bar.rotation.z = Math.PI / 2; bar.position.y = 2.1; g.add(bar);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 4), new THREE.MeshStandardMaterial({ color: 0x6a5a40 })); rope.position.set(0.2, 1.45, 0); g.add(rope);
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.26, 10), metal); bucket.position.set(0.2, 0.75, 0); g.add(bucket); O.bucket = bucket;
    col(S.x - 1.4, S.x + 1.4, S.z - 1.4, S.z + 1.4);
  }
  // ---------- banyan ----------
  const barkM = new THREE.MeshStandardMaterial({ color: 0x3a2e24, roughness: 1, map: wood.map });
  const leafTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#18240f'; g.fillRect(0, 0, w, h); const r = mulberry(5); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${20 + r() * 40 | 0},${40 + r() * 50 | 0},${12 + r() * 20 | 0},0.9)`; g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 5, 2 + r() * 3, r() * 3, 0, 7); g.fill(); } }, 2);
  const leafM = new THREE.MeshStandardMaterial({ color: 0x8ca07a, map: leafTex, roughness: 0.95, flatShading: true });
  { const S = SHRINES[1]; const g = new THREE.Group(); g.position.set(S.x, 0, S.z); root.add(g);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 4.6, 12), barkM); tr.position.y = 2.3; tr.castShadow = !low; g.add(tr);
    const fol = new THREE.IcosahedronGeometry(1, 2); const pa = fol.attributes.position; const r = mulberry(11); for (let i = 0; i < pa.count; i++) { const k = 0.8 + r() * 0.35; pa.setXYZ(i, pa.getX(i) * k, pa.getY(i) * k * 0.6, pa.getZ(i) * k); } fol.computeVertexNormals();
    [[0, 5.6, 0, 4.6], [2.8, 5.0, 1.2, 3.2], [-2.6, 5.2, -1.0, 3.4], [0.8, 6.4, -2.2, 2.8], [-1.2, 6.2, 2.4, 2.9]].forEach(([x, y, z, s]) => { const f = new THREE.Mesh(fol, leafM); f.position.set(x, y, z); f.scale.setScalar(s); f.castShadow = !low; g.add(f); });
    const rootsG = new THREE.CylinderGeometry(0.03, 0.04, 1, 4); const rM = new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 1 });
    const im = new THREE.InstancedMesh(rootsG, rM, 40); const m4 = new THREE.Matrix4(); for (let i = 0; i < 40; i++) { const a = r() * Math.PI * 2, d = 1.4 + r() * 3.2, len = 2 + r() * 2.6; m4.compose(new THREE.Vector3(Math.cos(a) * d, 4.4 - len / 2, Math.sin(a) * d), new THREE.Quaternion(), new THREE.Vector3(1, len, 1)); im.setMatrixAt(i, m4); } g.add(im);
    // chabutra (platform) around the trunk
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.1, 0.5, 16), brick2); pl.position.y = 0.25; g.add(pl);
    col(S.x - 2.0, S.x + 2.0, S.z - 2.0, S.z + 2.0);
  }
  // ---------- temple ----------
  { const S = SHRINES[2]; const g = new THREE.Group(); g.position.set(S.x, 0, S.z); g.rotation.y = Math.PI / 2; root.add(g);
    const stone = new THREE.MeshStandardMaterial({ color: 0xb8a68a, roughness: 0.95, map: tiles.map });
    const plat = new THREE.Mesh(box(4.2, 0.6, 4.2, 2), stone); plat.position.y = 0.3; g.add(plat);
    const cella = new THREE.Mesh(box(2.6, 2.4, 2.6, 2), stone); cella.position.y = 1.8; cella.castShadow = !low; g.add(cella);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5), new THREE.MeshBasicMaterial({ color: 0x050302 })); door.position.set(0, 1.35, 1.31); g.add(door);
    for (let i = 0; i < 4; i++) { const s = 2.4 - i * 0.5; const t = new THREE.Mesh(box(s, 0.45, s, 2), stone); t.position.y = 3.2 + i * 0.45; g.add(t); }
    const shik = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.6, 4), stone); shik.position.y = 5.75; shik.rotation.y = Math.PI / 4; g.add(shik);
    const kal = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc89a3a, metalness: 0.8, roughness: 0.35 })); kal.position.y = 6.65; g.add(kal);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 4), wood); pole.position.set(0.3, 7.0, 0); g.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.4, 6, 1), new THREE.MeshStandardMaterial({ color: 0xd86018, side: THREE.DoubleSide, roughness: 0.9 })); flag.position.set(0.66, 7.5, 0); g.add(flag); O.flag = flag;
    const df = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); df.scale.set(0.1, 0.2, 1); df.position.set(0, 1.0, 1.5); g.add(df); O.templeFlame = df;
    const tl = new THREE.PointLight(0xffa040, 4, 6, 2); tl.position.set(0, 1.2, 1.8); g.add(tl); O.templeLight = tl;
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xa07a2a, metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide })); bell.position.set(0, 2.2, 1.6); bell.rotation.x = Math.PI; g.add(bell); O.bell = bell;
    col(S.x - 2.1, S.x + 2.1, S.z - 2.1, S.z + 2.1);
  }
  // ---------- trees inside & outside, low village walls, fields' crops, distant huts ----------
  { const r = mulberry(21); const pts = [];
    [[-12.5, -15], [12.5, -15], [-12.5, 12], [12.5, 11], [4, -14], [-4.5, -12]].forEach(p => pts.push([p[0], p[1], 0.7 + r() * 0.3]));
    for (let i = 0; i < (low ? 40 : 90); i++) { const side = r() < 0.5 ? -1 : 1; const x = side * (8 + r() * 60), z = 18 + r() * 55; if (Math.abs(x) < 6) continue; pts.push([x, z, 0.8 + r() * 0.9]); }
    for (let i = 0; i < (low ? 20 : 40); i++) { const a = r() * Math.PI * 2, d = 60 + r() * 60; pts.push([Math.cos(a) * d, 30 + Math.sin(a) * d, 1 + r()]); }
    const trunk = new THREE.CylinderGeometry(0.18, 0.3, 3, 6); trunk.translate(0, 1.5, 0);
    const crown = new THREE.IcosahedronGeometry(1.6, 1); { const pa = crown.attributes.position; for (let i = 0; i < pa.count; i++) { const k = 0.85 + r() * 0.3; pa.setXYZ(i, pa.getX(i) * k, pa.getY(i) * k, pa.getZ(i) * k); } crown.computeVertexNormals(); crown.translate(0, 3.8, 0); }
    const t1 = new THREE.InstancedMesh(trunk, barkM, pts.length), t2 = new THREE.InstancedMesh(crown, leafM, pts.length); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    pts.forEach((p, i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6); m4.compose(new THREE.Vector3(p[0], 0, p[1]), q, new THREE.Vector3(p[2], p[2] * (0.9 + r() * 0.4), p[2])); t1.setMatrixAt(i, m4); t2.setMatrixAt(i, m4); });
    t1.castShadow = t2.castShadow = !low; t1.computeBoundingSphere(); t2.computeBoundingSphere(); root.add(t1, t2);
    pts.slice(0, 6).forEach(p => col(p[0] - 0.35, p[0] + 0.35, p[1] - 0.35, p[1] + 0.35));
    // crops: instanced tufts in rows on both sides of the lane
    const tuft = new THREE.ConeGeometry(0.12, 0.7, 4); tuft.translate(0, 0.35, 0); const cropM = new THREE.MeshStandardMaterial({ color: 0x3d4a22, roughness: 1 });
    const N = low ? 900 : 2200, cr = new THREE.InstancedMesh(tuft, cropM, N); let k = 0;
    while (k < N) { const side = r() < 0.5 ? -1 : 1; const x = side * (4.5 + r() * 34), z = 19 + Math.floor(r() * 26) * 2.2 + r() * 0.3; m4.compose(new THREE.Vector3(x, 0, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6), new THREE.Vector3(1, 0.7 + r() * 0.7, 1)); cr.setMatrixAt(k++, m4); }
    cr.computeBoundingSphere(); root.add(cr);
    // low mud walls along the lane (also the walkable limits)
    const mud = new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 1, map: brick2.map });
    for (const sx of [-1, 1]) { M(box(0.4, 1.0, 57, 2), mud, sx * 3.4, 0.5, 45.5); col(sx * 3.4 - 0.2, sx * 3.4 + 0.2, 17, 74); }
    col(-60, 60, 81.5, 82.5); // far side of the road
    // distant huts with one warm window
    const hutM = new THREE.MeshStandardMaterial({ color: 0x4a3c2c, roughness: 1, map: brick2.map }), roofM = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 1 });
    [[-26, 50, 0.3], [24, 58, -0.4], [-38, 70, 0.8], [36, 40, 0.2]].forEach(([x, z, ry], i) => { const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = ry; root.add(h); const b = new THREE.Mesh(box(4, 2.6, 3.4, 2), hutM); b.position.y = 1.3; h.add(b); const rf = new THREE.Mesh(new THREE.ConeGeometry(3.3, 1.6, 4), roofM); rf.position.y = 3.4; rf.rotation.y = Math.PI / 4; rf.scale.z = 0.85; h.add(rf); if (i % 2 === 0) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0xffa040, toneMapped: false, fog: true })); w.position.set(0.8, 1.4, 1.71); h.add(w); } });
    // the old milestone at the road
    const ms = M(box(0.5, 0.9, 0.3, 1), new THREE.MeshStandardMaterial({ color: 0xd8d0c0, roughness: 0.9 }), 3.0, 0.45, 75.5);
    const mt = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.4), new THREE.MeshBasicMaterial({ map: textTex(['पानीपत', '12 कि.मी.'], 256, 220, { color: '#202020', bg: '#e0d8c8', size: 60 }), polygonOffset: true, polygonOffsetFactor: -2 })); mt.position.set(0, 0.15, 0.155); ms.add(mt);
  }
  // ---------- fog sprites low over the fields ----------
  const fogM = new THREE.SpriteMaterial({ map: glowTex(), color: 0x54607a, transparent: true, opacity: 0.16, depthWrite: false, fog: false });
  const fogs = []; if (!low) for (let i = 0; i < 18; i++) { const s = new THREE.Sprite(fogM); s.scale.set(16, 3.5, 1); s.position.set((i % 2 ? 1 : -1) * (6 + Math.random() * 30), 0.8, 20 + Math.random() * 50); s.userData.ph = Math.random() * 6; root.add(s); fogs.push(s); }
  // ---------- riddle tablets ----------
  for (let i = 0; i < 4; i++) {
    const S = SHRINES[i]; const off = [[1.9, 0.6], [-2.6, 0.3], [2.6, -0.6], [-2.3, -1.4]][i];
    const g = new THREE.Group(); g.position.set(S.x + off[0], 0, S.z + off[1]); g.rotation.y = i === 3 ? 0 : Math.atan2(-off[0], -off[1]) + Math.PI; root.add(g);
    if (i === 3) g.rotation.y = Math.PI;
    const st = new THREE.Mesh(box(0.9, 1.2, 0.22, 1), brick2); st.position.y = 0.6; st.castShadow = !low; g.add(st);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.9), new THREE.MeshStandardMaterial({ map: textTex(['पहेली ' + (i + 1), S.n, '?'], 256, 300, { color: '#f0c878', bg: '#1e140c', border: '#7a5428', size: 32, glow: '#ff9a30' }), color: 0x9a8a78, roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.07, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
    face.position.set(0, 0.68, 0.112); g.add(face);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffc060, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.0 })); gl.scale.setScalar(1.6); gl.position.set(0, 1.0, 0.3); g.add(gl);
    g.updateMatrixWorld(true); const wpos = new THREE.Vector3(); g.localToWorld(wpos.set(0, 1, 0.4)); root.updateMatrixWorld(true); g.getWorldPosition(wpos); wpos.y = 1;
    O.shrines.push({ i, def: S, g, face, gl, wpos: wpos.clone(), riddle: true, solved: false, q: null });
    if (i !== 3) col(g.position.x - 0.5, g.position.x + 0.5, g.position.z - 0.5, g.position.z + 0.5);
  }
  O.fogs = fogs;
  // ---------- riddle questions: 4 real PYQs whose answers make good riddles ----------
  O.pool = [];
  O.pickQ = (i) => { const p = O.pool; if (!p.length) return null; const used = O.used || (O.used = new Set()); for (let k = 0; k < p.length; k++) { const q = p[(i * 7 + k * 3 + (O.seed || 0)) % p.length]; if (!used.has(q.id)) { used.add(q.id); return q; } } return p[i % p.length]; };
  O.loadPool = async () => { const banks = await Promise.all(['history', 'geography', 'haryana_gk', 'science', 'polity', 'boss'].map(C.getBank)); const r = mulberry(Date.now() & 0xffff); O.seed = Math.floor(r() * 97); O.pool = banks.flat().filter(okForRiddle); };
  // ---------- per-frame ----------
  O.update = (dt, t) => {
    fogs.forEach(s => { s.position.x += Math.sin(t * 0.05 + s.userData.ph) * dt * 0.4; s.material.opacity = 0.14; });
    if (O.flag) { const pa = O.flag.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i); pa.setZ(i, Math.sin(t * 4 + x * 6) * 0.06 * (x + 0.35)); } pa.needsUpdate = true; }
    if (O.templeFlame) { const f = 1 + Math.sin(t * 13) * 0.08 + Math.sin(t * 29) * 0.05; O.templeFlame.scale.set(0.1 * f, 0.2 * f, 1); O.templeLight.intensity = 4 * f; }
    O.shrines.forEach((s, k) => { const active = !s.solved && k === O.solved; s.gl.material.opacity = active ? 0.45 + Math.sin(t * 3) * 0.2 : s.solved ? 0.25 : 0; });
    O.diyas.forEach((d, k) => { const on = k < O.solved; d.f.visible = on; d.gl.material.opacity = on ? 0.5 + Math.sin(t * 11 + k) * 0.06 : 0; if (on) d.f.scale.set(0.16, 0.3 * (1 + Math.sin(t * 17 + k) * 0.1), 1); });
    O.gateLight.intensity = O.solved * 1.6;
    if (O.gateOpen > 0 && O.gateOpen < 1) { O.gateOpen = Math.min(1, O.gateOpen + dt * 0.35); const e = O.gateOpen * O.gateOpen * (3 - 2 * O.gateOpen); O.gatePanels.forEach(p => { p.pv.rotation.y = p.s * -e * 1.7; }); }
    if (O.dawn > 0) { skyU.uDawn.value = O.dawn; O.stars.material.opacity = 0.9 * (1 - O.dawn); O.moon.material.opacity = 1 - O.dawn * 0.8; O.sun.material.opacity = O.dawn; O.sun.position.y = 2 + O.dawn * 14; O.hemi.intensity = 0.55 + O.dawn * 1.4; O.hemi.color.setRGB(0.35 + O.dawn * 0.6, 0.42 + O.dawn * 0.4, 0.6 + O.dawn * 0.1); O.moonL.color.setRGB(0.62 + O.dawn * 0.38, 0.7 + O.dawn * 0.1, 1 - O.dawn * 0.4); }
  };
  return O;
}
export { OZ, SHRINES };
