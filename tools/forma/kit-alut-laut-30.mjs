// Kapal tempur Perang Dunia II (gelombang 2, bagian "Layar–PD II" 1/9) + perakit kapal ringkas yang dipakai -31…-38.
// Pakai: node tools/forma/kit-alut-laut-30.mjs [kunci…]
import * as F from './kit-alut-laut-alat.mjs';
const { pabrikRapi, tulis, ALAT: A, menara, deretan, jumlah, kotak, silinder, bola, pipa, prismaX, prismaZ, bubut, f, M, hex, CAT, HITAM, BAJA, GELAP, MERAH_LUNAS, dua, loftZ, raga, baterai, tutupLama, DEK_A, DEK_T, DEK_R, DEK_H, JATI } = F;
export const DATA = {}, ASET = {};

/* ================= PERAKIT RINGKAS =================
   Metode tambahan pada K (dipasang oleh `galangan`): letak u = 0 haluan … 1 buritan, z meter dari lunas, arah derajat (0 = haluan). */
export const ringkas = {
  siap(c, o = {}) { this.warna = { lam: c, atas: c, dek: JATI, bawah: MERAH_LUNAS, garis: GELAP, ...o }; return c; },
  no(id) { this.hitung ||= {}; return id + (this.hitung[id] = (this.hitung[id] || 0) + 1); },
  /** kubah utama segaris: [[u, arah, tinggi barbet, x, z],…] → part m1, m2, … */
  ut(buat, di, r = 4) { di.forEach(([u, arah = 0, t = .8, x = 0, z]) => baterai(this, buat, [[this.no('m'), x, u, z, arah, t]], { r })); },
  /** kubah kembar kiri-kanan sebagai part: [[x, u, z, arah, tinggi barbet],…] */
  sm(buat, di, r = 2.2) { di.forEach(([x, u, z, arah = 0, t = .5]) => { const n = this.no('s'); [-1, 1].forEach(s => baterai(this, buat, [[n + (s > 0 ? 'k' : ''), s * x, u, z, s * arah, t]], { r })); }); },
  /** satu blok dengan perlengkapan bawaan: jenis '' biasa · 'j' anjungan berkaca · 'p' polos tanpa pagar */
  g(z, u0, u1, w, h, jenis = '', o = {}) {
    const l = (u1 - u0) * this.L, n = Math.max(1, Math.round(l / 3.6)), bulat = o.bulat || [Math.min(w * .32, l * .4), Math.min(w * .14, l * .3)];
    return this.blok(this.no('blok'), u0, u1, w, h, { ...(z === undefined ? {} : { z }), bulat, pagar: jenis !== 'p', ...(jenis === 'j' ? { jend: { z: h * .42, h: Math.min(1, h * .36), sisi: .7, tiang: 1 } } : jenis === 'p' ? { tempelan: false } : { tingkap: h > 1.8 ? (h > 4.4 ? [[1.5, n], [h - 1.4, n]] : [[Math.min(1.5, h * .6), n]]) : [], pintu: h > 2.1 && l > 5 ? Math.max(1, Math.round(l / 24)) : 0 }), ...o });
  },
  /** tumpukan blok: [[u0,u1,w,h,jenis,opsi],…] dari z ke atas → tinggi puncak */
  G(z, daftar) { let q = z; daftar.forEach(d => { q = this.g(q, ...d); }); return q; },
  /** cerobong: [[u, tinggi, a, b, opsi],…] */
  C(z, daftar) { daftar.forEach(([u, h, a, b, o = {}]) => this.cerobong(this.no('cerobong'), u, h, a, b, { ...(z === undefined ? {} : { z }), topi: Math.min(1.8, h * .12), pipa: 3, tudung: true, ...o })); },
  /** pipa asap/menara lonjong menurut ruas [[z, geser y, a, b, geser x],…]; topi = tinggi pita gelap */
  L_(nama, u, ruas, bahan = this.warna.atas, topi = 0, e = 2, x0 = 0) {
    const ring = ([z, d, a, b, x = 0]) => [z, deretan(0, 23, 24).map(i => { const t = (i * Math.PI) / 12, c = Math.cos(t), s = Math.sin(t); return [x0 + x + a * Math.sign(c) * Math.abs(c) ** (2 / e), this.y(u) + d + b * Math.sign(s) * Math.abs(s) ** (2 / e)]; })];
    this.add(nama, loftZ(ruas.map(ring)), bahan); if (topi) { const q = ruas.at(-1); this.add(nama + '_topi', `${loftZ([ring([q[0] - .05, q[1], q[2] + .03, q[3] + .03, q[4]]), ring([q[0] + topi, q[1] + topi * .15, q[2] * .98, q[3] * .98, q[4]])])} | cut(${loftZ([ring([q[0] + topi - .8, q[1], q[2] * .84, q[3] * .88, q[4]]), ring([q[0] + topi + .2, q[1] + topi * .15, q[2] * .84, q[3] * .88, q[4]])])})`, GELAP); }
    return ruas.at(-1)[0] + topi;
  },
  tg(u, h, z, o = {}) { this.tiang(this.no('tiang'), u, h, { z, r: Math.max(.14, h * .014), ...o }); return z + h; },
  pk(w, x, u, z, a = 0) { this.radar(this.no('pengukur'), A.pengukur(w, this.warna.atas), [x, u, z, a]); },
  ph(x, u, z, a = 0) { this.radar(this.no('pengarah'), A.pengarah(this.warna.atas), [x, u, z, a]); },
  rj(w, h, x, u, z, t = .09) { this.radar(this.no('radar'), A.jaring(w, h, BAJA, t), [x, u, z - .35]); },
  so(L, r = .6) { this.pasang(this.no('sorot'), A.sorot(r, this.warna.atas), L); },
  a4(L) { this.pasang(this.no('empat40'), [...A.bak(2, 1, this.warna.atas), ...A.bofors4(this.warna.atas)], dua(L)); },
  a40(L) { this.pasang(this.no('ganda40'), [...A.bak(1.6, 1, this.warna.atas), ...A.bofors2(this.warna.atas)], dua(L)); },
  a25(L) { this.pasang(this.no('tiga25'), A.tiga25(this.warna.atas), dua(L)); },
  a20(L) { this.pasang(this.no('ringan20'), A.oerlikon(this.warna.atas), dua(L)); },
  pom(L) { this.pasang(this.no('pompom'), A.pompom(this.warna.atas), dua(L)); },
  /** tabung torpedo putar: [[x, u, z, arah, n, perisai],…] */
  tor(L) { L.forEach(([x, u, z, a = 0, n = 3, perisai = false]) => this.pasangPart(this.no('torpedo'), A.torpedoTabung(n, { perisai, cat: this.warna.atas }), [x, u, z, a], ['y', -1.5, 1.5])); },
  /** rel & pelontar bom dalam */
  bd(x, u, lontar = []) { this.pasang(this.no('bomdalam'), A.relBomDalam(this.warna.atas), dua([[x, u]])); if (lontar.length) this.pasang(this.no('pelontar'), A.pelontarBom(this.warna.atas), dua(lontar)); },
  dr(L, t = 8, l = 10) { this.pasang(this.no('derek'), A.derek(t, l, this.warna.atas), L); },
  ap(x, u, z, a = 0, l = 18, terbang = true) { this.pasang(this.no('ketapel'), A.ketapel(l), [[x, u, z, a]]); if (terbang) this.pasang(this.no('pesawatapung'), A.pesawatApung(CAT('#6d7f86', .6), terbang !== 1), [[x, u, z + 1.4, a]]); },
  se(L, l = 9, b = 2.5) { this.sekoci(dua(L), { L: l, B: b }); },
  rk(L) { this.pasang(this.no('rakit'), A.carley(CAT('#a08d62', .8)), dua(L)); },
  tl(o) { tutupLama(this, o); },
  /** meriam kasemat di sisi lambung, laras dirapatkan serong ke haluan (u < .5) atau buritan */
  kas(us, z, k = 1, r = .12) { us.forEach(u => [-1, 1].forEach(s => { const a = s * (u < .5 ? -68 : 68), o = { sisi: [s] }, c = this.warna.atas; this.tempel('kasemat', `cyl(${f(1.25 * k)},${f(2.2 * k)},segs=20) | scale(.62,1,1)`, [[u, z]], c, o); this.tempel('kasemat_laras', `cyl(${f(r * k)},${f(4.6 * k)},segs=12,axis=x) | move(${f(2.6 * k)},0,0) | add(cyl(${f(r * 1.7 * k)},${f(1.4 * k)},segs=12,axis=x) | move(${f(1 * k)},0,0)) | rot(0,0,${a})`, [[u, z]], c, o); this.tempel('kasemat_celah', `${kotak(.1, .5 * k, .5 * k, .78 * k, 0, 0)} | rot(0,0,${a * .7})`, [[u, z]], HITAM, o); })); },
  /** pos intip kotak bertingkat di tiang: [[z, lebar, tinggi],…] */
  pos(u, L, bundar = false, x = 0) { L.forEach(([z, w, t]) => this.pasang(this.no('pos'), [[bundar ? `cyl(${f(w / 2)},${f(t)},segs=22) | move(0,0,${f(t / 2)}) | add(cyl(${f(w / 2 + .25)},.16,segs=22) | move(0,0,${f(t + .02)}))` : `${kotak(w, w, t, 0, 0, t / 2, .4)} | add(${kotak(w + .5, w + .5, .16, 0, 0, t + .02, .3)})`, this.warna.atas], [bundar ? `cyl(${f(w / 2 + .04)},${f(t * .28)},segs=22) | move(0,0,${f(t * .62)})` : `${kotak(w + .06, w * .76, t * .28, 0, 0, t * .62)} | add(${kotak(w * .76, w + .06, t * .28, 0, 0, t * .62)})`, GELAP]], [[x, u, z]])); },
};
/** pendaftar aset: kapal(kunci, data, K => …) dengan metode ringkas di atas */
export const galangan = (ASET, DATA) => { const k = pabrikRapi(ASET, DATA); return (kunci, d, isi) => k(kunci, d, K => { Object.assign(K, ringkas); isi(K); }); };
/** pembuat menara ringkas: gaya, [w, l, t], n laras, kaliber (jari-jari), panjang laras, jarak */
export const MN = (c, gaya, [w, l, t], n, kal, pj, jarak, o = {}) => () => menara({ gaya, w, l, t, n, kal, pj, ...(jarak ? { jarak } : {}), cat: c, ...o });
/** menara pagoda bertumpuk: T = [[lebar, tinggi, maju],…]; tingkat genap berpagar, ganjil berkaca */
export const pagoda = (K, u, z, T, pjg = 9) => { T.forEach(([w, h, m = 0], i) => { const L = K.L; z = K.blok('pagoda' + i, u - pjg / 2 / L - m / L, u + pjg / 2 / L - (i * .06 * pjg) / L, w, h, { z, bulat: [w * .3, 1], ...(i % 2 ? { jend: { z: h * .4, h: h * .34, sisi: .6, tiang: 3.4 } } : { tingkap: [[h * .55, 1]] }), pagar: i % 2 === 0, tempelan: false }); }); return z; };
const kapal = galangan(ASET, DATA), KB = 'Kapal tempur dan penjelajah';
const tonjol = [[0, .72], [2, .96], [5, 1], [9.4, 1], [11, .94], [20, .93]];

