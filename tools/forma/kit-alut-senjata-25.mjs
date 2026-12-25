// Kit alutsista: senjata infanteri gelombang 2, bagian 25 = senapan serbu Eropa Timur, Rusia, dan turunannya + alat bersama senapan modern (dipakai 26–29).
// Properti visual untuk animasi: hanya bentuk luar dan bagian yang bergerak. Tanpa merek, tulisan, atau lambang.
// Alat bentuk, aturan titik pegang, dan arti part: kepala kit-alut-senjata.mjs. Part: r_kokang (pz), r_mag (py), r_popor (y lipat / pz geser), r_kaki (x), r_pelatuk (x).
// Pakai: node tools/forma/kit-alut-senjata-25.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KARET, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, popor, gagangPistol, gerigi, kecil, BIRU, GELAP, PARKER, BAJA, POLIMER, TAN, HIJAU, ABU, KUNINGAN, WALNUT, BIRCH, MERAHKAYU, BAKELIT, LENSA } from './kit-alut-senjata.mjs';
import { m, P3 } from './kit-alut-senjata-alat.mjs';
import { ak } from './kit-alut-senjata-2.mjs';
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);
export const SERBU = 'Senapan serbu', BULPAP = 'Senapan serbu magasin belakang', RUNDUK = 'Senapan runduk';

/* =====================================================================================================
   ALAT BERSAMA
   ===================================================================================================== */
