// Kit alutsista: senjata infanteri negara lain, bagian 10 = senjata tajam & kuno (gelombang 1, ALUTSISTA.md §6).
// Lanjutannya: -11 senjata api awal + senapan kokang · -12 senapan serbu + runduk/antitank · -13 senapan mesin · -14 pistol + pistol mitraliur · -15 granat, peluncur roket, rudal panggul.
// Properti visual untuk animasi: hanya bentuk luar dan bagian yang bergerak. Tanpa merek, tulisan, atau lambang.
// Alat bentuk dan aturan titik pegang ada di kepala kit-alut-senjata.mjs. Senjata tajam: gagang searah z, tengah genggaman di (0, 0), bilah ke atas, mata bilah ke depan (+d).
// Pakai: node tools/forma/kit-alut-senjata-10.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KULIT, TALI, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, lentur, BIRU, GELAP, BAJA, KUNINGAN, WALNUT, BIRCH, MERAHKAYU, KAYUTUA } from './kit-alut-senjata.mjs';
import { tegak, bilah, lilit, m, P3 } from './kit-alut-senjata-alat.mjs';
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);
const TAJAM = 'Senjata tajam & kuno', f = n => +(+n).toFixed(5);
const PERUNGGU = CAT('#a07c42', .4, .5), BESITUA = CAT('#70747a', .5, .35), GADING = CAT('#ddd0ae', .5), TANDUK = CAT('#3b3029', .45), MERAHTUA = CAT('#8f2f27', .75), KAYUABU = M('oak', hex('#b58a55'), .6), ROTAN = CAT('#c79d5c', .75), KUNINGTUA = CAT('#c39a3a', .7);
const tajam = (nama, acuan, tahun, t, lain = {}) => ({ nama, kelompok: TAJAM, acuan, tahun, t, ...lain });

/** bilah bermata dua: irisan belah ketupat [[z, setengah lebar (arah d), setengah tebal (arah x), geser d?], …] */
const duaMata = (G, st, bahan = BAJA, nama = 'bilah') => { G.lihat(st[0][0]); G.K.add(nama, `loft([${st.map(([z, w, t, g = 0]) => `(${m(z)},[(${m(-t)},${m(-g)}),(0,${m(-w - g)}),(${m(t)},${m(-g)}),(0,${m(w - g)})])`).join(',')}])`, bahan); };
/** alur gelap tipis di tengah bilah (kedua muka) */
const alur = (G, z0, z1, w, t, bahan = GELAP) => G.pel('alur', [[-w, z0, w], [w, z0, w], [w * .7, z1, w], [-w * .7, z1, w]], t, bahan, { b: .4 });
/** gelang bubut kecil di batang */
const simpai = (G, id, z, r, t = 12, bahan = KUNINGAN, seg = 18) => tegak(G, id, [[r, z], [r + 1.6, z + 2], [r + 1.6, z + t - 2], [r, z + t]], bahan, { seg });
/** gagang lonjong: siluet samping (d) × lebar w (x) */
const gagang = (G, z0, z1, a, w, bahan, { cekung = 2, b = 9 } = {}) => G.pel('gagang', [[a, z1, 3], [a - cekung, (z0 + z1) / 2, 200], [a, z0, 5], [-a, z0, 5], [-a + cekung, (z0 + z1) / 2, 200], [-a, z1, 3]], w, bahan, { b, n: 3 });

/* =====================================================================================================
   1. ZAMAN KUNO (Mesir, Yunani, Romawi)
   ===================================================================================================== */
