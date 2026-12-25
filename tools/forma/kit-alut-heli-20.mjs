// Kit alutsista: helikopter gelombang 2, Amerika bagian 1. Alat: kit-alut-heli-20-alat.mjs.
import { tulis } from './alat-perang.mjs';
import {
  Lambung, JX, JY, JZ, segi, ukur, gab, isiKabin, landai, gantungan, duaKokpit, badan, sirip, sayap, prismaX, kotak, silinder, bubut, bubutY, pipa, bola, deret, lengkung, DUA, CAT, P,
  ALU, HITAM, KANVAS, BESI, KROM, KUNING, LENSA,
  PERINTIS, ANGKUT, BERAT, LAUT, SERANG, INTAI, buatAset, bundar, berhadapan, tiru, buang, punggung, mesin, stabil, ekor, pernik, pipaIsi, tangki, sponson, loreng,
  daunTetap,
} from './kit-alut-heli-20-alat.mjs';
import './kit-alut-heli-11.mjs';
/** profil putar yang ditulis dengan −y = depan, dibalik untuk bubutY (di sana + = depan) */
const maju = p => p.map(([r, y]) => [r, -y]).reverse();
const ASET = {};
export const DATA = {};
const aset = buatAset(ASET, DATA);

/* ---------- R-6A ---------- badan 10,34, rotor Ø 11,58 (3 bilah), tinggi 3,53. Ciri: badan logam mulus bentuk TETES AIR, hidung gelembung kaca penuh, batang ekor lurus lancip, rotor ekor telanjang di ujung, empat roda kecil. */
aset('heli-latih-tetes-44', { nama: 'Helikopter ringan badan tetes 1944', kelompok: PERINTIS, acuan: 'Sikorsky R-6A Hoverfly II', tahun: 1944, ukuran: ukur({ D: 11.58, n: 3, a0: -75, badan: [-2.3, 8.04], T: 3.53 }) }, { cat: '#a9aca4', cat2: '#8d9189', garis: '#6f736c', kabin: '#5f6455' }, K => {
  const lam = new Lambung([[-2.25, .34, .92, 1.5, 2.1], [-1.85, .6, .7, 1.86, 2.1], [-1.2, .76, .54, 2.14, 2.1], [-.3, .8, .48, 2.24, 2.2], [.7, .74, .5, 2.18, 2.2], [1.7, .54, .72, 1.98, 2.1], [3.0, .3, 1.06, 1.76, 2], [5.2, .17, 1.32, 1.66, 2], [7.4, .1, 1.5, 1.7, 2]], { hidung: [.6, 1.18, 2.1], seg: 28 });
  K.kulitUtama(lam, { t: .03, ruang: [-2.1, .3], dasar: .6, langit: 2.16, bingkai: .032, bingkaiBahan: K.A, kaca: [JY([[.02, .72], [.46, .78], [.62, 1.3], [.5, 1.78], [.02, 1.96]], [-3, -1.42], { dua: true, r: .1 }), JX([[-1.36, .86], [-.5, .84], [-.5, 1.96], [-1.36, 1.86]], [.35, 5], { r: .1 }), JZ(segi(.04, -1.3, .42, -.55), [1.75, 4], { dua: true })], garis: { cincin: [.45, 1.7, 3.0, 4.6], pintu: [JX(segi(-.42, .7, .28, 1.96), [.3, 5], { r: .08 }), JX(segi(.6, .9, 1.4, 1.6), [.3, 5])] } });
  isiKabin(K, { y: [-1.95, .28], z: .66, langit: 2.16, t: .03, kok: { x: .33, y: -.78, z: .92, panel: [-1.55, .84, 1.16, .6], gaya: 'jarum', kursi: 'polos', konsol: false } });
  punggung(K, [[-.5, .16, 2.08, 2.26, 2.4], [0, .28, 2.08, 2.5, 2.4], [.7, .26, 2.02, 2.42, 2.4], [1.5, .1, 1.88, 2.1, 2.2]], [.25, 2.2]);
  K.kisi('kisi', DUA.map(([s]) => [s * .705, 1.0, 1.5]), .02, .4, { n: 6 }); K.knalpot('knalpot', .5, 1.55, .92, .07, .35, { yaw: 50 });
  DUA.forEach(([s, n]) => K.roda(`roda_${n}`, s * 1.25, .55, .28, .15, { s, batang: [[[s * .6, .2, .75]], [[s * .6, 1.0, .85]]], r: .035, peredam: [[s * 1.2, .55, .34], [s * .7, .55, 1.4]] }));
  K.rodaTegak('roda_hidung', 0, -1.7, .82, .18, .1, { roda: 1, s: 0, r: .032 }); K.roda('roda_ekor', 0, 4.6, .13, .09, { batang: [[[0, 4.1, 1.28]]], r: .026, peredam: [[0, 4.6, .16], [0, 4.7, 1.3]] });
  ekor(K, { S: [[1.66, 7.2, .5, 0, .1], [2.02, 7.45, .28, 0, .1]], r: [7.55, 1.62, 1.14, 3], s: 1, x: .2, lebar: .14, a0: 90, kr: .09, bumper: [[0, 6.5, 1.45], [0, 7.0, .8], [0, 7.8, .5]] });
  K.rotor('rotor', [0, 0, 3.4], 5.79, 3, { a0: -75, lebar: .34, tiang: 2.4, kulai: .045, akar: .14 }); pernik(K, lam, { nav: [.78, .1, 1.3], pitot: [.2, -2.0, .35], suar: [2.6, 1.86] });
});

