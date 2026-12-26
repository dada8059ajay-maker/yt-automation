import * as THREE from 'three';
import './style.css';
import { SDK } from './sdk.js';
import { Audio } from './audio.js';
import { RoomBuilder, ROOMS, ROOM_W, ROOM_L, COR_L, COR_W, buildSpirit, buildLantern, FONT, preloadSets } from './world.js';
import { makeItem, buildTorch, buildCandle, buildKey, ITEM_INFO } from './items.js';
import { buildHub, placeRoom, padLights, PLACES, HALL, PAGES, makePage } from './level.js';
import { setLowModels, setBookDensity } from './models.js';
import { initV4, mergeStatic } from './v4.js';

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
const DEFAULT_SAVE = { v: 2, rooms: [0, 0, 0, 0, 0, 0], done: [0, 0, 0, 0, 0, 0], puz: [0, 0, 0, 0, 0, 0], inv: { keys: 0, torch: 0, candle: 0 }, pages: 0, comp: 0, ach: 0, wrong: [], board: [], stats: { caught: 0, sprint: 0, runCaught: 0 }, tut: 0, out: 0, esc: false, autoQ: null, runT: 0, unlocked: 0, best: 0, coins: 3, stickers: 0, totalCorrect: 0, won: false, daily: {}, settings: { sound: true, vol: 0.8, sens: 1, quality: 'auto' } };
let save = JSON.parse(JSON.stringify(DEFAULT_SAVE));
async function loadSave() {
  const d = await SDK.load();
  if (d && (d.v === 1 || d.v === 2)) {
    save = Object.assign({}, save, d); save.settings = Object.assign({}, DEFAULT_SAVE.settings, d.settings || {});
    if (d.v === 1) { save.v = 2; for (let i = 0; i < 5; i++) if (i < (d.unlocked || 0)) { save.rooms[i] = 255; save.done[i] = 1; } }
    ['rooms', 'done', 'puz'].forEach(k => { if (!Array.isArray(save[k]) || save[k].length !== 6) save[k] = [0, 0, 0, 0, 0, 0]; });
    save.inv = Object.assign({ keys: 0, torch: 0, candle: 0 }, save.inv || {});
  }
}
let saveTimer = 0;
function persist(now = false) {
  // keep it tiny (<1 KB); prune old daily entries
  const keys = Object.keys(save.daily).sort(); while (keys.length > 14) delete save.daily[keys.shift()];
  if (now) { SDK.save(save); return; }
  clearTimeout(saveTimer); saveTimer = setTimeout(() => SDK.save(save), 400);
}
function quality() { const q = save.settings.quality; return q === 'auto' ? (save.autoQ || (isMobile ? 'med' : 'high')) : q; }
function applyQuality() {
  const q = quality(); const dpr = window.devicePixelRatio || 1;
  renderer.setPixelRatio(V4 ? V4.basePR() : Math.min(dpr, isMobile ? 1.25 : q === 'high' ? 2 : q === 'med' ? 1.5 : 1));
  renderer.shadowMap.enabled = q !== 'low'; setLowModels(q === 'low'); setBookDensity(q === 'high' ? 1 : q === 'med' ? 0.6 : 0.38);
  G.post = q !== 'low';
  onResize();
}

// ================= UI =================
const ui = document.getElementById('ui');
ui.innerHTML = `
<div id="hud" class="hidden">
  <div id="topbar"><div id="oilwrap">🏮<div id="oilbar"><div id="oil"></div></div></div>
  <div id="stats"><span id="score">0</span> अंक · 🔥<span id="streak">0</span> · 🪙<span id="coins">0</span><br><span id="locks"></span></div></div>
  <div id="roomname"></div>
  <div id="inv">
    <button class="slot" id="slLantern" data-k="lantern">🏮<i>लालटेन</i></button>
    <button class="slot" id="slTorch" data-k="torch">🔥<b id="nTorch">0</b><i id="tTorch">मशाल</i><span class="burn"><span id="bTorch"></span></span></button>
    <button class="slot" id="slCandle" data-k="candle">🕯️<b id="nCandle">0</b><i id="tCandle">मोमबत्ती</i><span class="burn"><span id="bCandle"></span></span></button>
    <div class="slot info" id="slKey">🔑<b id="nKey">0</b><i>चाबी</i></div>
    <div class="slot info">🏅<b id="nSticker">0</b><i>निशान</i></div>
  </div>
  <div id="lightinfo"></div>
  <button id="pausebtn" aria-label="pause">☰</button>
  <div id="cross"></div>
  <button id="act" class="hidden">🔓 ताला खोलें</button>
  <div id="joy" class="hidden"><div id="knob"></div></div>
  <div id="touchhelp" class="hidden"><span>⬅ बाएँ: चलें</span><span>दाएँ: देखें ➡</span></div>
  <div id="toast"></div>
  <canvas id="compass" width="300" height="30"></canvas>
  <div id="objtext"></div>
  <canvas id="minimap" width="192" height="192"></canvas>
  <div id="hudbtns"><button id="bJournal" aria-label="journal">📖</button><button id="bCrouch" aria-label="crouch">🧎</button></div>
  <div id="stamwrap" class="hidden"><div id="stam"></div></div>
  <div id="achpop"></div>
</div>
<div id="menu" class="panel hidden"><div class="box">
  <h1>अंधेरी लाइब्रेरी<small>HSSC का श्राप</small></h1>
  <p class="menu-hint">रात के 3:15 बजे… पुरानी लाइब्रेरी में आप कैद हैं। हर बंद दरवाज़ा सिर्फ़ सही उत्तर से खुलेगा। गलत उत्तर पर आत्मा पास आएगी।</p>
  <button class="btn red" id="bContinue">▶ खेल शुरू करें</button>
  <button class="btn" id="bRooms">🚪 कमरा चुनें</button>
  <button class="btn" id="bDaily">🌑 दैनिक श्राप (आज के 10 प्रश्न)</button>
  <button class="btn" id="bJournalM">📖 डायरी · गलत उत्तर · रिकॉर्ड</button>
  <div class="row"><button class="btn small" id="bHow">❓ कैसे खेलें</button><button class="btn small" id="bSettings">⚙ सेटिंग्स</button><button class="btn small" id="bCredits">📜 क्रेडिट्स</button></div>
  <p class="menu-hint" id="menuStats"></p>
</div></div>
<div id="rooms" class="panel hidden"><div class="box roomlist"><h2>कमरा चुनें</h2><div id="roomBtns"></div><button class="btn" data-back>↩ वापस</button></div></div>
<div id="how" class="panel hidden"><div class="box"><h2>कैसे खेलें</h2>
  <p>📱 मोबाइल: बाएँ हिस्से में उँगली रखकर चलें, दाएँ हिस्से में स्वाइप करके देखें। लाल निशान वाले ताले के पास जाकर <b>"ताला खोलें"</b> दबाएँ (या दाएँ हिस्से पर टैप करें)।</p>
  <p>💻 कंप्यूटर: WASD/तीर से चलें, माउस से देखें (क्लिक करें), E से ताला खोलें, 1-4 से उत्तर, H से 50-50।</p>
  <p>🏮 गलत उत्तर पर लालटेन का तेल घटता है, अंधेरा बढ़ता है और आत्मा पास आती है। तेल खत्म = पकड़े गए!</p>
  <p>🔥 लगातार 3 सही उत्तर पर 1 संकेत सिक्का 🪙 मिलता है। 🪙 से 50-50 (दो गलत विकल्प हटाएँ)।</p>
  <p>🧰 संदूक, 📖 किताबें और 🚪 अलमारियाँ सही उत्तर से खुलती हैं — अंदर चाबी, मशाल, मोमबत्ती, तेल, निशान या संकेत सिक्का मिलता है।</p>
  <p>🔥 मशाल 90 सेकंड, 🕯️ मोमबत्ती 60 सेकंड जलती है — ऊपर के खाने पर टैप करके जलाएँ (कंप्यूटर: Q)। बुझते ही अंधेरा बढ़ जाता है।</p>
  <p>🔒 बड़े दरवाज़े पर 3 ताले हैं: हर ताले के लिए 1 चाबी + 1 सही उत्तर। तीनों खुलें तो दरवाज़ा खुलेगा। अंत में तहखाने में 10 प्रश्नों का अंतिम श्राप!</p>
  <p>🏛 मुख्य हॉल से सभी कमरों तक पैदल जाएँ — किसी भी क्रम में। खुले ताले, चाबियाँ और पूरे कमरे हमेशा सहेजे रहते हैं; आप कभी भी आ-जा सकते हैं।</p>
  <p>⛓ पाँचों कमरों की मुहरें (बड़ा दरवाज़ा खोलें) मिलते ही हॉल में तहखाने का लोहे का फाटक खुलेगा।</p>
  <p>👁 हॉल में एक छाया गश्त करती है। उसकी आहट सुनें — दीवार के आलों (छिपने की जगह) में छिपें या 🔥 मशाल जलाएँ, वरना तेल घटेगा।</p>
  <p>📜 8 "श्राप के पन्ने" ढूँढें — कहानी खुलेगी। हर कमरे में एक पहेली (अंगीठियाँ, कम्पास, ज़िलों के पत्थर) एक छिपा संदूक खोलती है।</p>
  <button class="btn" data-back>↩ वापस</button></div></div>
<div id="settings" class="panel hidden"><div class="box"><h2>सेटिंग्स</h2>
  <div class="row"><span>🔊 आवाज़</span><button class="btn small" id="sSound">चालू</button></div>
  <div class="row"><span>वॉल्यूम</span><input type="range" id="sVol" min="0" max="1" step="0.05"></div>
  <div class="row"><span>देखने की गति</span><input type="range" id="sSens" min="0.3" max="2.5" step="0.1"></div>
  <div class="row"><span>📳 कंपन</span><button class="btn small" id="sVib">चालू</button></div>
  <div class="row"><span>ग्राफ़िक्स</span><select id="sQual"><option value="auto">स्वचालित</option><option value="low">कम (तेज़)</option><option value="med">मध्यम</option><option value="high">उच्च</option></select></div>
  <p class="menu-hint" id="qualInfo"></p><p class="menu-hint">"कम" = तेज़ (परछाइयाँ, धूल, कोहरा, फ़िल्म-इफ़ेक्ट बंद)। बदलाव खेल दोबारा खोलने पर पूरी तरह लागू होगा।</p>
  <button class="btn red" id="sReset">🗑 प्रगति मिटाएँ</button>
  <button class="btn" data-back>↩ वापस</button></div></div>
<div id="credits" class="panel hidden"><div class="box"><h2>क्रेडिट्स</h2><div id="credlist">लोड हो रहा है…</div><button class="btn" data-back>↩ वापस</button></div></div>
<div id="pause" class="panel hidden"><div class="box"><h2>⏸ रुका हुआ</h2>
  <button class="btn red" id="pResume">▶ जारी रखें</button><button class="btn" id="pRestart">↻ कमरे के दरवाज़े पर लौटें</button>
  <button class="btn" id="pMap">🗺 नक्शा</button><button class="btn" id="pJournal">📖 डायरी</button><button class="btn" id="pSettings">⚙ सेटिंग्स</button><button class="btn" id="pMenu">🏠 मुख्य मेनू</button></div></div>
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
<div id="page" class="panel hidden"><div class="box parch"><h2 id="pgTitle"></h2><p id="pgText"></p><p class="menu-hint" id="pgCount"></p><button class="btn red" id="pgClose">✔ आगे बढ़ें</button></div></div>
<div id="map" class="panel hidden"><div class="box mapbox"><h2>🗺 नक्शा</h2><canvas id="fullmap"></canvas><p class="menu-hint" id="mapinfo"></p><p class="menu-hint">✓ हरा = पूरा कमरा · पीला घेरा = अगला लक्ष्य · तीर = आप</p><button class="btn red" id="mapClose">↩ खेल में लौटें</button></div></div>
<div id="journal" class="panel hidden"><div class="box jbox"><h2>📖 डायरी</h2><div id="jtabs"><button data-t="quest">🎯 लक्ष्य</button><button data-t="lore">📜 पन्ने</button><button data-t="wrong">❌ गलत उत्तर</button><button data-t="ach">🏆 उपलब्धि</button><button data-t="board">📊 रिकॉर्ड</button></div><div id="jbody"></div><button class="btn red" id="jClose">↩ वापस</button></div></div>
<div id="tut" class="panel hidden"><div class="box parch"><h2 id="tutTitle"></h2><p id="tutText"></p><p class="menu-hint" id="tutStep"></p><button class="btn red" id="tutNext">आगे ▶</button><button class="btn small" id="tutSkip">छोड़ें</button></div></div>
<div id="riddle" class="panel hidden"><div class="box parch"><h2 id="rdTitle"></h2><div id="rdText"></div><button class="btn red" id="rdAnswer">🗝 उत्तर दें</button><button class="btn small" id="rdLater">बाद में</button></div></div>
<div id="cine" class="hidden"><div class="bar top"></div><div class="bar bot"></div><div id="cineText"></div><button class="btn small" id="cineSkip">छोड़ें ⏭</button></div>
<div id="flash"></div>
<div id="fade"></div>`;
const $ = id => document.getElementById(id);
const panels = ['menu', 'rooms', 'how', 'settings', 'credits', 'pause', 'q', 'fb', 'caught', 'win', 'page', 'map', 'journal', 'tut', 'riddle'];
let panelStack = [];
function show(id, push = false) {
  if (push) { const cur = panels.find(p => !$(p).classList.contains('hidden')); if (cur) panelStack.push(cur); } else panelStack = [];
  panels.forEach(p => $(p).classList.toggle('hidden', p !== id));
}
function hideAll() { panels.forEach(p => $(p).classList.add('hidden')); panelStack = []; }
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => { const prev = panelStack.pop() || 'menu'; panels.forEach(p => $(p).classList.toggle('hidden', p !== prev)); }));
let toastT = 0;
window.__toastUntil = 0;
function toast(msg, sec = 2.6) { const t = $('toast'), h = $('hud'); const a = $('achpop'); if (a) a.classList.remove('show'); t.textContent = msg; t.classList.add('show'); h && h.classList.add('busy'); window.__toastUntil = performance.now() + sec * 1000; clearTimeout(toastT); toastT = setTimeout(() => { t.classList.remove('show'); h && h.classList.remove('busy'); }, sec * 1000); }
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
  gauntlet: null, shake: 0, spiritRush: 0, caughtT: 0, menuDrift: 0, building: false, winT: 0,
  inv: { keys: 0, torch: 0, candle: 0, active: 'lantern', burn: { torch: 0, candle: 0 } }, pops: [], keyAnims: []
};
const BURN = { torch: 90, candle: 60 };
const builder = new RoomBuilder(quality());
const spirit = buildSpirit(); spirit.visible = false; scene.add(spirit);
const lantern = buildLantern(); camera.add(lantern);
const lanternLight = new THREE.PointLight(0xffa04a, 2.5, 10, 2); camera.add(lanternLight);
const handTorch = buildTorch(true); handTorch.visible = false; camera.add(handTorch);
const handCandle = buildCandle(true); handCandle.visible = false; camera.add(handCandle);


