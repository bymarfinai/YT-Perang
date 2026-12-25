// Kit 048 Pulau Wake (Desember 1941).
// Ukuran meter 1:1. Frame Sculta: x = lebar, DEPAN/moncong/haluan = -y, z = atas, tapak z = 0; di engine depan menghadap +z.
// Tanpa tulisan, nomor lambung, merek, atau lambang. Bentuk dari ciri umum, ukuran sebagian perkiraan.
//   meriam-pantai-5inci-41      meriam laut tua 5 inci laras 51 kaliber di alas beton terbuka (tanpa perisai). r_putar_* berputar di titik 0; r_laras_* (penyangga) mendongak di (0, 0, 1.62); r_tabung_* (laras) mundur saat menembak; r_pintu_* (pintu belakang) berengsel di (0.31, 1.24, 1.62)
//   peluru-5inci-41             satu peluru berdiri dengan gelang tembaga
//   kantong-mesiu-5inci-41      satu kantong mesiu kain bertali (tidur sepanjang y)
//   rak-peluru-5inci-41         rak kayu rendah berisi peluru dan kantong mesiu
//   barak-hancur-41             gudang kayu beratap seng yang roboh kena bom
//   kapal-perusak-tua-22        kapal perusak tua 102,6 m: geladak haluan pendek, sumur berisi torpedo di depan anjungan, dua cerobong, empat meriam tunggal
//   pengebom-cerutu-terbang-41  salinan stok pengebom-cerutu-41 tanpa roda dan torpedo (sedang terbang)
//   kapal-induk-kiri-berpola-41 salinan stok kapal-induk-pulau-kiri-39 supaya bisa ditanam tekstur (aset stoknya sendiri TIDAK diubah)
// Pakai: node tools/forma/kit-wake.mjs [kunci…] → forma-build → cek-kedip → tanam-tekstur
import fs from 'node:fs';
import * as F from './kit-alut-laut-alat.mjs';
const { pabrikRapi, tulis, ALAT: A, deretan, jumlah, kotak, silinder, bola, pipa, prismaX, prismaZ, bubut, bubutY, f, CAT, HITAM, BAJA, GELAP, KUNINGAN, dua, raga, tumpuk, tutupLama } = F;
export const DATA = {}, ASET = {}; const kapal = pabrikRapi(ASET, DATA);
const rgb = w => `(${[1, 3, 5].map(i => f(parseInt(w.slice(i, i + 2), 16) / 255)).join(',')})`;
const mat = (n, w, r = .8, m = 0) => `mat("${n}", color=${rgb(w)}, roughness=${r}, metallic=${m})`;
const BETON = mat('concrete', '#b3a78f', .95), ABU = mat('paint', '#69736f', .6, .3), TUA = mat('paint_tua', '#525b58', .65, .3), LOGAM = mat('iron', '#6d7072', .45, .7), KUNING = mat('brass', '#a8843c', .4, .7), KULIT = mat('leather', '#5f4229', .75), KAYU = mat('wood', '#8f6c44', .85), KAYU2 = mat('wood_tua', '#75583a', .9), KAIN = mat('canvas', '#cbbd97', .95), ZAITUN = mat('paint_hijau', '#59603f', .65, .15), TEMBAGA = mat('brass_gelang', '#a4663a', .45, .6), SENG = mat('iron_seng', '#8b8f8a', .7, .4), KARAT = mat('iron_karat', '#7a5138', .9, .2), HANGUS = mat('wood_hangus', '#3a332c', .95), LUBANG = mat('black', '#0c0c0c', .95);
const kel = (n, r, fn, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * Math.PI / n; return fn(Math.cos(a) * r, Math.sin(a) * r, a * 180 / Math.PI); });
const inst = (nama, bentuk, bahan, at, rot) => `${nama} = inst(${bentuk} | ${bahan}, at=[${at.map(p => `(${p.map(f).join(',')})`).join(',')}]${rot ? `, rot=[${rot.map(p => `(${p.map(f).join(',')})`).join(',')}]` : ''}, name="${nama}")`;
const roda = (R, r, x, y, z, sb) => { const q = sb === 'x' ? '0,90,0' : '90,0,0'; return `torus(${f(R)},${f(r)},segs=30,rings=10) | add(cyl(${f(r * 1.9)},${f(r * 3)},segs=14)) | add(box(${f(R * 2)},${f(r * 1.1)},${f(r * 1.1)})) | add(box(${f(r * 1.1)},${f(R * 2)},${f(r * 1.1)})) | rot(${q}) | move(${f(x)},${f(y)},${f(z)})`; };
const Zt = 1.62, BY = (p, seg = 36) => bubutY(p.map(([r, y]) => [r, -y]), 0, 0, Zt, seg);   // bubutY: arah + = ke depan (-y); di sini y ditulis apa adanya

