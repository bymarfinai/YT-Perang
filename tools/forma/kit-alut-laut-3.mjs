// Kit alutsista LAUT, berkas 3: kapal Perang Dunia II. Alat keluarga: kit-alut-laut.mjs
import { pabrik, tulis, ALAT, menara, deretan, keliling, jumlah, kotak, silinder, bola, pipa, prismaX, prismaZ, bubut, bubutY, badan, sayap, sirip, f, M, hex, P, pts2, CAT, KAYU, KANVAS, HITAM, BENING, LAMPU, PUTIH, BAJA, GELAP, MERAH_LUNAS, JINGGA, KACA_LAUT, KUNINGAN, GARIS_PUTIH, GARIS_KUNING, dua, pesawatBaling, LAMPU_MERAH, TALI, BESI, KARET, faset, loftZ } from './kit-alut-laut.mjs';
export const DATA = {}, ASET = {};
const kapal = pabrik(ASET, DATA);
const A = ALAT, JATI = M('planks', hex('#9b8a66'), .85);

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
  K.lambung({ L: 251, B: 36, D: 15, T: 9.3, dek: [[0, 19.2], [.08, 17], [.2, 15.4], [.4, 15], [.85, 15], [1, 15.8]], haluan: [[0, 9], [3, 5.5], [9.3, 6.5], [13, 4.5], [19.2, 0]], buritan: [[0, 40], [4, 20], [7.5, 6], [9.3, 3], [15.8, 0]], masuk: .46, keluar: .4, tajam: [1.5, 2.05], tr: [[0, .05], [7, .2], [9.3, .42], [15, .55]], bulat: 2.1, bundar: .035, bilga: 6, datar: .6 });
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
  K.lambung({ L: 263, B: 38.9, D: 17.5, T: 10.4, dek: [[0, 21.5], [.06, 19.8], [.16, 17.4], [.27, 16.2], [.33, 17.2], [.42, 18.2], [.72, 18], [.78, 15.8], [1, 15.4]], haluan: [[0, 14], [4, 8], [10.4, 9], [15, 5.5], [21.5, 0]], buritan: [[0, 46], [5, 22], [8.5, 8], [10.4, 3], [15.4, 0]], masuk: .5, keluar: .42, tajam: [1.4, 1.75], tr: [[0, .05], [8, .2], [10.4, .36], [15.4, .5]], bundar: .035, bulat: 1.9, bilga: 6, datar: .66 });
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
  K.lambung({ L: 270.4, B: 33, D: 16.5, T: 11, dek: [[0, 22], [.1, 19], [.24, 17], [.4, 16.5], [.85, 16.5], [1, 17.4]], haluan: [[0, 13], [4, 8.5], [11, 9], [16, 5.5], [22, 0]], buritan: [[0, 46], [5, 22], [9, 8], [11, 3], [17.4, 0]], masuk: [[0, .5], [11, .46], [22, .42]], keluar: .36, tajam: [1.02, 1.12], tr: [[0, .05], [8, .25], [11, .45], [17, .6]], bundar: .03, bulat: 2.2, bilga: 6, datar: .62 });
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
  K.lambung({ L: 262.3, B: 31.8, D: 15.5, T: 9.8, dek: [[0, 19.6], [.1, 17.2], [.25, 15.9], [.5, 15.5], [.745, 15.5], [.745, 12.9], [1, 13.6]], haluan: [[0, 7], [3, 4], [9.8, 3.4], [19.6, 0]], buritan: [[0, 44], [4, 22], [8, 7], [9.8, 3], [13.6, 0]], masuk: .46, keluar: .4, tajam: [1.45, 1.95], tr: [[0, .05], [8, .2], [13, .5]], bundar: .045, bulat: 1.9, bilga: 5, datar: .6 });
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
  K.lambung({ L: 196, B: 30, D: 14.6, T: 9.4, dek: [[0, 17.6], [.12, 16], [.3, 15], [.7, 14.8], [.7, 12.4], [1, 12.8]], haluan: [[0, 6], [3, 1.5], [6, .6], [9.4, 1.6], [17.6, 0]], buritan: [[0, 34], [4, 16], [8, 5], [9.4, 2.4], [12.8, 0]], masuk: .38, keluar: .38, tajam: [1.6, 2], tr: [[0, .05], [8, .2], [12.8, .5]], bundar: .05, bulat: 1.9, bilga: 4, datar: .7, tampang: [[0, .74], [2, .98], [4, 1.056], [8, 1.056], [10.4, 1], [18, 1]] });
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

/* =====================================================================================================
   PENJELAJAH
   ===================================================================================================== */
/* ---------- PENJELAJAH BERAT JERMAN 1940 ---------- P 212,5 × L 21,7; draf 7,2. Ciri: mirip kapal tempurnya tetapi ramping: empat menara ganda 203, cerobong bertopi, menara komando, haluan melengkung. */
kapal('penjelajah-berat-40', { nama: 'Penjelajah berat 1940', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Prinz Eugen', tahun: 1940, ukuran: [21.7, 212.5, 42], draf: 7.2 }, K => {
  const abu = CAT('#939b9b', .6), tua = CAT('#555d61', .65);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 212.5, B: 21.7, D: 12, T: 7.2, dek: [[0, 16.4], [.1, 14], [.22, 12.4], [.5, 12], [.85, 12], [1, 12.6]], haluan: [[0, 9], [2, 6], [7.2, 6.5], [11, 4], [16.4, 0]], buritan: [[0, 34], [3, 18], [5.6, 6], [7.2, 3], [12.6, 0]], masuk: .46, keluar: .4, tajam: [1.45, 2], tr: [[0, .06], [6, .22], [12, .55]], bundar: .035, bilga: 4.5, datar: .55 });
  const m = () => menara({ gaya: 'siku', w: 6.8, l: 9, t: 2.8, n: 2, kal: .22, pj: 9.4, jarak: 2.4, cat: abu, telinga: true });
  K.blok('alasb', .27, .33, 11, 2.6, { bulat: [4, 0], tingkap: [[1.5, 3]] });
  K.pasang('barbet', [[`cyl(3.4,1.6,segs=28)`, abu]], [[0, .225, 12.6], [0, .295, 14.8], [0, .71, 14.8], [0, .785, 12.2]]);
  K.meriam('m1', m(), 0, .225, { z: 13.2 }); K.meriam('m2', m(), 0, .295, { z: 15.4 }); K.meriam('m3', m(), 0, .71, { z: 15.4, arah: 180 }); K.meriam('m4', m(), 0, .785, { z: 12.8, arah: 180 });
  let z = K.blok('geladak1', .325, .725, 15.5, 2.6, { bulat: [4, 3], tingkap: [[1.5, 20]], pintu: 5, pagar: true });
  let z2 = K.blok('geladak2', .34, .47, 11, 2.6, { z, bulat: [3.6, 2], tingkap: [[1.5, 6]], pagar: true });
  let z3 = K.blok('anjungan', .355, .405, 9.4, 2.6, { z: z2, bulat: [3.6, 1], jend: { z: 1.2, h: .8, sisi: .6 }, pagar: true });
  K.blok('sayap_anjungan', .372, .384, 18, .3, { z: z2 + 2.3 }); K.blok('menara', .38, .403, 5.4, 9, { z: z3, bulat: [2.4, 1.8], tingkap: [[2, 2], [5, 2]], tempelan: false });
  [3, 6].forEach((q, i) => K.blok('balkon' + i, .374, .407, 8 - i, .3, { z: z3 + q, bulat: [3, 2], pagar: true }));
  K.radar('pengukur1', A.pengukur(7.5, abu), [0, .391, z3 + 9]); K.radar('radar1', A.jaring(3.6, 2, BAJA, .09), [0, .391, z3 + 11.6]); K.radar('pengukur2', A.pengukur(6, abu), [0, .35, z2]); K.radar('pengukur3', A.pengukur(7.5, abu), [0, .665, z + 2.7]);
  K.cerobong('cerobong', .478, 13, 2.6, 5.4, { z: z - .1, condong: 1.2, topi: 2.6, topiBahan: tua, tudung: true, pipa: 4 }); K.blok('balkon_cerobong', .462, .494, 10, .3, { z: z + 6.4, bulat: [3, 3], pagar: true });
  K.blok('hanggar', .515, .565, 12, 5, { z, pot: [.8, .8], kotakjend: [[3.2, 3, 1.8, .7]] }); K.blok('geladak3', .575, .69, 10, 2.6, { z, bulat: [1, 3], tingkap: [[1.5, 6]], pagar: true });
  K.pasangPart('ketapel', A.ketapel(16), [0, .572, z + 4.2, 90], ['y', -.4, .4]); K.pasang('derek', A.derek(7, 11, abu), dua([[5, .578, z, 30]])); K.tiang('tiang', .61, 23, { z: z + 2.6, r: .36, kaki: 5, andang: [[12, 9], [17, 5]] });
  K.pasang('m105', menara({ gaya: 'terbuka', w: 3.4, l: 3.8, t: 2.3, n: 2, kal: .09, pj: 3.8, cat: abu }).semua, dua([[7.4, .44, z, 30], [7.4, .53, z, 90], [7.4, .63, z, 150]]));
  K.pasangPart('torp1', A.torpedoTabung(3, { cat: abu }), [-8.4, .49, undefined, 0], ['y', 0, -1.2]); K.pasangPart('torp2', A.torpedoTabung(3, { cat: abu }), [8.4, .49, undefined, 0], ['y', 0, 1.2]); K.pasang('torp_t', A.torpedoTabung(3, { cat: abu }), dua([[8.4, .65]]));
  K.pasang('kubah', A.kubah(1.3, abu, 1), [...dua([[4.6, .405, z2]]), [0, .635, z + 2.6]]); K.pasang('aa20', A.oerlikon(abu), dua([[6, .345, z, 60], [4, .37, z3, 60], [4.6, .6, z + 2.6, 90], [5, .72, z, 140], [5, .12, undefined, 40], [6, .87, undefined, 150], [4, .95, undefined, 160]]));
  K.sekoci(dua([[6.6, .455, z + 2.8]]), { L: 9, B: 2.6 }); K.pagarTepi(.015, .985, { jarak: 3 }); K.tingkap(.05, .95, 40, 2.8, .22); K.jangkar(.045, 3.2, 1.3); K.strip('sabuk', .25, .75, () => 8.8, .18, abu);
  K.perlengkapan({ palka: [[0, .15], [0, .87]], corong: dua([[3, .18]]), kapstan: .085 }); K.lampuJalan(.36, 4.7, z2 + 1.6); K.tali('kawat', [[[0, .02, 16.8], [0, .391, z3 + 13]], [[0, .391, z3 + 13], [0, .61, z + 25]], [[0, .61, z + 25], [0, .985, 13.2]]]);
  dorongan(K, { R: 2, u: .92, x: [0, 5], z: 2.2, kemudi: [0], c: 5.4, tinggi: 5.8 });
});

/* ---------- KAPAL TEMPUR SAKU 1936 ---------- P 186 × L 21,6; draf 7,3. Ciri: hanya dua menara besar tiga laras (depan & belakang), menara komando tunggal berbentuk pagoda ramping dengan radar jaring di depan, cerobong gemuk, delapan meriam samping berperisai. */
kapal('kapal-tempur-saku-36', { nama: 'Kapal tempur saku 1936', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Admiral Graf Spee', tahun: 1936, ukuran: [21.6, 186, 43], draf: 7.3 }, K => {
  const abu = CAT('#8f979a', .6);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 186, B: 21.6, D: 12, T: 7.3, dek: [[0, 15], [.12, 13], [.25, 12.2], [.79, 12], [.79, 9.6], [1, 10]], haluan: [[0, 6], [2, 2.4], [5, 1.2], [7.3, 2.6], [15, 0]], buritan: [[0, 30], [3, 15], [6, 5], [7.3, 2.4], [10, 0]], masuk: .44, keluar: .4, tajam: [1.5, 2], tr: [[0, .06], [6, .2], [10, .5]], bundar: .045, bilga: 4, datar: .6 });
  const m = () => menara({ gaya: 'siku', w: 10, l: 12, t: 3.2, n: 3, kal: .3, pj: 12, jarak: 2.6, cat: abu, telinga: true });
  K.pasang('barbet', [[`cyl(4.8,1.6,segs=30)`, abu]], [[0, .245, 12.4], [0, .735, 12.2]]); K.meriam('m1', m(), 0, .245, { z: 13 }); K.meriam('m2', m(), 0, .735, { z: 12.8, arah: 180 });
  let z = K.blok('geladak1', .32, .68, 13.4, 2.6, { bulat: [4, 3], tingkap: [[1.5, 16]], pintu: 4, pagar: true }), z2 = K.blok('geladak2', .335, .43, 10, 2.6, { z, bulat: [3.4, 2], tingkap: [[1.5, 5]], pagar: true });
  z2 = K.blok('anjungan', .345, .385, 8.6, 2.5, { z: z2, bulat: [3, 1], jend: { z: 1.2, h: .8, sisi: .6 }, pagar: true });
  let z3 = K.blok('menara', .36, .387, 4.6, 11, { z: z2, bulat: [2, 2], tingkap: [[2, 2], [5, 2], [8, 2]], tempelan: false }); [3.2, 6, 8.6].forEach((q, i) => K.blok('balkon' + i, .352, .39, 7.4 - i * .8, .3, { z: z2 + q, bulat: [2.6, 2], pagar: true }));
  K.pasang('sorot', A.sorot(.8, abu), dua([[2.6, .366, z2 + 6.4, 60]])); K.radar('pengukur1', A.pengukur(10, abu), [0, .374, z3]); K.pasang('radar', A.jaring(6, 2, BAJA, .1), [[0, .362, z3 + 1.4]]); K.radar('pengukur2', A.pengukur(9, abu), [0, .635, z]);
  K.cerobong('cerobong', .48, 13, 3, 4.6, { z: z - .1, topi: 1.8, tudung: true, pipa: 4 }); K.blok('balkon_cerobong', .462, .497, 10.4, .3, { z: z + 6, bulat: [3, 3], pagar: true }); K.tiang('tiang', .507, 24, { z, r: .34, kaki: 4, andang: [[17, 8]] });
  K.pasangPart('ketapel', A.ketapel(15), [0, .56, z, 90], ['y', -.7, .7]); K.pasang('pesawat', A.pesawatApung(CAT('#7f8a8c')), [[0, .56, z + 1.4, 90]]); K.pasang('derek', A.derek(7, 11, abu), dua([[5.6, .535, z, 40]]));
  const s15 = () => menara({ gaya: 'terbuka', w: 4, l: 4.6, t: 2.7, n: 1, kal: .16, pj: 6, cat: abu }); [.36, .435, .56, .635].forEach((u, i) => [-1, 1].forEach(s => K.meriam((s < 0 ? 'sl' : 'sr') + (i + 1), s15(), s * 8.5, u, { arah: s * (i < 2 ? 0 : 180), gerak: ['y', -1.2, 1.2] })));
  K.pasang('m105', menara({ gaya: 'terbuka', w: 3, l: 3.4, t: 2, n: 2, kal: .08, pj: 3.4, cat: abu }).semua, dua([[5, .52, z, 90]]).concat([[0, .67, z, 180]])); K.pasang('aa20', A.oerlikon(abu), dua([[5, .42, z2 - 2.5, 80], [5, .6, z, 90], [5, .14, undefined, 30], [5, .9, undefined, 150]]));
  K.pasangPart('torp1', A.torpedoTabung(4, { cat: abu, perisai: true }), [-4.6, .9, undefined, 0], ['y', 0, -1]); K.pasangPart('torp2', A.torpedoTabung(4, { cat: abu, perisai: true }), [4.6, .9, undefined, 0], ['y', 0, 1]);
  K.sekoci(dua([[7.6, .45, z + 2], [7.6, .505, z + 2]]), { L: 8.5, B: 2.5 }); K.pagarTepi(.015, .785, { jarak: 3 }); K.pagarTepi(.795, .985, { jarak: 3 }); K.tingkap(.06, .76, 32, 2.8, .22); K.tingkap(.82, .97, 7, 2.2, .22); K.jangkar(.05, 3, 1.3);
  K.perlengkapan({ palka: [[0, .15], [0, .84]], corong: dua([[3, .19]]), kapstan: .09 }); K.lampuJalan(.35, 4.3, z2 - 1); K.tali('kawat', [[[0, .02, 15.4], [0, .374, z3 + 2]], [[0, .374, z3 + 2], [0, .507, z + 23]], [[0, .507, z + 23], [0, .985, 10.6]]]);
  dorongan(K, { R: 2, u: .925, x: [4], z: 2.2, kemudi: [0], c: 5, tinggi: 5.6 });
});

