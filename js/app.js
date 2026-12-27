/* Wires the page together: language, text size, the room walk with its caption and detail drawer, and the assistant. */

import { CATEGORIES, INNOVATIONS, ROUTES } from './data.js';
import { L, t, applyStatic, setLang, onLang } from './i18n.js';
import { createWalk, STOPS } from './walk.js';
import { roomSvg } from './rooms.js';
import { createChat } from './chat.js';
import { createDock } from './dock.js';

const $ = (s, el = document) => el.querySelector(s);
const byId = Object.fromEntries(INNOVATIONS.map((i) => [i.id, i]));
const catOf = (id) => CATEGORIES.find((c) => c.id === id);

const ICONS = {
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="m9 20 3-6 3 3v4"/><path d="m6 12 3-4 4 1 3 3h3"/><path d="m12 14-1-5"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

/* ---------- shared bits ---------- */
function badge(route) {
  const el = document.createElement('span');
  el.className = `badge badge--${route}`;
  el.innerHTML = '<span class="badge-dot"></span><span></span>';
  el.lastChild.textContent = L(ROUTES[route].label);
  return el;
}
function priceText(it) {
  if (it.route === 'vitalis') return t('viaVitalis');
  if (!it.price) return t('viaCare');
  const [a, b] = it.price;
  if (!a && !b) return `${t('free')}${it.priceNote ? ` · ${L(it.priceNote)}` : ''}`;
  return `± €${a}${b && b !== a ? `–${b}` : ''}${it.priceNote ? ` ${L(it.priceNote)}` : ''}`;
}

/* ---------- header ---------- */
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
const sizeBtn = $('#textSize');
sizeBtn.addEventListener('click', () => {
  const on = document.documentElement.classList.toggle('large');
  sizeBtn.setAttribute('aria-pressed', String(on));
});

/* version menu: a disclosure with links to the other versions */
const versionBtn = $('.version-btn');
const versionMenu = $('#versionMenu');
function toggleVersions(open) {
  versionBtn.setAttribute('aria-expanded', String(open));
  versionMenu.hidden = !open;
}
versionBtn.addEventListener('click', () => toggleVersions(versionMenu.hidden));
document.addEventListener('click', (e) => { if (!e.target.closest('.version')) toggleVersions(false); });
$('.version').addEventListener('keydown', (e) => { if (e.key === 'Escape' && !versionMenu.hidden) { e.stopPropagation(); toggleVersions(false); versionBtn.focus(); } });

/* ---------- the walk through the rooms ---------- */
const section = $('#huis');
const rail = $('.walk-rail', section);
const caption = $('.walk-caption', section);
let stop = null, stopIndex = -1;

const walk = createWalk(section, {
  onChange: (it, i) => { stop = it; stopIndex = i; renderCaption(); markRail(); },
  onOpen: (id) => openDrawer(id),
});

function markRail() {
  for (const b of rail.children) b.setAttribute('aria-pressed', String(stop?.cat === b.dataset.cat));
}
function renderRail() {
  rail.innerHTML = '';
  for (const c of CATEGORIES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cat-btn';
    b.dataset.cat = c.id;
    b.innerHTML = `${icon(c.icon)}<span></span>`;
    b.lastChild.textContent = L(c.name);
    b.addEventListener('click', () => walk.goTo(walk.firstOf(c.id)));
    rail.appendChild(b);
  }
  markRail();
}

function renderCaption() {
  caption.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'caption-inner';
  if (!stop) {
    box.innerHTML = '<span class="eyebrow"></span><h1></h1><p class="lead"></p><p class="scroll-hint"><span class="mouse" aria-hidden="true"></span><span></span></p>';
    box.querySelector('.eyebrow').textContent = t('mapKicker');
    box.querySelector('h1').textContent = t('mapTitle');
    box.querySelector('.lead').textContent = t('mapLead');
    box.querySelector('.scroll-hint span:last-child').textContent = t('scrollHint');
  } else {
    const c = catOf(stop.cat);
    box.innerHTML = '<p class="kicker"></p><h2></h2><p class="short"></p><div class="caption-row"><span class="price"></span><button type="button" class="btn btn--primary btn--small"></button></div>';
    box.querySelector('.kicker').textContent = `${L(c.room)} · ${L(c.name)} · ${stopIndex + 1} ${t('of')} ${STOPS.length}`;
    box.querySelector('h2').textContent = L(stop.name);
    box.querySelector('.short').textContent = L(stop.short);
    const row = box.querySelector('.caption-row');
    row.prepend(badge(stop.route));
    if (stop.route === 'vitalis') row.querySelector('.price').remove(); // the badge already says it
    else row.querySelector('.price').textContent = priceText(stop);
    const more = row.querySelector('button');
    more.textContent = t('moreInfo');
    const id = stop.id;
    more.addEventListener('click', () => openDrawer(id));
  }
  caption.appendChild(box);
  $('[data-prev]', section).disabled = stopIndex < 0;
  $('[data-next]', section).disabled = stopIndex >= STOPS.length - 1;
}

$('[data-prev]', section).addEventListener('click', () => walk.goTo(stopIndex - 1));
$('[data-next]', section).addEventListener('click', () => walk.goTo(stopIndex + 1));

/* ---------- detail drawer ---------- */
const drawer = $('#drawer');
const drawerBody = $('.drawer-body', drawer);
let lastFocus = null, openId = null;

function openDrawer(id) {
  openId = id;
  lastFocus = document.activeElement;
  renderDetail(byId[id]);
  drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.add('is-open'));
  $('.drawer-close', drawer).focus();
}
function closeDrawer() {
  openId = null;
  drawer.classList.remove('is-open');
  setTimeout(() => { if (!openId) drawer.hidden = true; }, 250);
  lastFocus?.focus?.();
}
drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openId) closeDrawer(); });

