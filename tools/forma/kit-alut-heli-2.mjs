// Kit alutsista: helikopter, bagian 2 (helikopter serang Eropa, Asia, Afrika, dan kincir kembar bertumpuk).
import { tulis } from './alat-perang.mjs';
import {
  Lambung, panelDatar, panelLengkung, duaKokpit, JX, JY, JZ, segi, ukur, pendaftar, gab, tumpul, JOK, JOK_ABU, ALU, LAYAR, LENSA, KUNING, BILAH,
  sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex, P,
  HITAM, BENING, KANVAS, KROM, BESI, SENJATA, LAMPU,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);

/* ---------- Tiger ---------- badan 14,08, rotor Ø 13 (4 bilah), sayap 4,53, tinggi 3,84. Ciri: badan sangat ramping bersudut, bola optik di atap, tiga sirip ekor (tengah + dua ujung stabilo),
   rotor ekor 3 bilah di kanan pilot, meriam dagu, roda tetap. Loreng tiga warna. */
aset('heli-serang-loreng-03', { nama: 'Helikopter serang loreng 2003', kelompok: 'Helikopter serang', acuan: 'Eurocopter Tiger', tahun: 2003, ukuran: ukur({ D: 13, n: 4, a0: 18, badan: [-4.75, 9.95], T: 4.32 }) }, { cat: '#6c7a57', cat2: '#5a4c3c', garis: '#474f3c', kabin: '#34362f' }, K => {
  const lam = new Lambung([[-4.7, .26, 1.05, 1.62, 2.4], [-4.1, .38, .88, 1.8, 2.8], [-3.0, .46, .76, 1.98, 3.4], [-1.6, .5, .72, 2.2, 3.6], [-.4, .54, .72, 2.5, 3.6], [1.0, .54, .8, 2.56, 3.4], [2.4, .42, 1.05, 2.28, 3], [4.0, .27, 1.36, 2.04, 2.6], [7.6, .16, 1.68, 2.04, 2.4], [9.3, .1, 1.8, 2.06, 2.4]], { hidung: [.5, 1.34, 2.2, .1] });
  const kan = new Lambung([[-4.15, .26, 1.0, 1.78, 4], [-3.5, .4, 1.0, 2.32, 5], [-2.55, .44, 1.0, 2.52, 5], [-1.6, .45, 1.0, 2.8, 5], [-.75, .45, 1.0, 2.84, 5], [-.25, .4, 1.0, 2.62, 5]], { n: 1, seg: 28 });
  const COK = CAT('#5a4c3c', .65), HT = CAT('#3a3d38', .65);
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-4.2, -.2], loreng: [[COK, K.gumpal(3, [-4.4, 9], [1.0, 2.4], 4, .75)], [HT, K.gumpal(11, [-3.4, 9.6], [.9, 2.5], 4, .6)]], garis: { cincin: [1.5, 2.6, 4.2, 6, 7.6], pintu: [JX(segi(.4, 1.1, 1.1, 1.7), [.2, 3], { r: .04 }), JX(segi(2.9, 1.4, 3.6, 1.9), [.1, 3], { r: .04 })] } });
  duaKokpit(K, { kan, Y: [-4.12, -3.5, -2.55, -1.62, -.72], ambang: [[-4.2, 1.86], [-2.6, 2.04], [-.2, 2.24]], bak: 2.1, a: [-2.95, 1.2, 1.02, [-3.55, 1.4, 1.78, .6]], b: [-1.3, 1.52, 1.02, [-1.95, 1.68, 2.06, .62]] });
  K.add('hidung_sensor', `${silinder(.11, .12, 0, -4.72, 1.5, 'y', 16)}`, LENSA);
  K.dagu(0, -4.0, .74, { p: 1.3, k: .95, bahan: K.A });
  K.mata('mata', 0, -.5, 3.0, .23, { gantung: -1, bahan: K.A });
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.75, .2, 2.06, 2.56, 2.6], [-.3, .28, 1.98, 2.7, 3], [1.2, .3, 1.95, 2.72, 3], [2.0, .22, 2.02, 2.56, 3]], { xc: s * .55, seg: 22 }), { isap: .2, bibir: HT });
    K.knalpot(`knalpot_${n}`, s * .56, 1.85, 2.34, .19, .55, { yaw: 22, naik: 22 });
    K.add(`sayap_${n}`, sayap(s, [[.45, .0, 1.05, 1.94, .15, 0], [2.0, .15, .78, 1.84, .12, 0], [2.2, .25, .55, 1.82, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.15, .5, 1.82, 'roket19', { h: .2 }); K.muat(`luar_${n}`, s * 1.9, .5, 1.78, 'rudal4', { h: .16 });
    K.add(`stabil_${n}`, sayap(s, [[.08, 8.25, .72, 1.92, .1, 0], [1.75, 8.35, .55, 1.92, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.42, 8.6, .5, s * 1.76, .08], [1.85, 8.3, .72, s * 1.76, .09], [2.75, 8.62, .5, s * 1.76, .08]]), n === 'l' ? COK : HT);
    K.kisi(`kisi_${n}`, [[s * .857, .6, 2.36]], .012, .26, { n: 5 });
    K.gagang(`gagang_${n}`, [[s * .56, -.2, 1.5], [s * .52, -2.6, 1.6]]);
  });
  K.kakiUtama(1.05, -1.1, .3, .22, { xb: .5, yb: -.35, zb: .95, zp: 1.35 });
  K.tutup('punggung', new Lambung([[-.5, .26, 2.2, 2.62, 3], [0, .4, 2.2, 2.86, 3], [1.4, .36, 2.2, 2.78, 3], [2.8, .16, 2.0, 2.32, 2.6]], { hidung: [.3, 2.5, 2.2, .3] }).loft(), COK);
  K.add('sirip', sirip([[1.05, 8.75, .7, 0, .1], [1.8, 8.3, 1.35, 0, .13], [3.6, 9.05, .78, 0, .13], [3.7, 9.15, .6, 0, .1]]), K.A);
  K.add('ekor_kotak', silinder(.12, .28, -.14, 9.32, 3.05, 'x', 16), K.G);
  K.rotorEkor([-.32, 9.32, 3.05], 1.35, 3, { s: -1, lebar: .22, a0: 15 });
  K.roda('roda_ekor', 0, 7.7, .17, .13, { batang: [[[0, 7.2, 1.75]]], r: .045, peredam: [[0, 7.68, .22], [0, 7.75, 1.75]] });
  K.rotor('rotor', [0, 0, 3.55], 6.5, 4, { a0: 18, lebar: .5, tiang: 2.8, hub: 'karet', ujung: 'rebah', ujungBahan: null, strip: .95, kulai: .03 });
  K.pisau('antena', [[0, 3.4, 2.16], [0, 5.4, 1.52, -1]]);
  K.pitot(.2, -4.25, .3); K.lampuNav(2.2, .5, 1.84); K.suar(0, 2.2, 2.56, .045);
  K.suarPanas('suar_panas', [[.32, 3.6, 1.72], [-.32, 3.6, 1.72]], { w: .22, h: .18 });
});

