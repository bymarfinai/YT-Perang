// Kit alutsista: senjata infanteri gelombang 2, bagian 23 = senapan kokang manual abad ke-20.
// Properti visual untuk animasi: hanya bentuk luar dan bagian yang bergerak. Tanpa merek, tulisan, atau lambang.
// Alat bentuk, aturan titik pegang, dan arti part: kepala kit-alut-senjata.mjs. Part: r_kokang (pz), r_mag (py), r_pelatuk (x), r_bayonet (pz lepas / y lipat).
// Pakai: node tools/forma/kit-alut-senjata-23.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, popor, kecil, BIRU, GELAP, PARKER, BAJA, KUNINGAN, WALNUT, BIRCH, MERAHKAYU, KAYUTUA, BAKELIT } from './kit-alut-senjata.mjs';
import { bedil, m, P3 } from './kit-alut-senjata-alat.mjs';
import { KLASIK, bayonet } from './kit-alut-senjata-22.mjs';
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);
/** baut tarik lurus: batang + kenop mendatar yang tidak perlu diputar */
const tarikLurus = (G, d, z, bahan = BAJA, bola = WALNUT) => { G.sil('r_kokang_baut', 10.5, d - 58, 124, z, BAJA); G.lar('r_kokang_ekor', [[d - 82, 6], [d - 78, 10], [d - 58, 10.5]], z, BIRU); G.pip('r_kokang_tuas', [[8, d, z], [34, d, z - 2]], 5.4, bahan); G.bola('r_kokang_bola', 12, 10, 10, 44, d, z - 3, bola, 14); G.gerak('kokang', 'pz', 0, -.1); };

