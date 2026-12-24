// Kit alutsista: pesawat pemburu baling-baling Perang Dunia II. Alat keluarga & kontrak part: kit-alut-baling.mjs (baca kepalanya, terutama `sikap`).
// Pakai: node tools/forma/kit-alut-baling-2.mjs [kunci…]
import { Bentuk, kulitBadan, sayapUtama, stabilo, siripTegak, ujungBulat, elips, pitaKamu, bercak, kokpit, kanopi, cowling, kipas, knalpot, radiator, kakiUtama, rodaEkor, rodaPesawat, larasMG, cermin, senapanCincin,
  antenaKawat, pitot, lampuSayap, pilon, tangkiLuar, bomMulus, tempel, gelang, garisBadan, jendela, silinderRadial, tiangLicin, kubahSenapan, Pesawat, daftar, DALAM, LOGAM, GELAP, KNALPOT,
  badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, prismaZ, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KROM, BESI, LAMPU, M, hex, tulis } from './kit-alut-baling.mjs';
const ASET = {};
export const DATA = {};
const buat = daftar(ASET, DATA), KEL = 'Pesawat tempur Perang Dunia II';

/* ---------- PEMBURU SAYAP LONJONG 1942 ---------- Spitfire Mk IX. P 9,47 × L 11,23. Ciri: sayap elips, hidung panjang ramping, empat bilah, kanopi gelembung kecil menyambung punggung,
   dua radiator kotak di bawah sayap, kaki roda sempit melipat ke luar, laras meriam di tepi depan sayap. */
