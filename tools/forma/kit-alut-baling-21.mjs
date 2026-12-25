// Kit alutsista gelombang 2: pemburu satu mesin Perang Dunia II buatan Jerman, Italia, Uni Soviet, Prancis, dan Yugoslavia. Kerangka angka tempur() ada di -20, resep `pesawat()` di -10.
// Pakai: node tools/forma/kit-alut-baling-21.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
import { resep, KP } from './kit-alut-baling-10.mjs';
import { kawat, tempel, LOGAM, GELAP, KNALPOT, badan, kotak, silinder, pipa, bola, deret, lingkar, DUA, CAT, HITAM, BESI, M, hex, tulis } from './kit-alut-baling.mjs';
import { tempur, corong, tiang, pita } from './kit-alut-baling-20.mjs';
export const DATA = {};
const ASET = {}, pesawat = resep(ASET, DATA);
const topangEkor = (K, J, x, s, z0, z1) => tiang(K, J, 'topang_ekor', [.1, s + .1, z0], [x, s, z1], .08, .035);
const kanopiKotak = (k, top) => ({ st: [[k - .85, .24, top - .56, 3.4], [k - .52, .33, top - .1, 4.2], [k + .2, .335, top, 4.2], [k + .55, .3, top - .06, 3.4], [k + 1.2, .16, top - .56, 2.4]], bingkai: [k - .52, k, k + .52], rel: [90, 52], ruas: [[k - .5], [k + .54, 'kanopi']] });

/* ================= Jerman ================= */
/* Ciri: kanopi KOTAK berbingkai, ujung sayap TERPOTONG LURUS, topang miring di bawah ekor, hidung kuning, dua radiator di bawah sayap dan dagu pendingin. Lawan utama di atas Inggris 1940. P 8,64 × L 9,87 × T 2,9 (ekor 2,5; dinaikkan supaya kepala muat) */
pesawat('pemburu-ujung-kotak-40', ['Pemburu ujung sayap kotak', KP, 'Messerschmitt Bf 109E-4', 1940, [9.87, 8.64, 2.9]], {
  ...tempur(9.87, 8.64, { cat: { atas: '#5b6652', bawah: '#a5b9c2', hidung: '#c9a634', spinner: '#33362f', kemudi: '#c9a634' }, kamo: { warna: ['#454f42'], n: 5, r: 1.4, benih: 40 }, z: 1.55, a: .38, h: .5, b: .52, k: 3.75, puncak: 1.13, rm: .27, moncong: .5, ekor: .3, kip: { R: 1.5, lebar: .26, spinner: [.275, .6] }, sr: { h: 1.32, t: 'bulat', m: .82 }, ek: [1.5, 7.05, .95, 7.2, .7, .75, .2], rd: [.98, 2.1, .32], gas: [.95, 1.9, 6, 1.72, .04], sy: [2.45, 2.15, 2.9, 1.05, 1.18, 1.6, .06] }),
  zona: [pita(.5, 1.35, '#c9a634')], kanopi: [{ ...kanopiKotak(3.75, 2.68), geser: ['pz', 0, 0], poros: {}, gerak: {} }], radiator: [[1.6, 3.35, 1.18, .62, .8, .16]], laras: [[[[2.2, 2.6, 1.36]], .35, .03], [[[.14, 1.5, 1.98]], .5]], antena: [4.8, 2.05, 7.9, 2.85, .3],
}, (K, J) => { K.poros.kanopi = [.33, 2.1, -J.Y(3.75)]; K.gerak.kanopi = ['z', 0, -1.2]; topangEkor(K, J, .85, 7.45, 1.62, 1.88); corong(K, J, 'dagu', [.62, 1.7], [.24, .2], 1.12, .04, J.HD); });

