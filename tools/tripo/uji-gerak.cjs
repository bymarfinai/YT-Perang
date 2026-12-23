#!/usr/bin/env node
/* Gerbang mutu galeri gerak (tools/tripo/galeri-tripo.mjs): putar SEMUA gerak frame demi frame (24/dtk), lapisan aktif & mentah,
   lalu ukur: lengan masuk badan, kaki tembus tanah, tangan ↔ gagang, senapan ↔ pusat kepala, lompatan pose (kecepatan sendi).
     node tools/tripo/uji-gerak.cjs <galeri.html> [nama,nama,...]  → tabel + ringkasan; kode keluar 1 kalau ada yang gagal */
const { chromium } = require('playwright'), path = require('path');
const LUNCUR = require('fs').existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};   // Chromium bawaan sesi cloud
const [, , HTML, PILIH] = process.argv;
const BATAS = { lengan: 1.5, kaki: 1.5, genggam: 3, kepala: 12, kepalaBawa: 18, senapan: 3, lompat: 9, telapak: 8, guling: 12, hadap: 45, tanganKepala: 1.5, tanganKaki: 2.5 };   // + flicker: putar telapak (60 fps) ≤ maks(400°/s, 1,6 × mentah)   // cm, cm, cm, cm, m/dtk sendi, derajat telapak menapak (lompat dibanding mentah: lapisan tak boleh menambah sentakan)
(async () => {
  const kerja = async (ke, dari) => {
  const b = await chromium.launch(LUNCUR), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(HTML)); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 });
  if (+process.env.TOKOH) { await p.evaluate(n => __tokoh(n), +process.env.TOKOH); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 }); }   // TOKOH=1: karakter kedua di galeri, dst.
  const semua = PILIH ? PILIH.split(',') : await p.evaluate(() => __daftar), daftar = semua.filter((_, i) => i % dari === ke);
  const hasil = await p.evaluate(({ daftar, BATAS }) => {
    const T = THREE, out = []; window.__tanpaKain = 1;   // kain kostum diuji terpisah (uji-kain.cjs)
    for (const n of daftar) {
      __pilih(n); const dur = __dur(), langkah = 1 / 24, N = Math.max(2, Math.ceil(dur / langkah) + 1);
      const r = { n, telapak: 0, mentahTelapak: 0, mentahLompat: 0, mentahLengan: 0, lengan: 0, kaki: 0, genggam: 0, kepala: 99, lompat: 0, tLompat: 0 };
      const M = __sekali() ? N : N - 1;   // siklus: frame t=dur = frame 0, sambungan putaran tidak dihitung
      __lapis(0); { let pv = null; for (let i = 0; i < M; i++) { const u = __set(Math.min(i * langkah, dur)); r.mentahLengan = Math.max(r.mentahLengan, u.lenganMasuk); r.mentahTelapak = Math.max(r.mentahTelapak, u.telapakMiring); r.mentahAngguk = Math.max(r.mentahAngguk || 0, u.telapakAngguk); const ps = __sendi(); if (pv) for (const k in ps) r.mentahLompat = Math.max(r.mentahLompat, ps[k].distanceTo(pv[k]) / langkah); pv = ps; } }
      __lapis(1); let prev = null;
      for (let i = 0; i < M; i++) {
        const tt = Math.min(i * langkah, dur), u = __set(tt); if (u.tanganKaki > (r.tKaki || 0)) { r.tKaki = u.tanganKaki; r.tKakiT = tt; } if (u.tanganKepala > (r.tKepala || 0)) { r.tKepala = u.tanganKepala; r.tKepalaT = tt; } r.lengan = Math.max(r.lengan, u.lenganMasuk); r.kaki = Math.max(r.kaki, u.kakiTembus); r.telapak = Math.max(r.telapak, u.telapakMiring); r.angguk = Math.max(r.angguk || 0, u.telapakAngguk); if (u.senapanMasuk != null) { if (u.senapanMasuk > (r.snMasuk ?? -1)) { r.snMasuk = u.senapanMasuk; r.tMasuk = tt; } r.snTanah = Math.min(r.snTanah ?? 99, u.senapanTanah); }
        if (u.telapakHadap && !u.kokang) r.hadap = Math.max(r.hadap || 0, ...u.telapakHadap); if (u.genggam) r.genggam = Math.max(r.genggam, ...u.genggam); if (u.senapanKepala != null) { r.kepala = Math.min(r.kepala, u.senapanKepala); if (!u.bidik) r.kepalaBawa = Math.min(r.kepalaBawa ?? 99, u.senapanKepala); }
        const sol = __sol(); r.solMin = Math.min(r.solMin ?? 99, sol); r.solMaks = Math.max(r.solMaks ?? -99, sol);   // sol sepatu (mesh) terendah di frame ini terhadap lantai, cm
        const pos = __sendi(); if (prev && i > 0) { let m = 0; for (const k in pos) m = Math.max(m, pos[k].distanceTo(prev[k]) / langkah); if (m > r.lompat) { r.lompat = m; r.tLompat = tt; } } prev = pos;
      }
      // kedip (60 fps, lapisan vs mentah): kecepatan putar telapak & jari tertinggi, dan sentakan naik-turun pinggul (selisih kecepatan antar-frame).
      // Siklus: sambungan putaran (frame terakhir → frame 0) ikut diukur, karena di situ juga bisa menyentak.
      const TUL = ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase'], halus = ly => { __lapis(ly); const N6 = Math.round(dur * 60), sekali = __sekali(); let pv = null, py = null, pvy = null; const o = { putar: 0, t: 0, sentak: 0 };
        for (let i = 0; i <= N6; i++) { const t = sekali ? Math.min(i / 60, dur) : i * dur / N6 % dur; __set(t);
          const q = TUL.map(b => __R.B[b].getWorldQuaternion(new T.Quaternion()).normalize()), y = __R.B.Hips.getWorldPosition(new T.Vector3()).y * __R.k * 100;
          if (pv) { for (let k = 0; k < 4; k++) { const v = q[k].angleTo(pv[k]) * 180 / Math.PI * 60; if (v > o.putar) { o.putar = v; o.t = t; } } const vy = (y - py) * 60; if (pvy !== null) o.sentak = Math.max(o.sentak, Math.abs(vy - pvy)); pvy = vy; }
          pv = q; py = y; } return o; };
      const h0 = halus(0), h1 = halus(1); r.putarMentah = h0.putar; r.putar = h1.putar; r.tPutar = h1.t; r.sentakMentah = h0.sentak; r.sentak = h1.sentak;
      // getar: perubahan kecepatan moncong senapan antar-frame (cm/frame², 60 fps), dibanding tangan kanan di frame yang sama
      if (__SN.visible) { let a = null, b = null; r.getar = 0; const N6 = Math.round(dur * 60); for (let i = 0; i <= N6; i++) { __set(Math.min(i / 60, dur - 1e-4)); const p = __SN.localToWorld(new T.Vector3(0, .84 / __R.k, 0)).multiplyScalar(__R.k * 100); if (a && b) { const v = p.clone().sub(b).sub(b.clone().sub(a)).length(); if (v > r.getar) { r.getar = v; r.tGetar = i / 60; } } a = b; b = p; } }
      // badan: titik kulit terendah seluruh badan terhadap lantai (cm)
      r.badan = 99; for (let i = 0; i < 24; i++) { __set(i * dur / 24); r.badan = Math.min(r.badan, __R.badan.terendah() * __R.k * 100); }
      // ulang: pose di waktu yang sama harus persis sama walau dihitung berkali-kali (koreksi tidak menumpuk). puntir: putaran telapak dari klip mentah yang TIDAK bisa dijelaskan oleh meratakan kemiringan mentahnya.
      r.ulang = 0; r.puntir = 0; { const TL = ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase', 'LeftArm', 'RightArm', 'LeftHand', 'RightHand'], ambil = () => TL.map(b => __R.B[b].getWorldQuaternion(new T.Quaternion()).normalize());
        for (let i = 0; i < 8; i++) { const t = i * dur / 8; __lapis(0); __set(t); const m = ambil(); const miringM = ['Left', 'Right'].map(sd => { const u = YTGerakLapis.uraiTelapak(__R, sd); return Math.acos(Math.min(1, Math.abs(Math.cos(u.guling) * Math.cos(u.tukik)))) * 180 / Math.PI; }); __lapis(1); __set(t); const a = ambil(); for (let j = 0; j < 4; j++) __set(t); const b = ambil();
          a.forEach((q, k) => { r.ulang = Math.max(r.ulang, q.angleTo(b[k]) * 180 / Math.PI); if (k < 2) r.puntir = Math.max(r.puntir, q.angleTo(m[k]) * 180 / Math.PI - miringM[k]); }); } }
      r.gagal = [r.lengan > BATAS.lengan && 'lengan', r.kaki > BATAS.kaki && 'kaki', r.snMasuk > BATAS.senapan && 'senapan-badan', r.snTanah < 0 && 'senapan-tanah', r.genggam > BATAS.genggam && 'genggam', (r.kepala < BATAS.kepala || r.kepalaBawa < BATAS.kepalaBawa) && 'kepala', r.hadap > BATAS.hadap && 'hadap', r.telapak > BATAS.guling && 'telapak', r.angguk > BATAS.telapak && 'angguk', r.putar > Math.max(400, r.putarMentah * 1.6) && 'flicker', r.sentak > Math.max(30, r.sentakMentah * 2) && 'pinggul', r.solMin < -1.5 && 'sol', r.badan < -2.5 && 'badan', r.ulang > .5 && 'ulang', r.puntir > 30 && 'puntir', r.tKepala > BATAS.tanganKepala && 'tangan-kepala', r.tKaki > BATAS.tanganKaki && 'tangan-kaki', r.lompat > Math.max(BATAS.lompat, r.mentahLompat * 1.15) && 'lompat'].filter(Boolean);
      out.push(r);
    }
    return out;
  }, { daftar, BATAS });
  await b.close(); return hasil.map((r, i) => [ke + i * dari, r]);
  };
  // tiap gerak berdiri sendiri, jadi dibagi ke beberapa browser sekaligus
  const n = Math.min(+process.env.PROSES || require('os').cpus().length, PILIH ? PILIH.split(',').length : 99);
  const hasil = (await Promise.all(Array.from({ length: n }, (_, i) => kerja(i, n)))).flat().sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const f = x => (typeof x === 'number' ? x.toFixed(1) : x).toString().padStart(6);
  console.log('gerak'.padEnd(28) + 'mentah lengan/lompat/guling°/angguk°  lengan  kaki  guling° angguk°  genggam hadap° kepala lompat(m/s @t) putar°/s mentah→lapis @t  sentak pinggul mentah→lapis  sol min/maks cm  ulang° puntir° badan cm  senapan masuk badan@t / terendah cm  getar moncong  tangan masuk kepala / kaki cm  gagal');
  for (const r of hasil) console.log(r.n.padEnd(28) + f(r.mentahLengan) + f(r.mentahLompat) + f(r.mentahTelapak) + f(r.mentahAngguk) + '      ' + f(r.lengan) + f(r.kaki) + f(r.telapak) + f(r.angguk) + f(r.genggam) + f(r.hadap == null ? '-' : r.hadap) + f(r.kepala === 99 ? '-' : r.kepala) + f(r.lompat) + ' @' + r.tLompat.toFixed(2) + ' ' + f(Math.round(r.putarMentah)) + ' ' + f(Math.round(r.putar)) + ' @' + r.tPutar.toFixed(2) + f(Math.round(r.sentakMentah)) + f(Math.round(r.sentak)) + f(r.solMin) + f(r.solMaks) + f(r.ulang) + f(r.puntir) + f(r.badan) + f(r.snMasuk == null ? '-' : r.snMasuk) + (r.tMasuk == null ? '' : '@' + r.tMasuk.toFixed(1)) + f(r.snTanah == null ? '-' : r.snTanah) + f(r.getar == null ? '-' : r.getar) + (r.getar == null ? '' : '@' + r.tGetar.toFixed(2)) + f(r.tKepala || 0) + f(r.tKaki || 0) + '  ' + r.gagal.join(','));
  const g = hasil.filter(r => r.gagal.length); console.log(`\n${hasil.length - g.length}/${hasil.length} lulus` + (g.length ? '; gagal: ' + g.map(r => r.n + '(' + r.gagal + ')').join(' ') : ''));
  process.exit(g.length ? 1 : 0);
})();