/* ---------- T129 / A129 ---------- badan 12,5, rotor Ø 11,9 (5 bilah), tinggi 3,4. Ciri: badan kecil sempit, kokpit berundak tajam berkaca datar, bola optik di ujung hidung, senapan gatling 20 mm di dagu, dua mesin menempel di bahu, sayap tengah lurus, rotor ekor 2 bilah di kiri pilot, sirip bawah ekor. */
aset('heli-serang-berundak-14', { nama: 'Helikopter serang berundak 2014', kelompok: 'Helikopter serang', acuan: 'T129 ATAK', tahun: 2014, ukuran: ukur({ D: 11.9, n: 5, a0: -82, badan: [-4.45, 8.9], T: 3.45 }) }, { cat: '#888b7a', cat2: '#6b7060', garis: '#4b4e44', kabin: '#34362f' }, K => {
  const lam = new Lambung([[-4.1, .26, .95, 1.42, 3], [-3.6, .36, .78, 1.55, 3.4], [-2.6, .44, .68, 1.7, 3.8], [-1.4, .47, .64, 1.95, 3.8], [-.3, .5, .64, 2.28, 3.6], [1.0, .5, .7, 2.32, 3.4], [2.3, .38, .95, 2.04, 3], [3.8, .24, 1.2, 1.78, 2.6], [6.9, .15, 1.42, 1.76, 2.4], [8.2, .1, 1.52, 1.78, 2.4]], { hidung: [.35, 1.2, 2.2, .3] });
  const kan = new Lambung([[-3.75, .25, .9, 1.52, 5], [-3.3, .38, .8, 1.98, 6], [-2.35, .42, .78, 2.12, 6], [-2.18, .42, .78, 2.18, 6], [-1.7, .43, .78, 2.56, 6], [-.85, .43, .78, 2.6, 6], [-.35, .38, .85, 2.4, 6]], { n: 1, seg: 28 });
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-3.8, -.3], garis: { cincin: [1.3, 2.4, 3.9, 5.4, 6.9], pintu: [JX(segi(.2, .9, .9, 1.5), [.2, 3], { r: .04 }), JX(segi(2.7, 1.2, 3.4, 1.66), [.1, 3], { r: .04 }), JX(segi(-1.35, .8, -.6, 1.4), [.1, 3], { r: .04 })] } });
  duaKokpit(K, { kan, Y: [-3.74, -3.3, -2.3, -1.68, -.8], ambang: [[-3.8, 1.58], [-2.4, 1.72], [-2.2, 1.86], [-.3, 2.02]], bak: 1.9, a: [-2.7, .94, .79, [-3.28, 1.16, 1.52, .58]], b: [-1.32, 1.36, .94, [-1.92, 1.48, 1.86, .6]] });
  K.mata('mata', 0, -4.2, 1.18, .25, { gantung: .7 });
  K.dagu(0, -3.35, .66, { jenis: 'gatling', p: 1.1, k: .95 });
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.7, .2, 1.86, 2.34, 2.6], [-.25, .27, 1.76, 2.44, 3], [1.1, .28, 1.74, 2.44, 3], [1.9, .2, 1.82, 2.3, 3]], { xc: s * .62, seg: 22 }), { isap: .2, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .66, 1.7, 2.06, .17, .6, { yaw: 40 });
    K.add(`sayap_${n}`, sayap(s, [[.42, .1, .95, 1.62, .15, 0], [1.75, .22, .72, 1.62, .12, 0], [1.85, .3, .55, 1.62, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.02, .5, 1.5, 'roket19', { h: .18 }); K.muat(`luar_${n}`, s * 1.68, .5, 1.52, 'tabung4', { h: .16 });
    K.add(`stabil_${n}`, sayap(s, [[.08, 6.3, .62, 1.62, .1, 0], [1.3, 6.45, .46, 1.62, .1, 0]]), K.A);
    K.kisi(`kisi_${n}`, [[s * .907, .5, 2.1]], .012, .24, { n: 5 });
    K.gagang(`gagang_${n}`, [[s * .51, -.3, 1.3], [s * .48, -2.3, 1.35]]);
  });
  K.kakiUtama(.98, -1.15, .28, .2, { xb: .46, yb: -.45, zb: .85, zp: 1.25 });
  K.tutup('punggung', new Lambung([[-.5, .24, 2.0, 2.4, 3], [0, .36, 2.0, 2.6, 3], [1.3, .32, 2.0, 2.52, 3], [2.6, .14, 1.8, 2.08, 2.6]], { hidung: [.3, 2.3, 2.2, .3] }).loft());
  K.add('sirip', sirip([[1.6, 7.0, 1.3, 0, .13], [3.0, 7.95, .68, 0, .13], [3.1, 8.04, .52, 0, .1]]), K.A);
  K.add('sirip_bawah', sirip([[.62, 7.75, .42, 0, .1], [1.6, 7.35, .72, 0, .12]]), K.A);
  K.add('ekor_kotak', silinder(.1, .26, .13, 8.12, 2.62, 'x', 16), K.G);
  K.rotorEkor([.28, 8.12, 2.62], 1.12, 2, { s: 1, lebar: .19, a0: 60 });
  K.roda('roda_ekor', 0, 7.85, .16, .12, { batang: [[[0, 7.5, .95]]], r: .04, peredam: [[0, 7.84, .2], [0, 7.92, .85]] });
  K.rotor('rotor', [0, 0, 3.12], 5.95, 5, { a0: -82, lebar: .4, tiang: 2.5, hub: 'karet', ujung: 'sapu', ujungBahan: null, strip: .95, kulai: .03 });
  K.pisau('antena', [[0, 3.2, 1.86], [0, 4.6, 1.26, -1]]);
  K.pitot(.2, -3.72, .3); K.lampuNav(1.86, .5, 1.62); K.suar(0, 2.0, 2.32, .045);
  K.suarPanas('suar_panas', [[.3, 3.3, 1.5], [-.3, 3.3, 1.5]], { w: .22, h: .18 });
});

