// Kit alutsista: pesawat serang, torpedo, dan tukik baling-baling (PD II – Perang Dingin). Alat keluarga & kontrak part: kit-alut-baling.mjs.
// Pakai: node tools/forma/kit-alut-baling-3.mjs [kunci…]
import { Bentuk, kulitBadan, sayapUtama, bidang, stabilo, siripTegak, ujungBulat, elips, pitaKamu, bercak, kokpit, kanopi, cowling, nasel, sumurRoda, runcing, kipas, knalpot, radiator, kakiUtama, rodaEkor, rodaPesawat, rodaBersepatu,
  larasMG, cermin, senapanCincin, senapanBola, hidungKaca, kubahBadan, kubahSenapan, kacaAngin, torpedoUdara, antenaKawat, pitot, lampuSayap, pilon, tangkiLuar, bomMulus, tempel, gelang, garisBadan, jendela, silinderRadial, tiangLicin, kawat,
  Pesawat, daftar, DALAM, LOGAM, GELAP, KNALPOT, badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, prismaZ, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KROM, BESI, LAMPU, M, hex, rudal, tulis, rangkaGanda, bibirKokpit, diSayap, senapanTetap } from './kit-alut-baling.mjs';
import { nol } from './kit-alut-baling-2.mjs';
const ASET = {};
export const DATA = {};
const buat = daftar(ASET, DATA), KEL = 'Pesawat serang dan torpedo';
const BIRU = CAT('#3f5268', .72), BIRU2 = CAT('#2c3b4d', .7), ABU_LAUT = CAT('#b9bdb9', .72);

/* ---------- PENUKIK SAYAP PATAH 1940 ---------- Ju 87B-2. P 11,1 × L 13,8 × T 4,0. Ciri: sayap camar terbalik bersudut, kaki roda tetap bersepatu besar, sirene berkipas di kaki, dagu radiator besar, kanopi rumah kaca dua orang, sirip kotak, bom besar di perut. */
buat('penukik-sayap-patah-40', { nama: 'Pengebom tukik bersirene 1940', kelompok: KEL, acuan: 'Junkers Ju 87B-2 Stuka', tahun: 1940, ukuran: [13.8, 11.1, 4.2] }, K => {
  const Z = 2.2, A = CAT('#4c5a45', .75), A2 = CAT('#3b4638', .75), P = CAT('#9fb2bb', .72), kuning = CAT('#c8a23a', .65);
  const kamu = [{ bahan: A2, poli: [[[-7.5, -2], [-4.6, -2], [-3.2, 1.6], [-7.5, 1.6]], [[.8, -1.5], [2.6, -1.5], [4.2, 1.8], [1.2, 1.8]], [[-1, -2.6], [1, -1.6], [1, -.4], [-1, -1.2]], [[-1, 1.6], [1, 2.4], [1, 4], [-1, 3.2]], [[-3, 5.4], [-.6, 5.4], [-.2, 7.4], [-3, 7.4]]] }];
  const B = new Bentuk([[-2.7, .33, .33, .62, Z, 2, 2.6], [-2.2, .43, .4, .8, Z, 2.2, 2.8], [-1.2, .47, .45, .78, Z, 2.3, 2.6], [-.1, .49, .52, .7, Z, 2.3], [1.2, .47, .6, .62, Z, 2.2], [2.4, .4, .52, .52, Z, 2], [4.2, .26, .38, .34, Z + .05], [6.2, .1, .22, .16, Z + .1], [6.9, .04, .14, .08, Z + .12]]);
  kokpit(K, B, { y: .2, w: .35, z: Z - .02, depan: .82, belakang: .38, lantai: .34, bahan: DALAM.abu, bidik: true });
  kokpit(K, B, { y: 1.39, w: .33, z: Z - .07, depan: .5, belakang: .5, lantai: .3, bahan: DALAM.abu, panel: false, tongkat: null, hadap: 180, peran: 'penembak belakang' });
  K.lubang.push(badan([[-2.78, .25, .05, .3, Z - .42, 3, 2.6], [-2.35, .27, .05, .34, Z - .42, 3, 2.6]], { n: 1, seg: 18 }));
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .5 }, kamu, zona: [{ bahan: kuning, potong: kotak(3, .42, 3, 0, 3.1, Z) }], panel: [-2.1, -1.0, 2.2, 3.4, 4.7, 5.8], garis: [[30, -2.6, -.3], [-10, 2.2, 6.2]] });
  K.add('sarang', kotak(.5, .03, .36, 0, -2.36, Z - .58, .02), HITAM);
  K.ulang('sirip_dagu', kotak(.5, .03, .04, 0, 0, 0), deret(Z - .74, Z - .44, 4).map(z => [0, -2.66, z]), A);
  kanopi(K, B, { st: [[-.72, .26, Z + .54, 2.6], [-.35, .37, Z + 1.05, 2.8], [.4, .39, Z + 1.18, 2.7], [1.3, .37, Z + 1.12, 2.6], [2.15, .28, Z + .72, 2.3]], bingkai: [-.35, .05, .45, .85, 1.25, 1.65], rel: [52, 90, [24, -.35, 1.9]], ruas: [{ sampai: -.32 }, { sampai: .6, part: 'kanopi' }, { sampai: 1.25 }, { sampai: 2.15 }], geser: ['pz', 0, -.7], warna: A2 });
  senapanBola(K, 'mgbelakang', 0, 1.92, Z + .92, { arah: 180, dongak: 14, L: .85, dalam: .22 });
  const S = [[.02, -1.15, 2.9, Z - .45, .17, .02, 0], [.45, -1.12, 2.85, Z - .5, .17, .02, 0], [2.05, -1.0, 2.55, Z - .98, .16, .02, 0], [6.1, -.45, 1.55, Z - .36, .12, .02, 0], [6.72, -.32, 1.3, Z - .27, .1, .015, 0], [6.9, -.15, .85, Z - .245, .07, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu });
  // sayap ganda Junkers: bilah terpisah di belakang-bawah tepi sayap = flap dalam + aileron luar
  const F = (x0, x1) => [x0, x1].map(x => { let i = Math.max(1, S.findIndex(q => q[0] >= x)); const a = S[i - 1], b = S[i], t = (x - a[0]) / (b[0] - a[0]), g = j => a[j] + (b[j] - a[j]) * t; return [x, g(1) + g(2) - .1, .5 - x * .035, g(3) - .1, .14, .02, 8]; });
  DUA.forEach(([s, n]) => {
    bidang(K, 'flap_' + n, s, F(.7, 2.0), { atas: A, bawah: P }); bidang(K, 'flapb_' + n, s, F(2.12, 4.2), { atas: A, bawah: P });
    bidang(K, `r_ail${n}_bilah`, s, F(4.28, 6.4), { atas: A2, bawah: P });
    K.poros['ail' + n] = [s * 5.3, Z - .58, -(.95)]; K.gerak['ail' + n] = ['x', -.3 * s, .3 * s];
    K.ulang('engsel_' + n, kotak(.02, .34, .1), [1.0, 1.8, 2.5, 3.8, 4.6, 5.9].map(x => { const [q] = F(x, x + .01); return [s * x, q[1] - .06, q[3] + .03]; }), GELAP);
    rodaBersepatu(K, 'f' + n, s * 2.08, -.9, .4, .26, Z - .95, { bahan: A, ya: -.72, lebar: .46, tiang: [.75, .26] });
    // sirene: kipas kecil di muka kaki
    K.add('sirene_' + n, bubutY([[0, -.12], [.075, -.12], [.085, 0], [.05, .1], [0, .13]], s * 2.08, -1.17, .98, 12), GELAP);
    K.ulang(`r_sirene${n}_bilah`, kotak(.05, .015, .24, 0, 0, .15, 0, [0, 0, 30]), [0, 1].map(() => [s * 2.08, -1.27, .98]), CAT('#8a6b45', .8), [0, 180].map(a => [0, a, 0]));
    K.poros['sirene' + n] = [s * 2.08, .98, 1.27]; K.gerak['sirene' + n] = ['z', 0, 99];
    K.add('rem_' + n, `${pipa([[s * 2.9, -.98, Z - 1.06], [s * 5.0, -.7, Z - .7]], .022)} | add(${pipa([[s * 3.2, -.75, Z - .95], [s * 3.2, -.95, Z - 1.02]], .015)}) | add(${pipa([[s * 4.6, -.6, Z - .72], [s * 4.6, -.76, Z - .78]], .015)})`, GELAP);
    bomMulus(K, 'bomkecil_' + n, [s * 3.6, s * 4.05], -.55, Z - 1.02, .1, 1.05);
    K.add('tiang_ekor_' + n, pipa([[s * .1, 6.5, Z - .05], [s * 1.1, 6.3, Z + .28]], .035), A);
  });
  larasMG(K, 'senapan', cermin([2.45, -1.0, Z - .9]), .3, .018);
  stabilo(K, runcing(.04, 1.35, 5.5, 2.45, 1.15, 5.65, { z: Z + .32, dih: 0, t0: .1, t1: .09, m: 0, r: .1 }), { atas: A, bawah: P, kamu, elev: [.2, 2.33, [6.35, 6.35]] });
  siripTegak(K, 'sirip', [[Z - .12, 6.85, .6], [Z + .1, 6.4, 1.15], [Z + .4, 5.75, 1.85], [Z + 1.0, 6.0, 1.55], [Z + 1.3, 6.15, 1.3], [Z + 1.38, 6.3, 1.05]], { bahan: A, kemudi: { z0: Z - .11, z1: Z + 1.37, u: [6.95, 6.85] } });
  kipas(K, 'baling', 0, -2.86, Z, 1.7, 3, { lebar: .3, spinner: [.33, .68], catSpinner: A2 });
  knalpot(K, B, -2.0, -1.15, 6, Z + .12, { r: .038 });
  bomMulus(K, 'bom', 0, -1.15, Z - 1.04, .235, 1.95, { bahan: CAT('#6b7074', .7) });
  K.add('garpu_bom', `${pipa([[-.32, .6, Z - .66], [-.27, -.4, Z - 1.04]], .022)} | add(${pipa([[.32, .6, Z - .66], [.27, -.4, Z - 1.04]], .022)}) | add(${kotak(.1, .5, .16, 0, -.25, Z - .76)})`, GELAP);
  rodaEkor(K, 0, 6.05, Z - .06, .16, .11, { zR: 1.62 });
  lampuSayap(K, 6.85, .1, Z - .24);
  antenaKawat(K, [0, .85, Z + 1.16], [0, 6.2, Z + 1.36], .5);
});