ASET['meriam-pantai-5inci-41'] = () => {
  const L = ['# lukis: {"px": 2048, "besar": true}'], add = (n, b, m) => L.push(`${n} = ${b} | ${m}`);
  add('alas_beton', bubut([[0, -.35], [3.05, -.35], [3.05, .16], [2.98, .24], [1.62, .24], [1.55, .30], [0, .30]], 48), BETON);
  add('cincin_dudukan', bubut([[0, .27], [1.16, .27], [1.16, .37], [1.02, .41], [0, .41]], 48), LOGAM);
  L.push(inst('baut_dudukan', `cyl(.045,.09,segs=6)`, LOGAM, kel(16, 1.09, (x, y) => [x, y, .40])));
  // bagian berputar: kaki kerucut, garpu dua pipi, panggung pembidik
  add('r_putar_kaki', bubut([[0, .42], [.84, .42], [.84, .54], [.66, .62], [.50, .82], [.46, .98], [.62, 1.04], [.62, 1.12], [0, 1.12]], 40), ABU);
  add('r_putar_garpu', `${prismaX([[-.44, 1.08], [-.26, 1.62], [-.18, 1.80], [.18, 1.80], [.26, 1.62], [.52, 1.08]], .37, .50)} | add(${prismaX([[-.44, 1.08], [-.26, 1.62], [-.18, 1.80], [.18, 1.80], [.26, 1.62], [.52, 1.08]], -.50, -.37)})`, ABU);
  add('r_putar_tutup_poros', `${silinder(.15, .1, .54, 0, Zt, 'x', 24)} | add(${silinder(.15, .1, -.54, 0, Zt, 'x', 24)})`, LOGAM);
  for (const s of [-1, 1]) {
    const k = s < 0 ? 'ki' : 'ka';
    add(`r_putar_panggung_${k}`, `${kotak(.62, 1.5, .05, s * 1.0, .55, .70, .01)} | add(${kotak(.10, .12, .10, s * .74, .2, .66)}) | add(${kotak(.10, .12, .10, s * .74, .9, .66)})`, TUA);
    add(`r_putar_lengan_${k}`, pipa([[s * .5, .1, .86], [s * .74, .2, .68]], .05), TUA);
    add(`r_putar_lengan2_${k}`, pipa([[s * .46, .3, .9], [s * .74, .9, .68]], .045), TUA);
    add(`r_putar_tiang_kursi_${k}`, silinder(.035, .42, s * 1.0, .95, .93, 'z', 14), LOGAM);
    add(`r_putar_kursi_${k}`, `${kotak(.36, .34, .07, s * 1.0, .95, 1.17, .03)}`, KULIT);
    add(`r_putar_kotak_roda_${k}`, kotak(.2, .62, .2, s * .62, .28, 1.46, .03), ABU);
    add(`r_putar_poros_roda_${k}`, silinder(.028, .26, s * .8, .48, 1.50, 'x', 12), LOGAM);
    add(`r_putar_roda_${k}`, roda(.17, .016, s * .93, .48, 1.50, 'x'), KUNING);
    add(`r_putar_gagang_${k}`, silinder(.018, .12, s * 1.0, .48, 1.66, 'x', 12), KAYU);
    add(`r_putar_teropong_${k}`, `${silinder(.045, .90, s * .96, .06, 1.98, 'y', 18)} | add(${silinder(.06, .1, s * .96, -.42, 1.98, 'y', 18)}) | add(${silinder(.055, .08, s * .96, .53, 1.98, 'y', 18)})`, TUA);
    add(`r_putar_dudukan_teropong_${k}`, pipa([[s * .5, 0, 1.76], [s * .7, 0, 1.90], [s * .96, 0, 1.96]], .032), LOGAM);
  }
  // laras: selongsong luncur, badan laras bertingkat, silinder tolak balik, pintu belakang
  add('r_laras_selongsong', BY([[0, -.98], [.27, -.98], [.30, -.94], [.30, .62], [.27, .66], [0, .66]]), ABU);
  add('r_tabung_badan', BY([[0, -5.12], [.062, -5.12], [.062, -5.28], [.128, -5.28], [.135, -5.24], [.128, -5.12], [.108, -4.98], [.122, -3.2], [.150, -2.55], [.158, -2.5], [.172, -1.6], [.212, -1.5], [.232, -.985], [0, -.985]]), TUA);
  add('r_tabung_lubang', `cyl(.061,.03,segs=24,axis=y) | move(0,-5.137,${Zt})`, LUBANG);
  add('r_laras_poros', silinder(.12, .72, 0, 0, Zt, 'x', 24), LOGAM);
  add('r_laras_tolak_balik', `${silinder(.095, 1.55, .13, -.28, Zt + .36, 'y', 22)} | add(${silinder(.095, 1.55, -.13, -.28, Zt + .36, 'y', 22)}) | add(${kotak(.42, .16, .16, 0, .38, Zt + .34, .03)}) | add(${kotak(.42, .16, .16, 0, -.86, Zt + .34, .03)})`, ABU);
  add('r_laras_ujung_tolak', `${silinder(.06, .16, .13, -1.12, Zt + .36, 'y', 18)} | add(${silinder(.06, .16, -.13, -1.12, Zt + .36, 'y', 18)})`, LOGAM);
  add('r_tabung_pangkal', BY([[0, .665], [.25, .665], [.27, .70], [.27, 1.16], [.24, 1.20], [.105, 1.20], [.105, .9], [0, .9]]), TUA);
  add('r_tabung_kamar', `cyl(.104,.02,segs=24,axis=y) | move(0,.915,${Zt})`, LUBANG);
  add('r_laras_busur_gigi', `${prismaX([[-.36, Zt - .28], [-.24, Zt - .46], [0, Zt - .53], [.24, Zt - .46], [.36, Zt - .28]], .15, .22)}`, LOGAM);
  // pintu belakang (part sendiri supaya bisa dibuka): engsel di sisi kanan (x = +.3, y = 1.2)
  add('r_pintu_sumbat', BY([[0, 1.02], [.095, 1.02], [.10, 1.06], [.10, 1.215], [.20, 1.22], [.20, 1.29], [.08, 1.32], [0, 1.32]], 30), LOGAM);
  add('r_pintu_lengan', `${kotak(.34, .06, .12, .17, 1.27, Zt, .015)} | add(${silinder(.04, .26, .31, 1.24, Zt, 'z', 16)})`, LOGAM);
  add('r_pintu_tuas', pipa([[0, 1.33, Zt], [-.06, 1.37, Zt + .06], [-.20, 1.38, Zt + .22]], .018), KUNING);
  return L;
};
const PELURU = (z = 0) => bubut([[0, z], [.056, z], [.0625, z + .02], [.0625, z + .30], [.058, z + .37], [.045, z + .44], [.025, z + .50], [.014, z + .52], [0, z + .52]], 26);
ASET['peluru-5inci-41'] = () => ['# lukis: {"px": 1024}', `badan = ${PELURU()} | ${ZAITUN}`, `gelang = ${bubut([[.055, .05], [.0655, .055], [.0655, .085], [.055, .09]], 26)} | ${TEMBAGA}`, `hidung = ${bubut([[0, .505], [.016, .505], [.016, .545], [.008, .56], [0, .56]], 16)} | ${KUNING}`];
const KANTONG = bubutY([[0, -.36], [.035, -.36], [.062, -.33], [.068, -.2], [.062, -.12], [.069, 0], [.062, .12], [.068, .2], [.062, .33], [.035, .36], [0, .36]], 0, 0, .069, 20);
ASET['kantong-mesiu-5inci-41'] = () => ['# lukis: {"px": 1024}', `kain = ${KANTONG} | ${KAIN}`, inst('tali', `torus(.0625,.005,segs=24,rings=8) | rot(90,0,0)`, mat('canvas_tali', '#8a7a55', .9), [[0, -.12, .069], [0, .12, .069], [0, -.315, .069], [0, .315, .069]]), `pegangan = ${pipa([[0, .35, .10], [0, .40, .12], [0, .42, .07], [0, .36, .045]], .009)} | ${mat('canvas_tali2', '#8a7a55', .9)}`];
ASET['rak-peluru-5inci-41'] = () => {
  const at = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) if (!(i === 5 && j === 1)) at.push([-.5 + i * .2, -.12 + j * .2, .135]);
  const L = ['# lukis: {"px": 1024, "besar": true}', inst('bilah_lantai', kotak(1.36, .11, .035, 0, 0, 0, .006), KAYU, deretan(-.26, .26, 5).map(y => [0, y, .115])), `kaki = ${kotak(.07, .66, .09, -.55, 0, .045)} | add(${kotak(.07, .66, .09, .55, 0, .045)}) | ${KAYU2}`];
  L.push(inst('tiang_rak', kotak(.06, .06, .42, 0, 0, .34, .008), KAYU2, [[-.655, -.24, 0], [.655, -.24, 0], [-.655, .24, 0], [.655, .24, 0]]), inst('palang', kotak(1.25, .03, .07, 0, 0, 0, .006), KAYU, [[0, -.24, .48], [0, .24, .48]]), inst('palang_sisi', kotak(.03, .42, .07, 0, 0, 0, .006), KAYU, [[-.655, 0, .36], [.655, 0, .36]]));
  L.push(inst('peluru', PELURU(), ZAITUN, at), inst('gelang', bubut([[.055, .05], [.0655, .055], [.0655, .085], [.055, .09]], 22), TEMBAGA, at), inst('hidung', bubut([[0, .505], [.016, .505], [.016, .545], [.008, .56], [0, .56]], 14), KUNING, at));
  L.push(inst('kantong', KANTONG, KAIN, [[.92, 0, .0], [1.075, .02, .0], [1.23, -.02, .0], [.995, .01, .122], [1.15, 0, .122]], [[0, 0, 2], [0, 0, -3], [0, 0, 4], [0, 0, 1], [0, 0, -2]]));
  return L;
};
ASET['barak-hancur-41'] = () => {
  const L = ['# lukis: {"px": 2048, "besar": true}'], add = (n, b, m) => L.push(`${n} = ${b} | ${m}`);
  let s = 48; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  add('lantai', kotak(6, 10, .22, 0, 0, .08, .03), BETON);
  // tiang yang masih tegak, makin pendek/miring ke arah titik ledak (+x, -y)
  const T = [[-2.8, -4.6, 2.9, 4, 0], [-2.8, -2.3, 3.1, -3, 2], [-2.8, 0, 3.1, 2, -1], [-2.8, 2.3, 3.1, 0, 2], [-2.8, 4.7, 3.1, 1, 0], [2.8, 4.7, 3.0, 3, -2], [2.8, 2.3, 2.6, 9, 3], [2.8, 0, 1.4, 14, -8], [2.8, -2.4, .8, -10, 6], [0, 4.75, 3.5, 0, 1]];
  T.forEach(([x, y, h, a, b], i) => add('tiang_' + i, `box(.16,.16,${h}) | move(0,0,${f(h / 2)}) | rot(${b},${a},0) | move(${x},${y},.18)`, i > 6 ? HANGUS : KAYU2));
  add('balok_kiri', `box(.13,9.4,.16) | rot(1.5,0,0) | move(-2.85,.05,3.2)`, KAYU2);
  add('kuda1', `box(.12,.14,3.4) | rot(0,62,0) | move(-1.45,4.72,3.85) | add(box(.12,.14,3.3) | rot(0,-60,0) | move(1.4,4.72,3.8))`, KAYU2);
  add('kuda2', `box(.12,.14,3.4) | rot(0,62,0) | move(-1.45,2.35,3.85) | add(box(.12,.14,2.2) | rot(0,-50,0) | move(.85,2.35,3.95))`, KAYU2);
  add('kuda3', `box(.12,.14,4.3) | rot(24,55,8) | move(-1.0,-1.2,1.9)`, HANGUS); add('kuda4', `box(.12,.14,4.0) | rot(-30,-68,20) | move(1.2,-2.2,1.05)`, HANGUS);
  // dinding papan kiri dan belakang: papan berselang, sebagian putus
  const pp = []; for (let i = 0; i < 31; i++) { const y = -4.55 + i * .3, h = Math.max(.5, 2.95 - Math.max(0, -1.2 - y) * .62 - r() * .5 * (y < 0)); pp.push(`box(.035,.27,${f(h)}) | move(${f(-2.915 - .008 * (i % 2))},${f(y)},${f(.2 + h / 2)})`); }
  for (let k = 0; k < 3; k++) add('papan_kiri_' + k, jumlah(pp.filter((_, i) => i % 3 === k)), [KAYU, KAYU2, mat('wood_abu', '#8d8069', .9)][k]);
  const pb = []; for (let i = 0; i < 18; i++) { const x = -2.6 + i * .3, h = 3.0 + (2.8 - Math.abs(x)) * .42 - (x > 1 ? r() * 1.6 : r() * .1); pb.push(`box(.27,.035,${f(h)}) | move(${f(x)},${f(4.84 + .008 * (i % 2))},${f(.2 + h / 2)})`); }
  for (let k = 0; k < 2; k++) add('papan_belakang_' + k, jumlah(pb.filter((_, i) => i % 2 === k)), [KAYU, KAYU2][k]);
  // seng bergelombang: sebagian masih di atap kiri, sebagian terlipat di lantai
  const gel = (w, amp = .025, n = 40, tb = .012) => { const a = deretan(0, n, n + 1).map(i => [f(-w / 2 + w * i / n), f(amp * Math.sin(i * Math.PI / 2))]); return [...a, ...a.slice().reverse().map(([x, z]) => [x, f(z - tb)])]; };
  const seng = (w, l) => `extrude2d([${gel(w).map(p => `(${p[0]},${p[1]})`).join(',')}], z0=${f(-l / 2)}, z1=${f(l / 2)}) | rot(90,0,90)`;
  [[-1.6, 3.9, 3.86, 28, 0, 0, 3.2, 1.9], [-1.6, 2.1, 3.9, 27, 2, 3, 3.2, 1.9], [-1.75, .4, 3.62, 33, -5, 5, 2.8, 1.8], [-1.2, -2.0, 1.3, 48, 14, 24, 3.0, 1.8], [1.0, -3.1, .72, 16, -8, -30, 2.8, 1.8], [1.7, .4, 1.05, -24, 10, 12, 2.9, 1.8], [1.9, 3.0, 2.2, -52, 4, -6, 2.6, 1.8], [3.7, -2.2, .16, 5, 3, 40, 2.4, 1.6]].forEach(([x, y, z, a, b, c, l, w], i) => add('seng_' + i, `${seng(w, l)} | rot(${b},${-a},${c}) | move(${x},${y},${z})`, i > 2 && i % 2 ? KARAT : SENG));
  const serp = []; for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = .6 + r() * 3.8; serp.push(`box(.1,${f(.7 + r() * 1.3)},.04) | rot(${f(r() * 20 - 10)},${f(r() * 24 - 12)},${f(r() * 180)}) | move(${f(1 + Math.cos(a) * q)},${f(-2 + Math.sin(a) * q)},${f(.24 + r() * .34)})`); }
  add('serpihan_a', jumlah(serp.slice(0, 13)), KAYU2); add('serpihan_b', jumlah(serp.slice(13)), HANGUS);
  const drum = bubut([[0, 0], [.28, 0], [.29, .02], [.285, .28], [.3, .3], [.285, .32], [.285, .58], [.3, .6], [.285, .62], [.29, .87], [.28, .89], [0, .89]], 28);
  add('drum', `${drum} | move(-1.9,3.9,.2)`, ZAITUN); add('drum_guling', `${drum} | rot(90,0,34) | move(3.5,.8,.3)`, KARAT);
  return L;
};

