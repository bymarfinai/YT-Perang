// Alat bersama kit rudal gelombang 2 (-20 … -26). Tidak mengekspor DATA; hanya mengumpulkan fungsi kit lama dan beberapa bentuk kecil baru.
import { kotak, silinder, prismaX, prismaY, pipa, bubut, bubutY, pita, deret, P, DUA, CAT, BESI, BAJA_TUA, KROM, HITAM, KANVAS_TUA } from './alat-perang.mjs';
import { gab, rudalTegak, loreng, kisiTitik } from './kit-alut-rudal.mjs';
import { berkas as _berkas, ranpur as _ranpur, kubahMenara } from './kit-alut-rudal-3.mjs';
import { LARAS, laras } from './kit-alut-rudal-12.mjs';
import { blokPeti as _blokPeti } from './kit-alut-rudal-7.mjs';
export * from './alat-perang.mjs';
export { buatDaftar, sasis, kabin, kabinDatar, kabinBonet, kabinBelah, kabinRendah, petiSamping, tangkiSolar, dongkrak, kisi, pagar, tanggaTegak, rudalTegak, tabung, loreng, lambungRantai, palkaKecil, periskopLuar, kisiTitik, menaraKisi, panelRadar, piring, dudukanPeluncur, peluncurPipa, pipaRoket, pod, roketSiap, rodaTruk, gab, gelap, muda, HIJAU, HIJAU_NATO, PASIR, ZAITUN, ABU, PUTIH, KUNING, MERAH, ALU, SELANG, RUDAL_PUTIH, RUDAL_HIJAU, RUDAL_ABU } from './kit-alut-rudal.mjs';
export { tel, buaian, kapsul, gandeng, badanAmfibi } from './kit-alut-rudal-2.mjs';
export { diRel, penegak, keretaAlas, ranrod, kubahMenara, mobilTaktis } from './kit-alut-rudal-3.mjs';
export { pembawa, ruangAlat } from './kit-alut-rudal-6.mjs';
export { optik } from './kit-alut-rudal-7.mjs';
export { truk, kabinMuka, kabinMoncong, kabinBajaRantai, meja, BETON, BAJA_POLOS, GADING, HULU_GELAP } from './kit-alut-rudal-10.mjs';
export { tempel } from './kit-alut-rudal-11.mjs';
export { LARAS, laras, asap, kotakTabung } from './kit-alut-rudal-12.mjs';

export const NOL = [0, 0, 0], BARING = [90, 0, 0], TEGAK = ['x', 0, -Math.PI / 2], PUTAR = ['y', -Math.PI, Math.PI], RAD = Math.PI / 180;
export const LORENG_HIJAU = ['#6f6040', '#2f3a2a'], LORENG_PASIR = ['#8a6f48', '#6c6a48'], LORENG_NATO = ['#5c4a38', '#2c3229'];

