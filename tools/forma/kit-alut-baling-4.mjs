// Kit alutsista: pesawat angkut, glider, amfibi, pengintai ringan, latih, dan serang ringan baling-baling. Alat keluarga & kontrak part: kit-alut-baling.mjs.
// Part tambahan: hidung (hidung glider berengsel atas, x), pintu (pintu penerjun, y), apungl/apungr (pelampung ujung sayap, z). Isi C-47: kit-alut-baling-5.mjs.
// Pakai: node tools/forma/kit-alut-baling-4.mjs [kunci…]
import { Bentuk, kulitBadan, sayapUtama, bidang, stabilo, siripTegak, ujungBulat, elips, pitaKamu, bercak, kokpit, kanopi, cowling, nasel, sumurRoda, runcing, kipas, knalpot, radiator, kakiUtama, kakiV, rodaEkor, rodaPesawat, rodaBersepatu,
  tongkatEkor, rangkaGanda, bibirKokpit, diSayap, kacaAngin, silinderRadial, rongga, jendelaTembus, larasMG, cermin, senapanBola, senapanCincin, hidungKaca, kubahBadan, antenaKawat, pitot, lampuSayap, bomMulus, tangkiLuar, pilon, tempel, gelang, garisBadan, jendela,
  tiangLicin, kawat, Pesawat, daftar, DALAM, LOGAM, GELAP, KNALPOT, badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, prismaZ, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KAYU, KROM, BESI, SENJATA as SENJATA_, loftX, M, hex, tulis } from './kit-alut-baling.mjs';
const ASET = {};
export const DATA = {};
const buat = daftar(ASET, DATA), ANG = 'Angkut, glider, dan amfibi', RINGAN = 'Pengintai ringan dan latih', SER = 'Serang ringan baling-baling';
const pipaH = (p, r, s = 6) => `tube([${p.map(q => `(${q.map(v => +v.toFixed(4)).join(',')})`).join(',')}], r=${r}, segs=${s})`;
/** semua yang digambar di dalam fungsi masuk ke part id */
const ikutPart = (K, id, gambar) => { const [a, u] = [K.add, K.ulang], p = `r_${id}_`, n = nm => (nm.startsWith('r_') ? nm : p + nm); K.add = (nm, ...x) => a.call(K, n(nm), ...x); K.ulang = (nm, ...x) => u.call(K, n(nm), ...x); try { gambar(); } finally { delete K.add; delete K.ulang; } };

/* ---------- ANGKUT PENERJUN 1942 ---------- C-47A. P 19,43 × L 28,95 × T 5,18. Ciri: hidung tumpul membulat, dua mesin bundar, sayap tengah lurus lalu bagian luar meruncing ke belakang, deretan jendela kotak, pintu lebar kiri belakang, sirip berlidah panjang. */
export const DAKOTA = { Z: 2.92, yp: 5.05, y0: -5.35, y1: 6.45, buka: { y0: -5.2, y1: 6.3, x: -.02, z: 2.47 },
  st: Z => [[-8.15, .12, .12, .14, Z - .3], [-8.02, .5, .5, .5, Z - .28], [-7.5, .82, .85, .84, Z - .2, 2.1], [-6.6, 1.08, 1.12, 1.12, Z - .08, 2.2], [-5.2, 1.25, 1.28, 1.26, Z, 2.4], [-3.5, 1.3, 1.32, 1.3, Z, 2.4], [4.4, 1.3, 1.32, 1.3, Z, 2.4], [6.6, 1.1, 1.18, 1.06, Z + .06, 2.2], [8.8, .7, .85, .66, Z + .26], [10.6, .3, .46, .3, Z + .44], [11.25, .06, .14, .1, Z + .52]] };
/** bukaan badan yang dipakai kulit luar DAN pelapis dalam (kit-alut-baling-5): 7 jendela per sisi + pintu penerjun */
export function dakotaBukaan(K, B, A) { const Y = deret(-4.35, 3.15, 7); K.lubang ||= []; jendelaTembus(K, B, Y, 9, .56, .4, { bingkai: A, buka: true }); K.lubang.push(kotak(1.2, 1.5, 1.72, 1.2, DAKOTA.yp, DAKOTA.Z + .14, .06)); }
buat('angkut-penerjun-42', { nama: 'Pesawat angkut penerjun 1942', kelompok: ANG, acuan: 'Douglas C-47A Skytrain/Dakota', tahun: 1942, ukuran: [28.95, 19.43, 5.18], buka: ['bukaa'] }, K => {
  const { Z, y0, y1, buka } = DAKOTA, A = CAT('#59623f', .8), P = CAT('#8c9291', .75), putih = CAT('#d6d4c8', .75), hitam = CAT('#2f3130', .75);
  const B = new Bentuk(DAKOTA.st(Z), { seg: 28 }), Pt = new Bentuk(DAKOTA.st(Z).map(q => [q[0], q[1], q[2], q[3], q[4], q[5], q[6]]), { seg: 28 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -6.05, w: .8, z: Z + .02, depan: .75, belakang: .6, lantai: .44, dx: s * .4, tongkat: 'setir', lubang: s < 0, pintu: .84, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  rongga(K, B, y0, y1, .06); K.lubang.push(kotak(.86, 1.0, 1.72, 0, -5.4, Z + .26, .02));   // pintu ke kokpit
dakotaBukaan(K, B, A);
  // pintu penerjun terbuka di sisi kiri (x positif) belakang
  const { yp } = DAKOTA, zl = Z - .74;
  K.add('pintu_bingkai', [[-.79, 0, .06, 1.8], [.79, 0, .06, 1.8]].map(([d, , w, h]) => `${badan(B.potong(yp + d - w / 2, yp + d + w / 2, .012), { n: 1, seg: 28 })} | intersect(${kotak(1, 1, h, 1.4, yp + d, zl + .88)})`).join(' | add(') + ')', hitam);
  K.add('pintu_ambang', kotak(.1, 1.52, .05, B.zDi ? 1.12 : 1, yp, zl - .0, .01), BESI);
  const pita = [6.75, 7.2, 7.65].map((y, i) => ({ bahan: i % 2 ? hitam : putih, potong: kotak(4, .46, 4, 0, y, Z) }));
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .5 }, zona: pita, buka, panel: [-7.35, -6.75, -3.9, -2.4, -.9, .6, 2.1, 3.7, 8.4, 9.6], garis: [[38, -4.9, 4.2], [-28, -4.9, 4.2]] });
  { const dl = badan(B.potong(y0 + .02, y1 - .02, -.055), { n: 1, seg: 28 }); K.add('lantai', `${kotak(2.6, y1 - y0 - .06, .05, 0, (y0 + y1) / 2, zl - .012)} | intersect(${dl})`, BESI); K.add('lantai_balok', `${deret(y0 + .5, y1 - .5, 11).map(y => kotak(2.6, .06, .42, 0, y, zl - .24)).join(' | add(')}${')'.repeat(10)} | intersect(${dl})`, P); }
  // kaca kokpit: dua kaca depan miring + jendela samping, atap menyatu dengan kulit
  kanopi(K, B, { st: [[-7.05, .55, Z + .98, 2.8], [-6.6, .8, Z + 1.32, 3], [-6.1, .88, Z + 1.42, 2.8], [-5.35, .8, Z + 1.38, 2.5]], bingkai: [-6.62, -6.2, -5.75, -5.38], rel: [[90, -7.05, -6.6], 34], warna: A }); K.add('atap_kokpit', badan([[-6.64, .52, .06, .1, Z + 1.32, 3], [-6.0, .66, .08, .1, Z + 1.42, 3], [-5.3, .72, .06, .2, Z + 1.36, 3], [-4.7, .4, .03, .2, Z + 1.26, 2]], { seg: 20 }), A);
  K.add('kubah_bintang', bola(.26, .3, .22, 0, -4.55, Z + 1.32, 16), BENING); K.add('kubah_bintang_kaki', `torus(.26,.02,segs=20,rings=6) | scale(1,1.14,1) | move(0,-4.55,${Z + 1.325})`, A);
  // sayap: bagian tengah lurus + bagian luar meruncing
  const S = [[.7, -3.25, 4.35, Z - .98, .15, .02, 0], [3.5, -3.25, 4.35, Z - .98, .15, .02, 0], ...ujungBulat([[3.75, -3.2, 4.25, Z - .96, .15, .02, 0], [13.5, .1, 1.45, Z - .02, .09, .015, 0]], .97, .5)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [8.6, 13.4, .76], flap: [.95, 8.3, .82] });
  DUA.forEach(([s, n]) => K.add('sambung_' + n, pipaH([[s * 3.62, -3.24, Z - .9], [s * 3.62, -2.6, Z - .56], [s * 3.62, -1.4, Z - .55], [s * 3.62, .9, Z - .86]], .025), P));
  K.add('pangkal', badan([[-3.1, .7, .1, .2, Z - 1.05, 3], [-2.4, 1.0, .12, .3, Z - 1.05, 3], [.6, .95, .1, .22, Z - 1.05, 3], [1.4, .5, .08, .1, Z - 1.1, 3]], { seg: 20 }), P);
  const xm = 2.82, zn = Z - .72, X = [-xm, xm];
  cowling(K, 'mesin', X, -5.35, zn, .7, 1.15, { mulut: .5, ekor: .69, bahan: A, n: 7, baris: 2, sirip: 14 });
  nasel(K, 'nasel', X, [[-4.35, .66, .68, .68, zn], [-3.4, .62, .62, .72, zn], [-2, .52, .5, .7, zn], [-.2, .4, .36, .46, zn + .02], [1.6, .06, .06, .08, zn + .1]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-3.6] });
  K.ulang('gas', pipa([[.42, -3.9, -.46], [.5, -3.5, -.54], [.5, -3.1, -.56]].map(([x, y, z]) => [x, y, zn + z]), .1), [[-xm, 0, 0], [xm, 0, 0]], KNALPOT); K.ulang('masuk', kotak(.3, .9, .16, 0, -4.5, zn + .72, .05), [[-xm, 0, 0], [xm, 0, 0]], A);
  X.forEach((x, i) => kipas(K, 'baling' + (i + 1), x, -5.58, zn, 1.75, 3, { lebar: .32, spinner: [.17, .32] }));
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * xm, y: -2.95, R: .57, W: .4, ya: -2.5, za: zn - .5, sisi: s, garpu: true, r: .08 }); K.add('sumur_' + n, kotak(.72, 1.35, .1, s * xm, -2.3, zn - .66), HITAM); });
  stabilo(K, runcing(.12, 2.5, 8.0, 4.06, 1.1, 9.25, { z: Z + .55, dih: 0, t0: .11, t1: .08, m: 0, r: .6 }), { atas: A, bawah: P, elev: [.42, 3.7, [9.75, 9.75]] });
  siripTegak(K, 'sirip', [[Z + .5, 10.55, .8], [Z + .8, 6.3, 5.0], [Z + 1.05, 7.4, 3.95], [Z + 1.7, 8.25, 3.05], [Z + 2.9, 8.75, 2.3], [Z + 3.6, 9.05, 1.75], [Z + 3.86, 9.4, 1.0]], { bahan: A, kemudi: { z0: Z + .55, z1: Z + 3.82, u: [10.05, 9.95] } });
  rodaEkor(K, 0, 8.75, Z - .3, .23, .16, { zR: 1.78 });
  lampuSayap(K, 14.25, .75, Z + .05); K.add('pitot', cermin([.26, -6.85, 0]).map(([x, y]) => pipa([[x, y, B.zDi(y, x) - 2.0 + 0], [x, y, B.bawah(y) - .26], [x, y - .42, B.bawah(y) - .28]].slice(1).concat([]), .016)).join(' | add(') + ')', GELAP);
  K.add('pitot_kaki', cermin([.26, -6.85, 0]).map(([x, y]) => tiangLicin([x, y, B.bawah(y) - .29], [x, y, B.bawah(y) + .12], .08, .03)).join(' | add(') + ')', GELAP);
  antenaKawat(K, [0, -3.9, Z + 1.28], [0, 9.5, Z + 3.74], .5);
  K.titik.duduk.push(...[-3.95, -2.79, -1.63, -.47, .69, 1.85, 3.01].flatMap(y => [[.68, zl + .47, -y, -Math.PI / 2, 'penerjun'], [-.68, zl + .47, -y, Math.PI / 2, 'penerjun']]));
  K.titik.berdiri = [[.45, zl + .02, -yp, Math.PI / 2, 'penerjun di pintu'], [-.05, zl + .02, -4.1, Math.PI, 'pengatur terjun']];
  K.titik.kamera = [[-.1, zl + 1.55, -5.9, 0, zl + .75, 1.5], [-.75, zl + 1.45, -3.2, .75, zl + .8, -5.6]];
});

