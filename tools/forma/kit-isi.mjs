// Pustaka komponen dalam (isi) alutsista: mesin, transmisi, kursi, rak, panel, rangka pasang, dst. Dipakai bersama ratusan aset lewat resep.
// Hasil: assets/forma/isi-<nama>.glb, dibuat dengan: node tools/forma/isi/bikin.mjs [nama …]   (tulis .forma → Sculta strict → padatkan)
// Berkas ini tidak menulis apa pun saat diimpor. Aturan & cara pakai: qa/alutsista/BONGKAR.md. Lanjutannya: kit-isi-2.mjs (kursi, senjata, kapal).
//
// KONTRAK KOMPONEN
//   Meter ukuran nyata, DEPAN di −y (engine +z), z atas. asal 'dasar' = tengah alas di z 0; asal 'sumbu' = titik tengah poros memanjang.
//   Bentuk umum (perkiraan artistik dari ciri yang mudah dikenali), bukan gambar teknis. Senjata & amunisi: bentuk luar polos saja.
//   Tanpa tulisan, angka, logo, lambang. Warna menandai fungsi supaya orang awam langsung tahu bedanya:
//     mesin hijau-abu · buang tembaga gelap · bahan bakar kuning tanah · oli/hidrolik biru-abu · listrik merah bata + hitam · elektronik abu muda · amunisi zaitun + kuningan
//   ulur: sumbu yang boleh diregangkan mesin bongkar (tengahnya saja yang memanjang, ujungnya tetap).
import {
  f, M, hex, pts2, P, cr, rrect, deret, lingkar, DUA, Rakit, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, bubut, bubutY, bubutX, lengkung,
  CAT, KARET, BESI, HITAM, KROM, KACA, KANVAS, KULIT,
} from './alat-perang.mjs';

export const ISI = {};
/** daftar(nama, {nama awam, asal, ulur}, pembuat) */
export const isi = (k, d, fn) => { ISI[k] = { asal: 'dasar', ...d, buat: () => { const K = new Rakit(k); fn(K); return K.baris; } }; };

export const BLOK = CAT('#66756b', .55, .25), BLOK2 = CAT('#7f8b80', .5, .25), ALU = CAT('#a7aca6', .45, .3), BAJA = CAT('#7d8385', .45, .35), GELAP = CAT('#45494b', .6, .25);
export const BUANG = CAT('#7d5c4a', .6, .3), TEMBAGA = CAT('#96705a', .4, .4), BBM = CAT('#a88c55', .6), OLI = CAT('#647d88', .5, .15), LISTRIK = CAT('#81483d', .6), ELEK = CAT('#b9b7a8', .6), ZAITUN = CAT('#666c4b', .7), GADING = CAT('#d8d0b4', .7);
export const LAYAR = M('glass', hex('#2f5a55'), .15, .1), KUNING = CAT('#b9984c', .55), KASUR = M('canvas', hex('#8b94a0'), .95), KAYU2 = M('oak', hex('#a78355'), .8), MERAH2 = CAT('#96392e', .5);
const jumlah = L => L.reduce((a, b) => `${a} | add(${b})`);
/** baut keliling pada lingkaran di bidang tegak lurus sumbu y */
export const bautY = (K, n, r, y, z0, R, q = 8, x0 = 0) => K.ulang(n, silinder(r, r * 1.6, 0, 0, 0, 'y', 6), lingkar(q, R, (a, b) => [x0 + a, y, z0 + b], .2), KROM);
/** flensa: cakram berbaut di ujung pipa/poros */
export const flensa = (K, n, y, z, R, t = .03, bahan = BAJA, x = 0) => { K.add(n, silinder(R, t, x, y, z, 'y', 20), bahan); K.ulang(n + '_baut', silinder(R * .1, t * 1.7, 0, 0, 0, 'y', 6), lingkar(8, R * .78, (a, b) => [x + a, y, z + b]), KROM); };
/** turbo (rumah keong ganda) dengan poros sejajar y */
export const turbo = (K, n, x, y, z, k = 1) => { K.add(n + '_panas', `${bubutY([[0, -.07 * k], [.11 * k, -.07 * k], [.13 * k, -.02 * k], [.11 * k, .04 * k], [.06 * k, .06 * k], [0, .06 * k]], x, y, z, 20)} | add(${silinder(.05 * k, .16 * k, x + .09 * k, y, z + .05 * k, 'z', 12)})`, BUANG); K.add(n + '_dingin', `${bubutY([[0, -.05 * k], [.1 * k, -.05 * k], [.13 * k, 0], [.1 * k, .05 * k], [.06 * k, .1 * k], [.06 * k, .13 * k], [.045 * k, .13 * k], [.045 * k, .06 * k], [0, .06 * k]], x, y - .17 * k, z, 20)}`, ALU); K.add(n + '_leher', silinder(.045 * k, .12 * k, x, y - .09 * k, z, 'y', 12), GELAP); };
/** kipas pendingin: gelang + bilah + naf, sumbu y */
export const kipas = (K, n, x, y, z, R, bilah = 7, bahan = GELAP) => { K.add(n + '_gelang', `${bubut([[R * .94, -.05], [R, -.05], [R, .05], [R * .94, .05], [R * .94, -.05]], 28)} | rot(90,0,0) | move${P(x, y, z)}`, bahan); K.add(n + '_naf', bubutY([[0, -.03], [R * .24, -.03], [R * .24, .02], [R * .14, .05], [0, .055]], x, y, z, 16), BAJA); K.ulang(n + '_bilah', `${prismaX([[-.008, R * .2], [.008, R * .2], [.008, R * .92], [-.008, R * .92]], -R * .13, R * .13)} | rot(0,0,28)`, lingkar(bilah, 1, () => [x, y, z]), ALU, lingkar(bilah, 1, (a, b, t) => [0, t * 180 / Math.PI, 0])); };
/** saringan/tabung tegak bertutup */
export const tabung = (K, n, x, y, z, r, h, bahan, tutup = HITAM) => { K.add(n, `${bubut([[0, 0], [r * .8, 0], [r, r * .25], [r, h - r * .2], [r * .9, h], [0, h]], 18)} | move${P(x, y, z)}`, bahan); K.add(n + '_tutup', `${bubut([[0, 0], [r * 1.12, 0], [r * 1.12, r * .4], [r * .6, r * .6], [0, r * .6]], 18)} | move${P(x, y, z + h - r * .05)}`, tutup); };
/** kabel/selang melengkung halus */
export const selang = (titik, r, n = 3) => pipa(lengkung(titik, n), r);

