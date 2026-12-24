// Alat bersama rombongan senjata China: salinan persis fungsi keluarga yang TIDAK diekspor kit-alut-senjata-2/-3/-4.mjs
// (kit lama tidak boleh diubah). Tidak membuat aset. Dipakai kit-alut-senjata-5/-6/-7.mjs.
import { HITAM, KROM, KARET } from './alat-perang.mjs';
import { popor, gagangPistol, kecil, BIRU, GELAP, BAJA, POLIMER, KUNINGAN, WALNUT, LENSA } from './kit-alut-senjata.mjs';
const f = n => +(+n).toFixed(5);
export const m = v => f(v / 1e3), P3 = (x, d, z) => `(${m(x)},${m(-d)},${m(z)})`;

/* ---------- dari bagian 2: bedil kayu, senapan hitam, senapan runduk kokang ---------- */
export const Z = 46;
export function bedil(G, s) {
  const { b, m, u, gaya = 'setengah', kayu = WALNUT, w = 42, rl = 8.2, logam = BIRU, bawah = 4, ujungZ = [20, 45] } = s;
  const perut = gaya === 'setengah' ? [[-104, -58, 50], [-44, -42, 14], [-24, -44, 10], [-6, -22, 18], [22, -12, 20]] : [[-110, -44, 90], [-34, -23, 60], [20, -13, 40]];
  popor(G, 'popor', [[b, 6, 6], [b + 7, -108, 8], [b + 60, -92, 80], ...perut, [70, bawah - 6, 20], [s.perutD ?? 220, bawah, 60], [u, ujungZ[0], 5], [u, ujungZ[1], 4], [190, 45], [-34, 41, 16], [-62, 24, 26], [-116, 22, 24], [-200, 14, 60]], w, kayu, { b: 13 });
  // penerima bulat + baut + tuas kokang di kanan
  if (s.penerima !== false) {
    G.lar('penerima', [[-36, 12], [-26, 17], [150, 17.5], [196, 15.5]], Z, logam, { seg: 18 }); G.kot('jendela', 27, [30, 112], [Z + 8, Z + 16.5], HITAM, { b: 2 });
    if (s.tuas) {
      G.sil('r_kokang_baut', 10.5, -60, 124, Z + 5, BAJA); G.lar('r_kokang_ekor', [[-78, 7], [-74, 9.5], [-58, 11]], Z + 5, logam);
      const t = s.tuas === 'lurus' ? [[10, 26, Z + 5], [54, 27, Z + 6]] : [[10, -16, Z + 5], [28, -18, Z + 2], [42, -22, Z - 24]];
      G.pip('r_kokang_tuas', t, 5, BAJA); G.bola('r_kokang_bola', 9, 9, 9, ...t.at(-1), BAJA); G.gerak('kokang', 'pz', 0, -.1);
    }
  }
  G.lar('laras', s.larasSt || [[190, 15], [230, 12], [m - 60, rl], [m, rl]], Z, logam, { bor: 4.6 });
  if (s.atasKayu) G.pel('kayu_atas', [[s.atasKayu[0], 44], [s.atasKayu[1], 44], [s.atasKayu[1], Z + 15, 6], [s.atasKayu[0], Z + 19, 6]], w * .86, kayu, { b: 12, n: 3 });
  (s.gelang || []).forEach(([d, p = 14, z0 = 14, z1 = Z + 18], i) => G.pel(`gelang${i}`, [[d - p / 2, z0], [d + p / 2, z0], [d + p / 2, z1], [d - p / 2, z1]], w * .97, logam, { b: 12, n: 3 }));
  if (s.magasin) G.pel('magasin_tetap', s.magasin, s.wMag || 25, logam, { b: 3 });
  G.pelatuk(66, 2, BAJA, { t: 27, w: 9.5, tebal: 5, jaga: s.jaga || [[28, -10], [40, -32, 12], [58, -38, 10], [88, -30, 14], [100, -4]], bahanJaga: logam });
  if (s.pisir) G.pisir(s.pisir[0], s.pisir[2] ?? Z + 13, logam, s.pisir[1], 16);
  if (s.pejera) G.pejera(m - (s.pejera[2] ?? 14), Z + rl - 1, s.pejera[0], logam, s.pejera[1]);
  const kd = s.tali || [b + 70, u - 90]; G.pip('kait_tali', [[-9, kd[0] - 8, -84], [-10, kd[0] - 8, -102], [10, kd[0] - 8, -102], [9, kd[0] - 8, -84]], 2.4, logam);
  G.moncong(m, Z); G.kiri(0, s.kiri || 230, bawah + 6);
}
export function ar(G, s) {
  const L = s.warna || GELAP, P = s.polimer || POLIMER, [h0, h1] = s.hD, w = 33, K = s.k || 1;
  G.pel('penerima_atas', [[-84, 46], [118, 46], [130, 50], [130, 80, 4], [-84, 80, 6]], w - 2, L, { b: 7, n: 2 }); G.pel('penerima_bawah', [[-92, 24, 6], [-20, 16, 6], [58, 18], [64, -2, 4], [122, -2, 4], [126, 48], [-92, 48, 6]], w, L, { b: 3 });
  G.kot('lubang_selongsong', 4, [38, 96], [54, 70], HITAM, { x: 14.6, b: .8 }); G.pel('r_tutup_debu', [[38, 40], [96, 40], [96, 52], [38, 52]], 2.5, L, { x: 17, b: .6 }); G.gerak('tutup', 'z', -1.4, 0, [17, 67, 52]); G.pel('pelempar', [[18, 54, 4], [34, 58, 4], [34, 72, 4], [18, 68, 4]], 7, L, { x: 16, b: 2 }); if (s.dorong !== false) G.lar('dorong_maju', [[4, 6.5], [26, 6.5], [30, 4.5]], 64, L, { x: 18 });
  G.kot('r_kokang_tuas', 38, [-98, -86], [72, 79], L, { b: 2 }); G.gerak('kokang', 'pz', 0, -.07); G.poros('pilih', 4.5, 37, 0, 2, 36, BAJA, 10); G.ul('pasak', 'cyl(.003,.0345,segs=8,axis=x)', [[0, 118, 40], [0, -78, 38], [0, 30, 28]], BAJA);
  const mg = { d: 92, p: 58, l: 150, w: 25, tekuk: 16, miring: 3, bahan: L, ...s.mag }; G.mag(mg.d, 6, mg.p, mg.l, mg.w, mg.bahan, mg);
  gagangPistol(G, -6, 20, 98, P, { m: 30, p: 38, w: 34, ...s.gagangO }); G.pelatuk(44, 18, L, { t: 25, tebal: 5.5, jaga: [[12, 12], [18, -10, 6], [32, -15, 6], [60, -13, 6], [66, 2]] });
  // popor
  if (s.popor === 'tetap') { G.lar('cincin_popor', [[-100, 18], [-88, 18]], 62, L); popor(G, 'popor', [[s.b, 82, 6], [s.b + 4, -52, 8], [s.b + 30, -48, 10], [-170, 22, 40], [-98, 40, 5], [-98, 82, 6]], 38, P, { b: 9 }); }
  else { G.lar('tabung_popor', [[s.b + 30, 14], [-92, 14]], 62, L); G.lar('cincin_popor', [[-104, 18], [-92, 18]], 62, L, { seg: 14 }); const X = s.b; G.pel('r_popor_badan', [[X, 84, 6], [X, -46, 8], [X + 18, -44, 8], [X + 48, 6, 14], [X + 130, 38, 8], [X + 142, 42, 4], [X + 142, 80, 6]], 38, P, { b: 7, n: 2, lubang: s.poporPejal ? [] : [[[X + 26, 34, 5], [X + 26, 2, 6], [X + 40, 4, 6], [X + 74, 34, 6]]] }); G.pel('r_popor_karet', [[X - 7, 84, 6], [X + 2, 84], [X + 2, -46], [X - 7, -44, 6]], 36, KARET, { b: 4 }); G.pel('r_popor_tuas', [[X + 50, 22, 4], [X + 110, 30, 4], [X + 110, 38], [X + 50, 38]], 14, L, { b: 2 }); G.gerak('popor', 'pz', 0, .07); }
  // pegangan angkut / rel atas
  if (s.atas === 'gagang') { G.pel('pegangan', [[-80, 78], [-80, 128, 6], [-48, 130, 4], [80, 118, 6], [104, 92, 8], [112, 78], [70, 78], [62, 98, 8], [44, 106, 6], [-32, 110, 6], [-50, 98, 6], [-52, 78]], 15, L, { b: 3 }); G.kot('pisir', 20, [-78, -56], [124, 136], L); G.poros('pisir_putar', 8, 6, 12, -68, 128, L); }
  else { G.rel('rel', -78, s.relSampai ?? 126, 81, L); if (s.pisir !== false) G.pisir(-62, 89, L, 'lubang', 20); }
  G.lar('laras', [[126, 12], [h1, 9.5], [s.m - 44, 8.6]], 62, L); G.lar('peredam', [[s.m - 48, 9], [s.m - 42, 11], [s.m - 3, 11], [s.m, 9.6]], 62, L, { bor: 5.6 }); G.celah('peredam_celah', 11, s.m - 36, s.m - 8, 62, 6);
  // lengan depan
  if (s.lengan === 'segitiga') { G.lar('cincin_delta', [[h0 - 2, 27], [h0 + 12, 24]], 62, L, { seg: 24 }); G.K.add('lengan', `loft([(${h0 / 1e3 + .008},[(-.029,.032),(.029,.032),(.012,.092),(-.012,.092)]),(${h1 / 1e3},[(-.02,.04),(.02,.04),(.0085,.083),(-.0085,.083)])]) | bevel(sharp,.005) | rot(90,0,0)`, P); G.ul('lengan_lubang', 'cyl(.0045,.008,segs=8) | scale(1,1.7,1)', Array.from({ length: 9 }, (_, i) => [0, h0 + 40 + i * ((h1 - h0 - 70) / 8), 90 - i * .9]), HITAM); }
  if (s.lengan === 'bulat') { G.lar('cincin_delta', [[h0 - 2, 27], [h0 + 12, 25]], 62, L, { seg: 24 }); G.lar('lengan', [[h0 + 10, 25], [h1 - 8, 24], [h1, 20]], 62, P, { seg: 24 }); G.ul('lengan_alur', 'torus(.0246,.0018,segs=24) | rot(90,0,0)', Array.from({ length: 9 }, (_, i) => [0, h0 + 26 + i * ((h1 - h0 - 40) / 8), 62]), P); G.ul('lengan_lubang', 'cyl(.004,.052,segs=8)', [0, 1, 2, 3, 4].map(i => [0, h0 + 36 + i * ((h1 - h0 - 60) / 4), 62]), HITAM); }
  if (s.lengan === 'rel') { G.pel('lengan', [[h0, 36, 4], [h1, 36, 4], [h1, 84, 4], [h0, 84, 4]], 38, L, { b: 9, n: 1 }); G.rel('rel_lengan', h0 + 2, h1, 83, L); ['l', 'r'].forEach(k => G.relSisi('rel_' + k, h0 + 14, h1 - 6, k, 20, 60, L)); G.relSisi('rel_bawah', h0 + 14, h1 - 6, 'b', 34, 0, L); }
  if (s.lengan === 'mlok') { G.pel('lengan', [[h0, 36, 4], [h1, 36, 4], [h1, 84, 4], [h0, 84, 4]], 40, L, { b: 10, n: 1 }); G.rel('rel_lengan', h0 + 2, h1, 83, L); const n = Math.floor((h1 - h0 - 20) / 42); G.ul('lengan_celah', kecil(41, 28, 7), Array.from({ length: n }, (_, i) => [0, h0 + 28 + i * 42, 60]), HITAM); G.ul('lengan_celah2', kecil(7, 28, 49), Array.from({ length: n }, (_, i) => [0, h0 + 28 + i * 42, 59.5]), HITAM); }
  if (s.segitiga) { const d = s.segitiga; G.pel('pejera_segitiga', [[d - 34, 48], [d + 14, 48], [d + 14, 74], [d + 6, 116, 3], [d - 6, 116, 3]], 13, L, { b: 2, lubang: [[[d - 14, 74], [d + 2, 74], [d + 1, 98]]] }); G.ul('pejera_telinga', kecil(2.6, 12, 18), [[-6, d, 122], [6, d, 122]], L); G.ul('pejera_jarum', kecil(3, 4, 12), [[0, d, 121]], L); }
  G.moncong(s.m, 62); G.kiri(0, h0 + (h1 - h0) * .45, 38);
}
export const bautModern = (G, { zL = 52, m, r = 11, L = GELAP, penerima = [-40, 210], tuasD = -14 }) => {
  G.lar('penerima', [[penerima[0], 15], [penerima[0] + 8, 18], [penerima[1], 18], [penerima[1] + 14, 15]], zL, L, { seg: 20 }); G.kot('jendela', 6, [44, 132], [zL - 2, zL + 14], HITAM, { x: 14, b: 1 }); G.sil('r_kokang_baut', 11.5, penerima[0] - 28, 60, zL, BAJA); G.lar('r_kokang_ekor', [[penerima[0] - 44, 9], [penerima[0] - 38, 13], [penerima[0] - 24, 13]], zL, L); G.pip('r_kokang_tuas', [[12, tuasD, zL], [32, tuasD - 4, zL - 6], [52, tuasD - 12, zL - 26]], 5.5, L); G.bola('r_kokang_bola', 10, 10, 10, 53, tuasD - 12, zL - 28, L); G.gerak('kokang', 'pz', 0, -.1);
  G.lar('laras', [[penerima[1] + 8, r * 1.5], [penerima[1] + 60, r * 1.25], [m, r]], zL, L, { bor: 5 }); G.moncong(m, zL);
};

