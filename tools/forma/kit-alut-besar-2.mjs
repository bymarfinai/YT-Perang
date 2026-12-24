// Kit alutsista: pesawat angkut militer (ruang muat berongga, pintu rampa belakang bisa dibuka; dua di antaranya juga berhidung angkat).
// Pakai: node tools/forma/kit-alut-besar-2.mjs [kunci…]   · alat keluarga: kit-alut-besar.mjs
import { Tubuh, Sayap, Sirip, pendaftar, kokpit, ruangMuat, naselProp, naselJet, kaki, roda, gondola, mesinSayap, relFlap, punggung, pucukT, pintuHidung, panesUmum, cermin, pilon, bilahAntena, ANTARA, BAWAH, ATAS, bercak, ccw, GELAP, LOGAM, PUTIH, GARIS, satukan } from './kit-alut-besar.mjs';
import { badan, kotak, silinder, bola, pipa, prismaX, sirip, deret, DUA, CAT, HITAM, KACA, tulis } from './alat-perang.mjs';
const ASET = {}, AG = 'Pesawat angkut';
export const DATA = {};
const aset = pendaftar(ASET, DATA);
const HIJAU = CAT('#59634c', .75, .05), HIJAU2 = CAT('#4b553f', .75, .05), COKLAT = CAT('#75654a', .75, .05), KELABU = CAT('#8b9498', .65, .06), KELABU2 = CAT('#79838a', .65, .06);

/** Keluarga angkut bermesin baling 1954–sekarang dengan badan gemuk, sayap di atas, gondola roda di perut (C-130) */
export function angkutHercules(K, { A, A2 = A, tambah = 0, baling = 4, muat = true, loreng = null, cat = {}, kargoIsi = {}, potong = [] }) {
  const Z = 2.75, d = tambah / 2;   // tambah = badan diperpanjang (dibagi depan-belakang sayap)
  const T = new Tubuh(K, [[-14.9 - d, .06, .06, .06, 1.9], [-14.6 - d, .62, .55, .5, 1.95], [-13.6 - d, 1.35, 1.25, 1.05, 2.1], [-12.2 - d, 1.85, 2.05, 1.6, 2.4, 2.2], [-10.6 - d, 2.13, 2.15, 2.1, Z, 2.3, 2.6], [3.2 + d, 2.13, 2.15, 2.1, Z, 2.3, 2.6], [7.4 + d, 1.8, 1.75, 1.45, 3.25, 2.3, 2.4], [11.2 + d, .95, 1.1, .75, 3.95, 2.2], [14.5 + d, .25, .38, .25, 4.6]], { seg: 24 });
  kokpit(K, T, { y0: -13.4 - d, y1: -10.8 - d, zl: 2.55, yk: -12.0 - d, yc: -11.8 - d, lebar: .62, panes: [[-13, 13, 3.62, 4.22], [16, 42, 3.6, 4.24], [46, 72, 3.5, 4.2], [76, 100, 3.5, 4.12], [14, 38, 3.0, 3.42], [42, 66, 2.95, 3.35]] });
  const part = muat ? ruangMuat(K, T, { y0: -10.5 - d, yA: 2.9 + d, yB: 6.2 + d, yC: 10.2 + d, zl: 1.05, langit: 4.0, w: 1.5, bahanPintu: A2, ...kargoIsi }) : [];
  T.lubang.push(...potong);
  if (muat) part.push(T.bukaSisi('bukaa', -10.25 - d, 2.75 + d, 1.2, 3.95, .7));
  T.buat(A, { part, warna: [['radom', ANTARA(-40, -14.05 - d), GELAP]], ...cat });
  if (loreng) loreng(T);
  T.cincin("garis", [-10.65 - d, -4.3, (potong.length ? 3.4 : 4.6) + d, 9.4 + d], { luar: .008 }); T.jendela('jendela', [-9.2 - d, -5.4, 1.2 + d], 3.2, { w: .17, h: .17 });
  T.pintu('pintu_awak', -1, -9.6 - d, 2.0, .8, 1.5); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 2.0 + d, 2.0, .95, 1.8)); bilahAntena(K, 'antena', T, [-8.4 - d, 4.6 + d]);
  const W = new Sayap([[0, -4.2, 4.9, 4.75, .16, .02], [6, -4.2, 4.9, 4.82, .16, .02], [19.6, -3.3, 2.6, 5.15, .13, .015], [20.2, -2.8, 1.6, 5.17, .1, .01]]);
  W.pasang(K, 'sayap', { bahan: A, flap: [[2.4, 11.8, .74], [12, 19.4, .74]], tepi: GELAP, rusuk: [7.6, 13.4] }); punggung(K, -4.6, 1.6, 1.75, 5.0, .42, A);
  const e = Object.fromEntries([['l2', -10.1], ['l1', -4.95], ['r1', 4.95], ['r2', 10.1]].map(([n, x]) => [n, [x, -7.5, W.di(Math.abs(x))[3] - .35]]));
  naselProp(K, e, baling === 6 ? { R: .58, L: 5.4, Rp: 2.06, bilah: 6, bahan: A, lebar: .4, pedang: .16, naik: .2 } : { R: .58, L: 5.4, Rp: 2.05, bilah: 4, bahan: A, lebar: .46, naik: .2 });
  DUA.forEach(([s, n]) => { K.add('tangki_' + n, badan([[-5.4, .03, .03, .03, 0], [-4.4, .38, .38, .38, 0], [-2.6, .5, .5, .5, 0], [.4, .5, .5, .5, 0], [2.0, .3, .3, .3, 0], [2.7, .03, .03, .03, 0]], { seg: 18, n: 3 }) + ` | move(${s * 7.5},0,3.9)`, A); pilon(K, 'pilon_tangki_' + n, s * 7.5, 4.25, -3.4, 2.8, 4.9, -3.4, 2.8, { bahan: A, t: .08 }); });
  new Sayap([[.4, 9.7 + d, 3.6, 4.5, .12, 0], [7.6, 10.6 + d, 2.2, 4.75, .1, 0], [8, 10.9 + d, 1.5, 4.76, .08, 0]]).pasang(K, 'stabilo', { bahan: A, tepi: GELAP, kemudi: { id: 'elev', x0: 1.1, x1: 7.5, u: .66 } });
  new Sirip([[4.5, 7.6 + d, 6.6, 0, .12], [5.6, 9.1 + d, 5.0, 0, .12], [11, 11.8 + d, 2.5, 0, .1], [11.6, 12.3 + d, 1.6, 0, .07]]).pasang(K, 'sirip', { bahan: A, tepi: GELAP, kemudi: { z0: 5.7, z1: 10.9, u: .7, part: 1 }, rusuk: [7.6] });
  gondola(K, 'gondola', 2.2, [[-3.9, .05, .1, .1, 1.35], [-2.6, .55, .62, .6, 1.35, 2.6], [2.6, .58, .62, .6, 1.35, 2.6], [4.6, .05, .15, .15, 1.6]], A, muat ? [() => T.padat(-10.4 - d, 2.8 + d, .1)] : []);
  roda(K, 'roda', cermin([[2.05, -1, .68], [2.05, .6, .68]]), .68, .5); K.ulang('roda_poros', silinder(.12, 1.5, 0, 0, 0, 'z', 10), cermin([[2.05, -1, 1.3], [2.05, .6, 1.3]]), LOGAM); kaki(K, 'hidung', [[0, -11.4 - d]], 1.3, .48, .3, { kolom: [-.24, .24] });
  return { T, W, e, d, Z };
}

/* ---------- ANGKUT EMPAT BALING 1974 ---------- 29,8 × 40,4 × 11,6 m. Ciri: hidung bundar pendek berjendela banyak, sayap lurus di atas badan gemuk, empat mesin berbaling empat bilah lebar, gondola roda di perut, ekor menukik ke atas dengan pintu rampa. */
aset('angkut-empat-baling-74', { nama: 'Pesawat angkut empat baling 1974', kelompok: AG, acuan: 'C-130H', tahun: 1974, ukuran: [40.4, 29.8, 11.6], buka: ['bukaa'] }, K => {
  angkutHercules(K, { A: HIJAU, A2: HIJAU2, loreng: T => { [[-8.6, 1.9], [-1.6, 2.0], [5.6, 2.0]].forEach(([y, r], i) => T.warna('loreng_a' + i, y - r * 1.3, y + r * 1.3, prismaX(ccw(bercak(y, 4.0, r, 1.5, i)), -5, 5), COKLAT)); [[-4.6, 1.2], [1.6, 1.0]].forEach(([y, r], i) => T.warna('loreng_b' + i, y - r * 1.3, y + r * 1.3, prismaX(ccw(bercak(y, 2.4, r, 1.0, i + 5)), -5, 5), HIJAU2)); } });
});

/* ---------- ANGKUT EMPAT BALING PANJANG 1999 ---------- 34,4 × 40,4 × 11,8 m. Ciri: seperti pendahulunya tetapi badan lebih panjang dan baling-baling enam bilah melengkung seperti pedang, abu-abu polos. */
aset('angkut-empat-baling-99', { nama: 'Pesawat angkut empat baling panjang 1999', kelompok: AG, acuan: 'C-130J-30 Super Hercules', tahun: 1999, ukuran: [40.4, 34.4, 11.8] }, K => { angkutHercules(K, { A: KELABU, A2: KELABU2, tambah: 4.6, baling: 6 }); });

