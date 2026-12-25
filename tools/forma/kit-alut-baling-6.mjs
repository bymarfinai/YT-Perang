// Kit alutsista: pengebom baling-baling Perang Dunia II (dua sampai empat mesin). Alat keluarga & kontrak part: kit-alut-baling.mjs.
// Part tambahan: pintuboml/pintubomr (pintu ruang bom, engsel di sisi), kubah*/mg* (senapan awak). Ruang bom sungguh berongga dan berisi bom.
// Pakai: node tools/forma/kit-alut-baling-6.mjs [kunci…]
import { Bentuk, kulitBadan, sayapUtama, bidang, stabilo, siripTegak, ujungBulat, elips, pitaKamu, bercak, kokpit, kanopi, cowling, nasel, runcing, kipas, knalpot, radiator, kakiUtama, rodaEkor,
  larasMG, cermin, senapanBola, hidungKaca, kubahBadan, kubahSenapan, antenaKawat, pitot, lampuSayap, bomMulus, tempel, jendela, jendelaTembus, rongga, torpedoUdara,
  Pesawat, daftar, DALAM, LOGAM, GELAP, KNALPOT, badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, prismaZ, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KROM, BESI, M, hex, tulis } from './kit-alut-baling.mjs';
const ASET = {};
export const DATA = {};
const buat = daftar(ASET, DATA), KEL = 'Pengebom Perang Dunia II';
const pipaH = (p, r, s = 6) => `tube([${p.map(q => `(${q.map(v => +v.toFixed(4)).join(',')})`).join(',')}], r=${r}, segs=${s})`;
const KUNING = CAT('#b89a4a', .8);

/** Ruang bom berongga y0–y1, lebar ±w: lubang di perut, pelapis dalam, rak bom, dua pintu berengsel di sisi. Panggil SEBELUM kulitBadan. zA = langit-langit; bom = [x, z, R, L] */
export function ruangBom(K, B, y0, y1, w, { zA, bom = [], bahan, bomBahan, isi = true, rongga: kosong = false } = {}) {   // rongga: badan sudah kosong, jadi cukup lubang di perut tanpa peti pelapis
  const ym = (y0 + y1) / 2, L = y1 - y0, zb = Math.min(B.bawah(y0), B.bawah(y1), B.bawah(ym)), zi = d => { const q = B.di(ym), u = Math.min(.999, d / q[1]); return q[4] - q[3] * (1 - u ** q[6]) ** (1 / q[6]); }, zh = zi(w);
  const t = .025, zl = zh + .05, zp = kosong ? zh + .3 : zA;
  K.lubang.push(kotak(w * 2, L, zp - zb + 1, 0, ym, (zp + zb - 1) / 2));
  if (!kosong) K.add('ruangbom', `${kotak(w * 2 + .004, L + .004, zA - zl, 0, ym, (zA + zl) / 2)} | cut(${kotak(w * 2 - t * 2, L - t * 2, zA - zl, 0, ym, (zA + zl) / 2 - t)})`, KUNING);
  if (isi) {
    K.ulang('rak', `${kotak(.05, .06, zA - zl - .06, 0, 0, (zA + zl) / 2)} | add(${kotak(.1, .02, zA - zl - .1, 0, 0, (zA + zl) / 2)})`, [y0 + L * .22, y1 - L * .22].flatMap(y => [[-w + .06, y, 0], [w - .06, y, 0]]), GELAP);
    K.add('titian', kotak(.16, L - .06, .04, 0, ym, zl + .06), GELAP);
    bom.forEach(([x, z, R, pj, y = ym - pj / 2], i) => bomMulus(K, 'bom' + i, x ? [-x, x] : 0, y, z, R, pj, { bahan: bomBahan }));
  }
  const kulit = cangkang(B.potong(y0 + .012, y1 - .012), .028, { buka: [true, true], n: 1, seg: B.seg });
  DUA.forEach(([s, n]) => { const id = 'pintubom' + n;
    K.add(`r_${id}_kulit`, `${kulit} | intersect(${kotak(w - .012, L + .2, 1.6, s * (w / 2), ym, zh + .015 - .8)})`, bahan);
    K.ulang(`r_${id}_rusuk`, kotak(w * .55, .03, .03, 0, 0, 0), deret(y0 + .15, y1 - .15, 3).map(y => [s * w * .55, y, zi(w * .55) + .04]), KUNING, [0, 1, 2].map(() => [0, s * -Math.atan((zi(w * .8) - zi(w * .3)) / (w * .5)) * 57.3, 0]));
    K.poros[id] = [s * w, zh, -ym]; K.gerak[id] = ['z', 0, s * 1.5];
  });
}
/** Ujung badan berkaca berisi senapan (hidung atau ekor): menyambung penampang ujung B. depan = true → hidung */
export function ujungKaca(K, B, id, { depan = false, L = .7, gemuk = 1, bingkai = 2, rel = [90, 30, 150, -30, -150, -90], laras = 2, jarak = .13, zl = 0, warna, Lm = .8, dongak = 0, tutup, atas = 1, titik } = {}) {
  const k = depan ? -1 : 1, q = depan ? B.st[0] : B.st.at(-1), y = q[0], [, a, ta, tb = ta, zc = 0, ea = 2, eb = ea] = q;
  const st = [[-.03, .99], [L * .3, .97], [L * .62, .8], [L * .88, .48], [L, .1]].map(([d, r]) => [y + k * d, a * r * gemuk, ta * r * gemuk * atas, tb * r * gemuk, zc, ea, eb]);
  if (depan) st.reverse();
  const G = new Bentuk(st, { n: 2, seg: 20 });
  K.add(`${id}_kaca`, cangkang(G.st, .014, { buka: [!depan, depan], n: 1, seg: 20 }), BENING);
  K.add(`${id}_dasar`, badan([[y + k * .012 - .008, a * .93, ta * .93 * atas, tb * .93, zc, ea, eb], [y + k * .012 + .008, a * .93, ta * .93 * atas, tb * .93, zc, ea, eb]], { n: 1, seg: 22 }), HITAM);
  const Y = d => y + k * d;
  [.01, ...deret(.3, .75, bingkai).map(u => u * L), L * .95].forEach(d => K.add(`${id}_gelung`, pipaH(deret(0, 360, 19).map(g => G.titik(Y(d), g, .002)), .016, 4), warna));
  rel.forEach(g => K.add(`${id}_rel`, pipaH(deret(0, L * .95, 5).map(d => G.titik(Y(d), g, .002)), .014, 4), warna));
  if (tutup) K.add(`${id}_tutup`, `${badan(G.potong(G.st[0][0] + .01, G.st.at(-1)[0] - .01, .008), { n: 1, seg: 22 })} | cut(${kotak(4, L * 4, 4, 0, y, zc + ta * tutup - 2)})`, warna);
  const arah = depan ? 0 : 180, X = laras === 2 ? [-jarak, jarak] : [0], id2 = titik ?? id;
  X.forEach(x => senapanBola(K, id2, x, Y(L * .55), zc + zl, { arah, dongak, L: Lm, bola: .07 }));
  K.poros[id2] = [0, zc + zl, -Y(L * .55)];
}
/** Senapan samping di jendela lebar: kaca/bukaan gelap + senapan menghadap luar. id mgsampingl / mgsampingr */
export function pinggang(K, B, y, d = 12, [pj, w] = [.8, .5], { bingkai = GELAP, terbuka = true, geser = 0, L = .9, tembus = false, buka = false } = {}) {   // tembus: jendela sungguh berlubang (badan berongga); buka: bingkai sisi −x ikut r_bukaa_
  DUA.forEach(([s, n]) => { const g = s > 0 ? d : 180 - d, yy = y + s * geser, p = B.titik(yy, g), pre = buka && s < 0 ? 'r_bukaa_' : '';
    if (tembus) K.lubang.push(tempel(B, yy, g, [pj, w, .4], { tanam: .5 })); else K.add('pinggang_' + n, tempel(B, yy, g, [pj, w, .03], { tanam: .7 }), terbuka ? HITAM : M('glass', hex('#33464f'), .12, .2));
    K.add(pre + 'pinggang_bingkai_' + n, `${tempel(B, yy, g, [pj + .1, w + .1, .036], { tanam: .7 })} | cut(${tempel(B, yy, g, [pj, w, .2], { tanam: .5 })})`, bingkai);
    senapanBola(K, 'mgsamping' + n, p[0] - s * .06, yy, p[2] - w * .12, { arah: -s * 90, L, dalam: .12 });
  });
}
/** empat (atau dua) baling-baling diberi nama baling1..n dari kiri ke kanan */
const kipasKe = (K, xs, f) => xs.sort((a, b) => a - b).forEach((x, i) => f(x, 'baling' + (i + 1)));

