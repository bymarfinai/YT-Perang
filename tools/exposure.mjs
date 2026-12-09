// Exposure sheet otomatis untuk episode yang sudah dianimasikan (STANDAR 001, skill motion-shorts-3d §3.2).
//   node tools/exposure.mjs 017            → tulis/perbarui blok exposure sheet di atas `const S=[` di story.js
//   node tools/exposure.mjs 002-038        → rentang episode
//   node tools/exposure.mjs 017 --print    → tampilkan saja, tidak menulis
//
// Satu baris per shot:  // id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak
//   Narasi → Layar : kalimat yang terdengar di shot itu → kata kunci SUBJ dan benda yang tampil
//   Aksi           : opa (HOST_SHOTS) · glide (sambung dari shot sebelumnya) · flash-forward · penutup
//   Suara          : efek dari SFX/IMPACTS yang jatuh di dalam shot
//   Kamera         : potongan rig (case) shot itu atau shot dasarnya (BASE)
//   Subjek         : objek di subjBox(...) SUBJ
//   Momen puncak   : detik kata SUBJ diucapkan
// Blok ditandai `// @@EXPOSURE` … `// @@EXPOSURE-END` supaya bisa ditulis ulang tanpa menyentuh kode.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildEpisode, EP_DIR, loadWords } from './lib.mjs';
import { launchBrowser } from './gate.mjs';

const args = process.argv.slice(2), PRINT = args.includes('--print');
const spec = args.find(a => !a.startsWith('--'));
if (!spec) { console.log('Pakai: node tools/exposure.mjs 017 | 002-038 [--print]'); process.exit(1); }
const all = fs.readdirSync(EP_DIR).filter(d => /^\d{3}-/.test(d)).sort();
let slugs;
if (/^\d{3}-\d{3}$/.test(spec)) { const [a, b] = spec.split('-').map(Number); slugs = all.filter(d => +d.slice(0, 3) >= a && +d.slice(0, 3) <= b); }
else slugs = all.filter(d => d.startsWith(spec.padStart(3, '0')));

