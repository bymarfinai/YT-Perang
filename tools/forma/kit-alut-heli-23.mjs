// Kit alutsista: helikopter gelombang 2, Inggris, Eropa, Turki, India, Korea, Indonesia. Alat: kit-alut-heli-20-alat.mjs.
import { tulis } from './alat-perang.mjs';
import {
  Lambung, JX, JY, JZ, segi, ukur, gab, isiKabin, landai, gantungan, badan, sirip, sayap, prismaX, kotak, silinder, bubut, bubutY, pipa, bola, deret, lengkung, DUA, CAT, P,
  ALU, HITAM, KANVAS, KROM, LENSA, KUNING, BESI,
  PERINTIS, ANGKUT, BERAT, LAUT, SERANG, INTAI, buatAset, bundar, berhadapan, tiru, buang, loreng, naikkan, punggung, mesin, stabil, ekor, pernik, tangki, sponson,
} from './kit-alut-heli-20-alat.mjs';
import './kit-alut-heli-2.mjs';
import './kit-alut-heli-4.mjs';
import './kit-alut-heli-5.mjs';
import './kit-alut-heli-11.mjs';
import { ukurRotor } from './kit-alut-heli-10.mjs';
/** profil putar yang ditulis dengan −y = depan, dibalik untuk bubutY (di sana + = depan) */
const maju = p => p.map(([r, y]) => [r, -y]).reverse();
const ASET = {};
export const DATA = {};
const aset = buatAset(ASET, DATA);

/* ---------- Whirlwind HAR.10 ---------- badan 12,71, rotor Ø 16,15 (3 bilah), tinggi 4,75. Ciri: kokpit duduk TINGGI di atas kabin, hidung turbin PANJANG menyorong ke depan-bawah, empat roda, ekor lurus tipis; cat kuning penyelamat. */
aset('heli-penyelamat-hidung-turbin-61', { nama: 'Helikopter penyelamat hidung turbin 1961', kelompok: LAUT, acuan: 'Westland Whirlwind HAR.10', tahun: 1961, ukuran: ukur({ D: 16.15, n: 3, a0: -75, badan: [-4.25, 8.46], T: 4.75 }) }, { cat: '#d9a62e', cat2: '#3c4245', garis: '#8f6c1c', kabin: '#5a6048' }, K => {
  const lam = new Lambung([[-4.15, .3, 1.02, 1.56, 2.3], [-3.6, .56, .74, 1.84, 2.5], [-2.8, .76, .54, 2.02, 2.8], [-2.0, .85, .44, 2.34, 3], [-1.5, .87, .42, 3.02, 3.2], [-1.05, .87, .42, 3.4, 3.4], [-.3, .87, .42, 3.46, 3.6], [1.3, .87, .42, 3.36, 3.6], [1.9, .76, .54, 2.86, 3], [2.9, .5, 1.16, 2.36, 2.5], [5, .3, 1.5, 2.16, 2.2], [7.6, .15, 1.76, 2.12, 2.1]], { hidung: [.5, 1.28, 2.2, .2], n: 3, seg: 26 }), pt = [[-.95, .62], [.55, .62], [.55, 1.82], [-.95, 1.82]];
  K.kulitUtama(lam, { t: .04, ruang: [-1.75, 1.45], dasar: .52, langit: 3.38, kaca: [JY([[.05, 2.5], [.72, 2.48], [.66, 3.1], [.05, 3.2]], [-4.0, -1.0], { dua: true, r: .04 }), JX([[-1.5, 2.46], [-.98, 2.42], [-.98, 3.2], [-1.22, 3.1]], [.5, 5], { r: .04 }), JX(segi(-.9, 2.42, -.35, 3.18), [.5, 5], { r: .05 }), JX(segi(.8, 1.15, 1.2, 1.6), [.4, 5], { r: .07 })], bukaan: [JX(pt, [.4, 5], { sisi: -1 })], garis: { cincin: [-2.9, -2.0, 1.55, 3.0, 4.4, 6.0], pintu: [JX(segi(-3.4, .95, -2.4, 1.7), [.2, 5], { r: .08 })] } });
  K.pintuGeser(pt, 1.56, { sisi: [-1], jendela: [segi(-.7, 1.05, .25, 1.6)] });
  K.lantai(.58, [-1.7, 1.42]); K.lantai(1.86, [-1.65, .1], { nama: 'lantai_kokpit' }); K.sekat('sekat_belakang', 1.42, { zBawah: .52, zAtas: 3.34 }); K.sekat('sekat_atas', .12, { zBawah: 1.84, zAtas: 3.4 });
  K.kokpit({ x: .4, y: -.52, z: 2.22, lantai: 1.9, panel: [-1.12, 2.12, 2.46, 1.1], gaya: 'jarum', kursi: 'polos', konsol: false }); K.bangku('bangku', [[-.42, 1.05, .6, 0], [.06, 1.05, .6, 0], [.52, 1.05, .6, 0]], { h: .4 }); [-.42, .06, .52].forEach((x, i) => K.duduk(x, 1.05, 1.02, 0, `penyelamat ${i + 1}`, .4));
  K.add('punggung', gab([new Lambung([[-.7, .2, 3.3, 3.5, 2.6], [-.3, .42, 3.3, 3.72, 2.8], [.6, .42, 3.3, 3.7, 2.8], [1.6, .18, 3.0, 3.36, 2.4]], { hidung: [.2, 3.4], seg: 18 }).loft()]), K.A);
  K.kisi('kisi_hidung', DUA.map(([s]) => [s * .74, -2.55, 1.62]), .03, .5, { n: 7 }); K.add('isap_hidung', gab(DUA.map(([s]) => kotak(.26, .05, .2, s * .3, -3.82, 1.62, .03, [-28, 0, 0]))), HITAM); K.knalpot('knalpot', .82, -2.1, 1.2, .16, .45, { yaw: 60 });
  DUA.forEach(([s, n]) => { K.roda(`roda_${n}`, s * 1.68, .75, .32, .19, { s, batang: [[[s * .8, .3, .7]], [[s * .8, 1.2, .7]]], r: .045, peredam: [[s * 1.62, .75, .4], [s * .86, .75, 1.7]] }); K.roda(`rodad_${n}`, s * .72, -2.6, .24, .14, { s, batang: [[[s * .62, -2.3, .85]], [[s * .62, -2.8, .95]]], r: .036 }); });
  stabil(K, [[.12, 5.9, .8, 1.98, .1, 0], [1.25, 6.1, .55, 1.62, .1, 0]]);
  ekor(K, { S: [[1.9, 6.7, 1.1, 0, .12], [2.7, 7.25, .7, 0, .12], [3.1, 7.45, .5, 0, .1]], r: [7.75, 2.95, 1.34, 2], s: 1, x: .26, lebar: .2, a0: 30, bumper: [[0, 6.4, 1.6], [0, 7.2, .9], [0, 7.8, .82]] });
  K.rotor('rotor', [0, 0, 4.5], 8.075, 3, { a0: -75, lebar: .42, tiang: 3.62, kulai: .036, akar: .13 });
  K.add('derek', gab([pipa([[-.8, -.2, 3.0], [-1.1, -.2, 3.22], [-1.55, -.2, 3.2]], .045), silinder(.08, .24, -1.25, -.2, 3.12, 'y', 14), pipa([[-1.52, -.2, 3.18], [-1.52, -.2, 1.5]], .008), pipa([[-1.52, -.32, 1.5], [-1.52, -.2, 1.36], [-1.52, -.08, 1.5]], .018)]), K.G);
  pernik(K, lam, { pitot: [.3, -3.2, .35], suar: [2.3, 2.62], nav: [.87, 1.0, 2.2], antena: [[0, 4.6, 2.18]], kawat: [[3.0, 2.2], [4.4, 2.05], [5.8, 2.05]] });
});

