// ASL engine: animated signer, real-video player with a mouth cover, sign lessons, practice, fingerspelling and the sign dictionary.
(function () {
'use strict';
const A = window.APP, SG = window.ASL_SIGNS || {}, LET = window.ASL_LETTERS || {};
const P = document.getElementById('play');
const shuf = A.shuf;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));

// ---------- hands ----------
const FINGER = {pinky:[-19, 34, -16], ring:[-7, 44, -6], middle:[5, 48, 4], index:[17, 44, 14]};
function finger(name, st) {
  const [x, len, ang] = FINGER[name], w = 11;
  if (st === 'c') return `<rect x="${x - w / 2}" y="-16" width="${w}" height="18" rx="5" fill="#fff" stroke="#222" stroke-width="3"/><path d="M${x - 4} -6h8" stroke="#222" stroke-width="2"/>`;
  if (st === 'b') return `<g transform="rotate(${ang * .6} ${x} 0)"><rect x="${x - w / 2}" y="-20" width="${w}" height="24" rx="5" fill="#fff" stroke="#222" stroke-width="3"/><ellipse cx="${x}" cy="-22" rx="6.5" ry="5" fill="#fff" stroke="#222" stroke-width="3"/></g>`;
  const a = st === 's' ? ang : ang * .25;
  return `<g transform="rotate(${a} ${x} 2)"><rect x="${x - w / 2}" y="${-len}" width="${w}" height="${len + 4}" rx="5.5" fill="#fff" stroke="#222" stroke-width="3"/><path d="M${x - 3} ${-len + 6}h6" stroke="#222" stroke-width="1.5"/></g>`;
}
function thumb(st) {
  if (st === 'o') return `<g transform="rotate(-58 22 26)"><rect x="17" y="-8" width="12" height="36" rx="6" fill="#fff" stroke="#222" stroke-width="3"/></g>`;
  if (st === 'a') return `<g transform="rotate(8 26 20)"><rect x="21" y="-6" width="12" height="34" rx="6" fill="#fff" stroke="#222" stroke-width="3"/></g>`;
  return `<rect x="-14" y="10" width="40" height="12" rx="6" fill="#fff" stroke="#222" stroke-width="3"/>`;
}
const SHAPES = {
  '5':{f:'ssss', t:'o'}, '1':{f:'cccE', t:'x'}, 'bent':{f:'bbbb', t:'a'}, 'claw':{f:'bbbb', t:'o'}, 'ILY':{f:'eccE', t:'o'},
  'open8':{f:'ssbs', t:'o'}, '8':{f:'sscs', t:'x'}, 'noOpen':{f:'ccee', t:'o'}, 'noClose':{f:'ccbb', t:'a'}
};
function drawHand(k) {
  const s = SHAPES[k], names = ['pinky', 'ring', 'middle', 'index'];
  const fs = s.f.split('').map((c, i) => finger(names[i], c === 'E' ? 'e' : c)).join('');
  return `<g>${fs}<rect x="-26" y="-6" width="52" height="50" rx="17" fill="#fff" stroke="#222" stroke-width="3"/>${thumb(s.t)}</g>`;
}
const IMG = {flat:'B', flatO:'O'};
// a hand centred on (0,0), about 80 units tall
function hand(k) {
  const L = /^[A-Z]$/.test(k) ? k : IMG[k];
  if (L) return `<image href="asl/hands/${L}.svg" x="-42" y="-54" width="84" height="104" preserveAspectRatio="xMidYMid meet"/>`;
  return `<g transform="translate(0 2) scale(.98)">${drawHand(SHAPES[k] ? k : '5')}</g>`;
}
const HSNAME = {flat:'flat hand (B)', flatO:'flat O', '5':'open hand (5)', '1':'index finger (1)', bent:'bent hand', claw:'claw', ILY:'I-LOVE-YOU', open8:'open 8', '8':'8', noOpen:'2 fingers + thumb', noClose:'fingers closed on thumb'};
const hsName = k => /^[A-Z]$/.test(k) ? k + ' hand' : (HSNAME[k] || k);