/* ---------- ANGKUT TIGA MESIN BERGELOMBANG 1936 ---------- Ju 52/3m. P 18,9 × L 29,25 × T 4,5. Ciri: kulit seng bergelombang, tiga mesin (dua mesin sayap serong ke luar), badan kotak, sayap ganda sempit di tepi belakang, roda tetap. */
buat('angkut-kulit-gelombang-36', { nama: 'Pesawat angkut kulit bergelombang 1936', kelompok: ANG, acuan: 'Junkers Ju 52/3m', tahun: 1936, ukuran: [29.25, 18.9, 4.5] }, K => {
  const Z = 2.55, A = CAT('#5d6a4c', .75), H = CAT('#4a5542', .75), P = CAT('#93a7ad', .75), kuning = CAT('#c9a63c', .75), al = CAT('#6e7a5c', .7);
  const kamu = [{ bahan: H, poli: [[[-16, -5], [-9, -5], [-5, 6], [-16, 2]], [[-4, -9], [2, -9], [5, 1], [-1, 6]], [[8, -5], [13, -5], [16, 2], [10, 6]], [[-4, 7], [3, 7], [1, 12], [-6, 12]]] }];
  const B = new Bentuk([[-6.6, .56, .56, .58, Z], [-5.9, .72, .74, .78, Z, 2.6], [-5.0, .86, 1.0, .95, Z, 3.6], [-3.6, .92, 1.1, 1.05, Z, 4.4], [3.6, .92, 1.1, 1.05, Z, 4.4], [6.4, .68, .86, .7, Z + .16, 3.6], [9.2, .34, .52, .34, Z + .4, 3], [10.9, .08, .2, .12, Z + .52, 2.4]], { seg: 28 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -4.3, w: .68, z: Z + .34, depan: .8, belakang: .45, lantai: .34, dx: s * .34, tongkat: 'setir', lubang: s < 0, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  kokpit(K, B, { y: 4.1, w: .42, z: Z + .5, depan: .4, belakang: .42, lantai: .42, hadap: 180, panel: false, tongkat: null, peran: 'penembak punggung' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .45 }, kamu, zona: [{ bahan: kuning, potong: kotak(3, .7, 4, 0, 5.6, Z) }] });
  const gel = (d, a, b) => pipaH(deret(a, b, 24).map(y => B.titik(y, d, .003)), .017, 4); [75, 60, 45, 31, 19, 8, -3, -14, -27].forEach(d => K.add('gelombang', `${gel(d, d > 40 ? -3.4 : -5.6, 10.2)} | add(${gel(180 - d, d > 40 ? -3.4 : -5.6, 10.2)})`, al)); K.add('gelombang', gel(90, 4.7, 10.2), al);
  kanopi(K, B, { st: [[-5.3, .55, Z + .98, 3], [-4.85, .76, Z + 1.42, 3.2], [-4.2, .8, Z + 1.5, 3], [-3.55, .74, Z + 1.42, 2.8]], bingkai: [-4.86, -4.4, -3.98, -3.58], rel: [90, 60, 32], warna: A });
  bibirKokpit(K, B, 3.7, 4.52, .4); senapanCincin(K, 'mgpunggung', 0, 4.1, Z + 1.14, { R: .4, dongak: 14, L: .95, maju: .37 });
  jendela(K, 'jendela', B, deret(-2.8, 2.6, 6), 14, .56, .42, { bingkai: H }); K.add('pintu', tempel(B, 3.75, 2, [1.0, 1.35, .024], { tanam: .7 }), al); K.add('pintu_gagang', tempel(B, 3.42, 2, [.14, .03, .06], { tanam: .4 }), GELAP);
  const S = [[.6, -3.0, 4.5, Z - .72, .17, .02, 0], ...ujungBulat([[.95, -2.95, 4.4, Z - .72, .17, .02, 0], [14.1, .35, 1.6, Z + .78, .1, .02, 0]], .52, .3, 4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, rusuk: deret(1.3, 14.0, 27), rusukBahan: al });
  // sayap kedua sempit di belakang tepi sayap (flap + aileron ganda)
  const Sf = (a, b) => [a, b].map(x => { const p = diSayap(S, x, 1.0); return [x, p[1] + .05, .62 - x * .017, p[2] - .1, .12, .02, 4]; });
  DUA.forEach(([s, n]) => { bidang(K, 'sayapganda_' + n, s, Sf(1.0, 14.1), { atas: A, bawah: P, kontrol: [{ id: 'ail' + n, x0: 8.4, x1: 14.0, u: .06 }, { id: 'flap' + n, x0: 1.2, x1: 8.3, u: .06 }] });
    K.gerak['ail' + n] = ['x', -.3 * s, .3 * s]; K.gerak['flap' + n] = ['x', 0, .6];
    K.ulang('gantung_' + n, kotak(.05, .42, .07, 0, 0, 0, .01), [1.8, 4.4, 7.0, 9.6, 12.2, 13.8].map(x => { const p = diSayap(S, x, 1.0); return [s * x, p[1] - .02, p[2] - .07]; }), GELAP); });
  // tiga mesin
  cowling(K, 'mesin0', 0, -7.35, Z, .66, .95, { mulut: .48, ekor: .64, bahan: A, n: 9, baris: 1 }); kipas(K, 'baling2', 0, -7.55, Z, 1.45, 3, { lebar: .28, spinner: [.15, .28] });
  const xm = 3.9, zn = Z - .42; cowling(K, 'mesin1', [-xm, xm], -4.5, zn, .66, .95, { mulut: .48, ekor: .64, bahan: A, n: 9, baris: 1 });
  nasel(K, 'nasel', [-xm, xm], [[-3.75, .6, .62, .62, zn], [-2.9, .5, .5, .54, zn], [-1.4, .36, .3, .4, zn], [.4, .06, .06, .08, zn]], { bahan: A, bawah: { bahan: P, k: .3 } });
  kipas(K, 'baling1', -xm, -4.7, zn, 1.45, 3, { lebar: .28, spinner: [.15, .28] }); kipas(K, 'baling3', xm, -4.7, zn, 1.45, 3, { lebar: .28, spinner: [.15, .28] });
  K.ulang('gas', pipa([[0, -.5, 0], [.06, 0, -.06], [.06, 1.1, -.12]], .06), [[-xm + .45, -3.2, zn - .42], [xm + .45, -3.2, zn - .42], [.45, -5.9, Z - .56], [-.55, -5.9, Z - .56]], KNALPOT);
  DUA.forEach(([s, n]) => { rodaBersepatu(K, 'f' + n, s * 1.98, -2.0, .52, .3, Z - .95, { bahan: A, bawah: .55, lebar: .4 }); K.add('kaki_' + n, `${tiangLicin([s * 1.78, -2.0, .56], [s * .7, -2.0, Z - .82], .14, .06)} | add(${tiangLicin([s * 1.78, -1.9, .56], [s * .75, -.7, Z - .85], .12, .05)})`, GELAP); });
  stabilo(K, runcing(.1, 2.5, 8.1, 4.9, 1.55, 8.65, { z: Z + .62, dih: 0, t0: .11, t1: .08, m: 0, r: .2 }), { atas: A, bawah: P, kamu, elev: [.4, 4.75, [9.75, 9.7]], rusuk: deret(.6, 4.6, 9), rusukBahan: al });
  siripTegak(K, 'sirip', [[Z + .45, 8.2, 3.0], [Z + 1.0, 8.6, 2.65], [Z + 2.0, 9.15, 2.15], [Z + 2.38, 9.4, 1.8], [Z + 2.45, 9.6, 1.4]], { bahan: A, kemudi: { z0: Z + .5, z1: Z + 2.42, u: [10.05, 10.0] } });
  rodaEkor(K, 0, 9.3, Z + .12, .2, .14, { zR: 1.55 });
  lampuSayap(K, 14.55, .9, Z + .84); pitot(K, -11.5, -.25, Z + .42, .5); antenaKawat(K, [0, -3.0, Z + 1.08], [0, 9.4, Z + 2.42], .55);
});

/* ---------- GLIDER SERBU KOTAK 1943 ---------- Waco CG-4A. P 14,7 × L 25,5 × T 3,84. Ciri: badan kotak berlapis kain, hidung kaca besar yang terangkat ke atas untuk muat jip, sayap lurus panjang bertiang, dua pilot berdampingan, tanpa mesin. */
buat('glider-serbu-43', { nama: 'Glider serbu hidung angkat 1943', kelompok: ANG, acuan: 'Waco CG-4A', tahun: 1943, ukuran: [25.5, 14.7, 3.84] }, K => {
  const Z = 1.6, A = CAT('#5f6843', .82), P = CAT('#8f948c', .8), putih = CAT('#d6d4c8', .78), hitam = CAT('#2f3130', .78);
  const y0 = -3.1, Bh = new Bentuk([[-4.95, .5, .42, .4, Z - .3, 3], [-4.6, .84, .72, .72, Z - .18, 3.6], [-4.0, 1.0, 1.0, .95, Z - .02, 4.6], [y0, 1.06, 1.12, 1.05, Z, 6]], { seg: 28 });
  const B = new Bentuk([[y0 + .03, 1.06, 1.12, 1.05, Z, 6], [1.6, 1.06, 1.12, 1.05, Z, 6], [3.0, .9, 1.02, .85, Z + .06, 5], [6.0, .46, .62, .44, Z + .3, 4], [8.6, .13, .26, .16, Z + .52, 3.4], [9.4, .05, .14, .1, Z + .58, 3]], { seg: 28 });
  // kabin kosong berbangku dan berlantai
  (K.lubang ||= []).push(badan([[y0 - 1, 1.0, 1.06, .99, Z, 6], [1.55, 1.0, 1.06, .99, Z, 6]], { n: 1, seg: 28 }));
  jendelaTembus(K, B, [-1.9, -.7, .5], 14, .4, .4, { bingkai: A, bulat: .3 });
  const pita = [3.5, 3.95, 4.4].map((y, i) => ({ bahan: i % 2 ? hitam : putih, potong: kotak(4, .46, 4, 0, y, Z) }));
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .8 }, zona: pita, garis: [[50, 1.8, 9.0], [-48, 1.8, 9.0], [6, 1.8, 9.0]], panel: [2.2] });
  K.add('lantai', kotak(1.94, 4.6, .07, 0, -.78, Z - .92), DALAM.kayu); K.ulang('lantai_rusuk', kotak(.09, 4.5, .03, 0, -.78, Z - .875), [[-.62, 0, 0], [.62, 0, 0]], BESI);
  K.ulang('rangka_dalam', `${pipaH([[-.97, 0, -.86], [-.97, 0, .98], [.97, 0, .98], [.97, 0, -.86]], .025)}`, deret(-2.85, 1.4, 5).map(y => [0, y, Z]), DALAM.hijau);
  K.ulang('bangku', `${kotak(.36, 3.5, .04, 0, -.85, Z - .46, .008)} | add(${kotak(.04, 3.5, .05, .14, -.85, Z - .5)})`, [[-.78, 0, 0], [.78, 0, 0]], KAYU); K.ulang('bangku_kaki', kotak(.05, .05, .42, 0, 0, Z - .68), [-.66, .66].flatMap(x => [-2.3, -.85, .6].map(y => [x, y, 0])), BESI);
  // hidung terangkat: seluruh kokpit ikut
  K.lubang = [];
  ikutPart(K, 'hidung', () => {
    for (const s of [-1, 1]) kokpit(K, Bh, { y: -3.72, w: .8, z: Z - .44, depan: .75, belakang: .4, lantai: .42, dx: s * .4, tongkat: 'setir', lubang: false, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
    const zk = Z - .28; K.lubang = [kotak(6, 6, 6, 0, y0 - 3.5, zk + 3), `${kotak(1.9, 2.4, 2.1, 0, y0 - .8, Z)} | intersect(${badan(Bh.potong(-4.86, y0 + .4, -.055), { n: 1, seg: 28 })})`];
    kulitBadan(K, 'moncong', Bh, { bahan: A, bawah: { bahan: P, k: .7 } });
    K.add('kaca', `${cangkang(Bh.potong(-4.95, -3.48), .016, { buka: [false, true], n: 1, seg: 28 })} | intersect(${kotak(6, 6, 3, 0, -4, zk + 1.5)})`, BENING);
    [-4.9, -4.6, -4.02, -3.5].forEach(y => K.add('rangka', pipaH(deret(0, 180, 17).map(d => Bh.titik(y, d, .002)).filter(p => p[2] > zk - .01), .024), A)); [90, 62, 34].forEach(d => K.add('rangka', [d, ...(d < 90 ? [180 - d] : [])].map(g => pipaH(deret(-4.9, -3.5, 6).map(y => Bh.titik(y, g, .002)), .02)).join(' | add(') + (d < 90 ? ')' : ''), A));
    K.add('ambang', pipaH([...deret(-3.48, -4.9, 6).map(y => [Bh.di(y)[1] * .985, y, zk]), ...deret(-4.9, -3.48, 6).map(y => [-Bh.di(y)[1] * .985, y, zk])], .026), A);
    K.add('atap', `${badan(Bh.potong(-3.52, y0 + .0, .0), { n: 1, seg: 28 })} | cut(${badan(Bh.potong(-3.9, y0 + .4, -.045), { n: 1, seg: 28 })}) | intersect(${kotak(4, 2, 3, 0, y0 - .3, zk + 1.48)})`, A);
    K.add('lantai_kokpit', `${kotak(1.9, 1.4, .05, 0, -3.8, Z - .86)} | intersect(${badan(Bh.potong(-4.7, y0, -.03), { n: 1, seg: 28 })})`, DALAM.kayu);
  });
  K.poros.hidung = [0, Z + 1.1, -y0]; K.gerak.hidung = ['x', -1.05, 0]; K.titik.duduk = K.titik.duduk.map(q => q);
  K.ulang('engsel', silinder(.045, .2, 0, 0, 0, 'x', 12), [[-.6, y0 + .01, Z + 1.12], [.6, y0 + .01, Z + 1.12]], BESI);
  const S = [[.004, -2.35, 3.2, Z + 1.18, .15, .03, 0], [8.6, -2.35, 3.2, Z + 1.3, .14, .03, 0], [12.35, -1.75, 2.1, Z + 1.45, .1, .02, 0], [12.7, -1.45, 1.45, Z + 1.46, .07, .015, 0], [12.75, -1.25, 1.1, Z + 1.46, .05, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [7.2, 12.2, .8], rusuk: deret(1.0, 11.6, 15), rusukBahan: A });
  DUA.forEach(([s, n]) => { const a = diSayap(S, s * 4.4, .2), b = diSayap(S, s * 4.4, .62); K.add('tiang_' + n, `${tiangLicin([s * 1.0, -1.55, Z - .82], [a[0], a[1], a[2] - .1], .16, .06)} | add(${tiangLicin([s * 1.0, -.6, Z - .82], [b[0], b[1], b[2] - .1], .14, .055)}) | add(${tiangLicin([s * 2.7, -1.62, Z + .16], [s * 2.7, -1.4, Z + 1.1], .08, .035)})`, A);
    rodaPesawat(K, 'f' + n, s * 1.45, -.4, .4, .24, s); K.add('kaki_' + n, `${tiangLicin([s * 1.3, -.4, .42], [s * 1.0, -.5, Z - .9], .14, .06)} | add(${tiangLicin([s * 1.3, -.4, .42], [s * .95, -1.5, Z - .95], .1, .05)}) | add(${silinder(.035, .4, s * 1.3, -.4, .4, 'x', 10)})`, BESI); });
  K.ulang('luncur', prismaX([[-2.95, .62], [-2.8, .44], [-1.9, .36], [-1.75, .42], [-2.0, .6]], -.05, .05), [[-.6, 0, 0], [.6, 0, 0]], KAYU);
  stabilo(K, [[.05, 7.6, 1.75, Z + .6, .09, 0, 0], [2.6, 7.75, 1.5, Z + .6, .08, 0, 0], [3.0, 8.0, 1.05, Z + .6, .06, 0, 0]], { atas: A, bawah: P, elev: [.15, 2.95, [8.5, 8.5]] });
  siripTegak(K, 'sirip', [[Z + .45, 7.4, 2.35], [Z + .95, 7.85, 1.9], [Z + 2.35, 8.2, 1.4], [Z + 2.95, 8.45, .95], [Z + 3.1, 8.65, .6]], { bahan: A, kemudi: { z0: Z + .5, z1: Z + 3.05, u: [8.95, 8.85] } });
  DUA.forEach(([s, n]) => K.add('tiang_ekor_' + n, tiangLicin([s * .15, 8.1, Z + .3], [s * 1.6, 8.15, Z + .56], .07, .03), A)); rodaEkor(K, 0, 7.4, Z + .28, .15, .1, { zR: 1.0 });
  K.add('kait_tarik', pipa([[0, -2.95, Z + 1.14], [0, -3.12, Z + 1.24], [0, -3.02, Z + 1.32], [0, -2.85, Z + 1.24]], .022), BESI);
  K.titik.duduk.push(...[-2.1, -1.35, -.6, .15].flatMap(y => [[-.78, Z - .44, -y, Math.PI / 2, 'pasukan'], [.78, Z - .44, -y, -Math.PI / 2, 'pasukan']]));
});