/* Ciri: si kanopi kotak TERAKHIR: spinner besar, hidung bertonjolan mulus, kanopi "Galland" bening tanpa tiang tengah, ekor kayu TINGGI bersudut, pita merah di belakang. P 9,02 × L 9,97 × T 2,95 (ekor 2,6) */
pesawat('pemburu-kanopi-bening-ekor-tinggi-44', ['Pemburu ekor kayu tinggi', KP, 'Messerschmitt Bf 109K-4', 1944, [9.97, 9.02, 2.95]], {
  ...tempur(9.97, 9.02, { cat: { atas: '#6f7a78', bawah: '#a9b9b9', spinner: '#26282b' }, kamo: { warna: ['#4f5b50'], n: 7, r: 1.2, benih: 9 }, z: 1.58, a: .39, h: .5, b: .52, k: 4.0, puncak: 1.13, rm: .315, moncong: .6, ekor: .3, kip: { R: 1.5, lebar: .32, spinner: [.32, .82] }, sr: { h: 1.48, t: 'persegi', m: .82 }, ek: [1.5, 7.4, 1.0, 7.55, .72, .52, .3], rd: [.98, 2.25, .34], gas: [1.15, 2.1, 6, 1.76, .04], sy: [2.65, 2.15, 3.05, 1.0, 1.2, 1.64, .55] }),
  zona: [pita(6.4, .35, '#a5382a')], kanopi: [{ ...kanopiKotak(4.0, 2.71), bingkai: [3.48, 4.5], rel: [[52, 3.15, 3.48]] }], radiator: [[1.6, 3.55, 1.2, .8, .85, .15]], muatan: [['tangki', 0, 2.55, .72, .24, 2.1]], antena: [5.1, 2.08, 8.3, 3.05, .3],
}, (K, J) => { K.poros.kanopi = [.33, 2.13, -J.Y(4)]; K.gerak.kanopi = ['z', 0, -1.2]; DUA.forEach(([s, n]) => K.add('benjol_' + n, badan([[J.Y(1.3), .03, .05, .05, 1.92], [J.Y(1.9), .12, .17, .14, 1.93], [J.Y(2.6), .11, .16, .13, 1.96], [J.Y(3.2), .03, .04, .04, 2.0]], { xc: s * .24, seg: 14 }), J.A)); corong(K, J, 'dagu', [.75, 1.95], [.26, .18], 1.12, .04, J.A); corong(K, J, 'supercharger', [1.75, 2.5], [.17, .17], 1.72, 0, J.A, -.46); });

/* Ciri: SAYAP SEPANJANG GLIDER di badan pemburu berhidung panjang: bentang 14,4 m, kerah pendingin bundar di hidung, ekor besar. Pencegat ketinggian 1945. P 10,71 × L 14,44 × T 3,36 */
pesawat('pemburu-sayap-glider-45', ['Pencegat bersayap sangat panjang', KP, 'Focke-Wulf Ta 152H-1', 1945, [14.44, 10.71, 3.36]], {
  ...tempur(14.44, 10.71, { cat: { atas: '#77806a', bawah: '#a9b9a9', spinner: '#26282b' }, kamo: { warna: ['#4a5642'], n: 7, r: 1.4, benih: 52 }, z: 1.72, a: .43, h: .54, b: .56, k: 5.0, puncak: 1.13, kan: 'gelembung', ekor: .3, kip: { R: 1.68, lebar: .42, spinner: [.27, .75] }, sr: { h: 1.6, t: 'persegi' }, ek: [2.0, 8.65, 1.25, 8.95, .85], rd: [1.7, 3.05, .37], gas: [2.0, 3.0, 6, 1.95, .042], sy: [3.45, 2.5, 4.55, .95, 1.28, 1.88, .5] }),
  badan: [[1.35, .5, .5, .52, 1.72], [2.2, .46, .48, .54, 1.72, 2.1], [3.8, .43, .5, .56, 1.72, 2.1], [5.3, .43, .54, .54, 1.73], [6.6, .35, .5, .46, 1.78], [8.6, .2, .33, .28, 1.9], [9.9, .09, .18, .13, 2.0], [10.6, .03, .08, .06, 2.05]],
  mesin: { s: .8, z: 1.72, R: .52, L: .75, mulut: .37, n: 7, sirip: 12 }, kipas: { s: .55, z: 1.72, R: 1.68, lebar: .42, spinner: [.27, .78] }, zona: [pita(7.6, .3, '#c9a634'), pita(7.9, .3, '#a5382a')], laras: [[[[.75, 3.55, 1.32]], .55, .028]], radiator: [], antena: [6.4, 2.25, 9.9, 3.2, .1],
}, (K, J) => K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.02), 1.72, 'y', 12), HITAM));