/* ---------- UH-2 ---------- badan 11,15, rotor Ø 13,41 (4 bilah), tinggi 4,11. Ciri: badan gemuk membulat, roda utama DI DEPAN (bawah kokpit), satu mesin di punggung, roda ekor jauh di belakang, bilah ber-SIRIP kemudi kecil di belakangnya. */
aset('heli-laut-hidung-bulat-62', { nama: 'Helikopter laut hidung bulat 1962', kelompok: LAUT, acuan: 'Kaman UH-2A Seasprite', tahun: 1962, ukuran: ukur({ D: 13.41, n: 4, a0: 18, badan: [-3.45, 7.7], T: 4.11 }) }, { cat: '#b9bdb9', cat2: '#8d959a', garis: '#6f777b', kabin: '#5d6462' }, K => {
  const OR = CAT('#c4552a', .55);
  const lam = new Lambung([[-3.4, .46, .92, 1.56, 2.1], [-3.0, .76, .68, 1.94, 2.2], [-2.3, .98, .5, 2.36, 2.4], [-1.4, 1.06, .44, 2.58, 2.6], [.9, 1.06, .44, 2.58, 2.6], [2.0, .92, .56, 2.46, 2.4], [3.4, .58, .92, 2.22, 2.2], [5.2, .33, 1.16, 1.96, 2.1], [6.9, .18, 1.42, 1.88, 2]], { hidung: [.7, 1.2, 2.1], seg: 28 });
  const pt = [[-.55, .62], [.85, .62], [.85, 2.14], [-.55, 2.14]];
  K.kulitUtama(lam, { t: .04, ruang: [-3.2, 1.6], dasar: .54, langit: 2.5, loreng: [[OR, [kotak(9, 1.0, 9, 0, 4.9, 1.5), `${lam.loft(.004, -3.5, -2.98)} | cut(${kotak(9, 9, 3, 0, -3, 2.62)})`]]], kaca: [JY([[.03, 1.3], [.68, 1.28], [.74, 1.96], [.03, 2.2]], [-3.8, -2.0], { dua: true, r: .06 }), JY([[.12, .84], [.52, .88], [.56, 1.18], [.12, 1.18]], [-3.8, -2.5], { dua: true, r: .06 }), JX([[-2.5, 1.22], [-1.55, 1.18], [-1.55, 2.2], [-2.2, 2.14]], [.5, 5], { r: .07 }), JX(segi(1.02, 1.35, 1.42, 1.85), [.5, 5], { r: .08 })], bukaan: [JX(pt, [.5, 5], { sisi: -1 })], garis: { cincin: [-1.4, 1.75, 3.0, 4.4, 5.8], pintu: [JX([[-2.6, .75], [-1.48, .62], [-1.48, 2.28], [-2.24, 2.24]], [.4, 5])] } });
  K.pintuGeser(pt, 1.42, { sisi: [-1], jendela: [segi(-.3, 1.3, .55, 1.95)] });
  isiKabin(K, { y: [-2.9, 1.58], z: .6, langit: 2.5, t: .04, kok: { x: .46, y: -1.85, z: 1.0, panel: [-2.5, .96, 1.34, 1.25], gaya: 'jarum' }, bangku: [[.7, -.3, -90], [.7, .3, -90], [-.45, 1.2, 0], [.15, 1.2, 0]] });
  punggung(K, [[-1.5, .34, 2.45, 2.72, 2.4], [-.8, .5, 2.45, 3.06, 2.6], [.7, .5, 2.42, 3.08, 2.6], [2.0, .4, 2.3, 2.84, 2.4], [3.0, .2, 2.1, 2.46, 2.2]], [.4, 2.62]);
  K.add('isap', silinder(.2, .05, 0, -1.5, 2.72, 'y', 18), HITAM); K.knalpot('knalpot', .42, 1.75, 2.62, .17, .5, { yaw: 40 }); K.kisi('kisi', DUA.map(([s]) => [s * .505, .2, 2.8]), .02, .24, { n: 6 });
  DUA.forEach(([s, n]) => { K.roda(`roda_${n}`, s * 1.45, -1.55, .3, .18, { s: -s, roda: 2, batang: [[[s * .9, -1.75, .7]], [[s * .9, -1.2, .7]]], r: .06, peredam: [[s * 1.4, -1.55, .4], [s * .98, -1.55, 1.25]] }); K.tutup(`tonjolan_${n}`, new Lambung([[-.9, .08, .6, .9, 2.2], [-.4, .2, .46, 1.02, 2.4], [1.0, .2, .46, 1.02, 2.4], [1.7, .07, .62, .9, 2.2]], { xc: s * 1.02, seg: 16 }).loft()); });
  K.roda('roda_ekor', 0, 4.6, .2, .13, { batang: [[[0, 4.0, 1.1]]], r: .04, peredam: [[0, 4.6, .26], [0, 4.75, 1.2]] });
  stabil(K, [[.14, 5.5, .8, 1.7, .1, 0], [1.45, 5.6, .6, 1.7, .1, 0]]);
  ekor(K, { S: [[1.7, 5.9, 1.4, 0, .12], [2.3, 6.4, 1.05, 0, .12], [3.05, 6.95, .7, 0, .12], [3.14, 7.02, .52, 0, .1]], r: [7.25, 2.88, 1.22, 3], s: 1, lebar: .2, a0: 0, kr: .13 });
  K.rotor('rotor', [0, 0, 3.72], 6.705, 4, { a0: 18, lebar: .5, tiang: 2.95, kulai: .034 });
  K.ulang('r_rotor_sirip', kotak(.62, .2, .035, 4.75, -.36, -.12, .015), deret(0, 3, 4).map(() => [0, 0, 3.72]), K.B, deret(0, 3, 4).map(i => [0, 0, 18 + 90 * i]));
  pernik(K, lam, { wiper: [-3.1, -2.65], pitot: [.5, -2.7, .4], suar: [2.4, 2.72], nav: [1.24, .3, .85], antena: [[0, 3.6, 2.18], [0, 3.0, .84, -1]] });
  K.add('derek', gab([pipa([[-.9, -.1, 2.5], [-1.25, -.1, 2.72], [-1.5, -.1, 2.68]], .04), silinder(.08, .24, -1.3, -.1, 2.66, 'y', 14), pipa([[-1.48, -.1, 2.66], [-1.48, -.1, 1.9]], .008)]), K.G);
});

