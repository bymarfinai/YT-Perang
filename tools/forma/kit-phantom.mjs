#!/usr/bin/env node
// Kit episode 063 (Pardo's Push, 10 Maret 1967): kokpit jet dua awak dari dalam, dua jet yang rusak (bentuk dari stok jet-serbaguna-dua-awak-67), dan medali dalam kotak.
// Pakai: node tools/forma/kit-phantom.mjs [kunci…]. Hidung −y, z atas, lantai z = 0, meter. Kiri pilot = x positif. Tanpa lambang, nomor, atau tulisan selain angka jam.
import { pabrikCerita, tulisCerita, hancur, lubangPeluru, titikDiStok, gab, acak, kotak, silinder, bola, pipa, deret, CAT, M, hex, HITAM, KROM, BESI, f } from './alat-cerita.mjs';
import { kabin, kacaCincin, titikCincin, kulitCincin, panel, tongkat, pedal, radio, bidikPantul, jamGerak, lampuPeringatan, tuasMesin, sakelarBesar, kursiLontar, kacaDepan, loreng, bantal, kump, badan, luwes, pipaH, KUSUT, BENING, ALU, KARET } from './alat-kokpit.mjs';
import { DATA as JET2 } from './kit-alut-jet-2.mjs';
import { bacaStok } from './alat-bangkai.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '063 Pardo';
const PAPAN = CAT('#34393b', .72), ABU = CAT('#7b8284', .7), ABU_TUA = CAT('#4c5254', .7), LORENG_HIJAU = CAT('#4a5538', .75), LORENG_COKLAT = CAT('#8d7a58', .75);

