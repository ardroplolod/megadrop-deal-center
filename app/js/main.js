// main.js: boots the deal center: builds the page sections, then wires search, filters, sorting,
// the deal detail sheet, store and category shortcuts, the mobile menu and the active nav state.
import { category, deals, store } from './catalog.js';
import { activeChips, applyFilters, blank, clearKey, fromHash, sortDeals, toHash } from './filters.js';
import { card, detail } from './render.js';
import { assess, VERDICTS } from './verdict.js';
import { startClocks } from './countdown.js';
import * as S from './sections.js';

const $ = (s) => document.querySelector(s);
const cache = new Map();
const assessOf = (d) => cache.get(d.idx) || (cache.set(d.idx, assess(d)), cache.get(d.idx));
const startHash = location.hash;
let f = fromHash(startHash);

function syncControls() {
  $('#search').value = f.q;
  $('#search-cat').value = f.cat;
  $('#f-cat').value = f.cat;
  $('#f-store').value = f.store;
  $('#f-disc').value = f.minPct;
  $('#f-disc-out').textContent = f.minPct + '%';
  $('#f-min').value = f.minPrice ?? '';
  $('#f-max').value = f.maxPrice ?? '';
  $('#f-store-read').checked = f.storeRead;
  $('#sort').value = f.sort;
  for (const b of document.querySelectorAll('#catbar .catchip')) b.classList.toggle('is-on', b.dataset.cat === f.cat);
  for (const b of document.querySelectorAll('#f-verdicts .chip')) b.classList.toggle('is-on', f.verdicts.includes(b.dataset.verdict));
  for (const b of document.querySelectorAll('#facet-stores .facet')) b.classList.toggle('is-on', b.dataset.store === f.store);
}

function update({ scroll = false } = {}) {
  const list = sortDeals(applyFilters(deals, f, assessOf), f.sort, assessOf);
  $('#result-count').textContent = `${list.length} of ${deals.length}`;
  $('#grid').innerHTML = list.map((d) => card(d)).join('');
  const empty = $('#empty');
  empty.hidden = list.length > 0;
  if (!list.length) {
    empty.innerHTML = `<h3>No deal matches all of these filters</h3><p>Try a lower minimum discount, a wider price range or another store. ${f.q ? `Nothing matched “${f.q}” with these filters.` : ''}</p><button class="btn btn--small" type="button" data-clear-all>Clear all filters</button>`;
  }
  const names = { cat: (id) => category(id).name, store: (id) => store(id).name, verdict: (id) => VERDICTS.find((v) => v.id === id).label };
  $('#active-chips').innerHTML = activeChips(f, names).map((c) => `<button type="button" class="activechip" data-unset="${c.key}">${c.text}</button>`).join('');
  syncControls();
  const h = toHash(f);
  // Keep section anchors (#biggest, #stores…) intact; only a filter view owns the hash.
  if (h || location.hash.startsWith('#deals')) history.replaceState(null, '', h || location.pathname + location.search);
  if (scroll) toMarket('smooth');
}

/** Scroll the marketplace to just under the sticky masthead. */
function toMarket(behavior) {
  const head = $('.masthead');
  const covered = getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0;
  const top = $('#market').getBoundingClientRect().top + scrollY - covered - 10;
  scrollTo({ top, behavior });
}

function openDetail(idx) {
  const dlg = $('#detail');
  dlg.innerHTML = detail(deals[idx]);
  dlg.showModal();
}

function wire() {
  const num = (v) => (v === '' ? null : Math.max(0, Number(v)));
  $('#search-form').addEventListener('submit', (e) => { e.preventDefault(); f.q = $('#search').value.trim(); f.cat = $('#search-cat').value; update({ scroll: true }); });
  $('#search').addEventListener('input', (e) => { f.q = e.target.value; update(); });
  $('#f-cat').addEventListener('change', (e) => { f.cat = e.target.value; update(); });
  $('#f-store').addEventListener('change', (e) => { f.store = e.target.value; update(); });
  $('#f-disc').addEventListener('input', (e) => { f.minPct = Number(e.target.value); update(); });
  $('#f-min').addEventListener('change', (e) => { f.minPrice = num(e.target.value); update(); });
  $('#f-max').addEventListener('change', (e) => { f.maxPrice = num(e.target.value); update(); });
  $('#f-store-read').addEventListener('change', (e) => { f.storeRead = e.target.checked; update(); });
  $('#sort').addEventListener('change', (e) => { f.sort = e.target.value; update(); });
  $('#clear-filters').addEventListener('click', () => { f = blank(); update(); });
  $('#filters-toggle').addEventListener('click', (e) => { const open = $('#filters').classList.toggle('is-open'); e.currentTarget.setAttribute('aria-expanded', open); });
  $('#nav-toggle').addEventListener('click', (e) => { const open = $('#nav-links').classList.toggle('is-open'); e.currentTarget.setAttribute('aria-expanded', open); });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open],[data-cat],[data-store],[data-verdict],[data-unset],[data-clear-all],[data-close]');
    if (!t) return;
    if (t.matches('[data-close]')) { $('#detail').close(); return; }
    if (t.matches('[data-open]')) { e.preventDefault(); openDetail(Number(t.dataset.open)); return; }
    if (t.matches('[data-clear-all]')) { f = blank(); update(); return; }
    if (t.matches('[data-unset]')) { clearKey(f, t.dataset.unset); update(); return; }
    if (t.matches('[data-verdict]')) { const v = t.dataset.verdict; f.verdicts = f.verdicts.includes(v) ? f.verdicts.filter((x) => x !== v) : [...f.verdicts, v]; update(); return; }
    e.preventDefault();
    if (t.dataset.cat !== undefined) f.cat = t.dataset.cat;
    if (t.dataset.store !== undefined) f.store = f.store === t.dataset.store && t.classList.contains('facet') ? '' : t.dataset.store;
    update({ scroll: !t.closest('#filters') });
  });
  $('#detail').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

  // Active section in the main nav follows the scroll position.
  const links = [...document.querySelectorAll('.mainnav__links a')];
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) for (const a of links) a.classList.toggle('is-active', a.dataset.nav === en.target.id);
  }, { rootMargin: '-40% 0px -55% 0px' });
  for (const a of links) { const sec = document.getElementById(a.dataset.nav); if (sec) io.observe(sec); }
}

const s = S.stats();
S.renderTicker(s);
S.renderHero(s);
S.renderStatStrip(s);
S.renderCategoryControls();
S.renderRails();
S.renderCyber();
S.renderStores();
S.renderMethod(s);
S.renderFooter(s);
$('#topbar-verified').textContent = `${s.total} deals · ${s.storeRead} prices read at the store`;
wire();
update();
// A shared link opens where it points: a filtered view at the results, #deal=<n> on that deal's evidence sheet.
if (startHash.startsWith('#deals')) toMarket('instant');
else if (/^#[a-z0-9]+$/.test(startHash) && document.getElementById(startHash.slice(1))) document.getElementById(startHash.slice(1)).scrollIntoView({ behavior: 'instant' });
const deep = /^#deal=(\d+)$/.exec(startHash);
if (deep && deals[deep[1]]) { toMarket('instant'); openDetail(Number(deep[1])); }
startClocks({ compact: $('#cm-countdown'), blocks: $('#cm-blocks'), clock: $('#topbar-clock') });