/* ---------- HH-3E ---------- badan 17,45, rotor Ø 18,9 (5 bilah), tinggi 5,51. Ciri: badan perahu panjang + PINTU LANDAI belakang, dua tonjolan samping besar di BELAKANG berisi roda, dua tangki lepas, pipa isi bahan bakar di hidung kanan, loreng hutan. */
aset('heli-penyelamat-pipa-67', { nama: 'Helikopter penyelamat berpipa 1967', kelompok: BERAT, acuan: 'Sikorsky HH-3E', tahun: 1967, ukuran: ukur({ D: 18.9, n: 5, a0: -82, badan: [-5.3, 12.15], T: 5.51 }) }, { cat: '#5f6a45', cat2: '#8a7a55', garis: '#3c4430', kabin: '#5a6350' }, K => {
  const TAN = CAT('#94805a', .65), lam = new Lambung([[-5.1, .55, 1.16, 1.92, 2.3], [-4.6, .86, .84, 2.22, 2.5], [-3.9, 1.04, .64, 2.68, 2.8], [-3.2, 1.1, .54, 2.88, 3], [3.0, 1.1, .54, 2.88, 3], [4.4, 1.02, .86, 2.86, 2.9], [6.0, .82, 1.5, 2.82, 2.7], [7.0, .56, 1.92, 2.78, 2.4], [10.2, .28, 2.2, 2.72, 2.2]], { hidung: [.6, 1.5, 2.2], seg: 26 });
  const L = landai({ y0: 3.2, z0: .7, y1: 5.2, z1: 1.36, zA: 2.52, w: .82, yb: 6.5 }), pd = [[-3.0, .76], [-2.0, .76], [-2.0, 2.4], [-3.0, 2.4]];
  K.kulitUtama(lam, { t: .04, ruang: [-4.6, 5.9], dasar: .66, langit: 2.78, kurang: L.lubang, loreng: [[TAN, K.gumpal(9, [-4.4, 10], [.7, 2.8], 6, 1.0)]], kaca: [JY([[.04, 1.7], [.8, 1.64], [.84, 2.36], [.04, 2.52]], [-5.4, -3.5], { dua: true, r: .05 }), JX([[-4.28, 1.54], [-3.3, 1.5], [-3.3, 2.42], [-4.05, 2.34]], [.6, 5], { r: .06 }), ...[-1.1, .2, 1.5, 2.6].map(y => JX(segi(y, 1.7, y + .36, 2.1), [.6, 5], { r: .08 }))], bukaan: [JX(pd, [.6, 5], { sisi: -1 })], garis: { cincin: [-3.2, 7.1, 8.6], datar: [[1.0, -4.0, 3.0]] } });
  L.pasang(K); daunTetap(K); K.pintuGeser(pd, 1.06, { sisi: [-1], jendela: [segi(-2.75, 1.5, -2.25, 2.05)] });
  isiKabin(K, { y: [-4.4, 3.2], z: .74, langit: 2.78, sekat: false, sekatTengah: [-3.12, 2.78, [.75, 1.75, .74]], kok: { x: .5, y: -3.72, z: 1.2, panel: [-4.42, 1.12, 1.56, 1.45], gaya: 'jarum' }, bangku: [...deret(-1.6, 2.6, 6).map(y => [.76, y, -90]), ...deret(-1.6, 2.6, 6).map(y => [-.76, y, 90])] });
  punggung(K, [[-2.4, .5, 2.72, 3.12, 2.8], [-1.2, .78, 2.72, 3.52, 3], [1.4, .76, 2.72, 3.52, 3], [3.4, .5, 2.7, 3.26, 2.8], [5.4, .2, 2.66, 2.9, 2.5]], [.4, 2.92]);
  mesin(K, { st: [[-3.1, .22, 2.86, 3.3, 2.1], [-2.7, .29, 2.8, 3.38, 2.2], [-.9, .32, 2.76, 3.42, 2.3]], xc: .4, bibir: ALU, knal: [.82, -.5, 3.12, .18, .4, 74], kisi: [.775, 1.0, 3.2] });
  DUA.forEach(([s, n]) => {
    K.add(`sponson_sayap_${n}`, sayap(s, [[.98, 1.7, 1.9, 1.5, .16, 0], [1.75, 1.85, 1.7, 1.38, .16, 0]]), K.A);
    K.tutup(`sponson_${n}`, new Lambung([[1.2, .12, 1.0, 1.4, 2.2], [1.7, .34, .74, 1.62, 2.6], [3.2, .36, .74, 1.62, 2.6], [4.4, .1, 1.1, 1.5, 2.2]], { xc: s * 1.78, seg: 20 }).loft());
    K.roda(`roda_${n}`, s * 1.8, 2.5, .34, .18, { s: -s, roda: 2, batang: [[[s * 1.76, 2.45, 1.0]]], r: .07 });
  });
  tangki(K, [1.95, -.5, 1.3, .3, .3, 3.6], [[[1.0, -.7, 1.7], [1.92, -.7, 1.5]], [[1.0, -.1, 1.7], [1.92, -.1, 1.5]]]);
  K.rodaTegak('roda_hidung', 0, -3.4, .75, .26, .16, { roda: 2, r: .05 }); pipaIsi(K, -.72, -3.9, -7.0, .98, .055);
  K.add('stabil', sayap(-1, [[.05, 9.75, 1.1, 4.05, .1, 0], [2.0, 10.0, .75, 4.05, .1, 0]]), K.A);
  ekor(K, { S: [[2.2, 8.1, 2.5, 0, .11], [2.9, 9.2, 1.7, 0, .12], [4.3, 10.2, .95, 0, .12], [4.42, 10.3, .75, 0, .1]], r: [10.55, 3.9, 1.6, 5], s: 1, x: .34, lebar: .19, a0: 10, kr: .14 });
  K.rotor('rotor', [0, 0, 4.4], 9.45, 5, { a0: -82, lebar: .46, tiang: 3.45, kulai: .035 });
  pernik(K, lam, { wiper: [-4.7, -4.2, .3], pitot: [.5, -4.1], suar: [4.6, 3.02], nav: [2.14, 2.0, 1.2], antena: [[0, 6.6, 2.8], [0, 7.6, 2.0, -1]] });
  K.add('derek', gab([pipa([[-.95, -2.4, 2.75], [-1.2, -2.4, 3.0], [-1.7, -2.4, 2.98]], .045), silinder(.1, .3, -1.35, -2.4, 2.9, 'y', 14), pipa([[-1.66, -2.4, 2.96], [-1.66, -2.4, 1.9]], .008)]), K.G);
});

