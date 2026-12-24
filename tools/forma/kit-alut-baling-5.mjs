// Kit alutsista: ISI (interior) pesawat baling-baling. Berkas <kunci>-dalam memakai titik asal & koordinat yang sama dengan kulit luarnya:
//   pengebom-benteng-43-dalam (B-17: hidung, kokpit, ruang bom, pos radio, kubah perut, penembak pinggang) · angkut-penerjun-42-dalam (C-47: bangku lipat, kabel statik, pintu terjun).
// Kulit luar, titik awak, kamera, dan daftar `buka` ada di kit-alut-baling-6 / -4. Part r_bukaa_* di sini ikut hilang bersama kulit atap-kanan pada tampilan potong.
// Pakai: node tools/forma/kit-alut-baling-5.mjs [kunci…]
import { Bentuk, Pesawat, DALAM, LOGAM, GELAP, badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KAYU, KROM, BESI, SENJATA, LAMPU, LAMPU_MERAH, M, hex, tulis } from './kit-alut-baling.mjs';
import { BENTENG, PINGGANG, bentengLuar } from './kit-alut-baling-6.mjs';
import { DAKOTA, dakotaBukaan } from './kit-alut-baling-4.mjs';
const ASET = {};
export const DATA = {};
const pipaH = (p, r, s = 6) => `tube([${p.map(q => `(${q.map(v => +v.toFixed(4)).join(',')})`).join(',')}], r=${r}, segs=${s})`;
const gab = L => L.map((q, i) => (i ? `add(${q})` : q)).join(' | ');
const HIJAU = CAT('#7d8a5c', .75), HIJAU2 = CAT('#66714a', .75), KUNINGAN = M('brass', hex('#b08d4a'), .4, .6), PUTIH = M('plaster', hex('#dcd8c4'), .6), KERTAS = M('plaster', hex('#d8ccaa'), .85), JARUM = M('paint', hex('#e8e2c8'), .6), KUNING = CAT('#c9a63c', .75), HIJAU_LAMPU = M('skyglass', hex('#2c9a57'), .3);
/** lubang jendela/pintu tanpa menggambar bingkainya lagi */
const lubangDari = f => { const D = { lubang: [], add() {}, ulang() {}, temp() {} }; f(D); return D.lubang; };
const potongan = L => L.map(q => ` | cut(${q})`).join('');
/** alat menggambar di dalam badan B dengan daerah buka {y0,y1,x,z} yang sama dengan kulit luar */
function ruang(K, B, buka, lubang) {
  const iris = kotak(8, buka.y1 - buka.y0, 8, buka.x - 4, (buka.y0 + buka.y1) / 2, buka.z + 4);
  const belah = (nm, s, bh) => { K.add(nm, `${s} | cut(${iris})`, bh); K.add('r_bukaa_' + nm, `${s} | intersect(${iris})`, bh); };
  const lapis = (nm, ya, yb, bh, d = .056) => belah(nm, cangkang(B.potong(ya, yb, -d), .008, { buka: [true, true], n: 1, seg: B.seg }) + potongan(lubang), bh);
  /** gading-gading melingkar */
  const gading = (nm, Y, bh, { d = .06, t = .05, w = .04 } = {}) => Y.forEach(y => belah(nm, `${cangkang(B.potong(y - w / 2, y + w / 2, -d), t, { buka: [true, true], n: 1, seg: 22 })}${potongan(lubang)}`, bh));
  /** sekat lintang dengan pintu [x, lebar, zBawah, zAtas] */
  const sekat = (nm, y, pintu, bh, { t = .03, tulang = [], bingkai = GELAP } = {}) => { const [x, w, a, b] = pintu ?? [0, 0, 0, 0], p = pintu ? ` | cut(${kotak(w, 1, b - a, x, y, (a + b) / 2, .08)})` : '';
    K.add(nm, badan(B.potong(y - t / 2, y + t / 2, -.052), { n: 1, seg: B.seg }) + p, bh);
    if (pintu) K.add(nm + '_kusen', `${kotak(w + .07, t + .03, b - a + .07, x, y, (a + b) / 2, .1)} | cut(${kotak(w - .01, 1, b - a - .01, x, y, (a + b) / 2, .08)})`, bingkai);
    tulang.forEach(([x0, z0, x1, z1]) => K.add(nm + '_tulang', pipaH([[x0, y + t / 2 + .012, z0], [x1, y + t / 2 + .012, z1]], .016, 6), bingkai)); };
  const senar = (nm, D, ya, yb, bh, d = .07, r = .013, putus) => D.flatMap(g => (putus && Math.cos(g / 57.3) > .3 ? [[g, ya, putus[0]], [g, putus[1], yb]] : [[g, ya, yb]])).forEach(([g, ya, yb]) => { const q = pipaH(deret(ya, yb, 7).map(y => B.titik(y, g, -d)), r, 5); const p = B.titik((ya + yb) / 2, g); K.add((p[0] < buka.x && p[2] > buka.z ? 'r_bukaa_' : '') + nm, q, bh); });
  return { belah, lapis, gading, sekat, senar };
}
/** kotak radio/alat: muka menghadap +y (ke belakang) sebelum diputar rz°. jam = [[x, z, r, sudut jarum]], tombol = [[x, z, r]] */
function alat(K, nm, [x, y, z], [w, d, h], { rz = 0, jam = [], tombol = [], sakelar = [], bahan = GELAP } = {}) {
  const T = q => `${q} | rot(0,0,${rz}) | move(${x},${y},${z})`, m = d / 2;
  K.add(nm, T(`${kotak(w, d, h, 0, 0, 0, .015)} | add(${kotak(w - .05, .014, h - .05, 0, m + .003, 0, .006)})`), bahan);
  if (jam.length) { K.add(nm + '_jam', T(gab(jam.map(([a, b, r]) => silinder(r, .016, a, m + .014, b, 'y', 14)))), PUTIH); K.add(nm + '_muka', T(gab(jam.map(([a, b, r]) => silinder(r * .84, .02, a, m + .014, b, 'y', 14)))), HITAM); K.add(nm + '_jarum', T(gab(jam.map(([a, b, r, s = 30]) => `${kotak(.007, .006, r * .75, 0, 0, r * .3)} | rot(0,${s},0) | move(${a},${m + .026},${b})`))), JARUM); }
  if (tombol.length) K.add(nm + '_tombol', T(gab(tombol.map(([a, b, r]) => silinder(r, .035, a, m + .022, b, 'y', 10)))), HITAM);
  if (sakelar.length) K.add(nm + '_sakelar', T(gab(sakelar.map(([a, b]) => silinder(.006, .035, a, m + .024, b, 'y', 6)))), KROM);
}
/** tabung oksigen kuning, berdiri/rebah: sumbu y */
const tabung = (R, L) => bubutY([[0, -L / 2], [R * .5, -L / 2 + .01], [R, -L / 2 + R * .6], [R, L / 2 - R * .6], [R * .45, L / 2 - .02], [R * .25, L / 2], [R * .25, L / 2 + .05], [0, L / 2 + .05]], 0, 0, 0, 16);
const pemadam = `${silinder(.055, .34, 0, 0, 0, 'z', 14)} | add(${silinder(.025, .07, 0, 0, .2, 'z', 10)}) | add(${kotak(.03, .12, .025, 0, -.03, .245, .005)})`;

