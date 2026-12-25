/* ============ [uji] ALUTSISTA BESAR BERTEKSTUR — kit-alut-* (darat, udara, laut) + tanam-tekstur ============
   GLB_UJI="tank-turbin-78 …" (kunci di UJ_ALUT) UJI_JS=motion/pustaka/uji-alut-besar.js motion/tools/uji-aset.sh 002-ghost-army forma
   Semua benda diskala jadi sepanjang 1 m supaya kameranya sama. Yang dicek: tekstur dalam GLB tampil apa adanya di engine video. */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const UJ_ALUT = ['tank-turbin-78', 'panser-angkut-jerman-79', 'truk-peluncur-kawanan-20', 'pemburu-nila-45', 'heli-serang-kembar-11', 'kapal-harta-samudra-05', 'fregat-penjaga-pantai-54', 'kapal-tunda-43'];
const ujAG = UJ_ALUT.map((k, i) => formaAktor(k, {induk: STUDIO, pos: [0, .5, 0], benih: 60 + i, kotor: 0}));
const ujAPas = g => () => { if (g.userData.pas) return; g.userData.pas = 1; g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g), u = b.getSize(new THREE.Vector3()), s = 1 / Math.max(u.x, u.y, u.z), c = b.getCenter(new THREE.Vector3()).sub(g.position); g.scale.multiplyScalar(s); g.position.set(-c.x * s, .55 - c.y * s, -c.z * s); };
ujiPasang(UJ_ALUT.map((k, i) => ({ket: k, set: 'studio', pal: i % 4 === 3 ? 'senja' : 'pagi', tampil: [ujAG[i]], semua: ujAG, kam: [-1.0, .95, .75], lihat: [0, .55, 0], fov: 38, bay: [0, 0, 0, 1.4, 8], siap: ujAPas(ujAG[i])})));
