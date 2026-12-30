/* The 2D walk: scroll through the rooms of the house. Every innovation is a stop.
   Scrolling moves a camera over the room drawing from stop to stop; between rooms
   the camera walks on into the room while the next one fades in. (Same idea as the
   "walk" in family-roommate.) */

import { CATEGORIES, INNOVATIONS } from './data.js';
import { roomSvg, ROOM_W, ROOM_H } from './rooms.js';

const RATIO = ROOM_W / ROOM_H;
const STEP_VH = 0.7;            // scroll distance per stop, in viewport heights

const lerp = (a, b, f) => a + (b - a) * f;
const ease = (f) => f * f * (3 - 2 * f);

/* Phones and tablets: a bitmap drawing, a camera that glides after the finger, and no braking at every stop. */
const TOUCH = window.matchMedia('(pointer: coarse)').matches;
const FOLLOW_MS = 70;           // how quickly the camera catches up with the finger
const step = TOUCH ? (f) => lerp(f, ease(f), 0.3) : ease;

/** Swap a room's SVG for a canvas: the phone then only moves a picture, instead of redrawing the
    vectors in tiles while zooming (which showed up as flicker). The SVG stays if this fails. */
function toBitmap(svg) {
  const w = 2400, h = w / RATIO;
  const copy = svg.cloneNode(true);
  copy.setAttribute('width', w);
  copy.setAttribute('height', h);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, w, h);
    svg.replaceWith(canvas);
  };
  img.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
}

/** The stops in walking order: room by room, left to right inside a room. */
export const STOPS = CATEGORIES.flatMap((c) =>
  INNOVATIONS.filter((i) => i.cat === c.id).sort((a, b) => a.spot[0] - b.spot[0]));