/* Khopesh: gagang lurus, batang pendek lurus lalu bilah berbelok seperti sabit, ujung tumpul berkait, seluruhnya perunggu. P 550 */
buat('pedang-sabit-mesir', tajam('Pedang sabit Mesir kuno', 'khopesh', -1300, .54), G => {
  bilah(G, [[9, 60], [9, 170, 40], [34, 205, 50], [66, 260, 90], [74, 330, 90], [58, 400, 70], [20, 458, 6], [10, 446, 5], [30, 390, 70], [38, 330, 70], [30, 270, 70], [6, 222, 50], [-9, 190, 40], [-9, 60]], 8, PERUNGGU);
  G.pel('punggung', [[4, 70], [4, 176, 40], [24, 214, 50], [46, 270, 80], [52, 330, 80], [42, 386, 4], [36, 384, 3], [44, 330, 70], [38, 274, 70], [16, 220, 50], [-4, 182, 40], [-4, 70]], 11, PERUNGGU, { b: 2 });
  G.pel('pangkal', [[15, 52, 4], [15, 72, 6], [-15, 72, 6], [-15, 52, 4]], 26, PERUNGGU, { b: 6, n: 2 }); gagang(G, -60, 56, 15, 27, TANDUK); simpai(G, 'simpai0', -20, 13.4, 8, PERUNGGU); simpai(G, 'simpai1', 14, 13.4, 8, PERUNGGU);
  G.pel('kepala', [[14, -56, 5], [22, -84, 8], [-22, -84, 8], [-14, -56, 5]], 30, PERUNGGU, { b: 8, n: 2 });
});
/* Aspis: perisai cekung bundar besar berbibir datar lebar, muka perunggu berpola gelang polos, gelang lengan di tengah belakang + tali pegangan di tepi. ⌀ 900 */
buat('perisai-bundar-yunani', { nama: 'Perisai bundar Yunani kuno', kelompok: TAJAM, acuan: 'aspis prajurit hoplit', tahun: -480, t: .92, l: .92 }, G => {
  const D = r => `revolve([${r.map(([a, b]) => `(${m(a)},${m(b)})`).join(',')}],segs=48) | rot(90,0,0)`;
  // sumbu putar = arah muka (d). muka cembung ke depan
  G.K.add('mangkuk', D([[0, 104], [120, 98], [240, 78], [340, 44], [388, 12], [396, 4], [388, -2], [336, 30], [236, 66], [118, 86], [0, 92]]), PERUNGGU); G.lihat(-460); G.jarak(-60, 104);
  G.K.add('bibir', D([[384, 4], [390, 14], [452, 12], [460, 6], [452, 0], [390, 0]]), CAT('#b58f4c', .35, .55)); G.ul('bibir_paku', 'sphere(.0065,segs=8) | move(0,-.013,.424)', Array.from({ length: 28 }, () => [0, 0, 0]), PERUNGGU, Array.from({ length: 28 }, (_, i) => [0, (i * 360) / 28, 0]));
  G.K.add('hias_luar', D([[306, 62], [322, 60], [334, 50], [318, 48]]), MERAHTUA); G.K.add('hias_dalam', D([[96, 104], [118, 106], [132, 101], [112, 96]]), MERAHTUA); G.K.add('hias_pusat', D([[0, 112], [30, 110], [44, 100], [0, 98]]), MERAHTUA);
  G.K.add('gelang_lengan', `cyl(.056,.10,segs=24,axis=x) | cut(cyl(.050,.2,segs=24,axis=x)) | move(0,-.034,0)`, PERUNGGU); G.K.add('lapis_dalam', D([[0, 90], [230, 65], [330, 30], [326, 27], [226, 61], [0, 86]]), KULIT); G.pip('pegangan', lentur([[-300, 40, 60], [-316, -14, 30], [-318, -20, 0], [-316, -14, -30], [-300, 40, -60]], 3), 9, TALI); G.pusat(-14, 0);
}); DATA['perisai-bundar-yunani'].tangan.kanan[0] = -.316;
/* Gladius: bilah pendek lebar bermata dua dengan ujung segitiga panjang, pelindung setengah bulat, gagang berjari, kepala bola kayu. P 640 */
buat('pedang-pendek-romawi', tajam('Pedang pendek Romawi', 'gladius', 50, .64), G => {
  duaMata(G, [[56, 27, 5], [200, 24, 4.6], [400, 27, 4], [440, 25, 3.8], [540, .6, .5]]); G.pel('punggung', [[-3, 60], [3, 60], [2, 440, 3], [-2, 440, 3]], 10.4, BAJA, { b: 1.4 });
  G.pel('pelindung', [[-38, 40, 14], [38, 40, 14], [36, 58, 4], [-36, 58, 4]], 40, WALNUT, { b: 12, n: 3 }); G.kot('pelindung_pelat', 34, [-34, 34], [56, 60], KUNINGAN, { b: 1.5 });
  tegak(G, 'gagang', [[11, -48], [15, -40], [12.5, -28], [15.5, -18], [12.5, -6], [15.5, 5], [12.5, 16], [15, 28], [12, 42]], GADING, { seg: 18 }); G.bola('kepala', 31, 31, 27, 0, 0, -70, WALNUT, 22); tegak(G, 'paku', [[7, -102], [9, -99], [5, -94]], KUNINGAN, { seg: 12 });
});
/* Pilum: lembing: batang kayu dengan balok penguat persegi di tengah, tangkai besi tipis panjang, mata piramida kecil, tapak lancip. P 2000 */
buat('lembing-romawi', tajam('Lembing Romawi', 'pilum', 50, 2.0), G => {
  tegak(G, 'batang', [[14, -760], [15, -750], [16, 0], [16, 400], [15, 410]], KAYUABU, { seg: 16 }); tegak(G, 'tapak', [[2, -850], [12, -800], [17, -758], [16, -720]], BESITUA, { seg: 14 });
  G.pel('balok', [[-20, 330, 4], [20, 330, 4], [27, 380, 8], [27, 452, 8], [14, 506, 4], [-14, 506, 4], [-27, 452, 8], [-27, 380, 8]], 44, KAYUABU, { b: 6 }); [350, 466].forEach((z, i) => G.kot(`balok_simpai${i}`, i ? 40 : 48, [i ? -23 : -25, i ? 23 : 25], [z, z + 14], BESITUA, { b: 5 })); G.ul('pasak', 'cyl(.005,.050,segs=10,axis=x)', [[0, 0, 396], [0, 0, 436]], BESITUA);
  tegak(G, 'tangkai', [[9, 496], [7.5, 520], [5.5, 1070], [5, 1080]], BESITUA, { seg: 12 }); G.K.add('mata', `revolve([(0,1.150),(.0115,1.092),(.0115,1.080),(.005,1.066),(0,1.066)],segs=4)`, BAJA); lilit(G, -52, 52, 10, 17, 17, KULIT, 2.4); G.kiri(0, 0, -300);
});
/* Scutum: perisai persegi panjang melengkung setengah pipa, tepi perunggu, bongkol logam di tengah, hias sayap polos kuning di dasar merah. T 1050 L 660 */
buat('perisai-lengkung-romawi', { nama: 'Perisai lengkung Romawi', kelompok: TAJAM, acuan: 'scutum', tahun: 50, t: 1.07, l: .66 }, G => {
  const R = 390, s = .97, n = 16, T = (r, a) => [Math.sin(a) * r, -(Math.cos(a) * r - R + 90)], pita = (r1, r2, s1 = s) => { const l = Array.from({ length: n + 1 }, (_, i) => -s1 + (2 * s1 * i) / n); return `[${[...l.map(a => T(r1, a)), ...l.slice().reverse().map(a => T(r2, a))].map(([x, y]) => `(${m(x)},${m(y)})`).join(',')}]`; };
  G.lihat(-535); G.jarak(-70, 160); G.K.add('papan', `extrude2d(${pita(R, R - 12)}, z0=-.526, z1=.526)`, MERAHTUA); G.K.add('papan_dalam', `extrude2d(${pita(R - 11, R - 15, s - .01)}, z0=-.522, z1=.522)`, KAYUABU);
  [[-535, -512], [512, 535]].forEach(([a, b], i) => G.K.add(`bibir${i}`, `extrude2d(${pita(R + 5, R - 18, s + .012)}, z0=${m(a)}, z1=${m(b)})`, KUNINGAN)); [-1, 1].forEach(k => { const [x, y] = T(R - 6, k * s); G.K.add('sisi' + (k > 0 ? 'r' : 'l'), `box(.022,.026,1.03) | bevel(sharp,.004) | rot(0,0,${f(k * s * 57.3)}) | move(${m(x)},${m(y)},0)`, KUNINGAN); });
  G.K.add('bongkol_pelat', `extrude2d(${pita(R + 5, R - 2, .30)}, z0=-.13, z1=.13)`, KUNINGAN); G.K.add('bongkol', `sphere(.092,segs=26) | scale(1,.72,1) | move(0,-.092,0)`, KUNINGAN); G.jarak(160);
  // sayap dan panah polos mengikuti lengkung
  const hias = (nama, a, z, w, t, miring) => { const [x, y] = T(R + 2.5, a); G.K.add(nama, `box(${m(w)},.007,${m(t)}) | bevel(sharp,.0015) | rot(0,${miring},0) | rot(0,0,${f(a * 57.3)}) | move(${m(x)},${m(y)},${m(z)})`, KUNINGTUA); };
  [-1, 1].forEach(a => [-1, 1].forEach(b => { [0, 1, 2].forEach(i => hias(`sayap${a}${b}${i}`.replaceAll('-', 'm'), a * (.34 + i * .15), b * (178 + i * 42), 24, 210 - i * 44, a * b * (24 + i * 4))); })); [-1, 1].forEach(b => hias('panah' + (b > 0 ? 'a' : 'b'), 0, b * 300, 20, 280, 0));
  G.pip('pegangan', [[-90, 74, 0], [-60, 34, 0], [60, 34, 0], [90, 74, 0]], 13, WALNUT, 12); [300, -300].forEach((z, i) => { const l = Array.from({ length: 9 }, (_, k) => -s + .08 + ((2 * s - .16) * k) / 8); G.pip(`bilah_dalam${i}`, l.map(a => { const [x, y] = T(R - 18, a); return [x, -y, z]; }), 8, KAYUABU); }); G.pusat(34, 0);
});

