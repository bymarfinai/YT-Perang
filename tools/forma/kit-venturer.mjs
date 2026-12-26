#!/usr/bin/env node
// Kit episode 046 (Venturer lawan U-864, Februari 1945). Alat: alat-cerita.mjs, resep kapal selam dari kit-alut-laut-36.mjs, ruang dari kit-alut-laut-7.mjs.
// Pakai: node tools/forma/kit-venturer.mjs [kunci…]. Haluan/muka −y. Tanpa bendera, nomor, lambang, atau tulisan.
import { pabrikCerita, tulisCerita, gab, luwes, acak, gunung, kotak, silinder, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, KROM, BESI, f, bubutY as bubutBalik } from './alat-cerita.mjs';
import { Kapal, ALAT as A, bubut, loftZ, deretan, dua, GELAP, prismaX } from './kit-alut-laut.mjs';
import { resepSelam } from './kit-alut-laut-36.mjs';
import { ASET as RUANG } from './kit-alut-laut-7.mjs';
import { torpedo } from './kit-johnston.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '046 Venturer', LAUT = { keluarga: 'laut', px: 2048 };
const bubutY = (T, x, y, z, seg) => bubutBalik(T.map(([r, q]) => [r, -q]).reverse(), x, y, z, seg);
const KUN = CAT('#a8843f', .35, .8), EBONIT = CAT('#17181a', .45), GADING = M('paint', hex('#e9e3cd'), .5), KAYU = M('wood', hex('#7a5230'), .7), KERTAS = M('paper', hex('#e4dcc4'), .95), KARET = M('rubber', hex('#1a1a1b'), .85), ABU = CAT('#7f898c', .6), MERAH = CAT('#a83328', .5);

/* ================= 1. DUA KAPAL SELAM ================= */
buat('kapal-selam-inggris-43', { nama: 'HMS Venturer', kelompok: KEL, acuan: 'HMS Venturer, kelas V (62,3 × 4,9 m; bentuk rinci dari ingatan)', tahun: 1943, ukuran: [4.9, 62.3, 0], kelas: Kapal, draf: 4.7, halus: 32, lukis: LAUT }, K => {
  resepSelam([4.9, 62.3, 13.4], { c: '#5d6c74', t: '#2d3336', T: 4.7, zc: 2.95, dek: 6.1, naik: 1.15, wd: 1.35, lubang: 52, sirip: [.115, 5.3], m: [.43, .5, 1.9, 2.4], bahu: [.4, .55, 1.25, 1], mr: [[.345, .8]], tm: [[.522, 1.9, 2.8, 8.1, 1.9]], a: [['oerlikon', .524, 8.1, 180]], ti: [['peri', -1.9, 5.2], ['peri', -1.05, 4.4], ['antena', -.2, 3.8, .4]], pk: [.15, .28, .62, .8] }, (K, { c, z, zd }) => {
    // penyangga periskop yang khas kelas U/V dan antena bingkai
    const y = K.y(.45); K.add('gunting_periskop', gab([[-.34, -1.3], [.34, -1.3], [-.34, .35], [.34, .35]].map(([x, d]) => pipa([[x, y + d, z], [x * .45, y - .4 + (d < -1 ? -.1 : .45), z + 2.5]], .07)).concat([kotak(.45, 1.3, .1, 0, y - .3, z + 2.45, .03), kotak(.6, 1.6, .08, 0, y - .4, z + 1.3, .03)])), c);
    // empat mulut torpedo di haluan (dua bertumpuk tiap sisi) dengan garis tutupnya
    K.add('sekrup_lunas', gab([.3, .5, .7].map(u => kotak(.3, 5, .22, 0, K.y(u), .1, .05))), CAT('#2d3336', .8));
  })(K);
});
buat('kapal-selam-samudra-43', { nama: 'U-864', kelompok: KEL, acuan: 'U-864, tipe IXD2 (87,6 × 7,5 m) dengan pipa napas; bentuk rinci dari ingatan', tahun: 1943, ukuran: [7.5, 87.6, 0], kelas: Kapal, draf: 5.35, halus: 32, lukis: LAUT }, K => {
  resepSelam([7.5, 87.6, 15.5], { c: '#7c878b', t: '#3a3432', T: 5.35, zc: 3.7, dek: 7.5, naik: 1.25, wd: 2.5, lubang: 84, m: [.43, .48, 2.4, 2.6], bahu: [.405, .56, 1.7, 1], mr: [], tm: [[.508, 3.1, 4.6, 10.2, 2.7], [.553, 2.8, 4.8, 8.9, 1.4]], a: [['bofors2', .508, 10.2, 180], ['bofors2', .554, 8.9, 180]], ti: [['peri', -2.4, 5], ['peri', -1.5, 3.4]], pelana: [.19, .79, 1.2, 4], pk: [.12, .22, .34, .6, .72, .84] }, (K, { c, z, zd }) => {
    // pipa napas (snorkel) tegak di kanan depan menara, rebah ke alur di dek kalau tidak dipakai
    const y = K.y(.418); K.poros.napas = [1.15, zd + .3, -y]; K.gerak.napas = ['x', -1.5, 0];
    K.add('r_napas_pipa', gab([silinder(.17, 7.8, 1.15, y, zd + 4.2, 'z', 22), silinder(.09, 7.4, 1.15, y + .24, zd + 4, 'z', 16), silinder(.24, .5, 1.15, y, zd + .35, 'x', 20)]), ABU); K.add('r_napas_kepala', gab([silinder(.3, .7, 1.15, y, zd + 8.3, 'z', 24), bola(.3, .3, .2, 1.15, y, zd + 8.65, 20), kotak(.34, .55, .24, 1.15, y + .4, zd + 7.8, .06)]), CAT('#4c5558', .7)); K.add('alur_napas', kotak(.5, 8.4, .06, 1.15, y - 4, zd + .02, .02), GELAP);
    K.add('sepatu_menara', gab([1, -1].map(s => pipa(deretan(-2.6, 2.2, 8).map(q => [s * (1.22 + .02 * q), K.y(.455) + q, z + 1.15]), .035))), ABU);
    [[.2], [.72]].forEach(([u]) => K.add('peti_kedap', gab([-1, 1].map(s => silinder(.36, 4.6, s * .75, K.y(u), K.dz(u) + .1, 'y', 20))), CAT('#59646a', .7)));   // tabung torpedo cadangan di dek
  })(K);
});
buat('torpedo-inggris-43', { nama: 'Torpedo kapal selam Inggris', kelompok: KEL, acuan: 'Torpedo Mk VIII (6,58 m × 533 mm)', tahun: 1943, ukuran: [0, 6.58, 0], halus: 32, lukis: LAUT }, K => {
  K.titik.poros = [[0, 0, 0]]; const n0 = K.isi.length; torpedo(K, 'r_putar_', [0, 0, 0]); K.isi.slice(n0).forEach(q => { q.bentuk = `(${q.bentuk}) | scale(1,.8988,1)`; if (/kepala$/.test(q.nama)) q.bahan = CAT('#6b4a34', .5, .3); if (/badan$/.test(q.nama)) q.bahan = CAT('#59625f', .4, .5); }); K.poros.putar = [0, 0, 0]; K.gerak.putar = ['z', 0, 99];
});

