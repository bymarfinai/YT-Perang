// Alat kokpit jarak dekat untuk kit episode 051, 052, 053, 057: kulit kabin, kaca berbingkai, panel jam, kursi, kemudi, pedal, kotak gas, radio.
// Koordinat Sculta: hidung −y, z atas, lantai z = 0, meter. SISI: hidung di −y, jadi kiri pilot = x POSITIF.
import { gab, luwes, pipaH, jamPanel, kotak, silinder, bola, pipa, deret, bubutY, CAT, M, hex, HITAM, KROM, BESI, KULIT, f } from './alat-cerita.mjs';
import { sayap, badan } from './alat-perang.mjs';
import { bubut } from './kit-alut-laut.mjs';
export const HIJAU = CAT('#66745a', .7), HIJAU_TUA = CAT('#4a5644', .72), KUSUT = CAT('#1b1c1d', .85), BENING = M('clearglass', hex('#cfe0e4'), .08), SABUK = M('canvas', hex('#a39468'), .95), MERAH = CAT('#a8322a', .5), KUNING = CAT('#c79a2e', .5), ALU = CAT('#8f9698', .4, .6), KARET = M('rubber', hex('#232527'), .85);
const RD = 180 / Math.PI, P2 = p => `[${p.map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}]`, sg = (v, e) => Math.sign(v) * Math.abs(v) ** e;
/** titik di penampang: st = [y, setengah lebar, setengah tinggi, z pusat, e = 1], a derajat (0 kanan, 90 atas) */
export const titikCincin = ([y, w, h, z, e = 1], a) => [w * sg(Math.cos(a / RD), e), y, z + h * sg(Math.sin(a / RD), e)];
/** lembar kulit/kaca dari penampang st, sudut a0→a1 */
export const kulitCincin = (st, a0, a1, t = .008, n = 24, d = 0) => `sheet([${st.map(q => `[${deret(a0, a1, n).map(a => { const [x, y, z] = titikCincin([q[0], q[1] + d, q[2] + d, q[3], q[4]], a); return `(${f(x)},${f(y)},${f(z)})`; }).join(',')}]`).join(',')}], t=${t})`;
/** kaca berbingkai: rusuk di tiap penampang, rel memanjang di sudut-sudut rel */
export function kacaCincin(K, nama, { st, a0 = 0, a1 = 180, rel = [0, 90, 180], r = .012, rusuk = st.map((_, i) => i), warna = HIJAU_TUA, kaca = BENING, n = 25 }) {
  K.add(nama + '_kaca', kulitCincin(st, a0, a1, .006, n), kaca);
  K.add(nama + '_rusuk', gab(rusuk.map(i => pipaH(deret(a0, a1, n).map(a => titikCincin(st[i], a)), r, 8))), warna);
  K.add(nama + '_rel', gab(rel.map(a => pipaH(st.map(q => titikCincin(q, a)), r, 8))), warna);
}
/** kaca datar segi empat (titik searah), dicerminkan ke dua sisi kalau cermin */
export function kacaDatar(K, nama, Q, { r = .013, warna = HIJAU_TUA, kaca = BENING, cermin = true } = {}) {
  const t = p => `(${p.map(f).join(',')})`, L = Q.flatMap(q => (cermin ? [q, q.map(([x, y, z]) => [-x, y, z]).reverse()] : [q]));
  K.add(nama + '_kaca', gab(L.map(([a, b, c, d]) => `sheet([[${t(a)},${t(b)}],[${t(d)},${t(c)}]], t=.008)`)), kaca); K.add(nama + '_rangka', gab(L.map(q => pipaH([...q, q[0], q[1]].slice(0, 5), r, 8))), warna);
}
/** kabin: kulit dalam + kulit luar (r_luar_kulit), gading, senar, sekat depan & belakang penuh. st = penampang; a0..a1 = bagian tertutup (lewat bawah) */
export function kabin(K, { st, a0 = 180, a1 = 360, dalam = HIJAU, luar = CAT('#6b7466', .7), gading = [], senar = [200, 225, 250, 290, 315, 340], sekat = [true, true], tebal = .03 }) {
  const n = 25; K.add('kabin_kulit', kulitCincin(st, a0, a1, .01, n), dalam); K.add('r_luar_kulit', kulitCincin(st, a0, a1, .012, n, tebal), luar); K.poros.luar = [0, 0, 0];
  const di = y => { const i = Math.max(0, Math.min(st.length - 2, st.findIndex((q, k) => k < st.length - 1 && y <= st[k + 1][0]))), a = st[i], b = st[i + 1], t = (y - a[0]) / (b[0] - a[0]); return [y, ...[1, 2, 3, 4].map(k => (a[k] ?? 1) + ((b[k] ?? 1) - (a[k] ?? 1)) * t)]; }; K.penampang = di;
  if (gading.length) K.add('kabin_gading', gab(gading.map(y => { const q = di(y); return pipaH(deret(a0, a1, n).map(a => titikCincin([q[0], q[1] - .014, q[2] - .014, q[3], q[4]], a)), .014, 8); })), dalam); if (senar.length) K.add('kabin_senar', gab(senar.map(a => pipaH(st.map(q => titikCincin([q[0], q[1] - .01, q[2] - .01, q[3], q[4]], a)), .009, 6))), dalam);
  [0, 1].forEach(i => { if (!sekat[i]) return; const q = st[i ? st.length - 1 : 0], top = sekat[i] === true ? a1 - 360 : sekat[i]; K.add(i ? 'sekat_belakang' : 'sekat_depan', `extrude2d(${P2(deret(a0, a1, 33).map(a => { const p = titikCincin(q, a); return [p[0], p[2]]; }))}, z0=${f(-q[0] - .012)}, z1=${f(-q[0] + .012)}) | rot(90,0,0)`, dalam); void top; });
}
/** panel jam: garis tepi [[x,z]…], jam [[x,z,r,sudut]…], y = letak muka panel */
export function panel(K, nama, { tepi, y, jam = [], tebal = .012, warna = KUSUT, sakelar = [], lampu = [], sekrup = true }) {
  K.add(nama, `extrude2d(${P2(tepi)}, z0=${f(-y)}, z1=${f(-y + tebal)}) | rot(90,0,0)`, warna); K.add(nama + '_tepi', pipaH([...tepi, tepi[0]].map(([x, z]) => [x, y + .002, z]), .006, 6), HIJAU_TUA);
  if (jam.length) jamPanel(K, nama + '_jam', jam.map(([x, z, r, a]) => [x, y + .008, z, r, a])); if (sakelar.length) K.add(nama + '_sakelar', gab(sakelar.flatMap(([x, z]) => [silinder(.008, .006, x, y + .003, z, 'y', 12), silinder(.0035, .026, x, y + .014, z, 'y', 8)])), KROM); if (lampu.length) K.add(nama + '_lampu', gab(lampu.map(([x, z]) => silinder(.008, .012, x, y + .006, z, 'y', 14))), M('skyglass', hex('#d9512c'), .3));
  if (sekrup) K.add(nama + '_sekrup', gab(tepi.map(([x, z]) => { const cx = tepi.reduce((s, q) => s + q[0], 0) / tepi.length, cz = tepi.reduce((s, q) => s + q[1], 0) / tepi.length; return silinder(.005, .004, x + (cx - x) * .06, y + .002, z + (cz - z) * .09, 'y', 8); })), KROM);
}
/** kursi mangkuk + bantalan + sabuk; titik = alas duduk [x, y, z] */
export function kursi(K, n, [x, y, z], { w = .44, sandar = .62, warna = HIJAU, jok = CAT('#4a3a2c', .8), sabuk = true, alas = 0 } = {}) {
  K.add('kursi_' + n, gab([kotak(w, .4, .025, x, y, z - .05, .01), kotak(w, .02, sandar, x, y + .2, z + sandar / 2 - .06, .01, [-7, 0, 0]), ...[-1, 1].map(s => `extrude2d([(-.2,-.05),(.2,-.05),(.24,.3),(.17,.3),(.02,.12),(-.2,.09)], z0=${f(x + s * w / 2 - .008)}, z1=${f(x + s * w / 2 + .008)}) | rot(90,0,90) | move(0,${f(y)},${f(z)})`)]), warna); K.add('kursi_kaki_' + n, gab([-1, 1].map(s => pipa([[x + s * w * .38, y - .12, alas], [x + s * w * .38, y + .17, z - .06]], .013)).concat([-1, 1].map(s => pipa([[x + s * w * .38, y + .17, alas], [x + s * w * .38, y + .2, z + .1]], .013)))), ALU);
  K.add('jok_' + n, gab([kotak(w - .05, .36, .07, x, y - .01, z, .028), kotak(w - .07, .05, sandar - .16, x, y + .165, z + sandar / 2 - .02, .022, [-7, 0, 0])]), jok);
  if (sabuk) { K.add('sabuk_' + n, gab([-1, 1].flatMap(s => [luwes([[x + s * .08, y + .2, z + sandar - .04], [x + s * .085, y + .1, z + sandar - .08], [x + s * .07, y + .085, z + .24], [x + s * .1, y + .02, z + .06]], .012, .03), luwes([[x + s * (w / 2 - .02), y + .1, z + .04], [x + s * .12, y - .02, z + .055], [x + s * .06, y - .1, z + .05]], .012, .03)])), SABUK); K.add('gesper_' + n, gab([-1, 1].map(s => kotak(.04, .012, .04, x + s * .07, y + .072, z + .26, .004))), KROM); }
}
/** tongkat kemudi (part): titik = pangkal di lantai */
export function tongkat(K, id, [x, y, z], h = .58) { K.add(`r_${id}_tangkai`, pipaH([[x, y, z], [x, y + .02, z + h * .45], [x, y + .01, z + h * .8]], .014, 10), ALU); K.add(`r_${id}_gagang`, gab([pipaH([[x, y + .01, z + h * .78], [x, y - .012, z + h * .9], [x, y + .004, z + h]], .021, 12), kotak(.03, .02, .03, x, y - .02, z + h * .96, .006)]), KARET); K.add(`r_${id}_tombol`, silinder(.007, .012, x, y - .032, z + h * .965, 'y', 12), MERAH); K.add(id + '_sepatu', bubut([[0, 0], [.075, 0], [.06, .03], [.03, .07], [0, .08]], 24) + ` | move(${f(x)},${f(y)},${f(z)})`, KARET); K.poros[id] = [x, z + .02, -y]; K.gerak[id] = ['x', -.3, .3]; K.titik.pegang = [...(K.titik.pegang || []), [x, z + h * .9, -y]]; }
/** setir setengah lingkaran di kolom: r_<id> kolom maju-mundur, r_<id>roda berputar */
export function setir(K, id, [x, y, z], { h = .62, r = .17, warna = KUSUT } = {}) { K.add(`r_${id}_kolom`, gab([pipaH([[x, y - .12, z], [x, y - .1, z + h * .6], [x, y - .03, z + h]], .025, 12), silinder(.034, .08, x, y - .02, z + h, 'y', 18)]), ALU); K.add(`r_${id}roda_lingkar`, gab([pipaH(deret(-205, 25, 21).map(a => [x + r * Math.cos(a / RD), y + .02, z + h + r * .86 * Math.sin(a / RD)]), .014, 10), pipaH([[x - r * .92, y + .02, z + h - .01], [x, y + .02, z + h], [x + r * .92, y + .02, z + h - .01]], .012, 8), silinder(.035, .03, x, y + .022, z + h, 'y', 20)]), warna); K.add(`r_${id}roda_gagang`, gab([-1, 1].map(s => pipaH([[x + s * r * .97, y + .02, z + h - .03], [x + s * r * .93, y + .02, z + h + .07]], .018, 10))), KARET); K.poros[id] = [x, z + .02, -(y - .12)]; K.gerak[id] = ['x', -.22, .25]; K.poros[id + 'roda'] = [x, z + h, -y]; K.gerak[id + 'roda'] = ['z', -1.4, 1.4]; K.anak[id + 'roda'] = id; K.titik.pegang = [...(K.titik.pegang || []), [x - r, z + h, -y - .02], [x + r, z + h, -y - .02]]; }
export function pedal(K, n, x, y, z = 0, d = .13) { [-1, 1].forEach((s, i) => { const id = `pedal${n}${i + 1}`, px = x + s * d; K.add(`r_${id}_tapak`, gab([kotak(.095, .016, .13, px, y - .02, z + .25, .006, [-14, 0, 0]), ...deret(-.04, .04, 5).map(h => kotak(.085, .01, .008, px, y - .009 - h * .25, z + .25 + h, .002, [-14, 0, 0])), ...[-1, 1].map(q => pipa([[px + q * .035, y, z + .02], [px + q * .035, y - .03, z + .25]], .007))]), ALU); K.add('pedal_poros' + n, silinder(.012, .12, px, y, z + .025, 'x', 14), HIJAU_TUA); K.poros[id] = [px, z + .025, -y]; K.gerak[id] = ['x', -.3, .2]; }); }
/** kotak gas di dinding: n tuas berwarna; sisi s = arah dinding (tuas menghadap ke dalam) */
export function kotakGas(K, id, [x, y, z], { warna = [KUSUT, MERAH, KUNING], l = .3, w = .09 } = {}) { K.add(id + '_kotak', gab([`extrude2d([(${-l / 2},-.12),(${l / 2},-.12),(${l / 2},0),(${l * .2},.055),(${-l * .2},.055),(${-l / 2},0)], z0=${f(x - w / 2)}, z1=${f(x + w / 2)}) | rot(90,0,90) | move(0,${f(y)},${f(z)})`]), HIJAU_TUA); warna.forEach((b, i) => { const px = x + (i - (warna.length - 1) / 2) * (w / (warna.length + .2)), q = `${id}${i + 1}`, hh = .13 - i * .018; K.add(`r_${q}_tuas`, pipa([[px, y, z], [px, y - .015, z + .05 + hh * .6]], .005), KROM); K.add(`r_${q}_gagang`, i === 0 ? silinder(.016, .05, px, y - .018, z + .055 + hh * .6, 'x', 18) : bola(.013, .013, .013, px, y - .018, z + .055 + hh * .6, 14), b); K.add(id + '_celah', kotak(.007, l * .5, .004, px, y, z + .056), HITAM); K.poros[q] = [px, z, -y]; K.gerak[q] = ['x', -.55, .55]; }); K.titik.pegang = [...(K.titik.pegang || []), [x, z + .135, -y]]; }
/** kotak radio berkenop */
export const radio = (K, n, [x, y, z], [w, d, h], arah = 'y') => { K.add('radio_' + n, kotak(w, d, h, x, y, z, .008), KUSUT); const m = arah === 'y' ? (a, b, r) => silinder(r, .02, x + a * w, y + d / 2 + .008, z + b * h, 'y', 18) : (a, b, r) => silinder(r, .02, x + Math.sign(+arah) * (w / 2 + .008), y + a * d, z + b * h, 'x', 18); K.add('radio_kenop_' + n, gab([m(-.3, -.2, .014), m(0, -.2, .02), m(.3, -.2, .014), m(-.3, .25, .009), m(-.1, .25, .009)]), HITAM); K.add('radio_lampu_' + n, m(.3, .25, .009), M('skyglass', hex('#e0a43c'), .3)); };
export const rodaTrim = (K, id, [x, y, z], r = .09, sb = 'x') => { const T = b => (sb === 'x' ? `${b} | rot(0,90,0)` : `${b} | rot(90,0,0)`) + ` | move(${f(x)},${f(y)},${f(z)})`; K.add(`r_${id}_roda`, T(gab([`torus(${r},.011,segs=36,rings=8)`, ...[0, 60, 120].map(a => `box(${f(r * 1.95)},.012,.008) | rot(0,0,${a})`), silinder(.02, .035, 0, 0, 0, 'z', 18)])), KUSUT); K.add(`r_${id}_tanda`, T(gab([silinder(.008, .012, r * .97, 0, .012, 'z', 12)])), M('paint', hex('#e8e4d4'), .5)); K.add(id + '_dudukan', sb === 'x' ? kotak(.03, .05, r + .06, x - Math.sign(x) * -.02, y, z - r / 2, .006) : kotak(.05, .03, r + .06, x, y - .02, z - r / 2, .006), HIJAU_TUA); K.poros[id] = [x, z, -y]; K.gerak[id] = [sb === 'x' ? 'x' : 'z', 0, 99]; };
/** bidikan pantul: kotak + kaca miring */
export const bidikPantul = (K, [x, y, z]) => { K.add('bidik', gab([kotak(.09, .13, .06, x, y, z, .012), silinder(.032, .03, x, y + .02, z + .04, 'z', 24), kotak(.1, .02, .05, x, y + .075, z + .005, .008)]), KUSUT); K.add('bidik_kaca', `${kotak(.085, .004, .11, 0, 0, 0, .001)} | rot(-42,0,0) | move(${f(x)},${f(y - .01)},${f(z + .1)})`, BENING); K.add('bidik_lensa', silinder(.027, .004, x, y + .02, z + .056, 'z', 24), M('glass', hex('#4a5d66'), .1)); };
/** sayap dekat (r_luar): st = [[x, y tepi depan, tali busur, z, tebal]…] untuk kedua sisi */
export const sayapDekat = (K, st, warna) => K.add('r_luar_sayap', gab([-1, 1].map(s => sayap(s, st.map(q => [...q, .02, 0]), 12))), warna);
export { gab, badan, P2, luwes, pipaH };

