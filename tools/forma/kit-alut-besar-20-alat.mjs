// Alat pesawat besar negara lain gelombang 2 (kit-alut-besar-20 dst.). Tidak membuat aset sendiri.
// Tujuan utama: kaca kokpit yang BEDA tiap pesawat. Gelombang 1 memakai satu deret pita jendela untuk semua; di sini tiap jendela digambar
// sendiri di tampak depan (x,z) dan tampak samping (s,z), lalu ditembuskan ke kulit hidungnya. s = jarak dari ujung hidung (meter), sama dengan resep kit-alut-besar-10.
import { resepBesar } from './kit-alut-besar-10.mjs';
import { kursiAwak, satukan, kurangi, cincinY, GELAP, LOGAM, PANAS } from './kit-alut-besar.mjs';
import { JX, JY, JZ } from './kit-alut-heli-alat.mjs';
import { ujungBulat, cowling } from './kit-alut-baling.mjs';
import { badan, kotak, silinder, bola, pipa, sirip, deret, DUA, CAT, HITAM, BENING, KACA, M, hex, f } from './alat-perang.mjs';
export const DATA = {};   // berkas alat: tidak ada aset
export * from './kit-alut-besar-10.mjs';
export { ujungBulat, cowling };

/** daftar angka datar → titik: q(x0,z0, x1,z1, …) */
export const q = (...n) => Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i], n[2 * i + 1]]);
/** ujung membulat sayap/stabilo/sirip: b(st, panjang lengkung, g) ; g 0 = tepi depan lurus, 1 = tepi belakang lurus */
export const b = (st, L, g = .5, n = 4) => ujungBulat(st, L, g, n);
/** ujung sirip membulat: stasiun sirip [z, s, c, tebal]; cukup kolom 0–2 yang ikut membulat */
export const bs = (st, L, g = .5, n = 4) => { const a = st.at(-1); return [...st, ...deret(1 / n, 1, n).map(u => { const t = u * 1.5, c = a[2] * Math.cos(t) ** .85; return [a[0] + L * Math.sin(t), a[1] + (a[2] - c) * g, c, a[3] ?? .1, a[4] ?? 0]; })]; };

/** Pita jendela kokpit yang menyambung dari depan ke samping. x = batas kaca depan dari garis tengah [0, .6, 1.2]; z = [bawah, atas]; w = panjang tiap kaca samping; k = perbandingan lebar atas (miringnya tiang);
 *  turun = kaca depan makin rendah ke luar; naik = garis bawah kaca samping naik; akhir = tinggi sisi belakang kaca terakhir (1 = kotak, .5 = lancip); g = lebar tiang. Hasil: { depan, samping, ds } */
export function pita(J, { x, z: [z0, z1], w = [.6, .6], k = .92, turun = .04, naik = 0, akhir = .8, g = .07, alis = 0 }) {
  const { T, Y, o } = J, cari = (xx, z) => { for (let s = .02; s < 14; s += .02) if (z < T.z(Y(s), 0, 1) - .01 && z > T.z(Y(s), 0, -1) && T.x(Y(s), z) >= xx) return s; return 14; }, n = x.length - 1, h = z1 - z0;
  const zb = i => z0 - (turun * i) / n, zt = i => z1 - (turun * 1.6 * i * i) / (n * n);
  const depan = Array.from({ length: n }, (_, i) => [[x[i] + (i ? g / 2 : g / 2), zb(i)], [x[i + 1] - g / 2, zb(i + 1)], [x[i + 1] * k - g / 2, zt(i + 1)], [x[i] * k + g / 2, zt(i)]]);
  const sb = cari(x[n] + g / 2, zb(n)), st = cari(x[n] * k + g / 2, zt(n)), sum = w.reduce((a, v) => a + v, 0), samping = []; let a = 0;
  w.forEach((v, i) => { const A = a / sum, B = (a + v) / sum, d = st - sb, kiri = i ? g / 2 : 0, za = zt(n), zl = u => zb(n) + naik * u;
    samping.push([[sb + a + kiri, zl(A)], [sb + a + v - g / 2, zl(B)], [sb + a + v - g / 2 + d * (1 - B), i === w.length - 1 ? zl(B) + (za - zl(B)) * akhir : za], ...(i === w.length - 1 && akhir < .95 ? [[sb + a + v * .5 + d * (1 - (A + B) / 2), za]] : []), [sb + a + kiri + d * (1 - A), za]]); a += v; });
  if (alis) depan.push([[g / 2, z1 + .1], [x[1] * k - g / 2, z1 + .08], [x[1] * k * .9 - g / 2, z1 + alis], [g / 2, z1 + alis + .02]]);
  void h; void o; return { depan, samping, ds: [Math.max(.05, cari(.01, z0) - .5), Math.max(sb, st) + .12] };
}
/** Kaca kokpit bergambar. depan = [[[x,z]…]…] tampak depan (kanan; dicerminkan kecuali memotong x = 0) di ruas ds; samping = [[[s,z]…]…] di |x| > dx; atas = [[[x,s]…]…] jendela atap di z > dz.
 *  s kursi, zl lantai, s0…s1 rongga kokpit. tb = lebar bingkai. */
