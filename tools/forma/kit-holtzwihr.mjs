#!/usr/bin/env node
// Kit episode 044 (Audie Murphy, Holtzwihr 1945). Alat: alat-cerita.mjs. Pakai: node tools/forma/kit-holtzwihr.mjs [kunci…]
// Depan −y, alas z = 0. Api, asap, dan salju turun dibuat di adegan. Tanpa lambang, angka, atau tulisan.
import { pabrikCerita, tulisCerita, gab, potong, pipaH, luwes, hancur, acak, gunung, lembar, pasangM2, sabuk, PELURU, SENJATA_GELAP, KUNINGAN, bubutY as bubutBalik, kotak, silinder, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, KROM, BESI, f, P } from './alat-cerita.mjs';
import { Tank } from './kit-alut-tank-alat.mjs';
import { Kapal } from './kit-alut-laut.mjs';   // hanya karena bisa menyalin dengan skala
import { ASET as TANK2 } from './kit-alut-tank-2.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), RAD = Math.PI / 180, KEL = '044 Audie Murphy';
/** putaran sumbu y dengan arah y apa adanya */
const bubutY = (T, x, y, z, seg) => bubutBalik(T.map(([r, q]) => [r, -q]).reverse(), x, y, z, seg);
const T3 = L => `[${L.map(p => `(${p.map(f).join(',')})`).join(',')}]`;
const SALJU = M('plaster', hex('#e9edf1'), .92), KAYU_GELAP = M('wood', hex('#4b4036'), .95);

/* ================= 1. PENGHANCUR TANK TERBAKAR ================= */
// Bentuk dari stok penghancur-tank-menara-terbuka-42 (M10). Ditambah: M2 rinci di tiang belakang menara (putar + dongak), dua lubang tembus, palka terbuka, ruang mesin menganga, jelaga, peti dan selongsong.
class M10 extends Tank { constructor(k) { super(k, ['#474834', '#3b3b2c']); this.benih = 31; } }
buat('penghancur-tank-terbakar-45', { nama: 'Penghancur tank yang terbakar', kelompok: KEL, acuan: 'M10 dengan senapan mesin M2 di belakang menara, 1945', tahun: 1945, ukuran: [3.05, 6.83, 0], kelas: M10, halus: 26, lukis: { keluarga: 'darat', px: 2048, bagian: {
  lambung: { pola: 'medan', skala: .9, warna2: '#1b1815' }, r_menara_cangkang: { pola: 'medan', skala: .8, warna2: '#1d1a17' }, r_menara_atap: { pola: 'medan', skala: .7, warna2: '#1d1a17' }, bak: { pola: 'medan', skala: .8, warna2: '#241f1a' }, jelaga: { pola: 'medan', skala: .25, warna2: '#3a2f28' }, ruang_mesin: { pola: 'medan', skala: .3, warna2: '#3a2a20' } } } }, K => {
  TANK2['penghancur-tank-menara-terbuka-42'].buat(K);
  K.isi = K.isi.filter(q => !q.nama || !/^(r_menara_mg|tutup_mesin|kisi|alat_)/.test(q.nama));
  // ruang mesin terbuka
  K.lubangi('lambung', kotak(1.36, 1.0, .8, 0, 2.2, 1.62, .05));
  K.add('ruang_mesin', `${kotak(1.44, 1.08, .62, 0, 2.2, 1.28)} | cut(${kotak(1.34, .98, .62, 0, 2.2, 1.34)})`, CAT('#1c1815', .95));
  K.add('mesin', gab([kotak(.5, .86, .26, 0, 2.2, 1.16, .05), ...[-1, 1].flatMap(s => deret(1.88, 2.52, 5).map(y => silinder(.075, .22, s * .2, y, 1.32, 'z', 12))), ...[-1, 1].map(s => pipa([[s * .42, 1.8, 1.2], [s * .48, 2.1, 1.34], [s * .44, 2.6, 1.22]], .05))]), CAT('#38281e', .92, .2));
  K.add('kabel_mesin', gab([luwes([[-.5, 1.85, 1.2], [-.2, 2.0, 1.5], [.1, 2.3, 1.45], [.45, 2.55, 1.2]], .014), luwes([[.5, 1.8, 1.25], [.2, 2.1, 1.52], [-.15, 2.5, 1.4]], .011)]), HITAM);
  [[-1, 40, 1.95], [1, -128, 2.2]].forEach(([s, a, y], i) => K.add('pintu_mesin', `${kotak(.66, .98, .03, .33 * s, 0, 0, .01)} | add(${kotak(.05, .3, .05, .5 * s, 0, .03, .01)}) | rot(0,${a},0) | move(${f(s * .7)},2.2,1.67)`, CAT('#2b271f', .9, .2)));
  // lubang tembus: samping kiri dan hidung
  hancur(K, { kena: /^lambung/, pusat: [-1.28, .55, 1.42], r: .1, arah: [-1, 0, .7], benih: 3, hangus: 4.2, sobek: 9, isi: false, pelat: '#6a625a' });
  hancur(K, { kena: /^(lambung|bak)/, pusat: [.62, -2.3, 1.32], r: .095, arah: [0, -1, .6], benih: 5, hangus: 4, sobek: 8, isi: false, pelat: '#6a625a' });
  // tiang dan ayunan M2: duduk di bibir belakang menara
  const yc = .98, zb = 2.5;
  K.isi.push(...[]);
  K.add('r_menara_tiang_mg', gab([kotak(.34, .1, .22, 0, yc - .03, zb - .06, .02), silinder(.045, .26, 0, yc, zb + .12, 'z', 20), silinder(.06, .05, 0, yc, zb + .03, 'z', 20), ...[-1, 1].map(s => pipa([[s * .14, yc - .03, zb], [0, yc, zb + .18]], .016))]), SENJATA_GELAP);
  K.poros.mgputar = [0, zb + .25, -yc]; K.anak.mgputar = 'menara'; K.gerak.mgputar = ['y', -1.5, 1.5];
  K.add('r_mgputar_garpu', gab([silinder(.05, .06, 0, yc, zb + .27, 'z', 20), kotak(.13, .12, .03, 0, yc, zb + .3, .008), ...[-1, 1].map(s => kotak(.016, .11, .13, s * .055, yc, zb + .36, .005)), silinder(.012, .15, 0, yc, zb + .385, 'x', 12)]), SENJATA_GELAP);
  const zm = zb + .4; pasangM2(K, 'mg', [0, yc + .02, zm], { gerak: ['x', -.6, .35] }); K.anak.mg = 'mgputar'; K.poros.mg = [0, zb + .385, -yc];
  // ayunan peti peluru di kiri senapan + sabuk masuk
  const pt = [-.2, yc + .14, zm - .1];
  K.add('r_mg_wadah', gab([kotak(.17, .33, .012, pt[0], pt[1], pt[2] - .1, .003), kotak(.012, .33, .08, pt[0] - .085, pt[1], pt[2] - .06, .003), kotak(.1, .06, .02, pt[0] + .1, pt[1], pt[2] - .09, .004)]), SENJATA_GELAP);
  K.add('r_mg_peti', `${kotak(.15, .3, .19, ...pt, .008)} | cut(${kotak(.134, .284, .2, pt[0], pt[1], pt[2] + .02)})`, CAT('#4d5136', .75, .2)); K.add('r_mg_tutup_peti', kotak(.15, .012, .3, pt[0], pt[1] + .19, pt[2] + .2, .004, [-28, 0, 0]), CAT('#4d5136', .75, .2));
  sabuk(K, 'r_mg_sabuk', [[-.2, yc + .15, zm - .1], [-.19, yc + .15, zm + .02], [-.16, yc + .15, zm + .065], [-.1, yc + .15, zm + .045], [-.035, yc + .15, zm + .02]]); 
  // peti peluru cadangan dan selongsong berserakan di geladak belakang (tempat berdiri)
  const zd = y => 1.7 - Math.max(0, y - 1.3) * .1216, R = acak(44);
  [[-.98, 1.42, 12], [-.95, 1.8, -8], [.98, 1.5, 84]].forEach(([x, y, a], i) => { const g = `rot(0,0,${a}) | move(${x},${y},${f(zd(y) + .1)})`; K.add('peti_cadangan', i === 1 ? `${kotak(.15, .3, .19, 0, 0, 0, .008)} | cut(${kotak(.134, .284, .2, 0, 0, .02)}) | ${g}` : `${kotak(.15, .3, .19, 0, 0, 0, .008)} | add(${kotak(.156, .306, .016, 0, 0, .095, .004)}) | add(${kotak(.02, .13, .012, 0, 0, .115, .004)}) | ${g}`, CAT('#565a3c', .75, .2)); });
  sabuk(K, 'sabuk_cadangan', [[-.93, 1.75, zd(1.8) + .1], [-.86, 1.76, zd(1.8) + .24], [-.76, 1.74, zd(1.8) + .16], [-.72, 1.62, zd(1.7) + .02], [-.6, 1.55, zd(1.6) + .015], [-.5, 1.6, zd(1.6) + .015]], { rz: 24 });
  const S = [], SR = []; for (let i = 0; i < 230; i++) { const a = R() * 6.28, q = Math.sqrt(R()), x = .35 + Math.cos(a) * q * .75, y = 1.5 + Math.sin(a) * q * .26 + (R() < .25 ? .1 : 0); if (Math.abs(x) > 1.02 || (y > 1.68 && Math.abs(x) < .7)) continue; S.push([x, y, zd(y) + .011 + (R() < .3 ? .018 : 0)]); SR.push([R() < .3 ? R() * 14 : 0, 0, R() * 360]); }
  K.ulang('selongsong_geladak', PELURU.selongsong, S, KUNINGAN, SR);
  K.titik.berdiri = [[0, 1.66, -1.62, Math.PI, 'penembak M2 (geladak mesin di belakang menara)']]; K.titik.kamera = [[.5, 3.35, -2.5, -.2, 2.6, 6], [.35, 3.1, -2.1, .1, 1.7, -1.4]]; K.titik.api = [[0, 1.6, -2.2], [0, 1.9, .1], [-.5, 1.75, 1.2]];
});
buat('selongsong-senapan-berat-45', { nama: 'Selongsong peluru senapan mesin berat', kelompok: KEL, acuan: 'Selongsong 12,7 × 99 mm', tahun: 1945, halus: 36, lukis: { px: 512, bagian: { selongsong: { pola: 'kuning' } } } }, K => { K.titik.poros = [[0, 0, 0]]; K.add('selongsong', bubutY([[0, -.05], [.0095, -.05], [.0102, -.049], [.0102, -.0465], [.0085, -.045], [.0085, -.042], [.0102, -.039], [.0094, .026], [.0072, .034], [.0071, .0495], [.0064, .0495], [.0064, .034], [.0085, .025], [.009, -.036], [0, -.037]], 0, 0, .0102, 36), KUNINGAN); K.add('selongsong_penyulut', bubutY([[0, -.0512], [.0038, -.0512], [.004, -.0508], [.004, -.0495], [0, -.0495]], 0, 0, .0102, 32), CAT('#6d4b2a', .5, .6)); });

