/* ============ [uji] ASET BERTEKSTUR SENDIRI (kelas A) — kit-genggam, kit-senapan, kit-pengebom + tanam-tekstur ============
   GLB_UJI=motion/pustaka/glb-genggam.txt UJI_JS=motion/pustaka/uji-genggam.js motion/tools/uji-aset.sh 002-ghost-army forma
   Yang dicek: tekstur dalam GLB tampil apa adanya di engine video, bagian r_* tetap bergerak di porosnya. */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const ujiNG = ['teropong-dua', 'lentera', 'keris', 'kunci-inggris', 'ikat-padi', 'tas-kerja', 'keranjang-pala', 'jeriken'];
const ujiGG = ujiNG.map((n, i) => formaAktor('genggam-' + n, {induk: STUDIO, pos: [0, .6, 0], benih: 40 + i, kotor: 0}));
const ujiSN = formaAktor('senapan-bolt', Object.assign({induk: STUDIO, pos: [0, 1, 0], kotor: 0, benih: 911}, ARTILERI_OPSI['senapan-bolt']));
const ujiPB = formaAktor('pesawat-pengebom-40an', {induk: STUDIO, pos: [0, .4, 0], s: .12, kotor: 0, benih: 2790, poros: {propL: [-3.6, 1.5, 4.62], propR: [3.6, 1.5, 4.62]}});
const ujiSemua = [...ujiGG, ujiSN, ujiPB];
const ujiKA = (ket, g, kam, lihat, o = {}) => ({ket, set: 'studio', pal: o.pal || 'pagi', tampil: [g], semua: ujiSemua, kam, lihat, fov: o.fov || 30, bay: [lihat[0], 0, lihat[2], 1.4, 8], siap: o.siap || (() => {})});
const uKokang = (sudut, tarik) => { const b = ujiSN.userData.parts.baut; if (!b) return; if (b.userData.z0 == null) b.userData.z0 = b.position.z; b.rotation.z = -sudut * DEG; b.position.z = b.userData.z0 - tarik; };
const uTegak = (r, s = 0, t = 0) => () => { ujiSN.rotation.set(r ? -Math.PI / 2 : 0, 0, 0); uKokang(s, t); };
const uBaling = a => () => { for (const k of ['propL', 'propR']) { const p = ujiPB.userData.parts[k]; if (p) p.rotation.z = a; } };
ujiPasang([
  ...ujiNG.map((n, i) => ujiKA(n, ujiGG[i], [-1.05, .95, .95], [0, .6, 0])),
  ujiKA('senapan-bolt tegak', ujiSN, [-2.0, 1.25, .9], [0, 1.22, 0], {fov: 34, siap: uTegak(1)}),
  ujiKA('senapan-bolt dekat', ujiSN, [-.42, 1.14, -.02], [0, 1.03, -.02], {fov: 40, siap: uTegak(0)}),
  ujiKA('senapan-bolt dikokang', ujiSN, [-.34, 1.18, -.22], [0, 1.05, -.1], {fov: 40, siap: uTegak(0, 90, .1)}),
  ujiKA('pesawat-pengebom-40an (skala .12)', ujiPB, [-2.6, 1.7, 3.4], [0, .62, 0], {siap: uBaling(0)}),
  ujiKA('pengebom dekat, baling-baling 40°', ujiPB, [-1.05, .85, 1.25], [-.3, .6, .35], {siap: uBaling(40 * DEG)}),
  ujiKA('pengebom dari bawah belakang', ujiPB, [2.4, .12, -3.0], [0, .62, 0], {pal: 'senja', siap: uBaling(0)})
]);
