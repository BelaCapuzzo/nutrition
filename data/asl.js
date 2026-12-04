// ASL (American Sign Language) from zero. All content in English.
// Real videos: Dr. Bill Vicars, Lifeprint.com (ASL University), embedded from YouTube. IDs checked by title.
window.SUBJECTS = window.SUBJECTS || {};
window.QBANK = window.QBANK || {};

// ---------- the 26 letters ----------
window.ASL_LETTERS = {
A:'Make a fist. Your thumb rests on the side of your index finger.',
B:'Four fingers straight up and together. Thumb folds across your palm.',
C:'Curve your whole hand into the shape of a C.',
D:'Index finger up. The other fingertips touch your thumb and make a circle.',
E:'Bend all four fingers down. The tips rest on your thumb, which is tucked across the palm.',
F:'Index fingertip touches the thumb tip (a small circle). The other 3 fingers stand up and apart.',
G:'Index finger and thumb point to the side, parallel, with a small gap.',
H:'Index and middle fingers together, pointing to the side. Thumb tucked.',
I:'Pinky up. The other fingers make a fist, thumb across them.',
J:'Make an I, then draw a J in the air with your pinky.',
K:'Index up, middle finger angled out. The thumb touches the middle finger between them.',
L:'Index finger up and thumb out: an L.',
M:'Fold the index, middle and ring fingers over your thumb (3 fingers on top).',
N:'Fold the index and middle fingers over your thumb (2 fingers on top).',
O:'All fingertips curve and touch the thumb tip: an O.',
P:'Make a K, then turn it so the fingers point down.',
Q:'Make a G, then turn it so it points down.',
R:'Cross your middle finger over your index finger.',
S:'Make a fist with your thumb across the front of your fingers.',
T:'Tuck your thumb between your index and middle fingers.',
U:'Index and middle fingers up, held together.',
V:'Index and middle fingers up, spread apart: a V.',
W:'Index, middle and ring fingers up and spread. The thumb holds the pinky down.',
X:'Bend your index finger like a hook. The other fingers make a fist.',
Y:'Thumb and pinky out. The other three fingers fold down.',
Z:'Point your index finger and draw a Z in the air.'
};
window.ASL_LOOKALIKE = [['A','S','T','M','N','E'], ['U','V','R','H','K'], ['G','H','Q','P'], ['D','F','O'], ['I','J','Y'], ['X','D','L']];

