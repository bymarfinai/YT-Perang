// Kit alutsista: senjata infanteri gelombang 2, bagian 22 = senapan dan revolver abad ke-16–19 (api awal).
// Properti visual untuk animasi: hanya bentuk luar dan bagian yang bergerak. Tanpa merek, tulisan, atau lambang.
// Alat bentuk, aturan titik pegang, dan arti part: kepala kit-alut-senjata.mjs. Part tambahan: r_ayam pemukul (x), r_pemantik (x), r_tuas/r_blok pembuka (x/y), r_pelantak (pz), r_bayonet lepas ke depan (pz), r_garpu tongkat penyangga (py).
// Pakai: node tools/forma/kit-alut-senjata-22.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KULIT, TALI, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, lentur, popor, kecil, palu, BIRU, GELAP, BAJA, KUNINGAN, WALNUT, BIRCH, MERAHKAYU, KAYUTUA } from './kit-alut-senjata.mjs';
import { bedil, m, P3 } from './kit-alut-senjata-alat.mjs';
import { TAJAM, pita, licin, BESITUA } from './kit-alut-senjata-20.mjs';
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);
export const KLASIK = 'Senapan kokang & semiotomatis', PISTOL = 'Pistol';
const PUTIH = CAT('#b9bdbf', .3, .5), MAPEL = M('oak', hex('#a8622c'), .45);

/* =====================================================================================================
   1. ALAT: senapan lantak (salinan fungsi keluarga di bagian 11 yang tidak diekspor) dan bayonet lepas
   ===================================================================================================== */
const lantak = (G, s) => {
  const z = 46, { b, m: mo, u, kayu = WALNUT, besi = KUNINGAN, laras = BAJA, w = 42, r0 = 15, r1 = 10.5, bor = 8 } = s;
  popor(G, 'popor', s.poporPts || [[b, -12, 8], [b + 8, -118, 10], [b + 70, -104, 70], [-150, -62, 60], [-60, -26, 40], [10, -16, 30], [120, -8, 40], [u, 20, 8], [u, 40, 5], [20, 42], [-34, 40, 18], [-90, 16, 40], [-190, -2, 60]], w, kayu, { b: 13, pelat: besi });
  G.lar('laras', [[-34, r0], [30, r0], [240, r0 - 2], [mo, r1]], z, laras, { bor, dalam: 30, seg: s.seg || 18 }); (s.gelang || []).forEach(([d, p = 16], i) => { const t = (d - 120) / Math.max(1, u - 120), z0 = -8 + 28 * Math.min(1, Math.max(0, t)); G.pel(`gelang${i}`, [[d - p / 2, z0 - 3], [d + p / 2, z0 - 3], [d + p / 2, z + r1 + 4], [d - p / 2, z + r1 + 4]], w * .98, besi, { b: 12, n: 3 }); });
  // pelantak di alur bawah kayu (bisa ditarik)
  G.lar('r_pelantak_batang', [[180, 3.6], [mo - 26, 3.6], [mo - 22, 6.5], [mo - 8, 6.5]], z - r1 - 9, s.pelantak || BAJA, { seg: 10 }); G.gerak('pelantak', 'pz', 0, .6);
  G.pel('pelat_kunci', [[-52, 14, 10], [70, 20, 10], [96, 30, 5], [70, 40, 8], [-52, 40, 12]], 5, BAJA, { x: w / 2 + 1, b: 1.5 }); const x = w / 2 + 7;
  if (s.kunci === 'tudung') { G.kot('puting_alas', 16, [16, 40], [52, 64], BAJA, { x: 10, b: 3 }); G.tegak('puting', 3.4, 62, 72, 12, 28, BAJA, 10); G.pel('r_ayam_badan', [[-14, 22, 6], [6, 22, 8], [2, 50, 10], [24, 74, 4], [32, 78, 3], [30, 90, 4], [4, 86, 8], [-14, 74, 8], [-34, 80, 4], [-36, 72, 4], [-16, 60, 8]], 8, BAJA, { x: x + 1, b: 1.5 }); G.pel('r_ayam_kepala', [[18, 72, 3], [36, 72, 3], [36, 90, 4], [18, 90, 4]], 18, BAJA, { x: x - 6, b: 3 }); G.gerak('ayam', 'x', 0, -.8, [x, -4, 28]); }
  else { G.pel('r_ayam_badan', [[-16, 22, 6], [2, 22, 8], [-2, 46, 12], [6, 62, 6], [28, 66, 3], [28, 72, 3], [2, 78, 8], [-14, 62, 14], [-18, 44, 10]], 8, BAJA, { x: x + 1, b: 1.5 }); G.kot('r_ayam_rahang', 15, [12, 30], [80, 86], BAJA, { x: x + 1, b: 1.5 }); G.kot('r_ayam_batu', 13, [14, 38], [73, 81], HITAM, { x: x + 1, b: 2 }); G.kot('r_ayam_rahang2', 15, [6, 30], [68, 74], BAJA, { x: x + 1, b: 1.5 }); G.tegak('r_ayam_sekrup', 3, 66, 100, x + 1, 16, BAJA, 8); G.gerak('ayam', 'x', 0, -.75, [x, -8, 28]);
    G.pel('r_pemantik_daun', [[44, 44], [66, 44, 4], [62, 52], [58, 86, 5], [50, 90, 4], [50, 54]], 14, BAJA, { x: x, b: 1.5 }); G.gerak('pemantik', 'x', 0, .9, [x, 62, 46]); G.kot('cawan', 16, [34, 64], [33, 44], KUNINGAN, { x: x - 1, b: 2.5 }); }
  G.pelatuk(24, -12, BAJA, { t: 24, w: 8, jaga: s.jaga || [[-66, -36], [-20, -30, 10], [-10, -46, 14], [16, -58, 14], [44, -52, 16], [58, -20, 10], [120, -14]], bahanJaga: besi, tebal: 4.5 });
  [[(s.kait ?? s.gelang?.[1]?.[0] ?? 420), 12], [14, -52]].forEach(([d, q], i) => G.pip(`kait_tali${i}`, i ? [[-8, 40, -52], [-9, 40, -66], [9, 40, -66], [8, 40, -52]] : [[-9, d, q - 6], [-10, d, q - 24], [10, d, q - 24], [9, d, q - 6]], 2.4, BAJA));
  if (s.pejera !== 0) G.kot('pejera', 4, [mo - 60, mo - 50], [z + r1 - 1, z + r1 + 8], besi, { b: 1 }); G.moncong(mo, z); G.kiri(0, s.kiri || 300, 4); G.pusat(-46, 4);
};
/** bayonet di moncong, bilah mendatar ke depan mulai d0 di ketinggian z: 'pedang' lurus, 'yatagan' lengkung ganda, 'jarum' segitiga */
export const bayonet = (G, d0, z, L, jenis = 'pedang', { gagang = KUNINGAN, x = 0 } = {}) => {
  G.bagian('bayonet', () => {
    if (jenis === 'jarum') { G.lar('soket', [[d0 - 62, 14], [d0 - 58, 15.5], [d0, 15.5], [d0 + 2, 14]], z + 12, BAJA, { bor: 10, borB: 10 }); G.pel('siku', [[d0 - 20, z + 2, 4], [d0 + 4, z + 2, 6], [d0 + 26, z - 14, 6], [d0 + 20, z - 24, 6], [d0 - 2, z - 8, 8], [d0 - 20, z - 8, 4]], 9, BAJA, { b: 3 }); G.lar('bilah', [[d0 + 12, 8], [d0 + 40, 8.5], [d0 + L - 90, 5.5], [d0 + L, .6]], z - 18, BAJA, { seg: 3 }); return; }
    const y = jenis === 'yatagan' ? u => -10 * Math.sin(u * 2 * Math.PI) * (1 - u * .2) - 4 * u : () => 0, w = jenis === 'yatagan' ? 25 : 26;
    G.pel('bilah', pita(Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [d0 + 8 + (L - 8) * u, z + y(u)]; }), u => Math.max(1.6, w - 4 * u - Math.max(0, u - .84) * 125)), 6, BAJA, { b: 2.4, x });
    G.pel('gagang', [[d0 - 122, z - 14, 6], [d0 - 96, z - 11, 20], [d0, z - 13, 3], [d0, z + 12, 3], [d0 - 122, z + 12, 5]], 20, gagang, { b: 5, n: 2, x }); G.kot('silang', 14, [d0 - 2, d0 + 9], [z - 22, z + 32], BAJA, { b: 2, x });
    if (jenis === 'pedang') G.strip('jaga', [[d0 + 2, z - 18], [d0 - 30, z - 44, 14], [d0 - 96, z - 40, 14], [d0 - 118, z - 12]], 4, 11, gagang, { x });
  }); G.gerak('bayonet', 'pz', 0, .3);
};