/** Ringkasan rudalTegak untuk badan lurus: R jari, L panjang, b bahan. h = panjang hidung, bh = bahan hidung, j = bentuk, t = ketumpulan, s = sirip, g = [z] pita, n = nosel, atas = [z, R2, bahan] tingkat atas yang lebih ramping/gemuk */
export const sp = (R, L, b, { h = R * 5, bh = b, j = 'ogif', t, s = [], g = [], gb, n, atas, seg = 26 } = {}) => {
  const r2 = atas ? atas[1] : R, bA = atas?.[2] || b, z1 = L - h, ruas = atas ? [[0, R, atas[0], R, b], [atas[0], R, atas[0] + Math.abs(R - r2) * 1.6 + .01, r2, bA], [atas[0] + Math.abs(R - r2) * 1.6 + .01, r2, z1, r2, bA]] : [[0, R, z1, R, b]];
  return { seg, ruas, hidung: [z1, r2, h, bh, j, t], sirip: s, gelang: g.map(z => [z, Math.max(.05, R * .1), atas && z > atas[0] ? r2 : R, gb]), nosel: n };
};
/** Daun atap kiri-kanan (part <id>l/<id>r) menutup palung selebar w di z; membuka keluar */
export function daunAtap(K, { y0, y1, z, w, cat, cat2, n = 6, id = 'atap', buka = 1.9 }) {
  DUA.forEach(([s, m]) => {
    K.add(`r_${id}${m}_daun`, kotak(w / 2 - .015, y1 - y0, .06, s * w / 4, (y0 + y1) / 2, z, .012), cat);
    K.ulang(`r_${id}${m}_rusuk`, kotak(w / 2 - .1, .06, .04), deret(y0 + .2, y1 - .2, n).map(y => [s * w / 4, y, z + .045]), cat2);
    K.part(id + m, [s * w / 2, (y0 + y1) / 2, z], { gerak: ['z', 0, -s * buka] });
  });
}
/** Telinga engsel dari poros dongak ke dasar wadah */
export const telinga = (K, x, yp, zp, zAtas, cat) => K.add('r_peluncur_telinga', gab(DUA.map(([s]) => prismaX([[yp - .14, zp - .12], [yp + .14, zp - .12], [yp + .32, zAtas], [yp - .32, zAtas]], s * x - .04, s * x + .04))), cat);
/** Rel kereta api + bantalan sepanjang L */
export function relKereta(K, L) {
  K.ulang('bantalan', kotak(2.5, .24, .14, 0, 0, .07, .02), deret(-L / 2 + .2, L / 2 - .2, Math.round(L / .75)).map(y => [0, y, 0]), CAT('#5b4c3c', .9));
  K.add('rel', gab(DUA.map(([s]) => `${kotak(.07, L, .05, s * .72, 0, .275, .01)} | add(${kotak(.02, L, .1, s * .72, 0, .2)}) | add(${kotak(.14, L, .02, s * .72, 0, .15)})`)), BESI);
}
/** Bogi dua gandar di y = yb; id roda kereta = roda<2i>, roda<2i+1>. r = jari-jari roda */
export function bogi(K, i, yb, { r = .46, d = .9 } = {}) {
  K.add('bogi' + i, `${gab(DUA.map(([s]) => prismaX([[yb - d - .45, r + .16], [yb - d - .2, r + .49], [yb + d + .2, r + .49], [yb + d + .45, r + .16], [yb + d * .5, r + .09], [yb - d * .5, r + .09]], s * .92 - .07, s * .92 + .07)))} | add(${kotak(1.9, .4, .3, 0, yb, r + .44, .04)})`, BAJA_TUA);
  [-d, d].forEach((q, j) => { const id = `roda${i * 2 + j}`, z = r + .3; K.add(`r_${id}_bandar`, `${gab(DUA.map(([s]) => `${silinder(r, .12, s * .74, yb + q, z, 'x', 26)} | add(${silinder(r + .04, .035, s * .665, yb + q, z + .02, 'x', 26)})`))} | add(${silinder(.07, 1.9, 0, yb + q, z, 'x', 12)})`, BESI); K.part(id, [0, yb + q, z], { gerak: ['x', 0, 25] }); });
}
/** Sadel setengah lingkaran di part peluncur untuk rudal telanjang jari R, pusat z, dasar zb */
export const sadel = (K, ys, z, R, zb, cat) => K.ulang('r_peluncur_sadel', prismaY([[-R * 1.02, zb - z], [R * 1.02, zb - z], [R * .95, -R * .3], ...deret(-22, -158, 9).map(t => [R * .995 * Math.cos(t * RAD), R * .995 * Math.sin(t * RAD)]), [-R * .95, -R * .3]], -.09, .09), ys.map(y => [0, y, z]), cat);
/** Tabung selubung bergelang yang diangkat derek (tidak menegak): part `id` geser ke atas */
export const angkatan = (K, id, p, tinggi = 12) => K.part(id, p, { gerak: ['py', 0, tinggi] });
/** Tiang antena teleskopik di part `id`: alas (x, y, z), ruas naik h; isi(K, awalan, zPuncak) menggambar kepala antena */
export function tiangNaik(K, id, x, y, z, { r = .09, L = 2.6, naik = L * .9, induk, cat = CAT('#5c6254') } = {}) {
  K.add('selubung_' + id, `${silinder(r * 1.35, L * .96, x, y, z + L * .48, 'z', 16)} | add(${kotak(r * 5, r * 5, .06, x, y, z + .03, .01)})`, cat);
  K.add(`r_${id}_batang`, silinder(r, L, x, y, z + L * .54, 'z', 14), KROM);   // naik paling jauh .9 L supaya pangkalnya tetap di selubung
  K.part(id, [x, y, z + L], { induk, gerak: ['py', 0, naik] });
}
/** Rak kabel/pipa melintang pada dinding kotak: hiasan supaya sisi panjang tidak polos */
export const rusukSisi = (K, n, hw, y0, y1, z0, z1, jumlah, cat) => K.ulang(n, kotak(.05, .08, z1 - z0, 0, 0, 0, .01), DUA.flatMap(([s]) => deret(y0, y1, jumlah).map(y => [s * hw, y, (z0 + z1) / 2])), cat);
/** Pintu ruang alat berjajar (dinding x = ±hw) */
export const pintuSisi = (K, n, hw, ys, z, w, h, cat) => K.ulang(n, `${kotak(.03, w, h, 0, 0, 0, .012)} | add(${kotak(.06, .04, .2, 0, w * .36, 0)}) | add(${kotak(.045, w * .5, .03, 0, 0, h * .3)})`, DUA.flatMap(([s]) => ys.map(y => [s * hw, y, z])), cat);
/** Gambar rudalTegak(q) di dalam letak() yang sudah punya bagian tambahan (pita, petak, saluran) */
export const rudalTegakX = (q, X) => rudalTegak(q)(X);

