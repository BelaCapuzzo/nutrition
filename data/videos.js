// Animated lessons. Each scene: d = seconds, cap = caption (English), svg = 400x300 drawing with CSS animations.
window.VIDEOS = window.VIDEOS || {};
(function () {
const an = (name, dur, delay, more) => `style="animation:${name} ${dur}s ${delay || 0}s ${more || 'both'}"`;
const sv = (bg, body) => `<svg viewBox="0 0 400 300" role="img">${bg}${body}</svg>`;
const eyes = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="-9" cy="0" r="6.5" fill="#fff"/><circle cx="9" cy="0" r="6.5" fill="#fff"/><g ${an('blink', 4, 1, 'infinite')}><circle cx="-8" cy="1" r="3.4" fill="#1b1b2f"/><circle cx="10" cy="1" r="3.4" fill="#1b1b2f"/></g><path d="M-7 11q7 7 14 0" stroke="#1b1b2f" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
const BASE = {A:'#e5533d', T:'#f2c94c', U:'#f7a545', G:'#4fb3d9', C:'#8fc45a'};
const purple = `<defs><radialGradient id="pg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#5b2d86"/><stop offset="1" stop-color="#2a1245"/></radialGradient></defs><rect width="400" height="300" fill="url(#pg)"/>${[0, 1, 2].map(i => `<path d="M${-20 + i * 160} 0q40 75 0 150t0 150" stroke="#7b4ea8" stroke-width="5" fill="none" opacity=".35"/><path d="M${20 + i * 160} 0q-40 75 0 150t0 150" stroke="#7b4ea8" stroke-width="5" fill="none" opacity=".35"/>`).join('')}`;
const orange = `<defs><radialGradient id="og" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="#f6b25e"/><stop offset="1" stop-color="#e07b2c"/></radialGradient></defs><rect width="400" height="300" fill="url(#og)"/>${[[40, 40, 14, '#c2557a'], [350, 60, 10, '#7b4ea8'], [60, 250, 12, '#7b4ea8'], [330, 255, 16, '#c2557a'], [200, 30, 7, '#f4efe2'], [380, 160, 8, '#f4efe2']].map(c => `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${c[2] * 1.6}" ry="${c[2]}" fill="${c[3]}" opacity=".55"/>`).join('')}`;

// A straight DNA ladder. bases = top strand letters. open = split strands apart.
function ladder(x, y, bases, open, hl) {
  const w = 34, pair = {A:'T', T:'A', G:'C', C:'G'};
  const top = bases.split('').map((b, i) => `<rect x="${x + i * w + 4}" y="${y - 30}" width="${w - 8}" height="26" rx="6" fill="${BASE[b]}"/><text x="${x + i * w + w / 2}" y="${y - 12}" class="vb">${b}</text>`).join('');
  const bot = bases.split('').map((b, i) => `<rect x="${x + i * w + 4}" y="${y + 4}" width="${w - 8}" height="26" rx="6" fill="${BASE[pair[b]]}"/><text x="${x + i * w + w / 2}" y="${y + 22}" class="vb">${pair[b]}</text>`).join('');
  const len = bases.length * w;
  return `${hl ? `<rect x="${x + hl[0] * w - 4}" y="${y - 46}" width="${(hl[1] - hl[0]) * w + 8}" height="92" rx="14" fill="#f2c94c" ${an('pulse', 1.6, 0, 'infinite')}/>` : ''}
  <g ${open ? an('up22', 1.2, open) : ''}><rect x="${x}" y="${y - 40}" width="${len}" height="10" rx="5" fill="#f4efe2"/>${top}</g>
  <g ${open ? an('down22', 1.2, open) : ''}><rect x="${x}" y="${y + 30}" width="${len}" height="10" rx="5" fill="#f4efe2"/>${bot}</g>`;
}
const pol = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g ${an('bob', 2.2, 0, 'infinite')}><path d="M-34 4q-4-34 30-36q36 0 36 32q2 30-34 32q-30 0-32-28z" fill="#e9a3e6" stroke="#b55fb1" stroke-width="3"/><path d="M-30 18l-14 12M-14 30l-4 16M10 30l6 16M28 16l14 10M30-10l14-8" stroke="#b55fb1" stroke-width="4" stroke-linecap="round"/>${[[-44, 30], [-18, 46], [16, 46], [42, 26], [44, -18]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#b55fb1"/>`).join('')}${eyes(0, -4, .9)}</g></g>`;
const ribo = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-58 0q0-54 58-54q58 0 58 54z" fill="#6aa9e8" stroke="#3b78c2" stroke-width="3"/>${eyes(0, -26, 1.1)}<path d="M-48 12h96q0 26-48 26q-48 0-48-26z" fill="#9cc7f0" stroke="#3b78c2" stroke-width="3"/></g>`;
const trna = (x, y, anti, aa, col) => `<g transform="translate(${x} ${y})"><line x1="0" y1="-40" x2="0" y2="-12" stroke="#4fa34a" stroke-width="6"/><circle cx="0" cy="-52" r="13" fill="${col || '#e5533d'}" stroke="#fff" stroke-width="2"/><text x="0" y="-48" class="vs">${aa}</text><circle cx="-16" cy="-4" r="13" fill="#8fc45a"/><circle cx="16" cy="-4" r="13" fill="#8fc45a"/><circle cx="0" cy="8" r="15" fill="#8fc45a"/>${eyes(0, 4, .55)}<rect x="-26" y="22" width="52" height="20" rx="6" fill="#f4efe2"/><text x="0" y="37" class="vc">${anti}</text></g>`;
const mrna = (x, y, codons, hlIdx, hlCol) => codons.map((c, i) => `<g><rect x="${x + i * 66}" y="${y}" width="62" height="28" rx="8" fill="${i === hlIdx ? (hlCol || '#fff3b0') : '#f7d96b'}" stroke="#c99a1e" stroke-width="2"/><text x="${x + i * 66 + 31}" y="${y + 20}" class="vc">${c}</text></g>`).join('');

window.VIDEOS.b16 = {
title: 'From DNA to Protein', mod: 'Chapters 16–17',
scenes: [
{d: 6, cap: "Chapter 16–17. Let's follow one gene as it turns into a protein.", svg: () => sv(`<rect width="400" height="300" fill="#5a0f12"/>`, `
<rect x="40" y="40" width="320" height="220" rx="18" fill="#2a0b0c"/>
<g ${an('fadeIn', 1, 1.6)}><text x="200" y="128" class="vt" fill="#f2c94c">Chapter 16–17</text><text x="200" y="172" class="vh" fill="#f4efe2">From DNA</text><text x="200" y="210" class="vh" fill="#f4efe2">to Protein</text></g>
<g ${an('curtL', 1.6, .6)}><rect x="0" y="0" width="205" height="300" fill="#b3202b"/>${[20, 60, 100, 140, 180].map(x => `<path d="M${x} 0v300" stroke="#7d1219" stroke-width="10"/>`).join('')}</g>
<g ${an('curtR', 1.6, .6)}><rect x="195" y="0" width="205" height="300" fill="#b3202b"/>${[215, 255, 295, 335, 375].map(x => `<path d="M${x} 0v300" stroke="#7d1219" stroke-width="10"/>`).join('')}</g>
<rect x="0" y="0" width="400" height="26" fill="#d4a63a"/><path d="M0 26q25 18 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="#d4a63a"/>`)},
{d: 8, cap: "Inside the nucleus, DNA holds the instructions for every protein. One section with one recipe is called a gene.", svg: () => sv(purple, `
<circle cx="200" cy="150" r="125" fill="#1c0b30" stroke="#a77bd6" stroke-width="6" ${an('popIn', .8, .2)}/>
<text x="200" y="48" class="vl" fill="#f4efe2" ${an('fadeIn', .6, .6)}>Nucleus</text>
<g ${an('fadeIn', .8, .9)}><g ${an('wiggle', 3, 0, 'infinite')}><path d="M90 150q27-40 55 0t55 0t55 0t55 0" stroke="#f4efe2" stroke-width="7" fill="none"/><path d="M90 150q27 40 55 0t55 0t55 0t55 0" stroke="#9fd3e6" stroke-width="7" fill="none"/>${[104, 132, 160, 188, 216, 244, 272, 300].map((x, i) => `<line x1="${x}" y1="${150 - [14, 14, 10, 14, 14, 10, 14, 14][i]}" x2="${x}" y2="${150 + [14, 14, 10, 14, 14, 10, 14, 14][i]}" stroke="${['#e5533d', '#4fb3d9', '#f2c94c', '#8fc45a'][i % 4]}" stroke-width="5"/>`).join('')}</g></g>
<rect x="196" y="112" width="68" height="76" rx="14" fill="none" stroke="#f2c94c" stroke-width="5" stroke-dasharray="8 6" ${an('popIn', .6, 3)}/>
<g ${an('popIn', .6, 3.4)}><rect x="186" y="208" width="88" height="30" rx="15" fill="#f2c94c"/><text x="230" y="229" class="vs" fill="#2a2104">a gene</text></g>`)},
{d: 8, cap: "RNA polymerase is the enzyme that reads genes. It finds the start of the gene, a spot called the promoter.", svg: () => sv(purple, `
${ladder(40, 150, 'ATGCCTTAA', 0, [0, 9])}
<g ${an('popIn', .6, 2.6)}><path d="M58 70v34" stroke="#f4efe2" stroke-width="4" marker-end=""/><path d="M50 96l8 12l8-12" fill="#f4efe2"/><text x="58" y="62" class="vs" fill="#f4efe2">promoter</text></g>
<g ${an('slideR', 1.8, .4)}>${pol(330, 240, 1)}</g>
<text x="330" y="292" class="vs" fill="#f4efe2" ${an('fadeIn', .5, 2)}>RNA polymerase</text>`)},
{d: 11, cap: "The partner rule: each letter has ONE partner. In RNA there is no T, so U takes its place. T pairs with A, A pairs with U, C pairs with G, G pairs with C.", svg: () => {
  const pr = [['T', 'A'], ['A', 'U'], ['C', 'G'], ['G', 'C']];
  return sv(purple, `<text x="200" y="40" class="vl" fill="#f2c94c" ${an('fadeIn', .5, .2)}>DNA letter → its RNA partner</text>
  <text x="110" y="78" class="vs" fill="#f4efe2">DNA</text><text x="290" y="78" class="vs" fill="#f7d96b">RNA</text>
  ${pr.map((q, i) => `<g ${an('popIn', .5, .8 + i * 1.3)}><rect x="86" y="${92 + i * 48}" width="48" height="38" rx="9" fill="${BASE[q[0]]}"/><text x="110" y="${118 + i * 48}" class="vb">${q[0]}</text>
  <path d="M150 ${111 + i * 48}h86" stroke="#f4efe2" stroke-width="4" stroke-dasharray="7 6"/><path d="M236 ${103 + i * 48}l14 8l-14 8z" fill="#f4efe2"/>
  <rect x="266" y="${92 + i * 48}" width="48" height="38" rx="9" fill="${BASE[q[1]]}"/><text x="290" y="${118 + i * 48}" class="vb">${q[1]}</text></g>`).join('')}
  <g ${an('popIn', .6, 6.4)}><rect x="322" y="146" width="70" height="26" rx="13" fill="#f2c94c"/><text x="357" y="164" class="vs" style="fill:#2a2104">no T!</text></g>`);
}},
{d: 12, cap: "The enzyme reads ONLY the bottom strand (the template) and writes the partner of each letter: T gives A, A gives U, C gives G, G gives C. So TAC GGA ATT becomes AUG CCU UAA.", svg: () => {
  const m = 'AUGCCUUAA'.split(''), t = 'TACGGAATT'.split('');
  return sv(purple, `${ladder(40, 110, 'ATGCCTTAA', .4).replace(/<g [^>]*up22[^>]*>/, '<g style="animation:up22 1.2s .4s both;opacity:.3">')}
  <text x="200" y="40" class="vs" fill="#f4efe2" ${an('fadeIn', .5, 1.4)}>top strand: not used this time</text>
  <g ${an('fadeIn', .5, 1.6)}><rect x="34" y="132" width="${9 * 34 + 12}" height="44" rx="10" fill="none" stroke="#f2c94c" stroke-width="3"/><text x="370" y="150" class="vs" fill="#f2c94c">read</text><text x="370" y="166" class="vs" fill="#f2c94c">this</text></g>
  ${m.map((b, i) => `<g ${an('popIn', .4, 2.2 + i * .6)}><path d="M${57 + i * 34} 178v16" stroke="#f2c94c" stroke-width="3" stroke-dasharray="4 3"/><rect x="${44 + i * 34}" y="${196}" width="26" height="28" rx="6" fill="${BASE[b]}"/><text x="${57 + i * 34}" y="216" class="vb">${b}</text></g>`).join('')}
  <g ${an('fadeIn', .5, 2)}><rect x="40" y="230" width="${9 * 34}" height="8" rx="4" fill="#f7d96b"/></g>
  <g ${an('fadeIn', .6, 7.8)}><text x="200" y="262" class="vs" fill="#f4efe2">T→A · A→U · C→G · G→C</text><text x="200" y="288" class="vl" fill="#f7d96b">new mRNA: AUG CCU UAA</text></g>
  <g style="--dx:310px;animation:shift 5.4s 2.2s both">${pol(40, 196, .62)}</g>`);
}},
{d: 10, cap: "Before leaving the nucleus, the mRNA is edited. Introns are cut out and exons are kept. It also gets a 5′ cap and a poly-A tail.", svg: () => sv(purple, `
<g><rect x="40" y="135" width="100" height="30" rx="8" fill="#f7d96b"/><text x="90" y="156" class="vs" fill="#2a2104">exon</text></g>
<g ${an('fall', 1.4, 3)}><rect x="150" y="135" width="100" height="30" rx="8" fill="#9aa59d"/><text x="200" y="156" class="vs" fill="#1b1b2f">intron</text></g>
<g style="--dx:-110px;animation:shift 1s 4.2s both"><rect x="260" y="135" width="100" height="30" rx="8" fill="#f7d96b"/><text x="310" y="156" class="vs" fill="#2a2104">exon</text></g>
<g ${an('popIn', .6, 1)}><g transform="translate(200 95)"><g ${an('snip', .5, 1.6, '4 alternate both')}><path d="M-4 0l-22-30M4 0l22-30" stroke="#f4efe2" stroke-width="6" stroke-linecap="round"/></g><circle cx="-26" cy="-34" r="9" fill="none" stroke="#f4efe2" stroke-width="5"/><circle cx="26" cy="-34" r="9" fill="none" stroke="#f4efe2" stroke-width="5"/></g></g>
<g ${an('popIn', .6, 5.6)}><path d="M22 130l-14 -8l4 26z" fill="#e5533d"/><circle cx="22" cy="150" r="13" fill="#e5533d"/><text x="22" y="190" class="vs" fill="#f4efe2">5′ cap</text></g>
<g ${an('fadeIn', .8, 6.6)}><text x="300" y="157" class="vc" fill="#f7d96b">AAAAA</text><text x="300" y="190" class="vs" fill="#f4efe2">poly-A tail</text></g>`)},
{d: 8, cap: "The finished mRNA leaves the nucleus through a nuclear pore and goes out to the cytoplasm.", svg: () => sv(`<rect width="400" height="300" fill="#e07b2c"/>${orange}`, `
<path d="M0 0h170q-40 60 0 120v60q-40 60 0 120H0z" fill="#3b1a5c"/><path d="M170 0q-40 60 0 120M170 180q-40 60 0 120" stroke="#a77bd6" stroke-width="8" fill="none"/>
<text x="60" y="40" class="vs" fill="#f4efe2">nucleus</text><text x="300" y="40" class="vs" fill="#3b1a5c">cytoplasm</text>
<text x="190" y="140" class="vs" fill="#3b1a5c" ${an('fadeIn', .5, .5)}>nuclear pore</text>
<g style="--dx:250px;animation:shift 4s 1.2s both"><rect x="-90" y="146" width="150" height="22" rx="10" fill="#f7d96b" stroke="#c99a1e" stroke-width="2"/><circle cx="-90" cy="157" r="11" fill="#e5533d"/><text x="-15" y="162" class="vs" fill="#2a2104">mRNA</text></g>`)},
{d: 9, cap: "A ribosome grabs the mRNA. It reads 3 letters at a time. Each group of 3 is a codon. Translation always starts at AUG.", svg: () => sv(orange, `
${mrna(70, 190, ['AUG', 'CCU', 'UAA'], 0)}
<rect x="66" y="186" width="70" height="36" rx="10" fill="none" stroke="#fff" stroke-width="4" ${an('pulse', 1.2, 4, 'infinite')}/>
<g ${an('slideL', 1.6, .4)}><g ${an('dropIn', 1, 1.8)}>${ribo(103, 188, 1)}</g></g>
<g ${an('popIn', .5, 4.2)}><rect x="250" y="70" width="120" height="34" rx="17" fill="#3b78c2"/><text x="310" y="93" class="vs" fill="#fff">ribosome</text></g>
<text x="235" y="262" class="vs" fill="#3b1a5c" ${an('fadeIn', .5, 5)}>codon = 3 letters</text>`)},
{d: 10, cap: "A tRNA brings the matching amino acid. Its anticodon, UAC, pairs with the codon AUG. The first amino acid is methionine (Met).", svg: () => sv(orange, `
${mrna(70, 200, ['AUG', 'CCU', 'UAA'], 0)}
${ribo(103, 198, 1)}
<g ${an('dropIn', 1.8, .8)}>${trna(103, 150, 'UAC', 'Met')}</g>
<g ${an('popIn', .5, 3.2)}><path d="M150 168h60" stroke="#3b1a5c" stroke-width="3" stroke-dasharray="5 4"/><text x="268" y="160" class="vs" fill="#3b1a5c">anticodon UAC</text><text x="268" y="180" class="vs" fill="#3b1a5c">matches AUG</text></g>
<g ${an('popIn', .5, 5)}><text x="200" y="40" class="vl" fill="#3b1a5c">amino acid: Met</text></g>`)},
{d: 10, cap: "The ribosome slides to the next codon. More tRNAs bring more amino acids, and peptide bonds link them into a chain.", svg: () => sv(orange, `
${mrna(70, 200, ['AUG', 'CCU', 'GAA', 'UAA'], 1)}
<g style="--dx:66px;animation:shift 1.2s .6s both">${ribo(103, 198, 1)}</g>
<g ${an('dropIn', 1.4, 1.6)}>${trna(169, 150, 'GGA', 'Pro', '#7b4ea8')}</g>
${['#e5533d', '#7b4ea8', '#4fb3d9', '#8fc45a', '#f2c94c'].map((c, i) => `<g ${an('popIn', .4, 3.6 + i * .6)}><circle cx="${150 - i * 26}" cy="${70 - (i % 2) * 14}" r="13" fill="${c}" stroke="#fff" stroke-width="2"/></g>`).join('')}
<path d="M150 70L124 56L98 70L72 56L46 70" stroke="#fff" stroke-width="3" fill="none" ${an('fadeIn', .4, 4.2)}/>
<text x="290" y="70" class="vs" fill="#3b1a5c" ${an('fadeIn', .5, 6)}>peptide bonds</text>`)},
{d: 10, cap: "At a stop codon (UAA, UAG or UGA) the chain is released. It folds into its 3D shape, and now it is a working protein!", svg: () => sv(orange, `
${mrna(50, 212, ['CCU', 'GAA', 'UAA'], 2, '#f6a0a0')}
<g ${an('up22', 1.2, 3.2)}><g style="--dy:-40px;--dx:20px;animation:shift 1.2s 3.2s both"><path d="M124 210q0-54 58-54q58 0 58 54z" fill="#6aa9e8" stroke="#3b78c2" stroke-width="3"/>${eyes(182, 184, 1.1)}</g></g>
<g style="--dy:40px;animation:shift 1.2s 3.2s both"><path d="M134 222h96q0 26-48 26q-48 0-48-26z" fill="#9cc7f0" stroke="#3b78c2" stroke-width="3"/></g>
<g ${an('fadeOut', .6, 4.6)}>${['#e5533d', '#7b4ea8', '#4fb3d9', '#8fc45a', '#f2c94c', '#c2557a'].map((c, i) => `<circle cx="${80 + i * 26}" cy="${110 - (i % 2) * 14}" r="13" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('')}</g>
<g ${an('popIn', .9, 5)}><path d="M240 90c-30-40 40-60 50-20c40-20 70 30 30 50c30 30-20 60-40 30c-20 40-80 10-50-20c-40-10-20-60 10-40z" fill="#c2557a" stroke="#fff" stroke-width="3"/>${eyes(275, 90, .9)}</g>
${[[220, 40], [340, 50], [350, 150], [215, 160]].map((p, i) => `<path d="M${p[0]} ${p[1] - 9}v18M${p[0] - 9} ${p[1]}h18" stroke="#fff" stroke-width="4" stroke-linecap="round" ${an('popIn', .4, 5.8 + i * .2)}/>`).join('')}
<text x="282" y="190" class="vl" fill="#3b1a5c" ${an('fadeIn', .5, 6.2)}>protein!</text>
<text x="161" y="268" class="vs" fill="#b3202b" ${an('fadeIn', .4, 1.5)}>stop codon</text>`)},
{d: 9, cap: "Recap: DNA → mRNA is transcription, in the nucleus. mRNA → protein is translation, on the ribosomes.", svg: () => sv(`<rect width="400" height="300" fill="#17402a"/>`, `
<g ${an('popIn', .6, .3)}><rect x="20" y="95" width="90" height="90" rx="20" fill="#3b1a5c"/><path d="M45 110q20 20 0 40t0 40M85 110q-20 20 0 40t0 40" stroke="#f4efe2" stroke-width="5" fill="none"/><text x="65" y="210" class="vl" fill="#f4efe2">DNA</text></g>
<g ${an('popIn', .6, 2.2)}><rect x="155" y="95" width="90" height="90" rx="20" fill="#f7d96b"/><path d="M168 140q16-16 32 0t32 0" stroke="#c99a1e" stroke-width="6" fill="none"/><text x="200" y="210" class="vl" fill="#f4efe2">mRNA</text></g>
<g ${an('popIn', .6, 4.4)}><rect x="290" y="95" width="90" height="90" rx="20" fill="#c2557a"/>${eyes(335, 140, .9)}<text x="335" y="210" class="vl" fill="#f4efe2">protein</text></g>
<g ${an('fadeIn', .5, 1.4)}><path d="M114 140h34" stroke="#f2c94c" stroke-width="5"/><path d="M144 132l10 8l-10 8z" fill="#f2c94c"/><text x="132" y="250" class="vs" fill="#f2c94c">transcription</text><text x="132" y="268" class="vs" fill="#f4efe2">(nucleus)</text></g>
<g ${an('fadeIn', .5, 3.6)}><path d="M249 140h34" stroke="#f2c94c" stroke-width="5"/><path d="M279 132l10 8l-10 8z" fill="#f2c94c"/><text x="268" y="250" class="vs" fill="#f2c94c">translation</text><text x="268" y="268" class="vs" fill="#f4efe2">(ribosome)</text></g>`)}
]};
})();
