#!/usr/bin/env node
// Kit episode 043 (USS Johnston, Samar 1944). Alat: alat-cerita.mjs + kelas Kapal dari kit-alut-laut.mjs. Pakai: node tools/forma/kit-johnston.mjs [kunci…]
// Kapal: haluan −y, lunas z = 0, garis air z = draf. Benda di geladak: depan −y, alas z = 0. Tanpa nomor lambung, bendera, atau tulisan.
import { gunung, pabrikCerita, tulisCerita, gab, potong, pipaH, luwes, hancur, acak, jamPanel, SENJATA_GELAP, KUNINGAN, badan, kotak, silinder, bubutY as bubutBalik, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, KROM, BESI, KANVAS, f, P } from './alat-cerita.mjs';
import { Kapal, ALAT as A, prismaX, prismaZ, bubut, loftZ, menara, deretan, jumlah, dua, GELAP, PUTIH, BAJA, MERAH_LUNAS } from './kit-alut-laut.mjs';
import { ASET as LAMA3 } from './kit-alut-laut-3.mjs';
import { ASET as LAMA31 } from './kit-alut-laut-31.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA);
/** putaran sumbu y dengan arah y apa adanya (bubutY pustaka membalik tanda y) */
const bubutY = (T, x, y, z, seg) => bubutBalik(T.map(([r, q]) => [r, -q]).reverse(), x, y, z, seg);
// Measure 21: tegak biru laut (5-N), datar biru geladak (20-B)
const BIRU = CAT('#46566a', .62), BIRU_TUA = CAT('#3a4758', .66), DEK = CAT('#36424e', .82), BAUT = CAT('#51606f', .5, .4), KARET = M('rubber', hex('#1d1d1c'), .9), TALI = M('rope', hex('#75694f'), .95), KAIN = M('canvas', hex('#59636b'), .95), RAKIT = M('canvas', hex('#5d6b74'), .95);
const LAUT = { keluarga: 'laut' };
/** ambil bangunan kapal stok lalu ganti warnanya: ganti = [[bahan lama, bahan baru],…] (bentuk stok tidak diubah) */
const dariStok = (K, aset, kunci, ganti = []) => { aset[kunci].buat(K); K.isi.forEach(q => ganti.forEach(([a, b]) => { if (q.bahan === a) q.bahan = b; })); };

/* ================= 1. KAPAL JOHNSTON ================= */
// Bentuk dari stok kapal-perusak-42 (kelas Fletcher, 114,8 × 12,1 m); catnya biru laut 1944, ditambah rakit penolong dan jaring apung.
const johnston = K => {
  dariStok(K, LAMA3, 'kapal-perusak-42', [[CAT('#75828b', .65), BIRU], [CAT('#46525c', .8), DEK], [PUTIH, BIRU_TUA]]);
  const rakit = [[`${pipa([[-.75, -1.3, .25], [.75, -1.3, .25], [.95, -1, .25], [.95, 1, .25], [.75, 1.3, .25], [-.75, 1.3, .25], [-.95, 1, .25], [-.95, -1, .25], [-.75, -1.3, .25]], .2)}`, RAKIT], [gab(deret(-.6, .6, 5).map(x => kotak(.05, 2.3, .03, x, 0, .12))), TALI]];
  K.pasang('rakit_sisi', rakit.map(([b, m]) => [`(${b}) | rot(0,78,0) | move(0,0,1)`, m]), [[2.45, .465, 10.4], [2.45, .6, 10.4], [-2.45, .465, 10.4, 180], [-2.45, .6, 10.4, 180]]);
};
buat('kapal-perusak-biru-44', { nama: 'USS Johnston', kelompok: '043 Johnston', acuan: 'Kelas Fletcher bercat biru laut (Measure 21), 1944', tahun: 1944, ukuran: [12.1, 114.8, 34], kelas: Kapal, draf: 4.2, halus: 32, lukis: { ...LAUT, px: 2048 } }, johnston);
buat('kapal-perusak-biru-44-rusak', { nama: 'USS Johnston sesudah kena tembak', kelompok: '043 Johnston', acuan: 'Kelas Fletcher 1944, kerusakan menurut laporan (anjungan, cerobong, buritan, tiang patah)', tahun: 1944, ukuran: [12.1, 114.8, 34], kelas: Kapal, draf: 4.2, halus: 32, lukis: { ...LAUT, px: 2048 } }, K => {
  johnston(K); K.isi = K.isi.filter(q => q.nama !== 'lampu_kanan');
  const y = u => K.y(u), buang = re => { K.isi = K.isi.filter(q => q.temp || !re.test(q.nama)); };
  // tiang depan patah: buang tiang, radar, dan kawat asli; ganti dengan potongan yang rebah ke kanan belakang
  buang(/^(tiang(?!_belakang)|r_radar|kawat|andang)/); delete K.poros.radar; delete K.gerak.radar;
  K.add('tiang_tunggul', gab([pipa([[0, y(.383), 12.2], [.1, y(.383) + .1, 17.4]], .24), pipa([[-1.6, y(.383) + 1.6, 12], [-.1, y(.383) + .3, 16.4]], .11), pipa([[1.6, y(.383) + 1.6, 12], [.5, y(.383) + .6, 14.6]], .11)]), BIRU);
  K.add('tiang_rebah', gab([pipa([[.2, y(.383) + .2, 17.2], [2.4, y(.415), 14.4], [5.4, y(.47), 9.4]], .2), pipa([[1.6, y(.445) + 1.8, 13.4], [4.6, y(.425) - 1.6, 11.6]], .08), pipa([[3.6, y(.46) + 1.6, 12.4], [5.6, y(.45) - 1, 10.2]], .07)]), BIRU_TUA);
  K.add('radar_rebah', gab([...deret(-2.4, 2.4, 7).map(a => kotak(.07, .07, 1.5, 5 + a * .35, y(.482) + a * .9, 8.3, 0, [0, 24, 20])), ...deret(-.7, .7, 4).map(b => pipa([[5 - .85 - b * .35, y(.482) - 2.2, 8.3 + b], [5 + .85 - b * .35, y(.482) + 2.2, 8.3 + b]], .045))]), CAT('#3c4348', .8, .3));
  K.tali('kawat_putus', [[[.1, .383, 17.3], [-1.2, .4, 12.4], [-2.6, .42, 10], [-3.4, .45, 7.6]], [[5.2, .472, 9.4], [3.2, .53, 9.9], [2, .57, 9.8]]], .03);
  // anjungan, bangunan tengah, cerobong belakang, geladak dan lambung buritan
  hancur(K, { kena: /^(anjungan|rumah2|rumah|jend|tingkap|r_pengarah)/, pusat: [2.9, y(.318), 13.6], r: 1.75, arah: [1, -.3, .2], benih: 3 });
  hancur(K, { kena: /^(anjungan|rumah2|rumah|jend)/, pusat: [-2.3, y(.366), 11.6], r: 1.4, arah: [-1, .3, .2], benih: 5 });
  hancur(K, { kena: /^cerobong2/, pusat: [1.2, y(.56) + .5, 14.4], r: 1.25, arah: [1, 0, .2], benih: 7, isi: false });
  hancur(K, { kena: /^(tengah|geladak)/, pusat: [-1.6, y(.665), 9.5], r: 1.9, g: [1.1, 1.3, .7], benih: 9 });
  hancur(K, { kena: /^(belakang|geladak|lambung)/, pusat: [2.9, y(.775), 8.9], r: 2.1, g: [1, 1.3, .8], arah: [.4, 0, 1], benih: 11 });
  hancur(K, { kena: /^(lambung|geladak)/, pusat: [-5.7, y(.605), 6.2], r: 1.5, g: [.8, 1.5, .9], arah: [-1, 0, .1], benih: 13 });
  hancur(K, { kena: /^(lambung|geladak)/, pusat: [5.6, y(.45), 5.9], r: 1.0, g: [.8, 1.2, .9], arah: [1, 0, .1], benih: 15 });
  // serpihan di geladak
  const R = acak(43), L = deret(0, 1, 46).map(() => { const u = .4 + .52 * R(), s = R() < .5 ? -1 : 1; return [s * (2.9 + 2 * R()), y(u), K.dz(u) + .06]; });
  K.ulang('puing', kotak(.7, .45, .03, 0, 0, 0), L, CAT('#2c2c2b', .9), L.map(() => [R() * 50 - 25, R() * 50 - 25, R() * 360]));
});