/* ---------- GLIDER SERBU KAYU 1943 ---------- Airspeed Horsa Mk I. P 20,43 × L 26,83 × T 5,95. Ciri: badan tabung kayu panjang, hidung kaca bulat, sayap tinggi bertiang satu, sirip punggung sangat tinggi, roda tiga dan papan luncur di perut. */
buat('glider-kayu-43', { nama: 'Glider serbu badan kayu 1943', kelompok: ANG, acuan: 'Airspeed AS.51 Horsa Mk I', tahun: 1943, ukuran: [26.83, 20.43, 5.95] }, K => {
  const Z = 2.15, A = CAT('#5c5f3f', .82), H = CAT('#6e5439', .82), P = CAT('#34373a', .8), putih = CAT('#d6d4c8', .78), hitam = CAT('#2b2d2e', .78);
  const kamu = [{ bahan: H, poli: [pitaKamu(-5.8, 1.6, .25, .4, .3, 14), pitaKamu(-1.2, 1.5, -.3, .4, 1.6, 14), pitaKamu(5.6, 1.7, .3, .4, 1, 5), pitaKamu(9.8, 1.4, -.2, .3, 2, 5)] }];
  const B = new Bentuk([[-7.4, .25, .25, .25, Z - .12], [-7.1, .72, .72, .72, Z - .1], [-6.4, 1.05, 1.06, 1.06, Z - .04], [-5.4, 1.17, 1.17, 1.17, Z], [4.2, 1.17, 1.17, 1.17, Z], [7.4, .92, .92, .92, Z + .1], [10.6, .5, .52, .5, Z + .3], [12.6, .15, .2, .16, Z + .42]], { seg: 28 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -5.95, w: .84, z: Z - .16, depan: .72, belakang: .4, lantai: .42, dx: s * .42, tongkat: 'setir', lubang: false, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  hidungKaca(K, B, { sampai: -5.55, dalam: -5.1, bingkai: [-7.1, -6.75, -6.35, -5.95], rel: [90, 58, 122, 28, 152, 0, 180], warna: A, isi: false, bahan: DALAM.kayu });
  { const dl = badan(B.potong(-7.2, -5.1, -.03), { n: 1, seg: 28 }); K.add('lantai_kokpit', `${kotak(3, 2.2, .05, 0, -6.1, Z - .6)} | intersect(${dl})`, DALAM.kayu); K.add('perut_hidung', `${badan(B.potong(-7.38, -5.54, .006), { n: 1, seg: 28 })} | cut(${badan(B.potong(-7.3, -5.3, -.03), { n: 1, seg: 28 })}) | intersect(${kotak(4, 3, 1.4, 0, -6.4, Z - 1.12)})`, P); }
  const pita = [6.6, 7.05, 7.5, 7.95, 8.4].map((y, i) => ({ bahan: i % 2 ? hitam : putih, potong: kotak(4, .46, 4, 0, y, Z) }));
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .2 }, kamu, zona: pita, panel: [-3.2, -1, 1.2, 3.4, 4.9, 6.2], garis: [[25, -5.3, 6.2], [-20, -5.3, 6.2]] });
  jendela(K, 'jendela', B, deret(-3.9, 4.5, 6), 16, .34, .34, { bulat: 1, bingkai: hitam });
  [[-1, -3.95], [1, 5.1]].forEach(([s, y], i) => { const d = s > 0 ? -2 : 182; K.add('pintu' + i, tempel(B, y, d, [1.75, 1.35, .03], { tanam: .6 }), H); K.add('pintu_rel' + i, [-.72, .72].map(k => tempel(B, y, d + (s > 0 ? k : -k) * 36, [2.6, .05, .05], { tanam: .4 })).join(' | add(') + ')', GELAP); });
  const S = [[.004, -2.6, 3.4, Z + 1.22, .17, .025, 0], [4.6, -2.55, 3.3, Z + 1.24, .17, .025, 0], ...ujungBulat([[4.75, -2.53, 3.27, Z + 1.24, .17, .025, 0], [12.9, -.9, 1.5, Z + 1.6, .1, .015, 0]], .515, .45, 4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [8.2, 12.8, .76], flap: [1.4, 8.0, .8] });
  DUA.forEach(([s, n]) => { const a = diSayap(S, s * 4.4, .3); K.add('tiang_' + n, tiangLicin([s * 1.05, -1.5, Z - .4], [a[0], a[1], a[2] - .12], .22, .09), A);
    rodaPesawat(K, 'r' + n, s * 2.1, -.5, .5, .3, s); K.add('kaki_' + n, `${tiangLicin([s * 1.9, -.5, .52], [s * 1.02, -.5, Z - .45], .16, .08)} | add(${tiangLicin([s * 1.9, -.5, .52], [s * .75, -1.5, Z - .85], .12, .06)}) | add(${tiangLicin([s * 1.9, -.5, .52], [s * .75, .5, Z - .85], .12, .06)}) | add(${silinder(.045, .44, s * 1.94, -.5, .5, 'x', 10)})`, GELAP); });
  rodaPesawat(K, 'fc', 0, -5.6, .36, .22, 1); K.add('kaki_depan', `${tiangLicin([-.17, -5.6, .36], [-.14, -5.5, Z - 1.0], .09, .04)} | add(${tiangLicin([.17, -5.6, .36], [.14, -5.5, Z - 1.0], .09, .04)}) | add(${silinder(.03, .4, 0, -5.6, .36, 'x', 8)}) | add(${tiangLicin([0, -5.55, .85], [0, -4.6, Z - 1.1], .08, .04)})`, GELAP);
  K.add('luncur', prismaX([[-4.4, .84], [-4.1, .62], [-3.4, .54], [2.2, .54], [2.4, .62], [2.3, .72], [-3.6, .72], [-4.1, .84]], -.13, .13), KAYU); K.ulang('luncur_kaki', tiangLicin([0, 0, .7], [0, 0, 1.06], .14, .06), deret(-3.2, 2.0, 5).map(y => [0, y, 0]), GELAP);
  stabilo(K, runcing(.1, 2.2, 10.0, 4.6, 1.3, 10.65, { z: Z + .72, dih: 0, t0: .11, t1: .08, m: 0, r: .2 }), { atas: A, bawah: P, kamu, elev: [.35, 4.4, [11.4, 11.4]] });
  siripTegak(K, 'sirip', [[Z + .3, 10.7, 1.85], [Z + .6, 8.6, 4.25], [Z + 1.0, 9.6, 3.25], [Z + 2.0, 10.15, 2.65], [Z + 3.4, 10.6, 2.0], [Z + 3.72, 10.8, 1.65], [Z + 3.8, 11.0, 1.2]], { bahan: A, kemudi: { z0: Z + .34, z1: Z + 3.76, u: [11.6, 11.55] } });
  K.ulang('kait_tarik', pipa([[0, .16, 0], [0, -.1, -.03], [0, -.14, .05], [0, -.02, .08]], .02), cermin([4.4, -2.55, Z + 1.24]), BESI); lampuSayap(K, 13.2, -.4, Z + 1.64); pitot(K, 0, -6.6, Z - 1.1, .4);
});

