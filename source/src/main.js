import * as THREE from 'three';
import './style.css';
import { SDK } from './sdk.js';
import { Audio } from './audio.js';
import { RoomBuilder, ROOMS, ROOM_W, ROOM_L, COR_L, COR_W, buildSpirit, buildLantern, FONT, preloadSets } from './world.js';

// ================= basic setup =================
const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
const isMobile = isTouch && Math.min(screen.width, screen.height) < 900;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance', stencil: false });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.45;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x000000);
scene.fog = new THREE.FogExp2(0x050302, 0.08);
const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 60); scene.add(camera);
const audio = new Audio();
const clock = { last: performance.now(), elapsedTime: 0, getDelta() { const n = performance.now(), d = (n - this.last) / 1000; this.last = n; this.elapsedTime += Math.min(d, 0.1); return d; } };

// post overlay: vignette + film grain + danger tint (single cheap fullscreen pass)
const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const postMat = new THREE.ShaderMaterial({
  transparent: true, depthTest: false, depthWrite: false,
  uniforms: { uTime: { value: 0 }, uVig: { value: 0.4 }, uGrain: { value: 0.06 }, uRed: { value: 0 }, uAspect: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `varying vec2 vUv; uniform float uTime,uVig,uGrain,uRed,uAspect;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 c=vUv-.5; c.x*=mix(1.,uAspect,.5); float d=length(c);
      float v=smoothstep(.75-uVig*.45,.15-uVig*.12,d); float a=(1.-v)*min(1.,.55+uVig);
      float g=h(vUv*vec2(913.,577.)+fract(uTime*7.)*91.)-.5;
      vec3 col=mix(vec3(0.),vec3(.35,0.,0.),uRed*smoothstep(.2,.7,d));
      gl_FragColor=vec4(col+g*uGrain*2., clamp(a+abs(g)*uGrain,0.,1.)); }`
});
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

// ================= persistent data =================
const DEFAULT_SAVE = { v: 1, unlocked: 0, best: 0, coins: 3, totalCorrect: 0, won: false, daily: {}, settings: { sound: true, vol: 0.8, sens: 1, quality: 'auto' } };
let save = JSON.parse(JSON.stringify(DEFAULT_SAVE));
async function loadSave() {
  const d = await SDK.load();
  if (d && d.v === 1) { save = Object.assign({}, save, d); save.settings = Object.assign({}, DEFAULT_SAVE.settings, d.settings || {}); }
}
let saveTimer = 0;
function persist(now = false) {
  // keep it tiny (<1 KB); prune old daily entries
  const keys = Object.keys(save.daily).sort(); while (keys.length > 14) delete save.daily[keys.shift()];
  if (now) { SDK.save(save); return; }
  clearTimeout(saveTimer); saveTimer = setTimeout(() => SDK.save(save), 400);
}
function quality() { const q = save.settings.quality; return q === 'auto' ? (isMobile ? 'med' : 'high') : q; }
function applyQuality() {
  const q = quality(); const dpr = window.devicePixelRatio || 1;
  renderer.setPixelRatio(Math.min(dpr, q === 'high' ? 2 : q === 'med' ? 1.5 : 1));
  renderer.shadowMap.enabled = q !== 'low';
  onResize();
}

// ================= UI =================
const ui = document.getElementById('ui');
ui.innerHTML = `
<div id="hud" class="hidden">
  <div id="topbar"><div id="oilwrap">🏮<div id="oilbar"><div id="oil"></div></div></div>
  <div id="stats"><span id="score">0</span> अंक · 🔥<span id="streak">0</span> · 🪙<span id="coins">0</span><br><span id="locks"></span></div></div>
  <div id="roomname"></div>
  <button id="pausebtn" aria-label="pause">☰</button>
  <div id="cross"></div>
  <button id="act" class="hidden">🔓 ताला खोलें</button>
  <div id="joy" class="hidden"><div id="knob"></div></div>
  <div id="touchhelp" class="hidden"><span>⬅ बाएँ: चलें</span><span>दाएँ: देखें ➡</span></div>
  <div id="toast"></div>
</div>
<div id="menu" class="panel hidden"><div class="box">
  <h1>अंधेरी लाइब्रेरी<small>HSSC का श्राप</small></h1>
  <p class="menu-hint">रात के 3:15 बजे… पुरानी लाइब्रेरी में आप कैद हैं। हर बंद दरवाज़ा सिर्फ़ सही उत्तर से खुलेगा। गलत उत्तर पर आत्मा पास आएगी।</p>
  <button class="btn red" id="bContinue">▶ खेल शुरू करें</button>
  <button class="btn" id="bRooms">🚪 कमरा चुनें</button>
  <button class="btn" id="bDaily">🌑 दैनिक श्राप (आज के 10 प्रश्न)</button>
  <div class="row"><button class="btn small" id="bHow">❓ कैसे खेलें</button><button class="btn small" id="bSettings">⚙ सेटिंग्स</button><button class="btn small" id="bCredits">📜 क्रेडिट्स</button></div>
  <p class="menu-hint" id="menuStats"></p>
</div></div>
<div id="rooms" class="panel hidden"><div class="box roomlist"><h2>कमरा चुनें</h2><div id="roomBtns"></div><button class="btn" data-back>↩ वापस</button></div></div>
<div id="how" class="panel hidden"><div class="box"><h2>कैसे खेलें</h2>
  <p>📱 मोबाइल: बाएँ हिस्से में उँगली रखकर चलें, दाएँ हिस्से में स्वाइप करके देखें। लाल निशान वाले ताले के पास जाकर <b>"ताला खोलें"</b> दबाएँ (या दाएँ हिस्से पर टैप करें)।</p>
  <p>💻 कंप्यूटर: WASD/तीर से चलें, माउस से देखें (क्लिक करें), E से ताला खोलें, 1-4 से उत्तर, H से 50-50।</p>
  <p>🏮 गलत उत्तर पर लालटेन का तेल घटता है, अंधेरा बढ़ता है और आत्मा पास आती है। तेल खत्म = पकड़े गए!</p>
  <p>🔥 लगातार 3 सही उत्तर पर 1 संकेत सिक्का 🪙 मिलता है। 🪙 से 50-50 (दो गलत विकल्प हटाएँ)।</p>
  <p>हर कमरे के 5 ताले खोलें, फिर पीछे का बड़ा दरवाज़ा खुलेगा। अंत में तहखाने में 10 प्रश्नों का अंतिम श्राप!</p>
  <button class="btn" data-back>↩ वापस</button></div></div>
<div id="settings" class="panel hidden"><div class="box"><h2>सेटिंग्स</h2>
  <div class="row"><span>🔊 आवाज़</span><button class="btn small" id="sSound">चालू</button></div>
  <div class="row"><span>वॉल्यूम</span><input type="range" id="sVol" min="0" max="1" step="0.05"></div>
  <div class="row"><span>देखने की गति</span><input type="range" id="sSens" min="0.3" max="2.5" step="0.1"></div>
  <div class="row"><span>ग्राफ़िक्स</span><select id="sQual"><option value="auto">स्वचालित</option><option value="low">कम (तेज़)</option><option value="med">मध्यम</option><option value="high">उच्च</option></select></div>
  <p class="menu-hint">परछाइयों का बदलाव अगले कमरे से लागू होगा।</p>
  <button class="btn red" id="sReset">🗑 प्रगति मिटाएँ</button>
  <button class="btn" data-back>↩ वापस</button></div></div>
<div id="credits" class="panel hidden"><div class="box"><h2>क्रेडिट्स</h2><div id="credlist">लोड हो रहा है…</div><button class="btn" data-back>↩ वापस</button></div></div>
<div id="pause" class="panel hidden"><div class="box"><h2>⏸ रुका हुआ</h2>
  <button class="btn red" id="pResume">▶ जारी रखें</button><button class="btn" id="pRestart">↻ कमरा फिर से शुरू करें</button>
  <button class="btn" id="pSettings">⚙ सेटिंग्स</button><button class="btn" id="pMenu">🏠 मुख्य मेनू</button></div></div>
<div id="q" class="panel hidden"><div class="box">
  <div id="qhead"><span id="qroom"></span><span id="qcount"></span></div>
  <div id="qtext"></div><div id="opts"></div>
  <div id="qfoot"><button class="btn small" id="qHint">50-50 (🪙 0)</button><div id="timer" class="hidden"><div id="timerfill"></div></div></div>
</div></div>
<div id="fb" class="panel hidden"><div class="box">
  <h2 id="fbtitle"></h2><p id="fbans"></p><p id="fbexp"></p><div id="fbtag"></div>
  <button class="btn red" id="fbNext">आगे बढ़ें ▶</button></div></div>
<div id="caught" class="panel hidden"><div class="box" style="border-color:#8a1a10"><h2>आत्मा ने पकड़ लिया!</h2>
  <p style="text-align:center">लालटेन बुझ गई… अंधेरे में कोई साँस ले रहा था।</p><p id="caughtInfo" style="text-align:center"></p>
  <button class="btn red" id="cRetry">↻ फिर से कोशिश करें</button><button class="btn" id="cMenu">🏠 मुख्य मेनू</button></div></div>
<div id="win" class="panel hidden"><div class="box"><h2 id="winTitle">🌅 भोर हो गई… श्राप टूट गया!</h2><p id="winText" style="text-align:center"></p>
  <button class="btn red" id="wMenu">🏠 मुख्य मेनू</button></div></div>
<div id="flash"></div>
<div id="fade"></div>`;
const $ = id => document.getElementById(id);
const panels = ['menu', 'rooms', 'how', 'settings', 'credits', 'pause', 'q', 'fb', 'caught', 'win'];
let panelStack = [];
function show(id, push = false) {
  if (push) { const cur = panels.find(p => !$(p).classList.contains('hidden')); if (cur) panelStack.push(cur); } else panelStack = [];
  panels.forEach(p => $(p).classList.toggle('hidden', p !== id));
}
function hideAll() { panels.forEach(p => $(p).classList.add('hidden')); panelStack = []; }
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => { const prev = panelStack.pop() || 'menu'; panels.forEach(p => $(p).classList.toggle('hidden', p !== prev)); }));
let toastT = 0;
function toast(msg, sec = 2.6) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), sec * 1000); }
function fade(to, text = '') { const f = $('fade'); f.textContent = text; f.style.opacity = to; return new Promise(r => setTimeout(r, 620)); }