/* ================= 2. MERIAM 5 INCI TUNGGAL ================= */
// Acuan: 5"/38 di rumah tertutup Mk 30. Laras 127 mm, panjang 4,83 m. Rumah ±4,6 × 3,2 × 2,9 m (ukuran rumah perkiraan). Seluruh rumah berputar (r_putar_), laras r_laras_.
buat('meriam-5inci-dek-42', { nama: 'Meriam 5 inci di geladak', kelompok: '043 Johnston', acuan: '5"/38 rumah tunggal tertutup Mk 30', tahun: 1942, halus: 32, lukis: { ...LAUT, px: 2048 } }, K => {
  const id = 'r_putar_', z0 = .34;
  K.add('cincin', `cyl(1.72,.3,segs=56) | move(0,0,.15)`, DEK);
  K.ulang('cincin_baut', silinder(.035, .05, 0, 0, 0, 'z', 6), lingkar(32, 1.62, (x, y) => [x, y, .31]), BAUT);
  // rumah: profil samping diiris bentuk denah bersudut bulat
  const profil = [[-1.62, z0], [-1.66, .95], [-1.46, 1.95], [-.72, 2.86], [1.85, 2.98], [2.35, 2.82], [2.42, z0]], lebar = z => 1.62 - Math.max(0, z - 1.6) * .1, denah = (z, d = 0) => { const w = lebar(z) - d; return [[-w + .42, -1.72 + d], [w - .42, -1.72 + d], [w - .13, -1.58 + d], [w, -1.28], [w, 2.25], [w - .16, 2.46 - d], [-w + .16, 2.46 - d], [-w, 2.25], [-w, -1.28], [-w + .13, -1.58 + d]]; };
  const luar = `${prismaX(profil, -2, 2)} | intersect(${loftZ([z0 - .01, 1.6, 3.05].map(z => [z, denah(z)]))})`, celah = `${kotak(.62, 1.7, 1.75, 0, -1.5, 1.95, .1)}`, pintu = s => kotak(.3, .82, 1.62, s * 1.62, .62, 1.32, .12), palka = kotak(.72, .74, .5, -.86, .55, 2.95, .08);
  const dalam = `${prismaX(profil.map(([y, z]) => [y * .965 + .02, z0 + (z - z0) * .975 + .0]), -2, 2)} | intersect(${loftZ([z0 - .02, 1.6, 3.02].map(z => [z, denah(z, .05)]))})`;
  K.add(id + 'rumah', potong(luar, [dalam, celah, pintu(-1), palka]), BIRU);
  K.add(id + 'lantai', `${prismaZ(denah(1.0, .06), z0, z0 + .05)}`, DEK);
  K.add(id + 'dalam', gab([kotak(2.6, .05, 1.9, 0, 1.55, 1.3), kotak(.05, 2.2, 1.5, .75, -.1, 1.15)]), CAT('#c9cbc2', .7));
  // pelat sambungan, gigi tepi, dan baut
  K.add(id + 'alur', gab([...[-1, 1].flatMap(s => [kotak(.02, 3.5, .05, s * 1.625, .5, .42), kotak(.02, .05, 2.05, s * 1.612, -.55, 1.45), kotak(.02, .05, 2.2, s * 1.612, 1.42, 1.55)]), kotak(2.7, .02, .06, 0, 2.43, .42), kotak(.05, .02, 2, .9, 2.425, 1.5), kotak(.05, .02, 2, -.9, 2.425, 1.5)]), BIRU_TUA);
  K.ulang(id + 'baut', bola(.017, .017, .017, 0, 0, 0, 8), [-1, 1].flatMap(s => [...deret(-1.1, 2.2, 18).map(y => [s * 1.622, y, .5]), ...deret(.6, 2.35, 10).map(z => [s * lebar(z), -.55, z])]), BAUT);
  // pintu kiri terbuka, pintu kanan tertutup, engsel, pegangan
  K.add(id + 'pintu_kanan', gab([kotak(.05, .8, 1.58, 1.635, .62, 1.32, .02), kotak(.03, .62, 1.38, 1.665, .62, 1.32, .01)]), BIRU_TUA);
  K.add(id + 'pintu_kiri', gab([kotak(.05, .8, 1.58, -1.98, 1.32, 1.32, .02, [0, 0, 62]), kotak(.03, .62, 1.38, -2.0, 1.29, 1.32, .01, [0, 0, 62])]), BIRU_TUA);
  K.add(id + 'gerendel', gab([.72, 1.32, 1.92].flatMap(z => [silinder(.03, .12, 1.69, .32, z, 'x', 12), kotak(.03, .2, .035, 1.72, .26, z, .008), silinder(.028, .14, 1.64, 1.02, z, 'z', 10)])), BAUT);
  K.add(id + 'bingkai_pintu', `${kotak(.07, .98, 1.76, -1.6, .62, 1.32, .03)} | cut(${kotak(.3, .8, 1.58, -1.6, .62, 1.32, .02)})`, BIRU_TUA);
  // palka atap terbuka + tudung pembidik kiri kanan + tudung pemeriksa
  K.add(id + 'palka', gab([kotak(.74, .05, .76, -.86, .98, 3.28, .02, [-14, 0, 0]), kotak(.6, .03, .62, -.86, .945, 3.28, .01, [-14, 0, 0])]), BIRU_TUA);
  K.add(id + 'palka_bibir', `${kotak(.86, .88, .1, -.86, .55, 2.95, .03)} | cut(${kotak(.7, .72, .5, -.86, .55, 2.95, .02)})`, BIRU_TUA);
  [-1, 1].forEach(s => {
    K.add(id + 'tudung_bidik', `${kotak(.4, .72, .5, s * 1.56, -.92, 1.98, .06)} | cut(${kotak(.27, .3, .3, s * 1.58, -1.24, 2.0, .02)})`, BIRU);
    K.add(id + 'kaca_bidik', kotak(.24, .02, .22, s * 1.58, -1.11, 2.0), M('glass', hex('#25333c'), .1, .3));
    K.add(id + 'daun_bidik', kotak(.32, .025, .3, s * 1.58, -1.36, 2.3, .01, [-38, 0, 0]), BIRU_TUA);
    K.add(id + 'pegangan', gab([pipaH([[s * 1.6, -.4, 2.42], [s * 1.68, -.4, 2.42], [s * 1.68, 1.9, 2.5], [s * 1.6, 1.9, 2.5]], .018), ...deret(.55, 2.6, 7).map(z => pipaH([[s * .55 + (s > 0 ? .1 : 0), 2.43, z], [s * .55 + (s > 0 ? .1 : 0), 2.53, z], [s * .55 + (s > 0 ? .5 : .4), 2.53, z], [s * .55 + (s > 0 ? .5 : .4), 2.43, z]], .014))]), BAUT);
  });
  K.add(id + 'tudung_atap', gab([kotak(.5, .56, .32, .8, .1, 3.02, .08), kotak(.36, .02, .14, .8, -.19, 3.06, .01)]), BIRU);
  K.add(id + 'ventilasi', gab([[-.5, 1.75], [.5, 1.75]].map(([x, y]) => `${silinder(.13, .22, x, y, 3.05, 'z', 20)} | add(${silinder(.2, .07, x, y, 3.18, 'z', 24)})`)), BIRU);
  K.add(id + 'lubang_selongsong', `${kotak(.62, .3, .5, 0, 2.45, .78, .04)} | cut(${kotak(.48, .5, .36, 0, 2.5, .78, .03)})`, BIRU_TUA);
  K.add(id + 'lampu', `${silinder(.07, .16, -1.2, 2.5, 2.4, 'y', 16)}`, BAUT);
  // laras: kantong kanvas, ayunan, laras meruncing
  const zp = 1.66, yp = -.55, L = 'r_laras_';
  K.poros.putar = [0, 0, 0]; K.gerak.putar = ['y', -2.5, 2.5]; K.poros.laras = [0, zp, -yp]; K.anak.laras = 'putar'; K.gerak.laras = ['x', -1.48, .17];
  K.add(L + 'perisai', `${silinder(1.02, .58, 0, yp, zp, 'x', 48)} | cut(${kotak(1, 3, 3, 0, yp + 1.6, zp)})`, BIRU);
  K.add(L + 'kantong', `loft([${[[0, .27, .34], [.12, .3, .37], [.2, .25, .31], [.3, .275, .33], [.38, .22, .27], [.47, .235, .28], [.56, .175, .2]].map(([z, a, b]) => `(${f(z)},[${lingkar(24, 1, (c, s) => `(${f(c * a)},${f(s * b)})`).join(',')}])`).join(',')}]) | rot(90,0,0) | move(0,${f(yp - .98)},${f(zp)})`, KAIN);
  K.add(L + 'laras', bubutY([[0, .9], [.21, .9], [.21, -.9], [.19, -1.25], [.165, -1.3], [.155, -1.9], [.135, -2.0], [.108, -4.05], [.118, -4.12], [.118, -4.24], [.1, -4.28], [.0635, -4.28], [.0635, -3.4], [0, -3.4]], 0, yp, zp, 36), BIRU_TUA);
  K.add(L + 'alur_laras', bubutY([[.0635, -4.27], [.0665, -4.27], [.0665, -3.6], [.0635, -3.6]], 0, yp, zp, 24), HITAM);
  K.titik.kamera = [[2.6, 1.7, 4.2, 0, 1.6, .6], [0, 1.7, 7, 0, 1.7, 0]];
});

