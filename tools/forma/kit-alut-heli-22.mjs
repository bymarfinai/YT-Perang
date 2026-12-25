// Kit alutsista: helikopter gelombang 2, buatan Soviet/Rusia. Alat: kit-alut-heli-20-alat.mjs.
import { tulis } from './alat-perang.mjs';
import {
  Lambung, JX, JY, JZ, segi, ukur, gab, isiKabin, landai, gantungan, badan, sirip, sayap, prismaX, kotak, silinder, bubut, bubutY, bubutX, pipa, bola, deret, lengkung, DUA, CAT, M, hex, P,
  ALU, HITAM, KANVAS, KROM, LENSA, KUNING, BESI,
  PERINTIS, ANGKUT, BERAT, LAUT, SERANG, INTAI, buatAset, bundar, berhadapan, tiru, buang, loreng, naikkan, punggung, mesin, stabil, ekor, pernik, tangki, sponson,
  daunTetap,
} from './kit-alut-heli-20-alat.mjs';
import './kit-alut-heli.mjs';
import { pekerjaKeras } from './kit-alut-heli-5.mjs';
import { ukurRotor } from './kit-alut-heli-10.mjs';
const ASET = {}, KINCIR = [[0, 0, 7.95, 3, -75], [0, 0, 7.95, 3, -45]];
export const DATA = {};
const aset = buatAset(ASET, DATA);

/* ---------- Mi-10 ---------- badan 32,86, rotor Ø 35 (5 bilah), tinggi 9,9, jejak roda 6,9. Ciri: heli derek berdiri di atas EMPAT KAKI JANGKUNG; badan tipis lurus setinggi 3,75 m dari tanah supaya muatan sebesar bus bisa masuk di bawah perutnya. */
aset('heli-derek-kaki-jangkung-62', { nama: 'Helikopter derek kaki jangkung 1962', kelompok: BERAT, acuan: 'Mil Mi-10', tahun: 1962, ukuran: ukur({ D: 35, n: 5, a0: -82, badan: [-8.95, 23.9], T: 9.9, c: .06 }) }, { cat: '#7d8671', cat2: '#8fa0a5', garis: '#565f4c', kabin: '#738a8c' }, K => {
  const lam = new Lambung([[-8.75, .5, 4.5, 5.3, 2.1], [-8.2, .94, 4.12, 5.74, 2.2], [-7.3, 1.28, 3.92, 6.12, 2.6], [-6.2, 1.42, 3.85, 6.24, 3], [6.0, 1.42, 3.85, 6.24, 3], [8.2, 1.1, 4.2, 6.18, 2.6], [10.6, .74, 4.66, 6.08, 2.3], [15, .56, 4.9, 6.0, 2.2], [20.6, .4, 5.15, 5.95, 2.1]], { hidung: [.8, 4.9, 2.1], seg: 24 });
  const pt = [[-5.6, 4.08], [-4.7, 4.08], [-4.7, 5.8], [-5.6, 5.8]];
  K.kulitUtama(lam, { t: .05, ruang: [-8.2, 5.2], dasar: 3.98, langit: 6.12, bingkai: .04, loreng: [[K.B, [kotak(9, 60, 2, 0, 5, 3.55)]]],
    kaca: [JY([[.05, 5.0], [.66, 4.98], [.72, 5.56], [.05, 5.72]], [-9.2, -6.9], { dua: true, r: .05 }), JY([[.05, 4.34], [.5, 4.36], [.62, 4.88], [.05, 4.88]], [-9.2, -7.4], { dua: true, r: .06 }), JX(segi(-7.45, 5.0, -6.55, 5.72), [.7, 5], { r: .07 }), ...deret(-3.6, 4.0, 6).map(y => bundar(y, 5.25, .2, .8))], bukaan: [JX(pt, [.8, 5], { sisi: 1 })], garis: { cincin: [-6.0, 5.6, 8.4, 11, 14, 17], pintu: [JX(segi(2.5, 4.2, 3.6, 5.9), [.6, 5], { sisi: -1 })] } });
  K.pintuGeser(pt, .98, { sisi: [1], jendela: [segi(-5.35, 5.0, -4.95, 5.5)] });
  isiKabin(K, { y: [-7.9, 5.15], z: 4.04, langit: 6.12, sekatTengah: [-5.85, 6.12, [.85, 1.85, 4.04]], kok: { x: .56, y: -6.75, z: 4.52, panel: [-7.5, 4.4, 4.86, 1.7], gaya: 'jarum' }, bangku: [...deret(-3.4, 3.6, 7).map(y => [1.05, y, -90]), ...deret(-3.4, 3.6, 7).map(y => [-1.05, y, 90])] });
  punggung(K, [[-4.2, .7, 6.05, 6.7, 2.8], [-3.2, 1.0, 6.05, 7.25, 3], [-.6, 1.05, 6.05, 7.62, 3], [1.6, 1.0, 6.05, 7.5, 3], [4.6, .7, 6.0, 6.95, 2.8], [7.6, .25, 5.9, 6.3, 2.6]], [.5, 6.4]);
  mesin(K, { st: [[-6.0, .4, 6.28, 7.08, 2.1], [-5.2, .52, 6.16, 7.22, 2.2], [-2.4, .55, 6.13, 7.28, 2.3]], xc: .6, isap: .4, bibir: ALU, knal: [.95, -.2, 6.8, .3, .7, 60] });
  // empat kaki jangkung: roda + penopang bersilang
  const kaki = (n, x, y, R, W, xb, yb, zb, y2) => K.roda(n, x, y, R, W, { roda: 2, s: Math.sign(x), batang: [[[Math.sign(x) * xb, yb, zb]], [[Math.sign(x) * xb, y2, zb]]], r: .11, peredam: [[x * .985, y, R * 1.3], [Math.sign(x) * xb, y, 5.4]] });
  DUA.forEach(([s, n]) => {
    kaki(`kakidepan_${n}`, s * 3.0, -5.9, .42, .26, 1.3, -6.6, 4.15, -4.9); kaki(`kakibelakang_${n}`, s * 3.45, 2.3, .63, .36, 1.3, 1.0, 4.15, 3.7);
    K.add(`tangki_${n}`, badan([[-3.6, .2, .2, .2, 0], [-3.1, .5, .5, .5, 0], [.2, .5, .5, .5, 0], [.8, .2, .2, .2, 0]], { seg: 20, n: 2 }) + ` | move${P(s * 1.86, 0, 4.78)}`, K.A); K.add(`tangki_pita_${n}`, gab([-2.4, -.6].flatMap(y => [silinder(.512, .06, s * 1.86, y, 4.78, 'y', 20), kotak(.4, .08, .1, s * 1.46, y, 4.78)])), K.G);
    K.add(`stabil_${n}`, sayap(s, [[.3, 17.2, 1.5, 5.55, .1, 0], [2.6, 17.5, 1.0, 5.55, .1, 0]]), K.A);
  });
  K.add('tangga', gab([...[-.17, .17].map(q => pipa([[1.5, -5.15 + q, 4.05], [2.62, -5.15 + q, .7]], .025)), ...deret(.08, .92, 9).map(u => pipa([[1.5 + 1.12 * u, -5.32, 4.05 - 3.35 * u], [1.5 + 1.12 * u, -4.98, 4.05 - 3.35 * u]], .016))]), ALU);
  K.add('kait_beban', gab([-3.6, -1.2, 1.2, 3.6].map(y => `${kotak(.5, .3, .14, 0, y, 3.84, .03)} | add(${pipa([[0, y, 3.8], [0, y - .1, 3.62], [0, y + .08, 3.56], [0, y + .12, 3.66]], .035)})`)), BESI);
  ekor(K, { S: [[5.2, 16.8, 5.0, 0, .11], [5.7, 17.8, 3.8, 0, .12], [7.4, 19.9, 1.7, 0, .12], [7.55, 20.0, 1.4, 0, .1]], r: [20.6, 6.65, 3.15, 4], s: -1, x: .62, lebar: .48, a0: 0, kr: .28 });
  K.rotor('rotor', [0, 0, 8.55], 17.5, 5, { a0: -82, arah: -1, lebar: 1.0, tiang: 7.5, kulai: .034, rt: .17 });
  pernik(K, lam, { wiper: [-8.0, -7.4, .3], pitot: [.7, -7.6, .5], suar: [6.4, 6.42], nav: [1.42, -1.0, 5.4], antena: [[0, 9.2, 6.1], [0, 11.5, 4.76, -1]], kawat: [[9.5, 5.7], [12.5, 5.7], [15.5, 5.7]] });
});

