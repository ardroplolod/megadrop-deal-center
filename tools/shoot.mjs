// tools/shoot.mjs: takes the site's screenshots in real Chrome over the DevTools protocol (Node 22, no packages).
// Each shot in shots.json names a URL path, a viewport, optional page actions, and an output file; console errors
// and uncaught exceptions are printed so a broken render never goes unnoticed.
//   node serve.ts --port 8137 &   then   node tools/shoot.mjs http://localhost:8137 shots.json screenshots
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [base, specFile, outDir] = process.argv.slice(2);
const shots = JSON.parse(readFileSync(specFile, 'utf8'));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--disable-gpu',
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'shoot-'))}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* not up yet */ }
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

const ws = new WebSocket(await target());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
const problems = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') problems.push('exception: ' + m.params.exceptionDetails.exception?.description);
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) problems.push(`console.${m.params.type}: ` + m.params.args.map((a) => a.value ?? a.description).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') problems.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, (m) => (m.error ? reject(new Error(method + ': ' + m.error.message)) : resolve(m.result)));
  ws.send(JSON.stringify({ id, method, params }));
});
const run = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;

await send('Runtime.enable');
await send('Log.enable');
await send('Page.enable');
for (const s of shots) {
  const mobile = s.viewport.width < 768;
  await send('Emulation.setDeviceMetricsOverride', { width: s.viewport.width, height: s.viewport.height, deviceScaleFactor: s.scale || 1, mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(150);
  await send('Page.navigate', { url: base + s.path });
  await sleep(1200);
  for (const js of s.actions || []) { await run(js); await sleep(400); }
  const shot = await send('Page.captureScreenshot', { format: s.file.endsWith('.png') ? 'png' : 'jpeg', quality: s.quality || 82, captureBeyondViewport: false });
  writeFileSync(join(outDir, s.file), Buffer.from(shot.data, 'base64'));
  console.log('wrote', s.file, Math.round(Buffer.from(shot.data, 'base64').length / 1024) + ' KiB');
}
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no console errors or exceptions');
ws.close();
chrome.kill();