/* ================= 2. PENDENGAR BAWAH AIR ================= */
/** pelantang telinga; pusat di antara kedua telinga, bando ke atas */
const pelantang = (awal = '') => [
  [awal + 'bando', gab([-.012, .012].map(y => pipa(deret(-88, 88, 19).map(a => [.083 * Math.sin(a * Math.PI / 180), y, .02 + .098 * Math.cos(a * Math.PI / 180)]), .0022))), KROM], [awal + 'bando_kulit', `sheet([${deret(-62, 62, 13).map(a => `[${[-.014, 0, .014].map(y => `(${f(.0855 * Math.sin(a * Math.PI / 180))},${f(y)},${f(.02 + .1005 * Math.cos(a * Math.PI / 180))})`).join(',')}]`).join(',')}], t=.004)`, M('leather', hex('#5a3a24'), .7)],
  [awal + 'lengan', gab([-1, 1].flatMap(s => [kotak(.006, .034, .03, s * .084, 0, .022, .002), pipa([[s * .086, -.026, 0], [s * .088, -.03, .012], [s * .088, 0, .02], [s * .088, .03, .012], [s * .086, .026, 0]], .0022)])), KROM],
  [awal + 'cangkang', gab([-1, 1].map(s => `${bubut([[0, 0], [.03, 0], [.034, .004], [.034, .014], [.026, .02], [.012, .023], [0, .023]], 32)} | rot(0,${s * 90},0) | move(${s * .074},0,0)`)), EBONIT], [awal + 'bantal', gab([-1, 1].map(s => `torus(.024,.0105,segs=32,rings=14) | rot(0,90,0) | move(${s * .067},0,0)`)), KARET], [awal + 'kisi', gab([-1, 1].map(s => silinder(.02, .004, s * .068, 0, 0, 'x', 24))), CAT('#2b2d2f', .6)],
  [awal + 'kabel', gab([luwes([[-.092, 0, -.012], [-.1, -.01, -.08], [-.03, -.02, -.17], [0, -.01, -.24]], .0024), luwes([[.092, 0, -.012], [.1, -.01, -.08], [.03, -.02, -.17], [0, -.01, -.24]], .0024), luwes([[0, -.01, -.24], [.01, .0, -.32], [.0, .02, -.4]], .0034)]), M('fabric', hex('#3a2f26'), .95)]];