// ================= questions =================
const bankCache = {};
function validQ(q) { return q && typeof q.question_hi === 'string' && Array.isArray(q.options_hi) && q.options_hi.length === 4 && q.answer_index >= 0 && q.answer_index < 4; }
async function getBank(file) {
  if (!bankCache[file]) bankCache[file] = fetch(`./questions/${file}.json`).then(r => r.json()).then(a => (Array.isArray(a) ? a : (a.questions || [])).filter(validQ)).catch(() => []);
  return bankCache[file];
}
function shuffle(a, rng = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
class Deck { constructor(qs) { this.all = qs; this.pile = shuffle(qs); this.last = null; }
  draw() { if (!this.all.length) return null; if (!this.pile.length) { this.pile = shuffle(this.all); if (this.pile.length > 1 && this.pile[this.pile.length - 1] === this.last) this.pile.unshift(this.pile.pop()); } this.last = this.pile.pop(); return this.last; } }
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function istDateKey() { const d = new Date(Date.now() + 5.5 * 3600e3); return d.toISOString().slice(0, 10); }
const ALL_FILES = ['history', 'geography', 'haryana_gk', 'science', 'polity', 'boss'];

// ================= game state =================
const G = {
  state: 'boot', mode: 'story', roomIdx: 0, room: null, deck: null, oil: 100, score: 0, streak: 0, paused: false,
  yaw: Math.PI, pitch: 0, pos: new THREE.Vector3(), bob: 0, stepT: 0, target: null, q: null, qLock: null, qTimer: 0, qTimerMax: 0,
  gauntlet: null, shake: 0, spiritRush: 0, caughtT: 0, menuDrift: 0, building: false, winT: 0
};
const builder = new RoomBuilder(quality());
const spirit = buildSpirit(); spirit.visible = false; scene.add(spirit);
const lantern = buildLantern(); camera.add(lantern);
const lanternLight = new THREE.PointLight(0xffa04a, 2.5, 10, 2); camera.add(lanternLight);

function disposeRoom(R) {
  if (!R) return; scene.remove(R.group);
  R.group.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { if (m.userData && m.userData.shared) return; if (m.map && m.map.isCanvasTexture && !m.map.userData.shared) m.map.dispose(); m.dispose(); }); }
    if (o.isLight && o.shadow && o.shadow.map) o.shadow.map.dispose();
  });
}
let loadToken = 0;
async function loadRoom(idx) {
  const my = ++loadToken;
  G.building = true;
  builder.quality = quality();
  const [R, qs] = await Promise.all([builder.build(idx), idx === 5 ? null : getBank(ROOMS[idx].file)]);
  if (my !== loadToken) { disposeRoom(R); return G.room; }
  disposeRoom(G.room); G.room = R; scene.add(R.group);
  if (idx !== 5) G.deck = new Deck(qs.length ? qs : await getBank('boss'));
  scene.fog.color.setHex(R.def.fog);
  G.roomIdx = idx; G.pos.copy(R.spawn); G.yaw = 0; G.pitch = 0; // facing -z (into the room)
  G.oil = 100; G.streak = 0; G.target = null; G.gauntlet = null; G.spiritRush = 0; G.winT = 0; G.shake = 0;
  spirit.position.set(0, 0, -ROOM_L / 2 + 1.5); spirit.visible = idx === 5; spirit.scale.setScalar(1);
  R.group.updateMatrixWorld(true);
  renderer.shadowMap.needsUpdate = true;
  G.building = false;
  return R;
}

