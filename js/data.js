/* All content for the innovation map and the assistant.
   Edit this file to change texts, prices, indicators, positions or keywords.

   route = who arranges the innovation:
     'vitalis'   → Vitalis arranges it (from vitalis.nl/over-ons/innovatie)
     'family'    → the family can buy it themselves, under FAMILY_LIMIT euros
     'caregiver' → ask a caregiver (care team, ergotherapist, GP); often via Wmo or the health insurer
   Prices are indicative estimates (December 2026), not quotes. Check them before showing real users.
   spot = where the dot sits in the room drawing, in pixels of its 1600×1000 canvas (see js/rooms.js). */

export const FAMILY_LIMIT = 100;

const VIT_CARE = 'https://www.vitalis.nl/over-ons/innovatie/bewoners-de-regie-geven';
const VIT_WELL = 'https://www.vitalis.nl/over-ons/innovatie/innovatie-voor-welzijn-gedragsmatige-ondersteuning';
const HMW = 'https://www.hulpmiddelenwijzer.nl/activiteit/';

export const CATEGORIES = [
  { id: 'health', icon: 'heart', name: { nl: 'Gezondheid & zorg', en: 'Health & care' },
    room: { nl: 'Slaapkamer en badkamer', en: 'Bedroom and bathroom' }, color: '#e62832' },
  { id: 'moving', icon: 'walk', name: { nl: 'Bewegen', en: 'Moving' },
    room: { nl: 'Hal en trap', en: 'Hall and stairs' }, color: '#00afa5' },
  { id: 'safety', icon: 'shield', name: { nl: 'Veiligheid', en: 'Safety' },
    room: { nl: 'Entree', en: 'Entrance' }, color: '#fcc300' },
  { id: 'daily', icon: 'chat', name: { nl: 'Dagelijks leven & contact', en: 'Daily life & contact' },
    room: { nl: 'Woonkamer en keuken', en: 'Living room and kitchen' }, color: '#7a5cc4' },
];