/* ================= 3. TORPEDO MK 15 + TABUNG LIMA ================= */
// Mk 15: 7,32 m × 533 mm. Hidung kepala perang tumpul membulat, badan udara, ekor meruncing, empat sirip, dua baling berlawanan putar.
export const torpedo = (K, id, at = [0, 0, 0], rapi = true) => {
  const [x, y, z] = at, r = .2665, g = (b, m, n) => K.add(id + n, `(${b}) | move(${f(x)},${f(y)},${f(z)})`, m), BAJA_T = CAT('#7d8486', .35, .7), KEPALA = CAT('#5c6468', .45, .5);
  g(bubutY([[0, -3.66], [.06, -3.655], [.13, -3.62], [.19, -3.55], [.235, -3.44], [.258, -3.3], [r, -3.1], [r, -1.95], [0, -1.95]], 0, 0, 0, 40), KEPALA, 'kepala');
  g(bubutY([[0, -1.94], [r, -1.94], [r, 2.05], [0, 2.05]], 0, 0, 0, 40), BAJA_T, 'badan');
  g(bubutY([[0, 2.06], [r, 2.06], [.25, 2.4], [.205, 2.8], [.145, 3.14], [.095, 3.34], [0, 3.34]], 0, 0, 0, 40), KUNINGAN, 'ekor');
  g(gab([-3.05, -1.945, -.6, .85, 2.055].map(q => `torus(${f(r + .001)},.006,segs=40,rings=8) | rot(90,0,0) | move(0,${q},0)`)), CAT('#4a5052', .5, .5), 'sambungan');
  if (rapi) {
    g(gab([0, 90, 180, 270].map(a => `extrude2d([(.1,2.78),(.26,2.86),(.265,3.2),(.09,3.26)], z0=-.006, z1=.006) | rot(0,${a},0)`)), KUNINGAN, 'sirip');
    [[3.4, 1, 'baling1'], [3.52, -1, 'baling2']].forEach(([q, s, n]) => g(gab([silinder(.075, .1, 0, q, 0, 'y', 20), ...[0, 90, 180, 270].map(a => `extrude2d([(.05,-.045),(.15,-.085),(.23,-.05),(.235,.03),(.15,.085),(.05,.045)], z0=-.006, z1=.006) | rot(${90 - s * 34},0,0) | rot(0,${a},0) | move(0,${q},0)`)]), CAT('#b08d4c', .3, .8), n));
    g(bubutY([[0, 3.66], [.03, 3.63], [.05, 3.57], [0, 3.57]], 0, 0, 0, 16), KUNINGAN, 'ujung');
    g(gab([silinder(.03, .01, 0, 0, r, 'z', 16), silinder(.045, .008, 0, -2.6, r, 'z', 20), silinder(.02, .01, .1, 1.2, .247, 'z', 12), silinder(.02, .01, -.1, 1.5, .247, 'z', 12)]), HITAM, 'tutup');
  }
};
buat('torpedo-perusak-amerika-38', { nama: 'Torpedo kapal perusak Amerika', kelompok: '043 Johnston', acuan: 'Torpedo Mk 15 (7,32 m × 533 mm)', tahun: 1938, ukuran: [0, 7.32, 0], halus: 32, lukis: { ...LAUT, px: 2048 } }, K => { K.titik.poros = [[0, 0, 0]]; torpedo(K, '', [0, 0, .2665 + .02]); K.add('ganjal', gab([-1.4, 1.2].map(y => `${kotak(.62, .14, .16, 0, y, .08, .01)} | cut(${silinder(.272, 1, 0, y, .2865, 'y', 32)})`)), M('wood', hex('#8a6f4a'), .9)); });
buat('tabung-torpedo-lima-42', { nama: 'Tabung torpedo lima laras', kelompok: '043 Johnston', acuan: 'Dudukan lima tabung 21 inci kapal perusak kelas Fletcher', tahun: 1942, halus: 32, lukis: { ...LAUT, px: 2048 } }, K => {
  const id = 'r_putar_', n = 5, jr = .72, xs = deret(-2 * jr, 2 * jr, n), zt = 1.42, sd = i => 0;   // laras sejajar
  K.add('alas', bubut([[0, 0], [1.55, 0], [1.55, .16], [1.38, .24], [1.3, .34], [0, .34]], 56), DEK);
  K.ulang('alas_baut', silinder(.035, .05, 0, 0, 0, 'z', 6), lingkar(28, 1.47, (x, y) => [x, y, .18]), BAUT);
  K.add(id + 'meja', gab([`cyl(1.28,.3,segs=48) | move(0,0,.5)`, kotak(3.9, 1.5, .22, 0, 0, .74, .03), ...[-1.3, 1.5].map(y => kotak(3.8, .16, .3, 0, y, .86, .02)), ...[-1.2, 1.2].map(x => kotak(.16, 4.4, .24, x, .1, .74, .02))]), BIRU);
  const put = (i, b) => `(${b}) | rot(0,0,${f(-sd(i))}) | move(${f(xs[i])},0,${f(zt)})`;
  xs.forEach((x, i) => {
    // laras: pipa panjang, moncong membuka separuh atas (sendok), gelang penguat, tutup belakang
    K.add(id + 'laras', put(i, `${silinder(.318, 7.1, 0, .05, 0, 'y', 40)} | cut(${silinder(.29, 7.4, 0, -.1, 0, 'y', 40)})`), BIRU);
    K.add(id + 'sendok', put(i, `${silinder(.318, 1.15, 0, -4.05, 0, 'y', 40)} | cut(${silinder(.29, 1.4, 0, -4.1, 0, 'y', 40)}) | cut(${kotak(1, 1.4, .5, 0, -4.1, -.36, 0, [12, 0, 0])})`), BIRU);
    K.add(id + 'gelang', put(i, gab([-3.42, -2.2, -1.3, .2, 1.5, 2.6, 3.42].map(y => `${silinder(.345, y === -3.42 || y === 3.42 ? .12 : .08, 0, y, 0, 'y', 40)} | cut(${silinder(.3, .3, 0, y, 0, 'y', 40)})`))), BIRU_TUA);
    K.add(`r_tutup${i + 1}_pelat`, put(i, gab([bubutY([[0, 3.62], [.31, 3.62], [.345, 3.66], [.345, 3.72], [.22, 3.84], [0, 3.88]], 0, 0, 0, 36), kotak(.1, .06, .6, 0, 3.86, 0, .015), kotak(.6, .06, .1, 0, 3.86, 0, .015), kotak(.12, .22, .12, -.38, 3.6, 0, .02)])), BIRU_TUA);
    K.poros['tutup' + (i + 1)] = [xs[i] - .38, zt, -3.6]; K.anak['tutup' + (i + 1)] = 'putar'; K.gerak['tutup' + (i + 1)] = ['y', 0, 1.9];
    // bilik mesiu pendorong di atas, tuas tembak
    K.add(id + 'pendorong', put(i, gab([silinder(.09, .52, 0, 2.05, .42, 'y', 24), silinder(.115, .08, 0, 2.34, .42, 'y', 24), pipaH([[0, 1.8, .42], [0, 1.62, .42], [0, 1.55, .3]], .045, 12)])), BAUT);
    torpedo(K, `r_torpedo${i + 1}_`, [xs[i], -.05, zt], false); K.poros['torpedo' + (i + 1)] = [xs[i], zt, 0]; K.anak['torpedo' + (i + 1)] = 'putar'; K.gerak['torpedo' + (i + 1)] = ['pz', 0, 9];
  });
  // kursi pembidik di belakang tengah: bangku, roda tangan, tudung setinggi dada
  K.add(id + 'pijakan', gab([kotak(2.5, .9, .05, 0, 1.0, 1.86, .01), ...[-1.1, 1.1].map(x => kotak(.06, .8, .3, x, 1, 1.7))]), DEK);
  const td = [[-1.05, .35, 1.88], [1.05, .35, 1.88]];
  K.add(id + 'tudung', `${loftZ([[1.88, [[-1.1, .3], [-.85, .02], [.85, .02], [1.1, .3], [1.1, 1.3], [-1.1, 1.3]]], [2.85, [[-1.0, .42], [-.76, .16], [.76, .16], [1.0, .42], [1.0, 1.3], [-1.0, 1.3]]], [3.2, [[-.85, .7], [-.62, .5], [.62, .5], [.85, .7], [.85, 1.3], [-.85, 1.3]]]])} | cut(${loftZ([[1.8, [[-1.05, .34], [-.83, .07], [.83, .07], [1.05, .34], [1.05, 1.4], [-1.05, 1.4]]], [2.85, [[-.95, .46], [-.74, .21], [.74, .21], [.95, .46], [.95, 1.4], [-.95, 1.4]]], [3.16, [[-.8, .74], [-.6, .55], [.6, .55], [.8, .74], [.8, 1.4], [-.8, 1.4]]]])}) | cut(${kotak(.5, 1, .22, -.42, .1, 2.6, .03)}) | cut(${kotak(.5, 1, .22, .42, .1, 2.6, .03)})`, BIRU);
  [-.42, .42].forEach((x, i) => {
    K.add(id + 'kursi', gab([silinder(.19, .06, x, 1.12, 2.3, 'z', 26), silinder(.035, .4, x, 1.12, 2.08, 'z', 14)]), CAT('#2e3336', .7));
    K.add(`r_roda${i + 1}_`, gab([`torus(.17,.016,segs=32,rings=8) | rot(90,0,0) | move(${x},.62,2.42)`, ...[0, 60, 120].map(a => `${kotak(.33, .018, .022, 0, 0, 0)} | rot(0,${a},0) | move(${x},.62,2.42)`), silinder(.02, .1, x + .15, .69, 2.42, 'y', 10)]), BAUT);
    K.poros['roda' + (i + 1)] = [x, 2.42, -.62]; K.anak['roda' + (i + 1)] = 'putar'; K.gerak['roda' + (i + 1)] = ['z', 0, 99];
  });
  K.add(id + 'papan', kotak(1.5, .06, .3, 0, .42, 2.12, .02, [14, 0, 0]), HITAM);
  jamPanel(K, id + 'jam', [[-.55, .462, 2.13, .09, 30], [0, .462, 2.13, .1, -60], [.55, .462, 2.13, .09, 110]]);
  K.add(id + 'pipa_udara', gab([-1, 1].map(s => luwes([[s * 1.9, 1.7, .95], [s * 1.95, .6, 1.02], [s * 1.95, -.6, 1.0], [s * 1.6, -1.2, .9]], .022))), BAUT);
  K.poros.putar = [0, 0, 0]; K.gerak.putar = ['y', -1.7, 1.7]; K.titik.duduk = [[-.42, 2.33, -1.12, Math.PI], [.42, 2.33, -1.12, Math.PI]].map(q => q); K.titik.kamera = [[4.5, 2.6, 6, 0, 1.4, 1], [1.5, 2.9, -4.4, 0, 1.5, 3]];
});

