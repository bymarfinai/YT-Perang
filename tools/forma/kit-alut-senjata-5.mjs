// Kit alutsista: senjata infanteri China, bagian 5 = senjata kuno + senapan (rombongan China, ALUTSISTA.md §5).
// Bagian 6 (kit-alut-senjata-6.mjs) = senapan mesin, pistol, pistol mitraliur. Bagian 7 (kit-alut-senjata-7.mjs) = pelontar granat, peluncur roket, rudal panggul/kaki tiga.
// Properti visual untuk animasi: hanya bentuk luar dan bagian yang bergerak. Tanpa merek, tulisan, atau lambang.
// Alat bentuk, aturan titik pegang (gagang di x = y = 0, menapak di z = 0, DATA.geser/tangan/moncong), dan arti part ada di kepala kit-alut-senjata.mjs.
// Pakai: node tools/forma/kit-alut-senjata-5.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KARET, TALI, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, lentur, popor, gagangPistol, gerigi, kecil, BIRU, GELAP, BAJA, POLIMER, KUNINGAN, WALNUT, BIRCH, MERAHKAYU, KAYUTUA, LENSA } from './kit-alut-senjata.mjs';
import { ak } from './kit-alut-senjata-2.mjs';
import { bedil, ar, bautModern, tegak, bilah, lilit, m, P3 } from './kit-alut-senjata-alat.mjs';
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);
const KLASIK = 'Senapan kokang & semiotomatis', SERBU = 'Senapan serbu', BULPAP = 'Senapan serbu magasin belakang', RUNDUK = 'Senapan runduk', TAJAM = 'Senjata tajam & kuno';
const MERAHKAIN = CAT('#a8322a', .9), PERUNGGU = CAT('#8a7440', .4, .5), BAMBU = M('oak', hex('#b99a55'), .6);
const tajam = (nama, acuan, tahun, t, lain = {}) => ({ nama, kelompok: TAJAM, acuan, tahun, t, ...lain });
/** rumbai benang tergantung dari (0, d, z): n helai panjang p, mekar r */
const rumbai = (G, nama, d, z, p, r, n, bahan = MERAHKAIN) => { G.ul(nama, `cone(.0030,.0046,${m(p)},segs=6) | rot(180,0,0) | move(0,0,${m(-p / 2)}) | rot(-9,0,0) | move(0,${m(-r)},0)`, Array.from({ length: n }, () => [0, d, z]), bahan, Array.from({ length: n }, (_, i) => [0, 0, (360 * i) / n])); G.lihat(z - p); };

/* =====================================================================================================
   1. SENJATA KUNO. Gagang searah z, tengah genggaman di (0, 0, 0), bilah ke atas
   ===================================================================================================== */