export const INNOVATIONS = [
  /* ---------- Gezondheid & zorg ---------- */
  {
    id: 'medido', cat: 'health', route: 'vitalis', spot: [735, 548], source: VIT_CARE,
    name: { nl: 'Medido medicijndispenser', en: 'Medido medication dispenser' },
    short: { nl: 'Geeft op het juiste moment het juiste zakje medicijnen, zodat uw naaste ze zelf kan innemen.',
             en: 'Releases the right bag of medication at the right time, so your loved one can take it themselves.' },
    keywords: ['medicijn', 'medicijnen', 'medicatie', 'pil', 'pillen', 'tablet', 'vergeten', 'vergeet', 'innemen', 'baxter', 'medication', 'medicine', 'pills', 'forget', 'forgets', 'dispenser'],
  },
  {
    id: 'somnox', cat: 'health', route: 'vitalis', spot: [300, 540], source: VIT_WELL,
    name: { nl: 'Somnox slaaprobot', en: 'Somnox sleep robot' },
    short: { nl: 'Een kussen dat een rustige ademhaling nadoet en kalmerende geluiden afspeelt, voor een betere nachtrust.',
             en: 'A cushion that mimics calm breathing and plays soothing sounds, for better sleep.' },
    keywords: ['slapen', 'slaap', 'nacht', 'onrustig', 'onrust', 'piekeren', 'wakker', 'sleep', 'night', 'restless', 'awake', 'calm'],
  },
  {
    id: 'freestyle', cat: 'health', route: 'vitalis', spot: [520, 612], source: VIT_CARE,
    name: { nl: 'Glucosesensor (FreeStyle Libre)', en: 'Glucose sensor (FreeStyle Libre)' },
    short: { nl: 'Een sensor op de bovenarm meet elke minuut de bloedsuiker. Prikken is niet meer nodig.',
             en: 'A sensor on the upper arm measures blood sugar every minute. No more finger pricks.' },
    keywords: ['diabetes', 'suiker', 'bloedsuiker', 'glucose', 'prikken', 'insuline', 'sugar', 'blood', 'insulin'],
  },
  {
    id: 'druppelbril', cat: 'health', route: 'vitalis', spot: [1345, 458], source: VIT_CARE,
    name: { nl: 'Druppelbril', en: 'Eye-drop glasses' },
    short: { nl: 'Een bril die het flesje boven het oog houdt, zodat uw naaste zelf oogdruppels kan indruppelen.',
             en: 'Glasses that hold the bottle above the eye, so your loved one can put in eye drops themselves.' },
    keywords: ['oog', 'ogen', 'oogdruppels', 'oogdruppelen', 'druppelen', 'indruppelen', 'druppels', 'bril', 'eye', 'eyes', 'drops', 'eyedrops', 'glasses'],
  },
  {
    id: 'swash', cat: 'health', route: 'vitalis', spot: [1300, 566], source: VIT_CARE,
    name: { nl: 'Swash washandjes', en: 'Swash wash gloves' },
    short: { nl: 'Voorbevochtigde washandjes met huidvriendelijke lotion. Wassen zonder water en zonder afspoelen.',
             en: 'Pre-moistened wash gloves with a skin-friendly lotion. Washing without water or rinsing.' },
    keywords: ['wassen', 'douchen', 'douche', 'hygiene', 'verzorging', 'huid', 'wash', 'washing', 'shower', 'skin', 'bathe'],
  },
  {
    id: 'helpsoq', cat: 'health', route: 'vitalis', spot: [950, 575], source: VIT_CARE,
    name: { nl: 'Helpsoq', en: 'Helpsoq' },
    short: { nl: 'Een elektrisch hulpmiddel om steunkousen makkelijk aan te trekken, met hulp of zelfstandig.',
             en: 'An electric aid that makes support stockings easy to put on, with help or alone.' },
    keywords: ['steunkousen', 'kousen', 'steunkous', 'aankleden', 'benen', 'compressie', 'stockings', 'socks', 'dressing', 'legs', 'compression'],
  },
  {
    id: 'pillbox', cat: 'health', route: 'family', price: [5, 15], spot: [1120, 598], source: HMW + 'persoonlijke-verzorging/medicijnen-nemen',
    name: { nl: 'Medicijndoos (weekdoos)', en: 'Weekly pill box' },
    short: { nl: 'Een doos met vakjes per dag en moment. U ziet meteen of een pil al is ingenomen.',
             en: 'A box with a compartment per day and time. You see right away whether a pill was taken.' },
    keywords: ['medicijn', 'medicijnen', 'pillen', 'pil', 'overzicht', 'dubbel', 'vergeten', 'pills', 'medication', 'overview', 'forget'],
  },
  {
    id: 'pillpusher', cat: 'health', route: 'family', price: [8, 15], spot: [1450, 460], source: HMW + 'persoonlijke-verzorging/medicijnen-nemen',
    name: { nl: 'Tabletuitdrukker', en: 'Blister pill pusher' },
    short: { nl: 'Drukt pillen makkelijk uit een strip. Handig bij weinig kracht, pijn of trillende handen.',
             en: 'Pushes pills out of a blister strip easily. Helpful with weak, painful or shaking hands.' },
    keywords: ['strip', 'uitdrukken', 'handen', 'kracht', 'trillen', 'reuma', 'pillen', 'blister', 'hands', 'strength', 'shaking', 'pills'],
  },

  /* ---------- Bewegen ---------- */
  {
    id: 'belevenistafel', cat: 'moving', route: 'vitalis', spot: [1060, 592], source: VIT_WELL,
    name: { nl: 'Belevenistafel', en: 'Interactive activity table' },
    short: { nl: 'Een groot interactief tafelscherm met spellen voor beweging, geheugen en samen spelen.',
             en: 'A large interactive table screen with games for movement, memory and playing together.' },
    keywords: ['bewegen', 'spel', 'spelletjes', 'spelen', 'actief', 'samen', 'geheugen', 'verveling', 'move', 'games', 'play', 'active', 'together', 'bored'],
  },
  {
    id: 'rollator', cat: 'moving', route: 'caregiver', price: [100, 400], spot: [800, 560], source: HMW + 'voortbewegen-en-rijden/lopen',
    name: { nl: 'Rollator met 4 wielen', en: 'Four-wheel rollator' },
    short: { nl: 'Steun en stabiliteit bij het lopen, binnen en buiten. Met een zitje om even uit te rusten.',
             en: 'Support and stability when walking, indoors and out. With a seat to take a rest.' },
    keywords: ['lopen', 'wandelen', 'rollator', 'steun', 'evenwicht', 'balans', 'moe', 'walk', 'walking', 'walker', 'support', 'balance', 'tired'],
  },
  {
    id: 'trapleuning', cat: 'moving', route: 'caregiver', price: [100, 300], spot: [390, 350], source: HMW + 'wonen/veilig-wonen/uitglijden-vallen-voorkomen',
    name: { nl: 'Tweede trapleuning', en: 'Second stair rail' },
    short: { nl: 'Extra steun aan beide kanten van de trap, bij minder kracht in de benen of slecht zien.',
             en: 'Extra support on both sides of the stairs, for weaker legs or poor eyesight.' },
    keywords: ['trap', 'trappen', 'trappen lopen', 'traplopen', 'traplift', 'leuning', 'vallen', 'benen', 'stairs', 'stairlift', 'rail', 'handrail', 'fall', 'legs'],
  },
  {
    id: 'trapassistent', cat: 'moving', route: 'caregiver', price: [1500, 3000], spot: [165, 600], source: HMW + 'wonen/veilig-wonen/uitglijden-vallen-voorkomen',
    name: { nl: 'Trapassistent', en: 'Stair assistant' },
    short: { nl: 'Een beugel die met u meeloopt op de trap. Voor wie onzeker is of traplopen zwaar vindt.',
             en: 'A handle that moves with you on the stairs. For people who feel unsure or find stairs heavy.' },
    keywords: ['trap', 'trappen', 'trappen lopen', 'traplopen', 'traplift', 'onzeker', 'bang', 'zwaar', 'stairs', 'stairlift', 'climb', 'unsure', 'afraid'],
  },
  {
    id: 'balansriem', cat: 'moving', route: 'caregiver', price: [800, 1500], spot: [1440, 662], source: HMW + 'voortbewegen-en-rijden/lopen',
    name: { nl: 'Balansriem', en: 'Balance belt' },
    short: { nl: 'Een riem die met trillingen helpt het evenwicht te bewaren en de angst om te vallen vermindert.',
             en: 'A belt that uses vibrations to help keep balance and reduce the fear of falling.' },
    keywords: ['balans', 'evenwicht', 'duizelig', 'vallen', 'angst', 'balance', 'dizzy', 'fall', 'falling', 'fear'],
  },
  {
    id: 'antislipsokken', cat: 'moving', route: 'family', price: [10, 20], spot: [645, 805], source: HMW + 'wonen/veilig-wonen/uitglijden-vallen-voorkomen',
    name: { nl: 'Antislip sokken', en: 'Non-slip socks' },
    short: { nl: 'Huissokken met grip onder de voet, tegen uitglijden. Ook fijn om in te slapen.',
             en: 'House socks with grip under the foot, against slipping. Also nice to sleep in.' },
    keywords: ['uitglijden', 'glad', 'vloer', 'sokken', 'vallen', 'slip', 'slipping', 'floor', 'socks', 'fall'],
  },
  {
    id: 'zuignapgreep', cat: 'moving', route: 'family', price: [20, 40], spot: [1257, 480], source: HMW + 'wonen/veilig-wonen/uitglijden-vallen-voorkomen',
    name: { nl: 'Handgreep met zuignap', en: 'Suction grab bar' },
    short: { nl: 'Houvast bij gaan zitten en opstaan, zonder te boren. Ook tijdelijk te gebruiken.',
             en: 'Something to hold on to when sitting down and standing up, no drilling needed.' },
    keywords: ['opstaan', 'zitten', 'houvast', 'greep', 'beugel', 'badkamer', 'toilet', 'stand', 'grab', 'bar', 'hold', 'bathroom'],
  },

  /* ---------- Veiligheid ---------- */
  {
    id: 'alarmering', cat: 'safety', route: 'caregiver', price: [15, 30], priceNote: { nl: 'per maand', en: 'per month' }, spot: [300, 598], source: HMW + 'communiceren/alarmeren-en-signaleren',
    name: { nl: 'Personenalarmering', en: 'Personal alarm' },
    short: { nl: 'Een knop om de hals of pols. Bij een val of noodgeval wordt er meteen hulp geregeld.',
             en: 'A button worn around the neck or wrist. After a fall or emergency, help is called right away.' },
    keywords: ['alarm', 'noodknop', 'vallen', 'gevallen', 'noodgeval', 'hulp', 'alleen', 'emergency', 'button', 'fall', 'fallen', 'help', 'alone'],
  },
  {
    id: 'dwaaldetectie', cat: 'safety', route: 'caregiver', price: [150, 300], priceNote: { nl: 'plus abonnement', en: 'plus subscription' }, spot: [1180, 450], source: HMW + 'communiceren/alarmeren-en-signaleren',
    name: { nl: 'Dwaaldetectie (GPS)', en: 'Wandering detection (GPS)' },
    short: { nl: 'Een kleine GPS-tracker. Raakt uw naaste de weg kwijt, dan ziet u waar hij of zij is.',
             en: 'A small GPS tracker. If your loved one gets lost, you can see where they are.' },
    keywords: ['dwalen', 'dwaalt', 'weglopen', 'kwijt', 'verdwalen', 'gps', 'zoeken', 'dementie', 'wander', 'wandering', 'lost', 'gps', 'dementia'],
  },
  {
    id: 'bewegingssensor', cat: 'safety', route: 'caregiver', price: null, spot: [1480, 182], source: HMW + 'communiceren/alarmeren-en-signaleren',
    name: { nl: 'Bewegingssensor', en: 'Motion sensor' },
    short: { nl: 'Geeft het zorgteam een melding als iemand \'s nachts uit bed gaat of de kamer verlaat.',
             en: 'Alerts the care team when someone gets out of bed or leaves the room at night.' },
    keywords: ['nacht', 'uit bed', 'bed', 'sensor', 'melding', 'dwalen', 'vallen', 'night', 'out of bed', 'alert', 'wander', 'fall'],
  },
  {
    id: 'heupairbag', cat: 'safety', route: 'caregiver', price: [700, 900], spot: [1430, 628], source: HMW + 'wonen/veilig-wonen/uitglijden-vallen-voorkomen',
    name: { nl: 'Heupairbag', en: 'Hip airbag' },
    short: { nl: 'Een riem die een val herkent en airbags opblaast voordat de heup de grond raakt.',
             en: 'A belt that detects a fall and inflates airbags before the hip hits the ground.' },
    keywords: ['heup', 'vallen', 'val', 'breuk', 'letsel', 'hip', 'fall', 'falling', 'fracture', 'injury'],
  },
  {
    id: 'routeverlichting', cat: 'safety', route: 'family', price: [20, 40], spot: [560, 852], source: HMW + 'wonen/veilig-wonen/uitglijden-vallen-voorkomen',
    name: { nl: 'Routeverlichting', en: 'Night path lights' },
    short: { nl: 'Lampjes met sensor die \'s nachts de weg naar het toilet verlichten. Minder kans op vallen.',
             en: 'Sensor lights that light the way to the toilet at night. Less chance of falling.' },
    keywords: ['licht', 'verlichting', 'nacht', 'donker', 'toilet', 'vallen', 'struikelen', 'light', 'lights', 'night', 'dark', 'toilet', 'trip', 'fall'],
  },
  {
    id: 'deurbel', cat: 'safety', route: 'family', price: [50, 90], spot: [985, 470], source: HMW + 'communiceren/alarmeren-en-signaleren',
    name: { nl: 'Slimme deurbel', en: 'Video doorbell' },
    short: { nl: 'Zie wie er voor de deur staat voordat u opendoet, ook via een app op de telefoon.',
             en: 'See who is at the door before opening, also through an app on the phone.' },
    keywords: ['deur', 'deurbel', 'aanbellen', 'vreemden', 'onbekend', 'oplichting', 'door', 'doorbell', 'strangers', 'scam'],
  },

  /* ---------- Dagelijks leven & contact ---------- */
  {
    id: 'tessa', cat: 'daily', route: 'vitalis', spot: [480, 515], source: VIT_CARE,
    name: { nl: 'Zorgrobot Tessa', en: 'Tessa care robot' },
    short: { nl: 'Een vriendelijk robotje dat met gesproken berichten helpt herinneren: eten, drinken, afspraken, medicijnen.',
             en: 'A friendly little robot that gives spoken reminders: eating, drinking, appointments, medication.' },
    keywords: ['herinneren', 'herinnering', 'vergeten', 'vergeetachtig', 'structuur', 'dag', 'afspraken', 'geheugen', 'dementie', 'remind', 'reminder', 'forget', 'forgetful', 'routine', 'appointments', 'memory', 'dementia'],
  },
  {
    id: 'robotdier', cat: 'daily', route: 'vitalis', spot: [1250, 565], source: VIT_WELL,
    name: { nl: 'Robotdier', en: 'Robot pet' },
    short: { nl: 'Een robotkat of -hond die reageert op aanraking. Geeft rust en gezelschap.',
             en: 'A robot cat or dog that responds to touch. Brings calm and company.' },
    keywords: ['eenzaam', 'eenzaamheid', 'alleen', 'gezelschap', 'onrustig', 'rust', 'dier', 'kat', 'hond', 'lonely', 'loneliness', 'company', 'restless', 'calm', 'pet', 'cat', 'dog'],
  },
  {
    id: 'crdl', cat: 'daily', route: 'vitalis', spot: [1300, 712], source: VIT_WELL,
    name: { nl: 'CRDL', en: 'CRDL' },
    short: { nl: 'Een kastje dat geluid maakt bij aanraking. Zo ontstaat weer contact, ook als praten moeilijk is.',
             en: 'A device that makes sound when you touch each other. It creates contact, even when talking is hard.' },
    keywords: ['contact', 'aanraken', 'aanraking', 'praten', 'dementie', 'communiceren', 'bezoek', 'touch', 'talk', 'talking', 'dementia', 'communicate', 'visit'],
  },
  {
    id: 'kalenderklok', cat: 'daily', route: 'family', price: [60, 90], spot: [780, 278], source: HMW + 'communiceren/tijd-aflezen',
    name: { nl: 'Kalenderklok', en: 'Day calendar clock' },
    short: { nl: 'Een duidelijke klok die laat zien welke dag het is en of het ochtend, middag of avond is.',
             en: 'A clear clock that shows which day it is and whether it is morning, afternoon or evening.' },
    keywords: ['dag', 'datum', 'tijd', 'klok', 'kalender', 'verward', 'dementie', 'ochtend', 'avond', 'day', 'date', 'time', 'clock', 'calendar', 'confused', 'dementia'],
  },
  {
    id: 'beeldbellen', cat: 'daily', route: 'family', price: [0, 0], priceNote: { nl: 'app op een eigen tablet of telefoon', en: 'app on your own tablet or phone' }, spot: [760, 592], source: HMW + 'communiceren/telefoon-gebruiken',
    name: { nl: 'Beeldbellen', en: 'Video calling' },
    short: { nl: 'Elkaar zien en spreken via tablet of telefoon, ook als u niet langs kunt komen.',
             en: 'See and talk to each other on a tablet or phone, even when you can\'t visit.' },
    keywords: ['bellen', 'beeldbellen', 'videobellen', 'contact', 'familie', 'kleinkinderen', 'ver weg', 'eenzaam', 'call', 'video', 'family', 'grandchildren', 'far', 'lonely', 'contact'],
  },
  {
    id: 'seniorentablet', cat: 'daily', route: 'caregiver', price: [300, 600], spot: [930, 592], source: HMW + 'communiceren/telefoon-gebruiken',
    name: { nl: 'Tablet voor milde dementie', en: 'Tablet for mild dementia' },
    short: { nl: 'Een eenvoudige tablet met een paar grote knoppen: foto\'s, muziek en bellen met familie.',
             en: 'A simple tablet with a few big buttons: photos, music and calling family.' },
    keywords: ['tablet', 'foto', 'fotos', 'muziek', 'eenvoudig', 'dementie', 'bellen', 'photos', 'music', 'simple', 'dementia', 'call'],
  },
  {
    id: 'drinkbeker', cat: 'daily', route: 'family', price: [40, 80], spot: [250, 548], source: HMW + 'eten-en-drinken/drinken',
    name: { nl: 'Slimme drinkbeker', en: 'Smart drinking cup' },
    short: { nl: 'Houdt bij hoeveel iemand drinkt en geeft een seintje als het tijd is om te drinken.',
             en: 'Keeps track of how much someone drinks and gives a signal when it\'s time to drink.' },
    keywords: ['drinken', 'vocht', 'uitdroging', 'dorst', 'water', 'beker', 'drink', 'drinking', 'dehydration', 'thirst', 'water', 'cup'],
  },
];