/* =====================================================================================================
   2. EROPA ABAD PERTENGAHAN
   ===================================================================================================== */
/* Kapak Viking: mata kapak melebar dengan janggut turun, punggung pendek, tangkai kayu panjang sedikit melengkung. P 900 */
buat('kapak-perang-berjanggut', tajam('Kapak perang berjanggut', 'kapak Viking', 900, .92), G => {
  G.pel('tangkai', [[13, 640, 5], [15, 400, 400], [11, 100, 400], [15, -230, 60], [20, -262, 8], [-14, -262, 8], [-15, -200, 60], [-18, 100, 400], [-14, 400, 400], [-13, 640, 5]], 26, KAYUABU, { b: 8, n: 3 });
  G.pel('mata', [[-30, 566, 6], [-30, 624, 6], [20, 616, 40], [66, 632, 60], [130, 656, 3], [146, 590, 90], [140, 520, 90], [122, 462, 3], [92, 508, 40], [60, 552, 40], [20, 572, 30]], 15, BESITUA, { b: 6, n: 2 }); G.pel('mata_tajam', [[122, 652, 2], [131, 657, 2], [148, 590, 90], [142, 520, 90], [123, 461, 2], [118, 472, 2], [128, 530, 80], [132, 590, 80]], 5, BAJA, { b: 2 }); G.kot('lubang_kapak', 42, [-26, 26], [560, 628], BESITUA, { b: 8, n: 2 });
  tegak(G, 'pasak', [[9, 632], [10, 648], [7, 652]], WALNUT, { seg: 10 }); lilit(G, -200, -110, 8, 15.5, 20, KULIT, 2.4); G.kiri(0, 0, 220);
});
/* Pedang panjang abad pertengahan: bilah lurus panjang meruncing beralur tengah, palang silang lurus lebar, gagang kulit satu setengah tangan, kepala cakram. P 1100 */
buat('pedang-panjang-ksatria', tajam('Pedang panjang ksatria', 'longsword abad ke-14', 1350, 1.12), G => {
  duaMata(G, [[74, 26, 4.6], [500, 21, 3.8], [780, 14, 3], [846, 8, 2.2], [880, .6, .4]]); alur(G, 78, 560, 6, 8.2);
  G.pel('palang', [[-104, 54, 7], [-104, 68, 7], [-20, 74, 20], [20, 74, 20], [104, 68, 7], [104, 54, 7], [20, 50, 20], [-20, 50, 20]], 19, BESITUA, { b: 6, n: 2 }); gagang(G, -172, 54, 14, 27, CAT('#5b2f22', .85), { cekung: -2 }); lilit(G, -160, 40, 17, 15, 17.2, KULIT, 1.7); simpai(G, 'simpai', -64, 17, 8, BESITUA);
  G.poros('kepala', 30, 22, 0, 0, -202, BESITUA, 28); G.poros('kepala_tengah', 20, 30, 0, 0, -202, BESITUA, 24); G.poros('kepala_kuning', 11, 32, 0, 0, -202, KUNINGAN, 18); G.kiri(0, 0, -110);
});
/* Halberd: kapak lebar + kait belakang + ujung tombak panjang di tongkat segi delapan, dua bilah besi penjaga batang. P 2200 */
buat('tombak-kapak', tajam('Tombak kapak', 'halberd', 1500, 2.2), G => {
  tegak(G, 'batang', [[15, -940], [18, -930], [18, 900], [16, 920]], WALNUT, { seg: 8 }); tegak(G, 'tapak', [[3, -1000], [14, -960], [20, -932], [19, -900]], BESITUA, { seg: 8 }); [-1, 1].forEach(s => { G.kot('jaga' + (s > 0 ? 'a' : 'b'), 10, [s > 0 ? 15 : -20, s > 0 ? 20 : -15], [560, 900], BESITUA, { b: 1.5 }); });
  tegak(G, 'selongsong', [[21, 820], [23, 828], [23, 960], [18, 976]], BESITUA, { seg: 8 }); duaMata(G, [[966, 9, 9], [1000, 13, 7], [1040, 16, 6], [1190, .8, .6]], BAJA, 'mata');
  G.pel('kapak', [[14, 850], [60, 836, 30], [150, 790, 4], [166, 880, 120], [176, 984, 4], [80, 944, 40], [14, 938]], 12, BESITUA, { b: 5, n: 2, lubang: [[[74, 878, 8], [94, 878, 8], [94, 898, 8], [74, 898, 8]]] }); G.pel('kapak_tajam', [[142, 794, 2], [151, 789, 2], [168, 880, 120], [178, 985, 2], [168, 980, 2], [156, 880, 110]], 5, BAJA, { b: 2 }); G.pel('kait', [[-14, 926], [-70, 908, 30], [-136, 852, 3], [-84, 872, 30], [-14, 862]], 11, BESITUA, { b: 4 });
  G.ul('paku', 'cyl(.0045,.050,segs=10,axis=x)', [[0, 0, 846], [0, 0, 930]], BAJA); G.ul('paku_jaga', 'cyl(.004,.046,segs=8,axis=y)', [620, 700, 780].map(z => [0, 0, z]), BAJA); G.kiri(0, 0, -430);
});
/* Morningstar: gada kepala bola berpaku besar di tongkat kayu pendek berselut besi, tali pergelangan. P 700 (+ tali) */
buat('gada-bola-berduri', tajam('Gada bola berduri', 'morning star', 1450, .82), G => {
  tegak(G, 'batang', [[14, -120], [16, -110], [14.5, 0], [15, 300], [17, 440]], WALNUT, { seg: 18 }); tegak(G, 'kepala_gagang', [[12, -142], [20, -136], [20, -120], [15, -112]], BESITUA); lilit(G, -96, 70, 16, 15.6, 15.6, KULIT, 2.4); tegak(G, 'selut', [[18, 330], [19.5, 336], [19.5, 440], [22, 450]], BESITUA, { seg: 18 });
  const zc = 505, R = 60; G.bola('bola', R, R, R, 0, 0, zc, BESITUA, 26); const arah = [[0, 0]]; [[45, 6], [90, 8], [135, 6]].forEach(([p, n]) => { for (let i = 0; i < n; i++) arah.push([p, (i * 360) / n + (p === 90 ? 22 : 0)]); });
  G.ul('duri', `revolve([(0,.040),(.0125,0),(.0125,-.006),(0,-.006)],segs=8) | move(0,0,${m(R - 1)})`, arah.map(() => [0, 0, zc]), BAJA, arah.map(([p, a]) => [p, 0, a])); G.pip('tali', lentur([[0, -10, -128], [0, -34, -170], [6, -10, -210], [0, 14, -176], [0, 10, -132]], 4), 3, KULIT); G.kiri(0, 0, 130);
});
/* Zweihander: pedang dua tangan raksasa: palang sangat lebar bercincin samping, pangkal bilah tumpul berkulit dengan dua taring, gagang panjang. P 1700 */
buat('pedang-dua-tangan-raksasa', tajam('Pedang dua tangan raksasa', 'zweihänder', 1530, 1.73), G => {
  const P = 300; duaMata(G, [[P + 96, 24, 5], [P + 300, 23, 4.6], [P + 860, 19, 3.6], [P + 980, 13, 3], [P + 1046, .8, .5]]); G.pel('pangkal', [[-16, 62], [16, 62], [18, P + 100, 4], [-18, P + 100, 4]], 12, KULIT, { b: 3 }); lilit(G, 96, 270, 9, 8, 18.4, TALI, 1.8);
  G.pel('taring', [[-70, P + 60, 3], [-40, P + 40, 20], [-16, P + 6, 6], [16, P + 6, 6], [40, P + 40, 20], [70, P + 60, 3], [30, P + 78, 24], [18, P + 98], [-18, P + 98], [-30, P + 78, 24]], 13, BESITUA, { b: 4 });
  G.pel('palang', [[-176, 36, 10], [-170, 56, 10], [-60, 62, 60], [0, 66, 60], [60, 62, 60], [170, 56, 10], [176, 36, 10], [60, 42, 60], [0, 40, 60], [-60, 42, 60]], 22, BESITUA, { b: 7, n: 2 }); [-1, 1].forEach((s, i) => { G.bola(`palang_ujung${i}`, 13, 14, 14, 0, s * 176, 46, BESITUA, 14); G.K.add(`cincin${i}`, `torus(.046,.006,segs=24) | scale(1,1.1,1) | move(${s * .046},0,.050)`, BESITUA); });
  gagang(G, -320, 42, 14, 28, KULIT, { cekung: -3 }); lilit(G, -300, 30, 24, 15.6, 17.8, TALI, 1.8); simpai(G, 'simpai', -140, 17.6, 14, KUNINGAN); tegak(G, 'kepala', [[8, -384], [20, -376], [25, -356], [20, -334], [13, -318]], BESITUA, { seg: 10 }); G.kiri(0, 0, -250);
});
/* Rapier: bilah sangat tipis panjang, keranjang pelindung dari busur-busur besi melingkar + mangkuk, gagang kawat, kepala bulat. P 1150 */
buat('pedang-tusuk-ramping', tajam('Pedang tusuk ramping', 'rapier', 1620, 1.14), G => {
  duaMata(G, [[60, 11, 4], [500, 8.5, 3.4], [960, 5, 2.4], [1010, .6, .5]]); G.K.add('mangkuk', `revolve([(.010,.056),(.044,.066),(.062,.092),(.066,.110),(.063,.110),(.058,.094),(.041,.070),(.010,.062)],segs=28)`, BESITUA); G.lihat(56);
  G.pip('palang', [[0, -118, 70], [0, -40, 58], [0, 0, 56], [0, 60, 56]], 5, BESITUA); [[-118, 70], [-104, 68]].forEach(([d, z], i) => i || G.bola('palang_ujung', 8, 8, 8, 0, d, z, BESITUA, 12)); G.pip('busur_jari', lentur([[0, 56, 56], [0, 84, 24], [0, 82, -20], [0, 52, -62], [0, 8, -86]], 4), 4.6, BESITUA);
  [-1, 1].forEach((s, i) => { G.pip(`busur_samping${i}`, lentur([[0, 60, 52], [s * 40, 66, 66], [s * 60, 20, 84], [s * 58, -20, 92], [s * 20, -54, 66], [0, -60, 60]], 3), 4, BESITUA); G.pip(`busur_bawah${i}`, lentur([[0, 76, 4], [s * 34, 56, 34], [s * 46, 14, 60], [s * 30, -26, 62], [0, -40, 58]], 3), 3.4, BESITUA); });
  tegak(G, 'gagang', [[9, -76], [12, -60], [14, -10], [12.5, 36], [11, 54]], TANDUK, { seg: 16 }); lilit(G, -66, 44, 19, 13.4, 13.4, KUNINGAN, 1.2); tegak(G, 'kepala', [[8, -122], [18, -114], [21, -100], [17, -86], [9, -76]], BESITUA, { seg: 18 }); tegak(G, 'kepala_paku', [[4, -130], [6, -126], [4, -120]], KUNINGAN, { seg: 10 });
});