// ---------- animated signer ----------
const LOC = {forehead:[178, 52], temple:[150, 60], eye:[176, 80], cheek:[164, 108], ear:[146, 96], mouth:[190, 118], chin:[188, 136], jaw:[168, 132], chest:[186, 214], chestR:[166, 196], shoulder:[118, 176], front:[170, 246]};
const HEAD = {forehead:1, temple:1, eye:1, cheek:1, ear:1, mouth:1, chin:1, jaw:1};
const MOV = {
  tap:['aTap', 0, -10], fwd:['aMove', 18, 34, 1.25], out:['aMove', -44, -6, 1.05], fold:['aFold'], shake:['aShake'], slide:['aMove', 34, 0],
  together:['aMove', 26, 0], nod:['aNod'], snap:['aTap', 0, -4], circle:['aCircle'], down:['aMove', 6, 70], brushUp:['aCircle'],
  droop:['aTwist', 0, 0, 1, 40], hug:['aPulse'], hold:['aShake'], wiggle:['aNod'], wave:['aWave'], circleTap:['aCircle'], roll:['aTwist', 0, 0, 1, -70],
  flick:['aMove', -6, -26], deaf:['aMove', 40, 26], learn:['aMove', 14, -150], flipTap:['aTwist', 0, 0, 1, 160], slow:['aMove', 34, -8, 1, 0, 3.6],
  downTo:['aMove', 22, 140], rock:['aRock'], arc:['aArc'], family:['aCircle'], hook:['aTap', 6, -6], clasp:['aMove', 0, 26], tilt:['aTwist', 0, 0, 1, -38],
  squeeze:['aSqueeze'], twist:['aTwist', 0, 0, 1, 70], zig:['aZig'], pull:['aMove', 0, 26, .85], lift:['aMove', 0, -46], home:['aMove', -12, -26]
};
function signer(g, opt) {
  opt = opt || {};
  const s = SG[g]; if (!s) return '';
  const [lx, ly] = LOC[s.loc] || LOC.front;
  const sym = s.two === 'sym';
  let x = lx, y = ly + (HEAD[s.loc] ? 38 : 0);
  if (sym && !HEAD[s.loc]) x = Math.min(x, 156);
  if (sym && HEAD[s.loc]) x = 168;
  const m = MOV[s.mov] || ['aPulse'], dur = m[5] || 2.4;
  const st = `--dx:${m[1] || 0}px;--dy:${m[2] || 0}px;--s:${m[3] || 1};--r:${m[4] || 0}deg;animation:${m[0]} ${dur}s ease-in-out infinite`;
  const shape = s.hs2 ? `<g style="animation:aOut ${dur}s infinite">${hand(s.hs)}</g><g style="animation:aIn ${dur}s infinite">${hand(s.hs2)}</g>` : hand(s.hs);
  const dom = `<g transform="translate(${x} ${y})"><g class="am" style="${st}">${shape}</g></g>`;
  let base = '';
  if (s.two && !sym) {
    const bx = s.mov === 'downTo' ? x + 40 : x + 34, by = s.mov === 'downTo' ? 262 : y + 34;
    base = `<g transform="translate(${400 - bx} ${by})"><g transform="translate(${2 * bx - 400} 0) scale(-1 1)">${hand(s.two)}</g></g>`;
  }
  const two = sym ? `<g transform="translate(400 0) scale(-1 1)">${dom}</g>` : '';
  const face = s.face === 'wh' ? 'down' : s.face === 'yn' ? 'up' : s.face === 'sad' || s.face === 'sorry' ? 'sad' : s.face === 'happy' ? 'happy' : '';
  const [mx, my] = LOC[s.loc] || LOC.front;
  return `<svg class="asls" viewBox="0 0 400 300" role="img" aria-label="Animation of the sign ${esc(g)}">
<rect width="400" height="300" fill="#fdf3e4"/>
<path d="M70 300C72 214 118 172 200 172C282 172 328 214 330 300Z" fill="#4f7fd6"/><path d="M182 150h36v28h-36z" fill="#e8b48f"/><path d="M178 172l22 20 22-20" fill="none" stroke="#3b63ad" stroke-width="4"/>
<circle cx="148" cy="98" r="11" fill="#e8b48f"/><circle cx="252" cy="98" r="11" fill="#e8b48f"/>
<circle cx="200" cy="96" r="52" fill="#f1c39e"/>
<path d="M148 92C146 50 176 38 200 38C232 38 256 54 252 92C246 70 230 62 200 62C176 62 156 70 148 92Z" fill="#5a3a28"/>
<g class="brow ${face}"><path d="M172 84q10-6 20 0" stroke="#5a3a28" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M208 84q10-6 20 0" stroke="#5a3a28" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<circle cx="182" cy="98" r="4.5" fill="#2b1d14"/><circle cx="218" cy="98" r="4.5" fill="#2b1d14"/>
${face === 'happy' ? '<circle cx="172" cy="116" r="7" fill="#f4a3a3" opacity=".7"/><circle cx="228" cy="116" r="7" fill="#f4a3a3" opacity=".7"/>' : ''}
<circle cx="${mx}" cy="${my}" r="11" fill="none" stroke="#e5533d" stroke-width="3" stroke-dasharray="4 4" class="aloc"/>
${base}${two}${dom}
${opt.label === false ? '' : `<text x="14" y="30" class="asl-cap">${esc(g)}</text>`}
</svg>`;
}
function letterPic(l, cls) { return `<img class="${cls || 'lpic'}" src="asl/hands/${l}.svg" alt="ASL letter ${l}">`; }

