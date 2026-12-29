'use strict';
/* Motion layer · plush dulha-dulhan, layered parallax hero, petals, rolling numbers.
   No libraries. Transform/opacity only. rAF runs only while something is moving and visible.
   Respects prefers-reduced-motion and the pause-motion button (body.motion-paused). */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const D=document,B=D.body,q=(s,r=D)=>r.querySelector(s),qa=(s,r=D)=>[...r.querySelectorAll(s)];
const off=()=>B.classList.contains('motion-paused')||D.hidden;
const hi=()=>D.documentElement.lang==='hi';

/* ---- shared fabric defs: gradients + bandhani / buti patterns ---- */
const DEFS=`<svg class="mo-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
<radialGradient id="moSkin" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="#ffe6cc"/><stop offset=".62" stop-color="#f6c79f"/><stop offset="1" stop-color="#e2a57a"/></radialGradient>
<radialGradient id="moShade" cx=".34" cy=".26" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b0712" stop-opacity=".38"/></radialGradient>
<linearGradient id="moGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a6"/><stop offset=".5" stop-color="#e0b65a"/><stop offset="1" stop-color="#b8872f"/></linearGradient>
<linearGradient id="moIvory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6e2"/><stop offset="1" stop-color="#ecd29c"/></linearGradient>
<linearGradient id="moChunri" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0587a"/><stop offset="1" stop-color="#c22a4c"/></linearGradient>
<pattern id="moBandhani" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#d52f45"/><circle cx="1.8" cy="1.8" r="1" fill="#ffe1a8"/><circle cx="5.3" cy="5.3" r="1" fill="#ffe1a8"/><circle cx="5.3" cy="1.8" r=".55" fill="#f7a23b"/></pattern>
<pattern id="moButi" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#b81f40"/><path d="M4.5 2.4l.8 1.3 1.3.8-1.3.8-.8 1.3-.8-1.3-1.3-.8 1.3-.8z" fill="#f2c96b"/><circle cx="0" cy="0" r=".7" fill="#f2c96b"/><circle cx="9" cy="9" r=".7" fill="#f2c96b"/></pattern>
</defs></svg>`;

