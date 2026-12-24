// Kit alutsista LAUT, berkas 3: kapal Perang Dunia II. Alat keluarga: kit-alut-laut.mjs
import { pabrik, tulis, ALAT, menara, deretan, keliling, jumlah, kotak, silinder, bola, pipa, prismaX, prismaZ, bubut, bubutY, badan, sayap, sirip, f, M, hex, P, pts2, CAT, KAYU, KANVAS, HITAM, BENING, LAMPU, PUTIH, BAJA, GELAP, MERAH_LUNAS, JINGGA, KACA_LAUT, KUNINGAN, GARIS_PUTIH, GARIS_KUNING, dua, pesawatBaling } from './kit-alut-laut.mjs';
export const DATA = {}, ASET = {};
const kapal = pabrik(ASET, DATA);
const A = ALAT, JATI = M('planks', hex('#a5946f'), .85);

/* ---------- KAPAL PERUSAK 1942 ---------- P 114,8 × L 12,1; draf 4,2. Ciri: geladak rata tanpa undakan, dua cerobong tipis miring, lima meriam 127 tunggal berumah, dua tabung torpedo lima laras di tengah. */
kapal('kapal-perusak-42', { nama: 'Kapal perusak geladak rata 1942', kelompok: 'Kapal perusak dan pengawal', acuan: 'Fletcher class', tahun: 1942, ukuran: [12.1, 114.8, 34], draf: 4.2 }, K => {
  const abu = CAT('#75828b', .65), dek = CAT('#46525c', .8);
  K.warna = { lam: abu, atas: abu, dek, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 114.8, B: 12, D: 7.2, T: 4.2, dek: [[0, 10.4], [.1, 9.2], [.25, 8.1], [.45, 7.3], [.8, 7.1], [1, 7.3]], haluan: [[0, 7], [2, 4.6], [4.2, 3.2], [10.4, 0]], buritan: [[0, 22], [1.4, 14], [2.8, 5], [3.8, 1.5], [7.3, 0]], masuk: .5, keluar: .42, tajam: [1.35, 1.9], tr: [[0, .1], [3, .25], [4.2, .5], [7.3, .62]], bulat: 2.2, datar: .4, bilga: 2.6, mekar: .02 });
  // bangunan depan: rumah geladak → anjungan tinggi → pengarah
  let z = K.blok('rumah', .245, .4, 7.6, 2.4, { bulat: [2.6, 0], tingkap: [[1.5, 5]], pintu: 2, pagar: true });
  z = K.blok('rumah2', .275, .375, 6, 2.4, { z, bulat: [2.6, 0], tingkap: [[1.5, 4]], pintu: 1, pagar: true });
  z = K.blok('anjungan', .3, .37, 5.6, 2.5, { z, bulat: [2.4, 0], jend: { z: 1.1, h: .8, sisi: .7, tiang: .9 } });
  z = K.blok('anjungan_atas', .315, .365, 4.2, 1.3, { z, bulat: [1.8, 0] });
  K.radar('pengarah', A.pengarah(abu), [0, .345, z]);
  // tiang + radar jaring
  K.tiang('tiang', .383, 17, { z: 12.2, r: .24, kaki: 4, andang: [[11, 7], [14.5, 4]] });
  K.radar('radar', A.jaring(5, 1.6, BAJA, .08), [0, .383, 29.6]);
  // cerobong, gudang mesin tengah
  let zt = K.blok('tengah', .4, .7, 4.6, 2.2, { pintu: 3, tingkap: [[1.4, 7]] });
  K.cerobong('cerobong1', .43, 8.2, 1.15, 2.1, { z: zt - .1, condong: 1.6, topi: 1.4 });
  K.cerobong('cerobong2', .56, 8.2, 1.15, 2.1, { z: zt - .1, condong: 1.6, topi: 1.4 });
  K.pasangPart('torp1', A.torpedoTabung(5, { cat: abu }), [0, .497, zt, 90], ['y', -.6, .6]);
  K.pasangPart('torp2', A.torpedoTabung(5, { cat: abu, perisai: true }), [0, .63, zt, 90], ['y', -.6, .6]);
  z = K.blok('belakang', .7, .84, 5.4, 2.4, { pintu: 2, tingkap: [[1.5, 4]], pagar: true });
  // lima meriam 127 mm
  const m = (barbet = 0) => menara({ gaya: 'perisai', w: 3.9, l: 4.8, t: 2.9, n: 1, kal: .1, pj: 4.4, cat: abu, barbet });
  K.meriam('m1', m(), 0, .145); K.meriam('m2', m(.1), 0, .225, { z: 10.6 }); K.meriam('m3', m(), 0, .725, { z, arah: 180 }); K.meriam('m4', m(), 0, .81, { z, arah: 180 }); K.meriam('m5', m(), 0, .895, { arah: 180 });
  K.blok('alas_m2', .2, .25, 4.6, 2.5, { bulat: [2.2, 1] });
  // antiudara
  const bf = [[-3.4, .4, 10.6, 20], [3.4, .4, 10.6, -20], [0, .765, z + .1, 180], [-3.6, .515, 9.6, 90 - 180], [3.6, .515, 9.6, 90]];
  K.pasang('bofors', A.bofors2(abu), bf); K.pasang('bak', A.bak(1.9, 1.15, abu), bf);
  K.ulang('bak_kaki', silinder(.35, 2.5, 0, 0, -1.25), bf.map(([x, u, zz]) => [x, K.y(u), zz]), abu);
  K.pasang('oerlikon', A.oerlikon(abu), [-1, 1].flatMap(s => [[s * 4.6, .3, undefined, s * 80], [s * 4.8, .335, undefined, s * 90], [s * 5, .6, undefined, s * 90], [s * 4.9, .645, undefined, s * 100]]).concat([[0, .95, undefined, 180]]));
  K.pasang('rel', A.relBomDalam(abu), [[-2.2, .972], [2.2, .972]]);
  K.pasang('pelontar', A.pelontarBom(abu), [-1, 1].flatMap(s => [.68, .71, .74].map(u => [s * 5, u, undefined, s > 0 ? 0 : 180])));
  K.sekoci([[-4.6, .43, 8.2]], { L: 7, B: 2 }); K.sekoci([[4.6, .43, 8.2]], { L: 7, B: 2 });
  K.pasang('sorot', A.sorot(.55, abu), [[-2.3, .5, 13], [2.3, .5, 13]]); K.add('sorot_alas', kotak(5.4, 1.6, .15, 0, K.y(.5), 12.95), abu); K.add('sorot_tiang', silinder(.4, 3.5, 0, K.y(.5), 11.3), abu);
  K.pagarTepi(.02, .97); K.tingkap(.08, .3, 12, 2.6, .17); K.jangkar(.05, 2.2, .8); K.perlengkapan({ palka: [[0, .11], [0, .93]], corong: [[-2, .2], [2, .2]], tangga: [[2.6, .7, 7.2, 9.6]] });
  K.lampuJalan(.31, 3, 15.4);
  K.tali('kawat', [[[0, .383, 28.5], [0, .59, 18], [0, .75, 12.5]], [[0, .02, 11], [0, .383, 26.6]]]);
  K.add('tiang_belakang', silinder(.12, 7, 0, K.y(.69), 12.5), abu);
  [-1, 1].forEach((s, i) => K.propeler('prop' + (i + 1), s * 2.4, .93, 1.55, 1.75, 4, { poros: 12, x0: s * 1.6, z0: 2.3 }));
  K.kemudi('kemudi', 0, .965, .4, 3.4, 3);
});