/* ================= 4. GELADAK DEPAN (tempat kamera berdiri) ================= */
// Potongan haluan kapal yang sama dari ujung sampai muka anjungan, dengan benda-benda geladak setinggi orang. Meriam dipasang adegan di titik.meriam.
buat('geladak-perusak-42', { nama: 'Geladak depan Johnston', kelompok: '043 Johnston', acuan: 'Geladak haluan kelas Fletcher', tahun: 1942, kelas: Kapal, draf: 4.2, halus: 32, buka: [], lukis: { ...LAUT, px: 2048, bagian: { rakit: { pola: 'anyam' } } } }, K => {
  K.warna = { lam: BIRU, atas: BIRU, dek: DEK, bawah: MERAH_LUNAS, garis: GELAP };
  const potongY = kotak(30, 80, 60, 0, 40 - 19, 0), Y = u => (u - .5) * 114.8;
  K.lambung({ L: 114.8, B: 12, D: 7.2, T: 4.2, dek: [[0, 10.4], [.1, 9.2], [.25, 8.1], [.45, 7.3], [.8, 7.1], [1, 7.3]], haluan: [[0, 7], [2, 4.6], [4.2, 3.2], [10.4, 0]], buritan: [[0, 22], [1.4, 14], [2.8, 5], [3.8, 1.5], [7.3, 0]], masuk: .5, keluar: .42, tajam: [1.35, 1.9], tr: [[0, .1], [3, .25], [4.2, .5], [7.3, .62]], bulat: 2.2, datar: .4, bilga: 2.6, mekar: .02, titik: 60 });
  K.isi.forEach(q => { if (!q.temp) q.bentuk = `(${q.bentuk}) | cut(${potongY})`; });
  const zd = u => K.dz(u) + .03, tepi = (u, m = .22) => K.hb(Y(u), K.dz(u)) - m, tempat = (x, u, dz = 0) => [x, Y(u), zd(u) + dz];
  // tepi: siku pinggir, tiang pagar, tiga kawat, jala pengaman
  [-1, 1].forEach(s => {
    const U = deret(.022, .325, 26), jl = h => U.map(u => [s * tepi(u, .16), Y(u), zd(u) + h]);
    K.add('siku_tepi', pipa(U.map(u => [s * tepi(u, .1), Y(u), zd(u) + .05]), .035), BIRU_TUA);
    K.ulang('tiang_pagar', gab([silinder(.021, 1.08, 0, 0, .54, 'z', 12), silinder(.045, .05, 0, 0, .025, 'z', 12), ...[.38, .72, 1.06].map(z => bola(.034, .034, .034, 0, 0, z, 10))]), U.map(u => [s * tepi(u, .16), Y(u), zd(u)]), BAUT);
    [.38, .72, 1.06].forEach(h => K.add('kawat_pagar', pipa(jl(h), .009), CAT('#8b9296', .4, .7)));
  });
  // penahan ombak berbentuk V dengan penopang
  const ub = .118, yb = Y(ub), wb = tepi(ub, .5);
  [-1, 1].forEach(s => {
    K.add('penahan_ombak', `sheet([[${P3(0, yb - 1.6, zd(ub) - .1)},${P3(s * wb, yb + .9, zd(ub) - .1)}],[${P3(0, yb - 1.72, zd(ub) + .95)},${P3(s * wb, yb + .78, zd(ub) + .72)}]], t=.045)`, BIRU);
    K.add('penahan_bibir', pipa([[0, yb - 1.72, zd(ub) + .95], [s * wb, yb + .78, zd(ub) + .72]], .035), BIRU_TUA);
    K.add('penahan_penopang', gab(deret(.15, .92, 6).map(t => `extrude2d([(0,0),(.62,0),(0,.78)], z0=-.012, z1=.012) | rot(90,0,90) | move(${f(s * wb * t)},${f(yb - 1.62 + 2.5 * t)},${f(zd(ub))})`)), BIRU_TUA);
  });
  // jangkar: kapstan, rantai, pipa rantai, bolder, pengantar tali
  const uk = .072; [-1, 1].forEach(s => {
    const xk = s * .85;
    K.add('kapstan', `${bubut([[0, 0], [.52, 0], [.52, .12], [.42, .16], [.3, .3], [.27, .55], [.33, .78], [.42, .86], [.42, .95], [.2, 1], [0, 1]], 36)} | move(${tempat(xk, uk).map(f).join(',')})`, BIRU_TUA);
    K.add('kapstan_rusuk', gab(deret(0, 300, 6).map(a => `${kotak(.05, .06, .5, .3, 0, .5, .01)} | rot(0,0,${a}) | move(${tempat(xk, uk).map(f).join(',')})`)), BAUT);
    const m = 34, rantai = deret(0, 1, m).map(t => [xk + s * .25 * t * t, Y(uk) - .55 - t * 4.6, 0]).map(([x, y]) => [x, y, K.dz(y / 114.8 + .5) + .1]);
    K.ulang('rantai', `torus(.085,.026,segs=18,rings=8) | scale(1,1.5,1)`, rantai, CAT('#3d4144', .7, .5), rantai.map((_, i) => [0, i % 2 ? 90 : 0, -s * 3]));
    K.add('pipa_rantai', `torus(.2,.06,segs=28,rings=10) | scale(1,1.5,.7) | move(${rantai.at(-1).map((v, i) => f(i === 2 ? v - .04 : v)).join(',')})`, BIRU_TUA);
    K.add('penahan_rantai', gab([kotak(.46, .3, .12, xk + s * .08, Y(uk) - 2.6, K.dz(uk - .023) + .06, .02), kotak(.09, .34, .22, xk + s * .3, Y(uk) - 2.6, K.dz(uk - .023) + .16, .01), kotak(.09, .34, .22, xk - s * .14, Y(uk) - 2.6, K.dz(uk - .023) + .16, .01)]), BAUT);
  });
  const bolder = `${kotak(.52, 1.35, .06, 0, 0, .03, .01)} | add(${gab([-.38, .38].map(y => bubut([[0, 0], [.15, 0], [.14, .1], [.13, .42], [.17, .47], [.17, .54], [0, .56]], 28) + ` | move(0,${y},0)`))})`;
  K.ulang('bolder', bolder, [[-1, .05], [1, .05], [-1, .145], [1, .145], [-1, .255], [1, .255]].map(([s, u]) => tempat(s * tepi(u, .75), u)), CAT('#333d47', .6, .3));
  K.ulang('pengantar', `${kotak(.2, .9, .34, 0, 0, .17, .05)} | cut(${kotak(.4, .5, .2, 0, 0, .2, .06)})`, [[-1, .062], [1, .062], [-1, .158], [1, .158], [-1, .27], [1, .27]].map(([s, u]) => tempat(s * tepi(u, .3), u)), BIRU_TUA);
  // palka, corong udara, gulungan tali dan selang
  [[0, .1], [1.5, .19], [-1.6, .19]].forEach(([x, u]) => { K.add('palka', `${kotak(1.0, 1.0, .34, ...tempat(x, u, .17), .04)}`, BIRU); K.add('palka_tutup', kotak(1.08, 1.08, .06, ...tempat(x, u, .37), .02), BIRU_TUA); K.add('palka_roda', `torus(.17,.018,segs=26,rings=8) | move(${tempat(x, u, .47).map(f).join(',')}) | add(${silinder(.02, .1, ...tempat(x, u, .43), 'z', 10)})`, BAUT); });
  [[-2.4, .2], [2.4, .2], [-1.4, .128], [1.4, .128]].forEach(([x, u]) => { const [a, b, c] = tempat(x, u); K.add('corong', gab([silinder(.15, .75, a, b, c + .37, 'z', 24), bubut([[0, .72], [.3, .72], [.32, .78], [.26, .9], [.12, .97], [0, .98]], 28) + ` | move(${f(a)},${f(b)},${f(c)})`, silinder(.2, .05, a, b, c + .03, 'z', 24)]), BIRU); });
  [[-3.2, .215], [3.1, .232]].forEach(([x, u]) => { const [a, b, c] = tempat(x, u); K.add('tali_gulung', gab(deret(0, 4, 5).flatMap(k => [.42, .33].map(r => `torus(${r},.04,segs=36,rings=8) | move(${f(a)},${f(b)},${f(c + .05 + k * .065)})`))), TALI); });
  // cincin meriam 1 dan 2; rumah meriam kedua di atas bangunan
  K.add('cincin_m1', `cyl(2,.06,segs=48) | move(${tempat(0, .168, .03).map(f).join(',')})`, BIRU_TUA);
  const ya = Y(.215), yz = Y(.3), z1 = 8.15, dindingBulat = (w, y0, y1, za, zb, r) => prismaZ([[-w, y1], ...deret(180, 270, 9).map(a => [-w + r + r * Math.cos(a / 57.296), y0 + r + r * Math.sin(a / 57.296)]), ...deret(270, 360, 9).map(a => [w - r + r * Math.cos(a / 57.296), y0 + r + r * Math.sin(a / 57.296)]), [w, y1]], za, zb);
  K.add('rumah_depan', dindingBulat(2.75, ya, Y(.334), z1 - .3, 10.6, 1.9), BIRU); K.add('rumah_dek', dindingBulat(2.95, ya - .2, Y(.334), 10.6, 10.68, 2.05), DEK);
  K.add('rumah_lis', gab([dindingBulat(2.98, ya - .23, Y(.334), 10.52, 10.6, 2.08), dindingBulat(2.79, ya - .04, Y(.334), z1 + .02, z1 + .12, 1.93)]), BIRU_TUA);
  K.add('cincin_m2', `cyl(1.95,.06,segs=48) | move(0,${f(Y(.246))},10.71)`, BIRU_TUA);
  // muka anjungan: rumah kemudi melengkung dengan deret tingkap bundar, sayap anjungan
  const yj = Y(.292); K.add('anjungan_bawah', dindingBulat(2.9, yj, Y(.334), 10.6, 13.1, 2.2), BIRU); K.add('anjungan', dindingBulat(2.7, yj + .3, Y(.334), 13.1, 15.6, 2.0), BIRU); K.add('anjungan_dek', dindingBulat(3.6, yj - .7, Y(.334), 13.0, 13.1, 2.6), DEK);
  const lengkung = (w, y0, r, z, d = .02) => [...deret(195, 255, 4), ...deret(285, 345, 4)].map(a => { const s = a < 270 ? -1 : 1, cx = s * (w - r); return [cx + (r + d) * Math.cos(a / 57.296), y0 + r + (r + d) * Math.sin(a / 57.296), z, a + 90]; }).concat([[-.45, y0 - d, z, 0], [.45, y0 - d, z, 0]]);
  const TK = lengkung(2.7, yj + .3, 2.0, 14.55, .01).concat(lengkung(2.9, yj, 2.2, 12.0, .01).filter((_, i) => i % 2)), put = TK.map(q => [0, 0, q[3]]), at = TK.map(q => q.slice(0, 3));
  K.ulang('tingkap_bingkai', `torus(.2,.032,segs=28,rings=8) | rot(90,0,0)`, at, BAUT, put); K.ulang('tingkap_kaca', silinder(.19, .02, 0, 0, 0, 'y', 28), at, M('glass', hex('#1d2a32'), .08, .3), put);
  K.ulang('tingkap_alis', `torus(.25,.014,segs=24,rings=6) | rot(90,0,0) | intersect(box(1,1,.4) | move(0,0,.27))`, at.map(([x, y, z]) => [x, y, z]), BIRU_TUA, put.map(q => q));
  const pg = [...deret(180, 270, 7).map(a => [-3.5 + 2.6 + 2.6 * Math.cos(a / 57.296), yj - .6 + 2.6 + 2.6 * Math.sin(a / 57.296)]), ...deret(270, 360, 7).map(a => [3.5 - 2.6 + 2.6 * Math.cos(a / 57.296), yj - .6 + 2.6 + 2.6 * Math.sin(a / 57.296)])];
  K.add('dinding_angin', `sheet([[${pg.map(([x, y]) => P3(x, y, 13.05)).join(',')}],[${pg.map(([x, y]) => P3(x * 1.02, y - .05, 14.05)).join(',')}]], t=.03)`, BIRU);
  K.pagar('pagar_m2', [...deret(180, 270, 6).map(a => [-2.85 + 1.95 + 1.95 * Math.cos(a / 57.296), ya - .1 + 1.95 + 1.95 * Math.sin(a / 57.296), 10.68]), ...deret(270, 360, 6).map(a => [2.85 - 1.95 + 1.95 * Math.cos(a / 57.296), ya - .1 + 1.95 + 1.95 * Math.sin(a / 57.296), 10.68])], { jarak: 1.3, r: .02, bahan: BAUT });
  // rumah depan: pintu kedap, tangga, rakit penolong, kotak perkakas, selang kebakaran, pipa
  [-1, 1].forEach(s => {
    const x = s * 2.76, y = Y(.262); K.add('pintu', gab([kotak(.07, .86, 1.74, x, y, z1 + 1.0, .03), kotak(.05, .66, 1.5, x + s * .04, y, z1 + 1.0, .02)]), BIRU_TUA);
    K.add('gerendel', gab([-.36, .36].flatMap(a => [.45, 1.0, 1.55].map(h => kotak(.05, .06, .2, x + s * .07, y + a, z1 + h, .01, [28, 0, 0])))), BAUT);
    K.add('tangga', gab([-.24, .24].map(a => pipa([[x + s * .16, Y(.285) + a, z1], [x + s * .16, Y(.285) + a, 11.7]], .022)).concat(deret(.3, 2.5, 9).map(h => pipa([[x + s * .16, Y(.285) - .24, z1 + h], [x + s * .16, Y(.285) + .24, z1 + h]], .015)))), BAUT);
    K.add('rakit', `${pipa([[-1, -.62, 0], [1, -.62, 0], [1.3, -.36, 0], [1.3, .36, 0], [1, .62, 0], [-1, .62, 0], [-1.3, .36, 0], [-1.3, -.36, 0], [-1, -.62, 0]], .19)} | rot(90,0,90) | move(${f(x + s * .24)},${f(Y(.238))},${f(z1 + 1.25)})`, RAKIT);
    K.add('rakit_tali', gab(deret(-.9, .9, 7).map(a => pipa([[x + s * .24, Y(.238) + a, z1 + .7], [x + s * .3, Y(.238) + a + .12, z1 + 1.8]], .012))), TALI);
    K.add('pipa_dinding', luwes([[x + s * .05, Y(.232), z1 + .2], [x + s * .05, Y(.232), z1 + 2.2], [x + s * .05, Y(.25), z1 + 2.3], [x + s * .05, Y(.32), z1 + 2.3]], .03, .1), BIRU_TUA);
  });
  K.add('selang', gab(deret(0, 4, 5).map(k => `torus(${f(.12 + k * .055)},.026,segs=36,rings=8) | rot(90,0,0) | move(-1.5,${f(Y(.2205) - .18)},${f(z1 + 1.35)})`)), M('canvas', hex('#b9b09a'), .95)); K.add('selang_gantungan', kotak(.12, .2, .12, -1.5, Y(.2205) - .1, z1 + 1.35, .02), BAUT);
  K.add('kotak_perkakas', gab([kotak(1.3, .55, .62, 1.1, Y(.2145) - .3, z1 + .42, .03)]), BIRU); K.add('kotak_tutup', kotak(1.36, .6, .05, 1.1, Y(.2145) - .3, z1 + .75, .01), BIRU_TUA);
  const m = (u, z) => [0, +z.toFixed(2), +(-Y(u)).toFixed(2)]; K.titik.meriam = [m(.168, zd(.168) + .06), m(.246, 10.74)]; K.titik.kamera = [[2.6, zd(.2) + 1.65, -Y(.205), -.6, 10.2, -Y(.02)], [-3.2, zd(.09) + 1.7, -Y(.085), 1.2, 11.3, -Y(.25)]]; K.titik.berdiri = [[2.9, zd(.2), -Y(.2), 0], [-2.6, zd(.14), -Y(.14), 0]];
});
function P3(x, y, z) { return `(${f(x)},${f(y)},${f(z)})`; }

