{
'use strict';
const SUBJ = window.SUBJECTS || {};
const FOLDERS = [
  {id:'nutrition', name:'Nutrition', code:'HUN 1201', c:'#f08a6f', art:'bread'},
  {id:'biology', name:'General Biology', code:'BSC 1010C', c:'#7fc98f', art:'cell'},
  {id:'psychology', name:'Psychology', code:'PSY', c:'#b9a3f0', art:'brain'},
  {id:'chemistry', name:'Chemistry', code:'CHM 1045C', c:'#8cc3ee', art:'flask'}
];
const ORG = {mouth:'Mouth',eso:'Esophagus',stomach:'Stomach',liver:'Liver',gall:'Gallbladder',panc:'Pancreas',small:'Small intestine',large:'Large intestine'};
const NOTE = {mouth:'Chewing plus salivary amylase starts breaking down starch.',eso:'Muscle waves ("peristalsis") push food down to the stomach.',stomach:'Acid (HCl) and pepsin start protein digestion. Makes intrinsic factor for B12 and the hunger hormone ghrelin.',liver:'Makes bile, processes nutrients, stores glycogen and vitamins A, D, E and K, breaks down alcohol.',gall:'Stores bile and squeezes it out when you eat fat.',panc:'Sends enzymes and bicarbonate to the small intestine. Makes insulin and glucagon.',small:'Most digestion and absorption happens here, through tiny fingers called villi.',large:'Absorbs leftover water and electrolytes. Bacteria ferment fiber and make vitamin K.'};
const ORDER = ['mouth','eso','stomach','liver','gall','panc','small','large'];
const LBL = {mouth:[40,58,'e',137,58],eso:[262,96,'s',152,96],liver:[40,140,'e',90,140],gall:[40,190,'e',112,178],stomach:[262,160,'s',215,160],panc:[262,214,'s',205,212],small:[262,290,'s',184,290],large:[40,300,'e',100,300]};
const ART = {
bread:`<ellipse cx="100" cy="168" rx="70" ry="9" fill="#000" opacity=".25"/><path d="M34 120q0-44 66-48q66 4 66 48v40H34z" fill="#b8733a"/><path d="M38 118q0-38 62-42q62 4 62 42q-30-8-62-8t-62 8z" fill="#d99a5b"/><path d="M62 92l12 18M92 84l10 20M122 86l8 20" stroke="#8a4f22" stroke-width="5" stroke-linecap="round"/><path d="M150 70q14-30 6-52M156 40l10-8M154 52l12-4M152 62l-10-6M156 30l-10-8" stroke="#f2c94c" stroke-width="5" stroke-linecap="round" fill="none"/>`,
avo:`<ellipse cx="100" cy="172" rx="62" ry="9" fill="#000" opacity=".25"/><path d="M100 22c34 0 52 40 54 78c3 44-24 66-54 66s-57-22-54-66c2-38 20-78 54-78z" fill="#2f5a22"/><path d="M100 34c27 0 42 34 44 66c2 36-19 56-44 56s-46-20-44-56c2-32 17-66 44-66z" fill="#cfe58a"/><circle cx="100" cy="112" r="26" fill="#7a4a25"/><circle cx="92" cy="104" r="7" fill="#a56a3a"/>`,
egg:`<ellipse cx="100" cy="166" rx="74" ry="10" fill="#000" opacity=".25"/><path d="M40 112c-8-30 22-56 52-48c18-20 58-10 62 16c24 8 22 52-6 58c-14 18-58 20-76 6c-26 4-42-14-32-32z" fill="#f7f3ea"/><circle cx="104" cy="112" r="28" fill="#f2b53c"/><circle cx="94" cy="102" r="8" fill="#fbd77d"/>`,
carrot:`<ellipse cx="100" cy="174" rx="40" ry="8" fill="#000" opacity=".25"/><path d="M74 70h52l-20 98q-6 10-12 0z" fill="#ee7d2a"/><path d="M80 92h14M86 116h12M92 140h9" stroke="#c45a14" stroke-width="4" stroke-linecap="round"/><path d="M100 70q-30-26-20-54q14 22 20 40q6-18 20-40q10 28-20 54" fill="#4fa34a"/>`,
orange:`<ellipse cx="100" cy="174" rx="66" ry="9" fill="#000" opacity=".25"/><circle cx="100" cy="100" r="66" fill="#f08a24"/><circle cx="100" cy="100" r="56" fill="#ffd28a"/><g stroke="#f7a545" stroke-width="4">${[0,45,90,135].map(a=>{const c=56*Math.cos(a*Math.PI/180),s=56*Math.sin(a*Math.PI/180);return `<line x1="${100-c}" y1="${100-s}" x2="${100+c}" y2="${100+s}"/>`}).join('')}</g><circle cx="100" cy="100" r="7" fill="#fff4dd"/>`,
water:`<ellipse cx="100" cy="176" rx="56" ry="8" fill="#000" opacity=".25"/><path d="M100 20c26 40 50 70 50 100a50 50 0 0 1-100 0c0-30 24-60 50-100z" fill="#4fb3d9"/><path d="M78 118a22 22 0 0 0 20 24" stroke="#d8f2fb" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="150" y="138" width="14" height="14" rx="2" fill="#f4efe2" transform="rotate(20 157 145)"/><rect x="34" y="146" width="11" height="11" rx="2" fill="#f4efe2" transform="rotate(-15 40 151)"/>`,
label:`<ellipse cx="100" cy="182" rx="60" ry="8" fill="#000" opacity=".25"/><rect x="48" y="18" width="104" height="156" rx="6" fill="#fff" stroke="#18231c" stroke-width="4"/><rect x="58" y="30" width="84" height="14" rx="2" fill="#18231c"/><rect x="58" y="52" width="84" height="6" fill="#18231c"/>${[70,86,102,118,134,150].map((y,i)=>`<rect x="58" y="${y}" width="${[60,84,48,70,40,76][i]}" height="5" rx="2" fill="#9aa59d"/><rect x="128" y="${y}" width="14" height="5" rx="2" fill="#e5533d"/>`).join('')}`,
flame:`<ellipse cx="100" cy="176" rx="54" ry="8" fill="#000" opacity=".25"/><path d="M100 18c10 32 48 48 48 98a48 48 0 0 1-96 0c0-24 14-38 22-52c4 16 10 22 18 24c-6-26 0-50 8-70z" fill="#e5533d"/><path d="M100 92c6 16 26 24 26 48a26 26 0 0 1-52 0c0-14 10-22 14-30c4 8 8 10 12 10z" fill="#f2c94c"/>`,
thermo:`<ellipse cx="100" cy="182" rx="40" ry="7" fill="#000" opacity=".25"/><rect x="84" y="16" width="32" height="130" rx="16" fill="#f4efe2"/><rect x="93" y="56" width="14" height="96" rx="7" fill="#e5533d"/><circle cx="100" cy="150" r="26" fill="#e5533d"/><circle cx="92" cy="142" r="7" fill="#f59a8a"/><path d="M118 40h14M118 60h10M118 80h14M118 100h10M118 120h14" stroke="#f4efe2" stroke-width="4" stroke-linecap="round"/>`,
bottle:`<ellipse cx="100" cy="182" rx="44" ry="8" fill="#000" opacity=".25"/><path d="M90 22q10-10 20 0l4 24h-28z" fill="#f2b5a0"/><rect x="74" y="44" width="52" height="18" rx="6" fill="#4fb3d9"/><rect x="70" y="60" width="60" height="114" rx="20" fill="#f4efe2"/><rect x="74" y="102" width="52" height="68" rx="16" fill="#fff"/><path d="M80 82h12M80 98h12M80 114h12" stroke="#4fb3d9" stroke-width="4" stroke-linecap="round"/>`,
gut:`<ellipse cx="100" cy="178" rx="54" ry="8" fill="#000" opacity=".25"/><path d="M78 20v44q0 22 22 34q-30 10-30 40q0 34 40 34q44 0 50-46q6-46-34-62q-16-6-18-22V20z" fill="#e7837a"/><path d="M96 98q-18 8-18 34q0 22 22 24" fill="none" stroke="#c45e55" stroke-width="5" stroke-linecap="round"/><path d="M118 70q26 12 26 44" fill="none" stroke="#f4b3a8" stroke-width="6" stroke-linecap="round"/>`,
cell:`<ellipse cx="100" cy="182" rx="60" ry="8" fill="#000" opacity=".2"/><ellipse cx="100" cy="100" rx="74" ry="66" fill="#e9f7d9" stroke="#2f7a46" stroke-width="6"/><circle cx="92" cy="96" r="24" fill="#6a4fb3"/><circle cx="86" cy="90" r="7" fill="#9d86e0"/><path d="M136 70q14 6 10 20q-12 2-16-10M128 128q18-4 24 8q-10 10-22 0" fill="#f08a24"/><circle cx="58" cy="132" r="6" fill="#2f7a46"/><circle cx="140" cy="108" r="5" fill="#2f7a46"/>`,
brain:`<ellipse cx="100" cy="182" rx="60" ry="8" fill="#000" opacity=".2"/><path d="M56 110q-24-8-18-34q6-24 32-24q8-20 32-16q20-14 40 4q28 0 30 28q18 18-2 40q0 26-30 28q-10 18-34 10q-24 10-36-6q-26 0-14-30z" fill="#f2a7b8" stroke="#b25472" stroke-width="5"/><path d="M100 40v118M70 76q16 10 30 0M104 70q14 14 30 4M66 116q18-8 34 4M104 120q18 10 34-4" stroke="#b25472" stroke-width="4" fill="none" stroke-linecap="round"/>`,
flask:`<ellipse cx="100" cy="182" rx="56" ry="8" fill="#000" opacity=".2"/><path d="M82 20h36v46l42 92q6 16-12 16H52q-18 0-12-16l42-92z" fill="#f4efe2" stroke="#1f3d5c" stroke-width="5"/><path d="M58 128h84l18 34q4 10-8 10H48q-12 0-8-10z" fill="#4fb3d9"/><circle cx="84" cy="146" r="6" fill="#d8f2fb"/><circle cx="110" cy="136" r="4" fill="#d8f2fb"/><rect x="76" y="14" width="48" height="10" rx="4" fill="#1f3d5c"/>`,
cards:`<rect x="38" y="46" width="96" height="124" rx="14" fill="#9fd3e6" transform="rotate(-10 86 108)"/><rect x="66" y="30" width="96" height="124" rx="14" fill="#f4efe2"/><path d="M90 72h48M90 92h40M90 112h46" stroke="#17402a" stroke-width="7" stroke-linecap="round"/>`,
bolt:`<circle cx="100" cy="100" r="74" fill="#f2c94c"/><path d="M110 30l-50 82h34l-10 58 52-86h-34z" fill="#17402a"/>`,
calc:`<rect x="46" y="22" width="108" height="156" rx="16" fill="#f4efe2"/><rect x="60" y="38" width="80" height="30" rx="6" fill="#17402a"/><g fill="#e5533d">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${60+c*28}" y="${82+r*28}" width="22" height="20" rx="5"/>`).join('')).join('')}</g>`,
clip:`<rect x="44" y="30" width="112" height="146" rx="12" fill="#f4efe2"/><rect x="74" y="20" width="52" height="22" rx="8" fill="#e5533d"/><path d="M64 70h72M64 92h60M64 114h72M64 136h44" stroke="#9aa59d" stroke-width="7" stroke-linecap="round"/>`,
body:`<path d="M100 14c-16 0-26 12-26 26c0 12 6 20 12 24l-28 16c-12 6-18 18-18 34v76h120v-76c0-16-6-28-18-34l-28-16c6-4 12-12 12-24c0-14-10-26-26-26z" fill="#4f8f66"/><path d="M80 92q20-10 40 0q-4 22-20 30q-16-8-20-30z" fill="#e7837a"/><path d="M72 84q14-8 26 0q-6 16-26 10z" fill="#9b3b32"/><path d="M80 150v-18q0-6 6-6h28q6 0 6 6v18" fill="none" stroke="#c77b5a" stroke-width="8"/>`,
mix:`<path d="M100 18l22 48 52 6-38 36 10 52-46-26-46 26 10-52-38-36 52-6z" fill="#fff"/>`,
match:`<rect x="24" y="44" width="68" height="40" rx="10" fill="#f4efe2"/><rect x="24" y="116" width="68" height="40" rx="10" fill="#f4efe2"/><rect x="108" y="44" width="68" height="40" rx="10" fill="#9fd3e6"/><rect x="108" y="116" width="68" height="40" rx="10" fill="#9fd3e6"/><path d="M92 64l16 72M92 136l16-72" stroke="#f2c94c" stroke-width="6" stroke-linecap="round"/>`,
sort:`<rect x="20" y="104" width="72" height="72" rx="12" fill="#f2c94c"/><rect x="108" y="104" width="72" height="72" rx="12" fill="#9fd3e6"/><rect x="70" y="22" width="60" height="44" rx="10" fill="#f4efe2"/><path d="M100 70l-34 28M100 70l34 28" stroke="#f4efe2" stroke-width="6" stroke-linecap="round"/>`,
order:`${[0,1,2].map(i=>`<rect x="40" y="${30+i*50}" width="120" height="36" rx="10" fill="${['#f4efe2','#f2c94c','#9fd3e6'][i]}"/><circle cx="60" cy="${48+i*50}" r="10" fill="#17402a"/>`).join('')}`,
quiz:`<circle cx="100" cy="100" r="74" fill="#f4efe2"/><path d="M78 78q0-26 24-26q22 0 22 22q0 14-14 20q-10 6-10 18v6" fill="none" stroke="#17402a" stroke-width="12" stroke-linecap="round"/><circle cx="100" cy="146" r="8" fill="#17402a"/>`
};
const art = k => `<svg viewBox="0 0 200 200" aria-hidden="true">${ART[k] || ART.quiz}</svg>`;

// ---------- storage ----------
const KEY = 'bela-studies-v1';
let S = {xp:0, subj:{}};
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(S, JSON.parse(r)); } catch (e) {}
try { const old = JSON.parse(localStorage.getItem('bela-nutri-v1') || 'null'); if (old && !S.migrated) { S.xp += old.xp || 0; S.migrated = 1; } } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ps = id => S.subj[id] || (S.subj[id] = {xp:0, best:{}});
const addXP = (sid, n) => { S.xp += n; ps(sid).xp += n; save(); };
const setBest = (sid, key, v) => { const b = ps(sid).best; b[key] = Math.max(b[key] || 0, v); save(); };
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmt = n => Number(n).toLocaleString('en-US');

// ---------- body svg ----------
function body(o) {
  o = o || {};
  const g = (id, inner) => `<g class="org${o.hl === id ? ' hl' : ''}" data-org="${id}"${o.tap ? ` role="button" tabindex="0" aria-label="${ORG[id]}"` : ''}>${inner}</g>`;
  let s = `<svg viewBox="-115 0 530 380" role="img" aria-label="Digestive system"><path d="M150 8c-26 0-40 18-40 40c0 18 8 30 18 36l-40 22c-20 10-28 30-28 56v210h180V162c0-26-8-46-28-56l-40-22c10-6 18-18 18-36c0-22-14-40-40-40z" fill="#24573a" stroke="#3c7a55" stroke-width="2"/>` +
    g('large', `<path d="M100 342V246q0-10 10-10h86q10 0 10 10v96" fill="none" stroke="#c77b5a" stroke-width="16" stroke-linecap="round"/>`) +
    g('small', `<path d="M124 260q31-10 60 2q6 10-29 11q-35 2-31 15q8 12 58 8q8 12-26 16q-32 4-26 18" fill="none" stroke="#f0a493" stroke-width="9" stroke-linecap="round"/>`) +
    g('liver', `<path d="M78 118q42-16 97 0q-5 32-43 50q-36 12-52-8q-10-20-2-42z" fill="#9b3b32" stroke="#7a2a23" stroke-width="2"/>`) +
    g('gall', `<ellipse cx="116" cy="174" rx="9" ry="12" fill="#7fb04a" stroke="#5a8a2f" stroke-width="2"/>`) +
    g('eso', `<path d="M150 64v46q0 18 18 30" fill="none" stroke="#e8a0a0" stroke-width="9" stroke-linecap="round"/>`) +
    g('stomach', `<path d="M166 132q30-14 48 8q14 28-8 56q-20 18-46 10q-10-6-4-16q26 2 36-16q6-18-12-24q-12-4-14-18z" fill="#e7837a" stroke="#c45e55" stroke-width="2"/>`) +
    g('panc', `<path d="M132 212q28-12 68-6q14 4 6 12q-36 4-70 4q-10-2-4-10z" fill="#f2c94c" stroke="#c9a12c" stroke-width="2"/>`) +
    g('mouth', `<ellipse cx="150" cy="58" rx="14" ry="6" fill="#e5533d" stroke="#b33a28" stroke-width="2"/>`);
  if (o.labels != null) ORDER.forEach((id, i) => {
    const [x, y, side, px, py] = LBL[id]; const v = i < o.labels ? 1 : 0;
    s += `<line class="lead" x1="${side === 'e' ? x + 4 : x - 4}" y1="${y - 5}" x2="${px}" y2="${py}" style="opacity:${v}"/><text class="lbl" x="${x}" y="${y}" text-anchor="${side === 'e' ? 'end' : 'start'}" style="opacity:${v}">${ORG[id]}</text>`;
  });
  return s + '</svg>';
}

// ---------- pages ----------
const app = document.getElementById('app');
const P = document.getElementById('play');
let R = null;

function route() { const h = location.hash.slice(1); return SUBJ[h] ? h : ''; }
function render() {
  const sid = route();
  if (sid) subjectPage(sid); else homePage();
}
function unitsDone(sid) { const s = SUBJ[sid]; if (!s) return 0; const b = ps(sid).best; return s.units.filter(u => b[u.id + ':quiz']).length; }

function homePage() {
  app.innerHTML = `<div class="wrap"><div class="top"><div><h1>Bela Studies</h1><p class="sub">Everything you study, in one place</p></div><div class="xp"><b>★</b>${fmt(S.xp)} XP</div></div>
  <div class="folders">${FOLDERS.map(f => {
    const s = SUBJ[f.id];
    if (!s) return `<button class="folder soon" style="--f:${f.c}" data-go="soon" aria-label="${f.name}, coming soon"><span class="tag">Coming soon</span>${art(f.art)}<strong>${f.name}</strong><small>${f.code}</small></button>`;
    const d = unitsDone(f.id), n = s.units.length;
    return `<button class="folder" style="--f:${f.c}" data-go="${f.id}">${art(f.art)}<strong>${f.name}</strong><small>${f.code} · ${d}/${n} units</small><span class="meter"><i style="width:${d / n * 100}%"></i></span></button>`;
  }).join('')}</div>
  <p class="tip" id="tip">Works offline: add this page to your Home Screen and open it once with internet. After that it opens on a plane too.</p></div>`;
}

function subjectPage(sid) {
  const s = SUBJ[sid], b = ps(sid).best;
  const acts = [];
  if (s.body) acts.push(['body', 'Body map'], ['explore', 'Explore digestion']);
  acts.push(['tf', 'True or false'], ['cases', 'Patient cases']);
  if (s.calc) acts.push(['calc', 'Calculations']);
  acts.push(['mix', 'Mixed review']);
  const icon = {body:'body', explore:'gut', tf:'bolt', cases:'clip', calc:'calc', mix:'mix'};
  app.innerHTML = `<div class="wrap"><button class="backbtn" data-go="">‹ All subjects</button>
  <div class="top"><div><h1>${s.name}</h1><p class="sub">${s.code} · ${s.units.length} units</p></div><div class="xp"><b>★</b>${fmt(ps(sid).xp)} XP</div></div>
  <div class="acts">${acts.map(([k, l]) => `<button class="act" data-sact="${k}">${art(icon[k])}${l}</button>`).join('')}</div>
  ${s.units.map((u, i) => `<div class="unit"><small>Unit ${i + 1} · ${u.mod}</small><span>${u.name}</span></div><div class="nodes"><button class="node${b[u.id + ':quiz'] ? ' done' : ''}" style="--u:${u.c}" data-unit="${i}" aria-label="Open ${u.name}">${art(u.art)}</button><p>${u.qs.length} questions · ${u.cards.length} cards · ${u.games.length} games</p></div>`).join('')}
  <div style="text-align:center"><button class="reset" data-reset="${sid}">Reset ${s.name} progress</button></div></div>`;
}

function unitMenu(sid, ui) {
  const u = SUBJ[sid].units[ui], b = ps(sid).best;
  const gname = {match:'Match pairs', sort:'Sort it', order:'Put in order'};
  const items = [['quiz', 'quiz', 'Lesson', `${u.qs.length} questions`, b[u.id + ':quiz'] ? `${b[u.id + ':quiz']}/${u.qs.length}` : ''],
    ['cards', 'cards', 'Flashcards', `${u.cards.length} cards`, b[u.id + ':cards'] ? '✓' : '']]
    .concat(u.games.map((g, gi) => ['g' + gi, g.type, g.title, gname[g.type], b[u.id + ':g' + gi] ? '✓' : '']));
  const m = document.createElement('div');
  m.className = 'menu';
  m.innerHTML = `<div class="box" role="dialog" aria-label="${u.name}"><h3>${u.name}</h3><p>${u.mod}</p>${items.map(([k, ic, t, sub, done]) => `<button class="mi" data-mi="${k}">${art(ic)}<span><strong>${t}</strong><small>${sub}</small></span><em>${done}</em></button>`).join('')}</div>`;
  m.addEventListener('click', e => {
    if (e.target === m) return m.remove();
    const it = e.target.closest('[data-mi]'); if (!it) return;
    m.remove(); const k = it.dataset.mi;
    if (k === 'quiz') quiz(sid, shuf(u.qs.map(q => ({...q, art:u.art}))), u.name, u.id + ':quiz');
    else if (k === 'cards') cards(sid, u.cards, u.name, u.id + ':cards');
    else { const gi = +k.slice(1), g = u.games[gi]; ({match, sort:sortG, order:orderG})[g.type](sid, g, g.title, u.id + ':' + k); }
  });
  document.body.appendChild(m);
  m.querySelector('.mi').focus({preventScroll:true});
}

function subjAct(sid, k) {
  const s = SUBJ[sid];
  if (k === 'body') quiz(sid, shuf(s.units.flatMap(u => u.qs.filter(q => q.t === 'tap'))).slice(0, 12), 'Body map', 'body');
  if (k === 'explore') explore();
  if (k === 'tf') tf(sid);
  if (k === 'cases') quiz(sid, shuf(s.cases.map(c => ({...c, t:'mc'}))).slice(0, 8), 'Patient cases', 'cases');
  if (k === 'calc') quiz(sid, calcItems(8), 'Calculations', 'calc');
  if (k === 'mix') quiz(sid, shuf(s.units.flatMap(u => u.qs.map(q => ({...q, art:u.art})))).slice(0, 15), 'Mixed review', 'mix');
}

// ---------- play shell ----------
function open(html) { P.innerHTML = html; P.classList.add('on'); document.body.style.overflow = 'hidden'; }
function closeP() { if (R && R.timer) clearInterval(R.timer); P.classList.remove('on'); P.innerHTML = ''; document.body.style.overflow = ''; R = null; render(); }
const bar = pct => `<div class="bar"><button class="x" data-act="close" aria-label="Close">×</button><div class="prog"><i style="width:${pct}%"></i></div></div>`;
const setProg = pct => { const i = P.querySelector('.prog i'); if (i) i.style.width = pct + '%'; };
const PRAISE = ['Correct!', 'Nicely done!', 'You got it!', 'Great job!'];
function sheet(ok, msg) {
  const sh = P.querySelector('#sh');
  sh.className = 'sheet ' + (ok ? 'ok' : 'bad');
  sh.innerHTML = `<h3>${ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Incorrect'}</h3><p>${msg}</p><button data-act="next">Continue</button>`;
  P.querySelectorAll('[data-act=check],.grp').forEach(b => b.disabled = true);
  requestAnimationFrame(() => sh.classList.add('on'));
  sh.querySelector('button').focus({preventScroll:true});
}
function finish(o) {
  addXP(R.sid, o.xp);
  if (R.key && o.best != null) setBest(R.sid, R.key, o.best);
  R.done = true;
  open(bar(100) + `<div class="end"><h2>${o.h}</h2><p>${R.title}</p><div class="stats">${o.big.map(([v, l]) => `<div><b>${v}</b>${l}</div>`).join('')}<div><b>+${o.xp}</b>XP</div></div>${o.missed && o.missed.length ? `<h3>Review what you missed</h3>${o.missed.map(m => `<div class="miss"><strong>${m.h}</strong>${m.e || ''}</div>`).join('')}` : (o.note ? `<p>${o.note}</p>` : '')}<button class="check" data-act="close">Done</button>${R.again ? '<button class="ghost" data-act="again">Play again</button>' : ''}</div>`);
}

