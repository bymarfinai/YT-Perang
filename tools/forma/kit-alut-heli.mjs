// Kit alutsista: helikopter. Alat keluarga di kit-alut-heli-alat.mjs; daftar dilanjutkan di kit-alut-heli-2.mjs, -3.mjs, dan -4.mjs (interior).
// Pakai: node tools/forma/kit-alut-heli.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>
import { tulis } from './alat-perang.mjs';
import {
  Lambung, JX, JY, JZ, segi, ukur, pendaftar, gab, tumpul, JOK, JOK_ABU, ALU, LAYAR, LENSA, KUNING, BILAH,
  sayap, sirip, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex,
  HITAM, BENING, KANVAS, KROM, BESI, SENJATA, LAMPU,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);

/* ---------- UH-60 ---------- badan 15,26 × 2,36 m, rotor Ø 16,36 (4 bilah ujung menyapu), tinggi 5,13.
   Ciri: hidung landai kaca lebar, kabin rendah panjang berpintu geser, dua mesin mengapit punggung, roda ekor jauh di belakang, sirip ekor miring dengan rotor 4 bilah di kiri pilot, stabilo besar. */
aset('heli-angkut-serbaguna-79', {
  nama: 'Helikopter angkut serbaguna 1979', kelompok: 'Helikopter angkut pasukan', acuan: 'UH-60L', tahun: 1979,
  ukuran: ukur({ D: 16.36, n: 4, a0: 45, badan: [-4.35, 11.6], T: 5.13 }),
}, { cat: '#6d7355', kabin: '#3a3d36' }, K => {
  const lam = new Lambung([[-4.35, .62, .6, 1.3, 2.4], [-3.9, .84, .5, 1.52, 2.6], [-3.4, 1.0, .45, 1.8, 2.8], [-2.6, 1.13, .42, 2.24, 3.2], [-2.0, 1.18, .42, 2.36, 3.6], [-.5, 1.18, .42, 2.38, 3.8], [1.9, 1.16, .42, 2.38, 3.6], [3.2, .84, .74, 2.34, 3], [4.6, .5, 1.05, 2.2, 2.6], [8.4, .28, 1.36, 2.0, 2.3], [9.7, .14, 1.52, 1.95, 2.2]], { hidung: [.55, .98, 2.2] });
  const pintu = [[-1.25, .72], [.55, .72], [.55, 2.12], [-1.25, 2.12]];
  K.kulitUtama(lam, {
    ruang: [-3.75, 1.85], dasar: .55, langit: 2.3,
    kaca: [JY([[.07, 1.42], [.8, 1.36], [.8, 2.12], [.07, 2.14]], [-4.2, -2.5], { dua: true }), JX([[-3.32, 1.2], [-2.02, 1.2], [-2.02, 2.06], [-2.66, 2.08], [-3.1, 1.72]], [.9, 5]), JX(segi(-1.85, 1.3, -1.42, 2.06), [.4, 5]),
      JY([[.28, .62], [.66, .7], [.7, 1.0], [.3, 1.0]], [-4.4, -3.6], { dua: true, r: .1 })],
    bukaan: [JX(pintu, [.4, 5])],
    garis: { cincin: [-3.6, 3.1, 4.7, 6.4, 8.1], datar: [[1.1, 1.95, 4.6]], pintu: [JX(segi(3.5, 1.35, 4.2, 1.85), [.2, 3], { r: .04 }), JX(segi(5.2, 1.5, 5.8, 1.85), [.1, 3], { r: .04 }), JX([[-3.42, .66], [-1.95, .62], [-1.95, 2.14], [-2.72, 2.18], [-3.2, 1.8]], [.4, 5])] },
  });
  K.pintuGeser(pintu, 1.86, { jendela: [segi(-1.12, 1.25, -.42, 1.98), segi(-.28, 1.25, .42, 1.98)] });
  // punggung: rumah roda gigi + dua mesin
  const dek = new Lambung([[-2.15, .34, 2.1, 2.42, 2.6], [-1.3, .56, 2.1, 2.82, 2.8], [-.2, .68, 2.1, 2.98, 3], [1.6, .66, 2.1, 2.94, 3], [2.9, .4, 2.1, 2.66, 2.6], [3.7, .16, 2.1, 2.36, 2.4]], { hidung: [.5, 2.35, 2] });
  K.tutup('punggung', dek.loft());
  DUA.forEach(([s, n]) => {
    const m = new Lambung([[-.35, .27, 2.34, 2.88, 2.4], [.2, .33, 2.26, 2.94, 2.8], [1.6, .34, 2.24, 2.92, 2.8], [2.5, .28, 2.3, 2.82, 2.4]], { xc: s * .84, seg: 24 });
    K.nasel(`mesin_${n}`, m, { isap: .3, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .9, 2.35, 2.58, .25, .72, { yaw: 28 });
    K.kisi(`kisi_${n}`, [[s * 1.172, .9, 2.58]], .012, .3, { n: 6 });
    // roda utama + penopang seret
    K.roda(`roda_${n}`, s * 1.18, -1.3, .33, .24, { s, batang: [[[s * .95, -2.0, .75]], [[s * 1.1, -1.42, 1.0]]], r: .075, peredam: [[s * 1.18, -1.3, .4], [s * 1.12, -1.42, 1.35]] });
    K.add(`r_stabil_sayap${n}`, sayap(s, [[.06, 9.42, 1.02, 1.78, .12, 0], [2.0, 9.62, .8, 1.78, .1, 0], [2.19, 9.72, .56, 1.78, .1, 0]]), K.A);
  });
  K.porosnya('stabil', [0, 9.7, 1.78], ['x', -.1, .6]);
  // sirip ekor + rotor ekor miring
  K.add('sirip', sirip([[1.6, 7.95, 2.35, 0, .11], [2.25, 8.5, 1.75, 0, .12], [3.95, 9.85, 1.06, 0, .13], [4.05, 9.98, .85, 0, .1]]), K.A);
  K.add('ekor_kotak', bubutX([[0, 0], [.17, 0], [.14, .14], [.07, .26], [0, .26]], 1, 0.02, 9.98, 3.62, 16), K.G);
  K.rotorEkor([.3, 9.98, 3.62], 1.675, 4, { s: 1, lebar: .25, miring: -20, a0: 10 });
  K.roda('roda_ekor', 0, 7.35, .2, .14, { s: 1, batang: [[[0, 6.75, 1.3]]], r: .045, peredam: [[0, 7.35, .26], [0, 7.5, 1.3]] });
  K.rotor('rotor', [0, 0, 3.62], 8.18, 4, { a0: 45, lebar: .53, ujung: 'sapu', tiang: 2.95, kulai: .035, ujungBahan: null, strip: .95 });
  // isi
  K.lantai(.6, [-3.6, 1.82], { rusuk: 0 });
  K.sekat('sekat', 1.8, { zBawah: .55, zAtas: 2.3 });
  K.kokpit({ x: .46, y: -2.5, z: .98, lantai: .6, panel: [-3.12, 1.0, 1.42, 1.6], gaya: 'jarum', atas: [-2.35, 2.18] });
  const B = [[-.72, 1.4], [-.24, 1.4], [.24, 1.4], [.72, 1.4]];
  K.bangku('bangku', [...B.map(([x, y]) => [x, y, .6, 0]), ...B.map(([x]) => [x, -.05, .6, 180])]);
  B.forEach(([x], i) => { K.duduk(x, 1.4, 1.05, 0, `pasukan belakang ${i + 1}`); K.duduk(x, -.05, 1.05, Math.PI, `pasukan depan ${i + 1}`); });
  // rincian
  K.jenjang([[-2.4, .62]]);
  K.wiper(lam, -3.7, -3.1);
  K.pitot(.5, -2.75, .4);
  K.pisau('antena', [[0, 3.9, 2.28], [0, 5.6, 1.12, -1], [0, 2.4, .46, -1]]);
  K.kawat('antena_kawat', [[4.2, 1.7], [5.4, 1.75], [6.6, 1.78], [7.8, 1.8]], { s: -1 });
  K.suar(0, 3.1, 2.6);
  K.lampuNav(1.2, 1.9, .9);
  K.sorot(.35, -3.0, .4);
  K.add('pemotong_kawat', `${prismaX([[-2.95, 2.05], [-2.6, 2.2], [-2.62, 2.62]], -.02, .02)} | add(${prismaX([[-3.75, .5], [-3.35, .46], [-3.6, .16]], -.02, .02)})`, HITAM);
  K.suarPanas('suar_panas', [[.62, 4.05, 1.55]]);
  K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.19, -1.92, 1.15], [s * .98, 2.9, 1.7], [s * .9, 3.1, 2.0]]));
});

