// Kit alutsista: rudal balistik dan jelajah darat, silo (berkas 2 dari 5; fungsi keluarga ada di kit-alut-rudal.mjs).
// Kendaraan peluncur: part `peluncur` = rudal/tabung + buaian, tegak dengan rotation.x −1,57 (poros di engsel belakang) · `tutup` = kepala tabung (pz = terlontar) ·
//   `rudal` = rudal di dalam/di atas buaian (pz = meluncur sepanjang sumbunya, anak peluncur). Pakai: node tools/forma/kit-alut-rudal-2.mjs [kunci…]
import { ruangKaca, lemariAlat } from './kaca-ruang.mjs';
import { Rakit, badan, sayap, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, bubut, bubutY, deret, lingkar, pita, rrect, cr, lampuDepan, DUA, CAT, KARET, BESI, BAJA_TUA, HITAM, KROM, KACA, LAMPU, LAMPU_MERAH, BENING, KANVAS_TUA, KULIT, M, hex, P, f, pts2, tulis } from './alat-perang.mjs';
import { buatDaftar, sasis, kabinDatar, kabinBonet, kabinBelah, kabinRendah, petiSamping, tangkiSolar, dongkrak, kisi, pagar, tanggaTegak, rudalTegak, tabung, loreng, lambungRantai, palkaKecil, periskopLuar, kisiTitik, menaraKisi, dudukanPeluncur, roketSiap, himars, gab, gelap, muda, rodaTruk, HIJAU, HIJAU_NATO, PASIR, ZAITUN, PUTIH, KUNING, MERAH, ALU, SELANG } from './kit-alut-rudal.mjs';
const { DATA, ASET, aset } = buatDaftar();
export { DATA };
const RB = { kelompok: 'Rudal balistik' }, RJ = { kelompok: 'Rudal jelajah dan pantai' };
const RAD = Math.PI / 180, NOL = [0, 0, 0], BARING = [90, 0, 0];
const ZAITUN2 = CAT('#696d4c', .55);
const TEGAK = ['x', 0, -Math.PI / 2];

/* ---------- bentuk bersama ---------- */
/** Truk peluncur: sasis + kabin + geladak + loker samping + dongkrak. o.kabin = 'belah'|'rendah'|'datar', o.kb = opsi kabin */
export function tel(K, o) {
  const cat = CAT(o.h), cat2 = CAT(gelap(o.h)), { yd, yb, W = 3.05, R = .75, WB = .52, as, kabin = 'rendah', kb = {}, loker = [], kaki = [] } = o, zr = o.zr ?? R * 1.76;
  sasis(K, { cat, cat2, yd, yb, W, R, WB, as, zr, spat: o.spat || 'rata', lampuBelakang: o.lampuBelakang });
  ({ belah: kabinBelah, rendah: kabinRendah, datar: kabinDatar })[kabin](K, { cat, cat2, yd, W: W - .05, z0: zr - .18, z1: 2.75, loreng: o.LR, benih: o.benih, ...kb });
  const d = kb.d ?? 2.3, y0 = yd + d + .1;
  K.add('geladak', kotak(W - .3, yb - y0 - .1, .07, 0, (yb + y0) / 2 - .05, zr + .06, .015), cat2);
  loker.forEach(([a, b, n], i) => DUA.forEach(([s, m]) => petiSamping(K, `loker${i}${m}`, s, s * (W / 2 - .02), a, b, zr - .38, zr + .16, .5, cat, { sekat: n || Math.max(1, Math.round((b - a) / 1.1)) })));
  kaki.forEach((y, i) => DUA.forEach(([s, m]) => dongkrak(K, `kaki${i}${m}`, s, s * (W / 2 - .22), y, zr + .05, { cat: cat2, r: .1 })));
  return { cat, cat2, zr };
}
/** Buaian penegak: dua balok bujur, sadel setengah lingkaran, lengan engsel, sepasang dongkrak hidrolik. Titik poros (yp, zp) */
export function buaian(K, { y0, y1, z, R, yp, zp, cat, cat2, sadel = 4, x = R * .62, zr, dongkrakY, gerak = TEGAK }) {
  const zb = z - R - .12;
  K.add('r_peluncur_balok', gab(DUA.map(([s]) => kotak(.16, y1 - y0 - .4, .2, s * x, (y0 + y1) / 2 + .1, zb + .02, .02))), cat2);
  K.ulang('r_peluncur_sadel', `${prismaY([[-R * 1.02, -R * .35], [-R * .9, -R * 1.18], [R * .9, -R * 1.18], [R * 1.02, -R * .35], ...lingkar(9, 1, (a, b) => 0).slice(0, 0), ...deret(-18, -162, 9).map(t => [R * .99 * Math.cos(t * RAD), R * .99 * Math.sin(t * RAD)])], -.09, .09)}`, deret(y0 + .5, y1 - .5, sadel).map(y => [0, y, z]), cat2);
  K.add('r_peluncur_engsel', `${gab(DUA.map(([s]) => prismaX([[yp - .5, zb], [yp + .28, zb], [yp + .2, zp - .16], [yp - .2, zp - .16]], s * x - .06, s * x + .06)))} | add(${silinder(.11, x * 2 + .4, 0, yp, zp, 'x', 16)})`, cat);
  K.add('engsel_dudukan', gab(DUA.map(([s]) => prismaX([[yp - .4, zr], [yp + .3, zr], [yp + .18, zp + .16], [yp - .18, zp + .16]], s * (x + .16) - .05, s * (x + .16) + .05))), cat);
  const yh = dongkrakY ?? yp - 2.6;
  K.add('dongkrak_tegak', gab(DUA.map(([s]) => pipa([[s * x * .5, yh, zr + .1], [s * x * .5, yh - 1.1, Math.max(zr + .22, zb - .05)]], .1))), KROM);
  K.part('peluncur', [0, yp, zp], { gerak });
}
/** Tabung peluncur di part peluncur: mulut berongga, kepala = part tutup, rudal tersembunyi di dalam. spek = rudalTegak(spek) sepanjang Lr */
export function kapsul(K, { x = 0, y0, y1, z, R, cat, catTutup, LR, benih, gelang = 7, kepala = 'kubah', spek, Lr, id = 'rudal', idTutup = 'tutup', seg = 28, wg = .08, tg = .035, cg, panjangKepala = R * .8, a = 'r_peluncur_', n = 'tabung', induk = 'peluncur' }) {
  const L = y1 - y0, prof = [[0, -L], [R * .75, -L], [R * .97, -L + .12], [R, -L + .3], [R, 0], [R * .9, 0], [R * .9, -.9], [0, -.9]];
  K.add(a + n, bubutY(prof, x, y0, z, seg), cat);
  if (LR) loreng(K, a + n, bubutY([[0, -L], [R * .75, -L], [R * .97, -L + .12], [R, -L + .3], [R, 0], [0, 0]], x, y0, z, seg), [x, (y0 + y1) / 2, z], [R, L / 2, R], LR, { benih, n: Math.min(6, Math.round(L / 3)) });
  if (gelang) K.ulang(`${a}${n}_gelang`, `revolve(${pts2([[R * .95, -wg / 2], [R + tg, -wg / 2], [R + tg, wg / 2], [R * .95, wg / 2]])}, segs=${seg}) | rot(90,0,0)`, deret(y0 + L * .06, y1 - L * .05, gelang).map(y => [x, y, z]), cg || cat);
  K.add(`${a}${n}_kabel`, `${kotak(.1, L * .86, .07, x, (y0 + y1) / 2, z + R + .02, .01)}`, cg || cat);
  const p = panjangKepala, kp = kepala === 'kubah' ? deret(0, 1, 7).map(u => [R * 1.02 * Math.sqrt(1 - u * u), .1 + u * p]) : kepala === 'kerucut' ? [[R * 1.02, .1], [R * .45, p * .92], [R * .3, p], [0, p]] : [[R * 1.04, .12], [R * .92, .2], [R * .84, .16], [0, .16]];
  K.add(`r_${idTutup}_kepala`, bubutY([[0, .004], [R * 1.05, .004], [R * 1.05, .1], ...kp.map(([r, d]) => [Math.max(0, r), d])], x, y0, z, seg), catTutup || cat);
  K.part(idTutup, [x, y0, z], { induk, gerak: ['pz', 0, 4] });
  if (spek) { K.letak(`r_${id}_`, [x, y0 + .12 + Lr, z], BARING, rudalTegak(spek)); K.part(id, [x, y0 + Lr / 2, z], { induk, gerak: ['pz', 0, 60] }); }
}
/** Rudal telanjang di buaian: ekor di y1, hidung ke −y */
function telanjang(K, { y1, z, spek, L, x = 0, id = 'rudal' }) { K.letak(`r_${id}_`, [x, y1, z], BARING, rudalTegak(spek)); K.part(id, [x, y1 - L / 2, z], { induk: 'peluncur', gerak: ['pz', 0, 60] }); }
/** Traktor penarik enam/delapan roda + kereta tempel. Kembalikan bahan & tinggi rangka kereta */
export function gandeng(K, o) {
  const cat = CAT(o.h), cat2 = CAT(gelap(o.h)), { yd, R = .62, WB = .42, W = 2.5, as, yt, yb, asT, kb = {}, zt = 1.42, ganda = [] } = o;
  sasis(K, { cat, cat2, yd, yb: yt, W, R, WB, as, spat: 'rata', ganda });
  kabinDatar(K, { cat, cat2, yd, W, z0: 1.05, z1: 2.95, loreng: o.LR, benih: o.benih, ...kb });
  const yk = o.yKopel ?? as.at(-1) - .65;
  K.add('kopel', `${bubut([[0, 0], [.48, 0], [.48, .08], [0, .08]], 24)} | move${P(0, yk, R * 1.75 + .06)}`, HITAM);
  if (o.mesin !== 0) { const ym = yd + (kb.d ?? 2) + .35; K.add('mesin', kotak(W * .8, .6, 1.0, 0, ym, 1.72, .04), cat); kisi(K, 'mesin_kisi', 0, ym, 2.23, W * .55, .4, 'z', 5, cat2); K.add('knalpot', pipa([[W * .38, ym, 1.4], [W * .38, ym, 2.75], [W * .38, ym + .16, 2.85]], .06), BAJA_TUA); }
  sasis(K, { cat, cat2, yd: yk - .9, yb, W, R: o.RT ?? .54, WB: o.WBT ?? .34, as: asT, zr: zt, awal: as.length, rel: [yk - .9, yb], spat: 'rata', ganda: o.gandaT ? asT.map((_, i) => i) : [] });
  K.add('leher', `${kotak(W * .8, 1.9, .16, 0, yk, zt + .06, .03)}`, cat2);
  const yl = yk + 1.7; DUA.forEach(([s, n]) => dongkrak(K, 'kaki_parkir' + n, s, s * W * .36, yl, zt - .05, { cat: cat2, turun: .02, lengan: .2 }));
  return { cat, cat2, zr: zt, yk, yl };
}

/* ---------- SCUD-B ---------- P 13,36 × L 3,02 × T 3,33. Ciri: MAZ-543 dua kabin terpisah, rudal hijau panjang 11,25 m rebah di celah tengah dengan hidung menonjol di antara kabin, buaian tangga, meja peluncur bundar di ekor. */
aset('rudal-scud-65', { ...RB, nama: 'Truk peluncur rudal balistik 1965', acuan: '9P117 + R-17 (Scud-B)', tahun: 1965, ukuran: [3.02, 13.36, 3.33] }, K => {
  const { cat, cat2, zr } = tel(K, { h: '#5d6a49', yd: -6.2, yb: 6.25, as: [-4.0, -1.8, 1.75, 3.95], kabin: 'belah', kb: { d: 2.45, W: 3.02, z0: 1.12, z1: 2.75 }, loker: [[-.75, .8], [2.6, 3.0, 1]], kaki: [5.7] });
  DUA.forEach(([s, n]) => { K.add('pos' + n, `${kotak(.72, 3.6, 1.15, s * 1.13, -1.6, 2.0, .05)}`, cat); K.ulang('pos_pintu' + n, `${kotak(.03, .75, .9, 0, 0, 0, .01)} | add(${kotak(.05, .14, .03, s * .02, .22, 0)})`, [-2.7, -.9].map(y => [s * 1.495, y, 2.0]), cat2); K.add('pos_kaca' + n, kotak(.03, .5, .28, s * 1.5, -1.8, 2.28), KACA); });
  const z = 2.45, L = 11.25, y1 = 6.2;
  telanjang(K, { y1, z, L, spek: { seg: 28, ruas: [[0, .5, .5, .44, CAT('#4c573c', .6)], [.5, .44, 8.7, .44, CAT('#6a7650', .55)]], hidung: [8.7, .44, 2.55, CAT('#56623f', .55), 'kerucut', .06], gelang: [[2.7, .05, .44], [5.6, .05, .44], [8.66, .06, .44]], sirip: [[0, 1.15, .55, .46, .45, .46, .05, CAT('#4c573c', .6)]] } });
  buaian(K, { y0: -3.4, y1: 6.1, z, R: .46, yp: 5.95, zp: 1.67, cat, cat2, zr, sadel: 5 });
  K.add('r_peluncur_tangga', gab(DUA.map(([s]) => pipa([[s * .56, -3.2, z - .2], [s * .56, 5.2, z - .2]], .035)))+'', cat2); K.ulang('r_peluncur_anak', kotak(.03, .03, .5), deret(-3, 5, 14).flatMap(y => DUA.map(([s]) => [s * .56, y, z - .42])), cat2);
  K.ulang('r_peluncur_jepit', `${bubut([[.45, -.06], [.52, -.06], [.52, .06], [.45, .06]], 26)} | rot(90,0,0)`, [[0, -1.6, z], [0, 2.6, z]], cat);
  K.add('r_meja_peluncur', `${bubutY([[0, -.1], [.66, -.1], [.72, 0], [.72, .1], [.3, .12], [0, .12]], 0, 6.4, z, 24)} | add(${gab(lingkar(4, .56, (a, b) => kotak(.1, .5, .1, a, 6.6, z + b, .01), Math.PI / 4))})`, BAJA_TUA); K.part('meja', [0, 6.45, z], { induk: 'peluncur' });
  DUA.forEach(([s, n]) => { ruangKaca(K, { badan: new RegExp(`^pos${n}$`), ruang: [kotak(.6, 3.46, 1.03, s * 1.13, -1.6, 2.0)], kaca: new RegExp(`^pos_kaca${n}$`), bingkai: cat2 }); lemariAlat(K, 'pos' + n, [-2.6, -1.95, -1.3, -.65].map(y => [s * .96, y, -s * 90]), 1.49, { w: .55, d: .24, h: .92 }); });
});