/* ---------- Mi-14 ---------- badan 18,38, rotor Ø 21,29 (5 bilah), tinggi 6,93. Bagian atas sama dengan Mi-8/17 di stok; ciri: PERUT PERAHU berlunas, dua pelampung besar di belakang, roda kecil di depan + roda ganda di belakang, kubah radar di dagu, ekor berpelampung kecil. */
aset('heli-laut-perut-perahu-75', { nama: 'Helikopter laut perut perahu 1975', kelompok: LAUT, acuan: 'Mil Mi-14PL', tahun: 1975, ukuran: ukur({ D: 21.29, n: 5, a0: -82, badan: [-5.45, 12.93], T: 6.93 }) }, { cat: '#9aa3a2', cat2: '#5f7f8c', garis: '#667171', kabin: '#5d757a' }, K => {
  const { lam } = pekerjaKeras(K); buang(K, /^(tangki_|rak_|roketa_|roketb_|roda_|pemanas|doppler|suar_panas|sorot|bumper|lampu_)/);
  isiKabin(K, { y: [-4.7, 3.38], z: .66, langit: 2.58, sekatTengah: [-3.05, 2.58, [.75, 1.75, .66]], kok: { x: .52, y: -3.75, z: 1.12, panel: [-4.45, 1.04, 1.48, 1.55], gaya: 'jarum' }, bangku: [[.86, -.9, -90], [.86, -.3, -90], [.86, 1.6, -90], [.86, 2.2, -90]] });
  K.add('meja_sonar', gab([kotak(.5, 1.3, .75, -.78, -.6, 1.04, .03), kotak(.2, 1.3, .55, -.92, -.6, 1.68, .03)]), HITAM); K.ulang('meja_sonar_layar', silinder(.12, .02, 0, 0, 0, 'x', 16), [[-.81, -.95, 1.72], [-.81, -.3, 1.72]], M('glass', hex('#4f8f63'), .4));
  const V = d => new Lambung([[-5.0, .3, .56, .9, 3, 1.5], [-4.4, .86, .16, .96, 4, 1.4], [-3.2, 1.3, -.16, .94, 5, 1.3], [2.4, 1.3, -.2, .94, 5, 1.3], [4.6, .96, .3, 1.0, 4, 1.4], [6.4, .4, 1.1, 1.5, 3, 1.6]], { hidung: [.3, .72, 2], seg: 18 }).loft(d);
  K.add('perahu', `${V(0)} | cut(_badanruang) | cut(${kotak(4, .86, 1, 2.4, -2.325, 1.16)})`, K.B); K.add('perahu_garis', gab([-3.4, -1.2, 1.0, 3.2].map(y => `${V(.008)} | intersect(${kotak(6, .02, 4, 0, y, 0)}) | cut(${lam.loft(-.01)})`)), K.G);
  K.add('radom', `${bubut([[0, 0], [.4, .02], [.66, .14], [.72, .36], [.62, .56], [0, .6]], 28)} | move(0,-3.5,-.42)`, K.A);
  DUA.forEach(([s, n]) => {
    K.add(`pelampung_sayap_${n}`, sayap(s, [[1.0, 1.7, 1.9, .95, .2, 0], [1.9, 1.9, 1.7, .86, .2, 0]]), K.B);
    K.tutup(`pelampung_${n}`, new Lambung([[1.0, .16, .5, .95, 2.4], [1.7, .52, .2, 1.18, 2.8], [3.4, .54, .22, 1.18, 2.8], [4.7, .16, .6, 1.0, 2.4]], { xc: s * 2.0, seg: 22 }).loft());
    K.add(`kantong_${n}`, gab([1.9, 2.7, 3.5].map(y => silinder(.09, .05, s * 2.53, y, .72, 'x', 14))), KANVAS);
    K.roda(`roda_${n}`, s * 1.72, 2.6, .38, .2, { s, roda: 2, batang: [[[s * 1.72, 2.6, .5]]], r: .08 });
    K.roda(`rodad_${n}`, s * .75, -2.9, .3, .18, { s, batang: [[[s * .75, -2.7, .2]]], r: .06 });
  });
  buang(K, /^roda/);
  K.add('pelampung_ekor', badan([[10.2, .08, .08, .08, 1.7], [10.6, .24, .24, .24, 1.66], [11.4, .24, .24, .24, 1.7], [11.9, .08, .08, .08, 1.8]], { seg: 18, n: 2 }), K.B); K.add('pelampung_ekor_tiang', pipa([[0, 10.9, 1.8], [0, 10.9, 2.2]], .07), K.B);
  K.add('umpan_magnet', `${badan([[7.0, .06, .06, .06, 0], [7.3, .16, .16, .16, 0], [7.9, .16, .16, .16, 0], [8.5, .05, .05, .05, 0]], { seg: 16, n: 2 })} | add(${silinder(.24, .3, 0, 8.45, 0, 'y', 20)}) | cut(${silinder(.2, .5, 0, 8.45, 0, 'y', 20)}) | add(${kotak(.42, .1, .02, 0, 8.4, 0)}) | move(-.0,0,1.66)`, CAT('#c4552a', .55)); K.add('umpan_tiang', pipa([[0, 7.6, 1.78], [0, 7.6, 2.1]], .05), K.G);
  K.lampuNav(1.3, .5, 1.3); naikkan(K, 1.28);
  DUA.forEach(([s, n]) => { K.roda(`roda_${n}`, s * 1.85, 2.6, .38, .2, { s, roda: 2, batang: [], r: .08 }); K.add(`roda_kaki_${n}`, pipa([[s * 1.85, 2.6, .38], [s * 1.95, 2.6, 1.7]], .08), ALU); K.roda(`rodad_${n}`, s * .75, -2.9, .3, .18, { s, batang: [], r: .06 }); K.add(`rodad_kaki_${n}`, pipa([[s * .75, -2.9, .3], [s * .75, -2.75, 1.55]], .06), ALU); });
});