/* ---------- OH-6 ---------- badan 7,01 m, rotor Ø 8,03 (4 bilah), tinggi 2,48. Ciri: badan telur, kaca hidung bulat besar, bak belakang berpintu terbuka, ekor pipa tipis, sirip V miring + sirip bawah. */
aset('heli-pengintai-telur-66', {
  nama: 'Helikopter pengintai kecil 1966', kelompok: 'Helikopter pengintai dan latih', acuan: 'OH-6A', tahun: 1966,
  ukuran: ukur({ D: 8.03, n: 4, a0: 45, badan: [-1.95, 5.3], T: 2.48 }),
}, { cat: '#6b7150' }, K => {
  const lam = new Lambung([[-1.95, .56, .56, 1.35, 2.1], [-1.4, .64, .42, 1.72, 2.2], [-.6, .69, .36, 1.94, 2.3], [.2, .69, .38, 1.96, 2.3], [.85, .56, .62, 1.88, 2.2], [1.5, .27, 1.1, 1.76, 2], [2.1, .12, 1.36, 1.62, 2], [4.75, .075, 1.5, 1.65, 2]], { hidung: [.95, 1.0, 2.1] });
  const dp = [[-1.08, .62], [-.3, .56], [-.3, 1.72], [-.86, 1.72], [-1.15, 1.35]], bl = [[-.18, .56], [.55, .62], [.55, 1.66], [-.18, 1.72]];
  K.kulitUtama(lam, {
    ruang: [-1.86, .72], dasar: .5, langit: 1.82, t: .035,
    kaca: [JY([[.035, .56], [.5, .66], [.52, 1.5], [.4, 1.78], [.035, 1.82]], [-3, -1.16], { dua: true, r: .1 })],
    bukaan: [JX(dp, [.3, 3]), JX(bl, [.3, 3])], bingkai: .02,
    garis: { cincin: [.8, 1.52, 2.6], pintu: [] },
  });
  K.tutup('punggung', new Lambung([[-.75, .16, 1.7, 1.98, 2.2], [-.2, .24, 1.7, 2.1, 2.4], [.5, .2, 1.7, 2.02, 2.4], [1.1, .1, 1.6, 1.84, 2]], { hidung: [.3, 1.95], seg: 20 }).loft());
  K.nasel('isap', new Lambung([[-.1, .14, 1.9, 2.1, 2.4], [.35, .16, 1.85, 2.08, 2.4], [.8, .1, 1.8, 1.96, 2.2]], { seg: 18 }), { isap: .12, t: .02 });
  K.knalpot('knalpot', 0, 1.4, 1.3, .09, .3, { naik: -10 });
  K.kisi('kisi', DUA.map(([s]) => [s * .47, 1.02, 1.3]), .012, .3, { n: 5 });
  K.ski({ x: 1.02, y0: -1.75, y1: .95, kaki: [-.85, .45], zBadan: .52, xBadan: .42, r: .038, naik: .22 });
  DUA.forEach(([s, n]) => K.add(`kaki_selubung_${n}`, gab([-.85, .45].map(y => prismaY(tumpul([[s * .5, .5], [s * .56, .66], [s * .97, .1], [s * .9, .08]], 0), y - .07, y + .07))), K.B));
  // sirip: dua sirip V (kanan pilot lebih panjang) + sirip bawah, rotor ekor 2 bilah di kiri pilot
  K.add('sirip_atas', sirip([[1.6, 4.15, .55, 0, .1], [2.42, 4.5, .4, -.42, .09]]), K.A);
  K.add('sirip_datar', sayap(-1, [[.03, 4.25, .5, 1.6, .1, 0], [1.05, 4.4, .38, 2.02, .09, 0]]), K.A);
  K.add('sirip_bawah', sirip([[.72, 4.62, .36, 0, .1], [1.55, 4.2, .55, 0, .1]]), K.A);
  K.add('bumper', pipa([[0, 4.7, .74], [0, 4.8, .55], [0, 4.95, .52]], .014), HITAM);
  K.add('ekor_kotak', silinder(.09, .22, .1, 4.72, 1.58, 'x', 14), K.G);
  K.rotorEkor([.23, 4.72, 1.58], .65, 2, { s: 1, lebar: .12, a0: 65 });
  K.rotor('rotor', [0, 0, 2.32], 4.015, 4, { a0: 45, lebar: .172, tiang: 2.02, kulai: .035, akar: .13, k: 1.15 });
  K.lantai(.54, [-1.7, .7], { tebalKulit: .035 });
  K.sekat('sekat', -.24, { tebalKulit: .035, zAtas: 1.05, zBawah: .5 });
  K.sekat('sekat_belakang', .7, { tebalKulit: .035, zBawah: .5, zAtas: 1.8 });
  K.kokpit({ x: .3, y: -.58, z: .78, lantai: .54, panel: [-1.28, .78, 1.12, .5], gaya: 'jarum', kursi: 'polos', konsol: false });
  K.add('bangku_belakang', `${kotak(1.0, .42, .14, 0, .28, .68, .03)} | add(${kotak(1.0, .08, .55, 0, .56, 1.0, .03, [-8, 0, 0])})`, KANVAS);
  K.duduk(.27, .3, .75, 0, 'pasukan kiri', .2); K.duduk(-.27, .3, .75, 0, 'pasukan kanan', .2);
  // senapan putar di sisi kiri pilot + granat asap di rak
  K.add('mg_dudukan', `${kotak(.36, .2, .1, .74, -.05, .74, .02)} | add(${kotak(.26, .5, .3, .82, .1, .62, .05)})`, K.B);
  K.add('mg', `${gab(lingkar(6, .035, (a, b) => silinder(.012, .75, .96 + a, -.55, .72 + b, 'y', 6)))} | add(${silinder(.055, .05, .96, -.88, .72, 'y', 14)}) | add(${silinder(.055, .05, .96, -.55, .72, 'y', 14)}) | add(${silinder(.075, .38, .96, -.02, .72, 'y', 14)})`, SENJATA);
  K.pitot(.2, -1.45, .5, { atas: false });
  K.pisau('antena', [[0, 1.9, 1.66], [0, .5, .42, -1]], .3, .12);
  K.suar(0, .85, 1.9, .045); K.lampuNav(.69, .1, 1.15); K.sorot(0, -1.4, .44, .08);
});