// ================= HUD =================
function updateHUD() {
  $('oil').style.width = Math.max(0, G.oil) + '%';
  $('score').textContent = G.score; $('streak').textContent = G.streak; $('coins').textContent = save.coins;
  const R = G.room;
  if (!R) return;
  $('roomname').textContent = G.mode === 'daily' ? '🌑 दैनिक श्राप · ' + istDateKey() : `${R.def.name} — ${R.def.sub}`;
  if (G.mode === 'daily' || R.idx === 5) $('locks').textContent = G.gauntlet ? `प्रश्न ${Math.min(G.gauntlet.i + 1, G.gauntlet.qs.length)}/${G.gauntlet.qs.length}` : 'वेदी तक जाएँ';
  else { const n = R.locks.filter(l => l.state === 'open').length; $('locks').textContent = n >= 5 ? '🚪 बड़ा दरवाज़ा खुला!' : `🔒 ताले: ${n}/5`; }
}

// ================= flow =================
async function startStory(idx) {
  audio.init(); applyAudio();
  hideAll(); await fade(1, 'अंधेरा गहरा रहा है…');
  G.mode = 'story'; if (idx === 0) G.score = 0;
  await loadRoom(idx);
  enterPlay();
  await fade(0);
  toast(`${ROOMS[idx].name}: ${ROOMS[idx].sub}`, 3);
  if (idx === 4) setTimeout(() => audio.gavel(), 600);
  if (idx === 5) setTimeout(() => toast('वेदी के पास जाएँ… अंतिम श्राप इंतज़ार कर रहा है', 3.5), 3200);
}
async function startDaily() {
  audio.init(); applyAudio();
  hideAll(); await fade(1, 'आज का श्राप जाग रहा है…');
  const banks = await Promise.all(ALL_FILES.map(getBank));
  const key = istDateKey(); const seed = parseInt(key.replace(/-/g, ''), 10);
  const pool = banks.flat().slice().sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const qs = shuffle(pool, mulberry32(seed)).slice(0, 10);
  G.mode = 'daily'; G.score = 0;
  await loadRoom(5);
  G.dailyQs = qs;
  enterPlay(); await fade(0);
  toast('दैनिक श्राप: वेदी के पास जाकर 10 प्रश्न शुरू करें', 3.5);
}
function enterPlay() { G.state = 'play'; $('hud').classList.remove('hidden'); $('touchhelp').classList.toggle('hidden', !isTouch); updateHUD(); }
function toMenu() {
  hideAll(); G.state = 'menu'; $('hud').classList.add('hidden'); exitPointer();
  refreshMenu(); show('menu');
}
function refreshMenu() {
  const u = Math.min(save.unlocked, 5);
  $('bContinue').textContent = u > 0 ? `▶ जारी रखें (${ROOMS[u].name})` : '▶ खेल शुरू करें';
  const d = save.daily[istDateKey()];
  $('menuStats').textContent = `सर्वश्रेष्ठ: ${save.best} अंक · कुल सही: ${save.totalCorrect}` + (d !== undefined ? ` · आज का श्राप: ${d}/10` : '') + (save.won ? ' · 🌅 श्राप तोड़ा' : '');
}