/* ---------- SERANG LAPIS BAJA 1943 ---------- Il-2M3. P 11,65 × L 14,6 × T 4,17. Ciri: hidung lapis baja bertonjolan, sayap luar menyerong ke belakang, roda melipat ke dalam pod di bawah sayap (separuh roda tetap keluar), penembak belakang, meriam panjang, roket di rel. */
buat('serang-lapis-baja-43', { nama: 'Pesawat serang lapis baja 1943', kelompok: KEL, acuan: 'Ilyushin Il-2M3', tahun: 1943, ukuran: [14.6, 11.65, 4.17] }, K => {
  const Z = 2.18, A = CAT('#56684a', .78), A2 = CAT('#3a3f38', .78), A3 = CAT('#7a6a4c', .78), P = CAT('#8fabba', .74), merah = CAT('#a5382a', .55);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-1.7, .9, .22, .25, .3), pitaKamu(1.5, 1.0, -.25, .3, 1.8), pitaKamu(4.7, 1.0, .25, .25, .9)] }, { bahan: A3, poli: [pitaKamu(-.2, .75, -.2, .22, 2.2), pitaKamu(3.1, .8, .22, .22, .2)] }];
  const B = new Bentuk([[-2.95, .34, .34, .36, Z], [-2.4, .44, .44, .56, Z, 2.2], [-1.3, .52, .54, .68, Z, 2.3], [0, .54, .6, .7, Z, 2.3], [1.3, .5, .66, .62, Z, 2.2], [2.4, .42, .6, .52, Z, 2], [4.2, .27, .42, .34, Z + .05], [6.2, .1, .24, .16, Z + .12], [7.3, .04, .14, .08, Z + .16]]);
  kokpit(K, B, { y: .1, w: .36, z: Z + .04, depan: .82, belakang: .38, lantai: .34, bidik: true });
  kokpit(K, B, { y: 1.58, w: .34, z: Z + .02, depan: .45, belakang: .5, lantai: .34, panel: false, tongkat: null, hadap: 180, peran: 'penembak belakang' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .55 }, kamu, panel: [-2.35, -1.55, -.75, 2.2, 3.4, 4.8, 6.0], garis: [[25, -2.8, -.6], [-12, -2.8, 2]] });
  kanopi(K, B, { st: [[-.78, .28, Z + .58, 2.6], [-.42, .37, Z + 1.05, 2.8], [.25, .39, Z + 1.17, 2.6], [.85, .37, Z + 1.12, 2.5], [1.35, .33, Z + .92, 2.3]], bingkai: [-.42, .62], rel: [50], ruas: [{ sampai: -.38 }, { sampai: .66, part: 'kanopi' }, { sampai: 1.35 }], geser: ['pz', 0, -.55], warna: A2 });
  senapanCincin(K, 'mgbelakang', 0, 1.66, Z + .68, { R: .34, dongak: 14, L: 1.15, t: .26, cincin: false, maju: .2 });
  K.add('saringan', badan([[-2.35, .05, .1, .05, Z + .42], [-1.6, .14, .17, .05, Z + .5], [-1.0, .05, .07, .03, Z + .56]], { seg: 14, n: 2 }), A);
  const S = [[.02, -1.45, 3.1, Z - .5, .16, .02, 0], [2.15, -1.35, 2.95, Z - .5, .155, .02, 0], ...ujungBulat([[2.2, -1.35, 2.95, Z - .5, .155, .02, 0], [6.6, -.1, 1.5, Z - .1, .1, .02, 0]], .7, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [4.0, 6.4, .78], flap: [.6, 3.9, .82] });
  stabilo(K, ujungBulat([[.05, 5.5, 1.4, Z + .36, .1, 0, 0], [2.0, 5.75, 1.05, Z + .36, .09, 0, 0]], .45, .5), { atas: A, bawah: P, kamu, elev: [.2, 2.25, [6.35, 6.32]] });
  siripTegak(K, 'sirip', [[Z - .15, 7.1, .45], [Z + .05, 6.7, 1.05], [Z + .4, 5.7, 2.08], [Z + .95, 6.15, 1.6], [Z + 1.35, 6.45, 1.2], [Z + 1.52, 6.65, .82], [Z + 1.58, 6.85, .45]], { bahan: A, kamu, kemudi: { z0: Z - .14, z1: Z + 1.56, u: [7.1, 6.98] } });
  kipas(K, 'baling', 0, -3.12, Z, 1.7, 3, { lebar: .3, spinner: [.345, .82], catSpinner: merah });
  knalpot(K, B, -2.2, -1.25, 6, Z + .16, { r: .038 });
  DUA.forEach(([s, n]) => {
    K.add('pod_' + n, `${badan([[-1.95, .08, .08, .08, Z - .62], [-1.6, .27, .2, .28, Z - .64], [-.6, .3, .2, .34, Z - .62], [.6, .2, .14, .22, Z - .58], [1.3, .04, .04, .04, Z - .54]], { xc: s * 1.72, seg: 18 })} | cut(${kotak(.34, 1.2, .5, s * 1.72, -.75, Z - .98)})`, P);
    kakiUtama(K, 'f' + n, { x: s * 1.72, y: -1.0, R: .44, W: .24, ya: -.8, za: Z - .55, sisi: s, garpu: true, r: .05 });
    K.ulang('pintu_' + n, kotak(.018, .8, .34, 0, -.7, Z - 1.02, .008), [[s * 1.72 - .24, 0, 0], [s * 1.72 + .24, 0, 0]], P);
    [3.0, 3.35, 3.7].forEach((x, i) => { if (i < 3) K.ulang('rel_' + n, kotak(.04, 1.0, .06), [[s * x, -.55, Z - .68 + i * .03]], GELAP); });
  });
  K.ulang('roket', badan([[-.62, .01, .01, .01, 0], [-.45, .055, .055, .055, 0], [.25, .055, .055, .055, 0], [.42, .03, .03, .03, 0]], { seg: 12, n: 2 }), [3.0, 3.35, 3.7].flatMap((x, i) => cermin([x, -.5, Z - .76 + i * .03])), CAT('#5f6b56', .6));
  K.ulang('roket_sirip', `${kotak(.24, .16, .008, 0, .28, 0)} | add(${kotak(.008, .16, .24, 0, .28, 0)})`, [3.0, 3.35, 3.7].flatMap((x, i) => cermin([x, -.5, Z - .76 + i * .03])), GELAP);
  larasMG(K, 'meriam', cermin([2.35, -1.2, Z - .47]), 1.15, .032, { selongsong: .45 });
  larasMG(K, 'senapan', cermin([2.65, -1.1, Z - .45]), .35, .016);
  rodaEkor(K, 0, 6.1, Z - .04, .19, .13, { zR: 1.5 });
  lampuSayap(K, 7.15, .4, Z - .04);
  pitot(K, -6.2, -.15, Z - .14, .6);
  antenaKawat(K, [0, -.5, Z + 1.05], [0, 6.9, Z + 1.56], .3);
});

