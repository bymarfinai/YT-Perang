// Kit 041 Tanker Ohio (Malta, Agustus 1942): kapal tanker + perlengkapan geladak yang dilihat dari dekat, telepon kapal, panel ruang mesin, benteng pelabuhan.
// Ukuran meter 1:1. Frame Sculta: x = lebar, DEPAN/HALUAN = -y, z = atas; di engine depan menghadap +z. Kapal: lunas z 0, garis air z = draf.
// Bentuk dari ciri umum tanker akhir 1930-an dan kota benteng batu kapur (perkiraan artistik), tanpa tulisan, nomor, bendera, atau lambang.
// Geladak sumur tanker (u .105–.715, z 11,00) sengaja kosong: pelat, pipa, titian, dan palkanya dipasang sebagai aset sendiri di adegan supaya tajam dari dekat.
// Pakai: node tools/forma/kit-malta.mjs [kunci…] → assets/forma/src/*.forma, lalu forma-build, cek-kedip, tanam-tekstur
import { pabrik, tulis, ALAT, jumlah, deretan, keliling, kotak, silinder, bola, pipa, prismaX, prismaZ, bubut, bubutY, f, M, hex, P, CAT, KANVAS, HITAM, PUTIH, BAJA, GELAP, MERAH_LUNAS, KACA_LAUT, KUNINGAN, dua, TALI, BESI, KARET, menara, loftZ } from './kit-alut-laut.mjs';
export const DATA = {}, ASET = {};
const buat = pabrik(ASET, DATA), A = ALAT, KP = 'Episode 041';
const ABU = CAT('#8a9499', .65), ABUTUA = CAT('#59636a', .7), DEK = CAT('#5d5450', .85), KARAT = CAT('#7a4a34', .85), MERAH = CAT('#a3392c', .6);

