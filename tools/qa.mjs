// Quick visual QA: renders still frames of an episode and writes qa/<slug>/index.html (contact sheet).
//   npm run qa 001                 -> 18 evenly spaced frames
//   npm run qa -- 001 5,12.5,27    -> specific timestamps (seconds)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { resolveEpisode, buildEpisode, ROOT } from './lib.mjs';

const [q, list] = process.argv.slice(2);
if (!q) { console.log('Pakai: npm run qa 001   atau   npm run qa -- 001 5,12.5,27'); process.exit(1); }
const slug = resolveEpisode(q);
const html = buildEpisode(slug);
const dir = path.join(ROOT, 'qa', slug);
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });

let browser;
for (const channel of ['chrome', 'msedge', undefined]) { try { browser = await chromium.launch({ channel, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); break; } catch {} }
const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver|GPU stall/.test(m.text())) errors.push(m.text()); });
await page.goto(pathToFileURL(html).href + '?render=1');
try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch (e) { console.error('Halaman tidak siap:', errors.join(' | ')); process.exit(1); }
const END = await page.evaluate('window.__END');
const times = list ? list.split(',').map(Number) : [...Array(18)].map((_, i) => +(0.5 + i * (END - 1) / 17).toFixed(1));
const files = [];
for (const t of times) {
  await page.evaluate(tt => window.__drawFrame(tt), t);
  const f = `t${t.toFixed(1).padStart(5, '0')}.png`;
  await page.screenshot({ path: path.join(dir, f) });
  files.push([t, f]);
  process.stdout.write('.');
}
await browser.close();
fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html><meta charset="utf-8"><title>QA ${slug}</title>
<style>body{margin:0;background:#111;color:#ddd;font:13px system-ui}h1{font-size:16px;padding:12px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;padding:0 12px 12px}
figure{margin:0}img{width:100%;display:block;border-radius:6px}figcaption{padding:4px 2px}</style>
<h1>${slug} — ${files.length} frame</h1><div class="g">${files.map(([t, f]) => `<figure><a href="${f}"><img src="${f}"></a><figcaption>${t}s</figcaption></figure>`).join('')}</div>`);
console.log(`\n✔ ${path.join(dir, 'index.html')}`);
if (errors.length) console.log('⚠ Error di halaman:', errors.join(' | '));
