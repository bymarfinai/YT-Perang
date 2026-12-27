// Kit 039 Lost Battalion (Argonne, Oktober 1918): merpati pos kelas A, keranjang merpati, gerobak rumah merpati.
// Ukuran meter 1:1. Frame Sculta: x = lebar, y = panjang (DEPAN = -y), z = atas, tapak z = 0; di engine depan menghadap +z.
// Bentuk dari ciri umum merpati pos dan gerobak merpati Perang Dunia I (perkiraan artistik), tanpa tulisan, nomor, atau lambang.
// Part gerak (koordinat engine = Sculta (x, z, -y), lihat ARGONNE_POROS):
//   merpati-pos          r_kepala (leher-kepala, menunduk = rotation.x +), r_tabung (tabung surat di kaki kiri; sembunyikan kalau belum dipasang)
//   merpati-pos-terbang  r_sayapl/r (bahu, kepak = rotation.z), r_ujungl/r (pergelangan, anak dari sayap), r_ekor
//   keranjang-merpati    r_tutup (engsel belakang atas, buka = rotation.x −)
// Pakai: node tools/forma/kit-argonne.mjs [kunci…] → assets/forma/src/*.forma, lalu forma-build, cek-kedip, tanam-tekstur (rumah-merpati otomatis mode besar)
import fs from 'node:fs';
const OUT = 'assets/forma/src';
export const ARGONNE_POROS = { 'merpati-pos': { kepala: [0, .15, .05], tabung: [.022, .03, 0] },
  'merpati-pos-terbang': { sayapl: [.028, .165, .03], sayapr: [-.028, .165, .03], ujungl: [.165, .168, .042], ujungr: [-.165, .168, .042], ekor: [0, .152, -.1] },
  'keranjang-merpati': { tutup: [0, .335, -.17] } };
export const ARGONNE_ANAK = { 'merpati-pos-terbang': { ujungl: 'sayapl', ujungr: 'sayapr' } };

const f = n => +(+n).toFixed(4), P = (...a) => `(${a.map(f).join(',')})`, titik = a => `[${a.map(p => P(...p)).join(',')}]`;
const M = (n, w, kasar = .75, logam = 0) => `mat("${n}", color=${P(...[1, 3, 5].map(i => parseInt(w.slice(i, i + 2), 16) / 255))}, roughness=${kasar}, metallic=${logam})`;
const satu = a => a.reduce((x, y) => `${x} | add(${y})`), lingkar = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 2 * Math.PI / n, i)), acak = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
function halus(cp, n = 5) { const o = [], N = cp.length, g = i => cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < N - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  return [...o, cp[N - 1]]; }
const elips = (cx, cy, rx, ry, n = 32) => lingkar(n, t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
const loftZ = (st, seg = 48) => `loft([${st.map(([z, ps]) => `(${f(z)},${titik(ps)})`).join(',')}], segs=${seg})`;
const loftY = (st, seg = 64) => `${loftZ(st, seg)} | rot(90,0,0) | scale(1,-1,1)`;            // penampang (x, z) per y
const loftX = (st, seg = 48) => `${loftZ(st, seg)} | rot(90,0,90)`;                             // penampang (y, z) per x
const kotak = (w, d, t, x, y, z, b = 0, rot = null) => `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)},segs=2)` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const tabung = (r, t, x, y, z, sumbu = 'z', seg = 20) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu}) | move${P(x, y, z)}`;
const bulat = (a, b, c, x, y, z, seg = 20) => `sphere(1,segs=${seg}) | scale${P(a, b, c)} | move${P(x, y, z)}`;
const pipa = (a, r) => `tube(${titik(a)},r=${f(r)})`;
const cincin = (R, r, x, y, z, rot = null, seg = 28) => `torus(${f(R)},${f(r)},segs=${seg})${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const DG = 180 / Math.PI, norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const arah = d => { const n = norm(d); return `rot(${f(Math.acos(Math.max(-1, Math.min(1, n[2]))) * DG)},0,0) | rot(0,0,${f(Math.atan2(n[0], -n[1]) * DG)})`; };
const ruas = (a, b, st, n = 14) => { const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d); return `${loftZ(st.map(([u, r]) => [u * L, elips(0, 0, r, r, n)]), 24)} | ${arah(d)} | move${P(...a)}`; };