/* ================= tambahan 063–077: jam berjarum gerak, lampu peringatan, kursi lontar, tuas mesin ================= */
// Tulisan di muka jam hanya angka 0–9, E, dan F. Dari mata pilot: kanan = −x, jadi putaran part 'z' positif = searah jarum jam.
/** kumpulan bentuk tanpa digabung (goresan tipis yang saling bersilang gagal kalau disatukan) */
export const kump = L => `[${L.join(',')}]`;
/** goresan angka di kotak 1 × 1,6 */
const GORES = { 0: [[0, 0], [1, 0], [1, 1.6], [0, 1.6], [0, 0]], 1: [[.2, 1.25], [.55, 1.6], [.55, 0]], 2: [[0, 1.6], [1, 1.6], [1, .85], [0, .75], [0, 0], [1, 0]], 3: [[0, 1.6], [1, 1.6], [.4, .9], [1, .8], [1, 0], [0, 0]], 4: [[.75, 0], [.75, 1.6], [0, .5], [1, .5]], 5: [[1, 1.6], [0, 1.6], [0, .9], [1, .9], [1, 0], [0, 0]], 6: [[1, 1.6], [0, 1.6], [0, 0], [1, 0], [1, .85], [0, .85]], 7: [[0, 1.6], [1, 1.6], [.35, 0]], 8: [[0, .8], [0, 1.6], [1, 1.6], [1, 0], [0, 0], [0, .8], [1, .8]], 9: [[1, .75], [0, .75], [0, 1.6], [1, 1.6], [1, 0], [0, 0]], E: [[1, 1.6], [0, 1.6], [0, .8], [.8, .8], [0, .8], [0, 0], [1, 0]], F: [[1, 1.6], [0, 1.6], [0, .8], [.8, .8], [0, .8], [0, 0]] };
/** teks angka di muka +y: pusat (x, z), tinggi t → daftar bentuk, bungkus dengan kump() */
export const angka = (teks, x, y, z, t, tebal = t * .13) => [...String(teks)].flatMap((c, i, A) => {
  const s = t / 1.6, geser = (i - (A.length - 1) / 2) * s * 1.55, T = GORES[c].map(([a, b]) => [x - (geser + (a - .5) * s), z + (b - .8) * s]);
  return T.slice(1).map((q, k) => { const p = T[k], dx = q[0] - p[0], dz = q[1] - p[1]; return `${kotak(Math.hypot(dx, dz) + tebal, .0008, tebal)} | rot(0,${f(-Math.atan2(dz, dx) * RD)},0) | move(${f((p[0] + q[0]) / 2)},${f(y)},${f((p[1] + q[1]) / 2)})`; });
});
const PUTIH_JAM = M('paint', hex('#ece8d6'), .55), MUKA_HITAM = M('paint', hex('#101213'), .6);
/** jam berjarum gerak. Sudut derajat searah jarum jam dari atas, dilihat pilot. jenis:
    'bensin': r_<id>_ satu jarum. Nol = penuh (+125°); kosong = −4,363 rad (−125°). Busur merah di dekat kosong.
    'tinggi': r_<id>a_ jarum panjang (satu putaran = 1.000 kaki), r_<id>b_ jarum pendek (satu putaran = 10.000 kaki). Nol = permukaan laut. */
