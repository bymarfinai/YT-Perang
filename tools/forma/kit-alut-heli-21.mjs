// Kit alutsista: helikopter gelombang 2, Amerika bagian 2 dan keluarga heli ringan. Alat: kit-alut-heli-20-alat.mjs.
import { tulis } from './alat-perang.mjs';
import {
  Lambung, JX, JY, JZ, segi, ukur, gab, isiKabin, landai, gantungan, badan, sirip, sayap, prismaX, kotak, silinder, bubut, bubutY, pipa, bola, deret, DUA, CAT, P,
  ALU, HITAM, KANVAS, KROM, LENSA,
  PERINTIS, ANGKUT, BERAT, LAUT, SERANG, INTAI, buatAset, bundar, berhadapan, tiru, buang, loreng, punggung, mesin, stabil, ekor, pernik, pipaIsi, tangki, sponson,
  daunTetap,
} from './kit-alut-heli-20-alat.mjs';
import './kit-alut-heli.mjs';
import { chinook } from './kit-alut-heli-6.mjs';
/** profil putar yang ditulis dengan −y = depan, dibalik untuk bubutY (di sana + = depan) */
const maju = p => p.map(([r, y]) => [r, -y]).reverse();
const ASET = {};
export const DATA = {};
const aset = buatAset(ASET, DATA);