/* ---------- keluarga AH-64 ---------- badan 14,97 m, rotor Ø 14,63 (4 bilah menyapu), sayap 5,23, tinggi 4,3 (radar tiang 4,95).
   Ciri: kokpit bertingkat berkaca datar, pipi tebal di kiri-kanan, dua mesin menggantung di bahu, meriam rantai di perut di antara roda, menara optik bundar di hidung, rotor ekor berbentuk X (55°/125°). */
function pemburuTank(K, { radar = false } = {}) {
  const lam = new Lambung([[-4.6, .3, 1.2, 1.78, 3.4], [-4.0, .43, 1.0, 1.95, 3.6], [-3.2, .52, .88, 2.1, 3.8], [-2.2, .57, .84, 2.4, 3.8], [-1.2, .6, .84, 2.78, 3.6], [0, .62, .86, 2.98, 3.4], [1.6, .6, .98, 2.92, 3.2], [3.0, .42, 1.18, 2.52, 2.8], [4.6, .28, 1.38, 2.16, 2.6], [8.0, .2, 1.62, 2.12, 2.5], [9.35, .13, 1.74, 2.1, 2.4]], { hidung: [.3, 1.5, 2.4, .5] });
  const kan = new Lambung([[-4.0, .3, 1.2, 1.9, 6], [-3.45, .41, 1.2, 2.6, 7], [-2.42, .45, 1.2, 2.72, 7], [-2.3, .45, 1.2, 2.8, 7], [-1.75, .47, 1.2, 3.14, 7], [-.95, .47, 1.2, 3.14, 7], [-.45, .44, 1.2, 2.95, 7]], { n: 1, seg: 32 });
  K.kulitUtama(lam, {
    kurang: [kan.loft(-.05, -3.9, -.6)], bak: [-3.9, -.6],
    garis: { cincin: [-.35, 1.5, 3.1, 4.6, 6.3, 8.0], datar: [[1.95, 3.2, 8.0]], pintu: [JX(segi(.0, 1.1, .8, 1.55), [.2, 3], { r: .04 }), JX(segi(3.4, 1.5, 4.2, 1.9), [.2, 3], { r: .04 }), JX(segi(5.0, 1.65, 5.7, 1.95), [.1, 3], { r: .04 })] },
  });
  K.lam = lam;
  K.kanopi(kan, [
    JY([[-.3, 1.9], [.3, 1.9], [.34, 2.53], [-.34, 2.53]], [-4.3, -3.3], { r: .03 }),
    JX([[-3.6, 2.2], [-3.38, 2.5], [-2.52, 2.62], [-2.52, 1.95], [-3.62, 1.95]], [.2, 3], { r: .03 }), JX([[-2.36, 2.0], [-2.36, 2.68], [-1.74, 3.03], [-1.6, 3.03], [-1.6, 2.35]], [.2, 3], { r: .03 }), JX([[-1.5, 2.4], [-1.5, 3.03], [-.98, 3.03], [-.62, 2.88], [-.62, 2.7]], [.2, 3], { r: .03 }),
    JZ(segi(-.36, -3.36, .36, -2.52), [2.5, 3], { r: .03 }), JZ(segi(-.36, -2.26, .36, -1.82), [2.6, 3.4], { r: .03 }), JZ(segi(-.37, -1.66, .37, -1.02), [2.9, 3.4], { r: .03 }),
  ], { bak: 2.2 });
  K.kokpit({ satu: true, y: -2.85, z: 1.42, lantai: 1.22, panel: [-3.45, 1.6, 1.98, .6], nama: 'a' });
  K.kokpit({ satu: true, y: -1.35, z: 1.86, lantai: 1.45, panel: [-2.02, 2.0, 2.4, .66], nama: 'b' });
  K.titik.duduk[0][4] = 'penembak'; K.titik.duduk[1][4] = 'pilot';
  // hidung: menara optik kembar + mata malam di atasnya
  K.add('r_mata_drum', `${silinder(.24, .3, -.2, -4.72, 1.32, 'x', 22)} | add(${silinder(.2, .3, .2, -4.72, 1.32, 'x', 22)}) | add(${kotak(.12, .3, .3, 0, -4.68, 1.36, .03)})`, K.B);
  K.add('r_mata_lensa', `${kotak(.22, .03, .22, -.2, -4.945, 1.34, .01)} | add(${silinder(.1, .03, .2, -4.915, 1.36, 'y', 18)})`, LENSA);
  K.porosnya('mata', [0, -4.66, 1.32], ['y', -1, 1]);
  K.add('mata_leher', silinder(.17, .3, 0, -4.6, 1.5, 'z', 18), K.G);
  K.add('mata_malam', `${bola(.15, .17, .13, 0, -4.62, 1.88, 16)} | add(${silinder(.08, .12, 0, -4.6, 1.76, 'z', 14)})`, K.B);
  K.add('mata_malam_lensa', silinder(.075, .03, 0, -4.785, 1.88, 'y', 14), LENSA);
  K.dagu(0, -2.75, .84, { p: 1.45, kubah: false, k: 1.05 });
  DUA.forEach(([s, n]) => {
    // pipi peralatan
    K.tutup(`pipi_${n}`, new Lambung([[-3.75, .1, 1.12, 1.62, 3], [-3.1, .24, .98, 1.74, 3.4], [-1.2, .27, .92, 1.72, 3.6], [.1, .2, .96, 1.6, 3.2], [.75, .06, 1.1, 1.5, 3]], { xc: s * .55, seg: 20, hidung: [.3, 1.4, 2.2, .3] }).loft());
    K.add(`pipi_garis_${n}`, `${kotak(.02, .02, .6, s * .823, -2.2, 1.33)} | add(${kotak(.02, .02, .6, s * .823, -1.2, 1.32)})`, K.G);
    const m = new Lambung([[-.75, .3, 2.0, 2.62, 2.2], [-.3, .38, 1.9, 2.74, 2.4], [1.2, .39, 1.88, 2.72, 2.6], [2.1, .3, 1.98, 2.62, 2.6]], { xc: s * .98, seg: 24 });
    K.nasel(`mesin_${n}`, m, { isap: .3, bibir: K.B });
    K.add(`mesin_kerucut_${n}`, bubutY([[0, -.3], [.16, -.3], [.12, -.05], [0, .06]], s * .98, -.7, 2.31, 16), K.G);
    // pelunak panas: kotak berlubang tiga menghadap keluar-belakang
    K.tutup(`knalpot_${n}`, new Lambung([[1.9, .26, 2.02, 2.6, 4], [2.5, .34, 1.98, 2.62, 4.5], [3.15, .3, 2.0, 2.56, 4.5]], { xc: s * 1.02, seg: 20 }).loft(), K.G);
    K.ulang(`knalpot_celah_${n}`, kotak(.05, .34, .13, 0, 0, 0, .01), [2.13, 2.29, 2.45].map(z => [s * 1.34, 2.82, z]), HITAM);
    K.kisi(`kisi_${n}`, [[s * 1.372, .5, 2.32]], .012, .32, { n: 6 });
    // sayap pendek + gantungan
    K.add(`sayap_${n}`, sayap(s, [[.5, -.05, 1.25, 1.72, .14, 0], [2.45, .22, .86, 1.72, .12, 0], [2.61, .32, .6, 1.72, .1, 0]]), K.A);
    K.tiang(`gantung_${n}`, [[s * 1.55, .6, 1.68], [s * 2.3, .65, 1.68]], .24, .7);
    K.rudalan(`rudal_${n}`, [[-.17, 1.32], [.17, 1.32], [-.17, 1.0], [.17, 1.0]].map(([a, z]) => [s * 1.55 + a, .5, z]), .089, 1.65);
    K.add(`rak_${n}`, `${kotak(.09, 1.3, .52, s * 1.55, .55, 1.2, .02)}`, K.G);
    K.tabungRoket(`roket_${n}`, [[s * 2.3, .5, 1.22]], .2, 1.65, { n: 19 });
    K.roda(`roda_${n}`, s * .92, -1.55, .33, .25, { s, batang: [[[s * .55, -.55, 1.08]]], r: .08, peredam: [[s * .9, -1.5, .45], [s * .62, -1.75, 1.35]] });
    K.add(`r_stabil_${n}`, sayap(s, [[.05, 8.75, .95, 1.6, .11, 0], [1.6, 8.95, .72, 1.6, .1, 0], [1.72, 9.05, .5, 1.6, .1, 0]]), K.A);
    K.gagang(`gagang_${n}`, [[s * .63, -.7, 2.35], [s * .62, -.4, 1.9]]);
  });
  K.porosnya('stabil', [0, 9.0, 1.6], ['x', -.1, .5]);
  K.tutup('punggung', new Lambung([[-.75, .3, 2.6, 2.95, 3], [0, .42, 2.6, 3.2, 3], [1.5, .4, 2.6, 3.12, 3], [2.9, .22, 2.3, 2.66, 2.6]], { hidung: [.35, 2.9, 2.2, .3] }).loft());
  K.add('sirip', sirip([[1.75, 7.9, 1.75, 0, .13], [2.2, 8.25, 1.4, 0, .14], [3.95, 9.35, .85, 0, .14], [4.05, 9.45, .7, 0, .1]]), K.A);
  K.add('ekor_kotak', bubutX([[0, 0], [.15, 0], [.12, .16], [.06, .3], [0, .3]], 1, .04, 9.3, 3.28, 16), K.G);
  K.rotorEkor([.38, 9.3, 3.28], 1.395, 4, { s: 1, lebar: .25, sudut: [20, 75, 200, 255] });
  K.roda('roda_ekor', 0, 9.0, .2, .14, { batang: [[[0, 8.3, 1.72]]], r: .05, peredam: [[0, 8.98, .25], [0, 9.05, 1.75]] });
  K.rotor('rotor', [0, 0, 3.72], 7.315, 4, { a0: 45, lebar: .53, ujung: 'sapu', tiang: 3.1, ujungBahan: null, strip: .95, kulai: .032 });
  if (radar) {   // radar milimeter di atas tiang: kubah pipih seperti keju
    K.add('radar_leher', silinder(.12, .5, 0, 0, 4.06, 'z', 16), BESI);
    K.add('radar', `${bubut([[0, 0], [.42, 0], [.62, .12], [.66, .3], [.6, .48], [.36, .6], [0, .62]], 30)} | move(0,0,4.32)`, K.A);
    K.add('radar_garis', `${silinder(.668, .02, 0, 0, 4.62, 'z', 30)}`, K.G);
  }
  K.pisau('antena', [[0, 4.2, 2.24], [0, 1.2, .95, -1], [0, 3.6, 1.24, -1]]);
  K.pitot(.42, .2, .3);
  K.lampuNav(2.6, .55, 1.76); K.suar(0, 2.4, 2.88, .05);
  K.suarPanas('suar_panas', [[.29, 5.4, 1.8]]);
  K.add('pemotong_kawat', `${prismaX([[-.75, 3.1], [-.45, 3.05], [-.45, 3.5]], -.02, .02)} | add(${prismaX([[-3.6, .95], [-3.2, .92], [-3.45, .62]], -.02, .02)})`, HITAM);
}
aset('heli-serang-pemburu-tank-84', { nama: 'Helikopter pemburu tank 1984', kelompok: 'Helikopter serang', acuan: 'AH-64A', tahun: 1984, ukuran: ukur({ D: 14.63, n: 4, a0: 45, badan: [-5.0, 10.7], T: 4.67 }) }, { cat: '#6c7155', kabin: '#34362f' }, K => pemburuTank(K));
aset('heli-serang-radar-tiang-11', { nama: 'Helikopter serang radar tiang 2011', kelompok: 'Helikopter serang', acuan: 'AH-64E', tahun: 2011, ukuran: ukur({ D: 14.63, n: 4, a0: 45, badan: [-5.0, 10.7], T: 4.95 }) }, { cat: '#737863', kabin: '#34362f' }, K => pemburuTank(K, { radar: true }));