// ---------- the signs ----------
// hs: handshape (a letter = picture, or 5, 1, flat, bent, claw, ILY, open8, flatO)
// loc: where the hand goes on the animated signer. mov: the movement. two: 'sym' (both hands do it) or a base-hand handshape.
// yt: YouTube video from Lifeprint. ytt: the video's title when it shows the sign inside a sentence. lp: Lifeprint page.
window.ASL_SIGNS = {
'HELLO':{hs:'flat', loc:'temple', mov:'out', lp:'h/hello', how:['Flat hand, palm out.', 'Start at the side of your forehead.', 'Move it out and away, like a small salute.']},
'BYE':{hs:'flat', loc:'shoulder', mov:'fold', yt:'4e14uNAn2Ao', lp:'g/goodbye', how:['Open hand, palm out.', 'At shoulder height.', 'Fold the fingers down and up a few times, like waving bye.']},
'ME':{hs:'1', loc:'chest', mov:'tap', lp:'m/me', how:['Index finger.', 'Point to the middle of your own chest.', 'A small tap.']},
'YOU':{hs:'1', loc:'front', mov:'fwd', yt:'JyB2t9Gkzos', lp:'y/you', how:['Index finger.', 'In front of you.', 'Point at the person you mean.']},
'NAME':{hs:'H', loc:'front', mov:'tap', two:'H', yt:'GbeC9TFuSX4', lp:'n/name', how:['H hand on both hands.', 'In front of your body, making an X.', 'Tap the top H on the bottom H twice.']},
'WHAT':{hs:'5', loc:'front', mov:'shake', two:'sym', face:'wh', yt:'bnnE_k7BYOI', lp:'w/what', how:['Both hands open (5), palms up.', 'In front of you, shoulders up a little.', 'Small shake out to the sides.', 'Face: eyebrows DOWN (a wh-question).']},
'NICE':{hs:'flat', loc:'front', mov:'slide', two:'flat', yt:'2PeTh4Ym048', lp:'n/nice', how:['Both hands flat. Bottom hand palm up.', 'In front of you.', 'Slide the top palm across the bottom palm, from wrist to fingers.']},
'MEET':{hs:'1', loc:'front', mov:'together', two:'sym', yt:'FC1R9kyegJY', lp:'m/meet', how:['Both index fingers up.', 'Start apart, in front of you.', 'Bring them together in the middle, like two people meeting.']},
'YES':{hs:'S', loc:'front', mov:'nod', yt:'0usayvOXzHo', lp:'y/yes', how:['S hand (fist).', 'In front of you.', 'Bend the wrist down and up, like a head nodding.']},
'NO':{hs:'noOpen', hs2:'noClose', loc:'front', mov:'snap', yt:'QJXKaOSyl4o', lp:'n/no', how:['Index, middle finger and thumb out.', 'In front of you.', 'Snap the two fingers closed onto the thumb, usually twice.', 'Shake your head a little.']},
'PLEASE':{hs:'flat', loc:'chest', mov:'circle', yt:'rnb9FxPO7is', lp:'p/please', how:['Flat hand on your chest.', 'Center of the chest.', 'Rub in a circle.']},
'THANK-YOU':{hs:'flat', loc:'chin', mov:'fwd', yt:'2W0BDFUjsG0', lp:'t/thankyou', how:['Flat hand.', 'Fingertips start at your chin or lips.', 'Move the hand forward and a little down, toward the person.']},
'SORRY':{hs:'A', loc:'chest', mov:'circle', face:'sorry', lp:'s/sorry', how:['A hand (fist, thumb up the side).', 'On your chest.', 'Rub in small circles.', 'Face: look sorry.']},
'FINE':{hs:'5', loc:'chest', mov:'tap', yt:'YSTnrscx1UY', lp:'f/fine', how:['Open hand (5), fingers spread.', 'Thumb on your chest.', 'Tap the thumb on the chest.']},
'GOOD':{hs:'flat', loc:'chin', mov:'down', two:'flat', yt:'tTDXplV6TKA', lp:'g/good', how:['Flat hand.', 'Fingertips start at your chin.', 'Move it down, palm up, into your other palm.']},
'HAPPY':{hs:'flat', loc:'chest', mov:'brushUp', two:'sym', face:'happy', yt:'ZXHHO_DY6_A', lp:'h/happy', how:['Flat hand(s), palm in.', 'On your chest.', 'Brush up the chest in circles, again and again.', 'Face: happy!']},
'SAD':{hs:'5', loc:'eye', mov:'down', two:'sym', face:'sad', yt:'zfkQYQhrZ6Q', lp:'s/sad', how:['Both open hands (5), palms facing your face.', 'In front of your face.', 'Pull them down the face.', 'Face: sad, head a bit down.']},
'TIRED':{hs:'bent', loc:'chestR', mov:'droop', two:'sym', face:'sad', yt:'iZ6EeQqzZl0', lp:'t/tired', how:['Both bent hands, fingertips on your chest.', 'Upper chest, near the shoulders.', 'Let the hands roll down (droop), like you have no energy.']},
'LIKE':{hs:'open8', hs2:'8', loc:'chest', mov:'fwd', yt:'8uIg8r1awC4', lp:'l/like', how:['Thumb and middle finger open, near your chest.', 'Center of the chest.', 'Pull forward and close the thumb and middle finger together.']},
'LOVE':{hs:'S', loc:'chest', mov:'hug', two:'sym', yt:'DAZB0eVf5t0', lp:'l/love', how:['Both fists (S).', 'Crossed over your heart.', 'Hold them there, like a hug.']},
'I-LOVE-YOU':{hs:'ILY', loc:'front', mov:'hold', lp:'i/iloveyou', how:['Thumb, index and pinky out. Middle and ring fingers down.', 'In front of you, palm out.', 'Hold it (or shake a tiny bit).']},
'WHO':{hs:'L', loc:'chin', mov:'wiggle', face:'wh', yt:'wKl26BsEAoc', lp:'w/who', how:['L hand.', 'Thumb tip on your chin.', 'Bend the index finger twice.', 'Face: eyebrows DOWN.']},
'WHERE':{hs:'1', loc:'front', mov:'wave', face:'wh', yt:'HS0SXS-GHYY', lp:'w/where', how:['Index finger up.', 'In front of you.', 'Shake it side to side from the wrist.', 'Face: eyebrows DOWN.']},
'WHEN':{hs:'1', loc:'front', mov:'circleTap', two:'1', face:'wh', yt:'YWxvqP__qos', lp:'w/when', how:['Both index fingers.', 'Bottom finger points up, in front of you.', 'Circle the top finger around it, then touch the tips.', 'Face: eyebrows DOWN.']},
'WHY':{hs:'flat', hs2:'Y', loc:'forehead', mov:'out', face:'wh', yt:'K0yp2v6Atxs', lp:'w/why', how:['Fingertips start at your forehead.', 'Side of the forehead.', 'Pull away and change into a Y hand.', 'Face: eyebrows DOWN.']},
'HOW':{hs:'bent', loc:'front', mov:'roll', two:'sym', face:'wh', yt:'BaPzB4Xsq9Y', lp:'h/how', how:['Both bent hands, knuckles together, palms down.', 'In front of your chest.', 'Roll the hands forward until the palms face up.', 'Face: eyebrows DOWN.']},
'UNDERSTAND':{hs:'S', hs2:'1', loc:'temple', mov:'flick', yt:'5N10dIavSYc', lp:'u/understand', how:['Fist with the index finger held by the thumb.', 'Next to your forehead.', 'Flick the index finger up.']},
'DEAF':{hs:'1', loc:'ear', mov:'deaf', yt:'zW8cpOVeKZ4', ytt:'DEAF YOU?', lp:'d/deaf', how:['Index finger.', 'Touch near your ear,', 'then near the corner of your mouth.']},
'HEARING':{hs:'1', loc:'mouth', mov:'circle', yt:'o8jWmf65mTQ', lp:'h/hearing', how:['Index finger, sideways.', 'In front of your mouth.', 'Small forward circles, like words rolling out.']},
'LEARN':{hs:'5', hs2:'flatO', loc:'front', mov:'learn', two:'flat', yt:'78mzpzvN9tc', lp:'l/learn', how:['Bottom hand flat, palm up.', 'Top hand grabs from the palm (closes into a flat O)', 'and moves up to your forehead, like putting knowledge in your head.']},
'SIGN':{hs:'1', loc:'front', mov:'roll', two:'sym', yt:'TRLHLtgHyzo', lp:'s/sign', how:['Both index fingers.', 'In front of your chest.', 'Circle them toward you, one after the other (like a bike pedal).']},
'AGAIN':{hs:'bent', loc:'front', mov:'flipTap', two:'flat', yt:'wTNv94AY-yE', lp:'a/again', how:['Top hand bent. Bottom hand flat, palm up.', 'In front of you.', 'Flip the bent hand over and tap its fingertips into the palm.']},
'SLOW':{hs:'flat', loc:'front', mov:'slow', two:'flat', yt:'6ky6oywprZ4', lp:'s/slow', how:['Top hand flat on the back of the other hand.', 'In front of you.', 'Slide it slowly up toward the wrist.']},
'MOM':{hs:'5', loc:'chin', mov:'tap', yt:'DHl2-NT3mIM', lp:'m/mom', how:['Open hand (5).', 'Thumb on your CHIN.', 'Tap the chin.']},
'DAD':{hs:'5', loc:'forehead', mov:'tap', yt:'1Vllc4F5ic0', lp:'d/dad', how:['Open hand (5).', 'Thumb on your FOREHEAD.', 'Tap the forehead.']},
'BROTHER':{hs:'L', hs2:'1', loc:'forehead', mov:'downTo', two:'1', lp:'b/brosis', how:['Start with an L hand at the FOREHEAD.', 'Move it down onto the other index finger,', 'ending as two index fingers side by side.']},
'SISTER':{hs:'L', hs2:'1', loc:'jaw', mov:'downTo', two:'1', lp:'b/brosis', how:['Start with an L hand at the JAW (chin area).', 'Move it down onto the other index finger,', 'ending as two index fingers side by side.']},
'BABY':{hs:'flat', loc:'front', mov:'rock', two:'sym', yt:'UdYuyDhyzfI', ytt:'YOU HAVE BABY?', lp:'b/baby', how:['Both arms, one resting on the other.', 'In front of your body.', 'Rock them side to side, like holding a baby.']},
'GRANDMA':{hs:'5', loc:'chin', mov:'arc', yt:'2JCOsxMj6u4', lp:'g/grandma', how:['Open hand (5).', 'Thumb starts on your CHIN.', 'Move forward in two small hops (MOM + one more generation).']},
'GRANDPA':{hs:'5', loc:'forehead', mov:'arc', yt:'D8OW3lFL_54', lp:'g/grandpa', how:['Open hand (5).', 'Thumb starts on your FOREHEAD.', 'Move forward in two small hops (DAD + one more generation).']},
'FAMILY':{hs:'F', loc:'front', mov:'family', two:'sym', yt:'SxrxUgeTt00', lp:'f/family', how:['Both F hands, palms out, thumbs touching.', 'In front of you.', 'Draw a circle out and around until the pinkies touch, like a family around a table.']},
'FRIEND':{hs:'X', loc:'front', mov:'hook', two:'X', yt:'6RRmIyhkMx0', lp:'f/friend', how:['Both index fingers bent like hooks (X).', 'In front of you.', 'Hook them together, then flip and hook them again.']},
'MARRY':{hs:'C', loc:'front', mov:'clasp', two:'C', yt:'0zRYKjeOM-4', lp:'m/marriage', how:['Both hands curved (C).', 'In front of you.', 'Bring the top hand down to clasp the bottom hand.']},
'EAT':{hs:'flatO', loc:'mouth', mov:'tap', yt:'UN35zGy_MNM', ytt:'PAST NIGHT MY FAMILY ATE POPCORN, WATCH MOVIE', lp:'e/eat', how:['Flat O hand (fingertips together).', 'At your mouth.', 'Tap toward the mouth a few times, like putting food in.']},
'DRINK':{hs:'C', loc:'mouth', mov:'tilt', yt:'LqJM7wcUixQ', lp:'d/drink', how:['C hand, like holding a cup.', 'Near your mouth.', 'Tip it toward your mouth, like drinking.']},
'WATER':{hs:'W', loc:'chin', mov:'tap', yt:'-SdOfxGhb0A', lp:'w/water', how:['W hand.', 'Index finger at your mouth or chin.', 'Tap twice.']},
'MILK':{hs:'C', hs2:'S', loc:'front', mov:'squeeze', yt:'quk_XoRtZWk', lp:'m/milk', how:['C hand.', 'In front of you.', 'Squeeze into an S, twice, like milking a cow.']},
'COOKIE':{hs:'C', loc:'front', mov:'twist', two:'flat', yt:'6JW3ODCZkBQ', lp:'c/cookie', how:['Top hand like a cookie cutter (claw C). Bottom hand flat, palm up.', 'In front of you.', 'Touch the palm, twist, touch again.']},
'PIZZA':{hs:'P', loc:'front', mov:'zig', yt:'3gjen_aN79M', ytt:'PIZZA, YOU LIKE WHAT-KIND?', lp:'p/pizza', how:['P hand.', 'In front of you.', 'Draw a Z in the air (P + Z = pizza).']},
'MORE':{hs:'flatO', loc:'front', mov:'together', two:'sym', yt:'fVkzBbQ-whs', ytt:'WANT MORE CHILDREN YOU?', lp:'m/more', how:['Both flat O hands.', 'In front of you.', 'Tap the fingertips together, usually twice.']},
'FINISH':{hs:'5', loc:'front', mov:'twist', two:'sym', yt:'7xQE2N0z7gM', lp:'f/finish', how:['Both open hands (5), palms toward you.', 'In front of your chest.', 'Twist quickly so the palms face out.']},
'WANT':{hs:'5', hs2:'claw', loc:'front', mov:'pull', two:'sym', yt:'IRUlCZ9jRjM', lp:'w/want', how:['Both open hands, palms up.', 'In front of you.', 'Pull them toward you while the fingers curl into claws.']},
'HELP':{hs:'A', loc:'front', mov:'lift', two:'flat', yt:'n8n93SQj5u8', ytt:'YOUR MOM HELP-you LEARN READ?', lp:'h/help', how:['A hand (thumb up) sitting on your flat palm.', 'In front of you.', 'Lift both hands up together.']},
'WORK':{hs:'S', loc:'front', mov:'tap', two:'S', yt:'mJrUYRjvrew', lp:'w/work', how:['Both S hands (fists), palms down.', 'In front of you.', 'Tap the top wrist on the bottom wrist twice.']},
'SCHOOL':{hs:'flat', loc:'front', mov:'tap', two:'flat', yt:'vuE3RN10AGA', lp:'s/school', how:['Both hands flat.', 'In front of you.', 'Clap the top hand on the bottom palm twice (a teacher clapping).']},
'HOME':{hs:'flatO', loc:'cheek', mov:'home', yt:'WSHD1XX7kWk', lp:'h/home', how:['Flat O hand.', 'Touch near the corner of your mouth,', 'then touch higher on the cheek.']}
};
// Short sentences in real Lifeprint videos (title checked)
window.ASL_SENT_VIDEOS = [
['0Ld1ohqaQZ0', 'YOUR MOM NAME WHAT?', "What is your mom's name?"],
['AjTULqqrJ6E', 'ME THIRSTY, WATER WHERE?', 'I am thirsty. Where is the water?'],
['V0AX0aVR2QY', 'YOU FEEL HAPPY WHEN?', 'When do you feel happy?'],
['heVTW46m6YY', 'YOUR FATHER, HOW-MANY SONS?', 'How many sons does your father have?'],
['oKIZ8Mt7iAw', 'YOUR FAVORITE FOOD WHAT?', 'What is your favorite food?'],
['_90JOGT0vfs', "don't-UNDERSTAND", 'I do not understand.'],
['z5AF2vmiquw', 'YOUR FAMILY SIGN ASL WHO?', 'Who in your family signs ASL?'],
['zW8cpOVeKZ4', 'DEAF YOU?', 'Are you Deaf?'],
['UdYuyDhyzfI', 'YOU HAVE BABY?', 'Do you have a baby?']
];

