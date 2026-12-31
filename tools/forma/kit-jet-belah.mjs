#!/usr/bin/env node
// Kit episode 077 (F-16 di Bosnia 1995): jet terbelah dua, kokpit jet modern, spons, kantong plastik.
// Jet dari stok jet-tempur-ringan-78 (stoknya tidak diubah). Pakai: node tools/forma/kit-jet-belah.mjs [kunci…]. Hidung −y, z atas, meter. Tanpa lambang dan nomor.
// Dua belahan dibuat dua berkas dengan titik asal yang sama: taruh di tempat yang sama = jet utuh yang baru retak, lalu lempar masing-masing (titik.pusat = tengah belahan).
import { pabrikCerita, tulisCerita, hancur, acak, gab, kotak, silinder, bola, badan, deret, CAT, M, hex, HITAM, f, P } from './alat-cerita.mjs';
import { DATA as JET } from './kit-alut-jet-2.mjs';
import { kabin, kacaCincin, titikCincin, panel, pedal, radio, luwes, pipaH, kump, jamGerak, lampuPeringatan, tuasMesin, kursiLontar, KUSUT, ALU, KARET, BENING } from './alat-kokpit.mjs';
import { gerakan, bidangRobek, pecahKeping, pelatRobek, bacaStok } from './alat-bangkai.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '077 Jet terbelah', STOK = 'jet-tempur-ringan-78', L3 = L => `[${L.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}]`;
const PELAT = CAT('#8f9692', .5, .55), YB = -.95, Z = 1.85;