/* ---------- dari bagian 3: kotak sabuk, putaran kaki tiga ---------- */
export const kotakSabuk = (G, d, z0, z1, x, w, p, bahan) => { G.kot('r_mag_kotak', w, [d - p / 2, d + p / 2], [z0, z1], bahan, { x, b: 6 }); G.kot('r_mag_bibir', w + 4, [d - p / 2 - 2, d + p / 2 + 2], [z1 - 16, z1 - 4], bahan, { x, b: 3 }); G.gerak('mag', 'py', 0, -.18); };
export const pasang = (G, zT, fn, { naik = [-.5, .25], putar = .8, z0 = 0 } = {}) => { G.gerak('putar', 'y', -putar, putar, [0, 0, z0]); G.gerak('laras', 'x', ...naik, [0, 0, zT], 'putar'); G.bagian('laras', fn); };
export const garpu = (G, z0, zT, w, bahan, l = 60) => G.bagian('putar', () => { G.tegak('meja', 40, z0, z0 + 16, 0, 0, bahan, 20); [-1, 1].forEach(s => G.pel('garpu', [[-l / 2, z0 + 8, 6], [l / 2, z0 + 8, 6], [l * .3, zT + 12, 8], [-l * .3, zT + 12, 8]], 9, bahan, { x: s * (w / 2 + 6), b: 2 })); G.poros('garpu_poros', 9, w + 34, 0, 0, zT, BAJA); });