/* ================= 5. KUMANO KEHILANGAN HALUAN ================= */
// Bentuk dari stok penjelajah-cerobong-gabung-condong-39 (kelas Mogami, 200,6 × 20,6 m). Haluan putus di depan menara pertama (letak putusnya perkiraan).
const UP = .098, KUMANO = 'penjelajah-cerobong-gabung-condong-39', yPutus = (UP - .5) * 200.6;
/** balok sebelah depan bidang putus dengan muka belakang bergerigi (padat, per irisan z) */
const gerigi = (benih, maju) => { const R = acak(benih); return loftZ(deret(-2.37, 27.13, 20).map(z => [z, [[-14.31, yPutus - 60], [13.87, yPutus - 60], ...deret(-14.31, 13.87, 15).reverse().map(x => [x, yPutus + maju + 2.3 * gunung(x / 3.1, z / 2.4, 3, benih) + (R() - .5) * 2.1])]])); };
buat('penjelajah-haluan-putus-44', { nama: 'Penjelajah Kumano tanpa haluan', kelompok: '043 Johnston', acuan: 'Kelas Mogami (Kumano), Samar 1944; letak putus perkiraan', tahun: 1944, kelas: Kapal, draf: 6.9, halus: 32, lukis: { ...LAUT, px: 2048 } }, K => {
  dariStok(K, LAMA31, KUMANO); K.temp('putus', gerigi(5, 0)); K.isi.unshift(K.isi.pop());
  K.isi = K.isi.flatMap(q => { if (q.temp) return [q]; if (!q.titik) { if (!/^(r_|cerobong|pipa_bel|tiang|blok)/.test(q.nama)) q.bentuk = `(${q.bentuk}) | cut(_putus)`; return [q]; } const i = q.titik.map((t, i) => i).filter(i => q.titik[i][1] > yPutus + 1); if (!i.length) return []; return [{ ...q, titik: i.map(k => q.titik[k]), putar: q.putar && i.map(k => q.putar[k]), skala: q.skala && i.map(k => q.skala[k]) }]; });
  bekasPutus(K, yPutus + 1.1, 1, 7);
});
buat('haluan-penjelajah-lepas', { nama: 'Haluan Kumano yang lepas', kelompok: '043 Johnston', acuan: 'Potongan haluan kelas Mogami; letak putus perkiraan', tahun: 1944, kelas: Kapal, draf: 6.9, halus: 32, lukis: { ...LAUT, px: 2048 } }, K => {
  dariStok(K, LAMA31, KUMANO); K.poros = {}; K.gerak = {}; K.anak = {}; K.temp('putus', gerigi(5, -.35)); K.isi.unshift(K.isi.pop());
  K.isi = K.isi.flatMap(q => { if (q.temp) return [q]; if (!q.titik) { if (!/^(lambung|lunas|garis_air|geladak|pagar|tingkap|jangkar|strip|bulwark|tali|kawat)/.test(q.nama)) return []; q.bentuk = `(${q.bentuk}) | intersect(_putus)`; return [q]; } const i = q.titik.map((t, i) => i).filter(i => q.titik[i][1] < yPutus - 1.6); if (!i.length) return []; return [{ ...q, titik: i.map(k => q.titik[k]), putar: q.putar && i.map(k => q.putar[k]), skala: q.skala && i.map(k => q.skala[k]) }]; });
  bekasPutus(K, yPutus - 1.6, -1, 9);
  // poros di tengah potongan supaya mudah digulingkan
  K.titik.poros = [[0, 6.9, -(yPutus - 9)]];
});
/** penampang terbuka: geladak antara, sekat, gading, pelat robek, jelaga. y = bidang putus, arah = +1 kalau badan kapal ada di sisi +y */
export function bekasPutus(K, y, arah, benih, { n: nDek = 4, sisa = 2.4, gerigi: G = gerigi } = {}) {
  const R = acak(benih * 17), u = q => q / K.L + .5, top = Math.min(K.dz(u(y)), K.dz(u(y + arah * 3))) - .22, hb = z => Math.max(.12, Math.min(K.hb(y - arah * 1.5, z), K.hb(y, z), K.hb(y + arah * 3.3, z)) - .16);
  const bawah = deret(.9, 5, 42).find(z => K.hb(y + arah * 3.4, z) > .7) ?? .9;
  K.temp('rongga', loftZ(deretan(bawah, top, 9).map(z => [z, arah > 0 ? [[-hb(z), y - 5], [hb(z), y - 5], [hb(z), y + 3.2], [-hb(z), y + 3.2]] : [[-hb(z), y - 3.2], [hb(z), y - 3.2], [hb(z), y + 5], [-hb(z), y + 5]]]).map(([z, q], i) => [z + .013, q.map(([a, b], j) => [a + .017 + .004 * i, b + .011 * j])])));
  const t = K.isi.pop(), i = K.isi.findIndex(q => q.nama && /^(lunas|lambung)/.test(q.nama)); K.isi.splice(i, 0, t);
  K.isi.forEach(q => { if (q.nama && !q.titik && /^(lunas|garis_air|lambung)/.test(q.nama)) q.bentuk = / \| (cut|intersect)\(_putus\)$/.test(q.bentuk) ? q.bentuk.replace(/ \| (cut|intersect)\(_putus\)$/, ' | cut(_rongga) | $1(_putus)') : `(${q.bentuk}) | cut(_rongga)`; });
  const yb = y + arah * 3.1, HANGUS = CAT('#24211f', .95), DALAM = CAT('#5d5145', .9), LAM = K.warna.lam, kotakY = (w, z0, z1) => `extrude2d([${(arah > 0 ? [[-w, yb - .1], [w, yb - .1], [w, yb + .15], [-w, yb + .15]] : [[-w, yb - .15], [w, yb - .15], [w, yb + .1], [-w, yb + .1]]).map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}], z0=${f(z0)}, z1=${f(z1)})`;
  K.add('dalam_sekat', gab(deretan(.95, top - .3, 12).filter(z => K.hb(yb + .1, z) > .45 && K.hb(yb - .1, z) > .45).map((z, k, L) => kotakY(hb(z) + .06, z - .02, (L[k + 1] ?? top) + .02))), DALAM);
  deretan(Math.max(2.4, bawah + .4), top - sisa, nDek).forEach((z, k) => { const w = hb(z) + .05, L = deret(-w, w, 9), b = deret(0, 8, 9).map(() => y - arah * (R() * 2.2 - .9)); K.add('dalam_geladak', `extrude2d([${(arah > 0 ? [...L.map((x, i) => [x, b[i]]), [w, yb], [-w, yb]] : [[-w, yb], [w, yb], ...L.map((x, i) => [x, b[i]]).reverse()]).map(([p, q]) => `(${f(p)},${f(q)})`).join(',')}], z0=${f(z - .05)}, z1=${f(z + .05)})`, k % 2 ? HANGUS : DALAM); });
  K.add('dalam_dinding', gab(deretan(2.4, top - sisa, nDek).slice(0, -1).flatMap((z, j, L) => [-.42, .38].map(k => kotak(.07, 2.2 - j * .3, (top - 2.4 - sisa) / (nDek - 1) - .1, k * hb(z) + j * .2, yb - arah * 1.1, z + (top - 2.4 - sisa) / (nDek - 1) / 2)))), HANGUS);
  K.add('dalam_gading', gab(deret(1.6, top - .8, 13).filter(z => K.hb(yb, z) > .6).flatMap(z => [-1, 1].map(s => kotak(.12, 2.4, .06, s * (hb(z) - .05), yb - arah * 1.2, z)))), CAT('#4a4038', .9));
  // tepi hangus: lambung selebar ±1,5 m dari patahan
  K.temp('dekat', G(benih + 30, arah > 0 ? 1.7 : -2.1)); const d = K.isi.pop(); K.isi.splice(K.isi.indexOf(t) + 1, 0, d); const tepi = [];
  K.isi.forEach(q => { if (!q.nama || q.titik || !/^(lunas|garis_air|lambung)/.test(q.nama)) return; tepi.push({ nama: 'jelaga_' + q.nama, bentuk: `(${q.bentuk}) | ${arah > 0 ? 'intersect' : 'cut'}(_dekat)`, bahan: CAT('#2b2623', .93), boleh: 1 }); q.bentuk = `(${q.bentuk}) | ${arah > 0 ? 'cut' : 'intersect'}(_dekat)`; });
  K.isi.push(...tepi);
  K.add('pipa_putus', gab(deret(0, 1, 9).map(() => { const z = 2 + R() * (top - 3), x = (R() * 2 - 1) * hb(z) * .7, l = .8 + 1.6 * R(); return luwes([[x, yb, z], [x + .05, yb - arah * l, z], [x * .8, yb - arah * (l + 1), z - .4 - .6 * R()]], .045 + .05 * R(), .3); })), HANGUS);
}