// ---------- real video with a mouth cover ----------
const COVKEY = 'asl-cover';
let cover = {top:24, left:30, w:40, h:15, on:true};
try { Object.assign(cover, JSON.parse(localStorage.getItem(COVKEY) || '{}')); } catch (e) {}
const saveCover = () => { try { localStorage.setItem(COVKEY, JSON.stringify(cover)); } catch (e) {} };
function videoBtn(id, title) {
  if (!id) return '';
  return `<div class="ytbox" data-yt="${id}"><button class="ghost ytgo" data-aact="ytplay" data-id="${id}">▶ Watch a real person${title ? ' (in a sentence)' : ''}</button></div>`;
}
function videoHTML(id, title) {
  if (!navigator.onLine) return `<p class="ytoff">The real video needs internet. The animation above works offline.</p>`;
  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1`;
  return `<div class="ytwrap"><iframe src="${src}" title="ASL video" allow="autoplay; encrypted-media" allowfullscreen></iframe>
<div class="mcover${cover.on ? '' : ' off'}" style="top:${cover.top}%;left:${cover.left}%;width:${cover.w}%;height:${cover.h}%"><span>drag me over the mouth</span><i class="mrz" aria-label="Resize"></i></div></div>
${title ? `<p class="ytt">This video shows the sign inside a sentence: <b>${esc(title)}</b></p>` : ''}
<div class="ytctl"><button data-aact="yrate" data-r=".5">0.5×</button><button data-aact="yrate" data-r=".75">0.75×</button><button data-aact="yrate" data-r="1">1×</button><button data-aact="yrep">↺ Replay</button><button data-aact="ycov">${cover.on ? 'Hide cover' : 'Cover mouth'}</button></div>
<p class="ytcred">Video: Dr. Bill Vicars, Lifeprint.com</p>`;
}
function ytCmd(box, func, args) {
  const f = box && box.querySelector('iframe'); if (!f) return;
  f.contentWindow.postMessage(JSON.stringify({event:'command', func, args:args || []}), '*');
}
// dragging / resizing the cover
let drag = null;
P.addEventListener('pointerdown', e => {
  const c = e.target.closest('.mcover'); if (!c) return;
  e.preventDefault();
  const wrap = c.parentElement.getBoundingClientRect();
  drag = {c, wrap, rz:!!e.target.closest('.mrz'), x:e.clientX, y:e.clientY, start:{...cover}};
  c.setPointerCapture(e.pointerId);
});
P.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = (e.clientX - drag.x) / drag.wrap.width * 100, dy = (e.clientY - drag.y) / drag.wrap.height * 100, s = drag.start;
  if (drag.rz) { cover.w = Math.max(10, Math.min(100 - s.left, s.w + dx)); cover.h = Math.max(6, Math.min(100 - s.top, s.h + dy)); }
  else { cover.left = Math.max(0, Math.min(100 - s.w, s.left + dx)); cover.top = Math.max(0, Math.min(100 - s.h, s.top + dy)); }
  Object.assign(drag.c.style, {top:cover.top + '%', left:cover.left + '%', width:cover.w + '%', height:cover.h + '%'});
});
const endDrag = () => { if (drag) { drag = null; saveCover(); } };
P.addEventListener('pointerup', endDrag); P.addEventListener('pointercancel', endDrag);

// ---------- shared bits ----------
const R = () => A.getR();
function fb(ok, msg) {
  const sh = P.querySelector('#sh');
  sh.className = 'sheet ' + (ok ? 'ok' : 'bad');
  sh.innerHTML = `<h3>${ok ? ['Correct!', 'Nice!', 'You got it!', 'Great job!'][Math.floor(Math.random() * 4)] : 'Not quite'}</h3><p>${msg}</p><button data-aact="next">Continue</button>`;
  requestAnimationFrame(() => sh.classList.add('on'));
}
function signCard(g) {
  const s = SG[g], lab = ['Hand', 'Where', 'Move', 'Face'];
  return `<div class="asl-anim">${signer(g)}</div>
<div class="howlist">${s.how.map((h, i) => `<p><b>${lab[Math.min(i, 3)] === 'Face' && !/^Face/.test(h) ? '' : ''}${i < 3 ? lab[i] + ':' : ''}</b> ${esc(h)}</p>`).join('')}</div>
${s.yt ? videoBtn(s.yt, s.ytt) : `<p class="ytoff">No free real video for this one yet. <a href="https://www.lifeprint.com/asl101/pages-signs/${s.lp}.htm" target="_blank" rel="noopener">See it on Lifeprint ↗</a></p>`}`;
}
function letterCard(l) {
  return `<div class="lbig">${letterPic(l, 'lpic big')}</div><p class="ltip">${esc(LET[l])}</p>`;
}

// ---------- 1. Learn the signs ----------
function lesson(sid, u) {
  const items = u.letters ? u.letters.map(l => ({l})) : u.signs.map(g => ({g}));
  const steps = [];
  items.forEach((it, i) => { steps.push(it); if ((i + 1) % 4 === 0 && i < items.length - 1) steps.push({check:items.slice(Math.max(0, i - 3), i + 1)}); });
  if (u.letters) steps.push({compare:true});
  steps.push({check:shuf(items).slice(0, 4)});
  A.setR({kind:'asl-learn', sid, u, title:u.name + ' · Learn the signs', key:u.id + ':signs', steps, i:0, right:0, total:0, again:() => lesson(sid, u)});
  lsShow();
}
function lsShow() {
  const r = R(), st = r.steps[r.i], pct = r.i / r.steps.length * 100;
  const back = r.i > 0 ? '<button class="ghost lback" data-aact="lprev">‹ Back</button>' : '';
  if (st.check) {
    const pool = st.check, ans = pool[Math.floor(Math.random() * pool.length)];
    const others = shuf((r.u.letters || r.u.signs).filter(x => x !== (ans.l || ans.g))).slice(0, 3);
    r.q = {a:ans.l || ans.g, o:shuf([ans.l || ans.g, ...others])};
    A.open(A.bar(pct) + `<div class="lcard"><p class="lcheck">Quick check</p><p class="q">Which ${ans.l ? 'letter' : 'sign'} is this?</p>${ans.l ? `<div class="lbig">${letterPic(ans.l, 'lpic big')}</div>` : `<div class="asl-anim">${signer(ans.g, {label:false})}</div>`}
<div class="opts">${r.q.o.map(o => `<button class="opt" data-aact="lpick" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div><div class="sheet" id="sh"></div>`);
    return;
  }
  let body;
  if (st.compare) {
    const groups = window.ASL_LOOKALIKE.filter(gr => gr.some(l => r.u.letters.includes(l)));
    body = `<p class="lstep">Look-alikes</p><h2>Do not mix these up</h2>${groups.map(gr => `<div class="lrow">${gr.map(l => `<figure>${letterPic(l, 'lpic sm')}<figcaption>${l}</figcaption></figure>`).join('')}</div>`).join('')}<p class="hint2">Look at the thumb and how many fingers are up.</p>`;
  } else if (st.l) body = `<p class="lstep">${r.u.mod} · Letter</p><h2 class="glossh">${st.l}</h2>${letterCard(st.l)}`;
  else body = `<p class="lstep">${r.u.mod} · New sign</p><h2 class="glossh">${esc(st.g)}</h2>${signCard(st.g)}`;
  A.open(A.bar(pct) + `<div class="lcard">${body}</div><div class="panel lpanel">${back}<button class="check" data-aact="lnext">Continue</button></div>`);
}
function lsNext() {
  const r = R(); r.i++;
  if (r.i < r.steps.length) return lsShow();
  const n = (r.u.letters || r.u.signs).length;
  A.finish({h:'Signs learned!', big:[[n, r.u.letters ? 'letters' : 'signs'], [`${r.right}/${r.total}`, 'checks right']], xp:20, best:1, note:'Next: Sign practice, to test yourself with the animations and the real videos.'});
}