/* ---------- keluarga heli ringan satu mesin (OH-58A, Bell 407) ---------- */
function ringan(K, baru) {
  const e = baru ? .3 : 0, zt = baru ? 2.08 : 2.06;
  const lam = new Lambung([[-2.85, .3, .8, 1.14, 2.2], [-2.4, .52, .6, 1.4, 2.4], [-1.85, .68, .52, 1.76, 2.6], [-1.3, .76, .48, zt - .04, 2.9], [.2 + e, .76, .48, zt, 2.9], [.9 + e, .64, .58, zt - .08, 2.7], [1.7 + e, .4, .9, 1.84, 2.4], [2.5 + e, .26, 1.14, 1.72, 2.2], [6.3 + e * 1.5, .1, 1.44, 1.66, 2]], { hidung: [.6, .95, 2.1] });
  const pd = [[-1.66, .62], [-.62, .56], [-.62, zt - .16], [-1.24, zt - .16]], bl = [[-.5, .56], [.26 + e, .57], [.26 + e, zt - .18], [-.5, zt - .16]];
  K.kulitUtama(lam, { t: .035, ruang: [-2.6, .5 + e], dasar: .5, langit: zt - .08, bingkai: .026,
    kaca: [JY([[.03, 1.16], [.5, 1.12], [.56, 1.72], [.42, 1.86], [.03, 1.9]], [-2.9, -1.25], { dua: true, r: .05 }), JY([[.12, .66], [.38, .7], [.4, .92], [.12, .92]], [-3.0, -2.1], { dua: true, r: .05 }), JX([[-1.62, .96], [-.68, .92], [-.68, zt - .22], [-1.22, zt - .22]], [.4, 5], { r: .07 }), JX(segi(-.42, .94, .18 + e, zt - .24), [.4, 5], { r: .08 })],
    garis: { cincin: [.75 + e, 1.8 + e, 3.0 + e, 4.4 + e], pintu: [JX(pd, [.4, 5]), JX(bl, [.4, 5]), JX(segi(1.05 + e, .9, 1.5 + e, 1.5), [.2, 5], { r: .04 })] } });
  isiKabin(K, { y: [-2.45, .48 + e], z: .54, langit: zt - .08, t: .035, kok: { x: .36, y: -1.08, z: baru ? .86 : .84, panel: [-1.72, .78, 1.12, .7], gaya: baru ? 'layar' : 'jarum', kursi: 'polos', konsol: false } });
  K.add('bangku_belakang', gab([kotak(1.24, .4, .1, 0, .08 + e, .8, .03), kotak(1.24, .07, .5, 0, .32 + e, 1.1, .03, [-6, 0, 0]), kotak(1.1, .3, .2, 0, .1 + e, .65)]), KANVAS); [-.36, .36].forEach((x, i) => K.duduk(x, .08 + e, .86, 0, `penumpang ${i + 1}`, .3));
  punggung(K, [[-.9, .24, zt - .08, zt + .12, 2.4], [-.2, .38, zt - .08, zt + .4, 2.6], [.9 + e, .38, zt - .08, zt + .42, 2.8], [1.9 + e, .26, 1.78, 2.14, 2.4], [2.6 + e, .14, 1.68, 1.84, 2.2]], [.4, zt + .04]);
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.03, .34, .2, s * .36, .05, zt + .16, .02), HITAM); K.kisi(`kisi_${n}`, [[s * .385, .8, zt + .16]], .012, .22, { n: 6 }); });
  K.ski({ x: .98, y0: -2.2, y1: .95 + e, kaki: [-1.2, .45 + e], zBadan: .52, xBadan: .44, r: .036, naik: .22 });
  return lam;
}
/* ---------- OH-58A ---------- badan 9,93, rotor Ø 10,77 (2 bilah), tinggi 2,91; lebar 2,25 dengan senapan. Ciri: mungil, hidung bulat berkaca besar, DUA bilah, satu senapan putar di sisi kiri, sirip atas–bawah menyapu. */
aset('heli-pengintai-dua-bilah-69', { nama: 'Helikopter pengintai dua bilah 1969', kelompok: INTAI, acuan: 'Bell OH-58A Kiowa', tahun: 1969, ukuran: ukur({ D: 10.77, n: 2, a0: 90, badan: [-2.9, 7.03], T: 2.91, W: 2.25, c: .06 }) }, { cat: '#5d6346', cat2: '#4d5239', garis: '#3a3f2b', kabin: '#3d4034' }, K => {
  const lam = ringan(K, false);
  DUA.forEach(([s, n]) => K.knalpot(`knalpot_${n}`, s * .2, 1.25, 2.36, .09, .35, { yaw: 24, naik: 40 }));
  stabil(K, [[.08, 3.9, .5, 1.52, .1, 0], [.98, 3.95, .42, 1.52, .1, 0]]);
  ekor(K, { S: [[1.55, 5.5, .8, 0, .11], [2.42, 6.3, .42, 0, .11]], bawah: [[.72, 6.2, .36, 0, .1], [1.54, 5.7, .74, 0, .11]], r: [6.3, 1.56, .785, 2], s: 1, x: .22, lebar: .15, a0: 65, kr: .08, bumper: [[0, 6.3, .78], [0, 6.45, .52], [0, 6.65, .5]] });
  K.rotor('rotor', [0, 0, 2.72], 5.385, 2, { a0: 90, lebar: .33, hub: 'goyang', tiang: 2.2, kulai: .02, akar: .1 });
  K.add('senapan_dudukan', gab([pipa([[.7, -.2, .78], [1.12, -.2, .82]], .035), pipa([[.7, .2, .78], [1.12, .2, .82]], .035), kotak(.24, .7, .26, 1.14, .1, .92, .04)]), K.G); K.add('senapan_laras', `${gab(deret(0, 5, 6).map(i => silinder(.012, .7, 1.14 + .034 * Math.cos(i * Math.PI / 3), -.55, .92 + .034 * Math.sin(i * Math.PI / 3), 'y', 6)))} | add(${silinder(.052, .04, 1.14, -.5, .92, 'y', 14)}) | add(${silinder(.052, .03, 1.14, -.86, .92, 'y', 14)})`, HITAM);
  pernik(K, lam, { wiper: [-2.3, -1.95, .18], suar: [2.6, 1.72], nav: [.98, 4.05, 1.52], pitot: [.0, -2.7, .3], antena: [[0, 3.6, 1.64], [0, 3.0, 1.17, -1]] });
});
/* ---------- Bell 407 bersenjata ---------- badan 10,55, rotor Ø 10,67 (4 bilah), tinggi 3,56. Ciri: kabin lebih panjang berjendela lebar, EMPAT bilah tanpa engsel, sirip kecil di ujung stabilo, bola kamera di dagu, roket dan senapan di palang. */
aset('heli-ringan-empat-bilah-95', { nama: 'Helikopter ringan empat bilah 1995', kelompok: INTAI, acuan: 'Bell 407 / IA-407 (Irak); badan perkiraan', tahun: 1995, ukuran: ukur({ D: 10.67, n: 4, a0: 18, badan: [-2.95, 7.6], T: 3.56 }) }, { cat: '#b9a27a', cat2: '#a08a63', garis: '#7c6a4b', kabin: '#3a3c38' }, K => {
  const lam = ringan(K, true);
  K.knalpot('knalpot', 0, 1.65, 2.42, .15, .5, { naik: 38 });
  stabil(K, [[.08, 4.4, .55, 1.56, .1, 0], [1.05, 4.45, .46, 1.56, .1, 0]]);
  DUA.forEach(([s, n]) => K.add(`sirip_ujung_${n}`, sirip([[1.22, 4.6, .34, s * 1.06, .08], [1.56, 4.42, .5, s * 1.06, .08], [2.1, 4.72, .28, s * 1.06, .08]]), K.B));
  ekor(K, { S: [[1.55, 6.0, .8, 0, .11], [2.6, 6.9, .42, 0, .11]], bawah: [[.8, 6.7, .36, 0, .1], [1.54, 6.2, .74, 0, .11]], r: [6.78, 1.6, .825, 2], s: 1, x: .22, lebar: .16, a0: 65, kr: .08, bumper: [[0, 6.8, .86], [0, 6.95, .6], [0, 7.15, .58]] });
  K.rotor('rotor', [0, 0, 3.24], 5.335, 4, { a0: 18, lebar: .27, tiang: 2.3, hub: 'karet', kulai: .034 });
  K.mata('mata', 0, -2.35, .4, .17, { gantung: 1 }); K.add('palang_senjata', gab([-.1, .4].map(y => pipa([[-1.35, y, .8], [1.35, y, .8]], .03))), K.G);
  K.muat('muat_l', 1.3, .15, .8, 'roket7', { h: .06 }); K.muat('muat_r', -1.3, .15, .8, 'kanon', { h: .06 });
  pernik(K, lam, { wiper: [-2.3, -1.95, .18], suar: [3.0, 1.74], nav: [1.05, 4.55, 1.56], pitot: [.3, -2.55, .3], antena: [[0, 4.0, 1.66], [0, 3.6, 1.16, -1]] });
});