/* ================= Italia ================= */
/* Ciri: "si punuk" mesin bundar: badan melengkung ke atas supaya pilot tinggi, kokpit SETENGAH TERBUKA hanya kaca depan dan pintu samping, benjolan kecil mengelilingi hidung, pita putih, bercak gurun. P 8,25 × L 10,58 × T 3,05 */
pesawat('pemburu-kilat-italia-40', ['Pemburu mesin bundar berpunuk Italia', KP, 'Macchi C.200 Saetta', 1940, [10.58, 8.25, 3.05]], {
  ...tempur(10.58, 8.25, { cat: { atas: '#5a6340', bawah: '#a9b0ae', spinner: '#33362f' }, kamo: { warna: ['#a08a5c'], n: 30, r: .5, benih: 20 }, z: 1.55, a: .43, h: .68, b: .54, k: 3.35, kan: 'terbuka', mesin: { s: .5, R: .57, L: .85, n: 7, baris: 2 }, kip: { R: 1.52, spinner: [.17, .45] }, sr: { h: 1.45, t: 'bulat' }, ek: [1.7, 6.55, 1.15, 6.85, .68], rd: [1.45, 2.05, .34], sy: [2.05, 2.45, 2.7, 1.1, 1.22, 1.62, .75] }),
  zona: [pita(5.7, .45, '#d9d9d2')], laras: [[[[.15, 1.45, 2.04]], .4]], antena: [4.4, 2.25, 7.6, 2.95, .2],
}, (K, J) => { K.ulang('benjol_silinder', bola(.07, .15, .06, 0, 0, 0, 10), lingkar(14, .575, (c, s) => [c, J.Y(.95), 1.55 + s]), J.HD); DUA.forEach(([s, n]) => K.add('pintu_' + n, `${tempel(J.B, J.Y(3.35), s > 0 ? 52 : 128, [.75, .3, .03], { tanam: .5 })}`, M('glass', hex('#9db4bd'), .1, .1))); });

/* Ciri: anjing pemburu Italia terbaik: hidung RUNCING panjang mesin sebaris, dua tabung pendingin oli bundar di pipi, sandaran kepala menonjol menyambung ke sirip, pita putih dan bercak asap. P 8,85 × L 10,58 × T 3,04 */
pesawat('pemburu-anjing-italia-43', ['Pemburu hidung runcing Italia', KP, 'Macchi C.205V Veltro', 1943, [10.58, 8.85, 3.04]], {
  ...tempur(10.58, 8.85, { cat: { atas: '#8c7d57', bawah: '#a9b0ae', spinner: '#d9d9d2' }, kamo: { warna: ['#4f5b3a'], n: 34, r: .42, benih: 5 }, z: 1.55, a: .4, h: .56, b: .54, k: 4.0, kan: 'punggung', punggung: .36, puncak: 1.13, rm: .28, moncong: .62, kip: { R: 1.52, lebar: .26, spinner: [.285, .84] }, sr: { h: 1.45, t: 'bulat' }, ek: [1.7, 7.15, 1.15, 7.45, .68], rd: [1.45, 2.55, .34], gas: [1.15, 2.15, 6, 1.74, .04], sy: [2.6, 2.45, 3.2, 1.1, 1.2, 1.62, .75] }),
  zona: [pita(6.2, .45, '#d9d9d2')], radiator: [[0, 4.1, 1.06, .72, 1.25, .3]], laras: [[[[2.4, 2.75, 1.36]], .6, .026]], antena: [5.6, 2.15, 8.2, 2.95, .2],
}, (K, J) => DUA.forEach(([s, n]) => { K.add('oli_' + n, badan([[J.Y(1.05), .1, .1, .1, 1.24], [J.Y(1.25), .13, .13, .13, 1.24], [J.Y(1.9), .11, .11, .11, 1.24], [J.Y(2.2), .04, .04, .04, 1.26]], { xc: s * .27, seg: 14 }), J.A); K.add('oli_mulut_' + n, silinder(.08, .02, s * .27, J.Y(1.04), 1.24, 'y', 14), HITAM); }));