/* =====================================================================================================
   2. SENAPAN LANTAK
   ===================================================================================================== */
/* Arquebus/musket sumbu: laras sangat berat bersegi, popor ekor ikan melebar, sumbu tali melingkar di ayam bentuk S, tongkat garpu penyangga di bawah laras (r_garpu). P 1550 */
buat('senapan-sumbu-bertongkat', { nama: 'Senapan sumbu bertongkat garpu', kelompok: TAJAM, acuan: 'arquebus/musket sumbu ±1600 dengan tongkat garpu', tahun: 1600, p: 1.55 }, G => {
  popor(G, 'popor', [[-390, 34, 10], [-396, -20, 60], [-380, -118, 14], [-340, -122, 20], [-250, -72, 80], [-120, -30, 60], [-10, -14, 40], [120, -6, 40], [1010, 20, 8], [1010, 40, 5], [20, 42], [-40, 40, 20], [-110, 22, 50], [-240, 26, 80]], 46, KAYUTUA, { b: 13, pelat: null });
  G.lar('laras', [[-40, 21], [180, 20], [600, 17], [1150, 15.5], [1156, 18], [1170, 18]], 52, BESITUA, { bor: 10, dalam: 30, seg: 8 }); [240, 560, 900].forEach((d, i) => G.kot('pasak' + i, 48, [d, d + 7], [22, 28], BESITUA, { b: 1 })); G.lar('pelantak', [[200, 5], [1090, 5], [1096, 8], [1120, 8]], 18, KAYUTUA, { seg: 10 });
  G.pel('pelat_kunci', [[-60, 14, 8], [86, 18, 8], [98, 30, 5], [86, 38, 6], [-60, 40, 8]], 5, BESITUA, { x: 24, b: 1.5 }); G.kot('cawan', 20, [22, 52], [38, 50], BESITUA, { x: 30, b: 3 }); G.kot('cawan_tutup', 20, [20, 54], [50, 53], BESITUA, { x: 30, b: 1 });
  G.pel('r_ayam_badan', pita(licin([[80, 24], [92, 44], [78, 62], [74, 82], [56, 88], [46, 74]], 4), u => 9 - 3 * u), 6, BESITUA, { x: 30, b: 1.5 }); G.gerak('ayam', 'x', 0, -.6, [30, 80, 24]); G.pip('r_ayam_sumbu', lentur([[30, 38, 62], [34, 56, 92], [44, 84, 70], [46, 50, 26], [44, 0, 4], [38, -60, -16], [34, -96, -46]], 3), 3.4, TALI); G.bola('r_ayam_bara', 4.4, 5, 4.4, 30, 37, 60, CAT('#d2572a', .6), 8);
  G.pel('tuas_pelatuk', pita(licin([[30, -8], [6, -30], [-50, -48], [-120, -58]], 4), () => 8), 9, BESITUA, { b: 2 }); G.kot('pisir', 16, [-20, -8], [68, 84], BESITUA, { b: 2 }); G.kot('pejera', 5, [1130, 1142], [66, 76], BESITUA, { b: 1 });
  G.bagian('garpu', () => { G.tegak('batang', 11, -1010, -20, 0, 640, KAYUTUA, 14); G.tegak('tapak', 13, -1070, -1000, 0, 640, BESITUA, 14); G.tegak('leher', 14, -50, -20, 0, 640, BESITUA, 14); G.pip('cabang', lentur([[36, 640, 46], [34, 640, 14], [0, 640, -18], [-34, 640, 14], [-36, 640, 46]], 5), 5.5, BESITUA); }); G.gerak('garpu', 'py', 0, -.25);
  G.moncong(1170, 52); G.kiri(0, 430, 0); G.pusat(-86, 0);
});
/* Charleville 1777: gelang besi putih tiga buah (gelang depan ganda), kayu gelap, laras terang, kunci batu; TANPA kuningan. P 1515 */
buat('senapan-batu-api-prancis-77', { nama: 'Senapan batu api Prancis 1777', kelompok: TAJAM, acuan: 'Charleville 1777', tahun: 1777, p: 1.515 }, G => {
  lantak(G, { b: -385, m: 1130, u: 1030, kunci: 'batu', besi: PUTIH, laras: PUTIH, kayu: KAYUTUA, gelang: [[330, 18], [660, 30], [960, 12], [1012, 14]], r0: 16, r1: 11, bor: 9 }); G.pel('corong', [[958, 24, 4], [1020, 24, 4], [1020, 32], [958, 32]], 26, PUTIH, { b: 8, n: 2 }); G.kot('kaki_bayonet', 6, [1098, 1108], [34, 40], BAJA);
});
/* Senapan panjang Kentucky: laras segi delapan sangat panjang, badan ramping kayu mapel, popor menukik dengan pelat kuningan berbentuk bulan sabit dan kotak tambalan kuningan di kanan. P 1550 */
buat('senapan-pemburu-panjang-amerika', { nama: 'Senapan pemburu panjang Amerika', kelompok: TAJAM, acuan: 'Kentucky/Pennsylvania rifle', tahun: 1775, p: 1.55 }, G => {
  lantak(G, { b: -380, m: 1170, u: 1130, w: 34, kunci: 'batu', kayu: MAPEL, laras: BESITUA, r0: 13.5, r1: 12.5, bor: 6, seg: 8, gelang: [], kait: 0, pejera: 1, poporPts: [[-376, -46, 6], [-352, -100, 40], [-372, -164, 6], [-330, -160, 20], [-190, -86, 80], [-60, -28, 40], [10, -14, 30], [120, -6, 40], [1130, 26, 6], [1130, 40, 5], [20, 42], [-34, 40, 18], [-90, 12, 40], [-210, -20, 60]] });
  G.K.isi = G.K.isi.filter(q => !/^kait_tali/.test(q.nama || '')); G.pel('pelat_popor', [[-384, -42, 4], [-368, -44, 4], [-346, -100, 40], [-364, -166, 4], [-380, -168, 4], [-360, -100, 40]], 35, KUNINGAN, { b: 3 }); G.pel('kotak_tambalan', [[-330, -76, 8], [-310, -122, 6], [-214, -76, 10], [-190, -50, 6], [-226, -44, 8]], 4, KUNINGAN, { x: 15.6, b: 1.2 }); G.kot('kotak_engsel', 5, [-262, -256], [-96, -56], GELAP, { x: 16.4, b: .6 }); G.ul('tatah', 'cyl(.007,.0352,segs=12,axis=x)', [[0, -150, -26], [0, -124, -14]], KUNINGAN);
  [260, 560, 860].forEach((d, i) => G.sil('pipa' + i, 6.5, d, d + 34, 24, KUNINGAN)); G.pel('tutup_ujung', [[1112, 24, 5], [1134, 25, 5], [1134, 54, 5], [1112, 54, 5]], 35, KUNINGAN, { b: 10, n: 2 });
});
/* Senapan Baker: pendek tebal, kotak tambalan kuningan, pelindung pelatuk melingkar untuk jari, bayonet pedang bergagang kuningan terpasang di sisi kanan moncong. P 1160 (dengan bayonet 1770) */
buat('senapan-alur-inggris-00', { nama: 'Senapan alur Inggris 1800', kelompok: TAJAM, acuan: 'Baker rifle + bayonet pedang', tahun: 1800, p: 1.77 }, G => {
  lantak(G, { b: -375, m: 785, u: 740, kunci: 'batu', laras: BESITUA, r0: 17, r1: 14, bor: 8, gelang: [], kait: 520, jaga: [[-80, -52], [-54, -66, 14], [-24, -40, 14], [-10, -48, 12], [16, -58, 14], [44, -52, 16], [58, -20, 10], [100, -14]] }); G.pel('kotak_tambalan', [[-320, -46, 14], [-320, -78, 14], [-240, -58, 14], [-240, -28, 14]], 4, KUNINGAN, { x: 19.5, b: 1.2 }); [260, 480].forEach((d, i) => G.sil('pipa' + i, 7, d, d + 40, 23, KUNINGAN)); G.pel('tutup_ujung', [[718, 20, 6], [744, 21, 5], [744, 58, 6], [718, 58, 6]], 41, KUNINGAN, { b: 12, n: 3 }); G.kot('dudukan_bayonet', 22, [700, 770], [38, 52], BESITUA, { x: 20, b: 3 }); G.kot('pisir', 16, [170, 180], [60, 72], BESITUA, { b: 1.5 });
  bayonet(G, 796, 40, 595, 'pedang', { x: 36 });
});
/* Springfield 1861: seluruh logam baja putih mengilap, tiga gelang, pelantak berkepala tulip, tudung perkusi, bayonet jarum segitiga terpasang. P 1420 (dengan bayonet 1880) */
buat('senapan-lantak-amerika-61', { nama: 'Senapan lantak Amerika 1861', kelompok: TAJAM, acuan: 'Springfield 1861 + bayonet soket', tahun: 1861, p: 1.88 }, G => {
  lantak(G, { b: -375, m: 1045, u: 960, kunci: 'tudung', besi: PUTIH, laras: PUTIH, gelang: [[310, 14], [590, 14], [880, 14]], r0: 15.5, r1: 10 }); G.pel('tutup_ujung', [[944, 22, 6], [964, 24, 5], [964, 54, 6], [944, 54, 6]], 40, PUTIH, { b: 12, n: 3 }); G.pel('pisir_daun', [[126, 60], [156, 60], [156, 66], [140, 78, 2], [134, 78, 2]], 14, BAJA, { b: 1.5 }); bayonet(G, 1046, 34, 460, 'jarum');
});
/* Senapan Snider: senapan lantak yang diubah jadi isi belakang: blok samping berengsel di kanan laras (r_blok) dengan pin, dua gelang, pemukul besar. P 1250 */
buat('senapan-blok-samping-66', { nama: 'Senapan blok samping 1866', kelompok: KLASIK, acuan: 'Snider (juga dipakai KNIL)', tahun: 1866, p: 1.25 }, G => {
  lantak(G, { b: -370, m: 880, u: 790, kunci: 'tudung', besi: BIRU, laras: BIRU, gelang: [[330, 16], [700, 16]], r0: 15, r1: 10, kiri: 260 }); G.K.isi = G.K.isi.filter(q => !/^puting/.test(q.nama || '')); G.pel('rumah', [[-44, 36, 4], [112, 36, 4], [112, 62, 8], [-44, 62, 8]], 34, BIRU, { b: 10, n: 2 }); G.kot('jendela', 24, [18, 98], [54, 66], HITAM, { b: 2 });
  G.lar('r_blok_badan', [[-14, 12], [-10, 14], [48, 14], [52, 12]], 54, BAJA); G.sil('r_blok_pin', 6, -8, 60, 58, BAJA, { x: 17 }); G.pel('r_blok_ibu_jari', [[4, 62, 3], [20, 62, 3], [18, 80, 5], [6, 80, 5]], 5, BAJA, { x: -10, b: 1.5 }); G.gerak('blok', 'z', 0, -1.9, [17, 0, 58]); G.pisir(170, 60, BIRU, 'daun'); G.pel('tutup_ujung', [[772, 22, 6], [794, 24, 5], [794, 54, 6], [772, 54, 6]], 40, KUNINGAN, { b: 12, n: 3 });
});

