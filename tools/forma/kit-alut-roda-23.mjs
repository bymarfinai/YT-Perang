// Kit alutsista gelombang 2: kendaraan taktis dan antiranjau roda empat (bagian 1) yang belum ada di kit-alut-roda, -6, dan -11.
// Meter ukuran asli · depan = −y · tapak z = 0 · tanpa lambang/angka/tulisan. Alat: kit-alut-roda.mjs, -10, dan -21.
// Pakai: node tools/forma/kit-alut-roda-23.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>. Catatan: qa/alutsista/kit-alut-roda-gelombang-2.md
import { kotak, silinder, bubut, pipa, prismaX, prismaY, pita, deret, DUA, P, CAT, BESI, HITAM, SENJATA, KACA, KARET, KANVAS, gulungan, jeriken, tulis } from './alat-perang.mjs';
import { buat, daftarkan, gabung, W, belang, stasiun, cincinTembak, menaraSegi, asap, rak, peti, kisi, spatborKotak, tutup, bemper, sekel, LARAS, segi } from './kit-alut-roda.mjs';
import { serep } from './kit-alut-roda-3.mjs';
import { laps, tong, MG } from './kit-alut-roda-10.mjs';
import { loreng, rodaM, duaPalka, depanPalka } from './kit-alut-roda-21.mjs';
export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const RANJAU = 'Kendaraan antiranjau', INTAI = 'Kendaraan intai lapis baja', TAKTIS = 'Mobil taktis lapis baja ringan';
const NATO = [W.nato, W.nato2], GUR = [CAT('#b7a37c'), CAT('#a08c66')], TUR = [CAT('#6a7256'), CAT('#586045')], KREM = [CAT('#c2ac80'), CAT('#a8946b')], SW = [CAT('#59644c'), CAT('#49533d')], PAS = [CAT('#a99a75'), CAT('#92845f')];
export const buritan = (H, C2, x, z0, z1, gaya = 'dua', jendela = null) => gaya === 'ram' ? H.belakang('ram', [-x, x], [z0, z1], C2, { engsel: 'bawah' }) : gaya === 'satu' ? H.belakang('pintub', [-x, x], [z0, z1], C2, { engsel: 'kanan' }) : (H.belakang('pintubl', [-x, -.03], [z0, z1], C2, { engsel: 'kiri' }), H.belakang('pintubr', [.03, x], [z0, z1], C2, { engsel: 'kanan' }));
export const asapDua = (K, x, y, z, o = {}) => DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * x, y, z, s, { jumlah: 4, arah: 28, ...o }));
/** spatbor pita di atas roda (truk): p = [[y,z]…], x0..x1 */
export const pitaSpat = (K, n, p, x0, x1, C) => DUA.forEach(([s, sd]) => K.add(`${n}_${sd}`, prismaX(pita(p, .035), s > 0 ? x0 : -x1, s > 0 ? x1 : -x0), C));
/** busur segi spatbor di atas roda (y, R) */
export const segiSpat = (y, R, z = R * 2 + .1) => [[y - R - .26, R * 1.25], [y - R * .72, z], [y + R * .72, z], [y + R + .26, R * 1.25]];
export const penembak = (K, C2, y, zR, o = {}) => { cincinTembak(K, 0, y, zR, C2, { r: .44, perisai: true, tinggi: .4, k: .95, ...o }); K.berdiri(0, y + .22, zR - 1.08, 'penembak'); };

