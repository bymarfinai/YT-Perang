// Kit hewan seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, bentuk mengikuti hewan asli (bukan maskot/kartun).
// Frame Forma: x = lebar, y = panjang (DEPAN/kepala di -y), z = atas, kaki menapak z = 0; di engine depan menghadap +z.
// Teknik: badan = loft penampang elips di sumbu z lokal → diarahkan (arah) atau ditekuk mengikuti jalur (deform curve).
// Bulu = helai/bilah tipis yang dihitung satu per satu (bulu primer, ekor, sisik kaki, jari, cakar bisa dihitung).
// Bagian bergerak = node r_<id>_* ; pivot lewat opsi `poros` (koordinat engine = Forma (x, z, -y)), lihat *_POROS di bawah.
// Pakai: node tools/forma/kit-hewan.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2 } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';

/* ---------- vektor & helper bentuk ---------- */
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const pl = a => `[${a.map(p => PT(...p)).join(',')}]`;
const sub = (a, b) => a.map((v, i) => v - b[i]), addv = (a, b) => a.map((v, i) => v + b[i]), mul = (a, k) => a.map(v => v * k);
const len = a => Math.hypot(...a), norm = a => mul(a, 1 / (len(a) || 1)), lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const DEG = 180 / Math.PI;
// rotasi yang membawa sumbu +z lokal ke arah d (rot x dulu, lalu rot z); sumbu y lokal → "atas" untuk benda mendatar
const arah = d => { const n = norm(d); return `rot(${f(Math.acos(Math.max(-1, Math.min(1, n[2]))) * DEG)},0,0) | rot(0,0,${f(Math.atan2(n[0], -n[1]) * DEG)})`; };
const elips = (rx, ry, n = 16, ox = 0, oy = 0) => Array.from({length: n}, (_, i) => { const t = 2 * Math.PI * i / n; return [ox + rx * Math.cos(t), oy + ry * Math.sin(t)]; });
// loft di sumbu z lokal; st = [[s (0..1), rx, ry, ox, oy], …] dikali panjang L
const loftZ = (st, L, n = 16, segs = 20) => `loft([${st.map(([s, rx, ry, ox = 0, oy = 0]) => `(${f(s * L)}, ${pts2(elips(rx, ry, n, ox, oy))})`).join(',')}], segs=${segs})`;
// ruas lurus dari p0 ke p1 dengan penampang st
const ruas = (p0, p1, st, n = 16, segs = 20) => `${loftZ(st, len(sub(p1, p0)), n, segs)} | ${arah(sub(p1, p0))} | move${PT(...p0)}`;
// kurva halus Catmull-Rom 3D lewat titik kontrol
const kurva = (cp, k = 6) => { const o = [], N = cp.length, g = i => cp[Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < k; j++) { const t = j / k, p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    o.push([0, 1, 2].map(c => .5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t * t * t))); }
  o.push(cp[N - 1]); return o; };
// bilah melengkung ringan (sweep profil elips sepanjang kurva, meruncing ke ujung): bulu sabit, ekor panjang
const sapu = (cp, rx, ry, ujung = .2, k = 6) => `sweep(${pts2(elips(rx, ry, 10))}, ${pl(kurva(cp, k))}, scale_end=${f(ujung)})`;
const panjangJalur = ps => ps.slice(1).reduce((s, p, i) => s + len(sub(p, ps[i])), 0);
// tabung melengkung mengikuti jalur (leher, ekor, jari bersendi)
const lengkung = (cp, st, n = 14, segs = 16) => { const ps = kurva(cp); return `${loftZ(st, panjangJalur(ps), n, segs)} | deform("curve", path=${pl(ps)}, axis=z)`; };
// helai/bilah bulu: kerucut pipih berakar di p, menuju d; lebar w, tebal t (pipih di sumbu y lokal → menghadap keluar)
const helai = (p, d, L, w, t = .006, ujung = .12, segs = 6) => `cone(${f(w)},${f(w * ujung)},${f(L)},segs=${segs}) | scale(1,${f(t / w)},1) | move(0,0,${f(L / 2)}) | ${arah(d)} | move${PT(...p)}`;
// bulu sayap/ekor: bilah pipih berujung bulat (extrude2d di bidang x-z lokal → diarahkan); w lebar, L panjang
const bilah = (p, d, L, w, t = .004, roll = 0) => { const o = [[0, 0]]; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; o.push([w / 2 * Math.cos(a), L - w / 2 + w / 2 * Math.sin(a)]); }
  const pts = [[w * .18, 0], ...o.slice(1), [-w * .18, 0]];
  return `extrude2d(${pts2(pts)}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,0) | rot(0,0,${f(roll)}) | ${arah(d)} | move${PT(...p)}`; };
const polyTube = (ps, r) => `tube(${pl(ps)}, r=${f(r)})`;
// orientasi bebas: sumbu lokal x,y,z dibawa ke arah dunia ex, ey, ez (ortonormal) → rot x, lalu y, lalu z (R = Rz·Ry·Rx)
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const kerangka = (ez, eyKira) => { const z = norm(ez), y = norm(sub(eyKira, mul(z, dot(eyKira, z)))), x = cross(y, z);
  const ay = -Math.asin(Math.max(-1, Math.min(1, x[2]))), ax = Math.atan2(y[2], z[2]), az = Math.atan2(x[1], x[0]);
  return `rot(${f(ax * DEG)},0,0) | rot(0,${f(ay * DEG)},0) | rot(0,0,${f(az * DEG)})`; };
const tambah = (L, n, s, MAT) => L.push(`${n} = ${s} | ${MAT}`);
const banyak = (L, pre, arr, MAT) => arr.forEach((s, i) => L.push(`${pre}${i} = ${s} | ${MAT}`));
const acak = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
// warna Forma dibaca engine sebagai linear (tampil lebih terang). Hewan butuh warna alami → hex ditulis sesuai warna asli,
// lalu dikonversi sRGB → linear (pangkat 2,2). Tanpa ini matahari seri (3,4) membuat abu-abu merpati jadi putih.
const mat = (nama, h, r = .85, m = 0) => M(nama, hex(h).map(c => Math.pow(c, 2.2)), r, m);
const MATA = M('glass', [.02, .02, .025], .05, .3);   // bola mata hitam mengilap (engine: material kaca seri)

/* =====================================================================================================
   EMU (Dromaius novaehollandiae) — 006. Tinggi kepala 1,7 m, punggung 1,3 m, badan 0,95 × 0,46 m, leher 0,6 m,
   tarsus 0,42 m, 3 jari ke depan. Bulu "pel" menjuntai (bilah ganda coklat-abu, ujung gelap), kepala & leher atas
   gelap berbulu rambut, kulit leher bawah kebiruan, paruh pendek lebar gelap, mata coklat kemerahan.
   Part: r_leher (leher + kepala; pivot pangkal leher → mematuk/menoleh), r_kakil / r_kakir (seluruh kaki; pivot pinggul).
   ===================================================================================================== */