/* ---------- KAPAL TERBANG AMFIBI 1942 ---------- PBY-5A. P 19,46 × L 31,7 × T 6,15. Ciri: sayap payung di atas tiang tengah, badan perahu bertingkat, dua mesin di tepi depan sayap, dua gelembung kaca di pinggang, pelampung ujung sayap yang melipat, roda tiga. */
buat('kapal-terbang-amfibi-42', { nama: 'Kapal terbang amfibi patroli 1942', kelompok: ANG, acuan: 'Consolidated PBY-5A Catalina', tahun: 1942, ukuran: [31.7, 19.46, 6.15] }, K => {
  const Z = 2.15, zw = Z + 2.5, A = CAT('#55666e', .78), P = CAT('#b9bcb4', .75), G = CAT('#44525a', .78);
  const B = new Bentuk([[-7.6, .3, .42, .5, Z + .2, 2.2, 1.5], [-7.0, .78, .8, .95, Z + .1, 2.3, 1.5], [-5.8, 1.2, 1.05, 1.2, Z + .04, 2.4, 1.45], [-4.2, 1.48, 1.2, 1.3, Z, 2.4, 1.4], [-1.5, 1.55, 1.25, 1.35, Z, 2.3, 1.4], [.55, 1.5, 1.25, 1.3, Z + .02, 2.2, 1.45], [.75, 1.48, 1.25, 1.0, Z + .02, 2.2, 1.6], [3.5, 1.15, 1.15, .75, Z + .14, 2.1, 1.7], [6.2, .68, .85, .5, Z + .42, 2, 1.8], [9.0, .3, .5, .3, Z + .78], [11.0, .08, .2, .12, Z + 1.0]], { seg: 28 });
  hidungKaca(K, B, { sampai: -7.12, dalam: -6.35, bingkai: [], rel: [], warna: A, isi: false });
  for (const s of [-1, 1]) kokpit(K, B, { y: -4.85, w: .9, z: Z + .42, depan: .8, belakang: .45, lantai: .42, dx: s * .44, tongkat: 'setir', lubang: s < 0, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  kubahBadan(K, B, 'kubah1', -6.42, .5, { tinggi: .5, L: .85, laras: 2, jarak: .12, dongak: 10, bahan: A, benam: .06 });
  rongga(K, B, 1.7, 4.3, .06); // ruang gelembung
  const yg = 2.75; DUA.forEach(([s, n]) => { const p = B.titik(yg, s > 0 ? 28 : 152); K.lubang.push(`${bola(.6, .98, .56, p[0], yg, p[2], 18)}`);
    K.add('gelembung_' + n, `${bola(.62, 1.0, .58, p[0], yg, p[2], 20)} | cut(${bola(.605, .985, .565, p[0], yg, p[2], 20)}) | cut(${badan(B.potong(1.4, 4.4, -.02), { n: 1, seg: 28 })})`, BENING);
    [-.5, 0, .5].forEach(d => { const k = Math.sqrt(1 - d * d); K.add('gelembung_rusuk_' + n, `${bola(.632, .03, .592, 0, 0, 0, 18).replace(/$/, '')} | scale(${k.toFixed(3)},1,${k.toFixed(3)}) | move(${p[0]},${yg + d},${p[2]}) | cut(${bola(.6, .98, .56, p[0], yg, p[2], 18)}) | cut(${badan(B.potong(1.4, 4.4, -.02), { n: 1, seg: 28 })})`, A); });
    senapanBola(K, 'mgsamping' + n, p[0] + s * .2, yg + .15, p[2] + .12, { arah: s > 0 ? 270 : 90, dongak: 6, L: .85, dalam: .5 }); });
  K.add('lantai_gelembung', kotak(1.5, 2.4, .05, 0, 3.0, Z - .32), DALAM.hijau); K.ulang('peti_peluru', kotak(.28, .4, .26, 0, 0, 0, .015), [[-.3, 2.2, Z - .16], [.3, 2.2, Z - .16], [0, 3.8, Z - .16]], G);
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .1 }, panel: [-5.7, -3.4, -1.8, .2, 1.55, 4.4, 6.4, 8.2], garis: [[35, -4, 1.5], [0, -6.5, 9.5]] });
  K.add('undakan', badan(B.potong(.5, .72, .012).map(q => q), { n: 1, seg: 28 }) + ` | intersect(${kotak(4, 1, 2, 0, .6, Z - 1.1)})`, G);
  kanopi(K, B, { st: [[-5.75, .7, Z + 1.08, 2.8], [-5.3, .95, Z + 1.55, 3], [-4.7, 1.0, Z + 1.68, 2.8], [-4.0, .92, Z + 1.55, 2.5], [-3.6, .6, Z + 1.22]], bingkai: [-5.3, -4.85, -4.35, -3.95], rel: [90, 62, 34], warna: A });
  jendela(K, 'jendela', B, [-2.6, -.6], 20, .42, .32, { bingkai: G });
  // pilar tengah + tiang sayap
  K.add('pilar', loftY_([[-3.2, .1], [-2.9, .38], [-1.6, .52], [.2, .42], [1.4, .08]], Z + 1.0, zw + .05), A);
  jendela(K, 'jendela_pilar', new Bentuk([[-3.0, .3, .5, .5, Z + 1.7, 3], [-1.6, .5, .5, .5, Z + 1.7, 3], [1, .3, .5, .5, Z + 1.7, 3]]), [-1.7], 4, .42, .28, { bingkai: G });
  const S = [[.004, -3.55, 4.6, zw + .1, .15, .02, 0], [5.8, -3.5, 4.5, zw + .16, .15, .02, 0], [14.6, -2.3, 2.75, zw + .3, .11, .02, 0], [15.55, -1.95, 2.1, zw + .31, .08, .015, 0], [15.85, -1.55, 1.3, zw + .315, .05, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [8.0, 15.0, .78] });
  DUA.forEach(([s, n]) => { [[-2.5, .22], [-.3, .68]].forEach(([y, u]) => { const a = diSayap(S, s * 5.0, u); K.add('tiang_' + n, tiangLicin([s * 1.4, y + .3, Z + .42], [a[0], a[1], a[2] - .12], .2, .08), P); }); K.add('kawat_' + n, kawat([[s * 1.4, -2.2, Z + .42], diSayap(S, s * 5.0, .66)], [[s * 1.4, 0, Z + .42], diSayap(S, s * 5.0, .22)]), BESI); });
  const xm = 2.3, zn = zw + .2; cowling(K, 'mesin', [-xm, xm], -5.75, zn, .68, 1.1, { mulut: .48, ekor: .67, bahan: A, n: 7, baris: 2, sirip: 12 });
  nasel(K, 'nasel', [-xm, xm], [[-4.8, .64, .66, .66, zn], [-3.9, .56, .56, .6, zn], [-2, .42, .4, .46, zn], [.4, .06, .06, .08, zn - .05]], { bahan: A, bawah: { bahan: P, k: .4 } });
  kipas(K, 'baling1', -xm, -5.95, zn, 1.83, 3, { lebar: .34, spinner: [.17, .32] }); kipas(K, 'baling2', xm, -5.95, zn, 1.83, 3, { lebar: .34, spinner: [.17, .32] });
  K.ulang('gas', pipa([[.3, -4.75, .46], [.36, -4.2, .5], [.36, -3.3, .44]], .075), [[-xm, 0, zn], [xm, 0, zn]], KNALPOT);
  // pelampung ujung sayap (turun; terlipat ke ujung sayap saat terbang)
  DUA.forEach(([s, n]) => { const p = 'r_apung' + n + '_', x = s * 13.9, z = zw - 1.35; K.add(p + 'badan', badan([[-2.95, .05, .05, .05, z + .12], [-2.6, .24, .2, .26, z + .04, 2, 1.5], [-1.7, .34, .24, .34, z, 2, 1.5], [-.7, .26, .2, .26, z + .03, 2, 1.5], [.5, .04, .06, .05, z + .12]], { xc: x, seg: 18 }), P); [-2.2, -1.2].forEach(y => K.add(p + 'tiang', tiangLicin([x, y, z + .15], [s * 14.0, y + .25, zw + .26], .16, .06), P)); K.add(p + 'silang', tiangLicin([x, -1.7, z + .15], [s * 12.9, -1.5, zw + .2], .08, .035), P);
    K.poros['apung' + n] = [s * 14.1, zw + .26, 1.6]; K.gerak['apung' + n] = ['z', s > 0 ? 0 : -1.6, s > 0 ? 1.6 : 0]; });
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'r' + n, s * 1.95, .1, .56, .34, s); K.add('kaki_' + n, `${tiangLicin([s * 1.72, .1, .6], [s * 1.38, .1, Z + .3], .16, .09)} | add(${tiangLicin([s * 1.72, .1, .6], [s * 1.2, .05, Z - .55], .12, .06)}) | add(${silinder(.05, .5, s * 1.75, .1, .56, 'x', 12)})`, LOGAM); K.add('sumur_' + n, tempel(B, .1, s > 0 ? -4 : 184, [1.15, 1.0, .03], { bulat: .5, tanam: .55 }), HITAM); });
  rodaPesawat(K, 'fc', 0, -5.7, .38, .24, 1); K.add('kaki_depan', `${tiangLicin([-.2, -5.7, .38], [-.16, -5.55, Z - .85], .1, .05)} | add(${tiangLicin([.2, -5.7, .38], [.16, -5.55, Z - .85], .1, .05)}) | add(${silinder(.035, .46, 0, -5.7, .38, 'x', 10)})`, LOGAM);
  stabilo(K, runcing(.05, 2.4, 8.5, 4.65, 1.5, 9.1, { z: Z + 2.1, dih: 0, t0: .11, t1: .08, m: 0, r: .3 }), { atas: A, bawah: P, elev: [.3, 4.5, [10.0, 10.0]] });
  siripTegak(K, 'sirip', [[Z + .9, 8.0, 3.2], [Z + 1.6, 8.3, 3.05], [Z + 2.6, 8.8, 2.7], [Z + 3.5, 9.3, 2.05], [Z + 3.85, 9.65, 1.45], [Z + 3.97, 9.95, .85]], { bahan: A, kemudi: { z0: Z + 1.25, z1: Z + 3.92, u: [10.35, 10.2] } });
  lampuSayap(K, 15.75, -1.1, zw + .35); pitot(K, -9.5, -2.95, zw + .2, .5); antenaKawat(K, [0, -3.8, Z + 1.3], [0, 10.0, Z + 3.9], .5);
  // radar di sayap
  K.ulang('antena_radar', `${kotak(.03, 1.4, .03)} | add(${deret(-.6, .6, 5).map(y => kotak(.5, .02, .02, 0, y, 0)).join(') | add(')})`, cermin([7.6, -3.5, zw + .1]), GELAP);
});

/* ---------- PENGINTAI KAKI PANJANG 1941 ---------- Fi 156 C-3 Storch. P 9,9 × L 14,25 × T 3,05. Ciri: kaki roda sangat panjang, kabin kaca menggembung ke samping, bilah tetap sepanjang tepi depan sayap, badan kurus, tiang V. */
buat('pengintai-kaki-panjang-41', { nama: 'Pesawat pengintai kaki panjang 1941', kelompok: RINGAN, acuan: 'Fieseler Fi 156 C-3 Storch', tahun: 1941, ukuran: [14.25, 9.9, 3.05] }, K => {
  const Z = 1.72, A = CAT('#56643f', .8), H = CAT('#434f38', .8), P = CAT('#93a7ad', .78), al = CAT('#5f6d4a', .8), kamu = [{ bahan: H, poli: [[[-9, -5], [-4, -5], [-2, 5], [-7, 5]], [[-1, -5], [2, -5], [4, 5], [1, 5]], [[5.5, -5], [9, -5], [9, 5], [7, 5]], [[-1, 5.2], [2, 5.2], [1, 7], [-2, 7]]] }];
  const B = new Bentuk([[-3.0, .16, .2, .26, Z + .02, 3], [-2.6, .3, .32, .42, Z, 3.4], [-1.5, .38, .42, .5, Z, 4], [-.9, .42, .4, .52, Z, 4.5], [1.0, .42, .42, .52, Z, 4.5], [2.0, .3, .5, .4, Z + .06, 3.4], [4.0, .16, .34, .24, Z + .16, 3], [6.4, .04, .14, .1, Z + .26, 2.4]], { seg: 26 });
  kokpit(K, B, { y: -.3, w: .38, z: Z + .02, depan: .7, belakang: .4, lantai: .4 }); kokpit(K, B, { y: .75, w: .38, z: Z + .06, depan: .4, belakang: .4, lantai: .4, panel: false, tongkat: null, peran: 'pengamat' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .55 }, kamu, panel: [-1.6, 1.5], garis: [[30, 2.0, 6], [-20, 2.0, 6]] });
  knalpot(K, B, -2.35, -1.75, 4, Z - .12, { r: .035 }); K.add('masuk', kotak(.16, .1, .12, 0, -2.98, Z - .12, .02), HITAM);
  const zw = Z + 1.22; kanopi(K, B, { st: [[-1.2, .4, Z + .44, 3], [-.85, .56, zw - .06, 4], [-.1, .6, zw, 4.5], [.9, .58, zw - .02, 4.5], [1.7, .34, Z + .82, 3], [2.0, .26, Z + .62, 2.6]], bingkai: [-.85, -.35, .2, .75, 1.25], rel: [[90, -1.2, -.85], 50, 25], warna: A });
  DUA.forEach(([s, n]) => K.add('ambang_' + n, pipaH([[s * .4, -1.15, Z + .42], [s * .55, -.8, Z + .4], [s * .56, .9, Z + .42], [s * .36, 1.65, Z + .5]], .045), A));
  const S = [[.004, -1.0, 1.9, zw + .04, .13, .03, 0], [6.6, -1.0, 1.9, zw + .16, .12, .03, 0], [7.0, -.9, 1.7, zw + .165, .09, .02, 0], [7.125, -.7, 1.35, zw + .167, .05, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.9, 6.8, .74], flap: [.6, 3.8, .74], rusuk: deret(.9, 6.4, 9), rusukBahan: al });
  // bilah tetap di depan sayap
  DUA.forEach(([s, n]) => { bidang(K, 'bilah_' + n, s, [[.55, -1.2, .3, zw + .13, .1, .08, 10], [6.8, -1.2, .3, zw + .25, .1, .08, 10]], { atas: A, bawah: P }); K.ulang('bilah_kaki_' + n, kotak(.03, .24, .05, 0, 0, 0, 0, [14, 0, 0]), deret(.9, 6.5, 6).map(x => [s * x, -.98, zw + .07 + x * .018]), al);
    const f = diSayap(S, s * 3.9, .18), r = diSayap(S, s * 3.9, .66); K.add('tiang_' + n, `${tiangLicin([s * .4, -.65, Z - .4], [f[0], f[1], f[2] - .06], .12, .045)} | add(${tiangLicin([s * .4, -.6, Z - .4], [r[0], r[1], r[2] - .06], .1, .04)}) | add(${tiangLicin([s * 2.3, -.63, Z + .3], [s * 2.3, -.65, zw + .02], .06, .03)})`, A);
    rodaPesawat(K, 'f' + n, s * 1.36, -1.0, .24, .15, s); K.add('kaki_' + n, `${tiangLicin([s * 1.24, -1.0, .26], [s * .56, -.9, Z + .42], .11, .07)} | add(${silinder(.062, .55, 0, 0, 0, 'z', 14)} | rot(0,${s * 28},0) | move(${s * .98},-.96,.86)) | add(${tiangLicin([s * 1.24, -1.0, .28], [s * .36, -1.25, Z - .38], .07, .035)}) | add(${tiangLicin([s * 1.24, -1.0, .28], [s * .4, .1, Z - .42], .07, .035)}) | add(${silinder(.025, .26, s * 1.26, -1.0, .24, 'x', 8)})`, A); });
  stabilo(K, runcing(.05, 1.2, 4.95, 2.35, .85, 5.2, { z: Z + .42, dih: 0, t0: .09, t1: .07, m: 0, r: .3 }), { atas: A, bawah: P, elev: [.2, 2.25, [5.6, 5.6]] }); DUA.forEach(([s, n]) => K.add('tiang_ekor_' + n, tiangLicin([s * .1, 5.5, Z + .12], [s * 1.2, 5.45, Z + .4], .06, .025), A));
  siripTegak(K, 'sirip', [[Z + .3, 4.6, 2.15], [Z + .8, 5.05, 1.75], [Z + 1.35, 5.4, 1.3], [Z + 1.55, 5.6, .95], [Z + 1.62, 5.8, .6]], { bahan: A, kemudi: { z0: Z + .32, z1: Z + 1.6, u: [5.98, 5.95] } });
  kipas(K, 'baling', 0, -3.1, Z - .02, 1.28, 2, { lebar: .22, spinner: [.17, .3], bahan: CAT('#5d3c26', .6), ujung: CAT('#5d3c26', .6) });
  tongkatEkor(K, 5.5, Z + .12, .92); senapanBola(K, 'mgbelakang', 0, 1.55, Z + .98, { arah: 180, dongak: 12, L: .7, dalam: .3 });
});

