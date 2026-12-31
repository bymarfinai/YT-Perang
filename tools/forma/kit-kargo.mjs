#!/usr/bin/env node
// Kit episode 075 (pesawat kargo di Baghdad 2003): pesawat dua mesin polos, versi sayap kiri robek, dan kokpit tiga awak.
// Pesawat dari stok tanker-dua-jet-11 (stoknya tidak diubah). Pakai: node tools/forma/kit-kargo.mjs [kunci…]. Hidung −y, z atas, meter. Tanpa logo dan tulisan.
import { pabrikCerita, tulisCerita, hancur, acak, gab, kotak, silinder, pipa, deret, CAT, M, hex, HITAM, f, P } from './alat-cerita.mjs';
import { DATA as TANKER } from './kit-alut-besar-3.mjs';
import { panel, kursi, setir, pedal, rodaTrim, radio, luwes, pipaH, kump, jamGerak, lampuPeringatan, tuasMesin, sakelarBesar, kacaDatar, KUSUT, ALU, KARET, HIJAU_TUA } from './alat-kokpit.mjs';
import { bacaStok, pelatRobek } from './alat-bangkai.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '075 Pesawat kargo', STOK = 'tanker-dua-jet-11', L3 = L => `[${L.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}]`;
const PUTIH = CAT('#e6e5df', .45, .05), SAYAP = CAT('#aeb3b5', .5, .15), PELAT = CAT('#8f9692', .5, .55);

