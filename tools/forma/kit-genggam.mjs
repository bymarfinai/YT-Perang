// Kit barang genggam (Sculta/Forma): barang yang dipegang tokoh stok seri (engine/orang-tripo.js + engine/orang-tambahan.js).
// Dipasang ke tangan oleh engine/barang-tangan.js. Ukuran meter, dibesarkan sedikit dari ukuran asli supaya kebaca di 9:16.
//
// KONTRAK TITIK PEGANG (beda dari aset lain: tapak TIDAK di z = 0):
//   titik (0,0,0) = tengah genggaman; z = searah gagang, ke sisi ibu jari; depan = -y.
//   Senjata laras (genggam-senapan-lontak, genggam-karabin): (0,0,0) = gagang pelatuk, laras ke -y, atas z.
//   Barang dua tangan: titik pegang tiap tangan ditulis di engine/barang-tangan.js.
// Bentuk generik dari ciri umum benda sejenis (perkiraan artistik), tanpa merek, lambang, tulisan, atau angka.
// Pakai: node tools/forma/kit-genggam.mjs → assets/forma/src/genggam-*.forma, lalu FORMA=… node tools/forma-build.mjs genggam-
import fs from 'node:fs';
const OUT = 'assets/forma/src';

/* ---------- alat bantu ---------- */
const f = n => +(+n).toFixed(4);
const P = (...a) => `(${a.map(f).join(',')})`;
const titik = a => `[${a.map(p => P(...p)).join(',')}]`;
const lin = h => [1, 3, 5].map(i => f(parseInt(h.slice(i, i + 2), 16) / 255));   // Sculta menerima warna sRGB dan melinearkannya sendiri
const M = (nama, warna, kasar = .75, logam = 0) => `mat("${nama}", color=${P(...lin(warna))}, roughness=${kasar}, metallic=${logam})`;

const KAYU = M('oak', '#8a5a33'), KAYU_TUA = M('oak', '#5a3820'), KAYU_MUDA = M('wood', '#c79a5e'), BAMBU = M('wood', '#c9a557');
const BESI = M('iron', '#5d6266', .45, .5), BAJA = M('chrome', '#b9bec2', .3, .6), KUNING = M('brass', '#c9973f', .35, .6), EMAS = M('brass', '#e0ae3c', .28, .65);
const SENJATA = M('iron', '#5b6157', .55, .2), HITAM = M('black', '#26262a', .55), KARET = M('rubber', '#1e1e20', .85), KULIT = M('leather', '#7a4a2a', .7), KULIT_TUA = M('leather', '#4a2c1b', .7);
const KERTAS = M('paper', '#efe3c4', .9), PUTIH = M('paint', '#f1eee4', .6), KACA = M('glass', '#7fb0c4', .12), TALI = M('rope', '#c2a06a', .95), ANYAM = M('rope', '#b98a4a', .95), ANYAM_TUA = M('rope', '#8f6430', .95);
const MERAH = M('paint', '#c23b34', .5), BIRU = M('paint', '#2f5f97', .5), KUNING_CAT = M('paint', '#e8b63a', .55), HIJAU = M('paint', '#4e7d43', .7), KAIN = M('canvas', '#d9c9a4', .95), KAIN_BIRU = M('canvas', '#4a6f9a', .95), PALA = M('paint', '#a9713c', .8), FULI = M('paint', '#c8432b', .7), DAUN = M('paint', '#4f7f35', .8);