const Z = { hub: null, rooms: [], building: {}, active: -1, ghost: null, pages: [], scareT: 25, doorSlamDone: {} };
G.decks = [];
const ROOM_ORDER = [0, 3, 1, 4, 2, 5];
const PL_PER_ROOM = 5;
async function ensureHub() {
  if (Z.hub) return Z.hub;
  if (!Z.hubP) Z.hubP = (async () => {
    builder.quality = quality();
    const H = await buildHub(quality()); try { H.v4merged = mergeStatic(H); } catch (e) { console.info('merge', e); } lowFx(H.group); scene.add(H.group); Z.hub = H;
    H.pages.forEach(p => { if (save.pages & (1 << p.id)) p.obj.visible = false; Z.pages.push(p); });
    // the patrolling ghost of the hall (no gore: a shadow with ember eyes)
    const gh = buildSpirit(); gh.position.set(10, 0, 0); scene.add(gh);
    Z.ghost = { obj: gh, dir: -1, x: 10, z: 0, speed: 1.05, spot: 0, stepT: 0, cool: 0, wait: 0, chase: 0 };
    H.group.updateMatrixWorld(true); renderer.shadowMap.needsUpdate = true;
    refreshGate();
    return H;
  })();
  return Z.hubP;
}
function ensureRoom(idx) {
  if (Z.rooms[idx]) return Promise.resolve(Z.rooms[idx]);
  if (Z.building[idx]) return Z.building[idx];
  Z.building[idx] = (async () => {
    builder.quality = quality();
    const [R, qs] = await Promise.all([builder.build(idx), idx === 5 ? null : getBank(ROOMS[idx].file)]);
    if (idx !== 5) G.decks[idx] = new Deck(qs.length ? qs : await getBank('boss'));
    padLights(R, PL_PER_ROOM);
    placeRoom(R, idx); applyRoomSave(R);
    // lore page for this room sits at the end of the passage behind the big door (boss: beside the altar)
    const pid = idx === 5 ? 7 : 2 + idx;
    if (pid < 8 && !(idx === 5 && false)) {
      const lp = idx === 5 ? new THREE.Vector3(1.4, 1.1, -2) : R.passageEnd.clone().add(new THREE.Vector3(0, 0, 0.4));
      const pg = makePage(pid, R.group, lp.x, lp.y, lp.z); pg.room = idx; R.group.updateMatrixWorld(true); pg.obj.getWorldPosition(pg.wpos);
      if (save.pages & (1 << pid)) pg.obj.visible = false; Z.pages.push(pg);
    }
    try { R.v4merged = mergeStatic(R); } catch (e) { console.info('merge', e); }
    lowFx(R.group); R.group.visible = false; scene.add(R.group); Z.rooms[idx] = R;
    refreshGate();
    return R;
  })();
  return Z.building[idx];
}
async function buildAllRooms(first) {
  const order = [first].concat(ROOM_ORDER.filter(i => i !== first));
  for (const i of order) { try { await ensureRoom(i); } catch (e) { console.info('room build failed', i, e); SDK.warn(); } }
}
// restore opened locks / finished rooms from the save (no animation)
function applyRoomSave(R) {
  const mask = save.rooms[R.idx] || 0;
  R.locks.forEach((l, i) => {
    if (!l || !(mask & (1 << i))) return;
    l.state = 'open'; l.popped = true; l.glow.material.opacity = 0.45; l.ring.material.color.setHex(0x40ff70);
    if (l.type === 'padlock') { l.done = true; l.pt = 99; const P = l.pad; P.pivot.position.y = -1.42; P.pivot.rotation.set(Math.PI / 2, 0, 1.4); P.key.visible = true; }
    else { l.anim = 1; if (l.gapCol) l.gapCol.disabled = true; if (l.type === 'door') l.pivot.rotation.y = l.openRot; else if (l.type === 'chest') l.pivot.rotation.x = l.openRotX; else l.book.userData.setOpen(1); }
  });
  const n = R.locks.filter(x => x && x.state === 'open').length;
  if (R.regions) for (let k = 0; k < n && k < R.regions.length; k++) R.regions[k].userData.lit = 1;
  const pads = R.locks.filter(x => x && x.type === 'padlock' && x.done).length;
  R.exit.sigils.forEach((sg, i) => sg.material.color.setHex(i < pads ? 0x40ff70 : 0x551010));
  if (save.done[R.idx] && R.exit.chain) { R.exit.open = true; R.exit.col.disabled = true; R.exit.t = 1; R.exit.chain.visible = false; R.exit.panels.forEach(p => { p.pivot.rotation.y = p.s * 1.65; }); }
  if (R.puzzle && save.puz[R.idx]) solvePuzzle(R, true);
}
function lowFx(g) { if (quality() === 'low') g.traverse(o => { if (o.userData && o.userData.fx) o.visible = false; }); }
function setActive(idx) {
  if (Z.active === idx || !Z.rooms[idx]) return;
  if (Z.active >= 0 && Z.rooms[Z.active]) Z.rooms[Z.active].group.visible = false;
  Z.active = idx; const R = Z.rooms[idx]; R.group.visible = true; G.room = R; G.roomIdx = idx; G.deck = G.decks[idx] || null;
  renderer.shadowMap.needsUpdate = true;
}
function zoneOf(p) {
  if (p.z > HALL.z0 - 0.05 && p.z < HALL.z1 + 0.05 && p.x > HALL.x0 && p.x < HALL.x1) return -1;
  if (p.z <= HALL.z0 - 0.05 && p.z > HALL.z0 - 1.6 && Math.abs(Math.abs(p.x) - 7.5) < 1.2) return -1; // alcoves
  if (p.z >= HALL.z1 + 0.05 && p.z < HALL.z1 + 1.6 && Math.abs(Math.abs(p.x) - 7.5) < 1.2) return -1;
  for (let i = 0; i < 6; i++) { const R = Z.rooms[i]; if (R && p.x >= R.bounds.minX && p.x <= R.bounds.maxX && p.z >= R.bounds.minZ && p.z <= R.bounds.maxZ) return i; }
  return -1;
}
function bossOpen() { return save.done.slice(0, 5).every(Boolean); }
function refreshGate() {
  const H = Z.hub; if (!H) return;
  const gd = H.doors[5]; if (gd && gd.seals) gd.seals.forEach((s, k) => s.material.color.setHex(save.done[k] ? 0x40ff80 : 0x401010));
  H.doors.forEach((d, i) => { if (d.tick) d.tick.visible = !!save.done[i]; });
}
function roomDone(i) { return !!save.done[i]; }
function respawnTo(idx) {
  // idx = -1 -> hall spawn; else just outside that room's door in the hall
  if (idx < 0 || !Z.hub) { const H = Z.hub; G.pos.copy(H.spawn); G.yaw = H.spawnYaw; G.pitch = 0; return; }
  const p = PLACES[idx]; G.pos.set(p.x, 1.6, p.s < 0 ? HALL.z0 + 2.2 : HALL.z1 - 2.2); G.yaw = p.s < 0 ? 0 : Math.PI; G.pitch = 0;
}
// ================= HUD =================
function updateHUD() {
  $('oil').style.width = Math.max(0, G.oil) + '%';
  $('score').textContent = G.score; $('streak').textContent = G.streak; $('coins').textContent = save.coins;
  const R = G.room;
  if (!R) return;
  if (G.mode === 'outside' && OUTC.O) { const O = OUTC.O; $('roomname').textContent = O.gateOpen > 0 ? 'गाँव की गली — भोर की ओर' : 'हवेली का आँगन — चाँदनी रात'; $('roomname').textContent += ` · दीये ${O.solved}/4`; updateInv(); return; }
  const inHub = Z.zone === -1 && G.mode !== 'daily';
  $('roomname').textContent = G.mode === 'daily' ? '🌑 दैनिक श्राप · ' + istDateKey() : inHub ? `मुख्य हॉल · मुहरें ${save.done.slice(0, 5).filter(Boolean).length}/5 · 📜 ${popcount(save.pages)}/8` : `${R.def.name} — ${R.def.sub}` + (roomDone(R.idx) ? ' ✓' : '');
  if (inHub) { $('locks').textContent = bossOpen() ? '⛓ तहखाने का फाटक खुला है!' : `🚪 किसी भी कमरे में जाएँ · 🔑 ${G.inv.keys}`; updateInv(); return; }
  if (G.mode === 'daily' || R.idx === 5) $('locks').textContent = G.gauntlet ? `प्रश्न ${Math.min(G.gauntlet.i + 1, G.gauntlet.qs.length)}/${G.gauntlet.qs.length}` : 'वेदी तक जाएँ'; if (G.gauntlet) $('roomname').textContent += ' · ' + $('locks').textContent;
  else { const n = R.locks.filter(l => l.type === 'padlock' && l.state === 'open').length; $('locks').textContent = R.exit.open ? '🚪 बड़ा दरवाज़ा खुला!' : `🔒 बड़े ताले: ${n}/3 · 🔑 ${G.inv.keys}`; $('roomname').textContent += R.exit.open ? ' · 🚪 खुला' : ` · 🔒 ${n}/3`; }
  updateInv();
}
function popcount(n) { let c = 0; while (n) { c += n & 1; n >>= 1; } return c; }
function saveInv() { save.inv = { keys: G.inv.keys, torch: G.inv.torch, candle: G.inv.candle }; persist(); }
function updateInv() {
  const I = G.inv;
  $('nTorch').textContent = I.torch; $('nCandle').textContent = I.candle; $('nKey').textContent = I.keys; $('nSticker').textContent = save.stickers || 0;
  for (const k of ['lantern', 'torch', 'candle']) $('sl' + k[0].toUpperCase() + k.slice(1)).classList.toggle('on', I.active === k);
  $('slTorch').classList.toggle('empty', !I.torch && !I.burn.torch); $('slCandle').classList.toggle('empty', !I.candle && !I.burn.candle);
  $('slKey').classList.toggle('has', I.keys > 0);
  $('bTorch').style.width = (I.burn.torch / BURN.torch * 100) + '%'; $('bCandle').style.width = (I.burn.candle / BURN.candle * 100) + '%';
  $('tTorch').textContent = I.burn.torch > 0 ? Math.ceil(I.burn.torch) + 's' : 'मशाल'; $('tCandle').textContent = I.burn.candle > 0 ? Math.ceil(I.burn.candle) + 's' : 'मोमबत्ती';
  const a = I.active; $('lightinfo').textContent = a === 'lantern' ? `🏮 लालटेन · तेल ${Math.round(G.oil)}%` : `${a === 'torch' ? '🔥 मशाल' : '🕯️ मोमबत्ती'} जल रही है · ${Math.ceil(I.burn[a])} सेकंड`;
  $('lightinfo').classList.toggle('low', a !== 'lantern' && I.burn[a] < 10); $('lightinfo').classList.toggle('show', a !== 'lantern' || G.oil < 25);
}
function setLight(k, quiet) {
  const I = G.inv;
  if (k === 'lantern') { I.active = 'lantern'; updateInv(); return; }
  if (I.burn[k] <= 0) {
    if (I[k] <= 0) { if (!quiet) toast(k === 'torch' ? '🔥 मशाल नहीं है — संदूक/अलमारी खोलकर ढूँढें' : '🕯️ मोमबत्ती नहीं है — संदूक/अलमारी खोलकर ढूँढें'); return; }
    I[k]--; I.burn[k] = BURN[k]; audio.ignite(); saveInv();
    if (!quiet) toast(k === 'torch' ? '🔥 मशाल जली — 90 सेकंड तेज़ रोशनी' : '🕯️ मोमबत्ती जली — 60 सेकंड रोशनी', 2);
  }
  I.active = k; updateInv();
}
function cycleLight() { const order = ['lantern', 'torch', 'candle']; const I = G.inv; for (let j = 1; j <= 3; j++) { const k = order[(order.indexOf(I.active) + j) % 3]; if (k === 'lantern' || I.burn[k] > 0 || I[k] > 0) { setLight(k); return; } } }
function burnLights(dt) {
  const I = G.inv, a = I.active; if (a === 'lantern') return;
  I.burn[a] = Math.max(0, I.burn[a] - dt);
  if (I.burn[a] <= 0) {
    audio.ignite();
    if (I[a] > 0) { setLight(a, true); toast(a === 'torch' ? '🔥 मशाल बुझी — नई मशाल जलाई' : '🕯️ मोमबत्ती बुझी — नई जलाई', 2.2); }
    else { I.active = 'lantern'; toast(a === 'torch' ? '🔥 मशाल बुझ गई… अंधेरा बढ़ गया' : '🕯️ मोमबत्ती बुझ गई… अंधेरा बढ़ गया', 2.6); }
    updateInv();
  }
}
// ---------- collectibles popping out of containers ----------
function spawnItems(l) {
  const list = l.items || []; if (!list.length || !l.itemOrigin) return;
  const side = new THREE.Vector3(1, 0, 0).applyQuaternion(l.group.quaternion);
  list.forEach((kind, j) => {
    const obj = makeItem(kind); obj.visible = false; obj.scale.setScalar(0.01);
    const o = l.itemOrigin.clone().addScaledVector(side, (j - (list.length - 1) / 2) * 0.38);
    G.room.group.add(obj); G.pops.push({ kind, obj, origin: o, t: -j * 0.45, sound: false });
  });
}
function collectItem(kind) {
  const I = G.inv; audio.pickup();
  const msg = {
    key: '🔑 चाबी मिली! बड़े दरवाज़े के ताले में लगाएँ',
    torch: '🔥 मशाल मिली! (90 सेकंड) — 🔥 खाने पर टैप करें',
    candle: '🕯️ मोमबत्ती मिली! (60 सेकंड)',
    oil: '🛢️ लालटेन में तेल भरा: +30%',
    sticker: '🏅 श्राप-निशान मिला! (संग्रह में जुड़ गया)',
    coin: '🪙 संकेत सिक्का मिला! (50-50 के लिए)'
  }[kind];
  if (kind === 'key') I.keys++;
  else if (kind === 'torch') { I.torch++; if (I.active === 'lantern') setLight('torch', true); }
  else if (kind === 'candle') { I.candle++; if (I.active === 'lantern' && !I.torch) setLight('candle', true); }
  else if (kind === 'oil') G.oil = Math.min(100, G.oil + 30);
  else if (kind === 'sticker') { save.stickers = (save.stickers || 0) + 1; persist(); }
  else if (kind === 'coin') { if (save.coins < 9) save.coins++; persist(); }
  toast(msg, 2.4); saveInv(); updateHUD();
  const slot = kind === 'key' ? 'slKey' : kind === 'torch' ? 'slTorch' : kind === 'candle' ? 'slCandle' : null;
  if (slot) { const el = $(slot); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
const _cv = new THREE.Vector3(), _fw = new THREE.Vector3();
function updatePops(dt, t) {
  for (let i = G.pops.length - 1; i >= 0; i--) {
    const p = G.pops[i]; p.t += dt; if (p.t < 0) continue;
    const o = p.obj; o.visible = true; if (!p.sound) { p.sound = true; audio.pop(); }
    o.userData.update(t, 1);
    if (p.t < 0.6) { const k = p.t / 0.6, e = 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2); o.scale.setScalar(Math.max(0.01, e)); o.position.copy(p.origin); o.position.y += (1 - Math.pow(1 - k, 3)) * 0.55; o.rotation.y = k * 6; }
    else if (p.t < 2.0) { o.scale.setScalar(1); o.position.copy(p.origin); o.position.y += 0.55 + Math.sin((p.t - 0.6) * 4) * 0.04; o.rotation.y += dt * 2.2; }
    else if (p.t < 2.55) {
      const k = (p.t - 2.0) / 0.55, e = k * k;
      camera.getWorldPosition(_cv); camera.getWorldDirection(_fw); _cv.addScaledVector(_fw, 0.5); _cv.y -= 0.3; G.room.group.worldToLocal(_cv);
      if (!p.from) p.from = o.position.clone();
      o.position.lerpVectors(p.from, _cv, e); o.scale.setScalar(1 - 0.75 * e); o.rotation.y += dt * 8;
    } else {
      collectItem(p.kind); G.room.group.remove(o);
      o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { const ms = Array.isArray(m.material) ? m.material : [m.material]; ms.forEach(mm => { if (mm.map && !mm.map.userData.shared) mm.map.dispose(); mm.dispose(); }); } });
      G.pops.splice(i, 1);
    }
  }
}