export function jamGerak(K, id, [x, y, z], r, { jenis = 'bensin', bingkai = CAT('#0e0f10', .5) } = {}) {
  const di = (a, q, h) => [x - Math.sin(a / RD) * q * r, y + h * r, z + Math.cos(a / RD) * q * r], garis = (a, dalam, luar, w, h = .075) => `${kotak(w * r, .02 * r, (luar - dalam) * r)} | rot(0,${f(-a)},0) | move(${di(a, (dalam + luar) / 2, h).map(f).join(',')})`;
  K.add(`${id}_bingkai`, `${silinder(r, .3 * r, x, y + .1 * r, z, 'y', 44)} | cut(${silinder(.88 * r, .4 * r, x, y + .25 * r, z, 'y', 44)})`, bingkai);
  K.add(`${id}_gelang`, `torus(${f(.93 * r)},${f(.045 * r)},segs=44,rings=8) | rot(90,0,0) | move(${f(x)},${f(y + .25 * r)},${f(z)})`, bingkai);
  K.add(`${id}_muka`, silinder(.9 * r, .06 * r, x, y + .035 * r, z, 'y', 44), MUKA_HITAM);
  K.add(`${id}_sekrup`, gab([45, 135, 225, 315].map(a => silinder(.08 * r, .1 * r, ...di(a, 1.17, .02), 'y', 10))), KROM);
  const jarum = (nm, panjang, lebar, h, warna) => { const T = [[-lebar, -.2], [lebar, -.2], [lebar * .75, panjang * .72], [0, panjang], [-lebar * .75, panjang * .72]].map(([a, b]) => [a * r, b * r]);
    K.add(`r_${nm}_jarum`, `extrude2d(${P2(T)}, z0=${f(-.018 * r)}, z1=${f(.018 * r)}) | rot(90,0,0) | move(${f(x)},${f(y + h * r)},${f(z)})`, warna); K.poros[nm] = [x, z, -y]; };
  if (jenis === 'bensin') {
    K.add(`${id}_garis`, kump(deret(-125, 125, 21).map((a, i) => garis(a, i % 5 ? .7 : .6, .82, i % 5 ? .028 : .055))), PUTIH_JAM);
    K.add(`${id}_merah`, kump(deret(-121, -92, 9).map(a => garis(a, .835, .885, .075, .078))), M('paint', hex('#c5281c'), .5));
    K.add(`${id}_angka`, kump([['E', -152], ['F', 152]].flatMap(([t, a]) => { const p = di(a, .62, .072); return angka(t, p[0], p[1], p[2], .19 * r); })), PUTIH_JAM);
    // lambang pompa: kotak kecil berselang, supaya terbaca sebagai bensin
    K.add(`${id}_pompa`, kump([kotak(.17 * r, .02 * r, .24 * r, x, y + .072 * r, z + .4 * r), kotak(.24 * r, .02 * r, .035 * r, x, y + .072 * r, z + .265 * r), pipaH([[x - .085 * r, y + .072 * r, z + .47 * r], [x - .16 * r, y + .072 * r, z + .44 * r], [x - .16 * r, y + .072 * r, z + .31 * r], [x - .1 * r, y + .072 * r, z + .32 * r]], .014 * r, 6)]), PUTIH_JAM);
    K.add(`${id}_pompa_kaca`, kotak(.11 * r, .024 * r, .08 * r, x, y + .076 * r, z + .45 * r), MUKA_HITAM);
    // jarum digambar di 0° lalu diputar ke posisi penuh, supaya nol = penuh
    const n0 = K.isi.length; jarum(id, .76, .05, .13, M('paint', hex('#f4f0e2'), .45)); K.isi[n0].bentuk += ` | move(${f(-x)},${f(-y)},${f(-z)}) | rot(0,-125,0) | move(${f(x)},${f(y)},${f(z)})`; K.gerak[id] = ['z', -4.363, 0];
  } else {
    K.add(`${id}_garis`, kump(deret(0, 352.8, 50).map((a, i) => garis(a, i % 5 ? .77 : .69, .86, i % 5 ? .018 : .04))), PUTIH_JAM);
    K.add(`${id}_angka`, kump(deret(0, 324, 10).flatMap((a, i) => { const p = di(a, .54, .072); return angka(i, p[0], p[1], p[2], .19 * r); })), PUTIH_JAM);
    K.add(`${id}_celah`, kotak(.36 * r, .02 * r, .13 * r, x, y + .073 * r, z - .26 * r), M('paint', hex('#4a4c4a'), .5));
    jarum(id + 'b', .44, .085, .12, M('paint', hex('#f4f0e2'), .45)); jarum(id + 'a', .8, .042, .17, M('paint', hex('#f4f0e2'), .45)); ['a', 'b'].forEach(q => { K.gerak[id + q] = ['z', 0, q === 'a' ? 62.8 : 6.28]; });
  }
  K.add(`${id}_tutup`, silinder(.085 * r, .07 * r, x, y + .2 * r, z, 'y', 18), CAT('#26282a', .45)); K.add(`${id}_kenop`, silinder(.11 * r, .22 * r, ...di(135, 1.02, .3), 'y', 14), HITAM);
}
/** lampu peringatan: rumah gelap selalu tampak; r_<id>_nyala = kaca menyala, disembunyikan kalau padam. L = [[x, z]…] */
export function lampuPeringatan(K, id, L, y, [w, h], warna = '#ff3a1e') {
  K.add(id + '_rumah', gab(L.map(([x, z]) => kotak(w + .012, .022, h + .012, x, y + .008, z, .003))), CAT('#141516', .5)); K.add(id + '_kaca', gab(L.map(([x, z]) => kotak(w, .006, h, x, y + .02, z, .0015))), M('paint', hex('#4a1210'), .3));
  K.add(`r_${id}_nyala`, gab(L.map(([x, z]) => kotak(w + .002, .007, h + .002, x, y + .0225, z, .0015))), M('skyglass', hex(warna), .3)); K.poros[id] = [0, 0, 0];
}
/** tuas mesin besar berdampingan (n buah), poros di bawah, 0 = tengah, + = maju. s = arah pegangan luar */
export function tuasMesin(K, id, [x, y, z], { n = 2, jarak = .046, h = .15, lebar = .04, warna = KUSUT } = {}) {
  K.add(id + '_alas', gab([kotak(n * jarak + .035, .3, .03, x, y, z, .008), ...deret(-1, 1, n + 1).map(k => kotak(.006, .27, .012, x + k * n * jarak / 2, y, z + .018, .002))]), CAT('#2a2d2f', .6));
  for (let i = 0; i < n; i++) { const px = x + (i - (n - 1) / 2) * jarak, q = `${id}${i + 1}`; K.add(id + '_celah', kotak(.012, .24, .004, px, y, z + .0165), HITAM);
    K.add(`r_${q}_batang`, kotak(.009, .022, h, px, y, z + h / 2, .003), ALU); K.add(`r_${q}_gagang`, gab([kotak(lebar, .042, .062, px, y - .004, z + h + .012, .014), kotak(lebar * .8, .05, .02, px, y - .012, z + h + .042, .009)]), warna); K.add(`r_${q}_tombol`, silinder(.006, .01, px, y + .02, z + h + .02, 'y', 12), CAT('#a8aaa6', .5)); K.poros[q] = [px, z, -y]; K.gerak[q] = ['x', -.6, .6]; }
  K.titik.pegang = [...(K.titik.pegang || []), [x, +(z + h + .03).toFixed(3), -y]];
}
/** sakelar bertutup: r_<id>N_ tuas kecil, poros x; L = [[x, z]…] di muka y */
export function sakelarBesar(K, id, L, y) { K.add(id + '_dudukan', gab(L.flatMap(([x, z]) => [kotak(.03, .008, .05, x, y + .003, z, .003), silinder(.009, .014, x, y + .01, z, 'y', 14)])), CAT('#3a3e40', .5, .3)); L.forEach(([x, z], i) => { const q = `${id}${i + 1}`; K.add(`r_${q}_tuas`, `${gab([silinder(.0045, .036, 0, .018, 0, 'y', 12), bola(.0075, .0075, .0075, 0, .036, 0, 14)])} | rot(28,0,0) | move(${f(x)},${f(y + .012)},${f(z)})`, KROM); K.poros[q] = [x, z, -(y + .012)]; K.gerak[q] = ['x', 0, .98]; }); }
const LORENG = [M('paint', hex('#d9ae24'), .6), M('paint', hex('#17181a'), .7)];
/** gelang tarik berloreng kuning-hitam: titik jalur, diselang per ruas */
export const loreng = (K, nama, jalur, r = .009, ruas = 14) => { const T = deret(0, 1, ruas + 1).map(t => { const q = t * (jalur.length - 1), i = Math.min(jalur.length - 2, Math.floor(q)), u = q - i; return jalur[i].map((v, k) => v + (jalur[i + 1][k] - v) * u); }); [0, 1].forEach(w => K.add(`${nama}_${w ? 'hitam' : 'kuning'}`, kump(T.slice(1).map((q, i) => [i, pipa([T[i], q], r)]).filter(([i]) => i % 2 === w).map(q => q[1])), LORENG[w])); };
/** bantal empuk: tepi membulat di semua sisi (balok ber-bevel kelihatan bersudut dari dekat) */
export const bantal = (w, d, h, x, y, z, rx = 0, bulat = .3) => `${badan(deret(-1, 1, 11).map(t => { const a = Math.abs(t) ** 7, k = Math.sqrt(Math.max(.02, 1 - a)), u = 1 - bulat * (1 - k); return [t * d / 2, w / 2 * u, h / 2 * (.35 + .65 * k), h / 2 * (.35 + .65 * k), 0]; }), { n: 3.6, seg: 36 })} | rot(${f(rx)},0,0) | move(${f(x)},${f(y)},${f(z)})`;
/** kursi lontar jet: titik = alas duduk [x, y, z]; rel belakang, bantal parasut, sandaran kepala, dua gelang tarik muka, gelang tarik bawah, sabuk */
export function kursiLontar(K, n, [x, y, z], { w = .46, badan: B = CAT('#53595a', .65), jok = M('canvas', hex('#5d6348'), .95), tali = M('canvas', hex('#8b8f86'), .95) } = {}) {
  const b = y + .24;
  K.add('lontar_bak_' + n, gab([kotak(w, .46, .1, x, y, z - .09, .02), ...[-1, 1].map(s => `extrude2d([(-.23,-.1),(.26,-.1),(.3,.5),(.2,.5),(.1,.17),(-.21,.1)], z0=${f(x + s * w / 2 - .011)}, z1=${f(x + s * w / 2 + .011)}) | rot(90,0,90) | move(0,${f(y)},${f(z)})`)]), B);
  K.add('lontar_rangka_' + n, gab([...[-1, 1].map(s => kotak(.05, .06, 1.12, x + s * .15, b + .06, z + .42, .01, [-6, 0, 0])), kotak(.34, .035, .95, x, b + .035, z + .4, .01, [-6, 0, 0]), ...[.1, .5, .84].map(h => kotak(.38, .05, .05, x, b + .075 + h * .1, z + h, .01))]), B);
  K.add('lontar_rel_' + n, gab([-1, 1].map(s => pipa([[x + s * .09, b + .06, z - .38], [x + s * .09, b + .19, z + .95]], .02))), ALU);
  K.add('lontar_jok_' + n, kump([bantal(w - .05, .4, .085, x, y - .02, z), bantal(w - .1, .42, .09, x, y + .17, z + .28, 84)]), jok); K.add('lontar_parasut_' + n, bantal(w - .06, .2, .14, x, y + .2, z + .6, 84), M('canvas', hex('#6d7253'), .95)); K.add('lontar_jahitan_' + n, gab([-.09, 0, .09].map(a => kotak(.014, .004, .17, x + a, y + .131, z + .6, .001, [-6, 0, 0]))), tali);
  K.add('lontar_kepala_' + n, gab([kotak(.3, .13, .19, x, b + .02, z + .86, .035, [-6, 0, 0])]), CAT('#3a3e3f', .7)); K.add('lontar_bantal_' + n, bantal(.23, .14, .05, x, b - .055, z + .85, 84), CAT('#5c2f26', .8));
  [-1, 1].forEach(s => loreng(K, 'lontar_tarik_' + n, [[x + s * .025, b - .02, z + .965], [x + s * .03, b - .05, z + 1.0], [x + s * .075, b - .062, z + 1.005], [x + s * .12, b - .05, z + 1.0], [x + s * .125, b - .02, z + .965]], .0085, 9));
  loreng(K, 'lontar_bawah_' + n, [[x - .05, y - .215, z - .03], [x - .045, y - .235, z + .05], [x, y - .24, z + .07], [x + .045, y - .235, z + .05], [x + .05, y - .215, z - .03]], .008, 9);
  K.add('lontar_sabuk_' + n, gab([-1, 1].flatMap(s => [luwes([[x + s * .07, y + .125, z + .68], [x + s * .085, y + .1, z + .5], [x + s * .08, y + .08, z + .28], [x + s * .1, y + .02, z + .05]], .011, .04), luwes([[x + s * (w / 2 - .03), y + .1, z + .05], [x + s * .14, y - .02, z + .05], [x + s * .05, y - .1, z + .048]], .011, .04)])), tali); K.add('lontar_gesper_' + n, gab([-1, 1].flatMap(s => [kotak(.045, .012, .04, x + s * .08, y + .068, z + .3, .004), kotak(.04, .04, .012, x + s * .055, y - .095, z + .058, .003)])), KROM);
}
/** kaca depan tiga keping: kaca datar tengah A (bawah) → B (atas) = [setengah lebar, y, z], sayap samping melengkung ke busur = a => [x, y, z] (derajat, 0 kanan) */
export function kacaDepan(K, nama, { A, B, busur, a0 = 2, a1 = 70, r = .014, warna = HIJAU_TUA, kaca = BENING, lengkung = .05 }) {
  const L = t => A.map((v, i) => v + (B[i] - v) * t), sisi = (s, u, t) => { const a = L(t), b = busur(a0 + (a1 - a0) * t); return [0, 1, 2].map(i => (a[i] * (1 - u) + b[i] * u + (i ? 0 : lengkung * Math.sin(u * Math.PI) * (1 - t * .6))) * (i ? 1 : s)); }, t3 = p => `(${p.map(f).join(',')})`;
  kacaDatar(K, nama, [[[-A[0], A[1], A[2]], [A[0], A[1], A[2]], [B[0], B[1], B[2]], [-B[0], B[1], B[2]]]], { cermin: false, r, warna, kaca });
  [-1, 1].forEach(s => { K.add(nama + '_samping', `sheet([${deret(0, 1, 9).map(t => { const b = deret(0, 1, 7).map(u => t3(sisi(s, u, t))); return `[${(s > 0 ? b : b.reverse()).join(',')}]`; }).join(',')}], t=.007)`, kaca); K.add(nama + '_ambang', pipaH(deret(0, 1, 6).map(u => sisi(s, u, 0)), r, 8), warna); });
  K.add(nama + '_busur', pipaH(deret(a0, 180 - a0, 27).map(busur), r * 1.35, 10), warna);
  K.add(nama + '_atap', `sheet([${[0, 1].map(u => `[${deret(0, 1, 9).map(t => { const b = busur(a1 + (180 - 2 * a1) * t), a = [B[0] * (1 - 2 * t), B[1], B[2]]; return t3(a.map((v, i) => v * (1 - u) + b[i] * u)); }).join(',')}]`).join(',')}], t=.009)`, warna);
  /** titik di kaca tengah: u −1..1, v 0 bawah..1 atas, d = jarak ke arah pilot */
  const di = (u, v, d = 0) => { const q = L(v), n = [0, A[2] - B[2], B[1] - A[1]], p = Math.hypot(...n); return [u * q[0], q[1] - n[1] / p * d, q[2] - n[2] / p * d]; };
  /** titik di kaca samping: s sisi ±1, u 0 tepi kaca tengah..1 busur, v 0 bawah..1 atas */ di.sisi = sisi; return di;
}
/** dasar kokpit pemburu satu awak bermesin bundar: kulit, lantai, kaca depan, kanopi geser, punggung, kursi, tongkat, pedal, konsol, tudung, hidung, sayap dekat. Papan jam ditambah kit masing-masing.
    st = penampang kabin; depan = { A, B, y, w, h } (lihat kacaDepan; busur di y); kanopi = penampang; hidung = penampang badan(); sayap = stasiun sayapDekat. → { kaca, busur, zs } */
