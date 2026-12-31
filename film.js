'use strict';
/* Guest "film": tap-to-open doors → Ganesha blessing → couple crest → one scene per function → RSVP.
   Auto-advances, tap/swipe to skip, shares the page's pause button. Transform/opacity animation only.
   Reduced motion or data saver: still posters, no auto-advance, plain fades. Loaded before app.js;
   uses app.js helpers only at call time. */
const MEDIA=(window.__MEDIA__||'assets/');
const FILM_T={
 en:{open:'Open invitation',alt:'निमंत्रण खोलें',hint:'Tap anywhere to open',of:(a,b)=>`Celebration ${a} of ${b}`,details:'See all details',replay:'Replay',soundOn:'Sound on',soundOff:'Sound off',skip:'Tap to continue',bless:'With the blessings of Shri Ganesh'},
 hi:{open:'निमंत्रण खोलें',alt:'Open invitation',hint:'खोलने के लिए कहीं भी छुएँ',of:(a,b)=>`समारोह ${a} / ${b}`,details:'सभी विवरण देखें',replay:'फिर से देखें',soundOn:'आवाज़ चालू',soundOff:'आवाज़ बंद',skip:'आगे बढ़ने के लिए छुएँ',bless:'श्री गणेश जी के आशीर्वाद से'}};
