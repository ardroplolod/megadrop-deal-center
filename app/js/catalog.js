// catalog.js: the 17 departments, the store identities, and the derived numbers of each deal (discount, savings).
import { DEALS } from '../data/deals.js';
import { SOURCES } from '../data/sources.js';

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '⚡', hue: 205 },
  { id: 'gaming', name: 'Gaming', icon: '🎮', hue: 265 },
  { id: 'computers', name: 'Computers & Laptops', icon: '💻', hue: 220 },
  { id: 'phones', name: 'Smartphones', icon: '📱', hue: 190 },
  { id: 'audio', name: 'Audio & Headphones', icon: '🎧', hue: 330 },
  { id: 'tv', name: 'TVs & Displays', icon: '📺', hue: 240 },
  { id: 'appliances', name: 'Home Appliances', icon: '🧹', hue: 170 },
  { id: 'fashion', name: 'Fashion', icon: '🧥', hue: 15 },
  { id: 'shoes', name: 'Shoes', icon: '👟', hue: 28 },
  { id: 'watches', name: 'Watches & Accessories', icon: '⌚', hue: 45 },
  { id: 'beauty', name: 'Beauty & Personal Care', icon: '💄', hue: 320 },
  { id: 'kitchen', name: 'Home & Kitchen', icon: '🍳', hue: 8 },
  { id: 'furniture', name: 'Furniture', icon: '🛋️', hue: 32 },
  { id: 'fitness', name: 'Fitness & Sports', icon: '🏋️', hue: 145 },
  { id: 'toys', name: 'Toys', icon: '🧸', hue: 52 },
  { id: 'outdoor', name: 'Outdoor & Travel', icon: '🏕️', hue: 120 },
  { id: 'software', name: 'Software & Digital', icon: '💿', hue: 280 },
];

export const STORES = {
  walmart: { name: 'Walmart', color: '#0b5bd3' },
  amazon: { name: 'Amazon', color: '#232f3e' },
  bestbuy: { name: 'Best Buy', color: '#0a2a8a' },
  dell: { name: 'Dell', color: '#006bbd' },
  newegg: { name: 'Newegg', color: '#d35400' },
  lg: { name: 'LG', color: '#a50034' },
  homedepot: { name: 'The Home Depot', color: '#e2620e' },
  hoka: { name: 'HOKA', color: '#1c4fb4' },
  brooks: { name: 'Brooks Running', color: '#0e3a6b' },
  lululemon: { name: 'lululemon', color: '#c8102e' },
  leesa: { name: 'Leesa', color: '#1f3b57' },
  saatva: { name: 'Saatva', color: '#7a5c3e' },
  therabody: { name: 'Therabody', color: '#111111' },
  libernovo: { name: 'LiberNovo', color: '#3b3b44' },
  hatch: { name: 'Hatch', color: '#5b3f8c' },
  disney: { name: 'Disney+', color: '#113ccf' },
  peacock: { name: 'Peacock', color: '#000000' },
  paramount: { name: 'Paramount+', color: '#0064ff' },
  appletv: { name: 'Apple TV', color: '#1d1d1f' },
};

const byCat = new Map(CATEGORIES.map((c) => [c.id, c]));
export const category = (id) => byCat.get(id) || CATEGORIES[0];
export const store = (id) => STORES[id] || { name: id, color: '#333' };
export const source = (id) => SOURCES[id];
export const SOURCES_LIST = Object.values(SOURCES);

/** Whole-number percent off, always computed from the two prices, never taken from a store's label. */
export const pctOff = (now, was) => (was > now ? Math.round((1 - now / was) * 100) : 0);

// Each deal gets its derived numbers once, here, so every view agrees on them.
export const deals = DEALS.map((d, i) => ({
  ...d,
  idx: i,
  pct: pctOff(d.now, d.was),
  save: Math.round((d.was - d.now) * 100) / 100,
  hay: `${d.name} ${d.brand || ''} ${store(d.store).name} ${category(d.cat).name} ${(d.tags || []).join(' ')}`.toLowerCase(),
}));

/** Number of deals in each category and store, counted from the data itself. */
export function counts(list, key) {
  const m = new Map();
  for (const d of list) m.set(d[key], (m.get(d[key]) || 0) + 1);
  return m;
}

export const money = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