export function dasarPemburu(K, { zs = 1.0, st, dalam, tua, luar, gading, depan: D, kanopi, punggung, hidung, sayap: S, rel = [2, 48, 90, 132, 178], rk = .013, kursi: ks = [0, .2, .52], lebarKursi = .42, yPedal = -.62, konsol = .405, buka = -.75 }) {
  const w0 = st[1][1]; kabin(K, { st, dalam, luar, gading });
  K.add('lantai', gab([...[-1, 1].map(s => kotak(.17, 1.1, .02, s * .13, -.2, .14, .004)), kotak(.56, .5, .015, 0, .35, .13, .004)]), ALU); K.add('ambang', gab([-1, 1].map(s => pipaH(st.map(q => [s * q[1], q[0], zs]), .019, 8))), tua);
  const busur = a => titikCincin([D.y, D.w, D.h, zs + .01, .82], a), kaca = kacaDepan(K, 'depan', { A: D.A, B: D.B, busur, warna: tua, r: .013 });
  K.add('dek_depan', `sheet([${[st[0][0] - .06, st[0][0] + .12, st[0][0] + .26, -.56].map(y => `[${deret(-1, 1, 13).map(k => `(${f(k * (w0 + .015))},${f(y)},${f(zs + .005 + .06 * (1 - k * k))})`).join(',')}]`).join(',')}], t=.012)`, luar);
  K.add('tudung', `sheet([${[-.8, -.68, -.55].map((y, i) => `[${deret(-1, 1, 13).map(k => `(${f(k * (w0 - .035))},${y},${f(zs - .018 + .05 * (1 - k * k) - .002 * i)})`).join(',')}]`).join(',')}], t=.012)`, KUSUT); K.add('tudung_tepi', pipaH(deret(-1, 1, 13).map(k => [k * (w0 - .035), -.55, zs - .022 + .05 * (1 - k * k)]), .009, 8), KARET);
  kacaCincin(K, 'r_kanopi', { st: kanopi, a0: 2, a1: 178, rel, r: rk, warna: tua }); const k0 = kanopi[0], zp = zs + .01 + k0[2]; K.add('r_kanopi_pegangan', gab([pipaH([[-.1, k0[0] + .02, zp - .03], [-.1, k0[0] + .05, zp - .07], [.1, k0[0] + .05, zp - .07], [.1, k0[0] + .02, zp - .03]], .009, 8), ...[-1, 1].map(s => kotak(.02, .09, .035, s * (k0[1] - .015), k0[0] + .1, zs + .05, .006))]), CAT('#8b2f27', .55)); K.poros.kanopi = [0, 0, 0]; K.gerak.kanopi = ['pz', buka, 0];
  K.add('rel_kanopi', gab([-1, 1].map(s => kotak(.018, 1.7, .02, s * (w0 - .02), .45, zs + .008, .004))), ALU);
  if (punggung) { K.add('punggung', kulitCincin(punggung.map(([y, w, h]) => [y, w, h, zs, .84]), 0, 180, .014, 21), luar); const [y, w, h] = punggung[0]; K.add('sekat_atas', `extrude2d(${P2(deret(0, 180, 21).map(a => { const [x, , z] = titikCincin([0, w - .004, h - .004, zs, .84], a); return [x, z]; }))}, z0=${f(-y - .03)}, z1=${f(-y - .01)}) | rot(90,0,0)`, dalam); }
  K.add('sandar_kepala', bantal(.19, .15, .08, 0, ks[1] + .33, 1.31, 84), CAT('#4a3a2c', .8)); kursi(K, 'pilot', ks, { w: lebarKursi, sandar: .68, warna: dalam }); tongkat(K, 'tongkat', [0, -.18, .14], .56); pedal(K, '', 0, yPedal, .1, .15);
  K.add('konsol', gab([-1, 1].map(s => kotak(.115, .95, .28, s * konsol, -.02, .65, .02))), dalam); K.add('konsol_atas', gab([-1, 1].map(s => kotak(.095, .42, .012, s * konsol, .17, .797, .003))), KUSUT); K.add('konsol_kenop', gab([-1, 1].flatMap(s => deret(.02, .32, 5).map(y => silinder(.013, .02, s * konsol, y, .81, 'z', 16)))), HITAM);
  K.add('selang_oksigen', luwes([[-konsol, .3, .7], [-.33, .34, .82], [-.25, .3, .78], [-.2, .32, .66]], .014, .03), KARET); K.add('pipa_dinding', gab([[1, .84, .008], [1, .5, .011], [-1, .5, .01], [-1, .42, .008]].map(([s, z, r]) => pipaH(st.map(q => { const c = Math.sqrt(Math.max(.1, 1 - ((zs - z) / q[2]) ** 2)); return [s * q[1] * Math.min(.97, c ** (q[4] ?? 1) * .97), q[0] + (q === st[0] ? .03 : q === st.at(-1) ? -.03 : 0), z]; }), r, 6))), ALU);
  K.add('hidung', badan(hidung, { n: 2, seg: 44 }), luar); sayapDekat(K, S, luar);
  K.titik.duduk = [[0, +(ks[2] + .04).toFixed(2), +(.03 - ks[1]).toFixed(2), Math.PI, 'pilot']]; K.titik.kamera = [[0, 1.26, -.28, 0, .98, 1], [.3, 1.35, -.38, -.1, .9, .8], [0, 1.3, .3, 0, 1.2, -.6]];
  return { kaca, busur, zs };
}