// ---------- 2. Sign practice ----------
function practice(sid, u) {
  const qs = [];
  if (u.letters) {
    const all = Object.keys(LET);
    u.letters.forEach(l => {
      const look = (window.ASL_LOOKALIKE.find(g => g.includes(l)) || []).filter(x => x !== l);
      const wrong = shuf(look.length >= 3 ? look : look.concat(shuf(all.filter(x => x !== l && !look.includes(x))))).slice(0, 3);
      qs.push({t:'l2txt', a:l, o:shuf([l, ...wrong])});
    });
    shuf(u.letters).slice(0, 4).forEach(l => {
      const wrong = shuf(u.letters.filter(x => x !== l)).slice(0, 2);
      qs.push({t:'txt2l', a:l, o:shuf([l, ...wrong])});
    });
    const words = WORDS.filter(w => w.split('').some(c => u.letters.includes(c)) && w.length <= 5);
    shuf(words).slice(0, 4).forEach(w => qs.push({t:'spell', a:w, o:shuf([w, ...shuf(words.filter(x => x !== w && x.length === w.length).concat(shuf(WORDS.filter(x => x !== w))))].slice(0, 4))}));
    qs.forEach(q => { if (q.t === 'spell') q.o = shuf([q.a, ...q.o.filter(x => x !== q.a).slice(0, 3)]); });
  } else {
    const pool = u.signs;
    const four = g => shuf([g, ...shuf(pool.filter(x => x !== g)).slice(0, 3)]);
    pool.forEach(g => qs.push({t:'see', a:g, o:four(g)}));
    shuf(pool).slice(0, 4).forEach(g => qs.push({t:'pick2', a:g, o:shuf([g, shuf(pool.filter(x => x !== g))[0]])}));
    (u.sent || []).forEach(([s, a, en]) => {
      const fs = a.includes('-') && a.length > 3;
      const opts = fs ? ['B-E-L-A', 'L-U-C-A-S', 'A-N-A', 'M-A-X'].filter(x => x !== a).slice(0, 3) : shuf(pool.concat(['PLEASE', 'WANT', 'LIKE', 'FINE']).filter(x => x !== a && !s.includes(x))).filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3);
      qs.push({t:'fill', s, a, en, o:shuf([a, ...opts])});
    });
    if (navigator.onLine) {
      shuf(pool.filter(g => SG[g].yt)).slice(0, 4).forEach(g => qs.push({t:'real', a:g, o:four(g)}));
      const sv = (window.ASL_SENT_VIDEOS || []).filter(v => pool.some(g => v[1].includes(g.split('-')[0])));
      shuf(sv).slice(0, 2).forEach(v => { const others = shuf(window.ASL_SENT_VIDEOS.filter(x => x !== v)).slice(0, 2).map(x => x[2]); qs.push({t:'sentv', id:v[0], a:v[2], o:shuf([v[2], ...others])}); });
    }
  }
  const list = shuf(qs).slice(0, 14);
  A.setR({kind:'asl-prac', sid, u, title:u.name + ' · Sign practice', key:u.id + ':practice', queue:list, total:list.length, i:0, right:0, missed:[], again:() => practice(sid, u)});
  prShow();
}
function prShow() {
  const r = R(), q = r.queue[r.i]; r.sel = null;
  let stage = '', ask = '', opts;
  const btns = () => `<div class="opts">${q.o.map(o => `<button class="opt" data-aact="ppick" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  if (q.t === 'l2txt') { ask = 'Which letter is this?'; stage = `<div class="lbig">${letterPic(q.a, 'lpic big')}</div>`; opts = btns(); }
  else if (q.t === 'txt2l') { ask = `Choose the letter ${q.a}`; opts = `<div class="lchoose">${q.o.map(o => `<button class="lopt" data-aact="ppick" data-v="${o}">${letterPic(o, 'lpic')}</button>`).join('')}</div>`; }
  else if (q.t === 'spell') { ask = 'What word is spelled?'; stage = `<div class="spellrow">${q.a.split('').map((c, i) => `<span style="animation-delay:${i * .9}s">${letterPic(c, 'lpic')}</span>`).join('')}</div><button class="ghost small" data-aact="respell">↺ Spell again</button>`; opts = btns(); }
  else if (q.t === 'see') { ask = 'Which sign is this?'; stage = `<div class="asl-anim">${signer(q.a, {label:false})}</div>`; opts = btns(); }
  else if (q.t === 'pick2') { ask = `Choose the sign ${q.a}`; opts = `<div class="two">${q.o.map(o => `<button class="sopt" data-aact="ppick" data-v="${esc(o)}">${signer(o, {label:false})}</button>`).join('')}</div>`; }
  else if (q.t === 'fill') { ask = `Fill the gap: <b>${esc(q.s).replace('___', '<span class="blank" id="bl">&nbsp;</span>')}</b><br><small>${esc(q.en)}</small>`; opts = btns(); }
  else if (q.t === 'real') { ask = 'Which sign is in the video?'; stage = videoHTML(SG[q.a].yt, ''); opts = btns(); }
  else if (q.t === 'sentv') { ask = 'What does this sentence mean?'; stage = videoHTML(q.id, ''); opts = btns(); }
  A.open(A.bar(r.right / r.total * 100) + `<div class="lcard aprac"><p class="q">${ask}</p><div class="ytbox">${stage}</div>${opts}</div><div class="panel"><button class="check" data-aact="pcheck" disabled>Check</button></div><div class="sheet" id="sh"></div>`);
}
function prCheck() {
  const r = R(), q = r.queue[r.i], ok = r.sel === q.a;
  if (ok) r.right++; else if (!q.retry) { r.queue.push({...q, retry:true}); r.missed.push(q); }
  A.setProg(r.right / r.total * 100);
  let msg = ok ? '' : `Answer: <b>${esc(q.a)}</b>. `;
  if (q.t === 'l2txt' || q.t === 'txt2l') msg += esc(LET[q.a]);
  else if (SG[q.a]) msg += esc(SG[q.a].how.join(' '));
  else if (q.t === 'fill') msg += esc(q.en);
  fb(ok, msg);
}
function prNext() {
  const r = R(); r.i++;
  if (r.i < r.queue.length) return prShow();
  const first = r.total - r.missed.length;
  A.finish({h: first === r.total ? 'Perfect!' : 'Practice done!', big:[[`${first}/${r.total}`, 'first try']], xp:first * 10, best:first,
    missed:r.missed.map(q => ({h:q.a, e:q.t === 'l2txt' || q.t === 'txt2l' ? LET[q.a] : SG[q.a] ? SG[q.a].how.join(' ') : (q.en || '')}))});
}

