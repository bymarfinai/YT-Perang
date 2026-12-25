// Kit alutsista: pesawat baling-baling tambahan: dua mesin, kapal terbang, dan angkut raksasa Perang Dunia II (termasuk yang dipakai KNIL dan AURI). Resep `pesawat()` dan arti datanya di kit-alut-baling-10.mjs.
// Pakai: node tools/forma/kit-alut-baling-13.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { resep, KP, KS, KB, KA, KL } from './kit-alut-baling-10.mjs';
import { kipas, tiangLicin, kawat, tempel, Bentuk, rodaPesawat, senapanBola, jendela, kacaAngin, larasMG, cermin, LOGAM, GELAP, KNALPOT, DALAM, badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, lingkar, deret, DUA, CAT, HITAM, BENING, BESI, KROM, KANVAS, LAMPU, M, hex, tulis } from './kit-alut-baling.mjs';
export const DATA = {};
const ASET = {}, pesawat = resep(ASET, DATA), J2 = L => L[0] + L.slice(1).map(q => ` | add(${q})`).join('');
const tiang = (K, J, nm, p, q, c = .12, t = .05, bahan = J.A) => DUA.forEach(([s, n]) => K.add(nm + n, tiangLicin([s * p[0], J.Y(p[1]), p[2]], [s * q[0], J.Y(q[1]), q[2]], c, t), bahan));

/* ================= pengebom dan serang dua mesin ================= */
/* Ciri: badan DALAM berperut buncit, kubah kaca bulat di hidung, dua kanopi terpisah, sayap tengah, mesin bundar tergantung di depan sayap. Tulang punggung pengebom Hindia Belanda 1937–1942. P 13,64 × L 21,49 × T 4,7 */
pesawat('pengebom-perut-buncit-37', ['Pengebom perut buncit KNIL', KB, 'Martin 139WH-2 (dipakai KNIL 1937–1942)', 1937, [21.49, 13.64, 4.7]], {
  cat: { atas: '#5b644c', bawah: '#8f979a' }, k: .35, o: 4.6,
  badan: [[.0, .12, .2, .2, 2.75, 2.2], [.3, .42, .55, .55, 2.75, 2.3], [1.2, .6, .78, .95, 2.75, 2.4], [2.6, .66, .86, 1.12, 2.75, 2.5], [5.5, .66, .84, 1.08, 2.77, 2.5], [8, .54, .72, .72, 2.86, 2.4], [10.6, .28, .42, .34, 3.0, 2.2], [13.2, .05, .1, .08, 3.14]],
  hidungKaca: { sampai: .95, dalam: 1.5, bingkai: [.35], rel: [[90, .2, .95], [150, .2, .95], [30, .2, .95], [0, .2, .95], [180, .2, .95], [-90, .2, .95]], lantai: -.5 },
  kursi: [{ s: 4.1, setir: 1 }, { s: 8.35, hadap: 180, z: 2.78 }], kanopi: [{ st: [[2.95, .3, 3.62, 2.5], [3.4, .42, 4.0, 2.6], [4.1, .44, 4.1, 2.5], [5.0, .4, 4.02, 2.4], [5.7, .24, 3.66]], bingkai: [3.4, 4.1, 4.9], ruas: [[3.42], [4.9, 'kanopi']], geser: ['pz', 0, -.7] }, { st: [[7.4, .24, 3.62, 2.4], [7.8, .38, 3.92, 2.5], [8.4, .39, 3.98, 2.4], [9.1, .32, 3.8, 2.3], [9.6, .2, 3.52]], bingkai: [7.8, 8.4, 9.0] }],
  tembak: [{ jenis: 'kubah', id: 'kubah', s: 1.5, R: .42, laras: 1, tinggi: .5, L: .8, benam: .08 }, { jenis: 'bola', id: 'mgbelakang', s: 9.45, z: 3.68, L: .7, dalam: .15 }, { jenis: 'pinggang', s: 9.3, d: -50, uk: [.5, .3] }],
  ruangBom: { s: [3.9, 6.4], w: .4, zA: 2.7, bom: [[.2, 2.15, .15, 1.4]] },
  sayap: { st: [[.45, 3.7, 3.5, 2.6, .18], [2.6, 3.85, 3.25, 2.62, .17], [10.745, 5.3, 1.35, 3.25, .1]], r: 1.0, ail: [6.0, 10.2, .8], flap: [[.7, 1.7, .8], [3.2, 5.9, .8]] }, ekor: { st: [[.05, 11.2, 1.9, 3.12, .1], [3.3, 11.7, 1.05, 3.12, .08]], r: .5, elev: [.3, 3.0, 12.45] },
  sirip: [{ st: [[3.05, 12.5, .8], [3.4, 11.7, 1.75], [3.9, 11.9, 1.5], [4.5, 12.25, 1.05], [4.75, 12.55, .6]], kemudi: [3.07, 4.7, 12.85, 12.85] }],
  nasel: [{ x: 2.6, st: [[2.75, .62, .6, .62, 2.6], [3.6, .56, .52, .72, 2.55, 2.2], [5.4, .5, .42, .74, 2.55, 2.3], [7.4, .1, .12, .14, 2.62]], mesin: { s: 1.75, z: 2.6, R: .68, L: 1.05, mulut: .52, n: 9 }, kipas: { s: 1.5, z: 2.6, R: 1.65, spinner: [.16, .36] } }],
  roda: { utama: { x: 2.6, s: 3.95, R: .52, W: .28, sa: 4.1, za: 2.05, pintu: [.4, .7, 1.5] }, ekor: { s: 11.6, R: .2 } }, jendela: [[[2.2], 5, .5, .4]], panel: [1.7, 2.8, 6.7, 9.9, 11.4], garis: [[-15, 1.2, 12]], pitot: [-8, 4.6], antena: [6.2, 3.56, 12.4, 4.7, .5],
}, () => 0);

/* Ciri: hidung padat bersenapan ENAM–DELAPAN, badan ramping sempit, dua mesin bundar sangat besar, sirip tunggal tinggi, ekor mendatar menekuk naik, roda hidung. Dipakai AURI 1960–1976. P 15,47 × L 21,34 × T 5,64 */
pesawat('serang-penyerbu-44', ['Pengebom serang penyerbu', KB, 'Douglas A-26B / B-26B Invader (dipakai AURI)', 1944, [21.34, 15.47, 5.64]], {
  cat: { atas: '#59643f', bawah: '#8f979a', hidung: '#59643f' }, k: .3, o: 5.3,
  badan: [[0, .1, .1, .1, 2.15], [.2, .32, .32, .32, 2.16, 2.1], [1.1, .52, .56, .56, 2.2, 2.3], [2.6, .6, .76, .72, 2.26, 2.4], [4.2, .62, .84, .76, 2.3, 2.5], [8.2, .6, .8, .74, 2.32, 2.5], [10.5, .46, .62, .56, 2.46, 2.4], [13, .24, .38, .32, 2.66, 2.2], [15.2, .04, .1, .08, 2.86]],
  kursi: [{ s: 3.75, w: .52, dampingan: .25, z: 2.57 }, { s: 9.3, hadap: 180, z: 2.2, w: .38 }], kanopi: [{ st: [[2.6, .36, 3.12, 2.6], [3.05, .54, 3.66, 3], [3.75, .59, 3.82, 3], [4.5, .52, 3.74, 2.6], [5.2, .28, 3.24]], bingkai: [3.05, 4.4], rel: [90, 45], ruas: [[3.08], [4.4, 'kanopi']] }, { st: [[8.5, .26, 3.18, 2.5], [8.9, .37, 3.38, 2.5], [9.6, .37, 3.4, 2.4], [10.2, .24, 3.12]], bingkai: [8.9, 9.55] }],
  tembak: [{ jenis: 'kubah', id: 'kubah1', s: 7.7, R: .45, laras: 2, tinggi: .4, L: 1.0, arah: 180, tutup: 1, benam: .05 }, { jenis: 'kubah', id: 'kubah2', s: 8.0, R: .42, laras: 2, tinggi: .36, L: .9, arah: 180, bawah: true, tutup: 1, benam: .05 }],
  ruangBom: { s: [4.6, 6.9], w: .42, zA: 2.5, bom: [[.21, 1.95, .16, 1.5]] },
  sayap: { st: [[.5, 4.75, 3.2, 2.62, .16], [3.0, 4.85, 2.85, 2.72, .15], [10.67, 5.65, 1.25, 3.12, .1]], r: .3, g: .35, ail: [6.4, 10.2, .8], flap: [[.7, 2.2, .78], [3.8, 6.3, .78]] }, ekor: { st: [[.05, 12.9, 1.75, 2.88, .1], [3.4, 13.6, .95, 3.4, .08]], r: .3, elev: [.3, 3.1, 14.15] },
  sirip: [{ st: [[2.8, 14.5, .8], [3.1, 13.0, 2.2], [3.6, 13.4, 1.8], [5.3, 14.2, 1.1], [5.62, 14.45, .75]], kemudi: [2.82, 5.6, 14.75, 14.95] }],
  nasel: [{ x: 2.98, st: [[3.35, .69, .69, .69, 2.55], [4.6, .62, .6, .7, 2.52, 2.1], [6.6, .5, .5, .66, 2.52, 2.2], [9.1, .06, .1, .1, 2.66]], mesin: { s: 1.95, z: 2.55, R: .74, L: 1.45, mulut: .46, n: 9, baris: 2 }, kipas: { s: 1.65, z: 2.55, R: 1.92, lebar: .38, spinner: [.2, .42] }, panel: [4.2, 5.4] }],
  roda: { utama: { x: 2.98, s: 6.7, R: .56, W: .34, sa: 6.55, za: 2.0, pintu: [.5, .7, 1.7] }, hidung: { s: 1.75, R: .42, W: .24, sa: 1.9 } }, laras: [[deret(1.95, 2.45, 3).flatMap(z => [[.12, .35, z - .1], [.3, .55, z - .1]]), .45, .02], [[[4.6, 5.0, 2.7], [4.95, 5.05, 2.72], [5.3, 5.1, 2.74]], .4, .02]],
  muatan: [['roket', 6.6, 5.2, 2.5, 4, .42, .02], ['bom', 5.7, 5.1, 2.1, .18, 1.5]], panel: [1.1, 2.35, 5.4, 10.8, 12.6], garis: [[-10, 1.2, 13]], pitot: [-9.6, 5.5], antena: [5.6, 3.16, 14.2, 5.4, .4],
}, (K, J) => { K.poros.kanopi = [.5, 3.0, -J.Y(3.8)]; K.gerak.kanopi = ['z', 0, -1.1]; });