buat('pemburu-sayap-lonjong-42', { nama: 'Pemburu sayap lonjong 1942', kelompok: KEL, acuan: 'Supermarine Spitfire Mk IX', tahun: 1942, ukuran: [11.23, 9.47, 3.86] }, K => {
  const Z = 1.9, A = CAT('#5e6b55', .7), A2 = CAT('#6f757a', .7), P = CAT('#9aa7ad', .7);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-1.9, 1.0, .25, .22, 0), pitaKamu(.25, 1.0, -.3, .25, 1.2), pitaKamu(2.3, .9, .3, .22, 2.2), pitaKamu(4.3, .85, -.3, .2, .6)] }];
  const B = new Bentuk([[-2.72, .3, .3, .3, Z], [-2.3, .345, .355, .39, Z, 2.1], [-1.2, .4, .42, .5, Z, 2.3], [0, .425, .45, .58, Z, 2.3], [1, .42, .48, .58, Z, 2.2], [2, .37, .52, .5, Z], [3.5, .25, .37, .33, Z + .02], [5, .11, .22, .17, Z + .05], [5.6, .045, .15, .1, Z + .08]]);
  kokpit(K, B, { y: 1.12, w: .29, z: Z - .2, depan: .75, belakang: .33, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .45 }, kamu, panel: [-1.95, -.75, 2.35, 3.4, 4.45], garis: [[35, -2.6, .1], [-20, -2.6, -.6]] });
  kanopi(K, B, { st: [[.3, .19, Z + .5], [.62, .27, Z + .86], [1.1, .295, Z + .96, 2.1], [1.52, .285, Z + .92, 2.1], [2.2, .15, Z + .56]], bingkai: [.6], rel: [[52, .3, .62], [140 - 90 + 2, .3, .62]], ruas: [{ sampai: .66 }, { sampai: 1.5, part: 'kanopi' }, { sampai: 2.2 }], geser: ['pz', 0, -.62], warna: A });
  K.add('spion', `${bola(.06, .03, .04, 0, .62, Z + .98)} | add(${silinder(.01, .1, 0, .63, Z + .92)})`, GELAP);
  const S = elips(.3, 5.615, 2.54, 0, { g: .3, z: Z - .5, dih: .105, t0: .135, t1: .07 });
  S.unshift([.02, -.98, 2.95, Z - .52, .15, .02, 0]);
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.35, 5.05, [1.1, .56]], flap: [.55, 3.3, [1.32, 1.14]] });
  const E = elips(.02, 1.62, 1.22, 4.98, { g: .32, z: Z + .27, dih: 0, t0: .09, t1: .07, m: 0 });
  stabilo(K, E, { atas: A, bawah: P, kamu, elev: [.13, 1.58, [5.36, 5.36]] });
  siripTegak(K, 'sirip', [[Z - .24, 5.42, .3], [Z - .16, 5.3, .62], [Z + .1, 4.55, 1.5], [Z + .5, 4.78, 1.4], [Z + .85, 5.03, 1.1], [Z + 1.1, 5.28, .74], [Z + 1.22, 5.45, .4], [Z + 1.25, 5.55, .15]], { bahan: A, kamu, kemudi: { z0: Z - .24, z1: Z + 1.23, u: [5.62, 5.62] } });
  kipas(K, 'baling', 0, -2.8, Z, 1.64, 4, { lebar: .27, spinner: [.305, .78], catSpinner: P });
  knalpot(K, B, -2.2, -1.1, 6, Z + .2, { r: .036, panjang: .14 });
  K.add('karburator', `${badan([[-1.75, .1, .02, .1, Z - .47, 3], [-1.3, .12, .02, .12, Z - .5, 3], [-.5, .06, .02, .05, Z - .52, 3]], { n: 3, seg: 16 })}`, P);
  K.add('karburator_mulut', kotak(.15, .02, .08, 0, -1.755, Z - .52, .01), HITAM);
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'f' + n, { x: s * .86, y: -.62, R: .31, W: .17, xa: s * .66, ya: -.45, za: Z - .46, sisi: s, pintu: [.36, .52, 1.28], pintuBahan: P });
    K.add('sumur_' + n, `cyl(.33,.02,segs=22) | move(${s * 1.3},-.05,${Z - .53})`, HITAM);
  });
  radiator(K, 'radiator', [-1.62, 1.62], .72, Z - .4, .62, 1.0, .25, P);
  larasMG(K, 'meriam', cermin([2.02, -.62, Z - .3]), .95, .026, { selongsong: .5 });
  larasMG(K, 'senapan', cermin([2.36, -.5, Z - .265]), .32, .016);
  K.ulang('tonjolan', bola(.09, .5, .06, 0, 0, 0, 12), cermin([2.02, .2, Z - .19]), A);
  rodaEkor(K, 0, 4.62, Z - .14, .14, .09, { zR: 1.27 });
  lampuSayap(K, 5.42, -.12, Z + .06);
  pitot(K, -4.3, .35, Z - .13, .3);
  antenaKawat(K, [0, 2.45, Z + .46], [0, 5.5, Z + 1.18], .5);
});

/* ---------- PEMBURU GEMUK 1943 ---------- P-47D "razorback/gelembung". P 11,02 × L 12,42 × T 4,47. Ciri: badan gendut seperti kendi, cowling lonjong berleher besar, sayap elips berujung tumpul,
   delapan senapan mesin di tepi depan sayap, baling-baling empat bilah lebar, kanopi gelembung. */