/* ---------- TANKER ---------- 157 × 20,7 m, geladak 11 m, sarat 8,5 m. Ciri: agil dan buritan lebih tinggi, anjungan di tengah-depan, cerobong dan kamar mesin di buritan, sumur geladak panjang di antaranya. */
buat('kapal-tanker-malta-42', { nama: 'Kapal tanker 1942', kelompok: KP, acuan: 'SS Ohio (1940)', tahun: 1940, ukuran: [20.9, 157, 38], draf: 8.5 }, K => {
  K.warna = { lam: ABU, atas: ABU, dek: DEK, bawah: MERAH_LUNAS, garis: GELAP, pagar: ABUTUA };
  K.lambung({ L: 157, B: 20.7, D: 11, T: 8.5, dek: [[0, 15.2], [.05, 14.2], [.105, 13.5], [.105, 11], [.715, 11], [.715, 13.5], [.9, 13.7], [1, 14.6]], haluan: [[0, 7], [4, 4.6], [8.5, 3.2], [15.2, 0]], buritan: [[0, 11], [4.5, 8], [7, 4], [9.5, 1.2], [14.6, 0]], masuk: .2, keluar: .24, tajam: [2.0, 2.6], tr: [[0, .08], [5, .14], [8, .34], [14.6, .55]], bundar: .07, bilga: 1.8, datar: .86, tepiDek: .06 });
  K.strip('sabuk', .03, .985, u => K.dz(u) - .18, .11, ABUTUA, 40);
  // bangunan anjungan di tengah
  let z = K.blok('rumah', .352, .432, 15.4, 2.6, { pot: [.5, .5], tingkap: [[1.5, 6]], pintu: 2, pagar: true });
  z = K.blok('rumah2', .357, .427, 13.4, 2.6, { z, pot: [.6, .5], tingkap: [[1.5, 5]], pintu: 2, pagar: true });
  const za = z; z = K.blok('anjungan', .36, .402, 11, 2.5, { z, pot: [.9, .3], jend: { z: 1.15, h: .9, sisi: .8, tiang: 1.0 }, pintu: 1, atap: .3 });
  K.add('sayap_anjungan', `${kotak(20.2, 4.2, .16, 0, K.y(.377), za + .02)}`, ABU);
  [-1, 1].forEach(s => K.add('sayap_pagar', `${kotak(3.4, .08, 1.1, s * 8.4, K.y(.377) - 2.06, za + .6)} | add(${kotak(.08, 4.2, 1.1, s * 10.06, K.y(.377), za + .6)}) | add(${kotak(.3, .3, 5.2, s * 9.7, K.y(.377) + 1.7, za - 2.6)})`, ABU));
  K.pagar('atap_pagar', [[-5.2, K.y(.401), z], [-5.2, K.y(.363), z], [5.2, K.y(.363), z], [5.2, K.y(.401), z], [-5.2, K.y(.401), z]]);
  K.pasang('kompas', [[`${silinder(.24, 1.1, 0, 0, .55, 'z', 16)} | add(${bola(.27, .27, .2, 0, 0, 1.15, 16)})`, KUNINGAN]], [[0, .37, z]]);
  K.tiang('tiang', .405, 14, { z: z - 2.5, r: .22, andang: [[9, 6], [11.5, 3.4]] });
  K.lampuJalan(.372, 5.6, za + 1.3);
  K.pasang('oer', A.oerlikon(ABUTUA), dua([[8.9, .412, za - .02, 90]])); K.pasang('oerbak', A.bak(1.5, 1.05, ABU), dua([[8.9, .412, za - .02]]));
  K.ulang('oerkaki', silinder(.26, 5.2, 0, 0, -2.6), [-1, 1].map(s => [s * 8.9, K.y(.412), za]), ABU);
  // agil depan
  K.tiang('tiang_depan', .125, 21, { z: 11, r: .3, andang: [[14, 7]] });
  K.pasang('bakdepan', A.bak(1.9, 1.05, ABU), [[0, .075, 14.6]]); K.add('alasdepan', silinder(1.7, 1.2, 0, K.y(.075), 14.1, 'z', 22), ABU); K.pasang('oerdepan', A.oerlikon(ABUTUA), [[0, .075, 14.65]]);
  K.perlengkapan({ bolder: [.045, .085, .93, .965], kapstan: .055, k: 1.1 }); K.jangkar(.045, 3.4, 1.15);
  // buritan: rumah, cerobong, corong angin, sekoci, meriam
  let b = K.blok('rumahbur', .742, .93, 15, 2.7, { bulat: [1.2, 3], tingkap: [[1.6, 11]], pintu: 3, pagar: true }); const b1 = b;
  b = K.blok('rumahbur2', .765, .895, 11, 2.6, { z: b, bulat: [1, 2.4], tingkap: [[1.6, 7]], pintu: 2, pagar: true });
  K.cerobong('cerobong', .842, 9.2, 2.1, 2.9, { z: b - .1, condong: 1.0, topi: 1.8, pipa: 2, gelang: 2 });
  K.pasang('corong', [[`${pipa([[0, 0, 0], [0, 0, 2], [0, -.5, 2.5]], .46)} | add(${bubutY([[0, 0], [.46, 0], [.86, .6], [0, .6]], 0, -.35, 2.45, 16)})`, ABU]], [...dua([[3.8, .8, b]]), ...dua([[4, .868, b]]), ...dua([[2.4, .74, 13.5]])]);
  K.sekoci(dua([[6.3, .79, b1]]), { L: 8, B: 2.5 }); K.sekoci(dua([[6.3, .865, b1]]), { L: 8, B: 2.5 });
  K.tiang('tiang_belakang', .756, 15, { z: 13.5, r: .26, andang: [[11, 5]] });
  K.add('alasmeriam', silinder(2.7, 2.2, 0, K.y(.955), 15, 'z', 24), ABU); K.pasang('bakmeriam', A.bak(2.8, 1.05, ABU), [[0, .955, 16.1]]); K.pasang('meriam', A.meriamSatu(.127, 4, 1.9, ABUTUA, false), [[0, .955, 16.1, 180]]);
  K.pasang('oerbur', A.oerlikon(ABUTUA), dua([[5.6, .9, b1, 120]])); K.pasang('oerburbak', A.bak(1.5, 1.05, ABU), dua([[5.6, .9, b1]]));
  K.tali('kawat', [[[0, .125, 31.4], [0, .405, 29.6]], [[0, .405, 29.6], [0, .756, 28]], [[0, .02, 15], [0, .125, 31]]]);
  K.pagarTepi(.02, .1, { jarak: 1.8 }); K.pagarTepi(.72, .985, { jarak: 1.8 });
  K.tingkap(.75, .95, 12, 1.4, .2);
  K.propeler('prop1', 0, .952, 3, 2.7, 4, { poros: 10, z0: 3.2 }); K.kemudi('kemudi', 0, .983, .6, 7.4, 3.6);
});