export { ruas, lengkung, sapu, helai, kurva };
export const EMU_POROS = { leher: [0, 1.1, .33], kakil: [.12, .92, -.02], kakir: [-.12, .92, -.02] };
function emu() {
  const L = [], rnd = acak(61);
  const BULU = mat('bulu', '#7a6654'), TERANG = mat('buluterang', '#9c8670'), GELAP = mat('bulugelap', '#3e342c'),
    KEPALA = mat('kepala', '#2f2a28', .9), KULIT = mat('kulit', '#5a6c8c', .6), PARUH = mat('paruh', '#2a2526', .45),
    KAKI = mat('kaki', '#7f7a70', .7), SISIK = mat('sisik', '#6a655c', .75), CAKAR = mat('cakar', '#211e1c', .4), IRIS = mat('iris', '#8a3a1c', .3);
  // ---- badan: telur miring (dada tinggi, pantat rendah)
  const B0 = [0, .54, .9], B1 = [0, -.42, 1.1];
  tambah(L, 'badan', ruas(B0, B1, [[0, .03, .03], [.07, .15, .14], [.22, .225, .235], [.48, .235, .255], [.74, .2, .225], [.92, .12, .14], [1, .03, .04]], 18, 24), BULU);
  // ---- bulu pel: 10 deret sepanjang badan × 15 helai melingkari punggung, menjuntai ke bawah-belakang, ujung gelap
  const rad = u => { const k = Math.sin(Math.PI * Math.min(1, Math.max(0, u))); return [.235 * Math.pow(k, .55), .255 * Math.pow(k, .55)]; };
  // ---- bulu pel: 13 deret × 19 helai melingkari punggung; rebah mengikuti kulit (belah di garis punggung), ujung bebas menjuntai
  const hl = [], sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  deret(.04, .96, 13).forEach((u, i) => deret(-165, 165, 19).forEach((ph, j) => {
    const c = lerp(B0, B1, u), [rx, ry] = rad(u), a = (ph + (i % 2 ? 9 : 0) + (rnd() - .5) * 7) / DEG, sg = Math.sign(a) || 1;
    const p = [c[0] + Math.sin(a) * rx * .97, c[1], c[2] + Math.cos(a) * ry * .97];
    const tg = norm([Math.cos(a) * rx * sg, 0, -Math.abs(Math.sin(a)) * ry]), nrm = norm([Math.sin(a) / rx, 0, Math.cos(a) / ry]);
    const w = sm(95, 160, Math.abs(a * DEG)), dn = [sg * .25, 0, -1];
    const d = addv(addv(mul(lerp(tg, dn, w), 1), [0, .3 + .35 * (1 - u), 0]), mul(nrm, .1));
    const Lh = .2 + .14 * (1 - Math.cos(a)) / 2 + .1 * (1 - u) + rnd() * .06;
    hl.push({p, d, Lh, k: Math.floor(rnd() * 3)});
  }));
  hl.forEach(({p, d, Lh, k}, i) => { tambah(L, `pel${i}`, helai(p, d, Lh * .72, .05, .006, .5), k === 1 ? TERANG : BULU);
    const q = addv(p, mul(norm(d), Lh * .64)); tambah(L, `pelujung${i}`, helai(q, d, Lh * .4, .028, .005, .1), GELAP); });
  // ---- leher melengkung S + kepala (part r_leher)
  const NK = [[0, -.33, 1.08], [0, -.44, 1.3], [0, -.47, 1.52], [0, -.45, 1.66]];
  tambah(L, 'r_leher_kulit', lengkung(NK, [[0, .085, .095], [.35, .06, .065], [.75, .045, .048], [1, .042, .045]]), KULIT);
  // bulu rambut gelap halus rebah menutupi leher (11 cincin × 14 helai acak); kulit biru terlihat di depan leher bawah
  const nps = kurva(NK);
  deret(.03, .97, 11).forEach((u, i) => { const k = Math.min(nps.length - 2, Math.floor(u * (nps.length - 1))), c = nps[k], r = .088 - .044 * u;
    deret(-170, 170, 14).forEach((ph, j) => { const a = (ph + (i % 2) * 12 + (rnd() - .5) * 14) / DEG; if (u < .55 && Math.abs(ph) > 125) return;
      const p = addv(c, [Math.sin(a) * r * .92, Math.cos(a) * r * .92, (rnd() - .5) * .02]);   // keliling leher: x = sin a, belakang (+y) = cos a
      tambah(L, `r_leher_rambut${i}_${j}`, helai(p, [Math.sin(a) * .18 + (rnd() - .5) * .2, Math.cos(a) * .18 + .12, -1], .08 + .06 * (1 - u) + rnd() * .03, .0075, .0025, .15, 4), i > 6 ? KEPALA : GELAP); }); });
  // kepala: pipih memanjang, sedikit menunduk
  const H0 = [0, -.43, 1.7], H1 = [0, -.56, 1.68];
  tambah(L, 'r_leher_kepala', ruas(H0, H1, [[0, .03, .03], [.2, .048, .05], [.55, .045, .044], [.85, .034, .03], [1, .02, .018]]), KEPALA);
  // paruh pendek lebar: rahang atas + bawah (celah mulut), lubang hidung kiri-kanan
  tambah(L, 'r_leher_paruhatas', ruas([0, -.545, 1.683], [0, -.635, 1.668], [[0, .021, .011, 0, .004], [.6, .017, .009, 0, .003], [1, .005, .004]]), PARUH);
  tambah(L, 'r_leher_paruhbawah', ruas([0, -.54, 1.672], [0, -.625, 1.66], [[0, .019, .007], [.7, .014, .005], [1, .004, .003]]), PARUH);
  tambah(L, 'r_leher_hidung', `box(0.004,0.016,0.004) | move(0.012,-0.585,1.684) | add(box(0.004,0.016,0.004) | move(-0.012,-0.585,1.684))`, CAKAR);
  // mata: bola hitam + cincin iris coklat kemerahan, lubang telinga di belakangnya
  [1, -1].forEach(s => { tambah(L, `r_leher_iris${s > 0 ? 'l' : 'r'}`, `cyl(0.012,0.006,segs=16,axis=x) | move(${f(s * .043)},-0.505,1.712)`, IRIS);
    tambah(L, `r_leher_mata${s > 0 ? 'l' : 'r'}`, `sphere(0.0065,segs=12) | move(${f(s * .046)},-0.505,1.712)`, MATA);
    tambah(L, `r_leher_telinga${s > 0 ? 'l' : 'r'}`, `cyl(0.007,0.004,segs=12,axis=x) | move(${f(s * .041)},-0.46,1.705)`, CAKAR); });
  // jambul rambut pendek di ubun-ubun (12 helai)
  deret(-.44, -.53, 6).forEach((y, i) => [-1, 1].forEach(s => tambah(L, `r_leher_jambul${i}${s > 0 ? 'l' : 'r'}`, helai([s * .015, y, 1.735], [s * .4, .6, .5], .03, .008, .003, .1, 4), KEPALA)));
  // ---- kaki: paha berbulu (tertutup pel), betis telanjang, sendi tumit, tarsus bersisik 14 cincin, 3 jari bersendi + cakar
  [1, -1].forEach(s => { const id = s > 0 ? 'kakil' : 'kakir', x = s * .12;
    tambah(L, `r_${id}_paha`, ruas([x, -.02, .98], [x, .02, .66], [[0, .1, .12], [.5, .095, .11], [1, .055, .06]]), BULU);
    tambah(L, `r_${id}_betis`, ruas([x, .02, .7], [x, .1, .47], [[0, .042, .045], [1, .028, .03]]), KAKI);
    tambah(L, `r_${id}_tumit`, `sphere(0.033,segs=14) | move${PT(x, .1, .47)}`, KAKI);
    const T0 = [x, .1, .47], T1 = [x, -.01, .055];
    tambah(L, `r_${id}_tarsus`, ruas(T0, T1, [[0, .027, .03], [.5, .021, .026], [1, .024, .026]]), KAKI);
    // sisik melintang di depan tarsus: 14 pelat (bisa dihitung)
    deret(.06, .94, 14).forEach((u, i) => { const c = lerp(T0, T1, u), d = sub(T1, T0);
      const dep = norm([0, -d[2], d[1]]).map(v => -v);   // arah depan tegak lurus tarsus
      tambah(L, `r_${id}_sisik${i}`, `box(0.05,0.014,0.026) | bevel(sharp,0.004) | ${arah(d)} | move${PT(...addv(c, mul(dep, .017)))}`, SISIK); });
    tambah(L, `r_${id}_tapak`, `sphere(0.036,segs=14) | scale(1,1.1,0.6) | move${PT(x, -.02, .035)}`, KAKI);
    // 3 jari depan: kiri, tengah (terpanjang), kanan; tiap jari 3 bantalan + cakar
    [[-24, .12], [0, .15], [24, .12]].forEach(([ang, Lj], j) => { const a = ang / DEG, d = [Math.sin(a) * s, -Math.cos(a), 0], p0 = [x, -.03, .028], p1 = addv(p0, mul(d, Lj));
      tambah(L, `r_${id}_jari${j}`, ruas(p0, [p1[0], p1[1], .016], [[0, .017, .014], [.5, .013, .012], [1, .009, .008]], 10), KAKI);
      deret(.3, .85, 3).forEach((u, k) => { const c = lerp(p0, p1, u); tambah(L, `r_${id}_bantal${j}${k}`, `sphere(0.0125,segs=10) | scale(1,1.3,0.75) | move${PT(c[0], c[1], .016 + .012 * (1 - u))}`, SISIK); });
      const c0 = addv(p1, mul(d, -.005)); tambah(L, `r_${id}_cakar${j}`, ruas([c0[0], c0[1], .016], [c0[0] + d[0] * .035, c0[1] + d[1] * .035, .003], [[0, .008, .007], [1, .001, .001]], 8), CAKAR); });
  });
  return L;
}

