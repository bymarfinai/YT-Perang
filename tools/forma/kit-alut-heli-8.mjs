// Kit alutsista: helikopter, bagian 8 (China: angkut tiga mesin, kipas ekor, serbaguna, laut, serbu, serang, drone heli kapal).
// Pakai: node tools/forma/kit-alut-heli-8.mjs [kunci…]   · alat: kit-alut-heli-alat.mjs · isi ruang -dalam: kit-alut-heli-9.mjs · catatan: qa/alutsista/kit-alut-heli-china.md
import { tulis } from './alat-perang.mjs';
import {
  Lambung, isiKabin, gantungan, landai, JX, JY, JZ, segi, ukur, pendaftar, gab, ALU, LENSA, KUNING,
  sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex,
  HITAM, KROM, BESI,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);
const ANGKUT = 'Helikopter angkut pasukan', BERAT = 'Helikopter angkut berat', LAUT = 'Helikopter laut', SERANG = 'Helikopter serang', INTAI = 'Helikopter pengintai dan latih';
const berhadapan = (x, Y) => Y.flatMap(y => [[x, y, -90], [-x, y, 90]]);

/* =====================================================================================================
   KELUARGA TIGA MESIN (Z-8 → Z-18 → Z-8L): enam bilah, dua mesin di depan rotor + satu di belakang, rotor ekor kiri pilot, stabilo tunggal kanan
   ===================================================================================================== */