const EV_TINT=[[/haldi|हल्दी|pithi|पीठी/i,'#8a5600','#f6c445'],[/mehe?n?di|मेहंदी|मेहन्दी/i,'#2f5a1e','#9cc46a'],[/sangeet|संगीत|cocktail|mehfil/i,'#3e1d63','#c9a2f0'],[/wedding|vivah|विवाह|शादी|phere|फेरे|lagn|shaadi|nikah/i,'#6e1021','#f0c27a'],[/reception|स्वागत|रिसेप्शन/i,'#14234f','#a9c0ff'],[/tilak|तिलक|ring|sagai|सगाई|engagement|roka/i,'#6a2240','#f3a9c4']];
function evTint(e,t){const n=filled(e.name);for(const[r,a,b]of EV_TINT)if(r.test(n))return[a,b];return[t.sw[0],t.sw[1]]}
const DEEP={rajputana:'#5a1626',mehfil:'#141d3f',haldi:'#6e2a0a',ivory:'#3a3024',mughal:'#0f3b2e',blush:'#6a2a3d',kerala:'#1f4029',sufi:'#3a1030',deco:'#111111',dusk:'#0e4d50'};
function deep(t){return DEEP[t.id]||t.sw[0]}
const DEV=/[\u0900-\u097F]/;function dv(x){return DEV.test(x)?' dev':''}
function filmStill(){return reduceMotion||saveData}
function dust(n){let s='';for(let i=0;i<n;i++)s+=`<i style="--x:${(i*37)%100}%;--d:${5+(i*7)%6}s;--w:${(i*13)%5}s;--s:${.5+((i*17)%10)/10}"></i>`;return`<div class="f-dust" aria-hidden="true">${s}</div>`}
function bg(id,o={}){const p=`${MEDIA}${id}-poster.webp`;const v=o.video&&!filmStill()?`<video class="f-vid" muted playsinline ${o.loop?'loop ':''}preload="none" disablepictureinpicture poster="${p}" data-src="${o.src||MEDIA+id+'-loop.mp4'}" aria-hidden="true"></video>`:'';return`<div class="f-bg" style="background-color:${o.c||'#1a1210'};background-image:url(${p})">${(o.img||v)?`<img class="f-kb" src="${p}" alt="" decoding="async" loading="lazy" style="--ox:${o.ox||'50%'};--oy:${o.oy||'40%'}">`:''}${v}</div>`}
function filmScenes(d){const t=tpl(d),evs=liveEvents(d);const s=[];if(d.bless!=='off')s.push({k:'bless',dur:8200});s.push({k:'couple',dur:6500});evs.forEach((e,i)=>s.push({k:'ev',e,i,n:evs.length,dur:5600}));s.push({k:'end',dur:0});return s}
function filmHTML(d,lang){const F=FILM_T[lang],L=T[lang],t=tpl(d),names=coupleNames(d),scenes=filmScenes(d),me=mainEvent(d);const hiL=lang==='hi';
 const nm=names.length?`<h2 class="f-names${dv(names.join(''))}">${names.map((n,i)=>`${i?'<i>&amp;</i>':''}<span>${esc(n)}</span>`).join('')}</h2>`:'';
 const dt=date(d.date,lang),vn=me?filled(me.venue):'',ad=me?filled(me.address):'';
 const rp=filled(d.rsvpPhone),nmS=names.join(' & ');
 const sc=scenes.map((s,idx)=>{let inner='';
  if(s.k==='bless')inner=`${bg('blessing',{video:1,src:MEDIA+'blessing-intro.mp4',c:'#5a2a08'})}<div class="f-scrim f-scrim-bless"></div><div class="f-bless"><p class="f-om f-ln" style="--n:0">॥ श्री गणेशाय नमः ॥</p><div class="f-shloka" lang="sa"><p class="f-ln" style="--n:1">वक्रतुण्ड महाकाय</p><p class="f-ln" style="--n:2">सूर्यकोटि समप्रभ।</p><p class="f-ln" style="--n:3">निर्विघ्नं कुरु मे देव</p><p class="f-ln" style="--n:4">सर्वकार्येषु सर्वदा॥</p></div><p class="f-bless-sub f-ln" style="--n:5">${F.bless}</p></div>`;
  else if(s.k==='couple')inner=`${bg(t.id,{video:1,loop:1,c:t.sw[0]})}<div class="f-scrim"></div>${dust(16)}<div class="f-plaque f-crest" style="--pa:${deep(t)};--pb:${t.sw[1]}"><span class="f-crown" aria-hidden="true">✦</span><p class="f-sv f-st" style="--n:0">॥ शुभ विवाह ॥</p><p class="f-eye f-st" style="--n:1">${esc(hiL?t.hi:t.eyebrow)}</p><div class="f-st" style="--n:2">${nm}</div><div class="f-rule f-st" style="--n:3" aria-hidden="true"><b>◆</b></div>${dt?`<p class="f-date f-st" style="--n:4">${esc(dt)}</p>`:''}${vn?`<p class="f-venue f-st" style="--n:5">${esc(vn)}${ad?`<span>${esc(ad)}</span>`:''}</p>`:''}</div>`;
  else if(s.k==='ev'){const e=s.e,[a,b]=evTint(e,t),edt=date(e.date,lang),tm=time(e.time,lang),ev=filled(e.venue),ea=filled(e.address),map=mapFor(e,d),wd=realDate(e.date)?weekday(e.date,lang):'';const ox=['30%','70%','50%','40%','60%','50%'][s.i%6],oy=['30%','60%','45%','70%','35%','55%'][s.i%6];
   inner=`${bg(t.id,{img:1,c:t.sw[0],ox,oy})}<div class="f-scrim f-tint" style="--ta:${a}"></div>${dust(10)}<div class="f-plaque f-evp" style="--pa:${a};--pb:${b}"><p class="f-eye f-st" style="--n:0">${esc(F.of(s.i+1,s.n))}</p><h3 class="f-evname f-st${dv(filled(e.name)||(hiL?'स':''))}" style="--n:1">${esc(filled(e.name)||(hiL?'समारोह':'Celebration'))}</h3><div class="f-rule f-st" style="--n:2" aria-hidden="true"><b>◆</b></div>${edt||tm?`<p class="f-date f-st" style="--n:3">${wd?`<span class="f-wd">${esc(wd)}</span>`:''}${esc(edt)}${edt&&tm?'<br>':''}${esc(tm)}</p>`:''}${ev?`<p class="f-venue f-st" style="--n:4">${esc(ev)}${ea?`<span>${esc(ea)}</span>`:''}</p>`:''}${map?`<a class="f-chip f-st" style="--n:5" href="${esc(map)}" target="_blank" rel="noreferrer">${ic('pin')} ${L.directions}</a>`:''}</div>`}
  else inner=`${bg(t.id,{img:1,c:t.sw[0],ox:'50%',oy:'50%'})}<div class="f-scrim f-scrim-end"></div>${dust(14)}<div class="f-plaque f-endp" style="--pa:${deep(t)};--pb:${t.sw[1]}"><span class="f-crown" aria-hidden="true">❦</span><p class="f-sv f-st" style="--n:0">॥ ${hiL?'आपकी उपस्थिति प्रार्थनीय है':'शुभमस्तु'} ॥</p><h3 class="f-endh f-st" style="--n:1">${L.ending}</h3>${names.length?`<p class="f-sign f-st${dv(names.join(''))}" style="--n:2">${names.map(esc).join(' <i>&amp;</i> ')}</p>`:''}<div class="f-endbtns f-st" style="--n:3">${rp?`<a class="btn wa" href="${esc(waNumberUrl(rp,L.rsvpText(nmS)))}" target="_blank" rel="noreferrer">${waIcon()} ${L.rsvpWa}</a>`:''}<button type="button" class="btn f-gold" data-f="down">${F.details} ↓</button><button type="button" class="linkish f-replay" data-f="replay">↺ ${F.replay}</button></div></div>`;
  return`<section class="f-scene f-${s.k}" data-i="${idx}" aria-hidden="true">${inner}</section>`}).join('');
 const gate=`<div class="f-gate" style="--pa:${deep(t)};--pb:${t.sw[1]}"><div class="f-door f-door-l" aria-hidden="true"><i></i></div><div class="f-door f-door-r" aria-hidden="true"><i></i></div><div class="f-seam" aria-hidden="true"></div><div class="f-toran" aria-hidden="true"></div><div class="f-gate-c"><p class="f-sv">॥ शुभ विवाह ॥</p>${names.length?`<p class="f-gnames${dv(names.join(''))}">${names.map(esc).join(' <i>&amp;</i> ')}</p>`:''}<button type="button" class="f-open" data-f="open"><span>${F.open}</span><small${hiL?'':' lang="hi"'}>${F.alt}</small></button><p class="f-hint">${F.hint}</p></div></div>`;
 const dots=`<div class="f-dots" aria-hidden="true">${scenes.map((s,i)=>`<b data-d="${i}"><i style="--dur:${s.dur||1}ms"></i></b>`).join('')}</div>`;
 return`<div class="film t-${t.id}${filmStill()?' f-still':''}" id="film" role="region" aria-roledescription="invitation film" aria-label="${esc(nmS||L.invited)}" style="--pa:${deep(t)};--pb:${t.sw[1]}">${sc}<div class="f-flash" aria-hidden="true"></div>${dots}<button type="button" class="f-sound" data-f="sound" aria-pressed="false" aria-label="${F.soundOff}" title="${F.soundOff}" hidden>${sndIcon(false)}</button>${gate}<p class="f-live mo-sr" aria-live="polite"></p></div>`}