buat('pelantang-telinga-43', { nama: 'Alat dengar telinga', kelompok: KEL, acuan: 'Pelantang telinga hidrofon 1940-an (umum)', tahun: 1943, halus: 24, lukis: { px: 1024 } }, K => { pelantang().forEach(q => K.add(...q)); K.titik.pegang = [[0, 0, 0]]; });
/** meja pendengar menghadap +y (juru di +y): kotak penerima, roda pencari arah, buku catatan */
const mejaDengar = (id = '') => { const B = 'r_' + id + 'arah_', yk = .0, L = [];
  L.push(['dengar_meja', gab([kotak(.86, .56, .035, 0, .06, .76, .008), ...[-.4, .4].flatMap(x => [-.18, .3].map(y => kotak(.04, .04, .745, x, y, .372, .005))), kotak(.8, .03, .1, 0, .31, .7, .005), kotak(.8, .03, .06, 0, -.18, .2, .005)]), KAYU]);
  L.push(['dengar_kotak', `${kotak(.8, .26, .62, 0, -.09, 1.09, .015)} | cut(${kotak(.7, .02, .52, 0, .045, 1.09, .01)})`, ABU]); L.push(['dengar_muka', kotak(.7, .012, .52, 0, .034, 1.09, .006), EBONIT]);
  L.push(['dengar_sekrup', gab([-.37, .37].flatMap(x => [.82, 1.09, 1.36].map(z => silinder(.009, .012, x, .042, z, 'y', 10)))), KROM]);
  // piringan arah 0–360 dengan roda tangan
  const cx = -.13, cz = 1.12; L.push(['dengar_piring', silinder(.165, .008, cx, .044, cz, 'y', 56), GADING]); L.push(['dengar_garis', gab(deret(0, 355, 72).map((a, i) => `${kotak(i % 6 ? .0015 : .003, .003, i % 6 ? .01 : .02, 0, 0, i % 6 ? .154 : .149)} | rot(0,${a},0) | move(${cx},.0485,${cz})`)), HITAM]); L.push(['dengar_cincin', `${silinder(.176, .02, cx, .044, cz, 'y', 56)} | cut(${silinder(.164, .06, cx, .05, cz, 'y', 56)})`, KUN]);
  L.push([B + 'jarum', gab([`extrude2d([(-.006,0),(.006,0),(0,.142)], z0=-.002, z1=.002) | rot(90,0,0) | move(${cx},.054,${cz})`]), MERAH]);
  L.push([B + 'roda', gab([`torus(.092,.009,segs=44,rings=12) | rot(90,0,0) | move(${cx},.105,${cz})`, ...[0, 60, 120].map(a => `${kotak(.18, .008, .012, 0, 0, 0, .003)} | rot(0,${a},0) | move(${cx},.105,${cz})`), silinder(.02, .07, cx, .085, cz, 'y', 24), silinder(.009, .045, cx + .092, .13, cz, 'y', 16), bola(.012, .012, .012, cx + .092, .152, cz, 14)]), EBONIT]);
  // meter, kenop, saklar, lampu
  L.push(['dengar_meter', `${silinder(.052, .02, .22, .046, 1.24, 'y', 36)}`, EBONIT], ['dengar_metermuka', silinder(.044, .004, .22, .0575, 1.24, 'y', 36), GADING], ['dengar_meterjarum', gab([kotak(.002, .003, .038, .2, .0605, 1.247, 0, [0, -30, 0]), ...deret(-50, 50, 9).map(a => `${kotak(.0015, .002, .008, 0, 0, .037)} | rot(0,${a},0) | move(.22,.0603,1.236)`)]), HITAM]);
  L.push(['dengar_kenop', gab([[.15, 1.09, .024], [.23, 1.09, .024], [.31, 1.09, .016], [.15, .98, .02], [.23, .98, .03], [-.29, .9, .02], [-.2, .9, .016]].flatMap(([x, z, r]) => [`cyl(${r},.026,segs=20,axis=y) | move(${x},.054,${z})`, kotak(.004, .004, r * .8, x, .068, z + r * .4)])), KUN]); L.push(['dengar_saklar', gab([-.08, -.03, .02].map(x => `${silinder(.007, .02, x, .048, .9, 'y', 12)} | add(${kotak(.006, .03, .006, x, .066, .904, .002, [-18, 0, 0])})`)), KROM]); L.push(['dengar_lampu', gab([bola(.011, .009, .011, .31, .046, .98, 14)]), M('skyglass', hex('#d8452c'), .3)]);
  L.push(['dengar_buku', kotak(.2, .26, .008, .24, .2, .782, .002, [0, 0, -12]), KERTAS], ['dengar_bukugaris', gab(deret(-.1, .1, 11).map(y => `${kotak(.16, .0012, .001, 0, y, 0)} | rot(0,0,-12) | move(.24,.2,.7868)`)), CAT('#5b6d86', .9)], ['dengar_pensil', `${bubut([[0, -.08], [.0008, -.08], [.0038, -.066], [.0038, .08], [0, .08]], 8)} | rot(90,0,28) | move(.2,.2,.7915)`, CAT('#b98b2f', .5)]);
  L.push(['dengar_kait', pipa([[-.4, .02, 1.3], [-.44, .02, 1.3], [-.46, .02, 1.28], [-.47, .02, 1.31]], .005), KROM]); return L; };
