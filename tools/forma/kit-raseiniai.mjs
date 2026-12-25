// Kit 047 Tank KV di Raseiniai (Lituania, Juni 1941).
// Ukuran meter 1:1. Frame Sculta: x = lebar, y = panjang (DEPAN = -y), z = atas; di engine depan menghadap +z.
// Tanpa tulisan, nomor, merek, atau lambang. Bentuk dari ciri umum, ukuran perkiraan; belum dicocokkan ke foto.
//   dalam-menara-kv-41   ruang dalam menara dilihat dari belakang; titik 0 = tengah celah intip. Pelat depan bercelah, sungsang meriam, roda putar menara, rak peluru, lampu
//   gandeng-88           dua gandar roda untuk meriam antiudara-88 saat ditarik (meriamnya dinaikkan 0,35 m di atasnya); batang tarik di belakang (+y)
//   ikat-peledak-41      enam kotak bahan peledak diikat tali kanvas, dengan sumbu
//   lubang-tembus-88     lubang peluru di pelat baja: bibir terlipat, dalamnya hitam; bidang tempel z = 0 menghadap +z
//   gores-pantul-50      bekas peluru yang memantul: cekungan dangkal berbibir; bidang tempel z = 0
//   makam-tanpa-nama-41  gundukan tanah dengan papan kayu kosong dan seikat bunga padang
// Pakai: node tools/forma/kit-raseiniai.mjs -> forma-build -> cek-kedip -> tanam-tekstur
import fs from 'node:fs';
const OUT = 'assets/forma/src';

