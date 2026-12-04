// Render specific seconds of an episode (fast iteration) + framing check of the shot subject (SUBJ).
//   node tools/qa-at.mjs 027 11.5,12.9            -> qa/<slug>/at/t11.50.png ...
//   node tools/qa-at.mjs 027 0 "GN.toArray()"     -> also evaluates an expression in the page scope (window.__eval)
// Does not wipe qa/<slug> (unlike qa.mjs). Prints: time, shot id, subject bbox (x0–x1, y0–y1 as 0..1 of the frame).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { resolveEpisode, buildEpisode, ROOT } from './lib.mjs';

const [q, list, expr] = process.argv.slice(2);
if (!q || !list) { console.log('Pakai: node tools/qa-at.mjs 027 11.5,12.9 ["ekspresi"]'); process.exit(1); }
const slug = resolveEpisode(q);
const html = buildEpisode(slug);
const dir = path.join(ROOT, 'qa', slug, 'at');
fs.mkdirSync(dir, { recursive: true });
let browser;
for (const channel of ['chrome', 'msedge', undefined]) { try { browser = await chromium.launch({ channel, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); break; } catch {} }
const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.goto(pathToFileURL(html).href + '?render=1');
try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch { console.error('Halaman tidak siap:', errors.join(' | ')); process.exit(1); }
for (const s of list.split(',').map(Number)) {
  await page.evaluate(t => window.__drawFrame(t), s);
  const f = path.join(dir, `t${s.toFixed(2)}.png`);
  await page.screenshot({ path: f });
  const fc = await page.evaluate(t => window.__frameChk ? window.__frameChk(t) : null, s);
  const id = await page.evaluate(t => (window.__SHOTS.filter(x => x[0] <= t).pop() || [0, '?'])[1], s);
  console.log(`${s.toFixed(2)} ${id}` + (fc ? ` subj x ${fc.x0.toFixed(2)}–${fc.x1.toFixed(2)} y ${fc.y0.toFixed(2)}–${fc.y1.toFixed(2)}${fc.behind ? ' (di belakang kamera)' : ''}` : '') + `  ${f}`);
}
if (expr) console.log(JSON.stringify(await page.evaluate(e => window.__eval ? window.__eval(e) : 'no __eval', expr)));
if (errors.length) console.log('⚠ Error di halaman:', errors.join(' | '));
await browser.close();
