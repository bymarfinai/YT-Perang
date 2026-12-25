// Kit alutsista gelombang 2: panser modern roda enam dan delapan yang belum ada di kit-alut-roda, -6, dan -11.
// Meter ukuran asli · depan = −y · tapak z = 0 · tanpa lambang/angka/tulisan. Alat: kit-alut-roda.mjs, -10, dan -21.
// Pakai: node tools/forma/kit-alut-roda-22.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci>. Catatan: qa/alutsista/kit-alut-roda-gelombang-2.md
import { kotak, silinder, bubut, pipa, prismaX, prismaY, pita, deret, DUA, P, CAT, BESI, HITAM, SENJATA, KACA, KARET, KANVAS, gulungan, jeriken, tulis } from './alat-perang.mjs';
import { buat, daftarkan, gabung, W, belang, stasiun, cincinTembak, menaraSegi, asap, rak, peti, kisi, baling, tabungRudal, knalpot, bidik, tutup, bemper, LARAS } from './kit-alut-roda.mjs';
import { laps, tong } from './kit-alut-roda-10.mjs';
import { loreng, rodaM, duaPalka, depanPalka } from './kit-alut-roda-21.mjs';
export const ASET = {};
export const DATA = {};
const aset = buat(DATA, ASET);
const APC = 'Panser angkut pasukan', TEMPUR = 'Panser bermeriam';
const HUT = [CAT('#4f5b3d'), CAT('#404b30')], NATO = [W.nato, W.nato2], GUR = [CAT('#b7a37c'), CAT('#a08c66')], JPN = [CAT('#5c6348'), CAT('#4b523a')], KOR = [CAT('#566246'), CAT('#465138')], KREM = [CAT('#c2ac80'), CAT('#a8946b')], ABU = [CAT('#6b7466'), CAT('#59624f')];
/** pintu ram belakang dua tapak + asap kiri-kanan atap */
const buritan = (H, C2, x, z0, z1, ram = true) => { if (ram) H.belakang('ram', [-x, x], [z0, z1], C2, { engsel: 'bawah' }); else { H.belakang('pintubl', [-x, -.03], [z0, z1], C2, { engsel: 'kiri' }); H.belakang('pintubr', [.03, x], [z0, z1], C2, { engsel: 'kanan' }); } };
const asapDua = (K, x, y, z, o = {}) => DUA.forEach(([s, sd]) => asap(K, `asap_${sd}`, s * x, y, z, s, { jumlah: 4, arah: 28, ...o }));
export const modul = (H, C2, ys, l, z0, z1, t = .045) => DUA.forEach(([s, sd]) => ys.forEach((y, i) => H.pelat(`modul${i}_${sd}`, s, [y - l, y + l], [z0, z1], t, C2, .05)));

