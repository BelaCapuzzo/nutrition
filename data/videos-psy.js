window.VIDEOS = window.VIDEOS || {};
(function () {
const {I, S, title} = window.VS;
const {pop, fade, mv, svg, T, pill, arr, bob, bg} = window.VL;
const V = window.VIDEOS;
const sc = (b, body, cap, d) => ({d: d || 9, cap, svg: () => svg(bg[b] || b, body)});
const people = (n, x0, y, gap, col, s) => Array.from({length:n}, (_, i) => I.person(x0 + i * gap, y, s || .7, col || ['#4fb3d9', '#e5533d', '#8fc45a', '#f2c94c', '#cdb8f5'][i % 5])).join('');

V.d1 = {title:'Developmental Themes', mod:'DEP 2004 · Topic 1', scenes:[
title('DEP 2004', 'Themes and', 'Theories', "How do people change from conception to death?"),
S.timeline('navy', 'The lifespan', [['Prenatal', 'before birth'], ['Infancy', '0–2'], ['Childhood', '2–12'], ['Adolescence', '12–18'], ['Adulthood', '18–65'], ['Late adult', '65+']], "Developmental psychology studies the whole lifespan, in three domains: physical, cognitive and socioemotional.", 10),
S.vs('teal', {t:'Nature', ic:`<g transform="translate(100 112)"><path d="M-20-40q40 20 0 40t0 40" stroke="#f2c94c" stroke-width="5" fill="none"/><path d="M20-40q-40 20 0 40t0 40" stroke="#9fd3e6" stroke-width="5" fill="none"/></g>`, lines:['genes, biology', 'eye color, blood type']}, {t:'Nurture', ic:['house', 1.4], lines:['environment', 'family, culture, school']}, "Nature is your genes. Nurture is your environment. Today we know both work together, and epigenetics links them."),
S.vs('purple', {t:'Continuous', ic:`<g transform="translate(100 112)"><path d="M-50 40L50-40" stroke="#f2c94c" stroke-width="8" stroke-linecap="round"/></g>`, lines:['gradual, like a ramp', 'a tree growing']}, {t:'Discontinuous', ic:`<g transform="translate(300 112)"><path d="M-50 40h25v-27h25v-27h25v-26h25" stroke="#f2c94c" stroke-width="8" fill="none" stroke-linejoin="round"/></g>`, lines:['stages, like stairs', 'Piaget, Erikson']}, "Is development a smooth ramp or a set of stairs? Stage theories like Piaget's and Erikson's see stairs."),
sc('navy', `${[150, 115, 82, 50].map((r, i) => pop(.3 + i * .6, `<circle cx="200" cy="160" r="${r * .85}" fill="${['#34438a', '#5b6bb5', '#7b8fd6', '#9fd3e6'][i]}"/>`)).join('')}${I.baby(200, 160, .7)}${[['Macrosystem: culture', 30], ['Exosystem: parent\'s job', 62], ['Mesosystem: links', 92]].map((t, i) => fade(3 + i * .5, T(200, t[1] + 8, t[0], '#fff', 'vtiny'))).join('')}${fade(4.5, T(200, 222, 'Microsystem: family', '#1b1b2f', 'vtiny'))}`, "Bronfenbrenner: the child sits inside layers. Microsystem is family and school, then the mesosystem, exosystem and macrosystem of culture.", 10),
S.vs('green', {t:'Cross-sectional', ic:`<g transform="translate(100 112)">${I.baby(-40, 0, .6)}${I.teen(0, 0, .6)}${I.elder(40, 0, .6)}</g>`, lines:['different ages', 'at ONE time']}, {t:'Longitudinal', ic:`<g transform="translate(300 112)">${I.baby(-40, 0, .6)}${arr(-22, 0, -8, 0)}${I.teen(10, 0, .6)}${arr(26, 0, 40, 0)}</g>`, lines:['SAME people', 'over many years']}, "Cross-sectional studies compare different ages at one time. Longitudinal studies follow the same people for years.")
]};

V.d2 = {title:'Prenatal Development and Birth', mod:'DEP 2004 · Topic 2', scenes:[
title('DEP 2004', 'Prenatal', 'and Birth', "From one cell to a newborn baby."),
S.timeline('pink', 'Three prenatal periods', [['Germinal', 'weeks 0–2'], ['Embryonic', 'weeks 3–8'], ['Fetal', 'week 9 → birth']], "Germinal: the zygote implants. Embryonic: all organs form. Fetal: the baby grows and matures.", 9),
S.big('navy', I.cross(0, 0, 2.2), 'Teratogens', 'alcohol, smoking, some drugs', "Teratogens harm the unborn baby. The embryonic period, when organs form, is the most dangerous time. No alcohol is safe."),
S.steps('purple', 'Labor', ['Cervix dilates to 10 cm', 'Baby is delivered', 'Placenta comes out'], "Labor has 3 stages. It is triggered by the hormone oxytocin, so a baby can be born even if the mother is in a coma."),
S.pairs('teal', 'Apgar score (1 and 5 min)', [['A', 'Appearance (color)'], ['P', 'Pulse'], ['G', 'Grimace (reflexes)'], ['A', 'Activity (muscle tone)'], ['R', 'Respiration']], "The Apgar score checks the newborn at 1 and 5 minutes. 7 to 10 is normal."),
S.pairs('orange', 'Newborn reflexes', [['Rooting', 'turns toward cheek touch'], ['Moro', 'startle: arms fling out'], ['Babinski', 'toes fan out'], ['Grasp', 'grabs your finger']], "Newborn reflexes: rooting, Moro, Babinski and grasping.")
]};

V.d3 = {title:'Infancy and Toddlerhood', mod:'DEP 2004 · Topic 3', scenes:[
title('DEP 2004', 'Infancy and', 'Toddlerhood', "The fastest growing time of life."),
sc('navy', `${I.brain(110, 130, 1.3)}${[[90, 120], [120, 110], [100, 145], [130, 140], [110, 100], [140, 125]].map((p, i) => pop(.3 + i * .15, `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#f2c94c"/>`)).join('')}${T(110, 210, 'blooming', '#f2c94c', 'vl')}${arr(180, 130, 220, 130)}${I.brain(290, 130, 1.3)}${[[280, 120], [300, 140], [310, 115]].map((p, i) => pop(2 + i * .2, `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#f2c94c"/>`)).join('')}${T(290, 210, 'pruning (2–6)', '#f2c94c', 'vl')}${pop(3, pill(200, 260, 'use it or lose it', '#f4efe2'))}`, "First the brain makes connections very fast: synaptic blooming. Then, from about 2 to 6, it prunes the ones that are not used.", 10),
S.steps('teal', 'Gross motor milestones', ['Holds head up', 'Rolls over', 'Sits', 'Crawls', 'Walks (~12 months)'], "Motor development goes head to toe: head control, rolling, sitting, crawling, then walking around 12 months."),
sc('orange', `${I.baby(120, 150, 1.4)}${pop(.8, `<rect x="230" y="120" width="60" height="50" rx="8" fill="#e5533d"/>`)}<g style="animation:fadeIn .8s 1.8s both"><path d="M215 105h90v75h-90z" fill="#9fd3e6"/></g>${pop(3, I.bubble(200, 60, 200, 'still there!', '#f4efe2'))}${pop(3.8, pill(200, 260, 'object permanence (~8 months)', '#3b1a5c', '#fff'))}`, "In Piaget's sensorimotor stage, babies learn through senses and actions. Around 8 months they get object permanence: hidden things still exist."),
S.pairs('purple', 'Attachment styles', [['Secure', 'consistent care → safe'], ['Anxious', 'inconsistent → clingy'], ['Avoidant', 'distant → self-reliant'], ['Disorganized', 'frightening → confused']], "Attachment styles come from how caregivers respond: secure, anxious, avoidant, or disorganized, also called fearful-avoidant."),
S.vs('teal', {t:'Trust vs mistrust', ic:['baby', 1.4], lines:['0–1 year', 'needs met reliably']}, {t:'Autonomy vs shame', ic:`<g transform="translate(300 112)">${I.baby(0, 0, 1.2)}</g>`, lines:['1–3 years', '"I can do it myself"']}, "Erikson's first stages: trust versus mistrust, then autonomy versus shame and doubt.")
]};

V.d4 = {title:'Early Childhood', mod:'DEP 2004 · Topic 4', scenes:[
title('DEP 2004', 'Early', 'Childhood', "Ages 2 to 6: pretend play and big questions."),
sc('purple', `<g transform="translate(110 150)"><rect x="-30" y="-30" width="60" height="70" rx="6" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="3"/><rect x="-27" y="5" width="54" height="32" fill="#4fb3d9"/></g><g transform="translate(290 150)"><rect x="-16" y="-60" width="32" height="100" rx="6" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="3"/><rect x="-13" y="-20" width="26" height="57" fill="#4fb3d9"/></g>${pop(1.5, I.bubble(290, 60, 160, 'more juice!'))}${pop(2.8, pill(200, 250, 'no conservation yet (preoperational)', '#f4efe2'))}`, "In the preoperational stage, children use symbols but are not logical yet. They think the taller glass has more juice.", 9),
S.big('navy', `${I.person(-50, 0, 1.1, '#4fb3d9')}${pop(1, I.bubble(40, -40, 150, 'she thinks…', '#f2c94c'))}`, 'Theory of mind', 'others have their own thoughts (~4)', "Around age 4, children develop theory of mind: they understand that other people have different thoughts and beliefs."),
S.big('teal', `${I.person(-40, 0, 1.2, '#e5533d')}${I.baby(40, 10, 1)}`, 'Scaffolding', 'help that shrinks as the child learns', "Vygotsky: the zone of proximal development is what a child can do with help. Scaffolding is help that is reduced over time."),
S.pairs('orange', 'Parenting styles', [['Authoritative', 'warm + rules: BEST'], ['Authoritarian', 'strict, cold'], ['Permissive', 'warm, no rules'], ['Uninvolved', 'cold, no rules: worst']], "Baumrind's parenting styles: authoritative is best, authoritarian is strict, permissive has no rules, uninvolved is the worst.")
]};

V.d5 = {title:'Middle Childhood', mod:'DEP 2004 · Topic 5', scenes:[
title('DEP 2004', 'Middle', 'Childhood', "Ages 6 to 12: logic, school and friends."),
S.big('teal', I.book(0, 0, 1.6), 'Concrete operational', 'logic with real things (7–11)', "In the concrete operational stage, children think logically about real things. They understand conservation and reversibility."),
S.big('navy', `${I.teen(0, 0, 1.2)}${pop(1, I.check(50, -40, .8))}`, 'Industry', 'vs inferiority (6–12)', "Erikson: industry versus inferiority. Success at school and sports builds competence."),
S.pairs('purple', "Kohlberg's moral levels", [['Preconventional', 'avoid punishment'], ['Conventional', 'follow rules, be good'], ['Postconventional', 'universal principles']], "Kohlberg's moral development: first avoid punishment, then follow rules, then universal principles. The reason matters, not the answer."),
S.list('orange', 'Learning differences', [['ADHD: attention, hyperactivity', '#f4efe2'], ['Dyslexia: reading', '#f4efe2'], ['Dyscalculia: math', '#f4efe2']], "Learning differences like ADHD, dyslexia and dyscalculia can be helped with early support.")
]};

V.d6 = {title:'Adolescence', mod:'DEP 2004 · Topic 6', scenes:[
title('DEP 2004', 'Adolescence', '', "The teen years: body, brain and identity."),
sc('navy', `${I.brain(200, 140, 2.2)}${pop(1, `<circle cx="210" cy="160" r="20" fill="#e5533d" opacity=".7"/>${T(300, 210, 'limbic: EARLY', '#f0a493', 'vl')}`)}${pop(2.4, `<circle cx="150" cy="120" r="20" fill="#9fd3e6" opacity=".7"/>${T(100, 60, 'prefrontal: ~25', '#9fd3e6', 'vl')}`)}${pop(3.6, pill(200, 265, 'gas pedal before brakes → risk-taking', '#f4efe2'))}`, "The emotional limbic system matures early, but the prefrontal cortex for self-control matures around 25. That is why teens take more risks.", 10),
S.vs('purple', {t:'Imaginary audience', ic:`<g transform="translate(100 112)">${I.teen(0, 0, 1)}${[-40, 40].map(x => I.eye(x, -30, .4)).join('')}</g>`, lines:['"Everyone is', 'watching me!"']}, {t:'Personal fable', ic:`<g transform="translate(300 112)">${I.teen(0, 0, 1)}</g>`, lines:['"Nothing bad', 'will happen to me"']}, "Elkind's adolescent egocentrism: the imaginary audience and the personal fable."),
sc('teal', `<line x1="200" y1="50" x2="200" y2="250" stroke="#fff" stroke-width="3"/><line x1="50" y1="150" x2="350" y2="150" stroke="#fff" stroke-width="3"/>${T(200, 40, 'commitment ↑', '#f2c94c', 'vs')}${T(355, 140, 'exploring →', '#f2c94c', 'vs')}${[['Foreclosure', 120, 100], ['Achievement', 280, 100], ['Diffusion', 120, 205], ['Moratorium', 280, 205]].map((q, i) => pop(.6 + i * .6, pill(q[1], q[2], q[0], ['#f0a493', '#8fc45a', '#9aa59d', '#f2c94c'][i]))).join('')}`, "Marcia's identity statuses: diffusion, foreclosure, moratorium, and achievement, based on exploring and committing.", 10)
]};

V.d7 = {title:'Early Adulthood', mod:'DEP 2004 · Topic 7', scenes:[
title('DEP 2004', 'Early', 'Adulthood', "Ages 18 to 40: love, work and freedom."),
S.big('navy', `${I.person(-30, 0, 1.2, '#f2c94c')}${pop(1, I.bubble(40, -50, 140, 'who am I?'))}`, 'Emerging adulthood', 'Arnett: 18–25, exploring', "Arnett calls ages 18 to 25 emerging adulthood: a time of exploring identity, instability and many possibilities."),
sc('pink', `<path d="M200 50L340 250H60z" fill="none" stroke="#fff" stroke-width="5"/>${pop(.6, pill(200, 45, 'Intimacy', '#f2c94c'))}${pop(1.2, pill(70, 260, 'Passion', '#e5533d', '#fff'))}${pop(1.8, pill(330, 260, 'Commitment', '#9fd3e6'))}${pop(2.8, `${I.heart(200, 180, 1)}${T(200, 230, 'all 3 = consummate', '#fff', 'vl')}`)}`, "Sternberg's triangle of love: intimacy, passion and commitment. All three together is consummate love.", 10),
S.vs('teal', {t:'Intimacy', ic:`<g transform="translate(100 112)">${I.person(-20, 0, .9, '#e5533d')}${I.person(20, 0, .9, '#4fb3d9')}</g>`, lines:['close, committed', 'relationships']}, {t:'Isolation', ic:['person', 1.1, '#9aa59d', 'sad'], lines:['loneliness', '']}, "Erikson's early adulthood stage is intimacy versus isolation.")
]};

V.d8 = {title:'Middle Adulthood', mod:'DEP 2004 · Topic 8', scenes:[
title('DEP 2004', 'Middle', 'Adulthood', "Ages 40 to 65: the best and the busiest time."),
sc('orange', `${I.elder(70, 150, 1.1)}${I.person(200, 150, 1.3, '#e5533d', 'wow')}${I.baby(330, 160, 1)}${arr(170, 150, 100, 150, '#3b1a5c')}${arr(230, 150, 300, 150, '#3b1a5c')}${pop(1.5, pill(200, 250, 'the sandwich generation', '#3b1a5c', '#fff'))}`, "Many middle-aged adults care for their kids and their aging parents at the same time: the sandwich generation."),
S.vs('teal', {t:'Fluid', ic:['clock', 1.4], lines:['solving NEW problems', 'slowly declines']}, {t:'Crystallized', ic:['book', 1.4], lines:['knowledge, vocabulary', 'stays or GROWS']}, "Fluid intelligence, solving new problems fast, slowly declines. Crystallized intelligence, knowledge, stays or grows."),
S.list('purple', 'Myths and facts', [['Midlife crisis: NOT universal', '#f4efe2'], ['Empty nest: often MORE happiness', '#f4efe2'], ['Menopause ~51, presbyopia', '#f4efe2'], ['Generativity vs stagnation', '#f2c94c']], "The midlife crisis is not universal. Many parents are happier after kids leave. Erikson's stage is generativity versus stagnation.")
]};

V.d9 = {title:'Late Adulthood and Dying', mod:'DEP 2004 · Topic 9', scenes:[
title('DEP 2004', 'Late Adulthood', 'Death and Dying', "Aging well, and how we face the end of life."),
S.vs('navy', {t:'Declines', ic:['clock', 1.3], lines:['processing speed', 'working memory']}, {t:'Stays strong', ic:['book', 1.3], lines:['vocabulary, facts', 'skills (procedural)']}, "With age, processing speed slows, but knowledge and skills stay strong. Dementia, like Alzheimer's, is a disease, not normal aging."),
S.big('teal', `${I.elder(-40, 0, 1.1)}${I.person(30, 0, 1, '#e5533d')}${I.heart(0, -60, .6)}`, 'Fewer, closer friends', 'socioemotional selectivity', "Older adults choose fewer but closer relationships, focused on positive emotions."),
S.steps('purple', 'Kübler-Ross: stages of dying', ['Denial', 'Anger', 'Bargaining', 'Depression', 'Acceptance'], "Kübler-Ross described denial, anger, bargaining, depression and acceptance. Not everyone goes through all of them, or in order.", 10),
S.vs('green', {t:'Hospice', ic:['house', 1.4], lines:['comfort at the', 'end of life']}, {t:'Integrity vs despair', ic:['elder', 1.2], lines:['looking back with', 'peace or regret']}, "Hospice gives comfort care at the end of life. Erikson's last stage is integrity versus despair.")
]};

V.p1 = {title:'Social Psychology', mod:'PSY 2012 · Unit 1', scenes:[
title('PSY 2012', 'Social', 'Psychology', "How other people shape what we think and do."),
S.pairs('teal', 'ABC of attitudes', [['Affective', 'feeling: scared of snakes'], ['Behavioral', 'action: avoid tall grass'], ['Cognitive', 'belief: snakes are dangerous']], "Attitudes have three parts: affective feelings, behavioral actions, and cognitive beliefs."),
S.big('navy', `${I.person(0, 0, 1.3, '#4fb3d9', 'sad')}${pop(1, I.bubble(70, -50, 150, 'smoking is bad…'))}`, 'Cognitive dissonance', 'beliefs and actions clash', "Cognitive dissonance, from Festinger, is the discomfort when your actions do not match your beliefs, like smoking while knowing it is harmful."),
S.vs('purple', {t:'Internal', ic:['person', 1.2, '#e5533d'], lines:['"he is lazy"', 'the person']}, {t:'External', ic:['clock', 1.3], lines:['"there was traffic"', 'the situation']}, "When we blame other people's personality and ignore the situation, that is the fundamental attribution error."),
S.pairs('orange', 'Social influence', [['Conformity', 'match the group'], ['Compliance', 'agree to a request'], ['Obedience', 'follow an authority']], "Conformity is matching the group. Compliance is agreeing to a request. Obedience is following an order from an authority."),
sc('navy', `${I.person(200, 210, 1, '#9aa59d', 'sad')}<rect x="170" y="240" width="60" height="10" rx="5" fill="#9aa59d"/>${people(5, 60, 120, 70, null, .75)}${pop(1.5, I.bubble(130, 60, 200, 'someone will help…'))}${pop(3, pill(200, 280, 'more people = LESS help', '#f2c94c'))}`, "The bystander effect: the more people around, the less likely anyone helps, because everyone thinks someone else will.", 10)
]};

V.p2 = {title:'Personality', mod:'PSY 2012 · Unit 2', scenes:[
title('PSY 2012', 'Personality', 'Theories', "What makes you, you?"),
sc('navy', `${pop(.3, `${I.flame(80, 140, 1.1)}${T(80, 210, 'Id', '#f2c94c', 'vl')}${T(80, 232, 'wants it NOW', '#fff', 'vs')}`)}${pop(1.2, `${I.person(200, 130, 1, '#4fb3d9')}${T(200, 210, 'Ego', '#f2c94c', 'vl')}${T(200, 232, 'reality, mediator', '#fff', 'vs')}`)}${pop(2.1, `${I.book(320, 140, 1)}${T(320, 210, 'Superego', '#f2c94c', 'vl')}${T(320, 232, 'morality, guilt', '#fff', 'vs')}`)}`, "Freud: the id wants pleasure now, the superego is your conscience, and the ego is the realistic mediator between them.", 10),
S.pairs('purple', 'Defense mechanisms', [['Repression', 'push memories away'], ['Denial', 'refuse reality'], ['Projection', 'blame others for my feelings'], ['Rationalization', 'false logical excuse'], ['Displacement', 'anger on a safer target']], "Defense mechanisms protect the ego from anxiety: repression, denial, projection, rationalization and displacement.", 11),
S.pairs('teal', 'The Big Five: OCEAN', [['Openness', 'curious, creative'], ['Conscientiousness', 'organized'], ['Extraversion', 'sociable'], ['Agreeableness', 'kind'], ['Neuroticism', 'anxious']], "The Big Five traits by Costa and McCrae spell OCEAN: openness, conscientiousness, extraversion, agreeableness, neuroticism.", 10),
S.vs('orange', {t:'Internal locus', ic:['check', 1.8], lines:['"I studied, so', 'I passed"']}, {t:'External locus', ic:['sun', 1.2], lines:['"I was lucky"', '']}, "Rotter's locus of control: internal means you control outcomes; external means luck or others do."),
S.big('pink', `${I.person(-30, 0, 1.2, '#e5533d')}${I.baby(30, 10, 1)}${I.heart(0, -50, .6)}`, 'Unconditional positive regard', 'Rogers: love without conditions', "Carl Rogers: unconditional positive regard helps a person grow toward self-actualization.")
]};

V.p3 = {title:'Human Development', mod:'PSY 2012 · Unit 3', scenes:[
title('PSY 2012', 'Human', 'Development', "From baby to old age, in one video."),
S.steps('teal', "Piaget's 4 stages", ['Sensorimotor (0–2)', 'Preoperational (2–7)', 'Concrete operational (7–11)', 'Formal operational (11+)'], "Piaget's stages: sensorimotor, preoperational, concrete operational and formal operational."),
S.vs('purple', {t:'Assimilation', ic:['person', 1.1, '#f2c94c'], lines:['cat? "dog!"', 'fit into old schema']}, {t:'Accommodation', ic:['check', 1.6], lines:['"oh, a cat"', 'change the schema']}, "Assimilation fits new information into an old schema. Accommodation changes the schema."),
S.timeline('navy', "Erikson's 8 stages", [['Trust', '0–1'], ['Autonomy', '1–3'], ['Initiative', '3–6'], ['Industry', '6–12'], ['Identity', '12–18'], ['Intimacy', 'young'], ['Generativity', 'middle'], ['Integrity', 'old']], "Erikson's eight stages: trust, autonomy, initiative, industry, identity, intimacy, generativity and integrity.", 12),
S.vs('teal', {t:'Separation anxiety', ic:['baby', 1.3], lines:['caregiver LEAVES', 'peaks 12–18 months']}, {t:'Stranger anxiety', ic:['person', 1.2, '#9aa59d'], lines:['UNFAMILIAR person', '~6–9 months']}, "Separation anxiety: crying when the caregiver leaves. Stranger anxiety: fear of unfamiliar people.")
]};

V.p4 = {title:'Health Psychology', mod:'PSY 2012 · Unit 4', scenes:[
title('PSY 2012', 'Health', 'Psychology', "How stress affects your body and mind."),
S.list('navy', 'Types of stressors', [['Life event: wedding, new job', '#f2c94c'], ['Catastrophe: hurricane', '#e5533d'], ['Daily hassle: traffic, lost keys', '#9fd3e6'], ['Conflict: hard choices', '#cdb8f5']], "Stressors can be life events, catastrophes, daily hassles or conflicts."),
S.pairs('purple', 'Types of conflict', [['Approach-approach', 'two good options'], ['Avoidance-avoidance', 'two bad options'], ['Approach-avoidance', 'one option, good + bad']], "Approach-approach: two good choices. Avoidance-avoidance: two bad ones. Approach-avoidance: one choice with good and bad parts."),
S.steps('teal', 'Appraising stress', ['Primary: threat, challenge or loss?', 'Secondary: what resources do I have?'], "First, primary appraisal: is it a threat, challenge or loss? Then secondary appraisal: what resources do I have to cope?"),
S.vs('orange', {t:'Problem-focused', ic:['book', 1.3], lines:['change the situation', 'make a study plan']}, {t:'Emotion-focused', ic:['heart', 1.4], lines:['manage the feelings', 'meditate, talk']}, "Problem-focused coping changes the situation. Emotion-focused coping manages the feelings when you cannot change it."),
S.big('green', `${I.sun(0, -10, 1.5)}`, 'Post-traumatic growth', 'positive change after hard times', "Post-traumatic growth: some people come out of trauma with new strength and a new appreciation for life.")
]};

V.p5 = {title:'Psychopathology', mod:'PSY 2012 · Unit 5', scenes:[
title('PSY 2012', 'Mental Health', 'Disorders', "How psychologists understand mental health disorders."),
sc('navy', `${[['Biological', 120, 100, '#f0a493'], ['Psychological', 280, 100, '#9fd3e6'], ['Social', 200, 200, '#8fc45a']].map((c, i) => pop(.4 + i * .6, `<circle cx="${c[1]}" cy="${c[2]}" r="75" fill="${c[3]}" opacity=".55"/>${T(c[1], c[2] + (i === 2 ? 30 : -20), c[0], '#1b1b2f', 'vs')}`)).join('')}${pop(2.4, pill(200, 140, 'biopsychosocial', '#f2c94c'))}`, "The biopsychosocial model says disorders come from biological, psychological and social factors together. The DSM gives the diagnostic criteria.", 10),
S.pairs('teal', 'Anxiety disorders', [['Specific phobia', 'one thing: snakes'], ['Agoraphobia', 'crowds, hard to escape'], ['Social anxiety', 'being judged'], ['GAD', 'worry about all, 6+ months'], ['Hoarding', 'cannot throw away']], "Anxiety disorders: specific phobia, agoraphobia, social anxiety, generalized anxiety disorder, and hoarding.", 11),
S.vs('purple', {t:'Obsession', ic:['germ', 1.2], lines:['unwanted THOUGHT', '"germs everywhere"']}, {t:'Compulsion', ic:['drop', 1.3], lines:['repeated ACTION', 'washing hands again']}, "In OCD, the obsession is the unwanted thought and the compulsion is the repeated action that reduces the anxiety."),
S.vs('orange', {t:'Positive symptoms', ic:`<g transform="translate(100 112)">${I.person(0, 0, 1, '#4fb3d9', 'wow')}</g>`, lines:['something ADDED', 'hallucinations, delusions']}, {t:'Negative symptoms', ic:['person', 1.1, '#9aa59d'], lines:['something MISSING', 'flat affect, no motivation']}, "Schizophrenia has positive symptoms, like hallucinations and delusions, and negative symptoms, like flat affect and low motivation."),
S.pairs('navy', 'Other disorders', [['PTSD', 'flashbacks after trauma'], ['Major depression', '2+ weeks low mood'], ['DID', '2+ identities'], ['Antisocial PD', 'no remorse, 18+']], "PTSD follows trauma. Major depression lasts at least 2 weeks. DID has two or more identities. Antisocial personality disorder shows no remorse.")
]};

V.p6 = {title:'Treatment', mod:'PSY 2012 · Unit 6', scenes:[
title('PSY 2012', 'Treatment', '', "How mental health disorders are treated."),
S.vs('navy', {t:'Biomedical', ic:['pill', 1.5], lines:['medication, ECT', 'acts on the brain']}, {t:'Psychotherapy', ic:['couch', 1.3], lines:['talk therapy with', 'a trained professional']}, "Two broad kinds of treatment: biomedical therapy, like medication and ECT, and psychotherapy, which is talk therapy."),
S.pairs('teal', 'Who can prescribe?', [['Psychiatrist (M.D.)', 'YES'], ['Nurse practitioner', 'yes, in many states'], ['Psychologist', 'generally NO'], ['Counselor', 'no']], "Psychiatrists are medical doctors and can prescribe. Psychologists generally cannot."),
S.list('pink', 'Must break confidentiality', [['Risk of harm to self', '#f4efe2', 'cross'], ['Risk of harm to others', '#f4efe2', 'cross'], ['Suspected abuse', '#f4efe2', 'cross'], ['Court order', '#f4efe2', 'book']], "Therapists keep things private, except when there is a risk of harm to self or others, suspected abuse, or a court order."),
S.pairs('purple', 'Types of psychotherapy', [['CBT', 'change distorted thoughts'], ['Psychodynamic', 'unconscious, childhood'], ['Humanistic', 'Rogers: acceptance'], ['Group', 'similar problems together'], ['Family', 'family communication']], "Types of psychotherapy: cognitive-behavioral, psychodynamic, humanistic, group and family therapy.", 11)
]};
})();
