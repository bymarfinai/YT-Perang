#!/usr/bin/env node
// Kit episode 062 (Pasifik, Februari 1943): kapal selam armada berhaluan bengkok, ruang menara tepat di bawah palka, kapal pemasok bersenjata.
// Dipakai bersama, jadi nama kuncinya menurut bendanya. Alat: alat-cerita.mjs + kelas Kapal. Pakai: node tools/forma/kit-growler.mjs [kunci…]
// Kapal: haluan −y, lunas z = 0, garis air z = draf. Ruang: haluan di −y, lantai z = 0. Tanpa nomor lambung, bendera, atau tulisan.
import { pabrikCerita, tulisCerita, gab, kotak, silinder, bola, pipa, deret, CAT, M, hex, HITAM, KROM, BESI, KUNINGAN, f } from './alat-cerita.mjs';
import { Kapal, ALAT as A, bubut, deretan, jumlah, dua, BAJA } from './kit-alut-laut.mjs';
import { tabung, jam, katup, taruh, lampuKurung, telepon, papan, DIN, ATAP } from './kit-alut-laut-7.mjs';
import { ringkas } from './kit-alut-laut-30.mjs';
import { raga } from './kit-alut-laut-alat.mjs';
import { ASET as LAMA6 } from './kit-alut-laut-6.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '062 Growler', LAUT = { keluarga: 'laut', px: 2048 };