/* ---------- PENGEBOM BENTENG 1943 ---------- B-17G. P 22,66 × L 31,62 × T 5,82. Ciri: sirip ekor raksasa yang memanjang di punggung, empat mesin bundar, sayap rendah lebar, senapan di mana-mana: dagu, punggung, bola perut, pinggang, ekor. Hijau zaitun, perut abu. */
export const BENTENG = { Z: 2.78, st: Z => [[-6.95, .1, .1, .1, Z - .02], [-6.82, .42, .42, .4, Z - .02], [-6.35, .72, .74, .7, Z - .02], [-5.6, .92, .96, .92, Z], [-4.3, 1.08, 1.12, 1.1, Z], [-2.6, 1.16, 1.24, 1.2, Z], [1, 1.16, 1.24, 1.2, Z], [4, 1.08, 1.16, 1.1, Z + .02], [7, .86, .95, .88, Z + .1], [10.5, .56, .68, .6, Z + .26], [13.4, .38, .5, .44, Z + .42], [15.1, .33, .42, .36, Z + .5]] };
/** badan + semua bukaan (dipakai kulit luar DAN pelapis dalam di kit-alut-baling-5): jendela hidung, radio, pinggang */
export const PINGGANG = { y: 5.1, d: 14, uk: [.85, .5], geser: .35 };
export function bentengLuar(K) {
  const { Z } = BENTENG, A = CAT('#565c41', .8), P = CAT('#8c9291', .75), B = new Bentuk(BENTENG.st(Z), { seg: 26 });
  K.lubang ||= []; jendelaTembus(K, B, [-5.45], 18, .5, .3, { bingkai: A }); jendelaTembus(K, B, [1.75, 2.35], 32, .32, .3, { bingkai: A, buka: true });
  return { Z, A, P, B };
}
buat('pengebom-benteng-43', { nama: 'Pengebom benteng empat mesin 1943', kelompok: KEL, acuan: 'Boeing B-17G Flying Fortress', tahun: 1943, ukuran: [31.62, 22.66, 5.82], buka: ['bukaa'] }, K => {
  const { Z, A, P, B } = bentengLuar(K);
  rongga(K, B, -4.72, 8.6, .05);   // satu ruang panjang dari kokpit sampai pinggang; sekat dan isinya di kit-alut-baling-5
  hidungKaca(K, B, { sampai: -6.0, dalam: -4.9, bingkai: [-6.62], rel: [90, 40, 140, -40, -140], warna: A, lantai: -.45 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -3.55, w: .82, z: Z + .3, depan: .85, belakang: .45, lantai: .42, dx: s * .42, tongkat: 'setir', lubang: s < 0, dinding: false, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  ruangBom(K, B, -1.5, 1.1, .62, { zA: Z + .55, rongga: true, bahan: P, bom: [[.33, Z - .55, .2, 1.65], [.33, Z - .05, .2, 1.65]] });
  kubahBadan(K, B, 'kubah1', -2.25, .58, { tinggi: .62, L: 1.0, dongak: 12, bahan: A, benam: .06, tembus: true, jok: false, jarak: .48 });
  kubahBadan(K, B, 'kubah2', 3.55, .58, { bawah: true, tinggi: .72, L: .95, dongak: -20, bahan: P, benam: .12, arah: 180, sumur: .3 });
  kubahBadan(K, B, 'kubahdagu', -5.75, .44, { bawah: true, tinggi: .42, L: .95, bahan: P, benam: .1, tutup: 1 });
  pinggang(K, B, PINGGANG.y, PINGGANG.d, PINGGANG.uk, { bingkai: A, geser: PINGGANG.geser, tembus: true, buka: true });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .45 }, buka: { y0: -4.6, y1: 8.4, x: -.02, z: Z - .1 }, panel: [-4.8, -2.9, -1.6, 1.2, 2.6, 4.6, 7.2, 9.0, 11.0, 12.8], garis: [[50, -2.8, 13], [-22, -5, 13]] });
  { const dl = badan(B.potong(-4.7, 8.58, -.045), { n: 1, seg: 26 }); K.add('geladak', `${kotak(2.2, 3.12, .05, 0, -3.14, Z - .147)} | intersect(${dl})`, DALAM.hijau); K.add('lantai', `${kotak(2.4, 7.4, .05, 0, 4.88, Z - .835)} | cut(${silinder(.485, .3, 0, 3.55, Z - .8, 'z', 22)}) | intersect(${dl})`, DALAM.kayu); }
  kanopi(K, B, { st: [[-4.55, .62, Z + 1.16, 2.8], [-4.1, .8, Z + 1.55, 3], [-3.4, .82, Z + 1.68, 2.8], [-2.85, .7, Z + 1.55, 2.5], [-2.5, .4, Z + 1.24]], bingkai: [-4.12, -3.75, -3.3, -2.9], rel: [90, 60, 32], warna: A });
  ujungKaca(K, B, 'mgekor', { L: .62, warna: A, laras: 2, jarak: .1, tutup: .35 });
  K.add('r_bukaa_pintu_awak', tempel(B, 7.6, 172, [.72, .85, .02], { tanam: .75 }), CAT('#4b5038', .8));
  const S = [[.9, -2.72, 5.0, Z - .5, .17, .02, 0], ...ujungBulat([[1.2, -2.7, 4.95, Z - .48, .17, .02, 0], [14.6, -.3, 2.25, Z + .58, .11, .02, 0]], 1.21, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [8.4, 14.2, .8], flap: [1.6, 8.2, .8] });
  const zN = x => Z - .58 + x * .078;
  [[3.2, -5.1, 1.7, 0], [6.7, -4.35, .3, 1]].forEach(([x, yd, yb, luar]) => {
    const z = zN(x), X = [-x, x];
    nasel(K, 'nasel' + luar, X, [[yd + 1.0, .66, .68, .68, z], [yd + 1.9, .62, .62, .7, z], [yd + 3.4, .5, .5, .6, z - .02], [yb, .06, .08, .12, z + .1]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [yd + 1.7] });
    cowling(K, 'mesin' + luar, X, yd, z, .7, 1.1, { mulut: .5, ekor: .69, bahan: A, n: 9, baris: 1, sirip: 16 });
    DUA.forEach(([s, n]) => { K.add('turbo_' + luar + n, `${silinder(.24, .05, s * x, yd + 2.7, z - .62, 'z', 18)} | add(${pipa([[s * x, yd + 1.3, z - .66], [s * x, yd + 2.6, z - .62]], .09)})`, KNALPOT); });
  });
  kipasKe(K, [-6.7, -3.2, 3.2, 6.7], (x, id) => { const a = Math.abs(x) > 5; kipas(K, id, x, (a ? -4.35 : -5.1) - .2, zN(Math.abs(x)), 1.77, 3, { lebar: .32, spinner: [.17, .32] }); });
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * 3.2, y: -2.35, R: .71, W: .42, ya: -2.0, za: zN(3.2) - .4, sisi: s, r: .085 }); K.add('sumur_' + n, kotak(.7, 1.5, .1, s * 3.2, -1.2, zN(3.2) - .62), HITAM); });
  stabilo(K, runcing(.1, 3.4, 10.4, 6.55, 1.75, 11.9, { z: Z + .5, dih: 0, t0: .11, t1: .08, m: 0, r: .6 }), { atas: A, bawah: P, elev: [.55, 6.0, [13.0, 13.0]] });
  siripTegak(K, 'sirip', [[Z + .5, 13.6, 1.0], [Z + 1.02, 5.6, 9.0], [Z + 1.15, 7.6, 7.0], [Z + 1.65, 9.2, 5.35], [Z + 2.8, 10.55, 3.9], [Z + 4.0, 11.5, 2.75], [Z + 4.5, 12.05, 2.0], [Z + 4.68, 12.6, 1.1]], { bahan: A, kemudi: { z0: Z + .62, z1: Z + 4.55, u: [13.25, 13.15] } });
  rodaEkor(K, 0, 9.6, Z - .28, .33, .2, { zR: 1.75 });
  lampuSayap(K, 15.4, .5, Z + .66); pitot(K, 0, -6.2, Z - .7, .4);
  antenaKawat(K, [0, .2, Z + 1.22], [0, 12.2, Z + 4.52], .5);
  // awak yang berdiri/duduk di ruang dalam (isi: kit-alut-baling-5)
  K.titik.duduk.push([.42, Z - .37, -2.42, 0, 'operator radio']);
  K.titik.berdiri = [[0, Z - .12, 2.25, 0, 'penembak punggung'], [.08, Z - .81, -5.45, Math.PI / 2, 'penembak pinggang kiri'], [-.08, Z - .81, -4.75, -Math.PI / 2, 'penembak pinggang kanan']];
  K.titik.kamera = [[-.2, Z + .5, -7.95, .12, Z - .15, -4.0], [-.45, Z + .55, -2.95, .55, Z - .1, -1.3], [0, Z + .95, 1.9, 0, Z + .55, 5.2]];
});

/* ---------- PENGEBOM BADAN DALAM 1944 ---------- B-24J. P 20,47 × L 33,53 × T 5,49. Ciri: badan tinggi pipih seperti gerbong, sayap sangat panjang dan ramping di atas badan, dua sirip lonjong di ujung stabilo, kubah senapan di hidung, roda depan. */
buat('pengebom-sayap-panjang-44', { nama: 'Pengebom sayap panjang 1944', kelompok: KEL, acuan: 'Consolidated B-24J Liberator', tahun: 1944, ukuran: [33.53, 20.47, 5.49] }, K => {
  const Z = 2.4, A = CAT('#a9afb2', .42, .5), P = A, G = CAT('#565c41', .8), G2 = CAT('#7d8386', .5, .4);
  const B = new Bentuk([[-6.35, .58, .62, .72, Z + .05, 2.2], [-5.6, .8, .95, 1.1, Z + .02, 2.4], [-4.3, 1.02, 1.32, 1.4, Z, 2.7], [-2.6, 1.13, 1.5, 1.5, Z, 2.9], [3, 1.13, 1.5, 1.5, Z, 2.9], [6, 1.0, 1.4, 1.2, Z + .05, 2.7], [9, .72, 1.05, .72, Z + .25, 2.5], [12, .5, .7, .45, Z + .5, 2.3], [12.9, .48, .62, .42, Z + .55, 2.2]], { seg: 26 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -4.0, w: .8, z: Z + .55, depan: .85, belakang: .45, lantai: .42, dx: s * .4, tongkat: 'setir', lubang: s < 0, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  ruangBom(K, B, -1.2, 2.6, .72, { zA: Z + .5, bahan: P, bom: [[.36, Z - 1.0, .22, 1.7, -1.05], [.36, Z - 1.0, .22, 1.7, .75], [.36, Z - .4, .22, 1.7, -1.05], [.36, Z - .4, .22, 1.7, .75]] });
  kubahBadan(K, B, 'kubah1', -2.75, .6, { tinggi: .62, L: 1.0, dongak: 12, bahan: G2, benam: .05 });
  kubahBadan(K, B, 'kubah2', 4.1, .56, { bawah: true, tinggi: .6, L: .95, dongak: -20, bahan: G2, benam: .12, arah: 180 });
  kulitBadan(K, 'badan', B, { bahan: A, panel: [-5.0, -3.2, -1.35, 2.75, 4.8, 7.6, 9.4, 11.0], garis: [[35, -5, 12], [0, -5, 12], [-35, -5, 9]] , zona: [{ bahan: G, potong: kotak(1.1, 2.2, 1, 0, -5.6, Z + 1.45) }] });
  kanopi(K, B, { st: [[-4.85, .6, Z + 1.32, 2.8], [-4.45, .78, Z + 1.7, 3], [-3.9, .8, Z + 1.8, 2.8], [-3.45, .7, Z + 1.68, 2.5]], bingkai: [-4.45, -4.1, -3.7], rel: [90, 60, 32], warna: G2 });
  ujungKaca(K, B, 'mghidung', { depan: true, L: .62, gemuk: 1.02, warna: G2, laras: 2, jarak: .2, zl: .08, tutup: .45 });
  ujungKaca(K, B, 'mgekor', { L: .7, gemuk: 1.12, warna: G2, laras: 2, jarak: .18, tutup: .5 });
  jendela(K, 'jendela_hidung', B, [-5.5], -8, .5, .28, { bingkai: G2 });
  pinggang(K, B, 6.4, 8, [1.0, .62], { bingkai: G2 });
  const S = [[.95, -1.75, 4.2, Z + 1.0, .2, .02, 0], ...ujungBulat([[1.2, -1.73, 4.17, Z + 1.01, .2, .02, 0], [15.8, -.35, 1.9, Z + 1.75, .13, .02, 0]], .965, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [10.0, 15.6, .8], flap: [1.5, 9.8, .78] });
  const zN = x => Z + .98 + x * .05;
  [[3.75, -3.95, 2.6, 0], [7.75, -3.55, 1.8, 1]].forEach(([x, yd, yb, luar]) => { const z = zN(x), X = [-x, x];
    nasel(K, 'nasel' + luar, X, [[yd + .95, .74, .62, .66, z, 2.2], [yd + 1.8, .68, .55, .68, z, 2.2], [yd + 3.4, .52, .4, .62, z - .02], [yb, .06, .08, .1, z + .05]], { bahan: A, panel: [yd + 1.7] });
    cowling(K, 'mesin' + luar, X, yd, z, .7, 1.05, { mulut: .5, ekor: .68, bahan: A, n: 7, baris: 2, sirip: 14 });
    K.ulang('masuk' + luar, badan([[yd + .05, .13, .22, .22, z, 3], [yd + .5, .15, .3, .3, z, 3], [yd + 1.3, .05, .2, .2, z, 3]], { seg: 14, n: 2 }), [-x, x].flatMap(q => [[q - .68, 0, 0], [q + .68, 0, 0]]), A);
    K.ulang('masuk_mulut' + luar, kotak(.17, .02, .34, 0, yd + .045, z, .008), [-x, x].flatMap(q => [[q - .68, 0, 0], [q + .68, 0, 0]]), HITAM);
  });
  kipasKe(K, [-7.75, -3.75, 3.75, 7.75], (x, id) => { const a = Math.abs(x) > 5; kipas(K, id, x, (a ? -3.55 : -3.95) - .2, zN(Math.abs(x)), 1.77, 3, { lebar: .34, spinner: [.18, .32] }); });
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'r' + n, { x: s * 4.0, y: .55, R: .71, W: .44, xa: s * 4.1, ya: .4, za: zN(4) - .3, sisi: s, r: .09 });
    K.add('pod_roda_' + n, badan([[-.3, .1, .1, .1, zN(5) - .32], [.2, .5, .1, .2, zN(5) - .34], [1.3, .5, .1, .2, zN(5) - .34], [2.0, .08, .06, .06, zN(5) - .3]], { xc: s * 5.05, seg: 18 }), HITAM);
    siripTegak(K, 'sirip_' + n, [[Z - .45, 11.6, .9, s * 4.05], [Z - .2, 11.1, 1.8, s * 4.05], [Z + .4, 10.75, 2.4, s * 4.05], [Z + 1.3, 10.65, 2.55, s * 4.05], [Z + 2.2, 10.85, 2.2, s * 4.05], [Z + 2.8, 11.2, 1.5, s * 4.05], [Z + 3.02, 11.6, .8, s * 4.05]], { bahan: A, kemudi: { id: 'kemudi' + n, z0: Z - .25, z1: Z + 2.85, u: [12.1, 12.1] } });
    bidang(K, 'stabilo_' + n, s, [[.02, 10.45, 2.45, Z + 1.32, .11, 0, 0], [3.95, 10.8, 1.85, Z + 1.32, .1, 0, 0], [4.25, 10.95, 1.5, Z + 1.32, .07, 0, 0]], { atas: A, bawah: P, n: 5, kontrol: [{ id: 'elev' + n, x0: .3, x1: 3.75, u: [12.05, 12.0] }] }); K.gerak['elev' + n] = ['x', -.35, .35];
  });
  K.add('dudukan_ekor', badan([[9.6, .06, .1, .3, Z + 1.25], [10.4, .2, .16, .4, Z + 1.28], [12.2, .16, .14, .3, Z + 1.28], [13.0, .03, .06, .1, Z + 1.28]], { seg: 16 }), A);
  kakiUtama(K, 'fc', { x: 0, y: -4.85, R: .46, W: .3, ya: -4.7, za: Z - 1.2, garpu: true, r: .07 });
  K.ulang('pintu_fc', kotak(.02, 1.2, .5, 0, -4.6, Z - 1.5, .01), [[-.38, 0, 0], [.38, 0, 0]], A);
  lampuSayap(K, 16.4, .4, Z + 1.8); pitot(K, -.55, -5.9, Z - .75, .4);
  antenaKawat(K, [0, -2.0, Z + 1.48], [4.05, 11.1, Z + 2.95], .4);
});