/* ---------- PENJELAJAH BERAT ASIA 1932 ---------- P 203,8 × L 20,7; draf 6,3. Ciri: anjungan raksasa seperti benteng, lima menara ganda (tiga di depan bertingkat), cerobong depan condong bercabang + cerobong belakang tegak, geladak turun ke buritan. */
kapal('penjelajah-anjungan-besar-32', { nama: 'Penjelajah beranjungan raksasa 1932', kelompok: 'Kapal tempur dan penjelajah', acuan: 'Takao', tahun: 1932, ukuran: [20.7, 203.8, 40], draf: 6.3 }, K => {
  const abu = CAT('#6c7373', .62), lin = CAT('#5c4336', .85);
  K.warna = { lam: abu, atas: abu, dek: lin, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 203.8, B: 20, D: 11, T: 6.3, dek: [[0, 15], [.1, 12.8], [.25, 11.4], [.5, 11], [.72, 10.4], [.82, 8.6], [1, 8.4]], haluan: [[0, 12], [2, 8], [6.3, 6.6], [15, 0]], buritan: [[0, 36], [3, 18], [5, 6], [6.3, 2.6], [8.4, 0]], masuk: .48, keluar: .42, tajam: [1.4, 1.9], tr: [[0, .06], [5, .18], [8.4, .5]], bundar: .04, bilga: 3.6, datar: .5, tampang: [[0, .5], [.6, .72], [1.8, .9], [3.6, 1.035], [6.3, 1.035], [7.8, 1], [16, 1]] });
  const m = b => menara({ gaya: 'datar', w: 6, l: 8.4, t: 2.4, n: 2, kal: .2, pj: 8, jarak: 2, cat: abu, barbet: b, telinga: true });
  K.meriam('m1', m(.4), 0, .175); K.meriam('m2', m(3), 0, .235, { z: 11.4 }); K.meriam('m3', m(.4), 0, .295, { z: 11.2, gerak: ['y', -2, 2] }); K.meriam('m4', m(3), 0, .74, { z: 10, arah: 180 }); K.meriam('m5', m(.4), 0, .8, { z: 8.8, arah: 180 });
  let z = K.blok('geladak1', .335, .7, 13, 2.5, { z: 10.9, bulat: [3, 3], tingkap: [[1.4, 16]], pintu: 4, pagar: true });
  // benteng anjungan bertingkat, tiap tingkat menjorok
  let q = z; [[13, .345, .425], [13.4, .343, .422], [12.6, .345, .418], [11, .348, .414]].forEach(([w, a, b], i) => { q = K.blok('benteng' + i, a, b, w, 2.5, { z: q, pot: [3.6, 1.4], ...(i > 1 ? { jend: { z: 1.2, h: .75, sisi: .8, tiang: 1.2 } } : { tingkap: [[1.5, 5]] }), pagar: i === 3, atap: .3 }); });
  q = K.blok('benteng4', .358, .4, 6.4, 2.4, { z: q, bulat: [2.6, 2], jend: { z: 1, h: .7, sisi: .6 }, pagar: true }); K.radar('pengukur1', A.pengukur(6.6, abu), [0, .37, q]); K.pasang('pengarah', A.pengukur(4.6, abu), dua([[4.4, .4, q - 2.4]])); K.radar('radar', A.jaring(2.4, 3, BAJA, .08), [0, .385, q + .1]);
  K.tiang('tiang', .418, 24, { z: z + 2, r: .34, kaki: 5, andang: [[17, 9], [21, 5]] });
  K.cerobong('cerobong1', .455, 13.5, 2.4, 4.6, { z: z - .1, condong: 6, topi: 2.2, pipa: 3, tudung: true }); K.cerobong('cerobong1b', .485, 10, 1.4, 1.8, { z: z - .1, condong: 1.4, topi: 1.4, pipa: 0 }); K.cerobong('cerobong2', .535, 11.5, 1.9, 2.8, { z: z - .1, condong: 1, topi: 2, pipa: 2, tudung: true });
  K.tiang('tiang2', .59, 24, { z, r: .36, kaki: 6, andang: [[14, 9]] }); z2: { const z2 = K.blok('hanggar', .6, .69, 9, 4.2, { z, pot: [.8, 1], kotakjend: [[2.8, 4, 1.4, .7]], pagar: true }); K.radar('pengukur2', A.pengukur(5, abu), [0, .665, z2]); }
  K.pasangPart('ketapell', A.ketapel(16), [-8, .615, undefined, 0], ['y', 0, .9]); K.pasangPart('ketapelr', A.ketapel(16), [8, .615, undefined, 0], ['y', 0, -.9]); K.pasang('pesawat', A.pesawatApung(CAT('#59694f')), [[-8, .615, 12.2, 0], [8, .615, 12.2, 0]]);
  K.pasang('m120', menara({ gaya: 'terbuka', w: 3, l: 3.4, t: 2.2, n: 1, kal: .09, pj: 4, cat: abu }).semua, dua([[8.2, .455, undefined, 60], [8.2, .53, undefined, 100]])); K.pasang('aa25', A.tiga25(abu), dua([[5.2, .47, z, 80], [5.2, .52, z, 90], [5.4, .57, z, 100], [5.4, .695, z, 130], [6, .84, undefined, 140]]));
  [-1, 1].forEach(s => K.pasang('torp', A.torpedoTabung(4, { cat: abu, perisai: true }), [[s * 7.6, .5, 11, s * 20], [s * 7.6, .565, 10.9, s * 20]])); K.sekoci(dua([[6.8, .435, z + .2]]), { L: 9, B: 2.6 });
  K.pagarTepi(.015, .985, { jarak: 3 }); K.tingkap(.06, .96, 40, 2.4, .2); K.jangkar(.055, 3, 1.3); K.strip('rusuk', .1, .9, u => 8 - Math.max(0, u - .7) * 5, .14, abu, 24);
  K.perlengkapan({ palka: [[0, .13], [0, .87], [0, .93]], kapstan: .095, corong: dua([[3, .14]]) }); K.lampuJalan(.36, 6.6, z + 6); K.tali('kawat', [[[0, .02, 15.4], [0, .418, z + 24]], [[0, .418, z + 24], [0, .59, z + 23]], [[0, .59, z + 23], [0, .985, 9.4]]]);
  dorongan(K, { R: 1.9, u: .915, x: [3, 6.6], z: 2.1, kemudi: [0], c: 5, tinggi: 5 });
});

/* ---------- PENJELAJAH RINGAN DAZZLE 1939 ---------- P 187 × L 19,3 (21); draf 5,6. Ciri: empat menara tiga laras 152 mm, dua cerobong tegak lebar yang letaknya jauh ke belakang, dua tiang kaki tiga, kamuflase bidang biru-hijau. */
kapal('penjelajah-ringan-39', { nama: 'Penjelajah ringan belang 1939', kelompok: 'Kapal tempur dan penjelajah', acuan: 'HMS Belfast', tahun: 1939, ukuran: [21, 187, 41], draf: 5.6 }, K => {
  const abu = CAT('#a3acae', .6), biru = CAT('#5c7387', .62), tua = CAT('#454f55', .65), hijau = CAT('#7d9187', .62);
  K.warna = { lam: abu, atas: abu, dek: CAT('#59656b', .8), bawah: MERAH_LUNAS, garis: GELAP, belang: [[tua, [[.03, 0], [.13, 0], [.2, 25], [.06, 25]]], [biru, [[.24, 0], [.36, 0], [.46, 25], [.3, 25]]], [tua, [[.42, 0], [.55, 0], [.5, 25], [.47, 25]]], [hijau, [[.6, 0], [.7, 0], [.68, 25], [.56, 25]]], [biru, [[.76, 0], [.86, 0], [.95, 25], [.82, 25]]]] };
  K.lambung({ L: 187, B: 20.5, D: 11.6, T: 5.6, dek: [[0, 15], [.1, 13.2], [.25, 12], [.68, 11.6], [.68, 9.2], [1, 9.6]], haluan: [[0, 7], [2, 4], [5.6, 4.4], [15, 0]], buritan: [[0, 32], [2.6, 16], [4.6, 5], [5.6, 2.4], [9.6, 0]], masuk: .42, keluar: .4, tajam: [1.45, 2], tr: [[0, .06], [5, .24], [9.6, .55]], bundar: .045, bilga: 3.2, datar: .6 });
  const m = () => menara({ gaya: 'perisai', w: 7.4, l: 7.6, t: 2.6, n: 3, kal: .16, pj: 6.2, jarak: 1.9, cat: abu }); K.pasang('barbet', [[`cyl(3.5,2.2,segs=28)`, abu]], [[0, .215, 11.8], [0, .285, 14], [0, .72, 11.6], [0, .785, 9.2]]);
  K.meriam('m1', m(), 0, .215, { z: 12.9 }); K.meriam('m2', m(), 0, .285, { z: 15.1 }); K.meriam('m3', m(), 0, .72, { z: 12.7, arah: 180 }); K.meriam('m4', m(), 0, .785, { z: 10.3, arah: 180 });
  let z = K.blok('geladak1', .32, .67, 13.6, 2.6, { bulat: [4, 2], tingkap: [[1.5, 16]], pintu: 4, pagar: true });
  let z2 = K.blok('anjungan1', .33, .4, 11, 5, { z, bulat: [3.6, 1], tingkap: [[1.5, 4], [3.9, 4]], pagar: true, bahan: biru }); z2 = K.blok('anjungan2', .335, .39, 9.6, 2.6, { z: z2, bulat: [3.2, 1], jend: { z: 1.2, h: .85, sisi: .7 }, pagar: true }); z2 = K.blok('anjungan3', .345, .38, 6.6, 1.4, { z: z2, bulat: [2.4, 1], pagar: true });
  K.radar('pengarah', A.pengarah(abu), [0, .36, z2]); K.pasang('pengarah2', A.pengarah(abu), dua([[5.4, .4, z, 90]]));
  const kakiTiga = (n, u, zz, h) => { K.tiang(n, u, h, { z: zz, r: .32, kaki: 6, andang: [[h * .66, 9], [h * .85, 5]] }); K.blok(n + '_pos', u - .006, u + .006, 2.4, 1.2, { z: zz + h * .72, pagar: false }); };
  kakiTiga('tiang', .405, z + 2, 22); kakiTiga('tiang2', .575, z, 23); K.radar('radar1', A.jaring(4.4, 1.6, BAJA, .08), [0, .4, z + 19]); K.radar('radar2', A.bilahRadar(4, abu), [0, .57, z + 17.8]);
  K.cerobong('cerobong1', .475, 12, 2.5, 3.6, { z: z - .1, topi: 1.4, kerucut: .97, pipa: 3, tudung: true }); K.cerobong('cerobong2', .615, 12, 2.5, 3.6, { z: z - .1, topi: 1.4, kerucut: .97, pipa: 3, tudung: true, bahan: biru });
  K.pasang('m102', menara({ gaya: 'terbuka', w: 3.2, l: 3.6, t: 2.2, n: 2, kal: .08, pj: 3.4, cat: abu }).semua, dua([[8, .49, undefined, 90], [8, .55, undefined, 90]])); K.pasang('pompom', A.pompom(abu), dua([[5, .53, z, 90]])); K.pasang('bofors', A.bofors2(abu), dua([[5, .44, z, 80], [4.8, .655, z, 120]]).concat([[0, .67, z, 180]])); K.pasang('oer', A.oerlikon(abu), dua([[5, .14, undefined, 40], [5.4, .87, undefined, 140]]));
  K.pasang('torp', A.torpedoTabung(3, { cat: abu }), dua([[8, .6, undefined, 8]])); K.pasang('derek', A.derek(7, 10, abu), dua([[6, .515, z, 60]])); K.sekoci(dua([[6, .575, z + .2], [6, .45, z + .2]]), { L: 8.4, B: 2.5 }); K.pasang('sorot', A.sorot(.6, abu), dua([[3.6, .5, z]]));
  K.pagarTepi(.015, .675, { jarak: 3 }); K.pagarTepi(.685, .985, { jarak: 3 }); K.tingkap(.05, .66, 34, 2.8, .22); K.tingkap(.7, .97, 14, 2, .22); K.jangkar(.05, 3, 1.3); K.perlengkapan({ palka: [[0, .13], [0, .86], [0, .93]], corong: dua([[3.4, .17], [3, .83]]), kapstan: .085 }); K.lampuJalan(.34, 5.5, z + 6.6);
  K.tali('kawat', [[[0, .02, 15.4], [0, .405, z + 23]], [[0, .405, z + 23], [0, .575, z + 22]], [[0, .575, z + 22], [0, .985, 10.2]]]); dorongan(K, { R: 1.8, u: .92, x: [3, 6.4], z: 2, kemudi: [0], c: 5, tinggi: 4.6 });
});

/* ---------- PENJELAJAH BERAT AMERIKA 1932 ---------- P 186 × L 20,1; draf 5,8. Ciri: tiga menara tiga laras 203 mm (dua depan, satu belakang), haluan lancip tinggi, dua cerobong terpisah jauh dengan ketapel pesawat di antaranya, tiang kisi kecil. */
kapal('penjelajah-berat-32', { nama: 'Penjelajah berat 1932', kelompok: 'Kapal tempur dan penjelajah', acuan: 'USS Indianapolis', tahun: 1932, ukuran: [20.1, 186, 41], draf: 5.8 }, K => {
  const abu = CAT('#8d979d', .6), tua = CAT('#4c5a66', .65);
  K.warna = { lam: abu, atas: abu, dek: CAT('#4a5963', .8), bawah: MERAH_LUNAS, garis: GELAP, belang: [[tua, [[.1, 0], [.24, 0], [.3, 25], [.2, 25]]], [tua, [[.48, 0], [.62, 0], [.56, 25], [.42, 25]]], [tua, [[.8, 0], [.92, 0], [.98, 25], [.86, 25]]]] };
  K.lambung({ L: 186, B: 20.1, D: 11.4, T: 5.8, dek: [[0, 15], [.1, 13.4], [.25, 12], [.55, 11.4], [.55, 9], [1, 9.4]], haluan: [[0, 8], [2, 5], [5.8, 5.4], [15, 0]], buritan: [[0, 32], [2.6, 16], [4.8, 5], [5.8, 2.4], [9.4, 0]], masuk: .45, keluar: .42, tajam: [1.4, 1.85], tr: [[0, .06], [5, .22], [9.4, .55]], bundar: .045, bilga: 3.4, datar: .56 });
  const m = () => menara({ gaya: 'siku', w: 7.6, l: 9, t: 2.7, n: 3, kal: .2, pj: 8.6, jarak: 1.7, cat: abu }); K.pasang('barbet', [[`cyl(3.7,2,segs=28)`, abu]], [[0, .22, 11.8], [0, .285, 14], [0, .765, 9]]); K.meriam('m1', m(), 0, .22, { z: 12.8 }); K.meriam('m2', m(), 0, .285, { z: 15 }); K.meriam('m3', m(), 0, .765, { z: 10, arah: 180 });
  let z = K.blok('geladak1', .32, .5, 13, 2.6, { bulat: [4, 1], tingkap: [[1.5, 9]], pintu: 2, pagar: true }), z2 = K.blok('anjungan1', .33, .4, 9.4, 2.6, { z, bulat: [3.6, 1], tingkap: [[1.5, 4]], pagar: true }); z2 = K.blok('anjungan2', .335, .39, 8, 2.6, { z: z2, bulat: [3, 1], jend: { z: 1.2, h: .85, sisi: .7 }, pagar: true }); z2 = K.blok('anjungan3', .345, .385, 5.6, 2.2, { z: z2, bulat: [2.4, 1], tingkap: [[1.3, 2]], pagar: true });
  K.radar('pengarah', A.pengarah(abu), [0, .36, z2]); K.tiangKisi('kisi', .405, 13, 3.6, 1.6, { z: z2 - 4, n: 5, r: .14 }); K.radar('radar1', A.jaring(4.6, 4.2, BAJA, .1), [0, .405, z2 + 9.6]);
  K.cerobong('cerobong1', .43, 11.5, 2.2, 3.4, { z: z - .1, condong: .6, topi: 1.6, pipa: 3, tudung: true });
  let zb = K.blok('geladak2', .5, .73, 11.5, 2.6, { z: 9, bulat: [1, 3], tingkap: [[1.5, 9]], pintu: 3, pagar: true }); K.cerobong('cerobong2', .6, 12, 2.1, 3, { z: zb - .1, condong: .6, topi: 1.6, pipa: 3, tudung: true });
  let z3 = K.blok('belakang', .62, .7, 7, 5, { z: zb, bulat: [1, 2.4], tingkap: [[1.5, 4], [3.9, 4]], pagar: true }); K.radar('pengarah2', A.pengarah(abu), [0, .68, z3]); K.tiangKisi('kisi2', .635, 12, 3, 1.4, { z: z3, n: 5, r: .12 }); K.radar('radar2', A.bilahRadar(3.6), [0, .635, z3 + 12]);
  K.pasangPart('ketapell', A.ketapel(18), [-6.8, .525, z - .1, 0], ['y', -.4, .9]); K.pasangPart('ketapelr', A.ketapel(18), [6.8, .525, z - .1, 0], ['y', .4, -.9]); K.pasang('pesawat', A.pesawatApung(CAT('#3f5a75')), [[-6.8, .525, z + 1.3, 0], [6.8, .525, z + 1.3, 0]]); K.pasang('derek', A.derek(7, 10, abu), dua([[4.6, .565, zb, 70]])); K.add('alas_ketapel', kotak(16, 6, 2.6, 0, K.y(.527), 10.3), abu);
  K.pasang('m127', A.meriamSatu(.1, 3.4, 2, abu, false), dua([[8, .41, undefined, 90], [8, .45, undefined, 90], [8, .49, undefined, 90], [6.6, .6, zb, 90]])); K.pasang('b40', A.bofors4(abu), dua([[4.6, .455, z, 90], [5, .66, zb, 100]]).concat([[0, .7, z3 - 5, 180]]).slice(0, 4)); K.pasang('b40bak', A.bak(2.4, 1.2, abu), dua([[4.6, .455, z], [5, .66, zb]])); K.pasang('b20', A.oerlikon(abu), dua([[5, .15, undefined, 40], [6, .18, undefined, 50], [7.4, .8, undefined, 90], [6.6, .85, undefined, 120], [5, .93, undefined, 150]]));
  K.sekoci(dua([[5.6, .47, z + 2.6]]), { L: 8, B: 2.4 }); K.pagarTepi(.015, .545, { jarak: 3 }); K.pagarTepi(.555, .985, { jarak: 3 }); K.tingkap(.05, .53, 28, 2.8, .22); K.tingkap(.58, .96, 20, 2, .22); K.jangkar(.05, 3.2, 1.3); K.perlengkapan({ palka: [[0, .13], [0, .86], [0, .93]], corong: dua([[3.4, .17]]), kapstan: .085 }); K.lampuJalan(.34, 4, z + 4.4);
  K.tali('kawat', [[[0, .02, 15.4], [0, .405, z2 + 9]], [[0, .635, z3 + 12], [0, .985, 10.2]]]); dorongan(K, { R: 1.8, u: .92, x: [3, 6.4], z: 2, kemudi: [0], c: 5, tinggi: 4.8 });
});