function sndIcon(on){return`<svg class="ic" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>${on?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`}
let FS=window.__filmState||(window.__filmState={opened:false,i:0,sound:false});
function filmInit(){const f=document.getElementById('film');if(!f)return;const lang=guestLang,F=FILM_T[lang];const scenes=[...f.querySelectorAll('.f-scene')],dots=[...f.querySelectorAll('.f-dots b')],n=scenes.length;const plan=filmScenes(draft);
 let cur=-1,timer=0,left=0,startAt=0,vis=true,audio=null;const still=filmStill();
 const paused=()=>document.body.classList.contains('motion-paused')||!vis||document.hidden;
 const snd=f.querySelector('.f-sound');
 function vids(s){return s?[...s.querySelectorAll('video.f-vid')]:[]}
 function load(v){if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('ok'),{once:true});v.addEventListener('error',()=>v.remove(),{once:true})}}
 function playScene(s){vids(s).forEach(v=>{load(v);if(paused())return;try{v.currentTime=v.loop?v.currentTime:0}catch{}const p=v.play();if(p)p.catch(()=>{})})}
 function stopScene(s){vids(s).forEach(v=>{if(v.src)v.pause()})}
 function blessAudio(on){if(!audio&&on){audio=new Audio(MEDIA+'blessing-audio.m4a');audio.volume=.8}if(!audio)return;if(on&&!paused()&&plan[cur]&&plan[cur].k==='bless'){audio.play().catch(()=>{})}else audio.pause()}
 function arm(ms){clearTimeout(timer);if(still||!ms)return;left=ms;startAt=performance.now();if(!paused())timer=setTimeout(()=>go(cur+1),left)}
 function hold(){if(timer){clearTimeout(timer);timer=0;left=Math.max(400,left-(performance.now()-startAt))}stopScene(scenes[cur]);if(audio)audio.pause();f.classList.add('f-held')}
 function resume(){if(cur<0)return;f.classList.remove('f-held');playScene(scenes[cur]);if(FS.sound)blessAudio(true);if(!still&&plan[cur].dur&&!timer){startAt=performance.now();timer=setTimeout(()=>go(cur+1),left)}}
 function flash(){if(still)return;const el=f.querySelector('.f-flash');el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
 function go(i,instant){if(i<0||i>=n)return;clearTimeout(timer);timer=0;const prev=scenes[cur];if(prev&&cur!==i){prev.classList.remove('on');prev.classList.add('off');prev.setAttribute('aria-hidden','true');const p=prev;setTimeout(()=>{p.classList.remove('off');if(!p.classList.contains('on'))stopScene(p)},1100)}
  const k=plan[i].k;if(!instant&&cur>=0&&(plan[cur].k==='bless'||k==='end'||k==='couple'))flash();
  cur=i;FS.i=i;const s=scenes[i];s.classList.remove('off');void s.offsetWidth;s.classList.add('on');s.setAttribute('aria-hidden','false');
  dots.forEach((d,j)=>{d.classList.toggle('done',j<i);d.classList.remove('now');if(j===i){void d.offsetWidth;d.classList.add('now')}});
  playScene(s);const nx=scenes[i+1];if(nx)vids(nx).forEach(load);
  blessAudio(FS.sound);
  const lv=f.querySelector('.f-live');if(lv)lv.textContent=s.innerText.replace(/\s+/g,' ').slice(0,180);
  arm(plan[i].dur)}
 function open(instant){FS.opened=true;f.classList.add('opened');if(!instant)f.classList.add('opening');const g=f.querySelector('.f-gate');setTimeout(()=>{f.classList.remove('opening');if(g)g.hidden=true},instant||still?0:1500);if(snd&&f.querySelector('.f-bless'))snd.hidden=false;go(instant?FS.i:0,instant);if(!instant)flash()}
 f.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;e.stopPropagation();const a=b.dataset.f;
  if(a==='open')open(false);
  else if(a==='down'){const nx=f.closest('.g-card').querySelector('.g-hero');if(nx)nx.scrollIntoView({behavior:reduceMotion?'auto':'smooth'})}
  else if(a==='replay')go(0);
  else if(a==='sound'){FS.sound=!FS.sound;b.setAttribute('aria-pressed',String(FS.sound));const lab=FS.sound?F.soundOn:F.soundOff;b.setAttribute('aria-label',lab);b.title=lab;b.innerHTML=sndIcon(FS.sound);blessAudio(FS.sound)}});
 f.querySelector('.f-gate').addEventListener('click',e=>{if(!f.classList.contains('opened')&&!e.target.closest('[data-f]'))open(false)});
 let px=0,py=0,pt=0;f.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;pt=performance.now()},{passive:true});
 f.addEventListener('pointerup',e=>{if(!f.classList.contains('opened')||e.target.closest('a,button,.f-gate'))return;const dx=e.clientX-px,dy=e.clientY-py;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){go(dx<0?cur+1:cur-1);return}if(Math.abs(dx)<10&&Math.abs(dy)<10&&performance.now()-pt<450){const r=f.getBoundingClientRect();go(e.clientX-r.left<r.width*.3?cur-1:cur+1)}});
 f.tabIndex=-1;f.addEventListener('keydown',e=>{if(!f.classList.contains('opened'))return;if(e.key==='ArrowRight'){go(cur+1)}else if(e.key==='ArrowLeft'){go(cur-1)}});
 if('IntersectionObserver' in window){const io=new IntersectionObserver(([it])=>{const was=vis;vis=it.intersectionRatio>.35;if(was&&!vis)hold();else if(!was&&vis&&!paused())resume()},{threshold:[0,.35,.6]});io.observe(f)}
 new MutationObserver(()=>{if(cur<0)return;if(document.body.classList.contains('motion-paused'))hold();else if(vis)resume()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hold();else if(vis&&!paused())resume()});
 if(FS.sound&&snd){snd.setAttribute('aria-pressed','true');snd.innerHTML=sndIcon(true)}
 if(FS.opened)open(true)}