/* ---------- MULUT TANGKI ---------- kerah bundar 1,25 m, tutup bergerigi berengsel (r_tutup, engsel di +y), baut sayap keliling, lubang intip. */
buat('mulut-tangki-minyak', { nama: 'Mulut tangki minyak kapal', kelompok: KP, tahun: 1940, ukuran: [1.6, 1.9, 1.0], halus: 28 }, K => {
  K.add('alas', silinder(.78, .03, 0, 0, .015, 'z', 44), ABUTUA);
  K.add('kerah', `${silinder(.62, .6, 0, 0, .31, 'z', 48)} | add(${silinder(.70, .05, 0, 0, .585, 'z', 48)}) | cut(${silinder(.545, .8, 0, 0, .42, 'z', 48)})`, ABU);
  K.ulang('sirip', prismaX([[0, 0], [.10, 0], [.02, .42], [0, .42]], -.008, .008), keliling(12, .615, (x, y) => [x, y, .03]), ABU, keliling(12, .615, (x, y, d) => [0, 0, d - 90]));
  K.ulang('baut', `${silinder(.022, .17, 0, 0, .06, 'z', 10)} | add(${kotak(.12, .022, .035, 0, 0, .15, .008)}) | add(${silinder(.034, .03, 0, 0, .04, 'z', 6)})`, keliling(8, .665, (x, y) => [x, y, .58]), BAJA, keliling(8, .665, (x, y, d) => [0, 0, d]));
  K.add('r_tutup_piring', `${bubut([[0, .62], [.6, .62], [.71, .625], [.71, .665], [.6, .675], [.2, .73], [0, .735]], 44)}`, ABU);
  K.add('r_tutup_rusuk', jumlah(keliling(6, .36, (x, y, d) => `${kotak(.5, .022, .05, 0, 0, 0)} | rot(0,0,${f(d)}) | move(${f(x)},${f(y)},.70)`)), ABU);
  K.add('r_tutup_intip', `${silinder(.13, .1, .25, -.22, .74, 'z', 24)} | add(${silinder(.15, .025, .25, -.22, .8, 'z', 24)})`, BAJA); K.add('r_tutup_gagang', pipa([[-.16, -.5, .67], [-.16, -.5, .76], [.16, -.5, .76], [.16, -.5, .67]], .014), BESI);
  K.add('r_tutup_engsel', `${kotak(.10, .26, .045, -.16, .74, .66, .01)} | add(${kotak(.10, .26, .045, .16, .74, .66, .01)})`, BAJA); K.add('engsel', `${silinder(.03, .52, 0, .84, .64, 'x', 14)} | add(${kotak(.05, .10, .2, -.24, .80, .55)}) | add(${kotak(.05, .10, .2, .24, .80, .55)})`, BAJA);
  K.part('tutup', [0, .84, .64], ['x', -1.9, 0]);
});

/* ---------- RUMPUN KATUP ---------- empat pipa melintang geladak dengan flens, katup beroda, penampung tetes. */
const flens = (r, x, y, z, s = 'y') => `${silinder(r * 1.65, .05, x, y, z, s, 24)}`;
buat('rumpun-katup-dek', { nama: 'Rumpun katup muat geladak', kelompok: KP, tahun: 1940, ukuran: [4.2, 3.2, 1.65], halus: 28 }, K => {
  const X = [-1.5, -.5, .5, 1.5], R = .14;
  K.add('pipa', jumlah(X.map(x => pipa([[x, -1.55, .62], [x, .9, .62], [x, 1.25, .55], [x, 1.35, .2], [x, 1.35, 0]], R))), ABUTUA);
  K.add('flens', jumlah(X.flatMap(x => [-1.55, -.95, -.32, .32].map(y => flens(R, x, y, .62)))), ABU);
  K.ulang('mur', silinder(.018, .13, 0, 0, 0, 'y', 6), X.flatMap(x => [-.95, .32].flatMap(y => keliling(8, .19, (a, b) => [x + a, y, .62 + b]))), BESI);
  K.add('badan', jumlah(X.map(x => `${bola(.22, .27, .24, x, 0, .62, 20)} | add(${silinder(.09, .34, x, 0, .92, 'z', 16)}) | add(${silinder(.15, .05, x, 0, .86, 'z', 18)}) | add(${kotak(.05, .16, .36, x - .09, 0, 1.16, .008)}) | add(${kotak(.05, .16, .36, x + .09, 0, 1.16, .008)}) | add(${kotak(.26, .16, .05, x, 0, 1.34, .008)})`)), ABU);
  X.forEach((x, i) => { K.add(`r_roda${i}_lingkar`, `torus(.27,.021,segs=32,rings=10) | move(${f(x)},0,1.5) | add(${jumlah(keliling(5, .13, (a, b, d) => `${kotak(.27, .028, .016, 0, 0, 0)} | rot(0,0,${f(d)}) | move(${f(x + a)},${f(b)},1.5)`))}) | add(${silinder(.045, .06, x, 0, 1.5, 'z', 14)})`, MERAH); K.add('batang' + i, silinder(.022, .36, x, 0, 1.45, 'z', 12), BAJA); K.part('roda' + i, [x, 0, 1.5], ['y', -9, 9]); });
  K.add('kaki', jumlah([-1.05, .6].flatMap(y => [`${kotak(3.7, .1, .08, 0, y, .44, .01)}`, ...[-1.75, 0, 1.75].map(x => kotak(.09, .09, .44, x, y, .22, .008))])), ABUTUA);
  K.add('tampung', `${kotak(3.9, .7, .14, 0, -1.3, .07, .01)} | cut(${kotak(3.8, .6, .14, 0, -1.3, .11)})`, KARAT);
});