/* ---------- Belvedere ---------- badan 16,56, dua rotor Ø 14,91 (4 bilah), panjang seluruhnya 27,36, tinggi 5,26. Ciri: badan PIPA panjang lurus di kaki depan yang tinggi (perut menganga untuk muatan gantung), menara mesin tegak di kedua ujung, sayap ekor patah ke BAWAH. */
aset('heli-angkut-pipa-ganda-61', { nama: 'Helikopter angkut pipa rotor ganda 1961', kelompok: BERAT, acuan: 'Bristol Belvedere HC.1', tahun: 1961, ukuran: ukurRotor([[0, 0, 7.455, 4, 0], [0, 12.45, 7.455, 4, 0]], [-1.95, 14.61], 5.26) }, { cat: '#8c7a52', cat2: '#55573a', garis: '#5e5236', kabin: '#5a6048' }, K => {
  const lam = new Lambung([[-1.9, .46, 1.36, 2.2, 2.3], [-1.5, .74, 1.14, 2.62, 2.4], [-.8, .92, 1.0, 2.96, 2.7], [.2, .96, .95, 3.08, 3], [9.6, .96, .95, 3.0, 3], [11.0, .9, 1.18, 3.0, 2.8], [12.6, .72, 1.66, 3.06, 2.5], [14.0, .4, 2.2, 3.0, 2.3], [14.5, .2, 2.4, 2.9, 2.2]], { hidung: [.45, 1.76, 2.2, .1], n: 3, seg: 26 }), pt = [[3.0, 1.12], [4.3, 1.12], [4.3, 2.6], [3.0, 2.6]];
  K.kulitUtama(lam, { t: .04, ruang: [-1.7, 9.8], dasar: 1.05, langit: 2.96, loreng: [[K.B, K.gumpal(21, [-1, 14], [1, 3], 7, 1.0)]], kaca: [JY([[.04, 1.92], [.62, 1.9], [.66, 2.5], [.04, 2.66]], [-2.6, -.6], { dua: true, r: .05 }), JY([[.04, 1.44], [.4, 1.46], [.5, 1.8], [.04, 1.8]], [-2.6, -1.2], { dua: true, r: .05 }), JX(segi(-1.12, 1.8, -.2, 2.6), [.5, 5], { r: .08 }), ...deret(2.0, 9.0, 6).filter(y => y < 2.9 || y > 4.4).map(y => bundar(y, 2.15, .17))], bukaan: [JX(pt, [.5, 5], { sisi: 1 })], garis: { cincin: [9.95, 11.2, 12.6], pintu: [JX(segi(-.1, 1.15, .7, 2.6), [.4, 5], { sisi: -1 })] } });
  K.pintuGeser(pt, 1.4, { sisi: [1], jendela: [segi(3.35, 1.85, 3.95, 2.35)] });
  isiKabin(K, { y: [-1.6, 9.76], z: 1.1, langit: 2.96, t: .04, sekatTengah: [.95, 2.96, [.75, 1.6, 1.1]], kok: { x: .43, y: -.4, z: 1.54, panel: [-1.2, 1.42, 1.78, 1.2], gaya: 'jarum', kursi: 'polos' }, bangku: [...deret(1.6, 9.0, 9).map(y => [-.68, y, 90]), ...deret(5.0, 9.0, 5).map(y => [.68, y, -90])] });
  const menara = (nm, y0, z0, zt, L, w) => K.tutup(nm, new Lambung([[y0 - L * .42, w * .5, z0, z0 + (zt - z0) * .55, 2.6], [y0 - L * .28, w * .9, z0, zt - .12, 2.8], [y0, w, z0, zt, 3], [y0 + L * .3, w * .85, z0, zt - .15, 2.8], [y0 + L * .58, w * .35, z0, z0 + (zt - z0) * .4, 2.4]], { hidung: [.12, z0 + (zt - z0) * .3, 2.2, .3], seg: 20 }).loft());
  menara('menara_depan', .1, 2.85, 3.72, 2.6, .52); menara('menara_belakang', 12.45, 2.7, 4.72, 2.4, .5);
  DUA.forEach(([s, n]) => {
    K.kisi(`kisi_${n}`, [[s * .5, .1, 3.3], [s * .48, 12.35, 3.7]], .02, .42, { n: 7 }); K.add(`pipa_buang_${n}`, gab([pipa([[s * .4, .7, 3.2], [s * .62, .85, 3.24]], .11), pipa([[s * .35, 13.0, 3.5], [s * .6, 13.15, 3.54]], .11)]), HITAM);
    K.add(`stabil_${n}`, sayap(s, [[.4, 12.0, 1.5, 2.72, .11, 0], [2.9, 12.35, 1.05, 1.62, .1, 0]]), K.A);
    K.roda(`rodad_${n}`, s * 1.75, .9, .36, .2, { s, batang: [[[s * .85, .3, 1.15]], [[s * .85, 1.5, 1.15]]], r: .055, peredam: [[s * 1.7, .9, .46], [s * .95, .9, 2.4]] });
    K.roda(`rodab_${n}`, s * 1.55, 9.0, .32, .18, { s, batang: [[[s * .85, 8.4, 1.15]], [[s * .85, 9.6, 1.15]]], r: .05, peredam: [[s * 1.5, 9.0, .42], [s * .95, 9.0, 2.1]] });
  });
  K.rotor('rotor', [0, 0, 4.1], 7.455, 4, { a0: 0, lebar: .42, tiang: 3.6, kulai: .03, akar: .12 }); K.rotor('rotorb', [0, 12.45, 5.05], 7.455, 4, { a0: 0, arah: -1, lebar: .42, tiang: 4.6, kulai: .03, akar: .12 });
  K.add('kait_beban', `${kotak(.2, .4, .12, 0, 5.6, .93, .03)} | add(${pipa([[0, 5.6, .9], [0, 5.5, .72], [0, 5.65, .66], [0, 5.72, .76]], .03)})`, BESI);
  pernik(K, lam, { pitot: [.3, -1.5, .35], suar: [8.0, 3.0], nav: [.96, 2.0, 1.9], wiper: [-1.62, -1.25, .25], kawat: [[2.4, 2.5], [5, 2.5], [8, 2.5]] });
});