/* =====================================================================================================
   3. TIMUR TENGAH, ASIA TENGAH & SELATAN
   ===================================================================================================== */
/* Kilij: bilah melengkung kuat dengan ujung melebar bermata dua (yelman), palang silang kecil berujung bulat, gagang pistol berkepala bengkok. P 880 */
buat('pedang-lengkung-usmani', tajam('Pedang lengkung Turki', 'kilij', 1600, .97), G => {
  bilah(G, [[12, 62], [12, 260, 400], [2, 470, 400], [-26, 640, 200], [-40, 700, 60], [-92, 800, 4], [-90, 700, 200], [-66, 600, 200], [-28, 430, 400], [-14, 260, 400], [-14, 62]], 7, BAJA, { b: 3 }); G.pel('garis', [[-7, 74], [-7, 260, 400], [-20, 430, 400], [-52, 580, 4], [-48, 584, 3], [-14, 430, 400], [-2, 260, 400], [-2, 74]], 7.8, GELAP, { b: .5 });
  G.pel('palang', [[-64, 48, 6], [-64, 60, 6], [-16, 66, 10], [0, 96, 4], [16, 66, 10], [64, 60, 6], [64, 48, 6], [14, 42, 10], [0, 24, 4], [-14, 42, 10]], 22, KUNINGAN, { b: 6, n: 2 }); [-1, 1].forEach((s, i) => G.bola(`palang_ujung${i}`, 10, 10, 10, 0, s * 66, 54, KUNINGAN, 14));
  G.pel('gagang', [[13, 50, 4], [12, -10, 40], [20, -46, 26], [44, -72, 14], [40, -92, 14], [8, -88, 24], [-12, -50, 40], [-14, 0, 60], [-13, 50, 4]], 27, GADING, { b: 9, n: 3 }); G.ul('paku', 'cyl(.0045,.030,segs=12,axis=x)', [[0, 0, 22], [0, 2, -28], [0, 26, -78]], KUNINGAN); G.pip('tali', lentur([[0, 30, -80], [4, 44, -120], [0, 30, -160]], 4), 2.6, MERAHTUA); G.bola('simpul', 7, 7, 10, 0, 30, -168, KUNINGAN, 10);
});
/* Katar: belati tinju India: dua batang sejajar lengan dengan dua palang genggam melintang di antaranya, bilah segitiga lebar bergaris tengah. P 440. Genggaman = palang melintang (sumbu x) */
buat('belati-tinju-india', tajam('Belati tinju India', 'katar', 1700, .45), G => {
  [-1, 1].forEach((s, i) => G.K.add(`batang${i}`, `loft([(-.150,[(-.004,-.008),(.004,-.008),(.004,.008),(-.004,.008)]),(.070,[(-.0045,-.011),(.0045,-.011),(.0045,.011),(-.0045,.011)])]) | bevel(sharp,.0015) | move(${s * .046},0,0)`, BAJA)); G.lihat(-150); G.poros('genggam_a', 9.5, 90, 0, 0, 8, KUNINGAN, 14); G.poros('genggam_b', 9.5, 90, 0, 0, -16, KUNINGAN, 14); [8, -16].forEach((z, i) => G.K.add(`genggam_bola${i}`, `sphere(.0135,segs=14) | scale(.8,1,1) | move(0,0,${m(z)})`, KUNINGAN));
  G.K.add('pangkal', `box(.106,.026,.018) | bevel(sharp,.005) | move(0,0,.074)`, KUNINGAN); const w = (z, a, t) => `(${m(z)},[(${m(-a)},0),(0,${m(-t)}),(${m(a)},0),(0,${m(t)})])`; G.K.add('bilah', `loft([${[[80, 44, 6], [200, 27, 5.4], [262, 15, 6.4], [300, .8, .6]].map(q => w(...q)).join(',')}])`, BAJA); G.K.add('rusuk', `loft([(.084,[(-.006,-.0085),(.006,-.0085),(.006,.0085),(-.006,.0085)]),(.262,[(-.003,-.0068),(.003,-.0068),(.003,.0068),(-.003,.0068)])])`, KUNINGAN); G.kiri(0, 0, -120);
});
/* Khukuri: bilah bengkok maju ke depan, perut lebar, takik kecil di pangkal, gagang kayu bergelang dengan kepala melebar. P 400 */
buat('pisau-bengkok-nepal', tajam('Pisau bengkok Nepal', 'khukuri', 1890, .40), G => {
  bilah(G, [[14, 62], [11, 74, 3], [15, 80, 3], [13, 130, 60], [36, 200, 100], [52, 268, 80], [34, 330, 3], [8, 268, 100], [-12, 190, 80], [-17, 120, 60], [-15, 62]], 8.5, BAJA, { b: 4 }); G.pel('garis', [[-10, 78], [-11, 120, 60], [-6, 180, 60], [8, 226, 3], [10, 222, 2], [0, 178, 60], [-6, 120, 60], [-5, 78]], 9.2, GELAP, { b: .5 }); G.kot('selut', 24, [-18, 17], [48, 66], KUNINGAN, { b: 5, n: 2 });
  G.pel('gagang', [[16, 50, 4], [14, 10, 40], [17, -10, 30], [14, -34, 40], [24, -62, 6], [-26, -62, 6], [-17, -34, 40], [-19, -10, 30], [-16, 10, 40], [-17, 50, 4]], 29, WALNUT, { b: 10, n: 3 }); [-13, -5].forEach((z, i) => G.K.add(`gelang${i}`, `torus(1,.11,segs=22) | scale(.0152,.0182,.0152) | move(0,.0005,${m(z)})`, KUNINGAN)); G.kot('kepala_pelat', 27, [-26, 24], [-68, -61], KUNINGAN, { b: 2.5 }); tegak(G, 'kepala_paku', [[4, -74], [6, -71], [6, -67]], KUNINGAN, { seg: 12 });
});