/* ---------- keluarga heli kabin kotak berpintu belakang (BK117, UH-72A) ---------- */
function kotakKabin(K, baru) {
  const lam = new Lambung(baru
    ? [[-3.45, .4, .84, 1.24, 2.2], [-2.9, .64, .62, 1.62, 2.4], [-2.1, .82, .52, 2.1, 2.7], [-1.3, .88, .5, 2.28, 3], [1.5, .88, .5, 2.28, 3], [2.1, .8, .68, 2.24, 2.8], [2.6, .6, 1.2, 2.18, 2.4], [3.0, .34, 1.62, 2.12, 2.2], [6.3, .17, 1.74, 2.08, 2.2]]
    : [[-3.15, .5, .78, 1.26, 2.6], [-2.8, .68, .62, 1.42, 2.8], [-2.45, .78, .55, 1.62, 3], [-1.75, .84, .5, 2.2, 3.2], [-1.35, .86, .5, 2.28, 3.4], [1.3, .86, .5, 2.28, 3.4], [1.9, .8, .66, 2.24, 3], [2.4, .62, 1.16, 2.18, 2.6], [2.8, .33, 1.62, 2.12, 2.2], [6.3, .17, 1.74, 2.08, 2.2]], { hidung: baru ? [.8, 1.02, 2.1] : [.4, 1.0, 2.6] });
  const pt = [[-.72, .64], [.62, .64], [.62, 2.02], [-.72, 2.02]];
  K.kulitUtama(lam, { ruang: [-3.0, 1.7], dasar: .54, langit: 2.18, ...(baru ? {} : { loreng: [[CAT('#b8382c', .5), [kotak(9, 30, .5, 0, 0, 1.0), kotak(9, .5, 9, 0, 5.4, 1.5)]]] }),
    kaca: [baru ? JY([[.04, 1.06], [.66, 1.02], [.7, 1.9], [.55, 2.08], [.04, 2.12]], [-3.7, -1.95], { dua: true, r: .06 }) : JY([[.05, 1.5], [.7, 1.48], [.7, 2.0], [.05, 2.08]], [-3.7, -1.62], { dua: true, r: .04 }), JY([[.16, .74], [.5, .78], [.52, .98], [.16, .98]], [-3.6, -2.6], { dua: true, r: .05 }), JX(baru ? [[-2.42, 1.02], [-.92, .98], [-.92, 2.02], [-1.75, 2.04]] : [[-2.3, 1.02], [-.92, .98], [-.92, 2.04], [-1.72, 2.04]], [.45, 5]), JX(segi(.85, 1.12, 1.5, 1.98), [.45, 5], { r: .1 })],
    bukaan: [JX(pt, [.4, 5])], garis: { cincin: [3.1, 4.2, 5.4], pintu: [JX([[-2.5, .66], [-.8, .6], [-.8, 2.12], [-1.78, 2.12]], [.3, 5]), JX(segi(1.75, .85, 2.3, 2.08), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.4, { jendela: [segi(-.58, 1.12, .48, 1.94)] });
  isiKabin(K, { y: [-2.75, 1.68], z: .58, langit: 2.18, kok: { x: .42, y: -1.55, z: .98, panel: [-2.25, .9, 1.28, 1.15], ...(baru ? { atas: [-1.45, 2.06] } : { gaya: 'jarum' }), konsol: true }, bangku: [[-.55, 1.2, 0], [0, 1.2, 0], [.55, 1.2, 0], [-.55, -.3, 180], [0, -.3, 180], [.55, -.3, 180]] });
  punggung(K, [[-1.35, .36, 2.12, 2.44, 2.6], [-.5, .6, 2.12, 2.82, 2.8], [1.2, .62, 2.12, 2.84, 2.8], [2.6, .46, 2.05, 2.62, 2.6], [3.4, .18, 1.95, 2.22, 2.4]], [.5, 2.35]);
  DUA.forEach(([s, n]) => { K.knalpot(`knalpot_${n}`, s * .36, 2.1, 2.64, .14, .5, { yaw: 18, naik: 20 }); K.kisi(`kisi_${n}`, [[s * .61, .25, 2.5]], .012, .26, { n: 7 }); K.add(`isap_${n}`, kotak(.1, .06, .22, s * .42, -.92, 2.46, .02), HITAM); });
  stabil(K, [[.12, 5.15, .55, 1.92, .1, 0], [1.25, 5.22, .46, 1.92, .1, 0]]);
  DUA.forEach(([s, n]) => K.add(`sirip_ujung_${n}`, sirip([[1.5, 5.4, .4, s * 1.26, .08], [1.85, 5.2, .62, s * 1.26, .08], [2.6, 5.55, .36, s * 1.26, .08]]), K.B));
  K.rotor('rotor', [0, 0, 3.32], 5.5, 4, { a0: 18, lebar: .32, tiang: 2.78, hub: 'tegar', kulai: .032 });
  return lam;
}
/* ---------- UH-72A ---------- badan 10,2, rotor Ø 11 (4 bilah), tinggi 3,45 (3,96 di rotor ekor). Ciri: hidung bulat satu lengkung kaca, dua pintu kerang di belakang kabin, sirip miring dengan rotor ekor DUA BILAH telanjang (bukan kipas), ski. */
aset('heli-serbaguna-pintu-kerang-06', { nama: 'Helikopter serbaguna pintu kerang 2006', kelompok: INTAI, acuan: 'Airbus UH-72A Lakota', tahun: 2006, ukuran: ukur({ D: 11, n: 4, a0: 18, badan: [-3.5, 6.7], T: 3.96 }) }, { cat: '#5b6147', cat2: '#4b503a', garis: '#393e2c', kabin: '#33362f' }, K => {
  const lam = kotakKabin(K, true); K.ski({ x: 1.2, y0: -2.75, y1: 1.45, kaki: [-1.5, .85], zBadan: .56, xBadan: .5, r: .042, naik: .24 });
  ekor(K, { S: [[1.75, 5.6, .95, 0, .13], [2.95, 6.3, .55, 0, .12], [3.05, 6.4, .4, 0, .1]], r: [6.45, 2.94, .98, 2], s: 1, x: .24, lebar: .18, a0: 8, kr: .1, bumper: [[0, 5.6, 1.78], [0, 6.1, 1.3], [0, 6.5, 1.25]] });
  pernik(K, lam, { pitot: [.3, -2.7, .35], suar: [1.6, 2.8], nav: [.89, .1, .95], antena: [[0, 3.8, 2.14], [0, 4.6, 1.68, -1]], wiper: [-2.85, -2.35, .2], sorot: [.3, -2.6, .55] });
});
/* ---------- BK117 ---------- badan 9,91, rotor Ø 11 (4 bilah), tinggi 3,85. Ciri: hidung KOTAK berundak dengan kaca depan datar tegak, kabin persegi, pintu kerang, rotor ekor dua bilah; cat penolong putih-merah. */
aset('heli-penolong-hidung-undak-82', { nama: 'Helikopter penolong hidung undak 1982', kelompok: INTAI, acuan: 'MBB/Kawasaki BK 117', tahun: 1982, ukuran: ukur({ D: 11, n: 4, a0: 18, badan: [-3.2, 6.71], T: 3.85 }) }, { cat: '#dfe0da', cat2: '#b8382c', garis: '#8a8d88', kabin: '#5a5e5a' }, K => {
  const lam = kotakKabin(K, false); K.ski({ x: 1.22, y0: -2.35, y1: 1.6, kaki: [-1.35, .9], zBadan: .56, xBadan: .5, r: .045, naik: .3 });
  ekor(K, { S: [[1.75, 5.5, 1.0, 0, .13], [2.85, 6.25, .55, 0, .12], [2.95, 6.35, .4, 0, .1]], r: [6.42, 2.84, .98, 2], s: 1, x: .24, lebar: .18, a0: 8, kr: .1, bumper: [[0, 5.6, 1.78], [0, 6.1, 1.3], [0, 6.5, 1.25]] });
  pernik(K, lam, { pitot: [.3, -2.9, .3], suar: [1.6, 2.8], nav: [.87, .1, .95], antena: [[0, 4.2, 2.12]], wiper: [-2.3, -1.95, .22], sorot: [0, -2.7, .56, .12] });
});

/* ---------- HH-60W ---------- badan 15,26 + pipa, rotor Ø 16,36 (4 bilah), tinggi 5,13. Satu badan dengan UH-60L di stok; ciri: PIPA isi bahan bakar di kanan hidung, radar cuaca bulat dan bola kamera di hidung, senapan 12,7 di jendela kiri-kanan, derek penyelamat, rotor ekor dipasang di KANAN seperti aslinya. */
aset('heli-penyelamat-tempur-20', { nama: 'Helikopter penyelamat tempur 2020', kelompok: ANGKUT, acuan: 'Sikorsky HH-60W Jolly Green II', tahun: 2020, ukuran: ukur({ D: 16.36, n: 4, a0: 18, badan: [-6.75, 11.6], T: 5.13 }), buka: ['bukaa', 'pintul'] }, { cat: '#5a5f62', cat2: '#484d50', garis: '#34383a', kabin: '#2f3234' }, K => {
  tiru(K, 'heli-angkut-serbaguna-79', { buang: /^(r_ekor_|ekor_kotak|knalpot_|r_bukaa_pitot)/ });
  ekor(K, { r: [9.98, 3.62, 1.675, 4], s: -1, lebar: .25, a0: 10, miring: 20, kr: .16 });
  DUA.forEach(([s, n]) => K.knalpot(`knalpot_${n}`, s * .92, 2.4, 2.62, .28, .95, { yaw: 30, naik: 22 }));
  pipaIsi(K, -.86, -3.0, -6.75, .82, .055);
  K.add('radar_hidung', `${bola(.28, .3, .28, .3, -4.2, 1.08, 20)}`, HITAM); K.mata('mata', -.22, -4.3, .46, .2, { gantung: 1 });
  DUA.forEach(([s, n]) => { K.add(`senapan_${n}`, gab([kotak(.5, .1, .14, s * 1.32, -1.62, 1.4, .02), silinder(.032, .5, s * 1.72, -1.62, 1.42, 'x', 12), silinder(.02, .55, s * 2.1, -1.62, 1.42, 'x', 10), silinder(.032, .08, s * 2.4, -1.62, 1.42, 'x', 10), pipa([[s * 1.1, -1.62, 1.2], [s * 1.3, -1.62, 1.36]], .035)]), HITAM); K.suarPanas(`suar_isi_${n}`, [[s * .5, 5.0, 1.5]], { w: .3, h: .26 }); });
  K.add('derek', gab([pipa([[-1.05, -.6, 2.3], [-1.2, -.6, 2.6], [-1.62, -.6, 2.6]], .045), silinder(.09, .32, -1.34, -.6, 2.5, 'y', 14), pipa([[-1.58, -.6, 2.6], [-1.58, -.6, 1.6]], .008)]), K.G);
});

/* ---------- VH-92A ---------- badan 17,1, rotor Ø 17,17 (4 bilah), lebar tonjolan 3,9, tinggi 5,47. Ciri: badan besar bersisi rata berjendela bujur sangkar besar, tonjolan samping gemuk berisi roda, pintu landai, sirip pendek dengan stabilo tinggi satu sisi; cat hijau tua beratap putih (tanpa lambang). */
aset('heli-angkut-pejabat-24', { nama: 'Helikopter angkut pejabat 2024', kelompok: ANGKUT, acuan: 'Sikorsky VH-92A / S-92', tahun: 2024, ukuran: ukur({ D: 17.17, n: 4, a0: 18, badan: [-5.75, 11.35], T: 5.47 }) }, { cat: '#36493a', cat2: '#e4e5df', garis: '#26352a', kabin: '#6d6a5e' }, K => {
  const PT = CAT('#e4e5df', .5), lam = new Lambung([[-5.6, .42, .82, 1.36, 2.2], [-5.0, .82, .6, 1.76, 2.4], [-4.2, 1.06, .48, 2.36, 2.8], [-3.4, 1.14, .44, 2.6, 3.4], [2.9, 1.14, .44, 2.6, 3.6], [4.2, 1.06, .78, 2.58, 3.2], [5.6, .8, 1.36, 2.52, 2.7], [6.6, .5, 1.66, 2.44, 2.4], [9.6, .28, 1.86, 2.3, 2.2]], { hidung: [.75, 1.08, 2.1], seg: 26 });
  const L = landai({ y0: 3.2, z0: .6, y1: 5.0, z1: 1.2, zA: 2.3, w: .84, yb: 6.2 }), pt = [[-3.05, .58], [-1.95, .58], [-1.95, 2.3], [-3.05, 2.3]];
  K.kulitUtama(lam, { ruang: [-5.0, 5.6], dasar: .56, langit: 2.5, kurang: L.lubang, loreng: [[PT, [kotak(9, 40, 3, 0, 3, 3.62)]]],
    kaca: [JY([[.05, 1.3], [.86, 1.24], [.9, 2.02], [.7, 2.24], [.05, 2.3]], [-5.4, -3.4], { dua: true, r: .05 }), JY([[.3, .7], [.66, .76], [.7, 1.04], [.3, 1.04]], [-5.6, -4.5], { dua: true, r: .06 }), JX([[-4.5, 1.2], [-3.4, 1.14], [-3.4, 2.16], [-4.05, 2.12]], [.6, 5], { r: .07 }), ...[-1.5, -.6, .3, 1.2, 2.1].map(y => JX(segi(y, 1.36, y + .62, 2.02), [.6, 5], { r: .1 }))], bukaan: [JX(pt, [.5, 5], { sisi: 1 })], garis: { cincin: [-3.2, 6.8, 8.2], datar: [[1.12, 5.6, 9.0]] } });
  L.pasang(K); daunTetap(K); K.pintuGeser(pt, 1.16, { sisi: [1], jendela: [segi(-2.8, 1.36, -2.2, 2.02)] });
  isiKabin(K, { y: [-4.8, 3.2], z: .64, langit: 2.5, sekat: false, sekatTengah: [-3.2, 2.5, [.8, 1.7, .64]], kok: { x: .52, y: -4.0, z: 1.06, panel: [-4.75, 1.0, 1.42, 1.5], atas: [-3.9, 2.4] }, bangku: [...deret(-1.4, 2.5, 5).flatMap(y => [[.72, y, 0], [-.72, y, 0]])] });
  punggung(K, [[-2.2, .6, 2.45, 2.8, 2.8], [-1.2, .86, 2.45, 3.26, 3], [1.6, .84, 2.45, 3.28, 3], [3.4, .56, 2.4, 2.98, 2.8], [5.4, .2, 2.3, 2.6, 2.5]], [.6, 2.65], 'punggung', PT);
  mesin(K, { st: [[-1.4, .22, 2.66, 3.12, 2.4], [-.9, .3, 2.58, 3.22, 2.6], [1.4, .3, 2.56, 3.2, 2.6], [2.2, .22, 2.62, 3.04, 2.4]], xc: .74, bibir: ALU, knal: [.8, 2.2, 2.86, .2, .6, 26], kisi: [1.05, .4, 2.9], bahan: PT });
  sponson(K, { x: 1.4, st: [[-.8, .14, .7, 1.1, 2.4], [0, .5, .48, 1.32, 2.8], [2.6, .52, .48, 1.32, 2.8], [3.8, .14, .8, 1.16, 2.4]], roda: [1.62, 1.8, .34, .2], dua: 1 });
  K.rodaTegak('roda_hidung', 0, -4.1, .6, .24, .15, { roda: 2, r: .05 });
  K.add('stabil', sayap(1, [[.05, 9.0, 1.0, 3.35, .11, 0], [2.0, 9.3, .7, 3.35, .1, 0]]), K.A);
  ekor(K, { S: [[1.88, 8.2, 1.9, 0, .12], [2.6, 8.9, 1.4, 0, .12], [3.9, 9.6, .95, 0, .12], [4.0, 9.7, .75, 0, .1]], r: [9.95, 3.75, 1.68, 4], s: -1, x: .32, lebar: .25, a0: 12, miring: 12, kr: .15 });
  K.rotor('rotor', [0, 0, 4.05], 8.585, 4, { a0: 18, lebar: .56, ujung: 'sapu', tiang: 3.2, hub: 'karet', kulai: .034, ujungBahan: null, strip: .95 });
  pernik(K, lam, { wiper: [-4.8, -4.2, .3], pitot: [.6, -4.6, .4], suar: [3.6, 2.98], nav: [1.93, 1.0, 1.0], antena: [[0, 7.4, 2.4], [0, 6.9, 1.7, -1]] }); K.mata('mata', 0, -5.0, .5, .18, { gantung: 1 });
});

/* ---------- MH-47G ---------- badan 15,9 + pipa, dua rotor Ø 18,29, total 30,18, tinggi 5,7. Satu badan dengan CH-47F di stok; ciri: TANGKI SAMPING GEMUK dua kali tebal, pipa isi bahan bakar panjang di kanan, radar bulat di kiri hidung, senapan putar di jendela depan, cat hampir hitam. */
aset('heli-khusus-rotor-ganda-07', { nama: 'Helikopter pasukan khusus rotor ganda 2007', kelompok: BERAT, acuan: 'Boeing MH-47G Chinook', tahun: 2007, ukuran: [15.9, 30.18, 5.7] }, { cat: '#43473c', cat2: '#363a30', garis: '#282b23', kabin: '#33362d' }, K => {
  chinook(K); buang(K, /^(tangki_|r_mata_|mata_|roda[db]_)/);
  isiKabin(K, { sekat: false, y: [-7.0, 4.42], z: .84, langit: 2.96, kok: { x: .6, y: -5.95, z: 1.28, panel: [-6.7, 1.2, 1.7, 1.75], atas: [-5.85, 2.84] }, bangku: berhadapan(.98, deret(-2.4, 4.0, 8)) });
  K.sekat('sekat_kokpit', -5.02, { zBawah: .8, zAtas: 2.96, pintu: [.85, 1.75, .84] });
  DUA.forEach(([s, n]) => {
    K.tutup(`tangki_${n}`, new Lambung([[-4.7, .24, .84, 1.4, 2.6], [-4.1, .62, .56, 1.78, 3], [4.4, .62, .56, 1.78, 3], [5.6, .24, .92, 1.5, 2.6]], { xc: s * 1.5, seg: 22 }).loft());
    K.add(`tangki_garis_${n}`, gab([-2.6, -.4, 1.8].map(y => silinder(.09, .03, s * 2.12, y, 1.17, 'x', 14))), K.G);
    K.roda(`rodad_${n}`, s * 1.72, -3.1, .38, .22, { roda: 2, batang: [[[s * 1.6, -3.1, .85]]], r: .07 }); K.roda(`rodab_${n}`, s * 1.74, 3.76, .38, .24, { s, batang: [[[s * 1.5, 3.4, .95]], [[s * 1.5, 4.1, .95]]], r: .07 });
    K.add(`senapan_dudukan_${n}`, gab([pipa([[s * 1.2, -4.35, 1.62], [s * 1.5, -4.35, 1.74]], .045), kotak(.42, .16, .2, s * 1.56, -4.35, 1.86, .03)]), K.G); K.add(`senapan_laras_${n}`, gab([...deret(0, 5, 6).map(i => silinder(.012, .66, s * 2.05, -4.35 + .034 * Math.cos(i * Math.PI / 3), 1.88 + .034 * Math.sin(i * Math.PI / 3), 'x', 6)), silinder(.052, .04, s * 1.95, -4.35, 1.88, 'x', 14), silinder(.052, .03, s * 2.34, -4.35, 1.88, 'x', 14)]), HITAM);
  });
  K.add('radar_hidung', bola(.3, .42, .3, .62, -7.55, 1.38, 22), HITAM); K.mata('mata', 0, -7.4, .74, .2, { gantung: 1 });
  pipaIsi(K, -1.02, -6.3, -11.2, 1.02, .07); K.suarPanas('suar_isi', [[1.27, -5.4, 1.2], [-1.27, -5.4, 1.2]], { w: .3, h: .3 });
});
/* ---------- CH-37 ---------- badan 19,58, rotor Ø 21,95 (5 bilah), tinggi 6,71, panjang 26,8. Ciri: dua NASEL MESIN BINTANG segemuk tong di ujung sayap pendek (roda utama di bawahnya), hidung tumpul berpintu CANGKANG dengan kokpit duduk di atasnya, roda ekor, sirip menyapu dengan rotor ekor empat bilah di kiri. */
aset('heli-angkut-nasel-tong-56', { nama: 'Helikopter angkut nasel tong 1956', kelompok: BERAT, acuan: 'Sikorsky CH-37B Mojave', tahun: 1956, ukuran: ukur({ D: 21.95, n: 5, a0: -82, badan: [-6.5, 15.8], T: 6.71 }) }, { cat: '#5a5d3c', cat2: '#4a4d32', garis: '#393c26', kabin: '#5a6048' }, K => {
  const lam = new Lambung([[-6.35, .5, 1.1, 2.3, 2.3], [-5.95, .92, .88, 3.0, 2.5], [-5.3, 1.18, .76, 3.8, 3.4], [-4.5, 1.22, .72, 4.06, 4], [-3.4, 1.22, .72, 4.0, 4], [-2.4, 1.2, .72, 3.56, 3.2], [3.8, 1.2, .72, 3.5, 3.2], [5.4, 1.0, 1.0, 3.42, 2.8], [7.4, .66, 1.62, 3.26, 2.4], [10.4, .4, 2.12, 3.08, 2.2], [12.4, .24, 2.4, 3.0, 2.2]], { hidung: [.35, 1.7, 2.2, .2], n: 4, seg: 28 }), t = .05, yh = -5.05, zh = 2.2;
  const pt = [[-2.9, .9], [-1.6, .9], [-1.6, 2.7], [-2.9, 2.7]], setengah = s => kotak(1.6, 3, zh - .02, s * .808, yh - 1.51, zh / 2 - .012);
  K.kulitUtama(lam, { t, ruang: [-5.95, 4.6], dasar: .84, langit: 3.96, kurang: [kotak(4, 3, zh, 0, yh - 1.5, zh / 2)], kaca: [JY([[.05, 2.76], [.78, 2.74], [.84, 3.4], [.05, 3.52]], [-6.6, -4.4], { dua: true, r: .05 }), JX([[-5.3, 2.66], [-4.6, 2.62], [-4.6, 3.5], [-5.02, 3.44]], [.6, 5], { r: .06 }), JX(segi(-4.45, 2.62, -3.65, 3.5), [.6, 5], { r: .08 }), ...[-.9, .5, 1.9, 3.3].map(y => bundar(y, 2.2, .2))], bukaan: [JX(pt, [.6, 5], { sisi: -1 })], garis: { cincin: [-3.3, 5.0, 6.6, 8.4, 10.2], pintu: [JX(segi(2.6, 1.0, 3.9, 2.8), [.4, 5], { sisi: 1 })] } });
  DUA.forEach(([s, n]) => { K.add(`r_cangkang${n}_kulit`, `_badank | intersect(${setengah(s)}) | cut(${lam.loft(-t, -6.3, yh + .4)})`, K.A); K.ulang(`r_cangkang${n}_engsel`, silinder(.035, .16, 0, 0, 0, 'z', 10), [1.15, 1.95].map(z => [s * lam.xs(yh - .04, z), yh - .02, z]), K.G); K.porosnya(`cangkang${n}`, [s * lam.xs(yh, 1.5), yh, 1.5], ['y', 0, s * 1.7]); });
  K.pintuGeser(pt, 1.4, { sisi: [-1], jendela: [segi(-2.55, 1.75, -1.95, 2.35)] });
  K.lantai(.94, [-5.6, 4.55]); K.lantai(2.22, [-5.6, -3.45], { nama: 'lantai_kokpit' }); K.sekat('sekat_belakang', 4.55, { zBawah: .9, zAtas: 3.38 }); K.sekat('sekat_atas', -3.45, { zBawah: 2.2, zAtas: 3.84 });
  K.kokpit({ x: .48, y: -4.25, z: 2.6, lantai: 2.26, panel: [-5.2, 2.5, 2.84, 1.5], gaya: 'jarum', kursi: 'polos', konsol: false });
  const B = [...deret(-1.0, 3.9, 6).map(y => [.86, y, -90]), ...deret(-1.0, 3.9, 6).map(y => [-.86, y, 90])]; K.bangku('bangku', B.map(([x, y, a]) => [x, y, .96, a]), { h: .42 }); B.forEach(([x, y, a], i) => K.duduk(x, y, 1.4, a, `pasukan ${i + 1}`, .42));
  punggung(K, [[-2.9, .3, 3.4, 3.66, 2.6], [-1.8, .62, 3.4, 4.2, 2.6], [.2, .72, 3.4, 4.36, 2.8], [2.2, .6, 3.4, 4.14, 2.6], [4.6, .2, 3.3, 3.6, 2.4]], [.6, 3.6]);
  DUA.forEach(([s, n]) => {
    const x = s * 3.0, z = 2.86;
    K.tutup(`nasel_${n}`, bubutY(maju([[0, -2.3], [.5, -2.3], [.56, -2.42], [.68, -2.42], [.84, -2.1], [.95, -1.3], [.95, .2], [.82, 1.5], [.5, 2.6], [.2, 3.1], [0, 3.15]]), x, 0, z, 30)); K.add(`nasel_mulut_${n}`, silinder(.52, .05, x, -2.31, z, 'y', 26), HITAM); K.add(`nasel_naf_${n}`, bubutY(maju([[0, -2.62], [.12, -2.56], [.2, -2.4], [.2, -2.3], [0, -2.3]]), x, 0, z, 18), K.G);
    K.ulang(`nasel_silinder_${n}`, kotak(.09, .06, .24, 0, 0, .34), deret(0, 320, 9).map(() => [x, -2.35, z]), K.D, deret(0, 320, 9).map(a => [0, a, 0]));
    K.add(`nasel_garis_${n}`, gab([-1.3, .2].map(y => `${bubutY(maju([[.94, y - .012], [.958, y - .012], [.958, y + .012], [.94, y + .012], [.94, y - .012]]), x, 0, z, 30)}`)), K.GR || HITAM);
    K.add(`sayap_${n}`, sayap(s, [[.9, -1.1, 2.5, 3.1, .15, 0], [2.6, -1.0, 2.2, 2.95, .16, 0]]), K.A); K.knalpot(`knalpot_${n}`, s * 3.72, .9, 2.5, .17, .7, { yaw: 24 }); K.knalpot(`knalpotb_${n}`, s * 2.3, .9, 2.4, .15, .6, { yaw: 12 });
    K.roda(`roda_${n}`, x, -.5, .54, .28, { roda: 2, batang: [[[x, .7, 2.2]], [[s * 1.15, -.5, 1.1]]], r: .075, peredam: [[x, -.5, .62], [x, -.5, 2.1]] });
  });
  K.rodaTegak('roda_ekor', 0, 9.6, 2.24, .28, .16, { roda: 2, r: .055 });
  stabil(K, [[.1, 11.0, 1.1, 2.92, .11, 0], [2.0, 11.35, .75, 3.0, .1, 0]]);
  ekor(K, { S: [[2.5, 11.4, 1.9, 0, .13], [3.3, 12.2, 1.4, 0, .14], [4.75, 13.2, .9, 0, .13], [4.9, 13.32, .7, 0, .1]], r: [13.5, 4.4, 2.285, 4], s: 1, x: .4, lebar: .3, a0: 0, kr: .2 });
  K.rotor('rotor', [0, 0, 5.15], 10.975, 5, { a0: -82, lebar: .56, tiang: 4.2, kulai: .036, akar: .14 });
  pernik(K, lam, { pitot: [.5, -4.6, .45], wiper: [-5.5, -5.1, .28], suar: [6.0, 3.4], nav: [1.2, 1.0, 1.5], antena: [[0, 7.8, 3.22], [0, 7.6, 1.68, -1]], kawat: [[3.4, 3.3], [6.5, 3.2], [9.8, 3.05]] });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-21.mjs', ASET);