const L = (s) => s.split('');
window.SUBJECTS.asl = {
name:'ASL', code:'American Sign Language', c:'#f7b267', asl:true,
units:[
{id:'a1', name:'Fingerspelling A to I', mod:'Alphabet · Part 1', art:'hand', c:'#f7b267', letters:L('ABCDEFGHI'),
learn:[
{h:'What is ASL?', t:"ASL (American Sign Language) is a full language, with its own grammar. It is not English on the hands.\nIt uses 5 parts: handshape, where the hand is, movement, palm direction, and your FACE.\nFingerspelling = spelling a word letter by letter. You use it for names and for words with no sign."},
{h:'How to fingerspell', t:"Hold your hand near your shoulder, palm facing out.\nKeep the hand in one place. Do not bounce on every letter.\nSay nothing with your mouth. Focus on the hand."},
{t:'mc', q:'Fingerspelling is used mostly for:', o:['Names and words with no sign', 'Every word in a sentence', 'Only numbers'], a:0, e:'Most words have a sign. You spell names and words that do not have one.'}
],
cards:[], games:[{type:'match', title:'Letter tips A–I', pairs:[['A','Fist, thumb at the side'],['B','Fingers up, thumb across'],['C','Curved like a C'],['E','Fingertips rest on thumb'],['F','Circle + 3 fingers up'],['I','Pinky up'],['G','Points sideways, gap'],['H','2 fingers sideways'],['D','Index up + circle']]}]},
{id:'a2', name:'Fingerspelling J to R', mod:'Alphabet · Part 2', art:'hand', c:'#f4a259', letters:L('JKLMNOPQR'),
learn:[
{h:'Letters that move', t:"Most letters stay still. Only J and Z move.\nJ: make an I and draw a J with your pinky.\nZ (next unit): draw a Z with your index finger."},
{h:'M or N?', t:"Count the fingers on top of your thumb.\nM = 3 fingers over the thumb.\nN = 2 fingers over the thumb."},
{t:'mc', q:'Which letter has 2 fingers over the thumb?', o:['N', 'M', 'T'], a:0, e:'N = 2 fingers, M = 3 fingers, T = thumb between index and middle.'}
],
cards:[], games:[{type:'match', title:'Letter tips J–R', pairs:[['J','I + draw a J'],['K','Index up, middle out'],['L','Index up, thumb out'],['M','3 fingers over thumb'],['N','2 fingers over thumb'],['O','Tips touch the thumb'],['P','K pointing down'],['Q','G pointing down'],['R','Fingers crossed']]}]},
{id:'a3', name:'Fingerspelling S to Z', mod:'Alphabet · Part 3', art:'hand', c:'#f28f3b', letters:L('STUVWXYZ'),
learn:[
{h:'A, S or T?', t:"These 3 are all fists. Look at the thumb.\nA = thumb on the SIDE.\nS = thumb across the FRONT.\nT = thumb tucked BETWEEN index and middle fingers."},
{h:'U, V or R?', t:"U = 2 fingers up, together.\nV = 2 fingers up, apart.\nR = 2 fingers up, crossed."},
{h:'Double letters', t:"For a double letter (the LL in BELLA, the SS in MISS), slide the hand a little to the side, or do a small bounce."},
{t:'mc', q:'Which letter has the thumb tucked between the index and middle fingers?', o:['T', 'S', 'A'], a:0, e:'T hides the thumb between the first 2 fingers.'}
],
cards:[], games:[{type:'match', title:'Letter tips S–Z', pairs:[['S','Thumb across the fist'],['T','Thumb between 2 fingers'],['U','2 fingers together'],['V','2 fingers apart'],['W','3 fingers up'],['X','Index like a hook'],['Y','Thumb and pinky out'],['Z','Draw a Z']]}]},
{id:'a4', name:'Hello, me and you', mod:'Signs · Part 1', art:'hand', c:'#7fc98f', signs:['HELLO','BYE','ME','YOU','NAME','WHAT','NICE','MEET','YES','NO'],
sent:[['ME NAME ___', 'B-E-L-A', 'My name is Bela.'], ['YOUR NAME ___?', 'WHAT', 'What is your name?'], ['NICE ___ YOU', 'MEET', 'Nice to meet you.'], ['___, ME NAME L-U-C-A-S', 'HELLO', 'Hello, my name is Lucas.'], ['NICE MEET ___', 'YOU', 'Nice to meet you.']],
learn:[
{h:'Word order is different', t:"ASL does not use little words like am, is, are, a, the.\nEnglish: My name is Bela.  ASL: ME NAME B-E-L-A.\nQuestion words often go at the END: YOUR NAME WHAT?"},
{h:'Writing ASL down', t:"Signs are written in CAPITAL letters. This is called a \"gloss\".\nA dash joins one sign with several English words: THANK-YOU.\nLetters with dashes are fingerspelled: B-E-L-A."},
{t:'mc', q:'How do you sign "My name is Bela" in ASL?', o:['ME NAME B-E-L-A', 'ME IS NAME B-E-L-A', 'NAME IS ME B-E-L-A'], a:0, e:'No "is" in ASL: ME NAME B-E-L-A.'}
],
cards:[], games:[{type:'order', title:'Build the question', q:'Put the ASL signs in order: "What is your name?"', steps:['YOUR', 'NAME', 'WHAT']}]},
{id:'a5', name:'Manners and feelings', mod:'Signs · Part 2', art:'hand', c:'#5fb4a2', signs:['PLEASE','THANK-YOU','SORRY','FINE','GOOD','HAPPY','SAD','TIRED','LIKE','LOVE','I-LOVE-YOU'],
sent:[['HOW YOU? ME ___', 'FINE', 'How are you? I am fine.'], ['ME ___ PIZZA', 'LIKE', 'I like pizza.'], ['WATER, ___', 'PLEASE', 'Water, please.'], ['ME ___, NEED SLEEP', 'TIRED', 'I am tired, I need to sleep.'], ['___ FOR HELP', 'THANK-YOU', 'Thank you for helping.']],
learn:[
{h:'Your face is grammar', t:"In ASL your face is part of the sign.\nHAPPY with a happy face. SAD with a sad face. SORRY with a sorry face.\nThe same sign with a stronger face can mean \"very\": very happy, very tired."},
{h:'I-LOVE-YOU', t:"I-LOVE-YOU is one handshape: thumb, index and pinky out.\nIt mixes the letters I, L and Y."},
{t:'mc', q:'Which letters are mixed in the I-LOVE-YOU handshape?', o:['I, L and Y', 'I, L and V', 'L, O and V'], a:0, e:'Pinky = I, thumb + index = L, thumb + pinky = Y.'}
],
cards:[], games:[{type:'sort', title:'Chest or chin?', q:'Where does the sign start?', groups:['Chest','Chin'], items:[['PLEASE',0],['SORRY',0],['FINE',0],['LOVE',0],['THANK-YOU',1],['GOOD',1],['MOM',1],['WATER',1]]}]},
{id:'a6', name:'Questions and Deaf culture', mod:'Signs · Part 3', art:'hand', c:'#6aa9e9', signs:['WHO','WHERE','WHEN','WHY','HOW','UNDERSTAND','DEAF','HEARING','LEARN','SIGN','AGAIN','SLOW'],
sent:[['ME ___ ASL', 'LEARN', 'I am learning ASL.'], ['YOU ___? ME HEARING', 'DEAF', 'Are you Deaf? I am hearing.'], ['___ PLEASE, SLOW', 'AGAIN', 'Again, please, slowly.'], ['BATHROOM ___?', 'WHERE', 'Where is the bathroom?'], ['ME don\'t-___', 'UNDERSTAND', 'I do not understand.']],
learn:[
{h:'Two kinds of questions', t:"Wh-questions (WHO, WHAT, WHERE, WHEN, WHY, HOW): eyebrows go DOWN.\nYes/no questions (DEAF YOU?): eyebrows go UP and lean in a little.\nWithout the right face, it does not look like a question."},
{h:'Saying "not"', t:"To say not, shake your head while you sign.\nUNDERSTAND + head shake = don't-UNDERSTAND (I do not understand)."},
{h:'Deaf culture', t:"\"Deaf\" with a capital D means a person who is part of the Deaf community and uses ASL.\nTo get attention: tap the shoulder, wave in their view, or flash the lights.\nA name sign is GIVEN to you by Deaf people. You do not make your own."},
{t:'mc', q:'For a yes/no question like DEAF YOU?, your eyebrows go:', o:['Up', 'Down', 'Nowhere, face stays still'], a:0, e:'Yes/no = eyebrows up. Wh-questions = eyebrows down.'}
],
cards:[], games:[{type:'sort', title:'Eyebrows up or down?', q:'Which face goes with this question?', groups:['Eyebrows down','Eyebrows up'], items:[['YOUR NAME WHAT?',0],['BATHROOM WHERE?',0],['WHO YOUR TEACHER?',0],['WHY YOU LEARN ASL?',0],['DEAF YOU?',1],['YOU LIKE PIZZA?',1],['YOU UNDERSTAND?',1],['YOU HEARING?',1]]}]},
{id:'a7', name:'Family', mod:'Signs · Part 4', art:'hand', c:'#e889a8', signs:['MOM','DAD','BROTHER','SISTER','BABY','GRANDMA','GRANDPA','FAMILY','FRIEND','MARRY'],
sent:[['ME HAVE ___ ONE', 'BROTHER', 'I have one brother.'], ['YOUR ___ NAME WHAT?', 'MOM', "What is your mom's name?"], ['ME, L-U-C-A-S, WILL ___', 'MARRY', 'Lucas and I will get married.'], ['MY ___ DEAF', 'GRANDPA', 'My grandpa is Deaf.']],
learn:[
{h:'Forehead vs chin', t:"Family signs follow a pattern.\nMale signs start at the FOREHEAD: DAD, GRANDPA, BROTHER.\nFemale signs start at the CHIN or jaw: MOM, GRANDMA, SISTER."},
{h:'One more generation', t:"GRANDMA = MOM + a forward hop. GRANDPA = DAD + a forward hop.\nThe hop forward means one more generation."},
{t:'mc', q:'Where do male family signs start?', o:['Forehead', 'Chin', 'Chest'], a:0, e:'DAD, GRANDPA and BROTHER all start at the forehead.'}
],
cards:[], games:[{type:'sort', title:'Forehead or chin?', q:'Where does it start?', groups:['Forehead','Chin / jaw'], items:[['DAD',0],['GRANDPA',0],['BROTHER',0],['MOM',1],['GRANDMA',1],['SISTER',1]]}]},
{id:'a8', name:'Food and daily life', mod:'Signs · Part 5', art:'hand', c:'#9ccc65', signs:['EAT','DRINK','WATER','MILK','COOKIE','PIZZA','MORE','FINISH','WANT','HELP','WORK','SCHOOL','HOME'],
sent:[['ME ___ WATER', 'WANT', 'I want water.'], ['YOU ___ EAT?', 'FINISH', 'Did you finish eating?'], ['___ PIZZA, PLEASE', 'MORE', 'More pizza, please.'], ['ME GO ___ NOW', 'HOME', 'I am going home now.'], ['YOU NEED ___?', 'HELP', 'Do you need help?']],
learn:[
{h:'Signs that look like the thing', t:"Many food signs show the action.\nEAT: food going into the mouth. DRINK: a cup tipping. MILK: milking a cow.\nThis makes them easy to remember."},
{h:'FINISH as "already"', t:"FINISH also shows that something already happened.\nYOU FINISH EAT? = Did you already eat?"},
{t:'mc', q:'YOU FINISH EAT? means:', o:['Did you already eat?', 'Do you want to eat?', 'Are you eating now?'], a:0, e:'FINISH before a verb shows the action already happened.'}
],
cards:[], games:[{type:'match', title:'What does it copy?', pairs:[['EAT','Food into the mouth'],['DRINK','A cup tipping'],['MILK','Milking a cow'],['COOKIE','A cookie cutter'],['SCHOOL','A teacher clapping'],['BABY','Rocking a baby']]}]}
],
tf:[
["ASL is English signed word by word.", false, "ASL has its own grammar. ME NAME B-E-L-A has no word for \"is\"."],
["Wh-questions use lowered eyebrows.", true, "WHO, WHAT, WHERE, WHEN, WHY, HOW: eyebrows down."],
["Yes/no questions use lowered eyebrows.", false, "Yes/no questions use RAISED eyebrows."],
["Male family signs start at the forehead.", true, "DAD, GRANDPA, BROTHER."],
["MOM is signed at the forehead.", false, "MOM is at the chin. DAD is at the forehead."],
["You can make up your own name sign.", false, "A name sign is given by the Deaf community."],
["J and Z are letters that move.", true, "J draws a J with the pinky; Z draws a Z with the index finger."],
["M has 3 fingers over the thumb.", true, "M = 3, N = 2."],
["In S, the thumb is on the side of the fist.", false, "That is A. In S the thumb crosses the front."],
["Shaking your head while signing can mean \"not\".", true, "UNDERSTAND + head shake = don't-UNDERSTAND."],
["GRANDMA is MOM plus a forward hop.", true, "The hop means one more generation."],
["Fingerspelling is used for names.", true, "Names and words with no sign are spelled."],
["You should bounce your hand on every letter.", false, "Keep the hand still; only double letters get a small slide or bounce."],
["Your face is part of ASL grammar.", true, "Eyebrows, head shakes and expressions change the meaning."],
["THANK-YOU starts at the chin or lips.", true, "Then the hand moves forward toward the person."],
["The I-LOVE-YOU handshape mixes I, L and Y.", true, "Thumb, index and pinky out."],
["To get a Deaf person's attention you can tap their shoulder.", true, "Or wave where they can see, or flash the lights."],
["In ASL, question words often go at the end.", true, "YOUR NAME WHAT?"],
["NAME uses two H hands.", true, "Tap the top H on the bottom H."],
["U and V are the same letter.", false, "U = fingers together, V = fingers apart."]
],
cases:[
{s:"Someone signs to you: HELLO! YOUR NAME WHAT?", q:"What are they asking?", o:['Your name', 'Your age', 'Where you live'], a:0, e:"YOUR NAME WHAT? = What is your name?"},
{s:"You sign: ME HEARING. ME LEARN ASL.", q:"What did you say?", o:['I am hearing; I am learning ASL', 'I am Deaf; I teach ASL', 'I hear you; I like ASL'], a:0, e:"HEARING = a hearing person. LEARN ASL = learning ASL."},
{s:"A Deaf person signs fast and you are lost.", q:"What can you sign?", o:['AGAIN PLEASE, SLOW', 'FINISH, BYE', 'MORE, FAST'], a:0, e:"AGAIN, PLEASE, SLOW = Please repeat, slowly."},
{s:"Your friend signs: YOU FINISH EAT?", q:"What do they want to know?", o:['If you already ate', 'If you want to eat', 'If food is ready'], a:0, e:"FINISH before EAT means the action already happened."},
{s:"Someone signs DEAF YOU? with eyebrows UP.", q:"What kind of question is this?", o:['A yes/no question', 'A wh-question', 'Not a question'], a:0, e:"Raised eyebrows = yes/no question: Are you Deaf?"},
{s:"Lucas signs: ME, B-E-L-A, WILL MARRY.", q:"What does he mean?", o:['Bela and I will get married', 'Bela is married to me', 'I married Bela last year'], a:0, e:"WILL = future. MARRY = get married."},
{s:"You want to ask where the water is.", q:"Which is correct ASL?", o:['WATER WHERE?', 'WHERE IS THE WATER?', 'WHERE WATER IS?'], a:0, e:"No \"is\" or \"the\"; question word at the end."},
{s:"A Deaf woman is facing away from you and you need her attention.", q:"What is polite?", o:['Tap her shoulder', 'Shout her name', 'Grab her arm'], a:0, e:"Tap the shoulder, wave in her view, or flash the lights."}
]
};

