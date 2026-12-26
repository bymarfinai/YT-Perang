// Membuat resep bongkar: node tools/forma/isi/buat.mjs [kunci …]  → tools/forma/isi/resep/<kunci>.json
import fs from 'node:fs';
import path from 'node:path';
import { semuaBaris } from './daftar.mjs';
import { NAMA } from './nama.mjs';
const asli = console.log; console.log = () => {}; const warn = console.warn; console.warn = () => {}; const { STOK } = await import('../stok-alutsista.mjs'); console.log = asli; console.warn = warn;
const minta = process.argv.slice(2), DIR = path.join(import.meta.dirname, 'resep'); fs.mkdirSync(DIR, { recursive: true });
/** satu baris per isi daftar supaya enak dibaca dan dibandingkan, tetap kecil */
export const tulisan = d => '{\n' + Object.entries(d).map(([k, v]) => ` ${JSON.stringify(k)}: ` + (Array.isArray(v) && typeof v[0] === 'object' ? '[\n' + v.map(q => '  ' + JSON.stringify(q)).join(',\n') + '\n ]' : JSON.stringify(v))).join(',\n') + '\n}\n';
/** ruang yang isinya sudah dipasang di generator (kaca-ruang.mjs): bagian resep yang akan dobel dibuang */
const RUANG = /^(rakruang|mejaruang|kursiruang)$/, SOPIR = /^sopir$/, SUDAH = Object.fromEntries([[RUANG, 'radar-menara-raksasa-37 pengacau-truk-ketapel-drone-15 radar-truk-dua-elips-55 radar-papan-jala-menara-kayu-39 pengacau-piring-truk-13 radar-truk-dua-palung-tiang-00 radar-piring-raksasa-41 rudal-scud-65 peluncur-roket-kabin-antiranjau-89 peluncur-roket-berat-12-04 peluncur-roket-dua-blok-85'], [SOPIR, 'rudal-antiudara-rantai-rendah-76 rudal-antiudara-rantai-enam-tabung-16'], [/^(awak|keranjang)$/, 'rudal-antiudara-rantai-rel-udara-69']].flatMap(([p, d]) => d.split(' ').map(k => [k, p])));
for (const [kunci, fn, o] of semuaBaris(STOK)) { if (minta.length && !minta.includes(kunci)) continue; const st = STOK.find(s => s.kunci === kunci); if (!st) { console.log('✘ tidak ada di stok:', kunci); continue; } const R = fn(st, o); if (!R) { console.log('✘', kunci, 'badan tidak dikenali'); continue; } const d = R.jadi(); if (SUDAH[kunci]) d.isi = d.isi.filter(q => !SUDAH[kunci].test(q.id)); const t = tulisan(d); fs.writeFileSync(path.join(DIR, kunci + '.json'), t); console.log('✔', kunci, (t.length / 1024).toFixed(1) + ' KB', d.isi.length + ' komponen', (d.item || []).length + ' bagian', R.lepas?.length ? '| tidak muat: ' + R.lepas.join(' ') : ''); }
fs.writeFileSync(path.join(DIR, 'nama.json'), JSON.stringify(NAMA));