/* ---------- TOCHKA-U ---------- P 9,48 × L 2,78 × T 2,37. Ciri: kendaraan amfibi enam roda (jarak rata), badan perahu tertutup, kaca depan rendah lebar, pintu atap belah dua, satu rudal gemuk bersirip kisi. */
aset('rudal-taktis-amfibi-89', { ...RB, nama: 'Kendaraan amfibi peluncur rudal 1989', acuan: '9P129 Tochka-U', tahun: 1989, ukuran: [2.78, 9.48, 2.37] }, K => {
  const h = '#5c6848', cat = CAT(h), cat2 = CAT(gelap(h)), R = .6;
  badanAmfibi(K, { cat, cat2, L: 9.4, W: 2.78, as: [-2.55, .2, 2.6], R, WB: .42, z0: .62, z1: 2.3, LR: ['#6f6a44'] });
  const z = 1.8, spek = { seg: 26, ruas: [[0, .325, 4.0, .325, CAT('#8b9188', .5)]], hidung: [4.0, .325, 2.4, CAT('#5b6552', .5), 'ogif'], gelang: [[1.2, .06, .325], [3.95, .06, .325]], sirip: [[.55, 1.0, .5, .2, .4, .32, .04, CAT('#767d72')], [.05, .4, .4, .2, 0, .32, .05, CAT('#3a3d38')]] };
  K.add('palung', kotak(1.2, 6.2, .5, 0, .95, 1.52, .02), HITAM);
  telanjang(K, { y1: 4.0, z, L: 6.4, spek }); K.add('r_peluncur_rel', `${kotak(.5, 5.6, .14, 0, 1.1, 1.44, .02)} | add(${silinder(.09, 1.0, 0, 3.7, 1.42, 'x', 14)})`, cat2); K.part('peluncur', [0, 3.7, 1.42], { gerak: TEGAK });
  DUA.forEach(([s, n]) => { const id = 'atap' + (s < 0 ? 'l' : 'r'); K.add(`r_${id}_daun`, `${kotak(.66, 6.3, .06, s * .335, .95, 2.33, .015)}`, cat); K.ulang(`r_${id}_rusuk`, kotak(.6, .06, .04), deret(-1.8, 3.7, 6).map(y => [s * .335, y, 2.375]), cat2); K.part(id, [s * .67, .95, 2.33], { gerak: ['z', 0, s * -1.9] }); });
});
/** Badan perahu tertutup beroda enam (BAZ-5937/5921): dipakai Tochka dan Osa */
export function badanAmfibi(K, { cat, cat2, L, W, as, R, WB, z0, z1, LR, buka = 1.36, hidung = 1.0 }) {
  const y0 = -L / 2, y1 = L / 2, hw = W / 2;
  K.D.gandar = { as, R, WB, W };
  as.forEach((y, i) => { DUA.forEach(([s, n]) => rodaTruk(K, `w${i}${n}`, s, s * (hw - WB / 2 - .01), y, R, WB, cat)); K.add('gandar' + i, silinder(.09, W - WB * 2, 0, y, R, 'x', 12), cat2); });
  const busur = as.flatMap(y => DUA.map(([s]) => silinder(R * 1.13, WB + .3, s * (hw - WB / 2 + .1), y, R, 'x', 24)));
  const sisi = [[y0 + .55, z0], [y0 + .02, z0 + .5], [y0, z0 + .72], [y0 + .3, z1 - .52], [y0 + hidung, z1 - .04], [y0 + hidung + .1, z1], [y1 - .2, z1], [y1, z1 - .25], [y1, z0 + .35], [y1 - .4, z0]], muka = [[-hw + .25, z0], [hw - .25, z0], [hw, z0 + .3], [hw, z1 - .45], [hw - .16, z1], [-hw + .16, z1], [-hw, z1 - .45], [-hw, z0 + .3]];
  const kulit = K.sementara(`${prismaX(sisi, -hw - .2, hw + .2)} | intersect(${prismaY(muka, y0 - .5, y1 + .5)})${busur.map(b => ` | cut(${b})`).join('')}`);
  const ky = z => y0 + .3 + (hidung - .3) * (z - z1 + .52) / .48, ruang = K.sementara(`${prismaX([[y0 + .36, z1 - .8], [y0 + .42, z1 - .52], [y0 + hidung + .02, z1 - .1], [y0 + 2.2, z1 - .07], [y0 + 2.2, z0 + .25], [y0 + .75, z0 + .25]], -hw + .3, hw - .3)}`);
  const kaca = K.sementara(gab([[-hw + .3, -.42], [-.34, .34], [.42, hw - .3]].map(([a, b]) => prismaY([[a, z1 - .42], [b, z1 - .42], [b * .97, z1 - .1], [a * .97, z1 - .1]], y0 - .2, y0 + hidung + .1)).concat(prismaX([[y0 + 1.15, z1 - .42], [y0 + 1.25, z1 - .12], [y0 + 1.95, z1 - .12], [y0 + 1.95, z1 - .42]], -hw - .1, hw + .1))));
  K.add('lambung', `${kulit} | cut(${ruang}) | cut(${kaca}) | cut(${kotak(buka, L * .68, .9, 0, y1 - L * .4, z1)})`, cat);
  if (LR) loreng(K, 'lambung', `${kulit} | cut(${ruang}) | cut(${kaca}) | cut(${kotak(buka, L * .68, .9, 0, y1 - L * .4, z1)})`, [0, 0, (z0 + z1) / 2], [hw, L / 2, (z1 - z0) / 2], LR, { n: 4, benih: 3 });
  K.add('lambung_kaca', `${kulit} | intersect(${kaca}) | cut(${ruang})`, BENING);
  const zl = z0 + .27, ys = y0 + 1.55, zj = zl + .2;
  DUA.forEach(([s, n]) => { K.add('jok' + n, `${kotak(.46, .44, .12, s * .52, ys, zj - .06, .04)} | add(${kotak(.46, .1, .5, s * .52, ys + .26, zj + .28, .04, [-10, 0, 0])}) | add(${kotak(.3, .3, zj - zl - .1, s * .52, ys, (zj + zl) / 2 - .05)})`, KANVAS_TUA); K.duduk(s * .52, ys, zj, s > 0 ? 'sopir' : 'komandan', { lantai: zl, maju: .5 }); });
  K.add('dasbor', kotak(W - 1.0, .16, .3, 0, y0 + .95, z1 - .75, .03), HITAM); K.add('setir', `torus(.19,.016,segs=18,rings=6) | rot(38,0,0) | move${P(.52, ys - .42, z1 - .72)} | add(${pipa([[.52, ys - .42, z1 - .72], [.52, y0 + .98, z1 - .85]], .02)})`, HITAM);
  DUA.forEach(([s, n]) => { lampuDepan(K, 'lampu' + n, s * (hw - .42), y0 + .02, z0 + .72, .11, cat2); K.add('kait_depan' + n, pipa([[s * .5 - .06, y0 + .25, z0 + .3], [s * .5 - .06, y0 + .02, z0 + .3], [s * .5 + .06, y0 + .02, z0 + .3], [s * .5 + .06, y0 + .25, z0 + .3]], .028), BESI); K.add('spion' + n, `${kotak(.05, .16, .24, s * (hw + .1), y0 + .95, z1 - .3, .02)} | add(${pipa([[s * (hw - .1), y0 + 1.0, z1 - .3], [s * (hw + .1), y0 + .95, z1 - .3]], .014)})`, HITAM); K.add('sekat_samping' + n, kotak(.03, L * .62, .04, s * (hw + .005), .4, z0 + .95), cat2); K.ulang('lubang_samping' + n, kotak(.03, .62, .42, 0, 0, 0, .012), [1.35, 1.4 + 2.2].filter(y => y < L / 2 - .6).map(y => [s * (hw + .004), y, z1 - .7]), cat2); });
  K.add('pelat_ombak', `${kotak(W - .7, .04, .5, 0, y0 + .12, z0 + 1.02, .01, [-24, 0, 0])}`, cat2);
  K.ulang('lampu_belakang', kotak(.16, .04, .1), DUA.map(([s]) => [s * (hw - .3), y1 + .01, z0 + .75]), LAMPU_MERAH); K.ulang('semprot_air', bubutY([[.1, 0], [.17, 0], [.19, -.12], [.13, -.12]], 0, 0, 0, 18), DUA.map(([s]) => [s * .7, y1 + .02, z0 + .3]), BAJA_TUA);
}

/* ---------- ISKANDER-M ---------- P 13,07 × L 3,07 × T 3,29. Ciri: truk delapan roda kabin lebar miring, badan belakang tertutup atap datar dengan dua pintu geser, dua rudal berhidung runcing berdampingan di dalam. */
aset('rudal-taktis-kembar-06', { ...RB, nama: 'Truk peluncur dua rudal taktis 2006', acuan: '9P78-1 Iskander-M', tahun: 2006, ukuran: [3.07, 13.07, 3.29] }, K => {
  const LR = null, { cat, cat2, zr } = tel(K, { h: '#56634a', yd: -6.45, yb: 6.3, as: [-4.25, -2.05, 2.15, 4.35], kabin: 'rendah', LR, kb: { d: 2.5, z0: 1.15, z1: 2.95, kemiringan: .5 }, kaki: [5.75, .3] });
  const y0 = -3.6, y1 = 6.3, z0 = zr + .08, z1 = 3.22;
  K.add('badan', `${prismaY([[-1.5, z0], [1.5, z0], [1.53, z1 - .35], [1.36, z1], [-1.36, z1], [-1.53, z1 - .35]], y0, y1)} | cut(${kotak(2.44, 7.4, 1.6, 0, 2.45, z1 - .3)})`, cat); K.add('palung', kotak(2.4, 7.36, .06, 0, 2.45, z1 - 1.05), HITAM);
  DUA.forEach(([s, n]) => { petiSamping(K, 'panel' + n, s, s * 1.535, -3.4, 5.9, z0 + .15, z0 + .95, .1, cat, { sekat: 6 }); petiSamping(K, 'loker' + n, s, s * 1.5, -.9, 1.1, .9, 1.4, .5, cat, { sekat: 2 }); });
  kisi(K, 'mesin_kisi', 0, -2.6, z1 + .005, 1.8, 1.2, 'z', 10, cat2);
  DUA.forEach(([s, n]) => { const id = 'atap' + (s < 0 ? 'l' : 'r'); K.add(`r_${id}_daun`, kotak(1.24, 7.74, .07, s * .625, 2.55, z1 - .02, .015), cat); K.ulang(`r_${id}_rusuk`, kotak(1.1, .07, .05), deret(-.9, 6, 7).map(y => [s * .625, y, z1 + .025]), cat2); K.part(id, [s * 1.25, 2.55, z1], { gerak: ['z', 0, s * -1.75] }); });
  const spek = { seg: 28, ruas: [[0, .4, .35, .46, CAT('#5b6350')], [.35, .46, 4.6, .46, CAT('#6b745c', .55)]], hidung: [4.6, .46, 2.65, CAT('#59624c', .55), 'ogif'], gelang: [[1.0, .05, .46], [3.0, .05, .46], [4.55, .05, .46]], sirip: [[.05, .75, .4, .34, .3, .44, .05, CAT('#4c5442')]] };
  [[-.6, 'l', 'rudal', 'peluncur'], [.6, 'r', 'rudalb', 'peluncurb']].forEach(([x, n, id, ind]) => {
    K.letak(`r_${id}_`, [x, 6.05, 2.62], BARING, rudalTegak(spek)); K.part(id, [x, 2.4, 2.62], { induk: ind, gerak: ['pz', 0, 60] });
    K.add(`r_${ind}_rel`, `${kotak(.4, 6.2, .14, x, 2.9, 2.12, .02)} | add(${gab([.6, 3.0, 5.2].map(y => kotak(.7, .16, .14, x, y, 2.2, .02)))}) | add(${silinder(.09, .9, x, 5.6, 2.02, 'x', 14)})`, cat2); K.part(ind, [x, 5.6, 2.02], { gerak: TEGAK });
  });
});