// ---------- quiz ----------
function quiz(sid, items, title, key) {
  if (!items.length) return;
  R = {kind:'quiz', sid, title, key, queue:items.map(q => ({...q})), total:items.length, i:0, right:0, xp:0, missed:[], sel:null, again:() => key === 'calc' ? quiz(sid, calcItems(8), title, key) : quiz(sid, shuf(items), title, key)};
  qShow();
}
function qShow() {
  const q = R.queue[R.i], tap = q.t === 'tap'; R.sel = null;
  const ord = tap ? [] : shuf(q.o.map((_, i) => i));
  const stage = tap ? body({tap:1}) : q.s ? `<div class="story"><span>Case</span><p>${q.s}</p></div>` : art(q.art || 'quiz');
  const qt = q.t === 'fill' ? q.q.replace('___', '<span class="blank" id="bl">&nbsp;</span>') : q.q;
  open(bar(R.right / R.total * 100) + `<div class="stage">${stage}</div><div class="panel"><p class="q">${qt}</p>${tap ? '<p class="hint">Tap an organ on the body.</p>' : `<div class="opts">${ord.map(i => `<button class="opt" data-act="pick" data-v="${i}">${q.o[i]}</button>`).join('')}</div>`}<button class="check" data-act="check" disabled>Check</button></div><div class="sheet" id="sh"></div>`);
}
function qPick(v, el) {
  if (P.querySelector('.sheet.on')) return;
  R.sel = v;
  P.querySelectorAll('.opt.sel,.org.sel').forEach(e => e.classList.remove('sel'));
  el.classList.add('sel');
  const bl = P.querySelector('#bl'); if (bl) { bl.textContent = el.textContent; bl.classList.add('f'); }
  P.querySelector('[data-act=check]').disabled = false;
}
const ans = q => q.t === 'tap' ? ORG[q.a] : q.o[q.a];
function qCheck() {
  const q = R.queue[R.i], ok = R.sel === q.a;
  if (ok) { R.right++; if (!q.retry) R.xp += 10; }
  else if (!q.retry) { R.queue.push({...q, retry:true}); R.missed.push(q); }
  setProg(R.right / R.total * 100);
  if (q.t === 'tap') P.querySelector('.stage').innerHTML = body({hl:q.a});
  sheet(ok, (ok ? '' : `Answer: <b>${ans(q)}</b>. `) + q.e);
}
function qNext() {
  R.i++;
  if (R.i < R.queue.length) return qShow();
  const first = R.total - R.missed.length;
  finish({h: first === R.total ? 'Perfect!' : 'Lesson done!', big:[[`${first}/${R.total}`, 'first try']], xp:R.xp, best:first,
    missed:R.missed.map(q => ({h: q.t === 'fill' ? q.q.replace('___', ans(q)) : `${q.s ? q.s + ' ' : ''}${q.q} ${ans(q)}`, e:q.e}))});
}

