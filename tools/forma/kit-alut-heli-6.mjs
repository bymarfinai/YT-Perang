// Kit alutsista: helikopter, bagian 6 (angkut berat, rotor ganda, rotor miring, dan generasi baru).
import { tulis } from './alat-perang.mjs';
import {
  Lambung, isiKabin, landai, pendorong, JX, JY, JZ, segi, ukur, pendaftar, gab, tumpul, ALU, LENSA, KUNING,
  sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex, P,
  HITAM, BENING, KANVAS, KANVAS_TUA, KROM, BESI, SENJATA,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);
export const BERAT = 'Helikopter angkut berat', BARU = 'Rotor miring dan generasi baru';
const berhadapan = (x, Y) => Y.flatMap(y => [[x, y, -90], [-x, y, 90]]);
const bundar = (y, z, r, x0 = .8) => JX(lingkar(12, r, (a, b) => [y + a, z + b]), [x0, 6], { r: 0 });

/* ---------- CH-47F ---------- badan 15,9, dua rotor Ø 18,29 (3 bilah), panjang total 30,1, tinggi 5,7. Ciri: DUA rotor depan-belakang, tiang belakang tinggi, dua mesin menempel di kiri-kanan tiang belakang, tangki panjang menempel sepanjang sisi bawah, empat kaki roda, pintu landai belakang, jendela bundar. */
export function chinook(K, { dalam = null } = {}) {
  const lam = new Lambung([[-7.8, .5, 1.1, 1.75, 2.2], [-7.3, .84, .9, 2.12, 2.4], [-6.6, 1.1, .78, 2.72, 2.8], [-5.8, 1.24, .72, 3.02, 3.6], [-5.0, 1.27, .7, 3.08, 4], [4.4, 1.27, .7, 3.08, 4], [5.6, 1.25, 1.08, 3.08, 3.8], [7.2, 1.16, 1.62, 3.06, 3.4], [7.55, 1.02, 1.8, 3.0, 3]], { hidung: [.6, 1.38, 2.2], n: 4, seg: 28 });
  const L = landai({ y0: 4.45, z0: .84, y1: 7.0, z1: 1.68, zA: 2.86, w: 1.02, yb: 7.55, turun: .62 });
  const pt = [[-4.75, .86], [-3.95, .86], [-3.95, 2.62], [-4.75, 2.62]];
  K.kulitUtama(lam, { ruang: [-7.2, 7.4], dasar: .76, langit: 2.96, kurang: L.lubang, belah: dalam ? ['bukaa', dalam] : null,
    kaca: [JY([[.05, 1.72], [.62, 1.68], [.64, 2.46], [.05, 2.56]], [-8, -6.1], { dua: true, r: .05 }), JY([[.7, 1.68], [1.02, 1.64], [1.0, 2.3], [.72, 2.44]], [-7.8, -5.95], { dua: true, r: .04 }), JY([[.14, 1.16], [.62, 1.18], [.62, 1.56], [.14, 1.58]], [-8, -6.6], { dua: true, r: .07 }), JX([[-6.6, 1.6], [-5.75, 1.52], [-5.75, 2.62], [-6.35, 2.5]], [.7, 5], { r: .05 }), ...[-3.1, -1.7, -.3, 1.1, 2.5].map(y => bundar(y, 2.05, .23))],
    bukaan: [JX(pt, [.6, 5], { sisi: -1 })],
    garis: { cincin: [-5.3, -2.4, -1.0, .4, 1.8, 3.2, 4.3], pintu: [JX([[-6.75, 1.1], [-5.6, .9], [-5.6, 2.78], [-6.4, 2.7]], [.5, 5])] } });
  L.pasang(K);
  // tiang rotor depan & punggung penghubung & tiang belakang
  K.tutup('tiang_depan', new Lambung([[-7.05, .3, 2.6, 3.0, 2.4], [-6.5, .5, 2.6, 3.55, 2.6], [-5.9, .56, 2.7, 3.9, 2.8], [-5.0, .5, 2.8, 3.82, 2.6], [-4.0, .34, 2.8, 3.4, 2.6]], { hidung: [.3, 2.85, 2.2, .4], seg: 22 }).loft());
  K.tutup('punggung', new Lambung([[-4.4, .34, 2.9, 3.34, 3], [-3.6, .34, 2.9, 3.34, 3], [3.4, .36, 2.9, 3.36, 3], [4.6, .4, 2.9, 3.5, 3]], { seg: 18 }).loft());
  K.tutup('tiang_belakang', `loft([${[[2.7, 3.55, 4.4, .62], [3.4, 3.9, 4.05, .56], [4.4, 4.55, 3.0, .46], [4.95, 4.85, 2.35, .42]].map(([z, y, c, w]) => `(${z},${rr(y, c, w)})`).join(',')}])`);
  K.add('sekat_landai', gab(DUA.map(([s]) => prismaX([[7.42, 3.0], [7.9, 3.05], [7.9, 3.35], [7.42, 3.5]], s * .5 - .04, s * .5 + .04))), K.A);
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[4.85, .28, 3.14, 3.72, 2.1], [5.3, .39, 3.04, 3.82, 2.2], [6.6, .4, 3.02, 3.82, 2.2], [7.4, .3, 3.12, 3.7, 2.1]], { xc: s * 1.12, seg: 24 }), { isap: .3, bibir: ALU });
    K.add(`mesin_dudukan_${n}`, `${kotak(.65, 1.1, .16, s * .68, 5.9, 3.5, .04)}`, K.B);
    K.add(`saringan_${n}`, bubutY([[0, -.12], [.18, -.08], [.3, .12], [.32, .3], [0, .3]], s * 1.12, 4.68, 3.43, 20), K.G);
    K.knalpot(`knalpot_${n}`, s * 1.14, 7.35, 3.41, .29, .62, { yaw: 14 });
    // tangki panjang di sisi bawah
    K.tutup(`tangki_${n}`, new Lambung([[-4.6, .16, .86, 1.3, 2.6], [-4.1, .38, .66, 1.52, 3], [4.6, .38, .66, 1.52, 3], [5.6, .16, .92, 1.4, 2.6]], { xc: s * 1.42, seg: 20 }).loft());
    K.add(`tangki_pita_${n}`, gab([-2.6, -.4, 1.8].map(y => silinder(.09, .02, s * 1.805, y, 1.12, 'x', 14))), K.G);
    K.kisi(`kisi_${n}`, [[s * .5, 4.35, 3.95]], .012, .4, { n: 6 });
    K.roda(`rodad_${n}`, s * 1.6, -3.1, .38, .22, { roda: 2, batang: [[[s * 1.55, -3.1, .85]]], r: .07 });
    K.roda(`rodab_${n}`, s * 1.62, 3.76, .38, .24, { s, batang: [[[s * 1.5, 3.4, .95]], [[s * 1.5, 4.1, .95]]], r: .07 });
  });
  K.rotor('rotor', [0, -5.95, 4.5], 9.145, 3, { a0: -90, arah: 1, lebar: .81, tiang: 3.7, kulai: .034, akar: .16, strip: .9, k: .85 });
  K.rotor('rotorb', [0, 5.95, 5.5], 9.145, 3, { a0: 90, arah: -1, lebar: .81, tiang: 4.7, kulai: .034, akar: .16, strip: .9, k: .85 });
  K.pitot(.62, -7.2, .45, { atas: false }); K.wiper(lam, -7.1, -6.5, .35); K.suar(0, .4, 3.36, .06); K.lampuNav(1.8, -3.9, 1.1); K.pisau('antena', [[0, -2.4, 3.34], [0, 1.4, 3.34], [0, -1.4, .7, -1]]);
  K.sorot(.4, -6.6, .78); K.mata('mata', 0, -7.35, .72, .2, { gantung: 1 });
  K.add('kait_beban', gab([-2.6, 0, 2.6].map(y => `${kotak(.12, .3, .12, 0, y, .68, .02)} | add(${pipa([[0, y, .62], [0, y - .08, .48], [0, y + .06, .44], [0, y + .1, .52]], .025)})`)), BESI);
  K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.29, -5.5, 1.5]]));
  K.suarPanas('suar_panas', [[1.27, 4.9, 2.2], [-1.27, 4.9, 2.2]]);
  return { lam, pt };
}
const kotakP = (a, b) => `[${[[-a, -b], [a, -b], [a, b], [-a, b]].map(q => `(${q})`).join(',')}]`;
/** iris tiang ekor (denah) untuk loft ke atas: tepi depan y, panjang c, setengah lebar w */
const rr = (y, c, w) => { const N = 7, a = []; for (let i = 0; i <= N; i++) { const u = i / N, yy = y + c * u, t = w * Math.min(1, 1.25 * Math.sin(Math.PI * Math.min(1, u * 1.15 + .02) ** .72) ** .7 + .06); a.push([t, yy]); } return `[${[...a, ...a.slice().reverse().map(([x, yy]) => [-x, yy])].map(([x, yy]) => `(${x.toFixed(3)},${yy.toFixed(3)})`).join(',')}]`; };
aset('heli-angkut-rotor-ganda-06', { nama: 'Helikopter angkut rotor ganda 2006', kelompok: BERAT, acuan: 'CH-47F Chinook', tahun: 2006, ukuran: [15.9, 30.18, 5.7], buka: ['bukaa'] }, { cat: '#69704f', cat2: '#565c40', garis: '#454b33', kabin: '#454a3c' }, K => {
  chinook(K);
  isiKabin(K, { sekat: false, y: [-7.0, 4.42], z: .84, langit: 2.96, kok: { x: .6, y: -5.95, z: 1.28, panel: [-6.7, 1.2, 1.7, 1.75], atas: [-5.85, 2.84] }, bangku: berhadapan(.98, deret(-3.4, 4.0, 13)).filter(q => q[0] > 0 || q[1] > -3.7) });
  K.sekat('sekat_kokpit', -5.02, { zBawah: .8, zAtas: 2.96, pintu: [.85, 1.75, .84] });
  K.belahSisi({ y: [-6.75, 4.4], z: [.855, 2.84], belah: /^(badan|gagang)/, pindah: /^(tangki_(pita_)?l|roda[db]_l_|lampu_l|wiper_l)/ });
  K.titik.berdiri = [[0, .84, -3.9, 0, 'juru muat'], [.1, .84, 4.35, -1.57, 'penembak pintu'], [0, .84, .6, 0, 'pasukan berdiri']];
  K.titik.kamera = [[0, 2.3, -4.1, 0, 1.45, 5], [0, 2.3, 4.75, 0, 1.3, -5], [0, 2.4, 5.15, 0, 1.7, 7.4]];
});