/* ================= 2. TELEPON LAPANGAN ================= */
// Acuan: EE-8 dalam tas kulit (± 24 × 9 × 20 cm), gagang TS-9. Bagian: tutup, gagang, engkol.
buat('telepon-lapangan-44', { nama: 'Telepon lapangan tentara', kelompok: KEL, acuan: 'Telepon lapangan EE-8 tas kulit', tahun: 1944, halus: 36, lukis: { px: 2048, bagian: { tas: { pola: 'kulit' }, tutup: { pola: 'kulit' }, r_tutup: { pola: 'kulit' } } } }, K => {
  const KUL = M('leather', hex('#6b4526'), .7), KUL2 = M('leather', hex('#573619'), .75), W = .245, D = .092, H = .185, JAHIT = M('thread', hex('#c9ad7c'), .9);
  K.add('tas', `${kotak(W, D, H, 0, 0, H / 2, .012)} | cut(${kotak(W - .014, D - .014, H, 0, 0, H / 2 + .012, .008)})`, KUL);
  K.add('tas_lis', gab([kotak(W + .006, D + .006, .012, 0, 0, .012, .004), kotak(W + .005, D + .005, .01, 0, 0, H - .008, .003), ...[-1, 1].map(s => kotak(.018, D + .008, H * .96, s * .085, 0, H / 2, .003))]), KUL2);
  K.ulang('jahitan', kotak(.006, .0016, .0016, 0, 0, 0), [-1, 1].flatMap(s => [.02, H - .016].flatMap(z => deret(-.112, .112, 23).map(x => [x, s * (D / 2 + .0035), z]))), JAHIT);
  // tutup terbuka ke belakang, tali pengancing
  K.poros.tutup = [0, H, -D / 2]; K.gerak.tutup = ['x', 0, 1.9];
  K.add('r_tutup_kulit', `${kotak(W + .008, .012, D + .01, 0, D / 2 + .009, H + D / 2, .005)} | add(${kotak(W * .8, .008, .07, 0, D / 2 - .002, H + D + .03, .003, [16, 0, 0])})`, KUL);
  K.add('r_tutup_kancing', gab([-.07, .07].map(x => silinder(.007, .008, x, D / 2 - .01, H + D + .04, 'y', 16))), KUNINGAN); K.ulang('kancing', bola(.006, .005, .006, 0, 0, 0, 12), [-.07, .07].map(x => [x, -D / 2 - .006, H - .05]), KUNINGAN);
  // panel dalam: sekrup jepit kabel, sakelar, rongga gagang
  K.add('panel', kotak(W - .018, D - .018, .01, 0, 0, H - .035, .003), M('plastic', hex('#1b1c1b'), .45)); K.ulang('jepit', `${silinder(.006, .018, 0, 0, .009, 'z', 16)} | add(${silinder(.0085, .008, 0, 0, .017, 'z', 8)})`, [[-.1, .02, H - .03], [-.078, .02, H - .03]], KROM); K.add('sakelar', gab([silinder(.008, .008, .095, .022, H - .027, 'z', 18), kotak(.004, .018, .006, .095, .022, H - .02, .001)]), KROM);
  K.ulang('sekrup', silinder(.0035, .003, 0, 0, 0, 'z', 12), [-.108, .108].flatMap(x => [-.03, .034].map(y => [x, y, H - .029])), KROM);
  // gagang di luar, bersandar di atas tas
  const g = 'r_gagang_', gz = H + .012, BAK = M('plastic', hex('#141515'), .35); K.poros.gagang = [0, gz, .005]; K.gerak.gagang = ['y', -.4, .4];
  K.add(g + 'batang', `loft([${[[-.085, .013, .011], [-.06, .0125, .0105], [0, .0145, .0125], [.06, .0125, .0105], [.085, .013, .011]].map(([q, a, b]) => `(${q},[${lingkar(18, 1, (c, s) => `(${f(c * a)},${f(s * b)})`).join(',')}])`).join(',')}]) | rot(0,90,0) | move(0,-.005,${f(gz + .026)})`, BAK);
  [-1, 1].forEach(s => K.add(g + (s < 0 ? 'telinga' : 'mulut'), `${`revolve([(0,0),(.026,0),(.029,.004),(.029,.016),(.022,.024),(.014,.036),(0,.038)], segs=32)`} | rot(0,${s * 12},0) | move(${f(s * .092)},-.005,${f(gz - .002)})`, BAK));
  K.ulang(g + 'lubang', silinder(.0016, .002, 0, 0, 0, 'z', 8), [-1, 1].flatMap(s => [[0, 0], ...lingkar(6, .008, (a, b) => [a, b]), ...lingkar(12, .015, (a, b) => [a, b])].map(([a, b]) => [s * .092 + a, -.005 + b, gz - .0025 - s * a * .21 * -1])), M('metal', hex('#3b3d3e'), .5)); K.add(g + 'tombol', kotak(.034, .006, .012, 0, -.02, gz + .026, .003), BAK);
  K.add('kabel_gagang', luwes([[.1, -.005, gz + .03], [.135, -.03, gz], [.16, -.06, .09], [.15, -.085, .015], [.09, -.1, .006], [.02, -.085, .008], [-.03, -.07, .02], [-.04, -.052, .1], [-.03, -.035, H - .01], [-.02, 0, H - .028]], .0036, .012), M('rubber', hex('#1f1c18'), .85));
  // engkol di sisi kanan, tali bahu
  K.poros.engkol = [W / 2, .12, 0]; K.gerak.engkol = ['x', 0, 99]; K.add('r_engkol_', gab([silinder(.009, .014, W / 2 + .009, 0, .12, 'x', 20), kotak(.005, .012, .05, W / 2 + .017, 0, .14, .002), silinder(.0065, .026, W / 2 + .032, 0, .16, 'x', 16)]), CAT('#2d2e2e', .4, .6));
  K.add('tali_bahu', `sheet([${[[-.1255, .135, 0], [-.131, .158, 0], [-.142, .165, 0], [-.152, .15, 0], [-.158, .11, .002], [-.163, .05, .006], [-.176, .014, .01], [-.21, .004, .018], [-.27, .0035, .035], [-.34, .006, .05], [-.41, .0035, .06], [-.47, .0035, .064]].map(([x, z, y]) => T3([[x, y - .011, z], [x, y + .011, z]])).join(',')}], t=.0026)`, KUL2);
  K.add('tali_gesper', gab([`${kotak(.022, .03, .004, -.468, .064, .006, .002)} | cut(${kotak(.013, .021, .02, -.468, .064, .006)})`, ...[-1, 1].map(s => `${kotak(.004, .026, .026, s * .1255, 0, .135, .004)} | cut(${silinder(.007, .02, s * .1255, 0, .14, 'x', 16)})`)]), KUNINGAN);
  K.add('kabel_lapangan', luwes([[-.1, .02, H - .015], [-.13, .03, H + .02], [-.17, .0, .1], [-.2, -.05, .005], [-.27, -.02, .004], [-.36, .06, .004]], .0022, .015), M('rubber', hex('#24221d'), .9));
});