/* ---------- ANGKUT EKOR KEMBAR 1949 ---------- 26,4 × 33,3 × 8,1 m. Ciri: badan muat seperti kapsul di antara dua batang ekor, dua mesin radial besar di depan batang, dua sirip tegak disatukan stabilo, pintu belakang terbelah dua membuka ke samping. */
aset('angkut-ekor-kembar-49', { nama: 'Pesawat angkut ekor kembar 1949', kelompok: AG, acuan: 'C-119 Flying Boxcar', tahun: 1949, ukuran: [33.3, 26.4, 8.1] }, K => {
  const A = CAT('#b1b7b6', .42, .4), Z = 2.7;
  const T = new Tubuh(K, [[-12.9, .3, .3, .35, 2.2], [-12.5, .85, .85, .75, 2.25], [-11.4, 1.35, 1.5, 1.2, 2.45, 2.4], [-9.8, 1.55, 1.75, 1.6, Z, 2.8, 3.2], [1.6, 1.55, 1.7, 1.6, Z, 2.8, 3.2], [3.6, 1.35, 1.45, 1.35, Z + .05, 2.6, 2.8], [5.4, .5, .55, .5, Z + .1]]);
  kokpit(K, T, { y0: -12.2, y1: -9.9, zl: 2.45, yk: -11.0, yc: -10.7, lebar: .5, panes: [[2.5, 32, 3.3, 3.92], [35, 66, 3.28, 3.95], [70, 100, 3.28, 3.95], [12, 40, 2.62, 3.08]] });
  // pintu belakang: seluruh ekor kapsul terbelah dua berengsel di sisi
  const part = ruangMuat(K, T, { y0: -9.6, yA: 1.2, yB: 1.5, yC: 1.8, zl: 1.25, langit: 4.2, w: .4, bahanPintu: A, tebal: .1 }).slice(0, 0);
  K.isi = K.isi.filter(q => !/^r_/.test(q.nama || '')); delete K.D.gerak.rampa; delete K.D.gerak.pintuatas; delete K.D.poros.rampa; delete K.D.poros.pintuatas; T.pintu2 = [];
  T.lubang.push(`${T.padat(.93, 4.9, .118)} | intersect(${kotak(9, 9, 2.95, 0, 3, 2.725)})`); DUA.forEach(([s, q]) => { part.push([`pintu${q}`, 'daun', kotak(6, 8, 9, s * 3, 1.75 + 4, Z), A]); K.part('pintu' + q, [s * 1.53, 1.75, Z], ['y', 0, -s * 1.75]); });
  T.buat(A, { part, warna: [['radom', ANTARA(-20, -12.35), GELAP]] }); T.cincin('garis', [-9.7, -6.6, -3.4, -.4]); T.jendela('jendela', deret(-7.6, -.6, 4), 3.0, { w: .18, h: .18 }); T.pintu('pintu_awak', -1, -8.7, 2.3, .8, 1.5); T.pintu('pintu_terjun', 1, .4, 2.25, .95, 1.75);
  const W = new Sayap([[.4, -4.6, 5.0, 4.4, .16, .02], [4.4, -4.5, 4.7, 4.05, .16, .02], [15.7, -3.2, 2.6, 4.75, .12, .015], [16.6, -2.7, 1.4, 4.8, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, tepi: GELAP, flap: [[1.8, 3.6, .74], [5.2, 9.2, .74], [9.5, 15.6, .74]], rusuk: [7] });
  const x = 4.4, zn = 3.85; naselProp(K, { l: [-x, -8.3, zn], r: [x, -8.3, zn] }, { R: 1.0, L: 7.2, Rp: 2.3, bilah: 4, bahan: A, lebar: .42, dagu: 0, naik: .05, spinner: [.24, .7], knalpot: 1, garis: [.1, .3] });
  K.ulang('silinder', `cyl(.11,.42,segs=8,axis=y)`, cermin(deret(0, 5.5, 12).map(i => [x + .5 * Math.cos(i * Math.PI / 5.75), -7.72, zn + .5 * Math.sin(i * Math.PI / 5.75)])), HITAM);
  DUA.forEach(([s, q]) => { K.add('batang_' + q, badan([[-5, .8, .85, .8, zn, 2.4], [-2, .72, .75, .75, zn + .05, 2.6], [3, .42, .62, .55, zn + .1, 2.6], [9.6, .3, .55, .45, zn + .2, 2.4], [13.2, .08, .2, .16, zn + .3]], { seg: 22, n: 3 }) + ` | move(${s * x},0,0)`, A); new Sirip([[2.75, 10.8, 1.6, s * x, .1], [3.6, 9.6, 3.4, s * x, .1], [6.6, 10.4, 2.6, s * x, .1], [7.7, 11.2, 1.6, s * x, .09], [8.1, 11.8, .7, s * x, .06]]).pasang(K, 'sirip' + q, { bahan: A, kemudi: { z0: 3.7, z1: 7.5, u: .62, part: 1, id: 'kemudi' + q } }); });
  new Sayap([[0, 10.2, 2.9, 4.5, .11, 0], [4.35, 10.2, 2.9, 4.5, .11, 0]]).pasang(K, 'stabilo', { bahan: A, kemudi: { id: 'elev', x0: .3, x1: 4.0, u: .66 } });
  kaki(K, 'hidung', [[0, -10.6]], 1.5, .45, .3, { kolom: [-.26, .26] }); kaki(K, 'utama', cermin([[x, -2.6]]), 3.1, .62, .4, { kolom: [-.36, .36], tiang: .12, penopang: [2.2, 3.2] }); K.ulang('pintu_utama', kotak(.05, 2.2, 1.0), cermin([[x - .62, -1.8, 2.7], [x + .62, -1.8, 2.7]]), A);
});

/* ---------- ANGKUT JET EKOR T 1965 ---------- 51,3 × 48,7 × 12,0 m. Ciri: badan bundar sangat panjang dan ramping, sayap sapu di atas, empat mesin, ekor T tinggi, daun pintu belakang membuka ke samping. */
aset('angkut-jet-ekor-t-65', { nama: 'Pesawat angkut jet ekor T 1965', kelompok: AG, acuan: 'C-141B Starlifter', tahun: 1965, ukuran: [48.7, 51.3, 12] }, K => {
  const A = CAT('#c9ccc8', .5, .1), B = KELABU, Z = 2.85;
  const T = new Tubuh(K, [[-25.2, .1, .1, .1, 2.1], [-24.9, .62, .55, .52, 2.12], [-23.7, 1.35, 1.3, 1.1, 2.25], [-22, 1.9, 2.05, 1.7, 2.55, 2.2], [-20, 2.16, 2.15, 2.15, Z], [9.4, 2.16, 2.15, 2.15, Z], [14, 1.85, 1.9, 1.5, 3.2], [19, 1.1, 1.3, .85, 3.85], [23.6, .3, .45, .25, 4.5]], { n: 4 });
  kokpit(K, T, { y0: -23.4, y1: -20.4, zl: 2.75, yk: -21.9, yc: -21.6, lebar: .6, panes: [...panesUmum(3.75, 4.32), [8, 36, 4.42, 4.66]] });
  const part = ruangMuat(K, T, { y0: -19.6, yA: 9.0, yB: 12.0, yC: 16.6, zl: 1.25, langit: 4.05, w: 1.55, gaya: 'sayap', bahanPintu: B, rusuk: 1.6 });
  T.buat(A, { part, warna: [['radom', ANTARA(-40, -24.2), GELAP]] }); T.cincin('garis', [-19.8, -13, -6.5, 5, 13, 17]); T.jendela('jendela', [-18, -12, 5, 8.2], 3.4, { w: .15, h: .18 }); T.pintu('pintu_awak', -1, -19.0, 2.35, .85, 1.6); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 8.0, 2.2, .95, 1.8)); bilahAntena(K, 'antena', T, [-17, 5, 8.6]);
  T.warna('selimut', -22.4, 12, [`${kotak(9, 60, 3, 0, 0, 5.75)}`], B, .005);
  const W = new Sayap([[.6, -6.2, 8.6, 4.75, .13, .012], [7.2, -2.6, 6.4, 4.62, .12, .012], [23.4, 6.9, 3.0, 4.2, .1, .01], [24.35, 7.7, 1.6, 4.18, .07, 0]]); W.pasang(K, 'sayap', { bahan: B, flap: [[2.4, 15.2, .76], [15.6, 23, .74]], rusuk: [10.4, 18.4], tepi: LOGAM }); punggung(K, -7.4, 3.6, 1.9, 5.0, .45, A); relFlap(K, W, [5.2, 9.6, 13.6], .22, 2.6, B);
  mesinSayap(K, W, 'jet', [[7.9, 3.6, 1.15], [13.6, 3.4, 1.15]], .8, 4.7, { bahan: A, ekor: .5, keluar: .72, bilah: 14 });
  new Sirip([[4.7, 14.4, 7.6, 0, .11], [5.6, 15.6, 6.2, 0, .11], [11.4, 19.6, 4.1, 0, .1]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 5.8, z1: 11.0, u: .74 }, rusuk: [8.2] }); pucukT(K, 18.2, 25.9, 11.55, .36, A);
  new Sayap([[.1, 19.9, 4.2, 11.6, .1, 0], [7.0, 23.0, 2.2, 11.5, .09, 0], [7.7, 23.6, 1.1, 11.5, .07, 0]]).pasang(K, 'stabilo', { bahan: B, flap: [[.7, 6.8, .7]] });
  gondola(K, 'gondola', 2.05, [[-3.0, .05, .1, .1, 1.4], [-1.4, .72, .7, .7, 1.4, 2.8], [4.6, .74, .7, .7, 1.4, 2.8], [7.2, .05, .15, .15, 1.6]], A); kaki(K, 'utama', cermin([[2.1, 1.6]]), 1.5, .56, .34, { kolom: [-.34, .34], baris: [-.62, .62], tiang: .12 }); kaki(K, 'hidung', [[0, -20.4]], 1.4, .5, .3, { kolom: [-.28, .28] });
});