/* ---------- PENJELAJAH HINDIA 1936 ---------- P 170,9 × L 15,7; draf 5,1. Ciri: tujuh meriam 150 mm (tiga menara ganda + satu tunggal di atas yang depan), menara komando segi empat bertingkat dengan pengukur besar, SATU cerobong gemuk, meriam antiudara 40 mm mengumpul di belakang. */
kapal('penjelajah-hindia-36', { nama: 'Penjelajah ringan Hindia 1936', kelompok: 'Kapal tempur dan penjelajah', acuan: 'HNLMS De Ruyter (1935)', tahun: 1936, ukuran: [15.7, 170.9, 37], draf: 5.1 }, K => {
  const abu = CAT('#7f8c8c', .62);
  K.warna = { lam: abu, atas: abu, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 170.9, B: 15.7, D: 10.4, T: 5.1, dek: [[0, 13], [.12, 11.4], [.3, 10.5], [.7, 10.4], [.7, 8], [1, 8.4]], haluan: [[0, 6], [2, 3.4], [5.1, 4], [13, 0]], buritan: [[0, 28], [2.4, 14], [4.2, 5], [5.1, 2.2], [8.4, 0]], masuk: .45, keluar: .42, tajam: [1.4, 1.9], tr: [[0, .06], [4.4, .22], [8.4, .55]], bundar: .045, bilga: 3, datar: .55 });
  const m = n => menara({ gaya: 'perisai', w: n > 1 ? 5.2 : 4, l: n > 1 ? 6 : 5, t: 2.5, n, kal: .16, pj: 6, jarak: 1.9, cat: abu });
  K.meriam('m1', m(2), 0, .21); K.blok('alasb', .245, .3, 7, 2.5, { bulat: [3, 0] }); K.meriam('m2', m(1), 0, .272, { z: 13.1 }); K.meriam('m3', m(2), 0, .745, { z: 11.2, arah: 180 }); K.pasang('barbet', [[`cyl(2.4,2.6,segs=26) | move(0,0,1.3)`, abu]], [[0, .745, 8.5]]); K.meriam('m4', m(2), 0, .81, { arah: 180 });
  let z = K.blok('geladak1', .3, .7, 11, 2.5, { bulat: [3, 2], tingkap: [[1.5, 16]], pintu: 4, pagar: true }), q = z; [[8.6, .312, .365], [8, .314, .36], [7, .317, .355], [6, .32, .35]].forEach(([w, a, b], i) => { q = K.blok('komando' + i, a, b, w, 2.6, { z: q, pot: [1.6, .8], ...(i === 2 ? { jend: { z: 1.2, h: .85, sisi: .8 } } : { tingkap: [[1.5, 3]] }), pagar: true }); });
  K.radar('pengukur1', A.pengukur(6.4, abu), [0, .335, q]); K.tiang('tiang', .352, 12, { z: q - 2, r: .22, andang: [[8, 6]] });
  K.cerobong('cerobong', .445, 11, 2.4, 4.4, { z: z - .1, condong: .8, topi: 1.4, pipa: 3, tudung: true }); K.blok('hanggar', .49, .525, 9, 4, { z, pot: [.6, .4] });
  K.pasangPart('ketapel', A.ketapel(16), [0, .555, z, 60], ['y', -.7, .7]); K.pasang('pesawat', A.pesawatApung(CAT('#a7adaa')), [[0, .555, z + 1.4, 60]]); K.pasang('derek', A.derek(6, 9, abu), dua([[4, .525, z, 40]])); K.tiang('tiang2', .59, 20, { z, r: .3, kaki: 4, andang: [[14, 6]] });
  let zb = K.blok('belakang', .6, .7, 8, 2.4, { z, bulat: [1, 2.4], tingkap: [[1.5, 5]], pagar: true }); K.pasang('bofors', A.bofors2(abu), [[-2.2, .63, zb, -90], [2.2, .63, zb, 90], [-2.2, .665, zb, -110], [2.2, .665, zb, 110], [0, .69, zb, 180]]); K.pasang('mg', A.mitraliur(abu, 2), dua([[3, .325, q - 2.6, 80], [4, .47, z, 90]]));
  K.pasang('sorot', A.sorot(.7, abu), dua([[3.4, .43, z + 3.4, 60]])); K.blok('alas_sorot', .42, .47, 9, .3, { z: z + 3.1 }); K.sekoci(dua([[4.9, .4, z + .3], [4.9, .455, z + .3]]), { L: 7.6, B: 2.2 }); K.pagarTepi(.015, .695, { jarak: 2.8 }); K.pagarTepi(.705, .985, { jarak: 2.8 }); K.tingkap(.05, .68, 34, 2.4, .2); K.tingkap(.72, .96, 12, 1.8, .2); K.jangkar(.05, 2.6, 1.1);
  K.perlengkapan({ palka: [[0, .14], [0, .87], [0, .93]], corong: dua([[3, .17], [3, .29]]), kapstan: .09 }); K.lampuJalan(.32, 4.3, z + 4.2); K.tali('kawat', [[[0, .02, 13.4], [0, .352, q + 9]], [[0, .352, q + 9], [0, .59, z + 19]], [[0, .59, z + 19], [0, .985, 9]]]); dorongan(K, { R: 1.8, u: .925, x: [3], z: 1.9, kemudi: [0], c: 4.4, tinggi: 4.2 });
});

/* =====================================================================================================
   KAPAL PERUSAK, KORVET, KAPAL CEPAT
   ===================================================================================================== */
/* ---------- KAPAL PERUSAK BERMERIAM BANYAK 1938 ---------- P 115 × L 11,1; draf 3,4. Ciri: empat menara ganda 120 mm bertingkat (X & Y belakang), haluan melengkung, geladak depan tinggi, dua cerobong tak sama besar (yang belakang kecil), satu tabung torpedo. */
kapal('kapal-perusak-suku-38', { nama: 'Kapal perusak meriam ganda 1938', kelompok: 'Kapal perusak dan pengawal', acuan: 'Tribal class (HMS Cossack)', tahun: 1938, ukuran: [11.1, 115, 30], draf: 3.4 }, K => {
  const abu = CAT('#8e989b', .62), tua = CAT('#5a6a78', .65);
  K.warna = { lam: abu, atas: abu, dek: CAT('#4f5a5f', .8), bawah: MERAH_LUNAS, garis: GELAP, belang: [[tua, [[-.02, 0], [.1, 0], [.2, 25], [-.02, 25]]], [tua, [[.34, 0], [.48, 0], [.42, 25], [.3, 25]]], [tua, [[.7, 0], [.82, 0], [.9, 25], [.76, 25]]]] };
  K.lambung({ L: 115, B: 11.1, D: 6, T: 3.4, dek: [[0, 11], [.1, 9.6], [.25, 8.6], [.4, 8.3], [.4, 5.9], [1, 6]], haluan: [[0, 7], [1.6, 4.4], [3.4, 4.4], [11, 0]], buritan: [[0, 22], [1.4, 12], [2.8, 4], [3.4, 1.4], [6, 0]], masuk: .46, keluar: .42, tajam: [1.35, 1.95], tr: [[0, .08], [2.8, .3], [6, .6]], bundar: .03, bilga: 2.2, datar: .45 });
  const m = () => menara({ gaya: 'terbuka', w: 4, l: 4.2, t: 2.6, n: 2, kal: .11, pj: 4.4, jarak: 1.1, cat: abu });
  K.blok('alasb', .215, .27, 5, 2.4, { bulat: [2.4, 0], tingkap: [[1.4, 2]] }); K.meriam('m1', m(), 0, .165); K.meriam('m2', m(), 0, .238, { z: 11.1 }); K.blok('alasx', .73, .8, 5, 2.4, { bulat: [1, 2.2], tingkap: [[1.4, 2]] }); K.meriam('m3', m(), 0, .775, { z: 8.4, arah: 180 }); K.meriam('m4', m(), 0, .855, { arah: 180 });
  let z = K.blok('rumah', .27, .375, 7.4, 2.4, { bulat: [2.6, 1], tingkap: [[1.4, 5]], pintu: 1, pagar: true }); z = K.blok('anjungan', .28, .345, 6.6, 2.4, { z, bulat: [2.6, 1], tingkap: [[1.4, 3]] }); z = K.blok('anjungan2', .283, .335, 6, 1.9, { z, bulat: [2.6, 1], jend: { z: .7, h: .75, sisi: .7, tiang: .9 }, pagar: true }); K.radar('pengarah', A.pengukur(3.6, abu), [0, .322, z]);
  K.tiang('tiang', .355, 17, { z: 10.8, r: .2, kaki: 4, andang: [[12, 6], [15, 3.6]] }); K.radar('radar', A.bilahRadar(2.4, BAJA), [0, .355, 27.8]);
  K.blok('tengah', .4, .73, 4.4, 2, { pintu: 4, tingkap: [[1.2, 10]] }); K.cerobong('cerobong1', .425, 9.4, 1.4, 2.3, { z: 7.6, condong: 1.2, topi: 1.2 }); K.cerobong('cerobong2', .545, 7.2, 1, 1.5, { z: 7.6, condong: 1, topi: 1 });
  K.pasangPart('torp1', A.torpedoTabung(4, { cat: abu }), [0, .625, 7.9, 90], ['y', -.6, .6]); K.pasang('pompom', A.pompom(abu), [[0, .69, 7.9, 180]]); K.pasang('mg', A.oerlikon(abu), dua([[2.6, .49, 7.9, 90], [3, .3, z - 1.8, 90]])); K.pasang('rel', A.relBomDalam(abu), [[-2, .955], [2, .955]]); K.pasang('pelontar', A.pelontarBom(abu), dua([[4.2, .9]]));
  K.tiang('tiang2', .59, 14, { z: 7.9, r: .16, andang: [[9, 5]] }); K.sekoci(dua([[4.2, .42, 8.2], [4.2, .5, 7.8]]), { L: 6.6, B: 1.9 }); K.pasang('sorot', A.sorot(.55, abu), [[0, .585, 9.5]]); K.pasang('carley', A.carley(CAT('#a08d62')), dua([[2.4, .7, 7.4]]));
  K.pagarTepi(.02, .395); K.pagarTepi(.41, .975); K.tingkap(.06, .37, 18, 2.4, .16); K.tingkap(.72, .92, 7, 1.7, .16); K.jangkar(.055, 2, .8); K.perlengkapan({ palka: [[0, .12], [0, .92]], tangga: [[2.6, .405, 5.9, 8.3, -1]] }); K.lampuJalan(.29, 3.3, 14); K.tali('kawat', [[[0, .02, 11.4], [0, .355, 27]], [[0, .355, 26], [0, .59, 21.6]], [[0, .59, 21.6], [0, .97, 6.6]]]);
  dorongan(K, { R: 1.6, u: .93, x: [2.3], z: 1.3, kemudi: [0], c: 2.8, tinggi: 2.9 });
});

/* ---------- KAPAL PERUSAK TORPEDO 1928 ---------- P 118 × L 10,4; draf 3,2. Ciri: menara tertutup ganda 127 mm (1 depan, 2 belakang), tiga kelompok tabung torpedo bertameng di antara cerobong, dua cerobong melengkung dengan corong udara, haluan dalam di depan anjungan. */
kapal('kapal-perusak-torpedo-28', { nama: 'Kapal perusak bertorpedo berat 1928', kelompok: 'Kapal perusak dan pengawal', acuan: 'Fubuki / Yukikaze', tahun: 1928, ukuran: [10.4, 118, 26], draf: 3.2 }, K => {
  const abu = CAT('#677072', .62), lin = CAT('#5a4237', .85);
  K.warna = { lam: abu, atas: abu, dek: lin, bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 118, B: 10.4, D: 6, T: 3.2, dek: [[0, 10.8], [.08, 9.6], [.2, 8.5], [.335, 8.2], [.335, 5.8], [.9, 5.4], [1, 5.2]], haluan: [[0, 9], [1.6, 6], [3.2, 5.4], [10.8, 0]], buritan: [[0, 24], [1.4, 12], [2.6, 4], [3.2, 1.4], [5.2, 0]], masuk: .48, keluar: .42, tajam: [1.3, 1.95], tr: [[0, .08], [2.6, .28], [5.2, .6]], bundar: .04, bilga: 2.2, datar: .42 });
  const m = b => menara({ gaya: 'datar', w: 4.2, l: 5.6, t: 2.4, n: 2, kal: .11, pj: 4.6, jarak: 1.3, cat: abu, barbet: b });
  K.meriam('m1', m(.3), 0, .165); K.blok('alasx', .72, .8, 5, 2.4, { bulat: [1, 2.2], tingkap: [[1.4, 3]] }); K.meriam('m2', m(.2), 0, .768, { z: 8.1, arah: 180 }); K.meriam('m3', m(.3), 0, .845, { arah: 180 });
  let z = K.blok('rumah', .235, .33, 6.4, 2.4, { bulat: [2.8, 1], tingkap: [[1.4, 5]], pagar: true }); z = K.blok('anjungan', .24, .305, 6.2, 2.4, { z, bulat: [2.8, 1], tingkap: [[1.4, 3]] }); z = K.blok('anjungan2', .242, .298, 5.8, 2, { z, bulat: [2.8, 1], jend: { z: .8, h: .8, sisi: 1, tiang: .9 }, pagar: true }); K.radar('pengarah', A.pengukur(3.4, abu), [0, .262, z]); K.tiang('tiang', .315, 15, { z: 10.6, r: .2, kaki: 4, andang: [[9, 7], [12, 4]] });
  K.blok('tengah', .34, .7, 3.8, 1.9, { pintu: 4, tingkap: [[1.1, 12]] }); K.cerobong('cerobong1', .355, 8.4, 1.3, 2.3, { z: 7.4, condong: 2, topi: 1.4, bahan: abu }); K.cerobong('cerobong2', .49, 8.4, 1.1, 1.9, { z: 7.4, condong: 2, topi: 1.4 }); K.ulang('pita_cerobong', 'torus(1.25,.05,segs=20,rings=6) | scale(1,1.7,1)', [[0, K.y(.355) + 1, 12]], CAT('#d8d8d0')); K.pasang('corongud', [[`${pipa([[0, 0, 0], [0, 0, 1.7], [0, -.9, 2.3]], .55)}`, abu]], dua([[1.7, .335, 8.2], [1.6, .47, 7.7]]));
  [['torp1', .425], ['torp2', .56], ['torp3', .645]].forEach(([id, u]) => K.pasangPart(id, A.torpedoTabung(3, { cat: abu, perisai: true, L: 8.2 }), [0, u, 7.7, 90], ['y', -.5, .5])); K.pasang('aa25', A.tiga25(abu), dua([[3.4, .52, undefined, 90], [2.2, .7, 7.7, 130]])); K.tiang('tiang2', .6, 13, { z: 7.7, r: .16, kaki: 3, andang: [[8, 5]] }); K.pasang('sorot', A.sorot(.6, abu), [[0, .525, 10.4]]); K.add('sorot_tiang', silinder(.5, 3, 0, K.y(.525), 9), abu);
  K.pasang('rel', A.relBomDalam(abu), [[-2, .955], [2, .955]]); K.pasang('pelontar', A.pelontarBom(abu), dua([[3.6, .91]])); K.sekoci(dua([[4, .39, 7.4], [4, .47, 7.4]]), { L: 6.6, B: 1.8 });
  K.pagarTepi(.02, .33); K.pagarTepi(.345, .975); K.tingkap(.06, .32, 16, 2.3, .16); K.tingkap(.4, .95, 26, 1.4, .16); K.jangkar(.06, 2, .8); K.perlengkapan({ palka: [[0, .11], [0, .92]], tangga: [[2.6, .34, 5.8, 8.2, -1]] }); K.lampuJalan(.25, 3, 14.4); K.tali('kawat', [[[0, .02, 11.2], [0, .315, 25]], [[0, .315, 25], [0, .6, 20.4]], [[0, .6, 20.4], [0, .97, 5.8]]]);
  dorongan(K, { R: 1.5, u: .93, x: [2.1], z: 1.3, kemudi: [0], c: 2.8, tinggi: 2.8 });
});