/* ---------- Scout AH.1 ---------- badan 9,25, rotor Ø 9,83 (4 bilah), tinggi 2,72 di kepala rotor (3,4 di ujung rotor ekor). Badan sama dengan Wasp di stok; ciri: SKI pengganti empat roda, stabilo mendatar di bawah batang ekor, empat rudal kawat di rak samping, loreng hijau-hitam. */
aset('heli-serbu-mungil-ski-63', { nama: 'Helikopter serbu mungil berski 1963', kelompok: INTAI, acuan: 'Westland Scout AH.1 (tinggi sampai ujung rotor ekor)', tahun: 1963, ukuran: ukur({ D: 9.83, n: 4, a0: 18, badan: [-2.6, 6.64], T: 3.4 }) }, { cat: '#5b6440', cat2: '#2e302b', garis: '#3a4029', kabin: '#5b655c' }, K => {
  tiru(K, 'heli-kapal-mungil-63', { buang: /^(rodad_|rodab_|kakid_|kakib_|stabil|torpedo)/ }); loreng(K, CAT('#2e302b', .7), gab(K.gumpal(17, [-2, 5.5], [.8, 2.2], 5, .62)));
  naikkan(K, -.14); K.ski({ x: 1.0, y0: -2.2, y1: 1.3, kaki: [-1.15, .75], zBadan: .64, xBadan: .5, r: .038, naik: .24 });
  stabil(K, [[.0, 4.6, .55, 1.44, .1, 0], [.95, 4.66, .42, 1.44, .1, 0]]);
  K.add('rak', gab([-.35, .35].map(y => pipa([[-1.5, y, .7], [1.5, y, .7]], .03))), K.G);
  DUA.forEach(([s, n]) => { K.ulang(`rudal_${n}`, bubutY(maju([[0, -.62], [.05, -.52], [.082, -.38], [.082, .56], [0, .58]]), 0, 0, 0, 16), [[s * 1.18, 0, .58], [s * 1.46, 0, .58]], CAT('#8b7f4e', .55)); K.ulang(`rudal_sirip_${n}`, gab([kotak(.44, .34, .012, 0, .36, 0, 0, [0, 45, 0]), kotak(.44, .34, .012, 0, .36, 0, 0, [0, -45, 0])]), [[s * 1.18, 0, .58], [s * 1.46, 0, .58]].slice(1), K.G); K.ulang(`rudal_gantung_${n}`, kotak(.05, .8, .06, 0, 0, 0), [[s * 1.18, 0, .67], [s * 1.46, 0, .67]], K.G); });
});

/* ---------- A109 ---------- badan 10,71, rotor Ø 11 (4 bilah), tinggi 3,5. Ciri: hidung panjang LANCIP seperti jet, badan ramping, roda lipat tiga titik, sirip ekor atas-bawah, dua pipa buang di samping; versi militer ber-roket. */
aset('heli-ringan-hidung-jet-76', { nama: 'Helikopter ringan hidung jet 1976', kelompok: INTAI, acuan: 'Agusta A109', tahun: 1976, ukuran: ukur({ D: 11, n: 4, a0: 18, badan: [-3.7, 7.01], T: 3.5 }) }, { cat: '#59624b', cat2: '#48503b', garis: '#373e2d', kabin: '#3a3d36' }, K => {
  const lam = new Lambung([[-3.62, .16, .98, 1.2, 2.1], [-3.1, .42, .78, 1.42, 2.2], [-2.4, .62, .64, 1.66, 2.4], [-1.7, .76, .56, 2.04, 2.7], [-1.0, .8, .53, 2.24, 2.9], [1.0, .8, .53, 2.24, 3], [1.9, .62, .74, 2.18, 2.7], [2.9, .36, 1.08, 2.0, 2.3], [6.6, .14, 1.5, 1.82, 2.1]], { hidung: [.8, 1.06, 2.1] });
  const pd = [[-.7, .64], [.5, .62], [.5, 2.02], [-.7, 2.02]];
  K.kulitUtama(lam, { t: .035, ruang: [-2.7, 1.1], dasar: .55, langit: 2.18, loreng: [[CAT('#83795a', .65), K.gumpal(9, [-3, 6], [.7, 2.1], 5, .62)]], kaca: [JY([[.03, 1.22], [.54, 1.18], [.6, 1.82], [.46, 2.02], [.03, 2.06]], [-3.4, -1.45], { dua: true, r: .05 }), JX([[-1.9, 1.1], [-.86, 1.06], [-.86, 1.96], [-1.42, 1.94]], [.42, 5], { r: .07 }), JX(segi(-.52, 1.12, .34, 1.92), [.42, 5], { r: .1 })], garis: { cincin: [-2.6, 2.1, 3.3, 4.6], pintu: [JX([[-2.0, .7], [-.78, .62], [-.78, 2.06], [-1.5, 2.04]], [.3, 5]), JX(pd, [.3, 5])] } });
  isiKabin(K, { y: [-2.3, 1.08], z: .59, langit: 2.18, t: .035, kok: { x: .38, y: -1.2, z: .92, panel: [-1.95, .84, 1.24, .95], gaya: 'jarum', kursi: 'polos', konsol: false }, bangku: [[-.48, .62, 0], [0, .62, 0], [.48, .62, 0]], h: .34 });
  punggung(K, [[-1.2, .3, 2.16, 2.36, 2.6], [-.4, .5, 2.16, 2.68, 2.8], [1.2, .52, 2.14, 2.7, 2.8], [2.4, .34, 2.0, 2.44, 2.5], [3.2, .14, 1.92, 2.12, 2.3]], [.5, 2.28]);
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.03, .36, .2, s * .51, .1, 2.42, .03), HITAM); K.knalpot(`knalpot_${n}`, s * .42, 1.8, 2.36, .13, .45, { yaw: 58 }); K.kisi(`kisi_${n}`, [[s * .525, .9, 2.42]], .012, .22, { n: 6 }); K.roda(`roda_${n}`, s * 1.15, .95, .22, .14, { s, batang: [[[s * .7, .6, .68]], [[s * .7, 1.25, .72]]], r: .04, peredam: [[s * 1.12, .95, .28], [s * .74, .95, 1.1]] }); });
  K.rodaTegak('roda_hidung', 0, -2.6, .68, .17, .11, { roda: 1, s: 0, r: .036 });
  stabil(K, [[.1, 4.7, .6, 1.72, .1, 0], [1.4, 4.85, .42, 1.72, .1, 0]]);
  ekor(K, { S: [[1.7, 5.6, 1.1, 0, .12], [2.6, 6.45, .6, 0, .12], [3.05, 6.75, .38, 0, .1]], bawah: [[.7, 6.3, .36, 0, .1], [1.6, 5.8, .8, 0, .12]], r: [6.6, 1.92, 1.0, 2], s: 1, x: .22, lebar: .2, a0: 40, kr: .09 });
  K.rotor('rotor', [0, 0, 3.24], 5.5, 4, { a0: 18, lebar: .33, tiang: 2.66, kulai: .034 }); gantungan(K, .7, 1.4, .05, .98, 'roket7');
  pernik(K, lam, { pitot: [.2, -3.0, .35], suar: [2.6, 2.4], nav: [1.4, 4.95, 1.72], antena: [[0, 3.8, 1.94], [0, 3.6, 1.18, -1]], wiper: [-2.35, -1.95, .2] });
});