/** pelat lantai pintu landai dipotong mengikuti kulit badan (di landai() lebarnya tetap, sehingga sudutnya menonjol keluar dari perut yang membulat) */
const rampRapi = (K, lam) => { const q = K.isi.find(i => i.nama === 'r_ramp_pelat'); q.bentuk = `${q.bentuk} | intersect(${lam.loft(-.02)})`; };
/** punggung tiga mesin, ekor, rotor. o.saring = saringan pasir kotak, o.zt = tinggi atap */
function tigaMesin(K, { zt = 3.14, w = 1, saring = false, ekorY = 12.05, T = 4.72, rotorZ = 4.95 }) {
  const z = zt - .14, d = zt - 3.14;
  K.tutup('punggung', new Lambung([[-3.5, .5 * w, z, 3.5 + d, 2.6], [-2.3, .98 * w, z, 4.02 + d, 2.8], [1.6, 1.02 * w, z, 4.12 + d, 2.8], [4.3, .72 * w, z - .1, 3.86 + d, 2.6], [6.6, .34, z - .3, 3.24 + d, 2.4]], { hidung: [.7, 3.3 + d] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-4.05, .27, 3.1 + d, 3.68 + d, saring ? 4 : 2.1], [-3.5, .35, 3.02 + d, 3.8 + d, saring ? 4 : 2.3], [-1.2, .36, 3.0 + d, 3.82 + d, 2.6], [-.4, .24, 3.08 + d, 3.6 + d, 2.4]], { xc: s * .5 * w, seg: 22 }), { isap: .3, bibir: K.B });
    if (saring) K.ulang(`saringan_${n}`, kotak(.5, .03, .035, 0, 0, 0, .008), deret(3.16 + d, 3.6 + d, 5).map(q => [s * .5 * w, -4.07, q]), K.G);
    K.knalpot(`knalpot_${n}`, s * (.98 * w), -1.35, 3.5 + d, .2, .55, { yaw: 74, naik: 6 });
    K.kisi(`kisi_${n}`, [[s * (1.02 * w - .012), .5, 3.52 + d, .1]], .012, .34, { n: 8 });
  });
  // mesin ketiga di belakang rotor: mulut di kanan, pipa buang di kiri
  K.add('isap3', kotak(.04, .55, .36, -(.9 * w), 2.55, 3.52 + d, .08), HITAM); K.knalpot('knalpot3', .52 * w, 4.0, 3.52 + d, .2, .6, { yaw: 58, naik: 10 });
  K.add('sirip', sirip([[2.55 + d, 9.6, 2.7, 0, .12], [3.5, 10.6, 1.85, 0, .13], [T + .35, 11.72, 1.05, 0, .13], [T + .5, 11.86, .78, 0, .1]]), K.A);
  K.add('stabil', sayap(-1, [[.05, 11.2, 1.25, T - .25, .11, 0], [2.6, 11.5, .85, T - .25, .1, 0], [2.72, 11.6, .6, T - .25, .1, 0]]), K.A);
  K.add('stabil_topang', pipa([[-.08, 11.6, T - .95], [-1.3, 11.8, T - .3]], .035), K.G);
  K.add('ekor_kotak', bubutX([[0, 0], [.21, 0], [.17, .18], [.08, .34], [0, .34]], 1, .04, ekorY, T, 18), K.G);
  K.rotorEkor([.46, ekorY, T], 2.0, 5, { s: 1, lebar: .3, a0: 20 });
  K.rotor('rotor', [0, 0, rotorZ + d], 9.45, 6, { a0: 15, arah: -1, lebar: .54, tiang: 4.0 + d, hub: 'sendi', kulai: .034, ujungBahan: null, strip: .95 });
  K.pisau('antena', [[0, 7.6, 3.0 + d]]); K.suar(0, 5.0, 3.68 + d, .055);
}
/* ---------- Z-8 ---------- rotor Ø 18,9 (6 bilah), panjang 23, tinggi 6,76. Ciri: LAMBUNG PERAHU berperut V seperti kapal, pelampung kecil bertopang di atas roda ganda, tiga mesin (dua bermulut bundar di depan rotor), jendela kotak kecil berderet, hidung bulat rendah. */
aset('heli-angkut-perahu-94', { nama: 'Helikopter angkut berlambung perahu 1994', kelompok: BERAT, acuan: 'Changhe Z-8 (turunan SA 321)', tahun: 1994, ukuran: ukur({ D: 18.9, n: 6, a0: 15, badan: [-6.75, 14.05], T: 6.76 }) }, { cat: '#66744f', cat2: '#525e41', garis: '#3f4933', kabin: '#4a4f42' }, K => {
  const lam = new Lambung([[-6.7, .5, 1.22, 2.0, 2.2, 2, 1.6], [-6.2, .84, .92, 2.4, 2.4, 1.8, 1.55], [-5.4, 1.1, .7, 2.94, 2.8, 1.6, 1.42], [-4.6, 1.2, .58, 3.12, 3.2, 1.5, 1.36], [2.9, 1.2, .58, 3.14, 3.2, 1.5, 1.36], [3.9, 1.12, .92, 3.12, 3, 1.8, 1.55], [5.6, .82, 1.6, 3.06, 2.6, 2, 2.2], [9.0, .44, 2.32, 2.98, 2.2, 2.2, 2.6], [11.4, .27, 2.6, 2.96, 2.2, 2.2, 2.75]], { hidung: [.75, 1.55, 2.1] });
  const pt = [[-3.5, 1.12], [-2.2, 1.12], [-2.2, 2.78], [-3.5, 2.78]], jd = deret(-1.5, 2.1, 5);
  K.kulitUtama(lam, { ruang: [-6.1, 3.0], dasar: .95, langit: 3.02,
    kaca: [JY([[.06, 1.86], [.72, 1.82], [.76, 2.52], [.62, 2.68], [.06, 2.76]], [-6.7, -4.95], { dua: true, r: .05 }), JY([[.3, 1.24], [.68, 1.3], [.7, 1.6], [.3, 1.6]], [-6.9, -5.85], { dua: true, r: .06 }), JX([[-5.55, 1.72], [-4.5, 1.66], [-4.5, 2.6], [-5.25, 2.58]], [.6, 5], { r: .06 }), ...jd.map(y => JX(segi(y, 1.9, y + .38, 2.32), [.6, 5], { r: .07 }))],
    bukaan: [JX(pt, [.6, 5], { sisi: -1 })], garis: { cincin: [-3.8, -1.8, .3, 3.0, 5.2, 7.4, 9.4], datar: [[1.36, -5.2, 3.6]], pintu: [JX([[-5.72, 1.3], [-4.3, 1.24], [-4.3, 2.74], [-5.3, 2.72]], [.5, 5]), JX(segi(6.2, 2.2, 7.0, 2.7), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.4, { sisi: [-1], jendela: [segi(-3.1, 1.9, -2.6, 2.36)] });
  isiKabin(K, { y: [-5.85, 2.98], z: 1.0, langit: 3.0, sekatTengah: [-3.85, 3.0, [.8, 1.8, 1.0]], kok: { x: .54, y: -4.72, z: 1.42, panel: [-5.5, 1.36, 1.84, 1.6], gaya: 'jarum', atas: [-4.6, 2.84] }, bangku: berhadapan(.92, [-1.6, -1.05, -.5, .05, .6, 1.15, 1.7, 2.25]) });
  tigaMesin(K, {});
  // lunas: balok sudut lambung perahu + undakan
  K.add('lunas', prismaX([[-5.6, .72], [-4.6, .56], [2.95, .56], [3.05, .92], [2.6, .74], [-4.5, .7]], -.05, .05), K.G);
  DUA.forEach(([s, n]) => {
    K.add(`alur_perahu_${n}`, pipa(lengkung([[s * .84, -5.9, 1.5], [s * 1.19, -4.4, 1.33], [s * 1.205, -1, 1.32], [s * 1.205, 2.9, 1.33]], 3), .028), K.G);
    K.add(`pelampung_${n}`, badan([[-.55, .05, .05, .05, 1.42], [-.2, .3, .26, .3, 1.42, 2.2, 1.7], [.6, .4, .32, .44, 1.42, 2.4, 1.6], [2.0, .4, .32, .44, 1.42, 2.4, 1.6], [2.7, .16, .16, .2, 1.46], [2.9, .04, .04, .04, 1.48]], { seg: 22, n: 3, xc: s * 2.05 }), K.A);
    K.add(`pelampung_topang_${n}`, gab([pipa([[s * 1.12, .1, 2.35], [s * 1.95, .7, 1.68]], .055), pipa([[s * 1.12, 2.1, 2.35], [s * 1.95, 1.6, 1.68]], .055), prismaY([[s * 1.1, 1.36], [s * 1.75, 1.4], [s * 1.75, 1.5], [s * 1.1, 1.52]], .5, 1.8)]), K.B);
    K.roda(`roda_${n}`, s * 2.05, 1.3, .42, .26, { roda: 2, batang: [[[s * 2.05, .95, 1.05]]], r: .075, peredam: [[s * 2.05, 1.3, .5], [s * 2.05, 1.45, 1.1]] });
    K.pisau(`pengarah_air_${n}`, [[s * .55, -5.35, .92, -1]], .24, .16);
  });
  K.rodaTegak('roda_hidung', 0, -4.75, .8, .3, .18, { roda: 2, r: .06 });
  K.pitot(.62, -6.0, .4); K.wiper(lam, -6.0, -5.4); K.lampuNav(2.46, .8, 1.42); K.sorot(0, -5.6, .72); K.jenjang([[-5.0, 1.0]]);
  K.add('derek', `${pipa([[-1.05, -3.6, 3.0], [-1.55, -3.05, 3.08]], .045)} | add(${silinder(.1, .34, -1.45, -3.1, 3.02, 'y', 16)})`, K.G); K.gagang('gagang', [[-1.22, -2.05, 1.6], [1.2, -4.1, 1.6], [-1.2, -4.1, 1.6]]);
});
/* ---------- Z-18 ---------- rotor Ø 19, panjang 23,05, tinggi 7. Ciri: badan tiga mesin yang DIHALUSKAN (perut rata, bukan perahu), hidung bulat besar berkaca lebar, tonjolan roda panjang di samping, pintu landai belakang, saringan kotak di mulut mesin, bola optik di dagu. Abu laut. Kulit kiri bisa dibuka. */
aset('heli-angkut-tiga-mesin-14', { nama: 'Helikopter angkut tiga mesin 2014', kelompok: BERAT, acuan: 'Changhe Z-18', tahun: 2014, ukuran: ukur({ D: 18.9, n: 6, a0: 15, badan: [-6.75, 14.05], T: 7.0 }), buka: ['bukaa', 'ramp', 'pintub'] }, { cat: '#9aa5ab', cat2: '#7d8990', garis: '#58636a', kabin: '#4d5456' }, K => {
  const lam = new Lambung([[-6.7, .58, 1.18, 2.0, 2.2], [-6.1, .98, .92, 2.5, 2.5], [-5.2, 1.22, .76, 3.06, 3], [-4.4, 1.3, .72, 3.22, 3.6], [3.3, 1.3, .7, 3.24, 3.6, 4.5], [4.6, 1.24, 1.06, 3.24, 3.2, 5], [5.9, 1.05, 1.58, 3.2, 2.9, 7], [6.6, .88, 1.8, 3.17, 2.7, 3.2], [9.0, .47, 2.42, 3.08, 2.3], [11.4, .28, 2.7, 3.06, 2.2]], { hidung: [.72, 1.5, 2.1] });
  const pt = [[-3.6, .9], [-2.25, .9], [-2.25, 2.72], [-3.6, 2.72]], jd = [-1.15, .15, 1.45, 2.6], L = landai({ y0: 3.35, z0: .8, y1: 5.9, z1: 1.66, zA: 2.86, w: .96, yb: 6.5, turun: .62 });
  K.kulitUtama(lam, { ruang: [-6.1, 6.35], dasar: .8, langit: 3.1, kurang: L.lubang,
    kaca: [JY([[.06, 1.78], [.86, 1.72], [.9, 2.56], [.74, 2.76], [.06, 2.84]], [-6.7, -4.85], { dua: true, r: .06 }), JY([[.3, 1.16], [.74, 1.2], [.76, 1.52], [.3, 1.52]], [-6.9, -5.85], { dua: true, r: .06 }), JX([[-5.55, 1.66], [-4.25, 1.6], [-4.25, 2.68], [-5.1, 2.68]], [.6, 5], { r: .06 }), ...jd.map(y => JX(segi(y, 1.72, y + .5, 2.24), [.6, 5], { r: .1 }))],
    bukaan: [JX(pt, [.6, 5], { sisi: 1 })], garis: { cincin: [-3.9, -1.9, .0, 1.3, 3.25, 6.8, 8.6, 10.2], pintu: [JX([[-5.7, 1.1], [-4.1, .96], [-4.1, 2.86], [-5.2, 2.86]], [.5, 5]), JX(segi(7.0, 2.3, 7.8, 2.8), [.2, 5], { r: .04 })] } });
  L.pasang(K); rampRapi(K, lam); K.porosnya('pintub', [0, 6.4, 2.86], ['x', -.9, 0]);
  K.pintuGeser(pt, 1.45, { sisi: [1], jendela: [segi(-3.2, 1.7, -2.65, 2.24)] });
  isiKabin(K, { y: [-5.85, 3.33], z: .84, langit: 3.1, sekat: false, sekatTengah: [-3.85, 3.1, [.85, 1.85, .84]], kok: { x: .56, y: -4.62, z: 1.28, panel: [-5.45, 1.22, 1.72, 1.7], atas: [-4.5, 2.9] }, bangku: berhadapan(1.0, [-1.55, -1.0, -.45, .1, .65, 1.2, 1.75, 2.3, 2.85]) });
  tigaMesin(K, { zt: 3.24, saring: true, T: 4.96 });
  DUA.forEach(([s, n]) => {
    K.tutup(`sponson_${n}`, new Lambung([[-.6, .12, .95, 1.35, 2.6], [.2, .44, .7, 1.72, 3], [2.9, .46, .7, 1.74, 3], [4.1, .12, 1.05, 1.45, 2.6]], { xc: s * 1.52, seg: 22 }).loft(), K.A, [L.lubang[0]]);
    K.add(`sponson_garis_${n}`, kotak(.012, .02, .8, s * 1.972, 1.0, 1.2), K.G);
    K.roda(`roda_${n}`, s * 1.68, 1.75, .43, .27, { roda: 2, batang: [[[s * 1.68, 1.4, 1.0]]], r: .075 });
    K.pisau(`antena_sisi_${n}`, [[s * .5, 7.6, 2.12, -1]], .3, .12);
  });
  K.rodaTegak('roda_hidung', 0, -4.85, .9, .31, .18, { roda: 2, r: .06 });
  K.mata('mata', 0, -6.05, .82, .2, { gantung: 1 }); K.pitot(.66, -5.95, .4); K.wiper(lam, -5.95, -5.35); K.lampuNav(1.99, .5, 1.4); K.sorot(.4, -5.0, .74); K.jenjang([[-4.9, .92]]);
  K.suarPanas('suar_panas', [[.72, 7.0, 2.6], [-.72, 7.0, 2.6]]); K.gagang('gagang', [[1.32, -3.75, 1.6], [1.32, -4.0, 1.4], [-1.32, -4.0, 1.4]]);
  K.belahSisi({ y: [-3.8, 3.25], z: [.86, 2.98], belah: /^(badan|gagang|sponson_l|sponson_garis_l)/, pindah: /^(roda_l_|jenjang_l|wiper_l|lampu_l)/ });
  K.titik.berdiri = [[0, .84, 1.6, 0, 'juru muat'], [.25, .84, -2.4, 0, 'pasukan berdiri']];
  K.titik.kamera = [[0, 2.5, -3.1, 0, 1.6, 3.2], [0, 2.5, 3.1, 0, 1.3, -3.0], [0, 2.45, 3.3, 0, 1.75, 5.5]];
});
/* ---------- Z-8L / Z-8D ---------- rotor Ø 18,9, panjang 23, tinggi 7. Ciri: BADAN LEBAR (kabin 2,4 m) hampir kotak, tonjolan samping memanjang dari pintu depan sampai pintu landai, jendela sedikit, hidung radar runcing, dua bola sensor, penebar suar besar. */
aset('heli-angkut-badan-lebar-19', { nama: 'Helikopter angkut badan lebar 2019', kelompok: BERAT, acuan: 'Changhe Z-8L / Z-8D', tahun: 2019, ukuran: ukur({ D: 18.9, n: 6, a0: 15, badan: [-6.95, 14.05], T: 7.0 }) }, { cat: '#5f6b4a', cat2: '#4d573d', garis: '#39422f', kabin: '#444a3c' }, K => {
  const lam = new Lambung([[-6.95, .34, 1.3, 1.78, 2.1], [-6.3, .92, .98, 2.32, 2.6], [-5.3, 1.36, .76, 3.04, 3.4], [-4.4, 1.48, .7, 3.22, 4.4, 4], [3.3, 1.48, .7, 3.24, 4.4, 5], [4.6, 1.4, 1.06, 3.24, 3.8, 5.5], [5.95, 1.2, 1.5, 3.2, 3.2, 5.5], [6.7, .96, 1.86, 3.17, 2.9, 3.2], [9.0, .48, 2.42, 3.08, 2.4], [11.4, .28, 2.7, 3.06, 2.2]], { hidung: [.8, 1.48, 2] });
  const pt = [[-3.7, .9], [-2.2, .9], [-2.2, 2.76], [-3.7, 2.76]], L = landai({ y0: 3.35, z0: .8, y1: 5.95, z1: 1.68, zA: 2.86, w: 1.08, yb: 6.5, turun: .62, daun: false }); L.lubang.pop();
  K.kulitUtama(lam, { ruang: [-6.1, 6.35], dasar: .8, langit: 3.1, kurang: L.lubang, loreng: [[CAT('#7c7a58', .65), K.gumpal(21, [-6.2, 10.5], [.8, 3.2], 5, 1.0)], [CAT('#3f4a38', .65), K.gumpal(8, [-6.2, 10.5], [.8, 3.2], 4, .9)]],
    kaca: [JY([[.06, 1.76], [.92, 1.7], [.98, 2.56], [.8, 2.76], [.06, 2.84]], [-6.6, -4.8], { dua: true, r: .06 }), JX([[-5.55, 1.64], [-4.25, 1.58], [-4.25, 2.68], [-5.1, 2.68]], [.7, 5], { r: .06 }), JX(segi(-.6, 1.78, -.1, 2.28), [.7, 5], { r: .1 }), JX(segi(1.9, 1.78, 2.4, 2.28), [.7, 5], { r: .1 })],
    bukaan: [JX(pt, [.7, 5])], garis: { cincin: [-3.95, -1.95, .5, 3.25, 6.8, 8.6, 10.2], pintu: [JX([[-5.7, 1.1], [-4.1, .96], [-4.1, 2.86], [-5.2, 2.86]], [.6, 5]), JX(segi(5.0, 2.1, 5.8, 2.7), [.4, 5], { r: .04 })] } });
  L.pasang(K); rampRapi(K, lam); K.pintuGeser(pt, 1.6, { jendela: [segi(-3.25, 1.76, -2.7, 2.26)] });
  isiKabin(K, { y: [-5.8, 3.33], z: .84, langit: 3.1, sekat: false, sekatTengah: [-3.9, 3.1, [.95, 1.85, .84]], kok: { x: .6, y: -4.62, z: 1.28, panel: [-5.4, 1.22, 1.72, 1.8], atas: [-4.5, 2.9] }, bangku: berhadapan(1.18, [-1.5, -.95, -.4, .15, .7, 1.25, 1.8, 2.35, 2.9]) });
  tigaMesin(K, { zt: 3.24, w: 1.06, saring: true, T: 4.96 });
  DUA.forEach(([s, n]) => {
    K.tutup(`sponson_${n}`, new Lambung([[-2.1, .12, .92, 1.3, 2.6], [-1.3, .46, .68, 1.74, 3.6], [3.3, .48, .68, 1.76, 3.6], [4.7, .12, 1.1, 1.5, 2.6]], { xc: s * 1.7, seg: 22 }).loft(), K.A, [L.lubang[0]]);
    K.add(`sponson_garis_${n}`, gab([-.4, .9, 2.4].map(y => kotak(.012, .02, .84, s * 2.172, y, 1.21))), K.G); K.roda(`roda_${n}`, s * 1.86, 1.75, .43, .27, { roda: 2, batang: [[[s * 1.86, 1.4, 1.0]]], r: .075 });
  });
  K.rodaTegak('roda_hidung', 0, -4.8, .88, .31, .18, { roda: 2, r: .06 }); K.mata('mata', .5, -5.75, .82, .19, { gantung: 1 }); K.mata('matab', -.5, -5.75, .84, .13, { gantung: 1 });
  K.add('hidung_radar', new Lambung([[-7.02, .2, 1.36, 1.68, 2], [-6.7, .57, 1.12, 1.98, 2.2], [-6.62, .62, 1.1, 2.04, 2.3]], { hidung: [.6, 1.48, 2] }).loft(), K.B);
  K.tutup('punuk', new Lambung([[5.6, .18, 3.1, 3.42, 2.6], [6.4, .34, 3.05, 3.62, 2.8], [7.8, .3, 3.0, 3.5, 2.6], [8.7, .1, 3.0, 3.2, 2.4]], { seg: 20 }).loft());
  K.pitot(.6, -5.95, .4); K.wiper(lam, -5.9, -5.3); K.lampuNav(2.19, .3, 1.4); K.suarPanas('suar_panas', [[.95, 5.4, 2.4], [.95, 5.75, 2.4], [-.95, 5.4, 2.4], [-.95, 5.75, 2.4]]); K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.49, -4.02, 1.6]]));
});