/* ================= 1. KAPAL SELAM HALUAN BENGKOK ================= */
// Haluan stok dilipat bertahap ke lambung kiri (+x) mulai 9,5 m dari ujung: ujungnya bergeser sekitar 5,5 m (18 kaki).
buat('kapal-selam-armada-haluan-bengkok-43', { nama: 'Kapal selam armada, haluan bengkok', kelompok: KEL, acuan: 'USS Growler sesudah menabrak, Februari 1943: haluan bengkok 18 kaki ke kiri; badan dari stok kelas Gato', tahun: 1943, ukuran: [9.6, 92, 18.6], draf: 5.2, halus: 32, longgar: true, kelas: Kapal, lukis: LAUT }, K => {
  LAMA6['kapal-selam-armada-42'].buat(K);
  const y0 = -47.5 + 9.5, l = 1.9, sudut = [12, 25, 38, 51, 62], rad = Math.PI / 180;
  // engsel tiap lipatan: titik awal di garis tengah
  const E = [[0, y0]]; sudut.forEach((a, i) => { const [x, y] = E[i]; E.push([x + l * Math.sin(a * rad), y - l * Math.cos(a * rad)]); });
  const ke = (x, y) => { const i = Math.min(4, Math.floor((y0 - y) / l)), a = sudut[i] * rad, dy = y - (y0 - i * l); return [E[i][0] + x * Math.cos(a) - dy * Math.sin(a), E[i][1] + x * Math.sin(a) + dy * Math.cos(a), sudut[i]]; };
  const isi = K.isi; K.isi = [];
  isi.forEach(q => {
    const n = q.nama || ''; if (q.temp) return K.isi.push(q);
    if (/^(pagar_dek_kawat|kawat)/.test(n)) { if (/^kawat/.test(n)) return; q.bentuk = `(${q.bentuk}) | cut(${kotak(30, 24, 30, 0, y0 - 11, 8)})`; return K.isi.push(q); }
    if (/^tiang_haluan/.test(n)) return;
    if (q.titik) { q.putar = q.putar || q.titik.map(() => [0, 0, 0]); const T = [], P = []; q.titik.forEach((t, i) => { if (t[1] >= y0) { T.push(t); P.push(q.putar[i]); return; } if (/pagar_dek/.test(n) && t[1] > y0 - 1.2) return; const [x, y, a] = ke(t[0], t[1]); T.push([x, y, t[2]]); P.push([q.putar[i][0] + (/pagar_dek/.test(n) ? 9 * Math.sin(i * 5.1) : 0), q.putar[i][1] + (/pagar_dek/.test(n) ? 14 * Math.sin(i * 3.7) : 0), q.putar[i][2] + a]); }); q.titik = T; q.putar = P; return K.isi.push(q); }
    if (!/^(lambung|lunas|kasing)/.test(n)) return K.isi.push(q);
    const asal = q.bentuk; q.bentuk = `(${asal}) | cut(${kotak(30, 24, 30, 0, y0 - 12, 8)})`; K.isi.push(q);
    // tiap ruas dilebihkan ke belakang supaya sisi luar lipatan tetap tertutup
    sudut.forEach((a, i) => { if (i === 4 && /_dek/.test(n)) return; const a1 = y0 - i * l + (i ? .34 : .3), a0 = i === 4 ? -60 : y0 - (i + 1) * l; K.isi.push({ nama: K.unik(`${n}_lipat${i + 1}`), bentuk: `(${asal}) | intersect(${kotak(30, a1 - a0, 30, 0, (a0 + a1) / 2, 8)}) | deform("noise",amount=${f(.03 + i * .006)},scale=.4,octaves=2,seed=${i + 3}) | move(0,${f(-(y0 - i * l))},${f(-.012 - i * .012)}) | rot(${f([1.2, -1, 1.4, -1.2, 1][i])},0,${a}) | move(${f(E[i][0])},${f(E[i][1])},0)`, bahan: q.bahan }); });
  });
  // pelat sobek di sisi luar lipatan (kanan, −x) dan rangka yang kelihatan
  const R = i => { const s = Math.sin(i * 91.7 + 2) * 43758.5; return s - Math.floor(s); };
  K.add('pelat_sobek', gab(deretan(0, 6, 7).map(i => { const y = y0 - .3 - 7 * R(i), z = 4.6 + 3.2 * R(i + 20), [x, yy, a] = ke(-(.1 + 1.05 * (y + 47.5) / 9.5) * (z > 6.6 ? .95 : 1), y), g = .35 + .5 * R(i + 40); return `sheet([[(0,${f(-g / 2)},0),(0,${f(g / 2)},.05)],[(${f(-.18 - .2 * R(i + 3))},${f(-g / 2 - .1)},${f(.35 * R(i + 5))}),(${f(-.1 - .25 * R(i + 9))},${f(g / 2 - .1)},${f(.3 * R(i + 6) + .1)})],[(${f(-.2 - .4 * R(i + 7))},${f(-.05)},${f(.5 * R(i + 8) + .2)}),(${f(-.22 - .4 * R(i + 7))},.08,${f(.5 * R(i + 8) + .25)})]], t=.03) | rot(0,0,${f(a)}) | move(${f(x)},${f(yy)},${f(z)})`; })), CAT('#4c5559', .7, .3));
  K.add('goresan', gab(deretan(0, 8, 9).map(i => { const y = y0 - 1 - 7 * i / 9, [x, yy, a] = ke(.35 + 1.2 * (y + 47.5) / 9.5, y); return kotak(.05, .5 + .6 * R(i), .07, x, yy, 5.7 + 1.5 * R(i + 11), .01, [0, 0, a]); })), CAT('#7b5138', .9, .1));
});

