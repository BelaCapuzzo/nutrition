window.VIDEOS = window.VIDEOS || {};
(function () {
const {I, S, title} = window.VS;
const {pop, fade, out, mv, svg, T, pill, arr, bob, spin, bg, water, buddy, eyes} = window.VL;
const P = window.VP;
const V = window.VIDEOS;
const sc = (b, body, cap, d) => ({d: d || 10, cap, svg: () => svg(bg[b] || b, body)});
const at = (x, y, r, c, t, tc) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>${t ? `<text x="${x}" y="${y + 5}" class="vs" style="fill:${tc || '#fff'}">${t}</text>` : ''}`;
const H = (x, y) => at(x, y, 11, '#f4efe2', 'H', '#1b1b2f'), O = (x, y) => at(x, y, 15, '#e5533d', 'O'), N = (x, y) => at(x, y, 15, '#3b78c2', 'N'), Cc = (x, y) => at(x, y, 15, '#4b4f4d', 'C');
const nh3 = (x, y) => `${H(x - 22, y + 10)}${H(x + 22, y + 10)}${H(x, y + 27)}${N(x, y)}`;
const e = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#f2c94c" stroke="#fff" stroke-width="1.5"/>`;
const jig = (inner, i) => `<g style="animation:wiggle ${.6 + (i % 3) * .2}s ${i * .1}s infinite">${inner}</g>`;
const roam = (x, y, i, inner) => `<g style="--dx:${(i % 2 ? 1 : -1) * (40 + i * 7)}px;--dy:${(i % 3 - 1) * 50}px;animation:shift ${1.2 + i * .15}s ${i * .1}s infinite alternate ease-in-out">${inner}</g>`;

// ============ Z1 ============
V.z1 = {title:'Matter and Measuring', mod:'CHM 1025C · Part 1', scenes:[
title('CHM 1025C', 'Matter and', 'Measuring', "Chemistry from zero: let's zoom into matter."),
sc('navy', `${['Solid', 'Liquid', 'Gas'].map((t, k) => `<rect x="${15 + k * 130}" y="60" width="110" height="170" rx="10" fill="rgba(255,255,255,.08)" stroke="#9fd3e6" stroke-width="2"/>${T(70 + k * 130, 255, t, '#f2c94c', 'vl')}`).join('')}
${Array.from({length:12}, (_, i) => jig(`<circle cx="${40 + (i % 4) * 20}" cy="${170 + Math.floor(i / 4) * 20}" r="8" fill="#9fd3e6"/>`, i)).join('')}
${Array.from({length:10}, (_, i) => `<g style="--dx:${(i % 2 ? 12 : -12)}px;--dy:${i % 3 ? 6 : -6}px;animation:shift .9s ${i * .1}s infinite alternate">${`<circle cx="${165 + (i % 4) * 20}" cy="${185 + Math.floor(i / 4) * 16}" r="8" fill="#9fd3e6"/>`}</g>`).join('')}
${Array.from({length:6}, (_, i) => roam(330, 140, i, `<circle cx="330" cy="140" r="8" fill="#9fd3e6"/>`)).join('')}`, "In a solid, particles are packed and only vibrate. In a liquid, they slide past each other. In a gas, they fly around and fill the whole container.", 10),
sc('teal', `${P.lab(100, 40, 'Physical change', 0, '#f2c94c', 'vl')}<g style="animation:fadeOut 1s 1.2s both"><rect x="70" y="90" width="60" height="60" rx="8" fill="#cdeaf5"/></g>${fade(2, I.drop(100, 130, 1.2, '#4fb3d9'))}${fade(.2, water(100, 210, .9))}${P.lab(100, 260, 'still H₂O', 2.4)}
${P.lab(300, 40, 'Chemical change', 0, '#f2c94c', 'vl')}<g style="animation:fadeOut .4s 2.3s both">${mv(30, 20, 1, `${H(250, 100)}${H(272, 100)}`, 1.2)}${mv(-30, 20, 1, `${O(330, 100)}${O(360, 100)}`, 1.2)}</g>${P.boom(300, 135, 2.2)}${fade(2.8, `${water(280, 210, .8)}${water(330, 210, .8)}`)}${P.lab(300, 260, 'NEW substance', 3)}`, "In a physical change, like melting, the molecules stay the same. In a chemical change, atoms rearrange into a new substance, like hydrogen and oxygen making water.", 10),
sc('navy', `${P.lab(200, 40, 'Scientific notation', 0, '#f2c94c', 'vl')}${'0.00045'.split('').map((c, i) => `<text x="${100 + i * 30}" y="140" class="vh" style="fill:#fff">${c}</text>`).join('')}
${P.walk([[130, 150], [190, 150], [220, 150], [250, 150], [280, 150]], .6, .6, `<circle cx="130" cy="150" r="6" fill="#f2c94c"/>`)}${[0, 1, 2, 3].map(i => P.lab(205 + i * 30, 175, '1'.repeat(0) + (i + 1), .8 + i * .6, '#f2c94c'))}
${P.tag(200, 230, '4 hops right → 4.5 × 10⁻⁴', 3.4, '#f2c94c')}${P.lab(200, 270, 'right = negative exponent · left = positive', 4)}`, "Move the decimal point until only one digit is in front of it. Here it hops 4 places to the right, so the exponent is negative 4: 4.5 times 10 to the minus 4.", 10),
sc('orange', `${P.lab(200, 40, 'Which digits are significant?', 0, '#3b1a5c', 'vl')}${'0.04050'.split('').map((c, i) => `<text x="${110 + i * 32}" y="140" class="vh" style="fill:${['#9aa59d', '#9aa59d', '#9aa59d', '#3b1a5c', '#3b1a5c', '#3b1a5c', '#3b1a5c'][i]}">${c}</text>`).join('')}
${[3, 4, 5, 6].map((i, k) => pop(.8 + k * .5, `<circle cx="${110 + i * 32}" cy="128" r="22" fill="none" stroke="#8fc45a" stroke-width="4"/>`)).join('')}${pop(.4, `<path d="M100 165h80" stroke="#e5533d" stroke-width="4"/>`)}${P.lab(140, 190, 'leading zeros: no', .4, '#e5533d')}
${P.tag(200, 240, '4 significant figures', 3, '#3b1a5c', '#fff')}`, "In 0.04050, the leading zeros do not count. The 4, the zero between, the 5 and the final zero after the decimal do. That is 4 significant figures.", 9),
sc('teal', `${P.lab(200, 34, 'Density: same size, different mass', 0, '#f2c94c', 'vl')}<rect x="0" y="180" width="400" height="120" fill="#4fb3d9" opacity=".6"/>${P.lab(360, 200, 'water 1.0 g/mL', .2)}
${P.walk([[110, 70], [110, 160]], .6, 1, `<rect x="85" y="45" width="50" height="50" rx="6" fill="#c99a6b"/>`)}${P.lab(110, 140, 'wood 0.6', 1.8)}${P.lab(110, 260, 'floats', 1.8, '#f2c94c', 'vl')}
${P.walk([[280, 70], [280, 250]], .6, 1.6, `<rect x="255" y="45" width="50" height="50" rx="6" fill="#f2c94c"/>`)}${P.lab(280, 120, 'gold 19.3', 2.4)}${P.lab(280, 290, 'sinks', 2.4, '#f2c94c', 'vl')}`, "Density is mass divided by volume. A block less dense than water floats. Gold, at 19.3 grams per cubic centimeter, sinks.", 9)
]};

// ============ Z2 ============
V.z2 = {title:'The Mole', mod:'CHM 1025C · Part 2', scenes:[
title('CHM 1025C', 'Counting atoms', 'the Mole', "How do chemists count things that are too small to see?"),
sc('navy', `${T(200, 55, 'Ca(OH)₂', '#f2c94c', 'vh')}${P.walk([[200, 60], [100, 150]], .8, .8, at(200, 60, 24, '#7b4ea8', 'Ca'))}
${[0, 1].map(i => P.walk([[235, 60], [210, 130 + i * 50]], 1.4 + i * .3, .8, O(235, 60))).join('')}${[0, 1].map(i => P.walk([[260, 60], [300, 130 + i * 50]], 2.2 + i * .3, .8, H(260, 60))).join('')}
${P.lab(100, 200, '1 Ca', 1.6, '#fff', 'vl')}${P.lab(210, 235, '2 O', 2.2, '#fff', 'vl')}${P.lab(300, 235, '2 H', 3, '#fff', 'vl')}${P.tag(200, 275, 'the 2 multiplies everything in ( )', 3.4, '#f4efe2')}`, "Break the formula apart: one calcium, and the 2 outside the parentheses doubles everything inside: 2 oxygens and 2 hydrogens.", 10),
sc('purple', `${P.lab(110, 50, '1 dozen', .2, '#f2c94c', 'vl')}${Array.from({length:12}, (_, i) => pop(.3 + i * .08, I.egg(55 + (i % 4) * 36, 90 + Math.floor(i / 4) * 30, .45))).join('')}${P.lab(110, 200, '= 12', 1.4, '#fff', 'vl')}
${P.lab(300, 50, '1 mole', 1.8, '#f2c94c', 'vl')}${Array.from({length:40}, (_, i) => pop(2 + i * .03, `<circle cx="${230 + (i % 8) * 18}" cy="${85 + Math.floor(i / 8) * 18}" r="6" fill="#9fd3e6"/>`)).join('')}${P.lab(300, 200, '= 6.022 × 10²³', 3.2, '#fff', 'vl')}${P.tag(200, 260, "Avogadro's number", 3.8, '#f2c94c')}`, "A dozen is a counting group of 12. A mole is a counting group too, but huge: 6.022 times 10 to the 23rd particles.", 10),
sc('teal', `${P.lab(200, 34, 'Molar mass of H₂O', 0, '#f2c94c', 'vl')}${I.scale(200, 210, 2.6)}
${P.walk([[60, 80], [175, 195]], .5, 1, H(60, 80))}${P.walk([[60, 120], [200, 195]], 1.3, 1, H(60, 120))}${P.walk([[340, 100], [225, 195]], 2.1, 1, O(340, 100))}
${P.lab(60, 60, '1.008', .3)}${P.lab(60, 150, '1.008', .3)}${P.lab(340, 70, '16.00', .3)}${P.tag(200, 265, '= 18.02 g/mol', 3.4, '#f2c94c')}`, "To get the molar mass, put the atoms on the scale and add their masses from the periodic table: 1.008 plus 1.008 plus 16.00 is 18.02 grams per mole.", 10),
sc('navy', `${P.tag(70, 150, 'grams', .2, '#f2c94c')}${P.tag(200, 150, 'MOLES', .2, '#8fc45a')}${P.tag(330, 150, 'atoms', .2, '#9fd3e6')}
${P.walk([[70, 120], [200, 120], [330, 120]], .8, 1.6, `<g>${I.scale(70, 112, .5)}</g>`)}${P.lab(135, 95, '÷ molar mass', .8, '#f2c94c')}${P.lab(265, 95, '× 6.022 × 10²³', 2.4, '#9fd3e6')}
${P.walk([[330, 185], [200, 185], [70, 185]], 4.4, 1.6, `<circle cx="330" cy="185" r="8" fill="#9fd3e6"/>`)}${P.lab(265, 215, '÷ 6.022 × 10²³', 4.4, '#9fd3e6')}${P.lab(135, 215, '× molar mass', 6, '#f2c94c')}`, "Grams to moles: divide by molar mass. Moles to atoms: multiply by Avogadro's number. Going back, do the opposite. Moles are always in the middle.", 11)
]};

// ============ Z3 ============
V.z3 = {title:'Balancing Equations', mod:'CHM 1025C · Part 3', scenes:[
title('CHM 1025C', 'Balancing', 'Equations', "Watch the atoms: none appear, none disappear."),
sc('navy', `${T(200, 40, 'H₂ + O₂ → H₂O ?', '#fff', 'vl')}${H(60, 120)}${H(82, 120)}${O(140, 120)}${O(170, 120)}${T(110, 170, 'left: 2 H, 2 O', '#9fd3e6', 'vs')}
${fade(1, `${water(300, 120, 1)}${T(300, 170, 'right: 2 H, 1 O', '#9fd3e6', 'vs')}`)}${pop(2, `${O(170, 120)}<circle cx="170" cy="120" r="22" fill="none" stroke="#e5533d" stroke-width="4"/>`)}${P.tag(200, 230, 'an O disappeared? Not allowed!', 2.4, '#e5533d', '#fff')}`, "If we write H₂ + O₂ → H₂O, one oxygen atom seems to vanish. That breaks the law of conservation of mass, so we must balance it."),
sc('teal', `${T(200, 40, '2H₂ + O₂ → 2H₂O', '#f2c94c', 'vl')}${pop(.4, `${H(50, 110)}${H(72, 110)}`)}${pop(.8, `${H(50, 160)}${H(72, 160)}`)}${O(140, 130)}${O(170, 130)}
${P.walk([[50, 110], [270, 110]], 2, 1.4, H(50, 110))}${P.walk([[72, 110], [306, 110]], 2, 1.4, H(72, 110))}${P.walk([[140, 130], [288, 95]], 2, 1.4, O(140, 130))}
${P.walk([[50, 160], [270, 190]], 2.4, 1.4, H(50, 160))}${P.walk([[72, 160], [306, 190]], 2.4, 1.4, H(72, 160))}${P.walk([[170, 130], [288, 175]], 2.4, 1.4, O(170, 130))}
${P.tag(200, 260, '4 H and 2 O on each side ✓', 4.2, '#8fc45a')}`, "Put a 2 in front of H₂ and a 2 in front of H₂O. Now 4 hydrogens and 2 oxygens go in, and the same 4 and 2 come out.", 11),
sc('pink', `${P.lab(200, 34, 'Only change the BIG numbers', 0, '#fff', 'vl')}${T(110, 110, 'H₂O', '#fff', 'vh')}${pop(1, `<text x="62" y="110" class="vh" style="fill:#8fc45a">2</text>${I.check(110, 160, .8)}`)}${P.lab(110, 200, 'coefficient: OK', 1.2)}
${T(290, 110, 'H₂O', '#fff', 'vh')}${pop(2, `<text x="330" y="118" class="vl" style="fill:#e5533d">₂</text>${I.cross(290, 160, .8)}`)}${P.lab(290, 200, 'H₂O₂ = a new substance!', 2.2)}`, "To balance, you can only change the coefficients, the big numbers in front. Changing a subscript makes a different substance."),
S.steps('navy', 'Balancing method', ['Count atoms on each side', 'Balance metals first', 'Then nonmetals (not H, O)', 'Then H, then O', 'Check every element'], "Count the atoms on each side, balance the metals, then other nonmetals, leave hydrogen and oxygen for last, and check everything.", 10)
]};

// ============ Z4 ============
V.z4 = {title:'Stoichiometry', mod:'CHM 1025C · Part 4', scenes:[
title('CHM 1025C', 'Stoichiometry', '', "Chemistry is a recipe. Let's cook ammonia."),
sc('navy', `${T(200, 38, 'N₂ + 3H₂ → 2NH₃', '#f2c94c', 'vl')}
${[0, 1].map(b => `<g style="animation:fadeOut .5s ${1.9 + b * 3}s both">${pop(.3 + b * 3, `${N(50, 110 + b * 90)}${N(80, 110 + b * 90)}`)}${[0, 1, 2].map(i => pop(.5 + b * 3 + i * .1, `${H(130 + i * 34, 100 + b * 90)}${H(130 + i * 34, 122 + b * 90)}`)).join('')}</g>${pop(1.9 + b * 3, arr(220, 110 + b * 90, 255, 110 + b * 90))}<g style="animation:fadeOut .5s ${1.8 + b * 3}s both"><rect x="30" y="${80 + b * 90}" width="0" height="0"/></g>${pop(2.2 + b * 3, `${nh3(290, 95 + b * 90)}${nh3(355, 95 + b * 90)}`)}`).join('')}
${P.tag(200, 285, '2 batches: 2 N₂ + 6 H₂ → 4 NH₃', 6, '#f4efe2')}`, "One N₂ and three H₂ make two NH₃. Double the batch, and 2 N₂ plus 6 H₂ make 4 NH₃. The coefficients are the recipe in moles.", 11),
sc('teal', `${P.lab(200, 34, 'Mole ratio from the coefficients', 0, '#f2c94c', 'vl')}${pill(200, 90, '6 mol H₂', '#f4efe2')}${P.walk([[200, 90], [200, 160]], 1, 1, `<g>${pill(200, 90, '× 2/3', '#f2c94c')}</g>`)}${P.tag(200, 220, '= 4 mol NH₃', 2.2, '#8fc45a')}${P.lab(200, 265, 'want on TOP, have on the BOTTOM', 2.8)}`, "Use the coefficients as a fraction: what you want on top, what you have on the bottom. 6 moles of H₂ times 2 over 3 gives 4 moles of ammonia."),
sc('purple', `${['g A', 'mol A', 'mol B', 'g B'].map((t, i) => P.tag(55 + i * 98, 140, t, .2 + i * .1, ['#f2c94c', '#8fc45a', '#8fc45a', '#f2c94c'][i])).join('')}
${P.walk([[55, 100], [153, 100], [251, 100], [349, 100]], .8, 1.4, `<g><circle cx="55" cy="100" r="12" fill="#f2c94c"/>${eyes(55, 99, .35)}</g>`)}${[['÷ molar mass of A', .8], ['× mole ratio', 2.2], ['× molar mass of B', 3.6]].map((t, i) => P.lab(104 + i * 98, 190 + (i % 2) * 22, t[0], t[1])).join('')}
${P.tag(200, 265, 'the bridge between A and B is MOLES', 4.6, '#f4efe2')}`, "The path: grams of A divided by its molar mass gives moles of A. The mole ratio gives moles of B. Times the molar mass of B gives grams of B.", 11)
]};

// ============ Z5 ============
V.z5 = {title:'Limiting Reactant', mod:'CHM 1025C · Part 5', scenes:[
title('CHM 1025C', 'Limiting', 'Reactant', "What runs out first decides how much you make."),
sc('orange', `${P.lab(200, 30, '2H₂ + O₂ → 2H₂O', 0, '#3b1a5c', 'vl')}${Array.from({length:6}, (_, i) => `<g>${H(40 + (i % 2) * 24, 70 + Math.floor(i / 2) * 50)}${H(40 + (i % 2) * 24, 92 + Math.floor(i / 2) * 50)}</g>`).join('')}${P.lab(60, 240, '6 H₂', .2, '#3b1a5c', 'vl')}
${Array.from({length:2}, (_, i) => `<g>${O(170, 90 + i * 70)}${O(198, 90 + i * 70)}</g>`).join('')}${P.lab(185, 240, '2 O₂', .2, '#3b1a5c', 'vl')}
${[0, 1, 2, 3].map(i => pop(1.2 + i * .6, water(270 + (i % 2) * 60, 90 + Math.floor(i / 2) * 70, .8))).join('')}${[0, 1].map(i => `<g style="animation:fadeOut .4s ${1.6 + i * 1.2}s both">${O(170, 90 + i * 70)}${O(198, 90 + i * 70)}</g>`).join('')}
${P.tag(200, 270, 'O₂ ran out first → LIMITING · 2 H₂ left over', 4, '#e5533d', '#fff')}`, "With 6 H₂ and 2 O₂, each O₂ uses 2 H₂. After 2 O₂ are used up, the reaction stops: O₂ is the limiting reactant, and 2 H₂ are left over.", 11),
sc('teal', `${P.lab(200, 34, 'Percent yield', 0, '#f2c94c', 'vl')}${I.beaker(120, 160, 1.6, '#8fc45a')}${P.lab(120, 240, 'theoretical: 50.0 g', .4)}
${I.beaker(290, 160, 1.6, '#8fc45a')}<g style="animation:fadeOut .6s 1.4s both"><rect x="260" y="160" width="60" height="18" fill="#8fc45a"/></g>${P.walk([[300, 130], [360, 250]], 1, 1, I.drop(300, 130, .5, '#8fc45a'))}${P.lab(290, 240, 'actual: 42.0 g (some lost)', 1.4)}
${P.tag(200, 280, '42.0 ÷ 50.0 × 100 = 84.0%', 2.4, '#f2c94c')}`, "The theoretical yield is the most you could make. In the lab some product is lost, so the actual yield is less. Percent yield is actual divided by theoretical, times 100.", 10)
]};

// ============ C1 ============
V.c1 = {title:'The Study of Change', mod:'CHM 1045C · Module 2', scenes:[
title('Module 2', 'Chemistry:', 'the study of change', "How chemists observe and measure change."),
sc('green', `${[0, 1].map(k => `<g transform="translate(${110 + k * 180} 140)"><circle r="70" fill="#f4efe2"/><circle r="46" fill="#e5533d"/><circle r="24" fill="#f4efe2"/><circle r="8" fill="#e5533d"/></g>`).join('')}
${[[40, -40], [44, -34], [38, -46]].map((p, i) => P.walk([[110, -20], [110 + p[0], 140 + p[1]]], .5 + i * .5, .6, `<circle cx="110" cy="-20" r="5" fill="#1b1b2f"/>`)).join('')}${[[-4, 2], [3, -3], [0, 4]].map((p, i) => P.walk([[290, -20], [290 + p[0], 140 + p[1]]], 2.2 + i * .5, .6, `<circle cx="290" cy="-20" r="5" fill="#1b1b2f"/>`)).join('')}
${P.lab(110, 245, 'precise, not accurate', 1.8, '#fff', 'vl')}${P.lab(290, 245, 'accurate + precise', 3.8, '#fff', 'vl')}`, "Precise means the results are close to each other. Accurate means they are close to the true value, the center.", 9),
sc('navy', `${P.lab(200, 34, 'Intensive: does not depend on amount', 0, '#f2c94c', 'vl')}${I.beaker(110, 150, 1.4, '#4fb3d9')}${I.beaker(290, 150, 2.1, '#4fb3d9')}
${pop(1, `${I.thermo(150, 140, .8, 26)}${I.thermo(345, 140, .8, 26)}`)}${P.tag(110, 240, '100 °C', 1.4, '#f2c94c')}${P.tag(290, 240, '100 °C', 1.4, '#f2c94c')}${P.lab(200, 285, 'small cup or big pot: water boils at 100 °C', 2.4)}`, "Intensive properties, like boiling point and density, do not change with the amount. Extensive ones, like mass and volume, do.", 9),
sc('teal', `${P.lab(200, 34, 'Temperature scales', 0, '#f2c94c', 'vl')}${['°C', 'K', '°F'].map((u, k) => `${I.thermo(90 + k * 110, 160, 2, 40)}${T(90 + k * 110, 255, u, '#fff', 'vl')}`).join('')}
${[['0', '273.15', '32'], ['100', '373.15', '212']].map((r, j) => r.map((v, k) => pop(.6 + j * 1.6 + k * .3, T(130 + k * 110, 170 - j * 90, v, j ? '#f0a493' : '#9fd3e6', 'vs'))).join('')).join('')}${P.lab(200, 285, 'water freezes (blue) and boils (red)', 3.8)}`, "Water freezes at 0 °C, 273.15 K and 32 °F. It boils at 100 °C, 373.15 K and 212 °F.", 9)
]};

// ============ C2 ============
V.c2 = {title:'Atoms, Molecules and Ions', mod:'CHM 1045C · Module 1', scenes:[
title('Module 1', 'Atoms, Molecules', 'and Ions', "The experiments that opened the atom."),
sc('navy', `<rect x="40" y="110" width="320" height="80" rx="40" fill="rgba(159,211,230,.15)" stroke="#9fd3e6" stroke-width="3"/>${P.lab(200, 90, 'cathode ray tube (Thomson)', 0, '#f2c94c', 'vl')}
<rect x="170" y="60" width="80" height="12" fill="#e5533d"/><text x="210" y="55" class="vl" style="fill:#e5533d">+</text><rect x="170" y="228" width="80" height="12" fill="#3b78c2"/><text x="210" y="265" class="vl" style="fill:#9fd3e6">−</text>
${[0, 1, 2, 3, 4].map(i => P.walk([[60, 150], [170, 150], [330, 118]], i * .5, 1, e(60, 150))).join('')}${P.tag(200, 285, 'the beam bends toward + → negative particles: electrons', 2.6, '#f4efe2')}`, "In Thomson's cathode ray tube, the beam bent toward the positive plate. So it was made of negative particles: electrons.", 10),
sc('navy', `<rect x="196" y="60" width="8" height="180" fill="#f2c94c"/>${P.lab(200, 50, 'gold foil (Rutherford)', 0, '#f2c94c', 'vl')}${at(200, 150, 7, '#e5533d')}
${[70, 100, 190, 220].map((y, i) => P.walk([[0, y], [400, y]], .4 + i * .3, 2, `<circle cx="0" cy="${y}" r="5" fill="#9fd3e6"/>`)).join('')}${P.walk([[0, 150], [188, 150], [30, 110]], 1.6, 1.2, `<circle cx="0" cy="150" r="5" fill="#f0a493"/>`)}
${P.tag(200, 275, 'most pass · a few bounce back → tiny, dense nucleus', 3.6, '#f4efe2')}`, "In Rutherford's gold foil experiment, most alpha particles went straight through, but a few bounced back. The atom is mostly empty space with a tiny, dense, positive nucleus.", 10),
sc('purple', `${P.lab(200, 34, 'Building sodium-23', 0, '#f2c94c', 'vl')}${Array.from({length:11}, (_, i) => P.walk([[30, 80 + (i % 5) * 30], [190 + (i % 4) * 8, 140 + Math.floor(i / 4) * 8]], .3 + i * .1, .8, at(30, 80 + (i % 5) * 30, 6, '#e5533d'))).join('')}
${Array.from({length:12}, (_, i) => P.walk([[370, 80 + (i % 5) * 30], [194 + (i % 4) * 8, 136 + Math.floor(i / 4) * 8]], 1.6 + i * .1, .8, at(370, 80 + (i % 5) * 30, 6, '#9aa59d'))).join('')}
${fade(3.4, `<circle cx="205" cy="150" r="60" fill="none" stroke="#9fd3e6" stroke-width="2"/><circle cx="205" cy="150" r="90" fill="none" stroke="#9fd3e6" stroke-width="2"/>`)}${P.tag(80, 270, '11 protons (Z)', 1, '#e5533d', '#fff')}${P.tag(310, 270, '12 neutrons', 2.6, '#9aa59d')}${P.tag(200, 230, 'mass number A = 23', 3.6, '#f2c94c')}`, "Sodium has 11 protons, its atomic number. Add 12 neutrons and the mass number is 23. In a neutral atom, 11 electrons go around.", 10),
sc('teal', `${P.lab(200, 34, 'Ions: losing and gaining electrons', 0, '#f2c94c', 'vl')}${at(110, 150, 34, '#b9a3f0', 'Na')}<g transform="translate(110 150)"><g style="--s:.75;animation:scaleTo 1s 2s both"><circle r="34" fill="none"/></g></g>
${P.walk([[150, 120], [250, 120]], 1, 1.2, e(150, 120))}${at(290, 150, 40, '#8fc45a', 'Cl')}${pop(2.4, `${T(110, 105, '+', '#f2c94c', 'vh')}${T(290, 98, '−', '#f2c94c', 'vh')}`)}
${P.tag(100, 230, 'Na⁺ cation (lost e⁻)', 2.6, '#b9a3f0')}${P.tag(300, 255, 'Cl⁻ anion (gained e⁻)', 2.6, '#8fc45a')}`, "A metal like sodium loses an electron and becomes a positive cation. A nonmetal like chlorine gains it and becomes a negative anion.", 9),
sc('orange', `${P.lab(200, 34, 'Mg²⁺ + N³⁻ → ?', 0, '#3b1a5c', 'vl')}${[0, 1, 2].map(i => pop(.4 + i * .3, `${at(60 + i * 60, 120, 22, '#b9a3f0', 'Mg')}${T(60 + i * 60, 90, '+2', '#3b1a5c', 'vs')}`)).join('')}${[0, 1].map(i => pop(1.4 + i * .3, `${at(260 + i * 70, 120, 26, '#3b78c2', 'N')}${T(260 + i * 70, 86, '−3', '#3b1a5c', 'vs')}`)).join('')}
${P.lab(120, 180, '3 × (+2) = +6', 2.2, '#3b1a5c', 'vl')}${P.lab(295, 180, '2 × (−3) = −6', 2.6, '#3b1a5c', 'vl')}${P.tag(200, 250, 'charges cancel → Mg₃N₂', 3.4, '#3b1a5c', '#fff')}`, "In an ionic compound, the charges must add to zero. Three Mg²⁺ give plus 6 and two N³⁻ give minus 6, so the formula is Mg₃N₂.", 10)
]};

// ============ C3 ============
V.c3 = {title:'Quantum Theory', mod:'CHM 1045C · Module 3', scenes:[
title('Module 3', 'Quantum', 'Theory', "Light and electrons, step by step."),
sc('navy', `<path d="M0 100q25-40 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" stroke="#e5533d" stroke-width="4" fill="none" style="--dx:-100px;--dy:0px;animation:shift 2s 0s infinite linear"/><path d="M0 200q12-30 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0" stroke="#9d86e0" stroke-width="4" fill="none" style="--dx:-50px;--dy:0px;animation:shift 1s 0s infinite linear"/>
${P.tag(200, 60, 'red: long wavelength, low energy', .2, '#f0a493')}${P.tag(200, 250, 'violet: short wavelength, HIGH energy', .2, '#cdb8f5')}`, "Light is a wave. Short wavelength means more waves per second, higher frequency and more energy. That is why ultraviolet light can burn your skin.", 9),
sc('teal', `${P.lab(200, 34, 'Photoelectric effect', 0, '#f2c94c', 'vl')}<rect x="250" y="80" width="40" height="160" fill="#9aa59d"/>${P.lab(270, 260, 'metal', .2)}
${[0, 1, 2].map(i => P.walk([[0, 120 + i * 30], [250, 120 + i * 30]], .4 + i * .8, 1, `<circle cx="0" cy="${120 + i * 30}" r="7" fill="#f2c94c"/>`)).join('')}${P.lab(80, 100, 'photons', .3, '#f2c94c')}
${[0, 1, 2].map(i => P.walk([[292, 120 + i * 30], [380, 90 + i * 40]], 1.4 + i * .8, 1, e(292, 120 + i * 30))).join('')}${P.tag(200, 285, 'light acts like particles that knock out electrons', 3, '#f4efe2')}`, "When light hits a metal, its particles, photons, can knock electrons out. Einstein used this to show that light acts like particles too.", 10),
sc('purple', `${at(200, 150, 16, '#e5533d')}${[45, 80, 115].map((r, i) => `<circle cx="200" cy="150" r="${r}" fill="none" stroke="#9fd3e6" stroke-width="2" opacity=".6"/>${T(200 + r + 14, 145, 'n=' + (i + 1), '#9fd3e6', 'vtiny')}`).join('')}
${P.walk([[315, 150], [280, 150]], 1, .8, `<circle cx="315" cy="150" r="7" fill="#f2c94c"/>`)}${P.walk([[280, 150], [380, 60]], 2, 1, `<g><path d="M280 150l10-8l6 10l10-8" stroke="#8fc45a" stroke-width="4" fill="none"/></g>`)}${P.lab(340, 50, 'light out!', 2.4, '#8fc45a', 'vl')}
${P.tag(200, 275, 'electron falls n=3 → n=2 → releases a photon', 3, '#f4efe2')}`, "In Bohr's model, an electron can only be on certain levels. When it falls from a higher level to a lower one, it releases a photon of light. Falling to n=2 gives visible light.", 10),
sc('navy', `${P.lab(200, 34, 'Filling orbitals: oxygen (8 e⁻)', 0, '#f2c94c', 'vl')}${[['1s', 60, 1], ['2s', 140, 1], ['2p', 270, 3]].map(o => `${Array.from({length:o[2]}, (_, i) => `<rect x="${o[1] - o[2] * 22 + i * 44}" y="110" width="40" height="40" rx="6" fill="none" stroke="#fff" stroke-width="2"/>`).join('')}${T(o[1], 180, o[0], '#fff', 'vl')}`).join('')}
${[[60, 0], [60, 1], [140, 0], [140, 1], [248 - 22, 0], [270, 0], [314 - 22 + 22, 0], [248 - 22, 1]].map((p, i) => pop(.6 + i * .5, `<text x="${p[0] - 6 + p[1] * 14}" y="140" class="vl" style="fill:${i < 7 ? '#f2c94c' : '#f0a493'}">${p[1] ? '↓' : '↑'}</text>`)).join('')}
${P.tag(200, 240, 'Hund: one in each 2p box before pairing', 3.4, '#f4efe2')}${P.lab(200, 280, '1s² 2s² 2p⁴', 4.6, '#f2c94c', 'vl')}`, "Fill the lowest energy first, two electrons per box with opposite spins. In the 2p boxes, put one electron in each box before pairing: Hund's rule. Oxygen is 1s² 2s² 2p⁴.", 11)
]};

// ============ C4 ============
V.c4 = {title:'Periodic Trends', mod:'CHM 1045C · Module 4', scenes:[
title('Module 4', 'Periodic', 'Trends', "Why atoms get bigger or smaller."),
sc('navy', `${P.lab(200, 34, 'Across a period: more protons pull harder', 0, '#f2c94c', 'vl')}${['Li', 'Be', 'B', 'C', 'N', 'O', 'F'].map((s, i) => `<g transform="translate(${40 + i * 53} 150)"><g style="--s:${1 - i * .08};animation:scaleTo 1s ${.4 + i * .3}s both"><circle r="24" fill="#34438a" stroke="#9fd3e6" stroke-width="2"/></g><text y="5" class="vs" style="fill:#fff">${s}</text></g>`).join('')}
${P.tag(200, 230, 'atoms SHRINK left → right', 2.8, '#f4efe2')}`, "Going across a period, each element has one more proton but the same number of shells. The nucleus pulls harder, so atoms get smaller.", 9),
sc('teal', `${P.lab(200, 34, 'Down a group: more shells', 0, '#f2c94c', 'vl')}${['Li', 'Na', 'K'].map((s, i) => pop(.4 + i * .9, `<g transform="translate(200 ${85 + i * 60})">${Array.from({length:i + 2}, (_, j) => `<circle r="${10 + j * 9}" fill="none" stroke="#9fd3e6" stroke-width="2"/>`).join('')}<text y="5" class="vs" style="fill:#fff">${s}</text></g>`)).join('')}${P.tag(320, 200, 'atoms GROW ↓', 2.8, '#f4efe2')}`, "Going down a group, each element adds a new electron shell, so atoms get bigger.", 9),
sc('purple', `${P.lab(200, 34, 'Ionization energy', 0, '#f2c94c', 'vl')}${at(110, 150, 26, '#b9a3f0', 'Na')}<circle cx="110" cy="150" r="60" fill="none" stroke="#9fd3e6" stroke-width="2"/>${P.walk([[170, 150], [200, 120]], .8, .6, e(170, 150))}${P.lab(110, 240, 'Na: easy (far away)', 1.2)}
${at(290, 150, 26, '#8fc45a', 'Ne')}<circle cx="290" cy="150" r="40" fill="none" stroke="#9fd3e6" stroke-width="2"/>${`<g style="animation:wiggle .3s 2s 6">${e(330, 150)}</g>`}${P.lab(290, 240, 'Ne: hard (held tight)', 2.2)}${P.tag(200, 280, 'energy to REMOVE an electron', 3, '#f4efe2')}`, "Ionization energy is the energy needed to pull an electron off. Sodium's outer electron is far away and easy to remove. Neon holds its electrons very tightly.", 10),
sc('orange', `${P.lab(200, 34, 'Ions change size', 0, '#3b1a5c', 'vl')}<g transform="translate(110 140)"><g style="--s:.6;animation:scaleTo 1.4s 1s both"><circle r="45" fill="#b9a3f0"/></g></g>${P.lab(110, 230, 'Na → Na⁺: smaller', 1.2, '#3b1a5c')}
<g transform="translate(290 140)"><g style="--s:1.35;animation:scaleTo 1.4s 2.4s both"><circle r="34" fill="#8fc45a"/></g></g>${P.lab(290, 230, 'Cl → Cl⁻: bigger', 2.6, '#3b1a5c')}`, "When an atom loses electrons, it often loses a whole shell, so the cation is smaller. When it gains electrons, they push each other apart, so the anion is bigger.", 9)
]};

// ============ C5 ============
V.c5 = {title:'Chemical Bonding', mod:'CHM 1045C · Module 5', scenes:[
title('Module 5', 'Chemical', 'Bonding', "How and why atoms stick together."),
sc('teal', `${P.lab(200, 34, 'Ionic bond: give and take', 0, '#f2c94c', 'vl')}${mv(40, 0, 2.6, at(100, 150, 30, '#b9a3f0', 'Na'), 1)}${mv(-40, 0, 2.6, at(300, 150, 40, '#8fc45a', 'Cl'), 1)}${P.walk([[132, 120], [262, 115]], .6, 1.4, e(132, 120))}
${pop(2.2, `${T(100, 105, '+', '#f2c94c', 'vh')}${T(300, 98, '−', '#f2c94c', 'vh')}`)}${pop(3.6, `${Array.from({length:16}, (_, i) => at(80 + (i % 8) * 34, 240 + Math.floor(i / 8) * 30, i % 2 === Math.floor(i / 8) % 2 ? 11 : 14, i % 2 === Math.floor(i / 8) % 2 ? '#b9a3f0' : '#8fc45a')).join('')}`)}`, "Sodium gives its electron to chlorine. The ions have opposite charges and attract. Many of them stack into a crystal lattice: table salt.", 10),
sc('green', `${P.lab(200, 34, 'Covalent bond: sharing', 0, '#f2c94c', 'vl')}${mv(28, 0, .4, `${at(140, 150, 34, '#f4efe2', 'H', '#1b1b2f')}${e(178, 150)}`, 1.4)}${mv(-28, 0, .4, `${at(260, 150, 34, '#f4efe2', 'H', '#1b1b2f')}${e(222, 150)}`, 1.4)}
${pop(2.2, `<ellipse cx="200" cy="150" rx="70" ry="44" fill="none" stroke="#f2c94c" stroke-width="3" stroke-dasharray="6 4"/>`)}${P.tag(200, 250, 'nonmetals share an electron pair', 2.6, '#f4efe2')}`, "Two nonmetals, like two hydrogens, share a pair of electrons. Both atoms count the shared pair, so both are happy. That is a covalent bond.", 9),
sc('navy', `${P.lab(200, 34, 'Electronegativity: a tug of war', 0, '#f2c94c', 'vl')}${at(90, 150, 26, '#f4efe2', 'H', '#1b1b2f')}${at(310, 150, 36, '#8fc45a', 'Cl')}<line x1="116" y1="150" x2="274" y2="150" stroke="#fff" stroke-width="4"/>
<g style="--dx:55px;--dy:0px;animation:shift 2s .8s both">${e(196, 140)}${e(196, 160)}</g>${pop(2.6, `${T(90, 110, 'δ+', '#f2c94c', 'vl')}${T(310, 100, 'δ−', '#f2c94c', 'vl')}`)}${P.tag(200, 240, 'Cl pulls harder → polar covalent bond', 3, '#f4efe2')}`, "Electronegativity is how strongly an atom pulls shared electrons. Chlorine pulls harder than hydrogen, so the electrons sit closer to chlorine: a polar covalent bond.", 9),
sc('purple', `${P.lab(200, 30, 'Drawing H₂O step by step', 0, '#f2c94c', 'vl')}${P.tag(200, 70, '1. count: 1 + 1 + 6 = 8 valence e⁻', .4, '#f4efe2')}${O(200, 160)}${pop(1.4, `${H(130, 160)}${H(270, 160)}`)}${P.lab(200, 215, '2. O in the center', 1.4)}
${pop(2.4, `<line x1="141" y1="160" x2="185" y2="160" stroke="#f2c94c" stroke-width="4"/><line x1="215" y1="160" x2="259" y2="160" stroke="#f2c94c" stroke-width="4"/>`)}${P.lab(200, 240, '3. single bonds (4 e⁻)', 2.6)}
${pop(3.6, `${e(192, 135)}${e(208, 135)}${e(192, 185)}${e(208, 185)}`)}${P.tag(200, 275, '4. lone pairs on O → octet ✓', 4, '#8fc45a')}`, "Count the valence electrons, put the least electronegative atom other than hydrogen in the center, make single bonds, then add lone pairs until each atom has its octet.", 11),
sc('orange', `${P.lab(200, 34, 'Bond energy', 0, '#3b1a5c', 'vl')}${H(110, 120)}${H(140, 120)}${O(250, 120)}<g style="animation:fadeOut .3s 1s both"><line x1="121" y1="120" x2="129" y2="120" stroke="#fff" stroke-width="4"/></g>${mv(-30, 0, 1, H(110, 120), .6)}${pop(1, `${I.flame(125, 190, .5)}${T(125, 240, 'BREAK: energy IN', '#3b1a5c', 'vs')}`)}
${mv(140, 30, 2.4, H(110, 120), 1)}${P.boom(255, 160, 3.4)}${pop(3.4, `${T(290, 240, 'FORM: energy OUT', '#3b1a5c', 'vs')}`)}${P.tag(200, 280, 'ΔH ≈ bonds broken − bonds formed', 4, '#3b1a5c', '#fff')}`, "Breaking a bond takes energy in. Forming a bond releases energy. If more energy comes out than goes in, the reaction is exothermic.", 10)
]};

// ============ C6 ============
V.c6 = {title:'Molecular Shape', mod:'CHM 1045C · Module 6', scenes:[
title('Module 6', 'Molecular', 'Shape', "Electron groups push each other apart."),
sc('navy', `${P.lab(200, 34, 'VSEPR: groups spread out', 0, '#f2c94c', 'vl')}${[[2, 70], [3, 200], [4, 330]].map(([n, cx], k) => `${at(cx, 150, 13, '#e5533d')}${Array.from({length:n}, (_, i) => { const a = (-90 + i * 360 / n) * Math.PI / 180, r = 42; return `<g style="--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r * (n === 4 && i ? .75 : 1)}px;animation:shift 1.2s ${.5 + k * .8}s both"><circle cx="${cx}" cy="150" r="9" fill="#9fd3e6" opacity=".9"/></g>`; }).join('')}${P.lab(cx, 225, ['linear 180°', 'trigonal planar 120°', 'tetrahedral 109.5°'][k], 1.4 + k * .8, '#f2c94c')}`).join('')}`, "Electron groups around the central atom push each other as far apart as possible. Two groups make a line, three a flat triangle, and four a tetrahedron.", 10),
sc('purple', `${P.lab(200, 34, 'Lone pairs push harder', 0, '#f2c94c', 'vl')}${O(200, 140)}<g style="transform-origin:200px 140px;transform-box:view-box"><g style="animation:fadeIn .4s .2s both">${[-62, 62].map(a => `<g style="transform-origin:200px 140px;transform-box:view-box;animation:squeeze${a > 0 ? 'R' : 'L'} 1.6s 1.6s both"><line x1="200" y1="140" x2="${200 + Math.sin(a * Math.PI / 180) * 70}" y2="${140 + Math.cos(a * Math.PI / 180) * 70}" stroke="#fff" stroke-width="4"/>${H(200 + Math.sin(a * Math.PI / 180) * 70, 140 + Math.cos(a * Math.PI / 180) * 70)}</g>`).join('')}</g></g>
${pop(1, `${e(185, 105)}${e(193, 98)}${e(207, 98)}${e(215, 105)}`)}${P.lab(200, 75, 'lone pairs', 1.2, '#f2c94c')}${P.tag(200, 260, 'water: bent, 104.5° (not 109.5°)', 2.6, '#f4efe2')}`, "Water has 4 electron groups, but two are lone pairs. Lone pairs push harder than bonds, so they squeeze the H–O–H angle down to 104.5 degrees: a bent shape.", 10),
sc('teal', `${P.lab(200, 34, 'Do the pulls cancel?', 0, '#f2c94c', 'vl')}${O(60, 120)}${Cc(110, 120)}${O(160, 120)}${pop(1, `${arr(95, 95, 50, 95, '#f2c94c')}${arr(125, 95, 170, 95, '#f2c94c')}`)}${P.lab(110, 170, 'CO₂: cancel → nonpolar', 1.6)}
${water(300, 120, 1.3)}${pop(2.2, `${arr(270, 150, 292, 110, '#f2c94c')}${arr(330, 150, 308, 110, '#f2c94c')}${arr(300, 105, 300, 60, '#e5533d', 5)}`)}${P.lab(300, 190, 'H₂O: add up → polar', 2.8)}`, "Each polar bond pulls electrons. In straight CO₂ the two pulls point opposite ways and cancel. In bent water they add up, so water is polar.", 10),
sc('navy', `${P.lab(200, 34, 'Hybridization: mixing orbitals', 0, '#f2c94c', 'vl')}${pop(.3, `<circle cx="60" cy="130" r="18" fill="#9fd3e6"/>${T(60, 170, 's', '#fff', 'vl')}`)}${[0, 1, 2].map(i => pop(.6 + i * .3, `<g transform="translate(${120 + i * 40} 130)"><ellipse cy="-14" rx="9" ry="16" fill="#f0a493"/><ellipse cy="14" rx="9" ry="16" fill="#f0a493"/></g>${T(120 + i * 40, 170, 'p', '#fff', 'vl')}`)).join('')}
${pop(2, arr(240, 130, 270, 130))}${[0, 1, 2, 3].map(i => pop(2.6 + i * .2, `<g transform="translate(${300 + (i % 2) * 50} ${100 + Math.floor(i / 2) * 60})"><ellipse rx="12" ry="22" fill="#cdb8f5" transform="rotate(30)"/></g>`)).join('')}${P.tag(200, 260, '1 s + 3 p → 4 sp³ (tetrahedral)', 3.6, '#f4efe2')}`, "Atomic orbitals mix to make new hybrid orbitals. One s and three p orbitals mix into four sp³ orbitals that point to the corners of a tetrahedron, like in methane.", 10),
sc('purple', `${P.lab(200, 34, 'Sigma and pi bonds', 0, '#f2c94c', 'vl')}${mv(25, 0, .4, `<ellipse cx="120" cy="120" rx="30" ry="14" fill="#9fd3e6"/>`, 1)}${mv(-25, 0, .4, `<ellipse cx="280" cy="120" rx="30" ry="14" fill="#9fd3e6"/>`, 1)}${P.lab(200, 160, 'σ: head-on overlap (between)', 1.4)}
${[0, 1].map(k => `<g style="--dx:${k ? -40 : 40}px;--dy:0px;animation:shift 1s 2.2s both"><g transform="translate(${k ? 260 : 140} 225)"><ellipse cy="-18" rx="11" ry="18" fill="#f0a493"/><ellipse cy="18" rx="11" ry="18" fill="#f0a493"/></g></g>`).join('')}${P.lab(200, 290, 'π: side-by-side (above and below)', 3)}`, "A sigma bond forms when orbitals overlap head-on, between the nuclei. A pi bond forms when p orbitals overlap side by side, above and below. A double bond is one sigma plus one pi.", 10)
]};

// ============ C7 ============
V.c7 = {title:'Mass Relationships', mod:'CHM 1045C · Module 7', scenes:[
title('Module 7', 'Mass', 'Relationships', "Weighing atoms and finding formulas."),
sc('navy', `${P.lab(200, 34, '100 copper atoms in nature', 0, '#f2c94c', 'vl')}${Array.from({length:100}, (_, i) => pop(.2 + i * .02, `<circle cx="${40 + (i % 20) * 16}" cy="${70 + Math.floor(i / 20) * 18}" r="6" fill="${i < 69 ? '#f0a493' : '#9fd3e6'}"/>`)).join('')}
${P.tag(110, 190, '69 × ⁶³Cu', 2.4, '#f0a493')}${P.tag(290, 190, '31 × ⁶⁵Cu', 2.4, '#9fd3e6')}${P.tag(200, 250, 'weighted average = 63.55 (closer to 63)', 3.4, '#f4efe2')}`, "In nature, 69% of copper atoms are copper-63 and 31% are copper-65. The weighted average is 63.55, closer to 63 because there are more of them.", 10),
sc('teal', `${P.lab(200, 34, 'Empirical formula from %', 0, '#f2c94c', 'vl')}${P.tag(200, 75, 'assume 100 g: 40.0 g C · 6.7 g H · 53.3 g O', .3, '#f4efe2')}
${P.tag(200, 125, '÷ molar mass → 3.33 · 6.65 · 3.33 mol', 1.4, '#9fd3e6')}${P.tag(200, 175, '÷ smallest (3.33) → 1 : 2 : 1', 2.6, '#cdb8f5')}${P.tag(200, 230, 'CH₂O', 3.8, '#f2c94c')}${P.lab(200, 275, '× 6 if molar mass is 180 → C₆H₁₂O₆', 4.6)}`, "Assume 100 grams so the percents become grams. Divide by molar masses to get moles, then divide by the smallest. Here the ratio is 1 to 2 to 1: CH₂O. If the molar mass is 180, multiply by 6.", 12),
sc('orange', `${P.lab(200, 34, 'Combustion analysis', 0, '#3b1a5c', 'vl')}${I.flame(80, 170, 1.4)}${pop(.2, `<rect x="55" y="200" width="50" height="14" rx="4" fill="#3b1a5c"/>`)}${P.lab(80, 245, 'burn the sample', .3, '#3b1a5c')}
${[0, 1, 2].map(i => P.walk([[80, 130], [200, 95]], .8 + i * .5, 1, `<g>${Cc(80, 130)}</g>`)).join('')}${pop(.6, I.beaker(250, 100, .9, '#9fd3e6'))}${P.lab(250, 150, 'all C → CO₂', 1.4, '#3b1a5c')}
${[0, 1, 2].map(i => P.walk([[80, 150], [200, 205]], 1.2 + i * .5, 1, H(80, 150))).join('')}${pop(.6, I.beaker(250, 210, .9, '#4fb3d9'))}${P.lab(250, 262, 'all H → H₂O', 1.8, '#3b1a5c')}${P.tag(290, 285, 'O = total − C − H', 3.6, '#3b1a5c', '#fff')}`, "In combustion analysis, the compound is burned. All its carbon ends up in CO₂ and all its hydrogen in water. Oxygen is found by subtracting carbon and hydrogen from the total.", 11)
]};
})();
