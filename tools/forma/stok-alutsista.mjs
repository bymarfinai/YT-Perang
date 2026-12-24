// Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama dengan STOK di stok-perang.mjs.
// DATA['<kunci>'] = { nama, kelompok, acuan, tahun, ukuran: [lebar, panjang, tinggi], halus, kotor, poros, anak, gerak, titik, buka, isi, draf }
//   acuan = tipe nyata yang bentuk & ukurannya ditiru (hanya catatan, tidak pernah tertulis di benda) · draf = kedalaman garis air kapal (meter dari lunas)
//   gerak { idPart: [sumbu, dari, sampai] }; sumbu x|y|z = putar (radian), px|py|pz = geser (meter); 'roda': 1 = semua roda & rantai berputar
//   sikap [sudut, y, z] = sikap parkir pesawat beroda ekor: aset dibuat mendatar (sikap terbang), di tanah seluruh aktor diputar `sudut` radian di sumbu x
//   terhadap titik (y, z) pusat roda utama; rumusnya di potret.mjs. Saat terbang abaikan.
import fs from 'node:fs';
const DIR = new URL('./', import.meta.url);
export const ASAL = {}, DATA = {};
for (const k of fs.readdirSync(DIR).filter(n => /^kit-alut-.*\.mjs$/.test(n)).sort()) {
  try {
    const m = await import(new URL(k, DIR));
    for (const [kunci, d] of Object.entries(m.DATA || {})) { if (kunci.endsWith('-dalam')) continue; DATA[kunci] = d; ASAL[kunci] = k; }   // berkas isi ikut luarnya, bukan benda sendiri
  } catch (e) { console.error('kit dilewati:', k, e.message.split('\n')[0]); }
}
const ada = k => fs.existsSync(new URL(`../../assets/forma/${k}.glb`, import.meta.url));
export const STOK = Object.entries(DATA).map(([kunci, d]) => ({ kunci, halus: 24, kotor: .5, poros: {}, anak: {}, gerak: {}, titik: {}, buka: [], ...d, isi: d.isi ?? (ada(kunci + '-dalam') ? kunci + '-dalam' : undefined) }));

// gaya duduk dibulatkan (jok ke lantai per 6 cm, kaki ke depan per 10 cm) supaya halaman galeri cukup memakai ±27 pose beku; adegan tetap memakai angka aslinya
const bulat = (v, q) => +(Math.round(v / q) * q).toFixed(2);
export const gayaBulat = g => !g || typeof g === 'string' ? g : { lantai: bulat(g.lantai ?? .42, .06), maju: bulat(g.maju ?? .4, .1) };
