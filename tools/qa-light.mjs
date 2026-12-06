// Audit cahaya per shot (STANDAR 001: "yang diomongin = yang dilihat" juga berarti bendanya TERBACA, tidak silau / tidak tenggelam).
//   node tools/qa-light.mjs 017            → tabel per shot + temuan
//   node tools/qa-light.mjs 002-038 --sum  → ringkasan per episode
// Diukur di frame saat kata SUBJ diucapkan (+0.35 s), di dalam kotak subjek (SUBJ → __frameChk) dan di seluruh frame:
//   L      = luminans rata-rata (0..1, sRGB)        clip = % piksel ≥ 0.94 (putih terbakar)   crush = % piksel ≤ 0.06 (hitam pekat)
//   kon    = kontras subjek (simpangan baku L)       beda = |L subjek − L sekeliling| (subjek terpisah dari latar)
// Temuan:
//   SILAU  : L > 0.80 dengan kontras < 0.12, atau clip > 50 % dengan kontras < 0.15 (kertas/mobil putih kehilangan detail;
//            kertas putih yang tulisannya tetap terbaca = kontras tinggi = tidak dianggap silau)
//   GELAP  : subjek L < 0.16 atau crush > 45 %      (benda tenggelam)
//   DATAR  : kon < 0.05 dan beda < 0.04             (benda menyatu dengan latar, tidak terbaca)
// Shot Opa (HOST_SHOTS) dan penutup tidak diukur. Pengecualian sengaja: LIGHT_OK=['shotId',...] di story.js.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildEpisode, EP_DIR, loadWords } from './lib.mjs';
import { launchBrowser } from './gate.mjs';