/* =====================================================================================================
   MERPATI batu (Columba livia) — 014. Panjang 0,32 m, rentang sayap 0,65 m, berdiri ±0,24 m.
   Abu-abu kebiruan, leher berkilau hijau-ungu, 2 garis hitam di sayap, ekor 12 bulu berujung hitam, sere putih di pangkal
   paruh, mata jingga, kaki merah muda 4 jari. merpati: berdiri (r_kepala mematuk, pivot pangkal leher);
   merpati-terbang: sayap terbentang 10 primer + 10 sekunder per sayap (r_sayapl / r_sayapr, pivot bahu), ekor mekar.
   ===================================================================================================== */
export const MERPATI_POROS = { kepala: [0, .165, .05] };
export const MERPATI_TERBANG_POROS = { sayapl: [.04, .16, .04], sayapr: [-.04, .16, .04] };
const merpatiMat = () => ({ ABU: mat('bulu', '#8e96a3', .8), TUA: mat('bulutua', '#5d6470', .8), PUCAT: mat('buluterang', '#b4bcc6', .8),
  HITAM: mat('bulugelap', '#26272b', .8), HIJAU: mat('leher', '#4a7462', .35, .3), UNGU: mat('leherungu', '#665070', .35, .3),
  PARUH: mat('paruh', '#2b2b2e', .45), SERE: mat('sere', '#e6e1d6', .7), IRIS: mat('iris', '#e2781c', .3), KAKI: mat('kaki', '#c75a68', .6), CAKAR: mat('cakar', '#2a2626', .4) });