/** K yang melewati daftar kosong: peti atau tabung tunggal tidak punya "muka lain" */
const lewatKosong = K => { const Q = Object.create(K); Q.ulang = (n, b, l, ...r) => (l.length ? K.ulang(n, b, l, ...r) : null); return Q; };
export const blokPeti = (K, o) => _blokPeti(lewatKosong(K), o), berkas = (K, o) => _berkas(lewatKosong(K), o);

const PANEL = CAT('#6d7468'), KULIT_RADAR = CAT('#a5a893', .6);
/** Menara bersudut (poli) di part alas + loreng + cincin (bentuk sama dengan kit -13, yang tidak mengekspornya) */
export function menara(K, { poli, y, z, t, k = .86, cat, cat2, LR, benih = 4, cincin = .95, potong = '', id = 'alas' }) {
  const kb = kubahMenara(poli, z + .1, z + t, k) + potong, xs = poli.map(p => p[0]), ys = poli.map(p => p[1]); K.add(`r_${id}_menara`, kb, cat); if (LR) loreng(K, `r_${id}_menara`, kb, [0, (Math.min(...ys) + Math.max(...ys)) / 2, z + t / 2 + .05], [Math.max(...xs), (Math.max(...ys) - Math.min(...ys)) / 2, t / 2 - .05], LR, { benih, n: 2 });
  K.add(`r_${id}_cincin`, `${bubut([[0, 0], [cincin, 0], [cincin, .12], [0, .12]], 30)} | move${P(0, y, z)}`, cat2); K.part(id, [0, y, z], { gerak: PUTAR });
}
/** Radar cari di tiang berputar (part radar): 'batang' | 'panel' | 'lengkung' */
export function radarCari(K, x, y, z, { w = 1.4, h = .4, tiang = .3, bentuk = 'batang', cat, cat2, induk = 'alas', id = 'radar' } = {}) {
  const a = `r_${id}_`, q = z + tiang + h / 2 + .06; K.add(a + 'tiang', `${silinder(.09, tiang, x, y, z + tiang / 2, 'z', 14)} | add(${kotak(.34, .3, .16, x, y, z + tiang, .03)})`, cat2);
  if (bentuk === 'batang') K.add(a + 'muka', `${kotak(w, .24, h, x, y, q, .05)} | add(${kotak(w * .92, .03, h * .6, x, y - .13, q, .01)})`, KULIT_RADAR);
  else if (bentuk === 'panel') { K.add(a + 'badan', kotak(w, .18, h, x, y, q, .04, [-12, 0, 0]), cat); K.add(a + 'muka', kotak(w * .9, .02, h * .86, x, y - .105, q + .025, .03, [-12, 0, 0]), PANEL); }
  else { K.add(a + 'muka', prismaX(pita([[y + .1, q - h / 2], [y - .02, q - h * .25], [y - .05, q], [y + .02, q + h * .28], [y + .18, q + h / 2]], .03), x - w / 2, x + w / 2), KULIT_RADAR); K.ulang(a + 'rusuk', prismaX(pita([[y + .14, q - h / 2 + .03], [y + .03, q - h * .25], [y, q], [y + .07, q + h * .28], [y + .22, q + h / 2 - .03]], .05), -.015, .015), deret(x - w * .42, x + w * .42, 5).map(u => [u, 0, 0]), cat2); K.add(a + 'corong', `${pipa([[x, y, q - h / 2 - .02], [x, y - .42, q - h * .4], [x, y - .46, q - .05]], .025)} | add(${kotak(w * .4, .07, .08, x, y - .46, q, .02)})`, HITAM); }
  K.part(id, [x, y, z], { induk, gerak: PUTAR });
}
/** Kotak n×m rudal kecil yang ikut dongak bersama `induk` */
export function kotakIkut(K, a, n, x, z, y0, y1, { w = .44, h = .4, r = .075, kolom = 2, baris = 2, cat, cat2 }) { K.add(a + 'kotak' + n, kotak(w, y1 - y0, h, x, (y0 + y1) / 2, z, .03), cat); K.ulang(a + 'mulut' + n, bubutY([[0, -.02], [r, -.02], [r, .03], [r * .8, .03], [r * .75, .01], [0, .01]], 0, 0, 0, 14), kisiTitik(kolom, baris, w / kolom * .92, h / baris * .92, x, z).map(([p, q]) => [p, y0, q]), HITAM); K.ulang(a + 'pita' + n, kotak(w + .03, .05, h + .03, 0, 0, 0, .01), [y0 + .3, y1 - .3].map(y => [x, y, z]), cat2); }
/** Meriam kembar 23 mm berjok dua: pusat (0, y), lantai putar z. Part alas (putar) + laras (dongak). rudal = pasang dua tabung rudal di atas */
export function kembar23(K, { y, z, cat, cat2, lantai = z, rudal, kamera, naik = -1.45, turun = .06, putar = PUTAR }) {
  const zp = z + .78; K.add('r_alas_meja', `${bubut([[0, 0], [.46, 0], [.46, .08], [.3, .12], [.3, .26], [0, .26]], 24)} | move${P(0, y, z)} | add(${gab(DUA.map(([s]) => prismaX([[y - .3, z + .2], [y + .42, z + .2], [y + .16, zp + .08], [y - .14, zp + .08]], s * .27 - .03, s * .27 + .03)))}) | add(${kotak(.56, .5, .06, 0, y + .1, z + .24)})`, cat); K.part('alas', [0, y, z], { gerak: putar });
  K.add('r_laras_buaian', `${kotak(.4, .95, .2, 0, y + .02, zp + .02, .03)} | add(${silinder(.07, .74, 0, y, zp, 'x', 16)})`, cat2); DUA.forEach(([s, n]) => { K.add('r_laras_badan' + n, `${kotak(.14, .95, .18, s * .15, y + .1, zp + .14, .02)}`, HITAM); K.add('r_laras_pipa' + n, laras(s * .15, y - .36, zp + .14, 1.88, .024, { peredam: 'corong', selubung: .25 }), LARAS); K.add('r_laras_peti' + n, `${kotak(.3, .5, .36, s * .5, y - .08, zp + .1, .03)} | add(${kotak(.16, .16, .08, s * .28, y - .05, zp + .16)})`, cat); }); K.part('laras', [0, y, zp], { induk: 'alas', gerak: ['x', turun, naik] });
  // dua jok di belakang-samping, tiang penopang ke meja putar
  const js = [[-.42, .82, 'penembak'], [.42, .82, 'pengisi']]; js.forEach(([x, d, nm], i) => { K.add('r_alas_jok' + i, `${kotak(.36, .32, .06, x, y + d, z + .5, .02)} | add(${kotak(.36, .05, .28, x, y + d + .19, z + .68, .02, [-8, 0, 0])})`, KANVAS_TUA); K.add('r_alas_jok_tiang' + i, `${pipa([[x * .5, y + .3, z + .22], [x, y + d, z + .22], [x, y + d, z + .48]], .03)} | add(${kotak(.34, .1, .03, x, y + d - .46, z + .13, .01)})`, cat2); K.duduk(x, y + d, z + .53, nm, { lantai: z + .1, induk: 'alas', maju: .34 }); });
  K.add('r_alas_bidik', `${pipa([[-.42, y + .2, z + .3], [-.42, y + .3, zp + .35]], .025)} | add(${kotak(.12, .2, .14, -.42, y + .3, zp + .42, .02)})`, HITAM); K.ulang('r_alas_engkol', `torus(.11,.016,segs=16,rings=6) | rot(90,0,0)`, [[-.42, y + .32, z + .74], [.42, y + .32, z + .74]], HITAM); K.add('r_alas_engkol_tangkai', gab(DUA.map(([s]) => pipa([[s * .3, y + .18, z + .62], [s * .42, y + .32, z + .74]], .02))), HITAM);
  if (rudal) { DUA.forEach(([s, n]) => { K.add('r_laras_rudal' + n, `${bubutY([[0, -.72], [.06, -.72], [.06, -.62], [.045, -.58], [.045, .72], [.06, .74], [.06, .84], [0, .84]], s * .5, y - .5, zp + .46, 16)}`, CAT('#4b5638')); K.add('r_laras_rudal_kait' + n, `${kotak(.05, .3, .16, s * .5, y - .1, zp + .35)}`, cat2); }); }
  if (kamera) { K.add('r_laras_kamera', `${kotak(.34, .34, .26, 0, y - .1, zp + .42, .05)} | add(${kotak(.12, .2, .16, 0, y, zp + .22)})`, cat2); K.ulang('r_laras_lensa', silinder(.055, .03, 0, 0, 0, 'y', 16), [[-.08, y - .275, zp + .43], [.08, y - .275, zp + .43]], CAT('#26323a', .2)); }
}
/** Sel rudal BERDIRI di buritan truk (sudah tegak saat keadaan awal); part peluncur x 0 → rebah = berbaring di geladak. titik = [[x, y]…], z0 dasar, L panjang, (yp, zp) engsel */
export function selTegak(K, { titik, z0, L, w, r, bulat, cat, cat2, catTutup = cat2, yp, zp, rebah = 1.52, rusuk = 4, bahan, hidung }) {
  const satu = bulat ? bubut([[0, 0], [r * .85, 0], [r, .06], [r, L], [0, L]], 20) : kotak(w, w, L, 0, 0, L / 2, .05), xs = titik.map(p => p[0]), ys = titik.map(p => p[1]), q = bulat ? r * 2 : w, cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, bw = Math.max(...xs) - Math.min(...xs) + q, bd = Math.max(...ys) - Math.min(...ys) + q;
  K.ulang('r_peluncur_sel', satu, titik.map(([x, y]) => [x, y, z0]), cat); K.ulang('r_peluncur_tutup', bulat ? bubut([[0, 0], [r * 1.06, 0], [r * 1.06, .1], [r * .7, .17], [0, .19]], 20) : `${kotak(w * .96, w * .96, .1, 0, 0, .05, .04)} | add(${kotak(w * .6, .06, .06, 0, 0, .12)})`, titik.slice(1).map(([x, y]) => [x, y, z0 + L]), catTutup);
  K.ulang('r_peluncur_sabuk', `${kotak(bw + .09, bd + .09, .1, 0, 0, 0, .04)}`, deret(z0 + L * .08, z0 + L * .92, rusuk).map(z => [cx, cy, z]), cat2); K.part('peluncur', [0, yp, zp], { gerak: ['x', 0, rebah] });
  const [x, y] = titik[0], R = (bulat ? r : w / 2) * .62; K.add('r_tutup_muka', bulat ? `${bubut([[0, 0], [r * 1.06, 0], [r * 1.06, .1], [r * .7, .17], [0, .19]], 20)} | move${P(x, y, z0 + L)}` : `${kotak(w * .96, w * .96, .1, x, y, z0 + L + .05, .04)}`, catTutup); K.part('tutup', [x, y - q / 2, z0 + L], { induk: 'peluncur', gerak: ['x', 0, 1.9] });
  K.letak('r_rudal_', [x, y, z0 + L * .1], NOL, rudalTegak({ seg: 16, ruas: [[0, R, L * .64, R, bahan]], hidung: [L * .64, R, L * .22, hidung || bahan, 'ogif'], sirip: [[.05, L * .08, L * .05, R * .3, L * .02, R, .015, bahan]] })); K.part('rudal', [x, y, z0 + L * .5], { induk: 'peluncur', gerak: ['py', 0, 40] });
}

/** Seperti bubutY, tapi angka kedua profil dibaca apa adanya di sumbu y (negatif = ke muka) */
export const bubutM = (p, ...a) => bubutY(p.map(([r, d]) => [r, -d]).reverse(), ...a);

/** ranpur kit -3, tapi lampu belakang dijaga tetap menempel di pelat ekor pada lambung yang pendek (zd − zs < 0,48) */
export const ranpur = (K, o) => {
  const zs = o.zs ?? 1.0, asli = K.ulang; K.ulang = function (n, b, at, ...a) { return asli.call(this, n, b, /^lampu_belakang/.test(n) ? at.map(([x, y, z]) => [x, y, Math.max(z, zs + .06)]) : at, ...a); };
  try { return _ranpur(K, o); } finally { delete K.ulang; if (K.ulang !== asli) K.ulang = asli; }
};