/* ---------- CH-46 ---------- badan 13,7, dua rotor Ø 15,54 (3 bilah), total 25,7, tinggi 5,09. Ciri: lebih kecil dan ramping dari kakaknya, roda hidung ganda + dua TONJOLAN SAYAP pendek berisi roda di belakang, mesin tersembunyi di tiang belakang dengan dua lubang hisap bundar, hidung membulat turun. */
aset('heli-angkut-rotor-ganda-64', { nama: 'Helikopter angkut rotor ganda 1964', kelompok: BERAT, acuan: 'CH-46E Sea Knight', tahun: 1964, ukuran: [13.5, 25.7, 5.09] }, { cat: '#7d8580', cat2: '#676f6a', garis: '#4d5450', kabin: '#4d524c' }, K => {
  const lam = new Lambung([[-6.95, .5, 1.0, 1.6, 2.2], [-6.4, .8, .78, 1.98, 2.4], [-5.7, 1.0, .66, 2.5, 2.8], [-5.0, 1.09, .6, 2.72, 3.2], [-4.2, 1.1, .58, 2.76, 3.4], [3.6, 1.1, .58, 2.76, 3.4], [4.8, 1.08, 1.0, 2.76, 3.2], [6.0, .98, 1.5, 2.74, 3], [6.35, .84, 1.66, 2.68, 2.8]], { hidung: [.65, 1.25, 2.1], n: 4, seg: 28 });
  const L = landai({ y0: 3.65, z0: .7, y1: 5.85, z1: 1.52, zA: 2.56, w: .86, yb: 6.35, turun: .6 });
  const pt = [[-4.0, .74], [-3.2, .74], [-3.2, 2.34], [-4.0, 2.34]];
  K.kulitUtama(lam, { ruang: [-6.35, 6.2], dasar: .64, langit: 2.66, kurang: L.lubang,
    kaca: [JY([[.05, 1.5], [.56, 1.46], [.58, 2.14], [.05, 2.26]], [-7.2, -5.4], { dua: true, r: .05 }), JY([[.63, 1.46], [.9, 1.42], [.88, 2.0], [.65, 2.12]], [-7, -5.3], { dua: true, r: .04 }), JY([[.12, 1.0], [.54, 1.02], [.54, 1.36], [.12, 1.38]], [-7.2, -5.8], { dua: true, r: .06 }), JX([[-5.75, 1.42], [-4.95, 1.36], [-4.95, 2.26], [-5.55, 2.18]], [.6, 5], { r: .05 }), ...[-2.3, -1.1, .1, 1.3, 2.5].map(y => JX(segi(y, 1.62, y + .42, 2.05), [.6, 5], { r: .09 }))],
    bukaan: [JX(pt, [.5, 5], { sisi: -1 })], garis: { cincin: [-4.5, -2.7, -1.4, -.2, 1.0, 2.2, 3.4], pintu: [JX([[-5.9, .95], [-4.8, .78], [-4.8, 2.4], [-5.6, 2.36]], [.5, 5])] } });
  L.pasang(K);
  K.tutup('tiang_depan', new Lambung([[-6.1, .28, 2.35, 2.7, 2.4], [-5.6, .44, 2.35, 3.15, 2.6], [-5.05, .5, 2.4, 3.42, 2.8], [-4.3, .44, 2.5, 3.32, 2.6], [-3.4, .28, 2.5, 3.0, 2.6]], { hidung: [.3, 2.55, 2.2, .4], seg: 22 }).loft());
  K.tutup('punggung', new Lambung([[-3.7, .28, 2.6, 2.98, 3], [2.6, .3, 2.6, 3.0, 3], [3.6, .34, 2.6, 3.1, 3]], { seg: 16 }).loft());
  // tiang belakang besar: dua mesin di dalamnya
  K.tutup('tiang_belakang', `loft([${[[2.4, 2.6, 4.2, .82], [3.05, 2.95, 3.85, .8], [3.7, 3.5, 3.2, .6], [4.3, 4.0, 2.4, .42]].map(([z, y, c, w]) => `(${z},${rr(y, c, w)})`).join(',')}])`);
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[2.75, .22, 2.86, 3.32, 2], [3.15, .3, 2.76, 3.4, 2.1], [5.4, .3, 2.76, 3.38, 2.2], [6.3, .22, 2.84, 3.26, 2.1]], { xc: s * .52, seg: 22 }), { isap: .3, bibir: ALU });
    K.knalpot(`knalpot_${n}`, s * .56, 6.2, 3.06, .2, .5, { yaw: 20 });
    K.tutup(`tonjolan_${n}`, new Lambung([[1.9, .12, .9, 1.2, 2.4], [2.6, .56, .68, 1.38, 2.8], [4.2, .56, .7, 1.36, 2.8], [5.4, .12, 1.05, 1.3, 2.4]], { xc: s * 1.45, seg: 20 }).loft());
    K.roda(`roda_${n}`, s * 1.9, 3.35, .34, .22, { s: -s, batang: [[[s * 1.72, 3.2, .85]]], r: .06 });
  });
  K.rodaTegak('roda_hidung', 0, -4.6, .75, .26, .16, { roda: 2, r: .052 });
  isiKabin(K, { sekat: false, y: [-6.15, 3.62], z: .7, langit: 2.66, kok: { x: .5, y: -5.05, z: 1.12, panel: [-5.8, 1.06, 1.5, 1.5], gaya: 'jarum', atas: [-4.95, 2.52] }, bangku: berhadapan(.8, deret(-2.5, 3.2, 10)) });
  K.sekat('sekat_kokpit', -4.2, { zBawah: .66, zAtas: 2.66, pintu: [.75, 1.65, .7] });
  K.rotor('rotor', [0, -5.08, 4.02], 7.77, 3, { a0: -90, arah: 1, lebar: .48, tiang: 3.3, kulai: .034, strip: .9, k: .9 });
  K.rotor('rotorb', [0, 5.08, 4.88], 7.77, 3, { a0: 90, arah: -1, lebar: .48, tiang: 4.15, kulai: .034, strip: .9, k: .9 });
  K.pitot(.55, -6.3, .4, { atas: false }); K.wiper(lam, -6.3, -5.7, .3); K.suar(0, .4, 3.0, .055); K.lampuNav(2.0, 2.9, 1.05); K.pisau('antena', [[0, -1.4, 2.98], [0, -.6, .58, -1]]); K.sorot(.35, -5.8, .66);
  K.suarPanas('suar_panas', [[1.12, 2.0, 2.3], [-1.12, 2.0, 2.3]]);
});

/* ---------- keluarga CH-53 ---------- badan 22,3, rotor Ø 24,08 (7 bilah), panjang total 30,2, tinggi 8,97/8,66. Ciri: tujuh bilah, TIGA mesin besar, tonjolan samping besar, pipa isi bahan bakar panjang di hidung, sirip ekor miring ke kiri dengan rotor ekor miring dan stabilo sayap camar di kanan.
   E: tangki luar menggantung di ujung tonjolan. K: tonjolan jauh lebih lebar menerus, mesin lebih gemuk, ujung bilah menekuk turun, kokpit layar. */