// ---------- flashcards ----------
function cards(sid, list, title, key) {
  R = {kind:'cards', sid, title, key, queue:shuf(list), total:list.length, i:0, known:0, again:() => cards(sid, list, title, key)};
  cShow();
}
function cShow() {
  const c = R.queue[R.i];
  open(bar(R.known / R.total * 100) + `<div class="cardwrap"><button class="flip" data-act="flip" aria-label="Flip card"><div class="face front"><small>${R.title}</small><span>${c[0]}</span><em>Tap to flip</em></div><div class="face back"><small>${c[0]}</small><span>${c[1]}</span></div></button></div><div class="panel two"><button class="ghost" data-act="cagain">Again</button><button class="check" data-act="cgot">Got it</button></div>`);
}
function cNext(got) {
  if (got) R.known++; else R.queue.push(R.queue[R.i]);
  R.i++;
  if (R.i < R.queue.length) return cShow();
  finish({h:'Deck done!', big:[[R.total, 'cards'], [R.queue.length - R.total, 'repeats']], xp:R.total * 2, best:1, note:'Use "Again" on cards you are not sure about. They come back at the end.'});
}

// ---------- match ----------
function match(sid, g, title, key) {
  const pick = shuf(g.pairs).slice(0, 5);
  R = {kind:'match', sid, title, key, pick, n:pick.length, done:0, miss:0, selL:null, again:() => match(sid, g, title, key)};
  const L = shuf(pick.map((_, i) => i)), Rr = shuf(pick.map((_, i) => i));
  open(bar(0) + `<div class="game"><p class="gq">Tap one on the left, then its match on the right.</p><div class="cols"><div>${L.map(i => `<button class="tile" data-act="ml" data-i="${i}">${pick[i][0]}</button>`).join('')}</div><div>${Rr.map(i => `<button class="tile r" data-act="mr" data-i="${i}">${pick[i][1]}</button>`).join('')}</div></div></div>`);
}
function mLeft(el) {
  if (el.classList.contains('ok')) return;
  P.querySelectorAll('.tile.sel').forEach(t => t.classList.remove('sel'));
  el.classList.add('sel'); R.selL = +el.dataset.i;
}
function mRight(el) {
  if (el.classList.contains('ok')) return;
  const l = P.querySelector('.tile.sel');
  if (R.selL == null || !l) { el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 400); return; }
  if (+el.dataset.i === R.selL) {
    [l, el].forEach(t => { t.classList.remove('sel'); t.classList.add('ok'); t.disabled = true; });
    R.done++; R.selL = null; setProg(R.done / R.n * 100);
    if (R.done === R.n) setTimeout(() => finish({h: R.miss ? 'All matched!' : 'Perfect match!', big:[[R.n, 'pairs'], [R.miss, 'mistakes']], xp:Math.max(5, R.n * 6 - R.miss * 3), best:1,
      missed:R.miss ? R.pick.map(p => ({h:p[0], e:p[1]})) : []}), 450);
  } else {
    R.miss++;
    [l, el].forEach(t => t.classList.add('bad'));
    setTimeout(() => { el.classList.remove('bad'); l.classList.remove('bad'); }, 450);
  }
}

