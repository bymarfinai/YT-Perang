// Kit alutsista gelombang 2: panser Perang Dingin dan keluarga panser timur yang belum ada di kit-alut-roda, -6, dan -11.
// Meter ukuran asli · depan = −y · tapak z = 0 · tanpa lambang/angka/tulisan. Alat: kit-alut-roda.mjs dan kit-alut-roda-10.mjs.
// Pakai: node tools/forma/kit-alut-roda-21.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>. Catatan: qa/alutsista/kit-alut-roda-gelombang-2.md
import { kotak, silinder, bubut, pipa, prismaX, pita, deret, DUA, P, CAT, BESI, HITAM, SENJATA, KACA, KANVAS, gulungan, jeriken, tulis } from './alat-perang.mjs';
import { buat, daftarkan, gabung, W, belang, stasiun, cincinTembak, menaraSegi, meriam, asap, rak, peti, kisi, baling, tabungRudal, knalpot, bidik, tutup, spatborKotak, LARAS } from './kit-alut-roda.mjs';
import { laps, tong, kecil, MG } from './kit-alut-roda-10.mjs';
export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const DINGIN = 'Panser Perang Dingin', APC = 'Panser angkut pasukan', INTAI = 'Kendaraan intai lapis baja';
const SOV = [W.soviet, W.soviet2], UKR = [CAT('#5f6b46'), CAT('#4f5a39')], GUR = [CAT('#b39d74'), CAT('#9c8761')], INGG = [CAT('#586345'), CAT('#4a5439')], JPN = [CAT('#5c6348'), CAT('#4b523a')], HUN = [CAT('#69714c'), CAT('#59613f')];
export const loreng = (y0, y1, z1, w, n = [3, 8]) => w.map((_, i) => [belang(n[i], y0, y1, .4, z1, i ? 3 : 4, i ? .45 : .7), CAT(w[i])]);
export const rodaM = (x, ys, R, Wd, o = {}) => ({ x, ys, R, Wd, gaya: 'modern', suspensi: 'lengan', pr: .58, ...o });
/** kubah kerucut kecil bersenapan 14,5 mm seperti pada panser timur; naik = dongak (rad) */
export const kubah145 = (K, C, C2, { y, z, k = 1, naik = .6, L = 1.6, x = 0 }) => {
  tong(K, C, C2, { x, y, z, prof: [[.74 * k, 0], [.75 * k, .05], [.48 * k, .35], [.42 * k, .4]], seg: 26, senjata: [{ y: -.5 * k, z: .22, maju: .06, ruas: [[.07, 0], [.07, .3], [.045, .34], [.04, .75], [.026, .77], [.022, L - .16], [.036, L - .14], [.036, L]], kal: .016, mantel: { w: .42 * k, h: .26, d: .22 }, koaks: [-.13, 0], naik }] });
  bidik(K, 'bidik', x + .3 * k, y - .2, z + .27, .16, .2, .18, C2, { mata: 1 });
};
/** tudung baja terangkat di atas kaca depan (gaya panser timur); kacanya sendiri lewat kacaDepan: duaKaca(...) dengan angka yang sama */
export const duaKaca = (x, y, z, w = .5, h = .24) => DUA.map(([s]) => [s * x, w - .1, z, h - .08, y]);
export const tudung = (K, H, C2, x, y, z, w = .5, h = .24) => DUA.forEach(([s, sd]) => {
  const yt = H.y(z + h / 2, -1), zt = z + h / 2; K.add(`tudung_${sd}`, `${kotak(w, .3, .025, 0, 0, 0, .008)} | rot(-12,0,0) | move${P(s * x, yt - .08, zt + .05)}`, C2);
});
export const knalpotSamping = (K, C2, x, y, z, L = .9, r = .11) => DUA.forEach(([s, sd]) => knalpot(K, `knalpot_${sd}`, [[s * (x - .28), y - L / 2 - .2, z + .06], [s * x, y - L / 2 - .08, z + .02]], .05, { peredam: [s * x, y, z, L, r, 'y'] }));
export const duaPalka = (z, y, { x = .42, p = .7, a = .6 } = {}) => [['palkaa', [-x, y, z], { p, a, arah: 'kiri' }], ['palkab', [x, y, z], { p, a, arah: 'kanan' }]];
export const depanPalka = (z, y, x = .44, a = .5) => [['palkas', [-x, y, z], { p: .48, a, per: true }], ['palkak', [x, y, z], { p: .48, a, per: true }]];