/* Ciri: "perampok": badan torpedo bulat licin, SAYAP PENDEK di atas bahu, dua mesin raksasa berempat bilah, kubah punggung dan ekor, sirip tunggal besar. P 17,75 × L 21,64 × T 6,55 */
pesawat('pengebom-torpedo-bulat-43', ['Pengebom sedang badan torpedo', KB, 'Martin B-26B Marauder', 1943, [21.64, 17.75, 6.55]], {
  cat: { atas: '#5c6249', bawah: '#8f979a' }, k: .3, o: 6.0,
  badan: [[0, .12, .12, .12, 2.55], [.15, .4, .4, .42, 2.55], [.7, .75, .76, .8, 2.55], [1.8, .98, 1.0, 1.04, 2.55], [3.5, 1.05, 1.1, 1.1, 2.55], [9, 1.05, 1.1, 1.1, 2.56], [12, .84, .92, .86, 2.72], [15, .5, .62, .5, 2.95], [16.9, .38, .5, .4, 3.08]],
  hidungKaca: { sampai: 1.35, dalam: 2.2, bingkai: [.35, .8], rel: [[90, .3, 1.35], [40, .3, 1.35], [140, .3, 1.35], [-10, .3, 1.35], [190, .3, 1.35]], lantai: -.5 },
  kursi: [{ s: 3.2, w: .72, dampingan: .34, z: 3.07 }], kanopi: [{ st: [[2.05, .5, 3.62, 2.6], [2.55, .74, 4.16, 2.8], [3.2, .8, 4.33, 2.8], [3.9, .7, 4.24, 2.5], [4.6, .4, 3.72]], bingkai: [2.55, 3.2, 3.85], rel: [90, 55, 30] }],
  tembak: [{ jenis: 'kubah', id: 'kubah1', s: 10.6, R: .52, laras: 2, tinggi: .55, arah: 180, benam: .08 }, { jenis: 'ujung', id: 'mgekor', L: .6, laras: 2 }, { jenis: 'pinggang', s: 12.3, d: -8, uk: [.7, .5] }, { jenis: 'bola', id: 'mghidung', s: .12, z: 2.55, arah: 0, dongak: 2, L: .6 }],
  ruangBom: { s: [5.0, 8.2], w: .5, zA: 2.6, bom: [[.25, 1.95, .17, 1.6], [.25, 2.35, .17, 1.6]] },
  sayap: { st: [[.6, 5.1, 3.4, 3.35, .16], [3.2, 5.25, 3.0, 3.35, .16], [10.82, 6.15, 1.35, 3.4, .1]], r: .35, g: .35, ail: [6.5, 10.3, .8], flap: [[.9, 2.3, .78], [4.0, 6.4, .78]] }, ekor: { st: [[.05, 14.2, 2.2, 3.5, .1], [4.25, 15.0, 1.2, 4.05, .08]], r: .3, elev: [.6, 3.9, 15.75] },
  sirip: [{ st: [[3.4, 14.3, 2.6], [3.9, 14.6, 2.4], [5.6, 15.3, 1.75], [6.35, 15.65, 1.35], [6.54, 15.85, 1.0]], kemudi: [3.55, 6.5, 16.1, 16.45] }],
  nasel: [{ x: 3.1, st: [[3.8, .74, .72, .78, 2.95], [5.2, .7, .56, .92, 2.9, 2.2], [7.6, .6, .42, .86, 2.9, 2.3], [10.2, .08, .1, .12, 3.1]], mesin: { s: 2.45, z: 2.95, R: .78, L: 1.4, mulut: .5, n: 9, baris: 2 }, kipas: { s: 2.1, z: 2.95, R: 2.05, n: 4, lebar: .36, spinner: [.24, .5] }, panel: [4.6, 6] }],
  roda: { utama: { x: 3.1, s: 7.0, R: .6, W: .36, sa: 6.9, za: 2.15, pintu: [.55, .8, 1.9] }, hidung: { s: 2.0, R: .42, W: .26, sa: 2.1 } }, panel: [1.75, 4.7, 9.4, 12.9, 14.6], garis: [[0, 1.6, 16]], jendela: [[[2.4, 9.3], 16, .4, .34]], pitot: [-9.8, 6], antena: [5.0, 3.62, 15.4, 6.2, .45],
}, (K, J) => { DUA.forEach(([s, n]) => { K.add('pipi_' + n, badan([[J.Y(3.2), .05, .1, .1, 2.2], [J.Y(3.6), .13, .26, .26, 2.2, 2.6], [J.Y(4.6), .13, .26, .26, 2.2, 2.6], [J.Y(5.3), .03, .08, .08, 2.2]], { xc: s * 1.06, seg: 16 }), J.A); larasMG(K, 'mgpipi', [[s * 1.12, J.Y(3.6), 2.32], [s * 1.12, J.Y(3.6), 2.08]], .6, .02); K.ulang('corong_' + n, bola(.16, .5, .13, 0, 0, 0, 14), [[s * 3.1 - .34, J.Y(3.3), 3.72], [s * 3.1 + .34, J.Y(3.3), 3.72]], J.A); }); });

/* Ciri: "janda hitam": pemburu malam raksasa HITAM berbadan tengah + dua batang ekor, hidung radar plastik, kubah empat senapan di punggung, tiga awak. P 15,11 × L 20,11 × T 4,47 */
pesawat('pemburu-malam-janda-hitam-44', ['Pemburu malam berbadan tiga', KP, 'Northrop P-61B Black Widow', 1944, [20.11, 15.11, 4.47]], {
  cat: { atas: '#23262b', bawah: '#23262b', bingkai: '#3a3f45' }, satuWarna: 1, o: 5.4,
  badan: [[0, .12, .12, .12, 2.2], [.25, .4, .4, .4, 2.2], [1.0, .56, .58, .58, 2.2, 2.1], [2.6, .6, .74, .72, 2.22, 2.3], [4.5, .62, .86, .76, 2.24, 2.4], [7, .6, .84, .74, 2.26, 2.4], [9.0, .48, .6, .56, 2.32, 2.3], [10.2, .3, .36, .36, 2.36], [10.7, .16, .18, .18, 2.36]],
  zona: [[0, 1.35, '#4a4f54']],
  kursi: [{ s: 3.3, setir: 1 }, { s: 4.85, peran: 'penembak', panel: false }, { s: 9.05, hadap: 180, peran: 'operator radar', z: 1.98 }], kanopi: [{ st: [[2.2, .32, 2.96, 2.6], [2.65, .46, 3.36, 2.7], [3.3, .48, 3.46, 2.6], [3.95, .46, 3.46, 2.6], [4.2, .46, 3.68, 2.6], [4.9, .47, 3.76, 2.5], [5.5, .42, 3.6, 2.4], [6.0, .28, 3.12]], bingkai: [2.65, 3.3, 3.95, 4.7, 5.4], rel: [90, 45] }, { st: [[8.2, .28, 3.02, 2.4], [8.6, .4, 3.12, 2.5], [9.2, .4, 3.12, 2.4], [9.9, .32, 2.92, 2.3], [10.35, .2, 2.68]], bingkai: [8.6, 9.2, 9.85] }],
  tembak: [{ jenis: 'kubah', id: 'kubah1', s: 6.75, R: .55, laras: 2, jarak: .3, tinggi: .4, tutup: 1, L: 1.1, benam: .06 }],
  sayap: { st: [[.5, 4.6, 3.3, 2.5, .16], [3.1, 4.7, 3.05, 2.55, .16], [10.055, 5.65, 1.35, 2.98, .1]], r: .45, ail: [7.9, 9.7, .78], flap: [[.7, 2.3, .76], [3.8, 7.7, .76]] }, ekor: { st: [[.0, 13.05, 1.5, 2.72, .1], [2.55, 13.05, 1.5, 2.72, .1]], r: 0, elev: [.05, 2.35, 14.0, 14.0] },
  sirip: [{ x: 2.62, st: [[2.35, 13.3, 1.4], [2.75, 12.7, 2.2], [3.3, 13.1, 1.75], [4.2, 13.6, 1.15], [4.44, 13.85, .75]], kemudi: [2.8, 4.42, 14.3, 14.3] }],
  nasel: [{ x: 2.62, st: [[3.4, .68, .66, .7, 2.4], [4.8, .62, .6, .76, 2.38, 2.1], [7.2, .48, .46, .6, 2.42, 2.1], [9.6, .24, .26, .28, 2.52], [12.4, .16, .2, .18, 2.62], [14.4, .06, .1, .08, 2.68]], mesin: { s: 2.0, z: 2.4, R: .71, L: 1.45, mulut: .48, n: 9, baris: 2 }, kipas: { s: 1.7, z: 2.4, R: 1.86, n: 4, lebar: .34, spinner: [.22, .48] }, panel: [4.6, 6.6, 9.2] }],
  roda: { utama: { x: 2.62, s: 6.6, R: .56, W: .32, sa: 6.4, za: 1.85, pintu: [.45, .7, 1.6] }, hidung: { s: 2.0, R: .38, W: .22, sa: 2.1 } }, muatan: [['tangki', 5.0, 4.9, 1.9, .34, 3.2]], laras: [[[[.2, 4.2, 1.5], [.38, 4.2, 1.56]], 1.0, .028, .5]], panel: [1.35, 2.1, 7.9], pitot: [-9.2, 5.4],
}, (K, J) => {});