/* ---------- PENGEBOM SEDANG KEMBAR 1943 ---------- B-25J. P 16,1 × L 20,6 × T 4,98. Ciri: sayap camar patah, dua sirip tegak, hidung kaca dengan senapan, kotak senapan di pipi, kubah punggung di depan, roda depan. */
buat('pengebom-sedang-kembar-43', { nama: 'Pengebom sedang ekor kembar 1943', kelompok: KEL, acuan: 'North American B-25J Mitchell', tahun: 1943, ukuran: [20.6, 16.1, 4.98] }, K => {
  const Z = 2.32, xm = 2.98, A = CAT('#565c41', .8), P = CAT('#8c9291', .75);
  const B = new Bentuk([[-6.35, .1, .12, .12, Z - .15], [-6.2, .4, .38, .42, Z - .14], [-5.6, .6, .62, .66, Z - .1, 2.2], [-4.5, .7, .85, .88, Z, 2.4], [-3.2, .72, .98, .98, Z, 2.6], [1, .72, .98, .98, Z, 2.6], [3.2, .68, .92, .82, Z + .06, 2.5], [6, .52, .72, .55, Z + .25, 2.4], [8.4, .4, .56, .4, Z + .42, 2.3], [9.2, .38, .48, .36, Z + .46, 2.2]], { seg: 26 });
  hidungKaca(K, B, { sampai: -5.05, dalam: -4.35, bingkai: [-5.95, -5.5], rel: [90, 35, 145, -35, -145], warna: A, lantai: -.4 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -3.05, w: .58, z: Z + .22, depan: .85, belakang: .4, lantai: .4, dx: s * .29, tongkat: 'setir', lubang: s < 0, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  ruangBom(K, B, -.95, 1.25, .46, { zA: Z + .3, bahan: P, bom: [[.23, Z - .55, .17, 1.45], [.23, Z - .12, .17, 1.45]] });
  kubahBadan(K, B, 'kubah1', -1.85, .54, { tinggi: .58, L: 1.0, dongak: 10, bahan: A, benam: .05 });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .5 }, panel: [-4.3, -2.4, -1.1, 1.4, 2.9, 4.6, 6.4], garis: [[28, -4.3, 8.5], [-20, -4.3, 6]] });
  kanopi(K, B, { st: [[-4.05, .45, Z + .92, 2.8], [-3.6, .58, Z + 1.32, 3], [-3.0, .6, Z + 1.42, 2.7], [-2.45, .5, Z + 1.24, 2.4]], bingkai: [-3.62, -3.2, -2.75], rel: [90, 58, 30], warna: A });
  senapanBola(K, 'mghidung', .0, -6.05, Z - .05, { L: .7, dongak: 3 });
  DUA.forEach(([s, n]) => { K.add('pipi_' + n, badan([[-3.95, .06, .1, .1, Z - .25, 2.5], [-3.6, .13, .27, .27, Z - .25, 2.8], [-2.6, .13, .27, .27, Z - .25, 2.8], [-1.9, .03, .1, .1, Z - .25, 2.5]], { xc: s * .74, seg: 18 }), A); larasMG(K, 'mgpipi', [[s * .82, -3.55, Z - .12], [s * .82, -3.55, Z - .38]], .6, .02); });
  pinggang(K, B, 4.3, 14, [.75, .5], { bingkai: A, terbuka: false });
  ujungKaca(K, B, 'mgekor', { L: .55, warna: A, laras: 2, jarak: .13, tutup: .4 });
  const S = [[.5, -1.95, 3.45, Z + .02, .18, .02, 0], [xm, -1.8, 3.0, Z + .24, .17, .02, 0], [4.0, -1.62, 2.7, Z + .26, .16, .02, 0], ...ujungBulat([[4.1, -1.6, 2.68, Z + .26, .16, .02, 0], [9.65, -.55, 1.45, Z + .2, .11, .02, 0]], .65, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, ail: [6.0, 9.4, .8], flap: [[.75, 2.35, .8], [3.6, 5.9, .8]] });
  const zn = Z + .1;
  nasel(K, 'nasel', [-xm, xm], [[-3.15, .72, .7, .74, zn], [-2.2, .68, .62, .8, zn, 2.1], [-.5, .58, .5, .76, zn, 2.1], [1.2, .46, .42, .55, zn + .04], [2.9, .06, .08, .1, zn + .12]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-2.1, -.8] });
  cowling(K, 'mesin', [-xm, xm], -4.2, zn, .75, 1.15, { mulut: .54, ekor: .73, bahan: A, n: 7, baris: 2, sirip: 14 });
  kipasKe(K, [-xm, xm], (x, id) => kipas(K, id, x, -4.4, zn, 1.92, 3, { lebar: .36, spinner: [.19, .36] }));
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'r' + n, { x: s * xm, y: .35, R: .6, W: .36, ya: .1, za: zn - .4, sisi: s, r: .08 });
    K.ulang('pintu_' + n, kotak(.02, 1.4, .5, 0, .3, zn - .9, .01), [[s * xm - .45, 0, 0], [s * xm + .45, 0, 0]], P);
    siripTegak(K, 'sirip_' + n, [[Z - .1, 8.55, 1.4, s * 3.35], [Z + .1, 8.35, 1.85, s * 3.35], [Z + .8, 8.25, 2.05, s * 3.35], [Z + 2.0, 8.55, 1.6, s * 3.35], [Z + 2.42, 8.85, 1.1, s * 3.35], [Z + 2.55, 9.1, .75, s * 3.35]], { bahan: A, kemudi: { id: 'kemudi' + n, z0: Z - .09, z1: Z + 2.5, u: [9.42, 9.42] } });
    bidang(K, 'stabilo_' + n, s, [[.02, 7.75, 2.0, Z + .86, .11, 0, 0], [3.25, 8.15, 1.65, Z + .86, .1, 0, 0], [3.4, 8.3, 1.4, Z + .86, .07, 0, 0]], { atas: A, bawah: P, n: 5, kontrol: [{ id: 'elev' + n, x0: .5, x1: 3.05, u: [9.12, 9.12] }] }); K.gerak['elev' + n] = ['x', -.35, .35];
  });
  kakiUtama(K, 'fc', { x: 0, y: -4.4, R: .42, W: .28, ya: -4.3, za: Z - .75, garpu: true, r: .065 });
  lampuSayap(K, 10.15, .15, Z + .19); pitot(K, -8.4, -.8, Z + .15, .55);
  antenaKawat(K, [0, -.6, Z + .96], [3.35, 8.7, Z + 2.4], .4);
});