function kepalaMerpati(L, K, pre, n0, kep) {
  // leher berkilau: pita ungu di pangkal, hijau di atas; kepala bulat, paruh ramping, sere putih, mata jingga
  tambah(L, `${pre}leher`, ruas(n0, kep, [[0, .042, .04], [.45, .031, .03], [1, .022, .022]]), K.HIJAU);
  tambah(L, `${pre}leherbawah`, ruas(addv(n0, sub(n0, kep).map(v => v * .25)), lerp(n0, kep, .38), [[0, .047, .045], [.5, .044, .042], [1, .0325, .0315]]), K.UNGU);
  const H0 = addv(kep, [0, .02, .0]), H1 = addv(kep, [0, -.028, -.004]);
  tambah(L, `${pre}kepala`, ruas(H0, H1, [[0, .012, .012], [.3, .02, .021], [.7, .018, .018], [1, .008, .009]]), K.ABU);
  const pb = addv(kep, [0, -.025, -.003]);
  tambah(L, `${pre}paruh`, ruas(pb, addv(pb, [0, -.02, -.005]), [[0, .0045, .0045], [.6, .0032, .003], [1, .0012, .001]], 10), K.PARUH);
  tambah(L, `${pre}sere`, `sphere(0.006,segs=12) | scale(1.2,1.4,0.8) | move${PT(...addv(pb, [0, -.002, .004]))}`, K.SERE);
  [1, -1].forEach(s => { const e = addv(kep, [s * .0155, -.008, .004]);
    tambah(L, `${pre}iris${s > 0 ? 'l' : 'r'}`, `cyl(0.0052,0.003,segs=14,axis=x) | move${PT(...e)}`, K.IRIS);
    tambah(L, `${pre}mata${s > 0 ? 'l' : 'r'}`, `sphere(0.0028,segs=10) | move${PT(e[0] + s * .0015, e[1], e[2])}`, MATA); });
}
function kakiMerpati(L, K, pre, x, z0) {
  // tarsus merah muda + 3 jari depan + 1 jari belakang (hallux), cakar gelap
  tambah(L, `${pre}tarsus`, ruas([x, .008, z0], [x, .0, .008], [[0, .0045, .0045], [1, .0038, .0038]], 10), K.KAKI);
  [[-28, .026], [0, .03], [28, .026], [180, .018]].forEach(([ang, Lj], j) => { const a = ang / DEG, d = [Math.sin(a) * Math.sign(x), -Math.cos(a), 0], p0 = [x, -.002, .005], p1 = addv(p0, mul(d, Lj));
    tambah(L, `${pre}jari${j}`, ruas(p0, [p1[0], p1[1], .003], [[0, .0028, .0026], [1, .0018, .0016]], 8), K.KAKI);
    tambah(L, `${pre}cakar${j}`, ruas([p1[0], p1[1], .003], [p1[0] + d[0] * .006, p1[1] + d[1] * .006, .0005], [[0, .0016, .0014], [1, .0003, .0003]], 6), K.CAKAR); });
}
function ekorMerpati(L, K, pre, p, spread, turun) {
  // 12 bulu ekor (rectrices) mekar; abu + pita hitam di ujung
  deret(-spread, spread, 12).forEach((ang, i) => { const a = ang / DEG, d = [Math.sin(a), Math.cos(a), -turun], q = addv(p, [0, 0, (Math.abs(i - 5.5)) * -.0006]);
    tambah(L, `${pre}ekor${i}`, bilah(q, d, .105, .026, .0025), K.ABU);
    tambah(L, `${pre}ekorujung${i}`, bilah(addv(q, addv(mul(norm(d), .078), [0, 0, .0016])), d, .028, .0262, .002), K.HITAM); });
}
function merpati() {
  const L = [], K = merpatiMat(), Z = -.035;   // badan diturunkan: kaki merpati pendek (±3 cm terlihat)
  const dz = p => [p[0], p[1], p[2] + Z];
  const B0 = dz([0, .09, .112]), B1 = dz([0, -.07, .158]);
  tambah(L, 'badan', ruas(B0, B1, [[0, .022, .02], [.15, .046, .042], [.45, .06, .058], [.72, .058, .062], [.9, .044, .05], [1, .02, .025]], 18, 22), K.ABU);
  kepalaMerpati(L, K, 'r_kepala_', dz([0, -.052, .17]), dz([0, -.072, .228]));
  // sayap terlipat: penutup pucat + 2 garis hitam + 6 bulu primer bertumpuk (abu tua) menutup punggung bawah
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r', W0 = dz([s * .049, -.045, .163]), W1 = dz([s * .04, .105, .122]);
    tambah(L, `sayap${sd}`, ruas(W0, W1, [[0, .01, .028], [.25, .014, .038], [.6, .012, .034], [1, .004, .012]], 14), K.PUCAT);
    [.4, .56].forEach((u, k) => tambah(L, `garis${sd}${k}`, ruas(lerp(W0, W1, u), lerp(W0, W1, u + .05), [[0, .0146, .034], [1, .0142, .033]], 14), K.HITAM));
    deret(0, 5, 6).forEach(k => tambah(L, `primer${sd}${k}`, bilah(dz([s * (.043 - k * .003), .05 + k * .008, .142 - k * .002]), [s * -.13, 1, -.3], .07 - k * .004, .022, .0022, s * 55), K.TUA)); });
  ekorMerpati(L, K, '', dz([0, .085, .118]), 9, .32);
  // paha berbulu + kaki
  [1, -1].forEach(s => { tambah(L, `paha${s > 0 ? 'l' : 'r'}`, `sphere(0.02,segs=12) | scale(1,1.3,1) | move${PT(s * .022, .015, .085 + Z)}`, K.ABU); kakiMerpati(L, K, `kaki${s > 0 ? 'l' : 'r'}`, s * .021, .075 + Z); });
  return L;
}
function merpatiTerbang() {
  const L = [], K = merpatiMat();
  const B0 = [0, .09, .15], B1 = [0, -.08, .16];
  tambah(L, 'badan', ruas(B0, B1, [[0, .02, .018], [.15, .044, .036], [.45, .058, .05], [.72, .056, .052], [.9, .042, .042], [1, .018, .02]], 18, 22), K.ABU);
  tambah(L, 'dada', ruas(lerp(B0, B1, .55), addv(B1, [0, .006, 0]), [[0, .053, .046, 0, -.005], [.6, .05, .048, 0, -.004], [1, .028, .026]], 16), K.PUCAT);
  kepalaMerpati(L, K, 'kepala_', [0, -.07, .165], [0, -.1, .19]);
  ekorMerpati(L, K, '', [0, .085, .152], 34, .04);
  // kaki terlipat di bawah badan
  [1, -1].forEach(s => tambah(L, `kaki${s > 0 ? 'l' : 'r'}`, ruas([s * .018, .03, .12], [s * .016, .07, .112], [[0, .005, .005], [1, .003, .003]], 8), K.KAKI));
  // sayap terbentang: lengan dalam (penutup pucat + 2 garis hitam di sekunder), 10 sekunder ke belakang, 10 primer mekar dari pergelangan
  [1, -1].forEach(s => { const pre = `r_sayap${s > 0 ? 'l' : 'r'}_`, z = .162;
    const plan = [[.03, -.04], [.1, -.05], [.175, -.045], [.2, -.03], [.19, .005], [.12, .02], [.03, .03]].map(([x, y]) => [s * x, y]);
    tambah(L, `${pre}penutup`, `extrude2d(${pts2(s > 0 ? plan : plan.slice().reverse())}, z0=${f(z - .005)}, z1=${f(z + .005)}) | bevel(sharp,0.003)`, K.PUCAT);
    tambah(L, `${pre}lengan`, ruas([s * .03, -.035, z], [s * .19, -.04, z], [[0, .008, .007], [.5, .007, .006], [1, .006, .005]], 10), K.ABU);
    deret(.04, .175, 10).forEach((x, k) => { const p = [s * x, .0 + k * .0015, z - .002];
      tambah(L, `${pre}sekunder${k}`, bilah(p, [s * .08, 1, 0], .07 - k * .0015, .021, .0025), k > 6 ? K.ABU : K.TUA); });
    [.035, .055].forEach((y, k) => tambah(L, `${pre}garis${k}`, `box(0.13,0.008,0.004) | move${PT(s * .105, y, z + .002)}`, K.HITAM));
    // primer P10 (terdepan, menunjuk ke luar) … P1 (ke belakang): ujung sayap runcing, bukan kipas
    deret(0, 9, 10).forEach(k => { const a = (-4 + k * 6.5) / DEG, d = [s * Math.cos(a), Math.sin(a), 0], p = [s * (.185 - k * .004), -.035 + k * .0045, z - .003 + k * .0002];
      const Lp = [.15, .158, .155, .148, .138, .127, .115, .104, .094, .086][k];
      tambah(L, `${pre}primer${k}`, bilah(p, d, Lp, .022, .0025), k < 4 ? K.TUA : K.ABU);
      tambah(L, `${pre}primerujung${k}`, bilah(addv(p, addv(mul(d, Lp - .035), [0, 0, .0015])), d, .035, .0222, .002), K.HITAM); }); });
  return L;
}

/* =====================================================================================================
   KELELAWAR ekor-bebas Meksiko (Tadarida brasiliensis) — 010. Kepala-badan 9 cm, lengan bawah 4,3 cm, rentang sayap 0,3 m.
   Bulu coklat tua, telinga lebar membulat menghadap depan (6 rusuk), bibir atas berkerut (4 lipatan per sisi), ekor menonjol
   melewati selaput ekor (ciri "ekor bebas"). Sayap: humerus, lengan bawah, ibu jari bercakar, jari 2–5 bersendi, selaput
   bertepi lengkung di antara ujung jari. kelelawar: terbang, r_sayapl / r_sayapr (pivot bahu), r_bom (kapsul bom api
   + jepit + tali; sembunyikan kalau tidak dipakai). kelelawar-tidur: menggantung terbalik, sayap terlipat (didinginkan/hibernasi).
   ===================================================================================================== */