/* ---------- keluarga rudal antarbenua Rusia bertabung (16 roda / 12 roda) ---------- */
const RBENUA = { seg: 28, ruas: [[0, .8, 8.0, .8, CAT('#3f473a', .6)], [8.0, .72, 13.5, .72, CAT('#49523f', .6)]], hidung: [13.5, .72, 4.6, CAT('#2f332c', .55), 'ogif'], gelang: [[7.95, .1, .8, CAT('#8b8f82')], [13.4, .1, .74, CAT('#8b8f82')]] };
/* TOPOL-M: P 22,70 × L 3,40 × T 4,45. Ciri: delapan gandar (16 roda), tabung hijau raksasa menjorok melewati kabin, kepala tabung bundar tumpul, dua kabin sempit mengapit tabung. */
aset('rudal-antarbenua-16-roda-97', { ...RB, nama: 'Truk peluncur rudal antarbenua 1997', acuan: 'RT-2PM2 Topol-M', tahun: 1997, ukuran: [3.4, 22.7, 4.45] }, K => {
  const { cat, cat2, zr } = tel(K, { h: '#52604a', yd: -9.6, yb: 10.4, W: 3.4, R: .8, WB: .55, as: [-7.6, -5.7, -3.4, -1.5, 2.4, 4.3, 6.2, 8.1], kabin: 'belah', kb: { d: 2.5, W: 3.4, w: 1.08, z0: 1.2, z1: 2.72, condong: -.12 }, loker: [[-.55, 1.45, 2]], kaki: [-6.65, .55, 9.7] });
  DUA.forEach(([s, n]) => { K.add('ruang' + n, kotak(.85, 5.2, 1.05, s * 1.2, -4.4, 2.05, .05), cat); K.ulang('ruang_pintu' + n, `${kotak(.03, 1.0, .8, 0, 0, 0, .01)} | add(${kotak(.05, .16, .03, s * .02, .3, 0)})`, deret(-6.3, -2.5, 4).map(y => [s * 1.625, y, 2.05]), cat2); kisi(K, 'ruang_kisi' + n, s * 1.2, -5.6, 2.58, .6, 1.6, 'z', 9, cat2); });
  kapsul(K, { y0: -11.0, y1: 10.9, z: 3.3, R: .98, cat, catTutup: CAT('#46523f'), gelang: 10, spek: RBENUA, Lr: 18.1, panjangKepala: 1.1 });
  buaian(K, { y0: -7.5, y1: 10.4, z: 3.3, R: 1.0, yp: 10.1, zp: 2.0, cat, cat2, zr, sadel: 6, dongkrakY: 5.4 });
});
/* YARS: sasis sama besar, loreng, tabung berkepala kerucut & jaket panas berusuk rapat, pos awak kotak di belakang kabin */
aset('rudal-antarbenua-loreng-10', { ...RB, nama: 'Truk peluncur rudal antarbenua loreng 2010', acuan: 'RS-24 Yars', tahun: 2010, ukuran: [3.4, 22.9, 4.4] }, K => {
  const LR = ['#7b7950', '#333d2e'], { cat, cat2, zr } = tel(K, { h: '#566548', LR, yd: -9.7, yb: 10.4, W: 3.4, R: .8, WB: .55, as: [-7.7, -5.8, -3.5, -1.6, 2.4, 4.3, 6.2, 8.1], kabin: 'belah', benih: 4, kb: { d: 2.7, W: 3.4, w: 1.1, z0: 1.2, z1: 2.75, condong: .1 }, loker: [[-.6, 1.4, 2]], kaki: [-6.75, .5, 9.7] });
  DUA.forEach(([s, n]) => { K.add('ruang' + n, kotak(.9, 3.0, 1.2, s * 1.2, -5.35, 2.12, .05), cat); kisi(K, 'ruang_kisi' + n, s * 1.655, -5.35, 2.15, 2.2, .7, 'x', 8, cat2); K.ulang('tabung_udara' + n, silinder(.2, 1.2, 0, 0, 0, 'y', 16), [[s * 1.4, -2.7, 1.95], [s * 1.4, -1.4, 1.95], [s * 1.0, -2.7, 1.95]], cat2); });
  kapsul(K, { y0: -10.6, y1: 10.9, z: 3.28, R: .96, cat, LR, benih: 6, catTutup: cat2, kepala: 'kerucut', gelang: 9, wg: .05, seg: 24, spek: RBENUA, Lr: 18.1, panjangKepala: 1.6 });
  buaian(K, { y0: -7.5, y1: 10.4, z: 3.28, R: .98, yp: 10.1, zp: 2.0, cat, cat2, zr, sadel: 6, dongkrakY: 5.4 });
});
/* ORESHNIK / RS-26: P 17,50 × L 3,30 × T 4,20 (perkiraan, rincian belum dipublikasikan). Ciri: enam gandar, tabung lebih pendek dan gemuk, kabin tunggal rendah. */
aset('rudal-jarak-menengah-24', { ...RB, nama: 'Truk peluncur rudal jarak menengah 2024', acuan: 'Oreshnik / RS-26 (perkiraan)', tahun: 2024, ukuran: [3.3, 17.5, 4.2] }, K => {
  const { cat, cat2, zr } = tel(K, { h: '#4e5b48', yd: -7.9, yb: 8.0, W: 3.3, R: .78, WB: .55, as: [-5.55, -3.65, -1.4, 1.6, 3.9, 5.8], kabin: 'rendah', kb: { d: 2.5, W: 3.3, z0: 1.2, z1: 2.62, kemiringan: .75, duaOrang: true }, loker: [[-.35, .65, 1]], kaki: [-4.6, 7.2] });
  K.add('ruang', kotak(3.1, .7, 1.1, 0, -5.0, 2.1, .05), cat); kisi(K, 'ruang_kisi', 0, -5.0, 2.66, 1.0, .5, 'z', 5, cat2);
  kapsul(K, { y0: -7.7, y1: 8.4, z: 3.22, R: .96, cat, catTutup: cat2, gelang: 8, spek: { ...RBENUA, ruas: [[0, .8, 6.5, .8, CAT('#3f473a', .6)], [6.5, .72, 9.3, .72, CAT('#49523f', .6)]], hidung: [9.3, .72, 4.4, CAT('#d5d6ce', .5), 'ogif'], gelang: [[6.45, .1, .8, CAT('#8b8f82')], [9.2, .1, .74, CAT('#8b8f82')]] }, Lr: 13.7, panjangKepala: .9 });
  buaian(K, { y0: -5.0, y1: 8.0, z: 3.22, R: .98, yp: 7.7, zp: 1.98, cat, cat2, zr, sadel: 5, dongkrakY: 3.6 });
});

/* ---------- keluarga Tiongkok ---------- */
/* DF-21D: P 15,20 × L 3,00 × T 3,60 (perkiraan). Ciri: lima gandar, kabin rendah rata, tabung berloreng dengan kepala tumpul di atas kabin. */
aset('rudal-antikapal-balistik-10', { ...RB, nama: 'Truk peluncur rudal penghancur kapal induk', acuan: 'DF-21D', tahun: 2010, ukuran: [3.05, 15.6, 3.7] }, K => {
  const LR = ['#8b8457', '#364230'], { cat, cat2, zr } = tel(K, { h: '#5b6b4b', LR, yd: -7.2, yb: 7.3, W: 3.0, R: .68, WB: .46, as: [-5.0, -3.4, 2.3, 3.8, 5.3], kabin: 'rendah', benih: 5, kb: { d: 2.2, z0: 1.05, z1: 2.42, kemiringan: .5, duaOrang: true }, loker: [[-2.4, 1.4, 3]], kaki: [6.6, -4.2] });
  kapsul(K, { y0: -7.6, y1: 7.7, z: 2.92, R: .76, cat, LR, benih: 3, catTutup: cat2, gelang: 9, spek: { seg: 26, ruas: [[0, .65, 7, .65, PUTIH]], hidung: [7, .65, 4.6, CAT('#3c4038'), 'kerucut', .1], gelang: [[3.5, .08, .65]], sirip: [[8.6, .7, .35, .28, .35, .42, .03, CAT('#3c4038')]] }, Lr: 11.8, panjangKepala: .7 });
  buaian(K, { y0: -4.6, y1: 7.3, z: 2.92, R: .78, yp: 7.0, zp: 1.75, cat, cat2, zr, sadel: 5, dongkrakY: 3.2 });
});
/* DF-17: P 15,00 × L 3,00 × T 3,50. Ciri: rudal TIDAK bertabung, pendorong hijau dengan peluncur layang berbentuk baji pipih bersirip di hidung, buaian terbuka di lima gandar. */
aset('rudal-hipersonik-19', { ...RB, nama: 'Truk peluncur rudal hipersonik 2019', acuan: 'DF-17', tahun: 2019, ukuran: [3.05, 15, 3.5] }, K => {
  const LR = ['#8a8351', '#39452f'], { cat, cat2, zr } = tel(K, { h: '#5a6a48', LR, yd: -7.3, yb: 7.2, W: 3.0, R: .68, WB: .46, as: [-5.1, -3.5, 2.2, 3.7, 5.2], kabin: 'rendah', benih: 8, kb: { d: 2.2, z0: 1.05, z1: 2.5, kemiringan: .35 }, loker: [[-2.5, 1.3, 3]], kaki: [6.6, -4.3] });
  const z = 2.6, L = 11, H = CAT('#67724e', .55), G = CAT('#4a5240', .5);
  K.letak('r_rudal_', [0, 7.1, z], BARING, X => {
    rudalTegak({ seg: 28, ruas: [[0, .58, .5, .5, H], [.5, .5, 6.6, .5, H], [6.6, .5, 7.3, .34, G]], gelang: [[2.8, .07, .5], [6.5, .08, .5]], sirip: [[.05, .8, .5, .35, .25, .52, .05, H]] })(X);
    // peluncur layang: baji pipih, perut rata, dua sirip tegak di ekor (sumbu z lokal = arah hidung)
    X.add('layang', `loft([${[[7.25, .5, .2], [8.6, .36, .17], [10, .2, .11], [11, .02, .02]].map(([q, w, t]) => `(${f(q)},${pts2([[-w, -t * .5], [w, -t * .5], [w * .55, t * .7], [0, t], [-w * .55, t * .7]])})`).join(',')}])`, G);
    X.ulang('layang_sirip', prismaX([[.05, 7.25], [.3, 7.25], [.3, 7.6], [.05, 8.3]], -.015, .015), [[-.36, 0, 0], [.36, 0, 0]], H);
  });
  K.part('rudal', [0, 1.5, z], { induk: 'peluncur', gerak: ['pz', 0, 60] });
  buaian(K, { y0: -1.6, y1: 6.7, z, R: .53, yp: 6.9, zp: 1.68, cat, cat2, zr, sadel: 4, dongkrakY: 3.4 });
  K.add('ruang', kotak(2.8, 1.3, .9, 0, -4.35, 1.85, .05), cat); kisi(K, 'ruang_kisi', 0, -4.35, 2.31, 1.8, .8, 'z', 8, cat2);
});
/* DF-41: P 21,00 × L 3,30 × T 4,40. Ciri: delapan gandar, tabung hijau gemuk bergelang tebal, tutup kepala datar bertingkat menjorok jauh ke depan kabin tunggal. */
aset('rudal-antarbenua-tiongkok-19', { ...RB, nama: 'Truk peluncur rudal antarbenua 2019', acuan: 'DF-41', tahun: 2019, ukuran: [3.35, 21.6, 4.5] }, K => {
  const LR = ['#8e8658', '#3c4833'], { cat, cat2, zr } = tel(K, { h: '#5c6c4c', LR, yd: -9.0, yb: 9.9, W: 3.3, R: .76, WB: .52, as: [-6.75, -5.0, -3.0, -1.25, 2.3, 4.05, 5.8, 7.55], kabin: 'rendah', benih: 2, kb: { d: 2.3, W: 3.25, z0: 1.15, z1: 2.5, kemiringan: .3, duaOrang: true }, loker: [[-.35, 1.4, 2]], kaki: [-5.88, .55, 9.2] });
  kapsul(K, { y0: -10.6, y1: 10.4, z: 3.28, R: 1.0, cat, LR, benih: 11, catTutup: cat, kepala: 'datar', gelang: 12, wg: .12, tg: .05, spek: { ...RBENUA, ruas: [[0, .85, 8, .85, PUTIH], [8, .85, 12.6, .85, PUTIH]], hidung: [12.6, .85, 5.2, PUTIH, 'ogif'], gelang: [[7.95, .1, .86, HITAM], [12.5, .1, .86, HITAM]] }, Lr: 17.9 });
  buaian(K, { y0: -6.6, y1: 9.9, z: 3.28, R: 1.02, yp: 9.6, zp: 1.92, cat, cat2, zr, sadel: 6, dongkrakY: 4.9 });
});

/* ---------- keluarga Korea Utara ---------- */
/* HWASONG-17: P 26,00 × L 3,40 × T 4,30. Ciri: sebelas gandar (22 roda), rudal telanjang raksasa hitam-putih bergaris kotak dengan hidung tumpul menjorok ke depan, dua kabin sempit. */
aset('rudal-antarbenua-22-roda-22', { ...RB, nama: 'Truk peluncur rudal raksasa 22 roda', acuan: 'Hwasong-17', tahun: 2022, ukuran: [3.45, 26.5, 4.3] }, K => {
  const { cat, cat2, zr } = tel(K, { h: '#55614a', yd: -12.0, yb: 12.6, W: 3.35, R: .7, WB: .46, as: [-9.9, -8.2, -6.0, -4.3, -2.6, 1.2, 2.9, 5.2, 6.9, 8.6, 10.3], kabin: 'belah', kb: { d: 2.4, W: 3.35, w: 1.0, z0: 1.08, z1: 2.5, condong: -.1 }, loker: [[-1.5, .2, 2]], kaki: [-7.1, .35, 11.7] });
  const G = CAT('#2f3230', .55), z = 3.05;
  telanjang(K, { y1: 12.4, z, L: 25, spek: { seg: 32, ruas: [[0, 1.17, 14.6, 1.17, PUTIH], [14.6, 1.17, 15.2, 1.05, G], [15.2, 1.05, 21.2, 1.05, PUTIH]], hidung: [21.2, 1.05, 3.8, G, 'tumpul'], gelang: [[0, 1.0, 1.17, G], [7.0, 1.2, 1.17, G], [13.6, .9, 1.17, G], [18.2, .6, 1.05, G]], nosel: [[-.5, -.5, .36, .5], [.5, -.5, .36, .5], [-.5, .5, .36, .5], [.5, .5, .36, .5]] } });
  buaian(K, { y0: -9, y1: 12.4, z, R: 1.2, yp: 12.3, zp: 1.5, cat, cat2, zr, sadel: 7, dongkrakY: 6.0 });
  DUA.forEach(([s, n]) => K.add('samping' + n, kotak(.42, 5.6, .7, s * 1.42, -6.4, 1.72, .04), cat));
});
/* HWASONG-18: P 21,50 × L 3,30 × T 4,40. Ciri: sembilan gandar, tabung loreng biru-hijau berkepala kubah besar, bahan bakar padat. */
aset('rudal-antarbenua-18-roda-23', { ...RB, nama: 'Truk peluncur rudal bertabung 18 roda', acuan: 'Hwasong-18', tahun: 2023, ukuran: [3.35, 22.4, 4.4] }, K => {
  const LR = ['#6a7f86', '#2e3a36'], { cat, cat2, zr } = tel(K, { h: '#5a6d5c', LR, yd: -9.8, yb: 10.4, W: 3.3, R: .7, WB: .46, as: [-7.6, -5.95, -4.0, -2.35, 1.2, 2.85, 5.0, 6.65, 8.3], kabin: 'rendah', benih: 6, kb: { d: 2.35, W: 3.25, z0: 1.08, z1: 2.42, kemiringan: .7, duaOrang: true }, loker: [[-1.35, .1, 2]], kaki: [-6.78, .25, 9.6] });
  kapsul(K, { y0: -10.6, y1: 10.9, z: 3.22, R: 1.06, cat, LR, benih: 9, catTutup: cat, gelang: 8, wg: .1, spek: { ...RBENUA, ruas: [[0, .95, 9, .95, PUTIH], [9, .9, 14, .9, PUTIH]], hidung: [14, .9, 3.4, CAT('#2f3230'), 'tumpul'], gelang: [[3, .6, .95, HITAM], [8.8, .3, .95, HITAM], [12, .4, .9, HITAM]] }, Lr: 17.5, panjangKepala: 1.05 });
  buaian(K, { y0: -7.0, y1: 10.4, z: 3.22, R: 1.08, yp: 10.1, zp: 1.8, cat, cat2, zr, sadel: 6, dongkrakY: 5.2 });
});

