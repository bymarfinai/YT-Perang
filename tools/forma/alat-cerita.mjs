// Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senapan mesin 12,7 mm, sabuk peluru, jam panel, lubang tembakan.
// Tidak membuat aset sendiri. Koordinat Sculta: x kanan, DEPAN di −y, z atas, meter ukuran asli.
import fs from 'node:fs';
import { badan, cangkang, kotak, silinder, bubutY, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, KROM, BESI, KULIT, KANVAS, f, P } from './alat-perang.mjs';
import { Pesawat } from './kit-alut-baling.mjs';

/* ---------- warna yang dipakai berkali-kali ---------- */
export const SENJATA_GELAP = CAT('#2e3032', .42, .55);
export const KUNINGAN = M('brass', hex('#b98f45'), .34, .75);
export const TEMBAGA = M('brass', hex('#a8603a'), .36, .7);
export const MUKA_JAM = M('paint', hex('#17191a'), .55);
export const GARIS_JAM = M('paint', hex('#e9e4cf'), .6);
export const JARUM_JAM = M('paint', hex('#f1ead2'), .5);

/* ---------- gabungan bentuk ---------- */
/** beberapa bentuk jadi satu */
export const gab = L => L.map((q, i) => (i ? `add(${q})` : q)).join(' | ');
/** kurangi bentuk dengan daftar pemotong */
export const potong = (bentuk, L) => [bentuk, ...L.map(q => `cut(${q})`)].join(' | ');
/** pipa halus lewat titik-titik */
export const pipaH = (p, r, s = 6) => `tube([${p.map(q => `(${q.map(v => +v.toFixed(4)).join(',')})`).join(',')}], r=${r}, segs=${s})`;
/** pasang alat [[bentuk, bahan, nama?], …] di titik (x,y,z), dongak rx lalu putar rz */
export const pasangAlat = (K, awal, alat, [x, y, z], { rx = 0, ry = 0, rz = 0 } = {}) => {
  alat.forEach(([bentuk, bahan, nama], i) => {
    K.add(`${awal}_${nama ?? i}`, `${bentuk} | rot(${f(rx)},${f(ry)},${f(rz)}) | move${P(x, y, z)}`, bahan);
  });
};

/* ---------- pabrik + penulis ---------- */
/** buat(kunci, data, K => gambar): data.lukis = opsi tanam-tekstur, sisanya masuk DATA (poros, gerak, titik, buka) */
export const pabrikCerita = (ASET, DATA) => (kunci, data, gambar) => {
  const { lukis = {}, longgar = false, kelas = Pesawat, ...sisa } = data;   // longgar: lembar medan tipis, cukup layak render
  let jadi = null;
  const bangun = () => {
    if (jadi) return jadi;
    const K = new kelas(kunci);   // kelas: Kapal dari kit-alut-laut.mjs untuk kapal
    gambar(K);
    jadi = K;
    return K;
  };
  const bulat = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.map(q => (typeof q === 'number' ? +q.toFixed(3) : q)) : v]));
  ASET[kunci] = { lukis: { awalan: 1, ...lukis }, longgar, baris: () => bangun().baris };
  Object.defineProperty(DATA, kunci, {
    enumerable: true,
    get() {
      const K = bangun();
      return { halus: 28, kotor: 0, buka: [], ...sisa, poros: bulat({ ...K.poros, ...sisa.poros }), anak: { ...K.anak, ...sisa.anak }, gerak: { ...K.gerak, ...sisa.gerak }, titik: { ...K.titik, ...sisa.titik } };
    },
  });
};
/** tulis .forma satu kit; dipanggil hanya kalau kit dijalankan langsung */
export function tulisCerita(namaKit, ASET, OUT = 'assets/forma/src') {
  const minta = process.argv.slice(2);
  for (const [kunci, { lukis, longgar, baris }] of Object.entries(ASET)) {
    if (minta.length && !minta.includes(kunci)) continue;
    const kepala = [
      `# Kit cerita YT-Perang — "${kunci}" (dibuat oleh tools/forma/${namaKit}; edit generatornya, bukan file ini)`,
      `# lukis: ${JSON.stringify(lukis)}`,
      ...(longgar ? ['# forma: no-strict'] : []),
    ];
    fs.writeFileSync(`${OUT}/${kunci}.forma`, [...kepala, ...baris()].join('\n') + '\n');
    console.log('✔', kunci);
  }
}