/* ---------- Z-10 ---------- badan 14,2, rotor Ø 13 (5 bilah), tinggi 3,85. Ciri: hidung pipih menurun seperti paruh dengan bola optik di atasnya, badan belah ketupat bersudut, pelindung tambahan di sisi kokpit, dua mesin berknalpot, rotor ekor X 4 bilah di kiri pilot, sirip ekor tegak lancip. */
aset('heli-serang-paruh-12', { nama: 'Helikopter serang hidung paruh 2012', kelompok: 'Helikopter serang', acuan: 'CAIC Z-10', tahun: 2012, ukuran: ukur({ D: 13, n: 5, a0: -82, badan: [-5.0, 9.85], T: 4.0 }) }, { cat: '#707c64', cat2: '#5a6552', garis: '#3c4538', kabin: '#30342f' }, K => {
  const lam = new Lambung([[-4.85, .14, 1.12, 1.42, 1.7], [-4.2, .38, .92, 1.66, 1.8], [-3.2, .54, .78, 1.92, 1.9], [-2.0, .64, .7, 2.12, 2.0], [-.6, .7, .7, 2.42, 2.2], [1.0, .66, .78, 2.46, 2.3], [2.4, .46, 1.02, 2.2, 2.2], [4.0, .3, 1.3, 1.98, 2], [7.4, .18, 1.62, 2.0, 2], [8.8, .1, 1.74, 2.02, 2]], { hidung: [.25, 1.28, 2, .3] });
  const kan = new Lambung([[-4.0, .24, 1.0, 1.74, 4], [-3.4, .39, 1.0, 2.22, 4.6], [-2.45, .43, 1.0, 2.4, 4.6], [-1.6, .45, 1.0, 2.74, 4.6], [-.8, .45, 1.0, 2.78, 4.6], [-.3, .4, 1.0, 2.56, 4.6]], { n: 1, seg: 28 });
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-4.1, -.2], garis: { cincin: [1.4, 2.6, 4.2, 5.8, 7.4], datar: [[1.42, 2.7, 7.2]], pintu: [JX(segi(.2, 1.0, .95, 1.6), [.2, 3], { r: .04 }), JX(segi(2.9, 1.35, 3.6, 1.8), [.1, 3], { r: .04 })] } });
  duaKokpit(K, { kan, Y: [-3.98, -3.4, -2.45, -1.62, -.76], ambang: [[-4.1, 1.82], [-2.5, 1.96], [-.2, 2.2]], bak: 2.1, a: [-2.85, 1.18, 1.0, [-3.45, 1.32, 1.7, .6]], b: [-1.3, 1.52, 1.0, [-1.95, 1.64, 2.02, .62]] });
  K.mata('mata', 0, -4.55, 1.74, .22, { gantung: -1 });
  K.dagu(0, -3.95, .74, { p: 1.35, k: .92 });
  DUA.forEach(([s, n]) => {
    // pelat lapis tambahan di sisi kokpit
    K.add(`pelat_${n}`, `${prismaX(tumpul([[-2.15, 1.55], [-.75, 1.62], [-.75, 2.3], [-1.75, 2.24], [-2.15, 1.98]], .05), s > 0 ? .56 : -.72, s > 0 ? .72 : -.56)} | bevel(sharp,0.012)`, K.B);
    K.nasel(`mesin_${n}`, new Lambung([[-.65, .22, 1.98, 2.52, 3], [-.2, .3, 1.9, 2.64, 3.2], [1.3, .3, 1.88, 2.64, 3.2], [2.1, .22, 1.96, 2.48, 3]], { xc: s * .72, seg: 22 }), { isap: .2, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .76, 1.9, 2.24, .19, .7, { yaw: 30, naik: 18 });
    K.add(`sayap_${n}`, sayap(s, [[.55, .05, 1.05, 1.72, .15, 0], [2.05, .22, .78, 1.72, .12, 0], [2.18, .3, .6, 1.72, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.25, .5, 1.6, 'roket7', { h: .2 }); K.muat(`luar_${n}`, s * 1.95, .5, 1.62, 'rudal4', { h: .18 });
    K.add(`stabil_${n}`, sayap(s, [[.08, 7.0, .75, 1.86, .1, 0], [1.4, 7.12, .55, 1.86, .1, 0]]), K.A);
    K.kisi(`kisi_${n}`, [[s * 1.027, .5, 2.28]], .012, .26, { n: 5 });
    K.gagang(`gagang_${n}`, [[s * .71, -.35, 1.56]]);
  });
  K.kakiUtama(1.12, -1.35, .32, .23, { xb: .6, yb: -.6, zb: .95, zp: 1.3 });
  K.tutup('punggung', new Lambung([[-.5, .28, 2.1, 2.56, 3], [0, .42, 2.1, 2.82, 3], [1.5, .38, 2.1, 2.74, 3], [2.9, .16, 1.9, 2.24, 2.6]], { hidung: [.3, 2.4, 2.2, .3] }).loft());
  K.add('sirip', sirip([[1.75, 7.6, 1.5, 0, .13], [3.65, 8.75, .78, 0, .13], [3.78, 8.86, .55, 0, .1]]), K.A);
  K.add('ekor_kotak', silinder(.12, .3, .14, 8.85, 3.0, 'x', 16), K.G);
  K.rotorEkor([.32, 8.85, 3.0], 1.25, 4, { s: 1, lebar: .2, sudut: [15, 60, 195, 240] });
  K.roda('roda_ekor', 0, 8.3, .18, .13, { batang: [[[0, 7.7, 1.75]]], r: .045, peredam: [[0, 8.28, .24], [0, 8.35, 1.75]] });
  K.rotor('rotor', [0, 0, 3.45], 6.5, 5, { a0: -82, lebar: .45, tiang: 2.75, hub: 'karet', ujung: 'sapu', ujungBahan: null, strip: .95, kulai: .032 });
  K.pisau('antena', [[0, 3.4, 2.08], [0, 5.0, 1.42, -1], [0, 5.6, 1.98]]);
  K.pitot(.25, -4.1, .3); K.lampuNav(2.2, .5, 1.72); K.suar(0, 2.2, 2.52, .045);
  K.suarPanas('suar_panas', [[.36, 3.3, 1.58], [-.36, 3.3, 1.58]], { w: .22, h: .18 });
});

/* ---------- Z-19 ---------- badan 12, rotor Ø 11,93 (4 bilah), tinggi 4,01. Ciri: ringan ramping turunan Dauphin, KIPAS EKOR berselubung di sirip besar, sirip kecil di ujung stabilo, bola optik di hidung, tanpa meriam dagu, empat gantungan sayap. */
aset('heli-serang-kipas-ekor-12', { nama: 'Helikopter serang kipas ekor 2012', kelompok: 'Helikopter serang', acuan: 'Harbin Z-19', tahun: 2012, ukuran: ukur({ D: 11.93, n: 4, a0: 18, badan: [-4.3, 7.95], T: 4.01 }) }, { cat: '#76836a', cat2: '#5e6b55', garis: '#404a3a', kabin: '#30342f' }, K => {
  const lam = new Lambung([[-4.0, .26, .95, 1.42, 2.4], [-3.4, .38, .78, 1.62, 2.7], [-2.4, .46, .68, 1.82, 3], [-1.2, .5, .64, 2.05, 3.2], [-.2, .53, .64, 2.36, 3.2], [1.2, .52, .72, 2.36, 3], [2.5, .4, .98, 2.1, 2.7], [4.0, .28, 1.24, 1.86, 2.4], [6.2, .2, 1.4, 1.84, 2.3], [6.9, .16, 1.45, 1.84, 2.3]], { hidung: [.45, 1.18, 2.2, .2] });
  const kan = new Lambung([[-3.55, .22, .95, 1.6, 3.4], [-3.0, .37, .95, 2.08, 3.8], [-2.1, .43, .95, 2.28, 3.8], [-1.3, .44, .95, 2.58, 3.8], [-.6, .44, .95, 2.62, 3.8], [-.1, .4, .95, 2.44, 3.8]], { n: 2, seg: 24 });
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-3.6, 0], garis: { cincin: [1.4, 2.6, 4.0, 5.3], pintu: [JX(segi(.3, .95, 1.0, 1.55), [.2, 3], { r: .04 }), JX(segi(2.9, 1.25, 3.6, 1.7), [.1, 3], { r: .04 })] } });
  duaKokpit(K, { kan, Y: [-3.5, -2.98, -2.08, -1.3, -.5], zk: 1.66, naik: .1, bak: 1.95, a: [-2.45, 1.1, .92, [-3.02, 1.22, 1.58, .58]], b: [-1.0, 1.42, .92, [-1.62, 1.54, 1.92, .6]] });
  K.mata('mata', 0, -4.05, 1.12, .24, { gantung: .7 });
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.35, .2, 1.95, 2.42, 2.6], [.1, .27, 1.86, 2.54, 2.8], [1.5, .27, 1.86, 2.52, 2.8], [2.2, .2, 1.94, 2.4, 2.6]], { xc: s * .5, seg: 22 }), { isap: .18, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .5, 2.05, 2.2, .17, .5, { yaw: 16, naik: 14 });
    K.add(`sayap_${n}`, sayap(s, [[.44, .15, .95, 1.55, .15, 0], [1.8, .28, .72, 1.55, .12, 0], [1.9, .35, .55, 1.55, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.08, .6, 1.44, 'roket7', { h: .18 }); K.muat(`luar_${n}`, s * 1.72, .6, 1.46, 'rudal4', { h: .16 });
    K.add(`stabil_${n}`, sayap(s, [[.12, 5.55, .62, 1.66, .1, 0], [1.35, 5.62, .5, 1.66, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.3, 5.62, .62, s * 1.36, .08], [2.0, 5.75, .48, s * 1.36, .08]]), K.B);
    K.kisi(`kisi_${n}`, [[s * .777, .8, 2.2]], .012, .24, { n: 5 });
    K.gagang(`gagang_${n}`, [[s * .53, -.4, 1.35], [s * .47, -2.0, 1.35]]);
  });
  K.kakiUtama(1.0, -1.0, .28, .2, { xb: .47, yb: -.3, zb: .85, zp: 1.25 });
  K.tutup('punggung', new Lambung([[-.35, .26, 2.0, 2.44, 3], [.05, .4, 2.0, 2.72, 3], [1.4, .36, 2.0, 2.64, 3], [2.8, .16, 1.8, 2.14, 2.6]], { hidung: [.3, 2.3, 2.2, .3] }).loft());
  K.kipasEkor([0, 7.25, 1.75], .46, { tebal: .32, n: 11, bibir: .17, bahan: K.B, sirip: [sirip([[1.75, 6.55, 1.35, 0, .16], [2.35, 7.0, .95, 0, .16], [3.8, 7.5, .55, 0, .14], [3.92, 7.58, .4, 0, .1]]), sirip([[1.0, 7.0, .5, 0, .16], [1.5, 6.8, .9, 0, .2]])] });
  K.roda('roda_ekor', 0, 6.3, .17, .13, { batang: [[[0, 5.8, 1.45]]], r: .04, peredam: [[0, 6.28, .22], [0, 6.35, 1.45]] });
  K.rotor('rotor', [0, 0, 3.4], 5.965, 4, { a0: 18, arah: -1, lebar: .4, tiang: 2.65, hub: 'karet', ujung: 'lancip', ujungBahan: null, strip: .95, kulai: .03 });
  K.pisau('antena', [[0, 3.5, 1.96], [0, 4.6, 1.3, -1]]);
  K.pitot(.2, -3.6, .3); K.lampuNav(1.92, .6, 1.55); K.suar(0, 2.3, 2.38, .045);
});