/* ---------- KORVET PENGAWAL KONVOI 1940 ---------- P 62,5 × L 10,1; draf 4. Ciri: lambung kapal paus gemuk pendek dengan lengkung geladak besar, satu meriam 102 mm di panggung depan anjungan, satu cerobong, panggung pompom di belakangnya, bom dalam di buritan bundar. */
kapal('korvet-konvoi-40', { nama: 'Korvet pengawal konvoi 1940', kelompok: 'Kapal perusak dan pengawal', acuan: 'Flower class', tahun: 1940, ukuran: [10.1, 62.5, 25], draf: 4 }, K => {
  const putih = CAT('#c9cfcf', .62), biru = CAT('#8fa8b4', .62);
  K.warna = { lam: putih, atas: putih, dek: CAT('#5b666b', .8), bawah: MERAH_LUNAS, garis: GELAP, belang: [[biru, [[.05, 0], [.25, 0], [.4, 25], [.2, 25]]], [biru, [[.55, 0], [.8, 0], [.62, 25], [.5, 25]]]] };
  K.lambung({ L: 62.5, B: 10.1, D: 6.4, T: 4, dek: [[0, 11], [.1, 9.6], [.25, 8.7], [.46, 8.4], [.46, 6.2], [.7, 6.2], [1, 7.2]], haluan: [[0, 5], [1.6, 2.4], [4, 1.8], [11, 0]], buritan: [[0, 11], [1.6, 5], [3.2, 2.4], [4.6, 1.6], [7.2, 0]], masuk: .42, keluar: .42, tajam: [1.6, 2.3], tr: [[0, .08], [3, .2], [5, .45], [7.2, .6]], bundar: .1, bilga: 2.8, datar: .4 });
  let z = K.blok('rumah', .27, .45, 6.4, 2.3, { bulat: [2, 1], tingkap: [[1.3, 4]], pintu: 1, pagar: true }), z2 = K.blok('anjungan', .315, .42, 6, 2.3, { z, bulat: [1.6, .6], tingkap: [[1.3, 3]] }); z2 = K.blok('anjungan2', .32, .41, 6.6, 1.5, { z: z2, bulat: [1.6, .6], jend: { z: .45, h: .7, sisi: .5, tiang: .8 }, pagar: true });
  K.add('panggung_meriam', `${silinder(2.7, 2.3, 0, K.y(.215), 10, 'z', 24)}`, putih); K.pasang('bakm', A.bak(2.7, 1, putih), [[0, .215, 11.1]]); K.meriam('m1', menara({ gaya: 'terbuka', w: 2.6, l: 3, t: 2.1, n: 1, kal: .09, pj: 3.4, cat: putih }), 0, .215, { z: 11.2 });
  K.blok('tengah', .46, .82, 5, 2.3, { tingkap: [[1.3, 6]], pintu: 2, bulat: [0, 2], pagar: true }); K.cerobong('cerobong', .52, 7.4, 1.35, 1.6, { z: 8.4, condong: .5, topi: 1.1, pipa: 1, gelang: 2 }); K.pasang('corong', [[`${pipa([[0, 0, 0], [0, 0, 2.2], [0, -.5, 2.6]], .38)} | add(${bubutY([[0, 0], [.38, 0], [.62, .5], [0, .5]], 0, -.4, 2.55, 14)})`, putih], ['cyl(.5,.05,segs=14,axis=y) | move(0,-.91,2.55)', CAT('#a03a2c')]], dua([[1.7, .465, 8.4], [1.7, .575, 8.4]]));
  K.add('panggung_pompom', `${silinder(2, 1.6, 0, K.y(.66), 9.2, 'z', 22)}`, putih); K.pasang('bakp', A.bak(2, 1, putih), [[0, .66, 9.9]]); K.pasang('pompom', A.meriamSatu(.06, 1.8, 1.8, putih, true), [[0, .66, 10, 180]]);
  K.tiang('tiang', .29, 17, { z: 10.9, r: .2, andang: [[12, 5]] }); K.add('sarang', `pipe(.6,.54,1.1,segs=16) | move(0,${f(K.y(.29))},22)`, putih); K.pasang('radar', [[`cyl(.75,1.3,segs=14) | move(0,0,.65) | add(sphere(.75,segs=14) | scale(1,1,.4) | move(0,0,1.3))`, putih]], [[0, .39, z2]]); K.tiang('tiang2', .74, 9, { z: 8.4, r: .12, andang: [[7, 3]] });
  K.pasang('oer', A.oerlikon(putih), dua([[3.5, .355, z2 - 1.5, 80]])); K.pasang('rel', A.relBomDalam(putih), [[-1.7, .93, 6.9], [1.7, .93, 6.9]]); K.pasang('pelontar', A.pelontarBom(putih), dua([[4, .72], [3.9, .8]])); K.sekoci(dua([[4, .52, 8.4]]), { L: 5.4, B: 1.8 }); K.pasang('carley', A.carley(CAT('#a08d62')), dua([[2.6, .7, 8.7]]));
  K.pagarTepi(.03, .45); K.pagarTepi(.47, .97); K.tingkap(.08, .42, 9, 2.5, .15); K.tingkap(.5, .93, 9, 1.6, .15); K.jangkar(.08, 2.4, .75); K.perlengkapan({ palka: [[0, .13], [0, .88]], tangga: [[3.4, .465, 6.2, 8.4, -1]], bolder: [.07, .14, .5, .75, .95] }); K.lampuJalan(.33, 3.1, 14); K.tali('kawat', [[[0, .02, 11.4], [0, .29, 27]], [[0, .29, 27], [0, .74, 17]], [[0, .74, 17], [0, .97, 7.8]]]);
  dorongan(K, { R: 1.55, u: .93, x: [0], z: 1.7, kemudi: [0], c: 2.6, tinggi: 4.2, uk: .975 });
});

/** kapal cepat kecil bersudut (chine): lambung datar + kokpit terbuka */
const cepat = (K, o) => K.lambung({ haluan: [[0, o.L * .1], [o.T, o.L * .045], [o.D * 1.4, 0]], buritan: [[0, .3], [o.T, .1], [o.D, 0]], masuk: .55, keluar: .3, tajam: [1.35, 2.1], tr: .88, tampang: [[0, .1], [o.T * .75, .86], [o.T, .9], [o.D * .75, .96], [o.D * 1.4, 1]], tanpaBawah: false, titik: 26, tepiDek: .06, garis: .08, ...o });

/* ---------- KAPAL TORPEDO KAYU AMERIKA 1943 ---------- P 24,4 × L 6,3; draf 1,2. Ciri: haluan lebar melengkung, empat tabung/rak torpedo miring keluar, dua kubah senapan mesin ganda di kiri-kanan kabin, meriam 40 mm di buritan, tiang radar lipat. */
kapal('kapal-torpedo-kayu-43', { nama: 'Kapal torpedo kayu 1943', kelompok: 'Kapal cepat dan patroli', acuan: 'PT-109 / Elco 80 kaki', tahun: 1943, ukuran: [6.3, 24.4, 8.2], draf: 1.2, titik: { duduk: [], berdiri: [[-.75, 2.68, 1.2, 0, 'juru mudi'], [.75, 2.68, 1.2, 0, 'perwira']] } }, K => {
  const hijau = CAT('#5d6e58', .65), tua = CAT('#3f4d40', .7), dek = CAT('#56604f', .85);
  K.warna = { lam: hijau, atas: hijau, dek, bawah: CAT('#6d3a30', .7), garis: GELAP };
  cepat(K, { L: 24.4, B: 6.2, D: 2.5, T: 1.2, dek: [[0, 3.5], [.2, 3.2], [.5, 2.75], [1, 2.4]] }); K.strip('rel_gosok', .01, .995, u => K.dz(u) - .15, .06, tua, 20);
  let z = K.blok('kabin_depan', .24, .41, 3.2, .8, { bulat: [1, .1], miring: [.5, 0, .12], tingkap: [[.45, 4, .13]], tempelan: false }); // ruang peta
  // kokpit jurumudi terbuka: dinding + kaca angin + roda kemudi + panel
  const yk = K.y(.46), zl = 2.62; K.add('kokpit', `${kotak(3.1, 2.7, 1.5, 0, yk, zl + .7, .08)} | cut(${kotak(2.86, 2.46, 2, 0, yk, zl + 1.05)}) | cut(${kotak(.75, .5, 2, .8, yk + 1.3, zl + 1.05)})`, hijau); K.add('kaca_angin', `${kotak(2.9, .03, .5, 0, yk - 1.32, zl + 1.68, 0, [-18, 0, 0])}`, BENING); K.ulang('rangka_kaca', kotak(.05, .06, .56, 0, 0, 0, 0, [-18, 0, 0]), [-1.45, -.5, .5, 1.45].map(x => [x, yk - 1.33, zl + 1.68]), hijau);
  K.add('panel', `${kotak(2.6, .28, .4, 0, yk - 1.05, zl + 1.1, .04)} | add(${kotak(.5, .2, 1, -.75, yk - 1.02, zl + .5)})`, tua); K.add('setir', `torus(.27,.025,segs=20,rings=6) | rot(72,0,0) | move(-.75,${f(yk - .78)},${f(zl + 1.1)}) | add(${pipa([[-.75, yk - .95, zl + 1.05], [-.75, yk - .78, zl + 1.1]], .03)})`, HITAM); K.ulang('jam', 'cyl(.07,.02,segs=12,axis=y)', [-.2, .05, .3, .55].map(x => [x, yk - .9, zl + 1.12]), PUTIH); K.ulang('tuas', `${silinder(.02, .25, 0, 0, .12)} | add(${bola(.035, .035, .035, 0, 0, .26)})`, [.75, .9, 1.05].map(x => [x, yk - 1.05, zl + 1.3]), KUNINGAN); K.add('lantai_kokpit', kotak(2.86, 2.46, .06, 0, yk, zl + .98 - .95), KAYU);
  // kubah senapan mesin ganda (kiri depan, kanan belakang)
  [['kubah1', -1.75, .5], ['kubah2', 1.2, .6]].forEach(([id, x, u]) => { K.add(id + '_alas', silinder(.62, 1.1, x, K.y(u), 3.1, 'z', 20), hijau); K.pasangPart(id, [[`pipe(.6,.55,.3,segs=20) | move(0,0,1.05)`, tua], ...A.mitraliur(tua, 2).map(([b, m]) => [`${b} | move(0,.05,.45)`, m])], [x, u, 2.72, 0], ['y', -2.5, 2.5]); });
  z = K.blok('kabin_belakang', .55, .78, 2.8, .75, { bulat: [.4, .6], miring: [0, .3, .1], tingkap: [[.4, 4, .13]], tempelan: false }); K.pasang('palka', [[kotak(.8, .8, .12, 0, 0, .06, .03), tua]], [[0, .68, z], [0, .19]]);
  // torpedo di rak samping
  const tp = [[`${bubutY([[0, 3.1], [.2, 3.02], [.28, 2.7], [.28, -2], [.12, -3.0], [0, -3.1]], 0, 0, .5, 16)}`, CAT('#8a9298', .4, .4)], [`${kotak(.7, .16, .3, 0, -1.6, .2)} | add(${kotak(.7, .16, .3, 0, 1.4, .2)}) | add(${kotak(.05, .5, .5, 0, 2.8, .5)}) | add(${kotak(.5, .5, .05, 0, 2.8, .5)})`, tua]]; K.pasang('torpedo', tp, [[-2.45, .36, undefined, -7], [2.45, .36, undefined, 7], [-2.35, .69, undefined, -5], [2.35, .69, undefined, 5]]);
  K.meriam('m1', { rumah: A.bofors2(tua).slice(0, 1).map(([b, m]) => [`${b} | scale(.75,.75,.8)`, m]), laras: [[`${bubut([[0, -.3], [.09, -.3], [.09, .5], [.05, .6], [.045, 2.1], [.08, 2.15], [.08, 2.4], [0, 2.4]], 12)} | rot(86,0,0) | move(0,-.2,1.1) | add(${kotak(.45, .8, .35, 0, .1, 1.05, .04)}) | add(torus(.28,.02,segs=12,rings=6)|rot(0,90,0)|move(-.4,.1,1))`, HITAM]], engsel: [-.1, 1.08] }, 0, .87, { arah: 180 }); K.pasang('oer', A.oerlikon(tua), [[0, .12]]);
  K.tiang('tiang', .535, 4.6, { z: 3.4, r: .07, kaki: 1.1, andang: [[3.6, 1.4]], lampu: true }); K.radar('radar', A.kubah(.35, PUTIH, .1), [0, .535, 7.45]); K.pasang('rakit', A.carley(CAT('#a08d62')).map(([b, m]) => [`${b} | scale(.7,.6,.7)`, m]), [[0, .3, 4.05]]); K.pasang('asap', [[`${bubut([[0, 0], [.22, 0], [.25, .1], [.25, .9], [.18, 1.05], [0, 1.1]], 14)} | rot(90,0,0) | move(0,.5,.35)`, PUTIH]], dua([[1.5, .95]]));
  K.pagarTepi(.03, .3, { h: .7, r: .015, kawat: 2, jarak: 1.2, masuk: .1 }); K.perlengkapan({ bolder: [.06, .5, .97], kapstan: 0, k: .4, palka: [] }); K.jangkarDek?.(); K.lampuJalan(.42, 1.5, 3.9); K.ulang('knalpot', silinder(.12, .3, 0, 0, 0, 'y', 12), [-2, -1.6, -1.2, 1.2, 1.6, 2].map(x => [x, 12.2, 1.6]), GELAP); K.add('antena', pipa([[1.3, yk + 1, 4], [1.5, yk + 1.4, 8]], .014), GELAP);
  [-1.6, 0, 1.6].forEach((x, i) => { K.propeler('prop' + (i + 1), x, .955, .42, .36, 3, { poros: 3.4, x0: x, z0: .75, naik: .5 }); K.kemudi('kemudi' + (i || ''), x, .985, .1, .85, .45, { t: .1 }); });
});

/* ---------- KAPAL TORPEDO JERMAN 1941 ---------- P 34,9 × L 5,3; draf 1,7. Ciri: lambung bulat panjang rendah, tabung torpedo di dalam haluan berpintu, anjungan rendah berlapis baja membulat, meriam 40 mm belakang. */
kapal('kapal-torpedo-cepat-41', { nama: 'Kapal torpedo cepat berlambung bulat 1941', kelompok: 'Kapal cepat dan patroli', acuan: 'S-Boot S-100', tahun: 1941, ukuran: [5.3, 34.9, 8.4], draf: 1.7 }, K => {
  const abu = CAT('#a9b1b1', .6), tua = CAT('#6c7678', .65);
  K.warna = { lam: abu, atas: abu, dek: CAT('#7d8688', .8), bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 34.9, B: 5.2, D: 3.4, T: 1.7, dek: [[0, 4.6], [.12, 4.2], [.4, 3.6], [1, 3.2]], haluan: [[0, 3], [1.7, 1.3], [4.6, 0]], buritan: [[0, 4], [1, 1], [1.7, .2], [3.2, 0]], masuk: .5, keluar: .35, tajam: [1.4, 2], tr: [[0, .4], [1.4, .78], [3.2, .84]], bilga: 1.2, datar: .4, mekar: .04, garis: .1, tepiDek: .06 }); K.strip('rel', .02, .99, u => K.dz(u) - .5, .05, tua, 22);
  // tabung torpedo menyatu di geladak haluan
  [-1, 1].forEach((s, i) => { K.add('tabung' + i, bubutY([[0, 2.6], [.3, 2.6], [.34, 2.4], [.34, -3.4], [0, -3.4]], s * 1.02, K.y(.19), 3.98, 18), abu); K.add('tutup_tabung' + i, silinder(.3, .06, s * 1.02, K.y(.19) - 2.62, 3.98, 'y', 16), GELAP); K.pasang('torp_cadangan' + i, [[`${bubutY([[0, 3.4], [.2, 3.3], [.265, 3], [.265, -2.4], [.1, -3.3], [0, -3.4]], 0, 0, .36, 16)}`, CAT('#7d868a', .4, .4)], [`${kotak(.6, .14, .22, 0, -1.6, .1)} | add(${kotak(.6, .14, .22, 0, 1.6, .1)})`, tua]], [[s * 1.7, .47]]); });
  let z = K.blok('kalot', .27, .42, 3.5, 1.7, { bulat: [1.3, 1], miring: [.8, .2, .35], jend: { z: .95, h: .28, sisi: .7, tiang: .6 }, tempelan: false }); K.pasang('kokpit', [[`pipe(1.25,1.19,.7,segs=22) | scale(1,1.3,1) | move(0,0,.35)`, abu], [`${kotak(.8, .25, .5, 0, -1.1, .6, .04)} | add(${silinder(.03, .5, .5, -.6, .8)}) | add(torus(.22,.02,segs=14,rings=6)|rot(70,0,0)|move(-.2,-.75,.75))`, GELAP]], [[0, .365, z - .15]]);
  K.tiang('tiang', .425, 3.6, { z: z - .2, r: .06, kaki: 1, andang: [[2.8, 1.3]] }); K.blok('ruang_mesin', .45, .72, 2.6, .6, { bulat: [.6, .6], tingkap: [], tempelan: false }); K.pasang('ventil', [[`${bubut([[0, 0], [.2, 0], [.2, .3], [.3, .36], [.28, .5], [0, .56]], 14)}`, abu]], dua([[.8, .5, 4.1], [.8, .58, 4.1], [.8, .66, 4]])); K.pasang('palka', [[kotak(.8, .9, .12, 0, 0, .06, .03), tua]], [[0, .55, 4.1], [0, .09], [0, .92]]);
  K.pasang('bak20', [[`pipe(.75,.7,.4,segs=18) | move(0,0,.2)`, abu]], [[0, .115, 4.25]]); K.pasang('m20a', A.oerlikon(tua).map(([b, m]) => [`${b} | scale(.8,.8,.8)`, m]), [[0, .115, 4.3]]); K.pasangPart('m20', A.mitraliur(tua, 2), [0, .56, 4.15, 180], ['y', -1.6, 1.6]); K.meriam('m1', { rumah: [[`${bubut([[0, 0], [.7, 0], [.6, .5], [.3, .6], [0, .6]], 16)} | add(${kotak(1.5, .05, .8, 0, -.6, 1.1, 0, [-12, 0, 0])})`, abu]], laras: [[`${bubut([[0, -.4], [.1, -.4], [.09, .5], [.045, .7], [.04, 2.2], [.07, 2.4], [0, 2.4]], 12)} | rot(86,0,0) | move(0,-.1,1.05)`, HITAM]], engsel: [-.1, 1.05] }, 0, .84, { arah: 180 });
  K.pasang('bomdalam', [[silinder(.22, .6, 0, 0, .25, 'x', 12), tua]], dua([[1.2, .93], [1.2, .955]])); K.pagarTepi(.03, .98, { h: .75, r: .014, jarak: 1.8, masuk: .08 }); K.perlengkapan({ bolder: [.06, .4, .95], kapstan: 0, k: .4 }); K.jangkar(.07, .9, .35, { sisi: [1] }); K.lampuJalan(.33, 1.4, 5); K.ulang('knalpot', silinder(.13, .25, 0, 0, 0, 'x', 12), [-1, 1].flatMap(s => [.7, .74].map(u => [s * K.hb(K.y(u), 2.2), K.y(u), 2.2])), GELAP);
  [-1.4, 0, 1.4].forEach((x, i) => { K.propeler('prop' + (i + 1), x, .945, .6, .5, 3, { poros: 4, x0: x, z0: 1, naik: .8 }); K.kemudi('kemudi' + (i || ''), x, .985, .15, 1.2, .55, { t: .1 }); });
});