/* Jian: bilah lurus bermata dua berpunggung tengah, pelindung "awan" kuningan melengkung ke bilah, kepala gagang berumbai merah. P 960 */
buat('pedang-lurus-jian', tajam('Pedang lurus bermata dua', 'jian Dinasti Ming (0,94 m + rumbai)', 1400, 1.09), G => {
  const wj = (z, w, t) => `(${m(z)},[(${m(-t)},0),(0,${m(-w)}),(${m(t)},0),(0,${m(w)})])`;
  G.K.add('bilah', `loft([${[[66, 17, 4.2], [420, 15, 3.6], [700, 13, 3], [790, 9, 2.2], [838, .8, .4]].map(q => wj(...q)).join(',')}])`, BAJA); G.lihat(66);
  G.pel('pelindung', [[-30, 46, 6], [0, 40, 20], [30, 46, 6], [44, 62, 6], [38, 78, 5], [24, 66, 8], [0, 72, 10], [-24, 66, 8], [-38, 78, 5], [-44, 62, 6]], 26, KUNINGAN, { b: 6, n: 2 });
  tegak(G, 'gagang', [[12, -62], [15, -40], [16.5, 0], [15, 34], [12.5, 46]], MERAHKAYU, { seg: 18 }); [-46, 34].forEach((z, i) => tegak(G, `simpai${i}`, [[15.5, z], [17, z + 2], [17, z + 8], [15.5, z + 10]], KUNINGAN)); lilit(G, -30, 26, 8, 16.6, 16.6, KAYUTUA, 1.4);
  G.pel('kepala', [[-20, -62, 6], [20, -62, 6], [24, -80, 8], [10, -98, 8], [-10, -98, 8], [-24, -80, 8]], 26, KUNINGAN, { b: 7, n: 2 });
  G.pip('tali_rumbai', lentur([[0, 0, -96], [6, -6, -116], [4, 4, -136]]), 2.6, MERAHKAIN); G.bola('simpul', 10, 10, 9, 4, 4, -142, KUNINGAN); G.ul('rumbai', 'cone(.0028,.0042,.10,segs=6) | rot(180,0,0) | move(0,-.005,-.05)', Array.from({ length: 9 }, () => [4, 4, -148]), MERAHKAIN, Array.from({ length: 9 }, (_, i) => [0, 0, i * 40])); G.lihat(-250);
});
/* Dadao: bilah lebar melebar ke ujung lalu terpotong miring, gagang panjang dua tangan berlilit kain, gelang besar di pangkal, pita merah. P 900 */
buat('golok-besar-dadao', tajam('Golok besar', 'dadao pasukan Republik (0,92 m + pita)', 1933, .97), G => {
  bilah(G, [[18, 126], [26, 300, 300], [44, 520, 200], [54, 660, 40], [30, 722, 50], [-34, 776, 5], [-30, 660, 200], [-24, 460, 400], [-18, 126]], 7.5);
  G.pel('alur', [[-12, 150, 3], [-16, 460, 400], [-20, 640, 3], [-13, 640, 3], [-9, 460, 400], [-5, 150, 3]], 8.4, GELAP, { b: .6 });
  G.pel('pelindung', [[-34, 104, 6], [40, 104, 8], [54, 120, 6], [44, 128, 5], [-30, 126, 6], [-46, 112, 5]], 28, BIRU, { b: 5, n: 2 });
  G.pel('gagang', [[15, 106, 4], [14, -20, 200], [16, -96, 6], [-14, -96, 6], [-15, -20, 200], [-15, 106, 4]], 29, CAT('#6d4a2f', .9), { b: 11, n: 3 }); lilit(G, -84, 94, 15, 16.4, 16.4, TALI, 2.3);
  G.K.add('gelang', `torus(.021,.0058,segs=22) | rot(0,90,0) | move${P3(0, 0, -120)}`, BIRU); G.lihat(-147);
  // pita merah terikat di gelang
  G.pel('pita', [[14, -128, 6], [40, -120, 14], [74, -136, 20], [118, -122, 12], [126, -140, 5], [76, -156, 20], [36, -140, 16], [10, -140, 6]], 4, MERAHKAIN, { b: 1.2 }); G.pel('pita2', [[10, -132, 6], [30, -148, 14], [52, -176, 16], [84, -186, 6], [80, -202, 5], [42, -194, 16], [16, -160, 14], [4, -142, 6]], 4, MERAHKAIN, { b: 1.2, x: 4 }); G.kiri(0, 0, 60);
});
/* Guandao: tongkat panjang dengan bilah bulan sabit raksasa berpunggung kait, mulut naga disederhanakan jadi selongsong kuningan, rumbai merah, pemberat bawah. P 2200 */
buat('tombak-bulan-sabit-guandao', tajam('Tombak bilah bulan sabit', 'guandao', 1100, 2.2), G => {
  tegak(G, 'batang', [[15, -900], [16.5, -890], [16.5, 660], [15, 700]], M('oak', hex('#7c2f22'), .55), { seg: 18 }); tegak(G, 'tapak', [[5, -1010], [14, -985], [21, -950], [21, -900], [17, -884]], BAJA, { seg: 18 });
  tegak(G, 'selongsong', [[18, 620], [23, 630], [21, 690], [28, 716], [24, 740], [14, 752]], KUNINGAN, { seg: 22 }); tegak(G, 'cakram', [[30, 700], [42, 706], [42, 714], [30, 720]], KUNINGAN, { seg: 26 });
  bilah(G, [[14, 742], [34, 800, 60], [92, 940, 160], [96, 1060, 120], [52, 1160, 100], [-34, 1206, 5], [-4, 1120, 120], [-2, 1040, 60], [-22, 1020, 10], [-52, 1040, 4], [-44, 1004, 10], [-60, 980, 4], [-26, 960, 16], [-14, 880, 60], [-14, 742]], 9);
  G.pel('hias', [[2, 790, 6], [24, 860, 60], [52, 960, 100], [54, 1040, 60], [40, 1080, 6], [40, 1030, 60], [36, 960, 80], [10, 870, 60]], 10, KUNINGAN, { b: .8 });
  rumbai(G, 'rumbai', 0, 700, 130, 22, 16); [-560, 300].forEach((z, i) => tegak(G, `simpai${i}`, [[17.5, z], [18.5, z + 3], [18.5, z + 20], [17.5, z + 23]], KUNINGAN)); G.pusat(0, -160); G.kiri(0, 0, 330);
});
/* Hongying qiang: tombak lurus ramping dengan mata daun kecil dan rumbai merah tebal; senjata rakyat dari zaman kuno sampai laskar 1930-an. P 2300 */
buat('tombak-rumbai-merah', tajam('Tombak rumbai merah', 'hongying qiang', 1930, 2.3), G => {
  tegak(G, 'batang', [[15, -1010], [17, -1000], [14, 900], [12, 960]], M('oak', hex('#b08a55'), .6), { seg: 16 }); tegak(G, 'tapak', [[14, -1016], [18.5, -1010], [18.5, -960], [17, -952]], BIRU, { seg: 16 }); tegak(G, 'selut', [[16, 930], [18, 938], [14, 1040], [9, 1070]], BAJA, { seg: 18 });
  G.K.add('mata', 'loft([(1.06,[(-.005,0),(0,-.009),(.005,0),(0,.009)]),(1.11,[(-.006,0),(0,-.026),(.006,0),(0,.026)]),(1.19,[(-.0045,0),(0,-.015),(.0045,0),(0,.015)]),(1.284,[(-.0004,0),(0,-.001),(.0004,0),(0,.001)])])', BAJA); tegak(G, 'ikat', [[16, 936], [21, 942], [21, 964], [15, 970]], MERAHKAIN, { seg: 18 }); rumbai(G, 'rumbai', 0, 950, 170, 17, 16); rumbai(G, 'rumbai2', 0, 944, 130, 16, 12); G.kiri(0, 0, -430);
});
/* Ji: gabungan mata tombak lurus dan bilah sabit bulan di satu sisi yang ditahan dua palang, batang merah tua, rumbai. P 2250 */
buat('tombak-sabit-ji', tajam('Tombak bersabit samping', 'ji', 200, 2.25), G => {
  tegak(G, 'batang', [[15, -960], [16.5, -950], [16, 860], [14, 890]], M('oak', hex('#6c2a20'), .55), { seg: 18 }); tegak(G, 'tapak', [[5, -1020], [14, -1000], [20, -950], [17, -930]], BAJA, { seg: 16 }); tegak(G, 'selongsong', [[18, 780], [22, 790], [20, 900], [13, 930]], PERUNGGU, { seg: 20 });
  G.K.add('mata', 'loft([(.92,[(-.006,0),(0,-.012),(.006,0),(0,.012)]),(.99,[(-.007,0),(0,-.032),(.007,0),(0,.032)]),(1.10,[(-.005,0),(0,-.018),(.005,0),(0,.018)]),(1.23,[(-.0004,0),(0,-.001),(.0004,0),(0,.001)])])', BAJA);
  G.pel('sabit', [[98, 720, 4], [150, 790, 60], [166, 870, 60], [150, 950, 60], [98, 1020, 4], [118, 950, 50], [124, 870, 60], [118, 790, 50]], 8, BAJA, { b: 3 }); [[820, 836], [904, 920]].forEach(([a, b], i) => G.pel(`palang${i}`, [[4, a, 2], [128, a, 2], [128, b, 2], [4, b, 2]], 9, PERUNGGU, { b: 2 })); rumbai(G, 'rumbai', 0, 780, 130, 20, 14); G.kiri(0, 0, -430);
});
/* Chu-ko-nu (busur silang berulang): kotak magasin kayu tinggi di atas, tuas besar di belakang yang diayun naik-turun (r_tuas), busur bambu, tanpa popor bahu. P 800 L 800 */
buat('busur-silang-berulang', { nama: 'Busur silang berulang', kelompok: TAJAM, acuan: 'chu-ko-nu', tahun: 1200, p: .84, l: .84 }, G => {
  const W = WALNUT, W2 = M('oak', hex('#96683f'), .6); popor(G, 'alas', [[-240, -6, 8], [-240, -44, 10], [-140, -40, 20], [380, -26, 10], [430, -20, 8], [430, 8, 6], [-200, 10, 10]], 46, W, { b: 9, pelat: null });
  G.pel('gagang_ekor', [[-330, -14, 10], [-326, -52, 12], [-230, -44, 20], [-230, 4, 8], [-300, 0, 20]], 40, W, { b: 11, n: 2 });
  G.bagian('tuas', () => { [-1, 1].forEach(s => G.pel('pipi', [[-40, -30, 10], [-4, -34, 10], [20, 40, 20], [-10, 132, 12], [-250, 214, 12], [-262, 190, 10], [-54, 100, 40], [-24, 40, 20]], 9, W2, { x: s * 32, b: 2.5 })); G.poros('gagang', 13, 96, 0, -252, 200, W2, 14); G.poros('poros', 8, 84, 0, -18, -14, BAJA, 12); }); G.gerak('tuas', 'x', 0, .95, [0, -18, -14]);
  G.kot('kotak', 50, [-20, 250], [16, 62], W2, { b: 4 }); G.pel('kotak_atas', [[16, 60], [236, 60], [228, 180, 8], [24, 180, 8]], 40, W, { b: 5 }); G.pel('kotak_tutup', [[12, 178], [240, 178], [234, 190, 6], [18, 190, 6]], 48, W2, { b: 4 }); [36, 206].forEach((d, i) => G.kot(`kotak_simpai${i}`, 43, [d, d + 14], [66, 178], KUNINGAN, { b: 3 }));
  const lk = [[-420, 268, 16], [-330, 336, 14], [-180, 386, 12], [0, 402, 12], [180, 386, 12], [330, 336, 14], [420, 268, 16]]; G.pip('busur', lentur(lk, 2), 9, BAMBU, 8); G.pip('busur_tebal', lentur(lk.slice(1, 6), 2), 13, BAMBU, 8); G.kot('ikat', 62, [380, 424], [-28, 36], TALI, { b: 7 });
  G.pip('r_tali_kawat', [[-418, 266, 18], [0, 210, 14], [418, 266, 18]], 3.4, CAT('#d9cba2', .9)); G.gerak('tali', 'pz', 0, -.2);
  G.bagian('panah', () => { G.lar('batang', [[226, 5], [470, 5]], 26, BAMBU); G.lar('mata', [[466, 6], [476, 9], [510, 1]], 26, BAJA, { seg: 4 }); }); G.gerak('panah', 'pz', 0, 1.2); G.pusat(-276, -26); G.moncong(430, 26); G.tan.kiri = [0, -252, 200];
});
/* Tombak api (huo qiang): tombak dengan tabung bambu berlilit tali terikat di bawah mata tombak, sumbu menjuntai, rumbai. P 2100 */
buat('tombak-api', tajam('Tombak api', 'huo qiang Dinasti Song', 1132, 2.1), G => {
  tegak(G, 'batang', [[13, -960], [15, -950], [15, 900], [13, 930]], KAYUTUA, { seg: 16 }); tegak(G, 'tapak', [[4, -1005], [13, -980], [16, -930]], BAJA); tegak(G, 'selut', [[16, 880], [19, 890], [17, 930], [13, 950]], BIRU, { seg: 18 });
  G.K.add('mata', 'loft([(.945,[(-.004,0),(0,-.010),(.004,0),(0,.010)]),(.985,[(-.006,0),(0,-.028),(.006,0),(0,.028)]),(1.05,[(-.004,0),(0,-.017),(.004,0),(0,.017)]),(1.095,[(-.0004,0),(0,-.001),(.0004,0),(0,.001)])])', BAJA);
  // tabung bambu beruas di depan batang, mulut menghadap ke atas
  const d = 48, st = [[26, 440], [31, 446], [31, 540], [34, 548], [31, 556], [31, 660], [34, 668], [31, 676], [31, 790], [33, 800], [33, 816], [22, 816], [22, 770]]; tegak(G, 'tabung', st, BAMBU, { d, seg: 22 }); tegak(G, 'tabung_gelap', [[22.5, 760], [22.5, 775]], HITAM, { d, seg: 18 });
  [470, 600, 730].forEach((z, i) => [0, 1, 2].forEach(k => G.K.add(`ikat${i}${k}`, `torus(1,.09,segs=20) | scale(.035,.050,.036) | move${P3(0, 32, z + k * 8)}`, TALI)));
  G.pip('sumbu', lentur([[0, d + 28, 470], [6, d + 52, 460], [10, d + 60, 420], [2, d + 48, 380]]), 3.2, CAT('#cbbd95', .95)); G.bola('bara', 5, 5, 6, 2, d + 48, 376, M('skyglass', hex('#ff7a2a'), .4)); rumbai(G, 'rumbai', 0, 890, 66, 17, 12); G.kiri(0, 0, -460);
});
/* Meriam tangan: tabung perunggu pendek bergelang dengan perut menggembung (ruang bakar) dan lubang sumbu, tertancap di tongkat kayu. P 1150 */
buat('meriam-tangan-perunggu', { nama: 'Meriam tangan perunggu', kelompok: TAJAM, acuan: 'meriam tangan Heilongjiang', tahun: 1288, p: 1.15 }, G => {
  const z = 40; G.lar('tongkat', [[-560, 15], [-550, 19], [180, 18], [214, 16]], z, KAYUTUA, { seg: 18 }); G.lar('tongkat_tapak', [[-566, 17], [-556, 21], [-520, 21]], z, BIRU, { seg: 18 });
  G.lar('tabung', [[176, 23], [182, 27], [196, 27], [202, 23], [262, 25], [290, 40], [318, 45], [346, 42], [372, 29], [384, 27], [388, 32], [400, 32], [404, 25], [548, 24], [552, 30], [580, 32], [586, 29]], z, PERUNGGU, { bor: 14, dalam: 70, seg: 28 }); G.lar('gelang', [[470, 28], [482, 28]], z, PERUNGGU, { seg: 24 });
  G.tegak('cawan', 9, z + 40, z + 49, 0, 318, PERUNGGU); G.pip('sumbu', lentur([[0, 318, z + 44], [3, 310, z + 66], [10, 288, z + 80], [8, 262, z + 72]]), 3, CAT('#cbbd95', .95)); G.bola('bara', 5, 5, 5, 8, 260, z + 71, M('skyglass', hex('#ff7a2a'), .4)); [90, 130].forEach((d, i) => [0, 1, 2].forEach(k => G.K.add(`ikat${i}${k}`, `torus(.019,.0024,segs=18) | rot(90,0,0) | move${P3(0, d + k * 6, z)}`, TALI))); G.pusat(-300, z); G.moncong(586, z); G.kiri(0, 0, z);
});

