/* ============ [uji] ROKET (030, 038) — tools/forma/kit-roket.mjs ============
   GLB_UJI=motion/pustaka/glb-roket.txt UJI_JS=motion/pustaka/uji-roket.js motion/tools/uji-aset.sh 002-ghost-army forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const fr_ = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .35, halus: 30}, o));
const SG = new THREE.Group(); STUDIO.add(SG);
const RK = { v2: fr_('roket-v2', {benih: 401, s: .5}), sat: fr_('roket-saturnus', {benih: 402, s: .08}), kom: fr_('roket-komando', {benih: 403, s: .4}),
  silo: fr_('silo-roket', {benih: 404, induk: SG}), kom2: fr_('roket-komando', {benih: 405, induk: SG}), truk: fr_('truk-30', {benih: 406, s: .5}) };
RK.kom2.position.set(0, 1.2, 0); SG.scale.setScalar(.3); RK.truk.position.x = 2.2;
const SEMUA_RK = [RK.v2, RK.sat, RK.kom, SG, RK.truk];
const RU = (ket, obj, kam, lihat, o = {}) => ({ket, set: 'studio', pal: 'pagi', tampil: [obj].concat(o.plus || []), semua: SEMUA_RK, kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], o.bayR || 7, 40], siap: t => { obj.rotation.y = (o.putar || 0) * DEG;
    const P = RK.sat.userData.parts || {}; for (const id of ['tahap1', 'tahap2']) if (P[id]) P[id].position.y = (P[id].userData.y0 ?? (P[id].userData.y0 = P[id].position.y)) - (o.pisah || 0) * (id === 'tahap1' ? 2 : 1);
    const tt = (RK.silo.userData.parts || {}).tutup; if (tt) tt.position.z = (tt.userData.z0 ?? (tt.userData.z0 = tt.position.z)) - (o.buka || 0); }});
ujiPasang([
  RU('Roket V-2 generik 14 m di meja luncur (030, skala uji 0,5) + truk untuk skala', RK.v2, [-9, 3.5, -13], [.6, 3.6, 0], {plus: [RK.truk], fov: 44}),
  RU('V-2 dekat bawah — sirip, kemudi, nosel, meja luncur 4 kaki', RK.v2, [-3.6, 1.2, -4.6], [0, 1.3, 0], {fov: 44}),
  RU('V-2 hidung — corak uji hitam-putih, gelang, lubang servis', RK.v2, [-4.5, 7.5, -6], [0, 6.2, 0], {putar: 40}),
  RU('Roket bulan 3 tingkat 110 m (030, skala uji 0,08)', RK.sat, [-10, 4, -14], [0, 4.5, 0], {fov: 44}),
  RU('Roket bulan — 5 mesin, 4 sirip, selubung, rusuk tingkat 1', RK.sat, [-2.6, .5, -3.4], [0, .9, 0], {fov: 44}),
  RU('Roket bulan — kapsul, modul servis, menara penyelamat', RK.sat, [-2.6, 8.6, -3.6], [0, 8.1, 0], {fov: 40}),
  RU('Roket bulan — tingkat dipisah (part tahap1/tahap2 digeser)', RK.sat, [-10, 4, -14], [0, 4.2, 0], {pisah: 8, fov: 46}),
  RU('Roket komando 21 m (038, skala uji 0,4)', RK.kom, [-9, 4, -13], [0, 4.4, 0], {fov: 44}),
  RU('Roket komando — hidung berantena, kisi antartingkat', RK.kom, [-3.4, 7.8, -4.4], [0, 7.2, 0], {fov: 40}),
  RU('Silo potongan 27 m + roket komando di dalam (038, skala uji 0,3), tutup tertutup', SG, [-9, 5, -14], [0, 4.4, 0], {putar: 180, fov: 46}),
  RU('Silo — tutup digeser terbuka, lantai servis, tangga', SG, [-5, 9.5, -8], [0, 6.5, 0], {putar: 180, buka: 6, fov: 46}),
  RU('Silo dasar — dudukan, nosel, pipa', SG, [-2.4, 1.3, -4], [0, 1.0, 0], {putar: 180, fov: 44})
]);
