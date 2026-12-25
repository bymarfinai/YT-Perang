// Kit alutsista: senjata infanteri gelombang 2, bagian 20 = senjata tajam & kuno dari berbagai negara + alat bersama rombongan -20…-29.
// Lanjutannya: -21 tajam Nusantara & Asia · -22 api awal · -23 kokang · -24 semiotomatis & gentel · -25/-26/-27 senapan serbu · -28 runduk · -29 antimateriel & antitank.
// Properti visual untuk animasi: hanya bentuk luar dan bagian yang bergerak. Tanpa merek, tulisan, atau lambang.
// Aturan titik pegang ada di kepala kit-alut-senjata.mjs. Senjata tajam: gagang searah z, tengah genggaman di (0, 0), bilah ke atas, mata bilah ke depan (+d).
// Pakai: node tools/forma/kit-alut-senjata-20.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → node tools/forma/ringkas-glb.mjs <kunci…>
import { CAT, HITAM, KULIT, TALI, M, hex, tulis } from './alat-perang.mjs';
import { pabrik, lentur, kecil, BIRU, GELAP, BAJA, KUNINGAN, WALNUT, BIRCH, MERAHKAYU, KAYUTUA } from './kit-alut-senjata.mjs';
import { tegak, bilah, lilit, m, P3 } from './kit-alut-senjata-alat.mjs';

/* =====================================================================================================
   0. ALAT BERSAMA (milimeter; d = depan/mata bilah, z = atas, x = kanan)
   ===================================================================================================== */