/* ---------- A129 ---------- badan 12,28, rotor Ø 11,9 (4 bilah), tinggi 3,35. Kokpit dan badan depan sama dengan T129 di stok, batang ekor 1 m lebih pendek; ciri: EMPAT bilah, TANPA meriam dagu, bidik kotak bundar di ujung hidung, delapan tabung rudal di ujung sayap, loreng Italia. */
aset('heli-serang-tanpa-meriam-90', { nama: 'Helikopter serang tanpa meriam dagu 1990', kelompok: SERANG, acuan: 'Agusta A129A Mangusta', tahun: 1990, ukuran: ukur({ D: 11.9, n: 4, a0: 18, badan: [-4.2, 8.25], T: 3.35, c: .06 }) }, { cat: '#5b6146', cat2: '#4b513a', garis: '#393e2b', kabin: '#34362f' }, K => {
  tiru(K, 'heli-serang-berundak-14', { buang: /^(r_rotor|tiang_rotor|r_menara|r_laras|mata_|r_mata|luar_|dalam_|badan)/ });
  // batang ekor 1 m lebih pendek daripada turunannya: kulit baru + benda ekor digeser maju
  const geserEkor = -1.0; K.isi.forEach(q => { if (!/^(sirip|sirip_bawah|ekor_kotak|r_ekor_|roda_ekor_|stabil_|antena0|suar$)/.test(q.nama || '')) return; if (q.titik) q.titik = q.titik.map(([x, y, z]) => [x, y + geserEkor, z]); else q.bentuk += ` | move(0,${geserEkor},0)`; }); K.poros.ekor = [K.poros.ekor[0], K.poros.ekor[1], +(K.poros.ekor[2] - geserEkor).toFixed(3)];
  const lam = new Lambung([[-4.1, .26, .95, 1.42, 3], [-3.6, .36, .78, 1.55, 3.4], [-2.6, .44, .68, 1.7, 3.8], [-1.4, .47, .64, 1.95, 3.8], [-.3, .5, .64, 2.28, 3.6], [1.0, .5, .7, 2.32, 3.4], [2.1, .38, .95, 2.04, 3], [3.3, .24, 1.2, 1.78, 2.6], [5.9, .15, 1.42, 1.76, 2.4], [7.2, .1, 1.52, 1.78, 2.4]], { hidung: [.35, 1.2, 2.2, .3] }), kan = new Lambung([[-3.75, .25, .9, 1.52, 5], [-3.3, .38, .8, 1.98, 6], [-2.35, .42, .78, 2.12, 6], [-2.18, .42, .78, 2.18, 6], [-1.7, .43, .78, 2.56, 6], [-.85, .43, .78, 2.6, 6], [-.35, .38, .85, 2.4, 6]], { n: 1, seg: 28 });
  K.kulitUtama(lam, { nama: 'kulit', kurang: [kan.bak()], bak: [-3.8, -.3], loreng: [[CAT('#7d6d4c', .65), K.gumpal(6, [-3.6, 6.8], [.7, 2.2], 5, .7)]], garis: { cincin: [1.3, 2.4, 3.6, 4.8, 6.0], pintu: [JX(segi(.2, .9, .9, 1.5), [.2, 3], { r: .04 }), JX(segi(-1.35, .8, -.6, 1.4), [.1, 3], { r: .04 })] } });
  K.add('bidik', bubutY(maju([[0, -.34], [.15, -.34], [.22, -.24], [.22, .14], [.15, .26], [0, .28]]), 0, -4.02, 1.12, 22), K.G); K.add('bidik_kaca', silinder(.11, .03, 0, -4.36, 1.12, 'y', 18), LENSA); K.add('perut', new Lambung([[-3.6, .14, .6, .84, 2.4], [-3.2, .26, .54, .9, 2.6], [-2.4, .26, .54, .9, 2.6], [-1.9, .12, .62, .86, 2.4]], { seg: 16 }).loft(), K.B);
  DUA.forEach(([s, n]) => { K.muat(`dalam_${n}`, s * 1.02, .5, 1.5, 'roket7', { h: .18 }); K.muat(`luar_${n}`, s * 1.68, .5, 1.52, 'tabung4', { h: .16 }); });
  K.rotor('rotor', [0, 0, 3.08], 5.95, 4, { a0: 18, lebar: .4, tiang: 2.5, hub: 'karet', kulai: .03 });
});

