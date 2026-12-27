/* Version 2: the assistant docked at the bottom of the house.
   Hovering or typing slides the filters in above the input; asking something opens the chat over the house. */

import { CATEGORIES, ROUTES } from './data.js';
import { L } from './i18n.js';

export function createDock(root, chat, onRoute) {
  const panel = root.querySelector('.dock-panel');
  const showBtn = root.querySelector('[data-showchat]');
  const input = root.querySelector('.composer input');
  const groups = { cat: root.querySelector('[data-filter="cat"]'), route: root.querySelector('[data-filter="route"]') };
  const chosen = { cat: null, route: null };
  let used = false;

  const isOpen = () => panel.classList.contains('is-open');
  function open() {
    used = true;
    showBtn.hidden = true;
    root.classList.add('is-folded'); // phones: the filters make room for the answer (see styles.css)
    if (isOpen()) return;
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-open'));
  }
  function close() {
    if (!isOpen()) return;
    panel.classList.remove('is-open');
    setTimeout(() => { if (!isOpen()) panel.hidden = true; }, 250);
    showBtn.hidden = !used;
  }

  /* going back to the input brings the filters back */
  for (const type of ['focus', 'click']) input.addEventListener(type, () => root.classList.remove('is-folded'));

  root.querySelector('[data-closechat]').addEventListener('click', () => { close(); input.focus(); });
  showBtn.addEventListener('click', open);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen() && document.getElementById('drawer').hidden) close();
  });

  /* filters: one theme and one route at a time; click again to turn it off */
  function renderFilters() {
    const options = {
      cat: CATEGORIES.map((c) => [c.id, L(c.name)]),
      route: Object.keys(ROUTES).map((r) => [r, L(ROUTES[r].label)]),
    };
    for (const [key, box] of Object.entries(groups)) {
      box.innerHTML = '';
      for (const [id, label] of options[key]) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `chip filter-chip filter-chip--${id}`;
        b.dataset.value = id;
        b.setAttribute('aria-pressed', String(chosen[key] === id));
        b.innerHTML = '<span class="badge-dot" aria-hidden="true"></span><span></span>';
        b.lastChild.textContent = label;
        b.addEventListener('click', () => {
          chosen[key] = chosen[key] === id ? null : id;
          box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(chosen[key] === x.dataset.value)));
          onRoute(chosen.route);
          chat.setFilter({ ...chosen });
        });
        box.appendChild(b);
      }
    }
  }
  renderFilters();

  return { open, close, relabel: renderFilters };
}