export const buang = (G, re) => { G.K.isi = G.K.isi.filter(q => !re.test(q.nama || '')); };
/** ujung laras: 'celah' peredam bercelah, 'garpu' tiga celah melintang besar, 'polos' cincin, 'senyap' tabung peredam panjang l */
export const rem = (G, d1, z, L, { jenis = 'celah', l = 46, r = 11 } = {}) => {
  if (jenis === 'senyap') { G.lar('peredam', [[d1 - l, r - 3], [d1 - l + 6, r], [d1 - 4, r], [d1, r - 3]], z, L, { bor: 5.6, seg: 24 }); G.sil('peredam_ring', r + .8, d1 - l + 14, d1 - l + 24, z, L, { seg: 24 }); }
  else if (jenis === 'garpu') { G.lar('peredam', [[d1 - l, r - 2], [d1 - l + 4, r], [d1 - 3, r], [d1, r - 1.6]], z, L, { bor: 5.6 }); const n = Math.max(2, Math.floor((l - 14) / 15)); G.ul('peredam_jendela', kecil(r * 2 + 1.4, 7, r * 1.1), Array.from({ length: n }, (_, i) => [0, d1 - l + 16 + i * 15, z]), HITAM); }
  else { G.lar('peredam', [[d1 - l, r - 2], [d1 - l + 5, r], [d1 - 3, r], [d1, r - 1.4]], z, L, { bor: 5.6 }); if (jenis === 'celah') G.celah('peredam_celah', r, d1 - l + 12, d1 - 8, z, 6); }
  G.moncong(d1, z);
};
/** popor modern di belakang badan. jenis: 'rangka' bolong, 'sepatu' pejal berpipi, 'teleskop' tabung + geser, 'pipa' dua batang, 'tetap' pejal. X = ujung belakang, D = sambungan */
export const poporKu = (G, { X, D, z0 = 40, z1 = 84, P = POLIMER, L = GELAP, jenis = 'rangka', kaki = -52, w = 34, lipat = true }) => {
  G.pel('r_popor_karet', [[X - 8, z1, 6], [X + 3, z1 + 1], [X + 5, kaki], [X - 5, kaki + 1, 6]], w - 1, KARET, { b: 4 });
  if (jenis === 'teleskop') { G.lar('tabung_popor', [[X + 26, 14], [D, 14]], (z0 + z1) / 2 + 2, L); G.pel('r_popor_badan', [[X, z1, 6], [X + 3, kaki, 8], [X + 22, kaki + 2, 8], [X + 50, z0 - 34, 14], [X + 132, z0 - 4, 8], [X + 144, z0, 4], [X + 144, z1, 6]], w + 2, P, { b: 7, n: 2, lubang: [[[X + 28, z0 - 6, 5], [X + 28, z0 - 38, 6], [X + 42, z0 - 34, 6], [X + 76, z0 - 6, 6]]] }); G.gerak('popor', 'pz', 0, .07); return; }
  if (jenis === 'pipa') { G.pip('r_popor_batang_a', [[0, D, z1 - 8], [0, X + 6, z1 - 10]], 5.6, L); G.pip('r_popor_batang_b', [[0, D, z0 + 4], [0, D - 60, z0 - 2], [0, X + 8, z0 - 42]], 5.6, L); G.pel('r_popor_kepala', [[X, z1, 6], [X + 3, kaki, 6], [X + 20, kaki, 6], [X + 24, z1, 6]], w - 4, P, { b: 5, n: 2 }); }
  else { const lub = jenis === 'rangka' ? [[[X + 30, z1 - 20, 8], [X + 32, z0 - 60, 10], [X + 96, z0 + 2, 14], [D - 26, z0 + 12, 6], [D - 26, z1 - 20, 6]]] : []; G.pel('r_popor_badan', [[X, z1, 6], [X + 4, kaki, 8], [X + 34, kaki + 4, 12], [X + 100, z0 - 14, 26], [D - 4, z0, 5], [D, z0 + 4], [D, z1 - 2], [D - 6, z1, 5]], w, P, { b: 7, n: 2, lubang: lub }); if (jenis === 'sepatu') { G.pel('r_popor_pipi', [[X + 28, z1 - 4], [D - 44, z1 - 4], [D - 50, z1 + 9, 6], [X + 34, z1 + 11, 6]], w - 6, P, { b: 5, n: 2 }); G.pel('r_popor_cekung', [[X + 30, z1 - 24, 8], [X + 32, z0 - 50, 10], [X + 90, z0 + 2, 14], [D - 40, z0 + 12, 6], [D - 40, z1 - 24, 6]], w + 1.4, HITAM, { b: 1 }); } }
  if (lipat) { G.poros('engsel', 6, 14, w / 2 - 4, D + 2, (z0 + z1) / 2, L, 12); G.gerak('popor', 'y', 0, 2.95, [w / 2, D + 2, (z0 + z1) / 2]); }
};
/** pembidik titik merah kecil berdiri di atas rel z */
export const titikMerah = (G, d, z, L = GELAP) => { G.kot('titik_kaki', 24, [d - 26, d + 26], [z, z + 12], L, { b: 2 }); G.pel('titik_rumah', [[d - 28, z + 9], [d + 28, z + 9], [d + 24, z + 50, 8], [d - 18, z + 50, 8]], 38, L, { b: 4, potong: [`${kecil(28, 90, 25)} | move(0,${(-d / 1e3).toFixed(4)},${((z + 31) / 1e3).toFixed(4)})`] }); G.kot('titik_kaca', 29, [d + 14, d + 17], [z + 18, z + 44], LENSA); };
/** gagang depan tegak di bawah lengan z */
export const gagangDepan = (G, d, z, l = 86, P = POLIMER, { miring = 0, w = 30, nama = 'gagang_depan' } = {}) => G.pel(nama, [[d - 17, z + 4], [d + 17, z + 4], [d + 16 + miring, z - l, 9], [d - 16 + miring, z - l, 9]], w, P, { b: 8, n: 2 });
/** pisir dan pejera lipat kecil di atas rel */
export const bidikLipat = (G, da, db, z, L = GELAP) => { G.pisir(da, z, L, 'lubang', 20); G.kot('pejera_alas', 20, [db - 10, db + 10], [z, z + 9], L, { b: 2 }); G.pejera(db, z + 8, 16, L, 'telinga'); };
/** badan senapan modern (penerima atas balok ber-rel + rangka bawah + gagang + pelatuk + magasin), laras di zL */
export const eu = (G, s) => {
  const L = s.L || GELAP, P = s.P || POLIMER, A = s.A || L, [a0, a1] = s.dA || [-100, 130], [z0, z1] = s.zA || [44, 88], zL = s.zL ?? 62, w = s.w || 35, [h0, h1] = s.lengan, [q0, q1] = s.lz || [36, 84];
  G.pel('penerima_atas', [[a0, z0], [a1, z0], [a1, z1, 4], [a0 + 8, z1, 6], [a0, z1 - 12, 6]], w, A, { b: 6, n: 2 }); G.pel('penerima_bawah', s.bawah || [[a0 + 6, z0 - 18, 8], [-20, 18, 6], [60, 18], [66, 2, 4], [126, 2, 4], [132, z0 + 2], [a0 + 2, z0 + 2]], w - 1.6, s.B || P, { b: 4, n: 2 });
  G.kot('jendela', 6, s.jendela || [38, 100], [z0 + 6, z0 + 24], HITAM, { x: w / 2 - 2.4, b: 1 }); G.kot('baut', 5, [46, 96], [z0 + 9, z0 + 21], BAJA, { x: w / 2 - 2.2, b: 1 }); G.poros('pilih', 5, w + 2, 0, 0, z0 - 10, BAJA, 10); G.ul('pasak', `cyl(.003,${m(w + 1)},segs=8,axis=x)`, [[0, a0 + 14, z0 - 6], [0, 118, z0 - 8]], BAJA);
  if (s.kokang !== false) { const [x, d, z] = s.kokang || [1, 112, z0 + 18]; G.pip('r_kokang_tuas', [[x * (w / 2 - 2), d, z], [x * (w / 2 + 18), d - 1, z + 1]], 5, L); G.gerak('kokang', 'pz', 0, -.075); }
  if (s.rel !== false) G.rel('rel', a0 + 12, s.relSampai ?? h1, z1, L);
  if (s.lenganSendiri !== true) { G.pel('lengan', [[h0, q0, 6], [h1, q0 + (s.naik || 0), 6], [h1, q1, 5], [h0, q1, 5]], s.lw || 42, s.LP || P, { b: 9, n: 2 }); if (s.celah) { const n = Math.floor((h1 - h0 - 24) / 40); G.ul('lengan_celah', kecil((s.lw || 42) + 1.4, 26, 7), Array.from({ length: n }, (_, i) => [0, h0 + 30 + i * 40, (q0 + q1) / 2 + (s.naik || 0) / 2]), HITAM); } }
  G.lar('laras', [[a1 - 4, 12], [h1 + 10, 9.4], [s.m - 20, 8.6]], zL, L); rem(G, s.m, zL, L, s.rem);
  G.mag((s.mag || {}).d ?? 97, 6, 58, 150, 25, (s.mag || {}).bahan || L, { tekuk: 16, miring: 3, ...s.mag }); if (s.mag && s.mag.l) { const q = G.K.isi; void q; }
  gagangPistol(G, -8, 20, 100, s.PG || P, { m: 27, p: 38, w: 34, ...s.gagangO }); G.pelatuk(43, 18, L, { t: 25, tebal: 5.5, bahanJaga: s.B || P, jaga: [[10, 14], [17, -10, 8], [32, -16, 8], [60, -14, 8], [68, 4]] });
  if (s.popor) poporKu(G, { D: a0 + 2, P, L, ...s.popor }); G.kiri(0, h0 + (h1 - h0) * .5, q0 + 4);
};