/* ---------- AGNI-V ---------- P 27,00 × L 3,20 × T 4,60 (perkiraan). Ciri: truk penarik 8×8 + kereta tempel tujuh gandar, tabung abu-abu-hijau berusuk dengan kepala datar berbaut. */
aset('rudal-antarbenua-gandeng-12', { ...RB, nama: 'Kereta peluncur rudal antarbenua 2012', acuan: 'Agni-V (peluncur bertabung)', tahun: 2012, ukuran: [3.2, 27, 4.5] }, K => {
  const { cat, cat2, zr } = gandeng(K, { h: '#6b6d47', LR: ['#77603c'], benih: 3, yd: -13.4, W: 2.6, R: .64, as: [-11.9, -10.2, -7.9, -6.3], yt: -5.4, yb: 13.0, asT: [3.2, 4.6, 6.0, 7.4, 8.8, 10.2, 11.6], RT: .5, WBT: .4, zt: 1.5, kb: { d: 1.95, miring: .06, zk: [1.95, 2.6], kacaDepan: [[-1.12, -.4], [-.35, .35], [.4, 1.12]] }, yKopel: -7.2 });
  K.add('geladak', kotak(3.0, 17.5, .1, 0, 4.2, zr + .05, .02), cat2); DUA.forEach(([s, n]) => { petiSamping(K, 'loker' + n, s, s * 1.5, -4.2, 2.0, 1.0, 1.52, .4, cat, { sekat: 5 }); [-4.6, 2.35, 12.5].forEach((y, i) => dongkrak(K, `kaki${i}${n}`, s, s * 1.38, y, 1.5, { cat: cat2, r: .1 })); });
  kapsul(K, { y0: -6.9, y1: 13.2, z: 3.1, R: 1.08, cat: CAT('#7c8268'), catTutup: CAT('#666b54'), kepala: 'datar', gelang: 14, wg: .14, tg: .05, spek: { ...RBENUA, ruas: [[0, 1.0, 9.5, 1.0, PUTIH], [9.5, 1.0, 13.8, 1.0, PUTIH]], hidung: [13.8, 1.0, 3.7, CAT('#b23a2a'), 'ogif'], gelang: [[9.4, .12, 1.0, HITAM], [13.7, .12, 1.0, HITAM]] }, Lr: 17.6 });
  buaian(K, { y0: -5.6, y1: 12.9, z: 3.1, R: 1.1, yp: 12.7, zp: 1.75, cat, cat2, zr, sadel: 6, dongkrakY: 6.5 });
});
/* ---------- SHAHEEN ---------- P 19,00 × L 3,10 × T 3,60 (perkiraan Shaheen-II/III). Ciri: enam gandar, rudal putih-hijau telanjang dua tingkat berhidung kerucut dan sirip ekor, di antara dua kabin. */
aset('rudal-balistik-padat-04', { ...RB, nama: 'Truk peluncur rudal dua tingkat 2004', acuan: 'Shaheen-II', tahun: 2004, ukuran: [3.1, 19, 3.6] }, K => {
  const LR = ['#a59564'], { cat, cat2, zr } = tel(K, { h: '#5f6c48', LR, yd: -8.6, yb: 9.0, W: 3.05, R: .72, WB: .5, as: [-6.4, -4.4, -2.5, 2.7, 4.6, 6.5], kabin: 'belah', kb: { d: 2.4, W: 3.0, z0: 1.12, z1: 2.6, condong: .15 }, loker: [[-1.4, 1.6, 3]], kaki: [-3.45, .1, 8.2] });
  telanjang(K, { y1: 8.9, z: 2.75, L: 17.2, spek: { seg: 28, ruas: [[0, .78, .5, .7, PUTIH], [.5, .7, 8.2, .7, PUTIH], [8.2, .7, 12.6, .7, CAT('#4f6b4a', .55)], [12.6, .7, 13.4, .5, PUTIH]], hidung: [13.4, .5, 3.8, CAT('#4f6b4a', .55), 'kerucut', .08], gelang: [[4, .1, .7, HITAM], [8.15, .12, .7, HITAM], [12.5, .12, .7, HITAM]], sirip: [[.05, 1.1, .55, .55, .5, .72, .06, PUTIH]] } });
  buaian(K, { y0: -4.5, y1: 8.8, z: 2.75, R: .72, yp: 8.7, zp: 1.72, cat, cat2, zr, sadel: 5, dongkrakY: 4.0 });
});
/* ---------- FATEH-110 ---------- P 10,20 × L 2,55 × T 3,40. Ciri: truk sipil berhidung datar enam roda bercat gurun, satu rudal putih bersirip di rel tunggal miring di atas bak. */
aset('rudal-rel-tunggal-02', { ...RB, nama: 'Truk peluncur rudal rel tunggal 2002', acuan: 'Fateh-110', tahun: 2002, ukuran: [2.55, 10.2, 3.4] }, K => {
  const { cat, cat2, zr } = tel(K, { h: '#b19a6c', yd: -4.9, yb: 4.9, W: 2.5, R: .55, WB: .32, as: [-3.45, 1.9, 3.2], kabin: 'datar', kb: { d: 1.95, z0: .95, z1: 2.95, miring: .14, zk: [1.85, 2.62], kacaDepan: [[-1.1, 1.1]], gril: [1.7, .4], sirene: true }, zr: 1.05, loker: [[-1.8, .6, 2]], kaki: [4.4, -2.5] });
  telanjang(K, { y1: 4.6, z: 2.72, L: 8.86, spek: { seg: 26, ruas: [[0, .305, 6.2, .305, PUTIH]], hidung: [6.2, .305, 2.66, PUTIH, 'ogif'], gelang: [[6.1, .08, .305, MERAH], [2.6, .05, .305, HITAM]], sirip: [[.05, .8, .45, .36, .3, .3, .035, PUTIH], [1.05, .4, .2, .16, .2, .3, .03, PUTIH], [7.0, .45, .2, .2, .25, .25, .03, PUTIH]] } });
  K.add('r_peluncur_rel', `${kotak(.32, 7.4, .3, 0, .95, 2.2, .02)} | add(${kotak(.5, 6.6, .08, 0, 1.2, 2.02, .01)})`, cat2); K.add('r_peluncur_engsel', `${gab(DUA.map(([s]) => prismaX([[3.3, 2.0], [4.3, 2.0], [4.1, 1.42], [3.75, 1.42]], s * .28 - .05, s * .28 + .05)))} | add(${silinder(.09, 1.0, 0, 3.92, 1.52, 'x', 14)})`, cat);
  K.add('dudukan', `${gab(DUA.map(([s]) => prismaX([[3.4, 1.1], [4.4, 1.1], [4.05, 1.64], [3.78, 1.64]], s * .48 - .05, s * .48 + .05)))} | add(${kotak(1.2, .3, .9, 0, -1.6, 1.55, .03)})`, cat); K.add('dongkrak_tegak', pipa([[0, 1.6, 1.2], [0, .7, 1.98]], .09), KROM); K.part('peluncur', [0, 3.92, 1.52], { gerak: TEGAK });
});
/* ---------- KHORRAMSHAHR ---------- P 17,50 × L 2,60 × T 3,60. Ciri: truk penarik + kereta tempel tiga gandar, rudal gemuk Ø 1,5 m dengan kepala kerucut besar, meja peluncur di ekor. */
aset('rudal-gandeng-17', { ...RB, nama: 'Kereta peluncur rudal balistik 2017', acuan: 'Khorramshahr', tahun: 2017, ukuran: [2.6, 18.6, 3.7] }, K => {
  const { cat, cat2, zr } = gandeng(K, { h: '#a08f64', yd: -9.2, W: 2.5, R: .55, WB: .32, as: [-7.8, -4.6, -3.3], ganda: [1, 2], yt: -2.6, yb: 9.0, asT: [5.0, 6.3, 7.6], gandaT: true, WBT: .26, RT: .52, zt: 1.36, kb: { d: 1.9, z0: .95, z1: 2.9, miring: .12, zk: [1.85, 2.6], kacaDepan: [[-1.1, 1.1]], gril: [1.6, .4] }, yKopel: -3.9 });
  K.add('geladak', kotak(2.3, 11.6, .1, 0, 3.0, zr + .05, .02), cat2); DUA.forEach(([s, n]) => [1.2, 8.6].forEach((y, i) => dongkrak(K, `kaki${i}${n}`, s, s * 1.15, y, 1.4, { cat: cat2, r: .1 })));
  telanjang(K, { y1: 8.9, z: 2.66, L: 13, spek: { seg: 30, ruas: [[0, .8, .4, .75, CAT('#6c7a52')], [.4, .75, 9.2, .75, CAT('#6c7a52', .55)], [9.2, .75, 9.9, .62, HITAM]], hidung: [9.9, .62, 3.1, PUTIH, 'kerucut', .1], gelang: [[3.1, .1, .75, CAT('#55603f')], [6.4, .1, .75, CAT('#55603f')]], nosel: [[0, 0, .5, .35]] } });
  buaian(K, { y0: -2.6, y1: 8.7, z: 2.66, R: .77, yp: 8.7, zp: 1.6, cat, cat2, zr, sadel: 5, dongkrakY: 4.2 });
});