/* =====================================================================================================
   RINGAN DAN SEDANG
   ===================================================================================================== */
/* ---------- Z-9 ---------- rotor Ø 11,94 (4 bilah), panjang 13,7, tinggi 4,06. Ciri: hidung landak lancip panjang, KIPAS EKOR di pangkal sirip tinggi, stabilo bersirip ujung, roda lipat, dua mesin di punggung landai, bola optik di dagu, tabung rudal antitank di palang samping. */
aset('heli-angkut-kipas-ekor-94', { nama: 'Helikopter serbaguna kipas ekor 1994', kelompok: ANGKUT, acuan: 'Harbin Z-9W (turunan AS365N)', tahun: 1994, ukuran: ukur({ D: 11.94, n: 4, a0: 18, badan: [-4.2, 7.72], T: 4.06 }) }, { cat: '#6b7852', cat2: '#56613f', garis: '#434c34', kabin: '#40443a' }, K => {
  const lam = new Lambung([[-4.15, .24, .88, 1.16, 2], [-3.6, .58, .68, 1.48, 2.3], [-2.8, .9, .55, 1.98, 2.6], [-2.1, 1.0, .5, 2.3, 3], [.9, 1.0, .5, 2.32, 3.2], [1.7, .82, .68, 2.28, 2.8], [2.8, .44, 1.08, 2.1, 2.4], [6.3, .2, 1.42, 1.9, 2.2]], { hidung: [.8, 1.02, 2] });
  const pt = [[-1.2, .62], [.3, .62], [.3, 2.06], [-1.2, 2.06]];
  K.kulitUtama(lam, { t: .04, ruang: [-3.4, 1.0], dasar: .52, langit: 2.24, loreng: [[CAT('#8a8059', .65), K.gumpal(12, [-3.6, 6], [.6, 2.2], 4, .7)]],
    kaca: [JY([[.05, 1.24], [.68, 1.18], [.74, 1.92], [.58, 2.1], [.05, 2.15]], [-3.9, -2.0], { dua: true, r: .05 }), JX([[-2.68, 1.16], [-1.42, 1.08], [-1.42, 2.04], [-2.15, 2.06]], [.45, 5]), JX(segi(.42, 1.2, .84, 1.96), [.45, 5], { r: .08 })],
    bukaan: [JX(pt, [.45, 5])], garis: { cincin: [1.9, 3.1, 4.4, 5.6], pintu: [JX([[-2.85, .66], [-1.3, .58], [-1.3, 2.14], [-2.2, 2.14]], [.35, 5]), JX(segi(1.8, 1.05, 2.4, 1.6), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.55, { jendela: [segi(-1.05, 1.12, -.5, 1.98), segi(-.35, 1.12, .18, 1.98)] });
  isiKabin(K, { y: [-3.2, .98], z: .55, langit: 2.24, t: .04, kok: { x: .46, y: -1.95, z: .92, panel: [-2.72, .88, 1.32, 1.2], gaya: 'jarum', atas: [-1.85, 2.12] }, bangku: [[-.7, .62, 0], [-.23, .62, 0], [.23, .62, 0], [.7, .62, 0]] });
  K.tutup('punggung', new Lambung([[-1.8, .4, 2.18, 2.42, 2.6], [-.8, .66, 2.18, 2.78, 3], [1.2, .66, 2.18, 2.82, 3], [2.8, .4, 1.95, 2.48, 2.6], [4.0, .16, 1.85, 2.08, 2.4]], { hidung: [.6, 2.35] }).loft());
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, kotak(.03, .42, .22, s * .652, -.05, 2.52, .05), HITAM); K.kisi(`kisi_${n}`, [[s * .66, 1.0, 2.5]], .012, .24, { n: 6 }); K.knalpot(`knalpot_${n}`, s * .34, 2.25, 2.56, .15, .45, { yaw: 16, naik: 12 });
    K.add(`stabil_${n}`, sayap(s, [[.14, 5.2, .62, 1.62, .1, 0], [1.5, 5.28, .52, 1.62, .1, 0]]), K.A); K.add(`sirip_ujung_${n}`, sirip([[1.25, 5.38, .5, s * 1.52, .09], [1.62, 5.2, .72, s * 1.52, .09], [2.25, 5.5, .42, s * 1.52, .08]]), K.B);
    K.roda(`roda_${n}`, s * .95, .95, .25, .16, { s: -s, batang: [[[s * .72, .6, .64]]], r: .05 }); K.add(`pintu_roda_${n}`, kotak(.03, .62, .3, s * .93, .85, .47, .04, [0, s * -24, 0]), K.B);
  });
  gantungan(K, .45, 1.5, -.15, .74, 'tabung4');
  K.rodaTegak('roda_hidung', 0, -2.7, .58, .18, .11, { roda: 2, r: .04 });
  K.kipasEkor([0, 6.95, 1.72], .5, { tebal: .34, n: 13, bibir: .16, bahan: K.B, arah: -1, sirip: [sirip([[1.75, 6.1, 1.6, 0, .15], [2.4, 6.6, 1.1, 0, .15], [3.92, 7.12, .58, 0, .13], [4.04, 7.2, .42, 0, .1]]), sirip([[.86, 6.8, .42, 0, .14], [1.35, 6.4, 1.0, 0, .2]])] });
  K.rotor('rotor', [0, 0, 3.42], 5.97, 4, { a0: 18, arah: -1, lebar: .4, tiang: 2.75, hub: 'karet', ujung: 'lancip', ujungBahan: null, strip: .95, kulai: .034 });
  K.mata('mata', 0, -3.3, .6, .19, { gantung: 1 }); K.pitot(.45, -3.2, .3); K.wiper(lam, -3.3, -2.8); K.suar(0, 2.9, 2.44, .045); K.lampuNav(1.62, 5.5, 1.62); K.pisau('antena', [[0, 4.6, 2.02], [0, 3.6, 1.22, -1]], .3, .14); K.jenjang([[-1.95, .58]]);
});
/* ---------- Z-11 ---------- rotor Ø 10,69 (3 bilah), panjang 13, tinggi 3,14. Ciri: helikopter latih/pengintai kecil berkaca hidung besar, satu mesin, bola optik bundar DI ATAS atap kokpit, senapan mesin + roket di sayap palang, kaki ski, sirip panah atas-bawah. */
aset('heli-pengintai-ski-98', { nama: 'Helikopter pengintai ski Tiongkok 1998', kelompok: INTAI, acuan: 'Changhe Z-11W (kerabat AS350)', tahun: 1998, ukuran: ukur({ D: 10.69, n: 3, a0: -75, badan: [-3.35, 7.6], T: 3.14 }) }, { cat: '#7d8a6a', cat2: '#5d684c', garis: '#4a5340', kabin: '#45483e' }, K => {
  const lam = new Lambung([[-3.3, .46, .78, 1.26, 2.1], [-2.75, .72, .58, 1.58, 2.3], [-2.0, .9, .49, 1.96, 2.5], [-1.2, .96, .46, 2.12, 2.8], [.3, .95, .46, 2.12, 2.9], [1.0, .84, .56, 2.06, 2.7], [1.8, .52, .92, 1.92, 2.4], [2.7, .3, 1.18, 1.8, 2.2], [6.4, .13, 1.5, 1.78, 2]], { hidung: [.85, 1.0, 2.1] });
  const pt = [[-.6, .6], [.55, .6], [.55, 1.92], [-.6, 1.92]];
  K.kulitUtama(lam, { t: .035, ruang: [-3.0, .82], dasar: .5, langit: 2.04,
    kaca: [JY([[.035, .82], [.64, .84], [.7, 1.66], [.5, 1.92], [.035, 1.97]], [-3.5, -1.72], { dua: true, r: .1 }), JX([[-2.32, .84], [-.8, .78], [-.8, 1.9], [-1.6, 1.92]], [.45, 5], { r: .06 })],
    bukaan: [JX(pt, [.4, 5])], garis: { cincin: [1.9, 3.0, 4.2, 5.4], pintu: [JX([[-2.46, .62], [-.69, .54], [-.69, 2.0], [-1.66, 2.0]], [.3, 5]), JX(segi(1.05, .85, 1.6, 1.5), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.2, { jendela: [segi(-.46, .98, .42, 1.84)] });
  isiKabin(K, { y: [-2.8, .8], z: .54, langit: 2.04, t: .035, kok: { x: .42, y: -1.45, z: .86, panel: [-2.2, .76, 1.14, .9], gaya: 'jarum', kursi: 'polos', konsol: false }, h: .3, bangku: [[-.6, .4, 0], [-.05, .4, 0], [.5, .4, 0]] });
  K.tutup('punggung', new Lambung([[-.75, .22, 2.0, 2.22, 2.4], [-.1, .4, 2.0, 2.5, 2.6], [1.0, .4, 2.0, 2.5, 2.6], [2.1, .28, 1.82, 2.3, 2.4], [2.5, .2, 1.8, 2.16, 2.2]], { hidung: [.35, 2.12] }).loft()); K.knalpot('knalpot', 0, 2.38, 2.1, .15, .42, { naik: 18 });
  DUA.forEach(([s, n]) => { K.add(`isap_${n}`, `${silinder(.13, .03, s * .4, .5, 2.28, 'x', 18)}`, HITAM); K.kisi(`kisi_${n}`, [[s * .395, 1.25, 2.26]], .012, .2, { n: 5 }); K.add(`stabil_${n}`, sayap(s, [[.08, 5.0, .52, 1.66, .1, 0], [1.3, 5.04, .44, 1.66, .1, 0]]), K.A); });
  K.add('sirip', sirip([[1.58, 5.75, .85, 0, .11], [2.0, 6.1, .66, 0, .12], [2.98, 6.92, .36, 0, .11], [3.05, 6.98, .28, 0, .09]]), K.B); K.add('sirip_bawah', sirip([[.9, 6.7, .3, 0, .1], [1.62, 5.9, .66, 0, .12]]), K.B); K.add('ekor_kotak', silinder(.085, .22, -.08, 6.65, 1.92, 'x', 14), K.G); K.rotorEkor([-.22, 6.65, 1.92], .93, 2, { s: -1, lebar: .18, a0: 55 });
  K.add('leher_mata', bubut([[0, 0], [.17, 0], [.13, .1], [0, .1]], 18) + ' | move(.42,-1.15,2.08)', K.G); K.mata('mata', .42, -1.15, 2.2, .19, { gantung: -1 });
  K.add('palang_senjata', gab([-.15, .4].map(y => pipa([[-1.55, y, .86], [1.55, y, .86]], .032))), K.G); K.muat('muat_l', 1.46, .15, .86, 'roket7', { h: .06 }); K.muat('muat_r', -1.46, .15, .86, 'roket7', { h: .06 }); DUA.forEach(([s, n]) => K.muat(`mg_${n}`, s * 1.14, .12, .84, 'kanon', { h: .05 }));
  K.ski({ x: 1.1, y0: -2.6, y1: 1.15, kaki: [-1.35, .65], zBadan: .52, xBadan: .5, r: .04, naik: .26 });
  K.rotor('rotor', [0, 0, 2.92], 5.345, 3, { a0: -75, arah: -1, lebar: .35, tiang: 2.42, hub: 'karet', kulai: .036, ujungBahan: null });
  K.pitot(.0001, -3.1, .3, { satu: 1 }); K.suar(0, 3.4, 1.74, .04); K.lampuNav(1.32, 5.2, 1.66); K.pisau('antena', [[0, 4.0, 1.74], [0, 3.8, 1.3, -1]], .28, .12);
});
/* ---------- Z-15 / AC352 ---------- rotor Ø 14,8 (5 bilah), panjang 18,06, tinggi 5,34. Ciri: badan modern gemuk halus, JENDELA BESAR berderet, hidung radar bulat, tonjolan roda kecil di belakang kabin, tiang ekor tinggi, rotor ekor TIGA bilah di puncak sirip kanan, stabilo berujung sirip kecil. Putih-biru. */
aset('heli-angkut-sedang-16', { nama: 'Helikopter angkut sedang 2016', kelompok: ANGKUT, acuan: 'Harbin Z-15 / AC352 (kembaran H175)', tahun: 2016, ukuran: ukur({ D: 14.8, n: 5, a0: -82, badan: [-5.05, 10.66], T: 5.34 }) }, { cat: '#dfe2e0', cat2: '#3d678c', garis: '#8a9498', kabin: '#565d60' }, K => {
  const BR = CAT('#3d678c', .5), lam = new Lambung([[-5.0, .4, .92, 1.42, 2.1], [-4.3, .78, .66, 1.84, 2.3], [-3.4, 1.08, .52, 2.36, 2.7], [-2.6, 1.18, .48, 2.56, 3], [1.9, 1.18, .48, 2.58, 3.2], [2.9, .98, .82, 2.56, 2.8], [4.1, .56, 1.46, 2.48, 2.4], [8.4, .27, 2.02, 2.46, 2.2], [8.9, .2, 2.1, 2.44, 2.2]], { hidung: [.75, 1.16, 2.1] });
  const pt = [[-1.55, .62], [-.35, .62], [-.35, 2.2], [-1.55, 2.2]];
  K.kulitUtama(lam, { ruang: [-4.3, 2.0], dasar: .54, langit: 2.5, loreng: [[BR, [kotak(9, 7.5, .22, 0, -.6, 1.02, 0, [2, 0, 0]), kotak(9, 1.6, 9, 0, 5.6, 2, 0, [32, 0, 0])]]],
    kaca: [JY([[.05, 1.46], [.86, 1.4], [.94, 2.18], [.74, 2.34], [.05, 2.4]], [-4.7, -2.55], { dua: true, r: .05 }), JY([[.24, .84], [.62, .88], [.64, 1.16], [.24, 1.16]], [-4.9, -3.8], { dua: true, r: .07 }), JX([[-3.35, 1.3], [-1.8, 1.24], [-1.8, 2.24], [-2.7, 2.26]], [.5, 5]), JX(segi(-.1, 1.24, .78, 2.14), [.5, 5], { r: .12 }), JX(segi(.95, 1.24, 1.8, 2.14), [.5, 5], { r: .12 })],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [2.4, 3.8, 5.0, 6.4, 7.8], pintu: [JX([[-3.5, .76], [-1.67, .62], [-1.67, 2.32], [-2.76, 2.34]], [.4, 5]), JX(segi(2.5, 1.3, 3.3, 1.9), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.3, { jendela: [segi(-1.38, 1.24, -.52, 2.1)] });
  isiKabin(K, { y: [-4.0, 1.98], z: .58, langit: 2.5, kok: { x: .5, y: -2.4, z: .98, panel: [-3.2, .94, 1.42, 1.45], atas: [-2.3, 2.38] }, bangku: [[-.75, 1.55, 0], [-.25, 1.55, 0], [.25, 1.55, 0], [.75, 1.55, 0], [-.75, .62, 0], [.75, .62, 0], [.25, .62, 0], [-.25, .62, 0]] });
  K.tutup('punggung', new Lambung([[-2.3, .5, 2.44, 2.78, 2.6], [-1.0, .84, 2.44, 3.26, 2.8], [1.8, .86, 2.44, 3.3, 2.8], [3.6, .56, 2.3, 3.0, 2.6], [5.2, .24, 2.2, 2.6, 2.4]], { hidung: [.8, 2.68] }).loft());
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, kotak(.03, .6, .3, s * .845, -.35, 2.86, .06), HITAM); K.kisi(`kisi_${n}`, [[s * .85, 1.3, 2.86]], .012, .3, { n: 8 }); K.knalpot(`knalpot_${n}`, s * .56, 3.0, 2.98, .19, .6, { yaw: 22, naik: 10 });
    K.tutup(`sponson_${n}`, new Lambung([[.5, .08, .68, .98, 2.4], [1.1, .28, .5, 1.18, 2.8], [2.6, .28, .54, 1.18, 2.8], [3.5, .06, .84, 1.06, 2.4]], { xc: s * 1.26, seg: 20 }).loft(), BR); K.roda(`roda_${n}`, s * 1.45, 1.75, .3, .2, { s: -s, batang: [[[s * 1.3, 1.45, .72]]], r: .055 });
    K.add(`stabil_${n}`, sayap(s, [[.18, 7.5, .8, 2.24, .11, 0], [1.75, 7.65, .6, 2.24, .1, 0]]), K.A); K.add(`sirip_ujung_${n}`, sirip([[1.96, 7.85, .42, s * 1.76, .09], [2.26, 7.68, .62, s * 1.76, .09], [2.72, 7.95, .36, s * 1.76, .08]]), BR);
  });
  K.rodaTegak('roda_hidung', 0, -3.45, .62, .21, .13, { roda: 2, r: .045 });
  K.add('sirip', sirip([[2.12, 7.7, 1.7, 0, .14], [2.8, 8.2, 1.3, 0, .14], [4.1, 8.85, .85, 0, .13], [4.24, 8.95, .64, 0, .1]]), BR); K.add('sirip_bawah', sirip([[1.65, 8.35, .45, 0, .1], [2.15, 7.95, .9, 0, .13]]), K.A);
  K.add('ekor_kotak', silinder(.15, .32, -.14, 9.06, 3.74, 'x', 16), K.G); K.rotorEkor([-.34, 9.06, 3.74], 1.6, 3, { s: -1, lebar: .24, a0: 90 });
  K.rotor('rotor', [0, 0, 3.92], 7.4, 5, { a0: -82, arah: -1, lebar: .42, tiang: 3.2, hub: 'karet', ujung: 'lancip', kulai: .032, ujungBahan: BR });
  K.pitot(.55, -4.0, .4); K.wiper(lam, -4.0, -3.35); K.suar(0, 3.9, 2.92, .05); K.lampuNav(1.56, 1.2, .9); K.pisau('antena', [[0, 5.8, 2.52], [0, 5.2, 1.6, -1]]); K.jenjang([[-2.45, .64]]); K.sorot(0, -3.9, .58);
});

/* =====================================================================================================
   KELUARGA LIMA BILAH (Z-20): versi laut dan versi serbu. Badan dasarnya disamakan dengan heli-angkut-lima-bilah-18 di kit-alut-heli.mjs.
   ===================================================================================================== */
function limaBilah(K, { laut = false }) {
  const lam = new Lambung([[-4.35, .62, .6, 1.3, 2.4], [-3.9, .84, .5, 1.52, 2.6], [-3.4, 1.0, .45, 1.8, 2.8], [-2.6, 1.13, .42, 2.24, 3.2], [-2.0, 1.18, .42, 2.36, 3.6], [-.5, 1.18, .42, 2.4, 3.8], [1.9, 1.16, .42, 2.4, 3.6], [3.2, .84, .74, 2.36, 3], [4.6, .5, 1.05, 2.22, 2.6], [8.4, .28, 1.36, 2.02, 2.3], [9.7, .14, 1.52, 1.95, 2.2]], { hidung: [.55, .98, 2.2] });
  const pintu = [[-1.25, .72], [.55, .72], [.55, 2.12], [-1.25, 2.12]], sisi = laut ? -1 : undefined;
  K.kulitUtama(lam, { ruang: [-3.75, 1.85], dasar: .55, langit: 2.32, ...(laut ? {} : { loreng: [[CAT('#7b7a55', .65), K.gumpal(17, [-3.8, 9], [.5, 2.4], 5, .8)]] }),
    kaca: [JY([[.07, 1.42], [.8, 1.36], [.8, 2.12], [.07, 2.14]], [-4.2, -2.5], { dua: true }), JX([[-3.32, 1.2], [-2.02, 1.2], [-2.02, 2.06], [-2.66, 2.08], [-3.1, 1.72]], [.9, 5]), ...(laut ? [JX(segi(-.5, 1.3, .1, 1.95), [.4, 5], { sisi: 1, r: .1 })] : [JX(segi(-1.85, 1.3, -1.42, 2.06), [.4, 5])]), JY([[.28, .62], [.66, .7], [.7, 1.0], [.3, 1.0]], [-4.4, -3.6], { dua: true, r: .1 })],
    bukaan: [JX(pintu, [.4, 5], sisi ? { sisi } : {})], garis: { cincin: [-3.6, 3.1, 4.7, 6.4, 8.1], datar: [[1.1, 1.95, 4.6]], pintu: [JX(segi(3.5, 1.35, 4.2, 1.85), [.2, 3], { r: .04 }), JX([[-3.42, .66], [-1.95, .62], [-1.95, 2.14], [-2.72, 2.18], [-3.2, 1.8]], [.4, 5])] } });
  K.pintuGeser(pintu, 1.86, { ...(sisi ? { sisi: [sisi] } : {}), jendela: laut ? [segi(-.75, 1.3, .05, 1.95)] : [segi(-1.12, 1.25, -.42, 1.98), segi(-.28, 1.25, .42, 1.98)] });
  K.tutup('punggung', new Lambung([[-2.15, .34, 2.12, 2.44, 2.6], [-1.3, .56, 2.12, 2.86, 2.8], [-.2, .68, 2.12, 3.02, 3], [1.6, .66, 2.12, 2.98, 3], [2.9, .4, 2.12, 2.7, 2.6], [3.7, .16, 2.12, 2.4, 2.4]], { hidung: [.5, 2.35, 2] }).loft());
  K.tutup('punuk', new Lambung([[3.1, .16, 2.1, 2.5, 2.6], [3.8, .27, 2.0, 2.66, 2.8], [5.3, .22, 1.95, 2.44, 2.6], [6.2, .08, 1.95, 2.14, 2.4]], { seg: 20 }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.35, .27, 2.36, 2.9, 2.4], [.2, .33, 2.28, 2.96, 2.8], [1.6, .34, 2.26, 2.94, 2.8], [2.5, .28, 2.32, 2.84, 2.4]], { xc: s * .84, seg: 24 }), { isap: .3, bibir: K.B }); K.kisi(`kisi_${n}`, [[s * 1.172, .9, 2.6]], .012, .3, { n: 6 });
    // pelunak panas: kotak menghadap samping-atas
    K.tutup(`knalpot_${n}`, new Lambung([[2.3, .24, 2.4, 2.84, 3.4], [2.8, .3, 2.34, 2.86, 4], [3.5, .26, 2.36, 2.8, 4]], { xc: s * .94, seg: 20 }).loft(), K.G); K.ulang(`knalpot_celah_${n}`, kotak(.05, .13, .34, 0, 0, 0, .01), [2.75, 2.95, 3.15].map(y => [s * 1.225, y, 2.6]), HITAM);
    K.roda(`roda_${n}`, s * 1.18, -1.3, .33, .24, { s, batang: [[[s * .95, -2.0, .75]], [[s * 1.1, -1.42, 1.0]]], r: .075, peredam: [[s * 1.18, -1.3, .4], [s * 1.12, -1.42, 1.35]] });
    K.add(`r_stabil_sayap${n}`, sayap(s, [[.06, 9.42, 1.02, 1.78, .12, 0], [2.0, 9.62, .8, 1.78, .1, 0], [2.19, 9.72, .56, 1.78, .1, 0]]), K.A);
  });
  K.porosnya('stabil', [0, 9.7, 1.78], ['x', -.1, .6]);
  K.add('sirip', sirip([[1.6, 7.95, 2.35, 0, .11], [2.25, 8.5, 1.75, 0, .12], [3.95, 9.85, 1.06, 0, .13], [4.05, 9.98, .85, 0, .1]]), K.A); K.add('ekor_kotak', bubutX([[0, 0], [.17, 0], [.14, .14], [.07, .26], [0, .26]], -1, -.02, 9.98, 3.62, 16), K.G); K.rotorEkor([-.3, 9.98, 3.62], 1.675, 4, { s: -1, lebar: .25, miring: 20, a0: 10 });
  K.rotor('rotor', [0, 0, 3.68], 8.1, 5, { a0: -82, lebar: .5, ujung: 'rebah', tiang: 2.98, kulai: .034, hub: 'karet', ujungBahan: null, strip: .95 });
  K.lantai(.6, [-3.6, 1.82], { rusuk: 0 }); K.sekat('sekat', 1.8, { zBawah: .55, zAtas: 2.32 }); K.kokpit({ x: .46, y: -2.5, z: .98, lantai: .6, panel: [-3.12, 1.0, 1.42, 1.6], gaya: 'layar', atas: [-2.35, 2.2] });
  K.jenjang([[-2.4, .62]]); K.wiper(lam, -3.7, -3.1); K.pitot(.5, -2.75, .4); K.suar(0, 2.95, 2.78); K.lampuNav(1.2, 1.9, .9);
  return lam;
}
/* ---------- Z-20F ---------- rotor Ø 16,2 (5 bilah), panjang 19,8, tinggi 5,3. Ciri: RADOM CAKRAM besar di bawah hidung, bola optik di hidung, roda ekor dipindah ke ujung kabin, rak pelampung sonar di sisi kiri, sonar celup di perut, torpedo di sayap pendek, tabung penjejak magnet. Abu laut. */
aset('heli-laut-lima-bilah-24', { nama: 'Helikopter laut lima bilah 2024', kelompok: LAUT, acuan: 'Harbin Z-20F', tahun: 2024, ukuran: ukur({ D: 16.2, n: 5, a0: -82, badan: [-4.6, 11.6], T: 5.25 }) }, { cat: '#a3adb2', cat2: '#87939a', garis: '#5c676e', kabin: '#474e51' }, K => {
  limaBilah(K, { laut: true });
  K.add('radom', bubut([[0, 0], [.7, 0], [.84, .08], [.86, .2], [.8, .34], [0, .36]], 36) + ' | move(0,-2.75,.12)', K.B); K.add('hidung_dudukan', badan([[-4.62, .12, .1, .1, .78], [-4.35, .26, .18, .2, .8, 2.6], [-3.9, .3, .2, .24, .8, 2.6]], { seg: 18, n: 2 }), K.B); K.mata('mata', 0, -4.42, .62, .19, { gantung: 1 });
  // peluncur pelampung sonar: panel 5 × 5 lubang di sisi kiri
  K.add('rak_sonar', kotak(.08, 1.0, .84, 1.185, 1.15, 1.42, .03), K.B); K.ulang('rak_sonar_lubang', silinder(.062, .03, 0, 0, 0, 'x', 14), deret(.8, 1.5, 5).flatMap(y => deret(1.12, 1.72, 5).map(z => [1.226, y, z])), HITAM);
  K.add('sonar_celup', `${silinder(.2, .3, 0, .55, .36, 'z', 24)} | add(${silinder(.14, .1, 0, .55, .2, 'z', 20)})`, HITAM);
  // kiri pilot: sayap pendek bertopang di dinding; kanan pilot: rak rendah di bawah ambang pintu geser supaya pintu tetap bebas
  K.add('sayap_l', sayap(1, [[1.05, -1.15, 1.0, 1.08, .15, 0], [1.95, -1.05, .8, 1.02, .13, 0]]), K.A); K.add('sayap_topang_l', pipa([[1.12, -.7, 1.85], [1.75, -.7, 1.12]], .03), K.G); K.tiang('gantung_l', [[1.68, -.7, 1.02]], .16, .8);
  K.add('rak_r', gab([.5, 1.35].map(y => prismaY([[-.95, .5], [-1.5, .56], [-1.5, .7], [-1.3, .7], [-.95, .64]], y - .07, y + .07))) + ` | add(${kotak(.14, 1.3, .07, -1.46, .92, .665, .02)})`, K.A);
  [[1, 'l', 1.68, -.5, .72], [-1, 'r', -1.46, 1.0, .5]].forEach(([, n, x, y, z]) => {
    K.add(`torpedo_${n}`, `${badan([[y - 1.4, .08, .08, .08, z], [y - 1.3, .15, .15, .15, z], [y + .95, .15, .15, .15, z], [y + 1.25, .07, .07, .07, z]], { seg: 20, n: 2, xc: x })} | add(${gab([45, -45].map(a => `${kotak(.36, .14, .012, 0, y + 1.2, 0, 0, [0, a, 0])} | move(${x},0,${z})`))})`, CAT('#5b7a56', .5));
    K.ulang(`torpedo_pita_${n}`, silinder(.153, .05, 0, 0, 0, 'y', 20), [[x, y - .9, z], [x, y + .6, z]], KUNING);
  });
  K.add('penjejak', `${badan([[2.3, .03, .03, .03, 1.75], [2.5, .1, .1, .1, 1.75], [3.7, .1, .1, .1, 1.75], [4.0, .02, .02, .02, 1.75]], { seg: 16, n: 2, xc: -1.12 })} | add(${kotak(.4, .3, .06, -.95, 3.0, 1.75)})`, CAT('#b9553a', .5));
  K.roda('roda_ekor', 0, 3.55, .22, .13, { roda: 2, batang: [[[0, 3.1, .95]]], r: .05, peredam: [[0, 3.55, .28], [0, 3.65, .95]] });
  // meja operator sonar menghadap samping + dua kursi
  K.add('meja_operator', `${kotak(.5, 1.3, .72, .78, -.45, .96, .02)} | add(${kotak(.2, 1.3, .6, .92, -.45, 1.62, .02)})`, HITAM); K.ulang('layar_operator', kotak(.012, .4, .3, 0, 0, 0, .01), [-.75, -.15].map(y => [.815, y, 1.62]), M('glass', hex('#4f7f93'), .35));
  K.bangku('bangku', [[-.02, -.75, .6, -90], [-.02, -.15, .6, -90]]); K.duduk(-.02, -.75, 1.05, -Math.PI / 2, 'juru sonar'); K.duduk(-.02, -.15, 1.05, -Math.PI / 2, 'juru sensor'); K.add('gulungan_sonar', `${silinder(.3, .4, 0, 1.2, 1.05, 'x', 26)} | add(${kotak(.6, .5, .3, 0, 1.2, .74, .02)})`, BESI);
  K.pisau('antena', [[0, 4.3, 1.02, -1], [0, 5.8, 1.12, -1], [0, 7.2, 2.1]]); K.sorot(.45, -3.5, .46); K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.19, -1.92, 1.15]]));
  K.add('derek', `${pipa([[-1.0, -1.3, 2.36], [-1.45, -.9, 2.46]], .04)} | add(${silinder(.08, .26, -1.36, -.9, 2.42, 'y', 14)})`, K.G);
});
/* ---------- Z-20T ---------- rotor Ø 16,2 (5 bilah), panjang 19,8, tinggi 5,2. Ciri: SAYAP SENJATA tinggi bertopang di kedua sisi dengan empat gantungan (rudal antitank, roket, rudal udara), bola optik besar di hidung, senapan pintu, kabin tetap berisi pasukan. */
aset('heli-serbu-lima-bilah-25', { nama: 'Helikopter serbu lima bilah 2025', kelompok: ANGKUT, acuan: 'Harbin Z-20T', tahun: 2025, ukuran: ukur({ D: 16.2, n: 5, a0: -82, badan: [-4.55, 11.6], T: 5.2 }) }, { cat: '#5c6848', cat2: '#495339', garis: '#363e2b', kabin: '#3a3d36' }, K => {
  limaBilah(K, {});
  const X = [-.72, -.24, .24, .72]; K.bangku('bangku', [...X.map(x => [x, 1.4, .6, 0]), ...X.map(x => [x, -.05, .6, 180])]); X.forEach((x, i) => { K.duduk(x, 1.4, 1.05, 0, `pasukan belakang ${i + 1}`); K.duduk(x, -.05, 1.05, Math.PI, `pasukan depan ${i + 1}`); });
  DUA.forEach(([s, n]) => {
    K.add(`sayap_${n}`, sayap(s, [[1.02, .2, 1.05, 2.12, .15, 0], [2.75, .3, .85, 2.02, .13, 0], [2.92, .38, .62, 2.01, .1, 0]]), K.A); K.add(`sayap_pangkal_${n}`, badan([[-.1, .05, .04, .04, 2.1], [.25, .2, .1, .12, 2.1, 2.6], [1.2, .2, .1, .12, 2.1, 2.6], [1.75, .05, .04, .04, 2.1]], { seg: 18, n: 2, xc: s * 1.16 }), K.B);
    K.muat(`dalam_${n}`, s * 1.78, .65, 2.02, 'rudal4', { h: .2 }); K.muat(`luar_${n}`, s * 2.5, .65, 1.98, s > 0 ? 'roket19' : 'roket19', { h: .2 }); K.rudalan(`udara_${n}`, [[s * 2.98, .7, 2.02]], .05, 1.7, { bahan: CAT('#c9cac3', .5), rel: true, sirip: .08 });
    K.senapanPintu(`mg${n}`, s, s * 1.1, -.95, 1.32, .6);
  });
  K.mata('mata', 0, -4.28, .5, .24, { gantung: .8 }); K.add('hidung_dudukan', badan([[-4.55, .1, .08, .08, .78], [-4.25, .25, .16, .16, .8, 2.6], [-3.9, .3, .2, .24, .8, 2.6]], { seg: 18, n: 2 }), K.B);
  K.roda('roda_ekor', 0, 7.35, .2, .14, { batang: [[[0, 6.75, 1.3]]], r: .045, peredam: [[0, 7.35, .26], [0, 7.5, 1.3]] }); K.suarPanas('suar_panas', [[.62, 4.05, 1.55], [-.62, 4.05, 1.55], [.5, 4.7, 1.6], [-.5, 4.7, 1.6]]); K.pisau('antena', [[0, 5.6, 1.12, -1], [0, 2.4, .46, -1], [0, 7.2, 2.1]]);
  K.ulang('sensor_rudal', `${bola(.07, .07, .07, 0, 0, 0, 12)}`, [[.95, -3.45, 1.25], [-.95, -3.45, 1.25], [.5, 5.2, 1.85], [-.5, 5.2, 1.85]], LENSA); K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.19, -1.92, 1.15]]));
  K.add('pemotong_kawat', `${prismaX([[-2.95, 2.05], [-2.6, 2.2], [-2.62, 2.62]], -.02, .02)} | add(${prismaX([[-3.35, .5], [-2.95, .46], [-3.2, .16]], -.02, .02)})`, HITAM);
});

