// Kit alutsista: pesawat besar negara lain, berkas 1: pembuat `resepBesar` (dipakai kit-alut-besar-11, -12, -13) + pesawat yang dekat dengan Indonesia.
// Pakai: node tools/forma/kit-alut-besar-10.mjs [kunci…]   · alat keluarga: kit-alut-besar.mjs · mesin bintang (radial): cowling() dari kit-alut-baling.mjs
//
// RESEP (semua letak memanjang = s, jarak dari ujung hidung dalam meter; x & z mutlak; bagian kiri-kanan dicerminkan sendiri):
//   st     badan [[s, setengahLebar, atas, bawah, zTengah, eAtas, eBawah], …]        kok  kokpit {s kursi, zl lantai, z0, z1 kaca, lebar, …}
//   muat   ruang muat berampa {s0, sA, sB, sC, zl, langit, w}                         bom  ruang bom [s0, s1, setengahLebar, dalam]
//   hk     hidung kaca {s, cincin, zl}                                                sayap/stab {st: [[x, s, c, z, tebal, lengkung, puntir]], flap, rusuk}
//   sirip  [{st: [[z, s, c, tebal]], x, kemudi: [z0, z1, u]}]                         turbo/radial/jet/akar  kelompok mesin {at: [[x, s, z]], …}
//   utama/hidung  kaki roda {at: [[x, s]], z, R, W, kolom, baris}                     menara  [{s, z, R, arah, laras}]
import {
  Tubuh, Sayap, Sirip, pendaftar, kokpit, ruangMuat, ruangBom, hidungKaca, kanopi, kursiAwak, naselProp, naselJet, kaki, roda, gondola, relFlap, punggung, pilon, panesUmum, cermin, bilahAntena, bercak, ccw, cincinY,
  ANTARA, BAWAH, ATAS, GELAP, LOGAM, PUTIH, GARIS, PANAS, satukan, kurangi, tangki,
} from './kit-alut-besar.mjs';
import { badan, baling, kotak, silinder, bola, pipa, prismaX, prismaZ, sirip, deret, DUA, CAT, HITAM, KACA, LAMPU, LAMPU_MERAH, f, tulis } from './alat-perang.mjs';
import { cowling, KNALPOT } from './kit-alut-baling.mjs';

export const AG = 'Pesawat angkut', TK = 'Pesawat tanker', RT = 'Pesawat radar terbang', PL = 'Pesawat patroli laut', KH = 'Pesawat khusus', PB = 'Pengebom jet', PI = 'Pesawat pengintai';
const lerp = (a, b, t) => a + (b - a) * t;
/** titik kanan → kanan + kiri; yang di x = 0 tidak digandakan */
export const dua = T => T.flatMap(([x, ...r]) => (x === 0 ? [[0, ...r]] : [[-x, ...r], [x, ...r]]));

/* ---------- MESIN ---------- */
/** mesin bintang berkap bundar + nasel ke belakang. at = [[x, s bibir kap, z]]; R jari kap, L panjang kap, ekor = [panjang nasel, naik ujung] */
export function mesinRadial(J, id, { at, R = .72, L = 1.5, ekor = [4.4, .2], Rp = 1.9, bilah = 3, lebar = Rp * .13, spinner = [.2, .6], bahan = J.A, bibir = bahan, gemuk = 1, dagu = 0, n = 9, knal = 1, kait = 1, bilahBahan = GELAP, turun = 0 }) {
  const { K, Y } = J;
  at.forEach(([x, s, z], i) => {
    const nm = `mesin${id}${i}`, y = Y(s); cowling(K, nm, x ? [x, -x] : [0], y, z, R, L, { bahan, bibir, n, baris: 2, seg: 24 });
    K.ulang(`${nm}_nasel`, badan([[y + L * .9, R * .9, R * .9, R * .9, z], [y + L + ekor[0] * .3, R * .92 * gemuk, R * .95, R * (1 + turun), z], [y + L + ekor[0] * .62, R * .7 * gemuk, R * .72, R * (.75 + turun * .6), z + ekor[1] * .3], [y + L + ekor[0], .05, .12, .1, z + ekor[1]]], { seg: 22, n: 3 }), dua([[x, 0, 0]]), bahan);
    if (dagu) K.ulang(`${nm}_dagu`, `${badan([[y + .1, R * .34, R * .2, R * .24, z - R * .98, 2.6], [y + L * .9, R * .36, R * .3, R * .24, z - R * .98, 2.6], [y + L * 1.9, R * .12, .1, .05, z - R * .8]], { seg: 16, n: 2 })} | cut(${kotak(R * .5, .3, R * .28, 0, y + .1, z - R * 1.0, .04)})`, dua([[x, 0, 0]]), bahan);
    if (knal) K.ulang(`${nm}_knalpot`, silinder(R * .13, .5, 0, 0, 0, 'y', 10), dua([[x, 0, 0]]).flatMap(([a]) => [[a + R * .72, y + L + .24, z - R * .66], [a - R * .72, y + L + .24, z - R * .66]]), KNALPOT);
    DUA.forEach(([a, q]) => { const p = `prop${q}${id}${i}`; baling(K, p, a * x, y - .16, z, Rp, bilah, { lebar, spinner, bahan: bilahBahan, catSpinner: bahan, kait }); K.part(p, [a * x, y - .16, z], ['z', 0, 40]); });
  });
}
/** baling pendorong (menghadap ke belakang) di ekor nasel */
export function balingDorong(J, id, x, s, z, Rp, bilah, { lebar = Rp * .14, spinner = [.3, .9], bahan = GELAP, cat = J.A } = {}) {
  const { K, Y } = J, B = { isi: [], add(n, b, m) { this.isi.push([n, b, m]); }, ulang(n, b, T, m, R) { this.isi.push([n, b, m, R]); } };
  baling(B, id, 0, 0, 0, Rp, bilah, { lebar, spinner, bahan, catSpinner: cat });
  B.isi.forEach(([n, b, m, R]) => (R ? K.ulang(n, `${b} | rot(0,0,180)`, R.map(() => [x, Y(s), z]), m, R.map(([a, r, c]) => [a, -r, c])) : K.add(n, `${b} | rot(0,0,180) | move(${f(x)},${f(Y(s))},${f(z)})`, m))); K.part(id, [x, Y(s), z], ['z', 0, 40]);
}
/** mesin jet terbenam di pangkal sayap: selubung menonjol dengan mulut berongga di depan dan nosel di belakang. m = {x, s0, s1, z0, z1, w, h, R nosel, mulut} */
export function mesinAkar(J, id, { x, s0, s1, z0, z1 = z0, w, h, R = Math.min(w, h) * .62, bahan = J.A, e = 2.8, x1 = x, bagi = 0, dalam = .8 }) {
  const { K, Y } = J, a = Y(s0), b = Y(s1), L = b - a, Z = u => lerp(z0, z1, u), dx = x1 - x;
  DUA.forEach(([s, q]) => {
    const ba = (d, L0) => badan([[a + (d ? -.1 : 0), w - .05 - d, h - .05 - d, h - .05 - d, z0, e], [a + L * .06, w - d, h - d, h - d, Z(.06), e], ...(L0 ? [[a + L0, w * .92 - d, h * .92 - d, h * .92 - d, Z(.1), e]] : [[a + L * .45, w, h, h, Z(.45), e], [a + L * .85, lerp(w, R, .7), lerp(h, R, .7), lerp(h, R, .7), Z(.85), 2.2], [b, R, R, R, z1, 2]])], { seg: 22, n: 2 });
    const miring = dx ? ` | shear` : ''; void miring;
    K.add(`akar${id}_${q}`, `${ba(0)} | cut(${ba(.07, dalam)}) | cut(${silinder(R * .84, .7, 0, b, z1, 'y', 20)}) | move(${f(s * x)},0,0)`, bahan);
    K.add(`akar${id}_mulut_${q}`, kotak(w * 1.7, .05, h * 1.7, s * x, a + dalam - .06, Z(.1), h * .3), HITAM); if (bagi) K.add(`akar${id}_bagi_${q}`, kotak(.06, dalam, h * 1.8, s * x, a + dalam * .55, z0, .02), bahan);
    K.add(`akar${id}_nosel_${q}`, cincinY([[R * .82, .3], [R * .86, .3], [R * .8, -.16], [R * .74, -.16]], s * x, b, z1, 20), PANAS); K.add(`akar${id}_turbin_${q}`, silinder(R * .82, .05, s * x, b - .28, z1, 'y', 20), HITAM);
  });
}
/** menara senapan: arah atas|bawah = kubah berputar; ekor|hidung = bola tetap menghadap ±y */
export function menara(J, i, { s, x = 0, z, R = .5, arah = 'atas', laras = 2, L = 1.0, kaca = false, bahan = kaca ? KACA : J.A, jarak = .17, hadap }) {
  const { K, Y, T } = J, y = Y(s), v = arah === 'atas' ? 1 : arah === 'bawah' ? -1 : 0, id = `menara${i}`;
  if (v) {
    const z0 = z ?? T.z(y, 0, v), d = hadap ?? (v > 0 ? 1 : 1); K.part(id, [x, y, z0], ['y', -1.4, 1.4]);
    K.add(`r_${id}_kubah`, `${bola(R, R * 1.05, R * .8, x, y, z0, 16)}`, bahan); K.add(`r_${id}_cincin`, silinder(R * 1.04, .06, x, y, z0 + v * .06, 'z', 24), GELAP);
    K.ulang(`r_${id}_laras`, silinder(.035, L, 0, 0, 0, 'y', 8), deret(-(laras - 1) / 2, (laras - 1) / 2, laras).map(k => [x + k * jarak * 2, y + d * (R * .75 + L * .4), z0 + v * R * .36]), HITAM);
  } else { const d = arah === 'ekor' ? 1 : -1; K.add(`${id}_bola`, bola(R, R * 1.1, R, x, y, z, 16), bahan); K.ulang(`${id}_laras`, silinder(.04, L, 0, 0, 0, 'y', 8), deret(-(laras - 1) / 2, (laras - 1) / 2, laras).map(k => [x + k * jarak * 2, y + d * (R * .8 + L * .42), z]), HITAM); }
}