/* Ciri: hidung kaca panjang TERPOTONG MIRING tidak simetris, badan ramping, dua mesin bundar kecil di sayap tengah, kubah punggung setengah tenggelam. P 13,0 × L 17,17 × T 3,0 */
pesawat('pengebom-hidung-miring-39', ['Pengebom ringan hidung kaca', KB, 'Bristol Blenheim Mk IV', 1939, [17.17, 13.0, 3.6]], {
  cat: { atas: '#4a5539', bawah: '#8fa5b0' }, kamo: { warna: ['#6e5d40'], n: 6, r: 2.0, benih: 39 }, k: .35, o: 4.6,
  badan: [[0, .22, .16, .24, 1.95, 2.3], [.3, .4, .3, .42, 1.95, 2.5], [1.2, .48, .42, .5, 1.96, 2.5], [2.6, .52, .56, .56, 2.0, 2.4], [5, .54, .64, .62, 2.02, 2.3], [7.5, .46, .58, .52, 2.08, 2.2], [10, .26, .36, .3, 2.2], [12.6, .04, .1, .08, 2.36]],
  hidungKaca: { sampai: 1.75, dalam: 2.3, bingkai: [.5, 1.1], rel: [[90, .1, 1.75], [45, .1, 1.75], [135, .1, 1.75], [5, .1, 1.75], [175, .1, 1.75]], lantai: -.42 },
  kursi: [{ s: 2.95, setir: 1, w: .4 }], kanopi: [{ st: [[1.8, .34, 2.52, 2.5], [2.3, .46, 2.98, 2.6], [2.95, .48, 3.18, 2.5], [3.7, .43, 3.06, 2.4], [4.4, .26, 2.72]], bingkai: [2.3, 2.95, 3.65], rel: [90, 45], ruas: [[2.32], [3.65, 'kanopi']], geser: ['pz', 0, -.6] }],
  tembak: [{ jenis: 'kubah', id: 'kubah1', s: 7.55, R: .46, laras: 2, tinggi: .5, arah: 180, L: .8, benam: .1 }],
  ruangBom: { s: [3.7, 5.8], w: .36, zA: 2.1, bom: [[.18, 1.72, .12, 1.2]] },
  sayap: { st: [[.45, 3.2, 2.95, 2.05, .16], [2.3, 3.3, 2.75, 2.06, .16], [8.585, 4.3, 1.3, 2.55, .1]], r: .8, ail: [5.0, 8.0, .8], flap: [[.6, 1.6, .8], [3.0, 4.9, .8]] }, ekor: { st: [[.05, 10.5, 1.65, 2.38, .1], [1.9, 10.7, 1.35, 2.38, .09], [2.6, 11.0, .95, 2.38, .07]], r: .4, elev: [.25, 2.4, 11.55] },
  sirip: [{ st: [[2.25, 11.9, .75], [2.6, 11.2, 1.55], [3.1, 11.4, 1.35], [3.7, 11.8, .95], [3.95, 12.1, .5]], kemudi: [2.27, 3.92, 12.2, 12.2] }],
  nasel: [{ x: 2.3, st: [[2.35, .54, .54, .56, 2.02], [3.4, .5, .48, .6, 2.0, 2.1], [5.0, .4, .36, .5, 2.0, 2.1], [6.6, .06, .1, .1, 2.08]], mesin: { s: 1.5, z: 2.02, R: .6, L: .95, mulut: .46, n: 9 }, kipas: { s: 1.25, z: 2.02, R: 1.52, spinner: [.17, .38] } }],
  roda: { utama: { x: 2.3, s: 3.45, R: .46, W: .26, sa: 3.75, za: 1.52, pintu: [.4, .6, 1.2] }, ekor: { s: 11.3, R: .17 } }, laras: [[[[-4.2, 3.6, 2.14]].map(([x, s, z]) => [Math.abs(x), s, z]), .3]], panel: [2.45, 6.6, 8.8, 10.2], garis: [[10, 2, 12]], pitot: [-6.2, 3.7], antena: [4.9, 2.68, 11.8, 3.85, .4],
});

/* Ciri: "PENSIL TERBANG": badan sangat ramping, kepala kaca bulat berkotak-kotak seperti mata lalat, dua sirip tegak, dua mesin bundar kecil. Blitz London 1940. P 15,8 × L 18 × T 4,56 */
pesawat('pengebom-pensil-40', ['Pengebom pensil terbang', KB, 'Dornier Do 17Z-2', 1940, [18.0, 15.8, 4.56]], {
  cat: { atas: '#4a5746', bawah: '#93a7ad' }, kamo: { warna: ['#38433a'], n: 6, r: 1.8, benih: 17 }, k: .35, o: 5.2,
  badan: [[0, .22, .22, .22, 2.5], [.2, .5, .46, .5, 2.5], [.8, .66, .62, .74, 2.5, 2.2], [2.0, .68, .72, .86, 2.5, 2.3], [3.6, .66, .74, .78, 2.5, 2.3], [5.5, .58, .7, .56, 2.52, 2.4], [8, .46, .56, .42, 2.6, 2.4], [11, .3, .4, .28, 2.72, 2.2], [15.6, .06, .12, .1, 2.9]],
  hidungKaca: { sampai: 1.5, dalam: 2.2, bingkai: [.25, .6, 1.05], rel: [90, 50, 130, 10, 170, -30, -150].map(d => [d, .2, 1.5]), lantai: -.45 },
  kursi: [{ s: 2.85, setir: 1, w: .46, lantai: .34 }], kanopi: [{ st: [[1.6, .44, 3.16, 2.6], [2.1, .58, 3.58, 2.7], [2.8, .62, 3.74, 2.6], [3.6, .58, 3.68, 2.5], [4.2, .46, 3.48, 2.3], [4.6, .3, 3.24]], bingkai: [2.1, 2.7, 3.3, 3.9], rel: [90, 55, 28], ruas: [[2.7], [3.3, 'kanopi']], geser: ['pz', 0, .55] }],
  tembak: [{ jenis: 'bola', id: 'mgbelakang', s: 4.45, z: 3.42, L: .75 }, { jenis: 'bola', id: 'mghidung', s: .2, z: 2.45, arah: 0, L: .7, dongak: 2 }, { jenis: 'bola', id: 'mgsamping', x: .56, s: 3.75, z: 3.2, L: .6, dalam: .1 }],
  ruangBom: { s: [4.6, 7.0], w: .36, zA: 2.6, bom: [[.18, 2.3, .1, 1.1], [.18, 2.56, .1, 1.1]] },
  sayap: { st: [[.5, 4.3, 4.0, 2.9, .15], [2.3, 4.35, 3.85, 2.92, .15], [9.0, 5.3, 1.7, 3.12, .1]], r: 1.1, ail: [5.4, 8.4, .8], flap: [[.6, 1.5, .8], [3.0, 5.3, .8]] }, ekor: { st: [[.05, 13.6, 1.7, 3.0, .1], [3.0, 13.75, 1.45, 3.0, .09]], r: .1, elev: [.3, 2.9, 14.65] },
  sirip: [{ x: 2.95, st: [[2.55, 14.2, .7], [2.85, 13.7, 1.4], [3.4, 13.75, 1.45], [4.1, 14.05, 1.1], [4.35, 14.35, .6]], kemudi: [2.57, 4.3, 14.6, 14.6] }],
  nasel: [{ x: 2.3, st: [[3.4, .6, .6, .62, 2.62], [4.6, .54, .5, .68, 2.6, 2.1], [6.6, .44, .36, .62, 2.58, 2.2], [8.9, .06, .1, .1, 2.72]], mesin: { s: 2.35, z: 2.62, R: .66, L: 1.1, mulut: .48, n: 9 }, kipas: { s: 2.05, z: 2.62, R: 1.8, spinner: [.22, .5] } }],
  roda: { utama: { x: 2.3, s: 4.9, R: .53, W: .3, sa: 5.1, za: 2.05, pintu: [.45, .7, 1.6] }, ekor: { s: 13.8, R: .19 } }, panel: [4.4, 7.4, 9.6, 12], garis: [[0, 4.5, 15]], pitot: [-7, 4.7], antena: [5.0, 3.22, 14.0, 3.1, .5],
});