/* ---------- AW159 ---------- badan ±13,3, rotor Ø 12,8 (4 bilah dayung), tinggi 3,73. Kabin sekelas Lynx di stok; ciri: stabilo KEMBAR rendah di pangkal sirip dengan pelat ujung tegak, bola kamera di hidung + kubah radar pipih di dagu, tabung rudal kecil lima-lima di sayap pendek. */
aset('heli-laut-stabilo-kembar-14', { nama: 'Helikopter laut stabilo kembar 2014', kelompok: LAUT, acuan: 'AgustaWestland AW159 Wildcat HMA2', tahun: 2014, ukuran: ukur({ D: 12.8, n: 4, a0: 18, badan: [-4.55, 8.75], T: 3.73 }) }, { cat: '#6c757c', cat2: '#565f66', garis: '#434a50', kabin: '#34383b' }, K => {
  tiru(K, 'heli-laut-bilah-dayung-88', { buang: /^(radom|rudal_|palang_|sirip|stabil|ekor_kotak|r_ekor|mata_|r_mata|knalpot_|derek)/ });
  K.add('radom', `${bubut([[0, 0], [.4, .02], [.54, .1], [.54, .24], [.44, .34], [0, .36]], 28)} | move(0,-3.1,.27)`, K.B); K.mata('mata', 0, -4.0, .86, .2, { gantung: 0 }); K.add('mata_leher', silinder(.12, .3, 0, -3.86, .92, 'y', 16), K.G);
  DUA.forEach(([s, n]) => {
    K.knalpot(`knalpot_${n}`, s * .46, 2.05, 2.42, .2, .7, { yaw: 40, naik: 14 }); K.add(`stabil_${n}`, sayap(s, [[.12, 6.5, .75, 1.74, .11, 0], [1.6, 6.65, .55, 1.74, .1, 0]]), K.A); K.add(`sirip_ujung_${n}`, sirip([[1.45, 6.85, .42, s * 1.62, .08], [1.8, 6.65, .62, s * 1.62, .08], [2.35, 6.95, .4, s * 1.62, .08]]), K.B);
    K.add(`sayap_${n}`, sayap(s, [[.8, -.5, .7, .92, .16, 0], [1.7, -.42, .55, .98, .13, 0]]), K.A); K.muat(`muat_${n}`, s * 1.6, -.1, .94, 'tabung4', { h: .1 });
  });
  ekor(K, { S: [[1.5, 6.7, 1.45, 0, .16], [2.3, 7.35, 1.05, 0, .15], [3.3, 7.9, .7, 0, .13], [3.4, 7.98, .52, 0, .1]], r: [7.85, 2.55, 1.18, 4], s: 1, lebar: .19, a0: 25, kr: .13 });
  K.suarPanas('suar_panas', [[.3, 5.0, 1.6], [-.3, 5.0, 1.6]]);
  K.add('derek', gab([pipa([[-.85, -.5, 2.1], [-1.0, -.5, 2.36], [-1.36, -.5, 2.36]], .035), silinder(.07, .24, -1.15, -.5, 2.27, 'y', 14), pipa([[-1.33, -.5, 2.36], [-1.33, -.5, 1.7]], .007)]), K.G);
});

/* ---------- AW149 ---------- badan ±14,6, rotor Ø 14,6 (5 bilah), tinggi 5,07. Ciri: badan gemuk panjang dengan TIGA jendela besar tiap sisi, pintu geser selebar kabin, tonjolan roda pendek di belakang, hidung tumpul menurun; angkut serbu baru Polandia. */
aset('heli-serbu-tiga-jendela-14', { nama: 'Helikopter serbu tiga jendela 2014', kelompok: ANGKUT, acuan: 'Leonardo AW149 (panjang badan perkiraan)', tahun: 2014, ukuran: ukur({ D: 14.6, n: 5, a0: -82, badan: [-5.1, 9.6], T: 5.07 }) }, { cat: '#5f6750', cat2: '#4c5340', garis: '#3a4030', kabin: '#393d36' }, K => {
  const lam = new Lambung([[-4.95, .42, .84, 1.3, 2.3], [-4.4, .78, .62, 1.66, 2.5], [-3.6, 1.06, .5, 2.16, 2.8], [-2.8, 1.18, .46, 2.52, 3.2], [2.2, 1.18, .46, 2.54, 3.6], [3.2, 1.0, .72, 2.5, 3], [4.4, .58, 1.2, 2.36, 2.5], [7.2, .29, 1.66, 2.22, 2.2], [8.2, .2, 1.78, 2.2, 2.2]], { hidung: [.55, 1.04, 2.2, .2] }), pt = [[-1.7, .62], [.0, .62], [.0, 2.2], [-1.7, 2.2]];
  K.kulitUtama(lam, { ruang: [-4.3, 2.6], dasar: .52, langit: 2.44, kaca: [JY([[.05, 1.32], [.9, 1.26], [.94, 2.02], [.72, 2.26], [.05, 2.3]], [-4.7, -2.7], { dua: true, r: .05 }), JX([[-3.6, 1.18], [-1.95, 1.12], [-1.95, 2.18], [-2.85, 2.18]], [.6, 5], { r: .07 }), JX(segi(.25, 1.2, 1.0, 2.08), [.6, 5], { r: .1 }), JX(segi(1.2, 1.2, 1.85, 2.08), [.6, 5], { r: .1 })], bukaan: [JX(pt, [.6, 5])], garis: { cincin: [2.75, 3.8, 5.2, 6.6], pintu: [JX([[-3.75, .72], [-1.8, .6], [-1.8, 2.28], [-2.96, 2.28]], [.4, 5])] } });
  K.pintuGeser(pt, 1.82, { jendela: [segi(-1.5, 1.2, -.9, 2.06), segi(-.72, 1.2, -.18, 2.06)] });
  isiKabin(K, { y: [-4.1, 2.58], z: .56, langit: 2.44, kok: { x: .52, y: -2.65, z: 1.0, panel: [-3.45, .92, 1.36, 1.45], atas: [-2.55, 2.34] }, bangku: [-.75, -.25, .25, .75].flatMap(x => [[x, 2.0, 0], [x, .55, 180]]) });
  punggung(K, [[-2.2, .48, 2.4, 2.72, 2.6], [-1.1, .78, 2.4, 3.2, 2.8], [1.8, .8, 2.4, 3.22, 2.8], [3.6, .52, 2.3, 2.94, 2.6], [5.0, .22, 2.1, 2.5, 2.4]], [.7, 2.62]);
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.05, .56, .32, s * .78, -.2, 2.84, .06), HITAM); K.kisi(`kisi_${n}`, [[s * .8, 1.2, 2.84]], .012, .3, { n: 7 }); K.knalpot(`knalpot_${n}`, s * .56, 2.9, 2.9, .19, .7, { yaw: 30, naik: 18 }); });
  sponson(K, { x: 1.24, st: [[1.0, .1, .7, 1.0, 2.4], [1.6, .32, .48, 1.2, 2.6], [2.9, .32, .52, 1.18, 2.6], [3.9, .06, .84, 1.04, 2.2]], roda: [1.6, 2.35, .31, .2] });
  K.rodaTegak('roda_hidung', 0, -3.7, .62, .22, .14, { roda: 2, r: .046 }); stabil(K, [[.16, 6.4, .85, 2.0, .11, 0], [1.85, 6.5, .65, 2.0, .1, 0]]);
  ekor(K, { S: [[1.9, 7.2, 1.8, 0, .13], [2.6, 7.85, 1.3, 0, .14], [4.2, 8.7, .82, 0, .13], [4.34, 8.8, .6, 0, .1]], bawah: [[1.25, 7.9, .45, 0, .1], [1.9, 7.4, 1.0, 0, .13]], r: [8.65, 3.65, 1.42, 4], s: -1, x: .32, lebar: .21, a0: 0, kr: .14 });
  K.rotor('rotor', [0, 0, 3.86], 7.3, 5, { a0: -82, lebar: .42, tiang: 3.15, hub: 'karet', ujung: 'lancip', kulai: .032, ujungBahan: null, strip: .95 });
  K.mata('mata', 0, -4.4, .52, .19, { gantung: 1 }); K.senapanPintu('senapan', 1, 1.06, -1.3, 1.24, .56); pernik(K, lam, { pitot: [.5, -4.0, .4], wiper: [-3.95, -3.35, .3], suar: [3.0, 3.06], nav: [1.52, 2.0, .95], antena: [[0, 5.6, 2.32], [0, 5.0, 1.36, -1]] }); K.suarPanas('suar_panas', [[.42, 5.4, 1.85], [-.42, 5.4, 1.85]]);
});