/* ---------- PEMBUAT ---------- */
export function besar(K, p, P) {
  const o = p.o ?? -P * .45, Y = s => s + o, g = L => L.map(([s, ...r]) => [Y(s), ...r]), { A, B = A } = p;
  const T = new Tubuh(K, g(p.st), { seg: p.seg || 24, n: p.n || 3 }), J = { K, T, Y, o, A, B, p, P }, part = [];
  if (p.kok) { const { s, s0 = s - 1.5, s1 = s + 1.1, z0, z1, melebar = 0, panes = panesUmum(z0, z1, melebar), yc = .35, ...r } = p.kok; kokpit(K, T, { y0: Y(s0), y1: Y(s1), yk: Y(s), yc: Y(s) + yc, panes, lebar: .5, ...r }); }
  if (p.hk) { const { s, cincin = [], ...r } = p.hk; hidungKaca(K, T, T.y0, Y(s), { cincin: cincin.map(Y), ...r }); }
  if (p.muat) { const { s0, sA, sB, sC, ...r } = p.muat; part.push(...ruangMuat(K, T, { y0: Y(s0), yA: Y(sA), yB: Y(sB), yC: Y(sC), bahanPintu: B, ...r })); }
  if (p.bom) { const [s0, s1, w, d, r = {}] = p.bom; J.rb = ruangBom(K, T, Y(s0), Y(s1), w, d, { bahan: B, ...r }); }
  if (p.sebelum) part.push(...(p.sebelum(J) || []));
  T.buat(A, { part, warna: [...(p.radom ? [['radom', ANTARA(-90, Y(p.radom)), p.radomBahan || GELAP]] : []), ...(p.radomEkor ? [['radom_ekor', ANTARA(Y(p.radomEkor), 90), p.radomBahan || GELAP]] : []), ...(p.perut ? [['perut', BAWAH(p.perut), B]] : []), ...(p.atap ? [['atap', ATAS(p.atap[0]), p.atap[1]]] : [])] });
  if (p.garis) T.cincin('garis', p.garis.map(Y)); (p.jalur || []).forEach(([a, b, z, bahan, r], i) => T.jalur('jalur' + i, Y(a), Y(b), z, { bahan: bahan || GARIS, r: r || .012, n: 7 }));
  (p.pita || []).forEach(([a, b, z0, z1, bahan], i) => T.warna('pita' + i, Y(a), Y(b), kotak(30, 200, z1 - z0, 0, 0, (z0 + z1) / 2), bahan, .006 + i * .003));
  (p.jendela || []).forEach(([a, b, n, z, r = {}], i) => T.jendela('jendela' + i, Array.isArray(a) ? a.map(Y) : deret(a, b, n).map(Y), z, { w: .16, h: .18, ...r }));
  (p.pintu || []).forEach(([sisi, s, z, w = .8, h = 1.6], i) => T.pintu('pintu' + i, sisi, Y(s), z, w, h));
  if (p.antena) bilahAntena(K, 'antena', T, p.antena.map(Y)); if (p.antenaBawah) bilahAntena(K, 'antena_bawah', T, p.antenaBawah.map(Y), { atas: -1 });
  if (p.loreng?.badan) p.loreng.badan.forEach(([s, z, r, h = r * .8, c = p.loreng.C], i) => T.warna('loreng' + i, Math.max(T.y0 + .3, Y(s) - r * 1.35), Math.min(T.y1 - .1, Y(s) + r * 1.35), prismaX(ccw(bercak(Y(s), z, r, h, i)), -9, 9), c));
  const sy = (q, nama, r = {}) => { const W = new Sayap(q.st.map(([x, s, ...t]) => [x, Y(s), ...t])); W.pasang(K, nama, { bahan: A, flap: q.flap || [], rusuk: q.rusuk || [], ...(q.tepi ? { tepi: q.tepi } : {}), ...(q.elev ? { kemudi: { id: 'elev', x0: q.elev[0], x1: q.elev[1], u: q.elev[2] } } : {}), ...(q.bahan ? { bahan: q.bahan } : {}), ...r }); return W; };
  J.W = sy(p.sayap, 'sayap', p.loreng?.sayap ? { loreng: [[p.loreng.C, p.loreng.sayap]] } : {}); J.S = sy(p.stab, 'stabilo'); const W = J.W;
  if (p.punggung) { const [a, b, w, z, h] = p.punggung; punggung(K, Y(a), Y(b), w, z, h, A); }
  p.sirip.forEach((q, i) => { const X = q.x ? [[q.x, 'l'], [-q.x, 'r']] : [[0, '']]; X.forEach(([x, n]) => new Sirip(q.st.map(([z, s, c, t = .1, dx = 0]) => [z, Y(s), c, x + Math.sign(x) * dx, t])).pasang(K, `sirip${i || ''}${n}`, { bahan: q.bahan || A, rusuk: q.rusuk || [], ...(q.kemudi ? { kemudi: { z0: q.kemudi[0], z1: q.kemudi[1], u: q.kemudi[2], part: 1, id: 'kemudi' + n + (i || ''), ...(q.kemudi[3] ? { bahan: q.kemudi[3] } : {}) } } : {}), ...(q.tepi ? { tepi: q.tepi } : {}) })); });
  [].concat(p.turbo || []).forEach(({ at, ...r }, i) => { const T0 = {}; at.forEach(([x, s, z], j) => { T0[`l${i}${j}`] = [x, Y(s), z]; T0[`r${i}${j}`] = [-x, Y(s), z]; }); naselProp(K, T0, { nama: 'nasel' + i, bahan: A, ...r }); });
  [].concat(p.radial || []).forEach((r, i) => mesinRadial(J, i, r)); [].concat(p.akar || []).forEach((r, i) => mesinAkar(J, i, r));
  [].concat(p.jet || []).forEach(({ at, R, L, pilon: pl = true, tPilon = .09, ...r }, i) => { const Q = at.map(([x, s, z]) => [x, Y(s), z]); naselJet(K, 'jet' + i, dua(Q), R, L, { bahan: A, ...r });
    if (pl) Q.forEach(([x, y, z], j) => DUA.forEach(([s, q]) => { const d = W.di(x), y1 = Math.max(d[1] + .08, y + L * .35); pilon(K, `pilon${i}${j}${q}`, s * x, z + R * .78, y + L * .3, L * .72, d[3] + .02, y1, Math.min(d[2] * .55, L), { bahan: A, t: tPilon }); })); });
  if (p.gondola) { const [x, L] = p.gondola; gondola(K, 'gondola', x, g(L), A); }
  [].concat(p.utama || []).forEach(({ at, z, R, W: w, pintu, ...r }, i) => { const Q = dua(at.map(([x, s]) => [x, Y(s)])); kaki(K, 'utama' + (i || ''), Q, z, R, w, { kolom: [-w * .85, w * .85], ...r });
    if (pintu) { const [dx, pj, t, zc = z - t * .35] = pintu; K.ulang(`pintu_utama${i || ''}`, kotak(.045, pj, t, 0, 0, 0, .01), Q.flatMap(([x, y]) => [[x - dx, y, zc], [x + dx, y, zc]]), A); } });
  if (p.hidung) { const { s, z, R, W: w, pintu = 1, ...r } = p.hidung; kaki(K, 'hidung', [[0, Y(s)]], z, R, w, { kolom: [-w * .8, w * .8], ...r }); if (pintu) K.ulang('pintu_hidung', kotak(.04, R * 2.3, R * 1.1, 0, 0, 0, .01), cermin([[w * 1.5 + .12, Y(s) - .1, Math.max(T.z(Y(s), 0, -1) - R * .32, R * 1.5)]]), A); }
  (p.menara || []).forEach((m, i) => menara(J, i, m));
  if (p.lampu !== 0) { const y = Y(p.lampu || P * .5); K.add('lampu_punggung', bola(.07, .1, .07, 0, y, Math.max(T.z(y), p.punggung ? p.punggung[3] + p.punggung[4] * .6 : 0) + .02, 10), LAMPU_MERAH); }
  if (p.relFlap) relFlap(K, W, p.relFlap[0], p.relFlap[1], p.relFlap[2], A);
  if (p.ekstra) p.ekstra(J); return J;
}
/** pendaftar resep: pes(kunci, [nama, kelompok, acuan, tahun, [L, P, T]], resep) */
export const resepBesar = (ASET, DATA) => { const aset = pendaftar(ASET, DATA); return (kunci, [nama, kelompok, acuan, tahun, ukuran], p) => aset(kunci, { nama, kelompok, acuan, tahun, ukuran, ...(p.buka ? { buka: p.buka } : {}) }, K => besar(K, p, ukuran[1])); };

