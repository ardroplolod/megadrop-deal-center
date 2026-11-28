// render.js: HTML for deal cards and the deal detail sheet. Pure functions from a deal to markup.
import { category, money, source, store } from './catalog.js';
import { productArt, tileBackground } from './art.js';
import { assess, proofLine, shortTime } from './verdict.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const accentFor = (d) => `hsl(${(category(d.cat).hue + 180 + (d.idx * 37) % 60) % 360} 85% 58%)`;

function priceHtml(d) {
  const whole = Math.floor(d.now);
  const cents = Math.round((d.now - whole) * 100);
  return `<div class="price"><span class="price__now">$${whole.toLocaleString('en-US')}${cents ? `<sup>.${String(cents).padStart(2, '0')}</sup>` : ''}</span>` +
    `<span class="price__was">${money(d.was)}</span><span class="price__save">Save ${money(d.save)}</span></div>`;
}

/** One product card. `mini` drops the proof line for dense highlight grids. */
export function card(d, { mini = false } = {}) {
  const a = assess(d);
  const st = store(d.store);
  const cat = category(d.cat);
  const ribbon = d.ribbon ? `<span class="ribbon">${esc(d.ribbon)}</span>` : '';
  return `<article class="card${mini ? ' card--mini' : ''}" data-idx="${d.idx}">
  <button class="card__art" style="background:${tileBackground(cat.hue)}" data-open="${d.idx}" aria-label="Details and evidence for ${esc(d.name)}">
    ${productArt(d.kind, accentFor(d))}<span class="card__brand">${esc(d.brand || '')}</span>
    <span class="badge-off">-${d.pct}%<small>OFF</small></span>${ribbon}
  </button>
  <div class="card__body">
    <div class="card__store"><span class="storetag" style="background:${st.color}">${esc(st.name)}</span><span class="card__cat">${cat.icon} ${esc(cat.name)}</span></div>
    <h3 class="card__name"><a href="${esc(d.url)}" target="_blank" rel="noopener nofollow">${esc(d.name)}</a></h3>
    ${priceHtml(d)}
    <div class="verdict"><span class="verdict__pill ${a.verdict.css}">${a.verdict.label}</span><span class="verdict__score" title="Deal quality score out of 100">${a.score}</span></div>
    ${mini ? `<p class="card__proof card__proof--mini">✔ ${esc(proofLine(d))}</p>` : `<p class="card__proof"><b>✔ ${d.via === 'store' ? 'Store-verified' : 'Source-verified'}</b> · ${esc(proofLine(d))}<span class="src">${esc(d.note || (source(d.src) || {}).name || '')}</span></p>`}
    <div class="card__cta"><a href="${esc(d.url)}" target="_blank" rel="noopener nofollow">${mini ? 'View deal ›' : `View deal at ${esc(st.name)} ›`}</a>${mini ? '' : `<button type="button" data-open="${d.idx}" aria-label="Why this verdict">Why?</button>`}</div>
  </div>
</article>`;
}

/** The detail sheet: every signal behind the verdict, the source, and other stores' prices. */
export function detail(d) {
  const a = assess(d);
  const st = store(d.store);
  const cat = category(d.cat);
  const src = source(d.src);
  const rows = [{ store: d.store, now: d.now, url: d.url, via: d.via }, ...(d.alt || [])]
    .sort((x, y) => x.now - y.now)
    .map((r) => `<tr><td><span class="storetag" style="background:${store(r.store).color}">${esc(store(r.store).name)}</span></td><td><b>${money(r.now)}</b></td><td>${r.via === 'store' ? 'store page' : 'deals roundup'}</td><td><a href="${esc(r.url)}" target="_blank" rel="noopener nofollow">open ›</a></td></tr>`).join('');
  return `<button class="detail__close" data-close aria-label="Close">✕</button>
<div class="detail__top">
  <div class="detail__art" style="background:${tileBackground(cat.hue)}">${productArt(d.kind, accentFor(d))}</div>
  <div class="detail__info">
    <div class="card__store"><span class="storetag" style="background:${st.color}">${esc(st.name)}</span><span class="card__cat">${cat.icon} ${esc(cat.name)}</span></div>
    <h3>${esc(d.name)}</h3>
    ${priceHtml(d)}
    <div class="verdict"><span class="verdict__pill ${a.verdict.css}">${a.verdict.label}</span><span>${esc(a.verdict.blurb)}</span><span class="verdict__score">${a.score}/100</span></div>
    <p class="card__proof">Price checked <b>${shortTime(d.checked)}</b> (${d.checked}) · ${d.cur || 'USD'}${d.cond ? ' · ' + esc(d.cond) : ''}</p>
    <div class="card__cta"><a href="${esc(d.url)}" target="_blank" rel="noopener nofollow">View deal at ${esc(st.name)} ›</a></div>
  </div>
</div>
<div class="detail__evidence">
  <h4>Evidence behind the verdict</h4>
  <ul>${a.signals.map((s) => `<li data-mark="${s.ok}">${esc(s.text)}</li>`).join('')}</ul>
  <h4>Price comparison</h4>
  <table class="compare">${rows}</table>
  <h4>Source</h4>
  <p class="card__proof">${d.via === 'store' ? `Read directly from the store's product page at ${d.checked}.` : ''} ${src ? `Listed in <a href="${esc(src.url)}" target="_blank" rel="noopener nofollow">${esc(src.name)}</a> (updated ${esc(src.updated)}).` : ''} ${d.note ? esc(d.note) : ''}</p>
</div>`;
}