/* Ciri: "mata terbang": kabin seperti RUMAH KACA di tengah, dua batang ekor ramping, sayap lurus, dua mesin sebaris kecil. Pengintai garis depan Timur. P 12,03 × L 18,4 × T 3,1 */
pesawat('pengintai-rumah-kaca-41', ['Pengintai rumah kaca berekor kembar', KL, 'Focke-Wulf Fw 189A-2 Uhu', 1941, [18.4, 12.03, 3.7]], {
  cat: { atas: '#4a5746', bawah: '#93a7ad', bingkai: '#38433a' }, kamo: { warna: ['#38433a'], n: 5, r: 1.8, benih: 89 }, k: .3, o: 4.3,
  badan: [[1.0, .3, .3, .34, 1.98, 2.4], [1.2, .56, .56, .58, 1.98, 2.6], [2.2, .68, .7, .72, 1.98, 2.8], [3.6, .7, .74, .72, 1.98, 2.8], [5.4, .56, .64, .56, 2.02, 2.5], [6.5, .34, .42, .36, 2.06, 2.2], [6.8, .28, .34, .3, 2.06]],
  hidungKaca: { sampai: 2.0, dalam: 2.3, bingkai: [1.25, 1.6], rel: [90, 60, 120, 28, 152, 0, 180, -30, -150].map(d => [d, 1.2, 2.0]), lantai: -.55, isi: false },
  kursi: [{ s: 2.95, z: 1.72, w: .56, setir: 1, dampingan: .28, depan: .5, belakang: .4, lubang: true }, { s: 5.1, hadap: 180, w: .4 }], kanopi: [{ st: [[1.85, .52, 2.62, 2.8], [2.2, .62, 2.92, 3], [2.8, .65, 3.02, 3.2], [4.0, .6, 3.02, 2.8], [5.2, .5, 2.98, 2.6], [5.9, .4, 2.8, 2.4], [6.4, .26, 2.46]], bingkai: [2.2, 2.55, 3.35, 4.0, 4.6, 5.2, 5.85], rel: [90, 45] }],
  tembak: [{ jenis: 'ujung', id: 'mgekor', L: .5, laras: 2, jarak: .1, Lm: .6 }],
  sayap: { st: [[.5, 2.9, 2.7, 1.86, .15], [2.35, 2.95, 2.6, 1.9, .15], [9.2, 3.55, 1.05, 2.4, .1]], r: .6, ail: [5.6, 8.6, .78], flap: [[.7, 1.8, .78], [2.9, 5.5, .78]] }, ekor: { st: [[.0, 10.7, 1.15, 2.2, .09], [2.3, 10.7, 1.15, 2.2, .09]], r: 0, elev: [.05, 2.15, 11.45, 11.45] },
  sirip: [{ x: 2.35, st: [[1.75, 11.0, .8], [2.1, 10.5, 1.4], [2.6, 10.65, 1.25], [3.2, 10.95, .95], [3.4, 11.15, .65]], kemudi: [1.77, 3.36, 11.5, 11.5] }],
  nasel: [{ x: 2.35, st: [[.75, .22, .22, .24, 1.84], [1.1, .34, .34, .4, 1.84], [2.6, .38, .36, .46, 1.84, 2.2], [4.6, .3, .28, .36, 1.92], [7, .18, .2, .2, 2.04], [11.6, .07, .1, .1, 2.18]], kipas: { s: .5, z: 1.84, R: 1.42, n: 2, spinner: [.23, .5] }, gas: [1.5, 2.4, 6, 1.98], panel: [1.4, 4.4, 7] }],
  roda: { utama: { x: 2.35, s: 2.9, R: .4, W: .22, sa: 3.1, za: 1.5, pintu: [.34, .5, 1.1] }, ekor: { s: 11.3, R: .14, W: .09, zR: 1.35 }, sudut: .1 }, muatan: [['bom', 3.3, 2.9, 1.42, .1, 1.1]], panel: [5.6], pitot: [-7.6, 3.2],
});

/* Ciri: "pembuka kaleng": kokpit segitiga kecil berkaca tebal, badan bersisi miring, MERIAM BESAR menggantung di perut, dua mesin radial Prancis. Pembasmi tank. P 9,75 × L 14,2 × T 3,25 */
pesawat('serang-pembuka-kaleng-43', ['Pembasmi tank pembuka kaleng', KS, 'Henschel Hs 129B-2', 1943, [14.2, 9.75, 3.25]], {
  cat: { atas: '#4a5746', bawah: '#93a7ad' }, kamo: { warna: ['#a08a5c'], n: 7, r: 1.1, benih: 29 }, k: .3, o: 3.4, bidik: 0,
  badan: [[.2, .24, .16, .3, 1.75, 2.6, 3], [.55, .36, .26, .5, 1.75, 2.4, 3.5], [1.6, .4, .46, .62, 1.75, 1.7, 4], [2.9, .42, .72, .66, 1.75, 1.6, 4], [4.4, .4, .68, .6, 1.76, 1.7, 3.5], [6.2, .28, .46, .4, 1.84, 1.9, 2.6], [8, .13, .24, .18, 1.94], [9.5, .03, .08, .06, 2.02]],
  kursi: [{ s: 2.75, w: .33 }], kanopi: [{ st: [[1.65, .24, 2.2, 1.8], [2.1, .35, 2.66, 2.1], [2.75, .37, 2.9, 2.1], [3.45, .32, 2.8, 2], [4.0, .2, 2.5]], bingkai: [2.1, 3.3], ruas: [[2.12], [3.3, 'kanopi']], geser: ['pz', 0, -.6] }],
  sayap: { st: [[.36, 2.4, 2.35, 1.62, .15], [1.95, 2.45, 2.2, 1.6, .15], [7.1, 3.15, 1.0, 2.0, .1]], r: .35, ail: [4.2, 6.7, .8], flap: [[.6, 1.4, .8], [2.5, 4.1, .8]] }, ekor: { st: [[.05, 7.9, 1.15, 2.14, .1], [2.3, 8.2, .75, 2.14, .08]], r: .3, elev: [.2, 2.1, 8.6] },
  sirip: [{ st: [[1.95, 8.95, .6], [2.25, 8.1, 1.45], [2.7, 8.4, 1.15], [3.3, 8.7, .8], [3.45, 8.85, .55]], kemudi: [1.97, 3.42, 9.1, 9.1] }],
  nasel: [{ x: 1.95, st: [[1.85, .5, .5, .52, 1.66], [2.9, .46, .42, .56, 1.62, 2.1], [4.4, .34, .3, .46, 1.6], [5.8, .06, .08, .1, 1.66]], mesin: { s: 1.0, z: 1.66, R: .55, L: .95, mulut: .4, n: 7, baris: 2 }, kipas: { s: .75, z: 1.66, R: 1.25, spinner: [.2, .42] } }],
  roda: { utama: { x: 1.95, s: 2.65, R: .4, W: .24, sa: 2.95, za: 1.25, pintu: [.36, .5, .95] }, ekor: { s: 8.3, R: .15 } }, laras: [[[[.42, 1.4, 1.9], [.42, 1.6, 1.62]], .55, .022]], panel: [1.55, 4.6, 6, 7.4], garis: [[-35, .7, 8]], pitot: [-6.4, 2.9], antena: [4.4, 2.42, 8.7, 3.4, .35],
}, (K, J) => { K.add('peti_meriam', badan([[J.Y(1.9), .14, .16, .16, .98, 3], [J.Y(2.3), .22, .24, .24, .96, 3.5], [J.Y(4.2), .2, .24, .2, .98, 3.5], [J.Y(4.9), .05, .08, .06, 1.06, 3]], { seg: 20 }), J.P); K.add('laras_meriam', `${bubutY([[0, 0], [.045, 0], [.045, 1.75], [.075, 1.77], [.075, 2.0], [.03, 2.0], [.03, 1.9], [0, 1.9]], 0, J.Y(2.1), .94, 14)}`, HITAM); });

