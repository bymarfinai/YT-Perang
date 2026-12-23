/* ============ [uji] BENDA KECIL 029–038 — tools/forma/kit-benda2.mjs ============
   GLB_UJI=motion/pustaka/glb-benda2.txt UJI_JS=motion/pustaka/uji-benda2.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fb_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .25, halus: 30}, o));
const MG = new THREE.Group(); STUDIO.add(MG);
const BD = { m1: fb_('barang-medali-salib-hitam', {benih: 601, induk: MG}), m2: fb_('barang-medali-salib-perak', {benih: 602, induk: MG}), tts: fb_('barang-lembar-tts', {benih: 603, s: 4}),
  tag: fb_('barang-tagihan', {benih: 604, s: 3.5}), jer: fb_('barang-jeriken', {benih: 605}), kor: fb_('barang-korek-api', {benih: 606, s: 12}), tiang: fb_('tiang-bendera', {benih: 607, s: .3}),
  sayap: fb_('barang-rangka-sayap', {benih: 608}), anjing: fb_('anjing-jaga', {benih: 609}) };
BD.m1.position.x = -.03; BD.m2.position.x = .03; MG.scale.setScalar(12); BD.sayap.position.x = 2.5;
const SEMUA_BD = [MG, BD.tts, BD.tag, BD.jer, BD.kor, BD.tiang, BD.sayap, BD.anjing];
const BU = (ket, obj, kam, lihat, o = {}) => ({ket, set: 'studio', pal: 'pagi', tampil: [obj], semua: SEMUA_BD, kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], o.bayR || 4, 40], siap: t => { obj.rotation.y = (o.putar || 0) * DEG;
    const P = BD.anjing.userData.parts || {}; if (P.kepala) P.kepala.rotation.y = (o.toleh || 0) * DEG; }});
ujiPasang([
  BU('Medali salib hitam + salib perak (031, skala uji 12) — polos tanpa lambang', MG, [-.5, 3.4, -1.2], [0, 0, .35], {putar: 180}),
  BU('Medali dekat miring — tepi perak, pita, gelang', MG, [-1.6, 1.3, -1.6], [0, .02, .3], {putar: 180}),
  BU('Lembar TTS 15 × 15 + pensil (032, skala uji 4)', BD.tts, [-.4, 3.0, -1.4], [0, 0, 0], {putar: 180}),
  BU('Tagihan di map kulit + pena + tinta (035, skala uji 3,5)', BD.tag, [-.4, 3.2, -1.6], [0, 0, 0], {putar: 180}),
  BU('Jeriken 20 liter (029), ukuran asli', BD.jer, [-1.0, .75, -1.5], [0, .24, 0], {putar: 200, bayR: 2}),
  BU('Kotak korek api, laci terbuka (029, skala uji 12)', BD.kor, [-1.3, 1.5, -1.9], [0, .1, .1], {putar: 200}),
  BU('Tiang bendera 12 m + bendera merah polos (035, skala uji 0,3)', BD.tiang, [-5, 2.6, -7.5], [.4, 2.2, 0], {putar: 180, fov: 44, bayR: 6}),
  BU('Rangka sayap kayu 5 m di kuda-kuda (036), ukuran asli', BD.sayap, [-8, 4, -11], [0, .7, 0], {putar: 180, fov: 44, bayR: 7}),
  BU('Rangka sayap dekat — rusuk berlubang, spar, kawat silang, kain kotak-kotak', BD.sayap, [-3.4, 2.4, -3.8], [.4, .9, 0], {putar: 180, fov: 44, bayR: 7}),
  BU('Anjing jaga (038), ukuran asli — samping', BD.anjing, [-3.4, .7, 0], [0, .45, 0], {putar: 180, bayR: 2}),
  BU('Anjing ¾ depan, kepala menoleh 25°', BD.anjing, [-1.9, 1.0, -2.4], [0, .45, 0], {putar: 180, toleh: 25, bayR: 2}),
  BU('Anjing ¾ belakang', BD.anjing, [-1.9, 1.1, -2.4], [0, .45, 0], {bayR: 2})
]);