function rajaMuat(K, { baru = false } = {}) {
  const w = baru ? 1.5 : 1.35;
  const lam = new Lambung([[-7.6, .55, 1.05, 1.75, 2.3], [-7.0, .92, .86, 2.12, 2.5], [-6.2, 1.18, .74, 2.8, 3], [-5.4, w * .96, .66, 3.1, 3.6], [-4.4, w, .62, 3.2, 4], [4.8, w, .62, 3.2, 4], [6.6, 1.15, 1.2, 3.16, 3.4], [8.2, .82, 1.95, 3.1, 2.8], [12.6, .5, 2.55, 3.08, 2.4], [13.6, .4, 2.62, 3.12, 2.4]], { hidung: [.6, 1.38, 2.2], n: 4, seg: 28 });
  const L = landai({ y0: 4.85, z0: .76, y1: 7.5, z1: 1.72, zA: 2.6, w: 1.0, yb: 7.8, turun: .6, daun: false });
  const pt = [[-4.9, .8], [-3.9, .8], [-3.9, 2.6], [-4.9, 2.6]];
  L.lubang.pop();
  K.kulitUtama(lam, { ruang: [-6.9, 7.3], dasar: .68, langit: 3.06, kurang: L.lubang,
    kaca: [JY([[.05, 1.72], [.62, 1.68], [.64, 2.5], [.05, 2.6]], [-7.9, -5.9], { dua: true, r: .05 }), JY([[.7, 1.68], [1.04, 1.64], [1.0, 2.34], [.72, 2.46]], [-7.6, -5.75], { dua: true, r: .04 }), JY([[.16, 1.12], [.62, 1.14], [.62, 1.54], [.16, 1.56]], [-7.9, -6.4], { dua: true, r: .07 }), JX([[-6.45, 1.6], [-5.5, 1.52], [-5.5, 2.62], [-6.2, 2.5]], [.7, 5], { r: .05 }), ...[-2.6, -1.2, 3.6].map(y => JX(segi(y, 1.85, y + .45, 2.4), [.6, 5], { r: .1 }))],
    bukaan: [JX(pt, [.6, 5], { sisi: -1 })],
    garis: { cincin: [-5.15, -3.4, 4.7, 8.4, 9.9, 11.4, 12.8], pintu: [JX([[-6.6, 1.05], [-5.3, .85], [-5.3, 2.8], [-6.25, 2.74]], [.5, 5])] } });
  L.pasang(K);
  K.tutup('punggung', new Lambung([[-3.9, .7, 2.9, 3.55, 2.6], [-2.6, 1.05, 2.9, 4.1, 2.8], [1.6, 1.1, 2.9, 4.25, 2.8], [4.2, .8, 2.9, 3.95, 2.6], [6.6, .4, 2.7, 3.35, 2.4]], { hidung: [.8, 3.25] }).loft());
  const mr = baru ? 1.12 : 1;
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-2.9, .36 * mr, 3.55 - .4 * mr, 3.55 + .4 * mr, 2.1], [-2.3, .46 * mr, 3.55 - .5 * mr, 3.55 + .5 * mr, 2.2], [.6, .47 * mr, 3.55 - .5 * mr, 3.55 + .5 * mr, 2.2], [1.4, .36 * mr, 3.55 - .38 * mr, 3.55 + .38 * mr, 2.1]], { xc: s * 1.5, seg: 24 }), { isap: .35, bibir: K.B });
    K.add(`mesin_lengan_${n}`, kotak(.8, 1.6, .3, s * 1.1, -.6, 3.5, .06), K.A);
    K.add(`saringan_${n}`, bubutY([[0, -.16], [.24, -.1], [.38, .12], [.38, .36], [0, .36]], s * 1.5, -3.1, 3.55, 22), K.G);
    K.knalpot(`knalpot_${n}`, s * 1.58, 1.3, 3.55, .33, .75, { yaw: 24 });
    if (baru) K.tutup(`tonjolan_${n}`, new Lambung([[-2.6, .2, .95, 1.5, 2.4], [-1.6, .78, .66, 1.86, 2.8], [3.8, .78, .66, 1.86, 2.8], [5.6, .16, 1.15, 1.6, 2.4]], { xc: s * 2.0, seg: 22 }).loft());
    else {
      K.tutup(`tonjolan_${n}`, new Lambung([[-1.9, .16, 1.0, 1.4, 2.4], [-1.0, .56, .7, 1.66, 2.8], [3.4, .56, .7, 1.66, 2.8], [4.9, .14, 1.1, 1.5, 2.4]], { xc: s * 1.72, seg: 22 }).loft());
      K.add(`gantung_${n}`, sayap(s, [[2.1, .1, 1.5, 1.32, .16, 0], [3.0, .3, 1.2, 1.55, .14, 0]]), K.A);
      K.add(`tangki_${n}`, badan([[-2.2, .08, .08, .08, 0], [-1.7, .3, .3, .3, 0], [-.8, .42, .42, .42, 0], [1.9, .42, .42, .42, 0], [2.9, .24, .24, .24, 0], [3.4, .06, .06, .06, 0]], { seg: 22, n: 2 }) + ` | move${P(s * 3.1, 0, 1.45)}`, K.A);
    }
    K.roda(`roda_${n}`, s * (baru ? 2.1 : 1.98), 2.0, .42, .26, { roda: 2, batang: [[[s * (baru ? 2.1 : 1.95), 1.8, .95]]], r: .075 });
    K.kisi(`kisi_${n}`, [[s * 1.09, 2.7, 3.55]], .012, .45, { n: 6 });
  });
  K.add('isap3', kotak(.75, .05, .34, 0, -3.62, 3.72, .08, [-32, 0, 0]), HITAM); K.knalpot('knalpot3', .6, 4.0, 3.75, .3, .75, { yaw: 34, naik: 8 });
  K.rodaTegak('roda_hidung', 0, -5.3, .85, .32, .2, { roda: 2, r: .065 });
  // pipa isi bahan bakar di kanan pilot
  K.add('pipa_isi', pipa(lengkung([[-.95, -5.2, .82], [-1.05, -6.4, .8], [-1.08, -8.0, .9], [-1.08, -9.6, .98]], 3), .085), K.B);
  K.add('pipa_isi_ujung', bubutY([[0, 0], [.1, 0], [.13, .08], [.11, .22], [.06, .28], [0, .28]], -1.08, -9.62, .98, 14), KROM);
  K.add('pipa_isi_klem', gab([-6.6, -5.8].map(y => kotak(.3, .1, .22, -.95, y, .86, .03))), K.G);
  // ekor miring 20° ke kiri pilot (+x)
  const mx = z => (z - 2.8) * .364;
  K.add('sirip', sirip([[2.6, 11.2, 3.2, 0, .13], [3.6, 12.3, 2.5, mx(3.6), .13], [6.3, 14.0, 1.7, mx(6.3), .13], [6.5, 14.15, 1.4, mx(6.5), .1]]), K.A);
  K.add('stabil', sayap(-1, [[-.9, 13.9, 1.7, 5.55, .11, 0], [1.0, 13.95, 1.6, 5.2, .11, 0], [3.6, 14.3, 1.15, 5.55, .1, 0]]), K.A);
  K.add('stabil_topang', pipa([[-.05, 13.2, 3.4], [-1.3, 14.4, 5.2]], .05), K.G);
  K.add('ekor_kotak', `${silinder(.26, .7, .2, 0, 0, 'x', 18)} | rot(0,-20,0) | move${P(mx(5.75), 14.85, 5.75)}`, K.G);
  K.rotorEkor([mx(5.75) + .55, 14.95, 6.0], 3.05, 4, { s: 1, lebar: .39, miring: -20, a0: 90 });
  K.rotor('rotor', [0, 0, 5.2], 12.04, 7, { a0: 12.86, lebar: baru ? .88 : .74, tiang: 4.1, kulai: .036, akar: .15, ujung: baru ? 'rebah' : 'kotak', strip: .93, ujungBahan: null, hub: baru ? 'karet' : 'sendi', k: .8 });
  isiKabin(K, { sekat: false, y: [-6.7, 4.8], z: .74, langit: 3.06, kok: { x: .62, y: -5.7, z: 1.2, panel: [-6.45, 1.15, 1.65, 1.85], gaya: baru ? 'layar' : 'jarum', atas: [-5.6, 2.92] }, bangku: berhadapan(w - .29, deret(-2.9, 4.4, 13)) });
  K.sekat('sekat_kokpit', -5.02, { zBawah: .7, zAtas: 3.06, pintu: [.85, 1.8, .74] });
  K.pitot(.6, -6.6, .45); K.wiper(lam, -6.95, -6.25, .35); K.suar(0, 5.2, 3.78, .06); K.lampuNav(baru ? 2.78 : 2.28, 0, 1.2); K.pisau('antena', [[0, 8.8, 3.1], [0, 9.8, 2.2, -1]]);
  if (baru) K.mata('mata', .3, -6.9, .66, .22, { gantung: 1 });
  K.suarPanas('suar_panas', [[.8, 8.4, 2.5], [-.8, 8.4, 2.5]]);
}
aset('heli-angkut-tujuh-bilah-81', { nama: 'Helikopter angkut tujuh bilah 1981', kelompok: BERAT, acuan: 'CH-53E Super Stallion', tahun: 1981, ukuran: [23.8, 30.2, 8.97] }, { cat: '#7c847f', cat2: '#666e69', garis: '#4c534f', kabin: '#4b504a' }, K => rajaMuat(K));
aset('heli-angkut-tujuh-bilah-22', { nama: 'Helikopter angkut tujuh bilah 2022', kelompok: BERAT, acuan: 'CH-53K King Stallion', tahun: 2022, ukuran: [23.8, 30.2, 8.97] }, { cat: '#646c66', cat2: '#525954', garis: '#3c423e', kabin: '#3b3f3a' }, K => rajaMuat(K, { baru: true }));