/* ================= 1–2. JET TERBELAH ================= */
const belah = (K, depan) => {
  bacaStok(K, STOK, { buang: /^(r_kaki|r_tangki|tiangtangki|r_bom|tiangbom|r_rudal2|tiangrudal2|bidik$)/, data: JET[STOK] }); const s = depan ? 1 : -1, R = acak(77 + s);
  K.temp('robek', bidangRobek('y', YB, depan ? 1 : -1, { benih: depan ? 31 : 32, gerigi: .13, lebar: 1.6, z0: .3, z1: 3.2 })); K.temp('rongga', `${silinder(1, 1.3, 0, YB, 0, 'y', 40)} | scale(.69,1,.555) | move(0,0,${Z + .02})`); K.temp('rongga2', `${silinder(1, 1.3, 0, YB, 0, 'y', 32)} | scale(.45,1,.215) | move(0,0,1.035)`); K.isi.unshift(...K.isi.splice(-3));
  const MUKA = /^(badan$|r_kanopi|kursi|layar|hud|panel_alat|kokpit|konsol|tameng|tongkat|tuasgas|pitot|mulut_dalam)/, LEWAT = /^(badan1_[ab]|mulut|panel|pelat|sayap_dalam[lr]_[ab])$/;
  pecahKeping(K, { utama: { gerak: gerakan([0, 0, 0]), pilih: q => (/^badan1_[ab]$/.test(q.nama) ? ' | cut(_robek) | cut(_rongga)' : q.nama === 'mulut' ? ' | cut(_robek) | cut(_rongga) | cut(_rongga2)' : /^sayap_dalam/.test(q.nama) ? ' | cut(_robek) | cut(_rongga)' : LEWAT.test(q.nama) ? ' | cut(_robek)' : MUKA.test(q.nama) || /^bekas/.test(q.nama) ? depan : !depan) } }, { tetap: /^(kanopi|kemudi|elev|flaperon)/ });
  for (const o of ['poros', 'gerak', 'anak']) K[o] = {}; if (!depan) K.titik = { duduk: [] };   // belahannya benda mati
  // isi badan di patahan: sekat, gading, kabel, pelat menekuk
  const c = (a, k = 1) => [(.74 * k) * Math.sign(Math.cos(a / 57.3)) * Math.abs(Math.cos(a / 57.3)) ** .9, YB - s * .08, Z + .02 + (.62 * k) * Math.sin(a / 57.3)];
  K.add('sekat_dalam', `${silinder(1, .04, 0, 0, 0, 'y', 36)} | scale(.675,1,.54) | move(0,${f(YB - s * .56)},${Z + .02})`, CAT('#23231f', .9)); K.add('selongsong', kump([0, .2, .4].map(q => pipaH(deret(-88, 266, 30).map(a => [.655 * Math.cos(a / 57.3), YB - s * (.12 + q), Z + .02 + .52 * Math.sin(a / 57.3)]), .02, 6))), CAT('#7d8a5c', .7));
  K.add('lapisan_dalam', `sheet(${L3([.06, .3, .54].map(q => deret(-88, 266, 34).map(a => [.678 * Math.cos(a / 57.3), YB - s * q, Z + .02 + .543 * Math.sin(a / 57.3)])))}, t=.008)`, CAT('#59623f', .85));
  K.add('pelat_robek', pelatRobek(c, [0, s, 0], [0, YB, Z], { n: 20, panjang: .27, buka: 1.0, benih: 9 + s, boleh: .7 }), PELAT);
  K.add('pipa_putus', kump(deret(0, 1, 9).map(() => { const a = R() * 6.28, r = .5 * Math.sqrt(R()), x = Math.cos(a) * r, z = Z + .08 + Math.sin(a) * r * .7; return pipaH([[x, YB - s * .5, z], [x, YB - s * .1, z], [x * 1.1, YB + s * (.08 + .22 * R()), z - .05 - .2 * R()]], .01 + .012 * R(), 7); })), CAT('#a5a294', .45, .5));
  K.add('kabel_putus', kump(deret(0, 1, 10).map(() => { const a = R() * 6.28, x = Math.cos(a) * .4, z = Z + .08 + Math.sin(a) * .27; return pipaH([[x, YB - s * .4, z], [x * .95, YB, z - .02], [x * .9 + .05 * R(), YB + s * .16, z - .1], [x * .85 + .1 * R(), YB + s * (.24 + .2 * R()), z - .3 - .2 * R()]], .008, 5); })), HITAM);
};
const LUK = { keluarga: 'udara', px: 2048, bagian: { pelat_robek: { pola: 'polos' }, sekat_dalam: { pola: 'polos' } } };
buat('jet-ringan-terbelah-depan-95', { nama: 'Jet tempur terbelah, bagian depan', kelompok: KEL, acuan: 'F-16C (dari stok jet-tempur-ringan-78; letak patahan perkiraan)', tahun: 1995, halus: 28, lukis: LUK }, K => {
  belah(K, true); hancur(K, { kena: /^badan1_b_utama$/, pusat: [.3, -1.75, 1.3], r: .17, g: [1, 1.4, 1], hangus: 2.0, benih: 61, arah: [0, 0, -1], sobek: 8, isi: false, warna: '#201e1b' }); K.titik.pusat = [[0, Z, 3.6]]; K.titik.api = [[0, 1.8, 1.0]];
});
buat('jet-ringan-terbelah-belakang-95', { nama: 'Jet tempur terbelah, bagian belakang', kelompok: KEL, acuan: 'F-16C (dari stok jet-tempur-ringan-78; letak patahan perkiraan)', tahun: 1995, halus: 28, lukis: LUK }, K => {
  belah(K, false); hancur(K, { kena: /^badan1_b_utama$/, pusat: [.35, .5, 1.27], r: .24, g: [1, 1.5, 1], hangus: 2.0, benih: 63, arah: [0, 0, -1], sobek: 10, isi: false, warna: '#201e1b' }); hancur(K, { kena: /^sayapr_a_utama$/, pusat: [2.1, 1.3, 1.93], r: .2, g: [1.3, 1.2, 1], hangus: 2.2, benih: 65, arah: [0, 0, 1], sobek: 8, isi: false, warna: '#201e1b' });
  K.add('kipas_mesin', gab([silinder(.09, .12, 0, YB + .5, Z + .02, 'y', 18), ...deret(0, 342, 20).map(a => `box(.045,.012,.4) | rot(0,0,28) | move(0,0,.27) | rot(0,${f(a)},0) | move(0,${f(YB + .5)},${f(Z + .02)})`)]), CAT('#8b9092', .35, .6)); K.titik.pusat = [[0, Z, -2.6]]; K.titik.api = [[0, 1.9, .7], [2.1, 1.95, -1.3]];
});