/* =====================================================================================================
   KAPAL TEMPUR DAN PENJELAJAH
   ===================================================================================================== */
const KG = Array.from({ length: 9 }, (_, i) => (i ? `prop${i}` : ''));
/** tiga/empat baling-baling + kemudi baku kapal besar */
function dorongan(K, { R = 2.4, u = .925, x = [3.5, 8], z = 2.6, kemudi = [0], c = 6, tinggi = 6, uk = .955 } = {}) {
  let n = 0; x.forEach(v => (v ? [-v, v] : [0]).forEach(q => K.propeler('prop' + ++n, q, u - Math.abs(q) * .003, z + Math.abs(q) * .08, R, 4, { poros: K.L * .09, x0: q * .7, z0: z + 1.4 })));
  kemudi.forEach((q, i) => K.kemudi('kemudi' + (i || ''), q, uk, .8, tinggi, c, { t: .16 }));
}

/* ---------- KAPAL TEMPUR JERMAN ---------- P 251 × L 36; draf 9,3. Ciri: haluan melengkung, empat menara ganda (2 depan bertingkat, 2 belakang bertingkat), menara komando tebal dengan kubah pengukur jarak, satu cerobong besar bertopi, hanggar di samping cerobong. */
function kapalTempurJerman(K, { belang } = {}) {
  const abu = CAT('#8d9594', .6), tua = CAT('#565d60', .65);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP, belang };
  K.lambung({ L: 251, B: 36, D: 15, T: 9.3, dek: [[0, 19.2], [.08, 17], [.2, 15.4], [.4, 15], [.85, 15], [1, 15.8]], haluan: [[0, 9], [3, 5.5], [9.3, 6.5], [13, 4.5], [19.2, 0]], buritan: [[0, 40], [4, 20], [7.5, 6], [9.3, 3], [15.8, 0]], masuk: .46, keluar: .4, tajam: [1.5, 2.05], tr: [[0, .05], [7, .16], [9.3, .3], [15, .42]], bulat: 2.1, bilga: 6, datar: .6 });
  const m = () => menara({ gaya: 'siku', w: 10.6, l: 13, t: 3.6, n: 2, kal: .36, pj: 14, jarak: 4, cat: abu, telinga: true });
  K.blok('alasb', .245, .315, 17, 2.8, { bulat: [6, 0], tingkap: [[1.6, 5]], atap: .1 });
  K.meriam('m1', m(), 0, .215, { z: 16 }); K.meriam('m2', m(), 0, .287, { z: 18 }); K.meriam('m3', m(), 0, .713, { z: 18, arah: 180 }); K.meriam('m4', m(), 0, .787, { z: 16, arah: 180 });
  K.pasang('barbet', [[`cyl(5.2,1.6,segs=30)`, abu]], [[0, .215, 15.4], [0, .287, 17.6], [0, .713, 17.6], [0, .787, 15.4]]);
  let z = K.blok('geladak1', .315, .715, 25, 2.8, { bulat: [5, 4], tingkap: [[1.6, 22]], pintu: 5, pagar: true });
  let z2 = K.blok('geladak2', .33, .475, 18, 2.7, { z, bulat: [5, 2], tingkap: [[1.5, 9]], pintu: 2, pagar: true });
  K.blok('hanggar', .505, .56, 19, 5.4, { z, pot: [1, 1], pintu: 1, kotakjend: [[3.4, 3, 2.4, .8]] });
  K.blok('geladak3', .56, .69, 15, 2.7, { z, bulat: [2, 4], tingkap: [[1.5, 9]], pintu: 2, pagar: true });
  // menara komando
  let z3 = K.blok('anjungan', .345, .4, 14, 2.7, { z: z2, bulat: [5, 1], jend: { z: 1.2, h: .9, sisi: .6, tiang: 1.3 }, pagar: true });
  K.blok('sayap_anjungan', .362, .376, 27, .3, { z: z2 + 2.4 }); 
  K.blok('menara', .372, .397, 8, 11.5, { z: z3, bulat: [3.4, 2.4], tingkap: [[2, 2], [5, 2], [8, 2]], tempelan: false });
  [3.4, 7.2].forEach((q, i) => K.blok('balkon' + i, .366, .401, 11 - i, .35, { z: z3 + q, bulat: [4, 2], pagar: true }));
  K.radar('pengukur1', A.pengukur(10.5, abu), [0, .383, z3 + 11.5]); K.radar('radar1', A.jaring(4, 2.4, BAJA, .1), [0, .383, z3 + 14.2]);
  K.radar('pengukur2', A.pengukur(7, abu), [0, .338, z2]); K.radar('pengukur3', A.pengukur(10.5, abu), [0, .655, z + 2.8]);
  K.cerobong('cerobong', .49, 15.5, 3.9, 6.6, { z: z - .1, condong: 1, topi: 2.4, topiBahan: tua, tudung: true, pipa: 4 });
  K.blok('balkon_cerobong', .474, .505, 14, .4, { z: z + 7, bulat: [4, 4], pagar: true });
  K.pasang('sorot', A.sorot(.9, abu), dua([[5.6, .478, z + 7.5, 60], [5.6, .5, z + 7.5, 110]]));
  K.tiang('tiang', .605, 25, { z: z + 2.7, r: .42, kaki: 6, andang: [[13, 11], [19, 6]] });
  // meriam 150 mm ganda (3 per sisi) + 105 mm
  const s15 = () => menara({ gaya: 'siku', w: 5.6, l: 6.6, t: 2.6, n: 2, kal: .16, pj: 6, jarak: 1.9, cat: abu });
  [.355, .445, .55].forEach((u, i) => [-1, 1].forEach(s => { K.add('alas15', silinder(3, 2.4, s * 13.8, K.y(u), 15.9, 'z', 24), abu); K.meriam((s < 0 ? 'sl' : 'sr') + (i + 1), s15(), s * 13.8, u, { z: 17, arah: s * (i === 2 ? 178 : 4), gerak: ['y', -1, 1] }); }));
  K.pasang('m105', menara({ gaya: 'terbuka', w: 3.6, l: 4, t: 2.4, n: 2, kal: .09, pj: 4, cat: abu }).semua, dua([[10.6, .425, z, 80], [10.4, .468, z, 90], [10.4, .585, z, 90], [10.2, .63, z, 100]]));
  K.pasang('pengarah', A.kubah(1.5, abu, 1.2), dua([[6.4, .4, z2]])); K.pasang('pengarah2', A.kubah(1.5, abu, 1.2), [[0, .575, z + 2.8], [0, .68, z + 2.8]]);
  K.pasang('aa20', A.oerlikon(abu), dua([[6, .36, z3], [5, .41, z2], [8, .52, z + 5.5, 90], [6, .6, z + 2.8, 90], [6, .67, z + 2.8, 120], [6, .1, undefined, 60], [9, .85, undefined, 120], [5, .95, undefined, 150]]));
  K.pasang('ketapel_dek', A.ketapel(30), [[0, .533, z - .4, 90]].map(q => [0, .5345, z - .6, 90]).slice(0, 0)); 
  K.sekoci(dua([[9.3, .47, z + 3.2], [9.8, .52, z + 5.6]].slice(0, 1)).map(([x, u, q]) => [x, u, q]), { L: 11, B: 3 }); K.pasang('derek', A.derek(9, 13, abu), dua([[8.6, .567, z, 30]]));
  K.pagarTepi(.015, .985, { jarak: 3.4 }); K.tingkap(.05, .95, 46, 3.2, .24); K.jangkar(.04, 3.6, 1.5); K.strip('sabuk', .2, .82, () => 11.2, .22, abu, 24);
  K.perlengkapan({ palka: [[0, .15], [0, .87], [0, .92]], corong: dua([[4, .17], [5, .86]]), kapstan: .085, tangga: [[6, .72, 15, z]] });
  K.lampuJalan(.36, 7, z2 + 1.6); K.tali('kawat', [[[0, .02, 19.5], [0, .383, z3 + 14]], [[0, .383, z3 + 13], [0, .605, z + 26]], [[0, .605, z + 26], [0, .985, 16.4]]]);
  dorongan(K, { R: 2.4, u: .918, x: [0, 5.5], z: 2.5, kemudi: [-2.6, 2.6], c: 6, tinggi: 7.4 });
}
kapal('kapal-tempur-besar-40', { nama: 'Kapal tempur besar 1940', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Bismarck', tahun: 1940, ukuran: [36, 251, 50], draf: 9.3 }, K => kapalTempurJerman(K));
kapal('kapal-tempur-belang-42', { nama: 'Kapal tempur belang fyord 1942', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Tirpitz (kamuflase)', tahun: 1942, ukuran: [36, 251, 50], draf: 9.3 }, K => {
  const g = CAT('#4a5458', .65), h = CAT('#5f6f5a', .65);
  kapalTempurJerman(K, { belang: [[g, [[-.01, 0], [.1, 0], [.16, 25], [-.01, 25]]], [h, [[.2, 0], [.29, 0], [.24, 25], [.17, 25]]], [g, [[.38, 0], [.5, 0], [.56, 25], [.46, 25]]], [h, [[.6, 0], [.68, 0], [.72, 25], [.66, 25]]], [g, [[.82, 0], [.96, 0], [.9, 25], [.79, 25]]]] });
});

/* ---------- KAPAL TEMPUR RAKSASA 1941 ---------- P 263 × L 38,9; draf 10,4. Ciri: tiga menara tiga laras 460 mm, geladak bergelombang, menara komando ramping tinggi dengan lengan pengukur 15 m, cerobong sangat miring, gugus antiudara bertumpuk. */
kapal('kapal-tempur-raksasa-41', { nama: 'Kapal tempur raksasa 1941', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Yamato', tahun: 1941, ukuran: [38.9, 263, 56], draf: 10.4 }, K => {
  const abu = CAT('#6f7676', .62);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 263, B: 38.9, D: 17.5, T: 10.4, dek: [[0, 21.5], [.06, 19.8], [.16, 17.4], [.27, 16.2], [.33, 17.2], [.42, 18.2], [.72, 18], [.78, 15.8], [1, 15.4]], haluan: [[0, 14], [4, 8], [10.4, 9], [15, 5.5], [21.5, 0]], buritan: [[0, 46], [5, 22], [8.5, 8], [10.4, 3], [15.4, 0]], masuk: .5, keluar: .42, tajam: [1.4, 1.75], tr: [[0, .05], [8, .15], [10.4, .28], [15.4, .4]], bulat: 1.9, bilga: 6, datar: .66 });
  K.add('gembung', badan([[K.y(.003), .5, .5, .6, 3.6], [K.y(.02), 2.2, 2.4, 2.8, 3.6], [K.y(.05), 2.6, 2.8, 3, 3.6], [K.y(.12), .8, 1.5, 2.6, 3.4]], { seg: 18 }), MERAH_LUNAS);
  const m = () => menara({ gaya: 'datar', w: 14.2, l: 18, t: 4, n: 3, kal: .44, pj: 16.5, jarak: 3.4, cat: abu, telinga: true });
  K.pasang('barbet', [[`cyl(6.6,2.6,segs=32)`, abu]], [[0, .283, 16.2], [0, .352, 18.6], [0, .712, 18.4]]);
  K.meriam('m1', m(), 0, .283, { z: 17.4 }); K.meriam('m2', m(), 0, .352, { z: 20 }); K.meriam('m3', m(), 0, .712, { z: 19.6, arah: 180 });
  let z = K.blok('geladak1', .385, .672, 20, 3, { bulat: [6, 4], tingkap: [[1.7, 14]], pintu: 4, pagar: true });
  let z2 = K.blok('geladak2', .4, .635, 14, 2.8, { z, bulat: [5, 3], tingkap: [[1.6, 10]], pintu: 2, pagar: true });
  const s15 = () => menara({ gaya: 'datar', w: 6.6, l: 7.6, t: 2.6, n: 3, kal: .16, pj: 6.4, jarak: 1.5, cat: abu });
  K.meriam('m4', s15(), 0, .4, { z }); K.meriam('m5', s15(), 0, .655, { z, arah: 180 });
  // menara komando bertumpuk
  let z3 = K.blok('komando1', .432, .47, 11, 3, { z: z2, bulat: [5, 3], jend: { z: 1.6, h: .8, sisi: .5, tiang: 1.1 }, pagar: true });
  [[8.4, 3], [7.4, 3], [6.6, 3.2], [6, 3]].forEach(([w, h], i) => { z3 = K.blok('komando' + (i + 2), .438 + i * .001, .468 - i * .002, w, h, { z: z3, bulat: [w * .48, w * .4], ...(i % 2 ? { jend: { z: h * .5, h: .7, sisi: .7, tiang: 1 } } : { tingkap: [[1.6, 2]] }), atap: 1.1, pagar: true, tempelan: false }); });
  K.radar('pengukur1', A.pengukur(15.5, abu), [0, .452, z3]); K.pasang('radar', A.jaring(2.4, 3.6, BAJA, .1), dua([[4.8, .447, z3 + 1.6]]));
  K.cerobong('cerobong', .52, 17, 3.6, 6.8, { z: z2 - .3, condong: 7.5, topi: 3.4, pipa: 4, tudung: true });
  K.tiang('tiang', .585, 22, { z: z2, r: .45, kaki: 6, condong: 5, andang: [[12, 13], [17, 7]] });
  K.radar('pengukur2', A.pengukur(10, abu), [0, .622, z2]); K.radar('pengukur3', A.pengukur(6, abu), [0, .49, z2 + 2]);
  // antiudara bertumpuk di tengah
  const u5 = menara({ gaya: 'perisai', w: 4, l: 4.6, t: 2.6, n: 2, kal: .09, pj: 3.6, jarak: 1.1, cat: abu }).semua, tiga = A.tiga25(abu), b = A.bak(2.2, 1.1, abu);
  const L5 = dua([[13.6, .478, 21.6, 90], [13.6, .512, 21.6, 90], [13.6, .546, 21.6, 90], [10.4, .495, 24, 90], [10.4, .529, 24, 90], [10.4, .563, 24, 90]]);
  K.pasang('m127', u5, L5); K.ulang('m127_alas', `cyl(2.6,4,segs=20) | move(0,0,-2)`, L5.map(([x, u, q]) => [x, K.y(u), q]), abu);
  const L3 = dua([[12.6, .425, 18.2, 70], [13.4, .45, 18.3, 80], [13.4, .58, 18.2, 95], [12.8, .605, 18.2, 100], [12, .63, 18.2, 110], [8, .67, 18.1, 130], [6.4, .43, z2, 60], [7, .6, z2, 100], [10, .83, 15.8, 150], [8, .87, 15.7, 150]]);
  K.pasang('m25', tiga, L3); K.pasang('m25bak', b, L3);
  K.pasang('sorot', A.sorot(1, abu), dua([[5, .5, z2 + 5, 90], [5, .535, z2 + 5, 90]])); K.blok('alas_sorot', .495, .54, 13, .4, { z: z2 + 4.6 });
  // buritan: ketapel, derek, pesawat apung
  K.pasangPart('ketapell', A.ketapel(19), [-12, .905, undefined, 0], ['y', 0, .9]); K.pasangPart('ketapelr', A.ketapel(19), [12, .905, undefined, 0], ['y', 0, -.9]);
  K.pasang('pesawat', A.pesawatApung(CAT('#56684f')), [[-12, .905, 15.7 + 1.0, 0], [4, .89, 14.7, 25]]); K.pasang('derek', A.derek(6, 14, abu), [[0, .985, undefined, 200]]);
  K.pagarTepi(.015, .985, { jarak: 3.6 }); K.tingkap(.05, .95, 40, 3.4, .25); K.jangkar(.05, 4.4, 1.7); K.strip('sabuk', .22, .8, () => 13.2, .25, abu, 24);
  K.perlengkapan({ palka: [[0, .14], [0, .2], [0, .8]], kapstan: .1, corong: dua([[5, .22], [7, .79]]), tangga: [[5, .68, 18, z]] }); K.lampuJalan(.44, 5.6, z2 + 2.4);
  K.tali('kawat', [[[0, .02, 21.8], [0, .45, z3 + 3]], [[0, .605, z2 + 21], [0, .985, 21]]]);
  dorongan(K, { R: 2.9, u: .915, x: [4.5, 10], z: 3, kemudi: [0], c: 8, tinggi: 8 });
});

