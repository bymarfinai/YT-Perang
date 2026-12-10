/* ============ [uji] PUSTAKA ASET FORMA — P3 laut (kapal patroli, kapal tambang + capit, torpedo, periskop, kapal es + prototipe, derek, roro) ============
   Badan statis Forma (tools/forma/kit-laut.mjs) + dandanan seri (motion/kit/forma.js), di studio + cahaya + efek layar 002.
   Kapal ditaruh utuh di lantai studio (lunas di lantai) supaya lambung bawah ikut diperiksa; di adegan, turunkan sejauh sarat (lihat kit).
   GLB_UJI=motion/pustaka/glb-laut.txt UJI_JS=motion/pustaka/uji-laut.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
/* poros engine (x, y atas, z depan) = Forma (x, z, -y); sama dengan CAPIT_POROS / DEREK_POROS / RORO_POROS di tools/forma/kit-laut.mjs */
const POROS_CAPIT = Object.fromEntries([-21, -10.5, 0, 10.5, 21].flatMap((y, i) => [['jaril' + (i + 1), [-5, 15.5, -y]], ['jarir' + (i + 1), [5, 15.5, -y]]]));
const LT = {
  patroli: formaAktor('kapal-patroli', {induk: STUDIO, s: .9, benih: 21, kotor: .35, halus: 14}),
  tambang: formaAktor('kapal-tambang', {induk: STUDIO, s: .07, benih: 22, kotor: 0, halus: 14}),
  capit: formaAktor('capit', {induk: STUDIO, s: .22, benih: 23, kotor: .2, halus: 14, poros: POROS_CAPIT}),
  torpedo: formaAktor('torpedo', {induk: STUDIO, s: 1.6, benih: 24, kotor: 0, halus: 14}),
  periskop: formaAktor('periskop', {induk: STUDIO, s: 1.2, benih: 25, kotor: 0, halus: 14}),
  es: formaAktor('kapal-es', {induk: STUDIO, s: .022, benih: 26, kotor: 0, halus: 14}),
  proto: formaAktor('prototipe-es', {induk: STUDIO, s: .55, benih: 27, kotor: .4, halus: 14}),
  derek: formaAktor('derek-pelabuhan', {induk: STUDIO, s: .16, benih: 28, kotor: .3, halus: 14, poros: {bum: [0, 45, 15]}}),
  roro: formaAktor('kapal-roro', {induk: STUDIO, s: .065, benih: 29, kotor: 0, halus: 14, poros: {ramp: [7.5, 12, -100.4]}})
};
const SEMUA_LT = Object.values(LT);
const pp = (o, id) => o.userData.parts[id];
/* bingkai otomatis: kamera ¾ dari arah az/el, jarak dari bola pembatas objek (k = pengali), titik lihat = pusat + geser */
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_LT, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    const rb = r * Math.min(1.3, (o.k ?? .78) * 1.8);   // bidikan dekat: area bayangan dipersempit → tepi tidak bergerigi
    b.bay = [c.x, c.y, c.z, Math.max(4, rb), Math.max(30, r * 4)]; };
  return b; };
const capit = k => { for (let i = 1; i <= 5; i++) { const l = pp(LT.capit, 'jaril' + i), r = pp(LT.capit, 'jarir' + i); if (l) l.rotation.z = -.55 * k; if (r) r.rotation.z = .55 * k; } };
const ramp = k => { const r = pp(LT.roro, 'ramp'); if (r) r.rotation.x = -1.3 * k; };
const meriam = a => { const m = pp(LT.patroli, 'meriam'); if (m) m.rotation.y = a; };
ujiPasang([
  BU('Kapal patroli sungai ¾ (004)', LT.patroli, {az: 40, el: 18, siap: () => meriam(0)}),
  BU('Patroli — rumah kemudi, 4 corong pengeras suara, kanopi, radar', LT.patroli, {az: 120, el: 22, k: .5, geser: [0, .6, .6], fov: 34}),
  BU('Patroli — bak senapan kembar haluan, rel gosok, pelampung', LT.patroli, {az: 20, el: 14, k: .45, geser: [0, .2, 2.2], fov: 34, siap: () => meriam(.5)}),
  BU('Kapal tambang laut dalam ¾ (005)', LT.tambang, {az: 40, el: 20}),
  BU('Tambang — menara bor kisi, gimbal, kaki dok, rak pipa', LT.tambang, {az: 60, el: 22, k: .38, geser: [0, 1.5, -.5], fov: 34}),
  BU('Tambang — bangunan haluan berjendela + anjungan bersayap', LT.tambang, {az: 25, el: 12, k: .3, geser: [0, .6, 4.6], fov: 34}),
  BU('Tambang — buritan: 2 cerobong, helipad, 4 sekoci', LT.tambang, {az: 150, el: 24, k: .3, geser: [0, .8, -5.4], fov: 34}),
  BU('Capit raksasa — lengan menggenggam (005)', LT.capit, {az: 30, el: 16, siap: () => capit(0)}),
  BU('Capit — lengan terbuka, silinder hidrolik, soket pipa', LT.capit, {az: 12, el: 8, k: .7, siap: () => capit(1)}),
  BU('Torpedo PD I ¾ (020)', LT.torpedo, {az: 55, el: 24, k: 1.05}),
  BU('Torpedo — 2 baling-baling kontra, sirip, kemudi, bingkai', LT.torpedo, {az: 140, el: 16, k: .35, geser: [0, 0, -3.6], fov: 34}),
  BU('Periskop — okuler, 2 gagang lipat, cincin, penyekat berbaut', LT.periskop, {az: 200, el: 12, k: .28, geser: [0, -2.3, 0], fov: 34}),
  BU('Kapal induk es raksasa ¾ (018)', LT.es, {az: 40, el: 18}),
  BU('Kapal es — garis blok, nasel motor, meriam, pulau', LT.es, {az: 75, el: 10, k: .3, geser: [0, .2, -1.2], fov: 34}),
  BU('Prototipe kapal es di danau ¾ (018)', LT.proto, {az: 35, el: 20}),
  BU('Prototipe — papan dinding, pipa pendingin, kipas, tangga', LT.proto, {az: 230, el: 14, k: .6, fov: 34}),
  BU('Derek peti kemas pelabuhan ¾ (016)', LT.derek, {az: 50, el: 14}),
  BU('Derek — troli + kabin operator, spreader, rumah mesin', LT.derek, {az: 70, el: 10, k: .4, geser: [0, 2.4, 3.6], fov: 34}),
  BU('Kapal pengangkut mobil ¾ (016)', LT.roro, {az: 40, el: 16, siap: () => ramp(0)}),
  BU('Roro — ramp buritan diturunkan, sekoci jatuh bebas', LT.roro, {az: 150, el: 16, k: .4, geser: [0, 0, -5], fov: 34, siap: () => ramp(1)}),
  BU('Roro — anjungan 22 jendela, jendela bulat, kisi ventilasi', LT.roro, {az: 30, el: 10, k: .32, geser: [0, 1, 4.2], fov: 34, siap: () => ramp(0)}),
]);
