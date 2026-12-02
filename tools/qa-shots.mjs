// QA per shot: renders the middle frame of every shot (plus its length) into qa/<slug>/shots.html.
//   npm run qa:shots 003
// Flags any shot longer than 3.2 s (pacing rule).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { resolveEpisode, buildEpisode, ROOT } from './lib.mjs';

const q = process.argv[2];
if (!q) { console.log('Pakai: npm run qa:shots 003'); process.exit(1); }
const slug = resolveEpisode(q);
const html = buildEpisode(slug);
const dir = path.join(ROOT, 'qa', slug);
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (/^s\d+-.*\.png$/.test(f)) fs.rmSync(path.join(dir, f));

let browser;
for (const channel of ['chrome', 'msedge', undefined]) { try { browser = await chromium.launch({ channel, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); break; } catch {} }
const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver|GPU stall/.test(m.text())) errors.push(m.text()); });
await page.goto(pathToFileURL(html).href + '?render=1');
try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch (e) { console.error('Halaman tidak siap:', errors.join(' | ')); process.exit(1); }
const END = await page.evaluate('window.__END');
const shots = await page.evaluate('window.__SHOTS');
const rows = [];
for (let i = 0; i < shots.length - 1; i++) {
  const [t0, id] = shots[i], t1 = Math.min(shots[i + 1][0], END);
  if (t1 <= t0) { rows.push([id, t0, 0, null]); continue; }
  const t = (t0 + t1) / 2;
  await page.evaluate(tt => window.__drawFrame(tt), t);
  const f = `s${String(i).padStart(2, '0')}-${id}.png`;
  await page.screenshot({ path: path.join(dir, f) });
  rows.push([id, t0, t1 - t0, f]);
  process.stdout.write('.');
}
await browser.close();
const long = rows.filter(r => r[2] > 3.2);
fs.writeFileSync(path.join(dir, 'shots.html'), `<!doctype html><meta charset="utf-8"><title>Shots ${slug}</title>
<style>body{margin:0;background:#111;color:#ddd;font:13px system-ui}h1{font-size:16px;padding:12px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;padding:0 12px 12px}
figure{margin:0}img{width:100%;display:block;border-radius:6px}figcaption{padding:4px 2px}.bad{color:#ff6b5b}</style>
<h1>${slug} — ${rows.length} shot · ${long.length} terlalu panjang</h1><div class="g">${rows.map(([id, t0, d, f]) => `<figure>${f ? `<a href="${f}"><img src="${f}"></a>` : ''}<figcaption class="${d > 3.2 ? 'bad' : ''}">${id} · ${t0.toFixed(2)}s · ${d.toFixed(2)}s</figcaption></figure>`).join('')}</div>`);
console.log(`\n✔ ${path.join(dir, 'shots.html')}`);
rows.forEach(([id, t0, d]) => { if (d > 3.2 || d <= 0) console.log(`⚠ shot ${id} @${t0.toFixed(2)}s durasi ${d.toFixed(2)}s`); });
if (errors.length) console.log('⚠ Error di halaman:', errors.join(' | '));