/* Mannlicher M1895 versi pendek: kokang tarik lurus berkenop bulat, kotak magasin segitiga menyatu dengan pelindung pelatuk, kayu hampir sampai moncong, gelang depan besar + tongkat susun di samping. P 1003 */
buat('karabin-tarik-lurus-95', { nama: 'Karabin tarik lurus 1895', kelompok: KLASIK, acuan: 'Steyr-Mannlicher M1895 Stutzen', tahun: 1895, p: 1.003 }, G => {
  bedil(G, { b: -310, m: 693, u: 622, gaya: 'lurus', kayu: BIRCH, tuas: false, atasKayu: [246, 600], gelang: [[396, 14, 10, 62], [590, 34, 13, 62]], pisir: [222, 'daun'], pejera: [18, 'tiang', 16], magasin: [[70, 6], [76, -50, 8], [104, -62, 8], [178, -4, 8], [180, 8]], wMag: 23, kiri: 200 });
  tarikLurus(G, 4, 53, BAJA, BAJA); G.pip('tongkat_susun', [[-14, 612, 30], [-18, 640, 32], [-18, 668, 36]], 3, BAJA); G.kot('kaki_bayonet', 11, [606, 650], [16, 28], BIRU, { b: 2 });
});
/* Berthier 1916: badan sangat ramping, kotak magasin pelat tipis menonjol lima butir di depan pelatuk, tuas kokang mendatar panjang, laras dan kayu panjang. P 1306 */
buat('senapan-kokang-prancis-16', { nama: 'Senapan kokang Prancis 1916', kelompok: KLASIK, acuan: 'Berthier Mle 1907-15 M16', tahun: 1916, p: 1.306 }, G => {
  bedil(G, { b: -318, m: 988, u: 900, gaya: 'lurus', kayu: WALNUT, tuas: 'lurus', w: 39, atasKayu: [250, 440], gelang: [[470, 14, 10, 61], [872, 36, 14, 60]], pisir: [226, 'daun'], pejera: [14, 'tiang', 14], magasin: [[84, 6], [90, -52, 4], [98, -56, 4], [160, -52, 6], [172, 0, 4], [172, 8]], wMag: 20 });
  G.pel('magasin_rusuk', [[106, -48, 4], [146, -46, 4], [152, -4, 4], [102, -6, 4]], 22, BIRU, { b: .8 }); G.pip('tongkat_susun', [[12, 884, 32], [17, 906, 36], [17, 934, 42]], 3, BAJA); G.lar('soket_bayonet', [[902, 13], [932, 13]], 46, BIRU);
});
/* Ross Mk III: laras berat panjang, kokang tarik lurus, jembatan belakang tinggi berpisir lubang besar, magasin kotak menonjol miring, kayu depan pendek tanpa kayu atas penuh. P 1285 */
buat('senapan-tarik-lurus-kanada-10', { nama: 'Senapan tarik lurus Kanada 1910', kelompok: KLASIK, acuan: 'Ross Mk III', tahun: 1910, p: 1.285 }, G => {
  bedil(G, { b: -320, m: 965, u: 790, kayu: WALNUT, tuas: false, larasSt: [[190, 16], [240, 14], [900, 10], [965, 10]], atasKayu: [214, 540], gelang: [[520, 14, 8, 62], [768, 32, 13, 60]], pejera: [18, 'telinga', 14], magasin: [[80, 6], [84, -46, 6], [150, -58, 6], [172, -4, 6], [174, 8]], wMag: 24 });
  tarikLurus(G, 2, 53, BIRU, BIRU); G.kot('jembatan', 36, [-30, 14], [54, 74], BIRU, { b: 6 }); G.pel('r_pisir_tangkai', [[-26, 72, 3], [-14, 72, 3], [-14, 116, 4], [-26, 116, 4]], 18, BIRU, { b: 1.5, lubang: [[[-40, 80], [0, 80], [0, 80.1]]].slice(1) }); G.K.add('r_pisir_cincin', `torus(.0085,.0026,segs=16) | rot(90,0,0) | move${P3(0, -20, 124)}`, BIRU); G.gerak('pisir', 'x', 0, 1.4, [0, -20, 73]);
});
/* M1917: dua TELINGA besar pelindung pisir di jembatan belakang, tuas kokang berlekuk patah, perut magasin membulat, tanpa pisir di laras. P 1175 */
buat('senapan-kokang-telinga-17', { nama: 'Senapan kokang bertelinga 1917', kelompok: KLASIK, acuan: 'M1917 Enfield / P14', tahun: 1917, p: 1.175 }, G => {
  bedil(G, { b: -320, m: 855, u: 762, kayu: WALNUT, tuas: false, atasKayu: [206, 748], gelang: [[440, 14, 8, 62], [740, 30, 13, 62]], pejera: [18, 'telinga', 16], magasin: [[70, 6], [82, -26, 14], [120, -34, 20], [166, -18, 14], [178, 8]], wMag: 26 });
  G.sil('r_kokang_baut', 10.5, -60, 124, 51, BAJA); G.lar('r_kokang_ekor', [[-80, 7], [-76, 10], [-58, 11]], 51, BIRU); G.pip('r_kokang_tuas', [[10, 12, 50], [28, 10, 44], [31, -10, 26], [38, -22, 10]], 5.4, BAJA); G.bola('r_kokang_bola', 10, 10, 10, 39, -25, 4, BAJA, 14); G.gerak('kokang', 'pz', 0, -.1);
  G.kot('jembatan', 34, [-34, 26], [54, 70], BIRU, { b: 5 }); [-1, 1].forEach(s => G.pel('telinga' + (s > 0 ? 'r' : 'l'), [[-32, 64, 4], [28, 64, 4], [16, 100, 10], [-10, 104, 10], [-26, 92, 8]], 5.5, BIRU, { x: s * 14, b: 1.5 })); G.K.add('pisir_cincin', `torus(.0065,.0022,segs=14) | rot(90,0,0) | move${P3(0, -4, 86)}`, BIRU); G.kot('pisir_kaki', 9, [-8, 0], [68, 81], BIRU, { b: 1 });
});
/* Lee-Enfield No. 4: laras menonjol pendek telanjang di depan kayu, pisir lubang lipat di belakang, magasin 10 menonjol, bayonet paku bulat terpasang. P 1129 (dengan bayonet 1360) */
buat('senapan-kokang-inggris-41', { nama: 'Senapan kokang Inggris 1941', kelompok: KLASIK, acuan: 'Lee-Enfield No. 4 Mk I + bayonet paku', tahun: 1941, p: 1.36 }, G => {
  bedil(G, { b: -310, m: 819, u: 732, kayu: BIRCH, tuas: 'turun', atasKayu: [206, 726], gelang: [[440, 15, 8, 62], [600, 12, 12, 62], [716, 30, 14, 62]], pejera: [20, 'telinga', 34], magasin: [[84, 6], [90, -58, 6], [150, -66, 6], [160, -4, 6], [160, 8]], wMag: 26 });
  G.kot('jembatan', 32, [-40, -6], [58, 70], BIRU, { b: 5 }); G.pel('pisir_daun', [[-32, 68, 2], [-24, 68, 2], [-24, 104, 5], [-32, 104, 5]], 20, BIRU, { b: 1.2 }); G.poros('pisir_lubang', 3, 8, 0, -28, 92, HITAM, 10); G.kot('penahan_isi', 28, [14, 30], [58, 74], BIRU, { b: 4 });
  G.bagian('bayonet', () => { G.lar('soket', [[776, 13], [780, 14.5], [818, 14.5], [824, 11]], 46, GELAP, { bor: 9 }); G.pel('siku', [[806, 34, 3], [830, 34, 5], [842, 18, 5], [832, 10, 5], [806, 22, 5]], 13, GELAP, { b: 4 }); G.lar('paku', [[826, 7], [860, 6], [1030, 4.4], [1050, .6]], 17, GELAP, { seg: 10 }); }); G.gerak('bayonet', 'pz', 0, .3);
});
/* M44: karabin pendek dengan bayonet jarum yang DILIPAT menyamping di sisi kanan kayu (r_bayonet), pejera bergelang, tuas lurus. P 1016 */
buat('karabin-bayonet-samping-44', { nama: 'Karabin bayonet samping 1944', kelompok: KLASIK, acuan: 'Mosin-Nagant M1944', tahun: 1944, p: 1.016 }, G => {
  bedil(G, { b: -300, m: 716, u: 578, gaya: 'lurus', kayu: BIRCH, tuas: 'lurus', atasKayu: [250, 572], gelang: [[400, 12, 10, 63], [540, 12, 12, 62]], pisir: [226, 'daun'], pejera: [20, 'gelang', 22], magasin: [[92, 4], [104, -44, 6], [124, -46, 6], [168, 0, 10], [170, 8]], wMag: 20, kiri: 200 }); G.sil('pelantak', 4, 570, 690, 28, BAJA);
  G.K.add('dudukan', `cyl(.0155,.034,segs=18,axis=y) | move${P3(0, 660, 46)}`, BIRU); G.kot('dudukan_kaki', 16, [646, 674], [38, 54], BIRU, { x: 17, b: 3 }); G.bagian('bayonet', () => { G.lar('paku', [[330, .8], [350, 4], [600, 6.4], [640, 7]], 46, BAJA, { x: 28, seg: 4 }); G.lar('engsel', [[636, 9], [676, 9]], 46, BAJA, { x: 28, seg: 14 }); }); G.gerak('bayonet', 'y', 0, 3.14, [28, 660, 46]); [-190, 440].forEach((d, i) => G.pel(`lubang_tali${i}`, [[d - 14, i ? 24 : -48, 5], [d + 14, i ? 24 : -42, 5], [d + 14, i ? 34 : -32, 5], [d - 14, i ? 34 : -38, 5]], 43.4, BAJA, { b: 1 }));
});
/* K31: kokang tarik lurus dengan tabung samping dan gagang bakelit bulat, cincin di ekor baut, magasin kotak enam butir lepas (r_mag), kayu penuh rapi, gelang depan bertanduk. P 1105 */
buat('karabin-tarik-lurus-swiss-31', { nama: 'Karabin tarik lurus Swiss 1931', kelompok: KLASIK, acuan: 'Schmidt-Rubin K31', tahun: 1931, p: 1.105 }, G => {
  bedil(G, { b: -310, m: 795, u: 690, kayu: WALNUT, tuas: false, atasKayu: [214, 676], gelang: [[440, 13, 9, 62], [664, 34, 13, 62]], pisir: [230, 'daun'], pejera: [18, 'telinga', 14] }); G.mag(116, 8, 74, 60, 26, BIRU, { melintang: 0 }); G.pel('r_mag_kait', [[156, 4], [162, 4], [168, -30, 3], [156, -34, 3]], 14, BIRU, { b: 1 });
  G.sil('r_kokang_baut', 12, -66, 124, 50, BAJA); G.K.add('r_kokang_cincin', `torus(.0095,.003,segs=16) | rot(0,90,0) | move${P3(0, -78, 50)}`, BAJA); G.sil('r_kokang_batang', 5.5, -24, 120, 46, BAJA, { x: 23 }); G.lar('r_kokang_gagang', [[-50, 8], [-46, 11.5], [-22, 11.5], [-18, 8]], 46, BAKELIT, { x: 23, seg: 16 }); G.gerak('kokang', 'pz', 0, -.1); G.kot('rumah_batang', 13, [20, 150], [38, 54], BIRU, { x: 21, b: 4 }); G.pip('tongkat_susun', [[0, 684, 22], [0, 706, 18], [0, 734, 22]], 3.4, BAJA);
});
/* De Lisle: badan senapan kokang pendek dengan laras tertutup PEREDAM sangat gemuk sepanjang bagian depan, magasin pistol kecil, kayu depan sangat pendek. P 895 */
buat('karabin-senyap-komando-43', { nama: 'Karabin senyap komando 1943', kelompok: KLASIK, acuan: 'De Lisle', tahun: 1943, p: .895 }, G => {
  bedil(G, { b: -310, m: 588, u: 300, kayu: KAYUTUA, tuas: 'turun', larasSt: [[180, 17], [200, 17]], magasin: null, kiri: 230, tali: [-240, 340] }); G.K.isi = G.K.isi.filter(q => q.nama !== 'laras'); G.lar('peredam', [[186, 20], [194, 25], [578, 25], [585, 20]], 46, PARKER, { bor: 7, seg: 28 }); [208, 566].forEach((d, i) => G.sil('peredam_ring' + i, 26.2, d, d + 9, 46, PARKER, { seg: 28 })); G.mag(112, 6, 36, 88, 22, BIRU, { miring: 6 }); G.kot('rumah_mag', 32, [82, 142], [-14, 10], BIRU, { b: 3 });
  G.pisir(236, 70, BIRU, 'daun'); G.pejera(556, 70, 18, BIRU, 'telinga'); G.moncong(585, 46);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-23.mjs', ASET);
