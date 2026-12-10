// Register every Forma GLB a story uses (formaActor('key') / barang('key') / kit:'mr-..') in its meta.json "glb".
// Usage: node tools/forma/sync-glb.mjs 005 007 ...   (no args = all episodes with story.js)
import fs from 'node:fs'; import { ITEMS } from './kit-barang.mjs'; import { STYLES as GEDUNG, KOTA } from './kit-gedung.mjs';
const eps = fs.readdirSync('episodes').filter(d => fs.existsSync(`episodes/${d}/story.js`) && (process.argv.length < 3 || process.argv.slice(2).some(n => d.startsWith(n))));
for (const d of eps) {
  const src = fs.readFileSync(`episodes/${d}/story.js`, 'utf8'), keys = new Set();
  for (const m of src.matchAll(/formaActor\(\s*'([\w-]+)'/g)) keys.add(m[1]);
  for (const m of src.matchAll(/barang\(\s*'([\w-]+)'/g)) keys.add('barang-' + m[1]);
  for (const m of src.matchAll(/kit\s*:\s*'([\w-]+)'/g)) keys.add(m[1]);
  if (/\bformaBarracks\(/.test(src)) keys.add('fasad-barak-kayu');
  if (/\bbarang\(/.test(src)) for (const k of Object.keys(ITEMS)) if (new RegExp(`['"]${k}['"]`).test(src)) keys.add('barang-' + k);   // barang(k,...) inside loops
  for (const m of src.matchAll(/gedung\(\s*'([\w-]+)'/g)) keys.add('gedung-' + m[1]);
  if (/\bgedung\(/.test(src)) for (const k of Object.keys(GEDUNG)) if (new RegExp(`['"]${k}['"]`).test(src)) keys.add('gedung-' + k);   // gedung(k,...) inside loops
  for (const m of src.matchAll(/kota\(\s*'([\w-]+)'/g)) keys.add('kota-' + m[1]);
  for (const m of src.matchAll(/kendaraan\(\s*'([\w-]+)'/g)) keys.add('kendaraan-' + m[1]);
  if (!keys.size) continue;
  const mp = `episodes/${d}/meta.json`, meta = JSON.parse(fs.readFileSync(mp, 'utf8')); meta.glb = meta.glb || {};
  let add = 0; for (const k of keys) { const f = `assets/forma/${k}.glb`; if (!fs.existsSync(f)) { console.warn(`! ${d}: ${f} belum ada`); continue; } if (meta.glb[k] !== f) { meta.glb[k] = f; add++; } }
  fs.writeFileSync(mp, JSON.stringify(meta, null, 2) + '\n'); console.log(d, '+' + add, 'glb (total', Object.keys(meta.glb).length + ')');
}