/* ===================== MESIN ===================== */
function mesinVdiesel(K, { L, w, h, sil, sudut = 40, turboDi = 1, kopling = .1 }) {
  const p = L / 2, a = sudut * Math.PI / 180, ys = deret(-p * .84, p * .84, sil);
  // bak engkol + karter + rusuk
  K.add('bak', `${prismaY([[-w * .2, h * .12], [w * .2, h * .12], [w * .3, h * .26], [w * .3, h * .46], [w * .13, h * .66], [-w * .13, h * .66], [-w * .3, h * .46], [-w * .3, h * .26]], -p, p)} | bevel(sharp,0.02)`, BLOK);
  K.add('karter', `${prismaY([[-w * .15, 0], [w * .15, 0], [w * .21, h * .13], [-w * .21, h * .13]], -p * .92, p * .92)} | bevel(sharp,0.02)`, GELAP);
  K.ulang('rusuk', `${prismaY([[-w * .31, h * .24], [w * .31, h * .24], [w * .31, h * .47], [-w * .31, h * .47]], -.012, .012)}`, deret(-p * .9, p * .9, sil + 1).map(y => [0, y, 0]), BLOK2);
  DUA.forEach(([s, sd]) => {
    const T = b => `${b} | rot(0,${f(s * sudut)},0) | move${P(s * w * .17, 0, h * .42)}`, di = (u, v) => [s * w * .17 + s * (v * Math.sin(a) + u * Math.cos(a)), h * .42 + v * Math.cos(a) - u * Math.sin(a)];
    K.add('silinder' + sd, T(`${kotak(w * .24, L * .93, h * .34, 0, 0, h * .14, .018)}`), BLOK2);
    const [cx, cz] = di(0, h * .38); K.ulang('tutup' + sd, `${kotak(w * .22, L / sil * .74, h * .13, 0, 0, 0, .025)} | rot(0,${f(s * sudut)},0)`, ys.map(y => [cx, y, cz]), ALU);
    const [bx, bz] = di(0, h * .455); K.ulang('baut_tutup' + sd, `${silinder(.014, .03, 0, 0, 0, 'z', 6)} | rot(0,${f(s * sudut)},0)`, ys.flatMap(y => [-1, 1].map(q => [bx, y + q * L / sil * .2, bz])), KROM);
    const [ex, ez] = di(w * .13, h * .22), rx = ex + s * w * .07, rz = ez - h * .03;   // buang di sisi luar
    K.ulang('cabang' + sd, pipa([[0, 0, 0], [s * w * .05, 0, 0], [s * w * .075, 0, -h * .03]], h * .035), ys.map(y => [ex - s * .01, y, ez]), BUANG);
    K.add('buang' + sd, `${silinder(h * .055, L * .95, rx, 0, rz, 'y', 14)} | add(${selang([[rx, p * .47 * turboDi, rz], [rx, p * 1.0 * turboDi, rz + .02], [s * w * .2, p * 1.08 * turboDi, h * .74]], h * .05)})`, BUANG);
    K.add('pipa_air' + sd, silinder(h * .032, L * .9, s * w * .335, 0, h * .3, 'y', 10), OLI);
    K.ulang('klem' + sd, silinder(h * .042, .025, 0, 0, 0, 'y', 10), deret(-p * .7, p * .7, 4).map(y => [s * w * .335, y, h * .3]), GELAP);
    turbo(K, 'turbo' + sd, s * w * .2, p * 1.02 * turboDi, h * .82, h * 1.1);
    K.add('isap' + sd, selang([[s * w * .2, p * .8 * turboDi, h * .83], [s * w * .12, p * .66 * turboDi, h * .92], [0, p * .55 * turboDi, h * .88]], h * .055), ALU);
  });
  // lembah V: pipa isap utama, pompa solar, saringan
  K.add('isap_utama', `${kotak(w * .2, L * .78, h * .13, 0, 0, h * .83, .03)}`, ALU);
  K.ulang('isap_cabang', kotak(w * .34, .05, h * .07, 0, 0, h * .77, .012), ys.map(y => [0, y, 0]), ALU);
  K.ulang('angkat', 'torus(0.05,0.014,segs=12,rings=6) | rot(90,0,0)', [[0, -p * .6, h * .92], [0, p * .2, h * .92]], KUNING);
  // muka depan: puli + sabuk + pompa; muka belakang: rumah roda gila
  const yd = -p * turboDi; K.add('muka', `${prismaY(cr([[-w * .24, h * .16], [w * .24, h * .16], [w * .27, h * .4], [w * .14, h * .62], [-w * .14, h * .62], [-w * .27, h * .4]], 3, true), yd - .05, yd + .04)}`, GELAP);
  K.ulang('puli', `${silinder(h * .1, .05, 0, 0, 0, 'y', 18)} | add(${silinder(h * .035, .09, 0, 0, 0, 'y', 10)})`, [[0, yd - .085 * turboDi, h * .26], [-w * .15, yd - .085 * turboDi, h * .46], [w * .15, yd - .085 * turboDi, h * .46]], BAJA);
  K.add('sabuk', `${prismaY([[-w * .15 - h * .1, h * .47], [-w * .15, h * .565], [w * .15, h * .565], [w * .15 + h * .1, h * .47], [h * .08, h * .17], [-h * .08, h * .17]], yd - .085 * turboDi - .018, yd - .085 * turboDi + .018)} | cut(${prismaY([[-w * .15 - h * .08, h * .47], [-w * .15, h * .545], [w * .15, h * .545], [w * .15 + h * .08, h * .47], [h * .06, h * .19], [-h * .06, h * .19]], yd - .085 * turboDi - .05, yd - .085 * turboDi + .05)})`, KARET);
  K.add('roda_gila', `${silinder(h * .33, .09, 0, -yd + .045 * turboDi, h * .36, 'y', 28)}`, BLOK); flensa(K, 'kopel', -yd + (.09 + kopling / 2) * turboDi, h * .36, h * .15, kopling);
  DUA.forEach(([s]) => tabung(K, 'saringan', s * w * .27, -p * .28 * s, h * .02, h * .07, h * .26, s > 0 ? KUNING : OLI));
  K.add('dinamo', `${silinder(h * .09, .28, -w * .36, yd * .62, h * .17, 'y', 16)} | add(${silinder(h * .06, .34, -w * .36, yd * .62, h * .17, 'y', 12)})`, HITAM);
  K.ulang('kaki', kotak(w * .16, .14, h * .06, 0, 0, 0, .012), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => [x * w * .33, y * p * .7, h * .2]), HITAM);
  K.add('kabel', jumlah(DUA.map(([s]) => selang([[s * w * .1, -p * .75, h * .74], [s * w * .12, -p * .2, h * .77], [s * w * .1, p * .4, h * .74], [s * w * .22, p * .8, h * .5]], .011))), HITAM);
}
isi('mesin-v12', { nama: 'Mesin diesel V12', ulur: null }, K => mesinVdiesel(K, { L: 1.45, w: 1.35, h: .98, sil: 6 }));
isi('mesin-kapal-v16', { nama: 'Mesin diesel kapal dengan generator' }, K => {
  mesinVdiesel(K, { L: 2.4, w: 1.25, h: 1.5, sil: 8, sudut: 28, turboDi: 1, kopling: .14 });
  // generator di sisi roda gila (depan) + rangka alas
  K.add('generator', `${silinder(.5, .95, 0, -1.98, .58, 'y', 26)} | add(${silinder(.42, 1.12, 0, -1.98, .58, 'y', 26)})`, LISTRIK); K.ulang('generator_sirip', `${bubut([[.49, -.012], [.53, -.012], [.53, .012], [.49, .012], [.49, -.012]], 26)} | rot(90,0,0)`, deret(-2.35, -1.6, 7).map(y => [0, y, .58]), GELAP);
  K.add('generator_kotak', kotak(.42, .5, .24, 0, -1.98, 1.14, .02), ELEK); K.add('alas', `${kotak(.14, 3.9, .14, -.46, -.55, .0, .01)} | add(${kotak(.14, 3.9, .14, .46, -.55, 0, .01)}) | add(${jumlah([-2.3, -1.2, 0, 1.2].map(y => kotak(1.0, .1, .1, 0, y, 0)))})`, GELAP);
});
isi('mesin-lurus6', { nama: 'Mesin diesel 6 silinder' }, K => {
  const L = 1.1, p = L / 2, w = .36, h = .9, ys = deret(-p * .82, p * .82, 6);
  K.add('blok', `${prismaY([[-w * .42, h * .2], [w * .42, h * .2], [w * .5, h * .3], [w * .5, h * .7], [-w * .5, h * .7], [-w * .5, h * .3]], -p, p)} | bevel(sharp,0.015)`, BLOK); K.add('karter', `${prismaY([[-w * .28, 0], [w * .28, 0], [w * .42, h * .21], [-w * .42, h * .21]], -p * .94, p * .94)} | bevel(sharp,0.02)`, GELAP);
  K.ulang('rusuk', kotak(w * 1.06, .022, h * .34, 0, 0, h * .48), deret(-p * .95, p * .95, 7).map(y => [0, y, 0]), BLOK2); K.add('kepala', kotak(w * .92, L * .98, h * .13, 0, 0, h * .76, .012), BLOK2);
  K.ulang('tutup', `${kotak(w * .62, L / 6 * .82, h * .11, 0, 0, 0, .025)}`, ys.map(y => [0, y, h * .87]), ALU); K.ulang('baut', silinder(.012, .03, 0, 0, 0, 'z', 6), ys.map(y => [0, y, h * .93]), KROM);
  K.ulang('cabang', pipa([[0, 0, 0], [.07, 0, 0], [.1, 0, -.03]], .028), ys.map(y => [w * .45, y, h * .76]), BUANG); K.add('buang', `${silinder(.045, L * .92, w / 2 + .1, 0, h * .72, 'y', 14)}`, BUANG); turbo(K, 'turbo', w / 2 + .14, .02, h * .92, .95);
  K.add('isap', `${kotak(.11, L * .9, .12, -w / 2 - .06, 0, h * .78, .03)} | add(${selang([[-w / 2 - .06, -p * .5, h * .84], [-w * .3, -p * .62, h * 1.06], [w * .3, -p * .5, h * 1.08], [w / 2 + .14, -.17, h * .95]], .04)})`, ALU);
  K.ulang('nosel', selang([[-w * .5, 0, h * .55], [-w * .62, 0, h * .7], [-w * .2, 0, h * .84]], .008, 2), ys.map(y => [0, y, 0]), KROM); K.add('pompa', `${kotak(.13, .42, .16, -w / 2 - .07, .08, h * .5, .02)}`, KUNING);
  tabung(K, 'saringan', -w / 2 - .09, -p * .6, h * .22, .055, .22, OLI); tabung(K, 'saringan', -w / 2 - .09, -p * .82, h * .22, .055, .22, KUNING); K.add('dinamo', `${silinder(.085, .22, w * .78, -p * .7, h * .42, 'y', 16)} | add(${silinder(.055, .28, w * .78, -p * .7, h * .42, 'y', 12)})`, HITAM);
  K.add('muka', kotak(w * .9, .06, h * .5, 0, -p - .02, h * .42, .02), GELAP); K.ulang('puli', `${silinder(.09, .045, 0, 0, 0, 'y', 18)}`, [[0, -p - .085, h * .26], [w * .78, -p - .085, h * .42], [0, -p - .085, h * .62]], BAJA); K.add('sabuk', `${prismaY([[-.095, h * .24], [.07, h * .155], [w * .78 + .09, h * .37], [w * .78 + .06, h * .52], [.05, h * .725], [-.095, h * .66]], -p - .1, -p - .07)} | cut(${prismaY([[-.075, h * .26], [.06, h * .18], [w * .78 + .07, h * .38], [w * .78 + .045, h * .5], [.045, h * .7], [-.075, h * .64]], -p - .2, -p)})`, KARET);
  K.add('roda_gila', silinder(.27, .1, 0, p + .05, h * .42, 'y', 26), BLOK); flensa(K, 'kopel', p + .13, h * .42, .12, .06); K.ulang('kaki', kotak(.14, .12, .05, 0, 0, 0, .01), [[-w * .62, -p * .7, h * .32], [w * .62, -p * .4, h * .32], [-w * .62, p * .75, h * .32], [w * .62, p * .75, h * .32]], HITAM);
});
isi('mesin-turbofan', { nama: 'Mesin jet turbofan', asal: 'sumbu', ulur: null }, K => {
  // panjang 4,7 · garis tengah kipas 1,02 · pusat di tengah panjang; −y = kipas depan, +y = corong api
  const y0 = -2.35, B = (pf, b, sg = 32) => bubut(pf.map(([r, d]) => [r, -(y0 + d)]).reverse(), sg) + ' | rot(90,0,0)';
  K.add('rumah_kipas', B([[.44, 0], [.5, .0], [.51, .04], [.51, .1], [.495, .12], [.49, .62], [.51, .64], [.51, .7], [.45, .7], [.44, 0]]), ALU);
  K.add('kerucut', B([[0, .02], [.05, .06], [.13, .2], [.15, .3], [0, .3]], 0, 20), GADING); K.ulang('bilah', `${prismaX([[-.02, .13], [.05, .13], [.09, .43], [-.05, .43]], -.007, .007)} | rot(0,0,34)`, lingkar(20, 1, () => [0, y0 + .22, 0]), BAJA, lingkar(20, 1, (a, b, t) => [0, t * 180 / Math.PI, 0])); K.add('dasar_kipas', silinder(.45, .05, 0, y0 + .36, 0, 'y', 28), GELAP);
  K.add('inti', B([[0, .66], [.4, .66], [.41, .8], [.36, .95], [.33, 1.35], [.37, 1.45], [.4, 1.62], [.4, 1.95], [.36, 2.1], [.4, 2.25], [0, 2.25]]), BAJA); K.ulang('gelang', `${bubut([[.33, -.02], [.44, -.02], [.44, .02], [.33, .02], [.33, -.02]], 30)} | rot(90,0,0)`, [.78, 1.42, 1.98, 2.24].map(d => [0, y0 + d, 0]), ALU);
  [.78, 1.42, 1.98, 2.24].forEach((d, i) => bautY(K, 'baut' + 'abcd'[i], .014, y0 + d - .03, 0, .415, 14)); K.add('ruang_bakar', B([[.401, 1.5], [.425, 1.55], [.425, 1.9], [.401, 1.95], [.401, 1.5]]), TEMBAGA);
  K.add('pipa_buang', B([[0, 2.25], [.42, 2.25], [.45, 2.35], [.45, 3.75], [.47, 3.78], [.47, 3.86], [0, 3.86]]), CAT('#8d8a80', .45, .35)); K.ulang('pita_buang', `${bubut([[.44, -.015], [.465, -.015], [.465, .015], [.44, .015], [.44, -.015]], 30)} | rot(90,0,0)`, deret(2.6, 3.55, 5).map(d => [0, y0 + d, 0]), BAJA);
  K.add('corong', B([[.44, 3.84], [.48, 3.84], [.47, 4.2], [.36, 4.7], [.33, 4.7], [.42, 4.2], [.44, 3.84]], 0, 24), GELAP); K.ulang('kelopak', `${prismaX([[3.88 + y0, .475], [4.2 + y0, .47], [4.68 + y0, .362], [4.68 + y0, .378], [4.2 + y0, .492], [3.88 + y0, .497]], -.042, .042)}`, lingkar(14, 1, () => [0, 0, 0]), CAT('#5a5650', .5, .35), lingkar(14, 1, (a, b, t) => [0, t * 180 / Math.PI, 0]));
  // kotak roda gigi + pipa melilit di perut mesin
  K.add('gir', `${kotak(.5, .5, .15, 0, y0 + 1.05, -.45, .03)} | add(${silinder(.09, .24, -.14, y0 + .74, -.46, 'y', 14)}) | add(${silinder(.075, .22, .13, y0 + .75, -.46, 'y', 14)}) | add(${kotak(.2, .22, .12, .1, y0 + 1.42, -.45, .02)})`, BLOK); tabung(K, 'oli', -.33, y0 + 1.1, -.42, .075, .24, OLI);
  [-1, 1].forEach(s => { K.add('pipa_a', selang([[s * .2, y0 + 1.1, -.42], [s * .4, y0 + 1.2, -.24], [s * .455, y0 + 1.45, .0], [s * .44, y0 + 1.8, .14], [s * .34, y0 + 2.1, .3]], .018), KROM); K.add('pipa_b', selang([[s * .16, y0 + 1.3, -.42], [s * .36, y0 + 1.6, -.3], [s * .47, y0 + 2.2, -.12], [s * .485, y0 + 3.0, -.1], [s * .49, y0 + 3.8, -.08]], .015), OLI); });
  K.add('kabel', selang([[.1, y0 + .7, .5], [.12, y0 + 1.2, .43], [.05, y0 + 1.7, .45], [.1, y0 + 2.3, .46]], .014), HITAM); K.ulang('dudukan', `${kotak(.09, .12, .08, 0, 0, 0, .015)}`, [[-.44, y0 + .68, .3], [.44, y0 + .68, .3], [0, y0 + 2.3, .47]], KUNING);
});
isi('mesin-turboshaft', { nama: 'Mesin turbin helikopter', asal: 'sumbu' }, K => {
  // panjang 1,25 · garis tengah ±0,5; −y = isapan depan + poros keluar
  const y0 = -.62, B = (pf, sg = 26) => bubut(pf.map(([r, d]) => [r, -(y0 + d)]).reverse(), sg) + ' | rot(90,0,0)';
  K.add('isap', B([[0, 0], [.07, 0], [.08, .05], [.2, .06], [.23, .1], [.23, .22], [.19, .26], [0, .26]]), ALU); K.ulang('sirip_isap', kotak(.012, .1, .11, 0, y0 + .06, .14), lingkar(12, 1, () => [0, 0, 0]), GELAP, lingkar(12, 1, (a, b, t) => [0, t * 180 / Math.PI, 0]));
  K.add('kompresor', B([[0, .25], [.17, .25], [.15, .5], [.2, .52], [.21, .58], [0, .58]]), BAJA); K.ulang('gelang', `${bubut([[.14, -.01], [.2, -.01], [.2, .01], [.14, .01], [.14, -.01]], 24)} | rot(90,0,0)`, deret(.3, .47, 4).map(d => [0, y0 + d, 0]), ALU);
  K.add('ruang_bakar', B([[0, .57], [.23, .57], [.24, .62], [.24, .78], [.19, .84], [0, .84]]), TEMBAGA); bautY(K, 'baut', .01, y0 + .585, 0, .215, 14); K.add('turbin', B([[0, .83], [.2, .83], [.2, 1.0], [.18, 1.02], [0, 1.02]]), BAJA); K.add('buang', B([[.15, 1.0], [.19, 1.0], [.22, 1.25], [.2, 1.25], [.15, 1.02], [.15, 1.0]]), BUANG); K.add('kerucut', B([[0, 1.0], [.1, 1.0], [.02, 1.2], [0, 1.2]], 16), GELAP);
  K.add('poros', silinder(.035, .16, 0, y0 - .06, 0, 'y', 12), KROM); K.add('gir', `${kotak(.34, .3, .13, 0, y0 + .32, .2, .025)} | add(${silinder(.05, .16, -.09, y0 + .13, .22, 'y', 12)}) | add(${silinder(.06, .14, .08, y0 + .12, .22, 'y', 12)})`, BLOK); tabung(K, 'oli', .14, y0 + .4, .22, .05, .13, OLI);
  K.add('pipa', `${selang([[-.1, y0 + .45, .23], [-.2, y0 + .6, .16], [-.245, y0 + .74, 0], [-.18, y0 + .9, -.12]], .012)}`, KROM); K.add('pipa_b', `${selang([[.1, y0 + .5, .2], [.24, y0 + .66, .1], [.22, y0 + .95, .0]], .012)}`, OLI); K.add('kabel', selang([[0, y0 + .47, .25], [.03, y0 + .7, .255], [0, y0 + .95, .21]], .01), HITAM);
});
isi('mesin-bintang', { nama: 'Mesin bintang 9 silinder', asal: 'sumbu' }, K => {
  K.add('bak', bubutY([[0, -.32], [.2, -.32], [.27, -.2], [.27, .1], [.16, .22], [.1, .3], [.04, .32], [.04, .46], [0, .46]], 0, 0, 0, 26), BLOK2); bautY(K, 'baut', .012, -.14, 0, .235, 14);
  const pu = lingkar(9, 1, (a, b, t) => [0, t * 180 / Math.PI, 0]), nol = pu.map(() => [0, 0, 0]);
  K.ulang('silinder', `${bubut([[0, .24], [.085, .24], ...Array.from({ length: 9 }, (_, i) => [[.085, .28 + i * .03], [.115, .285 + i * .03], [.115, .298 + i * .03], [.085, .303 + i * .03]]).flat(), [.1, .56], [.11, .62], [.05, .66], [0, .66]], 14)}`, nol, BAJA, pu); K.ulang('dorong', `${jumlah([-1, 1].map(s => pipa([[s * .05, -.16, .24], [s * .075, -.1, .58]], .011)))} | add(${jumlah([-1, 1].map(s => kotak(.06, .1, .06, s * .07, -.05, .62, .012)))})`, nol, HITAM, pu); K.ulang('buang', pipa([[.05, .06, .56], [.05, .18, .56], [.05, .24, .5]], .028), nol, BUANG, pu); K.add('buang_gelang', `${bubut([[.46, -.045], [.55, -.045], [.55, .045], [.46, .045], [.46, -.045]], 30)} | rot(90,0,0) | move(0,0.26,0)`, BUANG);
  K.add('belakang', `${kotak(.36, .16, .34, 0, .36, 0, .04)} | add(${silinder(.06, .2, -.12, .44, .1, 'y', 12)}) | add(${silinder(.06, .2, .12, .44, .1, 'y', 12)})`, GELAP);
});
isi('motor-listrik-kapal', { nama: 'Motor listrik penggerak' }, K => {
  // rumah bundar garis tengah 1,9, panjang 2,6
  K.add('rumah', `${bubut([[0, -1.1], [.8, -1.1], [.92, -1.0], [.92, 1.0], [.8, 1.1], [0, 1.1]], 36)} | rot(90,0,0) | move(0,0,1.02)`, BLOK); K.ulang('gelang', `${bubut([[.9, -.03], [.97, -.03], [.97, .03], [.9, .03], [.9, -.03]], 36)} | rot(90,0,0)`, deret(-.95, .95, 7).map(y => [0, y, 1.02]), BLOK2);
  K.add('tutup', `${silinder(.5, 2.34, 0, 0, 1.02, 'y', 28)}`, LISTRIK); K.add('poros', silinder(.12, 2.9, 0, 0, 1.02, 'y', 18), KROM); bautY(K, 'bauta', .025, -1.18, 1.02, .42, 10); bautY(K, 'bautb', .025, 1.18, 1.02, .42, 10);
  K.add('pendingin', `${kotak(.8, 1.3, .34, 0, 0, 2.06, .04)}`, ELEK); K.ulang('pendingin_kisi', kotak(.82, .03, .22, 0, 0, 2.06), deret(-.5, .5, 9).map(y => [0, y, 0]), GELAP); K.add('sikat', `${kotak(.3, .5, .26, -.92, -.4, 1.2, .03)} | add(${kotak(.3, .5, .26, .92, -.4, 1.2, .03)})`, ELEK); K.add('kabel', jumlah([-.55, -.4, -.25].map(y => selang([[-1.05, y, 1.25], [-1.12, y, .9], [-.95, y, .3], [-.8, y, .06]], .035))), LISTRIK);
  K.add('alas', `${kotak(1.5, .3, .32, 0, -.75, .16, .03)} | add(${kotak(1.5, .3, .32, 0, .75, .16, .03)})`, GELAP);
});

