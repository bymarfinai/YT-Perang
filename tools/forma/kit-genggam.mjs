// Kit barang genggam (Sculta/Forma): barang yang dipegang tokoh stok seri (engine/orang-tripo.js + engine/orang-tambahan.js).
// Dipasang ke tangan oleh engine/barang-tangan.js. Ukuran meter, dibesarkan sedikit dari ukuran asli supaya kebaca di 9:16.
//
// KONTRAK TITIK PEGANG (beda dari aset lain: tapak TIDAK di z = 0):
//   titik (0,0,0) = tengah genggaman; z = searah gagang, ke sisi ibu jari; depan = -y.
//   Senjata laras (genggam-senapan-lontak, genggam-karabin): (0,0,0) = gagang pelatuk, laras ke -y, atas z.
//   Barang dua tangan: titik pegang tiap tangan ditulis di engine/barang-tangan.js.
// Bentuk generik dari ciri umum benda sejenis (perkiraan artistik), tanpa merek, lambang, tulisan, atau angka.
// Isi satu bagian = [nama, bentuk, bahan, lukis?]. `lukis` = pola tekstur khusus (lihat tools/forma/tanam-tekstur.py); tanpa itu pola ikut nama bahan.
// Pakai: node tools/forma/kit-genggam.mjs → assets/forma/src/genggam-*.forma, lalu FORMA=… node tools/forma-build.mjs genggam-,
//        lalu tanam tekstur: <python ber-bpy> tools/forma/tanam-tekstur.py genggam-…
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

const LENSA = M('glass', '#1f2f45', .06, .1), CERMIN = M('glass', '#a8c2cc', .05, .7), KACA_BENING = 'mat("glass", color=(0.97,0.90,0.72), roughness=0.08, metallic=0, alpha=0.32)', AIR = 'mat("glass", color=(0.42,0.62,0.68), roughness=0.05, metallic=0, alpha=0.75)';
const BAJA_TUA = M('iron', '#6d7276', .42, .6), ZAITUN = M('olive', '#5a6046', .7), HIJAU_TUA = M('olive', '#47573a', .62), KAYU_CERI = M('oak', '#7a4428', .5), NILA = M('paint', '#32588a', .45), KRIM = M('leather', '#d8c09a', .8);
const pindah = (e, x, y, z) => `${e} | move${P(x, y, z)}`;
const kotak = (w, d, t, x = 0, y = 0, z = 0, b = 0, rot = null) => `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)},segs=2)` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const tabung = (r, t, x = 0, y = 0, z = 0, sumbu = 'z', seg = 24) => `cyl(${f(r)},${f(t)},segs=${seg},axis=${sumbu}) | move${P(x, y, z)}`;
const tutupProfil = (p) => (p[0][0] > 1e-6 && p.at(-1)[0] > 1e-6 && (p[0][0] !== p.at(-1)[0] || p[0][1] !== p.at(-1)[1]) ? [...p, p[0]] : p);   // profil yang tidak menyentuh sumbu = berongga, harus ditutup sendiri
const bubut = (profil, seg = 28) => `revolve(${titik(tutupProfil(profil))}, segs=${seg})`;                       // profil [[r, z], …]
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
// penampang membulat (superelips) di bidang (x, z): setengah lebar hw, atas zt, bawah zb; p kecil = makin kotak
const pen = (hw, zt, zb, p = .55, n = 36, xc = 0) => lingkar(n, t => { const c = Math.cos(t), s = Math.sin(t); return [xc + hw * Math.sign(c) * Math.abs(c) ** p, (zt + zb) / 2 + (zt - zb) / 2 * Math.sign(s) * Math.abs(s) ** p]; });
const loftZ = (st, seg = 48) => `loft([${st.map(([z, ps]) => `(${f(z)},${titik(ps)})`).join(',')}], segs=${seg})`;            // penampang (x, y) per tinggi z
const loftY = (st, seg = 48) => `loft([${st.map(([y, ps]) => `(${f(y)},${titik(ps)})`).join(',')}], segs=${seg}) | rot(90,0,0) | scale(1,-1,1)`;   // penampang (x, z) per jarak y
const loftX = (st, seg = 48) => `loft([${st.map(([x, ps]) => `(${f(x)},${titik(ps)})`).join(',')}], segs=${seg}) | rot(90,0,90)`;   // penampang (y, z) per x
const bubutY = (p, seg = 32) => `revolve(${titik(tutupProfil(p))}, segs=${seg}) | rot(90,0,0) | scale(1,-1,1)`;                               // profil [[r, y], …], sumbu y
const lembar = (g, t) => `sheet([${g.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}], t=${f(t)})`;
const acak = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const kapsul = (z0, z1, a, b = a, n = 10) => [...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI + i / n * Math.PI; return [a * Math.cos(t), z0 + a * Math.sin(t)]; }), ...Array.from({ length: n + 1 }, (_, i) => { const t = i / n * Math.PI; return [b * Math.cos(t), z1 + b * Math.sin(t)]; })];   // alur berujung bundar
const sekrup = (r, t, x, y, z, sumbu = 'x') => `${tabung(r, t, x, y, z, sumbu, 14)} | cut(${sumbu === 'x' ? kotak(t * 3, r * 2.4, r * .28, x + Math.sign(x) * t * 1.35, y, z) : kotak(r * 2.4, r * .28, t * 3, x, y, z + Math.sign(z || 1) * t * 1.35)})`;
// lembar tergulung: spiral dari jari-jari r0 ke r1 sebanyak n putaran, tebal t
const gulungan = (r0, r1, n, t) => { const N = Math.round(n * 22), l = [], d = []; for (let i = 0; i <= N; i++) { const u = i / N, a = u * n * 2 * Math.PI, r = r0 + (r1 - r0) * u; l.push([r * Math.cos(a), r * Math.sin(a)]); d.unshift([(r - t) * Math.cos(a), (r - t) * Math.sin(a)]); } return [...l, ...d]; };

/* ---------- barang: satu fungsi per aset, isi = [nama bagian, bentuk, bahan, lukis?] ---------- */
const POPOR_LONTAK = halus([[.300, .0205, -.004, -.132], [.286, .022, .000, -.129], [.2, .0212, .006, -.099], [.13, .0186, .010, -.069], [.075, .0172, .013, -.049], [.03, .0195, .020, -.039], [-.02, .0235, .026, -.035], [-.11, .023, .026, -.033], [-.17, .0195, .025, -.028], [-.3, .018, .024, -.026], [-.6, .0165, .022, -.022], [-.84, .0145, .019, -.016], [-.876, .011, .013, -.010]], 4);
const diPopor = y => { const S = POPOR_LONTAK; for (let i = 1; i < S.length; i++) if (y >= S[i][0]) { const u = (y - S[i - 1][0]) / (S[i][0] - S[i - 1][0]); return S[i].map((v, j) => S[i - 1][j] + (v - S[i - 1][j]) * u); } return S.at(-1); };
const TAMBANG = [[-.0290, .1570, 2.0, 0], [.0006, .1595, -1.2, .6], [.0296, .1572, 1.4, -.5], [.0150, .1300, -1.6, .4], [-.0146, .1290, 1.0, -.6]].map(([x, R, a, b]) => { const A = a * Math.PI / 180, B = b * Math.PI / 180; return { x, R, a, b, jalur: lingkar(73, t => { const u = t * 73 / 72, y = R * Math.cos(u), z = R * Math.sin(u); return [x + z * Math.sin(B) - y * Math.sin(A), y * Math.cos(A), -.148 + z * Math.cos(B)]; }) }; }), IKAT_TAMBANG = Array.from({ length: 64 }, (_, i) => { const t = i / 63 * 3.2 * 2 * Math.PI; return [.0545 * Math.cos(t), -.028 + .056 * i / 63, -.290 + .037 * Math.sin(t)]; });
const UJUNG_TAMBANG = halus([[.034, -.125, -.2], [.046, -.155, -.27], [.045, -.15, -.35], [.05, -.16, -.4]], 5);
// kerutan kantong: jari-jari R bergelombang n lipit
const kerut = (st, n, geser = 0) => st.map(([z, R, a, cy = 0]) => [z, lingkar(n * 8, t => { const r = R + a * Math.cos(t * n) + R * .03 * Math.sin(3 * t + z * 40) * (a ? 1 : .4) + geser; return [r * Math.cos(t), cy + r * Math.sin(t)]; })]);
const LUK = z => { const u = (z - .075) / .36; return .0115 * Math.sin(u * 7 * Math.PI) * (1 - .55 * u) * Math.min(1, u * 5); };   // keris luk 7: gelombang mengecil ke pucuk
const bilahKeris = halus([[.066, .020, .0042], [.10, .0175, .0040], [.18, .0158, .0036], [.28, .0135, .0031], [.36, .0105, .0025], [.41, .006, .0018], [.437, .0012, .0007]], 16);
const belahKetupat = (t, w, yc) => { const o = [], s = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (let i = 0; i < 4; i++) for (let k = 0; k < 9; k++) { const u = k / 9, [a, b] = s[i], [c, d] = s[(i + 1) % 4], x = a + (c - a) * u, y = b + (d - b) * u; o.push([x * t * (1 + .25 * (1 - Math.abs(x))), yc + y * w]); } return o; };
const bilahPedang = halus([[.066, 0, .0235, .0046], [.2, -.002, .024, .0044], [.35, .001, .0245, .004], [.48, .010, .024, .0034], [.58, .023, .0195, .0028], [.635, .034, .012, .002], [.668, .044, .0018, .0008]], 5);
const mataPedang = (t, w, yc) => { const s = [[-1, 1], [1, 1], [1, .15], [0, -1], [-1, .15]], o = []; for (let i = 0; i < 5; i++) for (let k = 0; k < 8; k++) { const u = k / 8, [a, b] = s[i], [c, d] = s[(i + 1) % 5]; o.push([(a + (c - a) * u) * t, yc + (b + (d - b) * u) * w]); } return o; };
const segiEnamTumpul = (a, b, r = .3, n = 5) => { const o = []; for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) for (let k = 0; k <= n; k++) { const t = (k / n) * Math.PI / 2, m = Math.min(a, b) * r, u = sx * sy > 0 ? t : Math.PI / 2 - t; o.push([sx * (a - m + m * Math.cos(u)), sy * (b - m + m * Math.sin(u))]); } return o; };   // kotak bersudut bulat

