// Kit alutsista: pesawat besar negara lain, berkas 2: pengebom jet & pengebom besar Perang Dingin.
// Pakai: node tools/forma/kit-alut-besar-11.mjs [kunci…]   · pembuat & penjelasan resep: kit-alut-besar-10.mjs
import { resepBesar, balingDorong, kabinKanopi, topang, dua, PB, PI, PL } from './kit-alut-besar-10.mjs';
import { naselJet, bom, tangki, pilon, cermin, satukan, GELAP, LOGAM, PUTIH, GARIS } from './kit-alut-besar.mjs';
import { badan, kotak, silinder, bola, pipa, sirip, sayap, deret, DUA, CAT, HITAM, KACA, f, tulis } from './alat-perang.mjs';
const ASET = {};
export const DATA = {};
const pes = resepBesar(ASET, DATA);
const PERAK = CAT('#b4b9b9', .4, .45), PERAK2 = CAT('#9fa5a6', .45, .4), lerp = (a, b, t) => a + (b - a) * t;
/** tabung di sayap (rumah roda, pelampung sinyal) kiri-kanan: L = [[s, a, atas, bawah, z], …] */
const tabung = (J, nama, x, L, bahan = J.A, seg = 20) => DUA.forEach(([s, q]) => J.K.add(`${nama}_${q}`, badan(L.map(([a, ...r]) => [J.Y(a), ...r]), { seg, n: 3, xc: s * x }), bahan));