// Ciri: badan bersegi banyak dengan hidung panjang landai dan roda besar, menara satu orang bersegi dengan pelontar granat gemuk di samping senapan berat.
aset('panser-patroli-amerika-99', { nama: 'Panser patroli bermenara Amerika 1999', kelompok: INTAI, acuan: 'M1117 Guardian', tahun: 1999, ukuran: [2.57, 6.02, 2.59] }, K => {
  const [C, C2] = [CAT('#8d8464'), CAT('#777053')], ys = [-1.72, 1.45], zR = 1.98;
  const H = laps(K, C, C2, {
    sisi: [[-2.4, .56], [-2.94, 1.0], [-2.88, 1.16], [-1.6, 1.44], [-1.05, 1.9], [-.85, zR], [1.6, zR], [2.3, 1.76], [2.98, 1.5], [2.98, 1.0], [2.6, .58]], tampang: [[.44, .56], [.9, .94], [1.12, 1.12], [1.16, 1.26], [.8, zR + .003]], denah: [[.72, -2.94], [1.16, -1.8], [1.16, 2.3], [.94, 2.98]],
    arch: ys.map(y => [y, .72, .72]), roda: rodaM(1.08, ys, .63, .38), kacaDepan: [[-.4, .5, 1.68, .28, -1.25], [.4, .5, 1.68, .28, -1.25]], kacaSisi: [[-.66, .34, 1.66, .22], [.95, .26, 1.66, .18]], lampu: [.72, -2.7, 1.24, .1, .03, true], ekor: [.84, 1.36], kait: [.42, -2.7, .9, 2.94, .94], pintu: [[-.36, .36, .98, 1.86]], palka: [['palkas', [-.38, -.62, zR], { p: .44, a: .46 }], ['palkak', [.38, -.62, zR], { p: .44, a: .46 }]], kisi: [[0, 2.62, 1.1, .5, 6]], antena: [[-.7, 1.5, zR - .02, 1.9], [.7, 1.5, zR - .02, 1.9]], spion: [.9, -1.3, 1.6], peti: [[.98, 2.35, 1.12, .24, .7, .32]], serep: null, alat: [1, .9, 1.36],
  });
  serep(K, 'serep', [-1.12, .84, 1.22], .5, .28, 'x', C2); K.add('derek', kotak(.5, .3, .22, 0, -2.86, .86, .03), HITAM);
  menaraSegi(K, { y: .25, z: zR, h: .46, C, C2, cincin: .62, panel: null, dasar: [.66, .68, .7, { hd: .62, cf: .34, hb: .66, cb: .34 }], atas: [.48, .46, .52, { hd: .62, cf: .26, hb: .66, cb: .26 }], senjata: { x: -.16, y: -.46, z: .24, ruas: [[.075, 0], [.075, .24], [.05, .26], [.05, .5], [.07, .52], [.07, .62]], kal: .06, maju: .12, mantel: { w: .72, h: .3, d: .2 }, koaks: null, bahan: SENJATA, naik: .8 }, palka: [[0, .16, { p: .46 }]], bidikan: [[.24, -.2, .18, .18, .16, { mata: 1 }]], asapan: [.62, .0, .2, { jumlah: 4 }] });
  K.add('r_laras_senapan', `${silinder(.034, .3, .2, -.46, zR + .24, 'y', 12)} | add(${silinder(.018, 1.0, .2, -.96, zR + .24, 'y', 10)})`, SENJATA);
});
// Ciri: truk antiranjau empat roda bermoncong pendek tegak, badan kotak tinggi berjendela kecil berjajar, pelat tambahan tebal menonjol di sisi dan jeruji pelindung.
aset('kendaraan-antiranjau-inggris-08', { nama: 'Kendaraan antiranjau pelat tebal Inggris 2008', kelompok: RANJAU, acuan: 'Ridgback (Cougar 4×4) (tinggi atap)', tahun: 2008, ukuran: [2.74, 5.91, 2.64] }, K => {
  const [C, C2] = PAS, ys = [-1.75, 1.6], zR = 2.62;
  const H = laps(K, C, C2, {
    sumur: [0, .3, zR], sisi: [[-2.75, .82], [-2.86, 1.05], [-2.84, 1.6], [-1.86, 1.76], [-1.6, 2.44], [-1.4, zR], [2.7, zR], [2.88, 2.44], [2.88, 1.05], [2.6, .8]], tampang: [[.3, .8], [.98, 1.2], [1.14, 1.4], [1.16, 2.3], [1.0, zR + .003]], denah: [[.78, -2.86], [.86, -1.9], [1.16, -1.6], [1.16, 2.88]], rangka: [-2.7, 2.7, .74, .38, .16], roda: { x: 1.05, ys, R: .6, Wd: .36, gaya: 'modern', suspensi: 'daun' },
    kacaDepan: [[-.44, .72, 2.12, .42, -1.72], [.44, .72, 2.12, .42, -1.72]], kacaSisi: [[-1.05, .5, 2.12, .38], [.2, .36, 2.12, .22], [1.05, .36, 2.12, .22], [1.9, .36, 2.12, .22]], radiator: [1.32, 1.1, .4, 8], lampu: [.9, -2.72, 1.24, .1, .06], ekor: [1.0, 1.5], spion: [1.08, -1.7, 1.94], pintu: [[-1.36, -.62, 1.42, 2.46]], antena: [[-.8, 2.6, zR - .02, 2], [.8, 2.6, zR - .02, 2]], palka: duaPalka(zR, 1.7, { p: .6 }), injak: [-1.4, -.6, 1.06, .22, 1.0],
  });
  DUA.forEach(([s, sd]) => { H.tempel(`pelat_${sd}`, `${prismaX(segi(-.45, 2.75, 1.36, 2.36, .08), s > 0 ? .3 : -3, s > 0 ? 3 : -.3)}${[.2, 1.05, 1.9].map(y => ` | cut(${kotak(9, .44, .3, 0, y, 2.12, .02)})`).join('')}`, .16, C); H.pelat(`pelat_garis_${sd}`, s, [-.4, 2.7], [1.82, 1.87], .175, C2, 0); });
  pitaSpat(K, 'spatbor', segiSpat(-1.75, .6), .82, 1.26, C); pitaSpat(K, 'spatbor_belakang', segiSpat(1.6, .6), .9, 1.26, C); buritan(H, C2, .72, 1.2, 2.46); bemper(K, 'bemper', -2.92, .84, 2.2, .28, C2); K.add('jeruji', gabung([...deret(1.24, 1.6, 4).map(z => kotak(1.2, .03, .03, 0, -2.95, z)), ...DUA.map(([s]) => kotak(.04, .04, .72, s * .6, -2.94, 1.28))]), HITAM); penembak(K, C2, .2, zR); asapDua(K, 1.0, -1.2, zR + .02, { jumlah: 3 }); 
});
// Ciri: panser mungil sangat rendah berhidung panjang landai tanpa jendela depan besar, empat roda besar relatif badan, palka komandan bundar berperiskop dan senapan bertiang.
aset('kendaraan-intai-italia-99', { nama: 'Kendaraan intai ceper Italia 1999', kelompok: INTAI, acuan: 'Iveco Puma 4×4 (tinggi badan; dari ingatan)', tahun: 1999, ukuran: [2.09, 4.65, 1.67] }, K => {
  const [C, C2] = NATO, ys = [-1.42, 1.35], zR = 1.67;
  const H = laps(K, C, C2, {
    sisi: [[-1.8, .44], [-2.28, .84], [-2.24, .98], [-.75, 1.5], [-.5, zR], [1.9, zR], [2.28, 1.46], [2.3, .8], [2.05, .46]], tampang: [[.5, .44], [.74, .72], [.95, .92], [.99, 1.04], [.72, zR + .003]], denah: [[.66, -2.28], [.99, -1.3], [.99, 2.1], [.86, 2.3]], loreng: loreng(-2.3, 2.3, 1.8, ['#5f5040', '#2f332c']),
    arch: ys.map(y => [y, .57, .62]), roda: rodaM(.89, ys, .5, .3), celah: [[-.32, -.92, 1.42, .34], [.32, -.92, 1.42, .34]], kacaSisi: [[-.25, .3, 1.4, .16]], pintu: [[-.5, .2, .8, 1.56]], lampu: [.66, -2.06, 1.04, .09, .02, true], ekor: [.74, 1.2], kait: [.34, -2.02, .74, 2.26, .74], palka: [['palkas', [-.34, -.24, zR], { p: .42, a: .42, per: true }]], kisi: [[.36, -.2, .5, .4, 6]], antena: [[-.56, 1.8, zR - .02, 1.8], [.56, 1.8, zR - .02, 1.8]], spion: [.78, -.7, 1.4], alat: [1, .75, 1.24],
  });
  buritan(H, C2, .42, .68, 1.52, 'satu'); asapDua(K, .7, -.35, zR, { jumlah: 3, r: .036 });
  tong(K, C, C2, { y: .75, z: zR, prof: [[.42, 0], [.42, .14], [.35, .2]], seg: 22, senjata: [{ y: -.36, z: .28, maju: .12, ruas: MG, kal: .01, mantel: { w: .18, h: .14, d: .16 }, naik: .7 }], palka: [0, .08, .46], celah: [[60, .08, .42], [-60, .08, .42], [20, .08, .42], [-20, .08, .42]] });
});
// Ciri: jip lapis baja beratap miring ke belakang, kaca depan dua bidang tegak, dua pintu per sisi, bak barang pendek terbuka berjeruji, gril kotak.
aset('mobil-taktis-swiss-10', { nama: 'Mobil taktis atap miring Swiss 2010', kelompok: TAKTIS, acuan: 'MOWAG Eagle V 4×4 (tinggi atap; dari ingatan)', tahun: 2010, ukuran: [2.3, 5.4, 2.3] }, K => {
  const [C, C2] = NATO, ys = [-1.62, 1.62], zR = 2.28;
  const H = laps(K, C, C2, {
    sumur: [0, .1, zR], sisi: [[-2.4, .72], [-2.62, .92], [-2.6, 1.4], [-1.4, 1.54], [-1.0, 2.14], [-.85, zR], [.55, zR], [1.35, 2.1], [1.55, 1.52], [2.6, 1.5], [2.66, .9], [2.4, .72]], tampang: [[.4, .72], [.9, .94], [1.06, 1.1], [1.08, 1.5], [.9, zR + .003]], denah: [[.9, -2.62], [1.08, -2.0], [1.08, 2.66]], loreng: loreng(-2.6, 2.6, 2.4, ['#5f5040', '#2f332c'], [4, 9]),
    arch: ys.map(y => [y, .62, .68]), roda: rodaM(.99, ys, .54, .33), kacaDepan: [[-.44, .72, 1.84, .42, -1.2], [.44, .72, 1.84, .42, -1.2]], kacaSisi: [[-.48, .56, 1.84, .36], [.55, .5, 1.84, .34]], pintu: [[-.92, -.02, .96, 2.12], [.06, .95, .96, 2.12]], radiator: [1.18, .9, .26, 6], lampu: [.86, -2.62, 1.18, .1, 0], ekor: [.94, 1.1], kait: [.46, -2.56, .84, 2.6, .84], spion: [1.0, -1.12, 1.62], kisi: [[0, -2.0, .9, .6, 7]], antena: [[-.8, .9, 2.16, 1.9], [.8, .9, 2.16, 1.9]],
  });
  bemper(K, 'bemper', -2.6, .78, 1.9, .2, C2); rak(K, 'rak_bak', 0, 2.08, 1.5, 1.9, 1.0, .34, { isi: 'barang' }); penembak(K, C2, -.1, zR); asapDua(K, .9, .55, zR - .06, { jumlah: 3 });
});
// Ciri: badan kotak panjang di atas sasis truk ringan, moncong pendek bergril lebar, kaca depan besar miring, tiga jendela di sisi, bangku pasukan menghadap luar di dalam.
aset('panser-ringan-prancis-10', { nama: 'Panser ringan bermoncong truk Prancis 2010', kelompok: TAKTIS, acuan: 'ACMAT Bastion APC (tinggi atap)', tahun: 2010, ukuran: [2.2, 6.0, 2.4] }, K => {
  const [C, C2] = PAS, ys = [-1.95, 1.75], zR = 2.38;
  const H = laps(K, C, C2, {
    sumur: [0, .1, zR], sisi: [[-2.85, .8], [-2.95, 1.0], [-2.92, 1.56], [-2.0, 1.72], [-1.45, 2.3], [-1.3, zR], [2.8, zR], [2.94, 2.2], [2.94, .9], [2.8, .8]], tampang: [[.8, .8], [.98, .92], [1.02, 1.5], [.88, zR + .003]], denah: [[.8, -2.95], [.86, -2.1], [1.02, -1.6], [1.02, 2.94]],
    arch: [[1.75, .6, .72]], rangka: [-2.8, 2.8, .72, .38, .16], roda: { x: .92, ys, R: .53, Wd: .3, gaya: 'modern', suspensi: 'daun' }, kacaDepan: [[-.42, .7, 2.0, .44, -1.72], [.42, .7, 2.0, .44, -1.72]], kacaSisi: [[-.95, .56, 2.0, .4], [.2, .44, 2.0, .3], [1.1, .44, 2.0, .3], [2.0, .44, 2.0, .3]], pintu: [[-1.32, -.58, 1.0, 2.28]], radiator: [1.3, 1.0, .34, 7], lampu: [.76, -2.94, 1.3, .1, 0], ekor: [.92, 1.2], spion: [.96, -1.5, 1.72], serep: null, antena: [[-.76, 2.6, zR - .02, 1.9]], palka: duaPalka(zR, 1.5, { x: .4, p: .6, a: .5 }), kisi: [[0, -2.45, .9, .5, 6]], injak: [-1.4, .9, .98, .2, .78],
  });
  pitaSpat(K, 'spatbor', segiSpat(-1.95, .53), .74, 1.08, C); buritan(H, C2, .66, 1.0, 2.26); bemper(K, 'bemper', -3.0, .84, 1.9, .2, C2); penembak(K, C2, -.1, zR); jeriken(K, 'jeriken_a', -.98, .3, 1.24, C2); jeriken(K, 'jeriken_b', .98, .3, 1.24, C2);
});
// Ciri: jip lapis baja besar bersisi rata dengan empat pintu, atap datar panjang sampai belakang, gril mata kucing sempit, cincin senapan berperisai dan ban serep di buritan.
aset('mobil-taktis-prancis-06', { nama: 'Mobil taktis atap datar Prancis 2006', kelompok: TAKTIS, acuan: 'Renault Sherpa Light Scout (tinggi atap)', tahun: 2006, ukuran: [2.35, 5.43, 2.1] }, K => {
  const [C, C2] = GUR, ys = [-1.72, 1.62], zR = 2.1;
  const H = laps(K, C, C2, {
    sumur: [0, .25, zR], sisi: [[-2.45, .66], [-2.6, .84], [-2.6, 1.28], [-2.46, 1.4], [-1.35, 1.46], [-.8, 2.0], [-.62, zR], [2.3, zR], [2.42, 1.9], [2.46, .8], [2.3, .66]], tampang: [[.84, .66], [1.02, .8], [1.08, 1.0], [1.08, 1.42], [.92, zR + .003]], denah: [[1.0, -2.6], [1.08, -2.3], [1.08, 2.46]],
    arch: ys.map(y => [y, .6, .66]), rangka: [-2.4, 2.3, .62, .4], roda: rodaM(.99, ys, .5, .33), kacaDepan: [[-.46, .76, 1.74, .38, -1.05], [.46, .76, 1.74, .38, -1.05]], kacaSisi: [[-.4, .5, 1.7, .34], [.55, .56, 1.7, .34], [1.65, .7, 1.7, .3]], pintu: [[-.72, .1, .82, 1.96], [.18, 1.04, .82, 1.96]], radiator: [1.06, 1.3, .2, 5], lampu: [.86, -2.6, 1.1, .1, 0], ekor: [.98, 1.1], kait: [.5, -2.6, .76, 2.42, .78], spion: [1.0, -.98, 1.52], kisi: [[-.4, -1.95, .6, .5, 6], [.4, -1.95, .6, .5, 6]], antena: [[-.8, 2.1, zR - .02, 1.9], [.8, 2.1, zR - .02, 1.9]], injak: [-.8, 1.0, 1.06, .16, .66],
  });
  bemper(K, 'bemper', -2.64, .76, 2.1, .22, C2); serep(K, 'serep', [0, 2.6, 1.36], .5, .28, 'y', C2); K.add('serep_tahan', kotak(.3, .12, .3, 0, 2.48, 1.36, .02), HITAM); penembak(K, C2, .05, zR); rak(K, 'rak_atap', 0, 1.6, zR, 1.5, 1.1, .16, { isi: null });
});
// Ciri: badan cangkang bersudut tajam yang lebih besar dan jangkung, jendela besar di muka, pinggang lancip, menara senapan kendali jauh, kisi mesin di hidung.
aset('mobil-taktis-turki-13', { nama: 'Mobil taktis cangkang besar Turki 2013', kelompok: TAKTIS, acuan: 'Otokar Cobra II (tinggi atap)', tahun: 2013, ukuran: [2.5, 5.6, 2.2] }, K => {
  const [C, C2] = [CAT('#a8976e'), CAT('#8f7f59')], ys = [-1.72, 1.6], zR = 2.2;
  const H = laps(K, C, C2, {
    sisi: [[-2.2, .6], [-2.78, 1.0], [-2.74, 1.32], [-1.75, 1.5], [-1.25, 2.1], [-1.0, zR], [2.2, zR], [2.62, 1.86], [2.76, 1.2], [2.35, .62]], tampang: [[.36, .6], [.98, .98], [1.2, 1.24], [1.2, 1.34], [.84, zR + .003]], denah: [[.84, -2.78], [1.2, -1.9], [1.2, 2.2], [.98, 2.76]], loreng: loreng(-2.7, 2.7, 2.3, ['#6b5a3e', '#5c6444'], [2, 9]),
    arch: ys.map(y => [y, .64, .7]), roda: rodaM(1.06, ys, .56, .34), kacaDepan: [[-.42, .7, 1.8, .4, -1.5], [.42, .7, 1.8, .4, -1.5]], kacaSisi: [[-.62, .56, 1.78, .3], [.5, .44, 1.78, .26], [1.3, .44, 1.78, .26]], pintu: [[-1.02, -.18, .96, 2.04]], radiator: [1.16, .9, .2, 5], lampu: [.8, -2.72, 1.18, .1, 0, true], ekor: [.86, 1.4], kait: [.42, -2.54, .86, 2.6, .86], spion: [1.0, -1.42, 1.66], kisi: [], antena: [[-.7, 2.1, zR - .02, 1.9]], palka: [['palkas', [-.38, -.6, zR], { p: .46, a: .46 }], ...duaPalka(zR, 1.6, { x: .36, p: .6, a: .5 })], alat: [1, .9, 1.4],
  });
  buritan(H, C2, .5, 1.0, 2.0, 'satu'); stasiun(K, 0, .4, zR, C2, { k: .95 }); asapDua(K, .8, -.2, zR, { jumlah: 3 }); bemper(K, 'bemper', -2.72, .8, 1.5, .18, C2);
});
// Ciri: truk antiranjau bermoncong panjang dengan spatbor bulat besar, badan kotak jangkung penuh jendela lebar, kubah senapan berperisai tinggi, tangga di buritan.
aset('kendaraan-antiranjau-turki-10', { nama: 'Kendaraan antiranjau moncong panjang Turki 2010', kelompok: RANJAU, acuan: 'BMC Kirpi (tinggi dengan kubah)', tahun: 2010, ukuran: [2.51, 7.08, 3.2] }, K => {
  const [C, C2] = TUR, ys = [-2.35, 1.75], zR = 2.66;
  const H = laps(K, C, C2, {
    sumur: [0, .1, zR], sisi: [[-3.2, .96], [-3.36, 1.16], [-3.3, 1.72], [-1.95, 1.92], [-1.6, 2.5], [-1.42, zR], [3.1, zR], [3.36, 2.42], [3.38, 1.2], [3.0, .92]], tampang: [[.28, .92], [.96, 1.36], [1.1, 1.62], [.98, zR + .003]], denah: [[.72, -3.36], [.8, -2.1], [1.1, -1.6], [1.1, 3.38]], rangka: [-3.2, 3.2, .84, .38, .18], roda: { x: 1.03, ys, R: .62, Wd: .37, gaya: 'modern', suspensi: 'daun' },
    kacaDepan: [[-.44, .76, 2.2, .46, -1.78], [.44, .76, 2.2, .46, -1.78]], kacaSisi: [[-1.0, .64, 2.18, .44], [.05, .7, 2.18, .4], [1.05, .7, 2.18, .4], [2.05, .7, 2.18, .4]], pintu: [[-1.42, -.55, 1.5, 2.56]], radiator: [1.42, 1.0, .42, 8], lampu: [.92, -3.1, 1.24, .1, .1], ekor: [.96, 1.6], spion: [1.02, -1.66, 1.9], antena: [[-.76, 3.0, zR - .02, 1.9], [.76, 3.0, zR - .02, 1.9]], palka: duaPalka(zR, 1.9, { x: .42, p: .7, a: .56 }), kisi: [[0, -2.7, .8, .6, 6]], injak: [-1.5, -.5, 1.06, .24, 1.06],
  });
  pitaSpat(K, 'spatbor', [[-3.2, .9], [-3.0, 1.22], [-2.7, 1.4], [-2.0, 1.4], [-1.7, 1.22], [-1.5, .95]], .72, 1.24, C); pitaSpat(K, 'spatbor_belakang', segiSpat(1.75, .62), .84, 1.24, C); bemper(K, 'bemper', -3.42, .92, 2.3, .28, C2); buritan(H, C2, .6, 1.32, 2.5, 'satu'); K.add('tangga', gabung([.6, .9, 1.18].map(z => silinder(.02, .9, 0, 3.5, z, 'x', 8)).concat(DUA.map(([s]) => pipa([[s * .45, 3.34, 1.36], [s * .45, 3.5, .54]], .02)))), BESI); penembak(K, C2, -.1, zR, { tinggi: .46 }); peti(K, 'peti_l', -1.0, .4, 1.06, .3, 1.0, .4, C2); peti(K, 'peti_r', 1.0, .4, 1.06, .3, 1.0, .4, C2);
});
// Ciri: badan satu volume tanpa moncong truk: hidung tumpul tinggi langsung menyatu ke kaca depan, sisi bersudut dengan panel tebal, senapan kendali jauh, ban serep di belakang.
aset('kendaraan-antiranjau-turki-19', { nama: 'Kendaraan antiranjau hidung tumpul Turki 2019', kelompok: RANJAU, acuan: 'BMC Vuran (tinggi atap)', tahun: 2019, ukuran: [2.55, 6.3, 2.68] }, K => {
  const [C, C2] = [CAT('#7d775a'), CAT('#696449')], ys = [-1.85, 1.7], zR = 2.66;
  const H = laps(K, C, C2, {
    sisi: [[-2.75, .84], [-3.08, 1.1], [-3.0, 1.74], [-2.45, 1.94], [-1.95, 2.52], [-1.75, zR], [2.6, zR], [2.9, 2.4], [2.94, 1.1], [2.65, .82]], tampang: [[.34, .82], [1.0, 1.14], [1.2, 1.4], [1.22, 1.7], [1.0, zR + .003]], denah: [[.92, -3.08], [1.22, -2.3], [1.22, 2.94]], loreng: loreng(-3, 3, 2.7, ['#57603f'], [5]),
    arch: ys.map(y => [y, .72, .74]), roda: rodaM(1.08, ys, .64, .37), kacaDepan: [[-.48, .8, 2.24, .44, -2.2], [.48, .8, 2.24, .44, -2.2]], kacaSisi: [[-1.35, .66, 2.2, .4], [.35, .4, 2.2, .3], [1.4, .4, 2.2, .3]], pintu: [[-1.8, -.86, 1.36, 2.54], [-.2, .75, 1.36, 2.54, { sisi: 1 }]], radiator: [1.46, 1.2, .3, 6], lampu: [.94, -3.02, 1.2, .1, 0], ekor: [1.08, 1.5], kait: [.5, -2.94, .96, 2.9, .96], spion: [1.16, -2.15, 1.9], antena: [[-.8, 2.4, zR - .02, 1.9], [.8, 2.4, zR - .02, 1.9]], palka: [['palkas', [-.46, -1.2, zR], { p: .5, a: .5 }], ...duaPalka(zR, 1.7, { p: .7 })], injak: [-1.8, -.8, 1.2, .16, 1.06], alat: [1, 2.0, 1.56],
  });
  H.pelat('panel_l', -1, [-.1, 2.7], [1.42, 1.94], .07, C2); H.pelat('panel_r', 1, [.85, 2.7], [1.42, 1.94], .07, C2); bemper(K, 'bemper', -3.02, .94, 2.1, .24, C2); buritan(H, C2, .56, 1.2, 2.44, 'satu'); stasiun(K, 0, .2, zR, C2, { k: 1.05 }); asapDua(K, 1.0, -.7, zR);
});
// Ciri: mungil tetapi berdinding tebal: kap pendek datar, kabin kotak lima pintu dengan jendela kecil jauh di atas, bak tertutup miring, cincin senapan rendah.
aset('mobil-taktis-afrika-05', { nama: 'Mobil taktis dinding tebal Afrika Selatan 2005', kelompok: TAKTIS, acuan: 'RG-32M (Galten) (tinggi atap)', tahun: 2005, ukuran: [2.06, 4.97, 2.05] }, K => {
  const [C, C2] = SW, ys = [-1.45, 1.4], zR = 2.03;
  const H = laps(K, C, C2, {
    sumur: [0, .25, zR], sisi: [[-2.2, .64], [-2.36, .82], [-2.34, 1.28], [-1.3, 1.4], [-.86, 1.94], [-.7, zR], [1.3, zR], [1.55, 1.84], [2.3, 1.56], [2.4, 1.3], [2.4, .8], [2.2, .64]], tampang: [[.4, .64], [.82, .86], [.94, 1.02], [.94, 1.5], [.8, zR + .003]], denah: [[.76, -2.36], [.94, -1.9], [.94, 2.4]], loreng: loreng(-2.4, 2.4, 2.1, ['#8b8a6a', '#2f3a30'], [2, 6]),
    arch: ys.map(y => [y, .54, .6]), roda: rodaM(.88, ys, .47, .29), kacaDepan: [[-.38, .62, 1.68, .32, -1.08], [.38, .62, 1.68, .32, -1.08]], kacaSisi: [[-.42, .42, 1.68, .26], [.52, .42, 1.68, .26]], pintu: [[-.78, .06, .84, 1.9], [.14, .98, .84, 1.9]], radiator: [1.06, .9, .24, 6], lampu: [.72, -2.36, 1.04, .09, 0], ekor: [.82, 1.1], kait: [.4, -2.3, .74, 2.36, .76], spion: [.86, -1.0, 1.44], antena: [[-.64, 1.7, 1.78, 1.8]], alat: [1, 1.9, 1.3], kisi: [[0, -1.8, .7, .5, 6]],
  });
  bemper(K, 'bemper', -2.4, .7, 1.7, .18, C2); penembak(K, C2, .05, zR, { r: .42, tinggi: .34 }); jeriken(K, 'jeriken', -.6, 2.4, .9, C2, 90); serep(K, 'serep', [.38, 2.4, 1.1], .4, .16, 'y', C2);
});
// Ciri: kendaraan antiranjau bersudut galak: moncong pendek menurun tajam, sisi berlapis ganda dengan lekuk berbentuk trapesium, jendela kecil tinggi, roda besar terbuka.
aset('kendaraan-antiranjau-afrika-08', { nama: 'Kendaraan antiranjau lapis ganda Afrika Selatan 2008', kelompok: RANJAU, acuan: 'Paramount Marauder (tinggi atap)', tahun: 2008, ukuran: [2.66, 6.44, 2.75] }, K => {
  const [C, C2] = [CAT('#5a5f58'), CAT('#4a4f49')], ys = [-2.0, 1.75], zR = 2.72;
  const H = laps(K, C, C2, {
    sisi: [[-2.8, .84], [-3.12, 1.08], [-3.14, 1.4], [-2.35, 1.84], [-1.9, 1.94], [-1.5, 2.6], [-1.3, zR], [2.75, zR], [3.08, 2.44], [3.1, 1.1], [2.8, .82]], tampang: [[.34, .82], [1.0, 1.18], [1.2, 1.36], [1.22, 1.5], [1.02, zR + .003]], denah: [[.84, -3.14], [1.0, -2.0], [1.22, -1.6], [1.22, 3.1]],
    arch: ys.map(y => [y, .76, .78]), roda: rodaM(1.13, ys, .66, .39), kacaDepan: [[-.44, .7, 2.28, .42, -1.72], [.44, .7, 2.28, .42, -1.72]], kacaSisi: [[-.92, .5, 2.3, .32], [.2, .34, 2.32, .24], [1.05, .34, 2.32, .24], [1.9, .34, 2.32, .24]], pintu: [[-1.3, -.5, 1.44, 2.6]], radiator: [1.24, 1.0, .24, 5], lampu: [.86, -3.12, 1.24, .11, 0], ekor: [1.08, 1.6], spion: [1.08, -1.62, 1.96], antena: [[-.8, 2.5, zR - .02, 1.9]], palka: [...duaPalka(zR, 1.8, { p: .8 }), ['palkas', [-.44, -.75, zR], { p: .46, a: .46 }]], celah: [], injak: [-1.35, -.4, 1.12, .2, 1.06], kisi: [[0, -2.12, .9, .26, 4]],
  });
  DUA.forEach(([s, sd]) => { H.tempel(`lapis_${sd}`, prismaX([[-.4, 1.44], [2.9, 1.44], [2.7, 2.06], [-.2, 2.06]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .09, C); H.tempel(`lapis_lekuk_${sd}`, prismaX([[0, 1.54], [2.55, 1.54], [2.42, 1.94], [.12, 1.94]], s > 0 ? .4 : -3, s > 0 ? 3 : -.4), .105, C2); }); bemper(K, 'bemper', -3.14, .92, 2.2, .26, C2); buritan(H, C2, .66, 1.24, 2.46, 'satu'); stasiun(K, 0, .3, zR, C2, { k: .95 });
});
// Ciri: mobil lapis baja berhidung datar lebar, kabin empat pintu berkaca besar dengan pilar tebal, bak belakang pendek membungkuk, spatbor kotak menonjol, senapan bertiang di atap.
aset('mobil-taktis-emirat-12', { nama: 'Mobil taktis spatbor kotak Emirat 2012', kelompok: TAKTIS, acuan: 'Nimr Ajban 440A (tinggi atap)', tahun: 2012, ukuran: [2.35, 5.6, 2.35] }, K => {
  const [C, C2] = KREM, ys = [-1.78, 1.52], zR = 2.34;
  const H = laps(K, C, C2, {
    sumur: [0, .2, zR], sisi: [[-2.5, .74], [-2.66, .92], [-2.66, 1.38], [-2.5, 1.5], [-1.25, 1.58], [-.85, 2.24], [-.7, zR], [1.05, zR], [1.6, 2.1], [2.5, 1.86], [2.74, 1.6], [2.74, .9], [2.5, .74]], tampang: [[.5, .74], [.9, .92], [.98, 1.1], [1.0, 1.56], [.88, zR + .003]], denah: [[.98, -2.66], [1.0, -2.3], [1.0, 2.74]],
    arch: ys.map(y => [y, .66, .64]), roda: rodaM(1.0, ys, .55, .33), kacaDepan: [[-.44, .74, 1.94, .46, -1.06], [.44, .74, 1.94, .46, -1.06]], kacaSisi: [[-.4, .56, 1.9, .4], [.62, .56, 1.9, .4]], pintu: [[-.8, .1, .96, 2.2], [.18, 1.08, .96, 2.2]], radiator: [1.18, 1.2, .3, 7], lampu: [.82, -2.68, 1.16, .1, 0], ekor: [.86, 1.3], spion: [.92, -1.0, 1.66], antena: [[-.7, 1.3, 2.2, 1.9]], kisi: [[-.36, -1.9, .5, .5, 5], [.36, -1.9, .5, .5, 5]], injak: [-.9, .85, .98, .24, .78],
  });
  DUA.forEach(([s, sd]) => { spatborKotak(K, `spatbor_${sd}`, s, -1.78, .55, [.92, 1.17], [-2.6, -1.0], 1.34, C, { zb: .72, r: .68 }); spatborKotak(K, `spatbor_belakang_${sd}`, s, 1.52, .55, [.92, 1.17], [.75, 2.4], 1.34, C, { zb: .72, r: .68 }); }); bemper(K, 'bemper', -2.74, .84, 2.0, .24, C2); penembak(K, C2, 0, zR); K.add('gelung', gabung(DUA.map(([s]) => pipa([[s * .5, -2.8, .8], [s * .5, -2.84, 1.5], [s * .5, -2.6, 1.56]], .03)).concat([pipa([[-.5, -2.84, 1.44], [.5, -2.84, 1.44]], .024)])), HITAM);
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-23.mjs', ASET); else daftarkan(ASET);
