// Alat bersama drone negara lain (gelombang 1): salinan fungsi yang tidak diekspor kit-alut-drone-2/-4 + kereta dorong. Tidak membuat aset sendiri.
import { Tubuh, Sayap, kaki, cermin, ANTARA, ATAS, GELAP, LOGAM, GARIS, PANAS, satukan } from './kit-alut-besar.mjs';
import { dorong, mata, ekorV, roda1 } from './kit-alut-drone.mjs';
import { badan, kotak, silinder, pipa, bubutY, prismaX, prismaY, prismaZ, sirip, deret, DUA, CAT, HITAM } from './alat-perang.mjs';
export const DATA = {};   // berkas alat: tidak ada aset
const lerp = (a, b, t) => a + (b - a) * t;
const ABU = CAT('#a7b0b4', .55, .05), KARBON = CAT('#2f3235', .5, .15), BAJA = CAT('#565d4a', .7, .1);

/** pengintai-tempur berbaling pendorong dan berekor V. st = stasiun badan; g = roda { x, y, R, yh } */
export function layang(K, { A = ABU, B = null, radom = null, st, seg = 26, sayapSt, flap, V, prop, g, matas, garis = [], sirip2 = null, ujung = 0, intake = null, rusuk }) {
  const T = new Tubuh(K, st, { seg }), y1 = st.at(-1)[0], W = new Sayap(sayapSt), b = sayapSt.at(-2)[0], xr = sayapSt[0][0];
  T.buat(A, { warna: radom ? [['radom', `${ANTARA(-50, radom[0])} | intersect(${ATAS(radom[1])})`, B]] : [] });
  T.cincin('garis', garis, { lebar: .018, luar: .004 });
  W.pasang(K, 'sayap', { bahan: A, flap: flap || [[xr + .4, b * .5, .74], [b * .53, b * .95, .74]], lebarGaris: .025, rusuk: rusuk || [b * .3] });
  if (ujung) DUA.forEach(([s, q]) => { const x = sayapSt.at(-1)[0], [, y, c, z] = W.di(x); K.add('ujung_' + q, sirip([[z - .02, y, c, s * (x - .01), .1], [z + ujung, y + ujung * .7, c * .55, s * (x + ujung * .22), .09]], 6), A); });
  if (V) ekorV(K, 'ekor', { bahan: A, ...V });
  if (sirip2) K.add('sirip_perut', `${sirip([[0, sirip2[0], sirip2[1], 0, .1], [sirip2[2], sirip2[0] + sirip2[2] * .7, sirip2[1] * .5, 0, .1]], 6)} | scale(1,1,-1) | move(0,0,${T.z(sirip2[0] + .3, 0, -1) + .06})`, A);
  if (prop) dorong(K, 'prop', 0, y1 + .06, st.at(-1)[4], prop[0], prop[1], A);
  if (intake) {
    const [yi, li, wi, hi] = intake, zi = T.z(yi + li * .4);
    K.add('mulut_udara', `${badan([[yi, wi, hi, .12, zi - .02, 2.6], [yi + li * .4, wi, hi, .12, zi - .02, 2.6], [yi + li, wi * .3, .04, .1, zi - .06]], { seg: 16, n: 3 })} | cut(${badan([[yi - .1, wi - .035, hi - .035, .05, zi + .02, 2.6], [yi + li * .3, wi - .035, hi - .035, .05, zi + .02, 2.6]], { seg: 16, n: 1 })})`, A);
    K.add('mulut_dalam', kotak(wi * 1.7, .02, hi * .9, 0, yi + li * .22, zi + hi * .45), HITAM);
  }
  if (matas) mata(K, 0, matas[0], T.z(matas[0], 0, -1) - matas[1] * .72, matas[1]);
  const zu = T.z(g.y, 0, -1), a = T.v(g.y)[1];
  roda1(K, 'utama', cermin([[g.x, g.y, g.R]]), g.R, g.R * .4);
  DUA.forEach(([s, q]) => K.add('utama_kaki_' + q, pipa([[s * a * .5, g.y - .12, zu + .12], [s * lerp(a * .6, g.x, .55), g.y - .06, lerp(zu, g.R, .45)], [s * (g.x - g.R * .24), g.y, g.R]], g.R * .14), LOGAM));
  kaki(K, 'hidung', [[0, g.yh]], T.z(g.yh, 0, -1) + .12, g.R * .8, g.R * .3, { kolom: [0], tiang: g.R * .14, penopang: [.45, T.z(g.yh, 0, -1) + .05] });
  return { T, W };
}
/** roda ringan jet kecil: utama [x, y, zAtas], hidung [y, zAtas]; ganda = roda hidung kembar; pintu = pelat roda */
export function rodaJet(K, A, [x, y, z], [yh, zh], R, { ganda = false, pintu = true, penopang = false } = {}) {
  kaki(K, 'utama', cermin([[x, y]]), z, R, R * .6, { kolom: [0], tiang: R * .2, penopang: penopang ? [R * 1.9, z] : null });
  kaki(K, 'hidung', [[0, yh]], zh, R * .76, R * .42, { kolom: ganda ? [-R * .46, R * .46] : [0], tiang: R * .18, penopang: [R * 1.7, zh] });
  if (pintu) K.ulang('pintu_roda', kotak(.028, R * 3, R * 1.15), cermin([[ganda ? R * 1.05 : R * .62, yh, zh - R * .72], [x + R * .72, y, z - R * .75]]), A);
}
/** corong udara samping badan berpenampang belah (atas landai ke rusuk tajam setinggi sayap, bawah miring ke dalam).
    x = dinding badan, Z = tinggi rusuk, w = lebar, h1/h0 = tinggi atas/bawah di dinding badan, sapu = condong muka atas ke belakang, kait = sapuan muka ke samping, ujung = sisa lebar di buritan */