/* ---------- keluarga AH-1 ---------- Ciri: badan setipis papan (0,98 m), kanopi panjang menyatu, ski, sayap pendek di tengah, menara dagu, sirip ekor miring ke belakang.
   G: 1 mesin, rotor 2 bilah Ø 13,41, badan 13,59, tinggi 4,12. Z: 2 mesin, 4 bilah Ø 14,63, badan 14,9, bola optik di hidung, rudal di ujung sayap, tinggi 4,37. */
function kobra(K, baru) {
  const lam = new Lambung(baru
    ? [[-4.9, .3, 1.0, 1.5, 2.6], [-4.3, .4, .84, 1.68, 2.8], [-3.2, .47, .72, 1.85, 3], [-1.8, .5, .66, 1.98, 3.2], [-.6, .52, .66, 2.2, 3.2], [1.0, .52, .7, 2.3, 3.2], [2.4, .45, .92, 2.2, 3], [3.6, .32, 1.15, 1.96, 2.6], [7.6, .18, 1.5, 1.92, 2.4], [8.6, .12, 1.6, 1.95, 2.4]]
    : [[-4.1, .26, 1.02, 1.5, 2.4], [-3.6, .36, .86, 1.62, 2.6], [-2.8, .43, .74, 1.74, 2.8], [-1.6, .47, .66, 1.86, 3], [-.6, .49, .64, 2.1, 3], [.8, .49, .68, 2.25, 3], [2.2, .42, .9, 2.12, 2.8], [3.3, .3, 1.12, 1.86, 2.5], [7.2, .15, 1.46, 1.8, 2.3], [8.3, .1, 1.58, 1.86, 2.3]], { hidung: [.45, 1.24, 2.2, .1] });
  const kan = baru
    ? new Lambung([[-4.25, .24, 1.0, 1.72, 3], [-3.6, .38, 1.0, 2.3, 3.2], [-2.9, .43, 1.0, 2.52, 3.2], [-2.0, .45, 1.0, 2.74, 3.2], [-1.2, .45, 1.0, 2.82, 3.2], [-.5, .42, 1.0, 2.76, 3.2]], { n: 3, seg: 28 })
    : new Lambung([[-3.62, .2, 1.0, 1.62, 2.8], [-3.0, .36, 1.0, 2.12, 2.8], [-2.3, .42, 1.0, 2.36, 2.8], [-1.5, .43, 1.0, 2.52, 2.8], [-.9, .42, 1.0, 2.54, 2.8], [-.35, .38, 1.0, 2.46, 2.8]], { n: 3, seg: 28 });
  const Y = baru ? [-4.2, -3.55, -2.45, -1.55, -.62] : [-3.56, -3.0, -1.98, -1.18, -.48], zk = baru ? 1.98 : 1.82;
  K.kulitUtama(lam, { kurang: [kan.loft(-.05, kan.y0 + .08, kan.y1 - .1)], bak: [kan.y0, kan.y1], garis: { cincin: [-.3, 1.3, 2.6, 4.4, 6.2], pintu: [JX(segi(.0, .9, .7, 1.5), [.2, 3], { r: .05 }), JX(segi(1.5, 1.2, 2.2, 1.75), [.2, 3], { r: .05 }), JX(segi(2.9, 1.3, 3.5, 1.65), [.1, 3], { r: .05 })] } });
  K.kanopi(kan, [
    ...Y.slice(0, -1).map((y, i) => [y + .04, Y[i + 1] - .04]).map(([a, b], i) => JX([[a, zk - .22 + i * .03], [b, zk - .19 + i * .03], [b, 4], [a, 4]], [.05, 3], { r: .03 })),
  ], { bak: zk + .1 });
  if (baru) {
    K.kokpit({ satu: true, y: -3.05, z: 1.2, lantai: 1.02, panel: [-3.65, 1.32, 1.7, .56], nama: 'a' });
    K.kokpit({ satu: true, y: -1.55, z: 1.52, lantai: 1.02, panel: [-2.18, 1.62, 2.02, .6], nama: 'b' });
  } else {
    K.kokpit({ satu: true, y: -2.5, z: 1.14, lantai: 1.02, panel: [-3.05, 1.24, 1.56, .5], nama: 'a', gaya: 'jarum' });
    K.kokpit({ satu: true, y: -1.15, z: 1.32, lantai: 1.02, panel: [-1.75, 1.44, 1.84, .56], nama: 'b', gaya: 'jarum' });
  }
  K.titik.duduk[0][4] = 'penembak'; K.titik.duduk[1][4] = 'pilot';
  DUA.forEach(([s, n]) => {
    if (baru) {
      K.nasel(`mesin_${n}`, new Lambung([[-.35, .22, 2.12, 2.62, 2.6], [.1, .3, 2.0, 2.74, 2.8], [1.6, .3, 2.0, 2.7, 2.8], [2.5, .2, 2.1, 2.5, 2.4]], { xc: s * .52, seg: 22 }), { isap: .22, bibir: K.B });
      K.knalpot(`knalpot_${n}`, s * .5, 2.35, 2.32, .2, .75, { yaw: 24, naik: 8 });
      K.add(`sayap_${n}`, sayap(s, [[.42, -.2, 1.15, 1.52, .16, 0], [2.0, .05, .85, 1.52, .13, 0], [2.15, .1, .75, 1.52, .11, 0]]), K.A);
      K.tiang(`gantung_${n}`, [[s * 1.1, .4, 1.48], [s * 1.75, .42, 1.48]], .2, .65);
      K.rudalan(`rudal_${n}`, [[-.15, 1.16], [.15, 1.16], [-.15, .88], [.15, .88]].map(([a, z]) => [s * 1.75 + a, .35, z]), .085, 1.6);
      K.add(`rak_${n}`, kotak(.08, 1.2, .44, s * 1.75, .4, 1.06, .02), K.G);
      K.tabungRoket(`roket_${n}`, [[s * 1.1, .35, 1.08]], .2, 1.6, { n: 19 });
      K.rudalan(`ujung_${n}`, [[s * 2.26, .1, 1.56]], .064, 2.85, { bahan: CAT('#c9cac3', .5), rel: false, sirip: .13 });
      K.kisi(`kisi_${n}`, [[s * .822, .8, 2.38]], .012, .26, { n: 5 });
      K.add(`sirip_ujung_${n}`, sirip([[1.35, 7.0, .62, s * 1.32, .08], [2.05, 7.12, .5, s * 1.32, .08]]), K.A);
      K.add(`stabil_${n}`, sayap(s, [[.08, 6.95, .72, 1.68, .1, 0], [1.34, 7.0, .6, 1.68, .1, 0]]), K.A);
    } else {
      K.kisi(`isap_${n}`, [[s * .51, .1, 2.0, .055]], .02, .34, { n: 7 });
      K.add(`sayap_${n}`, sayap(s, [[.4, -.25, 1.0, 1.42, .16, 0], [1.5, .0, .72, 1.42, .13, 0], [1.62, .08, .5, 1.42, .11, 0]]), K.A);
      K.tiang(`gantung_${n}`, [[s * .88, .2, 1.38], [s * 1.45, .28, 1.38]], .16, .55);
      K.tabungRoket(`roketa_${n}`, [[s * .88, .15, 1.04]], .19, 1.5, { n: 19 });
      K.tabungRoket(`roketb_${n}`, [[s * 1.45, .22, 1.1]], .13, 1.35, { n: 7 });
      K.add(`stabil_${n}`, sayap(s, [[.08, 5.0, .8, 1.58, .1, 0], [1.05, 5.12, .6, 1.58, .1, 0]]), K.A);
    }
    K.gagang(`gagang_${n}`, [[s * (lam.x(-.9, 1.5) + .0), -.9, 1.5], [s * lam.x(2.3, 1.7), 2.3, 1.7]]);
  });
  const zr = baru ? 3.72 : 3.62;
  K.tutup('punggung', new Lambung(baru ? [[-.62, .34, 2.0, 2.7, 3], [0, .4, 2.0, 2.98, 3], [1.3, .36, 2.0, 2.86, 3], [2.8, .16, 1.9, 2.32, 2.4]] : [[-.5, .3, 1.9, 2.4, 2.8], [0, .36, 1.9, 2.66, 2.8], [1.2, .36, 1.9, 2.6, 2.8], [2.3, .26, 1.8, 2.3, 2.4]], { hidung: [.35, 2.4, 2.2, .4] }).loft());
  if (!baru) K.knalpot('knalpot', 0, 2.1, 2.28, .24, .75, { naik: 14 });
  const e = baru ? 0.45 : 0;
  K.add('sirip', sirip([[1.6, 7.0 + e, 1.5, 0, .12], [2.0, 7.35 + e, 1.2, 0, .13], [3.45, 8.35 + e, .78, 0, .13], [3.56, 8.46 + e, .62, 0, .1]]), K.A);
  K.add('ekor_kotak', silinder(.11, .3, .14, 8.35 + e, 3.1, 'x', 16), K.G);
  if (baru) K.rotorEkor([.32, 8.35 + e, 3.1], 1.485, 4, { s: 1, lebar: .22, a0: 35 }); else K.rotorEkor([-.32, 8.35, 3.1], 1.3, 2, { s: -1, lebar: .21, a0: 60 });
  K.add('bumper', pipa([[0, 7.7 + e, 1.6], [0, 8.25 + e, 1.2], [0, 8.5 + e, 1.17]], .022), HITAM);
  if (baru) {
    K.rotor('rotor', [0, 0, zr], 7.315, 4, { a0: 45, lebar: .63, tiang: 2.9, hub: 'karet', ujung: 'lancip', ujungBahan: null, strip: .95, kulai: .03 });
    K.mata('mata', 0, -4.95, 1.28, .27, { gantung: 0, gerak: true });
    K.add('mata_leher', silinder(.18, .3, 0, -4.78, 1.28, 'y', 18), K.G);
    K.dagu(0, -3.85, .72, { jenis: 'gatling', p: 1.2 });
  } else {
    K.rotor('rotor', [0, 0, zr], 6.705, 2, { a0: 90, lebar: .69, hub: 'goyang', tiang: 2.6, kulai: .02, akar: .1 });
    K.dagu(0, -3.0, .74, { jenis: 'gatling6', p: .62, bahan: K.A });
    K.add('r_laras_granat', `${silinder(.055, .4, .13, -3.3, .72, 'y', 12)}`, SENJATA);
    K.sorot(0, -3.95, .98, .08);
  }
  K.ski(baru ? { x: 1.12, y0: -3.0, y1: 1.35, kaki: [-1.75, .75], zBadan: .72, xBadan: .4, naik: .22 } : { x: 1.06, y0: -2.55, y1: 1.4, kaki: [-1.35, .75], zBadan: .7, xBadan: .38, naik: .2 });
  K.pisau('antena', [[0, 3.4, lam.z(3.4) - .01], [0, 2.6, .98, -1]]);
  K.pitot(.0001, kan.y1 + .15, .3, { satu: 1, lam: new Lambung([[-9, 1, 0, baru ? 2.82 : 2.5], [9, 1, 0, baru ? 2.82 : 2.5]], { n: 1 }), t: .1 });
  K.lampuNav(lam.x(1.3, 1.9), 1.3, 1.9); K.suar(0, 2.0, baru ? 2.62 : 2.38, .05);
}
aset('heli-serang-ramping-67', { nama: 'Helikopter serang ramping 1967', kelompok: 'Helikopter serang', acuan: 'AH-1G', tahun: 1967, ukuran: ukur({ D: 13.41, n: 2, a0: 90, badan: [-4.1, 9.65], T: 4.12, W: 3.24, c: .1 }) }, { cat: '#6a6f4e', kabin: '#36382f' }, K => kobra(K, false));
aset('heli-serang-ramping-10', { nama: 'Helikopter serang ramping 2010', kelompok: 'Helikopter serang', acuan: 'AH-1Z', tahun: 2010, ukuran: ukur({ D: 14.63, n: 4, a0: 45, badan: [-5.15, 10.3], T: 4.37, c: .08 }) }, { cat: '#8a9398', cat2: '#737c82', kabin: '#35383a' }, K => kobra(K, true));

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli.mjs', ASET);