/** Angkut raksasa dua tingkat dengan pintu hidung terangkat dan rampa belakang */
/* ---------- ANGKUT RAKSASA 1970 ---------- 75,3 × 67,9 × 19,8 m. Ciri: kokpit tinggi di punggung, hidung terangkat ke atas, empat mesin kipas besar, ekor T raksasa, 28 roda, pintu belakang. */
aset('angkut-raksasa-70', { nama: 'Pesawat angkut raksasa 1970', kelompok: AG, acuan: 'C-5M Galaxy', tahun: 1970, ukuran: [67.9, 75.3, 19.8] }, K => {
  const A = CAT('#9aa3a7', .6, .06), B = CAT('#868f94', .6), Z = 4.9;
  const T = new Tubuh(K, [[-37.2, .15, .15, .15, 3.7], [-36.8, 1.0, .95, .9, 3.72], [-35.2, 2.1, 2.2, 1.8, 3.9], [-32.6, 3.0, 4.0, 2.7, 4.35, 2, 2.4], [-29.4, 3.5, 4.55, 3.5, Z, 2, 3], [-26, 3.6, 4.6, 3.75, Z, 2, 3.2], [12, 3.6, 4.6, 3.75, Z, 2, 3.2], [19, 3.1, 3.9, 2.6, 5.6, 2, 2.6], [27, 1.9, 2.4, 1.3, 6.9], [35.6, .4, .6, .4, 8.1]]);
  kokpit(K, T, { y0: -33.0, y1: -27.4, zl: 6.45, yk: -31.2, yc: -30.4, lebar: .7, tebal: .14, panes: [[2.5, 24, 7.35, 7.95], [27, 50, 7.4, 8.0], [54, 78, 7.42, 8.0], [82, 104, 7.45, 7.98]], belakang: [[-.8, -29.4], [.8, -29.4]] });
  const part = ruangMuat(K, T, { y0: -30.75, yA: 11, yB: 16.6, yC: 24.6, zl: 1.75, langit: 5.9, w: 2.75, tebal: .22, bahanPintu: B, sekat: false, bangku: false, rusuk: 2.6, gaya: 'atas' });
  part.push(...pintuHidung(K, T, { yv: -30.7, zv: 5.75, atap: [[-33.5, 6.95], [-39, 6.95]], w: 2.6, zl: 1.75, langit: 5.3, Lr: 3.4 })); 
  T.buat(A, { part }); T.cincin('garis', [-26, -17, 1, 10.6, 26]); T.jendela('jendela', deret(-24, -6, 10), 7.7, { w: .15, h: .2 }); T.pintu('pintu_awak', -1, -28.0, 3.2, 1.0, 1.9); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 9.4, 3.1, 1.1, 1.95)); T.jalur('garis_dek', -28, 14, 6.4, { n: 4, r: .02 });
  const W = new Sayap([[.8, -12.4, 14.6, 8.9, .13, .012], [9.6, -7.2, 10.8, 8.5, .12, .012], [32.6, 7.0, 4.6, 6.9, .1, .01], [33.95, 8.3, 2.4, 6.85, .06, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[4.2, 22, .77], [22.6, 32, .74]], rusuk: [13, 18, 26], tepi: B, lebarGaris: .07 }); punggung(K, -14, 6, 3.0, 9.3, .75, A); relFlap(K, W, [6.4, 10.6, 14.6, 18.6], .34, 4.2, B);
  mesinSayap(K, W, 'jet', [[12.1, 5.2, 2.1], [19.2, 5.0, 2.0]], 1.42, 5.2, { bahan: A, ekor: .8, bilah: 20, keluar: .86, bibir: LOGAM });
  new Sirip([[8.6, 22.6, 11.6, 0, .11], [10, 24.4, 9.5, 0, .12], [18.9, 30.6, 6.4, 0, .11]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 10.2, z1: 18.4, u: .76 }, rusuk: [12.6, 15.6] }); pucukT(K, 28.4, 38.1, 19.2, .6, A);
  new Sayap([[.1, 30.6, 5.9, 19.2, .1, 0], [9.8, 34.6, 2.9, 18.7, .09, 0], [10.4, 35.1, 1.8, 18.67, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1, 9.4, .7]] });
  gondola(K, 'gondola', 3.25, [[-9.6, .05, .1, .1, 2.3], [-7.4, 1.15, 1.15, 1.1, 2.2, 2.8], [7, 1.2, 1.2, 1.1, 2.2, 2.8], [11, .05, .2, .2, 2.6]], A); kaki(K, 'utama', cermin([[2.95, -4.8], [2.95, 2.8]]), 2.2, .62, .42, { kolom: [-.62, 0, .62], baris: [-.7, .7], tiang: .16 }); kaki(K, 'hidung', [[0, -26.4]], 1.9, .62, .4, { kolom: [-.98, -.46, .46, .98], tiang: .2 });
});

/* ---------- ANGKUT JET GEMUK 1993 ---------- 53,0 × 51,75 × 16,8 m. Ciri: badan gemuk pendek, sayap tebal dengan sirip ujung, empat mesin besar dekat badan, ekor T berpangkal lebar, gondola roda besar, rampa bisa menahan tank. */
aset('angkut-jet-gemuk-93', { nama: 'Pesawat angkut jet gemuk 1993', kelompok: AG, acuan: 'C-17A Globemaster III', tahun: 1993, ukuran: [51.75, 53, 16.8], buka: ['bukaa'] }, K => {
  const A = CAT('#8f979b', .6, .06), B = CAT('#7c858a', .6), Z = 4.35;
  const T = new Tubuh(K, [[-26.1, .15, .15, .15, 3.1], [-25.8, .95, .85, .85, 3.12], [-24.2, 2.0, 2.1, 1.75, 3.35], [-21.8, 2.95, 3.25, 2.75, 3.95], [-18.8, 3.4, 3.42, 3.4, Z, 2, 2.2], [7.6, 3.42, 3.42, 3.42, Z, 2, 2.2], [13, 3.05, 3.05, 2.4, 4.95], [19, 1.95, 2.2, 1.3, 6.1], [25.4, .35, .6, .35, 7.35]]);
  kokpit(K, T, { y0: -24.0, y1: -19.8, zl: 4.35, yk: -21.9, yc: -21.4, lebar: .75, tebal: .12, panes: [[2.5, 28, 5.35, 6.05], [31, 56, 5.3, 6.1], [59, 84, 5.3, 6.1], [88, 106, 5.35, 6.05], [6, 30, 6.24, 6.52]] });
  const part = ruangMuat(K, T, { y0: -18.6, yA: 7.4, yB: 13.4, yC: 19.6, zl: 1.65, langit: 5.75, w: 2.5, tebal: .2, bahanPintu: B, rusuk: 1.7 }); part.push(T.bukaSisi('bukaa', -18.4, 7.2, 1.8, 5.65, .9));
  T.buat(A, { part, warna: [['radom', ANTARA(-40, -25.0), B]] }); T.cincin('garis', [-18.7, -12, -5.4, 7.0, 18.4]); T.jendela('jendela', [-17, -9, 6], 4.9, { w: .17, h: .2 }); T.pintu('pintu_awak', -1, -17.0, 3.0, .95, 1.9); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 6.0, 3.0, 1.0, 1.95)); bilahAntena(K, 'antena', T, [-16.4, 7.8, 10.6], { h: .4 });
  const W = new Sayap([[.8, -9.4, 12.2, 7.35, .15, .014], [8.2, -5.2, 8.7, 7.05, .14, .014], [24.6, 5.0, 4.0, 5.9, .11, .01], [25.1, 5.5, 3.2, 5.88, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[4, 16.8, .72], [17.2, 24, .74]], rusuk: [11, 20], tepi: B }); punggung(K, -11, 5, 3.0, 7.75, .85, A); relFlap(K, W, [7.4, 11.2, 14.8, 18.4], .42, 5.2, B);
  DUA.forEach(([s, q]) => K.add('ujung_' + q, sirip([[5.75, 5.7, 3.0, s * 25.0, .07], [6.4, 6.6, 2.4, s * 25.2, .07], [8.45, 8.7, 1.2, s * 25.82, .06]], 6), A));
  mesinSayap(K, W, 'jet', [[8.6, 5.2, 2.0], [14.3, 5.0, 1.95]], 1.22, 4.4, { bahan: A, ekor: .6, bilah: 18, keluar: .84 });
  new Sirip([[7.2, 13.6, 10.4, 0, .13], [8.4, 14.8, 9.0, 0, .14], [16.1, 20.0, 6.3, 0, .11]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 8.8, z1: 15.6, u: .74 }, rusuk: [10.8, 13.2] }); pucukT(K, 18.6, 27.2, 16.3, .5, A);
  new Sayap([[.1, 20.6, 5.6, 16.3, .1, 0], [9.2, 24.2, 2.7, 15.9, .09, 0], [9.9, 24.8, 1.5, 15.87, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1, 9, .7]] });
  gondola(K, 'gondola', 3.2, [[-6.6, .05, .1, .1, 2.1], [-4.6, .98, 1.1, .95, 1.95, 2.8], [5.4, 1.0, 1.1, .95, 1.95, 2.8], [8.8, .05, .2, .2, 2.3]], A, [() => T.padat(-18, 7.3, .12)]); kaki(K, 'utama', cermin([[3.1, -1.2], [3.1, 1.9]]), 1.9, .64, .46, { kolom: [-.72, 0, .72], tiang: .17 }); kaki(K, 'hidung', [[0, -19.4]], 1.6, .52, .36, { kolom: [-.34, .34] });
});