// ---------- 3. Fingerspelling trainer ----------
const WORDS = ['CAT', 'DOG', 'BUS', 'CAR', 'MAP', 'JAM', 'ZIP', 'FOX', 'HAT', 'SUN', 'BOX', 'MOM', 'DAD', 'JOB', 'VAN', 'WAX', 'YES', 'KEY', 'BED', 'CUP', 'HIGH', 'QUIZ', 'TAXI', 'KIWI', 'JUMP', 'WAVE', 'ZOO', 'BELA', 'LUCAS', 'ANA', 'MAX', 'ZOE', 'JACK', 'GOLF', 'FISH', 'MILK', 'PINK', 'BLUE', 'RED', 'GREEN', 'PIZZA', 'APPLE', 'HOUSE', 'BEACH', 'MUSIC', 'DANCE', 'QUEEN', 'MIAMI', 'TEXAS', 'BRAZIL', 'ORLANDO', 'HELLO', 'COFFEE', 'DOCTOR', 'PILOT', 'NURSE', 'CHEF', 'TACO', 'SUSHI', 'LEMON'];
function spell(sid) {
  A.setR({kind:'asl-spell', sid, title:'Fingerspelling', key:'aspell', speed:1, mode:'read', i:0, right:0, done:0, again:() => spell(sid)});
  spShow();
}
function spShow() {
  const r = R();
  const tabs = `<div class="ctabs aspt"><button class="${r.mode === 'read' ? 'on' : ''}" data-aact="spmode" data-m="read">Read it</button><button class="${r.mode === 'show' ? 'on' : ''}" data-aact="spmode" data-m="show">Spell any word</button></div>`;
  if (r.mode === 'read') {
    r.word = WORDS[Math.floor(Math.random() * WORDS.length)];
    const sp = [1.3, .9, .55][r.speed] || .9;
    A.open(A.bar(Math.min(100, r.done * 10)) + `<div class="lcard">${tabs}<p class="q">Watch the letters. What word is it?</p>
<div class="spellbig" id="spb" data-sp="${sp}"></div>
<div class="sprow"><button class="ghost small" data-aact="spgo">↺ Again</button><span>Speed</span>${['Slow', 'Normal', 'Fast'].map((l, i) => `<button class="ghost small${r.speed === i ? ' on' : ''}" data-aact="spspeed" data-s="${i}">${l}</button>`).join('')}</div>
<input id="spin" class="spin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Type the word">
<p class="score">Right: ${r.right} of ${r.done}</p></div><div class="panel"><button class="check" data-aact="spcheck">Check</button></div><div class="sheet" id="sh"></div>`);
    spPlay();
  } else {
    A.open(A.bar(0) + `<div class="lcard">${tabs}<p class="q">Type a word (your name!) and see how to spell it.</p>
<input id="spany" class="spin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="e.g. BELA" value="${esc(r.any || '')}">
<div class="spellgrid" id="spg"></div><p class="hint2">Tip: keep your hand still near your shoulder. For double letters, slide a little.</p></div>`);
    spAny();
  }
}
function spPlay() {
  const r = R(), box = P.querySelector('#spb'); if (!box) return;
  clearTimeout(r.tm);
  const sp = +box.dataset.sp * 1000, letters = r.word.split('');
  let i = 0;
  const step = () => {
    if (!P.contains(box)) return;
    if (i >= letters.length) { box.innerHTML = '<span class="spdone">?</span>'; return; }
    const l = letters[i], dbl = i > 0 && letters[i - 1] === l;
    box.innerHTML = `<img class="lpic big${dbl ? ' dbl' : ''}" src="asl/hands/${l}.svg" alt="">`;
    i++; r.tm = setTimeout(step, sp);
  };
  step();
}
function spAny() {
  const r = R(), inp = P.querySelector('#spany'); if (!inp) return;
  r.any = inp.value.toUpperCase().replace(/[^A-Z ]/g, '');
  P.querySelector('#spg').innerHTML = r.any.split('').map(c => c === ' ' ? '<span class="gap"></span>' : `<figure>${letterPic(c, 'lpic sm')}<figcaption>${c}</figcaption></figure>`).join('');
}
function spCheck() {
  const r = R(), v = (P.querySelector('#spin').value || '').toUpperCase().trim();
  if (!v) return;
  const ok = v === r.word; r.done++; if (ok) r.right++;
  if (ok && r.right % 5 === 0) A.addXP(r.sid, 10);
  fb(ok, ok ? `It was <b>${r.word}</b>.` : `It was <b>${r.word}</b>. Tap Again on the next one if it is too fast, or choose Slow.`);
}

