window.VIDEOS = window.VIDEOS || {};
(function () {
const {A, pop, fade, out, slide, mv, scl, bob, pulse, spin, svg, T, pill, arr, eyes, buddy, bg, title, cellC, nucleus, mito, chloro, chromo, water, hex, atp, enz, sub, bilayer, sun, leaf, box, drop, plus, spark} = window.VL;
const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s || 1})" d="M0 40C-60 0-50-50-20-50C-5-50 0-38 0-32C0-38 5-50 20-50C50-50 60 0 0 40z" fill="#e5533d" stroke="#a82e1f" stroke-width="3"/>`;
const beat = inner => `<g ${A('beat', 1, 0, 'infinite')}>${inner}</g>`;
const flower = (x, y, col, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><line x1="0" y1="10" x2="0" y2="46" stroke="#4fa34a" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${Math.cos(a * Math.PI / 180) * 14}" cy="${Math.sin(a * Math.PI / 180) * 14}" rx="11" ry="8" transform="rotate(${a} ${Math.cos(a * Math.PI / 180) * 14} ${Math.sin(a * Math.PI / 180) * 14})" fill="${col}" stroke="rgba(0,0,0,.2)"/>`).join('')}<circle r="7" fill="#f2c94c"/></g>`;
const person = (x, y, col) => `<g><circle cx="${x}" cy="${y - 22}" r="12" fill="#f4c7a1"/><rect x="${x - 12}" y="${y - 8}" width="24" height="34" rx="10" fill="${col || '#4fb3d9'}"/></g>`;
const flame = (x, y) => `<g ${A('flick', .4, 0, 'infinite alternate')}><path d="M${x} ${y - 40}c10 20 26 26 26 46a26 26 0 0 1-52 0c0-14 10-20 14-30c4 10 8 12 12 12z" fill="#f08a24"/><path d="M${x} ${y - 10}c4 8 12 12 12 20a12 12 0 0 1-24 0c0-6 6-10 12-20z" fill="#f2c94c"/></g>`;
const ion = (x, y, r, col, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><text x="${x}" y="${y + 5}" class="vs" style="fill:#fff">${t}</text>`;
const e = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#9fd3e6" stroke="#fff" stroke-width="1.5"/>`;
const V = window.VIDEOS;

V.b1 = {title:'Exploring Life', mod:'Chapter 1', scenes:[
title('Chapter 1', 'Exploring', 'Life', "Chapter 1. What is life, and how do scientists study it?"),
{d:9, cap:"Life is built in levels: atom, molecule, cell, tissue, organ, organism. Each level is made from the one before it.", svg:() => svg(bg.teal, `
${pop(.4, `<circle cx="40" cy="140" r="6" fill="#e5533d"/><ellipse cx="40" cy="140" rx="22" ry="9" fill="none" stroke="#fff" stroke-width="2.5"/><ellipse cx="40" cy="140" rx="22" ry="9" fill="none" stroke="#fff" stroke-width="2.5" transform="rotate(60 40 140)"/>${T(40, 190, 'atom')}`)}
${pop(1.2, `${water(104, 136, .8)}${T(104, 190, 'molecule')}`)}
${pop(2, `${cellC(168, 140, 22)}${T(168, 190, 'cell')}`)}
${pop(2.8, `${[[220, 126], [240, 126], [220, 146], [240, 146], [260, 136]].map(c => `<circle cx="${c[0] + 3}" cy="${c[1]}" r="11" fill="#f7c95c" stroke="#c99a1e"/>`).join('')}${T(240, 190, 'tissue')}`)}
${pop(3.6, `${heart(306, 144, .45)}${T(306, 190, 'organ')}`)}
${pop(4.4, `${person(366, 148, '#c2557a')}${T(366, 190, 'organism')}`)}
${fade(5, `<path d="M30 220h340" stroke="#f2c94c" stroke-width="4"/>${arr(330, 220, 372, 220, '#f2c94c')}${T(200, 248, 'small → big', '#f2c94c', 'vl')}`)}`)},
{d:9, cap:"At each new level, new abilities appear. One heart cell alone cannot pump blood, but a whole heart can. These are emergent properties.", svg:() => svg(bg.pink, `
${pop(.3, `${cellC(100, 150, 40, '#f7c95c', 'sad')}${T(100, 222, 'one cell: no pump', '#fff')}`)}
${pop(2.2, `<g transform="translate(290 150)">${beat(heart(0, 0, 1.3))}</g>${T(290, 228, 'heart: pumps!', '#fff', 'vl')}`)}
${spark([[240, 80], [345, 90], [350, 200]], 3)}`)},
{d:9, cap:"Prokaryotic cells, like bacteria, are small and have NO nucleus. Eukaryotic cells, like ours, are bigger and keep their DNA inside a nucleus.", svg:() => svg(bg.teal, `
${pop(.3, `<rect x="50" y="128" width="100" height="46" rx="23" fill="#8fc45a" stroke="#2f6b2a" stroke-width="3"/><path d="M70 150q10-12 20 0t20 0t20 0" stroke="#2f6b2a" stroke-width="3" fill="none"/>${T(100, 200, 'prokaryote', '#fff', 'vl')}${T(100, 220, 'no nucleus')}`)}
${pop(1.8, `<circle cx="285" cy="145" r="76" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>${nucleus(285, 140, 26)}${mito(240, 185, .4)}${mito(330, 110, .35)}${T(285, 245, 'eukaryote', '#fff', 'vl')}${T(285, 265, 'has a nucleus')}`)}
${pop(3.4, pill(285, 140, 'nucleus', '#3b1a5c', '#fff'))}`)},
{d:9, cap:"Negative feedback keeps your body stable. When you get too hot, you sweat, you cool down, and then the sweating stops.", svg:() => svg(bg.orange, `
<rect x="60" y="60" width="26" height="160" rx="13" fill="#f4efe2"/><circle cx="73" cy="226" r="20" fill="#e5533d"/>
<rect x="66" y="70" width="14" height="150" rx="7" fill="#e5533d" style="transform-origin:50% 100%;animation:thermo 7s .4s both"/>
${person(230, 170, '#4fb3d9')}
${[[205, 120], [255, 125], [215, 160], [250, 155]].map((p, i) => pop(2 + i * .3, drop(p[0], p[1], .7)))}
${fade(1, `${T(300, 70, 'too hot!', '#7d1219', 'vl')}`)}${fade(3.4, T(300, 230, 'cools down', '#0e4d63', 'vl'))}
${fade(5, pill(230, 270, 'negative feedback', '#17402a', '#fff'))}`)},
{d:10, cap:"Natural selection: brown beetles hide better on brown ground, so birds eat more green ones. Brown beetles survive and have more babies.", svg:() => svg(`<rect width="400" height="300" fill="#9fd3e6"/><rect y="200" width="400" height="100" fill="#8a5a33"/>`, `
${[60, 120, 180, 240, 300, 360].map((x, i) => (i % 2 ? `<ellipse cx="${x}" cy="215" rx="16" ry="10" fill="#7a4a25" stroke="#4a2c16" stroke-width="2"/>` : out(2.6 + i * .2, `<ellipse cx="${x}" cy="215" rx="16" ry="10" fill="#4fa34a" stroke="#2f6b2a" stroke-width="2"/>`))).join('')}
${mv(-300, 100, .8, `<g transform="translate(380 60)"><path d="M0 0l30-10l-6 10l6 10z" fill="#1b1b2f"/><ellipse cx="-14" cy="0" rx="22" ry="12" fill="#3b4f63"/><circle cx="-26" cy="-4" r="3" fill="#fff"/></g>`, 2.6)}
${[90, 150, 270, 330].map((x, i) => pop(4.6 + i * .25, `<ellipse cx="${x}" cy="250" rx="13" ry="8" fill="#7a4a25" stroke="#4a2c16" stroke-width="2"/>`)).join('')}
${fade(5.4, pill(200, 40, 'the best-fit trait spreads', '#17402a', '#fff'))}`)},
{d:9, cap:"The scientific method: observe, ask a question, make a testable hypothesis, test it with an experiment, and draw a conclusion.", svg:() => svg(bg.navy, `
${['Observe', 'Question', 'Hypothesis', 'Experiment', 'Conclusion'].map((t, i) => pop(.4 + i * .8, pill(80 + (i % 3) * 120, 80 + Math.floor(i / 3) * 110 + (i % 2) * 20, `${i + 1}. ${t}`, ['#f2c94c', '#9fd3e6', '#8fc45a', '#f0a493', '#cdb8f5'][i]))).join('')}
${fade(2, arr(130, 85, 168, 98))}${fade(2.8, arr(248, 98, 290, 85))}${fade(3.6, arr(290, 105, 150, 180))}${fade(4.4, arr(150, 205, 258, 190))}`)},
{d:10, cap:"In an experiment, the independent variable is what you change (fertilizer). The dependent variable is what you measure (height). The control group gets no fertilizer.", svg:() => svg(bg.cream, `
${[[120, 'control', 60], [280, 'fertilizer', 120]].map((p, i) => `<path d="M${p[0] - 32} 230h64l-8 40h-48z" fill="#c45a14"/>${`<g style="transform-origin:50% 100%;animation:growUp 3s ${1 + i * .3}s both"><line x1="${p[0]}" y1="230" x2="${p[0]}" y2="${230 - p[2]}" stroke="#2f6b2a" stroke-width="6"/>${leaf(p[0] + 16, 230 - p[2] + 10, .3)}${leaf(p[0] - 14, 230 - p[2] * .55, .25)}</g>`}${T(p[0], 292, p[1], '#17402a', 'vl')}`).join('')}
${pop(4.5, pill(280, 40, 'what you change', '#e5533d', '#fff'))}${pop(5.5, pill(120, 40, 'compare with this', '#4fb3d9', '#fff'))}`)}
]};

V.b2 = {title:'Chemistry of Life', mod:'Chapter 2', scenes:[
title('Chapter 2', 'Chemistry', 'of Life', "Chapter 2. Everything alive is made of atoms. Let's zoom in."),
{d:8, cap:"Four elements make about 96% of living things: carbon, hydrogen, oxygen and nitrogen.", svg:() => svg(bg.navy, `
${[['C', 'carbon', '#4b4f4d'], ['H', 'hydrogen', '#9fd3e6'], ['O', 'oxygen', '#e5533d'], ['N', 'nitrogen', '#7b4ea8']].map((t, i) => pop(.4 + i * .5, `<rect x="${32 + i * 88}" y="80" width="72" height="80" rx="14" fill="${t[2]}"/><text x="${68 + i * 88}" y="133" class="vh" fill="#fff">${t[0]}</text>${T(68 + i * 88, 182, t[1])}`)).join('')}
${pop(3, `<text x="200" y="250" class="vh" fill="#f2c94c">96%</text>`)}`)},
{d:9, cap:"An atom has a nucleus with protons (+) and neutrons (no charge). Electrons (−) zoom around it. The number of protons is the atomic number.", svg:() => svg(bg.navy, `
${pop(.3, `${[[192, 142, '#e5533d', '+'], [208, 142, '#9aa59d', ''], [200, 156, '#e5533d', '+'], [186, 158, '#9aa59d', ''], [214, 158, '#e5533d', '+'], [200, 128, '#9aa59d', '']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${p[2]}" stroke="#fff" stroke-width="1.5"/><text x="${p[0]}" y="${p[1] + 5}" class="vs">${p[3]}</text>`).join('')}`)}
${fade(1, `<g transform="translate(200 146)">${spin(`<ellipse rx="110" ry="44" fill="none" stroke="#9fd3e6" stroke-width="3"/>${e(110, 0)}${e(-110, 0)}`, 5)}</g><g transform="translate(200 146)">${spin(`<ellipse rx="110" ry="44" fill="none" stroke="#9fd3e6" stroke-width="3" transform="rotate(60)"/>`, 7, 1)}</g>`)}
${pop(2.5, pill(70, 40, 'proton +', '#e5533d', '#fff'))}${pop(3, pill(200, 40, 'neutron', '#9aa59d', '#1b1b2f'))}${pop(3.5, pill(330, 40, 'electron −', '#9fd3e6', '#1b1b2f'))}`)},
{d:9, cap:"Isotopes are the same element with a different number of neutrons. Carbon-12 has 6 neutrons, carbon-14 has 8. Isotope = atom. Isomer = molecule.", svg:() => svg(bg.navy, `
${pop(.3, `<circle cx="110" cy="140" r="46" fill="#34438a" stroke="#9fd3e6" stroke-width="3"/>${T(110, 135, '6 protons', '#fff')}${T(110, 156, '6 neutrons', '#9fd3e6')}${T(110, 220, 'carbon-12', '#fff', 'vl')}`)}
${pop(1.6, `<circle cx="290" cy="140" r="54" fill="#34438a" stroke="#f2c94c" stroke-width="3"/>${T(290, 135, '6 protons', '#fff')}${T(290, 156, '8 neutrons', '#f2c94c')}${T(290, 220, 'carbon-14', '#fff', 'vl')}`)}
${pop(3.2, pill(200, 270, 'same element, extra neutrons', '#f2c94c'))}`)},
{d:9, cap:"In a covalent bond, atoms SHARE electrons. Two hydrogens share equally: that is a nonpolar covalent bond.", svg:() => svg(bg.teal, `
${slide('L', .3, buddy(160, 150, 40, '#f4efe2'))}${slide('R', .3, buddy(240, 150, 40, '#f4efe2'))}
${pop(1.8, bob(`${e(200, 138)}${e(200, 162)}`))}
${fade(2.6, `${T(200, 230, 'H₂: shared equally', '#fff', 'vl')}`)}`)},
{d:10, cap:"In water, oxygen is more electronegative: it pulls the shared electrons closer. Oxygen gets slightly negative (δ−), hydrogens slightly positive (δ+). That is a polar covalent bond.", svg:() => svg(bg.teal, `
${water(200, 140, 2.8, true)}
${mv(-14, -8, 1.2, `${e(168, 168)}${e(180, 160)}`, 1.4)}${mv(14, -8, 1.2, `${e(232, 168)}${e(220, 160)}`, 1.4)}
${pop(2.8, T(200, 70, 'δ−', '#f2c94c', 'vh'))}${pop(3.3, `${T(130, 230, 'δ+', '#f2c94c', 'vh')}${T(270, 230, 'δ+', '#f2c94c', 'vh')}`)}`)},
{d:10, cap:"In an ionic bond, one atom GIVES an electron to another. Sodium becomes Na⁺, chlorine becomes Cl⁻, and opposite charges attract.", svg:() => svg(bg.navy, `
${mv(30, 0, 4.4, buddy(110, 150, 34, '#b9a3f0'))}${mv(-30, 0, 4.4, buddy(290, 150, 44, '#8fc45a'))}
${T(110, 210, 'Na', '#fff', 'vl')}${T(290, 210, 'Cl', '#fff', 'vl')}
${mv(150, 0, 1.2, e(130, 120), 2)}
${pop(3.4, `${T(150, 110, '+', '#f2c94c', 'vh')}${T(262, 110, '−', '#f2c94c', 'vh')}`)}
${fade(5, pill(200, 265, 'NaCl: table salt', '#f2c94c'))}`)},
{d:9, cap:"Hydrogen bonds are weak attractions between the δ+ hydrogen of one molecule and the δ− oxygen of another. They hold water molecules together.", svg:() => svg(bg.teal, `
${bob(water(120, 110, 1.4, true))}${bob(water(280, 110, 1.4, true), .5)}${bob(water(200, 220, 1.4, true), 1)}
${pulse(`<path d="M143 132L182 200M257 132L218 200M140 112h120" stroke="#f2c94c" stroke-width="4" stroke-dasharray="6 6"/>`, 1.5)}
${pop(2.5, pill(200, 40, 'hydrogen bonds (weak)', '#f2c94c'))}`)}
]};

V.b3 = {title:'Water and Life', mod:'Chapter 3', scenes:[
title('Chapter 3', 'Water', 'and Life', "Chapter 3. Water looks simple, but it is a superstar molecule."),
{d:9, cap:"Water is polar. The oxygen side is slightly negative and the hydrogen sides are slightly positive. That is why water molecules stick together.", svg:() => svg(bg.teal, `${pop(.3, water(200, 140, 3, true))}${pop(1.8, T(200, 60, 'δ−', '#f2c94c', 'vh'))}${pop(2.4, `${T(120, 240, 'δ+', '#f2c94c', 'vh')}${T(280, 240, 'δ+', '#f2c94c', 'vh')}`)}`)},
{d:9, cap:"Cohesion: water sticks to water. It makes surface tension, so a light insect can walk on top of a pond.", svg:() => svg(`<rect width="400" height="300" fill="#bfe6f2"/><rect y="150" width="400" height="150" fill="#4fb3d9"/>`, `
${[60, 120, 180, 240, 300, 360].map((x, i) => bob(water(x, 210 + (i % 2) * 40, .9), i * .3)).join('')}
${pulse(`<path d="M80 216h22M140 236h22M200 216h22M260 236h22M320 216h22" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/>`, 1)}
${mv(140, 0, 1, `<g transform="translate(110 144)"><ellipse rx="22" ry="8" fill="#3b4f63"/><path d="M-18 4l-24 8M18 4l24 8M-10 6l-14 10M10 6l14 10" stroke="#3b4f63" stroke-width="3"/>${eyes(14, -6, .4)}</g>`, 5)}
${fade(2, pill(200, 60, 'surface tension', '#17402a', '#fff'))}`)},
{d:9, cap:"Adhesion: water sticks to other surfaces. Cohesion and adhesion together pull water up the thin tubes of a plant.", svg:() => svg(bg.green, `
<rect x="170" y="40" width="60" height="220" rx="10" fill="rgba(255,255,255,.25)" stroke="#f4efe2" stroke-width="4"/>
<rect x="176" y="60" width="48" height="194" rx="6" fill="#4fb3d9" style="transform-origin:50% 100%;animation:growUp 4s .5s both"/>
${fade(2, `${T(300, 120, 'sticks to', '#fff', 'vl')}${T(300, 142, 'the walls', '#fff', 'vl')}${arr(262, 130, 232, 130)}`)}
${pop(3.6, pill(200, 280, 'adhesion', '#f2c94c'))}`)},
{d:10, cap:"Heat is the TOTAL energy; temperature is the AVERAGE. A bathtub and a cup can both be 40 °C, but the bathtub holds much more heat.", svg:() => svg(bg.cream, `
${pop(.3, `<rect x="30" y="140" width="200" height="90" rx="30" fill="#f4f4f4" stroke="#9aa59d" stroke-width="4"/><rect x="40" y="150" width="180" height="60" rx="20" fill="#4fb3d9"/>${T(130, 260, 'bathtub 40 °C', '#17402a', 'vl')}`)}
${pop(1.2, `<path d="M290 160h60l-8 60h-44z" fill="#e5533d"/><rect x="296" y="168" width="48" height="20" fill="#4fb3d9"/>${T(320, 260, 'cup 40 °C', '#17402a', 'vl')}`)}
${fade(2.8, `${T(130, 80, 'heat: LOTS', '#e5533d', 'vl')}<rect x="60" y="94" width="140" height="16" rx="8" fill="#e5533d" style="transform-origin:0 50%;animation:growX 1.4s 3s both"/>`)}
${fade(3.6, `${T(320, 80, 'heat: a little', '#e5533d', 'vl')}<rect x="300" y="94" width="40" height="16" rx="8" fill="#e5533d" style="transform-origin:0 50%;animation:growX 1.4s 3.8s both"/>`)}`)},
{d:9, cap:"Water has a high heat of vaporization. When sweat evaporates, it carries heat away from your skin and cools you down.", svg:() => svg(bg.orange, `
${person(200, 190, '#e5533d')}
${[[170, 150], [230, 150], [185, 185], [218, 185]].map((p, i) => `<g ${A('evap', 2.6, 1 + i * .6, 'infinite')}>${drop(p[0], p[1], .8)}</g>`).join('')}
${fade(2, pill(200, 60, 'sweat takes heat away', '#17402a', '#fff'))}`)},
{d:10, cap:"Ice floats! Hydrogen bonds hold the molecules apart in a lattice, so ice is less dense than liquid water. The ice on top keeps the lake below from freezing.", svg:() => svg(`<rect width="400" height="300" fill="#cdeaf5"/><rect y="110" width="400" height="190" fill="#2a8fb5"/>`, `
${bob(`<rect x="120" y="70" width="160" height="60" rx="10" fill="#e9f7fd" stroke="#9fd3e6" stroke-width="3"/>${[150, 200, 250].map(x => hex(x, 100, 16, 'none')).join('')}`)}
${[[60, 200], [100, 230], [150, 260], [320, 200], [350, 250], [280, 240]].map(p => water(p[0], p[1], .6)).join('')}
${mv(220, 0, .5, `<g transform="translate(70 180)"><ellipse rx="28" ry="16" fill="#f08a24"/><path d="M-26 0l-16-12v24z" fill="#f08a24"/>${eyes(10, -3, .45)}</g>`, 6)}
${pop(2.5, pill(200, 40, 'less dense: it floats', '#17402a', '#fff'))}`)},
{d:10, cap:"Water is a great solvent. Water molecules surround each ion of salt and pull the crystal apart. The salt dissolves.", svg:() => svg(bg.teal, `
${mv(-50, 0, 1.8, ion(180, 150, 22, '#b9a3f0', 'Na⁺'), 2)}${mv(50, 0, 1.8, ion(220, 150, 26, '#8fc45a', 'Cl⁻'), 2)}
${[[100, 100], [100, 200], [70, 150], [300, 100], [300, 200], [330, 150]].map((p, i) => pop(2.5 + i * .25, water(p[0], p[1], .7))).join('')}
${pop(4.5, pill(200, 270, 'solute dissolves in solvent', '#f2c94c'))}`)},
{d:10, cap:"pH measures H⁺. 7 is neutral, below 7 is acidic, above 7 is basic. Each step is 10 times. Lower pH means MORE H⁺.", svg:() => svg(bg.navy, `
<defs><linearGradient id="ph" x1="0" x2="1"><stop offset="0" stop-color="#e5533d"/><stop offset=".5" stop-color="#8fc45a"/><stop offset="1" stop-color="#7b4ea8"/></linearGradient></defs>
<rect x="30" y="140" width="340" height="30" rx="15" fill="url(#ph)"/>
${[0, 7, 14].map(n => T(30 + n * 340 / 14, 196, n, '#fff', 'vl')).join('')}
${T(80, 120, 'acid', '#e5533d', 'vl')}${T(200, 120, 'neutral', '#8fc45a', 'vl')}${T(320, 120, 'base', '#cdb8f5', 'vl')}
${mv(-170, 0, 1.6, `<path d="M200 130l-10-16h20z" fill="#fff"/>`, 2)}
${[[60, 240], [80, 260], [100, 236], [50, 268], [120, 262], [140, 244]].map((p, i) => pop(2.6 + i * .15, ion(p[0], p[1], 9, '#e5533d', '+'))).join('')}
${pop(3.8, `${ion(320, 250, 9, '#e5533d', '+')}${T(260, 290, 'pH 2: lots of H⁺ · pH 12: very few', '#fff')}`)}`)},
{d:9, cap:"Buffers resist pH changes. Your blood stays at pH 7.35 to 7.45 because a buffer grabs extra H⁺ before it can change the pH.", svg:() => svg(bg.pink, `
${drop(200, 160, 4.5, '#c0283a')}${eyes(200, 160, 1)}${T(200, 230, 'blood pH 7.4', '#fff', 'vl')}
${[[60, 60], [90, 110], [330, 60], [310, 110]].map((p, i) => `<g style="--dx:${(200 - p[0]) * .6}px;--dy:${(140 - p[1]) * .6}px;animation:shift 1.2s ${1 + i * .4}s both, fadeOut .3s ${2.2 + i * .4}s both">${ion(p[0], p[1], 10, '#e5533d', '+')}</g>`).join('')}
${pop(1.6, `<g transform="translate(200 90)"><path d="M0 0l-26-16a30 30 0 1 0 0 32z" fill="#f2c94c" transform="rotate(180)"/></g>${T(200, 50, 'buffer', '#fff', 'vl')}`)}`)}
]};

V.b4 = {title:'Carbon', mod:'Chapter 4', scenes:[
title('Chapter 4', 'Carbon', '', "Chapter 4. Carbon is the backbone of life. Let's see why."),
{d:9, cap:"Carbon has 4 valence electrons, so it makes 4 covalent bonds. With 4 hydrogens it makes methane, CH₄.", svg:() => svg(bg.lab, `
${buddy(200, 150, 34, '#4b4f4d')}
${[[200, 70], [280, 150], [200, 230], [120, 150]].map((p, i) => fade(.8 + i * .4, `<line x1="200" y1="150" x2="${p[0]}" y2="${p[1]}" stroke="#f4efe2" stroke-width="6"/>`)).join('')}
${buddy(200, 150, 34, '#4b4f4d')}
${[[200, 70], [280, 150], [200, 230], [120, 150]].map((p, i) => pop(2.6 + i * .3, `<circle cx="${p[0]}" cy="${p[1]}" r="18" fill="#f4efe2"/><text x="${p[0]}" y="${p[1] + 5}" class="vs" style="fill:#1b1b2f">H</text>`)).join('')}
${pop(4.4, pill(320, 260, 'CH₄ methane', '#f2c94c'))}`)},
{d:9, cap:"Carbon can form long chains, branches and rings. That is why there are millions of different organic molecules.", svg:() => svg(bg.lab, `
${pop(.4, `${[0, 1, 2, 3, 4].map(i => `<circle cx="${40 + i * 22}" cy="150" r="9" fill="#4b4f4d" stroke="#fff" stroke-width="2"/>`).join('')}${T(84, 200, 'chain')}`)}
${pop(1.4, `${[[160, 150], [182, 150], [204, 150], [226, 150], [204, 128], [204, 106]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="9" fill="#4b4f4d" stroke="#fff" stroke-width="2"/>`).join('')}${T(194, 200, 'branch')}`)}
${pop(2.4, `${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${320 + 26 * Math.cos(i * Math.PI / 3)}" cy="${150 + 26 * Math.sin(i * Math.PI / 3)}" r="9" fill="#4b4f4d" stroke="#fff" stroke-width="2"/>`).join('')}${T(320, 200, 'ring')}`)}`)},
{d:10, cap:"Isomers have the same formula but a different shape. Enantiomers are mirror images, like your left and right hands. Often only one of them works as a drug.", svg:() => svg(bg.lab, `
<line x1="200" y1="40" x2="200" y2="260" stroke="#9fd3e6" stroke-width="4" stroke-dasharray="8 6"/>
${pop(.5, `<g transform="translate(120 150)"><path d="M-30 40v-50q0-10 8-10v-30q0-8 7-8t7 8v26v-36q0-8 7-8t7 8v36v-30q0-8 7-8t7 8v34v-20q0-8 7-8t7 8v40q0 30-30 30h-14q-20 0-20-20z" fill="#f4c7a1"/></g>`)}
${pop(1.5, `<g transform="translate(280 150) scale(-1 1)"><path d="M-30 40v-50q0-10 8-10v-30q0-8 7-8t7 8v26v-36q0-8 7-8t7 8v36v-30q0-8 7-8t7 8v34v-20q0-8 7-8t7 8v40q0 30-30 30h-14q-20 0-20-20z" fill="#f4c7a1"/></g>`)}
${pop(2.6, pill(200, 270, 'enantiomers: mirror images', '#f2c94c'))}`)},
{d:10, cap:"Functional groups attach to the carbon skeleton and change how a molecule acts: hydroxyl (–OH), carboxyl (acid), amino (base) and phosphate (energy).", svg:() => svg(bg.lab, `
${[0, 1, 2, 3].map(i => `<circle cx="${110 + i * 60}" cy="150" r="16" fill="#4b4f4d" stroke="#fff" stroke-width="2"/>`).join('')}<line x1="110" y1="150" x2="290" y2="150" stroke="#fff" stroke-width="4"/>
${[0, 1, 2, 3].map(i => `<circle cx="${110 + i * 60}" cy="150" r="16" fill="#4b4f4d" stroke="#fff" stroke-width="2"/>`).join('')}
${pop(1, `<line x1="110" y1="134" x2="90" y2="90" stroke="#fff" stroke-width="3"/>${pill(80, 75, '–OH hydroxyl', '#9fd3e6')}`)}
${pop(2, `<line x1="170" y1="166" x2="150" y2="210" stroke="#fff" stroke-width="3"/>${pill(140, 225, '–COOH acid', '#e5533d', '#fff')}`)}
${pop(3, `<line x1="230" y1="134" x2="250" y2="90" stroke="#fff" stroke-width="3"/>${pill(270, 75, '–NH₂ base', '#7b4ea8', '#fff')}`)}
${pop(4, `<line x1="290" y1="166" x2="310" y2="210" stroke="#fff" stroke-width="3"/>${pill(320, 225, 'phosphate', '#f2c94c')}`)}`)},
{d:9, cap:"ATP is the cell's battery. It has 3 phosphate groups. When the last phosphate breaks off, energy is released for the cell to use.", svg:() => svg(bg.navy, `
${atp(190, 150, 2, 2)}
${mv(70, -40, 2, `<g transform="translate(190 150) scale(2)"><circle cx="56" cy="0" r="10" fill="#f2c94c" stroke="#c99a1e" stroke-width="2"/><text x="56" y="4" class="vtiny">P</text></g>`, 1.2)}
${spark([[290, 100, '#f2c94c'], [320, 80, '#f2c94c'], [330, 130, '#f2c94c'], [270, 70, '#f2c94c']], 3)}
${pop(3.4, pill(200, 260, 'energy released!', '#f2c94c'))}`)}
]};

V.b5 = {title:'Macromolecules', mod:'Chapter 5', scenes:[
title('Chapter 5', 'Big', 'Molecules', "Chapter 5. Carbs, lipids, proteins and nucleic acids: the 4 big molecules of life."),
{d:10, cap:"Polymers are chains of small units called monomers. Dehydration synthesis joins them and removes a water molecule each time.", svg:() => svg(bg.teal, `
${[0, 1, 2, 3, 4].map(i => mv(-(i * 18), 0, 1 + i * .8, hex(100 + i * 60, 140, 22, ['#f2c94c', '#8fc45a', '#f0a493', '#9fd3e6', '#cdb8f5'][i]), .8)).join('')}
${[1, 2, 3, 4].map(i => `<g style="--dy:-80px;animation:shift 1.4s ${1.6 + (i - 1) * .8}s both, fadeOut .5s ${2.8 + (i - 1) * .8}s both">${water(100 + i * 42, 180, .55)}</g>`).join('')}
${pop(5, pill(200, 250, 'monomers → polymer (+ water out)', '#f2c94c'))}`)},
{d:9, cap:"Hydrolysis is the opposite: adding water breaks the polymer apart. This is what happens when you digest food.", svg:() => svg(bg.teal, `
${[0, 1, 2, 3].map(i => mv((i - 1.5) * 30, 0, 2.2, hex(110 + i * 60, 150, 24, ['#f2c94c', '#8fc45a', '#f0a493', '#9fd3e6'][i]), 1)).join('')}
${[0, 1, 2].map(i => `<g style="--dy:60px;animation:shift 1.2s ${.6 + i * .3}s both, fadeOut .4s ${1.9 + i * .3}s both">${water(140 + i * 60, 60, .55)}</g>`).join('')}
${pop(3.4, pill(200, 250, 'hydro = water, lysis = break', '#f2c94c'))}`)},
{d:10, cap:"Carbohydrates are made of sugars. Plants store glucose as starch, animals as glycogen, and plant cell walls are made of cellulose.", svg:() => svg(bg.green, `
${pop(.3, `${hex(200, 60, 22, '#f2c94c', 'glucose')}`)}
${pop(1.4, `${[0, 1, 2, 3].map(i => hex(40 + i * 26, 160, 12, '#f2c94c')).join('')}${T(80, 200, 'starch (plants)')}`)}
${pop(2.4, `${[[170, 150], [196, 150], [222, 150], [196, 126], [210, 104], [222, 174], [248, 186]].map(c => hex(c[0], c[1], 12, '#f7a545')).join('')}${T(210, 220, 'glycogen (animals)')}`)}
${pop(3.4, `${[0, 1, 2].map(r => [0, 1, 2, 3].map(i => hex(300 + i * 22, 130 + r * 26, 10, '#cfe58a')).join('')).join('')}${T(332, 220, 'cellulose (walls)')}`)}`)},
{d:10, cap:"A fat is glycerol plus 3 fatty acid tails. Saturated tails are straight and pack tight (solid, like butter). Unsaturated tails have kinks (liquid, like oil).", svg:() => svg(bg.orange, `
${pop(.3, `<rect x="60" y="80" width="20" height="110" rx="8" fill="#e5533d"/>${[96, 135, 174].map(y => `<path d="M80 ${y}h90" stroke="#f4efe2" stroke-width="8" stroke-linecap="round"/>`).join('')}${T(120, 230, 'saturated: straight', '#3b1a5c', 'vl')}`)}
${pop(2, `<rect x="230" y="80" width="20" height="110" rx="8" fill="#e5533d"/>${[96, 135, 174].map(y => `<path d="M250 ${y}h40l20 -18h30" stroke="#f4efe2" stroke-width="8" stroke-linecap="round" fill="none"/>`).join('')}${T(300, 230, 'unsaturated: kinks', '#3b1a5c', 'vl')}`)}
${pop(3.6, `${T(70, 270, 'glycerol', '#7d1219')}`)}`)},
{d:9, cap:"Phospholipids have a water-loving head and two water-fearing tails. In water they line up tail to tail and make the cell membrane.", svg:() => svg(bg.teal, `
${slide('D', .3, bilayer(20, 110, 360))}
${pop(2, pill(90, 70, 'heads love water', '#f2c94c'))}${pop(3, pill(300, 260, 'tails hide inside', '#f4efe2'))}`)},
{d:11, cap:"Protein structure: Order, Back, R's, Squad. Primary is the ORDER of amino acids. Secondary is a helix or sheet from the BACKbone. Tertiary is the 3D shape from the R groups. Quaternary is a SQUAD of chains.", svg:() => svg(bg.navy, `
${pop(.4, `${[0, 1, 2, 3, 4].map(i => `<circle cx="${30 + i * 16}" cy="110" r="7" fill="${['#e5533d', '#f2c94c', '#8fc45a', '#4fb3d9', '#cdb8f5'][i]}"/>`).join('')}${T(62, 150, 'Order', '#f2c94c', 'vl')}`)}
${pop(2, `<path d="M130 90q10-20 20 0t20 0t20 0q10 20 0 30" stroke="#9fd3e6" stroke-width="7" fill="none"/>${T(165, 150, 'Back', '#f2c94c', 'vl')}`)}
${pop(3.6, `<path d="M240 90c-20-10 10-30 20-10c20-10 30 20 10 26c10 14-20 24-26 10c-20 6-24-20-4-26z" fill="#c2557a"/>${T(255, 150, "R's", '#f2c94c', 'vl')}`)}
${pop(5.2, `<path d="M320 90c-16-8 8-24 16-8c16-8 24 16 8 20c8 12-16 20-20 8c-16 4-20-16-4-20z" fill="#c2557a"/><path d="M352 100c-16-8 8-24 16-8c16-8 24 16 8 20c8 12-16 20-20 8c-16 4-20-16-4-20z" fill="#7b4ea8"/>${T(350, 150, 'Squad', '#f2c94c', 'vl')}`)}
${fade(6.4, T(200, 240, 'primary → secondary → tertiary → quaternary', '#fff'))}`)},
{d:9, cap:"Heat or the wrong pH can unfold a protein. This is denaturation, and a denatured protein stops working.", svg:() => svg(bg.orange, `
${out(2.4, `<path d="M180 110c-30-14 14-44 30-14c30-14 44 30 14 38c14 22-30 36-38 14c-30 8-36-30-6-38z" fill="#c2557a"/>${eyes(205, 115, .7)}`)}
${fade(2.6, `<path d="M120 120q20-30 40 0t40 0t40 0t40 0" stroke="#c2557a" stroke-width="7" fill="none"/>`)}
${flame(200, 250)}
${pop(3.4, pill(200, 40, 'denatured: shape lost', '#17402a', '#fff'))}`)},
{d:9, cap:"Nucleic acids are made of nucleotides: a phosphate, a sugar and a base. DNA uses deoxyribose and T. RNA uses ribose and U.", svg:() => svg(bg.purple, `
${pop(.3, `<circle cx="120" cy="140" r="24" fill="#f2c94c"/>${T(120, 145, 'P', '#2a2104', 'vl')}`)}
${pop(1.2, `<polygon points="200,112 230,132 220,166 180,166 170,132" fill="#f0a493"/>${T(200, 148, 'sugar', '#3b1a5c')}`)}
${pop(2.1, `<rect x="250" y="122" width="70" height="40" rx="8" fill="#4fb3d9"/>${T(285, 148, 'base', '#0e2a3b')}`)}
${fade(2.8, `<line x1="144" y1="140" x2="172" y2="140" stroke="#fff" stroke-width="4"/><line x1="228" y1="142" x2="250" y2="142" stroke="#fff" stroke-width="4"/>`)}
${pop(3.6, `${pill(110, 230, 'DNA: deoxyribose, T', '#f4efe2')}${pill(290, 230, 'RNA: ribose, U', '#f7d96b')}`)}`)}
]};

V.b6 = {title:'A Tour of the Cell', mod:'Chapter 6', scenes:[
title('Chapter 6', 'A Tour of', 'the Cell', "Chapter 6. Let's take a tour inside a cell."),
{d:9, cap:"Electron microscopes show tiny details. SEM shows the SURFACE in 3D. TEM shows THROUGH the cell, the parts inside.", svg:() => svg(bg.lab, `
${pop(.4, `<defs><radialGradient id="sem" cx="35%" cy="35%"><stop offset="0" stop-color="#d8f2fb"/><stop offset="1" stop-color="#3b78c2"/></radialGradient></defs><circle cx="110" cy="140" r="64" fill="url(#sem)"/>${[[90, 110], [130, 120], [100, 160], [140, 165]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#9fd3e6" opacity=".7"/>`).join('')}${T(110, 236, 'SEM = Surface', '#fff', 'vl')}`)}
${pop(1.8, `<circle cx="290" cy="140" r="64" fill="#e9e9e9" stroke="#9aa59d" stroke-width="4"/>${nucleus(290, 140, 22)}${mito(258, 178, .35)}<path d="M320 110q10 10 0 20t0 20" stroke="#7b4ea8" stroke-width="3" fill="none"/>${T(290, 236, 'TEM = Through', '#fff', 'vl')}`)}`)},
{d:9, cap:"Every cell has a membrane, cytosol, ribosomes and DNA. Bacteria (prokaryotes) are tiny. Our cells (eukaryotes) are about 10 times bigger.", svg:() => svg(bg.teal, `
${pop(.3, `<rect x="50" y="140" width="50" height="24" rx="12" fill="#8fc45a" stroke="#2f6b2a" stroke-width="2"/>${T(75, 190, 'bacterium')}`)}
${pop(1.2, `<circle cx="260" cy="150" r="90" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>${nucleus(260, 150, 28)}${T(260, 270, 'our cell')}`)}
${pop(2.8, pill(200, 30, 'all cells: membrane, ribosomes, DNA', '#f4efe2'))}`)},
{d:10, cap:"The nucleus holds the DNA. The nucleolus inside makes ribosome parts. Ribosomes make proteins, some floating free and some stuck on the rough ER.", svg:() => svg(bg.purple, `
${pop(.3, `<circle cx="140" cy="150" r="80" fill="#6a4fb3" stroke="#cdb8f5" stroke-width="6" stroke-dasharray="20 6"/><circle cx="160" cy="130" r="26" fill="#9d86e0"/>${T(140, 250, 'nucleus', '#fff', 'vl')}${T(160, 135, 'nucleolus', '#1b1b2f')}`)}
${pop(1.8, `${[0, 1, 2].map(i => `<path d="M240 ${90 + i * 40}q30-16 60 0t60 0" stroke="#f0a493" stroke-width="10" fill="none"/>`).join('')}`)}
${[0, 1, 2].map(i => [0, 1, 2, 3, 4].map(j => pop(2.6 + j * .1, `<circle cx="${250 + j * 26}" cy="${82 + i * 40 + (j % 2 ? 6 : -2)}" r="4.5" fill="#3b78c2"/>`)).join('')).join('')}
${pop(3.4, `${T(300, 220, 'rough ER', '#fff', 'vl')}${T(300, 242, '+ ribosomes (dots)')}`)}`)},
{d:11, cap:"A protein's trip: it is made on the rough ER, travels in a vesicle to the Golgi (cis = come in), gets packed, and leaves from the trans side (transport out) to the membrane.", svg:() => svg(bg.orange, `
${[0, 1, 2].map(i => `<path d="M20 ${100 + i * 30}q25-14 50 0t40 0" stroke="#f0a493" stroke-width="10" fill="none"/>`).join('')}${T(65, 210, 'rough ER', '#3b1a5c', 'vl')}
${[0, 1, 2, 3].map(i => `<path d="M${170 + i * 10} ${90 + i * 6}q30 50 0 100" stroke="#7b4ea8" stroke-width="9" fill="none"/>`).join('')}${T(195, 230, 'Golgi', '#3b1a5c', 'vl')}${T(165, 75, 'cis', '#3b1a5c')}${T(235, 75, 'trans', '#3b1a5c')}
<path d="M370 0v300" stroke="#f2c94c" stroke-width="12"/>${T(340, 290, 'membrane', '#3b1a5c')}
<g style="--dx:60px;--dy:0px;animation:shift 1.6s 1s both"><g style="--dx:120px;--dy:0px;animation:shift 2s 4s both"><circle cx="120" cy="140" r="12" fill="#c2557a" stroke="#fff" stroke-width="2"/></g></g>
${pop(7, spark([[385, 120, '#c2557a'], [392, 150, '#c2557a'], [385, 180, '#c2557a']]))}`)},
{d:9, cap:"Lysosomes are the cell's clean-up crew. They digest old parts with enzymes, like Pac-Man. Eating your own old parts is autophagy.", svg:() => svg(bg.orange, `
${out(3, mito(270, 150, .8))}
${mv(110, 0, .6, `<g transform="translate(110 150)"><g ${A('chomp', .35, 0, 'infinite alternate')}><path d="M0 0L40-24A46 46 0 1 0 40 24z" fill="#cdb8f5" stroke="#7b4ea8" stroke-width="3"/></g>${eyes(-6, -18, .6)}</g>`, 2.6)}
${pop(3.4, pill(200, 60, 'lysosome: yum!', '#3b1a5c', '#fff'))}`)},
{d:10, cap:"Mitochondria make ATP. Chloroplasts do photosynthesis. Both have their own DNA because long ago they were bacteria swallowed by a bigger cell: the endosymbiont theory.", svg:() => svg(bg.teal, `
<circle cx="200" cy="160" r="100" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>${eyes(200, 100, 1.2)}
${mv(-110, 30, 1.4, mito(330, 120, .55, true), 2)}${mv(-80, -30, 3, chloro(340, 240, .5, true), 2)}
${pop(5.2, pill(200, 30, 'they were once bacteria', '#17402a', '#fff'))}`)},
{d:9, cap:"Recap of the cell: the nucleus keeps DNA, ribosomes make proteins, the ER and Golgi build and ship, lysosomes clean up, and mitochondria power everything.", svg:() => svg(bg.teal, `
<circle cx="200" cy="155" r="110" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>${nucleus(190, 150, 34)}${mito(270, 200, .5)}${[0, 1].map(i => `<path d="M110 ${120 + i * 22}q20-10 40 0" stroke="#f0a493" stroke-width="7" fill="none"/>`).join('')}<path d="M250 100q16 22 0 44" stroke="#7b4ea8" stroke-width="7" fill="none"/><circle cx="140" cy="215" r="14" fill="#cdb8f5"/>
${[['nucleus', 190, 112], ['ER', 120, 98], ['Golgi', 280, 92], ['mitochondria', 300, 238], ['lysosome', 130, 250]].map((t, i) => pop(1 + i * .6, pill(t[1], t[2], t[0], '#17402a', '#fff'))).join('')}`)}
]};

V.b7 = {title:'Membranes and Transport', mod:'Chapter 7', scenes:[
title('Chapter 7', 'Membranes', '', "Chapter 7. How does a cell decide what goes in and out?"),
{d:9, cap:"The membrane is a phospholipid bilayer with proteins floating in it, like a mosaic. It is selectively permeable: it lets some things through and not others.", svg:() => svg(bg.teal, `${bilayer(10, 120, 380)}${slide('L', 1, `<rect x="140" y="100" width="40" height="90" rx="16" fill="#c2557a"/>`)}${slide('R', 1.6, `<rect x="270" y="110" width="34" height="70" rx="14" fill="#7b4ea8"/>`)}${pop(2.8, pill(200, 50, 'fluid mosaic model', '#f2c94c'))}${T(200, 270, 'outside ↑   inside ↓', '#fff')}`)},
{d:9, cap:"Diffusion: molecules spread from where there are MORE to where there are FEWER. Small molecules like O₂ slip right through. No energy needed.", svg:() => svg(bg.teal, `
${bilayer(10, 120, 380)}
${[[60, 40], [120, 60], [180, 30], [240, 70], [300, 45], [90, 90], [210, 90], [330, 85]].map((p, i) => `<g style="--dy:${i < 4 ? 170 : 0}px;--dx:0px;animation:shift 2.4s ${.6 + i * .3}s both"><circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#e5533d" stroke="#fff" stroke-width="2"/></g>`).join('')}
${pop(3.6, pill(200, 280, 'high → low, no energy', '#f2c94c'))}`)},
{d:9, cap:"Facilitated diffusion: bigger or charged molecules, like glucose, need a protein channel. It is still downhill and still needs no energy.", svg:() => svg(bg.teal, `
${bilayer(10, 120, 140)}${bilayer(250, 120, 140)}
<rect x="160" y="104" width="22" height="90" rx="8" fill="#c2557a"/><rect x="218" y="104" width="22" height="90" rx="8" fill="#c2557a"/>
${mv(0, 190, 1, hex(200, 50, 16, '#f2c94c'), 2.4)}
${pop(3.4, pill(200, 280, 'protein channel', '#f2c94c'))}`)},
{d:12, cap:"Osmosis: water moves across the membrane toward the side with MORE solute (dissolved stuff, like salt or sugar). The solute is too big to cross, so the water moves instead, until both sides are balanced.", svg:() => svg(bg.teal, `
${bilayer(0, 135, 400)}
${T(60, 34, 'less solute', '#f2c94c', 'vl')}${T(60, 288, 'MORE solute', '#f2c94c', 'vl')}
${[[200, 60], [320, 80]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="11" fill="#f2c94c" stroke="#c99a1e"/>`).join('')}
${[[140, 220], [200, 250], [260, 215], [320, 250], [360, 215], [110, 255]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="11" fill="#f2c94c" stroke="#c99a1e"/>`).join('')}
${[120, 170, 250, 290, 350].map((x, i) => mv(0, 150, 1 + i * .6, water(x, 70, .45), 1.6)).join('')}
${pop(5, pill(270, 34, 'water goes DOWN ↓', '#fff'))}`)},
{d:11, cap:"Osmosis is water moving toward more solute. In a hypotonic solution the cell swells. In isotonic, nothing changes. In a hypertonic solution the cell shrinks.", svg:() => svg(bg.teal, `
${[[70, 1.3, 'hypotonic', 'swells'], [200, 1, 'isotonic', 'same'], [330, .72, 'hypertonic', 'shrinks']].map((c, i) => `<g transform="translate(${c[0]} 140)">${scl(c[1], 1.2, `<circle r="40" fill="#e5533d" stroke="#a82e1f" stroke-width="3"/>${eyes(0, -4, .8, i === 2 ? 'sad' : i === 0 ? 'wow' : '')}`, 2.4)}</g>${T(c[0], 230, c[2], '#fff', 'vl')}${T(c[0], 252, c[3])}`).join('')}
${fade(.4, T(200, 40, 'red blood cells in 3 solutions', '#f2c94c', 'vl'))}`)},
{d:10, cap:"Active transport moves things uphill, from low to high, so it needs ATP. The sodium-potassium pump sends 3 Na⁺ out and brings 2 K⁺ in.", svg:() => svg(bg.teal, `
${bilayer(10, 120, 140)}${bilayer(250, 120, 140)}
<rect x="160" y="96" width="80" height="104" rx="20" fill="#7b4ea8"/>${eyes(200, 150, .8)}
${[0, 1, 2].map(i => mv(0, -150, 1.2 + i * .3, ion(180 + i * 20, 230, 10, '#b9a3f0', 'Na'), 1.6)).join('')}
${[0, 1].map(i => mv(0, 170, 3.4 + i * .3, ion(190 + i * 20, 50, 10, '#f2c94c', 'K'), 1.6)).join('')}
${pop(1, `${atp(320, 260, 3, .7)}`)}${pop(5.4, pill(80, 280, '3 out, 2 in', '#f2c94c'))}`)},
{d:10, cap:"Big things use vesicles. Endocytosis brings things in: phagocytosis is “cell eating”. Exocytosis sends things out when a vesicle fuses with the membrane.", svg:() => svg(bg.orange, `
<path d="M20 160h60q20 0 20-30a40 40 0 0 1 80 0q0 30 20 30h0" stroke="#f2c94c" stroke-width="10" fill="none"/>
${mv(0, 30, 1, `<circle cx="140" cy="90" r="18" fill="#4fa34a"/>`, 2)}${T(110, 220, 'endocytosis (in)', '#3b1a5c', 'vl')}
<path d="M220 160h160" stroke="#f2c94c" stroke-width="10"/>
${mv(0, -50, 1, `<circle cx="300" cy="230" r="20" fill="none" stroke="#f2c94c" stroke-width="6"/>${[[294, 226], [306, 234], [300, 222]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#c2557a"/>`).join('')}`, 2.4)}
${spark([[290, 120, '#c2557a'], [310, 110, '#c2557a'], [300, 95, '#c2557a']], 3.6)}${T(300, 70, 'exocytosis (out)', '#3b1a5c', 'vl')}`)}
]};

V.b8 = {title:'Energy and Enzymes', mod:'Chapter 8', scenes:[
title('Chapter 8', 'Energy and', 'Enzymes', "Chapter 8. How do cells use energy, and how do enzymes help?"),
{d:9, cap:"Catabolic pathways break molecules down and release energy. Anabolic pathways build molecules up and use energy.", svg:() => svg(bg.navy, `
${[0, 1, 2].map(i => mv((i - 1) * 40, (i - 1) * 20, 1.4, hex(70 + i * 34, 140, 16, '#f2c94c'), 1.4)).join('')}${spark([[60, 90, '#f2c94c'], [140, 80, '#f2c94c'], [100, 200, '#f2c94c']], 2.4)}${T(100, 250, 'catabolic: break, release', '#fff')}
${[0, 1, 2].map(i => mv(-(i - 1) * 40, 0, 1.4, hex(300 + (i - 1) * 74, 140, 16, '#8fc45a'), 1.4)).join('')}${T(300, 250, 'anabolic: build, use', '#fff')}`)},
{d:11, cap:"Every reaction needs a small push to start: the activation energy. Enzymes lower that hill so the reaction goes faster. The start and end energy (ΔG) stay the same.", svg:() => svg(bg.cream, `
<path d="M40 40v220h340" stroke="#17402a" stroke-width="3" fill="none"/>${T(30, 30, 'energy', '#17402a')}
<path d="M50 150h60q50-120 100 0q30 60 80 60h80" stroke="#e5533d" stroke-width="5" fill="none"/>
${fade(3, `<path d="M50 150h60q50-60 100 0q30 60 80 60h80" stroke="#4fa34a" stroke-width="5" stroke-dasharray="10 6" fill="none"/>`)}
${pop(1.4, pill(160, 50, 'activation energy', '#e5533d', '#fff'))}${pop(3.4, pill(250, 130, 'with enzyme', '#4fa34a', '#fff'))}
${pop(4.8, `${arr(330, 150, 330, 205, '#17402a')}${T(352, 180, 'ΔG', '#17402a', 'vl')}`)}`)},
{d:10, cap:"The substrate fits into the enzyme's active site. The enzyme hugs it a little (induced fit), changes it into products, and is ready to work again.", svg:() => svg(bg.purple, `
${enz(160, 150, 1.6)}
${mv(-136, 0, .8, sub(340, 150, '#f2c94c'), 1.4)}
${pop(2.6, `<circle cx="226" cy="150" r="30" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>`)}
${mv(110, -70, 4, `<rect x="210" y="140" width="16" height="16" rx="4" fill="#f2c94c"/>`, 1)}${mv(110, 70, 4, `<path d="M210 156l8-14l8 14z" fill="#f7a545"/>`, 1)}
${pop(1.6, pill(200, 270, 'substrate + active site', '#f2c94c'))}`)},
{d:10, cap:"Inhibitors stop enzymes. A competitive inhibitor sits in the active site. A noncompetitive inhibitor binds somewhere else and changes the enzyme's shape.", svg:() => svg(bg.purple, `
${enz(100, 140, 1.1)}${mv(-80, 0, .8, `<rect x="210" y="128" width="24" height="24" rx="4" fill="#e5533d"/>`, 1.2)}${T(100, 220, 'competitive', '#fff', 'vl')}
${enz(300, 140, 1.1, '#b9a3f0', 'sad')}${mv(0, 60, 1, `<circle cx="290" cy="40" r="12" fill="#e5533d"/>`, 1.2)}${T(300, 220, 'noncompetitive', '#fff', 'vl')}
${pop(2.6, pill(200, 270, 'blocked!', '#e5533d', '#fff'))}`)},
{d:9, cap:"Enzymes work best at their own temperature and pH. Too much heat or the wrong pH denatures them: they lose their shape and stop working.", svg:() => svg(bg.orange, `
${out(2.6, enz(200, 130, 1.5))}${fade(2.8, `<path d="M130 130q20-30 40 0t40 0t40 0" stroke="#b9a3f0" stroke-width="10" fill="none"/>`)}${flame(200, 260)}
${pop(3.4, pill(200, 40, 'denatured', '#17402a', '#fff'))}`)},
{d:10, cap:"Feedback inhibition: when there is enough of the final product, it turns off the first enzyme, so the cell does not waste energy making more.", svg:() => svg(bg.navy, `
${['A', 'B', 'C', 'D'].map((t, i) => pop(.4 + i * .5, `${box(30 + i * 95, 130, 60, 44, ['#f2c94c', '#8fc45a', '#9fd3e6', '#e5533d'][i], t, '#1b1b2f')}${i < 3 ? arr(92 + i * 95, 152, 122 + i * 95, 152) : ''}`)).join('')}
${fade(2.8, `<path d="M345 180q0 70-150 70t-150-60" stroke="#e5533d" stroke-width="4" fill="none" stroke-dasharray="8 6"/>`)}
${pop(3.6, `<path d="M95 120l14 14M109 120l-14 14" stroke="#e5533d" stroke-width="5"/>`)}${pop(4, pill(200, 60, 'enough D? stop step 1!', '#e5533d', '#fff'))}`)},
{d:9, cap:"ATP powers cell work. Breaking ATP into ADP + P releases energy. Cellular respiration then recharges ADP back into ATP, again and again.", svg:() => svg(bg.navy, `
${spin(`<circle cx="200" cy="150" r="90" fill="none" stroke="#9fd3e6" stroke-width="4" stroke-dasharray="14 10"/>`, 14)}
${pop(.4, `${atp(200, 60, 3, 1)}`)}${pop(1.6, `${atp(200, 240, 2, 1)}${T(260, 245, '+ P', '#f2c94c', 'vl')}`)}
${pop(2.4, pill(330, 150, 'energy out', '#f2c94c'))}${pop(3.2, pill(70, 150, 'recharge', '#8fc45a'))}`)}
]};

V.b9 = {title:'Cellular Respiration', mod:'Chapter 9', scenes:[
title('Chapter 9', 'Cellular', 'Respiration', "Chapter 9. How your cells turn food into energy."),
{d:10, cap:"Cellular respiration: glucose + oxygen → carbon dioxide + water + ATP. Glucose is oxidized and oxygen is reduced.", svg:() => svg(bg.navy, `
${pop(.3, hex(44, 140, 32, '#f2c94c', 'glucose'))}${pop(.9, `${T(90, 145, '+', '#fff', 'vl')}${[0, 1].map(i => `<circle cx="${115 + i * 16}" cy="140" r="9" fill="#9fd3e6"/>`).join('')}${T(123, 175, 'O₂')}`)}
${fade(1.6, arr(150, 140, 190, 140, '#f2c94c'))}
${pop(2.2, `<circle cx="215" cy="140" r="12" fill="#9aa59d"/>${T(215, 175, 'CO₂')}`)}${pop(2.7, `${water(265, 140, .6)}${T(265, 175, 'H₂O')}`)}${pop(3.4, `${atp(345, 140, 3, .6)}${T(345, 175, 'ATP')}`)}
${pop(4.6, pill(200, 250, 'LEO GER: lose e⁻ oxidized, gain e⁻ reduced', '#f2c94c'))}`)},
{d:10, cap:"Step 1, glycolysis, in the cytosol: glucose splits into 2 pyruvate. Net gain: 2 ATP and 2 NADH. No oxygen needed.", svg:() => svg(bg.orange, `
${out(1.6, hex(200, 120, 30, '#f2c94c', 'glucose'))}
${pop(1.8, mv(-70, 0, 2, `<polygon points="200,100 225,140 175,140" fill="#f7a545"/>${T(200, 160, 'pyruvate', '#3b1a5c')}`))}${pop(1.8, mv(70, 0, 2, `<polygon points="200,100 225,140 175,140" fill="#f7a545"/>${T(200, 160, 'pyruvate', '#3b1a5c')}`))}
${pop(3.6, `${atp(110, 230, 3, .6)}${T(172, 236, '× 2', '#3b1a5c', 'vl')}`)}${pop(4.2, `${pill(280, 230, '2 NADH', '#9fd3e6')}`)}
${T(200, 40, 'cytosol', '#3b1a5c', 'vl')}`)},
{d:10, cap:"Step 2: pyruvate enters the mitochondrion. It loses a CO₂ and becomes acetyl CoA, making 2 more NADH.", svg:() => svg(bg.orange, `
<ellipse cx="250" cy="150" rx="140" ry="90" fill="#e7837a" stroke="#b33a28" stroke-width="5"/><path d="M140 150q16-40 32 0t32 0t32 0t32 0t32 0t32 0" stroke="#f9d3cc" stroke-width="5" fill="none"/>${T(250, 260, 'mitochondrion', '#3b1a5c', 'vl')}
${mv(150, 0, .6, `<polygon points="30,130 55,170 5,170" fill="#f7a545"/>`, 1.6)}
${mv(0, -90, 2.4, `<circle cx="190" cy="130" r="11" fill="#9aa59d"/>`, 1.2)}${fade(3.2, T(190, 30, 'CO₂ out', '#3b1a5c'))}
${pop(3.4, pill(250, 110, 'acetyl CoA', '#f2c94c'))}${pop(4.2, pill(320, 190, '+ NADH', '#9fd3e6'))}`)},
{d:10, cap:"Step 3: the citric acid (Krebs) cycle spins twice per glucose. It releases CO₂ and fills up electron carriers: 6 NADH, 2 FADH₂ and 2 ATP.", svg:() => svg(bg.pink, `
<g transform="translate(160 150)">${spin(`<circle r="70" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="40 14"/><path d="M70 0l-10 -14h20z" fill="#fff"/>`, 5)}</g>${T(160, 155, 'Krebs', '#fff', 'vl')}
${['6 NADH', '2 FADH₂', '2 ATP', 'CO₂'].map((t, i) => pop(1.4 + i * .7, pill(320, 70 + i * 50, t, ['#9fd3e6', '#cdb8f5', '#f2c94c', '#9aa59d'][i]))).join('')}`)},
{d:14, cap:"Step 4, the electron transport chain, on the inner membrane of the mitochondrion: electrons hop from protein to protein. Each hop pumps H⁺ up into the space between the membranes. H⁺ piles up there, then rushes back down through ATP synthase, which spins like a turbine and makes about 28 ATP. At the end, oxygen grabs the electrons and makes water.", svg:() => svg(bg.orange, `
${T(200, 28, 'space between membranes', '#7d1219', 'vl')}${T(90, 290, 'matrix (inside)', '#3b1a5c', 'vl')}
<rect x="0" y="130" width="400" height="50" fill="#f2c94c"/>
${[50, 120, 190].map(x => `<rect x="${x}" y="118" width="44" height="74" rx="14" fill="#7b4ea8"/>`).join('')}
<rect x="306" y="112" width="44" height="86" rx="10" fill="#3b78c2"/>
${fade(.2, T(72, 220, 'NADH', '#3b1a5c'))}
${mv(150, 0, .6, e(72, 205), 3)}
${[72, 142, 212].map((x, i) => mv(0, -150, 1 + i * .9, `<circle cx="${x}" cy="200" r="8" fill="#e5533d"/>`, .9)).join('')}
${fade(3.6, [60, 90, 120, 150, 180, 210, 240, 270].map((x, i) => `<circle cx="${x}" cy="${70 + (i % 2) * 18}" r="7" fill="#e5533d"/>`).join('') + T(150, 110, 'lots of H⁺', '#7d1219'))}
${[0, 1, 2, 3].map(i => mv(0, 150, 4.2 + i * .5, `<circle cx="328" cy="70" r="8" fill="#e5533d"/>`, 1)).join('')}
<g transform="translate(328 155)"><g style="animation:spin 1s linear 4.2s infinite"><path d="M-16 0h32M0-16v32" stroke="#fff" stroke-width="5"/></g></g>
${fade(3.9, T(328, 104, 'ATP synthase', '#3b1a5c'))}
${pop(5.6, `${atp(330, 250, 3, .6)}`)}${pop(6.4, T(345, 280, '~28 ATP', '#3b1a5c', 'vl'))}
${pop(3.6, `${water(212, 236, .6)}${T(212, 266, 'O₂ + e⁻ → water', '#3b1a5c')}`)}`)},
{d:9, cap:"Total: about 32 ATP from one glucose. Most of it comes from the electron transport chain.", svg:() => svg(bg.cream, `
<path d="M40 250h330" stroke="#17402a" stroke-width="3"/>
${[['glycolysis', 2], ['Krebs', 2], ['ETC', 28]].map((b, i) => `<rect x="${70 + i * 100}" y="${250 - b[1] * 6.5}" width="60" height="${b[1] * 6.5}" rx="6" fill="${['#f7a545', '#c2557a', '#3b78c2'][i]}" style="transform-origin:50% 100%;animation:growUp 1.4s ${.4 + i * .7}s both"/>${T(100 + i * 100, 274, b[0], '#17402a')}${pop(1.6 + i * .7, T(100 + i * 100, 240 - b[1] * 6.5, b[1], '#17402a', 'vl'))}`).join('')}
${pop(3.6, pill(200, 40, 'total ≈ 32 ATP', '#f2c94c'))}`)},
{d:10, cap:"No oxygen? Then only glycolysis works (2 ATP), and fermentation recycles NAD⁺. Muscles make lactic acid. Yeast makes alcohol and CO₂, which makes bread rise.", svg:() => svg(bg.orange, `
${pop(.3, `<circle cx="200" cy="50" r="24" fill="#9fd3e6"/>${T(200, 56, 'O₂', '#0e2a3b', 'vl')}<path d="M180 30l40 40" stroke="#e5533d" stroke-width="6"/>`)}
${pop(1.4, `${person(100, 190, '#e5533d')}${T(100, 250, 'muscle: lactic acid', '#3b1a5c')}`)}
${pop(2.6, `${buddy(300, 180, 26, '#f4efe2')}${T(300, 250, 'yeast: alcohol + CO₂', '#3b1a5c')}`)}
${[0, 1, 2].map(i => `<g ${A('evap', 2.4, 3 + i * .5, 'infinite')}><circle cx="${290 + i * 12}" cy="140" r="5" fill="#fff"/></g>`).join('')}`)}
]};

V.b10 = {title:'Photosynthesis', mod:'Chapter 10', scenes:[
title('Chapter 10', 'Photosynthesis', '', "Chapter 10. How plants turn sunlight into food."),
{d:10, cap:"Photosynthesis: carbon dioxide + water + light → glucose + oxygen. The plant takes CO₂ from the air and water from the soil, and releases O₂.", svg:() => svg(`<rect width="400" height="300" fill="#bfe6f2"/><rect y="250" width="400" height="50" fill="#8a5a33"/>`, `
${sun(60, 60, 26)}${leaf(220, 170, 1.1)}<line x1="200" y1="200" x2="200" y2="270" stroke="#2f6b2a" stroke-width="6"/>
${mv(-60, 40, .8, `<circle cx="350" cy="80" r="12" fill="#9aa59d"/>${T(350, 60, 'CO₂', '#17402a')}`, 1.8)}
${mv(0, -50, 1.4, `${drop(200, 290, .8)}`, 1.6)}${T(250, 285, 'H₂O', '#fff')}
${mv(60, -60, 3.4, `<circle cx="250" cy="120" r="10" fill="#9fd3e6"/>${T(250, 104, 'O₂', '#17402a')}`, 1.8)}
${pop(4.6, hex(120, 200, 22, '#f2c94c', 'sugar'))}`)},
{d:9, cap:"It happens in chloroplasts. Inside are stacks of thylakoids, where light is captured. The fluid around them is the stroma, where sugar is built.", svg:() => svg(bg.green, `
<ellipse cx="200" cy="150" rx="170" ry="100" fill="#8fc45a" stroke="#2f6b2a" stroke-width="5"/>
${[110, 200, 290].map(x => pop(.6, [0, 1, 2, 3].map(k => `<rect x="${x - 26}" y="${108 + k * 16}" width="52" height="13" rx="6" fill="#2f6b2a"/>`).join(''))).join('')}
${pop(1.8, pill(110, 60, 'thylakoids', '#17402a', '#fff'))}${pop(2.6, pill(300, 230, 'stroma', '#f2c94c'))}`)},
{d:12, cap:"Light reactions, in the thylakoids: light energy splits water. That releases O₂, and the energy is stored in ATP and NADPH.", svg:() => svg(bg.green, `
${sun(50, 50, 22)}${[0, 1, 2].map(i => fade(.4 + i * .3, `<path d="M70 ${70 + i * 10}L180 ${130 + i * 10}" stroke="#f2c94c" stroke-width="4" stroke-dasharray="8 6"/>`)).join('')}
${[0, 1, 2, 3].map(k => `<rect x="170" y="${120 + k * 18}" width="90" height="14" rx="7" fill="#2f6b2a"/>`).join('')}
${out(2.4, water(310, 150, 1))}${pop(2.6, mv(0, -90, 2.6, `<circle cx="310" cy="140" r="10" fill="#9fd3e6"/>${T(330, 125, 'O₂')}`))}${pop(2.6, mv(-30, 60, 2.6, ion(310, 160, 9, '#e5533d', '+')))}
${pop(4.4, `${atp(110, 250, 3, .6)}`)}${pop(5, pill(260, 250, 'NADPH', '#9fd3e6'))}`)},
{d:12, cap:"The Calvin cycle, in the stroma: the enzyme rubisco grabs CO₂ from the air. Using ATP and NADPH, the cycle builds a 3-carbon sugar called G3P.", svg:() => svg(bg.green, `
<g transform="translate(200 150)">${spin(`<circle r="80" fill="none" stroke="#f2c94c" stroke-width="8" stroke-dasharray="44 14"/>`, 6)}</g>${T(200, 156, 'Calvin cycle', '#fff', 'vl')}
${mv(-110, 40, .6, `<circle cx="360" cy="40" r="12" fill="#9aa59d"/>${T(360, 24, 'CO₂')}`, 1.6)}
${pop(1.6, enz(240, 70, .6, '#f0a493'))}${pop(2, T(300, 104, 'rubisco'))}
${pop(3, `${atp(70, 120, 3, .55)}`)}${pop(3.4, pill(70, 180, 'NADPH', '#9fd3e6'))}
${mv(80, 40, 4.6, hex(200, 230, 18, '#f2c94c', 'G3P'), 1.6)}`)},
{d:9, cap:"Leaves absorb red and blue light and reflect green light. That is why plants look green.", svg:() => svg(bg.cream, `
${leaf(260, 180, 1.4)}
${fade(.4, `<path d="M20 60L210 150" stroke="#e5533d" stroke-width="7"/>`)}${fade(1, `<path d="M20 100L210 160" stroke="#3b78c2" stroke-width="7"/>`)}
${fade(1.8, `<path d="M20 140L200 175L60 250" stroke="#4fa34a" stroke-width="7" fill="none"/>`)}
${pop(2.6, pill(110, 270, 'green bounces back', '#4fa34a', '#fff'))}`)},
{d:10, cap:"Hot, dry places: C4 plants like corn do an extra step in a different PLACE. CAM plants like cactus do it at a different TIME, opening their pores at night.", svg:() => svg(bg.orange, `
${pop(.4, `<line x1="100" y1="250" x2="100" y2="100" stroke="#4fa34a" stroke-width="8"/>${leaf(120, 160, .6)}${leaf(80, 200, .5)}<ellipse cx="104" cy="96" rx="12" ry="30" fill="#f2c94c"/>${T(100, 280, 'C4: different place', '#3b1a5c', 'vl')}`)}
${pop(1.8, `<rect x="276" y="120" width="48" height="130" rx="24" fill="#4fa34a"/><rect x="246" y="160" width="30" height="20" rx="10" fill="#4fa34a"/><rect x="324" y="140" width="30" height="20" rx="10" fill="#4fa34a"/>${eyes(300, 160, .7)}${T(300, 280, 'CAM: different time', '#3b1a5c', 'vl')}`)}
${pop(3, `<path d="M330 50a24 24 0 1 0 22 30a18 18 0 1 1-22-30z" fill="#f4efe2"/>${T(300, 60, 'night', '#3b1a5c')}`)}`)},
{d:9, cap:"Photosynthesis and respiration are partners. Chloroplasts make glucose and O₂. Mitochondria use them and give back CO₂ and water.", svg:() => svg(bg.teal, `
${chloro(90, 150, 1, true)}${mito(310, 150, 1, true)}
${fade(1, `<path d="M140 110q60-60 120 0" stroke="#f2c94c" stroke-width="5" fill="none"/>${arr(250, 100, 262, 112, '#f2c94c')}${T(200, 60, 'glucose + O₂', '#f2c94c', 'vl')}`)}
${fade(2.4, `<path d="M260 190q-60 60-120 0" stroke="#fff" stroke-width="5" fill="none"/>${arr(150, 200, 138, 188)}${T(200, 250, 'CO₂ + H₂O', '#fff', 'vl')}`)}`)}
]};

V.b12 = {title:'The Cell Cycle', mod:'Chapter 12', scenes:[
title('Chapter 12', 'The Cell', 'Cycle', "Chapter 12. How one cell becomes two."),
{d:10, cap:"The cell cycle: G1 (grow), S (copy the DNA), G2 (get ready), then M (mitosis). Interphase, G1 + S + G2, is about 90% of the time.", svg:() => svg(bg.purple, `
<g transform="translate(200 150)">${[['G1', 0, 150, '#8fc45a'], ['S', 150, 250, '#f2c94c'], ['G2', 250, 320, '#9fd3e6'], ['M', 320, 360, '#e5533d']].map(s => { const a1 = (s[1] - 90) * Math.PI / 180, a2 = (s[2] - 90) * Math.PI / 180, r = 100; const big = s[2] - s[1] > 180 ? 1 : 0; const am = ((s[1] + s[2]) / 2 - 90) * Math.PI / 180; return `<path d="M${r * Math.cos(a1)} ${r * Math.sin(a1)}A${r} ${r} 0 ${big} 1 ${r * Math.cos(a2)} ${r * Math.sin(a2)}" stroke="${s[3]}" stroke-width="34" fill="none"/><text x="${130 * Math.cos(am)}" y="${130 * Math.sin(am) + 6}" class="vl" fill="#fff">${s[0]}</text>`; }).join('')}${spin(`<line x1="0" y1="0" x2="0" y2="-80" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`, 8)}<circle r="10" fill="#fff"/></g>`)},
{d:9, cap:"In S phase, every chromosome is copied. The two identical copies, sister chromatids, stay joined at the centromere, making an X shape.", svg:() => svg(bg.purple, `
${out(1.6, chromo(140, 150, '#f2c94c', 2, true))}${pop(1.8, chromo(140, 150, '#f2c94c', 2))}${fade(2.4, arr(200, 150, 250, 150))}
${pop(2.8, `${chromo(300, 150, '#f2c94c', 2)}${T(300, 240, 'sister chromatids', '#fff', 'vl')}`)}${pop(3.6, pill(300, 60, 'centromere: the middle', '#f2c94c'))}`)},
{d:10, cap:"Mitosis step 1, prophase: chromosomes coil up and the spindle forms. Step 2, metaphase: chromosomes line up in the MIDDLE.", svg:() => svg(bg.purple, `
<circle cx="200" cy="150" r="120" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>
${fade(1.4, `${[100, 130, 160, 190, 220].map(y => `<path d="M90 150Q200 ${y - 150 + 150} 310 150" stroke="#9aa59d" stroke-width="1.5" fill="none" opacity=".7"/>`).join('')}`)}
${[[130, 100, '#e5533d'], [250, 110, '#4fb3d9'], [150, 200, '#8fc45a'], [260, 200, '#7b4ea8']].map((c, i) => mv(200 - c[0], 80 + i * 30 - c[1] + 10, 2.6, chromo(c[0], c[1], c[2], .9), 1.6)).join('')}
${pop(4.2, pill(200, 30, 'metaphase: middle line', '#17402a', '#fff'))}`)},
{d:9, cap:"Step 3, anaphase: the sister chromatids are pulled APART to opposite ends of the cell.", svg:() => svg(bg.purple, `
<ellipse cx="200" cy="150" rx="150" ry="110" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>
${[0, 1, 2, 3].map(i => `${mv(-100, 0, .8, chromo(190, 90 + i * 40, ['#e5533d', '#4fb3d9', '#8fc45a', '#7b4ea8'][i], .8, true), 2)}${mv(100, 0, .8, chromo(210, 90 + i * 40, ['#e5533d', '#4fb3d9', '#8fc45a', '#7b4ea8'][i], .8, true), 2)}`).join('')}
${pop(3, pill(200, 30, 'anaphase: apart', '#17402a', '#fff'))}`)},
{d:10, cap:"Step 4, telophase: two new nuclei form. Then cytokinesis splits the cell in two. Result: 2 identical daughter cells.", svg:() => svg(bg.purple, `
${mv(-50, 0, 1.6, `<circle cx="150" cy="150" r="90" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>${nucleus(150, 150, 30)}${eyes(150, 210, .8)}`, 1.6)}
${mv(50, 0, 1.6, `<circle cx="250" cy="150" r="90" fill="#f7c95c" stroke="#c99a1e" stroke-width="3"/>${nucleus(250, 150, 30)}${eyes(250, 210, .8)}`, 1.6)}
${pop(3.4, pill(200, 30, '2 identical cells', '#17402a', '#fff'))}`)},
{d:10, cap:"Checkpoints at G1, G2 and M act like stop signs. Proteins called cyclins and Cdks give the green light. Telomeres get shorter each time a cell divides.", svg:() => svg(bg.purple, `
<circle cx="200" cy="150" r="90" fill="none" stroke="#cdb8f5" stroke-width="10"/>
${[[200, 60], [278, 195], [122, 195]].map((p, i) => pop(.8 + i * .7, `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `${p[0] + 20 * Math.cos(Math.PI / 8 + k * Math.PI / 4)},${p[1] + 20 * Math.sin(Math.PI / 8 + k * Math.PI / 4)}`).join(' ')}" fill="#e5533d" stroke="#fff" stroke-width="2"/>${T(p[0], p[1] + 4, ['G1', 'G2', 'M'][i])}`)).join('')}
${pop(3, pill(200, 150, 'cyclin + Cdk = go', '#8fc45a'))}`)},
{d:11, cap:"Normal cells stop dividing when they touch their neighbors. Cancer cells ignore the stop signals and pile up into a tumor. Malignant tumors spread through the blood (metastasis).", svg:() => svg(bg.pink, `
${[0, 1, 2, 3].map(i => cellC(40 + i * 40, 240, 18)).join('')}${T(100, 280, 'normal: one layer', '#3b1a5c')}
${[[260, 240], [300, 240], [340, 240], [280, 206], [320, 206], [300, 172], [340, 172], [260, 172]].map((p, i) => pop(.6 + i * .3, cellC(p[0], p[1], 18, '#c2557a', 'sad'))).join('')}${T(300, 280, 'cancer: piles up', '#3b1a5c')}
<path d="M0 60h400" stroke="#c0283a" stroke-width="16"/>${mv(-300, 0, 4, cellC(360, 60, 12, '#c2557a', 'sad'), 2)}${fade(3.6, T(200, 100, 'metastasis', '#3b1a5c', 'vl'))}`)}
]};

V.b13 = {title:'Meiosis', mod:'Chapter 13', scenes:[
title('Chapter 13', 'Meiosis', '', "Chapter 13. How we make eggs and sperm, and why siblings are different."),
{d:10, cap:"Chromosomes come in homologous pairs: one from mom, one from dad. Humans have 22 pairs of autosomes plus 1 pair of sex chromosomes.", svg:() => svg(bg.purple, `
${pop(.4, `${chromo(130, 140, '#f3a6b8', 2)}${T(120, 220, 'from mom', '#f3a6b8', 'vl')}`)}${pop(1.2, `${chromo(270, 140, '#6aa9e8', 2)}${T(280, 220, 'from dad', '#6aa9e8', 'vl')}`)}
${pop(2.4, pill(200, 50, 'homologous pair', '#f2c94c'))}${pop(3.4, pill(200, 265, '22 pairs + XX or XY', '#f4efe2'))}`)},
{d:10, cap:"Crossing over: in prophase I, the homologs pair up and swap pieces. This mixes the genes and makes every egg and sperm unique.", svg:() => svg(bg.purple, `
${mv(30, 0, .4, `<rect x="120" y="60" width="26" height="180" rx="13" fill="#f3a6b8"/>${fade(2.6, `<rect x="120" y="60" width="26" height="60" rx="13" fill="#6aa9e8"/>`)}`, 1.4)}
${mv(-30, 0, .4, `<rect x="254" y="60" width="26" height="180" rx="13" fill="#6aa9e8"/>${fade(2.6, `<rect x="254" y="60" width="26" height="60" rx="13" fill="#f3a6b8"/>`)}`, 1.4)}
${pop(2, `<path d="M170 120l60 0M200 100v40" stroke="#f2c94c" stroke-width="5"/>`)}${pop(3.4, pill(200, 270, 'swap = new mixes', '#f2c94c'))}`)},
{d:11, cap:"Meiosis I separates the homologous pairs into 2 cells. Meiosis II separates the sister chromatids. Result: 4 haploid cells, all different.", svg:() => svg(bg.purple, `
${out(1.6, `<circle cx="200" cy="70" r="46" fill="#f7c95c"/>${chromo(186, 70, '#f3a6b8', .7)}${chromo(214, 70, '#6aa9e8', .7)}`)}
${pop(1.6, `<circle cx="120" cy="150" r="36" fill="#f7c95c"/>${chromo(120, 150, '#f3a6b8', .6)}<circle cx="280" cy="150" r="36" fill="#f7c95c"/>${chromo(280, 150, '#6aa9e8', .6)}${T(200, 155, 'meiosis I', '#f2c94c')}`)}
${[60, 160, 240, 340].map((x, i) => pop(3.6 + i * .2, `<circle cx="${x}" cy="240" r="26" fill="#f7c95c"/>${chromo(x, 240, i < 2 ? '#f3a6b8' : '#6aa9e8', .5, true)}`)).join('')}${pop(4.6, T(200, 285, 'meiosis II → 4 cells', '#f2c94c', 'vl'))}`)},
{d:9, cap:"At fertilization, a sperm (23 chromosomes) joins an egg (23). The zygote has 46, a full set, and grows by mitosis.", svg:() => svg(bg.pink, `
<circle cx="260" cy="150" r="70" fill="#f7e0a8" stroke="#c99a1e" stroke-width="4"/>${eyes(260, 140, 1.2)}${T(260, 250, 'egg: 23', '#3b1a5c', 'vl')}
${mv(120, 0, .6, `<g transform="translate(60 150)"><ellipse rx="16" ry="11" fill="#f4efe2"/><path d="M-16 0q-14-10-28 0t-28 0" stroke="#f4efe2" stroke-width="4" fill="none"/>${eyes(4, -2, .35)}</g>`, 2)}${T(60, 200, 'sperm: 23', '#3b1a5c', 'vl')}
${pop(3, pill(260, 40, 'zygote: 46', '#f2c94c'))}`)},
{d:10, cap:"Compare: mitosis makes 2 identical cells for growth and repair. Meiosis makes 4 different cells, only for eggs and sperm.", svg:() => svg(bg.purple, `
${T(100, 40, 'mitosis', '#f2c94c', 'vl')}${T(300, 40, 'meiosis', '#f2c94c', 'vl')}<line x1="200" y1="30" x2="200" y2="280" stroke="#cdb8f5" stroke-width="3" stroke-dasharray="6 6"/>
${cellC(100, 100, 26)}${pop(1, `${cellC(60, 210, 24)}${cellC(140, 210, 24)}${T(100, 270, '2 identical')}`)}
${cellC(300, 100, 26)}${pop(2, `${[240, 280, 320, 360].map((x, i) => buddy(x, 210, 18, ['#f3a6b8', '#6aa9e8', '#cdb8f5', '#8fc45a'][i])).join('')}${T(300, 270, '4 different')}`)}`)}
]};

V.b14 = {title:'Genetics', mod:'Chapters 14–15', scenes:[
title('Chapters 14–15', 'Genetics', '', "Chapters 14 and 15. How traits pass from parents to children."),
{d:11, cap:"Mendel crossed purple and white pea flowers. All the F1 plants were purple. In the F2, the white came back: 3 purple to 1 white.", svg:() => svg(bg.green, `
${pop(.3, `${flower(140, 60, '#7b4ea8', .9)}${T(200, 70, '×', '#fff', 'vh')}${flower(260, 60, '#f4efe2', .9)}${T(340, 64, 'P')}`)}
${pop(1.8, `${[110, 170, 230, 290].map(x => flower(x, 140, '#7b4ea8', .7)).join('')}${T(350, 144, 'F1')}`)}
${pop(3.6, `${[110, 170, 230].map(x => flower(x, 220, '#7b4ea8', .7)).join('')}${flower(290, 220, '#f4efe2', .7)}${T(350, 224, 'F2')}`)}
${pop(4.8, pill(200, 285, '3 : 1', '#f2c94c'))}`)},
{d:10, cap:"Each plant has 2 alleles. Purple (R) is dominant and white (r) is recessive. RR and Rr look purple. Only rr looks white.", svg:() => svg(bg.green, `
${[['RR', '#7b4ea8'], ['Rr', '#7b4ea8'], ['rr', '#f4efe2']].map((g, i) => pop(.4 + i * .8, `${flower(90 + i * 110, 120, g[1], 1)}${T(90 + i * 110, 210, g[0], '#fff', 'vh')}`)).join('')}
${pop(3, pill(200, 270, 'genotype → phenotype', '#f2c94c'))}`)},
{d:12, cap:"A Punnett square: put each parent's alleles on the sides and fill the boxes. Rr × Rr gives RR, Rr, Rr, rr. That is 3 purple to 1 white.", svg:() => svg(bg.cream, `
${[0, 1].map(r => [0, 1].map(c => `<rect x="${130 + c * 80}" y="${80 + r * 80}" width="80" height="80" fill="#fff" stroke="#17402a" stroke-width="3"/>`).join('')).join('')}
${pop(.4, `${T(170, 66, 'R', '#e5533d', 'vh')}${T(250, 66, 'r', '#e5533d', 'vh')}${T(108, 132, 'R', '#3b78c2', 'vh')}${T(108, 212, 'r', '#3b78c2', 'vh')}`)}
${[['RR', 0, 0], ['Rr', 1, 0], ['Rr', 0, 1], ['rr', 1, 1]].map((b, i) => pop(1.4 + i * .7, `<text x="${170 + b[1] * 80}" y="${130 + b[2] * 80}" class="vh" fill="${b[0] === 'rr' ? '#9aa59d' : '#7b4ea8'}">${b[0]}</text>`)).join('')}
${pop(4.6, pill(200, 270, '3 purple : 1 white', '#7b4ea8', '#fff'))}`)},
{d:11, cap:"Not everything follows Mendel. Incomplete dominance: red × white makes pink. Codominance: both show, like AB blood with A and B markers.", svg:() => svg(bg.pink, `
${pop(.3, `${flower(50, 80, '#e5533d', .8)}${T(95, 86, '×', '#fff', 'vl')}${flower(140, 80, '#f4efe2', .8)}`)}${pop(1.4, `${fade(0, arr(95, 130, 95, 165))}${flower(95, 200, '#f3a6b8', 1)}${T(95, 280, 'pink!', '#fff', 'vl')}`)}
${pop(2.8, `<circle cx="300" cy="150" r="60" fill="#c0283a"/>${[0, 1, 2].map(i => `<rect x="${262 + i * 30}" y="86" width="16" height="16" fill="#f2c94c"/>`).join('')}${[0, 1, 2].map(i => `<circle cx="${270 + i * 30}" cy="218" r="9" fill="#9fd3e6"/>`).join('')}${T(300, 155, 'AB', '#fff', 'vh')}${T(300, 280, 'codominance', '#fff', 'vl')}`)}`)},
{d:10, cap:"ABO blood types have 3 alleles. AA or AO = type A. BB or BO = type B. AB = type AB. OO = type O. O is recessive.", svg:() => svg(bg.pink, `
${[['AA, AO', 'A', '#f2c94c'], ['BB, BO', 'B', '#9fd3e6'], ['AB', 'AB', '#cdb8f5'], ['OO', 'O', '#f4efe2']].map((t, i) => pop(.4 + i * .7, `<circle cx="${60 + i * 94}" cy="130" r="38" fill="#c0283a"/><text x="${60 + i * 94}" y="140" class="vh" fill="#fff">${t[1]}</text>${pill(60 + i * 94, 210, t[0], t[2])}`)).join('')}`)},
{d:11, cap:"Sex-linked genes sit on the X. A carrier mom (XᴴXʰ) can pass the hemophilia allele to a son. With only one X, the son shows the trait.", svg:() => svg(bg.navy, `
${pop(.3, `${T(110, 50, 'mom: XᴴXʰ', '#f3a6b8', 'vl')}<rect x="80" y="70" width="20" height="90" rx="10" fill="#f3a6b8"/><rect x="120" y="70" width="20" height="90" rx="10" fill="#f3a6b8"/><circle cx="130" cy="110" r="7" fill="#e5533d"/>`)}
${pop(1, `${T(290, 50, 'dad: XᴴY', '#6aa9e8', 'vl')}<rect x="260" y="70" width="20" height="90" rx="10" fill="#6aa9e8"/><rect x="300" y="90" width="20" height="50" rx="10" fill="#6aa9e8"/>`)}
${pop(2.6, `${mv(70, 80, 0, `<rect x="120" y="70" width="20" height="90" rx="10" fill="#f3a6b8"/><circle cx="130" cy="110" r="7" fill="#e5533d"/>`, 1.6)}${mv(-60, 100, 0, `<rect x="300" y="90" width="20" height="50" rx="10" fill="#6aa9e8"/>`, 1.6)}`)}
${pop(4.4, `${person(365, 240, '#3b78c2')}${T(200, 290, 'son: XʰY → hemophilia', '#f2c94c', 'vl')}`)}`)},
{d:10, cap:"A pedigree is a family tree for a trait. Squares are males, circles are females, and shaded shapes have the trait.", svg:() => svg(bg.cream, `
${pop(.3, `<rect x="120" y="50" width="40" height="40" fill="#fff" stroke="#17402a" stroke-width="3"/><circle cx="260" cy="70" r="20" fill="#fff" stroke="#17402a" stroke-width="3"/><line x1="160" y1="70" x2="240" y2="70" stroke="#17402a" stroke-width="3"/><line x1="200" y1="70" x2="200" y2="140" stroke="#17402a" stroke-width="3"/><line x1="100" y1="140" x2="300" y2="140" stroke="#17402a" stroke-width="3"/>`)}
${[[100, 'm', 0], [170, 'f', 0], [230, 'm', 1], [300, 'f', 0]].map((k, i) => pop(1.4 + i * .5, `<line x1="${k[0]}" y1="140" x2="${k[0]}" y2="170" stroke="#17402a" stroke-width="3"/>${k[1] === 'm' ? `<rect x="${k[0] - 20}" y="170" width="40" height="40" fill="${k[2] ? '#17402a' : '#fff'}" stroke="#17402a" stroke-width="3"/>` : `<circle cx="${k[0]}" cy="190" r="20" fill="${k[2] ? '#17402a' : '#fff'}" stroke="#17402a" stroke-width="3"/>`}`)).join('')}
${pop(3.8, pill(200, 260, 'shaded = has the trait', '#17402a', '#fff'))}`)},
{d:10, cap:"Sometimes chromosomes do not separate correctly. An extra copy of chromosome 21 (trisomy 21) causes Down syndrome. This is called aneuploidy.", svg:() => svg(bg.purple, `
${[0, 1].map(i => pop(.4 + i * .4, chromo(150 + i * 50, 150, '#f2c94c', 1.4))).join('')}${pop(1.8, chromo(250, 150, '#e5533d', 1.4))}
${pop(2.6, `${T(200, 250, 'chromosome 21 × 3', '#fff', 'vl')}`)}${pop(3.4, pill(200, 50, 'trisomy 21', '#f2c94c'))}`)}
]};
})();
