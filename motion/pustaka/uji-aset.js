/* ============ [uji] PUSTAKA ASET FORMA — batch 1 (kapal kargo, kapal selam, tank, truk, pesawat) ============
   Badan statis Forma (tools/forma/kit-militer.mjs) + dandanan seri (motion/kit/forma.js), di studio + cahaya + efek layar 002.
   GLB_UJI=motion/pustaka/glb-uji.txt UJI_JS=motion/pustaka/uji-aset.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
/* contoh cat dazzle (untuk 020): bidang bersudut hitam/putih/biru-abu, generik */
const texDazzle = (() => { const c = kanvas(1024, 512), x = c.getContext('2d'), r = rng(1917); x.fillStyle = '#d9dad5'; x.fillRect(0, 0, 1024, 512);
  const W = ['#1c1f22', '#5d6f80', '#f2f1ea', '#2f3a44', '#9aa7b0'];
  for (let k = 0; k < 26; k++) { x.fillStyle = W[k % W.length]; x.beginPath(); const x0 = r() * 1024, a = (r() - .5) * 1.6, w = 30 + r() * 110;
    x.moveTo(x0, -20); x.lineTo(x0 + w, -20); x.lineTo(x0 + w + Math.tan(a) * 560, 540); x.lineTo(x0 + Math.tan(a) * 560, 540); x.fill(); }
  const t = tekstur(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const POROS_TANK = {kubah: [0, 2.0, .2], laras: [0, 2.38, 1.66]};   // = TANK_POROS di tools/forma/kit-militer.mjs
const PU = {
  truk: formaAktor('truk', {induk: STUDIO, benih: 3, kotor: .9, halus: 14}),
  tank: formaAktor('tank', {induk: STUDIO, benih: 4, kotor: .8, halus: 14, poros: POROS_TANK, anak: {laras: 'kubah'}}),
  pesawat: formaAktor('pesawat', {induk: STUDIO, pos: [0, 2.2, 0], benih: 5, kotor: 0, halus: 14}),
  kapal: formaAktor('kapal-kargo', {induk: STUDIO, s: .1, kotor: 9, benih: 6, halus: 14}),
  dazzle: formaAktor('kapal-kargo', {induk: STUDIO, s: .1, kotor: 9, benih: 7, halus: 14, tex: {paint: {map: texDazzle, skala: 60}}}),
  selam: formaAktor('kapal-selam', {induk: STUDIO, s: .2, kotor: 4, benih: 8, halus: 14})
};
const L_TRUK = ujiPindah(TRUK, STUDIO);
const SEMUA_PU = Object.values(PU).concat([L_TRUK]);
/* bingkai otomatis: kamera ¾ dari arah az/el, jarak dari bola pembatas objek (k = pengali), titik lihat = pusat + geser */
const BP = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_PU, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    b.bay = [c.x, c.y, c.z, Math.max(4, r * 1.3), Math.max(30, r * 4)]; };
  return b; };
const putarTank = k => { const P = PU.tank.userData.parts; if (P.kubah) P.kubah.rotation.y = -.55 * k; if (P.laras) P.laras.rotation.x = -.12 * k; };
ujiPasang([
  BP('Truk — SEBELUM (truk pengeras suara 002, kode)', L_TRUK, {az: 40}),
  BP('Truk militer 6×6 — BARU (Forma) ¾', PU.truk, {az: 40}),
  BP('Truk militer — detail kap & roda', PU.truk, {az: 32, el: 12, k: .5, geser: [0, -.3, 1.8], fov: 34}),
  BP('Tank medium generik — BARU (Forma) ¾', PU.tank, {az: 40, siap: () => putarTank(0)}),
  BP('Tank — kubah diputar, laras naik (part)', PU.tank, {az: 60, el: 16, siap: () => putarTank(1)}),
  BP('Tank — detail roda & rantai', PU.tank, {az: 72, el: 10, k: .5, geser: [0, -.6, .8], fov: 34, siap: () => putarTank(0)}),
  BP('Pesawat baling-baling PD2 — BARU ¾', PU.pesawat, {az: 35, el: 18, siap: t => { PU.pesawat.userData.parts.prop && (PU.pesawat.userData.parts.prop.rotation.z = t * 2); }}),
  BP('Pesawat — kanopi & hidung', PU.pesawat, {az: 30, el: 14, k: .45, geser: [0, .2, 1.8], fov: 34}),
  BP('Kapal kargo baja (studio 1:10) ¾', PU.kapal, {az: 35, el: 14}),
  BP('Kapal kargo — anjungan & cerobong', PU.kapal, {az: 55, el: 18, k: .3, geser: [0, .8, 0], fov: 34}),
  BP('Kapal kargo — cat dazzle (contoh 020)', PU.dazzle, {az: 62, el: 8}),
  BP('Kapal selam diesel (studio 1:5) ¾', PU.selam, {az: 40, el: 14}),
  BP('Kapal selam — menara & meriam geladak', PU.selam, {az: 50, el: 14, k: .3, geser: [0, .6, .9], fov: 34})
]);