/* ---------- CH-54 ---------- badan 21,4, rotor Ø 21,95 (6 bilah), tinggi 7,75. Ciri: TANPA kabin muat: tulang punggung tipis dengan kepala kokpit di depan, kaki roda tinggi melebar, dua mesin terbuka di atas, muatan (peti) digantung di bawah punggung. Peti = part terpisah r_peti. */
aset('heli-derek-terbang-62', { nama: 'Helikopter derek terbang 1962', kelompok: BERAT, acuan: 'CH-54 Tarhe', tahun: 1962, ukuran: ukur({ D: 21.95, n: 6, a0: 0, badan: [-8.05, 16], T: 7.75 }) }, { cat: '#6a6f4a', cat2: '#575c3b', garis: '#44482e', kabin: '#4a4e3e' }, K => {
  // kepala kokpit
  const lam = new Lambung([[-8.0, .5, 1.5, 2.1, 2.2], [-7.5, .86, 1.24, 2.6, 2.5], [-6.8, 1.04, 1.12, 3.1, 3], [-6.0, 1.08, 1.1, 3.3, 3.4], [-4.8, 1.08, 1.1, 3.36, 3.4], [-4.3, .9, 1.4, 3.34, 3], [-3.7, .62, 2.2, 3.3, 2.8]], { hidung: [.5, 1.8, 2.2], n: 4 });
  K.kulitUtama(lam, { ruang: [-7.4, -4.55], dasar: 1.18, langit: 3.22,
    kaca: [JY([[.05, 2.0], [.78, 1.94], [.82, 2.82], [.62, 3.0], [.05, 3.04]], [-8.2, -6.1], { dua: true, r: .05 }), JY([[.16, 1.38], [.66, 1.42], [.66, 1.82], [.16, 1.84]], [-8.2, -7], { dua: true, r: .07 }), JX([[-6.95, 1.75], [-5.95, 1.65], [-5.95, 2.92], [-6.65, 2.86]], [.6, 5], { r: .05 }), JX(segi(-5.75, 1.75, -4.9, 2.9), [.6, 5], { r: .08 }), JY(segi(-.55, 1.9, .55, 2.75), [-4.7, -3.5], { r: .08 })],
    garis: { cincin: [-4.4], pintu: [JX([[-7.1, 1.3], [-5.84, 1.24], [-5.84, 3.02], [-6.75, 2.98]], [.5, 5])] } });
  K.lantai(1.24, [-7.25, -4.58]);
  K.kokpit({ x: .52, y: -6.2, z: 1.68, lantai: 1.24, panel: [-6.95, 1.6, 2.06, 1.6], gaya: 'jarum', atas: [-6.1, 3.1] });
  // kursi ketiga menghadap belakang untuk juru derek
  K.kursi('derek_kursi', [[0, -5.2, 1.68]], { gaya: 'polos', h: .44, putar: [180] }); K.duduk(0, -5.2, 1.68, Math.PI, 'juru derek (menghadap belakang)', .44);
  // tulang punggung
  K.add('punggung', new Lambung([[-4.7, .56, 2.6, 3.34, 3], [-3.6, .6, 2.62, 3.4, 3.4], [2.6, .6, 2.62, 3.4, 3.4], [4.4, .48, 2.7, 3.34, 3], [10.6, .34, 2.9, 3.4, 2.6], [12.0, .28, 3.0, 3.46, 2.5]], { seg: 24 }).loft(), K.A);
  K.add('punggung_garis', gab([-2.6, -1.2, 1.6, 3.0, 5.2, 7.4, 9.6].map(y => { const q = y < 2.6 ? [.605, 2.615, 3.405, 3.4] : [.6 - (y - 2.6) * .033 + .015, 2.62 + (y - 2.6) * .035 - .02, 3.42, 2.8]; return badan([[y, q[0], (q[2] - q[1]) / 2, (q[2] - q[1]) / 2, (q[1] + q[2]) / 2], [y + .018, q[0], (q[2] - q[1]) / 2, (q[2] - q[1]) / 2, (q[1] + q[2]) / 2]], { seg: 20, n: 3 }); })), K.G);
  K.add('gigi_rumah', new Lambung([[-1.3, .3, 3.2, 3.7, 2.6], [-.7, .55, 3.2, 4.3, 2.8], [.7, .55, 3.2, 4.4, 2.8], [1.8, .3, 3.2, 3.8, 2.6]], { seg: 22 }).loft(), K.B);
  DUA.forEach(([s, n]) => {
    K.add(`mesin_${n}`, bubutY([[0, -3.1], [.3, -3.1], [.4, -2.9], [.4, -1.7], [.36, -1.6], [.36, -.7], [.42, -.62], [.42, -.1], [.3, 0], [0, 0]], s * .56, 0, 3.88, 24), CAT('#7d7e74', .5, .4));
    K.add(`mesin_gelang_${n}`, gab([-2.6, -2.2, -1.4, -1.0].map(y => silinder(.415, .04, s * .56, y, 3.88, 'y', 22))), BESI);
    K.add(`saringan_${n}`, bubutY([[0, -.5], [.28, -.46], [.52, -.2], [.55, .2], [.42, .34], [0, .34]], s * .56, -3.4, 3.88, 24), K.A);
    K.knalpot(`knalpot_${n}`, s * .72, -.15, 3.92, .3, .8, { yaw: 62, naik: 14 });
    K.add(`mesin_kaki_${n}`, gab([-2.5, -1.2].map(y => pipa([[s * .3, y, 3.36], [s * .56, y, 3.6]], .05))), K.G);
    // kaki utama tinggi melebar
    K.add(`kaki_${n}`, `loft([(0,${kotakP(.2, .5)}),(2.55,${kotakP(.14, .3)})]) | rot(180,0,0) | rot(0,${-s * 39},0) | move${P(s * .55, .9, 3.0)}`, K.A);
    K.add(`kaki_topang_${n}`, pipa([[s * .5, 2.4, 2.85], [s * 2.05, 1.1, 1.2]], .07), K.A);
    K.roda(`roda_${n}`, s * 2.95, .95, .56, .36, { s, batang: [[[s * 2.12, .95, 1.08]]], r: .1, peredam: [[s * 2.8, .95, .7], [s * 1.5, .95, 1.85]] });
  });
  K.rodaTegak('roda_hidung', 0, -6.45, 1.25, .36, .22, { roda: 2, r: .075 });
  // peti muatan + penjepit
  K.add('r_peti_badan', `${kotak(2.5, 6.3, 1.72, 0, .2, 1.52, .06)}`, K.B);
  K.add('r_peti_rusuk', gab([...deret(-2.7, 3.1, 9).flatMap(y => DUA.map(([s]) => kotak(.05, .1, 1.5, s * 1.26, y, 1.52))), ...DUA.map(([s]) => kotak(.06, 6.36, .12, s * 1.24, .2, 2.32)), ...DUA.map(([s]) => kotak(.06, 6.36, .12, s * 1.24, .2, .72))]), K.G);
  K.add('r_peti_pintu', `${kotak(1.5, .04, 1.35, 0, -2.97, 1.48, .01)} | add(${gab([-.5, .5].map(x => silinder(.02, 1.4, x, -3.0, 1.48, 'z', 8)))})`, K.A);
  K.add('r_peti_kaca', gab(DUA.flatMap(([s]) => [-1.6, .2, 2.0].map(y => kotak(.02, .5, .4, s * 1.255, y, 1.75, .01)))), HITAM);
  K.add('r_peti_kait', gab([-2.2, 2.4].flatMap(y => DUA.map(([s]) => pipa([[s * .7, y, 2.36], [s * .45, y, 2.66]], .05)))), BESI);
  K.add('r_peti_kaki', gab([-2.4, 2.8].flatMap(y => DUA.map(([s]) => `${silinder(.05, .5, s * 1.1, y, .45, 'z', 10)} | add(${silinder(.14, .04, s * 1.1, y, .2, 'z', 14)})`))), K.G);
  K.porosnya('peti', [0, .2, 2.4], ['py', -.18, 0]);
  K.add('sirip', sirip([[2.95, 10.9, 1.9, 0, .13], [3.6, 11.5, 1.5, 0, .13], [6.1, 13.25, 1.0, 0, .13], [6.25, 13.4, .8, 0, .1]]), K.A);
  K.add('stabil', sayap(-1, [[-.4, 13.2, 1.15, 6.12, .11, 0], [2.4, 13.4, .95, 6.12, .1, 0]]), K.A);
  K.add('ekor_kotak', silinder(.2, .44, .2, 13.6, 5.2, 'x', 16), K.G);
  K.rotorEkor([.48, 13.6, 5.2], 2.44, 4, { s: 1, lebar: .36, a0: 90 });
  K.add('bumper', pipa([[0, 11.4, 3.0], [0, 12.3, 2.2], [0, 12.7, 2.18]], .04), HITAM);
  K.rotor('rotor', [0, 0, 5.4], 10.975, 6, { a0: 0, lebar: .6, tiang: 4.3, kulai: .036, akar: .15, k: .85 });
  K.pitot(.6, -7.0, .45); K.wiper(lam, -7.45, -6.9, .35); K.suar(0, 3.4, 3.38, .06); K.lampuNav(1.09, -5.0, 1.5); K.pisau('antena', [[0, 6.4, 3.36], [0, 8.2, 2.84, -1]]); K.sorot(.4, -6.6, 1.12); K.jenjang([[-5.95, 1.35]]);
});

