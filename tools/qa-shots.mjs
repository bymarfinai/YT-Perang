// QA per shot: renders the middle frame of every shot (plus its length) into qa/<slug>/shots.html.
//   npm run qa:shots 003
// Pacing: a 'cut' = a shot plus the GLIDE beats that follow it without a cut. Cuts should vary 1.5–5 s
// (hook cuts ≤ 2.5 s). Flags cuts > 5.2 s and prints the rhythm.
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
const framing = [];
for (let i = 0; i < shots.length - 1; i++) {
  const [t0, id] = shots[i], t1 = Math.min(shots[i + 1][0], END);
  if (t1 <= t0) { rows.push([id, t0, 0, null]); continue; }
  const t = (t0 + t1) / 2;
  await page.evaluate(tt => window.__drawFrame(tt), t);
  // framing (only for shots listed in SUBJ): subject cut by the frame edge / too small / ends outside x 0.18–0.84
  for (const tt of [t0 + .05, t, t1 - .05]) {
    await page.evaluate(x => window.__drawFrame(x), tt);
    const fc = await page.evaluate(x => window.__frameChk ? window.__frameChk(x) : null, tt);
    if (!fc) continue;
    const why = [];
    if (fc.behind || fc.x0 < -.02 || fc.x1 > 1.02 || fc.y0 < -.02 || fc.y1 > 1.02) why.push('kepotong');
    else if (fc.x0 < .12 || fc.x1 > .88) why.push('mepet tepi');
    if (fc.x1 - fc.x0 < .3 && fc.y1 - fc.y0 < .2) why.push('kecil');
    if (why.length) framing.push(`${id}@${tt.toFixed(1)} ${why.join('+')} x ${fc.x0.toFixed(2)}–${fc.x1.toFixed(2)} y ${fc.y0.toFixed(2)}–${fc.y1.toFixed(2)}`);
  }
  await page.evaluate(tt => window.__drawFrame(tt), t);
  const f = `s${String(i).padStart(2, '0')}-${id}.png`;
  await page.screenshot({ path: path.join(dir, f) });
  rows.push([id, t0, t1 - t0, f]);
  process.stdout.write('.');
}
const glide = new Set(await page.evaluate('window.__GLIDE || []'));
await browser.close();
// group beats into cuts
const cuts = []; rows.forEach(r => { if (glide.has(r[0]) && cuts.length) { const c = cuts[cuts.length - 1]; c.ids.push(r[0]); c.d += r[2]; } else cuts.push({ ids: [r[0]], t0: r[1], d: r[2] }); });
const cutOf = {}; cuts.forEach((c, i) => c.ids.forEach(id => cutOf[id] = [i, c.d]));
const long = cuts.filter(c => c.d > 5.2);
fs.writeFileSync(path.join(dir, 'shots.html'), `<!doctype html><meta charset="utf-8"><title>Shots ${slug}</title>
<style>body{margin:0;background:#111;color:#ddd;font:13px system-ui}h1{font-size:16px;padding:12px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;padding:0 12px 12px}
figure{margin:0}img{width:100%;display:block;border-radius:6px}figcaption{padding:4px 2px}.bad{color:#ff6b5b}</style>
<h1>${slug} — ${rows.length} beat · ${cuts.length} cut · ${long.length} cut &gt; 5,2 s</h1><div class="g">${rows.map(([id, t0, d, f]) => `<figure>${f ? `<a href="${f}"><img src="${f}"></a>` : ''}<figcaption class="${cutOf[id][1] > 5.2 ? 'bad' : ''}">${glide.has(id) ? '↪ ' : ''}${id} · ${t0.toFixed(2)}s · ${d.toFixed(2)}s · cut#${cutOf[id][0]} ${cutOf[id][1].toFixed(1)}s</figcaption></figure>`).join('')}</div>`);
console.log(`\n✔ ${path.join(dir, 'shots.html')}`);
rows.forEach(([id, t0, d]) => { if (d <= 0) console.log(`⚠ beat ${id} @${t0.toFixed(2)}s durasi 0`); });
cuts.forEach(c => { if (c.d > 5.2) console.log(`⚠ cut ${c.ids.join('+')} @${c.t0.toFixed(2)}s ${c.d.toFixed(2)}s`); });
const hist = [0, 0, 0, 0, 0]; cuts.forEach(c => hist[Math.min(4, Math.floor(c.d))]++);
console.log(`ritme: ${cuts.length} cut · <1s:${hist[0]} 1–2s:${hist[1]} 2–3s:${hist[2]} 3–4s:${hist[3]} ≥4s:${hist[4]}`);
console.log('cut: ' + cuts.map(c => c.d.toFixed(1)).join(' '));
framing.forEach(x => console.log('⚠ framing ' + x));
if (errors.length) console.log('⚠ Error di halaman:', errors.join(' | '));
