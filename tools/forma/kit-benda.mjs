// Kit benda seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, generik: TANPA logo/merek/lambang resmi; huruf hanya acak.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas, alas di z = 0; di engine depan menghadap +z.
// Detail dibuat bisa dihitung (tombol, gerigi, baut, petak, rusuk, gigi gergaji, huruf berlubang).
// Bagian bergerak = node r_<id>_* ; pivot lewat opsi `poros` (koordinat engine = Forma (x, z, -y)), lihat *_POROS.
// Pakai: node tools/forma/kit-benda.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi } from './kit-kendaraan.mjs';
import { BENTUK } from './kit-hewan.mjs';
const { PT, pl, sub, addv, mul, len, norm, lerp, DEG, arah, elips, ruas, kurva, sapu, lengkung, bilah, polyTube, kerangka, tambah, acak, deret } = BENTUK;
const OUT = 'assets/forma/src';

// warna: hex ditulis sesuai warna asli → digelapkan pangkat 1,8 (matahari seri kuat; benda buatan boleh sedikit lebih cerah dari hewan)
const mt = (nama, h, r = .7, m = 0) => M(nama, hex(h).map(c => Math.pow(c, 1.8)), r, m);
const LOGAM = (h = '#b8bcc2', r = .3) => M('chrome', hex(h).map(c => Math.pow(c, 1.8)), r, 1);
const KUNINGAN = M('brass', [.34, .23, .085], .4, 1);
const KACA = M('glass', [.1, .13, .16], .05, .3);
const NYALA = (h = '#ffe2a8') => M('skyglass', hex(h), .2);
const kotak = (sx, sy, sz, x, y, z) => `box(${f(sx)},${f(sy)},${f(sz)}) | move${PT(x, y, z)}`;
const putarZ = (a, s) => `${s} | rot(0,0,${f(a)})`;

/* =====================================================================================================
   PEMUTAR PITA (reel-to-reel portabel 60-an) — 004. 0,38 × 0,30 × 0,14 m. 2 gulungan (3 lubang jendela per flens),
   kepala pita + capstan + roda penjepit, 6 tombol piano (1 merah = rekam), 2 meter VU, 4 kenop, kisi pengeras 12 bilah,
   tali jinjing, 4 kaki karet. Part: r_gulunga / r_gulungb (berputar di sumbu tegak).
   ===================================================================================================== */
export const PITA_POROS = { gulunga: [-.09, .15, -.025], gulungb: [.09, .15, -.025] };
function pemutarPita() {
  const L = [], BODI = mt('paint', '#3c4438', .55), DEK = LOGAM('#c8cacc', .35), KRIM = mt('plate', '#e8e0c8', .5), HITAM = M('black', [.02, .02, .022], .5),
    PITA = mt('pita', '#5a3a22', .4), KARET = M('rubber', [.03, .03, .03], .9), MERAH = mt('merah', '#b02a20', .4);
  tambah(L, 'bodi', `box(0.38,0.3,0.13) | bevel(vertical,0.018,segs=3) | move(0,0,0.065)`, BODI);
  tambah(L, 'dek', `box(0.36,0.28,0.006) | bevel(vertical,0.012,segs=2) | move(0,0,0.133)`, DEK);
  // gulungan: flens bawah + atas berlubang 3 jendela, inti, gulungan pita coklat
  [[-.09, 'gulunga', .05], [.09, 'gulungb', .03]].forEach(([x, id, rp]) => { const y = .025, z = .136;
    const flens = zz => `cyl(0.068,0.0025,segs=40) | cut(cyl(0.017,0.02,segs=24,at=[${[0, 120, 240].map(a => PT(.04 * Math.cos(a / DEG), .04 * Math.sin(a / DEG), 0)).join(',')}])) | cut(cyl(0.004,0.02,segs=12)) | move${PT(x, y, zz)}`;
    tambah(L, `r_${id}_flensbawah`, flens(z + .002), LOGAM('#9aa0a6', .3));
    tambah(L, `r_${id}_flensatas`, flens(z + .017), LOGAM('#9aa0a6', .3));
    tambah(L, `r_${id}_inti`, `cyl(0.016,0.016,segs=24) | cut(box(0.004,0.03,0.03,at=[(0,0,0)]) | rot(0,0,0)) | move${PT(x, y, z + .0095)}`, KRIM);
    tambah(L, `r_${id}_pita`, `pipe(${f(rp)},0.0165,0.0125,segs=36) | move${PT(x, y, z + .0095)}`, PITA);
    tambah(L, `r_${id}_poros`, `cyl(0.004,0.03,segs=12) | move${PT(x, y, z + .01)}`, DEK); });
  // jalur pita: gulung kiri → pemandu → kepala → capstan → pemandu → gulung kanan
  const zt = .146, jalur = [[-.125, -.01], [-.06, -.075], [-.02, -.083], [.02, -.083], [.045, -.08], [.06, -.075], [.115, -.012]];
  jalur.slice(1).forEach((p, i) => { const a = jalur[i], d = sub([p[0], p[1], 0], [a[0], a[1], 0]), Lg = len(d);
    tambah(L, `pita${i}`, `box(${f(Lg)},0.0007,0.006) | rot(0,0,${f(Math.atan2(d[1], d[0]) * DEG)}) | move${PT((a[0] + p[0]) / 2, (a[1] + p[1]) / 2, zt)}`, PITA); });
  tambah(L, 'kepala', `box(0.05,0.018,0.016) | bevel(vertical,0.004) | move(0,-0.095,0.144)`, DEK);
  tambah(L, 'celahkepala', `box(0.012,0.004,0.01) | move(0,-0.0855,0.146)`, HITAM);
  tambah(L, 'pemandu', multi('cyl(0.004,0.018,segs=12)', [[-.06, -.075, .146], [.06, -.075, .146]]), DEK);
  tambah(L, 'capstan', `cyl(0.0025,0.02,segs=10) | move(0.045,-0.085,0.147)`, DEK);
  tambah(L, 'penjepit', `cyl(0.009,0.012,segs=20) | move(0.045,-0.1,0.144)`, KARET);
  // panel depan dek: 6 tombol piano, 2 meter VU berkaca, 4 kenop
  deret(-.075, .075, 6).forEach((x, i) => tambah(L, `tombol${i}`, `box(0.022,0.026,0.012) | bevel(top_rim,0.002) | move${PT(x, -.122, .14)}`, i === 5 ? MERAH : KRIM));
  [-1, 1].forEach((s, i) => { const x = s * .14;
    tambah(L, `vu${i}`, kotak(.05, .026, .002, x, -.112, .137), KRIM);
    tambah(L, `vujarum${i}`, `box(0.0012,0.018,0.0015) | rot(0,0,${f(s * 20)}) | move${PT(x, -.11, .1385)}`, HITAM);
    tambah(L, `vuskala${i}`, `pipe(0.02,0.0185,0.0006,segs=24) | intersect(box(0.04,0.03,0.01) | move(0,0.012,0)) | move${PT(x, -.12, .1384)}`, HITAM);
    tambah(L, `vubingkai${i}`, `box(0.056,0.032,0.003) | cut(box(0.05,0.026,0.01)) | move${PT(x, -.112, .1395)}`, DEK); });
  [[-.165, -.075], [-.165, .075], [.165, -.075], [.165, .075]].forEach(([x, y], i) => { tambah(L, `kenop${i}`, `cyl(0.011,0.012,segs=20) | bevel(top_rim,0.002) | move${PT(x, y, .142)}`, HITAM);
    tambah(L, `kenopgaris${i}`, kotak(.0015, .008, .001, x, y - .004, .1485), KRIM); });
  // kisi pengeras di muka depan: 12 bilah
  deret(.025, .105, 12).forEach((z, i) => tambah(L, `kisi${i}`, kotak(.22, .004, .0035, 0, -.151, z), DEK));
  tambah(L, 'bingkaikisi', `box(0.236,0.004,0.096) | cut(box(0.226,0.01,0.086)) | move(0,-0.151,0.065)`, DEK);
  // tali jinjing kulit + 2 gesper, kaki karet
  tambah(L, 'tali', polyTube([[-.15, .15, .1], [-.13, .158, .155], [-.05, .156, .17], [.05, .156, .17], [.13, .158, .155], [.15, .15, .1]], .007), HITAM);
  tambah(L, 'gesper', multi('box(0.02,0.006,0.02)', [[-.15, .152, .1], [.15, .152, .1]]), DEK);
  tambah(L, 'kaki', `cyl(0.012,0.008,segs=16,at=[(0,0,0),(0.32,0,0),(0,0.24,0),(0.32,0.24,0)]) | move(-0.16,-0.12,-0.002)`, KARET);
  return L;
}

/* KASET kompak: 0,1 × 0,064 × 0,012 m — cangkang 2 belahan (garis sambung), jendela, 2 roda gigi bergigi 6, pita terlihat,
   5 sekrup, label polos, 2 lidah anti-hapus, 5 bukaan pita di tepi bawah. */
