// sections.js: the promotional page furniture built from the data: ticker, hero stats, stat strip,
// category bar, promo rails, Cyber Monday panel, store directory, verification method and footer.
import { CATEGORIES, category, counts, deals, money, SOURCES_LIST, store, STORES } from './catalog.js';
import { card } from './render.js';
import { assess, shortTime, VERDICTS } from './verdict.js';

const $ = (s) => document.querySelector(s);
const byScore = (a, b) => assess(b).score - assess(a).score || b.pct - a.pct;
const latest = () => deals.reduce((m, d) => (d.checked > m ? d.checked : m), '');
const storeIds = () => [...new Set(deals.map((d) => d.store))];

export function stats() {
  const top = deals.reduce((m, d) => (d.pct > m.pct ? d : m), deals[0]);
  const v = counts(deals.map((d) => ({ v: assess(d).verdict.id })), 'v');
  return {
    total: deals.length,
    stores: storeIds().length,
    cats: new Set(deals.map((d) => d.cat)).size,
    top,
    storeRead: deals.filter((d) => d.via === 'store').length,
    saved: deals.reduce((s, d) => s + d.save, 0),
    avgPct: Math.round(deals.reduce((s, d) => s + d.pct, 0) / deals.length),
    strong: (v.get('strong') || 0) + (v.get('low') || 0),
    under50: deals.filter((d) => d.now < 50).length,
    latest: latest(),
  };
}

export function renderTicker(s) {
  const items = [...deals].sort(byScore).slice(0, 16).map((d) => `<span>${store(d.store).name}: ${d.name.split(',')[0].slice(0, 48)} <b>${money(d.now)}</b> (-${d.pct}%)</span>`);
  items.unshift(`<span>⚡ <b>${s.total}</b> price-checked deals from <b>${s.stores}</b> stores</span>`, `<span>Biggest verified cut: <b>-${s.top.pct}%</b></span>`);
  $('#ticker').innerHTML = items.join('') + items.join('');
}