/* ================= 2. RUANG MENARA DI BAWAH PALKA ================= */
// Palka atas r_palka: 0 = terbuka (tegak), putar ke −1,746 = tertutup. Langit kelihatan lewat lubangnya. Palka lantai ke ruang kendali selalu terbuka.
buat('ruang-bawah-palka-selam-43', { nama: 'Ruang menara kapal selam, di bawah palka', kelompok: KEL, acuan: 'Menara komando kapal selam kelas Gato (susunan disederhanakan, dilebarkan sedikit untuk kamera)', tahun: 1943, ukuran: [3, 5, 3.6], halus: 30, buka: ['bukab', 'bukaa'], kelas: Kapal, lukis: { ...LAUT, lepas: 'palka|setir|periskop|bukaa|tuas' } }, K => {
  Object.assign(K, { L: 30, B: 10, D: 1, T: 0, y: v => v, dz: () => 0 }); const R = 1.42, zc = .98, y0 = -2.4, y1 = 2.4, yc = -1.0, rp = .36;
  const PUTIH_G = CAT('#b9bab0', .65), ABU = CAT('#7e888a', .6), TUA = CAT('#3c4346', .6), PERUNGGU = CAT('#a5803e', .35, .8), MERAH_N = M('skyglass', hex('#ff3a22'), .25), MERAH = CAT('#a33428', .5);
  tabung(K, { R, zc, y0, y1, cat: PUTIH_G, lantai: CAT('#4a4038', .85), depan: 'tetap', belakang: 'tetap', lubang: `cyl(${rp + .06},3,segs=40) | move(0,${yc},3)`, lubangY: yc });
  // leher palka: silinder dari langit-langit ke atas, bibir kuningan, baut
  const za = zc + R, zt = za + .62; K.add('leher', `pipe(${rp + .09},${rp},${f(zt - za + .3)},segs=48) | move(0,${yc},${f((zt + za - .3) / 2 + .15 - .15)})`, ABU); K.add('leher_cincin', gab([`pipe(${rp + .15},${rp - .0},.05,segs=48) | move(0,${yc},${f(za - .27)})`]), PERUNGGU); K.add('leher_bibir', `pipe(${rp + .13},${rp + .01},.06,segs=48) | move(0,${yc},${f(zt - .01)})`, PERUNGGU); K.ulang('leher_baut', silinder(.013, .02, 0, 0, 0, 'z', 8), deret(0, 330, 12).map(a => [(rp + .12) * Math.cos(a / 57.3), yc + (rp + .12) * Math.sin(a / 57.3), za - .3]), BESI);
  K.add('leher_pijak', gab(deretan(za - .1, zt - .14, 3).map(z => pipa([[-.15, yc + rp + .01, z], [-.15, yc + rp - .06, z], [.15, yc + rp - .06, z], [.15, yc + rp + .01, z]], .013))), KROM);
  // daun palka: digambar tertutup lalu diputar tegak di engsel depan (−y)
  { const h = [yc - rp - .12, zt + .05], buka = q => `(${q}) | move(0,${f(-h[0])},${f(-h[1])}) | rot(100,0,0) | move(0,${f(h[0])},${f(h[1])})`, zd = zt + .02;
    K.add('r_palka_daun', buka(bubut([[0, zd + .1], [.2, zd + .09], [rp + .04, zd + .05], [rp + .12, zd + .05], [rp + .12, zd], [rp + .02, zd], [rp - .02, zd - .02], [0, zd - .02]].reverse(), 48) + ` | move(0,${yc},0)`), ABU); K.add('r_palka_karet', buka(`pipe(${rp + .1},${rp + .03},.02,segs=48) | move(0,${yc},${f(zd - .004)})`), CAT('#2a2b2b', .9));
    K.add('r_palka_roda', buka(gab([`torus(.17,.016,segs=36,rings=10) | move(0,${yc},${f(zd - .17)})`, silinder(.026, .17, 0, yc, zd - .09, 'z', 20), ...[0, 60, 120].map(a => `box(.33,.02,.018) | rot(0,0,${a}) | move(0,${yc},${f(zd - .17)})`)])), MERAH); K.add('r_palka_kancing', buka(gab(deret(20, 340, 6).map(a => `${kotak(.13, .035, .025, rp - .07, 0, 0, .006)} | rot(0,0,${f(a)}) | move(0,${yc},${f(zd - .045)})`))), KROM); K.add('r_palka_lengan', buka(gab([-1, 1].map(s => kotak(.05, .26, .035, s * .12, yc - rp - .03, zd + .075, .008)))), PERUNGGU);
    K.add('palka_engsel', gab([silinder(.02, .34, 0, h[0], h[1], 'x', 16), ...[-1, 1].map(s => kotak(.05, .06, .1, s * .06, h[0], h[1] - .04, .01))]), BESI); K.poros.palka = [0, +h[1].toFixed(3), +(-h[0]).toFixed(3)]; K.gerak.palka = ['x', -1.746, 0];
    K.add('r_palka_tali', buka(`${pipa([[.12, yc + .22, zd - .02], [.13, yc + .24, zd - .12], [.13, yc + .23, zd - .3]], .008)} | add(${kotak(.09, .025, .02, .13, yc + .23, zd - .31, .006)})`), M('rope', hex('#b3a172'), .95)); }
  // tangga tegak sedikit miring di belakang lubang
  const yl = yc + rp + .06, L = z => yl + (za - .2 - z) * .06; K.add('tangga', gab([-1, 1].map(s => pipa([[s * .2, L(0), 0], [s * .2, L(za - .25), za - .25]], .021)).concat(deretan(.28, za - .4, 7).map(z => pipa([[-.2, L(z), z], [.2, L(z), z]], .015)), [-1, 1].map(s => pipa([[s * .2, L(1.95), 1.95], [s * .29, L(1.95), 1.95]], .012)))), KROM); K.add('tangga_kaki', gab([-1, 1].map(s => kotak(.09, .12, .02, s * .2, L(0), .01, .004))), BESI);
  // sekat depan: kemudi, jam, kompas
  const yf = y0 + .1; K.add('panel_depan', kotak(1.3, .08, .95, 0, yf, 1.4, .015), ABU); jam(K, 'jam_depan', [[0, yf + .05, 1.62, 0, .15], [-.4, yf + .05, 1.62, 0, .1], [.4, yf + .05, 1.62, 0, .1], [-.42, yf + .05, 1.28, 0, .08], [.42, yf + .05, 1.28, 0, .08], [-.5, yf + .05, 1.0, 0, .06], [.5, yf + .05, 1.0, 0, .06]]);
  K.add('setir_kotak', kotak(.24, .2, .24, 0, yf + .13, 1.08, .02), TUA); K.add('r_setir_roda', gab([`torus(.21,.016,segs=36,rings=10) | rot(90,0,0) | move(0,${f(yf + .3)},1.08)`, silinder(.035, .1, 0, yf + .27, 1.08, 'y', 20), ...[0, 60, 120].map(a => `box(.4,.018,.02) | rot(0,${a},0) | move(0,${f(yf + .3)},1.08)`)]), PERUNGGU); K.poros.setir = [0, 1.08, -(yf + .3)]; K.gerak.setir = ['z', 0, 99];
  // sisi kanan (+x): panel alat penghitung, lampu, telepon; sisi kiri (r_bukab): katup, papan saklar
  const xs = 1.2; K.add('kotak_hitung', gab([kotak(.32, .72, .95, xs - .06, .35, .82, .02), kotak(.36, .76, .04, xs - .06, .35, 1.31, .01), kotak(.3, .66, .36, xs + .02, .35, 1.52, .02)]), ABU); jam(K, 'jam_hitung', [[xs - .24, .15, 1.0, 90, .09], [xs - .24, .52, 1.0, 90, .09], [xs - .24, .34, .75, 90, .1], [xs - .15, .18, 1.55, 90, .08], [xs - .15, .5, 1.55, 90, .08]]); K.ulang('engkol_hitung', gab([silinder(.03, .05, 0, 0, 0, 'x', 18), kotak(.012, .02, .08, -.03, 0, .03, .004), silinder(.009, .05, -.055, 0, .065, 'x', 12)]), [[xs - .25, .14, .55], [xs - .25, .36, .5], [xs - .25, .56, .55]], KROM);
  taruh(K, 'saklar', papan(.5, .34, { n: 6, m: 3, lampu: MERAH_N }), [[xs + .04, -.62, 1.38, 90]]); taruh(K, 'telepon', telepon, [[xs + .0, 1.18, 1.36, 90]]); katup(K, 'katup_kanan', [[xs + .06, -1.25, 1.55, 90, .1], [xs + .06, -1.5, 1.2, 90, .09]], MERAH);
  K.add('tuas_selam', gab([kotak(.1, .34, .2, xs + .04, -.62, .98, .015)]), TUA); K.add('r_tuas_gagang', gab([-.1, .1].map(d => pipa([[xs - .02, -.62 + d, .98], [xs - .16, -.62 + d, 1.08]], .012)).concat([-.1, .1].map(d => bola(.024, .024, .024, xs - .17, -.62 + d, 1.087, 16)))), MERAH); K.poros.tuas = [xs, .98, .62]; K.gerak.tuas = ['z', -.8, 0];
  katup(K, DIN + 'katup', [[-xs - .06, -1.2, 1.6, -90, .1], [-xs - .06, -.9, 1.6, -90, .1], [-xs - .06, .9, 1.45, -90, .12], [-xs - .06, 1.3, 1.45, -90, .12]], MERAH); taruh(K, 'papan_kiri', papan(.7, .4, { n: 7, m: 3, lampu: MERAH_N }), [[-xs - .05, 0, 1.4, -90]], DIN); K.add(DIN + 'pipa', gab([.5, .62, .74].map((z, i) => pipa([[-xs - .02, y0 + .1, z], [-xs - .02, y1 - .1, z]], [.03, .02, .025][i]))), PERUNGGU);
  // periskop kembar di belakang (r_periskop berputar; sumur di lantai)
  const yp = .72; K.add('periskop_sumur', gab([[0, yp], [0, 1.62]].map(([x, y]) => `pipe(.2,.13,.06,segs=36) | move(${x},${y},.03)`)), PERUNGGU); K.add('r_periskop_pipa', silinder(.095, za - .02, 0, yp, (za - .02) / 2, 'z', 32), CAT('#b9bfc0', .25, .8)); K.add('r_periskop_kepala', gab([bubut([[0, 1.05], [.13, 1.05], [.16, 1.1], [.16, 1.55], [.12, 1.62], [0, 1.62]], 30) + ` | move(0,${yp},0)`, kotak(.18, .16, .22, 0, yp + .15, 1.4, .03)]), TUA); K.add('r_periskop_gagang', gab([-1, 1].flatMap(s => [silinder(.024, .2, s * .27, yp, 1.16, 'x', 18), silinder(.032, .1, s * .36, yp, 1.16, 'x', 18)])), HITAM); K.add('r_periskop_mata', silinder(.045, .07, 0, yp + .26, 1.42, 'y', 26), HITAM); K.poros.periskop = [0, 0, -yp]; K.gerak.periskop = ['y', -3, 3]; K.add('periskop2', silinder(.08, za - .02, 0, 1.62, (za - .02) / 2, 'z', 30), CAT('#b9bfc0', .25, .8));
  // lubang lantai ke ruang kendali, cahaya merah dari bawah
  const xl = -.42, yl2 = .0; K.add('lubang_lantai', `pipe(.36,.29,.07,segs=44) | move(${xl},${yl2},.035)`, PERUNGGU); K.add('lubang_gelap', silinder(.29, .02, xl, yl2, .012, 'z', 40), HITAM); K.add('lubang_cahaya', `pipe(.285,.25,.012,segs=44) | move(${xl},${yl2},.028)`, MERAH_N); K.add('lubang_tangga', gab([pipa([[xl - .14, yl2 + .24, .03], [xl - .14, yl2 + .24, .34], [xl + .14, yl2 + .24, .34], [xl + .14, yl2 + .24, .03]], .014)]), KROM);
  // langit-langit: pipa, kabel, lampu merah, alarm
  const zp = x => zc + Math.sqrt((R - .16) ** 2 - x * x); K.add(ATAP + 'pipa_atas', gab([[-.72, .03], [-.6, .02], [.62, .02], [.74, .032]].map(([x, r]) => pipa([[x, y0 + .06, zp(x)], [x, y1 - .06, zp(x)]], r))), ABU); K.add(ATAP + 'kabel', gab([-.86, .87, .92].map(x => pipa([[x, y0 + .06, zp(x)], [x, y1 - .06, zp(x)]], .013))), HITAM);
  taruh(K, 'lampu', lampuKurung, [[-.45, .3, zp(.45) - .02], [.45, -.35, zp(.45) - .02], [.42, 1.55, zp(.42) - .02]], ATAP); K.isi.forEach(q => { if (/lampu_1$/.test(q.nama || '')) q.bahan = MERAH_N; }); K.add('lampu_dinding', gab([[.62, y0 + .16, 2.02], [-.62, y0 + .16, 2.02]].map(([x, y, z]) => bola(.045, .05, .045, x, y, z, 20))), MERAH_N); K.add('lampu_dudukan', gab([[.62, y0 + .09, 2.02], [-.62, y0 + .09, 2.02]].map(([x, y, z]) => kotak(.14, .06, .14, x, y, z, .015))), TUA);
  K.add('alarm', gab([kotak(.16, .07, .16, 0, y0 + .08, 2.1, .015), `cone(.075,.03,.09,segs=26) | rot(90,0,0) | move(0,${f(y0 + .16)},2.1)`]), CAT('#5a5f5c', .5, .4)); K.add('teropong_gantung', gab([-1, 1].map(s => `cone(.032,.022,.14,segs=20) | move(${f(-.95 + s * .036)},${f(y0 + .16)},1.2)`).concat([kotak(.07, .04, .04, -.95, y0 + .16, 1.21, .01), pipa([[-.99, y0 + .16, 1.26], [-1, y0 + .12, 1.45], [-.95, y0 + .1, 1.5], [-.9, y0 + .12, 1.45], [-.91, y0 + .16, 1.26]], .006)])), HITAM);
  K.titik.berdiri = [[.0, 0, +(-(yl + .32)).toFixed(3), 0, 'wakil kapten di kaki tangga, mendongak'], [0, 0, 1.75, 0, 'juru mudi'], [.55, 0, -.3, Math.PI / 2, 'juru hitung'], [0, 0, -1.15, 0, 'orang di periskop']]; K.titik.pegang = [[.2, 1.5, +(-L(1.5)).toFixed(3), 'rel tangga kanan'], [-.2, 1.3, +(-L(1.3)).toFixed(3), 'rel tangga kiri']];
  K.titik.kamera = [[.12, .35, .72, 0, 3, 1.0], [.35, 1.5, -2.0, 0, 1.7, 1], [0, 2.9, 1.0, 0, 0, .5]];
});

