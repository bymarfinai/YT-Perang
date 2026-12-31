#!/usr/bin/env node
// Kit episode 068 (Zero yang rusak, Guadalcanal ke Rabaul 1942): kokpit berkaca pecah, dua gunung berapi dilihat dari udara, helm terbang robek.
// Pakai: node tools/forma/kit-zero.mjs [kunci…]. Hidung −y, z atas, meter. Tanpa bulatan merah, lambang, dan tulisan.
import { pabrikCerita, tulisCerita, acak, gunung, lembar, gab, kotak, silinder, bola, badan, deret, CAT, M, hex, HITAM, f, P } from './alat-cerita.mjs';
import { dasarPemburu, panel, jamGerak, kotakGas, rodaTrim, radio, luwes, pipaH, kump, KUSUT, ALU, KARET, BENING, SABUK } from './alat-kokpit.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '068 Zero', L3 = L => `[${L.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}]`;

/* ================= 1. KOKPIT ================= */
// r_kacapecah = kaca depan berlubang (selalu ada) · r_kacautuh = kaca utuh, 1 cm di luarnya: tampak dulu, disembunyikan tepat waktu peluru masuk.
// r_bensin (z 0 penuh → −4,363 kosong) · r_tinggia/r_tinggib · r_gas1–3 · r_kanopi geser · r_tongkat · r_luar = kulit luar, sembunyikan kalau kamera di dalam.
buat('kokpit-pemburu-lincah-pecah-42', { nama: 'Kokpit pemburu lincah, kaca pecah', kelompok: KEL, acuan: 'Kokpit A6M2 (letak jam dan lubang kaca perkiraan)', tahun: 1942, halus: 32, buka: ['luar'], lukis: { keluarga: 'udara', px: 2048, lepas: 'kanopi|tongkat|pedal|bensin|tinggi|gas|kaca', bagian: { tudung: { aus: -2 }, ...Object.fromEntries('panel panel_tepi panel_bawah panel_bawah_tepi panel_sakelar panel_bawah_sakelar bidik senapan senapan_laras gas1_gagang gas2_gagang gas3_gagang gas_kotak tudung_tepi konsol_atas konsol_kenop radio_a hidung'.split(' ').map(k => [k, { pola: 'polos' }])) } } }, K => {
  const ABU = CAT('#a7aa92', .6), DLM = CAT('#6a7350', .74), TUA = CAT('#39442f', .72);
  const { kaca } = dasarPemburu(K, { st: [[-.95, .42, .74, 1, .78], [-.5, .43, .8, 1, .78], [.1, .43, .84, 1, .78], [.65, .41, .82, 1, .78], [1.0, .385, .8, 1, .8]], dalam: DLM, tua: TUA, luar: ABU, gading: [-.7, -.35, 0, .35, .7],
    depan: { A: [.13, -.88, 1.06], B: [.1, -.42, 1.43], y: -.36, w: .405, h: .45 }, kanopi: [[-.345, .405, .448, 1.01, .82], [-.1, .412, .475, 1.01, .82], [.15, .414, .485, 1.01, .82], [.42, .408, .478, 1.01, .82], [.7, .39, .45, 1.01, .84]], rel: [2, 42, 72, 108, 138, 178], rk: .0095,
    punggung: null, hidung: [[-3.35, .4, .4, .52, 0], [-3.25, .52, .52, .52, 0], [-2.9, .555, .555, .52, 0], [-2.35, .55, .55, .52, 0], [-2.3, .5, .52, .56, 0], [-1.6, .45, .52, .6, 0], [-.94, .42, .52, .64, 0]], sayap: [[.38, -1.75, 2.6, .22, .14], [2.6, -1.62, 2.2, .4, .125], [4.6, -1.5, 1.7, .6, .11]], kursi: [0, .2, .5], lebarKursi: .4, konsol: .355 });
  K.add('hidung_tudung', badan([[-3.37, .41, .41, .52, 0], [-3.26, .53, .53, .52, 0], [-2.9, .565, .565, .52, 0], [-2.38, .56, .56, .52, 0]], { n: 2, seg: 44 }), CAT('#25282d', .5));
  // rumah kaca belakang: banyak bingkai
  const bl = [[.75, .385, .445], [1.05, .36, .43], [1.35, .32, .395], [1.65, .27, .34], [1.95, .2, .26], [2.25, .1, .14]], tt = ([y, w, h], a) => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3); return [w * Math.sign(c) * Math.abs(c) ** .84, y, 1.01 + h * Math.abs(s) ** .84]; };
  K.add('belakang_kaca', `sheet(${L3(bl.map(q => deret(1, 179, 21).map(a => tt(q, a))))}, t=.007)`, BENING); K.add('belakang_rangka', kump([...bl.map(q => pipaH(deret(1, 179, 21).map(a => tt(q, a)), .0095, 7)), ...[1, 45, 90, 135, 179].map(a => pipaH(bl.map(q => tt(q, a)), .008, 7))]), TUA);
  K.add('punggung', `sheet(${L3([.72, 1.2, 1.9, 2.6, 3.3].map((y, i) => deret(-1, 1, 11).map(k => [k * [.4, .37, .28, .18, .1][i], y, 1.0 + [.02, .02, .03, .06, .05][i] * (1 - k * k)])))}, t=.012)`, ABU);
  // papan jam
  const y = -.62; panel(K, 'panel', { y, tepi: [[-.33, .5], [.33, .5], [.385, .62], [.385, .85], [.27, .945], [-.27, .945], [-.385, .85], [-.385, .62]], jam: [[.105, .84, .048, -30], [0, .845, .05, 0], [-.105, .84, .048, 80], [.105, .725, .046, 20], [0, .725, .05, -60], [-.105, .725, .046, 45], [.06, .615, .036, 80], [-.04, .615, .036, 5], [-.14, .615, .036, -60], [.16, .615, .036, 33], [.2, .7, .03, -20], [-.2, .7, .03, 100]], sakelar: deret(-.26, .26, 9).map(x => [x, .54]) });
  jamGerak(K, 'tinggi', [.296, y + .006, .73], .056, { jenis: 'tinggi' }); jamGerak(K, 'bensin', [-.296, y + .006, .73], .056, { jenis: 'bensin' });
  panel(K, 'panel_bawah', { y: -.57, tepi: [[-.13, .3], [.13, .3], [.13, .48], [-.13, .48]], jam: [[-.065, .42, .032, 20], [.03, .42, .032, -20]], sakelar: deret(-.1, .1, 6).map(x => [x, .34]) });
  // dua pangkal senapan menembus atas papan jam: ciri kokpit ini
  [-1, 1].forEach(s => { const x = s * .165; K.add('senapan', gab([kotak(.062, .36, .075, x, -.56, .995, .008), kotak(.05, .1, .055, x, -.37, .992, .01), silinder(.026, .05, x, -.31, .992, 'y', 16), kotak(.024, .16, .02, x, -.52, 1.04, .004)]), KUSUT); K.add('senapan_laras', silinder(.02, .4, x, -.9, 1.0, 'y', 14), HITAM); K.add('senapan_tuas', gab([silinder(.007, .07, x - s * .05, -.45, 1.0, 'x', 12), bola(.014, .014, .014, x - s * .088, -.45, 1.0, 14)]), ALU); });
  K.add('bidik', gab([kotak(.08, .15, .06, 0, -.6, 1.04, .012), silinder(.028, .03, 0, -.58, 1.08, 'z', 24), silinder(.012, .1, .055, -.6, 1.06, 'y', 12)]), KUSUT); K.add('bidik_kaca', `${kotak(.075, .004, .1, 0, 0, 0, .001)} | rot(-42,0,0) | move(0,-.6,1.14)`, BENING);
  kotakGas(K, 'gas', [.34, -.2, .82], { l: .24, w: .08 }); rodaTrim(K, 'trim', [.29, .12, .72], .065); radio(K, 'a', [-.34, .15, .85], [.09, .22, .1], '1');
  // kaca depan: kacanya diganti versi utuh (part) dan versi pecah (part)
  K.isi = K.isi.filter(q => !/^depan_(kaca|samping)$/.test(q.nama));
  const R = acak(68), tepi = [], TE = kaca.sisi, kaki = (F, a0, b0, c, l, m) => { const a = F(a0), b = F(b0), T = (p, k) => p.map((v, i) => v + (c[i] - v) * k); return `sheet(${L3([[a, b], [T(a, l * .5), T(b, m * .5)], [T(a, l), T(b, m)]])}, t=.006)`; };
  const kel = t => { const q = ((t % 1) + 1) % 1 * 4, u = q % 1; return [[-1 + 2 * u, 0], [1, u], [1 - 2 * u, 1], [-1, 1 - u]][Math.floor(q)]; };
  // tengah: lubang besar di kanan pilot (−x), pecahan masih menempel di bingkai
  const pecah = (F, c, n, hilang) => { for (let i = 0; i < n; i++) { const l = .12 + .5 * R(), m = .12 + .5 * R(); if (R() < hilang) continue; tepi.push(kaki(F, (i + .05) / n, (i + .95) / n, c, l, m)); } };
  pecah(q => { const [u, v] = kel(q); return kaca(u * .985, .01 + v * .98); }, kaca(-.25, .52), 24, .12);
  // samping kanan pilot: separuh hilang
  pecah(q => { const [u, v] = kel(q); return TE(-1, .015 + (u + 1) / 2 * .97, .015 + v * .97); }, TE(-1, .45, .5), 24, .2);
  const RETAK = M('clearglass', hex('#f2f8f8'), .35); K.add('r_kacapecah_keping', kump(tepi), M('clearglass', hex('#dbe9ea'), .12));
  // samping kiri pilot: utuh tapi retak dari dua lubang peluru
  K.add('r_kacapecah_kiri', `sheet(${L3(deret(0, 1, 9).map(v => deret(0, 1, 7).map(u => TE(1, u, v))))}, t=.007)`, BENING);
  const retak = []; [[.38, .42, .3], [.7, .72, .2]].forEach(([u, v, l]) => { deret(0, 1, 12).slice(0, 11).forEach(k => { const a = k * 6.283 + R() * .4, m = l * (.5 + .8 * R()), T = [0, .35, .7, 1].map(q => { const b = a + (R() - .5) * .5 * q; return TE(1, Math.min(.98, Math.max(.02, u + Math.cos(b) * (.04 + q * m))), Math.min(.98, Math.max(.02, v + Math.sin(b) * (.05 + q * m)))).map((w, i) => w - (i ? 0 : .004)); }); retak.push(pipaH(T, .0009, 4)); }); [.05, .11].forEach(q => retak.push(pipaH(deret(0, 340, 13).map(a => { const p = TE(1, u + Math.cos(a / 57.3) * q * (.85 + .3 * R()), v + Math.sin(a / 57.3) * q * 1.3 * (.85 + .3 * R())); return [p[0] - .004, p[1], p[2]]; }), q < .1 ? .003 : .0009, 5))); });
  K.add('r_kacapecah_retak', kump(retak), RETAK); K.poros.kacapecah = [0, 0, 0];
  K.add('r_kacautuh_tengah', `sheet(${L3([0, .5, 1].map(v => [-1, 0, 1].map(u => kaca(u * .99, v, -.012))))}, t=.006)`, BENING); K.add('r_kacautuh_samping', kump([-1, 1].map(s => `sheet(${L3(deret(0, 1, 9).map(v => { const b = deret(0, 1, 7).map(u => TE(s, u, v).map((w, i) => w + (i === 0 ? s * .012 : i === 2 ? .004 : 0))); return s > 0 ? b : b.reverse(); }))}, t=.006)`)), BENING); K.poros.kacautuh = [0, 0, 0];
  // kepingan jatuh di tudung, kursi, dan lantai
  const jatuh = [...deret(0, 1, 9).map(() => [(R() - .5) * .5, -.72 + .12 * R(), 1.045 - .02 * R()]), ...deret(0, 1, 7).map(() => [(R() - .5) * .26, .06 + .2 * R(), .605]), ...deret(0, 1, 8).map(() => [(R() - .5) * .4, -.35 + .3 * R(), .162])];
  K.add('r_kacapecah_serpih', kump(jatuh.map(([x, y, z]) => `sheet([[(0,0,0),(${f(.014 + .022 * R())},.003,0)],[(.004,${f(.012 + .02 * R())},0),(${f(.012 + .012 * R())},${f(.012 + .02 * R())},.002)]], t=.004) | rot(${f(R() * 16 - 8)},${f(R() * 16 - 8)},${f(R() * 360)}) | move${P(x, y, z)}`)), M('clearglass', hex('#dbe9ea'), .12));
  K.add('kertas_peta', `${lembar(9, 7, (u, v) => [(u - .5) * .13, (v - .5) * .17, .006 * Math.sin(u * 5 + v * 3)], .003)} | rot(-8,0,12) | move(-.33,.02,.823)`, M('paper', hex('#d9cfae'), .95));
  void luwes; void KARET; void SABUK;
});

