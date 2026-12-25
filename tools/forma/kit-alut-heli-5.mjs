// Kit alutsista: helikopter, bagian 5 (angkut sedang dan laut).
import { tulis } from './alat-perang.mjs';
import {
  Lambung, isiKabin, gantungan, JX, JY, JZ, segi, ukur, pendaftar, gab, tumpul, ALU, LENSA, KUNING,
  sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex, P,
  HITAM, BENING, KANVAS, KANVAS_TUA, KROM, BESI, SENJATA,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);
const ANGKUT = 'Helikopter angkut pasukan', LAUT = 'Helikopter laut';
const berhadapan = (x, Y) => Y.flatMap(y => [[x, y, -90], [-x, y, 90]]);

/* ---------- Puma / Cougar ---------- badan 15,5, rotor Ø 15,58 (4 bilah), tinggi 4,92. Ciri: hidung kaca lebar, badan kotak panjang berpintu geser besar, dua mesin di atas kokpit bersaringan bulat, roda di tonjolan samping bawah, sirip ekor sapuan, rotor ekor di KANAN dan stabilo tunggal di kiri. Loreng. */
aset('heli-angkut-sponson-78', { nama: 'Helikopter angkut sponson 1978', kelompok: ANGKUT, acuan: 'AS332/AS532 Super Puma–Cougar', tahun: 1978, ukuran: ukur({ D: 15.58, n: 4, a0: 18, badan: [-5.75, 10.9], T: 4.92 }) }, { cat: '#6f7a55', cat2: '#5a4c3a', garis: '#484f39', kabin: '#43463c' }, K => {
  const lam = new Lambung([[-5.6, .5, .82, 1.45, 2.4], [-5.0, .78, .6, 1.8, 2.6], [-4.2, .96, .5, 2.32, 3], [-3.5, 1.0, .48, 2.44, 3.6], [2.6, 1.0, .48, 2.44, 3.6], [3.6, .84, .78, 2.4, 3], [4.8, .56, 1.2, 2.3, 2.6], [8.2, .3, 1.62, 2.18, 2.4], [9.2, .2, 1.74, 2.14, 2.3]], { hidung: [.7, 1.1, 2.2] });
  const pt = [[-2.35, .62], [-.35, .62], [-.35, 2.16], [-2.35, 2.16]];
  K.kulitUtama(lam, { ruang: [-5.1, 2.6], dasar: .56, langit: 2.36, loreng: [[CAT('#5a4c3a', .65), K.gumpal(14, [-4.6, 8.6], [.6, 2.4], 5, .9)]],
    kaca: [JY([[.05, 1.3], [.76, 1.26], [.8, 2.08], [.66, 2.24], [.05, 2.28]], [-5.7, -3.95], { dua: true, r: .05 }), JY([[.2, .82], [.6, .88], [.62, 1.14], [.2, 1.14]], [-5.7, -4.7], { dua: true, r: .06 }), JX([[-4.55, 1.22], [-3.05, 1.16], [-3.05, 2.16], [-4.0, 2.18]], [.5, 5]), ...[.15, .95, 1.75].map(y => JX(segi(y, 1.35, y + .5, 1.95), [.5, 5], { r: .1 }))],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [-2.6, 2.75, 4, 5.4, 6.9], datar: [[1.1, 2.7, 3.6]], pintu: [JX([[-4.68, .7], [-2.95, .62], [-2.95, 2.26], [-4.06, 2.26]], [.3, 5]), JX(segi(3.7, 1.3, 4.4, 1.8), [.2, 5], { r: .04 })] } });
  K.pintuGeser(pt, 2.05, { jendela: [segi(-2.05, 1.3, -1.5, 1.95), segi(-1.15, 1.3, -.6, 1.95)] });
  isiKabin(K, { y: [-4.95, 2.58], z: .6, langit: 2.36, sekatTengah: [-2.62, 2.36, [.75, 1.65, .6]], kok: { x: .48, y: -3.45, z: 1.0, panel: [-4.2, .94, 1.4, 1.35], gaya: 'jarum', atas: [-3.35, 2.24] }, bangku: berhadapan(.66, [-.1, .42, .94, 1.46, 1.98]) });
  K.tutup('punggung', new Lambung([[-1.5, .5, 2.3, 2.7, 2.8], [-.6, .7, 2.3, 3.1, 3], [1.6, .72, 2.3, 3.12, 3], [3.4, .5, 2.2, 2.8, 2.8], [4.6, .22, 2.0, 2.4, 2.4]], { hidung: [.5, 2.5] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-2.75, .24, 2.4, 2.88, 2], [-2.3, .3, 2.32, 2.94, 2.3], [-.8, .32, 2.3, 2.96, 2.4]], { xc: s * .42, seg: 22 }), { isap: .15, bibir: K.B });
    K.add(`saringan_${n}`, bubutY([[0, -.12], [.2, -.1], [.27, .05], [.18, .2], [0, .22]], s * .42, -2.78, 2.64, 20), K.G);
    K.knalpot(`knalpot_${n}`, s * .68, -.3, 2.82, .17, .5, { yaw: 55, naik: 10 });
    K.tutup(`sponson_${n}`, new Lambung([[-.4, .14, .62, .95, 2.4], [.2, .34, .46, 1.1, 2.8], [2.3, .34, .46, 1.1, 2.8], [3.1, .1, .66, .95, 2.4]], { xc: s * 1.12, seg: 20 }).loft());
    K.roda(`roda_${n}`, s * 1.42, 1.35, .36, .24, { s: -1 * s, batang: [[[s * 1.2, 1.0, .7]], [[s * 1.2, 1.8, .7]]], r: .06 });
    K.kisi(`kisi_${n}`, [[s * .725, .9, 2.75]], .012, .3, { n: 7 });
  });
  K.rodaTegak('roda_hidung', 0, -4.15, .62, .24, .15, { roda: 2, r: .05 });
  K.add('sirip', sirip([[1.75, 8.2, 1.8, 0, .13], [2.4, 8.7, 1.4, 0, .13], [4.2, 9.75, .9, 0, .13], [4.32, 9.86, .7, 0, .1]]), K.A);
  K.add('sirip_bawah', sirip([[1.15, 9.0, .5, 0, .1], [1.85, 8.5, 1.1, 0, .13]]), K.A);
  K.add('stabil', sayap(1, [[.05, 8.75, .9, 2.5, .11, 0], [1.95, 8.85, .75, 2.5, .1, 0]]), K.A);
  K.add('ekor_kotak', silinder(.15, .32, -.14, 9.45, 3.4, 'x', 16), K.G);
  K.rotorEkor([-.34, 9.45, 3.4], 1.52, 5, { s: -1, lebar: .2, a0: 10 });
  K.rotor('rotor', [0, 0, 3.95], 7.79, 4, { a0: 18, arah: -1, lebar: .6, tiang: 3.05, ujung: 'lancip', kulai: .036 });
  K.pitot(.55, -4.6, .4); K.wiper(lam, -4.75, -4.2); K.suar(0, 2.8, 2.94, .05); K.lampuNav(1.47, .6, .8); K.pisau('antena', [[0, 5.6, 2.24], [0, 6.4, 1.42, -1]]); K.sorot(0, -4.8, .56);
  K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.02, -3.15, 1.2]]));
  K.suarPanas('suar_panas', [[.52, 5.2, 1.6], [-.52, 5.2, 1.6]]);
});