/* ---------- roket & rudal Perang Dingin awal ---------- */
/* HONEST JOHN: P 9,90 × L 2,45 × T 2,70. Ciri: truk bermoncong enam roda, satu rel balok panjang di atas kabin, roket gemuk berkepala lebih besar dengan empat sirip lebar. */
aset('roket-atom-rel-53', { ...RB, nama: 'Truk peluncur roket atom 1953', acuan: 'MGR-1 Honest John (M386)', tahun: 1953, ukuran: [2.77, 9.9, 3.2] }, K => {
  const h = '#666b48', cat = CAT(h), cat2 = CAT(gelap(h)), yd = -4.6, R = .56, zr = 1.08;
  sasis(K, { cat, cat2, yd, yb: 4.3, W: 2.45, R, WB: .28, as: [-3.45, 1.9, 3.2], ganda: [1, 2], zr, spat: 'rata', tanpaSpatDepan: true });
  kabinBonet(K, { cat, cat2, yd, kap: 1.75, dk: 1.3, W: 2.4, zr, z1: 2.42, R, WB: .28, yr: -3.45, hk: .52, zkap: 1.68, hwKabin: 1.0, zl: .9 });
  petiSamping(K, 'peti_l', -1, -1.2, -1.2, .9, .65, 1.05, .45, cat2, { sekat: 2 }); tangkiSolar(K, 'tangki', 1, 1.2, -.2, .82, .27, 1.1, cat2);
  K.add('geladak', kotak(2.2, 5.6, .08, 0, 1.4, zr + .05, .015), cat2); K.add('penopang', `${gab(DUA.flatMap(([s]) => [pipa([[s * .75, 3.2, 1.1], [s * .16, 2.6, 2.35]], .06), pipa([[s * .75, 1.8, 1.1], [s * .16, 2.4, 2.35]], .06)]))} | add(${kotak(.3, .5, 1.25, 0, -1.1, 1.75, .03)})`, cat);
  DUA.forEach(([s, n]) => dongkrak(K, 'kaki' + n, s, s * 1.05, 4.0, 1.1, { cat: cat2 }));
  const z = 2.62; K.add('r_peluncur_rel', `${kotak(.3, 8.6, .26, 0, -.55, z - .12, .02)} | add(${kotak(.46, 8.4, .05, 0, -.55, z - .26)}) | add(${kotak(.46, 8.4, .05, 0, -.55, z + .02)})`, cat); K.ulang('r_peluncur_rusuk', kotak(.42, .05, .24), deret(-4.5, 3.4, 11).map(y => [0, y, z - .12]), cat2);
  K.add('r_peluncur_as', silinder(.08, .8, 0, 2.5, z - .3, 'x', 14), cat2); K.part('peluncur', [0, 2.5, z - .3], { gerak: ['x', 0, -1.0] });
  const W1 = CAT('#d6d6cb', .5), B = CAT('#6d7458', .55); K.letak('r_rudal_', [0, 4.9, z + .52], BARING, rudalTegak({ seg: 28, ruas: [[0, .42, .5, .38, W1], [.5, .38, 5.0, .38, W1], [5.0, .38, 5.5, .43, B]], hidung: [5.5, .43, 2.3, B, 'ogif'], gelang: [[4.95, .08, .4, HITAM], [2.4, .05, .38, HITAM]], sirip: [[.05, 1.5, .75, .72, .75, .4, .05, W1]] })); K.part('rudal', [0, 1, z + .52], { induk: 'peluncur', gerak: ['pz', 0, 60] });
});
/* REDSTONE: T 21,10, Ø 1,78 m. Ciri: berdiri di meja peluncur bundar, badan putih-abu dengan hidung kerucut panjang, empat sirip segitiga besar berkemudi, menara tangga ramping. */
aset('rudal-balistik-tegak-58', { ...RB, nama: 'Rudal balistik berdiri 1958', acuan: 'PGM-11 Redstone', tahun: 1958, ukuran: [6.2, 6.2, 22.4], halus: 30 }, K => {
  const O = CAT('#8a8f78', .55), W1 = CAT('#c9ccc0', .5);
  K.add('alas_beton', `${prismaZ(rrect(3.1, 3.1, .4, .4, 4), 0, .22)}`, M('concrete', hex('#a09c90'), .9)); K.ulang('baut_alas', silinder(.05, .1, 0, 0, 0, 'z', 6), lingkar(12, 2.7, (a, b) => [a, b, .26]), BESI);
  K.add('meja', `${bubut([[.7, 1.05], [1.15, 1.05], [1.2, 1.12], [1.2, 1.3], [.7, 1.3]], 28)} | add(${gab(lingkar(4, 1, (a, b) => pipa([[a * 1.05, b * 1.05, 1.15], [a * 1.6, b * 1.6, .22]], .08)))}) | add(${gab(lingkar(4, 1, (a, b) => pipa([[a * 1.05, b * 1.05, 1.15], [a * .9, b * .9, .22]], .06)))})`, KUNING);
  K.add('pembelok', `${bubut([[0, .2], [.95, .2], [.5, .45], [0, .85]], 4)}`, BAJA_TUA);
  K.letak('r_rudal_', [0, 0, 1.3], NOL, L => { rudalTegak({ seg: 32, ruas: [[0, .89, 13.2, .89, O], [13.2, .89, 13.7, .89, HITAM], [13.7, .89, 15.0, .89, W1]], hidung: [15.0, .89, 6.1, W1, 'kerucut', .12], gelang: [[4.2, .06, .89], [8.6, .06, .89], [14.95, .08, .89]], sirip: [[0, 3.1, 1.0, 1.25, .1, .89, .1, O, 4, 0]], nosel: [[0, 0, .5, .3]] })(L); L.ulang('kemudi', kotak(.5, .08, .8), [0, 0, 0, 0].map((_, i) => [1.88 * Math.cos(i * 90 * RAD), 1.88 * Math.sin(i * 90 * RAD), .45]), HITAM, [0, 1, 2, 3].map(i => [0, 0, i * 90])); L.add('saluran', `${kotak(.12, .1, 11, .92, 0, 7.5, .02)}`, W1); });
  K.part('rudal', [0, 0, 1.3], { gerak: ['py', 0, 80] });
  K.add('r_menara_tiang', `${gab([-1, 1].map(s => pipa([[s * .3, 2.3, .22], [s * .3, 2.3, 12.5]], .05)))} | add(${gab([-1, 1].map(s => pipa([[s * .3, 3.0, .22], [s * .3, 2.5, 12.5]], .05)))})`, CAT('#8a3f2c')); K.ulang('r_menara_palang', `${kotak(.6, .05, .05)} | add(${kotak(.05, .5, .05, .3, .25, 0)}) | add(${kotak(.05, .5, .05, -.3, .25, 0)})`, deret(.8, 12.3, 20).map(z => [0, 2.3, z]), CAT('#8a3f2c')); K.add('r_menara_lengan', `${kotak(.7, 1.3, .08, 0, 1.75, 12.4)} | add(${kotak(.7, 1.3, .08, 0, 1.75, 6.4)})`, CAT('#8a3f2c')); K.add('r_menara_selang', `${pipa([[0, 2.3, 1.0], [.1, 2.0, 5.8], [.1, 1.1, 6.6], [.2, .92, 6.4]], .05)}`, SELANG); K.part('menara', [0, 2.9, .22], { gerak: ['x', 0, -.35] });
});
/* LANCE M752: P 6,55 × L 2,72 × T 2,72. Ciri: kendaraan rantai pendek turunan M113 berbak terbuka, satu rudal ramping bersirip kecil melintang di atas bak, kabin depan rendah. */
aset('rudal-taktis-rantai-72', { ...RB, nama: 'Kendaraan rantai peluncur rudal 1972', acuan: 'MGM-52 Lance (M752)', tahun: 1972, ukuran: [2.72, 6.9, 2.72] }, K => {
  const h = ZAITUN, cat = CAT(h), cat2 = CAT(gelap(h));
  lambungRantai(K, { cat, cat2, W: 2.69, wr: .38, hw: 1.33, R: .305, roda: [-1.75, -.95, -.15, .65, 1.45], gigi: [-2.45, .72, .25], pemalas: [2.3, .6, .24], gaya: 'cekung', kendur: .1, pitch: .15,
    sisi: [[-2.95, .72], [-3.0, .98], [-2.55, 1.6], [-2.45, 1.66], [2.75, 1.66], [2.8, 1.55], [2.8, .95], [2.6, .72]], lubang: kotak(1.9, 4.4, 1.0, 0, 1.2, 1.75), bawah: [[-2.8, .62], [-2.4, .4], [2.4, .4], [2.75, .7], [2.75, 1.1], [-2.8, 1.1]] });
  DUA.forEach(([s, n]) => { lampuDepan(K, 'lampu' + n, s * .95, -2.72, 1.42, .09, cat2); palkaKecil(K, 'palka' + (s < 0 ? 'd' : 's'), s * .55, -1.75, 1.66, .3, .28, cat2); K.add('pelampung' + n, kotak(.12, 4.4, .55, s * 1.38, .3, 1.3, .03), cat2); }); periskopLuar(K, 'awak', [[-.55, -2.15, 1.65], [.55, -2.15, 1.65]], cat2); K.add('pelat_depan', kotak(2.0, .05, .5, 0, -2.85, 1.3, .01, [-36, 0, 0]), cat2);
  K.add('bak_lantai', kotak(1.86, 4.3, .05, 0, 1.2, 1.28), HITAM); K.add('bangku', gab(DUA.map(([s]) => kotak(.36, 1.6, .1, s * .72, .2, 1.5, .02))), KANVAS_TUA);
  const z = 2.12; telanjang(K, { y1: 3.4, z, L: 6.14, spek: { seg: 26, ruas: [[0, .24, .3, .28, ZAITUN2], [.3, .28, 3.9, .28, ZAITUN2]], hidung: [3.9, .28, 2.24, CAT('#4c523a', .5), 'ogif'], gelang: [[1.4, .05, .28], [3.85, .06, .28]], sirip: [[.05, .75, .3, .4, .45, .27, .035, ZAITUN2]] } });
  K.add('r_peluncur_rel', `${kotak(.34, 4.6, .16, 0, .9, z - .4, .02)} | add(${gab([-1.1, .8, 2.6].map(y => kotak(.6, .1, .24, 0, y, z - .3, .02)))}) | add(${silinder(.08, 1.7, 0, 2.6, z - .46, 'x', 14)})`, cat2); K.part('peluncur', [0, 2.6, z - .46], { gerak: ['x', 0, -1.2] }); K.add('dongkrak_tegak', pipa([[0, .9, 1.3], [0, -.2, z - .5]], .07), KROM);
});
/* PERSHING II: P 15,80 × L 2,50 × T 3,60. Ciri: truk penarik + kereta peluncur dua gandar, rudal dua tingkat hijau tua dengan hidung radar kerucut bersirip kecil, tanpa pelindung. */
aset('rudal-dua-tingkat-83', { ...RB, nama: 'Kereta peluncur rudal dua tingkat 1983', acuan: 'Pershing II (M1003)', tahun: 1983, ukuran: [2.5, 16, 3.6] }, K => {
  const LR = ['#5a4a36', '#2e3529'], { cat, cat2, zr } = gandeng(K, { h: HIJAU_NATO, LR, benih: 2, yd: -7.9, W: 2.45, R: .64, as: [-6.45, -5.0, -2.6, -1.25], yt: -.5, yb: 7.7, asT: [4.9, 6.25], RT: .58, WBT: .4, zt: 1.38, kb: { d: 1.95, z0: 1.05, z1: 2.85, miring: .1, zk: [1.9, 2.55], kacaDepan: [[-1.08, -.04], [.04, 1.08]], gril: [1.5, .5] }, yKopel: -1.9 });
  K.add('geladak', kotak(2.2, 8.4, .1, 0, 3.2, zr + .05, .02), cat2); DUA.forEach(([s, n]) => [.6, 7.2].forEach((y, i) => dongkrak(K, `kaki${i}${n}`, s, s * 1.1, y, 1.4, { cat: cat2, r: .1 }))); K.add('pembangkit', kotak(2.1, 1.0, 1.0, 0, -.95, 1.98, .04), cat); kisi(K, 'pembangkit_kisi', 0, -.95, 2.49, 1.5, .7, 'z', 7, cat2);
  const O = CAT('#56604a', .55); telanjang(K, { y1: 7.6, z: 2.5, L: 10.6, spek: { seg: 28, ruas: [[0, .51, 3.7, .51, O], [3.7, .51, 6.4, .51, O], [6.4, .51, 8.2, .36, CAT('#454d3c', .5)]], hidung: [8.2, .36, 2.4, CAT('#2f332c', .5), 'kerucut', .1], gelang: [[3.65, .08, .51], [6.35, .08, .51], [8.15, .05, .37]], sirip: [[.05, .8, .5, .4, .3, .5, .05, O], [3.75, .5, .3, .25, .15, .5, .04, O], [6.6, .7, .3, .25, .4, .44, .03, O]] } });
  buaian(K, { y0: -.6, y1: 7.4, z: 2.5, R: .53, yp: 7.0, zp: 1.6, cat, cat2, zr, sadel: 4, dongkrakY: 4.0 });
});
/* ATACMS/PrSM: truk peluncur ringan yang sama dengan pod dua rudal besar */
aset('rudal-taktis-pod-23', { ...RB, nama: 'Truk peluncur dua rudal presisi 2023', acuan: 'M142 dengan pod PrSM/ATACMS', tahun: 2023, ukuran: [2.4, 7, 3.2] }, K => himars(K, { h: '#a08f66', isiPod: 'besar' }));