/* ---------- PENGAMAT RINGAN 1943 ---------- Piper L-4H. P 6,83 × L 10,74 × T 2,03. Ciri: badan kotak kain mungil, sayap tinggi bertiang V, silinder mesin menyembul di kiri-kanan hidung, jendela besar sampai belakang kabin, jari-jari kaki dibungkus kulit. */
buat('pengamat-ringan-43', { nama: 'Pesawat pengamat ringan 1943', kelompok: RINGAN, acuan: 'Piper L-4H Grasshopper', tahun: 1943, ukuran: [10.74, 6.83, 2.03] }, K => {
  const Z = 1.03, A = CAT('#5c6540', .82), P = CAT('#8f948c', .8), putih = CAT('#d6d4c8', .78), hitam = CAT('#2f3130', .78);
  const B = new Bentuk([[-1.95, .16, .18, .22, Z, 3], [-1.7, .3, .3, .32, Z, 3.6], [-1.0, .37, .38, .4, Z, 5], [-.6, .38, .34, .42, Z, 6], [1.0, .38, .34, .42, Z, 6], [1.6, .32, .42, .36, Z + .03, 5], [3.0, .16, .28, .2, Z + .1, 4], [4.4, .03, .1, .07, Z + .17, 3]], { seg: 26 });
  kokpit(K, B, { y: -.2, w: .33, z: Z - .14, depan: .62, belakang: .34, lantai: .24, kaki: { lantai: .24, maju: .4 } }); kokpit(K, B, { y: .72, w: .33, z: Z - .14, depan: .36, belakang: .34, lantai: .24, kaki: { lantai: .24, maju: .2 }, panel: false, peran: 'pengamat' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .8 }, zona: [2.0, 2.28, 2.56].map((y, i) => ({ bahan: i % 2 ? hitam : putih, potong: kotak(3, .29, 3, 0, y, Z) })), panel: [-1.02], garis: [[-30, 1.2, 1.8], [30, 2.8, 4.2], [-30, 2.8, 4.2]] });
  const zw = Z + .96; kanopi(K, B, { st: [[-.98, .3, Z + .4, 4], [-.62, .38, zw - .03, 5], [.2, .39, zw, 5], [1.2, .36, zw - .04, 5], [2.0, .24, Z + .5, 3]], bingkai: [-.62, -.05, .5, 1.1, 1.5], rel: [[90, -.98, -.62], 40], warna: A });
  // mesin empat silinder mendatar
  K.ulang('silinder', `${silinder(.085, .28, 0, 0, 0, 'x', 14)} | add(${deret(-.1, .1, 5).map(d => silinder(.11, .02, d, 0, 0, 'x', 14)).join(') | add(')}) | add(${kotak(.05, .16, .16, .13, 0, 0, .02)})`, [[.4, -1.52, Z + .04], [.4, -1.22, Z + .04], [-.4, -1.52, Z + .04], [-.4, -1.22, Z + .04]], CAT('#8d9294', .5, .5), [[0, 0, 0], [0, 0, 0], [0, 0, 180], [0, 0, 180]]);
  K.add('gas', pipa([[.3, -1.5, Z - .16], [.24, -1.2, Z - .4], [.2, -.8, Z - .5]], .035), KNALPOT); K.ulang('mulut', silinder(.075, .04, 0, 0, 0, 'y', 16), [[-.17, -1.71, Z + .05], [.17, -1.71, Z + .05]], HITAM);
  K.add('tutup_bensin', pipa([[0, -1.25, Z + .3], [0, -1.25, Z + .62]], .008), KROM);
  const S = [[.004, -.72, 1.6, zw + .04, .12, .03, 0], [4.7, -.72, 1.6, zw + .16, .11, .03, 0], ...[[5.1, .1], [5.3, .32], [5.37, .55]].map(([x, d]) => [x, -.72 + d, 1.6 - d * 1.6, zw + .17, .1 - d * .08, .02, 0])];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [2.6, 5.0, .78], rusuk: deret(.6, 4.6, 10), rusukBahan: A });
  DUA.forEach(([s, n]) => { const f = diSayap(S, s * 3.0, .15), r = diSayap(S, s * 3.0, .66); K.add('tiang_' + n, `${tiangLicin([s * .36, -.5, Z - .36], [f[0], f[1], f[2] - .06], .09, .035)} | add(${tiangLicin([s * .36, -.42, Z - .36], [r[0], r[1], r[2] - .06], .08, .03)})`, A);
    rodaPesawat(K, 'f' + n, s * .92, -.72, .22, .2, s);
    K.add('kaki_' + n, `${tiangLicin([s * .8, -.72, .23], [s * .34, -.92, Z - .38], .07, .035)} | add(${tiangLicin([s * .8, -.72, .23], [s * .34, -.2, Z - .38], .07, .035)}) | add(${tiangLicin([s * .8, -.7, .24], [0, -.55, Z - .5], .06, .03)}) | add(${silinder(.022, .24, s * .84, -.72, .22, 'x', 8)})`, A); });
  stabilo(K, ujungBulat([[.04, 3.7, .95, Z + .22, .06, 0, 0], [1.0, 3.8, .85, Z + .22, .05, 0, 0]], .46, .5, 4), { atas: A, bawah: P, elev: [.08, 1.4, [4.2, 4.2]] });
  siripTegak(K, 'sirip', [[Z + .15, 3.75, 1.0], [Z + .4, 3.85, 1.0], [Z + .75, 4.05, .8], [Z + .95, 4.2, .55], [Z + 1.0, 4.3, .35]], { bahan: A, kemudi: { z0: Z + .16, z1: Z + .98, u: [4.38, 4.4] } });
  DUA.forEach(([s, n]) => K.add('kawat_ekor_' + n, kawat([[0, 4.0, Z + .8], [s * .95, 4.1, Z + .22]], [[0, 4.1, Z + .08], [s * .95, 4.1, Z + .22]]), BESI));
  kipas(K, 'baling', 0, -2.06, Z, .92, 2, { lebar: .16, spinner: [.09, .14], bahan: CAT('#8a5a34', .55), ujung: CAT('#8a5a34', .55), catSpinner: LOGAM });
  rodaEkor(K, 0, 4.1, Z + .1, .085, .06, { zR: .66 });
});

/* ---------- PENGEBOM MALAM KAYU 1941 ---------- Polikarpov Po-2 (U-2VS). P 8,17 × L 11,4 × T 3,1. Ciri: sayap ganda kain sederhana, lima silinder telanjang di hidung, dua kokpit terbuka, ekor besar kotak membulat, bom kecil di bawah sayap. */
buat('pengebom-malam-kayu-41', { nama: 'Pesawat kayu pengebom malam 1941', kelompok: RINGAN, acuan: 'Polikarpov Po-2 (U-2VS)', tahun: 1941, ukuran: [11.4, 8.17, 3.1] }, K => {
  const Z = 1.58, A = CAT('#56653f', .84), H = CAT('#3d4a33', .84), P = CAT('#93a7ad', .82), kamu = [{ bahan: H, poli: [bercak(2.8, -.6, 1.1, .6), bercak(-2.4, -.3, 1.2, .6, 1), bercak(4.8, .1, .6, .5, 2), bercak(-4.8, -.5, .6, .5), bercak(0, 2.6, .8, .7, 1), bercak(0, -.9, .8, .4, 2)] }];
  const B = new Bentuk([[-2, .3, .34, .38, Z, 3], [-1.6, .38, .42, .46, Z, 4], [-0.4, .41, .42, .5, Z, 2.6, 5], [1.6, .38, .42, .46, Z, 2.4, 5], [3.021, .2, .26, .28, Z + .08, 2.6, 5], [4.62, .05, .1, .12, Z + .17, 3, 4]], { seg: 26 });
  kokpit(K, B, { y: -.1, w: .31, z: Z - .06, depan: .62, belakang: .32, lantai: .32 }); kokpit(K, B, { y: 1.15, w: .31, z: Z - .06, depan: .5, belakang: .34, lantai: .32, peran: 'juru navigasi' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .8 }, kamu, panel: [-1.55, -.85], garis: [[-42, -.5, 4.3]] });
  bibirKokpit(K, B, -.68, .2, .29); bibirKokpit(K, B, .66, 1.48, .29); kacaAngin(K, 0, -.7, Z + .4, .4, .22); kacaAngin(K, 0, .64, Z + .4, .4, .22); senapanCincin(K, 'mgbelakang', 0, 1.2, Z + .42, { R: .34, dongak: 16, L: .75, cincin: false, maju: .24 });
  silinderRadial(K, 'mesin', 0, -2.12, Z, .52, { n: 5, baris: 1 }); K.add('mesin_piring', silinder(.32, .05, 0, -2.0, Z, 'y', 22), GELAP); K.add('gas', pipa([[.3, -2.05, Z - .28], [.42, -1.7, Z - .36], [.44, -.9, Z - .4]], .045), KNALPOT);
  const At = ujungBulat([[.004, -1.15, 1.65, Z + 1.2, .09, .035, 0], [5.0, -1.15, 1.65, Z + 1.32, .08, .03, 0]], .7, .45, 4), Bw = ujungBulat([[.4, -.75, 1.65, Z - .42, .09, .035, 0], [4.7, -.75, 1.65, Z - .28, .08, .03, 0]], .65, .45, 4);
  sayapUtama(K, 'sayapatas', At, { atas: A, bawah: P, kamu, ail: [2.6, 5.2, .74], rusuk: deret(.6, 4.8, 9), rusukBahan: A }); sayapUtama(K, 'sayapbawah', Bw, { atas: A, bawah: P, kamu, rusuk: deret(.8, 4.6, 8), rusukBahan: A });
  rangkaGanda(K, Bw, At, [[3.6, 3.75]], { xDalam: [.42, .5], bahan: H }); DUA.forEach(([s, n]) => K.add('kabane_' + n, `${tiangLicin([s * .34, -.9, Z + .34], [s * .52, -.95, Z + 1.22], .08, .03)} | add(${tiangLicin([s * .34, -.25, Z + .36], [s * .52, -.05, Z + 1.22], .08, .03)}) | add(${tiangLicin([s * .34, -.9, Z + .34], [s * .52, -.05, Z + 1.22], .05, .025)})`, H));
  bomMulus(K, 'bom', cermin([.75, 0, 0], [1.3, 0, 0]).map(q => q[0]), -.5, Z - .72, .1, .95); K.ulang('bom_rak', kotak(.05, .4, .16, 0, .05, Z - .52), cermin([.75, 0, 0], [1.3, 0, 0]), GELAP);
  stabilo(K, ujungBulat([[.05, 3.52, 1.5, Z + .28, .07, 0, 0], [1.2, 3.57, 1.45, Z + .28, .06, 0, 0]], .6, .5, 4), { atas: A, bawah: P, elev: [.1, 1.7, [4.27, 4.27]] });
  siripTegak(K, 'sirip', [[Z + .12, 3.77, 1.75], [Z + .6, 3.92, 1.7], [Z + 1.05, 4.17, 1.4], [Z + 1.3, 4.42, 1.0], [Z + 1.38, 4.62, .6]], { bahan: A, kemudi: { z0: Z + .14, z1: Z + 1.36, u: [4.54, 4.57] } });
  kipas(K, 'baling', 0, -2.42, Z, 1.2, 2, { lebar: .2, spinner: [.1, .16], catSpinner: LOGAM, bahan: CAT('#7d5534', .6), ujung: CAT('#7d5534', .6) });
  kakiV(K, { x: .92, y: -.85, R: .34, W: .1, w: .34, y0: -1.1, y1: -.2, zb: Z - .44, bahan: H, kain: A }); tongkatEkor(K, 3.92, Z + .05, .95); lampuSayap(K, 5.5, -.35, Z + 1.36);
});

/* ---------- LATIH SAYAP GANDA "CURENG" 1947 ---------- Yokosuka K5Y1 pakaian AURI. P 8,05 × L 11,0 × T 3,2. Ciri: sayap ganda agak ditarik ke belakang, sembilan silinder telanjang dengan cincin buang, dua kokpit terbuka, bom diikat di bawah sayap untuk serangan 29 Juli 1947. */
buat('latih-cureng-47', { nama: 'Pesawat latih sayap ganda Cureng 1947', kelompok: RINGAN, acuan: 'Yokosuka K5Y1 (Cureng, dipakai AURI 1947)', tahun: 1947, ukuran: [11.0, 8.05, 3.2] }, K => {
  const Z = 1.72, A = CAT('#5f6b45', .82), A2 = CAT('#4b5639', .82), P = CAT('#b5b39c', .8);
  const B = new Bentuk([[-1.95, .42, .44, .46, Z], [-1.5, .47, .5, .52, Z, 2.2], [-0.4, .45, .5, .54, Z, 2.2, 3], [1.4, .4, .5, .48, Z, 2.2, 3], [2.931, .22, .32, .3, Z + .08, 2.2, 3], [4.58, .06, .12, .12, Z + .17]], { seg: 26 });
  kokpit(K, B, { y: -.2, w: .33, z: Z + .02, depan: .64, belakang: .32, lantai: .36, peran: 'siswa' }); kokpit(K, B, { y: 1.05, w: .32, z: Z + .02, depan: .55, belakang: .34, lantai: .36, peran: 'penerbang' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .75 }, panel: [-1.5, -.95], garis: [[35, 1.6, 4.3], [-38, 1.6, 4.3]] });
  bibirKokpit(K, B, -.8, .1, .3); bibirKokpit(K, B, .54, 1.38, .3); kacaAngin(K, 0, -.82, Z + .48, .4, .24); kacaAngin(K, 0, .52, Z + .48, .4, .24); K.add('sandaran', badan([[1.36, .1, .1, .1, Z + .44], [1.5, .2, .2, .1, Z + .42], [2.6, .04, .05, .05, Z + .34]], { seg: 14 }), A);
  silinderRadial(K, 'mesin', 0, -2.12, Z, .56, { n: 9, baris: 1 }); K.add('cincin_buang', `torus(.5,.055,segs=28,rings=8) | rot(90,0,0) | move(0,-1.93,${Z})`, KNALPOT); K.add('gas', pipa([[.3, -1.95, Z - .42], [.4, -1.6, Z - .5], [.42, -1.0, Z - .52]], .055), KNALPOT);
  const At = ujungBulat([[.004, -1.35, 1.6, Z + 1.18, .09, .03, 0], [4.7, -.85, 1.6, Z + 1.28, .08, .03, 0]], .8, .5, 4), Bw = ujungBulat([[.42, -.75, 1.45, Z - .48, .09, .03, 0], [4.5, -.35, 1.45, Z - .2, .08, .03, 0]], .8, .5, 4);
  sayapUtama(K, 'sayapatas', At, { atas: A, bawah: P, ail: [2.8, 4.9, .74], rusuk: deret(.6, 4.6, 9), rusukBahan: A }); sayapUtama(K, 'sayapbawah', Bw, { atas: A, bawah: P, ail: undefined, rusuk: deret(.8, 4.4, 8), rusukBahan: A });
  rangkaGanda(K, Bw, At, [[3.2, 3.4]], { xDalam: [.44, .5], bahan: A2, bentuk: 'N', kawatnya: true }); DUA.forEach(([s, n]) => K.add('kabane_' + n, `${tiangLicin([s * .36, -1.2, Z + .36], [s * .52, -1.15, Z + 1.2], .08, .03)} | add(${tiangLicin([s * .36, -.7, Z + .42], [s * .52, -.25, Z + 1.2], .08, .03)}) | add(${tiangLicin([s * .36, -.7, Z + .42], [s * .52, -1.15, Z + 1.2], .06, .025)})`, A2));
  bomMulus(K, 'bom', [-1.35, 1.35], -.55, Z - .72, .13, 1.1); K.ulang('bom_rak', `${kotak(.06, .5, .2, 0, .05, Z - .52)} | add(${kotak(.3, .03, .03, 0, -.1, Z - .6)}) | add(${kotak(.3, .03, .03, 0, .2, Z - .6)})`, [[-1.35, 0, 0], [1.35, 0, 0]], GELAP);
  stabilo(K, ujungBulat([[.05, 3.58, 1.35, Z + .3, .07, 0, 0], [1.2, 3.73, 1.2, Z + .3, .06, 0, 0]], .55, .5, 4), { atas: A, bawah: P, elev: [.1, 1.65, [4.28, 4.3]] }); DUA.forEach(([s, n]) => K.add('tiang_ekor_' + n, tiangLicin([s * .1, 3.98, Z - .0], [s * .95, 4.08, Z + .27], .06, .025), A2));
  siripTegak(K, 'sirip', [[Z + .15, 3.53, 1.95], [Z + .6, 3.88, 1.65], [Z + 1.0, 4.13, 1.35], [Z + 1.3, 4.38, .95], [Z + 1.4, 4.58, .55]], { bahan: A, kemudi: { z0: Z + .17, z1: Z + 1.38, u: [4.53, 4.53] } });
  kipas(K, 'baling', 0, -2.42, Z, 1.3, 2, { lebar: .22, spinner: [.12, .22], catSpinner: LOGAM, bahan: CAT('#7d5534', .6), ujung: CAT('#7d5534', .6) });
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'f' + n, s * 1.12, -1.15, .34, .17, s); K.add('kaki_' + n, `${tiangLicin([s * .98, -1.15, .36], [s * 1.0, -.5, Z - .46], .12, .05)} | add(${tiangLicin([s * .98, -1.15, .36], [s * .38, -1.2, Z - .38], .1, .045)}) | add(${tiangLicin([s * .98, -1.12, .36], [s * .38, -.3, Z - .46], .08, .04)}) | add(${silinder(.028, .28, s * 1.02, -1.15, .34, 'x', 10)})`, A2); });
  rodaEkor(K, 0, 4.13, Z + .1, .12, .08, { zR: 1.02 }); lampuSayap(K, 5.35, .0, Z + 1.31);
});

