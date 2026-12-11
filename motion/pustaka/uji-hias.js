/* ============ [uji] HIAS FORMA — tulisan & cetakan di perabot + papan permainan (motion/kit/forma.js FORMA_HIAS) ============
   GLB_UJI=motion/pustaka/glb-hias.txt UJI_JS=motion/pustaka/uji-hias.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fh = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .1, halus: 14}, o));
const HB = {
  papan: fh('papan-permainan', {s: 2.2, benih: 87, kotor: 0}),
  buku: fh('perabot-lemari-buku', {benih: 305}),
  jam: fh('perabot-jam-dinding', {pos: [0, 1, 0], s: 2, benih: 309}),
  telepon: fh('perabot-telepon', {s: 3, benih: 310}),
  tik: fh('perabot-mesin-tik', {s: 2.5, benih: 311}),
  peta: fh('perabot-peta-dinding', {pos: [0, 1, 0], benih: 312}),
  kapur: fh('perabot-papan-tulis', {benih: 313}),
  arsip: fh('perabot-arsip', {benih: 314}),
  radio: fh('perabot-radio', {s: 2, benih: 315}),
  meja: fh('perabot-meja-kantor', {benih: 316}),
  karpet: fh('perabot-karpet', {benih: 317}),
  peti: fh('barang-peti', {benih: 318}), amunisi: fh('barang-amunisi', {s: 2, benih: 319}), kardus: fh('barang-kardus', {benih: 320}), drum: fh('barang-drum', {benih: 321}),
  kaset: fh('kaset', {s: 6, benih: 82, kotor: 0}), pita: fh('pemutar-pita', {s: 2.5, benih: 81}), map: fh('map-rahasia', {s: 3, benih: 322}),
  lampu: fh('perabot-lampu-meja', {s: 2, benih: 323}), kursi: fh('perabot-kursi', {benih: 324}), sofa: fh('perabot-sofa', {benih: 325})
};
const SEMUA_HB = Object.values(HB);
const BH = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_HB, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 20) * DEG, e = (o.el ?? 15) * DEG, fh2 = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh2 / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    if (o.kamTetap) { b.kam = o.kamTetap[0]; b.lihat = o.kamTetap[1]; }
    b.bay = [c.x, c.y, c.z, Math.max(4, r * 1.3), Math.max(30, r * 4)]; };
  return b; };
ujiPasang([
  BH('Telepon putar baru', HB.telepon, {az: 15, el: 45, k: .75}),
  BH('Radio nisan + skala', HB.radio, {az: 15, el: 10, k: .75}),
  BH('Mesin tik baru', HB.tik, {az: 10, el: 38, k: .75}),
  BH('Karpet Persia', HB.karpet, {az: 0, el: 55, k: .7}),
  BH('Peti + kardus + drum + amunisi', HB.peti, {az: 15, el: 15, k: .8}),
  BH('Kardus', HB.kardus, {az: 15, el: 15, k: .8}),
  BH('Drum', HB.drum, {az: 10, el: 10, k: .8}),
  BH('Amunisi .303', HB.amunisi, {az: 15, el: 15, k: .8}),
  BH('Kaset', HB.kaset, {az: 0, el: 70, k: .8}),
  BH('Pemutar pita VU', HB.pita, {az: 5, el: 50, k: .6}),
  BH('Map rahasia', HB.map, {az: 0, el: 70, k: .8}),
  BH('Lampu bankir + kursi + sofa', HB.lampu, {az: 25, el: 15, k: .8}),
  BH('Kursi', HB.kursi, {az: 30, el: 15, k: .8}),
  BH('Sofa chesterfield', HB.sofa, {az: 25, el: 15, k: .8}),
]);
