// Kit alutsista: pesawat pemburu baling-baling Perang Dunia II. Alat keluarga & kontrak part: kit-alut-baling.mjs (baca kepalanya, terutama `sikap`).
// Pakai: node tools/forma/kit-alut-baling-2.mjs [kunci…]
import { Bentuk, kulitBadan, sayapUtama, bidang, stabilo, siripTegak, ujungBulat, elips, pitaKamu, bercak, kokpit, kanopi, cowling, nasel, sumurRoda, runcing, kipas, knalpot, radiator, kakiUtama, rodaEkor, rodaPesawat, larasMG, cermin, senapanCincin,
  antenaKawat, pitot, lampuSayap, pilon, tangkiLuar, bomMulus, tempel, gelang, garisBadan, jendela, kacaAngin, senapanBola, hidungKaca, kubahBadan, silinderRadial, tiangLicin, kubahSenapan, Pesawat, daftar, DALAM, LOGAM, GELAP, KNALPOT,
  badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, prismaZ, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KROM, BESI, LAMPU, M, hex, tulis } from './kit-alut-baling.mjs';
export const ASET = {};
export const DATA = {};
/** stabilo lurus menerus dari −b ke +b (ekor kembar), elevator di tengah */
function bidangTengah(K, nama, b, y, c, z, atas, bawah) {
  bidang(K, nama + '_l', -1, ujungBulat([[.004, y, c, z, .09, 0, 0], [b - .2, y, c, z, .09, 0, 0]], .3, .5), { atas, bawah, kontrol: [{ id: 'elevl', x0: .02, x1: 2.2, u: .68 }] });
  bidang(K, nama + '_r', 1, ujungBulat([[.004, y, c, z, .09, 0, 0], [b - .2, y, c, z, .09, 0, 0]], .3, .5), { atas, bawah, kontrol: [{ id: 'elevr', x0: .02, x1: 2.2, u: .68 }] });
  K.gerak.elevl = K.gerak.elevr = ['x', -.35, .35];
}
/** kubah pengamat bening di punggung + jok pengamat menghadap depan */
function kubahPengamat(K, B, y, Z) {
  kokpit(K, B, { y, w: .33, z: Z + .02, depan: .4, belakang: .35, lantai: .34, panel: false, tongkat: null, peran: 'pengamat' });
  const z = B.atas(y) - .02;
  K.add('kubah_pengamat', `revolve([(.4,0),(.39,.16),(.3,.32),(.14,.41),(.02,.43),(.02,.416),(.13,.396),(.288,.31),(.376,.15),(.386,0),(.4,0)], segs=20) | scale(1,1.35,1) | move(0,${y},${z})`, BENING);
  K.add('kubah_pengamat_cincin', `torus(.4,.022,segs=22,rings=5) | scale(1,1.35,1) | move(0,${y},${z})`, GELAP);
}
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
  kipas(K, 'baling', 0, -2.925, Z, 1.64, 4, { lebar: .27, spinner: [.305, .78], catSpinner: P });
  knalpot(K, B, -2.2, -1.1, 6, Z + .2, { r: .036, panjang: .14 });
  K.add('karburator', `${badan([[-1.75, .1, .02, .1, Z - .47, 3], [-1.3, .12, .02, .12, Z - .5, 3], [-.5, .06, .02, .05, Z - .52, 3]], { n: 3, seg: 16 })}`, P);
  K.add('karburator_mulut', kotak(.15, .02, .08, 0, -1.755, Z - .52, .01), HITAM);
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'f' + n, { x: s * .86, y: -.62, R: .31, W: .17, xa: s * .66, ya: -.45, za: Z - .46, sisi: s, pintu: [.36, .52, 1.28], pintuBahan: P });
  });
  sumurRoda(K, S, 1.05, -.1, .32);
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
    K.add('gas_' + n, tempel(B, -.35, n === 'r' ? -28 : 208, [.5, .16, .06], { tanam: .4 }), KNALPOT);
  });
  sumurRoda(K, S, 1.15, -.35, .44, .3);
  larasMG(K, 'senapan', cermin(...[2.2, 2.42, 2.64, 2.86].map((x, i) => [x, -.85 + i * .1, Z - .33 + i * .012])), .55, .02, { selongsong: .7 });
  pilon(K, 'pilon', [-3.0, 3.0], -.1, Z - .68, Z - .4, .9, P);
  bomMulus(K, 'bom', [-3.0, 3.0], -.85, Z - .9, .18, 1.55);
  K.add('turbo', `${silinder(.2, .06, 0, 3.6, Z - .42, 'z', 18)}`, KNALPOT);
  rodaEkor(K, 0, 4.7, Z - .12, .17, .11, { zR: 1.32 });
  lampuSayap(K, 5.98, -.1, Z - .06);
  pitot(K, -5.2, -.2, Z - .2, .4);
  antenaKawat(K, [0, 2.6, Z + .5], [0, 5.85, Z + 1.75], .45);
});

/* ---------- PEMBURU KANVAS 1940 ---------- Hurricane Mk IIC. P 9,84 × L 12,19 × T 4,0. Ciri: punggung bungkuk tinggi, badan belakang berlapis kain bergaris, sayap tebal, radiator besar di perut,
   kanopi berpetak, roda lebar melipat ke dalam, empat meriam panjang. */
buat('pemburu-punggung-tinggi-40', { nama: 'Pemburu punggung tinggi 1940', kelompok: KEL, acuan: 'Hawker Hurricane Mk IIC', tahun: 1940, ukuran: [12.19, 9.84, 4.0] }, K => {
  const Z = 1.98, A = CAT('#6e5d40', .75), A2 = CAT('#4a5539', .75), P = CAT('#a3a890', .75);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-1.7, 1.05, .28, .25, 0), pitaKamu(.35, 1.1, -.32, .28, 1.4), pitaKamu(2.6, 1.0, .3, .25, 2.4), pitaKamu(4.9, .9, -.3, .22, .8)] }];
  const B = new Bentuk([[-2.55, .33, .33, .36, Z], [-1.8, .4, .4, .5, Z, 2.2], [-.6, .44, .5, .62, Z, 2.3], [.25, .45, .62, .68, Z, 2.2], [1.1, .44, .84, .66, Z, 1.9, 2.2], [1.7, .42, .82, .62, Z, 1.8, 2.2], [3, .33, .6, .46, Z, 1.8], [4.8, .18, .36, .26, Z + .04], [6.0, .06, .2, .1, Z + .1]]);
  kokpit(K, B, { y: 1.0, w: .31, z: Z + .02, depan: .8, belakang: .34, lantai: .32, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .55 }, kamu, panel: [-1.75, -.7, .25], garis: [[50, 1.75, 5.7], [30, 1.75, 5.7], [8, 1.75, 5.7], [-14, 1.75, 5.7], [-36, 1.75, 5.4]] });
  kanopi(K, B, { st: [[.12, .2, Z + .7], [.45, .29, Z + 1.05, 2.4], [.95, .3, Z + 1.16, 2.4], [1.42, .28, Z + 1.1, 2.3], [1.75, .16, Z + .84]], bingkai: [.42, .75, 1.05], rel: [48, 90], ruas: [{ sampai: .5 }, { sampai: 1.45, part: 'kanopi' }, { sampai: 1.75 }], geser: ['pz', 0, -.7], warna: A });
  const S = [[.02, -1.0, 2.7, Z - .55, .19, .02, 0], ...runcing(.45, 2.5, -.95, 6.09, 1.3, -.42, { z: Z - .58, dih: .06, t0: .185, t1: .11, r: .75, g: .45 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.55, 5.3, .78], flap: [.6, 3.4, .84] });
  stabilo(K, ujungBulat([[.05, 4.75, 1.3, Z + .32, .1, 0, 0], [1.35, 4.98, .9, Z + .32, .08, 0, 0]], .37, .45), { atas: A, bawah: P, kamu, elev: [.2, 1.5, [5.42, 5.42]] });
  siripTegak(K, 'sirip', [[Z - .28, 5.95, .25], [Z - .1, 5.6, .85], [Z + .3, 4.85, 1.78], [Z + .75, 5.2, 1.48], [Z + 1.1, 5.48, 1.08], [Z + 1.32, 5.75, .62], [Z + 1.4, 5.95, .25]], { bahan: A, kamu, kemudi: { z0: Z - .27, z1: Z + 1.36, u: [5.98, 5.92] } });
  kipas(K, 'baling', 0, -2.72, Z, 1.71, 3, { lebar: .26, spinner: [.335, .72], catSpinner: P });
  knalpot(K, B, -2.0, -1.05, 6, Z + .2, { r: .036 });
  radiator(K, 'radiator', 0, .55, Z - .62, .72, 1.25, .38, P);
  larasMG(K, 'meriam', cermin([2.3, -.8, Z - .44], [2.62, -.77, Z - .42]), .95, .028, { selongsong: .45 });
  sumurRoda(K, S, .75, -.35, .38, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.2, y: -.75, R: .38, W: .2, xa: s * 1.42, ya: -.55, za: Z - .55, sisi: s, pintu: [.4, .55, 1.35], pintuBahan: P }));
  rodaEkor(K, 0, 4.95, Z - .14, .16, .1, { zR: 1.24 });
  lampuSayap(K, 5.95, -.1, Z - .2);
  K.ulang('lampu_darat', bola(.02, .03, .1, 0, 0, 0, 8), cermin([3.35, -.8, Z - .37]), LAMPU);
  antenaKawat(K, [0, 1.95, Z + .76], [0, 5.95, Z + 1.35], .45);
});

/* ---------- PEMBURU HIDUNG KUNING 1943 ---------- Bf 109G-6. P 8,95 × L 9,92. Ciri: kecil dan bersudut, kanopi kotak berbingkai tebal yang membuka ke samping, kaki roda menyebar dari badan, benjolan di kap mesin,
   radiator tipis di bawah sayap, mulut udara bulat di kiri. */
buat('pemburu-kanopi-kotak-43', { nama: 'Pemburu kanopi kotak 1943', kelompok: KEL, acuan: 'Messerschmitt Bf 109G-6', tahun: 1943, ukuran: [9.92, 8.95, 3.4] }, K => {
  const Z = 1.78, A = CAT('#71787d', .7), A2 = CAT('#565c61', .7), P = CAT('#a0adb3', .7), kuning = CAT('#c8a23a', .65);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-.3, .95, .18, .1, 0, 9, 4), pitaKamu(1.35, .7, .18, .1, 0, 9, 4), pitaKamu(4.45, .5, .1, .06, 1, 9, 4)] }];
  const B = new Bentuk([[-2.28, .31, .31, .33, Z], [-1.8, .37, .37, .46, Z, 2.2], [-.7, .4, .42, .52, Z, 2.4], [.3, .4, .44, .55, Z, 2.4], [1.2, .38, .52, .5, Z, 2.3], [2, .33, .47, .42, Z, 2.1], [3.5, .2, .32, .27, Z + .03], [5.0, .07, .17, .1, Z + .08]]);
  kokpit(K, B, { y: .82, w: .29, z: Z - .16, depan: .72, belakang: .3, lantai: .28, bahan: DALAM.abu, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A2, bawah: { bahan: P, k: -.15 }, kamu: [], zona: [{ bahan: kuning, potong: kotak(1.2, 1.35, .5, 0, -1.55, Z - .52) }], panel: [-1.75, -.6, 1.95, 2.65, 3.35, 4.05], garis: [[52, -2.2, -.1], [10, -2.2, -.6]] });
  K.ulang('bercak', `sphere(1,segs=10) | scale(.012,.16,.1)`, cermin(...[[1.9, -.02], [2.35, .1], [2.6, -.1], [3.05, .04], [3.5, .14], [3.9, -.02], [2.15, .22], [3.3, -.1]].map(([y, z]) => [B.titik(y, B.sudutDi(y, Z + z))[0] - .004, y, Z + z])), A2);
  kanopi(K, B, { st: [[.05, .24, Z + .5, 3], [.38, .29, Z + .87, 3.2], [1.0, .3, Z + .92, 3.2], [1.32, .29, Z + .88, 3], [1.68, .2, Z + .55, 2.6]], bingkai: [.36, .72, 1.3], rel: [55, [28, .4, 1.3]], ruas: [{ sampai: .4 }, { sampai: 1.3, part: 'kanopi' }, { sampai: 1.68 }], warna: A2, r: .018 });
  K.poros.kanopi = [.29, Z + .44, -.85]; K.gerak.kanopi = ['z', 0, -1.5];
  const S = [[.02, -.95, 2.3, Z - .42, .15, .02, 0], ...runcing(.38, 2.15, -.92, 4.96, 1.05, -.45, { z: Z - .44, dih: .11, t0: .145, t1: .1, r: .5, g: .5 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [2.95, 4.5, .77], flap: [.55, 2.85, .8] });
  DUA.forEach(([s]) => K.add('slat', pipa([[s * 2.7, -.665, Z - .13], [s * 4.35, -.52, Z + .055]], .012), GELAP));
  stabilo(K, [[.05, 4.05, 1.0, Z + .44, .09, 0, 0], [1.25, 4.28, .74, Z + .44, .08, 0, 0], [1.5, 4.42, .5, Z + .44, .07, 0, 0]], { atas: A, bawah: P, kamu, elev: [.16, 1.45, [4.68, 4.68]] });
  siripTegak(K, 'sirip', [[Z - .12, 5.0, .3], [Z + .05, 4.7, .82], [Z + .35, 4.15, 1.48], [Z + .8, 4.5, 1.12], [Z + 1.1, 4.72, .78], [Z + 1.2, 4.85, .48], [Z + 1.24, 4.95, .22]], { bahan: A, kemudi: { z0: Z - .11, z1: Z + 1.22, u: [5.04, 5.0] } });
  kipas(K, 'baling', 0, -2.42, Z, 1.5, 3, { lebar: .28, spinner: [.315, .7], catSpinner: CAT('#3e4a3c', .6) });
  K.add('spiral', `${pipa(lingkar(22, 1, (c, s, t) => { const u = t / 6.283, r = .305 - u * .2; return [r * c, -2.44 - .43 * Math.sin(u * 1.35), Z + r * s]; }), .016)}`, CAT('#e4e2d8', .6)); K.isi.at(-1).nama = 'r_baling_spiral';
  knalpot(K, B, -1.95, -1.05, 6, Z - .02, { r: .034 });
  K.ulang('benjolan', bola(.09, .26, .09, 0, 0, 0, 12), cermin([.27, -.42, Z + .36]), A2);
  larasMG(K, 'senapan', cermin([.1, -1.55, Z + .36]), .35, .016);
  K.add('mulut_udara', `${silinder(.1, .32, .47, -.95, Z + .06, 'y', 14)} | cut(${silinder(.08, .3, .47, -1.02, Z + .06, 'y', 14)})`, A2);
  K.add('mulut_leher', kotak(.12, .26, .12, .41, -.88, Z + .06, .02), A2);
  radiator(K, 'pendingin_oli', 0, -1.5, Z - .38, .5, .75, .2, kuning, { kisi: 3 });
  radiator(K, 'radiator', [-1.35, 1.35], .75, Z - .4, 1.1, .95, .14, P, { kisi: 3 });
  sumurRoda(K, S, 1.0, -.25, .32, .15);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.06, y: -.82, R: .33, W: .17, xa: s * .52, ya: -.55, za: Z - .45, sisi: s, pintu: [.36, .5, 1.2], pintuBahan: P }));
  rodaEkor(K, 0, 4.05, Z - .1, .15, .1, { zR: 1.12 });
  lampuSayap(K, 4.86, -.1, Z + .1);
  pitot(K, -4.1, -.35, Z - .05, .35);
  antenaKawat(K, [0, 1.8, Z + .48], [0, 4.95, Z + 1.18], .38);
});