export function kaca(J, { s, zl, s0 = s - 1.5, s1 = s + 1.1, tinggi = .45, tebal = .08, lebar = .5, kursi = 2, depan = [], ds = [s0 - .8, s + .2], samping = [], dx = .22, atas = [], dz = zl + 1.2, r = .06, tb = .045, bingkai = GELAP, belakang = [], dinding = CAT('#8b9088', .8), panelY = .82, isi = true, bahanKaca = BENING, langit = 99, pita: pt = null }) {
  if (pt) { const h = pita(J, pt); depan = [...h.depan, ...depan]; samping = [...h.samping, ...samping]; ds = h.ds; }
  const { K, T, Y } = J, id = K.unik('_kg').slice(1), pola = [
    ...depan.map(p => JY(p, ds.map(Y), { r, dua: !(p.some(t => t[0] < 0) && p.some(t => t[0] > 0)) })),
    ...samping.map(p => JX(p.map(([a, z]) => [Y(a), z]), [dx, 9], { r })),
    ...atas.map(p => JZ(p.map(([x, a]) => [x, Y(a)]), [dz, 30], { r, dua: !(p.some(t => t[0] < 0) && p.some(t => t[0] > 0)) }))];
  const V = d => satukan(pola.map(j => `(${j(d)})`)), S = [...samping.flat().map(t => t[0]), ...atas.flat().map(t => t[1]), ...(depan.length ? ds : [])].map(Y);
  const ya = Math.max(T.y0 + .05, Math.min(...S) - .15), yb = Math.min(T.y1 - .05, Math.max(...S) + .15);
  K.temp(id + 'v', V(0)); K.temp(id + 'r', `${T.padat(Y(s0), Y(s1), tebal)} | intersect(${kotak(20, 90, Math.min(langit, zl + 6) - zl, 0, 0, (zl + Math.min(langit, zl + 6)) / 2)})`);
  T.lubang.push(`_${id}r`, `_${id}v`);
  K.add('kaca_kokpit', `${T.kulit(ya, yb, -.012, .035)} | intersect(_${id}v)`, bahanKaca);
  K.add('bingkai_kokpit', `${T.kulit(ya, yb, .011, .03)} | intersect(${V(tb)}) | cut(_${id}v)`, bingkai);
  if (!isi) return;
  const y = Y(s), z = zl + tinggi, yp = y - panelY, w = Math.max(.3, T.x(y, zl + .5) - tebal - .04), X = kursi === 1 ? [0] : [-lebar, lebar], y1 = Y(s1), wb = T.x(y1 - .05, zl + .6) - tebal, hb = Math.min(langit, T.z(y1 - .05)) - tebal - zl;
  K.add('kokpit_lantai', `${kotak(w * 2, y1 - yp, .03, 0, (y1 + yp) / 2, zl + .012)} | intersect(${T.padat(yp - .2, y1 + .1, tebal * .7)})`, GELAP);
  kursiAwak(K, 'kursi', X.map(x => [x, y, z]));
  const lp = Math.min(w * 1.7, X.length * 1.06);
  K.add('panel', `${kotak(lp, .1, .42, 0, yp, z + .24, .03, [-8, 0, 0])} | add(${kotak(lp * 1.02, .34, .05, 0, yp + .06, z + .48, .02, [6, 0, 0])}) | intersect(${T.padat(yp - .6, yp + .6, tebal * .7)})`, HITAM);
  K.ulang('layar', kotak(.24, .012, .2, 0, 0, 0, 0, [-8, 0, 0]), X.flatMap(x => [[x - .17, yp + .068, z + .27], [x + .17, yp + .068, z + .27]]), M('glass', hex('#2f4a45'), .2));
  K.ulang('kemudi', `${kotak(.06, .06, .5, 0, 0, -.28)} | add(${pipa([[-.17, .02, .1], [-.16, .02, -.02], [0, 0, -.03], [.16, .02, -.02], [.17, .02, .1]], .02)})`, X.map(x => [x, y - .52, z + .12]), HITAM);
  if (X.length > 1) K.add('pedestal', `${kotak(.3, .66, .36, 0, yp + .4, z - .12, .03)} | add(${kotak(.05, .04, .16, -.06, yp + .42, z + .12)}) | add(${kotak(.05, .04, .16, .06, yp + .42, z + .12)})`, GELAP);
  K.add('sekat', `${kotak(wb * 2, .05, Math.min(hb * .95, 2.1), 0, y1 - .04, zl + Math.min(hb * .95, 2.1) / 2)} | intersect(${T.padat(y1 - .4, y1 + .2, .06)})`, dinding);
  X.slice().reverse().forEach((x, i) => K.duduk(x, y, z, i ? 'kopilot' : 'pilot', { lantai: tinggi }));
  belakang.forEach(([x, a, ry]) => K.duduk(x, Y(a), z, 'awak', { lantai: tinggi }, ry || 0));
  if (belakang.length) kursiAwak(K, 'kursi_awak', belakang.map(([x, a, ry]) => [x, Y(a), z, ((ry || 0) * 180) / Math.PI]));
}
/** pendaftar resep gelombang 2: sama dengan resepBesar, ditambah `kk` (kaca kokpit bergambar), `sikap` (pesawat beroda ekor: {u: [s, R] roda utama, e: [s, z pusat, R] roda ekor}) */
export const resep20 = (ASET, DATA) => { const pes = resepBesar(ASET, DATA); return (kunci, meta, p) => {
  // ujung hidung membulat (elips dari stasiun ke-2, bukan cakram datar)
  const [h, g] = p.st; if (!p.hk && h[1] <= .3) p = { ...p, st: [...[0, .05, .2, .5].map(t => { const r = t ? Math.sqrt(1 - (1 - t) ** 2) : .07; return [h[0] + (g[0] - h[0]) * t, g[1] * r, g[2] * r, g[3] * r, h[4] + (g[4] - h[4]) * t, ...g.slice(5)]; }), ...p.st.slice(1)] };
  pes(kunci, meta, { ...p, sebelum: J => { [].concat(p.kk || []).forEach(k => kaca(J, k)); return p.sebelum?.(J); } });
  if (p.sikap) { const { u: [su, R], e: [se, ze, Re] } = p.sikap, dy = se - su, dz = ze - R, o = p.o ?? -meta[4][1] * .45; let a = 0; for (let i = 0; i < 40; i++) a = Math.asin((R - Re + dz * Math.cos(a)) / dy); DATA[kunci].sikap = [-+a.toFixed(4), R, -(su + o)]; }
}; };