// ---------- question flow ----------
function openQuestion(q, lock, opts = {}) {
  if (!q) { toast('प्रश्न लोड नहीं हुए'); return; }
  G.state = 'question'; G.q = q; G.qLock = lock; G.qAnswered = false; exitPointer(); $('act').classList.add('hidden');
  $('qroom').textContent = G.room ? G.room.def.name : '';
  $('qcount').textContent = opts.count || '';
  $('qtext').textContent = q.question_hi;
  const box = $('opts'); box.innerHTML = '';
  q.options_hi.forEach((o, i) => {
    const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = `<b>${i + 1}</b><span></span>`; b.querySelector('span').textContent = o;
    b.addEventListener('click', () => answer(i)); box.appendChild(b);
  });
  $('qHint').textContent = `50-50 (🪙 ${save.coins})`; $('qHint').disabled = save.coins <= 0; G.hintUsed = false;
  G.qTimerMax = opts.timer || 0; G.qTimer = G.qTimerMax; $('timer').classList.toggle('hidden', !G.qTimerMax);
  show('q');
}
function useHint() {
  if (G.state !== 'question' || G.hintUsed || save.coins <= 0) return;
  save.coins--; G.hintUsed = true; persist();
  const wrong = shuffle([0, 1, 2, 3].filter(i => i !== G.q.answer_index)).slice(0, 2);
  const btns = $('opts').children; wrong.forEach(i => btns[i].classList.add('gone'));
  $('qHint').disabled = true; $('qHint').textContent = `50-50 (🪙 ${save.coins})`; updateHUD();
}
function tagHTML(q) {
  if (String(q.exam).toUpperCase() === 'SAMPLE') return '<span class="tag sample">नमूना प्रश्न — असली PYQ नहीं</span>';
  const ex = String(q.exam || ''), yr = q.year ? String(q.year) : '';
  const t = (yr && !ex.includes(yr) ? `${ex} ${yr}` : ex).trim();
  return t ? `<span class="tag">📘 ${escapeHTML(t)}</span>` : '';
}
function escapeHTML(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function answer(i) {
  if (G.state !== 'question' || G.qAnswered) return;
  const btn = $('opts').children[i]; if (btn && btn.classList.contains('gone')) return;
  G.qAnswered = true;
  const q = G.q, ok = i === q.answer_index;
  const btns = $('opts').children; if (i >= 0 && btns[i]) btns[i].classList.add(ok ? 'ok' : 'bad'); btns[q.answer_index].classList.add('ok');
  if (ok) {
    G.streak++; const pts = (G.gauntlet ? 150 : 100) + Math.min(G.streak - 1, 10) * 20 + (G.qTimerMax ? Math.round(G.qTimer * 3) : 0);
    G.score += pts; save.totalCorrect++; G.oil = Math.min(100, G.oil + 5);
    if (G.streak % 3 === 0 && save.coins < 9) { save.coins++; setTimeout(() => toast(`🔥 ${G.streak} लगातार सही! +1 🪙`), 300); }
    audio.unlock(); if (G.roomIdx === 4) setTimeout(() => audio.gavel(), 350);
  } else {
    G.streak = 0; G.oil = Math.max(0, G.oil - 25); audio.wrong(); G.spiritRush = 1.6; G.shake = 0.4;
  }
  persist();
  setTimeout(() => showFeedback(ok, i < 0), 650);
}
function showFeedback(ok, timeout) {
  const q = G.q;
  $('fbtitle').textContent = ok ? (G.gauntlet ? '✔ सही! श्राप कमज़ोर हुआ' : '✔ सही! ताला खुल गया') : (timeout ? '⌛ समय खत्म! तेल घट गया' : '✖ गलत! लालटेन का तेल घट गया');
  $('fbtitle').className = ok ? 'ok' : 'bad';
  $('fbans').textContent = 'सही उत्तर: ' + q.options_hi[q.answer_index];
  $('fbexp').textContent = q.explanation_hi || '';
  $('fbtag').innerHTML = tagHTML(q);
  $('fbNext').textContent = G.oil <= 0 ? 'आगे बढ़ें…' : 'आगे बढ़ें ▶';
  G.state = 'feedback'; G.lastOk = ok; show('fb'); updateHUD();
}
function afterFeedback() {
  if (G.state !== 'feedback') return;
  hideAll();
  if (G.oil <= 0) { caught(); return; }
  if (G.gauntlet) { if (G.lastOk || true) nextGauntlet(); return; }
  G.state = 'play';
  if (G.lastOk && G.qLock) openLock(G.qLock);
  updateHUD();
}
function openLock(l) {
  l.state = 'open'; l.anim = 0.0001; audio.creak();
  const R = G.room, n = R.locks.filter(x => x.state === 'open').length;
  R.exit.sigils.forEach((s, i) => s.material.color.setHex(i < n ? 0x40ff70 : 0x551010));
  if (R.regions && R.regions[n - 1]) R.regions[n - 1].userData.lit = 1;
  if (n >= 5) { R.exit.open = true; R.exit.col.disabled = true; setTimeout(() => { audio.creak(); toast('🚪 पीछे का बड़ा दरवाज़ा खुल गया! अंधेरे में आगे बढ़ें', 3.5); }, 900); }
  else toast(`ताला खुला! बाकी: ${5 - n}`, 1.8);
  updateHUD();
}
function startGauntlet() {
  const qs = G.mode === 'daily' ? G.dailyQs : null;
  if (qs) { G.gauntlet = { qs, i: -1, daily: true, correct: 0 }; nextGauntlet(); return; }
  Promise.all(ALL_FILES.map(getBank)).then(banks => {
    const boss = shuffle(banks[5]); const rest = shuffle(banks.slice(0, 5).flat());
    const qs2 = boss.concat(rest).filter((q, i, a) => a.indexOf(q) === i).slice(0, 10);
    G.gauntlet = { qs: qs2, i: -1, daily: false, correct: 0 }; nextGauntlet();
  });
  audio.whisper(0.8); toast('अंतिम श्राप जाग गया!', 2);
}
function nextGauntlet() {
  const g = G.gauntlet; if (G.lastOk && g.i >= 0) g.correct++;
  g.i++;
  if (g.i >= g.qs.length) { finishGauntlet(); return; }
  const timer = g.daily ? 25 : Math.max(12, 30 - g.i * 2);
  openQuestion(g.qs[g.i], null, { timer, count: `प्रश्न ${g.i + 1}/${g.qs.length} · ⏳ ${timer} से.` });
  updateHUD();
}
function finishGauntlet() {
  const g = G.gauntlet; G.gauntlet = null; exitPointer();
  if (g.daily) {
    const key = istDateKey(); save.daily[key] = Math.max(save.daily[key] || 0, g.correct);
    $('winTitle').textContent = '🌑 दैनिक श्राप पूरा!';
    $('winText').innerHTML = `आज के 10 प्रश्नों में सही: <b>${g.correct}/10</b><br>अंक: ${G.score}<br>कल फिर नया श्राप जागेगा…`;
  } else {
    save.won = true; save.unlocked = 5;
    $('winTitle').textContent = '🌅 भोर हो गई… श्राप टूट गया!';
    $('winText').innerHTML = `खिड़कियों से सुबह की पहली किरण आई और आत्मा धुएँ में बदलकर गायब हो गई।<br>आप लाइब्रेरी से आज़ाद हैं — और HSSC के लिए और भी तैयार!<br><br>अंतिम अंक: <b>${G.score}</b>`;
    audio.win(); G.winT = 0.0001;
  }
  if (G.score > save.best) save.best = G.score;
  SDK.sendScore(save.best); persist(true);
  G.state = 'win'; setTimeout(() => show('win'), g.daily ? 200 : 2200);
}
function caught() {
  G.state = 'caught'; G.caughtT = 0; audio.scream(); exitPointer();
  const f = $('flash'); f.style.transition = 'none'; f.style.opacity = 0.9; f.style.background = '#600';
  requestAnimationFrame(() => { f.style.transition = 'opacity .8s'; f.style.opacity = 0; });
  if (G.gauntlet && G.gauntlet.daily) {
    const key = istDateKey(); save.daily[key] = Math.max(save.daily[key] || 0, G.gauntlet.correct); persist();
  }
  if (G.score > save.best) { save.best = G.score; SDK.sendScore(save.best); persist(); }
  $('caughtInfo').textContent = G.mode === 'daily' ? `आज के श्राप में सही: ${G.gauntlet ? G.gauntlet.correct : 0}/10` : `${ROOMS[G.roomIdx].name} फिर से शुरू होगा।`;
  setTimeout(() => { if (G.state === 'caught') show('caught'); }, 1500);
}
async function exitRoom() {
  G.state = 'transition'; exitPointer();
  save.unlocked = Math.max(save.unlocked, G.roomIdx + 1);
  if (G.score > save.best) save.best = G.score; SDK.sendScore(save.best); persist(true);
  const next = G.roomIdx + 1;
  await fade(1, 'गलियारा… अगला कमरा');
  await loadRoom(next); enterPlay(); await fade(0);
  toast(`${ROOMS[next].name}: ${ROOMS[next].sub}`, 3);
  if (next === 4) setTimeout(() => audio.gavel(), 500);
  if (next === 5) setTimeout(() => toast('वेदी के पास जाएँ… अंतिम श्राप इंतज़ार कर रहा है', 3.5), 3200);
}

// ================= input =================
const keys = {};
const move = { x: 0, y: 0 };
let pointerLocked = false;
function exitPointer() { if (document.pointerLockElement) document.exitPointerLock(); }
document.addEventListener('pointerlockchange', () => { pointerLocked = document.pointerLockElement === canvas; });
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (G.state === 'question') { const n = parseInt(e.key, 10); if (n >= 1 && n <= 4) answer(n - 1); if (e.code === 'KeyH') useHint(); }
  else if (G.state === 'feedback' && (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE')) afterFeedback();
  else if (G.state === 'play') { if (e.code === 'KeyE' || e.code === 'Enter' || e.code === 'Space') interact(); if (e.code === 'Escape' || e.code === 'KeyP') pauseGame(); }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
function look(dx, dy) { const s = 0.0032 * save.settings.sens; G.yaw -= dx * s; G.pitch = Math.max(-1.2, Math.min(1.2, G.pitch - dy * s)); }
let mouseDrag = false;
canvas.addEventListener('mousedown', () => {
  if (G.state !== 'play') return; mouseDrag = true;
  if (!pointerLocked && canvas.requestPointerLock) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* iframe may block; drag-look fallback */ } }
});
window.addEventListener('mouseup', () => { mouseDrag = false; });
window.addEventListener('mousemove', e => { if (G.state === 'play' && (pointerLocked || mouseDrag)) look(e.movementX || 0, e.movementY || 0); });
// touch: left half joystick, right half look/tap
const touches = {}; const joy = $('joy'), knob = $('knob');
canvas.addEventListener('touchstart', e => {
  e.preventDefault(); if (G.state !== 'play') return; audio.resume();
  for (const t of e.changedTouches) {
    const left = t.clientX < window.innerWidth * 0.45;
    touches[t.identifier] = { kind: left ? 'joy' : 'look', x0: t.clientX, y0: t.clientY, x: t.clientX, y: t.clientY, t0: performance.now(), moved: 0 };
    if (left) { joy.classList.remove('hidden'); joy.style.left = t.clientX + 'px'; joy.style.top = t.clientY + 'px'; knob.style.transform = ''; }
  }
}, { passive: false });
canvas.addEventListener('touchmove', e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    const s = touches[t.identifier]; if (!s) continue;
    const dx = t.clientX - s.x, dy = t.clientY - s.y; s.x = t.clientX; s.y = t.clientY; s.moved += Math.abs(dx) + Math.abs(dy);
    if (s.kind === 'look') look(dx * 1.6, dy * 1.6);
    else {
      let jx = t.clientX - s.x0, jy = t.clientY - s.y0; const L = Math.hypot(jx, jy), max = 50;
      if (L > max) { jx *= max / L; jy *= max / L; }
      knob.style.transform = `translate(${jx}px,${jy}px)`; move.x = jx / max; move.y = -jy / max;
    }
  }
}, { passive: false });
function endTouch(e) {
  for (const t of e.changedTouches) {
    const s = touches[t.identifier]; if (!s) continue;
    if (s.kind === 'joy') { move.x = move.y = 0; joy.classList.add('hidden'); }
    else if (s.moved < 12 && performance.now() - s.t0 < 300 && G.state === 'play') interact();
    delete touches[t.identifier];
  }
}
canvas.addEventListener('touchend', endTouch); canvas.addEventListener('touchcancel', endTouch);

