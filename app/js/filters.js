// filters.js: the shopper's query (search, category, store, discount, price range, verdict, evidence),
// applied together as one filter, sorted, and kept in the URL hash so a filtered view can be shared.

export const blank = () => ({ q: '', cat: '', store: '', minPct: 0, minPrice: null, maxPrice: null, verdicts: [], storeRead: false, sort: 'quality' });

export function applyFilters(list, f, assessOf) {
  const words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((d) =>
    words.every((w) => d.hay.includes(w)) &&
    (!f.cat || d.cat === f.cat) &&
    (!f.store || d.store === f.store) &&
    d.pct >= f.minPct &&
    (f.minPrice == null || d.now >= f.minPrice) &&
    (f.maxPrice == null || d.now <= f.maxPrice) &&
    (!f.storeRead || d.via === 'store') &&
    (!f.verdicts.length || f.verdicts.includes(assessOf(d).verdict.id)));
}

const SORTS = {
  quality: (a, b, s) => s(b).score - s(a).score || b.pct - a.pct,
  discount: (a, b) => b.pct - a.pct || b.save - a.save,
  low: (a, b) => a.now - b.now,
  high: (a, b) => b.now - a.now,
  savings: (a, b) => b.save - a.save,
};

export function sortDeals(list, key, assessOf) {
  const cmp = SORTS[key] || SORTS.quality;
  return [...list].sort((a, b) => cmp(a, b, assessOf));
}

/** Human-readable chips for every active filter, each with the key that clears it. */
export function activeChips(f, names) {
  const c = [];
  if (f.q) c.push({ key: 'q', text: `“${f.q}”` });
  if (f.cat) c.push({ key: 'cat', text: names.cat(f.cat) });
  if (f.store) c.push({ key: 'store', text: names.store(f.store) });
  if (f.minPct) c.push({ key: 'minPct', text: `${f.minPct}%+ off` });
  if (f.minPrice != null) c.push({ key: 'minPrice', text: `≥ $${f.minPrice}` });
  if (f.maxPrice != null) c.push({ key: 'maxPrice', text: `≤ $${f.maxPrice}` });
  for (const v of f.verdicts) c.push({ key: 'verdict:' + v, text: names.verdict(v) });
  if (f.storeRead) c.push({ key: 'storeRead', text: 'Store-page prices' });
  return c;
}

export function clearKey(f, key) {
  const b = blank();
  if (key.startsWith('verdict:')) f.verdicts = f.verdicts.filter((v) => v !== key.slice(8));
  else f[key] = b[key];
}

export function toHash(f) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) {
    if (k === 'verdicts') { if (v.length) p.set('v', v.join(',')); }
    else if (v !== blank()[k] && v !== '' && v != null) p.set(k, String(v));
  }
  const s = p.toString();
  return s ? '#deals?' + s : '';
}

export function fromHash(hash) {
  const f = blank();
  const i = hash.indexOf('?');
  if (!hash.startsWith('#deals') || i < 0) return f;
  const p = new URLSearchParams(hash.slice(i + 1));
  f.q = p.get('q') || '';
  f.cat = p.get('cat') || '';
  f.store = p.get('store') || '';
  f.minPct = Number(p.get('minPct')) || 0;
  f.minPrice = p.has('minPrice') ? Number(p.get('minPrice')) : null;
  f.maxPrice = p.has('maxPrice') ? Number(p.get('maxPrice')) : null;
  f.verdicts = p.get('v') ? p.get('v').split(',') : [];
  f.storeRead = p.get('storeRead') === 'true';
  f.sort = p.get('sort') || 'quality';
  return f;
}