/* ---------- senapan mesin 12,7 mm (M2) dari dekat ---------- */
/** Moncong ke −y, titik asal = tumpuan (depan kotak mekanik). selubung: 'udara' = selubung berlubang penuh, 'berat' = laras tebal telanjang */
export function m2({ selubung = 'udara', pegangan = true } = {}) {
  const A = [];
  const L = selubung === 'udara' ? .92 : 1.14;
  if (selubung === 'udara') {
    const lubang = deret(-.09, -.8, 17).flatMap((y, i) => [0, 60, 120].map(a => `cyl(.0068,.08,segs=8) | rot(0,${a + (i % 2) * 30},0) | move(0,${f(y)},0)`));
    A.push([potong(`${silinder(.0265, .84, 0, -.44, 0, 'y', 20)} | cut(${silinder(.0215, .9, 0, -.44, 0, 'y', 16)})`, [gab(lubang)]), SENJATA_GELAP, 'selubung']);
    A.push([bubutY([[.007, .8], [.017, .8], [.019, .87], [.019, L], [.012, L + .004], [.0068, L], [.0068, .84]], 0, 0, 0, 18), SENJATA_GELAP, 'moncong']);
    A.push([silinder(.0155, .86, 0, -.42, 0, 'y', 14), CAT('#4a4c4e', .35, .7), 'laras']);
  } else {
    A.push([bubutY([[0, -.02], [.031, -.02], [.031, .16], [.0235, .2], [.0225, .5], [.019, 1.08], [.0215, 1.09], [.0215, L], [.007, L], [.007, L - .05], [0, L - .05]], 0, 0, 0, 20), SENJATA_GELAP, 'laras']);
    A.push([potong(silinder(.034, .15, 0, -.075, 0, 'y', 20), [gab(deret(-.03, -.12, 3).flatMap(y => [0, 60, 120].map(a => `cyl(.008,.1,segs=8) | rot(0,${a},0) | move(0,${f(y)},0)`)))]), SENJATA_GELAP, 'selubung']);
    A.push([`${pipaH([[0, -.2, .035], [0, -.22, .085], [0, -.31, .085], [0, -.33, .035]], .009, 8)} | add(${silinder(.028, .03, 0, -.2, 0, 'y', 16)}) | add(${silinder(.028, .03, 0, -.33, 0, 'y', 16)})`, SENJATA_GELAP, 'jinjing']);
  }
  // kotak mekanik + tutup + rel samping
  A.push([gab([kotak(.066, .56, .092, 0, .28, -.012, .004), kotak(.078, .5, .012, 0, .29, .034, .003), kotak(.074, .1, .1, 0, .03, -.01, .006), kotak(.076, .02, .1, 0, .565, -.012, .004)]), SENJATA_GELAP, 'mekanik']);
  A.push([gab([kotak(.07, .3, .022, 0, .2, .052, .007), kotak(.05, .16, .012, 0, .19, .067, .005), kotak(.03, .05, .022, 0, .37, .052, .005), silinder(.008, .084, 0, .045, .054, 'x', 10)]), CAT('#3a3c3e', .4, .5), 'tutup']);
  // paku keling dan sekrup sisi
  A.push([gab(deret(.09, .52, 8).flatMap(y => [-1, 1].flatMap(s => [-.045, .018].map(z => silinder(.0045, .005, s * .0345, y, z, 'x', 8))))), KROM, 'keling']);
  // tuas kokang di kanan
  A.push([gab([kotak(.012, .3, .014, .04, .23, -.004, .003), silinder(.007, .055, .066, .2, -.004, 'x', 10), silinder(.012, .05, .098, .2, -.004, 'x', 12)]), SENJATA_GELAP, 'kokang']);
  // pisir + pejera
  A.push([gab([kotak(.03, .05, .012, 0, .44, .045, .003), kotak(.044, .006, .05, 0, .455, .07, .003), kotak(.004, .004, .02, 0, .45, .1)]), SENJATA_GELAP, 'pisir']);
  // jalan masuk peluru + kait
  A.push([gab([kotak(.11, .15, .012, 0, .13, .012, .003), kotak(.012, .15, .04, -.06, .13, .022, .003), kotak(.012, .15, .03, .06, .13, .018, .003)]), SENJATA_GELAP, 'masuk']);
  if (pegangan) {
    A.push([gab([kotak(.075, .018, .15, 0, .583, -.01, .006), ...[-1, 1].map(s => pipaH([[s * .03, .585, .055], [s * .055, .635, .06], [s * .058, .69, .05]], .008, 8)), ...[-1, 1].map(s => pipaH([[s * .03, .585, -.075], [s * .055, .635, -.08], [s * .058, .69, -.072]], .008, 8))]), SENJATA_GELAP, 'bingkai_pegangan']);
    A.push([gab([-1, 1].map(s => bubutY([[0, -.066], [.014, -.066], [.0165, -.05], [.0145, -.03], [.0165, -.01], [.0145, .01], [.0165, .03], [.0145, .05], [.013, .066], [0, .066]], 0, 0, 0, 14).concat(` | rot(90,0,0) | move(${f(s * .058)},.69,-.011)`))), M('wood', hex('#5b3a22'), .6), 'gagang']);
    A.push([gab([kotak(.05, .012, .035, 0, .6, .015, .006), kotak(.02, .03, .012, 0, .605, .03, .004)]), KROM, 'picu']);
  }
  return A;
}
/** pasang M2 sebagai bagian bergerak r_<id>_, poros di tumpuan */
export function pasangM2(K, id, [x, y, z], { dongak = 0, arah = 0, gerak = ['y', -.5, .5], ...o } = {}) {
  pasangAlat(K, `r_${id}_mg`, m2(o), [x, y, z], { rx: -dongak, rz: arah });
  K.poros[id] = [x, z, -y];
  K.gerak[id] = gerak;
}
/** satu peluru 12,7 mm, ujung ke −y, panjang .138, titik asal di tengah selongsong */
export const PELURU = {
  selongsong: bubutY([[0, -.05], [.0102, -.05], [.0102, -.046], [.0085, -.044], [.0085, -.041], [.0102, -.038], [.0094, .026], [.0072, .036], [.0072, .05], [0, .05]], 0, 0, 0, 14),
  proyektil: bubutY([[0, .05], [.0066, .05], [.0064, .06], [.0045, .076], [.0018, .087], [0, .088]], 0, 0, 0, 12),
};
/** sabuk peluru menyusuri lintasan [x,y,z]…; peluru sejajar sumbu −y (diputar rz). jarak antar peluru .0235 */
export function sabuk(K, nama, lintasan, { rz = 0, jarak = .0235 } = {}) {
  const T = susuri(lintasan, jarak);
  const putar = T.map(({ arah: [dx, , dz] }) => [0, (Math.atan2(dx, dz) * 180) / Math.PI, rz]);
  const titik = T.map(q => q.titik);
  K.ulang(nama + '_selongsong', PELURU.selongsong, titik, KUNINGAN, putar);
  K.ulang(nama + '_proyektil', PELURU.proyektil, titik, TEMBAGA, putar);
  K.ulang(nama + '_mata_rantai', gab([-.022, .008].map(y => `${silinder(.0118, .012, 0, y, 0, 'y', 12)} | cut(${silinder(.0098, .02, 0, y, 0, 'y', 12)})`)), titik, SENJATA_GELAP, putar);
}
/** titik berjarak sama di sepanjang garis patah yang dihaluskan */
export function susuri(L, jarak) {
  const halus = [];
  for (let i = 0; i < L.length - 1; i++) {
    const [a, b, c, d] = [L[Math.max(0, i - 1)], L[i], L[i + 1], L[Math.min(L.length - 1, i + 2)]];
    for (let k = 0; k < 24; k++) {
      const t = k / 24;
      halus.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
    }
  }
  halus.push(L.at(-1));
  const hasil = [];
  let sisa = 0;
  for (let i = 1; i < halus.length; i++) {
    const p = halus[i - 1], v = halus[i].map((q, j) => q - p[j]), pj = Math.hypot(...v);
    if (pj < 1e-6) continue;
    while (sisa <= pj) {
      hasil.push({ titik: p.map((q, j) => q + (v[j] * sisa) / pj), arah: v.map(q => q / pj) });
      sisa += jarak;
    }
    sisa -= pj;
  }
  return hasil;
}