/* ---------- PENGEBOM RAKSASA PERAK 1944 ---------- B-29A. P 30,18 × L 43,06 × T 8,46. Ciri: badan bulat seperti cerutu perak, hidung kaca setengah bola tanpa tangga kaca depan, sayap ramping panjang, sirip menjulang, kubah senapan kecil jarak jauh, roda ganda. */
buat('pengebom-raksasa-44', { nama: 'Pengebom raksasa jarak jauh 1944', kelompok: KEL, acuan: 'Boeing B-29A Superfortress', tahun: 1944, ukuran: [43.06, 30.18, 8.46] }, K => {
  const Z = 3.05, A = CAT('#b3b9bc', .36, .55), G = CAT('#6d7376', .5, .4);
  const B = new Bentuk([[-9.0, .14, .14, .14, Z - .05], [-8.85, .55, .55, .55, Z - .05], [-8.3, .98, .98, .98, Z - .04], [-7.4, 1.28, 1.28, 1.28, Z - .02], [-6, 1.44, 1.44, 1.44, Z], [6, 1.44, 1.44, 1.44, Z], [10, 1.2, 1.22, 1.15, Z + .12], [15, .74, .8, .7, Z + .42], [19, .46, .54, .46, Z + .66], [20.5, .42, .48, .42, Z + .7]], { seg: 26 });
  hidungKaca(K, B, { sampai: -7.3, dalam: -5.4, bingkai: [-8.65, -8.25, -7.8], rel: [90, 60, 120, 30, 150, 0, 180, -30, -150], warna: G, r: .02, isi: false, lantai: -.4 });
  // awak di dalam hidung kaca: pilot, kopilot, pembidik
  K.add('lantai_hidung', kotak(2.1, 2.3, .05, 0, -6.55, Z - .55, .01), DALAM.hijau);
  for (const s of [-1, 1]) kokpit(K, B, { y: -6.75, w: 1.1, z: Z - .1, depan: .7, belakang: .45, lantai: .42, dx: s * .62, tongkat: 'setir', lubang: false, panel: false, peran: s > 0 ? 'pilot' : 'kopilot' });
  kokpit(K, B, { y: -7.75, w: .4, z: Z - .3, depan: .5, belakang: .4, lantai: .25, tongkat: null, lubang: false, panel: false, peran: 'pembidik' });
  K.ulang('panel_pilot', `${kotak(.62, .05, .34, 0, 0, 0, .02)} | add(${kotak(.05, .05, .4, 0, .02, -.32)})`, [[-.62, -7.4, Z + .22], [.62, -7.4, Z + .22]], HITAM);
  K.ulang('panel_jam', silinder(.055, .012, 0, .03, 0, 'y', 14), [-.62, .62].flatMap(x => [-.18, 0, .18].map(d => [x + d, -7.4, Z + .27])), M('plaster', hex('#dcd8c4'), .6));
  ruangBom(K, B, -4.3, -.9, .8, { zA: Z + .7, bahan: A, bom: [[.4, Z - .85, .25, 2.2], [.4, Z - .25, .25, 2.2], [.4, Z + .32, .2, 2.0]] });
  const kubahKecil = (id, y, o) => { const z = o.bawah ? B.bawah(y) + .06 : B.atas(y) - .06, k = o.bawah ? -1 : 1;
    K.add(`r_${id}_kubah`, `revolve([(0,0),(.6,0),(.6,.12),(.55,.28),(.38,.42),(.15,.47),(0,.475)], segs=22)${o.bawah ? ' | rot(180,0,0)' : ''} | move(0,${y},${z.toFixed(3)})`, G);
    [-.17, .17].forEach(x => K.add(`r_${id}_laras`, pipaH([[x, y + (o.arah ? .3 : -.3), z + k * .24], [x, y + (o.arah ? 1.35 : -1.35), z + k * .3]], .032, 8), GELAP)); K.poros[id] = [0, z, -y]; K.gerak[id] = ['y', -3.1, 3.1]; };
  kubahKecil('kubah1', -5.0, {}); kubahKecil('kubah2', 8.2, { arah: 1 }); kubahKecil('kubah3', -5.0, { bawah: 1 }); kubahKecil('kubah4', 11.5, { bawah: 1, arah: 1 });
  kulitBadan(K, 'badan', B, { bahan: A, panel: [-5.8, -4.45, -.75, 1.5, 3.8, 6.2, 9.4, 11.6, 13.8, 16, 18], garis: [[40, -6, 19], [0, -6, 19], [-40, -6, 14]] });
  // gelembung pengamat samping + atas
  DUA.forEach(([s, n]) => { const p = B.titik(7.0, 10); K.add('gelembung_' + n, bola(.26, .42, .42, s * (p[0] - .02), 7.0, p[2], 16), BENING); K.add('gelembung_cincin_' + n, `torus(.42,.03,segs=20,rings=6) | rot(0,90,0) | move(${s * (p[0] + .01)},7,${p[2]})`, G); });
  K.add('gelembung_atas', bola(.4, .4, .3, 0, 6.6, B.atas(6.6) - .02, 16), BENING);
  jendela(K, 'jendela', B, [-5.6, 12.6, 13.6], 20, .36, .3, { bulat: 1, bingkai: G });
  ujungKaca(K, B, 'mgekor', { L: .7, warna: G, laras: 2, jarak: .14, tutup: .45, zl: -.05, Lm: 1.0 });
  const S = [[1.2, -3.3, 5.3, Z - .1, .19, .02, 0], ...ujungBulat([[1.5, -3.28, 5.25, Z - .08, .19, .02, 0], [20.4, -.5, 2.15, Z + 1.45, .11, .02, 0]], 1.13, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: A, ail: [12.6, 20.0, .8], flap: [[1.9, 12.3, .78]] });
  const zN = x => Z - .2 + x * .081;
  [[4.7, -6.2, 3.6, 0], [9.2, -5.55, 1.6, 1]].forEach(([x, yd, yb, luar]) => { const z = zN(x), X = [-x, x];
    nasel(K, 'nasel' + luar, X, [[yd + 1.25, .84, .86, 1.0, z], [yd + 2.4, .82, .76, 1.02, z, 2.1], [yd + 4.4, .66, .56, .86, z], [yb - 1, .42, .36, .5, z + .05], [yb, .06, .08, .1, z + .12]], { bahan: A, panel: [yd + 2.1, yd + 3.4] });
    cowling(K, 'mesin' + luar, X, yd, z, .88, 1.4, { mulut: .6, ekor: .86, bahan: A, n: 9, baris: 2, sirip: 16, pipih: 1.1 });
    K.ulang('dagu' + luar, badan([[yd + .1, .4, .1, .3, z - .72, 2.6], [yd + .8, .5, .1, .36, z - .76, 2.6], [yd + 2.4, .3, .1, .3, z - .74, 2.6]], { seg: 18, n: 2 }), [[-x, 0, 0], [x, 0, 0]], A); K.ulang('dagu_mulut' + luar, kotak(.6, .02, .22, 0, yd + .095, z - .84, .008), [[-x, 0, 0], [x, 0, 0]], HITAM);
  });
  kipasKe(K, [-9.2, -4.7, 4.7, 9.2], (x, id) => { const a = Math.abs(x) > 6; kipas(K, id, x, (a ? -5.55 : -6.2) - .25, zN(Math.abs(x)), 2.53, 4, { lebar: .42, spinner: [.24, .42] }); });
  DUA.forEach(([s, n]) => { kakiUtama(K, 'r' + n, { x: s * 4.7, y: 1.1, R: .7, W: .4, ya: .8, za: zN(4.7) - .55, sisi: s, r: .12, ganda: .72 }); K.ulang('pintu_' + n, kotak(.025, 1.9, .75, 0, 1.0, zN(4.7) - 1.15, .01), [[s * 4.7 - .68, 0, 0], [s * 4.7 + .68, 0, 0]], A); K.add('sumur_' + n, kotak(1.2, 1.9, .1, s * 4.7, 1.0, zN(4.7) - .84), HITAM); });
  kakiUtama(K, 'fc', { x: 0, y: -6.9, R: .46, W: .25, ya: -6.7, za: Z - 1.25, r: .085, ganda: .4 }); K.ulang('pintu_fc', kotak(.02, 1.3, .55, 0, -6.6, Z - 1.6, .01), [[-.42, 0, 0], [.42, 0, 0]], A);
  stabilo(K, runcing(.1, 3.7, 14.3, 6.55, 1.9, 16.2, { z: Z + .72, dih: 0, t0: .11, t1: .08, m: 0, r: .6 }), { atas: A, bawah: A, elev: [.75, 6.0, [17.3, 17.2]] });
  siripTegak(K, 'sirip', [[Z + .8, 18.5, 1.6], [Z + 1.2, 11.6, 8.3], [Z + 1.55, 13.2, 6.65], [Z + 2.1, 14.3, 5.5], [Z + 3.6, 15.6, 4.05], [Z + 4.8, 16.6, 2.85], [Z + 5.25, 17.2, 2.0], [Z + 5.41, 17.8, 1.1]], { bahan: A, kemudi: { z0: Z + .95, z1: Z + 5.3, u: [18.55, 18.4] } });
  K.add('ganjal_ekor', pipa([[0, 14.0, Z - .3], [0, 14.6, Z - .85]], .05), GELAP);
  lampuSayap(K, 21.1, .4, Z + 1.55); pitot(K, -.86, -6.7, Z + 1.12, .3);
  antenaKawat(K, [0, .2, Z + 1.42], [0, 17.0, Z + 5.15], .5);
});

/* ---------- PENGEBOM MALAM 1943 ---------- Lancaster B Mk III. P 21,11 × L 31,09 × T 6,25. Ciri: kubah kaca hidung di atas gelembung pembidik, rumah kaca kokpit panjang di sisi depan, empat mesin sebaris ramping, dua sirip lonjong, ruang bom sangat panjang, hitam di bawah. */
buat('pengebom-malam-43', { nama: 'Pengebom malam empat mesin 1943', kelompok: KEL, acuan: 'Avro Lancaster B Mk III', tahun: 1943, ukuran: [31.09, 21.11, 6.25] }, K => {
  const Z = 3.8, A = CAT('#6d6b4d', .8), A2 = CAT('#5a4f3d', .8), H = CAT('#383a3e', .78);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-5.2, 1.7, .15, .4, .4, 17, 6), pitaKamu(-1.2, 1.8, -.1, .5, 1.7, 17, 6), pitaKamu(2.6, 1.7, .12, .4, 2.6, 17, 6), pitaKamu(6.6, 1.7, -.12, .4, .8, 17, 6), pitaKamu(10.8, 1.7, .1, .4, 1.2, 17, 6)] }];
  const B = new Bentuk([[-6.9, .5, .95, .1, Z - .05, 2.2], [-6.5, .72, 1.02, .55, Z - .05, 2.4], [-5.8, .84, 1.06, .85, Z - .03, 2.6], [-4.4, .9, 1.1, 1.08, Z, 2.8], [-2, .9, 1.12, 1.15, Z, 3], [4, .9, 1.12, 1.15, Z, 3], [7, .82, 1.0, .85, Z + .06, 2.7], [10.5, .58, .75, .55, Z + .28, 2.4], [13.0, .45, .55, .45, Z + .42, 2.2], [13.45, .44, .52, .44, Z + .44, 2.1]], { seg: 26 });
  kokpit(K, B, { y: -4.0, w: .62, z: Z + .5, depan: .9, belakang: .5, lantai: .42, dx: -.2, tongkat: 'setir', bidik: true });
  kokpit(K, B, { y: -2.75, w: .6, z: Z + .5, depan: .4, belakang: .4, lantai: .42, panel: false, tongkat: null, peran: 'navigator' });
  ruangBom(K, B, -3.6, 4.4, .66, { zA: Z + .1, bahan: H, bom: [[0, Z - .5, .38, 2.8, -.8], [.42, Z - .75, .16, 1.4, -3.2], [.42, Z - .75, .16, 1.4, 2.4], [.42, Z - .3, .16, 1.4, 2.4], [.42, Z - .3, .16, 1.4, -3.2]] });
  kubahBadan(K, B, 'kubah1', 5.6, .56, { arah: 180, tinggi: .6, L: 1.0, dongak: 8, bahan: H, benam: .06 });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: H, k: -.25 }, kamu, panel: [-5.2, -1.4, 1.4, 3.4, 7.2, 9.0, 11.0], garis: [[20, -5, 12.8], [-25, -5, 12]] });
  kanopi(K, B, { st: [[-5.0, .5, Z + 1.1, 2.8], [-4.55, .62, Z + 1.62, 3], [-3.6, .64, Z + 1.75, 2.8], [-2.6, .6, Z + 1.66, 2.6], [-1.75, .4, Z + 1.18, 2.3]], bingkai: [-4.55, -4.1, -3.65, -3.2, -2.75, -2.3], rel: [90, 60, 32], warna: H });
  // hidung: kubah dua senapan di atas, gelembung kaca pembidik di bawah
  kubahSenapan(K, 'kubahhidung', 0, -6.55, Z + .55, .5, { tinggi: .62, L: .95, bahan: H });
  K.add('gelembung_bidik', `${bola(.52, .62, .5, 0, -6.75, Z - .32, 18)}`, BENING);
  [0, 60, 120].forEach(g => K.add('gelembung_rusuk', `torus(.5,.014,segs=22,rings=4) | rot(90,0,0) | rot(0,${g},0) | scale(1.06,1.26,1.02) | move(0,-6.75,${Z - .32})`, H));
  ujungKaca(K, B, 'mgekor', { L: .75, gemuk: 1.12, warna: H, laras: 2, jarak: .24, Lm: 1.0, tutup: .55 });
  const S = [[.75, -2.55, 4.9, Z - .22, .18, .02, 0], [4.0, -2.45, 4.75, Z - .18, .18, .02, 0], ...ujungBulat([[4.1, -2.43, 4.72, Z - .18, .175, .02, 0], [14.3, -.75, 2.3, Z + 1.02, .11, .02, 0]], 1.245, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: H, kamu, ail: [8.8, 14.0, .8], flap: [1.2, 8.6, .8] });
  const zN = x => Z - .5 + Math.max(0, x - 4) * .118;
  [[3.6, -5.35, 2.6, 0], [7.75, -4.85, 1.0, 1]].forEach(([x, yd, yb, luar]) => { const z = zN(x) - (luar ? .05 : .1), X = [-x, x];
    const N = nasel(K, 'nasel' + luar, X, [[yd, .36, .36, .4, z], [yd + .6, .46, .44, .78, z, 2.2, 2.6], [yd + 1.9, .5, .46, .8, z, 2.3, 2.6], [yd + 3.6, .5, .42, .8, z, 2.2], [yb - 1.2, .36, .3, .5, z + .05], [yb, .05, .06, .08, z + .14]], { bahan: A, bawah: { bahan: H, k: .05 }, panel: [yd + .7, yd + 1.7] });
    K.ulang('dagu' + luar, kotak(.5, .03, .42, 0, yd + .16, z - .5, .02), [[-x, 0, 0], [x, 0, 0]], HITAM);
    K.ulang('gas' + luar, pipa([[0, -.06, 0], [0, .16, 0]], .05), deret(yd + .75, yd + 1.7, 6).flatMap(y => { const q = N.titik(y, N.sudutDi(y, z + .2))[0]; return [-x, x].flatMap(c => [[c + q + .01, y, z + .2], [c - q - .01, y, z + .2]]); }), KNALPOT);
  });
  kipasKe(K, [-7.75, -3.6, 3.6, 7.75], (x, id) => { const a = Math.abs(x) > 5; kipas(K, id, x, (a ? -4.85 : -5.35) - .16, zN(Math.abs(x)) - (a ? .05 : .1), 1.98, 3, { lebar: .38, spinner: [.36, .72], catSpinner: H }); });
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'f' + n, { x: s * 3.6, y: -2.2, R: .81, W: .5, ya: -1.9, za: zN(3.6) - .6, sisi: s, garpu: true, r: .1 });
    K.ulang('pintu_' + n, kotak(.025, 2.1, .7, 0, -1.6, zN(3.6) - 1.1, .01), [[s * 3.6 - .62, 0, 0], [s * 3.6 + .62, 0, 0]], H);
    siripTegak(K, 'sirip_' + n, [[Z - .55, 12.6, .9, s * 5.05], [Z - .2, 12.1, 1.75, s * 5.05], [Z + .5, 11.75, 2.3, s * 5.05], [Z + 1.4, 11.7, 2.35, s * 5.05], [Z + 2.5, 11.95, 1.95, s * 5.05], [Z + 3.15, 12.3, 1.3, s * 5.05], [Z + 3.4, 12.65, .7, s * 5.05]], { bahan: A, kemudi: { id: 'kemudi' + n, z0: Z - .4, z1: Z + 3.2, u: [13.1, 13.1] } });
    bidang(K, 'stabilo_' + n, s, [[.02, 11.4, 2.5, Z + .86, .11, 0, 0], [4.95, 11.95, 1.7, Z + .9, .1, 0, 0], [5.2, 12.1, 1.4, Z + .9, .07, 0, 0]], { atas: A, bawah: H, kamu, n: 5, kontrol: [{ id: 'elev' + n, x0: .55, x1: 4.75, u: [13.05, 13.0] }] }); K.gerak['elev' + n] = ['x', -.35, .35];
  });
  jendela(K, 'jendela', B, [-.6, .6], 26, .3, .22, { bingkai: A2 });
  rodaEkor(K, 0, 9.4, Z - .3, .36, .24, { zR: 2.5 });
  lampuSayap(K, 15.2, .2, Z + 1.12); pitot(K, -.95, -4.9, Z + .3, .5);
  antenaKawat(K, [0, -1.5, Z + 1.18], [5.05, 12.4, Z + 3.1], .45);
});