/* ---------- KAPAL TEMPUR CEPAT 1943 ---------- P 270,4 × L 33; draf 11. Ciri: haluan panjang ramping seperti leher botol, tiga menara tiga laras, dua cerobong, menara pengarah tinggi, sepuluh kubah 127 mm ganda. */
kapal('kapal-tempur-cepat-43', { nama: 'Kapal tempur cepat 1943', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Iowa', tahun: 1943, ukuran: [33, 270.4, 63], draf: 11 }, K => {
  const abu = CAT('#7d8890', .6), dek = CAT('#56636c', .8);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 270.4, B: 33, D: 16.5, T: 11, dek: [[0, 22], [.1, 19], [.24, 17], [.4, 16.5], [.85, 16.5], [1, 17.4]], haluan: [[0, 13], [4, 8.5], [11, 9], [16, 5.5], [22, 0]], buritan: [[0, 46], [5, 22], [9, 8], [11, 3], [17.4, 0]], masuk: [[0, .5], [11, .46], [22, .42]], keluar: .36, tajam: [1.02, 1.12], tr: [[0, .05], [8, .2], [11, .36], [17, .5]], bulat: 2.2, bilga: 6, datar: .62 });
  K.add('gembung', badan([[K.y(.012), .4, .5, .6, 3.2], [K.y(.03), 1.8, 2.2, 2.6, 3.2], [K.y(.06), 2, 2.4, 2.6, 3.2], [K.y(.12), .8, 1.5, 2.4, 3.2]], { seg: 18 }), MERAH_LUNAS);
  const m = () => menara({ gaya: 'siku', w: 12.2, l: 15.6, t: 3.5, n: 3, kal: .38, pj: 15.5, jarak: 3.1, cat: abu, telinga: true });
  K.pasang('barbet', [[`cyl(5.8,2.4,segs=32)`, abu]], [[0, .29, 16.4], [0, .357, 18.8], [0, .74, 16.6]]);
  K.meriam('m1', m(), 0, .29, { z: 17.6 }); K.meriam('m2', m(), 0, .357, { z: 20 }); K.meriam('m3', m(), 0, .74, { z: 17.8, arah: 180 });
  let z = K.blok('geladak1', .385, .7, 22, 3, { bulat: [7, 4], tingkap: [[1.7, 18]], pintu: 5, pagar: true });
  let z2 = K.blok('geladak2', .4, .66, 13.5, 2.8, { z, bulat: [6, 3], tingkap: [[1.6, 12]], pintu: 3, pagar: true });
  let z3 = K.blok('anjungan', .402, .45, 10, 2.8, { z: z2, bulat: [4.6, 1], jend: { z: 1.3, h: .9, sisi: .7, tiang: 1.1 }, pagar: true });
  z3 = K.blok('menara1', .42, .452, 7.4, 6, { z: z3, bulat: [3.4, 2], tingkap: [[2, 2], [4.4, 2]], pagar: true });
  z3 = K.blok('menara2', .425, .449, 5.4, 6.5, { z: z3, bulat: [2.6, 1.6], tingkap: [[3, 2]], pagar: true, atap: .8 });
  K.radar('pengukur1', A.pengukur(8, abu), [0, .436, z3]); K.radar('radar1', A.jaring(3.6, 1.8, BAJA, .1), [0, .436, z3 + 2.4]); K.tiang('tiang', .449, 13, { z: z3 - 3, r: .28, andang: [[9, 6]] }); K.radar('radar2', A.jaring(5, 5, BAJA, .1), [0, .449, z3 + 9.8]);
  K.cerobong('cerobong1', .485, 13, 3, 5, { z: z2 - .2, condong: 1.2, topi: 2, pipa: 4 }); K.cerobong('cerobong2', .575, 12.5, 3, 5, { z: z2 - .2, condong: 1.2, topi: 2, pipa: 4 });
  z = K.blok('belakang', .62, .665, 8, 5.4, { z: z2, bulat: [2, 2], tingkap: [[2, 3], [4, 3]], pagar: true }); K.radar('pengukur2', A.pengukur(8, abu), [0, .645, z]);
  K.tiang('tiang2', .598, 20, { z: z2, r: .3, kaki: 5, andang: [[14, 8]] });
  const u5 = menara({ gaya: 'perisai', w: 4.7, l: 5, t: 3, n: 2, kal: .1, pj: 3.6, jarak: 1.5, cat: abu }).semua;
  const L5 = dua([[12.6, .43, 17.4, 60], [12.6, .53, 17.4, 60], [12.6, .63, 17.4, 120], [9.4, .478, 22.6, 90], [9.4, .582, 22.6, 90]]);
  K.pasang('m127', u5, L5); K.ulang('m127_alas', `cyl(2.6,4,segs=20) | move(0,0,-1.95)`, L5.map(([x, u, q]) => [x, K.y(u), q]), abu);
  K.pasang('pengarah', A.pengarah(abu), [...dua([[6.4, .51, z2 + 1.4, 90]]), [0, .405, z2 + 2.9], [0, .61, z2 + 2]]);
  const b4 = [[0, .375, 19.7 + .1], ...dua([[8, .41, z2, 60], [6.6, .5, z2, 90], [6.6, .555, z2, 90], [7.8, .61, z2, 100], [6.5, .69, 19.6, 130], [10, .83, 16.6, 140], [6, .955, 17.2, 170], [4.6, .1, 19.1, 30]])].slice(1);
  K.pasang('b40', A.bofors4(abu), b4); K.pasang('b40bak', A.bak(2.7, 1.3, abu), b4);
  K.pasang('b20', A.oerlikon(abu), dua([[6.5, .16, undefined, 60], [7.6, .19, undefined, 70], [8.6, .22, undefined, 80], [14.8, .48, undefined, 90], [14.8, .58, undefined, 90], [13, .8, undefined, 90], [12, .86, undefined, 100], [9, .92, undefined, 120]]));
  K.pasangPart('ketapell', A.ketapel(20), [-7.5, .92, undefined, 0], ['y', 0, .9]); K.pasangPart('ketapelr', A.ketapel(20), [7.5, .92, undefined, 0], ['y', 0, -.9]); K.pasang('pesawat', A.pesawatApung(CAT('#3f5a75'), false), [[-7.5, .92, 18, 0], [7.5, .92, 18, 0]]); K.pasang('derek', A.derek(6, 12, abu), [[0, .986, undefined, 180]]);
  K.sekoci(dua([[9.5, .515, z2]]), { L: 8, B: 2.4 });
  K.pagarTepi(.015, .985, { jarak: 3.6 }); K.tingkap(.05, .25, 14, 3.4, .24); K.jangkar(.05, 4.6, 1.7); K.perlengkapan({ palka: [[0, .16], [0, .22], [0, .82]], kapstan: .1, corong: dua([[4, .25], [6, .79]]) }); K.lampuJalan(.41, 5, z2 + 2); K.strip('sabuk', .2, .8, () => 13.4, .2, abu, 24);
  dorongan(K, { R: 2.7, u: .91, x: [4, 9], z: 3, kemudi: [-4, 4], c: 6.5, tinggi: 8 });
});

