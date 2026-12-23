#!/usr/bin/env node
/* Gerbang mutu galeri gerak (tools/tripo/galeri-tripo.mjs): putar SEMUA gerak frame demi frame (24/dtk), lapisan aktif & mentah,
   lalu ukur: lengan masuk badan, kaki tembus tanah, tangan ↔ gagang, senapan ↔ pusat kepala, lompatan pose (kecepatan sendi).
     node tools/tripo/uji-gerak.cjs <galeri.html> [nama,nama,...]  → tabel + ringkasan; kode keluar 1 kalau ada yang gagal */
const { chromium } = require('playwright'), path = require('path');
const [, , HTML, PILIH] = process.argv;
const BATAS = { lengan: 1.5, kaki: 1.5, genggam: 3, kepala: 12, lompat: 9, telapak: 8, hadap: 45 };   // cm, cm, cm, cm, m/dtk sendi, derajat telapak menapak (lompat dibanding mentah: lapisan tak boleh menambah sentakan)
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(HTML)); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 });
  const daftar = PILIH ? PILIH.split(',') : await p.evaluate(() => __daftar);
  const hasil = await p.evaluate(({ daftar, BATAS }) => {
    const T = THREE, out = [];
    for (const n of daftar) {
      __pilih(n); const dur = __dur(), langkah = 1 / 24, N = Math.max(2, Math.ceil(dur / langkah) + 1);
      const r = { n, telapak: 0, mentahTelapak: 0, mentahLompat: 0, mentahLengan: 0, lengan: 0, kaki: 0, genggam: 0, kepala: 99, lompat: 0, tLompat: 0 };
      const M = __sekali() ? N : N - 1;   // siklus: frame t=dur = frame 0, sambungan putaran tidak dihitung
      __lapis(0); { let pv = null; for (let i = 0; i < M; i++) { const u = __set(Math.min(i * langkah, dur)); r.mentahLengan = Math.max(r.mentahLengan, u.lenganMasuk); r.mentahTelapak = Math.max(r.mentahTelapak, u.telapakMiring); r.mentahAngguk = Math.max(r.mentahAngguk || 0, u.telapakAngguk); const ps = __sendi(); if (pv) for (const k in ps) r.mentahLompat = Math.max(r.mentahLompat, ps[k].distanceTo(pv[k]) / langkah); pv = ps; } }
      __lapis(1); let prev = null;
      for (let i = 0; i < M; i++) {
        const tt = Math.min(i * langkah, dur), u = __set(tt); r.lengan = Math.max(r.lengan, u.lenganMasuk); r.kaki = Math.max(r.kaki, u.kakiTembus); r.telapak = Math.max(r.telapak, u.telapakMiring); r.angguk = Math.max(r.angguk || 0, u.telapakAngguk);
        if (u.telapakHadap && !u.kokang) r.hadap = Math.max(r.hadap || 0, ...u.telapakHadap); if (u.genggam) r.genggam = Math.max(r.genggam, ...u.genggam); if (u.senapanKepala != null) r.kepala = Math.min(r.kepala, u.senapanKepala);
        const pos = __sendi(); if (prev && i > 0) { let m = 0; for (const k in pos) m = Math.max(m, pos[k].distanceTo(prev[k]) / langkah); if (m > r.lompat) { r.lompat = m; r.tLompat = tt; } } prev = pos;
      }
      r.gagal = [r.lengan > BATAS.lengan && 'lengan', r.kaki > BATAS.kaki && 'kaki', r.genggam > BATAS.genggam && 'genggam', r.kepala < BATAS.kepala && 'kepala', r.hadap > BATAS.hadap && 'hadap', r.telapak > BATAS.telapak && 'telapak', r.angguk > BATAS.telapak && 'angguk', r.lompat > Math.max(BATAS.lompat, r.mentahLompat * 1.15) && 'lompat'].filter(Boolean);
      out.push(r);
    }
    return out;
  }, { daftar, BATAS });
  const f = x => (typeof x === 'number' ? x.toFixed(1) : x).toString().padStart(6);
  console.log('gerak'.padEnd(28) + 'mentah lengan/lompat/guling°/angguk°  lengan  kaki  guling° angguk°  genggam hadap° kepala lompat(m/s @t)  gagal');
  for (const r of hasil) console.log(r.n.padEnd(28) + f(r.mentahLengan) + f(r.mentahLompat) + f(r.mentahTelapak) + f(r.mentahAngguk) + '      ' + f(r.lengan) + f(r.kaki) + f(r.telapak) + f(r.angguk) + f(r.genggam) + f(r.hadap == null ? '-' : r.hadap) + f(r.kepala === 99 ? '-' : r.kepala) + f(r.lompat) + ' @' + r.tLompat.toFixed(2) + '  ' + r.gagal.join(','));
  const g = hasil.filter(r => r.gagal.length); console.log(`\n${hasil.length - g.length}/${hasil.length} lulus` + (g.length ? '; gagal: ' + g.map(r => r.n + '(' + r.gagal + ')').join(' ') : ''));
  await b.close(); process.exit(g.length ? 1 : 0);
})();