/* Ciri: badan GEMPAL dengan punggung bungkuk dan kokpit terbuka berkaca samping, sayap lebar membulat, roda lebar jaraknya, bercak hijau-coklat rapat. Dipakai Finlandia. P 8,01 × L 10,99 × T 3,28 */
pesawat('pemburu-panah-bungkuk-38', ['Pemburu bungkuk kokpit terbuka', KP, 'Fiat G.50bis Freccia', 1938, [10.99, 8.01, 3.28]], {
  ...tempur(10.99, 8.01, { cat: { atas: '#5b6652', bawah: '#a5b9c2', spinner: '#8d9294', hidung: '#c9a634' }, z: 1.72, a: .48, h: .72, b: .6, k: 3.15, kan: 'terbuka', mesin: { s: .5, R: .64, L: .85, n: 7, baris: 2 }, kip: { R: 1.5, spinner: [.18, .42] }, sr: { h: 1.42, t: 'lebar', m: .9 }, ek: [2.0, 6.2, 1.25, 6.5, .75, .4, .7], rd: [1.7, 2.0, .36], sy: [1.95, 2.55, 2.45, 1.35, 1.34, 1.82, 1.0] }),
  zona: [pita(5.4, .4, '#c9a634')], laras: [[[[.16, 1.4, 2.34]], .4]], antena: [4.2, 2.45, 7.4, 3.2, .1],
}, (K, J) => DUA.forEach(([s, n]) => K.add('pintu_' + n, tempel(J.B, J.Y(3.15), s > 0 ? 50 : 130, [.75, .34, .03], { tanam: .5 }), M('glass', hex('#9db4bd'), .1, .1))));

/* Ciri: pemburu Italia PALING LANGSING: sayap setengah lonjong tipis, radiator di pangkal sayap, tiga meriam, kaki roda melipat KELUAR, spinner putih panjang. P 8,73 × L 11 × T 3,15 */
pesawat('pemburu-panah-lonjong-43', ['Pemburu langsing sayap lonjong Italia', KP, 'Reggiane Re.2005 Sagittario', 1943, [11.0, 8.73, 3.15]], {
  ...tempur(11.0, 8.73, { cat: { atas: '#7d8468', bawah: '#a9b0ae', spinner: '#d9d9d2' }, kamo: { warna: ['#4f5b3a'], n: 6, r: 1.3, benih: 25 }, z: 1.6, a: .39, h: .54, b: .54, k: 4.2, rm: .29, moncong: .64, kip: { R: 1.58, lebar: .27, spinner: [.295, .88] }, sr: { h: 1.45, t: 'lancip' }, ek: [1.85, 7.05, 1.2, 7.35, .65], rd: [1.05, 2.6, .34], gas: [1.2, 2.2, 6, 1.8, .04] }),
  zona: [pita(6.2, .45, '#d9d9d2')], sayap: { elips: [.4, 5.5, 2.75, 3.4], z: 1.22, dih: .09, pangkat: .5, ail: [3.2, 4.9, .78], flap: [.62, 3.1, .82] }, radiator: [[.95, 4.0, 1.2, .62, 1.1, .2]], laras: [[[[2.35, 2.95, 1.38]], .7, .03]], antena: [5.6, 2.1, 8.1, 3.05, .3],
}, (K, J) => K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.04), 1.6, 'y', 12), HITAM));