/* ================= 3. KAPAL PEMASOK BERSENJATA ================= */
buat('kapal-pemasok-bersenjata-42', { nama: 'Kapal pemasok kecil bersenjata', kelompok: KEL, acuan: 'Kelas Kinesaki (kapal pemasok makanan Hayasaki, 62,29 × 9,40 m, sarat 3,11 m; satu meriam 76 mm, dua senapan mesin 13,2 mm); bentuk bangunan perkiraan', tahun: 1942, ukuran: [9.4, 62.3, 20], draf: 3.11, halus: 32, kelas: Kapal, lukis: LAUT }, K => {
  Object.assign(K, ringkas); const c = K.siap(CAT('#6c767a', .65), { dek: M('planks', hex('#7d7059'), .9), bawah: CAT('#6a332b', .7) }), KRM = CAT('#8b8f86', .7), KTUA = CAT('#4a5052', .7);
  raga(K, { L: 62.29, B: 9.4, D: 5, T: 3.11, dek: [[0, 7.9], [.17, 7.2], [.17, 5.1], [.4, 5], [.82, 5.1], [.82, 7.1], [1, 7.4]], hal: 'miring', bur: 'jelajah', gemuk: .7 });
  K.bulwark(0, .165, 1, { t: .07, n: 14 }); K.bulwark(.825, 1, .9, { t: .07, n: 14 }); K.strip('rel_karet', .02, .98, u => 4.55, .09, KTUA, 34);
  // palka muatan depan dan belakang, tiang berderek
  [[.265, 6.2], [.745, 5.4]].forEach(([u, l]) => K.add(K.no('palka_barang'), gab([kotak(4.4, l, .95, 0, K.y(u), 5.45, .06), ...deretan(-l / 2 + .6, l / 2 - .6, 4).map(y => kotak(4.55, .13, .1, 0, K.y(u) + y, 5.95))]), CAT('#6f7260', .85)));
  const derek = (u, us, z0) => { K.tiang(K.no('tiang'), u, 11.5, { z: z0, r: .22, andang: [[8.6, 3.4]] }); const y = K.y(u), y2 = K.y(us); [-1, 1].forEach(s => { K.add(K.no('derek_batang'), pipa([[s * .35, y, z0 + 1.6], [s * 1.0, y2, z0 + 5.2]], .11), KRM); K.add(K.no('derek_tali'), pipa([[s * 1.0, y2, z0 + 5.2], [s * .3, y, z0 + 8.6]], .025), BAJA); }); K.ulang(K.no('derek_kerek'), gab([kotak(.9, .8, .5, 0, 0, .25, .05), silinder(.26, 1.5, 0, 0, .62, 'x', 18)]), [[-1.35, y + .2, z0], [1.35, y + .2, z0]], KTUA); };
  derek(.185, .31, 5.05); derek(.675, .8, 5.05);
  // bangunan tengah bertingkat, anjungan, cerobong
  const a = K.g(5, .36, .64, 7.6, 2.35, '', { pintu: 3 }), b = K.g(a, .37, .575, 6.2, 2.2, '', { pintu: 1 }), j = K.g(b, .378, .465, 5.6, 2.15, 'j'); K.g(j, .385, .43, 3.4, .95, 'p');
  K.add('sayap_anjungan', gab([-1, 1].flatMap(s => [kotak(1.7, 1.9, .1, s * 3.6, K.y(.41), b + .02), kotak(.07, 1.9, 1, s * 4.42, K.y(.41), b + .5), kotak(1.7, .07, 1, s * 3.6, K.y(.41) - .93, b + .5), pipa([[s * 4.2, K.y(.41), b - .02], [s * 3.1, K.y(.41), b - 1.3]], .07)])), c);
  K.C(b, [[.53, 4.4, 1.0, 1.35, { gelang: 1, pipa: 2, tudung: true }]]); K.tg(.455, 7.5, j, { r: .13, andang: [[5, 3.4], [6.4, 2]] }); K.se([[3.0, .605, a]], 5.6, 1.9);
  // meriam 76 mm di panggung haluan, dua senapan mesin di belakang anjungan
  const zg = K.dz(.09); K.add('panggung_meriam', gab([silinder(2.1, .14, 0, K.y(.1), zg + 1.25, 'z', 40), silinder(.75, 1.2, 0, K.y(.1), zg + .6, 'z', 30), ...deret(0, 300, 6).map(q => silinder(.07, 1.2, 1.75 * Math.cos(q / 57.3), K.y(.1) + 1.75 * Math.sin(q / 57.3), zg + .6))]), c); satuMeriam(K, 'm1', .1, zg + 1.32, c);
  K.pasangPart('mitra1', A.mitraliur(c, 1), [2.55, .56, b, 80], ['y', -2, 2]); K.pasangPart('mitra2', A.mitraliur(c, 1), [-2.55, .56, b, -80], ['y', -2, 2]); K.pasang('bak_mitra', A.bak(.95, .95, c), dua([[2.55, .56, b]]));
  K.pasang('sorot', A.sorot(.4, c), dua([[2.2, .44, j + .0, 0]])); K.pasang('corong_angin', [[gab([silinder(.2, 1.3, 0, 0, .65, 'z', 20), `${bubut([[0, 0], [.2, 0], [.36, .36], [.33, .37], [0, .1]], 24)} | rot(80,0,0) | move(0,.06,1.42)`]), KRM]], dua([[2.4, .345, 5.05, 0], [1.9, .62, a, 0]]));
  K.tl({ pagar: [[.175, .355], [.645, .815]], tingkap: [[.04, .15, 4, 1.6], [.38, .62, 8, 1.2], [.85, .96, 4, 1.5]], jangkar: [.045, 2.4, .8], palka: [[0, .9]], x: [1.7], R: 1.15, n: 3, lampu: [.4, 3.2, b + 2.6] });
  K.titik.berdiri = [[0, +(zg + 1.32).toFixed(2), +(-K.y(.1) - 1.2).toFixed(2), 0, 'penembak meriam'], [2.55, +b.toFixed(2), +(-K.y(.56) - .55).toFixed(2), 1.4, 'penembak kiri'], [-2.55, +b.toFixed(2), +(-K.y(.56) - .55).toFixed(2), -1.4, 'penembak kanan']];
});
function satuMeriam(K, id, u, z, c) { K.pasangPart(id, A.meriamSatu(.076, 3, 1.7, c, false), [0, u, z, 0], ['y', -2.3, 2.3]); }
void jumlah;
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-growler.mjs', ASET);