function kaset() {
  const L = [], CANG = mt('cangkang', '#2a2a2c', .45), LABEL = mt('label', '#ece4cc', .8), PITA = mt('pita', '#4a2e1c', .4), PUTIH = mt('putih', '#f0f0ec', .5);
  tambah(L, 'cangkang', `box(0.1,0.064,0.0118) | bevel(vertical,0.003) | move(0,0,0.0059)`, CANG);
  tambah(L, 'sambung', `box(0.1012,0.0652,0.0006) | bevel(vertical,0.003) | cut(box(0.098,0.062,0.01)) | move(0,0,0.0059)`, M('black', [.005, .005, .006], .6));
  tambah(L, 'label', `box(0.082,0.04,0.0006) | bevel(vertical,0.003) | cut(box(0.058,0.017,0.01) | move(0,-0.002,0)) | move(0,-0.004,0.0121)`, LABEL);
  tambah(L, 'jendela', kotak(.056, .015, .0006, 0, -.002, .0119), KACA);
  [-1, 1].forEach((s, i) => { const x = s * .021;
    tambah(L, `roda${i}`, `pipe(0.0068,0.0045,0.003,segs=24) | add(box(0.002,0.0016,0.003,at=[${[0, 60, 120, 180, 240, 300].map(a => PT(.0042 * Math.cos(a / DEG), .0042 * Math.sin(a / DEG), 0)).join(',')}])) | move${PT(x, -.002, .0105)}`, PUTIH);
    tambah(L, `gulung${i}`, `pipe(${f(i ? .011 : .017)},0.0068,0.004,segs=32) | intersect(box(0.06,0.015,0.01) | move${PT(-x, 0, 0)}) | move${PT(x, -.002, .0095)}`, PITA); });
  tambah(L, 'sekrup', `cyl(0.0016,0.0008,segs=10,at=[(0,0,0),(0.088,0,0),(0,0.052,0),(0.088,0.052,0),(0.044,0.052,0)]) | move(-0.044,-0.026,0.0122)`, LOGAM());
  tambah(L, 'lidah', multi('box(0.006,0.003,0.004)', [[-.04, .0305, .01], [.04, .0305, .01]]), CANG);
  tambah(L, 'tepibawah', `box(0.064,0.008,0.012) | bevel(vertical,0.002) | cut(box(0.008,0.004,0.008,at=[(-0.024,0,0),(-0.012,0,0),(0,0,0),(0.012,0,0),(0.024,0,0)]) | move(0,-0.003,0)) | move(0,-0.034,0.006)`, CANG);
  tambah(L, 'pitatepi', kotak(.05, .0006, .0038, 0, -.0362, .006), PITA);
  return L;
}

/* PENGERAS SUARA corong militer (re-entrant horn) — 004 (heli), 002. Mulut Ø 0,5 m, panjang 0,62 m, menghadap -y.
   Bibir digulung + 16 baut, badan belakang, unit penggerak bersirip 8, kotak terminal + kabel, garpu dudukan berporos + pelat 4 baut. */
export const CORONG_POROS = { corong: [0, .42, 0] };
function pengerasSuara() {
  const L = [], CAT = mt('olive', '#4b5236', .6), DALAM = M('black', [.02, .02, .02], .7), BAUT = LOGAM('#8a8c86', .4), KABEL = M('rubber', [.02, .02, .02], .9);
  const zc = .42, ax = 'rot(90,0,0)';   // sumbu corong: z lokal → -y
  const luar = [[0, 0], [.07, 0], [.075, .1], [.09, .22], [.13, .34], [.2, .43], [.25, .47], [.25, .48], [0, .48]];
  tambah(L, 'r_corong_lonceng', `revolve(${pts2(luar)}, segs=40) | cut(revolve(${pts2([[0, .03], [.06, .03], [.066, .1], [.08, .22], [.12, .34], [.19, .43], [.24, .47], [.24, .5], [0, .5]])}, segs=40)) | ${ax} | move(0,-0.2,${f(zc)})`, CAT);
  tambah(L, 'r_corong_dalam', `revolve(${pts2([[0, .05], [.06, .05], [.066, .1], [.08, .22], [.118, .34], [.188, .43], [.238, .47], [0, .47]])}, segs=40) | ${ax} | move(0,-0.199,${f(zc)})`, DALAM);
  tambah(L, 'r_corong_bibir', `torus(0.25,0.012,segs=40) | ${ax} | move(0,-0.68,${f(zc)})`, CAT);
  tambah(L, 'r_corong_baut', `cyl(0.007,0.012,segs=6,axis=y,at=[${deret(0, 337.5, 16).map(a => PT(.235 * Math.cos(a / DEG), 0, .235 * Math.sin(a / DEG))).join(',')}]) | move(0,-0.663,${f(zc)})`, BAUT);
  // badan belakang + unit penggerak bersirip
  tambah(L, 'r_corong_badan', `cyl(0.11,0.18,segs=36,axis=y) | bevel(outer_rim,0.012) | move(0,-0.1,${f(zc)})`, CAT);
  tambah(L, 'r_corong_penggerak', `cyl(0.085,0.12,segs=32,axis=y) | move(0,0.05,${f(zc)})`, CAT);
  deret(0, .1, 8).forEach((y, i) => tambah(L, `r_corong_sirip${i}`, `cyl(0.1,0.006,segs=32,axis=y) | move(0,${f(.0 + y)},${f(zc)})`, CAT));
  tambah(L, 'r_corong_tutup', `cyl(0.07,0.02,segs=32,axis=y) | bevel(outer_rim,0.008) | move(0,0.12,${f(zc)})`, CAT);
  tambah(L, 'r_corong_terminal', `box(0.06,0.05,0.05) | bevel(vertical,0.006) | move(0,0.1,${f(zc - .11)})`, CAT);
  tambah(L, 'r_corong_kabel', polyTube([[0, .12, zc - .13], [0, .16, zc - .2], [.02, .2, zc - .3], [.05, .22, .05]], .008), KABEL);
  // garpu dudukan (U) berporos di kiri-kanan badan + tiang pendek + pelat alas 4 baut
  tambah(L, 'garpu', polyTube([[-.135, -.1, zc], [-.135, -.1, zc - .14], [-.1, -.1, zc - .19], [.1, -.1, zc - .19], [.135, -.1, zc - .14], [.135, -.1, zc]], .012), CAT);
  tambah(L, 'porosgarpu', `cyl(0.022,0.03,segs=16,axis=x,at=[(-0.135,0,0),(0.135,0,0)]) | move(0,-0.1,${f(zc)})`, BAUT);
  tambah(L, 'tiang', `cyl(0.03,${f(zc - .19)},segs=20) | move(0,-0.1,${f((zc - .19) / 2)})`, CAT);
  tambah(L, 'alas', `box(0.24,0.24,0.012) | bevel(vertical,0.02) | move(0,-0.1,0.006)`, CAT);
  tambah(L, 'bautalas', `cyl(0.01,0.01,segs=6,at=[(-0.09,-0.09,0),(0.09,-0.09,0),(-0.09,0.09,0),(0.09,0.09,0)]) | move(0,-0.1,0.016)`, BAUT);
  return L;
}

/* PATUNG SANDI (lembar tembaga bentuk S berlubang huruf, generik; huruf ACAK bukan teks asli) — 008.
   Panjang ±6 m, tinggi pelat 2,4 m, 16 lajur pelat × 12 baris × 4 huruf berlubang (768 huruf; huruf piksel Forma),
   alas batu 16 blok, kayu membatu di ujung. Pelat di-decimate (huruf piksel = banyak segitiga) supaya GLB ±1,5 MB. */