// ================= flow =================
async function startStory(idx, toRoomDoor = false) {
  audio.init(); applyAudio();
  if (save.won && !save.esc && !toRoomDoor) { G.score = G.score || 0; return OUTC.go(false); }
  hideAll(); await fade(1, 'अंधेरा गहरा रहा है…');
  G.mode = 'story'; G.score = G.score || 0;
  const I = G.inv; I.keys = save.inv.keys | 0; I.torch = save.inv.torch | 0; I.candle = save.inv.candle | 0; I.burn.torch = 0; I.burn.candle = 0; I.active = 'lantern';
  G.oil = 100; G.streak = 0; G.gauntlet = null; G.pops = []; G.winT = 0; G.ending = null;
  await ensureHub();
  const first = toRoomDoor ? idx : nearestUnfinished();
  await ensureRoom(first); setActive(first);
  if (toRoomDoor) respawnTo(idx); else respawnTo(-1);
  Z.zone = zoneOf(G.pos);
  enterPlay(); await fade(0);
  buildAllRooms(first);
  if (!popcount(save.pages)) setTimeout(() => toast('📜 हॉल में एक पुराना पन्ना चमक रहा है… पढ़ें', 3.5), 1200);
  else toast(toRoomDoor ? `${ROOMS[idx].name} का दरवाज़ा` : 'मुख्य हॉल — कोई भी कमरा चुनें', 3);
}
function nearestUnfinished() { for (const i of ROOM_ORDER) if (i < 5 && !save.done[i]) return i; return bossOpen() ? 5 : 0; }
async function startDaily() {
  audio.init(); applyAudio();
  hideAll(); await fade(1, 'आज का श्राप जाग रहा है…');
  const banks = await Promise.all(ALL_FILES.map(getBank));
  const key = istDateKey(); const seed = parseInt(key.replace(/-/g, ''), 10);
  const pool = banks.flat().slice().sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const qs = shuffle(pool, mulberry32(seed)).slice(0, 10);
  G.mode = 'daily'; G.score = 0; G.oil = 100; G.gauntlet = null; G.winT = 0; G.ending = null;
  await ensureHub(); await ensureRoom(5); setActive(5);
  const R = Z.rooms[5]; G.pos.copy(R.wentry); G.yaw = PLACES[5].s < 0 ? 0 : Math.PI; G.pitch = 0; Z.zone = 5;
  G.dailyQs = qs;
  enterPlay(); await fade(0);
  toast('दैनिक श्राप: वेदी के पास जाकर 10 प्रश्न शुरू करें', 3.5);
  buildAllRooms(5);
}
function enterPlay() { G.state = 'play'; $('hud').classList.remove('hidden'); $('touchhelp').classList.toggle('hidden', !isTouch); audio.mix(G.mode === 'outside' ? 'outside' : 'room'); updateHUD(); V4.startProbe(); if (G.mode !== 'daily') V4.tutorial(false); }
function toMenu() {
  if (G.mode === 'outside') OUTC.leave();
  hideAll(); G.state = 'menu'; $('hud').classList.add('hidden'); exitPointer();
  refreshMenu(); show('menu');
}
function refreshMenu() {
  const nd = save.done.filter(Boolean).length + popcount(save.rooms.reduce((a, b) => a | b, 0));
  $('bContinue').textContent = nd > 0 ? `▶ जारी रखें (मुहरें ${save.done.slice(0, 5).filter(Boolean).length}/5)` : '▶ खेल शुरू करें';
  const d = save.daily[istDateKey()];
  $('menuStats').textContent = `सर्वश्रेष्ठ: ${save.best} अंक · कुल सही: ${save.totalCorrect}` + (d !== undefined ? ` · आज का श्राप: ${d}/10` : '') + (save.stickers ? ` · 🏅 निशान: ${save.stickers}` : '') + (save.won ? ' · 🌅 श्राप तोड़ा' : '');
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
  show('q'); audio.mix('question');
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
  if (V4) V4.onAnswer(q, ok);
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
  G.state = 'play'; audio.mix(G.mode === 'outside' ? 'outside' : 'room');
  if (G.qLock && G.qLock.outside) { OUTC.answered(G.qLock, G.lastOk); updateHUD(); return; }
  if (G.lastOk && G.qLock) openLock(G.qLock);
  updateHUD();
}
function openLock(l) {
  const R = G.room;
  l.state = 'open'; save.rooms[R.idx] = (save.rooms[R.idx] || 0) | (1 << l.i); persist();
  if (l.type === 'padlock') { G.inv.keys = Math.max(0, G.inv.keys - 1); saveInv(); l.pt = 0.0001; l.pad.key.visible = true; audio.keyTurn(); }
  else { l.anim = 0.0001; if (l.type === 'book') audio.pageFlip(5); else audio.creak(); if (l.gapCol) l.gapCol.disabled = true; }
  const n = R.locks.filter(x => x.state === 'open').length;
  if (R.regions && R.regions[n - 1]) R.regions[n - 1].userData.lit = 1;
  const pn = R.locks.filter(x => x.type === 'padlock' && x.state === 'open').length;
  if (l.type === 'padlock') toast(pn >= 3 ? '🔓 तीसरा ताला खुल रहा है…' : `🔓 बड़ा ताला खुला! बाकी: ${3 - pn}`, 2);
  else toast({ door: '🚪 दरवाज़ा खुला — अंदर कुछ चमक रहा है!', chest: '🧰 संदूक खुला — कुछ निकल रहा है!', book: '📖 किताब खुली — सुराग पढ़ें!' }[l.type], 2);
  if (V4) V4.event('lock');
  updateHUD();
}
function openExit() {
  const R = G.room; if (R.exit.open) return;
  R.exit.open = true; R.exit.col.disabled = true; R.exit.chainT = 0.0001;
  save.done[R.idx] = 1; save.unlocked = Math.max(save.unlocked, save.done.filter(Boolean).length); if (G.score > save.best) save.best = G.score; SDK.sendScore(save.best); persist(true); refreshGate(); if (V4) V4.event('room');
  setTimeout(() => { audio.bigCreak(); toast(bossOpen() ? '⛓ पाँचों मुहरें मिल गईं! हॉल में तहखाने का लोहे का फाटक खुल गया' : `🏅 ${R.def.name} पूरा! मुहर मिली (${save.done.slice(0, 5).filter(Boolean).length}/5) — पीछे के गलियारे में पन्ना पढ़ें, फिर हॉल से दूसरे कमरे में जाएँ`, 4.5); }, 700);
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
    save.won = true; save.unlocked = 6; if (V4) V4.event('boss');
    $('winTitle').textContent = '🌅 भोर हो गई… श्राप टूट गया!';
    $('winText').innerHTML = `खिड़कियों से सुबह की पहली किरण आई और आत्मा धुएँ में बदलकर गायब हो गई।<br>आप लाइब्रेरी से आज़ाद हैं — और HSSC के लिए और भी तैयार!<br><br>अंतिम अंक: <b>${G.score}</b>`;
    audio.win(); G.winT = 0.0001;
  }
  if (G.score > save.best) save.best = G.score;
  SDK.sendScore(save.best); persist(true);
  if (g.daily) { G.state = 'win'; setTimeout(() => show('win'), 200); } else { G.state = 'transition'; G.winT = 0.0001; hideAll(); setTimeout(() => OUTC.go(true), 2600); }
}
function caught() {
  G.state = 'caught'; G.caughtT = 0; audio.scream(); exitPointer(); if (V4) V4.event('caught');
  const f = $('flash'); f.style.transition = 'none'; f.style.opacity = 0.9; f.style.background = '#600';
  requestAnimationFrame(() => { f.style.transition = 'opacity .8s'; f.style.opacity = 0; });
  if (G.gauntlet && G.gauntlet.daily) {
    const key = istDateKey(); save.daily[key] = Math.max(save.daily[key] || 0, G.gauntlet.correct); persist();
  }
  if (G.score > save.best) { save.best = G.score; SDK.sendScore(save.best); persist(); }
  $('caughtInfo').textContent = G.mode === 'daily' ? `आज के श्राप में सही: ${G.gauntlet ? G.gauntlet.correct : 0}/10` : 'खुले ताले, चाबियाँ और पन्ने सुरक्षित हैं — आप हॉल में फिर से जागेंगे।';
  setTimeout(() => { if (G.state === 'caught') show('caught'); }, 1500);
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
  else if (G.state === 'play') { if (e.code === 'KeyE' || e.code === 'Enter' || e.code === 'Space') interact(); if (e.code === 'Escape' || e.code === 'KeyP') pauseGame(); if (e.code === 'KeyQ') cycleLight(); if (e.code === 'KeyM') V4.openMap(); if (e.code === 'KeyJ') V4.openJournal('quest'); if (e.code === 'KeyC' || e.code === 'ControlLeft') V4.toggleCrouch(); }
  else if ((G.state === 'map' && (e.code === 'KeyM' || e.code === 'Escape')) || (G.state === 'journal' && (e.code === 'KeyJ' || e.code === 'Escape'))) backToPlay();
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
      let jx = t.clientX - s.x0, jy = t.clientY - s.y0; const L = Math.hypot(jx, jy), max = 50; move.run = L > max * 1.45; joy.classList.toggle('run', move.run);
      if (L > max) { jx *= max / L; jy *= max / L; }
      knob.style.transform = `translate(${jx}px,${jy}px)`; move.x = jx / max; move.y = -jy / max;
    }
  }
}, { passive: false });
function endTouch(e) {
  for (const t of e.changedTouches) {
    const s = touches[t.identifier]; if (!s) continue;
    if (s.kind === 'joy') { move.x = move.y = 0; move.run = false; joy.classList.add('hidden'); }
    else if (s.moved < 12 && performance.now() - s.t0 < 300 && G.state === 'play') interact();
    delete touches[t.identifier];
  }
}
canvas.addEventListener('touchend', endTouch); canvas.addEventListener('touchcancel', endTouch);