/** benda memanjang kiri-kanan di x: L = [[s, a, atas, bawah, z, e…], …] */
export const tabung = (J, nama, x, L, bahan = J.A, seg = 20) => DUA.forEach(([s, n]) => J.K.add(`${nama}_${n}`, badan(L.map(([a, ...r]) => [J.Y(a), ...r]), { seg, n: 3, xc: s * x }), bahan));
/** benjolan di garis tengah (kubah radar, perut, punuk) */
export const benjol = (J, nama, L, bahan = GELAP, seg = 22, n = 3) => J.K.add(nama, badan(L.map(([a, ...r]) => [J.Y(a), ...r]), { seg, n }), bahan);
/** kubah bola/kamera di perut atau punggung */
export const bolaKamera = (J, s, x, R, { arah = -1, bahan = HITAM, nama = 'kamera' } = {}) => { const { K, Y, T } = J, z = T.z(Y(s), x, arah); K.add(nama, `${bola(R, R, R, x, Y(s), z + arah * R * .55, 16)} | add(${silinder(R * .85, R * .8, x, Y(s), z, 'z', 18)})`, bahan); K.add(nama + '_mata', kotak(R * .8, .04, R * .5, x, Y(s) - R * .93, z + arah * R * .6, .02), KACA); };
/** torpedo ringan untuk ruang bom pesawat patroli */
export const torpedo = (J, T, L = 2.6, nama = 'torpedo', bahan = CAT('#6e7a54', .6)) => J.K.ulang(nama, badan([[-L / 2, .05, .05, .05, 0], [-L / 2 + .12, .16, .16, .16, 0], [L / 2 - .35, .16, .16, .16, 0], [L / 2, .05, .05, .05, 0]], { seg: 14, n: 2 }), T, bahan);
/** belalai isi bahan bakar kaku di ekor */
export const belalai = (J, s0, z0, s1, z1, r = .16) => { const { K, Y, A } = J, m = u => [0, Y(s0 + (s1 - s0) * u), z0 + (z1 - z0) * u]; K.part('belalai', [0, Y(s0), z0], ['x', -.4, .1]); K.add('r_belalai_pipa', `${pipa([m(0), m(.62)], r)} | add(${pipa([m(.6), m(1)], r * .6)})`, LOGAM); DUA.forEach(([s, n]) => { const p = m(.52); K.add('r_belalai_sirip_' + n, sirip([[p[2], p[1], 1.1, s * .08, .08], [p[2] + 1.05, p[1] + .35, .8, s * 1.0, .07]], 5), A); }); };
/** gondola selang isi bahan bakar di bawah sayap: badan + baling kecil di hidung + corong di ekor */
export const gondolaSelang = (J, x, turun, L = 3.4, R = .32, maju = .5) => { const { K, W, A } = J, y0 = W.y(x) - maju, z = W.di(x)[3] - turun; DUA.forEach(([s, n]) => {
  K.add('selang_' + n, badan([[y0, R * .3, R * .3, R * .3, z], [y0 + .25, R * .85, R * .85, R * .85, z], [y0 + L * .3, R, R, R, z], [y0 + L * .8, R * .95, R * .95, R * .95, z], [y0 + L, R * .6, R * .6, R * .6, z]], { seg: 18, n: 3, xc: s * x }), A);
  K.add('selang_corong_' + n, `${silinder(R * .5, .3, s * x, y0 + L + .1, z, 'y', 14)}`, CAT('#c9ccc6', .6)); K.ulang('selang_kincir_' + n, kotak(.05, .02, R * 1.5, 0, 0, 0), [0, 45, 90, 135].map(() => [s * x, y0 + .06, z]), GELAP, [0, 45, 90, 135].map(d => [0, d, 0]));
  K.add('selang_pilon_' + n, sirip([[z + R * .8, y0 + L * .25, L * .5, s * x, .12], [W.di(x)[3], Math.max(y0 + L * .3, W.y(x) + .1), Math.min(L * .55, W.di(x)[2] * .6), s * x, .12]], 6), A); }); };