/* ================= 2. GUNUNG BERAPI DARI UDARA ================= */
// Skala 1 : 100 (tinggi 15 satuan = 1.500 m); besar-kecilkan di adegan. Permukaan laut z = 0, kaki pulau turun sampai −0,8 supaya garis pantai dibuat oleh laut adegan. titik.asap = mulut kawah.
const berapi = (K, { benih, Rk, T, kawah, dalam, curam, sobek, anak }) => {
  const N = (a, r, k, s) => .5 + .5 * gunung(Math.cos(a) * r * k + 40, Math.sin(a) * r * k + 40, 4, benih + s), pantai = a => Rk * (.86 + .3 * N(a, 1, 1.3, 1)), bibir = a => kawah * (.9 + .25 * N(a, 1, 2, 2));
  const tinggi = (a, r) => { const P0 = pantai(a), B = bibir(a), sb = Math.max(0, Math.cos(a - sobek[0])) ** 8 * sobek[1], tb = T * (.95 + .1 * N(a, 1, 3, 3)) - sb * dalam * .55; if (r < B) { const q = r / B; const ds = T * .97 - dalam; return ds + (tb - ds) * q ** 2.6; }
    const q = Math.min(1.25, (r - B) / (P0 - B)), alur = Math.sqrt(Math.sin(a * 9 + 3 * N(a, r, .12, 4) + q * 1.3) ** 2 + .02), m = Math.min(1, q * 2.4) * Math.max(0, 1 - q * .85); let z = tb * Math.max(0, 1 - q) ** curam - (.1 * T * (1 - alur) + .035 * T * (1 - Math.sqrt(Math.sin(a * 23 + 5 * N(a, r, .16, 8)) ** 2 + .04)) + .05 * T * (.5 - N(a, r, .3, 5))) * m * 1.25 + (q < 1 ? .25 * Math.min(1, q * 6) * (1 - q) : (1 - q) * 5); if (anak) { const x = Math.cos(a) * r - anak[0], y = Math.sin(a) * r - anak[1], d = Math.hypot(x, y); z += anak[3] * Math.exp(-((d / anak[2]) ** 2)) - (d < anak[2] * .3 ? anak[3] * .22 * (1 - d / anak[2] / .3) : 0); } return Math.max(-.8, z); };
  const batas1 = a => bibir(a), batas2 = a => bibir(a) * .6 + Rk * (.05 + .32 * N(a, 1, 9, 6)), batas25 = a => batas2(a) + Rk * (.05 + .22 * N(a, 1, 11, 9)), batas3 = a => pantai(a) * .955;
  const cincin = (n, r0, r1, nu, nv, w, d = 0) => K.add(n, lembar(nu, nv, (u, v) => { const a = u * (n === 'kawah' ? 6.274 : 6.2812), r = r0(a) + (r1(a) - r0(a)) * v; return [Math.cos(a) * r, Math.sin(a) * r, tinggi(a, r) + d]; }, .035), M('plaster', hex(w), .97));
  cincin('kawah', () => kawah * .24, batas1, 110, 14, '#7a6f66'); cincin('lereng_abu', batas1, a => batas2(a) * 1.02, 180, 22, '#5a5148'); cincin('lereng_semak', a => batas2(a) * .97, a => batas25(a) * 1.01, 190, 14, '#4d4a30', -.05); cincin('lereng_hijau', a => batas25(a) * .97, batas3, 200, 38, '#2f4120', -.1); cincin('pantai', a => batas3(a) * .985, a => pantai(a) * 1.05, 180, 6, '#4b463b', -.14);
  K.add('kubah_lava', `icosphere(1,subdiv=4) | deform("noise",amount=.28,scale=2.4,octaves=3,seed=${benih}) | scale(${f(kawah * .42)},${f(kawah * .38)},${f(dalam * .32)}) | move(${f(kawah * .05)},0,${f(T - dalam * .98)})`, M('plaster', hex('#3d3733'), .98));
  K.titik.asap = [[0, +(T - dalam * .7).toFixed(2), 0]];
};
buat('gunung-berapi-udara-lancip', { nama: 'Gunung berapi lancip dari udara', kelompok: KEL, acuan: 'Gunung berapi pulau tropis, bentuk umum, skala 1:100', tahun: 1942, halus: 40, lukis: { px: 2048 } }, K => berapi(K, { benih: 7, Rk: 34, T: 17, kawah: 3.1, dalam: 2.4, curam: 1.75, sobek: [-1.3, 1], anak: [17, -10, 4.2, 2.6] }));
buat('gunung-berapi-udara-lebar', { nama: 'Gunung berapi berkawah lebar dari udara', kelompok: KEL, acuan: 'Gunung berapi pulau tropis berkaldera, bentuk umum, skala 1:100', tahun: 1942, halus: 40, lukis: { px: 2048 } }, K => berapi(K, { benih: 23, Rk: 40, T: 11, kawah: 7.5, dalam: 4.6, curam: 1.3, sobek: [-2.0, 1.5], anak: [-20, -14, 5, 3.4] }));

