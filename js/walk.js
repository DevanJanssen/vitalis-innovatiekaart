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

  const stopTop = (i) => section.offsetTop + (i + 1) * STEP_VH * window.innerHeight;
  const cam = (i, zoom) => ({ x: STOPS[i].spot[0] / ROOM_W, y: STOPS[i].spot[1] / ROOM_H, s: zoom });

  let current = -2;
  function render() {
    frame = 0;
    const vw = stage.clientWidth, vh = stage.clientHeight;
    if (!vw || !vh) return; // the house view is hidden
    const narrow = vw < 760;
    // The room covers the stage; the camera zooms in and keeps the object above the caption.
    const W = Math.max(vw, vh * RATIO), H = W / RATIO;
    const zoom = narrow ? 1.15 : 1.4;
    const cy = narrow ? 0.34 : 0.38;
    const place = (layer, c, opacity) => {
      const tx = Math.min(0, Math.max(vw - c.s * W, vw / 2 - c.s * c.x * W));
      // the room may rise above the caption, so things on the floor stay visible
      const ty = Math.min(0, Math.max(vh * 0.7 - c.s * H, cy * vh - c.s * c.y * H));
      layer.style.width = `${W}px`;
      layer.style.height = `${H}px`;
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${c.s})`;
      layer.style.setProperty('--inv', String(1 / c.s));
      layer.style.opacity = String(opacity);
      layer.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
      layer.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
    };

    // p runs from -1 (intro: the whole first room) to N-1 (the last stop)
    const p = Math.min(N - 1, Math.max(-1, (window.scrollY - section.offsetTop) / (STEP_VH * window.innerHeight) - 1));
    const shown = new Map();
    if (p < 0) {
      const f = ease(p + 1), a = cam(0, zoom);
      shown.set(STOPS[0].cat, [{ x: lerp(0.5, a.x, f), y: lerp(0.5, a.y, f), s: lerp(1, a.s, f) }, 1]);
    } else {
      const i = Math.floor(p), f = ease(p - i), a = cam(i, zoom);
      const j = Math.min(N - 1, i + 1), b = cam(j, zoom);
      if (STOPS[i].cat === STOPS[j].cat) {
        shown.set(STOPS[i].cat, [{ x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), s: zoom }, 1]);
      } else {
        // into the next room: walk on into this one while the next one comes into view
        shown.set(STOPS[i].cat, [{ ...a, s: a.s * (1 + 0.45 * f) }, 1 - f]);
        shown.set(STOPS[j].cat, [{ ...b, s: b.s * (0.85 + 0.15 * f) }, f]);
      }
    }
    for (const c of CATEGORIES) {
      const v = shown.get(c.id);
      if (v) place(layers[c.id], v[0], v[1]);
      else { layers[c.id].style.opacity = '0'; layers[c.id].style.visibility = 'hidden'; }
    }

    const c = p < -0.5 ? -1 : Math.round(p);
    markers.forEach((m, k) => { m.dataset.near = k === c ? '1' : '0'; });
    section.style.setProperty('--progress', String((p + 1) / N));
    if (c !== current) { current = c; onChange(c >= 0 ? STOPS[c] : null, c); }
  }

  let frame = 0;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  render();

  function goTo(target, smooth = true) {
    const i = typeof target === 'number' ? target : STOPS.findIndex((s) => s.id === target);
    if (i < -1) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = i < 0 ? section.offsetTop : stopTop(i);
    // Neighbouring stops glide; far jumps (another room, or from the chat) land at once.
    const near = Math.abs(window.scrollY - top) < 2.5 * STEP_VH * window.innerHeight;
    window.scrollTo({ top, behavior: smooth && near && !reduce ? 'smooth' : 'instant' });
  }

  return {
    goTo,
    current: () => current,
    firstOf: (cat) => STOPS.findIndex((s) => s.cat === cat),
    /** Marker names (after a language change). */
    setNames(names) { STOPS.forEach((it, k) => { markers[k].querySelector('.marker-label').textContent = names[it.id]; markers[k].setAttribute('aria-label', names[it.id]); }); },
    refresh() { current = -2; render(); },
  };
}