/* ---------- Bell 412 ---------- badan 13, rotor Ø 14,02 (4 bilah), tinggi 4,57. Ciri: siluet kerabat angkut 1968 tapi hidung lebih panjang, dua mesin kembar bersalur hisap ganda di punggung, empat bilah, rotor ekor di KANAN, kaki ski lebar. */
aset('heli-angkut-empat-bilah-81', { nama: 'Helikopter angkut empat bilah 1981', kelompok: ANGKUT, acuan: 'Bell 412 / CH-146', tahun: 1981, ukuran: ukur({ D: 14.02, n: 4, a0: 18, badan: [-4.15, 10.1], T: 4.57 }) }, { cat: '#6b7350', cat2: '#565e40', garis: '#464d34', kabin: '#43463a' }, K => {
  const lam = new Lambung([[-4.05, .4, .88, 1.32, 2.2], [-3.5, .7, .66, 1.56, 2.4], [-2.8, 1.04, .54, 1.92, 2.8], [-2.1, 1.25, .5, 2.34, 3], [-1.3, 1.3, .5, 2.44, 3.4], [.9, 1.3, .5, 2.44, 3.4], [1.6, 1.0, .72, 2.4, 2.8], [2.4, .6, 1.08, 2.24, 2.4], [6.8, .26, 1.6, 2.12, 2.2], [7.6, .18, 1.7, 2.1, 2.1]], { hidung: [.7, 1.08, 2.1] });
  const pt = [[-1.2, .62], [.75, .62], [.75, 2.16], [-1.2, 2.16]];
  K.kulitUtama(lam, { ruang: [-3.4, 1.15], dasar: .54, langit: 2.34,
    kaca: [JY([[.05, 1.32], [.92, 1.28], [.98, 2.02], [.8, 2.18], [.05, 2.22]], [-3.8, -1.95], { dua: true, r: .05 }), JY([[.24, .74], [.66, .8], [.68, 1.1], [.24, 1.1]], [-3.9, -2.9], { dua: true, r: .08 }), JX([[-2.46, 1.22], [-1.38, 1.2], [-1.38, 2.12], [-1.95, 2.12]], [.6, 5]), JZ(segi(.2, -2.0, .85, -1.35), [2.1, 4], { dua: true })],
    bukaan: [JX(pt, [.6, 5])], garis: { cincin: [1.8, 3, 4.2, 5.4, 6.6], pintu: [JX([[-2.6, .68], [-1.28, .62], [-1.28, 2.22], [-2.02, 2.22]], [.4, 5]), JX(segi(1.75, 1.0, 2.3, 1.6), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 2.0, { jendela: [segi(-1.02, 1.2, -.3, 2.02), segi(-.1, 1.2, .6, 2.02)] });
  isiKabin(K, { y: [-3.2, 1.12], z: .58, langit: 2.34, kok: { x: .52, y: -1.7, z: .98, panel: [-2.5, .92, 1.36, 1.35], gaya: 'jarum', atas: [-1.6, 2.24] }, bangku: [[-.9, .72, 0], [-.45, .72, 0], [0, .72, 0], [.45, .72, 0], [.9, .72, 0], [-.8, -.55, 180], [.8, -.55, 180]] });
  K.tutup('punggung', new Lambung([[-1.15, .34, 2.3, 2.6, 2.8], [-.4, .5, 2.3, 2.94, 3], [.9, .52, 2.3, 2.96, 3], [2.4, .34, 2.1, 2.62, 2.6], [3.2, .18, 1.95, 2.26, 2.4]], { hidung: [.45, 2.45] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[.1, .2, 2.34, 2.8, 3.4], [.5, .27, 2.28, 2.9, 3.4], [2.0, .27, 2.26, 2.86, 3.2], [2.6, .2, 2.32, 2.74, 2.8]], { xc: s * .6, seg: 22 }), { isap: .2, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .32, 2.7, 2.62, .16, .5, { yaw: 14, naik: 22 });
    K.kisi(`kisi_${n}`, [[s * .872, 1.3, 2.58]], .012, .24, { n: 6 });
    K.add(`stabil_${n}`, sayap(s, [[.18, 5.4, .75, 1.82, .1, 0], [1.4, 5.45, .65, 1.82, .1, 0]]), K.A);
  });
  K.ski({ x: 1.38, y0: -3.0, y1: 1.45, kaki: [-1.45, .85], zBadan: .56, xBadan: .7, r: .05, naik: .28 });
  K.add('sirip', sirip([[1.7, 7.1, 1.3, 0, .12], [2.4, 7.7, 1.05, 0, .13], [4.05, 8.5, .7, 0, .13], [4.15, 8.6, .5, 0, .1]]), K.A);
  K.add('sirip_bawah', sirip([[1.25, 7.5, .4, 0, .1], [1.8, 7.1, .8, 0, .12]]), K.A);
  K.add('bumper', pipa(lengkung([[0, 7.3, 1.5], [0, 8.0, 1.0], [0, 8.6, .95]], 3), .025), HITAM);
  K.add('ekor_kotak', silinder(.12, .28, -.12, 8.65, 3.6, 'x', 16), K.G);
  K.rotorEkor([-.3, 8.65, 3.6], 1.31, 2, { s: -1, lebar: .29, a0: 60 });
  K.rotor('rotor', [0, 0, 3.8], 7.01, 4, { a0: 18, lebar: .4, tiang: 2.9, hub: 'karet', kulai: .034 });
  K.pitot(.6, -2.6, .3); K.wiper(lam, -2.95, -2.5); K.suar(0, 1.6, 2.86, .05); K.lampuNav(1.31, .85, .95); K.pisau('antena', [[0, 4.2, 2.2], [0, 4.6, 1.36, -1]]); K.jenjang([[-2.05, .62]]); K.sorot(.3, -2.6, .52);
  K.senapanPintu('mgl', 1, 1.3, -.98, 1.28, .58);
});

/* ---------- AW139 ---------- badan 13,8, rotor Ø 13,8 (5 bilah), tinggi 4,98. Ciri: garis halus modern, hidung panjang lancip, jendela lebar gelap berderet, tonjolan roda pendek di belakang kabin, roda bisa dilipat, stabilo lurus di pangkal ekor, rotor ekor kanan di puncak sirip. Patroli laut abu-putih bergaris jingga. */
aset('heli-penyelamat-pantai-06', { nama: 'Helikopter penyelamat pantai 2006', kelompok: LAUT, acuan: 'AgustaWestland AW139', tahun: 2006, ukuran: ukur({ D: 13.8, n: 5, a0: -82, badan: [-4.95, 9.75], T: 4.98 }) }, { cat: '#d8dad6', cat2: '#c5542a', garis: '#7a7f80', kabin: '#575c5e' }, K => {
  const JG = CAT('#c5542a', .55);
  const lam = new Lambung([[-4.85, .32, .82, 1.18, 2.1], [-4.2, .66, .62, 1.52, 2.3], [-3.3, .98, .52, 2.02, 2.6], [-2.5, 1.12, .48, 2.36, 3], [-1.6, 1.14, .48, 2.42, 3.2], [1.4, 1.14, .48, 2.42, 3.2], [2.4, .9, .72, 2.38, 2.8], [3.4, .52, 1.2, 2.26, 2.4], [7.0, .26, 1.66, 2.16, 2.2], [7.8, .18, 1.78, 2.14, 2.2]], { hidung: [.8, .98, 2.1] });
  const pt = [[-1.3, .62], [.35, .62], [.35, 2.14], [-1.3, 2.14]];
  K.kulitUtama(lam, { ruang: [-4.2, 1.9], dasar: .54, langit: 2.34, loreng: [[JG, [kotak(9, 1.5, 9, 0, 3.0, 1.5, 0, [28, 0, 0]), kotak(9, .9, 9, 0, 6.6, 1.5, 0, [28, 0, 0]), kotak(.5, 2.6, 3, 0, -4.4, 1.6)]]],
    kaca: [JY([[.05, 1.34], [.82, 1.28], [.88, 2.04], [.7, 2.2], [.05, 2.24]], [-4.4, -2.4], { dua: true, r: .05 }), JY([[.2, .76], [.58, .8], [.6, 1.06], [.2, 1.06]], [-4.5, -3.55], { dua: true, r: .06 }), JX([[-3.15, 1.2], [-1.6, 1.14], [-1.6, 2.12], [-2.5, 2.14]], [.5, 5]), JX(segi(.55, 1.2, 1.6, 2.06), [.5, 5], { r: .12 })],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [2.6, 3.8, 5.0, 6.2], pintu: [JX([[-3.3, .72], [-1.45, .62], [-1.45, 2.22], [-2.56, 2.22]], [.4, 5]), JX(segi(2.5, 1.2, 3.1, 1.8), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.72, { jendela: [segi(-1.15, 1.16, .2, 2.04)] });
  isiKabin(K, { y: [-3.95, 1.88], z: .58, langit: 2.34, kok: { x: .5, y: -2.25, z: .98, panel: [-3.05, .94, 1.4, 1.35], atas: [-2.15, 2.24] }, bangku: [[-.75, 1.45, 0], [-.25, 1.45, 0], [.25, 1.45, 0], [.75, 1.45, 0], [-.75, -.85, 180], [-.25, -.85, 180], [.25, -.85, 180], [.75, -.85, 180]] });
  K.tutup('punggung', new Lambung([[-1.9, .46, 2.28, 2.6, 2.6], [-.8, .72, 2.28, 3.02, 2.8], [1.6, .74, 2.28, 3.04, 2.8], [3.2, .5, 2.1, 2.78, 2.6], [4.4, .22, 1.95, 2.36, 2.4]], { hidung: [.7, 2.5] }).loft());
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, `${kotak(.03, .5, .3, s * .73, -.1, 2.66, .06)}`, HITAM); K.kisi(`kisi_${n}`, [[s * .74, 1.3, 2.66]], .012, .28, { n: 7 });
    K.knalpot(`knalpot_${n}`, s * .5, 2.6, 2.74, .17, .55, { yaw: 24, naik: 8 });
    K.tutup(`sponson_${n}`, new Lambung([[.5, .1, .7, 1.0, 2.4], [1.1, .3, .5, 1.16, 2.6], [2.2, .3, .52, 1.14, 2.6], [3.1, .06, .78, 1.0, 2.2]], { xc: s * 1.2, seg: 20 }).loft());
    K.roda(`roda_${n}`, s * 1.5, 1.75, .27, .18, { s: -s, batang: [[[s * 1.3, 1.5, .7]]], r: .05 });
    K.add(`stabil_${n}`, sayap(s, [[.16, 6.2, .8, 1.92, .11, 0], [1.75, 6.3, .62, 1.92, .1, 0]]), K.A);
  });
  K.rodaTegak('roda_hidung', 0, -3.4, .62, .19, .12, { roda: 2, r: .042 });
  K.add('sirip', sirip([[1.8, 7.0, 1.7, 0, .13], [2.45, 7.6, 1.25, 0, .14], [4.1, 8.4, .78, 0, .13], [4.22, 8.5, .58, 0, .1]]), JG);
  K.add('sirip_bawah', sirip([[1.2, 7.7, .45, 0, .1], [1.85, 7.2, .95, 0, .13]]), K.A);
  K.add('ekor_kotak', silinder(.13, .3, -.13, 8.4, 3.55, 'x', 16), K.G);
  K.rotorEkor([-.32, 8.4, 3.55], 1.35, 4, { s: -1, lebar: .2, a0: 30 });
  K.rotor('rotor', [0, 0, 3.62], 6.9, 5, { a0: -82, lebar: .4, tiang: 2.95, hub: 'karet', ujung: 'lancip', kulai: .032, ujungBahan: JG });
  K.mata('mata', 0, -3.95, .5, .18, { gantung: 1 });
  K.add('derek', `${pipa([[-1.1, -.9, 2.3], [-1.18, -.9, 2.52], [-1.62, -.9, 2.52]], .035)} | add(${silinder(.07, .26, -1.4, -.9, 2.42, 'y', 14)}) | add(${pipa([[-1.58, -.9, 2.5], [-1.58, -.9, 1.7]], .006)}) | add(${bola(.035, .035, .05, -1.58, -.9, 1.66, 10)})`, K.G);
  K.pitot(.5, -3.6, .35, { atas: false }); K.wiper(lam, -3.5, -2.95); K.suar(0, 2.4, 2.92, .05); K.lampuNav(1.5, 1.4, .95); K.pisau('antena', [[0, 5.2, 2.22], [0, 4.6, 1.38, -1]]);
});

/* ---------- NH90 ---------- badan 16,1, rotor Ø 16,3 (4 bilah), tinggi 5,23. Ciri: penampang badan SEGI ENAM bersisi miring, hidung lancip berkaca lebar, pintu geser besar, tonjolan samping bersudut, pintu landai di belakang, stabilo tunggal di kanan, rotor ekor di kiri. */
aset('heli-angkut-segi-enam-07', { nama: 'Helikopter angkut segi enam 2007', kelompok: ANGKUT, acuan: 'NH90 TTH', tahun: 2007, ukuran: ukur({ D: 16.3, n: 4, a0: 18, badan: [-5.75, 11.4], T: 5.23 }) }, { cat: '#68735c', cat2: '#5a4d3b', garis: '#434a3a', kabin: '#393c33' }, K => {
  const lam = new Lambung([[-5.65, .4, .9, 1.4, 1.7, 1.7], [-5.0, .76, .66, 1.8, 1.6, 1.6], [-4.0, 1.12, .52, 2.34, 1.55, 1.6], [-3.1, 1.3, .46, 2.6, 1.5, 1.6], [2.4, 1.32, .46, 2.62, 1.5, 1.6], [3.4, 1.14, .84, 2.6, 1.5, 1.6], [4.8, .66, 1.44, 2.5, 1.6, 1.7], [9.0, .3, 1.9, 2.38, 1.8, 1.8], [9.8, .2, 1.98, 2.36, 1.8, 1.8]], { hidung: [.6, 1.14, 2], n: 4, seg: 28 });
  const pt = [[-2.5, .66], [-.55, .66], [-.55, 2.12], [-2.5, 2.12]];
  K.kulitUtama(lam, { ruang: [-4.9, 2.7], dasar: .54, langit: 2.5, loreng: [[CAT('#5a4d3b', .65), K.gumpal(17, [-4.5, 9], [.6, 2.6], 5, .85)]],
    kaca: [JY([[.05, 1.42], [.74, 1.36], [.8, 1.9], [.05, 2.3]], [-5.4, -3.55], { dua: true, r: .05 }), JX([[-4.3, 1.24], [-2.95, 1.2], [-2.95, 2.0], [-3.75, 2.02]], [.5, 5]), ...[.05, .95, 1.8].map(y => JX(segi(y, 1.4, y + .5, 1.98), [.5, 5], { r: .08 }))],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [-2.7, 2.6, 3.8, 5.2, 6.8, 8.2], datar: [[1.54, -2.6, -2.55]], pintu: [JX([[-4.45, .72], [-2.8, .62], [-2.8, 2.12], [-3.85, 2.12]], [.4, 5]), JX(segi(4.0, 1.4, 4.7, 1.95), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 2.0, { jendela: [segi(-2.25, 1.36, -1.7, 1.98), segi(-1.3, 1.36, -.78, 1.98)] });
  isiKabin(K, { y: [-4.7, 2.68], z: .58, langit: 2.5, sekatTengah: [-2.66, 2.5, [.8, 1.7, .58]], kok: { x: .54, y: -3.4, z: 1.0, panel: [-4.2, .96, 1.44, 1.5], atas: [-3.3, 2.32] }, bangku: berhadapan(.88, [-.2, .32, .84, 1.36, 1.88, 2.38].slice(0, 5)) });
  K.tutup('punggung', new Lambung([[-2.5, .5, 2.4, 2.84, 1.9], [-1.4, .86, 2.4, 3.3, 1.9], [1.6, .9, 2.4, 3.34, 1.9], [3.4, .62, 2.3, 3.04, 1.9], [4.9, .28, 2.1, 2.56, 1.9]], { hidung: [.7, 2.7] }).loft());
  DUA.forEach(([s, n]) => {
    K.add(`isap_${n}`, kotak(.05, .5, .3, s * .84, .35, 2.86, .04), HITAM);
    K.knalpot(`knalpot_${n}`, s * .56, 3.0, 2.92, .2, .6, { yaw: 24, naik: 10 });
    K.tutup(`sponson_${n}`, new Lambung([[.6, .1, .7, 1.0, 1.8], [1.4, .42, .46, 1.3, 1.7], [3.0, .42, .46, 1.3, 1.7], [4.0, .1, .8, 1.1, 1.8]], { xc: s * 1.36, seg: 20 }).loft());
    K.roda(`roda_${n}`, s * 1.68, 2.35, .36, .26, { s: -s, batang: [[[s * 1.5, 2.0, .75]]], r: .06 });
    K.kisi(`kisi_${n}`, [[s * .93, 1.4, 2.84]], .012, .28, { n: 7 });
  });
  K.rodaTegak('roda_hidung', 0, -4.05, .66, .24, .15, { roda: 2, r: .05 });
  // garis pintu landai belakang + engsel
  K.add('landai', gab([pipa(deret(3.3, 5.0, 6).map(y => [lam.xs(y, 1.6) * .98, y, 1.62]), .012), pipa(deret(3.3, 5.0, 6).map(y => [-lam.xs(y, 1.6) * .98, y, 1.62]), .012)]), K.G);
  K.add('sirip', sirip([[1.95, 8.9, 1.9, 0, .13], [2.7, 9.4, 1.4, 0, .14], [4.4, 10.35, .85, 0, .13], [4.52, 10.45, .65, 0, .1]]), K.A);
  K.add('stabil', sayap(-1, [[.05, 9.9, .95, 3.0, .11, 0], [2.2, 10.05, .75, 3.0, .1, 0]]), K.A);
  K.add('ekor_kotak', silinder(.15, .34, .15, 9.95, 3.72, 'x', 16), K.G);
  K.rotorEkor([.36, 9.95, 3.72], 1.6, 4, { s: 1, lebar: .24, a0: 30 });
  K.rotor('rotor', [0, 0, 4.05], 8.15, 4, { a0: 18, lebar: .6, tiang: 3.25, hub: 'karet', ujung: 'rebah', kulai: .034, ujungBahan: null, strip: .95 });
  K.mata('mata', 0, -5.2, .58, .19, { gantung: 1 });
  K.pitot(.5, -4.55, .4); K.wiper(lam, -4.7, -4.1); K.suar(0, 2.8, 3.2, .05); K.lampuNav(1.78, 1.6, .95); K.pisau('antena', [[0, 6.0, 2.46], [0, 7.0, 1.68, -1]]);
  K.suarPanas('suar_panas', [[.6, 5.2, 1.78], [-.6, 5.2, 1.78]]);
});

/* ---------- AW101 ---------- badan 19,5, rotor Ø 18,59 (5 bilah ujung dayung), tinggi 6,62. Ciri: besar dan gemuk, TIGA mesin di punggung, ujung bilah dayung, tonjolan roda besar, radar bundar di perut, pintu landai belakang, stabilo tunggal, rotor ekor 4 bilah. Abu laut. */
aset('heli-laut-tiga-mesin-00', { nama: 'Helikopter laut tiga mesin 2000', kelompok: LAUT, acuan: 'AgustaWestland AW101 Merlin', tahun: 2000, ukuran: ukur({ D: 18.59, n: 5, a0: -82, badan: [-6.95, 13.5], T: 6.62 }) }, { cat: '#838c93', cat2: '#6d767d', garis: '#535b62', kabin: '#4a4f52' }, K => {
  const lam = new Lambung([[-6.85, .55, 1.12, 1.85, 2.2], [-6.1, .96, .86, 2.3, 2.4], [-5.2, 1.24, .74, 2.92, 2.8], [-4.4, 1.36, .7, 3.12, 3.2], [2.9, 1.36, .7, 3.12, 3.2], [4.2, 1.1, 1.12, 3.08, 2.8], [5.8, .66, 1.75, 2.96, 2.4], [10.4, .34, 2.3, 2.9, 2.2], [11.3, .24, 2.42, 2.88, 2.2]], { hidung: [.7, 1.42, 2.1] });
  const pt = [[-3.2, .86], [-1.45, .86], [-1.45, 2.66], [-3.2, 2.66]];
  K.kulitUtama(lam, { ruang: [-6.2, 3.2], dasar: .78, langit: 3.02,
    kaca: [JY([[.06, 1.72], [.96, 1.66], [1.0, 2.64], [.8, 2.86], [.06, 2.92]], [-6.7, -4.85], { dua: true, r: .06 }), JY([[.3, 1.05], [.74, 1.12], [.76, 1.44], [.3, 1.44]], [-6.8, -5.9], { dua: true, r: .06 }), JX([[-5.65, 1.62], [-4.05, 1.56], [-4.05, 2.72], [-5.0, 2.74]], [.6, 5]), ...[-.7, .55, 1.8].map(y => JX(segi(y, 1.72, y + .5, 2.3), [.6, 5], { r: .1 }))],
    bukaan: [JX(pt, [.6, 5])], garis: { cincin: [-3.5, -.95, 3.4, 5, 6.8, 8.6], pintu: [JX([[-5.8, 1.0], [-3.9, .88], [-3.9, 2.84], [-5.08, 2.84]], [.5, 5]), JX(segi(4.7, 1.9, 5.5, 2.5), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.82, { jendela: [segi(-2.7, 1.72, -1.95, 2.4)] });
  isiKabin(K, { y: [-5.95, 3.18], z: .82, langit: 3.02, sekatTengah: [-3.72, 3.02, [.85, 1.85, .82]], kok: { x: .56, y: -4.65, z: 1.24, panel: [-5.5, 1.18, 1.68, 1.75], atas: [-4.55, 2.88] }, bangku: berhadapan(.98, [-1.0, -.45, .1, .65, 1.2, 1.75, 2.3]) });
  K.tutup('punggung', new Lambung([[-2.9, .6, 2.9, 3.4, 2.6], [-1.6, .95, 2.9, 3.92, 2.8], [1.8, 1.0, 2.9, 3.98, 2.8], [4.2, .7, 2.8, 3.6, 2.6], [6.0, .32, 2.6, 3.08, 2.4]], { hidung: [.8, 3.2] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-2.6, .26, 3.0, 3.56, 2.4], [-2.1, .34, 2.92, 3.66, 2.6], [.2, .36, 2.9, 3.66, 2.6], [1.0, .26, 2.96, 3.5, 2.4]], { xc: s * .88, seg: 22 }), { isap: .25, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * 1.02, .75, 3.26, .2, .6, { yaw: 40, naik: 8 });
    K.tutup(`sponson_${n}`, new Lambung([[-.2, .16, 1.0, 1.4, 2.4], [.6, .52, .66, 1.7, 2.6], [3.0, .52, .68, 1.68, 2.6], [4.1, .12, 1.05, 1.4, 2.4]], { xc: s * 1.52, seg: 22 }).loft());
    K.roda(`roda_${n}`, s * 1.72, 1.75, .4, .26, { roda: 2, batang: [[[s * 1.72, 1.5, .95]]], r: .065 });
    K.kisi(`kisi_${n}`, [[s * 1.245, -.6, 3.3]], .012, .32, { n: 7 });
  });
  // mesin ketiga di tengah-belakang
  K.add('isap3', `${kotak(.5, .04, .26, 0, -1.92, 3.72, .06, [-28, 0, 0])}`, HITAM); K.knalpot('knalpot3', .45, 3.6, 3.42, .2, .6, { yaw: 30, naik: 10 });
  K.add('radar_perut', bubut([[0, .34], [.5, .34], [.62, .44], [.66, .6], [.62, .74], [0, .76]], 30) + ' | move(0,3.1,0)', HITAM);
  K.rodaTegak('roda_hidung', 0, -4.9, .9, .3, .18, { roda: 2, r: .06 });
  K.add('sirip', sirip([[2.35, 10.2, 2.2, 0, .13], [3.3, 10.9, 1.6, 0, .14], [5.4, 12.1, 1.0, 0, .13], [5.54, 12.22, .75, 0, .1]]), K.A);
  K.add('stabil', sayap(-1, [[.05, 11.1, 1.15, 3.1, .11, 0], [2.8, 11.35, .85, 3.1, .1, 0]]), K.A);
  K.add('ekor_kotak', silinder(.18, .4, .18, 11.6, 4.6, 'x', 16), K.G);
  K.rotorEkor([.42, 11.6, 4.6], 2.0, 4, { s: 1, lebar: .3, a0: 30 });
  K.rotor('rotor', [0, 0, 4.75], 9.295, 5, { a0: -82, lebar: .6, tiang: 3.9, hub: 'karet', ujung: 'dayung', kulai: .034, ujungBahan: null, strip: .84 });
  K.mata('mata', .55, -6.15, .8, .2, { gantung: 1 });
  K.pitot(.6, -5.9, .45); K.wiper(lam, -5.95, -5.3); K.suar(0, 3.6, 3.78, .055); K.lampuNav(2.04, 1.0, 1.3); K.pisau('antena', [[0, 6.8, 3.02], [0, 7.6, 2.0, -1]]); K.gagang('gagang', DUA.flatMap(([s]) => [[s * 1.38, -4.15, 1.6]]));
});

/* ---------- Dhruv ---------- badan 13,4, rotor Ø 13,2 (4 bilah tanpa engsel), tinggi 4,98. Ciri: hidung bulat menonjol berkaca kecil bertingkat, dua mesin tinggi di punggung, kaki ski, stabilo berpelat ujung, tiang ekor tinggi, rotor ekor 4 bilah. Hijau zaitun pekat. */
aset('heli-serbaguna-gunung-02', { nama: 'Helikopter serbaguna pegunungan 2002', kelompok: ANGKUT, acuan: 'HAL Dhruv', tahun: 2002, ukuran: ukur({ D: 13.2, n: 4, a0: 18, badan: [-4.5, 9.25], T: 4.98 }) }, { cat: '#717b4e', cat2: '#5b6440', garis: '#4a5134', kabin: '#414438' }, K => {
  const lam = new Lambung([[-4.45, .4, 1.0, 1.44, 2.1], [-3.9, .74, .74, 1.78, 2.2], [-3.2, .98, .62, 2.12, 2.5], [-2.4, 1.06, .56, 2.46, 3], [1.5, 1.06, .56, 2.48, 3.2], [2.3, .92, .82, 2.46, 2.8], [3.0, .56, 1.5, 2.4, 2.4], [6.6, .26, 1.8, 2.26, 2.2], [7.4, .18, 1.88, 2.24, 2.2]], { hidung: [.6, 1.2, 2.1] });
  const pt = [[-1.5, .7], [.35, .7], [.35, 2.2], [-1.5, 2.2]];
  K.kulitUtama(lam, { ruang: [-3.9, 1.7], dasar: .62, langit: 2.4,
    kaca: [JY([[.05, 1.5], [.78, 1.44], [.82, 2.1], [.68, 2.26], [.05, 2.32]], [-4.2, -2.5], { dua: true, r: .05 }), JY([[.18, .9], [.6, .94], [.62, 1.24], [.18, 1.24]], [-4.4, -3.4], { dua: true, r: .08 }), JX([[-3.05, 1.3], [-1.8, 1.24], [-1.8, 2.18], [-2.5, 2.2]], [.5, 5]), JX(segi(.6, 1.35, 1.4, 2.08), [.5, 5], { r: .1 })],
    bukaan: [JX(pt, [.5, 5])], garis: { cincin: [3.1, 4.2, 5.4, 6.6], pintu: [JX([[-3.2, .78], [-1.65, .7], [-1.65, 2.28], [-2.56, 2.28]], [.4, 5]), JX(segi(2.0, 1.0, 2.6, 2.2), [.3, 5], { r: .04 })] } });
  K.pintuGeser(pt, 1.92, { jendela: [segi(-1.32, 1.3, -.72, 2.08), segi(-.5, 1.3, .15, 2.08)] });
  isiKabin(K, { y: [-3.6, 1.68], z: .66, langit: 2.4, kok: { x: .5, y: -2.2, z: 1.06, panel: [-2.95, 1.0, 1.46, 1.3], gaya: 'layar', atas: [-2.1, 2.3] }, bangku: [[-.72, 1.25, 0], [-.24, 1.25, 0], [.24, 1.25, 0], [.72, 1.25, 0], [-.72, -.8, 180], [-.24, -.8, 180], [.24, -.8, 180], [.72, -.8, 180]] });
  K.tutup('punggung', new Lambung([[-1.7, .44, 2.36, 2.74, 2.8], [-.7, .66, 2.36, 3.16, 3], [1.6, .7, 2.36, 3.2, 3], [3.0, .48, 2.2, 2.92, 2.8], [4.0, .22, 2.05, 2.46, 2.4]], { hidung: [.5, 2.6] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-.6, .2, 2.5, 3.0, 2.8], [-.2, .26, 2.42, 3.1, 3], [1.8, .26, 2.4, 3.08, 3], [2.4, .2, 2.46, 2.94, 2.8]], { xc: s * .68, seg: 22 }), { isap: .2, bibir: K.B });
    K.knalpot(`knalpot_${n}`, s * .7, 2.25, 2.72, .18, .55, { yaw: 32, naik: 10 });
    K.kisi(`kisi_${n}`, [[s * .942, .9, 2.76]], .012, .28, { n: 7 });
    K.add(`stabil_${n}`, sayap(s, [[.16, 5.9, .72, 2.02, .1, 0], [1.6, 6.0, .58, 2.02, .1, 0]]), K.A);
    K.add(`sirip_ujung_${n}`, sirip([[1.6, 6.15, .5, s * 1.61, .08], [2.0, 5.95, .72, s * 1.61, .08], [2.75, 6.25, .45, s * 1.61, .08]]), K.B);
  });
  K.ski({ x: 1.3, y0: -3.05, y1: 1.6, kaki: [-1.6, .95], zBadan: .62, xBadan: .6, r: .048, naik: .28 });
  K.add('sirip', sirip([[1.9, 6.7, 1.5, 0, .13], [2.6, 7.25, 1.1, 0, .13], [4.05, 7.95, .72, 0, .13], [4.16, 8.05, .52, 0, .1]]), K.A);
  K.add('bumper', pipa(lengkung([[0, 6.8, 1.85], [0, 7.5, 1.3], [0, 8.1, 1.25]], 3), .022), HITAM);
  K.add('ekor_kotak', silinder(.13, .3, .13, 8.0, 3.62, 'x', 16), K.G);
  K.rotorEkor([.32, 8.0, 3.62], 1.275, 4, { s: 1, lebar: .2, a0: 30 });
  K.rotor('rotor', [0, 0, 3.9], 6.6, 4, { a0: 18, lebar: .5, tiang: 3.1, hub: 'karet', ujung: 'rebah', kulai: .032 });
  K.pitot(.5, -3.4, .3); K.wiper(lam, -3.45, -2.95); K.suar(0, 2.2, 3.12, .05); K.lampuNav(1.07, 1.2, .95); K.pisau('antena', [[0, 4.6, 2.34], [0, 5.0, 1.62, -1]]); K.jenjang([[-2.5, .68]]); K.sorot(.3, -2.9, .6);
});

/* ---------- Mi-2 ---------- badan 11,4 (11,94), rotor Ø 14,5 (3 bilah), tinggi 3,75. Ciri: DUA lubang hisap mesin bulat besar tepat di atas kaca kokpit, badan pendek gembung, tangki bensin bulat di kedua sisi, ekor pipa, roda tiga, tabung roket kecil. */
aset('heli-serbaguna-mungil-65', { nama: 'Helikopter serbaguna mungil 1965', kelompok: 'Helikopter pengintai dan latih', acuan: 'Mi-2', tahun: 1965, ukuran: ukur({ D: 14.5, n: 3, a0: -75, badan: [-3.05, 10.15], T: 3.75 }) }, { cat: '#76805a', cat2: '#5e6946', garis: '#4c543a', kabin: '#6d8286' }, K => {
  const lam = new Lambung([[-2.95, .5, .74, 1.25, 2.2], [-2.45, .72, .54, 1.6, 2.4], [-1.8, .84, .46, 2.02, 2.8], [-1.2, .88, .44, 2.1, 3.2], [1.5, .88, .44, 2.1, 3.2], [2.3, .72, .74, 2.06, 2.8], [3.2, .4, 1.16, 1.96, 2.4], [7.9, .18, 1.5, 1.86, 2.2]], { hidung: [.55, .98, 2.2] });
  const pt = [[.15, .6], [1.0, .6], [1.0, 1.86], [.15, 1.86]];
  K.kulitUtama(lam, { ruang: [-2.55, 1.7], dasar: .5, langit: 2.02, loreng: [[K.B, K.gumpal(9, [-2, 7], [.5, 2.1], 4, .75)]],
    kaca: [JY([[.04, 1.12], [.62, 1.08], [.66, 1.76], [.52, 1.92], [.04, 1.96]], [-2.8, -1.5], { dua: true, r: .05 }), JY([[.16, .68], [.5, .74], [.52, .98], [.16, .98]], [-2.9, -2.1], { dua: true, r: .06 }), JX([[-1.95, 1.0], [-.98, .96], [-.98, 1.86], [-1.6, 1.88]], [.4, 5]), JX(segi(-.72, 1.16, -.1, 1.72), [.4, 5], { r: .1 })],
    bukaan: [JX(pt, [.4, 5], { sisi: 1 })], garis: { cincin: [2.5, 3.6, 5, 6.4], pintu: [JX([[-2.05, .58], [-.88, .54], [-.88, 1.94], [-1.66, 1.94]], [.3, 5])] } });
  K.pintuGeser(pt, .95, { sisi: [1], jendela: [segi(.3, 1.15, .85, 1.72)] });
  isiKabin(K, { y: [-2.35, 1.68], z: .54, langit: 2.02, kok: { x: .38, y: -1.25, z: .92, panel: [-1.95, .84, 1.22, 1.05], gaya: 'jarum', kursi: 'polos', konsol: false }, h: .38, bangku: [[-.42, 1.2, 0], [.08, 1.2, 0], [-.42, -.35, 180], [.42, -.35, 180]] });
  K.tutup('punggung', new Lambung([[-1.25, .5, 2.0, 2.4, 2.8], [-.4, .62, 2.0, 2.74, 2.8], [1.4, .6, 2.0, 2.74, 2.8], [2.8, .4, 1.9, 2.42, 2.6], [3.8, .18, 1.75, 2.04, 2.4]], { hidung: [.35, 2.25] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-1.95, .2, 2.14, 2.56, 2], [-1.6, .27, 2.06, 2.64, 2], [-.3, .3, 2.02, 2.66, 2.2]], { xc: s * .33, seg: 22 }), { isap: .3, bibir: ALU });
    K.knalpot(`knalpot_${n}`, s * .58, .45, 2.46, .14, .4, { yaw: 68 });
    K.add(`tangki_${n}`, `${bubutY([[0, -.72], [.12, -.68], [.22, -.5], [.25, -.3], [.25, .55], [.2, .85], [.08, 1.02], [0, 1.02]], s * 1.14, -.1, 1.0, 20)}`, K.A);
    K.add(`tangki_pita_${n}`, gab([-.35, .3].map(y => silinder(.257, .04, s * 1.14, y, 1.0, 'y', 20))), K.G);
    K.roda(`roda_${n}`, s * 1.38, .9, .3, .18, { s, batang: [[[s * .74, .55, .6]], [[s * .76, 1.3, .6]]], r: .045, peredam: [[s * 1.34, .9, .36], [s * .88, .95, 1.4]] });
    K.add(`stabil_${n}`, sayap(s, [[.14, 6.5, .5, 1.74, .1, 0], [.95, 6.56, .42, 1.74, .1, 0]]), K.A);
    K.muat(`roket_${n}`, s * 1.32, .35, .78, 'roket7', { h: .1 });
  });
  K.rodaTegak('roda_hidung', 0, -2.05, .56, .19, .11, { roda: 2, r: .038 });
  K.add('sirip', sirip([[1.65, 7.4, 1.0, 0, .12], [2.3, 7.95, .75, 0, .12], [3.0, 8.45, .5, 0, .12]]), K.A);
  K.add('ekor_kotak', silinder(.12, .28, -.12, 8.75, 2.55, 'x', 16), K.G);
  K.add('ekor_tiang', pipa([[0, 8.3, 2.3], [0, 8.75, 2.55]], .1), K.A);
  K.add('bumper', pipa(lengkung([[0, 7.6, 1.55], [0, 8.3, 1.12], [0, 8.9, 1.1]], 3), .022), HITAM);
  K.rotorEkor([-.3, 8.75, 2.55], 1.35, 2, { s: -1, lebar: .22, a0: 70 });
  K.rotor('rotor', [0, 0, 3.42], 7.25, 3, { a0: -75, arah: -1, lebar: .4, tiang: 2.66, kulai: .036 });
  K.pitot(.4, -1.85, .3); K.wiper(lam, -2.05, -1.7, .2); K.suar(0, 2.0, 2.63, .045); K.lampuNav(.89, 1.35, 1.1); K.pisau('antena', [[0, 4.2, 1.94], [0, 4.6, 1.28, -1]]);
});

/* ---------- Mi-8/17 ---------- badan 18,2, rotor Ø 21,29 (5 bilah), tinggi 5,65. Ciri: hidung kaca bulat berpanel banyak, badan bulat panjang berjendela BUNDAR berderet, dua hisapan mesin bersaringan bola di atas kokpit, tangki bensin panjang di samping, pintu cangkang belakang, rak senjata bersayap pipa, tiang ekor panjang bersirip menyapu, roda hidung ganda. */
export function pekerjaKeras(K, { dalam = false } = {}) {
  const lam = new Lambung([[-5.35, .5, .86, 1.7, 2.1], [-4.95, .84, .66, 2.08, 2.1], [-4.4, 1.08, .56, 2.42, 2.2], [-3.7, 1.22, .52, 2.62, 2.3], [-3.0, 1.25, .5, 2.68, 2.4], [2.6, 1.25, .5, 2.68, 2.4], [3.8, 1.12, .78, 2.68, 2.3], [5.2, .66, 1.52, 2.62, 2.2], [6.0, .44, 1.86, 2.56, 2.1], [11.0, .27, 2.12, 2.6, 2.1], [11.6, .22, 2.2, 2.62, 2.1]], { hidung: [.85, 1.25, 2.1], n: 4, seg: 30 });
  const bundar = (y, z = 1.72, r = .21) => JX(lingkar(12, r, (a, b) => [y + a, z + b]), [.9, 5], { r: 0 });
  const pt = [[-2.75, .66], [-1.9, .66], [-1.9, 2.1], [-2.75, 2.1]];
  K.kulitUtama(lam, { ruang: [-4.95, 3.4], dasar: .6, langit: 2.58, bingkai: .03, belah: dalam ? ['bukaa', dalam] : null,
    kaca: [JY([[.04, 1.42], [.5, 1.4], [.52, 2.24], [.04, 2.36]], [-5.6, -4.1], { dua: true, r: .05 }), JY([[.58, 1.4], [.94, 1.38], [.9, 2.02], [.6, 2.18]], [-5.6, -3.95], { dua: true, r: .05 }), JY([[.1, .86], [.5, .88], [.5, 1.3], [.1, 1.32]], [-5.6, -4.4], { dua: true, r: .06 }), JX([[-4.12, 1.42], [-3.35, 1.4], [-3.35, 2.26], [-3.95, 2.18]], [.8, 5], { r: .06 }), ...[-1.35, -.55, .25, 1.05, 1.85, 2.65].map(y => bundar(y)), bundar(-2.33, 1.72)].filter((_, i) => i !== 10),
    bukaan: [JX(pt, [.6, 5], { sisi: 1 })],
    garis: { cincin: [-3.1, 2.95, 4.3, 5.8, 7.4, 9.2], pintu: [JX(segi(3.0, .85, 4.4, 2.3), [.4, 5], { r: .06 })] } });
  K.pintuGeser(pt, .95, { sisi: [1], jendela: [segi(-2.5, 1.5, -2.12, 1.92)] });
  K.tutup('punggung', new Lambung([[-2.3, .6, 2.55, 3.0, 2.6], [-1.2, .84, 2.55, 3.4, 2.8], [1.4, .84, 2.55, 3.46, 2.8], [3.2, .6, 2.45, 3.16, 2.6], [4.8, .26, 2.4, 2.78, 2.4]], { hidung: [.5, 2.8] }).loft(), K.A);
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-3.7, .29, 2.66, 3.24, 2.1], [-3.2, .37, 2.58, 3.32, 2.2], [-1.4, .4, 2.55, 3.36, 2.3]], { xc: s * .42, seg: 24 }), { isap: .15, bibir: K.B });
    K.add(`saringan_${n}`, bubutY([[0, -.2], [.2, -.16], [.32, .02], [.3, .18], [.2, .26], [0, .28]], s * .42, -3.78, 2.95, 20), K.G);
    K.knalpot(`knalpot_${n}`, s * .78, -.75, 2.98, .24, .55, { yaw: 72 });
    // tangki luar panjang (kiri lebih pendek karena pintu)
    const y0 = s > 0 ? -.75 : -2.3;
    K.add(`tangki_${n}`, badan([[y0, .18, .2, .2, 0], [y0 + .3, .33, .36, .36, 0], [2.2, .33, .36, .36, 0], [2.65, .16, .18, .18, 0]], { seg: 20, n: 2.6 }) + ` | move${P(s * 1.42, 0, 1.0)}`, K.A);
    K.add(`tangki_pita_${n}`, gab([y0 + .7, .5, 1.6].map(y => `${loft4(.342, .372, y, s * 1.42, 1.0)}`)), K.G);
    // rak senjata pipa + tabung roket
    K.add(`rak_${n}`, gab([pipa([[s * 1.2, .1, 1.55], [s * 2.75, .1, 1.62]], .045), pipa([[s * 1.2, .75, 1.55], [s * 2.75, .75, 1.62]], .045), pipa([[s * 1.3, .4, .7], [s * 2.7, .4, 1.58]], .035), pipa([[s * 2.75, .02, 1.62], [s * 2.75, .85, 1.62]], .04)]), K.G);
    K.muat(`roketa_${n}`, s * 1.98, .4, 1.6, 'roket20', { h: .14 }); K.muat(`roketb_${n}`, s * 2.6, .4, 1.62, 'roket20', { h: .14 });
    K.roda(`roda_${n}`, s * 2.1, 1.2, .43, .28, { s, batang: [[[s * 1.05, .75, .68]], [[s * 1.05, 1.75, .7]]], r: .07, peredam: [[s * 2.05, 1.2, .52], [s * 1.22, 1.2, 1.85]] });
    K.add(`stabil_${n}`, sayap(s, [[.2, 9.6, .7, 2.38, .1, 0], [1.5, 9.68, .58, 2.38, .1, 0]]), K.A);
  });
  K.add('pemanas', badan([[-1.1, .14, .15, .15, 0], [-.85, .26, .27, .27, 0], [.7, .26, .27, .27, 0], [1.0, .14, .15, .15, 0]], { seg: 18, n: 2.2 }) + ' | move(-0.95,-1.6,0.62)', K.B);
  K.rodaTegak('roda_hidung', 0, -3.1, .62, .3, .15, { roda: 2, r: .055 });
  K.add('sirip', sirip([[2.15, 10.9, 1.5, 0, .13], [2.8, 11.35, 1.3, 0, .14], [4.4, 12.2, .85, 0, .13], [4.5, 12.3, .65, 0, .1]]), K.A);
  K.add('ekor_kotak', silinder(.17, .36, .16, 12.35, 3.9, 'x', 16), K.G);
  K.rotorEkor([.38, 12.35, 3.9], 1.955, 3, { s: 1, lebar: .27, a0: 85 });
  K.add('bumper', `${pipa([[0, 10.4, 2.15], [0, 11.0, 1.35]], .035)} | add(${pipa([[0, 9.6, 2.1], [0, 11.0, 1.35]], .025)}) | add(${bola(.09, .14, .05, 0, 11.02, 1.32, 12)})`, HITAM);
  K.rotor('rotor', [0, 0, 4.42], 10.645, 5, { a0: -82, arah: -1, lebar: .52, tiang: 3.4, kulai: .036 });
  K.add('doppler', kotak(.55, 1.0, .12, 0, 7.6, 2.05, .03), K.B);
  K.pitot(.6, -4.1, .45); K.wiper(lam, -4.75, -4.3, .3); K.suar(0, 2.4, 3.32, .055); K.lampuNav(1.76, .5, 1.0); K.pisau('antena', [[0, 6.6, 2.56], [0, 6.2, 1.84, -1]]); K.kawat('antena_kawat', [[5.4, 2.4], [7.4, 2.45], [9.2, 2.5]]); K.sorot(.35, -3.6, .5);
  K.suarPanas('suar_panas', [[.45, 6.5, 2.2], [-.45, 6.5, 2.2]]);
  return { lam, pt };
}
const loft4 = (w, h, y, x, z) => badan([[y, w, h, h, 0], [y + .05, w, h, h, 0]], { seg: 20, n: 2.6 }) + ` | move${P(x, 0, z)}`;
aset('heli-angkut-jendela-bundar-77', { nama: 'Helikopter angkut jendela bundar 1977', kelompok: ANGKUT, acuan: 'Mi-8MT / Mi-17', tahun: 1977, ukuran: ukur({ D: 21.29, n: 5, a0: -82, badan: [-5.45, 14.3], T: 5.65 }), buka: ['bukaa'] }, { cat: '#7a8560', cat2: '#646f4c', garis: '#4d563c', kabin: '#738a8c' }, K => {
  pekerjaKeras(K);
  isiKabin(K, { y: [-4.8, 3.38], z: .64, langit: 2.58, sekatTengah: [-3.0, 2.58, [.8, 1.75, .64]], kok: { x: .52, y: -3.72, z: 1.06, panel: [-4.5, 1.0, 1.42, 1.5], gaya: 'jarum', atas: [-3.7, 2.44] }, bangku: berhadapan(.88, [-1.5, -.98, -.46, .06, .58, 1.1, 1.62, 2.14, 2.66]).filter(q => !(q[0] > 0 && q[1] < -1.6)) });
  K.belahSisi({ y: [-4.35, 3.3], z: [.655, 2.46], belah: /^(badan|gagang)/, pindah: /^(tangki_(pita_)?l|rak_l|roket[ab]_l|roda_l_|pemanas|lampu_l|wiper_l)/ });
  K.titik.berdiri = [[0, .64, 1.7, 0, 'juru muat'], [.25, .64, -2.6, 0, 'pasukan berdiri']];
  K.titik.kamera = [[0, 2.15, -2.9, 0, 1.35, 3.2], [0, 2.1, 2.7, 0, 1.2, -2.6], [0, 2.2, 3.05, 0, 1.45, 5.2]];
});