/* ---------- Mi-26 ---------- badan 33,7, rotor Ø 32 (8 bilah), panjang total 40, tinggi 8,15 di kepala rotor, 11,6 di ujung rotor ekor. Helikopter produksi terbesar. Ciri: raksasa, delapan bilah, dua hisapan mesin bersaringan bola besar di atas kokpit, jendela gembung di sisi kokpit, tonjolan samping, enam roda ganda, pintu cangkang + landai belakang, tiang ekor sangat panjang, rotor ekor 5 bilah. */
aset('heli-angkut-raksasa-83', { nama: 'Helikopter angkut raksasa 1983', kelompok: BERAT, acuan: 'Mi-26', tahun: 1983, ukuran: ukur({ D: 32, n: 8, a0: 10, badan: [-11.6, 24.05], T: 11.6, c: .035 }) }, { cat: '#76815f', cat2: '#606b4b', garis: '#4a533a', kabin: '#6f878a' }, K => {
  const lam = new Lambung([[-11.5, .7, 1.35, 2.5, 2.2], [-10.8, 1.2, 1.02, 3.15, 2.3], [-9.8, 1.65, .82, 4.0, 2.5], [-8.6, 1.92, .74, 4.42, 2.8], [-7.4, 2.0, .7, 4.55, 3], [4.6, 2.0, .7, 4.55, 3], [6.8, 1.78, 1.3, 4.52, 2.8], [9.2, 1.12, 2.7, 4.42, 2.5], [10.6, .78, 3.2, 4.36, 2.3], [18.6, .42, 3.7, 4.42, 2.2], [20.0, .34, 3.8, 4.42, 2.2]], { hidung: [1.0, 1.9, 2.1], n: 4, seg: 30 });
  const L = landai({ y0: 4.7, z0: .9, y1: 7.2, z1: 1.75, zA: 3.6, w: 1.5, yb: 9, turun: .6, daun: false });
  L.lubang.pop();
  const pt = [[-6.6, 1.0], [-5.6, 1.0], [-5.6, 2.8], [-6.6, 2.8]];
  K.kulitUtama(lam, { t: .06, ruang: [-10.7, 8.2], dasar: .82, langit: 4.4, kurang: L.lubang, bingkai: .04,
    kaca: [JY([[.06, 2.5], [.86, 2.44], [.9, 3.5], [.06, 3.66]], [-11.9, -9.2], { dua: true, r: .06 }), JY([[.98, 2.42], [1.5, 2.36], [1.44, 3.2], [1.0, 3.46]], [-11.6, -8.9], { dua: true, r: .05 }), JY([[.2, 1.55], [.9, 1.6], [.9, 2.2], [.2, 2.24]], [-11.9, -10.2], { dua: true, r: .1 }), JX([[-10.05, 2.35], [-8.85, 2.25], [-8.85, 3.6], [-9.75, 3.45]], [1, 6], { r: .08 }), ...[-7.75, -4.6, -2.9, -1.2, .5, 2.2, 3.9].map(y => bundar(y, 2.55, .27, 1.4))],
    bukaan: [JX(pt, [1.3, 6], { sisi: 1 })],
    garis: { cincin: [-8.2, -6.9, -3.6, -1.9, -.2, 1.5, 3.2, 4.65, 9.6, 11.6, 13.6, 15.6, 17.6], pintu: [JX(segi(6.0, 1.6, 8.0, 3.9), [.9, 6], { r: .1 })] } });
  L.pasang(K);
  K.pintuGeser(pt, 1.15, { sisi: [1], keluar: .09, jendela: [lingkar(12, .2, (a, b) => [-6.1 + a, 2.2 + b])] });
  // jendela gembung kokpit
  K.add('jendela_gembung', gab(DUA.map(([s]) => `${bola(.2, .42, .42, s * lam.xs(-9.35, 2.95) * .97, -9.35, 2.95, 18)}`)) + ` | cut(_badank)`, BENING);
  K.tutup('punggung', new Lambung([[-5.6, .95, 4.3, 5.1, 2.6], [-3.6, 1.35, 4.3, 5.85, 2.8], [1.8, 1.4, 4.3, 6.0, 2.8], [5.0, 1.0, 4.3, 5.5, 2.6], [8.6, .45, 4.1, 4.75, 2.4]], { hidung: [.8, 4.65] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-7.7, .46, 4.52, 5.44, 2.1], [-7.0, .6, 4.4, 5.58, 2.2], [-3.4, .66, 4.36, 5.66, 2.3]], { xc: s * .72, seg: 26 }), { isap: .3, bibir: K.B });
    K.add(`saringan_${n}`, bubutY([[0, -.42], [.3, -.34], [.52, -.02], [.55, .3], [.46, .42], [0, .42]], s * .72, -7.95, 4.98, 26), K.G);
    K.knalpot(`knalpot_${n}`, s * 1.24, -2.4, 5.0, .4, .8, { yaw: 72 });
    K.tutup(`tonjolan_${n}`, new Lambung([[-1.6, .16, 1.15, 1.7, 2.4], [-.6, .62, .82, 1.95, 2.8], [4.6, .62, .84, 1.93, 2.8], [6.4, .14, 1.35, 1.75, 2.4]], { xc: s * 2.4, seg: 22 }).loft());
    // roda utama ganda pada batang menjulur
    K.roda(`roda_${n}`, s * 3.35, 1.95, .56, .34, { roda: 2, batang: [[[s * 2.45, 1.2, 1.15]], [[s * 2.45, 2.7, 1.15]]], r: .11, peredam: [[s * 3.3, 1.95, .72], [s * 2.65, 1.95, 1.75]] });
    K.kisi(`kisi_${n}`, [[s * 1.385, .6, 5.1]], .014, .6, { n: 8 });
  });
  K.rodaTegak('roda_hidung', 0, -7.0, .95, .46, .27, { roda: 2, r: .085 });
  K.add('sirip', sirip([[3.7, 18.0, 2.9, 0, .13], [4.8, 18.9, 2.4, 0, .14], [8.6, 21.0, 1.5, 0, .13], [8.8, 21.15, 1.2, 0, .1]]), K.A);
  K.add('stabil', gab(DUA.map(([s]) => sayap(s, [[.1, 18.7, 1.35, 4.55, .11, 0], [3.0, 19.1, 1.0, 4.65, .1, 0]]))), K.A);
  K.add('ekor_kotak', silinder(.32, .66, -.26, 20.55, 7.75, 'x', 18), K.G);
  K.rotorEkor([-.68, 20.55, 7.75], 3.805, 5, { s: -1, lebar: .5, a0: 90, k: 1 });
  K.add('bumper', `${pipa([[0, 17.4, 3.7], [0, 18.6, 2.4]], .06)} | add(${bola(.14, .24, .08, 0, 18.65, 2.35, 14)})`, HITAM);
  K.rotor('rotor', [0, 0, 7.45], 16, 8, { a0: 10, arah: -1, lebar: .8, tiang: 5.85, kulai: .038, akar: .13, k: .72 });
  isiKabin(K, { sekat: false, t: .06, y: [-10.4, 4.65], z: .9, langit: 4.4, kok: { x: .85, y: -9.0, z: 2.16, lantai: 1.72, panel: [-9.85, 2.05, 2.55, 2.5], gaya: 'jarum', atas: [-8.9, 4.1] }, bangku: berhadapan(1.62, deret(-4.6, 4.2, 15)) });
  K.lantai(1.72, [-10.3, -7.7], { nama: 'lantai_kokpit', tebalKulit: .06 }); K.sekat('sekat_kokpit', -7.68, { t: .05, tebalKulit: .06, zBawah: .86, zAtas: 4.4, pintu: [.9, 1.9, 1.75] });
  K.kursi('awak_kursi', [[-.8, -8.05, 2.16], [.8, -8.05, 2.16]], { gaya: 'polos', h: .44 });
  K.pitot(.9, -9.9, .6); K.wiper(lam, -10.7, -9.9, .5); K.suar(0, 4.0, 5.78, .08); K.lampuNav(3.0, 0, 1.4); K.pisau('antena', [[0, 11.4, 4.36], [0, 12.4, 3.26, -1]], .35, .3); K.sorot(.6, -9.2, .8, .13);
  K.suarPanas('suar_panas', [[.7, 11.2, 3.8], [-.7, 11.2, 3.8]]);
});

/* ---------- V-22 ---------- badan 17,5, dua baling Ø 11,6 di ujung sayap (lebar total 25,8), tinggi 6,73 saat nasel tegak. Ciri: NASEL MESIN DI UJUNG SAYAP bisa ditegakkan/direbahkan, sayap tinggi sapu maju, badan kotak berpintu landai, ekor H bersirip ganda, tonjolan samping.
   Part r_nasell/r_naselr: 0 = tegak (terbang helikopter), 1,57 = rebah ke depan (terbang pesawat); baling = part rotor/rotorb, anak nasel. */