/* ---------- ANGKUT EMPAT BALING 1959 ---------- 33,1 × 38,0 × 10,5 m. Ciri: hidung kaca navigator di bawah kokpit, sayap menukik di atas badan, empat mesin turboprop, menara senapan di ekor, sirip tegak bersirip punggung panjang. */
aset('angkut-empat-baling-59', { nama: 'Pesawat angkut hidung kaca 1959', kelompok: AG, acuan: 'An-12', tahun: 1959, ukuran: [38, 33.1, 10.5] }, K => {
  const A = CAT('#8f999b', .6, .1), B = CAT('#b9c0c0', .55), Z = 2.65;
  const T = new Tubuh(K, [[-16.3, .3, .3, .3, 1.75], [-15.9, .72, .66, .66, 1.78], [-14.6, 1.3, 1.25, 1.1, 1.95], [-13, 1.8, 2.0, 1.6, 2.35], [-11, 2.04, 2.05, 2.02, Z], [4, 2.04, 2.05, 2.02, Z], [8.6, 1.65, 1.75, 1.35, 3.2], [13, .85, 1.0, .65, 3.95], [15.4, .55, .6, .5, 4.2], [16.0, .5, .5, .45, 4.25]], { seg: 24 });
  const kacaW = `${ANTARA(-18, -14.55)} | intersect(${BAWAH(2.3)})`; T.lubang.push(`${T.padat(-16.1, -13.6, .07)} | intersect(${BAWAH(2.32)})`, kacaW);
  const Tk = new Tubuh(K, T.st, { seg: 16, n: 2 }); K.add('hidung_kaca', `${Tk.kulit(-16.28, -14.5, .0, .025)} | intersect(${BAWAH(2.3)})`, 'mat("clearglass", color=(.81,.88,.9), roughness=.08, metallic=0)'); K.add('hidung_rangka', `${Tk.kulit(-16.2, -14.5, .01, .045)} | intersect(${BAWAH(2.33)}) | intersect(${satukan([kotak(9, .06, 9, 0, -15.1, 0), kotak(9, .06, 9, 0, -14.53, 0), kotak(9, 9, .06, 0, -16, 2.28), ...[-.5, .5].map(x => kotak(.05, 9, 9, x, -16, 0))])})`, A); K.add('meja_bidik', `${kotak(.7, .5, .06, 0, -14.6, 1.6)} | add(${silinder(.08, .5, 0, -14.75, 1.35)}) | add(${bola(.14, .14, .18, 0, -14.7, 1.78)})`, HITAM);
  kokpit(K, T, { y0: -14.3, y1: -11.6, zl: 2.45, yk: -12.9, yc: -12.6, lebar: .6, panes: panesUmum(3.42, 3.98) });
  const part = ruangMuat(K, T, { y0: -10.8, yA: 3.4, yB: 5.4, yC: 10.4, zl: 1.05, langit: 3.85, w: 1.45, gaya: 'atas', bahanPintu: A });
  T.buat(A, { part, warna: [['perut', BAWAH(2.0), B]] }); T.cincin('garis', [-11, -5.6, 2.2, 10.8]); T.jendela('jendela', [-10.2, -7, 2.8], 3.1, { w: .17, h: .17 }); T.pintu('pintu_awak', -1, -9.2, 2.1, .85, 1.6); bilahAntena(K, 'antena', T, [-9, 5]); K.add('dagu', bola(.62, .95, .42, 0, -13.0, .78), GELAP);
  const W = new Sayap([[.5, -4.6, 5.6, 4.65, .15, .015], [5, -4.2, 4.9, 4.65, .15, .015], [18.3, -2.2, 2.1, 4.35, .12, .012], [19, -1.7, 1.1, 4.32, .08, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[2.2, 10, .74], [10.4, 18, .74]], rusuk: [7.4, 12.6], tepi: LOGAM }); punggung(K, -5, 2, 1.7, 4.9, .4, A);
  naselProp(K, { l2: [-9.9, -8.1, 4.45], l1: [-4.95, -8.1, 4.45], r1: [4.95, -8.1, 4.45], r2: [9.9, -8.1, 4.45] }, { R: .62, L: 5.6, Rp: 2.25, bilah: 4, bahan: A, lebar: .42, naik: .1, catSpinner: A });
  new Sirip([[Z + 1.6, 3.2, 12.2, 0, .02], [4.9, 7.6, 7.2, 0, .08], [5.6, 9.2, 5.4, 0, .1], [10, 12.6, 2.4, 0, .1], [10.5, 13.1, 1.4, 0, .07]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 5.8, z1: 9.8, u: .7 }, rusuk: [7.8] }); new Sayap([[.4, 10.4, 3.6, 4.35, .11, 0], [5.6, 11.6, 1.8, 4.5, .1, 0], [6.1, 12, 1, 4.51, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1, 5.5, .66]] });
  K.add('ekor_kaca', `${badan([[14.6, .5, .3, .3, 4.72], [15.4, .52, .5, .3, 4.72], [16.0, .3, .3, .2, 4.72]], { seg: 16, n: 3 })} | cut(${kotak(3, 3, 1, 0, 15, 4.2)})`, KACA); K.add('menara_ekor', bola(.42, .5, .4, 0, 16.0, 4.15), A); K.ulang('meriam_ekor', silinder(.045, 1.0, 0, 0, 0, 'y', 10), [[-.16, 16.6, 4.18], [.16, 16.6, 4.18]], HITAM);
  gondola(K, 'gondola', 2.0, [[-3.4, .05, .1, .1, 1.3], [-2.0, .62, .62, .6, 1.3, 2.6], [2.6, .64, .62, .6, 1.3, 2.6], [4.8, .05, .15, .15, 1.6]], A); kaki(K, 'utama', cermin([[1.98, .3]]), 1.3, .53, .34, { kolom: [-.3, .3], baris: [-.6, .6], tiang: .11 }); kaki(K, 'hidung', [[0, -10.6]], 1.3, .45, .28, { kolom: [-.26, .26] });
});

/* ---------- ANGKUT BALING RAKSASA 1967 ---------- 57,9 × 64,4 × 12,5 m. Ciri: pesawat baling-baling terbesar di dunia: empat pasang baling berlawanan arah berdiameter 6 m, dua sirip tegak besar di ujung stabilo, hidung kaca kecil, gondola roda sangat panjang. */
aset('angkut-baling-raksasa-67', { nama: 'Pesawat angkut baling raksasa 1967', kelompok: AG, acuan: 'An-22 Antei', tahun: 1967, ukuran: [64.4, 57.9, 12.5] }, K => {
  const A = CAT('#a5acac', .55, .1), B = CAT('#c4c8c5', .55), Z = 3.95;
  const T = new Tubuh(K, [[-28.6, .3, .3, .3, 2.6], [-28.2, .95, .9, .85, 2.62], [-26.6, 1.9, 1.85, 1.5, 2.8], [-24, 2.75, 2.85, 2.4, 3.4], [-21, 3.1, 3.15, 3.05, Z], [9, 3.1, 3.15, 3.05, Z], [15, 2.6, 2.7, 2.0, 4.7], [22, 1.5, 1.7, 1.0, 5.75], [27.4, .55, .7, .45, 6.4], [28.8, .1, .12, .1, 6.5]]);
  kokpit(K, T, { y0: -26.0, y1: -21.8, zl: 3.75, yk: -24.0, yc: -23.5, lebar: .7, tebal: .12, panes: panesUmum(4.85, 5.5) });
  const part = ruangMuat(K, T, { y0: -20.8, yA: 8.0, yB: 13.0, yC: 20.6, zl: 1.45, langit: 5.5, w: 2.25, tebal: .18, bahanPintu: B, bangku: false, rusuk: 2.1 });
  T.buat(A, { part, warna: [['perut', BAWAH(2.9), B]] }); T.cincin('garis', [-21, -13, 5.4, 14, 22]); T.jendela('jendela', deret(-19, -7, 5).concat([3, 7]), 4.9, { w: .16, h: .18 }); T.pintu('pintu_awak', -1, -18.5, 2.9, 1.0, 1.9);
  K.add('hidung_kaca', `${T.kulit(-28.3, -26.5, .01, .03)} | intersect(${satukan([-1, 1].flatMap(s => [kotak(.9, .55, .6, s * 1.2, -27.7, 2.55), kotak(.9, .55, .6, s * 1.5, -27.0, 2.6)]).concat([kotak(.8, 1.2, .8, 0, -28.2, 2.0)]))})`, KACA); K.add('dagu', bola(.9, 1.2, .5, 0, -24.8, 1.05), GELAP);
  const W = new Sayap([[.8, -8.4, 9.4, 7.0, .15, .014], [8.4, -7.0, 7.8, 6.85, .15, .014], [30.8, -1.6, 3.0, 5.6, .12, .012], [32.2, -.8, 1.6, 5.5, .07, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[3.2, 18, .73], [18.6, 30, .74]], rusuk: [11.6, 22], tepi: LOGAM }); punggung(K, -9, 4, 2.6, 7.15, .6, A);
  const e = Object.fromEntries([['l2', -15.4], ['l1', -7.6], ['r1', 7.6], ['r2', 15.4]].map(([n, x]) => [n, [x, W.y(Math.abs(x)) - 5.4, W.di(Math.abs(x))[3] - .75]]));
  naselProp(K, e, { R: 1.0, L: 9.4, Rp: 3.1, bilah: 4, bahan: A, lebar: .5, kontra: .85, spinner: [.6, 1.7], bahanBaling: CAT('#9a9fa0', .45, .5), catSpinner: A, naik: .1 });
  new Sayap([[.4, 21.4, 5.4, 6.4, .11, 0], [8.2, 22.4, 4.4, 6.9, .1, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1.2, 7.9, .68]] });
  DUA.forEach(([s, q]) => { const x = s * 8.2; new Sirip([[4.6, 25.0, 1.6, x, .09], [5.4, 21.4, 5.2, x, .09], [7.4, 20.8, 6.0, x, .1], [11.6, 23.0, 3.6, x, .09], [12.5, 24.4, 1.8, x, .07]]).pasang(K, 'sirip' + q, { bahan: A, kemudi: { z0: 5.6, z1: 11.4, u: .68 }, rusuk: [8.6] }); K.add('peluru_' + q, badan([[21.4, .05, .05, .05, 6.95], [22.8, .3, .3, .3, 6.95], [26, .26, .26, .26, 6.95], [28.2, .05, .05, .05, 6.95]], { seg: 14, n: 3 }) + ` | move(${x},0,0)`, A); });
  gondola(K, 'gondola', 2.95, [[-7.4, .05, .1, .1, 1.9], [-5.2, .95, 1.05, .95, 1.85, 2.8], [7.4, .98, 1.05, .95, 1.85, 2.8], [11, .05, .2, .2, 2.3]], A); kaki(K, 'utama', cermin([[2.95, -2.6], [2.95, .6], [2.95, 3.8]]), 1.8, .85, .5, { kolom: [-.42, .42], tiang: .16 }); kaki(K, 'hidung', [[0, -20.6]], 1.6, .68, .4, { kolom: [-.38, .38] });
});