/* ---------- LATIH KAIN KUNING 1939 ---------- de Havilland DH.82A Tiger Moth. P 7,29 × L 8,94 × T 2,68. Ciri: sayap ganda sama panjang ditarik ke belakang, tangki bensin di tengah sayap atas, hidung ramping bermesin terbalik, dua kokpit terbuka, kuning. */
buat('latih-sayap-ganda-39', { nama: 'Pesawat latih sayap ganda kuning 1939', kelompok: RINGAN, acuan: 'de Havilland DH.82A Tiger Moth', tahun: 1939, ukuran: [8.94, 7.29, 2.68] }, K => {
  const Z = 1.42, K1 = CAT('#c8992a', .78), H = CAT('#5c6540', .82), C = CAT('#6e5439', .82), kamu = [{ bahan: C, poli: [bercak(2.4, -.2, .9, .6), bercak(-1.6, -.5, .8, .5, 1), bercak(-3.8, .3, .6, .6, 2), bercak(0, 2.9, .5, .7, 1), bercak(4.1, .3, .4, .5)] }];
  const B = new Bentuk([[-2.05, .14, .18, .24, Z - .02, 3], [-1.8, .22, .27, .36, Z - .02, 3], [-.9, .3, .33, .42, Z, 3], [-.3, .33, .36, .42, Z, 2.4, 5], [1.6, .3, .36, .38, Z, 2.4, 5], [3.2, .16, .22, .22, Z + .08, 2.6, 5], [4.6, .03, .08, .08, Z + .15, 3, 4]], { seg: 24 });
  kokpit(K, B, { y: .1, w: .27, z: Z - .1, depan: .55, belakang: .3, lantai: .28, peran: 'instruktur' }); kokpit(K, B, { y: 1.2, w: .26, z: Z - .1, depan: .5, belakang: .3, lantai: .28, peran: 'siswa' });
  kulitBadan(K, 'badan', B, { bahan: H, bawah: { bahan: K1, k: -.1 }, kamu, panel: [-1.75, -.72], garis: [[-42, -.6, 4.3]] });
  bibirKokpit(K, B, -.44, .36, .25); bibirKokpit(K, B, .72, 1.46, .25); kacaAngin(K, 0, -.46, Z + .34, .34, .2); kacaAngin(K, 0, .7, Z + .34, .34, .2); K.add('sandaran', badan([[1.46, .06, .06, .1, Z + .32], [1.56, .13, .13, .1, Z + .32], [2.4, .03, .04, .05, Z + .25]], { seg: 12 }), H);
  K.add('gas', pipa([[.24, -1.6, Z - .2], [.32, -1.3, Z - .3], [.32, .5, Z - .4]], .035), KNALPOT); K.add('mulut', kotak(.14, .04, .2, .06, -2.04, Z - .08, .02), HITAM); K.ulang('kisi', kotak(.012, .3, .02), deret(-.18, .06, 4).map(z => [-.27, -1.35, Z + z]), GELAP);
  const sy = (x0, y, z, dih, b) => ujungBulat([[x0, y, 1.33, z, .09, .03, 0], [b - .6, y + (b - .6) * .16, 1.33, z + dih * (b - .6), .08, .03, 0]], .6, .45, 4), At = sy(.35, -1.05, Z + 1.12, .035, 4.47), Bw = sy(.32, -.6, Z - .34, .06, 4.47);
  sayapUtama(K, 'sayapatas', At, { atas: H, bawah: K1, kamu, rusuk: deret(.6, 3.7, 7), rusukBahan: H }); sayapUtama(K, 'sayapbawah', Bw, { atas: H, bawah: K1, kamu, ail: [1.9, 3.85, .76], rusuk: deret(.6, 3.7, 7), rusukBahan: H });
  K.add('tangki', badan([[-1.12, .36, .06, .06, Z + 1.13, 4], [-.8, .37, .14, .1, Z + 1.15, 4], [-.2, .37, .12, .08, Z + 1.14, 4], [.25, .36, .04, .04, Z + 1.13, 4]], { seg: 20 }), K1); K.add('tangki_tutup', silinder(.045, .06, 0, -.7, Z + 1.31, 'z', 12), LOGAM);
  rangkaGanda(K, Bw, At, [[2.7, 2.7]], { xDalam: [.34, .38], bahan: H }); DUA.forEach(([s, n]) => K.add('kabane_' + n, `${tiangLicin([s * .24, -.75, Z + .28], [s * .33, -.98, Z + 1.1], .07, .028)} | add(${tiangLicin([s * .26, -.35, Z + .3], [s * .33, -.25, Z + 1.1], .07, .028)}) | add(${tiangLicin([s * .26, -.35, Z + .3], [s * .33, -.98, Z + 1.1], .05, .022)})`, H));
  stabilo(K, ujungBulat([[.04, 3.65, 1.15, Z + .22, .06, 0, 0], [.95, 3.75, 1.05, Z + .22, .05, 0, 0]], .5, .5, 4), { atas: H, bawah: K1, elev: [.08, 1.35, [4.25, 4.25]] });
  siripTegak(K, 'sirip', [[Z + .1, 4.0, 1.25], [Z + .45, 4.12, 1.12], [Z + .75, 4.3, .92], [Z + .95, 4.5, .62], [Z + 1.02, 4.65, .36]], { bahan: H, kemudi: { z0: Z + .12, z1: Z + 1.0, u: [4.5, 4.55] } });
  kipas(K, 'baling', 0, -2.12, Z, .98, 2, { lebar: .17, spinner: [.09, .14], catSpinner: LOGAM, bahan: CAT('#7d5534', .6), ujung: CAT('#7d5534', .6) });
  kakiV(K, { x: .8, y: -1.0, R: .26, W: .12, w: .26, y0: -1.05, y1: -.35, zb: Z - .36, bahan: H }); tongkatEkor(K, 4.1, Z + .05, .72);
});

/* ---------- LATIH LANJUT 1941 ---------- North American T-6G. P 8,99 × L 12,81 × T 3,57. Ciri: kanopi rumah kaca sangat panjang, mesin bundar bercincin pendek, sayap luar ditarik di tepi depan saja, ekor segitiga membulat. */
buat('latih-lanjut-41', { nama: 'Pesawat latih lanjut 1941', kelompok: RINGAN, acuan: 'North American T-6 Texan/Harvard', tahun: 1941, ukuran: [12.81, 8.99, 3.57] }, K => {
  const Z = 1.92, A = CAT('#b9bdbe', .4, .5), K1 = CAT('#c8992a', .72), G = CAT('#3f4a38', .8);
  const B = new Bentuk([[-1.95, .54, .56, .58, Z], [-1.3, .53, .56, .64, Z, 2.2], [-.4, .48, .56, .66, Z, 2.4], [1.6, .44, .54, .58, Z, 2.4], [3.2, .28, .42, .36, Z + .08, 2.2], [5.0, .1, .2, .16, Z + .2], [5.7, .03, .08, .07, Z + .26]], { seg: 26 });
  kokpit(K, B, { y: -.1, w: .36, z: Z + .06, depan: .72, belakang: .34, lantai: .38, peran: 'siswa' }); kokpit(K, B, { y: 1.35, w: .35, z: Z + .06, depan: .58, belakang: .36, lantai: .38, peran: 'instruktur' });
  kulitBadan(K, 'badan', B, { bahan: A, zona: [{ bahan: K1, potong: kotak(3, .6, 3, 0, 3.3, Z) }, { bahan: G, potong: `${kotak(.7, 1.3, 1, 0, -1.35, Z + .8)}` }], panel: [-1.25, -.75, 2.1, 4.1], garis: [[20, -.7, 2.9], [-20, -.7, 2.9]] });
  cowling(K, 'mesin', 0, -2.75, Z, .62, .72, { mulut: .5, ekor: .61, bahan: K1, bibir: K1, n: 9, baris: 1 }); K.add('gas', pipa([[-.42, -2.1, Z - .36], [-.62, -1.8, Z - .3], [-.62, -1.2, Z - .3]], .07), KNALPOT);
  kanopi(K, B, { st: [[-1.0, .32, Z + .55, 2.6], [-.62, .4, Z + 1.05, 3], [.2, .42, Z + 1.14, 2.8], [1.8, .4, Z + 1.12, 2.8], [2.5, .34, Z + .9, 2.4], [2.95, .2, Z + .55]], bingkai: [-.62, .05, .7, 1.35, 1.95, 2.45], rel: [[90, -1.0, -.62], 48], ruas: [{ sampai: -.6 }, { sampai: .65, part: 'kanopi' }, { sampai: 2.95 }], geser: ['pz', 0, -.6], warna: A });
  const S = [[.35, -1.35, 2.55, Z - .48, .15, .02, 0], [1.45, -1.35, 2.5, Z - .47, .15, .02, 0], ...ujungBulat([[1.6, -1.32, 2.45, Z - .45, .15, .02, 0], [5.8, -.35, 1.45, Z - .04, .11, .015, 0]], .605, .4, 4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: A, ail: [3.4, 6.0, .78], flap: [.55, 3.3, .8] });
  DUA.forEach(([s, n]) => { K.add('ujung_sayap_' + n, kotak(.02, 2.5, .02, s * 1.5, -.15, Z - .28), G); kakiUtama(K, 'f' + n, { x: s * 1.32, y: -1.15, R: .34, W: .22, ya: -1.0, za: Z - .5, sisi: s, r: .055, pintu: [.4, .5, 1.3], pintuBahan: A }); });
  sumurRoda(K, S, .75, -.95, .36);
  stabilo(K, ujungBulat([[.06, 4.35, 1.3, Z + .38, .09, 0, 0], [1.4, 4.6, 1.0, Z + .38, .07, 0, 0]], .55, .45, 4), { atas: A, bawah: A, elev: [.2, 1.85, [5.1, 5.1]] });
  siripTegak(K, 'sirip', [[Z - .1, 5.45, .4], [Z + .3, 4.2, 1.95], [Z + .7, 4.65, 1.5], [Z + 1.2, 5.0, 1.12], [Z + 1.48, 5.2, .75], [Z + 1.55, 5.35, .45]], { bahan: A, kemudi: { z0: Z - .08, z1: Z + 1.53, u: [5.5, 5.5] } });
  kipas(K, 'baling', 0, -2.95, Z, 1.36, 2, { lebar: .26, spinner: [.13, .3], bahan: LOGAM, catSpinner: LOGAM });
  rodaEkor(K, 0, 4.35, Z - .0, .14, .1, { zR: 1.1 }); lampuSayap(K, 6.3, .3, Z + .02); pitot(K, -5.2, -.42, Z - .02, .4); K.add('antena', tiangLicin([0, 3.05, Z + .4], [0, 3.15, Z + .95], .08, .03), G);
});