/* =====================================================================================================
   2. SENAPAN KOKANG & SEMIOTOMATIS
   ===================================================================================================== */
/* Hanyang 88: kotak magasin menonjol menyatu dengan pelindung pelatuk, leher popor lurus, laras panjang ramping, tuas lurus, pisir daun jauh di depan. P 1250 */
buat('senapan-kokang-tiongkok-95', { nama: 'Senapan kokang Tiongkok 1895', kelompok: KLASIK, acuan: 'Hanyang 88', tahun: 1895, p: 1.25 }, G => {
  bedil(G, { b: -306, m: 944, u: 850, gaya: 'lurus', kayu: MERAHKAYU, tuas: 'lurus', atasKayu: [246, 520], gelang: [[520, 16, 8, 62], [830, 34, 12, 60]], pisir: [224, 'daun'], pejera: [16, 'tiang', 14], magasin: [[78, 6], [88, -58, 8], [140, -50, 8], [170, -2, 6], [172, 8]], wMag: 22 });
  G.sil('pelantak', 4, 850, 932, 26, BAJA); G.poros('cakram', 13, 43.6, 0, -210, -34, BAJA); G.kot('dudukan_bayonet', 12, [852, 900], [16, 30], BIRU, { b: 2 });
});
/* Tipe 63: badan kayu panjang bergaya karabin + magasin melengkung 20, bayonet paku lipat di bawah laras, pipa gas di atas kayu. P 1029 */
buat('senapan-otomatis-tiongkok-63', { nama: 'Senapan otomatis Tiongkok 1963', kelompok: KLASIK, acuan: 'Tipe 63', tahun: 1963, p: 1.029 }, G => {
  bedil(G, { b: -296, m: 733, u: 520, kayu: BIRCH, penerima: false, larasSt: [[170, 13], [520, 9.5], [733, 8.2]], perutD: 250, pejera: [22, 'gelang', 30] });
  G.pel('penerima', [[-62, 38, 5], [182, 38], [182, 66, 4], [-20, 70, 8], [-62, 58, 10]], 33, BIRU, { b: 7, n: 2 }); G.kot('jendela', 24, [44, 106], [60, 69], HITAM, { b: 2 }); G.pel('kayu_atas', [[196, 44], [440, 44], [440, 70, 6], [196, 74, 6]], 36, BIRCH, { b: 12, n: 3 }); G.ul('kayu_lubang', 'cyl(.0045,.0375,segs=8,axis=x) | scale(1,2.8,1)', [0, 1, 2].map(i => [0, 280 + i * 46, 62]), HITAM); G.lar('pipa_gas', [[436, 9], [512, 9]], 66, BIRU); G.kot('blok_gas', 20, [498, 528], [36, 78], BIRU, { b: 3 }); G.pel('gelang', [[438, 14], [456, 15], [456, 72], [438, 72]], 40, BIRU, { b: 11, n: 2 });
  G.mag(118, 6, 56, 116, 26, BIRU, { tekuk: 26, miring: 5, melintang: 2 }); G.pisir(190, 72, BIRU, 'daun'); G.pip('r_kokang_tuas', [[14, 96, 60], [36, 94, 62]], 5, BAJA); G.gerak('kokang', 'pz', 0, -.07);
  G.bagian('bayonet', () => { G.lar('paku', [[430, 1.5], [450, 4.5], [640, 6.5], [682, 7]], 16, BAJA, { seg: 6 }); G.kot('kaki', 13, [676, 700], [10, 40], BIRU, { b: 2 }); }); G.gerak('bayonet', 'x', 0, 3.02, [0, 690, 30]);
});