/* ---------- dari bagian 4: bubut tegak, granat, tabung peluncur, bilah ---------- */
export const tegak = (G, nama, st, bahan, { x = 0, d = 0, seg = 24, potong = [] } = {}) => { G.lihat(Math.min(...st.map(p => p[1]))); G.jarak(d); const p = [st[0][0] ? [0, st[0][1]] : null, ...st, st.at(-1)[0] ? [0, st.at(-1)[1]] : null].filter(Boolean); G.K.add(nama, `revolve([${p.map(q => `(${m(q[0])},${m(q[1])})`).join(',')}],segs=${seg}) | move${P3(x, d, 0)}` + potong.map(c => ` | cut(${c})`).join(''), bahan); };
export const sumbu = (G, z, { r = 9, tuas = [[-3, z + 24], [18, z + 24, 6], [32, z + 8, 14], [33, z - 40]], bahan = BAJA, lebar = 13, h = 24 } = {}) => {
  tegak(G, 'leher', [[r, z - 4], [r, z + h * .55], [r * .8, z + h * .6], [r * .8, z + h]], bahan, { seg: 16 }); G.kot('kepala', r * 1.9, [-r, r], [z + h * .5, z + h + 3], bahan, { b: 2 });
  G.strip('r_tuas_sendok', tuas, 2.6, lebar, bahan); G.gerak('tuas', 'x', 0, -2.2, [0, -2, z + h]); G.poros('r_pin_batang', 1.7, 34, 4, -3, z + h * .82, KROM, 8); G.K.add('r_pin_cincin', `torus(.0125,.0014,segs=18) | rot(0,90,0) | move${P3(-13, -14, z + h * .82 - 5)}`, KROM); G.gerak('pin', 'px', 0, -.06);
};
export const sabukGranat = (G, d, x0, z0, s, n, r = 18) => { const t = Array.from({ length: n }, (_, i) => { const a = Math.min(1.45, i * .34); return i; }); let x = x0, z = z0; const ti = [], pu = []; t.forEach(i => { const a = Math.min(1.45, i * .4); ti.push([x, d, z]); pu.push([0, s * a * 57.3, 0]); x += s * Math.cos(a) * r * 2.35; z -= Math.sin(a) * r * 2.35; }); G.ul('sabuk_selongsong', `cyl(${m(r)},.052,segs=14,axis=y) | move(0,.02,0)`, ti, BAJA, pu); G.ul('sabuk_kepala', `revolve([(0,0),(${m(r)},0),(${m(r)},.018),(${m(r * .7)},.042),(0,.050)],segs=14) | rot(90,0,0) | move(0,-.006,0)`, ti, KUNINGAN, pu); G.ul('sabuk_mata', kecil(r * 2.3, 9, r * 1.1), ti, GELAP, pu); G.lihat(Math.min(...ti.map(q => q[2])) - r); };
export const tabung = (G, nama, st, z, bahan, r, o = {}) => G.lar(nama, st, z, bahan, { bor: r, borB: r, dalam: 60, seg: 28, ...o });
export const siripRoket = (G, nama, d0, d1, r0, r1, z, n, bahan, { t = 2.4, geser = 0, sudut = 0 } = {}) => G.K.ulang(nama, `extrude2d([(${m(-d1)},${m(r0)}),(${m(-d0)},${m(r0)}),(${m(-d0 - geser)},${m(r1)}),(${m(-d1 + (d1 - d0) * .4 - geser)},${m(r1)})],z0=${m(-t / 2)},z1=${m(t / 2)}) | rot(90,0,90)`, Array.from({ length: n }, () => [0, 0, m(z)]), bahan, Array.from({ length: n }, (_, i) => [0, sudut + (360 * i) / n, 0]));
export const gagangBawah = (G, z, bahan, o = {}) => { gagangPistol(G, 0, z, 104, bahan, { m: 14, p: 38, w: 35, ...o }); G.pelatuk(44, z - 4, BAJA, { t: 25, tebal: 5.5, jaga: [[16, z - 6], [20, z - 32, 10], [36, z - 39, 8], [66, z - 35, 12], [74, z]], bahanJaga: o.jaga || GELAP }); };
export const roketDepan = (G, z, d0, st, bahan, ujung) => { G.lar('r_roket_kepala', st.map(([d, r]) => [d0 + d, r]), z, bahan, { seg: 28 }); if (ujung) G.lar('r_roket_pemantik', ujung.map(([d, r]) => [d0 + d, r]), z, BAJA, { seg: 14 }); G.gerak('roket', 'pz', 0, .8); };
export const manpads = (G, s) => {
  const { z = 66, r, d0, d1, warna, gagangW = POLIMER } = s; tabung(G, 'tabung', [[d0, r + 5], [d0 + 26, r + 5], [d0 + 30, r], [d1 - 40, r], [d1 - 36, r + (s.bibir ?? 6)], [d1, r + (s.bibir ?? 6)]], z, warna, r - 5); G.sil('rudal_ujung', r - 6, d0 + 50, d1 - 50, z, GELAP); G.bola('rudal_pencari', r * .7, r * .7, r * .7, 0, d1 - 48, z, LENSA, 16);
  gagangPistol(G, 0, z - r - 14, 100, gagangW, { m: 12, p: 38, w: 35 }); G.pel('rumah_gagang', [[-56, z - r - 24, 8], [150, z - r - 24, 8], [156, z - r + 6], [-60, z - r + 6]], 42, gagangW, { b: 7, n: 2 }); G.pelatuk(42, z - r - 22, BAJA, { t: 24, tebal: 5, jaga: [[16, z - r - 22], [20, z - r - 50, 10], [36, z - r - 57, 8], [64, z - r - 52, 12], [72, z - r - 20]], bahanJaga: gagangW }); G.moncong(d1, z); G.kiri(0, s.kiri ?? 180, z - r);
};
export const bilah = (G, pts, t, bahan = BAJA, o = {}) => G.pel('bilah', pts, t, bahan, { b: Math.min(9, t * 2.4), n: 1, ...o });
export const lilit = (G, z0, z1, n, a, b, bahan, r = 2) => { for (let i = 0; i < n; i++) G.K.add(`lilit${i}`, `torus(1,${f(r / a)},segs=16) | scale(${m(a)},${m(b)},${m(a)}) | move(0,0,${m(z0 + ((z1 - z0) * i) / (n - 1))})`, bahan); };
export const meriamKecil = (G, L, r, zT, { ekor = 260, bahan = KUNINGAN, tiang = 420 } = {}) => { G.gerak('putar', 'y', -3.1, 3.1, [0, 0, tiang]); G.gerak('laras', 'x', -.45, .35, [0, 0, zT], 'putar'); G.bagian('laras', () => { G.lar('tabung', [[-L * .36, r * .5], [-L * .35, r * 1.25], [-L * .3, r * 1.35], [-L * .28, r * 1.15], [-L * .06, r * 1.1], [-L * .05, r * 1.28], [-L * .02, r * 1.28], [-L * .01, r * 1.05], [L * .24, r * .96], [L * .25, r * 1.12], [L * .275, r * 1.12], [L * .285, r * .92], [L * .54, r * .82], [L * .56, r * 1.0], [L * .62, r * 1.32], [L * .64, r * 1.3]], zT, bahan, { bor: r * .55, dalam: L * .16, seg: 28 }); G.lar('ekor', [[-L * .36 - ekor, r * .34], [-L * .36 - ekor + 10, r * .5], [-L * .36 - ekor * .5, r * .32], [-L * .36, r * .5]], zT, bahan, { seg: 16 }); G.poros('trunion', r * .5, r * 4.2, 0, 0, zT, bahan); [-1, 1].forEach(s => G.pel('lumba', [[L * .02, zT + r * .9, 6], [L * .2, zT + r * .8, 6], [L * .19, zT + r * 1.25, 6], [L * .11, zT + r * 1.9, 14], [L * .03, zT + r * 1.3, 6]], r * .24, bahan, { x: s * r * .4, b: 2 })); G.pel('pejera', [[L * .6, zT + r * 1.25], [L * .63, zT + r * 1.25], [L * .62, zT + r * 1.75, 3], [L * .605, zT + r * 1.75, 3]], 7, bahan, { b: 1 }); G.poros('sumbu_lubang', 4, 10, 0, -L * .2, zT + r * 1.16, HITAM); });
  G.bagian('putar', () => { G.tegak('tiang', r * .45, tiang - 40, zT - r * 1.6, 0, 0, BAJA); [-1, 1].forEach(s => G.pip('garpu', [[0, 0, zT - r * 1.7], [s * r * 1.5, 0, zT - r * 1.3], [s * r * 1.75, 0, zT - r * .6], [s * r * 1.75, 0, zT + r * .5]], r * .3, BAJA)); }); };
