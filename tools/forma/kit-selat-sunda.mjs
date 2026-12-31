#!/usr/bin/env node
// Kit episode 060 (Selat Sunda 1942): penjelajah berat bercat polos (utuh dan menara belakang lumpuh), kamar peluru meriam besar, peluru lepas.
// Dipakai bersama, jadi nama kuncinya menurut bendanya. Alat: alat-cerita.mjs + kelas Kapal. Pakai: node tools/forma/kit-selat-sunda.mjs [kunci…]
// Kapal: haluan −y, lunas z = 0, garis air z = draf. Ruang: dinding pengangkat di −y, lantai z = 0. Tanpa nomor lambung, bendera, atau tulisan.
import { pabrikCerita, tulisCerita, gab, hancur, acak, kotak, silinder, bola, pipa, deret, CAT, M, hex, HITAM, KROM, BESI, KUNINGAN, f } from './alat-cerita.mjs';
import { Kapal, ALAT as A, bubut, deretan, jumlah, dua, GELAP, PUTIH, BAJA } from './kit-alut-laut.mjs';
import { kotakan, lubangKedap, lubangSisi, jam, katup, taruh, lampuKurung, telepon, pemadam, ATAP, LINO } from './kit-alut-laut-7.mjs';
import { ASET as LAMA3 } from './kit-alut-laut-3.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '060 Selat Sunda', LAUT = { keluarga: 'laut', px: 2048 };

