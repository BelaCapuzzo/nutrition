// Drawing + animation helpers for the animated lessons (400 x 300 scenes).
window.VL = (function () {
const A = (n, d, del, m) => `style="animation:${n} ${d}s ${del || 0}s ${m || 'both'}"`;
const L = {};
L.A = A;
L.pop = (del, inner, d) => `<g ${A('popIn', d || .5, del)}>${inner}</g>`;
L.fade = (del, inner, d) => `<g ${A('fadeIn', d || .6, del)}>${inner}</g>`;
L.out = (del, inner, d) => `<g ${A('fadeOut', d || .6, del)}>${inner}</g>`;
L.slide = (dir, del, inner, d) => `<g ${A({L:'slideL', R:'slideR', D:'dropIn', U:'riseIn'}[dir], d || 1.2, del)}>${inner}</g>`;
L.mv = (dx, dy, del, inner, d) => `<g style="--dx:${dx}px;--dy:${dy}px;animation:shift ${d || 1.2}s ${del}s both">${inner}</g>`;
L.scl = (s, del, inner, d) => `<g style="--s:${s};animation:scaleTo ${d || 1.4}s ${del}s both">${inner}</g>`;
L.bob = (inner, del) => `<g ${A('bob', 2.2, del || 0, 'infinite')}>${inner}</g>`;
L.pulse = (inner, del) => `<g ${A('pulse', 1.4, del || 0, 'infinite')}>${inner}</g>`;
L.spin = (inner, d, rev) => `<g ${A(rev ? 'spinR' : 'spin', d || 6, 0, 'infinite linear')}>${inner}</g>`;
L.svg = (bg, body) => `<svg viewBox="0 0 400 300" role="img">${bg}${body}</svg>`;
L.T = (x, y, t, f, c) => `<text x="${x}" y="${y}" class="${c || 'vs'}" style="fill:${f || '#fff'}">${t}</text>`;
L.pill = (x, y, t, bg, fg) => { const w = t.length * 8 + 26; return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="15" fill="${bg || '#f2c94c'}"/><text x="${x}" y="${y + 5}" class="vs" style="fill:${fg || '#2a2104'}">${t}</text>`; };
L.arr = (x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 10; c = c || '#fff'; return `<line x1="${x1}" y1="${y1}" x2="${x2 - Math.cos(a) * 6}" y2="${y2 - Math.sin(a) * 6}" stroke="${c}" stroke-width="${w || 4}" stroke-linecap="round"/><path d="M${x2} ${y2}L${x2 - h * Math.cos(a - .5)} ${y2 - h * Math.sin(a - .5)}L${x2 - h * Math.cos(a + .5)} ${y2 - h * Math.sin(a + .5)}z" fill="${c}"/>`; };
L.eyes = (x, y, s, mood) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="-9" cy="0" r="6.5" fill="#fff"/><circle cx="9" cy="0" r="6.5" fill="#fff"/><g ${A('blink', 4, 1, 'infinite')}><circle cx="-8" cy="1" r="3.4" fill="#1b1b2f"/><circle cx="10" cy="1" r="3.4" fill="#1b1b2f"/></g>${mood === 'sad' ? '<path d="M-7 15q7-7 14 0" stroke="#1b1b2f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : mood === 'wow' ? '<ellipse cx="0" cy="13" rx="4" ry="5" fill="#1b1b2f"/>' : '<path d="M-7 11q7 7 14 0" stroke="#1b1b2f" stroke-width="2.6" fill="none" stroke-linecap="round"/>'}</g>`;
L.buddy = (x, y, r, col, mood, stroke) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${stroke || 'rgba(0,0,0,.25)'}" stroke-width="3"/>${L.eyes(x, y - r * .1, r / 26, mood)}</g>`;
// backgrounds
const grad = (id, a, b) => `<defs><radialGradient id="${id}" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
const dots = (c) => [[40, 40, 14], [350, 60, 10], [60, 255, 12], [330, 258, 16], [200, 26, 7], [380, 160, 8], [20, 150, 9]].map(d => `<ellipse cx="${d[0]}" cy="${d[1]}" rx="${d[2] * 1.6}" ry="${d[2]}" fill="${c}" opacity=".22"/>`).join('');
L.bg = {
  purple: grad('gP', '#5b2d86', '#2a1245') + [0, 1, 2].map(i => `<path d="M${-20 + i * 160} 0q40 75 0 150t0 150M${20 + i * 160} 0q-40 75 0 150t0 150" stroke="#7b4ea8" stroke-width="5" fill="none" opacity=".3"/>`).join(''),
  orange: grad('gO', '#f6b25e', '#e07b2c') + dots('#7b2f5c'),
  teal: grad('gT', '#2aa3b8', '#0e4d63') + dots('#d8f2fb'),
  green: grad('gG', '#4f9a55', '#1d4a27') + dots('#cfe58a'),
  navy: grad('gN', '#34438a', '#141c3d') + dots('#9fd3e6'),
  pink: grad('gK', '#f3a6b8', '#b94a6c') + dots('#fff'),
  dark: `<rect width="400" height="300" fill="#17402a"/>`,
  cream: `<rect width="400" height="300" fill="#f4efe2"/>` + dots('#e5533d'),
  lab: grad('gL', '#3b4f63', '#16222e') + dots('#9fd3e6')
};
L.title = (ch, l1, l2, cap) => ({d: 6, cap, svg: () => L.svg(`<rect width="400" height="300" fill="#5a0f12"/>`, `
<rect x="40" y="40" width="320" height="220" rx="18" fill="#2a0b0c"/>
<g ${A('fadeIn', 1, 1.6)}><text x="200" y="${l2 ? 128 : 140}" class="vt" fill="#f2c94c">${ch}</text><text x="200" y="${l2 ? 172 : 186}" class="vh" fill="#f4efe2">${l1}</text>${l2 ? `<text x="200" y="210" class="vh" fill="#f4efe2">${l2}</text>` : ''}</g>
<g ${A('curtL', 1.6, .6)}><rect x="0" y="0" width="205" height="300" fill="#b3202b"/>${[20, 60, 100, 140, 180].map(x => `<path d="M${x} 0v300" stroke="#7d1219" stroke-width="10"/>`).join('')}</g>
<g ${A('curtR', 1.6, .6)}><rect x="195" y="0" width="205" height="300" fill="#b3202b"/>${[215, 255, 295, 335, 375].map(x => `<path d="M${x} 0v300" stroke="#7d1219" stroke-width="10"/>`).join('')}</g>
<rect x="0" y="0" width="400" height="26" fill="#d4a63a"/><path d="M0 26q25 18 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="#d4a63a"/>`)});
// characters and objects
L.cellC = (x, y, r, col, mood) => `<g><path d="M${x - r} ${y}q0-${r * 1.05} ${r} -${r}q${r} 0 ${r} ${r}q0 ${r * .95}-${r} ${r}q-${r} 0-${r}-${r}z" fill="${col || '#f7c95c'}" stroke="rgba(0,0,0,.25)" stroke-width="3"/>${L.eyes(x, y - r * .08, r / 28, mood)}</g>`;
L.nucleus = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6a4fb3" stroke="#3b1a5c" stroke-width="3"/><circle cx="${x + r * .25}" cy="${y - r * .2}" r="${r * .3}" fill="#9d86e0"/>`;
L.mito = (x, y, s, face) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><ellipse cx="0" cy="0" rx="46" ry="26" fill="#e7837a" stroke="#b33a28" stroke-width="3"/><path d="M-36 0q8-16 16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#f9d3cc" stroke-width="4"/>${face ? L.eyes(0, -10, .6) : ''}</g>`;
L.chloro = (x, y, s, face) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><ellipse cx="0" cy="0" rx="48" ry="28" fill="#6dbb5a" stroke="#2f6b2a" stroke-width="3"/>${[-24, 0, 24].map(dx => [0, 1, 2].map(k => `<rect x="${dx - 9}" y="${-10 + k * 7}" width="18" height="6" rx="3" fill="#2f6b2a"/>`).join('')).join('')}${face ? L.eyes(0, -16, .5) : ''}</g>`;
L.chromo = (x, y, col, s, single) => `<g transform="translate(${x} ${y}) scale(${s || 1})">${single ? `<rect x="-6" y="-26" width="12" height="52" rx="6" fill="${col}"/>` : `<rect x="-6" y="-28" width="12" height="56" rx="6" fill="${col}" transform="rotate(18)"/><rect x="-6" y="-28" width="12" height="56" rx="6" fill="${col}" transform="rotate(-18)"/>`}<circle cx="0" cy="0" r="5" fill="#fff" opacity=".7"/></g>`;
L.water = (x, y, s, face) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="-17" cy="15" r="11" fill="#f4efe2" stroke="#9aa59d" stroke-width="2"/><circle cx="17" cy="15" r="11" fill="#f4efe2" stroke="#9aa59d" stroke-width="2"/><circle cx="0" cy="0" r="18" fill="#e5533d" stroke="#a82e1f" stroke-width="2"/>${face ? L.eyes(0, -2, .55) : ''}</g>`;
L.hex = (x, y, r, col, label) => { const p = [0, 1, 2, 3, 4, 5].map(i => `${x + r * Math.cos(Math.PI / 3 * i + Math.PI / 6)},${y + r * Math.sin(Math.PI / 3 * i + Math.PI / 6)}`).join(' '); return `<polygon points="${p}" fill="${col || '#f2c94c'}" stroke="rgba(0,0,0,.3)" stroke-width="2.5"/>${label ? `<text x="${x}" y="${y + 5}" class="vs" style="fill:#2a2104">${label}</text>` : ''}`; };
L.atp = (x, y, n, s) => { const k = [0, 1, 2].slice(0, n == null ? 3 : n); return `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-44" y="-16" width="34" height="32" rx="8" fill="#4fb3d9"/><text x="-27" y="5" class="vs" style="fill:#0e2a3b">A</text>${k.map(i => `<line x1="${-10 + i * 22}" y1="0" x2="${2 + i * 22}" y2="0" stroke="#fff" stroke-width="4"/>`).join('')}${k.map(i => `<circle cx="${12 + i * 22}" cy="0" r="10" fill="#f2c94c" stroke="#c99a1e" stroke-width="2"/><text x="${12 + i * 22}" y="4" class="vtiny">P</text>`).join('')}</g>`; };
L.enz = (x, y, s, col, mood) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0-40a40 40 0 1 0 38 28h-22l-10-12l10-14h20a40 40 0 0 0-36-42z" fill="${col || '#b9a3f0'}" stroke="rgba(0,0,0,.3)" stroke-width="3"/>${L.eyes(-12, -8, .7, mood)}</g>`;
L.sub = (x, y, col) => `<path d="M${x - 14} ${y}l10-14h18v28h-18z" fill="${col || '#f2c94c'}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>`;
L.bilayer = (x, y, w, gap) => { const n = Math.floor(w / 22); let s = ''; for (let i = 0; i < n; i++) { const cx = x + 11 + i * 22; s += `<path d="M${cx - 3} ${y + 8}v18M${cx + 3} ${y + 8}v18M${cx - 3} ${y + 50 - 8 + (gap || 0)}v-18M${cx + 3} ${y + 50 - 8 + (gap || 0)}v-18" stroke="#f4efe2" stroke-width="3"/><circle cx="${cx}" cy="${y}" r="9" fill="#f2c94c"/><circle cx="${cx}" cy="${y + 50 + (gap || 0)}" r="9" fill="#f2c94c"/>`; } return s; };
L.sun = (x, y, r) => `<g>${L.spin(`<g transform="translate(${x} ${y})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="${Math.cos(a * Math.PI / 180) * (r + 6)}" y1="${Math.sin(a * Math.PI / 180) * (r + 6)}" x2="${Math.cos(a * Math.PI / 180) * (r + 18)}" y2="${Math.sin(a * Math.PI / 180) * (r + 18)}" stroke="#f2c94c" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`, 10)}<circle cx="${x}" cy="${y}" r="${r}" fill="#f2c94c"/>${L.eyes(x, y - 2, r / 30)}</g>`;
L.leaf = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-50 40q-6-90 100-100q6 96-100 100z" fill="#4fa34a" stroke="#2f6b2a" stroke-width="3"/><path d="M-50 40l90-90" stroke="#cfe58a" stroke-width="4"/></g>`;
L.box = (x, y, w, h, col, t, tc) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${col}"/>${t ? `<text x="${x + w / 2}" y="${y + h / 2 + 5}" class="vs" style="fill:${tc || '#fff'}">${t}</text>` : ''}`;
L.drop = (x, y, s, col) => `<path transform="translate(${x} ${y}) scale(${s || 1})" d="M0-16c8 12 12 18 12 24a12 12 0 0 1-24 0c0-6 4-12 12-24z" fill="${col || '#4fb3d9'}"/>`;
L.plus = (x, y, c) => `<path d="M${x} ${y - 8}v16M${x - 8} ${y}h16" stroke="${c || '#fff'}" stroke-width="4" stroke-linecap="round"/>`;
L.spark = (pts, del) => pts.map((p, i) => L.pop((del || 0) + i * .15, L.plus(p[0], p[1], p[2]))).join('');
return L;
})();