/* ================= 1. KOKPIT ================= */
// Acuan: kokpit depan F-4C/D: bidikan pantul, layar radar bundar di tengah atas, cakrawala buatan besar di bawahnya, jam mesin berpasangan di kanan, dua tuas mesin di kiri, kursi lontar bergelang loreng.
// Dua tempat duduk berderet; kanopi terpisah berengsel di belakang (r_kanopi, r_kanopib: x negatif = terbuka).
// Ukuran perkiraan: lebar dalam ±0,88 m di ambang, jarak dua kursi 1,6 m.
buat('kokpit-jet-dua-awak-67', { nama: 'Kokpit jet dua awak', kelompok: KEL, acuan: 'Kokpit F-4C/D Phantom II (letak jam perkiraan)', tahun: 1967, halus: 32, buka: ['luar'], lukis: { keluarga: 'udara', px: 2048, lepas: 'bensin|tinggi|kanopi|retak|tongkat|gas|pedal|mesin|api|awas|kait', bagian: { tudung: { aus: -2 }, ...Object.fromEntries('panel panelb panel_tepi panelb_tepi panel_bawah_tepi panel_sakelar panelb_sakelar gas1_gagang gas2_gagang gas_alas gas_celah gas1_batang gas2_batang mesin1_tuas mesin2_tuas mesin_dudukan mesin_kotak konsol_muka konsol_kenop konsol_tombol api1_rumah api2_rumah awas_rumah kaitgagang bidik tudung_tepi cakrawala_bingkai lontar_tarik lontar_bawah'.split(' ').map(k => [k, { pola: 'polos' }])) } } }, K => {
  const zs = 1.0, st = [[-1.05, .4, .8, zs, .7], [-.5, .435, .84, zs, .7], [.2, .445, .86, zs, .7], [1.0, .445, .86, zs, .7], [1.9, .435, .85, zs, .7], [2.75, .41, .82, zs, .72]];
  kabin(K, { st, dalam: ABU, luar: LORENG_HIJAU, gading: [-.75, -.3, .6, 1.2, 1.7, 2.3], senar: [200, 222, 318, 340] });
  K.add('lantai', gab([[-.2, 1.2], [1.75, 1.5]].map(([y, p]) => kotak(.46, p, .02, 0, y, .165, .004))), ABU_TUA);
  K.add('ambang', gab([-1, 1].map(s => pipaH([[s * .405, -1.05, zs], [s * .44, -.5, zs], [s * .45, .4, zs], [s * .45, 1.2, zs], [s * .415, 2.75, zs]], .02, 8))), ABU_TUA);

  // panel depan: tepi mengikuti tudung
  const y0 = -.62;
  panel(K, 'panel', { y: y0, warna: PAPAN, tepi: [[-.4, .52], [-.14, .52], [-.14, .46], [.14, .46], [.14, .52], [.4, .52], [.42, .62], [.42, .86], [.33, .97], [.13, 1.02], [-.13, 1.02], [-.33, .97], [-.42, .86], [-.42, .62]],
    jam: [[.24, .89, .05, 40], [.24, .765, .05, -30], [.13, .765, .044, 100], [.13, .66, .044, 15], [.24, .65, .042, -75], [.345, .82, .038, 60], [.345, .72, .038, -10], [.345, .63, .036, 130], [-.27, .775, .038, -35], [-.355, .775, .038, -32], [-.27, .685, .038, 48], [-.355, .685, .038, 44], [-.27, .597, .034, 10], [-.355, .597, .034, 12], [-.13, .66, .044, -60]],
    sakelar: [[.1, .5], [.06, .5], [.02, .5], [-.02, .5], [-.06, .5], [-.1, .5], [.3, .55], [.35, .55]] });
  jamGerak(K, 'bensin', [-.3, y0 + .006, .878], .057, { jenis: 'bensin' });
  jamGerak(K, 'tinggi', [-.15, y0 + .006, .79], .058, { jenis: 'tinggi' });
  // layar radar bundar dalam corong karet
  K.add('radar_corong', `${silinder(.098, .075, 0, y0 + .035, .91, 'y', 44)} | cut(${silinder(.079, .12, 0, y0 + .05, .91, 'y', 44)})`, KARET); K.add('radar_layar', bola(.08, .012, .08, 0, y0 + .008, .91, 32), M('glass', hex('#1d3a28'), .12));
  K.add('radar_garis', kump([...[-.045, -.022, 0, .022, .045].map(x => pipa([[x * .12, y0 + .021, .853], [x, y0 + .0215, .965]], .0007)), ...[.03, .055].map(r => pipaH(deret(62, 118, 9).map(a => [Math.cos(a / 57.3) * r * 1.1, y0 + .0215, .85 + Math.sin(a / 57.3) * r * 1.7]), .0007, 4))]), M('paint', hex('#7fd08a'), .4)); K.add('radar_kenop', gab([[-.085, .825], [.085, .825], [-.085, .995], [.085, .995]].map(([x, z]) => silinder(.0095, .022, x, y0 + .012, z, 'y', 16))), HITAM);
  // cakrawala buatan: bola dua warna dalam bingkai besar
  const zb = .69, rb = .066; K.add('cakrawala_bingkai', `${silinder(.083, .05, 0, y0 + .02, zb, 'y', 40)} | cut(${silinder(rb, .08, 0, y0 + .035, zb, 'y', 40)})`, CAT('#101112', .5));
  K.add('cakrawala_langit', `sphere(${rb - .002},segs=32) | scale(1,.45,1) | move(0,${f(y0 + .012)},${zb}) | cut(${kotak(.3, .3, .15, 0, y0, zb - .075)})`, CAT('#9aa7ab', .5)); K.add('cakrawala_bumi', `sphere(${rb - .002},segs=32) | scale(1,.45,1) | move(0,${f(y0 + .012)},${zb}) | cut(${kotak(.3, .3, .15, 0, y0, zb + .0762)})`, CAT('#4a3f34', .6));
  K.add('cakrawala_sayap', gab([-1, 1].map(s => kotak(.026, .003, .005, s * .032, y0 + .044, zb))), M('paint', hex('#e2a92c'), .4));
  // panel tengah bawah di antara lutut
  panel(K, 'panel_bawah', { y: -.57, warna: PAPAN, tepi: [[-.12, .2], [.12, .2], [.12, .45], [-.12, .45]], jam: [[.06, .385, .034, 25], [-.06, .385, .034, -50]], sakelar: [[-.08, .31], [-.04, .31], [0, .31], [.04, .31], [.08, .31], [-.05, .25], [.05, .25]] });
  K.add('tiang_tengah', kotak(.2, .32, .32, 0, -.74, .3, .02), ABU_TUA);
  // tudung silau + bidikan
  K.add('tudung', `sheet([${[-.98, -.8, -.66, -.55].map(y => `[${deret(-1, 1, 15).map(k => `(${f(k * (.43 - .03 * Math.max(0, -y - .6) / .4))},${y},${f(1.0 + .045 * (1 - Math.abs(k) ** 2.4))})`).join(',')}]`).join(',')}], t=.014)`, CAT('#17191a', .92)); K.add('tudung_tepi', pipaH(deret(-1, 1, 15).map(k => [k * .43, -.55, 1.0 + .045 * (1 - Math.abs(k) ** 2.4)]), .011, 8), KARET);
  bidikPantul(K, [0, -.7, 1.085]);
  // lampu peringatan: r_api1, r_api2 = mesin terbakar (kiri, kanan), r_awas = lampu induk; sembunyikan kalau padam
  lampuPeringatan(K, 'api1', [[.17, .957]], y0 + .002, [.045, .022]); lampuPeringatan(K, 'api2', [[-.17, .957]], y0 + .002, [.045, .022]); lampuPeringatan(K, 'awas', [[.345, .905]], y0 + .002, [.03, .02], '#ffa01e');

  // kaca depan tiga keping; kait ekor bersandar di titik.kaca
  const bus = a => titikCincin([-.42, .445, .49, zs + .01, .82], a), kc = kacaDepan(K, 'depan', { A: [.18, -1.04, 1.055], B: [.135, -.5, 1.475], busur: bus, warna: ABU_TUA, r: .016 });
  K.titik.kaca = [kc(0, .3, -.004), kc(0, .5, -.004)].map(([x, y, z]) => [x, +z.toFixed(3), +(-y).toFixed(3), 'kait menempel di sini']);
  // retak di bekas kait (r_retak, sembunyikan sebelum adegan 5)
  const R = acak(63), G = []; deret(0, 340, 18).forEach(a => { const p = .1 + .24 * R(); G.push(pipaH([.012, p * .5, p].map((q, i) => kc(Math.max(-.96, Math.min(.96, .06 + Math.cos(a / 57.3) * q * 2.2 + i * .04 * (R() - .5))), Math.max(.03, Math.min(.97, .34 + Math.sin(a / 57.3) * q * 1.1)), .006)), .0011, 4)); });
  [.05, .1].forEach((q, j) => G.push(...deret(0, 300, 6).filter(() => R() > .3).map(a => pipaH(deret(a, a + 46, 4).map(b => kc(.06 + Math.cos(b / 57.3) * q * 2.2, .34 + Math.sin(b / 57.3) * q * 1.1, .006)), .0009, 4)))); K.add('r_retak_garis', `[${G.join(',')}]`, M('paint', hex('#eef4f4'), .3)); K.poros.retak = [0, 0, 0];

  // dua kanopi berengsel di belakang + busur logam di antaranya
  const kz = zs + .012, kan = (id, S, cermin) => { kacaCincin(K, `r_${id}`, { st: S, a0: 2, a1: 178, rel: [2, 178], rusuk: [0, S.length - 1], r: .02, warna: ABU_TUA, n: 29 }); const p = S[0], b = S.at(-1);
    K.add(`r_${id}_rel_dalam`, gab([-1, 1].map(s => pipaH(S.map(q => { const [x, y, z] = titikCincin(q, s > 0 ? 6 : 174); return [x * .965, y, z]; }), .012, 8))), ABU); K.add(`r_${id}_kunci`, gab([-1, 1].flatMap(s => [.25, .6].map(t => kotak(.02, .05, .035, s * (p[1] - .03), p[0] + (b[0] - p[0]) * t, kz + .02, .005)))), BESI);
    if (cermin) { const C = [54, 90, 126].map(a => titikCincin([p[0] + .035, p[1] - .035, p[2] - .035, p[3], p[4]], a)); C.forEach(([x, y, z], i) => { const m = [0, -(54 + 36 * i - 90), 0]; K.add(`r_${id}_cermin_rumah`, kotak(.115, .018, .05, x, y, z, .009, m), CAT('#1d1f20', .6)); K.add(`r_${id}_cermin_kaca`, kotak(.1, .003, .038, x, y + .011, z, .004, m), M('glass', hex('#a3b7bf'), .04, .9)); }); }
    K.poros[id] = [0, kz, -b[0]]; K.gerak[id] = ['x', -.95, 0]; };
  kan('kanopi', [[-.385, .447, .495, kz, .82], [-.05, .45, .53, kz, .82], [.4, .447, .53, kz, .82], [.84, .445, .5, kz, .82]], true);
  K.add('jembatan', kulitCincin([[.862, .45, .505, kz, .82], [.985, .45, .505, kz, .82]], 0, 180, .014, 29), LORENG_HIJAU);
  kan('kanopib', [[1.007, .445, .5, kz, .82], [1.45, .445, .52, kz, .82], [1.95, .435, .47, kz, .82], [2.4, .42, .36, kz, .82]], false);
  K.add('punggung', kulitCincin([[2.42, .42, .365, kz, .82], [2.8, .41, .3, kz, .85], [3.6, .46, .26, kz, .9], [4.6, .5, .24, kz, .95]], 0, 180, .014, 25), LORENG_COKLAT);

  // kursi lontar depan dan belakang
  kursiLontar(K, 'pilot', [0, .14, .5]); kursiLontar(K, 'belakang', [0, 1.78, .54]);
  tongkat(K, 'tongkat', [0, -.24, .16], .52); pedal(K, '', 0, -.66, .14, .15); K.add('sarung_tongkat', `cone(.085,.03,.12,segs=28) | move(0,-.24,.2)`, KARET);

  // konsol samping, awak depan
  K.add('konsol', gab([-1, 1].map(s => kotak(.16, 1.24, .32, s * .32, .0, .56, .02))), ABU); K.add('konsol_muka', gab([-1, 1].flatMap(s => [[-.44, .28], [.2, .26], [.47, .22]].map(([y, p]) => kotak(.145, p, .012, s * .325, y, .724, .003)))), CAT('#1f2123', .75));
  tuasMesin(K, 'gas', [.325, -.13, .735], { n: 2, jarak: .046, h: .13 });
  sakelarBesar(K, 'mesin', [[.375, .57], [.335, .57]], y0 + .05); K.add('mesin_kotak', kotak(.1, .06, .075, .355, y0 + .018, .57, .006), CAT('#26292b', .65));
  const kp = [], sk = []; [-1, 1].forEach(s => [-.52, -.44, -.36, .13, .2, .27, .42, .5].forEach((y, i) => [-.045, 0, .045].forEach((x, j) => ((i * 3 + j + (s > 0 ? 1 : 0)) % 3 === 0 ? kp : sk).push([s * .325 + x, y, .73]))));
  K.ulang('konsol_kenop', gab([silinder(.013, .016, 0, 0, .008, 'z', 18), kotak(.004, .022, .006, 0, 0, .018, .001)]), kp, CAT('#0f1011', .55)); K.ulang('konsol_tombol', gab([silinder(.007, .005, 0, 0, .0025, 'z', 12), silinder(.0028, .02, 0, -.003, .012, 'z', 8)]), sk, KROM);
  K.add('lampu_kecil', gab([-1, 1].map(s => `cone(.018,.012,.05,segs=16) | rot(60,0,0) | move(${s * .4},-.42,.94)`)), KUSUT); K.add('selang_oksigen', luwes([[-.31, .33, .75], [-.29, .27, .84], [-.2, .2, .83], [-.13, .12, .72]], .016, .03), KARET); K.add('selang_gelang', gab(deret(0, 1, 9).map(t => `torus(.0165,.003,segs=16,rings=6) | rot(0,60,-30) | move(${f(-.3 + .08 * t)},${f(.3 - .08 * t)},${f(.8 + .035 * Math.sin(t * 3.1))})`)), CAT('#3d4143', .8));
  // gagang kait ekor di kanan depan: batang berujung kait, 0 = naik, −0,9 = turun
  K.add('kait_dudukan', kotak(.03, .02, .15, -.408, y0 + .035, .72, .004), CAT('#26292b', .6)); K.add('r_kaitgagang_batang', pipa([[-.408, y0 + .045, .77], [-.408, y0 + .125, .8]], .006), KROM); loreng(K, 'r_kaitgagang_kait', [[-.408, y0 + .125, .8], [-.408, y0 + .16, .81], [-.408, y0 + .172, .785], [-.408, y0 + .15, .765]], .008, 7); K.poros.kaitgagang = [-.408, .77, -(y0 + .045)]; K.gerak.kaitgagang = ['x', 0, .9];
  // pipa dan kabel di dinding
  K.add('pipa_dinding', gab([[1, .86, .009], [1, .81, .006], [-1, .87, .007], [-1, .82, .01]].map(([s, z, r]) => pipaH([[s * .4, -.95, z], [s * .432, -.2, z], [s * .438, .7, z], [s * .43, 1.6, z + .01], [s * .41, 2.6, z]], r, 6))), ALU);

  // awak belakang: papan alat, layar radar kecil, konsol
  const yb = 1.06; K.add('sekat_tengah', `extrude2d([${deret(180, 360, 25).map(a => { const [x, , z] = titikCincin([0, .43, .845, zs, .7], a); return `(${f(x)},${f(z)})`; }).join(',')}], z0=${f(-yb + .05)}, z1=${f(-yb + .075)}) | rot(90,0,0)`, ABU);
  panel(K, 'panelb', { y: yb, warna: PAPAN, tepi: [[-.39, .58], [.39, .58], [.4, .9], [.28, 1.1], [-.28, 1.1], [-.4, .9]], jam: [[.24, .98, .042, 30], [.13, .98, .042, -60], [-.13, .98, .042, 80], [-.24, .98, .042, -10], [.31, .86, .036, 0], [-.31, .86, .036, 50], [.31, .76, .036, -40], [-.31, .76, .036, 20]], sakelar: deret(-.25, .25, 7).map(x => [x, .62]) });
  K.add('radarb', `${kotak(.27, .16, .24, 0, yb + .08, .81, .03)} | cut(${silinder(.083, .2, 0, yb + .17, .82, 'y', 36)})`, CAT('#2a2d2f', .6)); K.add('radarb_layar', bola(.084, .01, .084, 0, yb + .08, .82, 28), M('glass', hex('#1d3a28'), .12)); K.add('radarb_kenop', gab(deret(-.1, .1, 5).map(x => silinder(.011, .02, x, yb + .165, .713, 'y', 16))), HITAM);
  K.add('konsolb', gab([-1, 1].map(s => kotak(.15, 1.05, .32, s * .32, 1.72, .56, .02))), ABU); [-1, 1].forEach(s => radio(K, 'b' + (s > 0 ? 1 : 2), [s * .33, 1.5, .77], [.13, .2, .1], 'y')); K.ulang('konsolb_kenop', silinder(.013, .018, 0, 0, .009, 'z', 16), [-1, 1].flatMap(s => [1.78, 1.86, 1.94, 2.02].flatMap(y => [-.035, .035].map(x => [s * .33 + x, y, .72]))), CAT('#0f1011', .55));
  // pegangan di rangka kaca belakang, dicengkeram awak belakang di adegan 5
  K.add('pegangan', gab([-1, 1].map(s => pipaH([[s * .3, 1.02, 1.12], [s * .3, 1.1, 1.15], [s * .3, 1.1, 1.26], [s * .3, 1.0, 1.28]], .011, 8))), CAT('#c79a2e', .5));

  // hidung panjang menurun, kerucut radar hitam, tabung udara; mulut udara di kiri kanan belakang
  // peralihan dari hidung lonjong ke kabin berambang datar
  const HB = [-1.9, .46, .57, .52, .46], ringH = a => { const c = Math.cos(a / 57.3), q = Math.sin(a / 57.3), e = 2 / 2.1; return [HB[1] * Math.sign(c) * Math.abs(c) ** e, HB[0] + .03, HB[4] + (q > 0 ? HB[2] : HB[3]) * Math.sign(q) * Math.abs(q) ** e]; };
  const ringK = a => { const p = titikCincin([-1.05, .43, .83, zs, .7], a); return a > 180 && a < 360 ? p : [.43 * Math.sign(Math.cos(a / 57.3)) * Math.abs(Math.cos(a / 57.3)) ** .8, -1.05, zs + .05 * Math.abs(Math.sin(a / 57.3))]; };
  K.add('hidung_sambung', `sheet([${deret(0, 1, 9).map(t => { const m = t * t * (3 - 2 * t); return `[${deret(-88, 268, 57).map(d => { const a = (d + 360) % 360, h = ringH(a), k = ringK(a); return `(${f(h[0] + (k[0] - h[0]) * m)},${f(h[1] + (k[1] - h[1]) * t)},${f(h[2] + (k[2] - h[2]) * m)})`; }).join(',')}]`; }).join(',')}], t=.012)`, LORENG_HIJAU);
  const H = [[-5.35, .02, .02, .02, .3], [-5.0, .1, .1, .1, .32], [-4.0, .3, .3, .3, .38], [-2.9, .42, .47, .44, .44], [-1.86, .46, .57, .52, .46]]; K.add('hidung_radar', badan(H.slice(0, 4).map(q => q), { n: 2.1, seg: 44 }), CAT('#17191a', .7)); K.add('hidung_atas', badan(H.slice(3), { n: 2.1, seg: 44 }), LORENG_HIJAU); K.add('hidung_garis', gab([[-2.4, .443, .522, .48, .45]].map(([y, w, t, b, z]) => pipaH(deret(-88, 268, 41).map(a => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3), e = 2 / 2.1; return [w * 1.002 * Math.sign(c) * Math.abs(c) ** e, y, z + (s > 0 ? t : b) * 1.002 * Math.sign(s) * Math.abs(s) ** e]; }), .004, 5))), CAT('#2c3322', .8));
  K.add('pitot', silinder(.012, .5, 0, -5.55, .3, 'y', 12), ALU);
  [-1, 1].forEach(s => { K.add('r_luar_mulut', `${badan([[1.5, .36, .52, .52, .55], [2.6, .44, .56, .56, .52], [4.6, .5, .55, .56, .48]], { n: 3, seg: 32, xc: s * .92 })} | cut(${badan([[1.4, .33, .49, .49, .55], [2.3, .4, .52, .52, .53]], { n: 3, seg: 32, xc: s * .92 })})`, LORENG_COKLAT); K.add('r_luar_sekat', kotak(.03, 1.1, .95, s * .53, 1.45, .55, .01), ABU); });
  K.isi.forEach(q => { if (/^panel.*_tepi$/.test(q.nama || '')) q.bahan = ABU_TUA; });
  K.titik.duduk = [[0, .54, -.06, Math.PI, 'pilot'], [0, .58, -1.7, Math.PI, 'awak belakang']];
  K.titik.kamera = [[0, 1.27, -.28, 0, .98, 1.2], [.26, 1.34, -.35, -.15, .85, .7], [0, 1.3, .52, 0, 1.15, -.8], [.05, 1.02, .25, -.28, .87, .62]];
});
/* ================= 2–3. DUA JET YANG RUSAK ================= */
// Dari stok seri E; pesawat aslinya seri C, jadi wadah meriam di bawah hidung dibuang. Sikap terbang: roda, tangki, dan bom dibuang. Letak semua kerusakan perkiraan.
const STOK = 'jet-serbaguna-dua-awak-67', JELAGA = CAT('#1b1a19', .95), BASAH = CAT('#4b4f49', .3);
const jetRusak = (K, benih, kiri) => {
  bacaStok(K, STOK, { buang: /^(r_kaki|wadah_gatling|moncong_gatling|r_bom|rakbom|tiangbom|r_tangki|tiangtangki)/, data: JET2[STOK] });
  for (const o of ['poros', 'gerak', 'anak']) for (const k of Object.keys(K[o])) if (/^(kaki|bom|tangki)/.test(k)) delete K[o][k];
  K.titik = { duduk: K.titik.duduk };
  // ujung saluran mesin berjari-jari sama dengan nosel: dipotong supaya tidak saling menembus
  K.temp('ujung_saluran', kotak(4, 1, 2, 0, 5.97, 1.8)); K.isi.unshift(...K.isi.splice(-1)); K.isi.forEach(q => { if (/^mulut[lr](_k\d)?$/.test(q.nama || '')) q.bentuk = `(${q.bentuk}) | cut(_ujung_saluran)`; });
  // lubang serpihan di perut dan sayap bawah
  const T = titikDiStok(STOK, 16, { benih, saring: ([x, y], n, d) => d[2] < -.6 && /^(badan1_b|sayap[lr]_b)$/.test(n) && x * kiri > -1.2 && Math.abs(x) < 3.6 && y > -1 && y < 5 }); const R = acak(benih);
  lubangPeluru(K, 'serpihan', T.map(([p, d]) => [p, d, [.022, .035, .05][Math.floor(R() * 3)]]));
};
// Pesawat Earl Aman: tangki bocor, kait ekor bisa turun (kait: 0 = terlipat, −0,85 = turun), tutup ruang parasut rem di ujung ekor (parasutrem: 0 = tertutup, 1,7 = terbuka).
buat('jet-dua-awak-kait-ekor-67', { nama: 'Jet dua awak bocor dengan kait ekor', kelompok: KEL, acuan: 'F-4C Phantom II Earl Aman, 10 Maret 1967 (dari stok jet-serbaguna-dua-awak-67; letak lubang perkiraan)', tahun: 1967, halus: 28, lukis: { keluarga: 'udara', px: 2048, lepas: 'kait|parasutrem', bagian: { kait: { pola: 'polos' }, basah: { pola: 'polos' }, parasut: { pola: 'polos' } } } }, K => {
  jetRusak(K, 631, 1);
  // ruang parasut rem: ujung ekor dibuka, isinya kain terlipat
  const yp = 8.72, zp = 2.545; K.temp('ujung_ekor', kotak(1, 1.6, 1, 0, yp + .8, zp)); K.temp('lubang_ekor', silinder(.1, 1.1, 0, yp - .4, zp, 'y', 28)); K.isi.unshift(...K.isi.splice(-2));
  const e = K.isi.find(q => q.nama === 'badan2'); K.add('r_parasutrem_tutup', `(${e.bentuk}) | intersect(_ujung_ekor)`, e.bahan); e.bentuk = `(${e.bentuk}) | cut(_ujung_ekor) | cut(_lubang_ekor)`; K.isi = K.isi.filter(q => q.nama !== 'lampu_ekor');
  K.poros.parasutrem = [0, zp + .17, -yp]; K.gerak.parasutrem = ['x', 0, 1.7];
  K.add('parasut_dinding', silinder(.099, .02, 0, yp - .6, zp, 'y', 28), HITAM); K.add('parasut_kain', `icosphere(.088,subdiv=3) | deform("noise",amount=.02,scale=22,octaves=2,seed=4) | scale(1,2.2,1) | move(0,${yp - .32},${zp})`, M('canvas', hex('#b9b7a2'), .95));
  // kait ekor: batang lurus loreng, engsel di antara dua nosel, ujung melengkung
  const a = [0, 5.95, 2.0], b = [0, 8.3, 2.17], di = t => a.map((v, i) => v + (b[i] - v) * t);
  K.add('kait_dudukan', gab([kotak(.15, .34, .16, 0, 5.9, 2.06, .03), silinder(.05, .19, 0, a[1], a[2], 'x', 18)]), CAT('#3b3e3c', .6, .3));
  [0, 1].forEach(w => K.add(`r_kait_batang${w}`, kump(deret(0, 1, 11).slice(1).map((t, i) => [i, pipaH([di(t - .1), di(t)], .036, 14)]).filter(([i]) => i % 2 === w).map(q => q[1])), w ? M('paint', hex('#dcdccf'), .55) : CAT('#26282a', .55)));
  K.add('r_kait_kepala', gab([`${kotak(.075, .2, .06, 0, 0, 0, .014)} | move(${di(1.03).map(f).join(',')})`, pipaH([di(1.05), [0, 8.5, 2.15], [0, 8.545, 2.09], [0, 8.52, 2.02], [0, 8.46, 2.0]], .03, 14)]), CAT('#8d9294', .4, .7));
  K.poros.kait = [a[0], a[2], -a[1]]; K.gerak.kait = ['x', -.85, 0];
  // tangki pecah di perut + noda bensin basah ke belakang
  hancur(K, { kena: /^badan1_b$/, pusat: [.12, 2.0, 1.67], r: .21, g: [1, 1.35, .8], hangus: 1.35, benih: 21, arah: [0, 0, -1], sobek: 11, warna: '#5d625c', pelat: '#a5aaa6' });
  K.titik.bocor = [[.12, 1.6, -2.05, 'semburan utama, ke belakang'], [-1.6, 1.52, -2.6, 'tetes sayap'], [1.9, 1.52, -3.0, 'tetes sayap']]; K.titik.kait = [[0, 2.02, -8.5, 'ujung kait terlipat'], [0, .33, -7.45, 'ujung kait turun −0,85']]; K.titik.parasut = [[0, +zp.toFixed(2), -yp]];
});
// Pesawat Bob Pardo: mesin kirinya terbakar lalu mati. titik.api di nosel kiri; kait bersandar di titik.kaca.
buat('jet-dua-awak-mesin-hangus-67', { nama: 'Jet dua awak bermesin hangus', kelompok: KEL, acuan: 'F-4C Phantom II Bob Pardo, 10 Maret 1967 (dari stok jet-serbaguna-dua-awak-67; letak kerusakan perkiraan)', tahun: 1967, halus: 28, lukis: { keluarga: 'udara', px: 2048 } }, K => {
  jetRusak(K, 637, 1);
  hancur(K, { kena: /^(mulutr|mulutr_k0|mulutr_k1)$/, pusat: [1.27, 4.25, 1.95], r: .24, g: [.8, 1.5, 1], hangus: 2.1, benih: 33, arah: [1, 0, -.1], sobek: 12, warna: '#201e1c', pelat: '#8b8f8c' });
  K.isi.forEach(q => { if (/^noselr(_celah|_inti)?$/.test(q.nama)) q.bahan = JELAGA; });
  K.titik.api = [[.6, 1.78, -6.65, 'nosel kiri'], [1.35, 1.95, -4.2, 'lubang di sisi mesin']]; K.titik.kaca = [[0, 2.9, 5.8, 'tempat kait bersandar']];
});

