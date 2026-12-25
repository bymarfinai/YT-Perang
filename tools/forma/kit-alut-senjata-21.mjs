// Kit alutsista: senjata infanteri gelombang 2, bagian 21 = senjata tajam Nusantara dan Moro.
// Bentuk dicocokkan ke uraian museum/kolektor (tautan di qa/alutsista/kit-alut-senjata-20-gelombang-2.md); ukuran = satu contoh yang wajar, karena benda aslinya buatan tangan.
// Properti visual untuk animasi: hanya bentuk luar. Tanpa tulisan atau lambang. Aturan titik pegang: kepala kit-alut-senjata.mjs (gagang searah z, bilah ke atas, mata bilah ke depan +d).
// Pakai: node tools/forma/kit-alut-senjata-21.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KULIT, TALI, tulis } from './alat-perang.mjs';
import { pabrik, lentur, GELAP, BAJA, KUNINGAN, WALNUT, MERAHKAYU, KAYUTUA } from './kit-alut-senjata.mjs';
import { tajam, TAJAM, f, m, P3, tegak, bilah, lilit, duaTepi, pita, licin, duaMata, alur, simpai, gagang, BESITUA, GADING, TANDUK, KAYUABU, ROTAN, RAMBUT, KRIM_TALI, MERAHTUA } from './kit-alut-senjata-20.mjs';
const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);
const PAMOR = CAT('#7f8488', .5, .4), PERAK = CAT('#c4c6c4', .3, .55), KERANG = CAT('#e4e2d6', .35);

