/* ============ [uji] LEMBAR ASET 002 (Gerbang 1) ============
   Sebelum = aset lama dari adegan (dipindah ke studio); sesudah = kit baru (karet.js, buldoser.js). */
const U_TANK = buatTankTiup(), U_MERIAM = buatMeriamTiup(), U_PESAWAT = buatPesawatTiup(), U_BULDO = buatBuldoser();
const L_TANK = ujiPindah(TANK_C, STUDIO), L_MERIAM = ujiPindah(MERIAM, STUDIO), L_PESAWAT = ujiPindah(PESAWAT, STUDIO), L_BULDO = ujiPindah(BULDO, STUDIO), L_TRUK = ujiPindah(TRUK, STUDIO);
[L_TANK, L_MERIAM, L_PESAWAT].forEach(o => { o.userData.badan.scale.set(1, 1, 1); o.userData.badan.rotation.set(0, 0, 0); });
L_MERIAM.userData.laras.rotation.z = .32;
[U_TANK, U_MERIAM, U_PESAWAT, U_BULDO].forEach(o => STUDIO.add(o));
const SEMUA_002 = [U_TANK, U_MERIAM, U_PESAWAT, U_BULDO, L_TANK, L_MERIAM, L_PESAWAT, L_BULDO, L_TRUK];
/* sudut ¾ agak tinggi dari depan-kanan (depan = +x); jarak menyesuaikan panjang benda */
const tigaPerempat = (L, yLihat = 1.3, az = 38, el = 24) => { const a = az * DEG, e = el * DEG; return [L * Math.cos(e) * Math.cos(a), yLihat + L * Math.sin(e), L * Math.cos(e) * Math.sin(a)]; };
const B = (ket, obj, kam, lihat, o = {}) => Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_002, kam, lihat, bay: [0, 1, 0, 9, 40]}, o);
ujiPasang([
  B('Tank karet — SEBELUM', L_TANK, tigaPerempat(18.5), [0, 1.2, 0]),
  B('Tank karet tiup — BARU ¾', U_TANK, tigaPerempat(18.5), [0, 1.2, 0]),
  B('Tank karet tiup — detail', U_TANK, [6.6, 2.6, 6.4], [.9, 1.4, .6], {fov: 34, bay: [1, 1.2, .6, 4.5, 24]}),
  B('Meriam karet — SEBELUM', L_MERIAM, tigaPerempat(15, 1.0, 26, 26), [.1, .9, 0]),
  B('Meriam karet tiup — BARU ¾', U_MERIAM, tigaPerempat(15, 1.0, 26, 26), [.1, .9, 0]),
  B('Meriam karet tiup — detail', U_MERIAM, [5.4, 2.4, 4.6], [.2, 1.1, .4], {fov: 34, bay: [0, 1, .3, 4, 24]}),
  B('Pesawat karet — SEBELUM', L_PESAWAT, tigaPerempat(27, 1.2, 34, 28), [0, 1.2, 0], {bay: [0, 1, 0, 12, 50]}),
  B('Pesawat karet tiup — BARU ¾', U_PESAWAT, tigaPerempat(27, 1.2, 34, 28), [0, 1.2, 0], {bay: [0, 1, 0, 12, 50]}),
  B('Pesawat karet tiup — detail', U_PESAWAT, [9.2, 3.4, 5.6], [2.4, 1.8, .6], {fov: 34, bay: [2, 1.5, .5, 5, 28]}),
  B('Buldoser — SEBELUM', L_BULDO, tigaPerempat(13, 1.0), [.4, .95, 0]),
  B('Buldoser — BARU ¾', U_BULDO, tigaPerempat(13, 1.0), [.4, .95, 0]),
  B('Buldoser — detail rantai & bilah', U_BULDO, [5.6, 1.9, 4.9], [1.2, .75, .7], {fov: 34, bay: [1, .9, .5, 3.2, 20]}),
  B('Truk pengeras suara — cek ulang ¾', L_TRUK, tigaPerempat(19, 1.5, 32), [.3, 1.5, 0]),
  B('Truk pengeras suara — detail', L_TRUK, [7.8, 3.0, 6.4], [1.8, 1.8, .5], {fov: 34, bay: [1.5, 1.5, .5, 4, 24]})
]);