/* ---------- ANGKUT RAKSASA 1986 ---------- 69,0 × 73,3 × 20,8 m. Ciri: lebih besar dari C-5, ekor biasa (bukan T) dengan sirip tinggi, hidung terangkat, empat mesin kipas besar, dua belas pasang roda, badan berbentuk angka delapan. */
aset('angkut-raksasa-86', { nama: 'Pesawat angkut raksasa 1986', kelompok: AG, acuan: 'An-124 Ruslan', tahun: 1986, ukuran: [73.3, 69, 20.8] }, K => {
  const A = CAT('#d5d8d4', .5, .05), B = CAT('#a6adae', .55), Z = 4.9;
  const T = new Tubuh(K, [[-34, .2, .2, .2, 3.4], [-33.5, 1.15, 1.1, .95, 3.45], [-31.8, 2.4, 2.35, 1.9, 3.7], [-29, 3.3, 4.1, 2.9, 4.3, 2, 2.4], [-25.6, 3.75, 4.8, 3.75, Z, 2, 3], [-22, 3.8, 4.8, 3.9, Z, 2, 3.2], [12, 3.8, 4.6, 3.9, Z, 2, 3.2], [19, 3.2, 3.8, 2.6, 5.7, 2, 2.6], [27, 1.8, 2.3, 1.3, 7.1], [34.6, .4, .6, .4, 8.2]]);
  kokpit(K, T, { y0: -29.6, y1: -24.0, zl: 6.55, yk: -27.6, yc: -26.8, lebar: .75, tebal: .14, panes: [[2.5, 25, 7.5, 8.12], [28, 52, 7.55, 8.18], [56, 80, 7.55, 8.18], [84, 106, 7.6, 8.15]], belakang: [[-.8, -25.8], [.8, -25.8]] });
  const part = ruangMuat(K, T, { y0: -27.05, yA: 11, yB: 17, yC: 25, zl: 1.65, langit: 6.0, w: 2.9, tebal: .22, bahanPintu: B, sekat: false, bangku: false, rusuk: 2.8, gaya: 'sayap' }); part.push(...pintuHidung(K, T, { yv: -27, zv: 5.8, atap: [[-30.0, 7.05], [-36, 7.05]], w: 2.75, zl: 1.65, langit: 5.4, Lr: 3.4 }));
  T.buat(A, { part, warna: [['perut', BAWAH(3.0), B]] }); T.cincin('garis', [-22, -14, 5, 26]); T.jalur('garis_dek', -24, 14, 6.5, { n: 4, r: .02 }); T.jendela('jendela', deret(-20, -12, 5).concat(deret(6, 11, 4)), 7.8, { w: .16, h: .2 }); T.pintu('pintu_awak', -1, -24.4, 3.0, 1.0, 1.9);
  const W = new Sayap([[.8, -12.6, 15.4, 8.8, .13, .012], [10.4, -6.6, 10.4, 8.3, .12, .012], [35.2, 7.6, 4.0, 6.2, .1, .01], [36.65, 8.7, 2.0, 6.1, .06, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[4.4, 23, .76], [23.8, 34.6, .74]], rusuk: [13.6, 19, 28], tepi: LOGAM, lebarGaris: .07 }); punggung(K, -14, 6, 3.2, 9.2, .75, A); relFlap(K, W, [7, 11.6, 16, 20.6], .38, 4.6, A);
  mesinSayap(K, W, 'jet', [[12.6, 5.4, 2.35], [21.2, 5.2, 2.2]], 1.5, 5.8, { bahan: A, ekor: .5, bilah: 20, keluar: .72, bibir: LOGAM });
  new Sirip([[8.4, 14.6, 17, 0, .035], [9.6, 21.4, 10.6, 0, .1], [19.8, 29.0, 4.6, 0, .1], [20.8, 29.9, 3.2, 0, .08]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 9.9, z1: 19.6, u: .72 }, rusuk: [12.8, 16.2] }); new Sayap([[.6, 23.4, 7.8, 8.0, .1, 0], [11.6, 29.8, 3.4, 8.5, .09, 0], [12.4, 30.4, 2.0, 8.52, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[1.6, 11.4, .7]] });
  gondola(K, 'gondola', 3.5, [[-9, .05, .1, .1, 2.2], [-6.8, 1.0, 1.1, 1.05, 2.15, 2.8], [8.6, 1.05, 1.1, 1.05, 2.15, 2.8], [12.6, .05, .2, .2, 2.6]], A); kaki(K, 'utama', cermin([[3.45, -4.0], [3.45, -1.6], [3.45, .8], [3.45, 3.2], [3.45, 5.6]]), 2.0, .64, .46, { kolom: [-.4, .4], tiang: .16 }); kaki(K, 'hidung', cermin([[1.15, -22.4]]), 1.8, .56, .4, { kolom: [-.34, .34], tiang: .14 });
});

/* ---------- ANGKUT JET HIDUNG KACA 1974 ---------- 46,6 × 50,5 × 14,8 m. Ciri: hidung kaca navigator, empat mesin menggantung jauh di depan sayap, ekor T, menara ekor, pintu belakang bersayap, empat gondola roda. */
aset('angkut-jet-hidung-kaca-74', { nama: 'Pesawat angkut jet hidung kaca 1974', kelompok: AG, acuan: 'Il-76MD', tahun: 1974, ukuran: [50.5, 46.6, 14.76] }, K => { ilyushin(K, {}); });
/** Badan keluarga jet hidung kaca: dipakai angkut, radar terbang (piringan) */
export function ilyushin(K, { piringan = false, A = CAT('#aeb5b6', .55, .06), B = CAT('#ced1cd', .55) } = {}) {
  const Z = 3.75;
  const T = new Tubuh(K, [[-22.6, .3, .3, .3, 2.35], [-22.2, .9, .82, .8, 2.38], [-20.8, 1.65, 1.6, 1.4, 2.6], [-18.8, 2.25, 2.5, 2.05, 3.2], [-16.4, 2.4, 2.42, 2.4, Z], [7.4, 2.4, 2.42, 2.4, Z], [12, 2.1, 2.15, 1.7, 4.3], [17, 1.3, 1.5, 1.0, 5.1], [20.8, .75, .85, .7, 5.6], [21.6, .6, .7, .6, 5.62]], { seg: 24 });
  if (!piringan) { const w = `${ANTARA(-24, -20.7)} | intersect(${BAWAH(2.75)})`; T.lubang.push(`${T.padat(-22.35, -19.6, .08)} | intersect(${BAWAH(2.77)})`, w); const Tk = new Tubuh(K, T.st, { seg: 16, n: 2 }); K.add('hidung_kaca', `${Tk.kulit(-22.56, -20.65, 0, .025)} | intersect(${BAWAH(2.75)})`, 'mat("clearglass", color=(.81,.88,.9), roughness=.08, metallic=0)'); K.add('hidung_rangka', `${Tk.kulit(-22.45, -20.65, .012, .05)} | intersect(${BAWAH(2.79)}) | intersect(${satukan([-21.5, -20.69].map(y => kotak(9, .07, 9, 0, y, 0)).concat([kotak(9, 9, .07, 0, -22, 2.74), kotak(.06, 9, 9, -.62, -22, 0), kotak(.06, 9, 9, .62, -22, 0)]))})`, A); K.add('meja_bidik', `${kotak(.8, .5, .06, 0, -20.5, 1.9)} | add(${bola(.15, .15, .2, 0, -20.6, 2.1)}) | add(${silinder(.09, .6, 0, -20.6, 1.6)})`, HITAM); }
  kokpit(K, T, { y0: -20.6, y1: -17.0, zl: 3.05, yk: -18.8, yc: -18.4, lebar: .65, tebal: .1, panes: panesUmum(4.15, 4.8) });
  const part = piringan ? [] : ruangMuat(K, T, { y0: -15.8, yA: 7.0, yB: 10.6, yC: 16.4, zl: 1.85, langit: 5.15, w: 1.6, tebal: .15, bahanPintu: A, gaya: 'sayap', rusuk: 1.7 });
  T.buat(A, { part, warna: [['perut', BAWAH(2.75), B]] }); T.cincin('garis', [-16.2, -9, 4.6, 11.6, 17.4]); T.jendela('jendela', [-15, -12.6, 4.2], 4.3, { w: .17, h: .2 }); T.pintu('pintu_awak', -1, -14.2, 3.0, .95, 1.8); if (!piringan) T.pintu('pintu_terjun', 1, 5.6, 2.9, .95, 1.8); K.add('dagu', `${bola(.95, 1.5, .55, 0, -18.6, 1.15)}`, GELAP);
  const W = new Sayap([[.8, -6.8, 9.6, 5.95, .13, .012], [6.4, -3.4, 7.3, 5.8, .12, .012], [24.1, 6.0, 3.0, 5.0, .1, .01], [25.25, 6.9, 1.6, 4.95, .06, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[3, 16, .75], [16.4, 23.8, .74]], rusuk: [9.6, 20], tepi: LOGAM }); punggung(K, -8.4, 4, 2.1, 6.2, .5, A); relFlap(K, W, [5, 8.6, 12.2, 15], .26, 3.2, A);
  mesinSayap(K, W, 'jet', [[6.6, 4.9, 1.5], [11.2, 4.6, 1.45]], .95, 5.6, { bahan: A, ekor: .7, bilah: 12, gaya: 'lurus', keluar: .78 });
  new Sirip([[5.4, 11.4, 8.6, 0, .11], [6.4, 13.0, 7.0, 0, .12], [14.1, 18.4, 5.0, 0, .1]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 6.8, z1: 13.7, u: .72 }, rusuk: [9, 11.4] }); pucukT(K, 17.2, 24.0, 14.3, .42, A);
  new Sayap([[.1, 18.8, 4.9, 14.3, .1, 0], [8.0, 21.9, 2.3, 14.1, .09, 0], [8.7, 22.4, 1.2, 14.08, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[.8, 7.8, .7]] });
  if (!piringan) { K.add('ekor_kaca', `${T.kulit(20.4, 21.5, .01, .03)} | intersect(${ATAS(5.95)})`, KACA); K.add('menara_ekor', bola(.5, .6, .48, 0, 21.8, 5.35), A); K.ulang('meriam_ekor', silinder(.05, 1.1, 0, 0, 0, 'y', 10), [[-.18, 22.5, 5.4], [.18, 22.5, 5.4]], HITAM); }
  gondola(K, 'gondola', 2.3, [[-4.6, .05, .1, .1, 2.0], [-3.0, .7, .75, .85, 1.85, 2.8], [3.4, .72, .75, .85, 1.85, 2.8], [6, .05, .15, .15, 2.2]], A); kaki(K, 'utama', cermin([[2.25, -1.6], [2.25, 1.6]]), 1.7, .65, .34, { kolom: [-.62, -.22, .22, .62], tiang: .14 }); kaki(K, 'hidung', [[0, -15.2]], 1.6, .55, .28, { kolom: [-.62, -.22, .22, .62], tiang: .13 });
  return { T, W, Z };
}