/* ---------- PEMBURU MESIN BUNDAR 1942 ---------- Fw 190A-8. P 8,95 × L 10,5 × T 3,95. Ciri: mesin bundar rapat dengan spinner besar, kaki roda lebar lurus melipat ke dalam, kanopi tetes air rendah berpunggung logam,
   empat meriam sayap, ekor segi empat. */
buat('pemburu-mesin-bundar-42', { nama: 'Pemburu mesin bundar 1942', kelompok: KEL, acuan: 'Focke-Wulf Fw 190A-8', tahun: 1942, ukuran: [10.5, 8.95, 3.95] }, K => {
  const Z = 1.98, A = CAT('#6c7277', .7), A2 = CAT('#51575a', .7), P = CAT('#a0adb3', .7), H = CAT('#33363a', .6);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-.35, .95, .2, .1, .5, 9, 4), pitaKamu(1.5, .8, .2, .1, .5, 9, 4), pitaKamu(4.6, .5, .1, .06, 1, 9, 4)] }];
  const B = new Bentuk([[-1.55, .6, .6, .64, Z, 2.1], [-.8, .55, .57, .64, Z, 2.2], [.2, .46, .56, .62, Z, 2.3], [1.2, .42, .6, .56, Z, 2.2], [2.2, .35, .5, .46, Z + .02], [3.7, .21, .34, .28, Z + .06], [5.05, .08, .2, .12, Z + .1]]);
  kokpit(K, B, { y: .75, w: .31, z: Z - .08, depan: .75, belakang: .33, lantai: .3, bahan: DALAM.abu, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A2, bawah: { bahan: P, k: .05 }, panel: [-.75, -.05, 2.0, 2.75, 3.6, 4.5], garis: [[40, -1.4, -.1], [-10, -1.4, -.6]] });
  K.ulang('bercak', `sphere(1,segs=10) | scale(.012,.18,.11)`, cermin(...[[1.7, 0], [2.2, .14], [2.5, -.08], [3.0, .06], [3.4, .18], [3.9, .02], [4.3, .14]].map(([y, z]) => [B.titik(y, B.sudutDi(y, Z + z))[0] - .004, y, Z + z])), A2);
  cowling(K, 'mesin', 0, -2.48, Z, .635, 1.0, { mulut: .47, ekor: .625, bahan: A2, bibir: A2, n: 9, baris: 1 });
  K.ulang('kipas_dingin', kotak(.05, .02, .2, 0, 0, .33, 0, [0, 0, 30]), Array.from({ length: 12 }, () => [0, -2.36, Z]), GELAP, Array.from({ length: 12 }, (_, i) => [0, i * 30, 0])); K.isi.at(-1).nama = 'r_baling_kipas';
  DUA.forEach(([s, n]) => K.ulang('gas_' + n, pipa([[0, -.1, 0], [s * .03, .0, 0], [s * .03, .22, 0]], .036), deret(-.24, .2, 5).map(z => [s * (B.titik(-.75, B.sudutDi(-.75, Z + z))[0] + .015), -.75, Z + z]), KNALPOT));
  kanopi(K, B, { st: [[-.02, .24, Z + .6, 2.6], [.33, .31, Z + .94, 2.6], [.8, .325, Z + 1.0, 2.3], [1.35, .28, Z + .9], [2.1, .1, Z + .58]], bingkai: [.3], rel: [[52, -.02, .33], [90, 1.2, 2.05]], ruas: [{ sampai: .35 }, { sampai: 2.1, part: 'kanopi' }], geser: ['pz', 0, -.7], warna: A2, r: .017 });
  K.add('r_kanopi_ekor', `${badan([[1.25, .27, .28, .02, Z + .6], [1.6, .2, .19, .02, Z + .56], [2.12, .08, .06, .02, Z + .52]], { seg: 16 })}`, A2);
  const S = [[.02, -.98, 2.35, Z - .5, .155, .02, 0], ...runcing(.45, 2.25, -.95, 5.25, 1.25, -.5, { z: Z - .52, dih: .09, t0: .15, t1: .1, r: .28, g: .5 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.05, 4.85, .78], flap: [.6, 2.95, .82] });
  stabilo(K, runcing(.05, 1.12, 4.1, 1.83, .8, 4.28, { z: Z + .36, dih: 0, t0: .1, t1: .08, m: 0, r: .15 }), { atas: A, bawah: P, kamu, elev: [.2, 1.62, [4.78, 4.72]] });
  siripTegak(K, 'sirip', [[Z - .12, 5.05, .75], [Z + .15, 4.6, 1.3], [Z + .4, 4.15, 1.82], [Z + .8, 4.55, 1.42], [Z + 1.25, 4.8, 1.12], [Z + 1.36, 4.9, .92]], { bahan: A, kemudi: { z0: Z - .11, z1: Z + 1.355, u: [5.3, 5.25] } });
  kipas(K, 'baling', 0, -2.68, Z, 1.65, 3, { lebar: .31, spinner: [.36, .74], catSpinner: H });
  larasMG(K, 'meriam', cermin([.95, -.85, Z - .4], [2.05, -.72, Z - .3]), .95, .024, { selongsong: .45 });
  larasMG(K, 'senapan', cermin([.13, -1.35, Z + .55]), .4, .016);
  sumurRoda(K, S, .75, -.45, .35, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.75, y: -.85, R: .35, W: .18, xa: s * 1.92, ya: -.62, za: Z - .35, sisi: s, pintu: [.42, .5, 1.5], pintuBahan: P }));
  rodaEkor(K, 0, 4.15, Z - .1, .19, .12, { zR: 1.22 });
  lampuSayap(K, 5.18, -.1, Z - .04);
  pitot(K, 4.7, -.4, Z - .13, .4);
  antenaKawat(K, [0, 1.7, Z + .72], [0, 4.95, Z + 1.36], .02);
});

/* ---------- PEMBURU GURUN 1941 ---------- Macchi C.202. P 8,85 × L 10,58 × T 3,49. Ciri: hidung ramping halus, sandaran kepala tinggi menirus ke ekor, cat pasir bercincin hijau, sayap elips meruncing,
   radiator di bawah kokpit, ruji kanopi sedikit. */
buat('pemburu-gurun-41', { nama: 'Pemburu gurun 1941', kelompok: KEL, acuan: 'Macchi C.202 Folgore', tahun: 1941, ukuran: [10.58, 8.85, 3.49] }, K => {
  const Z = 1.8, A = CAT('#b39a63', .75), H = CAT('#54603a', .75), P = CAT('#9aa3a5', .75), putih = CAT('#dcdad0', .7);
  const B = new Bentuk([[-2.3, .3, .3, .31, Z], [-1.7, .36, .37, .44, Z, 2.2], [-.6, .4, .44, .54, Z, 2.3], [.4, .41, .48, .58, Z, 2.2], [1.15, .39, .76, .55, Z, 1.8, 2.2], [1.9, .34, .7, .46, Z, 1.7, 2.1], [3.4, .21, .42, .3, Z, 1.8], [5.0, .07, .2, .12, Z + .04]]);
  kokpit(K, B, { y: .72, w: .3, z: Z - .2, depan: .75, belakang: .3, lantai: .22, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .5 }, zona: [{ bahan: putih, potong: kotak(3, .42, 3, 0, 2.95, Z) }], panel: [-1.65, -.5, 1.6, 2.4, 3.9], garis: [[40, -2.2, -.2], [-8, -2.2, -.5]] });
  // cincin asap: torus pipih menempel di sayap, badan, dan stabilo
  const S = [[.02, -.95, 2.35, Z - .42, .16, .02, 0], ...runcing(.4, 2.25, -.92, 5.29, .95, -.25, { z: Z - .44, dih: .085, t0: .155, t1: .1, r: .75, g: .45 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [2.95, 4.5, .77], flap: [.55, 2.85, .8] });
  const zS = (x, y) => { let i = S.findIndex(q => q[0] >= x); i = Math.max(1, i); const a = S[i - 1], b = S[i], t = (x - a[0]) / (b[0] - a[0]), q = a.map((v, j) => v + (b[j] - v) * t), u = Math.max(.03, Math.min(.97, (y - q[1]) / q[2])); return q[3] + q[2] * (.08 * u * (1 - u) + q[4] * 5 * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4)); };
  const C = []; for (let i = 0; i < 400 && C.length < 44; i++) { const h = q => { const v = Math.sin(i * q) * 43758.5; return v - Math.floor(v); }, x = .7 + h(12.99) * 4.1, w = 2.25 - (x - .4) * .27, y = -.72 + .06 * x + h(78.23) * (w - .55); if (C.some(q => q[0] * (i % 2 ? 1 : -1) > 0 && Math.hypot(Math.abs(q[0]) - x, q[1] - y) < .34)) continue; C.push([i % 2 ? x : -x, y, zS(x, y) + .004]); }
  K.ulang('cincin', `torus(.12,.021,segs=9,rings=4) | scale(1.15,.9,.35)`, C, H, C.map(([x, y]) => [Math.atan((zS(Math.abs(x), y + .05) - zS(Math.abs(x), y - .05)) / .1) * 57.3, Math.sign(x) * -4.9, 0]));
  const D = []; [[-1.9, 45], [-1.35, 8], [-1.0, 62], [-.4, 20], [.05, -8], [1.45, 25], [1.7, 60], [2.2, 5], [2.4, 40], [3.5, 22], [3.8, 62], [4.25, 5], [-1.95, 90], [-.9, 100]].forEach(([y, d], i) => D.push([y, i % 2 ? d : 180 - d], [y + .3, i % 2 ? 180 - d + 8 : d + 8]));
  D.forEach(([y, d]) => { const { phi, yaw } = B.normal(y, d), p = B.titik(y, d); K.add('cincin_badan', `torus(.11,.02,segs=9,rings=4) | rot(0,90,0) | scale(.35,1.1,.9) | rot(0,0,${yaw.toFixed(1)}) | rot(0,${(-phi).toFixed(1)},0) | move(${p.map(v => v.toFixed(3)).join(',')})`, H); });
  kanopi(K, B, { st: [[.02, .22, Z + .5], [.35, .28, Z + .86, 2.4], [.8, .29, Z + .93, 2.3], [1.18, .25, Z + .85, 2.1]], bingkai: [.33, .75], rel: [52], ruas: [{ sampai: .38 }, { sampai: 1.18, part: 'kanopi' }], warna: A });
  K.poros.kanopi = [.28, Z + .46, -.75]; K.gerak.kanopi = ['z', 0, -1.4];
  stabilo(K, ujungBulat([[.05, 3.95, 1.15, Z + .24, .1, 0, 0], [1.2, 4.2, .75, Z + .24, .08, 0, 0]], .42, .4), { atas: A, bawah: P, elev: [.18, 1.4, [4.6, 4.6]] });
  siripTegak(K, 'sirip', [[Z - .3, 5.1, .3], [Z - .1, 4.85, .72], [Z + .3, 4.1, 1.55], [Z + .75, 4.45, 1.18], [Z + 1.05, 4.7, .82], [Z + 1.2, 4.92, .45], [Z + 1.25, 5.05, .2]], { bahan: A, kemudi: { z0: Z - .29, z1: Z + 1.23, u: [5.1, 5.08] } });
  kipas(K, 'baling', 0, -2.44, Z, 1.55, 3, { lebar: .26, spinner: [.305, .7], catSpinner: putih });
  knalpot(K, B, -1.85, -1.0, 6, Z + .08, { r: .034 });
  radiator(K, 'radiator', 0, .75, Z - .5, .62, 1.3, .3, A);
  radiator(K, 'pendingin_oli', 0, -1.5, Z - .36, .4, .7, .17, P, { kisi: 3 });
  larasMG(K, 'senapan', cermin([.12, -1.5, Z + .34]), .4, .02);
  K.add('mulut_udara', `${badan([[-1.05, .09, .09, .09, Z - .1], [-.6, .1, .1, .1, Z - .1], [-.1, .04, .04, .04, Z - .1]], { xc: -.45, seg: 14, n: 2 })}`, A);
  K.add('mulut_lubang', silinder(.07, .02, -.45, -1.05, Z - .1, 'y', 12), HITAM);
  sumurRoda(K, S, .65, -.4, .33, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.22, y: -.8, R: .33, W: .18, xa: s * 1.45, ya: -.6, za: Z - .35, sisi: s, pintu: [.38, .48, 1.32], pintuBahan: P }));
  rodaEkor(K, 0, 4.2, Z - .12, .15, .1, { zR: 1.12 });
  lampuSayap(K, 5.15, -.02, Z + .03);
  pitot(K, -4.6, -.2, Z - .06, .6);
  antenaKawat(K, [0, 1.9, Z + .66], [0, 5.05, Z + 1.18], .4);
});

