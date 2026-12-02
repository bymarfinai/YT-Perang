// Turn beats that stay in the same place into longer moving shots (no cut): writes GLIDE into story.js.
// Usage: node tools/auto-glide.mjs NNN [--write] [--max 5] [--dur .8]   ·  opt-out per beat in story.js:  // noglide: id1 id2
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright'; import { buildEpisode } from './lib.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const n = process.argv[2], MAX = +(arg('--max') || 5), DUR = +(arg('--dur') || .8);
const dir = fs.readdirSync(path.join(ROOT, 'episodes')).find(d => d.startsWith(n)); const fp = path.join(ROOT, 'episodes', dir, 'story.js');
let src = fs.readFileSync(fp, 'utf8');
const NOG = new Set(((src.match(/\/\/ *noglide:(.*)/) || [])[1] || '').split(/[ ,]+/).filter(Boolean));
const html = buildEpisode(dir);
let b; for (const channel of ['chrome', 'msedge', undefined]) { try { b = await chromium.launch({ channel, args: ['--enable-unsafe-swiftshader'] }); break; } catch {} }
const p = await b.newPage({ viewport: { width: 216, height: 384 } }); await p.goto(pathToFileURL(html).href + '?render=1'); await p.waitForFunction('window.__ready===true', null, { timeout: 120000 });
const data = await p.evaluate(() => { const S = window.__SHOTS, E = window.__END; const out = []; for (let i = 0; i < S.length - 1; i++) { const t0 = S[i][0], t1 = Math.min(S[i + 1][0], E); out.push({ id: S[i][1], t0, d: t1 - t0, a: window.__rig(t0 + 1e-3), z: window.__rig(Math.max(t0, t1 - 1e-3)) }); } return { out, hook: window.__hookEnd }; });
await b.close();
const dist = (u, v, o) => Math.hypot(u[o] - v[o], u[o + 1] - v[o + 1], u[o + 2] - v[o + 2]);
const G = {}; const cuts = []; let cur = null, prev = null;
for (const x of data.out) {
  const near = prev && dist(prev.z, x.a, 0) < 16 && dist(prev.z, x.a, 3) < 22;
  const can = cur && near && x.t0 >= data.hook - 1e-3 && cur.t0 >= data.hook - 1e-3 && !NOG.has(x.id) && cur.d + x.d <= MAX + .15 && x.d > .35;
  if (can) { G[x.id] = DUR; cur.d += x.d; cur.ids.push(x.id); } else { cur = { t0: x.t0, d: x.d, ids: [x.id] }; cuts.push(cur); }
  prev = x;
}
console.log(cuts.map(c => `${c.t0.toFixed(1).padStart(5)} ${c.d.toFixed(1).padStart(4)}  ${c.ids.join('+')}`).join('\n'));
const h = [0, 0, 0, 0, 0, 0]; cuts.forEach(c => h[Math.min(5, Math.floor(c.d))]++); console.log(`${n}: cuts ${cuts.length} (beats ${data.out.length}) · <1:${h[0]} 1–2:${h[1]} 2–3:${h[2]} 3–4:${h[3]} 4–5:${h[4]} ≥5:${h[5]}`);
if (process.argv.includes('--write')) { const line = 'const GLIDE=' + JSON.stringify(G).replace(/"([\w-]+)":/g, '$1:') + ';';
  src = /const GLIDE=\{[^;]*\};/.test(src) ? src.replace(/const GLIDE=\{[^;]*\};/, line) : src.replace(/(const HOST_SHOTS=[^\n]*\n)/, `$1${line}\n`);
  fs.writeFileSync(fp, src); console.log('✔ GLIDE ditulis'); }