/** kabel atau selang luwes: garis patah dihaluskan */
export const luwes = (L, r, jarak = .03, s = 8) => pipaH([L[0], ...susuri(L, jarak).slice(1).map(q => q.titik).filter(q => Math.hypot(...q.map((v, i) => v - L.at(-1)[i])) > jarak * .6), L.at(-1)], r, s);

/* ---------- jam panel dari dekat ---------- */
/** L = [[x, y, z, jari-jari, sudut jarum]…], muka menghadap +y, dimiringkan rx. ragam: 0 angka keliling, 1 cakrawala buatan, 2 dua jarum */
export function jamPanel(K, nama, L, { rx = 0, badan: warna = CAT('#0f1011', .5) } = {}) {
  const dasar = [
    ['bingkai', `${silinder(1, .22, 0, .06, 0, 'y', 28)} | cut(${silinder(.86, .3, 0, .12, 0, 'y', 28)})`, warna],
    ['muka', silinder(.88, .06, 0, 0, 0, 'y', 28), MUKA_JAM],
    ['sekrup', gab([45, 135, 225, 315].map(a => silinder(.09, .08, Math.cos(a / 57.3) * 1.16, .02, Math.sin(a / 57.3) * 1.16, 'y', 8))), KROM],
    ['garis', gab(deret(-140, 140, 15).map((a, i) => `${kotak(i % 2 ? .035 : .07, .03, i % 2 ? .1 : .19, 0, .04, i % 2 ? .75 : .7)} | rot(0,${f(a)},0)`)), GARIS_JAM],
  ];
  const at = L.map(q => q.slice(0, 3)), putar = L.map(() => [rx, 0, 0]);
  // jari-jari berbeda → satu kelompok per ukuran
  const ukuran = [...new Set(L.map(q => q[3]))];
  ukuran.forEach((r, u) => {
    const pilih = L.map((q, i) => i).filter(i => L[i][3] === r);
    dasar.forEach(([n, b, m]) => K.ulang(`${nama}_${n}${u}`, `${b} | scale(${r})`, pilih.map(i => at[i]), m, pilih.map(i => putar[i])));
  });
  L.forEach(([x, y, z, r, a = 30]) => {
    K.add(`${nama}_jarum`, `${kotak(.06, .03, .72, 0, .075, .25)} | add(${silinder(.12, .05, 0, .075, 0, 'y', 12)}) | rot(0,${a},0) | scale(${r}) | rot(${rx},0,0) | move${P(x, y, z)}`, JARUM_JAM);
  });
}