/* ---------- PENUKIK KAPAL INDUK 1942 ---------- SBD-5 Dauntless. P 10,09 × L 12,66 × T 4,14. Ciri: flap tukik berlubang-lubang, kanopi panjang dua orang, senapan kembar di belakang, bom di garpu ayun, sayap tengah lurus lalu naik. */
buat('penukik-kapal-induk-42', { nama: 'Pengebom tukik kapal induk 1942', kelompok: KEL, acuan: 'Douglas SBD-5 Dauntless', tahun: 1942, ukuran: [12.66, 10.09, 4.14] }, K => {
  const Z = 1.98, A = BIRU, P = ABU_LAUT, merah = CAT('#a13c30', .7);
  const B = new Bentuk([[-1.95, .63, .62, .66, Z, 2.05], [-1.1, .6, .6, .74, Z, 2.1], [0, .55, .62, .74, Z, 2.1], [1.4, .48, .62, .64, Z, 2.1], [2.6, .39, .52, .5, Z, 2], [4.2, .25, .36, .32, Z + .06], [5.7, .1, .22, .16, Z + .12], [6.4, .04, .12, .08, Z + .16]]);
  kokpit(K, B, { y: -.05, w: .36, z: Z + .0, depan: .85, belakang: .38, lantai: .34, bidik: true });
  kokpit(K, B, { y: 1.47, w: .34, z: Z - .05, depan: .5, belakang: .55, lantai: .3, panel: false, tongkat: null, hadap: 180, peran: 'penembak belakang' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .2 }, panel: [-1.05, -.4, 2.35, 3.4, 4.6, 5.6], garis: [[25, -1.8, -.4], [-10, 2.2, 6]] });
  cowling(K, 'mesin', 0, -2.78, Z, .66, .95, { mulut: .47, ekor: .64, bahan: A, n: 9, baris: 1, sirip: 14 });
  kanopi(K, B, { st: [[-.95, .28, Z + .6, 2.6], [-.58, .37, Z + 1.06, 2.7], [.2, .39, Z + 1.17, 2.5], [1.2, .37, Z + 1.12, 2.5], [1.95, .3, Z + .9, 2.3], [2.3, .2, Z + .62]], bingkai: [-.58, -.1, .32, .72, 1.12, 1.55], rel: [52, [90, .7, 1.2]], ruas: [{ sampai: -.55 }, { sampai: .7, part: 'kanopi' }, { sampai: 1.2 }, { sampai: 2.3, part: 'kanopib' }], geser: ['pz', 0, -.5], warna: A });
  K.gerak.kanopib = ['pz', 0, .5];
  senapanBola(K, 'mgbelakang', 0, 2.09, Z + .95, { arah: 180, dongak: 16, L: .8, dalam: .22 });
  const S = [[.02, -1.25, 2.95, Z - .52, .15, .02, 0], [1.75, -1.2, 2.8, Z - .52, .15, .02, 0], ...ujungBulat([[1.8, -1.2, 2.8, Z - .52, .15, .02, 0], [5.6, -.45, 1.4, Z - .08, .1, .02, 0]], .73, .45)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [3.7, 5.5, .78], flap: [.7, 3.6, .76] });
  // lubang flap tukik + warna merah di sisi dalam
  const F = []; for (let x = .85; x < 3.5; x += .19) for (const u of [0, 1, 2]) { const q = x < 1.8 ? [-1.2, 2.8, Z - .52] : [-1.2 + (x - 1.8) * .197, 2.8 - (x - 1.8) * .368, Z - .52 + (x - 1.8) * .116]; F.push([x, q[0] + q[1] * (.81 + u * .06), q[2] + q[1] * (.028 - u * .006)]); }
  K.ulang('lubang_flap', 'cyl(.042,.03,segs=8)', cermin(...F), merah);
  stabilo(K, ujungBulat([[.05, 4.95, 1.35, Z + .3, .1, 0, 0], [1.75, 5.2, .95, Z + .3, .08, 0, 0]], .45, .5), { atas: A, bawah: P, elev: [.2, 2.0, [5.75, 5.72]] });
  siripTegak(K, 'sirip', [[Z - .02, 6.2, .5], [Z + .2, 5.7, 1.15], [Z + .5, 4.85, 2.05], [Z + 1.0, 5.3, 1.52], [Z + 1.4, 5.6, 1.1], [Z + 1.6, 5.85, .7], [Z + 1.67, 6.05, .35]], { bahan: A, kemudi: { z0: Z - .01, z1: Z + 1.64, u: [6.3, 6.2] } });
  kipas(K, 'baling', 0, -2.98, Z, 1.65, 3, { lebar: .3, spinner: [.15, .42] });
  K.add('karburator', badan([[-2.65, .12, .07, .05, Z + .66, 3], [-2.0, .14, .08, .05, Z + .64, 3], [-1.3, .05, .03, .03, Z + .6]], { n: 2, seg: 14 }), A);
  larasMG(K, 'senapan', cermin([.14, -1.75, Z + .56]), .3, .018);
  sumurRoda(K, S, .75, -.35, .4, .2);
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * 1.95, y: -.95, R: .38, W: .2, xa: s * 1.85, ya: -.7, za: Z - .48, sisi: s, pintu: [.4, .5, 1.35], pintuBahan: P }); pilon(K, 'pilon_' + n, s * 2.55, -.2, Z - .72, Z - .45, .6, P); bomMulus(K, 'bomkecil_' + n, s * 2.55, -.75, Z - .8, .1, 1.0); });
  bomMulus(K, 'bom', 0, -1.05, Z - 1.02, .23, 1.75);
  K.add('garpu_bom', `${pipa([[-.3, .7, Z - .68], [-.26, -.2, Z - 1.02]], .022)} | add(${pipa([[.3, .7, Z - .68], [.26, -.2, Z - 1.02]], .022)}) | add(${kotak(.1, .4, .14, 0, -.2, Z - .76)})`, GELAP);
  K.add('kait', pipa([[0, 4.9, Z - .2], [0, 6.0, Z - .1], [0, 6.12, Z - .18]], .02), GELAP);
  rodaEkor(K, 0, 5.65, Z - .02, .15, .11, { zR: 1.36 });
  lampuSayap(K, 6.2, -.1, Z - .02);
  pitot(K, -5.6, -.45, Z - .16, .5);
  antenaKawat(K, [0, -1.15, Z + .6], [0, 5.95, Z + 1.62], .75);
});