/* ---------- PEMBURU DAGU BESAR 1941 ---------- P-40E. P 9,66 × L 11,38 × T 3,76. Ciri: mulut radiator raksasa di bawah hidung, kaki roda melipat ke belakang ke dalam benjolan sayap,
   jendela tertanam di belakang kanopi, ekor bulat. */
buat('pemburu-dagu-besar-41', { nama: 'Pemburu dagu besar 1941', kelompok: KEL, acuan: 'Curtiss P-40E Warhawk', tahun: 1941, ukuran: [11.38, 9.66, 3.76] }, K => {
  const Z = 2.0, A = CAT('#66643f', .75), P = CAT('#93999a', .7), merah = CAT('#93392c', .65);
  const B = new Bentuk([[-2.7, .33, .3, .7, Z, 2, 2.4], [-2.2, .4, .36, .85, Z, 2.1, 2.5], [-1.3, .43, .42, .8, Z, 2.2, 2.4], [-.2, .43, .46, .62, Z, 2.3], [.9, .43, .52, .58, Z, 2.2], [1.9, .38, .6, .5, Z, 1.9, 2.1], [3.4, .25, .42, .34, Z + .03], [5.0, .1, .24, .17, Z + .08], [5.7, .05, .15, .1, Z + .1]]);
  kokpit(K, B, { y: .85, w: .31, z: Z - .15, depan: .78, belakang: .34, lantai: .25, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: y => (y < -1 ? .6 : .45) }, lubang: [badan([[-2.8, .27, .05, .38, Z - .32, 2.8, 2.3], [-2.35, .29, .05, .4, Z - .33, 2.8, 2.3]], { n: 1, seg: 20 })], panel: [-2.1, -1.0, .0, 2.5, 3.6, 4.7], garis: [[35, -2.6, -.1], [-12, -2.6, -.9]] });
  K.add('sarang', kotak(.5, .03, .4, 0, -2.36, Z - .5, .02), HITAM);
  K.ulang('sekat', kotak(.02, .3, .34, 0, -2.53, Z - .47), [[-.09, 0, 0], [.09, 0, 0]], A);
  K.add('sirip_dagu', badan([[-1.0, .4, .02, .1, Z - .64, 3], [-.72, .43, .02, .13, Z - .62, 3]], { n: 1, seg: 16 }), A);
  kanopi(K, B, { st: [[.08, .24, Z + .5], [.42, .3, Z + .88, 2.4], [.9, .31, Z + .95, 2.3], [1.35, .29, Z + .87, 2.2], [1.85, .2, Z + .62, 2]], bingkai: [.4, .85], rel: [50], ruas: [{ sampai: .45 }, { sampai: 1.35, part: 'kanopi' }, { sampai: 1.85 }], geser: ['pz', 0, -.65], warna: A });
  jendela(K, 'jendela', B, [2.12], 45, .5, .24, { bingkai: A });
  const S = [[.02, -1.0, 2.75, Z - .5, .16, .02, 0], ...runcing(.45, 2.6, -.96, 5.69, 1.2, -.3, { z: Z - .54, dih: .1, t0: .155, t1: .1, r: .65, g: .4 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [3.3, 4.9, .78], flap: [.6, 3.2, .8] });
  stabilo(K, elips(.05, 1.95, 1.35, 4.85, { g: .35, z: Z + .28, dih: 0, t0: .1, t1: .07, m: 0, n: 7 }), { atas: A, bawah: P, elev: [.2, 1.85, [5.35, 5.35]] });
  siripTegak(K, 'sirip', [[Z - .2, 5.6, .35], [Z, 5.2, 1.0], [Z + .35, 4.55, 1.88], [Z + .75, 4.95, 1.5], [Z + 1.1, 5.25, 1.1], [Z + 1.28, 5.5, .7], [Z + 1.36, 5.7, .32]], { bahan: A, kemudi: { z0: Z - .19, z1: Z + 1.33, u: [5.72, 5.66] } });
  kipas(K, 'baling', 0, -2.87, Z, 1.68, 3, { lebar: .3, spinner: [.305, .68], catSpinner: merah });
  knalpot(K, B, -2.05, -1.05, 6, Z + .16, { r: .036 });
  larasMG(K, 'senapan', cermin([2.1, -.78, Z - .32], [2.4, -.74, Z - .29], [2.7, -.7, Z - .26]), .35, .02);
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'f' + n, { x: s * 1.24, y: -.72, R: .38, W: .2, xa: s * 1.24, ya: -.55, za: Z - .5, sisi: s, garpu: false });
    K.add('selubung_' + n, badan([[-1.18, .05, .05, .06, Z - .5], [-.75, .19, .12, .2, Z - .52], [.0, .17, .1, .17, Z - .5], [.7, .05, .04, .05, Z - .48]], { xc: s * 1.24, seg: 14, n: 2 }), P);
    K.add('pintu_' + n, kotak(.02, .62, .26, s * 1.05, -.05, Z - .72, .008, [0, s * 14, 0]), P);
  });
  sumurRoda(K, S, 1.3, .5, .32);
  tangkiLuar(K, 'tangki', 0, .35, Z - .82, .27, 1.7, P);
  rodaEkor(K, 0, 4.55, Z - .16, .17, .11, { zR: 1.26 });
  lampuSayap(K, 5.5, .05, Z + .02);
  pitot(K, -5.0, -.2, Z - .06, .4);
  antenaKawat(K, [0, 2.7, Z + .5], [0, 5.7, Z + 1.3], .02);
});

/* ---------- PEMBURU PENGAWAL 1944 ---------- P-51D. P 9,83 × L 11,28 × T 4,17. Ciri: logam mengilap, kanopi gelembung, corong radiator besar di perut belakang sayap, sayap ujung kotak,
   sirip punggung kecil di pangkal ekor, enam senapan, tangki tetes air. */
buat('pemburu-pengawal-44', { nama: 'Pemburu pengawal jarak jauh 1944', kelompok: KEL, acuan: 'North American P-51D Mustang', tahun: 1944, ukuran: [11.28, 9.83, 4.17] }, K => {
  const Z = 2.05, A = LOGAM, A2 = CAT('#9da3a5', .45, .4), H = CAT('#4d5238', .8), merah = CAT('#a5382a', .55);
  const B = new Bentuk([[-2.75, .3, .31, .33, Z], [-2.0, .38, .4, .52, Z, 2.3, 2.6], [-.9, .43, .47, .62, Z, 2.4], [.3, .44, .5, .6, Z, 2.3], [1.3, .42, .52, .6, Z, 2.2], [2.3, .35, .48, .5, Z, 2.1], [3.8, .22, .34, .3, Z + .04], [5.2, .09, .2, .14, Z + .1], [5.85, .04, .14, .08, Z + .12]]);
  kokpit(K, B, { y: .82, w: .32, z: Z - .12, depan: .78, belakang: .4, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, zona: [{ bahan: H, potong: `${prismaZ([[-.27, -2.9], [.27, -2.9], [.3, .1], [-.3, .1]], Z + .16, Z + 2)}` }], panel: [-1.95, -.9, .0, 2.1, 3.1, 4.6], garis: [[28, -2.65, -.1], [-15, -2.65, -.9]] });
  kanopi(K, B, { st: [[-.08, .24, Z + .5], [.3, .32, Z + .92, 2.2], [.85, .35, Z + 1.07, 2.1], [1.5, .31, Z + .96, 2.1], [2.25, .08, Z + .5]], bingkai: [.28], rel: [[52, -.08, .3]], ruas: [{ sampai: .32 }, { sampai: 2.25, part: 'kanopi' }], geser: ['pz', 0, -.75], warna: A2 });
  const S = [[.02, -1.25, 3.0, Z - .52, .14, .012, 0], [.95, -.85, 2.45, Z - .5, .14, .012, 0], [5.45, -.12, 1.25, Z - .06, .11, .01, 0], [5.6, -.05, 1.12, Z - .045, .09, .01, 0], [5.64, .02, .98, Z - .04, .06, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: A2, ail: [3.35, 5.3, .78], flap: [.75, 3.25, .8] });
  stabilo(K, runcing(.05, 1.25, 4.7, 2.0, .75, 5.0, { z: Z + .28, dih: 0, t0: .1, t1: .08, m: 0, r: .12 }), { atas: A, bawah: A2, elev: [.2, 1.86, [5.45, 5.38]] });
  siripTegak(K, 'sirip', [[Z - .1, 5.72, .55], [Z + .2, 5.0, 1.4], [Z + .42, 3.6, 2.78], [Z + .62, 4.75, 1.62], [Z + 1.15, 5.1, 1.18], [Z + 1.42, 5.27, .95], [Z + 1.47, 5.35, .8]], { bahan: A, kemudi: { z0: Z - .09, z1: Z + 1.465, u: [5.88, 5.72] } });
  kipas(K, 'baling', 0, -2.92, Z, 1.7, 4, { lebar: .27, spinner: [.305, .72], catSpinner: merah });
  K.add('hidung_cat', badan(B.potong(-2.74, -2.2, .004), { n: 1, seg: 28 }), merah);
  knalpot(K, B, -2.05, -1.05, 6, Z + .14, { r: .034 });
  radiator(K, 'corong', 0, 1.35, Z - .5, .6, 2.5, .48, A, { kisi: 4 });
  K.add('karburator', silinder(.1, .03, 0, -2.74, Z - .28, 'y', 14), HITAM);
  larasMG(K, 'senapan', cermin([2.05, -.78, Z - .36], [2.3, -.74, Z - .33], [2.55, -.7, Z - .3]), .28, .02);
  pilon(K, 'pilon', [-2.95, 2.95], .1, Z - .52, Z - .28, .55, A2);
  tangkiLuar(K, 'tangki', [-2.95, 2.95], .15, Z - .74, .24, 2.2, A2);
  sumurRoda(K, S, .7, -.35, .38, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.78, y: -.85, R: .345, W: .22, xa: s * 1.85, ya: -.6, za: Z - .42, sisi: s, pintu: [.4, .5, 1.45], pintuBahan: A2 }));
  rodaEkor(K, 0, 4.35, Z - .1, .16, .11, { zR: 1.28 });
  K.ulang('lampu_ujung', bola(.03, .06, .03, 0, 0, 0, 8), cermin([5.62, .2, Z - .04]), LAMPU);
  pitot(K, 4.7, .25, Z - .2, .35);
  antenaKawat(K, [0, 2.7, Z + .42], [0, 5.6, Z + 1.4], .4);
});