/* ================= 1. PENJELAJAH BERAT CAT POLOS ================= */
// Bentuk dari stok penjelajah-berat-32 (belang, radar 1945). Versi 1942: satu warna, tanpa radar, tiang kaki tiga berpos pengamat, meriam udara ringan.
const ABU_LAUT = CAT('#737e84', .62);
const polos = K => {
  LAMA3['penjelajah-berat-32'].buat(K);
  K.isi.forEach(q => { if ([CAT('#8d979d', .6), CAT('#4c5a66', .65)].includes(q.bahan)) q.bahan = ABU_LAUT; });
  K.warna.atas = K.warna.lam = ABU_LAUT;
  K.isi = K.isi.filter(q => q.temp || !/^(kisi|kisi2)_|^r_radar[12]_|^b40|^b20_|^kawat/.test(q.nama));
  ['radar1', 'radar2'].forEach(p => { delete K.poros[p]; delete K.gerak[p]; });
  const D = K.dataBlok, atap = n => D[n].z + D[n].h + .08, geladak = atap('geladak1'), buritan = atap('geladak2'), pos = atap('belakang');
  // sekoci stok menggantung tanpa alas di dekat ketapel: pindahkan ke atap bangunan belakang, di samping cerobong kedua
  K.isi.forEach(q => { if (/^(sekoci|davit)/.test(q.nama || '')) q.titik = q.titik.map(([x, y, z]) => [x - Math.sign(x) * .85, y + .155 * K.L, z + buritan - geladak - 2.6]); });
  /** tiang kaki tiga: batang tegak + dua kaki mundur + pos pengamat berkaca + tiang puncak berandang */
  const kakiTiga = (nama, u, dasar, puncak, zPos, lebar, [kx, ku, kz]) => {
    const y = K.y(u);
    K.add(nama + '_kakitiga', gab([pipa([[0, y, dasar], [0, y, zPos + .2]], .42), ...[-1, 1].map(s => pipa([[s * kx, K.y(ku), kz], [s * .5, y + .5, zPos + .1]], .27)), pipa([[-kx * .52, y + (K.y(ku) - y) * .52, (kz + zPos) / 2], [kx * .52, y + (K.y(ku) - y) * .52, (kz + zPos) / 2]], .12)]), ABU_LAUT);
    const a = K.blok(nama + '_pos', 0, 0, lebar, 2.4, { y: [y - lebar * .48, y + lebar * .42], z: zPos, bulat: [lebar * .4, lebar * .2], jend: { z: 1.15, h: .75, sisi: .8, tiang: .8 }, tempelan: false, pagar: true, opsiPagar: { h: .9, jarak: 1.2 } });
    K.tiang(nama + '_puncak', u, puncak - a, { z: a, r: .17, andang: [[(puncak - a) * .45, lebar * 1.5], [(puncak - a) * .72, lebar]] });
  };
  kakiTiga('depan', .397, atap('anjungan1') - 2.7, 40, 27.4, 5, [3.1, .417, geladak - .05]);
  kakiTiga('utama', .635, pos - .05, 33, 23.4, 3.4, [2.6, .655, pos - .05]);
  // meriam udara 1942: empat bak berisi laras rapat, senapan mesin di anjungan dan buritan
  const bak = dua([[4.6, .455, geladak, 90], [5, .66, buritan, 100]]); K.pasang('bak_udara', A.bak(1.9, 1.1, ABU_LAUT), bak.map(q => q.slice(0, 3))); K.pasang('udara28', A.tiga25(ABU_LAUT), bak);
  K.pasang('mitraliur', A.mitraliur(ABU_LAUT, 1), [...dua([[2.1, .352, atap('anjungan3'), 60], [2.6, .675, pos, 120], [4, .93, undefined, 150]])]);
  K.pasang('sorot_tengah', A.sorot(.55, ABU_LAUT), dua([[2.8, .645, pos, 70]]));
  K.pasang('rakit_dinding', [[pipa([[-.75, -1.3, .25], [.75, -1.3, .25], [.95, -1, .25], [.95, 1, .25], [.75, 1.3, .25], [-.75, 1.3, .25], [-.95, 1, .25], [-.95, -1, .25], [-.75, -1.3, .25]], .2) + ' | rot(0,80,0) | move(0,0,1)', CAT('#7d8078', .9)]], dua([[5.95, .53, buritan], [5.95, .57, buritan]]));
  K.tali('kawat', [[[0, .02, 15.4], [0, .397, 37]], [[0, .397, 39], [0, .635, 32]], [[0, .635, 31], [0, .985, 10.2]]]);
};
const KAPAL = { kelompok: KEL, tahun: 1942, ukuran: [25.6, 186, 40], draf: 5.8, halus: 32, kelas: Kapal, lukis: LAUT };
buat('penjelajah-berat-polos-42', { ...KAPAL, nama: 'Penjelajah berat cat polos 1942', acuan: 'USS Houston (kelas Northampton) 1942; badan dari stok kelas Portland yang sangat mirip' }, polos);
buat('penjelajah-berat-menara-lumpuh-42', { ...KAPAL, nama: 'Penjelajah berat, menara belakang lumpuh (USS Houston)', acuan: 'USS Houston sesudah kena bom 4 Februari 1942: menara belakang terbakar dan tidak bisa dipakai' }, K => {
  polos(K);
  // menara ketiga jadi benda mati: nama tanpa r_, laras terkulai
  const y = K.y(.765), [, pz, py] = K.poros.m3l;   // engsel laras: engine (x, z, −y)
  K.isi.forEach(q => { const m = /^r_(m3l?)_(\d+)$/.exec(q.nama || ''); if (!m) return; if (m[1] === 'm3l') q.bentuk = `(${q.bentuk}) | move(0,${f(py)},${f(-pz)}) | rot(-4.5,0,0) | move(0,${f(-py)},${f(pz)})`; q.nama = `lumpuh_${m[1]}_${m[2]}`; });
  ['m3', 'm3l'].forEach(p => { delete K.poros[p]; delete K.gerak[p]; delete K.anak[p]; });
  hancur(K, { kena: /^lumpuh_m3_/, pusat: [1.3, y - .6, 12.7], r: 1.5, g: [1, 1.15, .8], hangus: 2.1, benih: 21 });
  hancur(K, { kena: /^lumpuh_m3_/, pusat: [-3.4, y + 1.8, 11.4], r: .75, g: [.8, 1.2, .9], hangus: 1.9, benih: 23, arah: [-1, 0, .2] });
  hancur(K, { kena: /^(geladak_1|lambung)/, pusat: [4.6, y - 5.4, 9.3], r: 1.35, g: [1, 1.4, .6], hangus: 2.2, benih: 25 });
  const R = acak(60), P = deret(0, 1, 40).map(() => { const s = R() < .5 ? -1 : 1; return [s * (4.2 + 1.9 * R()), y - 7 + 13 * R(), 9.28]; });
  K.ulang('puing', kotak(.6, .4, .03), P, CAT('#2c2c2b', .9), P.map(() => [R() * 24 - 12, R() * 24 - 12, R() * 360]));
});