const args = process.argv.slice(2), SUM = args.includes('--sum'), FIX = args.includes('--fix');
const spec = args.find(a => !a.startsWith('--'));
if (!spec) { console.log('Pakai: node tools/qa-light.mjs 017 | 002-038 [--sum]'); process.exit(1); }
const all = fs.readdirSync(EP_DIR).filter(d => /^\d{3}-/.test(d)).sort();
const slugs = /^\d{3}-\d{3}$/.test(spec) ? (([a, b]) => all.filter(d => +d.slice(0, 3) >= a && +d.slice(0, 3) <= b))(spec.split('-').map(Number)) : all.filter(d => d.startsWith(spec.padStart(3, '0')));
const norm = s => s.toLowerCase().replace(/[.,:;!?…"“”()]+/g, '').replace(/\.\.\./g, '');

export const LIM = { hiL: .80, hiClip: .20, loL: .16, loCrush: .45, flatK: .05, flatD: .04 };
const browser = await launchBrowser();
let exitBad = 0;
for (const slug of slugs) {
  const file = path.join(EP_DIR, slug, 'story.js'); if (!fs.existsSync(file)) continue;
  const src = fs.readFileSync(file, 'utf8');
  const page = await browser.newPage({ viewport: { width: 270, height: 480 } });
  await page.goto(pathToFileURL(buildEpisode(slug)).href + '?render=1');
  try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch { console.log(`✖ ${slug}: halaman tidak siap`); await page.close(); continue; }
  const shots = await page.evaluate('window.__SHOTS'), END = await page.evaluate('window.__END');
  const hm = src.match(/HOST_SHOTS\s*=\s*\[([^\]]*)\]/), host = new Set(hm ? [...hm[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : []);
  const om = src.match(/LIGHT_OK\s*=\s*\[([^\]]*)\]/), okSet = new Set(om ? [...om[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : []);
  const subj = {}; for (const m of src.matchAll(/(\w+):\{say:'([^']+)'(?:,n:(\d+))?,at:/g)) subj[m[1]] = { say: m[2], n: +(m[3] || 1) };
  const words = loadWords(path.join(EP_DIR, slug, 'words.json'));
  const sayT = (w, n) => { let k = 0; for (const [x, s] of words) if (norm(x) === norm(w)) { k++; if (k === n) return s; } return null; };
  const rows = [];
  const measure = (t, ov) => page.evaluate(([t, ov]) => {
      window.__lightOv = ov || null;
      window.__drawFrame(t); const fc = window.__frameChk ? window.__frameChk(t) : null;
      const src = document.querySelector('canvas'), W = 90, H = 160, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(src, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data, Ls = new Float32Array(W * H); for (let p = 0; p < W * H; p++) Ls[p] = (.2126 * d[p * 4] + .7152 * d[p * 4 + 1] + .0722 * d[p * 4 + 2]) / 255;
      const stat = (x0, y0, x1, y1, inv) => { let n = 0, s = 0, s2 = 0, cl = 0, cr = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const inBox = x >= x0 && x < x1 && y >= y0 && y < y1; if (inBox === !!inv) continue; const l = Ls[y * W + x]; n++; s += l; s2 += l * l; if (l >= .94) cl++; if (l <= .06) cr++; }
        if (!n) return null; const m = s / n; return { L: m, sd: Math.sqrt(Math.max(0, s2 / n - m * m)), clip: cl / n, crush: cr / n }; };
      let box = null; if (fc && !fc.hidden) { const x0 = Math.max(0, Math.floor(fc.x0 * W)), x1 = Math.min(W, Math.ceil(fc.x1 * W)), y0 = Math.max(0, Math.floor(fc.y0 * H)), y1 = Math.min(H, Math.ceil(fc.y1 * H)); if (x1 - x0 > 2 && y1 - y0 > 2) box = [x0, y0, x1, y1]; }
      const all = stat(0, 0, W, H, false); const sub = box ? stat(...box, false) : null, around = box ? stat(...box, true) : null; window.__lightOv = null;
      return { all, sub, around, box: !!box };
    }, [t, ov]);
  const verdict = r => { const S = r.sub || r.all, A = r.around || r.all, f = [];
    if ((S.L > LIM.hiL && S.sd < .12) || (S.clip > .5 && S.sd < .15)) f.push('SILAU'); if (S.L < LIM.loL || S.crush > LIM.loCrush) f.push('GELAP');
    if (r.sub && S.sd < LIM.flatK && Math.abs(S.L - A.L) < LIM.flatD) f.push('DATAR'); return f; };
  const fm = src.match(/const LIGHT_FIX=(\{[^\n]*\});/); const fixes = fm ? JSON.parse(fm[1].replace(/(\w+):/g, '"$1":')) : {};
  for (let i = 0; i < shots.length - 1; i++) {
    const [t0, id] = shots[i], t1 = shots[i + 1][0];
    if (host.has(id)) continue;
    const st = subj[id] ? sayT(subj[id].say, subj[id].n) : null;
    const t = Math.min(t1 - .05, Math.max(t0 + .05, (st ?? (t0 + t1) / 2) + .35));
    const tm = (t0 + t1) / 2, r = await measure(t), rm = Math.abs(tm - t) > .3 ? await measure(tm) : null;
    const S = r.sub || r.all, A = r.around || r.all, f = [];
    if ((S.L > LIM.hiL && S.sd < .12) || (S.clip > .5 && S.sd < .15)) f.push('SILAU');
    if (S.L < LIM.loL || S.crush > LIM.loCrush) f.push('GELAP');
    if (r.sub && S.sd < LIM.flatK && Math.abs(S.L - A.L) < LIM.flatD) f.push('DATAR');
    if (rm) verdict(rm).forEach(x => { if (!f.includes(x)) f.push(x); });
    let fixed = null;
    if (FIX && f.length && !okSet.has(id)) {
      const C = f.includes('SILAU') && !f.includes('GELAP') ? [.8, .6, .45, .35, .28].map(e => ({ exp: e })) : [[.8, 1], [1.4, 1], [2, 1], [2.8, 1], [2.8, 1.2], [3.6, 1.3], [4.5, 1.45], [6, 1.6]].map(([k, e]) => ({ key: k, exp: e }));
      for (const c of C) { const ov = { ...fixes, [id]: c }, r2 = await measure(t, ov), r3 = rm ? await measure(tm, ov) : null; if (!verdict(r2).length && !(r3 && verdict(r3).length)) { fixed = c; break; } }
      if (!fixed) fixed = C[C.length - 1]; fixes[id] = fixed;
    }
    if (f.length && !okSet.has(id)) { const od = path.join(path.dirname(EP_DIR), 'qa', slug); fs.mkdirSync(od, { recursive: true }); await page.evaluate(t => window.__drawFrame(t), t); await page.screenshot({ path: path.join(od, `light-${id}.png`) }); }
    rows.push({ fixed, id, t, L: S.L, clip: S.clip, crush: S.crush, kon: S.sd, beda: Math.abs(S.L - A.L), sub: r.box, f: f.filter(() => !okSet.has(id)) });
  }
  await page.close();
  if (FIX && Object.keys(fixes).length) { let s2 = fs.readFileSync(file, 'utf8').replace(/\/\/ LIGHT_FIX —[^\n]*\nconst LIGHT_FIX=\{[^\n]*\};\n/, '');
    const line = '// LIGHT_FIX — cahaya terbaca per shot (tools/qa-light.mjs --fix): key = lampu lembut dari kamera, exp = pengali eksposur\nconst LIGHT_FIX=' + JSON.stringify(fixes).replace(/"(\w+)":/g, '$1:') + ';\n';
    const i = s2.indexOf('//@@SFX'); s2 = s2.slice(0, i) + line + s2.slice(i); fs.writeFileSync(file, s2); console.log(`  ↳ LIGHT_FIX ditulis untuk ${Object.keys(fixes).length} shot`); }
  const bad = rows.filter(r => r.f.length); exitBad += bad.length;
  if (SUM) { console.log(`${slug}: ${bad.length}/${rows.length} shot bermasalah${bad.length ? ' — ' + bad.map(r => `${r.id}:${r.f.join('+')}`).join(' ') : ' ✔'}`); continue; }
  console.log(`\n${slug} — audit cahaya (${rows.length} shot cerita)`);
  console.log('  id            t      L    clip  crush  kon   beda  temuan');
  for (const r of rows) console.log(`  ${r.id.padEnd(12)} ${r.t.toFixed(1).padStart(5)}s ${r.L.toFixed(2)}  ${(r.clip * 100).toFixed(0).padStart(3)}%  ${(r.crush * 100).toFixed(0).padStart(3)}%  ${r.kon.toFixed(2)}  ${r.beda.toFixed(2)}  ${r.f.length ? '✖ ' + r.f.join(' + ') + (r.fixed ? ' → ' + JSON.stringify(r.fixed) : '') : '✔'}${r.sub ? '' : ' (tanpa kotak subjek)'}`);
  console.log(`  ⇒ ${bad.length ? bad.length + ' shot perlu cahaya diperbaiki' : 'cahaya aman'}`);
}
await browser.close();
process.exitCode = exitBad ? 1 : 0;
