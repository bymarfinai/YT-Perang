/* ============ [uji] PUSTAKA ASET FORMA — P4 darat (pikap & van 60-an, truk 1930-an + senapan mesin, tangki BBM, gudang radar, pagar perbatasan) ============
   Badan statis Forma (tools/forma/kit-darat.mjs) + dandanan seri (motion/kit/forma.js), di studio + cahaya + efek layar 002.
   GLB_UJI=motion/pustaka/glb-darat.txt UJI_JS=motion/pustaka/uji-darat.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
/* poros engine (x, y atas, z depan) = Forma (x, z, -y); sama dengan PIKAP_POROS / TRUK30_POROS / SENAPAN_POROS di tools/forma/kit-darat.mjs */
const DR = {
  pikap: formaAktor('pikap', {induk: STUDIO, benih: 31, kotor: .35, halus: 38, poros: {bak: [0, .76, -2.64]}}),
  van: formaAktor('van', {induk: STUDIO, benih: 32, kotor: .35, halus: 38}),
  truk: formaAktor('truk-30', {induk: STUDIO, benih: 33, kotor: .6, halus: 14, poros: {bak: [0, 1.12, -2.75]}}),
  senapanTruk: formaAktor('senapan-mesin', {induk: STUDIO, pos: [0, 2.02, -1.3], benih: 34, kotor: 0, halus: 14, poros: {ayun: [0, 0, 0]}}),
  senapan: formaAktor('senapan-mesin', {induk: STUDIO, pos: [0, .3, 0], s: 2.2, benih: 35, kotor: 0, halus: 14, poros: {ayun: [0, 0, 0]}}),
  tangki: formaAktor('tangki-bbm', {induk: STUDIO, s: .9, benih: 36, kotor: .5, halus: 14}),
  gudang: formaAktor('gudang-radar', {induk: STUDIO, s: .35, benih: 37, kotor: .6, halus: 14}),
  pagar: formaAktor('pagar-perbatasan', {induk: STUDIO, s: .55, benih: 38, kotor: .3, halus: 14})
};
const SEMUA_DR = Object.values(DR);
const pp = (o, id) => o.userData.parts[id];
/* bingkai otomatis: kamera ¾ dari arah az/el, jarak dari bola pembatas objek (k = pengali), titik lihat = pusat + geser */
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_DR, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    const rb = r * Math.min(1.3, (o.k ?? .78) * 1.8);   // bidikan dekat: area bayangan dipersempit → tepi tidak bergerigi
    b.bay = [c.x, c.y, c.z, Math.max(4, rb), Math.max(30, r * 4)]; };
  return b; };
const bak = (o, k) => { const b = pp(o, 'bak'); if (b) b.rotation.x = -1.5 * k; };
const bidik = (o, yaw, el) => { const a = pp(o, 'ayun'); if (a) { a.rotation.order = 'YXZ'; a.rotation.y = yaw; a.rotation.x = -el; } };
const piring = a => { const p = pp(DR.gudang, 'antena'); if (p) p.rotation.y = a; };
const GRUP_TRUK = [DR.truk, DR.senapanTruk];
ujiPasang([
  BU('Pikap generik awal 60-an ¾ (016)', DR.pikap, {az: 40, el: 16, siap: () => bak(DR.pikap, 0)}),
  BU('Pikap — gril krom 5 bilah, 4 lampu bulat, bemper', DR.pikap, {az: 18, el: 8, k: .42, geser: [0, -.2, 1.9], fov: 34, siap: () => bak(DR.pikap, 0)}),
  BU('Pikap — bak 6 lis lantai, pintu bak dibuka', DR.pikap, {az: 150, el: 30, k: .55, geser: [0, 0, -1.4], fov: 34, siap: () => bak(DR.pikap, 1)}),
  BU('Mobil boks (van panel) 60-an ¾ (016)', DR.van, {az: 40, el: 14}),
  BU('Van — pintu kargo ganda 3 engsel, lis karet, talang', DR.van, {az: 95, el: 8, k: .55, fov: 34}),
  BU('Van — kaca depan terbelah, lampu bulat, celah ventilasi', DR.van, {az: 15, el: 6, k: .45, geser: [0, 0, 1.4], fov: 34}),
  BU('Truk ringan 1930-an + senapan mesin ¾ (006)', DR.truk, {az: 40, el: 16, tampil: GRUP_TRUK, siap: () => { bak(DR.truk, 0); bidik(DR.senapanTruk, .5, .15); }}),
  BU('Truk — radiator 14 kisi, lampu ember, spakbor, roda jari', DR.truk, {az: 25, el: 8, k: .42, geser: [0, -.2, 2.0], fov: 34, tampil: GRUP_TRUK}),
  BU('Truk — bak kayu bertiang, papan belakang turun, senapan di tiang', DR.truk, {az: 145, el: 32, k: .55, geser: [0, .3, -1.2], fov: 34, tampil: GRUP_TRUK, siap: () => { bak(DR.truk, 1); bidik(DR.senapanTruk, -2.6, .2); }}),
  BU('Senapan mesin — selubung 12 rusuk, magasin piring, popor kayu', DR.senapan, {az: 60, el: 20, k: .7, fov: 34, siap: () => bidik(DR.senapan, 0, .1)}),
  BU('Tangki BBM pangkalan ¾ (010)', DR.tangki, {az: 40, el: 18}),
  BU('Tangki — tangga melingkar, katup roda, sambungan pelat', DR.tangki, {az: 100, el: 10, k: .5, geser: [0, -1.2, 0], fov: 34}),
  BU('Gudang stasiun radar berkubah ¾ (022)', DR.gudang, {az: 40, el: 20, siap: () => piring(.6)}),
  BU('Gudang — kubah radar, menara antena kisi, piringan', DR.gudang, {az: 150, el: 22, k: .42, geser: [-1.2, 1.4, 2.0], fov: 34, siap: () => piring(2.4)}),
  BU('Gudang — pintu gulung, dok muat, jendela tinggi', DR.gudang, {az: 75, el: 8, k: .45, geser: [1.2, -.6, .4], fov: 34}),
  BU('Pagar perbatasan kawat berduri ¾ (022)', DR.pagar, {az: 55, el: 14}),
  BU('Pagar — tiang beton berlengan, kawat berduri, gulungan spiral', DR.pagar, {az: 70, el: 10, k: .3, geser: [0, .1, -1.4], fov: 34}),
]);