/* ---------- SERANG DUA EKOR 1968 ---------- OV-10 Bronco. P 12,67 × L 12,19 × T 4,62. Ciri: dua batang ekor disambung stabilo tinggi, kanopi kaca sangat besar menonjol ke samping, sayap lurus di atas badan, sirip kecil bersenjata di perut, baling-baling turbin. */
buat('serang-dua-ekor-68', { nama: 'Pesawat serang ringan dua ekor 1968', kelompok: SER, acuan: 'North American OV-10 Bronco (dipakai TNI AU sebagai OV-10F)', tahun: 1968, ukuran: [12.19, 12.67, 4.62] }, K => {
  const Z = 1.72, zw = Z + .95, xb = 2.15, A = CAT('#5d6b45', .78), H = CAT('#74684c', .78), P = CAT('#b7bbb4', .74), kamu = [{ bahan: H, poli: [bercak(-3.6, -.2, 1.6, .8), bercak(2.8, .3, 1.4, .7, 1), bercak(0, 1.6, .7, 1.2, 2), bercak(0, -3.4, .8, 1.0, 1), bercak(2.2, 4.0, .6, 1.2), bercak(-2.2, 5.5, .6, 1.0, 1)] }];
  const B = new Bentuk([[-5.3, .06, .06, .06, Z - .1], [-4.9, .3, .26, .28, Z - .1], [-4.0, .5, .46, .5, Z - .04, 2.6], [-2.8, .58, .5, .62, Z, 3], [.4, .6, .8, .66, Z, 3.4], [1.8, .56, .86, .56, Z, 3.4], [3.1, .3, .72, -.1, Z + .1, 2.6], [3.35, .1, .5, -.3, Z + .15, 2.4]], { seg: 26 });
  kokpit(K, B, { y: -2.7, w: .5, z: Z + .08, depan: .8, belakang: .4, lantai: .42 }); kokpit(K, B, { y: -1.32, w: .5, z: Z + .18, depan: .6, belakang: .42, lantai: .46, peran: 'pengamat' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .4 }, kamu, panel: [-4.2, -.3, 1.9], garis: [[-10, -.2, 1.8]] });
  kanopi(K, B, { st: [[-4.05, .34, Z + .45, 2.6], [-3.35, .64, Z + 1.12, 2.6], [-2.6, .72, Z + 1.4, 2.5], [-1.2, .74, Z + 1.5, 2.6], [-.4, .62, Z + 1.3, 2.6], [-.1, .5, Z + 1.05, 2.6]], bingkai: [-3.36, -1.95, -1.9, -.45], rel: [[90, -3.36, -.45]], warna: A }); DUA.forEach(([s, n]) => K.add('ambang_' + n, pipaH([[s * .36, -4.0, Z + .36], [s * .62, -3.3, Z + .36], [s * .7, -2.4, Z + .38], [s * .7, -.9, Z + .44], [s * .56, -.15, Z + .5]], .05), A));
  const S = [[.004, -1.1, 2.25, zw + .02, .15, .02, 0], [6.0, -1.1, 2.25, zw + .02, .14, .02, 0], [6.095, -1.0, 2.05, zw + .02, .08, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.6, 5.9, .76], flap: [.7, 1.75, .74] });
  DUA.forEach(([s, n]) => { const x = s * xb, N = new Bentuk([[-2.55, .24, .24, .26, zw + .02, 2.2], [-1.8, .34, .3, .36, zw - .04, 2.6], [-.6, .36, .32, .5, zw - .1, 3], [1.0, .32, .3, .52, zw - .12, 3], [3.4, .2, .22, .3, zw - .05, 2.6], [6.2, .12, .17, .18, zw + .02, 2.2], [7.1, .03, .1, .08, zw + .05]], { xc: x, seg: 20 });
    kulitBadan(K, 'batang_' + n, N, { bahan: A, bawah: { bahan: P, k: .4 }, panel: [-1.75, -.4, 1.6, 4.6] }); K.add('masuk_' + n, kotak(.3, .06, .1, x, -2.36, zw - .3, .03), HITAM); K.add('masuk_bibir_' + n, badan([[-2.36, .2, .09, .09, zw - .3, 3], [-1.7, .26, .06, .12, zw - .3, 3]], { xc: x, seg: 14 }), A);
    K.add('gas_' + n, pipa([[x + s * .26, -1.3, zw + .1], [x + s * .44, -1.05, zw + .14], [x + s * .46, -.75, zw + .16]], .1), KNALPOT);
    kipas(K, s < 0 ? 'baling1' : 'baling2', x, -2.72, zw + .02, 1.3, 3, { lebar: .27, spinner: [.24, .55], bahan: CAT('#3a3b3a', .6), catSpinner: P, kait: s });
    // sirip tegak di ujung batang
    siripTegak(K, 'sirip_' + n, [[zw, 5.2, 1.9, x], [zw + .5, 5.65, 1.55, x], [zw + 1.6, 6.2, 1.15, x], [zw + 1.75, 6.3, .95, x]], { bahan: A, kemudi: { id: 'kemudi' + n, z0: zw + .1, z1: zw + 1.55, u: [6.62, 6.95] } });
    kakiUtama(K, 'r' + n, { x, y: .55, R: .37, W: .26, ya: .2, za: zw - .5, sisi: s, r: .07, pintu: [.3, .6, 1.1], pintuBahan: P });
    // sirip kecil bersenjata di perut
    K.add('sirip_perut_' + n, loftX([[s * .5, .2], [s * 1.55, .09]].sort((a, b) => a[0] - b[0]).map(([q, h]) => [q, lingkar(14, 1, (c, k) => [-.6 + (.75 - Math.abs(q) * .1) * c, Z - .42 - (Math.abs(q) - .5) * .28 + h * k])])), A);
    larasMG(K, 'senapan_' + n, [[s * .85, -1.25, Z - .46], [s * 1.1, -1.25, Z - .53]], .55, .02); pilon(K, 'pilon_' + n, s * 1.45, -.6, Z - .85, Z - .62, .5, P, .06);
    K.add('roket_' + n, badan([[-1.35, .06, .06, .06, Z - .98], [-1.15, .16, .16, .16, Z - .98], [.0, .16, .16, .16, Z - .98], [.12, .12, .12, .12, Z - .98]], { xc: s * 1.45, seg: 14, n: 2 }), CAT('#c9cbc4', .6)); });
  tangkiLuar(K, 'tangki', 0, -.4, Z - 1.02, .28, 2.9, P); pilon(K, 'pilon_tengah', 0, -.4, Z - .8, Z - .58, .7, P);
  K.gerak.elevl = K.gerak.elevr = ['x', -.35, .35];
  bidang(K, 'stabilo', 1, [[.004, 6.0, 1.1, zw + 1.72, .1, 0, 0], [xb + .02, 6.0, 1.1, zw + 1.72, .1, 0, 0]], { atas: A, bawah: P, kontrol: [{ id: 'elevr', x0: .06, x1: xb - .1, u: .7 }] }); bidang(K, 'stabilo2', -1, [[.004, 6.0, 1.1, zw + 1.72, .1, 0, 0], [xb + .02, 6.0, 1.1, zw + 1.72, .1, 0, 0]], { atas: A, bawah: P, kontrol: [{ id: 'elevl', x0: .06, x1: xb - .1, u: .7 }] });
  kakiUtama(K, 'fc', { x: 0, y: -3.75, R: .27, W: .18, ya: -3.5, za: Z - .3, garpu: true, r: .055, pintu: [.24, .66, 1.05], pintuBahan: P });
  lampuSayap(K, 6.08, .1, zw + .04); pitot(K, 5.2, -1.05, zw, .5); K.add('antena', tiangLicin([0, .9, Z + .8], [0, 1.1, Z + 1.2], .3, .03), GELAP); K.add('pintu_muatan', tempel(B, 2.9, 90, [.02, .5, .02]), GELAP);
});

/* ---------- SERANG EKOR T 1975 ---------- FMA IA-58A Pucará. P 14,25 × L 14,5 × T 5,36. Ciri: badan sangat ramping dengan hidung menunduk, kanopi gelembung dua kursi di depan sayap, dua mesin turbin ramping di sayap, ekor T, roda tinggi. */
buat('serang-ekor-t-75', { nama: 'Pesawat serang dua turbin ekor T 1975', kelompok: SER, acuan: 'FMA IA-58A Pucará', tahun: 1975, ukuran: [14.5, 14.25, 5.36] }, K => {
  const Z = 2.15, A = CAT('#6a7350', .78), H = CAT('#8a7552', .78), P = CAT('#a9b4b8', .74), kamu = [{ bahan: H, poli: [pitaKamu(-3.6, 1.4, .2, .3, .5), pitaKamu(-.2, 1.3, -.3, .35, 1.8), pitaKamu(3.2, 1.4, .3, .3, .2), pitaKamu(6.4, 1.0, -.2, .3, 1)] }];
  const B = new Bentuk([[-6.35, .05, .05, .05, Z - .42], [-5.9, .25, .22, .26, Z - .36], [-5.0, .42, .4, .42, Z - .22, 2.2], [-3.8, .5, .52, .56, Z - .06, 2.4], [-1.0, .52, .62, .6, Z, 2.4], [2.0, .5, .62, .58, Z, 2.3], [4.6, .34, .5, .4, Z + .1], [6.6, .18, .34, .2, Z + .28], [7.7, .04, .12, .08, Z + .4]], { seg: 26 });
  kokpit(K, B, { y: -3.75, w: .4, z: Z - .06, depan: .85, belakang: .38, lantai: .32, bidik: true }); kokpit(K, B, { y: -2.35, w: .4, z: Z + .24, depan: .62, belakang: .4, lantai: .42, peran: 'kopilot' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .4 }, kamu, panel: [-5.2, -1.5, .8, 3.0, 5.0], garis: [[25, -1.4, 6], [-18, -4.8, 6]] });
  kanopi(K, B, { st: [[-4.75, .28, Z + .36, 2.4], [-4.3, .4, Z + .82, 2.3], [-3.5, .46, Z + 1.16, 2.2], [-2.3, .47, Z + 1.32, 2.2], [-1.6, .38, Z + 1.1], [-1.1, .16, Z + .72]], bingkai: [-4.28, -3.05, -3.0, -1.75], rel: [[90, -3.0, -1.2]], ruas: [{ sampai: -4.25 }, { sampai: -1.1, part: 'kanopi' }], geser: ['x', -.8, 0], warna: A }); K.poros.kanopi = [0, Z + .6, 1.1];
  const S = [[.3, -1.0, 2.3, Z - .42, .16, .02, 0], [2.3, -1.0, 2.25, Z - .42, .16, .02, 0], [7.0, -.6, 1.55, Z + .14, .12, .015, 0], [7.2, -.5, 1.3, Z + .16, .08, .01, 0], [7.25, -.35, 1.05, Z + .165, .05, 0, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [4.6, 6.9, .76], flap: [.6, 4.5, .74] });
  const xm = 2.35, zn = Z - .1; nasel(K, 'nasel', [-xm, xm], [[-2.75, .22, .24, .24, zn], [-2.2, .32, .34, .34, zn], [-.8, .36, .36, .46, zn - .04], [.8, .32, .3, .42, zn - .04], [2.0, .12, .12, .14, zn]], { bahan: A, bawah: { bahan: P, k: .4 }, panel: [-2.1, -.5] });
  K.ulang('gas', pipa([[.24, -.9, .2], [.46, -.6, .3], [.48, -.2, .34]], .1), [[-xm, 0, zn], [xm, 0, zn]], KNALPOT); K.ulang('masuk', kotak(.3, .05, .1, 0, -2.52, zn - .3, .03), [[-xm, 0, 0], [xm, 0, 0]], HITAM);
  DUA.forEach(([s, n]) => { kipas(K, s < 0 ? 'baling1' : 'baling2', s * xm, -2.92, zn, 1.3, 3, { lebar: .27, spinner: [.235, .6], bahan: CAT('#3a3b3a', .6), catSpinner: P });
    kakiUtama(K, 'r' + n, { x: s * xm, y: -.05, R: .4, W: .4, ya: -.3, za: zn - .4, sisi: s, r: .08, ganda: .22, pintu: [.34, .95, 1.6], pintuBahan: P });
    pilon(K, 'pilon_' + n, s * 4.1, -.2, Z - .5, Z - .28, .7, P, .06); K.add('roket_' + n, badan([[-1.1, .08, .08, .08, Z - .68], [-.9, .2, .2, .2, Z - .68], [.5, .2, .2, .2, Z - .68], [.7, .15, .15, .15, Z - .68]], { xc: s * 4.1, seg: 16, n: 2 }), CAT('#7b8078', .6)); });
  larasMG(K, 'senapan', cermin([.46, -3.2, Z - .1], [.46, -3.15, Z - .24]), .7, .02); larasMG(K, 'meriam', cermin([.2, -4.5, Z - .62]), .8, .03); K.ulang('meriam_selongsong', badan([[-4.9, .05, .05, .05, Z - .62], [-4.4, .09, .09, .1, Z - .6], [-3.4, .05, .05, .06, Z - .58]], { seg: 10 }), [[-.2, 0, 0], [.2, 0, 0]], P);
  tangkiLuar(K, 'tangki', 0, .2, Z - 1.05, .3, 2.8, P); pilon(K, 'pilon_tengah', 0, .2, Z - .82, Z - .52, .7, P);
  siripTegak(K, 'sirip', [[Z + .4, 5.35, 2.35], [Z + .75, 5.75, 2.0], [Z + 2.7, 6.7, 1.3], [Z + 2.95, 6.8, 1.15]], { bahan: A, kemudi: { z0: Z + .55, z1: Z + 2.7, u: [7.1, 7.6] } });
  stabilo(K, runcing(.02, 1.35, 6.55, 2.35, 1.0, 6.8, { z: Z + 2.98, dih: 0, t0: .11, t1: .09, m: 0, r: .1 }), { atas: A, bawah: P, elev: [.12, 2.2, [7.45, 7.45]] }); K.add('peluru_ekor', badan([[6.3, .03, .03, .03, Z + 2.98], [6.6, .11, .11, .11, Z + 2.98], [7.6, .09, .09, .09, Z + 2.98], [7.95, .02, .02, .02, Z + 2.98]], { seg: 12 }), A);
  kakiUtama(K, 'fc', { x: 0, y: -4.75, R: .3, W: .2, ya: -4.6, za: Z - .5, garpu: true, r: .06, pintu: [.26, .85, 1.45], pintuBahan: P }); lampuSayap(K, 7.23, .1, Z + .18); pitot(K, 0, -6.32, Z - .42, .5);
});