export function corongSisi(K, A, x, Z, { y0, y1, w = .5, h0 = -.5, h1 = .34, sapu = .6, tebal = .05, kait = .4, ujung = .3, dalam = .25 }) {
  DUA.forEach(([s, q]) => {
    const T = (d, a, b) => prismaY([[-dalam, h1 - d], [0, h1 - d], [w - d * 1.6, .03 - d * .3], [w * .72 - d, h0 + d], [-dalam, h0 + d]].map(([u, v]) => [s * u, v]), a, b);
    const muka = prismaX([[y0 - 3, h0 - 1], [y0 - sapu * .5, h0 - 1], [y0 + sapu, h1 + 1], [y0 - 3, h1 + 1]], -4, 4), samping = prismaZ([[-1, y0 - 3], [w + 1, y0 - 3], [w + 1, y0 + kait * (1 + 1 / w)], [-1, y0 - kait / w]].map(([u, v]) => [s * u, v]), -4, 4);
    const buritan = prismaZ([[w * ujung, y1 + .5], [w * ujung, y1], [w + .1, y1 - (y1 - y0) * .42], [w + .1, y1 + .5]].map(([u, v]) => [s * u, v]), -4, 4);
    K.add('mulut_' + q, `${T(0, y0 - .8, y1)} | cut(${T(tebal, y0 - 1, y0 + sapu + kait + 1.1)}) | cut(${muka}) | cut(${samping}) | cut(${buritan}) | move(${s * x},0,${Z})`, A);
    K.add('mulut_dalam_' + q, `${T(tebal * .8, y0 + sapu + kait + .7, y0 + sapu + kait + .74)} | move(${s * x},0,${Z})`, HITAM);
  });
}
/** nosel jet bundar di ujung y */
export const nosel = (K, x, y, z, R, { bahan = PANAS, L = R * 1.7, nama = 'buang' } = {}) => K.ulang(nama, bubutY([[0, L * .5], [R, L * .5], [R * .96, 0], [R * .84, -L * .5], [R * .74, -L * .5], [R * .72, L * .25], [0, L * .25]], 0, 0, 0, 24), [].concat(x).map(v => [v, y, z]), bahan);
/** punuk mesin di punggung berlubang di depan: st badan(); lubang [y, w, h, z, dalam] */
export function punuk(K, A, st, [y, w, h, z, d], { nama = 'punuk', seg = 26, gigi = 0, bulat = false } = {}) {
  const hb = bulat ? h : .02, e = bulat ? 2 : 2.6;
  const g = gigi ? ` | cut(${prismaZ([[-3, y - 3], [3, y - 3], [3, y], [w, y], [0, y + gigi], [-w, y], [-3, y]], z - .3, 20)})` : '';
  K.add(nama, `${badan(st, { seg, n: 3 })}${g} | cut(${badan([[y - .6, w, h, hb, z, e], [y + d, w, h, hb, z, e]], { seg: 20, n: 1 })})`, A);
  K.add(nama + '_dalam', badan([[y + d - .06, w + .012, h + .012, hb, z, e], [y + d - .02, w + .012, h + .012, hb, z, e]], { seg: 20, n: 1 }), HITAM);
}
/** baling-baling kecil satu benda: n bilah + poros, berputar di sumbu badan (dorong/tarik) atau tegak (angkat) */
export function balingKecil(K, id, x, y, z, R, n, { tegak = false, w = R * .2, bahan = KARBON, arah = 1, anak = null, awalan = `r_${id}_` } = {}) {
  const t = Math.max(.002, R * .025), b = deret(0, 360 * (n - 1) / n, n).map(a => `${kotak(R * .97, w, t, R * .515, 0, 0, t * .4, [arah * 14, 0, 0])} | rot(0,0,${a.toFixed(2)})`);
  const hub = silinder(R * .09, R * .12, 0, 0, 0, 'z', 12), s = [hub, ...b].reduce((p, q) => `${p} | add((${q}))`);
  K.add(`${awalan}bilah`, `${s}${tegak ? '' : ' | rot(90,0,0)'} | move(${x},${y},${z})`, bahan); K.part(id, [x, y, z], tegak ? ['y', 0, arah * 40] : ['z', 0, 40], anak);
}
/** dudukan segitiga sederhana untuk memajang drone tanpa roda: r_dudukan_* (bisa disembunyikan saat terbang) */
export function dudukan(K, y0, y1, z, w, { r = .02, bahan = BAJA } = {}) {
  [y0, y1].forEach((y, i) => K.add('r_dudukan_kaki' + i, `${pipa([[-w, y, r], [-w * .3, y, z], [w * .3, y, z], [w, y, r]], r)}`, bahan));
  K.add('r_dudukan_rel', satukan([-1, 1].map(s => pipa([[s * w * .3, y0 - .1, z], [s * w * .3, y1 + .1, z]], r * 1.1)).concat([-1, 1].map(s => pipa([[s * w, y0, r], [s * w, y1, r]], r)))), bahan); K.part('dudukan', [0, (y0 + y1) / 2, 0], null);
}