/** Badan berturbin baling pedang (A400M) */
/* ---------- ANGKUT BALING PEDANG 2013 ---------- 45,1 × 42,4 × 14,7 m. Ciri: empat baling delapan bilah melengkung seperti sabit, ekor T, sayap agak sapu, badan gemuk dengan gondola roda panjang, belalai isi bahan bakar di atas hidung. */
aset('angkut-baling-pedang-13', { nama: 'Pesawat angkut baling pedang 2013', kelompok: AG, acuan: 'A400M Atlas', tahun: 2013, ukuran: [42.4, 45.1, 14.7] }, K => {
  const A = CAT('#858e93', .6, .05), B = CAT('#757f85', .6), Z = 3.65;
  const T = new Tubuh(K, [[-21.6, .15, .15, .15, 2.7], [-21.3, .85, .78, .75, 2.72], [-19.8, 1.8, 1.85, 1.55, 2.95], [-17.6, 2.55, 2.85, 2.4, 3.4], [-15, 2.8, 2.8, 2.8, Z, 2, 2.4], [6.4, 2.8, 2.8, 2.8, Z, 2, 2.4], [11, 2.45, 2.5, 1.95, 4.2], [16.4, 1.5, 1.75, 1.05, 5.2], [22.4, .3, .5, .3, 6.2]]);
  kokpit(K, T, { y0: -19.6, y1: -16.0, zl: 3.6, yk: -17.8, yc: -17.3, lebar: .68, tebal: .11, panes: [[2.5, 32, 4.65, 5.32], [35, 64, 4.55, 5.35], [68, 100, 4.55, 5.35], [104, 118, 4.75, 5.3]] });
  const part = ruangMuat(K, T, { y0: -14.9, yA: 6.2, yB: 11.4, yC: 17.0, zl: 1.45, langit: 5.25, w: 2.0, tebal: .16, bahanPintu: B, rusuk: 1.5 });
  T.buat(A, { part, warna: [['radom', ANTARA(-40, -20.7), B]] }); T.cincin('garis', [-15, -11, -7, 2.4, 5.8, 11, 15.6]); T.jendela('jendela', [-13.8, -9, 3], 4.2, { w: .17, h: .2 }); T.pintu('pintu_awak', -1, -13.6, 2.7, .95, 1.85); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 5.0, 2.7, .95, 1.9)); K.add('belalai', `${pipa([[0, -17.6, 6.2], [0, -19.2, 6.35], [0, -21.8, 6.05]], .08)} | add(${silinder(.14, .4, 0, -21.9, 6.04, 'y', 12)})`, B);
  const W = new Sayap([[.7, -6.6, 7.4, 6.15, .15, .015], [6, -5.6, 6.5, 6.0, .15, .015], [20.3, -.9, 2.9, 5.2, .12, .012], [21.2, -.2, 1.6, 5.15, .07, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[3, 14, .74], [14.6, 20, .74]], rusuk: [8.6, 16.8], tepi: B }); punggung(K, -8, 3.6, 2.4, 6.4, .55, A); relFlap(K, W, [4.4, 7.8, 11.4], .28, 3.2, A);
  const e = Object.fromEntries([['l2', -11.0, -1], ['l1', -5.6, 1], ['r1', 5.6, -1], ['r2', 11.0, 1]].map(([n, x]) => [n, [x, W.y(Math.abs(x)) - 4.3, W.di(Math.abs(x))[3] - .45]]));
  naselProp(K, e, { R: .72, L: 6.4, Rp: 2.66, bilah: 8, bahan: A, lebar: .42, pedang: .2, naik: .15, spinner: [.46, 1.3], catSpinner: B, bahanBaling: GELAP });
  new Sirip([[6.2, 11.6, 8.2, 0, .12], [7.2, 12.8, 6.8, 0, .12], [14.2, 17.4, 4.4, 0, .1]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 7.5, z1: 13.8, u: .7 }, rusuk: [9.6, 11.8] }); pucukT(K, 16.2, 23.4, 14.3, .4, A); new Sayap([[.1, 17.8, 4.2, 14.35, .1, 0], [8.4, 20.4, 2.1, 14.15, .09, 0], [9.2, 20.9, 1.1, 14.12, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[.8, 8.2, .7]] });
  gondola(K, 'gondola', 2.65, [[-5.8, .05, .1, .1, 1.75], [-4, .85, .95, .85, 1.7, 2.8], [4.4, .88, .95, .85, 1.7, 2.8], [7.6, .05, .2, .2, 2.1]], A); kaki(K, 'utama', cermin([[2.7, -2.0], [2.7, 0], [2.7, 2.0]]), 1.6, .62, .4, { kolom: [-.34, .34], tiang: .13 }); kaki(K, 'hidung', [[0, -15.2]], 1.4, .46, .3, { kolom: [-.28, .28] });
});

/* ---------- ANGKUT DUA JET 2019 ---------- 35,2 × 35,05 × 11,8 m. Ciri: hanya dua mesin kipas besar di sayap tinggi, ekor T, badan gemuk pendek, hidung lancip menurun, rampa. */
aset('angkut-dua-jet-19', { nama: 'Pesawat angkut dua jet 2019', kelompok: AG, acuan: 'KC-390 Millennium', tahun: 2019, ukuran: [35.05, 35.2, 11.84] }, K => {
  const A = CAT('#6f7a68', .65, .05), B = CAT('#5d6858', .65), H = CAT('#7f7a63', .65), Z = 3.0;
  const T = new Tubuh(K, [[-17.0, .12, .12, .12, 2.15], [-16.7, .75, .68, .65, 2.18], [-15.2, 1.55, 1.6, 1.35, 2.42], [-13.2, 2.1, 2.3, 1.95, 2.8], [-11, 2.27, 2.25, 2.25, Z, 2, 2.3], [4.2, 2.27, 2.25, 2.25, Z, 2, 2.3], [8, 2.0, 2.05, 1.6, 3.4], [12.6, 1.2, 1.4, .85, 4.3], [17.2, .25, .4, .25, 5.0]]);
  kokpit(K, T, { y0: -15.2, y1: -12.0, zl: 2.9, yk: -13.6, yc: -13.2, lebar: .6, panes: [[2.5, 36, 3.88, 4.48], [39, 70, 3.8, 4.48], [74, 100, 3.8, 4.45]] });
  const part = ruangMuat(K, T, { y0: -11, yA: 4, yB: 8.2, yC: 12.8, zl: 1.2, langit: 4.3, w: 1.6, bahanPintu: B, rusuk: 1.3 });
  T.buat(A, { part, warna: [['radom', ANTARA(-40, -16.1), B]] }); [[-9, 2], [2.6, 1.9], [11, 1.8]].forEach(([y, r], i) => T.warna('loreng' + i, Math.max(-14, y - r * 1.3), y + r * 1.3, prismaX(ccw(bercak(y, 4.2, r, 1.6, i)), -6, 6), H)); T.cincin('garis', [-11.2, -7.8, -4.4, 1.4, 7.6, 11.4]); T.jendela('jendela', [-9.8, -3, 2.4], 3.5, { w: .16, h: .2 }); T.pintu('pintu_awak', -1, -9.6, 2.3, .85, 1.75); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 3.0, 2.3, .95, 1.8));
  const W = new Sayap([[.6, -5.4, 7.2, 5.0, .14, .014], [5.2, -3.1, 5.4, 4.85, .13, .014], [16.6, 2.4, 2.2, 4.3, .1, .01], [17.52, 3.1, 1.1, 4.25, .06, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[2.6, 11.6, .74], [12, 16.4, .74]], rusuk: [7.6], tepi: B, loreng: [[H, [[4.2, .5, 1.6, 1.4, 1], [10, .5, 1.7, 1.0, 2], [14.4, .4, 1.2, .9, 3]]]] }); punggung(K, -6.8, 3.2, 1.95, 5.15, .45, A); relFlap(K, W, [3.6, 7.2, 10.4], .24, 2.8, A);
  mesinSayap(K, W, 'jet', [[5.1, 3.9, 1.35]], .98, 3.7, { bahan: A, bilah: 18, ekor: .6 });
  new Sirip([[5.0, 8.4, 7.2, 0, .12], [6, 9.8, 5.8, 0, .12], [11.4, 13.6, 4.0, 0, .1]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 6.2, z1: 11.0, u: .72 }, rusuk: [8.4] }); pucukT(K, 12.4, 18.2, 11.5, .32, A); new Sayap([[.1, 13.8, 3.7, 11.55, .1, 0], [6.2, 16.2, 1.8, 11.4, .09, 0], [6.8, 16.6, 1, 11.38, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[.7, 6, .7]] });
  gondola(K, 'gondola', 2.2, [[-3.6, .05, .1, .1, 1.5], [-2.2, .66, .72, .7, 1.42, 2.8], [3, .68, .72, .7, 1.42, 2.8], [5.2, .05, .15, .15, 1.75]], A); kaki(K, 'utama', cermin([[2.2, -.7], [2.2, .8]]), 1.4, .52, .34, { kolom: [-.3, .3], tiang: .11 }); kaki(K, 'hidung', [[0, -11.6]], 1.2, .42, .28, { kolom: [-.25, .25] });
});