/* ---------- rudal jelajah darat & pantai ---------- */
/* V-1: rel 48 m miring 6°, P 8,32 × rentang 5,37. Ciri: pipa mesin pulsa di atas ekor, sayap lurus persegi, rel panjang berpenyangga beton makin tinggi. */
aset('bom-terbang-rel-44', { ...RJ, nama: 'Bom terbang di rel peluncur 1944', acuan: 'V-1 (Fi 103) di rel Walter', tahun: 1944, ukuran: [5.37, 48.6, 7], halus: 30 }, K => {
  const BT = M('concrete', hex('#9a968a'), .9), RL = CAT('#5c5f58', .6, .3), L = 48, mir = 6 * RAD, zR = y => .95 + (24 - y) * Math.tan(mir);
  K.add('rel', gab(DUA.map(([s]) => `${kotak(.14, L / Math.cos(mir), .42, 0, 0, 0)} | rot(-6,0,0) | move${P(s * .34, 0, zR(0))}`)), RL); K.add('tabung_uap', `${silinder(.17, L / Math.cos(mir), 0, 0, 0, 'y', 18)} | rot(-6,0,0) | move${P(0, 0, zR(0) + .02)}`, BAJA_TUA);
  K.ulang('rel_silang', kotak(.95, .1, .3), deret(-23.5, 23.5, 30).map(y => [0, y, zR(y) - .12]), RL, deret(0, 1, 30).map(() => [-6, 0, 0]));
  deret(-21, 21, 8).forEach((y, i) => { const t = zR(y) - .22; K.add('penyangga' + i, prismaY([[-1.0, 0], [1.0, 0], [.55, t], [-.55, t]], y - .28, y + .28), BT); });
  K.add('landasan', `${prismaZ(rrect(1.9, 3.2, .1, .1, 2), 0, .18)} | move(0,21.5,0)`, BT); K.add('kereta_uap', `${kotak(1.1, 1.5, .7, 1.45, 22.4, .55, .05)} | add(${silinder(.24, 1.3, 1.45, 22.4, 1.1, 'y', 18)}) | add(${pipa([[1.4, 21.7, 1.0], [.7, 21.9, .9], [.1, 22.6, 1.0]], .05)})`, CAT('#6a6d5a'));
  tanggaTegak(K, 'tangga', -1.1, -18, 0, zR(-18), .4, BESI, 'x');
  const yv = 18.5, zv = zR(yv) + .72, B = CAT('#5f6d63', .55), Bw = CAT('#a9b0a6', .55);
  K.letak('r_rudal_', [0, yv, zv], [-6, 0, 0], X => {
    X.add('badan', badan([[-3.6, .02, .02, .02, 0], [-3.45, .12, .12, .12, 0], [-2.6, .33, .33, .33, 0], [-1.4, .42, .42, .42, 0], [.8, .42, .42, .42, 0], [2.4, .3, .3, .3, 0], [3.4, .15, .15, .15, 0]], { seg: 24 }), B); X.add('perut', badan([[-2.6, .3, .02, .3, -.05], [-1.4, .39, .02, .39, -.05], [.8, .39, .02, .39, -.05], [2.4, .27, .02, .27, -.05]], { seg: 20, n: 2 }), Bw);
    X.add('mesin', `${bubutY([[.2, 1.0], [.285, 1.0], [.29, .8], [.26, .2], [.2, -.4], [.19, -2.55], [.15, -2.55], [.16, -.4], [.2, .2]], 0, 1.6, .72, 22)}`, CAT('#474a45', .5, .3)); X.add('mesin_kisi', kotak(.4, .02, .4, 0, .9, .72), HITAM); X.add('tiang_mesin', gab([prismaX([[.75, .35], [1.15, .35], [1.1, .52], [.8, .52]], -.05, .05), prismaX([[2.9, .1], [3.5, .1], [3.45, .56], [3.05, .56]], -.04, .04)]), B);
    DUA.forEach(([s, n]) => { X.add('sayap' + n, sayap(s, [[.3, -.75, 1.1, .02, .13, .02], [2.62, -.7, .98, .02, .12, .02], [2.68, -.6, .8, .02, .1, .02]]), B); X.add('ekor' + n, sayap(s, [[.05, 2.6, .75, .05, .1, 0], [1.02, 2.68, .6, .05, .1, 0]]), B); }); X.add('baling_kecil', kotak(.34, .02, .05, 0, -3.62, 0), HITAM);
  });
  K.part('rudal', [0, yv, zv], { gerak: ['pz', 0, 43] });   // naik bersamaan: py = 0,105 × pz (rel miring 6°)
  K.add('dudukan', kotak(.5, 2.6, .18, 0, yv, zR(yv) + .26, .02) .replace('| move', '| rot(-6,0,0) | move'), RL);
});
/* GLCM: P 17,00 × L 2,50 × T 2,95. Ciri: truk 8×8 berhidung kotak + kereta dengan kotak peluncur lapis baja miring berisi empat tabung rudal jelajah. */
aset('rudal-jelajah-gandeng-83', { ...RJ, nama: 'Kereta peluncur rudal jelajah 1983', acuan: 'BGM-109G GLCM', tahun: 1983, ukuran: [2.5, 17, 2.95] }, K => {
  const LR = ['#5d4c38', '#2d3428'], { cat, cat2, zr } = gandeng(K, { h: HIJAU_NATO, LR, benih: 7, yd: -8.4, W: 2.5, R: .64, as: [-6.95, -5.2, -2.9, -1.4], yt: -.6, yb: 8.4, asT: [5.6, 7.0], RT: .58, WBT: .4, zt: 1.3, kb: { d: 2.0, z0: 1.05, z1: 2.85, miring: .08, zk: [1.9, 2.55], kacaDepan: [[-1.1, -.04], [.04, 1.1]] }, yKopel: -2.1 });
  K.add('geladak', kotak(2.4, 9.6, .12, 0, 3.6, zr + .06, .02), cat2); K.add('pembangkit', `${prismaX([[-1.4, 1.42], [-1.4, 2.4], [-1.2, 2.6], [-.2, 2.6], [-.2, 1.42]], -1.15, 1.15)} | bevel(sharp,.03)`, cat); kisi(K, 'pembangkit_kisi', 0, -.7, 2.61, 1.6, .7, 'z', 7, cat2);
  const kt = `${prismaY([[-1.1, 1.6], [1.1, 1.6], [1.18, 1.75], [1.18, 2.6], [.98, 2.85], [-.98, 2.85], [-1.18, 2.6], [-1.18, 1.75]], .4, 7.4)}`; K.add('r_peluncur_kotak', `${kt} | bevel(sharp,.02)`, cat); loreng(K, 'r_peluncur_kotak', kt, [0, 3.9, 2.22], [1.18, 3.5, .63], LR, { benih: 5, n: 3 });
  K.ulang('r_peluncur_rusuk', kotak(2.42, .1, 1.1, 0, 0, 0, .02), deret(.9, 6.9, 5).map(y => [0, y, 2.18]), cat2); K.ulang('r_peluncur_tutup', bubutY([[0, -.02], [.28, -.02], [.28, .06], [.22, .1], [0, .1]], 0, 0, 0, 20), kisiTitik(4, 1, .56, 1, 0, 2.2).map(([x, z]) => [x, .4, z]), CAT('#3b4136'));
  K.add('r_peluncur_as', silinder(.12, 2.2, 0, 7.0, 1.52, 'x', 16), cat2); K.part('peluncur', [0, 7.0, 1.52], { gerak: ['x', 0, -.79] }); K.add('dongkrak_tegak', gab(DUA.map(([s]) => pipa([[s * .6, 4.2, 1.42], [s * .6, 3.2, 1.62]], .1))), KROM);
  tomahawk(K, 'rudal', -.28, 7.0, 2.2); DUA.forEach(([s, n]) => dongkrak(K, 'kaki' + n, s, s * 1.12, 8.0, 1.35, { cat: cat2, r: .1 }));
});
function tomahawk(K, id, x, y1, z, induk = 'peluncur') { K.letak(`r_${id}_`, [x, y1, z], BARING, rudalTegak({ seg: 20, ruas: [[0, .2, .55, .25, CAT('#6b7068')], [.55, .255, 5.0, .255, CAT('#c4c8c2', .5)]], hidung: [5.0, .255, .75, CAT('#c4c8c2', .5), 'tumpul'], sirip: [[.6, .3, .2, .25, .1, .25, .02, CAT('#c4c8c2', .5)]] })); K.part(id, [x, y1 - 2.8, z], { induk, gerak: ['pz', 0, 60] }); }
/* TYPHON: P 19,50 × L 2,60 × T 4,00. Ciri: truk penarik + kontainer panjang seukuran peti kemas yang menegak, di dalamnya empat sel persegi. */
aset('rudal-jelajah-kontainer-23', { ...RJ, nama: 'Peluncur rudal berbentuk kontainer 2023', acuan: 'Typhon (Mid-Range Capability)', tahun: 2023, ukuran: [2.6, 19.5, 4] }, K => {
  const { cat, cat2, zr } = gandeng(K, { h: '#a39168', yd: -9.7, W: 2.5, R: .62, as: [-8.2, -6.7, -4.3, -2.9], yt: -2.1, yb: 9.6, asT: [6.0, 7.3, 8.6], RT: .52, WBT: .28, gandaT: true, zt: 1.36, kb: { d: 1.9, z0: 1.05, z1: 2.95, miring: .16, gaya: 'lapis', zk: [1.95, 2.6], kacaDepan: [[-1.05, -.1], [.1, 1.05]], gril: [1.3, .3] }, yKopel: -3.5 });
  K.add('geladak', kotak(2.5, 12.6, .12, 0, 3.2, zr + .06, .02), cat2); DUA.forEach(([s, n]) => [1.0, 5.1, 9.2].forEach((y, i) => dongkrak(K, `kaki${i}${n}`, s, s * 1.12, y, 1.4, { cat: cat2, r: .1 })));
  const y0 = -2.4, y1 = 9.3, z0 = 1.55, z1 = 3.98; K.add('r_peluncur_kontainer', kotak(2.44, y1 - y0, z1 - z0, 0, (y0 + y1) / 2, (z0 + z1) / 2, .03), cat); K.ulang('r_peluncur_gelombang', kotak(2.49, .14, z1 - z0 - .3, 0, 0, 0, .02), deret(y0 + .35, y1 - .35, 26).map(y => [0, y, (z0 + z1) / 2]), cat);
  K.ulang('r_peluncur_pojok', kotak(.2, .2, .2, 0, 0, 0, .02), [y0 + .1, y1 - .1].flatMap(y => DUA.flatMap(([s]) => [z0 + .1, z1 - .1].map(z => [s * 1.15, y, z]))), cat2); K.ulang('r_peluncur_sel', `${kotak(.92, .08, .92, 0, 0, 0, .04)} | add(${kotak(.7, .06, .7, 0, -.04, 0, .03)})`, kisiTitik(2, 2, 1.08, 1.08, 0, 2.76).map(([x, z]) => [x, y0 - .02, z]), CAT('#5b5a4c'));
  K.add('r_peluncur_as', silinder(.13, 2.3, 0, 8.9, 1.5, 'x', 16), cat2); K.part('peluncur', [0, 8.9, 1.5], { gerak: TEGAK }); K.add('dongkrak_tegak', gab(DUA.map(([s]) => pipa([[s * .7, 5.6, 1.45], [s * .7, 4.2, 1.6]], .11))), KROM); tomahawk(K, 'rudal', -.54, 4.3, 3.3);
});
/* DARK EAGLE: P 18,50 × L 2,60 × T 3,90. Ciri: truk penarik + kereta dengan dua tabung bundar besar berdampingan (Ø ±1,1 m) di atas rangka penegak. */
aset('rudal-hipersonik-kembar-25', { ...RB, nama: 'Kereta peluncur dua rudal hipersonik 2025', acuan: 'Dark Eagle (LRHW)', tahun: 2025, ukuran: [2.6, 18.6, 3.6] }, K => {
  const { cat, cat2, zr } = gandeng(K, { h: '#6a7253', yd: -9.3, W: 2.55, R: .62, as: [-7.8, -6.3, -3.9, -2.5], yt: -1.7, yb: 9.2, asT: [5.4, 6.7, 8.0], RT: .52, WBT: .28, gandaT: true, zt: 1.36, kb: { d: 1.9, z0: 1.05, z1: 2.95, miring: .16, gaya: 'lapis', zk: [1.95, 2.6], kacaDepan: [[-1.05, -.1], [.1, 1.05]], gril: [1.3, .3] }, yKopel: -3.1 });
  K.add('geladak', kotak(2.5, 12.0, .12, 0, 3.0, zr + .06, .02), cat2); K.add('pembangkit', kotak(2.3, .9, .95, 0, -2.4, 1.95, .04), cat); kisi(K, 'pembangkit_kisi', 0, -2.4, 2.43, 1.7, .6, 'z', 6, cat2); DUA.forEach(([s, n]) => [.9, 8.8].forEach((y, i) => dongkrak(K, `kaki${i}${n}`, s, s * 1.15, y, 1.4, { cat: cat2, r: .1 })));
  const spek = { seg: 26, ruas: [[0, .44, 6.2, .44, CAT('#c9cbc2', .5)], [6.2, .44, 6.8, .36, HITAM]], hidung: [6.8, .36, 2.3, CAT('#4a4f45', .5), 'kerucut', .1], gelang: [[3.4, .07, .44, HITAM]] };
  kapsul(K, { x: -.62, y0: -1.7, y1: 8.7, z: 2.75, R: .56, cat, catTutup: CAT('#3c4036'), kepala: 'datar', gelang: 8, spek, Lr: 9.1 }); kapsul(K, { x: .62, y0: -1.7, y1: 8.7, z: 2.75, R: .56, cat, catTutup: CAT('#3c4036'), kepala: 'datar', gelang: 8, spek, Lr: 9.1, id: 'rudalb', idTutup: 'tutupb', n: 'tabungb' });
  K.add('r_peluncur_rangka', `${gab(DUA.map(([s]) => kotak(.16, 9.4, .3, s * .62, 3.7, 1.95, .02)))} | add(${gab([-.8, 2.0, 5.0, 8.0].map(y => kotak(2.36, .16, .5, 0, y, 2.1, .02)))}) | add(${silinder(.12, 2.1, 0, 8.6, 1.6, 'x', 16)})`, cat2); K.part('peluncur', [0, 8.6, 1.6], { gerak: TEGAK }); K.add('dongkrak_tegak', gab(DUA.map(([s]) => pipa([[s * .3, 5.2, 1.45], [s * .3, 3.9, 1.85]], .1))), KROM);
});
/* BRAHMOS: P 13,00 × L 2,60 × T 3,60. Ciri: truk Tatra delapan roda, tiga tabung bundar (dua bawah satu atas) berkepala kerucut tumpul dengan rangka penegak. */
aset('rudal-jelajah-supersonik-07', { ...RJ, nama: 'Truk peluncur rudal jelajah supersonik', acuan: 'BrahMos darat (Tatra)', tahun: 2007, ukuran: [2.65, 13, 3.75] }, K => {
  const LR = ['#74603c'], { cat, cat2, zr } = tel(K, { h: '#64683e', LR, yd: -6.4, yb: 6.2, W: 2.6, R: .64, WB: .42, as: [-4.95, -3.3, 2.9, 4.4], kabin: 'datar', benih: 4, kb: { d: 1.9, z0: 1.1, z1: 2.95, miring: .06, zk: [1.95, 2.62], kacaDepan: [[-1.15, -.4], [-.35, .35], [.4, 1.15]] }, loker: [[-1.9, 1.7, 4]], kaki: [5.6, -2.2] });
  K.add('gardu', kotak(2.4, 1.0, 1.3, 0, -3.85, 1.95, .05), cat); kisi(K, 'gardu_kisi', 0, -3.85, 2.61, 1.7, .6, 'z', 6, cat2);
  const spek = { seg: 24, ruas: [[0, .33, 6.4, .33, CAT('#c7c9c0', .5)], [6.4, .33, 7.6, .27, CAT('#8a2f26', .5)]], hidung: [7.6, .27, .9, HITAM, 'kerucut', .1], sirip: [[.5, .6, .35, .2, .2, .33, .03, HITAM], [3.4, 1.2, .5, .28, .6, .33, .03, HITAM]] };
  [[-.52, 2.12, 'rudal', 'tutup', 'tabung'], [.52, 2.12, 'rudalb', 'tutupb', 'tabungb'], [0, 3.05, 'rudalc', 'tutupc', 'tabungc']].forEach(([x, z, id, it, n], i) => kapsul(K, { x, y0: -2.75, y1: 6.15, z, R: .44, cat, LR, benih: 2 + i, catTutup: cat2, kepala: 'kerucut', panjangKepala: .4, gelang: 6, spek, Lr: 8.4, id, idTutup: it, n, seg: 22 }));
  K.add('r_peluncur_rangka', `${gab([-1.5, 1.0, 3.4, 5.6].map(y => kotak(2.1, .14, 1.5, 0, y, 2.5, .02)))} | add(${gab(DUA.map(([s]) => kotak(.12, 7.8, .18, s * .52, 2.0, 1.6, .02)))}) | add(${silinder(.1, 2.1, 0, 5.7, 1.5, 'x', 16)})`, cat2); K.part('peluncur', [0, 5.7, 1.5], { gerak: TEGAK }); K.add('dongkrak_tegak', gab(DUA.map(([s]) => pipa([[s * .2, 3.4, 1.2], [s * .2, 2.2, 1.6]], .08))), KROM);
});
/* NEPTUNE: P 10,40 × L 2,55 × T 3,65. Ciri: truk Tatra modern delapan roda berkabin lapis baja, empat kotak tabung bersusun 2×2 miring ke belakang. */
aset('rudal-pantai-kotak-21', { ...RJ, nama: 'Truk peluncur rudal antikapal 2021', acuan: 'R-360 Neptune', tahun: 2021, ukuran: [2.55, 10.4, 3.65] }, K => {
  const { cat, cat2, zr } = tel(K, { h: '#5f6b51', yd: -5.15, yb: 5.05, W: 2.55, R: .63, WB: .42, as: [-3.75, -2.1, 2.3, 3.75], kabin: 'datar', kb: { d: 2.6, z0: 1.05, z1: 2.8, miring: .3, gaya: 'lapis', kabinBelakang: true, pintuAkhir: .5, zk: [1.95, 2.5], kacaDepan: [[-1.08, -.1], [.1, 1.08]], gril: [1.4, .28], lampuKotak: true }, loker: [[-1.05, 1.2, 2]], kaki: [4.75, -1.3] });
  dudukanPeluncur(K, { yT: 2.5, zT: zr + .1, yp: 4.0, zp: 1.9, w: 1.7, R0: .95, cat, cat2, naik: -.75 });
  kisiTitik(2, 2, 1.0, .84, 0, 2.82).forEach(([x, z], i) => { K.add('r_peluncur_kotak' + i, kotak(.9, 5.9, .74, x, 1.55, z, .04), cat); K.add('r_peluncur_muka' + i, `${kotak(.8, .08, .64, x, -1.42, z, .05)} | add(${kotak(.5, .05, .36, x, -1.47, z, .03)})`, CAT('#424a3d')); K.add('r_peluncur_ekor' + i, kotak(.7, .06, .55, x, 4.52, z, .04), HITAM); });
  K.ulang('r_peluncur_rusuk', kotak(2.0, .1, 1.7, 0, 0, 0, .02), [-1.0, .7, 2.4, 4.0].map(y => [0, y, 2.82]), cat2); K.add('r_peluncur_alas', kotak(1.6, 4.6, .14, 0, 2.0, 2.3 - .32, .02), cat2); roketSiap(K, 'rudal', -.5, -1.4, 2.4, .19, 5.2, { bahan: CAT('#c4c8c2', .5), jenis: 'tumpul' });
});
/* NMESIS/NSM: P 6,10 × L 2,50 × T 2,70. Ciri: sasis mobil taktis TANPA kabin sopir (dikendalikan jauh), dua kotak rudal antikapal di belakang, tiang kamera & sensor di depan. */
aset('rudal-pantai-nirawak-22', { ...RJ, nama: 'Kendaraan nirawak peluncur rudal pantai', acuan: 'NSM di NMESIS (ROGUE-Fires)', tahun: 2022, ukuran: [2.5, 6.1, 2.7] }, K => {
  const h = '#a19168', cat = CAT(h), cat2 = CAT(gelap(h)), R = .56;
  sasis(K, { cat, cat2, yd: -3.0, yb: 2.95, W: 2.45, R, WB: .4, as: [-1.9, 1.75], zr: 1.0, spat: 0 });
  K.add('hidung', `${prismaX([[-2.95, .75], [-3.0, 1.1], [-2.85, 1.35], [-1.1, 1.55], [-.7, 1.55], [-.7, .8]], -.78, .78)} | bevel(sharp,.05)`, cat); kisi(K, 'gril', 0, -3.0, 1.05, 1.0, .3, 'y', 5, cat2); kisi(K, 'kap_kisi', 0, -1.7, 1.51, .9, .7, 'z', 7, cat2);
  DUA.forEach(([s, n]) => { K.add('spat_depan' + n, `${prismaX(cr([[-2.8, 1.0], [-2.75, 1.32], [-2.4, 1.42], [-1.4, 1.42], [-1.1, 1.25], [-1.0, .95], [-1.2, 1.0], [-1.5, 1.28], [-2.3, 1.28], [-2.6, 1.0]], 2, true), s * 1.0 - .23, s * 1.0 + .23)}`, cat); K.add('spat_belakang' + n, prismaX(pita([[.9, .9], [1.05, 1.3], [2.45, 1.3], [2.6, .9]], .04), s * 1.0 - .23, s * 1.0 + .23), cat); lampuDepan(K, 'lampu' + n, s * .98, -2.85, 1.15, .09, cat2, false); K.add('tangga' + n, kotak(.24, 1.5, .06, s * 1.08, -.1, .62, .01), cat2); });
  K.add('badan', kotak(2.0, 3.6, .3, 0, 1.1, 1.18, .04), cat); K.add('bemper', kotak(1.9, .16, .3, 0, -3.06, .75, .04), cat2); K.add('sensor', `${silinder(.05, .9, 0, -1.0, 1.95, 'z', 12)} | add(${kotak(.8, .16, .1, 0, -1.0, 2.2, .02)}) | add(${bola(.13, .13, .13, 0, -1.0, 2.45)}) | add(${kotak(.18, .14, .16, -.34, -1.02, 2.3, .02)}) | add(${kotak(.18, .14, .16, .34, -1.02, 2.3, .02)})`, HITAM); K.ulang('sensor_kaca', silinder(.05, .02, 0, 0, 0, 'y', 14), [[-.34, -1.1, 2.3], [.34, -1.1, 2.3]], KACA);
  DUA.forEach(([s, n]) => { K.add('r_peluncur_kotak' + n, `${kotak(.86, 4.05, .82, s * .5, .85, 2.18, .05)}`, cat); K.add('r_peluncur_muka' + n, `${kotak(.76, .06, .72, s * .5, -1.2, 2.18, .06)} | add(${kotak(.5, .05, .46, s * .5, -1.24, 2.18, .04)})`, cat2); K.add('r_peluncur_ekor' + n, kotak(.7, .06, .66, s * .5, 2.9, 2.18, .05), HITAM); });
  K.ulang('r_peluncur_pita', kotak(1.94, .09, .92, 0, 0, 0, .02), [-.6, .85, 2.3].map(y => [0, y, 2.18]), cat2); K.add('r_peluncur_alas', kotak(1.5, 3.2, .14, 0, 1.0, 1.68, .02), cat2); K.add('dudukan', gab(DUA.map(([s]) => prismaX([[1.6, 1.3], [2.5, 1.3], [2.3, 1.66], [1.9, 1.66]], s * .82 - .05, s * .82 + .05))), cat); K.part('peluncur', [0, 2.1, 1.6], { gerak: ['x', 0, -.7] }); K.add('dongkrak_tegak', pipa([[0, .5, 1.35], [0, -.2, 1.62]], .07), KROM);
  roketSiap(K, 'rudal', .5, -1.2, 2.18, .17, 3.6, { bahan: CAT('#8d979b', .5), jenis: 'kerucut', hidung: CAT('#5f676b') });
});
/* BASTION-P: P 12,00 × L 3,07 × T 3,40. Ciri: truk delapan roda, atap belakang terbuka memperlihatkan dua tabung bundar panjang yang ditegakkan lurus. BAL: delapan tabung pendek 2×4 mendongak. */
const pantaiRusia = (K, bal) => {
  const { cat, cat2, zr } = tel(K, { h: bal ? '#59664c' : '#526049', yd: -6.1, yb: 6.0, as: [-3.9, -1.7, 2.1, 4.3], kabin: 'rendah', kb: { d: 2.45, z0: 1.15, z1: 2.9, kemiringan: .5 }, loker: [[-.55, 1.05, 2]], kaki: [5.6, 3.2] });
  K.add('ruang', kotak(2.95, 1.2, 1.6, 0, -2.95, 2.15, .05), cat); kisi(K, 'ruang_kisi', 0, -2.95, 2.96, 2.0, .8, 'z', 8, cat2); DUA.forEach(([s, n]) => { K.add('ruang_pintu' + n, kotak(.03, .8, 1.3, s * 1.48, -2.95, 2.12, .01), cat2); K.add('ruang_gagang' + n, kotak(.05, .14, .03, s * 1.5, -2.7, 2.1), HITAM); });
  if (!bal) {
    DUA.forEach(([s, n]) => { K.add('dinding' + n, `${kotak(.1, 8.2, 1.2, s * 1.42, 1.85, 2.05, .02)}`, cat); K.ulang('dinding_rusuk' + n, kotak(.05, .08, 1.1), deret(-1.8, 5.6, 7).map(y => [s * 1.49, y, 2.05]), cat2); });
    const spek = { seg: 24, ruas: [[0, .33, 6.4, .33, CAT('#8c9391', .5)], [6.4, .33, 7.4, .28, CAT('#8c9391', .5)]], hidung: [7.4, .28, .95, HITAM, 'kerucut', .12], sirip: [[.4, .6, .35, .18, .2, .33, .03, HITAM], [3.2, 1.3, .5, .26, .6, .33, .03, HITAM]] };
    kapsul(K, { x: -.6, y0: -2.2, y1: 6.2, z: 2.62, R: .4, cat, catTutup: CAT('#3d463a'), gelang: 7, spek, Lr: 8.2, panjangKepala: .3, seg: 24 }); kapsul(K, { x: .6, y0: -2.2, y1: 6.2, z: 2.62, R: .4, cat, catTutup: CAT('#3d463a'), gelang: 7, spek, Lr: 8.2, panjangKepala: .3, id: 'rudalb', idTutup: 'tutupb', n: 'tabungb', seg: 24 });
    K.add('r_peluncur_rangka', `${gab([-1.0, 2.0, 5.0].map(y => kotak(2.1, .16, .5, 0, y, 2.4, .02)))} | add(${gab(DUA.map(([s]) => kotak(.14, 7.2, .2, s * .6, 2.3, 2.12, .02)))}) | add(${silinder(.11, 2.2, 0, 5.6, 1.98, 'x', 16)})`, cat2); K.add('engsel_dudukan', gab(DUA.map(([s]) => prismaX([[5.2, zr], [5.95, zr], [5.78, 2.12], [5.42, 2.12]], s * 1.05 - .05, s * 1.05 + .05))), cat); K.part('peluncur', [0, 5.6, 1.98], { gerak: TEGAK }); K.add('dongkrak_tegak', pipa([[0, 3.4, 1.4], [0, 2.2, 2.05]], .1), KROM);
  } else {
    dudukanPeluncur(K, { yT: 2.3, zT: zr + .1, yp: 4.1, zp: 1.9, w: 2.2, R0: 1.1, cat, cat2, naik: -.62 });
    const T = kisiTitik(4, 2, .66, .72, 0, 2.85); T.forEach(([x, z], i) => { K.add('r_peluncur_tabung' + i, bubutY([[0, -5.2], [.26, -5.2], [.3, -5.0], [.3, -.05], [.33, -.05], [.33, .03], [.26, .08], [0, .1]], x, -1.6, z, 22), cat); }); K.ulang('r_peluncur_gelang', `revolve(${pts2([[.29, -.04], [.335, -.04], [.335, .04], [.29, .04]])}, segs=22) | rot(90,0,0)`, T.flatMap(([x, z]) => [-.8, .8, 2.6].map(y => [x, y, z])), cat2);
    K.ulang('r_peluncur_pelat', kotak(2.75, .1, 1.45, 0, 0, 0, .02), [-1.1, 1.0, 3.1].map(y => [0, y, 2.85]), cat2); K.add('r_peluncur_alas', kotak(2.1, 4.6, .16, 0, 1.6, 2.1, .02), cat2); roketSiap(K, 'rudal', T[4][0], -1.6, T[4][1], .21, 4.6, { bahan: CAT('#8c9391', .5), jenis: 'tumpul' });
  }
};
aset('rudal-pantai-tabung-kembar-10', { ...RJ, nama: 'Truk peluncur rudal pantai supersonik', acuan: 'K-300P Bastion-P', tahun: 2010, ukuran: [3.07, 12.3, 3.1] }, K => pantaiRusia(K, false));
aset('rudal-pantai-delapan-tabung-08', { ...RJ, nama: 'Truk peluncur delapan rudal pantai', acuan: '3K60 Bal', tahun: 2008, ukuran: [3.07, 12.2, 3.55] }, K => pantaiRusia(K, true));