buat('pos-pendengar-selam-43', { nama: 'Meja pendengar bawah air', kelompok: KEL, acuan: 'Alat hidrofon Type 129 (susunan perkiraan)', tahun: 1943, halus: 24, lukis: { px: 2048, lepas: 'arah' } }, K => {
  // muka asetnya −y: seluruh meja diputar 180° supaya juru duduk di −y
  mejaDengar().forEach(([n, b, m]) => K.add(n, `(${b}) | rot(0,0,180)`, m)); pelantang('r_pelantang_').forEach(([n, b, m]) => K.add(n, `(${b}) | rot(90,0,0) | rot(0,0,35) | move(.06,-.2,.808)`, m));
  K.poros.arah = [.13, 1.12, 0]; K.gerak.arah = ['z', 0, 99]; K.poros.pelantang = [.06, .81, .2]; K.gerak.pelantang = ['y', -3, 3]; K.titik.duduk = [[0, .46, .62, Math.PI, 'juru dengar']];
});

/* ================= 3. PANEL BATERAI ================= */
buat('panel-baterai-selam-43', { nama: 'Panel baterai kapal selam', kelompok: KEL, acuan: 'Papan saklar motor listrik kapal selam 1940-an (umum)', tahun: 1943, halus: 28, lukis: { px: 2048, lepas: 'jarum' } }, K => {
  const W = 1.5, z0 = .35, H = 1.45; K.add('rangka', gab([[-1, 1].map(s => kotak(.06, .1, 1.95, s * W / 2, .02, .975, .008)), kotak(W + .12, .12, .06, 0, .02, 1.94, .01), kotak(W + .12, .12, .06, 0, .02, .32, .01), kotak(W + .2, .42, .08, 0, .1, .04, .01)].flat()), ABU); K.add('papan', kotak(W - .04, .045, H, 0, 0, z0 + H / 2 + .02, .006), EBONIT); K.add('baut', gab([-.68, .68].flatMap(x => deret(.45, 1.78, 5).map(z => silinder(.013, .014, x, -.028, z, 'y', 10)))), KUN);
  // tiga alat ukur besar; jarumnya bagian sendiri
  [[-.46, 1.5, .17], [0, 1.5, .2], [.46, 1.5, .17]].forEach(([x, z, r], i) => {
    K.add('ukur_badan', `${bubutY([[0, -.055], [r * .9, -.055], [r, -.045], [r, -.02], [r * 1.06, -.02], [r * 1.06, 0], [0, 0]], x, -.02, z, 48)} | cut(${silinder(r * .88, .05, x, -.07, z, 'y', 48)})`, KUN); K.add('ukur_muka', silinder(r * .885, .004, x, -.046, z, 'y', 48), GADING);
    const g = deret(-120, 120, 25); K.add('ukur_garis', gab(g.map((a, k) => `${kotak(k % 4 ? .0022 : .0045, .002, r * (k % 4 ? .07 : .13), 0, 0, r * (k % 4 ? .78 : .75))} | rot(0,${f(a)},0) | move(${x},-.0485,${z})`)), HITAM);
    K.add('ukur_merah', gab(deret(-120, -80, 14).map(a => `${kotak(.0075 * r / .17, .0016, r * .05, 0, 0, r * .66)} | rot(0,${f(a)},0) | move(${x},-.0486,${z})`)), MERAH);
    K.add(`r_jarum${i + 1}_batang`, gab([`extrude2d([(-.006,-.03),(.006,-.03),(.0012,${f(r * .72)}),(-.0012,${f(r * .72)})], z0=-.0015, z1=.0015) | rot(90,0,0) | move(${x},-.053,${z})`, silinder(.014, .01, x, -.054, z, 'y', 20)]), HITAM); K.poros[`jarum${i + 1}`] = [x, z, .053]; K.gerak[`jarum${i + 1}`] = ['z', -2.1, 2.1];
  });
  // saklar pisau: dua bilah tembaga, gagang hitam; tuas sebagai bagian yang bisa dibuka
  const TB = CAT('#b0653a', .35, .9), X = deret(-.52, .52, 5); X.forEach((x, i) => { K.add('saklar_jepit', gab([-.045, .045].flatMap(d => [.72, 1.06].flatMap(z => [-.007, .007].map(e => kotak(.004, .05, .05, x + d + e, -.045, z, .001))).concat([.72, 1.06].map(z => kotak(.034, .012, .07, x + d, -.028, z, .002))))), TB); K.add(`r_saklar${i + 1}_bilah`, gab([-.045, .045].map(d => kotak(.007, .036, .4, x + d, -.055, .89, .001))), TB); K.add(`r_saklar${i + 1}_gagang`, gab([kotak(.13, .03, .035, x, -.06, 1.1, .006), silinder(.013, .1, x, -.11, 1.1, 'y', 20), bola(.019, .019, .019, x, -.165, 1.1, 18)]), EBONIT); K.poros[`saklar${i + 1}`] = [x, .72, .05]; K.gerak[`saklar${i + 1}`] = ['x', 0, 1.3]; });
  K.add('sekering', gab(deret(-.56, .56, 9).map(x => silinder(.02, .13, x, -.05, .52, 'z', 20))), CAT('#d8d2bd', .6)); K.add('sekering_ujung', gab(deret(-.56, .56, 9).flatMap(x => [.45, .59].map(z => silinder(.022, .02, x, -.05, z, 'z', 20)))), KUN); K.add('lampu', gab([-.23, .23].map(x => bola(.02, .016, .02, x, -.03, 1.74, 18))), M('skyglass', hex('#d8452c'), .3)); K.add('lampu_cincin', gab([-.23, .23].map(x => `torus(.022,.005,segs=24,rings=8) | rot(90,0,0) | move(${x},-.026,1.74)`)), KUN);
  K.add('kabel', gab(deret(-.55, .55, 7).map((x, i) => pipa([[x, .06, .4], [x, .1, .2], [x + .02 * (i - 3), .2, .09]], .022))), KARET); K.add('rel_tangan', gab([pipa([[-.7, -.16, .98 - .72], [.7, -.16, .26]], .016), ...[-.7, .7].map(x => pipa([[x, -.16, .26], [x, 0, .3]], .014))]), KUN);
});