function interact() {
  if (G.state !== 'play' || !G.target) return;
  audio.init(); audio.resume();
  if (G.target === 'altar') { if (!G.gauntlet) startGauntlet(); return; }
  if (G.target.page) { readPage(G.target.page); return; }
  if (G.target.door) { const d = G.target.door; if (d.boss && !bossOpen()) { toast(`⛓ फाटक बंद है — पाँचों कमरों की मुहरें चाहिए (${save.done.slice(0, 5).filter(Boolean).length}/5)`, 3); audio.tick(); } else toast('कमरा तैयार हो रहा है…', 1.5); return; }
  if (G.target.puzzle) { usePuzzle(G.target); return; }
  if (G.target.shrine) { OUTC.open(G.target.shrine); return; }
  const l = G.target;
  if (l.type === 'padlock' && G.inv.keys <= 0) { toast('🔑 पहले चाबी ढूँढें — संदूकों और किताब में चाबियाँ छिपी हैं', 3); audio.tick(); return; }
  if (!G.deck) { toast('प्रश्न लोड हो रहे हैं…', 1.5); return; }
  const q = G.deck.draw();
  openQuestion(q, l, { count: l.type === 'padlock' ? `बड़ा ताला ${l.i - 4}/3 · 🔑 चाबी + सही उत्तर` : { door: 'अलमारी का दरवाज़ा', chest: 'संदूक', book: 'जंजीर वाली किताब' }[l.type] });
}
function pauseGame() { if (G.state !== 'play') return; G.state = 'paused'; exitPointer(); show('pause'); }