// ---------- sort ----------
function sortG(sid, g, title, key) {
  R = {kind:'sort', sid, title, key, g, items:shuf(g.items), i:0, right:0, missed:[], again:() => sortG(sid, g, title, key)};
  sShow();
}
function sShow() {
  const it = R.items[R.i];
  open(bar(R.i / R.items.length * 100) + `<div class="game"><p class="gq">${R.g.q}</p><div class="bigcard">${it[0]}</div><div class="groups">${R.g.groups.map((gn, gi) => `<button class="grp" data-act="sg" data-v="${gi}">${gn}</button>`).join('')}</div></div><div class="sheet" id="sh"></div>`);
}
function sPick(v) {
  if (P.querySelector('.sheet.on')) return;
  const it = R.items[R.i], ok = v === it[1];
  if (ok) R.right++; else R.missed.push({h:`${it[0]}: ${R.g.groups[it[1]]}`, e:it[2] || ''});
  P.querySelector('.bigcard').classList.add(ok ? 'okf' : 'badf');
  sheet(ok, `${it[0]}: <b>${R.g.groups[it[1]]}</b>.${it[2] ? ' ' + it[2] : ''}`);
}
function sNext() {
  R.i++;
  if (R.i < R.items.length) return sShow();
  const n = R.items.length;
  finish({h: R.right === n ? 'All sorted!' : 'Sorted!', big:[[`${R.right}/${n}`, 'correct']], xp:R.right * 4, best:1, missed:R.missed});
}