/* ================= Uni Soviet ================= */
/* Ciri: SAYAP GANDA kokpit terbuka: sayap atas lurus rata (bukan camar) di atas tiang kabane, baling-baling kayu dua bilah, roda bersepatu, badan sependek tong. P 6,27 × L 10,2 × T 2,99 */
pesawat('pemburu-ganda-tong-soviet-37', ['Pemburu sayap ganda Soviet', KP, 'Polikarpov I-15bis', 1937, [10.2, 6.27, 2.99]], {
  cat: { atas: '#5a6a45', bawah: '#9db4c0', hidung: '#33362f' }, k: .35, bidik: 1, o: 2.1,
  badan: [[1.0, .5, .5, .52, 1.5], [1.6, .45, .48, .52, 1.5, 2.2], [2.5, .4, .5, .48, 1.52, 2.2], [3.5, .32, .42, .4, 1.57], [4.7, .18, .26, .24, 1.65], [5.6, .07, .13, .1, 1.74], [6.1, .02, .05, .05, 1.8]],
  mesin: { s: .42, z: 1.5, R: .56, L: .7, mulut: .42, n: 9, sirip: 0 }, kipas: { s: .22, z: 1.5, R: 1.35, n: 2, kayu: 1, spinner: [.1, .22] }, kursi: [{ s: 2.95, angin: true, depan: .6 }], sandaran: [[3.3, 1.3, .3]],
  sayapatas: { st: [[.02, 1.05, 1.6, 2.72, .1], [5.1, 1.2, 1.45, 2.78, .09]], r: .6, ail: [2.9, 4.8, .78], rusuk: deret(.8, 4.4, 7) }, sayap: { st: [[.4, 1.85, 1.3, 1.12, .1], [3.75, 1.95, 1.2, 1.28, .09]], r: .5, rusuk: deret(.8, 3.2, 5) },
  rangka: { petak: [[2.75, 3.1]], bentuk: 'dua', warna: '#5a6a45', xDalam: [.42, .4], c: .12, t: .045 }, kabane: [[1.35, .3, 1.3, .45], [2.1, .3, 2.3, .45]], ekor: { st: [[.05, 4.95, 1.05, 1.86, .09], [1.6, 5.2, .65, 1.86, .07]], r: .4, elev: [.15, 1.45, 5.55] },
  sirip: [{ st: [[1.62, 5.55, .5], [1.9, 5.0, 1.1], [2.25, 5.1, 1.0], [2.55, 5.35, .7], [2.68, 5.5, .4]], kemudi: [1.64, 2.64, 5.68, 5.65] }],
  roda: { utama: { jenis: 'sepatu', x: .95, s: 1.5, R: .35, W: .18, za: 1.18, xa: .55, sa: 1.9, tiang: [.34, .12], ekor: 1.9 }, ekor: { s: 5.4, tongkat: 1 } }, laras: [[[[.16, 1.1, 1.92], [.24, 1.15, 1.8]], .4]], muatan: [['bom', 2.1, 1.9, .86, .1, .8]], panel: [1.3, 2.1, 4.1], garis: [[35, 1.2, 5.6], [145, 1.2, 5.6]], lampu: 0,
}, () => {});