/* Keris Moro (kalis): pedang bermata dua, pangkal sangat lebar dan TIDAK simetris (satu sisi lancip panjang, sisi lain bertakik "belalai"), separuh bawah berluk, separuh atas lurus, gagang bergelang perak, kepala kakatua. P 620 */
buat('pedang-berluk-moro', tajam('Pedang berluk Moro', 'kris/kalis Moro', 1850, .62), G => {
  const luk = u => (u < .58 ? 6.5 * Math.sin(u * 5.2 * 2 * Math.PI) * (1 - u * .9) : 0), w = u => 25 - 8 * u - Math.max(0, u - .86) * 95;
  duaMata(G, [...Array.from({ length: 45 }, (_, i) => [66 + i * 10.3, w(i / 44), 4 - 1.6 * (i / 44), luk(i / 44)]), [534, .6, .5]], PAMOR);
  // pangkal lebar (gangya): lancip panjang di belakang, takik belalai + ukiran di depan
  G.pel('pangkal', [[-68, 50, 3], [-64, 58, 3], [-34, 70, 20], [-22, 96, 4], [22, 96, 4], [30, 78, 8], [40, 74, 4], [37, 64, 4], [48, 66, 4], [60, 60, 4], [52, 46, 4], [20, 42, 6], [-20, 42, 6]], 9.5, PAMOR, { b: 2.6 }); G.poros('takik', 4.2, 10.4, 0, 43, 60, HITAM, 12); alur(G, 100, 360, 2.4, 8, GELAP);
  tegak(G, 'gagang', [[12, -52], [14, -30], [14.5, 0], [13, 30], [11, 44]], KULIT, { seg: 18 }); [-46, -24, -2, 20, 38].forEach((z, i) => simpai(G, 'gelang' + i, z, 14, 7, PERAK)); G.pip('pengikat', [[11, 14, 40], [11, 18, 60], [6, 16, 74]], 2.4, PERAK);
  // kepala kakatua: jambul ke belakang, paruh ke depan
  G.pel('kepala', [[13, -50, 4], [16, -62, 8], [40, -66, 4], [34, -78, 8], [8, -88, 14], [-34, -98, 8], [-74, -84, 4], [-46, -72, 14], [-15, -60, 8], [-13, -50, 4]], 25, MERAHKAYU, { b: 8, n: 3 });
});
/* Tombak trisula: tiga mata berpamor, yang tengah lurus berbentuk daun, dua di samping melengkung keluar lalu tegak, selut kuningan bertingkat, batang kayu gelap panjang. P 2050 */
buat('tombak-trisula', tajam('Tombak trisula', 'tombak trisula Jawa/Bali', 1700, 2.05), G => {
  tegak(G, 'batang', [[12, -720], [14.5, -700], [15.5, 0], [14.5, 1020]], KAYUTUA, { seg: 16 }); tegak(G, 'tapak', [[3, -780], [9, -764], [16, -716], [16, -660]], KUNINGAN, { seg: 14 }); tegak(G, 'selut', [[15.5, 960], [19, 966], [19, 984], [16, 990], [16, 1020], [21, 1030], [21, 1044], [12, 1062]], KUNINGAN, { seg: 20 });
  duaMata(G, [[1056, 8, 6], [1084, 9, 6], [1110, 17, 6], [1160, 14, 5], [1225, 10, 4], [1270, .7, .7]], PAMOR); G.pel('palang', [[-20, 1072, 6], [20, 1072, 6], [22, 1086, 4], [-22, 1086, 4]], 11, PAMOR, { b: 4 });
  [-1, 1].forEach(s => { const L = licin([[0, 1078], [s * 36, 1088], [s * 60, 1116], [s * 58, 1156], [s * 50, 1200], [s * 58, 1236]], 4); G.pel('cabang' + (s > 0 ? 'r' : 'l'), pita(L, u => Math.max(1.2, 15 - 4 * u - Math.max(0, u - .55) * 22)), 8, PAMOR, { b: 3 }); G.pel('duri' + (s > 0 ? 'r' : 'l'), [[s * 58, 1100], [s * 78, 1108, 2], [s * 62, 1122]], 6, PAMOR, { b: 2 }); });
  G.ul('ukir', 'torus(.0158,.0018,segs=20)', [880, 896, 912, 928].map(z => [0, 0, z]), KUNINGAN); lilit(G, -56, 56, 9, 16.4, 16.4, MERAHTUA, 1.6); G.kiri(0, 0, -300);
});
/* Kerambit: pisau kecil melengkung seperti cakar harimau, gagang tanduk/kayu lengkung dengan lubang jari di pangkal. P 180 */
buat('kerambit', tajam('Kerambit', 'kerambit Minangkabau', 1800, .21), G => {
  const L = licin([[1, 36], [-2, 66], [3, 92], [22, 114], [50, 126], [72, 122]], 5); G.pel('bilah', pita(L, u => Math.max(1.4, 24 - 22 * u ** 1.35)), 5, BAJA, { b: 2.2 }); G.pel('garis_mata', pita(L.slice(2, -4).map(([d, z]) => [d + 3, z - 4]), u => 5 - 3 * u), 4.4, CAT('#c9ced1', .3, .4), { b: .4 });
  G.pel('gagang', pita(licin([[0, 48], [1, 20], [4, -8], [0, -36], [-6, -52]], 4), u => 26 + 4 * Math.sin(u * 7) + (u > .8 ? 10 : 0)), 20, TANDUK, { b: 7, n: 3 }); G.K.add('gelang_jari', `torus(.0155,.0062,segs=22) | rot(0,90,0) | move${P3(0, -8, -60)}`, TANDUK); G.lihat(-83); simpai(G, 'selut', 40, 13.4, 10, KUNINGAN); G.ul('paku', 'cyl(.0028,.0212,segs=8,axis=x)', [[0, 2, 22], [0, 4, -14]], KUNINGAN);
});
/* Sikin panjang Aceh: bilah lurus panjang sejajar bermata satu, mahkota kuningan bertingkat di pangkal, gagang tanduk yang menekuk ke depan dan membelah seperti mulut terbuka. P 740 */
buat('pedang-panjang-aceh', tajam('Pedang panjang Aceh', 'sikin panjang (peudeueng)', 1870, .74), G => {
  bilah(G, [[13, 60], [14, 620, 300], [8, 646, 20], [-13, 664, 2], [-14, 60]], 6, PAMOR); alur(G, 80, 600, 2.4, 6.6, GELAP, -7);
  G.pel('mahkota', [[-15, 44, 3], [15, 44, 3], [17, 58, 3], [12, 62], [15, 78, 2], [7, 72], [0, 88, 2], [-7, 72], [-15, 78, 2], [-12, 62], [-17, 58, 3]], 15, KUNINGAN, { b: 3 }); simpai(G, 'selut', 34, 13.5, 11, KUNINGAN);
  G.pel('gagang', pita(licin([[0, 38], [-1, 6], [2, -26], [14, -52]], 4), u => 25 + 6 * u), 23, TANDUK, { b: 8, n: 3 });
  // mulut terbelah: rahang depan pendek, rahang belakang panjang
  G.pel('rahang_depan', [[4, -40, 6], [26, -36, 6], [62, -48, 4], [60, -58, 5], [34, -60, 10], [12, -62, 6]], 23, TANDUK, { b: 7, n: 3 }); G.pel('rahang_belakang', [[-6, -38, 8], [16, -56, 6], [40, -84, 4], [32, -94, 5], [8, -88, 12], [-10, -64, 14]], 23, TANDUK, { b: 7, n: 3 }); G.poros('hias', 4, 23.8, 0, 6, -48, KUNINGAN, 12);
});
/* Balato Nias: bilah bermata satu yang melebar ke ujung lalu memotong miring, selut kuningan bergaris panjang, gagang kayu berujung kepala lasara (moncong terbuka, taring, tanduk). P 680 */
buat('pedang-kepala-naga-nias', tajam('Pedang kepala naga Nias', 'balato Nias', 1880, .66), G => {
  bilah(G, [[14, 74], [15, 300, 200], [25, 480, 120], [22, 516, 30], [-20, 566, 3], [-16, 480, 60], [-13, 74]], 7, PAMOR); alur(G, 96, 460, 2.4, 7.6, GELAP, -7);
  G.pel('selut', [[-16, 26, 4], [16, 26, 4], [15, 84, 5], [-15, 84, 5]], 22, KUNINGAN, { b: 7, n: 2 }); [32, 44, 56, 68].forEach((z, i) => G.kot('selut_garis' + i, 24, [-17, 17], [z, z + 5], KUNINGAN, { b: 7 })); G.pel('gagang', pita(licin([[0, 34], [-1, 0], [2, -40], [10, -64]], 4), u => 27 + 6 * u), 25, KAYUTUA, { b: 8, n: 3 });
  G.pel('moncong_atas', [[-8, -58, 6], [28, -48, 10], [72, -36, 4], [80, -44, 5], [66, -56, 8], [36, -64, 6], [6, -78, 6]], 27, KAYUTUA, { b: 7, n: 3 }); G.pel('moncong_bawah', [[-8, -58, 10], [8, -70, 5], [40, -74, 8], [68, -72, 4], [66, -84, 6], [30, -98, 14], [-4, -92, 14], [-16, -74, 10]], 26, KAYUTUA, { b: 7, n: 3 });
  G.ul('mata', 'sphere(.0052,segs=10)', [-1, 1].map(s => [s * 12.6, 26, -56]), GADING); [[50, -58, -1], [62, -56, -1], [44, -72, 1], [58, -72, 1]].forEach(([d, z, a], i) => G.ul('taring' + i, `cone(.0028,.0004,.012,segs=8) | rot(${a < 0 ? 180 : 0},0,0)`, [[-8, d, z], [8, d, z]], GADING)); G.pel('jambul', [[-10, -52, 6], [-26, -58, 4], [-44, -84, 3], [-26, -80, 6], [-12, -78, 6]], 10, KAYUTUA, { b: 3 });
});
/* Wedhung: pisau keraton pendek lebar, punggung lurus dan mata berbentuk S yang menggembung dekat ujung, gagang kecil bersegi tanpa pelindung. P 330 */
buat('wedhung', tajam('Wedhung', 'wedhung keraton Jawa', 1850, .33), G => {
  bilah(G, [[8, 48, 3], [14, 62, 10], [26, 100, 40], [27, 140, 50], [36, 190, 60], [30, 232, 40], [-20, 278, 2], [-20, 62, 4], [-8, 48, 3]], 7, PAMOR); alur(G, 70, 240, 2.2, 7.8, GELAP, -12, 'alur1'); alur(G, 78, 215, 1.8, 7.8, GELAP, -4, 'alur2');
  tegak(G, 'leher', [[8, 34], [9.5, 40], [9.5, 48], [7, 54]], KUNINGAN, { seg: 16 }); tegak(G, 'gagang', [[7, -54], [11, -50], [13, -20], [10.5, 20], [9, 36]], WALNUT, { seg: 6 }); simpai(G, 'selut', 26, 10, 9, KUNINGAN);
});
/* Cabang (tekpi): tongkat besi bersegi dengan dua cabang samping melengkung keluar, gagang berlilit kain, dipakai berpasangan. P 460 */
buat('cabang', tajam('Cabang', 'cabang/tekpi', 1700, .47), G => {
  tegak(G, 'tongkat', [[3, -78], [8.5, -72], [9, 60], [8, 200], [5.5, 380], [2, 392]], BESITUA, { seg: 8 }); G.bola('kepala', 13, 13, 11, 0, 0, -74, BESITUA, 14); tegak(G, 'kain', [[13, -60], [14.5, -50], [14.5, 42], [13, 50]], MERAHTUA, { seg: 18 }); lilit(G, -52, 44, 11, 14.8, 14.8, KRIM_TALI, 1.8);
  [-1, 1].forEach(s => G.pip('sayap' + (s > 0 ? 'r' : 'l'), lentur([[0, 0, 60], [0, s * 30, 62], [0, s * 54, 84], [0, s * 58, 116], [0, s * 70, 142]], 4), 5.2, BESITUA)); [-1, 1].forEach(s => G.bola('ujung' + (s > 0 ? 'r' : 'l'), 6.4, 6.4, 6.4, 0, s * 70, 143, BESITUA, 10)); G.bola('simpul', 14, 14, 10, 0, 0, 61, BESITUA, 14);
});
/* Salawaku Maluku: perisai kayu hitam sempit berpinggang, melebar di atas dan bawah, punggung tengah menonjol, tatahan kerang putih, pegangan kayu di belakang. T 900 L 150 */
buat('perisai-salawaku', { nama: 'Perisai salawaku Maluku', kelompok: TAJAM, acuan: 'salawaku', tahun: 1800, t: .9, l: .15 }, G => {
  const lebar = z => 36 + 39 * Math.min(1, Math.abs(z) / 430) ** 1.5 - (z < 0 ? 7 * Math.min(1, -z / 430) : 0), lengk = z => 52 - 70 * (z / 450) ** 2, N = 18, A = busurZ(-450, 450, N), H = CAT('#33302e', .5);
  const irisan = (z, k = 0) => { const w = lebar(z) - k, y = lengk(z); return [[-w, y - 12 + k], [-w * .55, y + 5 + k], [0, y + 14 + k], [w * .55, y + 5 + k], [w, y - 12 + k], [w, y - 20], [0, y - 4], [-w, y - 20]]; };
  G.lihat(-450); G.jarak(-40, 70); G.K.add('papan', `loft([${A.map(z => `(${m(z)},[${irisan(z).map(([x, y]) => `(${m(x)},${m(-y)})`).join(',')}])`).join(',')}])`, H);
  // tatahan kerang: deret wajik di tengah + titik di kedua tepi
  const T = [-400, -340, -280, -215, -150, 150, 215, 280, 340, 400], miring = z => (Math.atan((-140 * z) / 450 ** 2) * 180) / Math.PI; G.ul('wajik', 'box(.022,.004,.022) | rot(0,45,0)', T.map(z => [0, lengk(z) + 13, z]), KERANG, T.map(z => [f(miring(z)), 0, 0]));
  [-1, 1].forEach(s => { const U = busurZ(-420, 420, 20); G.ul('titik' + (s > 0 ? 'r' : 'l'), 'cyl(.0055,.005,segs=10,axis=y)', U.map(z => [s * lebar(z) * .68, lengk(z) + 1.5, z]), KERANG, U.map(z => [f(miring(z)), 0, f(s * 22)])); }); [-1, 1].forEach(s => G.ul('garis' + (s > 0 ? 'r' : 'l'), 'box(.052,.005,.006)', [[0, lengk(s * 100) + 9, s * 100], [0, lengk(s * 120) + 9, s * 120]], KERANG));
  G.pip('pegangan', lentur([[0, 42, 80], [0, 4, 56], [0, -4, 0], [0, 4, -56], [0, 42, -80]], 4), 9.5, KAYUTUA, 10); G.pusat(-4, 0);
});
/* Sewar: pisau Sumatra ramping dengan bilah melengkung ganda, pelindung tanduk kecil, gagang tipis panjang berujung lengkung seperti kepala burung. P 310 */
buat('sewar', tajam('Sewar', 'sewar Sumatra', 1850, .31), G => {
  const L = licin([[0, 48], [-3, 90], [2, 140], [14, 190], [34, 236]], 5); G.pel('bilah', pita(L, u => Math.max(1.2, 20 - 6 * u - Math.max(0, u - .6) * 32)), 5.5, PAMOR, { b: 2.4 }); G.pel('pelindung', [[-15, 40, 4], [15, 40, 4], [13, 52, 5], [-13, 52, 5]], 17, TANDUK, { b: 5, n: 2 }); simpai(G, 'selut', 32, 10, 9, KUNINGAN);
  G.pel('gagang', pita(licin([[0, 40], [-1, 8], [0, -24], [10, -48], [30, -60]], 4), u => 18 + 7 * Math.sin(u * 3.1)), 18, TANDUK, { b: 6, n: 3 }); G.pel('kepala', [[18, -44, 4], [36, -48, 5], [54, -64, 2], [36, -66, 5], [22, -68, 6]], 16, TANDUK, { b: 5, n: 2 }); [-18, -6, 6].forEach((z, i) => simpai(G, 'cincin' + i, z, 12.4, 6, KUNINGAN));
});
/* Tumbuk lada: bilah lebih lurus dan lebar bermata satu, gagang gading tebal yang menekuk tajam dengan kepala membulat berukir seperti alu. P 300 */
buat('tumbuk-lada', tajam('Tumbuk lada', 'tumbuk lada Melayu', 1850, .28), G => {
  bilah(G, [[12, 42], [13, 120, 200], [11, 170, 80], [-6, 226, 2], [-13, 160, 160], [-12, 42]], 6.5, PAMOR); alur(G, 60, 180, 2.2, 7.2, GELAP, -5); G.pel('selut', [[-14, 30, 3], [14, 30, 3], [14, 50, 4], [-14, 50, 4]], 20, KUNINGAN, { b: 6, n: 2 }); G.kot('selut_garis', 22, [-15, 15], [37, 42], KUNINGAN, { b: 6 });
  G.pel('gagang', pita(licin([[0, 34], [0, 8], [2, -18], [12, -38]], 4), u => 23 + 12 * u), 24, GADING, { b: 8, n: 3 }); G.pel('kepala', [[-8, -30, 10], [20, -14, 12], [46, -22, 14], [54, -44, 14], [36, -66, 16], [4, -66, 16], [-10, -48, 12]], 32, GADING, { b: 11, n: 3 }); [[16, -28], [28, -40], [18, -52]].forEach(([d, z], i) => G.poros('ukir' + i, 6 - i, 33, 0, d, z, CAT('#b39d70', .6), 12));
});
/* Surik Timor: bilah bermata satu lebar di pangkal lalu menyempit lurus ke ujung, gagang tanduk kerbau berukir mata, untaian rambut kuda di kepala gagang dan di selutnya. P 720 */
buat('pedang-rambut-kuda-timor', tajam('Pedang berambut kuda Timor', 'surik Timor', 1850, .78), G => {
  bilah(G, [[24, 62], [22, 200, 200], [12, 540, 200], [-12, 636, 3], [-16, 62]], 7.5, PAMOR); alur(G, 84, 480, 2.4, 8, GELAP, -9); simpai(G, 'selut', 34, 15, 26, PERAK); simpai(G, 'selut2', 28, 16, 8, KUNINGAN);
  G.pel('gagang', [[14, 32, 4], [13, -10, 60], [18, -42, 14], [40, -66, 8], [30, -84, 8], [-8, -80, 14], [-20, -52, 20], [-13, -10, 60], [-14, 32, 4]], 25, TANDUK, { b: 9, n: 3 }); G.poros('mata_luar', 9, 26, 0, 8, -58, PERAK, 18); G.poros('mata_dalam', 4.4, 27.4, 0, 8, -58, HITAM, 14);
  // rambut kuda: kerucut kecil bertumpuk menjuntai
  G.ul('rambut', 'cone(.0052,.0014,.072,segs=6) | rot(180,0,0) | move(0,0,-.034)', [[-9, 2, -80], [0, 12, -82], [9, 2, -80], [-6, -9, -78], [6, -9, -78], [0, 0, -82], [-7, 20, -80], [7, 20, -80]], RAMBUT, [[0, 14, 0], [10, 0, 0], [0, -14, 0], [-14, 8, 0], [-14, -8, 0], [0, 0, 0], [18, 8, 0], [18, -8, 0]]); G.lihat(-152);
  G.ul('rambut_selut', 'cone(.004,.001,.05,segs=6) | rot(180,0,0) | move(0,0,-.024)', Array.from({ length: 8 }, (_, i) => [14 * Math.sin(i * .785), 14 * Math.cos(i * .785), 30]), MERAHTUA, Array.from({ length: 8 }, (_, i) => [f(18 * Math.cos(i * .785)), f(-18 * Math.sin(i * .785)), 0]));
});
function busurZ(a, b, n) { return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n); }

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-21.mjs', ASET);
