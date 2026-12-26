// Kaca bening + ruang berisi untuk badan yang tadinya pejal (kendaraan rudal, radar, dan meriam gerak). Dipanggil di AKHIR resep aset.
// Kendaraan beroda berkabin kaca memakai jalan lain: laps() / lambung({ jendela }) di kit-alut-roda*.mjs.
import { kotak, prismaX, silinder, DUA, P, f, HITAM, BENING, KANVAS_TUA, BESI, CAT, kursi, kemudi, pedal, papanJarum } from './alat-perang.mjs';

const KOTAK = /box\(([-\d.]+),([-\d.]+),([-\d.]+)\)( \| bevel\([^)]*\))?/;
// loreng menempel di luar badan: rongganya sedikit lebih lega supaya dinding dalam hanya satu warna dan tidak berkedip
const lega = r => [[.015, 0, 0], [-.015, 0, 0], [0, .015, 0], [0, -.015, 0], [0, 0, .015], [0, 0, -.015]].map(d => `${r} | move${P(...d)}`);
/**
 * badan = regex nama bagian yang dilubangi (kulit, lorengnya, daun pintu di balik kaca) · ruang = [bentuk rongga…] · kaca = regex nama kaca (harus kotak pipih)
 * bingkai = bahan bingkai · buang = regex bagian yang tidak dipakai lagi · geser = { namaKaca: titik => titik } untuk kaca yang melayang · pangkas = potong tepi atas pelat ombak (m) supaya tidak menutup kaca · dalam = panjang lubang
 */