/* ================= 1–2. PESAWAT ================= */
// r_roda = semua roda pendarat (sembunyikan kalau roda masuk). Kiri pilot = +x.
const kargo = (K, robek) => {
  bacaStok(K, STOK, { buang: new RegExp(`^(r_pipaisi|kamera_ekor|tabung_selang|pilon_selang|kincir|payung|ujung_|jendela|garis$${robek ? '|sayap_garis[2347]_r' : ''})`), data: TANKER[STOK] }); K.poros = {}; K.gerak = {}; K.anak = {};
  K.isi.forEach(q => { if (!q.nama) return; if (/^(utama|hidung)_/.test(q.nama)) q.nama = K.unik('r_roda_' + q.nama); else if (/^(badan|sirip|perut|pintu\d)$/.test(q.nama)) q.bahan = PUTIH; else if (/^(sayap|stabilo)_[lr]$/.test(q.nama)) q.bahan = SAYAP; else if (/^mesin_jet_selubung/.test(q.nama)) q.bahan = PUTIH; });
  K.poros.roda = [0, 0, 0];
  // pintu muatan besar di kiri depan: garis tepi dan engsel
  const kulit = (y, z) => [Math.sqrt(Math.max(.01, 2.835 ** 2 - ((z - 5.31) * 1.0) ** 2)), y, z], G = []; const T = [[-17.2, 4.95], [-13.6, 4.95], [-13.6, 7.55], [-17.2, 7.55], [-17.2, 5.0]]; for (let i = 0; i < 4; i++) deret(0, 1, 12).forEach(t => G.push(kulit(T[i][0] + (T[i + 1][0] - T[i][0]) * t, T[i][1] + (T[i + 1][1] - T[i][1]) * t)));
  K.add('pintu_muatan', pipaH(G.filter((q, i) => !i || Math.hypot(...q.map((v, k) => v - G[i - 1][k])) > .02), .022, 6), CAT('#6f7577', .6)); K.add('pintu_muatan_engsel', gab(deret(-16.9, -13.9, 7).map(y => { const [x, , z] = kulit(y, 7.62); return kotak(.05, .28, .06, x - .01, y, z, .012, [0, 40, 0]); })), CAT('#8f9596', .5));
  K.titik.mesin = [[9.4, 1.9, 3.8, 'kiri'], [-9.4, 1.9, 3.8, 'kanan']];
};
buat('pesawat-kargo-dua-mesin', { nama: 'Pesawat kargo dua mesin', kelompok: KEL, acuan: 'Pesawat kargo badan lebar dua mesin (dari stok tanker-dua-jet-11, polos)', tahun: 2003, halus: 28, lukis: { keluarga: 'udara', px: 2048, lepas: 'roda' } }, K => kargo(K, false));
// Sayap kiri (+x) kena rudal di dekat ujung: kulit belakang hilang, rusuk dan balok kelihatan, bensin keluar dari titik.bocor, api dari titik.api.
buat('pesawat-kargo-sayap-robek', { nama: 'Pesawat kargo dua mesin, sayap kiri robek', kelompok: KEL, acuan: 'Pesawat kargo badan lebar dua mesin (dari stok tanker-dua-jet-11; bentuk kerusakan perkiraan)', tahun: 2003, halus: 28, lukis: { keluarga: 'udara', px: 2048, lepas: 'roda', bagian: { rusuk: { pola: 'polos' }, pelat: { pola: 'polos' } } } }, K => {
  kargo(K, true); const R = acak(75);
  hancur(K, { kena: /^sayap_r$/, pusat: [21.8, 6.7, 5.45], r: 2.1, g: [1.75, 1.3, .9], hangus: 1.32, benih: 71, arah: [0, .3, 1], sobek: 0, isi: false, warna: '#22201d' });
  hancur(K, { kena: /^sayap_r$/, pusat: [16.6, 3.9, 4.95], r: .62, g: [1.2, 1.1, 1], hangus: 1.7, benih: 77, arah: [0, 0, 1], sobek: 10, warna: '#22201d' });
  // balok belakang dan rusuk yang tersisa di dalam lubang; permukaan sayap: z ≈ 4,38 + (x − 9,6) × 0,104
  const LE = x => -5.34 + (x - 9.6) * .654, TE = x => 4.38 + (x - 9.6) * .27, ZT = x => 4.2 + (x - 9.6) * .1035, RANGKA = CAT('#7d8a6a', .7, .2);
  K.add('rusuk_balok', kump([kotak(7.6, .05, .34, 21.8, 5.0, 5.28, .006, [0, -5.9, 24]), kotak(7.8, .05, .22, 21.6, 6.35, 5.27, .006, [0, -5.9, 19])]), RANGKA);
  K.add('rusuk', kump(deret(18.8, 24.8, 9).map((x, i) => { const y0 = LE(x) + (TE(x) - LE(x)) * .5, y1 = TE(x) - .15 - R() * 1.3, z = ZT(x) + .02, h = .3 - .012 * (x - 18); return `extrude2d([(${f(y0)},${f(z - h * .55)}),(${f(y1)},${f(z - .05)}),(${f(y1)},${f(z + .07)}),(${f(y0)},${f(z + h * .6)})], z0=0, z1=.03) | rot(90,0,90) | move(${f(x)},0,0) | cut(${gab([.25, .6].map(t => silinder(.075, .4, x, y0 + (y1 - y0) * t, z + .01, 'x', 14)))})`.replace(/^(.*)$/, i % 4 === 3 ? '($1) | rot(0,0,0)' : '$1'); })), RANGKA);
  const tepi = a => [21.8 + 3.62 * Math.cos(a / 57.3), 6.7 + 2.7 * Math.sin(a / 57.3), ZT(21.8 + 3.62 * Math.cos(a / 57.3)) + .1];
  K.add('pelat_sobek', pelatRobek(tepi, [0, 0, 1], [21.8, 6.7, 5.45], { a0: 172, a1: 368, n: 34, panjang: .42, buka: 1.1, benih: 7, boleh: .6, tebal: .014 }), PELAT);
  K.add('pelat_gantung', kump([[19.6, 7.3], [21.2, 7.9], [23.4, 8.2], [24.6, 8.4]].map(([x, y], i) => `sheet(${L3([0, .4, .8, 1.2].map(t => [-.35, 0, .3].map(w => [x + w * (1 - t * .3) + .1 * Math.sin(t * 5 + i), y + t * .7, ZT(x) - t * t * .45 + .05 * Math.sin(w * 9 + t * 4 + i)])))}, t=.014)`)), PELAT);
  K.add('kabel', kump(deret(19.2, 24, 6).map((x, i) => pipaH([[x, LE(x) + 4.7, ZT(x) - .08], [x + .1, TE(x) - 1.0, ZT(x) - .22], [x + .2, TE(x) - .3, ZT(x) - .3 - .1 * R()], [x + .22 + .1 * R(), TE(x) + .1 + .3 * R(), ZT(x) - .7 - .5 * R()]], .014, 6))), HITAM);
  K.titik.api = [[21.8, 5.4, -7.6], [24, 5.7, -8.2], [16.6, 5.1, -3.9]]; K.titik.bocor = [[20.2, 5.2, -7.2], [22.6, 5.4, -8.0]];
});