/* ---------- Z-21 ---------- rotor Ø ±16,2 (5 bilah), panjang ±19,8 (perkiraan). Ciri: helikopter serang BERAT dua kokpit bertingkat, pipi peralatan panjang seperti tonjolan, mesin & ekor kerabat Z-20 dengan pipa buang MENGHADAP ATAS, bola optik di hidung, meriam di dagu, sayap pendek enam gantungan, tangki perut, roda ekor di ujung. */
aset('heli-serang-berat-24', { nama: 'Helikopter serang berat 2024', kelompok: SERANG, acuan: 'Z-21 (ukuran perkiraan)', tahun: 2024, ukuran: ukur({ D: 16.2, n: 5, a0: -82, badan: [-5.2, 11.6], T: 5.2 }) }, { cat: '#626d50', cat2: '#4d573e', garis: '#383f2e', kabin: '#33362f' }, K => {
  const lam = new Lambung([[-5.0, .34, 1.2, 1.76, 3], [-4.3, .48, 1.0, 1.96, 3.4], [-3.4, .58, .84, 2.12, 3.8], [-2.2, .64, .78, 2.42, 3.8], [-1.2, .68, .78, 2.82, 3.6], [0, .72, .8, 3.04, 3.4], [1.8, .7, .9, 2.98, 3.2], [3.3, .5, 1.14, 2.6, 2.8], [5.0, .36, 1.38, 2.28, 2.6], [8.6, .25, 1.62, 2.12, 2.4], [9.8, .15, 1.74, 2.06, 2.3]], { hidung: [.35, 1.46, 2.3, .4] });
  const kan = new Lambung([[-4.1, .3, 1.2, 1.88, 6], [-3.5, .43, 1.2, 2.58, 7], [-2.46, .48, 1.2, 2.72, 7], [-2.34, .48, 1.2, 2.84, 7], [-1.8, .5, 1.2, 3.18, 7], [-.95, .5, 1.2, 3.2, 7], [-.4, .46, 1.2, 3.0, 7]], { n: 1, seg: 28 });
  K.kulitUtama(lam, { kurang: [kan.bak()], bak: [-4.0, -.55], loreng: [[CAT('#7f7a56', .65), K.gumpal(31, [-4.6, 9], [.9, 2.8], 5, .8)]], garis: { cincin: [-.3, 1.7, 3.4, 5.0, 6.8, 8.4], datar: [[1.95, 3.5, 8.6]], pintu: [JX(segi(3.7, 1.45, 4.5, 1.9), [.2, 3], { r: .04 }), JX(segi(5.4, 1.6, 6.1, 1.95), [.1, 3], { r: .04 })] } }); K.lam = lam;
  K.kanopi(kan, [
    JY([[-.31, 1.88], [.31, 1.88], [.36, 2.52], [-.36, 2.52]], [-4.4, -3.35], { r: .03 }), JX([[-3.68, 2.18], [-3.44, 2.48], [-2.56, 2.62], [-2.56, 1.95], [-3.7, 1.95]], [.2, 3], { r: .03 }), JX([[-2.4, 2.0], [-2.4, 2.72], [-1.78, 3.07], [-1.62, 3.07], [-1.62, 2.36]], [.2, 3], { r: .03 }), JX([[-1.52, 2.4], [-1.52, 3.08], [-.98, 3.08], [-.6, 2.92], [-.6, 2.72]], [.2, 3], { r: .03 }),
    JZ(segi(-.38, -3.4, .38, -2.56), [2.5, 3], { r: .03 }), JZ(segi(-.38, -2.3, .38, -1.86), [2.6, 3.4], { r: .03 }), JZ(segi(-.39, -1.68, .39, -1.02), [2.9, 3.4], { r: .03 }),
  ], { bak: 2.2 });
  K.kokpit({ satu: true, y: -2.88, z: 1.4, lantai: 1.2, panel: [-3.5, 1.58, 1.96, .62], nama: 'a' }); K.kokpit({ satu: true, y: -1.36, z: 1.88, lantai: 1.47, panel: [-2.04, 2.02, 2.42, .68], nama: 'b' }); K.titik.duduk[0][4] = 'penembak'; K.titik.duduk[1][4] = 'pilot';
  K.mata('mata', 0, -5.0, 1.22, .27, { gantung: .7 }); K.add('hidung_malam', `${bola(.17, .19, .15, 0, -4.86, 1.84, 16)}`, K.B); K.add('hidung_malam_lensa', silinder(.08, .03, 0, -5.04, 1.86, 'y', 14), LENSA); K.dagu(0, -3.35, .84, { p: 1.6, kubah: true, k: 1.1 });
  DUA.forEach(([s, n]) => {
    K.tutup(`pipi_${n}`, new Lambung([[-4.1, .08, 1.12, 1.56, 3], [-3.3, .27, .9, 1.72, 3.6], [-.9, .34, .8, 1.74, 3.8], [1.0, .34, .82, 1.7, 3.6], [2.5, .06, 1.1, 1.5, 3]], { xc: s * .62, seg: 20, hidung: [.3, 1.36, 2.2, .3] }).loft()); K.add(`pipi_garis_${n}`, gab([-2.6, -1.5, -.5].map(y => kotak(.02, .02, .66, s * .955, y, 1.27))), K.G);
    K.nasel(`mesin_${n}`, new Lambung([[-.7, .28, 2.12, 2.72, 2.4], [-.2, .37, 2.0, 2.84, 2.8], [1.5, .38, 1.98, 2.82, 2.8], [2.5, .3, 2.06, 2.7, 2.6]], { xc: s * 1.04, seg: 24 }), { isap: .3, bibir: K.B }); K.kisi(`kisi_${n}`, [[s * 1.418, .6, 2.4]], .012, .32, { n: 6 });
    // pipa buang menghadap atas: kotak miring bercelah di atas mesin belakang
    K.tutup(`knalpot_${n}`, new Lambung([[2.1, .28, 2.1, 2.74, 4], [2.6, .33, 2.14, 3.02, 4.5], [3.4, .28, 2.2, 3.0, 4.5]], { xc: s * 1.04, seg: 20 }).loft(), K.G); K.ulang(`knalpot_celah_${n}`, kotak(.42, .14, .04, 0, 0, 0, .01), [2.66, 2.88, 3.1].map(y => [s * 1.04, y, 3.02]), HITAM);
    K.add(`sayap_${n}`, sayap(s, [[.5, .05, 1.4, 1.82, .14, 0], [2.65, .35, .95, 1.76, .12, 0], [2.82, .46, .68, 1.76, .1, 0]]), K.A);
    K.muat(`dalam_${n}`, s * 1.42, .78, 1.74, 'roket19', { h: .22 }); K.muat(`tengah_${n}`, s * 2.08, .78, 1.72, 'rudal4', { h: .2 }); K.muat(`luar_${n}`, s * 2.66, .78, 1.7, 'aam2', { h: .16 });
    K.roda(`roda_${n}`, s * 1.12, -1.35, .36, .26, { s, batang: [[[s * .75, -.35, 1.05]]], r: .085, peredam: [[s * 1.1, -1.3, .48], [s * .78, -1.5, 1.4]] });
    K.add(`r_stabil_${n}`, sayap(s, [[.05, 9.35, 1.0, 1.72, .11, 0], [1.85, 9.55, .76, 1.72, .1, 0], [2.0, 9.66, .54, 1.72, .1, 0]]), K.A); K.gagang(`gagang_${n}`, [[s * .71, -.55, 2.3], [s * .7, -.35, 1.95]]);
  });
  K.porosnya('stabil', [0, 9.6, 1.72], ['x', -.1, .5]); K.tutup('punggung', new Lambung([[-.7, .32, 2.65, 3.0, 3], [0, .46, 2.65, 3.2, 3], [1.7, .44, 2.65, 3.16, 3], [3.3, .24, 2.35, 2.74, 2.6]], { hidung: [.35, 2.95, 2.2, .3] }).loft()); K.tutup('punuk', new Lambung([[3.4, .16, 2.2, 2.6, 2.6], [4.2, .26, 2.1, 2.7, 2.8], [5.6, .22, 2.0, 2.52, 2.6], [6.5, .08, 1.98, 2.22, 2.4]], { seg: 20 }).loft());
  K.add('tangki_perut', badan([[-.5, .05, .04, .04, .66], [.1, .32, .18, .22, .68, 2.6], [1.9, .32, .18, .22, .68, 2.6], [2.6, .05, .04, .04, .78]], { seg: 20, n: 3 }), K.B);
  K.add('sirip', sirip([[1.66, 8.0, 2.3, 0, .12], [2.25, 8.5, 1.8, 0, .13], [3.95, 9.85, 1.06, 0, .13], [4.05, 9.98, .85, 0, .1]]), K.A); K.add('ekor_kotak', bubutX([[0, 0], [.17, 0], [.14, .14], [.07, .26], [0, .26]], -1, -.02, 9.98, 3.62, 16), K.G); K.rotorEkor([-.3, 9.98, 3.62], 1.62, 4, { s: -1, lebar: .25, a0: 10 });
  K.roda('roda_ekor', 0, 9.2, .21, .15, { batang: [[[0, 8.5, 1.68]]], r: .05, peredam: [[0, 9.18, .26], [0, 9.25, 1.72]] });
  K.rotor('rotor', [0, 0, 3.86], 8.1, 5, { a0: -82, lebar: .5, ujung: 'rebah', tiang: 3.15, hub: 'karet', ujungBahan: null, strip: .95, kulai: .032 });
  K.pisau('antena', [[0, 7.4, 2.16], [0, 4.6, 1.34, -1]]); K.pitot(.46, .2, .3); K.lampuNav(2.84, .8, 1.78); K.suar(0, 2.7, 2.92, .05); K.suarPanas('suar_panas', [[.36, 5.6, 1.85], [-.36, 5.6, 1.85]]); K.ulang('sensor_rudal', bola(.07, .07, .07, 0, 0, 0, 12), [[.44, -4.45, 1.7], [-.44, -4.45, 1.7], [.34, 6.5, 2.0], [-.34, 6.5, 2.0]], LENSA);
});

