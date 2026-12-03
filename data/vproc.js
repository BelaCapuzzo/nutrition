// Helpers for "process" animations: things that move along paths, body parts, cells, vessels.
window.VP = (function () {
const {pop, fade, out, mv, T, pill, arr, eyes, buddy} = window.VL;
const P = {};
// move something along waypoints: pts[0] is where `inner` is drawn
P.walk = (pts, t0, seg, inner) => { let s = inner; for (let i = pts.length - 1; i >= 1; i--) { const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1]; s = `<g style="--dx:${dx}px;--dy:${dy}px;animation:shift ${seg}s ${t0 + (i - 1) * seg}s both">${s}</g>`; } return s; };
P.lab = (x, y, t, del, c, cls) => fade(del || 0, `<text x="${x}" y="${y}" class="${cls || 'vs'}" style="fill:${c || '#fff'}">${t}</text>`);
P.tag = (x, y, t, del, bgc, fg) => pop(del || 0, pill(x, y, t, bgc || '#f2c94c', fg));
P.dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="1.5"/>`;
P.chain = (x, y, n, cols, r, gap) => Array.from({length:n}, (_, i) => `${i ? `<line x1="${x + (i - 1) * (gap || 24)}" y1="${y}" x2="${x + i * (gap || 24)}" y2="${y}" stroke="#fff" stroke-width="3"/>` : ''}`).join('') + Array.from({length:n}, (_, i) => P.dot(x + i * (gap || 24), y, r || 9, cols[i % cols.length])).join('');
P.rbc = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><ellipse rx="16" ry="11" fill="#e5533d"/><ellipse rx="8" ry="5" fill="#c0392b"/></g>`;
P.vessel = (y, h, c) => `<rect x="0" y="${y}" width="400" height="${h || 50}" fill="${c || '#c0283a'}" opacity=".9"/><rect x="0" y="${y}" width="400" height="6" fill="#7d1219"/><rect x="0" y="${y + (h || 50) - 6}" width="400" height="6" fill="#7d1219"/>`;
P.flow = (y, n, t0, kind) => Array.from({length:n}, (_, i) => `<g style="--dx:460px;--dy:0px;animation:shift ${4 + i % 3}s ${(t0 || 0) + i * .7}s infinite linear">${kind ? kind(-40, y + (i % 2) * 10) : P.rbc(-40, y + (i % 2) * 10, .8)}</g>`).join('');
P.cellwall = (x, y, w, h, c, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${c || '#f7c95c'}" stroke="rgba(0,0,0,.25)" stroke-width="4"/>${label ? `<text x="${x + w / 2}" y="${y + h - 12}" class="vs" style="fill:#3b1a5c">${label}</text>` : ''}`;
P.door = (x, y, del) => `<g><rect x="${x - 10}" y="${y - 16}" width="20" height="32" rx="4" fill="#7b4ea8"/><g style="transform-origin:0 50%;animation:growX .6s ${del}s reverse both"><rect x="${x - 10}" y="${y - 16}" width="20" height="32" rx="4" fill="#3b1a5c"/></g></g>`;
P.key = (x, y, c) => `<g transform="translate(${x} ${y})"><circle r="7" fill="none" stroke="${c || '#f2c94c'}" stroke-width="4"/><path d="M7 0h16M17 0v6M22 0v5" stroke="${c || '#f2c94c'}" stroke-width="4"/></g>`;
P.glu = (x, y, s) => window.VL.hex(x, y, 9 * (s || 1), '#f2c94c');
P.fatDrop = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7d96b" stroke="#c99a1e" stroke-width="2"/>`;
P.villus = (x, y, h) => `<path d="M${x - 16} ${y}v-${h}a16 16 0 0 1 32 0v${h}" fill="#f0a493" stroke="#b33a28" stroke-width="3"/><path d="M${x - 6} ${y}v-${h - 4}a6 6 0 0 1 12 0v${h - 4}" fill="none" stroke="#c0283a" stroke-width="3"/><path d="M${x} ${y}v-${h - 2}" stroke="#f2c94c" stroke-width="3"/>`;
// simple torso with the digestive tract (400x300 space)
P.torso = () => `<path d="M140 300v-170q0-40 60-40t60 40v170z" fill="#f4c7a1" opacity=".35"/><circle cx="200" cy="48" r="34" fill="#f4c7a1" opacity=".5"/><path d="M186 62q14 8 28 0" stroke="#c0392b" stroke-width="4" fill="none"/>
<path d="M200 70v62" stroke="#f0a493" stroke-width="10" stroke-linecap="round"/>
<path d="M196 132q40-14 52 14q8 26-30 26q-22 0-24-20z" fill="#f0a493" stroke="#b33a28" stroke-width="3"/>
<path d="M164 196h72q0 14-72 14h72q0 14-72 14h72q0 14-72 14" stroke="#f7a6a0" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M150 250v-66h100v66" stroke="#c2557a" stroke-width="12" fill="none" stroke-linecap="round"/>`;
P.liver = (x, y) => `<path d="M${x - 40} ${y}q0-24 40-24q36 0 36 14q-10 20-76 10z" fill="#8a3324" opacity=".9"/>`;
P.boom = (x, y, del, c) => pop(del, `<g transform="translate(${x} ${y})">${[0, 60, 120, 180, 240, 300].map(a => `<line x1="${Math.cos(a * Math.PI / 180) * 8}" y1="${Math.sin(a * Math.PI / 180) * 8}" x2="${Math.cos(a * Math.PI / 180) * 18}" y2="${Math.sin(a * Math.PI / 180) * 18}" stroke="${c || '#f2c94c'}" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`);
P.meter = (x, y, h, fromP, toP, del, dur, c) => `<rect x="${x - 12}" y="${y - h}" width="24" height="${h}" rx="12" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="2"/><rect x="${x - 8}" y="${y - h * toP}" width="16" height="${h * toP}" rx="8" fill="${c || '#f2c94c'}" style="transform-origin:50% 100%;--s:1;animation:meterGo ${dur || 2}s ${del || 0}s both"/>`;
return P;
})();