/* Ciri: "peti mati berpernis": pemburu KAYU mengilap, hidung sebaris panjang dengan dua pendingin di pangkal, punggung tinggi di belakang kanopi, sayap kecil, radiator perut panjang. P 8,81 × L 9,8 × T 2,9 (ekor 2,54) */
pesawat('pemburu-kayu-pernis-41', ['Pemburu kayu pernis Soviet', KP, 'Lavochkin LaGG-3', 1941, [9.8, 8.81, 2.9]], {
  ...tempur(9.8, 8.81, { cat: { atas: '#4c5b3c', bawah: '#8fabba', spinner: '#a5382a' }, kamo: { warna: ['#2f352c'], n: 6, r: 1.3, benih: 61 }, z: 1.55, a: .41, h: .54, b: .54, k: 4.15, kan: 'punggung', punggung: .4, puncak: 1.13, rm: .31, moncong: .6, kip: { R: 1.48, spinner: [.315, .82] }, sr: { h: 1.45, t: 'bulat' }, ek: [1.65, 7.05, 1.1, 7.35, .65], rd: [1.4, 2.55, .33], gas: [1.2, 2.1, 3, 1.72, .055], sy: [2.6, 2.4, 3.2, 1.05, 1.16, 1.56, .5] }),
  radiator: [[0, 4.6, 1.06, .62, 1.75, .32]], laras: [[[[.15, 1.4, 1.98]], .35]], muatan: [['roket', 2.4, 2.75, 1.2, 3, .38, .03]], antena: [5.8, 2.1, 8.1, 2.95, .3],
}, (K, J) => { corong(K, J, 'dagu', [.7, 1.9], [.26, .18], 1.12, .04, J.P); K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.04), 1.55, 'y', 12), HITAM); });

/* Ciri: badan kayu yang sama DIBERI MESIN BUNDAR rapat berspinner merah: hidung lingkaran mulus, corong udara di ATAS kedok sampai bibir, punggung dipotong kanopi gelembung. P 8,67 × L 9,8 × T 2,9 (ekor 2,54) */
pesawat('pemburu-hidung-merah-43', ['Pemburu mesin bundar Soviet', KP, 'Lavochkin La-5FN', 1943, [9.8, 8.67, 2.9]], {
  ...tempur(9.8, 8.67, { cat: { atas: '#7a8489', bawah: '#9db4c0', spinner: '#a5382a', hidung: '#a5382a', kemudi: '#a5382a' }, kamo: { warna: ['#4f595f'], n: 6, r: 1.3, benih: 71 }, z: 1.58, a: .43, h: .52, b: .56, k: 3.95, kan: 'gelembung', mesin: { s: .55, R: .62, L: 1.15, n: 7, baris: 2, mulut: .4 }, kip: { R: 1.52, spinner: [.24, .62], s: .28, lebar: .3 }, sr: { h: 1.45, t: 'bulat' }, ek: [1.65, 6.95, 1.1, 7.25, .65], rd: [1.4, 2.45, .33], sy: [2.5, 2.4, 3.1, 1.05, 1.18, 1.58, .5] }),
  laras: [[[[.17, 1.75, 2.08]], .4, .026]], antena: [5.7, 2.05, 8.0, 2.95, .3],
}, (K, J) => { corong(K, J, 'corong_atas', [.62, 2.6], [.16, .13], 2.18, -.08, J.HD); corong(K, J, 'oli_perut', [3.1, 4.2], [.26, .18], 1.1, .05, J.P); K.add('gas_pelat', kotak(1.3, .3, .5, 0, J.Y(1.62), 1.52, .1), GELAP); });