export const KELELAWAR_POROS = { sayapl: [.012, .06, .02], sayapr: [-.012, .06, .02] };
const kelelawarMat = () => ({ BULU: mat('bulu', '#5a4030', .95), TERANG: mat('buluterang', '#7a5a44', .95), SELAPUT: mat('selaput', '#3a2e2a', .7),
  TULANG: mat('tulang', '#4a3a34', .6), KULIT: mat('kulit', '#6a4a42', .6), CAKAR: mat('cakar', '#1c1816', .4),
  BOM: mat('bom', '#c9b48a', .6), LOGAM: M('chrome', [.7, .7, .72], .3, 1), TALI: mat('tali', '#d8cfb8', .9) });
function kepalaKelelawar(L, K, pre, c, dirF, up, sebar = .011, maju = .01) {
  // kepala + moncong berkerut + telinga lebar menghadap depan + mata kecil
  const f0 = addv(c, mul(dirF, .006)), f1 = addv(c, mul(dirF, .026));
  tambah(L, `${pre}kepala`, ruas(addv(c, mul(dirF, -.006)), f1, [[0, .009, .009], [.3, .0125, .0115], [.65, .01, .009], [1, .0055, .006]], 14), K.BULU);
  tambah(L, `${pre}hidung`, `sphere(0.0042,segs=10) | scale(1.3,0.8,1) | move${PT(...addv(f1, mul(up, .001)))}`, K.KULIT);
  // bibir atas berkerut: 4 lipatan tegak per sisi
  [1, -1].forEach(s => deret(.5, .9, 4).forEach((u, k) => { const q = addv(addv(lerp(f0, f1, u), [s * (.0075 - u * .003), 0, 0]), mul(up, -.002));
    tambah(L, `${pre}lipatan${s > 0 ? 'l' : 'r'}${k}`, `cyl(0.0011,0.006,segs=6) | move${PT(...q)}`, K.KULIT); }));
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r', e = addv(addv(lerp(f0, f1, .25), [s * .0085, 0, 0]), mul(up, .004));
    tambah(L, `${pre}mata${sd}`, `sphere(0.0018,segs=8) | move${PT(...e)}`, MATA);
    // telinga: lembar membulat (tipis di sumbu y lokal), mangkuk menghadap depan-samping; 6 rusuk melintang di sisi dalam
    const b = addv(addv(c, [s * .006, 0, 0]), mul(up, .007)), ez = norm(addv(addv(mul(up, 1), mul(dirF, maju * 60)), [s * sebar * 60, 0, 0]));
    const ey = addv(mul(dirF, 1), [s * .5, 0, 0]), pusat = addv(b, mul(ez, .011)), R = kerangka(ez, ey);
    tambah(L, `${pre}telinga${sd}`, `sphere(0.011,segs=16) | scale(0.9,0.16,1.05) | ${R} | move${PT(...pusat)}`, K.KULIT);
    deret(-.7, .7, 6).forEach((v, k) => tambah(L, `${pre}rusuk${sd}${k}`, `box(${f(.016 * Math.sqrt(1 - v * v * .8))},0.0012,0.0011) | move(0,0.0018,${f(v * .0105)}) | ${R} | move${PT(...pusat)}`, K.SELAPUT)); });
}
function kelelawar() {
  const L = [], K = kelelawarMat(), z = .06;
  // badan berbulu (dada lebih terang), leher pendek, kepala
  tambah(L, 'badan', ruas([0, .042, z - .002], [0, -.03, z + .001], [[0, .006, .006], [.2, .015, .013], [.55, .019, .016], [.85, .016, .015], [1, .01, .01]], 16), K.BULU);
  tambah(L, 'dada', ruas([0, .0, z - .003], [0, -.026, z - .001], [[0, .016, .013, 0, -.003], [1, .012, .011, 0, -.002]], 14), K.TERANG);
  kepalaKelelawar(L, K, '', [0, -.036, z + .002], [0, -1, .05], [0, 0, 1]);
  // ekor: menembus selaput ekor dan menonjol 1/3 panjangnya
  tambah(L, 'ekor', ruas([0, .04, z - .002], [0, .085, z - .004], [[0, .0022, .0022], [1, .001, .001]], 8), K.KULIT);
  // kaki belakang + cakar kecil
  const ank = s => [s * .024, .052, z - .003];
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r';
    tambah(L, `paha${sd}`, ruas([s * .008, .036, z - .002], ank(s), [[0, .0025, .0025], [1, .0016, .0016]], 8), K.KULIT);
    deret(-1, 1, 5).forEach((o, k) => tambah(L, `cakarkaki${sd}${k}`, ruas(addv(ank(s), [o * .0018, .002, 0]), addv(ank(s), [o * .0018, .007, -.002]), [[0, .0007, .0007], [1, .0002, .0002]], 6), K.CAKAR)); });
  // selaput ekor (uropatagium): antara kedua pergelangan kaki dan ekor, tepi belakang melengkung
  const uro = [[.024, .052], [.016, .062], [.008, .068], [0, .07], [-.008, .068], [-.016, .062], [-.024, .052], [-.008, .036], [.008, .036]];
  tambah(L, 'selaputekor', `extrude2d(${pts2(uro.slice().reverse())}, z0=${f(z - .0035)}, z1=${f(z - .0025)})`, K.SELAPUT);
  // sayap
  [1, -1].forEach(s => { const pre = `r_sayap${s > 0 ? 'l' : 'r'}_`, X = (x, y) => [s * x, y, z];
    const bahu = X(.012, -.012), siku = X(.05, .008), pg = X(.09, -.028);
    const jari = { j2: [X(.112, -.034), X(.15, -.04)], j3: [X(.128, -.036), X(.16, -.03), X(.178, -.018)], j4: [X(.118, -.006), X(.14, .022)], j5: [X(.104, .006), X(.112, .04)] };
    tambah(L, `${pre}humerus`, ruas(bahu, siku, [[0, .0032, .003], [1, .0025, .0024]], 8), K.TULANG);
    tambah(L, `${pre}lengan`, ruas(siku, pg, [[0, .0026, .0025], [.5, .0021, .002], [1, .0026, .0025]], 8), K.TULANG);
    [bahu, siku, pg].forEach((q, k) => tambah(L, `${pre}sendi${k}`, `sphere(0.0032,segs=8) | move${PT(...q)}`, K.TULANG));
    // ibu jari: pendek, menghadap depan, bercakar
    tambah(L, `${pre}jempol`, ruas(pg, addv(pg, [s * .002, -.009, .001]), [[0, .0016, .0016], [1, .0011, .0011]], 6), K.TULANG);
    tambah(L, `${pre}jempolcakar`, ruas(addv(pg, [s * .002, -.009, .001]), addv(pg, [s * .002, -.012, -.001]), [[0, .001, .001], [1, .0002, .0002]], 6), K.CAKAR);
    Object.entries(jari).forEach(([n, ps]) => { let a = pg; ps.forEach((b, k) => { tambah(L, `${pre}${n}r${k}`, ruas(a, b, [[0, .0016 - k * .0003, .0015 - k * .0003], [1, .0011 - k * .0002, .001 - k * .0002]], 6), K.TULANG);
      tambah(L, `${pre}${n}s${k}`, `sphere(${f(.0019 - k * .0003)},segs=8) | move${PT(...b)}`, K.TULANG); a = b; }); });
    // selaput: tepi depan (bahu→pergelangan→ujung j2/j3) lalu tepi belakang melengkung ke dalam di antara ujung jari, berakhir di pergelangan kaki
    const cek = (a, b, k = .28) => { const m = lerp(a, b, .5), d = sub(b, a), nn = [-d[1], d[0]]; const w = s * k; return [[m[0] + nn[0] * w, m[1] + nn[1] * w]]; };
    const t3 = jari.j3[2], t4 = jari.j4[1], t5 = jari.j5[1], an = ank(s);
    const tepi = [bahu, siku, pg, jari.j2[1], t3].map(q => [q[0], q[1]]);
    const belakang = [...cek([t3[0], t3[1]], [t4[0], t4[1]], -.22), [t4[0], t4[1]], ...cek([t4[0], t4[1]], [t5[0], t5[1]], -.22), [t5[0], t5[1]], ...cek([t5[0], t5[1]], [an[0], an[1]], -.18), [an[0], an[1]], [s * .012, .036]];
    let poly = [...tepi, ...belakang]; if (s < 0) poly = poly.reverse();
    tambah(L, `${pre}selaput`, `extrude2d(${pts2(poly)}, z0=${f(z - .0006)}, z1=${f(z + .0006)})`, K.SELAPUT); });
  // bom api kecil: kapsul selulosa dijepit ke kulit dada + tali penarik pengaman
  const cb = [0, -.006, z - .03];
  tambah(L, 'r_bom_kapsul', ruas(addv(cb, [0, .013, 0]), addv(cb, [0, -.013, 0]), [[0, .0015, .0015], [.08, .0045, .0045], [.92, .0045, .0045], [1, .0015, .0015]], 14), K.BOM);
  tambah(L, 'r_bom_pita', `pipe(0.0049,0.0043,0.0025,segs=16,axis=y) | move${PT(cb[0], cb[1] - .006, cb[2])} | add(pipe(0.0049,0.0043,0.0025,segs=16,axis=y) | move${PT(cb[0], cb[1] + .006, cb[2])})`, K.LOGAM);
  tambah(L, 'r_bom_jepit', `box(0.002,0.006,0.012) | move${PT(0, -.012, z - .019)}`, K.LOGAM);
  tambah(L, 'r_bom_tali', `tube(${pl([[0, -.012, z - .025], [.004, -.016, z - .028], [.002, -.019, z - .032], [0, -.017, z - .03]])}, r=0.0005)`, K.TALI);
  return L;
}
function kelelawarTidur() {
  // menggantung terbalik dari kaki (cakar di z = 0,1), sayap terlipat membungkus sisi badan
  const L = [], K = kelelawarMat(), top = .1;
  tambah(L, 'badan', ruas([0, 0, top - .012], [0, -.002, top - .08], [[0, .008, .007], [.25, .016, .014], [.6, .018, .016], [.9, .013, .012], [1, .009, .008]], 16), K.BULU);
  tambah(L, 'dada', ruas([0, -.004, top - .045], [0, -.006, top - .075], [[0, .015, .012, 0, -.004], [1, .011, .01, 0, -.003]], 14), K.TERANG);
  kepalaKelelawar(L, K, '', [0, -.006, top - .086], [0, -.35, -1], [0, 1, -.2], .004, -.006);   // telinga terlipat ke belakang
  // kaki ke atas, 5 cakar melengkung mencengkeram
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r', a = [s * .006, .002, top - .016], b = [s * .009, .003, top - .002];
    tambah(L, `kaki${sd}`, ruas(a, b, [[0, .002, .002], [1, .0016, .0016]], 8), K.KULIT);
    deret(-1, 1, 5).forEach((o, k) => tambah(L, `cakar${sd}${k}`, polyTube([addv(b, [o * .0015, 0, 0]), addv(b, [o * .0015, -.002, .003]), addv(b, [o * .0015, -.005, .002])], .0005), K.CAKAR)); });
  // sayap terlipat membungkus sisi & depan badan (selaput), 5 lipatan tegak per sisi, lengan bawah menonjol di sisi, ibu jari di bawah
  tambah(L, 'bungkus', `${ruas([0, -.001, top - .022], [0, -.003, top - .08], [[0, .015, .013], [.3, .0205, .0185], [.7, .0215, .019], [1, .015, .013]], 18)} | cut(box(0.08,0.04,0.12) | move${PT(0, .022, top - .05)})`, K.SELAPUT);
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r';
    tambah(L, `lengan${sd}`, ruas([s * .02, .001, top - .022], [s * .021, -.004, top - .074], [[0, .003, .0028], [1, .0028, .0026]], 8), K.TULANG);
    deret(28, 80, 5).forEach((ang, k) => { const a = ang / DEG, x = s * .0218 * Math.cos(a), y = -.0193 * Math.sin(a) - .002;
      tambah(L, `lipat${sd}${k}`, ruas([x, y, top - .028], [x * 1.02, y * 1.02 - .001, top - .074], [[0, .0009, .0009], [.5, .0013, .0013], [1, .0008, .0008]], 8), K.SELAPUT); });
    tambah(L, `jempol${sd}`, ruas([s * .021, -.004, top - .074], [s * .017, -.01, top - .083], [[0, .0014, .0014], [1, .0004, .0004]], 6), K.CAKAR); });
  return L;
}