/* ================= 3. LADANG SALJU ================= */
// Kendaraan terbakar di titik nol menghadap −y (arah lawan); tepi hutan di belakangnya. Bentuk umum, bukan peta lokasi. Pohon dipasang adegan dari titik.tanam.
const LX = 170, Y0 = -330, Y1 = 90, h = (x, y) => { const d = Math.hypot(x, y); return Math.min(1, d / 16) * (.9 * gunung(x / 55, y / 55, 3, 5) + .16 * gunung(x / 7, y / 7, 2, 8)) + 1.2 * Math.max(0, (-y - 90) / 240) ** 2 + (Math.abs(x + 24 + 9 * gunung(y / 40, 2, 2, 3)) < 1.6 && y > -200 ? -.45 : 0); };
buat('ladang-salju-tepi-hutan', { nama: 'Ladang salju di tepi hutan', kelompok: KEL, acuan: 'Ladang dekat Holtzwihr, Alsace, Januari 1945 (bentuk umum)', tahun: 1945, halus: 0, buka: [], longgar: true, lukis: { besar: true, px: 2048, lumpur: 0, bagian: { salju: { pola: 'medan', skala: 9, warna2: '#cfd8e0' }, r_jejak: { pola: 'medan', skala: .8, warna2: '#6b6458' }, tanah: { pola: 'medan', skala: 1.2, warna2: '#5b4d3c' }, atap: { pola: 'medan', skala: 3, warna2: '#cdd6de' } } } }, K => {
  // petak rapat di dekat kamera, renggang jauh
  const q = u => { const t = u * 2 - 1; return Math.sign(t) * (Math.abs(t) * .35 + .65 * Math.abs(t) ** 2.2) * LX; }, r = v => { const t = v * 2 - 1; return t < 0 ? -(Math.abs(t) * .28 + .72 * Math.abs(t) ** 2.1) * -Y0 : (t * .5 + .5 * t * t) * Y1; };
  K.add('salju', lembar(130, 150, (u, v) => { const x = q(u), y = r(v); return [x, y, h(x, y)]; }, .5), SALJU);
  // rumput kering dan bongkah tanah menyembul
  const R = acak(12), dekat = n => deret(0, 1, n).map(() => { const a = R() * 6.28, d = 5 + 75 * R() ** 1.5, x = Math.cos(a) * d, y = Math.sin(a) * d * (Math.sin(a) > 0 ? .8 : 1.5); return [x, y, h(x, y)]; }), acakP = L => L.map(() => [0, 0, R() * 360]);
  let L = dekat(170); K.ulang('rumput', gab(deret(0, 300, 6).map((a, i) => `cone(.011,.002,${f(.3 + .05 * i)},segs=4) | rot(${12 + 5 * i},0,${a}) | move(0,0,${f(.12 + .02 * i)})`)), L, M('grass', hex('#8d7a50'), .95), acakP(L));
  L = dekat(80); K.ulang('tanah_bongkah', `icosphere(.13,subdiv=1) | deform("noise",amount=.05,scale=9,octaves=2,seed=3) | scale(1.5,1,.55)`, L, M('soil', hex('#4b3f32'), .95), acakP(L));
  // tanggul parit + tiang pagar dan kawat rebah
  const pg = deret(-10, -150, 24).map((y, i) => [31 + 7 * gunung(y / 50, 7, 2, 5), y, i]); K.ulang('tiang_pagar', `loft([(0,[(.055,0),(.01,.06),(-.05,.03),(-.045,-.04),(.02,-.055)]),(1.2,[(.045,0),(.01,.05),(-.04,.03),(-.04,-.035),(.02,-.045)])])`, pg.map(([x, y]) => [x, y, h(x, y) - .15]), KAYU_GELAP, pg.map(() => [R() * 16 - 8, R() * 16 - 8, R() * 360])); K.ulang('tiang_salju', bola(.075, .075, .05, 0, 0, 0, 8), pg.map(([x, y]) => [x, y, h(x, y) + 1.05]), SALJU);
  [.45, .85].forEach(z => K.add('kawat_pagar', pipa(pg.flatMap(([x, y], i) => i < pg.length - 1 ? [[x, y, h(x, y) + z - .1], [(x + pg[i + 1][0]) / 2, (y + pg[i + 1][1]) / 2, h(x, y) + z - .22]] : [[x, y, h(x, y) + z - .1]]), .006), BESI));
  // jejak rantai enam tank: melengkung menjauhi kendaraan terbakar (bagian yang bisa dimunculkan)
  [[-62, -1], [-38, -1], [-17, -1], [16, 1], [40, 1], [66, 1]].forEach(([x0, s], i) => {
    const jalur = deret(0, 1, 60).map(t => { const y = -300 + t * (255 - 14 * (i % 3)), k = Math.max(0, (t - .42) / .58); return [x0 * (.75 + .25 * t) + s * (34 - 4 * i % 9) * k * k + 1.5 * gunung(y / 40, i, 2, i), y]; });
    [-1.25, 1.25].forEach((o, j) => { const g = jalur.map(([x, y], n) => { const [a, b] = [jalur[Math.max(0, n - 1)], jalur[Math.min(59, n + 1)]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / d, ny = -(b[0] - a[0]) / d; return [-.34, .34].map(w => { const X = x + nx * (o + w), Y = y + ny * (o + w); return [X, Y, h(X, Y) + .34]; }); }); K.add(`r_jejak${i + 1}_rantai${j}`, `sheet([${g.map(T3).join(',')}], t=.1)`, M('soil', hex('#8b8072'), .95)); });
    K.poros['jejak' + (i + 1)] = [0, 0, 0];
  });
  // desa di kejauhan: atap bersalju dan menara gereja (siluet)
  const RD = acak(9), rumah = deret(0, 1, 15).map((_, i) => [-70 + i * 9.6 + RD() * 5, -296 - RD() * 26, RD() * 50 - 25, .8 + .5 * RD()]); 
  rumah.forEach(([x, y, a, k]) => { const z = h(x, y) - .3; K.add('dinding_desa', `${kotak(7 * k, 9 * k, 4.6 * k, 0, 0, 2.3 * k)} | rot(0,0,${f(a)}) | move(${f(x)},${f(y)},${f(z)})`, M('plaster', hex(RD() < .5 ? '#a79a84' : '#8c8376'), .95)); K.add('atap_desa', `extrude2d([(${f(-4.1 * k)},0),(${f(4.1 * k)},0),(0,${f(4.2 * k)})], z0=${f(-5 * k)}, z1=${f(5 * k)}) | rot(90,0,0) | rot(0,0,${f(a)}) | move(${f(x)},${f(y)},${f(z + 4.5 * k)})`, SALJU); K.add('cerobong_desa', `${kotak(.7, .7, 2, 1.6 * k, 2 * k, 7.6 * k)} | rot(0,0,${f(a)}) | move(${f(x)},${f(y)},${f(z)})`, M('brick', hex('#6d4f42'), .95)); });
  { const x = 8, y = -312, z = h(x, y) - .3; K.add('gereja', gab([kotak(6, 6, 17, x, y, z + 8.5), kotak(9, 16, 8, x, y - 10, z + 4)]), M('plaster', hex('#a2967f'), .95)); K.add('gereja_atap', gab([`cone(4.6,.12,12,segs=4) | rot(0,0,45) | move(${x},${y},${f(z + 23)})`, `extrude2d([(-5.2,0),(5.2,0),(0,5)], z0=-8.6, z1=8.6) | rot(90,0,0) | move(${x},${y - 10},${f(z + 8)})`]), M('stone', hex('#4c5258'), .9)); K.ulang('jendela_gereja', kotak(1.1, .2, 2.4, 0, 0, 0), [[x, y + 3.02, z + 13.4], [x - 1.4, y + 3.02, z + 8], [x + 1.4, y + 3.02, z + 8]], HITAM); }
  // letak pohon: tepi hutan di belakang, beberapa di sayap
  const e = L => L.map(([x, y, k]) => [+x.toFixed(1), +(h(x, y) - .1).toFixed(2), +(-y).toFixed(1), Math.round(R() * 360), +k.toFixed(2)]), hutan = (n, a, b) => deret(0, 1, n).map((_, i) => { const x = -LX * .85 + (i + R()) * 1.7 * LX / n, y = a + (b - a) * R() + 6 * gunung(x / 24, 3, 2, 4); return [x, y, .8 + .45 * R()]; }).filter(([x, y]) => Math.hypot(x, y) > 9), sayap = n => deret(0, 1, n).map((_, i) => { const s = i % 2 ? 1 : -1; return [s * (110 + 50 * R()), 20 - 300 * R(), .8 + .5 * R()]; });
  K.titik.tanam = { 'pohon-gundul-salju': e([...hutan(70, 20, 80), ...sayap(24)]), 'cemara-salju': e([...hutan(64, 26, 86), ...sayap(30)]) };
  K.titik.berdiri = [[0, 1.7, -1.6, Math.PI]]; K.titik.kamera = [[.6, 3.6, -3, -1, .5, 90], [60, 70, 60, 0, 0, 90]];
});
buat('kawah-salju-45', { nama: 'Bekas ledakan di salju', kelompok: KEL, acuan: 'Kawah peluru artileri 105 mm di tanah bersalju (umum)', tahun: 1945, kelas: Kapal, halus: 0, buka: [], longgar: true, lukis: { besar: true, px: 1024, lumpur: 0, bagian: { kawah: { pola: 'medan', skala: .8, warna2: '#241d17' }, cipratan: { pola: 'medan', skala: .6, warna2: '#8b8276' } } } }, K => {
  // duduk di atas salju: bibir tanah terangkat, dasar gelap, lalu cipratan tipis bertepi lidah tidak beraturan
  const R = acak(3), z = d => d < 1.15 ? .05 + .36 * (d / 1.15) ** 2.4 : .41 * Math.max(0, 1 - (d - 1.15) / .95) ** 1.3 + .03, sudut = u => [Math.cos(u * Math.PI * 2), Math.sin(u * Math.PI * 2)];
  K.add('kawah', lembar(61, 16, (u, v) => { const [c, s] = sudut(u), t = .02 + 2.08 * v, d = t * (1 + .16 * gunung(c * 1.7, s * 1.7, 3, 6) * v); return [c * d, s * d, z(t) + .13 * gunung(c * d * 1.6, s * d * 1.6, 3, 2) * Math.min(1, v * 1.4)]; }, .05), M('soil', hex('#3a3027'), .96));
  K.add('kawah_dasar', lembar(49, 9, (u, v) => { const [c, s] = sudut(u), t = .02 + (.86 + .14 * gunung(c * 2.4, s * 2.4, 3, 11)) * v, d = t * (1 + .16 * gunung(c * 1.7, s * 1.7, 3, 6) * t / 2.1); return [c * d, s * d, z(t) + .13 * gunung(c * d * 1.6, s * d * 1.6, 3, 2) * Math.min(1, t / 2.1 * 1.4) + .028 - (v > .99 ? .03 : 0)]; }, .02), M('soil', hex('#15100c'), .97));
  K.add('cipratan', lembar(121, 6, (u, v) => { const [c, s] = sudut(u), l = 2.7 + 1.0 * gunung(c * 1.4, s * 1.4, 2, 9) + 1.7 * Math.max(0, gunung(c * 6.5, s * 6.5, 2, 4)) ** 1.2, d = 1.5 + (l - 1.5) * v; return [c * d, s * d, .03 * (1 - v) + .012]; }, .012), M('soil', hex('#6e6152'), .96));
  const L = deret(0, 1, 90).map(() => { const a = R() * 6.28, d = 1 + 4 * R() ** 1.4; return [Math.cos(a) * d, Math.sin(a) * d, d < 2 ? .22 : .025]; }); K.ulangSkala('gumpal', `icosphere(.06,subdiv=1) | deform("noise",amount=.03,scale=14,octaves=2,seed=5) | scale(1.3,1,.7)`, L, M('soil', hex('#3d3228'), .96), L.map(() => [R() * 360, R() * 90, 0]), L.map(() => { const q = .35 + 1.3 * R() ** 2; return [q, q, q]; }));
});

/* ================= 4. POHON MUSIM DINGIN ================= */
const DINGIN = { besar: true, px: 1024, lumpur: 0, bagian: { salju: { pola: 'medan', skala: .5, warna2: '#d3dce4' }, r_salju: { pola: 'medan', skala: .5, warna2: '#d3dce4' }, jarum_hijau: { pola: 'tajuk', skala: .5, warna2: '#4b6045' } } };
buat('pohon-gundul-salju', { nama: 'Pohon gundul bersalju', kelompok: KEL, acuan: 'Pohon daun lebar musim dingin (umum)', tahun: 1945, halus: 20, longgar: true, buka: [], lukis: DINGIN }, K => {
  const R = acak(77), ruas = [[], [], []], salju = [], N = v => { const d = Math.hypot(...v); return v.map(q => q / d); };
  const cabang = (p, v, l, r, k) => { const n = 5, L = [p]; let a = p, w = v; for (let i = 1; i <= n; i++) { w = N([w[0] * (k ? 1 : .6) + (R() - .5) * (k ? .34 : .13), w[1] * (k ? 1 : .6) + (R() - .5) * (k ? .34 : .13), w[2] + (k ? .09 : 0) + (R() - .5) * .16]); a = a.map((q, j) => q + w[j] * l / n); L.push(a); if (k < 3 && i > (k ? 1 : 1)) for (let c = 0; c < (k === 0 ? (i > 2 ? 3 : 2) : k === 1 ? 2 : 1); c++) { const g = R() * 6.28, s = .75 + .35 * R(), d = N([w[0] * .55 + Math.cos(g) * s, w[1] * .55 + Math.sin(g) * s, w[2] * .55 + .28 * R()]); if (k < 2 || R() < .8) cabang(a, d, l * (.5 + .14 * R()) * (k ? .95 : .8), r * (1 - .13 * i) * .42, k + 1); } }
    if (k) ruas[Math.min(2, k - 1)].push([L, r]); if (k && k < 3 && Math.abs(w[2]) < .75) salju.push([L.slice(1, 5).map(q => [q[0], q[1], q[2] + r * .75]), r]); if (!k) return L; };
  const L = cabang([0, 0, 0], [0, 0, 1], 11.5, .24, 0);
  K.add('batang', `loft([${L.map(([x, y, z], i) => `(${f(z)},[${lingkar(12, 1, (c, s, t, j) => { const q = (i ? .23 * (1 - .15 * i) : .36) * (1 + .1 * Math.sin((j ?? 0) * 2.1 + i)); return `(${f(x + c * q)},${f(y + s * q)})`; }).join(',')}])`).join(',')}])`, M('wood', hex('#4d443b'), .95));
  ruas.forEach((A, i) => A.length && K.add('dahan' + i, `[${A.map(([l, r]) => `tube(${T3(i ? [l[0], l[2], l[5]] : l)}, r=${f(Math.max(.011, r * .8))}, segs=${[6, 4, 3][i]})`).join(',')}]`, M('wood', hex(i ? '#5a5047' : '#51483e'), .95)));
  K.add('salju_dahan', `[${salju.map(([l, r]) => `tube(${T3(l)}, r=${f(Math.max(.014, r * .62))}, segs=4)`).join(',')}]`, SALJU); K.add('salju_kaki', `icosphere(.9,subdiv=2) | deform("noise",amount=.12,scale=2,octaves=2,seed=2) | scale(1,1,.22)`, SALJU);
});
buat('cemara-salju', { nama: 'Cemara bersalju', kelompok: KEL, acuan: 'Cemara hutan Alsace (umum)', kelas: Kapal, tahun: 1945, halus: 20, longgar: true, buka: [], lukis: DINGIN }, K => {
  const R = acak(21), H = 13, L = [], Rt = [], Sk = [];
  K.add('batang', `cone(.2,.03,${H - .2},segs=10) | move(0,0,${H / 2 - .1})`, M('wood', hex('#4a3d32'), .95));
  for (let i = 0; i < 21; i++) { const t = i / 20, z = 1.3 + (H - 1.9) * t, l = 3.25 * (1 - t) ** .85 + .22, n = Math.round(6 + 5 * (1 - t)); for (let k = 0; k < n; k++) { const a = k * 360 / n + i * 47 + R() * 16; L.push([0, 0, z + R() * .25]); Rt.push([0, 9 + 13 * (1 - t) + R() * 9, a]); { const q = l * (.86 + .28 * R()); Sk.push([q, q, q]); } } }
  // satu dahan: tulang + jumbai menyirip yang melengkung turun, panjang 1 m ke +x
  const sirip = (o, w, dz) => `sheet([${deret(0, 1, 9).map((u, i) => { const b = w * (i === 0 ? .25 : (1 - u) ** .7 * .9 + .06) * (i % 2 ? 1 : .62), z = dz - .16 * u * u; return T3([[u, -b, z - b * .34], [u + .02, 0, z + o], [u, b, z - b * .34]]); }).join(',')}], t=.016)`;
  K.ulangSkala('jarum_hijau', sirip(.012, .3, 0), L, M('leather', hex('#2b3b2a'), .92), Rt, Sk); K.ulangSkala('salju_dahan', sirip(.016, .22, .028), L, SALJU, Rt, Sk);
  K.add('puncak', `cone(.12,.01,.9,segs=7) | move(0,0,${H})`, M('leather', hex('#2b3b2a'), .92));
});

/* ================= 5. BIOSKOP 1955 ================= */
// Layar di −y, penonton duduk menghadap −y. r_layar_gambar = bidang yang ditempeli gambar adegan; tirai bisa digeser.
buat('bioskop-layar-55', { nama: 'Ruang bioskop 1955', kelompok: KEL, acuan: 'Bioskop satu layar tahun 1950-an (umum)', tahun: 1955, halus: 24, buka: [], longgar: true, lukis: { besar: true, px: 2048, lumpur: 0, bagian: { r_tirai: { pola: 'beludru' }, kursi_empuk: { pola: 'beludru' }, pelmet: { pola: 'beludru' }, dinding: { pola: 'plester' }, r_layar: { pola: 'polos' }, lantai: { pola: 'beludru' } } } }, K => {
  const W = 17, Dp = 19, z = y => .06 * Math.max(0, y + 5) + .008 * Math.max(0, y + 2) ** 2, MERAH = M('fabric', hex('#7d1a1d'), .92), EMAS = M('brass', hex('#b58a3e'), .4, .7), DIN = M('plaster', hex('#6d3b32'), .92), GEL = M('wood', hex('#3a2219'), .6);
  K.add('lantai', lembar(12, 40, (u, v) => { const y = -10.7 + (Dp + 3.7) * v; return [(u - .5) * W, y, z(y)]; }, .15), M('fabric', hex('#4a1c1e'), .95));
  K.add('dinding_depan', `${kotak(W, .4, 9, 0, -10.6, 4.5)} | cut(${kotak(12.6, 2, 6.3, 0, -10.4, 4.5)})`, DIN); K.add('dinding_belakang_layar', kotak(W, .2, 9, 0, -12.6, 4.5), HITAM);
  [-1, 1].forEach(s => { K.add('dinding', kotak(.3, Dp + 5, 9, s * (W / 2 + .15), -.6, 4.5), DIN); K.add('dinding_lis', gab([kotak(.1, Dp + 2, .16, s * (W / 2 - .05), .4, 1.5, .02), kotak(.12, Dp + 2, .3, s * (W / 2 - .05), .4, 8.2, .04), ...deret(-8, 9, 6).map(y => kotak(.16, .5, 7, s * (W / 2 - .08), y, 4.9, .05))]), M('plaster', hex('#8d6a48'), .85));
    deret(-6.3, 7.3, 5).forEach(y => { K.add('lampu_dinding', `revolve([(0,0),(.06,0),(.2,.34),(.22,.36),(.2,.38),(.04,.06),(0,.06)], segs=24) | scale(.7,1,1) | move(${f(s * (W / 2 - .2))},${f(y)},3.6)`, EMAS); K.add('lampu_cahaya', bola(.09, .12, .05, s * (W / 2 - .2), y, 3.95, 16), M('skyglass', hex('#ffdf9e'), .3)); }); });
  // bingkai panggung bertingkat dan panggung
  [0, 1, 2].forEach(i => K.add('bingkai', `${kotak(13.1 + i * .5, .16, 6.8 + i * .5, 0, -10.34 + i * .1, 4.5, .04)} | cut(${kotak(12.6 + i * .5, 1, 6.3 + i * .5, 0, -10.3, 4.5)})`, i % 2 ? M('plaster', hex('#8d6a48'), .85) : EMAS));
  K.add('panggung', `extrude2d([(-7.6,-10.4),(7.6,-10.4),(6.6,-8.7),(3.4,-8.1),(-3.4,-8.1),(-6.6,-8.7)], z0=0, z1=1.1)`, GEL); K.add('panggung_lis', pipa([[-7.6, -10.4, 1.1], [-6.6, -8.7, 1.1], [-3.4, -8.1, 1.1], [3.4, -8.1, 1.1], [6.6, -8.7, 1.1], [7.6, -10.4, 1.1]], .06), EMAS);
  K.add('layar_tepi', `${kotak(10.4, .08, 6.0, 0, -11.52, 4.55)} | cut(${kotak(10, 1, 5.63, 0, -11.5, 4.55)})`, HITAM); K.add('r_layar_gambar', kotak(10.02, .02, 5.65, 0, -11.56, 4.55), M('paint', hex('#e8e6de'), .8)); K.poros.layar = [0, 4.55, 11.55];
  // tirai: lipatan bergelombang
  const lipat = (x0, x1, n, y, za, zb) => `sheet([${deret(0, 1, 7).map(v => T3(deret(0, 1, n * 4 + 1).map(u => [x0 + (x1 - x0) * u, y + .2 * Math.sin(u * n * 6.283) * (1 + .5 * (1 - v)), za + (zb - za) * v]))).join(',')}], t=.03)`;
  [[-1, 'kiri'], [1, 'kanan']].forEach(([s, n]) => { K.add(`r_tirai${n}_kain`, lipat(s * 6.6, s * 4.85, 8, -11.0, 1.15, 7.7), MERAH); K.poros['tirai' + n] = [0, 0, 0]; K.gerak['tirai' + n] = ['px', s < 0 ? 0 : -4.8, s < 0 ? 4.8 : 0]; });
  K.add('pelmet', lipat(-6.6, 6.6, 34, -10.75, 6.95, 7.75), MERAH); K.add('pelmet_rumbai', pipa(deret(-6.5, 6.5, 40).map(x => [x, -10.6, 6.95]), .05), EMAS);
  K.add('r_plafon_', gab([kotak(W + .6, Dp + 5, .2, 0, -.6, 9.1), ...[-6, -1, 4].map(y => kotak(W, .5, .3, 0, y, 8.9, .05))]), M('plaster', hex('#4a2c28'), .92)); K.poros.plafon = [0, 0, 0];   // sembunyikan bila kamera dari atas
  // deret kursi dengan lorong tengah
  const LK = [], sela = .58; for (let b = 0; b < 9; b++) { const y = -4.2 + b * 1.02; for (let i = 0; i < 22; i++) { const x = (i - 10.5) * sela + (i < 11 ? -.65 : .65); LK.push([x, y, z(y)]); } }
  K.ulang('kursi_empuk', gab([`${kotak(.5, .11, .62, 0, .27, .74, .05, [-9, 0, 0])}`, `${kotak(.49, .46, .13, 0, 0, .43, .05, [4, 0, 0])}`]), LK, MERAH); K.ulang('kursi_punggung', kotak(.52, .03, .66, 0, .345, .73, .02, [-9, 0, 0]), LK, GEL);
  K.ulang('kursi_kaki', gab([kotak(.045, .4, .06, -.285, .08, .63, .02), kotak(.04, .3, .6, -.285, .12, .31, .015), kotak(.05, .42, .03, -.285, .1, .015, .01)]), [...LK, ...LK.filter((_, i) => i % 11 === 10).map(([x, y, q]) => [x + .57, y, q])], CAT('#2a2422', .5, .4));
  K.titik.duduk = LK.map(([x, y, q]) => [+x.toFixed(2), +(q + .5).toFixed(2), +(-y).toFixed(2), Math.PI]); K.titik.kamera = [[0, 2.6, -5.6, 0, 4, 11.5], [2.4, 1.7, -3.4, 0, 4.3, 11.5]]; K.titik.proyektor = [[0, 6.6, -9.6]];
});
buat('proyektor-film-55', { nama: 'Proyektor film bioskop', kelompok: KEL, acuan: 'Proyektor 35 mm lampu busur 1950-an (bentuk umum)', tahun: 1955, halus: 32, lukis: { px: 2048 } }, K => {
  const HIJ = CAT('#3c4a44', .45, .3), HIT = CAT('#1f2121', .4, .4), PUT = CAT('#8c9092', .3, .8);   // lensa ke −y
  K.add('kaki', gab([kotak(.62, .95, .07, 0, .1, .035, .03), `loft([(.07,[(-.2,-.2),(.2,-.2),(.2,.36),(-.2,.36)]),(.8,[(-.13,-.14),(.13,-.14),(.13,.2),(-.13,.2)])])`, kotak(.34, 1.2, .08, 0, .2, .85, .02)]), HIJ); K.ulang('kaki_baut', silinder(.022, .03, 0, 0, 0, 'z', 6), [-.26, .26].flatMap(x => [-.32, .52].map(y => [x, y, .085])), PUT);
  // rumah lampu dengan cerobong, pintu, kisi
  K.add('lampu', `${kotak(.4, .74, .5, 0, .5, 1.2, .06)}`, HIJ); K.add('lampu_atap', `${kotak(.3, .62, .1, 0, .5, 1.49, .04)} | add(${silinder(.085, .34, 0, .56, 1.68, 'z', 24)}) | add(${silinder(.12, .05, 0, .56, 1.86, 'z', 24)})`, HIT);
  K.add('lampu_pintu', gab([kotak(.02, .5, .36, .205, .5, 1.2, .012), kotak(.02, .5, .36, -.205, .5, 1.2, .012)]), HIT); K.add('lampu_gagang', gab([-1, 1].map(s => pipa([[s * .215, .3, 1.12], [s * .25, .3, 1.14], [s * .25, .3, 1.28], [s * .215, .3, 1.3]], .009))), PUT); K.ulang('lampu_kisi', kotak(.006, .2, .012, 0, 0, 0), [-1, 1].flatMap(s => deret(1.09, 1.3, 7).map(z => [s * .218, .58, z])), PUT); K.add('lampu_intip', gab([-1, 1].map(s => silinder(.03, .012, s * .22, .38, 1.36, 'x', 20))), M('glass', hex('#7a3b1c'), .2, .2));
  K.add('lampu_corong', bubutY([[0, -.12], [.075, -.12], [.13, .02], [.13, .1], [0, .1]], 0, .06, 1.2, 28), HIT);
  // kepala proyektor: kotak mekanik, pintu kaca, lensa
  K.add('kepala', `${kotak(.2, .36, .52, 0, -.24, 1.2, .025)}`, HIT); K.add('kepala_pintu', `${kotak(.016, .3, .44, .107, -.24, 1.2, .01)} | cut(${kotak(.1, .2, .2, .107, -.24, 1.27, .01)})`, HIJ); K.add('kepala_kaca', kotak(.006, .2, .2, .106, -.24, 1.27), M('glass', hex('#3f4b4c'), .08, .3));
  K.add('lensa', bubutY([[.03, -.3], [.052, -.3], [.056, -.27], [.056, -.12], [.066, -.115], [.066, -.05], [.05, -.045], [.05, .02], [0, .02], [0, -.27], [.03, -.28]], 0, -.42, 1.2, 36), PUT); K.add('lensa_kaca', silinder(.031, .008, 0, -.69, 1.2, 'y', 30), M('glass', hex('#6f86a8'), .05, .5));
  K.ulang('roda_gigi', `${silinder(.024, .03, 0, 0, 0, 'x', 20)} | add([${deret(0, 345, 16).map(a => `box(.004,.006,.006) | move(0,0,.026) | rot(${a},0,0)`).join(',')}])`, [[.13, -.24, 1.4], [.13, -.24, 1.02]], PUT); K.add('tombol', gab([silinder(.03, .04, .13, -.36, 1.02, 'x', 18), silinder(.045, .03, .13, -.1, 1.02, 'x', 24)]), HIT);
  // lengan dan dua gulungan berputar; pita film
  K.add('lengan', gab([pipa([[0, -.24, 1.45], [0, -.2, 1.75], [0, -.1, 1.98]], .028), pipa([[0, -.2, .95], [0, -.42, .78], [0, -.5, .6]], .028)]), HIT);
  const gulung = (id, y, z, r, isi) => { K.poros[id] = [.13, z, -y]; K.gerak[id] = ['x', 0, 99]; const c = s => `${silinder(r, .004, .13 + s * .024, y, z, 'x', 56)} | cut([${deret(0, 300, 6).map(a => `cyl(${f(r * .22)},.2,segs=24,axis=x) | move(${f(.13 + s * .024)},0,${f(r * .62)}) | rot(${a},0,0)`).join(',')}] | move(0,${f(y)},${f(z)}))`; K.add(`r_${id}_piring`, `[${c(-1)},${c(1)}]`, PUT); K.add(`r_${id}_film`, `${silinder(isi, .036, .13, y, z, 'x', 48)} | cut(${silinder(.045, .1, .13, y, z, 'x', 28)})`, M('plastic', hex('#1a1512'), .25)); K.add(`r_${id}_as`, gab([silinder(.03, .06, .13, y, z, 'x', 24), silinder(.012, .16, .1, y, z, 'x', 14)]), HIT); };
  gulung('rol1', -.1, 2.02, .3, .24); gulung('rol2', -.52, .56, .3, .15);
  const pita = L => `sheet([${L.map(([y, z]) => T3([[.1125, y, z], [.1475, y, z]])).join(',')}], t=.0012)`; K.add('pita', `[${pita([[-.33, 1.94], [-.3, 1.7], [-.268, 1.42], [-.262, 1.385]])},${pita([[-.264, 1.03], [-.29, .9], [-.42, .72], [-.52, .705]])}]`, M('plastic', hex('#2a201a'), .25));
  K.add('kabel', luwes([[.1, .86, 1.0], [.2, .98, .7], [.16, 1.0, .2], [.3, 1.06, .012], [.5, 1.2, .012]], .01), HITAM); K.titik.cahaya = [[0, 1.2, .72]];
});

/* ================= SET FILM 1955 DAN PITA PELURU (naskah urgensi) ================= */
const ABU_K = CAT('#4b5054', .55, .25), ABU_T = CAT('#24272a', .5, .2), KRM = CAT('#a9adb0', .3, .85), KYU = M('wood', hex('#a67c4e'), .7);
/** kaki tiga kayu: puncak di z, jangkauan r */
const kakiTiga = (K, z, r, awal = 'kaki') => { const A3 = [90, 210, 330].map(a => [Math.cos(a / 57.2958), Math.sin(a / 57.2958)]); K.add(awal + '_puncak', bubut0([[0, z - .07], [.075, z - .07], [.1, z - .05], [.1, z], [0, z]]), ABU_T); K.add(awal + '_batang', gab(A3.flatMap(([c, s]) => [-1, 1].map(t => pipa([[c * .08 - s * t * .04, s * .08 + c * t * .04, z - .05], [c * r * .62 - s * t * .025, s * r * .62 + c * t * .025, z * .4]], .014)))), KYU); K.add(awal + '_bawah', gab(A3.map(([c, s]) => pipa([[c * r * .45, s * r * .45, z * .57], [c * r, s * r, .03]], .015))), KYU); K.add(awal + '_jepit', gab(A3.map(([c, s]) => `${kotak(.05, .09, .05, 0, 0, 0, .008)} | rot(0,0,${f(Math.atan2(s, c) * 57.2958)}) | move(${f(c * r * .62)},${f(s * r * .62)},${f(z * .4)})`)), KRM); K.add(awal + '_paku', gab(A3.map(([c, s]) => `cone(.004,.014,.06,segs=12) | move(${f(c * r)},${f(s * r)},.03)`)), KRM); };
const bubut0 = (T, seg = 36) => `revolve([${T.map(([r, z]) => `(${f(r)},${f(z)})`).join(',')}], segs=${seg})`;
buat('kamera-film-55', { nama: 'Kamera film di kaki tiga', kelompok: KEL, acuan: 'Kamera studio 35 mm 1950-an (bentuk umum, tanpa merek)', tahun: 1955, halus: 32, buka: [], lukis: { px: 2048, bagian: { kaki_batang: { pola: 'kayu' }, kaki_bawah: { pola: 'kayu' } } } }, K => {
  const z = 1.36; kakiTiga(K, 1.18, .62); K.poros.putar = [0, 1.18, 0]; K.gerak.putar = ['y', -3.1, 3.1]; K.poros.dongak = [0, z - .06, 0]; K.gerak.dongak = ['x', -.5, .5]; K.anak.dongak = 'putar';
  K.add('r_putar_alas', bubut0([[0, 1.18], [.105, 1.18], [.105, 1.215], [.07, 1.235], [0, 1.235]]), ABU_K); K.add('r_putar_pipi', gab([-1, 1].map(s => kotak(.02, .13, .12, s * .075, 0, 1.275, .008))), ABU_K); K.add('r_putar_poros', silinder(.02, .2, 0, 0, z - .06, 'x', 24), KRM);
  const G = 'r_dongak_'; K.add(G + 'dudukan', kotak(.12, .3, .03, 0, 0, z - .025, .006), ABU_K); K.add(G + 'badan', `${kotak(.2, .34, .26, 0, .02, z + .125, .018)}`, ABU_K); K.add(G + 'pintu', kotak(.012, .27, .2, -.104, .03, z + .125, .005), ABU_T); K.add(G + 'engsel', gab([-.07, .07].map(q => silinder(.006, .05, -.11, .16, z + .125 + q, 'z', 14))), KRM); K.add(G + 'kunci', silinder(.012, .014, -.116, -.07, z + .125, 'x', 18), KRM);
  // rumah film dua gulungan di atas
  const g = [[-.105, .115], [.135, .115]]; K.add(G + 'rumah_film', gab([...g.map(([y, r]) => silinder(r, .075, 0, y, z + .375, 'x', 48)), kotak(.07, .16, .12, 0, .01, z + .3, .004)]), ABU_T); g.forEach(([y, r], i) => { K.poros[`gulung${i + 1}`] = [-.05, z + .375, -y]; K.gerak[`gulung${i + 1}`] = ['x', -40, 40]; K.anak[`gulung${i + 1}`] = 'dongak'; K.add(`r_gulung${i + 1}_piring`, `${silinder(r * .86, .012, -.043, y, z + .375, 'x', 44)} | cut(${gab(deret(0, 240, 3).map(a => silinder(r * .2, .05, -.043, y + r * .5 * Math.cos(a / 57.3), z + .375 + r * .5 * Math.sin(a / 57.3), 'x', 24)))})`, ABU_K); K.add(`r_gulung${i + 1}_naf`, silinder(.018, .024, -.048, y, z + .375, 'x', 20), KRM); });
  // piringan lensa berputar + tiga lensa, kotak matahari, jendela bidik
  K.add(G + 'piring_lensa', silinder(.088, .026, 0, -.163, z + .12, 'y', 44), KRM); [[90, .034, .085], [210, .026, .055], [330, .022, .045]].forEach(([a, r, l]) => { const x = .048 * Math.cos(a / 57.3), zz = z + .12 + .048 * Math.sin(a / 57.3); K.add(G + 'lensa', `${bubutY([[0, -.176], [r, -.176], [r, -.176 - l * .5], [r * 1.12, -.176 - l * .55], [r * 1.12, -.176 - l], [r * .86, -.176 - l], [r * .7, -.176 - l + .02], [0, -.176 - l + .02]].reverse(), x, 0, zz, 32)}`, HITAM); K.add(G + 'kaca', silinder(r * .72, .003, x, -.176 - l + .0165, zz, 'y', 30), M('glass', hex('#22384a'), .12)); });
  const by = -.33; K.add(G + 'tudung', `${kotak(.25, .1, .2, 0, by, z + .15, .008)} | cut(${kotak(.232, .2, .182, 0, by - .02, z + .15, .004)})`, HITAM); K.add(G + 'tudung_rel', gab([-1, 1].map(s => silinder(.006, .24, s * .085, -.21, z + .035, 'y', 14))), KRM);
  K.add(G + 'bidik', `${kotak(.06, .24, .07, .145, .02, z + .19, .01)} | add(${silinder(.02, .06, .145, .165, z + .19, 'y', 24)})`, ABU_T); K.add(G + 'bidik_karet', bubutY([[.012, .19], [.028, .19], [.034, .222], [.012, .215]], .145, 0, z + .19, 28), M('rubber', hex('#161616'), .9)); K.add(G + 'motor', gab([silinder(.04, .12, .13, .06, z + .05, 'y', 30), silinder(.03, .03, .13, .135, z + .05, 'y', 26)]), ABU_K);
  K.add(G + 'engkol', gab([pipa([[-.05, .14, z - .04], [-.09, .5, z - .16]], .011)]), KRM); K.add(G + 'pegangan', silinder(.018, .13, -.099, .55, z - .185, 'y', 20, ), HITAM); K.add(G + 'sekrup', gab([-1, 1].flatMap(s => [.03, .22].map(q => silinder(.006, .006, .101, s * .13 + .02, z + q, 'x', 12)))), KRM);
  K.add('kabel', luwes([[.1, .1, 1.15], [.16, .3, .6], [.22, .45, .08], [.5, .66, .012], [.85, .5, .012], [1.1, .8, .012]], .008, .05, 12), M('rubber', hex('#1a1a1a'), .9));
  K.titik.berdiri = [[.18, 0, -.62, 0, 'juru kamera'], [-.75, 0, -.35, 0, 'asisten kamera'], [1.0, 0, -.8, 0, 'sutradara']]; K.titik.pegang = [[-.099, z - .185, -.55]];
});
buat('papan-film-55', { nama: 'Papan film polos', kelompok: KEL, acuan: 'Papan jepret film kayu 1950-an, tanpa tulisan', tahun: 1955, halus: 34, buka: [], lukis: { px: 1024, bagian: { papan: { pola: 'polos' } } } }, K => {
  const H = .2, PT = M('paint', hex('#e8e4d8'), .6), HT = M('paint', hex('#1c1d1e'), .7); K.add('papan', kotak(.294, .008, H - .004, 0, 0, H / 2, .003), HT); K.add('bingkai', gab([...[-1, 1].map(s => kotak(.012, .012, H, s * .144, 0, H / 2, .003)), kotak(.3, .012, .012, 0, 0, .006, .003)]), KYU); K.add('garis', gab([.06, .115].map(z => kotak(.272, .001, .0022, 0, -.0045, z)).concat([-.045, .045].map(x => kotak(.0022, .001, .055, x, -.0045, .0325)))), PT);
  const bilah = (n, zb, s) => { K.add(n + 'kayu', kotak(.3, .014, .026, 0, 0, zb, .002), PT); K.add(n + 'belang', gab(deret(-.105, .105, 4).map(x => `extrude2d([(${f(x - .02 - s * .012)},${f(zb - .0128)}),(${f(x + .015 - s * .012)},${f(zb - .0128)}),(${f(x + .02 + s * .012)},${f(zb + .0128)}),(${f(x - .015 + s * .012)},${f(zb + .0128)})], z0=-.0082, z1=.0082) | rot(90,0,0)`)), HT); };
  bilah('bawah_', H + .014, 1); K.poros.tongkat = [-.142, H + .028, 0]; K.gerak.tongkat = ['z', 0, .75]; bilah('r_tongkat_', H + .042, -1); K.add('engsel', gab([silinder(.007, .02, -.142, 0, H + .028, 'y', 20), kotak(.03, .018, .012, -.135, 0, H + .028, .002)]), KRM); K.titik.pegang = [[-.12, .02, 0], [.12, .02, 0]];
});
buat('lampu-set-film-55', { nama: 'Lampu set film', kelompok: KEL, acuan: 'Lampu sorot studio berlensa 1950-an (bentuk umum)', tahun: 1955, halus: 32, buka: [], lukis: { px: 2048 } }, K => {
  const z = 2.25; const A3 = [90, 210, 330].map(a => [Math.cos(a / 57.2958), Math.sin(a / 57.2958)]); K.add('kaki', gab(A3.map(([c, s]) => pipa([[c * .03, s * .03, .62], [c * .55, s * .55, .1]], .016))), ABU_K); K.add('kaki_silang', gab(A3.map(([c, s]) => pipa([[c * .03, s * .03, .3], [c * .33, s * .33, .305]], .009))), KRM); K.add('roda', gab(A3.map(([c, s]) => `${silinder(.05, .028, 0, 0, .05, 'x', 28)} | rot(0,0,${f(Math.atan2(s, c) * 57.2958)}) | move(${f(c * .55)},${f(s * .55)},0)`)), M('rubber', hex('#1b1b1b'), .9)); K.add('tiang', gab([silinder(.024, 1.1, 0, 0, .8, 'z', 26), silinder(.017, 1.0, 0, 0, 1.45, 'z', 24)]), KRM); K.add('tiang_jepit', gab([.62, 1.33].map(q => silinder(.034, .06, 0, 0, q, 'z', 26))), ABU_K); K.add('tiang_kunci', silinder(.009, .08, .06, 0, 1.33, 'x', 16), ABU_T);
  K.poros.putar = [0, 1.93, 0]; K.gerak.putar = ['y', -3.1, 3.1]; K.poros.kepala = [0, z, 0]; K.gerak.kepala = ['x', -.7, .7]; K.anak.kepala = 'putar'; K.add('r_putar_garpu', gab([pipa([[-.27, 0, z], [-.27, 0, 2.02], [-.2, 0, 1.95], [.2, 0, 1.95], [.27, 0, 2.02], [.27, 0, z]], .014), silinder(.024, .07, 0, 0, 1.935, 'z', 24)]), KRM); K.add('r_putar_kenop', gab([-1, 1].map(s => silinder(.035, .03, s * .295, 0, z, 'x', 24))), ABU_T);
  const G = 'r_kepala_'; K.add(G + 'badan', bubutY([[0, .3], [.15, .3], [.21, .25], [.235, .15], [.235, -.17], [.25, -.17], [.25, -.21], [.2, -.21], [.2, -.17], [0, -.17]], 0, 0, z, 48), CAT('#6d2f27', .55, .2)); K.add(G + 'rusuk', gab([-.1, 0, .1].map(y => `torus(.238,.007,segs=48,rings=10) | rot(90,0,0) | move(0,${y},${z})`)), CAT('#4d211c', .6, .2));
  K.add(G + 'cerobong', gab([kotak(.2, .22, .06, 0, .05, z + .245, .012), ...deret(-.07, .07, 5).map(x => kotak(.012, .2, .03, x, .05, z + .285, .003))]), ABU_T); K.add(G + 'lensa', gab(deret(.03, .19, 6).map(r => `torus(${f(r)},.012,segs=48,rings=10) | rot(90,0,0) | move(0,-.19,${z})`).concat([silinder(.196, .014, 0, -.183, z, 'y', 48)])), M('skyglass', hex('#f3ead0'), .15));
  // empat daun penutup cahaya
  [[0, 0], [180, 0], [90, 1], [270, 1]].forEach(([a, k]) => K.add(G + 'daun', `extrude2d([(-.17,0),(.17,0),(${k ? .1 : .24},.24),(${k ? -.1 : -.24},.24)], z0=-.002, z1=.002) | rot(${90 - 32},0,0) | move(0,-.215,.235) | rot(0,${a},0) | move(0,0,${z})`, HITAM)); K.add(G + 'cincin_daun', `torus(.243,.01,segs=52,rings=10) | rot(90,0,0) | move(0,-.212,${z})`, KRM); K.add(G + 'gagang', pipa([[-.08, .3, z - .05], [-.08, .36, z - .07], [.08, .36, z - .07], [.08, .3, z - .05]], .01), HITAM); K.add('kabel', luwes([[.02, .05, 1.2], [.09, .2, .6], [.14, .45, .08], [.4, .75, .014], [.8, .7, .014], [1.1, 1.0, .014]], .01, .05, 12), M('rubber', hex('#1a1a1a'), .9));
  K.titik.cahaya = [[0, z, .23]]; K.titik.berdiri = [[-.6, 0, -.5, 0, 'juru lampu']];
});
// Pita 60 peluru: r_pita1 (ujung yang masuk senapan) sampai r_pita12, masing-masing 5 peluru. Sembunyikan dari pita12 ke pita1 = pita memendek.
buat('pita-peluru-127-45', { nama: 'Pita peluru yang bisa memendek', kelompok: KEL, acuan: 'Peluru 12,7 × 99 mm dengan mata rantai logam', tahun: 1945, halus: 34, buka: [], lukis: { px: 2048 } }, K => {
  const J = .0235, x = i => -.7 + i * J; K.poros.pita1 = [x(0), .012, 0]; for (let b = 0; b < 12; b++) { const id = `r_pita${b + 1}_`, at = deret(0, 4, 5).map(k => { const i = b * 5 + k; return [x(i), .018 * Math.sin(i * .16), .0125]; }), pt = at.map((_, k) => [0, 0, 4 * Math.cos((b * 5 + k) * .16)]); K.poros[`pita${b + 1}`] = [x(b * 5), .0125, 0]; K.gerak[`pita${b + 1}`] = ['px', -.2, 0]; K.ulang(id + 'selongsong', PELURU.selongsong, at, KUNINGAN, pt); K.ulang(id + 'proyektil', PELURU.proyektil, at, M('brass', hex('#a8603a'), .36, .7), pt); K.ulang(id + 'mata_rantai', gab([-.022, .008].map(y => `${silinder(.0118, .012, 0, y, 0, 'y', 20)} | cut(${silinder(.0104, .02, 0, y, 0, 'y', 20)})`).concat([kotak(.014, .03, .0014, .0117, -.007, .0095, .0004)])), at, SENJATA_GELAP, pt); }
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-holtzwihr.mjs', ASET);