/** batang topang sayap pipih dari a ke b = [x, s, z], kiri-kanan */
export const topang = (J, nama, a, b, c = .24, bahan = J.A) => { const [p, q] = a[2] < b[2] ? [a, b] : [b, a]; DUA.forEach(([s, n]) => J.K.add(`${nama}_${n}`, sirip([p, q].map(([x, y, z]) => [z, J.Y(y) - c / 2, c, s * x, .3]), 6), bahan)); };

/** kokpit berkanopi menonjol di punggung badan (dipanggil di `sebelum`). st = [[s, a, atas, bawah, z], …]; kursi = [[x, s, peran]]; zj = tinggi jok */
export function kabinKanopi(J, { st, alas, cincin = [], kursi, zj, dalam = 1.05, balok = false, w = .5, nama = 'kanopi_' }) {
  const { K, T, Y } = J; kanopi(K, nama, st.map(([s, ...r]) => [Y(s), ...r]), alas, { cincin: cincin.map(Y), balok, badan: T, dalam, sisip: .28 });
  const S = [...new Set(kursi.map(k => k[1]))], a = Y(Math.min(...S)) - .95, b = Y(Math.max(...S)) + .5; K.add(nama + 'lantai', kotak(w * 2, b - a, .04, 0, (a + b) / 2, zj - .43), GELAP);
  kursiAwak(K, nama + 'kursi', kursi.map(([x, s]) => [x, Y(s), zj]), { kepala: false });
  S.forEach((s, i) => { const X = kursi.filter(k => k[1] === s).map(k => k[0]), l = X.length > 1 ? w * 1.9 : .66, y = Y(s); K.add(`${nama}panel${i}`, `${kotak(l, .1, .42, 0, y - .74, zj + .16, .03, [-8, 0, 0])} | add(${kotak(l, .3, .05, 0, y - .68, zj + .4, .02, [6, 0, 0])})`, HITAM); K.ulang(`${nama}kemudi${i}`, `${pipa([[-.15, y - .44, zj + .32], [-.14, y - .44, zj + .18], [.14, y - .44, zj + .18], [.15, y - .44, zj + .32]], .018)} | add(${pipa([[0, y - .44, zj + .18], [0, y - .4, zj - .42]], .022)})`, X.map(x => [x, 0, 0]), HITAM); });
  kursi.slice().reverse().forEach(([x, s, peran], i) => K.duduk(x, Y(s), zj, peran || (i ? 'kopilot' : 'pilot')));
}
const ASET = {};
export const DATA = {};
const pes = resepBesar(ASET, DATA);

/* =====================================================================================================
   PESAWAT YANG DEKAT DENGAN INDONESIA
   ===================================================================================================== */