// ---------- 4. Sign dictionary ----------
function dict(sid) {
  A.setR({kind:'asl-dict', sid, title:'Sign dictionary', q:'', again:() => dict(sid)});
  dShow();
}
function dShow() {
  const r = R();
  const signs = Object.keys(SG).sort(), letters = Object.keys(LET);
  A.open(A.bar(0) + `<div class="lcard adict"><h2>Sign dictionary</h2><input id="adq" class="spin" placeholder="Search a sign, e.g. MOM" autocomplete="off" value="${esc(r.q)}">
<div class="adlist" id="adl"></div></div>`);
  const draw = () => {
    const q = r.q.trim().toUpperCase();
    const s = signs.filter(g => !q || g.includes(q)), l = letters.filter(x => !q || x === q || ('LETTER ' + x).includes(q));
    P.querySelector('#adl').innerHTML = s.map(g => `<button class="adi" data-aact="dopen" data-g="${esc(g)}"><b>${esc(g)}</b><small>${esc(SG[g].how[0])}</small></button>`).join('') +
      (l.length ? `<p class="lstep">Letters</p><div class="lchoose wrap">${l.map(x => `<button class="lopt" data-aact="dlet" data-l="${x}">${letterPic(x, 'lpic')}<span>${x}</span></button>`).join('')}</div>` : '') +
      (!s.length && !l.length ? '<p class="ytoff">Not in the dictionary yet. Ask Claude to add it!</p>' : '');
  };
  draw();
  P.querySelector('#adq').addEventListener('input', e => { r.q = e.target.value; draw(); });
}
function dOpen(g, l) {
  A.open(A.bar(0) + `<div class="lcard"><h2 class="glossh">${esc(g || l)}</h2>${g ? signCard(g) : letterCard(l)}</div><div class="panel lpanel"><button class="ghost lback" data-aact="dback">‹ Dictionary</button></div>`);
}

