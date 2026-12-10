/* ============ [uji] PUSTAKA ASET FORMA — P2 udara (heli, jet siluman, jet intai, jet hitam, tanker, pesawat penumpang, bom luncur, ekranoplan) ============
   Badan statis Forma (tools/forma/kit-udara.mjs) + dandanan seri (motion/kit/forma.js), di studio + cahaya + efek layar 002.
   GLB_UJI=motion/pustaka/glb-udara.txt UJI_JS=motion/pustaka/uji-udara.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
/* pivot baling-baling = naf (3 bilah → tengah bbox tidak di naf); sama dengan PENUMPANG_POROS di tools/forma/kit-udara.mjs */
const POROS_PENUMPANG = Object.fromEntries([-11.2, -5.3, 5.3, 11.2].map((x, i) => ['prop' + (i + 1), [x, 2.1 + Math.abs(x) * Math.tan(5 * DEG) + .05, 5.85]]));
const UD = {
  heli: formaAktor('heli', {induk: STUDIO, benih: 11, kotor: .7, halus: 14}),
  siluman: formaAktor('jet-siluman', {induk: STUDIO, pos: [0, .95, 0], benih: 12, kotor: .2, halus: 1, poros: {pintul: [-.975, .3, -.3], pintur: [.975, .3, -.3]}}),
  intai: formaAktor('jet-intai', {induk: STUDIO, pos: [0, .15, 0], s: .55, benih: 13, kotor: 0, halus: 14}),
  hitam: formaAktor('jet-hitam', {induk: STUDIO, pos: [0, .68, 0], s: .45, benih: 14, kotor: .1, halus: 14}),
  tanker: formaAktor('jet-tanker', {induk: STUDIO, s: .3, benih: 15, kotor: .3, halus: 14, poros: {boom: [0, 2.9, -18.2]}}),
  penumpang: formaAktor('pesawat-penumpang', {induk: STUDIO, s: .38, benih: 16, kotor: .1, halus: 14, poros: POROS_PENUMPANG}),
  bom: formaAktor('bom-luncur', {induk: STUDIO, pos: [0, .3, 0], benih: 17, kotor: .4, halus: 14}),
  ekrano: formaAktor('ekranoplan', {induk: STUDIO, s: .13, benih: 18, kotor: .6, halus: 14})
};
const SEMUA_UD = Object.values(UD);
const pp = (o, id) => o.userData.parts[id];
/* bingkai otomatis: kamera ¾ dari arah az/el, jarak dari bola pembatas objek (k = pengali), titik lihat = pusat + geser */
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_UD, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    b.bay = [c.x, c.y, c.z, Math.max(4, r * 1.3), Math.max(30, r * 4)]; };
  return b; };
const rotor = (k, t) => { const a = pp(UD.heli, 'rotor'), e = pp(UD.heli, 'ekor'); if (a) a.rotation.y = k * (.4 + t * 1.1); if (e) e.rotation.x = k * t * 3; };
const pintu = k => { const l = pp(UD.siluman, 'pintul'), r = pp(UD.siluman, 'pintur'); if (l) l.rotation.z = -1.3 * k; if (r) r.rotation.z = 1.3 * k; };
const baling = t => { for (let i = 1; i <= 4; i++) { const p = pp(UD.penumpang, 'prop' + i); if (p) p.rotation.z = t * 2 + i; } };
ujiPasang([
  BU('Helikopter utilitas 60-an ¾ (004)', UD.heli, {az: 38, siap: t => rotor(1, 0)}),
  BU('Heli — kokpit, pintu geser, 6 corong pengeras suara', UD.heli, {az: 70, el: 10, k: .42, geser: [0, -.1, 2.4], fov: 34, siap: t => rotor(1, 0)}),
  BU('Heli — kepala rotor, louver mesin, ekor', UD.heli, {az: 140, el: 24, k: .45, geser: [0, 1.2, -1.2], fov: 34, siap: t => rotor(1, 0)}),
  BU('Jet siluman berpanel datar ¾, parkir (009)', UD.siluman, {az: 35, el: 20, siap: () => pintu(0)}),
  BU('Jet siluman — pintu bom terbuka, roda, pintu gerigi', UD.siluman, {az: 62, el: 4, k: .42, geser: [0, -.3, -1.0], fov: 36, siap: () => pintu(1)}),
  BU('Pesawat mata-mata sayap panjang ¾ (011)', UD.intai, {az: 32, el: 26}),
  BU('Pesawat mata-mata — kanopi, palka hidung, roda sepeda', UD.intai, {az: 50, el: 14, k: .32, geser: [0, 0, 2.6], fov: 34}),
  BU('Pesawat penumpang 4 baling-baling 50-an (011)', UD.penumpang, {az: 40, el: 16, siap: baling}),
  BU('Penumpang — kokpit, pintu, knalpot, karet de-icing', UD.penumpang, {az: 58, el: 10, k: .36, geser: [0, 0, 2.4], fov: 34, siap: baling}),
  BU('Jet hitam supersonik ¾ (017)', UD.hitam, {az: 36, el: 24}),
  BU('Jet hitam — kokpit tandem, sayap bergelombang, nosel', UD.hitam, {az: 150, el: 26, k: .42, geser: [0, 0, -1.2], fov: 34}),
  BU('Pesawat tanker 4 mesin + boom isi BBM (017)', UD.tanker, {az: 140, el: 18, siap: () => { const b = pp(UD.tanker, 'boom'); if (b) b.rotation.x = .12; }}),
  BU('Tanker — kipas mesin, roda bogie, pintu kargo', UD.tanker, {az: 35, el: 8, k: .36, geser: [0, -.2, 2.2], fov: 34}),
  BU('Bom luncur berhidung kaca ¾ (014)', UD.bom, {az: 30, el: 18}),
  BU('Bom luncur — 3 lensa, paku keling, palka berbaut', UD.bom, {az: 24, el: 10, k: .42, geser: [0, 0, .9], fov: 34}),
  BU('Ekranoplan raksasa (studio 1:8) ¾ (021)', UD.ekrano, {az: 36, el: 18}),
  BU('Ekranoplan — 8 mesin, kokpit, pagar geladak, palka', UD.ekrano, {az: 24, el: 20, k: .4, geser: [0, .6, 3.0], fov: 34})
]);