/* ---------- LAH ---------- badan ±12,7 (panjang 14,3), rotor Ø 12,6 (5 bilah), tinggi 4,3. Ciri: badan heli angkut ringan bersirip KIPAS EKOR besar, tetapi di dagu ada menara meriam tiga laras 20 mm + bola bidik di ujung hidung, sayap pendek penuh roket dan rudal. */
aset('heli-serang-ringan-korea-24', { nama: 'Helikopter serang ringan Korea 2024', kelompok: SERANG, acuan: 'KAI LAH Miron (turunan H155; rotor perkiraan)', tahun: 2024, ukuran: ukur({ D: 12.6, n: 5, a0: -82, badan: [-4.55, 8.3], T: 4.3 }) }, { cat: '#4c5a46', cat2: '#6b5b43', garis: '#303a2c', kabin: '#34382f' }, K => {
  const lam = new Lambung([[-4.3, .26, .9, 1.22, 2.1], [-3.7, .6, .7, 1.52, 2.3], [-2.9, .94, .56, 1.98, 2.6], [-2.2, 1.04, .5, 2.34, 3], [1.6, 1.04, .5, 2.36, 3.2], [2.4, .84, .7, 2.32, 2.8], [3.4, .46, 1.12, 2.12, 2.4], [6.8, .22, 1.5, 1.98, 2.2]], { hidung: [.8, 1.06, 2] }), pt = [[-1.1, .64], [.45, .64], [.45, 2.08], [-1.1, 2.08]];
  K.kulitUtama(lam, { t: .04, ruang: [-3.5, 1.7], dasar: .54, langit: 2.28, loreng: [[K.B, K.gumpal(14, [-3.8, 6.5], [.6, 2.3], 5, .8)]], kaca: [JY([[.05, 1.26], [.7, 1.2], [.78, 1.94], [.6, 2.12], [.05, 2.18]], [-4.0, -2.1], { dua: true, r: .05 }), JX([[-2.8, 1.16], [-1.35, 1.1], [-1.35, 2.06], [-2.2, 2.08]], [.45, 5]), JX(segi(.65, 1.2, 1.35, 1.98), [.45, 5], { r: .1 })], bukaan: [JX(pt, [.45, 5])], garis: { cincin: [2.1, 3.3, 4.6, 5.9], pintu: [JX([[-2.95, .7], [-1.2, .6], [-1.2, 2.16], [-2.3, 2.16]], [.35, 5])] } });
  K.pintuGeser(pt, 1.62, { jendela: [segi(-.9, 1.14, .25, 2.0)] });
  isiKabin(K, { y: [-3.3, 1.68], z: .58, langit: 2.28, t: .04, kok: { x: .47, y: -1.95, z: .96, panel: [-2.75, .9, 1.34, 1.2], atas: [-1.85, 2.18] }, bangku: [[-.7, 1.2, 0], [-.23, 1.2, 0], [.23, 1.2, 0], [.7, 1.2, 0]] });
  punggung(K, [[-1.8, .4, 2.22, 2.48, 2.6], [-.8, .68, 2.22, 2.88, 3], [1.4, .7, 2.22, 2.92, 3], [3.0, .42, 2.0, 2.56, 2.6], [4.4, .16, 1.9, 2.14, 2.4]], [.6, 2.4]);
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, kotak(.05, .5, .26, s * .68, -.1, 2.6, .05), HITAM); K.kisi(`kisi_${n}`, [[s * .7, 1.1, 2.6]], .012, .26, { n: 7 }); K.knalpot(`knalpot_${n}`, s * .42, 2.5, 2.62, .17, .6, { yaw: 26, naik: 20 });
    K.add(`sayap_${n}`, sayap(s, [[.9, -.15, .9, 1.02, .16, 0], [2.2, .0, .7, 1.06, .13, 0], [2.3, .06, .55, 1.06, .1, 0]]), K.A); K.muat(`dalam_${n}`, s * 1.5, .3, 1.0, 'roket7', { h: .14 }); K.muat(`luar_${n}`, s * 2.1, .3, 1.02, 'rudal2', { h: .12 });
    K.roda(`roda_${n}`, s * 1.35, 1.7, .27, .17, { s, batang: [[[s * .85, 1.4, .7]], [[s * .85, 2.0, .76]]], r: .048, peredam: [[s * 1.3, 1.7, .34], [s * .92, 1.7, 1.2]] });
  });
  K.rodaTegak('roda_hidung', 0, -2.35, .6, .19, .12, { roda: 2, r: .04 });
  stabil(K, [[.12, 5.7, .65, 1.72, .1, 0], [1.6, 5.8, .5, 1.72, .1, 0]]); DUA.forEach(([s, n]) => K.add(`sirip_ujung_${n}`, sirip([[1.45, 6.0, .4, s * 1.6, .07], [2.2, 5.98, .5, s * 1.6, .07]]), K.B));
  K.kipasEkor([0, 7.35, 1.95], .55, { tebal: .36, n: 10, bibir: .2, sirip: [sirip([[2.0, 6.5, 1.5, 0, .19], [2.6, 7.05, 1.1, 0, .18], [4.02, 7.7, .55, 0, .14], [4.16, 7.78, .42, 0, .1]]), sirip([[1.1, 7.15, .5, 0, .17], [1.7, 6.5, 1.2, 0, .23]])] });
  K.rotor('rotor', [0, 0, 3.48], 6.3, 5, { a0: -82, arah: -1, lebar: .38, tiang: 2.85, hub: 'karet', ujung: 'lancip', kulai: .032 });
  K.dagu(0, -3.35, .74, { jenis: 'gatling', p: 1.05, k: .9 }); K.mata('mata', 0, -4.42, 1.0, .21, { gantung: 0 }); K.add('mata_leher', silinder(.12, .36, 0, -4.2, 1.03, 'y', 16), K.G);
  pernik(K, lam, { pitot: [.45, -3.3, .4], wiper: [-3.15, -2.6, .25], suar: [2.6, 2.7], nav: [1.05, 1.5, 1.0], antena: [[0, 4.8, 2.08], [0, 4.0, 1.22, -1]] }); K.suarPanas('suar_panas', [[.34, 4.6, 1.7], [-.34, 4.6, 1.7]]);
});

