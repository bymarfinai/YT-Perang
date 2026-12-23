/* ============ [uji] ARMADA (033–037) — tools/forma/kit-armada.mjs ============
   GLB_UJI=motion/pustaka/glb-armada.txt UJI_JS=motion/pustaka/uji-armada.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fa_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .35, halus: 30}, o));
const JG = new THREE.Group(); STUDIO.add(JG);
const AR = { kapal: fa_('kapal-perang-1896', {benih: 501, s: .1}), selam: fa_('kapal-selam-whiskey', {benih: 502, s: .08}),
  jet: fa_('jet-ekor-t', {benih: 503, induk: JG}), tangga: fa_('tangga-pesawat', {benih: 504, induk: JG}), tangga1: fa_('tangga-pesawat', {benih: 505}), motor: fa_('motor-mini', {benih: 506}) };
AR.tangga.position.set(-4.35, 0, 13.9); AR.tangga.rotation.y = 90 * DEG; JG.scale.setScalar(.18);
const SEMUA_AR = [AR.kapal, AR.selam, JG, AR.tangga1, AR.motor];
const AU = (ket, obj, kam, lihat, o = {}) => ({ket, set: 'studio', pal: 'pagi', tampil: [obj], semua: SEMUA_AR, kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], o.bayR || 8, 40], siap: t => { obj.rotation.y = (o.putar || 0) * DEG;
    const P = AR.kapal.userData.parts || {}; if (P.meriam1) P.meriam1.rotation.y = (o.meriam || 0) * DEG; if (P.meriam2) P.meriam2.rotation.y = -(o.meriam || 0) * DEG;
    const Q = AR.motor.userData.parts || {}; if (Q.setang) Q.setang.rotation.y = (o.setang || 0) * DEG; }});
ujiPasang([
  AU('Kapal perang uap 1896 (035, skala uji 0,1) ¾ haluan', AR.kapal, [-11, 4.5, -15], [0, 1.6, 0], {putar: 180, fov: 44}),
  AU('Kapal perang samping — 2 cerobong, 2 tiang, meriam samping, jendela bulat', AR.kapal, [-24, 2.2, 0], [0, 1.8, 0], {putar: 180, fov: 40}),
  AU('Kapal perang — anjungan, meriam haluan diputar 40°', AR.kapal, [-4.6, 3.2, -6.4], [0, 1.3, -2.4], {putar: 180, meriam: 40, fov: 44}),
  AU('Kapal perang ¾ buritan dari atas — geladak sekoci, galeri buritan', AR.kapal, [-10, 8, -14], [0, 1.0, 0], {fov: 44}),
  AU('Kapal perang tengah dekat — cerobong, ventilator, sekoci, meriam samping', AR.kapal, [-5, 2.6, -1.5], [0, 1.3, .2], {putar: 180, fov: 44}),
  AU('Kapal selam diesel 50-an (034, skala uji 0,08) ¾ haluan', AR.selam, [-9, 3.4, -12], [0, .5, 0], {putar: 180, fov: 44}),
  AU('Kapal selam samping — layar, lubang limber, sirip, 2 baling', AR.selam, [-16, .9, 0], [0, .5, 0], {putar: 180, fov: 44}),
  AU('Kapal selam buritan dekat — layar, tiang, kemudi, 2 baling', AR.selam, [-3.4, 1.5, -5.6], [0, .5, -1.6], {fov: 44}),
  AU('Jet penumpang ekor-T 36 m (037, skala uji 0,18) + tangga di pintu depan', JG, [-9.5, 3.4, -12.5], [0, .8, 0], {putar: 180, fov: 44}),
  AU('Jet ¾ belakang — ekor T, 2 mesin, roda', JG, [-9.5, 3, -12.5], [0, .8, 0], {fov: 44}),
  AU('Tangga penumpang beroda (037), ukuran asli', AR.tangga1, [-10, 3.4, -13], [0, 1.2, 0], {putar: 140, fov: 40, bayR: 5}),
  AU('Motor mini 1,3 m (033/034), setang dibelok 20°', AR.motor, [-2.7, 1.1, -3.3], [0, .4, 0], {putar: 130, setang: 20, fov: 40, bayR: 2})
]);