/* ---------- lubang tembakan ---------- */
/** acak berbenih, supaya hasil selalu sama */
export const acak = s => () => {
  s = (s + 0x6D2B79F5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/** bentuk lubang jari-jari 1 di bidang xy, muka ke +z: piringan gelap + bibir logam tercabik */
export const LUBANG = (benih = 1) => {
  const R = acak(benih);
  const tepi = k => lingkar(14, 1, (c, s) => { const r = k * (.82 + .42 * R()); return [c * r, s * r]; });
  const p2 = L => `[${L.map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}]`;
  const luar = tepi(1.75), dalam = tepi(1);
  return {
    gelap: `extrude2d(${p2(dalam)}, z0=-.35, z1=.16)`,
    bibir: `extrude2d(${p2(luar)}, z0=-.4, z1=.1)`,
    kelopak: gab(deret(0, 300, 6).map((a, i) => `${kotak(.55, .34, .07, 1.12, 0, .2, 0, [0, -38 - 14 * R(), 0])} | rot(0,0,${f(a + 20 * R())})`)),
  };
};
/** L = [[titik, normal, jari-jari]…] → instans lubang */
export function lubangPeluru(K, nama, L, { bibir = CAT('#a7abac', .45, .6), gelap = HITAM, awal = '' } = {}) {
  const kelompok = new Map();
  L.forEach((q, i) => { const k = `${q[2]}|${i % 3}`; kelompok.set(k, [...(kelompok.get(k) ?? []), q]); });
  let n = 0;
  for (const [k, isi] of kelompok) {
    const [r, b] = k.split('|').map(Number), B = LUBANG(b + 3);
    const at = isi.map(q => q[0]), putar = isi.map(([, [nx, ny, nz]]) => [(Math.atan2(Math.hypot(nx, ny), nz) * 180) / Math.PI, 0, (Math.atan2(nx, -ny) * 180) / Math.PI]);
    K.ulang(`${awal}${nama}_bibir${n}`, `${B.bibir} | scale(${r})`, at, bibir, putar);
    K.ulang(`${awal}${nama}_gelap${n}`, `${B.gelap} | scale(${r})`, at, gelap, putar);
    K.ulang(`${awal}${nama}_kelopak${n}`, `${B.kelopak} | scale(${r})`, at, bibir, putar);
    n++;
  }
}

/* ---------- kerusakan ---------- */
/** lubang ledakan: potong semua bagian yang namanya cocok dengan `kena`, hanguskan sekelilingnya, isi dengan rangka bengkok.
    pusat [x,y,z] dan r dalam meter, g = [gx,gy,gz] skala bentuk lubang, arah = normal keluar (letak pelat sobek) */
export function hancur(K, { kena = /./, kecuali = /^$/, pusat: [x, y, z], r, g = [1, 1, 1], hangus = 1.7, benih = 1, arah = [0, 0, 1], sobek = 12, isi = true, warna = '#1a1917', pelat = '#4a4d4f' }) {
  const R = acak(benih * 113), b = (q, n) => `icosphere(${f(q)},subdiv=3) | deform("noise",amount=${f(q * .3)},scale=${f(1.7 / q)},octaves=3,seed=${benih + n}) | scale(${g.map(f).join(',')}) | move(${f(x)},${f(y)},${f(z)})`;
  const id = K.no2 = (K.no2 || 0) + 1; K.temp(`lubang${id}`, b(r, 0)); K.temp(`hangus${id}`, b(r * hangus, 40));
  const depan = K.isi.splice(-2), temp = K.isi.filter(q => q.temp), pindah = []; K.isi.splice(0, 0, ...depan);
  K.isi.forEach(q => { if (q.temp || q.titik || !kena.test(q.nama) || kecuali.test(q.nama)) return; pindah.push([`jelaga${id}_${q.nama.replace(/^r_/, '')}`, `(${q.bentuk}) | intersect(_hangus${id}) | cut(_lubang${id}) | add(icosphere(${f(Math.min(r * .05, .02))},subdiv=1) | move(${f(x)},${f(y)},${f(z)}))`]); q.bentuk = `(${q.bentuk}) | cut(_hangus${id})`; });
  // salinan kecil (tingkap, lampu, kisi) yang jatuh di dalam lubang ikut hilang
  const jauh = (p, k) => Math.hypot(...[x, y, z].map((v, i) => (p[i] - v) / g[i])) > r * k; K.isi = K.isi.flatMap(q => { if (!q.titik) return [q]; const i = q.titik.map((_, k) => k).filter(k => jauh(q.titik[k], 1.25)); return i.length === q.titik.length ? [q] : i.length ? [{ ...q, titik: i.map(k => q.titik[k]), putar: q.putar && i.map(k => q.putar[k]), skala: q.skala && i.map(k => q.skala[k]) }] : []; });
  pindah.forEach(([n, s]) => K.isi.push({ nama: K.unik(n), bentuk: s, bahan: CAT(warna, .95), boleh: 1 }));
  const n = Math.hypot(...arah), N = arah.map(v => v / n), U = Math.abs(N[2]) > .9 ? [1, 0, 0] : [-N[1], N[0], 0], u = Math.hypot(...U), T1 = U.map(v => v / u), T2 = [N[1] * T1[2] - N[2] * T1[1], N[2] * T1[0] - N[0] * T1[2], N[0] * T1[1] - N[1] * T1[0]], di = (a, q, h) => [0, 1, 2].map(i => [x, y, z][i] + (T1[i] * Math.cos(a) + T2[i] * Math.sin(a)) * q * g[i] + N[i] * h);
  if (sobek) K.add(`sobek${id}`, `[${deret(0, 1, sobek).map((_, k) => { const a = (k / sobek) * 6.283 + R() * .4, q = r * (.86 + .14 * R()), l = r * (.2 + .3 * R()), w = .32 * (1.5 * r / sobek * 4), p = [di(a - w * .5, q, -r * .05), di(a + w * .5, q, -r * .05), di(a - w * .06, q + l * (.25 + .5 * R()), l * .7)]; return `sheet([[${p.slice(0, 2).map(v => P(...v)).join(',')}],[${[p[2], p[2].map((v, i) => v + (p[1][i] - p[0][i]) * .12)].map(v => P(...v)).join(',')}]], t=${f(Math.max(.012, r * .02))})`; }).join(',')}]`, CAT(pelat, .7, .3));
  if (isi) K.add(`rangka${id}`, `[${deret(0, 1, 9).map(() => { const a = R() * 6.28, c = a + 1.5 + R() * 3, h = -r * (.25 + .5 * R()); return pipa([di(a, r * .85, h), di((a + c) / 2, r * .22, h + r * (.3 * R() - .15)), di(c, r * .85, h * (.6 + .6 * R()))], Math.max(.015, r * .022)); }).join(',')}]`, CAT('#33302c', .85, .3));
}

/* ---------- medan ---------- */
/** derau halus 2D −1..1 (berulang sama untuk benih sama) */
export const derau2 = (x, y, s = 0) => {
  const h = (i, j) => { let t = Math.imul((i * 374761393 + j * 668265263 + s * 982451653) | 0, 1274126177); t = Math.imul(t ^ (t >>> 13), 1103515245); return ((t ^ (t >>> 16)) >>> 0) / 2147483648 - 1; };
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b;
};
export const gunung = (x, y, okt = 4, s = 0) => { let a = 0, k = 1, t = 0; for (let n = 0; n < okt; n++) { a += k * derau2(x * 2 ** n + n * 7.1, y * 2 ** n + n * 3.7, s + n); t += k; k *= .5; } return a / t; };
/** lembar permukaan: titik(u, v) → [x, y, z], u dan v 0..1; nu × nv titik; tebal t */
export const lembar = (nu, nv, titik, t = .3) => `sheet([${deret(0, 1, nv).map(v => `[${deret(0, 1, nu).map(u => `(${titik(u, v).map(q => +q.toFixed(3)).join(',')})`).join(',')}]`).join(',')}], t=${t})`;

/* ---------- tumbuhan tropis ---------- */
const RAD = Math.PI / 180;
/** kelapa: batang melengkung bergelang, 15 pelepah berdaun sirip, buah. tinggi h. → [[bentuk, bahan, nama]…] */
export function kelapa(benih = 1, h = 11, { ringan = false } = {}) {   // ringan: untuk dilihat dari jauh, ± 1.500 segitiga
  const nPelepah = ringan ? 11 : 17, nGerigi = ringan ? 9 : 29;
  const R = acak(benih * 31), mx = (R() - .5) * 3.4, my = (R() - .5) * 2.2;
  const jalur = deret(0, 1, 9).map(t => [mx * t * t, my * t * t, h * t]);
  const [px, py, pz] = jalur.at(-1), pelepah = [];
  for (let k = 0; k < nPelepah; k++) {
    const a = k * 137.5, naik = 58 - (k / (nPelepah - 1)) * 88, pj = 3.5 + R() * .9;
    const tulang = deret(0, 1, 8).map(t => { const e = (naik - 62 * t * t) * RAD; return [t, e]; });
    const pt = [[0, 0]];
    for (let i = 1; i < 8; i++) pt.push([pt[i - 1][0] + Math.cos(tulang[i][1]) * pj / 7, pt[i - 1][1] + Math.sin(tulang[i][1]) * pj / 7]);
    const lebar = [.12, .5, .74, .82, .8, .66, .44, .08];
    // dua bilah menurun dari tulang tengah, tepinya bergerigi supaya terbaca sebagai sirip daun
    for (const s of [-1, 1]) {
      const baris = [];
      for (let i = 0; i < nGerigi; i++) {
        const q = (i / (nGerigi - 1)) * 7, i0 = Math.min(6, Math.floor(q)), t = q - i0, x = pt[i0][0] * (1 - t) + pt[i0 + 1][0] * t, z = pt[i0][1] * (1 - t) + pt[i0 + 1][1] * t, w = (lebar[i0] * (1 - t) + lebar[i0 + 1] * t) * (i % 2 ? 1.05 : .5);
        baris.push(`[(${f(x)},0,${f(z)}),(${f(x + w * .28)},${f(s * w * .55)},${f(z - w * .2)}),(${f(x + w * .5)},${f(s * w)},${f(z - w * .62)})]`);
      }
      pelepah.push(`sheet([${s > 0 ? baris.join(',') : baris.reverse().join(',')}], t=.012) | rot(0,0,${f(a)}) | move(${f(px)},${f(py)},${f(pz)})`);
    }
  }
  const pecah = [pelepah.slice(0, ringan ? 14 : 24), pelepah.slice(ringan ? 14 : 24)];
  return [
    [`tube([${jalur.map(q => `(${q.map(f).join(',')})`).join(',')}], r=.15, segs=${ringan ? 6 : 10})`, M('wood', hex('#8d7f6a'), .9), 'batang'],
    ...(ringan ? [] : [[`[${deret(.03, .97, 26).map(t => `cyl(${f(.168 - .02 * t)},.035,segs=10) | move(${f(mx * t * t)},${f(my * t * t)},${f(h * t)})`).join(',')}]`, M('wood', hex('#7a6d5a'), .95), 'ruas']]),
    [`[${pecah[0].join(',')}]`, M('paint', hex('#5b7a33'), .75), 'daun_muda'],
    [`[${pecah[1].join(',')}]`, M('paint', hex('#48662c'), .8), 'daun_tua'],
    [`[${deret(0, 6, 7).map(k => `sphere(.14,segs=${ringan ? 5 : 10}) | scale(1,1,1.2) | move(${f(px + Math.cos(k * 51 * RAD) * .3)},${f(py + Math.sin(k * 51 * RAD) * .3)},${f(pz - .22 - .1 * (k % 2))})`).join(',')}]`, M('paint', hex('#7c7a35'), .7), 'buah'],
  ];
}
/** ranting kecil berdaun: n daun lonjong runcing memancar ke +z (dipakai sebagai salinan) */
const rantingDaun = (n, p, l) => `[${deret(0, 1, n).map((_, k) => { const a = k * 137.5, e = k < 2 ? 72 : 12 + (k * 37) % 40, j = p * (.78 + .22 * ((k * 5) % 3) / 2); return `extrude2d([(0,0),(${f(j * .42)},${f(-l * .5)}),(${f(j)},0),(${f(j * .42)},${f(l * .5)})], z0=-.008, z1=.008) | rot(0,${-e},${f(a)})`; }).join(',')}]`;
/** tajuk rimbun: gumpal gelap di dalam + ranting berdaun yang menghadap keluar. gumpal = [[x, y, z, r, gepeng]…]; jarak = jarak antar-ranting (m) */
export function rimbun(K, nama, gumpal, { benih = 1, jarak = .6, daun = .62, lebar = .3, n = 6, warna = '#3f5f2b', muda = '#64823a' } = {}) {
  const R = acak(benih * 71), titik = [], putar = [];
  K.add(`tajuk_${nama}_dalam`, `[${gumpal.map(([x, y, z, r, g = .66], i) => `icosphere(${f(r * .86)},subdiv=2) | deform("noise",amount=${f(r * .3)},scale=${f(1.6 / r)},octaves=3,seed=${benih * 10 + i}) | scale(1,1,${g}) | move(${f(x)},${f(y)},${f(z)})`).join(',')}]`, M('paint', hex('#22351a'), .95));
  gumpal.forEach(([x, y, z, r, g = .66], i) => {
    const m = Math.round((4 * Math.PI * r * r * .8) / (jarak * jarak));
    for (let k = 0; k < m; k++) {
      const c = 1 - (2 * (k + .5)) / m, q = Math.sqrt(1 - c * c), a = k * 2.39996 + i, d = r * (.84 + .2 * R() + .14 * derau2(Math.cos(a) * q * 2.4 + i, c * 2.4, benih)), v = [Math.cos(a) * q, Math.sin(a) * q, c], p = [x + v[0] * d, y + v[1] * d, z + v[2] * d * g];
      if (c < -.72 || gumpal.some(([X, Y, Z, r2, g2 = .66], j) => j !== i && Math.hypot(p[0] - X, p[1] - Y, (p[2] - Z) / g2) < r2 * .8)) continue;
      const miring = Math.min(100, Math.acos(c) / RAD * .85) + (R() - .5) * 30; titik.push(p); putar.push([0, miring, Math.atan2(v[1], v[0]) / RAD + (R() - .5) * 30]);
    }
  });
  [[warna, 0], [muda, 1]].forEach(([w, s]) => { const I = titik.map((_, i) => i).filter(i => (i * 7 + benih) % 5 < 2 === !!s); K.ulang(`daun_${nama}_${s ? 'muda' : 'tua'}`, rantingDaun(n, daun, lebar), I.map(i => titik[i]), M('leather', hex(w), .8), I.map(i => putar[i])); });
}
/** pohon hutan tropis: batang berbanir, dahan bercabang, tajuk rimbun. tinggi h, jari tajuk w */
export function pohonHutan(K, benih = 1, h = 16, w = 4.6, o = {}) {
  const R = acak(benih * 97), dahan = [], gumpal = [], n = 7;
  for (let k = 0; k < n; k++) {
    const a = k * (360 / n) + R() * 40, r = w * (.38 + .3 * R()), z = h * (.62 + .24 * R()), p = [Math.cos(a * RAD) * r, Math.sin(a * RAD) * r, z], z0 = h * (.42 + .12 * R());
    dahan.push(`tube([(0,0,${f(z0)}),(${f(p[0] * .35)},${f(p[1] * .35)},${f(z0 + (z - z0) * .5)}),(${f(p[0])},${f(p[1])},${f(z)})], r=.11, segs=6)`);
    gumpal.push([p[0], p[1], z + .3, w * (.33 + .13 * R()), .62 + .14 * R()]);
  }
  gumpal.push([w * .08, -w * .05, h * .9, w * .44, .7]);
  K.add('batang', `loft([${[[0, .62], [.35, .42], [1.3, .29], [h * .5, .2], [h * .86, .09]].map(([z, r]) => `(${f(z)},[${lingkar(16, 1, (c, s, t, i) => { const q = r * (z < 1.2 && i % 4 === 0 ? 1.55 : 1) * (1 + .07 * Math.sin(i * 2.3 + z)); return `(${f(c * q + .16 * Math.sin(z * .4))},${f(s * q)})`; }).join(',')}])`).join(',')}])`, M('wood', hex('#6f6250'), .92));
  K.add('dahan', `[${dahan.join(',')}]`, M('wood', hex('#655947'), .92));
  rimbun(K, 'atas', gumpal, { benih, jarak: .82, daun: .85, lebar: .42, ...o });
}
/** semak rapat setinggi h */
export function semakTropis(K, benih = 1, h = 1.6, o = {}) {
  const R = acak(benih * 53);
  rimbun(K, 'semak', deret(0, 1, 6).map((_, k) => [Math.cos(k * 72 * RAD) * h * .62 * (k ? 1 : 0), Math.sin(k * 72 * RAD) * h * .62 * (k ? 1 : 0), h * (.32 + .22 * R()), h * (.42 + .1 * R()), .85]), { benih, jarak: h * .19, daun: h * .3, lebar: h * .12, n: 7, warna: '#48692e', muda: '#6d8d3f', ...o });
}
/** tanam banyak salinan: L = [[x, y, z, putar, skala]…] */
export const tanam = (K, nama, alat, L) => alat.forEach(([b, m, n], i) => {
  const s = [...new Set(L.map(q => q[4] ?? 1))];
  s.forEach((k, j) => { const P1 = L.filter(q => (q[4] ?? 1) === k); K.ulang(`${nama}_${n ?? i}${j || ''}`, k === 1 ? b : `(${b}) | scale(${k})`, P1.map(q => q.slice(0, 3)), m, P1.map(q => [0, 0, q[3] ?? 0])); });
});
/* ---------- turunan dari aset stok (stoknya tidak diubah) ---------- */
/** salin baris .forma aset stok ke K; buang = regex nama bagian yang dilewati, ganti = (baris, nama) => baris baru. data = DATA kunci itu (poros, gerak, anak, titik) */
export function dariStok(K, kunci, { buang = /^$/, ganti = b => b, data } = {}) {
  fs.readFileSync(new URL(`../../assets/forma/src/${kunci}.forma`, import.meta.url), 'utf8').split('\n').forEach(b => { const m = b.match(/^([a-zA-Z_0-9]+) = /); if (!m || (m[1][0] !== '_' && buang.test(m[1]))) return; K.nama.set(m[1], 1); K.isi.push({ temp: ganti(b, m[1]) }); });
  if (data) for (const q of ['poros', 'gerak', 'anak', 'titik']) K[q] = { ...K[q], ...structuredClone(data[q] || {}) };
}
/** n titik acak di permukaan aset stok yang sudah jadi (.glb) → [[titik Sculta, arah luar]…]; saring(p, nama, arah) → boleh? Sebaran menurut luas, tetap untuk benih yang sama */
export function titikDiStok(kunci, n, { benih = 1, saring = () => true } = {}) {
  const b = fs.readFileSync(new URL(`../../assets/forma/${kunci}.glb`, import.meta.url)), nj = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + nj)), bin = b.subarray(28 + nj), T = [], R = acak(benih * 97); let tot = 0;
  const baca = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], C = { 5126: [Float32Array, 4], 5123: [Uint16Array, 2], 5125: [Uint32Array, 4] }[a.componentType], k = a.type === 'VEC3' ? 3 : 1, o = (v.byteOffset || 0) + (a.byteOffset || 0), st = v.byteStride || C[1] * k, out = []; for (let q = 0; q < a.count; q++) for (let w = 0; w < k; w++) { const at = o + q * st + w * C[1]; out.push(C[1] === 2 ? bin.readUInt16LE(at) : k === 3 ? bin.readFloatLE(at) : bin.readUInt32LE(at)); } return out; };
  j.nodes.forEach(q => { if (q.mesh === undefined || q.translation || q.rotation || q.scale || q.matrix) return; j.meshes[q.mesh].primitives.forEach(p => { if (/glass/.test(j.materials[p.material]?.name || '')) return; const P = baca(p.attributes.POSITION), I = baca(p.indices); for (let i = 0; i < I.length; i += 3) { const v = [0, 1, 2].map(w => { const o = I[i + w] * 3; return [P[o], -P[o + 2], P[o + 1]]; }), e = v[1].map((c, w) => c - v[0][w]), g = v[2].map((c, w) => c - v[0][w]), c = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]], l = Math.hypot(...c); if (l < 1e-9) continue; T.push([tot += l, v, c.map(w => w / l), q.name]); } }); });
  const out = []; for (let t = 0; t < n * 400 && out.length < n; t++) { const h = R() * tot; let a = 0, z = T.length - 1; while (a < z) { const m = (a + z) >> 1; T[m][0] < h ? (a = m + 1) : (z = m); } const [, v, d, nama] = T[a]; let u = R(), w = R(); if (u + w > 1) { u = 1 - u; w = 1 - w; } const p = [0, 1, 2].map(i => v[0][i] + u * (v[1][i] - v[0][i]) + w * (v[2][i] - v[0][i]) + d[i] * .002); if (saring(p, nama, d)) out.push([p, d]); }
  return out;
}