/* =====================================================================================================
   KAPAL INDUK
   ===================================================================================================== */
const PEMBURU = CAT('#34506b', .6), PEMBURU_ASIA = CAT('#8f9a84', .6), PEMBURU_HIJAU = CAT('#4c5b45', .65);
/** dinding hanggar terbuka: bukaan bergulung di kedua sisi + pilar */
function sisiHanggar(K, u0, u1, w, z0, z1, n, { x = 0 } = {}) {
  K.blok('hanggar', u0, u1, w, z1 - z0, { z: z0, x, tempelan: false }); const h = (z1 - z0) * .62, l = ((u1 - u0) * K.L) / n * .66, ys = deretan(u0, u1, n + 1).slice(0, -1).map(u => K.y(u + (u1 - u0) / n / 2)), at = [-1, 1].flatMap(s => ys.map(y => [x + s * (w / 2 + .02), y, z0 + h / 2 + .5]));
  K.ulang('bukaan_hanggar', kotak(.14, l, h), at, HITAM); K.ulang('gulungan_hanggar', `${kotak(.3, l * 1.02, h * .22, 0, 0, h * .4)} | add(${jumlah([.12, .22, .32].map(k => kotak(.34, l, .06, 0, 0, h * k)))})`, at, K.warna.atas); K.ulang('pilar_hanggar', kotak(.5, .5, z1 - z0), [-1, 1].flatMap(s => deretan(u0 + .004, u1 - .004, n + 1).map(u => [x + s * (w / 2 + .15), K.y(u), (z0 + z1) / 2])), K.warna.atas);
}
/** penyangga geladak terbang di haluan/buritan */
const penyangga = (K, u, z0, z1, xs) => { K.ulang('penyangga', kotak(.6, .6, z1 - z0), xs.flatMap(x => [[x, K.y(u), (z0 + z1) / 2], [-x, K.y(u), (z0 + z1) / 2]]), K.warna.atas); K.add('penyangga_palang', kotak(xs.at(-1) * 2, .5, .6, 0, K.y(u), z1 - .9), K.warna.atas); };

/* ---------- KAPAL INDUK ARMADA 1943 ---------- P 265,8 × L 45 (lambung 28,3); draf 8,7. Ciri: hanggar terbuka di sisi, pulau kecil di kanan dengan satu cerobong menyatu, empat menara 127 mm ganda di depan-belakang pulau, lift tepi di kiri. */
kapal('kapal-induk-armada-43', { nama: 'Kapal induk armada 1943', kelompok: 'Kapal induk', acuan: 'Essex class', tahun: 1943, ukuran: [45, 265.8, 57], draf: 8.7 }, K => {
  const abu = CAT('#6f7d87', .62), dek = CAT('#4f5f6e', .85);
  K.warna = { lam: abu, atas: abu, dek: CAT('#4a5862', .8), bawah: MERAH_LUNAS, garis: GELAP, lift: CAT('#566676', .85) };
  K.lambung({ L: 265.8, B: 28.3, D: 16.6, T: 8.7, dek: [[0, 21], [.09, 19.6], [.09, 16.8], [.5, 16.6], [1, 16.6]], haluan: [[0, 9], [3, 5], [8.7, 5], [21, 0]], buritan: [[0, 44], [4, 22], [7, 8], [8.7, 3], [16.6, 0]], masuk: .42, keluar: .4, tajam: [1.4, 1.9], tr: [[0, .06], [7, .25], [16.6, .7]], bundar: .025, bilga: 5, datar: .62 });
  sisiHanggar(K, .115, .93, 25.6, 16.6, 24.4, 13); penyangga(K, .045, 20.2, 24.4, [3.4, 7]); penyangga(K, .97, 16.6, 24.4, [5, 10]);
  K.dekTerbang([[-12, .005], [12, .005], [13.4, .02], [16, .16], [17.6, .3], [17.6, .74], [15.4, .9], [14, .995], [-14, .995], [-15.4, .9], [-16.6, .74], [-16.6, .2], [-13.4, .02]], 25.8, 1.5, { dek });
  K.garis([[0, .02, 0, .98, 6]], .5); K.garis([[-11, .05, -12, .96], [10.6, .05, 9.6, .96]], .3); K.lift('lift1', -7, 7, .2, .255, .9, { dasar: false }); K.lift('lift2', -7, 7, .72, .775, .9, { dasar: false }); K.lift('lift3', -21.6, -16.7, .44, .51, 7, { dasar: false }); K.kawat(deretan(.8, .94, 9).map(u => [-13, u, 13, u])); K.katapel([[-6, .03, -6.4, .13], [6, .03, 6.4, .13]]);
  // pulau
  const x = 17.2; let z = K.blok('pulau', .42, .57, 7.4, 3, { z: 25.75, x, bulat: [2, 2], tingkap: [[1.6, 9]], pintu: 3 }), z2 = K.blok('pulau2', .43, .55, 6.6, 3, { z, x, bulat: [2, 2], tingkap: [[1.6, 7]], pagar: true }); z2 = K.blok('anjungan', .435, .48, 6.2, 2.6, { z: z2, x, bulat: [2.4, 1], jend: { z: 1.2, h: .9, sisi: .8, tiang: 1.1 }, pagar: true }); z2 = K.blok('anjungan2', .44, .47, 5, 2.4, { z: z2, x, bulat: [2, 1], tingkap: [[1.3, 2]], pagar: true });
  K.cerobong('cerobong', .52, 13, 2.8, 7.4, { z: z + 2.6, x, topi: 2, pipa: 4, condong: .8, tudung: true }); K.tiang('tiang', .478, 18, { z: z2 - 2, x, r: .3, kaki: 4, andang: [[10, 7], [14, 5]] }); K.radar('radar1', A.jaring(6, 5, BAJA, .1), [x, .478, z2 + 13.4]); K.pasang('panggung', [[kotak(5, 4, .3), abu]], [[x, .478, z2 + 6]]); K.radar('radar2', A.jaring(4.6, 1.6, BAJA, .1), [x + 1, .468, z2 + 7]); K.radar('pengarah1', A.pengarah(abu), [x, .448, z2]); K.radar('pengarah2', A.pengarah(abu), [x, .56, z]);
  const m5 = () => menara({ gaya: 'perisai', w: 4.7, l: 5, t: 3, n: 2, kal: .1, pj: 3.6, jarak: 1.5, cat: abu }); K.add('alas_m1', kotak(6, 34, 1.5, 17.8, K.y(.35), 25), abu); K.add('alas_m2', kotak(6, 34, 1.5, 17.8, K.y(.645), 25), abu); [[.32, 0], [.375, 0], [.62, 180], [.67, 180]].forEach(([u, a], i) => K.meriam('m' + (i + 1), m5(), 18.2, u, { z: 25.8 + (i === 1 || i === 2 ? 1.6 : 0), arah: a })); K.pasang('alas_m', [['cyl(2.4,1.7,segs=22)', abu]], [[18.2, .375, 26.6], [18.2, .62, 26.6]]);
  // galeri antiudara di kedua sisi
  [[-17.6, .08, .16], [-18, .24, .4], [-18, .54, .72], [-16.6, .8, .92], [16.8, .1, .28], [17, .74, .9]].forEach(([gx, a, b], i) => K.galeri('galeri' + i, gx * (a < .1 ? .92 : 1), a, b, 23.6, 2.6)); K.pasang('b20', A.oerlikon(abu), [...deretan(.1, .15, 3), ...deretan(.26, .38, 6), ...deretan(.56, .7, 6), ...deretan(.82, .9, 4)].map(u => [-18, u, 23.7, -90]).concat([...deretan(.12, .26, 6), ...deretan(.76, .88, 5)].map(u => [17.4, u, 23.7, 90])));
  K.pasang('b40', A.bofors4(abu), [[0, .03, 20.2 + .5, 0], [0, .985, 16.7, 180], [18, .3, 24, 90], [18, .7, 24, 90], [-18, .18, 23.7, -90], [-18, .75, 23.7, -90]].map(([a, b, c, d]) => [a, b, c, d])); K.pasang('b40alas', [['cyl(2.6,2.4,segs=20) | move(0,0,-1.2)', abu]], [[18, .3, 24], [18, .7, 24], [-18, .18, 23.7], [-18, .75, 23.7]]);
  const pm = pesawatBaling({ L: 10, S: 13, cat: PEMBURU }), pl = pesawatBaling({ L: 10, S: 13, cat: PEMBURU, lipat: true }); K.parkir('pesawat', pm, [[-6, .62, 8], [4.6, .6, -6], [-5.6, .57, 6], [0, .36, 0]]); K.parkir('pesawat_lipat', pl, deretan(.8, .95, 4).flatMap(u => [-9.6, -4.8, 0, 4.8, 9.6].map(q => [q, u, 0])));
  K.pagarTepi(.012, .085, { jarak: 3.4 }); K.tingkap(.1, .95, 38, 2.6, .24); K.jangkar(.045, 4.4, 1.5); K.perlengkapan({ palka: [], kapstan: .06, bolder: [.03, .07] }); K.pasang('rakit', A.carley(CAT('#6d7a82')), [.3, .34, .6, .66].map(u => [-18.6, u, 22.6])); K.lampuJalan(.4, 17.6, 25); K.tali('kawat', [[[x, .478, z2 + 14], [x, .56, z2 + 8]]]);
  dorongan(K, { R: 2.4, u: .915, x: [4, 8.4], z: 2.6, kemudi: [0], c: 7, tinggi: 6.6 });
});

/* ---------- KAPAL INDUK DEK PENDEK 1941 ---------- P 260 × L 31,3; draf 8,7. Ciri: dasar kapal tempur jelajah yang diubah, pulau mungil di KIRI, cerobong besar melengkung turun di kanan, dek terbang kayu ditopang tiang di haluan dan buritan, meriam kasemat di belakang. */
kapal('kapal-induk-asia-41', { nama: 'Kapal induk dek kayu 1941', kelompok: 'Kapal induk', acuan: 'Akagi', tahun: 1941, ukuran: [38, 260.7, 47], draf: 8.7 }, K => {
  const abu = CAT('#6a7272', .62);
  K.warna = { lam: abu, atas: abu, dek: CAT('#5c4a3c', .85), bawah: MERAH_LUNAS, garis: GELAP, dekTerbang: M('planks', hex('#a08a5e'), .85), lift: CAT('#8a7a58', .85) };
  K.lambung({ L: 260.7, B: 31, D: 17, T: 8.7, dek: [[0, 19], [.12, 17.6], [.3, 17], [.9, 17], [.9, 13], [1, 13]], haluan: [[0, 14], [3, 9], [8.7, 8], [19, 0]], buritan: [[0, 44], [4, 22], [7, 8], [8.7, 3], [13, 0]], masuk: .46, keluar: .4, tajam: [1.4, 1.9], tr: [[0, .06], [7, .2], [13, .5], [17, .7]], bundar: .04, bilga: 5, datar: .6, tampang: [[0, .6], [1, .8], [5, 1.02], [8.7, 1.02], [11, .97], [19, 1]] });
  K.blok('hanggar1', .13, .9, 27.6, 5, { z: 17, pot: [6, 2], tingkap: [[2.6, 30]], pagar: false }); K.blok('hanggar2', .16, .88, 25, 5.4, { z: 22, pot: [5, 2], kotakjend: [[3, 9, 9, 1.8]], tempelan: false }); K.blok('muka_hanggar', .1, .14, 16, 4.6, { z: 17.2, pot: [3, 0], jend: { z: 2, h: 1, sisi: 1 } });
  penyangga(K, .055, 18.4, 27, [6]); penyangga(K, .085, 18, 27, [8]); penyangga(K, .915, 13, 27, [6, 10]); penyangga(K, .955, 13, 27, [6, 10]);
  K.dekTerbang([[-7.6, .035], [7.6, .035], [15.2, .13], [15.2, .8], [12.6, .975], [-12.6, .975], [-15.2, .8], [-15.2, .13]], 28.4, 1.3); K.garis([[0, .05, 0, .96, 5], [-9, .1, -9, .95], [9, .1, 9, .95]], .4); K.lift('lift1', -6, 6, .27, .32, .8, { dasar: false }); K.lift('lift2', -6, 6, .53, .58, .8, { dasar: false }); K.lift('lift3', -5, 5, .8, .845, .8, { dasar: false }); K.kawat(deretan(.62, .92, 9).map(u => [-11, u, 11, u])); K.garis([[-6, .94, -6, .97], [-3, .94, -3, .97], [0, .94, 0, .97], [3, .94, 3, .97], [6, .94, 6, .97]], 1.4, CAT('#a33a2e', .8));
  let x = -16.4, z = K.blok('pulau', .43, .475, 5, 2.6, { z: 28.35, x, bulat: [2, 1.6], tingkap: [[1.5, 3]], pintu: 1, pagar: true }); K.add('penopang_pulau', kotak(4, 14, 4, x + .4, K.y(.452), 26.4, .4), abu); z = K.blok('pulau2', .435, .468, 4.4, 2.4, { z, x, bulat: [2, 1.4], jend: { z: 1, h: .9, sisi: .9 }, pagar: true }); K.radar('pengukur', A.pengukur(4.4, abu), [x, .447, z]); K.tiang('tiang', .472, 13, { z: z - 2, x, r: .2, andang: [[8, 5]] });
  // cerobong melengkung turun di kanan
  const yc = K.y(.42), lintas = [[10, 23.6], ...deretan(90, -20, 12).map(t => [15.2 + 4.6 * Math.cos((t * Math.PI) / 180), 19 + 4.6 * Math.sin((t * Math.PI) / 180)])];
  K.add('cerobong_turun', `${pipa(lintas.map(([q, w]) => [q, 0, w]), 2.7)} | scale(1,1.8,1) | move(0,${f(yc)},0)`, abu); K.add('cerobong_mulut', `cyl(2.3,.2,segs=24) | scale(1,1.8,1) | rot(0,20,0) | move(${f(lintas.at(-1)[0])},${f(yc)},${f(lintas.at(-1)[1])})`, HITAM); K.ulang('cerobong_rusuk', `torus(2.72,.14,segs=26,rings=6) | scale(1,1.8,1)`, [30, 75].map(t => [15.2 + 4.6 * Math.cos((t * Math.PI) / 180), yc, 19 + 4.6 * Math.sin((t * Math.PI) / 180)]), abu, [30, 75].map(t => [0, -t, 0]));
  K.add('cerobong_kecil', pipa([[14, yc + 13, 23], [17.6, yc + 13, 25], [18.6, yc + 13, 28]], 1.3), abu);
  const m = menara({ gaya: 'perisai', w: 3.8, l: 4.2, t: 2.5, n: 2, kal: .1, pj: 3.8, cat: abu }).semua; const Lm = [.3, .34, .56].flatMap(u => [[-17, u, 22.6, -14], [17, u + .2, 22.6, 14]]); K.pasang('m120', m, Lm); K.pasang('m120a', [['cyl(2.4,2.6,segs=20) | move(0,0,-1.3)', abu], [kotak(3, 3, 1.4, 0, 0, -3, .1), abu]], Lm);
  K.pasang('kasemat', [['cyl(1.9,2.6,segs=20)', abu], ['cyl(.2,6.4,segs=10,axis=y) | move(0,-3.8,.2)', BAJA]], dua([[12.6, .8, 15.4, 160], [12.6, .83, 15.4, 160], [12.4, .86, 15.4, 160]])); K.pasang('aa25', A.tiga25(abu), [.2, .24, .62, .66, .7, .74].flatMap(u => [[-16.4, u, 25.4, -90], [16.4, u + .04, 25.4, 90]])); [[-16.4, .18, .27], [-16.4, .6, .78], [16.4, .2, .32], [16.4, .62, .8]].forEach(([q, a, b], i) => K.galeri('galeri' + i, q, a, b, 25.3, 2.8));
  const p1 = pesawatBaling({ L: 9, S: 12, cat: PEMBURU_ASIA }), p2 = pesawatBaling({ L: 10.2, S: 14.4, cat: PEMBURU_HIJAU, kaca: .6 }); K.parkir('pemburu', p1, [[0, .5, 0], [-6, .61, 5], [6, .63, -5], [0, .66, 0]]); K.parkir('torpedo', p2, [[-7, .72, 0], [7, .74, 0], [0, .77, 0], [-7, .86, 0], [7, .88, 0], [0, .9, 0]]);
  K.sekoci(dua([[8, .945, 13.2]]), { L: 10, B: 2.8, davit: false }); K.pagarTepi(.02, .12, { jarak: 3.4 }); K.pagarTepi(.905, .985, { jarak: 3.4 }); K.tingkap(.05, .88, 40, 3, .24); K.jangkar(.05, 4.6, 1.5); K.perlengkapan({ kapstan: .075, bolder: [.04, .09, .97] }); K.tiang('tiang_radio', .7, 14, { z: 25, x: 17.6, r: .2 }); K.lampuJalan(.5, 15.2, 27.7);
  dorongan(K, { R: 2.4, u: .915, x: [4, 8.6], z: 2.6, kemudi: [0], c: 7, tinggi: 6.6 });
});