/* =====================================================================================================
   EROPA TIMUR
   ===================================================================================================== */
const RESIN = CAT('#7d4228', .55), ALUM = CAT('#a5a9aa', .4, .4);
/* vz. 58: badan bubutan ramping TANPA tuas pilih besar, tutup baut pendek, popor dan lengan resin cokelat kemerahan, magasin abu terang lebih lurus, pejera bergelang di blok jauh depan, moncong polos. P 845 */
buat('senapan-serbu-ceko-58', { nama: 'Senapan serbu Ceko 1958', kelompok: SERBU, acuan: 'vz. 58', tahun: 1958, p: .845 }, G => {
  ak(G, { b: -300, m: 548, kayu: RESIN, gas: 372, pej: 500, lengan: [186, 316], pejeraJenis: 'gelang', mag: { bahan: ALUM, tekuk: 32, l: 172, w: 26, melintang: 0 }, gagang: RESIN }); buang(G, /^(tuas_pilih|rem_moncong|rivet|tutup_penerima|pelantak)/); G.pel('tutup_baut', [[-74, 64], [40, 64], [40, 80, 6], [-60, 84, 10], [-74, 74, 6]], 29, GELAP, { b: 9, n: 3 }); G.pel('r_kokang_blok', [[42, 62], [150, 62], [150, 76, 5], [42, 78, 5]], 27, BAJA, { b: 7, n: 2 }); G.lar('ujung_ulir', [[526, 8], [530, 10], [548, 10]], 58, GELAP, { bor: 5 }); G.pel('tuas_kecil', [[-8, 30, 3], [18, 32, 3], [18, 40, 3], [-8, 38, 3]], 3, BAJA, { x: 18.4, b: .8 });
});
/* Senapan rotan baja seri seratus: semua polimer hitam, popor lipat pejal, rem silinder, magasin melengkung tajam, teropong samping di dudukan kiri. P 943 */
buat('senapan-serbu-seri-seratus-01', { nama: 'Senapan serbu seri seratus 2001', kelompok: SERBU, acuan: 'AK-103 (dengan teropong samping)', tahun: 2001, p: .943 }, G => {
  ak(G, { b: -318, m: 625, popor: 'polimer', lenganPolimer: POLIMER, gagang: POLIMER, moncong: 'silinder', gas: 430, pej: 520, mag: { bahan: POLIMER, tekuk: 52, melintang: 5 } }); G.pel('dudukan', [[-52, 34, 4], [50, 34, 4], [40, 70, 4], [30, 104, 4], [-20, 104, 4], [-34, 70, 4]], 5, GELAP, { x: -20, b: 1.5 }); G.kot('dudukan_atas', 26, [-22, 34], [98, 106], GELAP, { x: -8, b: 2 }); G.teropong(-70, 80, 122, 13, [19, 40], [16, 34], [], null, GELAP); G.kot('dudukan_cincin', 20, [-6, 20], [102, 114], GELAP, { b: 2 });
});
/* AEK-971: lengan polimer panjang membulat, rem moncong besar dua ruang, popor polimer lipat, magasin polimer cokelat tua, pejera di blok gas. P 960 */
buat('senapan-serbu-imbang-78', { nama: 'Senapan serbu berpenyeimbang 1978', kelompok: SERBU, acuan: 'AEK-971', tahun: 1978, p: .96 }, G => {
  ak(G, { b: -322, m: 638, popor: 'rangka', lenganPolimer: POLIMER, lengan: [186, 372], gagang: POLIMER, gas: 432, pej: 452, mag: { bahan: BAKELIT, tekuk: 32, melintang: 4, w: 25 } }); buang(G, /^(rem_moncong|pelantak)/); G.lar('rem_moncong', [[548, 10], [554, 15], [630, 15], [638, 12]], 58, GELAP, { bor: 6, seg: 20 }); G.ul('rem_jendela', kecil(31.4, 17, 13), [[0, 578, 58], [0, 608, 58]], HITAM); G.kot('tutup_rusuk', 25, [-40, 130], [84, 91], GELAP, { b: 3 });
});
/* VSS: senapan runduk senyap: popor kayu tembus berlubang jempol, laras tertutup peredam gemuk, magasin 10 pendek, teropong samping, lengan pendek. P 894 */
buat('senapan-runduk-senyap-87', { nama: 'Senapan runduk senyap 1987', kelompok: RUNDUK, acuan: 'VSS', tahun: 1987, p: .894 }, G => {
  const L = GELAP; ak(G, { b: -330, m: 560, popor: 'tanpa', lenganPolimer: POLIMER, lengan: [186, 300], gagang: WALNUT, gas: 300, pej: 520, mag: { bahan: POLIMER, tekuk: 6, l: 92, w: 27, miring: 4 } }); buang(G, /^(laras$|pipa_gas|blok_gas|pelantak|pejera|rem_moncong|gagang)/); G.lar('peredam', [[300, 14], [308, 21], [554, 21], [560, 17]], 58, L, { bor: 6, seg: 24 }); G.pejera(530, 78, 16, L, 'telinga'); G.pisir(330, 78, L, 'daun');
  popor(G, 'popor', [[-330, 66, 6], [-324, -58, 10], [-296, -56, 14], [-190, -40, 40], [-60, -74, 12], [-24, -70, 12], [6, 0, 14], [2, 26, 4], [-74, 30, 4], [-78, 64, 4], [-200, 66, 30]], 40, MERAHKAYU, { b: 11, lubang: [[[-150, 34, 14], [-140, -12, 16], [-66, -38, 16], [-52, 10, 14], [-80, 30, 10]]] });
  G.pel('dudukan', [[-46, 34, 4], [44, 34, 4], [36, 104, 4], [-24, 104, 4]], 5, L, { x: -20, b: 1.5 }); G.kot('dudukan_atas', 26, [-22, 34], [98, 108], L, { x: -8, b: 2 }); G.teropong(-150, 200, 126, 14, [21, 70], [18, 60], [], null, L); G.poros('kenop_samping', 9, 44, 0, 10, 126, L, 14); G.tegak('kenop_atas', 9, 138, 154, 0, 10, L, 14); G.pusat(-22, -26);
});
/* Groza: magasin belakang dengan pegangan angkut melengkung di atas dan pelontar granat menyatu di depan bawah; satu gagang pistol di bawah pelontar. P 700 */
buat('senapan-serbu-pelontar-94', { nama: 'Senapan serbu berpelontar 1994', kelompok: BULPAP, acuan: 'OTs-14 Groza', tahun: 1994, p: .7 }, G => {
  const L = GELAP, P = POLIMER; G.pel('penerima', [[-330, 26, 6], [70, 26, 4], [70, 84, 4], [-322, 86, 12], [-330, 74, 8]], 36, L, { b: 6, n: 2 }); G.kot('jendela', 6, [-170, -100], [60, 76], HITAM, { x: 16, b: 1 }); G.pip('r_kokang_tuas', [[15, -96, 68], [36, -98, 70]], 5, BAJA); G.gerak('kokang', 'pz', 0, -.08); G.pel('tuas_pilih', [[-260, 40, 4], [-186, 46, 4], [-180, 54, 3], [-256, 50, 4]], 3, L, { x: 19, b: .8 }); G.pel('bantalan', [[-344, 88, 10], [-328, 90], [-326, -26, 6], [-342, -24, 10]], 40, KARET, { b: 6 }); G.pel('popor', [[-330, 30], [-328, -22, 8], [-300, -18, 8], [-250, 26]], 32, P, { b: 6, n: 2 });
  G.mag(-130, 28, 58, 180, 27, BAKELIT, { tekuk: 40, miring: 6, melintang: 3 }); G.pel('pegangan', [[-60, 84], [-40, 128, 18], [20, 140, 20], [90, 128, 18], [112, 86], [86, 84], [72, 110, 12], [20, 118, 14], [-20, 110, 12], [-34, 84]], 22, P, { b: 6, n: 2 }); G.kot('pisir', 14, [-14, 4], [134, 146], L, { b: 2 }); G.lar('laras', [[66, 12], [330, 9.4]], 60, L); G.sil('pipa_gas', 9, 66, 190, 84, L); G.kot('blok_gas', 20, [186, 214], [46, 96], L, { b: 3 }); G.pejera(206, 94, 18, L, 'telinga'); rem(G, 356, 60, L, { jenis: 'garpu', l: 56, r: 13 });
  G.pel('pelontar_rumah', [[-40, -2, 6], [74, -4, 6], [92, 14, 6], [92, 32], [-56, 32], [-56, 14, 8]], 34, L, { b: 5, n: 2 }); G.lar('pelontar', [[88, 23], [96, 25], [236, 25], [242, 23]], 14, L, { bor: 20, seg: 24 }); G.ul('pelontar_ring', 'cyl(.0262,.008,segs=24,axis=y)', [[0, 124, 14], [0, 206, 14]], P); gagangPistol(G, -10, 4, 104, P, { m: 24, p: 40, w: 36 }); G.pelatuk(34, 0, L, { t: 26, jaga: [[10, -2], [16, -30, 10], [34, -38, 8], [70, -34, 12], [80, -2]], bahanJaga: P }); G.kiri(0, 164, -10); G.pusat(-22, -36);
});
/* ADS dua alam: badan polimer membulat menutup semua bagian, rel atas di atas pegangan, pelontar pendek di bawah laras, magasin belakang. P 660 */
buat('senapan-serbu-dua-alam-13', { nama: 'Senapan serbu dua alam 2013', kelompok: BULPAP, acuan: 'ADS', tahun: 2013, p: .66 }, G => {
  const L = GELAP, P = CAT('#3c403d', .8); G.pel('badan', [[-300, 78, 16], [-296, -34, 12], [-262, -34, 10], [-226, 6, 14], [-60, 10, 10], [66, 6, 8], [84, 30, 8], [200, 40, 10], [204, 80, 10], [-240, 92, 26]], 48, P, { b: 13, n: 3 }); G.pel('bantalan', [[-314, 76, 12], [-296, 80], [-292, -34], [-310, -30, 10]], 44, KARET, { b: 6 }); G.pel('jembatan', [[-120, 84], [-96, 122, 14], [160, 122, 10], [190, 76], [158, 76], [142, 104, 10], [-78, 104, 10], [-92, 84]], 24, P, { b: 5, n: 2 }); G.rel('rel', -92, 156, 121, L); titikMerah(G, 10, 128, L);
  G.mag(-150, 10, 58, 160, 26, BAKELIT, { tekuk: 28, miring: 5, melintang: 3 }); G.pel('r_kokang_tuas', [[30, 92], [48, 92], [48, 103, 3], [30, 103, 3]], 40, L, { b: 2 }); G.gerak('kokang', 'pz', 0, -.08); G.kot('jendela', 6, [96, 130], [58, 76], HITAM, { x: 23, b: 1 }); G.lar('laras', [[198, 12], [310, 9.5]], 62, L); rem(G, 350, 62, L, { jenis: 'garpu', l: 52, r: 12.5 });
  G.lar('pelontar', [[76, 23], [82, 25], [214, 25], [220, 23]], 14, L, { bor: 20, seg: 24 }); G.pel('pelontar_kaki', [[70, 6], [110, 6], [110, 44], [70, 44]], 38, P, { b: 5, n: 2 }); G.ul('pelontar_ring', 'cyl(.0262,.007,segs=24,axis=y)', [0, 1, 2].map(i => [0, 136 + i * 30, 14]), P); gagangPistol(G, -10, 12, 104, P, { m: 22, p: 40, w: 38 }); [22, 44].forEach((d, i) => G.pelatuk(d, 6, L, { t: 22, ...(i ? {} : { jaga: [[4, 6], [12, -26, 12], [34, -34, 10], [66, -30, 12], [74, 6]], bahanJaga: P }) })); G.kiri(0, 150, -10); G.pusat(-22, -28);
});
/* A-545: badan baru dengan rel atas utuh, lengan depan panjang bercelah, popor rangka lipat, magasin polimer, pipa gas menonjol di atas laras dan pejera lipat. P 960 */
buat('senapan-serbu-imbang-18', { nama: 'Senapan serbu berpenyeimbang 2018', kelompok: SERBU, acuan: 'A-545', tahun: 2018, p: .96 }, G => {
  const P = CAT('#434744', .8); eu(G, { m: 630, P, dA: [-96, 150], zA: [42, 92], lengan: [150, 400], lz: [34, 90], celah: true, kokang: [1, 108, 70], mag: { bahan: POLIMER, tekuk: 34, miring: 6, melintang: 4, d: 104 }, popor: { X: -318, jenis: 'rangka' }, rem: { jenis: 'garpu', l: 74, r: 14 } }); G.sil('pipa_gas', 9, 396, 470, 82, GELAP); G.kot('blok_gas', 21, [456, 486], [48, 94], GELAP, { b: 3 }); bidikLipat(G, -70, 380, 99); ['l', 'r'].forEach(k => G.relSisi('rel_' + k, 330, 394, k, 21, 62, GELAP));
});
/* AMD-65: laras pendek dengan rem moncong besar, pelindung lengan logam berlubang bulat, DUA gagang plastik abu sama bentuk, popor satu batang lipat berbantalan karet. P 851 */
buat('karabin-serbu-hungaria-65', { nama: 'Karabin serbu Hungaria 1965', kelompok: SERBU, acuan: 'AMD-65', tahun: 1965, p: .851 }, G => {
  const A = CAT('#8b9092', .6); ak(G, { b: -330, m: 520, popor: 'tanpa', lenganSendiri: true, lengan: [186, 326], gagang: A, gas: 360, pej: 380, mag: { tekuk: 44 } }); buang(G, /^(rem_moncong|pelantak)/); G.pel('lengan', [[186, 30, 5], [326, 34, 5], [326, 74, 5], [186, 74, 5]], 40, GELAP, { b: 8, n: 2 }); G.ul('lengan_lubang', 'cyl(.0065,.0412,segs=12,axis=x)', [0, 1, 2, 3, 4].map(i => [0, 206 + i * 25, 56]), HITAM); gagangPistol(G, 246, 34, 100, A, { m: -20, p: 36, w: 34, nama: 'gagang_depan' });
  G.lar('rem_moncong', [[414, 11], [420, 17], [512, 17], [520, 14]], 58, GELAP, { bor: 7, seg: 20 }); G.ul('rem_jendela', kecil(35.4, 16, 16), [[0, 446, 58], [0, 484, 58]], HITAM); G.pip('r_popor_batang', [[0, -78, 48], [0, -316, 30]], 8, GELAP); G.pel('r_popor_kepala', [[-330, 70, 8], [-328, -48, 8], [-310, -46, 8], [-306, 70, 8]], 30, KARET, { b: 7, n: 2 }); G.poros('r_popor_engsel', 13, 26, 0, -76, 48, GELAP, 14); G.gerak('popor', 'y', 0, 2.95, [17, -76, 48]);
});
/* Zastava M70: penerima tebal menonjol di depan, lengan kayu panjang dengan TIGA lubang tiap sisi, popor kayu tebal berkaret, daun pisir granat terlipat di pipa gas. P 940 */
buat('senapan-serbu-yugoslavia-70', { nama: 'Senapan serbu Yugoslavia 1970', kelompok: SERBU, acuan: 'Zastava M70', tahun: 1970, p: .94 }, G => {
  const W = M('oak', hex('#a87646'), .6); ak(G, { b: -330, m: 610, kayu: W, lengan: [186, 372], gas: 442, pej: 560, moncong: 'miring', gagang: POLIMER, mag: { melintang: 5 } }); buang(G, /^lubang_gas/); G.ul('lubang_gas', 'cyl(.0045,.0345,segs=8,axis=x) | scale(1,3,1)', [0, 1, 2].map(i => [0, 236 + i * 48, 84]), HITAM); G.pel('tonjolan', [[140, 24, 8], [186, 26, 6], [186, 64, 5], [140, 64, 5]], 39, GELAP, { b: 5, n: 2 }); G.pel('r_bidik_granat', [[330, 96, 2], [436, 96, 2], [436, 101, 2], [330, 101, 2]], 13, GELAP, { b: 1 }); G.gerak('bidik', 'x', 0, -1.5, [0, 434, 98]); G.pel('karet', [[-344, 36, 8], [-328, 36], [-318, -88], [-334, -86, 8]], 37, KARET, { b: 5 });
});
/* R4: rangka popor polimer lebar bersegitiga, magasin 35 panjang, kaki dua lipat di bawah laras, lengan polimer gemuk, pisir di tutup penerima. P 1005 */
buat('senapan-serbu-afrika-selatan-80', { nama: 'Senapan serbu Afrika Selatan 1980', kelompok: SERBU, acuan: 'Vektor R4', tahun: 1980, p: 1.005 }, G => {
  const P = CAT('#4b5344', .8); ak(G, { b: -330, m: 672, popor: 'tanpa', lenganPolimer: P, lengan: [186, 384], gagang: P, gas: 440, pej: 446, moncong: 'sangkar', pisir: false, mag: { bahan: GELAP, tekuk: 34, l: 202, w: 24, p: 60 }, pejeraJenis: 'gelang' }); buang(G, /^(pelantak|pisir_blok)/); poporKu(G, { X: -326, D: -74, z0: 30, z1: 74, jenis: 'rangka', P, kaki: -62 }); G.pisir(-48, 84, GELAP, 'lubang', 24); G.kaki2(462, 44, 250, GELAP, { buka: 120, r: 5, lipat: -1.5 }); G.pip('r_kokang_naik', [[26, 102, 69], [32, 102, 84]], 4.6, BAJA);
});
/* Galil ACE: turunan padat dengan popor teleskop, rel di tutup penerima dan tiga sisi lengan bertutup karet, magasin tegak standar, tuas kokang di KIRI. P 847 */
buat('senapan-serbu-gurun-08', { nama: 'Senapan serbu gurun 2008', kelompok: SERBU, acuan: 'IWI Galil ACE 23', tahun: 2008, p: .847 }, G => {
  ak(G, { b: -300, m: 548, popor: 'tanpa', lenganSendiri: true, lengan: [186, 372], gagang: POLIMER, gas: 390, pej: 392, moncong: 'sangkar', pisir: false, mag: { bahan: POLIMER, tekuk: 16, l: 152, w: 25, p: 60, miring: 4, melintang: 4 } }); buang(G, /^(pelantak|pisir_blok|r_kokang_tuas|tuas_pilih|pejera$|pejera_t)/); G.pip('r_kokang_tuas', [[-15, 118, 68], [-36, 118, 70]], 5, BAJA); G.rel('rel', -66, 150, 86, GELAP); G.pel('lengan', [[186, 30, 6], [372, 32, 6], [372, 88, 6], [186, 88, 6]], 44, POLIMER, { b: 9, n: 2 }); G.rel('rel_lengan', 196, 366, 87, GELAP); ['l', 'r'].forEach(k => G.relSisi('rel_' + k, 206, 362, k, 22, 58, GELAP)); G.relSisi('rel_bawah', 206, 362, 'b', 29, 0, GELAP); gerigi(G, 'karet_lengan', 54, 226, 9, 50, 66, POLIMER, 15); poporKu(G, { X: -296, D: -74, z0: 34, z1: 74, jenis: 'teleskop' }); G.pejera(392, 92, 20, GELAP, 'telinga'); titikMerah(G, 40, 93); 
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-25.mjs', ASET);