/* =====================================================================================================
   3. ISI BELAKANG ABAD KE-19
   ===================================================================================================== */
/* Chassepot: kokang jarum dengan kenop besar bulat di belakang baut, tuas pendek mendatar, SATU gelang, bayonet yatagan bergagang kuningan terpasang. P 1310 (dengan bayonet 1880) */
buat('senapan-jarum-prancis-66', { nama: 'Senapan jarum Prancis 1866', kelompok: KLASIK, acuan: 'Chassepot + bayonet yatagan', tahun: 1866, p: 1.88 }, G => {
  bedil(G, { b: -330, m: 980, u: 880, gaya: 'lurus', kayu: WALNUT, logam: PUTIH, bawah: 2, penerima: false, larasSt: [[170, 17], [230, 15], [980, 10.5]], gelang: [[470, 15, 10, 62], [850, 26, 16, 60]], pejera: [12, 'tiang', 60] }); G.lar('penerima', [[-40, 15], [-34, 18.5], [170, 18.5], [178, 16]], 46, PUTIH, { seg: 20 }); G.kot('jendela', 28, [40, 126], [54, 66], HITAM, { b: 3 });
  G.sil('r_kokang_baut', 11.5, -56, 110, 48, BAJA); G.lar('r_kokang_ekor', [[-108, 9], [-104, 12.5], [-88, 12.5], [-84, 8], [-56, 8]], 48, BAJA, { seg: 16 }); G.kot('r_kokang_sirip', 6, [-84, 4], [56, 66], BAJA, { b: 1.5 }); G.pip('r_kokang_tuas', [[10, 30, 50], [36, 30, 54]], 6, BAJA); G.bola('r_kokang_bola', 12, 12, 12, 46, 30, 55, BAJA, 14); G.gerak('kokang', 'pz', 0, -.09);
  G.pisir(230, 62, PUTIH, 'daun'); G.lar('pelantak', [[850, 4], [950, 4], [956, 6], [970, 6]], 26, BAJA); G.kot('dudukan_bayonet', 10, [900, 952], [44, 52], PUTIH, { x: 13, b: 2 }); bayonet(G, 985, 40, 570, 'yatagan', { x: 26 });
});
/* Karabin Spencer: pendek, tuas gelang di bawah (r_tuas), pemukul samping besar, pelat popor berlubang tabung, cincin pelana di kiri, kayu depan pendek satu gelang. P 990 */
buat('karabin-tabung-popor-63', { nama: 'Karabin tabung popor 1863', kelompok: KLASIK, acuan: 'Spencer carbine', tahun: 1863, p: .99 }, G => {
  popor(G, 'popor', [[-360, 6, 8], [-350, -116, 10], [-280, -100, 60], [-150, -52, 60], [-76, -30, 20], [-60, -26, 4], [-60, 40, 4], [-120, 24, 40], [-230, 12, 60]], 40, WALNUT, { b: 13, pelat: PUTIH }); G.poros('tabung_ujung', 11, 6, 0, -366, -46, BAJA, 18); G.K.isi.at(-1).bentuk = `cyl(.0105,.012,segs=18,axis=y) | move${P3(0, -366, -46)}`;
  G.pel('rangka', [[-64, -26, 8], [40, -40, 14], [96, -34, 10], [116, -6, 6], [116, 62, 5], [30, 64, 6], [-40, 52, 10], [-64, 42, 6]], 36, CAT('#7d7a78', .5, .35), { b: 6, n: 2 }); G.kot('jendela', 24, [36, 92], [54, 67], HITAM, { b: 2 }); G.pel('lengan', [[116, 0, 6], [330, 8, 6], [330, 46, 5], [116, 50, 5]], 40, WALNUT, { b: 13, n: 3 }); G.pel('gelang', [[312, 5], [328, 5], [328, 62], [312, 62]], 40, PUTIH, { b: 12, n: 3 }); G.lar('laras', [[110, 14.5], [200, 13], [628, 10.5]], 48, BIRU, { bor: 7 });
  G.pel('pelat_kunci', [[-58, 6, 10], [40, 6, 10], [60, 22, 6], [40, 40, 10], [-50, 40, 10]], 5, BAJA, { x: 19, b: 1.5 }); G.pel('r_ayam_badan', [[-38, 16, 6], [-16, 16, 8], [-14, 48, 10], [10, 66, 4], [18, 70, 3], [14, 82, 4], [-10, 78, 8], [-36, 92, 4], [-46, 84, 4], [-32, 62, 10]], 9, BAJA, { x: 25, b: 1.5 }); G.gerak('ayam', 'x', 0, -.7, [25, -27, 24]);
  G.bagian('tuas', () => G.strip('jaga', [[84, -36], [72, -66, 14], [36, -74, 14], [10, -60, 14], [-10, -38, 12], [-40, -36, 14], [-76, -52, 20], [-104, -56]], 7, 14, BAJA)); G.gerak('tuas', 'x', 0, -1.1, [0, 82, -30]); G.pelatuk(34, -36, BAJA, { t: 24 }); G.pisir(150, 58, BIRU, 'daun'); G.pejera(612, 57, 12, BIRU, 'tiang');
  G.kot('batang_cincin', 5, [-54, 40], [18, 25], BAJA, { x: -23, b: 1.5 }); G.K.add('cincin', `torus(.017,.0024,segs=20) | rot(0,90,0) | move${P3(-26, -10, 4)}`, BAJA); G.moncong(628, 48); G.kiri(0, 230, -2); G.pusat(-96, -12);
});
/* Henry 1860: rangka kuningan mengilap, TANPA kayu depan, tabung panjang bercelah menyatu di bawah laras segi delapan, tuas gelang kecil. P 1135 */
buat('senapan-tuas-kuningan-60', { nama: 'Senapan tuas kuningan 1860', kelompok: KLASIK, acuan: 'Henry rifle', tahun: 1860, p: 1.135 }, G => {
  popor(G, 'popor', [[-346, 4, 14], [-352, -60, 60], [-332, -122, 10], [-250, -86, 50], [-100, -38, 40], [-60, -24, 5], [-60, 34, 5], [-130, 14, 40], [-240, 8, 60]], 38, WALNUT, { b: 12, pelat: null }); G.pel('popor_pelat', [[-350, 8, 8], [-326, 10, 4], [-344, -60, 60], [-326, -122], [-336, -128, 6], [-358, -60, 60]], 36, KUNINGAN, { b: 4 });
  G.pel('rangka', [[-70, -20, 6], [122, -20, 4], [128, 0], [128, 68, 4], [30, 80, 10], [-14, 78, 10], [-44, 58, 10], [-70, 36, 8]], 34, KUNINGAN, { b: 4 }); G.pel('pelat_samping', [[-20, -6, 10], [104, -8, 8], [104, 50, 8], [-10, 54, 14]], 36.6, KUNINGAN, { b: 1.2 }); G.kot('jendela', 16, [30, 96], [70, 81], HITAM, { b: 2 });
  G.lar('laras', [[124, 14], [782, 12.5]], 56, BIRU, { bor: 6, seg: 8 }); G.lar('tabung', [[124, 11.5], [782, 11.5]], 31, BIRU, { bor: 8 }); G.kot('celah_tabung', 4, [150, 690], [18, 24], HITAM, { b: .8 }); G.kot('geser_tabung', 8, [676, 690], [10, 24], KUNINGAN, { b: 2 }); G.sil('leher_moncong', 16, 700, 706, 44, BIRU, { seg: 20 }); [340, 520].forEach((d, i) => G.kot('sambung' + i, 9, [d, d + 90], [38, 48], BIRU, { b: 1 }));
  G.bagian('tuas', () => { G.strip('jaga', [[84, -18], [78, -48, 16], [40, -56, 14], [12, -42, 12], [6, -24, 8], [-14, -26, 12], [-40, -66, 24], [-104, -88, 22], [-124, -68, 16], [-84, -40, 30], [-40, -22, 20], [-16, -20]], 6.5, 12, BIRU); }); G.gerak('tuas', 'x', 0, -1.0, [0, 78, -14]); G.pelatuk(34, -14, BAJA, { t: 24 }); G.pel('r_ayam_badan', [[-60, 44, 4], [-42, 44, 4], [-40, 72, 5], [-62, 94, 6], [-78, 92, 4], [-60, 74, 8]], 9, BIRU, { b: 1.5 }); G.gerak('ayam', 'x', 0, -.6, [0, -50, 46]);
  G.pel('pisir_tangga', [[4, 78], [24, 80], [20, 100, 3], [8, 100, 3]], 14, BIRU, { b: 1.5 }); G.pejera(764, 67, 12, PUTIH, 'tiang'); G.moncong(782, 56); G.kiri(0, 220, 18); G.pusat(-96, -14);
});
/* Sharps kaliber besar: blok jatuh, laras segi delapan sangat tebal, pemukul samping besar, tuas gelang ramping (r_tuas), pisir tinggi di leher popor, kayu depan pendek. P 1220 */
buat('senapan-bison-blok-jatuh-74', { nama: 'Senapan bison blok jatuh 1874', kelompok: KLASIK, acuan: 'Sharps 1874', tahun: 1874, p: 1.22 }, G => {
  popor(G, 'popor', [[-370, -2, 8], [-362, -122, 12], [-290, -104, 60], [-160, -56, 60], [-80, -34, 20], [-54, -30, 4], [-54, 40, 4], [-110, 26, 40], [-230, 10, 60]], 42, WALNUT, { b: 13, pelat: BESITUA }); G.pel('rangka', [[-58, -30, 8], [70, -34, 8], [92, -20, 6], [92, 50, 4], [70, 66, 4], [20, 66, 4], [-30, 52, 14], [-58, 40, 6]], 38, CAT('#8d7a68', .45, .4), { b: 5, n: 2 }); G.kot('blok', 24, [36, 62], [40, 71], BAJA, { b: 2 });
  G.pel('lengan', [[90, 0, 6], [370, 8, 6], [392, 24, 14], [380, 44, 5], [90, 48, 5]], 42, WALNUT, { b: 13, n: 3 }); G.lar('laras', [[84, 18], [850, 15]], 52, BIRU, { bor: 7, seg: 8 }); G.pel('pelat_kunci', [[-54, 4, 10], [44, 2, 10], [66, 20, 6], [44, 38, 8], [-48, 40, 10]], 5, BAJA, { x: 20, b: 1.5 });
  G.pel('r_ayam_badan', [[-34, 12, 6], [-12, 12, 8], [-10, 48, 12], [18, 70, 4], [40, 72, 3], [38, 84, 4], [8, 86, 10], [-24, 98, 4], [-38, 92, 4], [-28, 66, 12]], 10, BAJA, { x: 26, b: 1.8 }); G.gerak('ayam', 'x', 0, -.75, [26, -22, 22]); G.bagian('tuas', () => G.strip('jaga', [[78, -28], [66, -62, 16], [34, -68, 14], [8, -52, 14], [-12, -34, 12], [-44, -36, 14], [-88, -58, 16], [-104, -52]], 6.5, 13, BAJA)); G.gerak('tuas', 'x', 0, -1.2, [0, 78, -24]); [22, 46].forEach((d, i) => G.pelatuk(d, -28, BAJA, { t: 22 + i * 2, w: 6 }));
  G.kot('r_pisir_alas', 14, [-92, -60], [38, 46], BIRU, { b: 2 }); G.kot('r_pisir_batang', 13, [-80, -75], [42, 128], BIRU, { b: 1, lubang: [[[-90, 60], [-60, 60], [-60, 120], [-90, 120]]].slice(1) }); G.sil('r_pisir_cakram', 11, -82, -73, 112, BIRU, { seg: 18 }); G.gerak('pisir', 'x', 0, 1.45, [0, -78, 44]); G.pejera(832, 66, 14, BIRU, 'tiang'); G.moncong(850, 52); G.kiri(0, 260, 0); G.pusat(-92, -12);
});
/* Remington Rolling Block: rangka baja mulus tanpa pelat kunci samping, dua pin besar, pemukul dan blok bertelinga di garis tengah (r_ayam, r_blok), tiga gelang, laras panjang. P 1280 */
buat('senapan-blok-putar-67', { nama: 'Senapan blok putar 1867', kelompok: KLASIK, acuan: 'Remington Rolling Block', tahun: 1867, p: 1.28 }, G => {
  popor(G, 'popor', [[-350, -4, 8], [-342, -118, 10], [-280, -102, 60], [-150, -56, 60], [-76, -34, 16], [-48, -30, 4], [-48, 34, 4], [-110, 20, 40], [-230, 6, 60]], 40, WALNUT, { b: 13 }); G.pel('rangka', [[-52, -30, 8], [88, -32, 6], [100, -10, 6], [100, 60, 5], [66, 64, 4], [58, 46, 8], [-6, 40, 14], [-52, 36, 6]], 35, CAT('#8a8d90', .4, .4), { b: 4, n: 2 }); [[-4, 14], [44, 14]].forEach(([d, z], i) => G.poros('pin' + i, 9, 38, 0, d, z, BIRU, 20)); G.kot('pelat_pin', 38.6, [6, 34], [8, 20], BAJA, { b: 2 });
  G.pel('r_ayam_badan', [[-18, 24, 6], [8, 24, 6], [16, 58, 5], [4, 70, 6], [-22, 88, 5], [-36, 86, 4], [-22, 66, 10]], 15, BIRU, { b: 3 }); G.gerak('ayam', 'x', 0, -1.1, [0, -4, 14]); G.pel('r_blok_badan', [[22, 26, 6], [62, 26, 4], [64, 66, 6], [40, 72, 8], [18, 60, 8]], 17, BAJA, { b: 3 }); [-1, 1].forEach(s => G.pel('r_blok_telinga', [[14, 60, 4], [32, 62, 4], [22, 86, 4], [6, 82, 4]], 5, BAJA, { x: s * 10, b: 1.5 })); G.gerak('blok', 'x', 0, -1.2, [0, 44, 14]);
  G.pel('lengan', [[98, -2, 8], [820, 20, 8], [820, 42, 5], [98, 46, 4]], 39, WALNUT, { b: 13, n: 3 }); G.lar('laras', [[92, 16], [230, 13.5], [930, 10]], 48, BIRU, { bor: 6.5 }); [[330, 3], [570, 8], [790, 14]].forEach(([d, z], i) => G.pel(`gelang${i}`, [[d - 8, z], [d + 8, z], [d + 8, 63 - i], [d - 8, 63 - i]], 40, PUTIH, { b: 12, n: 3 })); G.lar('pelantak', [[790, 4], [902, 4], [906, 6], [920, 6]], 28, BAJA);
  G.pelatuk(26, -26, BAJA, { t: 24, jaga: [[-8, -30], [0, -56, 12], [22, -62, 10], [52, -56, 14], [66, -30]], bahanJaga: PUTIH }); G.pisir(180, 60, BIRU, 'daun'); G.pejera(908, 57, 13, BIRU, 'tiang'); G.pip('kait_tali', [[-9, 560, 4], [-10, 560, -16], [10, 560, -16], [9, 560, 4]], 2.4, BIRU); G.moncong(930, 48); G.kiri(0, 280, -2); G.pusat(-82, -12);
});
/* Karabin 1888: kayu penuh sampai moncong, laras berselubung pipa tebal, tuas kokang pipih melengkung rapat ke badan, magasin menonjol, dua telinga pelindung pejera. P 950 */
buat('karabin-selubung-88', { nama: 'Karabin berselubung 1888', kelompok: KLASIK, acuan: 'Karabiner 88 (Gewehr 88 versi pendek)', tahun: 1888, p: .95 }, G => {
  bedil(G, { b: -306, m: 644, u: 610, gaya: 'lurus', kayu: WALNUT, tuas: false, larasSt: [[190, 15.5], [640, 13], [644, 11]], gelang: [[360, 14, 10, 62]], pisir: [220, 'daun'], magasin: [[78, 6], [88, -58, 8], [140, -50, 8], [170, -2, 6], [172, 8]], wMag: 22, kiri: 210 });
  G.sil('r_kokang_baut', 10.5, -60, 124, 51, BAJA); G.lar('r_kokang_ekor', [[-78, 7], [-74, 9.5], [-58, 11]], 51, BIRU); G.pel('r_kokang_tuas', [[2, 54, 4], [18, 54, 4], [22, 26, 8], [18, 4, 7], [4, 4, 7], [4, 28, 8]], 6, BAJA, { x: 23, b: 2 }); G.kot('r_kokang_akar', 26, [2, 18], [46, 56], BAJA, { x: 11, b: 2 }); G.gerak('kokang', 'pz', 0, -.09);
  G.pel('tutup_ujung', [[584, 16, 6], [622, 20, 5], [622, 62, 6], [584, 62, 6]], 41, BIRU, { b: 12, n: 3 }); [-1, 1].forEach(s => G.pel('telinga' + (s > 0 ? 'r' : 'l'), [[588, 56], [618, 56], [612, 84, 6], [594, 84, 6]], 4, BIRU, { x: s * 11, b: 1 })); G.kot('pejera_jarum', 3.4, [600, 606], [58, 76], BIRU, { b: .8 }); G.poros('cakram', 12, 43.2, 0, -220, -34, BAJA, 18);
});
/* Krag-Jørgensen: pintu isi berengsel di KANAN bawah penerima (r_pintu) sehingga perut badan menggembung ke kanan, tuas kokang turun, dua gelang, tanpa magasin di bawah. P 1245 */
buat('senapan-kokang-pintu-samping-92', { nama: 'Senapan kokang pintu samping 1892', kelompok: KLASIK, acuan: 'Krag–Jørgensen (model Amerika)', tahun: 1892, p: 1.245 }, G => {
  bedil(G, { b: -320, m: 925, u: 700, gaya: 'lurus', kayu: WALNUT, tuas: 'turun', atasKayu: [260, 560], gelang: [[430, 14, 10, 62], [672, 36, 14, 60]], pisir: [214, 'daun'], pejera: [16, 'tiang', 16] });
  G.pel('pintu_rumah', [[34, 2, 8], [150, 2, 8], [150, 40, 6], [34, 40, 6]], 26, BIRU, { x: 20, b: 8, n: 2 }); G.pel('r_pintu_daun', [[42, 6, 6], [142, 6, 6], [142, 36, 6], [42, 36, 6]], 7, BAJA, { x: 34, b: 2.5 }); G.pel('r_pintu_ibu_jari', [[60, 28, 4], [82, 28, 4], [82, 42, 4], [60, 42, 4]], 6, BAJA, { x: 38, b: 2 }); G.poros('pintu_engsel', 5, 10, 32, 146, 6, BAJA, 10); G.gerak('pintu', 'y', 0, -1.4, [34, 144, 20]); G.lar('pelantak', [[700, 3.6], [800, 3.6]], 26, BAJA); G.kot('kaki_bayonet', 9, [728, 768], [18, 28], BIRU, { b: 2 });
});

