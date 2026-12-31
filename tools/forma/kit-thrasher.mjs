#!/usr/bin/env node
// Kit episode 064 (dekat Kreta, Februari 1942): potongan geladak kapal selam dengan celah rendah di bawahnya, dan bom pesawat kecil (utuh dan sirip penyok).
// Dipakai bersama, jadi nama kuncinya menurut bendanya. Pakai: node tools/forma/kit-thrasher.mjs [kunci…]
// Geladak: haluan −y, z = 0 = punggung lambung tekan (tempat orang merayap), geladak atas z = 0,66, garis air z = −1,54. Bom: rebah, hidung −y, z = 0 = alasnya.
import { pabrikCerita, tulisCerita, gab, kotak, silinder, bola, pipa, deret, CAT, M, hex, HITAM, KROM, BESI, KUNINGAN, f } from './alat-cerita.mjs';
import { Kapal, bubut, deretan, BAJA } from './kit-alut-laut.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '064 Thrasher';
const acakan = i => { const s = Math.sin(i * 91.7 + 4) * 43758.5; return s - Math.floor(s); };
const keping = (L, y0, y1) => `extrude2d([${L.map(p => `(${f(p[0])},${f(p[1])})`).join(',')}], z0=${f(-y1)}, z1=${f(-y0)}) | rot(90,0,0)`;   // penampang xz ditarik sepanjang y