/* ---------- bulu ---------- */
const BIRU = '#8b95a4', PUCAT = '#aab3bf', ARANG = '#343840', GELAP = '#23262c';
const Mb = (n, w, k = .82) => M('feather' + n, w, k);
// helai bulu: bilah tipis berujung bundar, sumbu tangkai lurus dari p ke arah d; roll = miring bilah
const helai = (nama, p, d, L, w, warna, ujung, o = {}) => { const n = norm(d), q = p.map((v, i) => v + n[i] * L), t = o.t ?? .0011;
  const st = [[0, .22], [.06, .5], [.2, .82], [.45, 1], [.7, 1], [.86, .88], [.94, .66], [.985, .34], [1, .08]].map(([u, k]) => [u * L, elips(0, 0, w / 2 * k, t * (1.1 - .7 * u), 14)]);
  return [nama, `${loftZ(st, 26)}${o.roll ? ` | rot(0,0,${f(o.roll)})` : ''} | ${arah(d)} | move${P(...p)}`, Mb('', warna), { pola: 'helai', poros: [p, q], dua: 1, ujung }]; };
const ZLEHER = (z0, z1) => [['z', z0 + .012, z0 - .004, '#6d6478'], ['z', z0 + .004, z0 + .034, '#4d7a68'], ['z', z1 - .010, z1 + .012, '#7c8796']];
function kepala(pre, st, paruh, mata, zona) {     // leher + kepala satu kulit; paruh, sere, mata
  const [pb, pd] = paruh, L = [];
  L.push([`${pre}leher`, loftZ(halus(st, 4).map(([z, cy, rx, ry]) => [z, elips(0, cy, Math.max(.001, rx), Math.max(.001, ry), 36)]), 60), Mb('leher', BIRU, .5), { pola: 'unggas', arah: '-z', baris: .0052, lebar: .0055, tua: .9, zona, kilau: 1 }]);
  const n = norm(pd), q = pb.map((v, i) => v + n[i] * .021);
  L.push([`${pre}paruh`, ruas(pb, q, [[0, .0050], [.35, .0044], [.7, .0032], [.93, .0018], [1, .0006]]), M('black', '#2c2b2d', .45), { pola: 'polos' }]);
  L.push([`${pre}sere`, satu([-1, 1].map(s => bulat(.0036, .0062, .0032, s * .0022, pb[1] - .0045, pb[2] + .0040, 16))), M('paint', '#e4dfd3', .7), { pola: 'polos' }]);
  for (const s of [-1, 1]) { const [x, y, z] = mata, c = s < 0 ? 'r' : 'l';
    L.push([`${pre}pelupuk${c}`, bulat(.0034, .0066, .0064, s * (x - .0012), y, z, 18), M('paint', '#b9b3ae', .7), { pola: 'polos' }], [`${pre}iris${c}`, bulat(.0036, .0050, .0050, s * x, y, z, 20), M('paint', '#d9691c', .25), { pola: 'polos' }], [`${pre}pupil${c}`, bulat(.0024, .0026, .0026, s * (x + .0020), y, z, 16), M('black', '#101012', .12), { pola: 'polos' }]); }
  return L; }
const KAKI = () => M('leather', '#b7525c', .6), CAKAR = () => M('black', '#2a2626', .4);
function kaki(s) { const c = s > 0 ? 'l' : 'r', x = s * .022, L = [];
  L.push([`paha${c}`, loftZ(halus([[.036, .0055, .0055], [.048, .012, .014], [.066, .019, .024], [.086, .021, .029], [.104, .012, .018]], 3).map(([z, a, b]) => [z, elips(x, .012, a, b, 24)]), 30), Mb('', BIRU), { pola: 'unggas', arah: '-z', baris: .006, lebar: .0065 }]);
  const jari = [[-30, .026], [0, .031], [30, .026], [180, .018]].map(([g, l]) => { const a = g / DG, d = [Math.sin(a), -Math.cos(a)]; return [d, l]; });
  L.push([`tarsus${c}`, satu([ruas([x, .012, .044], [x, .002, .007], [[0, .0042], [.5, .0036], [1, .0042]]), ...jari.map(([d, l]) => ruas([x, .001, .0056], [x + d[0] * l, d[1] * l, .0030], [[0, .0034], [.35, .0027], [.42, .0032], [.7, .0024], [.76, .0028], [1, .0020]], 10))]), KAKI(), { pola: 'kulit', butir: .0014 }]);
  L.push([`cakar${c}`, satu(jari.map(([d, l]) => ruas([x + d[0] * (l - .001), d[1] * (l - .001), .0030], [x + d[0] * (l + .006), d[1] * (l + .006), .0008], [[0, .0017], [1, .0004]], 8))), CAKAR(), { pola: 'polos' }]);
  return L; }