/* per-template outfits: [sherwani top,bottom],[chunri top,bottom],[safa base,dot,dot2],[lehenga base,motif],sleeve,bride sleeve,shoes,sash */
const PAL={rajputana:[['#fff6e2','#ecd29c'],['#f0587a','#c22a4c'],['#d52f45','#ffe1a8','#f7a23b'],['#b81f40','#f2c96b'],'#f4e1b6','#c3274a','#7d1b30','#9c2340'],
mehfil:[['#f4ead2','#d9c79c'],['#3d5fc0','#1b2d6b'],['#c9a24a','#fff3c6','#1b2d6b'],['#23356f','#f1cf7a'],'#efe3c4','#2f4fa0','#1b2d6b','#2f4fa0'],
haldi:[['#fff4c9','#f3d98a'],['#ffc13b','#f08a12'],['#e2531c','#ffe08a','#2f8f4e'],['#f4a316','#d9311e'],'#fbe9a8','#f39a12','#a5410f','#2f8f4e'],
ivory:[['#fffaf0','#e9dfca'],['#f3e6d3','#d7bf98'],['#e9dcc3','#fffaf0','#b49a63'],['#e3d3b4','#b49a63'],'#f4ecdc','#dcc7a4','#8a7448','#b49a63'],
mughal:[['#f6eccf','#e0cd98'],['#2a9468','#0f4a34'],['#c8a24a','#fff1c2','#0f4a34'],['#145e43','#e7c36f'],'#efe3c0','#1f7a55','#0f4a34','#1f7a55'],
blush:[['#fff3f0','#f1d6d0'],['#f8b3c2','#e07a92'],['#f4b7c4','#fff','#c46a80'],['#f19bb0','#fff3d6'],'#f8e3de','#ec8fa5','#b85a70','#e07a92'],
kerala:[['#fffaf0','#f0e6cc'],['#fff4dc','#e8cf8e'],['#e8c565','#fff8dc','#2f5d3a'],['#f6ecd0','#c99a2e'],'#fbf3df','#f2e3b8','#7a5a1a','#c99a2e'],
sufi:[['#efe0c8','#d6c2a0'],['#a83270','#4a0f3a'],['#a83270','#f2cf86','#e7c9d8'],['#5c1546','#e3b65e'],'#eadbc0','#7a1f5c','#3a0d2e','#7a1f5c'],
deco:[['#2e2e2e','#0f0f0f'],['#2a2a2a','#000000'],['#c9a24a','#111','#f6e3a8'],['#151515','#d9b867'],'#262626','#1b1b1b','#000','#c9a24a'],
dusk:[['#f6efe3','#e3d6bd'],['#ff8f78','#e05a4a'],['#1f8a8a','#fff1d6','#ff8f78'],['#e8604f','#fff1d6'],'#f0e6d2','#f07562','#0f5f62','#1f8a8a']};
const themeOf=el=>Object.keys(PAL).find(k=>el.classList.contains(k)||el.querySelector('.invite.'+k))||'rajputana';
function themeDefs(k){if(D.getElementById('moIvory-'+k))return;const p=PAL[k],box=q('.mo-defs defs');if(!box)return;box.insertAdjacentHTML('beforeend',`<linearGradient id="moIvory-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0][0]}"/><stop offset="1" stop-color="${p[0][1]}"/></linearGradient><linearGradient id="moChunri-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[1][0]}"/><stop offset="1" stop-color="${p[1][1]}"/></linearGradient><pattern id="moBandhani-${k}" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="${p[2][0]}"/><circle cx="1.8" cy="1.8" r="1" fill="${p[2][1]}"/><circle cx="5.3" cy="5.3" r="1" fill="${p[2][1]}"/><circle cx="5.3" cy="1.8" r=".55" fill="${p[2][2]}"/></pattern><pattern id="moButi-${k}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="${p[3][0]}"/><path d="M4.5 2.4l.8 1.3 1.3.8-1.3.8-.8 1.3-.8-1.3-1.3-.8 1.3-.8z" fill="${p[3][1]}"/><circle cx="0" cy="0" r=".7" fill="${p[3][1]}"/><circle cx="9" cy="9" r=".7" fill="${p[3][1]}"/></pattern>`)}
const dress=(svg,k)=>{const p=PAL[k];return svg.replace(/url\(#mo(Ivory|Chunri|Bandhani|Buti)\)/g,`url(#mo$1-${k})`).replace(/#f4e1b6/g,p[4]).replace(/#c3274a/g,p[5]).replace(/#7d1b30/g,p[6]).replace(/#9c2340/g,p[7]).replace(/#8d1529/g,p[6])};

/* marigold varmala around the neck */
const mala=()=>{let s='';for(let i=0;i<=10;i++){const t=i/10,x=33+34*t,y=84+21*Math.sin(Math.PI*t);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.3" fill="${i%2?'#f08a12':'#ffb728'}"/>`}return`<g class="mo-mala">${s}<circle cx="50" cy="106.5" r="4.2" fill="#e23656"/><circle cx="50" cy="106.5" r="1.6" fill="#ff8aa0"/></g>`};
const eyes=lash=>`<g class="mo-eyes"><g class="mo-blink"><ellipse cx="39" cy="62" rx="3.7" ry="4.5" fill="#2a1714"/><ellipse cx="61" cy="62" rx="3.7" ry="4.5" fill="#2a1714"/><circle cx="40.4" cy="60.3" r="1.35" fill="#fff"/><circle cx="62.4" cy="60.3" r="1.35" fill="#fff"/>${lash?'<path d="M35.2 59.6l-2.2-1.6M64.8 59.6l2.2-1.6" stroke="#2a1714" stroke-width="1.3" stroke-linecap="round"/>':''}</g></g>`;
const cheeks='<ellipse cx="30.5" cy="70" rx="5" ry="3" fill="#ff7b8f" opacity=".42"/><ellipse cx="69.5" cy="70" rx="5" ry="3" fill="#ff7b8f" opacity=".42"/>';
const stitch='<path d="M25 70q25 26 50 0" fill="none" stroke="#7a3b22" stroke-opacity=".14" stroke-width="1" stroke-dasharray="1.6 2.2"/>';
const shadow='<ellipse class="mo-shadow" cx="50" cy="126" rx="25" ry="3.6" fill="#000" opacity=".22"/>';
const arm=(side,fill)=>{const l=side<0,cx=l?29:71;return`<g class="mo-arm ${l?'mo-arm-l':'mo-arm-r'}"><ellipse cx="${cx}" cy="98" rx="6" ry="11.5" transform="rotate(${l?18:-18} ${cx} 98)" fill="${fill}"/><path d="M${l?24:76} 104.5h${l?6:-6}" stroke="url(#moGold)" stroke-width="2.2" stroke-linecap="round"/><circle cx="${l?26:74}" cy="108" r="4.6" fill="url(#moSkin)"/></g>`};

const GROOM=`<svg viewBox="0 0 100 130" aria-hidden="true">${shadow}<g class="mo-bob">
<ellipse cx="40" cy="121" rx="8.5" ry="4.8" fill="#7d1b30"/><ellipse cx="60" cy="121" rx="8.5" ry="4.8" fill="#7d1b30"/><path d="M33 121h4M63 121h4" stroke="#e7c36f" stroke-width="1.6" stroke-linecap="round"/>
${arm(-1,'#f4e1b6')}${arm(1,'#f4e1b6')}
<path d="M27 121q-2-28 9-36q14-7 28 0q11 8 9 36q-23 5-46 0z" fill="url(#moIvory)"/><path d="M27 121q-2-28 9-36q14-7 28 0q11 8 9 36q-23 5-46 0z" fill="url(#moShade)"/>
<path d="M50 87v32" stroke="#c99f55" stroke-width="1" stroke-dasharray="2 2"/><circle cx="54" cy="96" r="1.3" fill="url(#moGold)"/><circle cx="54" cy="103" r="1.3" fill="url(#moGold)"/><circle cx="54" cy="110" r="1.3" fill="url(#moGold)"/>
<path d="M36 86l30 32-4 2.5-29-30z" fill="#9c2340" opacity=".9"/>
${mala()}
<g class="mo-head"><circle cx="20.5" cy="60" r="6" fill="#efb88d"/><circle cx="79.5" cy="60" r="6" fill="#efb88d"/>
<circle cx="50" cy="58" r="30" fill="url(#moSkin)"/>${stitch}
<path d="M18.5 54q-2-33 31.5-35q33.5 2 31.5 35q-15-9-31.5-8q-16.5-1-31.5 8z" fill="url(#moBandhani)"/><path d="M18.5 54q-2-33 31.5-35q33.5 2 31.5 35q-15-9-31.5-8q-16.5-1-31.5 8z" fill="url(#moShade)"/>
<path d="M22 44q28-17 56 0M25 35q25-12 50 0" fill="none" stroke="#8d1529" stroke-opacity=".45" stroke-width="1.4"/>
<path d="M18.5 54q15-9 31.5-8q16.5-1 31.5 8" fill="none" stroke="#f6dc94" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 4.4"/>
<path d="M21 55v12M24.5 52.5v12M75.5 52.5v12M79 55v12" stroke="#fff3d6" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="0 3.2"/>
<path d="M51 27q1-11 10-18q-1 9-6 13q4-1 7-4q-3 8-11 9z" fill="#fff6df"/><path d="M51 27q1-11 10-18" fill="none" stroke="#e5c27a" stroke-width=".8"/>
<circle cx="50" cy="29.5" r="4.4" fill="url(#moGold)"/><circle cx="50" cy="29.5" r="1.9" fill="#1e8a62"/>
${eyes(0)}${cheeks}<path d="M45 71q5 5 10 0" fill="none" stroke="#6b2a22" stroke-width="1.8" stroke-linecap="round"/></g></g></svg>`;

const BRIDE=`<svg viewBox="0 0 100 130" aria-hidden="true">${shadow}<g class="mo-bob">
<g class="mo-head mo-veil"><path d="M16 60q-3-43 34-43q37 0 34 43q4 26 7 46q-9-3-15-13H24q-6 10-15 13q3-20 7-46z" fill="url(#moChunri)" opacity=".92"/><path d="M9 106q3-20 7-46M91 106q-3-20-7-46" fill="none" stroke="#f6d27e" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0 4"/></g>
${arm(-1,'#c3274a')}${arm(1,'#c3274a')}
<path d="M21 122q4-27 17-36h24q13 9 17 36q-29 6-58 0z" fill="url(#moButi)"/><path d="M21 122q4-27 17-36h24q13 9 17 36q-29 6-58 0z" fill="url(#moShade)"/>
<path d="M21.5 120q28.5 6 57 0" fill="none" stroke="url(#moGold)" stroke-width="4"/><path d="M23.5 114.5q26.5 5.5 53 0" fill="none" stroke="#f2c96b" stroke-width="1.1" stroke-dasharray="1.5 2"/>
${mala()}
<g class="mo-head"><circle cx="50" cy="59" r="29" fill="url(#moSkin)"/>${stitch}
<path d="M21.5 56q-1-27 28.5-28q29.5 1 28.5 28q-9-15-28.5-16q-19.5 1-28.5 16z" fill="#3b1f17"/><path d="M50 28v11" stroke="#e0263f" stroke-width="1.8" stroke-linecap="round"/>
<path d="M18 54q0-34 32-35q32 1 32 35q-6-22-32-24q-26 2-32 24z" fill="url(#moChunri)"/><path d="M18 54q0-34 32-35q32 1 32 35q-6-22-32-24q-26 2-32 24z" fill="url(#moShade)"/>
<path d="M18.5 53q6-22 31.5-24q25.5 2 31.5 24" fill="none" stroke="#f8dd8f" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0 4"/>
<path d="M50 30v7.5" stroke="url(#moGold)" stroke-width="1"/><circle cx="50" cy="40.2" r="2.8" fill="url(#moGold)"/><circle cx="50" cy="40.2" r="1.1" fill="#d61f45"/><circle cx="50" cy="47" r="1.3" fill="#d61f45"/>
<path d="M22 66.5v3M78 66.5v3" stroke="#d9ad4f" stroke-width="1"/><path d="M19.4 73.6a2.6 3 0 0 1 5.2 0zM75.4 73.6a2.6 3 0 0 1 5.2 0z" fill="url(#moGold)"/><circle cx="22" cy="75.4" r="1" fill="#e0b65a"/><circle cx="78" cy="75.4" r="1" fill="#e0b65a"/>
${eyes(1)}${cheeks}<path d="M46 71.5q4 4 8 0" fill="none" stroke="#9b2c3a" stroke-width="1.8" stroke-linecap="round"/></g></g></svg>`;

const say={g:['पधारिए!','Do come!'],b:['आपका इंतज़ार है ♥','See you there ♥']};
const pair=(cls,k)=>`<div class="mo-pair ${cls}"><button type="button" class="mo-m mo-groom" data-who="g" aria-label="${hi()?'दूल्हा — टैप करें':'Groom — tap to wave'}">${dress(GROOM,k)}</button><button type="button" class="mo-m mo-bride" data-who="b" aria-label="${hi()?'दुल्हन — टैप करें':'Bride — tap to wave'}">${dress(BRIDE,k)}</button></div>`;
const petals=n=>{let s='';for(let i=0;i<n;i++){const r=(i*37%100)/100;s+=`<i class="${i%3?'mo-rose':'mo-mari'}" style="--x:${(i*71%96)+2}%;--t:${(9+r*7).toFixed(1)}s;--dl:-${(i*1.7%14).toFixed(1)}s;--s:${(.7+r*.6).toFixed(2)};--sw:${i%2?18:-22}px"></i>`}return`<div class="mo-petals" aria-hidden="true">${s}</div>`};

/* ---------- state ---------- */
let raf=0,ptX=null,ptY=null,ptAt=0,tilt=null;const live=new Set();
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('mo-off',!e.isIntersecting);e.isIntersecting?live.add(e.target):live.delete(e.target);kick()}),{rootMargin:'60px'}):null;
const pop='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');pop.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'}):null;
function kick(){if(!raf&&!RM&&!off()&&live.size)raf=requestAnimationFrame(frame)}
const cl=(v,a,b)=>v<a?a:v>b?b:v;
function frame(){raf=0;if(off())return;let more=false;const vh=innerHeight,vw=innerWidth,now=performance.now();
 const fresh=ptX!==null&&now-ptAt<3500;let gx=0,gy=0;
 if(fresh){gx=cl((ptX/vw)*2-1,-1,1);gy=cl((ptY/vh)*2-1,-1,1)}else if(tilt){gx=tilt[0];gy=tilt[1]}
 const reads=[];
 live.forEach(st=>{const r=st.getBoundingClientRect(),p=cl(-r.top/Math.max(r.height,1),0,1);const ms=qa('.mo-m',st).map(m=>{const b=m.getBoundingClientRect();return[m,b.left+b.width/2,b.top+b.height*.42]});reads.push([st,p,ms])});
 reads.forEach(([st,p,ms])=>{const S=st._s||(st._s={p:0,x:0,y:0});
  S.p+=(p-S.p)*.2;S.x+=(gx-S.x)*.08;S.y+=(gy-S.y)*.08;if(Math.abs(p-S.p)>.001||Math.abs(gx-S.x)>.002||Math.abs(gy-S.y)>.002)more=true;
  const h=st.offsetHeight;qa('.mo-l',st).forEach(l=>{const z=+l.dataset.z||0,x=+l.dataset.x||0;l.style.transform=`translate3d(${(-S.x*x).toFixed(2)}px,${(S.p*h*z+S.y*x*.3).toFixed(2)}px,0)`});
  const cue=q('.mo-cue',st);if(cue)cue.style.opacity=String(cl(1-S.p*5,0,1));
  const fr=q('.hero-frame',st);if(fr)fr.style.transform=`rotate(1.5deg) translate3d(${(S.x*6).toFixed(2)}px,${(S.y*5).toFixed(2)}px,0)`;
  ms.forEach(([m,cx,cy],i)=>{let tx,ty;if(fresh){tx=cl((ptX-cx)/160,-1,1);ty=cl((ptY-cy)/160,-1,1)}else if(tilt){tx=tilt[0];ty=tilt[1]}else{tx=i?-.55:.55;ty=.1}
   const E=m._e||(m._e={x:0,y:0});E.x+=(tx-E.x)*.14;E.y+=(ty-E.y)*.14;if(Math.abs(tx-E.x)>.004||Math.abs(ty-E.y)>.004)more=true;
   const eye=q('.mo-eyes',m),hd=qa('.mo-head',m);if(eye)eye.style.transform=`translate(${(E.x*3.4).toFixed(2)}px,${(E.y*2.6).toFixed(2)}px)`;
   hd.forEach(x=>x.style.transform=`rotate(${(E.x*6).toFixed(2)}deg) translateY(${(E.y*1.2).toFixed(2)}px)`)})});
 if(more||fresh)raf=requestAnimationFrame(frame)}

function onPt(e){ptX=e.clientX;ptY=e.clientY;ptAt=performance.now();kick()}
function tap(m){if(off()||RM)return;m.classList.remove('hop');void m.offsetWidth;m.classList.add('hop');const box=m.parentNode,w=m.dataset.who;const t=D.createElement('span');t.className='mo-say';t.textContent=say[w][hi()?0:1];t.style.left=(m.offsetLeft+m.offsetWidth/2)+'px';box.appendChild(t);setTimeout(()=>t.remove(),1700);const o=box.querySelector(w==='g'?'.mo-bride':'.mo-groom');if(o)setTimeout(()=>{o.classList.remove('hop');void o.offsetWidth;o.classList.add('hop')},260)}

function rollDate(el){if(el.dataset.mo)return;el.dataset.mo='1';const txt=el.textContent;let k=0;el.innerHTML=`<span class="mo-sr">${txt}</span><span aria-hidden="true">${[...txt].map(c=>/\d/.test(c)?`<i class="mo-dig" style="--k:${k++}" data-d="${c}"><s>0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</s></i>`:c.replace(/&/g,'&amp;').replace(/</g,'&lt;')).join('')}</span>`;
 const go=()=>qa('.mo-dig',el).forEach(d=>d.style.setProperty('--n',d.dataset.d));if(RM)return go();setTimeout(go,el.closest('.g-live')&&q('.entrance-gates',D)?2100:600)}

function mount(host,cls,withScene){if(host.querySelector('.mo-pair'))return;const k=themeOf(host);themeDefs(k);let html=petals(withScene?12:8)+pair(withScene?'mo-in-hero':cls,k);
 host.insertAdjacentHTML('beforeend',html);if(withScene){qa('.cover-art',host).forEach(c=>{c.classList.add('mo-l');c.dataset.z='.22';c.dataset.x='10'});const cue=D.createElement('button');cue.type='button';cue.className='mo-cue';cue.innerHTML=`<span>${hi()?'नीचे देखें':'Scroll to see the story'}</span><b aria-hidden="true">⌄</b>`;cue.onclick=()=>{const n=host.closest('.g-hero').nextElementSibling;if(n)n.scrollIntoView({behavior:RM?'auto':'smooth'})};host.appendChild(cue)}
 qa('.mo-m',host).forEach(m=>m.addEventListener('click',()=>tap(m)))}

function moInit(){if(!q('.mo-defs'))B.insertAdjacentHTML('afterbegin',DEFS);
 const inv=q('.g-live .invite');if(inv){mount(inv,'',true);if(io)io.observe(inv);const md=q('.main-date',inv);if(md)rollDate(md);inv.classList.add('mo-hero')}
 const card=q('.g-live')&&q('.g-live').parentNode;if(card&&!RM){card.classList.add('mo-card');qa('.tl-card,.upi-box,.countdown>div,.g-families,.g-note,.g-sign',card).forEach((el,i)=>{if(el.classList.contains('mo-pop'))return;el.classList.add('mo-pop');el.style.setProperty('--i',i%4);pop?pop.observe(el):el.classList.add('in')})}
 const home=q('.hero');if(home&&q('.hero-preview',home)){mount(q('.hero-preview',home),'mo-home',false);home.classList.add('mo-homehero');const pe=q('.mo-petals',home);if(pe&&pe.parentNode!==home)home.prepend(pe);if(io)io.observe(home)}
 if(!io)qa('.mo-hero,.mo-homehero').forEach(x=>live.add(x));kick()}

if(!window.__mo){window.__mo=1;
 addEventListener('pointermove',onPt,{passive:true});addEventListener('pointerdown',onPt,{passive:true});
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick,{passive:true});
 D.addEventListener('visibilitychange',()=>{B.classList.toggle('mo-hidden',D.hidden);kick()});
 const DO=window.DeviceOrientationEvent;if(DO&&typeof DO.requestPermission!=='function'&&matchMedia('(pointer:coarse)').matches)addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tilt=[cl(e.gamma/25,-1,1),cl((e.beta-40)/30,-1,1)];kick()},{passive:true});
 new MutationObserver(kick).observe(B,{attributes:true,attributeFilter:['class']})}
window.moInit=moInit;moInit();
})();