/* ---------- KAPAL TEMPUR JELAJAH 1920 ---------- P 262,3 × L 31,8; draf 9,8. Ciri: sangat panjang, geladak buritan rendah, empat menara ganda, dua cerobong bundar tegak berjarak, tiang utama berkaki tiga dengan rumah pengamat. */
kapal('kapal-tempur-jelajah-20', { nama: 'Kapal tempur jelajah 1920', kelompok: 'Kapal tempur dan penjelajah', acuan: 'HMS Hood', tahun: 1920, ukuran: [31.8, 262.3, 52], draf: 9.8 }, K => {
  const abu = CAT('#7f898e', .6);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 262.3, B: 31.8, D: 15.5, T: 9.8, dek: [[0, 19.6], [.1, 17.2], [.25, 15.9], [.5, 15.5], [.745, 15.5], [.745, 12.9], [1, 13.6]], haluan: [[0, 7], [3, 4], [9.8, 3.4], [19.6, 0]], buritan: [[0, 44], [4, 22], [8, 7], [9.8, 3], [13.6, 0]], masuk: .46, keluar: .4, tajam: [1.45, 1.95], tr: [[0, .05], [8, .14], [13, .34]], bulat: 1.9, bilga: 5, datar: .6 });
  const m = () => menara({ gaya: 'datar', w: 10.4, l: 14, t: 3.5, n: 2, kal: .37, pj: 13, jarak: 3, cat: abu, telinga: true });
  K.pasang('barbet', [[`cyl(5.2,2.8,segs=30)`, abu]], [[0, .24, 15.4], [0, .305, 17.6], [0, .735, 15.3], [0, .8, 12.6]]);
  K.meriam('m1', m(), 0, .24, { z: 16.8 }); K.meriam('m2', m(), 0, .305, { z: 19 }); K.meriam('m3', m(), 0, .735, { z: 16.7, arah: 180 }); K.meriam('m4', m(), 0, .8, { z: 14, arah: 180 });
  let z = K.blok('geladak1', .335, .69, 20, 2.9, { bulat: [5, 4], tingkap: [[1.7, 20]], pintu: 5, pagar: true });
  let z2 = K.blok('geladak2', .35, .43, 13, 2.8, { z, bulat: [5, 1], tingkap: [[1.6, 5]], pintu: 1, pagar: true });
  K.blok('konning', .338, .358, 8, 6, { z, bulat: [3.8, 3], tingkap: [[4.4, 2, .3]], tempelan: false }); K.radar('pengukur1', A.pengukur(9, abu), [0, .348, z + 6]);
  let z3 = K.blok('anjungan', .37, .412, 11, 2.7, { z: z2, bulat: [4, 1], jend: { z: 1.2, h: .9, sisi: .6 }, pagar: true });
  z3 = K.blok('anjungan2', .375, .405, 9, 2.6, { z: z3, bulat: [3.6, 1], jend: { z: 1.2, h: .8, sisi: .6 }, pagar: true });
  K.tiang('tiang', .4, 26, { z: z3 - 5, r: .6, kaki: 9, andang: [[23, 10]] }); K.blok('pengamat', .386, .409, 5.6, 2.4, { z: z3 + 9.5, bulat: [2.4, 2.4], jend: { z: 1, h: .7, sisi: 1 }, atap: .4 }); K.radar('radar', A.bilahRadar(4, BAJA), [0, .397, z3 + 12]);
  K.cerobong('cerobong1', .465, 16, 3.6, 4.4, { z: z - .2, topi: 1.8, pipa: 4, kerucut: 1, tudung: true }); K.cerobong('cerobong2', .545, 16, 3.6, 4.4, { z: z - .2, topi: 1.8, pipa: 4, kerucut: 1, tudung: true });
  z2 = K.blok('belakang', .6, .675, 11, 2.8, { z, bulat: [2, 3], tingkap: [[1.6, 5]], pagar: true }); K.radar('pengukur2', A.pengukur(7, abu), [0, .665, z2]); K.tiang('tiang2', .615, 28, { z: z2, r: .5, kaki: 7, andang: [[20, 9]] });
  K.pasang('sorot', A.sorot(1, abu), dua([[3.4, .505, z + 5, 90], [3.4, .635, z2, 90]])); K.blok('alas_sorot', .497, .513, 9, 5, { z, pot: [1, 1] });
  K.pasang('m102', menara({ gaya: 'terbuka', w: 3, l: 3.6, t: 2.2, n: 2, kal: .08, pj: 3.4, cat: abu }).semua, dua([[11.4, .44, undefined, 90], [11.4, .5, undefined, 90], [11.4, .57, undefined, 90]]).concat([[0, .692, z, 180]]).slice(0, 6));
  K.pasang('pompom', A.pompom(abu), dua([[8, .432, z, 80]]).concat([[0, .69, 15.5, 180]])); K.pasang('m127', A.mitraliur(abu, 4), dua([[4.6, .42, z2, 90], [4, .67, z2, 110]]));
  K.sekoci(dua([[8.6, .49, z], [8.8, .585, z], [8.8, .635, z]]), { L: 9.5, B: 2.8 });
  K.pagarTepi(.015, .74, { jarak: 3.6 }); K.pagarTepi(.75, .985, { jarak: 3.6, n: 8 }); K.tingkap(.05, .72, 44, 3.2, .24); K.tingkap(.76, .97, 14, 3, .24); K.jangkar(.05, 4, 1.6); K.strip('sabuk', .2, .8, () => 12, .22, abu, 24);
  K.perlengkapan({ palka: [[0, .15], [0, .19], [0, .87], [0, .92]], kapstan: .09, corong: dua([[4, .21], [6, .32]]), tangga: [[7, .74, 12.9, 15.5, -1]] }); K.lampuJalan(.38, 5.5, z + 4.4);
  K.tali('kawat', [[[0, .02, 20], [0, .4, z3 + 18]], [[0, .4, z3 + 18], [0, .615, z2 + 26]], [[0, .615, z2 + 26], [0, .985, 14]]]);
  dorongan(K, { R: 2.4, u: .918, x: [4.4, 9], z: 2.6, kemudi: [0], c: 7, tinggi: 7 });
});