/* ================= 4. PETA KEJARAN DAN ALAT GAMBAR ================= */
// Satu lembar kertas 0,96 × 0,64 m. Garis lawan dipecah per ruas supaya bisa muncul satu per satu: r_lawan1–8, r_tebak1–7, r_titik, r_kita.
buat('peta-kejar-selam', { nama: 'Peta kejar-kejaran', kelompok: KEL, acuan: 'Lembar plot posisi kapal selam (dibuat sendiri; garis pantai umum)', tahun: 1945, halus: 24, lukis: { px: 2048, lepas: 1 } }, K => {
  const W = .96, D = .64, z = .021, garis = (a, b, w, m, n, h = .0006) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); K.add(n, `${kotak(l, w, h, 0, 0, 0)} | rot(0,0,${f(Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.2958)}) | move(${f((a[0] + b[0]) / 2)},${f((a[1] + b[1]) / 2)},${f(z + h / 2 + .0002)})`, m); };
  K.add('papan', kotak(1.08, .74, .018, 0, 0, .009, .004), KAYU); K.add('kertas', kotak(W, D, .002, 0, 0, z - .001, .0004), KERTAS); const TIPIS = CAT('#9a9c8d', .95), BIRU = CAT('#5d7f94', .95), TINTA = CAT('#20242b', .9), MR = CAT('#b2362a', .85);
  deret(-.4, .4, 9).forEach(x => garis([x, -D / 2 + .03], [x, D / 2 - .03], .0009, TIPIS, 'kisi')); deret(-.25, .25, 6).forEach(y => garis([-W / 2 + .03, y], [W / 2 - .03, y], .0009, TIPIS, 'kisi', .0004));
  // garis pantai timur berteluk dan garis kedalaman
  const pantai = t => [.36 + .035 * gunung(t * 9, 1, 3, 4) + .02 * Math.sin(t * 14), -.29 + .58 * t], jal = (g, n) => deret(0, 1, 64).map(t => { const [x, y] = pantai(t); return [x - g - .02 * g * 10 * gunung(t * 5, g * 20, 2, 7), y, z + .0008]; }); K.add('pantai', pipa(jal(0), .0011), TINTA); [.05, .1, .17].forEach(g => K.add('kedalaman', pipa(jal(g), .0006), BIRU));
  K.add('darat', `sheet([${deret(0, 1, 64).map(t => { const [x, y] = pantai(t); return `[${[x, (x + .45) / 2, .45].map(v => `(${f(v)},${f(y)},${f(z + .0003)})`).join(',')}]`; }).join(',')}], t=.0004)`, CAT('#cdbd8e', .95));
  // mawar arah
  K.add('mawar', gab([`torus(.055,.0007,segs=64,rings=6) | move(-.36,.2,${z + .0006})`, `torus(.047,.0005,segs=64,rings=6) | move(-.36,.2,${z + .0006})`, ...deret(0, 345, 24).map((a, i) => `${kotak(.0009, i % 6 ? .006 : .02, .0006, 0, i % 6 ? .051 : .055, 0)} | rot(0,0,${a}) | move(-.36,.2,${z + .0006})`)]), BIRU);
  // jejak lawan zigzag (merah), jejak kita (tinta), tebakan putus-putus, titik kosong di depan
  const L = [[.25, .25], [.17, .17], [.2, .09], [.09, .04], [.12, -.05], [.0, -.07], [.03, -.16], [-.08, -.16], [-.06, -.235]]; L.slice(0, -1).forEach((a, i) => { garis(a, L[i + 1], .0032, MR, `r_lawan${i + 1}_garis`, .0009); K.add(`r_lawan${i + 1}_titik`, silinder(.0048, .0012, a[0], a[1], z + .0007, 'z', 20), MR); K.poros[`lawan${i + 1}`] = [a[0], z, -a[1]]; });
  const Q = [[.1, .235], [.03, .13], [-.06, .03], [-.17, -.04]]; Q.slice(0, -1).forEach((a, i) => garis(a, Q[i + 1], .0026, TINTA, 'r_kita_garis', .0008)); K.add('r_kita_titik', gab(Q.map(q => silinder(.004, .0011, q[0], q[1], z + .0007, 'z', 20))), TINTA); K.poros.kita = [0, z, 0];
  const T0 = L[8], T1 = [-.265, -.262]; deret(0, 6, 7).forEach(i => { const a = i / 7 + .03, b = a + .085, p = t => [T0[0] + (T1[0] - T0[0]) * t, T0[1] + (T1[1] - T0[1]) * t]; garis(p(a), p(b), .003, TINTA, `r_tebak${i + 1}_garis`, .001); K.poros[`tebak${i + 1}`] = [0, z, 0]; });
  K.add('r_titik_silang', gab([45, -45].map(a => `${kotak(.026, .0032, .001, 0, 0, 0)} | rot(0,0,${a}) | move(${T1[0]},${T1[1]},${z + .0008})`).concat([`torus(.019,.0011,segs=40,rings=6) | move(${T1[0]},${T1[1]},${z + .0009})`])), TINTA); K.poros.titik = [T1[0], z, -T1[1]];
  // pensil tegak miring (ujungnya di poros), penggaris sejajar, busur, jam henti
  const pj = .175; K.add('r_pensil_kayu', `${bubut([[0, .018], [.0037, .018], [.0037, pj - .016], [0, pj - .016]], 6)} | rot(-34,0,38) | move(${f(T0[0])},${f(T0[1])},${f(z + .001)})`, CAT('#b98b2f', .45)); K.add('r_pensil_ujung', `${bubut([[0, .004], [.0009, .004], [.0037, .0181], [0, .0181]], 12)} | rot(-34,0,38) | move(${f(T0[0])},${f(T0[1])},${f(z + .001)})`, CAT('#d9b98c', .8)); K.add('r_pensil_arang', `${bubut([[0, 0], [.0003, 0], [.0011, .0045], [0, .0045]], 10)} | rot(-34,0,38) | move(${f(T0[0])},${f(T0[1])},${f(z + .001)})`, HITAM); K.add('r_pensil_logam', `${bubut([[0, pj - .0165], [.004, pj - .0165], [.004, pj - .006], [0, pj - .006]], 16)} | rot(-34,0,38) | move(${f(T0[0])},${f(T0[1])},${f(z + .001)})`, KUN); K.add('r_pensil_hapus', `${bubut([[0, pj - .0062], [.0035, pj - .0062], [.0033, pj], [0, pj + .001]], 16)} | rot(-34,0,38) | move(${f(T0[0])},${f(T0[1])},${f(z + .001)})`, CAT('#a5564c', .8)); K.poros.pensil = [T0[0], z, -T0[1]]; K.gerak.pensil = ['px', -.4, .4];
  K.add('penggaris', gab([kotak(.36, .036, .004, -.2, -.125, z + .0024, .001, [0, 0, 8]), kotak(.36, .036, .004, -.205, -.075, z + .0024, .001, [0, 0, 8])]), EBONIT); K.add('penggaris_lengan', gab([-.32, -.1].flatMap(x => [`${kotak(.01, .072, .0025, x, -.1 + (x + .2) * .14, z + .0062, .001, [0, 0, 24])}`])), KUN); 
  K.add('jam_henti', gab([silinder(.027, .012, .28, -.21, z + .0062, 'z', 40), silinder(.0045, .01, .28, -.178, z + .0062, 'y', 16), `torus(.008,.0013,segs=24,rings=8) | move(.28,-.165,${z + .006})`]), KROM); K.add('jam_henti_muka', silinder(.0238, .001, .28, -.21, z + .0126, 'z', 40), GADING); K.add('jam_henti_garis', gab(deret(0, 330, 12).map(a => `${kotak(.0009, .004, .0005, 0, .02, 0)} | rot(0,0,${a}) | move(.28,-.21,${z + .0134})`)), HITAM); K.add('r_detik_jarum', gab([kotak(.0011, .02, .0006, .28, -.202, z + .0142), silinder(.0018, .0012, .28, -.21, z + .0142, 'z', 12)]), MR); K.poros.detik = [.28, z, .21]; K.gerak.detik = ['y', 0, 99];
  K.add('jangka', gab([pipa([[-.42, -.02, z + .003], [-.4, .07, z + .012]], .0026), pipa([[-.37, -.02, z + .003], [-.4, .07, z + .012]], .0026), bola(.006, .006, .006, -.4, .072, z + .012, 14)]), KUN);
});