/* ================= 3. KOKPIT TIGA AWAK ================= */
// Dua setir, pusat gas dua tuas, papan teknisi di belakang kopilot dibuat menghadap ke belakang (aslinya di dinding kanan) supaya jarumnya kelihatan kamera.
// Part: gas1 kiri/gas2 kanan (x −0,6..0,6) · setira/setirb kolom, setiraroda/setirbroda berputar · bensin (z 0 penuh → −4,363 kosong) · tinggia/tinggib · sakelar1–4 (yang ditahan teknisi) · awas_nyala lampu alarm · papan dan gelas = barang lepas yang melayang · atap, belakang, luar = sembunyikan untuk bukaan.
buat('kokpit-kargo-tiga-awak-03', { nama: 'Kokpit kargo tiga awak', kelompok: KEL, acuan: 'Kokpit pesawat kargo dua mesin dengan teknisi (letak jam perkiraan, papan teknisi disederhanakan)', tahun: 2003, halus: 32, buka: ['luar', 'atap', 'belakang'], lukis: { keluarga: 'udara', px: 2048, lepas: 'gas|setir|pedal|bensin|tinggi|sakelar|awas|papan|gelas', bagian: Object.fromEntries('panel panel_tepi panel_sakelar teknisi teknisi_tepi teknisi_sakelar tudung otomat gas_alas gas1_gagang gas2_gagang pusat_atas r_atap_panel r_atap_kenop radio_a radio_b setira_kolom setirb_kolom setiraroda setirbroda'.split(' ').map(k => [k, { pola: 'polos' }])) } }, K => {
  const DLM = CAT('#a9aca4', .75), TUA = CAT('#6d736f', .75), BIRU = M('canvas', hex('#3f4c5c'), .95), JOK = CAT('#4b5560', .85), n2 = L => [...L.slice(1).reverse().map(([x, y, z]) => [-x, y, z]), ...L];
  const lt = [[0, -1.12, .1], [.6, -.98, .1], [.95, -.45, .1], [1.05, .2, .1], [1.08, 1, .1], [1.08, 2.3, .1]], tg = [[0, -1.24, .65], [.74, -1.09, .65], [1.18, -.46, .65], [1.29, .2, .65], [1.32, 1, .65], [1.32, 2.3, .65]], am = [[0, -1.26, 1.13], [.76, -1.1, 1.13], [1.22, -.47, 1.13], [1.33, .2, 1.13], [1.36, 1, 1.13], [1.36, 2.3, 1.13]], at = [[0, -.84, 1.64], [.67, -.71, 1.63], [1.075, -.28, 1.61], [1.2, .2, 1.6], [1.24, 1, 1.62], [1.24, 2.3, 1.62]], rf = [[0, -.46, 1.93], [.42, -.36, 1.93], [.68, -.05, 1.93], [.74, .3, 1.94], [.76, 1, 1.94], [.76, 2.3, 1.94]];
  const geser = (L, d) => L.map(([x, y, z], i) => { const p = i < 1 ? [0, -1] : i < 2 ? [.35, -.94] : i < 3 ? [.8, -.6] : [1, 0]; return [x + p[0] * d, y + p[1] * d, z + (z > 1.8 ? d : 0)]; });
  K.add('dinding_bawah', `sheet(${L3([lt, tg, am].map(n2))}, t=.02)`, DLM); K.add('lantai', `sheet(${L3(lt.slice(1).map(([x, y]) => [-1, -.5, 0, .5, 1].map(k => [k * x, y, .1])))}, t=.02)`, CAT('#4c5153', .85)); K.add('lantai_depan', kotak(1.16, .3, .02, 0, -1.0, .09, .002), CAT('#4c5153', .85));
  [1, -1].forEach(s => { const m = L => { const q = L.map(([x, y, z]) => [s * x, y, z]); return s > 0 ? q : q.reverse(); }; K.add('dinding_belakang', `sheet(${L3([m(am.slice(3)), m(at.slice(3))])}, t=.02)`, DLM); });
  K.add('r_atap_sisi', `sheet(${L3([at, rf].map(n2))}, t=.02)`, DLM); K.add('r_atap_tengah', `sheet(${L3(rf.slice(1).map(([x, y, z], i) => [[-x, y, z], [0, i ? y : rf[0][1], z + .03], [x, y, z]]))}, t=.02)`, DLM); K.poros.atap = [0, 0, 0];
  const pn = [0, 1, 2].map(i => [am[i], am[i + 1], at[i + 1], at[i]]); kacaDatar(K, 'jendela', pn, { r: .03, warna: TUA });
  K.add('ambang', gab([pipaH(n2(am), .034, 10), pipaH(n2(at), .034, 10)]), TUA);
  // kulit luar
  [['bawah', [lt, tg, am]], ['atas', [at, rf]]].forEach(([n, B]) => K.add('r_luar_' + n, `sheet(${L3(B.map(L => n2(geser(L, .06))))}, t=.02)`, PUTIH)); [1, -1].forEach(s => { const m = L => { const q = geser(L, .06).map(([x, y, z]) => [s * x, y, z]); return s > 0 ? q : q.reverse(); }; K.add('r_luar_sisi', `sheet(${L3([m(am.slice(3)), m(at.slice(3))])}, t=.02)`, PUTIH); });
  K.add('r_luar_tutup', `sheet(${L3(geser(rf, .06).slice(1).map(([x, y, z], i) => [[-x, y, z], [0, i ? y : rf[0][1] - .06, z + .03], [x, y, z]]))}, t=.02)`, PUTIH); K.poros.luar = [0, 0, 0];
  // sekat belakang berpintu
  const kel = [lt, tg, am, at, rf].map(L => L.at(-1)); K.add('r_belakang_sekat', `extrude2d([${[...kel.map(([x, , z]) => [x, z]), [0, 1.965], ...kel.slice().reverse().map(([x, , z]) => [-x, z])].reverse().map(([a, b]) => `(${f(a)},${f(b)})`).join(',')}], z0=-2.33, z1=-2.3) | rot(90,0,0)`, DLM); K.add('r_belakang_pintu', gab([kotak(.72, .02, 1.72, .15, 2.285, .98, .006), kotak(.1, .04, .025, .42, 2.27, 1.0, .006)]), TUA); K.poros.belakang = [0, 0, 0];
  // tudung panel dan papan jam
  K.add('tudung', `sheet(${L3([[-1.12, 1.085, .74], [-.95, 1.1, .92], [-.7, 1.085, 1.0], [-.62, 1.06, 1.0]].map(([y, z, w]) => deret(-1, 1, 15).map(k => [k * w, y + .1 * k * k, z - .02 * k * k])))}, t=.018)`, KUSUT); K.add('tudung_bibir', pipaH(deret(-1, 1, 15).map(k => [k, -.615 + .1 * k * k, 1.056 - .02 * k * k]), .014, 9), KARET);
  K.add('otomat', kotak(.62, .06, .075, 0, -.625, 1.005, .008), CAT('#3b4043', .7)); K.add('otomat_kenop', gab(deret(-.27, .27, 7).map(x => silinder(.012, .03, x, -.585, .995, 'y', 16))), HITAM); K.add('otomat_layar', kump([-.23, -.08, .08, .23].map(x => kotak(.075, .004, .022, x, -.594, 1.022, .001))), M('skyglass', hex('#f0a03a'), .4));
  const y = -.72, J = []; [.53, -.53].forEach((x, k) => [[-.14, .9], [0, .905], [.14, .9], [-.14, .765], [0, .765], [.14, .765]].forEach(([d, z], i) => { if (!(k === 0 && i === 0)) J.push([x + d, z, i === 1 || i === 4 ? .06 : .05, 40 * i - 90 + k * 25]); })); [-.075, .075].forEach((x, k) => [.93, .84, .75, .66].forEach((z, i) => J.push([x, z, .036, 30 + i * 22 + k * 4])));
  panel(K, 'panel', { y, warna: CAT('#565d5f', .75), tepi: [[-.86, .56], [.86, .56], [.93, .7], [.9, .97], [-.9, .97], [-.93, .7]], jam: J, sakelar: [...deret(-.72, -.34, 6), ...deret(.34, .72, 6)].map(x => [x, .63]) }); jamGerak(K, 'tinggi', [.39, y + .006, .9], .054, { jenis: 'tinggi' });
  lampuPeringatan(K, 'awas', [[.44, .985], [-.44, .985], [.2, .92], [-.2, .92]].map(([x, z]) => [x * 1.35, z]), -.695, [.05, .02]);
  // pusat gas
  K.add('pusat', gab([kotak(.36, .98, .5, 0, -.12, .35, .02), kotak(.36, .34, .14, 0, -.5, .62, .02, [18, 0, 0])]), TUA); K.add('pusat_atas', kotak(.33, .92, .015, 0, -.12, .605, .004), CAT('#2b2f31', .7)); tuasMesin(K, 'gas', [0, -.14, .625], { n: 2, jarak: .078, h: .17, lebar: .058 });
  rodaTrim(K, 'trim', [.2, -.3, .56], .1); rodaTrim(K, 'trim2', [-.2, -.3, .56], .1); radio(K, 'a', [.08, .24, .655], [.14, .16, .09], 'y'); radio(K, 'b', [-.08, .24, .655], [.14, .16, .09], 'y'); K.add('tuas_sayap', gab([kotak(.012, .02, .11, -.135, -.06, .67, .002), kotak(.05, .02, .025, -.135, -.06, .73, .006)]), CAT('#d9d8d2', .5));
  [['a', .53], ['b', -.53]].forEach(([k, x]) => { setir(K, 'setir' + k, [x, -.36, .1], { h: .64, r: .17 }); pedal(K, k, x, -.66, .1, .11); kursi(K, k, [x, .16, .5], { w: .5, sandar: .74, warna: TUA, jok: JOK, alas: .1 }); K.add('sandar_' + k, gab([kotak(.26, .07, .16, x, .47, 1.34, .03), kotak(.05, .03, .2, x, .48, 1.2, .006)]), BIRU); K.add('lengan', gab([-1, 1].map(s => kotak(.05, .3, .045, x + s * .29, .22, .74, .015))), BIRU); });
  // meja teknisi: papan rendah di belakang kopilot
  K.add('meja_teknisi', gab([kotak(.74, .14, 1.02, -.8, .72, .61, .012), kotak(.74, .3, .03, -.8, .92, .68, .008)]), TUA); const X = -.8, yt = .797;
  panel(K, 'teknisi', { y: yt, warna: CAT('#5b6264', .75), tepi: [[X - .35, .71], [X + .35, .71], [X + .35, 1.11], [X - .35, 1.11]], jam: [[X + .27, 1.03, .04, 30], [X + .27, .93, .04, -20], [X - .27, 1.03, .04, -40], [X - .27, .93, .04, 70], [X + .14, .9, .032, 10], [X - .14, .9, .032, -70]], sakelar: deret(-.3, .3, 9).map(q => [X + q, .75]) });
  jamGerak(K, 'bensin', [X, yt + .006, 1.0], .078, { jenis: 'bensin' }); sakelarBesar(K, 'sakelar', [.12, .04, -.04, -.12].map(q => [X + q, .82]), yt); kursi(K, 'c', [X, 1.42, .5], { w: .48, sandar: .7, warna: TUA, jok: JOK, alas: .1 }); K.add('sandar_c', kotak(.26, .07, .16, X, 1.7, 1.34, .03), BIRU);
  // panel atap dan sekering
  K.add('r_atap_panel', kotak(.62, .62, .03, 0, .02, 1.915, .008), CAT('#4a5052', .75)); K.add('r_atap_kenop', gab(deret(-.24, .24, 7).flatMap(x => deret(-.2, .24, 5).map((q, i) => (i % 2 ? silinder(.014, .03, x, q, 1.89, 'z', 14) : kotak(.012, .02, .035, x, q, 1.89, .003))))), HITAM);
  K.add('r_atap_lampu', kump(deret(-.24, .24, 5).map(x => kotak(.04, .018, .008, x, -.25, 1.897, .001))), M('skyglass', hex('#e8c26a'), .4));
  K.add('sekering', kotak(.03, .9, .7, 1.265, 1.35, 1.2, .006, [0, -6, 0]), CAT('#4a5052', .8)); K.ulang('sekering_kancing', silinder(.011, .03, 0, 0, 0, 'x', 10), deret(.98, 1.72, 13).flatMap(q => deret(.92, 1.48, 9).map(z => [1.243 - (z - 1.2) * .105, q, z])), HITAM);
  K.add('selang_masker', kump([.98, -.98].map(x => luwes([[x, .1, .5], [x * 1.03, .2, .8], [x * .97, .3, .7], [x, .36, .45]], .013, .03))), KARET);
  // barang lepas
  K.add('r_papan_kayu', kotak(.16, .23, .006, -1.0, .95, .702, .004), CAT('#8a6a45', .8)); K.add('r_papan_kertas', kotak(.145, .2, .003, -1.0, .955, .7065, .001), M('paper', hex('#ebe7da'), .95)); K.add('r_papan_jepit', kotak(.06, .02, .012, -1.0, .845, .71, .003), ALU); K.poros.papan = [-1.0, .7, -.95];
  K.add('r_gelas_badan', `revolve([(0,0),(.034,0),(.042,.1),(.038,.1),(.031,.008),(0,.008)], segs=28) | move(-.58,.98,.696)`, M('paper', hex('#e9e4d8'), .9)); K.add('r_gelas_kopi', silinder(.0355, .003, -.58, .98, .782, 'z', 24), CAT('#3a2417', .4)); K.poros.gelas = [-.58, .7, -.98]; void HIJAU_TUA; void pipa; void HITAM;
  K.titik.duduk = [[.53, .54, -.13, Math.PI, 'kapten (kiri)'], [-.53, .54, -.13, Math.PI, 'kopilot'], [X, .54, -1.39, Math.PI, 'teknisi']]; K.titik.kamera = [[0, 1.55, -1.95, 0, .95, .6], [.53, 1.3, -.1, .3, .95, .8], [0, 1.0, .5, 0, 1.05, -1], [X + .15, 1.25, -1.5, X, .95, -.8]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-kargo.mjs', ASET);