/* ---------- perahu papan bersusun (sekoci, kapal pesiar) ---------- */
/** kulit perahu berongga dari papan bertumpuk. L panjang, B lebar, z(u) lunas, tepi(u) bibir atas, n jumlah papan tiap sisi, lancip = pangkat keruncingan ujung, tr = lebar cermin buritan 0..1 (0 = runcing dua ujung).
    → { papan(i, s) bentuk sheet, titik(u, k) → [x,y,z] sisi kanan, u 0 = haluan (−y), k 0 = lunas … 1 = bibir } */
export function perahuPapan({ L, B, lunas, tepi, n = 9, lancip = 2.4, tr = 0, linggi = .05, t = .018, nu = 21, tumpuk = .012 }) {
  const lebar = u => { const h = 1 - Math.abs(1 - 2 * Math.min(u, .5)) ** lancip, b = u > .5 ? tr + (1 - tr) * (1 - (2 * u - 1) ** lancip) : 1; return Math.max(.03, (B / 2) * h * b); };
  const titik = (u, k, d = 0) => { const a = k * Math.PI / 2, z0 = lunas(u), z1 = tepi(u), q = tr && u > .5 ? .25 : Math.abs(2 * u - 1) ** 2, w = lebar(u); return [w * ((1 - q) * Math.sin(a) ** .82 + q * k) + d * Math.min(1, w / .2), (u - .5) * L * (1 - linggi * (1 - k) * (u < .5 || !tr ? 1 : .3)), z0 + (z1 - z0) * ((1 - q) * (1 - Math.cos(a)) ** 1.05 + q * k)]; };
  const papan = (i, s) => { const k0 = i ? i / n : .03, k1 = (i + 1) / n + .012, L2 = [[k0, tumpuk], [(k0 + k1) / 2, tumpuk * .5], [k1, 0]]; return `sheet([${deret(0, 1, nu).map(u => { const b = L2.map(([k, d]) => { const [x, y, z] = titik(u, Math.min(1, k), d); return `(${f(s * x)},${f(y)},${f(z)})`; }); return `[${(s > 0 ? b : b.reverse()).join(',')}]`; }).join(',')}], t=${t})`; };
  return { papan, titik, lebar };
}
/** bubutan di sumbu y dengan urutan titik [r, y] yang menaik, muka depan di −y */
export const putarY = (T, x = 0, y = 0, z = 0, seg = 32) => bubutY(T, x, y, z, seg);
export { badan, cangkang, kotak, silinder, bubutY, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, KROM, BESI, KULIT, KANVAS, f, P, Pesawat };