/* ================= 5. RUANG KENDALI INGGRIS ================= */
// Dari ruang kendali stok, diubah: cat putih gading, pojok kanan belakang jadi meja pendengar, lampu merah, kursi pengemudi selam bundar kulit. Atap dan dinding dekat kamera bisa disembunyikan (bukaa, bukab).
buat('ruang-kendali-selam-inggris-43', { nama: 'Ruang kendali kapal selam Inggris', kelompok: KEL, acuan: 'Ruang kendali kapal selam kelas U/V (susunan perkiraan, dari ruang stok)', tahun: 1943, halus: 28, buka: ['bukab', 'bukaa'], kelas: Kapal, lukis: { px: 2048, lepas: 'arah', keluarga: 'laut' } }, K => {
  Object.assign(K, { L: 30, B: 10, D: 1, T: 0, y: v => v, dz: () => 0 }); RUANG['ruang-kapal-selam-kendali-41'].buat(K); delete K.titik.duduk; K.titik = {};
  const buang = /^(manifol_trim|katup_trim|jam_trim|pompa|r_bukab_masker|pemadam)/, LAMPU_M = M('skyglass', hex('#ff3a24'), .3), PUTIH_G = CAT('#dcd9cb', .55); K.isi = K.isi.filter(q => !q.nama || !buang.test(q.nama));
  const KREM = new Set(K.isi.filter(q => /kulit_kanan|kulit_kiri|kulit_atas|gading|sekat|panel_kemudi|rangka_katup/.test(q.nama)).map(q => q.bahan)); K.isi.forEach(q => { if (KREM.has(q.bahan)) q.bahan = PUTIH_G; if (/lampu_1$|bohlam/.test(q.nama)) q.bahan = LAMPU_M; });
  // meja pendengar di dinding kanan belakang, juru menghadap +x
  const px = 1.42, py = 1.72; mejaDengar('d').forEach(([n, b, m]) => K.add(n.replace('r_d', 'r_'), `(${b}) | rot(0,0,90) | move(${px},${py},0)`, m)); K.poros.arah = [px - .05, 1.12, -(py - .13)]; K.gerak.arah = ['x', 0, 99];
  K.add('bangku_dengar', gab([silinder(.17, .05, .72, py, .46, 'z', 32), silinder(.03, .42, .72, py, .22, 'z', 16), silinder(.16, .03, .72, py, .015, 'z', 28)]), CAT('#5a3a24', .7));
  pelantang('gantung_').forEach(([n, b, m]) => K.add(n, `(${b}) | rot(90,0,0) | move(${px - .22},${py + .06},.806)`, m));
  // papan ukur kedalaman besar di antara dua roda kemudi, pipa suara, tabel
  [[-1.2, -2.86], [1.35, 2.86]].forEach(([x, y]) => { const s = Math.sign(y); K.add('pipa_suara', pipa([[x, y, 0], [x, y, 1.45], [x, y - s * .08, 1.52]], .025), KUN); K.add('corong_suara', `cone(.024,.068,.1,segs=22) | cut(cone(.02,.063,.1,segs=22) | move(0,0,.014)) | move(0,0,.05) | rot(${s * 55},0,0) | move(${x},${f(y - s * .075)},1.512)`, KUN); });
  K.titik.duduk = [[.72, .485, -py, Math.PI / 2, 'juru dengar'], [1.0, .46, .95, Math.PI / 2, 'juru kemudi selam depan'], [1.0, .46, -.15, Math.PI / 2, 'juru kemudi selam belakang']]; K.titik.berdiri = [[0, 0, -.75, 0, 'kapten di periskop'], [-1.0, 0, .45, -Math.PI / 2, 'juru peta'], [-1.05, 0, -1.7, -Math.PI / 2, 'juru katup']]; K.titik.kamera = [[-.75, 1.75, -2.6, .9, 1.1, -1], [-1.3, 1.7, 2.3, .7, 1.2, -.5]];
});