/* ---------- PIPA + TITIAN GELADAK, ruas 6 m ---------- titian berpagar setinggi 2,3 m, tiga pipa muat besar di bawahnya, satu pipa uap berbalut. */
buat('titian-pipa-dek', { nama: 'Titian dan pipa geladak tanker (6 m)', kelompok: KP, tahun: 1940, ukuran: [2.2, 6, 3.5], halus: 28 }, K => {
  const Y = [-3, 3];
  K.add('pipa', jumlah([-.62, 0, .62].map((x, i) => pipa([[x, Y[0], .5], [x, Y[1], .5]], i === 1 ? .2 : .16))), ABUTUA); K.add('uap', pipa([[.95, Y[0], .86], [.95, Y[1], .86]], .075), CAT('#c9c3b2', .9));
  K.add('flens', jumlah([-.62, 0, .62].flatMap((x, i) => [-1.55, -1.49, 1.49, 1.55].map(y => silinder(i === 1 ? .31 : .26, .05, x, y, .5, 'y', 24)))), ABU);
  K.ulang('mur', silinder(.017, .17, 0, 0, 0, 'y', 6), [-.62, 0, .62].flatMap((x, i) => [-1.52, 1.52].flatMap(y => keliling(8, i === 1 ? .255 : .21, (a, b) => [x + a, y, .5 + b]))), BESI);
  K.add('dudukan', jumlah([-2.4, .1, 2.4].map(y => `${kotak(2.0, .12, .10, .05, y, .26, .01)} | add(${kotak(.10, .10, .26, -.85, y, .13)}) | add(${kotak(.10, .10, .26, .95, y, .13)}) | add(${kotak(.05, .1, .62, .95, y, .55)})`)), ABUTUA);
  // tiang titian + palang silang
  K.add('tiang', jumlah([-2.4, 2.4].flatMap(y => [-.95, 1.08].map(x => kotak(.10, .10, 2.3, x, y, 1.15, .012)))), ABU); K.add('silang', jumlah([-2.4, 2.4].map(y => pipa([[-.95, y, .9], [1.08, y, 2.2]], .025))), ABU);
  K.add('gelagar', jumlah([-.66, .66].map(x => kotak(.08, 6, .16, x, 0, 2.24, .01))), ABU); K.ulang('papan', kotak(1.36, .17, .035, 0, 0, 0, .006), deretan(-2.9, 2.9, 30).map(y => [0, y, 2.34]), ABUTUA);
  K.add('gelagar_lintang', jumlah([-2.4, 2.4].map(y => kotak(2.14, .1, .12, .065, y, 2.12, .01))), ABU);
  K.add('pagar', jumlah([-1, 1].flatMap(s => [2.72, 3.06, 3.4].map(z => pipa([[s * .66, -3, z], [s * .66, 3, z]], z > 3.3 ? .024 : .014)))), ABU); K.ulang('pagar_tiang', `${silinder(.02, 1.06, 0, 0, .53, 'z', 10)} | add(${bola(.032, .032, .032, 0, 0, 1.06, 10)})`, [-1, 1].flatMap(s => [-2.25, -.75, .75, 2.25].map(y => [s * .66, y, 2.34])), ABU);
});

/* ---------- NOSEL SELANG ---------- ruang genggam seperti senapan: asal = gagang belakang, laras ke depan (-y Sculta = +z engine). */
buat('nosel-selang-api', { nama: 'Nosel selang pemadam', kelompok: KP, tahun: 1940, ukuran: [.16, .95, .16], halus: 28 }, K => {
  K.add('kerucut', bubutY([[0, .30], [.032, .30], [.030, .34], [.014, .72], [.018, .725], [.018, .75], [.009, .75], [0, .74]], 0, 0, 0, 26), KUNINGAN);
  K.add('kopling', bubutY([[0, .16], [.040, .16], [.046, .17], [.046, .22], [.040, .23], [.040, .27], [.046, .28], [.046, .31], [0, .31]], 0, 0, 0, 26), KUNINGAN); K.ulang('telinga', kotak(.022, .05, .02, 0, 0, 0, .004), keliling(3, .05, (x, z) => [x, -.195, z]), KUNINGAN);
  K.add('pegang', bubutY([[0, -.16], [.034, -.16], [.034, .165], [0, .165]], 0, 0, 0, 22), KARET); K.add('lilit', jumlah(deretan(-.13, .13, 9).map(d => `torus(.0355,.006,segs=20,rings=8) | rot(90,0,0) | move(0,${f(-d)},0)`)), TALI);
  K.add('ekor', bubutY([[0, -.20], [.042, -.20], [.042, -.15], [0, -.15]], 0, 0, 0, 22), KUNINGAN);
});

