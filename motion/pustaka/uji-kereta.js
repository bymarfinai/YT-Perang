/* ============ [uji] KENDARAAN LAMA (027) + MENARA PEMANCAR (026) — tools/forma/kit-kereta.mjs, lokoJalan di motion/kit/forma.js ============
   GLB_UJI=motion/pustaka/glb-kereta.txt UJI_JS=motion/pustaka/uji-kereta.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fk_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .4, halus: 30}, o));
const KA = new THREE.Group(); STUDIO.add(KA);
const KD = { sedan: fk_('sedan-30', {benih: 301}), loko: fk_('lokomotif-uap', Object.assign({benih: 302, induk: KA}, LOKO_OPSI)), tender: fk_('tender-uap', {benih: 303, induk: KA}),
  derek: fk_('derek-gantri', {benih: 304, s: .3}), menara: fk_('menara-pemancar', {benih: 305, s: .16}), truk: fk_('truk-30', {benih: 306}) };
KD.tender.position.z = -9.5; KA.scale.setScalar(.5); KD.truk.position.x = 2.6;
const SEMUA_KD = [KD.sedan, KA, KD.derek, KD.menara, KD.truk];
const KU = (ket, obj, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [obj].concat(o.plus || []), semua: SEMUA_KD, kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], o.bayR || 6, 40], siap: t => { obj.rotation.y = o.putar ? o.putar * DEG : 0; lokoJalan(KD.loko, (o.roda || 0) * DEG);
    const tr = (KD.derek.userData.parts || {}).troli; if (tr) tr.position.x = (tr.userData.x0 ?? (tr.userData.x0 = tr.position.x)) + (o.troli || 0); }});
ujiPasang([
  KU('Sedan 1930-an (027) ¾ depan — radiator krom, kap berlouver, spakbor mengalir, roda jari', KD.sedan, [-5.4, 2.5, -7.8], [0, .8, 0], {putar: 180}),
  KU('Sedan samping — proporsi: sumbu roda 2,9 m, papan injak, 2 pintu per sisi', KD.sedan, [-11, 1.2, 0], [0, .85, 0], {putar: 180, fov: 40}),
  KU('Sedan ¾ belakang — bagasi bersabuk, bemper 2 bilah, lampu belakang', KD.sedan, [-5.4, 2.4, -7.8], [0, .8, 0]),
  KU('Sedan ¾ rendah + truk-30 untuk skala', KD.sedan, [-6.5, .9, -9.5], [1.3, .9, 0], {putar: 180, plus: [KD.truk], fov: 44}),
  KU('Lokomotif uap + tender (027) ¾ depan (skala uji 0,5)', KA, [-6.5, 2.8, -10.5], [0, 1.0, .6], {putar: 180, bayR: 9}),
  KU('Lokomotif samping — roda penggerak Ø 1,8 m, batang kopel + penggerak, silinder', KA, [-4.6, 1.0, .3], [0, .8, .3], {putar: 180, bayR: 9, fov: 44}),
  KU('Roda diputar 90° — pin, kopel, kepala silang ikut bergerak', KA, [-4.6, 1.0, .3], [0, .8, .3], {putar: 180, roda: 90, bayR: 9, fov: 44}),
  KU('Kabin + tender dari belakang — bak batu bara, tangga, lubang air', KA, [-4.2, 3.0, -8.6], [0, 1.0, -3.6], {bayR: 9}),
  KU('Kotak asap dekat — pintu, cerobong, lampu, penyangga', KA, [-2.6, 1.6, -5.6], [0, 1.1, -2.7], {putar: 180, roda: 200, bayR: 9, fov: 44}),
  KU('Derek gantri rangka kisi (027, skala uji 0,3) — kaki A, 2 gelagar, troli + kait', KD.derek, [-4.6, 2.6, -6.4], [0, 1.6, 0], {bayR: 7}),
  KU('Derek — troli digeser 4 m, kabin operator, tangga', KD.derek, [-5.6, 1.4, -3.2], [-.6, 1.9, 0], {troli: 4, bayR: 7, fov: 44}),
  KU('Menara pemancar radio 28 m + rumah pemancar (026, skala uji 0,16)', KD.menara, [-4.4, 2.2, -6.4], [.3, 2.4, 0], {putar: 180, bayR: 7, fov: 46})
]);