// Ciri: enam roda besar sama jarak, badan tinggi bersisi rata dengan kap mesin panjang di kanan, hidung baji tajam, stasiun senjata kendali jauh berperisai.
aset('panser-angkut-brasil-12', { nama: 'Panser angkut roda enam Brasil 2012', kelompok: APC, acuan: 'VBTP-MR Guarani (tinggi badan)', tahun: 2012, ukuran: [2.7, 6.9, 2.34] }, K => {
  const [C, C2] = HUT, ys = [-2.1, -.15, 1.75], zR = 2.32;
  const H = laps(K, C, C2, {
    sisi: [[-2.75, .58], [-3.38, 1.12], [-3.34, 1.34], [-2.05, 1.98], [-1.7, 2.16], [-.95, zR], [3.2, zR], [3.42, 2.1], [3.42, .95], [3.1, .6]], tampang: [[.6, .58], [1.0, .98], [1.24, 1.2], [1.28, 1.36], [1.16, zR + .003]], denah: [[.86, -3.38], [1.28, -2.3], [1.28, 3.3], [1.24, 3.42]],
    arch: ys.map(y => [y, .7, .8]), roda: rodaM(1.15, ys, .62, .39), lampu: [.92, -3.1, 1.46, .1, .02, true], ekor: [1.06, 1.7], kait: [.55, -3.06, 1.0, 3.42, .95], palka: [['palkas', [-.52, -1.25, 2.26], { p: .5, a: .54, per: true }], ...duaPalka(zR, 2.2, { x: .46, p: .9 })], kisi: [[.55, -.52, .8, .75, 9]], antena: [[-1.0, 3.1, zR - .02, 2], [1.0, 3.1, zR - .02, 2]], spion: [1.18, -1.9, 1.96], peti: [[1.28, 2.2, 1.66, .16, 1.2, .42], [1.28, .72, 1.66, .16, .9, .42]], alat: [1, -.9, 1.7],
  });
  H.tempel('papan_ombak', kotak(1.9, 1.0, 3, 0, -2.75, 1.8), .035, C2); buritan(H, C2, .9, .76, 2.12); DUA.forEach(([s, sd]) => baling(K, `air${sd}`, s * .98, 3.4, .74, .18)); stasiun(K, 0, .35, zR, C2, { k: 1.1 }); asapDua(K, 1.02, .95, zR + .04);
});
// Ciri: enam roda, badan sangat rendah dan ramping dengan muka baji landai, mesin di kanan depan, senapan berat bertiang dengan perisai kecil di atap.
aset('panser-angkut-austria-94', { nama: 'Panser angkut ceper Austria 1994', kelompok: APC, acuan: 'Pandur I 6×6 (tinggi badan)', tahun: 1994, ukuran: [2.5, 5.7, 1.82] }, K => {
  const [C, C2] = [CAT('#6a6f52'), CAT('#585d42')], ys = [-1.78, -.05, 1.5], zR = 1.82;
  const H = laps(K, C, C2, {
    sumur: [0, .1, zR], sisi: [[-2.2, .44], [-2.8, .86], [-2.76, 1.0], [-1.35, 1.66], [-1.05, zR], [2.62, zR], [2.85, 1.66], [2.85, .8], [2.6, .46]], tampang: [[.58, .44], [.86, .76], [1.12, .98], [1.18, 1.1], [.92, zR + .003]], denah: [[.74, -2.8], [1.18, -1.7], [1.18, 2.7], [1.1, 2.85]],
    arch: ys.map(y => [y, .6, .74]), roda: rodaM(1.07, ys, .53, .34), lampu: [.8, -2.52, 1.12, .09, .02, true], ekor: [.96, 1.3], kait: [.42, -2.5, .76, 2.84, .76], palka: [['palkas', [-.46, -.72, zR], { p: .46, a: .5, per: true }], ...duaPalka(zR, 1.7, { x: .42, p: .8, a: .58 })], kisi: [[.46, -.78, .7, .48, 7]], antena: [[-.8, 2.5, zR - .02, 1.9]], spion: [.98, -1.2, 1.56], alat: [1, .9, 1.4], intip: [[.8, 1.5, .2], [1.7, 1.5, .2]],
  });
  buritan(H, C2, .72, .66, 1.68, false); jeriken(K, 'jeriken_a', -.98, 2.9, .98, C2, 90); jeriken(K, 'jeriken_b', .98, 2.9, .98, C2, 90); asapDua(K, .84, -.62, zR + .02, { jumlah: 3 });
  cincinTembak(K, 0, 0, zR, C2, { r: .42, perisai: true, tinggi: .34, k: .95 }); K.berdiri(0, .22, zR - 1.08, 'penembak');
});
// Ciri: delapan roda rapat, muka baji lalu atap mendatar yang naik satu undak menjadi kotak pasukan, kubah komandan bersenapan di belakang sopir, palka atap besar, tanpa menara.
aset('panser-angkut-kanada-90', { nama: 'Panser angkut atap bertingkat Kanada 1990', kelompok: APC, acuan: 'Bison (keluarga Piranha I)', tahun: 1990, ukuran: [2.6, 6.5, 2.6] }, K => {
  const [C, C2] = NATO, ys = [-2.0, -.92, .42, 1.5], zA = 1.86, zR = 2.2;
  const H = laps(K, C, C2, {
    sisi: [[-2.6, .5], [-3.22, .98], [-3.16, 1.14], [-1.5, 1.82], [-1.3, zA], [-.55, zA], [-.35, zR], [3.08, zR], [3.24, 1.98], [3.22, .86], [3.05, .54]], tampang: [[.6, .5], [.92, .84], [1.22, 1.0], [1.27, 1.12], [1.08, zA], [1.02, zR + .003]], denah: [[.92, -3.22], [1.27, -1.9], [1.27, 3.1], [1.2, 3.24]],
    loreng: loreng(-3.2, 3.2, 2.3, ['#5f5846', '#33362f']), arch: ys.map(y => [y, .6, .78]), roda: rodaM(1.1, ys, .55, .32), lampu: [.82, -2.96, 1.24, .1, .02, true], ekor: [1.02, 1.5], kait: [.5, -2.98, .82, 3.22, .84], palka: [['palkas', [-.5, -.98, zA], { p: .5, a: .54, per: true }], ['palkaa', [-.42, 1.6, zR], { p: 1.5, a: .62, arah: 'kiri' }], ['palkab', [.42, 1.6, zR], { p: 1.5, a: .62, arah: 'kanan' }]], kisi: [[.5, -.95, .7, .6, 8]], antena: [[-.86, 2.95, zR - .02, 1.9], [.86, 2.95, zR - .02, 1.9]], spion: [1.06, -1.5, 1.66], peti: [[1.16, 2.4, 1.52, .22, 1.2, .36]], alat: [-1, .6, 1.5],
  });
  H.tempel('papan_ombak', kotak(1.7, .8, 3, 0, -2.45, 1.4), .035, C2); buritan(H, C2, .84, .7, 1.96); knalpot(K, 'knalpot', [[1.0, -1.4, 1.62], [1.28, -1.25, 1.64]], .06, { peredam: [1.24, -.6, 1.64, .9, .11, 'y'] });
  tong(K, C, C2, { y: .12, z: zR, prof: [[.4, 0], [.4, .16], [.34, .22]], seg: 22, senjata: [{ y: -.34, z: .28, maju: .1, ruas: [[.035, 0], [.035, .3], [.018, .34], [.016, .8], [.024, .82], [.024, .9]], kal: .01, mantel: { w: .2, h: .14, d: .16 }, naik: .7 }], palka: [0, .08, .44], celah: [[70, .1, .4], [-70, .1, .4], [30, .1, .4], [-30, .1, .4]] });
  rak(K, 'rak_atap', 0, 2.85, zR, 1.7, .5, .2, { isi: null });
});
// Ciri: sangat besar dan panjang, hidung mesin membulat bertingkat, dinding sisi tegak berpelat modul dengan gelagar bawah rata, stasiun meriam 30 mm tak berawak.
aset('panser-angkut-swiss-10', { nama: 'Panser angkut besar Swiss 2010', kelompok: APC, acuan: 'Piranha V (tinggi badan)', tahun: 2010, ukuran: [2.99, 8.0, 2.34] }, K => {
  const [C, C2] = [CAT('#5a6450'), CAT('#4a5441')], ys = [-2.72, -1.32, .7, 2.08], zR = 2.34;
  const H = laps(K, C, C2, {
    sisi: [[-3.35, .6], [-3.92, 1.02], [-3.98, 1.3], [-3.5, 1.66], [-2.3, 2.12], [-1.95, zR], [3.8, zR], [4.0, 2.2], [4.0, .9], [3.8, .64]], tampang: [[.74, .6], [1.05, .92], [1.42, 1.16], [1.46, 1.3], [1.42, 2.0], [1.26, zR + .003]], denah: [[1.0, -3.98], [1.34, -3.3], [1.46, -2.5], [1.46, 3.9], [1.42, 4.0]], loreng: loreng(-4, 4, 2.5, ['#8b7f5c'], [5]),
    arch: ys.map(y => [y, .68, .88]), roda: rodaM(1.24, ys, .61, .4), lampu: [1.0, -3.82, 1.5, .11, 0], ekor: [1.28, 1.9], kait: [.6, -3.72, .98, 3.98, .98], palka: [['palkas', [-.56, -1.55, zR], { p: .54, a: .56, per: true }], ['palkak', [-.56, -.5, zR], { bundar: true, p: .6, a: .4, per: true }], ...duaPalka(zR, 2.9, { x: .5, p: 1.0, a: .7 })], kisi: [[.6, -1.4, .9, 1.0, 10]], antena: [[-1.14, 3.7, zR - .02, 2], [1.14, 3.7, zR - .02, 2]], spion: [1.3, -2.3, 1.94],
  });
  modul(H, C2, [-1.1, .05, 1.2, 2.35, 3.3].map((y, i) => y), .5, 1.42, 1.98); buritan(H, C2, 1.0, .82, 2.2); stasiun(K, .1, .75, zR, C2, { gaya: 'mk30', k: 1.25 }); asapDua(K, 1.2, -1.7, zR - .02); H.pelat('kisi_buang_r', 1, [-2.3, -1.7], [1.5, 1.9], .04, HITAM);
});
// Ciri: badan delapan roda dengan perut V ganda jauh di atas tanah, sisi miring berkotak barang besar di atas roda, menara dua orang bermeriam 25 mm dengan rak penuh.
aset('panser-tempur-kanada-13', { nama: 'Panser tempur perut V ganda Kanada 2013', kelompok: APC, acuan: 'LAV 6 (tinggi dengan alat bidik)', tahun: 2013, ukuran: [3.25, 7.83, 3.27] }, K => {
  const [C, C2] = [CAT('#5d6546'), CAT('#4d5538')], ys = [-2.45, -1.2, .52, 1.78], zR = 2.28;
  const H = laps(K, C, C2, {
    sisi: [[-3.0, .7], [-3.72, 1.16], [-3.68, 1.34], [-2.0, 2.1], [-1.75, zR], [3.62, zR], [3.8, 2.05], [3.8, .95], [3.5, .72]], tampang: [[.4, .7], [1.02, 1.02], [1.44, 1.22], [1.48, 1.36], [1.14, zR + .003]], denah: [[1.0, -3.72], [1.48, -2.3], [1.48, 3.65], [1.4, 3.8]], loreng: loreng(-3.8, 3.8, 2.4, ['#5f5543', '#2f342b']),
    arch: ys.map(y => [y, .67, .86]), roda: rodaM(1.32, ys, .6, .39), lampu: [.96, -3.44, 1.46, .1, .02, true], ekor: [1.24, 1.7], kait: [.55, -3.4, 1.05, 3.78, 1.0], palka: [['palkas', [-.54, -1.38, zR], { p: .52, a: .56, per: true }], ...duaPalka(zR, 2.7, { x: .48, p: .95, a: .66 })], kisi: [[.55, -1.35, .85, .8, 9]], antena: [[-1.0, 3.5, zR - .02, 2], [1.0, 3.5, zR - .02, 2]], spion: [1.24, -2.0, 1.92], peti: [[1.44, 2.5, 1.72, .3, 1.7, .46], [1.44, .4, 1.72, .3, 1.4, .46]],
  });
  H.tempel('papan_hidung', kotak(1.9, .8, 3, 0, -2.85, 1.7), .035, C2); buritan(H, C2, .95, .86, 2.1); knalpot(K, 'knalpot', [[1.1, -1.9, 1.86], [1.42, -1.75, 1.88]], .07, { peredam: [1.4, -1.05, 1.86, 1.0, .14, 'y'] });
  menaraSegi(K, { y: .3, z: zR, h: .54, C, C2, cincin: .9, panel: null, dasar: [1.02, 1.12, 1.1, { hd: .5, cf: .7, hb: .8, cb: .3 }], atas: [.76, .66, .92, { hd: .56, cf: .4, hb: .8, cb: .25 }], senjata: { y: -.72, z: .26, maju: .24, ruas: LARAS.otomatis(.025, 2.1), kal: .025, mantel: { w: .48, h: .36, d: .34, gaya: 'baji' }, koaks: [.18, 0], bahan: SENJATA, naik: 1.0 }, palka: [[-.34, .4], [.34, .4]], bidikan: [[.42, -.36, .3, .34, .42], [-.4, -.3, .28, .3, .3]], asapan: [.98, -.34, .22, { jumlah: 4 }], rakBelakang: [1.6, .46, .4], antenaDi: [[-.6, .8, 1.6]] });
});
// Ciri: raksasa amfibi: haluan tinggi menjulang seperti perahu, badan penuh sampai belakang, delapan roda besar, dua baling-baling buritan, stasiun senjata kecil di atap.
aset('panser-amfibi-marinir-20', { nama: 'Panser amfibi marinir Amerika 2020', kelompok: APC, acuan: 'ACV-P (tinggi dengan senjata)', tahun: 2020, ukuran: [3.15, 9.17, 2.9] }, K => {
  const [C, C2] = [CAT('#6d7257'), CAT('#5b6047')], ys = [-2.75, -1.25, .95, 2.4], zR = 2.4;
  const H = laps(K, C, C2, {
    sisi: [[-3.3, .62], [-4.3, 1.5], [-4.42, 1.8], [-4.2, 1.98], [-3.0, 2.24], [-2.4, zR], [4.1, zR], [4.4, 2.2], [4.52, 1.5], [4.2, .72]], tampang: [[.72, .62], [1.08, .96], [1.48, 1.24], [1.54, 1.42], [1.5, 1.9], [1.24, zR + .003]], denah: [[1.0, -4.42], [1.42, -3.5], [1.54, -2.8], [1.54, 4.2], [1.42, 4.52]], loreng: loreng(-4.4, 4.4, 2.5, ['#40472f', '#857955'], [4, 9]),
    arch: ys.map(y => [y, .74, .92]), roda: rodaM(1.31, ys, .66, .42), lampu: [1.06, -4.2, 1.74, .11, .02, true], ekor: [1.24, 1.9], kait: [.62, -3.96, 1.1, 4.4, 1.05], celah: [[-.55, -3.2, 2.18, .4]], palka: [['palkas', [-.6, -1.9, zR], { p: .54, a: .58, per: true }], ['palkak', [-.6, -.7, zR], { bundar: true, p: .62, a: .4, per: true }], ...duaPalka(zR, 2.6, { x: .55, p: 1.7, a: .8 })], kisi: [[.62, -1.55, 1.0, 1.2, 11]], antena: [[-1.1, 3.9, zR - .02, 2], [1.1, 3.9, zR - .02, 2]], alat: [-1, .4, 1.72], spion: [1.3, -2.9, 2.0], peti: [[1.5, 2.6, 1.74, .16, 1.3, .36]],
  });
  H.tempel('papan_ombak', kotak(2.2, 1.3, 3, 0, -3.55, 2.3), .04, C2); buritan(H, C2, .92, 1.0, 2.2); DUA.forEach(([s, sd]) => { baling(K, `air${sd}`, s * 1.1, 4.44, .98, .26); K.add(`air_rumah_${sd}`, `${bubut([[.27, 0], [.33, 0], [.33, .34], [.27, .34], [.27, 0]], 24)} | rot(90,0,0) | move(${s * 1.1},4.62,.98)`, C2); }); stasiun(K, .1, .4, zR, C2, { gaya: 'gl', k: .95 });
});
// Ciri: delapan roda dengan badan kotak rendah bersisi tegak seperti kue lapis, muka pendek, kubah komandan bersenapan berperisai di depan kiri, sisi berpelat bertingkat.
aset('panser-angkut-jepang-96', { nama: 'Panser angkut kotak rendah Jepang 1996', kelompok: APC, acuan: 'Type 96 (tinggi badan)', tahun: 1996, ukuran: [2.48, 6.84, 1.85] }, K => {
  const [C, C2] = JPN, ys = [-2.2, -1.0, .75, 1.95], zR = 1.85;
  const H = laps(K, C, C2, {
    sisi: [[-3.0, .5], [-3.4, .86], [-3.38, 1.06], [-2.55, 1.6], [-2.3, zR], [3.3, zR], [3.42, 1.74], [3.42, .8], [3.2, .52]], tampang: [[.64, .5], [.9, .78], [1.16, .96], [1.2, 1.06], [1.17, 1.62], [1.02, zR + .003]], denah: [[1.02, -3.4], [1.2, -2.9], [1.2, 3.42]], loreng: loreng(-3.4, 3.4, 2, ['#6a4f36'], [7]),
    arch: ys.map(y => [y, .59, .76]), roda: rodaM(1.05, ys, .53, .32), lampu: [.9, -3.34, 1.16, .1, 0, true], ekor: [1.04, 1.42], kait: [.5, -3.2, .8, 3.4, .8], palka: [['palkas', [.5, -1.9, zR], { p: .5, a: .54, per: true }], ['palkaa', [-.5, .7, zR], { p: .7, a: .6, arah: 'kiri' }], ['palkab', [.5, .7, zR], { p: .7, a: .6, arah: 'kanan' }], ['palkac', [-.5, 1.9, zR], { p: .7, a: .6, arah: 'kiri' }], ['palkad', [.5, 1.9, zR], { p: .7, a: .6, arah: 'kanan' }]], kisi: [[-.55, -1.75, .8, .8, 8]], intip: [[1.0, 1.46, .22], [2.0, 1.46, .22], [2.9, 1.46, .22]], antena: [[-.9, 3.2, zR - .02, 2], [.9, 3.2, zR - .02, 2]], spion: [1.08, -2.5, 1.5], alat: [1, -.4, 1.36], peti: [[1.17, -.1, 1.2, .1, .9, .34]],
  });
  buritan(H, C2, .8, .72, 1.72); asapDua(K, 1.0, -2.25, zR - .04);
  tong(K, C, C2, { y: -.6, z: zR, prof: [[.48, 0], [.48, .16], [.4, .24]], seg: 22, senjata: [{ y: -.42, z: .3, maju: .12, ruas: [[.05, 0], [.05, .3], [.03, .33], [.03, .56], [.042, .58], [.042, .66]], kal: .036, mantel: { w: .6, h: .34, d: .05 }, naik: .7 }], palka: [0, .1, .5], celah: [[80, .1, .48], [-80, .1, .48], [140, .1, .48], [-140, .1, .48]] });
});
// Ciri: delapan roda, muka pesek dengan dua jendela lapis baja lebar dan penutupnya terlipat, badan kotak tinggi bersegi, kubah senapan bertameng penuh di tengah.
aset('panser-angkut-korea-18', { nama: 'Panser angkut roda delapan Korea 2018', kelompok: APC, acuan: 'K808 (tinggi badan)', tahun: 2018, ukuran: [2.7, 7.2, 2.1] }, K => {
  const [C, C2] = KOR, ys = [-2.4, -1.1, .85, 2.15], zR = 2.1;
  const H = laps(K, C, C2, {
    sumur: [0, .1, zR], sisi: [[-3.1, .54], [-3.58, .96], [-3.54, 1.2], [-2.95, 1.44], [-2.5, 1.98], [-2.25, zR], [3.4, zR], [3.6, 1.94], [3.6, .84], [3.35, .56]], tampang: [[.66, .54], [.95, .84], [1.26, 1.06], [1.3, 1.2], [1.2, 1.86], [1.06, zR + .003]], denah: [[1.0, -3.58], [1.3, -2.8], [1.3, 3.5], [1.24, 3.6]], loreng: loreng(-3.6, 3.6, 2.2, ['#7a6546', '#2f342b'], [2, 7]),
    arch: ys.map(y => [y, .62, .82]), roda: rodaM(1.14, ys, .56, .36), kacaDepan: [[-.5, .74, 1.72, .32, -2.7], [.5, .74, 1.72, .32, -2.7]], kacaSisi: [[-2.12, .4, 1.72, .24]], lampu: [.94, -3.46, 1.2, .1, 0, true], ekor: [1.1, 1.6], kait: [.5, -3.4, .86, 3.58, .86], pintu: [[-.4, .3, 1.24, 1.96]], palka: [['palkas', [-.52, -1.85, zR], { p: .5, a: .54, per: true }], ['palkak', [.52, -1.85, zR], { p: .5, a: .54, per: true }], ...duaPalka(zR, 2.3, { x: .46, p: 1.0 })], kisi: [[.6, -1.05, .7, .7, 8]], antena: [[-.94, 3.3, zR - .02, 2], [.94, 3.3, zR - .02, 2]], spion: [1.18, -2.55, 1.6], alat: [-1, 1.5, 1.62], intip: [[1.0, 1.7, .22], [2.4, 1.7, .22]],
  });
  buritan(H, C2, .86, .78, 1.96); asapDua(K, 1.0, -1.5, zR + .02, { jumlah: 3 }); cincinTembak(K, 0, 0, zR, C2, { r: .44, perisai: true, tinggi: .5, k: 1 }); K.berdiri(0, .22, zR - 1.08, 'penembak');
});
// Ciri: badan panjang ramping dari panser meriam: hidung baji sangat landai, atap belakang lebih tinggi, menara dua orang bersegi tajam bermeriam 25 mm dan kotak rudal di sisinya.
aset('panser-tempur-italia-09', { nama: 'Panser tempur infanteri Italia 2009', kelompok: APC, acuan: 'VBM Freccia (dari ingatan)', tahun: 2009, ukuran: [2.99, 8.6, 3.0] }, K => {
  const [C, C2] = NATO, ys = [-2.95, -1.35, .3, 2.55], zR = 2.12;
  const H = laps(K, C, C2, {
    sisi: [[-3.5, .56], [-4.22, 1.04], [-4.2, 1.2], [-2.3, 1.84], [-1.7, 1.98], [-.9, zR], [4.0, zR], [4.26, 1.95], [4.28, .95], [4.0, .6]], tampang: [[.7, .56], [1.02, .9], [1.42, 1.14], [1.46, 1.28], [1.14, zR + .003]], denah: [[1.02, -4.22], [1.46, -2.8], [1.46, 4.1], [1.36, 4.28]], loreng: loreng(-4.2, 4.2, 2.3, ['#5f5040', '#30342d']),
    arch: ys.map(y => [y, .7, .86]), roda: rodaM(1.24, ys, .63, .4), lampu: [1.0, -3.9, 1.3, .1, .02, true], ekor: [1.2, 1.6], kait: [.55, -3.9, .92, 4.24, .92], palka: [['palkas', [-.56, -1.95, 1.92], { p: .5, a: .54, per: true }], ...duaPalka(zR, 3.1, { x: .48, p: 1.0, a: .66 })], kisi: [[.6, -.6, .7, .5, 6]], antena: [[-1.0, 3.9, zR - .02, 2], [1.0, 3.9, zR - .02, 2]], spion: [1.2, -2.2, 1.74], pintu: [[1.15, 1.85, 1.34, 2.0, { sisi: 1 }]], alat: [-1, .8, 1.6], peti: [[1.42, 3.3, 1.5, .14, 1.0, .34]],
  });
  H.tempel('kisi_miring', gabung(deret(-1.62, -1.0, 8).map(y => kotak(.72, .045, 3, .6, y, 2)))  , .02, HITAM); modul(H, C2, [-.6, 1.5, 2.45], .42, 1.34, 1.72, .04); buritan(H, C2, .92, .8, 1.96);
  menaraSegi(K, { y: .75, z: zR, h: .56, C, C2, cincin: .92, panel: null, dasar: [1.0, 1.25, 1.2, { hd: .42, cf: .85, hb: .78, cb: .36 }], atas: [.74, .7, .98, { hd: .5, cf: .5, hb: .78, cb: .3 }], loreng: loreng(-4.2, 4.2, 3.2, ['#5f5040']), senjata: { y: -.86, z: .28, maju: .28, ruas: LARAS.otomatis(.025, 2.3), kal: .025, mantel: { w: .44, h: .36, d: .4, gaya: 'baji' }, koaks: [.17, 0], bahan: SENJATA, naik: 1.0 }, palka: [[-.36, .42], [.36, .42]], bidikan: [[.42, -.36, .28, .3, .3], [-.38, -.2, .3, .3, .34]], asapan: [.96, .1, .26, { jumlah: 4 }], rakBelakang: [1.5, .36, .34] });
  DUA.forEach(([s, sd]) => K.add(`r_menara_rudal_${sd}`, `${kotak(.28, 1.3, .3, s * 1.1, .75, zR + .42, .03)} | cut(${silinder(.09, .2, s * 1.1, .1, zR + .42, 'y', 16)})`, C2));
});
// Ciri: panser air bertubuh perahu delapan roda, haluan lancip rendah dan papan ombak tinggi terbuka, menara kendali jauh bermeriam 30 mm, dua baling-baling di belakang bawah.
aset('panser-amfibi-italia-09', { nama: 'Panser amfibi roda delapan Italia 2009', kelompok: APC, acuan: 'Iveco SuperAV (tinggi badan)', tahun: 2009, ukuran: [2.7, 7.9, 2.3] }, K => {
  const [C, C2] = ABU, ys = [-2.5, -1.15, .75, 2.1], zR = 2.28;
  const H = laps(K, C, C2, {
    sisi: [[-3.1, .54], [-3.82, 1.12], [-3.9, 1.34], [-2.75, 1.66], [-2.05, 2.2], [-1.8, zR], [3.6, zR], [3.86, 2.0], [3.94, 1.3], [3.6, .6]], tampang: [[.64, .54], [.94, .86], [1.24, 1.06], [1.29, 1.24], [1.24, 1.7], [1.0, zR + .003]], denah: [[.62, -3.9], [1.05, -3.2], [1.29, -2.5], [1.29, 3.6], [1.16, 3.94]],
    arch: ys.map(y => [y, .64, .8]), roda: rodaM(1.13, ys, .58, .36), kacaDepan: [[-.44, .5, 1.98, .24, -2.3]], lampu: [.7, -3.56, 1.5, .1, .02, true], ekor: [1.04, 1.7], kait: [.5, -3.46, .96, 3.84, .92], palka: [['palkas', [-.5, -1.45, zR], { p: .5, a: .54, per: true }], ...duaPalka(zR, 2.5, { x: .46, p: 1.1 })], kisi: [[.5, -1.35, .8, .9, 10]], antena: [[-.9, 3.4, zR - .02, 2]], spion: [1.12, -2.2, 1.84], alat: [1, .2, 1.6], pintu: [[-.4, .3, 1.3, 2.1, { sisi: -1 }]],
  });
  K.add('papan_ombak', `${prismaY([[-.98, 0], [.98, 0], [1.1, .16], [1.02, .62], [-1.02, .62], [-1.1, .16]], -.02, .02)} | rot(16,0,0) | move(0,-3.24,1.6)`, C2); K.add('papan_ombak_kaki', gabung(DUA.map(([s]) => pipa([[s * .6, -3.38, 2.08], [s * .6, -2.86, 1.62]], .022))), BESI); buritan(H, C2, .84, .86, 2.1); DUA.forEach(([s, sd]) => baling(K, `air${sd}`, s * .96, 3.7, .74, .22));
  menaraSegi(K, { y: .3, z: zR, h: .34, C, C2, cincin: .62, panel: null, dasar: [.62, .74, .66, { hd: .5, cf: .5, hb: .8, cb: .2 }], atas: [.48, .5, .56, { hd: .5, cf: .36, hb: .8, cb: .16 }], senjata: { y: -.5, z: .22, maju: .22, ruas: LARAS.otomatis(.024, 2.0), kal: .03, mantel: { w: .3, h: .26, d: .34 }, koaks: [.15, 0], bahan: SENJATA, naik: 1.0 }, bidikan: [[.24, .0, .24, .28, .36]], asapan: [.6, .2, .16, { jumlah: 3 }] });
});
// Ciri: muka lebar dengan kaca panorama melengkung lima ruas tempat sopir dan komandan duduk berdampingan, badan delapan roda ramping, menara kendali jauh ringan.
aset('panser-tempur-turki-10', { nama: 'Panser berkaca panorama Turki 2010', kelompok: APC, acuan: 'FNSS Pars III 8×8 (tinggi badan)', tahun: 2010, ukuran: [2.7, 8.0, 2.17] }, K => {
  const [C, C2] = GUR, ys = [-2.65, -1.3, .75, 2.1], zR = 2.17;
  const H = laps(K, C, C2, {
    sisi: [[-3.4, .56], [-3.9, .94], [-3.94, 1.2], [-3.55, 1.5], [-3.05, 2.06], [-2.8, zR], [3.75, zR], [3.98, 2.0], [3.98, .9], [3.7, .58]], tampang: [[.66, .56], [.96, .86], [1.26, 1.08], [1.3, 1.22], [1.22, 1.9], [1.08, zR + .003]], denah: [[.78, -3.94], [1.12, -3.5], [1.3, -2.9], [1.3, 3.8], [1.22, 3.98]], iris: [[[1.02, -3.2, 1.8], [.6, -.74, .3]]],
    arch: ys.map(y => [y, .65, .82]), roda: rodaM(1.13, ys, .59, .37), lampu: [.84, -3.84, 1.18, .1, 0], ekor: [1.1, 1.6], kait: [.5, -3.76, .88, 3.96, .9], palka: [...depanPalka(zR, -2.35, .5, .54), ...duaPalka(zR, 2.6, { x: .46, p: 1.1 })], kisi: [[-.5, -1.1, .8, .9, 9]], antena: [[-.96, 3.6, zR - .02, 2], [.96, 3.6, zR - .02, 2]], alat: [1, 1.4, 1.6], pintu: [[-.35, .35, 1.24, 2.02, { sisi: 1 }]], peti: [[1.24, 2.9, 1.5, .14, 1.0, .36]],
  });
  H.tempel('panorama_bingkai', `${kotak(9, 1.5, .42, 0, -3.35, 1.8, .03)}`, .018, C2); [[-.36, .62, 0], [.36, .62, 0]].forEach(([x, w], i) => H.tempel(`panorama${i}`, kotak(w, 1.0, .3, x, -3.5, 1.8, .02), .026, KACA)); DUA.forEach(([s, sd]) => { H.tempel(`panorama_pojok_${sd}`, kotak(.28, .5, .3, s * .88, -3.24, 1.8, .02), .026, KACA); H.tempel(`panorama_sisi_${sd}`, kotak(.5, .36, .3, s * 1.2, -2.82, 1.8, .02), .026, KACA); });
  buritan(H, C2, .88, .8, 2.02); modul(H, C2, [-1.6, 1.4], .5, 1.34, 1.86, .035); stasiun(K, 0, .3, zR, C2, { gaya: 'mk30', k: 1.1 }); asapDua(K, 1.02, -1.9, zR + .02);
});
// Ciri: badan delapan roda jangkung bersisi lurus dengan kisi besar di kanan depan, menara kerucut rendah dua orang bermeriam 30 mm dan peluncur granat, corong air ganda.
aset('panser-tempur-india-14', { nama: 'Panser amfibi bermenara India 2014', kelompok: APC, acuan: 'WhAP / Kestrel (tinggi badan)', tahun: 2014, ukuran: [3.0, 7.85, 2.3] }, K => {
  const [C, C2] = [CAT('#8d8460'), CAT('#777050')], ys = [-2.5, -1.1, .75, 2.15], zR = 2.3;
  const H = laps(K, C, C2, {
    sisi: [[-3.2, .56], [-3.88, 1.1], [-3.84, 1.32], [-2.5, 1.96], [-2.2, 2.2], [-1.95, zR], [3.7, zR], [3.92, 2.1], [3.92, 1.0], [3.6, .6]], tampang: [[.7, .56], [1.02, .9], [1.42, 1.12], [1.46, 1.26], [1.46, 1.8], [1.2, zR + .003]], denah: [[1.08, -3.88], [1.46, -2.9], [1.46, 3.8], [1.4, 3.92]], loreng: loreng(-3.9, 3.9, 2.4, ['#5a6442', '#3b4030'], [5, 10]),
    arch: ys.map(y => [y, .68, .86]), roda: rodaM(1.26, ys, .61, .38), kacaDepan: [[-.5, .56, 2.02, .24, -2.4]], lampu: [1.04, -3.66, 1.42, .1, .02, true], ekor: [1.24, 1.7], kait: [.55, -3.56, .96, 3.9, .94], palka: [['palkas', [-.54, -1.6, zR], { p: .52, a: .56, per: true }], ...duaPalka(zR, 2.8, { x: .5, p: 1.0, a: .66 })], kisi: [[.58, -1.45, .9, .85, 9]], antena: [[-1.06, 3.6, zR - .02, 2]], spion: [1.28, -2.3, 1.94], alat: [1, .5, 1.9], intip: [[1.6, 1.94, .2], [2.6, 1.94, .2]],
  });
  H.pelat('kisi_samping_r', 1, [-1.9, -1.1], [1.36, 1.8], .04, C2); kisi(K, 'kisi_buang', H.x(-1.5, 1.58) + .055, -1.5, 1.58, .7, .34, C2, { bidang: 'samping', s: 1 }); H.tempel('papan_ombak', kotak(2.0, .85, 3, 0, -3.1, 1.6), .035, C2); buritan(H, C2, .9, .84, 2.12); DUA.forEach(([s, sd]) => baling(K, `air${sd}`, s * 1.14, 3.86, .84, .2));
  tong(K, C, C2, { y: .5, z: zR, prof: [[1.05, 0], [1.06, .07], [.92, .32], [.78, .42]], seg: 30, senjata: [{ y: -.8, z: .24, maju: .2, ruas: LARAS.otomatis(.026, 2.2), kal: .03, mantel: { w: .46, h: .3, d: .3, gaya: 'baji' }, koaks: [.16, 0], naik: 1.1 }], lain: (x, y, z) => { tutup(K, 'palkama', [x - .4, y + .1, z + .43], { bundar: true, p: .52, a: .4, cat: C2, anak: 'menara' }); tutup(K, 'palkamb', [x + .4, y + .1, z + .43], { bundar: true, p: .52, a: .4, cat: C2, anak: 'menara' }); bidik(K, 'bidik', x + .36, y - .42, z + .38, .24, .26, .24, C2); } });
  DUA.forEach(([s, sd]) => tabungRudal(K, `rudal_${sd}`, s * 1.0, .75, zR + .52, { jumlah: 2, r: .07, L: 1.1 })); K.add('r_menara_rudal_kaki', gabung(DUA.map(([s]) => kotak(.2, .3, .22, s * .92, .75, zR + .36, .02))), C2);
});
// Ciri: enam roda dengan badan kotak sangat bersih bersisi miring tunggal, kaca depan dua bidang besar, pintu kru di sisi, stasiun senapan kendali jauh, perut V.
aset('panser-angkut-turki-07', { nama: 'Panser angkut roda enam Turki 2007', kelompok: APC, acuan: 'Nurol Ejder 6×6 (tinggi badan)', tahun: 2007, ukuran: [2.69, 7.05, 2.4] }, K => {
  const [C, C2] = [CAT('#6a7256'), CAT('#586045')], ys = [-2.25, .55, 2.05], zR = 2.36;
  const H = laps(K, C, C2, {
    sisi: [[-3.0, .6], [-3.5, 1.02], [-3.46, 1.3], [-2.9, 1.48], [-2.4, 2.2], [-2.15, zR], [3.3, zR], [3.52, 2.05], [3.52, .9], [3.3, .62]], tampang: [[.42, .6], [1.0, .96], [1.26, 1.1], [1.3, 1.24], [.98, zR + .003]], denah: [[1.0, -3.5], [1.3, -2.6], [1.3, 3.4], [1.24, 3.52]], loreng: loreng(-3.5, 3.5, 2.3, ['#8a7a58'], [9]),
    arch: ys.map(y => [y, .67, .82]), roda: rodaM(1.15, ys, .6, .38), kacaDepan: [[-.46, .68, 1.86, .4, -2.65], [.46, .68, 1.86, .4, -2.65]], kacaSisi: [[-1.75, .5, 1.8, .3], [.5, .34, 1.8, .22], [1.4, .34, 1.8, .22], [2.3, .34, 1.8, .22]], pintu: [[-2.05, -1.2, 1.28, 2.1, {}]], lampu: [.92, -3.42, 1.18, .1, 0, true], ekor: [1.08, 1.6], kait: [.5, -3.3, .9, 3.5, .92], palka: [['palkas', [-.46, -1.6, zR], { p: .5, a: .5, per: true }], ...duaPalka(zR, 2.2, { x: .42, p: .8 })], kisi: [[.0, -1.0, 1.1, .5, 6]], antena: [[-.84, 3.2, zR - .02, 2]], spion: [1.16, -2.45, 1.56], alat: [1, -.6, 1.5], radiator: [1.16, 1.0, .18, 5],
  });
  buritan(H, C2, .8, .84, 2.06); stasiun(K, 0, .4, zR, C2, { k: .8 }); asapDua(K, .92, -1.2, zR); DUA.forEach(([s, sd]) => jeriken(K, `jeriken_${sd}`, s * 1.06, 3.58, 1.0, C2, 90));
});
// Ciri: badan delapan roda berdinding rata seperti kotak kontainer tanpa pelat V tergantung, jendela besar di muka dan sisi, menara 30 mm berbadan tinggi dengan empat rudal.
aset('panser-tempur-afrika-16', { nama: 'Panser tempur dinding rata Afrika Selatan 2016', kelompok: APC, acuan: 'Paramount Mbombe 8 (tinggi badan)', tahun: 2016, ukuran: [2.8, 8.0, 2.4] }, K => {
  const [C, C2] = KREM, ys = [-2.7, -1.25, .8, 2.2], zR = 2.4;
  const H = laps(K, C, C2, {
    sisi: [[-3.4, .56], [-3.92, 1.0], [-3.94, 1.44], [-2.95, 1.76], [-2.5, 2.28], [-2.25, zR], [3.8, zR], [3.98, 2.24], [3.98, .9], [3.7, .58]], tampang: [[.8, .56], [1.1, .8], [1.34, 1.02], [1.36, 1.14], [1.36, 2.02], [1.18, zR + .003]], denah: [[1.1, -3.94], [1.36, -3.2], [1.36, 3.98]],
    arch: ys.map(y => [y, .7, .86]), roda: rodaM(1.19, ys, .63, .38), kacaDepan: [[-.54, .72, 2.02, .34, -2.7], [.54, .72, 2.02, .34, -2.7]], kacaSisi: [[-1.95, .5, 1.96, .3], [1.35, .36, 1.92, .22], [2.2, .36, 1.92, .22], [3.05, .36, 1.92, .22]], pintu: [[-2.25, -1.5, 1.34, 2.24]], lampu: [1.06, -3.94, 1.26, .11, 0], ekor: [1.18, 1.8], kait: [.55, -3.84, .9, 3.96, .92], palka: [...depanPalka(zR, -1.85, .56, .52), ...duaPalka(zR, 2.7, { x: .5, p: 1.0 })], kisi: [[-.6, -.95, .8, .9, 9]], antena: [[-1.06, 3.6, zR - .02, 2], [1.06, 3.6, zR - .02, 2]], spion: [1.3, -2.65, 1.84], celah: [[0, -3.7, 1.5, 1.2]], injak: null,
  });
  kisi(K, 'kisi_sisi', -(H.x(-.7, 1.6) + .02), -.75, 1.6, .9, .5, C2, { bidang: 'samping', s: -1, bilah: 8 }); H.pelat('garis_l', -1, [-3.0, 3.8], [1.2, 1.26], .03, C2, 0); H.pelat('garis_r', 1, [-3.0, 3.8], [1.2, 1.26], .03, C2, 0); buritan(H, C2, .96, .84, 2.2);
  menaraSegi(K, { y: .4, z: zR, h: .46, C, C2, cincin: .8, panel: null, dasar: [.8, .95, .95, { hd: .72, cf: .3, hb: .9, cb: .14 }], atas: [.68, .62, .86, { hd: .72, cf: .24, hb: .9, cb: .12 }], senjata: { y: -.62, z: .3, maju: .26, ruas: LARAS.otomatis(.026, 2.2), kal: .03, mantel: { w: .4, h: .4, d: .4 }, koaks: [.16, .04], bahan: SENJATA, naik: 1.0 }, bidikan: [[.4, -.2, .3, .34, .4], [-.36, .3, .24, .24, .3]], asapan: [.78, .5, .2, { jumlah: 4 }] });
  DUA.forEach(([s, sd]) => tabungRudal(K, `rudal_${sd}`, s * .98, .35, zR + .3, { jumlah: 1, baris: 2, r: .085, L: 1.35 }));
});
// Ciri: truk lapis baja empat roda berkabin kaca besar, kap mesin pendek menjulur, badan kotak bertingkat dengan panel dan tangga, stasiun senapan dan detektor bulat di atap.
aset('panser-angkut-prancis-22', { nama: 'Panser angkut roda empat Prancis 2022', kelompok: APC, acuan: 'VBMR-L Serval (tinggi atap)', tahun: 2022, ukuran: [2.53, 6.5, 2.46] }, K => {
  const [C, C2] = NATO, ys = [-1.95, 1.75], zR = 2.46;
  const H = laps(K, C, C2, {
    sisi: [[-2.85, .74], [-3.2, 1.0], [-3.18, 1.46], [-2.3, 1.64], [-1.85, 2.3], [-1.6, zR], [2.95, zR], [3.2, 2.3], [3.22, .96], [2.95, .74]], tampang: [[.44, .74], [1.0, 1.0], [1.18, 1.2], [1.2, 1.5], [1.04, zR + .003]], denah: [[.98, -3.2], [1.2, -2.4], [1.2, 3.22]], loreng: loreng(-3.2, 3.2, 2.6, ['#5f5040', '#2f332c'], [3, 9]),
    arch: ys.map(y => [y, .68, .76]), roda: rodaM(1.07, ys, .61, .37), kacaDepan: [[-.5, .8, 2.0, .46, -2.08], [.5, .8, 2.0, .46, -2.08]], kacaSisi: [[-1.15, .6, 2.02, .4], [.1, .36, 2.02, .26], [1.1, .36, 2.02, .26]], pintu: [[-1.55, -.72, 1.2, 2.34]], radiator: [1.24, 1.1, .26, 6], lampu: [.94, -3.2, 1.3, .1, 0], ekor: [1.02, 1.8], kait: [.5, -3.1, .92, 3.2, .94], palka: [['palkas', [.46, -.95, zR], { p: .5, a: .5 }], ['palkaa', [0, 2.2, zR], { p: .8, a: .9 }]], kisi: [[0, -2.72, 1.0, .4, 5]], antena: [[-.86, 2.9, zR - .02, 2], [.86, 2.9, zR - .02, 2]], spion: [1.08, -1.95, 1.8], peti: [[1.16, .75, 1.44, .14, 1.1, .4], [1.16, 2.8, 1.5, .14, .6, .5]], injak: [-1.7, -.6, 1.14, .22, .9],
  });
  buritan(H, C2, .72, .96, 2.3, false); bemper(K, 'bemper', -3.18, .86, 1.9, .2, C2); stasiun(K, 0, .25, zR, C2, { k: .95 }); asapDua(K, .92, -1.35, zR + .02, { jumlah: 3 }); K.add('detektor', `${bubut([[0, 0], [.06, 0], [.06, .1], [.13, .14], [.13, .24], [.06, .32], [0, .33]], 20)} | move(-.6,1.0,${zR})`, HITAM); rak(K, 'rak_atap', 0, 1.35, zR, 1.5, .7, .18, { isi: null });
});
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-roda-22.mjs', ASET); else daftarkan(ASET);
