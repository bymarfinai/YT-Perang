/* ============ [uji] PUSTAKA — pembanding tank: kode lama 001 vs Forma baru, cahaya sama (palet fajar 001) ============
   GLB_UJI=tank UJI_JS=motion/pustaka/uji-001.js motion/tools/uji-aset.sh 001-czech-hedgehog forma */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const T_LAMA = ujiPindah(TANK, STUDIO); jalanRantai(T_LAMA, 0);
const T_BARU = formaAktor('tank', {induk: STUDIO, ry: Math.PI / 2, benih: 4, kotor: .8, halus: 14, poros: {kubah: [0, 2.0, .2], laras: [0, 2.38, 1.66]}, anak: {laras: 'kubah'}});
const B1 = (ket, obj, az) => ({ket, set: 'studio', pal: 'fajar', tampil: [obj], semua: [T_LAMA, T_BARU], kam: [0, 5, 10], lihat: [0, 1, 0],
  siap() { obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius,
    a = az * DEG, e = 20 * DEG, fh = 2 * Math.atan(Math.tan(20 * DEG) * 9 / 16), d = r / Math.sin(fh / 2) * .78;
    this.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; this.lihat = [c.x, c.y, c.z]; this.bay = [c.x, c.y, c.z, r * 1.3, r * 4]; }});
ujiPasang([B1('Tank — SEBELUM (kode 001)', T_LAMA, 130), B1('Tank — BARU (Forma, pustaka)', T_BARU, 130)]);