/* ================= 2. PELURU LEPAS ================= */
/** peluru meriam kapal berdiri di alasnya: r = jari-jari, t = tinggi, ruas = jumlah sisi */
const BADAN_PELURU = CAT('#4b5145', .55, .2), HIDUNG = CAT('#454a47', .5, .3), LATIHAN = CAT('#8fa3ad', .7);
const CINCIN = M('brass', hex('#8f6240'), .4, .65);
const badanPeluru = (r, t, s = 48) => bubut([[0, 0], [r * .84, 0], [r * .9, t * .015], [r * .97, t * .09], [r, t * .1], [r, t * .52], [r * .985, t * .53], [r * .95, t * .62], [r * .8, t * .75], [0, t * .75]], s);
const hidungPeluru = (r, t, s = 48, tumpul = 0) => bubut([[0, t * .745], ...deret(0, 1, 11).map(v => (tumpul ? Math.sin(v * Math.PI / 2) : v)).map(u => [r * .807 * (tumpul ? Math.sqrt(Math.max(0, 1 - u ** 2.4)) : 1 - .62 * u ** 1.5 - .38 * u ** 3.2), t * (.745 + u * .255)])], s);
const cincinPeluru = (r, t, s = 48) => bubut([[r * .9, t * .115], [r * 1.022, t * .117], [r * 1.03, t * .135], [r * 1.022, t * .15], [r * 1.03, t * .165], [r * 1.022, t * .182], [r * .9, t * .184]], s);
const peluru = (kunci, data, r, t, warna, tumpul) => buat(kunci, { kelompok: KEL, tahun: 1942, halus: 48, ukuran: [r * 2, r * 2, t], ...data, lukis: { ...LAUT, px: 1024 } }, K => {
  K.add('badan', badanPeluru(r, t), warna); K.add('hidung', hidungPeluru(r, t, 48, tumpul), tumpul ? CAT('#6f7f88', .7) : HIDUNG); K.add('cincin', cincinPeluru(r, t), CINCIN);
  K.add('gelang', `torus(${f(r * .995)},${f(r * .02)},segs=48,rings=8) | move(0,0,${f(t * .5)})`, BESI); K.add('alas_sumbat', `cyl(${f(r * .4)},.006,segs=24) | move(0,0,-.001) | add(${kotak(r * .5, r * .1, .008, 0, 0, -.002)})`, KUNINGAN);
  K.titik.pegang = [[-r, +(t * .3).toFixed(3), 0, 'tangan kiri di bawah'], [r, +(t * .62).toFixed(3), 0, 'tangan kanan di atas']];
});
const R8 = .1016, T8 = .97;
peluru('peluru-meriam-203', { nama: 'Peluru meriam kapal 203 mm', acuan: 'Peluru 8 inci Angkatan Laut AS ±118 kg (tinggi perkiraan)' }, R8, T8, BADAN_PELURU, 0);
peluru('peluru-latihan-152', { nama: 'Peluru latihan meriam kapal 152 mm', acuan: 'Peluru latihan 6 inci tanpa isi peledak (warna dan bentuk hidung perkiraan)' }, .0762, .62, LATIHAN, 1);