/* ================= 1. GELADAK DAN CELAH ================= */
buat('geladak-selam-bercelah-41', { nama: 'Potongan geladak kapal selam dengan celah di bawahnya', kelompok: KEL, acuan: 'Geladak luar kapal selam Inggris kelas T: celah setinggi 2 kaki di atas lambung tekan (piagam Victoria Cross Gould dan Roberts); susunan isi perkiraan', tahun: 1941, ukuran: [4.8, 10, 4.6], halus: 32, buka: ['bukab', 'bukaa'], kelas: Kapal, lukis: { keluarga: 'laut', px: 2048, tumpul: .0014, lepas: 'bukaa|bukab|kisi|sekat', bagian: Object.fromEntries(['r_kisi_rangka', 'r_kisi_jeruji', 'kawat_pagar', 'r_bukab_kawat_pagar', 'r_bukaa_robek', 'las', 'tiang_pagar', 'r_bukab_tiang_pagar'].map(n => [n, { aus: -1.2 }])) } }, K => {
  Object.assign(K, { L: 30, B: 10, D: 1, T: 0, y: v => v, dz: () => 0 });
  const R = 2.4, y0 = -5, y1 = 5, ZD = .66, t = .022, LAM = CAT('#46525a', .55, .25), KULIT = CAT('#5b6972', .6, .2), DEK = CAT('#4d565b', .65, .25), GADING = CAT('#6b5a4a', .8, .3), PIPA = CAT('#75807f', .55, .3), KARAT = CAT('#5f4030', .9, .2), hz = x => -R + Math.sqrt(R * R - x * x);
  const yb = -3.1, yk = 3.3, xt = 1.16, xb = 1.36, zb = hz(xb) - .02;   // lubang bom, lubang kisi, tepi atas dan bawah dinding
  // lambung tekan: setengah atas saja, dengan sambungan las dan paku
  K.add('lambung', `cyl(${R},${y1 - y0},segs=96,axis=y) | move(0,0,${-R}) | intersect(${kotak(6, 12, 3.2, 0, 0, -1.6)})`, LAM);
  K.ulang('las', `pipe(${R + .012},${R - .05},.05,segs=96) | rot(90,0,0) | move(0,0,${-R}) | intersect(${kotak(6, 1, 3.2, 0, 0, -1.58)})`, [-3.75, -1.25, 1.25, 3.75].map(y => [0, y, 0]), LAM);
  // rusuk penyangga geladak tiap 0,83 m: kaki di pinggir, balok tipis di bawah pelat (tengahnya bebas untuk merayap)
  const Y = deretan(y0 + .1, y1 - .1, 13).filter(y => Math.abs(y - yb) > .33 && Math.abs(y - yk) > .43);
  K.ulang('r_bukaa_balok', kotak(2 * xt - .06, .05, .035, 0, 0, ZD - t - .0175, .004), Y.map(y => [0, y, 0]), GADING);
  [-1, 1].forEach(s => K.ulang(s < 0 ? 'r_bukab_kaki' : 'kaki', gab([keping([[s * (xt - .03), ZD - t - .03], [s * (xt - .09), ZD - t - .03], [s * (xb - .11), hz(xb - .11) - .02], [s * (xb - .05), hz(xb - .05) - .02]], -.022, .022), kotak(.14, .12, .02, s * (xb - .09), 0, hz(xb - .09) + .004, .004, [0, s * 33, 0])]), Y.map(y => [0, y, 0]), GADING));
  // pelat geladak: berlubang-lubang supaya air lewat; satu robek ditembus bom, satu berlubang masuk
  const gigi = deret(0, 345, 24).map((a, i) => { const r = .25 + (i % 2 ? .085 : -.01) + .05 * acakan(i); return [r * Math.cos(a / 57.3), r * 1.15 * Math.sin(a / 57.3)]; });
  const lubangBom = `extrude2d([${gigi.map(p => `(${f(p[0])},${f(p[1])})`).join(',')}], z0=0, z1=2) | move(.04,${yb},0)`, n = 8, lp = (y1 - y0) / n;
  for (let i = 0; i < n; i++) { const a = y0 + i * lp, c = a + lp / 2, celah = []; for (const x of [-.94, -.7, -.46, -.22, .02, .26, .5, .74, .98]) for (const d of [-.42, 0, .42]) { const y = c + d; if (Math.hypot(x - .06, y - yb) < .52 || (Math.abs(y - yk) < .62 && Math.abs(x) < .58)) continue; celah.push(kotak(.045, .24, .3, x - .02, y, ZD)); }
    let b = `${kotak(2 * xt + .04, lp - .012, t, 0, c, ZD - t / 2)} | cut(${gab(celah)})`; if (Math.abs(c - yb) < lp / 2 + .4) b = `(${b}) | cut(${lubangBom})`; if (Math.abs(c - yk) < lp / 2 + .45) b = `(${b}) | cut(${kotak(.84, .8, 1, 0, yk, ZD)})`; K.add(`r_bukaa_pelat${i + 1}`, b, DEK); }
  // bibir robek melipat ke bawah
  K.add('r_bukaa_robek', gab(deret(0, 324, 10).map((a, i) => { const p = .1 + .09 * acakan(i + 30), g = .055 + .03 * acakan(i + 50); return `sheet([[(${f(-g)},0,0),(${f(g)},0,0)],[(${f(-g * .8)},${f(-p * .35)},${f(-p * .5)}),(${f(g * .7)},${f(-p * .4)},${f(-p * .45)})],[(${f(-g * .3)},${f(-p * .45)},${f(-p)}),(${f(g * .15)},${f(-p * .5)},${f(-p * 1.05)})]], t=.012) | rot(0,0,${f(a - 90)}) | move(${f(.04 + .3 * Math.cos(a / 57.3))},${f(yb + .345 * Math.sin(a / 57.3))},${f(ZD - .012)})`; })), KARAT);
  // dinding geladak: miring sedikit, berlubang pembuang air; sisi −x (r_bukab) dilepas untuk potongan samping
  const sisi = (nama, s) => { const L = [[s * (xt + .005), ZD - t - .001], [s * (xt - .012), ZD - t - .001], [s * (xb - .017), zb], [s * xb, zb]]; K.add(nama + 'dinding', `(${keping(s > 0 ? L : L.slice().reverse(), y0, y1)}) | cut(${gab(deretan(y0 + .42, y1 - .42, 17).map(y => kotak(1, .3, .13, s * 1.25, y, .16)))})`, KULIT); K.add(nama + 'tepi', pipa([[s * (xt + .012), y0, ZD - .02], [s * (xt + .012), y1, ZD - .02]], .022), KULIT); K.add(nama + 'kaki_dinding', pipa([[s * (xb + .004), y0, zb + .025], [s * (xb + .004), y1, zb + .025]], .02), GADING); };
  sisi('', 1); sisi('r_bukab_', -1);
  // sekat di kedua ujung supaya celahnya gelap; sembunyikan r_sekat1 (haluan) atau r_sekat2 (buritan) kalau potongannya disambung
  [y0 + .03, y1 - .03].forEach((y, i) => { const X = deretan(-xb + .03, xb - .03, 15); K.add(`r_sekat${i + 1}_pelat`, keping([...X.map(x => [x, Math.min(hz(x) - .02, ZD - t - .004)]), [xt - .03, ZD - t - .004], [-xt + .03, ZD - t - .004]], y - .01, y + .01), GADING); });
  // isi celah di pinggir: pipa udara, kabel, katup, botol udara; jalur merayap |x| < 0,5 tetap kosong
  const pj = (x, r, a = y0, b = y1) => pipa([[x, a, hz(x) + r + .045], [x, b, hz(x) + r + .045]], r);
  K.add('pipa_celah', gab([pj(.7, .05), pj(.84, .03)]), PIPA); K.add('r_bukab_pipa', pj(-.72, .042), PIPA); K.add('kabel_celah', gab([pj(.94, .014), pj(.98, .014)]), HITAM); K.add('r_bukab_kabel', gab([pj(-.84, .016), pj(-.89, .013)]), HITAM);
  [1, -1].forEach(s => K.ulang(s < 0 ? 'r_bukab_klem' : 'klem', kotak(.34, .035, .025, s * .79, 0, hz(.79) + .012, .004, [0, s * 19, 0]), deretan(y0 + .5, y1 - .5, 7).map(y => [0, y, 0]), GADING));
  K.ulang('flens', `cyl(.085,.05,segs=28,axis=y) | move(.7,0,${f(hz(.7) + .095)})`, [-3.9, -1.6, .9, 2.4].map(y => [0, y, 0]), PIPA);
  K.add('r_bukab_katup', gab([.5, -1.95].flatMap(y => [silinder(.05, .1, -.72, y, hz(.72) + .11, 'z', 24), silinder(.012, .1, -.72, y, hz(.72) + .2, 'z', 12), `torus(.075,.011,segs=28,rings=8) | move(-.72,${y},${f(hz(.72) + .24)})`, kotak(.15, .013, .01, -.72, y, hz(.72) + .24)])), CAT('#8f3b30', .6));
  K.add('botol_udara', gab([1.55].flatMap(y => [silinder(.11, .8, .9, y, hz(.9) + .27, 'y', 32), bola(.11, .09, .11, .9, y - .4, hz(.9) + .27, 24), bola(.11, .09, .11, .9, y + .4, hz(.9) + .27, 24)])), CAT('#6f7b6c', .55, .2)); K.add('botol_ikat', gab([1.3, 1.8].map(y => `pipe(.119,.108,.04,segs=32) | rot(90,0,0) | move(.9,${y},${f(hz(.9) + .27)})`)), GADING);
  // tutup kisi di lubang masuk: engsel di sisi +y
  K.add('r_bukaa_bingkai', `${kotak(.94, .9, .03, 0, yk, ZD + .008, .004)} | cut(${kotak(.82, .78, 1, 0, yk, ZD)})`, GADING);
  const buka = q => `(${q}) | move(0,${f(-(yk + .4))},${f(-(ZD + .03))}) | rot(-112,0,0) | move(0,${f(yk + .4)},${f(ZD + .03)})`, zk = ZD + .042;
  K.add('r_kisi_rangka', buka(gab([kotak(.88, .04, .035, 0, yk - .4, zk), kotak(.88, .04, .035, 0, yk + .4, zk), kotak(.04, .84, .035, -.42, yk, zk), kotak(.04, .84, .035, .42, yk, zk)])), DEK); K.add('r_kisi_jeruji', buka(gab([...deretan(-.33, .33, 9).map(x => kotak(.016, .78, .028, x, yk, zk - .001)), kotak(.82, .016, .02, 0, yk - .14, zk - .002), kotak(.82, .016, .02, 0, yk + .14, zk - .002)])), DEK); K.add('kisi_engsel', gab([-.28, .28].map(x => silinder(.017, .12, x, yk + .4 + .02, ZD + .03, 'x', 16))), BESI);
  K.poros.kisi = [0, +(ZD + .03).toFixed(3), +(-(yk + .4)).toFixed(3)]; K.gerak.kisi = ['x', 0, 1.955];
  // atas geladak: tiang dan kawat pagar, bolder, tali tergulung, pijakan di lambung
  const Yt = [-4.6, -1.5, 1.5, 4.6]; [-1, 1].forEach(s => { const nm = s < 0 ? 'r_bukab_' : ''; K.ulang(nm + 'tiang_pagar', gab([pipa([[0, 0, ZD - .01], [0, 0, ZD + .92]], .017), silinder(.034, .03, 0, 0, ZD + .012, 'z', 20), bola(.024, .024, .024, 0, 0, ZD + .93, 14)]), Yt.map(y => [s * (xt - .07), y, 0]), KULIT); K.add(nm + 'kawat_pagar', gab([.48, .9].map(h => { const L = [[s * (xt - .07), y0, ZD + h]]; Yt.forEach((y, i) => { L.push([s * (xt - .07), y, ZD + h]); const z = Yt[i + 1]; if (z !== undefined) L.push([s * (xt - .07), (y + z) / 2, ZD + h - .035]); }); L.push([s * (xt - .07), y1, ZD + h]); return pipa(L, .006); })), BAJA); });
  K.add('r_bukaa_bolder', gab([[-.12, 0], [.12, 0]].flatMap(([d]) => [silinder(.05, .2, .78, -.35 + d, ZD + .1, 'z', 28), silinder(.064, .022, .78, -.35 + d, ZD + .205, 'z', 28)]).concat(kotak(.17, .46, .02, .78, -.35, ZD + .008, .006))), KULIT);
  K.add('r_bukaa_tali', gab(deretan(0, 3, 4).map(i => `torus(${f(.2 - .012 * i)},.017,segs=40,rings=8) | move(-.72,.85,${f(ZD + .016 + .03 * i)})`).concat(pipa([[-.52, .85, ZD + .017], [-.42, .68, ZD + .017], [-.2, .6, ZD + .017], [.02, .66, ZD + .017], [.12, .5, ZD + .017]], .016))), M('rope', hex('#a8966b'), .95));
  K.ulang('pijakan', pipa([[1.78, -.17, hz(1.78) - .03], [1.86, -.17, hz(1.78) + .05], [1.86, .17, hz(1.78) + .05], [1.78, .17, hz(1.78) - .03]], .014), [-2, 2].map(y => [0, y, 0]), BESI);
  const ey = y => +(-y).toFixed(2);
  K.titik.bom = [[.04, .02, ey(yb + .1), .25, 'bom kedua, di dalam celah'], [-.35, ZD, ey(-1.1), 1.2, 'bom pertama, di atas geladak'], [-1.0, ZD, ey(-1.1), 0, 'tepi geladak, tempat bom dilepas']];
  K.titik.berdiri = [[.35, ZD, ey(-.55), 0, 'jongkok di sebelah bom pertama'], [-.95, ZD, ey(-.2), 0, 'jongkok, menutup senter'], [0, .02, ey(1.4), 0, 'merayap pertama, kepala ke haluan'], [0, .02, ey(yk), 0, 'di lubang masuk, badan atas di luar']];
  K.titik.telentang = [[0, .02, ey(-1.6), 0, 'telentang memeluk bom, kepala ke lubang masuk'], [0, .02, ey(.3), 0, 'yang menarik bahunya']];
  K.titik.kamera = [[-4.2, .55, ey(-.2), 0, .3, ey(-.2)], [.15, .3, ey(2.7), 0, .22, ey(-3)], [.6, 3.4, ey(-1.2), 0, 0, ey(-1.6)], [2.6, 2.1, ey(2.4), 0, .7, ey(-1.5)]];
});