/* ---------- ANGKUT RINGAN 1974 ---------- NC-212-200 (buatan Nurtanio/IPTN; TNI AU & TNI AL). P 15,16 × L 19,0 × T 6,3. Ciri: badan KOTAK kecil dengan ekor terangkat dan rampa, hidung menunduk, sayap lurus di atas, dua turboprop, sirip berpangkal panjang, roda tetap di tonjolan pendek. */
pes('angkut-kotak-kecil-74', ['Pesawat angkut ringan badan kotak 1974', AG, 'NC-212-200 Aviocar', 1974, [19, 15.16, 6.3]], {
  A: CAT('#667159', .7), B: CAT('#9aa3a0', .65), perut: 1.45, loreng: { C: CAT('#7a6c50', .72), badan: [[5.2, 2.6, .9, .6], [8.6, 2.4, 1.0, .7], [12.4, 3.0, .8, .5]], sayap: [[3.6, .5, 1.0, .8, 1], [7.2, .5, .9, .6, 2]] },
  st: [[0, .08, .08, .08, 1.5], [.3, .42, .34, .34, 1.52], [1.5, .84, .62, .58, 1.6, 2.4, 2.8], [2.9, 1.1, 1.0, .82, 1.8, 3, 3.4], [3.9, 1.14, 1.08, .92, 1.9, 3.4, 3.6], [8.8, 1.14, 1.08, .92, 1.9, 3.4, 3.6], [11.4, .92, .92, .5, 2.2, 3], [14.7, .16, .3, .16, 2.85]],
  kok: { s: 3.35, s0: 2.3, s1: 4.15, zl: 1.25, z0: 2.2, z1: 2.72, lebar: .42 }, muat: { s0: 4.45, sA: 8.7, sB: 10.5, sC: 12.6, zl: 1.12, langit: 2.82, w: .78, tebal: .07, rusuk: .8 }, radom: .75,
  garis: [2.0, 4.3, 6.5, 8.5, 12.8], jendela: [[[5.0, 5.8, 6.6, 7.4], 0, 0, 2.3, { w: .14, h: .16 }]], pintu: [[-1, 4.75, 2.0, .62, 1.45], [-1, 8.1, 2.0, .8, 1.5]], antena: [5.4, 7.6],
  sayap: { st: [[.2, 4.95, 2.5, 2.98, .16, .02], [2.9, 4.95, 2.5, 3.02, .16, .02], [9.0, 5.35, 1.45, 3.12, .13, .012], [9.5, 5.6, .95, 3.14, .08, 0]], flap: [[3.3, 6.2, .72], [6.3, 9.0, .72]], rusuk: [2.0, 4.8] }, punggung: [4.3, 8.4, .95, 3.0, .24],
  turbo: { at: [[2.62, 3.55, 2.82]], R: .4, L: 3.5, Rp: 1.37, bilah: 4, lebar: .24, spinner: [.24, .7], naik: .1, dagu: 1 },
  sirip: [{ st: [[2.7, 9.6, 4.9, .02], [3.35, 11.7, 3.0, .1], [5.95, 13.3, 1.75, .1], [6.3, 13.6, 1.1, .07]], kemudi: [3.5, 5.9, .62], rusuk: [4.6] }], stab: { st: [[.1, 12.5, 2.0, 2.98, .11, 0], [3.8, 12.9, 1.3, 3.02, .1, 0], [4.2, 13.2, .8, 3.02, .07, 0]], elev: [.45, 3.75, .62] },
  gondola: [1.2, [[5.9, .04, .06, .06, 1.2], [6.7, .3, .3, .26, 1.15, 2.6], [8.0, .3, .3, .26, 1.15, 2.6], [9.1, .04, .1, .08, 1.3]]], utama: { at: [[1.5, 7.35]], z: 1.1, R: .4, W: .27, kolom: [0], tiang: .07 }, hidung: { s: 1.85, z: 1.2, R: .3, W: .2, kolom: [0], tiang: .055, pintu: 0 },
});
/* ---------- ANGKUT PERINTIS 2017 ---------- N219 Nurtanio (PTDI). P 16,49 × L 19,5 × T 6,18. Ciri: hidung panjang menunduk, badan kotak berjendela lebar, sayap tinggi TANPA topang, roda tiga tetap, dua turboprop empat bilah, sirip tegak bersudut, putih berpita. */
pes('angkut-perintis-17', ['Pesawat angkut perintis 2017', AG, 'N219 Nurtanio', 2017, [19.5, 16.49, 6.18]], {
  A: CAT('#dfe2de', .5, .05), B: CAT('#8d979b', .6), perut: 1.32, pita: [[2.6, 15.6, 1.66, 1.82, CAT('#a63a32', .55)], [2.6, 15.8, 1.5, 1.62, CAT('#3c556b', .55)]],
  st: [[0, .07, .07, .07, 1.35], [.35, .36, .3, .3, 1.38], [1.9, .8, .6, .55, 1.52, 2.4, 2.8], [3.2, .98, .96, .72, 1.68, 2.8, 3.2], [4.4, 1.0, 1.0, .82, 1.78, 3.2, 3.4], [10.2, 1.0, 1.0, .82, 1.78, 3.2, 3.4], [13, .7, .8, .45, 2.05, 2.8], [16.3, .12, .26, .16, 2.55]],
  kok: { s: 3.75, s0: 2.7, s1: 4.7, zl: 1.06, z0: 1.98, z1: 2.5, lebar: .4, melebar: -6 }, radom: .8, garis: [2.3, 4.9, 7.4, 10.4, 13],
  jendela: [[5.2, 9.0, 5, 2.12, { w: .24, h: .2 }]], pintu: [[-1, 9.95, 1.86, 1.15, 1.4], [1, 9.9, 1.86, .7, 1.3], [-1, 4.95, 1.86, .5, 1.2]], antena: [5.6, 9.6], antenaBawah: [6.4],
  sayap: { st: [[.2, 5.9, 2.55, 2.78, .16, .02], [3.2, 5.95, 2.5, 2.84, .16, .02], [9.2, 6.4, 1.45, 3.08, .13, .012], [9.75, 6.75, .9, 3.1, .08, 0]], flap: [[1.4, 6.0, .72], [6.1, 9.1, .72]], rusuk: [2.0, 4.6] }, punggung: [5.3, 9.4, .8, 2.76, .22],
  turbo: { at: [[2.75, 4.55, 2.6]], R: .4, L: 3.4, Rp: 1.33, bilah: 4, lebar: .22, spinner: [.23, .66], naik: .1, dagu: 1 },
  sirip: [{ st: [[2.5, 10.7, 5.0, .02], [3.1, 12.8, 3.1, .1], [5.85, 14.5, 1.85, .1], [6.18, 14.8, 1.2, .07]], kemudi: [3.2, 5.8, .62], rusuk: [4.4] }], stab: { st: [[.1, 13.6, 2.0, 2.68, .11, 0], [3.2, 14.1, 1.2, 2.72, .1, 0], [3.6, 14.4, .75, 2.72, .07, 0]], elev: [.4, 3.15, .62] },
  utama: { at: [[1.55, 8.3]], z: 1.0, R: .38, W: .26, kolom: [0], tiang: .06 }, hidung: { s: 2.05, z: 1.2, R: .3, W: .2, kolom: [0], tiang: .055, pintu: 0 },
  ekstra: ({ K, Y }) => { K.add('lengan_roda', DUA.map(([s]) => badan([[Y(7.7), .05, .05, .05, 1.08], [Y(7.95), .42, .14, .12, 1.08, 3], [Y(8.6), .42, .14, .12, 1.08, 3], [Y(9.1), .05, .05, .05, 1.1]], { seg: 14, n: 2, xc: s * 1.2 })).join(' | add(') + ')', CAT('#dfe2de', .5, .05)); },
});
/* ---------- ANGKUT DUA BALING SOVIET 1954 ---------- Il-14 / Avia-14 (AURI, juga pesawat kepresidenan). P 22,31 × L 31,7 × T 7,9. Ciri: sayap rendah berujung kotak, dua mesin bintang dalam nasel ramping, badan bundar berjendela kotak, roda hidung, sirip tinggi berujung tumpul, atap putih badan logam. */
pes('angkut-dua-baling-54', ['Pesawat angkut dua baling Soviet 1954', AG, 'Ilyushin Il-14M', 1954, [31.7, 22.31, 7.9]], {
  A: CAT('#aeb3b3', .42, .4), atap: [3.42, CAT('#dfe1dc', .5)], pita: [[1.6, 20.5, 2.9, 3.0, CAT('#35506e', .5)]],
  st: [[0, .1, .1, .1, 2.6], [.3, .6, .55, .55, 2.6], [1.4, 1.1, 1.0, 1.0, 2.7], [2.7, 1.36, 1.4, 1.26, 2.86, 2.2], [4.4, 1.42, 1.48, 1.38, 2.95, 2.2], [13.4, 1.42, 1.48, 1.38, 2.95, 2.2], [17.6, .95, 1.1, .8, 3.3], [21.9, .14, .24, .14, 3.7]],
  kok: { s: 3.25, s0: 2.0, s1: 4.4, zl: 2.52, z0: 3.4, z1: 3.96, lebar: .46 }, radom: .55, garis: [1.8, 4.6, 7.4, 13.2, 16.6], jendela: [[6.0, 13.0, 7, 3.3, { w: .17, h: .2 }]], pintu: [[-1, 14.6, 2.95, 1.0, 1.5], [1, 4.9, 2.95, .7, 1.4]], antena: [5.4, 8.2], jalur: [[2, 20, 2.55]],
  sayap: { st: [[.6, 7.0, 5.0, 2.05, .16, .018, 2], [3.6, 7.05, 4.7, 2.12, .16, .018, 2], [15.2, 9.05, 1.75, 3.0, .12, .012], [15.85, 9.3, 1.2, 3.05, .08, 0]], flap: [[1.6, 9.0, .74], [9.3, 15.0, .72]], rusuk: [6.2, 11.4], tepi: GELAP }, lampu: 10,
  radial: { at: [[3.85, 4.75, 2.5]], R: .76, L: 1.45, ekor: [6.6, -.05], Rp: 1.9, bilah: 4, lebar: .3, n: 7, dagu: 1 },
  sirip: [{ st: [[3.7, 15.6, 6.0, .02], [4.6, 17.7, 4.2, .1], [7.5, 19.8, 2.35, .1], [7.9, 20.2, 1.6, .07]], kemudi: [4.5, 7.4, .6], rusuk: [6.0] }], stab: { st: [[.2, 17.6, 3.2, 3.75, .11, 0], [5.6, 18.7, 1.6, 3.8, .1, 0], [6.1, 19.0, 1.0, 3.8, .07, 0]], elev: [.6, 5.5, .62] },
  utama: { at: [[3.85, 9.35]], z: 2.1, R: .52, W: .32, pintu: [.68, 1.5, .8, 1.5] }, hidung: { s: 2.3, z: 1.8, R: .4, W: .24 },
});
/* ---------- ANGKUT PENDARATAN PENDEK 1961 ---------- DHC-4A Caribou (dipakai TNI AU di Irian). P 22,13 × L 29,15 × T 9,68. Ciri: ekor TERANGKAT tinggi, sayap camar terbalik (turun lalu naik), dua mesin bintang, sirip sangat tinggi, badan kotak berampa. */
pes('angkut-landas-pendek-61', ['Pesawat angkut landas pendek 1961', AG, 'de Havilland Canada DHC-4A Caribou', 1961, [29.15, 22.13, 9.68]], {
  A: CAT('#6a735b', .7), B: CAT('#8f9a94', .65), perut: 1.6, loreng: { C: CAT('#4f5945', .7), badan: [[5.8, 3.0, 1.2, .8], [10.4, 2.9, 1.3, .9], [16.4, 3.9, 1.0, .6]], sayap: [[4.8, .5, 1.6, 1.0, 1], [10, .5, 1.4, .7, 2]] },
  st: [[0, .1, .1, .1, 1.95], [.3, .56, .5, .5, 1.95], [1.3, .96, .86, .84, 2.0, 2.4], [2.4, 1.12, 1.18, 1.0, 2.15, 2.8, 3], [3.6, 1.18, 1.36, 1.12, 2.25, 3, 3.4], [12.1, 1.18, 1.36, 1.12, 2.25, 3, 3.4], [15.0, 1.02, 1.18, .72, 2.95, 2.6], [18.2, .6, .78, .45, 4.0], [21.4, .15, .3, .15, 4.8]],
  kok: { s: 3.35, s0: 2.0, s1: 4.4, zl: 1.88, z0: 2.82, z1: 3.4, lebar: .46 }, muat: { s0: 4.8, sA: 12.0, sB: 14.4, sC: 17.4, zl: 1.3, langit: 3.42, w: .85, tebal: .09, rusuk: 1.0 }, radom: .9, radomBahan: GELAP,
  garis: [1.9, 4.6, 7.6, 11.7, 17.8], jendela: [[5.8, 11.0, 6, 2.75, { w: .17, h: .18 }]], pintu: [[-1, 11.2, 2.25, .85, 1.7], [1, 11.2, 2.25, .85, 1.7], [-1, 4.75, 2.2, .55, 1.5]], antena: [5.4, 9.4],
  sayap: { st: [[.3, 6.35, 4.1, 3.78, .17, .02], [3.6, 6.35, 3.95, 3.42, .17, .02], [13.9, 7.3, 1.75, 3.95, .13, .012], [14.58, 7.6, 1.15, 3.98, .08, 0]], flap: [[1.6, 3.1, .7], [4.4, 9.0, .7], [9.2, 13.8, .7]], rusuk: [6.4, 11.4], tepi: GELAP }, punggung: [5.6, 11.6, 1.0, 3.78, .28],
  radial: { at: [[3.6, 4.55, 3.1]], R: .74, L: 1.55, ekor: [5.4, .35], Rp: 1.98, bilah: 3, lebar: .34, n: 7 },
  sirip: [{ st: [[4.4, 15.3, 6.2, .03], [5.3, 17.6, 4.1, .1], [9.25, 19.8, 2.2, .1], [9.68, 20.2, 1.5, .07]], kemudi: [5.5, 9.2, .6], rusuk: [6.6, 8.0] }], stab: { st: [[.2, 18.3, 3.0, 4.98, .11, 0], [5.1, 19.3, 1.55, 5.02, .1, 0], [5.55, 19.6, 1.0, 5.02, .07, 0]], elev: [.6, 5.0, .62] },
  utama: { at: [[3.6, 8.7]], z: 2.9, R: .5, W: .3, penopang: [1.0, 2.9], pintu: [.62, 1.4, .8, 2.3] }, hidung: { s: 2.1, z: 1.5, R: .36, W: .22 },
});
/* ---------- ANGKUT KOTAK SEPATU 1967 ---------- Short SC.7 Skyvan 3M (dipakai TNI AU & penerbangan perintis). P 12,21 × L 19,79 × T 4,6. Ciri: badan KOTAK PERSEGI seperti peti sepatu, sayap panjang sempit bertopang, dua sirip persegi, roda tetap, pintu belakang penuh. */
pes('angkut-kotak-sepatu-67', ['Pesawat angkut kotak sepatu 1967', AG, 'Short SC.7 Skyvan 3M', 1967, [19.79, 12.21, 4.6]], {
  A: CAT('#a4aca9', .6, .05), B: CAT('#7f8a8d', .62), perut: 1.05, seg: 32,
  st: [[0, .3, .22, .22, 1.22, 3, 3], [.2, .62, .42, .42, 1.25, 3.4, 3.4], [.9, .94, .74, .62, 1.36, 4, 4.6], [2.2, 1.06, 1.12, .98, 1.7, 5, 5], [7.9, 1.06, 1.12, .98, 1.7, 5, 5], [10.6, .96, .6, .36, 2.22, 5, 5], [11.6, .85, .22, .14, 2.5, 4, 4]],
  kok: { s: 2.25, s0: 1.15, s1: 3.15, zl: .88, z0: 1.82, z1: 2.5, lebar: .44, tebal: .06 }, muat: { s0: 3.45, sA: 7.8, sB: 9.6, sC: 10.9, zl: .84, langit: 2.72, w: .86, tebal: .06, rusuk: .8 },
  garis: [1.1, 3.3, 5.5, 10.95], jendela: [[4.1, 7.2, 5, 1.95, { w: .2, h: .16 }]], pintu: [[-1, 3.55, 1.7, .55, 1.4]], antena: [4.4],
  sayap: { st: [[.2, 4.0, 1.98, 2.92, .15, .02], [9.3, 4.0, 1.98, 3.1, .14, .015], [9.89, 4.25, 1.5, 3.12, .09, 0]], flap: [[1.4, 6.0, .7], [6.15, 9.2, .7]], rusuk: [3.4, 7.6] }, punggung: [3.4, 6.8, .9, 2.86, .2], lampu: 3,
  turbo: { at: [[2.35, 2.75, 2.78]], R: .36, L: 3.3, Rp: 1.3, bilah: 3, lebar: .23, spinner: [.22, .6], naik: .05, dagu: 1 },
  sirip: [{ x: 2.45, st: [[1.75, 10.75, 1.1, .08], [2.0, 10.35, 1.7, .1], [4.25, 10.6, 1.55, .1], [4.6, 10.95, 1.0, .07]], kemudi: [2.1, 4.2, .6] }], stab: { st: [[.1, 10.35, 1.75, 2.66, .11, 0], [2.45, 10.35, 1.75, 2.66, .11, 0]], elev: [.3, 2.2, .62] },
  utama: { at: [[2.0, 6.0]], z: .95, R: .36, W: .26, kolom: [0], tiang: .06 }, hidung: { s: 1.2, z: 1.0, R: .28, W: .18, kolom: [0], tiang: .05, pintu: 0 },
  ekstra: J => { const { K, Y } = J; topang(J, 'topang', [1.0, 5.0, .95], [4.7, 4.9, 2.98], .26); K.add('lengan_roda', DUA.map(([s]) => badan([[Y(5.45), .05, .05, .05, .95], [Y(5.7), .62, .12, .11, .95, 3], [Y(6.3), .62, .12, .11, .95, 3], [Y(6.7), .05, .05, .05, .95]], { seg: 14, n: 2, xc: s * 1.5 })).join(' | add(') + ')', J.A); },
});
/* ---------- ANGKUT PASUKAN SAYAP TINGGI 1965 ---------- Fokker F27-400M Troopship (TNI AU, Skadron 2). P 23,56 × L 29,0 × T 8,51. Ciri: sayap tinggi ramping panjang, dua turboprop bernasel panjang tempat roda masuk, badan bundar berjendela bulat telur, hidung lancip, sirip berpangkal panjang. */
pes('angkut-sayap-tinggi-65', ['Pesawat angkut pasukan sayap tinggi 1965', AG, 'Fokker F27-400M Troopship', 1965, [29, 23.56, 8.51]], {
  A: CAT('#66715a', .7), B: CAT('#99a29d', .62), perut: 1.55, loreng: { C: CAT('#7d6e52', .72), badan: [[6.2, 2.9, 1.2, .8], [12.2, 2.8, 1.4, .9], [18.0, 3.2, 1.2, .7]], sayap: [[4.4, .5, 1.4, .9, 1], [9.8, .5, 1.4, .7, 2]] },
  st: [[0, .06, .06, .06, 1.75], [.4, .42, .4, .38, 1.78], [1.7, .92, .9, .78, 1.95], [2.9, 1.2, 1.3, 1.1, 2.12, 2.2], [4.4, 1.36, 1.38, 1.32, 2.25, 2.2, 2.4], [14.6, 1.36, 1.38, 1.32, 2.25, 2.2, 2.4], [18.8, .92, 1.0, .72, 2.6], [23.2, .12, .22, .12, 3.05]],
  kok: { s: 3.55, s0: 2.3, s1: 4.6, zl: 1.78, z0: 2.75, z1: 3.28, lebar: .46 }, radom: 1.0, garis: [2.1, 4.8, 8.2, 14.2, 18], jendela: [[5.8, 14.8, 9, 2.6, { w: .19, h: .25 }]], pintu: [[-1, 5.0, 2.3, 1.1, 1.7], [-1, 15.5, 2.35, .85, 1.55], [1, 15.5, 2.35, .85, 1.55]], antena: [5.6, 9.6],
  sayap: { st: [[.3, 7.9, 3.55, 3.72, .16, .018], [3.6, 7.95, 3.4, 3.78, .16, .018], [13.9, 9.1, 1.6, 4.15, .12, .012], [14.5, 9.35, 1.05, 4.17, .07, 0]], flap: [[1.6, 2.9, .74], [4.4, 9.2, .74], [9.4, 13.7, .74]], rusuk: [6.4, 11.6], tepi: GELAP }, punggung: [7.0, 12.6, 1.05, 3.68, .26],
  turbo: { at: [[3.6, 5.95, 3.35]], R: .52, L: 6.6, Rp: 1.83, bilah: 4, lebar: .3, spinner: [.29, .9], naik: 0, dagu: 1, garis: [.12, .3, .5] },
  sirip: [{ st: [[3.2, 14.2, 8.0, .02], [4.2, 17.8, 4.9, .1], [8.1, 20.6, 2.6, .1], [8.51, 20.95, 1.8, .07]], kemudi: [4.4, 8.0, .64], rusuk: [6.2] }], stab: { st: [[.2, 18.7, 3.1, 3.2, .11, 0], [4.5, 19.6, 1.7, 3.55, .1, 0], [4.9, 19.9, 1.1, 3.57, .07, 0]], elev: [.6, 4.4, .64] },
  utama: { at: [[3.6, 10.2]], z: 2.9, R: .48, W: .28, penopang: [1.1, 2.9], pintu: [.5, 1.6, .8, 2.45] }, hidung: { s: 2.5, z: 1.4, R: .36, W: .22, kolom: [0], tiang: .07 },
});
/* ---------- PATROLI LAUT RINGAN 1975 ---------- GAF N22B Nomad Searchmaster (TNI AL). P 12,56 × L 16,51 × T 5,54. Ciri: badan kotak sempit, sayap tinggi bertopang dari sirip kecil di perut tempat roda masuk, kubah radar bulat di hidung, sirip besar, ekor terangkat. */
pes('patroli-laut-ringan-75', ['Pesawat patroli laut ringan 1975', PL, 'GAF N22B Nomad Searchmaster', 1975, [16.51, 12.56, 5.54]], {
  A: CAT('#c9cecb', .55, .05), B: CAT('#6d7f8a', .6), perut: 1.4, seg: 26,
  st: [[0, .16, .14, .16, 1.28], [.15, .42, .34, .4, 1.26], [.9, .62, .52, .56, 1.34, 2.6], [1.9, .76, .8, .64, 1.46, 3, 3.4], [2.7, .8, 1.0, .74, 1.56, 3.8, 3.8], [7.6, .8, .98, .74, 1.56, 3.6, 3.8], [9.8, .5, .7, .4, 1.95, 3], [12.3, .1, .22, .12, 2.42]],
  kok: { s: 2.75, s0: 1.75, s1: 3.6, zl: .88, z0: 1.8, z1: 2.38, lebar: .33, tebal: .05 }, radom: .75, garis: [1.3, 3.75, 5.6, 7.7, 9.6], jendela: [[4.2, 7.2, 4, 1.9, { w: .22, h: .2 }]], pintu: [[-1, 6.9, 1.6, .95, 1.25], [-1, 2.75, 1.5, .7, 1.1]], antena: [4.4, 6.2], antenaBawah: [5.0, 6.6],
  sayap: { st: [[.2, 4.05, 1.82, 2.66, .16, .02], [7.7, 4.05, 1.82, 2.82, .14, .015], [8.25, 4.35, 1.3, 2.84, .09, 0]], flap: [[1.2, 7.6, .7]], rusuk: [3.4, 5.6] }, punggung: [3.6, 6.4, .68, 2.6, .18], lampu: 3.4,
  turbo: { at: [[2.35, 2.85, 2.52]], R: .3, L: 2.9, Rp: 1.15, bilah: 3, lebar: .2, spinner: [.18, .52], naik: .05, dagu: 1 },
  sirip: [{ st: [[2.35, 8.0, 4.0, .02], [2.95, 9.8, 2.6, .1], [5.2, 11.0, 1.5, .1], [5.54, 11.25, 1.0, .07]], kemudi: [3.05, 5.1, .6] }], stab: { st: [[.08, 10.7, 1.6, 2.62, .11, 0], [2.4, 10.95, 1.2, 2.64, .1, 0], [2.7, 11.15, .8, 2.64, .07, 0]], elev: [.3, 2.35, .6] },
  utama: { at: [[1.42, 5.55]], z: .92, R: .32, W: .19, kolom: [-.13, .13], tiang: .055 }, hidung: { s: 1.45, z: .95, R: .27, W: .17, kolom: [0], tiang: .05, pintu: 0 },
  ekstra: J => { const { K, Y } = J; topang(J, 'topang', [1.4, 5.0, 1.05], [3.7, 4.75, 2.66], .24); K.add('sirip_perut', DUA.map(([s]) => badan([[Y(4.3), .05, .05, .05, 1.0], [Y(4.7), .5, .15, .14, 1.0, 3], [Y(5.6), .52, .2, .16, 1.0, 3], [Y(6.6), .05, .06, .06, 1.05]], { seg: 16, n: 2, xc: s * 1.15 })).join(' | add(') + ')', J.A); K.add('kubah_radar', bola(.36, .42, .3, 0, Y(.72), .84, 16), GELAP); },
});
/* ---------- PATROLI LAUT DUA BALING 2008 ---------- CN-235-220 MPA (TNI AU & TNI AL). P 21,4 × L 25,81 × T 8,18. Ciri: badan CN-235 dengan KUBAH RADAR besar di perut, bola kamera di bawah hidung, jendela pengamat menggembung, sirip kecil penangkap sinyal di ujung sayap, abu laut. */
pes('patroli-laut-dua-baling-08', ['Pesawat patroli laut dua baling 2008', PL, 'CN-235-220 MPA', 2008, [25.81, 21.4, 8.18]], {
  A: CAT('#8d999f', .58, .05), B: CAT('#aeb7b9', .55), perut: 1.4, o: -10.4,
  st: [[0, .06, .06, .06, 1.55], [.2, .44, .42, .4, 1.58], [1.2, .94, .94, .84, 1.75], [2.4, 1.29, 1.4, 1.2, 2.0], [3.4, 1.42, 1.42, 1.42, 2.15, 2, 2.2], [13.7, 1.42, 1.42, 1.42, 2.15, 2, 2.2], [16.1, 1.22, 1.28, .97, 2.46], [18.8, .68, .85, .51, 3.03], [21.3, .14, .24, .14, 3.46]],
  kok: { s: 2.6, s0: 1.5, s1: 3.6, zl: 1.55, z0: 2.62, z1: 3.16, lebar: .42 }, muat: { s0: 3.9, sA: 13.4, sB: 15.8, sC: 18.2, zl: 1.02, langit: 3.2, w: 1.05, tebal: .1, bangku: false }, radom: .9,
  garis: [3.7, 6.8, 12.9, 18.5], jendela: [[7.0, 10.6, 4, 2.6]], pintu: [[-1, 4.7, 1.95, .8, 1.6], [-1, 12.7, 2.0, .9, 1.7], [1, 12.7, 2.0, .9, 1.7]], antena: [5.0, 6.4, 12.2, 14.4], antenaBawah: [4.6, 5.4],
  sayap: { st: [[.3, 7.8, 3.0, 3.62, .16, .018], [4.8, 7.85, 2.95, 3.66, .16, .018], [12.2, 8.4, 1.5, 3.98, .13, .012], [12.8, 8.7, .9, 4.0, .07, 0]], flap: [[1.7, 8.0, .73], [8.2, 12.2, .74]], rusuk: [5.8], tepi: GELAP }, punggung: [6.6, 12.3, 1.16, 3.67, .32],
  turbo: { at: [[3.35, 5.2, 3.54]], R: .48, L: 4.4, Rp: 1.68, bilah: 4, lebar: .32, spinner: [.27, .75], naik: .1 },
  sirip: [{ st: [[3.3, 14.6, 6.6, .03], [4.4, 17.4, 3.7, .1], [7.75, 19.3, 1.7, .1], [8.18, 19.6, 1.1, .07]], kemudi: [4.5, 7.7, .66], rusuk: [6.2] }], stab: { st: [[.3, 18.5, 2.4, 3.55, .11, 0], [4.9, 19.0, 1.35, 3.6, .1, 0], [5.3, 19.3, .8, 3.6, .07, 0]], elev: [.7, 4.8, .64] },
  gondola: [1.36, [[8.2, .05, .08, .08, 1.12], [9.3, .42, .46, .44, 1.07, 2.6], [12.1, .42, .46, .44, 1.07, 2.6], [13.7, .05, .12, .12, 1.32]]], utama: { at: [[1.4, 10.7]], z: 1.0, R: .42, W: .26, kolom: [0], baris: [-.55, .55], tiang: .09 }, hidung: { s: 3.65, z: 1.2, R: .33, W: .2, kolom: [-.17, .17] },
  ekstra: ({ K, T, Y, A }) => {
    K.add('kubah_radar', badan([[Y(5.5), .06, .06, .06, .82], [Y(5.8), .55, .3, .34, .78], [Y(6.5), .8, .34, .42, .76], [Y(7.4), .72, .34, .36, .78], [Y(8.1), .06, .06, .06, .86]], { seg: 26, n: 3 }), GELAP); K.add('kamera', satukan([bola(.24, .25, .25, 0, Y(1.75), T.z(Y(1.75), 0, -1) - .12), silinder(.2, .2, 0, Y(1.75), T.z(Y(1.75), 0, -1) + .06)]), HITAM); K.add('kamera_mata', kotak(.2, .04, .12, 0, Y(1.52), T.z(Y(1.75), 0, -1) - .12, .02), KACA);
    K.ulang('mata_amat', bola(.2, .34, .36), cermin([[T.x(Y(5.8), 2.55), Y(5.8), 2.55], [T.x(Y(11.9), 2.55), Y(11.9), 2.55]]), KACA); DUA.forEach(([s, q]) => K.add('penangkap_sinyal_' + q, badan([[Y(8.1), .03, .03, .03, 4.02], [Y(8.4), .13, .13, .13, 4.02], [Y(9.4), .12, .12, .12, 4.02], [Y(9.7), .03, .03, .03, 4.02]], { seg: 12, n: 2, xc: s * 12.76 }), A)); K.ulang('tabung_suar', silinder(.06, .05, 0, 0, 0, 'z', 10), deret(8.6, 9.8, 4).flatMap(s => [-.2, .1].map(x => [x, Y(s), T.z(Y(s), x, -1) + .005])), HITAM);
  },
});
/* ---------- AMFIBI PENOLONG 1953 ---------- Grumman HU-16B/UF-1 Albatross (AURI Skadron 5 & ALRI, juga dipakai mencari pesawat jatuh). P 19,15 × L 29,46 × T 7,87. Ciri: badan PERAHU berlunas di bawah, dua mesin bintang di sayap tinggi, pelampung di bawah ujung sayap, roda keluar dari sisi perahu. */
pes('amfibi-penolong-53', ['Amfibi penolong 1953', PL, 'Grumman HU-16B Albatross', 1953, [29.46, 19.15, 7.87]], {
  A: CAT('#c8cdca', .52, .08), B: CAT('#4b6274', .6), perut: 1.75, pita: [[1.2, 16.8, 2.5, 2.72, CAT('#c98a2f', .55)]],
  st: [[0, .1, .12, .12, 2.4], [.3, .5, .55, .6, 2.3, 2.2, 1.7], [1.5, .98, 1.15, 1.35, 2.25, 2.4, 1.5], [3.0, 1.22, 1.58, 1.6, 2.28, 2.8, 1.45], [4.2, 1.24, 1.6, 1.64, 2.3, 2.6, 1.45], [9.8, 1.24, 1.6, 1.62, 2.3, 2.6, 1.45], [9.95, 1.24, 1.6, 1.3, 2.3, 2.6, 1.6], [14, .85, 1.25, .75, 2.75, 2.4, 1.8], [18.7, .16, .4, .3, 3.5]],
  kok: { s: 3.6, s0: 2.3, s1: 4.55, zl: 2.2, z0: 3.15, z1: 3.72, lebar: .46 }, radom: .55, radomBahan: GELAP, garis: [1.7, 4.6, 7.4, 12.2, 15.2], jendela: [[[5.4, 6.6, 11.0, 12.2], 0, 0, 2.95, { w: .22, h: .2 }]], pintu: [[-1, 10.4, 2.75, 1.1, 1.3]], antena: [5.4, 11],
  sayap: { st: [[.2, 6.2, 3.95, 4.1, .16, .02], [3.4, 6.25, 3.85, 4.2, .16, .02], [13.9, 7.4, 1.95, 4.75, .13, .012], [14.73, 7.8, 1.2, 4.8, .07, 0]], flap: [[1.2, 2.6, .73], [4.3, 8.8, .73], [9, 13.7, .73]], rusuk: [6.4, 11.4], tepi: GELAP }, punggung: [5.4, 11.4, 1.0, 4.0, .3],
  radial: { at: [[3.15, 4.4, 4.25]], R: .74, L: 1.4, ekor: [4.2, .1], Rp: 1.68, bilah: 3, lebar: .31, n: 9 },
  sirip: [{ st: [[3.6, 13.0, 5.6, .03], [4.5, 15.2, 3.9, .1], [7.45, 16.9, 2.1, .1], [7.87, 17.25, 1.4, .07]], kemudi: [4.7, 7.4, .6], rusuk: [6.0] }], stab: { st: [[.1, 15.6, 2.8, 4.55, .11, 0], [4.3, 16.3, 1.55, 4.6, .1, 0], [4.75, 16.6, 1, 4.6, .07, 0]], elev: [.4, 4.2, .62] },
  utama: { at: [[2.2, 8.3]], z: 1.9, R: .5, W: .3, kolom: [0], tiang: .09 }, hidung: { s: 2.3, z: 1.5, R: .3, W: .18, kolom: [-.16, .16], pintu: 0 },
  ekstra: J => { const { K, Y, A } = J; DUA.forEach(([s, q]) => { K.add('pelampung_' + q, badan([[Y(6.3), .05, .05, .05, 2.75], [Y(6.8), .28, .24, .3, 2.65, 2.4, 1.6], [Y(8.2), .34, .3, .36, 2.65, 2.4, 1.6], [Y(9.9), .06, .1, .1, 2.85]], { seg: 18, n: 3, xc: s * 10.6 }), A); });
    topang(J, 'tiang_pelampung_a', [10.6, 7.5, 2.8], [10.4, 7.6, 4.55], .2); topang(J, 'tiang_pelampung_b', [10.6, 8.6, 2.8], [10.4, 8.4, 4.55], .2); K.add('lengan_roda', satukan(DUA.flatMap(([s]) => [pipa([[s * 1.0, Y(8.3), 2.3], [s * 2.2, Y(8.3), 1.95]], .07), pipa([[s * .95, Y(8.3), 1.55], [s * 2.2, Y(8.3), 1.0]], .06), pipa([[s * 1.0, Y(9.0), 1.9], [s * 2.2, Y(8.3), 1.6]], .05)])), LOGAM);
    DUA.forEach(([s, q]) => tangki(K, 'tangki_' + q, s * 6.6, Y(7.7), 3.7, .34, 3.9, A)); topang(J, 'pilon_tangki', [6.6, 7.7, 3.95], [6.6, 7.7, 4.42], .9); },
});
/* ---------- ANGKUT MESIN DI ATAS SAYAP 1976 ---------- Antonov An-32. P 23,78 × L 29,2 × T 8,75. Ciri: dua turboprop RAKSASA menjulang DI ATAS sayap, baling empat bilah sangat besar, sirip kecil di bawah ekor, rampa belakang. */
pes('angkut-mesin-atas-sayap-76', ['Pesawat angkut bermesin di atas sayap 1976', AG, 'Antonov An-32', 1976, [29.2, 23.78, 8.75]], {
  A: CAT('#8c958f', .62, .05), B: CAT('#b3bab8', .55), perut: 1.6, loreng: { C: CAT('#66705a', .7), badan: [[6.4, 2.9, 1.3, .8], [11.6, 2.8, 1.3, .9], [18.4, 3.6, 1.2, .6]], sayap: [[5.8, .5, 1.3, .9, 1], [10.8, .5, 1.4, .7, 2]] },
  st: [[0, .1, .1, .1, 1.72], [.3, .62, .56, .52, 1.74], [1.6, 1.12, 1.1, .92, 1.96], [3.1, 1.4, 1.5, 1.28, 2.24, 2.2], [4.6, 1.47, 1.46, 1.42, 2.35, 2.1, 2.3], [13.4, 1.47, 1.46, 1.42, 2.35, 2.1, 2.3], [16.6, 1.18, 1.26, .9, 2.8], [20.2, .6, .76, .4, 3.4], [23.3, .13, .26, .13, 3.8]],
  kok: { s: 3.55, s0: 2.3, s1: 4.7, zl: 2.02, z0: 2.95, z1: 3.5, lebar: .48 }, muat: { s0: 5.1, sA: 13.2, sB: 16.0, sC: 18.8, zl: 1.12, langit: 3.4, w: 1.1, tebal: .1 }, radom: 1.0,
  garis: [2.2, 4.8, 8.4, 12.8, 19.2], jendela: [[6.0, 12.0, 5, 2.75, { w: .16, h: .18 }]], pintu: [[-1, 5.6, 2.2, .7, 1.4], [-1, 12.3, 2.2, .9, 1.7]], antena: [5.4, 10.4],
  sayap: { st: [[.3, 7.7, 3.7, 3.88, .16, .018], [4.0, 7.75, 3.55, 3.9, .16, .018], [13.9, 9.3, 1.55, 3.68, .12, .012], [14.6, 9.6, 1.0, 3.66, .07, 0]], flap: [[1.7, 3.2, .74], [4.8, 9.2, .74], [9.4, 13.7, .74]], rusuk: [6.6, 11.6], tepi: GELAP }, punggung: [6.6, 12.4, 1.15, 3.85, .3],
  turbo: { at: [[3.95, 6.0, 4.85]], R: .6, L: 6.6, Rp: 2.35, bilah: 4, lebar: .42, spinner: [.36, 1.0], naik: -.25, dagu: 1, garis: [.12, .3, .5] },
  sirip: [{ st: [[3.8, 15.2, 7.6, .02], [4.8, 18.6, 4.4, .1], [8.3, 21.1, 2.3, .1], [8.75, 21.5, 1.5, .07]], kemudi: [4.9, 8.2, .62], rusuk: [6.6] }], stab: { st: [[.2, 19.4, 3.3, 3.95, .11, 0], [4.7, 20.3, 1.8, 4.35, .1, 0], [5.13, 20.6, 1.1, 4.38, .07, 0]], elev: [.7, 4.6, .62] },
  utama: { at: [[3.95, 10.0]], z: 3.8, R: .52, W: .32, penopang: [1.0, 3.6], pintu: [.62, 1.5, .9, 2.9] }, hidung: { s: 2.6, z: 1.4, R: .38, W: .24 },
  ekstra: ({ K, Y, A }) => { K.add('nasel_bawah', DUA.map(([s]) => badan([[Y(8.0), .1, .1, .1, 3.7], [Y(9.2), .46, .5, .5, 3.6, 2.6], [Y(11.0), .42, .5, .4, 3.7, 2.6], [Y(13.4), .05, .1, .1, 3.95]], { seg: 18, n: 3, xc: s * 3.95 })).join(' | add(') + ')', A); DUA.forEach(([s, q]) => K.add('sirip_perut_' + q, `${sirip([[0, Y(18.6), 2.6, 0, .06], [1.0, Y(19.6), 1.3, 0, .05]], 6)} | rot(0,${180 - s * 24},0) | move(${s * .4},0,3.15)`, A)); },
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-besar-10.mjs', ASET);
