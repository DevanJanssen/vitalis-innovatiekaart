/* The assistant: scripted, not real AI. It looks for keywords in what the user types or says
   and answers from the innovation list in data.js. Voice uses the browser's own speech recognition
   and speech output, so nothing leaves the browser except what the browser itself sends for recognition. */

import { CATEGORIES, INNOVATIONS, ROUTES, FAMILY_LIMIT } from './data.js';
import { L, getLang, t } from './i18n.js';

/* ---------- answers ---------- */

const SAY = {
  hello: { nl: 'Goedendag! Ik help u innovaties te vinden die het leven van uw naaste makkelijker maken. Waar heeft hij of zij moeite mee?',
           en: 'Hello! I help you find innovations that make life easier for your loved one. What do they struggle with?' },
  thanks: { nl: 'Graag gedaan. Kan ik nog ergens anders mee helpen?', en: 'You\'re welcome. Can I help with anything else?' },
  medical: { nl: 'Dat is een medische vraag, en die kan ik niet goed beantwoorden. Bespreek dit met het zorgteam of de huisarts van uw naaste. Zij kennen de situatie het best.',
             en: 'That is a medical question, and I can\'t answer it well. Please talk to your loved one\'s care team or GP. They know the situation best.' },
  found: { nl: 'Dit kan helpen:', en: 'This could help:' },
  foundOne: { nl: 'Ik denk dat dit kan helpen:', en: 'I think this could help:' },
  vitalis: { nl: 'Deze innovaties regelt Vitalis zelf. Vraag het zorgteam van uw naaste of ze passen:', en: 'Vitalis arranges these innovations itself. Ask your loved one\'s care team whether they fit:' },
  family: { nl: `Deze kunt u als familie zelf kopen, allemaal onder €${FAMILY_LIMIT}:`, en: `You can buy these yourself as family, all under €${FAMILY_LIMIT}:` },
  caregiver: { nl: 'Voor deze innovaties vraagt u eerst een zorgverlener, ergotherapeut of huisarts. Vaak kan het via de Wmo of de zorgverzekering:', en: 'For these, ask a caregiver, occupational therapist or GP first. Often they can be covered through the Wmo or health insurance:' },
  category: { nl: 'Bij {cat} horen deze innovaties:', en: 'These innovations belong to {cat}:' },
  more: { nl: 'Nog meer dat kan passen:', en: 'More that could fit:' },
  noMore: { nl: 'Dat waren alle suggesties hierover. Kies gerust een thema hieronder.', en: 'Those were all my suggestions on this. Feel free to pick a theme below.' },
  unknown: { nl: 'Dat begrijp ik nog niet helemaal. Kunt u het anders zeggen? Of kies een thema:', en: 'I don\'t quite understand that yet. Could you say it differently? Or pick a theme:' },
  follow: { nl: 'Wilt u er een bekijken op de kaart, of meer weten over wie het regelt?', en: 'Would you like to see one on the map, or know more about who arranges it?' },
  detail: { nl: '{name}: {short} {how}', en: '{name}: {short} {how}' },
  filtered: { nl: 'Dit past bij uw keuze:', en: 'This fits your choice:' },
  noneFiltered: { nl: 'Daarover vond ik niets binnen uw keuze. Zet een filter uit, of vraag het anders.', en: 'I found nothing on that within your choice. Turn a filter off, or ask it differently.' },
};

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

/* Words that say "this is about who arranges it" or "this is a medical question". Both languages, always. */
const INTENTS = {
  hello: /^(hoi|hallo|hey|hi|hello|goedemorgen|goedemiddag|goedenavond|goedendag|dag)\b/,
  thanks: /\b(dank|bedankt|thanks|thank you|thx)\b/,
  more: /^(meer|nog meer|andere|meer opties|more|show more|anything else|other)\b/,
  medical: /\b(diagnose|dosering|dosis verhogen|bijwerking|bijwerkingen|is het ernstig|ziekte|pijn op de borst|side effects?|diagnos\w*|dosage|is it serious|chest pain)\b/,
  vitalis: /\b(regelt vitalis|vitalis regelt|via vitalis|van vitalis|vitalis (al|zelf)|does vitalis|vitalis arrange\w*|vitalis offer\w*|vitalis provide\w*|what does vitalis)\b/,
  family: /\b(zelf kopen|kan ik kopen|kopen|kopen\?|goedkoop|onder (de )?\d+|cadeau|buy|purchase|cheap|affordable|under (€|eur)?\s?\d+|gift)\b/,
  caregiver: /\b(zorgverlener|aanvragen|vergoed\w*|wmo|zorgverzekeraar|ergotherapeut|caregiver|reimburs\w*|insurance|occupational therapist|apply)\b/,
};

const CAT_WORDS = {
  health: ['gezondheid', 'zorg', 'health', 'care'],
  moving: ['bewegen', 'beweging', 'mobiliteit', 'moving', 'movement', 'mobility'],
  safety: ['veiligheid', 'veilig', 'safety', 'safe', 'security'],
  daily: ['dagelijks leven', 'dagelijks', 'contact', 'daily life', 'daily', 'social'],
};

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s€]/g, ' ').replace(/\s+/g, ' ').trim();
const words = (s) => norm(s).split(' ');