function interact() {
  if (G.state !== 'play' || !G.target) return;
  audio.init(); audio.resume();
  if (G.target === 'altar') { if (!G.gauntlet) startGauntlet(); return; }
  const l = G.target; const q = G.deck.draw();
  openQuestion(q, l, { count: `ताला ${l.i + 1}/5` });
}
function pauseGame() { if (G.state !== 'play') return; G.state = 'paused'; exitPointer(); show('pause'); }

// ================= buttons =================
const on = (id, fn) => $(id).addEventListener('click', e => { e.stopPropagation(); audio.init(); applyAudio(); fn(); });
on('bContinue', () => startStory(Math.min(save.unlocked, 5)));
on('bRooms', () => {
  const box = $('roomBtns'); box.innerHTML = '';
  ROOMS.forEach((r, i) => {
    const b = document.createElement('button'); b.className = 'btn'; const lockd = i > save.unlocked;
    b.innerHTML = `<span>${lockd ? '🔒' : '🚪'} ${r.name}</span><span style="opacity:.7;font-size:.8em">${r.sub}</span>`; b.disabled = lockd;
    b.addEventListener('click', () => { audio.init(); startStory(i); }); box.appendChild(b);
  });
  show('rooms', true);
});
on('bDaily', startDaily);
on('bHow', () => show('how', true));
on('bSettings', () => { syncSettings(); show('settings', true); });
on('pSettings', () => { syncSettings(); show('settings', true); });
on('bCredits', () => { show('credits', true); loadCredits(); });
on('pResume', () => { hideAll(); G.state = 'play'; });
on('pRestart', () => restartRoom());
on('pMenu', () => toMenu());
on('qHint', useHint);
on('fbNext', afterFeedback);
on('cRetry', () => restartRoom());
on('cMenu', () => toMenu());
on('wMenu', () => toMenu());
on('pausebtn', pauseGame);
$('act').addEventListener('touchstart', e => { e.stopPropagation(); }, { passive: true });
on('act', interact);
async function restartRoom() {
  hideAll(); await fade(1, 'फिर से…');
  if (G.mode === 'daily') { await loadRoom(5); enterPlay(); G.score = 0; }
  else { await loadRoom(G.roomIdx); enterPlay(); }
  await fade(0);
}
function syncSettings() {
  const s = save.settings; $('sSound').textContent = s.sound ? 'चालू' : 'बंद'; $('sVol').value = s.vol; $('sSens').value = s.sens; $('sQual').value = s.quality;
}
on('sSound', () => { save.settings.sound = !save.settings.sound; syncSettings(); applyAudio(); persist(); });
$('sVol').addEventListener('input', e => { save.settings.vol = +e.target.value; applyAudio(); persist(); });
$('sSens').addEventListener('input', e => { save.settings.sens = +e.target.value; persist(); });
$('sQual').addEventListener('change', e => { save.settings.quality = e.target.value; applyQuality(); persist(); });
on('sReset', () => {
  if (!confirm('सारी प्रगति मिटा दें?')) return;
  const st = save.settings; save = JSON.parse(JSON.stringify(DEFAULT_SAVE)); save.settings = st; persist(true); refreshMenu(); toast('प्रगति मिटा दी गई');
});
let creditsLoaded = false;
function loadCredits() {
  if (creditsLoaded) return;
  fetch('./credits.json').then(r => r.json()).then(c => {
    creditsLoaded = true;
    $('credlist').innerHTML = `<p><b>${escapeHTML(c.game)}</b></p>` + c.assets.map(a => `<div><b>${escapeHTML(a.name)}</b><br>${escapeHTML(a.author)} · ${escapeHTML(a.license)}<br><span style="opacity:.7">${escapeHTML(a.source)}</span></div>`).join('') + `<p>${escapeHTML(c.note || '')}</p>`;
  }).catch(() => { $('credlist').textContent = 'क्रेडिट्स लोड नहीं हुए'; });
}
function applyAudio() {
  audio.enabledBySystem = SDK.audioEnabled(); audio.enabledByUser = save.settings.sound; audio.volume = save.settings.vol; audio.applyEnabled();
}
SDK.onAudioChange(enabled => { audio.enabledBySystem = enabled; audio.applyEnabled(); });
function sysPause() {
  G.paused = true; audio.suspend(); persist(true);
  if (G.state === 'play') { G.state = 'paused'; exitPointer(); show('pause'); }
}
function sysResume() { G.paused = false; if (audio.ctx) audio.resume(); clock.getDelta(); }
SDK.onPause(sysPause); SDK.onResume(sysResume);
document.addEventListener('visibilitychange', () => { if (document.hidden) sysPause(); else sysResume(); });
window.addEventListener('error', () => SDK.error());