/* ---------- Mi-38 ---------- badan 19,95, rotor Ø 21,1 (6 bilah), tinggi 6,98. Ciri: badan licin berhidung bulat berkaca besar, ENAM bilah lancip, rotor ekor X (dua pasang bilah menyilang), mesin di BELAKANG poros rotor, sirip tegak tinggi. */
aset('heli-angkut-enam-bilah-03', { nama: 'Helikopter angkut enam bilah 2003', kelompok: BERAT, acuan: 'Mil Mi-38T (tinggi sampai ujung rotor ekor)', tahun: 2003, ukuran: ukur({ D: 21.1, n: 6, a0: 10, badan: [-6.2, 13.75], T: 6.98 }) }, { cat: '#5b6a55', cat2: '#7f949b', garis: '#3f4a3a', kabin: '#5d6f70' }, K => {
  const lam = new Lambung([[-6.0, .44, .86, 1.5, 2.1], [-5.5, .82, .66, 1.96, 2.2], [-4.7, 1.12, .54, 2.5, 2.4], [-3.8, 1.27, .48, 2.8, 2.8], [3.4, 1.27, .48, 2.8, 3], [4.8, 1.14, .82, 2.8, 2.7], [6.2, .72, 1.5, 2.74, 2.4], [7.2, .46, 1.84, 2.68, 2.2], [12.2, .26, 2.12, 2.64, 2.1]], { hidung: [.9, 1.16, 2.1], seg: 26 });
  const L = landai({ y0: 3.7, z0: .66, y1: 5.4, z1: 1.32, zA: 2.4, w: .92, yb: 6.6 }), pt = [[-3.3, .66], [-2.2, .66], [-2.2, 2.4], [-3.3, 2.4]];
  K.kulitUtama(lam, { ruang: [-5.4, 6.0], dasar: .6, langit: 2.7, kurang: L.lubang, loreng: [[K.B, [kotak(9, 40, 1.4, 0, 2.9, .271, 0, [2.6, 0, 0])]]],
    kaca: [JY([[.05, 1.36], [.9, 1.3], [.96, 2.1], [.7, 2.36], [.05, 2.42]], [-5.8, -3.8], { dua: true, r: .06 }), JY([[.12, .78], [.6, .84], [.64, 1.16], [.12, 1.16]], [-6.0, -4.9], { dua: true, r: .07 }), JX([[-4.8, 1.26], [-3.7, 1.2], [-3.7, 2.3], [-4.4, 2.24]], [.7, 5], { r: .08 }), ...[-1.4, -.5, .4, 1.3, 2.2, 3.1].map(y => JX(segi(y, 1.5, y + .5, 2.06), [.7, 5], { r: .16 }))], bukaan: [JX(pt, [.6, 5], { sisi: 1 })], garis: { cincin: [-3.5, 7.4, 9, 10.6] } });
  L.pasang(K); daunTetap(K); K.pintuGeser(pt, 1.16, { sisi: [1], jendela: [segi(-3.0, 1.5, -2.5, 2.06)] });
  isiKabin(K, { y: [-5.2, 3.7], z: .72, langit: 2.7, sekat: false, sekatTengah: [-3.45, 2.7, [.85, 1.8, .72]], kok: { x: .56, y: -4.2, z: 1.16, panel: [-4.95, 1.08, 1.5, 1.6], atas: [-4.1, 2.58] }, bangku: [...deret(-1.6, 3.0, 6).map(y => [.96, y, -90]), ...deret(-2.6, 3.0, 7).map(y => [-.96, y, 90])] });
  punggung(K, [[-2.8, .5, 2.68, 3.06, 2.6], [-1.8, .86, 2.68, 3.56, 2.8], [.2, .98, 2.68, 3.86, 3], [2.8, .96, 2.66, 3.7, 3], [4.4, .66, 2.6, 3.3, 2.7], [6.4, .22, 2.5, 2.86, 2.4]], [.7, 2.86]);
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.06, .8, .4, s * .95, .1, 3.32, .1), HITAM); K.knalpot(`knalpot_${n}`, s * .78, 3.4, 3.2, .24, .6, { yaw: 42 }); K.kisi(`kisi_${n}`, [[s * .955, 1.9, 3.2]], .02, .3, { n: 7 }); });
  sponson(K, { x: 1.5, st: [[-.6, .12, .66, 1.1, 2.4], [.1, .4, .46, 1.3, 2.8], [2.8, .42, .46, 1.3, 2.8], [3.8, .12, .74, 1.12, 2.4]], roda: [1.9, 1.7, .42, .26] });
  K.rodaTegak('roda_hidung', 0, -4.3, .66, .3, .17, { roda: 2, r: .06 });
  stabil(K, [[.2, 10.6, .9, 2.4, .1, 0], [1.9, 10.75, .7, 2.4, .1, 0]]);
  ekor(K, { S: [[2.14, 11.0, 2.2, 0, .12], [2.9, 11.6, 1.75, 0, .13], [5.2, 12.8, .95, 0, .13], [5.36, 12.9, .72, 0, .1]] , r: [13.0, 5.2, 1.92, 2], s: 1, x: .4, lebar: .28, a0: 28, kr: .18, bumper: [[0, 11.2, 2.1], [0, 12.0, 1.5], [0, 12.6, 1.45]] });
  K.rotorEkor([.52, 13.0, 5.2], 1.92, 2, { id: 'ekorb', s: 1, lebar: .28, a0: -28 });
  K.rotor('rotor', [0, 0, 4.55], 10.55, 6, { a0: 10, arah: -1, lebar: .52, ujung: 'lancip', tiang: 3.7, hub: 'karet', kulai: .034 });
  pernik(K, lam, { wiper: [-5.3, -4.7, .32], pitot: [.6, -5.0, .45], suar: [5.0, 3.12], nav: [1.92, 1.0, 1.0], antena: [[0, 8.2, 2.7], [0, 8.6, 1.92, -1]], sorot: [.35, -5.0, .66] });
});