/* ---------- PENGEBOM ANYAMAN 1940 ---------- Wellington Mk IC. P 19,69 × L 26,26 × T 5,33. Ciri: rangka anyaman ketupat di balik kain (terlihat samar), sirip tunggal tinggi, kubah senapan hidung dan ekor, dua mesin bundar, jendela panjang di sisi. */
buat('pengebom-anyaman-40', { nama: 'Pengebom rangka anyaman 1940', kelompok: KEL, acuan: 'Vickers Wellington Mk IC', tahun: 1940, ukuran: [26.26, 19.69, 5.33] }, K => {
  const Z = 2.9, xm = 2.95, A = CAT('#6d6b4d', .85), A2 = CAT('#5a4f3d', .85), H = CAT('#383a3e', .8), R = CAT('#85826a', .85);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-4.8, 1.6, .15, .4, .4, 14, 5.4), pitaKamu(-1.0, 1.7, -.1, .45, 1.7, 14, 5.4), pitaKamu(2.8, 1.6, .12, .4, 2.6, 14, 5.4), pitaKamu(6.6, 1.6, -.12, .4, .8, 14, 5.4), pitaKamu(10.4, 1.6, .1, .4, 1.2, 14, 5.4)] }];
  const B = new Bentuk([[-6.2, .55, .62, .68, Z - .1, 2.1], [-5.4, .78, .9, .95, Z - .05, 2.2], [-4.0, .88, 1.1, 1.15, Z, 2.3], [-1, .9, 1.18, 1.2, Z, 2.3], [3.5, .86, 1.12, 1.1, Z + .02, 2.3], [7.5, .66, .88, .72, Z + .14, 2.2], [11, .5, .62, .5, Z + .32, 2.1], [12.35, .46, .54, .46, Z + .38, 2.1]], { seg: 26 });
  kokpit(K, B, { y: -3.55, w: .56, z: Z + .5, depan: .9, belakang: .5, lantai: .42, dx: -.2, tongkat: 'setir', bidik: true });
  kokpit(K, B, { y: -3.6, w: .56, z: Z + .5, depan: .85, belakang: .4, lantai: .42, dx: .27, lubang: false, panel: false, tongkat: null, peran: 'kopilot' });
  ruangBom(K, B, -2.0, 2.6, .58, { zA: Z + .0, bahan: H, bom: [[.28, Z - .72, .18, 1.5, -1.8], [.28, Z - .72, .18, 1.5, .6], [.28, Z - .28, .18, 1.5, -1.8], [.28, Z - .28, .18, 1.5, .6]] });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: H, k: -.1 }, kamu, panel: [-4.9, 11.2] });
  // anyaman: dua keluarga garis menyerong mengelilingi badan
  const spiral = (a, arah) => { const Y = deret(-4.7, 11.0, 22); return pipaH(Y.map((y, i) => B.titik(y, a + arah * (i / 21) * 250, .001)), .011, 4); };
  for (let i = 0; i < 9; i++) K.add('anyam', `${spiral(i * 40, 1)} | add(${spiral(i * 40 + 20, -1)})`.replace(/ \| add\(.*$/, ''), R), K.add('anyam', spiral(i * 40 + 20, -1), R);
  kanopi(K, B, { st: [[-4.55, .46, Z + 1.02, 2.8], [-4.1, .58, Z + 1.55, 3], [-3.4, .6, Z + 1.66, 2.8], [-2.6, .5, Z + 1.45, 2.5], [-2.1, .3, Z + 1.18]], bingkai: [-4.1, -3.7, -3.3, -2.85], rel: [90, 58, 30], warna: A2 });
  ujungKaca(K, B, 'mghidung', { depan: true, L: .8, gemuk: 1.02, warna: H, laras: 2, jarak: .15, zl: .05, tutup: .6 });
  ujungKaca(K, B, 'mgekor', { L: .8, gemuk: 1.12, warna: H, laras: 2, jarak: .15, tutup: .55 });
  jendela(K, 'jendela', B, [4.4, 5.0, 5.6], 22, .5, .26, { bingkai: A2 });
  const S = [[.7, -1.95, 4.1, Z + .05, .17, .02, 0], ...ujungBulat([[1.0, -1.9, 4.05, Z + .05, .17, .02, 0], [12.3, .05, 1.6, Z + .8, .1, .02, 0]], .83, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: H, kamu, ail: [7.0, 12.0, .78], flap: [1.2, 6.8, .8], rusuk: [4.6, 5.6, 6.6, 7.6, 8.6, 9.6, 10.6, 11.6], rusukBahan: A });
  const zn = Z + .02;
  nasel(K, 'nasel', [-xm, xm], [[-3.35, .66, .66, .68, zn], [-2.4, .6, .56, .74, zn, 2.1], [-.6, .52, .46, .7, zn, 2.1], [1.4, .36, .32, .45, zn + .04], [2.7, .05, .06, .08, zn + .1]], { bahan: A, bawah: { bahan: H, k: .1 }, panel: [-2.3] });
  cowling(K, 'mesin', [-xm, xm], -4.4, zn, .72, 1.15, { mulut: .55, ekor: .7, bahan: A, bibir: KNALPOT, n: 9, baris: 1, sirip: 14 });
  kipasKe(K, [-xm, xm], (x, id) => kipas(K, id, x, -4.62, zn, 1.9, 3, { lebar: .36, spinner: [.2, .42] }));
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * xm, y: -1.9, R: .66, W: .4, ya: -1.6, za: zn - .4, sisi: s, garpu: true, r: .085 }); K.ulang('pintu_' + n, kotak(.022, 1.7, .55, 0, -1.3, zn - .95, .01), [[s * xm - .5, 0, 0], [s * xm + .5, 0, 0]], H); });
  stabilo(K, runcing(.1, 2.6, 9.4, 5.1, 1.1, 10.7, { z: Z + .5, dih: 0, t0: .11, t1: .08, m: 0, r: .6 }), { atas: A, bawah: H, kamu, elev: [.55, 4.6, [11.35, 11.35]] });
  siripTegak(K, 'sirip', [[Z + .35, 11.0, 1.4], [Z + .7, 7.6, 4.95], [Z + 1.0, 9.0, 3.65], [Z + 1.6, 9.65, 3.05], [Z + 3.0, 10.35, 2.2], [Z + 3.8, 10.85, 1.4], [Z + 4.05, 11.2, .75]], { bahan: A, kamu, kemudi: { z0: Z + .62, z1: Z + 3.88, u: [11.6, 11.5] } });
  rodaEkor(K, 0, 8.6, Z - .3, .3, .2, { zR: 2.05 });
  lampuSayap(K, 12.9, .8, Z + .84); pitot(K, -.75, -4.2, Z + .75, .5);
  antenaKawat(K, [0, -1.4, Z + 1.16], [0, 10.9, Z + 3.6], .45);
});