export function miring22(K, { dalam = null } = {}) {
  const lam = new Lambung([[-7.1, .46, 1.05, 1.62, 2.2], [-6.5, .84, .82, 1.95, 2.4], [-5.7, 1.05, .7, 2.52, 2.8], [-4.9, 1.14, .66, 2.8, 3.2], [-4.0, 1.16, .64, 2.88, 3.6], [3.8, 1.16, .64, 2.88, 3.6], [5.4, 1.06, 1.12, 2.86, 3.2], [7.2, .86, 1.7, 2.82, 2.9], [8.8, .56, 2.12, 2.78, 2.6]], { hidung: [.7, 1.3, 2.1], n: 4, seg: 28 });
  const L = landai({ y0: 3.85, z0: .76, y1: 6.2, z1: 1.55, zA: 2.6, w: .82, yb: 7, turun: .6, daun: false });
  L.lubang.pop();
  const pt = [[-4.2, .8], [-3.3, .8], [-3.3, 2.45], [-4.2, 2.45]];
  K.kulitUtama(lam, { ruang: [-6.35, 6.2], dasar: .7, langit: 2.78, kurang: L.lubang, belah: dalam ? ['bukaa', dalam] : null,
    kaca: [JY([[.05, 1.56], [.72, 1.5], [.76, 2.3], [.58, 2.48], [.05, 2.54]], [-7.3, -5.0], { dua: true, r: .05 }), JX([[-6.05, 1.5], [-4.95, 1.42], [-4.95, 2.38], [-5.7, 2.32]], [.6, 5], { r: .05 }), JY([[.18, 1.06], [.56, 1.08], [.56, 1.38], [.18, 1.4]], [-7.3, -6], { dua: true, r: .06 }), ...[-2.2, .1, 2.2].map(y => JX(segi(y, 1.72, y + .4, 2.14), [.6, 5], { r: .09 }))],
    bukaan: [JX(pt, [.6, 5], { sisi: -1 })],
    garis: { cincin: [-4.6, -2.8, -1.2, 1.4, 3.0, 7.4], pintu: [JX([[-6.2, 1.0], [-4.8, .8], [-4.8, 2.52], [-5.8, 2.46]], [.4, 5])] } });
  L.pasang(K);
  // sayap tinggi sapu maju + pangkal
  K.tutup('pangkal_sayap', new Lambung([[-2.3, .5, 2.7, 3.0, 2.6], [-1.3, .86, 2.7, 3.45, 2.8], [1.4, .86, 2.7, 3.45, 2.8], [2.9, .4, 2.6, 3.0, 2.6]], { hidung: [.5, 2.85] }).loft());
  DUA.forEach(([s, n], i) => {
    K.add(`sayap_${n}`, sayap(s, [[0, -1.05, 2.55, 3.18, .22, .02], [6.35, -1.55, 2.5, 3.5, .2, .02]]), K.A);
    K.add(`sayap_kemudi_${n}`, gab([[.95, 3.4], [3.5, 5.95]].map(([a, b]) => { const y = x => 1.5 - x * .087 - .55, z = x => 3.1 + x * .05; return sayap(s, [[a, y(a), .72, z(a) - .02, .17, 0], [b, y(b), .72, z(b) - .02, .17, 0]]); })), K.B);
    K.add(`sayap_garis_${n}`, gab([.9, 3.45, 6.0].map(x => sayap(s, [[x, -1.06 - x * .079, 2.56, 3.18 + x * .0504, .226, .02], [x + .02, -1.06 - x * .079, 2.56, 3.18 + x * .0504, .226, .02]]))), K.G);
    // nasel (tegak): dibuat rebah menghadap depan lalu ditegakkan di engsel
    const e = [s * 6.95, -.35, 3.55], N = `r_nasel${n}`, T = b => `${b} | rot(-90,0,0) | move${P(...e)}`;
    const nl = new Lambung([[-2.1, .36, -.36, .36, 2.1], [-1.5, .5, -.56, .52, 2.3], [-.4, .56, -.72, .56, 2.6], [1.2, .56, -.74, .54, 2.6], [2.3, .42, -.62, .4, 2.4]], { seg: 24 });
    K.add(`${N}_badan`, T(`${nl.loft()} | cut(${gab([-1, 1].map(q => kotak(.22, .5, .4, q * .3, -1.62, -.46, .05)))}) | cut(${nl.lubang(.06, .35, 'belakang')})`), K.A);
    K.add(`${N}_isap`, T(gab([-1, 1].map(q => kotak(.2, .06, .36, q * .3, -1.4, -.42, .02)))), HITAM);
    K.add(`${N}_buang`, T(silinder(.33, .04, 0, 2.02, -.11, 'y', 20)), HITAM);
    K.add(`${N}_garis`, T(gab([-1.0, .2, 1.3].map(y => `${nl.loft(.006, y, y + .018)}`))), K.G);
    K.add(`${N}_naf`, T(bubutY([[0, -2.3], [.3, -2.3], [.36, -2.08], [0, -2.08]], 0, 0, 0, 20)), BESI);
    K.add(`${N}_tiang`, T(silinder(.13, .5, 0, -2.45, 0, 'y', 16)), BESI);
    K.add(`engsel_${n}`, silinder(.4, .7, s * 6.42, -.35, 3.5, 'x', 22), K.B);
    K.porosnya(`nasel${n}`, e, ['x', 0, 1.57]);
    const id = i ? 'rotorb' : 'rotor';
    K.rotor(id, [e[0], e[1], e[2] + 2.72], 5.8, 3, { a0: s > 0 ? 0 : 180, arah: -s, lebar: .72, akar: .12, kulai: 0, hub: 'karet', ujung: 'lancip', k: 1, strip: null });
    K.add(`r_${id}_kerucut`, bubut([[0, 0], [.42, 0], [.4, .2], [.26, .42], [.1, .55], [0, .56]], 24) + ` | move${P(e[0], e[1], e[2] + 2.78)}`, K.B);
    K.anak[id] = `nasel${n}`;
    K.tutup(`tonjolan_${n}`, new Lambung([[-2.6, .12, .9, 1.3, 2.4], [-1.7, .42, .66, 1.52, 2.8], [2.6, .42, .66, 1.52, 2.8], [4.0, .1, 1.0, 1.4, 2.4]], { xc: s * 1.42, seg: 20 }).loft());
    K.roda(`roda_${n}`, s * 1.5, 1.6, .36, .22, { roda: 2, batang: [[[s * 1.5, 1.4, .85]]], r: .065 });
    // ekor H
    K.add(`sirip_${n}`, sirip([[2.2, 8.3, 1.5, s * 2.72, .1], [2.75, 8.05, 1.85, s * 2.72, .1], [5.0, 8.75, 1.15, s * 2.72, .1]]), K.A);
    K.porosnya(`kemudi${n}`, [s * 2.72, 9.9, 3.6], ['y', -.4, .4]);
    K.add(`r_kemudi${n}_daun`, sirip([[2.75, 9.88, .5, s * 2.72, .07], [4.9, 9.88, .42, s * 2.72, .07]]), K.B);
    K.add(`stabil_${n}`, sayap(s, [[0, 7.95, 1.6, 2.7, .13, 0], [2.74, 8.2, 1.4, 2.86, .1, 0]]), K.A);
  });
  K.rodaTegak('roda_hidung', 0, -5.1, .82, .28, .17, { roda: 2, r: .058 });
  K.add('pipa_isi', pipa(lengkung([[-.5, -6.2, 1.1], [-.62, -7.2, 1.2], [-.62, -8.6, 1.3]], 3), .065), K.B);
  K.add('pipa_isi_ujung', bubutY([[0, 0], [.08, 0], [.1, .06], [.085, .17], [.05, .21], [0, .21]], -.62, -8.6, 1.3, 14), KROM);
  K.mata('mata', .4, -6.55, .66, .19, { gantung: 1 });
  K.pitot(.55, -6.4, .4, { atas: false }); K.wiper(lam, -6.4, -5.8, .3); K.suar(0, 2.2, 3.2, .055); K.lampuNav(1.86, -1.0, 1.1); K.pisau('antena', [[0, -3.4, 2.88], [0, 5.2, 2.86], [0, -2.6, .64, -1]]);
  K.suarPanas('suar_panas', [[1.0, 6.2, 2.3], [-1.0, 6.2, 2.3]]);
  return { lam, pt };
}
aset('heli-rotor-miring-07', { nama: 'Pesawat rotor miring 2007', kelompok: BARU, acuan: 'MV-22 Osprey', tahun: 2007, ukuran: [25.78, 19.1, 6.73], buka: ['bukaa'] }, { cat: '#79827f', cat2: '#656e6b', garis: '#4a5250', kabin: '#454a46' }, K => {
  miring22(K);
  isiKabin(K, { sekat: false, y: [-6.15, 3.82], z: .76, langit: 2.78, kok: { x: .5, y: -4.95, z: 1.2, panel: [-5.8, 1.1, 1.52, 1.45], atas: [-4.85, 2.64] }, bangku: berhadapan(.86, deret(-2.7, 3.4, 11)) });
  K.sekat('sekat_kokpit', -4.42, { zBawah: .72, zAtas: 2.78, pintu: [.75, 1.65, .76] });
  K.belahSisi({ y: [-6.0, 3.8], z: [.775, 2.66], belah: /^(badan|gagang)/, pindah: /^(tonjolan_l|roda_l_|lampu_l|wiper_l)/ });
  K.titik.berdiri = [[0, .76, -3.4, 0, 'juru muat'], [.1, .76, 3.75, -1.57, 'awak pintu']];
  K.titik.kamera = [[0, 2.2, -3.6, 0, 1.35, 4.6], [0, 2.2, 4.1, 0, 1.2, -4.4], [0, 2.3, 4.55, 0, 1.55, 6.6]];
});

