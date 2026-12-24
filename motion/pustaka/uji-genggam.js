/* ============ [uji] ASET BERTEKSTUR SENDIRI (kelas A) — kit-genggam, kit-senapan, kit-pengebom + tanam-tekstur ============
   GLB_UJI=motion/pustaka/glb-genggam.txt UJI_JS=motion/pustaka/uji-genggam.js motion/tools/uji-aset.sh 002-ghost-army forma
   Yang dicek: tekstur dalam GLB tampil apa adanya di engine video, bagian r_* tetap bergerak di porosnya. */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const UB = ['teropong-dua', 'lentera', 'keris', 'kunci-inggris', 'ikat-padi', 'tas-kerja', 'keranjang-pala', 'jeriken'];
const UBG = UB.map((n, i) => formaAktor('genggam-' + n, {induk: STUDIO, pos: [0, .6, 0], benih: 40 + i, kotor: 0}));
const USN = formaAktor('senapan-bolt', Object.assign({induk: STUDIO, pos: [0, 1, 0], kotor: 0, benih: 911}, ARTILERI_OPSI['senapan-bolt']));
const UPB = formaAktor('pesawat-pengebom-40an', {induk: STUDIO, pos: [0, .4, 0], s: .12, kotor: 0, benih: 2790, poros: {propL: [-3.6, 1.5, 4.62], propR: [3.6, 1.5, 4.62]}});
const USEMUA = [...UBG, USN, UPB];
const UK = (ket, g, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [g], semua: USEMUA, kam, lihat, fov: o.fov || 30, bay: [lihat[0], 0, lihat[2], 1.4, 8], siap: o.siap || (() => {})});
const uKokang = (sudut, tarik) => { const b = USN.userData.parts.baut; if (b.userData.z0 == null) b.userData.z0 = b.position.z; b.rotation.z = -sudut * DEG; b.position.z = b.userData.z0 - tarik; };
const uTegak = (r, s = 0, t = 0) => () => { USN.rotation.set(r ? -Math.PI / 2 : 0, 0, 0); uKokang(s, t); };
const uBaling = a => () => { for (const k of ['propL', 'propR']) UPB.userData.parts[k].rotation.z = a; };
ujiPasang([
  ...UB.map((n, i) => UK(n, UBG[i], [-1.05, .95, .95], [0, .6, 0])),
  UK('senapan-bolt tegak', USN, [-2.0, 1.25, .9], [0, 1.22, 0], {fov: 34, siap: uTegak(1)}),
  UK('senapan-bolt dekat', USN, [-.42, 1.14, -.02], [0, 1.03, -.02], {fov: 40, siap: uTegak(0)}),
  UK('senapan-bolt dikokang', USN, [-.34, 1.18, -.22], [0, 1.05, -.1], {fov: 40, siap: uTegak(0, 90, .1)}),
  UK('pesawat-pengebom-40an (skala .12)', UPB, [-2.6, 1.7, 3.4], [0, .62, 0], {siap: uBaling(0)}),
  UK('pengebom dekat, baling-baling 40°', UPB, [-1.05, .85, 1.25], [-.3, .6, .35], {siap: uBaling(40 * DEG)}),
  UK('pengebom dari bawah belakang', UPB, [2.4, .12, -3.0], [0, .62, 0], {pal: 'senja', siap: uBaling(0)})
]);