/* ================= 4. MEDALI DALAM KOTAK ================= */
// 16 × 22 cm; medali bundar polos (tanpa bintang, tulisan, atau lambang). r_tutup: 0 = terbuka tegak, 1,87 = tertutup.
buat('medali-kotak-beludru', { nama: 'Medali polos dalam kotak beludru', kelompok: KEL, acuan: 'Kotak penyimpan medali umum, bentuk umum', tahun: 1989, halus: 40, lukis: { px: 1024, lepas: 'tutup' } }, K => {
  const S = 10, KULIT_BIRU = M('leather', hex('#20283a'), .55), BELUDRU = M('canvas', hex('#3a1420'), .98), SATIN = M('canvas', hex('#d9d3c2'), .7), PERAK = M('chrome', hex('#b9bcbe'), .3, .85), k = b => `(${b}) | scale(${1 / S})`, T = (n, b, m) => K.add(n, k(b), m);
  T('dasar', `${kotak(1.6, 2.2, .32, 0, 0, .16, .05)} | cut(${kotak(1.46, 2.06, .4, 0, 0, .28, .03)})`, KULIT_BIRU); T('alas', `${bantal(1.45, 2.05, .2, 0, 0, .15, 0, .06)} | cut(${silinder(.43, .1, 0, -.42, .26, 'z', 48)})`, BELUDRU); T('pita_tepi', `${kotak(1.52, 2.12, .02, 0, 0, .315, .01)} | cut(${kotak(1.44, 2.04, .1, 0, 0, .3)})`, M('brass', hex('#b8954c'), .35, .7));
  T('medali', gab([`revolve([(0,0),(.4,0),(.415,.012),(.415,.045),(.395,.058),(.36,.046),(.33,.04),(.3,.052),(0,.062)], segs=64) | move(0,-.42,.225)`, silinder(.035, .05, 0, .01, .25, 'z', 18)]), PERAK); T('medali_cincin', `torus(.075,.013,segs=32,rings=10) | move(0,.06,.262)`, PERAK);
  T('pita', `sheet([${[[.06, .11], [.16, .19], [.34, .3], [.78, .3]].map(([y, w]) => `[(${-w},${y},.268),(0,${y},.276),(${w},${y},.268)]`).join(',')}], t=.018)`, M('canvas', hex('#8f8a78'), .85)); [-1, 1].forEach(s => T('pita_strip', `sheet([${[[.34, .3], [.78, .3]].map(([y, w]) => `[(${s * w * .55 - .035},${y},.284),(${s * w * .55 + .035},${y},.284)]`).join(',')}], t=.008)`, M('canvas', hex('#e4e0d2'), .85))); T('peniti', gab([kotak(.64, .06, .03, 0, .8, .275, .01), pipa([[-.28, .8, .3], [.28, .8, .3]], .012)]), PERAK);
  // tutup digambar tegak, engsel di sisi belakang (y = +1,1)
  const mir = ` | rot(-107,0,0) | move(0,1.12,.34)`; T('r_tutup_kulit', `${kotak(1.6, 2.2, .26, 0, -1.1, .13, .05)} | cut(${kotak(1.46, 2.06, .3, 0, -1.1, .06, .03)})${mir}`, KULIT_BIRU); T('r_tutup_satin', `${bantal(1.45, 2.05, .1, 0, -1.1, .15, 0, .06)}${mir}`, SATIN);
  T('engsel', gab([-.45, .45].map(x => silinder(.03, .24, x, 1.12, .33, 'x', 16))), PERAK); T('kancing', kotak(.16, .04, .08, 0, -1.11, .25, .01), PERAK);
  K.poros.tutup = [0, .034, -.112]; K.gerak.tutup = ['x', 0, 1.87];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-phantom.mjs', ASET);
