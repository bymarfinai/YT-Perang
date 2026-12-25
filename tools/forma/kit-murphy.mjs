// Kit 044 Audie Murphy (Holtzwihr, Januari 1945; lokasi film 1955).
// Ukuran meter 1:1. Frame Sculta: x = lebar, y = panjang (DEPAN = -y), z = atas, tapak z = 0; di engine depan menghadap +z.
// Tanpa tulisan, nomor, merek, atau lambang. Bentuk dari ciri umum, ukuran perkiraan.
//   gagang-telepon-43    gagang telepon lapangan, titik 0 = tengah gagang; corong dengar di atas (+z), corong bicara di bawah, keduanya menghadap -y
//   telepon-lapangan-43  tas kulit telepon lapangan dengan engkol samping, tali bahu, dan dudukan gagang kosong (24 × 10 × 20 cm)
//   kamera-film-55       kamera film studio besar di kaki tiga kayu: dua magasin bundar, kap lensa, kepala bergerigi dengan dua roda engkol (tinggi ±1,95 m)
//   helm-baja-41         helm baja polos dengan tali dagu, tergeletak menelungkup (28 × 24 × 17 cm)
// Pakai: node tools/forma/kit-murphy.mjs → forma-build → cek-kedip → tanam-tekstur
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

const BAKELIT = mat('black', '#1b1a19', .38);
const KULIT = mat('leather', '#6b4a2c', .7);
const KUNINGAN = mat('brass', '#a8863e', .4, .7);
const BAJA = mat('iron', '#5b5e60', .45, .7);
const HITAM = mat('paint', '#26282b', .5, .2);
const ABU = mat('paint_abu', '#6d7274', .5, .2);
const KAYU = mat('wood', '#8f6438', .6);