/* ---------- Ka-27 ---------- badan 11,3, dua rotor bertumpuk Ø 15,9 (3 bilah), tinggi 5,4. Ciri: TANPA rotor ekor, dua rotor koaksial, badan kotak pendek gemuk, radom cakram di dagu, ekor pendek dengan stabilo berdua sirip tegak besar, EMPAT roda, kotak pelampung di sisi. */
aset('heli-laut-kincir-tumpuk-82', { nama: 'Helikopter laut kincir bertumpuk 1982', kelompok: LAUT, acuan: 'Ka-27PL', tahun: 1982, ukuran: ukur({ D: 15.9, n: 3, a0: -75, badan: [-4.4, 7.0], T: 5.4 }) }, { cat: '#7e92a0', cat2: '#6a7d8a', garis: '#4d5d68', kabin: '#5d757a' }, K => {
  const lam = new Lambung([[-4.2, .7, 1.12, 1.85, 2.6], [-3.7, 1.0, .86, 2.18, 2.8], [-3.0, 1.26, .74, 2.66, 3.2], [-2.3, 1.34, .7, 2.84, 3.6], [2.2, 1.34, .7, 2.84, 3.6], [3.2, 1.05, .98, 2.8, 3], [4.3, .6, 1.42, 2.6, 2.6], [6.3, .3, 1.72, 2.36, 2.4], [6.8, .2, 1.84, 2.28, 2.3]], { hidung: [.4, 1.45, 2.4, .3], n: 4, seg: 28 });
  const pt = [[-.9, .84], [.35, .84], [.35, 2.45], [-.9, 2.45]];
  K.kulitUtama(lam, { ruang: [-3.6, 2.1], dasar: .78, langit: 2.74,
    kaca: [JY([[.05, 1.66], [.9, 1.6], [.95, 2.36], [.8, 2.56], [.05, 2.6]], [-4.2, -2.55], { dua: true, r: .05 }), JX([[-3.3, 1.5], [-2.05, 1.46], [-2.05, 2.5], [-2.85, 2.5]], [.6, 5], { r: .06 }), JX(lingkar(12, .26, (a, b) => [-1.45 + a, 1.9 + b]), [.6, 5], { r: 0 }), JX(segi(1.2, 1.6, 1.75, 2.15), [.6, 5], { r: .08 })],
    bukaan: [JX(pt, [.6, 5], { sisi: 1 })], garis: { cincin: [-1.85, 2.45, 3.6, 5], pintu: [JX([[-3.42, .96], [-1.92, .88], [-1.92, 2.62], [-2.92, 2.6]], [.4, 5]), JX(segi(2.7, 1.3, 3.4, 2.3), [.3, 5], { r: .05 })] } });
  K.pintuGeser(pt, 1.35, { sisi: [1], jendela: [lingkar(12, .22, (a, b) => [-.28 + a, 1.9 + b])] });
  isiKabin(K, { y: [-3.45, 2.08], z: .82, langit: 2.74, sekatTengah: [-1.72, 2.74, [.75, 1.7, .82]], kok: { x: .56, y: -2.3, z: 1.22, panel: [-3.05, 1.12, 1.6, 1.7], gaya: 'jarum', atas: [-2.2, 2.62] }, bangku: [[-.95, .75, 90], [-.95, 1.3, 90]] });
  // meja operator sonar menempel sekat
  K.add('meja_sonar', `${kotak(.75, .45, .75, -.62, -1.42, 1.2, .03)} | add(${kotak(.75, .16, .55, -.62, -1.58, 1.84, .03)})`, HITAM);
  K.ulang('meja_sonar_layar', silinder(.11, .02, 0, 0, 0, 'y', 18), [[-.8, -1.5, 1.88], [-.44, -1.5, 1.88]], M('glass', hex('#4f8f63'), .4));
  K.add('radom', bubut([[0, .4], [.62, .4], [.84, .52], [.88, .68], [.78, .82], [0, .86]], 34) + ' | move(0,-3.15,0)', K.B);
  K.tutup('punggung', new Lambung([[-1.5, .7, 2.75, 3.2, 2.8], [-.5, .84, 2.75, 3.54, 3], [1.4, .84, 2.75, 3.5, 3], [2.8, .55, 2.6, 3.14, 2.8], [3.8, .25, 2.4, 2.76, 2.6]], { hidung: [.4, 2.95] }).loft());
  DUA.forEach(([s, n]) => {
    K.nasel(`mesin_${n}`, new Lambung([[-2.55, .26, 2.82, 3.36, 2.1], [-2.0, .36, 2.76, 3.46, 2.3], [-.2, .38, 2.74, 3.48, 2.4], [.7, .3, 2.8, 3.36, 2.4]], { xc: s * .62, seg: 22 }), { isap: .3, bibir: ALU });
    K.knalpot(`knalpot_${n}`, s * .95, .1, 3.1, .19, .45, { yaw: 72 });
    K.add(`pelampung_${n}`, `${kotak(.3, 1.6, .42, s * 1.44, 0, 1.15, .06)}` + ' | move(0,-0.2,-0.12)', K.B);
    K.add(`stabil_${n}`, sayap(s, [[.2, 5.7, .8, 2.12, .1, 0], [1.72, 5.8, .7, 2.12, .1, 0]]), K.A);
    K.add(`sirip_${n}`, sirip([[1.72, 5.95, .8, s * 1.74, .1], [2.1, 5.8, 1.05, s * 1.74, .1], [3.2, 6.15, .75, s * 1.74, .1]]), K.A);
    K.porosnya(`kemudi${n}`, [s * 1.74, 6.86, 2.4], ['y', -.4, .4]);
    K.add(`r_kemudi${n}_daun`, sirip([[1.85, 6.84, .32, s * 1.74, .07], [3.15, 6.9, .28, s * 1.74, .07]]), K.B);
    K.add(`stabil_topang_${n}`, pipa([[s * .25, 6.1, 1.8], [s * 1.2, 6.1, 2.08]], .025), K.G);
    K.roda(`roda_${n}`, s * 1.75, 1.05, .32, .2, { s, batang: [[[s * 1.15, .55, .86]], [[s * 1.15, 1.5, .86]]], r: .055, peredam: [[s * 1.7, 1.05, .4], [s * 1.36, 1.05, 1.7]] });
    K.roda(`rodad_${n}`, s * .72, -2.55, .24, .15, { s, batang: [[[s * .72, -2.45, .86]]], r: .045 });
  });
  K.add('sirip', sirip([[1.95, 6.3, .7, 0, .1], [2.7, 6.45, .5, 0, .1]]), K.A);
  K.rotor('rotor', [0, 0, 3.98], 7.95, 3, { a0: -75, arah: 1, lebar: .48, tiang: 3.42, kulai: .03 });
  K.rotor('rotorb', [0, 0, 5.15], 7.95, 3, { a0: -45, arah: -1, lebar: .48, tiang: 4.0, kulai: .03, rt: .075 });
  K.pitot(.6, -3.2, .4); K.wiper(lam, -3.55, -3.05, .3); K.suar(0, 2.5, 3.24, .05); K.lampuNav(1.35, 1.95, 1.2); K.pisau('antena', [[0, 4.6, 2.54], [0, 4.4, 1.44, -1]]);
  K.add('derek', `${pipa([[1.3, -.3, 2.66], [1.42, -.3, 2.92], [1.88, -.3, 2.92]], .035)} | add(${silinder(.07, .26, 1.66, -.3, 2.82, 'y', 14)})`, K.G);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-5.mjs', ASET);