/* ---------- KAPAL INDUK 1938 ---------- P 246,7 × L 33; draf 7,9. Ciri: pulau panjang dengan cerobong besar pipih tertutup menyatu di belakang, tiang kaki tiga gemuk, hanggar terbuka, dek kayu biru. */
kapal('kapal-induk-hanggar-38', { nama: 'Kapal induk 1938', kelompok: 'Kapal induk', acuan: 'Yorktown / Enterprise (CV-6)', tahun: 1938, ukuran: [35, 246.7, 52], draf: 7.9 }, K => {
  const abu = CAT('#7d8a91', .62), dek = M('planks', hex('#5d6a72'), .85);
  K.warna = { lam: abu, atas: abu, dek: CAT('#4d5a62', .8), bawah: MERAH_LUNAS, garis: GELAP, lift: CAT('#66747c', .85) };
  K.lambung({ L: 246.7, B: 25.4, D: 15.2, T: 7.9, dek: [[0, 18.6], [.1, 17.4], [.1, 15.4], [1, 15.2]], haluan: [[0, 8], [3, 4], [7.9, 4], [18.6, 0]], buritan: [[0, 42], [4, 20], [6.6, 7], [7.9, 3], [15.2, 0]], masuk: .44, keluar: .4, tajam: [1.4, 1.9], tr: [[0, .06], [6.4, .22], [15.2, .66]], bundar: .035, bilga: 4.4, datar: .6 });
  sisiHanggar(K, .13, .92, 22.6, 15.2, 22.4, 11); penyangga(K, .05, 17.8, 22.4, [3, 6.4]); penyangga(K, .96, 15.2, 22.4, [4, 9]);
  K.dekTerbang([[-9.6, .01], [9.6, .01], [12, .05], [15, .24], [15, .78], [12.6, .985], [-12.6, .985], [-15, .78], [-15, .24], [-12, .05]], 23.8, 1.4, { dek }); K.garis([[0, .02, 0, .97, 6], [-10, .06, -10, .96], [10, .06, 9.4, .96]], .35, GARIS_KUNING); K.lift('lift1', -7.4, 7.4, .19, .25, .8, { dasar: false }); K.lift('lift2', -7.4, 7.4, .5, .56, .8, { dasar: false }); K.lift('lift3', -7.4, 7.4, .73, .79, .8, { dasar: false }); K.kawat(deretan(.82, .94, 8).map(u => [-12, u, 12, u])); K.katapel([[-5, .03, -5.4, .13], [5, .03, 5.4, .13]]);
  const x = 14.8; let z = K.blok('pulau', .4, .585, 6.4, 3, { z: 23.75, x, bulat: [2.4, 2], tingkap: [[1.6, 9]], pintu: 3, pagar: true }), z2 = K.blok('pulau2', .41, .46, 5.8, 3, { z, x, bulat: [2.4, 1], tingkap: [[1.6, 3]] }); z2 = K.blok('anjungan', .41, .455, 5.8, 2.6, { z: z2, x, bulat: [2.4, 1], jend: { z: 1.2, h: .9, sisi: .8 }, pagar: true }); K.radar('pengarah1', A.pengarah(abu), [x, .422, z2]);
  K.tiang('tiang', .452, 22, { z: z2 - 5, x, r: .5, kaki: 6, andang: [[13, 6], [18, 4]] }); K.pasang('pos', [[`cyl(1.7,1.6,segs=18)`, abu]], [[x, .4525, z2 + 6]]); K.radar('radar1', A.jaring(5, 5.4, BAJA, .1), [x, .4535, z2 + 17]); K.cerobong('cerobong', .525, 12.6, 2.6, 10.4, { z: z - .2, x, topi: 1.8, kerucut: .96, pipa: 4, e: 3, tudung: true }); K.radar('pengarah2', A.pengarah(abu), [x, .578, z]);
  [[-15.6, .06, .14], [-15.8, .24, .46], [-15.8, .6, .74], [-14.6, .8, .92], [15.6, .12, .36], [15.6, .62, .76], [14.4, .8, .92]].forEach(([q, a, b], i) => K.galeri('galeri' + i, a < .1 ? -12.6 : q, a, b, 22, 2.4)); const m = A.meriamSatu(.1, 3.4, 2, abu, false); K.pasang('m127', m, [[-15.8, .14, 22.1, -20], [-15.8, .17, 22.1, -20], [15.8, .14, 22.1, 20], [15.8, .17, 22.1, 20], [-15, .84, 22.1, -160], [-15, .88, 22.1, -160], [15, .84, 22.1, 160], [15, .88, 22.1, 160]]); K.pasang('m127a', [[kotak(4.4, 6.4, 1.2, 0, 0, -.7, .1), abu]], dua([[14.6, .155, 22.1], [13.6, .86, 22.1]]));
  K.pasang('b20', A.oerlikon(abu), deretan(.26, .44, 7).concat(deretan(.62, .72, 4)).map(u => [-16, u, 22.1, -90]).concat(deretan(.22, .35, 5).map(u => [16, u, 22.1, 90]))); K.pasang('b40', A.bofors4(abu), [[x, .392, 23.8, 0], [x, .6, 23.8, 180], [0, .04, 18.2, 0], [0, .985, 15.3, 180]]);
  K.parkir('pemburu', pesawatBaling({ L: 9, S: 11.6, cat: CAT('#6d8296') }), [[-5, .4, 6], [4, .37, -4], [0, .32, 0]]); K.parkir('tukik', pesawatBaling({ L: 10, S: 12.6, cat: CAT('#51687c'), kaca: .6 }), [[-6.6, .62, 4], [5.6, .64, -4], [-6.6, .69, 0], [5.6, .71, 0]]); K.parkir('lipat', pesawatBaling({ L: 10.6, S: 14, cat: CAT('#51687c'), lipat: true, kaca: .6 }), deretan(.83, .94, 3).flatMap(u => [-8.4, -2.8, 2.8, 8.4].map(q => [q, u, 0])));
  K.pagarTepi(.012, .095, { jarak: 3.2 }); K.tingkap(.12, .95, 36, 2.4, .22); K.jangkar(.045, 4, 1.4); K.perlengkapan({ kapstan: .07, bolder: [.03, .085] }); K.lampuJalan(.5, 15, 23.2); K.sekoci([[-15.9, .52, 18.6]], { L: 8, B: 2.4, davit: false }); dorongan(K, { R: 2.2, u: .918, x: [3.6, 7.6], z: 2.4, kemudi: [0], c: 6.4, tinggi: 6 });
});

/* ---------- KAPAL INDUK BERHANGGAR TERTUTUP 1938 ---------- P 243,8 × L 28,9; draf 8,5. Ciri: lambung menyatu sampai dek terbang (tinggi, tertutup), dek menjorok jauh melewati buritan, pulau ramping di kanan, meriam 114 mm ganda di sudut tepat di bawah dek. */
kapal('kapal-induk-tertutup-38', { nama: 'Kapal induk berhanggar tertutup 1938', kelompok: 'Kapal induk', acuan: 'HMS Ark Royal', tahun: 1938, ukuran: [31, 243.8, 53], draf: 8.5 }, K => {
  const abu = CAT('#8b969a', .6), tua = CAT('#5c6a72', .65);
  K.warna = { lam: abu, atas: abu, dek: tua, bawah: MERAH_LUNAS, garis: GELAP, dekTerbang: CAT('#575f60', .85), lift: CAT('#6b7475', .85), belang: [[tua, [[.1, 0], [.24, 0], [.34, 40], [.2, 40]]], [tua, [[.56, 0], [.68, 0], [.58, 40], [.46, 40]]]] };
  K.lambung({ L: 222, B: 28.9, D: 25.6, T: 8.5, dek: [[0, 25.6], [1, 25.6]], haluan: [[0, 9], [4, 4], [8.5, 4], [17, 2], [25.6, 0]], buritan: [[0, 32], [4, 16], [7, 6], [8.5, 2], [25.6, 0]], masuk: .4, keluar: .36, tajam: [1.45, 2.3], tr: [[0, .06], [7, .24], [16, .62], [25.6, .8]], bundar: .05, bilga: 4.6, datar: .62, tanpaGeladak: true, garis: .5 });
  K.L = 243.8; const y0 = K.y; K.y = u => (u - .5) * 243.8 + 10.9;   // dek terbang lebih panjang dari lambung
  K.dekTerbang([[-9, -.0], [9, 0], [13.4, .06], [14.4, .2], [14.4, .8], [12.6, .92], [10, .995], [-10, .995], [-12.6, .92], [-14.4, .8], [-14.4, .2], [-13.4, .06]], 26.7, 1.2); K.garis([[0, .02, 0, .97, 6], [-10, .08, -10, .9], [9, .08, 9, .9]], .4); K.lift('lift1', -4, 4, .2, .26, .7, { dasar: false }); K.lift('lift2', -10.4, -3.4, .46, .52, .7, { dasar: false }); K.lift('lift3', -4, 4, .72, .78, .7, { dasar: false }); K.kawat(deretan(.8, .92, 7).map(u => [-11, u, 11, u])); K.katapel([[-5, .02, -5, .14], [5, .02, 5, .14]]);
  K.ulang('penopang_buritan', pipa([[0, -10, -7], [0, 6, -.8]], .4), dua([[8, .925, 26.5]]).map(([x, u, z]) => [x, K.y(u), z]), abu);
  const x = 13.4; let z = K.blok('pulau', .43, .575, 4.6, 2.8, { z: 26.65, x, bulat: [2, 2], tingkap: [[1.5, 8]], pintu: 2, pagar: true }), z2 = K.blok('anjungan', .435, .475, 4.6, 2.6, { z, x, bulat: [2, 1], tingkap: [[1.5, 2]] }); z2 = K.blok('anjungan2', .435, .47, 5, 2.4, { z: z2, x, bulat: [2, 1], jend: { z: 1.1, h: .8, sisi: .8 }, pagar: true }); K.radar('pengarah', A.pengarah(abu), [x, .448, z2]); K.tiang('tiang', .478, 19, { z: z2 - 5, x, r: .34, kaki: 5, andang: [[12, 7], [15, 4]] }); K.pasang('suar', [[`${bubut([[0, 0], [.7, 0], [.8, .8], [.8, 1.8], [0, 2]], 16)}`, PUTIH]], [[x, .478, z2 + 13.8]]); K.cerobong('cerobong', .525, 9.4, 1.9, 5.6, { z: z - .2, x, topi: 1.4, pipa: 3, tudung: true });
  const m = menara({ gaya: 'bundar', w: 5.2, l: 5.2, t: 2.6, n: 2, kal: .1, pj: 4, jarak: 1.2, cat: abu }).semua, Lm = dua([[14.6, .2, 22.6, 14], [14.6, .235, 22.6, 14], [14.4, .77, 22.6, 166], [14.2, .805, 22.6, 166]], true); K.pasang('m114', m, Lm); K.pasang('m114a', [['cyl(2.7,2.4,segs=22) | move(0,0,-1.2)', abu]], Lm); K.pasang('pompom', A.pompom(abu), [[x, .41, 26.8, 0], [x, .6, 26.8, 180], [-15.4, .42, 24.6, -20], [-15.4, .56, 24.6, -160]]); K.galeri('galeri1', -15.4, .3, .7, 24.5, 2.4); K.galeri('galeri2', 15.4, .28, .7, 23.6, 2.2); K.pasang('mg', A.mitraliur(abu, 4), [[-15.4, .33, 24.6, -90], [-15.4, .65, 24.6, -90], [15.4, .33, 23.7, 90], [15.4, .65, 23.7, 90]]);
  // bukaan lambung: tempat sekoci & jalan sisi
  K.tempel('bukaan', kotak(.2, 14, 3.2), [[.3, 15.6], [.4, 15.6], [.52, 15.6], [.62, 15.6]], HITAM); K.sekoci(dua([[14.4, .4, 14.4], [14.4, .52, 14.4]]), { L: 9, B: 2.4, davit: false }); [6, 9, 12.4].forEach((d, i) => K.tingkap(.06 + i * .02, .9, 34, d, .22)); K.jangkar(.06, 9, 1.5); K.tempel('kisi_haluan', kotak(.12, 6, 2.2), [[.06, 22.4]], GELAP);
  K.parkir('sayapganda', pesawatBaling({ L: 10.8, S: 13.8, cat: CAT('#76847c'), biplan: true, kaca: .4 }), [[-5.6, .34, 4], [4, .37, -4], [-5, .58, 0], [4.6, .62, 0]]); K.parkir('lipat', pesawatBaling({ L: 10, S: 13, cat: CAT('#5f6d66'), lipat: true }), deretan(.82, .93, 3).flatMap(u => [-7.6, -2.5, 2.5, 7.6].map(q => [q, u, 0]))); K.lampuJalan(.62, 14.4, 26.2);
  K.y = y0; K.L = 222; dorongan(K, { R: 2.4, u: .93, x: [0, 6], z: 2.6, kemudi: [0], c: 6.4, tinggi: 6.4, uk: .97 });
});

/* ---------- KAPAL INDUK PENGAWAL 1943 ---------- P 156 × L 33; draf 6,3. Ciri: badan kapal niaga pendek, dek terbang persegi, pulau mungil di kanan, empat cerobong pendek di sisi dek, satu meriam di buritan. */
kapal('kapal-induk-pengawal-43', { nama: 'Kapal induk pengawal 1943', kelompok: 'Kapal induk', acuan: 'Casablanca class', tahun: 1943, ukuran: [33, 156.1, 42], draf: 6.3 }, K => {
  const abu = CAT('#8e9aa0', .62), tua = CAT('#3f4a55', .65), dek = M('planks', hex('#5c6a74'), .85);
  K.warna = { lam: abu, atas: abu, dek: CAT('#4d5a62', .8), bawah: MERAH_LUNAS, garis: GELAP, lift: CAT('#66747c', .85), belang: [[tua, [[.05, 0], [.18, 0], [.34, 30], [.16, 30]]], [tua, [[.42, 0], [.5, 0], [.62, 30], [.46, 30]]], [tua, [[.74, 0], [.9, 0], [.82, 30], [.7, 30]]]] };
  K.lambung({ L: 154, B: 19.9, D: 13, T: 6.3, dek: [[0, 16.6], [.1, 15.4], [.1, 13], [1, 13]], haluan: [[0, 6], [2, 3], [6.3, 3], [16.6, 0]], buritan: [[0, 22], [3, 10], [5.4, 4], [6.3, 2], [13, 0]], masuk: .34, keluar: .32, tajam: [1.5, 2.1], tr: [[0, .08], [5.4, .3], [13, .7]], bundar: .05, bilga: 3, datar: .76 });
  sisiHanggar(K, .13, .9, 19, 13, 18.6, 7); penyangga(K, .05, 15.4, 18.6, [3, 6]); penyangga(K, .95, 13, 18.6, [4, 8]); K.dekTerbang([[-11, .015], [11, .015], [12.2, .05], [12.2, .95], [11, .99], [-11, .99], [-12.2, .95], [-12.2, .05]], 20, 1.4, { dek }); K.garis([[0, .03, 0, .96, 5], [-9, .05, -9, .95], [9, .05, 9, .95]], .35); K.lift('lift1', -6.2, 6.2, .22, .3, .8, { dasar: false }); K.lift('lift2', -6.2, 6.2, .72, .8, .8, { dasar: false }); K.kawat(deretan(.6, .92, 9).map(u => [-10.6, u, 10.6, u])); K.katapel([[-5, .03, -5, .2]]);
  const x = 13.2; K.add('alas_pulau', kotak(4, 17, 1.4, 13.4, K.y(.32), 19.2, .2), abu); let z = K.blok('pulau', .27, .37, 3.4, 2.5, { z: 19.9, x, bulat: [1.4, 1], tingkap: [[1.4, 3]], pintu: 1, pagar: true }); z = K.blok('anjungan', .28, .335, 3.4, 2.3, { z, x, bulat: [1.4, .8], jend: { z: 1, h: .8, sisi: .9, tiang: .9 }, pagar: true }); K.tiangKisi('kisi', .35, 12, 2.4, 1, { z: 22.4, x, n: 5, r: .1 }); K.radar('radar1', A.jaring(4.4, 4, BAJA, .09), [x, .35, 35]); K.radar('radar2', A.bilahRadar(3), [x, .335, z + 1]); K.add('tiang_r', silinder(.12, 1.2, x, K.y(.335), z + .5), abu);
  K.ulang('cerobong_tepi', `cyl(.62,3.2,segs=16) | rot(0,24,0) | move(0,0,1.2)`, [[13, K.y(.52), 19.4], [13, K.y(.56), 19.4]], abu); K.ulang('cerobong_tepi2', `cyl(.62,3.2,segs=16) | rot(0,-24,0) | move(0,0,1.2)`, [[-13, K.y(.52), 19.4], [-13, K.y(.56), 19.4]], abu); K.ulang('cerobong_topi', 'cyl(.66,.5,segs=16) | rot(0,24,0)', [[13.6, K.y(.52), 21.9], [13.6, K.y(.56), 21.9]], GELAP); K.ulang('cerobong_topi2', 'cyl(.66,.5,segs=16) | rot(0,-24,0)', [[-13.6, K.y(.52), 21.9], [-13.6, K.y(.56), 21.9]], GELAP);
  [[-13, .08, .48], [-13, .6, .92], [13, .08, .24], [13, .6, .92]].forEach(([q, a, b], i) => K.galeri('galeri' + i, q, a, b, 18.4, 2.2)); K.pasang('b20', A.oerlikon(abu), [.12, .2, .28, .4, .66, .8].map(u => [-13.2, u, 18.5, -90]).concat([.12, .2, .66, .8].map(u => [13.2, u, 18.5, 90]))); K.pasang('b40', A.bofors2(abu), [[-13, .46, 18.6, -20], [13, .88, 18.6, 160], [-13, .88, 18.6, -160]]); K.pasang('m127', A.meriamSatu(.1, 3.4, 2, abu, false), [[0, .97, 13.1, 180]]);
  K.parkir('pemburu', pesawatBaling({ L: 8.8, S: 11.6, cat: PEMBURU }), [[-5, .4, 5], [4, .44, -4], [-5, .5, 3]]); K.parkir('lipat', pesawatBaling({ L: 10.6, S: 14, cat: PEMBURU, lipat: true, kaca: .6 }), deretan(.66, .93, 4).flatMap(u => [-7, 0, 7].map(q => [q, u, 0]))); K.pagarTepi(.02, .095); K.tingkap(.12, .94, 22, 2.4, .2); K.jangkar(.06, 4, 1.2); K.perlengkapan({ kapstan: .06, bolder: [.03, .085] }); K.lampuJalan(.54, 12.2, 19.4); dorongan(K, { R: 2, u: .93, x: [3.6], z: 2.2, kemudi: [0], c: 4.6, tinggi: 5 });
});