/** lengan + motor + baling di n titik [[x,y], …] tinggi zm. Baling: r_prop<i> */
export function rotorBanyak(K, T, { r, zb, zm, R, bilah = 2, motor = [R * .12, R * .16], bahan = KARBON, kaku = r, w = R * .2, mulai = 1, bawah = false }) {
  K.add('lengan', satukan(T.map(([x, y, x0 = 0, y0 = 0]) => pipa([[x0, y0, zb], [x, y, zm]], kaku))), bahan); K.ulang('motor', silinder(motor[0], motor[1], 0, 0, 0, 'z', 16), T.map(([x, y]) => [x, y, zm + motor[1] * .5]), CAT('#4b4f54', .4, .5));
  T.forEach(([x, y], i) => balingKecil(K, 'prop' + (i + mulai), x, y, zm + motor[1] + R * .05, R, bilah, { tegak: true, arah: i % 2 ? 1 : -1, bahan, w })); if (bawah) { K.ulang('motor_bawah', silinder(motor[0], motor[1], 0, 0, 0, 'z', 16), T.map(([x, y]) => [x, y, zm - motor[1] * .5]), CAT('#4b4f54', .4, .5)); T.forEach(([x, y], i) => balingKecil(K, 'prob' + (i + mulai), x, y, zm - motor[1] - R * .05, R, bilah, { tegak: true, arah: i % 2 ? -1 : 1, bahan, w })); }
}

/** kereta dorong beroda empat untuk drone tanpa roda: palung di (y0,y1) setinggi z (perut drone), setengah lebar w → part r_dudukan (boleh disembunyikan saat terbang) */
export function kereta(K, y0, y1, z0, z1, w, { R = .16, bahan = BAJA, palung = .22 } = {}) {
  const zr = R * 2 + .06, a = (n, b, m = bahan) => K.add('r_dudukan_' + n, b, m);
  a('rangka', satukan([-1, 1].map(s => kotak(.07, y1 - y0 + .5, .09, s * w, (y0 + y1) / 2, zr, .01)).concat([y0, (y0 + y1) / 2, y1].map(y => kotak(2 * w + .07, .07, .08, 0, y, zr, .01)))));
  [[y0, z0], [y1, z1]].forEach(([y, z], i) => {
    a('tiang' + i, satukan([-1, 1].flatMap(s => [pipa([[s * w, y - .12, zr], [s * palung * .9, y, z + .03]], .028), pipa([[s * w, y + .12, zr], [s * palung * .9, y, z + .03]], .028)])));
    a('palung' + i, pipa([-1, -.6, 0, .6, 1].map(u => [u * palung, y, z - .035 + u * u * palung * .5]), .035), CAT('#2a2a28', .9));
  });
  const T = cermin([[w + .1, y0 + .05, R], [w + .1, y1 - .05, R]]);
  K.ulang('r_dudukan_ban', silinder(R, .09, 0, 0, 0, 'x', 18, R * .14), T, CAT('#232323', .9)); K.ulang('r_dudukan_pelek', silinder(R * .5, .1, 0, 0, 0, 'x', 12), T, LOGAM);
  a('gandar', satukan([y0 + .05, y1 - .05].flatMap(y => [silinder(.022, 2 * w + .2, 0, y, R, 'x', 10), ...[-1, 1].map(s => kotak(.05, .06, zr - R + .02, s * w, y, (zr + R) / 2))])), LOGAM);
  a('tarik', satukan([pipa([[-w * .8, y0 - .25, zr], [0, y0 - .85, zr - .04]], .024), pipa([[w * .8, y0 - .25, zr], [0, y0 - .85, zr - .04]], .024), pipa([[-.09, y0 - .92, zr - .04], [.09, y0 - .92, zr - .04]], .02)]));
  K.part('dudukan', [0, (y0 + y1) / 2, 0], null);
}
/** lampu ujung sayap bawaan terlalu besar untuk drone kecil: kecilkan k kali */
export const lampuKecil = (K, k = .4) => K.isi.forEach(q => { if (/^lampu_/.test(q.nama || '')) q.bentuk = q.bentuk.replace('scale(.05,.12,.05)', `scale(${.05 * k},${.12 * k},${.05 * k})`); });
export { lerp };