// ---------- order ----------
function orderG(sid, g, title, key) {
  R = {kind:'order', sid, title, key, g, pos:0, miss:0, again:() => orderG(sid, g, title, key)};
  const sh = shuf(g.steps.map((_, i) => i));
  open(bar(0) + `<div class="game"><p class="gq">${g.q}</p><ol class="built" id="built"></ol><div class="chips">${sh.map(i => `<button class="chip" data-act="oc" data-i="${i}">${g.steps[i]}</button>`).join('')}</div></div>`);
}
function oPick(el) {
  const i = +el.dataset.i, n = R.g.steps.length;
  if (i === R.pos) {
    const li = document.createElement('li'); li.textContent = el.textContent;
    P.querySelector('#built').appendChild(li); el.remove(); R.pos++; setProg(R.pos / n * 100);
    if (R.pos === n) setTimeout(() => finish({h: R.miss ? 'In order!' : 'Perfect order!', big:[[n, 'steps'], [R.miss, 'mistakes']], xp:Math.max(5, n * 5 - R.miss * 2), best:1,
      missed:R.miss ? [{h:'Correct order', e:R.g.steps.map((s, k) => `${k + 1}. ${s}`).join('<br>')}] : []}), 450);
  } else { R.miss++; el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 450); }
}

// ---------- true or false ----------
function tf(sid) {
  R = {kind:'tf', sid, title:'True or false', key:'tf', pool:shuf(SUBJ[sid].tf), i:0, right:0, missed:[], t:60, again:() => tf(sid)};
  tShow();
  R.timer = setInterval(() => {
    if (!R || R.kind !== 'tf' || R.done) return;
    R.t--; const el = P.querySelector('#tm'); if (el) el.textContent = R.t + 's';
    setProg(R.t / 60 * 100);
    if (R.t <= 0) tEnd();
  }, 1000);
}
function tShow() {
  if (R.i >= R.pool.length) return tEnd();
  const s = R.pool[R.i];
  open(bar(R.t / 60 * 100) + `<div class="game"><div class="timer" id="tm">${R.t}s</div><div class="bigcard" id="tc">${s[0]}</div><div class="groups"><button class="grp" data-act="tfa" data-v="1">True</button><button class="grp" data-act="tfa" data-v="0">False</button></div><p class="score">Score: ${R.right}</p></div>`);
}
function tPick(v) {
  if (R.lock) return; R.lock = true;
  const s = R.pool[R.i], ok = (v === 1) === s[1];
  if (ok) R.right++; else R.missed.push({h:`${s[0]} ${s[1] ? 'True' : 'False'}.`, e:s[2]});
  P.querySelector('#tc').classList.add(ok ? 'okf' : 'badf');
  setTimeout(() => { R.lock = false; if (!R || R.done) return; R.i++; tShow(); }, 380);
}
function tEnd() {
  clearInterval(R.timer);
  finish({h: R.i >= R.pool.length ? 'You finished them all!' : 'Time!', big:[[R.right, 'correct'], [R.missed.length, 'wrong']], xp:R.right * 5, best:R.right, missed:R.missed});
}