/* =====================================================================================================
   KAPAL PENDARAT DAN PEMBANTU
   ===================================================================================================== */
/* ---------- KAPAL PENDARAT TANK 1943 ---------- P 100 × L 15,2; draf 2,4 (haluan) – 4,3. Ciri: haluan bundar tinggi berpintu ganda + rampa, geladak panjang rata berisi truk, bangunan kecil di buritan, sekoci pendarat bergantung di sisi. */
kapal('kapal-pendarat-tank-43', { nama: 'Kapal pendarat tank 1943', kelompok: 'Kapal pendarat dan pembantu', acuan: 'LST Mk 2', tahun: 1943, ukuran: [15.2, 100, 26], draf: 3.4, gerak: { pintul: ['y', 0, -1.7], pintur: ['y', 0, 1.7], rampa: ['x', 0, 1.35] } }, K => {
  const abu = CAT('#7f8c93', .62), dek = CAT('#4d5a62', .8);
  K.warna = { lam: abu, atas: abu, dek, bawah: MERAH_LUNAS, garis: GELAP };
  const y0 = -50, zd = 8.6;
  K.lambung({ L: 100, B: 15.2, D: zd, T: 3.4, dek: [[0, 11], [.14, 10.4], [.17, zd], [1, zd]], haluan: [[0, 9], [1.4, 4], [3.4, 1.6], [11, 0]], buritan: [[0, 18], [2, 8], [3.4, 2], [8.6, 0]], masuk: .2, keluar: .2, tajam: [2.2, 2.8], tr: [[0, .3], [3, .7], [8.6, .86]], bilga: 1, datar: .92, lubang: [kotak(5.6, 16, 5.4, 0, y0 + 6, 6.2)] });
  // lorong haluan: lantai dalam, dinding gelap, rampa + pintu ganda melengkung mengikuti haluan
  K.add('lorong', `${kotak(5.5, .2, 5.3, 0, y0 + 13.9, 6.2)} | add(${kotak(5.5, 9, .12, 0, y0 + 9.4, 3.56)})`, GELAP); K.pasang('truk_dalam', [[`${kotak(2.2, 5, 1.2, 0, 0, 1.4, .1)} | add(${kotak(2, 1.6, 1, 0, -1.4, 2.4, .1)})`, CAT('#5a6246')], [`${jumlah([-1, 1].flatMap(s => [-1.6, 1.6].map(y => silinder(.45, .3, s * .9, y, .45, 'x', 14))))}`, HITAM]], [[0, .115, 3.62]]);
  [-1, 1].forEach(s => { const id = s < 0 ? 'pintul' : 'pintur'; const g = (z, d) => deretan(0, 1, 7).map(t => { const y = y0 + K.garisAir(z)[0][1] + 50 + t * 6.2; return [s * Math.max(K.hb(y, z) - d, .06), y]; });
    const lap = [2.9, 5, 7.4, 9.2].map(z => { const a = g(z, -.03), b = g(z, .22).reverse(); const p = [...a, ...b]; return [z, s > 0 ? p : p.reverse()]; }); K.add(`r_${id}_daun`, loftZ2(lap), abu); K.add(`r_${id}_engsel`, `${jumlah([3.6, 5.6, 7.8].map(z => silinder(.14, .5, s * (K.hb(y0 + 7.6, z) - .1), y0 + 7.9, z)))}`, BAJA); K.part(id, [s * K.hb(y0 + 7.8, 6), y0 + 7.9, 6]); });
  K.add('r_rampa_pelat', `${kotak(5.2, .25, 5, 0, y0 + 8.4, 6.1)} | add(${jumlah(deretan(-2, 2, 5).map(z => kotak(4.8, .12, .12, 0, y0 + 8.22, 6.1 + z)))})`, abu); K.part('rampa', [0, y0 + 8.4, 3.62]); K.add('ambang', kotak(5.8, .5, .8, 0, y0 + 8.4, 9.2), abu);
  // geladak: muatan truk, palka, corong
  const truk = [[`${kotak(2.3, 3.6, 1, 0, 1.2, 1.5, .06)} | add(${kotak(2.1, 1.6, 1.5, 0, -1.5, 1.7, .15)}) | add(${kotak(1.7, 1.1, .9, 0, -2.8, 1.35, .1)})`, CAT('#5f6848', .75)], [`${kotak(2.24, 3.4, 1.1, 0, 1.2, 2.5, .3)}`, KANVAS], [`${jumlah([-1, 1].flatMap(s => [-2.6, .9, 2.1].map(y => silinder(.48, .3, s * .95, y, .48, 'x', 14))))} | add(${kotak(1.9, .06, .6, 0, -2.29, 2.1)})`, HITAM]]; K.pasang('truk', truk, [.24, .32, .4, .48].flatMap(u => [-4.4, 0, 4.4].map(x => [x, u, zd])).filter((_, i) => i !== 7)); K.add('palka', kotak(5.6, 7, .4, 0, K.y(.56), zd + .2, .1), abu); K.pasang('ventil', [[`${bubut([[0, 0], [.35, 0], [.35, 1], [.55, 1.1], [.55, 1.4], [0, 1.55]], 14)}`, abu]], [.2, .3, .4, .5, .6].flatMap(u => [[-6.8, u], [6.8, u]]));
  // bangunan buritan
  let z = K.blok('rumah', .76, .91, 12, 2.5, { tingkap: [[1.5, 6]], pintu: 2, pagar: true, pot: [1, 1] }); z = K.blok('rumah2', .78, .87, 8, 2.4, { z, tingkap: [[1.5, 3]], pagar: true, pot: [1, .6] }); z = K.blok('anjungan', .785, .835, 5.6, 2.2, { z, jend: { z: 1, h: .8, sisi: .8, tiang: .9 }, pot: [.8, .4], pagar: true }); K.tiang('tiang', .86, 13, { z: 13.4, r: .16, kaki: 3, andang: [[8, 4]] }); K.radar('radar', A.kubah(.5, PUTIH, .2), [0, .82, z]); K.pasang('ventil2', [[`${pipa([[0, 0, 0], [0, 0, 1.6], [0, -.5, 2]], .35)}`, abu]], dua([[4.6, .87, 11.1]]));
  const b4 = [[0, .06, 10.6, 0], ...dua([[4.6, .12, 10.5, 20]]), [0, .965, zd + .1, 180], ...dua([[4.6, .955, zd + .1, 160]])]; K.pasang('b40', A.bofors2(abu), b4.filter((_, i) => i % 3 === 0)); K.pasang('b20', A.oerlikon(abu), b4.filter((_, i) => i % 3)); K.pasang('bak', A.bak(1.7, 1.2, abu), b4); K.ulang('bak_kaki', 'cyl(.7,1,segs=14) | move(0,0,.5)', b4.map(([x, u, q]) => [x, K.y(u), q - .1]).filter((_, i) => i % 3 === 0), abu); K.pasang('b20s', A.oerlikon(abu), dua([[6.4, .72, zd, 90], [6.6, .22, zd, 90]]));
  // sekoci pendarat bergantung (davit)
  K.pasang('lcvp', [[`${faset([[0, 1.1, 1.4, -4.6, 5, .3, .1], [.6, 1.5, 1.6, -5, 5.4, .2, .1], [1.8, 1.6, 1.6, -5.2, 5.4, .1, .1]])} | cut(${kotak(2.7, 8.6, 2, 0, 0, 1.5)})`, abu]], [[-8.3, .68, 7.6], [8.3, .68, 7.6]]); K.ulang('davitb', `${pipa([[0, 0, 0], [0, 0, 3.4], [0, .0, 3.8]], .16)} | add(${pipa([[-1.9, 0, 3.8], [1.9, 0, 3.8]], .14)})`, [.64, .72].flatMap(u => [[-6.7, K.y(u), zd], [6.7, K.y(u), zd]]), abu);
  K.pagarTepi(.17, .985, { jarak: 2.6 }); K.bulwark(.0, .15, 1, { n: 9 }); K.tingkap(.72, .96, 8, 2, .2); K.jangkar(.05, 3.2, .9); K.perlengkapan({ bolder: [.19, .4, .7, .97], kapstan: .16, rantai: false }); K.lampuJalan(.795, 2.9, 14.6); K.add('jangkar_buritan', `${kotak(.3, .25, 2.2, 0, 50.2, 5.4)} | add(${kotak(2, .3, .5, 0, 50.2, 4.4)})`, BAJA); K.strip('rel', .15, .98, () => 5.4, .12, abu, 16);
  dorongan(K, { R: 1.1, u: .93, x: [3.6], z: 1, kemudi: [-3.6, 3.6], c: 1.8, tinggi: 2.6, uk: .965 });
});
function loftZ2(L) { return `loft([${L.map(([z, p]) => `(${f(z)},${pts2(p)})`).join(',')}])`; }

/** kapal pendarat bak terbuka (LCT/LCM): bak kargo, pintu rampa depan r_pintu, rumah kemudi belakang */
function bakPendarat(K, { L, B, zd, T, zl, lb, yb1, rumah, muatan, senjata, abu }) {
  K.warna = { lam: abu, atas: abu, dek: CAT('#59646a', .8), bawah: MERAH_LUNAS, garis: GELAP };
  const y0 = -L / 2; K.lambung({ L, B, D: zd, T, haluan: [[0, L * .16], [T, L * .06], [zd, 0]], buritan: [[0, L * .1], [T, .3], [zd, 0]], masuk: .1, keluar: .12, tajam: [4, 5], tr: [[0, .85], [zd, .94]], bilga: .5, datar: .95, ujung: B * .4, lubang: [kotak(lb, yb1 - y0 + 4, zd, 0, (yb1 + y0 - 4) / 2, zl + zd / 2)], garis: .1, tepiDek: .06, tanpaGeladak: false });
  K.add('lantai', kotak(lb - .04, yb1 - y0 - .4, .08, 0, (yb1 + y0) / 2 + .2, zl + .03), M('planks', hex('#7d705a'), .9)); K.ulang('rusuk_bak', kotak(.12, .12, zd - zl - .08), [-1, 1].flatMap(s => deretan(y0 + 1.4, yb1 - .5, Math.round(L / 2)).map(y => [s * (lb / 2 - .05), y, (zd + zl) / 2])), abu);
  K.add('r_pintu_pelat', `${kotak(lb - .1, .16, zd - zl + .5, 0, y0 + .15, (zd + zl) / 2 + .2)} | add(${jumlah(deretan(-lb * .4, lb * .4, 5).map(x => kotak(.12, .12, zd - zl + .3, x, y0 + .28, (zd + zl) / 2 + .15)))}) | add(${jumlah([.25, .5, .75].map(k => kotak(lb - .2, .1, .1, 0, y0 + .02, zl + (zd - zl) * k)))})`, abu); K.part('pintu', [0, y0 + .15, zl], ['x', 0, 1.8]); K.add('engsel_pintu', `${silinder(.13, lb - .1, 0, y0 + .2, zl - .07, 'x', 14)} | add(${kotak(lb - .1, .3, .1, 0, y0 + .32, zl - .08)})`, abu);
  [-1, 1].forEach((s, i) => { K.add('kabel_pintu' + i, pipa([[s * (lb / 2 + .15), y0 + .2, zd + .35], [s * (lb / 2 + .2), y0 + L * .3, zd + .35]], .03), BAJA); K.add('katrol' + i, silinder(.18, .16, s * (lb / 2 + .2), y0 + .5, zd + .2, 'x', 12), BAJA); }); K.strip('rel_gosok', .05, .98, () => zd - .3, .09, CAT('#40474a'), 12); K.tempel('ban_gantung', 'torus(.34,.13,segs=14,rings=8) | rot(0,90,0)', [.2, .5, .8].map(u => [u, zd - .8]), M('rubber', hex('#2b2b2c'), .9), { keluar: .12 });
  rumah(K, y0); muatan?.(K, y0); senjata?.(K, y0); K.perlengkapan({ bolder: [.12, .5, .95], kapstan: 0, k: .5 });
}
const TANK_KECIL = [[`${faset([[.5, 1.25, 1.25, -2.8, 2.8, .1], [1.3, 1.2, 1.2, -2.6, 2.8, .1], [1.75, 1.05, 1.1, -1.4, 2.6, .1]])} | add(${bubut([[0, 0], [1, 0], [.95, .5], [.7, .75], [0, .8]], 18)} | move(0,0,1.75)) | add(${silinder(.09, 2.4, 0, -2, 2.15, 'y', 10)}) | add(${silinder(.28, .16, .3, .2, 2.6)})`, CAT('#5b6345', .75)], [`${jumlah([-1, 1].map(s => prismaX([[-2.9, .55], [-2.5, .05], [2.4, .05], [2.9, .5], [2.6, .95], [-2.6, .95]], s * 1.15 - .2, s * 1.15 + .2)))}`, HITAM]];

/* ---------- LCT ---------- P 36 × L 9,8. Ciri: bak rata berisi tiga tank, pintu rampa depan, rumah kemudi kotak kecil di kanan-belakang. */
kapal('kapal-pendarat-bak-42', { nama: 'Kapal pendarat bak tank 1942', kelompok: 'Kapal pendarat dan pembantu', acuan: 'LCT Mk 5', tahun: 1942, ukuran: [9.8, 35.7, 9.5], draf: 1.1 }, K => {
  const abu = CAT('#7c888e', .65); K.titik.berdiri.push([2.4, 5.06, -12.4, 0, 'jurumudi']);
  bakPendarat(K, { L: 35.7, B: 9.8, zd: 2.7, T: 1.1, zl: 1.15, lb: 7.2, yb1: 8, abu, rumah: K => {
    let z = K.blok('rumah', .76, .92, 7.4, 2.2, { pot: [.3, .3], tingkap: [[1.4, 3, .16]], pintu: 1, pagar: true, kotakalat: 0 }); K.blok('pos_kemudi', 0, 0, 2.4, 1.2, { y: [11.2, 13.8], x: 2.4, z, jend: { z: .6, h: .4, sisi: 1, tiang: .6 }, tempelan: false }); K.add('kemudi_pos', `torus(.3,.03,segs=18,rings=6) | rot(70,0,0) | move(2.4,11.9,${f(z + 1.3)})`, HITAM); K.tiang('tiang', .9, 4.6, { z, r: .07, andang: [[3.4, 1.6]] }); K.pasang('bak', A.bak(1.2, 1, abu), [[-2.4, .8, z], [-2.4, .88, z]]); K.pasang('b20', A.oerlikon(abu), [[-2.4, .8, z, 0], [-2.4, .88, z, 180]]); K.lampuJalan(.82, 3.6, 5.6);
  }, muatan: K => K.pasang('tank', TANK_KECIL, [[-1.7, .2, 1.22], [1.8, .24, 1.22], [-1.7, .42, 1.22], [1.8, .46, 1.22], [0, .63, 1.22]]) });
  [-2.6, 0, 2.6].forEach((x, i) => { K.propeler('prop' + (i + 1), x, .94, .45, .42, 3, { poros: 2.4, x0: x, z0: .7, naik: .4 }); K.kemudi('kemudi' + (i || ''), x, .985, .08, 1, .55, { t: .1 }); });
});
/* ---------- LCM ---------- P 15,2 × L 4,3. Ciri: bak untuk satu tank, rampa berkisi di atas, rumah kemudi kecil lapis baja di belakang. */
kapal('kapal-pendarat-sedang-42', { nama: 'Kapal pendarat sedang 1942', kelompok: 'Kapal pendarat dan pembantu', acuan: 'LCM(3)', tahun: 1942, ukuran: [4.3, 15.2, 4.6], draf: .95 }, K => {
  const abu = CAT('#6f7c83', .65);
  bakPendarat(K, { L: 15.2, B: 4.3, zd: 2.3, T: .95, zl: 1, lb: 3.1, yb1: 3.6, abu, rumah: K => {
    K.add('geladak_mesin', kotak(3.6, 3.4, .1, 0, 5.4, 2.36), K.warna.dek); K.ulang('palka_mesin', `${kotak(1.2, 1.3, .14, 0, 0, .07, .03)} | add(${kotak(.4, .05, .05, 0, 0, .17)})`, [[-.85, 4.9, 2.4], [.85, 4.9, 2.4]], abu);
    K.add('pos', `${kotak(1.7, 1.5, 1.35, 0, 6.35, 3.05, .06)} | cut(${kotak(1.56, 1.36, 1.6, 0, 6.35, 3.3)}) | cut(${kotak(1.1, .4, .3, 0, 5.6, 3.35)}) | cut(${kotak(3, .8, .3, 0, 6.3, 3.35)}) | cut(${kotak(.6, .5, 1.3, 0, 7.1, 3.2)})`, abu); K.add('setir', `torus(.24,.025,segs=18,rings=6) | rot(65,0,0) | move(0,6.05,3.15) | add(${silinder(.05, .8, 0, 5.95, 2.75)})`, HITAM); K.pasang('mg', A.mitraliur(BAJA), dua([[1.4, .87, 2.4, 20]])); K.pasang('mgbak', A.bak(.6, .8, abu), dua([[1.4, .87, 2.4]])); K.tiang('tiang', .955, 2.1, { z: 2.4, r: .04, andang: [[1.6, .8]] }); K.lampuJalan(.9, .88, 3.5); K.titik.berdiri.push([0, 2.4, -6.5, 0, 'jurumudi']);
  }, muatan: K => K.pasang('truk', [[`${kotak(1.9, 2.8, .8, 0, .9, 1.2, .05)} | add(${kotak(1.7, 1.2, 1.1, 0, -1.1, 1.4, .1)}) | add(${kotak(1.3, .9, .7, 0, -2, 1.1, .1)})`, CAT('#5f6848', .75)], [kotak(1.86, 2.7, .9, 0, .9, 2, .25), KANVAS], [`${jumlah([-1, 1].flatMap(s => [-1.9, .6, 1.7].map(y => silinder(.4, .24, s * .78, y, .4, 'x', 14))))}`, HITAM]], [[0, .4, 1.08]]) });
  [-.9, .9].forEach((x, i) => { K.propeler('prop' + (i + 1), x, .93, .32, .3, 3, { poros: 1.6, x0: x, z0: .55, naik: .3 }); K.kemudi('kemudi' + (i || ''), x, .98, .06, .8, .4, { t: .1 }); });
});