/* ---------- PENGEBOM HIDUNG KACA 1940 ---------- He 111H. P 16,4 × L 22,6 × T 4,0. Ciri: hidung kaca lonjong utuh tanpa undakan (agak miring ke kanan), sayap lebar bertepi lengkung, ekor lonjong, gondola perut, senapan punggung terbuka. */
buat('pengebom-hidung-kaca-40', { nama: 'Pengebom hidung kaca 1940', kelompok: KEL, acuan: 'Heinkel He 111H-6', tahun: 1940, ukuran: [22.6, 16.4, 4.0] }, K => {
  const Z = 2.2, xm = 2.75, A = CAT('#4c5a45', .75), A2 = CAT('#3b4638', .75), P = CAT('#9fb2bb', .72);
  const kamu = [{ bahan: A2, poli: [[[-12, -4], [-7.8, -4], [-6.7, 3], [-12, 3]], [[1.4, -3], [4.4, -3], [6.2, 2.4], [2, 2.4]], [[-.95, -2.2], [.95, -1], [.95, .6], [-.95, -.4]], [[-.95, 3], [.95, 4.4], [.95, 6.4], [-.95, 5]], [[-5, 7.6], [-1, 7.6], [-.6, 10.6], [-5, 10.6]]] }];
  const B = new Bentuk([[-5.55, .1, .1, .1, Z - .15], [-5.4, .4, .4, .42, Z - .15], [-4.8, .7, .72, .74, Z - .1], [-3.8, .82, .92, .9, Z - .04], [-2.6, .85, 1.02, .98, Z], [1, .84, 1.0, .98, Z], [4, .66, .82, .74, Z + .08], [7, .4, .54, .44, Z + .2], [9.6, .15, .26, .2, Z + .34], [10.4, .05, .1, .08, Z + .38]], { seg: 26 });
  hidungKaca(K, B, { sampai: -3.35, dalam: -2.2, bingkai: [-5.25, -4.85, -4.4, -3.85], rel: [90, 65, 115, 38, 142, 12, 168, -14, -166, -45, -135], warna: A2, bahan: DALAM.abu, isi: false });
  K.add('lantai_hidung', kotak(1.3, 2.4, .04, 0, -3.55, Z - .5, .01), DALAM.abu);
  kokpit(K, B, { y: -3.2, w: .75, z: Z - .27, depan: .75, belakang: .4, lantai: .2, dx: -.3, tongkat: 'setir', lubang: false, panel: false, bahan: DALAM.abu });
  kokpit(K, B, { y: -3.35, w: .6, z: Z - .27, depan: .5, belakang: .4, lantai: .21, dx: .34, tongkat: null, lubang: false, panel: false, peran: 'pembidik', bahan: DALAM.abu });
  K.add('panel_atas', `${kotak(.85, .06, .16, 0, -3.95, Z + .52, .02)} | add(${kotak(.05, .05, .9, 0, -3.95, Z + .02)}) | add(${kotak(.5, .3, .06, 0, -3.95, Z + .02, .02)})`, HITAM);
  K.ulang('panel_jam', silinder(.05, .012, 0, .036, 0, 'y', 12), [-.3, -.1, .1, .3].map(x => [x, -3.95, Z + .52]), M('plaster', hex('#dcd8c4'), .6));
  senapanBola(K, 'mghidung', .12, -5.5, Z - .15, { L: .7, dongak: -4 });
  kokpit(K, B, { y: 1.32, w: .42, z: Z + .28, depan: .5, belakang: .55, lantai: .5, hadap: 180, panel: false, tongkat: null, peran: 'penembak punggung', bahan: DALAM.abu });
  ruangBom(K, B, -1.7, .55, .5, { zA: Z + .5, bahan: P, bom: [[.25, Z - .5, .18, 1.5], [.25, Z - .05, .18, 1.5]] });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .15 }, kamu, panel: [-1.85, .7, 2.4, 4.2, 5.8, 7.6], garis: [[25, -3.2, 8], [-20, -3.2, 7]] });
  kanopi(K, B, { st: [[.55, .3, Z + 1.05, 2.4], [.95, .42, Z + 1.5, 2.5], [1.4, .42, Z + 1.56, 2.4], [1.74, .4, Z + 1.5, 2.4]], bingkai: [.95, 1.3], rel: [90, 50], warna: A2, nama: 'pelindung' });
  senapanBola(K, 'mgpunggung', 0, 1.94, Z + 1.18, { arah: 180, dongak: 14, L: .85, dalam: .22 });
  // gondola perut
  K.add('gondola', badan([[-.9 + 1.7, .1, .05, .08, Z - .85], [1.2, .4, .05, .42, Z - .88, 2.6], [2.6, .4, .05, .45, Z - .82, 2.6], [3.6, .3, .05, .2, Z - .72, 2.4]], { seg: 20 }), P);
  senapanBola(K, 'mgperut', 0, 3.3, Z - 1.05, { arah: 180, dongak: -10, L: .7 });
  jendela(K, 'jendela_gondola', new Bentuk([[1.2, .4, .05, .42, Z - .88, 2.6], [2.6, .4, .05, .45, Z - .82, 2.6]]), [1.9], -22, .55, .16, { bingkai: A2 }); jendela(K, 'jendela', B, [2.2, 3.0], 15, .4, .24, { bingkai: A2 });
  const S = [[.6, -2.2, 4.4, Z - .45, .17, .02, 0], [2.75, -2.1, 4.1, Z - .3, .165, .02, 0], ...elips(3.0, 11.3, 4.3, -1.02, { g: .24, z: Z - .5, dih: .075, t0: .16, t1: .09, pangkat: .5, n: 8 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [6.2, 10.2, [1.45, .85]], flap: [1.0, 6.0, [1.55, 1.46]] });
  const zn = Z - .22;
  const N = nasel(K, 'nasel', [-xm, xm], [[-4.05, .42, .42, .46, zn], [-3.4, .5, .48, .74, zn - .02, 2.2, 2.6], [-2.0, .52, .46, .8, zn - .02, 2.2, 2.6], [-.4, .5, .4, .7, zn], [1.2, .36, .3, .42, zn + .05], [2.2, .05, .06, .08, zn + .1]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-3.2, -1.9] });
  K.ulang('dagu', kotak(.55, .03, .36, 0, -3.62, zn - .5, .02), [[-xm, 0, 0], [xm, 0, 0]], HITAM);
  K.ulang('gas', pipa([[0, -.06, 0], [0, .16, 0]], .045), deret(-3.15, -2.2, 6).flatMap(y => { const q = N.titik(y, N.sudutDi(y, zn + .08))[0]; return [-xm, xm].flatMap(c => [[c + q + .01, y, zn + .08], [c - q - .01, y, zn + .08]]); }), KNALPOT);
  kipasKe(K, [-xm, xm], (x, id) => kipas(K, id, x, -4.22, zn, 1.7, 3, { lebar: .34, spinner: [.42, .8], catSpinner: A2 }));
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * xm, y: -1.9, R: .55, W: .36, ya: -1.6, za: zn - .45, sisi: s, garpu: true, r: .08 }); K.ulang('pintu_' + n, kotak(.022, 1.4, .45, 0, -1.4, zn - .85, .01), [[s * xm - .44, 0, 0], [s * xm + .44, 0, 0]], P); });
  stabilo(K, elips(.05, 3.9, 2.35, 8.5, { g: .3, z: Z + .42, dih: 0, t0: .11, t1: .07, m: 0, n: 7 }), { atas: A, bawah: P, kamu, elev: [.4, 3.5, [9.35, 9.2]] });
  siripTegak(K, 'sirip', [[Z + .25, 9.75, .55], [Z + .5, 8.4, 1.95], [Z + .95, 8.05, 2.45], [Z + 1.5, 8.35, 2.15], [Z + 2.1, 8.8, 1.55], [Z + 2.45, 9.2, .95], [Z + 2.55, 9.5, .45]], { bahan: A, kemudi: { z0: Z + .27, z1: Z + 2.45, u: [9.6, 9.5] } });
  rodaEkor(K, 0, 8.3, Z + .02, .24, .16, { zR: 1.72 });
  lampuSayap(K, 11.15, -.9, Z + .35); pitot(K, -9.5, -1.4, Z + .22, .55);
  antenaKawat(K, [0, .2, Z + 1.0], [0, 9.4, Z + 2.48], .5);
});

/* ---------- PENGEBOM CEPAT SERBAGUNA 1941 ---------- Ju 88A-4. P 14,36 × L 20,08 × T 4,85. Ciri: kepala kaca segi-banyak seperti mata lalat, mesin sebaris berkedok bundar menonjol sejajar hidung, gondola perut miring, bom di gantungan antara badan dan mesin, bercak kelok. */
buat('pengebom-cepat-serbaguna-41', { nama: 'Pengebom cepat serbaguna 1941', kelompok: KEL, acuan: 'Junkers Ju 88A-4', tahun: 1941, ukuran: [20.08, 14.36, 4.85] }, K => {
  const Z = 2.62, xm = 2.7, A = CAT('#4c5a45', .75), A2 = CAT('#3b4638', .75), P = CAT('#9fb2bb', .72);
  const kamu = [{ bahan: A2, poli: [[[-11, -3], [-5.6, -3], [-4.2, 2], [-11, 2]], [[1.4, -4], [3.9, -4], [5.6, 2.4], [2, 2.4]], [[-1, -1], [1, 0], [1, 1.6], [-1, .6]], [[-1, 3.6], [1, 4.6], [1, 6.2], [-1, 5.2]], [[-5, 6.8], [-1, 6.8], [-.6, 9.4], [-5, 9.4]]] }];
  const B = new Bentuk([[-4.55, .22, .2, .25, Z - .1, 2.2], [-4.4, .42, .42, .46, Z - .1, 2.2], [-3.6, .6, .72, .74, Z - .05, 2.3], [-2.6, .66, .86, .84, Z, 2.4], [-1.2, .68, .84, .86, Z, 2.4], [1.5, .64, .78, .82, Z, 2.3], [4.5, .44, .56, .52, Z + .1], [7.4, .22, .32, .26, Z + .22], [9.2, .08, .14, .1, Z + .3]], { seg: 26 });
  hidungKaca(K, B, { sampai: -3.35, dalam: -2.7, bingkai: [-4.15, -3.75], rel: [90, 60, 120, 30, 150, 0, 180, -30, -150, -60, -120], warna: A2, bahan: DALAM.abu, lantai: -.45 });
  kokpit(K, B, { y: -2.15, w: .58, z: Z + .25, depan: .85, belakang: .45, lantai: .42, dx: -.25, tongkat: 'setir', bahan: DALAM.abu, bidik: true });
  kokpit(K, B, { y: -1.45, w: .54, z: Z + .25, depan: .35, belakang: .55, lantai: .42, dx: .2, hadap: 180, panel: false, tongkat: null, peran: 'penembak belakang', bahan: DALAM.abu });
  ruangBom(K, B, -.55, 1.95, .42, { zA: Z + .3, bahan: P, bom: [[.21, Z - .45, .14, 1.1, -.4], [.21, Z - .45, .14, 1.1, .8], [.21, Z - .1, .14, 1.1, -.4], [.21, Z - .1, .14, 1.1, .8]] });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .1 }, kamu, panel: [-.8, 2.2, 3.4, 4.8, 6.2, 7.6], garis: [[28, -.8, 8], [-18, -.8, 7]] });
  kanopi(K, B, { st: [[-3.0, .4, Z + .84, 2.8], [-2.6, .54, Z + 1.36, 3], [-1.9, .56, Z + 1.48, 2.8], [-1.25, .54, Z + 1.42, 2.6], [-.72, .44, Z + 1.12, 2.4]], bingkai: [-2.6, -2.25, -1.85, -1.45, -1.05], rel: [90, 60, 30], warna: A2 });
  senapanBola(K, 'mgbelakang', -.18, -.72, Z + 1.16, { arah: 180, dongak: 10, L: .75, dalam: .3 }); senapanBola(K, 'mgbelakang', .18, -.72, Z + 1.16, { arah: 180, dongak: 10, L: .75, dalam: .3 }); K.poros.mgbelakang = [0, Z + 1.16, .72];
  senapanBola(K, 'mghidung', .25, -3.05, Z + .95, { L: .75, dongak: 2 });
  const Bg = new Bentuk([[-3.75, .1, .05, .1, Z - .72, 2.6], [-3.3, .3, .05, .4, Z - .74, 2.8], [-1.6, .32, .05, .48, Z - .74, 2.8], [-.85, .26, .05, .28, Z - .74, 2.6]], { xc: .18, seg: 20 });
  K.add('gondola', Bg.solid, P); jendela(K, 'jendela_gondola', Bg, [-2.9], -28, .5, .18, { bingkai: A2 }); senapanBola(K, 'mgperut', .18, -.95, Z - 1.0, { arah: 180, dongak: -12, L: .7 });
  const S = [[.5, -1.75, 3.6, Z - .3, .16, .02, 0], [xm, -1.6, 3.25, Z - .22, .155, .02, 0], ...ujungBulat([[3.2, -1.5, 3.05, Z - .18, .15, .02, 0], [9.2, -.2, 1.45, Z + .38, .1, .02, 0]], .84, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [5.4, 9.0, .8], flap: [.8, 5.3, .8] });
  const zn = Z - .12;
  nasel(K, 'nasel', [-xm, xm], [[-3.25, .55, .55, .58, zn], [-2.2, .52, .5, .66, zn, 2.1], [-.6, .5, .44, .72, zn, 2.2], [1.0, .38, .32, .5, zn], [2.3, .05, .06, .08, zn + .06]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-2.1, -1.0] });
  // kedok bundar mesin sebaris: radiator cincin + sirip
  cowling(K, 'mesin', [-xm, xm], -4.35, zn, .58, 1.15, { mulut: .47, ekor: .56, bahan: A, isi: false, sirip: 16 });
  K.ulang('cincin_radiator', `${silinder(.475, .05, 0, -4.2, zn, 'y', 24)} | cut(${silinder(.26, .2, 0, -4.2, zn, 'y', 20)})`, [[-xm, 0, 0], [xm, 0, 0]], CAT('#4d4f50', .6, .3)); K.ulang('jari_radiator', kotak(.016, .02, .2, 0, -4.235, .37), [-xm, xm].flatMap(x => Array.from({ length: 16 }, () => [x, 0, zn])), GELAP, [0, 1].flatMap(() => Array.from({ length: 16 }, (_, i) => [0, i * 22.5, 0])));
  K.ulang('gas', pipa([[0, -.06, 0], [0, .16, 0]], .042), deret(-3.0, -2.1, 6).flatMap(y => [-xm, xm].flatMap(c => [[c + .545, y, zn + .05], [c - .545, y, zn + .05]])), KNALPOT);
  kipasKe(K, [-xm, xm], (x, id) => kipas(K, id, x, -4.3, zn, 1.8, 3, { lebar: .38, spinner: [.27, .62], catSpinner: A2 }));
  bomMulus(K, 'bom_luar', [-1.35, 1.35], -1.6, Z - 1.12, .23, 1.95, { bahan: CAT('#6b7074', .7) }); K.ulang('gantungan', kotak(.09, .8, .36, 0, -.75, Z - .78, .02), [[-1.35, 0, 0], [1.35, 0, 0]], P);
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * xm, y: -1.75, R: .56, W: .38, ya: -1.45, za: zn - .4, sisi: s, r: .085 }); K.ulang('pintu_' + n, kotak(.022, 1.5, .5, 0, -1.2, zn - .92, .01), [[s * xm - .46, 0, 0], [s * xm + .46, 0, 0]], P);
    K.add('rem_' + n, pipa([[s * 3.7, -1.25, Z - .5], [s * 5.0, -1.0, Z - .38]], .02), GELAP); });
  stabilo(K, ujungBulat([[.05, 7.0, 1.95, Z + .42, .11, 0, 0], [3.6, 7.35, 1.35, Z + .42, .08, 0, 0]], .4, .5), { atas: A, bawah: P, kamu, elev: [.3, 3.7, [8.15, 8.1]] });
  siripTegak(K, 'sirip', [[Z + .1, 8.6, .8], [Z + .4, 7.6, 1.95], [Z + .7, 7.0, 2.6], [Z + 1.7, 7.6, 2.05], [Z + 2.4, 8.0, 1.6], [Z + 2.65, 8.2, 1.25], [Z + 2.74, 8.4, .9]], { bahan: A, kemudi: { z0: Z + .12, z1: Z + 2.72, u: [8.75, 8.6] } });
  rodaEkor(K, 0, 6.9, Z - .05, .24, .16, { zR: 1.92 });
  lampuSayap(K, 9.95, .15, Z + .44); pitot(K, -8.4, -.55, Z + .28, .55);
  antenaKawat(K, [0, .2, Z + .82], [0, 8.4, Z + 2.44], .6);
});