/* ---------- TORPEDO PERUT BESAR 1943 ---------- TBF-1 Avenger. P 12,2 × L 16,51 × T 5,0. Ciri: badan perut dalam, kubah senapan bulat di ujung kanopi panjang, terowongan perut bertangga, sayap ujung bulat lebar, pintu torpedo. */
buat('torpedo-perut-besar-43', { nama: 'Pesawat torpedo kapal induk 1943', kelompok: KEL, acuan: 'Grumman TBF-1 Avenger', tahun: 1943, ukuran: [16.51, 12.48, 4.9] }, K => {
  const Z = 2.35, A = BIRU, P = ABU_LAUT;
  const B = new Bentuk([[-2.35, .68, .68, .74, Z, 2.05], [-1.4, .68, .7, .98, Z, 2.1], [0, .66, .74, 1.1, Z, 2.1], [1.7, .6, .74, 1.08, Z, 2.1], [3.0, .5, .68, .92, Z, 2], [4.0, .4, .56, .5, Z + .05], [5.6, .24, .38, .3, Z + .12], [7.2, .08, .2, .14, Z + .2], [7.8, .04, .12, .08, Z + .24]]);
  kokpit(K, B, { y: -.55, w: .38, z: Z + .1, depan: .9, belakang: .4, lantai: .36, bidik: true });
  kokpit(K, B, { y: 1.05, w: .36, z: Z + .08, depan: .6, belakang: .4, lantai: .36, panel: false, tongkat: null, peran: 'operator radio' });
  kubahBadan(K, B, 'kubah', 2.62, .52, { arah: 180, laras: 1, tinggi: .66, L: .85, dongak: 10, benam: .16, bahan: A });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .1 }, panel: [-1.35, -.2, 2.0, 3.7, 5.0, 6.4], garis: [[22, -2.2, 6.4], [-25, -2.0, 3.2]] });
  cowling(K, 'mesin', 0, -3.4, Z, .73, 1.15, { mulut: .53, ekor: .71, bahan: A, n: 7, baris: 2, sirip: 16 });
  kanopi(K, B, { st: [[-1.5, .29, Z + .68, 2.6], [-1.1, .39, Z + 1.16, 2.8], [-.3, .42, Z + 1.28, 2.6], [1.0, .4, Z + 1.24, 2.5], [1.9, .36, Z + 1.14, 2.4], [2.12, .33, Z + 1.05, 2.4]], bingkai: [-1.1, -.65, -.15, .25, .7, 1.15, 1.6, 2.05], rel: [52, [90, -.1, 2.0]], ruas: [{ sampai: -1.05 }, { sampai: -.1, part: 'kanopi' }, { sampai: 2.12 }], geser: ['pz', 0, -.7], warna: A });
  jendela(K, 'jendela', B, [3.35], 5, .42, .3, { bingkai: A });
  larasMG(K, 'mgperut', [[0, 3.9, Z - .42]].map(([x, y, z]) => [x, y + .5, z]), .5, .015); K.isi.at(-1).putar = [[0, 0, 180]]; K.isi.at(-1).titik = [[0, 3.75, Z - .5]];
  K.ulang('pintu_bom', kotak(.012, 3.0, .012), [[0, .7, B.bawah(.7) - .003]], GELAP);
  const S = [[.02, -1.55, 3.4, Z - .28, .15, .02, 0], [2.3, -1.5, 3.25, Z - .28, .15, .02, 0], ...ujungBulat([[2.35, -1.5, 3.25, Z - .28, .15, .02, 0], [7.2, -.6, 1.75, Z + .16, .1, .02, 0]], 1.05, .45)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [4.6, 7.0, .78], flap: [.8, 4.5, .78] });
  DUA.forEach(([s]) => K.add('slot', pipa([[s * 5.3, -.62, Z + .12], [s * 7.0, -.32, Z + .27]], .016), GELAP));
  K.ulang('lipat', kotak(.018, 3.1, .014), cermin([2.33, .05, Z - .07]), GELAP);
  stabilo(K, ujungBulat([[.05, 6.15, 1.7, Z + .42, .1, 0, 0], [2.6, 6.5, 1.05, Z + .42, .08, 0, 0]], .3, .5), { atas: A, bawah: P, elev: [.2, 2.75, [7.2, 7.15]] });
  siripTegak(K, 'sirip', [[Z - .05, 7.55, .5], [Z + .2, 7.0, 1.3], [Z + .5, 5.6, 2.82], [Z + .75, 6.35, 2.05], [Z + 1.45, 6.75, 1.5], [Z + 1.85, 7.0, 1.15], [Z + 1.95, 7.15, .85]], { bahan: A, kemudi: { z0: Z - .04, z1: Z + 1.94, u: [7.75, 7.62] } });
  kipas(K, 'baling', 0, -3.62, Z, 1.98, 3, { lebar: .36, spinner: [.18, .42] });
  larasMG(K, 'senapan', cermin([2.7, -1.35, Z - .22]), .25, .02);
  sumurRoda(K, S, 2.6, .3, .45, .4);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 1.95, y: -1.25, R: .45, W: .24, xa: s * 2.15, ya: -.9, za: Z - .28, sisi: s, r: .06, pintu: [.45, .65, 1.75], pintuBahan: P }));
  K.add('kait', pipa([[0, 5.9, Z - .1], [0, 7.4, Z + .02], [0, 7.55, Z - .06]], .022), GELAP);
  rodaEkor(K, 0, 6.6, Z + .04, .17, .12, { zR: 1.72 });
  lampuSayap(K, 7.95, -.1, Z + .24);
  pitot(K, -7.0, -.55, Z + .08, .55);
  antenaKawat(K, [0, -1.75, Z + .68], [0, 7.3, Z + 1.92], .85);
});