const ASET = {
  // senapan lontak kunci batu abad ke-18; laras 1,0 m di depan gagang. Sisi kunci = kanan penembak (x negatif)
  'senapan-lontak': () => { const popor = loftY(POPOR_LONTAK.map(([y, a, t, b]) => [y, pen(a, t, b, y > .1 ? .68 : .56)])), pelat = kotak(.1, .012, .3, 0, .3, -.06), gel = (y, t, x = .0017) => { const [, a, , b] = diPopor(y); return loftY([[y + t / 2, pen(a + x, .026 + .0165, b - x, .62)], [y - t / 2, pen(a + x, .026 + .0165, b - x, .62)]]); }; return [
    ['popor', `${popor} | cut(${pelat})`, KAYU_CERI, { arah: 'y', skala: .7 }],
    ['pelat_popor', `${popor} | intersect(${pelat}) | add(${pelatYZ(halus([[.306, -.002], [.27, .0045], [.225, .0075], [.225, .0105], [.27, .0085], [.306, .003]], 3, true), .012)})`, KUNING],
    ['laras', `${bubutY([[0, -.018], [.0182, -.018], [.018, -.165], [.0192, -.168], [.0192, -.178], [.017, -.182], [.0152, -.6], [.0142, -1.012], [.0152, -1.016], [.0152, -1.03], [.0088, -1.03], [.0088, -.98], [0, -.98]], 28)} | move(0,0,0.026)`, BAJA_TUA, { arah: 'y' }],
    ['ekor_laras', pelatYZ([[-.03, .030], [.05, .024], [.055, .019], [-.03, .020]], .013) + ' | bevel(sharp,0.002)', BAJA_TUA],
    ['gelang', satu([[-.33, .02], [-.58, .02], [-.82, .034]].map(([y, t]) => gel(y, t))), KUNING],
    ['cincin_tali', satu([[-.58, -.034], [-.06, -.062]].map(([y, z]) => cincin(.0085, .0022, 0, y, z, [0, 90, 0], 20))), BESI],
    ['pelantak', bubutY([[0, -.35], [.0042, -.35], [.0045, -.95], [.0078, -.965], [.0082, -.985], [0, -.985]], 14) + ' | move(0,0,-0.0265)', BAJA_TUA, { arah: 'y' }],
    ['pelat_kunci', pelatYZ(halus([[.082, -.004], [.07, -.013], [.03, -.018], [-.03, -.017], [-.08, -.010], [-.11, .001], [-.085, .013], [-.03, .017], [.03, .014], [.066, .005]], 4, true), .007, -.0242) + ' | bevel(sharp,0.0015)', BAJA_TUA],
    ['pelat_samping', pelatYZ(halus([[.03, -.006], [0, -.012], [-.05, -.006], [-.09, .0], [-.05, .007], [0, .006]], 4, true), .004, .0238) + ' | bevel(sharp,0.001)', KUNING],
    ['sekrup', satu([[.062, -.003], [-.092, .001]].map(([y, z]) => sekrup(.0045, .003, -.0285, y, z)).concat([[.012, -.002], [-.055, .0]].map(([y, z]) => sekrup(.0042, .003, .0265, y, z)))), BESI],
    ['ayam', pelatYZ(halus([[.022, -.006], [.034, .008], [.037, .028], [.026, .046], [.008, .054], [-.008, .056], [-.017, .052], [-.012, .045], [.004, .041], [.016, .032], [.018, .018], [.010, .008], [.004, -.004], [.012, -.011]], 4, true), .0095, -.0325) + ` | bevel(sharp,0.0018) | add(${kotak(.013, .022, .0055, -.0325, -.010, .0705, .0015)}) | add(${tabung(.0032, .03, -.0325, -.002, .068)}) | add(${bulat(.0052, .0052, .006, -.0325, -.002, .086, 14)}) | add(${tabung(.007, .005, -.0375, .014, .002, 'x', 16)})`, BAJA_TUA],
    ['batu', loftY([[-.002, segiEnamTumpul(.0068, .0045, .2, 1)], [-.018, segiEnamTumpul(.0066, .004, .2, 1)], [-.028, segiEnamTumpul(.006, .0008, .2, 1)]], 16) + ' | move(-0.0325,0,0.0625)', M('stone', '#3f3a36', .5), { pola: 'polos' }],
    ['pemantik', pelatYZ(halus([[-.044, .018], [-.040, .034], [-.043, .052], [-.050, .064], [-.057, .063], [-.054, .046], [-.054, .032], [-.066, .025], [-.080, .023], [-.080, .016], [-.06, .015]], 3, true), .015, -.0325) + ' | bevel(sharp,0.0015)', BAJA],
    ['pan', `${bulat(.0095, .018, .0095, -.031, -.036, .0145, 20)} | cut(${kotak(.05, .06, .02, -.031, -.036, .0265)}) | cut(${bulat(.0068, .0145, .006, -.031, -.036, .0165, 16)})`, KUNING],
    ['pegas', pelatYZ(halus([[-.056, .0098], [-.085, .0108], [-.102, .0092], [-.1065, .0050], [-.102, .0012], [-.085, -.0004], [-.056, .0030], [-.056, .0052], [-.085, .0020], [-.0995, .0032], [-.1025, .0052], [-.0995, .0070], [-.085, .0085], [-.056, .0076]], 3, true), .0055, -.0295), BAJA_TUA],
    ['pelindung', loftY(halus([[.115, .0065, -.057, -.062], [.09, .008, -.047, -.053], [.066, .0075, -.045, -.053], [.055, .006, -.045, -.056]], 3).map(([y, a, t, b]) => [y, pen(a, t, b, .7, 20)]), 20) + ` | add(${pipa(halus([[0, .058, -.049], [0, .044, -.064], [0, .015, -.074], [0, -.018, -.070], [0, -.042, -.054], [0, -.054, -.038]], 5), .0046)}) | add(${kotak(.013, .06, .005, 0, -.078, -.0345, .0018)})`, KUNING],
    ['pelatuk', pipa(halus([[0, .003, -.034], [0, -.002, -.046], [0, .001, -.056], [0, .007, -.062]], 3), .0036), BAJA_TUA],
    ['bidikan', kotak(.004, .014, .010, 0, -1.004, .044, .0012) + ` | add(${kotak(.012, .010, .007, 0, -.15, .0455, .001)} | cut(${kotak(.003, .03, .008, 0, -.15, .049)}))`, KUNING]
  ]; },
  // senapan pendek modern generik: popor geser, magasin melengkung, bidikan optik
  'karabin': () => [
    ['badan_bawah', pelatYZ([[.095, .03], [.1, .056], [-.185, .056], [-.185, .034], [-.14, .030], [-.137, -.012], [-.078, -.012], [-.074, .020], [-.012, .018], [.012, .006], [.034, .006], [.05, .022]], .034) + ' | bevel(sharp,0.003,segs=2)', SENJATA, { pola: 'cat', dasar: 'logam', aus: .35 }],
    ['badan_atas', `${kotak(.038, .285, .036, 0, -.042, .073, .007)} | cut(${kotak(.02, .062, .017, -.022, -.075, .072)}) | add(${satu([-1, 1].map(s => kotak(.004, .11, .005, s * .0185, .04, .062, .001)))})`, SENJATA, { pola: 'cat', dasar: 'logam', aus: .35 }],
    ['baut', kotak(.02, .06, .015, -.008, -.075, .072, .003), BAJA],
    ['rel', kotak(.02, .43, .006, 0, -.135, .092, .001) + ` | add(${satu(Array.from({ length: 21 }, (_, i) => kotak(.024, .0105, .006, 0, .068 - i * .0203, .0965, .0012)))})`, HITAM, { dasar: 'logam', aus: .3 }],
    ['selongsong_depan', `${loftY([[-.186, segiEnamTumpul(.0235, .026, .55, 3).map(([x, z]) => [x, z + .064])], [-.35, segiEnamTumpul(.0225, .025, .55, 3).map(([x, z]) => [x, z + .064])], [-.356, segiEnamTumpul(.0205, .023, .55, 3).map(([x, z]) => [x, z + .064])]], 32)} | cut(${satu([-.215, -.25, -.285, -.32].map(y => kotak(.08, .022, .009, 0, y, .064, .003)))}) | cut(${satu([-.232, -.268, -.303].map(y => kotak(.012, .022, .08, 0, y, .03, .003)))})`, SENJATA, { pola: 'cat', dasar: 'logam', aus: .4 }],
    ['laras', `${bubutY([[0, -.19], [.0115, -.19], [.0105, -.385], [.0105, -.392], [.0165, -.394], [.0165, -.436], [.0148, -.441], [.0062, -.441], [.0062, -.40], [0, -.40]], 24)} | cut(${satu(lingkar(4, t => `box(0.02,0.026,0.0045) | move(0.014,-0.415,0) | rot(0,${f(t * 180 / Math.PI + 45)},0)`))}) | move(0,0,0.064)`, BESI, { arah: 'y' }],
    // pejera depan model lipat, rebah di rel: kalau berdiri, ia masuk ke wajah tokoh waktu senapan disandang (uji-barang.cjs)
    ['pejera', `${kotak(.0145, .013, .008, 0, -.341, .1005, .0015)} | add(${kotak(.010, .030, .0035, 0, -.321, .1015, .001)}) | add(${tabung(.0032, .019, 0, -.341, .1035, 'x', 16)})`, HITAM, { dasar: 'logam', aus: .3 }],
    ['gagang', loftZ(halus([[.018, .0165, .0205, .010], [.0, .0162, .0185, .012], [-.03, .0172, .0195, .020], [-.06, .0168, .0195, .028], [-.085, .017, .021, .036], [-.09, .0155, .0195, .037]], 3).map(([z, a, b, y]) => [z, segiEnamTumpul(a, b, .75, 6).map(([p, q]) => [p, q + y])]), 40) + ` | cut(${satu([-.022, -.036, -.050, -.064].map(z => kotak(.06, .006, .0035, 0, .0375 - z * .24 + .0025, z, .001)))})`, KARET],
    ['pelindung', pipa([[0, -.004, .012], [0, -.012, -.010], [0, -.022, -.018], [0, -.062, -.018], [0, -.072, -.010], [0, -.078, .008]], .0038), HITAM],
    ['pelatuk', pipa(halus([[0, -.034, .018], [0, -.041, .004], [0, -.036, -.009]], 4), .0032), BAJA_TUA],
    ['magasin', `${pelatYZ(halus([[-.082, .012], [-.133, .012], [-.137, -.05], [-.152, -.11], [-.166, -.143], [-.120, -.158], [-.104, -.115], [-.088, -.05]], 5, true), .024)} | bevel(sharp,0.003,segs=2) | add(${satu([-1, 1].flatMap(s => [0, 1].map(j => pipa(halus([[s * .0118, -.095 - j * .024, -.02], [s * .0118, -.103 - j * .024, -.07], [s * .0118, -.123 - j * .024, -.132 - j * -.006]], 4), .0022))))})`, HITAM, { dasar: 'logam', aus: .3 }],
    ['alas_magasin', 'box(0.03,0.054,0.010) | bevel(sharp,0.003) | rot(-18,0,0) | move(0,-0.1435,-0.1545)', KARET],
    ['tombol', satu([tabung(.0048, .006, -.0185, -.062, .036, 'x', 14), tabung(.005, .005, -.0185, .004, .040, 'x', 14), kotak(.004, .017, .004, -.0205, .010, .042, .001), tabung(.0055, .004, .0185, .06, .044, 'x', 14)]), BAJA_TUA],
    ['pipa_popor', tabung(.0115, .13, 0, .15, .0575, 'y', 24) + ` | add(${tabung(.0145, .012, 0, .104, .0575, 'y', 24)})`, BESI, { arah: 'y' }],
    ['popor', `${pelatYZ(halus([[.135, .070], [.235, .070], [.262, .066], [.262, -.05], [.248, -.055], [.232, -.040], [.20, .004], [.16, .026], [.135, .038]], 2, true), .034)} | bevel(sharp,0.004,segs=2) | cut(${pelatYZ([[.245, .030], [.245, -.022], [.215, .022]], .08)})`, SENJATA, { pola: 'cat', aus: .3 }],
    ['bantalan', loftY([[.260, segiEnamTumpul(.0185, .068, .8, 5).map(([x, z]) => [x, z + .006])], [.270, segiEnamTumpul(.0185, .068, .8, 5).map(([x, z]) => [x, z + .006])], [.276, segiEnamTumpul(.016, .065, .8, 5).map(([x, z]) => [x, z + .006])]], 40), KARET],
    ['teropong', `${bubutY([[.0165, .018], [.0195, .018], [.0195, .004], [.0175, .0], [.0175, -.07], [.0212, -.076], [.0212, -.1], [.0185, -.1], [.0185, -.08], [.0150, -.07], [.0150, .0], [.0165, .018]], 28)} | move(0,-0.008,0.128) | add(${kotak(.022, .046, .018, 0, -.048, .1045, .003)}) | add(${satu([-.056, -.024].map(y => cincin(.0178, .0032, 0, y - .008, .128, [90, 0, 0], 24)))}) | add(${tabung(.008, .012, 0, -.048, .148)}) | add(${tabung(.0075, .012, -.020, -.048, .128, 'x')})`, HITAM, { dasar: 'logam', aus: .3 }],
    ['lensa', bubutY([[0, -.088], [.0188, -.086], [.0188, -.083], [0, -.083]], 24) + ` | add(${bubutY([[0, .009], [.0168, .009], [.0168, .006], [0, .006]], 24)}) | move(0,-0.008,0.128)`, M('glass', '#5a2430', .05, .2)]
  ],
  // pedang pendek pelaut: bilah lebar melengkung ke belakang, pelindung tangan mangkuk di sisi mata pedang (-y)
  'pedang-pelaut': () => [
    ['bilah', loftZ(bilahPedang.map(([z, yc, w, t]) => [z, mataPedang(t, w, yc)]), 40) + ` | cut(${satu([-1, 1].map(s => pipa(halus([[s * .0062, .011, .09], [s * .006, .010, .25], [s * .0056, .014, .40], [s * .005, .019, .47]], 4), .0032)))})`, BAJA, { arah: 'z', halus: 22 }],
    ['gagang', bubut(halus([[.0165, -.064], [.0195, -.045], [.0205, -.015], [.0185, .02], [.0175, .056]], 4).reduce((a, p) => [...a, p], [[0, -.064]]).concat([[0, .056]]), 24) + ' | scale(0.9,1.08,1)', KULIT_TUA],
    ['lilitan', pipa(Array.from({ length: 150 }, (_, i) => { const u = i / 149, z = -.055 + .105 * u, t = u * 9 * 2 * Math.PI, r = .0196 - .002 * Math.abs(u - .35); return [r * .9 * Math.cos(t), r * 1.08 * Math.sin(t), z]; }), .0014), KUNING],
    ['pelindung', `${bulat(.056, .066, .046, 0, -.010, .036, 36)} | cut(${bulat(.052, .062, .042, 0, -.010, .036, 36)}) | cut(${kotak(.2, .2, .1, 0, 0, .008)}) | add(${loftZ([[.064, oval(.026, .034)], [.071, oval(.022, .030)]], 32)}) | add(${pipa(halus([[0, -.068, .06], [0, -.086, .03], [0, -.083, -.02], [0, -.058, -.06], [0, -.018, -.078]], 6), .0068)})`, KUNING],
    ['pangkal', bubut(halus([[.0135, -.064], [.021, -.070], [.0225, -.080], [.016, -.090], [.007, -.094]], 4).reduce((a, p) => [...a, p], [[0, -.064]]).concat([[.0065, -.099], [0, -.101]]), 24), KUNING]
  ],
  // keris luk tujuh: bilah berpamor, ganja melebar tak simetris, mendak, gagang kayu menunduk
  'keris': () => [
    ['bilah', loftZ(bilahKeris.map(([z, w, t]) => [z, belahKetupat(t, w, LUK(z))]), 36), M('iron', '#4a4c4e', .5, .5), { pola: 'pamor', arah: 'z', halus: 20 }],
    ['ganja', `${pelatYZ(halus([[.050, .062], [.047, .069], [.034, .075], [.02, .083], [.004, .079], [-.015, .079], [-.026, .083], [-.034, .077], [-.036, .068], [-.030, .062], [-.034, .055], [-.022, .056], [0, .058], [.03, .057]], 4, true), .0115)} | bevel(sharp,0.002) | cut(${tabung(.0035, .05, 0, -.031, .0735, 'x', 14)})`, M('iron', '#4a4c4e', .5, .5), { pola: 'pamor', arah: 'y' }],
    ['mendak', bubut([[0, .043], [.0135, .043], [.0165, .046], [.0135, .049], [.0125, .0505], [.0145, .053], [.0125, .056], [.008, .0575], [0, .0575]], 24) + ` | add(${satu(lingkar(12, t => bulat(.0032, .0032, .0032, .0152 * Math.cos(t), .0152 * Math.sin(t), .0462, 10)))})`, EMAS],
    ['selut', bubut([[0, .030], [.0165, .030], [.0205, .034], [.0205, .039], [.016, .0435], [0, .0435]], 24) + ` | add(${satu(lingkar(9, t => bulat(.0036, .0036, .0042, .0202 * Math.cos(t), .0202 * Math.sin(t), .0365, 10)))})`, EMAS],
    ['permata', satu(lingkar(9, t => bulat(.0024, .0024, .003, .0212 * Math.cos(t + .35), .0212 * Math.sin(t + .35), .0365, 10))), M('glass', '#a3202c', .1)],
    ['gagang', loftZ(halus([[.034, .0145, .0148, 0], [.018, .0155, .0165, .003], [-.004, .0165, .0178, .005], [-.026, .0165, .0178, .001], [-.046, .0168, .0195, -.008], [-.062, .0172, .0225, -.018], [-.076, .0165, .0215, -.026], [-.086, .0115, .0145, -.031], [-.0895, .004, .005, -.032]], 4).map(([z, a, b, yc]) => [z, lingkar(32, t => { const l = 1 + .05 * Math.cos(t * 6); return [a * l * Math.cos(t), yc + b * l * Math.sin(t)]; })]), 64) + ` | cut(${satu([-1, 1].flatMap(s => [[-.052, -.006], [-.066, -.020]].map(([z, y]) => cincin(.0075, .0016, s * .0168, y, z, [0, 90, 0], 18))))})`, M('oak', '#6b3a1e', .42), { arah: 'z', skala: .55 }]
  ],
  // gulungan tambang; digenggam di sisi atas lingkaran
  'tambang': () => [
    ['gulungan', satu(TAMBANG.map(T => `torus(${f(T.R)},0.0146,segs=72,rings=16) | rot(0,90,0) | rot(0,${f(T.b)},${f(T.a)}) | move${P(T.x, 0, -.148)}`)), TALI, { r: .0146, jalur: TAMBANG.map(T => T.jalur) }],
    ['ikat', pipa(IKAT_TAMBANG, .0078), ANYAM_TUA, { r: .0078, jalur: [IKAT_TAMBANG] }],
    ['ujung', pipa(UJUNG_TAMBANG, .013), TALI, { r: .013, jalur: [UJUNG_TAMBANG] }],
    ['simpul', satu([-.392, -.402, -.412].map(z => cincin(.0118, .0052, .05, -.161, z, null, 18))) + ` | add(${loftZ([[-.448, oval(.0185, .0185, 20).map(([x, y], i) => [.05 + x * (i % 2 ? 1 : .8), -.163 + y * (i % 2 ? 1 : .8)])], [-.415, oval(.0125, .0125, 20).map(([x, y]) => [.05 + x, -.161 + y])]], 40)})`, ANYAM_TUA, { r: .012 }]
  ],
  // teropong panjang tiga ruas; dipegang di ruas pangkal, mengarah ke -y
  'teropong-panjang': () => [
    ['ruas_besar', bubutY([[0, -.235], [.0355, -.235], [.0355, -.418], [0, -.418]]), KULIT_TUA],
    ['jahitan', satu(Array.from({ length: 13 }, (_, i) => kotak(.0022, .0075, .0022, 0, -.25 - i * .0128, .0357, .0006))), KRIM, { pola: 'polos' }],
    ['ruas_tengah', bubutY([[0, -.07], [.029, -.07], [.029, -.25], [0, -.25]]), KUNING, { arah: 'y' }],
    ['ruas_pangkal', bubutY([[0, .11], [.0232, .11], [.0232, -.09], [0, -.09]]), KULIT],
    ['gelang', satu([[.0355, -.428, .024], [.0355, -.236, .016], [.029, -.076, .014], [.0235, .104, .012]].map(([r, y, l]) => bubutY([[0, y + l / 2], [r + .0015, y + l / 2], [r + .0045, y + l * .3], [r + .0045, y + l * .12], [r + .0022, y], [r + .0045, y - l * .12], [r + .0045, y - l * .3], [r + .0015, y - l / 2], [0, y - l / 2]], 36))) + ` | cut(${tabung(.0315, .03, 0, -.436, 0, 'y')})`, EMAS],
    ['mata', bubutY([[0, .108], [.024, .108], [.0285, .118], [.0285, .134], [.0245, .142], [.0225, .152], [.0125, .152], [.0085, .143], [0, .143]]), HITAM],
    ['lensa', bubutY([[0, -.4345], [.018, -.4325], [.0318, -.428], [.0318, -.424], [0, -.424]]), LENSA]
  ],
  // teropong dua lensa berprisma: tabung depan renggang, rumah prisma di tengah, okuler merapat ke mata (+y)
  'teropong-dua': () => [
    ['tabung', satu([-1, 1].map(s => `${bubutY([[0, -.012], [.030, -.012], [.0315, -.022], [.0325, -.03], [.0385, -.062], [.0385, -.072], [0, -.072]], 36)} | move${P(s * .048, 0, 0)}`)), M('leather', '#2a2a2d', .7)],
    ['rumah_prisma', satu([-1, 1].map(s => loftY([[-.014, .92], [-.009, 1], [.026, 1], [.031, .92]].map(([y, k]) => [y, segiEnamTumpul(.0375 * k, .031 * k, .8, 6).map(([x, z]) => [s * .0435 + x, z + .002])]), 40))), M('leather', '#2a2a2d', .7)],
    ['tutup_prisma', satu([-1, 1].flatMap(s => [-.0148, .0318].map(y => loftY([[y - .0022, segiEnamTumpul(.0355, .029, .8, 6).map(([x, z]) => [s * .0435 + x, z + .002])], [y + .0022, segiEnamTumpul(.0355, .029, .8, 6).map(([x, z]) => [s * .0435 + x, z + .002])]], 40)))), HITAM, { dasar: 'logam', aus: .25 }],
    ['gelang_depan', satu([-1, 1].map(s => `${bubutY([[.0345, -.068], [.0405, -.068], [.0415, -.071], [.0415, -.085], [.0400, -.088], [.0355, -.088], [.0345, -.080], [.0345, -.068]], 40)} | move${P(s * .048, 0, 0)}`)), HITAM, { dasar: 'logam', aus: .3 }],
    ['lensa', satu([-1, 1].map(s => `${bubutY([[0, -.0815], [.02, -.0795], [.0352, -.075], [.0352, -.070], [0, -.070]], 36)} | move${P(s * .048, 0, 0)}`)), LENSA],
    ['okuler', satu([-1, 1].map(s => `${bubutY([[0, .03], [.0165, .03], [.0165, .046], [.0198, .048], [.0198, .062], [.0175, .064], [0, .064]], 32)} | move${P(s * .036, 0, 0)}`)), HITAM, { dasar: 'logam', aus: .25 }],
    ['ulir_okuler', satu([-1, 1].flatMap(s => [.0505, .0535, .0565, .0595].map(y => cincin(.0198, .0011, s * .036, y, 0, [90, 0, 0], 32)))), BAJA_TUA],
    ['mata', satu([-1, 1].map(s => `${bubutY([[.0105, .064], [.0215, .064], [.0238, .070], [.0238, .084], [.0215, .0875], [.0150, .0865], [.0105, .074], [.0105, .064]], 32)} | move${P(s * .036, 0, 0)}`)), KARET],
    ['lensa_mata', satu([-1, 1].map(s => tabung(.0112, .004, s * .036, .069, 0, 'y'))), LENSA],
    ['engsel', `${tabung(.0085, .092, 0, -.002, .004, 'y', 24)} | add(${satu([-.030, .030].map(y => kotak(.056, .009, .015, 0, y, .004, .003)))}) | add(${satu([-.046, .044].map(y => tabung(.0105, .005, 0, y, .004, 'y', 24)))})`, HITAM, { dasar: 'logam', aus: .6 }],
    ['roda_fokus', `${tabung(.0145, .020, 0, .008, .008, 'y', 30)} | cut(${satu(lingkar(15, t => tabung(.0014, .04, .0148 * Math.cos(t), .008, .008 + .0148 * Math.sin(t), 'y', 8)))})`, BAJA_TUA],
    ['kait_tali', satu([-1, 1].map(s => cincin(.0062, .0016, s * .0835, .008, .004, [90, 0, 0], 18))), BAJA]
  ],
  // peta terbuka selebar dada, ujungnya masih menggulung; muka gambar menghadap +y (ke pembaca). Wilayah khayalan
  'peta-terbuka': () => [
    ['lembar', lembar(busur(7, v => busur(30, u => [-.212 + .424 * u, .004 * Math.sin(u * 9 + v * 2) + .003 * Math.sin(v * 7 + u * 4) + .010 * (2 * u - 1) ** 2, -.12 + .28 * v + .0022 * Math.sin(u * 31 + v * 9)])), .0026), KERTAS, { pola: 'peta', bid: ['-x', 'z', '+y'], kotak: [-.212, -.12, .212, .16] }],
    ['gulung', satu([-1, 1].map(s => `extrude2d(${titik(gulungan(.0060, .0172, 2.6, .0020).map(([a, b]) => [s * (a + .222), b + .006 - .0055]))}, z0=-0.122, z1=0.162)`)), KERTAS]
  ],
  // peta/denah tergulung dengan pita
  'peta-gulung': () => [
    ['gulungan', `extrude2d(${titik(gulungan(.0085, .0265, 4.2, .0024))}, z0=-0.17, z1=0.25)`, KERTAS],
    ['pita', satu([-.1, .16].flatMap(z => [-.0032, 0, .0032].map(d => cincin(.0272, .0024, 0, 0, z + d, null, 32)))), MERAH, { pola: 'kain' }],
    ['simpul', satu([-1, 1].map(s => pipa(halus([[s * .001, -.032, .1635], [s * .014, -.0345, .1715], [s * .0275, -.035, .1690], [s * .0290, -.035, .1585], [s * .0175, -.034, .1535], [s * .001, -.032, .1562]], 4), .0026))) + ` | add(${bulat(.0062, .0052, .0062, 0, -.0325, .16, 14)}) | add(${satu([-1, 1].map(s => pipa(halus([[0, -.031, .158], [s * .010, -.034, .142], [s * .013, -.032, .122]], 4), .0034)))})`, MERAH, { pola: 'kain' }],
    ['segel', `cyl(0.0115,0.004,segs=22,axis=y) | bevel(sharp,0.0014) | move(0,-0.028,-0.1) | add(${cincin(.0078, .0012, 0, -.0302, -.1, [90, 0, 0], 20)})`, M('paint', '#8f1f1c', .35)]
  ],
  // kantong koin kulit; leher kantong digenggam, isi menggantung
  'kantong-koin': () => [
    ['kantong', `${loftZ(kerut(halus([[-.210, .020, 0], [-.204, .044, 0], [-.184, .068, .0008], [-.150, .081, .0018], [-.115, .074, .0035], [-.080, .054, .0055], [-.045, .031, .0052], [-.02, .0205, .0030], [.004, .0190, .0028], [.020, .0235, .0045], [.038, .034, .0080], [.054, .042, .0110]], 2), 11), 88)} | cut(${loftZ(kerut([[.0, .008, .001], [.020, .0185, .0045], [.038, .0292, .0080], [.060, .0400, .0112]], 11), 88)})`, KULIT, { halus: 60 }],
    ['tali', satu([-.024, -.013, .0].map(z => cincin(.0222, .0036, 0, 0, z, null, 28))) + ` | add(${pipa(halus([[-.004, -.024, -.014], [-.020, -.036, -.030], [-.026, -.060, -.066], [-.020, -.082, -.108]], 5), .0034)}) | add(${pipa(halus([[.004, -.024, -.014], [.018, -.038, -.034], [.030, -.068, -.082], [.027, -.087, -.135]], 5), .0034)}) | add(${bulat(.0085, .0075, .0085, 0, -.027, -.013, 14)})`, TALI, { r: .0036 }],
    ['manik', satu([[-.020, -.083, -.112], [.027, -.088, -.139]].map(p => bulat(.0072, .0072, .0085, ...p, 14))), KUNING],
    ['koin', satu([[0, -.014, .037, 12, 8], [.013, .008, .040, -25, 30], [-.015, .008, .038, 20, -30], [.004, .0, .050, 58, 15], [-.006, -.006, .031, -8, 70]].map(([x, y, z, a, b]) => `cyl(0.0165,0.0032,segs=24) | add(torus(0.0152,0.0011,segs=24), at=[(0,0,0.0016),(0,0,-0.0016)]) | rot(${a},${b},0) | move${P(x, y, z)}`)), EMAS]
  ],
  // buku catatan terbuka di telapak kiri; halaman menghadap +y (pembaca), punggung buku di z
  'buku-terbuka': () => { const hal = s => halus([[s * .0015, .012], [s * .012, .030], [s * .035, .0375], [s * .07, .0345], [s * .105, .0265], [s * .126, .0195]], 6), bawah = s => [[s * .126, .0135], [s * .07, .0125], [s * .0015, .0075]]; return [
    ['sampul', `extrude2d(${titik([...busur(8, u => [-.137 + .124 * u, .0125 - .008 * u]), ...busur(8, u => [.0105 * Math.sin((u - .5) * Math.PI), .0040 - .0075 * Math.cos((u - .5) * Math.PI)]).slice(1, -1), ...busur(8, u => [.013 + .124 * u, .0045 + .008 * u]), ...busur(8, u => [.137 - .124 * u, .0085 - .008 * u]), ...busur(8, u => [-.0128 * Math.sin((u - .5) * Math.PI), .0005 - .0085 * Math.cos((u - .5) * Math.PI)]).slice(1, -1), ...busur(8, u => [-.013 - .124 * u, .0005 + .008 * u])])}, z0=-0.1, z1=0.1)`, KULIT],
    ['halaman_kanan', `extrude2d(${titik([...hal(-1), ...bawah(-1)])}, z0=-0.093, z1=0.093)`, KERTAS, { pola: 'tulisan', bid: ['-x', 'z', '+y'], kotak: [.004, -.093, .126, .093], baris: 17 }],
    ['halaman_kiri', `extrude2d(${titik([...hal(1), ...bawah(1)])}, z0=-0.093, z1=0.093)`, KERTAS, { pola: 'tulisan', bid: ['-x', 'z', '+y'], kotak: [-.126, -.093, -.004, .093], baris: 17 }],
    ['pita', lembar(busur(10, u => [-.004, .004].map(x => [.018 + x + .006 * u, .036 + .003 * Math.sin(u * 5) - .012 * u ** 3, .095 - .245 * u])), .0014), MERAH, { pola: 'kain' }],
    ['tali_jilid', satu([.094, -.094].map(z => pipa(halus([[-.009, .004, z], [0, .009, z], [.009, .004, z]], 4), .0032))), KRIM, { pola: 'kain' }]
  ]; },
  'buku-tutup': () => [
    ['sampul', `extrude2d(${titik([[-.0245, -.102], [-.0245, .045], ...busur(12, u => [-.0245 * Math.cos(u * Math.PI), .045 + .0145 * Math.sin(u * Math.PI)]).slice(1, -1), [.0245, .045], [.0245, -.102], [.0200, -.102], [.0200, .044], ...busur(10, u => [.0200 * Math.cos(u * Math.PI), .044 + .010 * Math.sin(u * Math.PI)]).slice(1, -1), [-.0200, .044], [-.0200, -.102]])}, z0=-0.11, z1=0.11) | bevel(sharp,0.0014)`, KULIT],
    ['halaman', `extrude2d(${titik([[-.0202, .044], ...busur(10, u => [-.0202 * Math.cos(u * Math.PI), .044 + .009 * Math.sin(u * Math.PI)]).slice(1, -1), [.0202, .044], [.0202, -.095], ...busur(10, u => [.0202 * Math.cos(u * Math.PI), -.095 + .005 * Math.sin(u * Math.PI)]).slice(1, -1), [-.0202, -.095]])}, z0=-0.103, z1=0.103)`, KERTAS, { tumpuk: 'x', jarak: .0019 }],
    ['punggung', satu([-.07, -.025, .025, .07].map(z => `extrude2d(${titik([...busur(12, u => [-.0265 * Math.cos(u * Math.PI), .044 + .0185 * Math.sin(u * Math.PI)]), [.0225, .04], [-.0225, .04]])}, z0=${f(z - .0042)}, z1=${f(z + .0042)})`)), KULIT_TUA],
    ['sudut', satu([-1, 1].flatMap(s => [-1, 1].map(t => `extrude2d(${titik([[-.104, 0], [-.074, 0], [-.104, .03]].map(([y, z]) => [y, s * (.1115 - z)]))}, z0=-0.0013, z1=0.0013) | rot(90,0,90) | move${P(t * .0252, 0, 0)}`))) + ` | add(${satu([-1, 1].map(s => kotak(.051, .0022, .028, 0, -.1035, s * .0975, .0006) + ` | cut(${kotak(.0405, .02, .05, 0, -.1035, s * .0975)})`))})`, KUNING],
    ['gesper', satu([-.045, .045].map(z => pipa([[-.0262, -.075, z], [-.0262, -.104, z], [-.018, -.1075, z], [.018, -.1075, z], [.0262, -.104, z], [.0262, -.08, z]], .0032))) + ` | add(${satu([-.045, .045].flatMap(z => [-1, 1].map(s => kotak(.0035, .02, .015, s * .0258, -.072, z, .0012))))})`, KUNING],
    ['hias', satu([-1, 1].flatMap(s => [-1, 1].flatMap(t => [kotak(.0016, .122, .0022, s * .0247, -.03, t * .092), kotak(.0016, .0022, .186, s * .0247, -.03 + t * .061, 0)]))), EMAS]
  ],
  // pena bulu angsa: tangkai meruncing, dua helai bulu tersibak, ujung tinta
  'pena-bulu': () => { const TK = halus([[0, -.022, -.088], [0, -.010, -.045], [0, 0, 0], [0, .007, .07], [0, .028, .16], [0, .062, .24], [0, .086, .285]], 7), sisi = (s, lb) => lembar(TK.filter((_, i) => i >= 20 && i % 1 === 0).map((p, i, A) => { const u = i / (A.length - 1), w = lb * Math.max(.10, Math.sin(Math.PI * Math.min(1, .16 + u * .84)) ** .55 * (1 - .45 * u ** 5)), tb = (acak(i, s + 3) > .86 && u > .15 && u < .85 ? .74 : 1) * (.96 + .06 * acak(i, 9 + s)); const q0 = A[Math.max(0, i - 1)], q1 = A[Math.min(A.length - 1, i + 1)], l = Math.hypot(q1[1] - q0[1], q1[2] - q0[2]), ty = (q1[1] - q0[1]) / l, tz = (q1[2] - q0[2]) / l; return busur(5, v => { const d = v * w * tb; return [w / lb * (s * -.003 * Math.sin(v * 2.4) - .0055 * v * v), p[1] + d * (s * tz * .87 + ty * .5), p[2] + d * (-s * ty * .87 + tz * .5)]; }); }), .0015); return [
    ['batang', loftZ(TK.map((p, i) => [p[2], lingkar(14, t => { const r = .0050 - .0036 * (i / (TK.length - 1)) ** 1.15; return [r * Math.cos(t), p[1] + r * 1.05 * Math.sin(t)]; })]), 14), M('paint', '#ece2c6', .4)],
    ['bulu_depan', sisi(-1, .021), PUTIH, { pola: 'helai', poros: TK.filter((_, i) => i % 2 === 0), halus: 60 }],
    ['bulu_belakang', sisi(1, .036), PUTIH, { pola: 'helai', poros: TK.filter((_, i) => i % 2 === 0), halus: 60 }],
    ['bulu_halus', satu(Array.from({ length: 9 }, (_, i) => { const z = .035 + i * .0045, s = i % 2 ? 1 : -1, l = .012 + .006 * acak(i); return pipa(halus([[0, .004, z], [.003 * s, .004 + s * l * .6, z + .004], [-.002, .004 + s * l, z + .012 + .004 * acak(i, 2)]], 3), .0011); })), PUTIH, { pola: 'polos' }],
    ['mata_pena', `cone(0.0008,0.0052,0.034,segs=16) | cut(box(0.02,0.006,0.026) | rot(12,0,0) | move(0,-0.0048,-0.006)) | rot(-16,0,0) | move(0,-0.0275,-0.102)`, M('leather', '#2b2016', .5), { pola: 'polos' }]
  ]; },
  // tongkat kerajaan: batang emas beruas, kepala bola permata polos
  'tongkat-raja': () => [
    ['batang', bubut([[0, -.298], [.0125, -.298], [.0140, -.29], [.0140, -.215], [.0185, -.210], [.0225, -.202], [.0225, -.196], [.0185, -.188], [.0145, -.184], [.0155, -.090], [.0205, -.084], [.0235, -.077], [.0205, -.070], [.0170, -.066], [.0170, .066], [.0205, .070], [.0235, .077], [.0205, .084], [.0155, .090], [.0140, .16], [.0185, .165], [.0225, .172], [.0185, .179], [.0135, .184], [.0125, .235], [.0190, .242], [.0225, .250], [.0170, .258], [0, .26]], 36) + ` | cut(${satu(lingkar(10, t => tabung(.0022, .085, .0162 * Math.cos(t), .0162 * Math.sin(t), -.137, 'z', 8)))})`, EMAS],
    ['gagang', bubut([[0, -.064], [.0192, -.064], [.0204, -.03], [.0204, .03], [.0192, .064], [0, .064]], 32), M('velvet', '#7d1f33', .9)],
    ['lilitan', pipa(Array.from({ length: 110 }, (_, i) => { const u = i / 109, t = u * 6 * 2 * Math.PI, r = .0203; return [r * Math.cos(t), r * Math.sin(t), -.06 + .12 * u]; }), .0013), EMAS],
    ...lingkar(6, (t, i) => ['kelopak' + i, pipa(halus([[.012 * Math.cos(t), .012 * Math.sin(t), .25], [.040 * Math.cos(t), .040 * Math.sin(t), .278], [.0515 * Math.cos(t), .0515 * Math.sin(t), .318], [.040 * Math.cos(t), .040 * Math.sin(t), .354], [.014 * Math.cos(t), .014 * Math.sin(t), .376]], 5), .0052) + ` | add(${bulat(.0068, .0068, .0068, .0535 * Math.cos(t), .0535 * Math.sin(t), .318, 14)})`, EMAS]),
    ['permata', `revolve(${titik([[0, .276], [.020, .290], [.036, .316], [.030, .334], [.017, .342], [0, .342]])}, segs=9)`, M('glass', '#a81530', .06, .1), { halus: 6 }],
    ['dudukan_permata', bubut([[0, .254], [.0125, .255], [.0055, .263], [.0050, .268], [.0140, .281], [.0235, .2915], [.0215, .2935], [.012, .285], [0, .280]], 28), EMAS],
    ['puncak', bubut([[0, .368], [.017, .370], [.0195, .378], [.012, .386], [.0085, .390], [.0145, .398], [.0150, .405], [.0095, .414], [.0035, .421], [0, .422]], 24), EMAS],
    ['ujung', bubut([[0, -.338], [.006, -.336], [.019, -.326], [.0225, -.313], [.0185, -.302], [.0125, -.297], [0, -.295]], 28), EMAS]
  ],
  // keranjang anyam bergagang lengkung berisi buah pala; digenggam di puncak gagang
  'keranjang-pala': () => { const GG = busur(26, u => [0, -.15 * Math.cos(u * Math.PI), -.17 + .17 * Math.sin(u * Math.PI)]), LK = (R, z, n = 40) => lingkar(n + 1, t => [R * Math.cos(t * (n + 1) / n), R * Math.sin(t * (n + 1) / n), z]), BH = [[-.07, -.06, 0], [.03, -.09, 0], [.092, -.02, 0], [-.02, .01, .02], [.06, .07, 0], [-.08, .05, 0], [0, .1, 0], [-.105, -.005, -.004], [.045, .0, .018]]; return [
    ['badan', bubut([[0, -.34], [.104, -.34], [.118, -.318], [.134, -.27], [.147, -.215], [.155, -.165], [.143, -.165], [.136, -.215], [.123, -.27], [.106, -.315], [.092, -.326], [0, -.326]], 48), ANYAM, { pola: 'anyam', jari: 30, bilah: .0135, dalam: .0032 }],
    ['alas', satu([-.336, -.328].map((z, i) => cincin(.107 + i * .004, .0075, 0, 0, z, null, 40))), ANYAM_TUA, { r: .0075, jalur: [LK(.107, -.336), LK(.111, -.328)] }],
    ['bibir', satu([[-.170, .1515], [-.158, .1505]].map(([z, R]) => cincin(R, .0092, 0, 0, z, null, 48))), ANYAM_TUA, { r: .0092, jalur: [LK(.1515, -.17), LK(.1505, -.158)] }],
    ['gagang', pipa(GG, .0125), ANYAM_TUA, { r: .0125, jalur: [GG], pilin: 3 }],
    ['ikat_gagang', satu([-1, 1].flatMap(s => [-.182, -.171, -.160, -.149].map(z => cincin(.0165, .0036, 0, s * .150, z, null, 18)))), ANYAM],
    ['pala', satu(BH.map(([x, y, z]) => bulat(.037, .037, .036, x, y, -.166 + z, 24))), KUNING_CAT, { pola: 'buah', r: .037, pusat: BH.map(([x, y, z]) => [x, y, -.166 + z]) }],
    ['fuli', satu([[.0, -.045, -.134], [.058, .032, -.137], [-.05, .058, -.140]].map(([x, y, z]) => bulat(.022, .022, .027, x, y, z, 20))), PALA, { pola: 'fuli', r: .024, pusat: [[.0, -.045, -.134], [.058, .032, -.137], [-.05, .058, -.140]] }],
    ['daun', satu([[-.055, -.03, 30, .13], [.095, .035, -50, .134], [.02, .085, 100, .128]].map(([x, y, a, z]) => `${lembar(busur(10, u => [-1, -.5, 0, .5, 1].map(v => [-.042 + .084 * u, v * .0185 * Math.max(.07, Math.sin(Math.PI * u)) ** .8, .012 * Math.sin(u * Math.PI) - .004 * Math.abs(v)])), .0018)} | rot(0,-12,${a}) | move${P(x, y, -z)}`)), DAUN, { pola: 'daun' }]
  ]; },
  // tampah: nyiru bundar berisi biji pala; dibawa dua tangan di tepi kiri-kanan
  'tampah-pala': () => { const BJ = [[-.1, -.06], [-.05, -.11], [.02, -.08], [.09, -.09], [.13, -.01], [.07, .0], [0, .0], [-.07, .02], [-.13, .03], [-.04, .09], [.03, .08], [.1, .07], [.02, .14], [-.015, -.045], [.045, -.04]], FL = [[-.02, -.135], [.045, .035], [-.1, .085], [.065, -.135], [-.035, .045], [.135, .04]], LK = R => lingkar(65, t => [R * Math.cos(t * 65 / 64), R * Math.sin(t * 65 / 64), .018]); return [
    ['alas', bubut([[0, -.010], [.2, -.006], [.222, .012], [.226, .022], [.219, .022], [.2, .004], [.12, -.001], [0, -.002]], 56), BAMBU, { pola: 'nyiru', benang: .0125 }],
    ['bibir', cincin(.2265, .0088, 0, 0, .018, null, 56) + ` | add(${cincin(.2215, .0050, 0, 0, .0275, null, 56)})`, ANYAM_TUA, { arah: 'x', pola: 'tali', r: .0088, pilin: 5, jalur: [LK(.2265)] }],
    ['ikat_bibir', satu(lingkar(24, t => `torus(0.0115,0.0019,segs=16) | rot(90,0,0) | rot(0,0,${f(t * 180 / Math.PI)}) | move${P(.2255 * Math.cos(t), .2255 * Math.sin(t), .0195)}`)), ANYAM],
    ['pala', satu(BJ.map(([x, y], i) => `sphere(1,segs=20) | scale(0.0262,0.0205,0.0195) | rot(0,0,${f(acak(i) * 180)}) | move${P(x, y, .0175)}`)), PALA, { pola: 'biji', r: .026, pusat: BJ.map(([x, y]) => [x, y, .0175]) }],
    ['fuli', satu(FL.map(([x, y], i) => `sphere(1,segs=20) | scale(0.0235,0.0195,0.0185) | rot(0,0,${f(acak(i, 4) * 180)}) | move${P(x, y, .0170)}`)), PALA, { pola: 'fuli', r: .023, pusat: FL.map(([x, y]) => [x, y, .017]) }]
  ]; },
  // tongkat kayu panjang tetua: sedikit bengkok, berbonggol, kepala akar
  'tongkat-tua': () => { const S = busur(104, u => { const z = -1.0 + 1.27 * u, dekat = Math.exp(-((z / .09) ** 2)), bg = [[-.72, .5], [-.47, 2.6], [-.22, 4.4], [.13, 1.2]].map(([a, b]) => [Math.exp(-(((z - a) / .034) ** 2)), b]), r0 = .0145 + .0028 * u + .0015 * Math.sin(z * 23) * (1 - dekat); return [z, lingkar(20, t => { const r = r0 + bg.reduce((s, [g, b]) => s + g * .0062 * Math.max(0, Math.cos(t - b)) ** 1.5, 0) + .0009 * Math.sin(t * 3 + z * 14); return [.007 * Math.sin(z * 5.2) * (1 - dekat) + r * Math.cos(t), .006 * Math.sin(z * 7 + 1) * (1 - dekat) + r * Math.sin(t)]; })]; }); return [
    ['batang', loftZ(S, 28), KAYU_TUA, { arah: 'z', skala: .8 }],
    ['kepala', loftZ(halus([[.255, .0165, .0165, 0, 0], [.285, .020, .021, .002, -.001], [.305, .031, .030, .006, -.003], [.330, .036, .033, .004, .002], [.350, .029, .028, -.004, .002], [.366, .014, .014, -.008, 0], [.371, .004, .004, -.008, 0]], 4).map(([z, a, b, x, y]) => [z, lingkar(28, t => { const l = 1 + .10 * Math.sin(t * 3 + z * 60) + .05 * Math.sin(t * 5 - z * 90); return [x + a * l * Math.cos(t), y + b * l * Math.sin(t)]; })]), 40), KAYU_TUA, { arah: 'z', skala: .3 }],
    ['lilitan', pipa(Array.from({ length: 130 }, (_, i) => { const u = i / 129, t = u * 11 * 2 * Math.PI; return [.0178 * Math.cos(t), .0178 * Math.sin(t), -.056 + .112 * u]; }), .0047), TALI, { r: .0047, jalur: [Array.from({ length: 130 }, (_, i) => { const u = i / 129, t = u * 11 * 2 * Math.PI; return [.0178 * Math.cos(t), .0178 * Math.sin(t), -.056 + .112 * u]; })] }],
    ['ujung', `${bubut([[0, -1.035], [.010, -1.034], [.0165, -1.026], [.0185, -.985], [.0195, -.982], [.0195, -.974], [.0175, -.972], [0, -.972]], 24)} | move${P(.007 * Math.sin(-5.2), .006 * Math.sin(-6), 0)}`, BESI, { karat: .5 }]
  ]; },
  // tongkat jalan nenek: gagang lengkung, ujung karet. Digenggam di puncak lengkung, batang di bawahnya
  'tongkat-jalan': () => [
    ['gagang', pipa(halus([[0, .0625, -.058], [0, .064, -.030], [0, .054, -.004], [0, .032, .009], [0, .002, .012], [0, -.028, .008], [0, -.050, -.008], [0, -.0595, -.036], [0, -.06, -.07], [0, -.06, -.115]], 6), .0162), KAYU_CERI, { arah: 'z', skala: .5 }],
    ['batang', `${bubut([[0, -.72], [.011, -.72], [.0132, -.4], [.0155, -.115], [0, -.115]], 28)} | move(0,-0.06,0)`, KAYU_CERI, { arah: 'z', skala: .5 }],
    ['gelang', `${bubut([[0, -.138], [.0166, -.138], [.0185, -.134], [.0172, -.128], [.0185, -.122], [.0172, -.116], [.0185, -.111], [.0166, -.107], [0, -.107]], 28)} | move(0,-0.06,0) | add(${bubut([[0, -.0745], [.010, -.073], [.0182, -.066], [.0182, -.058], [.0166, -.055], [0, -.055]], 24)} | move(0,0.0628,0))`, KUNING],
    ['karet', `${bubut([[0, -.765], [.0200, -.765], [.0215, -.760], [.0205, -.752], [.0215, -.746], [.0200, -.738], [.0165, -.712], [.0145, -.702], [0, -.702]], 28)} | move(0,-0.06,0)`, KARET]
  ],
  // kunci inggris: kepala miring, rahang geser, roda ulir, gagang berlekuk, lubang gantung
  'kunci-inggris': () => [
    ['gagang', `${pelatYZ(halus([[-.0135, -.168], [-.020, -.150], [-.0165, -.11], [-.0165, 0], [-.019, .07], [-.027, .112], [.027, .112], [.019, .07], [.0165, 0], [.0165, -.11], [.020, -.150], [.0135, -.168], [0, -.173]], 4, true), .0155)} | bevel(sharp,0.0035,segs=2) | cut(${satu([-1, 1].map(s => pelatYZ(kapsul(-.112, .052, .0078, .0092), .006, s * .0082)))}) | cut(${tabung(.0082, .05, 0, 0, -.150, 'x', 24)})`, BAJA, { arah: 'z' }],
    ['kepala', `${pelatYZ(halus([[-.030, .098], [-.052, .125], [-.060, .150], [-.050, .168], [-.012, .172], [.0045, .178], [.0065, .195], [.0095, .236], [.022, .243], [.038, .232], [.050, .205], [.053, .172], [.044, .136], [.028, .100], [0, .092]], 4, true), .0245)} | bevel(sharp,0.0038,segs=2) | cut(${kotak(.06, .034, .019, 0, -.022, .1385, .002)}) | cut(${kotak(.0125, .075, .010, 0, -.036, .166)})`, BAJA, { arah: 'z' }],
    ['rahang_geser', `${pelatYZ(halus([[-.058, .166], [-.063, .182], [-.056, .206], [-.044, .228], [-.033, .235], [-.0225, .232], [-.021, .214], [-.020, .180], [-.0185, .168], [-.030, .164]], 3, true), .0215)} | bevel(sharp,0.003,segs=2) | add(${kotak(.0095, .056, .014, 0, -.034, .162, .002)})`, BAJA_TUA, { arah: 'z' }],
    ['gigi', satu(Array.from({ length: 6 }, (_, i) => kotak(.0105, .0022, .007, 0, -.054 + i * .0072, .1535, .0006))), BAJA_TUA],
    ['roda', `${bubutY([[0, -.0375], [.0068, -.0375], [.0085, -.035], [.0085, -.009], [.0068, -.0065], [0, -.0065]], 24)} | cut(${satu([-.031, -.0255, -.020, -.0145].map(y => cincin(.0088, .0014, 0, y, 0, [90, 0, 0], 24)))}) | move(0,0,0.1385)`, KUNING],
    ['poros_roda', tabung(.003, .042, 0, -.022, .1385, 'y', 14), BESI]
  ],
  // radio genggam lapangan: corong dengar & bicara, tombol bicara, antena teleskop, tali sandang
  'radio-genggam': () => [
    ['badan', loftZ([[-.112, .92], [-.107, 1], [-.02, 1], [.05, 1], [.118, 1.02], [.123, .96]].map(([z, k]) => [z, segiEnamTumpul(.0262 * k, .0205 * k, .55, 6)]), 48) + ` | cut(${satu([-1, 1].flatMap(s => [-.045, -.028, -.011, .006].map(z => kotak(.0035, .022, .0055, s * .0262, 0, z - .03, .001))))})`, ZAITUN, { dasar: 'logam', aus: .5 }],
    ['kepala', loftZ([[.121, .92], [.126, 1], [.144, 1], [.150, .9]].map(([z, k]) => [z, segiEnamTumpul(.0295 * k, .0232 * k, .55, 6)]), 48), HITAM, { dasar: 'logam', aus: .25 }],
    ['corong', satu([[.088, .0232], [-.077, .0205]].map(([z, r]) => `${bubutY([[0, .016], [r, .016], [r, .0245], [r * .92, .0275], [r * .74, .0275], [r * .68, .0245], [0, .0245]], 32)} | cut(${satu([tabung(.0016, .03, 0, .026, 0, 'y', 10), ...lingkar(6, t => tabung(.0016, .03, r * .3 * Math.cos(t), .026, r * .3 * Math.sin(t), 'y', 10)), ...lingkar(12, t => tabung(.0016, .03, r * .55 * Math.cos(t), .026, r * .55 * Math.sin(t), 'y', 10))])}) | move${P(0, 0, z)}`)), HITAM],
    ['tombol', `${kotak(.010, .0165, .050, .0275, 0, .03, .003)} | add(${satu([.014, .022, .030, .038, .046].map(z => kotak(.0022, .014, .0028, .0325, 0, z, .0006)))})`, KARET],
    ['pelat', kotak(.030, .0022, .040, 0, -.0205, .055, .0008) + ` | add(${satu([[-.012, .072], [.012, .072], [-.012, .038], [.012, .038]].map(([x, z]) => tabung(.0018, .003, x, -.0215, z, 'y', 10)))})`, BAJA_TUA],
    ['kenop', `${bubut([[0, .149], [.0085, .149], [.0092, .152], [.0085, .163], [.0070, .165], [0, .165]], 24)} | cut(${satu(lingkar(10, t => tabung(.0011, .03, .0092 * Math.cos(t), .0092 * Math.sin(t), .157, 'z', 8)))}) | move(-0.0135,0,0)`, HITAM, { aus: .5 }],
    ['antena', satu([tabung(.0085, .010, .016, 0, .153, 'z', 20), tabung(.0066, .014, .016, 0, .163, 'z', 20), tabung(.0046, .062, .016, 0, .195, 'z', 14), tabung(.0036, .062, .016, 0, .254, 'z', 14), tabung(.0026, .058, .016, 0, .311, 'z', 14), `sphere(0.0062,segs=18,rings=10) | move${P(.016, 0, .3445)}`]), BAJA],
    ['tali', lembar(busur(16, u => [-.006, .006].map(y => [-.0275 - .020 * Math.sin(u * Math.PI) ** .8, y, .112 - .20 * u])), .0022), KAIN, { benang: .0016 }]
  ],
  'papan-jepit': () => [
    ['papan', `extrude2d(${titik(segiEnamTumpul(.1, .14, .12, 6))}, z0=-0.0025, z1=0.0025) | bevel(sharp,0.0012) | rot(90,0,0) | move(0,0,0.02)`, KAYU, { arah: 'z', skala: .6 }],
    ['kertas_bawah', satu([[.0044, 1.2], [.0052, -.9]].map(([y, a]) => `box(0.172,0.0008,0.232) | rot(0,${a},0) | move${P(0, y, .004)}`)), KERTAS],
    ['kertas', lembar(busur(6, v => busur(12, u => [-.087 + .174 * u, .0068 + .0065 * (Math.max(0, u - .55) / .45) ** 2 * (1 - v) ** 3 + .0004 * Math.sin(u * 9), -.114 + .236 * v])), .0009), M('paper', '#f3ecd8', .9), { pola: 'tulisan', bid: ['-x', 'z', '+y'], kotak: [-.087, -.114, .087, .122], baris: 13, centang: true, tua: .3, tinta: '#33507a' }],
    ['jepitan', `${pelatYZ([[.0025, .118], [.012, .118], [.0135, .1205], [.0135, .128], [.0105, .140], [.0205, .158], [.0185, .1605], [.0065, .147], [.0025, .147]], .092)} | bevel(sharp,0.0012) | cut(${tabung(.0085, .1, 0, .012, .153, 'y', 24)}) | add(${tabung(.0042, .096, 0, .0085, .1405, 'x', 18)}) | add(${satu([-1, 1].map(s => sekrup(.0042, .003, s * .030, .0028, .1365, 'y')))})`, BAJA],
    ['pensil', 'cyl(0.0048,0.128,segs=6) | move(0,0,0.006) | rot(0,7,0) | move(0.1085,0.003,0.02)', KUNING_CAT, { dasar: 'kayu', aus: .4 }],
    ['ujung_pensil', 'cone(0.0011,0.0046,0.016,segs=14) | move(0,0,-0.066) | rot(0,7,0) | move(0.1085,0.003,0.02)', KAYU_MUDA, { skala: .3 }],
    ['isi_pensil', 'cone(0.0002,0.0013,0.0045,segs=12) | move(0,0,-0.0755) | rot(0,7,0) | move(0.1085,0.003,0.02)', HITAM],
    ['karet_pensil', 'cyl(0.0046,0.011,segs=16) | move(0,0,0.082) | rot(0,7,0) | move(0.1085,0.003,0.02)', M('rubber', '#c9736a', .8)],
    ['gelang_pensil', 'cyl(0.0051,0.010,segs=16) | add(torus(0.0050,0.0006,segs=16), at=[(0,0,-0.002),(0,0,0.002)]) | move(0,0,0.0725) | rot(0,7,0) | move(0.1085,0.003,0.02)', KUNING]
  ],
  // kamera genggam 1950-an; lensa ke -y, jendela bidik ke +y
  'kamera': () => [
    ['badan', `extrude2d(${titik(segiEnamTumpul(.085, .0255, .85, 8))}, z0=-0.04, z1=0.042)`, M('leather', '#29292c', .75), { butir: .0019 }],
    ['tutup', `extrude2d(${titik(segiEnamTumpul(.0862, .0268, .85, 8))}, z0=0.041, z1=0.0635) | bevel(sharp,0.003,segs=2) | add(${loftZ([[.0615, segiEnamTumpul(.030, .0235, .4, 5)], [.078, segiEnamTumpul(.026, .0205, .4, 5)], [.0805, segiEnamTumpul(.023, .0175, .4, 5)]], 40)})`, BAJA],
    ['alas', `extrude2d(${titik(segiEnamTumpul(.0862, .0268, .85, 8))}, z0=-0.0505, z1=-0.039) | bevel(sharp,0.0025,segs=2)`, BAJA],
    ['dudukan_lensa', `${bubutY([[0, -.024], [.0375, -.024], [.0375, -.029], [.0355, -.031], [0, -.031]], 44)} | move(0,0,-0.002)`, BAJA],
    ['lensa', `${bubutY([[0, -.03], [.0325, -.03], [.0325, -.036], [.0335, -.037], [.0335, -.047], [.0310, -.049], [.0310, -.055], [.0325, -.056], [.0325, -.064], [.0295, -.067], [.0295, -.078], [.0275, -.081], [.0250, -.081], [.0235, -.072], [0, -.072]], 44)} | cut(${satu(lingkar(28, t => tabung(.0011, .0095, .0337 * Math.cos(t), -.042, .0337 * Math.sin(t), 'y', 8)))}) | cut(${satu(lingkar(28, t => tabung(.0010, .0075, .0327 * Math.cos(t), -.060, .0327 * Math.sin(t), 'y', 8)))}) | move(0,0,-0.002)`, BAJA_TUA],
    ['cincin_lensa', satu([[.0313, -.052], [.0298, -.0725]].map(([r, y]) => `${bubutY([[0, y + .0018], [r, y + .0018], [r + .0003, y], [r, y - .0018], [0, y - .0018]], 40)} | move(0,0,-0.002)`)), HITAM],
    ['kaca', `${bubutY([[0, -.0785], [.010, -.0778], [.018, -.0758], [.0238, -.0725], [.0238, -.071], [0, -.071]], 36)} | move(0,0,-0.002)`, LENSA],
    ['jendela', satu([kotak(.026, .003, .012, 0, -.0215, .0715, .001), kotak(.013, .003, .009, .054, -.0265, .0525, .001), kotak(.013, .003, .009, -.054, -.0265, .0525, .001), kotak(.016, .003, .011, 0, .0212, .0715, .001)]), LENSA],
    ['bingkai_jendela', satu([kotak(.031, .004, .0165, 0, -.0202, .0715, .001), kotak(.0175, .003, .013, .054, -.0258, .0525, .001), kotak(.0175, .003, .013, -.054, -.0258, .0525, .001), kotak(.021, .004, .0155, 0, .0198, .0715, .001)]), HITAM, { dasar: 'logam', aus: .25 }],
    ['kenop', satu([[.060, .0132, .012], [-.062, .0118, .010]].map(([x, r, t]) => `${bubut([[0, 0], [r, 0], [r, t - .0015], [r - .0015, t], [0, t]], 32)} | cut(${satu(lingkar(18, u => tabung(.0010, .05, (r + .0002) * Math.cos(u), (r + .0002) * Math.sin(u), 0, 'z', 8)))}) | move${P(x, 0, .0630)}`)) + ` | add(${tabung(.0065, .010, -.040, -.008, .067, 'z', 20)}) | add(${tabung(.0042, .005, -.040, -.008, .0735, 'z', 18)}) | add(${kotak(.022, .0055, .003, .050, .011, .0765, .001, [0, 0, 24])})`, BAJA],
    ['sepatu_kilat', kotak(.022, .020, .0035, 0, .002, .0815, .0008) + ` | cut(${kotak(.0165, .03, .003, 0, .004, .0832)})`, BAJA],
    ['tali_kait', satu([-1, 1].map(s => cincin(.0072, .0018, s * .0915, 0, .033, [90, 0, 0], 18) + ` | add(${tabung(.0035, .008, s * .086, 0, .040, 'x', 14)})`)), BAJA]
  ],
  // bor gigi: gagang ramping, leher menekuk, mata bor kecil, selang
  'bor-gigi': () => { const SL = halus([[0, 0, -.095], [0, .003, -.13], [.006, .020, -.175], [.014, .040, -.215], [.020, .05, -.25]], 6); return [
    ['gagang', bubut([[0, -.082], [.0105, -.082], [.0125, -.078], [.0128, -.060], [.0155, -.052], [.0165, -.045], [.0165, .028], [.0150, .040], [.0118, .066], [.0105, .080], [.0112, .083], [.0112, .089], [.0090, .092], [0, .092]], 32) + ` | cut(${satu(Array.from({ length: 13 }, (_, i) => cincin(.0171, .0014, 0, 0, -.038 + i * .005, null, 32)))})`, BAJA],
    ['gelang', satu([[-.056, .0152], [.036, .0160]].map(([z, r]) => cincin(r, .0018, 0, 0, z, null, 30))), KUNING],
    ['leher', pipa(halus([[0, 0, .088], [0, -.001, .105], [0, -.007, .122], [0, -.020, .139], [0, -.036, .151]], 5), .0076), BAJA],
    ['kepala', `${bubutY([[0, .015], [.0100, .015], [.0128, .012], [.0128, -.008], [.0112, -.013], [.0068, -.017], [0, -.017]], 28)} | rot(-55,0,0) | move(0,-0.042,0.153)`, BAJA],
    ['mata_bor', `cyl(0.0022,0.024,segs=12,axis=y) | move(0,-0.026,0) | add(sphere(0.0056,segs=18) | cut(${satu(lingkar(6, t => tabung(.0014, .03, .0058 * Math.cos(t), 0, .0058 * Math.sin(t), 'y', 8)))}) | move(0,-0.039,0)) | rot(-55,0,0) | move(0,-0.042,0.153)`, KUNING],
    ['selang', pipa(SL, .0062), KARET],
    ['pelindung_selang', `${bubut([[0, -.112], [.0072, -.112], [.0105, -.090], [.0118, -.080], [0, -.080]], 24)} | cut(${satu([-.106, -.100, -.094].map(z => cincin(.0105, .0014, 0, 0, z, null, 24)))})`, KARET]
  ]; },
  'kaca-mulut': () => [
    ['gagang', bubut([[0, -.092], [.0062, -.092], [.0092, -.088], [.0105, -.080], [.0105, -.066], [.0088, -.060], [.0112, -.052], [.0115, -.045], [.0115, .020], [.0098, .032], [.0062, .058], [.0044, .080], [.0036, .118], [0, .118]], 28) + ` | cut(${satu(Array.from({ length: 12 }, (_, i) => cincin(.0121, .0013, 0, 0, -.042 + i * .0052, null, 28)))})`, BAJA],
    ['leher', pipa(halus([[0, 0, .110], [0, .001, .128], [0, .004, .142], [0, .0035, .156], [0, -.002, .163]], 5), .0036), BAJA],
    ['bingkai', `${bubutY([[0, .0045], [.024, .0040], [.0292, .0015], [.0300, -.0015], [.0292, -.0042], [.0262, -.0042], [.0255, -.0020], [0, -.0020]], 40)} | rot(-38,0,0) | move(0,-0.010,0.166)`, BAJA],
    ['cermin', `${bubutY([[0, -.0032], [.0258, -.0032], [.0258, -.0010], [0, -.0010]], 40)} | rot(-38,0,0) | move(0,-0.010,0.166)`, CERMIN]
  ],
  // bendera polos dua warna netral, bukan bendera negara mana pun; kain ke +x, bergelombang
  'bendera-polos': () => [
    ['tiang', tabung(.0140, 1.86, 0, 0, -.07), BAJA, { arah: 'z' }],
    ['sambungan', satu([-.32, .28].map(z => bubut([[0, z - .022], [.0152, z - .022], [.0168, z - .018], [.0168, z + .018], [.0152, z + .022], [0, z + .022]], 26))), BAJA_TUA],
    ['puncak', bubut([[0, .852], [.0175, .852], [.0195, .858], [.0165, .864], [.0205, .870], [.0262, .884], [.0250, .898], [.0160, .910], [.0055, .916], [.0040, .921], [0, .923]], 28), EMAS],
    ['ujung', bubut([[0, -1.052], [.0025, -1.048], [.0140, -1.008], [.0172, -1.004], [.0172, -.988], [.0150, -.984], [0, -.984]], 24), BESI, { karat: .4 }],
    ['palang', tabung(.0075, .555, .2775, 0, .82, 'x', 18) + ` | add(${bulat(.0105, .0105, .0105, .557, 0, .82, 16)}) | add(${kotak(.03, .032, .024, 0, 0, .82, .005)})`, BAJA],
    ['kain', lembar(busur(13, v => busur(40, u => [.016 + u * .532 - .012 * Math.sin(v * Math.PI) * u, (.007 + .020 * u) * Math.sin(u * 10.5 + v * 1.6) * (.35 + .65 * v) + .006 * Math.sin(u * 23 + v * 5) * v, .818 - .345 * v - .010 * Math.sin(u * Math.PI) * v])), .0028), M('canvas', '#dfb23f', .9), { pola: 'belang', warna2: '#efe9da', garis: [[.6425, .0575]], benang: .0021 }],
    ['kelim', satu([pipa(busur(20, u => [.012 + u * .54, 0, .8195]), .0088), pipa(busur(10, v => [.0145, 0, .818 - .345 * v]), .0062)]), M('canvas', '#c99c30', .9)],
    ['ikat', satu([.74, .64, .54, .478].flatMap(z => [-.0032, .0032].map(d => cincin(.0162, .0030, 0, 0, z + d, null, 20)))), TALI, { r: .003 }]
  ],
  // layang-layang belah ketupat berekor; digenggam di tulang tengah, muka ke -y
  'layangan': () => { const T = [0, .3], B = [0, -.24], KI = [-.2, .1], KA = [.2, .1], kain = (a, b, c) => { const t = [a, b, c], m = [0, 1].map(j => (a[j] + b[j] + c[j]) / 3); return pelatXZ(t.map(p => p.map((v, j) => m[j] + (v - m[j]) * .985)), .0026); }, tepi = halus([[...T], [-.098, .203], [...KI], [-.103, -.066], [...B], [.103, -.066], [...KA], [.098, .203]].map(([x, z]) => [x, 0, z]), 1, true), EK = halus([[0, .003, -.238], [.022, .0, -.285], [.006, .0, -.33], [-.022, .0, -.375], [-.004, .0, -.42], [.018, 0, -.455], [0, 0, -.5]], 6), ikat = (x, z, a) => satu([-1, 1].map(s => `${pelatXZ(halus([[s * .003, 0], [s * .020, .014], [s * .034, .0145], [s * .031, 0], [s * .034, -.0145], [s * .020, -.014]], 3, true), .0042)}`)) + ` | add(${bulat(.0052, .0052, .0062, 0, 0, 0, 12)}) | rot(0,${a},0) | move${P(x, 0, z)}`; return [
    ['kain_atas', kain(T, KI, [0, .1]), MERAH, { pola: 'kain', benang: .002 }],
    ['kain_atas2', kain(T, KA, [0, .1]), KUNING_CAT, { pola: 'kain', benang: .002 }],
    ['kain_bawah', kain(KI, [0, .1], B), KUNING_CAT, { pola: 'kain', benang: .002 }],
    ['kain_bawah2', kain(KA, [0, .1], B), NILA, { pola: 'kain', benang: .002 }],
    ['tepi', pipa([...tepi, tepi[0]], .0030), M('canvas', '#e9dcc0', .9)],
    ['jahitan', satu([pipa([[0, -.0008, .297], [0, -.0008, -.237]], .0024), pipa([[-.197, -.0008, .1], [.197, -.0008, .1]], .0024)]), M('canvas', '#e9dcc0', .9)],
    ['tulang', pipa([[0, .0065, .305], [0, .0072, -.245]], .0058) + ` | add(${pipa(halus([[-.203, .004, .1], [0, .013, .1], [.203, .004, .1]], 6), .0048)})`, BAMBU, { skala: .4 }],
    ['ikat_silang', satu([[40, 0], [-40, .003]].map(([a, d]) => `torus(0.0098,0.0020,segs=20) | rot(${90 + a},0,0) | rot(0,0,90) | move${P(0, .0095 + d, .1)}`)), TALI, { r: .002 }],
    ['ekor', pipa(EK, .0034), TALI, { r: .0034, jalur: [EK] }],
    ['pita_merah', ikat(.0215, -.292, 25), MERAH, { pola: 'kain', benang: .002 }],
    ['pita_biru', ikat(-.0215, -.372, -20), NILA, { pola: 'kain', benang: .002 }],
    ['pita_kuning', ikat(.0175, -.452, 20), KUNING_CAT, { pola: 'kain', benang: .002 }]
  ]; },
  // bola kulit 32 panel klasik diameter 22 cm (tanpa merek); jahitan ada di tekstur
  'bola': () => [['kulit', 'icosphere(0.110,subdiv=4)', PUTIH, { pola: 'bola' }]],
  // boneka beruang kain; dipeluk satu tangan di pinggang bonekanya
  'boneka': () => { const BL = { pola: 'bulu' }, COK = M('canvas', '#8d5a33', .95); return [
    ['badan', loftZ(halus([[-.074, .012, .012, 0], [-.066, .036, .033, 0], [-.040, .050, .046, -.002], [-.008, .051, .047, -.002], [.026, .043, .040, 0], [.050, .032, .030, 0], [.062, .022, .022, 0]], 4).map(([z, a, b, y]) => [z, oval(a, b, 30).map(([p, q]) => [p, q + y])]), 40), COK, BL],
    ['kepala', bulat(.058, .053, .052, 0, -.004, .102, 40) + ` | add(${bulat(.040, .022, .030, 0, -.030, .088, 28)})`, COK, BL],
    ['telinga', satu([-1, 1].map(s => `${bulat(.0225, .0115, .0225, s * .0435, 0, .146, 24)} | cut(${bulat(.0135, .008, .0135, s * .0445, -.0125, .147, 20)})`)), COK, BL],
    ['dalam_telinga', satu([-1, 1].map(s => bulat(.0128, .0055, .0128, s * .0445, -.0062, .147, 20))), M('canvas', '#e6cfa6', .95), BL],
    ['lengan', satu([-1, 1].map(s => `${loftZ(halus([[-.052, .008, .008], [-.046, .0195, .020], [-.028, .0225, .0235], [.0, .0205, .0215], [.028, .018, .0185], [.046, .011, .011]], 4).map(([z, a, b]) => [z, oval(a, b, 24)]), 32)} | rot(8,${s * 38},0) | move${P(s * -.0625, -.012, .022)}`)), COK, BL],
    ['kaki', satu([-1, 1].map(s => bulat(.0265, .036, .040, s * .031, -.010, -.080, 28) + ` | add(${bulat(.024, .030, .026, s * .033, -.032, -.106, 24)})`)), COK, BL],
    ['telapak', satu([-1, 1].map(s => bulat(.0165, .0065, .0165, s * .0335, -.0585, -.106, 22))), M('canvas', '#e6cfa6', .95), BL],
    ['moncong', bulat(.0265, .021, .0205, 0, -.0475, .089, 30), M('canvas', '#e6cfa6', .95), BL],
    ['hidung', bulat(.0098, .0062, .0070, 0, -.0668, .0975, 20), M('rubber', '#17130f', .25), { pola: 'polos' }],
    ['mata', satu([-1, 1].map(s => bulat(.0068, .0048, .0072, s * .0225, -.0505, .1135, 18))), M('rubber', '#120d0a', .12), { pola: 'polos' }],
    ['sulam', satu([pipa([[0, -.0688, .0915], [0, -.0685, .0835]], .0011), ...[-1, 1].map(s => pipa(halus([[0, -.0685, .0835], [s * .006, -.0672, .0795], [s * .0125, -.0635, .0815]], 4), .0011)), pipa(halus([[0, -.0485, -.030], [0, -.0505, -.008], [0, -.0455, .020], [0, -.0355, .044]], 4), .0011), ...[-.024, -.012, 0, .012, .024].map(z => pipa([[-.0045, -.0492 + .15 * Math.max(0, z), z], [.0045, -.0492 + .15 * Math.max(0, z), z + .001]], .0009))]), M('canvas', '#3a2415', .9), { pola: 'polos' }],
    ['pita', satu([-1, 1].map(s => `${loftX([[.003, .0045, .0055], [.014, .0072, .0125], [.026, .0078, .0165], [.032, .0045, .0135]].map(([x, a, b]) => [x, oval(a, b, 20)]), 24)} | scale(${s},1,1) | rot(0,${s * -8},0) | move(0,-0.040,0.055)`)) + ` | add(${bulat(.0078, .0078, .0088, 0, -.0425, .055, 18)}) | add(${satu([-1, 1].map(s => lembar(busur(6, u => [-.006, .006].map(x => [s * (.004 + .014 * u) + x * (.7 + .5 * u), -.043 - .003 * Math.sin(u * 5), .052 - .036 * u])), .0022)))}) | add(${cincin(.030, .0052, 0, 0, .056, null, 30)})`, M('canvas', '#b8322d', .7), { benang: .0016 }]
  ]; },
  'lolipop': () => [
    ['batang', tabung(.0072, .235, 0, 0, .0125, 'z', 22), M('paper', '#f4efe2', .7), { tua: .1 }],
    ['permen', `${bubutY([[0, .0125], [.044, .0120], [.0535, .0095], [.0580, .0040], [.0580, -.0040], [.0535, -.0095], [.044, -.0120], [0, -.0125]], 56)} | move(0,0,0.175)`, MERAH, { pola: 'permen', warna2: '#f6efe4', lengan: 3 }],
    ['pita', satu([-1, 1].map(s => `${loftX([[.002, .004, .005], [.012, .0066, .0115], [.024, .0072, .0155], [.031, .004, .0125]].map(([x, a, b]) => [x, oval(a, b, 20)]), 24)} | scale(${s},1,1) | rot(0,${s * -10},0) | move(0,-0.004,0.105)`)) + ` | add(${bulat(.0082, .0098, .0088, 0, -.002, .105, 18)}) | add(${satu([-1, 1].map(s => lembar(busur(7, u => [-.0055, .0055].map(x => [s * (.004 + .017 * u) + x * (.7 + .5 * u), -.0085 - .003 * Math.sin(u * 5), .101 - .044 * u])), .0020)))})`, NILA, { pola: 'kain', benang: .0016 }]
  ],
  // tas belanja anyam; digenggam di puncak dua tali
  'tas-belanja': () => { const LT = halus([[-.440, .058, .118], [-.432, .064, .130], [-.40, .070, .142], [-.32, .0715, .151], [-.25, .069, .157], [-.195, .066, .161]], 3), TL = s => busur(22, u => [s * (.0655 - .054 * Math.sin(u * Math.PI)), -.09 * Math.cos(u * Math.PI), -.235 + .235 * Math.pow(Math.sin(u * Math.PI), .72)]), OV = [...oval(.066, .161, 44), [.066, 0]].map(([x, y]) => [x, y, -.197]); return [
    ['badan', `${loftZ(LT.map(([z, a, b]) => [z, oval(a, b, 44)]), 56)} | cut(${loftZ([[-.424, .056, .120], [-.32, .0645, .144], [-.18, .0600, .155]].map(([z, a, b]) => [z, oval(a, b, 44)]), 56)})`, M('rope', '#dcc899', .95), { pola: 'belang', dasar_pola: 'anyam', jari: 44, bilah: .0115, dalam: .0022, warna2: '#b23a30', garis: [[-.397, .0115], [-.328, .0115], [-.259, .0115]] }],
    ['bibir', pipa(OV, .0078), KULIT, { arah: 'y' }],
    ['tali', satu([-1, 1].map(s => pipa(TL(s), .0092))), KULIT],
    ['tambalan', satu([-1, 1].flatMap(s => [-1, 1].map(t => kotak(.0050, .026, .046, s * .0665, t * .0905, -.246, .0018)))) + ` | add(${satu([-1, 1].flatMap(s => [-1, 1].flatMap(t => [-.232, -.260].map(z => tabung(.0036, .006, s * .0690, t * .0905, z, 'x', 14)))))})`, KULIT_TUA],
    ['isi_roti', `${loftZ(halus([[-.33, .024, .026], [-.22, .030, .032], [-.13, .0305, .0325], [-.075, .024, .025], [-.056, .010, .011]], 4).map(([z, a, b]) => [z, oval(a, b, 28)]), 36)} | rot(12,0,0) | move(0.010,0.030,0)`, KAYU_MUDA, { pola: 'roti' }],
    ...[0, 1, 2, 3, 4, 5, 6].map(i => ['isi_daun' + i, `${lembar(busur(12, u => [-1, -.4, .4, 1].map(v => [v * .030 * Math.sin(Math.PI * (.12 + .76 * u)) ** .7, -.012 * Math.sin(u * 3 + v * .6) - .006 * v * v + .0014 * Math.sin(u * 8 + v * 4), .098 * u])), .0022)} | rot(${f(-14 - acak(i) * 20)},0,${f(i * 51)}) | move${P(.004 + .010 * Math.cos(i), -.078 + .012 * Math.sin(i), -.215)}`, DAUN, { pola: 'daun' }]),
    ['isi_buah', satu([[-.022, -.004, -.186], [.027, -.018, -.184], [-.030, -.122, -.196]].map(p => bulat(.031, .031, .028, ...p, 26))), MERAH, { pola: 'buah', r: .031, pusat: [[-.022, -.004, -.186], [.027, -.018, -.184], [-.030, -.122, -.196]], tangkai: '#4d7a33' }]
  ]; },
  // tongkat komando pendek perwira
  'tongkat-komando': () => [
    ['batang', bubut([[0, -.18], [.0122, -.18], [.0132, 0], [.0112, .285], [0, .285]], 28), KAYU_TUA, { arah: 'z', skala: .4 }],
    ['kepala', bubut([[0, -.236], [.006, -.235], [.0170, -.226], [.0212, -.213], [.0195, -.200], [.0135, -.192], [.0175, -.187], [.0175, -.181], [.0150, -.178], [.0150, -.162], [.0168, -.159], [.0150, -.155], [0, -.155]], 30), KUNING],
    ['ujung', bubut([[0, .262], [.0128, .262], [.0142, .266], [.0128, .270], [.0128, .296], [.0142, .300], [.0128, .304], [.0098, .326], [.0062, .336], [0, .338]], 28), KUNING],
    ['lilitan', bubut([[0, -.066], [.0148, -.066], [.0152, -.06], [.0152, .058], [.0148, .064], [0, .064]], 28), KULIT],
    ['tali', pipa(Array.from({ length: 150 }, (_, i) => { const u = i / 149, t = u * 10 * 2 * Math.PI; return [.0154 * Math.cos(t), .0154 * Math.sin(t), -.062 + .122 * u]; }), .0019), KULIT_TUA],
    ['gelang', satu([-.068, .066].map(z => cincin(.0142, .0024, 0, 0, z, null, 26))), KUNING]
  ],
  // cangkul: gagang 1,05 m, mata besi melengkung ke -y
  'cangkul': () => { const muka = (u, x) => [x, -.036 - .238 * u, .624 - .006 - .058 * u - .060 * u * u - .006 * (x / .09) ** 2]; return [
    ['gagang', loftZ(busur(24, u => { const z = -.38 + 1.045 * u, r = .0163 + .0022 * u ** 3 + .0012 * (1 - u) ** 6; return [z, oval(r, r * 1.05, 22).map(([x, y]) => [x + .003 * Math.sin(z * 6), y - .004 * Math.sin((z + .38) * 3)])]; }), 26), KAYU_MUDA, { arah: 'z', skala: .8, kontras: .8 }],
    ['pasak', `${bubut([[0, .584], [.0255, .584], [.0275, .589], [.0275, .652], [.0255, .657], [0, .657]], 28)} | cut(cyl(0.0188,0.2,segs=24) | move(0,0,0.62)) | add(${loftY([[-.018, segiEnamTumpul(.022, .030, .5, 4).map(([x, z]) => [x, z + .622])], [-.050, segiEnamTumpul(.030, .012, .5, 4).map(([x, z]) => [x, z + .616])], [-.085, segiEnamTumpul(.018, .006, .5, 4).map(([x, z]) => [x, z + .606])]], 28)})`, BESI, { karat: .55 }],
    ['mata', lembar(busur(12, v => busur(16, u => muka(u * .86, (v - .5) * .182 * (.70 + .42 * Math.sin(Math.min(1, u * 1.25) * Math.PI / 2)) * (1 + 0 * u)))), .0068), BESI, { karat: .7, arah: 'y' }],
    ['tepi', lembar(busur(12, v => busur(4, u => muka(.85 + u * .165 - .020 * (2 * v - 1) ** 2, (v - .5) * .182 * 1.115))), .0050), BAJA, { arah: 'x' }],
    ['baji', kotak(.006, .026, .012, 0, 0, .664, .0015), KAYU_TUA]
  ]; },
  // seikat padi menguning: malai merunduk berbulir
  'ikat-padi': () => { const N = 15, ML = lingkar(N, (t, i) => { const r = i % 3 ? .017 : .009, R = (i % 3 ? .060 : .030) + .012 * acak(i), h = .20 + .045 * acak(i, 1) + (i % 3 ? 0 : .045), a = t + (acak(i, 2) - .5) * .4, c = Math.cos(a), s = Math.sin(a), L = .070 + .02 * acak(i, 3); return { batang: halus([[r * 1.25 * c, r * 1.25 * s, -.18 + .012 * acak(i, 4)], [r * .85 * c, r * .85 * s, 0], [r * 1.1 * c, r * 1.1 * s, .06], [(r + R) * .6 * c, (r + R) * .6 * s, .15], [R * c, R * s, h]], 4), malai: halus([[R * c, R * s, h], [(R + L * .42) * c, (R + L * .42) * s, h + .030], [(R + L * .85) * c, (R + L * .85) * s, h + .008], [(R + L * 1.08) * c, (R + L * 1.08) * s, h - .042], [(R + L * 1.12) * c, (R + L * 1.12) * s, h - .085]], 4) }; }); return [
    ['batang', satu(ML.map(m => loftZ(m.batang.map((p, i) => [p[2], lingkar(8, t => { const r = .0050 - .0029 * i / (m.batang.length - 1); return [p[0] + r * Math.cos(t), p[1] + r * Math.sin(t)]; })]), 8))), M('wood', '#c4a052', .8), { arah: 'z', skala: .25 }],
    ['tangkai', satu(ML.map(m => pipa(m.malai.filter((_, i) => i % 2 === 0), .0019))), M('wood', '#c4a052', .8), { pola: 'polos' }],
    ...ML.map((m, i) => ['bulir' + i, `[${m.malai.slice(2).flatMap((p, j, A) => { const q = A[Math.min(A.length - 1, j + 1)], o = A[Math.max(0, j - 1)], d = q.map((v, k) => v - o[k]), l = Math.hypot(...d), az = Math.atan2(d[1], d[0]) * 180 / Math.PI, ti = Math.acos(d[2] / l) * 180 / Math.PI; return (j === A.length - 1 ? [0] : [0, 1]).map(k => { const ph = j * 137.5 + k * 180, g = 1.22 * (1 - .25 * j / A.length); return `icosphere(1.08,subdiv=0) | scale(${f(.0046 * g)},${f(.0046 * g)},${f(.0102 * g)}) | rot(0,24,0) | move(${f(.0058 * g)},0,0) | rot(0,0,${f(ph)}) | rot(0,${f(ti)},${f(az)}) | move${P(...p)}`; }); }).join(', ')}]`, M('paint', '#d9ac3c', .7), { pola: 'gabah', halus: 70 }]),
    ['ikatan', pipa(Array.from({ length: 66 }, (_, i) => { const t = i / 65 * 3 * 2 * Math.PI; return [.0245 * Math.cos(t), .0245 * Math.sin(t), .044 + .030 * i / 65]; }), .0046), ANYAM_TUA, { r: .0046, jalur: [Array.from({ length: 66 }, (_, i) => { const t = i / 65 * 3 * 2 * Math.PI; return [.0245 * Math.cos(t), .0245 * Math.sin(t), .044 + .030 * i / 65]; })] }],
    ['daun', satu([[.6, .10, .20], [2.4, .12, .17], [3.7, .09, .21], [5.3, .11, .15]].map(([t, R, h], i) => { const c = Math.cos(t), s = Math.sin(t), J = halus([[.018 * c, .018 * s, .05], [.036 * c, .036 * s, .13], [R * .75 * c, R * .75 * s, h], [(R + .035) * c, (R + .035) * s, h - .02], [(R + .06) * c, (R + .06) * s, h - .07]], 4); return lembar(J.map((p, k) => { const w = .0095 * Math.sin(Math.PI * Math.min(1, .25 + k / (J.length - 1) * .64)); return [-1, 0, 1].map(v => [p[0] - s * w * v, p[1] + c * w * v, p[2] + .75 * w * Math.abs(v)]); }), .0014); })), M('paint', '#8c9a45', .8), { pola: 'daun' }]
  ]; },
  'palu': () => [
    ['gagang', loftZ(halus([[-.132, .0135, .0175], [-.126, .0160, .0205], [-.095, .0168, .0228], [-.04, .0150, .0200], [0, .0145, .0190], [.06, .0132, .0172], [.12, .0118, .0155], [.17, .0122, .0165], [.216, .0125, .0170]], 3).map(([z, a, b]) => [z, oval(a, b, 28)]), 36), KAYU, { arah: 'z', skala: .4 }],
    ['kepala', `${loftY([[.030, segiEnamTumpul(.0205, .0235, .35, 4)], [.026, segiEnamTumpul(.0215, .0245, .35, 4)], [-.028, segiEnamTumpul(.0215, .0245, .35, 4)], [-.036, segiEnamTumpul(.0180, .0190, .95, 4)], [-.052, segiEnamTumpul(.0175, .0180, 1, 4)], [-.060, segiEnamTumpul(.0235, .0235, 1, 4)], [-.066, segiEnamTumpul(.0262, .0262, 1, 4)], [-.092, segiEnamTumpul(.0262, .0262, 1, 4)], [-.097, segiEnamTumpul(.0238, .0238, 1, 4)]], 48)} | move(0,0,0.193)`, BAJA_TUA, { arah: 'y' }],
    ['baji', `${loftY([[.094, segiEnamTumpul(.0205, .0026, .8, 4).map(([x, z]) => [x, z - .002])], [.088, segiEnamTumpul(.0212, .0045, .6, 4).map(([x, z]) => [x, z - .002])], [.050, segiEnamTumpul(.0205, .0170, .4, 4)], [.028, segiEnamTumpul(.0205, .0235, .35, 4)]], 40)} | move(0,0,0.193)`, BAJA_TUA, { arah: 'y' }],
    ['kunci', kotak(.0045, .024, .006, 0, 0, .2175, .001) + ` | add(${kotak(.018, .004, .005, 0, 0, .2175, .001)})`, BAJA]
  ],
  // joran pancing + penggulung; ujung melentur
  'pancing': () => { const JR = [[0, 0, .08], [0, 0, .5], [0, -.012, .86], [0, -.04, 1.1], [0, -.085, 1.28]], CC = [[0, .30, .0125, 0], [0, .62, .0105, -.003], [0, .90, .009, -.0155], [0, 1.12, .0075, -.045], [0, 1.262, .006, -.080]]; return [
    ['joran', satu([[[[0, 0, .08], [0, 0, .5]], .0092], [[[0, 0, .49], [0, -.005, .7], [0, -.012, .86]], .0068], [halus([[0, -.0115, .85], [0, -.022, .98], [0, -.04, 1.1], [0, -.062, 1.2], [0, -.085, 1.28]], 3), .0043]].map(([a, r]) => pipa(a, r))), BAMBU, { arah: 'z', skala: .6, kontras: .6 }],
    ['ruas', satu([[.0, .17, .0102], [0, .27, .0102], [0, .38, .0102], [0, .5, .0102], [-.0045, .66, .0078], [-.012, .86, .0078], [-.040, 1.1, .0052]].map(([y, z, r]) => cincin(r - .001, .0018, 0, y, z, null, 18))), KULIT_TUA, { pola: 'polos' }],
    ['gagang', bubut([[0, -.24], [.0145, -.240], [.0195, -.236], [.0208, -.225], [.0212, -.185], [.0182, -.150], [.0160, -.132], [0, -.132]], 28) + ` | add(${bubut([[0, -.07], [.0158, -.07], [.0172, -.058], [.0178, 0], [.0172, .052], [.0150, .072], [.0115, .098], [0, .098]], 28)})`, M('cork', '#c08f58', .85), { pola: 'gabus' }],
    ['dudukan', tabung(.0145, .08, 0, 0, -.1, 'z', 24) + ` | add(${satu([-.137, -.066].map(z => cincin(.0148, .0032, 0, 0, z, null, 26)))}) | add(${bubut([[0, -.252], [.0125, -.251], [.0165, -.245], [.0175, -.238], [0, -.236]], 24)})`, KUNING],
    ['penggulung', `cyl(0.0355,0.004,segs=40,axis=x) | move(-0.0145,0,0) | add(cyl(0.0355,0.004,segs=40,axis=x) | move(0.0145,0,0)) | cut(${satu([-1, 1].flatMap(s => lingkar(8, t => tabung(.0052, .02, s * .0145, .0235 * Math.cos(t), .0235 * Math.sin(t), 'x', 14))))}) | add(cyl(0.0345,0.0045,segs=40,axis=x) | cut(cyl(0.0315,0.03,segs=40,axis=x))) | move(0,-0.055,0.125) | add(${kotak(.010, .030, .012, 0, -.018, .125, .002)}) | add(${kotak(.013, .008, .05, 0, -.0115, .125, .002)})`, BESI],
    ['senar_gulung', 'cyl(0.0245,0.0265,segs=32,axis=x) | move(0,-0.055,0.125)', M('rope', '#d8d2be', .6), { arah: 'x', r: .004 }],
    ['engkol', `${tabung(.0055, .012, .020, -.055, .125, 'x', 18)} | add(${pipa([[.0235, -.055, .125], [.0235, -.086, .144]], .0032)}) | add(${tabung(.0030, .016, .031, -.086, .144, 'x', 12)})`, KUNING],
    ['kenop_engkol', bulat(.0095, .0075, .0075, .0425, -.086, .144, 18), KAYU_TUA, { pola: 'kayu', skala: .3 }],
    ['cincin_senar', satu(CC.map(([x, z, r, y]) => cincin(r, .0016, x, y - r - .003, z, null, 20) + ` | add(${cincin(.0068 + r * .12, .0022, 0, y, z, null, 16)})`)), BAJA],
    ['senar', pipa(halus([[0, -.056, .150], [0, -.0155, .30], [0, -.0165, .62], [0, -.027, .90], [0, -.055, 1.12], [0, -.088, 1.262], [0, -.0965, 1.24], [0, -.099, 1.1], [0, -.1, .93]], 4), .0012), M('paper', '#efeadb', .5), { pola: 'polos' }],
    ['pelampung', bubut([[0, .872], [.0030, .873], [.0035, .884], [.0145, .892], [.0162, .901], [0, .901]], 24) + ' | move(0,-0.1,0)', PUTIH],
    ['pelampung_atas', bubut([[0, .901], [.0162, .901], [.0140, .912], [.0060, .922], [.0030, .925], [.0025, .940], [0, .941]], 24) + ' | move(0,-0.1,0)', MERAH]
  ]; },
  // bambu runcing: batang beruas (buku menonjol, ruas sedikit cekung), ujung dipotong miring sampai rongganya kelihatan; berdiri setinggi kepala
  'bambu-runcing': () => { const RUAS = [-1.04, -.86, -.60, -.34, -.10, .15, .40, .64], R = z => .0172 + .0009 * Math.min(1, (z + 1.04) / .5) - .0016 * Math.max(0, z / .86);
    const prof = RUAS.flatMap((z, i) => { const n = RUAS[i + 1] ?? .90, r = R(z); return [[r + (i ? .0021 : 0), z], [r + (i ? .0012 : .0004), z + .006], [r - .0004, z + .022], [r - .0008, (z + n) / 2], ...(RUAS[i + 1] ? [[r - .0003, n - .020], [r + .0014, n - .007], [r + .0004, n - .002]] : [[r - .0010, n]])]; });
    const potong = `box(0.12,0.12,0.6) | move(0,-0.06,0.3) | rot(-8.1,0,0) | move(0,-0.0185,0.655)`;   // bidang potong miring: dari depan di z .655 ke punggung di pucuk
    return [
      ['batang', `${bubut([[0, -1.04], ...prof, [0, .90]], 32)} | cut(${tabung(.0118, .30, 0, 0, .85, 'z', 24)}) | cut(${potong})`, BAMBU, { arah: 'z', skala: .5, kontras: .55 }],
      ['ruas', satu(RUAS.slice(1, 7).map(z => cincin(R(z) + .0010, .0011, 0, 0, z - .001, null, 32))), KAYU_TUA, { pola: 'polos' }],
      ['tunas', satu([[-.60, 1], [-.10, 3.6], [.40, 5.2]].map(([z, t]) => `${bulat(.0042, .0030, .0095, 0, 0, 0, 14)} | rot(-14,0,${f(t * 180 / Math.PI)}) | move${P(-.0178 * Math.sin(t), .0178 * Math.cos(t), z + .008)}`)), BAMBU, { arah: 'z', skala: .2 }],
      ['lilitan', pipa(Array.from({ length: 150 }, (_, i) => { const u = i / 149, t = u * 13 * 2 * Math.PI, r = .0193; return [r * Math.cos(t), r * Math.sin(t), -.058 + .116 * u]; }), .0040), TALI, { r: .0040, jalur: [Array.from({ length: 150 }, (_, i) => { const u = i / 149, t = u * 13 * 2 * Math.PI, r = .0193; return [r * Math.cos(t), r * Math.sin(t), -.058 + .116 * u]; })] }]
    ]; },
  // tombak: gagang kayu, mata besi bentuk daun berusuk tengah, selongsong berpaku, rumbai merah
  'tombak': () => { const daun = halus([[.775, .0085, .0062], [.80, .0150, .0060], [.835, .0275, .0056], [.875, .0315, .0050], [.92, .0255, .0042], [.965, .0140, .0032], [.995, .0045, .0020], [1.004, .0012, .0010]], 5);
    const N = 26, helai = Array.from({ length: N }, (_, i) => { const t = i * 2 * Math.PI / N + acak(i, 3) * .16, c = Math.cos(t), s = Math.sin(t), a = .0215 + .0025 * acak(i, 5), b = .030 + .009 * acak(i, 7), z = .548 + .030 * acak(i, 9); return pipa(halus([[.0185 * c, .0185 * s, .668], [a * c, a * s, .645], [.029 * c, .029 * s, .612], [b * c, b * s, z]], 3), .0033); });
    return [
      ['gagang', bubut([[0, -1.0], [.0150, -1.0], [.0160, -.6], [.0168, -.05], [.0165, .3], [.0152, .70], [0, .70]], 28), KAYU_TUA, { arah: 'z', skala: .8 }],
      ['selongsong', `${bubut([[0, .655], [.0185, .655], [.0200, .660], [.0200, .668], [.0180, .673], [.0168, .70], [.0140, .735], [.0120, .765], [.0135, .772], [.0135, .780], [.0100, .787], [0, .788]], 28)} | add(${tabung(.0028, .038, 0, 0, .690, 'x', 12)})`, BESI, { karat: .3 }],
      ['mata', loftZ(daun.map(([z, w, t]) => [z, belahKetupat(t, w, 0)]), 36) + ' | rot(0,0,90)', BAJA, { arah: 'z', halus: 20 }],
      ['rumbai', satu(helai), MERAH, { pola: 'kain', benang: .0016 }],
      ['ikat_rumbai', pipa(Array.from({ length: 60 }, (_, i) => { const u = i / 59, t = u * 4 * 2 * Math.PI; return [.0272 * Math.cos(t), .0272 * Math.sin(t), .634 + .020 * u]; }), .0021), TALI, { r: .0021 }],
      ['ujung', bubut([[0, -1.055], [.0060, -1.053], [.0135, -1.035], [.0185, -.995], [.0190, -.975], [.0175, -.970], [0, -.970]], 28), BESI, { karat: .4 }],
      ['lilitan', pipa(Array.from({ length: 200 }, (_, i) => { const u = i / 199, t = u * 18 * 2 * Math.PI; return [.0176 * Math.cos(t), .0176 * Math.sin(t), -.056 + .112 * u]; }), .0024), KULIT_TUA, { pola: 'kulit' }]
    ]; },
  'kuas-lukis': () => [
    ['gagang', bubut(halus([[.0030, -.131], [.0052, -.126], [.0078, -.09], [.0112, -.04], [.0128, .0], [.0118, .035], [.0092, .066]], 4).reduce((a, p) => [...a, p], [[0, -.132]]).concat([[0, .066]]), 28), M('paint', '#8a2f24', .3), { dasar: 'kayu', aus: .35 }],
    ['pangkal_gagang', bubut([[0, -.1335], [.0028, -.133], [.0056, -.126], [.0084, -.086], [0, -.086]], 24), KAYU_MUDA, { skala: .3 }],
    ['logam', bubut([[0, .058], [.0100, .058], [.0106, .062], [.0112, .070], [.0100, .073], [.0116, .077], [.0104, .081], [.0122, .086], [.0136, .106], [.0130, .108], [0, .108]], 32), BAJA],
    ['bulu', bubut(halus([[.0126, .104], [.0152, .116], [.0168, .130], [.0148, .150], [.0088, .170], [.0018, .184]], 4).reduce((a, p) => [...a, p], [[0, .104]]).concat([[0, .185]]), 36), M('canvas', '#5a3a20', .8), { pola: 'rambut', cat: '#2f66a8', batas: .140 }]
  ],
  // palet: bidang mendatar, ibu jari lewat lubang; pusat di lubang
  'palet': () => { const WC = [[.03, -.13, '#c5352c'], [-.03, -.2, '#e3b02e'], [-.12, -.205, '#2f66a8'], [-.18, -.12, '#4b8240'], [-.17, -.02, '#efe9dc'], [.030, -.065, '#7a3f22']]; return [
    ['papan', `extrude2d(${titik(halus([[.052, .042], [.066, -.02], [.066, -.09], [.02, -.21], [-.075, -.27], [-.175, -.235], [-.23, -.13], [-.225, -.03], [-.16, .045], [-.085, .045], [-.045, .058], [0, .070]], 6, true))}, z0=-0.0045, z1=0.0045) | cut(${bubut([[0, -.05], [.021, -.05], [.021, .05], [0, .05]], 30)} | scale(1,1.15,1)) | bevel(sharp,0.0018,segs=2)`, KAYU_MUDA, { arah: 'y', skala: .55, pola: 'palet', noda: [[-.07, -.105, .052, '#7fa3b8'], [-.105, -.075, .030, '#9db58a'], [-.045, -.135, .034, '#c98f6a'], [.03, -.13, .034, '#c5352c'], [-.12, -.205, .032, '#2f66a8'], [-.18, -.12, .032, '#4b8240']] }],
    ...WC.map(([x, y, w], i) => ['cat' + i, loftZ(halus([[.0035, 1, 0], [.0075, .96, 0], [.0105, .74, .06], [.0135, .46, .16], [.0170, .30, .10], [.0205, .12, .22], [.0225, .03, .34]], 3).map(([z, k, g]) => [z, lingkar(26, t => { const r = .026 * k * (1 + .10 * Math.sin(t * 3 + i * 2) + .05 * Math.sin(t * 5 + z * 300)); return [x + .010 * g * 2.4 * Math.cos(i * 2.1) + r * Math.cos(t), y + .010 * g * 2.4 * Math.sin(i * 2.1) + r * .92 * Math.sin(t)]; })]), 32), M('paint', w, .22), { pola: 'polos', halus: 60 }])
  ]; },
  // cangkir kaleng bergagang; gagang di +y, digenggam dari belakang
  'cangkir': () => [
    ['cangkir', `${bubut([[0, -.050], [.0425, -.050], [.0455, -.0485], [.0470, -.045], [.0470, .053], [.0430, .053], [.0430, -.042], [0, -.043]], 48)} | move(0,-0.064,0)`, PUTIH, { dasar: 'logam', aus: .45 }],
    ['bibir', cincin(.0452, .0036, 0, -.064, .0535, null, 48), NILA, { dasar: 'logam', aus: .55 }],
    ['kopi', tabung(.0432, .004, 0, -.064, .034, 'z', 40), M('leather', '#3a2012', .2), { pola: 'kopi' }],
    ['gagang', loftX([[-.0085, .92], [-.0065, 1], [.0065, 1], [.0085, .92]].map(([x, k]) => [x, (A => { const o = [], n = []; A.forEach((p, i) => { const q = A[Math.min(A.length - 1, i + 1)], r = A[Math.max(0, i - 1)], d = [q[0] - r[0], q[1] - r[1]], l = Math.hypot(...d), t = .0036 * k; o.push([p[0] - d[1] / l * t, p[1] + d[0] / l * t]); n.unshift([p[0] + d[1] / l * t, p[1] - d[0] / l * t]); }); return [...o, ...n]; })(halus([[-.0185, .038], [-.004, .0385], [.0075, .031], [.0105, .012], [.0095, -.010], [.003, -.026], [-.0185, -.034]], 5))]), 96), PUTIH, { dasar: 'logam', aus: .45 }]
  ],
  // tas kerja kulit; digenggam di gagang atas
  'tas-kerja': () => [
    ['badan', `box(0.115,0.4,0.278) | bevel(sharp,0.014,segs=4) | move(0,0,-0.176)`, KULIT],
    ['tutup', `box(0.1225,0.404,0.12) | bevel(sharp,0.014,segs=4) | move(0,0,-0.092)`, KULIT_TUA],
    ['kelim', satu([-1, 1].flatMap(s => [kotak(.0025, .378, .0045, s * .0612, 0, -.146, .0008), kotak(.0025, .372, .0045, s * .0573, 0, -.300, .0008)])), KULIT_TUA],
    ['jahitan', satu([-1, 1].flatMap(s => Array.from({ length: 27 }, (_, i) => kotak(.0014, .0085, .0016, s * .0616, -.182 + i * .014, -.139)))), KRIM, { pola: 'polos' }],
    ['sabuk', satu([-1, 1].map(s => `box(0.1295,0.030,0.19) | bevel(sharp,0.004,segs=2) | move${P(0, s * .115, -.125)}`)), M('leather', '#8f5a34', .65)],
    ['kunci', satu([-1, 1].flatMap(s => [-1, 1].map(t => `${kotak(.0055, .042, .032, t * .0665, s * .115, -.162, .002)} | cut(${kotak(.02, .024, .0085, t * .070, s * .115, -.155, .001)}) | add(${tabung(.0036, .005, t * .0685, s * .115, -.170, 'x', 16)})`))), KUNING],
    ['sudut', satu([-1, 1].map(s => `box(0.1195,0.036,0.036) | bevel(sharp,0.012,segs=3) | move${P(0, s * .1845, -.2985)}`)) + ` | add(${satu([-1, 1].flatMap(s => [-1, 1].map(t => bulat(.0025, .0042, .0042, t * .0598, s * .184, -.299, 14))))})`, KULIT_TUA],
    ['gagang', pipa(halus([[0, -.076, -.034], [0, -.072, -.012], [0, -.052, .001], [0, 0, .004], [0, .052, .001], [0, .072, -.012], [0, .076, -.034]], 6), .0132), KULIT_TUA],
    ['kait', satu([-1, 1].map(s => cincin(.0135, .0036, 0, s * .076, -.034, [90, 0, 0], 24) + ` | add(${kotak(.030, .026, .006, 0, s * .076, -.0325, .002)})`)), KUNING]
  ],
  // tas tangan nona: badan membulat berlipit, bingkai kuningan, gagang tunggal, kunci bola
  'tas-tangan': () => { const ST = halus([[-.300, .030, .094, 0], [-.294, .041, .108, .0004], [-.265, .0505, .1195, .0014], [-.225, .0500, .1205, .0022], [-.180, .0405, .1100, .0028], [-.148, .0290, .0965, .0030], [-.131, .0215, .0885, .0022]], 4), GG = busur(26, u => [0, -.0775 * Math.cos(u * Math.PI), -.120 + .1205 * Math.pow(Math.sin(u * Math.PI), .78)]); return [
    ['badan', loftZ(ST.map(([z, a, b, k]) => [z, lingkar(96, t => { const l = 1 + k * 11 * Math.cos(t * 24) * Math.min(1, Math.abs(Math.sin(t)) + .35 + 1); return [a * l * Math.cos(t), b * (1 + (l - 1) * .35) * Math.sin(t)]; })]), 96), M('leather', '#b3332c', .42), { halus: 60, butir: .0018 }],
    ['bingkai', `${loftZ([[-.1335, .0235, .0915], [-.1310, .0250, .0930], [-.1210, .0240, .0915], [-.1185, .0215, .0890]].map(([z, a, b]) => [z, oval(a, b, 44)]), 56)} | cut(${kotak(.0022, .3, .012, 0, 0, -.1155)})`, EMAS],
    ['kunci', satu([-1, 1].map(s => bulat(.0098, .0098, .0098, s * .0035, s * .0092, -.1075, 22) + ` | add(${tabung(.0036, .014, s * .003, s * .0092, -.116, 'z', 14)})`)), EMAS],
    ['gagang', pipa(GG, .0092), M('leather', '#2a2122', .5)],
    ['kait', satu([-1, 1].map(s => cincin(.0108, .0026, 0, s * .0775, -.121, [90, 0, 0], 22) + ` | add(${bubut([[0, -.103], [.0108, -.103], [.0118, -.100], [.0108, -.092], [0, -.092]], 22)} | move${P(0, s * .0765, 0)})`)), EMAS],
    ['kaki', satu([-1, 1].flatMap(s => [-1, 1].map(t => bulat(.0052, .0052, .0045, s * .018, t * .066, -.3005, 14)))), EMAS]
  ]; },
  // ember seng; digenggam di puncak gagang kawat
  'ember': () => { const R = z => .098 + (.138 - .098) * (z + .42) / .225; return [
    ['badan', `${bubut([[0, -.408], [.0965, -.408], [.0965, -.420], [.1005, -.420], [.1015, -.412], [R(-.376), -.376], [R(-.372) + .0036, -.3715], [R(-.367), -.367], [R(-.292), -.292], [R(-.287) + .0036, -.2865], [R(-.282), -.282], [R(-.270), -.270], [R(-.265) + .0036, -.2645], [R(-.260), -.260], [.1378, -.197], [.1345, -.197], [R(-.30) - .0035, -.30], [.0975, -.404], [0, -.404]], 56)}`, BAJA_TUA, { pola: 'seng' }],
    ['bibir', cincin(.1375, .0050, 0, 0, -.1965, null, 56), BAJA_TUA, { pola: 'seng' }],
    ['air', tabung(.1285, .004, 0, 0, -.236, 'z', 48), AIR],
    ['telinga', satu([-1, 1].map(s => `${loftY([[s * .1335, .016, .021], [s * .1440, .013, .018]].sort((a, b) => a[0] - b[0]).map(([y, a, b]) => [y, segiEnamTumpul(a, b, .6, 4).map(([x, z]) => [x, z - .207])]), 32)} | add(${satu([-1, 1].map(t => bulat(.0036, .0032, .0036, t * .0085, s * .1435, -.219, 12)))})`)), BESI, { karat: .35 }],
    ['gagang', pipa([[0, -.150, -.204], ...busur(26, u => [0, -.1485 * Math.cos(u * Math.PI), -.196 + .196 * Math.sin(u * Math.PI)]), [0, .150, -.204]], .0050), BESI, { karat: .35 }],
    ['kayu', bubutY([[0, -.047], [.0112, -.047], [.0135, -.043], [.0148, -.02], [.0148, .02], [.0135, .043], [.0112, .047], [0, .047]], 28), KAYU, { arah: 'y', skala: .35 }]
  ]; },
  // lentera minyak; digenggam di puncak gagang kawat
  'lentera': () => [
    ['alas', bubut([[0, -.360], [.0560, -.360], [.0625, -.357], [.0650, -.350], [.0650, -.342], [.0625, -.338], [.0640, -.333], [.0640, -.314], [.0600, -.307], [.0480, -.300], [.0400, -.297], [0, -.297]], 44), MERAH, { dasar: 'logam', aus: .5 }],
    ['pembakar', bubut([[0, -.299], [.0380, -.299], [.0390, -.294], [.0340, -.289], [.0200, -.284], [.0110, -.276], [0, -.276]], 36) + ` | cut(${satu(lingkar(14, t => tabung(.0020, .03, .0290 * Math.cos(t), .0290 * Math.sin(t), -.289, 'z', 8)))}) | add(${tabung(.0025, .040, .046, 0, -.297, 'x', 12)}) | add(${tabung(.0082, .0038, .067, 0, -.297, 'x', 20)})`, KUNING],
    ['kaca', `${bubut(halus([[.0350, -.293], [.0425, -.280], [.0495, -.255], [.0490, -.230], [.0415, -.205], [.0335, -.187]], 5).reduce((a, p) => [...a, p], [[0, -.293]]).concat([[0, -.187]]), 44)}`, KACA_BENING],
    ['api', loftZ(halus([[-.277, .0040], [-.267, .0092], [-.257, .0105], [-.243, .0068], [-.229, .0022], [-.223, .0004]], 4).map(([z, r], i) => [z, oval(r, r * .8, 18).map(([x, y]) => [x + .0014 * Math.sin(i * .5), y])]), 20), 'mat("skyglass", color=(1.0,0.72,0.30), roughness=0.5, metallic=0, emissive=(1.0,0.62,0.22), emissive_strength=2.2)'],
    ['tutup', `${bubut([[0, -.190], [.0400, -.190], [.0510, -.187], [.0525, -.182], [.0400, -.168], [.0290, -.160], [.0290, -.140], [.0385, -.136], [.0400, -.131], [.0240, -.116], [.0120, -.110], [.0105, -.104], [0, -.103]], 40)} | cut(${satu(lingkar(12, t => tabung(.0036, .02, .0290 * Math.cos(t), .0290 * Math.sin(t), -.150, Math.abs(Math.cos(t)) > .7 ? 'x' : 'y', 12)))})`, MERAH, { dasar: 'logam', aus: .5 }],
    ['rangka', satu([-1, 1].map(s => pipa(halus([[0, s * .057, -.330], [0, s * .071, -.312], [0, s * .0765, -.280], [0, s * .0765, -.225], [0, s * .068, -.185], [0, s * .040, -.166]], 5), .0062))), MERAH, { dasar: 'logam', aus: .5 }],
    ['kawat', satu([-.275, -.238, -.208].map((z, i) => cincin([.0515, .0535, .0475][i], .0019, 0, 0, z, null, 40))) + ` | add(${satu([.8, 2.35, 3.93, 5.5].map(t => pipa(halus([[.040, -.296], [.0525, -.275], [.0545, -.24], [.0485, -.207], [.042, -.188]], 4).map(([r, z]) => [r * Math.cos(t), r * Math.sin(t), z]), .0017)))})`, BAJA_TUA],
    ['tutup_minyak', `${bubut([[0, 0], [.0105, 0], [.0110, .002], [.0105, .0085], [.0090, .0100], [0, .0100]], 24)} | cut(${satu(lingkar(12, t => tabung(.0009, .03, .0111 * Math.cos(t), .0111 * Math.sin(t), 0, 'z', 8)))}) | move(-0.040,-0.028,-0.3065)`, KUNING],
    ['gagang', pipa(busur(28, u => [0, -.0865 * Math.cos(u * Math.PI), -.232 + .232 * Math.pow(Math.sin(u * Math.PI), .62)]), .0042) + ` | add(${satu([-1, 1].map(s => `${tabung(.0085, .016, 0, s * .0835, -.232, 'y', 20)} | add(${bulat(.0062, .0046, .0062, 0, s * .0925, -.232, 14)})`))})`, BESI, { karat: .3 }],
    ['pegangan', bubutY([[0, -.032], [.0090, -.032], [.0108, -.028], [.0116, 0], [.0108, .028], [.0090, .032], [0, .032]], 24), KAYU, { arah: 'y', skala: .3 }]
  ],
  // jeriken bahan bakar bergagang tiga; digenggam di gagang tengah. Badan dua cangkang las, lekuk silang ditekan ke dalam
  'jeriken': () => { const silang = s => { const m = segiEnamTumpul(.098, .110, .22, 5), dlm = `extrude2d(${titik(m)}, z0=-0.0035, z1=0.0035) | rot(90,0,90)`, bar = a => `box(0.03,0.020,0.34) | bevel(sharp,0.005) | rot(${a},0,0)`; return `${dlm} | cut(${bar(41)}) | cut(${bar(-41)}) | move${P(s * .0665, 0, -.243)}`; }; return [
    ['badan', `box(0.130,0.300,0.365) | bevel(sharp,0.024,segs=4) | cut(box(0.2,0.09,0.09) | rot(38,0,0) | move(0,-0.168,0.196)) | move(0,0,-0.2375) | cut(${silang(1)}) | cut(${silang(-1)})`, HIJAU_TUA, { dasar: 'logam', aus: .3 }],
    ['sambungan', `box(0.0065,0.3075,0.3725) | bevel(vertical,0.0015) | cut(box(0.02,0.28,0.345)) | cut(box(0.2,0.09,0.09) | rot(38,0,0) | move(0,-0.168,0.200)) | move(0,0,-0.2375)`, HIJAU_TUA, { dasar: 'logam', aus: .4 }],
    ['gagang', satu([-.036, 0, .036].map(x => pipa(halus([[x, -.076, -.062], [x, -.0735, -.024], [x, -.060, -.004], [x, -.03, .0], [x, .03, .0], [x, .060, -.004], [x, .0735, -.024], [x, .076, -.062]], 5), .0098))), HIJAU_TUA, { dasar: 'logam', aus: .3 }],
    ['leher', `${bubut([[0, -.012], [.0265, -.012], [.0265, .012], [.0245, .015], [0, .015]], 32)} | rot(38,0,0) | move(0,-0.119,-0.060)`, BESI, { karat: .3 }],
    ['tutup', `${bubut([[0, .013], [.0290, .013], [.0305, .016], [.0305, .028], [.0285, .031], [.0180, .034], [0, .034]], 32)} | add(${kotak(.013, .070, .0060, 0, .010, .037, .002)}) | add(${kotak(.036, .010, .010, 0, .044, .034, .002)}) | add(${tabung(.0042, .048, 0, .042, .027, 'x', 16)}) | rot(38,0,0) | move(0,-0.119,-0.060)`, BAJA_TUA, { karat: .25 }]
  ]; }
};
// opsi lembar tekstur per aset: px = ukuran, uk = ukuran khas benda (m), halus = sudut lipat normal
const OPSI = { 'senapan-lontak': { px: 1024, uk: .2 }, 'karabin': { uk: .22 }, 'bendera-polos': { uk: .35 }, 'pancing': { uk: .16 }, 'tongkat-tua': { uk: .16 }, 'bambu-runcing': { uk: .16 }, 'tombak': { uk: .16 }, 'cangkul': { uk: .22 }, 'pena-bulu': { uk: .14 }, 'keris': { uk: .16 }, 'kaca-mulut': { uk: .12, px: 512 }, 'kuas-lukis': { uk: .12, px: 512 }, 'lolipop': { px: 512 }, 'bola': { uk: .22, halus: 180 }, 'tongkat-raja': { uk: .16 }, 'tongkat-komando': { uk: .12 }, 'tongkat-jalan': { uk: .14 }, 'pedang-pelaut': { uk: .18 } };

fs.mkdirSync(OUT, { recursive: true });
const pilih = process.argv.slice(2), daftar = Object.keys(ASET).filter(k => !pilih.length || pilih.includes(k));
for (const k of daftar) {
  const daftarIsi = ASET[k](), isi = daftarIsi.map(([n, bentuk, bahan]) => `${n} = ${bentuk} | ${bahan}`);
  const lukis = { ...(OPSI[k] || {}), bagian: Object.fromEntries(daftarIsi.filter(b => b[3]).map(b => [b[0], b[3]])) }, bulatkan = (_, v) => typeof v === 'number' ? f(v) : v;
  fs.writeFileSync(`${OUT}/genggam-${k}.forma`, `# genggam-${k}: dibuat oleh tools/forma/kit-genggam.mjs; edit generatornya, bukan file ini.\n# Meter; titik (0,0,0) = genggaman tangan, z searah gagang, depan -y.\n# lukis: ${JSON.stringify(lukis, bulatkan)}\n${isi.join('\n')}\n`);
}
console.log(daftar.length + ' barang genggam');
export { ASET };