/* ---------- TELEPON KAPAL ---------- kotak dinding besi cor + bel + kait; gagangnya aset sendiri supaya bisa dipegang. */
buat('telepon-kapal', { nama: 'Telepon kapal dinding', kelompok: KP, tahun: 1940, ukuran: [.36, .2, .62], halus: 26 }, K => {
  K.add('alas', `${kotak(.32, .025, .56, 0, .0875, .3, .01)}`, ABUTUA); K.add('badan', `${kotak(.25, .13, .36, 0, .015, .34, .02)}`, ABU); K.add('muka', `${silinder(.085, .02, 0, -.055, .40, 'y', 30)}`, ABUTUA); K.add('kaca', silinder(.07, .012, 0, -.064, .40, 'y', 30), KACA_LAUT); K.add('jarum', `${kotak(.008, .004, .055, 0, 0, .02)} | rot(0,32,0) | move(0,-.071,.40)`, PUTIH);
  K.add('cincin', 'torus(.078,.009,segs=32,rings=8) | rot(90,0,0) | move(0,-.066,.40)', KUNINGAN); K.add('bel', jumlah([-.07, .07].map(x => bola(.05, .05, .034, x, .02, .545, 20))), KUNINGAN); K.add('pukul', `${silinder(.005, .05, 0, .02, .56, 'z', 8)} | add(${bola(.012, .012, .012, 0, .02, .585, 10)})`, BAJA);
  K.add('engkol', `${silinder(.012, .06, .15, .01, .27, 'x', 12)} | add(${kotak(.012, .022, .09, .18, .01, .235, .004)}) | add(${silinder(.012, .05, .205, .01, .195, 'x', 12)})`, BAJA); K.add('kait', pipa([[-.125, -.01, .47], [-.155, -.03, .47], [-.165, -.06, .455], [-.165, -.085, .475]], .008), KUNINGAN);
  K.ulang('baut', silinder(.011, .012, 0, 0, 0, 'y', 6), [[-.14, .06], [.14, .06], [-.14, .54], [.14, .54]].map(([x, z]) => [x, .072, z]), BAJA); K.add('pelat', kotak(.13, .006, .045, 0, -.052, .235, .003), KUNINGAN); K.add('pipa', pipa([[0, .07, .56], [0, .07, .62]], .013), ABU);
});
buat('gagang-telepon-kapal', { nama: 'Gagang telepon kapal', kelompok: KP, tahun: 1940, ukuran: [.06, .22, .08], halus: 26 }, K => {   // memanjang di y, muka dengar/bicara ke −z
  K.add('tangkai', pipa([[0, -.085, .012], [0, -.055, .032], [0, 0, .040], [0, .055, .032], [0, .085, .012]], .0125), HITAM); K.add('dengar', bubut([[0, -.022], [.022, -.022], [.029, -.012], [.026, .006], [.012, .018], [0, .018]].map(([r, z]) => [r, z]), 24) + ' | move(0,-.088,0)', HITAM); K.add('bicara', bubut([[0, -.028], [.026, -.028], [.031, -.018], [.026, .004], [.012, .016], [0, .016]], 24) + ' | move(0,.09,0)', HITAM); K.add('cincin', jumlah([-.088, .09].map(y => `torus(.027,.0028,segs=24,rings=8) | move(0,${y},-.006)`)), KUNINGAN);
});