/* ---------- PEACEKEEPER di gerbong ---------- P 26,60 × L 3,15 × T 5,20. Ciri: gerbong barang biasa bersisi rata bergelombang, delapan gandar, atap terbelah dua, tabung rudal menegak dari dalam. */
aset('rudal-antarbenua-gerbong-86', { ...RB, nama: 'Gerbong peluncur rudal antarbenua', acuan: 'Peacekeeper Rail Garrison (rancangan)', tahun: 1986, ukuran: [3.15, 26.6, 5.2] }, K => {
  const cat = CAT('#7a3f33'), cat2 = CAT('#4b2b25'), G = CAT('#8d948f'), y0 = -13, y1 = 13, z0 = 1.25, z1 = 4.85;
  K.add('rangka', `${kotak(2.9, 26, .28, 0, 0, z0 - .12, .02)} | add(${kotak(.7, 26.4, .4, 0, 0, z0 - .3, .02)})`, cat2);
  K.add('badan', `${kotak(3.05, 26, z1 - z0, 0, 0, (z0 + z1) / 2, .02)} | cut(${kotak(2.86, 25.8, 6, 0, 0, z0 + .08 + 3)})`, cat);
  DUA.forEach(([s, n]) => { K.ulang('rusuk' + n, kotak(.06, .12, z1 - z0 - .2), deret(y0 + .3, y1 - .3, 28).map(y => [s * 1.53, y, (z0 + z1) / 2]), cat); K.add('pintu' + n, `${kotak(.05, 2.2, 2.7, s * 1.57, 0, z0 + 1.6, .02)} | add(${kotak(.06, 4.6, .08, s * 1.58, .8, z0 + 3.0)})`, cat2);
    K.add(`r_atap${n}_daun`, `${prismaY([[0, 0], [s * 1.56, -.32], [s * 1.56, -.38], [0, -.06]], y0, y1)} | move(0,0,5.2)`, cat2); K.ulang(`r_atap${n}_rusuk`, prismaY([[.02, .04], [1.56, -.28], [1.56, -.34], [.02, -.02]].map(([a, b]) => [s * a, b]), -.05, .05), deret(y0 + .6, y1 - .6, 16).map(y => [0, y, 5.2]), cat); K.part('atap' + n, [s * 1.56, 0, 4.86], { gerak: ['z', 0, -s * 1.9] }); });
  [-9.8, 9.8].forEach((yc, b) => { [-1.8, -.6, .6, 1.8].forEach((d, i) => { K.ulang(`w${b * 4 + i}x_roda`, `${bubut([[0, -.07], [.46, -.07], [.46, .05], [.51, .05], [.51, .08], [0, .08]], 26)} | rot(0,90,0)`, [[.72, yc + d, .51], [-.72, yc + d, .51]], BAJA_TUA, [NOL, [0, 0, 180]]); K.add(`w${b * 4 + i}x_as`, silinder(.08, 2.0, 0, yc + d, .51, 'x', 12), BESI); }); DUA.forEach(([s, n]) => { K.add(`bogi${b}${n}`, `${prismaX([[yc - 2.35, .62], [yc - 2.1, .4], [yc + 2.1, .4], [yc + 2.35, .62], [yc + 2.1, .8], [yc - 2.1, .8]], s * .98 - .07, s * .98 + .07)}`, cat2); K.ulang(`pegas${b}${n}`, silinder(.1, .22, 0, 0, 0, 'z', 10), [-1.2, 0, 1.2].map(d => [s * .98, yc + d, .88]), BESI); }); K.add('bantalan' + b, kotak(2.0, 1.0, .2, 0, yc, .88, .03), cat2); });
  [-1, 1].forEach((e, i) => K.add('kopel' + i, `${kotak(.2, .7, .22, 0, e * 13.35, .95, .04)} | add(${kotak(.34, .2, .34, 0, e * 13.65, .95, .05)})`, BAJA_TUA)); tanggaTegak(K, 'tangga', 1.2, 13.04, 1.2, 4.7, .4, BESI);
  const z = 2.95, spek = { seg: 28, ruas: [[0, 1.0, 9, 1.0, PUTIH], [9, 1.0, 17, 1.0, PUTIH]], hidung: [17, 1.0, 4.4, CAT('#5a5f58', .5), 'ogif'], gelang: [[8.4, .12, 1.0, HITAM], [14, .12, 1.0, HITAM], [17, .1, 1.0, HITAM]] };
  kapsul(K, { y0: -11.6, y1: 11.9, z, R: 1.14, cat: G, catTutup: G, kepala: 'kubah', panjangKepala: .7, gelang: 12, spek, Lr: 21.6 }); buaian(K, { y0: -7, y1: 11.8, z, R: 1.15, yp: 11.9, zp: 1.72, cat: cat2, cat2, zr: z0 + .06, sadel: 6, x: .7, dongkrakY: 7.2 });
});