/* ---------- PENUKIK BERSEPATU 1941 ---------- D3A1 "Val". P 10,2 × L 14,37 × T 3,85. Ciri: roda tetap bersepatu, sayap elips besar, sirip punggung panjang, rem tukik di bawah sayap, kanopi panjang dua orang, bom di perut. */
buat('penukik-bersepatu-41', { nama: 'Pengebom tukik roda bersepatu 1941', kelompok: KEL, acuan: 'Aichi D3A1', tahun: 1941, ukuran: [14.37, 10.2, 3.85] }, K => {
  const Z = 1.95, A = CAT('#3f5039', .78), P = CAT('#b0b3a0', .72), H = CAT('#25282d', .55), merah = CAT('#a5382a', .6);
  const B = new Bentuk([[-1.85, .6, .6, .62, Z], [-1.0, .56, .58, .66, Z, 2.1], [.2, .52, .6, .66, Z, 2.1], [1.6, .45, .58, .56, Z, 2.1], [2.8, .35, .46, .43, Z + .02], [4.4, .21, .32, .27, Z + .08], [6.2, .06, .15, .1, Z + .16]]);
  kokpit(K, B, { y: -.1, w: .35, z: Z - .04, depan: .82, belakang: .38, lantai: .33, bidik: true });
  kokpit(K, B, { y: 1.37, w: .32, z: Z - .13, depan: .45, belakang: .5, lantai: .26, panel: false, tongkat: null, hadap: 180, peran: 'penembak belakang' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .1 }, panel: [-.95, 2.3, 3.4, 4.7], garis: [[-12, 2.2, 5.9]] });
  cowling(K, 'mesin', 0, -2.7, Z, .63, 1.0, { mulut: .45, ekor: .61, bahan: H, n: 7, baris: 2, sirip: 14, siripBahan: H });
  kanopi(K, B, { st: [[-.95, .27, Z + .56, 2.5], [-.58, .36, Z + 1.0, 2.6], [.2, .38, Z + 1.1, 2.5], [1.2, .35, Z + 1.03, 2.4], [2.15, .24, Z + .68, 2.2]], bingkai: [-.58, -.2, .2, .55, .95, 1.35, 1.75], rel: [55, [90, .5, 2.0], [26, -.5, 1.8]], r: .013, ruas: [{ sampai: -.55 }, { sampai: .4, part: 'kanopi' }, { sampai: 1.3 }, { sampai: 2.15 }], geser: ['pz', 0, -.6], warna: A });
  senapanBola(K, 'mgbelakang', 0, 1.9, Z + .84, { arah: 180, dongak: 14, L: .8, dalam: .22 });
  const S = [[.02, -1.15, 2.85, Z - .5, .15, .02, 0], [1.7, -1.1, 2.7, Z - .48, .145, .02, 0], ...elips(1.75, 7.18, 2.78, -.27, { g: .3, z: Z - .62, dih: .085, t0: .14, t1: .08, pangkat: .46, n: 8 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [4.0, 6.3, [1.18, .6]], flap: [.7, 3.9, [1.2, 1.18]] });
  stabilo(K, elips(.05, 2.4, 1.5, 4.95, { g: .32, z: Z + .34, dih: 0, t0: .1, t1: .07, m: 0, n: 7 }), { atas: A, bawah: P, elev: [.2, 2.25, [5.5, 5.5]] });
  siripTegak(K, 'sirip', [[Z - .1, 6.0, .4], [Z + .15, 5.55, 1.0], [Z + .4, 3.1, 3.6], [Z + .62, 4.65, 2.02], [Z + 1.0, 5.05, 1.52], [Z + 1.35, 5.4, 1.0], [Z + 1.52, 5.68, .55], [Z + 1.57, 5.85, .25]], { bahan: A, kemudi: { z0: Z - .09, z1: Z + 1.54, u: [5.98, 5.92] } });
  kipas(K, 'baling', 0, -2.9, Z, 1.5, 3, { lebar: .26, spinner: [.24, .6], catSpinner: H, bahan: CAT('#6a5648', .5, .2) });
  DUA.forEach(([s, n]) => {
    rodaBersepatu(K, 'f' + n, s * 1.95, -.8, .37, .2, Z - .5, { bahan: P, lebar: .38, tiang: [.62, .2], bawah: .55 });
    K.add('rem_' + n, `${kotak(1.7, .03, .13, s * 3.2, -.55, Z - .56, 0, [0, s * -5, 0])} | add(${kotak(.03, .22, .05, s * 2.7, -.45, Z - .5)}) | add(${kotak(.03, .22, .05, s * 3.7, -.42, Z - .41)})`, P);
  });
  larasMG(K, 'senapan', cermin([.14, -1.6, Z + .5]), .3, .015);
  K.add('teropong', silinder(.035, .85, 0, -1.05, Z + .74, 'y', 10), GELAP);
  bomMulus(K, 'bom', 0, -.95, Z - .92, .16, 1.55, { bahan: CAT('#8b9097', .5, .2) });
  K.add('garpu_bom', `${pipa([[-.24, .6, Z - .62], [-.19, -.3, Z - .92]], .02)} | add(${pipa([[.24, .6, Z - .62], [.19, -.3, Z - .92]], .02)}) | add(${kotak(.09, .4, .16, 0, -.2, Z - .7)})`, GELAP);
  K.ulang('bom_sayap', badan([[-.5, .02, .02, .02, 0], [-.35, .1, .1, .1, 0], [.15, .09, .09, .09, 0], [.55, .02, .02, .02, 0]], { seg: 12, n: 2 }), cermin([4.4, -.1, Z - .46]), CAT('#8b9097', .5, .2));
  pilon(K, 'pilon', [-4.4, 4.4], -.1, Z - .38, Z - .22, .4, P);
  K.add('kait', pipa([[0, 4.7, Z - .14], [0, 5.7, Z - .06], [0, 5.8, Z - .12]], .018), GELAP);
  rodaEkor(K, 0, 5.4, Z - .02, .14, .1, { zR: 1.35 });
  lampuSayap(K, 6.95, -.2, Z + .0);
  pitot(K, -5.9, -.65, Z - .1, .5);
  antenaKawat(K, [0, .45, Z + 1.08], [0, 5.75, Z + 1.55], .5);
});