const norm = s => s.toLowerCase().replace(/[.,:;!?…"“”()]+/g, '').replace(/\.\.\./g, '');
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const browser = await launchBrowser();
for (const slug of slugs) {
  const file = path.join(EP_DIR, slug, 'story.js');
  if (!fs.existsSync(file)) continue;
  let src = fs.readFileSync(file, 'utf8');
  if (!/const S=\[/.test(src)) { console.log(`– ${slug}: tidak ada S`); continue; }
  const page = await browser.newPage({ viewport: { width: 270, height: 480 } });
  await page.goto(pathToFileURL(buildEpisode(slug)).href + '?render=1');
  try { await page.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch { console.log(`✖ ${slug}: halaman tidak siap`); await page.close(); continue; }
  const shots = await page.evaluate('window.__SHOTS'), END = await page.evaluate('window.__END');
  const glide = new Set(await page.evaluate('window.__GLIDE || []'));
  let sfxT = await page.evaluate('(typeof SFX_EVENTS!=="undefined")?SFX_EVENTS.map(e=>[e[0],String(e[1]).match(/S\\.(\\w+)/g)||[]]):[]').catch(() => []);
  const impT = await page.evaluate('(typeof IMPACTS!=="undefined")?IMPACTS.map(e=>e[0]):[]').catch(() => []);
  let flash = await page.evaluate('(typeof FLASH_FWD!=="undefined")?FLASH_FWD:[]').catch(() => []);
  await page.close();
  const words = loadWords(path.join(EP_DIR, slug, 'words.json')).map(([w, s, e]) => ({ w, s, e }));
  const anchor = (w, n = 1) => { let k = 0; for (const x of words) if (norm(x.w) === norm(w)) { k++; if (k === n) return x.s; } return null; };
  if (!sfxT.length) { const m = src.match(/const SFX_EVENTS=\[([\s\S]*?)\n\];?/); if (m) for (const e of m[1].matchAll(/\[(?:A\('([^']+)'(?:,(\d+))?\)([+-][\d.]+)?|([\d.]+)),\(S,w\)=>([^\]]*?)\](?=,|\s*$)/g)) { const t = e[4] != null ? +e[4] : (anchor(e[1], +(e[2] || 1)) ?? -1) + (+e[3] || 0); sfxT.push([t, e[5].match(/S\.(\w+)/g) || []]); } }
  if (!flash.length) { const m = src.match(/FLASH_FWD\s*=\s*\[([^\]]*)\]/); if (m) [...m[1].matchAll(/'([^']+)'/g)].forEach(x => flash.push(x[1])); }
  const hm = src.match(/HOST_SHOTS\s*=\s*\[([^\]]*)\]/), host = new Set(hm ? [...hm[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : []);
  const bm = src.match(/const BASE=\{([^}]*)\}/), base = {}; if (bm) [...bm[1].matchAll(/(\w+):'(\w+)'/g)].forEach(([, a, b]) => base[a] = b);
  const subj = {}; for (const m of src.matchAll(/(\w+):\{say:'([^']+)'(?:,n:(\d+))?,at:([^}]*?)\}(?=\s*,|\s*\n|\s*$)/g)) { const objs = [...m[4].matchAll(/subjBox\(([^)]*)\)/g)].map(x => x[1].replace(/\.\.\./g, '').trim()).join(', ') || clip(m[4].trim(), 24); subj[m[1]] = { say: m[2], n: +(m[3] || 1), objs }; }
  const cam = id => { const re = new RegExp(`case '${id}':([^\\n]*?)(?:break;|case '|$)`); const m = src.match(re); return m ? m[1] : null; };
  const camOf = id => { let c = cam(id); if (c == null && base[id]) c = cam(base[id]); if (c == null) return host.has(id) ? 'HOSTCAM (Opa)' : '-';
    const fov = (c.match(/fov\s*=\s*([\d.]+)/) || [])[1]; const call = (c.match(/(?:O|BC|P3|XCAM|HOSTCAM|[A-Z]\w*)\(\s*[^;]{0,46}/) || [''])[0]; return clip(call.replace(/\s+/g, ''), 48) + (fov ? ` fov${fov}` : ''); };
  const sayTime = (w, n) => { let k = 0; for (const x of words) if (norm(x.w) === norm(w)) { k++; if (k === n) return x.s; } return null; };
  const rows = shots.map(([t0, id], i) => {
    const t1 = i + 1 < shots.length ? shots[i + 1][0] : END;
    const heard = words.filter(x => x.s >= t0 - .05 && x.s < t1 - .05).map(x => x.w).join(' ');
    const sj = subj[id], aksi = [host.has(id) && 'opa', glide.has(id) && 'glide', flash.includes(id) && 'flash-forward', i === shots.length - 1 && 'penutup'].filter(Boolean).join(' · ') || 'cerita';
    const fx = [...new Set(sfxT.filter(([t]) => t >= t0 && t < t1).flatMap(([, f]) => f.map(x => x.slice(2))))]; if (impT.some(t => t >= t0 && t < t1)) fx.push('impact');
    const nl = sj ? `"${clip(heard, 46)}" → '${sj.say}' = ${clip(sj.objs, 34)}` : (host.has(id) ? `"${clip(heard, 46)}" → Opa` : `"${clip(heard, 46)}"`);
    const peak = sj ? sayTime(sj.say, sj.n) : null;
    return `// ${id} | ${nl} | ${aksi} | ${fx.length ? clip(fx.join(','), 30) : '-'} | ${camOf(id)} | ${sj ? clip(sj.objs, 30) : (host.has(id) ? 'Opa' : '-')} | ${peak != null ? peak.toFixed(2) + 's' : '-'}`;
  });
  const block = ['// @@EXPOSURE — exposure sheet (tools/exposure.mjs; ditulis ulang otomatis, jangan diedit manual)', '// id | Narasi → Layar | Aksi | Suara | Kamera | Subjek | Momen puncak', ...rows, '// @@EXPOSURE-END', ''].join('\n');
  if (PRINT) { console.log(`== ${slug}\n${block}`); continue; }
  src = src.replace(/\/\/ @@EXPOSURE[^\n]*\n[\s\S]*?\/\/ @@EXPOSURE-END\n/, '');
  const i = src.indexOf('const S=['), ls = src.lastIndexOf('\n', i - 1) + 1;
  src = /^\s*$/.test(src.slice(ls, i)) ? src.slice(0, ls) + block + src.slice(ls) : src.slice(0, i) + '\n' + block + src.slice(i);
  fs.writeFileSync(file, src);
  console.log(`✔ ${slug}: ${rows.length} shot, ${rows.filter(r => r.includes('→')).length} baris Narasi → Layar`);
}
await browser.close();
