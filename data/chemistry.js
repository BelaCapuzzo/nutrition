// Chemistry: CHM 1025C (Introductory Chemistry, taught from zero) + CHM 1045C (General Chemistry I, Modules 1–7).
window.SUBJECTS = window.SUBJECTS || {};
window.SUBJECTS.chemistry = {
name:'Chemistry', code:'CHM 1025C · CHM 1045C', c:'#8cc3ee', calc:'chem',
units:[
// ---------------- CHM 1025C: from zero ----------------
{id:'z1', name:'Start here: matter and measuring', mod:'CHM 1025C · Part 1', art:'thermo', c:'#8cc3ee',
learn:[
{h:'What is chemistry?', t:"Chemistry is the study of matter and how it changes.\nMatter = anything that has mass and takes up space: air, water, you.\nA substance has a fixed makeup: water is always H₂O.\nA mixture is 2 or more substances mixed together that you can separate by physical means (filter, boil, magnet)."},
{h:'Elements and compounds', t:"An element is the simplest substance. It cannot be broken into anything simpler by chemical means. Example: gold (Au), oxygen (O).\nA compound is 2 or more elements joined in a fixed ratio. Example: water H₂O, salt NaCl.\nCompounds can only be separated by chemical means (a reaction)."},
{h:'Homogeneous vs heterogeneous', t:"Homogeneous mixture: looks the same everywhere. Example: salt water, air.\nHeterogeneous mixture: you can see the different parts. Example: salad, sand in water."},
{t:'mc', q:'Salad is a:', o:['Heterogeneous mixture', 'Homogeneous mixture', 'A pure compound (one substance)'], a:0, e:'You can see the different parts, so it is heterogeneous.'},
{h:'Physical vs chemical change', t:"Physical change: the substance stays the same. Melting ice, cutting paper, dissolving sugar.\nChemical change: a NEW substance forms. Burning wood, rusting iron, baking a cake.\nSigns of a chemical change: gas bubbles, color change, heat or light, a solid forming."},
{t:'fill', q:'Iron rusting is a ___ change.', o:['chemical', 'physical'], a:0, e:'Rust (iron oxide) is a new substance.'},
{h:'Extensive vs intensive properties', t:"Extensive properties depend on HOW MUCH you have: mass, length, volume.\nIntensive properties do NOT depend on the amount: density, temperature, color, boiling point.\nA drop of water and a whole lake boil at the same temperature."},
{h:'SI units and prefixes', t:"Mass: kilogram (kg). Length: meter (m). Time: second (s). Temperature: kelvin (K). Amount: mole (mol).\nPrefixes:\nkilo (k) = 1,000 = 10³\ncenti (c) = 0.01 = 10⁻²\nmilli (m) = 0.001 = 10⁻³\nmicro (μ) = 10⁻⁶\nnano (n) = 10⁻⁹\nVolume: 1 mL = 1 cm³. 1 L = 1,000 mL."},
{h:'Scientific notation', t:"A way to write very big or very small numbers: N × 10ⁿ, with N between 1 and 10.\n6,022,000 = 6.022 × 10⁶ (move the decimal 6 places to the left → positive exponent).\n0.00045 = 4.5 × 10⁻⁴ (move 4 places to the right → negative exponent).\nMultiply: multiply the numbers, ADD the exponents. Divide: divide the numbers, SUBTRACT the exponents."},
{t:'mc', q:'0.0032 in scientific notation is:', o:['3.2 × 10⁻³', '3.2 × 10³', '3.2 × 10⁻²'], a:0, e:'Move the decimal 3 places to the right: negative exponent, −3.'},
{h:'Significant figures', t:"Sig figs show how exact a measurement is.\n1) Nonzero digits always count: 456 → 3.\n2) Zeros BETWEEN nonzero digits count: 1005 → 4.\n3) Zeros at the START never count: 0.0025 → 2.\n4) Zeros at the END count only if there is a decimal point: 2.50 → 3, but 250 → 2.\nExact numbers (counted things, definitions like 1 m = 100 cm) have unlimited sig figs."},
{h:'Sig figs in math', t:"Add or subtract: keep the smallest number of DECIMAL PLACES.\n12.11 + 3.1 = 15.21 → 15.2\nMultiply or divide: keep the smallest number of SIG FIGS.\n2.5 × 3.42 = 8.55 → 8.6 (2 sig figs)"},
{t:'mc', q:'How many significant figures in 0.04050?', o:['4', '5', '6'], a:0, e:'Leading zeros do not count. 4, 0 (between), 5, and the final 0 (decimal point) count: 4.'},
{h:'Dimensional analysis', t:"Use conversion factors so the units cancel.\nExample: 5.0 km to meters:\n5.0 km × (1,000 m / 1 km) = 5.0 × 10³ m\nWrite the unit you want on TOP and the unit you have on the BOTTOM."},
{h:'Density and temperature', t:"Density d = mass ÷ volume (g/mL or g/cm³). Gold: 19.3 g/cm³.\nObjects less dense than water (1.0 g/mL) float.\nKelvin: K = °C + 273.15\nFahrenheit: °F = (9/5 × °C) + 32\nAccuracy = how close to the TRUE value. Precision = how close the measurements are to EACH OTHER."},
{t:'mc', q:'25 °C in kelvin is:', o:['298 K', '248 K', '77 K'], a:0, e:'K = °C + 273.15 = 298.15 ≈ 298 K.'}
],
cards:[["Matter","Anything with mass that takes up space."],["Element","Simplest substance; cannot be broken down by chemical means."],["Compound","2+ elements joined in a fixed ratio. Separated only by chemical means."],["Homogeneous mixture","Same everywhere (salt water, air)."],["Heterogeneous mixture","Parts can be seen (salad, sand + water)."],["Physical change","No new substance (melting, cutting)."],["Chemical change","New substance forms (burning, rusting)."],["Extensive property","Depends on amount: mass, volume, length."],["Intensive property","Does not depend on amount: density, temperature, color."],["Accuracy vs precision","Accuracy = close to true value. Precision = close to each other."],["Density","d = m / V (g/mL or g/cm³)."],["K and °F","K = °C + 273.15. °F = 9/5 × °C + 32."],["Sig figs: add/subtract","Fewest decimal places."],["Sig figs: multiply/divide","Fewest significant figures."]],
games:[
{type:'sort', title:'Physical or chemical?', q:'Physical or chemical change?', groups:['Physical','Chemical'], items:[['Ice melting',0],['Cutting paper',0],['Sugar dissolving',0],['Boiling water',0],['Wood burning',1],['Iron rusting',1],['Baking a cake',1],['Milk going sour',1]]},
{type:'match', title:'Prefixes', pairs:[['kilo (k)','10³'],['centi (c)','10⁻²'],['milli (m)','10⁻³'],['micro (μ)','10⁻⁶'],['nano (n)','10⁻⁹']]}
]},
{id:'z2', name:'Start here: counting atoms and the mole', mod:'CHM 1025C · Part 2', art:'atom', c:'#8cc3ee',
learn:[
{h:'Reading a formula', t:"The small number after a symbol tells how many atoms.\nH₂O = 2 H + 1 O = 3 atoms.\nC₆H₁₂O₆ = 6 C + 12 H + 6 O = 24 atoms.\nParentheses: the number outside multiplies everything inside.\nCa(OH)₂ = 1 Ca + 2 O + 2 H."},
{t:'mc', q:'How many oxygen atoms are in Al₂(SO₄)₃?', o:['12', '4', '7', '36'], a:0, e:'(SO₄)₃ → 4 × 3 = 12 oxygen atoms.'},
{h:'Why do we need the mole?', t:"Atoms are TINY. We cannot count them one by one.\nSo chemists count them in groups, like a \"dozen\" = 12.\nThe chemist's group is the MOLE.\n1 mole = 6.022 × 10²³ things. This is Avogadro's number (N_A)."},
{h:'Molar mass', t:"Molar mass = the mass of 1 mole, in grams per mole (g/mol).\nFor an element, it is the number on the periodic table: C = 12.01 g/mol, O = 16.00 g/mol, H = 1.008 g/mol.\nFor a compound, ADD the atoms:\nH₂O = 2(1.008) + 16.00 = 18.02 g/mol\nCO₂ = 12.01 + 2(16.00) = 44.01 g/mol"},
{t:'mc', q:'What is the molar mass of NaCl? (Na 22.99, Cl 35.45)', o:['58.44 g/mol', '12.46 g/mol', '81.89 g/mol'], a:0, e:'22.99 + 35.45 = 58.44 g/mol.'},
{h:'The mole map', t:"grams ⇄ moles ⇄ particles\ngrams → moles: divide by molar mass (n = m / M)\nmoles → grams: multiply by molar mass (m = n × M)\nmoles → particles: multiply by 6.022 × 10²³\nparticles → moles: divide by 6.022 × 10²³\nYou ALWAYS go through moles in the middle."},
{h:'Example: grams to moles', t:"How many moles in 36.04 g of water?\nn = m / M = 36.04 g ÷ 18.02 g/mol = 2.000 mol\nThe grams cancel and you are left with mol."},
{t:'mc', q:'How many moles are in 88.02 g of CO₂ (44.01 g/mol)?', o:['2.000 mol', '0.500 mol', '3874 mol'], a:0, e:'88.02 ÷ 44.01 = 2.000 mol.'},
{h:'Example: moles to atoms', t:"How many atoms in 0.500 mol of iron?\n0.500 × 6.022 × 10²³ = 3.01 × 10²³ atoms.\nCheck: half a mole should be about half of Avogadro's number. ✓"},
{h:'Atoms inside molecules', t:"1 mol of H₂O has 2 mol of H atoms and 1 mol of O atoms.\nSo: grams of compound → moles of compound → (use the subscript) → moles of the atom → atoms."},
{t:'fill', q:'To go from grams to moles, you ___ by the molar mass.', o:['divide', 'multiply'], a:0, e:'n = m ÷ M.'}
],
cards:[["Subscript","Small number after a symbol: how many atoms of it."],["Mole (mol)","6.022 × 10²³ particles."],["Avogadro's number","6.022 × 10²³ (N_A)."],["Molar mass","Mass of 1 mol, in g/mol. Add the atoms."],["Molar mass of H₂O","18.02 g/mol"],["Molar mass of CO₂","44.01 g/mol"],["grams → moles","Divide by molar mass."],["moles → grams","Multiply by molar mass."],["moles → particles","Multiply by 6.022 × 10²³."],["particles → moles","Divide by 6.022 × 10²³."]],
games:[
{type:'order', title:'Grams to atoms', q:'Put the steps in order: grams of water → atoms of H.', steps:['Start with grams of H₂O','Divide by 18.02 g/mol','Get moles of H₂O','Multiply by 2 (2 H per H₂O)','Get moles of H','Multiply by 6.022 × 10²³']},
{type:'match', title:'Count the atoms', pairs:[['H₂O','3 atoms'],['NH₃','4 atoms'],['C₂H₆','8 atoms'],['Ca(OH)₂','5 atoms'],['C₆H₁₂O₆','24 atoms']]}
]},
{id:'z3', name:'Start here: balancing equations', mod:'CHM 1025C · Part 3', art:'match', c:'#8cc3ee',
learn:[
{h:'What is a chemical equation?', t:"It shows a reaction with symbols.\nReactants (what you start with) → Products (what you make)\n2H₂ + O₂ → 2H₂O\nThe big numbers in front are COEFFICIENTS. They tell how many molecules (or moles)."},
{h:'Why balance?', t:"Matter cannot be created or destroyed (law of conservation of mass).\nSo every atom on the left must also be on the right.\n2H₂ + O₂ → 2H₂O: left has 4 H and 2 O; right has 4 H and 2 O. ✓"},
{h:'The golden rule', t:"Change ONLY the coefficients (big numbers in front).\nNEVER change the subscripts (small numbers). Changing H₂O to H₂O₂ makes a different substance (hydrogen peroxide)!"},
{t:'mc', q:'To balance an equation, you can change:', o:['Only the coefficients', 'Only the subscripts', 'Both, whenever it is needed'], a:0, e:'Changing subscripts changes the substance.'},
{h:'Step-by-step method', t:"1) Write the correct formulas.\n2) Count the atoms of each element on both sides.\n3) Balance elements that appear in only ONE reactant and ONE product first.\n4) Leave H and O (or any element that is in many places) for last.\n5) Check every element again.\n6) Use the smallest whole numbers."},
{h:'Example: aluminum + oxygen', t:"Al + O₂ → Al₂O₃\nO: 2 on the left, 3 on the right. Least common multiple = 6 → 3O₂ and 2Al₂O₃.\nNow Al: 4 on the right → 4Al.\n4Al + 3O₂ → 2Al₂O₃ ✓ (4 Al, 6 O on each side)"},
{h:'Example: burning ethane', t:"C₂H₆ + O₂ → CO₂ + H₂O\nC: 2 → put 2CO₂.\nH: 6 → put 3H₂O.\nO: right side has 4 + 3 = 7 → O₂ needs 7/2.\nNo fractions allowed → multiply everything by 2:\n2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O ✓"},
{t:'mc', q:'Balance: __ H₂ + __ N₂ → __ NH₃', o:['3, 1, 2', '1, 1, 2', '2, 1, 3'], a:0, e:'3H₂ + N₂ → 2NH₃: 6 H and 2 N on each side.'},
{h:'Reading an equation 3 ways', t:"2H₂ + O₂ → 2H₂O means:\n2 molecules + 1 molecule → 2 molecules\n2 mol + 1 mol → 2 mol\n4.04 g + 32.00 g → 36.04 g (mass is conserved)\nIt does NOT mean 2 g + 1 g!"}
],
cards:[["Reactants","Substances at the start (left side)."],["Products","Substances made (right side)."],["Coefficient","Big number in front; can be changed to balance."],["Subscript","Small number in the formula; NEVER change it to balance."],["Conservation of mass","Atoms are not created or destroyed in a reaction."],["Balance O last","Oxygen often appears in many places."],["(s), (l), (g), (aq)","Solid, liquid, gas, dissolved in water."]],
games:[
{type:'match', title:'Balanced equations', pairs:[['__H₂ + O₂ → 2H₂O','2 H₂'],['__Al + 3O₂ → 2Al₂O₃','4 Al'],['N₂ + __H₂ → 2NH₃','3 H₂'],['CH₄ + __O₂ → CO₂ + 2H₂O','2 O₂'],['2Na + Cl₂ → __NaCl','2 NaCl']]},
{type:'order', title:'How to balance', q:'Put the balancing steps in order.', steps:['Write correct formulas','Count atoms on each side','Balance elements in only one compound per side','Balance H and O last','Check every element','Reduce to smallest whole numbers']}
]},
{id:'z4', name:'Start here: stoichiometry step by step', mod:'CHM 1025C · Part 4', art:'calc', c:'#8cc3ee',
learn:[
{h:'What is stoichiometry?', t:"Stoichiometry = using a balanced equation to find HOW MUCH you need or will make.\nIt is like a recipe: 2 eggs + 1 cup of flour → 1 cake.\nIf you have 6 eggs, you can make 3 cakes."},
{h:'The mole ratio', t:"The coefficients give the ratio in MOLES.\n2H₂ + O₂ → 2H₂O\n2 mol H₂ : 1 mol O₂ : 2 mol H₂O\nSo 4 mol H₂ makes 4 mol H₂O and needs 2 mol O₂."},
{t:'mc', q:'N₂ + 3H₂ → 2NH₃. How many mol NH₃ from 6 mol H₂?', o:['4 mol', '2 mol', '18 mol'], a:0, e:'6 mol H₂ × (2 mol NH₃ / 3 mol H₂) = 4 mol NH₃.'},
{h:'The 4 steps', t:"1) Balance the equation.\n2) Convert what you KNOW into MOLES (grams ÷ molar mass).\n3) Use the MOLE RATIO to get moles of what you WANT.\n4) Convert those moles into the unit asked (× molar mass for grams).\nShort version: grams A → moles A → moles B → grams B."},
{h:'Worked example', t:"2Li + 2H₂O → 2LiOH + H₂\nHow many grams of Li are needed to make 9.89 g of H₂?\n1) Balanced ✓\n2) 9.89 g H₂ ÷ 2.016 g/mol = 4.91 mol H₂\n3) 4.91 mol H₂ × (2 mol Li / 1 mol H₂) = 9.81 mol Li\n4) 9.81 mol × 6.941 g/mol = 68.1 g Li"},
{t:'fill', q:'In stoichiometry, you always go through ___ in the middle.', o:['moles', 'grams'], a:0, e:'The coefficients only work in moles.'},
{h:'Glucose example', t:"C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O\nHow many grams of CO₂ from 856 g of glucose?\n856 g ÷ 180.2 g/mol = 4.750 mol glucose\n4.750 × (6 mol CO₂ / 1 mol glucose) = 28.50 mol CO₂\n28.50 × 44.01 g/mol = 1.25 × 10³ g CO₂\nMore grams of CO₂ than glucose? Yes, because of the 1:6 ratio."},
{h:'Sanity check', t:"After you finish, ask: does the answer make sense?\nA bigger ratio should give more product.\nUnits should cancel to what was asked."},
{t:'mc', q:'2Mg + O₂ → 2MgO. How many mol of O₂ react with 4 mol Mg?', o:['2 mol', '4 mol', '8 mol'], a:0, e:'Ratio Mg : O₂ = 2 : 1.'}
],
cards:[["Stoichiometry","Using a balanced equation to calculate amounts."],["Mole ratio","Ratio of coefficients (in moles) from the balanced equation."],["Step 1","Balance the equation."],["Step 2","Convert known amount to moles."],["Step 3","Use the mole ratio."],["Step 4","Convert to the unit asked."],["Path","g A → mol A → mol B → g B"]],
games:[
{type:'order', title:'Stoichiometry steps', q:'Put the 4 steps in order.', steps:['Balance the equation','Convert grams of A to moles of A','Use the mole ratio (B / A)','Convert moles of B to grams of B']},
{type:'match', title:'Mole ratios', pairs:[['2H₂ + O₂ → 2H₂O: H₂ to O₂','2 : 1'],['N₂ + 3H₂ → 2NH₃: H₂ to NH₃','3 : 2'],['C₆H₁₂O₆ → 6CO₂: glucose to CO₂','1 : 6'],['4Al + 3O₂ → 2Al₂O₃: Al to Al₂O₃','4 : 2 (2 : 1)']]}
]},
{id:'z5', name:'Start here: limiting reactant and yield', mod:'CHM 1025C · Part 5', art:'flask', c:'#8cc3ee',
learn:[
{h:'The sandwich idea', t:"1 sandwich = 2 slices of bread + 1 slice of cheese.\nYou have 10 bread and 3 cheese.\nBread could make 5 sandwiches; cheese only 3.\nYou make 3. Cheese is the LIMITING reactant. Bread is in EXCESS (4 slices left)."},
{h:'Limiting reactant', t:"The limiting reactant is used up FIRST. It decides how much product you can make.\nThe other reactant is the excess reactant: some is left over."},
{h:'How to find it', t:"For EACH reactant, calculate how much product it could make.\nThe one that makes LESS product is the limiting reactant.\nThat smaller amount is the theoretical yield."},
{t:'mc', q:'Reactant A could make 2.5 mol of product; reactant B could make 4.0 mol. The limiting reactant is:', o:['A', 'B', 'Both'], a:0, e:'A makes less product, so it runs out first.'},
{h:'Worked example (urea)', t:"2NH₃ + CO₂ → (NH₂)₂CO + H₂O\n637.2 g NH₃ ÷ 17.03 = 37.42 mol → ÷ 2 = 18.71 mol urea\n1142 g CO₂ ÷ 44.01 = 25.95 mol → × 1 = 25.95 mol urea\nNH₃ makes less → NH₃ is limiting.\nUrea made: 18.71 × 60.06 = 1124 g"},
{h:'Leftover excess', t:"How much CO₂ reacted? 18.71 mol × 44.01 = 823.4 g\nLeft over: 1142 − 823.4 = 319 g CO₂"},
{h:'Percent yield', t:"Theoretical yield: the most you could make (from the limiting reactant).\nActual yield: what you really got in the lab.\n% yield = actual ÷ theoretical × 100%\nIt is usually less than 100% (spills, side reactions, incomplete reactions)."},
{t:'mc', q:'Theoretical yield 50.0 g, actual 42.0 g. Percent yield?', o:['84.0%', '119%', '8.00%'], a:0, e:'42.0 ÷ 50.0 × 100 = 84.0%.'},
{h:'Atom economy', t:"Atom economy = mass of the desired product ÷ total mass of all reactants × 100%.\nIt shows how much of the reactants ends up in the product you want.\nGreen chemistry tries to get close to 100%."}
],
cards:[["Limiting reactant","Used up first; decides the amount of product."],["Excess reactant","Some is left over."],["Find the limiting reactant","Calculate product from each reactant; the smaller amount wins."],["Theoretical yield","Most product possible (from limiting reactant)."],["Actual yield","Amount really obtained."],["Percent yield","actual ÷ theoretical × 100%."],["Atom economy","desired product mass ÷ all reactant mass × 100%."]],
games:[
{type:'order', title:'Find the limiting reactant', q:'Put the steps in order.', steps:['Balance the equation','Convert each reactant to moles','Find the product each reactant can make','The smaller amount = limiting reactant','That amount is the theoretical yield','Divide actual by theoretical for % yield']},
{type:'sort', title:'Limiting or excess?', q:'2H₂ + O₂ → 2H₂O. Which one runs out first?', groups:['H₂ is limiting','O₂ is limiting'], items:[['4 mol H₂ + 3 mol O₂',0],['2 mol H₂ + 5 mol O₂',0],['6 mol H₂ + 1 mol O₂',1],['10 mol H₂ + 2 mol O₂',1],['3 mol H₂ + 2 mol O₂',0],['8 mol H₂ + 3 mol O₂',1]]}
]},
// ---------------- CHM 1045C ----------------
{id:'c1', name:'Chemistry: the study of change', mod:'CHM 1045C · Module 2', art:'thermo', c:'#6aa9e8',
learn:[
{h:'The scientific method', t:"Observation → hypothesis (a testable explanation) → experiments → law or theory.\nA LAW describes what happens (often with math).\nA THEORY explains WHY it happens and is supported by lots of evidence."},
{h:'Classifying matter', t:"Matter → pure substance or mixture.\nPure substance → element or compound.\nMixture → homogeneous (solution) or heterogeneous.\nThere are 118 known elements: 82 natural, 36 made in labs."},
{h:'States of matter', t:"Solid: fixed shape and volume. Particles close and ordered.\nLiquid: fixed volume, takes the shape of the container.\nGas: no fixed shape or volume; particles far apart."},
{h:'Mass vs weight', t:"Mass = amount of matter (kg). The same everywhere.\nWeight = the force of gravity on that mass. Less on the Moon.\n1 kg = 1,000 g."},
{h:'Accuracy vs precision', t:"Accurate: close to the TRUE value.\nPrecise: measurements close to EACH OTHER.\nYou can be precise but not accurate (all darts together, far from the center)."},
{t:'mc', q:'Three masses: 2.00, 2.01, 1.99 g. The true mass is 3.00 g. The results are:', o:['Precise but not accurate', 'Accurate but not precise', 'Accurate and precise'], a:0, e:'They agree with each other but are far from 3.00 g.'},
{h:'Density', t:"d = m / V\nExample: gold has d = 19.3 g/cm³. What is the mass of 10.0 cm³?\nm = d × V = 19.3 × 10.0 = 193 g\nDensity is intensive: it does not depend on the amount."},
{h:'Temperature scales', t:"K = °C + 273.15\n°F = (9/5 × °C) + 32\n°C = (°F − 32) × 5/9\nWater freezes at 0 °C = 32 °F = 273.15 K. Water boils at 100 °C = 212 °F."},
{t:'mc', q:'98.6 °F in °C is:', o:['37.0 °C', '66.6 °C', '54.8 °C'], a:0, e:'(98.6 − 32) × 5/9 = 37.0 °C.'},
{h:'Dimensional analysis with 2 steps', t:"Convert 0.0833 lb to mg (1 lb = 453.6 g):\n0.0833 lb × (453.6 g / 1 lb) × (1,000 mg / 1 g) = 3.78 × 10⁴ mg\nCubic units: 1 m³ = (100 cm)³ = 10⁶ cm³. Cube the factor too!"},
{h:'Why units matter', t:"In 1999, NASA lost the Mars Climate Orbiter because one team used English units (pounds) and the other used metric (newtons).\nAlways write your units!"}
],
cards:[["Law","Describes what happens, often with math."],["Theory","Explains why; strongly supported by evidence."],["Hypothesis","Testable explanation."],["118 elements","82 natural, 36 made by people."],["Mass vs weight","Mass = matter (kg). Weight = gravity's pull."],["1 mL","= 1 cm³"],["1 L","= 1,000 mL = 1,000 cm³ = 1 dm³"],["Gold density","19.3 g/cm³"],["Water: freezing","0 °C = 32 °F = 273.15 K"],["Water: boiling","100 °C = 212 °F = 373.15 K"]],
games:[
{type:'sort', title:'Extensive or intensive?', q:'Does it depend on the amount?', groups:['Extensive','Intensive'], items:[['Mass',0],['Volume',0],['Length',0],['Density',1],['Temperature',1],['Color',1],['Boiling point',1]]},
{type:'sort', title:'Classify matter', q:'What kind of matter is it?', groups:['Element','Compound','Mixture'], items:[['Gold (Au)',0],['Oxygen gas (O₂)',0],['Water (H₂O)',1],['Table salt (NaCl)',1],['Carbon dioxide',1],['Air',2],['Salt water',2],['Salad',2]]}
]},
{id:'c2', name:'Atoms, molecules and ions', mod:'CHM 1045C · Module 1', art:'atom', c:'#6aa9e8',
learn:[
{h:"Dalton's atomic theory", t:"1) Elements are made of tiny particles called atoms.\n2) All atoms of one element are identical; atoms of different elements are different.\n3) Compounds have atoms in a fixed whole-number ratio.\n4) A reaction only rearranges atoms; it never creates or destroys them (conservation of mass).\nHe also stated the law of multiple proportions."},
{h:'Discovering the parts', t:"Thomson (cathode ray tube): found the ELECTRON (negative). \"Plum pudding\" model.\nMillikan (oil drop): measured the electron's charge: −1.60 × 10⁻¹⁹ C.\nRutherford (gold foil): most alpha particles went straight through, a few bounced back → the atom is mostly empty space with a tiny, dense, positive NUCLEUS.\nChadwick: found the NEUTRON."},
{t:'mc', q:'The gold foil experiment showed that:', o:['The atom has a small, dense nucleus', 'Electrons have a negative charge', 'Atoms are solid balls with no empty space'], a:0, e:'A few alpha particles bounced back from the tiny nucleus.'},
{h:'Radioactivity', t:"Alpha (α): positive, helium nuclei, heavy.\nBeta (β): negative, electrons.\nGamma (γ): no charge, high-energy light."},
{h:'Atomic number and mass number', t:"Atomic number (Z) = protons. It is written at the BOTTOM left.\nMass number (A) = protons + neutrons. It is written at the TOP left.\nNeutrons = A − Z.\nIsotopes: same Z, different A. Example: ¹²C and ¹⁴C.\nIn a neutral atom, electrons = protons."},
{t:'mc', q:'How many neutrons are in ²³Na (Z = 11)?', o:['12', '11', '23'], a:0, e:'23 − 11 = 12.'},
{h:'The periodic table', t:"Rows = periods. Columns = groups.\nMetals (left), nonmetals (right), metalloids (on the staircase).\nGroup 1A: alkali metals. 2A: alkaline earth metals. 7A: halogens. 8A: noble gases. Middle: transition metals.\nDiatomic elements: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂."},
{h:'Ions', t:"Cation: LOST electrons → positive. Metals form cations (Na⁺, Mg²⁺).\nAnion: GAINED electrons → negative. Nonmetals form anions (Cl⁻, O²⁻).\nElectrons in an ion = protons − charge. Mg²⁺: 12 − 2 = 10 electrons."},
{t:'mc', q:'How many electrons does S²⁻ have? (Z = 16)', o:['18', '14', '16'], a:0, e:'It gained 2 electrons: 16 + 2 = 18.'},
{h:'Formulas', t:"Molecular formula: the real number of each atom (glucose C₆H₁₂O₆).\nEmpirical formula: the simplest whole-number ratio (glucose CH₂O).\nIonic compounds: the charges must add to zero. Mg²⁺ + N³⁻ → Mg₃N₂ (3 × +2 = +6; 2 × −3 = −6)."},
{h:'Naming ionic compounds', t:"Name the cation, then the anion with -ide: NaCl = sodium chloride.\nTransition metals need a Roman numeral for the charge: FeCl₃ = iron(III) chloride, Cu(NO₃)₂ = copper(II) nitrate.\nPolyatomic ions keep their names: NH₄⁺ ammonium, NO₃⁻ nitrate, SO₄²⁻ sulfate, PO₄³⁻ phosphate, OH⁻ hydroxide."},
{h:'Naming molecular compounds', t:"Two nonmetals → use Greek prefixes: mono-, di-, tri-, tetra-, penta-, hexa-, hepta-, octa-, nona-, deca-.\nCO = carbon monoxide. N₂O₄ = dinitrogen tetroxide. SiCl₄ = silicon tetrachloride. P₄O₁₀ = tetraphosphorus decoxide.\nDo not use \"mono-\" for the first element."},
{h:'Acids and oxyanions', t:"HCl(aq) = hydrochloric acid (hydro-…-ic).\nOxyanions of chlorine: ClO₄⁻ perchlorate, ClO₃⁻ chlorate, ClO₂⁻ chlorite, ClO⁻ hypochlorite.\n-ate → -ic acid: HClO₃ chloric acid. -ite → -ous acid: HClO₂ chlorous acid.\nHydrates have water attached: BaCl₂·2H₂O = barium chloride dihydrate."},
{t:'mc', q:'The name of FeCl₂ is:', o:['Iron(II) chloride', 'Iron dichloride', 'Iron(III) chloride'], a:0, e:'Cl⁻ × 2 = −2, so iron is +2: iron(II).'}
],
cards:[["Thomson","Discovered the electron (cathode rays)."],["Millikan","Electron charge −1.60 × 10⁻¹⁹ C (oil drop)."],["Rutherford","Gold foil: small, dense, positive nucleus."],["Chadwick","Discovered the neutron."],["Atomic number (Z)","Number of protons (bottom)."],["Mass number (A)","Protons + neutrons (top)."],["Isotopes","Same protons, different neutrons."],["Cation","Positive ion; lost electrons."],["Anion","Negative ion; gained electrons."],["Halogens","Group 7A (F, Cl, Br, I)."],["Noble gases","Group 8A; stable, unreactive."],["Empirical formula","Simplest whole-number ratio."],["-ate vs -ite","-ate has one more O than -ite."],["Hydrate","Compound with water attached (·2H₂O)."]],
games:[
{type:'match', title:'Name the ion', pairs:[['NH₄⁺','ammonium'],['NO₃⁻','nitrate'],['SO₄²⁻','sulfate'],['PO₄³⁻','phosphate'],['OH⁻','hydroxide'],['CO₃²⁻','carbonate']]},
{type:'match', title:'Greek prefixes', pairs:[['1','mono-'],['2','di-'],['3','tri-'],['4','tetra-'],['5','penta-'],['6','hexa-']]}
]},
{id:'c3', name:'Quantum theory and electrons', mod:'CHM 1045C · Module 3', art:'bolt', c:'#6aa9e8',
learn:[
{h:'Light is a wave', t:"Wavelength (λ): distance between two peaks.\nFrequency (ν): how many waves pass per second (Hz = s⁻¹).\nc = λν, where c = 3.00 × 10⁸ m/s (speed of light).\nLong wavelength = low frequency. Short wavelength = high frequency."},
{h:'The electromagnetic spectrum', t:"From short to long wavelength:\ngamma rays → X-rays → ultraviolet → VISIBLE (400–700 nm) → infrared → microwaves → radio waves.\nIn visible light, violet is short (high energy) and red is long (low energy)."},
{h:'Light is also a particle', t:"Planck: energy comes in small packets (quanta). E = hν, h = 6.63 × 10⁻³⁴ J·s.\nEinstein (photoelectric effect): light is made of particles called PHOTONS.\nCombine: E = hc / λ.\nHigher frequency = more energy. X-rays have more energy than infrared."},
{t:'mc', q:'Which has the MOST energy per photon?', o:['Ultraviolet light', 'Red light', 'Very long radio waves'], a:0, e:'Shorter wavelength, higher frequency, more energy.'},
{h:'Bohr model of hydrogen', t:"The electron can only have certain energy levels (n = 1, 2, 3…).\nWhen it falls to a lower level, it releases light (a line spectrum).\nEₙ = −R_H (1/n²), with R_H = 2.18 × 10⁻¹⁸ J.\nFalling to n = 1: Lyman series (UV). To n = 2: Balmer series (visible). To n = 3: Paschen (infrared)."},
{h:'Electrons are waves too', t:"de Broglie: λ = h / (m·u). Big objects (a tennis ball) have tiny, undetectable wavelengths.\nHeisenberg uncertainty principle: you cannot know the exact position AND momentum of an electron at the same time.\nSchrödinger: the wave function ψ gives the PROBABILITY of finding the electron (an orbital)."},
{h:'The 4 quantum numbers', t:"n (principal): energy level and size. 1, 2, 3…\nℓ (angular momentum): shape. 0 to n−1. 0 = s, 1 = p, 2 = d, 3 = f.\nmℓ (magnetic): orientation. From −ℓ to +ℓ. p has 3 orbitals, d has 5.\nms (spin): +½ or −½.\nPauli exclusion principle: no two electrons in an atom have the same 4 quantum numbers. So max 2 electrons per orbital."},
{t:'mc', q:'If n = 3, what values can ℓ have?', o:['0, 1, 2', '1, 2, 3', '0, 1, 2, 3'], a:0, e:'ℓ goes from 0 to n − 1.'},
{h:'How many orbitals and electrons?', t:"Orbitals in a level = n². n = 3 → 9 orbitals.\nMax electrons in a level = 2n². n = 3 → 18.\nOrbitals in a subshell = 2ℓ + 1: s = 1, p = 3, d = 5, f = 7."},
{h:'Filling order (Aufbau)', t:"Fill from LOW to HIGH energy:\n1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s…\nHund's rule: fill each orbital of a subshell with one electron (same spin) BEFORE pairing.\nCarbon: 1s² 2s² 2p² → two unpaired electrons."},
{h:'Writing configurations', t:"Oxygen (8 e⁻): 1s² 2s² 2p⁴\nSulfur (16 e⁻): [Ne] 3s² 3p⁴\nExceptions: Cr = [Ar] 4s¹ 3d⁵ and Cu = [Ar] 4s¹ 3d¹⁰ (half-full and full d are extra stable).\nParamagnetic: has unpaired electrons (attracted to a magnet). Diamagnetic: all paired."},
{t:'mc', q:'The electron configuration of Na (11 e⁻) is:', o:['1s² 2s² 2p⁶ 3s¹', '1s² 2s² 2p⁷', '1s² 2s² 2p⁶ 3p¹'], a:0, e:'2 + 2 + 6 = 10, then the 11th goes into 3s.'}
],
cards:[["c = λν","Speed of light = wavelength × frequency. c = 3.00 × 10⁸ m/s."],["E = hν","Energy of a photon. h = 6.63 × 10⁻³⁴ J·s."],["E = hc/λ","Photon energy from wavelength."],["Visible light","400–700 nm."],["Photoelectric effect","Light behaves like particles (photons)."],["Bohr model","Electron has fixed energy levels; light comes out when it falls."],["Balmer series","Falls to n = 2; visible light."],["Heisenberg","Cannot know exact position and momentum together."],["n","Principal: energy and size."],["ℓ","Shape: s = 0, p = 1, d = 2, f = 3."],["mℓ","Orientation: −ℓ to +ℓ."],["ms","Spin: +½ or −½."],["Pauli","No 2 electrons with the same 4 quantum numbers."],["Hund's rule","Spread out before pairing."],["Paramagnetic","Has unpaired electrons."]],
games:[
{type:'order', title:'Spectrum: short to long', q:'Order from shortest to longest wavelength.', steps:['Gamma rays','X-rays','Ultraviolet','Visible','Infrared','Microwaves','Radio waves']},
{type:'order', title:'Filling order', q:'Fill the subshells in order.', steps:['1s','2s','2p','3s','3p','4s','3d','4p']}
]},
{id:'c4', name:'The periodic table and its trends', mod:'CHM 1045C · Module 4', art:'chain', c:'#6aa9e8',
learn:[
{h:'Why the table works', t:"Elements in the same GROUP have the same number of valence electrons, so they act alike.\nGroup 1A: ns¹ (1 valence electron). Group 7A: ns² np⁵ (7). Group 8A: ns² np⁶ (8, full)."},
{h:'Blocks of the table', t:"s-block: groups 1A and 2A.\np-block: groups 3A to 8A.\nd-block: transition metals.\nf-block: lanthanides and actinides (bottom rows)."},
{h:'Effective nuclear charge', t:"Z_eff = the pull of the nucleus that an outer electron really feels.\nInner electrons SHIELD the outer ones.\nZ_eff increases across a period (more protons, same shielding)."},
{h:'Atomic radius', t:"Atoms get SMALLER from left to right (stronger Z_eff pulls electrons in).\nAtoms get BIGGER from top to bottom (more shells).\nBiggest atoms: bottom left (Cs, Fr). Smallest: top right (He, F)."},
{t:'mc', q:'Which atom is the largest?', o:['K', 'Na', 'Cl'], a:0, e:'K is lower in group 1A: more shells.'},
{h:'Ionic radius', t:"Cations are SMALLER than their atoms (they lose electrons, often a whole shell).\nAnions are BIGGER than their atoms (extra electrons repel each other).\nIsoelectronic ions (same number of electrons): more protons = smaller. O²⁻ > F⁻ > Na⁺ > Mg²⁺."},
{h:'Ionization energy', t:"Ionization energy = energy needed to REMOVE an electron.\nIt INCREASES left to right and DECREASES top to bottom (opposite of size).\nNoble gases have very high values. Alkali metals have low values (they lose 1 e⁻ easily).\nThe 2nd ionization energy is always bigger than the 1st, and jumps a lot after the valence electrons are gone."},
{t:'mc', q:'Which has the HIGHEST first ionization energy?', o:['Ne', 'Na', 'Li'], a:0, e:'Ne has a full shell and strong Z_eff.'},
{h:'Electron affinity', t:"Electron affinity = energy change when an atom GAINS an electron.\nHalogens gain electrons most easily (Cl has the largest electron affinity).\nNoble gases do not want extra electrons."},
{h:'Metallic character', t:"Metals lose electrons easily: shiny, conduct electricity, form cations.\nMetallic character INCREASES to the left and DOWN the table.\nMost metallic: bottom left. Least: top right."},
{h:'Ion configurations', t:"Main-group ions get the noble gas configuration: Na⁺ = [Ne], Cl⁻ = [Ar].\nTransition metals lose the 4s electrons FIRST: Fe = [Ar] 4s² 3d⁶ → Fe²⁺ = [Ar] 3d⁶."},
{t:'fill', q:'Atomic radius ___ from left to right across a period.', o:['decreases', 'increases'], a:0, e:'More protons pull the same shell closer.'}
],
cards:[["Valence electrons","Outer electrons; same in a group."],["Z_eff","Effective nuclear charge; increases across a period."],["Shielding","Inner electrons block the nucleus' pull."],["Atomic radius trend","Smaller → right; bigger ↓ down."],["Cation size","Smaller than its atom."],["Anion size","Bigger than its atom."],["Ionization energy","Energy to remove an e⁻. Increases → and ↑."],["Electron affinity","Energy change when gaining an e⁻. Halogens highest."],["Metallic character","Increases ← and ↓."],["Isoelectronic","Same number of electrons (O²⁻, F⁻, Na⁺)."],["Transition metal ions","Lose 4s electrons first."]],
games:[
{type:'order', title:'Smallest to largest', q:'Order the atoms from smallest to largest.', steps:['F','O','N','C','Li','Na','K']},
{type:'sort', title:'Up or down?', q:'Moving LEFT to RIGHT across a period, does it go up or down?', groups:['Increases','Decreases'], items:[['Ionization energy',0],['Effective nuclear charge',0],['Electronegativity',0],['Atomic radius',1],['Metallic character',1]]}
]},
{id:'c5', name:'Chemical bonding: the basics', mod:'CHM 1045C · Module 5', art:'chain', c:'#6aa9e8',
learn:[
{h:'Lewis dot symbols', t:"Show only the VALENCE electrons as dots around the symbol.\nGroups 1A to 7A have 1 to 7 valence electrons.\nNoble gases have 8 (He has 2).\nAtoms bond to reach 8 valence electrons (octet rule). H only needs 2."},
{h:'Ionic bonds', t:"A metal GIVES electrons to a nonmetal. The ions attract.\nLi + F → Li⁺ F⁻\nAl₂O₃: 2 Al³⁺ (+6) and 3 O²⁻ (−6) → neutral.\nIonic solids (like NaCl) have high melting points and conduct electricity when melted or dissolved."},
{h:'Lattice energy', t:"Lattice energy = energy needed to separate 1 mol of an ionic solid into gas ions.\nIt is BIGGER when the charges are bigger and the ions are smaller.\nMgO (2+ and 2−) has a much higher lattice energy than NaCl (1+ and 1−)."},
{t:'mc', q:'Which has the higher lattice energy?', o:['MgO', 'NaCl', 'KCl'], a:0, e:'Charges 2+ and 2− and small ions.'},
{h:'Covalent bonds', t:"Nonmetals SHARE electron pairs.\nSingle bond: 1 pair. Double: 2 pairs (C=O). Triple: 3 pairs (N≡N).\nBond length: triple < double < single.\nBond strength: triple > double > single."},
{h:'Electronegativity (EN)', t:"EN = how strongly an atom pulls shared electrons.\nF is the highest (4.0). EN increases to the right and UP the table.\nEN difference:\n0 to 0.4 → nonpolar covalent\n0.5 to 1.9 → polar covalent\n2.0 or more → ionic"},
{t:'mc', q:'H (2.1) and Cl (3.0). The H–Cl bond is:', o:['Polar covalent', 'Nonpolar covalent', 'Ionic'], a:0, e:'Difference 0.9: between 0.5 and 1.9.'},
{h:'Drawing Lewis structures', t:"1) Skeleton: least electronegative atom in the CENTER (never H).\n2) Count ALL valence electrons. Add 1 for each negative charge; subtract 1 for each positive charge.\n3) Complete the octets of the outer atoms, then the central atom.\n4) Not enough electrons? Make double or triple bonds.\nExample: NF₃ has 5 + 3(7) = 26 electrons."},
{h:'Formal charge', t:"Formal charge = valence electrons − nonbonding electrons − ½ bonding electrons.\nThe sum = the charge of the molecule or ion.\nBest structure: formal charges close to 0, and any negative charge on the most electronegative atom."},
{h:'Resonance', t:"When more than one correct Lewis structure exists, the real molecule is a mix of them.\nExamples: O₃ (ozone), CO₃²⁻ (carbonate), NO₃⁻.\nDraw them with a double-headed arrow ↔."},
{h:'Exceptions to the octet', t:"Incomplete octet: BeH₂ (4 e⁻ on Be), BF₃ (6 e⁻ on B).\nOdd number of electrons: NO (11 total).\nExpanded octet: central atom from period 3 or lower: PF₅ (10 e⁻ on P), SF₆ (12 e⁻ on S), XeF₄."},
{h:'Bond enthalpy', t:"Bond enthalpy = energy to BREAK 1 mol of a bond (gas).\nBreaking bonds absorbs energy (endothermic). Forming bonds releases energy (exothermic).\nΔH° ≈ Σ bonds broken − Σ bonds formed.\nH₂ + Cl₂ → 2HCl: 436.4 + 242.7 − 2(431.9) = −184.7 kJ/mol"},
{t:'mc', q:'How many valence electrons are in CO₃²⁻?', o:['24', '22', '26'], a:0, e:'C 4 + O 3 × 6 = 22, plus 2 for the 2− charge = 24.'}
],
cards:[["Octet rule","Atoms bond to get 8 valence electrons."],["Ionic bond","Metal gives e⁻ to nonmetal."],["Covalent bond","Nonmetals share e⁻ pairs."],["Lattice energy","Bigger with higher charges, smaller ions."],["Bond length","Triple < double < single."],["Electronegativity","Pull on shared e⁻. F highest (4.0)."],["EN difference 0–0.4","Nonpolar covalent."],["EN difference 0.5–1.9","Polar covalent."],["EN difference ≥ 2.0","Ionic."],["Formal charge","valence − nonbonding − ½ bonding."],["Resonance","Several Lewis structures; real one is a mix."],["Expanded octet","Period 3+ central atom (PF₅, SF₆)."],["Bond enthalpy","Energy to break 1 mol of a bond."]],
games:[
{type:'sort', title:'Bond type', q:'What kind of bond?', groups:['Ionic','Polar covalent','Nonpolar covalent'], items:[['NaCl',0],['KF',0],['MgO',0],['H–Cl',1],['H–O in water',1],['C–O',1],['Cl–Cl',2],['H–H',2],['C–C',2]]},
{type:'order', title:'Lewis structure steps', q:'Put the steps in order.', steps:['Put the least electronegative atom in the center','Count all valence electrons (adjust for charge)','Complete octets of outer atoms','Put leftover electrons on the central atom','Make double or triple bonds if needed','Check formal charges']}
]},
{id:'c6', name:'Molecular shape and bonding theories', mod:'CHM 1045C · Module 6', art:'atom', c:'#6aa9e8',
learn:[
{h:'VSEPR theory', t:"Electron groups around the central atom push each other as FAR apart as possible. This decides the shape.\nCount electron groups: each bond (single, double or triple = 1 group) and each lone pair = 1 group."},
{h:'Shapes with NO lone pairs', t:"2 groups: linear, 180° (BeCl₂, CO₂)\n3 groups: trigonal planar, 120° (BF₃)\n4 groups: tetrahedral, 109.5° (CH₄)\n5 groups: trigonal bipyramidal, 90° and 120° (PCl₅)\n6 groups: octahedral, 90° (SF₆)"},
{h:'Shapes WITH lone pairs', t:"3 groups, 1 lone pair: bent (SO₂)\n4 groups, 1 lone pair: trigonal pyramidal (NH₃, 107°)\n4 groups, 2 lone pairs: bent (H₂O, 104.5°)\n5 groups: seesaw (SF₄), T-shaped (ClF₃), linear (I₃⁻)\n6 groups: square pyramidal (BrF₅), square planar (XeF₄)\nLone pairs push harder than bonds, so the angles get smaller."},
{t:'mc', q:'What is the shape of NH₃?', o:['Trigonal pyramidal', 'Trigonal planar', 'Tetrahedral (109.5°)'], a:0, e:'4 electron groups with 1 lone pair.'},
{h:'Polar molecules', t:"A molecule is polar if it has polar bonds AND the dipoles do NOT cancel.\nCO₂ (linear) and BF₃ and CH₄: dipoles cancel → nonpolar.\nH₂O (bent), NH₃, CH₂Cl₂: do not cancel → polar.\nDipole moment μ = Q × r, in debyes (D)."},
{t:'mc', q:'Which molecule is NONpolar?', o:['CO₂', 'H₂O', 'NH₃'], a:0, e:'CO₂ is linear: the two C=O dipoles cancel.'},
{h:'Hybridization', t:"Atomic orbitals mix to make hybrid orbitals.\nCount electron groups on the central atom:\n2 → sp (180°)\n3 → sp² (120°)\n4 → sp³ (109.5°)\n5 → sp³d\n6 → sp³d²\nCH₄: carbon is sp³. BF₃: boron is sp²."},
{h:'Sigma and pi bonds', t:"Sigma (σ): head-on overlap, electrons BETWEEN the nuclei.\nPi (π): side-by-side overlap of p orbitals, electrons ABOVE and BELOW.\nSingle bond = 1 σ\nDouble bond = 1 σ + 1 π\nTriple bond = 1 σ + 2 π"},
{t:'mc', q:'How many σ and π bonds in N≡N?', o:['1 σ and 2 π', '3 σ and 0 π', '2 σ and 1 π'], a:0, e:'A triple bond = 1 sigma + 2 pi.'},
{h:'Molecular orbital (MO) theory', t:"Atomic orbitals combine into molecular orbitals.\nBonding MO: lower energy (more stable). Antibonding MO (*): higher energy.\nBond order = ½ (bonding e⁻ − antibonding e⁻).\nBond order 0 = no bond (He₂ does not exist).\nMO theory explains why O₂ is PARAMAGNETIC (2 unpaired electrons), which Lewis structures cannot."},
{h:'Delocalized electrons', t:"In benzene (C₆H₆) and carbonate (CO₃²⁻), pi electrons spread over 3 or more atoms.\nThis is the MO version of resonance."}
],
cards:[["VSEPR","Electron groups spread out as far as possible."],["Linear","2 groups, 180°."],["Trigonal planar","3 groups, 120°."],["Tetrahedral","4 groups, 109.5°."],["Trigonal bipyramidal","5 groups, 90° and 120°."],["Octahedral","6 groups, 90°."],["NH₃ shape","Trigonal pyramidal, 107°."],["H₂O shape","Bent, 104.5°."],["Lone pair effect","Pushes harder; makes angles smaller."],["sp / sp² / sp³","2 / 3 / 4 electron groups."],["Sigma bond","Head-on overlap; every bond has one."],["Pi bond","Side overlap of p orbitals."],["Bond order","½ (bonding − antibonding electrons)."],["O₂","Paramagnetic (MO theory)."]],
games:[
{type:'match', title:'Name the shape', pairs:[['CH₄','tetrahedral'],['BF₃','trigonal planar'],['CO₂','linear'],['NH₃','trigonal pyramidal'],['H₂O','bent'],['SF₆','octahedral']]},
{type:'match', title:'Hybridization', pairs:[['2 electron groups','sp'],['3 electron groups','sp²'],['4 electron groups','sp³'],['5 electron groups','sp³d'],['6 electron groups','sp³d²']]}
]},
{id:'c7', name:'Mass relationships in reactions', mod:'CHM 1045C · Module 7', art:'calc', c:'#6aa9e8',
learn:[
{h:'Atomic mass', t:"1 atom of carbon-12 = exactly 12 amu (atomic mass units).\nThe atomic mass on the periodic table is a WEIGHTED AVERAGE of the natural isotopes.\nCopper: 69.09% ⁶³Cu (62.93 amu) + 30.91% ⁶⁵Cu (64.93 amu)\n= 0.6909 × 62.93 + 0.3091 × 64.93 = 63.55 amu\nThe average is closer to the more common isotope."},
{t:'mc', q:'An element has 2 isotopes: 10 amu (20%) and 11 amu (80%). Average atomic mass?', o:['10.8 amu', '10.5 amu', '10.2 amu'], a:0, e:'0.20 × 10 + 0.80 × 11 = 2.0 + 8.8 = 10.8 amu.'},
{h:'Molecular and formula mass', t:"Molecular mass = sum of the atomic masses in a molecule. SO₂ = 32.07 + 2(16.00) = 64.07 amu.\nFormula mass = the same idea for ionic compounds (formula units). Ca(OH)₂ = 74.10 amu.\nThe number in amu for 1 particle = the number in g/mol for 1 mole."},
{h:'Mole conversions (review)', t:"n = m / M\nN = n × 6.022 × 10²³\nExample: 25.6 g urea (NH₂)₂CO (60.06 g/mol) → 0.426 mol urea → × 4 H → 1.705 mol H → × N_A = 1.03 × 10²⁴ H atoms."},
{h:'Percent composition', t:"% element = (n × molar mass of element) ÷ molar mass of compound × 100%\nEthanol C₂H₆O (46.07 g/mol):\nC = 2(12.01)/46.07 = 52.14%\nH = 6(1.008)/46.07 = 13.13%\nO = 16.00/46.07 = 34.73%"},
{t:'mc', q:'What is the % of O in H₂O (18.02 g/mol)?', o:['88.79%', '11.19%', '50.00%'], a:0, e:'16.00 ÷ 18.02 × 100 = 88.79%.'},
{h:'Empirical formula from %', t:"1) Pretend you have 100 g → the % becomes grams.\n2) Divide each by its molar mass → moles.\n3) Divide all by the SMALLEST number of moles.\n4) If not whole numbers, multiply (1.33 × 3 = 4; 1.5 × 2 = 3).\nAscorbic acid: 40.92% C, 4.58% H, 54.50% O → C₃H₄O₃."},
{h:'Molecular formula', t:"The molecular formula is a whole-number multiple of the empirical formula.\nmultiple = molar mass ÷ empirical formula mass\nEmpirical NO₂ (46.01), molar mass ≈ 92 → × 2 → N₂O₄."},
{t:'mc', q:'Empirical formula CH₂O (30.03 g/mol), molar mass 180.2 g/mol. Molecular formula?', o:['C₆H₁₂O₆', 'C₃H₆O₃', 'C₁₂H₂₄O₁₂'], a:0, e:'180.2 ÷ 30.03 = 6 → C₆H₁₂O₆ (glucose).'},
{h:'Combustion analysis', t:"Burn the compound. All C becomes CO₂ and all H becomes H₂O.\ng CO₂ → mol CO₂ → mol C → g C\ng H₂O → mol H₂O → mol H (× 2) → g H\ng O = sample mass − (g C + g H)\nThen find the empirical formula."},
{h:'Stoichiometry, yield and limiting reactant', t:"Same steps as in the Start Here units:\ngrams → moles → mole ratio → moles → grams\nLimiting reactant = the one that makes LESS product.\n% yield = actual ÷ theoretical × 100%.\nExample (TiCl₄ + 2Mg → Ti + 2MgCl₂): theoretical 8.95 × 10⁶ g Ti, actual 7.91 × 10⁶ g → 88.4%."}
],
cards:[["amu","Atomic mass unit; ¹²C = 12 amu exactly."],["Average atomic mass","Weighted average of isotopes."],["Formula mass","Sum of atomic masses in a formula unit."],["Percent composition","(n × M of element) ÷ M of compound × 100%."],["Empirical formula steps","100 g → moles → ÷ smallest → whole numbers."],["Molecular formula","Empirical × (molar mass ÷ empirical mass)."],["Combustion analysis","C → CO₂, H → H₂O; O found by subtraction."],["1 amu","1.66 × 10⁻²⁴ g"]],
games:[
{type:'order', title:'Empirical formula', q:'Put the steps in order.', steps:['Assume 100 g of compound','Change % to grams','Divide grams by molar mass','Divide by the smallest mole number','Multiply to get whole numbers','Write the empirical formula']},
{type:'match', title:'Empirical formulas', pairs:[['C₆H₁₂O₆','CH₂O'],['C₂H₂','CH'],['N₂O₄','NO₂'],['H₂O₂','HO'],['C₂H₆','CH₃']]}
]}
],
tf:[
["Changing a subscript is a good way to balance an equation.",false,"Never change subscripts; it changes the substance."],
["1 mole contains 6.022 × 10²³ particles.",true,"This is Avogadro's number."],
["Density is an extensive property.",false,"Density does not depend on the amount: it is intensive."],
["Boiling water is a chemical change.",false,"Steam is still H₂O: a physical change."],
["The atomic number is the number of protons.",true,"It identifies the element."],
["Isotopes have different numbers of protons.",false,"Same protons, different neutrons."],
["A cation is a negative ion.",false,"Cations are positive; they lost electrons."],
["Anions are bigger than their neutral atoms.",true,"Extra electrons repel and spread out."],
["Atomic radius increases from left to right.",false,"It decreases across a period."],
["Fluorine is the most electronegative element.",true,"EN = 4.0."],
["Ionization energy increases going down a group.",false,"It decreases down a group."],
["CO₂ is a polar molecule.",false,"It is linear, so the dipoles cancel."],
["Water has a bent shape.",true,"2 bonds and 2 lone pairs."],
["A double bond is 1 sigma + 1 pi bond.",true,"Every bond has 1 sigma; extra bonds are pi."],
["The limiting reactant is the one left over.",false,"The excess reactant is left over; the limiting one is used up."],
["Percent yield can never be more than 100% in a correct experiment.",true,"More than 100% means an error (like a wet product)."],
["Red light has more energy than blue light.",false,"Blue has a shorter wavelength and more energy."],
["A p subshell has 3 orbitals.",true,"mℓ = −1, 0, +1."],
["The 3d subshell fills before 4s.",false,"4s fills before 3d."],
["Breaking a bond releases energy.",false,"Breaking absorbs energy; forming releases it."],
["The empirical formula of glucose is CH₂O.",true,"C₆H₁₂O₆ ÷ 6."],
["K = °C + 273.15.",true,"That is the kelvin conversion."],
["0.0050 has 2 significant figures.",true,"Leading zeros do not count; the final zero after the decimal does."],
["NaCl is a molecular compound.",false,"It is ionic: a metal and a nonmetal."],
["O₂ is paramagnetic.",true,"MO theory shows 2 unpaired electrons."]
],
cases:[
{s:"You have 10.0 g of H₂ and plenty of O₂. You make water: 2H₂ + O₂ → 2H₂O.", q:"How many grams of water can you make?", o:['89.4 g', '10.0 g of water', '44.7 g'], a:0, e:"10.0 ÷ 2.016 = 4.96 mol H₂ → 4.96 mol H₂O → × 18.02 = 89.4 g."},
{s:"A lab partner balances H₂ + O₂ → H₂O₂ by changing water into H₂O₂.", q:"What is wrong?", o:['She changed a subscript, so it is a new substance', 'Nothing, the equation is now balanced', 'She should have changed the coefficient of O₂ to 3'], a:0, e:"H₂O₂ is hydrogen peroxide. Only coefficients can change: 2H₂ + O₂ → 2H₂O."},
{s:"A student measures a 5.00 g mass three times: 4.62 g, 4.61 g, 4.63 g.", q:"How are her results?", o:['Precise but not accurate', 'Accurate but not precise', 'Both accurate and precise'], a:0, e:"Close to each other (precise) but far from 5.00 g (not accurate)."},
{s:"A compound is 30.46% N and 69.54% O. Its molar mass is about 92 g/mol.", q:"What is its molecular formula?", o:['N₂O₄', 'NO₂', 'N₄O₈'], a:0, e:"Empirical NO₂ (46.01). 92 ÷ 46 = 2 → N₂O₄."},
{s:"You mix 4 mol of N₂ with 6 mol of H₂ to make ammonia: N₂ + 3H₂ → 2NH₃.", q:"Which is the limiting reactant?", o:['H₂', 'N₂', 'Neither one'], a:0, e:"6 mol H₂ → 4 mol NH₃. 4 mol N₂ → 8 mol NH₃. H₂ makes less."},
{s:"A balloon with a mystery gas sinks in air. The gas is CO₂.", q:"Why does it sink?", o:['CO₂ is denser than air', 'CO₂ has no mass at all', 'CO₂ is lighter than air'], a:0, e:"CO₂ (44 g/mol) is heavier than the average of air (~29 g/mol)."},
{s:"A student says the Na⁺ ion is bigger than the Na atom because it has a charge.", q:"Is she right?", o:['No, Na⁺ is smaller: it lost its outer shell', 'Yes, charged ions are always bigger than atoms', 'No, they are exactly the same size as each other'], a:0, e:"Losing the 3s electron removes a whole shell."},
{s:"In a lab, the theoretical yield is 12.0 g but the student gets 13.5 g of a wet product.", q:"What most likely happened?", o:['The product still had water in it', 'The reaction made brand new atoms', 'The yield is correct at 112.5%, nothing wrong'], a:0, e:"More than 100% usually means impurities like water."}
]
};