/* ---------- TORPEDO TIGA AWAK 1941 ---------- B5N2 "Kate". P 10,3 × L 15,52 × T 3,7. Ciri: sayap rendah sangat lebar, kanopi panjang untuk tiga awak, torpedo panjang tergantung miring di perut, hijau tua belang. */
buat('torpedo-tiga-awak-41', { nama: 'Pesawat torpedo tiga awak 1941', kelompok: KEL, acuan: 'Nakajima B5N2', tahun: 1941, ukuran: [15.52, 10.3, 3.9] }, K => {
  const Z = 2.0, A = CAT('#40523a', .78), A2 = CAT('#6b6040', .78), P = CAT('#b0b3a0', .72), H = CAT('#25282d', .55);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-1.0, .55, .25, .25, .4), pitaKamu(.75, .6, -.2, .25, 1.6), pitaKamu(2.6, .6, .25, .2, 2.6), pitaKamu(4.9, .55, -.2, .2, .6)] }];
  const B = new Bentuk([[-1.75, .56, .56, .58, Z], [-1.0, .54, .56, .64, Z, 2.1], [.3, .5, .58, .64, Z, 2.1], [1.8, .45, .56, .56, Z, 2.1], [3.0, .36, .46, .44, Z + .02], [4.6, .21, .32, .27, Z + .08], [6.3, .05, .13, .1, Z + .15]]);
  kokpit(K, B, { y: -.3, w: .34, z: Z - .08, depan: .82, belakang: .38, lantai: .32, bidik: true });
  kokpit(K, B, { y: .95, w: .33, z: Z - .08, depan: .5, belakang: .4, lantai: .32, panel: false, tongkat: null, peran: 'pengamat' });
  kokpit(K, B, { y: 2.02, w: .31, z: Z - .18, depan: .4, belakang: .5, lantai: .24, kaki: { lantai: .24, maju: .2 }, panel: false, tongkat: null, hadap: 180, peran: 'penembak belakang' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .15 }, kamu, panel: [-.95, 3.0, 4.1, 5.2], garis: [[-12, 2.7, 6]] });
  cowling(K, 'mesin', 0, -2.6, Z, .59, .98, { mulut: .42, ekor: .57, bahan: H, n: 7, baris: 2, sirip: 14, siripBahan: H });
  kanopi(K, B, { st: [[-1.12, .26, Z + .53, 2.5], [-.76, .34, Z + .96, 2.6], [.1, .36, Z + 1.06, 2.5], [1.7, .34, Z + 1.03, 2.4], [2.8, .22, Z + .62, 2.2]], bingkai: [-.76, -.35, .1, .5, .9, 1.3, 1.7, 2.1, 2.45], rel: [55, [90, .1, 2.7], [26, -.7, 2.4]], r: .012, ruas: [{ sampai: -.72 }, { sampai: .1, part: 'kanopi' }, { sampai: 1.7 }, { sampai: 2.8 }], geser: ['pz', 0, -.6], warna: A });
  senapanBola(K, 'mgbelakang', 0, 2.55, Z + .8, { arah: 180, dongak: 14, L: .75, dalam: .22 });
  const S = [[.02, -1.25, 3.2, Z - .45, .15, .02, 0], [1.6, -1.15, 3.0, Z - .45, .145, .02, 0], ...ujungBulat([[1.65, -1.15, 3.0, Z - .45, .145, .02, 0], [6.7, -.35, 1.5, Z + .12, .1, .02, 0]], 1.06, .45)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.9, 6.5, .8], flap: [.7, 3.8, .8] });
  stabilo(K, ujungBulat([[.05, 4.75, 1.5, Z + .3, .1, 0, 0], [2.2, 5.1, .9, Z + .3, .08, 0, 0]], .4, .45), { atas: A, bawah: P, kamu, elev: [.2, 2.4, [5.68, 5.65]] });
  siripTegak(K, 'sirip', [[Z - .1, 6.05, .4], [Z + .12, 5.65, .95], [Z + .38, 4.6, 2.05], [Z + .8, 5.05, 1.55], [Z + 1.2, 5.35, 1.1], [Z + 1.45, 5.65, .65], [Z + 1.52, 5.85, .3]], { bahan: A, kemudi: { z0: Z - .09, z1: Z + 1.49, u: [6.08, 6.0] } });
  kipas(K, 'baling', 0, -2.78, Z, 1.6, 3, { lebar: .27, spinner: [.23, .6], catSpinner: H, bahan: CAT('#6a5648', .5, .2) });
  torpedoUdara(K, .0, -2.05, Z - .88, .225, 5.3);
  sumurRoda(K, S, 1.0, -.2, .38, .35);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 2.1, y: -1.0, R: .39, W: .21, xa: s * 1.9, ya: -.75, za: Z - .45, sisi: s, r: .052, pintu: [.42, .55, 1.4], pintuBahan: P }));
  K.add('kait', pipa([[0, 4.8, Z - .14], [0, 5.8, Z - .06], [0, 5.9, Z - .12]], .018), GELAP);
  rodaEkor(K, 0, 5.5, Z - .02, .14, .1, { zR: 1.42 });
  lampuSayap(K, 7.5, -.05, Z + .2);
  pitot(K, -6.4, -.4, Z + .06, .5);
  antenaKawat(K, [0, .5, Z + 1.03], [0, 5.9, Z + 1.5], .5);
});

/* ---------- SERANGAN BUNUH DIRI 1945 ---------- A6M Zero dengan bom 250 kg, roda sudah dibuang sesudah lepas landas: POSISI TERBANG (tidak menapak roda; ujung baling-baling di z ≈ 0). */
buat('pemburu-serangan-khusus-45', { nama: 'Pesawat serangan bunuh diri 1945', kelompok: KEL, acuan: 'Mitsubishi A6M5 Zero dengan bom 250 kg', tahun: 1945, ukuran: [12, 9.06, 0] }, K => {
  const { Z } = nol(K, true);
  bomMulus(K, 'bom', 0, -1.0, Z - .8, .18, 1.7, { bahan: CAT('#8b9097', .5, .2) });
  K.ulang('gantungan', `${kotak(.08, .14, .2, 0, 0, Z - .62)} | add(${silinder(.187, .05, 0, 0, Z - .8, 'y', 18)})`, [[0, -.45, 0], [0, .1, 0]], GELAP);
  K.add('tali_bom', pipa([[0, -1.0, Z - .8], [0, -1.12, Z - .7], [0, -1.02, Z - .56]], .012), BESI);
});