export function ruangKaca(K, { badan, ruang = [], kaca, bingkai = HITAM, buang, geser = {}, pangkas, dalam = .7, tebal = .016, rim = .035 }) {
  if (buang) K.isi = K.isi.filter(q => !(q.nama && buang.test(q.nama)));
  if (pangkas) { const q = K.isi.find(e => e.nama === 'ombak'); q.bentuk = q.bentuk.replace(/^box\(([^,]+),([^,]+),([^)]+)\)(.*?) \| rot/, (_, a, b, c, s) => `box(${a},${b},${f(c - pangkas)})${s} | move(0,0,${f(-pangkas / 2)}) | rot`); }
  const L = K.isi.filter(q => q.nama && kaca.test(q.nama)), lubang = [];
  if (!L.length) throw new Error('ruangKaca: tidak ada kaca ' + kaca);
  for (const q of L) {
    if (geser[q.nama]) q.titik = q.titik.map(geser[q.nama]);
    const m = q.bentuk.match(KOTAK); if (!m) throw new Error('kaca bukan kotak: ' + q.nama);
    const u = m.slice(1, 4).map(Number), t = u.indexOf(Math.min(...u)), ubah = (d, e) => `box(${u.map((v, i) => f(i === t ? d : v + e)).join(',')})`, sisa = q.bentuk.slice(m.index + m[0].length), S = a => a + sisa;
    const cincin = `${ubah(u[t] + tebal, .05)} | cut(${ubah(1, -2 * rim)})`;
    for (const [i, p] of (q.titik || [null]).entries()) { const r = q.putar?.[i]; lubang.push(S(ubah(dalam, -2 * rim)) + (r ? ` | rot${P(...r)}` : '') + (p ? ` | move${P(...p)}` : '')); }
    q.bentuk = S(ubah(Math.min(u[t], .025), 0)); q.bahan = BENING;
    if (q.titik) K.ulang(q.nama + '_bingkai', S(cincin), q.titik, bingkai, q.putar); else K.add(q.nama + '_bingkai', S(cincin), bingkai);
  }
  const B = K.isi.filter(q => q.nama && badan.test(q.nama) && !kaca.test(q.nama)); if (!B.length) throw new Error('ruangKaca: tidak ada badan ' + badan);
  for (const q of B) { if (q.titik) throw new Error('badan berulang: ' + q.nama); if (q.kulit) q.cuts.push(...ruang, ...lubang); else q.bentuk += [...(/_loreng\d+$/.test(q.nama) ? ruang.flatMap(lega) : ruang), ...lubang].map(b => ` | cut(${b})`).join(''); }
  return B.map(q => q.nama);
}
/** daftarkan titik duduk (kit rudal dan kit meriam beda bentuk panggilannya) supaya cek-awak ikut memeriksa kepala */
const duduk = (K, x, y, z, siapa, lantai, r, a) => { const ry = r * Math.PI / 180, induk = a.match(/^r_([a-z0-9]+)_/)?.[1]; if (K.D) K.duduk(x, y, z, siapa, { lantai, maju: .4, ...(induk ? { induk } : {}) }, ry); else if (K.orang) K.orang('duduk', x, y, z, siapa, ry); };
/** jok tetap + setir + dasbor. a = awalan nama part (mis. 'r_radar_'), jok = [[x, y, z, putar°]…], lantai = z lantai */
export function isiSopir(K, { a = '', jok, lantai, setir, dasbor, siapa, w = .44, sandar = .5, bahan = KANVAS_TUA, d = .42 }) {
  jok.forEach(([x, y, z, r = 0]) => K.taruh(a + 'jok', [x, y, z], r, kursi({ h: z - lantai, w, d, sandar, bahan, kaki: 'kotak', tb: Math.min(.08, z - lantai - .03) })));
  if (siapa !== false) jok.forEach(([x, y, z, r = 0], i) => duduk(K, x, y, z, siapa?.[i] ?? (setir ? (Math.abs(x - setir[0]) < .2 ? 'sopir' : 'komandan') : 'awak'), lantai, r, a));
  if (dasbor) { const [y, z, wd, x = 0] = dasbor; K.add(a + 'dasbor', `${prismaX([[y - .2, z - .1], [y, z - .1], [y + .02, z], [y - .06, z + .1], [y - .2, z + .1]], x - wd / 2, x + wd / 2)} | bevel(sharp,0.012)`, HITAM); if (setir) K.taruh(a + 'dasbor_jam', [setir[0], y + .012, z - .01], 0, papanJarum(.32, .12, [[-.1, 0, .042, -40], [.1, 0, .042, 30], [0, .01, .028, 60]])); }
  if (setir) { const [x, y, z, r = .18] = setir; K.taruh(a + 'setir', [x, y, z], 0, kemudi(r, -50, Math.min(.4, (z - lantai) * .8))); K.taruh(a + 'pedal', [x, y - .14, lantai + .01], 0, pedal(3, .1)); }
}
const LEMARI = CAT('#7f877d', .6), LAYAR = CAT('#20343a', .25), TOMBOL = CAT('#c9a23a', .5);
/** meja kendali menempel dinding: rak alat bermuka ke arah r° (0 = operator duduk di sisi +y menghadap −y) + kursinya. w lebar, h tinggi rak dari lantai */
export function mejaKendali(K, n, [x, y, z], r = 0, { w = .9, h = 1.2, kursiDi = .62, jok = .42, d = .3 } = {}) {
  K.taruh(n + '_meja', [x, y, z], r, L => {
    L.add('rak', `${prismaX([[0, .02], [d + .22, .02], [d + .22, .06], [d, .1], [d, .62], [d + .28, .66], [d + .28, .7], [d, .74], [d - .06, h], [0, h]], -w / 2, w / 2)} | bevel(sharp,0.01)`, LEMARI);
    const nx = Math.max(1, Math.round(w / .42)); const X = [...Array(nx)].map((_, i) => ((i + .5) / nx - .5) * w * .94);
    L.ulang('layar', `${kotak(w / nx * .74, .03, Math.min(.26, (h - .8) * .7), 0, 0, 0, .008)}`, X.map(q => [q, d - .024, .76 + (h - .8) * .5]), LAYAR);
    L.ulang('tombol', kotak(.03, .03, .014, 0, 0, 0), X.flatMap(q => [-.09, -.03, .03, .09].map(e => [q + e, d + .16, .704])), TOMBOL);
  });
  if (kursiDi) { const a = r * Math.PI / 180, q = d + kursiDi; K.taruh(n + '_jok', [x - Math.sin(a) * q, y + Math.cos(a) * q, z + jok], r, kursi({ h: jok, w: .4, d: .38, sandar: .42, bahan: KANVAS_TUA, kaki: 'kotak', tb: .06 })); duduk(K, x - Math.sin(a) * q, y + Math.cos(a) * q, z + jok, 'operator', z, r, n); }
}
/** deret lemari alat elektronik: titik = [[x, y, putar°]…] di lantai z */
export function lemariAlat(K, n, titik, z, { w = .55, d = .4, h = 1.3 } = {}) {
  K.ulang(n + '_lemari', kotak(w, d, h, 0, 0, h / 2, .012), titik.map(([x, y]) => [x, y, z]), LEMARI, titik.map(([, , r = 0]) => [0, 0, r]));
  const muka = q => titik.map(([x, y, r = 0]) => { const a = r * Math.PI / 180; return [x - Math.sin(a) * (d / 2 + .006), y + Math.cos(a) * (d / 2 + .006), z + q]; });
  for (const [i, q] of [.3, .55, .8].entries()) K.ulang(`${n}_panel${i}`, kotak(w * .84, .02, h * .2, 0, 0, 0, .006), muka(h * q), i % 2 ? HITAM : BESI, titik.map(([, , r = 0]) => [0, 0, r]));
}
/** bangku kanvas memanjang di dua sisi, orang menghadap ke tengah */
export const bangkuDuaSisi = (K, n, { x, y0, y1, z, lantai, w = .34 }) => DUA.forEach(([s, sd]) => { K.add(`${n}_bangku_${sd}`, `${kotak(w, y1 - y0, .05, s * x, (y0 + y1) / 2, z - .025, .01)} | add(${kotak(.03, y1 - y0, .34, s * (x + w / 2 - .015), (y0 + y1) / 2, z + .3, .008)})`, KANVAS_TUA); K.ulang(`${n}_bangku_kaki_${sd}`, kotak(w * .8, .04, z - .05 - lantai), [y0 + .15, y1 - .15].map(y => [s * x, y, (z - .05 + lantai) / 2]), HITAM); });
export { silinder, BENING };
/** rongga badan lapis baja bermuka miring (ranrod/ranpur): y0 ujung depan, hidung panjang muka miring, zd lantai badan, z1 atap, zh tinggi ujung depan, x0..x1 */
export function potongBaja(y0, hidung, zd, z1, zh, xa, xb, ekor = 1.55) { const kz = y => zh + (z1 - zh) * (y - y0) / hidung - .09, a = y0 + hidung * .42, y1 = y0 + hidung; return prismaX([[a, zd + .06], [a, kz(a)], [y1 + .03, z1 - .06], [y1 + ekor, z1 - .06], [y1 + ekor, zd + .06]], xa, xb); }
export const ruangBaja = (y0, hidung, zd, z1, zh, x) => [potongBaja(y0, hidung, zd, z1, zh + .04, -x, x)];
export { kotak, prismaX, DUA, CAT, HITAM };
export { prismaY } from './alat-perang.mjs';