// ---------- clicks ----------
P.addEventListener('click', e => {
  const a = e.target.closest('[data-aact]'); if (!a) return;
  const r = R(); if (!r || !/^asl/.test(r.kind)) return;
  const k = a.dataset.aact;
  if (k === 'ytplay') { const box = a.closest('.ytbox'); box.innerHTML = videoHTML(a.dataset.id, SG[Object.keys(SG).find(g => SG[g].yt === a.dataset.id)]?.ytt); return; }
  if (k === 'yrate') return ytCmd(a.closest('.ytbox') || P, 'setPlaybackRate', [+a.dataset.r]);
  if (k === 'yrep') { const b = a.closest('.ytbox') || P; ytCmd(b, 'seekTo', [0, true]); ytCmd(b, 'playVideo'); return; }
  if (k === 'ycov') { cover.on = !cover.on; saveCover(); P.querySelectorAll('.mcover').forEach(c => c.classList.toggle('off', !cover.on)); a.textContent = cover.on ? 'Hide cover' : 'Cover mouth'; return; }
  if (k === 'lnext') return lsNext();
  if (k === 'lprev') { if (r.i > 0) { r.i--; lsShow(); } return; }
  if (k === 'lpick') {
    if (P.querySelector('.sheet.on')) return;
    const ok = a.dataset.v === r.q.a; r.total++; if (ok) r.right++;
    P.querySelectorAll('.opt').forEach(b => b.disabled = true);
    return fb(ok, ok ? '' : `Answer: <b>${esc(r.q.a)}</b>.`);
  }
  if (k === 'next') { if (r.kind === 'asl-learn') return lsNext(); if (r.kind === 'asl-prac') return prNext(); if (r.kind === 'asl-spell') return spShow(); }
  if (k === 'ppick') {
    if (P.querySelector('.sheet.on')) return;
    r.sel = a.dataset.v; P.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); a.classList.add('sel');
    const bl = P.querySelector('#bl'); if (bl) { bl.textContent = r.sel; bl.classList.add('f'); }
    P.querySelector('[data-aact=pcheck]').disabled = false; return;
  }
  if (k === 'pcheck') return prCheck();
  if (k === 'respell') { const row = P.querySelector('.spellrow'); row.innerHTML = row.innerHTML; return; }
  if (k === 'spmode') { r.mode = a.dataset.m; return spShow(); }
  if (k === 'spspeed') { r.speed = +a.dataset.s; const b = P.querySelector('#spb'); b.dataset.sp = [1.3, .9, .55][r.speed]; P.querySelectorAll('[data-aact=spspeed]').forEach(x => x.classList.toggle('on', x === a)); return spPlay(); }
  if (k === 'spgo') return spPlay();
  if (k === 'spcheck') return spCheck();
  if (k === 'dopen') return dOpen(a.dataset.g);
  if (k === 'dlet') return dOpen(null, a.dataset.l);
  if (k === 'dback') return dShow();
});
P.addEventListener('input', e => { if (e.target.id === 'spany') spAny(); });
P.addEventListener('keydown', e => { if (e.target.id === 'spin' && e.key === 'Enter') { e.preventDefault(); const r = R(); if (r && r.kind === 'asl-spell' && !P.querySelector('.sheet.on')) spCheck(); } });

window.ASLX = {
  run(k, sid, u) { if (k === 'asigns') lesson(sid, u); if (k === 'aprac') practice(sid, u); },
  act(k, sid) { if (k === 'aspell') { spell(sid); return true; } if (k === 'adict') { dict(sid); return true; } return false; },
  signer, hand
};
})();