/* ================= 3. KOKPIT ================= */
// Tongkat di kanan pilot (−x), gas di kiri. Part: gas1 · tongkat · bensin (z 0 penuh → −4,363 kosong) · tinggia/tinggib · awas_nyala (lampu bensin) · layar_nyala dan hud_garis (sembunyikan kalau mati) · kanopi · luar.
buat('kokpit-jet-gelembung-95', { nama: 'Kokpit jet berkanopi gelembung', kelompok: KEL, acuan: 'Kokpit F-16C (letak jam perkiraan)', tahun: 1995, halus: 36, buka: ['luar'], lukis: { keluarga: 'udara', px: 2048, lepas: 'kanopi|gas|tongkat|pedal|bensin|tinggi|awas|layar|hud', bagian: { tudung: { aus: -2 }, ...Object.fromEntries('panel panel_tepi panel_sakelar layar_bingkai layar_kaca layar_tombol hud_rumah tombol_papan tombol_papan_kotak gas_alas gas1_gagang r_tongkat_gagang konsol_atas konsol_kenop radio_a radio_b tudung_bibir'.split(' ').map(k => [k, { pola: 'polos' }])) } } }, K => {
  const ABU = CAT('#8b9193', .55), DLM = CAT('#4a5053', .75), TUA = CAT('#33383b', .72), zs = 1.0;
  kabin(K, { st: [[-.95, .37, .7, 1, .78], [-.5, .41, .8, 1, .78], [.1, .435, .84, 1, .78], [.65, .435, .84, 1, .78], [1.0, .42, .82, 1, .8]], dalam: DLM, luar: ABU, gading: [-.6, -.1, .4, .8] });
  K.add('lantai', kotak(.4, 1.75, .02, 0, 0, .215, .004), TUA); K.add('ambang', gab([-1, 1].map(s => pipaH([[-.95, .37], [-.5, .41], [.1, .435], [.65, .435], [1.0, .42]].map(([y, w]) => [s * w, y, zs]), .021, 8))), TUA);
  // kanopi gelembung satu lembar, bagian belakang tetap
  kacaCincin(K, 'r_kanopi', { st: [[-1.62, .1, .07], [-1.45, .22, .19], [-1.2, .32, .32], [-.85, .39, .44], [-.4, .43, .54], [.1, .445, .59], [.5, .44, .58], [.8, .425, .53]].map(([y, w, h]) => [y, w, h, 1.012, .92]), a0: 2, a1: 178, rel: [2, 178], rusuk: [7], r: .015, warna: TUA, n: 41 }); K.poros.kanopi = [0, 1.0, -.8]; K.gerak.kanopi = ['x', -.55, 0];
  kacaCincin(K, 'belakang', { st: [[.86, .425, .52], [1.15, .4, .46], [1.5, .33, .34], [1.85, .22, .18], [2.05, .12, .07]].map(([y, w, h]) => [y, w, h, 1.012, .92]), a0: 2, a1: 178, rel: [2, 178], rusuk: [0], r: .015, warna: TUA, n: 31 });
  K.add('punggung', `sheet(${L3([[.78, .42, .02], [1.2, .42, .03], [1.8, .4, .05], [2.6, .42, .16], [3.4, .44, .2]].map(([y, w, h]) => deret(-1, 1, 13).map(k => [k * w, y, zs + h * (1 - k * k)])))}, t=.012)`, ABU);
  K.add('dek_depan', `sheet(${L3([[-1.75, .27, .005], [-1.45, .315, .01], [-1.1, .355, .015], [-.8, .385, .02]].map(([y, w, h]) => deret(-1, 1, 13).map(k => [k * w, y, zs + h * (1 - k * k)])))}, t=.012)`, KUSUT); K.add('r_luar_hidung', badan([[-4.35, .012, .012, .8, 0], [-3.9, .1, .09, .8, 0], [-3.2, .21, .18, .8, 0], [-2.4, .31, .24, .79, 0], [-1.7, .385, .35, .69, 0], [-.93, .425, .5, .56, 0]], { n: 2.8, seg: 40 }), ABU);
  [1, -1].forEach(s => K.add('r_luar_pipi', `sheet(${L3([[-1.75, .27, .372, .7], [-1.45, .315, .39, .67], [-1.1, .355, .412, .62], [-.92, .374, .42, .6]].map(([y, a, b, z]) => { const q = [0, .5, 1].map(t => [s * (a + (b + .012 - a) * Math.sin(t * 1.57)), y, 1.008 + (z - 1.008) * t]); return s > 0 ? q : q.reverse(); }))}, t=.012)`, ABU));
  // tudung, kaca bidik HUD
  K.add('tudung', `sheet(${L3([[-1.05, .28, 1.0], [-.9, .33, 1.045], [-.7, .37, 1.055], [-.58, .375, 1.035]].map(([y, w, z]) => deret(-1, 1, 15).map(k => [k * w, y, z - .06 * k * k])))}, t=.014)`, KUSUT); K.add('tudung_bibir', pipaH(deret(-1, 1, 15).map(k => [k * .375, -.575, 1.03 - .06 * k * k]), .011, 9), KARET);
  K.add('hud_rumah', gab([kotak(.19, .3, .07, 0, -.72, 1.065, .012), ...[-1, 1].map(s => kotak(.012, .13, .15, s * .092, -.74, 1.13, .004, [-20, 0, 0])), silinder(.06, .02, 0, -.68, 1.1, 'z', 28)]), KUSUT); K.add('hud_kaca', gab([`${kotak(.172, .005, .19, 0, 0, 0, .001)} | rot(-34,0,0) | move(0,-.75,1.2)`]), BENING);
  const HI = M('skyglass', hex('#6dff8a'), .3), hd = b => `${b} | rot(-34,0,0) | move(0,-.744,1.2)`, gr = (x, z, w, h) => `box(${f(w)},.0015,${f(h)}) | move(${f(x)},0,${f(z)})`; K.add('r_hud_garis', hd(kump([gr(-.03, 0, .025, .0016), gr(.03, 0, .025, .0016), gr(0, .012, .0016, .012), ...[-.04, -.02, .025, .045].flatMap(z => [gr(-.026, z, .02, .001), gr(.026, z, .02, .001)]), ...deret(-.045, .045, 7).flatMap(z => [gr(-.068, z, .008, .001), gr(.068, z, .008, .001)]), gr(-.062, 0, .001, .1), gr(.062, 0, .001, .1)])), HI); K.poros.hud = [0, 0, 0];
  // papan: dua layar, jam di tengah
  const y = -.62; panel(K, 'panel', { y, warna: CAT('#2f3437', .75), tepi: [[-.33, .54], [.33, .54], [.37, .7], [.365, .965], [-.365, .965], [-.37, .7]], jam: [[0, .885, .05, 0], [-.052, .775, .04, -50], [-.045, .675, .034, 60], [.045, .675, .034, -20], [.25, .655, .042, 35], [-.17, .635, .03, -80], [.17, .635, .03, 100]], sakelar: deret(-.27, .27, 9).map(x => [x, .575]) });
  jamGerak(K, 'tinggi', [.052, y + .006, .775], .042, { jenis: 'tinggi' }); jamGerak(K, 'bensin', [-.25, y + .006, .655], .05, { jenis: 'bensin' });
  [-1, 1].forEach((s, i) => { const x = s * .225, z = .82; K.add('layar_bingkai', `${kotak(.2, .03, .2, x, y + .012, z, .008)} | cut(${kotak(.142, .05, .142, x, y + .03, z)})`, KUSUT); K.add('layar_kaca', kotak(.144, .006, .144, x, y + .012, z, .001), CAT('#0a0f0d', .2));
    K.add('layar_tombol', gab([-.056, -.028, 0, .028, .056].flatMap(q => [[q, .085], [q, -.085], [.085, q], [-.085, q]].map(([a, b]) => kotak(.015, .012, .013, x + a, y + .028, z + b, .003)))), CAT('#6d7275', .6));
    const L = i ? [...deret(-60, 60, 9).map(a => [Math.sin(a / 57.3) * .055, -.05 + Math.cos(a / 57.3) * .1, .008, .0012]), [0, 0, .0012, .1], [-.03, -.03, .03, .0012], [.035, .02, .012, .0012], [.035, .02, .0012, .012], [-.05, .055, .02, .003], [.048, .055, .022, .003]] : [[0, 0, .1, .0012], [0, 0, .0012, .1], ...deret(-.045, .045, 7).map(q => [q, -.056, .0012, .007]), [-.045, .055, .024, .003], [0, .055, .02, .003], [.045, .055, .024, .003], [-.052, .02, .014, .003], [-.052, -.02, .014, .003], [.03, .025, .01, .01], [-.02, -.03, .01, .01]];
    K.add('r_layar_nyala', kump(L.map(([a, b, w, h]) => kotak(w, .002, h, x - a, y + .0165, z + b))), HI); }); K.poros.layar = [0, 0, 0];
  K.add('tombol_papan_kotak', kotak(.17, .05, .09, 0, -.585, .985, .008, [-12, 0, 0]), CAT('#3a3f42', .7)); K.add('tombol_papan', gab([-.05, -.017, .017, .05].flatMap(x => [.965, .987, 1.009].map(z => kotak(.024, .02, .015, x, -.553 - (z - .985) * .2, z, .003)))), CAT('#777c7e', .6));
  lampuPeringatan(K, 'awas', [[-.2, .945], [.2, .945]], y + .004, [.055, .016], '#ffb02e');
  // konsol, gas, tongkat samping
  K.add('konsol', gab([-1, 1].flatMap(s => [kotak(.15, 1.15, .1, s * .325, .1, .65, .012), kotak(.09, 1.1, .3, s * .275, .1, .48, .012)])), DLM); K.add('konsol_atas', gab([-1, 1].flatMap(s => [-.32, -.02, .28, .52].map((q, i) => (s < 0 && i === 1) || (s > 0 && i === 1) ? null : kotak(.125, .2, .012, s * .33, q, .704, .003)).filter(Boolean))), KUSUT);
  K.add('konsol_kenop', gab([-1, 1].flatMap(s => [-.36, -.29, .23, .32, .48, .56].flatMap((q, i) => (i % 2 ? [-.03, .03].map(d => silinder(.012, .024, s * .33 + d, q, .718, 'z', 16)) : [silinder(.021, .026, s * .33, q, .718, 'z', 20)])))), HITAM);
  tuasMesin(K, 'gas', [.33, -.03, .705], { n: 1, h: .09, lebar: .062 }); K.add('r_tongkat_batang', pipaH([[-.33, -.03, .7], [-.33, -.035, .76]], .016, 12), ALU); K.add('r_tongkat_gagang', gab([pipaH([[-.33, -.035, .75], [-.33, -.045, .81], [-.327, -.03, .87], [-.325, -.035, .9]], .021, 14), kotak(.036, .05, .03, -.325, -.04, .905, .01), kotak(.03, .016, .035, -.328, -.066, .855, .005)]), KARET); K.add('r_tongkat_tombol', gab([silinder(.006, .012, -.334, -.035, .923, 'z', 12), silinder(.008, .012, -.316, -.045, .923, 'z', 12)]), CAT('#b3382c', .5)); K.poros.tongkat = [-.33, .7, .03]; K.gerak.tongkat = ['x', -.12, .12]; K.titik.pegang = [...(K.titik.pegang || []), [-.33, .85, .04, 'tongkat, tangan kanan']];
  K.add('sandar_tangan', gab([kotak(.09, .26, .03, -.33, .2, .74, .012)]), CAT('#3d4346', .85)); radio(K, 'a', [.335, .72, .75], [.12, .16, .09], 'y'); radio(K, 'b', [-.335, .72, .75], [.12, .16, .09], 'y');
  kursiLontar(K, 'pilot', [0, .28, .46], { w: .44 }); pedal(K, '', 0, -.72, .22, .12); K.add('selang_oksigen', kump([luwes([[-.24, .3, .55], [-.27, .1, .72], [-.2, .12, .8], [-.16, .2, .74]], .014, .02)]), KARET); void titikCincin; void bola; void HITAM;
  K.titik.duduk = [[0, .5, -.25, Math.PI, 'pilot']]; K.titik.kamera = [[0, 1.3, -.2, 0, .97, 1], [.27, 1.33, -.3, -.12, .85, .7], [0, 1.2, .5, 0, 1.2, -.5]];
});