/* ---------- Rooivalk ---------- badan 16,39, rotor Ø 15,58 (4 bilah), sayap 6,36, tinggi 5,19. Ciri: badan besar gembung di pinggang (pipi peralatan panjang), dua kokpit berundak tinggi, bola optik besar di hidung, meriam dagu, satu stabilo tinggi di sisi kiri, rotor ekor 5 bilah di kanan, roda ekor di ujung. Warna gurun. */
aset('heli-serang-gurun-99', { nama: 'Helikopter serang gurun 1999', kelompok: 'Helikopter serang', acuan: 'Denel Rooivalk', tahun: 1999, ukuran: ukur({ D: 15.58, n: 4, a0: 18, badan: [-5.4, 11.3], T: 5.0 }) }, { cat: '#a08a62', cat2: '#6e6a49', garis: '#6b5b3f', kabin: '#38372f' }, K => {
  const lam = new Lambung([[-5.1, .3, 1.15, 1.7, 2.8], [-4.4, .44, .92, 1.9, 3], [-3.2, .54, .78, 2.12, 3.4], [-1.8, .6, .74, 2.4, 3.6], [-.4, .66, .74, 2.7, 3.6], [1.4, .64, .84, 2.72, 3.4], [2.9, .46, 1.15, 2.42, 2.8], [4.6, .31, 1.5, 2.2, 2.5], [9.0, .2, 1.86, 2.24, 2.4], [10.6, .13, 1.98, 2.26, 2.4]], { hidung: [.4, 1.4, 2.2, .25] });
  const kan = new Lambung([[-4.45, .28, 1.1, 1.86, 4], [-3.85, .42, 1.1, 2.42, 5], [-2.75, .46, 1.1, 2.62, 5], [-1.95, .47, 1.1, 3.0, 5], [-1.0, .47, 1.1, 3.06, 5], [-.45, .42, 1.1, 2.84, 5]], { n: 1, seg: 28 });
  const Z2 = CAT('#6e6a49', .65);
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-4.5, -.4], loreng: [[Z2, K.gumpal(21, [-4.6, 10], [1.2, 2.7], 5, .85)]], garis: { cincin: [1.5, 3.0, 4.7, 6.4, 8.2], pintu: [JX(segi(3.4, 1.55, 4.2, 2.05), [.1, 3], { r: .04 })] } });
  duaKokpit(K, { kan, Y: [-4.42, -3.86, -2.75, -1.97, -.95], ambang: [[-4.5, 1.98], [-2.8, 2.14], [-.4, 2.4]], bak: 2.3, a: [-3.25, 1.32, 1.12, [-3.88, 1.48, 1.86, .64]], b: [-1.55, 1.74, 1.12, [-2.22, 1.88, 2.26, .66]] });
  K.mata('mata', 0, -5.15, 1.4, .33, { gantung: .75 });
  K.dagu(0, -4.35, .78, { p: 1.45, k: 1.05 });
  DUA.forEach(([s, n]) => {
    K.tutup(`pipi_${n}`, new Lambung([[-3.9, .06, 1.1, 1.6, 2.6], [-3.0, .3, .9, 1.78, 3], [-1.0, .38, .82, 1.8, 3.2], [1.2, .34, .88, 1.74, 3], [2.4, .1, 1.1, 1.6, 2.6]], { xc: s * .55, seg: 20 }).loft(), s > 0 ? K.A : Z2);
    K.nasel(`mesin_${n}`, new Lambung([[-.95, .27, 2.2, 2.82, 2.4], [-.4, .35, 2.1, 2.94, 2.8], [1.5, .36, 2.08, 2.92, 2.8], [2.4, .28, 2.18, 2.76, 2.8]], { xc: s * .82, seg: 24 }), { isap: .25, bibir: Z2 });
    K.knalpot(`knalpot_${n}`, s * .86, 2.15, 2.46, .24, .8, { yaw: 30, naik: 6 });
    K.add(`sayap_${n}`, sayap(s, [[.6, .1, 1.35, 1.98, .15, 0], [3.0, .35, .95, 1.9, .12, 0], [3.18, .45, .75, 1.9, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.45, .65, 1.86, 'roket19', { h: .22 }); K.muat(`luar_${n}`, s * 2.2, .65, 1.84, 'rudal4', { h: .18 });
    K.rudalan(`ujung_${n}`, [[s * 3.05, .3, 1.74]], .08, 2.6, { bahan: CAT('#c9cac3', .5), hidung: 'kaca', sirip: .12 });
    K.kisi(`kisi_${n}`, [[s * 1.182, .7, 2.52]], .012, .3, { n: 6 });
    K.gagang(`gagang_${n}`, [[s * .68, -.6, 2.1], [s * .6, -2.6, 1.95]]);
  });
  K.kakiUtama(1.38, -1.75, .38, .28, { xb: .85, yb: -.8, zb: 1.0, zp: 1.5 });
  K.tutup('punggung', new Lambung([[-.65, .3, 2.3, 2.84, 3], [0, .48, 2.3, 3.16, 3], [1.7, .44, 2.3, 3.06, 3], [3.3, .2, 2.1, 2.5, 2.6]], { hidung: [.35, 2.7, 2.2, .3] }).loft());
  K.add('sirip', sirip([[1.95, 9.4, 1.6, 0, .13], [4.2, 10.8, .85, 0, .13], [4.33, 10.9, .62, 0, .1]]), Z2);
  K.add('sirip_bawah', sirip([[1.2, 10.1, .5, 0, .1], [2.0, 9.7, 1.0, 0, .12]]), K.A);
  K.add('stabil', sayap(1, [[0, 10.6, .85, 3.88, .11, 0], [1.75, 10.75, .62, 3.88, .1, 0]]), K.A);
  K.add('ekor_kotak', silinder(.15, .34, -.16, 10.6, 3.35, 'x', 16), K.G);
  K.rotorEkor([-.38, 10.6, 3.35], 1.525, 5, { s: -1, lebar: .2, a0: 12 });
  K.roda('roda_ekor', 0, 10.15, .24, .17, { batang: [[[0, 9.6, 1.6]]], r: .055, peredam: [[0, 10.13, .3], [0, 10.25, 1.5]] });
  K.rotor('rotor', [0, 0, 4.1], 7.79, 4, { a0: 18, arah: -1, lebar: .6, tiang: 3.1, ujung: 'sapu', ujungBahan: null, strip: .95, kulai: .034 });
  K.pisau('antena', [[0, 4.0, 2.28], [0, 5.8, 1.62, -1]]);
  K.pitot(.25, -4.55, .35); K.lampuNav(3.2, .8, 1.92); K.suar(0, 2.8, 2.7, .05);
  K.suarPanas('suar_panas', [[.36, 4.3, 1.86], [-.36, 4.3, 1.86]], { w: .24, h: .2 });
});

/* ---------- LCH Prachand ---------- badan 13,9 (15,8 dengan rotor), rotor Ø 13,3 (4 bilah), tinggi 4,7. Ciri: badan tipis bersudut, kokpit berundak dari kaca datar, bola optik di depan hidung, meriam 20 mm, sirip ekor tengah tinggi + pelat ujung, roda utama di depan. Loreng hijau gelap-cokelat pegunungan. */
aset('heli-serang-gunung-22', { nama: 'Helikopter serang pegunungan 2022', kelompok: 'Helikopter serang', acuan: 'HAL Prachand (LCH)', tahun: 2022, ukuran: ukur({ D: 13.3, n: 4, a0: 18, badan: [-4.95, 10.1], T: 4.7 }) }, { cat: '#6b7351', cat2: '#6a5238', garis: '#454a35', kabin: '#30342f' }, K => {
  const lam = new Lambung([[-4.6, .26, 1.08, 1.56, 2], [-4.0, .38, .9, 1.76, 2.1], [-2.9, .48, .76, 1.96, 2.2], [-1.6, .54, .72, 2.2, 2.3], [-.3, .6, .72, 2.54, 2.4], [1.2, .58, .8, 2.56, 2.4], [2.6, .42, 1.06, 2.28, 2.3], [4.2, .28, 1.36, 2.04, 2.1], [7.8, .17, 1.66, 2.02, 2], [9.1, .1, 1.76, 2.04, 2]], { hidung: [.35, 1.32, 2.2, .3] });
  const kan = new Lambung([[-4.05, .24, 1.0, 1.74, 5], [-3.55, .38, 1.0, 2.26, 6], [-2.6, .43, 1.0, 2.38, 6], [-2.4, .43, 1.0, 2.46, 6], [-1.85, .45, 1.0, 2.86, 6], [-.95, .45, 1.0, 2.9, 6], [-.4, .4, 1.0, 2.66, 6]], { n: 1, seg: 28 });
  const COK = CAT('#6a5238', .65);
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-4.1, -.3], loreng: [[COK, K.gumpal(33, [-4.3, 9], [1.0, 2.5], 5, .72)]], garis: { cincin: [1.5, 2.8, 4.4, 6.1, 7.8], pintu: [JX(segi(.3, 1.05, 1.05, 1.65), [.2, 3], { r: .04 }), JX(segi(3.0, 1.4, 3.7, 1.86), [.1, 3], { r: .04 })] } });
  duaKokpit(K, { kan, Y: [-4.03, -3.55, -2.52, -1.85, -.9], ambang: [[-4.1, 1.84], [-2.6, 1.98], [-2.4, 2.1], [-.3, 2.26]], bak: 2.15, a: [-2.98, 1.2, 1.02, [-3.56, 1.34, 1.72, .6]], b: [-1.42, 1.6, 1.02, [-2.05, 1.74, 2.12, .62]] });
  K.mata('mata', 0, -4.75, 1.3, .25, { gantung: .7 });
  K.dagu(0, -3.85, .72, { p: 1.4, k: .95 });
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.55, .22, 2.08, 2.6, 2.6], [-.05, .3, 1.98, 2.74, 3], [1.4, .3, 1.98, 2.72, 3], [2.2, .22, 2.06, 2.56, 2.8]], { xc: s * .62, seg: 22 }), { isap: .2, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .64, 2.0, 2.34, .19, .55, { yaw: 24, naik: 10 });
    K.add(`sayap_${n}`, sayap(s, [[.5, .1, 1.05, 1.72, .15, 0], [2.15, .26, .78, 1.72, .12, 0], [2.28, .34, .58, 1.72, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.2, .55, 1.6, 'roket12', { h: .2 }); K.muat(`luar_${n}`, s * 2.0, .55, 1.62, 'aam2', { h: .18 });
    K.add(`stabil_${n}`, sayap(s, [[.08, 7.25, .7, 1.86, .1, 0], [1.5, 7.38, .52, 1.86, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.5, 7.35, .62, s * 1.51, .08], [2.3, 7.55, .45, s * 1.51, .08]]), COK);
    K.kisi(`kisi_${n}`, [[s * .927, .7, 2.38]], .012, .26, { n: 5 });
    K.gagang(`gagang_${n}`, [[s * .6, -.45, 1.7], [s * .52, -2.6, 1.55]]);
  });
  K.kakiUtama(1.12, -1.5, .32, .23, { xb: .54, yb: -.75, zb: .95, zp: 1.35 });
  K.tutup('punggung', new Lambung([[-.6, .28, 2.2, 2.68, 3], [0, .44, 2.2, 2.96, 3], [1.6, .4, 2.2, 2.86, 3], [3.0, .16, 2.0, 2.34, 2.6]], { hidung: [.3, 2.5, 2.2, .3] }).loft());
  K.add('sirip', sirip([[1.8, 7.95, 1.5, 0, .13], [3.95, 9.15, .8, 0, .13], [4.08, 9.27, .55, 0, .1]]), K.A);
  K.add('sirip_bawah', sirip([[1.0, 8.6, .42, 0, .1], [1.85, 8.2, .85, 0, .12]]), COK);
  K.add('ekor_kotak', silinder(.12, .28, 0.13, 9.2, 3.45, 'x', 16), K.G);
  K.rotorEkor([.3, 9.2, 3.45], 1.275, 4, { s: 1, lebar: .2, a0: 30 });
  K.roda('roda_ekor', 0, 8.75, .17, .13, { batang: [[[0, 8.35, 1.3]]], r: .045, peredam: [[0, 8.74, .22], [0, 8.8, 1.1]] });
  K.rotor('rotor', [0, 0, 3.62], 6.65, 4, { a0: 18, lebar: .5, tiang: 2.9, hub: 'karet', ujung: 'rebah', ujungBahan: null, strip: .95, kulai: .032 });
  K.pisau('antena', [[0, 3.6, 2.12], [0, 5.4, 1.48, -1]]);
  K.pitot(.2, -4.1, .3); K.lampuNav(2.3, .55, 1.72); K.suar(0, 2.4, 2.6, .045);
});