/* ---------- PANEL TEKANAN RUANG MESIN ---------- tiga pengukur besar (jarum r_jarum0..2, sumbu y Sculta), roda katup, lampu, pipa. */
buat('panel-tekanan-mesin', { nama: 'Panel tekanan ruang mesin', kelompok: KP, tahun: 1940, ukuran: [1.5, .5, 1.5], halus: 26 }, K => {
  K.add('papan', kotak(1.4, .05, 1.2, 0, .12, .75, .015), ABUTUA); K.add('rangka', jumlah([-.68, .68].map(x => kotak(.07, .09, 1.35, x, .12, .7, .01))), ABU);
  const G = [[-.38, .98, .23], [.2, 1.02, .28], [.5, .5, .14]];
  G.forEach(([x, z, r], i) => { K.add('rumah' + i, `${silinder(r, .09, x, .07, z, 'y', 44)}`, HITAM); K.add('cincin' + i, `torus(${f(r * .97)},${f(r * .08)},segs=48,rings=10) | rot(90,0,0) | move(${f(x)},.022,${f(z)})`, KUNINGAN); K.add('piring' + i, silinder(r * .9, .008, x, .022, z, 'y', 44), CAT('#ece6d4', .8));
    K.ulang('garis' + i, kotak(r * .025, .004, r * .13), deretan(-130, 130, 14).map(d => [x + Math.sin(d / 57.3) * r * .74, .0165, z + Math.cos(d / 57.3) * r * .74]), HITAM, deretan(-130, 130, 14).map(d => [0, d, 0])); K.ulang('merah' + i, kotak(r * .1, .004, r * .07), deretan(92, 130, 8).map(d => [x + Math.sin(d / 57.3) * r * .60, .0166, z + Math.cos(d / 57.3) * r * .60]), MERAH, deretan(92, 130, 8).map(d => [0, d, 0]));
    K.add(`r_jarum${i}_a`, `${prismaX([[-.002, -r * .2], [.002, -r * .2], [.002, r * .68], [-.002, r * .68]], -r * .022, r * .022)} | move(${f(x)},.008,${f(z)}) | add(${silinder(r * .08, .012, x, .006, z, 'y', 20)})`, HITAM); K.part('jarum' + i, [x, .008, z], ['z', -2.3, 2.3]); });
  K.add('r_roda_a', `torus(.13,.015,segs=30,rings=10) | rot(90,0,0) | move(-.38,-.10,.48) | add(${jumlah([0, 60, 120].map(d => `${kotak(.25, .014, .018)} | rot(0,${d},0) | move(-.38,-.10,.48)`))}) | add(${silinder(.028, .05, -.38, -.10, .48, 'y', 16)})`, MERAH); K.part('roda', [-.38, -.10, .48], ['z', -9, 9]); K.add('batang', silinder(.016, .22, -.38, 0, .48, 'y', 12), BAJA);
  K.add('pipa', jumlah([pipa([[-.38, .1, .74], [-.38, .06, .62], [-.38, .06, .34], [-.38, .1, .2], [-.38, .1, 0]], .035), pipa([[.2, .1, .72], [.2, .05, .6], [.2, .05, .3], [.0, .05, .22], [.0, .08, 0]], .028), pipa([[.5, .1, .36], [.5, .06, .28], [.5, .08, 0]], .022)]), KUNINGAN); K.ulang('mur', silinder(.05, .03, 0, 0, 0, 'z', 6), [[-.38, .06, .6], [-.38, .06, .36], [.2, .05, .58], [.2, .05, .32], [.5, .06, .3]], BESI); K.ulang('baut', silinder(.014, .02, 0, 0, 0, 'y', 6), [-.62, -.3, .02, .34, .62].flatMap(x => [.2, 1.3].map(z => [x, .092, z])), BAJA);
});

/* ---------- BOLDER GANDA ---------- besi cor di tepi geladak, tambang baja melilit angka delapan. */
buat('bolder-tarik-kapal', { nama: 'Bolder ganda dengan tambang', kelompok: KP, tahun: 1940, ukuran: [.8, 1.9, .9], halus: 28 }, K => {
  K.add('alas', kotak(.72, 1.8, .06, 0, 0, .03, .015), ABUTUA); K.add('tiang', jumlah([-.52, .52].map(y => `${bubut([[0, .05], [.24, .05], [.21, .12], [.20, .74], [.25, .78], [.25, .84], [.2, .87], [0, .88]], 32)} | move(0,${y},0)`)), ABU);
  const lilit = z => { const a = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * 2 * Math.PI; a.push([.27 * Math.sin(2 * t), -.80 * Math.cos(t), z + .027 * Math.sin(t)]); } return pipa(a, .021); }; [.2, .31, .42].forEach(z => K.add('lilit', lilit(z), TALI));
});