function patungSandi() {
  const L = [], TEMBAGA = M('brass', [.42, .2, .09], .4, 1), PATINA = mt('patina', '#5e8a74', .8), BATU = mt('stone', '#7a766c', .85), KAYU = mt('wood', '#6a5a46', .9);
  const rnd = acak(808), N = 16, H = 2.4, z0 = .55, AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const S = t => [-3 + 6 * t, .55 * Math.sin(2 * Math.PI * t) * (1 - .25 * t), 0];
  const ts = deret(0, 1, N + 1);
  for (let i = 0; i < N; i++) { const a = S(ts[i]), b = S(ts[i + 1]), c = lerp(a, b, .5), d = sub(b, a), w = len(d) + .004, ang = Math.atan2(d[1], d[0]) * DEG;
    const rows = []; for (let r = 0; r < 12; r++) { let s = ''; for (let k = 0; k < 4; k++) s += AB[Math.floor(rnd() * 26)];
      rows.push(`text3d("${s}", height=0.11, depth=0.1) | rot(90,0,0) | move(0,0.05,${f(-H / 2 + .16 + r * .19)})`); }   // text3d berpusat
    tambah(L, `pelat${i}`, `box(${f(w)},0.012,${f(H)}) | cut(${rows.join(' | add(') + ')'.repeat(rows.length - 1)}) | decimate(0.12) | rot(0,0,${f(ang)}) | move${PT(c[0], c[1], z0 + H / 2)}`, TEMBAGA);
    tambah(L, `alas${i}`, `box(${f(w + .02)},0.34,${f(z0)}) | bevel(top_rim,0.02) | rot(0,0,${f(ang)}) | move${PT(c[0], c[1], z0 / 2)}`, BATU);
    // gores patina hijau di sebagian lajur
    if (rnd() < .45) tambah(L, `patina${i}`, `box(${f(.03 + rnd() * .05)},0.014,${f(.4 + rnd() * .8)}) | move(${f((rnd() - .5) * w * .6)},0,0) | rot(0,0,${f(ang)}) | move${PT(c[0], c[1], z0 + .3 + rnd() * .5)}`, PATINA); }
  tambah(L, 'tepiatas', polyTube(ts.map(t => { const p = S(t); return [p[0], p[1], z0 + H + .01]; }), .014), TEMBAGA);
  // batang kayu membatu tegak di ujung kanan (penyangga lengkung terakhir)
  tambah(L, 'kayu', `${ruas([3.25, -.05, 0], [3.2, -.02, 2.1], [[0, .32, .3], [.3, .28, .26], [.7, .25, .24], [1, .22, .21]], 18)}`, KAYU);
  deret(0, 330, 12).forEach((a, i) => tambah(L, `kulitkayu${i}`, `box(0.03,0.02,${f(1.6 + (i % 3) * .15)}) | move(${f(.27 * Math.cos(a / DEG))},${f(.25 * Math.sin(a / DEG))},0) | move(3.23,-0.035,${f(.95)})`, KAYU));
  return L;
}

/* =====================================================================================================
   TABUNG BOM KELELAWAR (wadah bom ±1,5 m, Ø 0,4 m) — 010. Selongsong terbelah 2 (r_tutupl / r_tutupr, engsel di bawah →
   membuka ke samping), 26 baki karton bersusun seperti cetakan es (28 sel per baki), batang tengah, 4 sirip ekor + cincin,
   2 cincin gantung, kantong parasut di ekor, 2 dudukan kayu.
   ===================================================================================================== */
export const TABUNG_POROS = { tutupl: [.0, .12, 0], tutupr: [-.0, .12, 0] };
function tabungBomKelelawar() {
  const L = [], CAT = mt('olive', '#59603f', .55), DALAM = mt('paint', '#8a8a80', .7), KARTON = mt('cardboard', '#b89a6a', .9), KAYU = mt('wood', '#7a5a3a', .85),
    KAIN = mt('canvas', '#8a8064', .95), BESI = LOGAM('#7c7e78', .45);
  const zc = .32, prof = [[0, 0], [.07, .03], [.13, .1], [.175, .2], [.2, .35], [.2, 1.25], [.17, 1.4], [.14, 1.5], [0, 1.5]];
  const dalam = prof.map(([r, z]) => [Math.max(0, r - .008), z]).map(([r, z], k, a) => k === a.length - 1 ? [0, 1.52] : k === 0 ? [0, -.02] : [r, z]);
  const badan = `revolve(${pts2(prof)}, segs=48) | cut(revolve(${pts2(dalam)}, segs=48)) | rot(-90,0,0) | move(0,-0.75,${f(zc)})`;
  [['tutupl', 1], ['tutupr', -1]].forEach(([id, s]) => {
    tambah(L, `r_${id}_kulit`, `${badan} | intersect(box(0.5,2,1) | move(${f(s * .25)},0,${f(zc)}))`, CAT);
    // 2 sirip ekor per belahan (pola X) + setengah cincin sirip, 2 engsel, sambungan tepi
    [45, -45].forEach((a, k) => { const t = (a + (s > 0 ? 0 : 180)) / DEG;
      tambah(L, `r_${id}_sirip${k}`, `box(0.17,0.3,0.006) | rot(0,${f(-t * DEG)},0) | move(${f(.215 * Math.cos(t))},0.62,${f(zc + .215 * Math.sin(t))})`, CAT); });
    tambah(L, `r_${id}_cincinsirip`, `pipe(0.3,0.292,0.1,segs=40,axis=y) | intersect(box(0.4,1,1) | move(${f(s * .2)},0,0)) | move(0,0.68,${f(zc)})`, CAT);
    tambah(L, `r_${id}_tepi`, `box(0.012,1.3,0.02) | move(${f(s * .006)},-0.02,${f(zc + .198)})`, BESI);
    tambah(L, `r_${id}_engsel`, `cyl(0.012,0.08,segs=12,axis=y,at=[(0,-0.4,0),(0,0.4,0)]) | move(${f(s * .008)},0,${f(zc - .2)})`, BESI); });
  // isi: 26 baki karton bersusun, tiap baki 28 sel (cetakan es), batang tengah
  const sel = []; deret(-.125, .125, 6).forEach(x => deret(-.125, .125, 6).forEach(z => { if (Math.hypot(x, z) < .15 && Math.hypot(x, z) > .03) sel.push([x, 0, z]); }));
  deret(-.52, .58, 26).forEach((y, i) => tambah(L, `baki${i}`, `cyl(0.186,0.026,segs=40,axis=y) | cut(box(0.04,0.03,0.04,at=[${sel.map(([x, , z]) => PT(x, -.006, z)).join(',')}])) | move${PT(0, y, zc)}`, KARTON));
  tambah(L, 'batang', `cyl(0.012,1.25,segs=12,axis=y) | move(0,0.03,${f(zc)})`, BESI);
  // cincin gantung di atas, kantong parasut di ekor, dudukan kayu
  tambah(L, 'gantung', `torus(0.03,0.006,segs=16) | rot(90,0,0) | add(torus(0.03,0.006,segs=16) | rot(90,0,0) | move(0,0.5,0)) | move(0,-0.25,${f(zc + .23)})`, BESI);
  tambah(L, 'parasut', `cyl(0.1,0.16,segs=24,axis=y) | bevel(outer_rim,0.03) | move(0,0.83,${f(zc)})`, KAIN);
  tambah(L, 'taliparasut', `${polyTube([[0, .75, zc + .1], [0, .83, zc + .102]], .004)} | add(${polyTube([[0, .75, zc - .1], [0, .83, zc - .102]], .004)})`, KAIN);
  [-.4, .4].forEach((y, k) => tambah(L, `dudukan${k}`, `box(0.42,0.08,0.18) | cut(cyl(0.205,0.2,segs=40,axis=y) | move(0,0,${f(zc - .09)})) | move(0,${f(y)},0.09)`, KAYU));
  return L;
}

/* HIDUNG BOM MERPATI (dipotong ¼ untuk memperlihatkan isi) — 014. Ø 0,6 m, panjang 0,7 m, ujung di -y.
   3 lensa di muka depan, 3 sekat 120°, 3 layar kaca susu (target), 3 jaket/selongsong merpati, 24 paku keling sambungan,
   kabel ke belakang. Taruh aset `merpati` (skala ±0,9) di selongsong; kepala menghadap layar. */