/* ---------- PEMBURU BADAN KEMBAR 1943 ---------- P-38J. P 11,53 × L 15,85 × T 3,91. Ciri: dua balok ekor + gondola pilot di tengah, senjata mengumpul di hidung, roda hidung, turbo di atas balok, dua sirip lonjong. */
buat('pemburu-badan-kembar-43', { nama: 'Pemburu badan kembar 1943', kelompok: KEL, acuan: 'Lockheed P-38J Lightning', tahun: 1943, ukuran: [15.85, 11.53, 3.91] }, K => {
  const Z = 2.12, xb = 2.42, A = CAT('#5c5f42', .72), P = CAT('#969c9d', .7), merah = CAT('#a5382a', .55);
  // gondola
  const B = new Bentuk([[-3.75, .02, .02, .02, Z + .02], [-3.5, .19, .19, .19, Z + .02], [-2.8, .36, .36, .37, Z + .04], [-1.6, .45, .45, .5, Z + .06, 2.2], [-.4, .47, .5, .55, Z + .08, 2.2], [1, .42, .48, .5, Z + .1], [2.0, .22, .26, .28, Z + .12], [2.75, .03, .04, .04, Z + .14]]);
  kokpit(K, B, { y: -.35, w: .33, z: Z - .02, depan: .85, belakang: .38, lantai: .32, tongkat: 'setir', bidik: true });
  kulitBadan(K, 'gondola', B, { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-3.0, -1.9, .8], garis: [[30, -3.2, -1.0], [-5, -3.2, -.8]] });
  kanopi(K, B, { st: [[-1.3, .24, Z + .5], [-.95, .32, Z + .92, 2.5], [-.3, .36, Z + 1.08, 2.4], [.35, .32, Z + .98, 2.2], [1.15, .12, Z + .6]], bingkai: [-.95, .3], rel: [50], ruas: [{ sampai: -.92 }, { sampai: .3, part: 'kanopi' }, { sampai: 1.15 }], warna: A });
  K.poros.kanopi = [0, Z + 1, -.3]; K.gerak.kanopi = ['x', 0, -1];
  larasMG(K, 'senapan', [[-.13, -3.25, Z + .18], [.13, -3.25, Z + .18], [-.07, -3.3, Z + .06], [.07, -3.3, Z + .06]], .75, .02);
  larasMG(K, 'meriam', [[0, -3.4, Z - .08]], .95, .03);
  // balok mesin & ekor
  const N = nasel(K, 'balok', [-xb, xb], [[-2.45, .29, .29, .31, Z - .02], [-2.0, .36, .37, .46, Z - .02, 2.2], [-1.0, .4, .42, .52, Z - .03, 2.2], [.3, .38, .4, .5, Z - .02], [1.4, .33, .36, .38, Z + .03], [2.8, .25, .28, .26, Z + .08], [5.0, .19, .2, .19, Z + .1], [6.6, .11, .12, .11, Z + .1]], { bahan: A, bawah: { bahan: P, k: .35 }, panel: [-1.9, -.7, .8, 2.4, 3.9, 5.4], n: 4 });
  K.ulang('turbo', `${silinder(.2, .08, 0, .62, Z + .37, 'z', 16)} | add(${silinder(.1, .06, 0, .62, Z + .43, 'z', 12)})`, [[-xb, 0, 0], [xb, 0, 0]], KNALPOT);
  K.ulang('turbo_pipa', pipa([[0, -.6, Z + .36], [0, .1, Z + .42], [0, .5, Z + .37]], .07), [[-xb, 0, 0], [xb, 0, 0]], KNALPOT);
  radiator(K, 'dagu', [-xb, xb], -2.0, Z - .36, .5, .85, .24, P, { kisi: 3 });
  // radiator sisi balok
  K.ulang('radiator_sisi', `${badan([[1.7, .1, .14, .14, 0], [2.0, .13, .2, .2, 0], [2.6, .12, .19, .19, 0], [3.1, .05, .1, .1, 0]], { seg: 14, n: 2 })} | cut(${badan([[1.6, .075, .11, .11, 0], [2.1, .085, .14, .14, 0]], { seg: 12, n: 1 })})`, [-1, 1].flatMap(s => [-1, 1].map(q => [s * xb + q * .32, 0, Z + .08])), A);
  const S = [[.02, -.85, 2.85, Z - .08, .16, .02, 0], [2.42, -.8, 2.6, Z - .02, .15, .02, 0], ...ujungBulat([[2.8, -.78, 2.45, Z, .15, .02, 0], [7.1, -.1, 1.15, Z + .42, .11, .02, 0]], .82, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [4.6, 7.0, .76], flap: [2.95, 4.5, .78] });
  bidangTengah(K, 'stabilo', 3.15, 6.0, 1.1, Z + .13, A, P);
  DUA.forEach(([s, n]) => {
    siripTegak(K, 'sirip_' + n, [[Z - .72, 6.55, .45, s * xb], [Z - .55, 6.2, .98, s * xb], [Z - .1, 5.9, 1.5, s * xb], [Z + .5, 5.95, 1.48, s * xb], [Z + .85, 6.2, 1.05, s * xb], [Z + 1.0, 6.45, .6, s * xb]], { bahan: A, kemudi: { id: 'kemudi' + n, z0: Z - .7, z1: Z + .97, u: [6.75, 6.75] } });
    kipas(K, 'baling' + (s < 0 ? 1 : 2), s * xb, -2.62, Z - .02, 1.75, 3, { lebar: .27, spinner: [.295, .68], catSpinner: merah, kait: s });
    kakiUtama(K, 'r' + n, { x: s * xb, y: .75, R: .46, W: .24, za: Z - .35, sisi: s, garpu: true });
    K.ulang('pintu_' + n, kotak(.02, 1.1, .32, 0, .75, Z - .62, .008), [[s * xb - .27, 0, 0], [s * xb + .27, 0, 0]], P);
    K.add('batang_' + n, pipa([[s * xb, .05, Z - .45], [s * xb, .68, 1.0]], .035), GELAP);
  });
  kakiUtama(K, 'fc', { x: 0, y: -2.2, R: .33, W: .2, ya: -2.05, za: Z - .28, garpu: true });
  K.ulang('pintu_hidung', kotak(.018, .8, .26, 0, -1.95, Z - .52, .006), [[-.2, 0, 0], [.2, 0, 0]], P);
  K.ulang('imbang', badan([[6.35, .02, .02, .02, 0], [6.6, .05, .05, .05, 0], [6.85, .02, .02, .02, 0]], { n: 2, seg: 8 }), [[0, 0, Z + .32], [0, 0, Z - .06]], GELAP);
  lampuSayap(K, 7.6, .35, Z + .47);
  tangkiLuar(K, 'tangki', [-1.35, 1.35], .1, Z - .62, .33, 2.6, P);
  pilon(K, 'pilon', [-1.35, 1.35], .1, Z - .4, Z - .1, .9, P);
  antenaKawat(K, [0, .9, Z + .55], [0, 6.1, Z + .2], .02);
});
/* ---------- PEMBURU KAPAL INDUK ---------- */
const BIRU = CAT('#3f5268', .72), BIRU2 = CAT('#2c3b4d', .7), ABU_LAUT = CAT('#b9bdb9', .72);
// F4F-4 Wildcat. P 8,85 × L 11,58 × T 3,6. Ciri: badan gembung pendek seperti tong, sayap tengah berujung kotak, kaki roda kembar keluar dari perut badan, kokpit tinggi, ekor kotak.
buat('pemburu-gembung-induk-41', { nama: 'Pemburu gembung kapal induk 1941', kelompok: KEL, acuan: 'Grumman F4F-4 Wildcat', tahun: 1941, ukuran: [11.58, 8.85, 3.6] }, K => {
  const Z = 1.85, A = BIRU, P = ABU_LAUT;
  const B = new Bentuk([[-1.95, .62, .62, .64, Z, 2.1], [-1.2, .64, .66, .78, Z, 2.2], [-.3, .6, .72, .84, Z, 2.2], [.7, .54, .8, .78, Z, 2, 2.2], [1.7, .45, .72, .62, Z, 1.9, 2.1], [3.2, .3, .5, .4, Z + .04, 1.9], [4.8, .13, .3, .2, Z + .1], [5.4, .05, .2, .12, Z + .12]]);
  kokpit(K, B, { y: .42, w: .33, z: Z + .05, depan: .8, belakang: .36, lantai: .34, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .1 }, panel: [-1.1, -.3, 1.4, 2.4, 3.5, 4.5], garis: [[30, -1.8, -.3], [-15, 1.0, 5.0]] });
  cowling(K, 'mesin', 0, -2.75, Z, .645, .9, { mulut: .44, ekor: .63, bahan: A, n: 7, baris: 2, sirip: 16 });
  kanopi(K, B, { st: [[-.42, .25, Z + .72], [-.05, .33, Z + 1.14, 2.3], [.45, .35, Z + 1.24, 2.2], [1.0, .3, Z + 1.12, 2.1], [1.5, .16, Z + .84]], bingkai: [-.05, .45], rel: [50], ruas: [{ sampai: -.02 }, { sampai: 1.0, part: 'kanopi' }, { sampai: 1.5 }], geser: ['pz', 0, -.6], warna: A });
  const S = [[.02, -1.3, 2.7, Z - .02, .15, .02, 0], [.6, -1.22, 2.55, Z, .15, .02, 0], [5.55, -.6, 1.45, Z + .32, .1, .015, 0], [5.74, -.5, 1.2, Z + .33, .08, .01, 0], [5.79, -.4, 1.0, Z + .335, .05, 0, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [3.2, 5.4, .78], flap: [.75, 3.1, .82] });
  stabilo(K, runcing(.05, 1.35, 4.1, 2.05, .85, 4.4, { z: Z + .42, dih: 0, t0: .1, t1: .08, m: 0, r: .12 }), { atas: A, bawah: P, elev: [.2, 1.9, [4.95, 4.88]] });
  siripTegak(K, 'sirip', [[Z - .08, 5.1, .5], [Z + .2, 4.5, 1.35], [Z + .5, 3.95, 2.02], [Z + 1.15, 4.5, 1.4], [Z + 1.52, 4.75, 1.0], [Z + 1.6, 4.9, .75]], { bahan: A, kemudi: { z0: Z - .07, z1: Z + 1.59, u: [5.3, 5.2] } });
  kipas(K, 'baling', 0, -2.95, Z, 1.49, 3, { lebar: .26, spinner: [.13, .34] });
  larasMG(K, 'senapan', cermin([2.35, -.95, Z + .1], [2.65, -.92, Z + .12], [3.5, -.8, Z + .18]), .2, .02);
  // kaki roda bersilang khas: keluar dari perut badan
  DUA.forEach(([s, n]) => {
    rodaPesawat(K, 'f' + n, s * .98, -1.05, .33, .17, s);
    K.add('kaki_f' + n, `${pipa([[s * .84, -1.05, .33], [s * .4, -1.05, Z - .68]], .045)} | add(${pipa([[s * .84, -1.05, .36], [s * .5, -.75, Z - .55]], .03)}) | add(${pipa([[s * .84, -1.05, .36], [s * .48, -1.4, Z - .5]], .03)}) | add(${silinder(.035, .3, s * .88, -1.05, .33, 'x', 10)})`, CAT('#a9aca6', .5, .3));
    K.add('pintu_f' + n, kotak(.02, .62, .5, s * .74, -1.05, .82, .01, [0, s * -20, 0]), P);
    K.add('sumur_f' + n, tempel(B, -1.05, n === 'r' ? -28 : 208, [.66, .52, .03], { bulat: 1, tanam: .6 }), HITAM);
  });
  jendela(K, 'jendela_bawah', B, [.0], -50, .4, .22, { bingkai: A });
  K.add('kait', pipa([[0, 4.9, Z - .05], [0, 5.35, Z - .1], [0, 5.45, Z - .16]], .02), GELAP);
  rodaEkor(K, 0, 4.7, Z - .06, .13, .1, { zR: 1.14 });
  lampuSayap(K, 5.5, -.35, Z + .4);
  pitot(K, -5.2, -.6, Z + .18, .5);
  antenaKawat(K, [0, 1.75, Z + .66], [0, 5.0, Z + 1.58], .5);
});

// F6F-5 Hellcat. P 10,24 × L 13,06 × T 3,99. Ciri: besar dan kekar, cowling "tersenyum" dengan pendingin di bawah, sayap rendah lebar ujung kotak, biru tua mengilap.
buat('pemburu-kekar-induk-43', { nama: 'Pemburu kekar kapal induk 1943', kelompok: KEL, acuan: 'Grumman F6F-5 Hellcat', tahun: 1943, ukuran: [13.06, 10.24, 4.4] }, K => {
  const Z = 2.28, A = BIRU2, P = BIRU2, P2 = CAT('#51657a', .7);
  const B = new Bentuk([[-2.1, .68, .66, .8, Z, 2.1], [-1.3, .68, .7, .92, Z, 2.2], [-.3, .62, .74, .92, Z, 2.2], [.8, .55, .82, .82, Z, 2, 2.2], [1.9, .46, .72, .66, Z, 1.9, 2.1], [3.6, .3, .48, .42, Z + .04], [5.3, .12, .28, .2, Z + .1], [6.1, .05, .18, .1, Z + .12]]);
  kokpit(K, B, { y: .52, w: .35, z: Z + .06, depan: .85, belakang: .38, lantai: .34, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P2, k: .5 }, panel: [-1.2, -.3, 1.6, 2.7, 3.9, 5.0], garis: [[30, -1.9, -.3], [-15, 1.1, 5.4]] });
  cowling(K, 'mesin', 0, -3.05, Z - .03, .72, 1.05, { mulut: .5, ekor: .7, bahan: A, n: 9, baris: 2, sirip: 16, pipih: 1.04 });
  K.add('senyum', `${badan([[-3.02, .34, .02, .16, Z - .5, 3, 2.2], [-2.6, .36, .02, .2, Z - .55, 3, 2.2], [-1.9, .3, .02, .14, Z - .66, 3, 2.2]], { n: 2, seg: 18 })}`, A);
  K.add('senyum_lubang', badan([[-3.03, .29, .015, .11, Z - .52, 3, 2.2], [-2.99, .29, .015, .11, Z - .52, 3, 2.2]], { n: 1, seg: 18 }), HITAM);
  kanopi(K, B, { st: [[-.38, .27, Z + .74], [.02, .35, Z + 1.16, 2.4], [.55, .37, Z + 1.26, 2.2], [1.1, .32, Z + 1.14, 2.1], [1.65, .15, Z + .82]], bingkai: [0, .6], rel: [52], ruas: [{ sampai: .05 }, { sampai: 1.1, part: 'kanopi' }, { sampai: 1.65 }], geser: ['pz', 0, -.65], warna: A });
  const S = [[.02, -1.45, 3.2, Z - .58, .15, .02, 0], [1.3, -1.35, 2.95, Z - .56, .15, .02, 0], [6.2, -.55, 1.6, Z - .02, .1, .015, 0], [6.46, -.42, 1.3, Z, .08, .01, 0], [6.52, -.3, 1.05, Z + .005, .05, 0, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P2, ail: [3.7, 6.1, .78], flap: [1.4, 3.6, .8] });
  stabilo(K, runcing(.05, 1.6, 4.65, 2.8, .95, 5.0, { z: Z + .4, dih: 0, t0: .1, t1: .08, m: 0, r: .15 }), { atas: A, bawah: P2, elev: [.2, 2.6, [5.6, 5.55]] });
  siripTegak(K, 'sirip', [[Z - .1, 5.75, .55], [Z + .2, 5.1, 1.45], [Z + .48, 4.35, 2.28], [Z + 1.15, 5.0, 1.55], [Z + 1.6, 5.3, 1.12], [Z + 1.7, 5.45, .85]], { bahan: A, kemudi: { z0: Z - .09, z1: Z + 1.69, u: [6.0, 5.9] } });
  kipas(K, 'baling', 0, -3.28, Z - .03, 1.99, 3, { lebar: .36, spinner: [.18, .4] });
  larasMG(K, 'senapan', cermin([2.65, -1.05, Z - .36], [2.92, -1.0, Z - .33], [3.19, -.95, Z - .3]), .35, .021);
  sumurRoda(K, S, 1.7, .3, .42);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.68, y: -1.0, R: .4, W: .21, xa: s * 1.6, ya: -.75, za: Z - .5, sisi: s, pintu: [.42, .62, 1.55], pintuBahan: P2 }));
  K.add('kait', pipa([[0, 5.5, Z - .1], [0, 6.1, Z - .14], [0, 6.2, Z - .2]], .022), GELAP);
  tangkiLuar(K, 'tangki', 0, -.1, Z - 1.14, .3, 2.5, P2);
  rodaEkor(K, 0, 5.1, Z - .06, .14, .11, { zR: 1.35 });
  lampuSayap(K, 6.15, -.3, Z + .06);
  pitot(K, -5.9, -.5, Z - .1, .45);
  antenaKawat(K, [0, 1.95, Z + .66], [0, 5.5, Z + 1.66], .5);
});