/* ---------- Rudra ---------- badan ±13,9 + meriam, rotor Ø 13,2 (4 bilah), tinggi 4,98. Badan sama dengan Dhruv di stok; ciri: menara meriam 20 mm di dagu, dua bola bidik di hidung, sayap pendek berisi roket + rudal berpemandu, penyembur asap buang. */
aset('heli-serang-gunung-12', { nama: 'Helikopter bersenjata pegunungan 2012', kelompok: SERANG, acuan: 'HAL Rudra (Dhruv Mk IV)', tahun: 2012, ukuran: ukur({ D: 13.2, n: 4, a0: 18, badan: [-4.95, 9.25], T: 4.98 }) }, { cat: '#4f5a37', cat2: '#434c2f', garis: '#333a23', kabin: '#35382e' }, K => {
  tiru(K, 'heli-serbaguna-gunung-02', { buang: /^(knalpot_|sorot|jenjang_|wiper)/ }); loreng(K, CAT('#7a6c4a', .65), gab(K.gumpal(23, [-4, 7.5], [.7, 2.4], 5, .85)));
  K.dagu(0, -3.5, .74, { jenis: 'ganda', p: 1.2, k: .85 }); K.mata('mata', 0, -4.52, 1.2, .23, { gantung: 0 }); K.add('mata_leher', silinder(.13, .5, 0, -4.25, 1.22, 'y', 16), K.G); K.mata('matab', 0, -4.05, 1.86, .13, { gantung: -1 });
  DUA.forEach(([s, n]) => {
    K.add(`sayap_${n}`, sayap(s, [[.9, -.2, .95, 1.1, .16, 0], [2.35, .0, .75, 1.14, .13, 0]]), K.A); K.muat(`dalam_${n}`, s * 1.62, .3, 1.08, 'roket19', { h: .14 }); K.muat(`luar_${n}`, s * 2.22, .3, 1.1, 'rudal2', { h: .12 });
    K.knalpot(`knalpot_${n}`, s * .82, 2.3, 2.72, .24, .75, { yaw: 48, naik: 16 });
  });
  K.suarPanas('suar_panas', [[.36, 5.2, 1.95], [-.36, 5.2, 1.95]]);
});

/* ---------- T625 ---------- badan ±13,4, rotor Ø 13,2 (5 bilah), tinggi ±4,6. Ciri: hidung lancip berkaca lengkung lebar, badan mulus berjendela gelap menyambung, sirip ekor tinggi menyapu dengan rotor ekor empat bilah, roda lipat; cat abu terang-gelap. */
aset('heli-serbaguna-kaca-sambung-24', { nama: 'Helikopter serbaguna kaca sambung 2024', kelompok: ANGKUT, acuan: 'TUSAŞ T625 Gökbey (tinggi dan panjang badan perkiraan)', tahun: 2024, ukuran: ukur({ D: 13.2, n: 5, a0: -82, badan: [-4.6, 8.9], T: 4.6 }) }, { cat: '#c9ceca', cat2: '#3b464e', garis: '#8a9190', kabin: '#4a4f50' }, K => {
  const lam = new Lambung([[-4.45, .3, .92, 1.24, 2.1], [-3.8, .66, .68, 1.62, 2.2], [-3.0, .94, .54, 2.12, 2.5], [-2.2, 1.06, .48, 2.42, 2.9], [1.6, 1.06, .48, 2.44, 3.1], [2.5, .86, .74, 2.4, 2.7], [3.6, .48, 1.2, 2.24, 2.3], [6.6, .24, 1.62, 2.08, 2.2], [7.6, .16, 1.74, 2.06, 2.2]], { hidung: [.95, 1.04, 2.1], seg: 28 }), pt = [[-1.3, .62], [.2, .62], [.2, 2.12], [-1.3, 2.12]];
  K.kulitUtama(lam, { ruang: [-3.8, 1.9], dasar: .54, langit: 2.34, loreng: [[K.B, [kotak(9, 30, 1.2, 0, 2, .52, 0, [4.0, 0, 0])]]], kaca: [JY([[.04, 1.24], [.78, 1.18], [.86, 1.92], [.64, 2.16], [.04, 2.22]], [-4.1, -2.2], { dua: true, r: .06 }), JX([[-2.95, 1.12], [-1.5, 1.08], [-1.5, 2.08], [-2.35, 2.1]], [.5, 5], { r: .07 }), JX([[.38, 1.16], [1.56, 1.22], [1.4, 2.0], [.38, 2.06]], [.5, 5], { r: .12 })], bukaan: [JX(pt, [.5, 5])], garis: { cincin: [2.2, 3.4, 4.8, 6.2], pintu: [JX([[-3.1, .7], [-1.38, .6], [-1.38, 2.18], [-2.44, 2.18]], [.4, 5])] } });
  K.pintuGeser(pt, 1.62, { jendela: [segi(-1.12, 1.12, .04, 2.04)] });
  isiKabin(K, { y: [-3.6, 1.88], z: .58, langit: 2.34, kok: { x: .48, y: -2.05, z: .98, panel: [-2.85, .9, 1.34, 1.3], atas: [-1.95, 2.24] }, bangku: [-.72, -.24, .24, .72].flatMap(x => [[x, 1.35, 0], [x, .0, 180]]) });
  punggung(K, [[-1.9, .42, 2.3, 2.58, 2.6], [-.9, .7, 2.3, 3.0, 2.8], [1.5, .72, 2.3, 3.04, 2.8], [3.1, .46, 2.15, 2.74, 2.6], [4.4, .18, 2.0, 2.34, 2.4]], [.75, 2.5]);
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, kotak(.05, .5, .26, s * .7, -.15, 2.7, .05), HITAM); K.kisi(`kisi_${n}`, [[s * .72, 1.1, 2.7]], .012, .28, { n: 7 }); K.knalpot(`knalpot_${n}`, s * .48, 2.5, 2.74, .17, .55, { yaw: 24, naik: 10 }); K.roda(`roda_${n}`, s * 1.38, 1.5, .28, .18, { s, batang: [[[s * .88, 1.2, .7]], [[s * .88, 1.85, .74]]], r: .05, peredam: [[s * 1.34, 1.5, .36], [s * .97, 1.5, 1.25]] }); });
  K.rodaTegak('roda_hidung', 0, -2.9, .62, .2, .12, { roda: 2, r: .042 }); stabil(K, [[.14, 5.7, .75, 1.9, .1, 0], [1.65, 5.8, .55, 1.9, .1, 0]]); DUA.forEach(([s, n]) => K.add(`sirip_ujung_${n}`, sirip([[1.55, 6.0, .45, s * 1.66, .07], [2.4, 6.05, .4, s * 1.66, .07]]), K.B));
  ekor(K, { S: [[1.8, 6.4, 1.8, 0, .13], [2.45, 7.05, 1.3, 0, .14], [3.95, 8.0, .75, 0, .13], [4.08, 8.1, .55, 0, .1]], bawah: [[1.15, 7.2, .4, 0, .1], [1.8, 6.75, .95, 0, .13]], r: [7.95, 3.3, 1.26, 4], s: 1, lebar: .2, a0: 0, kr: .13 });
  K.rotor('rotor', [0, 0, 3.68], 6.6, 5, { a0: -82, lebar: .4, tiang: 2.95, hub: 'karet', ujung: 'sapu', kulai: .032, ujungBahan: null, strip: .95 });
  pernik(K, lam, { pitot: [.45, -3.4, .4], wiper: [-3.35, -2.8, .27], suar: [2.8, 2.82], nav: [1.07, 1.6, 1.0], antena: [[0, 5.0, 2.18], [0, 4.4, 1.32, -1]], sorot: [.3, -3.3, .56] });
});