/** Score every innovation against the question; best first. */
function match(text) {
  const n = ' ' + norm(text) + ' ';
  const ws = new Set(words(text));
  const scored = INNOVATIONS.map((it) => {
    let score = 0;
    for (const k of it.keywords) {
      const kk = norm(k);
      if (kk.includes(' ') ? n.includes(' ' + kk + ' ') : ws.has(kk)) score += 2;
      else if (kk.length > 4 && [...ws].some((w) => w.length > 4 && (w.startsWith(kk) || kk.startsWith(w)))) score += 1;
    }
    for (const name of [it.name.nl, it.name.en]) {
      const nn = norm(name);
      if (n.includes(' ' + nn + ' ')) score += 6;
      else if (n.trim().length >= 4 && (' ' + nn + ' ').includes(n)) score += 6; // "Medido" → Medido medicijndispenser
    }
    return { it, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.it);
}

/** Decide the reply: { text, items } */
function reply(text, memory) {
  const n = norm(text);
  const say = (k, vars = {}) => fill(L(SAY[k]), vars);

  if (INTENTS.medical.test(n)) return { text: say('medical'), items: [] };
  if (INTENTS.more.test(n) && memory.rest?.length) {
    const items = memory.rest.slice(0, 3);
    memory.rest = memory.rest.slice(3);
    return { text: say('more'), items };
  }
  if (INTENTS.more.test(n)) return { text: say('noMore'), items: [], chips: true };

  for (const route of ['vitalis', 'family', 'caregiver']) {
    if (INTENTS[route].test(n)) {
      // "what can I buy for falling?" → only the family items that match the topic
      const topical = match(text).filter((i) => i.route === route);
      const items = topical.length ? topical : INNOVATIONS.filter((i) => i.route === route);
      return { text: say(route), items };
    }
  }

  const catOf = () => Object.entries(CAT_WORDS).find(([, list]) => list.some((w) => (' ' + n + ' ').includes(' ' + w + ' ')))?.[0];
  const shortCat = n.split(' ').length <= 3 && catOf();
  if (shortCat) {
    const c = CATEGORIES.find((x) => x.id === shortCat);
    return { text: say('category', { cat: L(c.name).toLowerCase() }), items: INNOVATIONS.filter((i) => i.cat === shortCat) };
  }

  const found = match(text);
  if (found.length) {
    if (found.length === 1 || norm(text).split(' ').length <= 3 && INNOVATIONS.some((i) => norm(L(i.name)) === n)) {
      const it = found[0];
      return { text: say('detail', { name: L(it.name), short: L(it.short), how: L(ROUTES[it.route].how) }), items: [it] };
    }
    memory.rest = found.slice(3);
    return { text: say(found.length > 1 ? 'found' : 'foundOne'), items: found.slice(0, 3), follow: true };
  }

  const cat = catOf();
  if (cat) {
    const c = CATEGORIES.find((x) => x.id === cat);
    return { text: say('category', { cat: L(c.name).toLowerCase() }), items: INNOVATIONS.filter((i) => i.cat === cat) };
  }

  if (INTENTS.hello.test(n)) return { text: say('hello'), items: [], chips: true };
  if (INTENTS.thanks.test(n)) return { text: say('thanks'), items: [] };
  return { text: say('unknown'), items: [], chips: true };
}

/* ---------- the chat UI ---------- */

export function createChat(root, { onShowOnMap, priceText, badge, onActivity = () => {} }) {
  const list = root.querySelector('.messages');
  const form = root.querySelector('.composer');
  const input = form.querySelector('input');
  const micBtn = root.querySelector('[data-mic]');
  const speakBtn = root.querySelector('[data-speak]');
  const readAloud = () => speakBtn.getAttribute('aria-pressed') === 'true';
  speakBtn.addEventListener('click', () => {
    speakBtn.setAttribute('aria-pressed', String(!readAloud()));
    if (!readAloud()) stopSpeaking();
  });
  const chipsBox = root.querySelector('.chat-chips');
  const status = root.querySelector('.voice-status');
  const memory = {};
  const filter = { cat: null, route: null }; // version 2's filters: answers only show what fits
  const fits = (it) => (!filter.cat || it.cat === filter.cat) && (!filter.route || it.route === filter.route);

  /* --- messages --- */
  const scroll = () => list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  /* Show an answer from its start: the best match comes first, so a long answer must not scroll past it. */
  const scrollToStart = (el) => list.scrollTo({ top: el.offsetTop - list.firstElementChild.offsetTop, behavior: 'smooth' });
  function userMsg(text) {
    const el = document.createElement('div');
    el.className = 'msg-user';
    el.textContent = text;
    list.appendChild(el);
    scroll();
  }
  function botMsg(text, items = []) {
    const el = document.createElement('div');
    el.className = 'msg-bot';
    el.innerHTML = '<span class="avatar" aria-hidden="true"><svg viewBox="0 0 24 24" class="icon"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span><div class="bubble"><p></p></div>';
    el.querySelector('p').textContent = text;
    if (items.length) {
      const cards = document.createElement('div');
      cards.className = 'chat-cards';
      for (const it of items) cards.appendChild(card(it));
      el.querySelector('.bubble').appendChild(cards);
    }
    list.appendChild(el);
    scrollToStart(el);
    return el;
  }
  function card(it) {
    const c = document.createElement('article');
    c.className = 'chat-card';
    c.innerHTML = `<div class="chat-card-top"></div><h3></h3><p></p><div class="chat-card-foot"><span class="price"></span><button type="button" class="link-btn"></button></div>`;
    c.querySelector('.chat-card-top').appendChild(badge(it.route));
    c.querySelector('h3').textContent = L(it.name);
    c.querySelector('p').textContent = L(it.short);
    if (it.route !== 'vitalis') c.querySelector('.price').textContent = priceText(it); // the badge already says it
    const b = c.querySelector('button');
    b.textContent = t('showOnMap') + ' →';
    b.addEventListener('click', () => onShowOnMap(it.id));
    return c;
  }
  function typing() {
    const el = document.createElement('div');
    el.className = 'msg-bot';
    el.innerHTML = '<span class="avatar" aria-hidden="true"></span><div class="bubble typing"><span></span><span></span><span></span></div>';
    list.appendChild(el);
    scroll();
    return el;
  }

  function renderChips() {
    chipsBox.innerHTML = '';
    for (const ex of t('examples')) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = ex;
      b.addEventListener('click', () => ask(ex));
      chipsBox.appendChild(b);
    }
  }

  let fromVoice = false;
  function ask(text, viaVoice = false) {
    text = text.trim();
    if (!text) return;
    fromVoice = viaVoice;
    stopSpeaking();
    onActivity();
    userMsg(text);
    input.value = '';
    if (window.matchMedia('(pointer: coarse)').matches) {
      input.blur(); // close the on-screen keyboard, it would cover the answer
      if (root.matches('.chat-panel')) list.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
    const dots = typing();
    setTimeout(() => {
      dots.remove();
      const r = reply(text, memory);
      if (r.items.length && (filter.cat || filter.route)) {
        r.items = r.items.filter(fits);
        if (!r.items.length) { r.text = L(SAY.noneFiltered); r.follow = false; }
      }
      const spoken = r.items.length > 1 ? `${r.text} ${r.items.map((i) => L(i.name)).join(', ')}.` : r.text;
      const answer = botMsg(r.text, r.items);
      if (r.follow) { botMsg(L(SAY.follow)); scrollToStart(answer); }
      if (readAloud() || fromVoice) speak(spoken);
    }, 650);
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });

  /* --- speech out --- */
  const synth = window.speechSynthesis;
  function speak(text) {
    if (!synth) return;
    const u = new SpeechSynthesisUtterance(text);
    const code = getLang() === 'nl' ? 'nl' : 'en';
    u.lang = code === 'nl' ? 'nl-NL' : 'en-GB';
    const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(code));
    if (voice) u.voice = voice;
    u.rate = 0.98;
    synth.speak(u);
  }
  function stopSpeaking() { synth?.cancel(); }

  /* --- speech in --- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null, listening = false;
  function setStatus(text) { status.textContent = text; status.hidden = !text; }
  function listen() {
    if (!SR) { setStatus(t('noSpeech')); return; }
    if (listening) return;
    stopSpeaking();
    rec = new SR();
    rec.lang = getLang() === 'nl' ? 'nl-NL' : 'en-GB';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalText = '';
    rec.onresult = (e) => {
      let interim = '';
      for (const r of e.results) (r.isFinal ? (finalText = r[0].transcript) : (interim += r[0].transcript));
      input.value = finalText || interim;
    };
    rec.onerror = (e) => { if (e.error === 'not-allowed') setStatus(t('noSpeech')); };
    rec.onend = () => {
      listening = false;
      micBtn.classList.remove('listening');
      micBtn.setAttribute('aria-label', t('mic'));
      if (status.textContent === t('listening')) setStatus('');
      const said = finalText || input.value;
      if (said.trim()) ask(said, true);
    };
    rec.start();
    listening = true;
    micBtn.classList.add('listening');
    micBtn.setAttribute('aria-label', t('micStop'));
    setStatus(t('listening'));
  }
  function stopListening() { rec?.stop(); }

  micBtn.addEventListener('click', () => (listening ? stopListening() : listen()));

  function reset() {
    list.innerHTML = '';
    memory.rest = null;
    stopSpeaking();
    botMsg(L(SAY.hello));
    renderChips();
  }
  root.querySelector('[data-newchat]').addEventListener('click', reset);
  reset();

  return {
    ask,
    /** Set the filters ({ cat, route }, null = all) and show what fits. */
    setFilter(next) {
      Object.assign(filter, next);
      if (!filter.cat && !filter.route) return;
      onActivity();
      stopSpeaking();
      botMsg(L(SAY.filtered), INNOVATIONS.filter(fits));
    },
    /** Called after a language change: restart in the new language. */
    relabel() { reset(); },
  };
}
