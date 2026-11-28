// verdict.js: the deal authenticity engine. It scores each deal from evidence the data actually holds
// and says, in plain words, why a deal is or is not really a deal. It never claims a historic low on its own:
// no price history is held, so a "lowest price" note only ever repeats a named source's report, labelled as such.
import { money, source, store } from './catalog.js';

export const VERDICTS = [
  { id: 'low', label: 'Reported low', css: 'v-low', blurb: 'Deep cut that a named source reports as its lowest price; usual price corroborated.' },
  { id: 'strong', label: 'Strong deal', css: 'v-strong', blurb: '50%+ off, or 40%+ off with the price seen at the store or a usual price two sources agree on.' },
  { id: 'good', label: 'Good deal', css: 'v-good', blurb: '20-49% off a checked price: a real saving, not a once-a-year cut.' },
  { id: 'fair', label: 'Routine sale', css: 'v-fair', blurb: 'Under 20% off: the kind of markdown stores run often. Fine if you need it.' },
  { id: 'check', label: 'Check reference', css: 'v-check', blurb: 'The "was" price is higher than other evidence suggests: the saving may be overstated.' },
];
const V = Object.fromEntries(VERDICTS.map((v) => [v.id, v]));

const HOURS = 3600e3;

/** Evaluate one deal: returns { score 0-100, verdict, signals[] } where each signal is { ok, text }. */
export function assess(d, now = Date.now()) {
  const signals = [];
  let score = 0;
  const src = source(d.src);

  // 1. Where the sale price was read.
  if (d.via === 'store') {
    score += 25;
    signals.push({ ok: '✔', text: `Sale price ${money(d.now)} read on the ${store(d.store).name} product page` });
  } else {
    score += 12;
    signals.push({ ok: '✔', text: `Sale price ${money(d.now)} at ${store(d.store).name}, as listed by ${src ? src.name : 'a deals roundup'}` });
  }

  // 2. The discount is our own arithmetic.
  signals.push({ ok: '✔', text: `Discount computed: (${money(d.was)} − ${money(d.now)}) ÷ ${money(d.was)} = ${d.pct}%` });

  // 3. Evidence for the usual price.
  let inflated = false;
  const wasLabel = { 'store-was': 'the store\'s own "was" price', list: 'the store\'s list price', 'source-was': `the usual price ${src ? src.name : 'the source'} quotes` }[d.wasKind] || 'the quoted usual price';
  if (d.srcWas && d.wasKind !== 'source-was') {
    const gap = d.was / d.srcWas - 1;
    if (gap > 0.15) {
      inflated = true;
      score -= 12;
      signals.push({ ok: '!', text: `Store's was-price ${money(d.was)} is ${Math.round(gap * 100)}% above the ${money(d.srcWas)} ${src ? src.name : 'a source'} gives` });
    } else {
      score += 20;
      signals.push({ ok: '✔', text: `Usual price corroborated: ${wasLabel} ${money(d.was)} is consistent with ${src ? src.name : 'a source'} (${money(d.srcWas)})` });
    }
  } else if (d.wasKind === 'store-was' || d.wasKind === 'list') {
    score += 10;
    signals.push({ ok: '–', text: `Usual price from ${wasLabel} only; no second source` });
  } else {
    score += 8;
    signals.push({ ok: '–', text: `Usual price from ${wasLabel}` });
  }
  // An unusually deep cut with nothing but the store's own reference and few reviews is treated with suspicion.
  if (!d.srcWas && d.wasKind !== 'source-was' && d.pct >= 70 && (d.reviews || 0) < 200) {
    inflated = true;
    score -= 12;
    signals.push({ ok: '!', text: `${d.pct}% off a reference only the store gives, on an item with ${d.reviews || 'no'} reviews: the usual price may be inflated` });
  }
  if (d.wasNote) { inflated = inflated || d.wasNote.startsWith('!'); signals.push({ ok: d.wasNote.startsWith('!') ? '!' : '–', text: d.wasNote.replace(/^!\s*/, '') }); }

  // 4. Depth of the cut.
  score += Math.min(35, d.pct * 0.6);

  // 5. Same product at other stores.
  for (const a of d.alt || []) {
    if (a.now < d.now) { score -= 8; signals.push({ ok: '!', text: `Cheaper at ${store(a.store).name}: ${money(a.now)}` }); }
    else if (a.now === d.now) { score += 3; signals.push({ ok: '✔', text: `Price matched at ${store(a.store).name} (${money(a.now)})` }); }
    else { score += 5; signals.push({ ok: '✔', text: `Beats ${store(a.store).name} (${money(a.now)})` }); }
  }

  // 6. A named source's lowest-price report, never our own claim.
  if (d.claim) { score += 8; signals.push({ ok: '✔', text: `${src ? src.name : 'Source'} reports: "${d.claim}"` }); }
  else signals.push({ ok: '–', text: 'Historic low not verified: we hold no price history for this item' });

  // 7. Freshness of the check.
  const age = (now - Date.parse(d.checked)) / HOURS;
  if (age < 24) score += 5;
  else if (age > 72) { score -= 5; signals.push({ ok: '!', text: 'Price checked more than 3 days ago' }); }

  // 8. Shopper reviews at the store.
  if (d.rating >= 4.5 && d.reviews >= 500) { score += 4; signals.push({ ok: '✔', text: `${d.rating}★ from ${d.reviews.toLocaleString('en-US')} store reviews` }); }
  else if (d.rating) signals.push({ ok: '–', text: `${d.rating}★ from ${(d.reviews || 0).toLocaleString('en-US')} store reviews` });

  score = Math.max(0, Math.min(100, Math.round(score)));
  let verdict;
  // The verdict follows the size of the cut, gated by evidence: a strong verdict at 40-49% needs the price seen at
  // the store or a usual price two sources agree on; from 50% a dated roundup naming the store is enough.
  const backed = d.via === 'store' || (d.srcWas && !inflated);
  if (inflated) verdict = V.check;
  else if (d.claim && d.pct >= 20) verdict = V.low;
  else if (d.pct >= 50 || (d.pct >= 40 && backed)) verdict = V.strong;
  else if (d.pct >= 20) verdict = V.good;
  else verdict = V.fair;
  return { score, verdict, signals };
}

/** One-line proof shown on the card: the strongest evidence in a few words. */
export function proofLine(d) {
  const where = d.via === 'store' ? 'store page' : (source(d.src) || {}).short || 'roundup';
  return `Checked ${shortTime(d.checked)} · ${where}`;
}

export function shortTime(iso) {
  const t = new Date(iso);
  return t.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC', hour12: false }) + ' UTC';
}