function hidungMerpati() {
  const L = [], KULIT = mt('paint', '#7a7e7a', .5), DALAM = mt('dalam', '#5a5e58', .7), LENSA = KACA, LAYAR = NYALA('#e8f0d8'), KAIN = mt('canvas', '#8a7a5a', .9),
    BESI = LOGAM('#9a9c98', .4), KABEL = M('rubber', [.03, .03, .03], .85), zc = .38;
  const prof = [[0, 0], [.16, .0], [.2, .03], [.25, .12], [.285, .25], [.3, .4], [.3, .7], [0, .7]];
  const kulit = `revolve(${pts2(prof)}, segs=48) | cut(revolve(${pts2(prof.map(([r, z], k, a) => k === 0 ? [0, .012] : k === a.length - 1 ? [0, .72] : [Math.max(0, r - .012), z]))}, segs=48))`;
  const potong = `box(0.4,1.2,0.4) | move(0.2,0,0.2)`;   // seperempat (x>0, atas) dibuang
  tambah(L, 'kulit', `${kulit} | rot(-90,0,0) | move(0,-0.35,${f(zc)}) | cut(${potong} | move(0,0,${f(zc)}))`, KULIT);
  tambah(L, 'dalam', `${kulit} | scale(0.985,0.985,1) | rot(-90,0,0) | move(0,-0.35,${f(zc)}) | cut(${potong} | move(0,0,${f(zc)}))`, DALAM);
  // 3 lensa di muka depan (radial 0,085) + bingkai
  const lp = [90, 210, 330].map(a => [.085 * Math.cos(a / DEG), .085 * Math.sin(a / DEG)]);
  tambah(L, 'lensa', `cyl(0.042,0.02,segs=28,axis=y,at=[${lp.map(([x, z]) => PT(x, 0, z)).join(',')}]) | move(0,-0.352,${f(zc)})`, LENSA);
  tambah(L, 'bingkailensa', `pipe(0.05,0.042,0.024,segs=28,axis=y,at=[${lp.map(([x, z]) => PT(x, 0, z)).join(',')}]) | move(0,-0.352,${f(zc)})`, BESI);
  // 3 sekat radial (120°) dari muka depan ke belakang, 3 layar target, 3 selongsong merpati
  [30, 150, 270].forEach((a, k) => tambah(L, `sekat${k}`, `box(0.27,0.55,0.008) | move(0.135,0,0) | rot(0,${f(-a)},0) | move(0,-0.02,${f(zc)}) | cut(${potong} | move(0,0,${f(zc)}))`, DALAM));
  lp.forEach(([x, z], k) => { const ux = x / .085, uz = z / .085;
    tambah(L, `layar${k}`, `box(0.1,0.006,0.08) | move${PT(x * 1.15, -.2, zc + z * 1.15)}`, LAYAR);
    tambah(L, `bingkailayar${k}`, `box(0.11,0.008,0.09) | cut(box(0.096,0.02,0.076)) | move${PT(x * 1.15, -.2, zc + z * 1.15)}`, BESI);
    tambah(L, `selongsong${k}`, `pipe(0.05,0.046,0.16,segs=24,axis=y) | cut(box(0.06,0.2,0.06) | move${PT(ux * .04, 0, uz * .04)}) | move${PT(x * 1.6, .0, zc + z * 1.6)}`, KAIN);
    tambah(L, `kabel${k}`, polyTube([[x * 1.15, -.19, zc + z * 1.15 - .045], [x * 1.4, .1, zc + z * 1.4 - .05], [x * .5, .33, zc + z * .5]], .005), KABEL); });
  // sambungan belakang: cincin + 24 paku keling; dudukan
  tambah(L, 'cincin', `pipe(0.305,0.29,0.03,segs=48,axis=y) | move(0,0.33,${f(zc)}) | cut(${potong} | move(0,0,${f(zc)}))`, BESI);
  tambah(L, 'paku', `sphere(0.006,segs=8,at=[${deret(0, 345, 24).filter(a => !(a < 90)).map(a => PT(.3 * Math.cos(a / DEG), 0, .3 * Math.sin(a / DEG))).join(',')}]) | move(0,0.3,${f(zc)})`, BESI);
  tambah(L, 'dudukan', `box(0.5,0.12,0.12) | cut(cyl(0.3,0.2,segs=40,axis=y) | move(0,0,0.38)) | add(box(0.5,0.12,0.12) | cut(cyl(0.3,0.2,segs=40,axis=y) | move(0,0,0.38)) | move(0,0.5,0)) | move(0,-0.15,0.06)`, mt('wood', '#7a5a3a', .85));
  return L;
}

/* PAPAN PERMAINAN generik (BUKAN tiruan desain mana pun) — 013. Papan lipat 0,5 × 0,5 m: 40 petak keliling (4 sudut + 9 × 4),
   pita warna di 22 petak, garis lipat, kantong rahasia di satu sudut berisi peta sutra terlipat + kompas kancing;
   2 dadu (mata 1–6 benar), 4 pion, 5 tumpuk uang kertas polos, tutup kotak. */
function papanPermainan() {
  const L = [], PAPAN = mt('papan', '#c8c0a0', .7), DASAR = mt('cardboard', '#3a5a3c', .85), PETAK = mt('petak', '#d8d0b4', .7), GARIS = M('black', [.02, .02, .02], .6),
    DADU = mt('dadu', '#efebe0', .35), MATA = M('black', [.01, .01, .01], .4), WARNA = ['#8a3b6a', '#4aa0c8', '#c8508a', '#d8822a', '#c83a2a', '#e0c832', '#3a8a4a', '#2a3a8a'];
  const T = .012, S = .5, C = .066, w = (S - 2 * C) / 9;
  const KT = `box(0.12,0.1,0.02) | move(0.09,0.09,0.013)`;   // lubang kantong rahasia (terbuka dari atas)
  tambah(L, 'papan', `box(${S},${S},${T}) | move(0,0,${f(T / 2)}) | cut(${KT})`, DASAR);
  tambah(L, 'tengah', `${kotak(S - 2 * C - .004, S - 2 * C - .004, .0008, 0, 0, T + .0004)} | cut(${KT})`, PAPAN);
  tambah(L, 'kantongtepi', `box(0.124,0.104,0.0095) | cut(box(0.12,0.1,0.02)) | move(0.09,0.09,${f(T - .0045)})`, GARIS);
  // tutup kantong (potongan panel) terangkat di engsel sisi +y
  tambah(L, 'tutupkantong', `box(0.12,0.1,0.0018) | move(0,-0.05,0.0009) | rot(-62,0,0) | move(0.09,0.14,${f(T + .0008)})`, PAPAN);
  tambah(L, 'bingkaitengah', `box(${f(S - 2 * C + .004)},${f(S - 2 * C + .004)},0.001) | cut(box(${f(S - 2 * C - .004)},${f(S - 2 * C - .004)},0.01)) | move(0,0,${f(T + .0005)})`, GARIS);
  // 40 petak keliling
  let n = 0; const tepi = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  tepi.forEach(([ax, ay], side) => { const rot = side * 90;
    tambah(L, `sudut${side}`, `${kotak(C - .003, C - .003, .0009, S / 2 - C / 2, -S / 2 + C / 2, T + .00045)} | rot(0,0,${rot})`, PETAK); n++;
    for (let k = 0; k < 9; k++) { const x = -S / 2 + C + w * (k + .5);
      tambah(L, `petak${side}_${k}`, `${kotak(w - .002, C - .003, .0009, -x, -S / 2 + C / 2, T + .00045)} | rot(0,0,${rot})`, PETAK); n++;
      if (k % 4 !== 1 && k !== 4) tambah(L, `pita${side}_${k}`, `${kotak(w - .002, .014, .001, -x, -S / 2 + C - .0085, T + .001)} | rot(0,0,${rot})`, mt(`pita${side * 2 + (k > 4 ? 1 : 0)}`, WARNA[side * 2 + (k > 4 ? 1 : 0)], .6)); } });
  tambah(L, 'lipat', kotak(.0016, S, .0006, 0, 0, T + .0013), GARIS);
  // kantong rahasia di panel tengah: peta sutra terlipat 4 lapis + kompas kancing
  deret(0, 3, 4).forEach(k => tambah(L, `petalipat${k}`, `box(0.07,0.06,0.0009) | bevel(vertical,0.004) | rot(0,0,${f(k * 3 - 4)}) | move${PT(.07, .09, .0035 + k * .001)}`, mt('sutra', '#d2c4a0', .4)));
  deret(0, 2, 3).forEach(k => tambah(L, `petagaris${k}`, `box(0.06,0.0012,0.0003) | rot(0,0,${f(-1)}) | move${PT(.07, .075 + k * .015, .0078)}`, mt('laut', '#5e86a0', .5)));
  tambah(L, 'kompas', `cyl(0.011,0.006,segs=24) | move(0.125,0.09,0.006)`, KUNINGAN);
  tambah(L, 'kompaspiring', `cyl(0.0092,0.0006,segs=24) | move(0.125,0.09,0.0093)`, mt('piringan', '#ece6d4', .6));
  tambah(L, 'kompasjarum', `box(0.0016,0.014,0.0005) | rot(0,0,20) | move(0.125,0.09,0.0098)`, mt('merah', '#b02a20', .4));
  // 2 dadu dengan mata benar (atas 1, bawah 6, depan 2, belakang 5, kanan 3, kiri 4)
  const d = .018, o = .0048, mataS = { 1: [[0, 0]], 2: [[-o, -o], [o, o]], 3: [[-o, -o], [0, 0], [o, o]], 4: [[-o, -o], [-o, o], [o, -o], [o, o]], 5: [[-o, -o], [-o, o], [o, -o], [o, o], [0, 0]], 6: [[-o, -o], [-o, 0], [-o, o], [o, -o], [o, 0], [o, o]] };
  const muka = (nn, ax) => mataS[nn].map(([a, b]) => ax === 'z+' ? [a, b, d / 2] : ax === 'z-' ? [a, b, -d / 2] : ax === 'y-' ? [a, -d / 2, b] : ax === 'y+' ? [a, d / 2, b] : ax === 'x+' ? [d / 2, a, b] : [-d / 2, a, b]);
  const pips = [...muka(1, 'z+'), ...muka(6, 'z-'), ...muka(2, 'y-'), ...muka(5, 'y+'), ...muka(3, 'x+'), ...muka(4, 'x-')];
  [[-.06, -.03, 25], [-.025, -.05, -10]].forEach(([x, y, a], k) => { const dd = `box(${d},${d},${d}) | bevel(all,0.0025,segs=2)`;
    tambah(L, `dadu${k}`, `${dd} | cut(sphere(0.0019,segs=8,at=[${pips.map(p => PT(...p)).join(',')}])) | rot(0,0,${a}) | move${PT(x, y, T + .0013 + d / 2)}`, DADU);
    tambah(L, `matadadu${k}`, `sphere(0.0016,segs=8,at=[${pips.map(p => PT(...mul(p, .96))).join(',')}]) | rot(0,0,${a}) | move${PT(x, y, T + .0013 + d / 2)}`, MATA); });
  // 4 pion generik
  [['#b83a2a', -.19, -.2], ['#2a5aa8', -.175, -.2], ['#3a8a3a', -.19, -.185], ['#d8b830', -.175, -.185]].forEach(([c, x, y], k) =>
    tambah(L, `pion${k}`, `revolve(${pts2([[0, 0], [.0055, 0], [.0055, .0015], [.0028, .004], [.002, .009], [.0038, .0115], [.0035, .014], [0, .015]])}, segs=20) | move${PT(x, y, T + .0013)}`, mt(`pion${k}`, c, .35)));
  // 5 tumpuk uang kertas polos (warna) di samping papan + tutup kotak bersandar
  ['#e8e4d8', '#e0c8c8', '#d8e0c0', '#c8d8e8', '#e8dca8'].forEach((c, k) => tambah(L, `uang${k}`, `box(0.07,0.035,${f(.004 + k * .0015)}) | rot(0,0,${f(k * 4 - 8)}) | move${PT(.31, -.2 + k * .045, (.004 + k * .0015) / 2)}`, mt(`uang${k}`, c, .85)));
  tambah(L, 'tutup', `box(0.27,0.52,0.04) | cut(box(0.256,0.506,0.04) | move(0,0,-0.004)) | move(-0.43,0.02,0.02)`, DASAR);
  tambah(L, 'tutuppita', kotak(.06, .52, .0008, -.43, .02, .0404), mt('pita8', '#c83a2a', .6));
  return L;
}