/* ---------- keluarga kincir bertumpuk: ekor, mesin, dan rotor ditiru dari Ka-27 di stok ---------- */
function bertumpuk(K, st, hidung, kaca, tambah = {}) {
  tiru(K, 'heli-laut-kincir-tumpuk-82', { buang: /^(badan|radom|meja|k_|wiper|pitot|derek|r_pintur|rel_pintu)/ }); K.titik.duduk = [];
  const lam = new Lambung([...st, [2.2, 1.34, .7, 2.84, 3.6], [3.2, 1.05, .98, 2.8, 3], [4.3, .6, 1.42, 2.6, 2.6], [6.3, .3, 1.72, 2.36, 2.4], [6.8, .2, 1.84, 2.28, 2.3]], { hidung, n: 4, seg: 28 });
  K.kulitUtama(lam, { nama: 'kulit', ruang: [-3.6, 2.1], dasar: .78, langit: 2.74, kaca, garis: { cincin: [-1.85, 2.45, 3.6, 5], pintu: [JX(segi(2.7, 1.3, 3.4, 2.3), [.3, 5], { r: .05 })] }, ...tambah });
  buang(K, /^(lantai|sekat|bangku)/);
  return lam;
}
/* ---------- Ka-29 ---------- badan 11,3, dua rotor Ø 15,9, tinggi 5,4. Ciri: hidung LEBAR berkaca depan tiga bidang datar berlapis baja, tanpa kubah radar, dua cantelan panjang penuh tabung roket, pintu belah dua, loreng hijau: heli serbu marinir. */
aset('heli-serbu-kincir-tumpuk-85', { nama: 'Helikopter serbu kincir bertumpuk 1985', kelompok: LAUT, acuan: 'Kamov Ka-29TB', tahun: 1985, ukuran: ukurRotor(KINCIR, [-4.5, 7.0], 5.4) }, { cat: '#6e7a66', cat2: '#515c49', garis: '#3d4638', kabin: '#5d757a' }, K => {
  const pt = [[-.75, .84], [.75, .84], [.75, 2.4], [-.75, 2.4]];
  const lam = bertumpuk(K, [[-4.4, 1.0, .96, 1.62, 3.6], [-4.1, 1.2, .8, 1.86, 3.8], [-3.5, 1.32, .72, 2.4, 3.8], [-2.9, 1.34, .7, 2.78, 3.8]], [.25, 1.3, 3, .2],
    [JY([[-.4, 1.68], [.4, 1.68], [.38, 2.46], [-.38, 2.46]], [-4.6, -2.95], { r: .04 }), JY([[.5, 1.68], [1.1, 1.66], [1.04, 2.36], [.48, 2.46]], [-4.6, -2.95], { dua: true, r: .04 }), JX([[-3.45, 1.56], [-2.35, 1.5], [-2.35, 2.4], [-3.0, 2.4]], [.6, 5], { r: .06 }), bundar(1.45, 1.9, .24)], { bukaan: [JX(pt, [.6, 5], { sisi: 1 })], loreng: [[CAT('#8c8a63', .65), K.gumpal(6, [-4, 6], [.8, 2.8], 5, .85)]] });
  isiKabin(K, { y: [-3.45, 2.08], z: .82, langit: 2.74, sekatTengah: [-1.85, 2.74, [.75, 1.7, .82]], kok: { x: .56, y: -2.5, z: 1.22, panel: [-3.2, 1.12, 1.56, 1.8], gaya: 'jarum' }, bangku: [[-.95, -1.1, 90], [-.95, -.5, 90], [-.95, .1, 90], [-.95, .7, 90], [-.95, 1.3, 90], [.95, 1.3, -90]] });
  const xb = lam.x(0, .84), T1 = b => `${b} | move(${-xb},0,-.84) | rot(0,105,0) | move(${xb + .03},0,.82)`; K.add('pintu_bawah', T1(`_kulitk | intersect(${JX([[-.73, .86], [.73, .86], [.73, 1.6], [-.73, 1.6]], [.3, 5], { sisi: 1, r: .05 })(0)}) | cut(${lam.loft(-.045, -1.2, 1.2)})`), K.A);
  K.add('pelat_baja', gab(DUA.map(([s]) => prismaX([[-3.7, .95], [-2.2, .9], [-2.2, 1.44], [-3.55, 1.5]], s * 1.325 - .03, s * 1.325 + .03))), K.G);
  DUA.forEach(([s, n]) => { K.add(`cantelan_${n}`, gab([...[-.45, .1].map(y => pipa([[s * 1.26, y, 1.72], [s * 2.75, y, 1.72]], .05)), pipa([[s * 1.3, -.17, 1.05], [s * 2.3, -.17, 1.68]], .04), kotak(.1, .8, .1, s * 2.72, -.17, 1.72, .02)]), K.G); K.muat(`dalam_${n}`, s * 1.85, -.17, 1.7, 'roket20', { h: .16 }); K.muat(`luar_${n}`, s * 2.5, -.17, 1.7, 'roket20', { h: .16 }); });
  K.add('laras_hidung', gab([silinder(.05, .5, -.75, -4.35, 1.12, 'y', 14), silinder(.024, .5, -.75, -4.7, 1.12, 'y', 10), bola(.13, .13, .13, -.75, -4.2, 1.12, 14)]), HITAM); K.mata('mata', .55, -4.15, .72, .17, { gantung: 1 });
  K.pitot(.95, -3.8, .4, { atas: false }); K.suarPanas('suar_panas', [[1.34, 1.9, 2.4], [-1.34, 1.9, 2.4]]);
});
/* ---------- Ka-31 ---------- badan 11,25, dua rotor Ø 15,9, tinggi 5,6. Ciri: ANTENA RADAR DATAR 5,75 m terlipat di bawah perut (bisa dibuka tegak dan berputar), tonjolan alat di hidung dan sisi, tanpa pintu senjata: mata udara armada. Dipakai India dan Rusia. */
aset('heli-radar-perut-95', { nama: 'Helikopter radar perut 1995', kelompok: LAUT, acuan: 'Kamov Ka-31', tahun: 1995, ukuran: ukurRotor(KINCIR, [-4.4, 7.0], 5.5) }, { cat: '#a3aaab', cat2: '#8a9293', garis: '#6b7374', kabin: '#5d757a' }, K => {
  const lam = bertumpuk(K, [[-4.2, .7, 1.12, 1.85, 2.6], [-3.7, 1.0, .86, 2.18, 2.8], [-3.0, 1.26, .74, 2.66, 3.2], [-2.3, 1.34, .7, 2.84, 3.6]], [.4, 1.45, 2.4, .3],
    [JY([[.05, 1.66], [.9, 1.6], [.95, 2.36], [.8, 2.56], [.05, 2.6]], [-4.2, -2.55], { dua: true, r: .05 }), JX([[-3.3, 1.5], [-2.05, 1.46], [-2.05, 2.5], [-2.85, 2.5]], [.6, 5], { r: .06 })], {});
  isiKabin(K, { y: [-3.45, 2.08], z: .82, langit: 2.74, sekatTengah: [-1.72, 2.74, [.75, 1.7, .82]], kok: { x: .56, y: -2.3, z: 1.22, panel: [-3.05, 1.12, 1.6, 1.7], gaya: 'layar' } });
  K.add('hidung_alat', new Lambung([[-4.5, .34, 1.0, 1.36, 2.4], [-4.25, .56, .86, 1.5, 2.6], [-3.6, .62, .78, 1.5, 2.6]], { hidung: [.2, 1.18, 2, .4], seg: 20 }).loft() + ` | cut(${lam.loft(-.01)})`, K.B);
  DUA.forEach(([s, n]) => K.tutup(`kotak_alat_${n}`, new Lambung([[-1.6, .1, 1.3, 1.7, 2.6], [-1.2, .26, 1.1, 2.1, 3], [1.4, .26, 1.1, 2.1, 3], [2.0, .1, 1.3, 1.8, 2.6]], { xc: s * 1.34, seg: 18 }).loft(), K.B));
  const y0 = -1.0, z0 = .5; K.porosnya('antena', [0, y0 - .5, z0 + .06], ['x', 0, Math.PI / 2]);
  K.add('r_antena_bingkai', gab([kotak(5.75, 1.0, .09, 0, y0, z0, .03), kotak(.5, .3, .1, 0, y0 - .32, z0 + .06, .02)]), K.A); K.add('r_antena_muka', gab(deret(-2.4, 2.4, 6).map(x => kotak(.86, .86, .03, x, y0, z0 - .05, .02))), K.G);
  K.add('antena_tiang', gab([silinder(.16, .26, 0, y0 - .32, .7, 'z', 18), kotak(.9, .5, .12, 0, y0 - .32, .74, .03)]), K.B);
  K.pitot(.6, -3.2, .4); K.wiper(lam, -3.55, -3.05, .3);
});