/* ---------- H225M ---------- badan 16,79, rotor Ø 16,2 (5 bilah), tinggi 4,97. Badan sekeluarga dengan Super Puma di stok (TNI AU memakai keduanya); ciri: LIMA bilah, tonjolan samping jauh lebih gemuk berisi bahan bakar, moncong radar hitam + bola kamera, corong buang membelok ke atas, senapan di jendela, derek, dan tabung suar. */
aset('heli-sar-tempur-lima-bilah-05', { nama: 'Helikopter SAR tempur lima bilah 2005', kelompok: ANGKUT, acuan: 'Airbus H225M Caracal (TNI AU)', tahun: 2005, ukuran: ukur({ D: 16.2, n: 5, a0: -82, badan: [-5.9, 10.9], T: 4.97 }) }, { cat: '#5d6a5a', cat2: '#4d594b', garis: '#38423a', kabin: '#3c3f38' }, K => {
  tiru(K, 'heli-angkut-sponson-78', { buang: /^(r_rotor|tiang_rotor|r_ekor|ekor_kotak|sponson_|roda_[lr]_|knalpot_|suar_panas|sorot|badan_loreng)/ }); const B = K.isi.find(q => q.nama === 'badan'); B.bentuk = B.bentuk.replace(/ \| cut\(_badanl\d\)/g, ''); loreng(K, CAT('#7d7f63', .65), gab(K.gumpal(31, [-4.6, 8.6], [.6, 2.4], 6, 1.0)));
  K.add('moncong_radar', `${new Lambung([[-5.86, .26, .86, 1.32, 2.2], [-5.6, .5, .74, 1.5, 2.4], [-5.3, .64, .68, 1.62, 2.5]], { hidung: [.25, 1.08, 2, .3], seg: 22 }).loft()}`, HITAM); K.mata('mata', 0, -5.25, .56, .21, { gantung: 1 });
  K.rotor('rotor', [0, 0, 3.92], 8.1, 5, { a0: -82, arah: -1, lebar: .56, tiang: 3.05, hub: 'karet', ujung: 'rebah', kulai: .034 });
  ekor(K, { r: [9.45, 3.4, 1.52, 4], s: -1, x: .34, lebar: .24, a0: 0, kr: .15 });
  sponson(K, { x: 1.3, st: [[-1.6, .14, .66, 1.05, 2.4], [-.9, .54, .46, 1.36, 2.8], [2.4, .56, .46, 1.36, 2.8], [3.5, .12, .7, 1.05, 2.4]], roda: [1.68, 1.35, .37, .24], dua: 1 });
  DUA.forEach(([s, n]) => { K.knalpot(`knalpot_${n}`, s * .62, 1.95, 2.95, .22, .85, { yaw: 34, naik: 32 }); K.suarPanas(`suar_isi_${n}`, [[s * .54, 5.2, 1.7]], { w: .3, h: .26 }); K.add(`senapan_${n}`, gab([kotak(.42, .1, .13, s * 1.14, -2.72, 1.42, .02), silinder(.03, .4, s * 1.5, -2.72, 1.44, 'x', 12), silinder(.018, .4, s * 1.85, -2.72, 1.44, 'x', 10), silinder(.028, .07, s * 2.06, -2.72, 1.44, 'x', 10), pipa([[s * .95, -2.72, 1.2], [s * 1.15, -2.72, 1.38]], .03)]), HITAM); });
  K.add('derek', gab([pipa([[-.9, -1.4, 2.4], [-1.05, -1.4, 2.68], [-1.5, -1.4, 2.68]], .045), silinder(.09, .32, -1.22, -1.4, 2.58, 'y', 14), pipa([[-1.46, -1.4, 2.68], [-1.46, -1.4, 1.7]], .008)]), K.G);
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-23.mjs', ASET);