/* Ciri: "ANAK PANAH": mesin di hidung DAN di ekor, baling-baling depan dan belakang, sirip silang empat arah, roda hidung sangat tinggi. Pemburu bermesin piston tercepat Jerman. P 13,85 × L 13,8 × T 5,0 */
pesawat('pemburu-anak-panah-44', ['Pemburu dua mesin depan belakang', KP, 'Dornier Do 335A-0 Pfeil', 1944, [13.8, 13.85, 5.0]], {
  cat: { atas: '#4c5a48', bawah: '#93a7ad', spinner: '#2f3a2d' }, kamo: { warna: ['#3a4639'], n: 6, r: 1.7, benih: 35 }, k: .3, o: 5.2, bidik: 1,
  badan: [[1.0, .54, .54, .54, 2.75], [1.6, .58, .58, .6, 2.75], [3, .58, .62, .72, 2.75, 2.2], [4.6, .56, .7, .8, 2.76, 2.3], [6.4, .54, .72, .92, 2.78, 2.3], [8.6, .48, .62, .84, 2.8, 2.2], [10.8, .38, .46, .5, 2.84], [12.9, .24, .26, .26, 2.86]],
  kipas: { s: .72, z: 2.75, R: 1.75, lebar: .38, spinner: [.36, .78] }, gas: [1.95, 3.0, 6, 2.95],
  kursi: [{ s: 5.15 }], kanopi: [{ st: [[4.15, .28, 3.5, 2.4], [4.55, .4, 3.96, 2.5], [5.15, .43, 4.14, 2.4], [5.85, .38, 4.02, 2.3], [6.6, .2, 3.56]], bingkai: [4.55, 5.15, 5.8], ruas: [[4.57], [5.8, 'kanopi']] }],
  sayap: { st: [[.5, 4.7, 3.7, 2.4, .15], [6.9, 6.55, 1.55, 2.9, .1]], r: .25, g: .35, ail: [4.2, 6.5, .8], flap: [.8, 4.1, .8] }, ekor: { st: [[.05, 10.35, 1.7, 2.86, .1], [2.8, 11.0, 1.0, 2.86, .08]], r: .25, elev: [.4, 2.6, 11.55] },
  sirip: [{ st: [[3.05, 10.1, 2.1], [3.5, 10.4, 1.85], [4.7, 11.0, 1.25], [4.98, 11.2, .95]], kemudi: [3.4, 4.95, 11.75, 11.85] }, { st: [[1.35, 11.1, .9], [1.65, 10.85, 1.3], [2.5, 10.4, 1.8]], kemudi: [1.37, 2.3, 11.75, 11.75] }],
  roda: { utama: { x: 2.1, s: 6.6, R: .5, W: .3, sa: 6.4, sumur: [1.2, 6.5, .5] }, hidung: { s: 2.6, R: .4, W: .24, sa: 2.75 } }, laras: [[[[.17, 1.6, 3.28]], .3], [[[2.6, 5.3, 2.52]], .8, .03]], panel: [1.55, 3.4, 7.0, 8.4, 10.6, 12.2], garis: [[-10, 1.7, 12]], pitot: [-6.3, 6.2],
}, (K, J) => {
  K.poros.kanopi = [.42, 3.4, -J.Y(5.2)]; K.gerak.kanopi = ['z', 0, -1.1];
  K.add('kerah', bubutY([[.38, 0], [.48, .02], [.54, -.05], [.54, -.16], [.42, -.16], [.38, 0]], 0, J.Y(.9), 2.75, 28), J.HD); K.add('kerah_dalam', silinder(.5, .02, 0, J.Y(1.0), 2.75, 'y', 24), HITAM);
  const y = J.Y(13.1), z = 2.86; K.add('r_baling2_spinner', bubutY([[0, .2], [.24, .2], [.24, 0], [.2, -.3], [.1, -.58], [0, -.7]], 0, y, z, 20), J.SP);
  const bl = deret(.16, 1, 7).map(u => { const w = .34 * (u < .4 ? .6 + u : u > .85 ? 1 - (u - .85) * 2.4 : 1), k = (50 - 32 * u) / 57.3, t = w * .055; return `(${(u * 1.62).toFixed(3)},[${[[-.5, 0], [-.25, -.8], [.15, -1], [.5, 0], [.15, 1], [-.25, .8]].map(([a, b]) => [a * w, b * t]).map(([a, b]) => `(${(a * Math.cos(k) - b * Math.sin(k)).toFixed(4)},${(a * Math.sin(k) + b * Math.cos(k)).toFixed(4)})`).join(',')}])`; });
  const put = [60, 180, 300]; K.ulang('r_baling2_bilah', `loft([${bl.join(',')}])`, put.map(() => [0, y, z]), CAT('#2a2b2d', .5, .2), put.map(a => [0, a, 0])); K.poros.baling2 = [0, z, -y]; K.gerak.baling2 = ['z', 0, 99];
  K.add('corong_belakang', badan([[J.Y(6.7), .34, .1, .3, 1.98, 3.5], [J.Y(7.4), .38, .1, .36, 2.0, 3.5], [J.Y(9.6), .16, .1, .1, 2.12, 3]], { seg: 18 }), J.P); K.add('corong_mulut', kotak(.56, .02, .28, 0, J.Y(6.695), 1.86, .06), HITAM); });

/* Ciri: paling ramping dan elok: hidung bulat licin menyatu kanopi panjang, dua mesin bundar kecil berselubung rapat, dua awak berjauhan; pengintai cepat di langit Hindia Belanda. P 11 × L 14,7 × T 3,88 */
pesawat('pengintai-cepat-dinah-41', ['Pengintai cepat dua mesin', KL, 'Mitsubishi Ki-46-II', 1941, [14.7, 11.0, 3.88]], {
  cat: { atas: '#7d8a78', bawah: '#a9ada6', spinner: '#6a5648' }, k: .25, o: 3.9,
  badan: [[0, .08, .08, .08, 2.0], [.25, .3, .28, .3, 2.0], [1.2, .46, .46, .48, 2.02], [2.6, .5, .56, .56, 2.05, 2.1], [4.8, .48, .58, .54, 2.08, 2.1], [7, .34, .44, .4, 2.14], [9, .16, .26, .2, 2.24], [10.7, .03, .08, .06, 2.32]],
  kursi: [{ s: 2.55, w: .36 }, { s: 5.7, hadap: 180, w: .34, z: 2.04 }], kanopi: [{ st: [[1.25, .3, 2.5, 2.3], [1.75, .43, 2.98, 2.4], [2.55, .47, 3.22, 2.4], [3.4, .42, 3.08, 2.3], [4.2, .26, 2.72]], bingkai: [1.75, 2.45, 3.2], rel: [90, 45], ruas: [[1.77], [3.2, 'kanopi']], geser: ['pz', 0, -.7] }, { st: [[4.75, .24, 2.72, 2.3], [5.2, .35, 3.12, 2.4], [5.9, .36, 3.2, 2.3], [6.5, .22, 2.72]], bingkai: [5.2, 5.75] }],
  tembak: [{ jenis: 'bola', id: 'mgbelakang', s: 6.25, z: 2.88, L: .65, dalam: .15 }],
  sayap: { st: [[.42, 3.0, 2.75, 1.92, .15], [2.05, 3.15, 2.45, 1.94, .14], [7.35, 4.0, .95, 2.42, .09]], r: .6, ail: [4.5, 6.8, .8], flap: [[.6, 1.4, .8], [2.7, 4.4, .8]] }, ekor: { st: [[.05, 8.95, 1.3, 2.42, .1], [2.4, 9.3, .75, 2.42, .07]], r: .4, elev: [.2, 2.2, 9.75] },
  sirip: [{ st: [[2.25, 10.1, .65], [2.55, 9.3, 1.45], [3.0, 9.6, 1.1], [3.6, 10.0, .7], [3.78, 10.2, .4]], kemudi: [2.27, 3.75, 10.25, 10.25] }],
  nasel: [{ x: 2.05, st: [[2.2, .54, .54, .56, 1.95], [3.4, .48, .46, .58, 1.93, 2.1], [5.0, .34, .32, .44, 1.93], [6.6, .05, .08, .08, 2.0]], mesin: { s: 1.15, z: 1.95, R: .59, L: 1.1, mulut: .38, n: 7, baris: 2, sirip: 10 }, kipas: { s: .92, z: 1.95, R: 1.47, spinner: [.22, .52] } }],
  roda: { utama: { x: 2.05, s: 2.85, R: .43, W: .24, sa: 3.15, za: 1.48, pintu: [.38, .55, 1.15] }, ekor: { s: 9.4, R: .15 } }, panel: [1.1, 4.4, 6.7, 8.3], garis: [[5, 1.2, 9]], pitot: [-6.6, 3.7], antena: [4.4, 2.68, 10.0, 3.7, .35],
});