/* ---------- SERANG LATIH TURBIN 2004 ---------- Embraer A-29B Super Tucano. P 11,38 × L 11,14 × T 3,97. Ciri: hidung turbin panjang dengan lima bilah, dua kursi bertingkat dalam satu kanopi gelembung, sirip punggung, sensor bulat di bawah, dipakai TNI AU. */
buat('serang-turbin-04', { nama: 'Pesawat serang turbin lima bilah 2004', kelompok: SER, acuan: 'Embraer A-29B Super Tucano (dipakai TNI AU)', tahun: 2004, ukuran: [11.14, 11.38, 3.97] }, K => {
  const Z = 1.75, A = CAT('#6f7d86', .7), H = CAT('#59666e', .7), P = CAT('#a3adb2', .7), kamu = [{ bahan: H, poli: [pitaKamu(-1.9, 1.2, .25, .3, .3, 9), pitaKamu(1.5, 1.2, -.25, .3, 1.8), pitaKamu(4.2, .9, .2, .25, 1)] }];
  const B = new Bentuk([[-4.75, .27, .27, .27, Z + .02], [-4.3, .36, .38, .42, Z], [-3.2, .42, .46, .54, Z, 2.3], [-2.0, .46, .5, .62, Z, 2.4], [.8, .47, .6, .62, Z, 2.4], [2.2, .38, .58, .46, Z + .06, 2.2], [4.4, .18, .34, .22, Z + .2], [5.7, .06, .14, .1, Z + .3]], { seg: 26 });
  kokpit(K, B, { y: -1.35, w: .37, z: Z - .02, depan: .8, belakang: .36, lantai: .34, bidik: true }); kokpit(K, B, { y: .1, w: .37, z: Z + .22, depan: .6, belakang: .38, lantai: .42, peran: 'petugas senjata' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, kamu, panel: [-4.2, -3.3, -2.4, 1.0, 2.8, 4.3], garis: [[15, -4.1, -2.4], [-20, -2.3, 5]] });
  kanopi(K, B, { st: [[-2.35, .26, Z + .46, 2.3], [-1.9, .37, Z + .9, 2.2], [-1.1, .42, Z + 1.18, 2.1], [.1, .43, Z + 1.32, 2.1], [.75, .36, Z + 1.15], [1.4, .16, Z + .72]], bingkai: [-1.92, -.62, -.57], rel: [[90, -.6, 1.1]], ruas: [{ sampai: -1.9 }, { sampai: 1.4, part: 'kanopi' }], geser: ['z', 0, 1.2], warna: H }); K.poros.kanopi = [.36, Z + .55, 0];
  DUA.forEach(([s, n]) => { K.add('gas_' + n, pipa([[s * .3, -4.05, Z + .16], [s * .5, -3.85, Z + .2], [s * .53, -3.5, Z + .2]], .085), KNALPOT); }); K.add('masuk', `${badan([[-4.72, .17, .09, .1, Z - .4, 3], [-4.2, .22, .1, .12, Z - .42, 3], [-3.4, .1, .1, .05, Z - .42, 3]], { seg: 16 })}`, A); K.add('masuk_mulut', kotak(.24, .03, .12, 0, -4.72, Z - .4, .03), HITAM);
  kipas(K, 'baling', 0, -4.95, Z + .02, 1.2, 5, { lebar: .32, spinner: [.28, .62], bahan: CAT('#3a3b3a', .6), catSpinner: H, pedang: true });
  const S = [[.3, -1.45, 2.4, Z - .46, .15, .02, 0], [5.3, -.75, 1.15, Z + .04, .12, .015, 0], [5.5, -.65, .95, Z + .055, .08, .01, 0], [5.57, -.5, .75, Z + .06, .05, 0, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [3.0, 5.2, .74], flap: [.6, 2.9, .74] }); larasMG(K, 'senapan', cermin([2.2, -1.1, Z - .28]), .55, .022);
  DUA.forEach(([s, n]) => { [[1.75, 0], [3.1, 1]].forEach(([x, i]) => pilon(K, 'pilon_' + n + i, s * x, -.35, Z - .68 + x * .06, Z - .38 + x * .06, .6, P, .06)); bomMulus(K, 'bom_' + n, s * 1.75, -.3, Z - .72, .137, 1.9, { bahan: CAT('#5a6a4a', .7) }); K.add('roket_' + n, badan([[-1.05, .07, .07, .07, Z - .62], [-.88, .15, .15, .15, Z - .62], [.35, .15, .15, .15, Z - .62], [.5, .11, .11, .11, Z - .62]], { xc: s * 3.1, seg: 14, n: 2 }), CAT('#c9cbc4', .6));
    kakiUtama(K, 'r' + n, { x: s * 1.88 * .9, y: .15, R: .3, W: .2, ya: -.05, za: Z - .42, sisi: s, r: .055, pintu: [.34, .52, 1.15], pintuBahan: P }); });
  kakiUtama(K, 'fc', { x: 0, y: -3.0, R: .24, W: .16, ya: -2.85, za: Z - .5, garpu: true, r: .05, pintu: [.22, .56, 1.1], pintuBahan: P });
  K.add('sensor', `${bola(.17, .17, .17, 0, -2.05, Z - .74, 16)} | add(${silinder(.12, .14, 0, -2.05, Z - .62, 'z', 16)})`, GELAP); K.add('sensor_kaca', silinder(.07, .02, 0, -2.215, Z - .74, 'y', 14), KROM);
  stabilo(K, runcing(.05, 1.25, 4.35, 2.33, .7, 4.75, { z: Z + .42, dih: 0, t0: .1, t1: .08, m: 0, r: .12 }), { atas: A, bawah: P, elev: [.2, 2.2, [5.1, 5.15]] });
  siripTegak(K, 'sirip', [[Z + .3, 3.0, 2.95], [Z + .6, 3.95, 2.05], [Z + .85, 4.4, 1.55], [Z + 2.0, 5.2, .85], [Z + 2.2, 5.35, .65]], { bahan: A, kemudi: { z0: Z + .36, z1: Z + 2.15, u: [5.4, 5.72] } });
  K.ulang('sirip_perut', prismaX([[4.0, Z - .02], [5.2, Z + .12], [5.2, Z - .12], [4.5, Z - .28]], -.015, .015), [[-.1, 0, 0], [.1, 0, 0]], A); lampuSayap(K, 5.56, -.25, Z + .07); pitot(K, 4.6, -.85, Z - .04, .4); K.add('antena', tiangLicin([0, 2.4, Z + .55], [0, 2.55, Z + .88], .2, .02), H);
});

/* ---------- SERANG BONGKOK 2009 ---------- Air Tractor AT-802U. P 10,87 × L 18,06 × T 3,89. Ciri: hidung turbin sangat panjang, kokpit tinggi di belakang seperti punggung bongkok (asalnya pesawat penyemprot), sayap lurus panjang, roda tetap besar, senjata berderet di bawah sayap. */
buat('serang-bongkok-09', { nama: 'Pesawat serang turunan penyemprot 2009', kelompok: SER, acuan: 'Air Tractor AT-802U', tahun: 2009, ukuran: [18.06, 10.87, 3.89] }, K => {
  const Z = 2.1, A = CAT('#77807f', .72), H = CAT('#5d6767', .72), P = CAT('#a9b0ae', .72);
  const B = new Bentuk([[-4.0, .28, .28, .28, Z + .02], [-3.6, .42, .42, .5, Z, 2.4], [-2.4, .52, .56, .68, Z, 3], [-1.0, .56, .78, .76, Z, 3.4], [.4, .56, .92, .78, Z, 3.4], [1.9, .52, .92, .68, Z, 3], [3.4, .32, .62, .42, Z + .06, 2.6], [5.2, .14, .28, .2, Z + .18, 2.2], [6.1, .05, .1, .08, Z + .26]], { seg: 26 });
  kokpit(K, B, { y: .7, w: .42, z: Z + .42, depan: .78, belakang: .36, lantai: .42, bidik: true }); kokpit(K, B, { y: 1.95, w: .4, z: Z + .46, depan: .52, belakang: .36, lantai: .42, peran: 'awak kedua' });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .55 }, panel: [-3.5, -2.3, -1.3, -.3, 2.9, 4.4], garis: [[25, -3.4, -.3], [-25, -3.4, 5]] });
  K.add('tangki_atas', badan([[-1.6, .1, .06, .1, Z + .66, 3], [-1.2, .34, .14, .1, Z + .72, 3], [-.4, .36, .12, .1, Z + .84, 3], [-.1, .3, .04, .1, Z + .86, 3]], { seg: 18 }), H); K.add('tutup_tangki', silinder(.16, .05, 0, -.85, Z + .94, 'z', 18), GELAP);
  kanopi(K, B, { st: [[-.35, .34, Z + .92, 3], [.12, .48, Z + 1.5, 3], [.9, .5, Z + 1.66, 2.8], [2.1, .47, Z + 1.6, 2.8], [2.75, .3, Z + 1.05, 2.4], [3.1, .16, Z + .75]], bingkai: [.12, .6, 1.3, 1.36, 2.1], rel: [[90, -.35, 2.8], 45], warna: H });
  DUA.forEach(([s, n]) => K.add('gas_' + n, pipa([[s * .34, -3.0, Z + .12], [s * .58, -2.8, Z + .16], [s * .62, -2.2, Z + .16]], .1), KNALPOT)); K.add('masuk', kotak(.34, .3, .16, 0, -3.72, Z - .46, .05), A); K.add('masuk_mulut', kotak(.28, .02, .1, 0, -3.875, Z - .46, .02), HITAM);
  kipas(K, 'baling', 0, -4.2, Z + .02, 1.45, 5, { lebar: .27, spinner: [.29, .6], bahan: CAT('#3a3b3a', .6), catSpinner: H });
  const S = [[.4, -1.0, 2.15, Z - .55, .16, .03, 0], [8.6, -.75, 1.75, Z + .1, .14, .025, 0], [8.95, -.65, 1.5, Z + .13, .09, .02, 0], [9.03, -.5, 1.2, Z + .135, .05, .01, 0]];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [4.9, 8.5, .76], flap: [.8, 4.8, .74] });
  DUA.forEach(([s, n]) => { rodaPesawat(K, 'f' + n, s * 1.62, -1.35, .42, .3, s); K.add('kaki_' + n, `${tiangLicin([s * 1.42, -1.35, .46], [s * .45, -1.05, Z - .72], .3, .07)} | add(${silinder(.045, .34, s * 1.48, -1.35, .42, 'x', 10)})`, H); K.add('pemotong_kawat_' + n, kotak(.02, .1, .34, s * 1.35, -1.52, .75), GELAP);
    [2.4, 3.4, 4.5, 5.6].forEach((x, i) => { const z = diSayap(S, x, .4)[2]; pilon(K, 'pilon' + i + n, s * x, -.25, z - .34, z - .1, .55, P, .055);
      if (i === 0) { K.add('pod_senapan_' + n, badan([[-1.1, .08, .08, .08, z - .5], [-.8, .17, .17, .17, z - .5], [.5, .17, .17, .17, z - .5], [.8, .06, .06, .06, z - .5]], { xc: s * x, seg: 14, n: 2 }), H); K.ulang('pod_laras_' + n, silinder(.018, .7, 0, 0, 0, 'y', 8), lingkar(4, .05, (c, k) => [s * x + c, -1.35, z - .5 + k]), SENJATA_); }
      else if (i === 1) bomMulus(K, 'bom_' + n, s * x, -.3, z - .48, .137, 1.9, { bahan: CAT('#5a6a4a', .7) });
      else if (i === 2) K.add('roket_' + n, badan([[-1.0, .07, .07, .07, z - .5], [-.82, .16, .16, .16, z - .5], [.4, .16, .16, .16, z - .5], [.55, .12, .12, .12, z - .5]], { xc: s * x, seg: 14, n: 2 }), CAT('#c9cbc4', .6));
      else K.ulang('rudal_' + n, rudalKecil(z - .44), [[s * x - .13, 0, 0], [s * x + .13, 0, 0]], H); }); });
  K.add('sensor', `${bola(.2, .2, .2, 0, -1.7, Z - .98, 16)} | add(${silinder(.15, .22, 0, -1.7, Z - .82, 'z', 16)})`, GELAP); K.add('sensor_kaca', silinder(.085, .02, 0, -1.895, Z - .98, 'y', 14), KROM);
  stabilo(K, runcing(.06, 1.45, 4.6, 3.0, 1.15, 4.8, { z: Z + .42, dih: 0, t0: .11, t1: .09, m: 0, r: .1 }), { atas: A, bawah: P, elev: [.25, 2.85, [5.4, 5.4]] }); DUA.forEach(([s, n]) => K.add('tiang_ekor_' + n, tiangLicin([s * .15, 5.3, Z + .02], [s * 1.7, 5.3, Z + .38], .08, .03), H));
  siripTegak(K, 'sirip', [[Z + .2, 4.4, 2.05], [Z + .5, 4.75, 1.7], [Z + 1.7, 5.25, 1.2], [Z + 1.95, 5.4, .95], [Z + 2.0, 5.5, .75]], { bahan: A, kemudi: { z0: Z + .22, z1: Z + 1.93, u: [5.72, 5.82] } });
  rodaEkor(K, 0, 5.2, Z + .05, .22, .14, { zR: 1.25 }); lampuSayap(K, 9.0, -.1, Z + .15); pitot(K, 7.6, -.8, Z + .02, .4); K.ulang('antena', tiangLicin([0, 0, 0], [0, .12, .3], .16, .02), [[0, 3.6, Z + .6], [0, 4.2, Z + .48]], GELAP);
});
function rudalKecil(z) { return `${badan([[-.95, .01, .01, .01, z], [-.85, .07, .07, .07, z], [.6, .07, .07, .07, z], [.65, .05, .05, .05, z]], { seg: 10, n: 1 })} | add(${kotak(.3, .14, .01, 0, .5, z)}) | add(${kotak(.01, .14, .3, 0, .5, z)})`; }
function loftY_(st, za, zb) { const P = [...st.map(([y, a]) => [a, y]), ...st.slice().reverse().map(([y, a]) => [-a, y])]; return prismaZ(P, za, zb); }

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-4.mjs', ASET);