// ================= buttons =================
const on = (id, fn) => $(id).addEventListener('click', e => { e.stopPropagation(); audio.init(); applyAudio(); fn(); });
on('bContinue', () => startStory(0, false));
on('bJournalM', () => V4.openJournal('quest'));
on('pMap', () => { hideAll(); G.state = 'play'; V4.openMap(); });
on('pJournal', () => { V4.openJournal('quest'); });
on('mapClose', () => backToPlay());
on('jClose', () => { if (G.state === 'journal') backToPlay(); else { const prev = panelStack.pop() || 'menu'; panels.forEach(p => $(p).classList.toggle('hidden', p !== prev)); } });
document.querySelectorAll('#jtabs button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); V4.openJournal(b.dataset.t); }));
on('tutNext', () => V4.tutNext(false)); on('tutSkip', () => V4.tutNext(true));
on('rdAnswer', () => OUTC.ask()); on('rdLater', () => backToPlay());
on('sVib', () => { save.settings.vib = save.settings.vib === false; persist(); syncSettings(); if (save.settings.vib) V4.vib(80); });
$('minimap').addEventListener('click', e => { e.stopPropagation(); V4.openMap(); });
$('minimap').addEventListener('touchstart', e => { e.stopPropagation(); }, { passive: true });
for (const id of ['bJournal', 'bCrouch']) $(id).addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
on('bJournal', () => { if (G.state === 'play') V4.openJournal('quest'); });
on('bCrouch', () => { if (G.state === 'play') V4.toggleCrouch(); });
function backToPlay() { hideAll(); G.state = 'play'; updateHUD(); }
on('pgClose', () => { hideAll(); G.state = 'play'; updateHUD(); });
on('bRooms', () => {
  const box = $('roomBtns'); box.innerHTML = '';
  ROOMS.forEach((r, i) => {
    const b = document.createElement('button'); b.className = 'btn'; const lockd = i === 5 && !bossOpen();
    b.innerHTML = `<span>${lockd ? '🔒' : save.done[i] ? '✅' : '🚪'} ${r.name}</span><span style="opacity:.7;font-size:.8em">${r.sub}</span>`; b.disabled = lockd;
    b.addEventListener('click', () => { audio.init(); startStory(i, true); }); box.appendChild(b);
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
for (const k of ['lantern', 'torch', 'candle']) { const el = $('sl' + k[0].toUpperCase() + k.slice(1)); el.addEventListener('touchstart', e => e.stopPropagation(), { passive: true }); on(el.id, () => { if (G.state === 'play') setLight(k); }); }
$('act').addEventListener('touchstart', e => { e.stopPropagation(); }, { passive: true });
on('act', interact);
function readPage(pg) {
  const P = PAGES[pg.id]; pg.obj.visible = false; save.pages |= (1 << pg.id); persist(); audio.pageFlip(3);
  $('pgTitle').textContent = P.t; $('pgText').textContent = P.b; $('pgCount').textContent = `श्राप के पन्ने: ${popcount(save.pages)}/8`;
  G.state = 'reading'; exitPointer(); show('page');
  if (popcount(save.pages) === 8) { save.coins = Math.min(9, save.coins + 2); persist(); }
  if (V4) V4.event('page');
}
function solvePuzzle(R, silent) {
  const P = R.puzzle; if (P.solved) return; P.solved = true;
  if (P.kind === 'braziers') { P.braz.forEach(b => { b.lit = true; b.fl.visible = true; }); P.light.intensity = 30; }
  if (P.kind === 'compass') { P.comp.position.set(0, 1.03, -1.25); P.comp.visible = true; P.socket.material.color.setHex(0x60ff90); }
  if (P.kind === 'stones') { P.plinths.forEach((p, k) => setStone(P, k, P.answer[k])); }
  const b = R.bonus; if (!b) return;
  if (silent || save.puz[R.idx] > 1) { b.state = 'open'; b.anim = 1; b.popped = true; b.pivot.rotation.x = b.openRotX; b.glow.material.opacity = 0.4; b.ring.visible = false; b.rune.visible = false; return; }
  b.state = 'open'; b.anim = 0.0001; b.rune.visible = false; audio.creak(); audio.unlock();
  save.puz[R.idx] = 2; persist(); if (V4) V4.event('puzzle');
  toast('✨ पहेली हल! छिपा हुआ संदूक खुल रहा है…', 3);
}
function setStone(P, k, name) {
  P.names[k] = name; const lb = P.plinths[k].lb; const old = lb.material.map;
  const c = document.createElement('canvas'); c.width = 256; c.height = 110; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 52px ${FONT}`; g.fillStyle = '#ffd890'; g.shadowColor = '#000'; g.shadowBlur = 6; g.fillText(name, 128, 58);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; lb.material.map = t; lb.material.needsUpdate = true; if (old) old.dispose();
}
function usePuzzle(o) {
  const R = G.room, P = o.puzzle; audio.init();
  if (P.kind === 'braziers') {
    const b = P.braz[o.idx]; if (b.lit) return;
    if (G.inv.active !== 'torch') { toast('🔥 पहले मशाल जलाएँ (ऊपर 🔥 खाने पर टैप करें)', 3); audio.tick(); return; }
    const need = P.braz.map(x => x.year).sort((a, c) => a - c)[P.order.length];
    b.lit = true; b.fl.visible = true; P.order.push(b.year); audio.braz(o.wpos.x, 1, o.wpos.z); P.light.intensity = 10 * P.order.length;
    if (b.year !== need) {
      setTimeout(() => { P.braz.forEach(x => { x.lit = false; x.fl.visible = false; }); P.order = []; P.light.intensity = 0; audio.whisper3d(o.wpos.x, 1.5, o.wpos.z, 0.7); toast('💨 गलत क्रम! आत्मा ने अंगीठियाँ बुझा दीं — युद्धों का सही क्रम सोचो', 3.5); }, 700);
      return;
    }
    if (P.order.length === 3) { save.puz[R.idx] = 1; persist(); solvePuzzle(R); }
    else toast(`🔥 ${b.year} — सही! अगली अंगीठी…`, 2);
    return;
  }
  if (P.kind === 'compass') {
    if (o.idx === 0) { P.has = true; P.comp.visible = false; audio.pickup(); toast('🧭 पीतल का कम्पास मिला! इसे नक्शे की मेज़ पर उत्तर के निशान पर रखें', 3.5); return; }
    if (o.idx === 1 && P.has) { P.has = false; save.puz[R.idx] = 1; persist(); solvePuzzle(R); }
    return;
  }
  if (P.kind === 'stones') {
    const cur = P.names[o.idx], opts = P.options; setStone(P, o.idx, opts[(opts.indexOf(cur) + 1) % opts.length]); audio.thunk();
    if (P.names.every((n, k) => n === P.answer[k])) { save.puz[R.idx] = 1; persist(); solvePuzzle(R); }
  }
}
async function restartRoom() {
  hideAll(); await fade(1, 'फिर से…');
  G.oil = 100; G.streak = 0; G.gauntlet = null; G.spiritRush = 0; G.shake = 0; G.pops = [];
  if (G.mode === 'outside') { OUTC.respawn(); }
  else if (G.mode === 'daily') { G.score = 0; const R = Z.rooms[5]; G.pos.copy(R.wentry); G.yaw = PLACES[5].s < 0 ? 0 : Math.PI; }
  else if (G.state === 'caught' || Z.zone === -1) respawnTo(-1);
  else { const R = Z.rooms[Z.active]; G.pos.copy(R.wspawn); G.yaw = PLACES[Z.active].s < 0 ? 0 : Math.PI; G.pitch = 0; }
  if (Z.ghost) { Z.ghost.x = 18; Z.ghost.chase = 0; Z.ghost.spot = 0; }
  spirit.position.set(G.pos.x, 0, G.pos.z + 12);
  enterPlay(); await fade(0);
}
function syncSettings() {
  const s = save.settings; $('sVib').textContent = s.vib === false ? 'बंद' : 'चालू'; $('qualInfo').textContent = s.quality === 'auto' ? `स्वचालित: अभी "${{ low: 'कम', med: 'मध्यम', high: 'उच्च' }[quality()]}"` + (save.autoFps ? ` (मापा गया ${save.autoFps} FPS)` : ' — पहली बार खेलते समय FPS मापकर चुना जाएगा') : ''; $('sSound').textContent = s.sound ? 'चालू' : 'बंद'; $('sVol').value = s.vol; $('sSens').value = s.sens; $('sQual').value = s.quality;
}
on('sSound', () => { save.settings.sound = !save.settings.sound; syncSettings(); applyAudio(); persist(); });
$('sVol').addEventListener('input', e => { save.settings.vol = +e.target.value; applyAudio(); persist(); });
$('sSens').addEventListener('input', e => { save.settings.sens = +e.target.value; persist(); });
$('sQual').addEventListener('change', e => { save.settings.quality = e.target.value; if (e.target.value === 'auto') { save.autoQ = null; save.autoFps = 0; } applyQuality(); persist(); syncSettings(); });
on('sReset', () => {
  if (!confirm('सारी प्रगति मिटा दें?')) return;
  const st = save.settings; save = JSON.parse(JSON.stringify(DEFAULT_SAVE)); save.settings = st; persist(true); refreshMenu(); toast('प्रगति मिटा दी गई'); setTimeout(() => location.reload(), 600);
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
function* allColliders() {
  if (G.mode === 'outside' && OUTC.O) { yield* OUTC.O.colliders; return; }
  if (Z.hub) { yield* Z.hub.colliders; }
  for (const R of Z.rooms) if (R && Math.abs(G.pos.x - (R.bounds.minX + R.bounds.maxX) / 2) < 14 && (Z.zone === R.idx || Math.abs(G.pos.z) < 8)) yield* R.wcol;
}
function collide(p, r) {
  if (!Z.hub) return;
  for (let it = 0; it < 2; it++) for (const c of allColliders()) {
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
  const speed = 2.7 * V4.speedMul(Math.hypot(mx, my) > 0.1, dt);
  const fx = -Math.sin(G.yaw), fz = -Math.cos(G.yaw), rx = Math.cos(G.yaw), rz = -Math.sin(G.yaw);
  G.pos.x += (fx * my + rx * mx) * speed * dt; G.pos.z += (fz * my + rz * mx) * speed * dt;
  collide(G.pos, 0.33);
  if (G.mode === 'outside') { OUTC.update(dt, t, mx, my); return; }
  updateZones(dt, t);
  const moving = Math.hypot(mx, my) > 0.1;
  if (moving) { const run = V4.sprintT > 0 && !V4.tired && speed > 3; G.bob += dt * (run ? 12 : V4.crouch ? 6 : 9); G.stepT -= dt * (run ? 1.5 : V4.crouch ? 0.6 : 1); if (G.stepT <= 0) { audio.step(); G.stepT = 0.48; } }
  // interaction target
  G.target = null; let best = 1e9;
  const vx = -Math.sin(G.yaw), vz = -Math.cos(G.yaw);
  const consider = (pos, obj) => {
    const dx = pos.x - G.pos.x, dz = pos.z - G.pos.z, d = Math.hypot(dx, dz);
    if (d > 2.4) return; const dot = (dx * vx + dz * vz) / (d || 1);
    if (dot < 0.5 && d > 0.9) return; const sc = d + (1 - dot) * 3; if (sc < best) { best = sc; G.target = obj; }
  };
  if (Z.zone === 5 && R.idx === 5) { if (!G.gauntlet && R.altar.wpos) consider(R.altar.wpos, 'altar'); }
  else if (Z.zone >= 0 && Z.zone === R.idx) { R.locks.forEach(l => { if (l && l.state === 'locked' && l.wpos) consider(l.wpos, l); }); (R.interacts || []).forEach(o => { if (o.label()) consider(o.wpos, o); }); }
  for (const pg of Z.pages) if (pg.obj.visible && (pg.room === undefined || (pg.room === Z.zone && (pg.room === 5 || roomDone(pg.room))))) consider(pg.wpos, { page: pg });
  if (Z.zone === -1 && Z.hub) Z.hub.doors.forEach(d => { if (d.open < 0.05 && (d.boss ? !bossOpen() : !Z.rooms[d.idx])) consider(new THREE.Vector3(d.x, 1, d.z), { door: d }); });
  const act = $('act');
  act.classList.toggle('hidden', !G.target);
  if (G.target && (G.target.page || G.target.door || G.target.puzzle)) act.textContent = G.target.page ? '📜 पन्ना पढ़ें' : G.target.door ? (G.target.door.boss ? '⛓ फाटक बंद' : '⏳ तैयार हो रहा है') : G.target.label();
  else if (G.target) act.textContent = G.target === 'altar' ? (G.mode === 'daily' ? '🌑 दैनिक श्राप शुरू करें' : '💀 अंतिम श्राप का सामना करें') : (G.target.type === 'padlock' ? (G.inv.keys > 0 ? '🔑 चाबी लगाएँ' : '🔒 चाबी चाहिए') : G.target.type === 'door' ? '🚪 दरवाज़ा खोलें' : G.target.type === 'chest' ? '🧰 संदूक खोलें' : '📖 किताब खोलें');
  updateGhost(dt, t); updateScares(dt, t);
  audio.setListener(G.pos.x, 1.6, G.pos.z, G.yaw);
}
function updateZones(dt, t) {
  const H = Z.hub; if (!H) return;
  const z = zoneOf(G.pos);
  if (z !== Z.zone) {
    Z.zone = z;
    if (z >= 0) {
      setActive(z); const R = Z.rooms[z];
      if (!Z.doorSlamDone[z] && !roomDone(z)) { Z.doorSlamDone[z] = 1; setTimeout(() => { const d = H.doors[z]; if (Z.zone === z && d) { d.slam = 1.4; audio.slam(d.x, 1.5, d.z); G.shake = 0.35; V4.vib(70); toast('🚪 धड़ाम! पीछे दरवाज़ा बंद हो गया…', 2.2); } }, 1800); }
      toast(`${R.def.name}: ${R.def.sub}` + (roomDone(z) ? ' ✓' : ''), 2.4);
      if (z === 4) setTimeout(() => audio.gavel(), 500);
      if (z === 5 && G.mode !== 'daily') setTimeout(() => toast('वेदी के पास जाएँ… अंतिम श्राप इंतज़ार कर रहा है', 3.5), 2200);
    } else toast('मुख्य हॉल', 1.4);
    updateHUD();
  }
  // which room should be loaded/visible: the one whose door is nearest while in the hall
  if (z === -1) {
    let best = -1, bd = 1e9; PLACES.forEach((p, i) => { const d = Math.abs(G.pos.x - p.x) + (Math.sign(G.pos.z || 1) === p.s ? 0 : 3); if (d < bd && Z.rooms[i]) { bd = d; best = i; } });
    if (best >= 0 && Math.abs(G.pos.x - PLACES[best].x) < 6) setActive(best);
  }
  // auto doors
  H.doors.forEach(d => {
    const near = Math.hypot(G.pos.x - d.x, G.pos.z - d.z) < 3.4 || (Z.zone === d.idx && Math.hypot(G.pos.x - d.x, G.pos.z - d.z) < 9);
    const allowed = Z.rooms[d.idx] && (!d.boss || bossOpen());
    if (d.slam > 0) { d.slam -= dt; d.want = 0; } else d.want = near && allowed ? 1 : 0;
    const sp = d.slam > 0 ? 6 : 1.6; const prev = d.open;
    d.open += Math.sign(d.want - d.open) * Math.min(Math.abs(d.want - d.open), dt * sp);
    if (prev !== d.open) {
      const e = d.open < 0.5 ? 2 * d.open * d.open : 1 - Math.pow(-2 * d.open + 2, 2) / 2;
      d.panels.forEach(p => { p.pivot.rotation.y = p.s * e * 1.55; });
      if (d.bolt) d.bolt.visible = d.open < 0.1;
      if (prev === 0 && d.open > 0 && d.slam <= 0) { if (d.boss) audio.bigCreak(); else audio.creak(); }
      if (Math.floor(t * 10) % 3 === 0) renderer.shadowMap.needsUpdate = true;
    }
    d.col.disabled = d.open > 0.6;
  });
}
// ---- the hall ghost: patrols, hunts you if you are seen in weak light; hide in alcoves or hold a torch ----
const _gv = new THREE.Vector3();
function hidden() { const H = Z.hub; return H && H.hides.some(h => G.pos.x > h.minX && G.pos.x < h.maxX && G.pos.z > h.minZ - 0.1 && G.pos.z < h.maxZ + 0.1); }
function updateGhost(dt, t) {
  const gh = Z.ghost; if (!gh) return; const o = gh.obj;
  o.visible = G.mode !== 'daily' && !G.ending; if (!o.visible) return;
  o.userData.update(t);
  const inHall = Z.zone === -1, hide = hidden(), torch = G.inv.active === 'torch';
  const dx = G.pos.x - gh.x, dz = G.pos.z - gh.z, d = Math.hypot(dx, dz);
  const facing = gh.dir; const sees = inHall && !hide && d < 6.5 * V4.sightMul() && (d < 2.2 * V4.sightMul() || (dx * facing > 0 && Math.abs(dz) < 3.6));
  gh.cool = Math.max(0, gh.cool - dt);
  if (sees && torch && gh.cool <= 0) { gh.dir = -Math.sign(dx || 1); gh.chase = 0; gh.cool = 3; toast('🔥 मशाल की रोशनी से छाया पीछे हट गई!', 2); audio.whisper3d(gh.x, 1.6, gh.z, 0.6); }
  else if (sees && !torch && gh.cool <= 0) { if (!gh.chase) { audio.whisper3d(gh.x, 1.6, gh.z, 0.8); toast('👁 छाया ने आपको देख लिया! आले में छिपें या मशाल जलाएँ', 2.6); } gh.chase = 3; }
  if (gh.chase > 0.5 && hide) V4.event('hidefromghost');
  if (gh.chase > 0 && (!inHall || hide)) gh.chase -= dt * 2; else if (gh.chase > 0) gh.chase -= dt * 0.3;
  let sp = gh.speed;
  if (gh.chase > 0 && inHall && !hide) {
    sp = 1.9; const k = Math.min(1, sp * dt / (d || 1)); gh.x += dx * k; gh.z += dz * k; gh.dir = Math.sign(dx || 1);
    G.oil = Math.max(0, G.oil - dt * 7); G.spiritRush = 0.3;
    if (d < 1.0) { G.oil = Math.max(0, G.oil - 30); G.shake = 0.6; audio.scream(); V4.vib([60, 30, 120]); gh.x = G.pos.x > 0 ? -20 : 20; gh.z = 0; gh.chase = 0; gh.cool = 6; toast('😱 छाया आपसे टकराई! तेल −30', 2.4); if (G.oil <= 0) caught(); }
  } else {
    gh.z += (0 - gh.z) * Math.min(1, dt * 0.8);
    if (gh.wait > 0) gh.wait -= dt; else { gh.x += gh.dir * sp * dt; if (Math.abs(gh.x) > 21) { gh.x = Math.sign(gh.x) * 21; gh.dir *= -1; gh.wait = 2.5; } }
  }
  o.position.set(gh.x, 0.1 + Math.sin(t * 1.3) * 0.08, gh.z);
  _gv.set(gh.x + gh.dir * 2, o.position.y, gh.z + (gh.chase > 0 ? dz * 0.3 : 0)); o.lookAt(_gv);
  gh.stepT -= dt; if (gh.stepT <= 0) { gh.stepT = gh.chase > 0 ? 0.42 : 0.75; if (d < 16) audio.ghostStep(gh.x, 0.2, gh.z); }
  if (Math.random() < dt * 0.04 && d < 14) audio.whisper3d(gh.x, 1.7, gh.z, 0.35);
}
// ---- occasional scripted scares: a book falls from a shelf, candles gutter ----
const fallBooks = [];
function updateScares(dt, t) {
  Z.scareT -= dt;
  if (Z.scareT <= 0 && G.state === 'play' && Z.zone >= 0 && G.room) {
    Z.scareT = 45 + Math.random() * 40;
    const R = G.room; const fwd = new THREE.Vector3(-Math.sin(G.yaw), 0, -Math.cos(G.yaw));
    const p = G.pos.clone().addScaledVector(fwd, 2.5); p.x += (Math.random() - 0.5) * 1.5; p.y = 2.4;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.05), new THREE.MeshStandardMaterial({ color: 0x5a1a12, roughness: 0.8 }));
    b.position.copy(p); b.castShadow = true; scene.add(b); fallBooks.push({ m: b, v: 0, r: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6), life: 6, landed: false });
    audio.bookFall(p.x, 1.2, p.z); R.flickers.forEach(f => { f.dip = 1.2; }); V4.vib(40);
  }
  for (let i = fallBooks.length - 1; i >= 0; i--) {
    const f = fallBooks[i]; f.life -= dt;
    if (!f.landed) { f.v += 9.8 * dt; f.m.position.y -= f.v * dt; f.m.rotation.x += f.r.x * dt; f.m.rotation.z += f.r.z * dt; if (f.m.position.y <= 0.03) { f.m.position.y = 0.03; f.m.rotation.set(-Math.PI / 2, f.m.rotation.y, 0); f.landed = true; G.shake = 0.15; } }
    if (f.life <= 0) { scene.remove(f.m); f.m.geometry.dispose(); f.m.material.dispose(); fallBooks.splice(i, 1); }
  }
}
function updateSpirit(dt, t) {
  const R = G.room; if (!R) return;
  if (G.mode === 'outside' && G.state !== 'caught') { OUTC.spirit(dt, t); return; }
  const boss = R.idx === 5;
  const show = (boss || G.oil < 100) && Z.zone === R.idx && !G.ending;
  if (!show && G.state !== 'caught') { spirit.visible = false; spirit.position.set(G.pos.x, 0, G.pos.z + 12); return; }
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
  if (boss && !G.gauntlet) { spirit.position.lerp(R.group.localToWorld(new THREE.Vector3(Math.sin(t * 0.3) * 1.5, 0, -6.5)), Math.min(1, dt * 0.8)); }
  else if (d > want) { const step = Math.min(d - want, sp * dt); spirit.position.x -= target.x * step; spirit.position.z -= target.z * step; }
  // stay inside room
  const B = R.inner; spirit.position.x = Math.max(B.minX, Math.min(B.maxX, spirit.position.x)); spirit.position.z = Math.max(B.minZ, Math.min(B.maxZ, spirit.position.z));
  spirit.position.y = 0.1 + Math.sin(t * 1.3) * 0.08;
  spirit.lookAt(G.pos.x, spirit.position.y, G.pos.z);
  G.spiritRush = Math.max(0, G.spiritRush - dt);
}
function flick(list, t, dt) { for (const f of list) { const n = Math.sin(t * 13 + f.seed) * 0.08 + Math.sin(t * 31 + f.seed * 2) * 0.06 + (Math.random() < 0.01 ? -0.4 : 0); if (f.dip > 0) f.dip -= dt; f.light.intensity = f.base * (1 + n) * (f.dip > 0 ? 0.15 + 0.3 * Math.random() : 1); } }
function animateRoom(dt, t) {
  const H = Z.hub; if (H) { flick(H.flickers, t, dt); for (const u of H.updaters) u(dt, t); }
  for (const pg of Z.pages) if (pg.obj.visible) { pg.obj.position.y = pg.base + Math.sin(t * 2 + pg.id) * 0.04; pg.obj.rotation.y = t * 0.6; }
  const R = G.room; if (!R) return;
  flick(R.flickers, t, dt);
  for (const u of R.updaters) u(dt, t);
  let shadowDirty = false;
  const backOut = k => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  for (const l of R.bonus ? R.locks.concat([R.bonus]) : R.locks) {
    if (!l) continue;
    if (l.bonus && l.state === 'sealed') { l.ring.material.opacity = 0.15 + 0.1 * Math.sin(t * 3); continue; }
    const pulse = 0.35 + 0.25 * Math.sin(t * 4 + l.i);
    l.ring.material.opacity = l.state === 'open' ? 0.25 : pulse + (G.target === l ? 0.3 : 0);
    l.rune.visible = l.state === 'locked'; l.rune.position.y += Math.sin(t * 2 + l.i) * 0.0015;
    if (l.type === 'padlock') { if (l.pt > 0) { animPadlock(l, dt); shadowDirty = true; } continue; }
    if (l.anim > 0 && l.anim < 1) {
      const sp = l.type === 'door' ? 0.55 : l.type === 'book' ? 0.42 : 0.8;
      l.anim = Math.min(1, l.anim + dt * sp);
      if (l.type === 'door') { const e = 1 - Math.pow(1 - l.anim, 2.2); l.pivot.rotation.y = l.openRot * e; }
      else if (l.type === 'chest') { const k = Math.min(1, l.anim / 0.6); l.pivot.rotation.x = l.openRotX * backOut(k); l.group.position.y = l.anim < 0.12 ? Math.sin(l.anim * 160) * 0.01 : 0; }
      else l.book.userData.setOpen(l.anim);
      l.glow.material.opacity = Math.min(1, l.anim * 1.6) * 0.9; l.ring.material.color.setHex(0x40ff70); shadowDirty = true;
      const popAt = l.type === 'door' ? 0.5 : l.type === 'chest' ? 0.4 : 0.92;
      if (!l.popped && l.anim >= popAt) { l.popped = true; spawnItems(l); }
    }
    if (l.state === 'open' && l.anim >= 1) l.glow.material.opacity = 0.45 + 0.15 * Math.sin(t * 2 + l.i);
  }
  updatePops(dt, t);
  const ex = R.exit;
  if (ex.chainT > 0 && ex.chain) { ex.chainT += dt; const k = Math.min(1, ex.chainT / 0.8); ex.chain.position.y = 1.55 - 1.5 * k * k; ex.chain.rotation.z = 0.4 * k; if (k >= 1) ex.chain.visible = false; }
  if (ex.open && ex.t < 1 && (ex.chainT || 0) > 0.6) { ex.t = Math.min(1, ex.t + dt * 0.28); const e = ex.t < 0.5 ? 2 * ex.t * ex.t : 1 - Math.pow(-2 * ex.t + 2, 2) / 2; ex.panels.forEach(p => { p.pivot.rotation.y = p.s * e * 1.65; }); shadowDirty = true; }
  if (R.passageLight) R.passageLight.intensity = ex.open ? Math.min(14, (R.passageLight.intensity || 0) + dt * 8) * (1 + Math.sin(t * 13) * 0.05) : 0;
  if (R.regions) R.regions.forEach((m, i) => {
    const lit = m.userData.lit ? 1 : 0; const target = lit ? 1.5 + Math.sin(t * 3 + i) * 0.35 : 0.22;
    m.material.emissiveIntensity += (target - m.material.emissiveIntensity) * Math.min(1, dt * 3);
    m.position.y += ((lit ? 0.04 : 0) - m.position.y) * Math.min(1, dt * 2);
    const lb = m.userData.label; if (lb) { const s0 = lit ? 0.74 + 0.04 * Math.sin(t * 4) : 0.62; lb.scale.set(s0, s0 * 132 / 512, 1); lb.visible = !!lit; }
    if (m.userData.glow) m.userData.glow.material.opacity = lit ? 0.55 + 0.25 * Math.sin(t * 3 + i) : 0;
  });
  if (R.gavel && G.state === 'feedback' && G.lastOk) R.gavel.rotation.x = Math.sin(t * 20) * 0.3;
  if (shadowDirty && (Math.floor(t * 20) % 2 === 0)) renderer.shadowMap.needsUpdate = true;
}
function animPadlock(l, dt) {
  l.pt += dt; const t = l.pt, P = l.pad, key = P.key;
  if (t < 0.5) { const k = t / 0.5; key.position.set(0, 0, 0.32 - 0.25 * (1 - Math.pow(1 - k, 3))); key.rotation.set(Math.PI / 2, 0, 0); }
  else if (t < 0.9) { key.position.z = 0.07; key.rotation.set(Math.PI / 2, (t - 0.5) / 0.4 * Math.PI / 2, 0); }
  else if (t < 1.15) { P.shackle.position.y = 0.06 * Math.min(1, (t - 0.9) / 0.15); P.shackle.rotation.y = Math.min(1, (t - 0.9) / 0.25) * 0.9; l.glow.material.opacity = 0.9; P.brass.emissive.setHex(0x206010); }
  else if (t < 1.9) { const k = (t - 1.15) / 0.75; P.pivot.rotation.z = Math.sin(k * 14) * 0.6 * (1 - k); P.pivot.position.y = -0.04 * k; }
  else if (t < 2.5) { const k = (t - 1.9) / 0.6; P.pivot.position.y = -0.04 - 1.42 * k * k; P.pivot.rotation.z = 1.4 * k; P.pivot.rotation.x = 0.6 * k; l.glow.material.opacity = 0.9 * (1 - k); if (k > 0.97 && !l.thunk) { l.thunk = true; audio.thunk(); } }
  else if (!l.done) {
    l.done = true; P.pivot.position.y = -1.42; P.pivot.rotation.set(Math.PI / 2, 0, 1.4); l.group.position.z += 0.15;
    const R = G.room, pads = R.locks.filter(x => x && x.type === 'padlock'), n = pads.filter(x => x.done).length;
    R.exit.sigils.forEach((sg, i) => sg.material.color.setHex(i < n ? 0x40ff70 : 0x551010));
    if (n >= 3) openExit();
  }
}
function updateCamera(dt, t) {
  const R = G.room;
  if (G.state === 'menu' || G.state === 'boot') {
    G.menuDrift += dt;
    camera.position.set(-19 + Math.sin(G.menuDrift * 0.1) * 2.5, 1.7, Math.sin(G.menuDrift * 0.15) * 0.8);
    camera.rotation.set(0.05 + Math.sin(G.menuDrift * 0.2) * 0.03, -Math.PI / 2 + Math.sin(G.menuDrift * 0.12) * 0.25, 0, 'YXZ');
    lantern.visible = false;
  } else if (G.state === 'ending') { if (G.ending && G.ending.out) OUTC.ending(dt, t); else runEnding(dt, t);
  } else {
    const bobY = Math.sin(G.bob) * 0.035, bobX = Math.cos(G.bob * 0.5) * 0.02;
    const sh = G.shake > 0 ? (Math.random() - 0.5) * G.shake * 0.25 : 0; G.shake = Math.max(0, G.shake - dt);
    camera.position.set(G.pos.x + bobX + sh, V4.eye + bobY + sh, G.pos.z);
    camera.rotation.set(G.pitch, G.yaw, 0, 'YXZ');
    const act = G.inv.active, vis = G.state !== 'caught';
    lantern.visible = vis && act === 'lantern'; handTorch.visible = vis && act === 'torch'; handCandle.visible = vis && act === 'candle';
    const portrait = window.innerHeight > window.innerWidth;
    lantern.position.set(portrait ? 0.16 : 0.3, (portrait ? -0.36 : -0.31) + bobY * 0.5, portrait ? -0.62 : -0.55); lantern.scale.setScalar(portrait ? 0.55 : 0.75);
    lantern.rotation.z = Math.sin(G.bob * 0.5) * 0.08;
    handTorch.position.set(lantern.position.x + 0.03, lantern.position.y - 0.02, lantern.position.z - 0.05); handTorch.scale.setScalar(portrait ? 0.7 : 0.9); handTorch.rotation.set(0.15, 0, -0.25 + lantern.rotation.z);
    handCandle.position.set(lantern.position.x, lantern.position.y - 0.02, lantern.position.z); handCandle.scale.setScalar(portrait ? 0.75 : 0.95); handCandle.rotation.z = lantern.rotation.z;
    if (handTorch.visible) handTorch.userData.update(t, 0.75 + 0.25 * Math.min(1, G.inv.burn.torch / 10));
    if (handCandle.visible) handCandle.userData.update(t, 0.7 + 0.3 * Math.min(1, G.inv.burn.candle / 8));
  }
  // lantern light follows oil
  const oil = G.state === 'menu' ? 70 : G.oil, k = oil / 100;
  const fl = 1 + Math.sin(t * 11) * 0.05 + Math.sin(t * 23.7) * 0.04 + (Math.random() < 0.02 * (1 - k) ? -0.5 : 0);
  lanternLight.position.copy(lantern.position).add(new THREE.Vector3(0, 0.05, 0));
  if (G.state === 'caught') { lanternLight.color.setHex(0xff2a10); lanternLight.intensity = (Math.random() < 0.5 ? 14 : 3) * Math.max(0, 1 - G.caughtT * 0.6); }
  const src = G.state === 'menu' || G.state === 'boot' ? 'lantern' : G.inv.active;
  let bright = k * 0.8;
  if (G.state === 'caught') { /* red strobe above */ }
  else if (src === 'torch') {
    const end = Math.min(1, G.inv.burn.torch / 10) * 0.55 + 0.45, tf = 1 + Math.sin(t * 17) * 0.1 + Math.sin(t * 41.3) * 0.07 + (Math.random() < 0.06 ? -0.15 : 0);
    lanternLight.color.setHex(0xff8a3a); lanternLight.intensity = 24 * end * tf; bright = end;
  } else if (src === 'candle') {
    const end = Math.min(1, G.inv.burn.candle / 8) * 0.5 + 0.5; lanternLight.color.setHex(0xffc070); lanternLight.intensity = 13 * end * fl; bright = 0.75 * end;
  } else { lanternLight.color.setHex(0xffa04a); lanternLight.intensity = (2.5 + 12 * k) * fl; }
  lanternLight.distance = src === 'torch' && G.state !== 'caught' ? 14 : src === 'candle' && G.state !== 'caught' ? 9.5 : 3.5 + 9.5 * k;
  lantern.userData.fl.scale.set(0.035 * (0.4 + k), 0.07 * (0.4 + k) * fl, 1);
  lantern.userData.glassM.emissiveIntensity = 0.3 + 1.5 * k;
  scene.fog.density = G.mode === 'outside' && OUTC.O ? (0.016 + 0.018 * (1 - Math.max(bright, 0))) * (1 - 0.7 * OUTC.O.dawn) : 0.03 + 0.065 * (1 - Math.max(bright, 0));
  postMat.uniforms.uVig.value = 0.3 + 0.65 * (1 - k);
  postMat.uniforms.uRed.value = G.state === 'caught' ? 1 : Math.max(0, (0.5 - k)) * 1.2;
  if (R && G.winT > 0 && !G.ending) { G.winT += dt; R.group.children.forEach(o => { if (o.isHemisphereLight) { o.intensity = Math.min(2.5, 0.35 + G.winT * 0.6); o.color.setHex(0xffd8a0); } }); spirit.visible = G.winT < 1.2; spirit.position.y += dt * 1.5; scene.fog.density = Math.max(0.01, 0.08 - G.winT * 0.03); }
}

// ---- ending cutscene: the clock moves again, dawn breaks, the spirit dissolves ----
const ENDING_LINES = ['घड़ी की सुइयाँ फिर से चलने लगीं…', 'तहखाने में भोर की पहली किरण उतरी।', 'छाया धुएँ में बदलकर बिखर गई।', 'हरिदत्त की आवाज़ आई: "धन्यवाद, विद्यार्थी।"', 'श्राप टूट गया। HSSC की तैयारी जारी रखें!'];
function runEnding(dt, t) {
  const E = G.ending; E.t += dt; const k = E.t; const R = G.room;
  lantern.visible = false; handTorch.visible = false; handCandle.visible = false;
  const rise = Math.min(1, k / 9), e = rise * rise * (3 - 2 * rise);
  camera.position.set(E.from.x, 1.6 + e * 1.6, E.from.z); camera.rotation.set(0.04 + e * 0.12, E.yaw + Math.sin(k * 0.2) * 0.3, 0, 'YXZ');
  spirit.visible = k < 4; if (spirit.visible) { spirit.position.y += dt * 0.6; spirit.scale.setScalar(Math.max(0.01, 1 - k / 4)); }
  if (R) R.group.children.forEach(o => { if (o.isHemisphereLight) { o.intensity = Math.min(3, 0.4 + k * 0.4); o.color.setHex(0xffd8a0); } });
  scene.fog.density = Math.max(0.008, 0.07 - k * 0.012); renderer.toneMappingExposure = 1.45 + Math.min(1.2, k * 0.12);
  const H = Z.hub; if (H && H.clock.mh) { H.clock.mh.rotation.z -= dt * 1.5; H.clock.hh.rotation.z -= dt * 0.125; }
  const li = Math.min(ENDING_LINES.length - 1, Math.floor(k / 2.6)); if ($('cineText').dataset.i !== String(li)) { $('cineText').dataset.i = li; $('cineText').textContent = ENDING_LINES[li]; $('cineText').classList.remove('in'); void $('cineText').offsetWidth; $('cineText').classList.add('in'); }
  if (k > 13.5 && !E.done) { E.done = true; renderer.toneMappingExposure = 1.45; $('cine').classList.add('hidden'); G.state = 'win'; show('win'); }
}
on('cineSkip', () => { if (G.ending) G.ending.t = 13.4; });
// ================= v4: outside world controller (lazy chunk) =================
const OUT_LINES = ['फाटक के पार ठंडी हवा का झोंका आया…', 'पीछे हवेली की खिड़की की रोशनी बुझ गई।', 'खेतों के ऊपर आसमान गुलाबी होने लगा।', 'सड़क के पत्थर पर लिखा था: पानीपत 12 कि.मी.', 'भोर हो गई। आप आज़ाद हैं — और HSSC के लिए तैयार!'];
const OUTC = {
  O: null, P: null, cur: null, scareT: 30, spos: new THREE.Vector3(),
  api() {
    const O = this.O; if (!O) return null; const oz = this.mod.OZ; const me = this;
    return {
      objective() { if (O.solved < 4) { const sh = O.shrines[O.solved]; return { text: `पहेली ${O.solved + 1}/4: ${sh.def.n}`, pos: sh.wpos }; } return { text: 'खुले फाटक से सड़क तक — भोर की ओर', pos: new THREE.Vector3(0, 1, oz + 70) }; },
      mapRects() { const z = G.pos.z - oz; return [
        { k: 'room', x0: -15, x1: 15, z0: oz - 20, z1: oz + 16, name: 'हवेली का आँगन', cur: z < 16, cx: 0, cz: oz - 14 },
        { k: 'cor', x0: -3.4, x1: 3.4, z0: oz + 16, z1: oz + 74, name: 'गाँव की गली', cur: z >= 16 && z < 74, cx: 0, cz: oz + 40 },
        { k: 'room', x0: -40, x1: 40, z0: oz + 74.5, z1: oz + 81.5, name: 'खुली सड़क (भोर)', cur: z >= 74, cx: 0, cz: oz + 78, fill: 'rgba(255,170,90,0.25)' }]; },
      mapMarks() { return O.shrines.map((sh, k) => ({ x: sh.wpos.x, z: sh.wpos.z, c: sh.solved ? '#60e080' : k === O.solved ? '#ffd24a' : '#8a7a6a', n: (sh.solved ? '✓ ' : '') + sh.def.n })); },
      mapBounds() { return { x0: -18, x1: 18, z0: oz - 21, z1: oz + 82 }; },
      mapInfo() { return `🔥 दीये ${O.solved}/4 · ${O.solved < 4 ? 'अगली पहेली: ' + O.shrines[O.solved].def.n : 'फाटक खुला — सड़क की ओर'}`; }
    }; void me;
  },
  async load() {
    if (this.O) return this.O;
    if (!this.P) this.P = (async () => { const m = await import('./outside.js'); const O = await m.buildOutside({ scene, quality, getBank }); await O.loadPool(); this.mod = m; this.O = O; return O; })();
    return this.P;
  },
  async go(fromBoss) {
    audio.init(); applyAudio(); hideAll();
    await fade(1, fromBoss ? 'श्राप कमज़ोर हुआ… वेदी के पीछे एक पुरानी सुरंग खुल गई। पर हवेली अब भी आपको जाने नहीं देगी…' : 'हवेली का आँगन… चाँदनी रात');
    $('cine').classList.add('hidden'); G.ending = null; G.winT = 0;
    try { await ensureHub(); } catch (e) { /* */ }
    let O; try { O = await this.load(); } catch (e) { console.info('outside failed', e); SDK.warn(); toast('बाहर का दृश्य लोड नहीं हुआ'); await fade(0); toMenu(); return; }
    if (Z.hub) Z.hub.group.visible = false; Z.rooms.forEach(R => { if (R) R.group.visible = false; }); if (Z.ghost) Z.ghost.obj.visible = false;
    O.root.visible = true; G.mode = 'outside'; Z.zone = 9;
    if (!G.room) { try { await ensureRoom(5); G.room = Z.rooms[5]; G.roomIdx = 5; } catch (e) { /* */ } }
    scene.fog.color.setHex(0x0a1020); camera.far = 230; camera.updateProjectionMatrix(); renderer.toneMappingExposure = 1.45;
    O.solved = Math.min(4, save.out | 0); O.shrines.forEach((sh, k) => { sh.solved = k < O.solved; });
    if (O.solved >= 4 && O.gateOpen === 0) { O.gateOpen = 0.999; O.gateCol.disabled = true; }
    const I = G.inv; I.keys = save.inv.keys | 0; I.torch = save.inv.torch | 0; I.candle = save.inv.candle | 0; I.active = 'lantern';
    G.oil = 100; G.streak = G.streak || 0; G.gauntlet = null; G.pops = [];
    this.respawn(true); renderer.shadowMap.needsUpdate = true;
    audio.outdoor(true); enterPlay(); await fade(0);
    toast(O.solved >= 4 ? 'फाटक खुला है — सड़क की ओर चलें!' : 'हवेली का आँगन। फाटक पर 4 दीये बुझे हैं… हर पहेली एक दीया जलाएगी', 4);
  },
  respawn(first) {
    const O = this.O; if (!O) return; G.pos.copy(O.spawn); G.yaw = O.spawnYaw; G.pitch = 0;
    if (!first && O.solved > 0) { const sh = O.shrines[Math.min(O.solved, 3)]; G.pos.set(sh.wpos.x, 1.6, sh.wpos.z - 3.5); G.yaw = Math.PI; }
    spirit.position.set(G.pos.x, 0, G.pos.z - 14);
  },
  leave() {
    const O = this.O; if (O) O.root.visible = false; audio.outdoor(false);
    if (Z.hub) Z.hub.group.visible = true; G.mode = 'story'; Z.zone = -1; Z.active = -1;
    scene.fog.color.setHex(0x050302); camera.far = 60; camera.updateProjectionMatrix(); renderer.toneMappingExposure = 1.45;
    if (G.room) { const i = G.room.idx; G.room = null; setActive(i); }
  },
  update(dt, t, mx, my) {
    const O = this.O; if (!O) return;
    G.target = null; const sh = O.shrines[O.solved];
    if (sh && !sh.solved) { const dx = sh.wpos.x - G.pos.x, dz = sh.wpos.z - G.pos.z, d = Math.hypot(dx, dz); const vx = -Math.sin(G.yaw), vz = -Math.cos(G.yaw); if (d < 2.6 && ((dx * vx + dz * vz) / (d || 1) > 0.35 || d < 1.2)) G.target = { shrine: sh }; }
    if (!G.target && O.solved < 4) { // a later shrine: tell the player the order
      O.shrines.forEach((s2, k) => { if (k > O.solved && Math.hypot(s2.wpos.x - G.pos.x, s2.wpos.z - G.pos.z) < 2.2 && !this._told) { this._told = 1; toast(`🕯 पहले "${O.shrines[O.solved].def.n}" की पहेली हल करें`, 2.5); setTimeout(() => { this._told = 0; }, 4000); } });
    }
    const act = $('act'); act.classList.toggle('hidden', !G.target); if (G.target) act.textContent = `🧩 पहेली: ${G.target.shrine.def.n}`;
    // reaching the open road after the gate = true ending
    if (O.gateOpen > 0 && G.pos.z > this.mod.OZ + 64) this.startEnding();
    // scripted scares: a shadow among the trees, the bell rings by itself
    this.scareT -= dt;
    if (this.scareT <= 0) {
      this.scareT = 28 + Math.random() * 30; const fwd = new THREE.Vector3(-Math.sin(G.yaw), 0, -Math.cos(G.yaw));
      const side = Math.random() < 0.5 ? -1 : 1; this.flash = 1.6; this.spos.set(G.pos.x + fwd.x * 13 + fwd.z * side * 5, 0, G.pos.z + fwd.z * 13 - fwd.x * side * 5);
      audio.whisper3d(this.spos.x, 1.6, this.spos.z, 0.7); V4.vib([30, 40, 30]); G.shake = 0.15;
      if (Math.random() < 0.4) setTimeout(() => audio.bell(), 900);
    }
    audio.setListener(G.pos.x, 1.6, G.pos.z, G.yaw);
  },
  spirit(dt, t) {
    spirit.userData.update(t);
    if (this.flash > 0) { this.flash -= dt; spirit.visible = this.flash > 0 && this.flash < 1.4; spirit.position.set(this.spos.x, 0.1, this.spos.z); spirit.lookAt(G.pos.x, 0.1, G.pos.z); return; }
    // otherwise it lurks behind you when the lantern runs low
    const want = 3 + 11 * (G.oil / 100); const show = G.oil < 70 && G.state === 'play';
    if (!show) { spirit.visible = false; spirit.position.set(G.pos.x + Math.sin(G.yaw) * 14, 0, G.pos.z + Math.cos(G.yaw) * 14); return; }
    spirit.visible = true; const dx = spirit.position.x - G.pos.x, dz = spirit.position.z - G.pos.z, d = Math.hypot(dx, dz) || 1;
    const sp = G.spiritRush > 0 ? 5 : 0.8; if (d > want) { const st = Math.min(d - want, sp * dt); spirit.position.x -= dx / d * st; spirit.position.z -= dz / d * st; }
    spirit.position.y = 0.1 + Math.sin(t * 1.3) * 0.08; spirit.lookAt(G.pos.x, spirit.position.y, G.pos.z); G.spiritRush = Math.max(0, G.spiritRush - dt);
  },
  open(sh) {
    const O = this.O; if (!sh.q) sh.q = O.pickQ(sh.i); if (!sh.q) { toast('प्रश्न लोड नहीं हुए'); return; }
    this.cur = sh; const r = this.mod.riddleFor(sh.q, sh.def); sh.r = r;
    $('rdTitle').textContent = `🧩 पहेली ${sh.i + 1}/4 — ${sh.def.n}`;
    $('rdText').innerHTML = r.lines.map((l, k) => `<p${k === 0 ? ' class="menu-hint"' : ''}>${escapeHTML(l)}</p>`).join('') + '<p class="menu-hint">पहेली से उत्तर सोचें, फिर असली HSSC प्रश्न में सही विकल्प चुनें।</p>';
    G.state = 'riddle'; exitPointer(); show('riddle'); audio.whisper(0.25);
  },
  ask() { const sh = this.cur; if (!sh) return; hideAll(); G.state = 'play'; openQuestion(sh.q, { outside: true, sh }, { count: sh.r.hint }); $('qroom').textContent = `🧩 ${sh.def.n}`; },
  answered(lock, ok) {
    const O = this.O, sh = lock.sh;
    if (!ok) { sh.q = null; toast('✖ पहेली अधूरी… अगली बार नई पहेली मिलेगी', 2.4); return; }
    sh.solved = true; O.solved = Math.min(4, O.solved + 1); save.out = O.solved; persist(true); audio.unlock(); audio.ignite && audio.ignite(); V4.event('riddle');
    if (O.solved >= 4) { O.gateOpen = 0.0001; O.gateCol.disabled = true; setTimeout(() => { audio.bigCreak(); G.shake = 0.3; V4.vib([50, 50, 120]); }, 400); toast('🔥 चारों दीये जल उठे! फाटक खुल रहा है — सड़क की ओर भागें, भोर होने वाली है!', 4); }
    else toast(`🔥 दीया जला (${O.solved}/4)! अगली पहेली: ${O.shrines[O.solved].def.n}`, 3);
  },
  startEnding() {
    if (G.state !== 'play') return; const O = this.O;
    save.esc = true; save.won = true; if (G.score > save.best) save.best = G.score; SDK.sendScore(save.best); V4.event('escape');
    const rank = V4.recordRun(); G.runT = 0; save.stats.runCaught = 0; save.out = 0; persist(true);
    G.state = 'ending'; G.ending = { t: 0, out: true, from: G.pos.clone(), yaw: G.yaw, rank }; exitPointer();
    hideAll(); $('hud').classList.add('hidden'); $('cine').classList.remove('hidden'); audio.win(); void O;
  },
  ending(dt, t) {
    const E = G.ending, O = this.O; E.t += dt; const k = E.t;
    lantern.visible = false; handTorch.visible = false; handCandle.visible = false; spirit.visible = false;
    O.dawn = Math.min(1, k / 9); renderer.toneMappingExposure = 1.45 - O.dawn * 0.35;
    const z = E.from.z + Math.min(k, 8) * 1.2; camera.position.set(E.from.x * (1 - Math.min(1, k / 4)), 1.6 + Math.sin(k * 6) * 0.02 * (k < 8 ? 1 : 0), Math.min(z, this.mod.OZ + 75));
    camera.rotation.set(0.02 + O.dawn * 0.08, Math.PI + Math.sin(k * 0.25) * 0.15, 0, 'YXZ');
    const li = Math.min(OUT_LINES.length - 1, Math.floor(k / 2.6)); if ($('cineText').dataset.i !== 'o' + li) { $('cineText').dataset.i = 'o' + li; $('cineText').textContent = OUT_LINES[li]; $('cineText').classList.remove('in'); void $('cineText').offsetWidth; $('cineText').classList.add('in'); }
    if (k > 13.5 && !E.done) {
      E.done = true; $('cine').classList.add('hidden'); G.state = 'win';
      $('winTitle').textContent = '🌅 भोर हो गई… आप आज़ाद हैं!';
      $('winText').innerHTML = `हवेली का फाटक पीछे छूट गया। खेतों के पार सूरज उग आया।<br>अंतिम अंक: <b>${G.score}</b>` + (E.rank ? `<br>📊 इस डिवाइस के रिकॉर्ड में स्थान: <b>#${E.rank}</b>` : '') + `<br><br>📖 डायरी में अपने गलत उत्तर दोहराएँ — परीक्षा में यही काम आएँगे।`;
      show('win');
    }
  }
};
on('cineSkip', () => { if (G.ending && G.ending.out) G.ending.t = Math.max(G.ending.t, 13.4); });
let V4 = null;
// ================= loop =================
let firstFrame = false;
function frame() {
  requestAnimationFrame(frame);
  const rawDt = clock.getDelta(); const dt = Math.min(window.__dtMax || 0.05, rawDt);
  if (G.paused) return;
  const t = clock.elapsedTime;
  if (G.state === 'play' && G.room && Z.hub) { updatePlay(dt, t); burnLights(dt); }
  if (G.state === 'question' && G.qTimerMax > 0 && !G.qAnswered) {
    G.qTimer -= dt; $('timerfill').style.width = Math.max(0, G.qTimer / G.qTimerMax * 100) + '%';
    if (G.qTimer <= 0) answer(-1);
  }
  if (G.state === 'caught') G.caughtT += dt;
  if (Z.hub) { animateRoom(dt, t); if (G.room) updateSpirit(dt, t); if (G.state !== 'play' && Z.ghost && G.state !== 'menu') Z.ghost.obj.userData.update(t); }
  if (G.mode === 'outside' && OUTC.O) { OUTC.O.update(dt, t); audio.ambTick(dt); }
  V4.frame(dt, t, rawDt);
  updateCamera(dt, t);
  audio.update(dt, G.oil, ['play', 'question', 'feedback'].includes(G.state));
  audio.ctx && audio.setDroneTensionV4(1 - G.oil / 100);
  postMat.uniforms.uTime.value = t;
  renderer.autoClear = true; renderer.render(scene, camera); G.ri = renderer.info.render.calls; G.rt = renderer.info.render.triangles;
  if (G.post !== false) { renderer.autoClear = false; renderer.render(postScene, postCam); }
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
  V4 = initV4({ G, Z, $, renderer, camera, scene, audio, toast, show, hideAll, exitPointer, keys, move, isMobile, isTouch, HALL, PLACES, ROOMS, PAGES, persist, getSave: () => save, quality, applyQuality, onResize, getBank, escapeHTML, tagHTML, popcount, bossOpen, outside: () => (G.mode === 'outside' ? OUTC.api() : null) });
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
  try { await ensureHub(); } catch (e) { console.info('hub build failed', e); SDK.warn(); }
  window.__game = G; window.__dbg = { OUTC, V4, persist, renderer, scene, startStory, startDaily, openLock, spirit, camera, setLight, collectItem, Z, save: () => save, ensureRoom, setActive, usePuzzle, readPage, bossOpen, respawnTo, toast }; // hooks for automated tests
})();