/* ================= 2. BOM PESAWAT KECIL ================= */
const bom = rusak => K => {
  Object.assign(K, { L: 30, B: 10, D: 1, T: 0, y: v => v, dz: () => 0 });
  const HJ = CAT('#6a7063', .6, .15), SR = CAT('#7a7f7c', .55, .35), r = .1, zc = .105, rebah = q => `(${q}) | rot(90,0,0) | move(0,0,${zc})`;   // dibuat berdiri (hidung +z), lalu direbahkan
  K.add('badan', rebah(bubut([[0, .4], [.068, .4], [.088, .47], [r, .56], [r, .9], [.095, .97], [.079, 1.03], [.052, 1.075], [.022, 1.098], [0, 1.1]], 64)), HJ);
  K.add('kerucut', rebah(bubut([[0, 0], [.032, 0], [.036, .012], [.079, .415], [0, .415]], 56)), SR); K.add('cincin_hidung', rebah(`torus(.0985,.005,segs=56,rings=10) | move(0,0,.93)`), HJ);
  const sirip = a => `extrude2d([(.03,.02),(.128,.02),(.128,.19),(.062,.34),(.055,.34)], z0=-.0025, z1=.0025) | rot(90,0,0)${a}`, mir = [45, 135, 225, 315];
  K.add('sirip', rebah(gab(mir.map((a, i) => rusak && i === 1 ? sirip(` | deform("bend",axis="z",angle=1) | rot(0,0,${a + 9})`) : sirip(` | rot(0,0,${a})`)))), SR);
  if (!rusak) K.add('siku_sirip', rebah(gab(mir.map((a, i) => { const q = x => [.121 * Math.cos(x / 57.3), .121 * Math.sin(x / 57.3), .06]; return pipa([q(a), q(mir[(i + 1) % 4])], .0035); }))), SR);
  else K.add('siku_sirip', rebah(gab([2, 3].map(i => { const q = x => [.121 * Math.cos(x / 57.3), .121 * Math.sin(x / 57.3), .06]; return pipa([q(mir[i]), q(mir[(i + 1) % 4])], .0035); }).concat(pipa([[.121 * Math.cos(45 / 57.3), .121 * Math.sin(45 / 57.3), .06], [.05, .13, .045], [.02, .165, .0]], .0035)))), SR);
  // sumbu di samping badan, menghadap atas; lubang kait
  K.add('sumbu', gab([silinder(.028, .014, 0, -.7, zc + r + .003, 'z', 40), silinder(.021, .01, 0, -.7, zc + r + .012, 'z', 36)]), KUNINGAN); K.add('sumbu_paku', gab([-1, 1].map(s => silinder(.004, .006, s * .01, -.7, zc + r + .018, 'z', 14))), BESI); K.add('sumbu_ring', `torus(.03,.003,segs=40,rings=8) | move(0,-.7,${zc + r})`, BESI);
  K.add('kait', gab([silinder(.013, .012, 0, -.82, zc + r + .003, 'z', 24), `torus(.014,.004,segs=24,rings=8) | rot(90,0,0) | move(0,-.82,${zc + r + .02})`]), BESI);
  if (rusak) K.add('goresan', gab(deretan(0, 6, 7).map(i => { const a = 55 + 22 * i + 9 * acakan(i), y = -(.5 + .42 * acakan(i + 9)); return kotak(.004, .05 + .08 * acakan(i + 4), .003, (r + .0002) * Math.cos(a / 57.3), y, zc + (r + .0002) * Math.sin(a / 57.3), 0, [0, 90 - a, 18 * (acakan(i + 2) - .5)]); })), CAT('#a7aaa4', .45, .7));
  K.titik.pegang = [[-.1, zc, .3, 'tangan di bawah ekor'], [.1, zc, .85, 'tangan di dekat hidung'], [0, zc, .6, 'peluk di dada, titik tengah']];
};
const BOM = { kelompok: KEL, tahun: 1941, ukuran: [.2, 1.1, .24], halus: 34, lukis: { px: 1024 }, kelas: Kapal };
buat('bom-pesawat-kecil-41', { nama: 'Bom pesawat kecil 1941', acuan: 'Bentuk umum bom Jerman 50 kg (SC 50): 1,1 m, garis tengah 20 cm. Jenis bom di Thrasher tidak tercatat', ...BOM }, bom(false));
buat('bom-pesawat-kecil-penyok-41', { nama: 'Bom pesawat kecil, sirip penyok', acuan: 'Sama dengan bom-pesawat-kecil-41, sesudah menembus geladak dan tidak meledak', ...BOM }, bom(true));
void KROM;
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-thrasher.mjs', ASET);
