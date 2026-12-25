// Membuat resep bongkar: node tools/forma/isi/buat.mjs [kunci …]  → tools/forma/isi/resep/<kunci>.json
import fs from 'node:fs';
import path from 'node:path';
import { DAFTAR } from './daftar.mjs';
import { NAMA } from './nama.mjs';
const asli = console.log; console.log = () => {}; const warn = console.warn; console.warn = () => {}; const { STOK } = await import('../stok-alutsista.mjs'); console.log = asli; console.warn = warn;
const minta = process.argv.slice(2), DIR = path.join(import.meta.dirname, 'resep'); fs.mkdirSync(DIR, { recursive: true });
/** satu baris per isi daftar supaya enak dibaca dan dibandingkan, tetap kecil */
export const tulisan = d => '{\n' + Object.entries(d).map(([k, v]) => ` ${JSON.stringify(k)}: ` + (Array.isArray(v) && typeof v[0] === 'object' ? '[\n' + v.map(q => '  ' + JSON.stringify(q)).join(',\n') + '\n ]' : JSON.stringify(v))).join(',\n') + '\n}\n';
for (const [kunci, fn, o] of DAFTAR) { if (minta.length && !minta.includes(kunci)) continue; const st = STOK.find(s => s.kunci === kunci); if (!st) { console.log('✘ tidak ada di stok:', kunci); continue; } const d = fn(st, o).jadi(), t = tulisan(d); fs.writeFileSync(path.join(DIR, kunci + '.json'), t); console.log('✔', kunci, (t.length / 1024).toFixed(1) + ' KB', d.isi.length + ' komponen', d.item.length + ' bagian'); }
fs.writeFileSync(path.join(DIR, 'nama.json'), JSON.stringify(NAMA));
