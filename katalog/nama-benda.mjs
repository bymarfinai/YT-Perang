// Ambil nama, kelompok, tipe acuan, dan tahun benda dari generatornya (stok alutsista, cerita, perang) → katalog/nama-benda.json.
// Dijalankan sendiri oleh `node katalog/katalog.cjs` kalau ada kit yang berubah (±15 detik). Tidak mengubah aset apa pun.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const SINI = path.dirname(fileURLToPath(import.meta.url)), F = path.join(SINI, '../tools/forma'), warn = console.log, err = console.error; console.log = console.error = console.warn = () => {};
const A = await import(path.join(F, 'stok-alutsista.mjs')), C = await import(path.join(F, 'stok-cerita.mjs')), P = await import(path.join(F, 'stok-perang.mjs')); console.log = warn; console.error = err;
const out = {}, isi = (k, d, kit) => { if (d && d.nama) out[k] = [d.nama, d.kelompok || '', d.acuan || '', d.tahun || 0, kit]; };
for (const d of P.STOK) isi(d.kunci, d, 'stok-perang.mjs');
for (const [k, d] of Object.entries(C.DATA)) isi(k, d, C.KIT[C.ASAL[k]]);
for (const [k, d] of Object.entries(A.DATA)) isi(k, d, A.ASAL[k]);
fs.writeFileSync(path.join(SINI, 'nama-benda.json'), '{"_":' + JSON.stringify(process.argv[2] || '') + ',\n' + Object.keys(out).sort().map(k => JSON.stringify(k) + ':' + JSON.stringify(out[k])).join(',\n') + '}\n');
console.log(`katalog/nama-benda.json: ${Object.keys(out).length} benda`);