// F4U-1A Corsair. P 10,16 × L 12,5 × T 4,9. Ciri: sayap camar terbalik (menekuk ke bawah lalu naik), hidung sangat panjang, kokpit jauh ke belakang, baling-baling raksasa, mulut pendingin di pangkal sayap.
buat('pemburu-sayap-camar-43', { nama: 'Pemburu sayap camar 1943', kelompok: KEL, acuan: 'Vought F4U-1A Corsair', tahun: 1943, ukuran: [12.5, 10.16, 4.6] }, K => {
  const Z = 2.42, A = BIRU, P = ABU_LAUT, A2 = BIRU2;
  const B = new Bentuk([[-2.2, .63, .63, .65, Z, 2.05], [-1.2, .62, .62, .68, Z, 2.05], [.2, .56, .58, .66, Z, 2.1], [1.4, .48, .6, .6, Z, 2.1], [2.3, .42, .62, .54, Z, 1.9, 2.1], [3.6, .29, .44, .38, Z + .04], [5.1, .12, .24, .18, Z + .1], [5.85, .04, .14, .08, Z + .12]]);
  kokpit(K, B, { y: 1.55, w: .34, z: Z - .08, depan: .85, belakang: .36, lantai: .34, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A2, bawah: { bahan: P, k: .15 }, panel: [-1.2, -.3, .6, 2.6, 3.6, 4.7], garis: [[25, -2.0, .4], [-15, -2.0, -.9]] });
  cowling(K, 'mesin', 0, -3.2, Z, .66, 1.1, { mulut: .5, ekor: .65, bahan: A2, n: 9, baris: 2, sirip: 18 });
  kanopi(K, B, { st: [[.68, .24, Z + .52], [1.05, .32, Z + .92, 2.3], [1.55, .34, Z + 1.05, 2.1], [2.05, .29, Z + .95, 2.1], [2.55, .14, Z + .62]], bingkai: [1.05], rel: [[52, .68, 1.08], 90], ruas: [{ sampai: 1.1 }, { sampai: 2.05, part: 'kanopi' }, { sampai: 2.55 }], geser: ['pz', 0, -.55], warna: A2 });
  const S = [[.02, -1.15, 2.75, Z - .1, .17, .02, 0], [.5, -1.15, 2.72, Z - .22, .17, .02, 0], [1.2, -1.12, 2.68, Z - .55, .17, .02, 0], [1.85, -1.08, 2.62, Z - .84, .165, .02, 0], [2.1, -1.06, 2.6, Z - .88, .16, .02, 0], [2.5, -1.02, 2.5, Z - .84, .155, .02, 0], ...ujungBulat([[4.0, -.85, 2.1, Z - .62, .13, .02, 0], [5.55, -.6, 1.62, Z - .4, .1, .015, 0]], .7, .5)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [3.85, 5.45, .77], flap: [2.55, 3.8, .78] });
  DUA.forEach(([s, n]) => { K.add('mulut_akar_' + n, `${kotak(.62, .08, .17, s * .86, -1.125, Z - .33, .03, [0, s * 24, 0])}`, HITAM); K.ulang('kisi_akar_' + n, kotak(.02, .03, .17, 0, 0, 0, 0, [0, s * 24, 0]), [.68, .86, 1.04].map(x => [s * x, -1.165, Z - .33 - (x - .86) * .44]), A); });
  stabilo(K, runcing(.05, 1.35, 4.35, 2.5, .8, 4.75, { z: Z + .3, dih: 0, t0: .1, t1: .08, m: 0, r: .4 }), { atas: A2, bawah: P, elev: [.2, 2.25, [5.2, 5.2]] });
  siripTegak(K, 'sirip', [[Z - .08, 5.5, .45], [Z + .15, 4.85, 1.35], [Z + .4, 4.0, 2.4], [Z + .85, 4.35, 1.95], [Z + 1.25, 4.7, 1.4], [Z + 1.48, 5.0, .9], [Z + 1.56, 5.2, .5]], { bahan: A2, kemudi: { z0: Z - .07, z1: Z + 1.53, u: [5.62, 5.5] } });
  kipas(K, 'baling', 0, -3.42, Z, 2.03, 3, { lebar: .37, spinner: [.2, .42] });
  larasMG(K, 'senapan', cermin([2.95, -.95, Z - .72], [3.2, -.92, Z - .69], [3.45, -.89, Z - .65]), .15, .02);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.88, y: -1.0, R: .41, W: .21, xa: s * 1.88, ya: -.7, za: Z - .85, sisi: s, r: .06, pintu: [.45, .55, 1.4], pintuBahan: P }));
  sumurRoda(K, S, 1.9, .55, .4);
  K.add('kait', pipa([[0, 4.9, Z - .08], [0, 5.75, Z - .35]], .025), GELAP);
  rodaEkor(K, 0, 4.75, Z - .06, .16, .11, { zR: 1.55 });
  lampuSayap(K, 6.0, -.2, Z - .3);
  pitot(K, -5.4, -.55, Z - .48, .5);
  antenaKawat(K, [0, .2, Z + .55], [0, 5.3, Z + 1.5], .5);
});

/* ---------- PEMBURU LINCAH KAPAL INDUK 1940 ---------- A6M2 Zero. P 9,06 × L 12,0 × T 3,05. Ciri: cowling hitam, kanopi rumah kaca panjang berpetak rapat, sayap panjang berujung bulat, ekor lancip melewati kemudi, abu kehijauan muda.
   ranjau = true: varian serangan bunuh diri 1945 (roda ekor/kaki dilepas, bom 250 kg menempel di perut, cat hijau tua). Dipakai lagi di kit-alut-baling-3. */
export function nol(K, bunuhDiri = false) {
  const Z = bunuhDiri ? 1.46 : 1.76, A = bunuhDiri ? CAT('#435338', .8) : CAT('#a7aa92', .72), P = CAT('#a7aa92', .72), H = CAT('#25282d', .55);
  const B = new Bentuk([[-1.75, .52, .53, .55, Z], [-1.0, .5, .52, .6, Z, 2.1], [0, .47, .52, .6, Z, 2.2], [1.1, .43, .54, .56, Z, 2.1], [2.2, .35, .5, .46, Z, 1.9, 2.1], [3.7, .22, .34, .3, Z + .04], [5.2, .1, .18, .14, Z + .09], [6.2, .012, .03, .03, Z + .12]]);
  kokpit(K, B, { y: .55, w: .31, z: Z - .1, depan: .78, belakang: .36, bahan: DALAM.hijau, bidik: true });
  K.lubang.push(badan([[.9, .28, .5, .2, Z + .5, 3], [1.75, .22, .5, .16, Z + .5, 3]], { n: 1, seg: 16 }));
  kulitBadan(K, 'badan', B, { bahan: A, bawah: bunuhDiri ? { bahan: P, k: .1 } : undefined, panel: [-.95, -.1, 2.1, 3.0, 4.0, 5.1], garis: [[35, -1.65, -.2], [-12, 1.2, 5.4]] });
  cowling(K, 'mesin', 0, -2.55, Z, .56, .95, { mulut: .4, ekor: .54, bahan: H, n: 7, baris: 2, sirip: 12, siripBahan: H });
  kanopi(K, B, { st: [[-.2, .23, Z + .5], [.14, .3, Z + .88, 2.4], [.6, .32, Z + .98, 2.3], [1.2, .29, Z + .92, 2.2], [1.7, .23, Z + .76, 2.1], [2.1, .11, Z + .53]], bingkai: [-.02, .14, .36, .6, .84, 1.08, 1.32, 1.6], rel: [58, [28, .1, 1.7]], r: .012, ruas: [{ sampai: .12 }, { sampai: .92, part: 'kanopi' }, { sampai: 2.1 }], geser: ['pz', 0, -.75], warna: A });
  const S = [[.02, -1.05, 2.6, Z - .42, .145, .02, 0], ...runcing(.45, 2.5, -1.02, 6.0, 1.25, -.4, { z: Z - .45, dih: .1, t0: .14, t1: .09, r: .85, g: .45 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [2.9, 5.1, .78], flap: [.6, 2.8, .8] });
  stabilo(K, ujungBulat([[.05, 4.35, 1.2, Z + .28, .1, 0, 0], [1.75, 4.7, .75, Z + .28, .08, 0, 0]], .42, .5), { atas: A, bawah: P, elev: [.2, 2.0, [5.12, 5.12]] });
  siripTegak(K, 'sirip', [[Z - .05, 5.25, .35], [Z + .15, 4.75, .98], [Z + .35, 4.05, 1.82], [Z + .75, 4.55, 1.35], [Z + 1.15, 4.9, .98], [Z + 1.4, 5.15, .62], [Z + 1.48, 5.32, .3]], { bahan: A, kemudi: { z0: Z + .16, z1: Z + 1.45, u: [5.45, 5.4] } });
  kipas(K, 'baling', 0, -2.72, Z, 1.45, 3, { lebar: .24, spinner: [.21, .52], catSpinner: bunuhDiri ? CAT('#6d4a33', .6) : LOGAM });
  larasMG(K, 'meriam', cermin([2.35, -.78, Z - .2]), .25, .024);
  larasMG(K, 'senapan', cermin([.12, -1.55, Z + .43]), .3, .014);
  K.ulang('gas', pipa([[0, -1.55, 0], [0, -1.2, 0]], .06), cermin([.42, 0, Z - .36]), KNALPOT);
  if (!bunuhDiri) {
    sumurRoda(K, S, 1.0, -.35, .34, .3);
    DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.74, y: -.85, R: .3, W: .16, xa: s * 1.7, ya: -.65, za: Z - .3, sisi: s, pintu: [.36, .42, 1.3], pintuBahan: P }));
    tangkiLuar(K, 'tangki', 0, .05, Z - .86, .22, 1.9, P); pilon(K, 'tangki_leher', 0, 0, Z - .75, Z - .5, .4, P);
    rodaEkor(K, 0, 4.75, Z - .04, .12, .09, { zR: 1.1 });
    K.add('kait', pipa([[0, 4.0, Z - .24], [0, 5.0, Z - .16], [0, 5.1, Z - .22]], .018), GELAP);
    K.ulang('ujung_lipat', kotak(.012, .9, .012), cermin([5.35, .05, Z + .15]), GELAP);
  }
  lampuSayap(K, 5.85, -.15, Z + .13);
  pitot(K, -5.0, -.45, Z + .02, .45);
  antenaKawat(K, [0, 1.45, Z + .78], [0, 5.35, Z + 1.42], .5, bunuhDiri ? GELAP : KULIT);
  return { Z, S, B, A, P };
}
buat('pemburu-lincah-induk-40', { nama: 'Pemburu lincah kapal induk 1940', kelompok: KEL, acuan: 'Mitsubishi A6M2 Zero', tahun: 1940, ukuran: [12, 9.06, 3.4] }, K => { nol(K); });
/* ---------- PEMBURU RAMPING 1941 ---------- Ki-43-II Hayabusa. P 8,92 × L 10,84 × T 3,27. Ciri: badan sangat ramping, kanopi kecil tiga potong, sayap meruncing bertepi depan lurus, spinner kecil berkait, hijau tua di atas logam. */
buat('pemburu-ramping-41', { nama: 'Pemburu ramping 1941', kelompok: KEL, acuan: 'Nakajima Ki-43-II Hayabusa', tahun: 1941, ukuran: [10.84, 8.92, 3.27] }, K => {
  const Z = 1.72, A = CAT('#4c5c3e', .78), P = CAT('#b2b5a6', .6, .2);
  const kamu = [{ bahan: CAT('#5f6f4c', .78), poli: [bercak(1.6, -.1, .7, .5), bercak(-2.4, .3, .8, .45, 1), bercak(3.3, .1, .6, .4, 2), bercak(-3.9, .0, .5, .35, .5), bercak(0, 2.6, .5, .6, 1), bercak(0, -.7, .5, .35)] }];
  const B = new Bentuk([[-1.7, .52, .53, .54, Z], [-1.0, .47, .49, .56, Z, 2.1], [0, .42, .47, .56, Z, 2.2], [1.0, .38, .5, .5, Z, 2.1], [2.1, .29, .42, .38, Z, 1.9, 2.1], [3.6, .18, .3, .25, Z + .04], [5.1, .06, .16, .1, Z + .1]]);
  kokpit(K, B, { y: .5, w: .3, z: Z - .16, depan: .76, belakang: .34, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .2 }, kamu, panel: [-.95, 1.7, 2.7, 3.9], garis: [[30, -1.6, -.2], [-12, 1.0, 4.8]] });
  cowling(K, 'mesin', 0, -2.5, Z, .55, .92, { mulut: .38, ekor: .54, bahan: A, n: 7, baris: 2, sirip: 14 });
  kanopi(K, B, { st: [[-.18, .23, Z + .45], [.12, .3, Z + .84, 2.3], [.55, .31, Z + .92, 2.2], [1.05, .26, Z + .82, 2.1], [1.55, .1, Z + .47]], bingkai: [.12, .95], rel: [[52, -.18, .14]], ruas: [{ sampai: .14 }, { sampai: 1.0, part: 'kanopi' }, { sampai: 1.55 }], geser: ['pz', 0, -.5], warna: A, r: .013 });
  const S = [[.02, -.95, 2.45, Z - .4, .145, .02, 0], ...runcing(.4, 2.4, -.93, 5.42, .95, -.38, { z: Z - .42, dih: .1, t0: .14, t1: .09, r: .65, g: .4 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [2.75, 4.7, .78], flap: [.55, 2.65, .78] });
  stabilo(K, ujungBulat([[.05, 4.1, 1.1, Z + .26, .1, 0, 0], [1.5, 4.4, .68, Z + .26, .08, 0, 0]], .35, .4), { atas: A, bawah: P, elev: [.2, 1.68, [4.8, 4.8]] });
  siripTegak(K, 'sirip', [[Z - .12, 5.0, .35], [Z + .1, 4.6, 1.05], [Z + .35, 4.1, 1.78], [Z + .8, 4.55, 1.3], [Z + 1.15, 4.85, .92], [Z + 1.35, 5.05, .55], [Z + 1.42, 5.2, .25]], { bahan: A, kemudi: { z0: Z - .11, z1: Z + 1.39, u: [5.12, 5.1] } });
  kipas(K, 'baling', 0, -2.68, Z, 1.45, 3, { lebar: .24, spinner: [.19, .5], catSpinner: CAT('#6d4a33', .6), bahan: CAT('#6a5648', .5, .2) });
  K.add('r_baling_kait', silinder(.03, .12, 0, -3.1, Z, 'y', 8), GELAP);
  larasMG(K, 'senapan', cermin([.13, -1.5, Z + .42]), .35, .016);
  K.add('teropong', silinder(.03, .75, 0, -.35, Z + .62, 'y', 10), GELAP);
  sumurRoda(K, S, .9, -.35, .3, .3);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.55, y: -.75, R: .29, W: .16, xa: s * 1.55, ya: -.6, za: Z - .3, sisi: s, pintu: [.34, .42, 1.25], pintuBahan: P }));
  tangkiLuar(K, 'tangki', [-1.95, 1.95], .1, Z - .62, .2, 1.8, P); pilon(K, 'pilon', [-1.95, 1.95], .1, Z - .5, Z - .22, .5, P);
  rodaEkor(K, 0, 4.3, Z - .1, .12, .09, { zR: 1.08 });
  lampuSayap(K, 5.25, -.15, Z + .11);
  pitot(K, -4.7, -.42, Z + .03, .45);
  antenaKawat(K, [0, -.35, Z + .47], [0, 5.2, Z + 1.36], .62);
});