/* =====================================================================================================
   AYAM — 006, 016. ayam: jago kampung (tinggi jengger 0,48 m): jengger tunggal 5 gerigi, 2 pial, cuping telinga,
   bulu leher (hackle) 3 lapis × 12 helai, bulu pelana, sayap terlipat (5 primer terlihat), ekor 2 bidang × 6 bulu +
   2 pasang bulu sabit melengkung, kaki kuning bersisik 8 cincin, taji, 4 jari bercakar.
   ayam-putih: betina pedaging putih (era ayam beku 60-an), jengger kecil 5 gerigi, ekor pendek tegak, tanpa taji/sabit.
   Part: r_kepala (leher + kepala + bulu leher; pivot pangkal leher → mematuk).
   ayam-beku: ayam utuh tanpa bulu, telentang, paha diikat ke atas, sayap terselip, lapisan bunga es (016).
   ===================================================================================================== */
export const AYAM_POROS = { kepala: [0, .33, .085] };
function ayamUmum(jantan) {
  const L = [], rnd = acak(jantan ? 71 : 72);
  const C = jantan
    ? { BADAN: mat('bulu', '#7a3a1e', .75), LEHER: mat('buluterang', '#d8882c', .7), SAYAP: mat('bulutua', '#5a2a16', .75), EKOR: mat('ekor', '#16201c', .35, .3), DADA: mat('bulugelap', '#2a1e18', .8) }
    : { BADAN: mat('bulu', '#ece8de', .8), LEHER: mat('buluterang', '#f4f1ea', .8), SAYAP: mat('bulutua', '#d9d3c6', .8), EKOR: mat('ekor', '#e2ddd2', .8), DADA: mat('bulugelap', '#e6e1d6', .8) };
  const MERAH = mat('jengger', '#c42a1f', .55), CUPING = mat('cuping', jantan ? '#e8e0d0' : '#c42a1f', .5), PARUH = mat('paruh', '#d8b660', .45),
    KAKI = mat('kaki', '#d9b24a', .6), SISIK = mat('sisik', '#b8922e', .65), CAKAR = mat('cakar', '#8a7448', .45), IRIS = mat('iris', '#d9851c', .3);
  const k = jantan ? 1 : .9, Z = v => [v[0] * k, v[1] * k, v[2] * k];
  // badan telur miring + dada bulat
  const B0 = Z([0, .15, .3]), B1 = Z([0, -.11, .27]);
  tambah(L, 'badan', ruas(B0, B1, [[0, .03, .04], [.12, .08, .09], [.4, .1, .108], [.7, .095, .105], [.9, .07, .08], [1, .03, .035]], 18, 22), C.BADAN);
  tambah(L, 'dada', ruas(Z([0, -.02, .24]), Z([0, -.115, .27]), [[0, .085, .09, 0, -.01], [.6, .075, .08, 0, -.006], [1, .035, .035]], 16), C.DADA);
  // sayap terlipat: penutup + 5 bulu primer terlihat di ujung
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r', W0 = Z([s * .088, -.07, .31]), W1 = Z([s * .08, jantan ? .14 : .1, .28]);
    tambah(L, `sayap${sd}`, ruas(W0, W1, [[0, .015, .045], [.3, .022, .07], [.7, .018, .06], [1, .006, .025]], 16), C.SAYAP);
    deret(0, 4, 5).forEach(j => tambah(L, `primer${sd}${j}`, bilah(Z([s * (.088 - j * .002), (jantan ? .07 : .04) + j * .012, .27 - j * .004]), [s * -.08, 1, -.2], (jantan ? .1 : .075) * k, .036 * k, .004, s * 75), j % 2 ? C.SAYAP : C.DADA)); });
  // ekor: 2 bidang miring (seperti atap) × 6 bulu tegak; jantan + 2 pasang sabit melengkung
  const T0 = Z([0, .14, .34]);
  [1, -1].forEach(s => deret(0, 5, 6).forEach(j => { const a = (35 + j * 11) / DEG, d = [s * .25, Math.cos(a) * .9, Math.sin(a)];
    tambah(L, `ekor${s > 0 ? 'l' : 'r'}${j}`, bilah(addv(T0, [s * .012, j * .004, 0]), d, (jantan ? .17 : .11) * k, .045 * k, .004, s * 75), C.EKOR); }));
  if (jantan) [1, -1].forEach(s => [0, 1].forEach(j => { const o = s * (.01 + j * .012);
    const cp = [T0, addv(T0, [o, .1 + j * .02, .2 - j * .03]), addv(T0, [o * 1.4, .26 + j * .03, .17 - j * .03]), addv(T0, [o * 1.8, .33 + j * .02, .02 - j * .02])];
    tambah(L, `sabit${s > 0 ? 'l' : 'r'}${j}`, sapu(cp, .003, .018, .25), C.EKOR); }));
  // bulu pelana menjuntai di pinggang (jantan)
  if (jantan) deret(.5, .85, 4).forEach((u, i) => deret(-75, 75, 8).forEach((ph, j) => { const c = lerp(B0, B1, 1 - u), a = ph / DEG;
    tambah(L, `pelana${i}_${j}`, helai([c[0] + Math.sin(a) * .09 * k, c[1] + .02, c[2] + Math.cos(a) * .1 * k], [Math.sin(a) * .5, .6, -.7], .09 * k, .016 * k, .004, .1, 5), C.LEHER); }));
  // ---- leher + kepala (part r_kepala)
  const N0 = Z([0, -.085, .33]), N1 = Z([0, -.12, .43]);
  tambah(L, 'r_kepala_leher', ruas(N0, N1, [[0, .055, .06], [.5, .042, .046], [1, .032, .034]], 16), C.LEHER);
  // bulu leher (hackle): 3 lapis × 12 helai runcing menjuntai ke bahu
  deret(.25, .85, 3).forEach((u, i) => deret(-165, 165, 12).forEach((ph, j) => { const c = lerp(N0, N1, u), a = (ph + i * 12) / DEG, r = (.058 - u * .022) * k;
    tambah(L, `r_kepala_hackle${i}_${j}`, helai([c[0] + Math.sin(a) * r, c[1] + Math.cos(a) * r, c[2]], [Math.sin(a) * .35, Math.cos(a) * .35 + .25, -1], (.08 + .04 * (1 - u)) * k * (jantan ? 1.2 : .8), .02 * k, .004, .1, 5), C.LEHER); }));
  const H0 = Z([0, -.1, .45]), H1 = Z([0, -.175, .44]);
  tambah(L, 'r_kepala_kepala', ruas(H0, H1, [[0, .025, .025], [.3, .03, .032], [.7, .026, .028], [1, .014, .016]], 16), C.LEHER);
  // wajah merah di sekitar mata, mata jingga
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r', e = Z([s * .026, -.15, .452]);
    tambah(L, `r_kepala_wajah${sd}`, `sphere(0.016,segs=14) | scale(0.4,1,0.8) | move${PT(...Z([s * .022, -.148, .447]))}`, MERAH);
    tambah(L, `r_kepala_iris${sd}`, `cyl(0.0075,0.004,segs=14,axis=x) | move${PT(...e)}`, IRIS);
    tambah(L, `r_kepala_mata${sd}`, `sphere(0.004,segs=10) | move${PT(e[0] + s * .0022, e[1], e[2])}`, MATA);
    tambah(L, `r_kepala_cuping${sd}`, `sphere(0.01,segs=12) | scale(0.35,0.8,1.1) | move${PT(...Z([s * .027, -.122, .43]))}`, CUPING); });
  // paruh melengkung (atas + bawah)
  tambah(L, 'r_kepala_paruhatas', lengkung([Z([0, -.17, .447]), Z([0, -.19, .446]), Z([0, -.205, .438])], [[0, .009, .008], [.6, .006, .0055], [1, .0012, .0012]], 10, 12), PARUH);
  tambah(L, 'r_kepala_paruhbawah', ruas(Z([0, -.168, .436]), Z([0, -.195, .433]), [[0, .0075, .004], [1, .002, .0015]], 10), PARUH);
  // jengger tunggal 5 gerigi (profil y,z diekstrusi tipis di x) + 2 pial menggantung
  const jg = [], n = 5, y0 = -.185, y1 = -.085, zb = .468, hj = jantan ? .065 : .028;
  jg.push([y0 + .01, zb - .008]);
  for (let i = 0; i < n; i++) { const ya = y0 + (y1 - y0) * (i + .1) / n, yb = y0 + (y1 - y0) * (i + .5) / n, yc = y0 + (y1 - y0) * (i + .9) / n, hh = hj * (.75 + .35 * Math.sin(Math.PI * (i + .5) / n));
    jg.push([ya, zb + hh * .45], [yb, zb + hh], [yc, zb + hh * .45]); }
  jg.push([y1 + .015, zb + hj * .25], [y1 + .02, zb - .01]);
  tambah(L, 'r_kepala_jengger', `extrude2d(${pts2(jg.map(([y, z]) => [y * k, z * k]))}, z0=${f(-.0045 * k)}, z1=${f(.0045 * k)}) | rot(90,0,90) | bevel(sharp,0.0015)`, MERAH);
  [1, -1].forEach(s => tambah(L, `r_kepala_pial${s > 0 ? 'l' : 'r'}`, ruas(Z([s * .007, -.175, .43]), Z([s * .009, -.17, jantan ? .385 : .405]), [[0, .006, .01], [.5, .009, .016], [1, .004, .006]], 12), MERAH));
  // paha berbulu, kaki kuning: tarsus + 8 cincin sisik + taji (jantan) + 3 jari depan & 1 belakang bercakar
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r', x = s * .05 * k;
    tambah(L, `paha${sd}`, ruas(Z([s * .05, .02, .26]), Z([s * .05, .03, .15]), [[0, .05, .06], [.6, .045, .05], [1, .025, .028]], 14), C.BADAN);
    const T0 = Z([s * .05, .03, .155]), T1 = Z([s * .05, .015, .02]);
    tambah(L, `tarsus${sd}`, ruas(T0, T1, [[0, .012, .013], [1, .011, .012]], 12), KAKI);
    deret(.1, .9, 8).forEach((u, i) => tambah(L, `sisik${sd}${i}`, `torus(${f(.0118 * k)},0.0022,segs=14) | ${arah(sub(T1, T0))} | move${PT(...lerp(T0, T1, u))}`, SISIK));
    if (jantan) tambah(L, `taji${sd}`, ruas(Z([s * .05, .042, .06]), Z([s * .05, .062, .068]), [[0, .004, .004], [1, .0008, .0008]], 8), CAKAR);
    [[-30, .065], [0, .075], [30, .065], [180, .04]].forEach(([ang, Lj], j) => { const a = ang / DEG, d = [Math.sin(a) * s, -Math.cos(a), 0], p0 = Z([s * .05, .012, .012]), p1 = addv(p0, mul(d, Lj * k));
      tambah(L, `jari${sd}${j}`, ruas(p0, [p1[0], p1[1], .007], [[0, .008, .007], [1, .005, .005]], 10), KAKI);
      tambah(L, `cakar${sd}${j}`, ruas([p1[0], p1[1], .007], [p1[0] + d[0] * .014, p1[1] + d[1] * .014, .001], [[0, .004, .004], [1, .0008, .0008]], 8), CAKAR); }); });
  return L;
}
function ayamBeku() {
  // ayam pedaging utuh tanpa bulu, telentang (dada ke atas), ±1,2 kg; kedua ujung paha diikat di atas rongga, sayap terselip ke punggung
  const L = [], KULIT = mat('kulit', '#f1dccb', .5), GELAP = mat('kulitgelap', '#e2c2a6', .55), ES = mat('es', '#eef4f8', .3), TALI = mat('tali', '#e8e2d2', .9);
  tambah(L, 'badan', ruas([0, .1, .058], [0, -.1, .062], [[0, .03, .025], [.12, .068, .05], [.45, .082, .062], [.75, .078, .06], [.95, .052, .042], [1, .022, .018]], 18, 22), KULIT);
  tambah(L, 'dada', ruas([0, .04, .1], [0, -.085, .098], [[0, .05, .02], [.5, .058, .026], [1, .03, .014]], 16), KULIT);   // dua gumpal dada mengapit tulang lunas
  tambah(L, 'lunas', ruas([0, .03, .118], [0, -.08, .113], [[0, .006, .006], [.5, .008, .008], [1, .004, .004]], 10), GELAP);
  tambah(L, 'leher', ruas([0, -.09, .06], [0, -.118, .055], [[0, .028, .024], [.6, .022, .019], [1, .012, .01]], 12), GELAP);
  [1, -1].forEach(s => { const sd = s > 0 ? 'l' : 'r';
    // paha atas gemuk menempel badan + betis (drumstick) mengarah ke atas-belakang, ujung bertemu di tengah
    tambah(L, `paha${sd}`, `sphere(0.045,segs=16) | scale(0.85,1.15,0.85) | move${PT(s * .06, .04, .075)}`, KULIT);
    tambah(L, `betis${sd}`, ruas([s * .058, .05, .08], [s * .014, .118, .128], [[0, .036, .032], [.35, .038, .034], [.75, .022, .02], [.92, .011, .011], [1, .013, .013]], 16), KULIT);
    tambah(L, `ujungpaha${sd}`, `sphere(0.0135,segs=12) | move${PT(s * .013, .121, .131)}`, GELAP);
    // sayap terselip: lengan atas di sisi + lengan bawah terlipat ke punggung, ujung sayap gelap
    tambah(L, `sayap${sd}`, ruas([s * .072, -.055, .07], [s * .078, .015, .045], [[0, .021, .019], [.5, .019, .017], [1, .011, .011]], 12), KULIT);
    tambah(L, `ujungsayap${sd}`, ruas([s * .078, .015, .045], [s * .058, -.035, .022], [[0, .011, .009], [1, .005, .004]], 10), GELAP); });
  tambah(L, 'ikat', `torus(0.016,0.0022,segs=18) | scale(1.7,1,1) | rot(90,0,0) | move(0,0.121,0.131)`, TALI);
  tambah(L, 'pantat', `sphere(0.016,segs=12) | scale(1,0.8,0.7) | move(0,0.112,0.062)`, GELAP);
  // bunga es: 60 kristal pipih kecil menempel di permukaan atas
  const rnd = acak(81); for (let i = 0; i < 60; i++) { const a = (rnd() - .5) * 2.4, y = -.085 + rnd() * .18, rx = .08 * Math.sin(Math.PI * Math.min(1, Math.max(0, (y + .1) / .2))) + .01;
    tambah(L, `es${i}`, `box(${f(.005 + rnd() * .008)},${f(.003 + rnd() * .004)},0.0015) | rot(0,0,${f(rnd() * 180)}) | rot(0,${f(a * DEG)},0) | move${PT(Math.sin(a) * rx, y, .062 + Math.cos(a) * .062)}`, ES); }
  return L;
}

export const HEWAN = { emu, merpati, 'merpati-terbang': merpatiTerbang, kelelawar, 'kelelawar-tidur': kelelawarTidur, ayam: () => ayamUmum(true), 'ayam-putih': () => ayamUmum(false), 'ayam-beku': ayamBeku };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(HEWAN)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit hewan YT-Perang — "${k}" (dibuat oleh tools/forma/kit-hewan.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(HEWAN).length, 'aset →', OUT);
}

// helper bentuk dipakai ulang oleh kit lain (kit-benda)
export const BENTUK = { PT, pl, sub, addv, mul, len, norm, lerp, DEG, arah, elips, loftZ, ruas, kurva, sapu, lengkung, helai, bilah, polyTube, cross, dot, kerangka, tambah, acak, deret, mat, MATA };