/* Ciri: "MALAIKAT MAUT" Belanda: badan tengah pendek berhidung delapan senapan, dua batang ekor kotak, ekor kerucut kaca penembak. Pembela Rotterdam 10 Mei 1940. P 10,87 × L 17,16 × T 3,8 */
pesawat('pemburu-ekor-kembar-belanda-38', ['Pemburu berat ekor kembar Belanda', KP, 'Fokker G.IA', 1938, [17.16, 10.87, 3.8]], {
  cat: { atas: '#5a5e42', bawah: '#6b5a45' }, kamo: { warna: ['#b3a27c', '#6b5040'], n: [6, 4], r: [1.3, 1.2], benih: 1 }, k: .25, o: 3.9,
  badan: [[.3, .1, .1, .1, 2.02], [.45, .32, .32, .32, 2.02], [1.3, .48, .5, .5, 2.04], [2.8, .55, .7, .62, 2.06, 2.2], [4.6, .54, .74, .62, 2.08, 2.2], [6.0, .44, .56, .52, 2.12], [6.9, .34, .4, .4, 2.14]],
  kursi: [{ s: 2.95 }, { s: 6.0, hadap: 180, z: 2.0, w: .34 }], kanopi: [{ st: [[1.85, .32, 2.7, 2.5], [2.3, .44, 3.16, 2.6], [2.95, .47, 3.3, 2.5], [3.8, .43, 3.24, 2.4], [4.6, .32, 2.92]], bingkai: [2.3, 2.95, 3.7], rel: [90, 45], ruas: [[2.32], [3.7, 'kanopi']] }, { st: [[5.05, .32, 2.92, 2.4], [5.4, .4, 3.14, 2.4], [6.1, .39, 3.14, 2.3], [6.7, .28, 2.76]], bingkai: [5.4, 6.0] }],
  tembak: [{ jenis: 'ujung', id: 'mgekor', L: .75, laras: 1, Lm: .7 }],
  sayap: { st: [[.45, 2.7, 3.1, 2.16, .16], [2.5, 2.8, 2.85, 2.18, .16], [8.58, 3.85, 1.2, 2.55, .1]], r: .8, ail: [5.4, 8.0, .8], flap: [[.7, 1.8, .8], [3.2, 5.3, .8]] }, ekor: { st: [[.0, 9.35, 1.25, 2.52, .09], [2.45, 9.35, 1.25, 2.52, .09]], r: 0, elev: [.05, 2.25, 10.2, 10.2] },
  sirip: [{ x: 2.5, st: [[2.1, 9.75, .85], [2.45, 9.2, 1.5], [3.0, 9.35, 1.35], [3.5, 9.6, 1.0], [3.7, 9.85, .6]], kemudi: [2.12, 3.66, 10.2, 10.2] }],
  nasel: [{ x: 2.5, st: [[1.6, .56, .56, .58, 2.08], [2.8, .52, .5, .62, 2.06, 2.3], [4.6, .4, .4, .5, 2.08, 2.6], [7, .22, .28, .28, 2.2, 2.8], [10.3, .07, .14, .12, 2.38]], mesin: { s: .65, z: 2.08, R: .62, L: 1.0, mulut: .46, n: 9 }, kipas: { s: .4, z: 2.08, R: 1.5, spinner: [.18, .4] }, panel: [3, 5.6, 8] }],
  roda: { utama: { x: 2.5, s: 2.55, R: .45, W: .25, sa: 2.85, za: 1.6, pintu: [.4, .6, 1.25] }, ekor: { s: 9.6, R: .16, zR: 1.45 }, sudut: .14 }, laras: [[deret(1.88, 2.18, 4).map(z => [.13, .75, z]).concat(deret(1.88, 2.18, 4).map(z => [.29, .95, z])), .45, .018]], panel: [1.1, 5.0], pitot: [-7.8, 3.5],
}, (K, J) => { K.poros.kanopi = [.44, 2.7, -J.Y(3)]; K.gerak.kanopi = ['z', 0, -1.1]; });

/* Ciri: hidung kaca bulat dengan kubah depan, badan gemuk melengkung, sayap besar menyatu, dua mesin bundar, torpedo di perut. Pengebom jarak jauh yang menyerang Berlin 1941. P 14,8 × L 21,44 × T 4,1 */
pesawat('pengebom-jauh-soviet-41', ['Pengebom jarak jauh Soviet', KB, 'Ilyushin Il-4 (DB-3F)', 1941, [21.44, 14.8, 4.1]], {
  cat: { atas: '#4c5b3c', bawah: '#8fabba' }, kamo: { warna: ['#2f352c'], n: 6, r: 2.0, benih: 4 }, k: .35, o: 5.0,
  badan: [[0, .12, .12, .12, 2.1], [.2, .42, .4, .42, 2.1], [.9, .6, .6, .66, 2.12], [2.4, .68, .74, .8, 2.16, 2.1], [4.6, .72, .84, .86, 2.2, 2.1], [7.4, .62, .78, .74, 2.24, 2.1], [10, .36, .5, .42, 2.36], [12.6, .13, .22, .17, 2.52], [14.5, .03, .08, .06, 2.62]],
  hidungKaca: { sampai: 1.35, dalam: 2.0, bingkai: [.35, .8], rel: [90, 45, 135, 0, 180, -45, -135].map(d => [d, .25, 1.35]), lantai: -.45 },
  kursi: [{ s: 3.35, setir: 1, w: .4 }], kanopi: [{ st: [[2.15, .34, 2.92, 2.4], [2.65, .48, 3.34, 2.5], [3.35, .5, 3.52, 2.4], [4.1, .44, 3.38, 2.3], [5.0, .24, 3.06]], bingkai: [2.65, 3.35, 4.05], ruas: [[2.67], [4.05, 'kanopi']], geser: ['pz', 0, -.7] }],
  tembak: [{ jenis: 'kubah', id: 'kubah1', s: 8.0, R: .5, laras: 1, tinggi: .55, arah: 180, benam: .1 }, { jenis: 'bola', id: 'mghidung', s: .2, z: 2.1, arah: 0, L: .65 }],
  sayap: { st: [[.6, 3.9, 4.1, 1.95, .16], [2.6, 4.05, 3.6, 1.9, .16], [10.72, 5.6, 1.35, 2.65, .1]], r: 1.0, ail: [6.2, 10.0, .8], flap: [[.8, 1.8, .82], [3.4, 6.1, .82]] }, ekor: { st: [[.05, 11.9, 1.85, 2.66, .1], [3.2, 12.4, 1.0, 2.66, .08]], r: .5, elev: [.3, 2.9, 13.1] },
  sirip: [{ st: [[2.55, 13.6, .85], [2.9, 12.6, 1.95], [3.5, 12.95, 1.55], [4.3, 13.5, 1.0], [4.55, 13.8, .55]], kemudi: [2.57, 4.5, 13.95, 13.95] }],
  nasel: [{ x: 2.6, st: [[2.85, .64, .64, .66, 1.98], [4.0, .58, .56, .66, 1.96, 2.1], [5.8, .46, .42, .56, 1.96], [7.9, .06, .1, .1, 2.02]], mesin: { s: 1.75, z: 1.98, R: .7, L: 1.15, mulut: .46, n: 7, baris: 2 }, kipas: { s: 1.45, z: 1.98, R: 1.65, spinner: [.24, .52] } }],
  roda: { utama: { x: 2.6, s: 4.25, R: .5, W: .3, sa: 4.55, za: 1.42, pintu: [.44, .6, 1.1] }, ekor: { s: 12.6, R: .19 }, sudut: .135 }, muatan: [['torpedo', 0, 3.3, 1.2, .225, 5.2]], panel: [1.9, 5.4, 9.2, 11], garis: [[5, 1.5, 13]], pitot: [-8.4, 4.8], antena: [5.6, 3.02, 13.4, 4.5, .45],
});