/* ---------- RAJA GEORGE V ---------- P 227,1 × L 31,4. Ciri: haluan RENDAH & tegak, kubah berlaras EMPAT di depan dan belakang + satu kubah kembar bertumpuk di depan, dua cerobong berjauhan, ketapel melintang di tengah, delapan kubah kembar kecil. */
kapal('kapal-tempur-empat-dua-empat-41', { nama: 'Kapal tempur kubah empat-dua-empat 1941', kelompok: KB, acuan: 'HMS King George V / Prince of Wales, tenggelam dekat Malaya 1941 (227,1 × 31,4 m, sarat 9,9 m)', tahun: 1941, ukuran: [31.4, 227.1, 51], draf: 9.9 }, K => {
  const c = K.siap(CAT('#8f999b', .62), { belang: [[CAT('#4c5c66', .65), [[.1, 0], [.22, 0], [.34, 30], [.24, 30]]], [CAT('#5f6f5f', .65), [[.36, 0], [.47, 0], [.42, 30], [.35, 30]]], [CAT('#4c5c66', .65), [[.62, 0], [.74, 0], [.68, 30], [.55, 30]]], [CAT('#5f6f5f', .65), [[.84, 0], [.93, 0], [1.01, 30], [.88, 30]]]] });
  raga(K, { L: 227.1, B: 31.4, D: 16.8, T: 9.9, dek: [[0, 17.8], [.25, 17], [.8, 16.6], [1, 16.6]], hal: 'lurus', bur: 'cermin', gemuk: .6 });
  const q4 = MN(c, 'datar', [15, 15, 3.4], 4, .36, 12.6, 2.5), q2 = MN(c, 'datar', [9.8, 13, 3.3], 2, .36, 12.6, 2.6); K.ut(q4, [[.2, 0, 1], [.77, 180, 1]], 6); K.ut(q2, [[.285, 0, 4]], 4.6);
  const r = K.g(16.6, .33, .7, 19, 2.8, '', { pintu: 3 }), z = K.G(r, [[.34, .425, 14, 5.4], [.345, .42, 13, 3], [.35, .405, 11, 2.8], [.352, .395, 13, 2.7, 'j'], [.36, .39, 8, 2.4]]); K.pk(6, 0, .368, z); K.ph(-4.6, .372, z - 2.4); K.ph(4.6, .372, z - 2.4); K.tg(.41, 21, r + 11, { kaki: 7, andang: [[12, 9], [16, 5]] }); K.rj(4.6, 2.6, 0, .41, r + 27.6);
  K.C(r, [[.455, 15.6, 2.7, 4], [.6, 15.6, 2.7, 4]]); K.g(r, .435, .49, 13, 3, 'p'); K.ap(0, .53, r, 90, 26); K.dr(dua([[8, .565, r, 20]])); const b = K.G(r, [[.575, .69, 12, 3.4], [.635, .685, 9, 4.6]]); K.ph(0, .672, b); K.pk(6, 0, .652, b); K.tg(.628, 27, r + 3.4, { kaki: 7, andang: [[14, 8], [21, 5]] });
  const k = MN(c, 'datar', [5.4, 6.6, 2.5], 2, .14, 5.6, 1.9); K.sm(k, [[12.4, .4, 16.8, 8, .5], [10.6, .435, r, 6, .5], [10.6, .585, r, 174, .5], [12.4, .622, 16.8, 172, .5]], 2.6); K.pom([[6.2, .438, r + 3], [6.6, .7, 16.8, 180], [3.2, .285, 24.3]].slice(0, 2)); K.a20([[4, .1], [8, .16], [13, .5], [13, .55], [9, .86], [5, .95]]); K.se([[8.4, .505, r], [8.4, .54, r + 0]], 10, 2.7); K.so(dua([[5, .475, r + 3]]), .7); K.rk([[7.1, .375, r + 2.4], [6.1, .61, r + 1.6]]);
  K.tl({ tingkap: [[.05, .95, 36, 3], [.08, .3, 10, 5.4]], jangkar: [.035, 3, 1.8], palka: [[0, .08], [0, .85], [0, .92]], x: [3.8, 9], R: 2.2, lampu: [.37, 6.6, r + 13] });
});
/* ---------- DUNKERQUE ---------- P 214,5 × L 31,1. Ciri: dua kubah berlaras EMPAT berjauhan di depan, menara jangkung ramping, SATU cerobong tegak terpisah, buritan panjang kosong berhanggar pesawat & ketapel. */
kapal('kapal-tempur-hanggar-buritan-37', { nama: 'Kapal tempur berhanggar buritan 1937', kelompok: KB, acuan: 'Dunkerque (214,5 × 31,1 m, sarat 8,7 m)', tahun: 1937, ukuran: [31.1, 214.5, 52], draf: 8.7 }, K => {
  const c = K.siap(CAT('#6d7a86', .6)); raga(K, { L: 214.5, B: 31.1, D: 14.8, T: 8.7, dek: [[0, 18.6], [.12, 16.6], [.3, 15.2], [.72, 14.8], [.72, 12.2], [1, 12.4]], hal: 'miring', bur: 'cermin', gemuk: .4 });
  K.ut(MN(c, 'datar', [14.4, 14.6, 3.7], 4, .33, 12.4, 2.6), [[.245, 0, 1.1], [.37, 0, 4.2]], 6);
  const r = K.g(14.7, .425, .72, 17, 2.7, '', { pintu: 3 }), z = K.G(r, [[.435, .5, 12, 4.8], [.437, .492, 13, 2.7, 'j'], [.445, .485, 8, 6], [.448, .482, 9, 2.4], [.452, .478, 6, 4]]); K.pk(12, 0, .465, z); K.L_('batang', .465, [[z + 1, 0, 1.6, 1.6], [z + 4, 0, 1.5, 1.5]]); K.pk(8, 0, .465, z + 4); K.pk(5, 0, .465, z + 6.4); K.tg(.478, 13, z, { andang: [[8, 7]] });
  K.C(r, [[.575, 15, 3, 4.4, { gelang: 3 }]]); K.g(r, .545, .61, 11, 2.7, 'p'); const b = K.G(r, [[.63, .715, 11, 4.4], [.64, .69, 8, 3.4]]); K.pk(6, 0, .665, b); K.tg(.645, 15, b, { andang: [[9, 7]] });
  const s4 = MN(c, 'datar', [8.6, 8.8, 2.8], 4, .15, 5.6, 1.4), s2 = MN(c, 'datar', [5.4, 6.6, 2.5], 2, .15, 5.6, 1.6); K.ut(s4, [[.758, 180, 3.6]], 3.4); K.ut(s4, [[.69, 173, .5, 11.6, 14.8], [.69, 187, .5, -11.6, 14.8]], 3.4); K.sm(s2, [[12.6, .52, 14.9, 10]], 2.5);
  K.g(12.2, .8, .875, 12, 6, '', { bulat: [.6, .6], tingkap: [[2, 4], [4.4, 4]] }); K.pintuHanggar('pintu', .875, 12.3, 9, 5); K.ap(0, .93, 12.4, 0, 22); K.dr([[8.6, .89, 12.3, 150]]); K.a40([[8, .455, r], [8, .605, r], [6, .84, 18.3]]); K.a20([[4, .1], [9, .17], [13, .6], [11, .78]]); K.se([[8, .535, r], [7, .64, r]], 9, 2.5);
  K.tl({ pagar: [[.02, .715], [.73, .985]], tingkap: [[.05, .95, 34, 3]], jangkar: [.04, 4, 1.7], palka: [[0, .08], [0, .97]], x: [3.8, 8.6], R: 2.1, lampu: [.46, 6.5, r + 5.6] });
});
/* ---------- LITTORIO ---------- P 237,8 × L 32,8. Ciri: haluan bergaris MIRING MERAH-PUTIH, menara silinder bertingkat, dua cerobong rapat, kubah belakang bertengger SANGAT TINGGI, dua belas kubah bulat 90 mm berderet di sisi. */
kapal('kapal-tempur-haluan-belang-merah-40', { nama: 'Kapal tempur haluan belang merah 1940', kelompok: KB, acuan: 'Littorio / Vittorio Veneto (237,8 × 32,8 m, sarat 9,6 m)', tahun: 1940, ukuran: [32.8, 237.8, 50], draf: 9.6 }, K => {
  const c = K.siap(CAT('#9aa5a8', .6), { dek: CAT('#8a8f8c', .85) }); raga(K, { L: 237.8, B: 32.8, D: 15.6, T: 9.6, dek: [[0, 18.4], [.13, 17], [.3, 16], [.7, 15.6], [.7, 13], [1, 13.2]], hal: 'gunting', bur: 'jelajah', gemuk: .45 });
  const me = CAT('#b23a30', .8), pu = CAT('#d9d9d2', .8); deretan(0, 5, 6).forEach(i => K.add('belang_dek', `${prismaZ([[-16, K.y(.05 + i * .021)], [16, K.y(.05 + i * .021) + 14], [16, K.y(.05 + (i + 1) * .021) + 14], [-16, K.y(.05 + (i + 1) * .021)]], 14, 19)} | intersect(${prismaX([[-119, 18.6], [K.y(.13), 17.06], [K.y(.24), 16.42], [K.y(.24), 16.2], [K.y(.13), 16.9], [-119, 18.2]], -16, 16)}) | intersect(${loftZ([[14, K.garisAir(15.8, .3)], [19, K.garisAir(17.4, .3)]])})`, i % 2 ? pu : me));
  const m = MN(c, 'datar', [12.4, 14, 3.4], 3, .38, 14, 3); K.ut(m, [[.215, 0, 1], [.3, 0, 4.2], [.735, 180, 5.6]], 5.8);
  const r = K.g(15.5, .345, .69, 18, 2.8, '', { pintu: 3 }), z = K.G(r, [[.35, .425, 14, 3.4], [.355, .41, 15, 2.6, 'j']]); K.L_('menara_bulat', .38, [[z, 0, 4.6, 4.8], [z + 5, 0, 4.2, 4.4], [z + 5.1, 0, 5, 5.2], [z + 5.4, 0, 5, 5.2], [z + 5.5, 0, 3.8, 4], [z + 9.5, 0, 3.4, 3.6], [z + 9.6, 0, 4.2, 4.4], [z + 9.9, 0, 4.2, 4.4], [z + 10, 0, 2.6, 2.6], [z + 11.6, 0, 2.6, 2.6]]); K.add('celah_menara', jumlah([z + 3.2, z + 8.3].map((q, i) => `cyl(${[4.42, 3.72][i]},.8,segs=30) | scale(1,1.04,1) | move(0,${f(K.y(.38))},${f(q)})`)), GELAP); K.pk(8, 0, .38, z + 11.6); K.pk(6, 0, .38, z + 13.9); K.tg(.402, 15, z + 5.4, { andang: [[9, 7]] });
  K.C(r, [[.46, 13.4, 2.7, 3.8], [.525, 13.4, 2.7, 3.8]]); K.g(r, .44, .55, 11, 2.6, 'p'); const b = K.G(r, [[.6, .69, 12, 4], [.625, .67, 8, 4]]); K.pk(6, 0, .645, b); K.tg(.605, 27.5, r + 4, { kaki: 7, andang: [[15, 9], [20, 5]] });
  K.sm(MN(c, 'datar', [8, 8.6, 2.7], 3, .16, 7, 2), [[12, .355, 15.7, 8, .6], [12, .665, 15.6, 172, .6]], 3.4); K.pasang('m90', MN(c, 'bundar', [3.8, 4.4, 2.6], 1, .1, 3.8)().semua, dua([[11.6, .425, 15.6, 80], [11.6, .465, 15.6, 80], [11.6, .505, 15.6, 80], [11.6, .545, 15.6, 100], [11.6, .585, 15.6, 100], [11.6, .625, 15.6, 100]]));
  K.a40([[6.4, .435, r + 2.6], [6, .59, r]]); K.a20([[13, .32], [9, .77], [8, .8]]); K.ap(0, .935, 13.2, 180, 22, 1); K.dr([[7, .96, 13.1, 120]]); K.se([[8.2, .575, r], [8, .43, r]], 9, 2.4); K.tl({ pagar: [[.02, .695], [.71, .985]], tingkap: [[.05, .95, 38, 3]], jangkar: [.05, 4, 1.8], palka: [[0, .86]], x: [4, 9.4], R: 2.2, lampu: [.375, 7.5, r + 5] });
});
/* ---------- KONGO ---------- P 222 × L 31. Ciri: DUA cerobong bundar besar, menara pagoda di depan, empat kubah kembar dengan kubah ketiga TERPENCIL jauh dari kubah keempat, badan ramping. */
kapal('kapal-tempur-pagoda-dua-cerobong-40', { nama: 'Kapal tempur pagoda dua cerobong 1940', kelompok: KB, acuan: 'Kongo/Haruna setelah dirombak (222 × 31 m, sarat 9,7 m)', tahun: 1940, ukuran: [31, 222, 53], draf: 9.7 }, K => {
  const c = K.siap(CAT('#5d6970', .6)); raga(K, { L: 222, B: 31, D: 15.6, T: 9.7, dek: [[0, 19], [.18, 16.8], [.72, 15.8], [.72, 13.2], [1, 13.6]], hal: 'gunting', bur: 'jelajah', gemuk: .35, tampang: tonjol }); K.ut(MN(c, 'siku', [9.6, 12.6, 3.3], 2, .36, 13, 2.8, { telinga: true }), [[.17, 0, 1], [.25, 0, 4.2], [.665, 180, 1.4], [.8, 180, 1]], 4.7);
  const r = K.g(15.7, .3, .61, 16, 2.7, '', { bulat: [5, 3] }), z = pagoda(K, .345, r, [[12, 3], [11, 2.7, 1], [11.6, 2.5, .6], [9.6, 2.6, 1.4], [10, 2.5, .4], [8, 2.5, 1.2], [8.4, 2.3, .4], [6.6, 2.2, .8]], 10); K.pk(9, 0, .342, z); K.ph(0, .337, z + 2.2); K.add('kaki_pagoda', jumlah([-1, 1].flatMap(s => [-3.6, 4].map(q => pipa([[s * 6.2, K.y(.345) + q * 1.3, r], [s * 3.2, K.y(.345) + q * .6, z - 3]], .4)))), c); K.so(dua([[4.8, .355, r + 10.8]]), .7);
  K.C(r, [[.43, 15.4, 2.7, 3.2, { gelang: 3 }], [.525, 15.4, 2.9, 3.6, { gelang: 3 }]]); K.g(r, .41, .55, 11, 2.4, 'p'); K.so(dua([[3.4, .478, r + 2.4]]), .7); const b = K.G(r, [[.565, .61, 9, 4], [.57, .6, 7, 3.4], [.575, .598, 8, 2.2]]); K.pk(7, 0, .588, b); K.tg(.56, 34, r, { kaki: 8, andang: [[20, 10], [26, 6]] });
  K.kas([.3, .36, .42, .48, .54, .6], 13.4, .72); K.pasang('meriam_udara', MN(c, 'perisai', [4.2, 4.6, 2.4], 2, .1, 3.6, 1.4)().semua, dua([[8.6, .4, r, 80], [8.6, .455, r, 90], [8.6, .54, r, 100]])); K.a40([[5, .425, r + 2.4], [5, .54, r + 2.4]]); K.a25([[9, .13], [12, .64], [8, .9]]); K.ap(0, .735, 13.3, 90, 20); K.dr([[7, .755, 13.3, 150]]); K.se([[9.6, .5, r], [9.6, .58, r]], 10, 2.6);
  K.tl({ pagar: [[.02, .715], [.73, .985]], tingkap: [[.05, .95, 34, 4.8], [.76, .95, 9, 2.4]], jangkar: [.05, 4, 1.8], palka: [[0, .08], [0, .88], [0, .94]], x: [4, 8.6], R: 2.1, lampu: [.33, 5.9, r + 7] });
});
/* ---------- FUSO ---------- P 212,8 × L 33,1. Ciri: ENAM kubah kembar sepanjang badan, pagoda tertinggi & paling CONDONG ke depan (pinggang ramping), satu cerobong, kubah ketiga persis di depan cerobong. */
kapal('kapal-tempur-enam-kubah-pagoda-38', { nama: 'Kapal tempur enam kubah berpagoda miring 1938', kelompok: KB, acuan: 'Fuso setelah dirombak (212,8 × 33,1 m, sarat 9,7 m)', tahun: 1938, ukuran: [33.1, 212.8, 57], draf: 9.7 }, K => {
  const c = K.siap(CAT('#6b767b', .6)); raga(K, { L: 212.8, B: 33.1, D: 15.8, T: 9.7, dek: [[0, 18.6], [.2, 16.6], [.72, 15.8], [.72, 13.2], [1, 13.4]], hal: 'sendok', bur: 'jelajah', gemuk: .55, tampang: tonjol }); K.ut(MN(c, 'siku', [9.6, 12.4, 3.2], 2, .36, 12.6, 2.8, { telinga: true }), [[.145, 0, 1], [.222, 0, 4], [.41, 0, 3.4], [.595, 180, 3.6], [.77, 180, 3.8], [.85, 180, 1]], 4.7);
  const r = K.g(15.8, .285, .375, 15, 2.7, '', { bulat: [5, 3] }); let z = r; [[11, 3, 8.6, 0], [9, 3, 6.6, .4], [8, 3, 5.4, 1], [10, 2.6, 7, 2], [9, 2.6, 6.6, 2.8], [10.6, 2.4, 7.4, 3.4], [8.6, 2.5, 7, 3.8], [9.4, 2.3, 7, 4.2], [7, 2.3, 6, 4.2], [7.6, 2.2, 5.6, 4.4]].forEach(([w, h, p, m], i) => { const y = K.y(.335) - m; z = K.blok('pagoda' + i, 0, 0, w, h, { y: [y - p / 2, y + p / 2], z, bulat: [w * .3, 1], ...(i % 2 ? { jend: { z: h * .4, h: h * .34, sisi: .6, tiang: 3 } } : { tingkap: [[h * .55, 1]] }), pagar: i % 2 === 0, tempelan: false }); }); K.pk(8, 0, .312, z); K.add('kaki_pagoda', jumlah([-1, 1].map(s => pipa([[s * 5, K.y(.36), r], [s * 3, K.y(.325), z - 6]], .5))), c); K.tg(.33, 9, z, { andang: [[6, 5]] });
  const t = K.g(15.8, .455, .56, 14, 2.7, '', { bulat: [2, 2] }); K.C(t, [[.5, 14.6, 2.9, 4, { gelang: 3 }]]); K.g(t, .475, .53, 10, 2.6, 'p'); K.so(dua([[4.2, .485, t + 2.6], [4.2, .52, t + 2.6]]), .7); const b = K.G(15.8, [[.645, .72, 11, 4.4], [.65, .7, 8.4, 4.4], [.655, .69, 9, 2.6], [.66, .685, 6, 3]]); K.pk(7, 0, .672, b); K.tg(.652, 22, b - 3, { andang: [[12, 8], [17, 5]] });
  K.kas([.29, .34, .39, .44, .49, .54, .59], 13.2, .72); K.pasang('meriam_udara', MN(c, 'perisai', [4.2, 4.6, 2.4], 2, .1, 3.6, 1.4)().semua, dua([[9, .465, t, 80], [9.4, .55, t, 100], [9, .695, 15.8, 100], [9.4, .36, r - 2.6, 80]])); K.a40([[4, .54, t + 2.6], [7, .635, 15.8]]); K.a25([[9, .11], [6, .92]]); K.ap(-6, .925, 13.4, 8, 18); K.dr([[3, .955, 13.4, 170]], 8, 8); K.se([[8.6, .51, t]], 9, 2.4);
  K.tl({ pagar: [[.02, .715], [.73, .985]], tingkap: [[.05, .95, 34, 4.8]], jangkar: [.05, 3.6, 1.8], palka: [[0, .08], [0, .9]], x: [4, 8.6], R: 2.1, lampu: [.31, 5.6, r + 13] });
});
/* ---------- CAROLINA UTARA ---------- P 222,1 × L 33. Ciri: tiga kubah berlaras tiga, menara RAMPING tinggi seperti cerutu, dua cerobong ramping terpisah, sepuluh kubah kembar 127 berjajar dua tingkat, buritan bulat berketapel dua. */
kapal('kapal-tempur-menara-ramping-41', { nama: 'Kapal tempur menara ramping 1941', kelompok: KB, acuan: 'USS North Carolina / Washington (222,1 × 33 m, sarat 10,8 m)', tahun: 1941, ukuran: [33, 222.1, 57], draf: 10.8 }, K => {
  const a = CAT('#8fa0ac', .62), c = K.siap(a, { dek: CAT('#4c5c6a', .85), belang: [[CAT('#3f5165', .65), [[-.02, 0], [1.02, 0], [1.02, 15.4], [-.02, 15.4]]]] }); raga(K, { L: 222.1, B: 33, D: 17.2, T: 10.8, dek: [[0, 20.4], [.15, 18.4], [.35, 17.4], [1, 16.8]], hal: 'miring', bur: 'jelajah', gemuk: .6 }); K.ut(MN(c, 'siku', [12.6, 14.6, 3.6], 3, .4, 14, 3, { telinga: true }), [[.2, 0, 1], [.285, 0, 4.4], [.735, 180, 1]], 5.8);
  const r = K.g(17.2, .34, .685, 19, 2.8, '', { bulat: [4, 4], pintu: 3 }), z = K.G(r, [[.345, .42, 13, 5], [.348, .4, 11, 2.7, 'j'], [.352, .39, 8, 5], [.356, .384, 6.6, 6.4], [.352, .388, 8, 2.4, 'j'], [.36, .382, 5, 2.4]]); K.ph(0, .37, z); K.pk(8, 0, .372, z - 2); K.tg(.388, 13, z - 3, { andang: [[9, 7]] }); K.rj(5, 5, 0, .388, z + 8.5);
  K.C(r, [[.445, 16, 2, 3.4], [.525, 16, 2, 3.4]]); K.g(r, .43, .56, 9.6, 2.8, ''); K.tg(.545, 25, r + 2.8, { kaki: 5, andang: [[16, 8], [21, 5]] }); const b = K.G(r, [[.585, .665, 11, 5], [.6, .65, 7, 4.4]]); K.ph(0, .625, b); K.pk(7, 0, .632, b - 1.8);
  const k = MN(c, 'perisai', [4.6, 5, 2.7], 2, .1, 4, 1.5); K.sm(k, [[13, .4, 17.3, 10, .4], [10.4, .435, r, 8, .4], [13, .47, 17.3, 12, .4], [10.4, .505, r, 172, .4], [13, .54, 17.3, 170, .4]], 2.1); K.a4([[7, .36, r + 5], [7.4, .575, r], [6, .69, 17.2], [9, .82], [5, .955]]); K.a20([[4, .09], [7, .13], [13, .36], [13.4, .6], [13.4, .63], [12, .76], [10, .87]]); K.ap(7.4, .915, 17, 184, 18, false); K.ap(-7.4, .915, 17, 176, 18); K.dr([[0, .97, 16.9, 180]], 7, 6);
  K.tl({ tingkap: [[.06, .3, 10, 4]], jangkar: [.04, 4, 1.9], palka: [[0, .07], [0, .8], [0, .86]], x: [4.4, 10], R: 2.4, lampu: [.37, 5.5, r + 6.4] });
});
/* ---------- DAKOTA SELATAN ---------- P 207,4 × L 32,9. Ciri: badan PENDEK gemuk, SATU cerobong menempel di belakang menara, semua bangunan dirapatkan jadi satu gundukan, tiga kubah berlaras tiga rapat. */
kapal('kapal-tempur-pendek-satu-cerobong-42', { nama: 'Kapal tempur pendek satu cerobong 1942', kelompok: KB, acuan: 'USS South Dakota / Massachusetts (207,4 × 32,9 m, sarat 10,7 m)', tahun: 1942, ukuran: [32.9, 207.4, 56], draf: 10.7 }, K => {
  const c = K.siap(CAT('#5a6a76', .62), { dek: CAT('#4a5661', .85) }); raga(K, { L: 207.4, B: 32.9, D: 17.4, T: 10.7, dek: [[0, 20.6], [.16, 18.6], [.35, 17.6], [1, 17]], hal: 'miring', bur: 'jelajah', gemuk: .8 }); K.ut(MN(c, 'siku', [12.6, 14.6, 3.6], 3, .4, 14, 3, { telinga: true }), [[.215, 0, 1], [.31, 0, 4.4], [.745, 180, 1]], 5.8);
  const r = K.g(17.3, .37, .685, 21, 3, '', { bulat: [4, 4], pintu: 2 }), r2 = K.g(r, .375, .66, 15, 3, ''), z = K.G(r2, [[.385, .455, 12, 4], [.388, .44, 12.6, 2.7, 'j'], [.395, .435, 8, 6], [.392, .43, 9, 2.5, 'j'], [.4, .425, 5.6, 2.4]]); K.ph(0, .412, z); K.pk(8, 0, .414, z - 2); K.tg(.432, 14, z - 3, { andang: [[9, 7]] }); K.rj(5, 5, 0, .432, z + 9.6);
  K.C(r2, [[.485, 15, 2.6, 5, { gelang: 3 }]]); K.g(r2, .46, .535, 9, 5, ''); K.tg(.545, 23, r2, { kaki: 5, andang: [[15, 8], [19, 5]] }); const b = K.G(r2, [[.58, .65, 10, 3.4], [.595, .64, 7, 3.6]]); K.ph(0, .615, b); K.pk(7, 0, .625, b - 1.8);
  K.sm(MN(c, 'perisai', [4.6, 5, 2.7], 2, .1, 4, 1.5), [[13.4, .43, 17.4, 10, .4], [10.8, .465, r, 8, .4], [13.4, .505, 17.4, 12, .4], [10.8, .545, r, 172, .4], [13.4, .585, 17.4, 170, .4]], 2.1); K.a4([[7.6, .385, r2], [6.6, .55, r2], [6.6, .67, r], [8, .84], [5, .955], [5, .12]]); K.a20([[13, .38], [13.4, .63], [12, .77], [12, .8], [8, .16]]); K.ap(7.4, .912, 17.1, 184, 18); K.ap(-7.4, .912, 17.1, 176, 18, false); K.dr([[0, .97, 17, 180]], 7, 6);
  K.tl({ tingkap: [], jangkar: [.045, 4, 1.9], palka: [[0, .07], [0, .81], [0, .88]], x: [4.4, 10], R: 2.4, lampu: [.41, 6.3, r2 + 5.4] });
});
/* ---------- ALASKA ---------- P 246,4 × L 27,8. Ciri: ramping panjang, tiga kubah berlaras tiga, SATU cerobong tinggi di tengah diapit LUBANG besar berketapel, menara bundar tersendiri. */
kapal('kapal-penjelajah-raksasa-44', { nama: 'Kapal penjelajah raksasa 1944', kelompok: KB, acuan: 'USS Alaska (246,4 × 27,8 m, sarat 9,7 m)', tahun: 1944, ukuran: [27.8, 246.4, 54], draf: 9.7 }, K => {
  const c = K.siap(CAT('#8c9ca8', .62), { dek: CAT('#4c5c6a', .85), belang: [[CAT('#34434f', .65), [[.08, 0], [.2, 0], [.14, 30], [.03, 30]]], [CAT('#5d7080', .65), [[.3, 0], [.38, 0], [.46, 30], [.34, 30]]], [CAT('#34434f', .65), [[.56, 0], [.66, 0], [.6, 30], [.52, 30]]], [CAT('#5d7080', .65), [[.8, 0], [.9, 0], [.97, 30], [.84, 30]]]] }); raga(K, { L: 246.4, B: 27.8, D: 16, T: 9.7, dek: [[0, 19.6], [.15, 17.4], [.35, 16.2], [1, 15.6]], hal: 'miring', bur: 'jelajah', gemuk: .4 }); K.ut(MN(c, 'siku', [11, 13.6, 3.3], 3, .33, 14, 2.6, { telinga: true }), [[.2, 0, 1], [.275, 0, 4.2], [.755, 180, 1]], 5);
  const r = K.g(16, .325, .425, 16, 2.8, '', { bulat: [4, 2] }), z = K.G(r, [[.33, .405, 11, 4.4], [.335, .39, 11.6, 2.6, 'j'], [.342, .38, 7, 6.4], [.34, .376, 8, 2.4, 'j'], [.348, .37, 5, 2.4]]); K.ph(0, .358, z); K.pk(7, 0, .36, z - 2); K.tg(.375, 16, z - 3, { andang: [[11, 7]] }); K.rj(5, 4, 0, .375, z + 11.6);
  const t = K.g(16, .485, .56, 14, 2.8, ''); K.C(t, [[.52, 18, 2.4, 4.4, { gelang: 3 }]]); K.g(t, .495, .55, 9, 4, ''); K.ap(8.4, .455, 16.1, 14, 20); K.ap(-8.4, .455, 16.1, -14, 20, false); K.dr(dua([[8, .5, t, 8]]), 8, 12); K.add('hanggar', jumlah([-1, 1].map(s => kotak(5, 13, 5, s * 6, K.y(.595), 18.5, .4))), c); K.ulang('pintu_hanggar', kotak(4.2, .16, 4.2), [-1, 1].map(s => [s * 6, K.y(.595) - 6.5, 18.3]), GELAP);
  const b = K.G(16, [[.575, .71, 7, 3], [.625, .705, 11, 3], [.635, .685, 7, 4.4]]); K.ph(0, .665, b); K.pk(6, 0, .672, b - 1.8); K.tg(.63, 21, 22, { kaki: 5, andang: [[13, 7]] });
  K.sm(MN(c, 'perisai', [4.6, 5, 2.7], 2, .1, 4, 1.5), [[10.6, .4, 16.1, 10, .4], [10.6, .64, 16, 170, .4]], 2.1); K.ut(MN(c, 'perisai', [4.6, 5, 2.7], 2, .1, 4, 1.5), [[.31, 0, 6.6], [.715, 180, 5.4]], 2.1); K.a4([[7, .345, r], [6, .575, 16], [5, .54, t], [9, .8], [5, .955], [5, .13]]); K.a20([[11, .43], [11, .6], [11, .74], [8, .17], [8, .9]]);
  K.tl({ tingkap: [[.06, .3, 12, 3.4]], jangkar: [.04, 4, 1.8], palka: [[0, .07], [0, .83], [0, .89]], x: [4, 9], R: 2.3, lampu: [.36, 5.8, r + 5.6] });
});
/* AKHIR */
if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-laut-30.mjs', ASET);