/* ---------- PENGEBOM CERUTU 1941 ---------- G4M1. P 19,97 × L 24,89 × T 4,9. Ciri: badan gemuk seperti cerutu dari hidung sampai ekor, ekor kaca berbelah, sayap tengah melancip, gelembung senapan bening di sisi, hijau tua di atas perak. */
buat('pengebom-cerutu-41', { nama: 'Pengebom badan cerutu 1941', kelompok: KEL, acuan: 'Mitsubishi G4M1', tahun: 1941, ukuran: [24.89, 19.97, 5.2] }, K => {
  const Z = 3.0, xm = 3.05, A = CAT('#40523a', .78), P = CAT('#a9ada6', .5, .35), H = CAT('#25282d', .55), A2 = CAT('#6b6040', .78);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-3.0, 1.3, .15, .35, .4, 14, 5), pitaKamu(1.2, 1.3, -.12, .4, 1.7, 14, 5), pitaKamu(5.6, 1.3, .12, .4, 2.6, 14, 5), pitaKamu(9.6, 1.2, -.12, .4, .8, 14, 5)] }];
  const B = new Bentuk([[-6.35, .12, .12, .12, Z - .1], [-6.2, .42, .42, .42, Z - .1], [-5.6, .74, .76, .78, Z - .08], [-4.4, .94, 1.0, 1.0, Z - .03], [-2.5, 1.0, 1.1, 1.1, Z], [2, 1.0, 1.1, 1.1, Z], [6, .88, .98, .92, Z + .08], [9.5, .64, .74, .66, Z + .2], [11.8, .46, .54, .48, Z + .28], [12.5, .42, .5, .44, Z + .3]], { seg: 26 });
  hidungKaca(K, B, { sampai: -5.05, dalam: -4.4, bingkai: [-5.95, -5.5], rel: [90, 45, 135, 0, 180, -45, -135], warna: A, lantai: -.42 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -3.2, w: .72, z: Z + .3, depan: .85, belakang: .45, lantai: .42, dx: s * .36, tongkat: 'setir', lubang: s < 0, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  kubahBadan(K, B, 'kubah1', 3.4, .52, { arah: 180, laras: 1, tinggi: .55, L: 1.0, dongak: 10, bahan: A, benam: .08 });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, kamu, panel: [-4.2, -2.2, -.6, 1.4, 4.8, 6.6, 8.6, 10.6], garis: [[25, -4.2, 11.5], [-15, -4.2, 11]] });
  kanopi(K, B, { st: [[-4.15, .52, Z + .96, 2.8], [-3.75, .7, Z + 1.42, 3], [-3.0, .72, Z + 1.52, 2.8], [-2.3, .56, Z + 1.3, 2.4], [-1.9, .3, Z + 1.12]], bingkai: [-3.75, -3.4, -3.0, -2.6], rel: [90, 60, 30], warna: A });
  senapanBola(K, 'mghidung', 0, -6.25, Z - .1, { L: .65 });
  DUA.forEach(([s, n]) => { const p = B.titik(5.6, 14); K.add('gelembung_' + n, bola(.3, .55, .42, s * (p[0] - .04), 5.6, p[2], 16), BENING); K.add('gelembung_cincin_' + n, `torus(.46,.03,segs=20,rings=5) | rot(0,90,0) | scale(1,1.22,.95) | move(${s * (p[0] + .015)},5.6,${p[2]})`, A); senapanBola(K, 'mgsamping' + n, s * (p[0] + .1), 5.6, p[2], { arah: -s * 90, L: .8, dalam: .12 }); });
  ujungKaca(K, B, 'mgekor', { L: .95, warna: A, bingkai: 3, laras: 1, Lm: 1.0 });
  jendela(K, 'jendela', B, [1.2, 2.2], 20, .5, .3, { bingkai: A });
  torpedoUdara(K, 0, -2.4, Z - 1.42, .225, 5.3);
  const S = [[.6, -2.35, 4.6, Z - .12, .165, .02, 0], ...runcing(.9, 4.5, -2.32, 12.445, 1.3, -.05, { z: Z - .16, dih: .078, t0: .165, t1: .09, r: .75, g: .4 })];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [6.6, 11.6, .8], flap: [1.3, 6.4, .8] });
  const zn = Z + .02;
  nasel(K, 'nasel', [-xm, xm], [[-3.55, .68, .68, .7, zn], [-2.6, .62, .58, .74, zn, 2.1], [-.8, .52, .44, .68, zn, 2.1], [1.2, .36, .3, .42, zn + .04], [2.6, .05, .06, .08, zn + .08]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-2.5] });
  cowling(K, 'mesin', [-xm, xm], -4.6, zn, .73, 1.15, { mulut: .54, ekor: .71, bahan: H, n: 7, baris: 2, sirip: 14 });
  kipasKe(K, [-xm, xm], (x, id) => kipas(K, id, x, -4.82, zn, 1.7, 3, { lebar: .34, spinner: [.24, .62], catSpinner: H, bahan: CAT('#6a5648', .5, .2) }));
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * xm, y: -2.2, R: .6, W: .36, ya: -1.9, za: zn - .4, sisi: s, r: .085 }); K.ulang('pintu_' + n, kotak(.022, 1.5, .5, 0, -1.5, zn - .92, .01), [[s * xm - .46, 0, 0], [s * xm + .46, 0, 0]], P); });
  stabilo(K, runcing(.1, 2.7, 9.4, 4.7, 1.2, 10.6, { z: Z + .42, dih: 0, t0: .11, t1: .08, m: 0, r: .5 }), { atas: A, bawah: P, kamu, elev: [.6, 4.3, [11.3, 11.2]] });
  siripTegak(K, 'sirip', [[Z + .4, 11.2, 1.0], [Z + .8, 8.4, 3.9], [Z + 1.15, 9.3, 3.0], [Z + 2.1, 9.95, 2.4], [Z + 3.1, 10.6, 1.75], [Z + 3.65, 11.0, 1.2], [Z + 3.82, 11.3, .7]], { bahan: A, kamu, kemudi: { z0: Z + .68, z1: Z + 3.7, u: [11.5, 11.5] } });
  rodaEkor(K, 0, 8.8, Z - .36, .26, .17, { zR: 2.1 });
  lampuSayap(K, 12.2, .3, Z + .8); pitot(K, -10.4, -.9, Z + .65, .55);
  antenaKawat(K, [0, -1.0, Z + 1.08], [0, 10.9, Z + 3.35], .55);
});