// Ciri: badan delapan roda lebih ceper dan rata daripada pendahulunya, dua jendela bertudung, pintu kecil segitiga rendah di antara roda tengah, sepasang knalpot di pundak belakang.
aset('panser-angkut-soviet-72', { nama: 'Panser angkut roda delapan ceper Soviet 1972', kelompok: DINGIN, acuan: 'BTR-70', tahun: 1972, ukuran: [2.8, 7.535, 2.32] }, K => {
  const [C, C2] = SOV, ys = [-2.2, -.85, .72, 2.05], zR = 1.9;
  const H = laps(K, C, C2, { kacaDepan: duaKaca(.42, -2.46, 1.7),
    sisi: [[-3.0, .48], [-3.62, .98], [-3.76, 1.14], [-2.62, 1.58], [-2.3, 1.84], [-2.05, zR], [2.3, zR], [3.5, 1.72], [3.76, 1.36], [3.4, .52]], tampang: [[.7, .48], [.9, .8], [1.32, 1.12], [1.4, 1.24], [1.0, zR + .003]], denah: [[.74, -3.76], [1.14, -3.0], [1.4, -2.3], [1.4, 3.1], [1.2, 3.76]], iris: [[[1.2, -2.5, 1.5], [.72, -.42, .5]]],
    arch: ys.map(y => [y, .62, .8]), roda: rodaM(1.18, ys, .55, .33, { gaya: 'lama' }), loreng: loreng(-3.7, 3.7, 2.1, ['#4b5236']), lampu: [.78, -3.38, 1.38, .1, .02, true], ekor: [1.02, 1.42], kait: [.5, -3.46, .92, 3.58, .92], intip: [[-1.4, 1.62, .16], [.95, 1.62, .16]],
    palka: [...depanPalka(zR, -1.6), ...duaPalka(zR, 1.15, { p: .56 })], kisi: [[-.42, 2.45, .7, .7, 7], [.42, 2.45, .7, .7, 7]], alat: [1, 1.3, 1.55], antena: [[-.8, .4, 1.86, 1.9]],
  });
  tudung(K, H, C2, .42, -2.46, 1.7); knalpotSamping(K, C2, 1.16, 2.95, 1.6, 1.0);
  DUA.forEach(([s, sd]) => { H.pintu(`pintu${sd}`, s, [-.3, .2], [.86, 1.24], C2, { engsel: 'depan', gagang: false }); H.pelat(`lengkung_${sd}`, s, [-2.9, 3.0], [1.22, 1.29], .045, C2, 0); });
  H.tempel('papan_ombak', kotak(1.8, .75, 2, 0, -3.2, 1.3), .035, C2); baling(K, 'air', 0, 3.62, .94, .26);
  kubah145(K, C, C2, { y: -.55, z: zR });
});
// Ciri: jauh lebih besar dan jangkung, hidung panjang mulus, menara dua orang gepeng bermeriam 30 mm dengan tabung rudal di atasnya, pintu samping besar, delapan roda berjarak lebar.
aset('panser-tempur-rusia-94', { nama: 'Panser tempur bermenara dua orang Rusia 1994', kelompok: APC, acuan: 'BTR-90', tahun: 1994, ukuran: [3.2, 7.64, 2.98] }, K => {
  const [C, C2] = [CAT('#58634a'), CAT('#48523c')], ys = [-2.35, -.95, .75, 2.15], zR = 2.3;
  const H = laps(K, C, C2, {
    sisi: [[-3.0, .56], [-3.7, 1.12], [-3.82, 1.34], [-2.35, 2.08], [-1.9, 2.26], [-1.7, zR], [3.3, zR], [3.74, 2.0], [3.82, 1.5], [3.5, .6]], tampang: [[.8, .56], [1.05, .9], [1.52, 1.22], [1.6, 1.4], [1.22, zR + .003]], denah: [[.9, -3.82], [1.36, -3.0], [1.6, -2.2], [1.6, 3.2], [1.45, 3.82]],
    arch: ys.map(y => [y, .7, .9]), roda: rodaM(1.38, ys, .62, .4), loreng: loreng(-3.8, 3.8, 2.5, ['#8a7f5a', '#33392c']), lampu: [.92, -3.42, 1.64, .11, .02, true], ekor: [1.22, 1.6], kait: [.6, -3.46, 1.0, 3.64, 1.0], celah: [[-.5, -2.15, 2.14, .4]],
    palka: [...depanPalka(zR, -1.35), ...duaPalka(zR, 1.9, { x: .5 })], kisi: [[-.5, 3.0, .85, .6, 6], [.5, 3.0, .85, .6, 6]], pintu: [[-.42, .4, 1.44, 2.18]], intip: [[1.2, 1.96, .18], [1.9, 1.96, .18]], alat: [1, 1.2, 1.6], antena: [[-1.0, 3.1, zR - .02, 2]], spion: [1.2, -2.3, 2.0], peti: [[1.36, -1.35, 1.72, .22, .8, .3]],
  });
  H.tempel('papan_ombak', kotak(2.1, .95, 3, 0, -3.0, 1.75), .035, C2); DUA.forEach(([s, sd]) => baling(K, `air${sd}`, s * .72, 3.72, .82, .22));
  tong(K, C, C2, { y: .35, z: zR, prof: [[1.12, 0], [1.14, .08], [.98, .36], [.84, .46]], seg: 30, senjata: [{ y: -.86, z: .26, maju: .2, ruas: LARAS.otomatis(.026, 2.3), kal: .03, mantel: { w: .5, h: .32, d: .3, gaya: 'baji' }, koaks: [.17, 0], naik: 1.1 }], lain: (x, y, z) => { tutup(K, 'palkama', [x - .42, y + .1, z + .47], { bundar: true, p: .56, a: .4, cat: C2, anak: 'menara' }); tutup(K, 'palkamb', [x + .42, y + .1, z + .47], { bundar: true, p: .56, a: .4, cat: C2, anak: 'menara' }); bidik(K, 'bidik', x - .4, y - .46, z + .42, .24, .26, .2, C2); K.add('r_menara_rudal', `${silinder(.085, 1.15, x, y + .1, z + .68, 'y', 16)}`, W.soviet2); K.add('r_menara_rudal_kaki', kotak(.08, .16, .2, x, y + .1, z + .54, .01), BESI); } });
  DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * .96, .0, zR + .26, s, { jumlah: 3, arah: 30, awalan: 'r_menara_' }));
});
// Ciri: badan delapan roda dengan rok pelat di atas roda, atap pasukan ditinggikan di belakang, menara tak berawak bermeriam luar, sepasang rudal di kanan.
aset('panser-tempur-ukraina-01', { nama: 'Panser tempur bermenara luar Ukraina 2001', kelompok: APC, acuan: 'BTR-3', tahun: 2001, ukuran: [2.9, 7.65, 2.8] }, K => {
  const [C, C2] = UKR, ys = [-2.4, -.98, .72, 2.1], zR = 2.0;
  const H = laps(K, C, C2, { kacaDepan: duaKaca(.42, -2.54, 1.78, .54, .26),
    sisi: [[-3.1, .52], [-3.7, 1.0], [-3.82, 1.18], [-2.7, 1.62], [-2.35, 1.94], [-2.1, zR], [.95, zR], [1.35, 2.2], [3.45, 2.2], [3.78, 1.9], [3.82, 1.4], [3.5, .56]], tampang: [[.72, .52], [.92, .8], [1.4, 1.18], [1.45, 1.36], [1.1, 1.98], [.98, 2.203]], denah: [[.8, -3.82], [1.2, -3.1], [1.45, -2.4], [1.45, 3.2], [1.34, 3.82]], iris: [[[1.25, -2.6, 1.5], [.72, -.42, .5]]],
    arch: ys.map(y => [y, .64, .86]), roda: rodaM(1.22, ys, .57, .35), loreng: loreng(-3.8, 3.8, 2.4, ['#8b8055', '#39402e']), lampu: [.84, -3.4, 1.44, .1, .02, true], ekor: [1.18, 1.5], kait: [.55, -3.5, .92, 3.66, .92], pintu: [[-.44, .36, 1.36, 1.94]], intip: [[-1.3, 1.7, .18], [1.0, 1.74, .18], [1.9, 1.74, .18]],
    palka: [...depanPalka(zR, -1.72), ...duaPalka(2.2, 2.05, { x: .46, p: .8 })], kisi: [[0, 3.1, 1.3, .5, 6]], alat: [-1, 1.4, 1.6], antena: [[.8, 1.6, 2.18, 1.9]], spion: [1.12, -2.3, 1.84],
  });
  tudung(K, H, C2, .42, -2.54, 1.78, .54, .26); H.tempel('papan_ombak', kotak(1.9, .7, 2, 0, -3.3, 1.35), .035, C2);
  DUA.forEach(([s, sd]) => { H.pelat(`rok_${sd}`, s, [-3.0, 3.2], [1.08, 1.32], .05, C2, .06); knalpot(K, `knalpot_${sd}`, [[s * 1.02, 2.5, 1.9], [s * 1.18, 2.6, 1.86]], .05, { peredam: [s * 1.2, 3.05, 1.8, .7, .11, 'y'] }); });
  menaraSegi(K, { y: -.35, z: zR, h: .34, C, C2, cincin: .8, panel: null, dasar: [.82, .82, .9, { hd: .6, cf: .4, hb: .7, cb: .3 }], atas: [.62, .56, .72, { hd: .6, cf: .3, hb: .7, cb: .25 }], senjata: { y: -.2, z: .56, maju: .4, ruas: LARAS.otomatis(.025, 2.0), kal: .03, mantel: { w: .28, h: .3, d: 1.0 }, koaks: [.2, -.02], bahan: SENJATA, naik: 1.0 }, bidikan: [[-.42, -.1, .28, .32, .4]], palka: [[-.36, .42, { p: .44 }]], asapan: [.7, .5, .22, { jumlah: 3 }] });
  tabungRudal(K, 'rudal', .52, -.35, 2.62, { jumlah: 2, r: .075, L: 1.25 }); K.add('r_menara_rudal_kaki', kotak(.1, .4, .24, .46, -.35, 2.42, .02), C2);
});
// Ciri: muka truk lapis baja berkaca depan lebar dan dua pintu kabin di depan, badan belakang tinggi bersisi rata, pintu belakang ganda, menara 30 mm di tengah.
aset('panser-tempur-ukraina-09', { nama: 'Panser tempur berkabin kaca Ukraina 2009', kelompok: APC, acuan: 'BTR-4', tahun: 2009, ukuran: [2.93, 7.76, 3.02] }, K => {
  const [C, C2] = UKR, ys = [-2.55, -1.2, .75, 2.1], zR = 2.18;
  const H = laps(K, C, C2, {
    sisi: [[-3.3, .56], [-3.84, 1.02], [-3.8, 1.3], [-3.2, 1.55], [-2.72, 2.1], [-2.5, zR], [3.55, zR], [3.86, 1.95], [3.88, 1.1], [3.6, .6]], tampang: [[.76, .56], [.98, .86], [1.4, 1.16], [1.465, 1.36], [1.24, zR + .003]], denah: [[1.02, -3.84], [1.4, -3.1], [1.465, -2.5], [1.465, 3.6], [1.4, 3.88]],
    arch: ys.map(y => [y, .65, .88]), roda: rodaM(1.24, ys, .58, .36), loreng: loreng(-3.8, 3.8, 2.4, ['#a08e5e', '#2f3a2e'], [6, 11]), kacaDepan: [[-.52, .78, 1.84, .32, -2.95], [.52, .78, 1.84, .32, -2.95]], kacaSisi: [[-2.36, .4, 1.84, .26]], pintu: [[-2.62, -1.96, 1.38, 2.08, { gagang: true }], [.02, .72, 1.4, 2.08]], intip: [[1.3, 1.86, .18], [2.2, 1.86, .18]],
    lampu: [1.02, -3.74, 1.24, .11, .02, true], ekor: [1.24, 1.55], kait: [.6, -3.7, .92, 3.76, .92], palka: [...depanPalka(zR, -1.95, .52), ...duaPalka(zR, 2.6, { x: .5, p: .9 })], kisi: [[.62, -.98, .75, .7, 7]], antena: [[-1.05, 3.3, zR - .02, 2]], spion: [1.3, -2.85, 1.72], peti: [[1.38, -1.2, 1.66, .16, .9, .36]], alat: [-1, 1.4, 1.62],
  });
  H.belakang('pintubl', [-1.06, -.03], [.84, 2.0], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.03, 1.06], [.84, 2.0], C2, { engsel: 'kanan' });
  DUA.forEach(([s, sd]) => H.pelat(`pelat_${sd}`, s, [.95, 3.4], [1.42, 1.68], .035, C2));
  menaraSegi(K, { y: .15, z: zR, h: .4, C, C2, cincin: .86, panel: null, dasar: [.94, .92, 1.05, { hd: .7, cf: .3, hb: .8, cb: .25 }], atas: [.72, .62, .85, { hd: .7, cf: .25, hb: .8, cb: .2 }], senjata: { y: -.3, z: .58, maju: .5, ruas: LARAS.otomatis(.025, 2.05), kal: .03, mantel: { w: .34, h: .34, d: 1.15 }, koaks: [.24, -.04], bahan: SENJATA, naik: 1.0 }, bidikan: [[-.52, -.3, .26, .3, .42], [.5, .4, .24, .24, .34]], asapan: [.86, -.34, .2, { jumlah: 3 }], rakBelakang: [1.2, .3, .28] });
  tabungRudal(K, 'rudal', .6, .1, 2.82, { jumlah: 2, r: .08, L: 1.3 }); K.add('r_menara_rudal_kaki', kotak(.1, .4, .24, .56, .1, 2.66, .02), C2);
});
// Ciri: kecil dan jangkung dengan empat roda, muka tegak bertekuk dan dua jendela kecil, pintu di tiap sisi, menara kerucut terpancung bersenapan 14,5 mm.
aset('panser-intai-hongaria-70', { nama: 'Panser intai bermenara Hongaria 1970', kelompok: INTAI, acuan: 'PSZH-IV (D-944)', tahun: 1970, ukuran: [2.5, 5.7, 2.31] }, K => {
  const [C, C2] = HUN, ys = [-1.75, 1.55], zR = 1.82;
  const H = laps(K, C, C2, {
    sisi: [[-2.2, .5], [-2.76, 1.0], [-2.7, 1.18], [-1.95, 1.36], [-1.5, 1.74], [-1.3, zR], [1.5, zR], [2.1, 1.62], [2.84, 1.4], [2.74, .9], [2.3, .52]], tampang: [[.62, .5], [.86, .84], [1.14, 1.08], [1.18, 1.24], [.88, zR + .003]], denah: [[.72, -2.76], [1.18, -1.9], [1.18, 2.2], [.9, 2.84]],
    arch: ys.map(y => [y, .66, .74]), roda: rodaM(1.06, ys, .58, .36, { gaya: 'lama' }), kacaDepan: [[-.4, .4, 1.56, .18, -1.7], [.4, .4, 1.56, .18, -1.7]], pintu: [[-.42, .3, .84, 1.7]], intip: [[.62, 1.56, .18]], lampu: [.74, -2.5, 1.32, .1, .05, true], ekor: [.8, 1.24], kait: [.42, -2.58, .88, 2.74, .92], palka: depanPalka(zR, -.98, .42, .46), kisi: [[-.4, 1.85, .6, .5, 6], [.4, 1.85, .6, .5, 6]], antena: [[-.6, 1.5, zR - .02, 1.8]], alat: [1, .95, 1.3], peti: [[.88, 2.3, 1.02, .24, .6, .3]], keling: [[-1.2, 1.4, 1.75, 10]],
  });
  H.tempel('papan_ombak', kotak(1.6, .6, 2, 0, -2.3, 1.3), .035, C2); knalpotSamping(K, C2, .98, 1.72, 1.56, .7, .09);
  tong(K, C, C2, { y: .1, z: zR, prof: [[.68, 0], [.69, .05], [.52, .38], [.46, .46]], seg: 26, senjata: [{ y: -.46, z: .24, maju: .08, ruas: [[.06, 0], [.06, .3], [.035, .34], [.024, 1.0], [.036, 1.02], [.036, 1.14]], kal: .016, mantel: { w: .4, h: .28, d: .22 }, koaks: [-.14, 0], naik: .5 }], palka: [0, .16, .46] });
});
// Ciri: seperti perahu rendah tanpa menara, empat roda besar dan roda perut kecil di antaranya, kabin rendah di tengah dengan jendela bertudung, geladak belakang panjang dua corong air.
aset('kendaraan-intai-hongaria-64', { nama: 'Kendaraan intai amfibi tanpa menara Hongaria 1964', kelompok: INTAI, acuan: 'FUG (D-442) (tinggi badan)', tahun: 1964, ukuran: [2.5, 5.79, 1.91] }, K => {
  const [C, C2] = HUN, ys = [-1.72, 1.6], zR = 1.88;
  const H = laps(K, C, C2, { kacaDepan: duaKaca(.32, -1.2, 1.64, .44, .22),
    sisi: [[-1.95, .46], [-2.72, 1.0], [-2.84, 1.16], [-1.35, 1.42], [-1.0, 1.8], [-.85, zR], [.6, zR], [.85, 1.46], [2.6, 1.36], [2.88, 1.12], [2.5, .5]], tampang: [[.58, .46], [.84, .84], [1.12, 1.06], [1.16, 1.2], [.72, zR + .003]], denah: [[.62, -2.84], [1.16, -1.8], [1.16, 2.3], [.94, 2.88]],
    arch: ys.map(y => [y, .66, .72]), roda: rodaM(1.06, ys, .58, .36, { gaya: 'lama' }), pintu: [], intip: [[-.4, 1.62, .18], [.3, 1.62, .18]], lampu: [.7, -2.46, 1.34, .1, .06, true], ekor: [.86, 1.1], kait: [.4, -2.6, .84, 2.76, .84], palka: [['palkaa', [-.32, -.1, zR], { p: .8, a: .46, arah: 'kiri' }], ['palkab', [.32, -.1, zR], { p: .8, a: .46, arah: 'kanan' }]], kisi: [[-.42, 1.45, .6, .7, 7], [.42, 1.45, .6, .7, 7]], antena: [[-.8, .95, 1.42, 1.8]], alat: [1, .1, 1.26],
  });
  tudung(K, H, C2, .32, -1.2, 1.64, .44, .22); H.tempel('papan_ombak', kotak(1.5, .8, 2, 0, -2.2, 1.3), .035, C2); DUA.forEach(([s, sd]) => baling(K, `air${sd}`, s * .5, 2.8, .84, .2)); knalpotSamping(K, C2, 1.0, 1.7, 1.42, .8, .09);
  K.ulang('roda_perut', `${silinder(.24, .16, 0, 0, 0, 'x', 20)} | add(${silinder(.1, .2, 0, 0, 0, 'x', 14)})`, DUA.flatMap(([s]) => [-.32, .28].map(y => [s * .62, y, .42])), HITAM);
  K.add('mg_alas', silinder(.03, .22, 0, -.66, zR + .1, 'z', 10), BESI); K.add('mg', `${kotak(.07, .5, .1, 0, -.62, zR + .24, .01)} | add(${silinder(.018, .6, 0, -1.1, zR + .25, 'y', 10)})`, SENJATA);
});
// Ciri: badan delapan roda dengan sisi tegak di atas roda, menara kerucut kecil bersenapan mendongak sangat tinggi dan alat bidik menonjol di kiri, knalpot panjang di pundak.
aset('panser-angkut-rumania-71', { nama: 'Panser angkut roda delapan Rumania 1971', kelompok: DINGIN, acuan: 'TAB-71', tahun: 1971, ukuran: [2.83, 7.22, 2.7] }, K => {
  const [C, C2] = [CAT('#55604a'), CAT('#465039')], ys = [-2.1, -.8, .66, 1.96], zR = 2.08;
  const H = laps(K, C, C2, { kacaDepan: duaKaca(.42, -2.36, 1.86),
    sisi: [[-2.9, .52], [-3.5, 1.02], [-3.61, 1.22], [-2.55, 1.7], [-2.2, 2.0], [-1.98, zR], [3.1, zR], [3.52, 1.9], [3.61, 1.42], [3.2, .56]], tampang: [[.68, .52], [.92, .84], [1.36, 1.14], [1.415, 1.3], [1.36, 1.44], [.98, zR + .003]], denah: [[.78, -3.61], [1.415, -2.2], [1.415, 3.0], [1.24, 3.61]],
    arch: ys.map(y => [y, .62, .84]), roda: rodaM(1.2, ys, .55, .34, { gaya: 'lama' }), lampu: [.8, -3.3, 1.5, .1, .02, true], ekor: [1.1, 1.4], kait: [.5, -3.36, .94, 3.4, .92], palka: [...depanPalka(zR, -1.62), ['palkaa', [-.42, 1.2, zR], { p: .7, a: .56, arah: 'kiri' }]], pintu: [[-.4, .24, 1.4, 1.98, { sisi: -1 }], [1.05, 1.75, 1.4, 1.98]], intip: [[-1.3, 1.78, .16], [.7, 1.78, .16]], kisi: [[-.42, 2.5, .7, .7, 7], [.42, 2.5, .7, .7, 7]], antena: [[.8, 1.9, zR - .02, 1.9]], alat: [1, -.6, 1.6],
  });
  tudung(K, H, C2, .42, -2.36, 1.86); H.tempel('papan_ombak', kotak(1.7, .7, 2, 0, -3.05, 1.4), .035, C2); baling(K, 'air', 0, 3.44, .96, .26); knalpotSamping(K, C2, 1.2, 2.6, 1.72, 1.2, .12);
  tong(K, C, C2, { y: -.5, z: zR, prof: [[.72, 0], [.73, .06], [.5, .5], [.42, .6]], seg: 26, senjata: [{ y: -.42, z: .34, maju: .1, ruas: [[.07, 0], [.07, .3], [.045, .34], [.04, .75], [.026, .77], [.022, 1.5], [.036, 1.52], [.036, 1.66]], kal: .016, mantel: { w: .44, h: .42, d: .3 }, koaks: [-.14, 0], naik: 1.48 }], lain: (x, y, z) => { K.add('r_menara_bidik_sisi', `${silinder(.06, .5, x - .56, y - .2, z + .36, 'y', 14)} | add(${kotak(.14, .2, .16, x - .52, y - .02, z + .32, .02)})`, C2); K.add('r_menara_bidik_kaca', silinder(.045, .02, x - .56, y - .455, z + .36, 'y', 14), KACA); } });
});
// Ciri: kotak lapis baja tanpa menara di atas sasis truk 4×4, muka tegak tinggi dengan dua kaca besar dan penutup, sisi miring dengan empat lubang tembak, palka-palka di atap.
aset('panser-angkut-mesir-86', { nama: 'Panser angkut roda empat Mesir 1986', kelompok: DINGIN, acuan: 'Fahd (tinggi badan)', tahun: 1986, ukuran: [2.45, 6.0, 2.25] }, K => {
  const [C, C2] = GUR, ys = [-1.72, 1.45], zR = 2.22;
  const H = laps(K, C, C2, {
    sisi: [[-2.75, .74], [-2.98, 1.02], [-2.94, 1.34], [-2.6, 1.5], [-2.28, 2.1], [-2.1, zR], [2.3, zR], [3.0, 1.7], [3.0, .9], [2.8, .74]], tampang: [[.76, .74], [.98, .9], [1.14, 1.42], [.92, zR + .003]], denah: [[.94, -2.98], [1.14, -2.4], [1.14, 2.8], [1.08, 3.0]],
    arch: ys.map(y => [y, .68, .74]), rangka: [-2.7, 2.7, .72], roda: { x: 1.05, ys, R: .59, Wd: .36, gaya: 'lama', suspensi: 'daun' }, kacaDepan: [[-.46, .66, 1.8, .36, -2.4], [.46, .66, 1.8, .36, -2.4]], kacaSisi: [[-1.95, .4, 1.84, .26]], radiator: [1.16, 1.0, .24, 6], lampu: [.86, -2.99, 1.16, .1, 0, true], ekor: [.96, 1.3], kait: [.45, -2.94, .86, 2.94, .86], pintu: [[-2.3, -1.6, 1.36, 2.12]], intip: [[-.9, 1.86, .22], [-.1, 1.86, .22], [.7, 1.86, .22], [1.5, 1.86, .22]],
    palka: [['palkas', [-.44, -1.5, zR], { p: .5, a: .5 }], ['palkak', [.44, -1.5, zR], { p: .5, a: .5 }], ['palkaa', [-.42, .2, zR], { p: .6, a: .6, arah: 'kiri' }], ['palkab', [.42, .2, zR], { p: .6, a: .6, arah: 'kanan' }], ['palkac', [-.42, 1.4, zR], { p: .6, a: .6, arah: 'kiri' }], ['palkad', [.42, 1.4, zR], { p: .6, a: .6, arah: 'kanan' }]], kisi: [[.0, -.72, .9, .5, 6]], antena: [[-.75, 2.0, zR - .02, 1.9]], spion: [.98, -2.4, 1.7], alat: [1, .3, 1.24], bemper: [-3.02, .82, 1.9, .16],
  });
  H.belakang('ram', [-.62, .62], [.86, 1.9], C2, { engsel: 'bawah' });
  K.add('mg_tiang', silinder(.03, .22, 0, -.2, zR + .1, 'z', 10), BESI); K.add('mg', `${kotak(.08, .5, .11, 0, -.14, zR + .24, .01)} | add(${silinder(.018, .62, 0, -.66, zR + .25, 'y', 10)})`, SENJATA); K.add('mg_perisai', kotak(.5, .02, .3, 0, -.36, zR + .24, .01), C2);
});
// Ciri: truk lapis baja jangkung bersudut kaku: muka datar dengan dua kaca kecil, kotak barang besar di sisi dan rak di atap, kubah kotak kecil, badan jauh di atas gandar.
aset('panser-angkut-inggris-83', { nama: 'Panser angkut bersudut kaku Inggris 1983', kelompok: DINGIN, acuan: 'AT105 Saxon', tahun: 1983, ukuran: [2.49, 5.17, 2.86] }, K => {
  const [C, C2] = INGG, ys = [-1.55, 1.55], zR = 2.46;
  const H = laps(K, C, C2, {
    sumur: [0, .3, zR], sisi: [[-2.3, .92], [-2.5, 1.12], [-2.46, 1.5], [-1.9, 1.72], [-1.62, 2.3], [-1.5, zR], [2.4, zR], [2.54, 2.3], [2.54, .98], [2.4, .92]], tampang: [[.4, .92], [.96, 1.12], [1.1, 1.5], [1.1, 2.3], [1.0, zR + .003]], denah: [[.86, -2.5], [1.1, -1.7], [1.1, 2.54]], loreng: loreng(-2.5, 2.5, 2.6, ['#2f332b']),
    rangka: [-2.4, 2.4, .8], roda: { x: 1.02, ys, R: .54, Wd: .34, gaya: 'lama', suspensi: 'daun' }, kacaDepan: [[-.42, .5, 2.04, .28, -1.8], [.42, .5, 2.04, .28, -1.8]], kacaSisi: [[-1.2, .34, 2.06, .24]], radiator: [1.3, 1.0, .26, 7], lampu: [.8, -2.5, 1.2, .1, .02, true], ekor: [.98, 1.4], kait: [.45, -2.44, .96, 2.5, .96], pintu: [[-.86, -.16, 1.24, 2.3]], intip: [[.3, 2.0, .24], [1.2, 2.0, .24], [2.0, 2.0, .24]], antena: [[-.8, 2.2, zR - .02, 1.8], [.8, 2.2, zR - .02, 1.8]], spion: [1.02, -1.72, 1.86], bemper: [-2.58, .98, 1.9, .2], kisi: [[0, -2.14, 1.0, .3, 5]], peti: [[1.16, 1.2, 1.42, .16, 1.9, .42]],
  });
  DUA.forEach(([s, sd]) => { K.add(`spatbor_${sd}`, prismaX(pita([[-2.4, .92], [-2.2, 1.2], [-.9, 1.2], [-.74, .9]], .03), s > 0 ? .8 : -1.22, s > 0 ? 1.22 : -.8), C); K.add(`spatbor_belakang_${sd}`, prismaX(pita([[.86, .9], [1.02, 1.18], [2.1, 1.18], [2.3, .92]], .03), s > 0 ? .8 : -1.22, s > 0 ? 1.22 : -.8), C); });
  H.belakang('pintubl', [-.9, -.03], [1.16, 2.34], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.03, .9], [1.16, 2.34], C2, { engsel: 'kanan' });
  rak(K, 'rak_atap', 0, 1.55, zR, 1.8, 1.5, .22, { isi: null }); gulungan(K, 'gulung', 0, 1.3, zR + .14, 1.5, .13, KANVAS); peti(K, 'peti_atap', .3, 1.86, zR + .02, .9, .5, .26, C2);
  cincinTembak(K, 0, .2, zR, C2, { r: .42, perisai: true, tinggi: .3, k: .9 }); K.berdiri(0, .42, zR - 1.08, 'penembak');
});
// Ciri: enam roda sama jarak, badan jangkung bersudut dengan ruang depan tinggi berkaca di muka, tangga undak ke geladak mesin rendah di kiri belakang, senapan di kanan atas.
aset('panser-komando-jepang-82', { nama: 'Panser komando roda enam Jepang 1982', kelompok: DINGIN, acuan: 'Type 82 CCV', tahun: 1982, ukuran: [2.48, 5.72, 2.38] }, K => {
  const [C, C2] = JPN, ys = [-1.8, -.3, 1.6], zR = 2.06, zB = 2.36;
  const H = laps(K, C, C2, {
    sisi: [[-2.45, .54], [-2.84, .95], [-2.8, 1.2], [-2.2, 1.44], [-1.95, 1.94], [-1.75, zR], [.55, zR], [.72, zB], [2.6, zB], [2.86, 2.2], [2.86, 1.0], [2.6, .58]], tampang: [[.74, .54], [.98, .84], [1.2, 1.14], [1.24, 1.3], [1.12, 2.0], [1.04, zB + .003]], denah: [[.84, -2.84], [1.24, -2.1], [1.24, 2.86]],
    loreng: loreng(-2.8, 2.8, 2.5, ['#6a4f36']), arch: ys.map(y => [y, .62, .78]), roda: rodaM(1.07, ys, .56, .33), kacaDepan: [[-.5, .56, 1.72, .28, -2.06], [.5, .56, 1.72, .28, -2.06]], kacaSisi: [[-1.5, .4, 1.74, .22]], lampu: [.84, -2.66, 1.3, .1, .03, true], ekor: [1.0, 1.4], kait: [.5, -2.66, .82, 2.76, .84], pintu: [[-.92, -.28, 1.26, 1.98, { sisi: -1 }], [.9, 1.6, 1.3, 2.24]], intip: [[.2, 1.8, .2]], palka: [['palkas', [-.5, -1.3, zR], { p: .5, a: .5, per: true }], ['palkaa', [-.45, 1.5, zB], { p: .6, a: .7, arah: 'kiri' }]],
    kisi: [[-.62, .1, .7, .8, 8], [.62, .1, .7, .8, 8]], antena: [[-.9, 2.5, zB - .02, 2], [.9, 2.5, zB - .02, 2]], spion: [1.16, -2.0, 1.72], alat: [1, .0, 1.5], peti: [[1.16, 2.2, 1.6, .14, .7, .36]],
  });
  H.belakang('pintub', [-.5, .5], [.84, 2.1], C2, { engsel: 'kanan' }); DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * .98, -1.5, zR - .06, s, { jumlah: 3, arah: 25 }));
  K.add('mg_cincin', `${bubut([[.26, 0], [.34, 0], [.34, .06], [.26, .06], [.26, 0]], 24)} | move(.5,-1.2,${zR})`, HITAM); K.add('mg_tiang', silinder(.03, .24, .5, -1.5, zR + .12, 'z', 10), BESI); K.add('mg', `${kotak(.09, .56, .13, .5, -1.4, zR + .28, .012)} | add(${silinder(.02, .8, .5, -2.02, zR + .29, 'y', 10)})`, SENJATA); tutup(K, 'palkag', [.5, -1.2, zR + .06], { bundar: true, p: .56, a: .3, cat: C2 });
});
// Ciri: badan perahu pendek empat roda dengan hidung lancip dan pinggang tajam, kubah senapan rendah berpelindung di tengah, pintu di tiap sisi dan ram belakang.
aset('panser-angkut-italia-korea-77', { nama: 'Panser angkut ringan Italia-Korea 1977', kelompok: DINGIN, acuan: 'Fiat 6614 / KM900 (tinggi badan)', tahun: 1977, ukuran: [2.5, 5.86, 1.78] }, K => {
  const [C, C2] = [CAT('#5a6644'), CAT('#4a5538')], ys = [-1.55, 1.2], zR = 1.77;
  const H = laps(K, C, C2, {
    sumur: [0, -.1, zR], sisi: [[-2.2, .44], [-2.86, .96], [-2.8, 1.1], [-1.55, 1.56], [-1.3, 1.72], [-1.1, zR], [2.6, zR], [2.92, 1.5], [2.9, 1.0], [2.6, .48]], tampang: [[.58, .44], [.86, .82], [1.2, 1.06], [1.25, 1.18], [.92, zR + .003]], denah: [[.7, -2.86], [1.25, -1.7], [1.25, 2.4], [1.1, 2.92]],
    loreng: loreng(-2.8, 2.8, 2.0, ['#7a6242', '#30362a']), arch: ys.map(y => [y, .64, .76]), roda: rodaM(1.08, ys, .57, .32), celah: [[-.42, -1.5, 1.6, .36], [.42, -1.5, 1.6, .36]], lampu: [.76, -2.58, 1.24, .1, .02, true], ekor: [.96, 1.2], kait: [.42, -2.62, .84, 2.84, .86], pintu: [[-.5, .2, .82, 1.62]], intip: [[-.15, 1.48, .2], [.75, 1.48, .2], [1.6, 1.48, .2]], palka: [['palkas', [-.42, -.98, zR], { p: .46, a: .46, per: true }], ...duaPalka(zR, 1.5, { x: .42, p: .8 })], kisi: [[.45, -.95, .6, .5, 6]], antena: [[-.75, 2.4, zR - .02, 1.8]], alat: [1, 2.0, 1.36], spion: [.9, -1.35, 1.64],
  });
  H.tempel('papan_ombak', kotak(1.6, .8, 2, 0, -2.2, 1.35), .035, C2); H.belakang('ram', [-.7, .7], [.66, 1.6], C2, { engsel: 'bawah' });
  cincinTembak(K, 0, -.2, zR, C2, { r: .44, perisai: true, tinggi: .4, k: .95 }); K.berdiri(0, .02, zR - 1.08, 'penembak');
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-21.mjs', ASET); else daftarkan(ASET);