/* ---------- KOTA BENTENG MALTA ---------- tembok batu kapur miring, dermaga di kaki (z 0 = permukaan air, dermaga z 1,6), rumah bertingkat berbalkon kayu, kubah, gardu intai. Muka menghadap −y. */
const KAPUR = CAT('#d8bd8c', .92), KAPUR2 = CAT('#c9a974', .92), KAPUR3 = CAT('#e2cca0', .92), BATU = M('stone', hex('#cdb07c'), .95), ATAP = CAT('#b98a62', .9), HIJAU = CAT('#4f6b56', .7), BIRU = CAT('#5a7484', .7), COKLAT = CAT('#6d4632', .8);
buat('kota-benteng-malta', { nama: 'Kota benteng pelabuhan Malta', kelompok: KP, tahun: 1942, ukuran: [170, 62, 60], halus: 28 }, K => {
  const acak = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  K.add('dermaga', kotak(170, 14, 4.6, 0, -23, -.7), BATU); K.ulang('dermaga_bibir', kotak(3.9, .7, .28, 0, 0, 0, .05), deretan(-82, 82, 42).map(x => [x, -29.8, 1.72]), KAPUR3); K.ulang('bolder', `${bubut([[0, 0], [.32, 0], [.24, .1], [.22, .6], [.36, .7], [.34, .86], [0, .9]], 18)}`, deretan(-72, 72, 13).map(x => [x, -28.4, 1.6]), HITAM);
  // tembok benteng: badan miring + dua bastion menonjol + sabuk bundar
  const tembok = (x0, x1, y0, y1, h, m = 2.6) => loftZ([[-1, [[x0 - m, y0 - m], [x1 + m, y0 - m], [x1 + m, y1], [x0 - m, y1]]], [h, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]]]);
  K.add('tembok', tembok(-82, 82, -13, 30, 17), KAPUR2); K.add('bastion', `${loftZ([[-1, [[-66, -26], [-38, -26], [-31, -12], [-31, 0], [-73, 0], [-73, -12]]], [19, [[-64, -23.4], [-40, -23.4], [-33.6, -11], [-33.6, 0], [-70.4, 0], [-70.4, -11]]]])} | add(${loftZ([[-1, [[40, -27], [70, -27], [78, -12], [78, 0], [32, 0], [32, -12]]], [21, [[42, -24.4], [68, -24.4], [75.4, -11], [75.4, 0], [34.6, 0], [34.6, -11]]]])})`, KAPUR);
  const sabuk = (T, z, r) => pipa(T.map(([x, y]) => [x, y, z]), r); K.add('sabuk', jumlah([sabuk([[-82.1, 0], [-82.1, -13.3], [82.1, -13.3], [82.1, 0]], 15.2, .35), sabuk([[-70.8, 0], [-70.8, -11.4], [-64.2, -23.9], [-39.8, -23.9], [-33.1, -11.4], [-33.1, 0]], 17, .35), sabuk([[34.1, 0], [34.1, -11.4], [41.8, -24.9], [68.2, -24.9], [75.9, -11.4], [75.9, 0]], 19, .35)]), KAPUR3);
  K.ulang('parapet', kotak(2.6, 1, 1.5, 0, 0, .7, .05), [...deretan(-79, -76, 1), ...deretan(-29, 29, 16)].map(x => [x, -12.6, 17]).concat(deretan(-62, -42, 6).map(x => [x, -22.9, 19]), deretan(44, 66, 7).map(x => [x, -23.9, 21])), KAPUR3);
  // gapura di tembok + jalan naik
  K.ulang('gapura', `${kotak(3.6, 1.2, 4.2, 0, 0, 2.1)} | add(cyl(1.8,1.2,segs=24,axis=y) | move(0,0,4.2))`, deretan(-24, 24, 5).map(x => [x, -15.05, 1.6]), GELAP); K.ulang('gapura_bingkai', `torus(2,.32,segs=28,rings=8) | rot(90,0,0) | move(0,0,4.2)`, deretan(-24, 24, 5).map(x => [x, -15.2, 1.6]), KAPUR3);
  K.ulang('lubang_meriam', kotak(1.6, 1, 1.2), [...deretan(-58, -46, 3).map(x => [x, -24.7, 12]), ...deretan(47, 63, 4).map(x => [x, -25.6, 13]), ...deretan(-24, 24, 5).map(x => [x, -13.8, 11.4])], GELAP);
  // gardu intai
  [[-40, -23, 19], [68, -24, 21], [42, -24, 21]].forEach(([x, y, z], i) => K.add('gardu' + i, `${bubut([[0, -2.4], [.4, -2.2], [1.5, -.4], [1.5, 2.6], [1.75, 2.7], [1.75, 2.95], [1.4, 3.4], [.8, 4.2], [.2, 4.7], [.2, 5.2], [0, 5.3]], 20)} | cut(${kotak(4, .5, 1.1, 0, 0, 1.6)}) | cut(${kotak(.5, 4, 1.1, 0, 0, 1.6)}) | move(${x},${y},${z})`, KAPUR3));
  // rumah bertingkat tiga deret
  const jend = [], balkon = [[], [], []], pintu = [], garis = []; let n = 0;
  [[-8, 17, 9, 0], [3, 17, 15, 1], [15, 17, 21, 2]].forEach(([y, z, h0, d]) => { let x = -80; while (x < 79) { const w = 6.5 + acak(n, 1) * 5, h = h0 + acak(n, 2) * 5, dl = 10; if (!(d === 1 && x > -12 && x < 13)) { K.add(`rumah${n}`, `${kotak(w - .02 * (n % 3), dl, h, x + w / 2, y + dl / 2, z + h / 2)} | add(${kotak(w + .3, dl + .3, .35, x + w / 2, y + dl / 2, z + h - .5)}) | cut(${kotak(w - .8, dl - .8, 1, x + w / 2, y + dl / 2, z + h)})`, [KAPUR, KAPUR3, KAPUR2][Math.floor(acak(n, 3) * 3)]);
      const nx = Math.max(2, Math.round(w / 2.6)), t0 = d === 0 ? 0 : d === 1 ? 9 : 15; for (let t = t0; t < h - 3; t += 3.4) for (let i = 0; i < nx; i++) { const xx = x + w * (i + .5) / nx, zz = z + t + 1.9; if (acak(n * 31 + i, t) < .24 && t > 0) balkon[Math.floor(acak(n, 7) * 3)].push([xx, y - .55, zz]); else if (t === 0 && i === 0) pintu.push([xx, y - .02, z + 1.25]); else jend.push([xx, y - .02, zz]); } }
      x += w; n++; } });
  K.ulang('jendela', kotak(1.0, .16, 1.7), jend, GELAP); K.ulang('ambang', kotak(1.4, .3, .16), jend.map(([x, y, z]) => [x, y - .05, z - .95]), KAPUR3); K.ulang('daun', jumlah([-.72, .72].map(x => kotak(.42, .1, 1.7, x, -.08, 0))), jend.filter((_, i) => acak(i, 9) < .5), HIJAU); K.ulang('pintu', kotak(1.3, .16, 2.5), pintu, COKLAT);
  balkon.forEach((L, i) => L.length && K.ulang('balkon' + i, `${kotak(1.9, 1.1, 2.4, 0, 0, 0, .04)} | cut(${jumlah([-.62, 0, .62].map(x => kotak(.46, .12, .95, x, -.52, .42)))}) | add(${kotak(2.1, 1.3, .16, 0, 0, 1.24)}) | add(${kotak(2.1, 1.3, .16, 0, 0, -1.24)}) | add(${kotak(.3, .9, .5, -.6, .1, -1.5)}) | add(${kotak(.3, .9, .5, .6, .1, -1.5)})`, L, [HIJAU, BIRU, COKLAT][i]));
  // gereja berkubah + menara
  const g = [0, 9]; K.add('gereja', `${kotak(21, 16, 22, g[0], g[1], 28)} | add(${kotak(22, 17, .7, g[0], g[1], 38.6)})`, KAPUR); K.add('tambur', silinder(7.4, 6, g[0], g[1], 41.8, 'z', 32), KAPUR3); K.ulang('tambur_jendela', kotak(1.3, .5, 3), keliling(12, 7.35, (x, y) => [g[0] + x, g[1] + y, 42]), GELAP, keliling(12, 7.35, (x, y, d) => [0, 0, d + 90])); K.add('kubah', `${bubut([[0, 0], [7.9, 0], [7.9, .5], [7.5, .7], [7.1, 3], [5.8, 5.6], [3.6, 7.6], [1.3, 8.6], [1.3, 11], [1.6, 11.2], [.9, 12.4], [.15, 13.2], [.12, 15], [0, 15]], 40)} | move(${g[0]},${g[1]},44.7)`, ATAP);
  K.ulang('kubah_rusuk', pipa([[7.7, 0, .7], [7.25, 0, 3], [5.95, 0, 5.6], [3.75, 0, 7.65], [1.4, 0, 8.65]], .22), keliling(12, 0, () => [g[0], g[1], 44.7]), KAPUR3, keliling(12, 1, (x, y, d) => [0, 0, d]));
  [-9.2, 9.2].forEach((x, i) => K.add('menara' + i, `${kotak(4.6, 4.6, 27, x, 1.6, 30.5)} | add(${kotak(5.2, 5.2, .6, x, 1.6, 39)}) | add(${kotak(5.2, 5.2, .6, x, 1.6, 44)}) | cut(${kotak(1.7, 7, 3, x, 1.6, 41.6)}) | cut(${kotak(7, 1.7, 3, x, 1.6, 41.6)}) | add(${bubut([[0, 0], [2.4, 0], [2, 1.6], [.7, 2.8], [.15, 3.2], [.12, 4.6], [0, 4.6]], 20)} | move(${x},1.6,44.2))`, KAPUR3));
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-malta.mjs', ASET);