/* ================= RAKIT PENOLONG ================= */
// Rakit apung kapal perang: cincin oval berisi gabus dibungkus kanvas, lantai papan digantung jala di dalamnya. Muka air kira-kira z = 0,2.
buat('rakit-penolong-44', { nama: 'Rakit penolong kapal perang', kelompok: '043 USS Johnston', acuan: 'Rakit apung oval kapal perang 1940-an (3,0 × 1,75 m, bentuk umum)', tahun: 1944, halus: 34, buka: [], lukis: { px: 2048, lumpur: 0, bagian: { cincin: { pola: 'kain' }, lantai: { pola: 'kayu' }, dayung: { pola: 'kayu' } } } }, K => {
  const A = 1.29, B = .66, R = .2, zc = .24, oval = (n, k = 1, dz = 0) => deret(0, 360, n + 1).map(a => { const c = Math.cos(a / 57.2958), s = Math.sin(a / 57.2958), e = .72; return [Math.sign(s) * Math.abs(s) ** e * B * k, Math.sign(c) * Math.abs(c) ** e * A * k, zc + dz]; });
  const KV = M('canvas', hex('#8b9296'), .92), TL = M('thread', hex('#c2ad82'), .95), PP = M('wood', hex('#a4835a'), .85);
  K.add('cincin', `tube([${oval(72).slice(0, -1).map(q => P(...q)).join(',')}], r=${R}, segs=26, closed=true)`, KV);
  const T = oval(24).slice(0, -1), arah = i => { const a = T[(i + 23) % 24], b = T[(i + 1) % 24]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.2958; };
  K.ulang('balut', `torus(${R + .005},.013,segs=36,rings=10) | rot(0,90,0)`, T, TL, T.map((_, i) => [0, 0, arah(i)]));
  // tali pegangan luar: melengkung turun di antara balutan
  const L = oval(24, 1).slice(0, -1).map(([x, y], i) => { const n = (arah(i) - 90) / 57.2958; return [x + Math.cos(n) * (R + .03), y + Math.sin(n) * (R + .03)]; });
  K.add('tali_luar', gab(L.map(([x, y], i) => { const [u, v] = L[(i + 1) % 24]; const mx = (x + u) / 2 * 1.02, my = (y + v) / 2 * 1.02; return pipa([[x, y, zc + .03], [mx, my, zc - .08], [u, v, zc + .03]], .009); })), TL);
  K.add('lantai', gab(deret(-.3, .3, 6).map((x, i) => kotak(.095, 1.9 - Math.abs(x) * .7, .022, x, 0, .06, .004))), PP); K.add('lantai_palang', gab([-.7, 0, .7].map(y => kotak(.72, .07, .024, 0, y, .037, .004))), PP);
  K.add('jala', gab(deret(0, 23, 24).map(i => { const [x, y] = T[i], k = .72, g = Math.max(.5, 1 - Math.abs(y) * .1); return pipa([[x * k, y * .86, zc - .08], [Math.max(-.36, Math.min(.36, x * .55 * g)), Math.max(-.93, Math.min(.93, y * .74)), .055]], .007); })), TL);
  [[-.2, 18], [.24, -14]].forEach(([x, a], i) => K.add('dayung_' + i, `${silinder(.017, 1.3, 0, 0, 0, 'y', 16)} | add(${kotak(.13, .46, .018, 0, -.82, 0, .008)}) | rot(0,0,${a}) | move(${x},.1,.1)`, PP));
  K.add('peti', kotak(.3, .22, .18, .02, .62, .165, .015), CAT('#7b6a43', .7)); K.add('peti_tali', gab([-.08, .08].map(x => kotak(.022, .228, .188, .02 + x, .62, .165, .003))), TL);
  K.titik.duduk = T.filter((_, i) => i % 3 === 0).map(([x, y], i) => [+x.toFixed(2), .42, +(-y).toFixed(2), Math.round(Math.atan2(-x, y) * 57.3), 'awak']); K.titik.air = [[0, .2, 0]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-johnston.mjs', ASET);