/* ---------- SERANG SERBAGUNA PERANG DINGIN ---------- A-1H Skyraider. P 11,84 × L 15,25 × T 4,78. Ciri: hidung bundar raksasa empat bilah, kokpit tinggi berkanopi gelembung, sayap persegi penuh gantungan bom, sirip kotak tinggi, bercak hijau-cokelat Vietnam. */
buat('serang-serbaguna-65', { nama: 'Pesawat serang bermuatan berat 1965', kelompok: KEL, acuan: 'Douglas A-1H Skyraider', tahun: 1965, ukuran: [15.25, 11.84, 5.0] }, K => {
  const Z = 2.42, A = CAT('#5a6a45', .78), A2 = CAT('#3c4a36', .78), A3 = CAT('#8a7552', .78), P = CAT('#a9aca4', .75);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-1.8, 1.0, .3, .3, .3), pitaKamu(1.9, 1.1, -.3, .3, 1.9), pitaKamu(5.6, 1.0, .3, .25, 1)] }, { bahan: A3, poli: [pitaKamu(.1, 1.0, -.25, .3, 2.4), pitaKamu(3.9, 1.0, .3, .3, .5)] }];
  const B = new Bentuk([[-2.35, .68, .7, .78, Z, 2.05], [-1.4, .66, .74, .92, Z, 2.2], [-.2, .58, .82, .92, Z, 2.2], [1.0, .52, .84, .84, Z, 2.1], [2.4, .43, .68, .66, Z, 2], [4.4, .28, .44, .42, Z + .08], [6.4, .12, .26, .2, Z + .16], [7.2, .04, .14, .1, Z + .2]]);
  kokpit(K, B, { y: .1, w: .37, z: Z + .12, depan: .88, belakang: .42, lantai: .36, bidik: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .45 }, kamu, panel: [-1.35, -.65, 1.5, 2.8, 4.1, 5.6], garis: [[20, -2.2, -.6], [-15, 1, 6.2]] });
  cowling(K, 'mesin', 0, -3.4, Z - .02, .74, 1.12, { mulut: .54, ekor: .72, bahan: A, bibir: A2, n: 9, baris: 2, sirip: 16, pipih: 1.04 });
  DUA.forEach(([s, n]) => { K.add('gas_plat_' + n, tempel(B, -1.7, n === 'r' ? -8 : 188, [1.1, .5, .03], { tanam: .5 }), KNALPOT); K.ulang('gas_' + n, pipa([[0, -.08, 0], [s * .05, .08, 0], [s * .06, .24, 0]], .045), deret(-.24, .1, 4).map((z, i) => [s * (B.titik(-2.1, B.sudutDi(-2.1, Z + z))[0]), -2.12 + (i % 2) * .16, Z + z]), KNALPOT); });
  kanopi(K, B, { st: [[-.8, .28, Z + .8, 2.4], [-.42, .37, Z + 1.28, 2.4], [.15, .4, Z + 1.42, 2.1], [.8, .36, Z + 1.32, 2.1], [1.45, .14, Z + .88]], bingkai: [-.42], rel: [[52, -.8, -.4]], ruas: [{ sampai: -.38 }, { sampai: 1.45, part: 'kanopi' }], geser: ['pz', 0, -.8], warna: A2 });
  const S = [[.02, -1.55, 3.5, Z - .55, .16, .02, 0], [2.2, -1.45, 3.2, Z - .5, .155, .02, 0], [7.35, -.7, 1.75, Z + .1, .11, .015, 0], [7.56, -.58, 1.45, Z + .12, .08, .01, 0], [7.625, -.45, 1.15, Z + .125, .05, 0, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [4.4, 7.2, .78], flap: [.8, 4.3, .8] });
  K.ulang('lipat', kotak(.02, 2.7, .014), cermin([3.35, -.05, Z - .15]), GELAP);
  stabilo(K, runcing(.05, 1.75, 5.5, 2.95, 1.0, 5.95, { z: Z + .42, dih: 0, t0: .1, t1: .08, m: 0, r: .15 }), { atas: A, bawah: P, kamu, elev: [.2, 2.75, [6.65, 6.6]] });
  siripTegak(K, 'sirip', [[Z - .05, 7.0, .55], [Z + .2, 6.4, 1.35], [Z + .5, 5.2, 2.72], [Z + 1.0, 5.75, 2.05], [Z + 1.9, 6.25, 1.42], [Z + 2.2, 6.45, 1.15], [Z + 2.28, 6.6, .9]], { bahan: A, kamu, kemudi: { z0: Z - .04, z1: Z + 2.27, u: [7.22, 7.1] } });
  kipas(K, 'baling', 0, -3.62, Z - .02, 2.05, 4, { lebar: .38, spinner: [.24, .55] });
  larasMG(K, 'meriam', cermin([3.05, -1.35, Z - .4], [4.0, -1.2, Z - .3]), .7, .026);
  tangkiLuar(K, 'tangki', 0, .1, Z - 1.2, .33, 3.0, P); pilon(K, 'pilon_tengah', 0, .1, Z - .95, Z - .8, .8, P);
  // enam gantungan per sisi: bom + tabung roket
  pilon(K, 'pilon', cermin([2.1, 0, 0], [3.7, 0, 0], [4.25, 0, 0], [4.8, 0, 0], [5.35, 0, 0], [5.9, 0, 0]).map(q => q[0]), -.35, Z - .72, Z - .22, .5, P, .05);
  bomMulus(K, 'bom_besar', [-2.1, 2.1], -1.25, Z - .95, .18, 1.9);
  bomMulus(K, 'bom', cermin([3.7, 0, 0], [4.8, 0, 0], [5.9, 0, 0]).map(q => q[0]), -1.0, Z - .82, .125, 1.35);
  K.ulang('roket_tabung', badan([[-1.05, .06, .06, .06, 0], [-.85, .16, .16, .16, 0], [.2, .16, .16, .16, 0], [.35, .12, .12, .12, 0]], { seg: 14, n: 2 }), cermin([4.25, 0, Z - .87], [5.35, 0, Z - .87]), CAT('#c9cbc4', .6));
  sumurRoda(K, S, 2.35, .9, .42);
  DUA.forEach(([s, n]) => kakiUtama(K, 'f' + n, { x: s * 2.12 + s * .45, y: -1.1, R: .43, W: .24, xa: s * 2.55, ya: -.8, za: Z - .45, sisi: s, r: .06, pintu: [.42, .62, 1.5], pintuBahan: P }));
  rodaEkor(K, 0, 5.9, Z + .0, .17, .12, { zR: 1.55 });
  lampuSayap(K, 7.5, -.2, Z + .16);
  pitot(K, -6.7, -.75, Z + .02, .55);
  antenaKawat(K, [0, 1.95, Z + .74], [0, 6.6, Z + 2.24], .4);
});