export function renderHero(s) {
  $('#hero-max').textContent = s.top.pct + '%';
  $('#hero-stats').innerHTML = [
    ['Verified deals', s.total], ['Stores', s.stores], ['Top discount', `-${s.top.pct}%`], ['Last price check', shortTime(s.latest)],
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  const picks = [];
  const seenCat = new Set();
  const perStore = new Map();
  for (const d of [...deals].sort(byScore)) {
    if (seenCat.has(d.cat) || (perStore.get(d.store) || 0) >= 4) continue;
    picks.push(d); seenCat.add(d.cat); perStore.set(d.store, (perStore.get(d.store) || 0) + 1);
    if (picks.length === 12) break;
  }
  $('#hero-highlights').innerHTML = picks.map((d) => card(d, { mini: true })).join('');
}

export function renderStatStrip(s) {
  $('#statstrip').innerHTML = [
    [s.total, 'deals verified'], [`${s.stores}`, 'stores'], [s.storeRead, 'read on store page'], [s.strong, 'strong or reported-low'],
    [`${s.avgPct}%`, 'average discount'], [money(Math.round(s.saved)), 'total savings listed'], [s.under50, 'deals under $50'], [`${s.cats}/17`, 'departments'],
  ].map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join('');
}

export function renderCategoryControls() {
  const c = counts(deals, 'cat');
  $('#catbar').innerHTML = `<button class="catchip is-on" data-cat=""><i>★</i>All<em>${deals.length}</em></button>` +
    CATEGORIES.map((k) => `<button class="catchip" data-cat="${k.id}"><i>${k.icon}</i>${k.name}<em>${c.get(k.id) || 0}</em></button>`).join('');
  const opts = CATEGORIES.map((k) => `<option value="${k.id}">${k.name} (${c.get(k.id) || 0})</option>`).join('');
  $('#f-cat').insertAdjacentHTML('beforeend', opts);
  $('#search-cat').insertAdjacentHTML('beforeend', opts);
  const sc = counts(deals, 'store');
  const ids = storeIds().sort((a, b) => sc.get(b) - sc.get(a));
  $('#f-store').insertAdjacentHTML('beforeend', ids.map((id) => `<option value="${id}">${store(id).name} (${sc.get(id)})</option>`).join(''));
  $('#facet-stores').innerHTML = '<h3>Stores</h3>' + ids.map((id) => `<button type="button" class="facet" data-store="${id}"><span>${store(id).name}</span><span>${sc.get(id)}</span></button>`).join('');
  $('#f-verdicts').innerHTML = VERDICTS.map((v) => `<button type="button" class="chip" data-verdict="${v.id}">${v.label}</button>`).join('');
}

const RAILS = {
  best: () => [...deals].sort(byScore).slice(0, 14),
  biggest: () => [...deals].sort((a, b) => b.pct - a.pct).slice(0, 14),
  under50: () => deals.filter((d) => d.now < 50).sort(byScore).slice(0, 14),
  premium: () => deals.filter((d) => d.now >= 400).sort(byScore).slice(0, 14),
  gaming: () => deals.filter((d) => d.cat === 'gaming' || d.cat === 'computers' || d.kind === 'monitor').sort(byScore).slice(0, 14),
};

export function renderRails() {
  for (const el of document.querySelectorAll('[data-rail]')) el.innerHTML = RAILS[el.dataset.rail]().map((d) => card(d)).join('');
}

export function renderCyber() {
  const online = deals.filter((d) => d.cm).sort(byScore).slice(0, 8);
  $('#cyber').innerHTML = `<div class="cyber__intro">
    <h2 id="cyber-title">Cyber Monday<br>Preview</h2>
    <p>Cyber Monday is Monday, November 30, 2026. Until then, these are deals whose store or source says they run through Cyber Monday or that sell online only.</p>
    <div class="cyber__clock" id="cm-blocks"><div><b data-t="d">--</b><span>days</span></div><div><b data-t="h">--</b><span>hrs</span></div><div><b data-t="m">--</b><span>min</span></div><div><b data-t="s">--</b><span>sec</span></div></div>
    <p class="cyber__note">No Cyber-Monday-only prices have been published yet, so none are shown. Each deal here was price-checked on Nov 28; we re-check before listing a new one.</p>
  </div><div class="rail__row">${online.map((d) => card(d)).join('')}</div>`;
}

export function renderStores() {
  const sc = counts(deals, 'store');
  const ids = storeIds().sort((a, b) => sc.get(b) - sc.get(a));
  $('#stores').innerHTML = `<div class="stores__head"><h2 id="stores-title">Store Directory &amp; Spotlight</h2><p>${ids.length} retailers, ranked by how many checked deals they have. Click a store to filter the marketplace.</p></div>
  <div class="storegrid">${ids.map((id) => {
    const list = deals.filter((d) => d.store === id).sort(byScore);
    const best = list.reduce((m, d) => Math.max(m, d.pct), 0);
    return `<div class="storecard"><div class="storecard__top" style="background:${store(id).color}"><b>${store(id).name}</b><span>${list.length} deal${list.length > 1 ? 's' : ''} · up to ${best}% off</span></div>
    <ul>${list.slice(0, 4).map((d) => `<li><a href="${d.url}" target="_blank" rel="noopener nofollow">${d.name}</a><b>${money(d.now)}</b></li>`).join('')}</ul>
    <div class="storecard__foot"><button type="button" data-store="${id}">See all ${list.length} at ${store(id).name} ›</button></div></div>`;
  }).join('')}</div>`;
}

export function renderMethod(s) {
  $('#method').innerHTML = `<div>
    <h2 id="method-title">How every deal is verified</h2>
    <p>Each listing names the product, the store, a direct link to the product at that store, the sale price, the usual price, the discount and the exact time the price was checked (UTC). ${s.storeRead} of ${s.total} prices were read on the store's own product page; the rest were read from a dated deals roundup that names the store, and that roundup is cited on the deal.</p>
    <ol>
      <li><b>Price read.</b> The sale price and the store's "was" or list price are read from the product page, or from the cited roundup when the store page could not be read from our checker.</li>
      <li><b>Discount recomputed.</b> We never copy a store's "% off" label: the percentage is (usual − sale) ÷ usual, rounded.</li>
      <li><b>Usual price tested.</b> When a second source quotes a usual price, the two are compared; a store "was" price more than 15% above it is flagged <i>Check reference</i>.</li>
      <li><b>Compared across stores.</b> Where the same product was found at more than one store, both prices are shown and the cheaper one wins points.</li>
      <li><b>No invented history.</b> We hold no price history, so we never call a price an all-time low ourselves. A <i>Reported low</i> verdict repeats a named source's report, quoted on the deal.</li>
    </ol>
    <div class="signals">${VERDICTS.map((v) => `<div><b><span class="verdict__pill ${v.css}">${v.label}</span></b>${v.blurb}</div>`).join('')}</div>
  </div><div>
    <table><thead><tr><th>Signal</th><th>Points</th><th>What it means</th></tr></thead><tbody>
      <tr><td>Price read on store page</td><td>+25</td><td>We saw this price at the store itself.</td></tr>
      <tr><td>Price from cited roundup</td><td>+12</td><td>A dated deals source named this store and price.</td></tr>
      <tr><td>Usual price corroborated</td><td>+20</td><td>Store "was" price and a second source agree within 15%.</td></tr>
      <tr><td>Usual price, one source</td><td>+8 / +10</td><td>Only the store or only the roundup gives it.</td></tr>
      <tr><td>Inflated reference</td><td>−12</td><td>Store "was" price far above other evidence.</td></tr>
      <tr><td>Unbacked deep cut</td><td>−12</td><td>70%+ off a store-only reference on an item with under 200 reviews.</td></tr>
      <tr><td>Depth of discount</td><td>0.6 × %</td><td>Capped at 35 points.</td></tr>
      <tr><td>Cheaper elsewhere</td><td>−8</td><td>Another checked store sells it for less.</td></tr>
      <tr><td>Source reports lowest price</td><td>+8</td><td>Quoted, never claimed by us.</td></tr>
      <tr><td>Checked in the last 24 h</td><td>+5</td><td>Fresh price.</td></tr>
      <tr><td>4.5★ and 500+ reviews</td><td>+4</td><td>Store shoppers rate it well.</td></tr>
    </tbody></table>
    <p style="margin-top:10px"><b>Sources used:</b> ${SOURCES_LIST.map((x) => `<a href="${x.url}" target="_blank" rel="noopener nofollow">${x.name}</a> (updated ${x.updated})`).join('; ')}; plus ${s.storeRead} store product pages.</p>
  </div>`;
}

export function renderFooter(s) {
  const sc = counts(deals, 'store');
  $('#footer').innerHTML = `<div><div class="logo"><span class="logo__mark">M</span><span class="logo__word">MEGA<b>DROP</b><small>Deal Center</small></span></div>
    <p style="margin-top:8px">An independent Black Friday &amp; Cyber Monday 2026 deal finder. Prices change fast: every deal shows when it was checked. Last check ${shortTime(s.latest)}. Not affiliated with any store listed. Links go straight to the store.</p></div>
    <div><h3>Departments</h3><ul>${CATEGORIES.slice(0, 9).map((c) => `<li><a href="#market" data-cat="${c.id}">${c.name}</a></li>`).join('')}</ul></div>
    <div><h3>More departments</h3><ul>${CATEGORIES.slice(9).map((c) => `<li><a href="#market" data-cat="${c.id}">${c.name}</a></li>`).join('')}</ul></div>
    <div><h3>Stores</h3><ul>${Object.keys(STORES).filter((id) => sc.get(id)).map((id) => `<li><a href="#market" data-store="${id}">${store(id).name} (${sc.get(id)})</a></li>`).join('')}</ul></div>`;
}

export { category };