// ---------- calculations ----------
function numOpts(c, d1, d2) {
  const o = [c]; for (const d of [d1, d2]) { let x = d; while (o.includes(x)) x = x + 7; o.push(x); }
  return o;
}
function calcItems(n) {
  const out = [];
  const kinds = shuf([0, 1, 2, 3, 4, 0, 1, 2, 3, 4]);
  for (let k = 0; k < n; k++) {
    const t = kinds[k % kinds.length];
    if (t === 0) {
      const c = rnd(10, 60), p = rnd(5, 40), f = rnd(3, 25), a = c * 4 + p * 4 + f * 9;
      const o = numOpts(a, (c + p + f) * 4, a + rnd(15, 40)).map(fmt);
      out.push({t:'mc', art:'calc', q:`A snack has ${c} g carbs, ${p} g protein and ${f} g fat. How many kcal?`, o, a:0, e:`(${c} × 4) + (${p} × 4) + (${f} × 9) = ${fmt(a)} kcal.`});
    } else if (t === 1) {
      const f = rnd(6, 28), total = rnd(Math.max(300, f * 9 + 60), 800), a = Math.round(f * 9 / total * 100);
      const o = numOpts(a, Math.round(f * 4 / total * 100), a + rnd(8, 15)).map(x => x + '%');
      out.push({t:'mc', art:'calc', q:`A meal has ${total} kcal and ${f} g fat. What % of the calories come from fat?`, o, a:0, e:`${f} g × 9 = ${f * 9} kcal from fat. ${f * 9} ÷ ${total} × 100 = ${a}%.`});
    } else if (t === 2) {
      const kcal = [1800, 2000, 2200, 2400, 2600][rnd(0, 4)], pct = [45, 50, 55, 60, 65][rnd(0, 4)], e = kcal * pct / 100, a = Math.round(e / 4);
      const o = numOpts(a, Math.round(e / 9), a + rnd(30, 60)).map(x => x + ' g');
      out.push({t:'mc', art:'calc', q:`You eat ${fmt(kcal)} kcal a day and want ${pct}% from carbs. How many grams of carbs is that?`, o, a:0, e:`${fmt(kcal)} × ${pct / 100} = ${fmt(e)} kcal. ${fmt(e)} ÷ 4 = ${a} g.`});
    } else if (t === 3) {
      const kg = rnd(48, 105), cm = rnd(152, 192), m = cm / 100, a = (kg / (m * m)).toFixed(1);
      const o = [a, (kg / m / 2).toFixed(1), (kg / (m * m) + rnd(3, 6)).toFixed(1)];
      if (new Set(o).size < 3) o[1] = (+o[1] + 1.3).toFixed(1);
      out.push({t:'mc', art:'calc', q:`What is the BMI of someone who weighs ${kg} kg and is ${m.toFixed(2)} m tall?`, o, a:0, e:`BMI = kg ÷ m². ${kg} ÷ (${m.toFixed(2)} × ${m.toFixed(2)}) = ${a}.`});
    } else {
      const kg = rnd(45, 100), a = Math.round(kg * 0.8);
      const o = numOpts(a, Math.round(kg * 1.8), Math.round(kg * 0.4)).map(x => x + ' g');
      out.push({t:'mc', art:'calc', q:`How many grams of protein does a healthy ${kg} kg adult need a day (RDA)?`, o, a:0, e:`RDA = 0.8 g per kg. ${kg} × 0.8 = ${a} g.`});
    }
  }
  return out;
}