const pindah = (e, x, y, z) => `${e} | move${P(x, y, z)}`;
const kotak = (w, d, t, x = 0, y = 0, z = 0, b = 0, rot = null) => `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)},segs=2)` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const tabung = (r, t, x = 0, y = 0, z = 0, sumbu = 'z', seg = 24) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu}) | move${P(x, y, z)}`;
const bubut = (profil, seg = 28) => `revolve(${titik(profil)}, segs=${seg})`;                       // profil [[r, z], …]
const cincin = (R, r, x = 0, y = 0, z = 0, rot = null, seg = 28) => `torus(${f(R)},${f(r)},segs=${seg})${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const pipa = (a, r) => `tube(${titik(a)},r=${f(r)})`;
const bulat = (a, b, c, x = 0, y = 0, z = 0, seg = 24) => `sphere(1,segs=${seg}) | scale${P(a, b, c)} | move${P(x, y, z)}`;
const pelatYZ = (p, tebal, x = 0) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)}) | rot(90,0,90) | move${P(x, 0, 0)}`;   // profil samping (y, z), tebal di x
const pelatXZ = (p, tebal, y = 0) => `extrude2d(${titik(p)}, z0=${f(-tebal / 2)}, z1=${f(tebal / 2)}) | rot(90,0,0) | move${P(0, y, 0)}`;     // profil muka (x, z), tebal di y
const satu = a => a.reduce((x, y) => `${x} | add(${y})`);
const lingkar = (n, fn, a0 = 0) => Array.from({ length: n }, (_, i) => fn(a0 + i * 2 * Math.PI / n, i));
const busur = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
const oval = (a, b, n = 28) => lingkar(n, t => [a * Math.cos(t), b * Math.sin(t)]);
// lengkung halus lewat titik kendali (Catmull-Rom), untuk siluet popor, bilah, dan tali
function halus(cp, n = 5, tutup = false) {
  const o = [], N = cp.length, g = i => tutup ? cp[(i + N) % N] : cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < (tutup ? N : N - 1); i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  if (!tutup) o.push(cp[N - 1]);
  return o;
}

/* ---------- barang: satu fungsi per aset, isi = [nama bagian, bentuk, bahan] ---------- */
const ASET = {
  // senapan lontak kunci batu abad ke-18; laras 1,0 m di depan gagang
  'senapan-lontak': () => [
    ['popor', pelatYZ(halus([[.3, -.005], [.3, -.13], [.2, -.1], [.09, -.05], [.03, -.032], [-.1, -.03], [-.4, -.026], [-.86, -.018], [-.86, .012], [-.4, .014], [-.1, .02], [-.02, .02], [.05, .008], [.16, .002]], 4, true), .044) + ' | bevel(sharp,0.008,segs=2)', KAYU],
    ['pelat_popor', kotak(.048, .012, .135, 0, .305, -.067, .004), KUNING],
    ['laras', pindah('cyl(0.0145,1.0,segs=24,axis=y) | cut(cyl(0.008,1.2,segs=16,axis=y))', 0, -.53, .026), BESI],
    ['pangkal_laras', tabung(.018, .16, 0, -.1, .026, 'y', 8), BESI],
    ['gelang', satu([-.32, -.58, -.83].map(y => kotak(.052, .024, .062, 0, y, .008, .006))), KUNING],
    ['pelantak', tabung(.005, .84, 0, -.46, -.031, 'y', 12) + ` | add(${tabung(.008, .03, 0, -.87, -.031, 'y', 12)})`, KAYU_TUA],
    ['pelat_kunci', pelatYZ(halus([[.06, -.012], [.0, -.02], [-.09, -.012], [-.12, .0], [-.08, .016], [0, .018], [.05, .006]], 4, true), .008, -.025), BESI],
    ['ayam', pelatYZ(halus([[.02, 0], [.035, .03], [.028, .062], [.002, .07], [-.02, .062], [-.018, .05], [.004, .05], [.012, .034], [-.002, .004]], 4, true), .012, -.034), BESI],
    ['batu', kotak(.016, .022, .01, -.034, -.024, .06, .002, [12, 0, 0]), HITAM],
    ['pemantik', pelatYZ([[-.052, .02], [-.05, .066], [-.058, .068], [-.066, .02]], .02, -.034) + ` | add(${kotak(.022, .04, .012, -.034, -.056, .018, .003)})`, BAJA],
    ['pelindung', pipa(halus([[0, .055, -.036], [0, .04, -.062], [0, 0, -.07], [0, -.04, -.058], [0, -.055, -.032]], 5), .0055), KUNING],
    ['pelatuk', pipa([[0, .002, -.028], [0, -.004, -.044], [0, .004, -.058]], .004), BESI],
    ['bidikan', kotak(.006, .014, .012, 0, -1.0, .045, .002), KUNING]
  ],
  // senapan pendek modern generik: popor lipat, pegangan depan, magasin
  'karabin': () => [
    ['badan', kotak(.05, .3, .07, 0, -.04, .045, .008), SENJATA],
    ['atas', kotak(.036, .26, .018, 0, -.05, .088, .004) + ` | add(${satu([-.14, -.1, -.06, -.02, .02].map(y => kotak(.04, .012, .012, 0, y, .098, .002)))})`, BESI],
    ['selongsong_depan', kotak(.046, .15, .056, 0, -.255, .045, .01), SENJATA],
    ['celah', satu([-.3, -.26, -.22].map(y => kotak(.05, .02, .014, 0, y, .05, .003))), BESI],
    ['laras', tabung(.011, .12, 0, -.38, .045, 'y') + ` | add(${tabung(.017, .06, 0, -.42, .045, 'y')})`, BESI],
    ['gagang', kotak(.036, .046, .11, 0, .012, -.03, .012, [-14, 0, 0]), HITAM],
    ['pelindung', pipa([[0, -.01, .008], [0, -.02, -.022], [0, -.07, -.022], [0, -.078, .012]], .0045), SENJATA],
    ['pelatuk', pipa([[0, -.034, .01], [0, -.04, -.004], [0, -.034, -.014]], .004), BESI],
    ['magasin', pelatYZ(halus([[-.08, .02], [-.13, .02], [-.14, -.06], [-.165, -.13], [-.115, -.145], [-.09, -.07]], 4, true), .03), BESI],
    ['popor', kotak(.03, .15, .03, 0, .16, .055, .006) + ` | add(${pelatYZ([[.2, .072], [.262, .072], [.262, -.055], [.235, -.055], [.2, .02]], .036)})`, SENJATA],
    ['bantalan', kotak(.044, .016, .135, 0, .268, .008, .005), HITAM],
    ['teropong', tabung(.02, .1, 0, -.04, .13, 'y') + ` | add(${kotak(.026, .05, .03, 0, -.04, .108, .004)})`, SENJATA],
    ['lensa', tabung(.016, .104, 0, -.04, .13, 'y'), KACA]
  ],
  // pedang pendek pelaut: bilah lebar melengkung, pelindung tangan mangkuk
  'pedang-pelaut': () => [
    ['bilah', pelatYZ(halus([[.022, .07], [.026, .3], [.012, .5], [-.03, .66], [-.034, .56], [-.028, .3], [-.024, .07]], 6, true), .008), BAJA],
    ['alur', pelatYZ([[.012, .08], [.014, .3], [.004, .44], [-.002, .44], [.004, .3], [.002, .08]], .0095), BESI],
    ['gagang', bubut([[0, -.062], [.016, -.06], [.02, -.02], [.018, .02], [.016, .058], [0, .06]]), KULIT_TUA],
    ['lilitan', satu([-.045, -.028, -.011, .006, .023, .04].map(z => cincin(.0185, .003, 0, 0, z, null, 20))), KUNING],
    ['pelindung', bulat(.055, .062, .012, 0, -.008, .066) + ` | add(${pipa(halus([[0, -.05, .064], [0, -.078, .02], [0, -.07, -.04], [0, -.02, -.074]], 5), .008)})`, KUNING],
    ['pangkal', bulat(.022, .022, .018, 0, 0, -.074), KUNING]
  ],
  // keris berwarangka: bilah tersarung, dibawa, tidak dihunus
  'keris': () => [
    ['sarung', pelatYZ(halus([[.026, .07], [.022, .2], [.014, .36], [0, .43], [-.014, .36], [-.022, .2], [-.026, .07]], 5, true), .03) + ' | bevel(sharp,0.006,segs=2)', KUNING],
    ['ukiran', satu([.12, .18, .24, .3].map(z => cincin(.021 - (z - .12) * .03, .0035, 0, 0, z, null, 20))), EMAS],
    ['warangka', pelatYZ(halus([[.11, .1], [.09, .062], [0, .05], [-.08, .058], [-.125, .115], [-.085, .1], [0, .086], [.07, .09]], 5, true), .036) + ' | bevel(sharp,0.006,segs=2)', KAYU_TUA],
    ['gagang', pipa(halus([[0, 0, .05], [0, .004, .01], [0, -.002, -.03], [0, -.024, -.066]], 5), .017), KAYU],
    ['cincin', cincin(.018, .006, 0, 0, .046) + ` | add(${bulat(.021, .021, .02, 0, -.028, -.072)})`, EMAS]
  ],
  // gulungan tambang; digenggam di sisi atas lingkaran
  'tambang': () => [
    ['gulungan', satu([[-.036, .15, 0], [-.012, .158, .006], [.012, .152, -.004], [.034, .158, .004], [-.022, .13, 0], [.024, .13, 0]].map(([x, r, d]) => cincin(r, .0145, x, d, -.15, [0, 90, 0], 36))), TALI],
    ['ikat', satu([-.02, 0, .02].map(y => cincin(.044, .009, 0, y, -.29, [90, 0, 0], 20) + ' | scale(1.15,1,1)')), ANYAM_TUA],
    ['ujung', pipa(halus([[.034, -.14, -.2], [.05, -.165, -.27], [.045, -.15, -.35], [.05, -.16, -.4]], 5), .013), TALI],
    ['simpul', bulat(.019, .019, .024, .05, -.161, -.4), ANYAM_TUA]
  ],
  // teropong panjang tiga ruas; dipegang di ruas pangkal, mengarah ke -y
  'teropong-panjang': () => [
    ['ruas_besar', tabung(.035, .2, 0, -.33, 0, 'y'), KULIT_TUA],
    ['ruas_tengah', tabung(.029, .17, 0, -.16, 0, 'y'), KUNING],
    ['ruas_pangkal', tabung(.023, .19, 0, .015, 0, 'y'), KULIT],
    ['gelang', satu([[.039, -.43], [.038, -.235], [.032, -.08], [.027, .1]].map(([r, y]) => cincin(r, .006, 0, y, 0, [90, 0, 0]))), EMAS],
    ['mata', tabung(.028, .03, 0, .122, 0, 'y') + ` | add(${tabung(.021, .02, 0, .142, 0, 'y')})`, HITAM],
    ['lensa', tabung(.033, .008, 0, -.432, 0, 'y'), KACA]
  ],
  // teropong dua lensa; pusat = tengah kedua tabung, mata di +y
  'teropong-dua': () => [
    ['tabung', satu([-1, 1].map(s => `${bubut([[0, -.085], [.04, -.085], [.041, -.045], [.032, .0], [.028, .03], [0, .03]])} | rot(90,0,0) | move${P(s * .043, 0, 0)}`)), HITAM],
    ['leher', satu([-1, 1].map(s => tabung(.02, .05, s * .038, .045, 0, 'y'))), KULIT_TUA],
    ['mata', satu([-1, 1].map(s => tabung(.025, .022, s * .038, .076, 0, 'y'))), KARET],
    ['gelang', satu([-1, 1].flatMap(s => [cincin(.041, .004, s * .043, -.083, 0, [90, 0, 0]), cincin(.03, .0035, s * .043, .024, 0, [90, 0, 0])])), KUNING],
    ['jembatan', kotak(.05, .03, .016, 0, -.03, .012, .004) + ` | add(${kotak(.05, .022, .014, 0, .03, .01, .004)}) | add(${tabung(.009, .1, 0, 0, .02, 'y')})`, BESI],
    ['roda_fokus', tabung(.015, .03, 0, .02, .024, 'y', 16), KUNING],
    ['lensa', satu([-1, 1].map(s => tabung(.036, .006, s * .043, -.086, 0, 'y'))), KACA]
  ],
  // peta terbuka selebar dada, ujungnya masih menggulung; muka gambar menghadap +y (ke pembaca)
  'peta-terbuka': () => [
    ['lembar', kotak(.44, .006, .28, 0, 0, .02, .002), KERTAS],
    ['gulung', satu([-1, 1].map(s => tabung(.017, .285, s * .225, -.004, .02, 'z', 20))), KERTAS],
    ['pulau', satu([[-.11, .07, .05, .03], [-.05, .02, .035, .05], [.06, .07, .06, .028], [.12, -.02, .045, .035], [.0, -.05, .055, .022]].map(([x, z, a, b]) => `cyl(1,0.003,segs=18,axis=y) | scale${P(a, 1, b)} | move${P(x, .0035, z)}`)), HIJAU],
    ['jalur', satu([[-.15, -.06], [-.11, -.035], [-.07, -.045], [-.03, .0], [.01, .025], [.05, .02], [.09, .04]].map(([x, z]) => kotak(.02, .003, .007, x, .004, z, 0, [0, -25, 0]))), MERAH],
    ['tepi', satu([-1, 1].map(s => kotak(.4, .0075, .006, 0, 0, .02 + s * .125))), KULIT]
  ],
  // peta/denah tergulung dengan pita
  'peta-gulung': () => [
    ['gulungan', 'cyl(0.026,0.42,segs=28) | cut(cyl(0.017,0.5,segs=24)) | move(0,0,0.04)', KERTAS],
    ['lapis', 'cyl(0.017,0.42,segs=24) | cut(cyl(0.01,0.5,segs=20)) | move(0,0,0.046)', KERTAS],
    ['tepi', kotak(.006, .02, .42, .024, .012, .04, .001), KULIT],
    ['pita', satu([-.1, .16].map(z => cincin(.0275, .0045, 0, 0, z))), MERAH],
    ['simpul', satu([-1, 1].map(s => bulat(.017, .008, .01, s * .016, -.032, .16, 14))) + ` | add(${bulat(.008, .008, .008, 0, -.032, .16, 12)})`, MERAH]
  ],
  // kantong koin kulit; leher kantong digenggam, isi menggantung
  'kantong-koin': () => [
    ['kantong', bubut([[0, -.21], [.045, -.205], [.078, -.175], [.086, -.135], [.07, -.09], [.036, -.05], [.022, -.02], [.021, .02], [.034, .05], [.03, .054], [0, .045]], 24), KULIT],
    ['lipit', satu(lingkar(10, t => pipa([[.034 * Math.cos(t), .034 * Math.sin(t), .05], [.0215 * Math.cos(t), .0215 * Math.sin(t), 0], [.037 * Math.cos(t), .037 * Math.sin(t), -.05], [.072 * Math.cos(t), .072 * Math.sin(t), -.092]], .0045))), KULIT_TUA],
    ['tali', cincin(.026, .006, 0, 0, -.03) + ` | add(${pipa(halus([[.024, -.01, -.03], [.05, -.03, -.06], [.06, -.05, -.12]], 4), .005)})`, TALI],
    ['koin', satu([[0, -.012, 8], [.012, .01, -20], [-.014, .006, 25]].map(([x, y, a]) => `cyl(0.017,0.005,segs=20,axis=y) | rot(0,0,${a}) | move${P(x, y, .056)}`)), EMAS]
  ],
  // buku catatan terbuka di telapak kiri; halaman menghadap +y (pembaca), punggung buku di z
  'buku-terbuka': () => [
    ['sampul', satu([-1, 1].map(s => kotak(.135, .009, .2, s * .069, .008, 0, .003, [0, 0, s * -9]))) + ` | add(${tabung(.011, .2, 0, 0, 0, 'z', 16)})`, KULIT],
    ['halaman', satu([-1, 1].map(s => kotak(.122, .02, .184, s * .066, .023, 0, .004, [0, 0, s * -9]))), KERTAS],
    ['baris', satu([-1, 1].flatMap(s => [.06, .035, .01, -.015, -.04, -.065].map((z, i) => kotak(i % 3 === 2 ? .055 : .088, .003, .006, s * .066, .0336, z, 0, [0, 0, s * -9])))), KULIT_TUA],
    ['pita', kotak(.01, .004, .06, .012, .028, -.115, .001), MERAH]
  ],
  'buku-tutup': () => [
    ['sampul', kotak(.05, .16, .22, 0, -.02, 0, .006) + ` | cut(${kotak(.036, .16, .206, 0, -.03, 0)})`, KULIT],
    ['halaman', kotak(.038, .146, .204, 0, -.022, 0, .002), KERTAS],
    ['punggung', satu([-.075, -.04, .04, .075].map(z => kotak(.056, .012, .01, 0, .058, z, .003))), KUNING],
    ['sudut', satu([-1, 1].map(s => kotak(.054, .02, .02, 0, -.092, s * .101, .004))), KUNING]
  ],
  'pena-bulu': () => [
    ['batang', pipa(halus([[0, -.022, -.09], [0, -.008, -.04], [0, 0, 0], [0, .006, .08], [0, .03, .18], [0, .06, .24]], 4), .0055), PUTIH],
    ['mata_pena', pindah('cone(0.001,0.006,0.03,segs=14) | rot(16,0,0)', 0, -.026, -.104), HITAM],
    ['bulu', pelatYZ(halus([[.006, .05], [-.014, .09], [-.012, .16], [.03, .24], [.075, .285], [.072, .22], [.05, .13], [.022, .07]], 5, true), .006), PUTIH],
    ['belah', satu([[-.006, .13], [.012, .19], [.054, .17]].map(([y, z]) => kotak(.009, .022, .004, 0, y, z, 0, [35, 0, 0]))), KAIN_BIRU]
  ],
  // tongkat kerajaan: batang emas beruas, kepala bola permata polos
  'tongkat-raja': () => [
    ['batang', bubut([[0, -.3], [.014, -.3], [.016, -.1], [.0175, 0], [.016, .1], [.014, .26], [0, .26]]), EMAS],
    ['ruas', satu([-.2, -.075, .075, .17].map(z => bulat(.023, .023, .011, 0, 0, z))), EMAS],
    ['gagang', bubut([[0, -.062], [.0195, -.062], [.0205, 0], [.0195, .062], [0, .062]]), M('velvet', '#7d1f33', .9)],
    ...lingkar(6, (t, i) => ['kelopak' + i, pipa(halus([[.012 * Math.cos(t), .012 * Math.sin(t), .25], [.046 * Math.cos(t), .046 * Math.sin(t), .29], [.05 * Math.cos(t), .05 * Math.sin(t), .335], [.024 * Math.cos(t), .024 * Math.sin(t), .374]], 4), .0065), EMAS]),
    ['permata', 'icosphere(0.036,subdiv=1) | move(0,0,0.318)', M('glass', '#b3243b', .15)],
    ['puncak', bulat(.017, .017, .017, 0, 0, .385) + ` | add(${bulat(.009, .009, .013, 0, 0, .407)})`, EMAS],
    ['ujung', bulat(.022, .022, .026, 0, 0, -.31), EMAS]
  ],
  // keranjang anyam bergagang lengkung berisi buah pala; digenggam di puncak gagang
  'keranjang-pala': () => [
    ['badan', `${bubut([[0, -.34], [.1, -.34], [.125, -.3], [.15, -.2], [.155, -.165], [.143, -.165], [.138, -.2], [.112, -.3], [.09, -.325], [0, -.325]], 32)}`, ANYAM],
    ['anyaman', satu([-.32, -.295, -.27, -.245, -.22, -.195].map((z, i) => cincin(.112 + .0065 * i, .0065, 0, 0, z, null, 32))), ANYAM_TUA],
    ['jari', satu(lingkar(14, t => pipa([[.1 * Math.cos(t), .1 * Math.sin(t), -.338], [.13 * Math.cos(t), .13 * Math.sin(t), -.3], [.158 * Math.cos(t), .158 * Math.sin(t), -.17]], .006))), ANYAM],
    ['bibir', cincin(.153, .012, 0, 0, -.163, null, 32), ANYAM_TUA],
    ['gagang', pipa(busur(16, u => [0, -.15 * Math.cos(u * Math.PI), -.17 + .17 * Math.sin(u * Math.PI)]), .0125), ANYAM_TUA],
    ['pala', satu([[-.07, -.06], [.03, -.09], [.09, -.02], [-.02, .01], [.06, .07], [-.08, .05], [0, .1], [-.1, -.005]].map(([x, y], i) => bulat(.037, .037, .034, x, y, -.168 + (i === 3 ? .02 : 0), 16))), KUNING_CAT],
    ['fuli', satu([[.0, -.035], [.05, .02], [-.05, .085]].map(([x, y]) => bulat(.024, .024, .028, x, y, -.137, 14))), FULI],
    ['daun', satu([[-.045, -.02, 30], [.09, .03, -50]].map(([x, y, a]) => `sphere(1,segs=14) | scale(0.04,0.017,0.005) | rot(0,-20,${a}) | move${P(x, y, -.132)}`)), DAUN]
  ],
  // tampah: nyiru bundar berisi biji pala; dibawa dua tangan di tepi kiri-kanan
  'tampah-pala': () => [
    ['alas', bubut([[0, -.01], [.2, -.004], [.225, .014], [.225, .022], [.2, .008], [0, .002]], 40), BAMBU],
    ['bibir', cincin(.226, .012, 0, 0, .018, null, 40), ANYAM_TUA],
    ['anyaman', satu([.05, .1, .15].map(r => cincin(r, .0035, 0, 0, .0045, null, 32))) + ` | add(${satu(lingkar(6, t => `box(0.4,0.006,0.004) | rot(0,0,${f(t * 90 / Math.PI)}) | move(0,0,0.004)`))})`, ANYAM],
    ['pala', satu([[-.1, -.06], [-.05, -.11], [.02, -.08], [.09, -.09], [.13, -.01], [.07, .0], [0, .0], [-.07, .02], [-.13, .03], [-.04, .09], [.03, .08], [.1, .07], [.02, .14]].map(([x, y], i) => bulat(.027, .023, .021, x, y, .024, 14))), PALA],
    ['fuli', satu([[-.02, -.045], [.045, .04], [-.1, .075], [.06, -.13], [-.01, .045]].map(([x, y]) => bulat(.021, .025, .012, x, y, .021, 12))), FULI]
  ],
  // tongkat kayu panjang tetua: sedikit bengkok, kepala mengganjal
  'tongkat-tua': () => [
    ['batang', pipa(halus([[0, .004, -1.02], [.006, 0, -.75], [-.006, .004, -.42], [0, 0, 0], [.004, -.004, .2], [0, 0, .3]], 5), .017), KAYU_TUA],
    ['kepala', bulat(.034, .034, .04, 0, 0, .315) + ` | add(${bulat(.024, .026, .022, .022, -.008, .29)})`, KAYU_TUA],
    ['mata_kayu', satu([[.014, -.6], [-.015, -.25], [.013, .14]].map(([x, z]) => bulat(.011, .012, .017, x, -.004, z, 12))), KAYU],
    ['lilitan', satu([-.052, -.032, -.012, .008, .028, .048].map(z => cincin(.0185, .0055, 0, 0, z, null, 18))), TALI],
    ['ujung', tabung(.021, .05, 0, .004, -1.01), BESI]
  ],
  // bambu runcing: batang beruas, ujung dipotong miring; berdiri setinggi kepala
  'bambu-runcing': () => [
    ['batang', bubut([[.0001, -1.04], [.018, -1.04], [.018, .62], [.0001, .62]], 20), BAMBU],
    ['ruas', satu([-.86, -.6, -.34, -.12, .14, .4, .6].map(z => cincin(.0175, .0042, 0, 0, z, null, 20))), KAYU_MUDA],
    ['runcing', `loft([${[[.62, .018, 0], [.68, .0165, .0015], [.76, .0105, .0075], [.86, .0015, .0165]].map(([z, r, y]) => `(${f(z)},[${lingkar(16, t => P(r * Math.cos(t), y + r * Math.sin(t))).join(',')}])`).join(',')}],segs=16)`, KAIN]
  ],
  // tombak: gagang kayu, mata besi berbentuk daun, rumbai di pangkal mata
  'tombak': () => [
    ['gagang', tabung(.0165, 1.72, 0, 0, -.18, 'z', 20), KAYU_TUA],
    ['selongsong', bubut([[.0001, .64], [.021, .64], [.019, .7], [.011, .78], [.0001, .78]], 20), BESI],
    ['mata', bulat(.032, .0075, .13, 0, 0, .87, 28), BAJA],
    ['rumbai', bubut([[.0001, .665], [.024, .665], [.034, .6], [.031, .56], [.0001, .575]], 22), MERAH],
    ['ujung', tabung(.02, .06, 0, 0, -1.02), BESI]
  ],
  // tongkat jalan nenek: gagang lengkung, ujung karet. Digenggam di puncak lengkung, batang di bawahnya
  'tongkat-jalan': () => [
    ['gagang', pipa(halus([[0, .062, -.06], [0, .064, -.022], [0, .046, .0], [0, .012, .006], [0, -.028, .004], [0, -.054, -.014], [0, -.06, -.05], [0, -.06, -.1]], 5), .0165), KAYU],
    ['batang', `${bubut([[0, -.72], [.011, -.72], [.0155, -.1], [0, -.1]])} | move(0,-0.06,0)`, KAYU],
    ['gelang', cincin(.0165, .006, 0, -.06, -.12) + ` | add(${bulat(.0185, .0185, .012, 0, .062, -.064)})`, KUNING],
    ['karet', `${bubut([[0, -.765], [.02, -.765], [.021, -.75], [.017, -.705], [0, -.705]])} | move(0,-0.06,0)`, KARET]
  ],
  // kunci inggris: rahang bergigi + roda ulir + lubang gantung
  'kunci-inggris': () => [
    ['gagang', pelatYZ(halus([[-.016, -.16], [.016, -.16], [.019, -.05], [.017, .1], [-.017, .1], [-.019, -.05]], 4, true), .02) + ` | cut(${kotak(.04, .012, .16, .015, 0, -.03)}) | bevel(sharp,0.002)`, BAJA],
    ['pangkal', `cyl(0.024,0.022,segs=24,axis=x) | cut(cyl(0.011,0.05,segs=16,axis=x)) | move(0,0,-0.17)`, BAJA],
    ['rahang_tetap', pelatYZ([[.03, .09], [.05, .15], [.045, .235], [.014, .235], [.014, .165], [-.012, .15], [-.022, .09]], .032) + ' | bevel(sharp,0.004)', BAJA],
    ['rahang_geser', pelatYZ([[-.062, .13], [-.018, .13], [-.018, .165], [-.024, .23], [-.05, .222], [-.066, .165]], .028) + ' | bevel(sharp,0.004)', BESI],
    ['gigi', satu([.178, .194, .21, .225].flatMap(z => [kotak(.03, .005, .006, 0, .013, z), kotak(.026, .005, .006, 0, -.022, z - .004)])), HITAM],
    ['roda', `${tabung(.013, .04, 0, -.012, .115, 'y', 14)} | add(${satu([-.024, -.012, 0].map(y => cincin(.013, .003, 0, y, .115, [90, 0, 0], 14)))})`, KUNING]
  ],
  // gagang telepon lapangan + kabel keriting
  'radio-genggam': () => [
    ['badan', kotak(.052, .04, .23, 0, 0, .01, .012), M('olive', '#5a6046', .7)],
    ['kepala', kotak(.06, .046, .03, 0, 0, .135, .008), HITAM],
    ['dengar', `${bubut([[0, 0], [.024, 0], [.024, .008], [.02, .012], [0, .012]])} | rot(-90,0,0) | move${P(0, .02, .09)}`, HITAM],
    ['bicara', `${bubut([[0, 0], [.02, 0], [.02, .006], [.016, .01], [0, .01]])} | rot(-90,0,0) | move${P(0, .02, -.075)}`, HITAM],
    ['tombol', kotak(.012, .02, .045, .029, 0, .03, .004), HITAM],
    ['antena', satu([tabung(.0045, .2, .016, 0, .245, 'z', 12), tabung(.008, .022, .016, 0, .155, 'z', 16), `sphere(0.008,segs=16,rings=8) | move${P(.016, 0, .346)}`]), BESI]
  ],
  'papan-jepit': () => [
    ['papan', kotak(.2, .012, .28, 0, 0, .02, .004), KAYU],
    ['kertas', kotak(.178, .006, .235, 0, .0085, .005, .001), PUTIH],
    ['baris', satu([.09, .062, .034, .006, -.022, -.05, -.078].map((z, i) => kotak(i % 3 ? .125 : .09, .003, .007, i % 3 ? .012 : -.006, .0124, z))), KAIN_BIRU],
    ['kotak_centang', satu([.09, .062, .034, .006, -.022, -.05, -.078].map(z => kotak(.013, .003, .013, -.072, .0124, z, .001))), MERAH],
    ['jepitan', kotak(.09, .02, .026, 0, .012, .142, .005) + ` | add(${tabung(.007, .07, 0, .024, .152, 'x', 14)})`, BAJA],
    ['pensil', pindah('cyl(0.0055,0.15,segs=6) | add(cone(0.0055,0.001,0.018,segs=6), at=(0,0,-0.084)) | rot(0,8,0)', .112, .006, .02), KUNING_CAT]
  ],
  // kamera genggam 1950-an; lensa ke -y, jendela bidik ke +y
  'kamera': () => [
    ['badan', kotak(.17, .052, .084, 0, 0, 0, .012), HITAM],
    ['tutup', kotak(.172, .054, .024, 0, 0, .052, .007) + ` | add(${kotak(.05, .046, .022, 0, 0, .07, .007)})`, BAJA],
    ['alas', kotak(.172, .054, .012, 0, 0, -.044, .004), BAJA],
    ['lensa', satu([[.036, .02, -.034], [.032, .026, -.052], [.028, .018, -.072]].map(([r, t, y]) => tabung(r, t, 0, y, -.004, 'y'))), BAJA],
    ['cincin_lensa', satu([-.04, -.05, -.06].map(y => cincin(.0335, .0025, 0, y, -.004, [90, 0, 0]))), HITAM],
    ['kaca', bulat(.023, .008, .023, 0, -.08, -.004), KACA],
    ['bidik', kotak(.024, .008, .014, 0, -.026, .07, .002) + ` | add(${kotak(.026, .01, .016, 0, .026, .07, .003)})`, KACA],
    ['kenop', tabung(.014, .012, .058, 0, .07, 'z', 18) + ` | add(${tabung(.012, .012, -.058, 0, .07, 'z', 18)}) | add(${tabung(.007, .016, -.034, 0, .07, 'z', 14)})`, BESI],
    ['tali_kait', satu([-1, 1].map(s => cincin(.008, .0022, s * .09, 0, .036, [90, 0, 0], 16))), BAJA]
  ],
  // bor gigi: gagang ramping, leher menekuk, mata bor kecil, selang
  'bor-gigi': () => [
    ['gagang', bubut([[0, -.08], [.012, -.08], [.0155, -.05], [.0165, 0], [.014, .05], [.01, .085], [0, .085]]), BAJA],
    ['ulir', satu([-.03, -.018, -.006, .006, .018].map(z => cincin(.0165, .0022, 0, 0, z, null, 20))), BESI],
    ['leher', pipa(halus([[0, 0, .08], [0, -.004, .11], [0, -.018, .135], [0, -.034, .15]], 4), .0085), BAJA],
    ['kepala', pindah('cyl(0.0125,0.03,segs=18,axis=y) | rot(-55,0,0)', 0, -.04, .152), BAJA],
    ['mata_bor', pipa([[0, -.045, .146], [0, -.062, .122]], .0035) + ` | add(${bulat(.006, .006, .006, 0, -.063, .12, 12)})`, KUNING],
    ['selang', pipa(halus([[0, 0, -.078], [0, .006, -.13], [.01, .03, -.18], [.02, .05, -.25]], 5), .0065), HITAM]
  ],
  'kaca-mulut': () => [
    ['gagang', bubut([[0, -.09], [.009, -.09], [.0115, -.06], [.0115, .03], [.007, .06], [.0045, .14], [0, .14]]), BAJA],
    ['ulir', satu([-.045, -.03, -.015, 0, .015].map(z => cincin(.0115, .002, 0, 0, z, null, 18))), BESI],
    ['bingkai', 'cyl(0.03,0.007,segs=28,axis=y) | rot(-38,0,0) | move(0,-0.012,0.165)', BAJA],
    ['cermin', 'cyl(0.026,0.0095,segs=28,axis=y) | rot(-38,0,0) | move(0,-0.012,0.165)', KACA]
  ],
  // bendera polos dua warna netral, bukan bendera negara mana pun; kain ke +x, bergelombang
  'bendera-polos': () => [
    ['tiang', tabung(.0145, 1.86, 0, 0, -.07), BAJA],
    ['puncak', bulat(.026, .026, .026, 0, 0, .87), EMAS],
    ['ujung', pindah('cone(0.003,0.0145,0.06,segs=18)', 0, 0, -1.03), BESI],
    ['palang', tabung(.008, .56, .28, 0, .82, 'x', 14), BAJA],
    ['kain', `sheet([${[.815, .7, .585, .47].map(z => `[${busur(20, u => P(.012 + u * .54, .022 * Math.sin(u * 9 + z * 3), z)).join(',')}]`).join(',')}], t=0.007)`, KUNING_CAT],
    ['kain_tengah', `sheet([${[.7, .585].map(z => `[${busur(20, u => P(.012 + u * .54, .022 * Math.sin(u * 9 + z * 3), z)).join(',')}]`).join(',')}], t=0.0115)`, PUTIH],
    ['ikat', satu([.8, .64, .485].map(z => cincin(.017, .005, 0, 0, z, null, 16))), TALI]
  ],
  // layang-layang belah ketupat berekor; digenggam di tulang tengah, muka ke -y
  'layangan': () => [
    ['kain_atas', pelatXZ([[0, .3], [-.2, .1], [0, .1]], .006), MERAH],
    ['kain_atas2', pelatXZ([[0, .3], [.2, .1], [0, .1]], .006), KUNING_CAT],
    ['kain_bawah', pelatXZ([[-.2, .1], [0, .1], [0, -.24]], .006), KUNING_CAT],
    ['kain_bawah2', pelatXZ([[.2, .1], [0, .1], [0, -.24]], .006), BIRU],
    ['tulang', pipa([[0, .008, .305], [0, .008, -.245]], .0065) + ` | add(${pipa(halus([[-.203, .004, .1], [0, .012, .1], [.203, .004, .1]], 5), .0055)})`, BAMBU],
    ['ekor', pipa(halus([[0, .004, -.24], [.03, .0, -.31], [-.025, .0, -.38], [.02, .0, -.45], [0, 0, -.5]], 5), .0045), TALI],
    ['pita', satu([[.03, -.31, MERAH], [-.025, -.38, BIRU], [.018, -.45, KUNING_CAT]].map(([x, z]) => pelatXZ([[x - .035, z + .017], [x, z], [x + .035, z + .017], [x + .035, z - .017], [x, z], [x - .035, z - .017]].filter((_, i) => i !== 4), .007))), MERAH]
  ],
  // bola kulit panel klasik diameter 22 cm (tanpa merek)
  'bola': () => [
    ['kulit', 'icosphere(0.108,subdiv=3)', PUTIH],
    ['jahitan', satu([[0, 0, 0], [90, 0, 0], [0, 90, 0], [45, 0, 0], [-45, 0, 0]].map(r => cincin(.1075, .0028, 0, 0, 0, r, 40))), KULIT_TUA],
    ['panel', satu([[0, -1, 0], [0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].map(([x, y, z]) => bulat(x ? .006 : .034, y ? .006 : .034, z ? .006 : .034, x * .1055, y * .1055, z * .1055, 16))), HITAM]
  ],
  // boneka beruang kain; dipeluk satu tangan di pinggang bonekanya
  'boneka': () => [
    ['badan', bulat(.05, .044, .068, 0, 0, 0) + ` | add(${bulat(.058, .053, .053, 0, -.004, .102)})`, KULIT],
    ['telinga', satu([-1, 1].map(s => bulat(.022, .013, .022, s * .043, 0, .146, 16))), KULIT],
    ['lengan', satu([-1, 1].map(s => `sphere(1,segs=16) | scale(0.021,0.022,0.05) | rot(0,${s * 40},0) | move${P(s * -.062, -.012, .024)}`)), KULIT],
    ['kaki', satu([-1, 1].map(s => bulat(.025, .034, .044, s * .03, -.014, -.082, 16))), KULIT],
    ['moncong', bulat(.027, .02, .021, 0, -.05, .09, 16) + ` | add(${satu([-1, 1].map(s => bulat(.013, .008, .013, s * .043, -.009, .147, 12)))}) | add(${bulat(.033, .012, .043, 0, -.036, -.004, 16)})`, KERTAS],
    ['muka', satu([-1, 1].map(s => bulat(.0065, .005, .0075, s * .021, -.053, .113, 12))) + ` | add(${bulat(.009, .007, .0065, 0, -.07, .097, 12)})`, HITAM],
    ['pita', satu([-1, 1].map(s => bulat(.022, .009, .013, s * .02, -.05, .056, 14))) + ` | add(${bulat(.009, .01, .009, 0, -.053, .056, 12)})`, MERAH]
  ],
  'lolipop': () => [
    ['batang', tabung(.008, .23, 0, 0, .015, 'z', 16), PUTIH],
    ['permen', 'cyl(0.058,0.022,segs=36,axis=y) | bevel(sharp,0.007,segs=2) | move(0,0,0.175)', MERAH],
    ['pusaran', satu([-1, 1].map(s => pipa(Array.from({ length: 40 }, (_, i) => { const u = i / 39, t = u * Math.PI * 4.4; return [s * (.006 + .044 * u) * Math.cos(t), s * .0105, .175 + (.006 + .044 * u) * Math.sin(t)]; }), .0045))), PUTIH],
    ['pita', satu([-1, 1].map(s => bulat(.021, .008, .012, s * .019, -.006, .108, 14))) + ` | add(${bulat(.008, .01, .008, 0, -.006, .108, 12)})`, BIRU]
  ],
  // tas belanja anyam; digenggam di puncak dua tali
  'tas-belanja': () => [
    ['badan', `loft([${[[-.44, .062, .125], [-.4, .072, .145], [-.2, .066, .16]].map(([z, a, b]) => `(${z},${titik(oval(a, b))})`).join(',')}]) | cut(loft([${[[-.42, .054, .117], [-.18, .058, .152]].map(([z, a, b]) => `(${z},${titik(oval(a, b))})`).join(',')}]))`, KAIN],
    ['garis', satu([[-.375, .0745, .148], [-.31, .0725, .152], [-.245, .07, .1575]].map(([z, a, b]) => `loft([${[-.011, .011].map(d => `(${f(z + d)},${titik(oval(a, b))})`).join(',')}]) | cut(loft([${[-.02, .02].map(d => `(${f(z + d)},${titik(oval(a - .006, b - .006))})`).join(',')}]))`)), MERAH],
    ['bibir', pipa([...oval(.066, .16, 32), [.066, 0]].map(([x, y]) => [x, y, -.2]), .008), KULIT],
    ['tali', satu([-1, 1].map(s => pipa(busur(16, u => [s * (.063 - .052 * Math.sin(u * Math.PI)), -.09 * Math.cos(u * Math.PI), -.22 + .222 * Math.pow(Math.sin(u * Math.PI), .75)]), .0095))), KULIT],
    ['isi_roti', `sphere(1,segs=20) | scale(0.032,0.034,0.14) | rot(14,0,0) | move(0.012,0.06,-0.2)`, KAYU_MUDA],
    ['isi_sayur', satu([[0, -.07, -.165], [.015, -.1, -.18], [-.018, -.045, -.178], [.0, -.085, -.14]].map(([x, y, z]) => bulat(.032, .036, .036, x, y, z, 14))), DAUN],
    ['isi_buah', satu([[-.02, .005, -.19], [.025, -.01, -.185]].map(p => bulat(.034, .034, .034, ...p, 16))), MERAH]
  ],
  // tongkat komando pendek perwira
  'tongkat-komando': () => [
    ['batang', bubut([[0, -.2], [.011, -.2], [.0135, 0], [.0115, .3], [0, .3]]), KAYU_TUA],
    ['kepala', bulat(.021, .021, .024, 0, 0, -.21) + ` | add(${tabung(.0155, .035, 0, 0, -.18)})`, KUNING],
    ['ujung', bubut([[0, .27], [.014, .27], [.014, .31], [.008, .335], [0, .338]]), KUNING],
    ['lilitan', satu([-.055, -.04, -.025, -.01, .005, .02, .035, .05].map(z => cincin(.0138, .0045, 0, 0, z, null, 18))), KULIT]
  ],
  // cangkul: gagang 1,05 m, mata besi melengkung ke -y
  'cangkul': () => [
    ['gagang', pipa(halus([[0, .006, -.38], [0, 0, -.1], [0, -.003, .3], [0, 0, .66]], 5), .017), KAYU_MUDA],
    ['pasak', tabung(.027, .075, 0, 0, .625) + ` | add(${kotak(.03, .06, .05, 0, -.03, .625, .006)})`, BESI],
    ['mata', `sheet([${[-.09, -.045, 0, .045, .09].map(x => `[${busur(8, u => P(x * (.72 + .28 * u), -.045 - .235 * u, .63 - .012 - .1 * u * u)).join(',')}]`).join(',')}], t=0.011)`, BESI],
    ['tepi', kotak(.182, .024, .013, 0, -.273, .522, .003, [36, 0, 0]), BAJA]
  ],
  // seikat padi menguning
  'ikat-padi': () => [
    ['batang', satu(lingkar(11, (t, i) => { const r = i % 2 ? .013 : .02, R = r * 3.6; return pipa(halus([[r * 1.25 * Math.cos(t), r * 1.25 * Math.sin(t), -.18], [r * .8 * Math.cos(t), r * .8 * Math.sin(t), 0], [r * 1.5 * Math.cos(t), r * 1.5 * Math.sin(t), .13], [R * Math.cos(t), R * Math.sin(t), .25]], 4), .0058); })), BAMBU],
    ['bulir', satu(lingkar(11, (t, i) => { const r = (i % 2 ? .013 : .02) * 3.6; return pipa(halus([[r * Math.cos(t), r * Math.sin(t), .24], [(r + .03) * Math.cos(t), (r + .03) * Math.sin(t), .3], [(r + .075) * Math.cos(t), (r + .075) * Math.sin(t), .29], [(r + .1) * Math.cos(t), (r + .1) * Math.sin(t), .235]], 4), .0115); })), KUNING_CAT],
    ['ikatan', satu([.052, .066].map(z => cincin(.024, .0065, 0, 0, z, null, 20))), ANYAM_TUA],
    ['daun', satu([[.6, .1], [2.7, .12], [4.6, .09]].map(([t, r]) => pipa(halus([[.02 * Math.cos(t), .02 * Math.sin(t), .06], [.06 * Math.cos(t), .06 * Math.sin(t), .17], [(r + .03) * Math.cos(t), (r + .03) * Math.sin(t), .16]], 5), .0055))), DAUN]
  ],
  'palu': () => [
    ['gagang', `loft([${[[-.13, .016, .02], [-.09, .0165, .0225], [0, .0145, .019], [.1, .0125, .0165], [.2, .012, .016]].map(([z, a, b]) => `(${z},${titik(oval(a, b, 24))})`).join(',')}])`, KAYU],
    ['kepala', kotak(.042, .07, .046, 0, -.005, .195, .006) + ` | add(${tabung(.0245, .05, 0, -.06, .195, 'y', 20)}) | add(${tabung(.029, .018, 0, -.088, .195, 'y', 20)})`, BESI],
    ['baji', pelatYZ([[.028, .218], [.085, .2], [.092, .194], [.028, .172]], .036), BESI],
    ['kunci', kotak(.012, .02, .012, 0, 0, .222, .002), BAJA]
  ],
  // joran pancing + penggulung; ujung melentur
  'pancing': () => [
    ['joran', satu([[[[0, 0, .08], [0, 0, .5]], .0095], [[[0, 0, .49], [0, -.012, .86]], .007], [[[0, -.0115, .85], [0, -.04, 1.1], [0, -.085, 1.28]], .0045]].map(([a, r]) => pipa(a, r))), BAMBU],
    ['gagang', bubut([[0, -.24], [.02, -.24], [.0215, -.18], [.0165, -.14], [.017, .06], [.019, .08], [.012, .1], [0, .1]]), KAYU_TUA],
    ['gabus', satu([-.2, .07].map(z => cincin(.0185, .006, 0, 0, z, null, 20))), KUNING],
    ['penggulung', `cyl(0.036,0.032,segs=24,axis=x) | move(0,-0.055,0.125) | add(${kotak(.012, .045, .014, 0, -.022, .125, .003)})`, BESI],
    ['engkol', pipa([[.016, -.055, .125], [.034, -.055, .125], [.034, -.086, .144]], .0042) + ` | add(${bulat(.012, .008, .008, .044, -.088, .145, 12)})`, KUNING],
    ['mata_kail', satu([[0, .35], [-.006, .7], [-.05, 1.12]].map(([y, z]) => cincin(.011, .0025, 0, y - .017, z, null, 14))), BAJA],
    ['senar', pipa(halus([[0, -.052, .155], [0, -.024, .4], [0, -.034, .75], [0, -.07, 1.12], [0, -.092, 1.28], [0, -.098, 1.1], [0, -.1, .92]], 4), .0022), PUTIH],
    ['pelampung', bulat(.015, .015, .023, 0, -.1, .9, 14), MERAH]
  ],
  'kuas-lukis': () => [
    ['gagang', bubut([[0, -.13], [.005, -.128], [.0105, -.05], [.0125, 0], [.009, .07], [0, .07]]), KAYU],
    ['logam', bubut([[0, .06], [.0105, .06], [.0135, .105], [0, .105]]), BAJA],
    ['bulu', bubut([[0, .1], [.013, .1], [.0165, .125], [.0115, .155], [.001, .178], [0, .178]]), KULIT_TUA],
    ['cat', bubut([[0, .136], [.0165, .134], [.0128, .157], [.0018, .182], [0, .182]]), BIRU]
  ],
  // palet: bidang mendatar, ibu jari lewat lubang; pusat di lubang
  'palet': () => [
    ['papan', `extrude2d(${titik(halus([[.06, .05], [.07, -.08], [.02, -.21], [-.09, -.27], [-.2, -.2], [-.23, -.06], [-.17, .05], [-.07, .045], [-.03, .075]], 5, true))}, z0=-0.006, z1=0.006) | cut(cyl(0.021,0.05,segs=24)) | bevel(sharp,0.002)`, KAYU_MUDA],
    ...[[.03, -.13, MERAH], [-.03, -.2, KUNING_CAT], [-.12, -.2, BIRU], [-.18, -.12, HIJAU], [-.17, -.02, PUTIH]].map(([x, y, w], i) => ['cat' + i, bulat(.029, .025, .009, x, y, .008, 16) + ` | add(${bulat(.013, .012, .012, x + .006, y, .012, 12)})`, w]),
    ['campur', bulat(.05, .036, .005, -.07, -.1, .006, 18), KAIN_BIRU]
  ],
  // cangkir kaleng bergagang; gagang di +y, digenggam dari belakang
  'cangkir': () => [
    ['cangkir', `${bubut([[0, -.05], [.043, -.05], [.047, -.045], [.047, .055], [.0415, .055], [.0415, -.042], [0, -.042]], 30)} | move(0,-0.064,0)`, PUTIH],
    ['bibir', cincin(.0445, .0045, 0, -.064, .055), BIRU],
    ['kopi', tabung(.0415, .006, 0, -.064, .034), KULIT_TUA],
    ['gagang', pipa(halus([[0, -.02, .036], [0, .004, .034], [0, .01, 0], [0, .004, -.03], [0, -.02, -.03]], 5), .0075), PUTIH]
  ],
  // tas kerja kulit; digenggam di gagang atas
  'tas-kerja': () => [
    ['badan', kotak(.115, .4, .28, 0, 0, -.175, .016), KULIT],
    ['tutup', kotak(.123, .404, .12, 0, 0, -.092, .014), KULIT_TUA],
    ['sabuk', satu([-1, 1].map(s => kotak(.129, .03, .19, 0, s * .115, -.125, .005))), KULIT],
    ['kunci', satu([-1, 1].flatMap(s => [-1, 1].map(t => kotak(.007, .04, .03, t * .066, s * .115, -.16, .003)))), KUNING],
    ['jahitan', satu([-1, 1].map(s => kotak(.119, .36, .005, 0, 0, -.175 + s * .0, 0) + ` | move${P(0, 0, s * -.06 - .05)}`)), KUNING],
    ['sudut', satu([-1, 1].map(s => kotak(.12, .035, .035, 0, s * .185, -.3, .01))), KULIT_TUA],
    ['gagang', pipa(halus([[0, -.075, -.04], [0, -.07, -.012], [0, -.045, .002], [0, 0, .004], [0, .045, .002], [0, .07, -.012], [0, .075, -.04]], 4), .0135), KULIT_TUA],
    ['kait', satu([-1, 1].map(s => cincin(.014, .004, 0, s * .075, -.034, [90, 0, 0], 16))), KUNING]
  ],
  // tas tangan nona: badan membulat, gagang tunggal, kunci bola
  'tas-tangan': () => [
    ['badan', `loft([${[[-.3, .04, .1], [-.285, .05, .118], [-.22, .052, .122], [-.15, .036, .1], [-.13, .022, .088]].map(([z, a, b]) => `(${z},${titik(oval(a, b))})`).join(',')}])`, MERAH],
    ['bingkai', `loft([${[[-.137, .025, .092], [-.12, .023, .089]].map(([z, a, b]) => `(${z},${titik(oval(a, b))})`).join(',')}])`, EMAS],
    ['kunci', satu([-1, 1].map(s => bulat(.0105, .0105, .0105, 0, s * .009, -.11, 14))), EMAS],
    ['gagang', pipa(busur(18, u => [0, -.078 * Math.cos(u * Math.PI), -.122 + .124 * Math.pow(Math.sin(u * Math.PI), .8)]), .0095), HITAM],
    ['kait', satu([-1, 1].map(s => cincin(.011, .0035, 0, s * .078, -.12, [90, 0, 0], 14))), EMAS],
    ['hias', satu([-1, 1].map(s => pipa(busur(12, u => [s * (.053 - .004 * Math.abs(u - .5)), -.075 + .15 * u, -.2 - .04 * Math.sin(u * Math.PI)]), .0035))), EMAS]
  ],
  // ember seng; digenggam di puncak gagang kawat
  'ember': () => [
    ['badan', `${bubut([[0, -.42], [.098, -.42], [.102, -.41], [.138, -.195], [.131, -.195], [.096, -.405], [0, -.405]], 32)}`, BAJA],
    ['rusuk', satu([[.1075, -.375], [.127, -.265], [.138, -.195]].map(([r, z]) => cincin(r, .006, 0, 0, z, null, 32))), BESI],
    ['air', tabung(.125, .006, 0, 0, -.24, 'z', 32), KACA],
    ['telinga', satu([-1, 1].map(s => kotak(.03, .012, .04, 0, s * .14, -.2, .003))), BESI],
    ['gagang', pipa(busur(18, u => [0, -.146 * Math.cos(u * Math.PI), -.2 + .2 * Math.sin(u * Math.PI)]), .0055), BESI],
    ['kayu', tabung(.0145, .09, 0, 0, 0, 'y', 18), KAYU]
  ],
  // lentera minyak; digenggam di puncak gagang kawat
  'lentera': () => [
    ['alas', bubut([[0, -.36], [.062, -.36], [.066, -.35], [.066, -.315], [.045, -.295], [0, -.295]]), MERAH],
    ['kaca', bubut([[0, -.298], [.036, -.298], [.05, -.26], [.05, -.225], [.034, -.185], [0, -.185]]), M('glass', '#f3d99a', .15)],
    ['api', bulat(.012, .012, .026, 0, 0, -.243, 14), M('skyglass', '#ffb347', .4)],
    ['tutup', bubut([[0, -.19], [.044, -.19], [.052, -.18], [.03, -.155], [.03, -.135], [.04, -.13], [.012, -.105], [0, -.105]]), MERAH],
    ['rangka', satu([-1, 1].map(s => pipa(halus([[0, s * .056, -.34], [0, s * .074, -.3], [0, s * .072, -.21], [0, s * .042, -.165]], 4), .0065))), MERAH],
    ['kawat', satu([-.27, -.235].map(z => cincin(.054, .0025, 0, 0, z, null, 28))), BESI],
    ['gagang', pipa(busur(18, u => [0, -.07 * Math.cos(u * Math.PI), -.2 + .2 * Math.pow(Math.sin(u * Math.PI), .7)]), .005) + ` | add(${tabung(.011, .06, 0, 0, 0, 'y', 16)})`, BESI]
  ],
  // jeriken bahan bakar bergagang tiga; digenggam di gagang tengah
  'jeriken': () => [
    ['badan', kotak(.13, .3, .37, 0, 0, -.235, .024), HIJAU],
    ['tekan', satu([-1, 1].map(s => pipa([[s * .066, -.1, -.34], [s * .066, .1, -.13]], .009) + ` | add(${pipa([[s * .066, .1, -.34], [s * .066, -.1, -.13]], .009)})`)), HIJAU],
    ['gagang', satu([-.036, 0, .036].map(x => pipa(halus([[x, -.075, -.055], [x, -.07, -.012], [x, -.04, .0], [x, .04, .0], [x, .07, -.012], [x, .075, -.055]], 4), .0095))), HIJAU],
    ['tutup', `cyl(0.032,0.045,segs=22) | rot(35,0,0) | move(0,-0.125,-0.04) | add(${kotak(.03, .06, .012, 0, -.11, -.018, .003, [35, 0, 0])})`, BESI],
    ['sambungan', `box(0.008,0.306,0.376) | bevel(sharp,0.003) | cut(box(0.02,0.28,0.35)) | move(0,0,-0.235)`, BESI]
  ]
};

fs.mkdirSync(OUT, { recursive: true });
const pilih = process.argv.slice(2), daftar = Object.keys(ASET).filter(k => !pilih.length || pilih.includes(k));
for (const k of daftar) {
  const isi = ASET[k]().map(([n, bentuk, bahan]) => `${n} = ${bentuk} | ${bahan}`);
  fs.writeFileSync(`${OUT}/genggam-${k}.forma`, `# genggam-${k}: dibuat oleh tools/forma/kit-genggam.mjs; edit generatornya, bukan file ini.\n# Meter; titik (0,0,0) = genggaman tangan, z searah gagang, depan -y.\n${isi.join('\n')}\n`);
}
console.log(daftar.length + ' barang genggam');
export { ASET };