/* =====================================================================================================
   3. SENAPAN SERBU
   ===================================================================================================== */
/** bayonet paku lipat di bawah laras senapan rotan (sumbu laras z = 58): engsel di d, panjang l */
const paku = (G, d, l, z = 40) => { G.bagian('bayonet', () => { G.lar('paku', [[d - l, 1.5], [d - l + 26, 4.4], [d - 40, 6.2], [d - 6, 6.6]], z - 10, BAJA, { seg: 6 }); G.kot('kaki', 12, [d - 14, d + 8], [z - 18, z + 8], BIRU, { b: 2 }); }); G.gerak('bayonet', 'x', 0, 3.05, [0, d, z]); };
/* Tipe 56: keluarga rotan dengan bayonet paku lipat permanen di bawah laras, pejera berkerudung gelang penuh, kayu oranye kemerahan. P 874 (bayonet terlipat) */
buat('senapan-serbu-tiongkok-56', { nama: 'Senapan serbu Tiongkok 1956', kelompok: SERBU, acuan: 'Tipe 56 (bayonet lipat)', tahun: 1956, p: .874 }, G => { ak(G, { b: -292, m: 582, logam: BIRU, kayu: M('oak', hex('#b0622c'), .5), pejeraJenis: 'gelang', mag: { melintang: 3 } }); paku(G, 548, 236); });
/* Tipe 81: magasin jauh di depan pelatuk, pejera mundur ke blok gas, ujung laras panjang telanjang bercincin (pelontar granat senapan), lengan kayu berlubang. P 955 */
buat('senapan-serbu-tiongkok-81', { nama: 'Senapan serbu Tiongkok 1981', kelompok: SERBU, acuan: 'Tipe 81', tahun: 1981, p: .955 }, G => {
  const W = M('oak', hex('#a9662f'), .5); ak(G, { b: -300, m: 655, logam: BIRU, kayu: W, lenganSendiri: 1, lengan: [192, 356], gas: 404, pej: 420, pejeraJenis: 'gelang', moncong: 'sangkar', mag: { d: 130, l: 180, tekuk: 36, miring: 6, melintang: 2 } });
  G.pel('lengan', [[192, 28, 8], [356, 38, 8], [356, 70, 6], [192, 72, 4]], 47, W, { b: 13, n: 3 }); G.pel('lengan_atas', [[204, 72], [350, 72], [350, 100, 7], [204, 100, 7]], 38, W, { b: 13, n: 3 }); G.ul('lengan_lubang', 'cyl(.0045,.0395,segs=8,axis=x) | scale(1,2.6,1)', [0, 1, 2].map(i => [0, 236 + i * 40, 88]), HITAM);
  G.ul('cincin_granat', 'cyl(.0115,.005,segs=18,axis=y)', [0, 1, 2, 3].map(i => [0, 520 + i * 20, 58]), BIRU); G.kot('dudukan_bayonet', 10, [440, 478], [34, 50], BIRU, { b: 2 });
});
/* QBZ-03: rumah penerima dua belah sewarna baja, lengan depan polimer gemuk bersirip, popor polimer lipat berlubang, pejera tinggi di blok gas, tuas kokang kanan. P 950 */
buat('senapan-serbu-tiongkok-03', { nama: 'Senapan serbu Tiongkok 2003', kelompok: SERBU, acuan: 'QBZ-03', tahun: 2003, p: .95 }, G => {
  const L = GELAP, P = POLIMER; G.pel('penerima_atas', [[-98, 46], [176, 46], [176, 88, 8], [60, 92, 8], [-70, 92, 14], [-98, 80, 8]], 35, L, { b: 8, n: 2 }); G.pel('penerima_bawah', [[-98, 22, 6], [58, 20, 4], [70, 4, 5], [146, 4, 5], [152, 28, 4], [176, 32], [176, 48], [-98, 48]], 32, L, { b: 3 }); G.kot('lubang_selongsong', 5, [44, 116], [58, 74], HITAM, { x: 15.6, b: .8 }); G.pip('r_kokang_tuas', [[16, 110, 66], [36, 108, 68]], 5, BAJA); G.gerak('kokang', 'pz', 0, -.07); G.poros('pilih', 5, 37, 0, -6, 34, BAJA, 10); G.ul('pasak', 'cyl(.0035,.0335,segs=8,axis=x)', [[0, 160, 40], [0, -84, 36]], BAJA);
  G.rel('rel', -20, 60, 91, L, { w: 16, t: 6 }); G.mag(112, 8, 56, 158, 25, L, { tekuk: 26, miring: 4 }); gagangPistol(G, -8, 22, 98, P, { m: 28, p: 38, w: 35 }); G.pelatuk(42, 20, L, { t: 25, tebal: 5.5, jaga: [[10, 14], [16, -10, 8], [32, -15, 8], [62, -13, 8], [70, 8]] });
  G.pel('lengan', [[176, 32, 12], [372, 42, 12], [372, 88, 12], [176, 96, 10]], 50, P, { b: 16, n: 3 }); gerigi(G, 'lengan_alur', 51, 212, 9, 42, 60, HITAM, 16); G.ul('lengan_lubang', 'cyl(.0045,.0465,segs=8,axis=x) | scale(1,2.6,1)', [0, 1, 2].map(i => [0, 236 + i * 44, 80]), HITAM);
  G.lar('laras', [[370, 10.5], [640, 8.8]], 60, L); G.lar('peredam', [[596, 9], [602, 11.4], [648, 11.4], [654, 9.8]], 60, L, { bor: 5.6 }); G.celah('peredam_celah', 11.4, 612, 642, 60, 6); G.lar('pipa_gas', [[370, 9], [408, 9]], 84, L); G.pel('blok_gas', [[396, 48], [426, 48], [426, 90], [418, 116, 3], [404, 116, 3], [396, 96]], 17, L, { b: 2.5 }); G.pejera(411, 112, 20, L, 'gelang'); G.pisir(-74, 91, L, 'lubang', 18);
  G.pel('r_popor_badan', [[-296, 84, 8], [-298, -48, 10], [-272, -50, 8], [-236, 4, 18], [-160, 26, 10], [-104, 30, 4], [-104, 84, 6]], 37, P, { b: 9, n: 2, lubang: [[[-268, 60, 8], [-268, 12, 10], [-216, 34, 10], [-140, 44, 6], [-140, 60, 6]]] }); G.pel('r_popor_karet', [[-304, 82, 6], [-294, 84], [-295, -48], [-304, -46, 6]], 35, KARET, { b: 5 }); G.kot('r_popor_engsel', 38, [-112, -96], [28, 84], L, { b: 3 }); G.gerak('popor', 'y', 0, -2.95, [18, -104, 56]); G.moncong(654, 60); G.kiri(0, 266, 40);
});
/* QBZ-95-1: seperti 95 tetapi pelindung pelatuk melebar jadi gagang depan, laras berat berperedam besar, pegangan angkut dengan rel + teropong, alas popor lebih tinggi. P 755 */
buat('senapan-serbu-tiongkok-10', { nama: 'Senapan serbu Tiongkok 2010', kelompok: BULPAP, acuan: 'QBZ-95-1', tahun: 2010, p: .755 }, G => {
  const P = CAT('#4f544d', .8), L = GELAP; G.pel('badan', [[-334, 90, 14], [-332, -44, 14], [-280, -50, 12], [-228, -6, 24], [-80, 0, 10], [-46, 20, 12], [44, 24, 10], [104, 12, 14], [196, 24, 14], [202, 74, 8], [-60, 78, 10], [-190, 98, 20]], 51, P, { b: 13, n: 3 });
  G.pel('pegangan', [[-146, 88], [-112, 120, 12], [-66, 128, 8], [120, 128, 8], [162, 100, 14], [178, 70], [138, 70], [124, 98, 12], [96, 106, 8], [-50, 106, 8], [-82, 94, 10], [-90, 82]], 26, P, { b: 7, n: 2 }); G.rel('rel', -64, 116, 128, L, { w: 20, t: 8 });
  G.pel('r_kokang_tuas', [[2, 78], [20, 78], [20, 100, 4], [2, 100, 4]], 9, L, { b: 2 }); G.gerak('kokang', 'pz', 0, -.07); gagangPistol(G, -8, 24, 98, P, { m: 24, p: 38, w: 36 }); G.strip('pelindung', [[12, -62], [64, -72, 14], [104, -62, 18], [122, -20, 20], [126, 18]], 10, 24, P); G.pelatuk(38, 20, L, { t: 26 }); G.mag(-126, 4, 58, 160, 27, L, { tekuk: 26, miring: 4, melintang: 1 }); G.poros('pilih', 6, 54, 0, 8, 44, BAJA, 12); G.ul('badan_alur', kecil(52, 4, 24), Array.from({ length: 5 }, (_, i) => [0, 134 + i * 12, 48]), HITAM); G.ul('badan_garis', kecil(52, 90, 4), [[0, -230, 30], [0, -230, 42]], HITAM); G.kot('lubang_selongsong', 6, [-116, -58], [48, 66], HITAM, { x: 23.4, b: .8 });
  G.lar('laras', [[196, 12.5], [220, 11], [390, 10.5]], 56, L); G.lar('peredam', [[362, 12], [368, 14], [418, 14], [424, 12]], 56, L, { bor: 6 }); G.celah('peredam_celah', 14, 378, 412, 56, 6); G.pel('pejera_kaki', [[216, 46], [246, 46], [238, 112, 3], [222, 112, 3]], 15, L, { b: 2 }); G.pejera(230, 108, 20, L, 'telinga'); G.kot('dudukan_bayonet', 12, [250, 290], [32, 46], L, { b: 2 });
  G.lar('teropong', [[-52, 18], [-34, 18], [-22, 15], [40, 15], [58, 21], [86, 21]], 160, L, { bor: 18, borB: 15, dalam: 8, seg: 20 }); G.sil('teropong_kaca', 18.4, 78, 80, 160, LENSA); G.sil('teropong_mata', 15.4, -46, -44, 160, LENSA); G.pel('teropong_kaki', [[-24, 134], [50, 134], [44, 152, 4], [-18, 152, 4]], 20, L, { b: 3 }); G.tegak('teropong_kenop', 8, 174, 186, 0, 10, L);
  G.pel('bantalan', [[-343, 86, 14], [-330, 92], [-328, -44], [-341, -40, 12]], 47, KARET, { b: 6 }); G.moncong(424, 56); G.kiri(0, 150, 20);
});
/* QBZ-192: karabin saudara QBZ-191: laras dan lengan jauh lebih pendek, popor tarik, kolimator kecil. P 780 (ukuran perkiraan) */
buat('karabin-serbu-tiongkok-19', { nama: 'Karabin serbu Tiongkok 2019', kelompok: SERBU, acuan: 'QBZ-192 (ukuran perkiraan)', tahun: 2019, p: .78 }, G => {
  const L = GELAP, P = CAT('#66695f', .75); ar(G, { b: -300, m: 478, hD: [132, 300], lengan: 'tanpa', atas: 'rel', polimer: P, dorong: false, pisir: false, mag: { tekuk: 22, l: 160, bahan: P } });
  G.pel('lengan', [[130, 28, 6], [180, 34, 12], [300, 38, 6], [300, 84, 5], [130, 84, 4]], 42, P, { b: 8, n: 2 }); G.rel('rel_lengan', 132, 298, 83, L); G.ul('lengan_celah', kecil(43.4, 30, 8), [0, 1, 2].map(i => [0, 172 + i * 44, 62]), HITAM); G.kot('blok_gas', 18, [302, 328], [50, 86], L, { b: 3 }); G.pejera(286, 91, 22, L, 'telinga'); G.poros('r_kokang_samping', 5, 22, 25, 74, 74, L);
  G.pel('kolimator', [[-6, 88], [58, 88], [58, 122, 8], [48, 130, 8], [4, 130, 8], [-6, 122, 8]], 34, L, { b: 6, n: 2 }); G.sil('kolimator_kaca', 14, 56, 59.5, 110, LENSA); G.sil('kolimator_mata', 14, -7.5, -4, 110, LENSA);
});
/* QTS-11: dua laras bertumpuk: pelontar 20 mm tebal di atas, senapan di bawah; tuas baut pelontar di kanan, alat bidik elektronik kotak besar di atas, popor pejal. P 930 (ukuran perkiraan) */
buat('senapan-pelontar-cerdas-11', { nama: 'Senapan pelontar cerdas 2011', kelompok: SERBU, acuan: 'QTS-11 (ukuran perkiraan)', tahun: 2011, p: .93 }, G => {
  const L = GELAP, P = POLIMER; G.pel('badan', [[-110, 18, 6], [58, 18, 4], [66, 0, 5], [142, 0, 5], [148, 26, 5], [214, 28, 6], [214, 118, 8], [-60, 124, 12], [-110, 108, 12]], 44, L, { b: 8, n: 2 }); G.pel('popor', [[-312, 112, 10], [-314, -46, 12], [-282, -50, 10], [-236, 2, 24], [-108, 20, 5], [-108, 112, 8], [-230, 118, 20]], 46, P, { b: 12, n: 2 }); G.pel('bantalan', [[-322, 108, 10], [-310, 112], [-312, -46], [-322, -42, 10]], 44, KARET, { b: 6 }); G.pel('popor_garis', [[-280, 66, 6], [-140, 70, 6], [-140, 62, 6], [-280, 56, 6]], 47.2, HITAM, { b: .8 });
  G.kot('lubang_selongsong', 6, [44, 112], [46, 60], HITAM, { x: 20, b: .8 }); G.kot('kamar_pelontar', 6, [-30, 74], [82, 104], HITAM, { x: 20, b: .8 }); G.sil('r_baut_batang', 9, -30, 70, 93, BAJA, { x: 15 }); G.pip('r_baut_tuas', [[20, -14, 93], [44, -18, 90]], 5.5, BAJA); G.bola('r_baut_bola', 9, 9, 9, 47, -18, 89, L); G.gerak('baut', 'pz', 0, -.05); G.pip('r_kokang_tuas', [[-20, 120, 54], [-40, 118, 56]], 5, BAJA); G.gerak('kokang', 'pz', 0, -.07);
  G.mag(106, 4, 56, 150, 25, L, { tekuk: 24, miring: 4 }); gagangPistol(G, -8, 20, 98, P, { m: 28, p: 38, w: 35 }); G.pelatuk(42, 18, L, { t: 25, tebal: 5.5, jaga: [[10, 12], [16, -10, 8], [32, -15, 8], [58, -13, 6], [66, 4]] });
  G.pel('lengan', [[212, 24, 10], [420, 34, 12], [420, 74, 8], [212, 76, 6]], 52, P, { b: 14, n: 3 }); gerigi(G, 'lengan_alur', 53, 246, 10, 36, 54, HITAM, 16); G.lar('laras', [[418, 10], [560, 9]], 54, L); G.lar('peredam', [[548, 10], [554, 12], [604, 12], [608, 10]], 54, L, { bor: 5.6 }); G.celah('peredam_celah', 12, 562, 598, 54, 6);
  G.lar('laras_pelontar', [[210, 25], [230, 22], [500, 18], [504, 22], [552, 22], [556, 19]], 94, L, { bor: 11, dalam: 50, seg: 24 }); G.ul('pelontar_celah', kecil(46, 6, 18), [0, 1, 2].map(i => [0, 516 + i * 12, 94]), HITAM); G.kot('klem', 34, [400, 424], [40, 116], L, { b: 5 }); G.kot('klem2', 26, [470, 490], [44, 112], L, { b: 5 });
  G.pel('bidik', [[-20, 128, 6], [170, 128, 6], [180, 150, 8], [170, 206, 12], [10, 206, 14], [-24, 176, 10]], 66, L, { b: 10, n: 2 }); G.kot('bidik_kaki', 34, [0, 150], [114, 132], L); G.sil('bidik_kaca', 21, 170, 180, 178, LENSA, { x: -8 }); G.sil('bidik_kaca2', 8, 170, 181, 146, M('glass', hex('#7a4a3c'), .1, .2), { x: 18 }); G.lar('bidik_mata', [[-58, 20], [-18, 18]], 176, KARET, { borB: 15 }); G.sil('bidik_mata_kaca', 15.4, -52, -50, 176, LENSA); G.ul('bidik_tombol', 'cyl(.005,.070,segs=10,axis=x)', [[0, 60, 180], [0, 84, 180], [0, 108, 180]], CAT('#8a3d30', .6)); G.moncong(608, 54); G.kiri(0, 306, 30);
});