/* ================= 4. SPONS DAN KANTONG ================= */
// Dibangun 10× lalu dikecilkan. Spons: tekan dengan mengecilkan r_spons di adegan. Kantong: r_air bisa disembunyikan atau dikecilkan tingginya.
const S = b => `(${b}) | scale(.1)`;
buat('spons-kecil', { nama: 'Spons kecil', kelompok: KEL, acuan: 'Spons umum', tahun: 1995, halus: 40, lukis: { px: 1024, bagian: { r_spons_badan: { pola: 'polos' } } } }, K => {
  const R = acak(3), titik = []; for (let k = 0; k < 900 && titik.length < 64; k++) { const m = Math.floor(R() * 3), x = (R() - .5) * 1.0, y = (R() - .5) * .66, z = (R() - .5) * .26, p = m === 0 ? [x, y, R() < .5 ? .19 : -.19] : m === 1 ? [x, R() < .5 ? .39 : -.39, z] : [R() < .5 ? .56 : -.56, y, z], r = .022 + .035 * R(); if (titik.every(([q, r2]) => Math.hypot(...q.map((v, i) => v - p[i])) > r + r2 + .02)) titik.push([p, r]); }
  K.add('r_spons_badan', S(`${kotak(1.1, .76, .36, 0, 0, 0, .035)} | cut(${gab(titik.map(([p, r]) => bola(r, r, r, ...p, 10)))}) | move(0,0,.18)`), M('canvas', hex('#cda94e'), 1)); K.poros.spons = [0, 0, 0];
});
buat('kantong-plastik-bening', { nama: 'Kantong plastik bening berisi air', kelompok: KEL, acuan: 'Kantong plastik penjepit umum', tahun: 1995, halus: 40, lukis: { px: 1024, lepas: 'air' } }, K => {
  // rebah di tanah: bukaan ke −y; z = 0 alas
  const W = .8, H = 1.0, tebal = (u, v) => .3 * (Math.max(0, 1 - Math.abs(u) ** 2.6) ** .6) * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (v + .04) / 1.06)))) ** .7 * (.45 + .55 * v), kerut = (u, v) => .018 * Math.sin(u * 13 + v * 5) * Math.sin(v * 17 - u * 4) + .012 * Math.sin(u * 29 + v * 3) * (1 - v);
  const muka = (g, s = 1) => `sheet(${L3(deret(0, 1, 34).map(v => deret(-1, 1, 30).map(u => [u * W * (1 - .05 * tebal(u, v)) * g, -H + 2 * H * v * g + (g < 1 ? .05 : 0), s > 0 ? .06 + tebal(u, v) * g + kerut(u, v) * (g < 1 ? 0 : 1) * (1 - Math.abs(u) ** 6) : .03 - 0 * u])))}, t=.008)`;
  K.add('plastik_atas', S(muka(1)), M('clearglass', hex('#e6f0f2'), .14)); K.add('plastik_bawah', S(muka(1, -1)), M('clearglass', hex('#dfeaec'), .18));
  K.add('plastik_tepi', S(kump([pipaH([[-W, -H, .045], [-W, H, .045]], .014, 6), pipaH([[W, -H, .045], [W, H, .045]], .014, 6), pipaH([[-W, H, .045], [W, H, .045]], .014, 6)])), M('clearglass', hex('#f3f8f8'), .3)); K.add('penjepit', S(kump([kotak(1.6, .035, .05, 0, -.86, .07, .01), kotak(1.6, .025, .045, 0, -.79, .07, .01)])), CAT('#3f78a8', .45));
  K.add('r_air_isi', S(`${badan(deret(-1, 1, 15).map(t => { const v = .56 + t * .4, k = Math.sqrt(Math.max(.03, 1 - Math.abs(t) ** 3)), h = Math.max(.012, tebal(0, v) * .42 * k); return [-H + 2 * H * v, .66 * k, h, .045 + h, 0]; }), { n: 2.2, seg: 32 })}`), M('clearglass', hex('#a9c6cf'), .05)); K.poros.air = [0, 0, 0];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-jet-belah.mjs', ASET);