// ---------- quiz banks (correct answer first; the app shuffles) ----------
window.QBANK.asl = {
a1:[
['Which letter is a fist with the thumb on the SIDE?', ['A', 'S', 'E', 'B'], 'A = thumb on the side of the index finger.'],
['Which letter has 4 fingers up and the thumb across the palm?', ['B', 'F', 'D', 'C'], 'B looks like a flat hand with the thumb folded.'],
['Which letter has the index finger up and the other fingertips touching the thumb?', ['D', 'F', 'G', 'I'], 'D: index up, the rest make a circle with the thumb.'],
['Which letter makes a circle with the index and thumb, with 3 fingers up?', ['F', 'D', 'B', 'E'], 'F = the "OK" circle with 3 fingers up.'],
['Which letter has only the pinky up?', ['I', 'A', 'E', 'G'], 'I = pinky up.'],
['Which letter has the fingertips bent down onto the thumb?', ['E', 'A', 'C', 'B'], 'E: all fingers bent, tips resting on the thumb.'],
['Which letter has 2 fingers pointing to the side, together?', ['H', 'G', 'B', 'D'], 'H = index and middle together, sideways.'],
['Which letter has the index and thumb pointing sideways with a gap?', ['G', 'H', 'D', 'C'], 'G = index and thumb parallel, sideways.'],
['Where should your hand be when you fingerspell?', ['Near the shoulder', 'In front of the mouth', 'Down by the waist', 'On top of the head'], 'Near your shoulder, palm out, so people see it and your face.'],
['Which way does your palm face when you fingerspell?', ['Out', 'Toward you', 'Up', 'Down'], 'Palm faces out, toward the person watching.'],
['What is fingerspelling used for?', ['Names', 'Every word', 'Only verbs', 'Only feelings'], 'Names and words that have no sign.'],
['Which letter is shaped like a curve?', ['C', 'B', 'A', 'I'], 'C looks like the letter C.']
],
a2:[
['Which letter moves?', ['J', 'K', 'L', 'M'], 'J draws a J with the pinky. Z also moves.'],
['Which letter is the index up and the thumb out?', ['L', 'K', 'R', 'P'], 'L looks like an L.'],
['M has how many fingers over the thumb?', ['3', '2', '1', '4'], 'M = 3 fingers, N = 2.'],
['N has how many fingers over the thumb?', ['2', '3', '1', '4'], 'N = 2 fingers.'],
['Which letter is a K pointing down?', ['P', 'Q', 'R', 'N'], 'P = K turned to point down.'],
['Which letter is a G pointing down?', ['Q', 'P', 'J', 'L'], 'Q = G turned to point down.'],
['Which letter has the fingers crossed?', ['R', 'K', 'N', 'M'], 'R = middle finger crossed over the index (like "fingers crossed").'],
['In O, the fingertips:', ['Touch the thumb', 'Point straight up', 'Spread out wide', 'Make a tight fist'], 'All fingertips curve to touch the thumb tip.'],
['J starts from which letter?', ['I', 'L', 'J', 'Y'], 'Make an I, then draw the J with the pinky.'],
['Which letter has the index up and the middle finger angled out?', ['K', 'V', 'R', 'U'], 'K: index up, middle out, thumb between.'],
['Which 2 letters point DOWN?', ['P and Q', 'K and G', 'M and N', 'L and R'], 'P and Q are K and G turned down.']
],
a3:[
['Which letter has the thumb across the FRONT of the fist?', ['S', 'A', 'T', 'E'], 'S = thumb across the front.'],
['Which letter tucks the thumb between index and middle?', ['T', 'S', 'A', 'N'], 'T = thumb between the first 2 fingers.'],
['U vs V: in V the fingers are:', ['Apart', 'Together', 'Crossed', 'Bent'], 'V = apart, U = together.'],
['Which letter has 3 fingers up and spread?', ['W', 'V', 'F', 'B'], 'W = index, middle and ring up.'],
['Which letter is the index bent like a hook?', ['X', 'D', 'G', 'T'], 'X = hooked index finger.'],
['Which letter has the thumb and pinky out?', ['Y', 'I', 'L', 'W'], 'Y = thumb and pinky out.'],
['Which letter draws its shape in the air?', ['Z', 'X', 'Y', 'W'], 'Z draws a Z with the index finger.'],
['How do you show a double letter, like LL?', ['A small slide', 'Sign it 2 times', 'Hold it longer', 'Use both hands'], 'Slide a little to the side (or do a small bounce).'],
['Which letter has 2 fingers up and together?', ['U', 'V', 'R', 'H'], 'U = 2 fingers up, together.'],
['A, S and T are all:', ['Fists', 'Open hands', 'Moving letters', 'Pointing down'], 'All 3 are fists. Only the thumb changes.']
],
a4:[
['How do you sign HELLO?', ['Flat hand from forehead, out', 'Fist taps the chin two times', 'Index finger circles the chest', 'Both flat hands clap twice'], 'HELLO looks like a small salute from the forehead.'],
['NAME uses which handshape on both hands?', ['H', 'B', 'S', 'L'], 'Two H hands, the top one taps the bottom one.'],
['Which sign is a fist nodding like a head?', ['YES', 'NO', 'ME', 'BYE'], 'YES = S hand nodding at the wrist.'],
['Which sign snaps 2 fingers onto the thumb?', ['NO', 'YES', 'NAME', 'MEET'], 'NO = index and middle snap closed onto the thumb.'],
['YOUR NAME WHAT? means:', ['What is your name?', 'My name is…', 'Is that your name?', 'Who has a name?'], 'The question word goes at the end.'],
['ME NAME B-E-L-A means:', ['My name is Bela.', 'Is your name Bela?', 'Bela is here.', 'I named Bela.'], 'ASL drops "is".'],
['MEET shows:', ['Two people coming together', 'A person waving goodbye', 'Two hands clapping twice', 'A head nodding up and down'], 'Two index fingers (two people) come together.'],
['NICE is signed by:', ['One palm slides on the other', 'Tapping the chin two times fast', 'Circling a fist on the chest', 'Pointing forward at someone'], 'The top palm slides across the bottom palm.'],
['ME is signed by:', ['Pointing to your chest', 'Pointing at the person', 'Tapping your chin twice', 'Waving near your head'], 'Point to yourself.'],
['How are ASL signs written in English?', ['In CAPITAL letters', 'In small letters', 'In slanted letters', 'With number codes'], 'This is called a gloss: HELLO, THANK-YOU.'],
['WHAT is signed with:', ['Palms up, small shake', 'One fist tapping the chin', 'An L hand on the chin, still', 'Two H hands tapping twice'], 'Both open hands, palms up, eyebrows down.'],
['NICE MEET YOU means:', ['Nice to meet you.', 'Nice to see you again.', 'You are very nice.', 'I want to meet you.'], 'A very common first-meeting phrase.']
],
a5:[
['PLEASE is signed by:', ['Flat hand circling the chest', 'Tapping the chin two times', 'A fist circling on the chest', 'Two flat palms clapping twice'], 'Flat hand rubs a circle on the chest.'],
['SORRY is signed by:', ['A fist circling the chest', 'A flat hand circling the chest', 'Fingertips from the chin out', 'Two fists crossed'], 'SORRY = A hand circles; PLEASE = flat hand circles.'],
['THANK-YOU starts at the:', ['Chin', 'Forehead', 'Chest', 'Shoulder'], 'Fingertips at the chin or lips, then forward.'],
['FINE: the thumb of an open hand touches the:', ['Chest', 'Chin', 'Forehead', 'Cheek'], 'Thumb of a 5 hand on the chest.'],
['LOVE is signed by:', ['Fists crossed over the heart', 'Tapping the chin two times', 'A flat hand circling the chest', 'Pulling hands down the face'], 'Like a hug.'],
['SAD is signed by:', ['Pulling hands down the face', 'Brushing up the chest a lot', 'Crossing fists on the chest', 'Tapping the forehead twice'], 'Hands drop down the face, with a sad face.'],
['HAPPY is signed by:', ['Brushing up the chest', 'Pulling hands down the face', 'Crossing fists on the chest', 'Tapping the chin'], 'Flat hands brush up the chest, with a happy face.'],
['The I-LOVE-YOU handshape has which fingers out?', ['Thumb, index, pinky', 'Index, middle, ring', 'Thumb, middle, ring', 'Index, ring, pinky'], 'Thumb + index + pinky = I, L, Y.'],
['How do you show "very happy"?', ['Bigger sign + face', 'Sign HAPPY 3 times', 'Spell out V-E-R-Y', 'Use your other hand'], 'A stronger face and bigger movement show "very".'],
['ME LIKE PIZZA means:', ['I like pizza.', 'Do you like pizza?', 'I want pizza.', 'I made pizza.'], 'No "do" or "a" in ASL.'],
['TIRED: the hands on the chest:', ['Roll down (droop)', 'Circle up and out', 'Tap two times fast', 'Cross over the heart'], 'The hands droop, like no energy.'],
['GOOD starts at the chin and moves:', ['Down into the palm', 'Up to the forehead', 'Out to the side', 'In a circle'], 'From the chin down, palm up.']
],
a6:[
['For WHO, WHAT, WHERE questions, eyebrows go:', ['Down', 'Up', 'Nowhere', 'One up, one down'], 'Wh-questions = eyebrows down.'],
['For a yes/no question, eyebrows go:', ['Up', 'Down', 'Nowhere', 'One up, one down'], 'Yes/no questions = eyebrows up.'],
['WHERE is signed by:', ['Shaking the index finger', 'Tapping the chin', 'Circling both hands', 'Flicking up near the head'], 'Index finger up, shaking side to side.'],
['WHO starts with which handshape on the chin?', ['L', 'Y', 'S', 'B'], 'Thumb of an L on the chin; the index bends.'],
['UNDERSTAND is a flick near the:', ['Forehead', 'Chin', 'Chest', 'Shoulder'], 'The index finger flicks up near your head.'],
['How do you say "I do not understand"?', ['UNDERSTAND + head shake', 'UNDERSTAND + big smile', 'NO + NO + UNDERSTAND', 'Spell N-O-T and sign it'], 'A head shake makes it negative.'],
['DEAF goes from the ear to the:', ['Mouth', 'Chest', 'Forehead', 'Nose'], 'Index finger touches near the ear, then near the mouth.'],
['HEARING is a small circle in front of the:', ['Mouth', 'Ear', 'Eyes', 'Chest'], 'Like words rolling out of the mouth.'],
['Who gives you a name sign?', ['Deaf people', 'You choose it', 'Your ASL app', 'Your teacher only'], 'Name signs are given by Deaf people.'],
['A polite way to get a Deaf person\'s attention:', ['Tap the shoulder', 'Shout louder', 'Pull the sleeve', 'Clap behind them'], 'Tap the shoulder, wave in view, or flash lights.'],
['AGAIN is signed by:', ['Bent hand flipping into palm', 'Two fists tapping two times', 'A flat hand circling the chest', 'An L hand tapping on the chin'], 'Bent hand flips and taps into the flat palm.'],
['WHY ends with which handshape?', ['Y', 'L', 'S', 'B'], 'From the forehead, out into a Y.'],
['LEARN moves knowledge from the palm to the:', ['Forehead', 'Chest', 'Mouth', 'Shoulder'], 'Grab from the palm and put it in your head.']
],
a7:[
['MOM is signed at the:', ['Chin', 'Forehead', 'Chest', 'Cheek'], 'Thumb of a 5 hand on the chin.'],
['DAD is signed at the:', ['Forehead', 'Chin', 'Chest', 'Shoulder'], 'Thumb of a 5 hand on the forehead.'],
['Male family signs start at the:', ['Forehead', 'Chin', 'Chest', 'Shoulder'], 'DAD, GRANDPA, BROTHER.'],
['Female family signs start at the:', ['Chin', 'Forehead', 'Chest', 'Ear'], 'MOM, GRANDMA, SISTER.'],
['GRANDMA is MOM plus:', ['A forward hop', 'A head shake', 'A tap on the chest', 'An extra letter'], 'The hop forward = one more generation.'],
['BROTHER starts with an L at the forehead and ends:', ['On the other index', 'On the chin, tapping', 'On the chest, circling', 'In a circle in the air'], 'It lands on the other index finger (like SAME).'],
['FAMILY uses which handshape?', ['F', 'B', 'L', 'S'], 'Two F hands draw a circle.'],
['FRIEND is signed by:', ['Hooking the index fingers', 'Clasping both hands tightly', 'Tapping two fists together', 'Rocking both arms side to side'], 'X hands hook together, flip, hook again.'],
['BABY is signed by:', ['Rocking the arms', 'Tapping the chin', 'Hooking the fingers', 'Clasping the hands'], 'Like rocking a baby.'],
['MARRY is signed by:', ['Clasping both hands', 'Hooking the fingers', 'Rocking the arms', 'Crossing the fists'], 'The top hand clasps the bottom hand.'],
['SISTER starts at the:', ['Jaw', 'Forehead', 'Chest', 'Ear'], 'Female sign = chin/jaw area.']
],
a8:[
['EAT is signed with a flat O at the:', ['Mouth', 'Chin', 'Chest', 'Cheek'], 'Like putting food into your mouth.'],
['DRINK looks like:', ['A cup tipping to the mouth', 'Milking a cow with one hand', 'A teacher clapping two times', 'Rocking a baby in your arms'], 'A C hand tips toward the mouth.'],
['WATER uses which letter?', ['W', 'D', 'C', 'B'], 'W hand taps the chin.'],
['MILK: a C hand squeezes into an:', ['S', 'A', 'O', 'E'], 'Like milking a cow.'],
['SCHOOL looks like:', ['A teacher clapping', 'A cup tipping over', 'Milking a cow twice', 'A cookie cutter twist'], 'Clap the hands twice.'],
['COOKIE looks like:', ['A cookie cutter', 'A cup tipping', 'Milking a cow', 'A teacher clapping'], 'Touch, twist, touch on the palm.'],
['PIZZA is P plus:', ['Drawing a Z', 'Drawing an O', 'A tap', 'A circle'], 'P + Z = pizza.'],
['WANT: hands pull toward you and the fingers:', ['Curl into claws', 'Close into fists', 'Spread out flat', 'Point up'], 'Open hands pull in and curl.'],
['YOU FINISH EAT? means:', ['Did you already eat?', 'Do you want to eat now?', 'Are you eating right now?', 'Where do you like to eat?'], 'FINISH = already happened.'],
['HOME touches the cheek:', ['Near the mouth, then higher', 'Once on the chin, then down', 'Near the eye, then on the ear', 'Only on the ear, two times'], 'Flat O touches near the mouth, then higher on the cheek.'],
['WORK is signed by:', ['Tapping wrist on wrist', 'Clapping both palms twice', 'Clasping both hands tightly', 'Tapping the chin two times'], 'S hands; top wrist taps the bottom wrist.'],
['HELP: the thumb-up fist on the palm:', ['Lifts up', 'Moves down', 'Circles', 'Shakes'], 'Both hands lift together, like giving a boost.']
]
};

// flashcards made from the letters and signs
window.SUBJECTS.asl.units.forEach(u => {
  if (u.letters) u.cards = u.letters.map(l => [l, window.ASL_LETTERS[l]]);
  if (u.signs) u.cards = u.signs.map(g => [g, window.ASL_SIGNS[g].how.join(' ')]);
});