/* ---------- ISI PENGEBOM BENTENG 1943 ---------- B-17G. Ciri: titian sempit di antara rak bom, meja radio dengan tumpukan kotak alat, tiang kubah perut, dua senapan pinggang dengan rantai peluru, tabung oksigen kuning, gading-gading hijau. */
ASET['pengebom-benteng-43-dalam'] = () => {
  const K = new Pesawat('pengebom-benteng-43-dalam'), { Z } = BENTENG, B = new Bentuk(BENTENG.st(Z), { seg: 26 }), zl = Z - .81, zg = Z - .122, w0 = PINGGANG;
  const lub = [...lubangDari(D => bentengLuar(D)), ...DUA.map(([s]) => { const g = s > 0 ? w0.d : 180 - w0.d, p = B.titik(w0.y + s * w0.geser, g); return kotak(.7, w0.uk[0], w0.uk[1], p[0], w0.y + s * w0.geser, p[2], 0, [0, -s * w0.d, 0]); }), silinder(.5, 1.2, 0, -2.25, Z + 1.2, 'z', 20), kotak(1.24, 2.6, 2, 0, -.2, Z - 1.72), silinder(.5, 1.6, 0, 3.55, Z - 1.2, 'z', 20), kotak(1.62, 1.6, 3, 0, -3.75, Z + 1.4, .3)];
  const R = ruang(K, B, { y0: -4.6, y1: 8.4, x: -.02, z: Z - .1 }, lub);
  R.lapis('lapis', -4.7, 8.55, HIJAU); R.gading('gading', [-2.9, -1.0, -.2, .6, 2.05, 2.75, 4.18, 6.1, 6.8, 7.5, 8.2], HIJAU2); R.senar('senar', [62, 118, 42, 138, -8, 188], 1.3, 8.5, HIJAU2);
  // akar sayap di dalam ruang bom & kokpit bawah (balok sayap menembus badan)
  { const dl = badan(B.potong(-2.75, 2.35, -.062), { n: 1, seg: 26 }); DUA.forEach(([s, n]) => K.add('akar_sayap_' + n, `${kotak(.4, 3.6, .8, s * 1.04, -.55, Z - .5, .03)} | intersect(${dl})`, HIJAU2)); K.ulang('balok_sayap', kotak(.09, .12, .82, 0, 0, Z - .5, .015), [[-.84, -1.4, 0], [.84, -1.4, 0], [-.84, .95, 0], [.84, .95, 0]], LOGAM); }
  // sekat: belakang kokpit → ruang bom → radio → kubah perut → ekor
  R.sekat('sekat1', -1.6, [0, .66, zg, Z + .98], HIJAU, { tulang: [[-.42, Z - .1, -.42, Z + .95], [.42, Z - .1, .42, Z + .95]] });
  R.sekat('sekat2', 1.22, [-.24, .62, zl, Z + .92], HIJAU, { tulang: [[.45, zl, .45, Z + .95], [-.68, zl + .1, -.68, Z + .75]] });
  R.sekat('sekat3', 3.0, [0, .66, zl, Z + .92], CAT('#8a6a45', .8), { bingkai: HIJAU2 });
  R.sekat('sekat4', 8.45, [0, .5, zl + .25, Z + .3], HIJAU, { tulang: [[-.4, Z - .5, -.4, Z + .6], [.4, Z - .5, .4, Z + .6]] });
  // --- HIDUNG: meja navigator di kiri (+x), bangku, peta, kotak peluru senapan pipi
  { const y = -5.3, z = Z + .1; K.add('nav_meja', `${kotak(.46, .62, .03, .56, y, z, .008)} | intersect(${badan(B.potong(-6.2, -4.92, -.05), { n: 1, seg: 26 })})`, KAYU); K.add('nav_kaki', gab([[.38, y - .26], [.38, y + .26]].map(([a, b]) => silinder(.014, .4, a, b, z - .215, 'z', 8))), BESI);
    K.add('nav_peta', kotak(.3, .42, .006, .52, y, z + .02, 0, [0, 0, 8]), KERTAS); K.add('nav_rute', `${pipaH([[.42, y + .16, z + .026], [.5, y + .02, z + .026], [.6, y - .14, z + .026]], .004, 4)} | add(${kotak(.02, .3, .008, .62, y + .02, z + .028, 0, [0, 0, 30])})`, LAMPU_MERAH); K.add('nav_lampu', `${pipaH([[.7, y + .28, z + .01], [.7, y + .28, z + .3], [.56, y + .18, z + .34]], .009)} | add(${silinder(.045, .06, .55, y + .17, z + .32, 'z', 12)})`, KROM);
    K.add('nav_bangku', `${silinder(.15, .05, .1, -5.2, Z + .02, 'z', 16)} | add(${silinder(.025, .32, .1, -5.2, Z - .15, 'z', 10)})`, KULIT); alat(K, 'nav_alat', [-.5, -5.0, Z + .12], [.34, .12, .3], { jam: [[-.09, .07, .05, 20], [.05, .07, .05, -50], [-.02, -.06, .05, 80]], tombol: [[.12, -.07, .02]] }); K.add('nav_alat_kaki', kotak(.3, .1, .28, -.5, -5.0, Z - .17, .01), HIJAU2); }
  // --- KOKPIT: konsol gas di tengah, rak alat di langit-langit, tabung oksigen, tangga kubah punggung
  { const y = -4.05; K.add('konsol', prismaX([[y - .28, zg], [y - .28, Z + .42], [y - .1, Z + .5], [y + .2, Z + .34], [y + .24, zg]], -.12, .12), GELAP);
    K.ulang('tuas_gas', `${pipaH([[0, 0, 0], [0, -.03, .16]], .008, 6)} | add(${bola(.018, .018, .022, 0, -.032, .175, 8)})`, deret(-.08, .08, 4).map(x => [x, y - .12, Z + .46]), KROM); K.ulang('tuas_campur', `${pipaH([[0, 0, 0], [0, .03, .11]], .007, 6)} | add(${bola(.016, .016, .016, 0, .032, .12, 8)})`, deret(-.06, .06, 3).map(x => [x, y + .06, Z + .4]), LAMPU_MERAH);
    K.add('roda_trim', `torus(.09,.014,segs=16,rings=6) | rot(0,90,0) | move(.135,${y + .05},${Z + .2})`, HITAM);
    K.ulang('oksigen_kokpit', tabung(.085, .55), [[.88, -2.75, Z + .1], [-.86, -2.75, Z - .02]], KUNING); K.add('pemadam', `${pemadam} | move(.72,-1.85,${zg + .2})`, LAMPU_MERAH); K.add('tas_peta', kotak(.09, .34, .26, -1.02 + .12, -3.0, Z + .28, .015), KULIT); }
  { const y = -2.25, zt = B.atas(y) - .1; K.add('kubah_alas', `${silinder(.4, .05, 0, y, zg + .03, 'z', 22)}`, GELAP); K.ulang('kubah_tiang', pipaH([[0, 0, zg + .05], [0, 0, zt]], .02, 8), [[-.4, y + .28, 0], [.4, y + .28, 0], [-.4, y - .28, 0], [.4, y - .28, 0]], HIJAU2); K.add('kubah_cincin', `torus(.49,.028,segs=24,rings=6) | move(0,${y},${zt - .02})`, GELAP); K.add('kubah_sandar', pipaH(deret(20, 160, 9).map(d => [.4 * Math.cos(d / 57.3), y + .4 * Math.sin(d / 57.3), zg + .95]), .035), KULIT);
    K.ulang('kubah_peluru', kotak(.16, .3, .3, 0, 0, 0, .015), [[-.62, y, Z + .55], [.62, y, Z + .55]], HIJAU2); }
  // --- RUANG BOM: tali pegangan di titian, pengikat, kabel kemudi di langit-langit
  K.ulang('tali_titian', pipaH([[0, -1.55, 0], [0, -.2, -.05], [0, 1.18, 0]], .012, 6), [[-.17, 0, Z + .1], [.17, 0, Z + .1]], KANVAS); K.ulang('kabel_kemudi', pipaH([[0, -1.55, 0], [0, 8.4, 0]], .007, 4), [[.1, 0, Z + 1.02], [.16, 0, Z + 1.0], [.3, 0, Z + .94]].map(([a, , c]) => [a, 0, c - .06]), KROM);
  K.ulang('kerek_bom', `${silinder(.045, .05, 0, 0, 0, 'x', 14)} | add(${kotak(.03, .12, .14, 0, 0, .08, .01)})`, [[-.33, -.9, Z + .72], [.33, -.9, Z + .72], [-.33, .4, Z + .72], [.33, .4, Z + .72]], GELAP); K.ulang('rak_atas', kotak(.05, 2.5, .05, 0, -.2, Z + .84, .01), [[-.33, 0, 0], [.33, 0, 0]], HIJAU2);
  // --- POS RADIO: meja di kiri-depan, tumpukan penerima, kunci ketuk, pemancar di sekat, kursi putar
  { const y0 = 1.25, zm = zl + .72, dl = badan(B.potong(1.2, 3, -.066), { n: 1, seg: 26 });
    K.add('radio_meja', `${kotak(1.1, .56, .035, .68, y0 + .3, zm, .008)} | intersect(${dl})`, KAYU); K.add('radio_kaki', gab([[.17, y0 + .54], [.72, y0 + .54]].map(([a, b]) => kotak(.04, .04, zm - zl - .02, a, b, (zm + zl) / 2, .005))), HIJAU2);
    alat(K, 'penerima1', [.36, y0 + .19, zm + .16], [.4, .28, .27], { jam: [[0, .04, .065, 40]], tombol: [[-.13, .05, .03], [.13, .05, .03], [-.13, -.07, .022], [0, -.08, .022], [.13, -.07, .022]] }); alat(K, 'penerima2', [.77, y0 + .19, zm + .15], [.34, .28, .25], { jam: [[-.07, .03, .055, -35], [.08, .03, .055, 15]], tombol: [[-.09, -.07, .02], [0, -.07, .02], [.09, -.07, .02]] });
    alat(K, 'penerima3', [.38, y0 + .17, zm + .42], [.36, .24, .2], { jam: [[-.1, 0, .05, 60]], tombol: [[.02, .02, .028], [.12, .02, .028]], sakelar: [[0, -.06], [.05, -.06], [.1, -.06]], bahan: HIJAU2 });
    K.add('kunci_ketuk', `${kotak(.09, .14, .02, .2, y0 + .47, zm + .028, .004)} | add(${kotak(.02, .11, .014, .2, y0 + .47, zm + .055)}) | add(${silinder(.02, .02, .2, y0 + .52, zm + .072, 'z', 10)})`, KUNINGAN); K.add('catatan', kotak(.2, .15, .012, .46, y0 + .46, zm + .024, .003, [0, 0, -8]), KERTAS); K.add('pensil', pipaH([[.6, y0 + .42, zm + .026], [.67, y0 + .52, zm + .026]], .006, 5), KUNING);
    K.add('kursi', `${kotak(.4, .38, .06, .42, 2.44, zl + .41, .02)} | add(${kotak(.38, .05, .34, .42, 2.64, zl + .66, .02, [-6, 0, 0])})`, KULIT); K.add('kursi_tiang', `${silinder(.03, .36, .42, 2.44, zl + .2, 'z', 12)} | add(${silinder(.17, .025, .42, 2.44, zl + .015, 'z', 18)}) | add(${kotak(.05, .04, .3, .42, 2.66, zl + .48, .006)})`, HIJAU2);
    // rak pemancar di sisi kanan (−x) menempel sekat belakang
    K.add('pemancar_rak', gab([[-.86, 2.58], [-.42, 2.58], [-.86, 2.9], [-.42, 2.9]].map(([a, b]) => kotak(.03, .03, 1.02, a, b, zl + .52, .004))), HIJAU2); [0, 1, 2].forEach(i => alat(K, 'pemancar' + i, [-.64, 2.74, zl + .2 + i * .32], [.42, .28, .28], { rz: 180, jam: i === 1 ? [[-.1, .03, .055, 30], [.04, .03, .055, -20]] : [[.1, .03, .05, 70]], tombol: [[-.12, -.07, .025], [0, -.07, .025], [.12, -.07, .025]].slice(i ? 0 : 1) }));
    K.add('headset', `${pipaH([[-.09, 0, 0], [-.07, 0, .1], [0, 0, .14], [.07, 0, .1], [.09, 0, 0]], .01)} | add(${silinder(.04, .035, -.09, 0, -.02, 'x', 12)}) | add(${silinder(.04, .035, .09, 0, -.02, 'x', 12)}) | rot(0,0,20) | move(.62,${y0 + .4},${zm + .05})`, HITAM); K.add('lampu_radio', `${pipaH([[.94, y0 + .06, zm + .05], [.92, y0 + .1, zm + .5], [.8, y0 + .3, zm + .55]], .009)} | add(${silinder(.05, .07, .79, y0 + .31, zm + .52, 'z', 12)})`, KROM);
    K.ulang('kabel_radio', pipaH([[0, 0, 0], [.03, -.04, -.2], [-.02, -.02, -.5]], .01, 5), [[.3, y0 + .06, zm], [.5, y0 + .06, zm]], HITAM); }
  // --- KUBAH PERUT: tiang gantungan dari langit-langit + gelang pagar + motor
  { const y = 3.55, za = B.atas(y) - .1; K.add('gantungan', `${pipaH([[-.52, y, zl + .06], [-.52, y, Z + .3], [-.3, y, Z + .62], [.3, y, Z + .62], [.52, y, Z + .3], [.52, y, zl + .06]], .04, 8)} | add(${silinder(.06, za - Z - .58, 0, y, (za + Z + .6) / 2, 'z', 14)})`, HIJAU2); K.add('gelang_kubah', `torus(.52,.04,segs=26,rings=8) | move(0,${y},${zl + .05})`, GELAP); K.add('motor_kubah', `${silinder(.1, .22, .26, y, Z + .5, 'x', 14)} | add(${kotak(.12, .16, .14, -.24, y, Z + .52, .02)})`, GELAP); K.add('tutup_kubah', `${bola(.4, .4, .13, 0, y, zl + .06, 18)} | intersect(${kotak(1, 1, .4, 0, y, zl + .25)})`, HIJAU2); K.add('tutup_pegang', pipaH([[-.1, y, zl + .17], [-.1, y, zl + .24], [.1, y, zl + .24], [.1, y, zl + .17]], .014), KROM); }
  // --- PINGGANG: tiang senapan, rantai peluru dari kotak, selongsong bekas, pelat baja, oksigen, jaket
  DUA.forEach(([s, n]) => { const y = w0.y + s * w0.geser, p = B.titik(y, s > 0 ? w0.d : 180 - w0.d), xg = p[0] - s * .06, zs = p[2] - w0.uk[1] * .12;
    K.add('tiang_senapan_' + n, `${silinder(.028, zs - zl - .06, xg - s * .1, y, (zs + zl) / 2 - .03, 'z', 12)} | add(${silinder(.07, .03, xg - s * .1, y, zl + .02, 'z', 14)}) | add(${pipaH([[xg - s * .1, y, zs - .09], [xg, y, zs - .04]], .03)})`, GELAP);
    const yk = y + .62; K.add('kotak_peluru_' + n, `${kotak(.2, .42, .34, s * .74, yk, Z - .14, .015)} | add(${kotak(.22, .44, .03, s * .74, yk, Z + .04, .01)})`, HIJAU2);
    const J = [[s * .72, yk - .16, Z + .08], [s * .7, yk - .3, Z + .27], [s * .7, yk - .42, Z + .3], [xg - s * .16, y + .12, zs + .14]]; const di = u => { const k = Math.min(2.999, u * 3), i = Math.floor(k), t = k - i; return J[i].map((v, a) => v + (J[i + 1][a] - v) * t); };
    K.ulang('peluru', silinder(.011, .13, 0, 0, 0, 'x', 6), deret(0, 1, 17).map(di), KUNINGAN); K.add('rantai_' + n, pipaH(deret(0, 1, 9).map(di).map(([a, b, c]) => [a, b, c - .012]), .013, 4), GELAP);
    K.add('pelat_baja_' + n, kotak(.02, .8, .46, s * .74, y - .02, Z - .4, .01, [0, s * 26, 0]), GELAP);
    K.ulang('oksigen', tabung(.08, .5), deret(6.95, 7.65, 2).map(q => [s * (B.di(q)[1] - .2), q, Z + .1]), KUNING); });
  { const a = (i, q) => { const v = Math.sin(i * q + 1.7) * 43758.5; return v - Math.floor(v); }; K.ulang('selongsong', silinder(.011, .1, 0, 0, 0, 'y', 6), Array.from({ length: 26 }, (_, i) => [(a(i, 12.9) - .5) * .8, 4.45 + a(i, 7.3) * 1.6, zl + .012]), KUNINGAN, Array.from({ length: 26 }, (_, i) => [0, 0, a(i, 3.1) * 180])); }
  K.ulang('jaket', `${badan([[-.05, .13, .1, .28, 0, 2.6], [.05, .14, .1, .3, 0, 2.6]], { n: 1, seg: 14 })} | add(${kotak(.07, .07, .34, -.16, 0, -.13, .03, [0, 12, 0])}) | add(${kotak(.07, .07, .34, .16, 0, -.13, .03, [0, -12, 0])}) | add(${kotak(.18, .13, .06, 0, 0, .1, .025)})`, [[.62, 8.36, Z + .1]], KULIT);
  K.ulang('parasut', `${kotak(.34, .4, .16, 0, 0, 0, .05)} | add(${kotak(.05, .42, .17, -.08, 0, .003)}) | add(${kotak(.05, .42, .17, .08, 0, .003)})`, [[-.42, 7.75, zl + .09], [-.4, 7.75, zl + .26], [.42, 7.9, zl + .09]], KANVAS); K.add('kotak_obat', `${kotak(.09, .26, .2, .88, 3.95, Z + .22, .015)} | add(${kotak(.02, .06, .03, .83, 3.95, Z + .28)})`, PUTIH); K.add('pemadam2', `${pemadam} | move(-.72,3.95,${zl + .22})`, LAMPU_MERAH); K.ulang('lampu_langit', silinder(.06, .035, 0, 0, 0, 'z', 14), [2.4, 4.9, 6.9].map(y => [0, y, B.atas(y) - .12]), LAMPU);
  return K.baris;
};