/* PETA SUTRA kabur 0,6 × 0,5 m — 013. Kain sutra krem berkelim, 3 + 2 garis lipatan, garis pantai + laut biru, 3 sungai, 4 jalan merah
   putus-putus, perbatasan titik-titik, kisi lintang-bujur 7 × 6, 14 kota (titik), 10 tanda gunung. Peta fiktif (bukan wilayah nyata). */
function petaSutra() {
  const L = [], SUTRA = mt('sutra', '#d2c4a0', .45), LAUT = mt('laut', '#5e86a0', .5), PANTAI = mt('pantai', '#2a4a6a', .5), SUNGAI = mt('sungai', '#3a6a9a', .5),
    JALAN = mt('jalan', '#b0362a', .5), KISI = mt('kisi', '#8a8270', .6), KOTA = M('black', [.02, .02, .02], .5), GUNUNG = mt('gunung', '#6a5236', .6), rnd = acak(1313);
  const W = .6, D = .5, z = .0015;
  tambah(L, 'kain', `box(${W},${D},0.0012) | move(0,0,0.0006)`, SUTRA);
  tambah(L, 'kelim', `box(${f(W + .006)},${f(D + .006)},0.0018) | cut(box(${f(W - .008)},${f(D - .008)},0.01)) | move(0,0,0.0009)`, SUTRA);
  [-.15, 0, .15].forEach((x, k) => tambah(L, `lipatx${k}`, kotak(.002, D, .0006, x, 0, .0014), mt('lipat', '#d8ccae', .5)));
  [-.083, .083].forEach((y, k) => tambah(L, `lipaty${k}`, kotak(W, .002, .0006, 0, y, .0014), mt('lipat', '#d8ccae', .5)));
  // garis pantai berkelok dari atas ke bawah di sisi kiri; laut di kirinya
  const pantai = []; for (let i = 0; i <= 14; i++) { const y = D / 2 - .01 - i * (D - .02) / 14; pantai.push([-.12 + .06 * Math.sin(i * 1.3) + (rnd() - .5) * .03, y]); }
  const lautPoly = [[-W / 2 + .004, D / 2 - .01], ...pantai, [-W / 2 + .004, -D / 2 + .01]];
  tambah(L, 'lautan', `extrude2d(${pts2(lautPoly.slice().reverse())}, z0=0.0012, z1=0.0016)`, LAUT);
  tambah(L, 'pantai', polyTube(kurva(pantai.map(([x, y]) => [x, y, z])), .002), PANTAI);
  // 3 sungai dari pedalaman ke pantai
  [[.22, .18], [.25, -.05], [.18, -.2]].forEach(([x, y], k) => { const end = pantai[[3, 7, 11][k]];
    tambah(L, `sungai${k}`, polyTube(kurva([[x, y, z], [(x + end[0]) / 2 + .03, (y + end[1]) / 2 + (rnd() - .5) * .06, z], [end[0], end[1], z]]), .0015), SUNGAI); });
  // 4 jalan merah putus-putus antar kota
  const kota = Array.from({length: 14}, (_, i) => [-.08 + rnd() * .34, -.22 + rnd() * .44]);
  [[0, 3], [3, 7], [7, 11], [2, 9]].forEach(([a, b], k) => { const A = kota[a], B = kota[b], n = Math.max(4, Math.floor(len(sub([...A, 0], [...B, 0])) / .014));
    tambah(L, `jalan${k}`, `box(0.008,0.0026,0.0008,at=[${deret(0, 1, n).slice(1).map(t => PT((B[0] - A[0]) * t, (B[1] - A[1]) * t, 0)).join(',')}]) | rot(0,0,0) | move${PT(A[0], A[1], z)}`, JALAN); });
  tambah(L, 'kota', `cyl(0.0045,0.001,segs=12,at=[${kota.slice(1).map(([x, y]) => PT(x - kota[0][0], y - kota[0][1], 0)).join(',')}]) | add(cyl(0.0035,0.0008,segs=12)) | move${PT(kota[0][0], kota[0][1], z)}`, KOTA);
  // perbatasan titik-titik (melintang), kisi lintang-bujur, gunung
  tambah(L, 'batas', `sphere(0.0011,segs=6,at=[${deret(0, 1, 40).slice(1).map(t => PT(.32 * t, .5 * Math.sin(t * 3) * .06 - .0 * t, 0)).join(',')}]) | add(sphere(0.0011,segs=6)) | move(-0.04,0.06,${f(z)})`, KOTA);
  deret(-.25, .25, 7).forEach((x, k) => tambah(L, `bujur${k}`, kotak(.0007, D - .02, .0003, x, 0, .00175), KISI));
  deret(-.2, .2, 6).forEach((y, k) => tambah(L, `lintang${k}`, kotak(W - .02, .0007, .0003, 0, y, .00175), KISI));
  Array.from({length: 10}, () => [.05 + rnd() * .2, -.2 + rnd() * .4]).forEach(([x, y], k) => tambah(L, `gunung${k}`, `extrude2d(${pts2([[-.006, 0], [.006, 0], [0, .009]])}, z0=0, z1=0.0006) | move${PT(x, y, z)}`, GUNUNG));
  return L;
}

/* KOMPAS KANCING (disembunyikan di bidak/kancing) Ø 2,4 cm — 013. Wadah kuningan + cincin bergerigi 24, kaca, piringan 8 garis arah
   + titik bercahaya di utara (TANPA huruf), jarum 2 warna, mata gantung. */
function kompas() {
  const L = [], PIRING = mt('piringan', '#ece6d4', .6), MERAH = mt('merah', '#b02a20', .4), HITAM = M('black', [.02, .02, .022], .4);
  tambah(L, 'wadah', `cyl(0.012,0.007,segs=40) | bevel(outer_rim,0.0012) | cut(cyl(0.0105,0.004,segs=40) | move(0,0,0.0025)) | move(0,0,0.0035)`, KUNINGAN);
  tambah(L, 'gerigi', `box(0.0012,0.0016,0.005,at=[${deret(0, 345, 24).map(a => PT(.0121 * Math.cos(a / DEG), .0121 * Math.sin(a / DEG), 0)).join(',')}]) | move(0,0,0.0035)`, KUNINGAN);
  tambah(L, 'piringan', `cyl(0.0102,0.0006,segs=40) | move(0,0,0.0042)`, PIRING);
  deret(0, 315, 8).forEach((a, k) => tambah(L, `garis${k}`, `box(0.0007,${k % 2 ? .0018 : .003},0.0002) | move(0,${f(-.0085 + (k % 2 ? .0006 : 0))},0) | rot(0,0,${f(a)}) | move(0,0,0.0046)`, HITAM));
  tambah(L, 'titikutara', `cyl(0.0008,0.0003,segs=12) | move(0,-0.0062,0.0047)`, NYALA('#d8ffb0'));
  tambah(L, 'jarumutara', `extrude2d(${pts2([[-.0011, 0], [0, -.0075], [.0011, 0]])}, z0=0, z1=0.0004) | move(0,0,0.0052)`, MERAH);
  tambah(L, 'jarumselatan', `extrude2d(${pts2([[.0011, 0], [0, .0075], [-.0011, 0]])}, z0=0, z1=0.0004) | move(0,0,0.0052)`, HITAM);
  tambah(L, 'pasak', `cyl(0.0007,0.0012,segs=10) | move(0,0,0.0056)`, KUNINGAN);
  tambah(L, 'bezel', `pipe(0.0118,0.0098,0.0012,segs=40) | move(0,0,0.0068)`, KUNINGAN);   // tanpa kaca: material kaca engine gelap & menutupi jarum
  tambah(L, 'gantung', `torus(0.0028,0.0007,segs=16) | rot(90,0,0) | move(0,-0.0145,0.0045)`, KUNINGAN);
  return L;
}