/* ---------- Ka-52 ---------- badan 13,53 (±14,2 dengan pipa hidung), dua rotor bertumpuk Ø 14,5 (3 bilah), sayap 7,3, tinggi 4,95. Ciri: TANPA rotor ekor, dua rotor koaksial tinggi, dua pilot berdampingan dalam hidung lebar, radom bulat, meriam 30 mm menempel di sisi KANAN badan, sayap lebar berpolong di ujung, ekor pendek bersirip tegak + pelat ujung. */
aset('heli-serang-kembar-11', { nama: 'Helikopter serang kincir bertumpuk 2011', kelompok: 'Helikopter serang', acuan: 'Ka-52', tahun: 2011, ukuran: ukur({ D: 14.5, n: 3, a0: -75, badan: [-4.95, 9.3], T: 4.95 }) }, { cat: '#717d74', cat2: '#5a655e', garis: '#363e39', kabin: '#3d4a4c' }, K => {
  const lam = new Lambung([[-4.7, .44, .92, 1.52, 2.2], [-4.1, .64, .7, 1.72, 2.4], [-3.4, .82, .58, 1.98, 2.8], [-2.5, .92, .54, 2.5, 3.2], [-1.6, .92, .54, 2.72, 3.4], [-.5, .8, .58, 2.72, 3.4], [1.4, .66, .74, 2.62, 3.2], [3.0, .5, 1.05, 2.42, 2.8], [5.2, .32, 1.4, 2.22, 2.5], [8.3, .17, 1.7, 2.14, 2.3]], { hidung: [.5, 1.2, 2.2, .3] });
  K.kulitUtama(lam, {
    ruang: [-3.95, -1.0], dasar: .72, langit: 2.68,
    kaca: [JY([[.05, 1.7], [.7, 1.62], [.76, 2.32], [.62, 2.5], [.05, 2.54]], [-4.4, -2.3], { dua: true, r: .04 }), JX([[-3.62, 1.5], [-2.62, 1.42], [-2.62, 2.34], [-2.86, 2.32], [-3.3, 1.98]], [.8, 5], { r: .04 }), JX([[-2.52, 1.42], [-1.6, 1.42], [-1.6, 2.4], [-2.52, 2.36]], [.75, 5], { r: .05 }), JZ(segi(.08, -2.3, .56, -1.6), [2.3, 4], { dua: true })],
    garis: { cincin: [-.8, 1.4, 3.1, 4.8, 6.6], pintu: [JX([[-3.7, 1.42], [-3.4, .78], [-1.52, .74], [-1.52, 2.5], [-2.7, 2.42]], [.3, 5]), JX(segi(1.7, 1.1, 2.6, 1.8), [.2, 3], { r: .04 }), JX(segi(3.6, 1.4, 4.4, 1.95), [.1, 3], { r: .04 })] },
  });
  K.lantai(.78, [-3.8, -1.02]); K.sekat('sekat', -1.04, { zBawah: .72, zAtas: 2.68 });
  K.kokpit({ x: .42, y: -2.0, z: 1.22, lantai: .78, panel: [-2.75, 1.2, 1.62, 1.55], atas: [-1.9, 2.52] });
  K.add('radom', badan([[-4.98, .06, .06, .06, 1.22], [-4.9, .2, .18, .18, 1.22], [-4.72, .32, .28, .27, 1.22], [-4.55, .38, .32, .32, 1.22]], { seg: 22, n: 3 }), K.B);
  K.mata('mata', 0, -4.2, .52, .27, { gantung: .8 }); K.mata('mataatas', 0, -3.45, 2.14, .15, { gantung: -1 });
  // meriam di sisi kanan pilot (x negatif)
  K.dagu(-.98, -.75, 1.22, { p: 1.75, k: 1.15, kubah: false }); K.gerak.menara = ['y', -.15, .1];
  K.add('meriam_pangkal', `${kotak(.3, 1.1, .5, -.86, -.4, 1.36, .06)}`, K.B);
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-1.35, .27, 2.35, 2.9, 2.2], [-.8, .34, 2.24, 3.02, 2.6], [1.0, .35, 2.2, 3.0, 2.8], [1.9, .26, 2.28, 2.82, 2.8]], { xc: s * .72, seg: 24 }), { isap: .2, bibir: K.B });
    K.add(`saringan_${n}`, bubutY([[0, -.1], [.17, -.08], [.23, .06], [.16, .22], [0, .28]], s * .72, -1.36, 2.62, 18), K.G);
    K.knalpot(`knalpot_${n}`, s * .8, 1.65, 2.55, .23, .75, { yaw: 38 });
    K.kisi(`kisi_${n}`, [[s * 1.072, .3, 2.66]], .012, .3, { n: 6 });
    K.add(`sayap_${n}`, sayap(s, [[.55, .1, 1.3, 1.98, .14, 0], [3.35, .35, .9, 1.92, .12, 0]]), K.A);
    K.add(`ujung_${n}`, badan([[-.15, .06, .06, .06, 0], [.15, .15, .16, .16, 0], [1.4, .15, .16, .16, 0], [1.75, .07, .07, .07, 0]], { seg: 16, n: 2 }) + ` | move${P(s * 3.48, 0, 1.92)}`, K.B);
    K.muat(`dalam_${n}`, s * 1.45, .7, 1.86, 'roket20', { h: .2 }); K.muat(`luar_${n}`, s * 2.35, .7, 1.84, 'tabung6', { h: .18 }); K.muat(`tepi_${n}`, s * 3.05, .7, 1.84, 'aam2', { h: .16 });
    K.add(`stabil_${n}`, sayap(s, [[.14, 6.7, .85, 1.94, .1, 0], [2.0, 6.85, .6, 1.94, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.45, 7.0, .6, s * 2.02, .08], [1.95, 6.75, .85, s * 2.02, .09], [2.75, 7.05, .5, s * 2.02, .08]]), K.B);
    K.roda(`roda_${n}`, s * 1.28, 1.5, .36, .25, { s, batang: [[[s * .6, 1.4, .95]]], r: .08, peredam: [[s * 1.24, 1.5, .45], [s * .75, 1.5, 1.4]] });
  });
  K.rodaTegak('roda_hidung', 0, -3.05, .74, .24, .15, { roda: 2, r: .05 });
  K.tutup('punggung', new Lambung([[-1.0, .3, 2.4, 2.88, 3], [-.2, .52, 2.4, 3.22, 3], [1.2, .48, 2.4, 3.12, 3], [2.8, .24, 2.2, 2.6, 2.6]], { hidung: [.35, 2.7, 2.2, .3] }).loft());
  K.add('sirip', sirip([[1.75, 7.0, 1.6, 0, .13], [2.3, 7.4, 1.5, 0, .14], [3.55, 8.4, .82, 0, .13], [3.65, 8.5, .6, 0, .1]]), K.A);
  K.rotor('rotor', [0, 0, 3.6], 7.25, 3, { a0: -75, arah: 1, lebar: .53, tiang: 3.1, ujung: 'sapu', ujungBahan: null, strip: .95, kulai: .03 });
  K.rotor('rotorb', [0, 0, 4.7], 7.25, 3, { a0: -45, arah: -1, lebar: .53, tiang: 3.6, ujung: 'sapu', ujungBahan: null, strip: .95, kulai: .03, rt: .07 });
  K.pisau('antena', [[0, 4.0, 2.32], [0, 5.4, 1.42, -1]]);
  K.pitot(.45, -3.75, .4); K.lampuNav(3.66, .9, 1.92); K.suar(0, 2.3, 2.72, .05);
  K.suarPanas('suar_panas', [[3.64, 1.45, 1.92], [-3.64, 1.45, 1.92]], { w: .2, h: .16 });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-2.mjs', ASET);