/* ---------- Ka-62 ---------- badan 13,47, rotor Ø 13,5 (5 bilah), tinggi 4,5. Ciri: badan ramping mulus seperti ikan, rotor ekor KIPAS di dalam sirip besar, roda utama di depan dan roda ekor di belakang, jendela kabin besar menyambung. */
aset('heli-ikan-kipas-ekor-16', { nama: 'Helikopter badan ikan kipas ekor 2016', kelompok: ANGKUT, acuan: 'Kamov Ka-60 / Ka-62', tahun: 2016, ukuran: ukur({ D: 13.5, n: 5, a0: -82, badan: [-4.55, 8.92], T: 4.5 }) }, { cat: '#3f566b', cat2: '#c9cdca', garis: '#2c3d4d', kabin: '#4a5458' }, K => {
  const lam = new Lambung([[-4.4, .36, .92, 1.36, 2.1], [-3.8, .7, .72, 1.76, 2.2], [-3.0, .92, .58, 2.18, 2.4], [-2.2, 1.0, .5, 2.42, 2.7], [1.4, 1.0, .5, 2.44, 2.8], [2.6, .84, .74, 2.4, 2.6], [4.0, .5, 1.1, 2.24, 2.3], [5.6, .3, 1.34, 2.06, 2.2], [7.4, .2, 1.5, 2.0, 2.1]], { hidung: [.9, 1.1, 2.1], seg: 28 });
  const pt = [[-1.45, .64], [-.1, .64], [-.1, 2.12], [-1.45, 2.12]];
  K.kulitUtama(lam, { ruang: [-3.9, 2.0], dasar: .56, langit: 2.34, loreng: [[K.B, [kotak(9, 30, 1.1, 0, 2, .42, 0, [3, 0, 0])]]], kaca: [JY([[.04, 1.2], [.72, 1.16], [.8, 1.86], [.58, 2.1], [.04, 2.16]], [-4.3, -2.25], { dua: true, r: .07 }), JX([[-2.95, 1.1], [-1.65, 1.06], [-1.65, 2.08], [-2.3, 2.08]], [.5, 5], { r: .08 }), JX(segi(.12, 1.16, .9, 2.0), [.5, 5], { r: .12 }), JX([[1.05, 1.16], [1.7, 1.24], [1.6, 1.94], [1.05, 2.0]], [.4, 5], { r: .12 })], bukaan: [JX(pt, [.5, 5])], garis: { cincin: [2.3, 3.6, 5.0, 6.4], pintu: [JX([[-3.1, .76], [-1.55, .64], [-1.55, 2.18], [-2.38, 2.18]], [.4, 5])] } });
  K.pintuGeser(pt, 1.5, { jendela: [segi(-1.3, 1.14, -.25, 2.0)] });
  isiKabin(K, { y: [-3.7, 1.98], z: .6, langit: 2.34, kok: { x: .45, y: -2.05, z: .98, panel: [-2.85, .9, 1.32, 1.2] }, bangku: [[-.66, 1.5, 0], [-.22, 1.5, 0], [.22, 1.5, 0], [.66, 1.5, 0], [-.66, .3, 0], [-.22, .3, 0], [.22, .3, 0], [.66, .3, 0]] });
  punggung(K, [[-1.7, .4, 2.3, 2.56, 2.6], [-.8, .64, 2.3, 2.96, 2.8], [1.4, .66, 2.3, 3.0, 2.8], [2.8, .44, 2.2, 2.72, 2.5], [4.2, .18, 2.05, 2.34, 2.3]], [.6, 2.46]);
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.05, .46, .24, s * .63, -.2, 2.66, .06), HITAM); K.knalpot(`knalpot_${n}`, s * .42, 2.3, 2.66, .15, .5, { yaw: 24, naik: 8 }); K.kisi(`kisi_${n}`, [[s * .655, 1.0, 2.66]], .012, .24, { n: 6 }); K.roda(`roda_${n}`, s * 1.28, -1.1, .29, .18, { s, batang: [[[s * .85, -1.7, .75]], [[s * .85, -.7, .75]]], r: .05, peredam: [[s * 1.24, -1.1, .38], [s * .97, -1.1, 1.3]] }); });
  K.roda('roda_ekor', 0, 6.0, .2, .13, { batang: [[[0, 5.4, 1.36]]], r: .042, peredam: [[0, 6.0, .26], [0, 6.2, 1.4]] });
  stabil(K, [[.14, 6.1, .7, 1.72, .1, 0], [1.5, 6.25, .52, 1.72, .1, 0]]); DUA.forEach(([s, n]) => K.add(`sirip_ujung_${n}`, sirip([[1.5, 6.4, .4, s * 1.5, .07], [2.1, 6.45, .36, s * 1.5, .07]]), K.B));
  K.kipasEkor([0, 7.95, 2.05], .6, { tebal: .38, n: 11, bibir: .2, bahan: K.A, sirip: [sirip([[2.1, 7.0, 1.6, 0, .2], [2.8, 7.6, 1.1, 0, .18], [4.36, 8.38, .55, 0, .14], [4.48, 8.45, .42, 0, .1]]), sirip([[1.2, 7.7, .5, 0, .18], [1.8, 7.0, 1.3, 0, .24]])] });
  K.rotor('rotor', [0, 0, 3.6], 6.75, 5, { a0: -82, arah: -1, lebar: .42, ujung: 'sapu', tiang: 2.9, hub: 'karet', kulai: .034, ujungBahan: null, strip: .95 });
  pernik(K, lam, { pitot: [.4, -3.4, .4], suar: [3.0, 2.68], nav: [1.02, 1.7, 1.0], antena: [[0, 5.0, 2.1], [0, 4.4, 1.18, -1]], wiper: [-3.7, -3.2, .25], sorot: [.3, -3.1, .56] });
});