// ================= simulation =================
const tmpV = new THREE.Vector3();
function collide(p, r) {
  const R = G.room; if (!R) return;
  for (let it = 0; it < 2; it++) for (const c of R.colliders) {
    if (c.disabled) continue;
    const cx = Math.max(c.minX, Math.min(p.x, c.maxX)), cz = Math.max(c.minZ, Math.min(p.z, c.maxZ));
    const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
    if (d2 < r * r) {
      if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; }
      else { // inside box: push out along smallest axis
        const opts = [[c.minX - r - p.x, 0], [c.maxX + r - p.x, 0], [0, c.minZ - r - p.z], [0, c.maxZ + r - p.z]];
        opts.sort((a, b) => Math.abs(a[0] + a[1]) - Math.abs(b[0] + b[1])); p.x += opts[0][0]; p.z += opts[0][1];
      }
    }
  }
}
function updatePlay(dt, t) {
  const R = G.room;
  // movement
  let mx = move.x, my = move.y;
  if (keys.KeyW || keys.ArrowUp) my += 1; if (keys.KeyS || keys.ArrowDown) my -= 1;
  if (keys.KeyA) mx -= 1; if (keys.KeyD) mx += 1;
  if (keys.ArrowLeft) G.yaw += dt * 2; if (keys.ArrowRight) G.yaw -= dt * 2;
  const len = Math.hypot(mx, my); if (len > 1) { mx /= len; my /= len; }
  const speed = 2.7;
  const fx = -Math.sin(G.yaw), fz = -Math.cos(G.yaw), rx = Math.cos(G.yaw), rz = -Math.sin(G.yaw);
  G.pos.x += (fx * my + rx * mx) * speed * dt; G.pos.z += (fz * my + rz * mx) * speed * dt;
  collide(G.pos, 0.33);
  const moving = Math.hypot(mx, my) > 0.1;
  if (moving) { G.bob += dt * 9; G.stepT -= dt; if (G.stepT <= 0) { audio.step(); G.stepT = 0.48; } }
  // interaction target
  G.target = null; let best = 1e9;
  const vx = -Math.sin(G.yaw), vz = -Math.cos(G.yaw);
  const consider = (pos, obj) => {
    const dx = pos.x - G.pos.x, dz = pos.z - G.pos.z, d = Math.hypot(dx, dz);
    if (d > 2.4) return; const dot = (dx * vx + dz * vz) / (d || 1);
    if (dot < 0.5 && d > 0.9) return; if (d < best) { best = d; G.target = obj; }
  };
  if (R.idx === 5) { if (!G.gauntlet) consider(R.altar.pos, 'altar'); }
  else R.locks.forEach(l => { if (l.state === 'locked') consider(l.group.position, l); });
  const act = $('act');
  act.classList.toggle('hidden', !G.target);
  if (G.target) act.textContent = G.target === 'altar' ? (G.mode === 'daily' ? '🌑 दैनिक श्राप शुरू करें' : '💀 अंतिम श्राप का सामना करें') : (G.target.type === 'door' ? '🔓 दरवाज़ा खोलें' : G.target.type === 'chest' ? '🔓 संदूक खोलें' : '📖 किताब खोलें');
  // exit trigger
  if (R.exit.open && G.pos.z < -ROOM_L / 2 + 0.4 && Math.abs(G.pos.x) < 1.3 && R.idx < 5) exitRoom();
}
function updateSpirit(dt, t) {
  const R = G.room; if (!R) return;
  const boss = R.idx === 5;
  const show = boss || G.oil < 100;
  if (!show && G.state !== 'caught') { spirit.visible = false; return; }
  spirit.visible = true;
  spirit.userData.update(t);
  if (G.state === 'caught') {
    // jump scare: spirit fills the view
    camera.getWorldDirection(tmpV); tmpV.y = 0; tmpV.normalize();
    const k = Math.min(1, G.caughtT / 0.25);
    spirit.position.set(camera.position.x + tmpV.x * (0.95 + (1 - k) * 2), -0.85, camera.position.z + tmpV.z * (0.95 + (1 - k) * 2));
    spirit.scale.setScalar(1.15);
    spirit.lookAt(camera.position.x, spirit.position.y, camera.position.z);
    return;
  }
  spirit.scale.setScalar(1);
  // keep a distance that shrinks with oil
  const D = boss && !G.gauntlet ? 7 : 1.9 + 10 * (G.oil / 100);
  const target = tmpV.set(spirit.position.x - G.pos.x, 0, spirit.position.z - G.pos.z);
  let d = target.length() || 1; target.multiplyScalar(1 / d);
  const want = boss && !G.gauntlet ? null : D;
  const sp = G.spiritRush > 0 ? 5 : 0.9;
  if (boss && !G.gauntlet) { spirit.position.lerp(new THREE.Vector3(Math.sin(t * 0.3) * 1.5, 0, -6.5), Math.min(1, dt * 0.8)); }
  else if (d > want) { const step = Math.min(d - want, sp * dt); spirit.position.x -= target.x * step; spirit.position.z -= target.z * step; }
  // stay inside room
  spirit.position.x = Math.max(-ROOM_W / 2 + 0.6, Math.min(ROOM_W / 2 - 0.6, spirit.position.x));
  spirit.position.z = Math.max(-ROOM_L / 2 + 0.6, Math.min(ROOM_L / 2 - 0.4, spirit.position.z));
  spirit.position.y = 0.1 + Math.sin(t * 1.3) * 0.08;
  spirit.lookAt(G.pos.x, spirit.position.y, G.pos.z);
  G.spiritRush = Math.max(0, G.spiritRush - dt);
}
function animateRoom(dt, t) {
  const R = G.room; if (!R) return;
  for (const f of R.flickers) { const n = Math.sin(t * 13 + f.seed) * 0.08 + Math.sin(t * 31 + f.seed * 2) * 0.06 + (Math.random() < 0.01 ? -0.4 : 0); f.light.intensity = f.base * (1 + n); }
  for (const u of R.updaters) u(dt, t);
  let shadowDirty = false;
  for (const l of R.locks) {
    const pulse = 0.35 + 0.25 * Math.sin(t * 4 + l.i);
    l.ring.material.opacity = l.state === 'open' ? 0.25 : pulse + (G.target === l ? 0.3 : 0);
    l.rune.visible = l.state === 'locked'; l.rune.position.y += Math.sin(t * 2 + l.i) * 0.0015;
    if (l.anim > 0 && l.anim < 1) {
      l.anim = Math.min(1, l.anim + dt * 0.9); const e = 1 - Math.pow(1 - l.anim, 3);
      if (l.type === 'door') l.pivot.rotation.y = l.openRot * e;
      else if (l.type === 'chest') l.pivot.rotation.x = l.openRotX * e;
      else { l.pivot.position.y = 1.12 + e * 0.35; l.pivot.rotation.x = -0.35 + e * 0.35; l.pivot.rotation.y = e * Math.PI * 2; }
      l.glow.material.opacity = e * 0.9; l.ring.material.color.setHex(0x40ff70); shadowDirty = true;
    }
    if (l.state === 'open' && l.float) l.pivot.position.y = 1.47 + Math.sin(t * 1.5) * 0.04;
  }
  if (R.exit.open && R.exit.t < 1) { R.exit.t = Math.min(1, R.exit.t + dt * 0.5); const e = 1 - Math.pow(1 - R.exit.t, 3); R.exit.panels.forEach(p => { p.pivot.rotation.y = p.s * e * 1.6; }); shadowDirty = true; }
  if (R.regions) R.regions.forEach((m, i) => { const lit = m.userData.lit ? 1 : 0; m.material.emissiveIntensity += ((lit ? 2.2 + Math.sin(t * 3 + i) * 0.4 : 0.5) - m.material.emissiveIntensity) * Math.min(1, dt * 3); if (lit) m.material.emissive.setHex(0x30c0ff); });
  if (R.gavel && G.state === 'feedback' && G.lastOk) R.gavel.rotation.x = Math.sin(t * 20) * 0.3;
  if (shadowDirty && (Math.floor(t * 20) % 2 === 0)) renderer.shadowMap.needsUpdate = true;
}
function updateCamera(dt, t) {
  const R = G.room;
  if (G.state === 'menu' || G.state === 'boot') {
    G.menuDrift += dt;
    camera.position.set(Math.sin(G.menuDrift * 0.15) * 0.4, 1.55, ROOM_L / 2 + COR_L - 2 - Math.sin(G.menuDrift * 0.1) * 1.2);
    camera.rotation.set(0.12 + Math.sin(G.menuDrift * 0.2) * 0.03, Math.sin(G.menuDrift * 0.12) * 0.15, 0, 'YXZ');
    lantern.visible = false;
  } else {
    const bobY = Math.sin(G.bob) * 0.035, bobX = Math.cos(G.bob * 0.5) * 0.02;
    const sh = G.shake > 0 ? (Math.random() - 0.5) * G.shake * 0.25 : 0; G.shake = Math.max(0, G.shake - dt);
    camera.position.set(G.pos.x + bobX + sh, 1.6 + bobY + sh, G.pos.z);
    camera.rotation.set(G.pitch, G.yaw, 0, 'YXZ');
    lantern.visible = G.state !== 'caught';
    const portrait = window.innerHeight > window.innerWidth;
    lantern.position.set(portrait ? 0.16 : 0.3, (portrait ? -0.36 : -0.31) + bobY * 0.5, portrait ? -0.62 : -0.55); lantern.scale.setScalar(portrait ? 0.55 : 0.75);
    lantern.rotation.z = Math.sin(G.bob * 0.5) * 0.08;
  }
  // lantern light follows oil
  const oil = G.state === 'menu' ? 70 : G.oil, k = oil / 100;
  const fl = 1 + Math.sin(t * 11) * 0.05 + Math.sin(t * 23.7) * 0.04 + (Math.random() < 0.02 * (1 - k) ? -0.5 : 0);
  lanternLight.position.copy(lantern.position).add(new THREE.Vector3(0, 0.05, 0));
  if (G.state === 'caught') { lanternLight.color.setHex(0xff2a10); lanternLight.intensity = (Math.random() < 0.5 ? 14 : 3) * Math.max(0, 1 - G.caughtT * 0.6); }
  else { lanternLight.color.setHex(0xffa04a); lanternLight.intensity = (3 + 14 * k) * fl; }
  lanternLight.distance = 4 + 10 * k;
  lantern.userData.fl.scale.set(0.035 * (0.4 + k), 0.07 * (0.4 + k) * fl, 1);
  lantern.userData.glassM.emissiveIntensity = 0.3 + 1.5 * k;
  scene.fog.density = 0.035 + 0.06 * (1 - k);
  postMat.uniforms.uVig.value = 0.3 + 0.65 * (1 - k);
  postMat.uniforms.uRed.value = G.state === 'caught' ? 1 : Math.max(0, (0.5 - k)) * 1.2;
  if (R && G.winT > 0) { G.winT += dt; R.group.children.forEach(o => { if (o.isHemisphereLight) { o.intensity = Math.min(2.5, 0.35 + G.winT * 0.6); o.color.setHex(0xffd8a0); } }); spirit.visible = G.winT < 1.2; spirit.position.y += dt * 1.5; scene.fog.density = Math.max(0.01, 0.08 - G.winT * 0.03); }
}