function renderDetail(it) {
  const cat = catOf(it.cat);
  drawerBody.innerHTML = `
    <article class="detail">
      <p class="kicker"></p>
      <h2 id="drawerTitle"></h2>
      <div class="detail-badge"></div>
      <p class="detail-short"></p>
      <section class="detail-box"><h3></h3><p class="how"></p></section>
      <dl class="detail-facts"><div><dt></dt><dd class="price-dd"></dd></div><div><dt></dt><dd><a target="_blank" rel="noopener"></a></dd></div></dl>
      <div class="detail-actions"><button type="button" class="btn btn--primary" data-ask></button></div>
    </article>`;
  const d = drawerBody.firstElementChild;
  d.querySelector('.kicker').textContent = `${L(cat.name)} · ${L(cat.room)}`;
  d.querySelector('h2').textContent = L(it.name);
  d.querySelector('.detail-badge').appendChild(badge(it.route));
  d.querySelector('.detail-short').textContent = L(it.short);
  d.querySelector('h3').textContent = t('howToGet');
  d.querySelector('.how').textContent = L(ROUTES[it.route].how);
  const dts = d.querySelectorAll('dt');
  dts[0].textContent = t('price');
  dts[1].textContent = t('source');
  d.querySelector('.price-dd').textContent = priceText(it);
  const a = d.querySelector('a');
  a.href = it.source;
  a.textContent = new URL(it.source).hostname.replace('www.', '');
  const ask = d.querySelector('[data-ask]');
  ask.textContent = t('askAssistant');
  ask.addEventListener('click', () => {
    closeDrawer();
    if (home) location.hash = '#assistent';
    chat.ask(L(it.name));
  });
}

/* ---------- assistant ---------- */
let dock = null; // version 2: the assistant docked at the bottom of the house
const chat = createChat($('#assistent'), {
  priceText,
  badge,
  onShowOnMap: (id) => { dock?.close(); location.hash = `#huis/${id}`; },
  onActivity: () => dock?.open(),
});
if ($('.dock')) dock = createDock($('.dock'), chat, (route) => { document.body.dataset.route = route || ''; });

/* ---------- home: the house card ---------- */
const slides = $('.house-slides');
if (slides) for (const c of CATEGORIES) {
  const d = document.createElement('div');
  d.className = 'house-slide';
  d.dataset.cat = c.id;
  d.innerHTML = roomSvg(c.id);
  slides.appendChild(d);
}
let slide = 0, slideTimer = 0;
function showSlide(i) {
  slide = (i + CATEGORIES.length) % CATEGORIES.length;
  slides.querySelectorAll('.house-slide').forEach((d, k) => d.classList.toggle('is-on', k === slide));
  document.querySelectorAll('.room-item').forEach((d, k) => d.classList.toggle('is-on', k === slide));
}
function autoplay() {
  clearInterval(slideTimer);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) slideTimer = setInterval(() => showSlide(slide + 1), 3500);
}

function renderHouseCard() {
  if (!slides) return;
  const list = $('.room-list');
  list.innerHTML = '';
  CATEGORIES.forEach((c, k) => {
    const n = INNOVATIONS.filter((i) => i.cat === c.id).length;
    const li = document.createElement('li');
    li.innerHTML = `<a class="room-item" data-cat="${c.id}" href="#huis/${c.id}">${icon(c.icon)}<span class="room-text"><strong></strong><small></small></span><span class="room-count"></span></a>`;
    li.querySelector('strong').textContent = L(c.name);
    li.querySelector('small').textContent = L(c.room);
    li.querySelector('.room-count').textContent = n;
    const a = li.firstChild;
    a.addEventListener('mouseenter', () => { showSlide(k); clearInterval(slideTimer); });
    a.addEventListener('focus', () => { showSlide(k); clearInterval(slideTimer); });
    a.addEventListener('mouseleave', autoplay);
    list.appendChild(li);
  });
  const legend = $('.house-legend');
  legend.innerHTML = '';
  for (const r of Object.keys(ROUTES)) legend.appendChild(badge(r));
  showSlide(slide);
}

/* ---------- views: #huis (the house, optionally #huis/<room or innovation>) or the home page.
   Version 2 has no home page: it is always the house. ---------- */
const home = $('#home');
const footer = $('.footer');
function route() {
  const [view, target] = location.hash.slice(1).split('/');
  if (!home && view !== 'huis') return; // v2: only #huis/... moves the walk
  const inHouse = !home || view === 'huis';
  if (home) home.hidden = inHouse;
  if (footer) footer.hidden = inHouse;
  section.hidden = !inHouse;
  document.body.classList.toggle('in-house', inHouse);
  if (inHouse) {
    clearInterval(slideTimer);
    walk.refresh();
    const i = !target ? -1 : byId[target] ? STOPS.findIndex((s) => s.id === target) : walk.firstOf(target);
    walk.goTo(i, false);
  } else if (home) {
    autoplay();
    if (view === 'assistent' && window.matchMedia('(max-width: 1000px)').matches) $('#assistent').scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
window.addEventListener('hashchange', route);

/* ---------- language ---------- */
function renderAll() {
  applyStatic();
  walk.setNames(Object.fromEntries(INNOVATIONS.map((i) => [i.id, L(i.name)])));
  renderRail();
  renderCaption();
  renderHouseCard();
  if (openId) renderDetail(byId[openId]);
}
onLang(() => { renderAll(); chat.relabel(); dock?.relabel(); });
renderAll();
route();