/* ---------- PEMBURU HIDUNG RUNCING TIMUR 1943 ---------- Ki-61 Hien. P 8,94 × L 12,0 × T 3,7. Ciri: satu-satunya pemburu Jepang bermesin sebaris: hidung runcing, sayap panjang sempit, radiator kotak di perut di bawah kokpit, bercak hijau di atas logam. */
buat('pemburu-hidung-runcing-43', { nama: 'Pemburu hidung runcing 1943', kelompok: KEL, acuan: 'Kawasaki Ki-61 Hien', tahun: 1943, ukuran: [12, 8.94, 3.7] }, K => {
  const Z = 1.82, A = CAT('#a9ada6', .5, .35), H = CAT('#4c5c3e', .78), merah = CAT('#93392c', .6);
  const ac = (i, q) => { const v = Math.sin(i * q + 1.7) * 43758.5; return v - Math.floor(v); };
  const poli = []; for (let i = 0; i < 300 && poli.length < 34; i++) { const x = (ac(i, 12.9) * 2 - 1) * 5.4, y = -.7 + ac(i, 78.2) * 1.5; if (!poli.some(p => Math.hypot(p.c[0] - x, p.c[1] - y) < .62)) { const p = bercak(x, y, .2 + ac(i, 3.3) * .14, .14 + ac(i, 9.1) * .12, i, 8); p.c = [x, y]; poli.push(p); } }
  const B = new Bentuk([[-2.35, .3, .3, .31, Z], [-1.7, .35, .37, .45, Z, 2.2], [-.6, .39, .43, .54, Z, 2.3], [.4, .4, .48, .56, Z, 2.2], [1.3, .37, .6, .52, Z, 1.9, 2.2], [2.2, .31, .5, .42, Z, 1.8, 2.1], [3.7, .18, .33, .27, Z + .03], [5.1, .06, .17, .1, Z + .08]]);
  kokpit(K, B, { y: .8, w: .3, z: Z - .14, depan: .76, belakang: .33, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, zona: [{ bahan: CAT('#33383c', .75), potong: prismaZ([[-.24, -2.4], [.24, -2.4], [.26, .1], [-.26, .1]], Z + .2, Z + 2) }], panel: [-1.65, -.55, 1.8, 2.8, 4.0], garis: [[25, -2.25, -.1], [-10, -2.25, -.5]] });
  [[-1.4, 20], [-.9, 48], [-.2, 15], [.3, -5], [1.6, 35], [1.9, 8], [2.3, 60], [2.6, 20], [3.1, 45], [3.4, 5], [3.9, 60], [4.3, 25], [2.0, 88], [3.0, 95]].forEach(([y, d], i) => (d > 80 ? [d] : [d, 180 - d - 6]).forEach(g => { const { phi, yaw } = B.normal(y, g), p = B.titik(y, g); K.ulang('bercak_badan', `sphere(1,segs=8) | scale(.014,${.2 + (i % 3) * .04},${.11 + (i % 2) * .03}) | rot(0,0,${yaw.toFixed(1)}) | rot(0,${(-phi).toFixed(1)},0)`, [p], H); }));
  kanopi(K, B, { st: [[.05, .23, Z + .48], [.38, .29, Z + .86, 2.4], [.9, .3, Z + .93, 2.3], [1.35, .27, Z + .86, 2.2], [1.95, .14, Z + .6, 2]], bingkai: [.38, .8, 1.65], rel: [52], ruas: [{ sampai: .42 }, { sampai: 1.3, part: 'kanopi' }, { sampai: 1.95 }], geser: ['pz', 0, -.6], warna: H });
  const S = [[.02, -.85, 2.25, Z - .43, .155, .02, 0], ...runcing(.4, 2.15, -.82, 6.0, .95, -.35, { z: Z - .45, dih: .1, t0: .15, t1: .09, r: .6, g: .45 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: A, kamu: [{ bahan: H, poli }], ail: [3.3, 5.3, .78], flap: [.55, 3.2, .8] });
  stabilo(K, ujungBulat([[.05, 4.0, 1.12, Z + .26, .1, 0, 0], [1.4, 4.25, .72, Z + .26, .08, 0, 0]], .4, .45), { atas: H, bawah: A, elev: [.2, 1.6, [4.68, 4.68]] });
  siripTegak(K, 'sirip', [[Z - .22, 5.05, .3], [Z, 4.75, .8], [Z + .32, 4.1, 1.65], [Z + .8, 4.5, 1.25], [Z + 1.15, 4.78, .9], [Z + 1.35, 5.0, .52], [Z + 1.42, 5.15, .22]], { bahan: H, kemudi: { z0: Z - .21, z1: Z + 1.39, u: [5.1, 5.06] } });
  kipas(K, 'baling', 0, -2.5, Z, 1.5, 3, { lebar: .26, spinner: [.305, .78], catSpinner: merah, bahan: CAT('#6a5648', .5, .2) });
  knalpot(K, B, -1.95, -1.05, 6, Z + .04, { r: .034 });
  radiator(K, 'radiator', 0, 1.1, Z - .5, .58, 1.4, .36, A);
  larasMG(K, 'senapan', cermin([.13, -1.35, Z + .34]), .3, .018);
  larasMG(K, 'meriam', cermin([1.95, -.6, Z - .24]), .55, .022);
  sumurRoda(K, S, .95, -.25, .33, .3);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.98, y: -.72, R: .31, W: .17, xa: s * 2.0, ya: -.5, za: Z - .3, sisi: s, pintu: [.36, .45, 1.3], pintuBahan: A }));
  rodaEkor(K, 0, 4.25, Z - .12, .13, .09, { zR: 1.12 });
  lampuSayap(K, 5.85, -.1, Z + .13);
  pitot(K, -5.1, -.3, Z + .03, .5);
  antenaKawat(K, [0, 2.1, Z + .5], [0, 5.15, Z + 1.36], .45);
});

/* ---------- PEMBURU MUNGIL 1937 ---------- I-16 tipe 24. P 6,13 × L 9,0 × T 3,25. Ciri: seperti tong pendek, kokpit terbuka dengan kaca angin, sirip besar menyatu dengan punggung, sayap lebar pendek, lubang-lubang pendingin di muka cowling. */
buat('pemburu-mungil-37', { nama: 'Pemburu mungil 1937', kelompok: KEL, acuan: 'Polikarpov I-16 tipe 24', tahun: 1937, ukuran: [9, 6.13, 3.25] }, K => {
  const Z = 1.66, A = CAT('#566443', .78), P = CAT('#8fabba', .75);
  const B = new Bentuk([[-1.45, .6, .6, .6, Z], [-.9, .6, .6, .62, Z], [0, .55, .58, .6, Z], [.8, .47, .62, .52, Z, 1.9, 2], [1.6, .36, .56, .42, Z, 1.7, 2], [2.8, .17, .34, .24, Z + .04, 1.7, 2], [3.6, .04, .12, .08, Z + .08]]);
  kokpit(K, B, { y: .5, w: .31, z: Z - .05, depan: .72, belakang: .32, lantai: .32, bidik: false });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-.85, -.1, 1.3, 2.2], garis: [[25, -1.35, -.1], [-15, -1.35, -.5]] });
  K.add('sandaran', badan([[.79, .15, .18, .1, Z + .6], [1.05, .15, .2, .1, Z + .56], [1.9, .1, .16, .1, Z + .44], [2.7, .03, .06, .05, Z + .34]], { seg: 14 }), A);
  kacaAngin(K, 0, -.12, Z + .55, .42, .3, GELAP);
  // cowling tertutup dengan sembilan jendela pendingin
  K.add('cowling', bubutY([[0, .1], [.2, .12], [.42, .06], [.55, -.06], [.61, -.24], [.615, -.55], [.6, -.62], [0, -.62]], 0, -1.95, Z, 30), A);
  K.ulang('jendela_mesin', `cyl(.075,.06,segs=12,axis=y) | move(0,0,.42)`, Array.from({ length: 9 }, () => [0, -1.985, Z]), HITAM, Array.from({ length: 9 }, (_, i) => [0, i * 40, 0]));
  K.ulang('gas', pipa([[0, -.05, 0], [.05, .1, 0], [.06, .24, 0]], .035), [-10, 20, 50, 130, 160, 190].map(d => { const p = B.titik(-1.2, d); return [p[0], -1.25, p[2]]; }), KNALPOT, [-10, 20, 50, 130, 160, 190].map(d => [0, -d, 0]));
  const S = [[.02, -.95, 2.25, Z - .3, .16, .02, 0], [.75, -.8, 2.0, Z - .3, .155, .02, 0], ...ujungBulat([[1.1, -.78, 1.95, Z - .3, .15, .02, 0], [3.7, -.45, 1.3, Z - .19, .11, .015, 0]], .8, .5)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [1.2, 3.9, .78], rusuk: [1.4, 1.9, 2.4, 2.9, 3.4], rusukBahan: A });
  stabilo(K, ujungBulat([[.05, 2.55, 1.15, Z + .16, .1, 0, 0], [1.0, 2.7, .95, Z + .16, .09, 0, 0]], .6, .5), { atas: A, bawah: P, elev: [.15, 1.35, [3.18, 3.18]] });
  siripTegak(K, 'sirip', [[Z - .1, 3.25, .4], [Z + .15, 2.6, 1.13], [Z + .4, 2.05, 1.72], [Z + .75, 2.3, 1.45], [Z + 1.02, 2.55, 1.08], [Z + 1.18, 2.8, .7], [Z + 1.24, 2.98, .35]], { bahan: A, kemudi: { z0: Z - .09, z1: Z + 1.21, u: [3.3, 3.15] } });
  kipas(K, 'baling', 0, -2.22, Z, 1.4, 2, { lebar: .25, spinner: [.16, .42], catSpinner: A });
  larasMG(K, 'meriam', cermin([1.3, -.8, Z - .27]), .4, .022);
  larasMG(K, 'senapan', cermin([.2, -1.9, Z + .53]), .25, .014);
  sumurRoda(K, S, .55, -.45, .3, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * .98, y: -.75, R: .33, W: .16, xa: s * .78, ya: -.55, za: Z - .32, sisi: s, pintu: [.36, .4, 1.15], pintuBahan: P }));
  K.add('seluncur', `${pipa([[0, 3.0, Z - .15], [0, 3.35, Z - .42]], .025)}`, GELAP);
  rodaEkor(K, 0, 3.3, Z - .16, .1, .07, { zR: Z - .5 });
  lampuSayap(K, 4.35, -.05, Z - .16);
  pitot(K, -3.9, -.35, Z - .16, .5);
});