/* ---------- PENGEBOM TUKIK KEMBAR 1942 ---------- Pe-2. P 12,66 × L 17,16 × T 3,5. Ciri: badan ramping, stabilo menekuk ke atas dengan dua sirip lonjong, mesin sebaris panjang, hidung setengah kaca, kanopi dua orang bertiang senapan. */
buat('pengebom-tukik-kembar-42', { nama: 'Pengebom tukik dua mesin 1942', kelompok: KEL, acuan: 'Petlyakov Pe-2', tahun: 1942, ukuran: [17.16, 12.66, 3.8] }, K => {
  const Z = 2.12, xm = 2.35, A = CAT('#56684a', .78), A2 = CAT('#3a3f38', .78), P = CAT('#8fabba', .74), merah = CAT('#a5382a', .55);
  const kamu = [{ bahan: A2, poli: [pitaKamu(-2.8, 1.0, .2, .3, .3), pitaKamu(.2, 1.1, -.2, .3, 1.8), pitaKamu(3.4, 1.0, .2, .3, .9), pitaKamu(6.4, .9, -.2, .3, 2)] }];
  const B = new Bentuk([[-4.3, .1, .1, .12, Z - .05], [-4.15, .3, .3, .34, Z - .05], [-3.5, .5, .52, .56, Z - .02], [-2.4, .58, .68, .7, Z, 2.1], [-.6, .58, .7, .74, Z, 2.1], [1.4, .52, .62, .66, Z], [4, .36, .44, .42, Z + .08], [6.6, .18, .26, .22, Z + .2], [8.2, .05, .1, .08, Z + .26]], { seg: 26 });
  kokpit(K, B, { y: -1.85, w: .44, z: Z + .12, depan: .85, belakang: .42, lantai: .38, tongkat: 'setir', bidik: true });
  kokpit(K, B, { y: -.82, w: .42, z: Z + .07, depan: .5, belakang: .5, lantai: .34, hadap: 180, panel: false, tongkat: null, peran: 'navigator-penembak' });
  ruangBom(K, B, .1, 1.75, .34, { zA: Z + .25, bahan: P, bom: [[.17, Z - .38, .13, 1.15], [.17, Z - .06, .13, 1.15]] });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .3 }, kamu, panel: [-3.0, -.1, 2.0, 3.2, 4.6, 6.0], garis: [[-15, -3.2, 7]] });
  // jendela bidik di bawah hidung
  [-25, -60, 205, 240].forEach(d => K.add('jendela_bidik', tempel(B, -3.6, d, [.75, .3, .03], { tanam: .7 }), M('glass', hex('#33464f'), .12, .2)));
  larasMG(K, 'senapan', cermin([.2, -3.75, Z + .2]), .55, .018);
  kanopi(K, B, { st: [[-2.75, .3, Z + .68, 2.6], [-2.35, .43, Z + 1.18, 2.8], [-1.6, .45, Z + 1.3, 2.6], [-.85, .42, Z + 1.24, 2.5], [-.45, .36, Z + 1.05, 2.4]], bingkai: [-2.35, -1.85, -1.35, -.9], rel: [90, 55, 25], warna: A2 });
  senapanBola(K, 'mgbelakang', 0, -.17, Z + .98, { arah: 180, dongak: 12, L: .85, dalam: .22 });
  const S = [[.42, -1.55, 3.3, Z - .38, .16, .02, 0], [xm, -1.45, 3.0, Z - .32, .155, .02, 0], ...ujungBulat([[2.9, -1.35, 2.75, Z - .28, .15, .02, 0], [8.0, -.1, 1.15, Z + .38, .1, .02, 0]], .58, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [4.8, 7.8, .8], flap: [.7, 4.7, .8] });
  const zn = Z - .3;
  const N = nasel(K, 'nasel', [-xm, xm], [[-3.6, .3, .3, .32, zn], [-3.0, .4, .38, .56, zn, 2.2, 2.4], [-1.4, .44, .4, .62, zn, 2.3], [.3, .4, .32, .56, zn], [1.8, .28, .22, .34, zn + .02], [3.1, .04, .05, .06, zn + .06]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-2.9, -1.5] });
  K.ulang('dagu', kotak(.34, .03, .2, 0, -3.12, zn - .42, .02), [[-xm, 0, 0], [xm, 0, 0]], HITAM);
  K.ulang('gas', pipa([[0, -.06, 0], [0, .15, 0]], .036), deret(-2.75, -1.8, 6).flatMap(y => { const q = N.titik(y, N.sudutDi(y, zn + .14))[0]; return [-xm, xm].flatMap(c => [[c + q + .01, y, zn + .14], [c - q - .01, y, zn + .14]]); }), KNALPOT);
  kipasKe(K, [-xm, xm], (x, id) => kipas(K, id, x, -3.78, zn, 1.5, 3, { lebar: .3, spinner: [.305, .7], catSpinner: merah }));
  DUA.forEach(([s, n]) => {
    kakiUtama(K, 'f' + n, { x: s * xm, y: -1.35, R: .45, W: .28, ya: -1.1, za: zn - .35, sisi: s, garpu: true, r: .065 }); K.ulang('pintu_' + n, kotak(.02, 1.2, .4, 0, -.8, zn - .68, .01), [[s * xm - .38, 0, 0], [s * xm + .38, 0, 0]], P);
    bidang(K, 'stabilo_' + n, s, [[.02, 6.35, 1.55, Z + .3, .11, 0, 0], [2.35, 6.75, 1.1, Z + .62, .1, 0, 0], [2.45, 6.85, .95, Z + .63, .07, 0, 0]], { atas: A, bawah: P, kamu, n: 5, kontrol: [{ id: 'elev' + n, x0: .3, x1: 2.2, u: [7.35, 7.35] }] }); K.gerak['elev' + n] = ['x', -.35, .35];
    siripTegak(K, 'sirip_' + n, [[Z - .15, 7.15, .55, s * 2.38], [Z + .05, 6.85, 1.05, s * 2.38], [Z + .5, 6.65, 1.4, s * 2.38], [Z + 1.05, 6.65, 1.42, s * 2.38], [Z + 1.6, 6.85, 1.12, s * 2.38], [Z + 1.85, 7.1, .72, s * 2.38], [Z + 1.92, 7.25, .4, s * 2.38]], { bahan: A, kemudi: { id: 'kemudi' + n, z0: Z - .1, z1: Z + 1.86, u: [7.42, 7.42] } });
  });
  bomMulus(K, 'bom_luar', [-1.1, 1.1], -1.0, Z - .95, .16, 1.5); K.ulang('gantungan', kotak(.07, .6, .24, 0, -.35, Z - .74, .02), [[-1.1, 0, 0], [1.1, 0, 0]], P);
  rodaEkor(K, 0, 6.2, Z + .02, .2, .13, { zR: 1.55 });
  lampuSayap(K, 8.5, .2, Z + .44); pitot(K, -7.0, -.55, Z + .24, .5);
  antenaKawat(K, [0, -2.9, Z + .6], [2.38, 7.0, Z + 1.86], .7);
});

/* ---------- PENGEBOM TIGA MESIN 1937 ---------- SM.79. P 16,2 × L 21,2 × T 4,1. Ciri: tiga mesin bundar (satu di hidung), punuk "bungkuk" di belakang kokpit berisi senapan, badan kain, gondola perut, bercak hijau di atas pasir. */
buat('pengebom-tiga-mesin-37', { nama: 'Pengebom tiga mesin 1937', kelompok: KEL, acuan: 'Savoia-Marchetti SM.79', tahun: 1937, ukuran: [21.2, 16.2, 4.6] }, K => {
  const Z = 2.45, xm = 3.05, A = CAT('#b39a63', .85), H = CAT('#566a45', .85), C = CAT('#7a5638', .85), P = CAT('#a9aca4', .78);
  const ac = (i, q) => { const v = Math.sin(i * q + 3.1) * 43758.5; return v - Math.floor(v); }, L1 = [], L2 = [], semua = [];
  for (let i = 0; i < 500 && semua.length < 46; i++) { const x = (ac(i, 12.9) * 2 - 1) * 10, y = -6 + ac(i, 78.2) * 15; if (semua.some(p => Math.hypot(p[0] - x, p[1] - y) < 1.35) || (y > 2.2 && y < 6.8 && Math.abs(x) > 1)) continue; semua.push([x, y]); (semua.length % 3 ? L1 : L2).push(bercak(x, y, .5 + ac(i, 3.3) * .25, .38 + ac(i, 9.1) * .2, i, 9)); }
  const kamu = [{ bahan: H, poli: L1 }, { bahan: C, poli: L2 }];
  const B = new Bentuk([[-4.9, .62, .62, .66, Z - .05], [-4.1, .72, .8, .86, Z - .02, 2.2], [-3.0, .82, .98, 1.0, Z, 2.4], [-1, .84, 1.05, 1.05, Z, 2.5], [2, .8, 1.0, .98, Z, 2.4], [5, .6, .78, .66, Z + .08, 2.2], [8, .34, .48, .36, Z + .2], [10.0, .1, .16, .12, Z + .3]], { seg: 26 });
  for (const s of [-1, 1]) kokpit(K, B, { y: -2.55, w: .64, z: Z + .25, depan: .85, belakang: .4, lantai: .42, dx: s * .32, tongkat: 'setir', lubang: s < 0, panel: s < 0, peran: s > 0 ? 'pilot' : 'kopilot' });
  ruangBom(K, B, -.9, 1.3, .5, { zA: Z + .4, bahan: P, bom: [[.24, Z - .5, .17, 1.5], [.24, Z - .08, .17, 1.5]] });
  kulitBadan(K, 'badan', B, { bahan: A, bawah: { bahan: P, k: .35 }, kamu, panel: [-3.9, -1.2, 1.6, 3.2, 4.8, 6.4, 8.0] });
  kanopi(K, B, { st: [[-3.6, .5, Z + .92, 2.8], [-3.15, .62, Z + 1.38, 3], [-2.5, .64, Z + 1.5, 2.8], [-2.0, .6, Z + 1.52, 2.6]], bingkai: [-3.15, -2.8, -2.4, -2.04], rel: [90, 58, 28], warna: H });
  // punuk
  const Pk = new Bentuk([[-2.05, .58, .62, .3, Z + .9, 2.6], [-1.2, .56, .66, .3, Z + .9, 2.4], [.2, .5, .52, .3, Z + .85, 2.2], [1.6, .36, .24, .3, Z + .78], [2.6, .1, .06, .2, Z + .76]], { seg: 22 });
  K.temp('punuk', Pk.solid); { const i1 = prismaZ(bercak(-.1, -.7, .5, .5, 1, 9), 0, 6), i2 = prismaZ(bercak(.2, .8, .45, .5, 2, 9), 0, 6); K.add('punuk', `_punuk | cut(${i1}) | cut(${i2})`, A); K.add('punuk_kamu', `_punuk | intersect(${i1})`, H); K.add('punuk_kamu', `_punuk | intersect(${i2})`, C); }
  larasMG(K, 'mgdepan', [[0, -2.0, Z + 1.56]], .75, .024);
  K.add('punuk_celah', tempel(Pk, .95, 90, [.85, .5, .03], { tanam: .6 }), HITAM); senapanBola(K, 'mgbelakang', 0, 1.0, Z + 1.32, { arah: 180, dongak: 14, L: .95 });
  // gondola perut
  const Bg = new Bentuk([[1.5, .1, .05, .1, Z - .85], [2.0, .36, .05, .4, Z - .86, 2.6], [3.6, .34, .05, .42, Z - .76, 2.6], [4.6, .2, .05, .16, Z - .62]], { seg: 20 });
  K.add('gondola', Bg.solid, P); senapanBola(K, 'mgperut', 0, 4.35, Z - .84, { arah: 180, dongak: -12, L: .8 }); jendela(K, 'jendela_gondola', Bg, [2.8], -25, .6, .16, { bingkai: H });
  jendela(K, 'jendela', B, [3.3, 4.1], 18, .5, .34, { bingkai: H });
  const S = [[.6, -1.95, 4.4, Z - .62, .17, .02, 0], ...ujungBulat([[.9, -1.92, 4.35, Z - .62, .17, .02, 0], [9.8, -.15, 1.85, Z - .15, .1, .02, 0]], .8, .4)];
  sayapUtama(K, 'sayap', S, { atas: A, bawah: P, kamu, ail: [5.8, 9.6, .8], flap: [1.2, 5.6, .8] });
  const zn = Z - .38, bul = (nm, X, yd, z) => { cowling(K, nm, X, yd, z, .68, 1.1, { mulut: .52, ekor: .66, bahan: A, bibir: KNALPOT, n: 9, baris: 1 });
    K.ulang(nm + '_tonjol', bola(.1, .22, .075, 0, yd + .5, .69, 8), [].concat(X).flatMap(x => Array.from({ length: 9 }, () => [x, 0, z])), A, [].concat(X).flatMap(() => Array.from({ length: 9 }, (_, i) => [0, i * 40, 0]))); };
  bul('mesin0', 0, -5.85, Z - .05); bul('mesin1', [-xm, xm], -4.35, zn);
  nasel(K, 'nasel', [-xm, xm], [[-3.4, .62, .62, .64, zn], [-2.4, .58, .52, .66, zn], [-.6, .48, .38, .6, zn], [1.4, .3, .22, .36, zn], [2.5, .05, .05, .06, zn + .04]], { bahan: A, bawah: { bahan: P, k: .3 }, panel: [-2.3] });
  kipasKe(K, [-xm, 0, xm], (x, id) => kipas(K, id, x, x ? -4.55 : -6.05, x ? zn : Z - .05, 1.6, 3, { lebar: .32, spinner: [.18, .45] }));
  DUA.forEach(([s, n]) => { kakiUtama(K, 'f' + n, { x: s * xm, y: -1.75, R: .52, W: .32, ya: -1.45, za: zn - .35, sisi: s, garpu: true, r: .075 }); K.ulang('pintu_' + n, kotak(.022, 1.3, .42, 0, -1.2, zn - .78, .01), [[s * xm - .42, 0, 0], [s * xm + .42, 0, 0]], P); });
  stabilo(K, ujungBulat([[.1, 7.7, 2.2, Z + .4, .11, 0, 0], [3.1, 8.2, 1.4, Z + .4, .08, 0, 0]], .7, .5), { atas: A, bawah: P, kamu, elev: [.5, 3.5, [9.15, 9.1]] });
  siripTegak(K, 'sirip', [[Z + .15, 9.5, .75], [Z + .45, 8.3, 2.05], [Z + .8, 7.4, 3.0], [Z + 1.5, 8.05, 2.4], [Z + 2.1, 8.55, 1.75], [Z + 2.4, 8.95, 1.15], [Z + 2.5, 9.25, .6]], { bahan: A, kemudi: { z0: Z + .17, z1: Z + 2.42, u: [9.55, 9.45] } });
  rodaEkor(K, 0, 7.9, Z - .05, .24, .16, { zR: 1.75 });
  lampuSayap(K, 10.4, .3, Z - .1); pitot(K, -8.6, -.55, Z - .2, .55);
  antenaKawat(K, [0, 1.9, Z + .95], [0, 9.0, Z + 2.44], .5);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-6.mjs', ASET);