/* ---------- ISI ANGKUT PENERJUN 1942 ---------- C-47A. Ciri: dua deret bangku lipat berhadapan, kabel statik sepanjang langit-langit dengan tali kait, lampu merah-hijau di pintu, gading-gading hijau, meja radio di depan, peti udara berparasut. */
ASET['angkut-penerjun-42-dalam'] = () => {
  const K = new Pesawat('angkut-penerjun-42-dalam'), { Z, y0, y1, yp, buka } = DAKOTA, B = new Bentuk(DAKOTA.st(Z), { seg: 28 }), zl = Z - .74 + .014;
  const lub = lubangDari(D => dakotaBukaan(D, B, HIJAU)), R = ruang(K, B, buka, lub), J = deret(-4.35, 3.15, 7);
  R.lapis('lapis', y0 + .06, y1 - .04, HIJAU, .064); R.gading('gading', [-4.98, ...J.map(y => y + .625), 4.2, 5.92], HIJAU2, { d: .07 }); R.senar('senar', [64, 116, 40, 140, -9, 189], y0 + .1, y1 - .1, HIJAU2, .08, .013, [4.2, 5.92]);
  R.sekat('sekat_depan', y0 + .12, [0, .8, zl, Z + 1.02], HIJAU2, { tulang: [[-.62, zl, -.62, Z + .85], [.62, zl, .62, Z + .85]] }); R.sekat('sekat_belakang', y1 - .1, null, HIJAU2);
  { const y = y1 - .13; K.add('pintu_belakang', kotak(.7, .035, 1.6, 0, y, zl + .82, .05), HIJAU); K.add('pintu_belakang_gagang', `${pipaH([[.24, y - .02, zl + .78], [.24, y - .07, zl + .78], [.24, y - .07, zl + .92], [.24, y - .02, zl + .92]], .011)}`, KROM); K.ulang('pintu_belakang_engsel', silinder(.018, .12, 0, 0, 0, 'z', 8), [[-.35, y - .02, zl + .35], [-.35, y - .02, zl + 1.3]], BESI); }
  K.add('undak', kotak(.78, .3, .16, 0, y0 + .32, zl + .08, .015), HIJAU2);
  // lantai: jalur anti-licin + cincin ikat
  K.ulang('lantai_jalur', kotak(.05, y1 - y0 - .8, .012, 0, (y0 + y1) / 2 + .2, zl + .004), deret(-.78, .78, 7).map(x => [x, 0, 0]), GELAP); K.ulang('cincin_ikat', `${`torus(.035,.008,segs=12,rings=5) | rot(70,0,0)`} | add(${kotak(.05, .05, .008, 0, 0, -.02)})`, [-.55, .55].flatMap(x => deret(-3.6, 5.6, 7).map(y => [x, y, zl + .04])), KROM);
  // bangku lipat: rangka pipa panjang + 13 dudukan per sisi
  const zd = zl + .44, Y = deret(-3.95, 3.01, 13), dud = `${kotak(.4, .5, .03, 0, 0, 0, .012)} | cut(${kotak(.32, .42, .02, 0, 0, .012, .01)})`, sdr = kotak(.028, .5, .4, .235, 0, .25, .012, [0, 8, 0]);
  DUA.forEach(([s, n]) => { const put = Y.map(y => [s * .72, y, zd]), rot = Y.map(() => [0, 0, s > 0 ? 0 : 180]);
    K.ulang('dudukan', dud, put, LOGAM, rot); K.ulang('dudukan_kain', kotak(.33, .43, .012, 0, 0, .004, .005), put, HIJAU2, rot); K.ulang('sandaran', sdr, put, KANVAS, rot);
    K.ulang('bangku_kaki', pipaH([[-.17, 0, -.02], [-.12, 0, -.43], [.02, 0, -.43], [.16, 0, -.03]], .012, 6), Y.filter((_, i) => i % 2 === 0).map(y => [s * .72, y - .2, zd]), LOGAM, Y.filter((_, i) => i % 2 === 0).map(() => [0, 0, s > 0 ? 0 : 180]));
    K.add('bangku_pipa_' + n, `${pipaH([[s * .53, Y[0] - .27, zd - .02], [s * .53, Y.at(-1) + .27, zd - .02]], .016)} | add(${pipaH([[s * .97, Y[0] - .27, zd + .47], [s * .97, Y.at(-1) + .27, zd + .47]], .016)})`, LOGAM);
    K.ulang('sabuk', `${pipaH([[.16, -.2, .03], [-.02, -.2, .025], [-.12, -.21, -.02], [-.21, -.21, -.12]], .014, 4)} | add(${pipaH([[.16, .2, .03], [.0, .2, .025], [-.1, .16, .03]], .014, 4)}) | add(${kotak(.05, .06, .016, -.12, .15, .035, .004)})`, Y.filter((_, i) => i % 2).map(y => [s * .72, y, zd]), KANVAS, Y.filter((_, i) => i % 2).map(() => [0, 0, s > 0 ? 0 : 180])); });
  // kabel statik + kait dan talinya
  const xk = .3, zk = Z + .96, kait = [-3.4, -2.6, -1.9, -1.1, -.3, .5, 3.7, 3.95, 4.15];
  K.add('kabel_statik', pipaH([[xk, y0 + .2, zk], [xk, y1 - .2, zk]], .011, 6), KROM); K.ulang('kabel_penahan', `${kotak(.05, .06, .26, 0, 0, .13, .01)} | add(${silinder(.026, .07, 0, 0, 0, 'y', 10)})`, [y0 + .25, -2.475, .025, 2.525, y1 - .25].map(y => [xk, y, zk]), GELAP);
  K.ulang('kait', `${pipaH([[0, 0, .02], [.03, 0, .012], [.03, 0, -.05], [0, 0, -.08], [-.03, 0, -.05], [-.03, 0, -.01]], .008, 5)} | add(${kotak(.03, .02, .04, 0, 0, -.1, .005)})`, kait.map(y => [xk, y, zk]), KROM); K.ulang('tali_statik', `${pipaH([[0, 0, -.11], [.02, .02, -.4], [.16, .03, -.62], [.38, .02, -.66]], .013, 5)}`, kait.slice(0, 6).map(y => [xk, y, zk]), KUNING); K.ulang('tali_menggantung', pipaH([[0, 0, -.11], [.01, 0, -.45], [-.02, .02, -.62], [.03, .03, -.5]], .013, 5), kait.slice(6).map(y => [xk, y, zk]), KUNING);
  // pintu terjun: kotak lampu, pegangan, penahan pintu
  { const y = yp - .98, x = 1.02; alat(K, 'kotak_lampu', [x, y, Z + .42], [.14, .1, .3], { rz: 90, bahan: GELAP }); K.add('lampu_merah', bola(.03, .045, .045, x - .06, y, Z + .5, 12), LAMPU_MERAH); K.add('lampu_hijau', bola(.03, .045, .045, x - .06, y, Z + .36, 12), HIJAU_LAMPU);
    K.ulang('pegangan_pintu', pipaH([[0, 0, 0], [-.07, 0, .02], [-.07, 0, .48], [0, 0, .5]], .015), [[1.13, yp - .84, Z - .12], [1.13, yp + .84, Z - .12]], KUNING); K.add('ambang_karet', kotak(.12, 1.44, .02, 1.02, yp, zl + .012, .006), HITAM); }
  // depan: meja radio (kiri) dan rak navigator (kanan)
  { const y = y0 + .12, zm = zl + .74, dl = badan(B.potong(y0 + .1, -4.2, -.075), { n: 1, seg: 28 });
    K.add('radio_meja', `${kotak(.72, .5, .035, .84, y + .28, zm, .008)} | intersect(${dl})`, KAYU); K.add('radio_kaki', kotak(.04, .04, zm - zl, .52, y + .5, (zm + zl) / 2, .005), HIJAU2); alat(K, 'radio1', [.74, y + .17, zm + .16], [.44, .26, .28], { jam: [[-.11, .04, .055, 40], [.04, .04, .055, -30]], tombol: [[.16, .05, .028], [-.12, -.08, .022], [0, -.08, .022], [.12, -.08, .022]] }); alat(K, 'radio2', [.74, y + .16, zm + .42], [.38, .24, .2], { jam: [[0, 0, .055, 10]], tombol: [[-.12, 0, .03], [.12, 0, .03]], bahan: HIJAU2 }); K.add('radio_kunci', `${kotak(.08, .12, .02, .6, y + .43, zm + .028, .004)} | add(${silinder(.018, .02, .6, y + .46, zm + .06, 'z', 10)}) | add(${kotak(.018, .09, .012, .6, y + .43, zm + .047)})`, KUNINGAN);
    K.add('nav_rak', `${kotak(.62, .46, .03, -.84, y + .27, zm, .008)} | intersect(${dl})`, KAYU); K.add('nav_kaki', kotak(.04, .04, zm - zl, -.56, y + .46, (zm + zl) / 2, .005), HIJAU2); K.add('nav_peta', kotak(.36, .3, .006, -.76, y + .26, zm + .02, 0, [0, 0, 10]), KERTAS); K.ulang('nav_gulungan', silinder(.028, .4, 0, 0, 0, 'x', 10), [[-.78, y + .08, zm + .05], [-.78, y + .14, zm + .05], [-.78, y + .11, zm + .1]], KERTAS); }
  // belakang: peti udara berparasut, tas parasut, jeriken air, pemadam, kotak obat
  { const x = -.52, y = 4.75; K.add('peti_udara', `${silinder(.26, 1.35, x, y, zl + .29, 'y', 20)} | add(${kotak(.4, 1.1, .1, x, y, zl + .06, .02)})`, KANVAS); K.ulang('peti_sabuk', silinder(.27, .05, x, 0, zl + .29, 'y', 20), [y - .45, y, y + .45].map(q => [0, q, 0]), KULIT); K.add('peti_parasut', silinder(.22, .2, x, y + .77, zl + .29, 'y', 18), KUNING); K.add('peti_tali', pipaH([[x - .2, y - .7, zl + .3], [x - .1, y - .8, zl + .42], [x + .1, y - .8, zl + .42], [x + .2, y - .7, zl + .3]], .014), KANVAS); }
  K.ulang('parasut', `${kotak(.34, .4, .18, 0, 0, 0, .05)} | add(${kotak(.05, .42, .19, -.09, 0, .003)}) | add(${kotak(.05, .42, .19, .09, 0, .003)})`, [[-.62, 5.86, zl + .1], [-.6, 5.86, zl + .29], [-.6, 5.84, zl + .48]], HIJAU2);
  K.add('jeriken', `${kotak(.17, .3, .38, -1.0 + .16, 3.72, zl + .2, .03)} | add(${pipaH([[-.84, 3.64, zl + .39], [-.84, 3.64, zl + .45], [-.84, 3.8, zl + .45], [-.84, 3.8, zl + .39]], .012)})`, BESI); K.add('pemadam', `${pemadam} | move(.98,3.72,${zl + .5})`, LAMPU_MERAH); K.add('pemadam_braket', kotak(.1, .06, .05, 1.06, 3.72, zl + .46, .01), BESI); K.add('kotak_obat', `${kotak(.09, .3, .22, 1.08, 3.75, Z + .3, .015)} | add(${kotak(.02, .07, .03, 1.03, 3.75, Z + .36)})`, PUTIH);
  // langit-langit: pipa pemanas, kabel kemudi, lampu
  R.belah('pemanas', gab([68, 112].map(d => pipaH(deret(y0 + .2, y1 - .2, 8).map(y => B.titik(y, d, -.17)), .055, 10))), LOGAM); K.ulang('kabel_kemudi', pipaH([[0, y0 + .15, 0], [0, y1 - .13, 0]], .006, 4), [[.08, 0, Z + 1.13], [.14, 0, Z + 1.13]], KROM); K.ulang('lampu_langit', silinder(.075, .04, 0, 0, 0, 'z', 16), [-3.4, -.6, 2.2, 5.05].map(y => [-.08, y, Z + 1.21]), LAMPU);
  return K.baris;
};

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-5.mjs', ASET);