/** Keluarga angkut dua baling: badan bundar, sayap tinggi lurus, rampa. Semua ciri lewat parameter. */
function angkutDuaBaling(K, { A, B = A, C = null, d, ekor = 0, prop, sayapSt, xp, mundur = 3.1, sirip: S, stab, jend = 6, sponson = {}, panes, hidungSt, kipas = {} }) {
  // d = {R jari badan, Zc, y0 hidung, y1 ekor, yA, yB, yC, zl, zk lantai kokpit}
  const T = new Tubuh(K, [...hidungSt, [d.yd, d.R, d.R, d.R, d.Zc, 2, d.e || 2.2], [d.yA + .3, d.R, d.R, d.R, d.Zc, 2, d.e || 2.2], [lerp(d.yA, d.y1, .34), d.R * .86, d.R * .9, d.R * .68, d.Zc + d.R * .22], [lerp(d.yA, d.y1, .68), d.R * .48, d.R * .6, d.R * .36, d.Zc + d.R * .62], [d.y1, .14, .24, .14, d.Zc + d.R * .92]]);
  kokpit(K, T, { y0: d.kok[0], y1: d.kok[1], zl: d.zk, yk: d.kok[2], yc: d.kok[2] + .35, lebar: d.lebar || .52, panes });
  const part = ruangMuat(K, T, { y0: d.kok[1] + .3, yA: d.yA, yB: d.yB, yC: d.yC, zl: d.zl, langit: d.langit, w: d.w, tebal: .11, bahanPintu: B, rusuk: 1.0 });
  T.buat(A, { part, warna: [['radom', ANTARA(-60, d.radom), GELAP]] });
  if (C) d.loreng.forEach(([y, r, z = d.Zc + d.R * .5], i) => T.warna('loreng' + i, Math.max(d.kok[1] - .6, y - r * 1.3), y + r * 1.3, prismaX(ccw(bercak(y, z, r, d.R * .75, i)), -5, 5), C));
  T.cincin('garis', [d.kok[1] + .15, lerp(d.kok[1], d.yA, .34), lerp(d.kok[1], d.yA, .86), lerp(d.yA, d.y1, .4), lerp(d.yA, d.y1, .62)]); T.jendela('jendela', deret(d.kok[1] + 2.0, d.yA - 1.6, jend), d.Zc + d.R * .3, { w: .15, h: .18 }); T.pintu('pintu_awak', -1, d.kok[1] + .9, d.zl + .95, .8, 1.6); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, d.yA - .7, d.zl + .95, .9, 1.7)); bilahAntena(K, 'antena', T, [d.kok[1] + 1.4, d.yA + .6]);
  const W = new Sayap(sayapSt), b = sayapSt.at(-1)[0]; W.pasang(K, 'sayap', { bahan: A, flap: [[d.R + .3, b * .62, .73], [b * .64, b * .95, .74]], rusuk: [b * .45], tepi: GELAP, loreng: C ? [[C, [[b * .3, .5, 1.6, 1.1, 1], [b * .62, .5, 1.6, .9, 2], [b * .86, .5, 1.2, .7, 3]]]] : null }); punggung(K, sayapSt[0][1] - 1.3, sayapSt[0][1] + sayapSt[0][2] + 1.6, d.R * .82, d.Zc + d.R + .1, .32, A);
  const zp = W.di(xp)[3] - (prop.turun ?? .25), yp = W.y(xp) - mundur; naselProp(K, { l: [-xp, yp, zp], r: [xp, yp, zp] }, { bahan: A, naik: .1, ...prop });
  new Sirip(S).pasang(K, 'sirip', { bahan: A, tepi: GELAP, kemudi: { z0: S[1][0] + .1, z1: S.at(-2)[0] - .05, u: .68, part: 1 }, rusuk: [lerp(S[1][0], S.at(-1)[0], .5)] }); new Sayap(stab).pasang(K, 'stabilo', { bahan: A, tepi: GELAP, kemudi: { id: 'elev', x0: stab[0][0] + .5, x1: stab.at(-2)[0] - .05, u: .64 } });
  const g = { x: d.R * .96, y0: -2.2, y1: 2.4, z: d.zl + .05, r: .46, R: .5, W: .32, baris: [-.62, .62], ...sponson }; gondola(K, 'gondola', g.x, [[g.y0 - 1.1, .05, .08, .08, g.z + .05], [g.y0, g.r, g.r * 1.1, g.r * 1.05, g.z, 2.6], [g.y1, g.r, g.r * 1.1, g.r * 1.05, g.z, 2.6], [g.y1 + 1.6, .05, .12, .12, g.z + .25]], A);
  const yt = (g.y0 + g.y1) / 2; roda(K, 'utama', cermin(g.baris.map(b => [g.x, yt + b, g.R])), g.R, g.W); K.ulang('utama_poros', silinder(.09, g.z, 0, 0, g.z / 2 + g.R * .6), cermin(g.baris.map(b => [g.x - .02, yt + b, 0])), LOGAM); kaki(K, 'hidung', [[0, d.kok[1] + .1]], d.zl + .1, g.R * .74, .24, { kolom: [-.2, .2] });
  return { T, W };
}
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- ANGKUT DUA BALING 1967 ---------- 32,4 × 40,0 × 11,65 m. Ciri: seperti pesawat empat baling yang dipotong jadi dua mesin, badan gemuk, sayap sangat panjang, sirip berpangkal panjang, baling empat bilah besar. */
aset('angkut-dua-baling-67', { nama: 'Pesawat angkut dua baling 1967', kelompok: AG, acuan: 'Transall C-160', tahun: 1967, ukuran: [40, 32.4, 11.65] }, K => {
  const { T } = angkutDuaBaling(K, { A: HIJAU, B: HIJAU2, C: CAT('#6f6a4e', .75), jend: 5, panes: [[-13, 13, 3.6, 4.2], [16, 42, 3.6, 4.2], [46, 74, 3.55, 4.18], [78, 104, 3.55, 4.12]],
    d: { R: 2.15, Zc: 2.8, y1: 16.0, yd: -10.8, yA: 4.0, yB: 7.6, yC: 11.4, zl: 1.1, zk: 2.6, langit: 4.1, w: 1.5, kok: [-14.0, -11.2, -12.6], lebar: .6, radom: -15.3, loreng: [[-8, 2], [1, 2], [7.6, 1.8]] },
    hidungSt: [[-16.4, .06, .06, .06, 2.0], [-16.1, .6, .55, .52, 2.03], [-14.8, 1.35, 1.3, 1.1, 2.2], [-13, 1.9, 2.05, 1.7, 2.55]], xp: 5.1, mundur: 4.0, prop: { R: .72, L: 6.6, Rp: 2.74, bilah: 4, lebar: .5, turun: .3 },
    sayapSt: [[.4, -4.6, 5.0, 4.75, .15, .018], [5.6, -4.5, 4.7, 4.75, .15, .018], [19, -2.9, 2.4, 5.35, .12, .012], [20, -2.4, 1.3, 5.4, .07, 0]], sirip: [[4.6, 5.6, 10.0, 0, .03], [5.9, 9.6, 6.2, 0, .1], [10.9, 12.4, 3.2, 0, .1], [11.65, 12.9, 2.0, 0, .07]], stab: [[.4, 11.6, 3.9, 4.75, .11, 0], [6.7, 12.6, 2.1, 4.85, .1, 0], [7.2, 13, 1.2, 4.86, .07, 0]], sponson: { y0: -2.6, y1: 3.4, r: .62, R: .52, W: .38, baris: [-.9, .9] } });
});