/* ================= 3. HELM TERBANG ROBEK ================= */
// Kulit cokelat, robek di atas mata kanan. Dibangun 10× lalu dikecilkan. Muka −y, duduk di z = 0. r_kacamata bisa dilepas.
buat('helm-terbang-kulit-robek', { nama: 'Helm terbang kulit robek', kelompok: KEL, acuan: 'Helm terbang kulit musim panas 1940-an, bentuk umum', tahun: 1942, halus: 40, lukis: { px: 2048, lepas: 'kacamata', bagian: { lapisan: { pola: 'polos' } } } }, K => {
  const KULIT = M('leather', hex('#6d4527'), .72), KULIT_T = M('leather', hex('#4a2d1a'), .75), BULU = M('canvas', hex('#cdb98f'), .98), S = b => `(${b}) | scale(.1)`, k = L => `[${L.map(b => `(${b})`).join(',')}]`;
  const halus = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const ujung = az => { const q = Math.abs(az) / Math.PI; return 1.02 + 1.3 * halus(.2, .42, q) - .22 * halus(.55, .85, q); }; // panjang busur dari puncak ke tepi
  const titik = (az, v, d = 0) => { const s = v * ujung(az), th = Math.min(s, 1.5), z = s < 1.5 ? 1.18 * Math.cos(th) : 1.18 * Math.cos(1.5) - (s - 1.5) * 1.05, r = Math.sin(Math.min(th, 1.5)) * (1 - Math.max(0, s - 1.5) * .16) + d, ker = .012 * Math.sin(az * 9 + v * 7) * v + .02 * Math.sin(az * 4 + v * 11) * v; return [Math.sin(az) * (.93 * r + ker), -Math.cos(az) * (1.13 * r + ker), z + d * Math.cos(th) + 1.36]; };
  const cangkang = (d, t, n = 97) => lembar(n, 26, (u, v) => titik((u - .5) * 6.27, .1 + v * .9, d), t), R = acak(5);
  // robekan: garis bergerigi di atas mata kanan pemakai (−x)
  const sob = [], M1 = 15; deret(0, 1, M1).forEach(t => sob.push([-.42 + .84 * t, (.13 + .09 * R()) * Math.sin(Math.PI * Math.min(1, Math.max(.02, t))) ** .7 + .025 * (R() - .5)])); deret(1, 0, M1).slice(1, -1).forEach(t => sob.push([-.42 + .84 * t, -(.1 + .07 * R()) * Math.sin(Math.PI * t) ** .7 + .025 * (R() - .5)]));
  const arah = b => `${b} | rot(90,0,0) | rot(0,28,0) | rot(-22,0,0) | rot(0,0,${f(-24)}) | move(-.12,-.3,1.86)`;
  K.temp('robek', arah(`extrude2d([${sob.map(([x, y]) => `(${f(x)},${f(y)})`).join(',')}], z0=-.1, z1=1.4)`)); K.isi.unshift(...K.isi.splice(-1));
  K.add('kulit', S(`${cangkang(0, .035)} | cut(_robek)`), KULIT); K.add('lapisan', S(`${cangkang(-.045, .03)} | cut(_robek)`), BULU);
  // jahitan: tiga lajur dari dahi ke tengkuk, tepi berlapis
  const lajur = az => pipaH(deret(.1, .985, 22).map(v => titik(az, v, .018)), .016, 7); K.add('jahitan', S(k([-1.05, 1.05, -2.35, 2.35, Math.PI * .995].map(lajur))), KULIT_T);
  K.add('tepi', S(k([pipaH(deret(-3.1, 3.1, 90).map(a => titik(a, .995, -.012)), .035, 8)])), KULIT_T);
  K.add('kancing', S(bola(.23, .26, .075, 0, .02, 2.525, 24)), KULIT_T);
  // rumah telinga bulat
  [-1, 1].forEach(s => { K.add('telinga', S(`revolve([(0,0),(.34,0),(.36,.05),(.33,.12),(.22,.15),(.2,.11),(0,.1)], segs=36) | rot(0,${s * 90},0) | move(${f(s * .885)},.1,1.12)`), KULIT_T); K.add('telinga_pin', S(silinder(.05, .05, s * 1.0, .1, 1.12, 'x', 16)), ALU); });
  // tali dagu berumbai dengan gesper
  const tali = [titik(-1.35, 1, .02), [-.95, -.72, .22], [-.7, -.98, .05], [-.25, -1.15, .035], [.15, -1.12, .035]], tali2 = [titik(1.35, 1, .02), [.98, -.6, .2], [.95, -.95, .05], [.75, -1.3, .035]];
  const pita = T => { const Q = []; for (let i = 0; i < T.length - 1; i++) deret(0, 1, 7).slice(0, 6).forEach(u => Q.push(T[i].map((v, m) => v + (T[i + 1][m] - v) * u))); Q.push(T.at(-1)); const H = Q.map((_, i) => [0, 1, 2].map(m => { const j = Math.min(3, i, Q.length - 1 - i), A = Q.slice(i - j, i + j + 1); return A.reduce((s, q) => s + q[m], 0) / A.length; })); return `sheet(${L3(H.map((q, i) => { const a = H[Math.max(0, i - 1)], b = H[Math.min(H.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], p = Math.hypot(dx, dy) || 1; return [[q[0] - dy / p * .07, q[1] + dx / p * .07, q[2]], [q[0] + dy / p * .07, q[1] - dx / p * .07, q[2]]]; }))}, t=.03)`; };
  K.add('tali', S(k([pita(tali), pita(tali2)])), KULIT_T); K.add('gesper', S(`${kotak(.05, .22, .03, .16, -1.12, .06, .01)} | add(${kotak(.16, .03, .03, .1, -1.02, .06, .01)}) | add(${kotak(.16, .03, .03, .1, -1.22, .06, .01)})`), M('metal', hex('#b9a46a'), .35));
  // kacamata terbang di dahi atas: dua lensa, yang kanan retak
  const ka = b => S(`${b} | rot(-64,0,0) | move(0,-.6,2.47)`), bt = (r, s) => deret(0, 352, 33).map(a => a + (s > 0 ? 184 : 4)).map(a => [Math.cos(a / 57.3) * r * 1.12, 0, Math.sin(a / 57.3) * r * .9]);
  [-1, 1].forEach(s => { const g = P2 => P2.map(([x, y, z]) => [x + s * .36, y + .1 * ((x * s) > 0 ? (x * s) ** 2 * 2.4 : 0), z]); K.add('r_kacamata_bingkai', ka(pipaH(g(bt(.29, s)), .045, 9)), M('metal', hex('#8d8f8c'), .35)); K.add('r_kacamata_alas', ka(pipaH(g(bt(.3, s)).map(([x, y, z]) => [x, y + .07, z]), .05, 9)), KULIT_T); K.add('r_kacamata_kaca', ka(`${silinder(.27, .02, 0, 0, 0, 'y', 32)} | scale(1.12,1,.9) | move(${s * .36},.02,0)`), BENING); });
  K.add('r_kacamata_retak', ka(k(deret(0, 1, 9).slice(0, 8).map(t => { const a = t * 6.28 + R() * .5, l = .12 + .12 * R(); return pipaH([[-.36, -.005, .02], [-.36 + Math.cos(a) * l * .5, -.005, .02 + Math.sin(a + .2) * l * .5], [-.36 + Math.cos(a) * l, -.005, .02 + Math.sin(a) * l]], .004, 4); }))), M('clearglass', hex('#f2f8f8'), .35));
  K.add('r_kacamata_hidung', ka(pipaH([[-.06, 0, .03], [0, -.03, .06], [.06, 0, .03]], .03, 8)), ALU);
  const tk = [-1, 1].map(s => { const T = deret(0, 1, 16).map(t => { const a = s * (.8 + t * 2.32), v = .5 + .1 * Math.sin(t * 3); return [titik(a, v * 1.02 / ujung(a) * (1 + t * .5), .04), titik(a, (v * 1.02 / ujung(a) * (1 + t * .5)) + .075, .04)]; }); return `sheet(${L3(s > 0 ? T : T.map(q => q.reverse()))}, t=.03)`; });
  K.add('r_kacamata_tali', S(k(tk)), M('canvas', hex('#2f2c28'), .95)); K.poros.kacamata = [0, .2, .1];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-zero.mjs', ASET);