/* GERGAJI KECIL (bilah gergaji besi selundupan) 15 cm — 013. 48 gigi, 2 lubang pasak, ujung dibebat benang. */
function gergaji() {
  const L = [], BAJA = LOGAM('#8e9296', .35), BENANG = mt('rope', '#6a5a40', .95);
  const n = 48, x0 = -.075, x1 = .075, gg = [];
  gg.push([x1, .006]); gg.push([x0, .006]);
  for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; gg.push([a, -.004], [a + (b - a) * .75, -.0062]); }
  gg.push([x1, -.004]);
  tambah(L, 'bilah', `extrude2d(${pts2(gg.slice().reverse())}, z0=0, z1=0.0007) | cut(cyl(0.0018,0.01,segs=16,at=[(-0.068,0,0),(0.068,0,0)])) | rot(90,0,0) | move(0,0,0.007)`, BAJA);
  deret(.05, .07, 7).forEach((x, k) => tambah(L, `benang${k}`, `torus(0.0062,0.0009,segs=12) | scale(1,0.32,1) | rot(0,90,0) | rot(0,0,${f(8)}) | move${PT(x, 0, .0065)}`, BENANG));
  return L;
}

/* BALOK PAIKRIT (es + bubur kayu) 0,5 × 0,3 × 0,3 m — 018: permukaan berserat (90 serpih serat), 1 kawah tembakan dangkal
   + 6 serpihan pinggir, peluru penyok di lantai. BALOK ES pembanding: sudut gompal, lubang tembak + 8 retakan memancar,
   7 pecahan di lantai. */
function balokPaikrit() {
  const L = [], PK = mt('concrete', '#9a9078', .85), SERAT = mt('serat', '#6e5a3e', .9), rnd = acak(1818);
  tambah(L, 'balok', `box(0.5,0.3,0.3) | bevel(all,0.012,segs=2) | cut(sphere(0.045,segs=20) | scale(1,0.4,1) | move(0.06,-0.152,0.17)) | move(0,0,0.15)`, PK);
  for (let i = 0; i < 90; i++) { const face = rnd(), u = rnd() - .5, v = rnd();
    const pos = face < .45 ? [u * .46, -.1505, .02 + v * .26] : face < .8 ? [u * .46, (v - .5) * .26, .3005] : [.2505, (u) * .26, .02 + v * .26];
    const sz = `box(${f(.006 + rnd() * .012)},${f(face < .45 ? .0012 : face < .8 ? .006 + rnd() * .01 : .0012)},${f(face < .8 && face >= .45 ? .0012 : .006 + rnd() * .01)})`;
    tambah(L, `serat${i}`, `${sz} | ${face < .45 ? `rot(0,${f(rnd() * 180)},0)` : face < .8 ? `rot(0,0,${f(rnd() * 180)})` : `rot(${f(rnd() * 180)},0,0)`} | move${PT(...pos)}`, SERAT); }
  deret(0, 300, 6).forEach((a, k) => tambah(L, `gompal${k}`, `box(0.012,0.006,0.009) | rot(0,${f(a)},0) | move${PT(.06 + .052 * Math.cos(a / DEG), -.151, .17 + .05 * Math.sin(a / DEG))}`, PK));
  tambah(L, 'peluru', `sphere(0.006,segs=12) | scale(1.4,1.4,0.5) | move(0.12,-0.26,0.003)`, KUNINGAN);
  return L;
}
function balokEs() {
  const L = [], ES = mt('es', '#cfe2ea', .12, .05), RETAK = mt('retak', '#6a8a9a', .4), rnd = acak(1819);
  tambah(L, 'balok', `box(0.5,0.3,0.3) | bevel(all,0.008) | cut(box(0.16,0.16,0.16) | rot(20,30,10) | move(0.25,-0.15,0.3)) | cut(cyl(0.012,0.12,segs=12,axis=y) | move(-0.05,-0.15,0.15)) | move(0,0,0.15)`, ES);
  deret(0, 315, 8).forEach((a, k) => { const Lr = .07 + rnd() * .09, t = (a + rnd() * 20) / DEG;
    tambah(L, `retak${k}`, `box(${f(Lr)},0.06,0.0016) | move(${f(Lr / 2)},0,0) | rot(0,${f(-t * DEG)},0) | move(-0.05,-0.125,0.15)`, RETAK); });
  for (let k = 0; k < 7; k++) { const a = rnd() * 6.28, r = .2 + rnd() * .2, sz = .03 + rnd() * .05;
    tambah(L, `pecahan${k}`, `box(${f(sz)},${f(sz * .8)},${f(sz * .6)}) | bevel(all,0.004) | rot(${f(rnd() * 60)},${f(rnd() * 60)},${f(rnd() * 180)}) | move${PT(.2 + Math.cos(a) * r * .6, -.2 + Math.sin(a) * r * .4 - .1, sz * .3)}`, ES); }
  return L;
}

/* UKIRAN KAYU ELANG BERPERISAI (generik, BUKAN lambang resmi: perisai polos, tanpa bintang/garis/pita/tulisan) — 019.
   Plakat Ø 0,6 m tegak menghadap -y: 40 manik tepi, cincin 28 daun, elang relief: kepala menoleh (paruh bengkok),
   2 sayap × (7 bulu primer + 6 penutup), ekor 7 bulu, perisai polos berbingkai, 2 kaki × 3 cakar mencengkeram ranting polos. */