/* Texts that depend on the route (the three indicators). */
export const ROUTES = {
  vitalis: {
    label: { nl: 'Vitalis regelt het', en: 'Vitalis arranges it' },
    how: { nl: 'Vitalis gebruikt dit al. Vraag het zorgteam van uw naaste of het past; Vitalis regelt de rest.',
           en: 'Vitalis already uses this. Ask your loved one\'s care team whether it fits; Vitalis arranges the rest.' },
  },
  family: {
    label: { nl: `Familie kan het kopen · onder €${FAMILY_LIMIT}`, en: `Family can buy it · under €${FAMILY_LIMIT}` },
    how: { nl: 'U kunt dit zelf kopen, bijvoorbeeld bij de drogist, een thuiszorgwinkel of online. Twijfelt u of het past? Vraag het zorgteam.',
           en: 'You can buy this yourself, for example at a pharmacy, a home-care shop or online. Not sure it fits? Ask the care team.' },
  },
  caregiver: {
    label: { nl: 'Vraag een zorgverlener', en: 'Ask a caregiver' },
    how: { nl: 'Bespreek dit eerst met de zorgverlener, ergotherapeut of huisarts. Zij kijken of het past en of het vergoed wordt (bijvoorbeeld via de Wmo of de zorgverzekering).',
           en: 'Talk about this with the caregiver, occupational therapist or GP first. They check whether it fits and whether it is covered (for example through the Wmo or health insurance).' },
  },
};