/* ---------- TORPEDO SAYAP GANDA 1939 ---------- Swordfish Mk I. P 10,87 × L 13,87 × T 3,76. Ciri: sayap ganda penuh kawat di zaman pesawat logam, mesin bundar bercincin, tiga kokpit terbuka, torpedo di antara kaki roda tetap. */
buat('torpedo-sayap-ganda-39', { nama: 'Pesawat torpedo sayap ganda 1939', kelompok: KEL, acuan: 'Fairey Swordfish Mk I', tahun: 1939, ukuran: [13.87, 10.87, 3.9] }, K => {
  const Z = 1.98, A = CAT('#6d7a74', .82), A2 = CAT('#59655a', .82), P = CAT('#b4bab4', .8), kamu = [{ bahan: A2, poli: [pitaKamu(-1.4, .8, .2, .25, .4), pitaKamu(.6, .8, -.2, .3, 1.7), pitaKamu(3.2, .9, .2, .3, 2.2), pitaKamu(6, .8, -.2, .3, 1)] }];
  const B = new Bentuk([[-2.3, .48, .5, .52, Z], [-1.5, .5, .56, .62, Z, 2.4, 3], [-.4, .48, .56, .66, Z, 2.4, 4], [1.6, .46, .54, .62, Z, 2.4, 4], [3.2, .34, .42, .46, Z + .06, 2.4, 4], [5.6, .14, .22, .24, Z + .18, 3, 4], [7.1, .04, .1, .1, Z + .26, 3, 3]], { seg: 26 });
  kokpit(K, B, { y: -.05, w: .34, z: Z + .02, depan: .7, belakang: .32, lantai: .36, bidik: true });
  kokpit(K, B, { y: 1.05, w: .34, z: Z + .0, depan: .4, belakang: .36, lantai: .36, panel: false, tongkat: null, peran: 'pengamat' });
  kokpit(K, B, { y: 1.95, w: .33, z: Z + .0, depan: .34, belakang: .4, lantai: .36, hadap: 180, panel: false, tongkat: null, peran: 'penembak belakang' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, kamu, panel: [-1.5, -.8], garis: [[-25, 2.4, 6.6], [-50, 2.4, 6.6]] });
  bibirKokpit(K, B, -.72, .26, .33); bibirKokpit(K, B, .68, 2.32, .33); kacaAngin(K, 0, -.75, Z + .5, .42, .28);
  senapanCincin(K, 'mgbelakang', 0, 2.0, Z + .52, { R: .3, dongak: 14, L: .85, cincin: false, maju: .38 });
  silinderRadial(K, 'mesin', 0, -2.55, Z, .6, { n: 9, baris: 1 });
  K.add('cincin_mesin', bubutY([[.6, 0], [.64, .03], [.69, -.02], [.7, -.3], [.69, -.42], [.67, -.42], [.67, -.1], [.63, -.02], [.6, 0]], 0, -2.85, Z, 28), CAT('#7a5a44', .5, .4));
  K.add('gas', pipa([[.5, -2.3, Z - .35], [.62, -1.9, Z - .42], [.66, -.9, Z - .42]], .07), KNALPOT);
  const At = [[.004, -1.3, 1.85, Z + 1.32, .1, .03, 0], [6.1, -1.0, 1.85, Z + 1.5, .09, .03, 0], [6.65, -.8, 1.55, Z + 1.51, .07, .02, 0], [6.935, -.4, .95, Z + 1.515, .05, .02, 0]], Bw = [[.47, -.95, 1.75, Z - .52, .1, .03, 0], [5.6, -.7, 1.75, Z - .32, .09, .03, 0], [6.1, -.5, 1.45, Z - .31, .07, .02, 0], [6.4, -.1, .9, Z - .305, .05, .02, 0]];
  sayapUtama(K, 'sayapatas', At, { atas: A, bawah: P, kamu, ail: [3.5, 6.5, .76], rusuk: deret(.8, 6.0, 10), rusukBahan: A }); sayapUtama(K, 'sayapbawah', Bw, { atas: A, bawah: P, kamu, rusuk: deret(1.1, 5.5, 8), rusukBahan: A });
  rangkaGanda(K, Bw, At, [[2.6, 2.7], [5.2, 5.4]], { xDalam: [.5, .6], bahan: A2 });
  DUA.forEach(([s, n]) => { K.add('kabane_' + n, `${tiangLicin([s * .4, -.95, Z + .45], [s * .62, -.95, Z + 1.34], .1, .035)} | add(${tiangLicin([s * .4, .0, Z + .45], [s * .62, -.05, Z + 1.34], .1, .035)}) | add(${tiangLicin([s * .4, -.95, Z + .45], [s * .62, -.05, Z + 1.34], .07, .03)})`, A2);
    rodaPesawat(K, 'f' + n, s * 1.45, -1.3, .4, .2, s); K.add('kaki_' + n, `${tiangLicin([s * 1.3, -1.3, .4], [s * 1.35, -.75, Z - .5], .14, .06)} | add(${tiangLicin([s * 1.3, -1.3, .42], [s * .45, -1.5, Z - .42], .1, .045)}) | add(${tiangLicin([s * 1.3, -1.26, .42], [s * .45, -.2, Z - .55], .1, .045)}) | add(${silinder(.03, .3, s * 1.36, -1.3, .4, 'x', 10)})`, A2);
    K.add('tiang_ekor_' + n, tiangLicin([s * .14, 6.2, Z - .02], [s * 1.2, 6.25, Z + .5], .07, .03), A2); });
  K.add('tangki_tengah', badan([[-1.25, .3, .06, .1, Z + 1.36, 3], [-.4, .5, .14, .12, Z + 1.36, 3], [.5, .3, .05, .08, Z + 1.36, 3]], { seg: 18 }), A);
  torpedoUdara(K, 0, -2.0, Z - .98, .225, 4.95);
  stabilo(K, ujungBulat([[.05, 5.55, 1.5, Z + .5, .08, 0, 0], [1.75, 5.65, 1.4, Z + .5, .07, 0, 0]], .5, .4), { atas: A, bawah: P, kamu, elev: [.1, 2.1, [6.3, 6.3]] });
  siripTegak(K, 'sirip', [[Z + .15, 6.0, 1.45], [Z + .6, 5.9, 1.75], [Z + 1.1, 6.15, 1.5], [Z + 1.4, 6.45, 1.05], [Z + 1.5, 6.75, .6]], { bahan: A, kemudi: { z0: Z + .17, z1: Z + 1.47, u: [6.75, 6.8] } });
  kipas(K, 'baling', 0, -2.95, Z, 1.6, 3, { lebar: .28, spinner: [.12, .22], bahan: CAT('#4d4f50', .5, .3) });
  K.add('kait', pipa([[0, 4.8, Z - .3], [0, 6.2, Z - .12], [0, 6.32, Z - .2]], .022), GELAP);
  rodaEkor(K, 0, 6.2, Z + .02, .15, .1, { zR: 1.25 });
  lampuSayap(K, 6.75, -.5, Z + 1.54); antenaKawat(K, [0, 2.6, Z + .5], [0, 6.9, Z + 1.45], .3);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-3.mjs', ASET);