// ---------- explore ----------
function explore() {
  R = {kind:'explore', sid:'nutrition', title:'Explore digestion'};
  open(bar(0) + `<div class="ex"><div class="fig">${body({labels:0})}</div><input type="range" id="rg" min="0" max="8" value="0" aria-label="Reveal organ names"><div class="note" id="nt"><strong>Drag the slider</strong><p>Each step names the next organ in the path food takes.</p></div></div>`);
}
function reveal(n) {
  P.querySelectorAll('.lbl').forEach((e, i) => e.style.opacity = i < n ? 1 : 0);
  P.querySelectorAll('.lead').forEach((e, i) => e.style.opacity = i < n ? 1 : 0);
  P.querySelectorAll('.org').forEach(e => e.classList.toggle('hl', n > 0 && e.dataset.org === ORDER[n - 1]));
  setProg(n / 8 * 100);
  const nt = P.querySelector('#nt');
  if (n > 0) { const id = ORDER[n - 1]; nt.innerHTML = `<strong>${ORG[id]}</strong><p>${NOTE[id]}</p>`; }
}

// ---------- events ----------
app.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) { if (go.dataset.go === 'soon') { const t = document.getElementById('tip'); t.textContent = 'This folder is coming soon. Ask Claude to fill it with what you studied.'; return; } location.hash = go.dataset.go; return; }
  const sa = e.target.closest('[data-sact]'); if (sa) return subjAct(route(), sa.dataset.sact);
  const un = e.target.closest('[data-unit]'); if (un) return unitMenu(route(), +un.dataset.unit);
  const rs = e.target.closest('[data-reset]');
  if (rs) { if (rs.dataset.c) { const sid = rs.dataset.reset; S.xp -= ps(sid).xp; S.subj[sid] = {xp:0, best:{}}; save(); render(); } else { rs.dataset.c = 1; rs.textContent = 'Tap again to reset'; } }
});
P.addEventListener('click', e => {
  const a = e.target.closest('[data-act]');
  const org = e.target.closest('.org[role]');
  if (org && R && R.kind === 'quiz') return qPick(org.dataset.org, org);
  if (!a) return;
  const k = a.dataset.act;
  if (k === 'close') return closeP();
  if (k === 'again') { const f = R.again; R = null; return f(); }
  if (k === 'pick') return qPick(+a.dataset.v, a);
  if (k === 'check') return qCheck();
  if (k === 'next') return ({quiz:qNext, sort:sNext})[R.kind]();
  if (k === 'flip') return a.classList.toggle('on');
  if (k === 'cgot') return cNext(true);
  if (k === 'cagain') return cNext(false);
  if (k === 'ml') return mLeft(a);
  if (k === 'mr') return mRight(a);
  if (k === 'sg') return sPick(+a.dataset.v);
  if (k === 'oc') return oPick(a);
  if (k === 'tfa') return tPick(+a.dataset.v);
});
P.addEventListener('keydown', e => {
  const g = e.target.closest && e.target.closest('.org[role]');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); qPick(g.dataset.org, g); }
});
P.addEventListener('input', e => { if (e.target.id === 'rg') reveal(+e.target.value); });
addEventListener('hashchange', () => { document.querySelectorAll('.menu').forEach(m => m.remove()); render(); scrollTo(0, 0); });
render();
}
