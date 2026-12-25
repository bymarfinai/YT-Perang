// Alat bersama kit helikopter -20 sampai -23 (tanpa aset). Tidak mengubah kit-alut-heli-alat.mjs.
import { rapatKaki } from './kit-alut-heli-10-alat.mjs';
import {
  Lambung, JX, pendaftar, sayap, sirip, silinder, lingkar, lengkung, pipa, badan, bola, kotak, gab, P, DUA, ALU, HITAM, CAT, RAKITAN,
} from './kit-alut-heli-alat.mjs';
export * from './kit-alut-heli-alat.mjs';
export { rapatKaki };
export const DATA = {};   // berkas alat: tidak ada aset
export const PERINTIS = 'Helikopter perintis', ANGKUT = 'Helikopter angkut pasukan', BERAT = 'Helikopter angkut berat', LAUT = 'Helikopter laut', SERANG = 'Helikopter serang', INTAI = 'Helikopter pengintai dan latih';
export const buatAset = (ASET, DT) => rapatKaki(pendaftar(ASET, DT));
export const bundar = (y, z, r = .2, dari = .6, o = {}) => JX(lingkar(12, r, (a, b) => [y + a, z + b]), [dari, 5], { r: 0, ...o });
export const berhadapan = (x, Y) => Y.flatMap(y => [[x, y, -90], [-x, y, 90]]);
/** mulai dari rakitan stok yang sudah ada (benda aslinya memang satu badan), tanpa part yang cocok dengan `buang`; warna keluarga diganti warna K */
export function tiru(K, kunci, { buang = /^$/ } = {}) {
  const S = RAKITAN[kunci], peta = [[S.A, K.A], [S.B, K.B], [S.G, K.G], [S.D, K.D]];
  S.isi.forEach(q => { if (q.nama && buang.test(q.nama)) return; K.isi.push({ ...q, ...(q.bahan && { bahan: (peta.find(([a]) => a === q.bahan) || [0, q.bahan])[1] }) }); if (q.nama) K.nama.set(q.nama, 1); });
  const pakai = id => K.isi.some(q => q.nama?.startsWith(`r_${id}_`));
  for (const id in S.poros) if (pakai(id)) { K.poros[id] = S.poros[id]; if (S.gerak[id]) K.gerak[id] = S.gerak[id]; if (S.anak[id]) K.anak[id] = S.anak[id]; }
  ['duduk', 'berdiri', 'kamera'].forEach(t => (K.titik[t] = structuredClone(S.titik[t])));
  Object.assign(K, { lam: S.lam, ruang: S.ruang, jendela: S.jendela, lubangKulit: S.lubangKulit });
}
/** buang part yang sudah telanjur dibuat resep keluarga, beserta porosnya */
export function buang(K, pola) {
  K.isi = K.isi.filter(q => !q.nama || !pola.test(q.nama));
  for (const id in K.poros) if (!K.isi.some(q => q.nama?.startsWith(`r_${id}_`))) { delete K.poros[id]; delete K.gerak[id]; delete K.anak[id]; }
}
export const punggung = (K, st, hidung, nama = 'punggung', bahan) => K.tutup(nama, new Lambung(st, { hidung, seg: 22 }).loft(), bahan);
/** sepasang mesin: st = penampang nasel, xc = jarak dari tengah, knal = [x, y, z, r, L, yaw, naik] */
export const mesin = (K, { st, xc, isap = .24, bibir = K.B, knal, kisi, bahan, seg = 20 }) => DUA.forEach(([s, n]) => {
  K.nasel(`mesin_${n}`, new Lambung(st, { xc: s * xc, seg }), { isap, bibir, ...(bahan && { bahan }) });
  if (knal) { const [x, y, z, r, L, yaw = 0, naik = 0] = knal; K.knalpot(`knalpot_${n}`, s * x, y, z, r, L, { yaw, naik }); }
  if (kisi) { const [x, y, z, w = .24] = kisi; K.kisi(`kisi_${n}`, [[s * x, y, z]], .012, w, { n: 6 }); }
});
export const stabil = (K, st, nama = 'stabil') => DUA.forEach(([s, n]) => K.add(`${nama}_${n}`, sayap(s, st), K.A));
/** sirip ekor + kotak gigi + rotor ekor: r = [y, z, R, n], s = sisi rotor (+1 = kiri pilot) */
export function ekor(K, { S, bawah, r: [y, z, R, n], s = 1, x = .3, lebar = R * .15, a0 = 20, miring = 0, bahan = K.A, kr = .12, bumper }) {
  if (S) K.add('sirip', sirip(S), bahan);
  if (bawah) K.add('sirip_bawah', sirip(bawah), bahan);
  K.add('ekor_kotak', silinder(kr, x + .04, s * (x / 2 - .02), y, z, 'x', 16), K.G);
  K.rotorEkor([s * x, y, z], R, n, { s, lebar, a0, miring });
  if (bumper) K.add('bumper', pipa(lengkung(bumper, 3), .024), HITAM);
}
export const pernik = (K, lam, { wiper, pitot, suar, nav, antena, jenjang, sorot, kawat }) => {
  if (wiper) K.wiper(lam, wiper[0], wiper[1], wiper[2]);
  if (pitot) K.pitot(pitot[0], pitot[1], pitot[2] ?? .4, { atas: false });
  if (suar) K.suar(0, suar[0], suar[1], .05);
  if (nav) K.lampuNav(...nav);
  if (antena) K.pisau('antena', antena, .3, .2);
  if (jenjang) K.jenjang([jenjang]);
  if (sorot) K.sorot(...sorot);
  if (kawat) K.kawat('antena_kawat', kawat);
};
/** pipa isi bahan bakar di udara, sisi kanan pilot (x negatif) */
export const pipaIsi = (K, x, y0, y1, z, r = .06) => { K.add('pipa_isi', pipa([[x, y0, z], [x, y1, z]], r), K.B); K.add('pipa_isi_ujung', `${badan([[y1 - .42, r * 1.2, r * 1.2, r * 1.2, 0], [y1 - .3, r * 2, r * 2, r * 2, 0], [y1 - .12, r * 2.2, r * 2.2, r * 2.2, 0], [y1 - .02, r * 1.3, r * 1.3, r * 1.3, 0]], { seg: 16, n: 2 })} | move${P(x, 0, z)}`, ALU); };
/** tangki luar di tiang: [x, y, z, a, h, panjang] */
export const tangki = (K, [x, y, z, a, h, L], tiang) => DUA.forEach(([s, n]) => {
  K.add(`tangki_${n}`, badan([[y - L / 2, a * .25, h * .25, h * .25, 0], [y - L * .36, a, h, h, 0], [y + L * .22, a, h, h, 0], [y + L / 2, a * .2, h * .2, h * .2, 0]], { seg: 20, n: 2 }) + ` | move${P(s * x, 0, z)}`, K.A);
  K.add(`tangki_pita_${n}`, gab([y - L * .16, y + L * .08].map(q => silinder(a * 1.03, .05, s * x, q, z, 'y', 20))), K.G);
  if (tiang) K.add(`tangki_tiang_${n}`, gab(tiang.map(t => pipa(t.map(([p, q, r]) => [s * p, q, r]), .05))), K.A);
});
/** pelampung samping berisi roda */
export const sponson = (K, { x, st, roda: [xr, y, R, W], dua = 0 }) => DUA.forEach(([s, n]) => {
  K.tutup(`sponson_${n}`, new Lambung(st, { xc: s * x, seg: 20 }).loft());
  K.roda(`roda_${n}`, s * xr, y, R, W, { s: -s, ...(dua && { roda: 2 }), batang: [[[s * x, y - .3, .75]]], r: R * .17 });
});
/** loreng di atas badan yang sudah jadi (hasil `tiru` atau resep keluarga) */
export function loreng(K, bahan, bentuk, pola = /^(r_bukaa_)?badan$/) {
  K.temp('belang', bentuk); const g = K.isi.pop(); let i = 0;
  K.isi = [...K.isi.flatMap(q => { if (!q.nama || !pola.test(q.nama)) return [q]; const t = `_polos${i++}`; return [{ temp: `${t} = ${q.bentuk}` }, ...(i === 1 ? [g] : []), { ...q, nama: `${q.nama}_belang`, bentuk: `${t} | intersect(_belang)`, bahan }, { ...q, bentuk: `${t} | cut(_belang)` }]; })];
}
/** angkat seluruh rakitan (kaki lebih tinggi daripada resep keluarganya); panggil sesudah semua yang butuh K.lam */
export function naikkan(K, dz) { K.geser(0, 0, dz); for (const id in K.poros) K.poros[id][1] = +(K.poros[id][1] + dz).toFixed(3); for (const t of ['duduk', 'berdiri', 'kamera']) K.titik[t].forEach(q => { q[1] = +(q[1] + dz).toFixed(3); if (t === 'kamera') q[4] = +(q[4] + dz).toFixed(3); }); }
/** daun atas pintu landai di heli ber-batang ekor: potongannya ikut membawa pangkal ekor, jadi dibuat DIAM (hanya r_ramp yang bergerak). Panggil sesudah L.pasang(K) / tiru(K). */
export function daunTetap(K) {
  K.isi.forEach(q => { if (/^r_pintub_/.test(q.nama || '')) q.nama = q.nama.replace(/^r_pintub_/, 'pangkal_ekor_'); });
  delete K.poros.pintub;
}