/* Ciri: leluhur keluarga Yak: hidung meruncing, kanopi berpunggung kaca BELAKANG BENING menurun, radiator perut di bawah kokpit, roda bisa ski, warna musim dingin PUTIH kapur. P 8,48 × L 10 × T 2,95 */
pesawat('pemburu-putih-salju-41', ['Pemburu musim dingin Soviet', KP, 'Yakovlev Yak-1', 1941, [10.0, 8.48, 2.95]], {
  ...tempur(10.0, 8.48, { cat: { atas: '#d6d8d2', bawah: '#9db4c0', spinner: '#a5382a', bingkai: '#7d8468' }, kamo: { warna: ['#7d8a70'], n: 12, r: .5, benih: 12 }, z: 1.55, a: .4, h: .52, b: .54, k: 3.85, puncak: 1.13, rm: .3, moncong: .6, kip: { R: 1.5, spinner: [.305, .82] }, sr: { h: 1.5, t: 'lancip' }, ek: [1.7, 6.8, 1.1, 7.1, .65], rd: [1.3, 2.5, .33], gas: [1.2, 2.1, 6, 1.74, .042], sy: [2.45, 2.45, 3.1, 1.05, 1.15, 1.56, .75] }),
  kanopi: [{ st: [[2.9, .2, 2.11, 2.3], [3.25, .32, 2.55, 2.5], [3.85, .35, 2.68, 2.4], [4.5, .32, 2.6, 2.3], [6.1, .14, 2.1]], bingkai: [3.25, 3.85, 4.47, 5.1], ruas: [[3.27], [4.47, 'kanopi']], geser: ['pz', 0, -.65] }], radiator: [[0, 4.15, 1.06, .66, 1.2, .3]], antena: [5.9, 2.1, 7.8, 3.0, .3],
}, (K, J) => { corong(K, J, 'dagu', [.7, 1.7], [.22, .15], 1.16, .04, J.P); DUA.forEach(([s, n]) => K.ulang('ski_garis' + n, kotak(.02, 1.4, .05), [[s * .36, J.Y(6), 1.75]], CAT('#a5382a', .7))); });

/* ================= Prancis dan Yugoslavia ================= */
/* Ciri: tiang TOPANG EKOR dan antena menggantung, radiator perut yang bisa ditarik, kanopi kotak-kotak, kulit licin bergelombang, loreng tiga warna abu-hijau-coklat. P 8,17 × L 10,62 × T 2,95 */
pesawat('pemburu-prancis-topang-ekor-39', ['Pemburu utama Prancis 1939', KP, 'Morane-Saulnier MS.406', 1939, [10.62, 8.17, 2.95]], {
  ...tempur(10.62, 8.17, { cat: { atas: '#6b767a', bawah: '#a3b5bd', spinner: '#5a6340' }, kamo: { warna: ['#5a6340', '#6b5040'], n: [5, 4], r: [1.2, 1.1], benih: 46 }, z: 1.55, a: .41, h: .56, b: .54, k: 3.6, puncak: 1.14, rm: .27, moncong: .55, ekor: .3, kip: { R: 1.48, lebar: .27, spinner: [.275, .72] }, sr: { h: 1.4, t: 'lebar', m: .85 }, ek: [1.6, 6.6, 1.05, 6.85, .7, .66, .35], rd: [1.45, 2.15, .33], gas: [1.05, 2.0, 6, 1.76, .04], sy: [2.15, 2.5, 2.9, 1.0, 1.18, 1.7, .6] }),
  kanopi: [{ st: [[2.6, .24, 2.12, 2.6], [2.95, .33, 2.56, 3], [3.6, .35, 2.69, 2.9], [4.25, .31, 2.58, 2.6], [5.1, .17, 2.14]], bingkai: [2.95, 3.38, 3.8, 4.25, 4.7], rel: [90, 45], ruas: [[2.97], [4.25, 'kanopi']], geser: ['pz', 0, -.65] }], radiator: [[0, 3.1, 1.06, .56, .75, .42]], laras: [[[[2.3, 2.35, 1.36]], .45]],
}, (K, J) => { topangEkor(K, J, .85, 7.0, 1.72, 2.18); K.add('antena_perut', pipa([[0, J.Y(5.2), 1.22], [0, J.Y(5.6), .92]], .02), GELAP); K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.04), 1.55, 'y', 12), HITAM); });

