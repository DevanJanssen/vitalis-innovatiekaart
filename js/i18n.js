/* Interface texts in Dutch and English. Vitalis writes formally ("u"), so the Dutch does too. */

const TEXT = {
  nl: {
    product: 'Innovatiekaart',
    navMap: 'Het huis',
    navChat: 'Assistent',
    largerText: 'Grotere tekst',
    skip: 'Naar hoofdinhoud',

    mapKicker: 'Ontdek wat kan helpen',
    mapTitle: 'Loop door het huis van uw naaste',
    mapLead: 'Scroll door de kamers en ontdek wat het leven makkelijker maakt. Bij elke innovatie ziet u meteen wie het regelt.',
    scrollHint: 'Scroll om door het huis te lopen',
    homeHouseLead: 'Loop kamer voor kamer door het huis en zie welke innovaties het leven makkelijker maken, en wie ze regelt.',
    openHouse: 'Bekijk het huis',
    backHome: 'Terug',
    of: 'van',
    moreInfo: 'Meer informatie',
    close: 'Sluiten',
    prev: 'Vorige innovatie',
    next: 'Volgende innovatie',
    rooms: 'Kamers',
    showOnMap: 'Bekijk in het huis',
    askAssistant: 'Vraag de assistent',
    howToGet: 'Hoe komt u eraan?',
    price: 'Prijsindicatie',
    free: 'gratis',
    viaVitalis: 'Via Vitalis',
    viaCare: 'Via de zorgverlener',
    source: 'Bron',

    chatKicker: 'Liever even vragen?',
    chatTitle: 'Vraag het de assistent',
    chatLead: 'Vertel in uw eigen woorden waar uw naaste moeite mee heeft. Typen of praten mag allebei.',
    placeholder: 'Bijvoorbeeld: mijn moeder vergeet haar medicijnen…',
    send: 'Versturen',
    mic: 'Spreek uw vraag in',
    micStop: 'Stop met luisteren',
    listening: 'Ik luister…',
    voiceMode: 'Spraakgesprek',
    voiceModeOn: 'Spraakgesprek aan',
    readAloud: 'Voorlezen',
    newChat: 'Nieuw gesprek',
    noSpeech: 'Spraakherkenning werkt niet in deze browser. Probeer Chrome of Edge, of typ uw vraag.',
    disclaimer: 'De assistent geeft suggesties, geen medisch advies. Dit is een prototype: wat u typt of zegt wordt niet opgeslagen.',
    footer: 'Prototype voor Vitalis · bronnen: vitalis.nl en Vilans Hulpmiddelenwijzer · prijzen zijn indicaties',
    examples: ['Mijn vader vergeet zijn medicijnen', 'Mijn moeder is bang om te vallen', 'Wat kan ik zelf kopen?', 'Wat regelt Vitalis?', 'Ze voelt zich eenzaam'],
  },
  en: {
    product: 'Innovation map',
    navMap: 'The house',
    navChat: 'Assistant',
    largerText: 'Larger text',
    skip: 'Skip to content',

    mapKicker: 'Discover what can help',
    mapTitle: 'Walk through your loved one\'s home',
    mapLead: 'Scroll through the rooms and discover what makes life easier. Every innovation shows right away who arranges it.',
    scrollHint: 'Scroll to walk through the house',
    homeHouseLead: 'Walk room by room through the house and see which innovations make life easier, and who arranges them.',
    openHouse: 'View the house',
    backHome: 'Back',
    of: 'of',
    moreInfo: 'More information',
    close: 'Close',
    prev: 'Previous innovation',
    next: 'Next innovation',
    rooms: 'Rooms',
    showOnMap: 'Show in the house',
    askAssistant: 'Ask the assistant',
    howToGet: 'How do you get it?',
    price: 'Price indication',
    free: 'free',
    viaVitalis: 'Through Vitalis',
    viaCare: 'Through the caregiver',
    source: 'Source',

    chatKicker: 'Rather just ask?',
    chatTitle: 'Ask the assistant',
    chatLead: 'Tell us in your own words what your loved one struggles with. You can type or talk.',
    placeholder: 'For example: my mother forgets her medication…',
    send: 'Send',
    mic: 'Speak your question',
    micStop: 'Stop listening',
    listening: 'Listening…',
    voiceMode: 'Voice conversation',
    voiceModeOn: 'Voice conversation on',
    readAloud: 'Read aloud',
    newChat: 'New chat',
    noSpeech: 'Speech recognition doesn\'t work in this browser. Try Chrome or Edge, or type your question.',
    disclaimer: 'The assistant gives suggestions, not medical advice. This is a prototype: nothing you type or say is stored.',
    footer: 'Prototype for Vitalis · sources: vitalis.nl and Vilans Hulpmiddelenwijzer · prices are indications',
    examples: ['My father forgets his medication', 'My mother is afraid of falling', 'What can I buy myself?', 'What does Vitalis arrange?', 'She feels lonely'],
  },
};

// Dutch first, like vitalis.nl; the choice is remembered.
let lang = localStorage.getItem('vit-lang') === 'en' ? 'en' : 'nl';

const listeners = new Set();

export const getLang = () => lang;
export const t = (key) => TEXT[lang][key] ?? key;
/** Pick the current language from a { nl, en } object. */
export const L = (obj) => (obj == null ? '' : typeof obj === 'string' ? obj : obj[lang] ?? obj.nl);
export const onLang = (fn) => listeners.add(fn);

export function setLang(next) {
  if (next === lang) return;
  lang = next;
  localStorage.setItem('vit-lang', lang);
  document.documentElement.lang = lang;
  applyStatic();
  listeners.forEach((fn) => fn(lang));
}

/** Fill every element with data-t (text) or data-t-placeholder / data-t-label (attributes). */
export function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-t-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.tPlaceholder); });
  document.querySelectorAll('[data-t-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.tLabel)); el.title = t(el.dataset.tLabel); });
  document.querySelectorAll('[data-lang]').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
}