export const TAJAM = 'Senjata tajam & kuno', f = n => +(+n).toFixed(5);
export const KRIM_TALI = CAT('#d6cdb4', .85);
export const PERUNGGU = CAT('#a07c42', .4, .5), BESITUA = CAT('#70747a', .5, .35), GADING = CAT('#ddd0ae', .5), TANDUK = CAT('#3b3029', .45), MERAHTUA = CAT('#8f2f27', .75), KAYUABU = M('oak', hex('#b58a55'), .6), ROTAN = CAT('#c79d5c', .75), OBSIDIAN = CAT('#33363c', .2, .1), RAMBUT = CAT('#2f2824', .95);
export const tajam = (nama, acuan, tahun, t, lain = {}) => ({ nama, kelompok: TAJAM, acuan, tahun, t, ...lain });
/** siluet dari dua garis tepi: tepi(u) = [d punggung, d mata], u 0…1 dari z0 ke z1 */
export const duaTepi = (z0, z1, n, tepi, ujung) => {
  const T = Array.from({ length: n + 1 }, (_, i) => i / n), z = u => z0 + (z1 - z0) * u;
  return [...T.map(u => [tepi(u)[1], z(u)]), ...(ujung ? [ujung] : []), ...T.slice().reverse().map(u => [tepi(u)[0], z(u)])];
};
/** pita mengikuti garis tengah [[d, z], …] dengan tebal(u): busur, gagang lengkung, bumerang */
export const pita = (garis, tebal) => {
  const L = garis.length, sisi = k => garis.map((p, i) => { const a = garis[Math.max(0, i - 1)], c = garis[Math.min(L - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, t = (tebal(i / (L - 1)) / 2) * k; return [p[0] + ((c[1] - a[1]) / l) * t, p[1] - ((c[0] - a[0]) / l) * t]; });
  return [...sisi(1), ...sisi(-1).reverse()];
};
/** titik halus di bidang (d, z) */
export const licin = (pts, n = 4) => lentur(pts.map(([d, z]) => [0, d, z]), n).map(p => [p[1], p[2]]);
/** bilah bermata dua: irisan belah ketupat [[z, setengah lebar, setengah tebal, geser d?], …] */
export const duaMata = (G, st, bahan = BAJA, nama = 'bilah') => { G.lihat(st[0][0]); G.jarak(...st.flatMap(([, w, , g = 0]) => [g - w, g + w])); G.K.add(nama, `loft([${st.map(([z, w, t, g = 0]) => `(${m(z)},[(${m(-t)},${m(-g)}),(0,${m(-w - g)}),(${m(t)},${m(-g)}),(0,${m(w - g)})])`).join(',')}])`, bahan); };
/** alur gelap tipis di tengah bilah (kedua muka) */
export const alur = (G, z0, z1, w, t, bahan = GELAP, d = 0, nama = 'alur') => G.pel(nama, [[d - w, z0, w], [d + w, z0, w], [d + w * .7, z1, w], [d - w * .7, z1, w]], t, bahan, { b: .4 });
/** gelang bubut kecil di batang */
export const simpai = (G, id, z, r, t = 12, bahan = KUNINGAN, seg = 18) => tegak(G, id, [[r, z], [r + 1.6, z + 2], [r + 1.6, z + t - 2], [r, z + t]], bahan, { seg });
/** gagang lonjong: siluet samping (d) × lebar w (x) */
export const gagang = (G, z0, z1, a, w, bahan, { cekung = 2, b = 9, nama = 'gagang' } = {}) => G.pel(nama, [[a, z1, 3], [a - cekung, (z0 + z1) / 2, 200], [a, z0, 5], [-a, z0, 5], [-a + cekung, (z0 + z1) / 2, 200], [-a, z1, 3]], w, bahan, { b, n: 3 });
/** gelang ulir lonjong (lilitan gagang) */
export { tegak, bilah, lilit, m, P3 };

const ASET = {};
export const DATA = {};
const buat = pabrik(ASET, DATA);

/* =====================================================================================================
   1. ZAMAN KUNO & TOMBAK PANJANG
   ===================================================================================================== */
/* Helm Korintus: kubah perunggu menutup muka, lubang mata almond, pelindung hidung, celah tegak di mulut, jambul rambut kuda merah memanjang. T 420 dengan jambul */
buat('helm-tertutup-yunani', { nama: 'Helm tertutup Yunani kuno', kelompok: TAJAM, acuan: 'helm Korintus', tahun: -500, tanah: true, t: .38 }, G => {
  const luar = [[104, 0], [112, 20], [112, 70], [118, 130], [116, 180], [98, 232], [60, 266], [0, 278]], bubut = (p, k) => `revolve([(0,${m(p[0][1] - k)}),${p.map(([r, z]) => `(${m(Math.max(0, r - k))},${m(z - (z ? k : k))})`).join(',')}],segs=40)`;
  const cungkil = p => `extrude2d([${p.map(([x, z]) => `(${m(x)},${m(z)})`).join(',')}], z0=.03, z1=.22) | rot(90,0,0)`, mata = s => [[8, 104], [18, 88], [46, 92], [66, 108], [48, 126], [20, 126]].map(([x, z]) => [x * s, z]);
  const P = s => (s > 0 ? mata(1) : mata(-1).reverse());
  G.lihat(0); G.jarak(-140, 150);
  G.K.add('kubah', `${bubut(luar, 0)} | cut(${bubut(luar, 6)}) | scale(.86,1.12,1) | cut(${cungkil(P(1))}) | cut(${cungkil(P(-1))}) | cut(${cungkil([[-13, -20], [13, -20], [8, 86], [-8, 86]])})`, PERUNGGU);
  G.K.add('gelap', 'sphere(1,segs=24) | scale(.086,.115,.12) | move(0,0,.125)', HITAM); G.K.add('gelang', `torus(.1165,.004,segs=36) | scale(.86,1.12,1) | move(0,0,.176)`, KUNINGAN);
  G.pel('hidung', [[126, 148, 5], [140, 118, 10], [138, 70, 4], [128, 66, 3], [120, 110]], 13, PERUNGGU, { b: 3 });
  // jambul: alas logam mengikuti punggung kubah, rambut kuda berdiri di atasnya
  const L = [[128, 172], [118, 224], [78, 268], [20, 290], [-40, 286], [-92, 254], [-124, 196], [-140, 126]]; G.pel('jambul_alas', pita(licin(L, 2), () => 46), 20, KUNINGAN, { b: 3 });
  G.pel('jambul', [...licin(L, 2), ...licin([[-196, 90], [-186, 210], [-126, 318], [-44, 372], [34, 376], [106, 342], [150, 276], [164, 200]], 2)], 26, MERAHTUA, { b: 9, n: 2 });
});
/* Sarissa: tombak raksasa dua batang disambung selongsong besi di tengah, mata daun kecil, tapak lancip besar bersirip sebagai pemberat. P 5800, dipegang di seperempat belakang */
buat('tombak-raksasa-makedonia', tajam('Tombak raksasa Makedonia', 'sarissa', -335, 6.1), G => {
  tegak(G, 'batang', [[18, -1000], [19, 0], [18, 1300], [15.5, 4200], [14, 4330]], KAYUABU, { seg: 14 }); tegak(G, 'sambungan', [[20, 1220], [23, 1226], [23, 1394], [20, 1400]], BESITUA, { seg: 18 });
  duaMata(G, [[-1460, 1, 1], [-1330, 20, 20], [-1200, 14, 14]], BESITUA, 'tapak'); [0, 1].forEach(i => G.K.add('tapak_sirip' + i, `box(.05,.005,.17) | rot(0,0,${45 + i * 90}) | move(0,0,-1.29)`, BESITUA)); tegak(G, 'tapak_leher', [[14, -1210], [21, -1200], [21, -1000], [19, -985]], BESITUA, { seg: 14 });
  tegak(G, 'leher', [[16, 4310], [17, 4320], [10, 4420], [8, 4430]], BESITUA, { seg: 12 }); duaMata(G, [[4390, 6, 6], [4450, 24, 7], [4500, 22, 5], [4640, 1, 1]], BAJA); lilit(G, -70, 70, 12, 19.6, 19.6, KULIT, 2.4); G.kiri(0, 0, 700);
});
/* Tombak pike abad ke-17: batang tunggal 4,9 m, mata wajik kecil dengan dua sengkang besi panjang di sisi batang, tapak logam sederhana */
buat('tombak-panjang-infanteri', tajam('Tombak panjang infanteri', 'pike abad ke-17', 1640, 4.9), G => {
  tegak(G, 'batang', [[15, -1200], [18, -900], [19, 200], [15, 3480]], WALNUT, { seg: 14 }); tegak(G, 'tapak', [[4, -1260], [12, -1240], [17.5, -1180], [17.5, -1130]], BESITUA, { seg: 14 });
  duaMata(G, [[3440, 9, 9], [3480, 14, 11], [3520, 24, 8], [3640, .8, .8]], BAJA); tegak(G, 'leher', [[16, 3380], [16, 3440], [10, 3485]], BESITUA, { seg: 14 }); [-1, 1].forEach(s => G.pel('sengkang' + (s > 0 ? 'r' : 'l'), [[-6, 2900, 3], [6, 2900, 3], [6, 3440], [-6, 3440]], 4, BESITUA, { x: s * 16, b: 1 }));
  G.ul('paku', 'cyl(.0035,.040,segs=8,axis=x)', [2930, 3060, 3190, 3320].map(z => [0, 0, z]), BAJA); G.pel('kain', [[-19, -80, 3], [19, -80, 3], [19, 260, 3], [-19, 260, 3]], 39, MERAHTUA, { b: 14, n: 3 }); G.kiri(0, 0, 600);
});

/* =====================================================================================================
   2. EROPA
   ===================================================================================================== */
/* Falchion: bilah pendek bermata satu yang MELEBAR ke ujung seperti golok, punggung cekung dekat ujung, pelindung silang lurus, kepala roda. P 900 */
buat('pedang-golok-ksatria', tajam('Pedang golok ksatria', 'falchion', 1270, .9), G => {
  bilah(G, [[20, 52], [22, 300, 200], [38, 560, 90], [36, 690, 60], [8, 776, 4], [-14, 740, 40], [-26, 640, 30], [-20, 560, 60], [-21, 52]], 7); alur(G, 70, 520, 4, 7.6, GELAP, -8);
  G.pel('pelindung', [[-92, 34, 5], [-84, 50, 6], [84, 50, 6], [92, 34, 5], [84, 30, 6], [-84, 30, 6]], 18, BESITUA, { b: 5, n: 2 }); gagang(G, -64, 34, 14, 25, KULIT); lilit(G, -50, 24, 8, 14.6, 12.8, TALI, 1.8);
  G.poros('kepala', 27, 15, 0, 0, -88, BESITUA, 26); G.poros('kepala_tengah', 14, 22, 0, 0, -88, BESITUA, 20); G.kot('kepala_leher', 16, [-10, 10], [-68, -60], BESITUA);
});
/* Claymore: pedang dua tangan dengan pelindung silang menurun ke arah bilah yang berujung cincin empat kelopak, gagang panjang bungkus kulit, kepala bulat berpaku. P 1400 */
buat('pedang-dua-tangan-skotlandia', tajam('Pedang dua tangan Skotlandia', 'claymore', 1500, 1.4), G => {
  duaMata(G, [[60, 25, 4.8], [500, 23, 4.2], [980, 17, 3.2], [1070, .8, .6]]); alur(G, 80, 480, 4, 9);
  [-1, 1].forEach(s => { G.pel('lengan' + (s > 0 ? 'r' : 'l'), [[0, 40, 4], [s * 60, 62, 20], [s * 128, 96, 6], [s * 124, 110, 6], [s * 60, 80, 20], [0, 66, 4]], 15, BESITUA, { b: 4, n: 2 }); G.K.ulang('kelopak' + (s > 0 ? 'r' : 'l'), 'torus(.0085,.0032,segs=12) | rot(0,90,0)', [[0, 14], [14, 0], [0, -14], [-14, 0]].map(([a, b]) => [0, f(-(s * 142 + a * .8) / 1e3), f((117 + b * .8) / 1e3)]), BESITUA); });
  G.jarak(-160, 160); G.pel('lidah', [[-14, 44, 3], [14, 44, 3], [10, 104, 8], [0, 122, 4], [-10, 104, 8]], 12, BESITUA, { b: 4 }); tegak(G, 'gagang', [[13, -262], [14.5, -180], [17, -120], [14.5, -60], [16, 0], [13.5, 44]], KULIT, { seg: 18 }); lilit(G, -246, 30, 22, 16, 16, TALI, 1.5);
  G.bola('kepala', 25, 25, 25, 0, 0, -284, BESITUA, 20); tegak(G, 'kepala_paku', [[4, -318], [7, -312], [5, -304]], BESITUA, { seg: 10 }); G.kiri(0, 0, -170);
});
/* Kapak perang berkuda: tangkai besi ramping, mata kapak bulan sabit di depan, taring lancip melengkung di belakang, ujung tombak pendek. P 720 */
buat('kapak-perang-berkuda', tajam('Kapak perang berkuda', 'kapak kavaleri abad ke-16', 1550, .72), G => {
  tegak(G, 'tangkai', [[10, -150], [11, -60], [10, 60], [9, 440]], BESITUA, { seg: 14 }); gagang(G, -96, 70, 15, 28, KULIT, { cekung: 1 }); lilit(G, -84, 58, 12, 15.6, 14.4, TALI, 1.7); [-108, 74].forEach((z, i) => simpai(G, 'cakram' + i, z, 22, 7, BESITUA)); G.bola('pangkal', 14, 14, 14, 0, 0, -150, BESITUA, 16);
  bilah(G, [[4, 392], [40, 384, 30], [92, 326, 6], [112, 392, 90], [92, 470, 6], [42, 420, 30], [4, 414]], 11, BAJA); G.pel('taring', [[-4, 388], [-52, 392, 40], [-112, 350, 3], [-60, 422, 40], [-4, 422]], 13, BAJA, { b: 5, n: 2 }); G.kot('rumah', 26, [-16, 16], [376, 434], BESITUA, { b: 5 }); duaMata(G, [[430, 9, 9], [450, 10, 10], [560, .8, .8]], BAJA, 'ujung');
  [[56, 384], [56, 412]].forEach(([d, z], i) => G.poros('lubang' + i, 4, 11.6, 0, d + 6, z + 2, HITAM, 10)); G.strip('kait_sabuk', [[-12, 372], [-22, 330, 6], [-20, 250]], 4, 9, BESITUA);
});
/* Gada bersirip: kepala tujuh sirip baja bersudut di atas tangkai besi, dua cakram pembatas genggaman, puncak lancip kecil. P 640 */
buat('gada-bersirip', tajam('Gada bersirip', 'flanged mace', 1480, .64), G => {
  tegak(G, 'tangkai', [[11, -130], [12, 70], [10, 80], [10, 330], [16, 340], [16, 440], [9, 456], [3, 486], [0, 490]], BESITUA, { seg: 16 }); G.K.ulang('sirip', `extrude2d([(.012,.330),(.030,.336),(.058,.384),(.042,.440),(.012,.452)], z0=-.0028, z1=.0028) | rot(90,0,0)`, Array.from({ length: 7 }, () => [0, 0, 0]), BAJA, Array.from({ length: 7 }, (_, i) => [0, 0, (i * 360) / 7])); G.jarak(-58, 58);
  gagang(G, -92, 66, 15, 29, KULIT, { cekung: 1 }); lilit(G, -82, 56, 12, 15.6, 15, KUNINGAN, 1.5); [-106, 70].forEach((z, i) => simpai(G, 'cakram' + i, z, 24, 8, BESITUA)); G.bola('pangkal', 17, 17, 14, 0, 0, -132, BESITUA, 16); [200, 262].forEach((z, i) => simpai(G, 'ruas' + i, z, 10.5, 9, BESITUA));
});
/* Pedang pelaut (cutlass): bilah pendek lebar agak lengkung, pelindung tangan pelat besi berbentuk angka delapan, gagang kayu/besi hitam. P 720 */
buat('pedang-pendek-pelaut', tajam('Pedang pendek pelaut', 'cutlass angkatan laut 1804', 1804, .84), G => {
  bilah(G, duaTepi(48, 740, 10, u => [-19 - 14 * u ** 2, 19 - 14 * u ** 2 - 150 * Math.max(0, u - .8) ** 1.1], [-31, 756]), 7); alur(G, 80, 560, 3.5, 7.6, GELAP, -8);
  G.K.add('cakram', `cyl(.046,.0035,segs=30) | add(cyl(.040,.0035,segs=30) | move(0,-.056,0)) | move(0,-.012,.046)`, GELAP); G.jarak(-34, 108); G.pel('busur_tangan', pita(licin([[96, 44], [92, 0], [70, -48], [30, -74], [-4, -80]], 3), () => 6), 30, GELAP, { b: 2 });
  tegak(G, 'gagang', [[13, -74], [15, -60], [14, 0], [15, 34], [13, 44]], GELAP, { seg: 18 }); lilit(G, -58, 30, 9, 15, 15, HITAM, 1.8); G.bola('kepala', 16, 17, 10, 0, 0, -78, GELAP, 16);
});
/* Stiletto: belati tusuk ramping bersegi tiga tanpa mata, pelindung dan kepala berbentuk bola baja kecil. P 300 */
buat('belati-jarum-italia', tajam('Belati jarum Italia', 'stiletto abad ke-16', 1580, .3), G => {
  G.K.add('bilah', `loft([${[[46, 7.5], [60, 6.5], [150, 4.6], [226, .7]].map(([z, r]) => `(${m(z)},[${[90, 210, 330].map(a => `(${m(r * Math.cos((a * Math.PI) / 180))},${m(r * Math.sin((a * Math.PI) / 180))})`).join(',')}])`).join(',')}])`, BAJA); tegak(G, 'pangkal', [[8, 34], [9.5, 40], [7, 48], [8, 54], [5, 60]], BAJA, { seg: 14 });
  G.pip('silang', [[0, -30, 34], [0, 30, 34]], 4, BAJA); [-34, 34].forEach((d, i) => G.bola('bola' + i, 8, 8, 8, 0, d, 34, BAJA, 14)); tegak(G, 'gagang', [[8, -48], [11.5, -30], [13, -8], [11.5, 14], [8, 30]], BESITUA, { seg: 16 }); [-36, -8, 18].forEach((z, i) => simpai(G, 'ruas' + i, z, 11.6 + (i === 1 ? 1.2 : -.2), 4, BAJA)); G.bola('kepala', 12, 12, 12, 0, 0, -58, BAJA, 16);
});
/* Bayonet jarum: selongsong pipa yang disarungkan ke moncong, siku menyimpang, bilah segitiga panjang berlekuk tanpa gagang. P 520 */
buat('bayonet-jarum-segitiga', tajam('Bayonet jarum segitiga', 'bayonet soket senapan batu api', 1750, .53), G => {
  G.lihat(-52); G.jarak(-15, 15); G.K.add('selongsong', `cyl(.0145,.100,segs=24) | cut(cyl(.0112,.2,segs=20)) | cut(box(.03,.007,.044) | move(0,.012,-.034)) | cut(box(.03,.007,.007) | rot(0,0,90) | move(0,-.012,.006)) | move(0,0,-.002)`, BESITUA); [-50, 40].forEach((z, i) => G.K.add('bibir' + i, `cyl(.017,.007,segs=24) | cut(cyl(.0112,.02,segs=20)) | move(0,0,${m(z + 2)})`, BESITUA));
  G.pel('siku', pita(licin([[12, 34], [26, 44], [32, 62], [33, 90]], 3), u => 13 - 3 * u), 11, BESITUA, { b: 3, n: 2 }); G.K.add('bilah', `loft([${[[84, 9.5], [120, 10], [330, 7.5], [462, 4], [476, .6]].map(([z, r]) => `(${m(z)},[${[[0, 1], [-.22, .1], [-.95, -.55], [0, -.32], [.95, -.55], [.22, .1]].map(([x, y]) => `(${m(x * r)},${m(y * r - 33)})`).join(',')}])`).join(',')}])`, BAJA); G.jarak(45);
});
/* Gada parit: tongkat kayu bubut dengan kepala dibungkus sabuk besi dan paku sol berderet, tali pergelangan. P 420 */
buat('gada-parit-17', tajam('Gada parit 1917', 'trench club Perang Dunia I', 1917, .48), G => {
  tegak(G, 'tangkai', [[13, -110], [19, -98], [15, -80], [15, 0], [14, 90], [18, 160], [27, 200], [29, 260], [27, 310], [20, 324], [0, 326]], WALNUT, { seg: 20 }); [198, 246, 292].forEach((z, i) => tegak(G, 'sabuk' + i, [[29.5, z], [31, z + 2], [31, z + 18], [29.5, z + 20]], BESITUA, { seg: 22 }));
  G.K.ulang('paku', 'cone(.0062,.002,.013,segs=8) | rot(0,90,0) | move(.0355,0,0)', [208, 256, 302].flatMap(z => Array.from({ length: 9 }, () => [0, 0, z / 1e3])), BAJA, [0, 1, 2].flatMap(i => Array.from({ length: 9 }, (_, k) => [0, 0, k * 40 + i * 20]))); G.jarak(-42, 42);
  G.ul('pasak_atas', 'sphere(.006,segs=8)', [[0, 0, 326], [12, 0, 324], [-12, 0, 324], [0, 12, 324], [0, -12, 324]], BAJA); G.pip('tali', lentur([[0, 14, -92], [6, 34, -112], [4, 40, -138], [-6, 26, -146], [-4, 8, -124], [0, -14, -92]], 4), 2.4, KULIT); lilit(G, -66, 40, 10, 15.4, 15.4, TALI, 1.6);
});
/* Busur silang berengkol: busur baja tebal, badan kayu bertatah tulang, engkol gigi bundar (cranequin) menjepit di punggung badan dengan batang bergerigi. P 720 */
buat('busur-silang-berengkol', { nama: 'Busur silang berengkol', kelompok: TAJAM, acuan: 'crossbow + cranequin abad ke-15', tahun: 1480, p: .78, l: .7 }, G => {
  G.pel('badan', [[-330, 26, 8], [-330, -10, 10], [-120, -16, 60], [60, -14, 30], [340, 4, 8], [356, 20, 6], [350, 34, 5], [120, 40], [-40, 40, 30], [-200, 34, 40]], 44, WALNUT, { b: 11, n: 3 }); G.pel('tatah_atas', [[60, 38], [346, 33], [346, 37, 2], [60, 43, 2]], 20, GADING, { b: 1 }); [-250, -170, 200, 260].forEach((d, i) => G.poros('tatah' + i, 6, 45, 0, d, 12, GADING, 12));
  G.K.add('busur', `loft([${Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1, a = Math.abs(u), y = -(332 - 96 * a ** 1.7 + (a > .9 ? 10 : 0)), h = 17 - 7 * a, t = 10 - 5 * a; return `(${m(u * 345)},[(${m(y - t)},${m(18 - h)}),(${m(y + t)},${m(18 - h)}),(${m(y + t)},${m(18 + h)}),(${m(y - t)},${m(18 + h)})])`; }).join(',')}]) | rot(90,0,90)`, BESITUA);
  G.pip('tali_busur', [[-338, 236, 22], [0, 120, 42], [338, 236, 22]], 3.2, KRIM_TALI); G.kot('ikat', 56, [316, 344], [-2, 40], TALI, { b: 7 }); G.poros('mur', 13, 26, 0, 116, 36, GADING, 20); G.strip('sanggurdi', [[350, 30], [392, 52, 20], [424, 20, 20], [392, -14, 20], [350, 6]], 7, 22, BESITUA);
  G.strip('tuas_panjang', [[70, -14], [10, -34, 20], [-150, -40, 30], [-210, -34]], 7, 10, BESITUA);
  G.poros('engkol_rumah', 42, 26, 0, -70, 72, BESITUA, 28); G.kot('engkol_batang', 13, [-190, 112], [46, 58], BAJA, { b: 1.5 }); G.ul('engkol_gigi', kecil(14, 5, 5), Array.from({ length: 26 }, (_, i) => [0, -184 + i * 10, 60]), BAJA); G.pip('r_engkol_lengan', [[14, -70, 72], [30, -70, 72], [32, -150, 104], [32, -168, 110]], 5, BESITUA); G.poros('r_engkol_kenop', 9, 40, 54, -168, 110, WALNUT, 14); G.gerak('engkol', 'x', 0, 9, [0, -70, 72]); G.strip('engkol_ikat', [[-60, 44], [-60, -22, 4], [-80, -22, 4], [-80, 44]], 5, 52, TALI);
  G.moncong(356, 40); G.kiri(0, 220, -8);
});

/* =====================================================================================================
   3. TIMUR TENGAH, INDIA, FILIPINA
   ===================================================================================================== */
/* Shamshir: bilah sangat ramping dengan lengkung dalam merata sampai ujung, pelindung silang kecil berlidah, gagang menekuk tajam ke depan, pangkal seperti kepala pistol. Tali 930 */
buat('pedang-lengkung-persia', tajam('Pedang lengkung Persia', 'shamshir', 1650, .95), G => {
  const c = u => 26 * u - 175 * u * u; bilah(G, duaTepi(50, 830, 14, u => [c(u) - 15 + 6 * u, c(u) + 15 - 8 * u - 8 * Math.max(0, u - .9) * 10 * .5], [c(1) - 6, 846]), 6.5);
  G.pel('pelindung', [[-58, 34, 4], [-52, 46, 5], [-10, 48, 4], [0, 76, 4], [10, 48, 4], [52, 46, 5], [58, 34, 4], [52, 30, 4], [10, 28, 4], [0, 6, 4], [-10, 28, 4], [-52, 30, 4]], 13, KUNINGAN, { b: 3 });
  G.pel('gagang', pita(licin([[0, 34], [-2, 0], [2, -40], [16, -66], [44, -82]], 4), u => 28 - 3 * Math.sin(u * 3) + 3 * u), 25, GADING, { b: 9, n: 3 }); G.pel('tutup', [[34, -62, 5], [60, -66, 6], [58, -98, 8], [36, -100, 8]], 27, KUNINGAN, { b: 6, n: 2 }); G.ul('paku', 'cyl(.003,.0262,segs=8,axis=x)', [[0, -1, 14], [0, 0, -28]], BAJA);
});
/* Talwar: lengkung sedang, bilah lebih lebar dengan ujung sedikit melebar, gagang besi bubut dengan CAKRAM bundar di pangkal dan pelindung pendek berujung bulat. P 920 */
buat('pedang-cakram-india', tajam('Pedang gagang cakram India', 'talwar', 1700, .92), G => {
  const c = u => 14 * u - 100 * u * u; bilah(G, duaTepi(52, 790, 12, u => [c(u) - 18 + 4 * u, c(u) + 18 - (u > .82 ? (u - .82) * 110 : 0)], [c(1) - 12, 806]), 7); alur(G, 80, 420, 3, 7.6, GELAP, -8);
  G.pel('pelindung', [[-50, 30, 8], [-44, 46, 8], [-12, 46, 5], [0, 82, 5], [12, 46, 5], [44, 46, 8], [50, 30, 8], [40, 24, 6], [0, 20], [-40, 24, 6]], 17, BESITUA, { b: 5, n: 2 }); tegak(G, 'gagang', [[9, -48], [13, -32], [17, -6], [13, 16], [11, 28]], BESITUA, { seg: 20 });
  tegak(G, 'cakram', [[12, -58], [32, -56], [35, -51], [32, -47], [10, -44]], BESITUA, { seg: 28 }); tegak(G, 'cakram_kubah', [[4, -76], [6, -70], [16, -62], [18, -56]], BESITUA, { seg: 18 }); [-30, 14].forEach((z, i) => simpai(G, 'gelang' + i, z, 13, 5, KUNINGAN)); simpai(G, 'gelang2', -8, 16.6, 5, KUNINGAN);
});

/* =====================================================================================================
   4. JEPANG
   ===================================================================================================== */
const pedangJepang = (G, { L, lebar, tebal = 7, lengkung, tsuba, gagangP, saya = 0, warna = CAT('#2c2f3a', .8) }) => {
  const z0 = gagangP * .42, c = u => -lengkung * u * u; bilah(G, duaTepi(z0 + 6, z0 + L, 12, u => [c(u) - lebar / 2, c(u) + lebar / 2 - lebar * .16 * u], [c(1) - lebar * .46, z0 + L + lebar * .9]), tebal, BAJA);
  const g = [...duaTepi(z0 + 30, z0 + L - 6, 10, u => [c(.03 + u * .96) + lebar * .2 - lebar * .1 * u, c(.03 + u * .96) + lebar * .36 - lebar * .16 * u])]; G.pel('garis_mata', g, tebal * .74, CAT('#c9ced1', .3, .4), { b: .5 });
  G.K.add('tsuba', `cyl(${m(tsuba)},.005,segs=30) | scale(.92,1,1) | move(0,0,${m(z0)})`, GELAP); G.jarak(-tsuba, tsuba); simpai(G, 'habaki', z0 + 2, lebar * .36, 16, KUNINGAN); G.pel('gagang', [[14, z0 - 3, 3], [12.5, z0 - gagangP / 2, 200], [15, z0 - gagangP, 6], [-15, z0 - gagangP, 6], [-12.5, z0 - gagangP / 2, 200], [-14, z0 - 3, 3]], 25, KRIM_TALI, { b: 9, n: 3 });
  // lilitan silang di gagang + tutup ujung
  const n = Math.round(gagangP / 22); G.ul('lilitan', `box(.0268,.0315,.006) | bevel(sharp,.002) | rot(26,0,0)`, Array.from({ length: n }, (_, i) => [0, 0, z0 - 14 - (i * (gagangP - 28)) / (n - 1)]), warna); G.ul('lilitan2', `box(.0268,.0315,.006) | bevel(sharp,.002) | rot(-26,0,0)`, Array.from({ length: n }, (_, i) => [0, 0, z0 - 14 - (i * (gagangP - 28)) / (n - 1)]), warna);
  G.pel('kashira', [[16, z0 - gagangP + 8, 3], [16, z0 - gagangP - 6, 6], [-16, z0 - gagangP - 6, 6], [-16, z0 - gagangP + 8, 3]], 27, GELAP, { b: 7, n: 2 }); G.kot('fuchi', 27, [-15.5, 15.5], [z0 - 12, z0 - 2], GELAP, { b: 6 });
};

/* Wakizashi: pendamping katana, bilah 50 cm lengkung ringan, gagang satu tangan. P 720 */
buat('pedang-pendamping-jepang', tajam('Pedang pendamping Jepang', 'wakizashi', 1600, .72), G => pedangJepang(G, { L: 500, lebar: 28, lengkung: 34, tsuba: 34, gagangP: 170, warna: CAT('#6d2a26', .8) }));
/* Tanto: belati hampir lurus tanpa lekuk, pelindung kecil, gagang kulit pari berlilit tali. P 400 */
buat('belati-jepang', tajam('Belati Jepang', 'tanto', 1550, .4), G => {
  pedangJepang(G, { L: 245, lebar: 27, lengkung: 5, tsuba: 25, gagangP: 118, warna: CAT('#22333a', .8) });
});
/* Yari silang (jumonji): mata tombak lurus panjang dengan dua cabang melengkung ke atas, batang pernis hitam-merah berlilit, tapak logam. P 2500 */
buat('tombak-silang-jepang', tajam('Tombak bilah silang Jepang', 'jumonji yari', 1580, 2.5), G => {
  const H = CAT('#33302f', .4), R = CAT('#8b2b22', .5); tegak(G, 'batang', [[14, -900], [15, -880], [15.5, 600], [15, 1210]], H, { seg: 16 }); tegak(G, 'batang_merah', [[16.6, 880], [16.8, 890], [16.4, 1180], [16, 1190]], R, { seg: 16 }); tegak(G, 'tapak', [[5, -950], [11, -940], [17, -890], [17, -820], [15, -814]], BESITUA, { seg: 14 });
  lilit(G, 890, 1180, 16, 16.8, 16.8, KRIM_TALI, 1.6); simpai(G, 'cincin', 1206, 18, 16, KUNINGAN); tegak(G, 'leher', [[14, 1216], [9, 1236], [9, 1262]], BESITUA, { seg: 14 });
  duaMata(G, [[1250, 9, 7], [1290, 15, 6], [1310, 13, 5], [1500, 11, 4], [1552, .6, .6]]); [-1, 1].forEach(s => bilah(G, [[0, 1282], [s * 40, 1284, 30], [s * 96, 1322, 3], [s * 50, 1304, 40], [0, 1308]].map(p => p), 8)); G.K.isi.filter(q => q.nama === 'bilah').forEach((q, i) => (q.nama = 'bilah' + i)); lilit(G, -60, 60, 10, 16, 16, KULIT, 1.8); G.kiri(0, 0, 420);
});
/* Yumi: busur bambu sangat tinggi yang TIDAK simetris, genggaman di sepertiga bawah, lilitan rotan putih, ujung membalik, anak panah terpasang (r_panah). T 2210 */
buat('busur-tinggi-jepang', { nama: 'Busur tinggi Jepang', kelompok: TAJAM, acuan: 'yumi', tahun: 1550, t: 2.21 }, G => {
  const H = CAT('#3a2622', .4), L = licin([[-166, -726], [-138, -690], [-92, -560], [-22, -320], [0, 0], [-8, 340], [-46, 760], [-116, 1180], [-160, 1400], [-184, 1484]], 5); G.pel('busur', pita(L, u => 25 - 13 * Math.abs(u - .38) * 1.5), 27, H, { b: 7, n: 2 });
  const di = z => { let i = L.findIndex(p => p[1] >= z); i = Math.max(1, i); const a = L[i - 1], b = L[i], t = (z - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI]; };
  const Z = [-600, -480, -360, -240, -140, 140, 260, 400, 560, 740, 920, 1100, 1260]; G.ul('rotan', 'box(.0295,.0255,.018) | bevel(sharp,.007)', Z.map(z => [0, di(z)[0], z]), ROTAN, Z.map(z => [f(di(z)[1]), 0, 0])); gagang(G, -62, 62, 15, 31, KULIT, { cekung: 0 });
  G.pip('tali_busur', [[0, -160, -714], [0, -330, 10], [0, -178, 1474]], 2.4, KRIM_TALI);
  G.lar('r_panah_batang', [[-330, 4], [560, 4]], 12, ROTAN, { x: 18, seg: 10 }); G.lar('r_panah_mata', [[556, 5], [566, 6.5], [610, .8]], 12, BAJA, { x: 18, seg: 8 }); G.K.ulang('r_panah_bulu', 'box(.0016,.13,.017) | move(0,.24,.012)', [0, 1, 2].map(() => [.018, 0, .012]), KRIM_TALI, [0, 120, 240].map(a => [0, a, 0])); G.gerak('panah', 'pz', 0, .4); G.kiri(0, -330, 10);
});

/* =====================================================================================================
   5. AFRIKA, AUSTRALIA, AMERIKA
   ===================================================================================================== */
/* Assegai lempar: batang ramping panjang, leher besi tipis panjang dengan mata daun kecil. P 1700 */
buat('lembing-lempar-afrika', tajam('Lembing lempar Afrika', 'assegai lempar (isijula)', 1800, 1.72), G => {
  tegak(G, 'batang', [[6, -760], [9, -700], [11, 0], [11.5, 480], [9, 560]], KAYUABU, { seg: 14 }); tegak(G, 'leher', [[6, 540], [5, 560], [4.5, 800], [5, 810]], BESITUA, { seg: 10 }); duaMata(G, [[796, 5, 4], [830, 17, 4.5], [860, 18, 4], [960, .7, .7]]); lilit(G, 470, 566, 12, 11.4, 11.4, TALI, 1.8); lilit(G, -44, 44, 8, 11.6, 11.6, KULIT, 1.8);
});
/* Iklwa: tombak tusuk pendek Zulu dengan mata daun SANGAT lebar panjang, batang pendek berpangkal membesar, ikatan rotan. P 1220 */
buat('tombak-tusuk-zulu', tajam('Tombak tusuk Zulu', 'iklwa', 1820, 1.22), G => {
  tegak(G, 'batang', [[17, -430], [21, -410], [18, -380], [12.5, -300], [13, 0], [13, 330], [11, 380]], KAYUTUA, { seg: 16 }); tegak(G, 'leher', [[9, 360], [7, 390], [7, 430]], BESITUA, { seg: 12 }); duaMata(G, [[418, 6, 5], [446, 17, 5.5], [520, 33, 6], [620, 32, 5], [740, 18, 3.6], [792, .8, .8]]); G.pel('tulang', [[-3, 430], [3, 430], [1.5, 750, 1], [-1.5, 750, 1]], 13, BAJA, { b: 1.4 }); lilit(G, 316, 392, 11, 13.2, 13.2, ROTAN, 2.4); lilit(G, -50, 50, 9, 13.4, 13.4, KULIT, 1.8);
});
/* Perisai Zulu (isihlangu): kulit sapi lonjong tinggi putih-bercak cokelat, dua deret sayatan tali di tengah, tongkat tegak menonjol di atas dengan ekor bulu. T 1500 L 640 */
buat('perisai-kulit-zulu', { nama: 'Perisai kulit Zulu', kelompok: TAJAM, acuan: 'isihlangu', tahun: 1850, t: 1.52, l: .64 }, G => {
  const lonjong = (a, b, n = 40, dx = 0, dz = 0) => `[${Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); return `(${m(dx + a * Math.sign(c) * Math.abs(c) ** .92)},${m(dz + b * Math.sign(s) * Math.abs(s) ** 1.06)})`; }).join(',')}]`, papan = (p, z0, z1) => `extrude2d(${p}, z0=${m(z0)}, z1=${m(z1)}) | rot(90,0,0)`;
  const PUTIH = CAT('#d9cfba', .9), COKLAT = CAT('#5a3a28', .9); G.lihat(-745); G.jarak(-30, 40); G.K.add('kulit', papan(lonjong(320, 640), 20, 32), PUTIH); G.K.add('kulit_belakang', papan(lonjong(314, 634), 14, 21), CAT('#a98a63', .9));
  [[150, 330, 105, 150], [-170, 250, 90, 175], [180, -120, 82, 190], [-150, -330, 120, 130], [-190, -60, 60, 80], [60, -470, 70, 80]].forEach(([x, z, a, b], i) => G.K.add('bercak' + i, papan(lonjong(a, b, 18, x, z), 30, 33.4), COKLAT));
  // dua deret tali kulit yang disisipkan di tengah
  G.ul('tali', 'box(.030,.005,.026) | bevel(sharp,.002)', [-1, 1].flatMap(s => Array.from({ length: 19 }, (_, i) => [s * 26, 34, -486 + i * 54])), KAYUTUA); tegak(G, 'tongkat', [[7, -745], [13, -700], [13, 720], [9, 732]], KAYUABU, { d: 6, seg: 14 }); tegak(G, 'bulu', [[11, 660], [26, 690], [30, 720], [22, 756], [6, 776]], RAMBUT, { d: 6, seg: 14 });
  G.pip('pegangan', lentur([[0, 10, 70], [0, -30, 40], [0, -34, 0], [0, -30, -40], [0, 10, -70]], 3), 8, KULIT); G.pusat(-26, 0);
});
/* Bumerang berburu: sudut lebar ±125 derajat, satu lengan lebih panjang, garis cat krem-oker. Rentang 700 */
buat('bumerang-berburu', tajam('Bumerang berburu', 'bumerang Aborigin (kylie)', 1770, .48), G => {
  const L = licin([[-14, -74], [0, 0], [26, 120], [82, 236], [178, 318], [300, 366], [404, 388]], 5); G.pel('badan', pita(L, u => 40 + 22 * Math.sin(Math.PI * Math.min(1, u * 1.05)) * 1 - 26 * Math.max(0, u - .93) * 12 - 20 * Math.max(0, .05 - u) * 14).map(p => [...p, 6]), 13, KAYUTUA, { b: 5.5, n: 2 });
  const garis = (i0, i1, geser) => pita(L.slice(i0, i1).map((p, i, a) => { const q = a[Math.min(a.length - 1, i + 1)], r = a[Math.max(0, i - 1)], l = Math.hypot(q[0] - r[0], q[1] - r[1]); return [p[0] + ((q[1] - r[1]) / l) * geser, p[1] - ((q[0] - r[0]) / l) * geser]; }), () => 5); [[8, 28, 12, KRIM_TALI], [8, 28, -12, KRIM_TALI], [10, 26, 0, CAT('#a4532c', .8)]].forEach(([a, b, g, w], i) => G.pel('garis' + i, garis(a, b, g), 13.8, w, { b: .4 })); lilit(G, -30, 34, 7, 22, 8, TALI, 2);
});
/* Macuahuitl: dayung kayu datar dengan bilah obsidian hitam berderet di kedua sisi, gagang bulat bertali. P 760 */
buat('pedang-kayu-obsidian', tajam('Pedang kayu bermata obsidian', 'macuahuitl', 1500, .8), G => {
  G.pel('papan', [[17, 88, 10], [40, 130, 20], [42, 600, 8], [34, 640, 10], [-34, 640, 10], [-42, 600, 8], [-40, 130, 20], [-17, 88, 10]], 21, WALNUT, { b: 5, n: 2 }); [-1, 1].forEach(s => G.ul('batu' + (s > 0 ? 'r' : 'l'), `loft([(-.0045,[(-.012,-.028),(.014,-.024),(.018,.02),(.010,.028),(-.012,.028)]),(0,[(-.012,-.030),(.022,-.026),(.026,.022),(.014,.030),(-.012,.030)]),(.0045,[(-.012,-.028),(.014,-.024),(.018,.02),(.010,.028),(-.012,.028)])]) | rot(90,0,90) | rot(0,0,${s > 0 ? 180 : 0})`, Array.from({ length: 7 }, (_, i) => [0, s * 44, 176 + i * 64]), OBSIDIAN)); G.jarak(-70, 70);
  tegak(G, 'gagang', [[14, -96], [19, -84], [15, -64], [14.5, 0], [15, 90]], WALNUT, { seg: 18 }); lilit(G, -56, 76, 14, 15.6, 15.6, TALI, 2.2); G.pip('tali', lentur([[0, 10, -74], [10, 34, -100], [2, 36, -132], [-10, 14, -126], [-2, -10, -74]], 4), 2.6, KULIT); G.pel('hias', [[-20, 250, 6], [0, 224, 6], [20, 250, 6], [20, 500, 6], [0, 526, 6], [-20, 500, 6]], 22, CAT('#7d3a26', .7), { b: .8 });
});
/* Tepoztopilli: tombak dengan kepala kayu lebar berbentuk tetes bertepi bilah obsidian. P 1800 */
buat('tombak-obsidian', tajam('Tombak bermata obsidian', 'tepoztopilli', 1500, 1.8), G => {
  tegak(G, 'batang', [[12, -700], [15, -690], [16, 0], [16, 760]], KAYUABU, { seg: 16 }); G.pel('kepala', [[16, 730, 8], [46, 800, 40], [58, 880, 40], [38, 1010, 40], [0, 1090, 5], [-38, 1010, 40], [-58, 880, 40], [-46, 800, 40], [-16, 730, 8]], 26, WALNUT, { b: 6, n: 2 });
  const T = [[44, 790, 22], [60, 846, 8], [59, 904, -9], [48, 962, -16], [30, 1018, -24]]; [-1, 1].forEach(s => G.ul('batu' + (s > 0 ? 'r' : 'l'), `loft([(-.004,[(-.010,-.026),(.010,-.022),(.012,.02),(-.010,.026)]),(0,[(-.010,-.028),(.018,-.024),(.020,.022),(-.010,.028)]),(.004,[(-.010,-.026),(.010,-.022),(.012,.02),(-.010,.026)])]) | rot(90,0,90) | rot(0,0,${s > 0 ? 180 : 0})`, T.map(([d, z]) => [0, s * d, z]), OBSIDIAN, T.map(([, , a]) => [s * a, 0, 0]))); G.jarak(-80, 80);
  lilit(G, 676, 744, 9, 17, 17, TALI, 2.6); lilit(G, -56, 56, 10, 16.6, 16.6, KULIT, 1.8); G.kiri(0, 0, -260);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-senjata-20.mjs', ASET);