const f = n => +(+n).toFixed(4);
const P = (...a) => `(${a.map(f).join(',')})`;
const titik = a => `[${a.map(p => P(...p)).join(',')}]`;
const mat = (nama, warna, kasar = .75, logam = 0) => {
  const rgb = [1, 3, 5].map(i => parseInt(warna.slice(i, i + 2), 16) / 255);
  return `mat("${nama}", color=${P(...rgb)}, roughness=${kasar}, metallic=${logam})`;
};
const gabung = a => a.reduce((x, y) => `${x} | add(${y})`);
const lingkar = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 2 * Math.PI / n, i));
const kotak = (w, d, t, x, y, z, b = .004) => `box${P(w, d, t)} | bevel(sharp,${f(b)},segs=2) | move${P(x, y, z)}`;
const tabung = (r, t, x, y, z, sumbu = 'z', seg = 28) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu}) | move${P(x, y, z)}`;
const cincin = (R, r, x, y, z, rot, seg = 32) => `torus(${f(R)},${f(r)},segs=${seg},rings=10) | rot${P(...rot)} | move${P(x, y, z)}`;
const pipa = (a, r) => `tube(${titik(a)},r=${f(r)})`;
const putar = (profil, seg = 40) => `revolve(${titik(profil)},segs=${seg})`;
function halus(cp, n = 5) {
  const o = [], N = cp.length, g = i => cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  return [...o, cp[N - 1]];
}

const acak = b => () => { b |= 0; b = b + 0x6D2B79F5 | 0; let t = Math.imul(b ^ b >>> 15, 1 | b); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const CAT = mat('paint', '#8f958c', .62, .15);
const CATB = mat('paint_gelap', '#5c6259', .58, .2);
const BAJA = mat('iron', '#6a6c6b', .42, .7);
const HITAM = mat('black', '#171716', .6);
const KUNINGAN = mat('brass', '#b08a42', .36, .75);
const KULIT = mat('leather', '#5b3d25', .72);
const KARET = mat('rubber', '#1b1a18', .92);
const KAYU = mat('wood', '#9a7a52', .85);
const ABU = mat('paint_abu', '#5f666b', .55, .2);
const KANVAS = mat('canvas', '#8a7a52', .92);
const TANAH = mat('soil', '#6b4d33', .98);

const ASET = {
  'dalam-menara-kv-41': () => {
    const L = [], yp = -.10;   // muka dalam pelat depan di y = -0.04
    L.push(['pelat_depan', `${kotak(2.0, .12, 1.7, 0, yp, -.25, .01)} | cut(box(.40,.4,.115) | bevel(all,.02,segs=3) | move(0,${f(yp)},0)) | cut(loft([(0,[(-.20,-.0575),(.20,-.0575),(.20,.0575),(-.20,.0575)]),(.07,[(-.25,-.095),(.25,-.095),(.25,.095),(-.25,.095)])],segs=8) | rot(-90,0,0) | move(0,-.105,0))`, CAT]);
    // bingkai celah + baut
    L.push(['bingkai', `${kotak(.62, .022, .30, 0, -.030, 0, .008)} | cut(box(.505,.2,.195) | bevel(all,.02,segs=3))`, CATB]);
    L.push(['bingkai_baut', gabung([[-.283, .12], [-.283, 0], [-.283, -.12], [.283, .12], [.283, 0], [.283, -.12], [-.1, .124], [.1, .124], [-.1, -.124], [.1, -.124]].map(([x, z]) => `sphere(1,segs=16) | scale(.0125,.009,.0125) | move${P(x, -.0175, z)}`)), BAJA]);
    // bantal dahi di atas celah
    L.push(['bantal', `${kotak(.34, .060, .070, 0, .012, .190, .026)}`, KULIT]);
    L.push(['bantal_jahit', gabung(Array.from({ length: 15 }, (_, i) => kotak(.009, .0016, .0022, -.14 + i * .02, .0424, .190, .0006))), KANVAS]);
    L.push(['bantal_siku', gabung([-.12, .12].map(x => kotak(.030, .050, .010, x, -.015, .232, .003))), BAJA]);
    // langit-langit dan sisi miring
    L.push(['atap', kotak(2.0, 2.4, .08, 0, 1.0, .50, .01), CAT]);
    L.push(['las_atap', pipa([[-.9, -.030, .455], [-.4, -.028, .456], [.1, -.031, .455], [.9, -.029, .456]], .012), CATB]);
    L.push(['sisi', gabung([-1, 1].map(s => `box(.08,2.4,1.9) | bevel(sharp,.01,segs=2) | rot(0,${s * -9},0) | move${P(s * .92, 1.05, -.30)}`)), CAT]);
    L.push(['paku', gabung([-.62, -.46, .46, .62].flatMap(x => [.34, .16, -.02, -.20, -.38].map(z => `sphere(1,segs=14) | scale(.017,.010,.017) | move${P(x, -.038, z)}`))), CATB]);
    // sungsang meriam: blok besar, baji, tuas, rel pelindung
    const gx = .06, gz = -.50;
    L.push(['buaian', `${tabung(.135, .34, gx, .08, gz, 'y', 44)} | add(${tabung(.165, .05, gx, -.015, gz, 'y', 44)})`, CATB]);
    L.push(['sungsang', `${kotak(.30, .24, .27, gx, .34, gz, .022)} | cut(${tabung(.052, .16, gx, .42, gz, 'y', 36)})`, BAJA]);
    L.push(['sungsang_bibir', cincin(.058, .007, gx, .460, gz, [90, 0, 0], 40), KUNINGAN]);
    L.push(['baji', kotak(.040, .13, .20, gx + .172, .36, gz - .01, .008), BAJA]);
    L.push(['tuas', `${pipa(halus([[gx + .195, .34, gz + .03], [gx + .235, .36, gz + .07], [gx + .245, .40, gz + .14]], 5), .011)} | add(sphere(.022,segs=20) | move${P(gx + .245, .404, gz + .155)})`, BAJA]);
    L.push(['silinder_balik', gabung([-.075, .075].map(d => tabung(.034, .42, gx + d, .14, gz + .185, 'y', 26))), CATB]);
    L.push(['silinder_tutup', gabung([-.075, .075].map(d => tabung(.040, .022, gx + d, .355, gz + .185, 'y', 26))), KUNINGAN]);
    L.push(['pelindung', gabung([-1, 1].map(s => pipa(halus([[gx + s * .235, .20, gz - .02], [gx + s * .245, .50, gz - .02], [gx + s * .245, .72, gz - .05], [gx + s * .20, .80, gz - .10]], 5), .013))), BAJA]);
    // roda putar menara di kiri
    const rx = -.30, ry = .15, rz = -.30;
    L.push(['r_roda_cincin', cincin(.095, .011, rx, ry, rz, [90, 0, 0], 40), BAJA]);
    L.push(['r_roda_jari', gabung(lingkar(3, a => pipa([[rx, ry, rz], [rx + Math.sin(a) * .094, ry, rz + Math.cos(a) * .094]], .0075))), BAJA]);
    L.push(['r_roda_pusat', tabung(.024, .036, rx, ry, rz, 'y', 24), BAJA]);
    L.push(['r_roda_gagang', tabung(.014, .070, rx, ry + .045, rz + .095, 'y', 20), KAYU]);
    L.push(['roda_poros', `${tabung(.017, .20, rx, .05, rz, 'y', 20)} | add(${kotak(.13, .09, .13, rx, .0, rz, .014)})`, CATB]);
    // lampu ruang bersangkar, pipa kabel
    L.push(['lampu_alas', tabung(.052, .026, .30, .10, .445, 'z', 32), CATB]);
    L.push(['lampu_kaca', `sphere(1,segs=28) | scale(.036,.036,.040) | move(.30,.10,.408)`, mat('skyglass', '#ffd79a', .3)]);
    L.push(['lampu_sangkar', gabung([0, 45, 90, 135].map(d => `torus(.046,.0036,segs=36,rings=8) | rot(90,0,${d}) | move(.30,.10,.410)`)), BAJA]);
    L.push(['kabel', gabung([pipa(halus([[.30, .10, .452], [.42, .02, .440], [.44, -.022, .36], [.44, -.024, -.1], [.41, -.022, -.6]], 6), .009), pipa(halus([[-.42, -.024, .44], [-.41, -.022, .1], [-.44, -.024, -.3], [-.43, -.02, -.8]], 6), .007)]), HITAM]);
    L.push(['klem', gabung([.30, .06, -.18, -.42].flatMap(z => [kotak(.044, .016, .014, .44, -.022, z, .003), kotak(.036, .014, .012, -.425, -.024, z - .04, .003)])), BAJA]);
    // rak peluru tegak di dinding kanan & kiri
    const peluru = (x, y, z) => [`${putar([[0, 0], [.043, 0], [.043, .010], [.040, .014], [.040, .25], [.036, .275], [0, .275]], 28)} | move${P(x, y, z)}`, `${putar([[0, .27], [.0355, .27], [.0355, .33], [.030, .39], [.016, .445], [0, .455]], 28)} | move${P(x, y, z)}`];
    const rak = [.30, .42, .54, .66].flatMap(y => [peluru(-.66, y, -.42), peluru(.70, y, -.42)]);
    L.push(['selongsong', gabung(rak.map(r => r[0])), KUNINGAN]); L.push(['kepala_peluru', gabung(rak.map(r => r[1])), CATB]);
    L.push(['rak', gabung([-.66, .70].flatMap(x => [kotak(.13, .52, .018, x, .48, -.43, .004), kotak(.012, .52, .030, x + (x < 0 ? .055 : -.055), .48, -.25, .003)])), BAJA]);
    return L;
  },

  'gandeng-88': () => {
    const L = [], R = .46, ban = [], velg = [], baut = [], rangka = [], per = [];
    for (const y of [-2.95, 2.95]) { for (const s of [-1, 1]) { const x = s * .84;
        ban.push(`${putar([[R - .10, -.085], [R - .02, -.090], [R, -.060], [R + .004, -.02], [R + .004, .02], [R, .060], [R - .02, .090], [R - .10, .085], [R - .10, -.085]], 56)} | rot(0,90,0) | move${P(x, y, R)}`);
        velg.push(`${putar([[0, -.03], [.07, -.03], [.10, -.055], [.30, -.035], [R - .11, -.075], [R - .095, -.075], [R - .095, .075], [R - .11, .075], [.30, .0], [.10, -.02], [.07, .03], [0, .03]], 44)} | rot(0,90,0) | move${P(x, y, R)}`);
        baut.push(...lingkar(6, a => tabung(.013, .05, x, y + Math.cos(a) * .085, R + Math.sin(a) * .085, 'x', 12))); }
      const t = Math.sign(y); rangka.push(tabung(.042, 1.60, 0, y, R, 'x', 26), kotak(.90, .10, .09, 0, y, R + .13, .012));
      for (const s of [-1, 1]) rangka.push(pipa(halus([[s * .40, y, R + .13], [s * .34, y - t * .25, R + .22], [s * .27, y - t * .58, R + .25], [s * .24, y - t * .90, R + .25]], 5), .034));
      rangka.push(kotak(.62, .10, .30, 0, y - t * .58, R + .23, .012));
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) per.push(kotak(.055, .62 - i * .13, .012, s * .58, y, R + .062 + i * .0135, .003)); }
    L.push(['ban', gabung(ban), KARET]); L.push(['velg', gabung(velg), ABU]); L.push(['baut', gabung(baut), BAJA]); L.push(['rangka', gabung(rangka), ABU]); L.push(['per', gabung(per), BAJA]);
    // batang tarik dan palang dorong di belakang
    L.push(['batang', gabung([-1, 1].map(s => pipa([[s * .34, 3.0, R + .12], [s * .16, 3.7, R + .10], [0, 4.25, R + .08]], .032))), ABU]);
    L.push(['mata_tarik', cincin(.062, .018, 0, 4.33, R + .08, [0, 0, 0], 30), BAJA]);
    L.push(['palang', tabung(.024, 1.5, 0, 3.72, R + .15, 'x', 22), KAYU]);
    L.push(['palang_klem', gabung([-.16, .16].map(x => kotak(.05, .07, .09, x, 3.72, R + .13, .008))), BAJA]);
    return L;
  },

  'ikat-peledak-41': () => {
    const L = [], kt = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) kt.push([(i - 1) * .128, 0, .058 + j * .116]);
    L.push(['kotak', gabung(kt.map(([x, y, z]) => kotak(.120, .20, .108, x, y, z, .010))), ABU]);
    L.push(['tutup', gabung(kt.map(([x, , z]) => tabung(.019, .012, x, -.104, z, 'y', 24))), KUNINGAN]);
    L.push(['tali', gabung([-.055, .055].map(y => `box(.402,.030,.246) | bevel(all,.012,segs=3) | cut(box(.388,.1,.232) | bevel(all,.012,segs=3)) | move${P(0, y, .116)}`)), KANVAS]);
    L.push(['tali_panjang', `box(.030,.224,.250) | bevel(all,.012,segs=3) | cut(box(.1,.208,.234) | bevel(all,.012,segs=3)) | move(0,0,.116)`, KANVAS]);
    L.push(['gesper', gabung([-.055, .055].map(y => kotak(.034, .040, .008, .13, y, .2425, .002))), BAJA]);
    L.push(['pegangan', pipa(halus([[-.09, 0, .240], [-.075, 0, .290], [.075, 0, .290], [.09, 0, .240]], 6), .010), KANVAS]);
    L.push(['pemicu', `${tabung(.011, .06, 0, -.135, .174, 'y', 20)} | add(${tabung(.016, .012, 0, -.112, .174, 'y', 20)})`, KUNINGAN]);
    L.push(['sumbu', pipa(halus([[0, -.16, .174], [.02, -.22, .16], [.10, -.26, .09], [.20, -.22, .03], [.26, -.10, .012], [.22, .02, .012], [.30, .10, .012]], 7), .0055), HITAM]);
    return L;
  },

  'lubang-tembus-88': () => {
    const r = acak(88), n = 13, bibir = lingkar(n, a => { const k = .8 + r() * .5, q = a + (r() - .5) * .2, w = .030 * k; return `loft([(0,[(-.019,-.007),(.019,-.007),(.019,.007),(-.019,.007)]),(${f(w)},[(-.006,-.002),(.006,-.002),(.006,.002),(-.006,.002)])],segs=6) | rot(${f(-38 - r() * 26)},0,0) | move(0,.056,.004) | rot(0,0,${f(q * 180 / Math.PI)})`; });
    return [
      ['pinggir', putar([[.047, .001], [.050, .013], [.060, .017], [.072, .010], [.086, .003], [.090, 0], [.047, 0]], 52), BAJA],
      ['bibir', gabung(bibir), BAJA],
      ['lubang_dalam', putar([[0, .003], [.049, .005], [.049, 0], [0, 0]], 44), mat('black', '#050504', .95)],
      ['lubang_jelaga', gabung(lingkar(9, a => { const d = .10 + r() * .05, s = .007 + r() * .012; return `sphere(1,segs=12) | scale(${f(s * 1.7)},${f(s)},.003) | rot(0,0,${f(-a * 180 / Math.PI + 90)}) | move${P(Math.sin(a) * d, Math.cos(a) * d, .001)}`; })), HITAM],
    ];
  },

  'gores-pantul-50': () => {
    const r = acak(50);
    return [
      ['cekung', `${putar([[0, .0015], [.018, .002], [.030, .004], [.038, .007], [.046, .006], [.056, .002], [.060, 0], [0, 0]], 40)} | scale(1,1.7,1)`, mat('iron_terang', '#3a3b36', .85, .1)],
      ['serpih', gabung(Array.from({ length: 8 }, (_, i) => { const a = (r() - .5) * 1.5, d = .10 + r() * .07; return `sphere(1,segs=10) | scale(${f(.004 + r() * .005)},${f(.014 + r() * .02)},.0024) | rot(0,0,${f(-a * 57.3)}) | move${P(Math.sin(a) * d * .6, Math.cos(a) * d, .001)}`; })), mat('iron_gelap', '#3d3b38', .5, .5)],
    ];
  },

  'makam-tanpa-nama-41': () => {
    const L = [], r = acak(41), gum = [];
    // gundukan: bongkah tanah besar menyatu, lalu bongkah kecil di permukaannya
    L.push(['gundukan', `sphere(1,segs=48) | scale(.80,1.35,.42) | intersect(${kotak(2.2, 3.2, 1.0, 0, 0, .47, .01)})`, TANAH]);
    for (let i = 0; i < 92; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 1.02, x = Math.cos(a) * q * .82, y = Math.sin(a) * q * 1.36, z = .42 * Math.sqrt(Math.max(0, 1 - q * q)), s = .028 + r() * .060; gum.push(`sphere(1,segs=12) | scale${P(s * (1 + r() * .6), s * (1 + r() * .5), s * .72)} | rot${P(r() * 40, r() * 40, r() * 180)} | move${P(x, y, z + s * .12)}`); }
    for (let k = 0; k < 4; k++) L.push([`bongkah_${k}`, gabung(gum.filter((_, i) => i % 4 === k)), mat(k % 2 ? 'soil_terang' : 'soil_gelap', k % 2 ? '#7d5d3f' : '#574029', .98)]);
    // papan kosong di tiang pendek
    L.push(['tiang', kotak(.075, .055, 1.12, 0, 1.52, .42, .008), KAYU]);
    L.push(['papan', `${kotak(.58, .030, .25, 0, 1.477, .79, .010)} | rot(0,0,0)`, mat('wood_terang', '#b8966a', .85)]);
    L.push(['paku_papan', gabung([[-.018, .85], [.018, .73]].map(([x, z]) => tabung(.008, .006, x, 1.459, z, 'y', 12))), BAJA]);
    // seikat bunga padang tergeletak di ujung kaki
    const tangkai = [], bunga = [], bunga2 = [], pusat = [];
    for (let i = 0; i < 13; i++) { const d = (i - 6) * .035 + (r() - .5) * .02, pj = .30 + r() * .12, z0 = .40, x1 = .10 + d * 1.5, y1 = -.62 - pj * .55, z1 = z0 + .03 + r() * .07 - .12 * (pj - .3); tangkai.push(pipa(halus([[.10 + d * .16, -.30, z0 + .015], [.10 + d * .6, -.46, z0 + .05], [x1, y1, z1]], 4), .0042));
      (i % 2 ? bunga : bunga2).push(...lingkar(7, a => `sphere(1,segs=10) | scale(.011,.019,.005) | move(0,.021,0) | rot(25,0,${f(a * 57.3)}) | rot(38,0,0) | move${P(x1, y1, z1 + .006)}`)); pusat.push(`sphere(.0095,segs=12) | move${P(x1, y1, z1 + .010)}`); }
    L.push(['tangkai', gabung(tangkai), mat('foliage', '#55702f', .9)]); L.push(['bunga_biru', gabung(bunga), mat('petal', '#4f6fc0', .8)]); L.push(['bunga_putih', gabung(bunga2), mat('petal_putih', '#efe9da', .8)]); L.push(['pusat', gabung(pusat), mat('petal_kuning', '#e2b13c', .8)]);
    L.push(['tali_bunga', cincin(.036, .008, .10, -.37, .432, [90, 0, 0], 24), KANVAS]);
    return L;
  },
};

const minta = process.argv.slice(2);
for (const [kunci, isi] of Object.entries(ASET)) {
  if (minta.length && !minta.includes(kunci)) continue;
  const lukis = kunci === 'dalam-menara-kv-41' || kunci === 'makam-tanpa-nama-41' || kunci === 'gandeng-88' ? { px: 1024, besar: true } : { px: 1024 };
  const baris = [`# Kit 047 — "${kunci}" (dibuat oleh tools/forma/kit-raseiniai.mjs; edit generatornya, bukan file ini)`, `# lukis: ${JSON.stringify(lukis)}`];
  for (const [nama, bentuk, bahan] of isi()) baris.push(`${nama} = ${bentuk} | ${bahan}`);
  fs.writeFileSync(`${OUT}/${kunci}.forma`, baris.join('\n') + '\n');
  console.log(kunci, baris.length - 2, 'bagian');
}