const ASET = {
  // merpati pos berdiri: panjang ±31 cm, tinggi ±25 cm
  'merpati-pos': () => { const L = [];
    const bd = halus([[-.0915, .003, .151, .143], [-.086, .020, .168, .122], [-.070, .040, .183, .101], [-.045, .0525, .188, .083], [-.012, .0565, .182, .074], [.022, .053, .171, .073], [.055, .043, .157, .079], [.088, .029, .141, .088], [.116, .016, .126, .097], [.130, .004, .115, .106]], 4);
    L.push(['badan', loftY(bd.map(([y, hw, zt, zb]) => [y, elips(0, (zt + zb) / 2, Math.max(.001, hw), Math.max(.001, (zt - zb) / 2), 40)]), 80), Mb('', BIRU), { pola: 'unggas', arah: '+y', baris: .0078, lebar: .0082, zona: [['y', -.062, -.088, '#7d7689'], ['z', .10, .075, '#7a8492'], ['y', .07, .11, '#a9b1bc']] }]);
    L.push(...kepala('r_kepala_', [[.118, -.044, .041, .038], [.140, -.053, .0405, .037], [.165, -.062, .0345, .032], [.190, -.070, .0265, .026], [.210, -.0765, .0222, .0232], [.226, -.0815, .0214, .0245], [.240, -.083, .0190, .0225], [.250, -.082, .0125, .0155], [.2555, -.081, .0025, .003]], [[0, -.1035, .2255], [0, -1, -.26]], [.0192, -.0905, .2335], ZLEHER(.150, .214)));
    for (const s of [1, -1]) { const c = s > 0 ? 'l' : 'r';
      // sayap terlipat: penutup sayap memeluk badan, dua pita hitam, lalu bulu terbang bertumpuk ke ekor
      const w = halus([[-.066, .040, .006, .150, .020], [-.052, .0475, .0095, .150, .031], [-.02, .0525, .0110, .143, .038], [.02, .0500, .0105, .135, .037], [.055, .0415, .0090, .127, .031], [.085, .0310, .0065, .121, .022], [.104, .0230, .0030, .118, .010]], 4);
      L.push([`sayap${c}`, loftY(w.map(([y, x, a, z, b]) => [y, elips(s * x, z, a, b, 28)]), 60), Mb('sayap', PUCAT), { pola: 'unggas', arah: '+y', baris: .0098, lebar: .0092, zona: [['y', -.03, -.06, '#939daa']], pita: [[.022, .0052], [.052, .0062]], warnapita: GELAP }]);
      for (let k = 0; k < 7; k++) L.push(helai(`terbang${c}${k}`, [s * (.0385 - k * .0024), .058 + k * .0085, .138 - k * .0035], [s * -(.18 + k * .02), 1, -.30 + k * .012], .082 - k * .0015, .021, k < 3 ? '#5b626d' : '#454a53', GELAP, { roll: s * (52 - k * 5) }));
      L.push(...kaki(s)); }
    for (let k = 0; k < 12; k++) { const u = k - 5.5, a = u * 1.7 / DG; L.push(helai(`ekor${k}`, [u * .0012, .098, .1105 - Math.abs(u) * .0011 + (k % 2) * .0006], [Math.sin(a), Math.cos(a), -.24], .108, .023, '#7f8997', GELAP)); }
    L.push(['r_tabung_badan', satu([tabung(.0046, .020, .0285, .0035, .025), tabung(.0051, .0052, .0285, .0035, .0335), tabung(.0051, .0016, .0285, .0035, .0165)]), M('chrome', '#c3c7ca', .35, .7), { pola: 'logam', logam: .7 }], ['r_tabung_gelang', satu([.021, .029].map(z => cincin(.0050, .0009, .0225, .006, z, null, 18))), M('leather', '#5a3a22', .7), { pola: 'kulit', butir: .001 }]);
    return L; },
  // merpati pos terbang: rentang ±66 cm, sayap dua ruas
  'merpati-pos-terbang': () => { const L = [];
    const bd = halus([[-.098, .012, .174, .152], [-.084, .034, .185, .131], [-.055, .0505, .189, .117], [-.02, .0535, .185, .113], [.02, .047, .178, .118], [.058, .035, .170, .127], [.09, .021, .163, .138], [.112, .006, .156, .147]], 4);
    L.push(['badan', loftY(bd.map(([y, hw, zt, zb]) => [y, elips(0, (zt + zb) / 2, hw, (zt - zb) / 2, 40)]), 80), Mb('', BIRU), { pola: 'unggas', arah: '+y', baris: .0078, lebar: .0082, zona: [['y', -.06, -.09, '#7d7689'], ['z', .135, .115, '#9aa3ae'], ['y', .06, .10, '#b9c0c8']] }]);
    // leher dan kepala menjulur ke depan (loft sepanjang y)
    const lh = halus([[-.058, .0385, .163, .034], [-.082, .0335, .167, .0305], [-.105, .0265, .1735, .0250], [-.122, .0222, .1790, .0222], [-.140, .0212, .1830, .0215], [-.155, .0180, .1835, .0185], [-.165, .0110, .1820, .0115], [-.1695, .002, .1810, .002]], 4);
    L.push(['leher', loftY(lh.slice().reverse().map(([y, rx, z, rz]) => [y, elips(0, z, Math.max(.001, rx), Math.max(.001, rz), 36)]), 60), Mb('leher', BIRU, .5), { pola: 'unggas', arah: '+y', baris: .0052, lebar: .0055, kilau: 1, zona: [['y', -.076, -.064, '#6d6478'], ['y', -.080, -.106, '#4d7a68'], ['y', -.120, -.136, '#7c8796']] }]);
    L.push(['paruh', ruas([0, -.164, .1795], [0, -.185, .1745], [[0, .0050], [.35, .0044], [.7, .0032], [.93, .0018], [1, .0006]]), M('black', '#2c2b2d', .45), { pola: 'polos' }], ['sere', satu([-1, 1].map(s => bulat(.0036, .0062, .0032, s * .0022, -.169, .1838, 16))), M('paint', '#e4dfd3', .7), { pola: 'polos' }]);
    for (const s of [-1, 1]) { const c = s < 0 ? 'r' : 'l'; L.push([`pelupuk${c}`, bulat(.0034, .0066, .0064, s * .0178, -.149, .1865, 18), M('paint', '#b9b3ae', .7), { pola: 'polos' }], [`iris${c}`, bulat(.0036, .0050, .0050, s * .0190, -.149, .1865, 20), M('paint', '#d9691c', .25), { pola: 'polos' }], [`pupil${c}`, bulat(.0024, .0026, .0026, s * .0210, -.149, .1865, 16), M('black', '#101012', .12), { pola: 'polos' }]);
      L.push([`kaki${c}`, satu([ruas([s * .018, .035, .124], [s * .015, .078, .121], [[0, .0046], [1, .0034]]), ...[-.004, 0, .004].map(d => ruas([s * .015, .077, .121], [s * .015 + d, .102, .123], [[0, .0028], [1, .0014]], 8))]), KAKI(), { pola: 'kulit', butir: .0014 }]); }
    for (let k = 0; k < 12; k++) { const u = k - 5.5, a = u * 5.4 / DG; L.push(helai(`r_ekor_${k}`, [u * .0014, .088, .1545 - Math.abs(u) * .0008 + (k % 2) * .0007], [Math.sin(a), Math.cos(a), -.03], .112, .026, '#8a94a2', GELAP)); }
    L.push(['tabung', satu([tabung(.0044, .019, .0215, .070, .1175, 'y'), tabung(.0049, .005, .0215, .0605, .1175, 'y')]), M('chrome', '#c3c7ca', .35, .7), { pola: 'logam', logam: .7 }]);
    for (const s of [1, -1]) { const c = s > 0 ? 'l' : 'r', a = `r_sayap${c}_`, b = `r_ujung${c}_`;
      const foil = (x, y0, ch, t, z) => [s * x, lingkar(28, q => { const cx = (1 + Math.cos(q)) / 2, th = t * (1.6 * Math.sqrt(cx) * (1 - cx) + .10); return [y0 + ch * cx, z + Math.sin(q) * th + .010 * Math.sin(Math.PI * cx)]; })];
      const urut = v => s > 0 ? v : v.slice().reverse();
      // lengan: x .02 → .165; tepi depan sedikit maju di pergelangan
      const ln = halus([[.016, -.040, .100, .021, .160], [.05, -.044, .098, .018, .163], [.09, -.049, .092, .014, .165], [.13, -.055, .086, .011, .166], [.168, -.058, .078, .009, .166]], 3);
      L.push([`${a}lengan`, loftX(urut(ln.map(q => foil(...q))), 40), Mb('sayap', PUCAT), { pola: 'unggas', arah: '+y', baris: .0105, lebar: .0095, zona: [['y', -.04, -.056, '#939daa']], pita: [[.024, .0050]], warnapita: GELAP }]);
      for (let k = 0; k < 10; k++) { const x = .030 + k * .0148; L.push(helai(`${a}sekunder${k}`, [s * x, .010 - k * .0028, .1625 + (k % 2) * .0009], [s * (.02 + k * .018), 1, -.03], .089 - k * .0008, .0225, '#8f99a6', k < 9 ? GELAP : ARANG)); }
      const tg = halus([[.158, -.0575, .080, .0088, .1665], [.185, -.056, .066, .0074, .1675], [.212, -.049, .048, .0058, .1680], [.236, -.037, .026, .0036, .1680]], 3);
      L.push([`${b}tangan`, loftX(urut(tg.map(q => foil(...q))), 30), Mb('sayap', '#949eab'), { pola: 'unggas', arah: '+y', baris: .0100, lebar: .0088 }]);
      for (let k = 0; k < 10; k++) { const g = (4 + k * 7.6) / DG, d = [s * Math.cos(g), Math.sin(g), -.01], p = [s * (.206 - k * .0046), -.036 + k * .0050, .1655 + (k % 2) * .0011], l = [.150, .160, .160, .154, .145, .134, .122, .111, .101, .093][k]; L.push(helai(`${b}primer${k}`, p, d, l, .0205 + k * .0004, k < 5 ? '#565d68' : '#6f7885', GELAP)); } }
    return L; },
  // keranjang merpati: anyaman rotan, muka berjeruji, tutup atas berengsel, sabuk kulit, jerami
  'keranjang-merpati': () => { const L = [], W = .42, D = .34, H = .32, ROT = () => M('rope', '#a9773c', .85), KY = () => M('oak', '#6d4a2a', .8);
    L.push(['alas', satu([-2, -1, 0, 1, 2].map(i => kotak(.080, D, .014, i * .0825, 0, .016, .003))), KY()], ['kaki', satu([[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => tabung(.013, H + .01, a * (W / 2), b * (D / 2), (H + .01) / 2, 'z', 18))), KY()]);
    L.push(['rangka', satu([.03, H].flatMap(z => [kotak(W, .018, .018, 0, D / 2, z, .004), kotak(.018, D, .018, -W / 2, 0, z, .004), kotak(.018, D, .018, W / 2, 0, z, .004), kotak(W, .018, .018, 0, -D / 2, z, .004)])), KY()]);
    // dinding anyaman: bilah mendatar menyelip di jari-jari tegak, benar-benar satu per satu
    const dinding = (nama, L0, tempat) => { const nb = 17, nj = Math.round(L0 / .045); const B = [], J = [];
      for (let j = 0; j <= nj; j++) { const u = -L0 / 2 + L0 * j / nj; J.push(tempat(u, .165, .0040, .27, 0)); }
      for (let i = 0; i < nb; i++) { const z = .046 + i * .0155, pt = []; for (let q = 0; q <= nj * 4; q++) { const u = -L0 / 2 + L0 * q / (nj * 4), o = .0062 * Math.cos(Math.PI * (q / 4 + i)); pt.push([u, o, z]); } B.push(pt); }
      return [J, B]; };
    const muka = { kiri: [D - .02, (u, o) => [-W / 2 + o, u]], kanan: [D - .02, (u, o) => [W / 2 + o, u]], belakang: [W - .02, (u, o) => [u, D / 2 + o]] };
    for (const [n, [L0, k]] of Object.entries(muka)) { const [J, B] = dinding(n, L0, (u, z, r, t) => { const [x, y] = k(u, 0); return tabung(r, t, x, y, z, 'z', 10); }); L.push([`jari_${n}`, satu(J), ROT()], [`bilah_${n}`, satu(B.map(pt => pipa(pt.map(([u, o, z]) => { const [x, y] = k(u, o); return [x, y, z]; }), .0068))), ROT(), { pola: 'kayu', arah: n === 'belakang' ? 'x' : 'y', skala: .35, kontras: .8 }]); }
    L.push(['jeruji', satu(Array.from({ length: 11 }, (_, i) => tabung(.0048, H - .03, -W / 2 + (i + 1) * W / 12, -D / 2, H / 2 + .01, 'z', 12))), ROT()], ['palang_jeruji', kotak(W - .02, .008, .012, 0, -D / 2 - .007, .175, .002), KY()]);
    L.push(['r_tutup_papan', satu([-1, 0, 1].map(i => kotak(W + .03, .112, .014, 0, i * .115, H + .017, .003))), KY()], ['r_tutup_bilah', satu([-.13, .13].map(x => kotak(.030, D + .01, .012, x, 0, H + .030, .003))), KY()]);
    L.push(['r_tutup_gagang', pipa(halus([[-.075, 0, H + .026], [-.066, 0, H + .055], [-.03, 0, H + .078], [.03, 0, H + .078], [.066, 0, H + .055], [.075, 0, H + .026]], 5), .0075), M('leather', '#5b3820', .7), { pola: 'kulit', butir: .003 }], ['r_tutup_ring', satu([-1, 1].map(s => cincin(.011, .0024, s * .075, 0, H + .038, [90, 0, 0], 20))), M('brass', '#a8803c', .4, .6)]);
    L.push(['engsel', satu([-.13, .13].map(x => tabung(.006, .045, x, D / 2 + .006, H + .012, 'x', 14))), M('iron', '#5d6266', .5, .5)], ['gesper', satu([kotak(.026, .005, .060, 0, -D / 2 - .012, H - .010, .002)]), M('leather', '#5b3820', .7), { pola: 'kulit', butir: .003 }], ['kancing', bulat(.007, .004, .007, 0, -D / 2 - .016, H - .026), M('brass', '#a8803c', .4, .6)]);
    L.push(['jerami', satu(Array.from({ length: 70 }, (_, i) => { const x = (acak(i) - .5) * (W - .07), y = (acak(i, 1) - .5) * (D - .07), g = acak(i, 2) * 6.28, l = .03 + acak(i, 3) * .035; return ruas([x - Math.cos(g) * l * .5, y - Math.sin(g) * l * .5, .026 + acak(i, 4) * .010], [x + Math.cos(g) * l * .5, y + Math.sin(g) * l * .5, .028 + acak(i, 5) * .014], [[0, .0014], [1, .0012]], 6); })), M('rope', '#cfae62', .95), { pola: 'polos' }]);
    return L; },
  // gerobak rumah merpati: bak papan di atas empat roda jari-jari, atap terpal, papan mendarat dan lubang masuk di sisi depan (-y), tangga belakang
  'rumah-merpati': () => { const L = [], CT = () => M('green', '#6f7a63', .75), KY = () => M('planks', '#7a5c3c', .85), BS = () => M('iron', '#4c5054', .55, .5), W = 2.0, D = 3.4, Z0 = 1.02, H = 1.75;
    const papan = (n, L0, z0, z1, tempat, lebar = .145, lubang = null) => { const nb = Math.round((z1 - z0) / lebar), h = (z1 - z0) / nb, o = []; for (let i = 0; i < nb; i++) { const z = z0 + h * (i + .5); if (lubang && z > lubang[1] && z < lubang[2]) { const s = lubang[0], l = (L0 - s) / 2; o.push(tempat(l, h - .008, -(s + l) / 2, z), tempat(l, h - .008, (s + l) / 2, z)); } else o.push(tempat(L0, h - .008, 0, z)); } return satu(o); };
    L.push(['lantai', satu(Array.from({ length: 11 }, (_, i) => kotak(W, D / 11 - .01, .045, 0, -D / 2 + D / 11 * (i + .5), Z0, .006))), KY()]);
    L.push(['dinding_kiri', papan('l', D - .06, Z0 + .03, Z0 + H, (l, h, u, z) => kotak(.03, l, h, -W / 2 + .03, u, z, .006), .145, [1.3, Z0 + 1.0, Z0 + 1.44]), CT()], ['dinding_kanan', papan('r', D - .06, Z0 + .03, Z0 + H, (l, h, u, z) => kotak(.03, l, h, W / 2 - .03, u, z, .006), .145, [1.3, Z0 + 1.0, Z0 + 1.44]), CT()]);
    L.push(['dinding_depan', papan('d', W - .10, Z0 + .03, Z0 + H, (l, h, u, z) => kotak(l, .03, h, u, -D / 2 + .03, z, .006), .145, [1.0, Z0 + .74, Z0 + 1.18]), CT()], ['dinding_belakang', papan('b', W - .10, Z0 + .03, Z0 + H, (l, h, u, z) => kotak(l, .03, h, u, D / 2 - .03, z, .006), .145, [.72, Z0 + .05, Z0 + 1.62]), CT()]);
    L.push(['pintu', satu([-1, 0, 1].map(i => kotak(.222, .028, 1.55, i * .232, D / 2 - .035, Z0 + .835, .006))), KY()], ['pintu_palang', satu([.35, 1.3].map(z => kotak(.68, .022, .09, 0, D / 2 - .010, Z0 + z, .005))), KY()]);
    L.push(['tiang', satu([[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]].map(([a, b]) => kotak(.07, .07, H + .06, a * (W / 2 - .01), b * (D / 2 - .01), Z0 + H / 2 + .01, .008))), CT()], ['ram_atas', satu([kotak(W + .06, .07, .07, 0, -D / 2 + .01, Z0 + H + .02, .008), kotak(W + .06, .07, .07, 0, D / 2 - .01, Z0 + H + .02, .008), kotak(.07, D, .07, -W / 2 + .01, 0, Z0 + H + .02, .008), kotak(.07, D, .07, W / 2 - .01, 0, Z0 + H + .02, .008)]), CT()]);
    const at = r => Array.from({ length: 25 }, (_, i) => { const u = i / 24 * Math.PI; return [Math.cos(u) * (W / 2 + .16) * (r ? .985 : 1), Z0 + H + .045 + Math.pow(Math.sin(u), .8) * .42 - (r ? .022 : 0)]; });
    L.push(['atap', loftY(Array.from({ length: 13 }, (_, i) => { const y = -D / 2 - .16 + i * (D + .32) / 12, d = i % 3 ? -.012 : 0; return [y, [...at(0).map(([x, z]) => [x, z + d * (z > Z0 + H + .2 ? 1 : .3)]), ...at(1).reverse().map(([x, z]) => [x, z + d * (z > Z0 + H + .2 ? 1 : .3)])]]; }), 26), M('canvas', '#8b8467', .95)], ['atap_ujung', satu([-1, 1].map(s => `extrude2d(${titik([...at(1).map(([x, z]) => [x * .93, z - .01]), [-W / 2 + .02, Z0 + H + .04], [W / 2 - .02, Z0 + H + .04]].slice(0, 25))}, z0=-0.0125, z1=0.0125) | rot(90,0,0) | move(0,${f(s * (D / 2 - .02))},0)`)), CT()]);
    L.push(['tali_atap', satu([-1.4, -.5, .5, 1.4].map(y => pipa(at(0).map(([x, z]) => [x * 1.004, y, z + .010]), .009))), M('rope', '#b39a6c', .95), { pola: 'tali' }]);
    // muka depan: papan mendarat, lubang masuk berkawat ayun, bingkai
    L.push(['papan_darat', satu([0, 1, 2, 3].map(i => kotak(1.36, .125, .026, 0, -D / 2 - .075 - i * .131, Z0 + .715, .005))), KY()], ['siku_papan', satu([-.55, .55].flatMap(x => [ruas([x, -D / 2 + .01, Z0 + .36], [x, -D / 2 - .47, Z0 + .69], [[0, .016], [1, .016]], 10), kotak(.05, .54, .035, x, -D / 2 - .27, Z0 + .683, .005)])), BS()]);
    L.push(['bingkai_lubang', satu([kotak(1.10, .05, .055, 0, -D / 2 + .005, Z0 + .735, .006), kotak(1.10, .05, .055, 0, -D / 2 + .005, Z0 + 1.195, .006), ...[-.5, -.17, .17, .5].map(x => kotak(.05, .05, .46, x, -D / 2 + .005, Z0 + .965, .006))]), KY()], ['kawat_lubang', satu([-.335, 0, .335].flatMap(c => [-.09, -.045, 0, .045, .09].map(d => tabung(.0045, .40, c + d, -D / 2 + .012, Z0 + .965, 'z', 8)))), BS()]);
    L.push(['gelap_dalam', kotak(W - .30, .02, 1.5, 0, -D / 2 + .34, Z0 + .85), M('black', '#141311', .95), { pola: 'polos' }], ['kisi_samping', satu([-1, 1].flatMap(s => Array.from({ length: 13 }, (_, i) => tabung(.008, .47, s * (W / 2 - .03), -.6 + i * .1, Z0 + 1.22, 'z', 8)))), BS()]);
    // rangka bawah + roda
    L.push(['sasis', satu([-.55, .55].map(x => kotak(.09, D + .1, .12, x, 0, Z0 - .085, .01))), KY()], ['gandar', satu([-1.05, 1.05].map(y => kotak(1.75, .10, .10, 0, y, .56, .01))), KY()], ['dudukan', satu([-1.05, 1.05].flatMap(y => [-.55, .55].map(x => kotak(.11, .16, .30, x, y, .76, .01)))), KY()]);
    [[-1, -1.05], [1, -1.05], [-1, 1.05], [1, 1.05]].forEach(([s, y], i) => { const R = i < 2 ? .50 : .56, x = s * .96, z = R; L.push([`r_roda${i}_pelek`, `${loftX([[x - .035, elips(0, 0, R - .012, R - .012, 48)], [x + .035, elips(0, 0, R - .012, R - .012, 48)]], 4)} | cut(${loftX([[x - .06, elips(0, 0, R - .075, R - .075, 48)], [x + .06, elips(0, 0, R - .075, R - .075, 48)]], 4)}) | move${P(0, y, z)}`, KY()], [`r_roda${i}_ban`, `${loftX([[x - .038, elips(0, 0, R, R, 56)], [x + .038, elips(0, 0, R, R, 56)]], 4)} | cut(${loftX([[x - .07, elips(0, 0, R - .011, R - .011, 56)], [x + .07, elips(0, 0, R - .011, R - .011, 56)]], 4)}) | move${P(0, y, z)}`, BS()], [`r_roda${i}_jari`, satu(lingkar(12, t => ruas([x, y + Math.cos(t) * .07, z + Math.sin(t) * .07], [x, y + Math.cos(t) * (R - .06), z + Math.sin(t) * (R - .06)], [[0, .027], [.4, .019], [1, .021]], 10))), KY()], [`r_roda${i}_naf`, satu([tabung(.085, .20, x, y, z, 'x', 24), tabung(.045, .28, x, y, z, 'x', 18)]), KY()], [`r_roda${i}_gelang`, satu([-.075, .075].map(d => tabung(.089, .02, x + d, y, z, 'x', 24))), BS()]); });
    L.push(['batang_tarik', satu([kotak(.09, 1.9, .09, 0, -D / 2 - .85, .58, .012), ...[-1, 1].map(s => ruas([s * .55, -D / 2 + .25, .62], [0, -D / 2 - .55, .58], [[0, .035], [1, .035]], 10))]), KY()], ['kait_tarik', cincin(.06, .013, 0, -D / 2 - 1.85, .58, [0, 0, 0], 24), BS()]);
    L.push(['tangga', satu([-.24, .24].map(x => ruas([x, D / 2 + .62, .02], [x, D / 2 + .02, Z0 + .02], [[0, .024], [1, .024]], 10)).concat([.2, .4, .6, .8].map(u => kotak(.52, .15, .028, 0, D / 2 + .62 - .60 * u, .02 + Z0 * u, .005)))), KY()]);
    return L; }
};
const OPSI = { 'merpati-pos': { px: 2048, uk: .3 }, 'merpati-pos-terbang': { px: 2048, uk: .4 }, 'keranjang-merpati': { px: 1536, uk: .4 }, 'rumah-merpati': { besar: true, px: 2048 } };
export const ARGONNE = ASET;
export const DATA = Object.fromEntries(Object.keys(ASET).map(k => [k, {}]));   // supaya terdaftar di stok-cerita.mjs (27 Des 2026)
const utama = process.argv[1] && process.argv[1].endsWith('kit-argonne.mjs');
if (utama) for (const k of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(ASET)) {
  const L = ASET[k](), bagian = Object.fromEntries(L.filter(x => x[3]).map(x => [x[0], x[3]]));
  fs.writeFileSync(`${OUT}/${k}.forma`, `# ${k} — kit-argonne.mjs (jangan diedit langsung)\n# lukis: ${JSON.stringify({ ...OPSI[k], bagian })}\n` + L.map(([n, e, m]) => `${n} = ${e} | ${m}`).join('\n') + '\n');
  console.log(k, L.length, 'bagian'); }