/* ---------- MV-75 / V-280 ---------- badan 15,4, dua baling Ø 10,7, lebar total 24,9, tinggi ±5,8 (baling tegak; angka rotor perkiraan dari gambar purwarupa). Ciri: ekor V, sayap LURUS, badan mirip helikopter serbaguna berpintu geser besar, nasel mesin TETAP mendatar: hanya kepala balingnya yang menekuk. */
aset('heli-rotor-miring-26', { nama: 'Pesawat rotor miring 2026', kelompok: BARU, acuan: 'MV-75 (V-280 Valor)', tahun: 2026, ukuran: [24.93, 15.6, 5.8] }, { cat: '#5c645a', cat2: '#4a5149', garis: '#363c35', kabin: '#33362f' }, K => {
  const lam = new Lambung([[-6.0, .4, .84, 1.32, 2.1], [-5.3, .8, .62, 1.68, 2.3], [-4.4, 1.08, .5, 2.22, 2.6], [-3.6, 1.18, .46, 2.46, 3], [-2.6, 1.2, .46, 2.52, 3.2], [1.9, 1.2, .46, 2.52, 3.2], [3.2, 1.0, .72, 2.5, 2.8], [5.4, .56, 1.3, 2.34, 2.4], [8.2, .26, 1.72, 2.12, 2.2], [9.2, .14, 1.84, 2.06, 2.2]], { hidung: [.9, 1.06, 2.1] });
  const pt = [[-2.55, .6], [-.75, .6], [-.75, 2.16], [-2.55, 2.16]];
  K.kulitUtama(lam, { ruang: [-5.2, 1.9], dasar: .52, langit: 2.42,
    kaca: [JY([[.05, 1.34], [.76, 1.28], [.82, 2.02], [.64, 2.2], [.05, 2.26]], [-5.6, -3.6], { dua: true, r: .05 }), JX([[-4.55, 1.24], [-3.1, 1.16], [-3.1, 2.12], [-3.9, 2.12]], [.6, 5], { r: .05 }), JX(segi(-.4, 1.24, .5, 2.02), [.6, 5], { r: .1 }), JX(segi(.8, 1.24, 1.5, 2.02), [.6, 5], { r: .1 })],
    bukaan: [JX(pt, [.6, 5])], garis: { cincin: [2.3, 3.6, 5.0, 6.6], pintu: [JX([[-4.75, .74], [-2.92, .6], [-2.92, 2.24], [-3.98, 2.24]], [.4, 5]), JX(segi(3.4, 1.2, 4.2, 1.8), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.86, { jendela: [segi(-2.38, 1.2, -1.75, 2.02), segi(-1.5, 1.2, -.9, 2.02)] });
  isiKabin(K, { y: [-4.9, 1.88], z: .56, langit: 2.42, kok: { x: .52, y: -3.6, z: .96, panel: [-4.4, .9, 1.36, 1.45], atas: [-3.5, 2.3] }, bangku: [[-.75, 1.4, 0], [-.25, 1.4, 0], [.25, 1.4, 0], [.75, 1.4, 0], [-.75, -.2, 0], [-.25, -.2, 0], [.25, -.2, 0], [.75, -.2, 0]] });
  K.tutup('pangkal_sayap', new Lambung([[-1.9, .5, 2.4, 2.66, 2.6], [-.9, .86, 2.4, 3.08, 2.8], [1.4, .86, 2.4, 3.08, 2.8], [3.2, .4, 2.3, 2.6, 2.6]], { hidung: [.5, 2.5] }).loft());
  DUA.forEach(([s, n], i) => {
    K.add(`sayap_${n}`, sayap(s, [[0, -.85, 2.1, 2.86, .2, .02], [6.4, -.85, 2.1, 2.98, .2, .02]]), K.A);
    K.add(`sayap_kemudi_${n}`, gab([[1.0, 3.5], [3.65, 6.2]].map(([a, b]) => sayap(s, [[a, .72, .68, 2.85 + a * .019, .17, 0], [b, .72, .68, 2.85 + b * .019, .17, 0]]))), K.B);
    // nasel mesin tetap mendatar
    const X = s * 7.12, nl = new Lambung([[-1.35, .5, 2.55, 3.5, 2.4], [-.4, .56, 2.42, 3.56, 2.6], [1.3, .54, 2.42, 3.48, 2.6], [2.4, .36, 2.6, 3.24, 2.4]], { xc: X, seg: 24 });
    K.nasel(`mesin_${n}`, nl, { buang: .3 });
    K.add(`mesin_isap_${n}`, gab([-1, 1].map(q => kotak(.03, .6, .3, X + q * .55, -.1, 2.8, .04))), HITAM);
    K.add(`mesin_garis_${n}`, gab([.35, 1.2].map(y => nl.loft(.006, y, y + .018))), K.G);
    // kepala baling yang menekuk
    const e = [X, -.95, 3.05], N = `r_nasel${n}`, T = b => `${b} | rot(-90,0,0) | move${P(...e)}`;
    K.add(`${N}_kepala`, T(new Lambung([[-1.75, .3, -.3, .3, 2], [-1.2, .44, -.44, .44, 2], [-.2, .5, -.5, .5, 2], [.35, .4, -.4, .4, 2]], { seg: 22 }).loft()), K.A);
    K.add(`${N}_garpu`, silinder(.3, 1.2, e[0], e[1], e[2], 'x', 20), K.B);
    K.add(`${N}_tiang`, T(silinder(.12, .5, 0, -1.92, 0, 'y', 16)), BESI);
    K.porosnya(`nasel${n}`, e, ['x', 0, 1.57]);
    const id = i ? 'rotorb' : 'rotor';
    K.rotor(id, [e[0], e[1], e[2] + 2.15], 5.33, 3, { a0: s > 0 ? 0 : 180, arah: -s, lebar: .62, akar: .12, kulai: 0, hub: 'karet', ujung: 'lancip', strip: null });
    K.add(`r_${id}_kerucut`, bubut([[0, 0], [.38, 0], [.36, .18], [.22, .38], [.08, .48], [0, .49]], 24) + ` | move${P(e[0], e[1], e[2] + 2.2)}`, K.B);
    K.anak[id] = `nasel${n}`;
    // ekor V: dua daun miring
    K.add(`sirip_${n}`, sirip([[1.85, 7.35, 1.7, s * .1, .11], [4.05, 8.6, 1.0, s * 1.95, .1], [4.12, 8.68, .8, s * 2.0, .09]]), K.A);
    K.roda(`roda_${n}`, s * 1.32, 1.35, .34, .22, { s, batang: [[[s * .98, 1.0, .68]], [[s * .98, 1.8, .7]]], r: .06, peredam: [[s * 1.3, 1.35, .42], [s * 1.12, 1.35, 1.0]] });
  });
  K.rodaTegak('roda_hidung', 0, -4.2, .6, .24, .15, { roda: 2, r: .05 });
  K.mata('mata', 0, -5.2, .52, .19, { gantung: 1 });
  K.pitot(.5, -4.7, .4, { atas: false }); K.suar(0, 2.4, 2.86, .05); K.lampuNav(7.7, .4, 3.0); K.pisau('antena', [[0, 4.6, 2.4], [0, 5.6, 1.34, -1]]);
  K.suarPanas('suar_panas', [[.66, 4.7, 1.8], [-.66, 4.7, 1.8]]);
});

/* ---------- S-97 ---------- panjang ±11, rotor koaksial kaku Ø 10,4 (2×4 bilah), tinggi ±3,9. Ciri: dua rotor RAPAT bertumpuk tanpa tiang tinggi, BALING PENDORONG di ekor, badan licin mirip tetesan air, ekor bersirip ujung + dua sirip bawah, roda bisa dilipat. Purwarupa: ukuran dari data umum, detail perkiraan. */
aset('heli-pendorong-ekor-15', { nama: 'Helikopter pendorong ekor 2015', kelompok: BARU, acuan: 'Sikorsky S-97 Raider', tahun: 2015, ukuran: ukur({ D: 10.4, n: 4, a0: 18, badan: [-4.3, 6.75], T: 3.9 }) }, { cat: '#62696c', cat2: '#4e5457', garis: '#2c3032', kabin: '#30332f' }, K => {
  const lam = new Lambung([[-4.2, .36, .92, 1.36, 2], [-3.5, .72, .68, 1.76, 2.1], [-2.6, .96, .54, 2.26, 2.3], [-1.7, 1.06, .5, 2.48, 2.5], [.6, 1.04, .5, 2.52, 2.6], [1.8, .84, .66, 2.42, 2.5], [3.4, .5, 1.0, 2.16, 2.3], [5.2, .28, 1.34, 1.92, 2.1], [6.0, .22, 1.44, 1.86, 2]], { hidung: [.9, 1.12, 2.1] });
  const pt = [[-.8, .68], [.45, .68], [.45, 1.98], [-.8, 1.98]];
  K.kulitUtama(lam, { ruang: [-3.4, 1.1], dasar: .56, langit: 2.38, bingkai: .022,
    kaca: [JY([[.04, 1.36], [.66, 1.3], [.7, 1.98], [.52, 2.14], [.04, 2.2]], [-4, -1.95], { dua: true, r: .06 }), JX([[-2.75, 1.24], [-1.15, 1.16], [-1.15, 2.08], [-2.1, 2.06]], [.5, 5], { r: .06 })],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [1.5, 2.8, 4.2], pintu: [JX([[-2.95, .8], [-1.0, .66], [-1.0, 2.2], [-2.18, 2.18]], [.4, 5]), JX(segi(1.75, 1.0, 2.5, 1.7), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.3, { jendela: [segi(-.65, 1.2, .3, 1.88)] });
  isiKabin(K, { y: [-3.1, 1.08], z: .6, langit: 2.38, kok: { x: .46, y: -1.9, z: 1.0, panel: [-2.65, .92, 1.34, 1.25] }, bangku: [[-.5, .6, 0], [0, .6, 0], [.5, .6, 0]] });
  K.tutup('punggung', new Lambung([[-1.5, .3, 2.3, 2.6, 2.3], [-.6, .5, 2.3, 2.92, 2.4], [.8, .52, 2.3, 2.94, 2.4], [2.4, .32, 2.0, 2.56, 2.3], [3.4, .16, 1.8, 2.2, 2.2]], { hidung: [.6, 2.42] }).loft());
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, kotak(.03, .45, .2, s * .52, .1, 2.68, .05), HITAM); K.knalpot(`knalpot_${n}`, s * .36, 1.9, 2.42, .13, .4, { yaw: 24, naik: 6 });
    K.add(`stabil_${n}`, sayap(s, [[.14, 5.0, .85, 1.66, .1, 0], [1.6, 5.2, .62, 1.66, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.15, 5.35, .5, s * 1.62, .08], [1.6, 5.15, .72, s * 1.62, .08], [2.6, 5.65, .42, s * 1.62, .08]]), K.B);
    K.add(`sirip_bawah_${n}`, sirip([[.75, 5.35, .4, s * .5, .1], [1.5, 5.0, .75, s * .12, .11]]), K.B);
    K.roda(`roda_${n}`, s * 1.05, .75, .28, .18, { s, batang: [[[s * .75, .55, .62]], [[s * .75, 1.1, .66]]], r: .05, peredam: [[s * 1.02, .75, .34], [s * .9, .75, 1.0]] });
    K.muat(`muat_${n}`, s * 1.45, .3, 1.12, n === 'l' ? 'roket7' : 'rudal2', { h: .1 });
    K.add(`sayap_kecil_${n}`, sayap(s, [[.95, -.05, .7, 1.12, .14, 0], [1.65, .05, .55, 1.12, .12, 0]]), K.A);
  });
  K.rodaTegak('roda_hidung', 0, -2.7, .66, .2, .13, { roda: 2, r: .042 });
  pendorong(K, [0, 6.35, 1.65], 1.05, 6);
  K.rotor('rotor', [0, 0, 3.12], 5.2, 4, { a0: 18, arah: 1, lebar: .34, tiang: 2.88, hub: 'tegar', ujung: 'lancip', kulai: .008, piring: false, k: 1.1 });
  K.rotor('rotorb', [0, 0, 3.68], 5.2, 4, { a0: 63, arah: -1, lebar: .34, tiang: 3.1, hub: 'topi', ujung: 'lancip', kulai: .008, piring: false, k: 1.1, rt: .1 });
  K.mata('mata', 0, -3.55, .56, .17, { gantung: 1 });
  K.pitot(.35, -3.2, .35, { atas: false }); K.suar(0, 1.6, 2.72, .04); K.lampuNav(1.66, .3, 1.12); K.pisau('antena', [[0, 4.2, 2.04], [0, 3.4, 1.0, -1]]);
});

/* ---------- SB-1 ---------- panjang ±19 (perkiraan), rotor koaksial kaku Ø ±17 (2×4 bilah), pendorong 8 bilah. Ciri: seukuran helikopter angkut regu, dua rotor rapat bertumpuk, baling pendorong besar di ekor, ekor lebar bersirip ujung, roda besar, dua pintu geser. Purwarupa: ukuran resmi tidak dipublikasikan, semua perkiraan dari foto. */
aset('heli-pendorong-ekor-19', { nama: 'Helikopter angkut pendorong ekor 2019', kelompok: BARU, acuan: 'Sikorsky–Boeing SB-1 Defiant', tahun: 2019, ukuran: ukur({ D: 17, n: 4, a0: 18, badan: [-6.9, 10.6], T: 5.6 }) }, { cat: '#6b7460', cat2: '#58604e', garis: '#414838', kabin: '#373a32' }, K => {
  const lam = new Lambung([[-6.8, .46, 1.0, 1.55, 2.1], [-6.0, .92, .7, 2.0, 2.3], [-5.0, 1.22, .56, 2.56, 2.6], [-4.0, 1.3, .5, 2.78, 3], [1.8, 1.3, .5, 2.8, 3.2], [3.4, 1.05, .78, 2.76, 2.8], [5.6, .66, 1.26, 2.6, 2.4], [8.2, .42, 1.6, 2.44, 2.2], [9.4, .34, 1.68, 2.36, 2.1]], { hidung: [1.0, 1.24, 2.1], n: 4, seg: 28 });
  const pt = [[-2.9, .66], [-1.05, .66], [-1.05, 2.3], [-2.9, 2.3]];
  K.kulitUtama(lam, { ruang: [-5.8, 1.9], dasar: .58, langit: 2.68,
    kaca: [JY([[.05, 1.56], [.86, 1.5], [.92, 2.28], [.72, 2.46], [.05, 2.52]], [-6.3, -4.05], { dua: true, r: .05 }), JX([[-5.15, 1.42], [-3.5, 1.34], [-3.5, 2.34], [-4.45, 2.34]], [.6, 5], { r: .05 }), JX(segi(-.7, 1.36, .2, 2.18), [.6, 5], { r: .1 }), JX(segi(.55, 1.36, 1.4, 2.18), [.6, 5], { r: .1 })],
    bukaan: [JX(pt, [.6, 5])], garis: { cincin: [2.2, 3.8, 5.4, 7.0], pintu: [JX([[-5.35, .84], [-3.3, .68], [-3.3, 2.46], [-4.55, 2.46]], [.4, 5]), JX(segi(3.8, 1.3, 4.7, 2.0), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.92, { jendela: [segi(-2.72, 1.34, -2.08, 2.16), segi(-1.84, 1.34, -1.2, 2.16)] });
  isiKabin(K, { y: [-5.5, 1.88], z: .62, langit: 2.68, kok: { x: .56, y: -4.05, z: 1.04, panel: [-4.95, .98, 1.46, 1.65], atas: [-3.95, 2.54] }, bangku: [[-.8, 1.4, 0], [-.27, 1.4, 0], [.27, 1.4, 0], [.8, 1.4, 0], [-.8, -.4, 0], [-.27, -.4, 0], [.27, -.4, 0], [.8, -.4, 0]] });
  K.tutup('punggung', new Lambung([[-3.0, .5, 2.6, 3.0, 2.3], [-1.6, .86, 2.6, 3.66, 2.5], [1.4, .9, 2.6, 3.72, 2.5], [4.0, .6, 2.4, 3.2, 2.4], [5.8, .26, 2.2, 2.7, 2.2]], { hidung: [.8, 2.75] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.9, .26, 2.74, 3.34, 2.4], [-.3, .36, 2.64, 3.44, 2.6], [2.0, .36, 2.62, 3.42, 2.6], [3.0, .26, 2.72, 3.24, 2.4]], { xc: s * .92, seg: 22 }), { isap: .3, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .96, 2.8, 2.98, .22, .6, { yaw: 24, naik: 8 });
    K.add(`stabil_${n}`, sayap(s, [[.2, 7.9, 1.35, 2.1, .11, 0], [2.6, 8.2, 1.0, 2.1, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.35, 8.55, .75, s * 2.62, .09], [2.05, 8.15, 1.15, s * 2.62, .09], [3.9, 9.05, .65, s * 2.62, .09]]), K.B);
    K.roda(`roda_${n}`, s * 1.45, 1.45, .4, .26, { s, batang: [[[s * 1.0, 1.0, .72]], [[s * 1.0, 1.95, .74]]], r: .07, peredam: [[s * 1.4, 1.45, .5], [s * 1.22, 1.45, 1.25]] });
  });
  K.rodaTegak('roda_hidung', 0, -4.6, .66, .28, .18, { roda: 2, r: .058 });
  pendorong(K, [0, 9.85, 2.05], 1.7, 8);
  K.rotor('rotor', [0, 0, 4.1], 8.5, 4, { a0: 18, arah: 1, lebar: .55, tiang: 3.6, hub: 'tegar', ujung: 'lancip', kulai: .01, piring: false });
  K.rotor('rotorb', [0, 0, 5.0], 8.5, 4, { a0: 63, arah: -1, lebar: .55, tiang: 4.1, hub: 'topi', ujung: 'lancip', kulai: .01, piring: false, rt: .16 });
  K.mata('mata', 0, -5.95, .58, .2, { gantung: 1 });
  K.pitot(.5, -5.4, .4, { atas: false }); K.suar(0, 3.0, 3.46, .05); K.lampuNav(1.32, 1.6, 1.0); K.pisau('antena', [[0, 6.8, 2.5], [0, 6.2, 1.34, -1]]);
  K.suarPanas('suar_panas', [[.68, 5.6, 1.9], [-.68, 5.6, 1.9]]);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-6.mjs', ASET);
