#!/usr/bin/env node
// Titik duduk, berdiri, dan kamera di dalam benda stok (kokpit, tank, parit, kapal selam): dipakai menaruh orang di ruang sempit supaya tidak menembus dinding. Dicek cek-alur.py (055 ke atas).
//   node motion/tools/titik.mjs <kunci…> [--json]      koordinat = ruang engine benda itu (meter), [x, y, z, arah hadap, keterangan, gaya duduk]
// Stok perang dan cerita dibaca dulu (cepat); stok alutsista (sekitar 13 detik) hanya kalau kuncinya belum ketemu.
const A = process.argv.slice(2), J = A.includes('--json'), K = A.filter(a => !a.startsWith('--')), out = {}, log = console.log; console.log = console.warn = () => {};
for (const f of ['stok-perang', 'stok-cerita', 'stok-alutsista']) { if (K.every(k => out[k])) break; const { STOK } = await import(`../../tools/forma/${f}.mjs`); for (const s of STOK) if (K.includes(s.kunci) && !out[s.kunci]) out[s.kunci] = { stok: f, titik: s.titik || {}, orang: s.orang }; }
console.log = log;
if (J) console.log(JSON.stringify(out)); else for (const k of K) { const x = out[k]; if (!x) { console.log(k + ': tidak ada di stok'); continue; } console.log(`${k} (${x.stok})`); const L = Object.entries(x.titik).filter(([, v]) => Array.isArray(v)); if (!L.length) console.log('  belum punya titik'); for (const [n, v] of L) (Array.isArray(v[0]) ? v : [v]).forEach((q, i) => console.log(`  ${n}[${i}]  ${q.map(z => typeof z === 'number' ? +z.toFixed(2) : z).join('  ')}`)); }