/* ---------- PENGEBOM JET BERPELURU KENDALI ANTI-KAPAL 1961 ---------- Tu-16KS-1 (AURI Skadron 41/42, Trikora 1962). P 34,8 × L 33,0 × T 10,36. Ciri: dua mesin besar menempel di pangkal sayap dan badan, hidung kaca, sayap sapu dengan rumah roda menjulur ke belakang, dua rudal mirip pesawat kecil di bawah sayap, menara senapan ekor. */
pes('pengebom-jet-rudal-kapal-61', ['Pengebom jet pembawa rudal kapal 1961', PB, 'Tupolev Tu-16KS-1', 1961, [33, 34.8, 10.36]], {
  A: PERAK, B: PERAK2,
  st: [[0, .1, .1, .1, 2.35], [.25, .52, .48, .5, 2.36], [1.5, .98, .98, .96, 2.48], [2.8, 1.18, 1.34, 1.14, 2.66], [4.4, 1.25, 1.5, 1.25, 2.8], [7.4, 1.25, 1.34, 1.25, 2.85], [22, 1.25, 1.28, 1.25, 2.9], [28, .92, 1.0, .85, 3.2], [33, .55, .62, .55, 3.55], [34.0, .44, .5, .44, 3.6]],
  hk: { s: 1.45, cincin: [.55, 1.0], jari: 8 }, kok: { s: 4.35, s0: 3.35, s1: 5.4, zl: 2.57, z0: 3.56, z1: 4.12, lebar: .46 }, bom: [12.4, 17.6, .72, 1.4],
  garis: [3.0, 5.7, 9.2, 22, 25, 28.4], antena: [8.4, 10.4, 24], jalur: [[6, 30, 3.35]],
  sayap: { st: [[.9, 10.7, 9.4, 2.85, .13, .01], [4.6, 13.9, 7.0, 2.75, .12, .01], [15.7, 22.8, 3.1, 2.35, .1, .008], [16.5, 23.7, 1.9, 2.32, .06, 0]], flap: [[2.8, 3.8, .74], [5.6, 10.2, .74], [10.5, 15.5, .74]], rusuk: [8.2, 13] },
  akar: { x: 1.72, s0: 9.7, s1: 21.6, z0: 2.95, z1: 3.05, w: .74, h: .98, R: .62, dalam: 1.1 },
  sirip: [{ st: [[3.9, 23.6, 9.6, .03], [4.8, 25.7, 7.2, .1], [9.9, 30.7, 3.4, .1], [10.36, 31.3, 2.4, .07]], kemudi: [5.0, 9.8, .7], rusuk: [6.8, 8.4] }], stab: { st: [[.3, 27.6, 4.9, 4.25, .1, 0], [5.4, 31.3, 2.2, 4.3, .09, 0], [5.88, 31.8, 1.4, 4.3, .06, 0]], elev: [.8, 5.3, .66] },
  utama: { at: [[4.7, 17.0]], z: 2.4, R: .56, W: .3, baris: [-.62, .62], tiang: .13, pintu: [.72, 2.4, .8, 1.95] }, hidung: { s: 5.6, z: 1.9, R: .48, W: .28 },
  menara: [{ s: 6.7, R: .46 }, { s: 24.6, R: .42, arah: 'bawah' }, { s: 34.0, z: 3.62, R: .44, arah: 'ekor', L: .55 }],
  ekstra: J => { const { K, Y } = J; tabung(J, 'rumah_roda', 4.7, [[14.4, .06, .06, .06, 2.7], [15.6, .6, .55, .55, 2.6], [19.6, .62, .62, .55, 2.65], [22.4, .4, .42, .36, 2.75], [24.4, .05, .06, .06, 2.85]]);
    K.add('ekor_kaca', `${J.T.kulit(Y(32.4), Y(33.5), .012, .03)} | intersect(${kotak(4, 3, 2, 0, Y(33), 4.9)})`, KACA);
    const M = CAT('#8d9a9c', .5, .25), x = 8.0, z = 1.42; DUA.forEach(([s, q]) => { K.add('rudal_' + q, badan([[Y(14.6), .2, .2, .2, z], [Y(14.9), .36, .36, .36, z], [Y(16.6), .55, .55, .55, z], [Y(19.4), .55, .55, .55, z], [Y(21.8), .3, .32, .3, z + .05], [Y(22.6), .2, .2, .2, z + .1]], { seg: 20, n: 3, xc: s * x }), M); K.add('rudal_mata_' + q, bola(.2, .2, .2, s * x, Y(14.62), z, 12), CAT('#d6d3c4', .5));
      K.add('rudal_kepala_' + q, bola(.18, .5, .18, s * x, Y(15.4), z + .5, 12), CAT('#d6d3c4', .5)); [-1, 1].forEach((d, i) => { K.add(`rudal_sayap${i}_${q}`, `${sayap(d, [[.3, Y(17.0), 2.0, z, .1, 0], [2.1, Y(18.9), 1.2, z - .06, .08, 0]], 6)} | move(${s * x},0,0)`, M); K.add(`rudal_ekor${i}_${q}`, `${sayap(d, [[.1, Y(21.5), .8, z + .75, .09, 0], [.95, Y(22.2), .5, z + .77, .08, 0]], 5)} | move(${s * x},0,0)`, M); });
      K.add('rudal_sirip_' + q, `${sirip([[z + .15, Y(20.7), 1.6, 0, .09], [z + 1.35, Y(22.15), .75, 0, .08]], 6)} | move(${s * x},0,0)`, M); pilon(K, 'pilon_rudal_' + q, s * x, z + .45, Y(16.8), 2.6, J.W.di(x)[3] + .02, Y(17.2), 3.0, { bahan: J.A, t: .09 }); }); },
});
/* ---------- PENGEBOM ENAM BALING PENDORONG 1953 ---------- Convair B-36J Peacemaker. P 49,4 × L 70,1 × T 14,25. Ciri: TERBESAR; enam mesin baling MENDORONG di tepi belakang sayap + empat jet kembar di ujung ("enam berputar empat membakar"), badan cerutu panjang, kanopi gelembung kecil di hidung. */
pes('pengebom-enam-baling-dorong-53', ['Pengebom enam baling pendorong 1953', PB, 'Convair B-36J Peacemaker', 1953, [70.1, 49.4, 14.25]], {
  A: PERAK, B: PERAK2,
  st: [[0, .1, .1, .1, 3.9], [.3, .75, .75, .75, 3.9], [2.0, 1.45, 1.5, 1.5, 3.95], [5.0, 1.88, 1.88, 1.88, 4.05], [8, 1.9, 1.9, 1.9, 4.1], [33, 1.9, 1.9, 1.9, 4.1], [40, 1.45, 1.55, 1.4, 4.35], [46, .8, .95, .75, 4.7], [48.8, .5, .55, .5, 4.85]],
  hk: { s: 1.5, cincin: [.6, 1.05], jari: 8 }, bom: [9.5, 17.5, 1.05, 2.4],
  sebelum: J => kabinKanopi(J, { st: [[3.4, .1, .1, .1, 5.45], [4.0, .82, .9, .5, 5.5], [5.0, 1.14, 1.3, .5, 5.55, 2.4], [6.2, 1.12, 1.24, .5, 5.58, 2.4], [7.6, .1, .2, .1, 5.75]], alas: 5.62, cincin: [4.5, 5.4, 6.3], balok: true, kursi: [[-.45, 5.35], [.45, 5.35]], zj: 5.62, w: .86, dalam: .5 }),
  garis: [3.2, 8.6, 18.4, 26, 33, 38, 43], jalur: [[8, 40, 4.7], [8, 40, 3.4]], antena: [10, 14, 30], jendela: [[[7.0, 38.5], 0, 0, 4.5, { w: .5, h: .5 }]],
  sayap: { st: [[1.2, 13.3, 11.6, 5.05, .17, .015], [10, 15.9, 9.2, 5.3, .16, .015], [33.8, 22.9, 3.0, 5.95, .11, .01], [35.05, 23.6, 1.8, 6.0, .07, 0]], flap: [[2.4, 6.2, .78], [9.4, 12, .78], [15, 17.2, .78], [20.6, 33.4, .76]], rusuk: [5, 16.2, 24.5, 29.5] }, punggung: [11.4, 27.5, 1.6, 5.7, .55],
  jet: { at: [[26.0, 18.4, 4.3], [27.3, 18.4, 4.3]], R: .52, L: 4.2, gaya: 'lurus', ekor: .5, bahan: PERAK2 },
  sirip: [{ st: [[5.5, 34.6, 11.6, .03], [6.6, 37.6, 8.3, .1], [13.6, 42.6, 4.2, .1], [14.25, 43.4, 2.8, .07]], kemudi: [6.8, 13.4, .7], rusuk: [9, 11.4] }], stab: { st: [[.4, 38.8, 6.4, 5.3, .11, 0], [10.4, 41.4, 3.1, 5.4, .1, 0], [11.2, 42, 1.9, 5.4, .07, 0]], elev: [1.2, 10.3, .68] },
  utama: { at: [[7.2, 20.0]], z: 4.7, R: .72, W: .42, baris: [-.85, .85], tiang: .2, penopang: [2.2, 4.6], pintu: [1.0, 3.2, 1.4, 4.1] }, hidung: { s: 6.6, z: 2.9, R: .6, W: .36 },
  menara: [{ s: 49.0, z: 4.85, R: .5, arah: 'ekor', L: .8, jarak: .13 }],
  ekstra: J => { const { K, Y, W, A } = J; [7.9, 13.6, 19.1].forEach((x, i) => { const [, y0, c, z] = W.di(x), yb = y0 + c + 1.35, s = yb - Y(0); tabung(J, 'nasel' + i, x, [[W.y(x, .3) - Y(0), .1, .1, .1, z + .1], [W.y(x, .5) - Y(0), .78, .85, .85, z], [W.y(x, .85) - Y(0), .8, .85, .82, z - .02], [s - .05, .42, .42, .42, z]], A, 22); DUA.forEach(([a, q]) => { balingDorong(J, `prop${q}${i}`, a * x, s, z, 2.9, 3, { lebar: .5, spinner: [.42, 1.1] }); K.add(`mulut_nasel${i}_${q}`, kotak(1.5, .1, .28, a * x, W.y(x, .0) + .02, z + .06, .1), HITAM); }); });
    K.ulang('radom_perut', bola(1.0, 1.5, .55), [[0, Y(7.4), 2.3]], GELAP); K.add('ekor_radar', bola(.4, .5, .36, 0, Y(48.4), 5.5, 14), PUTIH); },
});
/* ---------- PENGEBOM V PUTIH 1955 ---------- Vickers Valiant B.1. P 32,99 × L 34,85 × T 9,8. Ciri: serba PUTIH anti-kilat, empat mesin terbenam di pangkal sayap dengan celah mulut lebar di tepi depan, sayap sapu bertingkat, stabilo di TENGAH sirip, badan bundar gemuk. */
pes('pengebom-putih-pangkal-sayap-55', ['Pengebom putih bermesin di pangkal sayap 1955', PB, 'Vickers Valiant B.1', 1955, [34.85, 32.99, 9.8]], {
  A: CAT('#e3e4de', .45), B: CAT('#d3d5cf', .5),
  st: [[0, .1, .1, .1, 2.35], [.35, .72, .68, .68, 2.36], [1.9, 1.24, 1.3, 1.24, 2.55], [3.6, 1.45, 1.66, 1.45, 2.75], [5.4, 1.48, 1.58, 1.48, 2.8], [19, 1.48, 1.5, 1.48, 2.85], [25, 1.05, 1.15, 1.0, 3.2], [30, .6, .7, .55, 3.7], [32.6, .22, .3, .22, 4.0]],
  kok: { s: 4.05, s0: 2.9, s1: 5.1, zl: 2.7, z0: 3.76, z1: 4.26, lebar: .5, melebar: -22 }, radom: 1.1, radomBahan: CAT('#4a4d4f', .6), bom: [10.2, 17.6, .95, 1.7], garis: [2.4, 5.6, 9.0, 20, 24, 28], pintu: [[-1, 6.0, 2.7, .8, 1.5]], antena: [8, 22], jendela: [[[6.6], 0, 0, 3.3, { w: .16, h: .16 }]],
  sayap: { st: [[1.0, 9.6, 10.2, 3.75, .14, .01], [4.6, 11.7, 7.9, 3.78, .13, .01], [9.6, 15.3, 5.0, 3.72, .11, .01], [16.6, 19.4, 2.6, 3.62, .09, .008], [17.42, 20.1, 1.6, 3.6, .06, 0]], flap: [[4.9, 10.2, .74], [10.4, 16.2, .74]], rusuk: [7, 13] },
  akar: [{ x: 2.02, s0: 9.7, s1: 20.4, z0: 3.62, z1: 3.55, w: .62, h: .6, R: .44, dalam: .9 }, { x: 3.24, s0: 10.6, s1: 20.6, z0: 3.62, z1: 3.55, w: .62, h: .56, R: .42, dalam: .9 }],
  sirip: [{ st: [[4.1, 22.0, 9.0, .03], [5.0, 23.8, 7.4, .1], [9.4, 28.6, 3.6, .1], [9.8, 29.2, 2.5, .07]], kemudi: [5.2, 9.3, .7], rusuk: [7.6] }], stab: { st: [[.1, 25.9, 4.6, 6.5, .1, 0], [5.6, 29.0, 2.1, 6.6, .09, 0], [6.2, 29.5, 1.3, 6.6, .06, 0]], elev: [.6, 5.5, .66] },
  utama: { at: [[5.4, 15.4]], z: 3.6, R: .54, W: .3, kolom: [0], baris: [-.66, .66], tiang: .14, penopang: [1.4, 3.5], pintu: [.5, 2.2, .9, 3.0] }, hidung: { s: 5.3, z: 1.9, R: .46, W: .28 },
  ekstra: J => { tabung(J, 'tangki_sayap', 9.6, [[14.2, .05, .05, .05, 2.75], [15.4, .5, .5, .5, 2.75], [18.6, .52, .52, .52, 2.75], [21.0, .06, .06, .06, 2.85]]); DUA.forEach(([s, q]) => pilon(J.K, 'pilon_tangki_' + q, s * 9.6, 3.1, J.Y(15.8), 2.8, 3.72, J.Y(16.0), 3.2, { bahan: J.A, t: .09 })); },
});
/* ---------- PENGEBOM SUPERSONIK MESIN DI EKOR 1962 ---------- Tupolev Tu-22K Blinder. P 42,2 × L 23,6 × T 10,1. Ciri: badan jarum panjang, DUA MESIN DI ATAS EKOR mengapit sirip, sayap sapu dengan rumah roda menjulur, hidung runcing berbelalai isi bahan bakar, kaca pilot kecil. */
pes('pengebom-mesin-ekor-62', ['Pengebom supersonik bermesin di ekor 1962', PB, 'Tupolev Tu-22K', 1962, [23.6, 42.2, 10.1]], {
  A: PERAK, B: PERAK2, n: 4,
  st: [[1.6, .04, .04, .04, 2.55], [3.2, .5, .45, .55, 2.55], [5.4, .92, .92, .95, 2.65], [7.4, 1.12, 1.36, 1.15, 2.85], [9.4, 1.2, 1.32, 1.25, 2.95], [15, 1.22, 1.25, 1.3, 3.0], [22, 1.05, 1.12, 1.15, 3.05], [32, 1.05, 1.15, 1.0, 3.15], [39, .6, .75, .6, 3.25], [40.4, .4, .45, .4, 3.25]],
  kok: { s: 7.6, s0: 6.6, s1: 8.6, zl: 2.56, z0: 3.58, z1: 4.08, lebar: .5, kursi: 1, melebar: -34 }, radom: 4.6, garis: [6.2, 9.2, 14, 19, 26, 31, 36], jalur: [[9.5, 34, 3.5]], antena: [11, 24], jendela: [[[9.6], 0, 0, 3.2]],
  sayap: { st: [[.8, 15.4, 13.4, 2.9, .07, .005], [4.4, 21.4, 8.6, 2.8, .07, .005], [11.0, 30.2, 4.0, 2.45, .065, 0], [11.8, 31.5, 2.6, 2.42, .05, 0]], flap: [[1.6, 3.5, .8], [5.2, 8.0, .74], [8.2, 10.8, .74]], rusuk: [6.6, 9.6] },
  sirip: [{ st: [[4.0, 26.4, 12.6, .03], [5.2, 30.6, 8.4, .08], [9.7, 37.2, 4.0, .08], [10.1, 37.9, 3.0, .06]], kemudi: [6.4, 9.6, .72], rusuk: [7.9] }], stab: { st: [[.6, 33.6, 6.0, 2.75, .08, 0], [4.6, 38.0, 2.9, 2.7, .07, 0], [5.1, 38.7, 1.9, 2.7, .05, 0]], elev: [1.1, 4.5, .55] },
  jet: { at: [[1.28, 28.6, 4.95]], R: .92, L: 10.2, gaya: 'lurus', ekor: .8, pilon: false, hidung: .4 },
  utama: { at: [[4.45, 24.6]], z: 2.5, R: .56, W: .3, kolom: [-.28, .28], baris: [-.62, .62], tiang: .13, pintu: [.72, 2.2, .8, 1.9] }, hidung: { s: 8.9, z: 2.0, R: .5, W: .28 }, menara: [{ s: 40.6, z: 3.25, R: .4, arah: 'ekor', laras: 1, L: 1.1 }],
  ekstra: J => { const { K, Y, A } = J; tabung(J, 'rumah_roda', 4.45, [[21.8, .06, .06, .06, 2.72], [23.4, .6, .55, .55, 2.62], [27.2, .62, .6, .56, 2.62], [30.6, .42, .42, .4, 2.62], [33.4, .06, .06, .06, 2.65]]); K.add('belalai', pipa([[0, Y(3.4), 2.95], [0, Y(1.6), 2.92], [0, Y(.05), 2.9]], .07), A); K.add('belalai_ujung', silinder(.1, .3, 0, Y(.35), 2.9, 'y', 12), LOGAM);
    K.add('dudukan_mesin', badan([[Y(28.4), .1, .1, .5, 4.5], [Y(30.2), 1.2, .5, .6, 4.55, 3], [Y(37.4), 1.0, .5, .7, 4.5, 3], [Y(39.4), .2, .1, .4, 4.4]], { seg: 20, n: 3 }), A); K.add('radom_rudal', badan([[Y(17), .1, .1, .1, 1.8], [Y(18.5), .5, .3, .3, 1.75], [Y(26), .5, .3, .3, 1.75], [Y(27.6), .1, .1, .1, 1.85]], { seg: 16, n: 2 }), J.B); },
});
/* ---------- PENGEBOM ANTARBENUA RODA SEPEDA 1955 ---------- Myasishchev M-4 "Bison". P 47,67 × L 50,53 × T 14,1. Ciri: empat mesin di pangkal sayap, sayap sapu sangat panjang MERUNDUK ke ujung dengan roda kecil di pucuknya, roda utama berderet di bawah badan seperti sepeda, hidung kaca, stabilo mendongak. */
pes('pengebom-roda-sepeda-55', ['Pengebom antarbenua roda sepeda 1955', PB, 'Myasishchev M-4', 1955, [50.53, 47.67, 14.1]], {
  A: PERAK, B: PERAK2,
  st: [[0, .1, .1, .1, 2.75], [.35, .72, .68, .7, 2.76], [1.8, 1.24, 1.24, 1.2, 2.9], [3.6, 1.58, 1.75, 1.55, 3.15], [5.6, 1.74, 1.98, 1.74, 3.3], [8.4, 1.75, 1.75, 1.75, 3.35], [32, 1.75, 1.75, 1.75, 3.35], [39, 1.3, 1.4, 1.2, 3.7], [45, .78, .9, .7, 4.1], [46.7, .55, .6, .55, 4.2]],
  hk: { s: 1.6, cincin: [.65, 1.15], jari: 8 }, kok: { s: 5.4, s0: 4.2, s1: 6.6, zl: 3.45, z0: 4.4, z1: 4.95, lebar: .55 }, bom: [15.6, 23.4, 1.05, 2.0], garis: [3.2, 7, 11, 26, 31, 36, 41], jalur: [[7, 38, 3.9]], antena: [8.6, 12, 28], pintu: [[-1, 7.8, 3.2, .8, 1.5]],
  sayap: { st: [[1.2, 12.0, 13.6, 4.4, .13, .012], [7, 16.4, 9.6, 4.2, .12, .012], [23.9, 28.6, 4.3, 2.75, .095, .01], [25.2, 29.9, 2.6, 2.65, .06, 0]], flap: [[4.8, 12.6, .76], [13, 23.4, .76]], rusuk: [9.6, 17] },
  akar: [{ x: 2.35, s0: 11.6, s1: 26.4, z0: 4.05, z1: 3.9, w: .78, h: .86, R: .6, dalam: 1.1 }, { x: 3.85, s0: 12.6, s1: 26.0, z0: 4.05, z1: 3.9, w: .74, h: .82, R: .58, dalam: 1.1 }],
  sirip: [{ st: [[4.9, 32.6, 12.0, .03], [6.1, 35.6, 8.8, .1], [13.5, 41.8, 4.8, .1], [14.1, 42.6, 3.4, .07]], kemudi: [6.3, 13.3, .7], rusuk: [8.6, 11] }], stab: { st: [[.4, 37.8, 6.4, 4.9, .1, 0], [7.2, 42.4, 3.0, 6.0, .09, 0], [7.8, 43.0, 1.9, 6.1, .06, 0]], elev: [1.2, 7.1, .66] },
  utama: [{ at: [[0, 12.8]], z: 2.2, R: .72, W: .42, kolom: [-.52, .52], baris: [-.82, .82], tiang: .2, pintu: [1.0, 3.2, 1.0, 1.75] }, { at: [[0, 27.2]], z: 2.2, R: .72, W: .42, kolom: [-.52, .52], baris: [-.82, .82], tiang: .2, pintu: [1.0, 3.2, 1.0, 1.75] }, { at: [[25.0, 30.6]], z: 2.5, R: .4, W: .22, kolom: [-.17, .17], tiang: .08 }], lampu: 20,
  menara: [{ s: 9.6, R: .5 }, { s: 33.4, R: .48, arah: 'bawah' }, { s: 46.8, z: 4.22, R: .55, arah: 'ekor', L: .55 }],
  ekstra: J => tabung(J, 'pucuk_sayap', 24.95, [[26.6, .05, .05, .05, 2.75], [27.8, .36, .36, .36, 2.7], [32, .38, .38, .38, 2.65], [34.6, .06, .06, .06, 2.75]]),
});
/* ---------- PENGEBOM DELAPAN MESIN PERUT HITAM 1956 ---------- B-52D Stratofortress (Vietnam). P 47,73 × L 56,39 × T 14,73. Ciri: SIRIP SANGAT TINGGI (versi H pendek), perut dan sisi HITAM dengan punggung loreng, penembak duduk di ekor, delapan mesin ramping dalam empat pasang, bom berderet di bawah sayap. */
pes('pengebom-perut-hitam-56', ['Pengebom delapan mesin perut hitam 1956', PB, 'Boeing B-52D', 1956, [56.39, 47.73, 14.73]], {
  A: CAT('#5b5f43', .72), B: CAT('#232528', .55), perut: 3.95, loreng: { C: CAT('#8b7550', .72), badan: [[8.6, 5.4, 2.4, .7], [17.5, 5.4, 2.8, .8], [30, 5.4, 2.8, .8], [38, 5.3, 2.0, .8]], sayap: [[5, .4, 2.4, 1.8, 1], [12, .5, 2.6, 1.5, 2], [20, .5, 2.4, 1.1, 3]] },
  st: [[0, .05, .05, .05, 2.75], [.3, .5, .5, .42, 2.78], [1.1, 1.0, .95, .85, 2.86], [2.3, 1.32, 1.45, 1.15, 2.98, 2.2, 2.4], [3.9, 1.48, 1.95, 1.5, 3.12, 2.5, 2.8], [6.3, 1.52, 1.95, 1.75, 3.35, 3, 3.4], [30, 1.52, 1.95, 1.75, 3.35, 3, 3.4], [38, 1.3, 1.75, 1.45, 3.45, 2.8, 3], [44, .95, 1.35, .95, 3.65, 2.5], [46.4, .66, .9, .66, 3.75], [47.1, .5, .6, .5, 3.75]],
  kok: { s: 3.6, s0: 1.7, s1: 5.4, zl: 2.95, yc: .1, lebar: .55, panes: [[2.5, 34, 4.05, 4.72], [38, 68, 4.05, 4.68], [72, 100, 4.1, 4.62], [104, 128, 4.2, 4.6]] }, radom: 1.35, bom: [17.1, 25.7, .95, 2.2], garis: [6, 11.3, 28.8, 33.8, 38.8], jalur: [[6.3, 38, 4.15]], antena: [9.3, 15.3, 33],
  sayap: { st: [[1.2, 14.7, 10.6, 4.85, .13, .015, 1], [3, 16, 9.3, 4.85, .12, .015, 1], [18.3, 27.5, 5.9, 4.7, .1, .015], [27.5, 34.5, 3.6, 4.35, .09, .01], [28.15, 35.6, 2.2, 4.33, .07, 0]], flap: [[3.2, 9.4, .76], [11.6, 17.4, .76]], rusuk: [5, 14.5, 21, 24.5], tepi: GELAP },
  sirip: [{ st: [[4.9, 34.6, 10.6, .03], [6.0, 36.6, 8.2, .09], [14.1, 43.1, 3.9, .09], [14.73, 44.0, 2.7, .06]], kemudi: [6.2, 13.9, .8], rusuk: [8.6, 11.2] }], stab: { st: [[.5, 38.6, 6.0, 4.15, .1, 0], [7.4, 43.4, 2.7, 4.2, .09, 0], [7.95, 44, 1.8, 4.2, .06, 0]], elev: [1.4, 7.3, .78] },
  utama: [{ at: [[1.1, 13.4]], z: 1.9, R: .62, W: .38, kolom: [-.4, .4], tiang: .15 }, { at: [[1.1, 29.4]], z: 1.9, R: .62, W: .38, kolom: [-.4, .4], tiang: .15 }, { at: [[24.6, 33.6]], z: 4.3, R: .36, W: .2, kolom: [0], tiang: .08 }], lampu: 22,
  menara: [{ s: 47.1, z: 3.75, R: .5, arah: 'ekor', laras: 4, L: .5, jarak: .09 }],
  ekstra: J => {
    const { K, Y, W, B, rb } = J; bom(K, 'bom', deret(19, 24, 3).flatMap(s => [[-.42, Y(s), rb.atas - .55], [.42, Y(s), rb.atas - .55], [-.42, Y(s), rb.atas - 1.15], [.42, Y(s), rb.atas - 1.15]]), .23, 1.75);
    const pod = [10.4, 18.3].map(x => [x, W.y(x) - 3.7, W.di(x)[3] - 1.85]); naselJet(K, 'pod', cermin(pod.flatMap(([x, y, z]) => [[x - .56, y, z], [x + .56, y, z]])), .55, 4.4, { bahan: B, gaya: 'lurus', ekor: .7, bilah: 12, seg: 22 });
    K.ulang('pod', badan([[.6, .06, .25, .2, .1], [1.5, .42, .5, .38, .08], [3.6, .42, .55, .38, .12], [5.6, .06, .2, .1, .45]], { seg: 16, n: 3 }), cermin(pod), B); DUA.forEach(([s, n]) => pod.forEach(([x, y, z], i) => pilon(K, `pilon_${n}${i}`, s * x, z + .3, y + 1.3, 4.6, z + 1.9, W.y(x) + .3, 4.2, { bahan: B, t: .09 })));
    const x = 6.4, y = W.y(x) + 1.6, Z = [3.55, 2.95]; bom(K, 'bom_sayap', cermin(Z.flatMap(z => [-1.05, 1.05].flatMap(d => [-.36, .36].map(k => [x + k, y + d, z - .12])))), .21, 1.8, CAT('#565c46', .6)); DUA.forEach(([s, q]) => { K.add('rak_bom_' + q, kotak(.2, 4.2, .95, s * x, y, 3.5, .05), B); pilon(K, 'pilon_bom_' + q, s * x, 3.8, y - 1.7, 3.4, W.di(x)[3] - .05, y - 1.4, 3.8, { bahan: B, t: .08 }); });
    DUA.forEach(([s, q]) => { tangki(K, 'tangki_' + q, s * 24.2, W.y(24.2) - .1, 3.45, .5, 6.2, B); pilon(K, 'pilon_tangki_' + q, s * 24.2, 3.85, W.y(24.2) - .4, 2.2, W.di(24.2)[3], W.y(24.2) + .3, 2.2, { bahan: B, t: .08 }); }); K.add('ekor_kaca', `${J.T.kulit(Y(45.3), Y(46.5), .012, .03)} | intersect(${kotak(4, 3, 2, 0, Y(46), 5.15)})`, KACA); },
});
/* ---------- PENGEBOM RINGAN KURSI BERIRING 1954 ---------- Martin B-57B Canberra. P 19,96 × L 19,5 × T 4,52. Ciri: sayap pendek LEBAR nyaris persegi, dua mesin tabung menembus tengah sayap, kanopi gelembung panjang dua awak beriring, stabilo mendongak, rem udara, malam hitam. */
const b57 = (J, zj = 2.36) => kabinKanopi(J, { st: [[2.5, .1, .1, .1, 2.42], [3.2, .46, .66, .4, 2.44], [4.0, .58, .98, .45, 2.44, 2.4], [5.8, .58, 1.0, .45, 2.44, 2.4], [6.9, .42, .66, .4, 2.44], [8.0, .08, .3, .1, 2.44]], alas: 2.5, cincin: [3.5, 4.75, 6.3], kursi: [[0, 4.25, 'pilot'], [0, 5.75, 'navigator']], zj, w: .42, dalam: .72 });
const ST57 = [[0, .06, .06, .06, 1.75], [.3, .34, .32, .32, 1.76], [1.6, .72, .7, .7, 1.82], [3.2, .92, .9, .92, 1.9], [6, .96, .96, .96, 1.95], [11, .96, .96, .96, 1.95], [15.4, .62, .68, .55, 2.15], [18.8, .2, .28, .2, 2.4]];
pes('pengebom-ringan-malam-54', ['Pengebom ringan malam kursi beriring 1954', PB, 'Martin B-57B', 1954, [19.5, 19.96, 4.52]], {
  A: CAT('#2f3235', .6, .05), B: CAT('#3a3e41', .6), st: ST57.map(([s, ...r]) => [s * 1.02, ...r]), sebelum: J => b57(J), radom: .7, garis: [2.3, 7.8, 10.6, 13, 16], bom: [8.3, 11.6, .55, 1.0], antena: [9.4, 14], lampu: 12.4,
  sayap: { st: [[.6, 7.2, 5.7, 2.05, .13, .01], [4.2, 7.3, 5.2, 2.1, .12, .01], [8.6, 9.0, 2.5, 2.4, .1, .008], [9.6, 9.5, 1.5, 2.46, .07, 0]], flap: [[1.2, 2.1, .76], [4.4, 9.2, .76]], rusuk: [5.8, 7.6] },
  jet: { at: [[2.95, 5.9, 2.08]], R: .58, L: 6.6, gaya: 'lurus', pilon: false, ekor: .5, hidung: .42 },
  sirip: [{ st: [[2.6, 14.2, 4.9, .03], [3.0, 15.6, 3.7, .1], [4.25, 17.0, 2.5, .1], [4.52, 17.4, 1.8, .07]], kemudi: [3.05, 4.2, .66] }], stab: { st: [[.15, 16.0, 2.7, 2.55, .1, 0], [2.7, 16.6, 1.8, 2.98, .09, 0], [3.05, 16.9, 1.2, 3.04, .07, 0]], elev: [.45, 2.6, .64] },
  utama: { at: [[2.95, 9.4]], z: 1.6, R: .5, W: .28, kolom: [0], tiang: .09, pintu: [.36, 1.2, .6, 1.2] }, hidung: { s: 3.1, z: 1.4, R: .34, W: .18 },
  ekstra: J => { const { K, Y, W } = J; const T = cermin([4.9, 5.9, 6.9].map(x => [x, W.y(x) + 1.2, W.di(x)[3] - .62])); bom(K, 'bom', T, .18, 1.7); K.ulang('pilon_bom', kotak(.08, .9, .4, 0, 0, .3, .02), T, J.A); K.ulang('meriam', silinder(.03, .7, 0, 0, 0, 'y', 8), cermin([[7.6, W.y(7.6) - .2, W.di(7.6)[3]], [7.95, W.y(7.95) - .2, W.di(7.95)[3]]]), HITAM); },
});
/* ---------- PENGINTAI SAYAP RAKSASA 1964 ---------- Martin/General Dynamics RB-57F. P 21,0 × L 37,3 × T 5,79. Ciri: badan kecil dengan SAYAP LUAR BIASA PANJANG (hampir dua kali badan), dua mesin kipas raksasa di sayap, dua jet kecil tambahan, sirip besar, putih abu; pengendus udara uji nuklir. */
pes('pengintai-sayap-raksasa-64', ['Pengintai tinggi bersayap raksasa 1964', PI, 'General Dynamics RB-57F', 1964, [37.3, 21.03, 5.79]], {
  A: CAT('#c2c8c7', .5, .1), B: CAT('#a9b0b0', .5), st: ST57.map(([s, ...r]) => [s * 1.09, ...r]), sebelum: J => b57(J), radom: 1.5, garis: [2.6, 8, 11, 14, 17], antena: [9.4, 14.4], lampu: 12,
  sayap: { st: [[.6, 7.4, 6.4, 2.35, .14, .015], [4.2, 7.6, 5.6, 2.3, .14, .015], [17.6, 10.2, 2.1, 1.95, .11, .012], [18.55, 10.7, 1.2, 1.94, .07, 0]], flap: [[5.6, 11.4, .76], [11.7, 17.4, .76]], rusuk: [7.6, 13.6] },
  jet: [{ at: [[3.35, 5.2, 2.22]], R: .92, L: 5.6, pilon: false, ekor: .5, bilah: 18 }, { at: [[8.6, 7.0, 1.25]], R: .36, L: 2.7, gaya: 'lurus', ekor: .5 }],
  sirip: [{ st: [[2.7, 14.4, 6.0, .03], [3.2, 15.4, 4.9, .1], [5.4, 17.3, 3.2, .1], [5.79, 17.8, 2.3, .07]], kemudi: [3.3, 5.3, .66], rusuk: [4.4] }], stab: { st: [[.15, 17.0, 3.0, 2.65, .1, 0], [3.4, 17.8, 1.9, 2.75, .09, 0], [3.8, 18.1, 1.3, 2.76, .07, 0]], elev: [.45, 3.3, .64] },
  utama: { at: [[3.35, 10.4]], z: 1.9, R: .5, W: .28, kolom: [0], tiang: .1, pintu: [.36, 1.2, .6, 1.25] }, hidung: { s: 3.2, z: 1.4, R: .34, W: .18 },
  ekstra: J => { const { K, Y } = J; tabung(J, 'corong_udara', 1.05, [[9.0, .1, .1, .1, 1.35], [9.3, .2, .2, .2, 1.35], [11.4, .2, .2, .2, 1.35], [12.4, .05, .05, .05, 1.45]], J.B, 14); K.ulang('kamera_perut', kotak(.42, .5, .05, 0, 0, 0, .02), [[0, Y(8.4), .99], [0, Y(9.4), .99]], KACA); },
});
/* ---------- PATROLI LAUT EMPAT BALING GANDA 1957 ---------- Avro Shackleton MR.3. P 28,19 × L 36,52 × T 7,11. Ciri: turunan pengebom Lancaster: dua SIRIP BULAT di ekor, empat mesin berbaling GANDA berlawanan putar, hidung kaca bersusun dengan dua meriam, tangki di ujung sayap, abu laut gelap. */
pes('patroli-laut-baling-lawan-57', ['Pesawat patroli laut baling berlawanan 1957', PL, 'Avro Shackleton MR.3', 1957, [36.52, 28.19, 7.11]], {
  A: CAT('#59656c', .6, .05), B: CAT('#59656c', .6, .05), atap: [3.75, CAT('#d9dbd6', .5)],
  st: [[0, .12, .12, .14, 2.2], [.3, .5, .5, .55, 2.2], [1.4, .86, .95, .95, 2.3, 2.4], [2.6, 1.02, 1.45, 1.15, 2.5, 2.6, 2.8], [4.0, 1.12, 1.62, 1.25, 2.65, 2.8, 3], [6.6, 1.15, 1.5, 1.25, 2.75, 2.8, 3], [15.5, 1.15, 1.5, 1.25, 2.75, 2.8, 3], [22, .8, 1.05, .8, 3.0], [27.2, .3, .42, .34, 3.35], [28.1, .1, .14, .12, 3.4]],
  hk: { s: 1.35, cincin: [.5, .95], jari: 8 }, kok: { s: 4.0, s0: 2.75, s1: 5.1, zl: 2.54, z0: 3.52, z1: 4.08, lebar: .46, melebar: 6 }, bom: [8.6, 14.6, .82, 1.4], garis: [2.4, 5.4, 8, 15.6, 19, 23], jendela: [[[6.2, 16.6, 18.4], 0, 0, 3.4, { w: .24, h: .2 }]], pintu: [[1, 17.6, 2.8, .9, 1.4]], antena: [6.4, 9.0, 14],
  sayap: { st: [[.6, 8.0, 5.6, 2.4, .16, .018, 1], [5.4, 8.1, 5.0, 2.5, .16, .018, 1], [17.4, 9.7, 2.0, 3.35, .12, .012], [18.0, 10.0, 1.4, 3.4, .08, 0]], flap: [[1.6, 9.6, .75], [9.9, 17.2, .74]], rusuk: [7.6, 13], tepi: GELAP },
  turbo: { at: [[3.9, 5.3, 2.62], [8.1, 5.6, 2.92]], R: .52, L: 5.4, Rp: 1.98, bilah: 3, lebar: .32, kontra: .38, spinner: [.3, .8], naik: .1, dagu: 1.3, garis: [.12, .3], catSpinner: CAT('#a63a32', .55) },
  sirip: [{ x: 4.65, st: [[2.55, 25.2, 1.5, .08], [3.0, 24.6, 2.6, .1], [4.6, 24.3, 3.1, .1], [6.2, 24.7, 2.5, .1], [7.11, 25.6, 1.2, .07]], kemudi: [2.95, 6.4, .6], rusuk: [4.6] }], stab: { st: [[.2, 23.9, 3.3, 3.75, .11, 0], [4.7, 24.4, 2.5, 4.1, .1, 0]], elev: [.6, 4.2, .62] },
  utama: { at: [[3.9, 11.2]], z: 2.4, R: .56, W: .34, tiang: .12, pintu: [.72, 1.5, .8, 1.85] }, hidung: { s: 3.2, z: 1.6, R: .4, W: .24 },
  ekstra: J => { const { K, Y, A } = J; K.ulang('meriam_hidung', silinder(.04, 1.3, 0, 0, 0, 'y', 8), [[-.2, Y(1.55), 3.42], [.2, Y(1.55), 3.42]], HITAM); K.add('menara_hidung', bola(.42, .5, .34, 0, Y(2.15), 3.4, 14), A); tabung(J, 'tangki_ujung', 17.95, [[8.6, .05, .05, .05, 3.38], [9.4, .34, .34, .34, 3.38], [11.6, .34, .34, .34, 3.38], [12.8, .05, .05, .05, 3.42]]); K.add('kubah_radar', badan([[Y(16.4), .1, .1, .1, 1.6], [Y(16.8), .55, .3, .45, 1.55], [Y(17.8), .55, .3, .5, 1.58], [Y(18.4), .1, .1, .1, 1.75]], { seg: 20, n: 3 }), GELAP); },
});
/* ---------- PENGACAU & PENGEBOM TAKTIS 1956 ---------- Douglas B-66B Destroyer. P 22,9 × L 22,1 × T 7,19. Ciri: sayap sapu tinggi dengan dua mesin menggantung di bawahnya, badan gemuk rendah, kaca pilot di puncak hidung, sirip tinggi, senapan ekor, roda di sisi badan. */
pes('pengebom-taktis-dua-mesin-56', ['Pengebom taktis dua mesin 1956', PB, 'Douglas B-66B Destroyer', 1956, [22.1, 22.9, 7.19]], {
  A: PERAK, B: PERAK2,
  st: [[0, .08, .08, .08, 1.85], [.3, .4, .38, .4, 1.85], [1.6, .85, .85, .85, 1.95], [2.9, 1.02, 1.32, 1.05, 2.1, 2.2], [4.2, 1.1, 1.44, 1.15, 2.15, 2.2], [6.4, 1.12, 1.26, 1.15, 2.2], [13.6, 1.12, 1.2, 1.12, 2.25], [18.6, .72, .82, .66, 2.55], [21.8, .4, .45, .4, 2.75], [22.4, .32, .36, .32, 2.75]],
  kok: { s: 3.75, s0: 2.65, s1: 4.7, zl: 1.78, z0: 2.82, z1: 3.32, lebar: .42 }, radom: 1.3, bom: [8.0, 12.2, .66, 1.2], garis: [2.2, 5.2, 7.4, 13.4, 16.4, 19.4], jalur: [[5, 19, 2.6]], antena: [6.4, 9],
  sayap: { st: [[.8, 7.0, 5.4, 3.35, .11, .01], [3.9, 9.0, 4.3, 3.22, .11, .01], [10.4, 13.0, 2.2, 2.95, .09, .008], [11.05, 13.6, 1.3, 2.93, .06, 0]], flap: [[1.4, 6.6, .74], [6.8, 10.3, .74]], rusuk: [5.4, 8.6] }, punggung: [6.4, 12.8, .9, 3.3, .22],
  jet: { at: [[3.8, 5.9, 2.0]], R: .62, L: 5.0, gaya: 'lurus', ekor: .6 },
  sirip: [{ st: [[3.1, 13.8, 7.0, .03], [3.9, 15.6, 5.2, .1], [6.85, 18.8, 2.7, .1], [7.19, 19.3, 1.9, .07]], kemudi: [4.0, 6.8, .7], rusuk: [5.4] }], stab: { st: [[.3, 17.6, 3.5, 3.0, .1, 0], [3.7, 19.9, 1.7, 3.55, .09, 0], [4.1, 20.3, 1.1, 3.62, .06, 0]], elev: [.7, 3.6, .66] },
  utama: { at: [[1.3, 10.6]], z: 1.7, R: .56, W: .32, kolom: [0], tiang: .11, pintu: [.42, 1.4, .7, 1.25] }, hidung: { s: 4.0, z: 1.5, R: .36, W: .2 }, menara: [{ s: 22.45, z: 2.76, R: .32, arah: 'ekor', L: .45, jarak: .1 }],
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-besar-11.mjs', ASET);