/* ---------- KAPAL TEMPUR TUA DIMODERNISASI 1937 ---------- P 196 × L 34; draf 9,4. Ciri: gemuk dan pendek, menara anjungan kotak besar, satu cerobong, hanggar pesawat melintang di belakangnya, perut menggembung. */
kapal('kapal-tempur-tua-37', { nama: 'Kapal tempur tua dimodernkan 1937', kelompok: 'Kapal tempur dan penjelajah', acuan: 'HMS Warspite', tahun: 1937, ukuran: [31.7, 196, 48], draf: 9.4 }, K => {
  const abu = CAT('#868f92', .6), tua = CAT('#59656c', .65);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP, belang: [[tua, [[.12, 0], [.3, 0], [.36, 25], [.22, 25]]], [tua, [[.52, 0], [.62, 0], [.72, 25], [.58, 25]]], [tua, [[.86, 0], [1.02, 0], [1.02, 25], [.9, 25]]]] };
  K.lambung({ L: 196, B: 30, D: 14.6, T: 9.4, dek: [[0, 17.6], [.12, 16], [.3, 15], [.7, 14.8], [.7, 12.4], [1, 12.8]], haluan: [[0, 6], [3, 1.5], [6, .6], [9.4, 1.6], [17.6, 0]], buritan: [[0, 34], [4, 16], [8, 5], [9.4, 2.4], [12.8, 0]], masuk: .38, keluar: .38, tajam: [1.6, 2], tr: [[0, .05], [8, .14], [12.8, .32]], bulat: 1.9, bilga: 4, datar: .7, tampang: [[0, .74], [2, .98], [4, 1.056], [8, 1.056], [10.4, 1], [18, 1]] });
  const m = () => menara({ gaya: 'datar', w: 9.8, l: 13, t: 3.4, n: 2, kal: .37, pj: 12.4, jarak: 2.9, cat: abu, telinga: true });
  K.pasang('barbet', [[`cyl(4.9,2.8,segs=30)`, abu]], [[0, .225, 15], [0, .302, 17.4], [0, .69, 14.6], [0, .775, 12.2]]);
  K.meriam('m1', m(), 0, .225, { z: 16.4 }); K.meriam('m2', m(), 0, .302, { z: 18.8 }); K.meriam('m3', m(), 0, .69, { z: 16, arah: 180 }); K.meriam('m4', m(), 0, .775, { z: 13.6, arah: 180 });
  let z = K.blok('geladak1', .34, .64, 21, 2.9, { bulat: [5, 3], tingkap: [[1.7, 13]], pintu: 3, pagar: true });
  let z2 = K.blok('anjungan1', .35, .415, 14, 5.6, { z, bulat: [3.6, 1], tingkap: [[1.6, 4], [4.2, 4]], pintu: 1, pagar: true });
  z2 = K.blok('anjungan2', .355, .41, 12.6, 5.2, { z: z2, bulat: [3.4, 1], tingkap: [[1.5, 3]], jend: { z: 3.4, h: .9, sisi: .7 }, pagar: true }); z2 = K.blok('anjungan3', .362, .405, 9, 2.6, { z: z2, bulat: [3, 1], pagar: true });
  K.radar('pengukur1', A.pengukur(9, abu), [0, .372, z2]); K.pasang('pengarah', A.pengarah(abu), dua([[3.2, .397, z2]]).map(q => [q[0], q[1], q[2]])); K.tiang('tiang', .408, 17, { z: z2 - 2, r: .35, kaki: 5, andang: [[12, 8]] });
  K.cerobong('cerobong', .475, 15, 3, 5.6, { z: z - .2, topi: 1.8, pipa: 4, tudung: true });
  K.blok('hanggar', .52, .575, 21, 6, { z, pot: [1.2, .4], kotakjend: [[4, 3, 1.6, .8]] }); K.pintuHanggar('pintu_hgr', .5755, z, 7, 4.8, { x: -5.6 }); K.pintuHanggar('pintu_hgr2', .5755, z, 7, 4.8, { x: 5.6 });
  K.pasangPart('ketapel', A.ketapel(23), [0, .603, z - .4, 90], ['y', -.2, .2]); K.pasang('pesawat', A.pesawatApung(CAT('#7c8487')), [[5, .603, z + 1.1, 90]]); K.pasang('derek', A.derek(9, 10, abu), dua([[9, .583, z, 50]]));
  K.tiang('tiang2', .64, 24, { z: 14.8, r: .4, kaki: 6, andang: [[16, 9]] });
  // kasemat 152 mm di sisi + 102 mm ganda
  K.pasang('kasemat', [[`cyl(1.7,2.2,segs=20) | move(0,0,1.1)`, abu], [`cyl(.17,6,segs=10,axis=y) | rot(-3,0,0) | move(0,-3.6,1.2)`, BAJA]], dua([[13.2, .37, 12.4, 12], [13.6, .42, 12.4, 12], [13.6, .47, 12.4, 12], [13.4, .52, 12.4, 12]]));
  K.pasang('m102', menara({ gaya: 'terbuka', w: 3, l: 3.6, t: 2.2, n: 2, kal: .08, pj: 3.4, cat: abu }).semua, dua([[11.6, .445, undefined, 90], [11.6, .5, undefined, 90]])); K.pasang('pompom', A.pompom(abu), dua([[7.6, .44, z, 80], [7.4, .5, z, 90]]));
  K.sekoci(dua([[8.6, .545, z + 6.1]]), { L: 9, B: 2.6, davit: false }); K.pasang('sorot', A.sorot(.9, abu), dua([[5, .458, z + 6, 90]])); K.blok('alas_sorot', .45, .5, 12.6, .4, { z: z + 5.6, pagar: true });
  K.pagarTepi(.015, .69, { jarak: 3.4 }); K.pagarTepi(.71, .985, { jarak: 3.4, n: 8 }); K.tingkap(.06, .66, 26, 3, .24); K.tingkap(.74, .97, 10, 2.6, .24); K.jangkar(.06, 3.6, 1.5);
  K.perlengkapan({ palka: [[0, .15], [0, .85], [0, .92]], kapstan: .1, corong: dua([[4, .17]]) }); K.lampuJalan(.36, 7, z + 4.6); K.tali('kawat', [[[0, .02, 18], [0, .408, z2 + 14]], [[0, .408, z2 + 14], [0, .64, 38]], [[0, .64, 38], [0, .985, 13.4]]]);
  dorongan(K, { R: 2.1, u: .912, x: [3.6, 7.6], z: 2.3, kemudi: [-2, 2], c: 5, tinggi: 7 });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-laut-3.mjs', ASET);