/* ---------- Mi-24A ---------- badan 17,5, rotor Ø 17,3 (5 bilah), tinggi 6,4. Ekor, sayap, mesin, dan kabin pasukan sama dengan Mi-24D di stok; ciri: kokpit RUMAH KACA bersudut banyak panel (bukan dua gelembung bertingkat), pilot berdampingan, satu senapan mesin di ujung hidung, rotor ekor masih di sisi KANAN. */
aset('heli-serang-rumah-kaca-70', { nama: 'Helikopter serang rumah kaca 1970', kelompok: SERANG, acuan: 'Mil Mi-24A', tahun: 1970, ukuran: ukur({ D: 17.3, n: 5, a0: -82, badan: [-4.95, 12.85], T: 6.4 }), buka: ['bukaa'] }, { cat: '#70774f', cat2: '#5d6a48', garis: '#474d33', kabin: '#5a726f' }, K => {
  tiru(K, 'heli-serang-angkut-76', { buang: /^((r_bukaa_)?(badan|kubahb?|pitot)|a_|b_|r_menara|r_laras|bidik|r_ekor_|ekor_kotak|sekat_depan)/ });
  const duduk = K.titik.duduk.slice(2); K.titik.duduk = [];
  const lam = new Lambung([[-4.8, .4, .92, 1.42, 2.6], [-4.3, .62, .68, 1.8, 3], [-3.6, .78, .54, 2.3, 3.4], [-2.9, .87, .48, 2.66, 3.6], [-1.6, .88, .45, 2.66, 3.6], [-.6, .87, .45, 2.52, 3.4], [1.6, .84, .48, 2.48, 3.2], [3.0, .66, .72, 2.36, 2.8], [4.6, .44, 1.12, 2.22, 2.5], [9.4, .22, 1.72, 2.16, 2.2], [10.4, .14, 1.85, 2.16, 2.2]], { hidung: [.3, 1.15, 2.4, .2] });
  const pintu = [[-.98, .72], [.18, .72], [.18, 2.2], [-.98, 2.2]], jd = (y0, y1, z0, a0, a1) => JX([[y0, z0], [y1, z0], [y1, a1], [y0, a0]], [.3, 5], { r: .035 });
  K.kulitUtama(lam, { nama: 'kulit', ruang: [-4.45, 1.95], dasar: .6, langit: 2.6, bingkai: .034, bingkaiBahan: K.A,
    kaca: [JX(segi(.36, 1.45, .72, 1.95), [.3, 5], { r: .08 }), JX(segi(.92, 1.45, 1.28, 1.95), [.3, 5], { r: .08 }), JX(segi(1.42, 1.45, 1.74, 1.95), [.3, 5], { r: .08 }), jd(-4.25, -3.6, 1.2, 1.62, 2.04), jd(-3.5, -2.82, 1.3, 2.1, 2.42), jd(-2.72, -2.05, 1.5, 2.42, 2.44), jd(-1.95, -1.4, 1.5, 2.44, 2.42), JY([[.04, 1.94], [.42, 1.94], [.4, 2.52], [.04, 2.54]], [-4.4, -2.9], { dua: true, r: .03 }), JY([[.04, 1.3], [.36, 1.3], [.42, 1.84], [.04, 1.86]], [-5.0, -3.5], { dua: true, r: .03 }), JZ(segi(.05, -2.7, .55, -1.5), [2.4, 4], { dua: true })],
    bukaan: [JX(pintu, [.4, 5])], loreng: [[CAT('#8fa3a8', .62), [kotak(9, 30, 1.6, 0, 3.3, -.237)]]], garis: { cincin: [3.05, 4.7, 6.4, 8.1, 9.6], pintu: [JX(segi(3.4, 1.3, 4.3, 1.9), [.2, 3], { r: .05 })] } });
  K.sekat('sekat_depan', -1.22, { zBawah: .6, zAtas: 2.6 }); K.lantai(.62, [-4.3, -1.25], { nama: 'lantai_kokpit' });
  K.kokpit({ satu: true, y: -3.35, z: .94, lantai: .66, panel: [-3.95, 1.05, 1.38, .7], nama: 'a', gaya: 'jarum' }); K.kokpit({ x: .38, y: -1.75, z: 1.34, lantai: .95, panel: [-2.4, 1.4, 1.78, 1.3], nama: 'b', gaya: 'jarum', kursi: 'polos', konsol: false }); K.add('panggung_pilot', kotak(1.36, .95, .3, 0, -1.76, .79, .02), K.D);
  K.titik.duduk[0][4] = 'penembak'; K.titik.duduk[1][4] = 'pilot'; K.titik.duduk[2][4] = 'pilot 2'; K.titik.duduk.push(...duduk);
  K.add('laras_hidung', gab([bola(.14, .14, .14, 0, -4.82, 1.02, 16), silinder(.045, .4, 0, -5.02, 1.02, 'y', 12), silinder(.024, .55, 0, -5.4, 1.02, 'y', 10), silinder(.036, .1, 0, -5.68, 1.02, 'y', 10)]), HITAM);
  ekor(K, { r: [11.2, 4.45, 1.95, 3], s: -1, x: .4, lebar: .27, a0: 90, kr: .17 }); K.pitot(.5, -3.5, .5, { atas: false });
  K.belahSisi({ x: -.2, y: [-4.21, 1.89], z: [.632, 2.313], belah: /^kulit(?!_loreng)/ });
});
/* ---------- Mi-35P / Mi-24P ---------- badan 17,5, rotor Ø 17,3, tinggi 6,4. Badan sama dengan Mi-24D di stok; ciri: MERIAM GANDA 30 mm panjang menempel tetap di sisi KANAN hidung, tanpa menara dagu, penyembur asap buang di mesin, loreng hijau–cokelat. Dipakai TNI AD. */
aset('heli-serang-meriam-ganda-81', { nama: 'Helikopter serang meriam ganda 1981', kelompok: SERANG, acuan: 'Mil Mi-24P / Mi-35P (TNI AD)', tahun: 1981, ukuran: ukur({ D: 17.3, n: 5, a0: -82, badan: [-5.25, 12.85], T: 6.4 }), buka: ['bukaa'] }, { cat: '#566043', cat2: '#5d6a48', garis: '#363d29', kabin: '#5a726f' }, K => {
  tiru(K, 'heli-serang-angkut-76', { buang: /^(r_menara|r_laras|knalpot_)/ }); loreng(K, CAT('#6b5a3e', .65), gab(K.gumpal(15, [-4.6, 9.5], [.9, 2.5], 6, .95)));
  K.add('meriam_kotak', `${new Lambung([[-4.55, .1, .92, 1.3, 2.6], [-4.1, .17, .84, 1.4, 3], [-1.7, .18, .82, 1.42, 3], [-1.05, .06, .98, 1.3, 2.6]], { xc: -.74, seg: 18 }).loft()} | cut(_badanruang)`, K.B);
  K.add('meriam_laras', gab([1.03, 1.19].flatMap(z => [silinder(.045, 1.7, -.76, -5.2, z, 'y', 14), silinder(.065, .16, -.76, -6.02, z, 'y', 14), silinder(.06, .1, -.76, -4.7, z, 'y', 14)]).concat(kotak(.12, .08, .3, -.76, -5.45, 1.11, .02))), HITAM);
  DUA.forEach(([s, n]) => { K.add(`peredam_panas_${n}`, `${new Lambung([[.9, .2, 2.4, 2.96, 2.6], [1.3, .34, 2.2, 3.1, 2.8], [2.4, .34, 2.2, 3.06, 2.8], [2.9, .22, 2.3, 2.9, 2.6]], { xc: s * .86, seg: 20 }).loft()}`, K.B); K.add(`peredam_lubang_${n}`, kotak(.05, .8, .36, s * 1.185, 1.85, 2.66, .06), HITAM); });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-22.mjs', ASET);
