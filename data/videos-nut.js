window.VIDEOS = window.VIDEOS || {};
(function () {
const {I, S, title} = window.VS;
const {pop, fade, mv, svg, T, pill, arr, bob, bg} = window.VL;
const V = window.VIDEOS;
const sc = (b, body, cap, d) => ({d: d || 9, cap, svg: () => svg(bg[b] || b, body)});

V.basic = {title:'Nutrition Basics', mod:'Modules 1–2', scenes:[
title('Modules 1–2', 'Nutrition', 'Basics', "Let's start from zero: what is a nutrient?"),
S.list('teal', '6 classes of nutrients', [['Carbohydrates', '#f2c94c', 'bread'], ['Lipids (fats)', '#f7d96b', 'oil'], ['Proteins', '#f0a493', 'steak'], ['Water', '#9fd3e6', 'drop'], ['Vitamins', '#8fc45a', 'carrot'], ['Minerals', '#cdb8f5', 'bone']], "There are 6 classes of nutrients: carbohydrates, lipids, proteins, water, vitamins and minerals.", 10),
S.vs('navy', {t:'Macro = big', ic:['bread', 1.2], lines:['carbs, proteins,', 'lipids, water']}, {t:'Micro = small', ic:['carrot', 1.4], lines:['vitamins and', 'minerals: 0 kcal']}, "Macronutrients are needed in big amounts. Micronutrients are needed in small amounts and give no calories."),
S.bars('orange', 'kcal per gram', [['Carbs', 4, '#f2c94c'], ['Protein', 4, '#f0a493'], ['Alcohol', 7, '#cdb8f5'], ['Fat', 9, '#e5533d']], "Carbs and protein give 4 kilocalories per gram, alcohol 7, and fat 9. Fat has more than double.", 10),
S.pairs('purple', 'The DRIs', [['EAR', 'meets 50% of people'], ['RDA', 'meets almost everyone: the goal'], ['AI', 'used when no RDA exists'], ['UL', 'the safe maximum']], "The Dietary Reference Intakes: the EAR covers half of people, the RDA is the goal, the AI is used when there is no RDA, and the UL is the safe upper limit.", 11),
sc('cream', `<rect x="110" y="40" width="180" height="230" rx="10" fill="#fff" stroke="#17402a" stroke-width="4"/>${T(200, 72, 'Nutrition Facts', '#17402a', 'vl')}${[['Fiber', '28%', 1], ['Sodium', '3%', 0], ['Sugar', '22%', 1], ['Iron', '4%', 0]].map((r, i) => fade(.6 + i * .6, `${T(150, 115 + i * 36, r[0], '#17402a')}${T(250, 115 + i * 36, r[1], r[2] ? '#e5533d' : '#4fa34a', 'vl')}`)).join('')}${pop(3.4, pill(200, 280, '5% or less = low · 20% or more = high', '#17402a', '#fff'))}`, "On a food label, the % Daily Value tells if a serving is low or high: 5% or less is low, 20% or more is high.", 10)
]};

V.digest = {title:'Digestion', mod:'Modules 1–2', scenes:[
title('Modules 1–2', 'Digestion', '', "Let's follow a bite of food through your body."),
S.steps('pink', 'The trip of food', ['Mouth: chew + saliva', 'Esophagus: peristalsis', 'Stomach: acid → chyme', 'Small intestine: absorb', 'Large intestine: water'], "Food goes from the mouth, down the esophagus by peristalsis, to the stomach, then the small intestine, where most absorption happens, and finally the large intestine.", 11),
S.list('orange', 'Stomach acid (HCl) does 4 jobs', [['kills germs', '#f2c94c', 'germ'], ['unfolds proteins', '#f0a493'], ['turns on pepsin', '#9fd3e6'], ['helps absorb iron', '#cdb8f5']], "Stomach acid kills germs, unfolds proteins, activates pepsin and helps iron absorption. The stomach also makes intrinsic factor for vitamin B12."),
S.pairs('teal', 'The helpers', [['Liver', 'makes bile'], ['Gallbladder', 'stores bile'], ['Pancreas', 'bicarbonate + enzymes'], ['Bile', 'emulsifies fat']], "The liver makes bile, the gallbladder stores it, and bile breaks fat into tiny drops. The pancreas sends bicarbonate and enzymes."),
S.vs('navy', {t:'Secretin', ic:['drop', 1.3, '#9fd3e6'], lines:['tells pancreas:', 'send bicarbonate']}, {t:'CCK', ic:['oil', 1.3], lines:['tells pancreas: enzymes', 'and gallbladder: bile']}, "Two hormone messengers: secretin calls for bicarbonate against acid. CCK, cholecystokinin, calls for enzymes and bile."),
S.vs('purple', {t:'Anabolism', ic:['scale', 1.4], lines:['BUILDING up', 'uses energy']}, {t:'Catabolism', ic:['flame', 1.3], lines:['BREAKING down', 'releases energy']}, "Metabolism has two sides: anabolism builds bigger molecules and uses energy. Catabolism breaks them down and releases energy.")
]};

V.carb = {title:'Carbohydrates', mod:'Module 3', scenes:[
title('Module 3', 'Carbohydrates', '', "Carbs are your body's favorite fuel."),
S.pairs('orange', 'Simple sugars', [['Glucose', 'blood sugar'], ['Fructose', 'fruit, sweetest'], ['Sucrose', 'glucose + fructose'], ['Lactose', 'glucose + galactose'], ['Maltose', 'glucose + glucose']], "Monosaccharides are single sugars: glucose, fructose, galactose. Disaccharides are two: sucrose, lactose and maltose.", 11),
S.vs('green', {t:'Starch', ic:['bread', 1.2], lines:['how PLANTS', 'store glucose']}, {t:'Glycogen', ic:['steak', 1.1], lines:['how HUMANS store it', 'in liver + muscle']}, "Plants store glucose as starch. We store it as glycogen in the liver and muscles, which lasts about 24 hours."),
S.vs('teal', {t:'Soluble fiber', ic:['apple', 1.3], lines:['makes a gel', 'lowers LDL + sugar']}, {t:'Insoluble fiber', ic:['leafy', 1.3], lines:['adds bulk', 'keeps you regular']}, "Soluble fiber, like oats and beans, makes a gel that lowers cholesterol. Insoluble fiber, like wheat bran, adds bulk."),
sc('navy', `${I.drop(200, 70, 1.2, '#e5533d')}${T(200, 120, 'blood sugar', '#fff', 'vl')}${pop(.8, `${arr(170, 140, 100, 190, '#9fd3e6')}${pill(100, 210, 'HIGH → insulin', '#9fd3e6')}${T(100, 245, 'sugar into cells ↓', '#fff')}`)}${pop(2.4, `${arr(230, 140, 300, 190, '#f2c94c')}${pill(300, 210, 'LOW → glucagon', '#f2c94c')}${T(300, 245, 'liver releases sugar ↑', '#fff')}`)}`, "After a meal, high blood sugar triggers insulin, which moves glucose into cells. Between meals, low blood sugar triggers glucagon, which releases sugar from the liver.", 11),
S.vs('pink', {t:'Type 1', ic:['cross', 1.6], lines:['immune system destroys', 'insulin-making cells']}, {t:'Type 2', ic:['scale', 1.5], lines:['insulin resistance', 'most common type']}, "Type 1 diabetes: the body cannot make insulin. Type 2: cells stop responding well to insulin. It is linked to weight and inactivity.")
]};

V.lip = {title:'Lipids', mod:'Module 4', scenes:[
title('Module 4', 'Lipids', '(Fats)', "Fats are not the enemy. Let's meet them."),
S.list('orange', '3 kinds of lipids', [['Triglycerides: glycerol + 3 fatty acids', '#f7d96b', 'oil'], ['Phospholipids: membranes, emulsifiers', '#f0a493', 'egg'], ['Sterols: cholesterol (animals only)', '#cdb8f5', 'steak']], "Triglycerides are 95% of the fat we eat. Phospholipids build membranes. Sterols include cholesterol, found only in animal foods."),
S.vs('teal', {t:'Saturated', ic:['steak', 1.2], lines:['straight, SOLID', 'raises LDL']}, {t:'Unsaturated', ic:['oil', 1.3], lines:['kinked, LIQUID', 'better for the heart']}, "Saturated fats are straight and solid, like butter. Unsaturated fats have kinks and are liquid, like olive oil."),
S.big('pink', I.cross(0, 0, 2.2), 'Trans fat', 'raises LDL AND lowers HDL', "Trans fat, made by hydrogenating oil, raises bad cholesterol and lowers good cholesterol. It is the worst fat."),
S.vs('green', {t:'Omega-3', ic:['fish', 1.4], lines:['fish, walnuts, chia', 'LOWERS inflammation']}, {t:'Omega-6', ic:['oil', 1.3], lines:['vegetable oils', 'raises inflammation']}, "The essential fatty acids: omega-3 lowers inflammation. Omega-6 raises it. Most people need more omega-3."),
S.steps('navy', 'Digesting fat', ['Bile emulsifies big drops', 'Lipase cuts triglycerides', 'Micelles carry them in', 'Chylomicrons → lymph'], "Bile breaks fat into small drops, lipase cuts it, micelles carry it into the cells, and chylomicrons take it through the lymph."),
S.vs('purple', {t:'LDL = Lousy', ic:['heart', 1.4], lines:['takes cholesterol', 'TO cells (plaque)']}, {t:'HDL = Healthy', ic:['check', 1.8], lines:['brings cholesterol', 'BACK to the liver']}, "LDL is the lousy carrier that can build plaque. HDL is the healthy one that brings cholesterol back to the liver.")
]};

V.pro = {title:'Proteins', mod:'Module 5', scenes:[
title('Module 5', 'Proteins', '', "Proteins build you. Let's see how."),
S.big('teal', `${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${-75 + i * 30}" cy="${i % 2 ? 8 : -8}" r="13" fill="${['#e5533d', '#f2c94c', '#8fc45a', '#4fb3d9', '#cdb8f5', '#f0a493'][i]}"/>`).join('')}`, '20 amino acids', '9 are essential (from food)', "Proteins are chains of amino acids linked by peptide bonds. There are 20, and 9 are essential: they must come from food."),
S.list('orange', 'What proteins do', [['Build muscle, skin, hair', '#f0a493'], ['Enzymes and hormones', '#f2c94c'], ['Antibodies (immunity)', '#9fd3e6'], ['Fluid and pH balance', '#8fc45a'], ['Carry oxygen (hemoglobin)', '#cdb8f5']], "Proteins build tissue, make enzymes, hormones and antibodies, balance fluids and pH, and carry things like oxygen."),
S.vs('green', {t:'Complete', ic:['egg', 1.4], lines:['all 9 essential', 'animal foods, soy']}, {t:'Complementary', ic:['bread', 1.2], lines:['rice + beans', 'cover all 9 together']}, "Complete proteins have all 9 essential amino acids. Plant proteins can be combined, like rice and beans."),
S.vs('navy', {t:'Positive N balance', ic:['baby', 1.4], lines:['building: growth,', 'pregnancy, muscle']}, {t:'Negative N balance', ic:['person', 1.3, '#e5533d', 'sad'], lines:['losing: starvation,', 'burns, illness']}, "Nitrogen balance: positive when building tissue, negative when the body is breaking protein down."),
S.vs('pink', {t:'Kwashiorkor', ic:['person', 1.3, '#f2c94c', 'sad'], lines:['too little PROTEIN', 'swollen belly (edema)']}, {t:'Marasmus', ic:['person', 1.1, '#9aa59d', 'sad'], lines:['too few CALORIES', 'very thin, no swelling']}, "Kwashiorkor is low protein with swelling. Marasmus is a severe lack of calories, with extreme thinness.")
]};

V.fsv = {title:'Fat-Soluble Vitamins', mod:'Module 6', scenes:[
title('Module 6', 'Vitamins', 'A, D, E, K', "The fat-soluble vitamins: they are stored in your body."),
S.big('orange', `${I.oil(-50, 0, 1.3)}${I.bone(40, 0, 1.4)}`, 'Stored in fat + liver', 'so too much can be toxic', "Vitamins A, D, E and K dissolve in fat. They are absorbed with fat and stored, so they can build up to toxic levels."),
S.list('teal', 'Vitamin A', [['Vision in dim light', '#f2c94c', 'eye'], ['Immunity and skin', '#8fc45a'], ['Low: night blindness', '#f0a493'], ['Too much: birth defects', '#e5533d']], "Vitamin A helps you see in dim light and supports immunity. Low A causes night blindness. Too much can cause birth defects: it is teratogenic."),
S.vs('navy', {t:'Vitamin D', ic:['sun', 1.4], lines:['sunlight on skin', 'keeps calcium in bones']}, {t:'Low vitamin D', ic:['bone', 1.5], lines:['kids: rickets', 'adults: osteomalacia']}, "Vitamin D is made with sunlight and helps absorb calcium. Low D causes rickets in kids and osteomalacia in adults."),
S.vs('green', {t:'Vitamin E', ic:['oil', 1.3], lines:['antioxidant', 'protects membranes']}, {t:'Vitamin K', ic:['leafy', 1.4], lines:['blood clotting', 'greens + gut bacteria']}, "Vitamin E is an antioxidant that protects fats. Vitamin K helps blood clot. Newborns get a K shot because their gut has no bacteria yet.")
]};

V.wsv = {title:'Water-Soluble Vitamins', mod:'Module 6', scenes:[
title('Module 6', 'B vitamins', 'and C', "The water-soluble vitamins: you need them often."),
S.big('teal', I.drop(0, 0, 2.2), 'Not stored much', 'extra leaves in urine', "B vitamins and vitamin C dissolve in water. The body does not store much, so you need them often."),
S.pairs('orange', 'Deficiencies', [['B1 thiamin', 'beriberi'], ['B2 riboflavin', 'mouth cracks'], ['B3 niacin', 'pellagra (4 Ds)'], ['Folate', 'neural tube defects'], ['B12', 'pernicious anemia'], ['Vitamin C', 'scurvy']], "Low thiamin causes beriberi. Low niacin causes pellagra. Low folate causes neural tube defects. Low B12 causes pernicious anemia. Low vitamin C causes scurvy.", 12),
S.steps('purple', 'Vitamin B12 absorption', ['Found only in animal foods', 'Stomach makes intrinsic factor', 'B12 + intrinsic factor', 'Absorbed in small intestine'], "Vitamin B12 needs intrinsic factor from the stomach. Without it, you get pernicious anemia, treated with B12 shots."),
S.list('green', 'Vitamin C', [['Makes collagen', '#f2c94c', 'orange'], ['Antioxidant', '#8fc45a'], ['Absorbs plant iron', '#9fd3e6'], ['Low: scurvy, bleeding gums', '#f0a493']], "Vitamin C makes collagen, acts as an antioxidant, and helps you absorb iron from plants.")
]};

V.min = {title:'Minerals and Water', mod:'Module 7', scenes:[
title('Module 7', 'Minerals', 'and Water', "Minerals: small amounts, big jobs."),
S.vs('teal', {t:'Major minerals', ic:['bone', 1.5], lines:['more than 100 mg/day', 'Ca, P, Mg, Na, K']}, {t:'Trace minerals', ic:['pill', 1.3], lines:['less than 100 mg/day', 'Fe, Zn, I, Se, F']}, "Major minerals are needed in amounts over 100 milligrams a day. Trace minerals, under 100."),
S.list('orange', 'Bone minerals', [['Calcium: bones, nerves, muscles', '#f4efe2', 'milk'], ['Phosphorus: bones, DNA, ATP', '#f7d96b'], ['Magnesium: 300+ enzymes', '#8fc45a', 'leafy']], "Calcium builds bones and helps nerves and muscles. Phosphorus is in bones, DNA and ATP. Magnesium helps over 300 enzymes."),
S.vs('navy', {t:'Sodium', ic:['person', 1.2, '#e5533d'], lines:['OUTSIDE cells', 'limit 2,300 mg']}, {t:'Potassium', ic:['apple', 1.3], lines:['INSIDE cells', 'lowers blood pressure']}, "Sodium is the main electrolyte outside cells; limit it to 2,300 mg. Potassium is the main one inside cells and lowers blood pressure."),
S.list('pink', 'Iron', [['Carries oxygen in hemoglobin', '#e5533d', 'heart'], ['Heme (meat) absorbs best', '#f0a493', 'steak'], ['Vitamin C helps plant iron', '#f2c94c'], ['Low: anemia (tired, pale)', '#cdb8f5']], "Iron carries oxygen. Heme iron from meat is absorbed best. Low iron causes anemia, the most common deficiency in the world."),
S.pairs('purple', 'Trace minerals', [['Iodine', 'thyroid; low = goiter'], ['Zinc', 'immunity, taste'], ['Selenium', 'antioxidant'], ['Fluoride', 'prevents cavities'], ['Chromium', 'helps insulin']], "Iodine makes thyroid hormone, zinc helps immunity, selenium is an antioxidant, fluoride prevents cavities, and chromium helps insulin.", 11)
]};

V.energy = {title:'Energy Balance', mod:'Module 8', scenes:[
title('Module 8', 'Energy', 'Balance', "Energy in versus energy out."),
sc('teal', `<g transform="translate(200 150)"><g style="transform-origin:0 0;animation:wiggle 3s 1s infinite"><rect x="-140" y="-6" width="280" height="12" rx="6" fill="#f4efe2"/>${pop(.6, `${I.bread(-110, -32, 1)}${T(-110, 40, 'IN: food', '#f2c94c', 'vl')}`)}${pop(1.4, `${I.flame(110, -36, 1)}${T(110, 40, 'OUT: body', '#f2c94c', 'vl')}`)}</g><path d="M-20 60l20-50l20 50z" fill="#f2c94c"/></g>`, "Energy balance: if calories in are more than calories out, you gain weight. If less, you lose weight."),
S.bars('orange', 'How you burn calories', [['BMR', 65, '#f0a493', '~2/3'], ['Activity', 25, '#8fc45a', '~25%'], ['TEF', 10, '#9fd3e6', '5–15%']], "Basal metabolic rate is about two thirds of the day. Physical activity and NEAT come next. The thermic effect of food is 5 to 15%, highest for protein.", 10),
S.vs('navy', {t:'Ghrelin', ic:['person', 1.2, '#f2c94c', 'wow'], lines:['from the stomach', 'RAISES appetite']}, {t:'Leptin', ic:['check', 1.8], lines:['from fat cells', 'LOWERS appetite']}, "Ghrelin, from the stomach, makes you hungry. Think growling. Leptin, from fat cells, lowers appetite. Think lean."),
S.pairs('purple', 'BMI ranges', [['Under 18.5', 'underweight'], ['18.5–24.9', 'normal'], ['25–29.9', 'overweight'], ['30 or more', 'obese']], "BMI is weight in kilograms divided by height in meters squared. It does not tell muscle from fat."),
S.vs('pink', {t:'Apple shape', ic:['apple', 1.5], lines:['visceral belly fat', 'HIGHER risk']}, {t:'Pear shape', ic:['person', 1.3, '#8fc45a'], lines:['fat on hips', 'lower risk']}, "Visceral fat around the organs, the apple shape, raises the risk of heart disease and diabetes more than fat on the hips.")
]};

V.safety = {title:'Food Safety', mod:'Module 9', scenes:[
title('Module 9', 'Food Safety', '', "How to keep germs off your plate."),
sc('orange', `<rect x="170" y="40" width="60" height="220" rx="30" fill="#f4efe2"/><rect x="180" y="110" width="40" height="110" fill="#e5533d" opacity=".85"/>${T(260, 110, '140 °F', '#fff', 'vl')}${T(260, 222, '40 °F', '#fff', 'vl')}${pop(1, pill(90, 165, 'DANGER ZONE', '#e5533d', '#fff'))}${[0, 1, 2].map(i => pop(1.6 + i * .3, I.germ(100 + i * 30, 215, .5))).join('')}${pop(2.6, pill(300, 280, 'max 2 hours', '#f2c94c'))}`, "Bacteria grow fastest between 40 and 140 degrees Fahrenheit. Do not leave food in the danger zone for more than 2 hours.", 10),
S.pairs('teal', 'Safe cooking temps', [['Poultry, leftovers', '165 °F'], ['Ground meat', '160 °F'], ['Steak, fish', '145 °F']], "Cook chicken and leftovers to 165, ground meat to 160, and steaks and fish to 145 degrees. Use a thermometer."),
S.steps('green', '4 steps to food safety', ['Clean', 'Separate', 'Cook', 'Chill'], "The 4 steps: clean your hands and surfaces, separate raw meat, cook to the right temperature, and chill food fast."),
S.pairs('navy', 'Common germs', [['Salmonella', 'raw chicken, eggs'], ['E. coli', 'undercooked beef'], ['Listeria', 'deli meat, soft cheese'], ['Botulism', 'home-canned, honey <1'], ['Norovirus', 'shellfish, sick people']], "Salmonella comes from raw chicken and eggs, E. coli from undercooked beef, Listeria from deli meats, botulism from home-canned food and honey for babies.", 12),
S.pairs('purple', 'Food help programs', [['SNAP', 'money for food'], ['WIC', 'moms + kids under 5'], ['NSLP', 'school lunch'], ['Meals on Wheels', 'homebound adults 60+']], "SNAP gives money for food. WIC helps pregnant women and kids under 5. NSLP gives school lunch. Meals on Wheels delivers meals to older adults.")
]};

V.life = {title:'Nutrition Across the Lifespan', mod:'Module 10', scenes:[
title('Module 10', 'Across', 'the Lifespan', "Nutrition needs change from pregnancy to old age."),
S.bars('pink', 'Extra calories in pregnancy', [['1st trim.', 1, '#cdb8f5', '+0'], ['2nd trim.', 340, '#f0a493', '+340'], ['3rd trim.', 450, '#e5533d', '+450'], ['Breastfeeding', 500, '#f2c94c', '+500']], "No extra calories in the first trimester, plus 340 in the second, plus 450 in the third, and about plus 500 while breastfeeding.", 10),
S.list('purple', 'Pregnancy must-knows', [['First trimester = organs form', '#f2c94c', 'baby'], ['Folic acid → no neural tube defects', '#8fc45a', 'pill'], ['NO alcohol (FAS)', '#e5533d', 'cross'], ['Pica: check iron and zinc', '#9fd3e6']], "The first trimester is the critical period. Folic acid prevents neural tube defects. No alcohol is safe. Pica can signal low iron or zinc."),
S.big('teal', I.milk(0, 0, 1.6), 'Colostrum', 'first milk: antibodies', "Colostrum, the first milk, is full of antibodies. Exclusive breastfeeding is recommended for 6 months."),
S.list('orange', 'Babies and kids', [['No cow\'s milk as main drink < 1 year', '#f4efe2', 'milk'], ['>700 ml milk → milk anemia', '#f0a493'], ['No bottle in bed (cavities)', '#9fd3e6'], ['New foods one at a time', '#8fc45a']], "Too much cow's milk causes milk anemia. Sleeping with a bottle causes cavities. Introduce new foods one at a time."),
S.vs('navy', {t:'Older adults', ic:['elder', 1.3], lines:['FEWER calories', 'same or MORE nutrients']}, {t:'Sarcopenia', ic:['steak', 1.2], lines:['muscle loss', 'fix: lifting + protein']}, "Older adults need fewer calories but the same nutrients. Sarcopenia, muscle loss, is fought with strength training and protein.")
]};
})();