/* ---------- HH-53C ---------- badan 20,47 + pipa, rotor Ø 22,02 (6 bilah), tinggi 7,6. Satu badan dengan CH-53A di stok; ciri: dua TANGKI LEPAS di tiang bersilang, pipa isi bahan bakar panjang di kanan, loreng Asia Tenggara, senapan putar di pintu landai dan jendela, lapis baja kokpit. */
aset('heli-penyelamat-raksasa-68', { nama: 'Helikopter penyelamat raksasa 1968', kelompok: BERAT, acuan: 'Sikorsky HH-53B/C', tahun: 1968, ukuran: ukur({ D: 22.02, n: 6, a0: 10, badan: [-6.9, 15.1], T: 7.6, c: .1 }) }, { cat: '#5d6844', cat2: '#8f7d58', garis: '#3b432e', kabin: '#4a4d42' }, K => {
  tiru(K, 'heli-angkut-enam-bilah-66', { buang: /^r_(ramp|pintub)_x/ }); daunTetap(K);
  loreng(K, CAT('#94805a', .65), gab(K.gumpal(12, [-6, 13], [.8, 3.2], 7, 1.15)));
  tangki(K, [2.75, .1, 1.35, .36, .36, 4.4], [[[1.95, -.5, .95], [2.7, -.5, 1.15]], [[1.95, .7, .95], [2.7, .7, 1.15]], [[1.3, -.5, 2.2], [2.75, -.5, 1.6]], [[1.3, .7, 2.2], [2.75, .7, 1.6]]]);
  pipaIsi(K, -.95, -5.0, -9.6, .98, .06); K.add('pipa_isi_klem', kotak(.16, .5, .2, -.95, -5.1, .98, .03), K.B);
  K.add('pelat_kokpit', gab(DUA.map(([s]) => prismaX([[-5.25, .95], [-4.4, .9], [-4.4, 1.44], [-5.1, 1.44]], s * 1.33 - .03, s * 1.33 + .03))), K.G);
  K.senapanPintu('senapan_ramp', 1, .0, 4.0, 1.75, .72, { jenis: 'gatling' });
  K.isi.filter(q => q.nama && /^(r_)?senapan_ramp/.test(q.nama)).forEach(q => { q.bentuk += ' | move(0,-4,0) | rot(0,0,90) | move(0,4,0)'; });
});