/* ================= kapal terbang & raksasa ================= */
/* Ciri: "LANDAK TERBANG": kapal terbang putih bertingkat dua, dasar perahu berundak dalam, empat mesin di sayap tinggi tebal, tiga kubah senapan, sirip tunggal raksasa. Pemburu U-boat. Berdiri di atas roda pendarat (beaching). P 26 × L 34,39 × T 10,0 */
pesawat('kapal-terbang-landak-40', ['Kapal terbang empat mesin patroli', KA, 'Short Sunderland Mk III', 1940, [34.39, 26.0, 10.0]], {
  cat: { atas: '#8a969b', bawah: '#d9d9d2', bingkai: '#6d787d' }, k: .1, o: 9.0, seg: 30,
  badan: [[.25, .5, .5, .9, 3.9, 2.4, 1.6], [.7, .85, .95, 1.6, 3.8, 2.5, 1.45], [2, 1.35, 1.45, 2.25, 3.7, 2.7, 1.35], [4.5, 1.58, 2.0, 2.5, 3.65, 2.8, 1.3], [9.5, 1.58, 2.15, 2.5, 3.65, 2.6, 1.3], [12.4, 1.5, 2.1, 2.45, 3.7, 2.4, 1.35], [12.7, 1.48, 2.08, 1.95, 3.7, 2.4, 1.5], [17, .95, 1.5, 1.5, 4.05, 2.2, 1.5], [21, .55, .85, .85, 4.5, 2.1, 1.8], [25, .45, .6, .5, 4.85]],
  kursi: [{ s: 4.0, w: .95, dampingan: .48, depan: .8, z: 5.05, lantai: .42 }], kanopi: [{ st: [[2.8, .8, 5.5, 3], [3.3, 1.1, 6.14, 3.2], [4.0, 1.14, 6.32, 3], [4.9, 1.05, 6.24, 2.7], [5.8, .7, 5.82]], bingkai: [3.3, 3.75, 4.3, 4.85], rel: [90, 58, 30], r: .022 }],
  tembak: [{ jenis: 'kubah', id: 'kubah1', s: 1.35, R: .62, laras: 1, tinggi: .75, L: .95, benam: .35 }, { jenis: 'kubah', id: 'kubah2', s: 13.6, R: .6, laras: 2, tinggi: .65, arah: 180, benam: .1 }, { jenis: 'ujung', id: 'mgekor', L: .95, laras: 2, jarak: .2, Lm: .8 }],
  sayap: { st: [[.05, 6.3, 6.6, 5.75, .17], [2.0, 6.4, 6.4, 5.75, .17], [17.19, 9.1, 2.2, 6.25, .1]], r: 1.6, ail: [11, 16.2, .8], flap: [1.6, 10.6, .78] }, ekor: { st: [[.05, 20.9, 3.2, 5.55, .11], [5.4, 21.6, 1.9, 5.75, .09]], r: .9, elev: [.5, 5.0, 23.0] },
  sirip: [{ st: [[5.1, 20.2, 4.2], [5.8, 20.9, 3.6], [7.5, 21.6, 3.0], [9.2, 22.4, 2.2], [9.9, 23.1, 1.3]], kemudi: [5.4, 9.8, 23.4, 23.5] }],
  nasel: [{ x: 3.1, st: [[5.1, .72, .72, .74, 5.75], [6.6, .7, .66, .72, 5.78], [9, .4, .5, .5, 5.8]], mesin: { s: 3.95, z: 5.75, R: .76, L: 1.2, mulut: .56, n: 9 }, kipas: { s: 3.65, z: 5.75, R: 1.95, lebar: .34, spinner: [.2, .42] } }, { x: 6.9, st: [[5.6, .72, .72, .74, 5.85], [7.1, .7, .64, .7, 5.88], [9.3, .4, .5, .46, 5.9]], mesin: { s: 4.45, z: 5.85, R: .76, L: 1.2, mulut: .56, n: 9 }, kipas: { s: 4.15, z: 5.85, R: 1.95, lebar: .34, spinner: [.2, .42] } }],
  roda: { utama: { jenis: 'sendiri', s: 9.0, R: .55, x: 2.0 } }, jendela: [[[4.6, 7.2, 8.8, 10.4, 14.2], -6, .36, .36, .5], [[7.4, 8.6, 9.8, 11], 32, .34, .34, .5]], panel: [2.4, 6, 9.2, 14.6, 18, 21.5], garis: [[8, 1.5, 22]], pitot: [-13, 8], antena: [6.2, 5.78, 23, 9.8, .7],
}, (K, J) => {
  const y = J.Y;
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'r' + n, s * 2.05, y(9.0), .55, .3, s); K.add('roda_darat_' + n, `${tiangLicin([s * 1.8, y(9.0), .55], [s * 1.35, y(9.0), 4.0], .24, .12)} | add(${tiangLicin([s * 1.8, y(9.0), .55], [s * .75, y(9.5), 1.8], .16, .09)}) | add(${silinder(.07, .5, s * 1.9, y(9.0), .55, 'x', 12)})`, CAT('#c9a23c', .6));
    const x = s * 13.2, z = 3.1; K.add('apung_' + n, badan([[y(6.4), .06, .06, .06, z + .1], [y(7), .36, .3, .4, z, 2, 1.5], [y(8.4), .46, .34, .5, z, 2, 1.5], [y(9.6), .3, .26, .36, z + .05, 2, 1.6], [y(11), .05, .08, .06, z + .15]], { xc: x, seg: 18 }), J.P); [7.4, 9.2].forEach(q => K.add('apung_tiang_' + n, `${tiangLicin([x, y(q), z + .25], [x - .45, y(q + .9), 6.0], .16, .06)} | add(${tiangLicin([x, y(q), z + .25], [x + .45, y(q + .9), 6.05], .16, .06)})`, J.P)); });
  rodaPesawat(K, 'fc', 0, y(21), .4, .22, 1); K.add('roda_ekor_kaki', `${tiangLicin([-.2, y(21), .4], [-.12, y(21.1), 3.72], .14, .07)} | add(${tiangLicin([.2, y(21), .4], [.12, y(21.1), 3.72], .14, .07)}) | add(${tiangLicin([-.2, y(21), .4], [-.1, y(19.4), 3.3], .1, .06)}) | add(${tiangLicin([.2, y(21), .4], [.1, y(19.4), 3.3], .1, .06)})`, CAT('#c9a23c', .6));
  K.ulang('antena_radar', J2([kotak(.03, .03, .8), kotak(.4, .02, .02, 0, 0, .3), kotak(.4, .02, .02, 0, 0, 0), kotak(.4, .02, .02, 0, 0, -.3)]), deret(12.8, 16.4, 4).map(q => [0, y(q), J.B.atas(y(q)) + .35]), GELAP); K.add('pintu', tempel(J.B, y(3.1), 180, [.75, 1.3, .03], { tanam: .6 }), CAT('#7d888d', .7)); });

/* Ciri: kapal terbang Jepang terbaik: lambung sangat TINGGI dan sempit, sayap di pundak dengan empat mesin, sirip tunggal tinggi, penekan percikan di hidung, lima kubah meriam. Pernah mengebom Pearl Harbor kedua kali. P 28,13 × L 38 × T 9,15 */
pesawat('kapal-terbang-emily-42', ['Kapal terbang patroli Jepang', KA, 'Kawanishi H8K2', 1942, [38.0, 28.13, 9.15]], {
  cat: { atas: '#43523c', bawah: '#a9ada6', bingkai: '#3a4538', spinner: '#6a5648' }, k: .1, o: 9.4, seg: 30,
  badan: [[.7, .5, .55, .8, 3.7, 2.4, 1.7], [1.2, .85, .95, 1.6, 3.6, 2.5, 1.5], [2.6, 1.25, 1.55, 2.3, 3.5, 2.6, 1.35], [5.5, 1.5, 1.95, 2.55, 3.45, 2.8, 1.3], [11, 1.5, 2.05, 2.55, 3.45, 2.7, 1.3], [13.4, 1.45, 2.0, 2.4, 3.5, 2.5, 1.35], [13.7, 1.44, 2.0, 2.0, 3.5, 2.5, 1.5], [18, 1.0, 1.5, 1.35, 3.85, 2.2, 1.6], [22.5, .6, .9, .8, 4.3, 2.1, 1.8], [26.9, .42, .55, .5, 4.7]],
  kursi: [{ s: 5.2, w: .9, dampingan: .46, depan: .8, z: 4.7, lantai: .42 }], kanopi: [{ st: [[3.9, .75, 5.2, 3], [4.4, 1.02, 5.78, 3.2], [5.2, 1.08, 5.96, 3], [6.1, 1.0, 5.9, 2.7], [7.0, .66, 5.5]], bingkai: [4.4, 5.0, 5.6, 6.1], rel: [90, 55, 28], r: .022 }],
  tembak: [{ jenis: 'ujung', id: 'mghidung', depan: true, L: .7, laras: 1, Lm: .8 }, { jenis: 'kubah', id: 'kubah1', s: 13.4, R: .62, laras: 1, tinggi: .7, arah: 180, L: 1.2, benam: .1 }, { jenis: 'ujung', id: 'mgekor', L: .95, laras: 1, Lm: .9 }, { jenis: 'pinggang', s: 16.2, d: 10, uk: [.9, .7] }],
  sayap: { st: [[.05, 7.6, 6.0, 5.4, .16], [2.0, 7.7, 5.8, 5.4, .16], [19.0, 9.7, 2.0, 6.2, .09]], r: 1.5, ail: [11.5, 18, .8], flap: [1.6, 11.2, .76] }, ekor: { st: [[.05, 23.2, 3.0, 5.2, .1], [5.6, 24.0, 1.7, 5.4, .08]], r: .8, elev: [.5, 5.2, 25.1] },
  sirip: [{ st: [[4.95, 21.4, 5.4], [5.6, 23.2, 3.6], [6.6, 23.6, 3.1], [8.4, 24.4, 2.2], [9.1, 25.1, 1.2]], kemudi: [5.4, 9.0, 25.4, 25.6] }],
  nasel: [{ x: 3.7, st: [[6.35, .7, .7, .72, 5.45], [8, .68, .62, .7, 5.5], [10.4, .4, .5, .45, 5.52]], mesin: { s: 5.0, z: 5.45, R: .74, L: 1.4, mulut: .48, n: 7, baris: 2 }, kipas: { s: 4.7, z: 5.45, R: 1.95, n: 4, lebar: .32, spinner: [.24, .55] } }, { x: 8.3, st: [[6.85, .7, .7, .72, 5.65], [8.5, .68, .58, .68, 5.7], [10.8, .4, .45, .42, 5.72]], mesin: { s: 5.5, z: 5.65, R: .74, L: 1.4, mulut: .48, n: 7, baris: 2 }, kipas: { s: 5.2, z: 5.65, R: 1.95, n: 4, lebar: .32, spinner: [.24, .55] } }],
  roda: { utama: { jenis: 'sendiri', s: 10.3, R: .55, x: 2.0 } }, jendela: [[[3.2, 7.6, 9.4, 11.4, 15], 2, .36, .36, .5]], panel: [2.4, 7.4, 10.8, 15.6, 19, 23], garis: [[8, 1.5, 24]], pitot: [-14, 9], antena: [7.4, 5.46, 25, 9.0, .7],
}, (K, J) => {
  const y = J.Y, KN = CAT('#8d9296', .5, .3);
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'r' + n, s * 1.95, y(10.3), .55, .3, s); K.add('roda_darat_' + n, `${tiangLicin([s * 1.7, y(10.3), .55], [s * 1.3, y(10.3), 3.7], .24, .12)} | add(${tiangLicin([s * 1.7, y(10.3), .55], [s * .7, y(10.8), 1.65], .16, .09)}) | add(${silinder(.07, .5, s * 1.8, y(10.3), .55, 'x', 12)})`, KN);
    const x = s * 14.4, z = 2.75; K.add('apung_' + n, badan([[y(7), .06, .06, .06, z + .1], [y(7.6), .36, .3, .4, z, 2, 1.5], [y(9), .46, .34, .5, z, 2, 1.5], [y(10.2), .3, .26, .36, z + .05, 2, 1.6], [y(11.6), .05, .08, .06, z + .15]], { xc: x, seg: 18 }), J.P); K.add('apung_tiang_' + n, `${tiangLicin([x, y(9), z + .2], [x, y(10), 5.95], .5, .1)}`, J.P);
    K.add('penekan_percik_' + n, pipa([1.4, 2.2, 3.2, 4.4].map(q => { const p = J.titik(q, s > 0 ? -38 : 218); return [p[0] + s * .04, p[1], p[2]]; }), .05), J.P); });
  rodaPesawat(K, 'fc', 0, y(22.6), .4, .22, 1); K.add('roda_ekor_kaki', `${tiangLicin([-.2, y(22.6), .4], [-.12, y(22.7), 3.6], .14, .07)} | add(${tiangLicin([.2, y(22.6), .4], [.12, y(22.7), 3.6], .14, .07)}) | add(${tiangLicin([-.2, y(22.6), .4], [-.1, y(21), 3.3], .1, .06)}) | add(${tiangLicin([.2, y(22.6), .4], [.1, y(21), 3.3], .1, .06)})`, KN); });