/** nasel gepeng berisi dua mesin jet berdampingan. at = [x tengah, s bibir, z]; R jari mulut, d jarak antar poros, L panjang */
export function naselKembar(J, id, { at: [x, s, z], R = .45, d = 1.05, L = 6, h = R * 1.22, bahan = J.A, bibir = LOGAM }) {
  const { K, Y } = J, y = Y(s), w = d / 2 + R * 1.2, n0 = `kembar${id}_`;
  DUA.forEach(([k, n]) => {
    const X = [k * x - d / 2, k * x + d / 2], T = dy => X.map(a => [a, y + dy, z]);
    const kulit = badan([[y, w * .92, h * .86, h * .86, z, 3.4], [y + L * .08, w, h, h, z, 3.4], [y + L * .5, w, h, h, z, 3.4], [y + L * .86, w * .9, h * .84, h * .84, z, 3.2], [y + L, w * .82, h * .72, h * .72, z, 3]], { seg: 28, n: 3, xc: k * x });
    K.add(n0 + n, kurangi(kulit, X.flatMap(a => [silinder(R, 1.4, a, y + .6, z, 'y', 22), silinder(R * .8, 1.0, a, y + L, z, 'y', 20)])), bahan);
    K.ulang(`${n0}bibir_${n}`, cincinY([[R * .96, -.04], [R * 1.1, -.02], [R * 1.1, .1], [R * .96, .1]], 0, 0, 0, 22), T(.02), bibir);
    K.ulang(`${n0}kipas_${n}`, silinder(R * .98, .05, 0, 0, 0, 'y', 20), T(1.0), HITAM);
    K.ulang(`${n0}kerucut_${n}`, bola(R * .36, R * .7, R * .36, 0, 0, 0, 12), T(.95), CAT('#8a9194', .4, .5));
    K.ulang(`${n0}nosel_${n}`, cincinY([[R * .68, -.25], [R * .78, -.25], [R * .74, .28], [R * .68, .28]], 0, 0, 0, 20), T(L + .05), PANAS);
    K.ulang(`${n0}turbin_${n}`, silinder(R * .7, .04, 0, 0, 0, 'y', 18), T(L - .2), HITAM);
  });
}
/** roda ekor kecil (pesawat beroda ekor): pusat di (s, z) */
export const rodaEkor = (J, s, z, R, W, zAtas, { ganda = 0 } = {}) => { const { K, Y } = J, X = ganda ? [-ganda, ganda] : [0]; K.add('ekor_tiang', `${pipa([[0, Y(s) - R * .9, zAtas], [0, Y(s), z]], R * .22)} | add(${silinder(R * .16, (ganda || W * .5) * 2 + W, 0, Y(s), z, 'x', 10)})`, CAT('#a9aca6', .5, .3)); K.ulang('ekor_ban', silinder(R, W, 0, 0, 0, 'x', 20, R * .2), X.map(x => [x, Y(s), z]), CAT('#232323', .9)); K.ulang('ekor_pelek', silinder(R * .5, W * 1.08, 0, 0, 0, 'x', 14), X.map(x => [x, Y(s), z]), CAT('#c4c7c4', .5, .3)); };