/* ================= 3. KAMAR PELURU ================= */
// Set film 6,4 × 5,6 × 2,6 m. Rak di tiga dinding, dua tingkat, dua baris; pintu kedap di kiri belakang; pengangkat peluru di tengah dinding depan.
// Isi rak: r_isi1 (depan kiri), r_isi2 (depan kanan), r_isi3 (kanan), r_isi4 (kiri) = sembunyikan supaya rak kosong; r_sisa1–6 = peluru terakhir, tetap ada.
buat('kamar-peluru-meriam-besar-42', { nama: 'Kamar peluru meriam besar', kelompok: KEL, acuan: 'Kamar peluru meriam 203 mm kapal perang 1940-an (susunan disederhanakan)', tahun: 1942, ukuran: [6.6, 5.8, 2.7], halus: 28, buka: ['bukab', 'bukaa'], kelas: Kapal, lukis: { ...LAUT, lepas: 'isi|sisa|palang|angkat|muatan|katrol|pintu|tuas' } }, K => {
  Object.assign(K, { L: 30, B: 10, D: 1, T: 0, y: v => v, dz: () => 0 });
  const CAT_D = CAT('#c3c6bd', .7), CAT_R = CAT('#7f8a8d', .6), w = 6.4, d = 5.6, h = 2.6, py = 1.75;
  kotakan(K, { w, d, h, cat: CAT_D, catBawah: CAT('#8b9692', .7), lantai: CAT('#55595a', .75), atap: CAT('#d2d4cc', .75), buka: ['belakang'], potong: { kiri: [lubangSisi(.9, 1.8, py, .2, -w / 2)] } });
  K.add('tikar', kotak(2.6, 3.7, .012, 0, .55, .006, .004), LINO); K.ulang('garis_lantai', kotak(2.56, .02, .006), deretan(-1.2, 2.3, 12).map(y => [0, y, .014]), GELAP);
  // pintu kedap di dinding kiri + lorong pendek di baliknya
  K.add('bingkai_pintu', `${lubangSisi(1.06, 1.96, py, .12, -w / 2, .22)} | cut(${lubangSisi(.9, 1.8, py, .2, -w / 2)})`, CAT_R);
  { const x = -w / 2 + .14, y = py + .5;   // daun terbuka menghadap ke belakang, engsel di sisi belakang
    K.add('r_pintu_daun', `${lubangKedap(.96, 1.86, x + .48, .17, y, .05)} | add(${gab([.55, 1.1, 1.65].map(z => kotak(.74, .05, .05, x + .48, y - .035, z)))})`, CAT_R);
    K.add('r_pintu_roda', `torus(.15,.018,segs=24,rings=8) | add(${kotak(.29, .022, .02)}) | add(${kotak(.022, .29, .02)}) | rot(90,0,0) | move(${f(x + .48)},${f(y - .11)},1.36) | add(${silinder(.02, .1, x + .48, y - .06, 1.36, 'y', 12)})`, CAT('#a83328', .55));
    K.add('pintu_engsel', gab([.55, 1.65].map(z => silinder(.03, .16, x - .03, y + .02, z))), BESI); K.poros.pintu = [x, 1, -y]; K.gerak.pintu = ['y', -1.55, .1]; }
  K.add('lorong', `${kotak(1.5, 1.5, 2.3, -w / 2 - .84, py, 1.1, .02)} | cut(${kotak(1.6, 1.38, 2.18, -w / 2 - .74, py, 1.1)})`, CAT_D);
  // rak: tiap baris = daftar letak; sisi rak [awal, akhir, sumbu, letak dinding, arah masuk]
  const tingkat = [.05, 1.27], jr = .262, RAK = [
    { id: 1, L: deretan(-2.92, -1.09, 8).map(x => [x, -2.6]), masuk: [0, 1] },
    { id: 2, L: deretan(1.09, 2.92, 8).map(x => [x, -2.6]), masuk: [0, 1] },
    { id: 3, L: deretan(-1.72, 2.2, 16).map(y => [3.0, y]), masuk: [-1, 0] },
    { id: 4, L: deretan(-1.72, .63, 10).map(y => [-3.0, y]), masuk: [1, 0] }];
  // peluru terakhir: [rak, urutan, baris, tingkat]
  const SISA = [[1, 6, 1, 0], [1, 2, 0, 0], [2, 1, 1, 0], [2, 5, 1, 1], [3, 7, 1, 0], [4, 8, 1, 0]], kunciS = q => q.join();
  const kecil = [[badanPeluru(R8, T8, 20), BADAN_PELURU], [hidungPeluru(R8, T8, 20), HIDUNG], [cincinPeluru(R8, T8, 20), CINCIN]];
  const mangkuk = [], tiang = [], pasak = [];
  RAK.forEach(({ id, L, masuk: [mx, my] }) => {
    const letak = (i, b) => [L[i][0] + mx * b * jr, L[i][1] + my * b * jr], n = L.length, a = L[0], z = L[n - 1], datar = my !== 0, pj = (datar ? z[0] - a[0] : z[1] - a[1]) + .3, cx = (a[0] + z[0]) / 2, cy = (a[1] + z[1]) / 2, isi = [];
    const papan = (dalam, tebal, t, zz) => datar ? kotak(pj, tebal, t, cx, cy + my * dalam, zz, .006) : kotak(tebal, pj, t, cx + mx * dalam, cy, zz, .006);
    tingkat.forEach((zt, t) => {
      K.add('rak_alas', papan(jr / 2, .56, .04, zt - .022), CAT_R); K.add('rak_bibir', papan(jr + .165, .02, .12, zt + .02), CAT_R);
      [.34, .76].forEach(q => { K.add('rak_bilah', papan(jr / 2, .025, .05, zt + q), CAT_R); K.add(`r_palang${id}_bilah`, papan(jr + .135, .022, .055, zt + q), CAT('#a9743a', .6)); });
      for (let i = 0; i < n; i++) for (const b of [0, 1]) { const p = [...letak(i, b), zt]; mangkuk.push(p); if (!SISA.some(s => kunciS(s) === kunciS([id, i, b, t]))) isi.push(p); }
    });
    const jt = Math.max(2, Math.round(pj / .8)) + 1; deretan(-pj / 2, pj / 2, jt).forEach(q => [-.14, jr + .165].forEach(b => tiang.push(datar ? [cx + q, cy + my * b, 0] : [cx + mx * b, cy + q, 0])));
    deretan(-pj / 2, pj / 2, jt).forEach(q => tingkat.forEach(zt => pasak.push([...(datar ? [cx + q, cy + my * (jr + .19)] : [cx + mx * (jr + .19), cy + q]), zt + .55])));
    kecil.forEach(([b, m], i) => K.ulang(`r_isi${id}_${i}`, b, isi, m, isi.map((_, k) => [0, 0, k * 37]))); K.poros[`isi${id}`] = [+cx.toFixed(2), 0, +(-cy).toFixed(2)]; K.poros[`palang${id}`] = [+(cx + mx * .4).toFixed(2), 1, +(-(cy + my * .4)).toFixed(2)];
  });
  K.ulang('rak_mangkuk', `pipe(.122,.106,.035,segs=22) | move(0,0,.016)`, mangkuk, CAT('#4f575a', .6)); K.ulang('rak_tiang', kotak(.05, .05, 2.42, 0, 0, 1.21, .006), tiang, CAT_R); K.ulang('rak_pasak', bola(.022, .022, .022), pasak, KUNINGAN);
  SISA.forEach(([r, i, b, t], n) => { const q = RAK[r - 1], x = q.L[i][0] + q.masuk[0] * b * jr, y = q.L[i][1] + q.masuk[1] * b * jr, z = tingkat[t]; kecil.forEach(([s, m], k) => K.add(`r_sisa${n + 1}_${k}`, `${s} | move(${f(x)},${f(y)},${z})`, m)); K.poros[`sisa${n + 1}`] = [+x.toFixed(3), z, +(-y).toFixed(3)]; });
  // pengangkat peluru: selubung tegak berbukaan, buaian naik turun (py)
  const yp = -2.36; K.add('pengangkat', `${kotak(1.3, .84, h, 0, yp, h / 2, .02)} | cut(${kotak(.56, .9, 1.55, 0, yp + .16, 1.12)}) | cut(${kotak(.6, .56, h - .1, 0, yp, h / 2)})`, CAT_R);
  K.add('pengangkat_bingkai', `${kotak(.76, .05, 1.75, 0, yp + .43, 1.12, .02)} | cut(${kotak(.56, .2, 1.55, 0, yp + .43, 1.12)})`, CAT('#a83328', .55)); K.add('pengangkat_rel', gab([-1, 1].map(s => kotak(.04, .05, 2.4, s * .27, yp - .16, 1.25))), KROM);
  K.ulang('pengangkat_baut', silinder(.02, .03, 0, 0, 0, 'y', 8), [-1, 1].flatMap(s => deretan(.2, 2.4, 9).map(z => [s * .59, yp + .43, z])), BESI);
  K.add('r_angkat_buaian', gab([silinder(.15, .05, 0, yp, .4, 'z', 28), kotak(.4, .05, .9, 0, yp - .16, .82, .01), ...[.62, 1.08].map(z => `pipe(.128,.112,.05,segs=26) | cut(${kotak(.3, .16, .1, 0, .1, 0)}) | move(0,${yp},${z})`), silinder(.012, 1.1, 0, yp - .16, 1.8)]), BESI); K.poros.angkat = [0, .4, -yp]; K.gerak.angkat = ['py', 0, 1.6];
  kecil.forEach(([s, m], k) => K.add(`r_muatan_${k}`, `${s} | move(0,${yp},.43)`, m)); K.poros.muatan = [0, .43, -yp]; K.anak.muatan = 'angkat';
  K.add('tuas_kotak', gab([kotak(.16, .1, .34, .53, yp + .47, 1.42, .015), kotak(.12, .08, .16, -.53, yp + .46, 1.5, .012)]), CAT('#3f474b', .6)); K.add('r_tuas_batang', gab([kotak(.022, .03, .24, .53, yp + .56, 1.52, .006), bola(.032, .032, .032, .53, yp + .56, 1.65)]), CAT('#a83328', .5)); K.poros.tuas = [.53, 1.42, -(yp + .55)]; K.gerak.tuas = ['x', -.7, .7];
  K.add('tombol', gab([silinder(.022, .03, -.53, yp + .515, 1.54, 'y', 16)]), CAT('#a83328', .5)); jam(K, 'jam_ruang', [[-.42, yp + .45, 2.14, 0, .1], [0, yp + .45, 2.2, 0, .11], [.42, yp + .45, 2.14, 0, .1]]);
  // katrol rantai di rel langit-langit dengan jepit peluru
  K.add(ATAP + 'rel_katrol', gab([kotak(.1, 4.1, .02, 0, .5, 2.42), kotak(.02, 4.1, .1, 0, .5, 2.37), kotak(.1, 4.1, .02, 0, .5, 2.31)]), CAT('#4f575a', .6));
  const yk = 1.0; K.add('r_katrol_badan', gab([kotak(.17, .2, .06, 0, yk, 2.27, .01), silinder(.07, .16, 0, yk, 2.17, 'x', 22), silinder(.03, .05, 0, yk, 2.08)]), CAT('#b58a2c', .5)); K.ulang('r_katrol_rantai', 'torus(.02,.005,segs=14,rings=6) | scale(1,1.45,1) | rot(90,0,0)', deretan(1.66, 2.05, 9).map(z => [0, yk, z]), BESI, deretan(0, 8, 9).map(i => [0, 0, (i % 2) * 90]));
  K.add('r_katrol_jepit', gab([bola(.03, .03, .03, 0, yk, 1.62), ...[-1, 1].map(s => pipa([[0, yk, 1.61], [s * .13, yk, 1.5], [s * .115, yk, 1.3]], .012)), ...[-1, 1].map(s => kotak(.02, .09, .07, s * .11, yk, 1.29, .008))]), KROM); K.poros.katrol = [0, 2.3, -yk]; K.gerak.katrol = ['pz', -1.2, 2.2];
  // pipa penyiram, lubang angin, lampu, telepon, katup
  K.add(ATAP + 'pipa_siram', gab([[-1.35, .035], [1.35, .035]].map(([x, r]) => pipa([[x, -2.82, 2.36], [x, 2.82, 2.36]], r))), CAT('#a83328', .6)); K.ulang(ATAP + 'kepala_siram', bubut([[0, 0], [.03, 0], [.045, -.05], [.045, -.06], [0, -.06]].map(p => [p[0], p[1]]), 14), [-1.35, 1.35].flatMap(x => deretan(-2, 2.2, 5).map(y => [x, y, 2.33])), KUNINGAN);
  K.add(ATAP + 'saluran_angin', gab([kotak(.42, 5.4, .2, -2.2, 0, 2.46, .02), ...deretan(-1.8, 1.8, 3).map(y => kotak(.5, .06, .24, -2.2, y, 2.45, .01))]), CAT('#b4b9b3', .5, .2)); taruh(K, 'lampu', lampuKurung, [[-.85, -1.2, 2.42], [.85, -1.2, 2.42], [-.85, 1.4, 2.42], [.85, 1.4, 2.42]], ATAP);
  taruh(K, 'telepon', telepon, [[-w / 2 + .06, .98, 1.5, -90]]); taruh(K, 'pemadam', pemadam, [[-w / 2 + .12, 2.55, .5, -90]]); katup(K, 'katup_siram', [[2.55, 2.68, 1.5, 180, .13], [2.2, 2.68, 1.5, 180, .1]]); K.add('pipa_katup', gab([pipa([[2.55, 2.72, 0], [2.55, 2.72, 2.3]], .035), pipa([[2.2, 2.72, 1.2], [2.2, 2.72, 2.3]], .025)]), CAT('#a83328', .6));
  // tabung mesiu kosong dan bangku alat di sisi belakang
  const tab = [[-2.25, 2.5], [-1.86, 2.52], [-1.47, 2.5]]; K.ulang('tabung_mesiu', bubut([[0, 0], [.15, 0], [.16, .02], [.16, .06], [.15, .08], [.15, .92], [.16, .94], [.16, .98], [.14, .98], [.14, .12], [0, .12]], 28), tab.map(([x, y]) => [x, y, 0]), CAT('#9aa19f', .4, .5)); K.add('tabung_tutup', `${silinder(.165, .05, -1.86, 2.52, 1.005, 'z', 28)} | add(${kotak(.2, .03, .04, -1.86, 2.52, 1.05, .008)})`, CAT('#7c8583', .4, .5));
  K.add('bangku', gab([kotak(1.2, .42, .05, .75, 2.5, .72, .008), ...[-1, 1].flatMap(s => [-1, 1].map(t => kotak(.05, .05, .7, .75 + s * .55, 2.5 + t * .17, .35, .006))), kotak(1.1, .04, .05, .75, 2.5, .2)]), M('planks', hex('#8a6a45'), .8)); K.add('kain_lap', `${kotak(.34, .26, .04, .45, 2.48, .765, .015)} | deform("noise",amount=.02,scale=7,octaves=3,seed=4)`, M('cloth', hex('#b9b3a0'), .95)); K.add('kunci_jepit', gab([kotak(.36, .035, .02, .98, 2.44, .757, .006), kotak(.09, .08, .022, 1.17, 2.44, .757, .01)]), KROM);
  K.add('ember', `${bubut([[0, 0], [.13, 0], [.17, .3], [.155, .3], [.12, .03], [0, .03]], 28)} | move(1.55,2.45,0)`, CAT('#a83328', .55));
  K.titik.berdiri = [[-2.0, 0, -1.5, .9, 'penerima di pintu'], [-1.25, 0, -.65, .9, 'pengoper 1'], [-.55, 0, .25, .7, 'pengoper 2'], [.15, 0, 1.2, 0, 'pengisi pengangkat'], [1.7, 0, .2, 1.57, 'pengambil di rak kanan'], [-1.9, 0, 1.55, 0, 'pengambil di rak depan']];
  K.titik.kamera = [[1.6, 1.65, -2.2, -.6, 1.0, 1.6], [-1.6, 1.4, -2.3, 1.2, .9, 1.8], [0, .5, -.4, 0, 1.4, 2.4]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-selat-sunda.mjs', ASET);