/* Ciri: "RAKSASA": angkut kain terbesar Perang Dunia II: hidung setinggi rumah yang TERBUKA seperti kerang, enam mesin, sayap 55 m bertopang, sepuluh roda di bak samping. Bisa memuat truk atau tank ringan. P 28,15 × L 55 × T 10,15 */
pesawat('angkut-raksasa-enam-mesin-42', ['Angkut raksasa enam mesin', KA, 'Messerschmitt Me 323D Gigant', 1942, [55.0, 28.15, 10.15]], {
  cat: { atas: '#4a5746', bawah: '#93a7ad', sayap: '#4a5746' }, k: .15, o: 9.0, seg: 28,
  badan: [[.35, .5, 1.0, .9, 2.6, 2.4, 3], [.8, 1.15, 1.9, 1.55, 2.6, 2.6, 3.5], [2.2, 1.72, 2.75, 1.85, 2.6, 2.8, 5], [4.2, 1.85, 3.1, 1.9, 2.6, 3, 6], [10.5, 1.85, 3.1, 1.9, 2.6, 3, 6], [15, 1.4, 2.5, 1.4, 3.1, 3, 5], [21, .75, 1.35, .75, 4.0, 2.8, 4], [27.4, .15, .3, .25, 4.9, 2.6, 3]],
  kursi: [{ s: 5.0, w: .9, dampingan: .48, depan: .8, z: 5.45, lantai: .42, lubang: true }], kanopi: [{ st: [[3.7, .75, 5.75, 3], [4.2, 1.02, 6.46, 3.2], [5.0, 1.06, 6.66, 3], [5.8, .98, 6.56, 2.7], [6.6, .7, 5.9]], bingkai: [4.2, 4.95, 5.7], rel: [90, 50], r: .024 }],
  sayap: { st: [[.05, 6.6, 7.2, 5.55, .17], [9.5, 6.9, 6.3, 5.75, .16], [27.5, 9.2, 2.3, 7.0, .1]], r: .6, g: .3, ail: [15, 26.5, .8], flap: [2.2, 14.5, .82] }, ekor: { st: [[.05, 23.6, 3.6, 5.35, .1], [9.0, 24.3, 2.4, 5.35, .08]], r: .3, elev: [.6, 8.6, 25.9] },
  sirip: [{ st: [[4.9, 23.0, 4.6], [6.0, 23.6, 4.2], [8.4, 24.5, 3.3], [10.1, 25.3, 2.4]], kemudi: [5.3, 10.05, 26.0, 26.3] }],
  nasel: [4.0, 8.0, 12.2].map((x, i) => ({ x, st: [[5.2 + i * .25, .56, .56, .58, 5.8 + i * .2], [6.6 + i * .25, .54, .5, .56, 5.8 + i * .2], [8.6 + i * .25, .3, .36, .34, 5.8 + i * .2]], mesin: { s: 4.2 + i * .25, z: 5.8 + i * .2, R: .6, L: 1.05, mulut: .46, n: 7 }, kipas: { s: 3.95 + i * .25, z: 5.8 + i * .2, R: 1.65, lebar: .28, spinner: [.18, .38] } })),
  roda: { utama: { jenis: 'sendiri', s: 8.0, R: .5, x: 2.1 } }, jendela: [[[7, 9, 11, 13], 28, .5, .4]], panel: [2.7, 6.4, 8.6, 12.4, 17, 21, 25], garis: [[42, 2.8, 26], [0, 12.6, 26]], pitot: [-20, 9],
}, (K, J) => {
  const y = J.Y, B = J.B;
  // bak roda: lima roda per sisi
  DUA.forEach(([s, n]) => { K.add('bak_roda_' + n, badan([[y(4.2), .1, .3, .25, 1.05, 3], [y(4.9), .42, .48, .42, 1.0, 3.5], [y(10.6), .42, .48, .42, 1.0, 3.5], [y(11.6), .1, .3, .2, 1.1, 3]], { xc: s * 2.05, seg: 20 }), J.A);
    deret(5.3, 10.3, 5).forEach((q, i) => { const R = i < 2 ? .46 : .52; rodaPesawat(K, 'r' + n + (i || ''), s * 2.3, y(q), R, .3, s); }); K.add('poros_' + n, J2(deret(5.3, 10.3, 5).map((q, i) => silinder(.06, .7, s * 2.05, y(q), i < 2 ? .46 : .52, 'x', 10))), BESI);
    K.add('topang_' + n, `${tiangLicin([s * 1.82, y(8.4), 2.0], [s * 7.6, y(8.6), 5.35], .34, .12)}`, J.A); K.add('garis_pintu_' + n, pipa(deret(0, 1, 6).map(u => { const p = B.titik(y(2.68), (s > 0 ? 88 - u * 170 : 92 + u * 170)); return [p[0] + s * .01, p[1], p[2]]; }), .02), HITAM);
    K.ulang('engsel_' + n, silinder(.07, .3, 0, 0, 0, 'z', 10), [1.4, 3.0, 4.6].map(z => { const d = B.sudutDi(y(2.68), z), p = B.titik(y(2.68), d); return [s * (p[0] + .02), y(2.68), z]; }), GELAP);
    senapanBola(K, 'mgsamping' + n, s * 1.8, y(12.8), 3.6, { arah: -s * 90, L: .8, dalam: .15 }); });
  K.add('celah_hidung', pipa([[0, y(.36), 1.8], [0, y(.36), 3.5]], .02), HITAM); K.add('pintu_samping', tempel(B, y(14), 180, [1.0, 1.9, .03], { tanam: .6 }), CAT('#3c473a', .7));
  K.add('tiang_ekor', J2(DUA.map(([s]) => tiangLicin([s * .5, y(25), 4.6], [s * 4.4, y(25), 5.28], .16, .06))), J.A); });

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-13.mjs', ASET);