/* ---------- KAPAL KARGO SERBAGUNA 1942 ---------- P 134,6 × L 17,3; draf 8,5. Ciri: bangunan tengah kotak bercerobong pendek, tiga tiang derek dengan batang muat, lima palka, meriam di buritan, sekoci di sisi. */
kapal('kapal-kargo-konvoi-42', { nama: 'Kapal kargo konvoi 1942', kelompok: 'Kapal pendarat dan pembantu', acuan: 'Liberty ship', tahun: 1942, ukuran: [17.3, 134.6, 36], draf: 8.5 }, K => {
  const abu = CAT('#7a868d', .65), kayu = CAT('#8a6f4a', .85);
  K.warna = { lam: abu, atas: abu, dek: CAT('#6a4a3e', .85), bawah: MERAH_LUNAS, garis: GELAP };
  K.lambung({ L: 134.6, B: 17.3, D: 11.4, T: 7.2, dek: [[0, 14.4], [.12, 12.6], [.3, 11.5], [.7, 11.4], [1, 13]], haluan: [[0, 5], [3, 3.4], [7.2, 2.6], [14.4, 0]], buritan: [[0, 9], [4, 6], [6, 3], [8.5, 1], [13, 0]], masuk: .3, keluar: .3, tajam: [1.8, 2.3], tr: [[0, .08], [5, .14], [7.2, .3], [13, .5]], bundar: .06, bilga: 1.8, datar: .84 });
  K.bulwark(0, .2, 1); K.bulwark(.88, .995, 1, { n: 8 });
  let z = K.blok('rumah', .41, .58, 13.4, 2.5, { pot: [.6, .6], tingkap: [[1.5, 8]], pintu: 2, pagar: true }), z2 = K.blok('rumah2', .42, .53, 12, 2.5, { z, pot: [.6, .6], tingkap: [[1.5, 5]], pintu: 1, pagar: true }); z2 = K.blok('anjungan', .425, .48, 11, 2.4, { z: z2, pot: [.8, .3], jend: { z: 1.1, h: .85, sisi: .7, tiang: 1.2 }, pagar: true }); K.blok('anjungan_atas', .43, .455, 5, 2, { z: z2, jend: { z: .9, h: .7, sisi: .9 }, atap: .5 }); K.cerobong('cerobong', .51, 6.4, 1.6, 2, { z: z2 - 2.5, condong: .3, topi: .8, pipa: 1 });
  K.pasang('palka', [[kotak(6.6, 10, 1.1, 0, 0, .5, .1), abu], [`${kotak(6.4, 9.8, .16, 0, 0, 1.1)} | add(${jumlah(deretan(-3.6, 3.6, 4).map(y => kotak(6.8, .3, .1, 0, y, 1.2)))})`, KANVAS]], [[0, .15], [0, .255], [0, .36], [0, .655], [0, .77]]);
  // tiang derek + batang muat
  [[.2, 18], [.31, 19], [.712, 18]].forEach(([u, h], i) => { K.tiang('tiang' + i, u, h, { r: .5, andang: [[h * .7, 6]], bahan: kayu }); const at = [], rot = []; [[-2.6, 1], [2.6, 1], [-2.6, -1], [2.6, -1]].forEach(([x, d]) => { at.push([x, K.y(u) + d * .8, K.dz(u) + 2.4]); rot.push([d > 0 ? 32 : -32, 0, 0]); }); K.ulang('batang_muat', `cyl(.17,12,segs=8,axis=y) | move(0,6,0)`, at, kayu, rot.map(([a], k) => [a > 0 ? 34 : 180 - 34, 0, 0])); K.tali('tali_muat', [[-2.6, 1], [2.6, 1], [-2.6, -1], [2.6, -1]].map(([x, d]) => [[0, u, K.dz(u) + h * .92], [x, u + (d * 10.6) / 134.6, K.dz(u) + 9]]), .04); K.pasang('alas_derek' + i, [[kotak(6.4, 3.4, 2.3, 0, 0, 1.15, .1), abu], [`${jumlah([-1, 1].flatMap(s => [-1.9, 1.9].map(y => silinder(.45, 1.3, s * 1.8, y * 1.3, .7, 'x', 12))))}`, BAJA]], [[0, u]]); });
  K.sekoci(dua([[6.6, .445, z2 - 2.4], [6.8, .555, z]]), { L: 8, B: 2.5 }); K.pasang('corong', [[`${pipa([[0, 0, 0], [0, 0, 1.9], [0, -.5, 2.3]], .4)} | add(${bubutY([[0, 0], [.4, 0], [.7, .5], [0, .5]], 0, -.35, 2.2, 14)})`, abu]], dua([[4.4, .21], [4.4, .3], [4.4, .71], [3.4, .575, z]]));
  K.pasang('bak', A.bak(1.9, 1.1, abu), [[0, .035, 15.4], [0, .955, 15.4], ...dua([[5.6, .435, z2]])]); K.add('panggung_meriam', silinder(2.4, 2.4, 0, K.y(.955), 14, 'z', 22), abu); K.add('panggung_meriam2', silinder(1.9, 1.6, 0, K.y(.035), 14.6, 'z', 20), abu); K.meriam('m1', menara({ gaya: 'terbuka', w: 2.6, l: 2.8, t: 2, n: 1, kal: .1, pj: 3.4, cat: abu }), 0, .955, { z: 15.2, arah: 180 }); K.pasang('m76', A.meriamSatu(.07, 2.6, 1.8, abu, false), [[0, .035, 15.4]]); K.pasang('b20', A.oerlikon(abu), dua([[5.6, .435, z2, 90]])); K.blok('rumah_buritan', .9, .95, 7, 2.2, { tingkap: [[1.3, 2]], bulat: [0, 1] });
  K.pasang('rakit_miring', [[`${kotak(2.2, 3.2, .5, 0, 0, 0)} | rot(0,40,0)`, CAT('#a08d62')]], dua([[7.4, .22, 14]]).slice(1).concat([[7.4, .7, 13.6]])); K.pagarTepi(.21, .87, { jarak: 3 }); K.tingkap(.9, .97, 4, 2.4, .2); K.jangkar(.06, 3, 1.1); K.perlengkapan({ palka: [], kapstan: .075 }); K.lampuJalan(.43, 5.6, z2 - 1); dorongan(K, { R: 2.5, u: .93, x: [0], z: 2.6, kemudi: [0], c: 3.2, tinggi: 6, uk: .972 });
});

/* ---------- KAPAL RUMAH SAKIT 1941 ---------- P 160 × L 20. Ciri: lambung putih bergaris hijau, bangunan penumpang panjang bertingkat dengan geladak jalan terbuka, satu cerobong besar kuning, banyak sekoci. (Tanpa lambang: hanya garis hijau.) */
kapal('kapal-rumah-sakit-41', { nama: 'Kapal rumah sakit 1941', kelompok: 'Kapal pendarat dan pembantu', acuan: 'HMHS / AHS Centaur & sejenis', tahun: 1941, ukuran: [19.5, 150, 41], draf: 6.6 }, K => {
  const putih = CAT('#e3e3dc', .6), hijau = CAT('#3f7a56', .65), gading = CAT('#d1a653', .6);
  K.warna = { lam: putih, atas: putih, dek: JATI, bawah: MERAH_LUNAS, garis: hijau, pagar: putih };
  K.lambung({ L: 150, B: 19.5, D: 12.4, T: 6.6, dek: [[0, 16.6], [.14, 14.4], [.14, 13.6], [.3, 12.6], [.7, 12.4], [.88, 13.2], [1, 14.4]], haluan: [[0, 5], [3, 2.6], [6.6, 2.2], [16.6, 0]], buritan: [[0, 16], [3, 9], [5.6, 4], [8, 1.6], [14.4, 0]], masuk: .36, keluar: .34, tajam: [1.55, 2.2], tr: [[0, .06], [5, .14], [7, .35], [14.4, .6]], bundar: .06, bilga: 3, datar: .72, garis: .2 });
  [-1, 1].forEach(s => K.add('pita_hijau', `sheet([${[8.6, 9.7].map(z => `[${deretan(.02, .985, 30).map(u => P(s * (K.hb(K.y(u), z) + .01), K.y(u), z)).join(',')}]`).join(',')}], t=.06)`, hijau));
  let z = K.blok('geladak1', .19, .82, 17, 2.7, { bulat: [5, 5], tingkap: [[1.6, 30]], pintu: 5, pagar: true, tempelan: false }), z2 = K.blok('geladak2', .22, .78, 13, 2.7, { z, bulat: [4, 4], kotakjend: [[1.6, 26, 1.1, .8]], pagar: true }); K.ulang('tiang_geladak', kotak(.16, .16, 2.7), deretan(.225, .775, 26).flatMap(u => [[-8.1, K.y(u), z + 1.3], [8.1, K.y(u), z + 1.3]]), putih); K.blok('atap_jalan', .21, .79, 17, .18, { z: z + 2.62, bulat: [4.6, 4.6] }); z = z2; z2 = K.blok('geladak3', .25, .7, 10, 2.6, { z, bulat: [3.4, 3], tingkap: [[1.5, 18]], pintu: 3, pagar: true });
  z2 = K.blok('anjungan', .26, .32, 12, 2.6, { z: z2, bulat: [3.4, 1], jend: { z: 1.1, h: .9, sisi: .8, tiang: 1.1 }, pagar: true }); K.blok('sayap_anjungan', .272, .288, 19, .25, { z: z2 - 2.6 }); K.cerobong('cerobong', .47, 13, 2.6, 3.6, { z: z + 2.4, condong: 1.6, topi: 2.2, bahan: gading, pipa: 2 });
  K.tiang('tiang', .13, 26, { z: 13, r: .4, andang: [[17, 5]], bahan: gading }); K.tiang('tiang2', .87, 26, { r: .4, andang: [[17, 5]], bahan: gading }); K.pasang('palka', [[kotak(5, 7, 1, 0, 0, .5, .1), putih], [kotak(4.9, 6.9, .14, 0, 0, 1.06), KANVAS]], [[0, .09], [0, .165], [0, .84], [0, .91]]); K.tali('kawat', [[[0, .01, 17], [0, .13, 38]], [[0, .13, 38], [0, .87, 38.6]], [[0, .87, 38.6], [0, .99, 15]]]);
  K.sekoci(dua(deretan(.34, .68, 6).map(u => [7.3, u, z])), { L: 7.6, B: 2.4 }); K.pasang('corong', [[`${pipa([[0, 0, 0], [0, 0, 1.6], [0, -.4, 2]], .42)} | add(${bubutY([[0, 0], [.42, 0], [.75, .5], [0, .5]], 0, -.3, 1.95, 14)})`, gading], ['cyl(.62,.05,segs=14,axis=y) | move(0,-.8,1.95)', CAT('#b2402f')]], dua([[3.6, .4, z2 - 2.6], [3.6, .56, z2 - 2.6], [3, .1]])); K.bulwark(0, .135, 1.1); K.pagarTepi(.15, .985, { jarak: 3 }); K.tingkap(.1, .95, 44, 2.6, .22); K.tingkap(.12, .93, 40, 5.4, .22); K.jangkar(.05, 3.4, 1.2, {}); K.perlengkapan({ kapstan: .05 }); K.lampuJalan(.27, 6, 24); K.pasang('sorot', A.sorot(.6, putih), dua([[4, .3, z2]])); dorongan(K, { R: 2.2, u: .93, x: [3.4], z: 2.4, kemudi: [0], c: 3.6, tinggi: 5.4, uk: .965 });
});

/* ---------- KAPAL TUNDA PELABUHAN 1943 ---------- P 26 × L 7,3. Ciri: pendek gemuk, haluan berbantal tali, rumah kemudi bundar tinggi, cerobong besar, kait tarik di tengah, ban di sepanjang lambung. */
kapal('kapal-tunda-43', { nama: 'Kapal tunda pelabuhan 1943', kelompok: 'Kapal pendarat dan pembantu', acuan: 'ST/YTB harbor tug', tahun: 1943, ukuran: [7.6, 26, 15], draf: 2.7 }, K => {
  const hitam = CAT('#3a4247', .6), krem = CAT('#b9aa86', .62), merah = CAT('#8c4233', .65);
  K.warna = { lam: hitam, atas: krem, dek: CAT('#6b4a3c', .85), bawah: MERAH_LUNAS, garis: CAT('#c9c6b8') };
  K.lambung({ L: 26, B: 7.2, D: 3.7, T: 2.7, dek: [[0, 5.4], [.15, 4.7], [.4, 3.9], [.7, 3.6], [1, 4.1]], haluan: [[0, 2.4], [1.4, 1.2], [2.7, .7], [5.4, 0]], buritan: [[0, 4.4], [1.4, 2.4], [2.7, 1], [4.1, 0]], masuk: .42, keluar: .42, tajam: [1.7, 2.6], tr: [[0, .1], [2, .24], [2.7, .5], [4.1, .7]], bundar: .16, bilga: 1.6, datar: .4, garis: .16, tepiDek: .1 });
  K.bulwark(0, .995, .75, { t: .09, n: 22, tutup: true }); K.strip('rel', .01, .99, u => K.dz(u) - .1, .14, M('rubber', hex('#2b2b2c'), .9), 26); K.tempel('ban', 'torus(.36,.14,segs=14,rings=8) | rot(0,90,0)', deretan(.16, .92, 8).map(u => [u, K.dz(u) - .55]), M('rubber', hex('#2b2b2c'), .9), { keluar: .16 }); K.add('bantal_haluan', `${bola(1.1, .4, .6, 0, -12.75, 5.3, 16)}`, TALI);
  let z = K.blok('rumah', .24, .68, 4, 2.3, { bulat: [1.8, .8], tingkap: [[1.4, 5]], pintu: 2, pagar: true, bahan: krem }); let z2 = K.blok('anjungan', .27, .4, 3.4, 2.5, { z, bulat: [1.6, .5], jend: { z: 1.1, h: .9, sisi: 1, tiang: .8 }, bahanAtap: merah, atap: .25, tempelan: false }); K.add('garis_kayu', kotak(3.46, 1.2, .1, 0, K.y(.37), z + .9), KAYU); K.pasang('sorot', A.sorot(.3, krem), [[0, .3, z2]]); K.cerobong('cerobong', .5, 4.6, .85, 1.05, { z: z - .1, condong: .4, topi: .9, bahan: merah, pipa: 1 }); K.tiang('tiang', .425, 6.4, { z, r: .09, andang: [[4.6, 1.6]], bahan: krem }); K.lampuJalan(.33, 1.75, z + 1.9);
  K.pasang('kait_tarik', [[`${silinder(.3, 1.1, 0, 0, .55, 'z', 14)} | add(${kotak(1.6, .3, .3, 0, 0, .9, .04)}) | add(${jumlah([-.65, .65].map(x => silinder(.2, 1.2, x, 0, .6, 'z', 12)))})`, BAJA]], [[0, .76], [0, .1]]); K.add('gulungan_tali', `${jumlah([.2, .42, .62].map((q, i) => `torus(${f(.75 - i * .12)},.1,segs=18,rings=8) | move(0,${f(K.y(.88))},${f(K.dz(.88) + .1 + i * .18)})`))}`, TALI); K.pasang('ventil', [[`${pipa([[0, 0, 0], [0, 0, 1], [0, -.25, 1.2]], .2)} | add(${bubutY([[0, 0], [.2, 0], [.36, .28], [0, .28]], 0, -.18, 1.18, 12)})`, krem]], dua([[1.4, .47, z], [1.4, .6, z]])); K.sekoci([[1.35, .62, z]], { L: 3.6, B: 1.4, davit: false }); K.perlengkapan({ bolder: [.12, .86], kapstan: .16, rantai: false, k: .5 }); K.jangkar(.08, .9, .4, {});
  K.propeler('prop1', 0, .925, 1.2, 1.1, 4, { poros: 3, z0: 1.3, naik: 1 }); K.kemudi('kemudi', 0, .97, .2, 2.7, 1.5);
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-laut-3.mjs', ASET);