/* ===================== PENERUS GERAK ===================== */
isi('transmisi-tank', { nama: 'Transmisi dan rem', ulur: 'x' }, K => {
  // lebar total 1,9 (flensa keluar kiri-kanan), dalam 0,95, tinggi 0,9
  K.add('rumah', `${prismaX([[-.42, .08], [.36, .04], [.46, .3], [.4, .66], [.12, .84], [-.3, .78], [-.46, .5]], -.5, .5)} | bevel(sharp,0.04,segs=2)`, OLI); K.ulang('rusuk', prismaX([[-.44, .1], [.38, .06], [.48, .3], [.42, .67], [.12, .86], [-.31, .8], [-.48, .5]], -.014, .014), deret(-.4, .4, 5).map(x => [x, 0, 0]), CAT('#54707c', .5, .15));
  DUA.forEach(([s]) => { K.add('rem', bubutX([[0, 0], [.32, 0], [.34, .04], [.34, .12], [.28, .17], [.16, .2], [.16, .32], [.1, .32], [.1, .42], [0, .42]], s, s * .5, .0, .42, 28), BAJA); K.ulang('rem_baut', silinder(.017, .03, 0, 0, 0, 'x', 6), lingkar(12, .28, (a, b) => [s * .64, a, .42 + b]), KROM); });
  K.add('masuk', `${bubutY([[0, 0], [.2, 0], [.2, .1], [.12, .14], [.12, .2], [0, .2]], 0, -.4, .42, 22)}`, BAJA); K.add('atas', `${kotak(.5, .36, .1, 0, -.06, .86, .02)} | add(${silinder(.05, .1, -.36, .1, .82, 'z', 12)}) | add(${silinder(.05, .1, .36, .1, .82, 'z', 12)})`, GELAP); K.add('pipa', `${selang([[-.3, -.2, .8], [-.2, -.1, .95], [.2, -.1, .95], [.3, -.2, .8]], .022)}`, KROM); K.add('selang', selang([[-.2, .3, .72], [-.3, .5, .6], [-.42, .47, .3]], .03), KARET); tabung(K, 'saringan', .3, .42, .3, .06, .22, KUNING);
});
isi('gearbox-truk', { nama: 'Gearbox dan pembagi tenaga', asal: 'sumbu' }, K => {
  // sumbu masuk di z 0; panjang 1,15
  K.add('kopling', bubutY([[0, -.12], [.17, -.12], [.27, .12], [0, .12]], 0, -.44, 0, 24), ALU); K.add('rumah', `${prismaY([[-.16, -.2], [.16, -.2], [.18, 0], [.12, .17], [-.12, .17], [-.18, 0]], -.33, .2)} | bevel(sharp,0.02)`, OLI); K.ulang('rusuk', prismaY([[-.17, -.21], [.17, -.21], [.19, 0], [.125, .18], [-.125, .18], [-.19, 0]], -.01, .01), deret(-.24, .12, 4).map(y => [0, y, 0]), CAT('#54707c', .5, .15));
  K.add('pembagi', `${prismaX([[.2, .14], [.44, .1], [.5, -.12], [.44, -.38], [.24, -.38], [.18, -.1]], -.15, .15)} | bevel(sharp,0.03)`, BLOK2); flensa(K, 'keluar', .54, -.24, .075, .07); flensa(K, 'keluar_b', .14, -.3, .07, .05); K.add('poros_b', silinder(.04, .12, 0, .19, -.3, 'y', 12), KROM); K.add('tuas', `${pipa([[0, -.1, .16], [0, -.12, .32], [.0, -.16, .4]], .013)} | add(${bola(.026, .026, .03, 0, -.165, .42)})`, HITAM);
});
isi('gardan', { nama: 'Gardan dan as roda', asal: 'sumbu', ulur: 'x' }, K => {
  K.add('rumah', `${bola(.2, .19, .2, 0, 0, 0)}`, BLOK); K.add('tutup', `${bubut([[0, -.02], [.16, -.02], [.13, .05], [0, .07]], 20)} | rot(-90,0,0) | move(0,0.15,0)`, GELAP); K.add('leher', bubutY([[0, 0], [.1, 0], [.075, .2], [.075, .24], [0, .24]], 0, -.12, 0, 18), BLOK); flensa(K, 'masuk', -.38, 0, .085, .04);
  K.add('tabung', `${silinder(.075, 1.7, 0, 0, 0, 'x', 16)}`, BLOK); DUA.forEach(([s]) => { K.add('ujung', bubutX([[0, 0], [.13, 0], [.15, .04], [.15, .09], [.08, .12], [.06, .2], [0, .2]], s, s * .78, 0, 0, 22), BAJA); }); bautY(K, 'baut', .012, .155, 0, .14, 10);
});