/* =====================================================================================================
   4. JEPANG & ASIA TENGGARA
   ===================================================================================================== */
/* Naginata: bilah melengkung bermata tunggal di ujung batang lonjong berlak merah tua, pelindung bundar kecil, selut kuningan. P 2100 */
buat('tombak-bilah-lengkung-jepang', tajam('Tombak bilah lengkung Jepang', 'naginata', 1200, 2.1), G => {
  G.pel('batang', [[17, 690, 3], [17, -960, 6], [-17, -960, 6], [-17, 690, 3]], 27, CAT('#5d1f1a', .35), { b: 10, n: 3 }); G.pel('tapak', [[19, -900, 4], [15, -1000, 8], [-15, -1000, 8], [-19, -900, 4]], 30, BESITUA, { b: 9, n: 2 }); [[560, 700], [420, 440], [340, 360], [-120, -100], [-560, -540]].forEach(([a, b], i) => G.pel(`simpai${i}`, [[19, a, 3], [19, b, 3], [-19, b, 3], [-19, a, 3]], 30, i ? KUNINGAN : BESITUA, { b: 10, n: 3 }));
  tegak(G, 'tsuba', [[37, 700], [40, 702], [40, 707], [37, 709]], GELAP, { seg: 28 }); G.kot('habaki', 14, [-16, 17], [708, 736], KUNINGAN, { b: 3 }); bilah(G, [[15, 734], [16, 860, 300], [8, 980, 160], [-26, 1080, 80], [-62, 1128, 3], [-42, 1050, 100], [-20, 960, 160], [-13, 850, 300], [-14, 734]], 8, BAJA, { b: 3.5 }); G.pel('garis_tempa', [[15.6, 742], [16.6, 860, 300], [8.8, 978, 160], [-24, 1072, 4], [-26, 1062, 4], [2, 970, 150], [9, 860, 300], [8, 742]], 5.8, CAT('#d8dcde', .25, .5), { b: 1 }); G.kiri(0, 0, -400);
});
/* Kampilan: bilah panjang melebar ke ujung dengan taring kecil di punggung ujung, gagang kayu berkepala mulut terbuka, pelindung persegi berumbai rambut. P 1000 */
buat('pedang-moro-kampilan', tajam('Pedang panjang Moro', 'kampilan', 1750, 1.05), G => {
  bilah(G, [[14, 86], [20, 400, 400], [32, 700, 120], [34, 772, 6], [-10, 800, 6], [-16, 822, 3], [-20, 796, 4], [-28, 790, 3], [-26, 760, 20], [-16, 400, 400], [-13, 86]], 6.5, BAJA, { b: 3 }); G.pel('pelindung', [[-52, 62, 8], [54, 62, 8], [48, 80, 6], [16, 92, 8], [-16, 92, 8], [-46, 80, 6]], 27, WALNUT, { b: 8, n: 2 }); G.pip('palang_kawat', lentur([[0, 48, 66], [20, 62, 40], [0, 60, 14], [-16, 44, 34], [0, 34, 60]], 3), 3, BAJA);
  gagang(G, -70, 66, 15, 28, MERAHKAYU); lilit(G, -20, 40, 9, 15.6, 16, ROTAN, 2.2); G.pel('kepala_atas', [[-15, -62, 4], [16, -62, 8], [52, -92, 10], [66, -120, 4], [36, -112, 14], [8, -100, 14], [-10, -106, 6]], 26, MERAHKAYU, { b: 7, n: 2 }); G.pel('kepala_bawah', [[-16, -66, 6], [8, -96, 10], [4, -130, 18], [22, -166, 4], [-14, -150, 20], [-34, -112, 24]], 24, MERAHKAYU, { b: 7, n: 2 }); G.poros('mata', 4, 27.5, 0, 22, -84, KUNINGAN, 12);
  G.ul('rambut', 'cone(.0042,.0008,.100,segs=6) | rot(180,0,0) | move(0,0,-.05)', Array.from({ length: 11 }, (_, i) => [(i % 3 - 1) * 5, 6 - i * 3.2, -128 - (i % 4) * 3]), HITAM, Array.from({ length: 11 }, (_, i) => [-14 + i * 3, (i % 3 - 1) * 9, 0])); G.lihat(-236);
});
/* Badik: bilah pendek ramping bermata satu perut sedikit cembung, gagang pistol siku kayu gelap besar, selut kuningan. P 300 */
buat('badik', tajam('Badik', 'badik Bugis-Makassar', 1700, .32), G => {
  bilah(G, [[12, 50], [14, 110, 80], [16, 170, 80], [8, 222, 60], [-10, 262, 2], [-10, 190, 200], [-9, 50]], 6.5, BAJA, { b: 3 }); G.pel('pamor', [[2, 58, 2], [4, 120, 80], [3, 190, 60], [-5, 232, 2], [-6, 226, 2], [-3, 180, 60], [-4, 58, 2]], 7.1, CAT('#6f757a', .5, .3), { b: .5 }); G.pel('selut', [[-14, 34, 4], [16, 34, 4], [15, 52, 5], [-12, 52, 5]], 25, KUNINGAN, { b: 7, n: 2 });
  G.pel('gagang', [[14, 38, 4], [13, 4, 24], [22, -20, 16], [56, -36, 14], [62, -56, 10], [44, -66, 14], [4, -52, 26], [-15, -22, 24], [-14, 38, 4]], 28, TANDUK, { b: 10, n: 3 }); G.pel('ukir', [[34, -32, 6], [52, -40, 6], [54, -54, 6], [36, -52, 6]], 24, KUNINGAN, { b: 6, n: 2 }); [18, 6].forEach((z, i) => G.K.add(`gelang${i}`, `torus(1,.09,segs=20) | scale(.0146,.0146,.0146) | move(0,0,${m(z)})`, KUNINGAN));
});
/* Celurit: bilah sabit penuh melengkung setengah lingkaran lebih, mata di sisi dalam, gagang kayu panjang, selut besi. P 550 */
buat('celurit', tajam('Celurit', 'celurit Madura', 1850, .53), G => {
  const N = 14, L = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, a = Math.PI * (1.02 - u * 1.18), w = 21 * Math.sin(Math.PI * Math.min(1, .3 + u * .7)) + .5; return [Math.cos(a), Math.sin(a), w]; }), c = [106, 268], R = 112;
  const luar = L.map(([x, z, w]) => [c[0] + x * (R + w), c[1] + z * (R + w) * 1.12]), dalam = L.map(([x, z, w]) => [c[0] + x * (R - w * .6), c[1] + z * (R - w * .6) * 1.12]); bilah(G, [[-10, 96], [-12, 200], ...luar.slice(1), ...dalam.slice(1).reverse(), [9, 200], [9, 96]], 6, BAJA, { b: 2.4 });
  tegak(G, 'selut', [[14, 70], [16, 74], [14, 100], [10, 106]], BESITUA, { seg: 18 }); tegak(G, 'gagang', [[14, -118], [18, -108], [16, -70], [14.5, 0], [15.5, 56], [14.5, 80]], MERAHKAYU, { seg: 20 }); lilit(G, -40, 40, 11, 15.6, 15.6, ROTAN, 1.8); simpai(G, 'simpai', -96, 17.6, 10, BESITUA); G.kiri(0, 0, -80);
});
/* Kujang: bilah khas Sunda: perut melebar, lekukan dan taring di punggung dengan tiga lubang kecil, ujung bengkok lancip, gagang kayu ukir pendek bengkok. P 380 */
buat('kujang', tajam('Kujang', 'kujang Sunda', 1400, .37), G => {
  bilah(G, [[8, 56], [10, 96, 30], [32, 140, 40], [44, 190, 50], [34, 240, 40], [26, 268, 30], [30, 318, 3], [4, 280, 40], [-8, 246, 16], [-20, 238, 4], [-14, 224, 6], [-26, 212, 4], [-16, 198, 6], [-28, 178, 4], [-14, 160, 20], [-12, 110, 40], [-8, 56]], 7, BAJA, { b: 2.6, lubang: [[[-1, 226, 3], [6, 226, 3], [6, 233, 3], [-1, 233, 3]], [[-5, 200, 3], [2, 200, 3], [2, 207, 3], [-5, 207, 3]], [[-7, 174, 3], [0, 174, 3], [0, 181, 3], [-7, 181, 3]]] }); G.pel('pamor', [[4, 70, 2], [8, 110, 30], [24, 150, 40], [32, 190, 40], [24, 234, 3], [20, 232, 2], [26, 190, 34], [18, 154, 34], [2, 112, 30], [0, 70, 2]], 7.7, CAT('#6f757a', .5, .3), { b: .5 });
  tegak(G, 'selut', [[14, 36], [17, 42], [15, 54], [9, 62]], KUNINGAN, { seg: 20 }); G.pel('gagang', [[14, 40, 4], [12, 6, 30], [15, -20, 24], [36, -46, 12], [34, -64, 10], [8, -62, 20], [-14, -34, 26], [-15, 0, 30], [-14, 40, 4]], 28, MERAHKAYU, { b: 10, n: 3 }); [20, 2, -16].forEach((z, i) => G.K.add(`ukir${i}`, `torus(1,.10,segs=20) | scale(.0142,.0146,.0146) | move(0,${m(i === 2 ? 1 : 0)},${m(z)})`, KAYUTUA)); G.poros('mata', 3.6, 28.6, 0, 22, -50, KUNINGAN, 12);
});
/* Sumpit Dayak: tabung kayu ulin panjang lurus dengan mata tombak terikat rotan di samping ujung, mulut tiup, anak sumpit (r_panah) dan tabung bambu di dekatnya. P 2000 mendatar */
buat('sumpit-dayak', { nama: 'Sumpit Dayak', kelompok: TAJAM, acuan: 'sumpit (blowgun) Kalimantan', tahun: 1800, p: 2.05 }, G => {
  const z = 40; G.lar('tabung', [[-520, 17], [-512, 20], [-480, 20], [-470, 15.5], [1300, 13], [1306, 15], [1330, 15]], z, KAYUTUA, { bor: 6, borB: 7, dalam: 40, seg: 16 }); G.lar('mulut', [[-528, 14], [-520, 22], [-500, 22], [-494, 17]], z, GADING, { borB: 7, dalam: 20, seg: 18 });
  G.pel('mata', [[1100, z + 16], [1290, z + 16], [1340, z + 38, 60], [1440, z + 22, 2], [1350, z + 12, 60], [1290, z + 9], [1100, z + 9]], 6, BAJA, { b: 2 }); [1120, 1180, 1250].forEach((d, i) => [0, 1, 2, 3].forEach(k => G.K.add(`ikat${i}${k}`, `torus(1,.12,segs=16) | scale(.0155,.0185,.0185) | rot(90,0,0) | move${P3(0, d + k * 5, z + 3)}`, ROTAN))); [-300, 300, 800].forEach((d, i) => G.lar(`gelang${i}`, [[d, 17.4], [d + 26, 17.4]], z, ROTAN, { seg: 16 })); G.kot('pejera', 5, [1070, 1084], [z + 10, z + 26], GADING, { b: 1 });
  G.bagian('panah', () => { G.lar('batang', [[1322, 1.8], [1520, 1.6], [1540, .3]], z, ROTAN, { seg: 6 }); }); G.gerak('panah', 'pz', 0, 2);
  G.pusat(-440, z); G.moncong(1330, z); G.kiri(0, -180, z);
});
/* Busur Mongol: busur pendek berlengan ganda melengkung balik dengan ujung kaku (siyah), gagang tebal, tali, anak panah lepas (r_panah). T 1150 */
buat('busur-lengkung-balik', tajam('Busur lengkung balik Mongol', 'busur komposit Mongol', 1220, 1.18), G => {
  const sisi = s => lentur([[0, 8, 0], [0, 14, s * 70], [0, 46, s * 200], [0, 40, s * 330], [0, -22, s * 440], [0, -52, s * 500]], 4), ujung = s => [[0, -52, s * 500], [0, -58, s * 545], [0, -44, s * 588]]; [1, -1].forEach((s, i) => { const P = sisi(s), n = 'ab'[i]; G.K.add(`lengan_${n}`, `tube([${P.map(([x, d, z]) => `(0,${m(-d)},${m(z)})`).join(',')}], r=.0125, segs=10) | scale(1.35,1,1)`, M('oak', hex('#6e4327'), .5)); G.K.add(`lengan_urat_${n}`, `tube([${P.slice(4, 18).map(([x, d, z]) => `(0,${m(-d - 7)},${m(z)})`).join(',')}], r=.0085, segs=8) | scale(1.3,1,1)`, MERAHTUA); G.pip(`ujung_${n}`, ujung(s), 8.5, GADING, 10); [130, 420].forEach((z, k) => { const q = P.reduce((a, b) => (Math.abs(b[2] - s * z) < Math.abs(a[2] - s * z) ? b : a)); G.K.add(`ikat_${n}${k}`, `cyl(.0165,.026,segs=16) | scale(1.2,1,1) | move${P3(0, q[1] + 2, q[2])}`, KULIT); }); });
  G.lihat(-596); G.pel('gagang', [[-10, -62, 8], [26, -62, 8], [22, 0, 60], [26, 62, 8], [-10, 62, 8], [-14, 0, 60]], 33, KULIT, { b: 11, n: 3 }); G.pip('tali', [[0, -52, 578], [0, -70, 540], [0, -78, 0], [0, -70, -540], [0, -52, -578]], 2.4, CAT('#e6dcc0', .9));
  G.bagian('panah', () => { G.lar('batang', [[-76, 4.2], [600, 4.2]], 14, KAYUABU, { x: 22 }); G.lar('mata', [[596, 6], [608, 9], [660, 1]], 14, BAJA, { x: 22, seg: 4 }); G.K.ulang('bulu', `extrude2d([(.068,.004),(-.030,.004),(-.014,.018),(.066,.020)],z0=-.001,z1=.001) | rot(90,0,90)`, [0, 1, 2].map(() => [.022, 0, .014]), CAT('#c9b48a', .9), [[0, 0, 0], [0, 120, 0], [0, 240, 0]]); }); G.gerak('panah', 'pz', 0, 1.2); G.pusat(8, 0); G.kiri(0, -78, 14);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-10.mjs', ASET);