const ASET = {
  'gagang-telepon-43': () => {
    // batang sedikit melengkung ke belakang, dua corong berbentuk mangkuk
    const batang = halus([[0, .004, -.088], [0, .020, -.055], [0, .025, 0], [0, .020, .055], [0, .004, .088]], 5);
    const corong = (z, r, miring) => `${putar([[0, .020], [r * .62, .020], [r * .84, .008], [r, -.010], [r, -.020], [r * .86, -.024], [r * .8, -.017], [0, -.015]], 36)} | rot(-90,0,0) | rot(${miring},0,0) | move(0,-.012,${f(z)})`;
    const lubang = (z, n) => gabung(lingkar(n, a => tabung(.0022, .004, Math.cos(a) * .012, -.030, z + Math.sin(a) * .012, 'y', 8)));
    return [
      ['batang', pipa(batang, .0125), BAKELIT],
      ['saklar', kotak(.012, .010, .052, 0, .0375, .002, .003), BAJA],
      ['corong_dengar', corong(.090, .029, 0), BAKELIT],
      ['corong_bicara', corong(-.090, .031, 0), BAKELIT],
      ['lubang_dengar', lubang(.090, 7), BAJA],
      ['lubang_bicara', lubang(-.090, 9), BAJA],
      ['pangkal_kabel', tabung(.0065, .022, 0, .010, -.124, 'z', 14), BAKELIT],
    ];
  },

  'telepon-lapangan-43': () => {
    const L = [['tas', kotak(.24, .10, .175, 0, 0, .0875, .012), KULIT]];
    L.push(['tutup', `${kotak(.252, .112, .050, 0, 0, .180, .014)}`, KULIT]);
    L.push(['lidah', gabung([-.065, .065].map(x => kotak(.024, .006, .080, x, -.057, .140, .002))), KULIT]);
    L.push(['kancing', gabung([-.065, .065].map(x => tabung(.007, .006, x, -.062, .112, 'y', 16))), KUNINGAN]);
    // jahitan tepi depan
    const jahit = [];
    for (let i = 0; i < 22; i++) jahit.push(kotak(.006, .0016, .0014, -.105 + i * .010, -.0508, .014, .0004));
    L.push(['jahitan', gabung(jahit), mat('canvas', '#c9b48a', .9)]);
    // engkol samping kanan
    L.push(['engkol_poros', tabung(.007, .030, .133, 0, .100, 'x', 18), BAJA]);
    L.push(['engkol_lengan', kotak(.006, .014, .060, .146, 0, .124, .002), BAJA]);
    L.push(['engkol_gagang', tabung(.008, .034, .164, 0, .150, 'x', 18), BAKELIT]);
    // tali bahu tergeletak di atas tas
    const tali = halus([[-.126, 0, .160], [-.138, .01, .205], [-.080, .02, .236], [.020, -.01, .222], [.090, .02, .238], [.139, .01, .202], [.126, 0, .160]], 6);
    L.push(['tali', pipa(tali, .0065), KULIT]);
    L.push(['ring', gabung([-.127, .127].map(x => cincin(.012, .0024, x, 0, .156, [90, 0, 0], 20))), KUNINGAN]);
    L.push(['terminal', gabung([-.03, .03].map(x => tabung(.006, .014, x, .03, .210, 'z', 14))), KUNINGAN]);
    return L;
  },

  'kamera-film-55': () => {
    const L = [], z0 = 1.42;
    // badan kedap suara: siluet samping dibulatkan
    L.push(['badan', kotak(.36, .52, .34, 0, 0, z0, .045), ABU]);
    L.push(['pintu_samping', kotak(.014, .40, .25, .184, .01, z0, .006), HITAM]);
    L.push(['engsel_pintu', gabung([-.13, .13].map(d => tabung(.010, .06, .190, .215, z0 + d, 'z', 14))), BAJA]);
    L.push(['gagang_pintu', pipa([[.192, -.13, z0 - .03], [.222, -.13, z0 - .02], [.222, -.13, z0 + .04], [.192, -.13, z0 + .05]], .008), BAJA]);
    // rumah magasin: dua lingkaran menyatu di atas badan
    const mag = (y, z, R, lebar) => tabung(R, lebar, 0, y, z, 'x', 48);
    L.push(['magasin', `${mag(-.10, z0 + .33, .165, .15)} | add(${mag(.20, z0 + .33, .165, .15)}) | add(${kotak(.15, .30, .17, 0, .05, z0 + .23, .01)}) | bevel(sharp,.008,segs=2)`, ABU]);
    L.push(['magasin_tutup', gabung([-.10, .20].map(y => tabung(.128, .012, .078, y, z0 + .33, 'x', 40))), HITAM]);
    L.push(['magasin_ring', gabung([-.10, .20].map(y => cincin(.134, .006, .080, y, z0 + .33, [0, 90, 0], 40))), BAJA]);
    L.push(['magasin_kunci', gabung([-.10, .20].map(y => kotak(.014, .070, .016, .092, y, z0 + .33, .003))), BAJA]);
    // lensa + kap (kotak corong berongga di depan)
    L.push(['lensa_dudukan', tabung(.085, .07, 0, -.285, z0 + .02, 'y', 40), HITAM]);
    L.push(['lensa', `${tabung(.060, .11, 0, -.34, z0 + .02, 'y', 40)} | cut(${tabung(.048, .06, 0, -.385, z0 + .02, 'y', 36)})`, BAJA]);
    L.push(['lensa_kaca', `sphere(1,segs=28) | scale(.047,.012,.047) | move(0,-.360,${f(z0 + .02)})`, mat('glass', '#20303c', .08)]);
    const bingkai = (w, h, y) => `(${f(y)},[${P(-w, -h)},${P(w, -h)},${P(w, h)},${P(-w, h)}])`;
    L.push(['kap', `loft([${bingkai(.10, .085, 0)},${bingkai(.17, .14, .17)}],segs=40) | cut(loft([${bingkai(.090, .075, -.01)},${bingkai(.162, .132, .18)}],segs=40)) | rot(90,0,0) | move(0,-.36,${f(z0 + .02)})`, HITAM]);
    L.push(['rel_kap', gabung([-.06, .06].map(x => tabung(.008, .30, x, -.38, z0 - .125, 'y', 14))), BAJA]);
    // pembidik panjang di sisi kiri
    L.push(['pembidik', `${tabung(.034, .34, -.235, -.02, z0 + .08, 'y', 28)} | add(${kotak(.075, .12, .085, -.235, -.20, z0 + .08, .008)})`, HITAM]);
    L.push(['pembidik_karet', putar([[0, 0], [.030, 0], [.044, .040], [.036, .042], [.024, .008], [0, .008]], 28) + ` | rot(-90,0,0) | move(-.235,.150,${f(z0 + .08)})`, mat('rubber', '#151515', .9)]);
    L.push(['pembidik_lengan', gabung([-.12, .06].map(y => tabung(.010, .08, -.20, y, z0 + .08, 'x', 14))), BAJA]);
    // kepala bergerigi: busur + dua roda engkol
    L.push(['alas', kotak(.26, .40, .03, 0, 0, z0 - .19, .006), BAJA]);
    L.push(['busur', `${tabung(.17, .07, 0, 0, z0 - .20, 'x', 48)} | intersect(${kotak(.2, .5, .18, 0, 0, z0 - .295, .002)})`, HITAM]);
    L.push(['gigi_busur', gabung(Array.from({ length: 15 }, (_, i) => { const a = (-150 + i * 8.5) * Math.PI / 180; return `box(.074,.010,.012) | rot(${f(a * 180 / Math.PI)},0,0) | move(0,${f(Math.cos(a) * .170)},${f(z0 - .20 + Math.sin(a) * .170)})`; })), BAJA]);
    L.push(['kepala', `${tabung(.10, .11, 0, 0, z0 - .42, 'z', 36)} | add(${tabung(.13, .03, 0, 0, z0 - .485, 'z', 40)})`, HITAM]);
    const roda = (x, y, z, sumbu) => {
      const r = sumbu === 'x' ? [0, 90, 0] : [90, 0, 0];
      const jari = lingkar(4, a => sumbu === 'x' ? tabung(.006, .15, 0, 0, 0, 'z', 10) + ` | rot(${f(a * 90 / Math.PI)},0,0) | move${P(x, y, z)}` : tabung(.006, .15, 0, 0, 0, 'z', 10) + ` | rot(0,${f(a * 90 / Math.PI)},0) | move${P(x, y, z)}`).slice(0, 4);
      return gabung([cincin(.080, .009, x, y, z, r, 36), ...jari, tabung(.018, .03, x, y, z, sumbu, 18)]);
    };
    L.push(['roda_engkol', gabung([roda(-.20, .06, z0 - .40, 'x'), roda(.02, .21, z0 - .42, 'y')]), BAJA]);
    L.push(['poros_engkol', gabung([tabung(.010, .13, -.14, .06, z0 - .40, 'x', 14), tabung(.010, .13, .02, .15, z0 - .42, 'y', 14)]), BAJA]);
    L.push(['gagang_engkol', gabung([tabung(.011, .05, -.235, .06, z0 - .325, 'x', 16), tabung(.011, .05, .02, .245, z0 - .345, 'y', 16)]), KAYU]);
    // kaki tiga kayu: tiap kaki dua bilah, klem tengah, ujung besi
    const kaki = lingkar(3, a => {
      const s = Math.sin(a), c = -Math.cos(a), t = [c, -s];       // arah keluar dan arah samping
      const bilah = d => pipa([[s * .09 - t[0] * d, c * .09 - t[1] * d, z0 - .50], [s * .54 - t[0] * d * .35, c * .54 - t[1] * d * .35, .10]], .015);
      return { kayu: `${bilah(.042)} | add(${bilah(-.042)})`, besi: pipa([[s * .515, c * .515, .15], [s * .595, c * .595, 0]], .013), klem: `sphere(1,segs=18) | scale(.040,.040,.026) | move${P(s * .355, c * .355, .447)}` };
    });
    L.push(['kaki_kayu', gabung(kaki.map(k => k.kayu)), KAYU]);
    L.push(['kaki_besi', gabung(kaki.map(k => k.besi)), BAJA]);
    L.push(['kaki_klem', gabung(kaki.map(k => k.klem)), KUNINGAN]);
    return L;
  },

  'helm-baja-41': () => {
    // cangkang berongga: profil luar naik ke puncak lalu turun lewat sisi dalam; bibir sedikit melebar
    const luar = halus([[.128, .012], [.119, .030], [.116, .060], [.108, .100], [.086, .138], [.050, .160], [0, .168]], 5);
    const dalam = halus([[0, .164], [.048, .156], [.082, .134], [.104, .098], [.112, .060], [.115, .030], [.124, .009]], 5);
    const zaitun = mat('paint', '#5d6044', .72, .1);
    return [
      ['cangkang', `${putar([...luar, ...dalam, luar[0]], 64)} | scale(.95,1.14,1)`, zaitun],
      ['bibir', `torus(.126,.0032,segs=64,rings=10) | scale(.95,1.14,1) | move(0,0,.0105)`, mat('iron', '#6b6d5c', .55, .4)],
      ['pelindung_dalam', `${putar([[.110, .020], [.108, .060], [.099, .098], [.078, .128], [0, .150], [0, .147], [.076, .125], [.097, .096], [.106, .060], [.108, .020], [.110, .020]], 48)} | scale(.95,1.14,1)`, mat('canvas', '#8a8058', .9)],
      ['tali_dagu', pipa(halus([[-.108, .02, .030], [-.128, .03, .010], [-.150, -.03, .006], [-.120, -.12, .006], [-.03, -.165, .006], [.05, -.150, .006]], 5), .0052), mat('canvas_tali', '#9a8e62', .9)],
      ['gesper', kotak(.022, .028, .006, -.142, -.075, .010, .002), KUNINGAN],
    ];
  },
};

const minta = process.argv.slice(2);
for (const [kunci, isi] of Object.entries(ASET)) {
  if (minta.length && !minta.includes(kunci)) continue;
  const lukis = kunci === 'kamera-film-55' ? { px: 1024, besar: true } : { px: 1024 };
  const baris = [`# Kit 044 — "${kunci}" (dibuat oleh tools/forma/kit-murphy.mjs; edit generatornya, bukan file ini)`, `# lukis: ${JSON.stringify(lukis)}`];
  for (const [nama, bentuk, bahan] of isi()) baris.push(`${nama} = ${bentuk} | ${bahan}`);
  fs.writeFileSync(`${OUT}/${kunci}.forma`, baris.join('\n') + '\n');
  console.log(kunci, baris.length - 2, 'bagian');
}
