/* ============ [uji] BIOSKOP RIALTO (ep 024) — tools/forma/kit-teater.mjs, hias + lampu di motion/kit/forma.js ============
   Desain depan dari draf GPT (branch chatgpt/eps024-h101-qa), ditambah loket, cornice + dentil, samping, panggung belakang, atap.
   Cahaya + efek layar 002 (efek tidak diubah).
   GLB_UJI=motion/pustaka/glb-teater.txt UJI_JS=motion/pustaka/uji-teater.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fs_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .5, halus: 30}, o));
const BD = { rialto: fs_('bioskop-rialto', {benih: 24, nyala: .6}), toko: fs_('fasad-toko', {benih: 24, nyala: .4}) };
const SEMUA_BD = Object.values(BD);
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_BD, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { bioskopNyala(BD.rialto, o.lampu ?? 0); if (siap0) siap0(t); obj.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    if (o.kamTetap) { b.kam = o.kamTetap[0]; b.lihat = o.kamTetap[1]; b.bay = [b.lihat[0], 0, b.lihat[2], 12, 60]; return; }
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    b.bay = [c.x, c.y, c.z, Math.max(4, r * 1.3), Math.max(30, r * 4)]; };
  return b; };
const RB = BD.rialto;
ujiPasang([
  BU('Bioskop Rialto (024) — depan siang: marquee, RIALTO, pilaster, oculus, cornice + dentil', RB, {az: 0, el: 6, k: .42, geser: [0, -1, 6]}),
  BU('Rialto ¾ — loket karcis di bawah kanopi, tangga darurat di sisi kanan', RB, {az: 40, el: 14, k: .46, geser: [0, -1, 4]}),
  BU('Marquee dekat — reader board, panel kipas, huruf saluran berlampu', RB, {kamTetap: [[3.2, 3.0, 25], [0, 4.7, 16.4]], fov: 44}),
  BU('Loket karcis — kaca 3 sisi, kubah kuningan, celah loket', RB, {kamTetap: [[2.4, 1.7, 19.2], [0, 1.6, 14.1]], fov: 44}),
  BU('Senja, lampu marquee menyala', RB, {az: 24, el: 8, k: .46, geser: [0, -1, 5], pal: 'senja', lampu: 1}),
  BU('Blackout Feb 1942 — lampu marquee padam', RB, {az: 24, el: 8, k: .46, geser: [0, -1, 5], pal: 'senja', lampu: 0}),
  BU('Sisi kanan — pintu darurat + kanopi, jendela tinggi, kisi ventilasi, tangga darurat', RB, {kamTetap: [[25, 5.5, 15], [10, 4.2, 4.5]], fov: 46}),
  BU('Belakang — panggung menjulang, pintu bongkar muat, tangga atap', RB, {az: 205, el: 16, k: .5}),
  BU('Atap — skylight, palka, kisi ventilasi, lis aspal', RB, {az: 30, el: 55, k: .62}),
  BU('Pembanding pustaka: fasad-toko', BD.toko, {az: 35, el: 16, k: .7})
]);