const salin = (dari, buang) => () => fs.readFileSync(`assets/forma/src/${dari}.forma`, 'utf8').split('\n').slice(1).filter(l => l.trim() && !(buang && buang.test(l)));
ASET['pengebom-cerutu-terbang-41'] = salin('pengebom-cerutu-41', /^(kaki_|r_f[lr]_|r_rc_|pintu_[lr] |torpedo)/);
ASET['kapal-induk-kiri-berpola-41'] = salin('kapal-induk-pulau-kiri-39');

/* ---------- KAPAL PERUSAK TUA 1922 ---------- P 102,6 × L 9,2 (kelas Kamikaze/Hayate; susunan dari ciri umum) */
kapal('kapal-perusak-tua-22', { nama: 'Kapal perusak tua 1922', kelompok: 'Kapal perusak dan pengawal', acuan: 'Kelas Kamikaze (Hayate) (102,6 × 9,2 m, sarat 2,9 m)', tahun: 1922, ukuran: [9.4, 102.6, 27], draf: 3 }, K => {
  const c = CAT('#6b757a', .6); K.warna = { lam: c, atas: c, dek: F.DEK_H, bawah: F.MERAH_LUNAS, garis: GELAP };
  raga(K, { L: 102.6, B: 9.2, D: 5.9, T: 3, dek: [[0, 9.4], [.19, 7.9], [.19, 5.9], [.6, 5.7], [1, 5.7]], hal: 'gunting', bur: 'jelajah', gemuk: .15 });
  const m = A.meriamSatu(.075, 4.6, 2.1, c);
  K.pasangPart('m1', m, [0, .125, undefined, 0], ['y', -2.3, 2.3]); K.pasangPart('m2', m, [0, .475, 8.3, 0], ['y', -3, 3]); K.pasangPart('m3', m, [0, .755, 8.3, 180], ['y', -3, 3]); K.pasangPart('m4', m, [0, .875, undefined, 180], ['y', -2.4, 2.4]);
  K.pasangPart('torpedo1', A.torpedoTabung(2, { L: 6.4, cat: c }), [0, .232, 5.95, 0], ['y', -1.9, 1.9]);
  const z = tumpuk(K, [['rumah', .272, .345, 5.6, 2.4, { z: 5.9, bulat: [2, .6], tingkap: [[1.4, 4]], pintu: 1, pagar: true }], ['anjungan1', .277, .332, 4.8, 2.3, { bulat: [1.9, .5], tingkap: [[1.3, 3]], pagar: true }], ['anjungan2', .279, .322, 5.4, 2.1, { bulat: [2, .4], jend: { z: .85, h: .85, sisi: .8, tiang: .8 }, pagar: true }]]);
  K.radar('pengukur', A.pengukur(2.4, c), [0, .3, z]);
  K.tiang('tiang1', .338, 20, { z: 8.3, r: .2, kaki: 2.2, andang: [[12, 5]] });
  K.blok('rumah_ketel', .365, .555, 5, 1.8, { z: 5.8, bulat: [.8, .8], tingkap: [[1, 7]], pagar: true });
  K.cerobong('cerobong1', .405, 8.2, 1.35, 2.3, { z: 7.5, topi: .8, pipa: 2, tudung: true }); K.cerobong('cerobong2', .525, 7.6, 1.35, 1.8, { z: 7.5, topi: .8, pipa: 2, tudung: true });
  K.blok('alas_m2', .455, .495, 3.6, .8, { z: 7.5, bulat: [.6, .6], tempelan: false });
  K.pasangPart('torpedo2', A.torpedoTabung(2, { L: 6.4, cat: c }), [0, .605, 5.75, 0], ['y', -1.9, 1.9]); K.pasangPart('torpedo3', A.torpedoTabung(2, { L: 6.4, cat: c }), [0, .69, 5.75, 180], ['y', -1.9, 1.9]);
  K.blok('rumah_belakang', .735, .83, 4.6, 2.55, { z: 5.7, bulat: [.8, 1], tingkap: [[1.3, 4]], pintu: 1, pagar: true }); K.tiang('tiang2', .8, 14, { z: 8.2, r: .15, andang: [[10, 3.4]] });
  K.pasang('sorot', A.sorot(.45, c), [[0, .648, 7.9, 180]]); K.blok('alas_sorot', .64, .656, 1.6, 2.2, { z: 5.7, bulat: [.3, .3], tempelan: false });
  K.sekoci(dua([[3.7, .4, 6.9], [3.7, .56, 6.9]]), { L: 6, B: 1.6 }); K.pasang('bom_dalam', A.relBomDalam(), dua([[1.8, .955]]));
  tutupLama(K, { pagar: [[.03, .185], [.2, .98]], tingkap: [[.05, .18, 8, 1.6], [.22, .95, 28, 1.2]], jangkar: [.05, 1.8, .9], palka: [[0, .06], [0, .93]], x: [1.8], R: 1.3, tk: 3, c: 2 });
});
/* AKHIR */
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-wake.mjs', ASET);