/* Ciri: HIDUNG BESAR BULAT miring ke kiri, sayap trapesium lebar berujung rata dengan meriam panjang, badan gemuk pendek, loreng Prancis, garis kuning-merah di ekor. P 9,1 × L 10,54 × T 3,03 */
pesawat('pemburu-prancis-hidung-besar-40', ['Pemburu hidung besar Prancis', KP, 'Bloch MB.152', 1940, [10.54, 9.1, 3.03]], {
  ...tempur(10.54, 9.1, { cat: { atas: '#6b767a', bawah: '#a3b5bd', spinner: '#c9a634' }, kamo: { warna: ['#6b5040', '#4f5f42'], n: [5, 4], r: [1.4, 1.2], benih: 15 }, z: 1.62, a: .47, h: .6, b: .6, k: 3.95, puncak: 1.16, mesin: { s: .62, R: .66, L: 1.15, n: 7, baris: 2 }, kip: { R: 1.55, spinner: [.27, .66], s: .32, lebar: .29 }, sr: { h: 1.42, t: 'persegi', m: .95 }, ek: [1.75, 7.2, 1.3, 7.45, .9, .36, .12], rd: [1.7, 2.45, .36], sy: [2.45, 2.75, 3.0, 1.4, 1.24, 1.6, .15] }),
  zona: [pita(6.7, .3, '#c9a634'), pita(7.0, .3, '#a5382a')], laras: [[[[2.2, 2.65, 1.38]], .95, .032], [[[2.55, 2.72, 1.4]], .3]], antena: [5.7, 2.2, 8.3, 2.95, .3],
}, (K, J) => { corong(K, J, 'karburator', [.8, 2.2], [.17, .14], 2.24, -.06); corong(K, J, 'oli_sayap', [2.6, 3.6], [.22, .15], 1.12, .05, J.P); });

/* Ciri: buatan Yugoslavia yang hanya 12 buah: hidung sebaris panjang, KACA DEPAN MIRING tajam menyatu punggung, sirip bulat besar, abu-hijau dengan perut biru muda. P 8 × L 10,3 × T 3,25 */
pesawat('pemburu-yugoslavia-40', ['Pemburu langka Yugoslavia', KP, 'Rogožarski IK-3', 1940, [10.3, 8.0, 3.25]], {
  ...tempur(10.3, 8.0, { cat: { atas: '#5b6046', bawah: '#a5b9c2', spinner: '#5b6046' }, kamo: { warna: ['#8a7550', '#3f4636'], n: [5, 4], r: [1.1, 1.0], benih: 3 }, z: 1.72, a: .42, h: .54, b: .56, k: 3.75, kan: 'punggung', punggung: .44, puncak: 1.14, rm: .28, moncong: .58, kip: { R: 1.5, lebar: .27, spinner: [.285, .76] }, sr: { h: 1.5, t: 'lebar', m: .95 }, ek: [1.65, 6.35, 1.15, 6.65, .7], rd: [1.45, 2.3, .34], gas: [1.1, 2.05, 6, 1.92, .042], sy: [2.3, 2.35, 2.9, 1.15, 1.3, 1.75, .8] }),
  kanopi: [{ st: [[2.6, .16, 2.24, 2.2], [3.2, .32, 2.74, 2.5], [3.75, .35, 2.86, 2.4], [4.25, .32, 2.8, 2.3], [4.4, .24, 2.54]], bingkai: [3.2, 4.17], ruas: [[3.22], [4.17, 'kanopi']], geser: ['pz', 0, -.65] }], radiator: [[0, 4.1, 1.2, .66, 1.2, .34]], laras: [[[[.15, 1.35, 2.14]], .35]], antena: [5.0, 2.35, 7.3, 3.15, .3],
}, (K, J) => K.add('meriam_poros', silinder(.035, .16, 0, J.Y(-.04), 1.72, 'y', 12), HITAM));

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-21.mjs', ASET);