function ukiranElang() {
  const L = [], KAYU = mt('oak', '#b08050', .6), GELAP = mt('oak2', '#7a5434', .65), C = [0, -.02, .42];
  const P = (x, y, z) => addv(C, [x, y, z]);
  tambah(L, 'plakat', `cyl(0.3,0.04,segs=64,axis=y) | bevel(outer_rim,0.008) | move${PT(...C)}`, GELAP);
  tambah(L, 'kaki', `box(0.06,0.24,0.012) | rot(-25,0,0) | move${PT(0, .1, .1)}`, GELAP);
  tambah(L, 'manik', `sphere(0.0105,segs=10,at=[${deret(0, 351, 40).map(a => PT(.282 * Math.cos(a / DEG), 0, .282 * Math.sin(a / DEG))).join(',')}]) | move${PT(...P(0, -.02, 0))}`, KAYU);
  deret(0, 347, 28).forEach((a, k) => { const t = a / DEG; tambah(L, `daun${k}`, `sphere(0.02,segs=10) | scale(0.45,0.25,1) | rot(0,${f(-a + 20)},0) | move${PT(...P(.25 * Math.cos(t), -.022, .25 * Math.sin(t)))}`, KAYU); });
  // badan + perisai polos berbingkai
  tambah(L, 'badan', `sphere(0.07,segs=24) | scale(1,0.55,1.6) | move${PT(...P(0, -.04, -.01))}`, KAYU);
  const sh = [[-.055, .055], [.055, .055], [.055, -.01], [.03, -.06], [0, -.08], [-.03, -.06], [-.055, -.01]];
  tambah(L, 'perisai', `extrude2d(${pts2(sh)}, z0=0, z1=0.014) | rot(90,0,0) | move${PT(...P(0, -.075, -.03))}`, KAYU);
  tambah(L, 'bingkaiperisai', `extrude2d(${pts2(sh.map(([x, z]) => [x * 1.12, z * 1.1 + .002]))}, z0=0, z1=0.01) | cut(extrude2d(${pts2(sh.map(([x, z]) => [x * .9, z * .88]))}, z0=-0.1, z1=0.1)) | rot(90,0,0) | move${PT(...P(0, -.08, -.03))}`, GELAP);
  // leher + kepala menoleh ke kiri (-x), paruh bengkok, mata
  tambah(L, 'leher', ruas(P(0, -.05, .07), P(-.02, -.055, .12), [[0, .035, .03], [1, .03, .028]], 14), KAYU);
  tambah(L, 'kepala', `sphere(0.034,segs=20) | scale(1.2,0.8,1) | move${PT(...P(-.03, -.06, .14))}`, KAYU);
  tambah(L, 'paruh', sapu([P(-.06, -.06, .145), P(-.09, -.06, .14), P(-.1, -.06, .122)], .012, .012, .15), GELAP);
  tambah(L, 'mata', `sphere(0.006,segs=10) | move${PT(...P(-.045, -.085, .15))}`, GELAP);
  // sayap: 7 bulu primer + 6 penutup per sisi, terentang ke atas-luar (bidang plakat)
  [1, -1].forEach(s => { const bahu = P(s * .06, -.035, .06);
    deret(15, 75, 7).forEach((ang, k) => { const t = ang / DEG, d = [s * Math.cos(t), 0, Math.sin(t)];
      tambah(L, `primer${s > 0 ? 'l' : 'r'}${k}`, bilah(addv(bahu, [0, -.002 * k, 0]), d, .17 + .03 * Math.sin(t * 1.5), .034, .012, 90), k % 2 ? KAYU : GELAP); });
    deret(20, 70, 6).forEach((ang, k) => { const t = ang / DEG, d = [s * Math.cos(t), 0, Math.sin(t)];
      tambah(L, `penutup${s > 0 ? 'l' : 'r'}${k}`, bilah(addv(bahu, [0, -.018, 0]), d, .09, .03, .012, 90), KAYU); }); });
  // ekor 7 bulu ke bawah, kaki + cakar mencengkeram ranting polos
  deret(-120, -60, 7).forEach((ang, k) => { const t = ang / DEG; tambah(L, `ekor${k}`, bilah(P(0, -.03, -.1), [Math.cos(t), 0, Math.sin(t)], .12, .03, .012, 90), k % 2 ? GELAP : KAYU); });
  tambah(L, 'ranting', ruas(P(-.16, -.05, -.15), P(.16, -.05, -.16), [[0, .008, .008], [.5, .011, .011], [1, .007, .007]], 12), GELAP);
  [1, -1].forEach(s => { tambah(L, `kakiel${s > 0 ? 'l' : 'r'}`, ruas(P(s * .035, -.05, -.07), P(s * .045, -.055, -.14), [[0, .014, .012], [1, .009, .009]], 10), KAYU);
    deret(-1, 1, 3).forEach((o, k) => tambah(L, `cakarel${s > 0 ? 'l' : 'r'}${k}`, sapu([P(s * .045 + o * .008, -.06, -.14), P(s * .045 + o * .012, -.068, -.152), P(s * .045 + o * .012, -.058, -.168)], .004, .004, .3), GELAP)); });
  return L;
}

/* ALAT SADAP RONGGA PASIF ("tanpa baterai") — 019. Tabung Ø 2 cm × 1,9 cm berlapis perak, dipotong ¼: tiang penala jamur di dalam,
   selaput tipis di muka depan, antena 23 cm + manik isolator, mur pemasang. */
function alatSadap() {
  const L = [], PERAK = LOGAM('#d4d6da', .2), ISO = mt('isolator', '#efe9da', .4), SELAPUT = M('brass', [.62, .5, .3], .3, 1), zc = .235;   // tabung di atas, antena menjuntai ke alas
  const potong = `box(0.03,0.03,0.03) | move(0.015,-0.015,0.015)`;   // seperempat (x>0, depan) dibuang → isi terlihat
  tambah(L, 'tabung', `cyl(0.0098,0.019,segs=40,axis=y) | cut(cyl(0.0088,0.0172,segs=40,axis=y) | move(0,-0.001,0)) | cut(${potong}) | move(0,0,${f(zc)})`, PERAK);
  tambah(L, 'selaput', `cyl(0.0094,0.0004,segs=40,axis=y) | cut(${potong}) | move(0,-0.0096,${f(zc)})`, SELAPUT);
  tambah(L, 'tiang', `cyl(0.0015,0.012,segs=16,axis=y) | move(0,0.0025,${f(zc)})`, PERAK);
  tambah(L, 'jamur', `sphere(0.0042,segs=16) | scale(1,0.45,1) | move(0,-0.0035,${f(zc)})`, PERAK);
  tambah(L, 'manik', `cyl(0.0032,0.006,segs=16,axis=y) | move(0,0.0125,${f(zc)})`, ISO);
  tambah(L, 'antena', polyTube([[0, .015, zc], [0, .02, zc], [.0, .03, zc - .01], [0, .035, zc - .02], [0, .035, .003]], .0007), PERAK);
  tambah(L, 'mur', `cyl(0.0045,0.003,segs=6,axis=y) | move(0,0.0105,${f(zc)})`, PERAK);
  tambah(L, 'kakiantena', `box(0.012,0.012,0.002) | move(0,0.035,0.001)`, PERAK);
  return L;
}

/* TEROWONGAN SADAP (lapis baja, Ø dalam 1,9 m, ruas 10 m) — 022. 17 cincin flens × 12 baut, pelat lapis di antaranya, lantai papan
   di atas 9 bantalan, 3 kabel tebal di dinding kanan dengan 17 gantungan, 5 lampu berkurung di atap + kabel lampu,
   ujung +y: dinding ujung + lemari sambungan kabel 2 pintu + 3 kabel turun dari poros tegak. */
function terowongan() {
  const L = [], BAJA = mt('iron', '#4e4a42', .7), KARAT = mt('rust', '#6a4a32', .9), PAPAN = mt('planks', '#7a6248', .9), KABEL = M('rubber', [.025, .025, .025], .8),
    LAMPU = NYALA('#ffd9a0'), BESI = LOGAM('#6a6c68', .5), zc = 1.0, R = .97;
  tambah(L, 'lapis', `pipe(${f(R + .005)},${f(R - .015)},10,segs=48,axis=y) | move(0,0,${f(zc)})`, KARAT);
  deret(-4.8, 4.8, 17).forEach((y, i) => { tambah(L, `cincin${i}`, `pipe(${f(R + .02)},${f(R - .06)},0.06,segs=48,axis=y) | move(0,${f(y)},${f(zc)})`, BAJA);
    tambah(L, `baut${i}`, `cyl(0.014,0.09,segs=6,axis=y,at=[${deret(0, 330, 12).map(a => PT((R - .04) * Math.cos(a / DEG), 0, (R - .04) * Math.sin(a / DEG))).join(',')}]) | move(0,${f(y)},${f(zc)})`, BESI);
    tambah(L, `gantungan${i}`, `box(0.12,0.03,0.02,at=[(0,0,0.1),(0,0,0),(0,0,-0.1)]) | add(box(0.02,0.03,0.24)) | move(0.86,${f(y)},${f(zc + .3)})`, BESI); });
  deret(-4.6, 4.6, 9).forEach((y, i) => tambah(L, `bantalan${i}`, kotak(1.5, .16, .12, 0, y, zc - .78), PAPAN));
  deret(-.6, .6, 6).forEach((x, i) => tambah(L, `papan${i}`, kotak(.21, 9.8, .035, x, 0, zc - .7), PAPAN));
  [.12, 0, -.12].forEach((dz, k) => tambah(L, `kabel${k}`, `cyl(${f(.035 - k * .005)},10,segs=16,axis=y) | move(0.9,0,${f(zc + .3 + dz)})`, KABEL));
  deret(-4, 4, 5).forEach((y, i) => { tambah(L, `lampu${i}`, `sphere(0.05,segs=14) | move(0,${f(y)},${f(zc + R - .2)})`, LAMPU);
    tambah(L, `kurung${i}`, `pipe(0.065,0.058,0.12,segs=16) | add(box(0.006,0.13,0.006,at=[(0,0,-0.03),(0,0,0.03)]) | move(0,0,-0.06)) | move(0,${f(y)},${f(zc + R - .17)})`, BESI);
    tambah(L, `fiting${i}`, `cyl(0.03,0.08,segs=12) | move(0,${f(y)},${f(zc + R - .11)})`, BESI); });
  tambah(L, 'kabellampu', `cyl(0.008,10,segs=8,axis=y) | move(0,0,${f(zc + R - .07)})`, KABEL);
  // ujung terowongan (+y): dinding, lemari sambungan, poros kabel tegak
  tambah(L, 'dinding', `cyl(${f(R)},0.1,segs=48,axis=y) | move(0,5,${f(zc)})`, mt('concrete', '#7a766c', .9));
  tambah(L, 'lemari', `box(0.8,0.3,1.1) | bevel(vertical,0.02) | move(-0.2,4.8,${f(zc)})`, mt('olive', '#4e5638', .6));
  [-.4, 0].forEach((x, k) => { tambah(L, `pintu${k}`, `box(0.38,0.01,1.04) | move(${f(x + .005)},4.645,${f(zc)})`, mt('olive', '#58603f', .55));
    tambah(L, `gagang${k}`, `box(0.02,0.03,0.12) | move(${f(x + (k ? -.15 : .15))},4.63,${f(zc)})`, BESI); });
  deret(-.4, 0, 3).forEach((x, k) => tambah(L, `kabelturun${k}`, polyTube([[x, 4.9, zc + R + .3], [x, 4.9, zc + .7], [x, 4.75, zc + .56]], .028), KABEL));
  tambah(L, 'poros', `pipe(0.35,0.32,0.6,segs=24) | move(-0.2,4.75,${f(zc + R + .25)})`, BAJA);
  return L;
}