/* ---------- PEMBURU TIMUR GELEMBUNG 1943 ---------- Yak-9D. P 8,55 × L 9,74 × T 3,0. Ciri: hidung sebaris berdagu pendingin oli, kanopi gelembung tiga potong di punggung rendah, radiator di perut, ujung sayap tumpul membulat, dua abu-abu. */
buat('pemburu-timur-sebaris-43', { nama: 'Pemburu sebaris Timur 1943', kelompok: KEL, acuan: 'Yakovlev Yak-9D', tahun: 1943, ukuran: [9.74, 8.55, 3.4] }, K => {
  const Z = 1.78, A = CAT('#737d84', .75), A2 = CAT('#535d63', .75), P = CAT('#93afc0', .72), merah = CAT('#a5382a', .55);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-1.3, .9, .2, .2, .4), pitaKamu(.55, .95, -.3, .25, 1.6), pitaKamu(2.6, .9, .25, .2, 2.2), pitaKamu(4.5, .6, -.2, .15, .8)] }];
  const B = new Bentuk([[-2.4, .29, .29, .31, Z], [-1.8, .36, .36, .47, Z, 2.2], [-.7, .41, .42, .54, Z, 2.3], [.4, .42, .46, .56, Z, 2.2], [1.4, .39, .46, .5, Z, 2.1], [2.4, .31, .42, .4, Z, 2.1], [3.8, .18, .3, .25, Z + .04], [5.0, .06, .16, .1, Z + .09]]);
  kokpit(K, B, { y: .75, w: .31, z: Z - .18, depan: .78, belakang: .36, bahan: DALAM.abu, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, kamu, panel: [-1.75, -.65, 1.9, 2.9, 3.9], garis: [[35, -2.3, -.1], [-12, -2.3, -.5]] });
  kanopi(K, B, { st: [[-.05, .23, Z + .45], [.3, .3, Z + .83, 2.3], [.8, .32, Z + .93, 2.2], [1.35, .28, Z + .85, 2.1], [1.95, .11, Z + .48]], bingkai: [.3, 1.3], rel: [[52, -.05, .32]], ruas: [{ sampai: .32 }, { sampai: 1.3, part: 'kanopi' }, { sampai: 1.95 }], geser: ['pz', 0, -.62], warna: A2 });
  const S = [[.02, -1.0, 2.5, Z - .42, .15, .02, 0], ...runcing(.45, 2.35, -.95, 4.87, 1.15, -.35, { z: Z - .44, dih: .09, t0: .145, t1: .1, r: .5, g: .5 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [2.8, 4.45, .78], flap: [.6, 2.7, .82] });
  stabilo(K, ujungBulat([[.05, 4.0, 1.1, Z + .26, .1, 0, 0], [1.25, 4.25, .75, Z + .26, .08, 0, 0]], .35, .5), { atas: A, bawah: P, kamu, elev: [.2, 1.45, [4.65, 4.65]] });
  siripTegak(K, 'sirip', [[Z - .2, 4.95, .35], [Z, 4.65, .85], [Z + .3, 4.0, 1.62], [Z + .75, 4.4, 1.22], [Z + 1.05, 4.65, .92], [Z + 1.22, 4.82, .6], [Z + 1.28, 4.95, .3]], { bahan: A, kamu, kemudi: { z0: Z - .19, z1: Z + 1.25, u: [5.0, 4.96] } });
  kipas(K, 'baling', 0, -2.55, Z, 1.5, 3, { lebar: .26, spinner: [.295, .7], catSpinner: merah });
  knalpot(K, B, -2.0, -1.05, 6, Z + .16, { r: .034 });
  radiator(K, 'dagu', 0, -1.65, Z - .36, .46, .8, .2, P, { kisi: 3 });
  radiator(K, 'radiator', 0, 1.15, Z - .48, .6, 1.5, .28, P);
  larasMG(K, 'senapan', [[-.12, -1.4, Z + .34]], .3, .018);
  sumurRoda(K, S, .75, -.35, .34, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.36, y: -.78, R: .32, W: .17, xa: s * 1.5, ya: -.6, za: Z - .35, sisi: s, pintu: [.36, .46, 1.3], pintuBahan: P }));
  rodaEkor(K, 0, 4.1, Z - .12, .14, .1, { zR: 1.1 });
  lampuSayap(K, 4.72, -.05, Z - .02);
  pitot(K, -4.2, -.3, Z - .1, .45);
  antenaKawat(K, [0, 2.05, Z + .42], [0, 4.95, Z + 1.24], .42);
});

/* ---------- PEMBURU KAYU BERMESIN BUNDAR 1944 ---------- La-7. P 8,6 × L 9,8. Ciri: cowling panjang mulus menyatu dengan spinner besar, bilah sayap depan (slat), radiator kecil di belakang sayap, kanopi tetes air berbingkai. */
buat('pemburu-timur-bundar-44', { nama: 'Pemburu mesin bundar Timur 1944', kelompok: KEL, acuan: 'Lavochkin La-7', tahun: 1944, ukuran: [9.8, 8.6, 3.5] }, K => {
  const Z = 1.82, A = CAT('#7a848b', .75), A2 = CAT('#4e585f', .75), P = CAT('#93afc0', .72), merah = CAT('#a5382a', .55);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-.9, .95, -.22, .22, .2), pitaKamu(1.0, .95, .3, .25, 1.1), pitaKamu(3.1, .9, -.25, .2, 2.6), pitaKamu(4.7, .5, .2, .12, .3)] }];
  const B = new Bentuk([[-1.35, .58, .58, .6, Z], [-.7, .53, .55, .6, Z, 2.1], [.3, .45, .52, .58, Z, 2.2], [1.3, .39, .52, .5, Z, 2.1], [2.3, .3, .44, .4, Z, 2], [3.7, .18, .3, .25, Z + .04], [4.95, .06, .16, .1, Z + .09]]);
  kokpit(K, B, { y: .85, w: .31, z: Z - .14, depan: .8, belakang: .36, bahan: DALAM.abu, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .25 }, kamu, panel: [-.65, .0, 2.0, 2.9, 3.8], garis: [[25, -1.2, .0], [-12, 1.4, 4.6]] });
  cowling(K, 'mesin', 0, -2.45, Z, .61, 1.12, { mulut: .43, ekor: .6, bahan: A, bibir: A2, n: 7, baris: 2, sirip: 10 });
  kanopi(K, B, { st: [[.02, .23, Z + .5], [.38, .3, Z + .88, 2.4], [.9, .32, Z + .97, 2.2], [1.4, .28, Z + .88, 2.1], [2.0, .11, Z + .5]], bingkai: [.38, 1.38], rel: [[52, .02, .4]], ruas: [{ sampai: .4 }, { sampai: 1.38, part: 'kanopi' }, { sampai: 2.0 }], geser: ['pz', 0, -.6], warna: A2 });
  const S = [[.02, -.95, 2.4, Z - .44, .155, .02, 0], ...runcing(.45, 2.28, -.92, 4.9, 1.2, -.4, { z: Z - .46, dih: .1, t0: .15, t1: .1, r: .4, g: .5 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [2.8, 4.5, .78], flap: [.6, 2.7, .8] });
  DUA.forEach(([s]) => K.add('slat', pipa([[s * 2.7, -.6, Z - .12], [s * 4.35, -.42, Z + .035]], .013), GELAP));
  stabilo(K, ujungBulat([[.05, 3.95, 1.08, Z + .3, .1, 0, 0], [1.3, 4.2, .72, Z + .3, .08, 0, 0]], .35, .5), { atas: A, bawah: P, kamu, elev: [.2, 1.5, [4.6, 4.6]] });
  siripTegak(K, 'sirip', [[Z - .2, 4.9, .35], [Z, 4.6, .85], [Z + .32, 3.9, 1.72], [Z + .8, 4.35, 1.25], [Z + 1.1, 4.6, .92], [Z + 1.28, 4.8, .55], [Z + 1.34, 4.95, .25]], { bahan: A, kemudi: { z0: Z - .19, z1: Z + 1.31, u: [4.98, 4.94] } });
  kipas(K, 'baling', 0, -2.66, Z, 1.55, 3, { lebar: .28, spinner: [.33, .78], catSpinner: merah });
  larasMG(K, 'meriam', cermin([.17, -1.55, Z + .5]), .35, .022);
  K.ulang('gas_sisi', kotak(.05, .4, .26, 0, 0, 0, .012), cermin([.55, -1.15, Z - .02]), KNALPOT);
  radiator(K, 'radiator', 0, 1.55, Z - .42, .5, 1.1, .24, P, { kisi: 3 });
  sumurRoda(K, S, .75, -.4, .34, .1);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.42, y: -.78, R: .33, W: .18, xa: s * 1.55, ya: -.6, za: Z - .36, sisi: s, pintu: [.38, .46, 1.35], pintuBahan: P }));
  rodaEkor(K, 0, 4.05, Z - .12, .15, .1, { zR: 1.1 });
  lampuSayap(K, 4.78, -.1, Z);
  pitot(K, -4.2, -.38, Z - .1, .45);
  antenaKawat(K, [0, 2.1, Z + .46], [0, 4.95, Z + 1.28], .42);
});
/* ---------- PEMBURU-PENGEBOM KAYU 1943 ---------- Mosquito FB Mk VI. P 12,47 × L 16,52 × T 4,65. Ciri: badan ramping mulus dari kayu, dua mesin sebaris yang naselnya melewati tepi belakang sayap, kokpit dua orang bersebelahan,
   empat meriam di dagu + empat senapan di hidung, sirip tegak tinggi membulat, radiator di tepi depan sayap. */
buat('pemburu-pengebom-kayu-43', { nama: 'Pemburu-pengebom kayu 1943', kelompok: KEL, acuan: 'de Havilland Mosquito FB Mk VI', tahun: 1943, ukuran: [16.52, 12.47, 4.65] }, K => {
  const Z = 2.25, xm = 2.45, A = CAT('#7a8487', .72), H = CAT('#4b5744', .75), P = CAT('#98a2a4', .72);
  const kamu = [{ bahan: H, poli: [pitaKamu(-2.8, 1.5, .1, .3, 0, 9, 5), pitaKamu(.6, 1.5, -.14, .35, 1, 9, 5), pitaKamu(4.0, 1.5, .12, .3, 2, 9, 5), pitaKamu(7.2, .9, -.1, .2, .5, 9, 5)] }];
  const B = new Bentuk([[-4.35, .1, .1, .1, Z + .1], [-4.1, .34, .33, .34, Z + .1], [-3.4, .54, .55, .6, Z + .12], [-2.4, .66, .68, .78, Z + .14, 2.1], [-.8, .68, .74, .8, Z + .16, 2.1], [1, .62, .68, .72, Z + .2], [3, .46, .54, .52, Z + .26], [5.4, .25, .33, .3, Z + .34], [7.2, .1, .18, .13, Z + .42], [7.8, .03, .06, .04, Z + .44]]);
  kokpit(K, B, { y: -1.95, w: .5, z: Z - .02, depan: .85, belakang: .4, lantai: .34, dx: -.24, tongkat: 'setir', bidik: true });
  kokpit(K, B, { y: -1.8, w: .5, z: Z - .02, depan: .7, belakang: .3, lantai: .34, dx: .25, lubang: false, panel: false, tongkat: null, peran: 'navigator' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, kamu, panel: [-3.35, -.6, 1.6, 3.6, 5.6], garis: [[-18, -3.6, 5]] });
  kanopi(K, B, { st: [[-3.0, .34, Z + .72, 2.6], [-2.5, .5, Z + 1.14, 3], [-1.9, .53, Z + 1.22, 2.8], [-1.3, .48, Z + 1.14, 2.5], [-.7, .3, Z + .92]], bingkai: [-2.5, -1.9, -1.35], rel: [90, 50], warna: H });
  larasMG(K, 'senapan', [[-.18, -4.05, Z + .2], [-.06, -4.1, Z + .2], [.06, -4.1, Z + .2], [.18, -4.05, Z + .2]], .5, .016);
  larasMG(K, 'meriam', [[-.24, -3.55, Z - .4], [-.08, -3.6, Z - .43], [.08, -3.6, Z - .43], [.24, -3.55, Z - .4]], .35, .026);
  K.ulang('pintu_bom', kotak(.01, 2.2, .012), [[-.3, .2, B.bawah(.2) + .06], [0, .2, B.bawah(.2) - .004], [.3, .2, B.bawah(.2) + .06]], GELAP);
  const S = [[.02, -1.45, 3.9, Z + .05, .16, .02, 0], [2.95, -1.4, 3.7, Z + .1, .155, .02, 0], [3.0, -1.08, 3.38, Z + .1, .15, .02, 0], ...ujungBulat([[3.4, -1.0, 3.15, Z + .13, .15, .02, 0], [7.5, -.05, 1.35, Z + .36, .1, .02, 0]], .76, .35)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [4.6, 7.3, .78], flap: [3.05, 4.5, .8] });
  K.ulang('radiator_mulut', kotak(.95, .06, .2, 0, 0, 0, .02), cermin([1.35, -1.44, Z + .06]), HITAM);
  K.ulang('radiator_kisi', kotak(.95, .02, .016), [-.05, 0, .05].flatMap(d => cermin([1.35, -1.475, Z + .06 + d])), P);
  const N = nasel(K, 'nasel', [-xm, xm], [[-3.05, .32, .32, .34, Z], [-2.4, .4, .4, .52, Z, 2.2], [-1.2, .44, .42, .62, Z, 2.3], [.2, .44, .36, .62, Z - .02, 2.2], [1.6, .3, .3, .42, Z, 2], [2.75, .03, .05, .05, Z + .06]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-2.3, -1.3] });
  DUA.forEach(([s, n]) => {
    const T = deret(-2.3, -1.45, 5).map(y => [y, N.titik(y, N.sudutDi(y, Z + .14))[0]]);
    K.ulang('gas_' + n, pipa([[0, -.06, 0], [.0, .16, 0]], .042), T.flatMap(([y, x]) => [[s * xm + x + .01, y, Z + .14], [s * xm - x - .01, y, Z + .14]]), KNALPOT);
    kipas(K, 'baling' + (s < 0 ? 1 : 2), s * xm, -3.27, Z, 1.8, 3, { lebar: .32, spinner: [.325, .8], catSpinner: P });
    kakiUtama(K, 'f' + n, { x: s * xm, y: -.75, R: .46, W: .3, ya: -.6, za: Z - .35, sisi: s, garpu: true, r: .06 });
    K.ulang('pintu_' + n, kotak(.02, 1.3, .42, 0, -.45, Z - .74, .01), [[s * xm - .38, 0, 0], [s * xm + .38, 0, 0]], P);
  });
  stabilo(K, ujungBulat([[.05, 5.9, 1.7, Z + .48, .1, 0, 0], [2.6, 6.35, .95, Z + .48, .08, 0, 0]], .55, .4), { atas: A, bawah: P, kamu, elev: [.2, 2.9, [7.0, 6.9]] });
  siripTegak(K, 'sirip', [[Z + .2, 7.3, .45], [Z + .45, 6.7, 1.2], [Z + .75, 5.7, 2.35], [Z + 1.2, 6.25, 1.75], [Z + 1.7, 6.75, 1.12], [Z + 2.0, 7.1, .62], [Z + 2.1, 7.3, .28]], { bahan: A, kamu, kemudi: { z0: Z + .21, z1: Z + 2.06, u: [7.35, 7.3] } });
  rodaEkor(K, 0, 6.3, Z + .12, .19, .13, { zR: 1.78 });
  lampuSayap(K, 8.0, .2, Z + .4);
  antenaKawat(K, [0, .4, Z + .85], [0, 7.25, Z + 2.0], .5);
});