/* ---------- ANGKUT DUA BALING 1988 ---------- 21,4 × 25,8 × 8,2 m. Ciri: kecil dan gembul, hidung tumpul pendek, dua baling empat bilah, sirip bersirip punggung, dibuat bersama Indonesia dan Spanyol. */
const CASA = (tambah, bilah, o = {}) => ({ jend: tambah ? 8 : 6, panes: [[2.5, 32, 2.66, 3.18], [35, 64, 2.62, 3.18], [68, 100, 2.62, 3.14]],
  d: { R: 1.42, Zc: 2.15, y1: 11.0 + tambah / 2, yd: -7.0 - tambah / 2, yA: 3.0 + tambah / 2, yB: 5.4 + tambah / 2, yC: 7.8 + tambah / 2, zl: 1.02, zk: 1.55, langit: 3.2, w: 1.05, kok: [-9.0 - tambah / 2, -7.0 - tambah / 2, -8.0 - tambah / 2], lebar: .42, radom: -9.7 - tambah / 2, loreng: [[-5, 1.5], [1.6, 1.6], [6.2, 1.2]] },
  hidungSt: [[-10.4 - tambah / 2, .06, .06, .06, 1.55], [-10.2 - tambah / 2, .42, .4, .38, 1.58], [-9.2 - tambah / 2, .92, .92, .82, 1.75], [-8.0 - tambah / 2, 1.28, 1.4, 1.2, 2.0]], xp: 3.35, mundur: 2.6, prop: { R: .48, L: 4.4, Rp: bilah === 6 ? 1.95 : 1.68, bilah, lebar: .32, turun: .12, spinner: [.27, .75], ...(bilah === 6 ? { pedang: .08 } : {}) },
  sayapSt: [[.3, -2.6, 3.0, 3.62, .16, .018], [4.8, -2.55, 2.95, 3.66, .16, .018], [12.3, -2.0, 1.5, 3.98, .13, .012], [12.9, -1.7, .9, 4.0, .07, 0]], sirip: [[3.3, 4.2 + tambah / 2, 6.6, 0, .03], [4.4, 7.0 + tambah / 2, 3.7, 0, .1], [7.75, 8.9 + tambah / 2, 1.7, 0, .1], [8.18 + (tambah ? .47 : 0), 9.2 + tambah / 2, 1.1, 0, .07]], stab: [[.3, 8.1 + tambah / 2, 2.4, 3.55, .11, 0], [4.9, 8.6 + tambah / 2, 1.35, 3.6, .1, 0], [5.3, 8.9 + tambah / 2, .8, 3.6, .07, 0]], sponson: { x: 1.36, y0: -1.1, y1: 1.7, r: .42, R: .42, W: .26, baris: [-.55, .55] }, ...o });
aset('angkut-dua-baling-88', { nama: 'Pesawat angkut dua baling 1988', kelompok: AG, acuan: 'CN-235', tahun: 1988, ukuran: [25.81, 21.4, 8.18] }, K => { angkutDuaBaling(K, { A: KELABU, B: KELABU2, C: CAT('#6f7a80', .65), ...CASA(0, 4) }); });
/* ---------- ANGKUT DUA BALING PANJANG 2001 ---------- 24,5 × 25,8 × 8,65 m. Ciri: adik CN-235 yang dipanjangkan, baling enam bilah, sayap berujung tegak kecil, jendela lebih banyak. */
aset('angkut-dua-baling-01', { nama: 'Pesawat angkut dua baling panjang 2001', kelompok: AG, acuan: 'C-295M', tahun: 2001, ukuran: [25.81, 24.5, 8.65] }, K => { const { W } = angkutDuaBaling(K, { A: CAT('#667056', .7), B: HIJAU2, C: CAT('#7d735a', .7), ...CASA(3.1, 6) }); DUA.forEach(([s, q]) => K.add('ujung_' + q, sirip([[3.95, -1.95, 1.3, s * 12.7, .08], [4.7, -1.3, .6, s * 12.95, .07]], 6), HIJAU)); });
/* ---------- ANGKUT DUA BALING TEMPUR 2008 ---------- 22,7 × 28,7 × 9,64 m. Ciri: seperti pesawat angkut besar yang diperkecil: badan sangat gemuk dan pendek, hidung tumpul, baling enam bilah besar, sirip tinggi. */
aset('angkut-dua-baling-08', { nama: 'Pesawat angkut dua baling gemuk 2008', kelompok: AG, acuan: 'C-27J Spartan', tahun: 2008, ukuran: [28.7, 22.7, 9.64] }, K => {
  angkutDuaBaling(K, { A: CAT('#7d878c', .62, .05), B: KELABU2, jend: 4, panes: [[2.5, 30, 3.2, 3.78], [33, 60, 3.2, 3.8], [64, 92, 3.16, 3.8], [96, 116, 3.2, 3.7]],
    d: { R: 1.78, Zc: 2.4, y1: 11.3, yd: -7.0, yA: 2.4, yB: 5.3, yC: 8.0, zl: .98, zk: 2.15, langit: 3.65, w: 1.25, kok: [-9.4, -7.2, -8.3], lebar: .52, radom: -10.5 }, hidungSt: [[-11.4, .06, .06, .06, 1.7], [-11.15, .5, .46, .44, 1.73], [-10, 1.12, 1.1, .95, 1.9], [-8.6, 1.58, 1.7, 1.45, 2.2]],
    xp: 3.9, mundur: 3.2, prop: { R: .58, L: 5.0, Rp: 2.07, bilah: 6, lebar: .38, turun: .2, pedang: .12 }, sayapSt: [[.3, -3.4, 3.6, 4.25, .16, .018], [4.6, -3.3, 3.5, 4.2, .16, .018], [13.6, -2.4, 1.8, 3.95, .13, .012], [14.35, -2, 1.0, 3.93, .07, 0]],
    sirip: [[3.9, 4.6, 6.8, 0, .03], [5.0, 7.0, 4.5, 0, .11], [9.1, 9.2, 2.2, 0, .1], [9.64, 9.6, 1.4, 0, .07]], stab: [[.3, 8.1, 3.0, 4.1, .11, 0], [5.7, 9.1, 1.5, 4.15, .1, 0], [6.2, 9.4, .9, 4.16, .07, 0]], sponson: { x: 1.72, y0: -1.4, y1: 2.0, r: .52, R: .5, W: .34, baris: [-.65, .65] } });
});

/* ---------- ANGKUT JET GEMUK 2016 ---------- 47,0 × 45,0 × 15,0 m. Ciri: badan gemuk pendek, sayap tinggi tanpa sirip ujung, empat mesin ramping, ekor T, punuk sayap menonjol, gondola roda tiga baris. */
aset('angkut-jet-gemuk-16', { nama: 'Pesawat angkut jet gemuk 2016', kelompok: AG, acuan: 'Xian Y-20', tahun: 2016, ukuran: [45, 47, 15] }, K => {
  const A = CAT('#a9b1b4', .58, .05), B = CAT('#8f989c', .58), Z = 3.8;
  const T = new Tubuh(K, [[-23, .15, .15, .15, 2.75], [-22.7, .85, .78, .76, 2.78], [-21.2, 1.8, 1.8, 1.55, 3.0], [-18.8, 2.55, 2.85, 2.35, 3.5], [-16, 2.85, 2.85, 2.85, Z, 2, 2.2], [6.6, 2.85, 2.85, 2.85, Z, 2, 2.2], [11.4, 2.55, 2.6, 2.05, 4.35], [17, 1.6, 1.85, 1.15, 5.35], [22.8, .3, .5, .3, 6.4]]);
  kokpit(K, T, { y0: -20.8, y1: -17.2, zl: 3.65, yk: -19.0, yc: -18.5, lebar: .68, tebal: .11, panes: panesUmum(4.72, 5.38) });
  const part = ruangMuat(K, T, { y0: -16, yA: 6.4, yB: 11.4, yC: 17.2, zl: 1.45, langit: 5.35, w: 2.0, tebal: .16, bahanPintu: B, rusuk: 1.5 });
  T.buat(A, { part, warna: [['radom', ANTARA(-40, -21.9), B]] }); T.cincin('garis', [-16.2, -12, -8, 2.6, 6, 11.6, 16]); T.jendela('jendela', [-14.6, -8, 4], 4.4, { w: .17, h: .2 }); T.pintu('pintu_awak', -1, -14.4, 2.8, .95, 1.85); DUA.forEach(([s, n]) => T.pintu('pintu_terjun_' + n, s, 5.0, 2.8, .95, 1.9)); bilahAntena(K, 'antena', T, [-14, 8.6]);
  const W = new Sayap([[.7, -8, 10.2, 6.45, .14, .014], [7, -4.4, 7.4, 6.25, .13, .014], [21.4, 4.6, 3.1, 5.35, .1, .01], [22.5, 5.5, 1.6, 5.28, .06, 0]]); W.pasang(K, 'sayap', { bahan: A, flap: [[3.4, 14.8, .74], [15.4, 21, .74]], rusuk: [9.4, 18], tepi: B }); punggung(K, -10, 5, 2.5, 6.75, .75, A); relFlap(K, W, [6, 9.8, 13.4], .34, 4.2, A);
  mesinSayap(K, W, 'jet', [[7.4, 4.7, 1.55], [12.6, 4.4, 1.5]], .92, 5.4, { bahan: A, ekor: .7, bilah: 16, gaya: 'lurus', keluar: .78 });
  new Sirip([[6.0, 11.8, 8.8, 0, .12], [7, 13.2, 7.4, 0, .12], [14.4, 18.2, 5.0, 0, .1]]).pasang(K, 'sirip', { bahan: A, kemudi: { z0: 7.3, z1: 14, u: .72 }, rusuk: [9.4, 11.8] }); pucukT(K, 17, 24, 14.6, .4, A); new Sayap([[.1, 18.6, 4.8, 14.65, .1, 0], [8, 21.8, 2.3, 14.4, .09, 0], [8.7, 22.3, 1.2, 14.38, .07, 0]]).pasang(K, 'stabilo', { bahan: A, flap: [[.8, 7.8, .7]] });
  gondola(K, 'gondola', 2.7, [[-5.6, .05, .1, .1, 1.8], [-3.8, .85, .95, .85, 1.7, 2.8], [4.2, .88, .95, .85, 1.7, 2.8], [7.2, .05, .2, .2, 2.1]], A); kaki(K, 'utama', cermin([[2.7, -1.9], [2.7, 0], [2.7, 1.9]]), 1.6, .6, .38, { kolom: [-.34, .34], tiang: .13 }); kaki(K, 'hidung', [[0, -16.4]], 1.5, .46, .3, { kolom: [-.28, .28] });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-besar-2.mjs', ASET);