/* MEJA PARANORMAL (ruang sesi pandang-jarak-jauh, kantor 70–80-an) — 023. Meja baja 1,5 × 0,75 m daun laminasi, laci gantung 3 + 3 gagang,
   kursi besi berjok vinil, 5 lembar kertas + 1 sketsa (bangunan, menara, garis air, lingkaran), 2 pensil kuning bersegi 6 + penghapus,
   lampu meja leher angsa, perekam kaset kecil (5 tombol), cangkir kopi, map arsip. */
function mejaParanormal() {
  const L = [], BAJA = mt('paint', '#6a6e64', .55), DAUN = mt('daun', '#a89478', .45), KERTAS = mt('kertas', '#d6d0c0', .85), GRAFIT = M('black', [.03, .03, .035], .6),
    PENSIL = mt('pensil', '#e8b830', .5), PENGHAPUS = mt('penghapus', '#e08a8a', .8), VINIL = mt('vinil', '#5a3a26', .5), HITAM = M('black', [.02, .02, .022], .5), H = .74;
  tambah(L, 'daun', `box(1.5,0.75,0.03) | bevel(vertical,0.01) | move(0,0,${f(H - .015)})`, DAUN);
  tambah(L, 'bingkai', `box(1.48,0.73,0.06) | cut(box(1.44,0.69,0.1)) | move(0,0,${f(H - .06)})`, BAJA);
  tambah(L, 'kakimeja', `box(0.04,0.04,${f(H - .06)},at=[(0,0,0),(1.4,0,0),(0,0.65,0),(1.4,0.65,0)]) | move(-0.7,-0.325,${f((H - .06) / 2)})`, BAJA);
  tambah(L, 'laci', `box(0.42,0.62,0.36) | move(0.49,0.02,${f(H - .24)})`, BAJA);
  deret(H - .12, H - .36, 3).forEach((z, k) => { tambah(L, `mukalaci${k}`, kotak(.4, .012, .105, .49, -.296, z), BAJA);
    tambah(L, `gagang${k}`, kotak(.12, .02, .014, .49, -.31, z + .02), LOGAM()); });
  // kursi
  tambah(L, 'jok', `box(0.44,0.42,0.06) | bevel(all,0.02,segs=2) | move(-0.2,-0.6,0.46)`, VINIL);
  tambah(L, 'sandaran', `box(0.42,0.05,0.3) | bevel(all,0.02,segs=2) | rot(-8,0,0) | move(-0.2,-0.4,0.76)`, VINIL);
  tambah(L, 'rangkakursi', `${polyTube([[-.4, -.78, 0], [-.4, -.78, .43], [-.4, -.42, .43], [-.4, -.4, .92]], .012)} | add(${polyTube([[0, -.78, 0], [0, -.78, .43], [0, -.42, .43], [0, -.4, .92]], .012)}) | add(${polyTube([[-.4, -.42, 0], [-.4, -.42, .43]], .012)}) | add(${polyTube([[0, -.42, 0], [0, -.42, .43]], .012)})`, BAJA);
  // kertas: tumpukan 5 lembar + lembar sketsa di depan
  deret(0, 4, 5).forEach(k => tambah(L, `kertas${k}`, `box(0.21,0.297,0.0008) | rot(0,0,${f(k * 2.5 - 5)}) | move(-0.45,0.12,${f(H + .0004 + k * .0008)})`, KERTAS));
  const zs = H + .0012, ox = -.15, oy = -.12;
  tambah(L, 'sketsa', `box(0.21,0.297,0.0008) | rot(0,0,6) | move(${ox},${oy},${f(zs - .0004)})`, KERTAS);
  const gores = [[[-.07, -.06], [-.07, .02], [-.02, .02], [-.02, -.06]], [[-.02, .02], [-.045, .05], [-.07, .02]], [[.02, -.06], [.03, .08], [.04, -.06]], [[-.09, -.09], [-.05, -.085], [0, -.095], [.05, -.085], [.09, -.09]], [[-.09, -.11], [-.04, -.105], [.02, -.115], [.09, -.108]]];
  gores.forEach((g, k) => tambah(L, `gores${k}`, polyTube(g.map(([x, y]) => [ox + x, oy + y, zs + .0006]), .0009), GRAFIT));
  tambah(L, 'lingkaran', `torus(0.025,0.0009,segs=24) | move(${f(ox + .06)},${f(oy + .07)},${f(zs + .0006)})`, GRAFIT);
  [[-.02, -.3, 20], [.05, -.27, -12]].forEach(([x, y, a], k) => { tambah(L, `pensil${k}`, `cyl(0.0038,0.16,segs=6,axis=x) | rot(0,0,${a}) | move${PT(x, y, H + .004)}`, PENSIL);
    tambah(L, `penghapus${k}`, `cyl(0.0036,0.012,segs=12,axis=x) | move(0.086,0,0) | rot(0,0,${a}) | move${PT(x, y, H + .004)}`, PENGHAPUS);
    tambah(L, `ujung${k}`, `cone(0.0038,0.0005,0.018,segs=6) | rot(0,-90,0) | move(-0.089,0,0) | rot(0,0,${a}) | move${PT(x, y, H + .004)}`, mt('kayupensil', '#d8b88a', .7)); });
  // lampu meja leher angsa
  tambah(L, 'kakilampu', `cyl(0.07,0.02,segs=28) | bevel(outer_rim,0.008) | move(-0.6,-0.2,${f(H + .01)})`, HITAM);
  tambah(L, 'leherlampu', polyTube(kurva([[-.6, -.2, H + .02], [-.6, -.2, H + .2], [-.55, -.25, H + .38], [-.47, -.25, H + .42]]), .008), LOGAM('#7a7c78', .4));
  tambah(L, 'kaplampu', `cone(0.075,0.03,0.11,segs=28) | cut(cone(0.07,0.025,0.11,segs=28) | move(0,0,-0.006)) | rot(0,130,0) | move(-0.42,-0.25,${f(H + .39)})`, HITAM);
  tambah(L, 'bohlam', `sphere(0.03,segs=14) | move(-0.43,-0.25,${f(H + .37)})`, NYALA());
  // perekam kaset kecil, cangkir, map
  tambah(L, 'perekam', `box(0.15,0.24,0.05) | bevel(vertical,0.01) | move(0.35,-0.2,${f(H + .025)})`, HITAM);
  tambah(L, 'tombolrekam', `box(0.018,0.028,0.012,at=[(0,0,0),(0.024,0,0),(0.048,0,0),(0.072,0,0),(0.096,0,0)]) | move(0.302,-0.07,${f(H + .052)})`, LOGAM());
  tambah(L, 'jendelakaset', kotak(.1, .06, .002, .35, -.24, H + .051), mt('kaset', '#5a5a5e', .3));
  tambah(L, 'cangkir', `cyl(0.04,0.09,segs=24) | cut(cyl(0.035,0.09,segs=24) | move(0,0,0.008)) | add(torus(0.025,0.006,segs=16) | rot(90,0,0) | move(0.045,0,0)) | move(0.58,0.15,${f(H + .045)})`, mt('cangkir', '#e8e2d4', .35));
  tambah(L, 'kopi', `cyl(0.035,0.002,segs=24) | move(0.58,0.15,${f(H + .075)})`, mt('kopi', '#3a2214', .2));
  tambah(L, 'map', `box(0.24,0.32,0.012) | bevel(vertical,0.004) | rot(0,0,-8) | move(0.12,0.18,${f(H + .006)})`, mt('cardboard', '#c8a870', .8));
  return L;
}

export const BENDA = { 'pemutar-pita': pemutarPita, kaset, 'pengeras-suara': pengerasSuara, 'patung-sandi': patungSandi, 'tabung-bom-kelelawar': tabungBomKelelawar,
  'hidung-merpati': hidungMerpati, 'papan-permainan': papanPermainan, 'peta-sutra': petaSutra, kompas, gergaji,
  'balok-paikrit': balokPaikrit, 'balok-es': balokEs, 'ukiran-elang': ukiranElang, 'alat-sadap': alatSadap, terowongan, 'meja-paranormal': mejaParanormal };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(BENDA)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit benda YT-Perang — "${k}" (dibuat oleh tools/forma/kit-benda.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(BENDA).length, 'aset →', OUT);
}