/* ================= JAM DINDING ================= */
buat('jam-dinding-selam-43', { nama: 'Jam dinding kapal selam', kelompok: KEL, acuan: 'Jam sekat kuningan kapal (muka 20 cm, umum, tanpa merek)', tahun: 1943, halus: 34, buka: [], lukis: { px: 1024, lepas: 1 } }, K => {
  const r = .1, z = .15; K.add('papan', silinder(.15, .02, 0, .0, z, 'y', 64), KAYU); K.add('badan', bubutY([[0, -.012], [.118, -.012], [.122, -.02], [.122, -.028], [.112, -.034], [.112, -.06], [.104, -.068], [.1, -.066], [.1, -.045], [0, -.045]], 0, 0, z, 64), KUN); K.add('engsel', gab([silinder(.007, .04, -.119, -.045, z, 'z', 18), kotak(.02, .01, .016, .12, -.045, z, .003)]), KUN); K.ulang('sekrup', silinder(.006, .006, 0, -.0125, 0, 'y', 14), [45, 135, 225, 315].map(a => [.137 * Math.cos(a / 57.2958), 0, z + .137 * Math.sin(a / 57.2958)]), KUN);
  K.add('muka', silinder(r * .985, .003, 0, -.0465, z, 'y', 60), GADING); K.add('garis', gab(deret(0, 354, 60).map((a, i) => `${kotak(i % 5 ? .0011 : .0034, .001, i % 5 ? .005 : .014, 0, 0, i % 5 ? .0915 : .087)} | rot(0,${a},0) | move(0,-.0484,${z})`)), HITAM);
  // poros di pusat; nol = jam dua belas. Putar searah jarum jam = nilai z negatif.
  [['jarumjam', .052, .0045, -.0508, HITAM], ['jarummenit', .08, .0034, -.0532, HITAM], ['jarumdetik', .084, .0012, -.0554, MERAH]].forEach(([id, l, w, y, b]) => { K.poros[id] = [0, z, -y]; K.gerak[id] = ['z', -40, 0]; K.add(`r_${id}_batang`, gab([`extrude2d([(${-w},-.018),(${w},-.018),(${w},${l * .8}),(0,${l}),(${-w},${l * .8})], z0=-.0006, z1=.0006) | rot(90,0,0) | move(0,${y},${z})`, silinder(.0065, .0012, 0, y, z, 'y', 24)]), b); }); K.add('paku_tengah', silinder(.0035, .012, 0, -.053, z, 'y', 18), KUN);
  K.titik.poros = [[0, z, 0]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-venturer.mjs', ASET);