/* =====================================================================================================
   4. REVOLVER
   ===================================================================================================== */
/* Colt 1851 Navy: rangka TERBUKA tanpa jembatan di atas silinder, laras segi delapan, tuas pemadat menempel di bawah laras (r_tuas), pelindung pelatuk dan punggung gagang kuningan. P 330 */
buat('revolver-laut-51', { nama: 'Revolver laut 1851', kelompok: PISTOL, acuan: 'Colt 1851 Navy', tahun: 1851, p: .33 }, G => {
  const B = CAT('#7d7a78', .5, .35); G.pel('rangka', [[-14, 10, 8], [30, 6, 6], [92, 8, 4], [96, 18], [96, 26], [30, 24], [30, 62, 4], [4, 64, 8], [-20, 44, 10], [-24, 24, 8]], 25, B, { b: 4, n: 2 }); G.sil('poros_silinder', 5, 30, 110, 40, BAJA);
  G.pel('gagang', [[-12, 22, 6], [-16, 0, 26], [-36, -40, 26], [-62, -72, 6], [-52, -86, 6], [-22, -84, 8], [-6, -54, 26], [8, -10, 24], [14, 10, 6]], 35, WALNUT, { b: 8, n: 3 }); G.pel('gagang_punggung', [[-10, 26, 6], [-20, 0, 26], [-40, -40, 26], [-67, -74, 6], [-54, -90, 6], [-20, -88, 8], [-14, -78], [-46, -72], [-26, -36, 24], [-8, 2, 24], [2, 20]], 15, KUNINGAN, { b: 2.5 });
  const r = 20.5, z = 40, d0 = 33, d1 = 86; G.lar('r_silinder_badan', [[d0, r * .94], [d0 + 2, r], [d1 - 1, r], [d1, r * .95]], z, BAJA, { seg: 24 }); G.ul('r_silinder_takik', kecil(9, 13, 5), Array.from({ length: 6 }, () => [0, d0 + 6, z]), HITAM, Array.from({ length: 6 }, (_, i) => [0, i * 60, 0])); G.K.isi.at(-1).bentuk = `${kecil(8, 12, 4)} | move(0,0,.0195)`; G.gerak('silinder', 'z', 0, 6.2832, [0, 60, z]);
  G.pel('blok_laras', [[90, 14, 4], [128, 14, 8], [140, 34, 10], [140, 66, 3], [90, 66, 3]], 25, BIRU, { b: 5, n: 2 }); G.lar('laras', [[92, 13], [272, 11.6]], 55, BIRU, { bor: 5.4, seg: 8 }); G.bagian('tuas', () => { G.pel('batang', [[104, 22, 3], [236, 34, 3], [244, 38, 3], [236, 43, 3], [104, 36, 4]], 9, BIRU, { b: 2 }); G.poros('engsel', 5, 27, 0, 112, 28, BAJA, 12); }); G.gerak('tuas', 'x', 0, 1.3, [0, 112, 28]); G.kot('kait_tuas', 7, [236, 250], [36, 46], BIRU, { b: 1.5 }); G.bola('pejera', 2.2, 2.6, 4, 0, 262, 68, KUNINGAN, 10);
  palu(G, -8, 40, [[-14, 36], [6, 38], [14, 62, 3], [-6, 82, 6], [-32, 92, 5], [-34, 85, 4], [-14, 68, 8]], B); G.pelatuk(44, 12, BAJA, { t: 22, w: 8, jaga: [[20, 8], [22, -14, 12], [40, -22, 14], [62, -14, 14], [68, 10]], bahanJaga: KUNINGAN, lebar: 12 }); G.moncong(272, 55); G.kiri(-22, 0, -30); G.pusat(-20, -26);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-22.mjs', ASET);
