// countdown.js: the live clocks: Cyber Monday countdown (midnight US Eastern, Nov 30 2026) and the UTC clock.
export const CYBER_MONDAY = Date.parse('2026-11-30T05:00:00Z');
export const CYBER_MONDAY_END = Date.parse('2026-12-01T05:00:00Z');

const pad = (n) => String(n).padStart(2, '0');

export function remaining(to, now = Date.now()) {
  const s = Math.max(0, Math.floor((to - now) / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60, done: s === 0 };
}

export function startClocks({ compact, blocks, clock }) {
  const tick = () => {
    const now = Date.now();
    const live = now >= CYBER_MONDAY && now < CYBER_MONDAY_END;
    const r = remaining(live ? CYBER_MONDAY_END : CYBER_MONDAY, now);
    if (compact) compact.textContent = live ? `LIVE · ends ${pad(r.h)}:${pad(r.m)}:${pad(r.s)}` : `${r.d}d ${pad(r.h)}:${pad(r.m)}:${pad(r.s)}`;
    if (blocks) for (const k of ['d', 'h', 'm', 's']) { const el = blocks.querySelector(`[data-t="${k}"]`); if (el) el.textContent = pad(r[k]); }
    if (clock) clock.textContent = new Date(now).toUTCString().replace('GMT', 'UTC');
  };
  tick();
  return setInterval(tick, 1000);
}
