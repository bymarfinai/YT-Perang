/* ============ [uji] SENAPAN BOLT-ACTION — tools/forma/kit-senapan.mjs ============
   GLB_UJI=motion/pustaka/glb-senapan.txt UJI_JS=motion/pustaka/uji-senapan.js motion/tools/uji-aset.sh 002-ghost-army forma
   Asal aset = pelatuk; diangkat 1 m supaya kelihatan seperti dipegang. Moncong ke +z engine, sisi kanan senapan = -x. */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const SNP = formaAktor('senapan-bolt', Object.assign({induk: STUDIO, pos: [0, 1, 0], kotor: .4, halus: 30, benih: 911}, ARTILERI_OPSI['senapan-bolt']));
const kokang = (sudut, tarik) => { const b = (SNP.userData.parts || {}).baut; if (!b) return; if (b.userData.z0 == null) b.userData.z0 = b.position.z; b.rotation.z = -sudut * DEG; b.position.z = b.userData.z0 - tarik; };
const GS = (ket, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [SNP], semua: [SNP], kam, lihat, fov: o.fov || 40,
  bay: [lihat[0], 0, lihat[2], 1.2, 8], siap: () => { SNP.rotation.set(o.tegak ? -Math.PI / 2 : 0, o.putar || 0, 0); kokang(o.sudut || 0, o.tarik || 0); }});
// tegak = moncong ke atas (badan 1,11 m muat di layar 9:16); pelatuk di y = 1, moncong y = 1,78, popor y = 0,67
ujiPasang([
  GS('Senapan bolt tegak — sisi kanan (1,11 m)', [-2.3, 1.25, .25], [0, 1.22, 0], {tegak: 1, fov: 34}),
  GS('Tegak — sisi kiri', [2.3, 1.25, .25], [0, 1.22, 0], {tegak: 1, fov: 34}),
  GS('Tegak — ¾ depan (perut senapan)', [-1.4, 1.3, 1.6], [0, 1.22, 0], {tegak: 1, fov: 34}),
  GS('Tegak — ¾ belakang (punggung senapan)', [-1.5, 1.3, -1.5], [0, 1.22, 0], {tegak: 1, fov: 34}),
  GS('Dekat — badan, baut, tuas, pejera belakang', [-.42, 1.14, -.02], [0, 1.04, -.02]),
  GS('Dekat — gagang pistol, pelindung pelatuk, pelat magasen', [-.42, .98, -.03], [0, .96, -.03]),
  GS('Dekat — moncong, pejera depan bertudung, pengait sangkur', [-.3, 1.11, .66], [0, 1.045, .74]),
  GS('Dekat — popor: pelat, celah tali, cakram', [-.55, 1.0, -.22], [0, .96, -.22]),
  GS('Kokang — tuas diangkat 90°', [-.3, 1.16, -.16], [0, 1.05, -.06], {sudut: 90}),
  GS('Kokang — baut ditarik 10 cm', [-.3, 1.16, -.2], [0, 1.05, -.1], {sudut: 90, tarik: .1}),
  GS('Senja — tegak', [-2.0, 1.2, 1.1], [0, 1.22, 0], {tegak: 1, fov: 34, pal: 'senja'})
]);