/* ---------- PEMBURU BERAT TORPEDO 1943 ---------- Beaufighter TF Mk X. P 12,7 × L 17,63 × T 4,83. Ciri: dua mesin bundar besar menonjol melewati hidung pendek tumpul, stabilo menukik ke atas (dihedral), kubah pengamat di punggung, torpedo di perut. */
buat('pemburu-berat-torpedo-43', { nama: 'Pemburu berat pembawa torpedo 1943', kelompok: KEL, acuan: 'Bristol Beaufighter TF Mk X', tahun: 1943, ukuran: [17.63, 12.7, 4.83] }, K => {
  const Z = 2.32, xm = 2.62, A = CAT('#59666a', .75), P = CAT('#b4bdb4', .75);
  const B = new Bentuk([[-2.95, .08, .08, .08, Z - .05], [-2.8, .36, .34, .36, Z - .05], [-2.3, .58, .56, .62, Z - .03, 2.1], [-1.4, .68, .72, .78, Z, 2.1], [0, .7, .78, .8, Z, 2.1], [2, .62, .72, .7, Z + .03], [4, .45, .56, .48, Z + .1], [6.4, .22, .33, .25, Z + .2], [8.0, .05, .14, .08, Z + .3]]);
  kokpit(K, B, { y: -1.25, w: .42, z: Z + .02, depan: .85, belakang: .4, lantai: .34, tongkat: 'setir', bidik: true });
  kubahPengamat(K, B, 2.55, Z);
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: -.1 }, panel: [-2.25, -.5, .9, 3.6, 5.0, 6.6], garis: [[40, -.6, 5.5]] });
  kanopi(K, B, { st: [[-2.2, .3, Z + .6, 2.6], [-1.8, .44, Z + 1.1, 2.8], [-1.2, .48, Z + 1.22, 2.5], [-.6, .42, Z + 1.1, 2.3], [-.05, .2, Z + .86]], bingkai: [-1.8, -1.3, -.75], rel: [90, 50], warna: A });
  K.add('hidung_radar', bola(.3, .3, .3, 0, -2.72, Z - .05, 16), CAT('#3a3f40', .6));
  larasMG(K, 'meriam', [[-.4, -2.45, Z - .5], [-.22, -2.5, Z - .56], [.22, -2.5, Z - .56], [.4, -2.45, Z - .5]], .35, .026);
  const S = [[.02, -1.6, 3.75, Z - .05, .165, .02, 0], [3.1, -1.5, 3.55, Z + .02, .155, .02, 0], ...ujungBulat([[3.5, -1.42, 3.4, Z + .05, .15, .02, 0], [8.0, -.35, 1.7, Z + .5, .1, .02, 0]], .81, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [5.0, 7.8, .78], flap: [.95, 4.9, .8] });
  nasel(K, 'nasel', [-xm, xm], [[-2.4, .64, .64, .66, Z - .02], [-1.4, .62, .56, .72, Z - .02, 2.1], [0, .54, .46, .7, Z - .04, 2.2], [1.4, .38, .3, .5, Z - .02], [2.6, .04, .05, .08, Z + .02]], { bahan: A, bawah: { bahan: P, k: 0 }, panel: [-1.5] });
  cowling(K, 'mesin', [-xm, xm], -3.6, Z - .02, .69, 1.15, { mulut: .5, ekor: .68, bahan: A, bibir: KNALPOT, n: 7, baris: 2, sirip: 14 });
  DUA.forEach(([s, n]) => {
    kipas(K, 'baling' + (s < 0 ? 1 : 2), s * xm, -3.82, Z - .02, 1.92, 3, { lebar: .33, spinner: [.22, .52] });
    K.add('gas_' + n, pipa([[s * (xm + .62), -2.3, Z - .15], [s * (xm + .68), -1.9, Z - .15], [s * (xm + .64), -.6, Z - .2]], .075), KNALPOT);
    kakiUtama(K, 'f' + n, { x: s * xm, y: -.95, R: .5, W: .3, ya: -.75, za: Z - .35, sisi: s, garpu: true, r: .065 });
    K.ulang('pintu_' + n, kotak(.02, 1.4, .45, 0, -.4, Z - .85, .01), [[s * xm - .42, 0, 0], [s * xm + .42, 0, 0]], P);
  });
  stabilo(K, ujungBulat([[.05, 6.0, 1.75, Z + .32, .1, 0, 0], [2.75, 6.4, 1.1, Z + .32 + .58, .08, 0, 0]], .5, .45), { atas: A, bawah: P, elev: [.25, 3.0, [7.2, 7.1]] });
  siripTegak(K, 'sirip', [[Z + .1, 7.7, .55], [Z + .35, 7.1, 1.4], [Z + .6, 5.4, 3.2], [Z + .8, 6.55, 2.0], [Z + 1.4, 7.0, 1.42], [Z + 1.85, 7.35, .85], [Z + 1.98, 7.55, .45]], { bahan: A, kemudi: { z0: Z + .11, z1: Z + 1.95, u: [7.95, 7.85] } });
  // torpedo di perut
  const zt = B.bawah(.3) - .3;
  K.add('torpedo', badan([[-1.7, .05, .05, .05, zt], [-1.55, .17, .17, .17, zt], [-1.2, .225, .225, .225, zt], [2.2, .225, .225, .225, zt], [3.0, .06, .06, .06, zt]], { seg: 20 }), CAT('#7d8484', .4, .4));
  K.add('torpedo_kepala', badan([[-1.705, .055, .055, .055, zt], [-1.55, .174, .174, .174, zt], [-1.2, .229, .229, .229, zt], [-.75, .229, .229, .229, zt]], { seg: 20 }), CAT('#8b3b2e', .6));
  K.ulang('torpedo_sirip', kotak(.012, .4, .2, 0, 2.75, .16), [0, 1, 2, 3].map(() => [0, 0, zt]), GELAP, [0, 90, 180, 270].map(a => [0, a, 0]));
  K.add('torpedo_kayu', `${kotak(.62, .5, .02, 0, 3.05, zt + .1)} | add(${kotak(.02, .45, .5, -.3, 3.05, zt)}) | add(${kotak(.02, .45, .5, .3, 3.05, zt)})`, CAT('#8a6b45', .85));
  K.ulang('torpedo_sabuk', `${silinder(.235, .06, 0, 0, zt, 'y', 20)} | add(${kotak(.08, .06, .22, 0, 0, zt + .3)})`, [[0, -.4, 0], [0, 1.2, 0]], GELAP);
  rodaEkor(K, 0, 6.6, Z + .0, .2, .14, { zR: 1.75 });
  lampuSayap(K, 8.6, .0, Z + .56);
  pitot(K, -7.4, -.35, Z + .3, .5);
  antenaKawat(K, [0, .9, Z + .78], [0, 7.5, Z + 1.9], .5);
});

/* ---------- PEMBURU BERAT DUA EKOR 1940 ---------- Bf 110C. P 12,07 × L 16,25. Ciri: kanopi rumah kaca sangat panjang untuk tiga awak, dua sirip tegak persegi di ujung stabilo, dua mesin sebaris ramping, senjata di hidung, penembak menghadap belakang. */
buat('pemburu-berat-dua-ekor-40', { nama: 'Pemburu berat dua ekor 1940', kelompok: KEL, acuan: 'Messerschmitt Bf 110C', tahun: 1940, ukuran: [16.25, 12.07, 4.1] }, K => {
  const Z = 2.0, xm = 2.2, A = CAT('#4c5a45', .75), A2 = CAT('#3b4638', .75), P = CAT('#9fb2bb', .72);
  const kamu = [{ bahan: A2, poli: [[[-9, -1.6], [-4.6, -1.6], [-3.4, .4], [-9, .4]], [[1.0, -4.2], [3.5, -4.2], [3.2, .9], [.9, .5]], [[-.9, -.6], [.9, .8], [.9, 3.2], [-.9, 2.2]], [[-3, 5.6], [-.3, 5.4], [-.5, 6.4], [-3, 6.6]]] }];
  const B = new Bentuk([[-4.0, .08, .08, .08, Z - .02], [-3.8, .28, .27, .28, Z - .02], [-3.0, .43, .44, .48, Z], [-1.8, .48, .54, .62, Z + .02, 2.2], [0, .5, .56, .66, Z + .04, 2.2], [2.0, .45, .54, .58, Z + .06, 2.2], [4.0, .3, .4, .38, Z + .12], [6.4, .15, .24, .2, Z + .2], [7.6, .04, .08, .08, Z + .24]]);
  kokpit(K, B, { y: -1.15, w: .36, z: Z + .0, depan: .82, belakang: .36, lantai: .34, bahan: DALAM.abu, bidik: true });
  kokpit(K, B, { y: 1.59, w: .34, z: Z + .02, depan: .45, belakang: .6, lantai: .34, bahan: DALAM.abu, panel: false, tongkat: null, hadap: 180, peran: 'penembak belakang' });
  K.lubang.push(badan([[-.9, .33, .7, .1, Z + .55, 3], [1.4, .32, .7, .1, Z + .55, 3]], { n: 1, seg: 16 }));
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .1 }, kamu, panel: [-2.95, -2.1, 2.9, 4.2, 5.6], garis: [[-15, -3.4, 6.5]] });
  kanopi(K, B, { st: [[-2.0, .28, Z + .55, 2.6], [-1.6, .38, Z + 1.05, 2.8], [-.9, .4, Z + 1.18, 2.8], [.5, .39, Z + 1.18, 2.7], [1.7, .36, Z + 1.1, 2.6], [2.5, .28, Z + .72, 2.4]], bingkai: [-1.6, -1.15, -.65, -.1, .45, 1.0, 1.55, 2.1], rel: [55, [90, -1.6, 2.4], [25, -1.6, 2.2]], ruas: [{ sampai: -1.55 }, { sampai: -.65, part: 'kanopi' }, { sampai: 1.55 }, { sampai: 2.5, part: 'kanopib' }], warna: A2 });
  K.poros.kanopi = [.38, Z + .55, 1.1]; K.gerak.kanopi = ['z', 0, -1.3]; K.poros.kanopib = [0, Z + 1.1, -1.6]; K.gerak.kanopib = ['x', 0, .7];
  senapanBola(K, 'mgbelakang', 0, 2.24, Z + .86, { arah: 180, dongak: 12, L: .8, dalam: .22 });
  larasMG(K, 'senapan', cermin([.1, -3.7, Z + .18], [.24, -3.5, Z + .14]), .45, .015);
  larasMG(K, 'meriam', cermin([.16, -3.4, Z - .36]), .35, .024);
  const S = [[.02, -1.45, 3.2, Z - .3, .16, .02, 0], [2.2, -1.25, 2.85, Z - .2, .155, .02, 0], [7.9, -.35, 1.3, Z + .3, .1, .02, 0], [8.08, -.22, 1.02, Z + .31, .08, .01, 0], [8.125, -.1, .8, Z + .315, .05, 0, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [4.9, 7.7, .8], flap: [.7, 4.8, .82] });
  const N = nasel(K, 'nasel', [-xm, xm], [[-2.75, .3, .3, .33, Z - .06], [-2.2, .37, .36, .48, Z - .06, 2.2], [-1.1, .4, .38, .54, Z - .08, 2.2], [.3, .36, .3, .5, Z - .1], [1.5, .22, .2, .32, Z - .12], [2.3, .03, .03, .06, Z - .14]], { bahan: A, bawah: { bahan: P, k: .2 }, panel: [-2.1, -1.0] });
  DUA.forEach(([s, n]) => {
    K.ulang('gas_' + n, pipa([[0, -.06, 0], [0, .15, 0]], .036), deret(-2.1, -1.2, 6).flatMap(y => { const x = N.titik(y, N.sudutDi(y, Z))[0]; return [[s * xm + x + .01, y, Z], [s * xm - x - .01, y, Z]]; }), KNALPOT);
    kipas(K, 'baling' + (s < 0 ? 1 : 2), s * xm, -2.92, Z - .06, 1.68, 3, { lebar: .29, spinner: [.305, .72], catSpinner: A2 });
    kakiUtama(K, 'f' + n, { x: s * xm, y: -.85, R: .42, W: .25, ya: -.6, za: Z - .4, sisi: s, r: .06 });
    K.ulang('pintu_' + n, kotak(.02, 1.0, .36, 0, -.3, Z - .75, .01), [[s * xm - .3, 0, 0], [s * xm + .3, 0, 0]], P);
    siripTegak(K, 'sirip_' + n, [[Z + .02, 6.75, 1.0, s * 2.0], [Z + .15, 6.6, 1.35, s * 2.0], [Z + .5, 6.5, 1.52, s * 2.0], [Z + 1.1, 6.6, 1.35, s * 2.0], [Z + 1.4, 6.78, 1.05, s * 2.0], [Z + 1.5, 6.95, .75, s * 2.0]], { bahan: A2, kemudi: { id: 'kemudi' + n, z0: Z + .03, z1: Z + 1.47, u: [7.32, 7.32] } });
  });
  bidangTengah(K, 'stabilo', 2.1, 6.45, 1.3, Z + .42, A, P);
  radiator(K, 'radiator', cermin([3.3, 0, 0]).map(q => q[0]), .55, Z - .2, .9, 1.0, .2, P, { kisi: 3 });
  rodaEkor(K, 0, 6.6, Z + .06, .17, .11, { zR: 1.42 });
  lampuSayap(K, 7.98, -.05, Z + .33);
  pitot(K, -7.0, -.45, Z + .2, .5);
  antenaKawat(K, [0, .55, Z + 1.18], [2.0, 6.95, Z + 1.45], .35);
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-2.mjs', ASET);