/* ---------- keluarga dua mesin berhidung panjang (UH-1N, UH-1Y) ---------- */
function kembar(K, baru) {
  const e = baru ? .5 : 0;
  const lam = new Lambung([[-4.05, .34, .92, 1.3, 2.2], [-3.5, .62, .7, 1.54, 2.4], [-2.8, 1.0, .56, 1.92, 2.8], [-2.1, 1.25, .5, 2.34, 3], [-1.3, 1.3, .5, 2.44, 3.4], [.9 + e, 1.3, .5, 2.44, 3.4], [1.6 + e, 1.0, .72, 2.4, 2.8], [2.4 + e, .6, 1.08, 2.24, 2.4], [6.2 + e, .26, 1.6, 2.12, 2.2], [7.2 + e, .16, 1.72, 2.1, 2.1]], { hidung: [.7, 1.1, 2.1] });
  const pt = [[-1.2, .62], [.75 + e, .62], [.75 + e, 2.16], [-1.2, 2.16]];
  K.kulitUtama(lam, { ruang: [-3.4, 1.15 + e], dasar: .54, langit: 2.34, kaca: [JY([[.05, 1.34], [.92, 1.28], [.98, 2.02], [.8, 2.18], [.05, 2.22]], [-3.8, -1.95], { dua: true, r: .05 }), JY([[.26, .76], [.62, .82], [.64, 1.08], [.26, 1.08]], [-3.9, -2.9], { dua: true, r: .08 }), JX([[-2.46, 1.22], [-1.38, 1.2], [-1.38, 2.12], [-1.95, 2.12]], [.6, 5]), JZ(segi(.2, -2.0, .85, -1.35), [2.1, 4], { dua: true })],
    bukaan: [JX(pt, [.6, 5])], garis: { cincin: [1.8 + e, 3 + e, 4.4 + e, 5.8 + e], pintu: [JX([[-2.6, .68], [-1.28, .62], [-1.28, 2.22], [-2.02, 2.22]], [.4, 5]), JX(segi(1.75 + e, 1.0, 2.3 + e, 1.6), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.98 + e, { jendela: [segi(-1.02, 1.2, -.3, 2.02), segi(-.1, 1.2, .6, 2.02)] });
  isiKabin(K, { y: [-3.2, 1.12 + e], z: .58, langit: 2.34, kok: { x: .52, y: -1.7, z: .98, panel: [-2.5, .92, 1.36, 1.35], gaya: baru ? 'layar' : 'jarum', atas: [-1.6, 2.24] }, bangku: [[-.9, .72 + e, 0], [-.45, .72 + e, 0], [0, .72 + e, 0], [.45, .72 + e, 0], [.9, .72 + e, 0], ...(baru ? [[-.8, -.5, 180], [.8, -.5, 180]] : [])] });
  punggung(K, [[-1.15, .34, 2.3, 2.6, 2.8], [-.4, .5, 2.3, 2.94, 3], [.9, .52, 2.3, 2.96, 3], [2.4, .34, 2.1, 2.62, 2.6], [3.2 + e, .18, 1.95, 2.26, 2.4]], [.45, 2.45]);
  K.ski({ x: 1.38, y0: -3.0, y1: 1.45 + e, kaki: [-1.45, .85 + e], zBadan: .56, xBadan: .7, r: .05, naik: .28 });
  pernik(K, lam, { wiper: [-2.95, -2.5], suar: [1.6, 2.82], nav: [1.31, .85, .95], antena: [[0, 4.2, 2.2], [0, 4.4 + e, 1.36, -1]], jenjang: [-2.05, .62] });
  return lam;
}
/* ---------- UH-1N ---------- badan 12,92, rotor Ø 14,69 (DUA bilah lebar), tinggi 4,39; lebar 3,3 dengan pintu geser terbuka. Ciri: hidung panjang menipis, dua mesin menyatu dengan dua pipa buang di punggung, dua bilah rotor lebar dengan batang penyeimbang melintang, senapan putar di pintu. */
aset('heli-angkut-dua-bilah-70', { nama: 'Helikopter angkut dua bilah 1970', kelompok: ANGKUT, acuan: 'Bell UH-1N Twin Huey', tahun: 1970, ukuran: ukur({ D: 14.69, n: 2, a0: 90, badan: [-4.12, 8.8], T: 4.39, W: 3.3, c: .1 }) }, { cat: '#7b817f', cat2: '#646a69', garis: '#4c5252', kabin: '#474b48' }, K => {
  kembar(K, false);
  mesin(K, { st: [[.1, .2, 2.34, 2.78, 3.4], [.5, .27, 2.28, 2.88, 3.4], [2.0, .27, 2.26, 2.84, 3.2], [2.6, .2, 2.32, 2.72, 2.8]], xc: .5, isap: .2, knal: [.28, 2.7, 2.6, .17, .5, 10, 14], kisi: [.772, 1.3, 2.56] });
  stabil(K, [[.18, 4.9, .75, 1.8, .1, 0], [1.4, 4.95, .65, 1.8, .1, 0]]);
  ekor(K, { S: [[1.7, 6.5, 1.3, 0, .12], [2.3, 7.0, 1.05, 0, .13], [3.65, 7.75, .7, 0, .13], [3.75, 7.84, .5, 0, .1]], bawah: [[1.3, 7.0, .3, 0, .1], [1.8, 6.6, .7, 0, .12]], r: [7.9, 3.1, 1.3, 2], s: -1, lebar: .29, a0: 60, bumper: [[0, 6.8, 1.5], [0, 7.5, 1.0], [0, 8.0, .95]] });
  K.rotor('rotor', [0, 0, 3.92], 7.345, 2, { a0: 90, lebar: .6, hub: 'goyang', tiang: 2.9, kulai: .02, akar: .1 });
  K.senapanPintu('senapan', 1, 1.18, -.9, 1.3, .58, { jenis: 'gatling' }); K.sorot(.3, -2.6, .52); K.pitot(.6, -2.6, .3);
});
/* ---------- UH-1Y ---------- badan 13,4, rotor Ø 14,88 (4 bilah), tinggi 4,45. Ciri: badan lebih panjang, EMPAT bilah lancip tanpa engsel, dua mesin besar dengan corong buang membelok ke luar, bola kamera di hidung, rotor ekor empat bilah, roket dan senapan di pintu. */
aset('heli-angkut-marinir-08', { nama: 'Helikopter angkut marinir empat bilah 2008', kelompok: ANGKUT, acuan: 'Bell UH-1Y Venom', tahun: 2008, ukuran: ukur({ D: 14.88, n: 4, a0: 18, badan: [-4.3, 9.3], T: 4.45 }) }, { cat: '#8a9093', cat2: '#6d7376', garis: '#50575a', kabin: '#33373a' }, K => {
  const lam = kembar(K, true);
  mesin(K, { st: [[-.2, .26, 2.3, 2.86, 3.4], [.3, .36, 2.2, 3.0, 3.4], [2.2, .36, 2.2, 2.98, 3.2], [2.9, .26, 2.28, 2.8, 2.8]], xc: .72, isap: .28, knal: [.82, 2.8, 2.56, .22, .75, 38, 6], kisi: [1.09, 1.1, 2.6, .3] });
  stabil(K, [[.18, 5.5, .8, 1.82, .1, 0], [1.55, 5.6, .66, 1.82, .1, 0]]);
  DUA.forEach(([s, n]) => K.add(`sirip_ujung_${n}`, sirip([[1.5, 5.7, .55, s * 1.56, .08], [2.15, 5.76, .48, s * 1.56, .08]]), K.B));
  ekor(K, { S: [[1.75, 7.0, 1.3, 0, .12], [2.3, 7.5, 1.05, 0, .13], [3.45, 8.15, .75, 0, .13], [3.55, 8.24, .55, 0, .1]], bawah: [[1.3, 7.5, .3, 0, .1], [1.8, 7.1, .7, 0, .12]], r: [8.25, 3.0, 1.46, 4], s: 1, x: .32, lebar: .22, a0: 35, bumper: [[0, 7.3, 1.5], [0, 8.0, 1.0], [0, 8.6, .95]] });
  K.rotor('rotor', [0, 0, 4.0], 7.44, 4, { a0: 18, lebar: .6, tiang: 2.9, hub: 'karet', ujung: 'lancip', ujungBahan: null, strip: .95, kulai: .032 });
  K.mata('mata', 0, -3.7, .56, .24, { gantung: 1 }); K.pitot(.6, -2.6, .3); K.wiper(lam, -2.95, -2.5);
  K.senapanPintu('senapan', 1, 1.18, -.9, 1.3, .58, { jenis: 'gatling' }); gantungan(K, .9, 1.72, .9, .98, 'roket7'); K.suarPanas('suar_panas', [[.52, 3.7, 1.9], [-.52, 3.7, 1.9]]);
});

/* ---------- AH-1F ---------- badan 13,59, rotor Ø 13,41 (DUA bilah lebar), tinggi 4,09. Ciri: SATU mesin dengan corong buang menunjuk ke ATAS, kaca datar tujuh bidang, kotak bidik bundar di hidung, laras tiga, delapan tabung rudal di ujung sayap. */
aset('heli-serang-corong-tegak-79', { nama: 'Helikopter serang corong tegak 1979', kelompok: SERANG, acuan: 'Bell AH-1F Cobra', tahun: 1979, ukuran: ukur({ D: 13.41, n: 2, a0: 90, badan: [-4.4, 9.19], T: 4.09, W: 3.28, c: .1 }) }, { cat: '#5a6147', cat2: '#6b5a40', garis: '#3c422f', kabin: '#36382f' }, K => {
  const lam = new Lambung([[-4.05, .27, 1.0, 1.5, 2.6], [-3.6, .37, .86, 1.62, 2.8], [-2.8, .43, .74, 1.74, 2.8], [-1.6, .47, .66, 1.86, 3], [-.6, .49, .64, 2.1, 3], [.8, .49, .68, 2.25, 3], [2.2, .42, .9, 2.12, 2.8], [3.3, .3, 1.12, 1.86, 2.5], [7.0, .15, 1.46, 1.8, 2.3], [8.0, .1, 1.58, 1.86, 2.3]], { hidung: [.25, 1.24, 2.4, .3], seg: 24 });
  const kan = new Lambung([[-3.62, .22, 1.0, 1.66, 4], [-3.05, .4, 1.0, 2.24, 5], [-2.3, .44, 1.0, 2.34, 5], [-1.75, .45, 1.0, 2.58, 5], [-.9, .43, 1.0, 2.58, 5], [-.35, .38, 1.0, 2.46, 4]], { n: 2, seg: 20 });
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-3.62, -.35], loreng: [[K.B, K.gumpal(8, [-3.5, 8], [.8, 2.2], 4, .75)]], garis: { cincin: [1.3, 2.6, 4.8, 6.4], pintu: [JX(segi(.0, .9, .7, 1.5), [.2, 3], { r: .05 }), JX(segi(1.5, 1.2, 2.2, 1.75), [.2, 3], { r: .05 })] } });
  duaKokpit(K, { kan, Y: [-3.56, -3.02, -1.95, -1.2, -.46], ambang: [[-3.7, 1.6], [-2.2, 1.7], [-1.9, 1.78], [-.3, 1.92]], bak: 1.9, gaya: 'jarum', a: [-2.5, 1.12, .98, [-3.08, 1.24, 1.56, .5]], b: [-1.12, 1.36, 1.02, [-1.74, 1.46, 1.84, .56]] });
  punggung(K, [[-.5, .3, 1.9, 2.42, 2.8], [0, .38, 1.9, 2.68, 2.8], [1.4, .38, 1.9, 2.66, 2.8], [2.3, .26, 1.8, 2.3, 2.4]], [.35, 2.4, 2.2, .4]);
  K.knalpot('knalpot', 0, 1.95, 2.42, .25, .85, { naik: 50 }); K.add('pengacau', `${bubut([[0, 0], [.13, 0], [.16, .06], [.16, .24], [.1, .32], [0, .33]], 18)} | move(0,1.15,2.64)`, LENSA);
  DUA.forEach(([s, n]) => {
    K.kisi(`isap_${n}`, [[s * .51, .1, 2.0, .055]], .02, .34, { n: 7 });
    K.add(`sayap_${n}`, sayap(s, [[.4, -.25, 1.0, 1.42, .16, 0], [1.5, .0, .72, 1.42, .13, 0], [1.64, .08, .5, 1.42, .11, 0]]), K.A);
    K.muat(`dalam_${n}`, s * .92, .15, 1.36, 'roket19', { h: .14 }); K.muat(`luar_${n}`, s * 1.46, .3, 1.38, 'tabung4', { h: .14 });
  });
  stabil(K, [[.08, 5.0, .8, 1.58, .1, 0], [1.05, 5.12, .6, 1.58, .1, 0]]);
  ekor(K, { S: [[1.6, 6.7, 1.5, 0, .12], [2.0, 7.05, 1.2, 0, .13], [3.3, 7.95, .78, 0, .13], [3.41, 8.06, .62, 0, .1]], r: [7.95, 2.78, 1.3, 2], s: -1, x: .32, lebar: .26, a0: 60, bumper: [[0, 7.4, 1.6], [0, 7.95, 1.2], [0, 8.2, 1.17]] });
  K.rotor('rotor', [0, 0, 3.68], 6.705, 2, { a0: 90, lebar: .76, hub: 'goyang', tiang: 2.6, kulai: .02, akar: .1, ujung: 'lancip' });
  K.dagu(0, -3.15, .72, { jenis: 'gatling', p: 1.1 }); K.add('bidik', bubutY(maju([[0, -.36], [.17, -.36], [.23, -.26], [.23, .1], [.17, .22], [0, .24]]), 0, -4.2, 1.2, 24), K.G); K.add('bidik_kaca', silinder(.12, .03, 0, -4.565, 1.2, 'y', 18), LENSA);
  K.ski({ x: 1.06, y0: -2.55, y1: 1.4, kaki: [-1.35, .75], zBadan: .7, xBadan: .38, naik: .2 }); pernik(K, lam, { nav: [1.66, .35, 1.42], suar: [3.0, 1.98], antena: [[0, 4.2, lam.z(4.2) - .02]] }); K.pitot(.2, -3.4, .3);
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-20.mjs', ASET);