export function createWalk(section, { onChange, onOpen }) {
  const stage = section.querySelector('.walk-stage');
  const roomsBox = section.querySelector('.walk-rooms');
  const N = STOPS.length;
  section.style.height = `${(N + 1) * STEP_VH * 100 + 100}vh`;

  /* one layer per room, with its dots */
  const layers = {};
  const markers = [];
  for (const c of CATEGORIES) {
    const layer = document.createElement('div');
    layer.className = 'room';
    layer.dataset.cat = c.id;
    layer.innerHTML = roomSvg(c.id);
    roomsBox.appendChild(layer);
    layers[c.id] = layer;
    if (TOUCH) toBitmap(layer.firstElementChild);
  }
  STOPS.forEach((it, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'marker';
    b.dataset.route = it.route;
    b.dataset.near = '0';
    b.style.left = `${(it.spot[0] / ROOM_W) * 100}%`;
    b.style.top = `${(it.spot[1] / ROOM_H) * 100}%`;
    b.innerHTML = '<span class="marker-dot"></span><span class="marker-label"></span>';
    b.addEventListener('click', () => (current === i ? onOpen(it.id) : goTo(i)));
    layers[it.cat].appendChild(b);
    markers.push(b);
  });

  const progress = section.querySelector('.walk-progress span');
  /* Scroll distance per stop in px, taken from the section (set in vh). Not window.innerHeight:
     that changes while a phone's address bar slides away, which made the camera jump. */
  const stepPx = () => (section.offsetHeight * STEP_VH) / ((N + 1) * STEP_VH + 1);
  const stopTop = (i) => section.offsetTop + (i + 1) * stepPx();
  const cam = (i, zoom) => ({ x: STOPS[i].spot[0] / ROOM_W, y: STOPS[i].spot[1] / ROOM_H, s: zoom });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = -2, sizedW = 0;
  const scales = {}; // last camera scale per room
  let shownP = null, lastT = 0; // where the camera is now, and when it was last moved
  function render(now = performance.now()) {
    frame = 0;
    const vw = stage.clientWidth, vh = stage.clientHeight;
    if (!vw || !vh) return; // the house view is hidden
    const narrow = vw < 760;
    // The room covers the stage; the camera zooms in and keeps the object above the caption.
    const W = Math.max(vw, vh * RATIO), H = W / RATIO;
    if (W !== sizedW) {
      sizedW = W;
      for (const c of CATEGORIES) { layers[c.id].style.width = `${W}px`; layers[c.id].style.height = `${H}px`; }
    }
    const zoom = narrow ? 1.15 : 1.4;
    const cy = narrow ? 0.34 : 0.38;
    const place = (cat, c, opacity) => {
      const layer = layers[cat];
      const tx = Math.min(0, Math.max(vw - c.s * W, vw / 2 - c.s * c.x * W));
      // the room may rise above the caption, so things on the floor stay visible
      const ty = Math.min(0, Math.max(vh * 0.7 - c.s * H, cy * vh - c.s * c.y * H));
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${c.s})`;
      // Undo the zoom on the dots themselves: a CSS variable on the room would restyle its whole drawing every frame.
      if (scales[cat] !== c.s) {
        scales[cat] = c.s;
        STOPS.forEach((it, k) => { if (it.cat === cat) markers[k].style.transform = `scale(${1 / c.s})`; });
      }
      layer.style.opacity = String(opacity);
      layer.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
      layer.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
    };

    // p runs from -1 (intro: the whole first room) to N-1 (the last stop)
    const target = Math.min(N - 1, Math.max(-1, (window.scrollY - section.offsetTop) / stepPx() - 1));
    let p = target;
    if (TOUCH && shownP !== null && !reduced.matches) {
      const dt = Math.min(50, Math.max(0, now - lastT));
      p = lerp(shownP, target, 1 - Math.exp(-dt / FOLLOW_MS));
      if (Math.abs(target - p) < 0.001) p = target;
    }
    shownP = p;
    lastT = now;
    const shown = new Map();
    if (p < 0) {
      const f = step(p + 1), a = cam(0, zoom);
      shown.set(STOPS[0].cat, [{ x: lerp(0.5, a.x, f), y: lerp(0.5, a.y, f), s: lerp(1, a.s, f) }, 1]);
    } else {
      const i = Math.floor(p), f = step(p - i), a = cam(i, zoom);
      const j = Math.min(N - 1, i + 1), b = cam(j, zoom);
      if (STOPS[i].cat === STOPS[j].cat) {
        shown.set(STOPS[i].cat, [{ x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), s: zoom }, 1]);
      } else {
        // into the next room: walk on into this one while the next one fades in on top of it.
        // This one stays opaque: fading both let the background flash through halfway.
        shown.set(STOPS[i].cat, [{ ...a, s: a.s * (1 + 0.45 * f) }, 1]);
        shown.set(STOPS[j].cat, [{ ...b, s: b.s * (0.85 + 0.15 * f) }, f]);
      }
    }
    for (const c of CATEGORIES) {
      const v = shown.get(c.id);
      if (v) place(c.id, v[0], v[1]);
      else { layers[c.id].style.opacity = '0'; layers[c.id].style.visibility = 'hidden'; }
    }

    const c = p < -0.5 ? -1 : Math.round(p);
    progress.style.transform = `scaleX(${(p + 1) / N})`;
    if (c !== current) {
      current = c;
      markers.forEach((m, k) => { m.dataset.near = k === c ? '1' : '0'; });
      onChange(c >= 0 ? STOPS[c] : null, c);
    }
    if (p !== target) schedule(); // still gliding
  }

  let frame = 0;
  function schedule() {
    if (frame) return;
    if (shownP !== null && performance.now() - lastT > 50) lastT = performance.now() - 16; // starting from rest
    frame = requestAnimationFrame(render);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  render();

  function goTo(target, smooth = true) {
    const i = typeof target === 'number' ? target : STOPS.findIndex((s) => s.id === target);
    if (i < -1) return;
    const top = i < 0 ? section.offsetTop : stopTop(i);
    // Neighbouring stops glide; far jumps (another room, or from the chat) land at once.
    const near = Math.abs(window.scrollY - top) < 2.5 * stepPx();
    const glide = smooth && near && !reduced.matches;
    window.scrollTo({ top, behavior: glide ? 'smooth' : 'instant' });
    if (!glide) { shownP = null; schedule(); } // land at once, no gliding through the rooms in between
  }

  return {
    goTo,
    current: () => current,
    firstOf: (cat) => STOPS.findIndex((s) => s.cat === cat),
    /** Marker names (after a language change). */
    setNames(names) { STOPS.forEach((it, k) => { markers[k].querySelector('.marker-label').textContent = names[it.id]; markers[k].setAttribute('aria-label', names[it.id]); }); },
    refresh() { current = -2; shownP = null; render(); },
  };
}