/* =====================================================================================================
   4. SENAPAN RUNDUK
   ===================================================================================================== */
/* QBU-88: magasin belakang (bullpup) dengan laras sangat panjang di depan gagang, teropong tinggi di atas pegangan pendek, bantalan pipi, kaki dua di laras. P 920 */
buat('senapan-runduk-tiongkok-97', { nama: 'Senapan runduk Tiongkok 1997', kelompok: RUNDUK, acuan: 'QBU-88', tahun: 1997, p: .92 }, G => {
  const P = CAT('#4f544d', .8), L = GELAP; G.pel('badan', [[-318, 84, 12], [-314, -52, 12], [-268, -56, 10], [-236, -16, 20], [-86, -4, 10], [-50, 18, 12], [44, 22, 10], [108, 14, 14], [214, 28, 12], [216, 72, 8], [-50, 78, 8], [-180, 86, 14]], 48, P, { b: 12, n: 3 }); G.pel('bantalan_pipi', [[-262, 82], [-116, 80], [-112, 104, 10], [-250, 106, 14]], 38, P, { b: 9, n: 2 }); G.pel('penerima', [[-100, 74], [190, 68], [190, 86, 5], [-90, 92, 6]], 30, L, { b: 4 });
  gagangPistol(G, -8, 24, 98, P, { m: 24, p: 38, w: 36 }); G.strip('pelindung', [[12, -60], [62, -66, 14], [92, -44, 14], [94, 20]], 8, 20, P); G.pelatuk(38, 20, L, { t: 26 }); G.mag(-132, 0, 62, 84, 27, L, { tekuk: 10, miring: 4 }); G.pel('r_kokang_tuas', [[60, 84], [76, 84], [76, 98, 4], [60, 98, 4]], 10, L, { b: 2, x: 12 }); G.gerak('kokang', 'pz', 0, -.07); G.kot('lubang_selongsong', 6, [-110, -50], [44, 62], HITAM, { x: 21.8, b: .8 });
  G.lar('laras', [[212, 13], [260, 11], [560, 9]], 56, L); G.lar('peredam', [[532, 10], [538, 12], [596, 12], [602, 10]], 56, L, { bor: 5.6 }); G.celah('peredam_celah', 12, 548, 590, 56, 6); G.kot('blok_gas', 22, [280, 316], [44, 92], L, { b: 4 }); G.lar('pipa_gas', [[212, 9], [286, 9]], 80, L); G.pel('pejera_kaki', [[486, 48], [508, 48], [502, 76, 3], [492, 76, 3]], 14, L, { b: 2 }); G.pejera(497, 74, 18, L, 'telinga'); G.kaki2(350, 46, 206, L, { buka: 110, r: 6, lipat: 1.5 });
  G.rel('rel', -40, 150, 90, L, { w: 20, t: 8 }); G.teropong(-96, 210, 136, 15, [22, 56], [20, 48], [0, 116], 98); G.pel('bantalan', [[-328, 80, 12], [-314, 86], [-310, -52], [-324, -48, 12]], 44, KARET, { b: 6 }); G.moncong(602, 56); G.kiri(0, 150, 22);
});
/* QBU-10: senapan runduk 12,7 mm semiotomatis: rumah penerima kotak tinggi, magasin 5 butir besar, laras panjang dengan rem moncong dua kamar, teropong siang + kotak inframerah, popor rangka. P 1380 */
buat('senapan-antimateriel-tiongkok-10', { nama: 'Senapan runduk kaliber besar Tiongkok 2010', kelompok: RUNDUK, acuan: 'QBU-10', tahun: 2010, p: 1.38 }, G => {
  const L = GELAP, H = CAT('#53594a', .75); G.pel('penerima', [[-150, 30, 6], [60, 24, 4], [220, 24, 4], [300, 34, 6], [300, 92, 6], [-130, 96, 8], [-150, 84, 6]], 50, L, { b: 6, n: 2 }); G.kot('lubang_selongsong', 6, [70, 176], [58, 80], HITAM, { x: 23, b: 1 }); G.poros('r_kokang_tuas', 7, 34, 38, 160, 50, BAJA); G.gerak('kokang', 'pz', 0, -.1);
  G.pel('popor', [[-392, 96, 8], [-390, -60, 10], [-354, -64, 8], [-330, -20, 14], [-150, 30, 5], [-150, 88, 6]], 40, H, { b: 8, n: 2, lubang: [[[-346, 66, 8], [-344, 6, 10], [-300, 14, 10], [-190, 50, 8], [-190, 68, 6]]] }); G.pel('bantalan', [[-410, 94, 10], [-392, 98], [-390, -62], [-406, -58, 10]], 46, KARET, { b: 7, n: 2 }); G.pel('pipi', [[-330, 92], [-200, 88], [-200, 106, 8], [-330, 114, 8]], 40, POLIMER, { b: 8, n: 2 }); G.kaki2(-340, -56, 100, L, { buka: 14, r: 5, lipat: 0, tapak: 14 }); G.K.isi.filter(q => (q.nama || '').startsWith?.('r_kaki')).forEach(q => { q.nama = q.nama.replace('r_kaki', 'tiang_belakang'); }); delete G.ger.kaki; delete G.por.kaki;
  G.pel('lengan', [[298, 32, 8], [470, 40, 8], [470, 88, 8], [298, 92, 5]], 54, H, { b: 10, n: 2 }); G.ul('lengan_celah', kecil(55, 30, 9), [0, 1, 2].map(i => [0, 334 + i * 48, 66]), HITAM); G.lar('laras', [[466, 17], [520, 15], [900, 12.5]], 66, L); G.ul('laras_alur', `${kecil(3.8, 300, 2.4)} | move(0,0,.0138)`, Array.from({ length: 6 }, () => [0, 690, 66]), HITAM, Array.from({ length: 6 }, (_, i) => [0, i * 60, 0]));
  G.pel('rem_moncong', [[884, 48, 5], [968, 46, 6], [968, 86, 6], [884, 84, 5]], 52, L, { b: 9, n: 2 }); G.ul('rem_celah', kecil(54, 20, 24), [[0, 908, 66], [0, 944, 66]], HITAM); G.sil('rem_lubang', 8, 964, 970, 66, HITAM);
  G.mag(128, 24, 112, 88, 34, L, { miring: 5 }); gagangPistol(G, -8, 26, 104, POLIMER, { m: 26, p: 40, w: 36 }); G.pelatuk(42, 22, BAJA, { t: 26, tebal: 6, jaga: [[10, 16], [16, -8, 8], [32, -14, 8], [62, -12, 8], [70, 22]], bahanJaga: L }); G.rel('rel', -120, 290, 95, L); G.teropong(-130, 190, 146, 18, [29, 84], [24, 60], [-40, 80], 104); G.pel('inframerah', [[180, 104, 8], [300, 104, 8], [310, 130, 8], [300, 178, 12], [180, 178, 10]], 62, H, { b: 10, n: 2 }); G.sil('inframerah_kaca', 24, 300, 312, 146, M('glass', hex('#7a4a3c'), .1, .2));
  G.kaki2(430, 38, 214, L, { buka: 150, r: 8, lipat: 1.5 }); G.pel('pegangan', [[318, 92], [324, 130, 8], [410, 130, 8], [416, 88], [402, 88], [396, 116, 6], [338, 116, 6], [332, 92]], 14, L, { b: 3 }); G.moncong(970, 66); G.kiri(0, 372, 34);
});
/* QBU-191: saudara runduk QBZ-191: laras 550 mm, lengan panjang bersudut, teropong pembesar berubah, kaki dua lipat, cat hijau tua. P 1080 (ukuran perkiraan) */
buat('senapan-runduk-tiongkok-19', { nama: 'Senapan runduk regu Tiongkok 2019', kelompok: RUNDUK, acuan: 'QBU-191 (ukuran perkiraan)', tahun: 2019, p: 1.08 }, G => {
  const L = GELAP, P = CAT('#5a5f4c', .75); ar(G, { b: -330, m: 742, hD: [132, 460], lengan: 'tanpa', atas: 'rel', polimer: P, dorong: false, pisir: false, poporPejal: 1, mag: { tekuk: 20, l: 150, bahan: P } });
  G.pel('pipi', [[-300, 80], [-196, 78], [-196, 96, 8], [-300, 100, 8]], 34, P, { b: 7, n: 2 }); G.pel('lengan', [[130, 26, 6], [200, 32, 14], [460, 40, 6], [460, 84, 5], [130, 84, 4]], 43, P, { b: 8, n: 2 }); G.rel('rel_lengan', 132, 458, 83, L); G.ul('lengan_celah', kecil(44.4, 30, 8), [0, 1, 2, 3, 4, 5].map(i => [0, 180 + i * 46, 62]), HITAM); G.kot('blok_gas', 18, [462, 492], [50, 84], L, { b: 3 }); G.poros('r_kokang_samping', 5, 22, 25, 74, 74, L);
  G.teropong(-64, 226, 124, 15, [24, 60], [20, 44], [30, 140], 90); G.pel('pejera_lipat', [[430, 90], [444, 90], [442, 104, 3], [432, 104, 3]], 18, L, { b: 1.5 }); G.kaki2(424, 34, 210, L, { buka: 120, r: 6, lipat: -1.5 });
});
/* CS/LR4: senapan runduk kokang 7,62 mm berangka logam: popor setelan bertingkat, laras berat beralur, magasin pendek, gagang pistol, warna gurun. P 1125 */
buat('senapan-runduk-tiongkok-12', { nama: 'Senapan runduk kokang Tiongkok 2012', kelompok: RUNDUK, acuan: 'CS/LR4', tahun: 2012, p: 1.125 }, G => {
  const C = CAT('#5b6150', .75), L = GELAP; popor(G, 'badan', [[-100, 40, 5], [-100, 2, 6], [-40, 6, 8], [60, -4, 6], [170, -4, 6], [250, 8, 12], [470, 16, 12], [474, 40, 6], [200, 44], [-60, 44, 6]], 48, C, { b: 9, pelat: null }); G.ul('badan_celah', kecil(49, 46, 9), [0, 1, 2].map(i => [0, 290 + i * 62, 26]), HITAM);
  bautModern(G, { zL: 58, m: 790, r: 12, penerima: [-36, 210], tuasD: -4 }); G.ul('laras_alur', `${kecil(3.4, 300, 2)} | move(0,0,.0125)`, Array.from({ length: 6 }, () => [0, 560, 58]), HITAM, Array.from({ length: 6 }, (_, i) => [0, i * 60, 0])); G.lar('peredam', [[784, 13], [790, 15], [838, 15], [842, 12]], 58, L, { bor: 6 }); G.celah('peredam_celah', 15, 800, 830, 58, 4);
  G.pel('r_popor_badan', [[-292, 60, 8], [-290, -78, 10], [-262, -80, 8], [-232, -36, 16], [-106, 2, 6], [-106, 38, 5], [-250, 46, 10]], 40, C, { b: 8, n: 2, lubang: [[[-254, 26, 8], [-250, -30, 10], [-216, -14, 10], [-150, 8, 6], [-150, 22, 6]]] }); G.pel('r_popor_karet', [[-312, 58, 8], [-296, 62], [-292, -80], [-308, -76, 8]], 42, KARET, { b: 6 }); [20, -40].forEach((z, i) => G.sil(`r_popor_ulir${i}`, 7, -298, -284, z, BAJA)); G.gerak('popor', 'y', 0, 2.95, [-22, -104, 20]); G.pel('pipi', [[-250, 44], [-140, 42], [-140, 66, 8], [-250, 70, 8]], 40, POLIMER, { b: 8, n: 2 }); G.K.isi.at(-1).nama = 'r_popor_pipi';
  gagangPistol(G, -10, 10, 100, POLIMER, { m: 24, p: 40, w: 36 }); G.mag(124, 0, 78, 52, 27, L, {}); G.pelatuk(44, 4, BAJA, { t: 25, tebal: 5, jaga: [[12, 0], [18, -24, 8], [34, -30, 8], [64, -28, 8], [72, -2]], bahanJaga: L }); G.rel('rel', -30, 230, 75, L, { w: 20, t: 8 }); G.teropong(-84, 262, 116, 16, [27, 80], [22, 58], [20, 150], 83); G.kaki2(430, 16, 176, L, { buka: 115, lipat: -1.5 }); G.moncong(842, 58); G.kiri(0, 270, 10);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-5.mjs', ASET);
