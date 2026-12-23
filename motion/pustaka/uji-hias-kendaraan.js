/* ============ [uji] HIAS FORMA kendaraan — nama kapal, draft marks, nomor ekor (motion/kit/forma.js hiasTempel) ============
   GLB_UJI=motion/pustaka/glb-hias-kendaraan.txt UJI_JS=motion/pustaka/uji-hias-kendaraan.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fk = (k, s, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, s, kotor: .2, halus: 14}, o));
const HK = {
  kargo: fk('kapal-kargo', .03, {benih: 5}), dazzle: fk('kapal-dazzle', .03, {benih: 6}), tambang: fk('kapal-tambang', .022, {benih: 7}),
  selam: fk('kapal-selam', .07, {benih: 8}), roro: fk('kapal-roro', .02, {benih: 9}), patroli: fk('kapal-patroli', .4, {benih: 10}),
  ek: fk('ekranoplan', .045, {benih: 11}), sr: fk('jet-hitam', .13, {benih: 12}), f117: fk('jet-siluman', .2, {benih: 13, hias: {nomor: '82-806'}}),
  u2: fk('jet-intai', .15, {benih: 14}), tanker: fk('jet-tanker', .09, {benih: 15}), pnp: fk('pesawat-penumpang', .12, {benih: 16}),
  pes: fk('pesawat', .4, {benih: 17}), heli: fk('heli', .3, {benih: 18})
};
const SEMUA_HK = Object.values(HK);
/* bidik titik lokal aset (koordinat engine aset) dari jarak d, azimut az (0 = dari depan +z, 90 = dari kanan +x), elevasi el */
const BT = (ket, obj, lok, d, az, el, o = {}) => ({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_HK, kam: [0, 5, 10], lihat: [0, 1, 0],
  siap: () => { obj.updateMatrixWorld(true); const c = obj.localToWorld(V3(...lok)), a = az * DEG, e = el * DEG;
    const b = UJI_BIDIK.find(x => x.ket === ket); b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    b.bay = [c.x, c.y, c.z, 6, 40]; }});
ujiPasang([
  BT('Kargo: haluan, nama + draft', HK.kargo, [8, 9, 50], 3.4, 70, 8),
  BT('Kargo: buritan', HK.kargo, [0, 10, -66], 2.2, 200, 12),
  BT('Dazzle: draft haluan', HK.dazzle, [8, 7, 60], 1.4, 80, 5),
  BT('Glomar Explorer: sisi', HK.tambang, [17, 13, 58], 2.6, 80, 6),
  BT('Glomar Explorer: buritan', HK.tambang, [0, 14, -95], 2, 195, 10),
  BT('Kapal selam: draft', HK.selam, [3, 3, 24], 1.2, 75, 5),
  BT('Roro: haluan', HK.roro, [16, 22, 80], 2.6, 80, 8),
  BT('Patroli: nomor haluan', HK.patroli, [1.8, 1.2, 3], 1.4, 70, 10),
  BT('Ekranoplan: draft', HK.ek, [3.6, 4, 36], 1.2, 75, 5),
  BT('SR-71: sirip', HK.sr, [-3.8, 4.2, -10], 1.6, -70, 15),
  BT('F-117: sirip', HK.f117, [-2.4, 3.2, -5.5], 1.4, -60, 5),
  BT('F-117: sirip dari atas', HK.f117, [0, 3.2, -5.5], 1.8, 160, 45),
  BT('U-2: sirip', HK.u2, [0, 2.8, -8], 1.9, 85, 5),
  BT('Tanker: sirip', HK.tanker, [0, 7.5, -16], 3, 80, 5),
  BT('Pesawat penumpang: sirip', HK.pnp, [0, 6, -12.5], 2.6, 80, 5),
  BT('Pesawat: sirip', HK.pes, [0, .8, -3.8], 1.6, 80, 8),
  BT('Heli: sirip', HK.heli, [0, 2.8, -6.7], 1.8, 85, 5),
]);