// ================= loop =================
let firstFrame = false;
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, clock.getDelta());
  if (G.paused) return;
  const t = clock.elapsedTime;
  if (G.state === 'play' && G.room && !G.building) updatePlay(dt, t);
  if (G.state === 'question' && G.qTimerMax > 0 && !G.qAnswered) {
    G.qTimer -= dt; $('timerfill').style.width = Math.max(0, G.qTimer / G.qTimerMax * 100) + '%';
    if (G.qTimer <= 0) answer(-1);
  }
  if (G.state === 'caught') G.caughtT += dt;
  if (G.room) { animateRoom(dt, t); updateSpirit(dt, t); }
  updateCamera(dt, t);
  audio.update(dt, G.oil, ['play', 'question', 'feedback'].includes(G.state));
  audio.setDroneTension && audio.ctx && audio.setDroneTension(1 - G.oil / 100);
  postMat.uniforms.uTime.value = t;
  renderer.autoClear = true; renderer.render(scene, camera);
  renderer.autoClear = false; renderer.render(postScene, postCam);
  if (!firstFrame) { firstFrame = true; SDK.firstFrameReady(); }
  if (G.state === 'play') updateHUDThrottled(t);
}
let hudT = 0; function updateHUDThrottled(t) { if (t - hudT > 0.25) { hudT = t; updateHUD(); } }
function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 82 : 68; camera.updateProjectionMatrix();
  postMat.uniforms.uAspect.value = w / h;
}
window.addEventListener('resize', onResize); window.addEventListener('orientationchange', () => setTimeout(onResize, 200));

// ================= boot =================
(async function boot() {
  applyQuality(); onResize();
  requestAnimationFrame(frame); // first (black) frame -> firstFrameReady
  const fontP = document.fonts ? Promise.race([document.fonts.load(`700 40px ${FONT}`), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve();
  await Promise.race([loadSave(), new Promise(r => setTimeout(r, 1500))]);
  applyQuality(); applyAudio();
  G.state = 'menu'; refreshMenu(); show('menu');
  await fade(0);
  SDK.gameReady(); // menu is interactive now
  // background: build the first room behind the menu (lazy, non-blocking)
  await fontP;
  try { await preloadSets(['old_wood_floor', 'damaged_plaster', 'dark_wooden_planks']); if (!G.room && G.state === 'menu') await loadRoom(Math.min(save.unlocked, 5)); } catch (e) { SDK.warn(); }
  window.__game = G; window.__dbg = { startStory, openLock, spirit, camera }; // hooks for automated tests
})();