/* ---------- DRONE HELI KAPAL 2025 ---------- rotor Ø ±8,2 (4 bilah), panjang ±9,3, tinggi ±2,9 (perkiraan). Ciri: badan ikan ramping TANPA kaca kokpit, bola optik di dagu, radar kecil di perut, sayap pendek pembawa rudal, kaki ski kapal, rotor ekor kiri, punggung mesin turbin bermulut depan. */
aset('drone-heli-kapal-25', { nama: 'Drone helikopter kapal 2025', kelompok: 'Drone multirotor dan heli', acuan: 'AR-2000 (ukuran perkiraan)', tahun: 2025, ukuran: ukur({ D: 8.2, n: 4, a0: 18, badan: [-2.6, 5.35], T: 2.85 }) }, { cat: '#9da8ad', cat2: '#7f8b92', garis: '#566168' }, K => {
  const lam = new Lambung([[-2.55, .16, 1.0, 1.24, 2.1], [-2.1, .38, .78, 1.48, 2.4], [-1.3, .52, .66, 1.76, 2.8], [-.3, .56, .64, 1.86, 3], [.9, .52, .7, 1.84, 2.8], [1.8, .34, .98, 1.72, 2.4], [2.8, .2, 1.2, 1.6, 2.2], [4.7, .11, 1.36, 1.6, 2]], { hidung: [.6, 1.1, 2.1] });
  K.kulitUtama(lam, { garis: { cincin: [-1.7, -.7, 1.2, 2.4, 3.6], pintu: [JX(segi(-1.5, .95, -.9, 1.5), [.2, 3], { r: .05 }), JX(segi(-.4, .9, .5, 1.5), [.2, 3], { r: .05 })] } }); K.lam = lam;
  K.nasel('mesin', new Lambung([[-.85, .24, 1.78, 2.12, 2.6], [-.3, .33, 1.7, 2.24, 2.8], [1.0, .32, 1.7, 2.2, 2.6], [1.8, .2, 1.68, 2.0, 2.4]], { seg: 22 }), { isap: .2, bibir: K.B, t: .03 }); K.knalpot('knalpot', 0, 1.75, 1.92, .13, .4, { naik: 24 });
  DUA.forEach(([s, n]) => { K.kisi(`kisi_${n}`, [[s * .335, .5, 1.96]], .012, .2, { n: 5 }); K.add(`sayap_${n}`, sayap(s, [[.45, -.4, .62, 1.12, .14, 0], [1.15, -.32, .48, 1.12, .12, 0]]), K.A); K.muat(`muat_${n}`, s * .98, -.12, 1.1, 'rudal2', { h: .1 }); K.add(`stabil_${n}`, sayap(s, [[.08, 3.85, .42, 1.5, .1, 0], [.8, 3.92, .34, 1.5, .1, 0]]), K.A); K.add(`sirip_ujung_${n}`, sirip([[1.3, 3.95, .32, s * .81, .08], [1.86, 4.05, .26, s * .81, .08]]), K.B); });
  K.mata('mata', 0, -1.95, .76, .19, { gantung: 1 }); K.add('radar_perut', bubut([[0, 0], [.26, 0], [.31, .06], [.31, .16], [.26, .22], [0, .24]], 26) + ' | move(0,.35,.46)', K.B);
  K.ski({ x: .82, y0: -1.7, y1: 1.15, kaki: [-.9, .55], zBadan: .72, xBadan: .36, r: .032, naik: .18 });
  K.add('sirip', sirip([[1.45, 4.15, .75, 0, .12], [2.3, 4.72, .42, 0, .11]]), K.B); K.add('sirip_bawah', sirip([[.8, 4.6, .24, 0, .1], [1.45, 4.2, .58, 0, .12]]), K.B); K.add('ekor_kotak', silinder(.07, .2, .08, 4.72, 1.62, 'x', 14), K.G); K.rotorEkor([.2, 4.72, 1.62], .62, 2, { s: 1, lebar: .12, a0: 55 });
  K.rotor('rotor', [0, 0, 2.68], 4.1, 4, { a0: 18, lebar: .26, tiang: 2.2, hub: 'karet', ujung: 'lancip', ujungBahan: null, strip: .95, kulai: .03 });
  K.pisau('antena', [[0, 2.9, 1.58], [0, 2.4, 1.1, -1]], .24, .1); K.suar(0, 1.4, 2.12, .04); K.lampuNav(1.17, -.1, 1.12); K.pitot(.0001, -2.4, .2, { satu: 1 });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-8.mjs', ASET);