buat('pemburu-gemuk-43', { nama: 'Pemburu gemuk 1943', kelompok: KEL, acuan: 'Republic P-47D Thunderbolt', tahun: 1943, ukuran: [12.42, 11.02, 4.47] }, K => {
  const Z = 2.15, A = CAT('#5c5f42', .7), P = CAT('#969c9d', .7), kuning = CAT('#c7a03a', .6);
  const B = new Bentuk([[-2.55, .66, .66, .78, Z - .04, 2.1], [-1.8, .68, .68, .88, Z - .06, 2.1], [-.5, .66, .66, .95, Z - .08, 2.1], [.8, .6, .62, .92, Z - .06], [2.2, .5, .56, .76, Z], [3.8, .32, .42, .48, Z + .08], [5.4, .13, .26, .22, Z + .16], [6.25, .05, .16, .1, Z + .2]]);
  kokpit(K, B, { y: .75, w: .36, z: Z - .02, depan: .85, belakang: .4, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .4 }, panel: [-1.7, -.6, 1.5, 2.7, 3.9, 5.0], garis: [[20, -2.4, -.3], [-25, -2.4, 4]] });
  cowling(K, 'mesin', 0, -3.7, Z - .06, .7, 1.2, { mulut: .5, ekor: .69, bahan: A, bibir: kuning, n: 9, baris: 2, sirip: 18, pipih: 1.09 });
  K.add('dagu_dalam', badan([[-3.73, .24, .1, .16, Z - .52, 2.4], [-3.4, .24, .1, .16, Z - .52, 2.4]], { n: 1, seg: 18 }), HITAM);
  kanopi(K, B, { st: [[-.32, .26, Z + .58], [.1, .33, Z + .98, 2.1], [.65, .36, Z + 1.13, 2.1], [1.3, .33, Z + 1.05, 2.1], [2.05, .1, Z + .6]], bingkai: [.08], rel: [[52, -.32, .1]], ruas: [{ sampai: .12 }, { sampai: 2.05, part: 'kanopi' }], geser: ['pz', 0, -.8], warna: A });
  const S = [...elips(.4, 6.2, 2.85, -.25, { g: .3, z: Z - .5, dih: .07, t0: .14, t1: .09, pangkat: .46 })];
  S.unshift([.1, -1.25, 3.2, Z - .52, .16, .02, 0]);
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [3.6, 5.6, [1.25, .4]], flap: [.75, 3.55, [1.42, 1.25]] });
  stabilo(K, elips(.05, 2.45, 1.5, 5.32, { g: .35, z: Z + .3, dih: 0, t0: .1, t1: .07, m: 0 }), { atas: A, bawah: P, elev: [.2, 2.35, [5.75, 5.75]] });
  siripTegak(K, 'sirip', [[Z - .02, 5.9, .45], [Z + .1, 5.4, 1.1], [Z + .35, 4.3, 2.3], [Z + .7, 4.9, 1.75], [Z + 1.2, 5.27, 1.36], [Z + 1.6, 5.55, .98], [Z + 1.78, 5.75, .6], [Z + 1.84, 5.89, .25]], { bahan: A, kemudi: { z0: Z, z1: Z + 1.8, u: [6.12, 6.02] } });
  kipas(K, 'baling', 0, -3.9, Z - .06, 1.98, 4, { lebar: .36, spinner: [.2, .42] });
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'f' + n, { x: s * 2.36, y: -.95, R: .43, W: .22, xa: s * 2.2, ya: -.75, za: Z - .35, sisi: s, pintu: [.5, .7, 1.75], pintuBahan: P });
    K.add('sumur_' + n, `cyl(.44,.02,segs=22) | move(${s * 1.25},-.35,${Z - .62})`, HITAM);
    K.add('gas_' + n, tempel(B, -.35, n === 'r' ? -28 : 208, [.5, .16, .06], { tanam: .4 }), KNALPOT);
  });
  larasMG(K, 'senapan', cermin(...[2.2, 2.42, 2.64, 2.86].map((x, i) => [x, -.85 + i * .1, Z - .33 + i * .012])), .55, .02, { selongsong: .7 });
  pilon(K, 'pilon', [-3.0, 3.0], -.1, Z - .68, Z - .4, .9, P);
  bomMulus(K, 'bom', [-3.0, 3.0], -.85, Z - .9, .18, 1.55);
  K.add('turbo', `${silinder(.2, .06, 0, 3.6, Z - .42, 'z', 18)}`, KNALPOT);
  rodaEkor(K, 0, 4.7, Z - .12, .17, .11, { zR: 1.32 });
  lampuSayap(K, 5.98, -.1, Z - .06);
  pitot(K, -5.2, -.2, Z - .2, .4);
  antenaKawat(K, [0, 2.6, Z + .5], [0, 5.85, Z + 1.75], .45);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-2.mjs', ASET);