/* ---------- SILO ---------- diorama potongan: tanah + tabung beton terbelah di depan (−y), dasar silo di z = 0, permukaan tanah di z = H. */
function silo(K, { H, Ri, t, W, tanahT = 2.2, spek, Lr, zRudal, tutup }) {
  const BT = M('concrete', hex('#a7a398'), .9), BT2 = M('concrete', hex('#88857b'), .9), TN = M('ground', hex('#7b6243'), 1), RUMPUT = M('ground', hex('#7d7a4c'), 1), Ro = Ri + t;
  const baji = (z0, z1, k = 1) => prismaZ([[0, .3], [-W * k, -W * k - .1], [W * k, -W * k - .1]], z0, z1);   // potongan 90° menghadap depan
  K.add('dinding', `${bubut([[0, 0], [Ro, 0], [Ro, H - .02], [Ri, H - .02], [Ri, .5], [0, .5]], 40)} | cut(${baji(.5, H + 1)})`, BT);
  K.ulang('dinding_sambungan', `${bubut([[Ro - .02, -.06], [Ro + .05, -.06], [Ro + .05, .06], [Ro - .02, .06], [Ro - .02, -.06]], 40)} | cut(${baji(-1, 1)})`, deret(H * .14, H * .82, 6).map(z => [0, 0, z]), BT2);
  K.add('tanah', `${kotak(W, W, tanahT, 0, 0, H - tanahT / 2 - .12, .02)} | cut(${silinder(Ro - .05, tanahT + 2, 0, 0, H - tanahT / 2, 'z', 40)}) | cut(${baji(H - tanahT - 1, H + 1)})`, TN);
  K.add('rumput', `${kotak(W, W, .1, 0, 0, H - .07)} | cut(${silinder(Ro - .05, 3, 0, 0, H, 'z', 40)}) | cut(${baji(H - 2, H + 1)})`, RUMPUT);
  K.ulang('batu_tanah', 'icosphere(.22, subdiv=1) | scale(1.3,1,.7)', deret(0, 13, 14).map(i => [(i % 2 ? 1 : -1) * (W / 2 - .02), -W * .3 + ((i * 2.37) % (W * .75)), H - .5 - ((i * .53) % (tanahT - .8))]), BT2, deret(0, 13, 14).map(i => [i * 40, i * 25, 0]));
  // lapisan baja dalam, pipa & kabel, cincin penahan rudal, dudukan bawah
  K.ulang('pipa_dinding', silinder(.07, H * .86, 0, 0, 0, 'z', 10), [50, 62, 118, 130].map(a => [(Ri - .1) * Math.cos(a * RAD), (Ri - .1) * Math.sin(a * RAD), H * .47]), BAJA_TUA); K.ulang('kabel_dinding', silinder(.035, H * .86, 0, 0, 0, 'z', 8), [86, 90, 94, 98].map(a => [(Ri - .06) * Math.cos(a * RAD), (Ri - .06) * Math.sin(a * RAD), H * .47]), MERAH);
  K.ulang('lampu', kotak(.3, .08, .12, 0, 0, 0, .02), deret(H * .12, H * .88, 6).flatMap(z => [28, 152].map(a => [(Ri - .08) * Math.cos(a * RAD), (Ri - .08) * Math.sin(a * RAD), z])), LAMPU, deret(1, 6, 6).flatMap(() => [[0, 0, -62], [0, 0, 62]]));
  K.add('dudukan', `${bubut([[Ri * .4, .5], [Ri * .72, .5], [Ri * .62, zRudal - .1], [Ri * .62, zRudal], [Ri * .4, zRudal]], 28)}`, BAJA_TUA); K.add('pembelok', bubut([[0, .5], [Ri * .38, .5], [.1, zRudal - .5], [0, zRudal - .5]], 20), BESI);
  K.letak('r_rudal_', [0, 0, zRudal], NOL, rudalTegak(spek)); K.part('rudal', [0, 0, zRudal], { gerak: ['py', 0, 90] }); tutup({ BT, BT2, Ro, baji });
}
/* SATAN II: silo dalam 39 m, Ø 5,9 m; rudal P 35,3 Ø 3,0. Ciri: tutup bundar tebal berengsel, rudal bertabung gelap berkepala tumpul berpita. */
aset('rudal-silo-raksasa-22', { ...RB, nama: 'Silo rudal antarbenua raksasa', acuan: 'RS-28 Sarmat (Satan II)', tahun: 2022, ukuran: [13, 13, 40.8], halus: 30 }, K => silo(K, { H: 39.4, Ri: 2.95, t: 1.0, W: 13, zRudal: 2.0, Lr: 35.3,
  spek: { seg: 34, ruas: [[0, 1.5, 17, 1.5, CAT('#3f4a44', .5)], [17, 1.5, 27, 1.5, CAT('#4a564e', .5)], [27, 1.5, 28, 1.42, HITAM]], hidung: [28, 1.42, 7.3, CAT('#c9ccc4', .5), 'ogif'], gelang: [[1.2, .3, 1.5, PUTIH], [9, .14, 1.5, PUTIH], [16.8, .3, 1.5, PUTIH], [26.4, .2, 1.5, PUTIH], [31, .1, 1.36, HITAM]], nosel: [[-.62, -.62, .42, .7], [.62, -.62, .42, .7], [-.62, .62, .42, .7], [.62, .62, .42, .7]] },
  tutup: ({ BT, Ro }) => {
    K.add('r_tutup_kubah', `${bubut([[0, 39.42], [3.6, 39.42], [3.75, 39.55], [3.75, 40.1], [3.3, 40.5], [0, 40.62]], 44)}`, CAT('#66705f')); K.ulang('r_tutup_baut', silinder(.09, .1, 0, 0, 0, 'z', 6), lingkar(18, 3.52, (a, b) => [a, b, 40.32]), BESI); [6, 13, 20, 27, 34].forEach((z, i) => K.berdiri(i % 2 ? 2.4 : -2.4, .35, z + .06, 'teknisi', i % 2 ? -Math.PI / 2 : Math.PI / 2)); K.D.titik.kamera = [[3.2, 22.2, 5.5, 0, 20.4, -1], [-1.9, 21.7, -1.3, 1.6, 20.6, -1.9], [0, 38, 5, 0, 20, -1.5]]; K.add('r_tutup_rusuk', gab([-1.6, 0, 1.6].map(x => kotak(.24, 5.2, .2, x, .2, 40.6, .04))), CAT('#59624f')); K.add('r_tutup_engsel', gab([-1.6, 1.6].map(x => kotak(.5, 1.6, .5, x, 3.9, 39.95, .05))), CAT('#59624f'));
    K.add('engsel_dudukan', `${gab([-2.2, -1.0, 1.0, 2.2].map(x => prismaX([[3.9, 39.3], [5.1, 39.3], [4.8, 40.2], [4.2, 40.2]], x - .12, x + .12)))} | add(${silinder(.16, 5.0, 0, 4.5, 39.95, 'x', 16)})`, BESI); K.add('dongkrak_tutup', gab(DUA.map(([s]) => pipa([[s * 3.0, 5.4, 39.3], [s * 2.6, 3.4, 40.0]], .13))), KROM); K.part('tutup', [0, 4.5, 39.95], { gerak: ['x', 0, -1.9] });
    K.ulang('patok', silinder(.08, 1.1, 0, 0, 0, 'z', 8), [[-6, 6], [6, 6], [-6, 0], [6, 0]].map(([x, y]) => [x, y, 39.8]), KUNING); K.add('kotak_ventilasi', `${kotak(1.1, 1.1, 1.0, -4.9, 4.6, 39.8, .05)} | add(${kotak(1.3, 1.3, .12, -4.9, 4.6, 40.35, .04)})`, BT);
  } }));
/* MINUTEMAN III: silo dalam 24,4 m, Ø 3,66 m; rudal P 18,2 Ø 1,67. Ciri: tutup beton segi enam 110 ton yang bergeser di rel, rudal putih-hijau tiga tingkat mengecil bertahap. */
aset('rudal-silo-tiga-tingkat-70', { ...RB, nama: 'Silo rudal antarbenua tiga tingkat', acuan: 'LGM-30G Minuteman III', tahun: 1970, ukuran: [11, 11, 25.8], halus: 30 }, K => silo(K, { H: 24.4, Ri: 1.83, t: .75, W: 11, zRudal: 3.2, Lr: 18.2,
  spek: { seg: 30, ruas: [[0, .835, 7.5, .835, CAT('#6f7a5e', .55)], [7.5, .835, 8.3, .66, CAT('#c9ccc4', .5)], [8.3, .66, 11.6, .66, CAT('#c9ccc4', .5)], [11.6, .66, 15.2, .66, CAT('#8a9474', .55)]], hidung: [15.2, .66, 3.0, CAT('#3a3f3b', .5), 'kerucut', .12], gelang: [[.8, .1, .835, HITAM], [7.3, .16, .835, HITAM], [11.5, .14, .66, HITAM], [15.1, .1, .66, PUTIH]], nosel: [[-.34, -.34, .24, .5], [.34, -.34, .24, .5], [-.34, .34, .24, .5], [.34, .34, .24, .5]] },
  tutup: ({ BT, BT2 }) => {
    K.add('r_tutup_pelat', `${prismaZ([[-2.4, -1.4], [-1.4, -2.4], [1.4, -2.4], [2.4, -1.4], [2.4, 1.6], [1.6, 2.4], [-1.6, 2.4], [-2.4, 1.6]], 24.5, 25.55)} | bevel(sharp,.05)`, BT); K.add('r_tutup_bingkai', `${prismaZ([[-2.46, -1.42], [-1.42, -2.46], [1.42, -2.46], [2.46, -1.42], [2.46, 1.62], [1.62, 2.46], [-1.62, 2.46], [-2.46, 1.62]], 24.46, 24.72)}`, BAJA_TUA); K.ulang('r_tutup_kait', `torus(.12,.035,segs=14,rings=6) | rot(90,0,0)`, [[-1.4, -1.2], [1.4, -1.2], [-1.4, 1.4], [1.4, 1.4]].map(([x, y]) => [x, y, 25.62]), BESI); K.part('tutup', [0, 0, 24.5], { gerak: ['pz', 0, -5.4] });
    K.add('rel_tutup', gab(DUA.map(([s]) => kotak(.2, 5.2, .16, s * 1.5, 2.75, 24.42, .02))), BESI); K.add('bantalan_tutup', kotak(4.4, .5, .5, 0, 5.15, 24.5, .04), BT2); K.add('pintu_teknisi', `${bubut([[0, 0], [.62, 0], [.62, .35], [.5, .45], [0, .45]], 22)} | move(-3.9,3.6,24.3)`, CAT('#66705f'));
    K.ulang('tiang_sensor', `${silinder(.05, 1.4, 0, 0, .7, 'z', 8)} | add(${bubut([[0, 1.4], [.2, 1.4], [.12, 1.65], [0, 1.65]], 14)})`, [[-4.6, -4.4, 24.3], [4.6, -4.4, 24.3], [4.6, 4.6, 24.3]], PUTIH);
  } }));

/* ---------- DF-5 ---------- T 32,60 Ø 3,35 m. Ciri: roket cair dua tingkat putih polos berdiri di meja peluncur, sirip kecil di pangkal, kepala perang tumpul lebih kecil, menara layan kisi merah. */
aset('rudal-antarbenua-tegak-81', { ...RB, nama: 'Rudal antarbenua berdiri di menara layan', acuan: 'DF-5', tahun: 1981, ukuran: [10, 12.5, 35.5], halus: 30 }, K => {
  const BT = M('concrete', hex('#a09c90'), .9), MR = CAT('#8f3d2e', .6), z0 = 2.4;
  K.add('alas', `${kotak(10, 12.5, .5, 0, 1.2, .25, .05)} | cut(${kotak(2.2, 7, .3, 0, -3.2, .45)})`, BT); K.add('meja', `${bubut([[1.1, 1.7], [2.0, 1.7], [2.05, 1.8], [2.05, 2.15], [1.1, 2.15]], 32)} | add(${gab(lingkar(6, 1.85, (a, b) => silinder(.16, 1.4, a, b, 1.1, 'z', 12)))})`, KUNING); K.add('pembelok', prismaX([[-1.6, .5], [1.5, .5], [1.5, 1.5]], -1.2, 1.2), BAJA_TUA);
  K.letak('r_rudal_', [0, 0, z0 - .25], NOL, rudalTegak({ seg: 36, ruas: [[.25, 1.675, 20.0, 1.675, PUTIH], [20.0, 1.675, 21.4, 1.675, CAT('#3a3f3b')], [21.4, 1.675, 28.6, 1.675, PUTIH], [28.6, 1.675, 29.4, 1.05, PUTIH]], hidung: [29.4, 1.05, 3.4, CAT('#6b7560', .5), 'kerucut', .2], gelang: [[2.6, .12, 1.675, CAT('#a8aca4')], [7, .12, 1.675, CAT('#a8aca4')], [13.4, .12, 1.675, CAT('#a8aca4')], [24.6, .12, 1.675, CAT('#a8aca4')]], sirip: [[.3, 2.2, .7, .7, .1, 1.66, .1, PUTIH]], nosel: [[-.7, -.7, .5, .3], [.7, -.7, .5, .3], [-.7, .7, .5, .3], [.7, .7, .5, .3]] })); K.part('rudal', [0, 0, z0], { gerak: ['py', 0, 90] });
  menaraKisi(K, 'menara', 0, 5.2, .5, 3.2, 2.6, 33, { ruas: 9, r: .11, bahan: MR }); K.ulang('menara_lantai', kotak(3.0, 2.9, .1), deret(4, 33, 9).map(z => [0, 5.2, z]), CAT('#7a7f7a')); tanggaTegak(K, 'tangga', 1.7, 5.2, .5, 33, .5, KUNING, 'x');
  [12.5, 22.5, 30.5].forEach((z, i) => { K.add(`r_lengan${'abc'[i]}_jembatan`, `${kotak(1.1, 2.4, .12, -.2, 2.9, z)} | add(${kotak(.06, 2.4, .9, -.74, 2.9, z + .45)}) | add(${kotak(.06, 2.4, .9, .34, 2.9, z + .45)})`, MR); K.add(`r_lengan${'abc'[i]}_selang`, pipa([[-.2, 4.1, z - .1], [-.2, 2.8, z - .9], [-.2, 1.7, z - .3]], .08), SELANG); K.part('lengan' + 'abc'[i], [-1.2, 4.1, z], { gerak: ['y', 0, -1.5] }); });
  K.add('derek_puncak', `${kotak(.3, 5.5, .35, 0, 4.2, 34.6, .03)} | add(${kotak(1.2, 1.2, 1.0, 0, 5.6, 34.0, .05)})`, KUNING);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-rudal-2.mjs', ASET);
