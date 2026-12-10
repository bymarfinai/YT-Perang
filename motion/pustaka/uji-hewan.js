/* ============ [uji] PUSTAKA ASET FORMA — P5 hewan (emu, merpati berdiri/terbang, kelelawar terbang/tidur, ayam jago/putih/beku) ============
   Badan statis Forma (tools/forma/kit-hewan.mjs) + dandanan seri (motion/kit/forma.js), di studio + cahaya + efek layar 002.
   GLB_UJI=motion/pustaka/glb-hewan.txt UJI_JS=motion/pustaka/uji-hewan.js motion/tools/uji-aset.sh 002-ghost-army forma
   Skala: emu 1:1; hewan kecil diperbesar di lembar ini saja (merpati ×3, kelelawar ×5, ayam ×1,6, ayam beku ×3) supaya
   bidikan dekat tidak menabrak bidang dekat kamera. Di adegan pakai skala asli (atau sesuai bidikan). */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
/* poros engine (x, y atas, z depan) = Forma (x, z, -y); sama dengan *_POROS di tools/forma/kit-hewan.mjs */
const P_EMU = {leher: [0, 1.1, .33], kakil: [.12, .92, -.02], kakir: [-.12, .92, -.02]};
const HW = {
  emu: formaAktor('emu', {induk: STUDIO, benih: 41, kotor: .15, halus: 50, poros: P_EMU}),
  kawanan: [[-1.6, 0, -1.2, .3], [1.5, 0, -1.6, -.25], [-.2, 0, -3.0, .1], [2.4, 0, -3.6, -.4], [-2.6, 0, -3.4, .5]].map(([x, y, z, ry], i) =>
    formaAktor('emu', {induk: STUDIO, pos: [x, y, z], ry, s: .92 + .06 * (i % 3), benih: 42 + i, kotor: .15, halus: 50, poros: P_EMU})),
  merpati: formaAktor('merpati', {induk: STUDIO, s: 3, benih: 51, kotor: 0, halus: 50, poros: {kepala: [0, .165, .05]}}),
  merpatiT: formaAktor('merpati-terbang', {induk: STUDIO, pos: [0, .2, 0], s: 3, benih: 52, kotor: 0, halus: 50, poros: {sayapl: [.04, .16, .04], sayapr: [-.04, .16, .04]}}),
  kelelawar: formaAktor('kelelawar', {induk: STUDIO, pos: [0, .3, 0], s: 5, benih: 61, kotor: 0, halus: 50, poros: {sayapl: [.012, .06, .02], sayapr: [-.012, .06, .02]}}),
  tidur: [-.22, 0, .22].map((x, i) => formaAktor('kelelawar-tidur', {induk: STUDIO, pos: [x, .62, i === 1 ? -.06 : 0], ry: (i - 1) * .35, s: 5, benih: 62 + i, kotor: 0, halus: 50})),
  ayam: formaAktor('ayam', {induk: STUDIO, s: 1.6, benih: 71, kotor: .1, halus: 50, poros: {kepala: [0, .33, .085]}}),
  putih: formaAktor('ayam-putih', {induk: STUDIO, s: 1.6, benih: 72, kotor: .1, halus: 50, poros: {kepala: [0, .297, .077]}}),
  beku: formaAktor('ayam-beku', {induk: STUDIO, s: 3, benih: 73, kotor: 0, halus: 40})
};
/* palang kayu tempat kelelawar tidur bergantung */
const PALANG = new THREE.Mesh(new THREE.BoxGeometry(1.1, .05, .06), new THREE.MeshStandardMaterial({color: C('#6b5135'), roughness: .9}));
PALANG.position.set(0, 1.135, 0); PALANG.castShadow = PALANG.receiveShadow = true; STUDIO.add(PALANG);
const SEMUA_HW = [HW.emu, ...HW.kawanan, HW.merpati, HW.merpatiT, HW.kelelawar, ...HW.tidur, PALANG, HW.ayam, HW.putih, HW.beku];
const pp = (o, id) => o.userData.parts[id];
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_HW, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    const rb = r * Math.min(1.3, (o.k ?? .78) * 1.8);
    b.bay = [c.x, c.y, c.z, Math.max(4, rb), Math.max(30, r * 4)]; };
  return b; };
/* pose: langkah emu (fase 0..1), patuk (0..1), kepak sayap (sudut rad) */
const langkah = (o, f) => { const a = Math.sin(f * 2 * Math.PI) * .45, l = pp(o, 'kakil'), r = pp(o, 'kakir'), n = pp(o, 'leher');
  if (l) l.rotation.x = a; if (r) r.rotation.x = -a; if (n) n.rotation.x = f ? .25 : 0; };
const patuk = (o, k) => { const h = pp(o, 'kepala') || pp(o, 'leher'); if (h) h.rotation.x = .9 * k; };
const kepak = (o, a) => { const l = pp(o, 'sayapl'), r = pp(o, 'sayapr'); if (l) l.rotation.z = a; if (r) r.rotation.z = -a; };
const bom = (on) => { const b = pp(HW.kelelawar, 'bom'); if (b) b.visible = on; };
ujiPasang([
  BU('Emu ¾ (006) — tinggi 1,7 m, bulu pel ujung gelap', HW.emu, {az: 40, el: 10, siap: () => langkah(HW.emu, 0)}),
  BU('Emu — paruh lebar, lubang hidung, mata, jambul 12 helai, leher biru', HW.emu, {az: 30, el: 6, k: .2, geser: [0, .62, .48], fov: 34, siap: () => langkah(HW.emu, 0)}),
  BU('Emu — tarsus 14 sisik, tumit, 3 jari × 3 bantalan + cakar', HW.emu, {az: 35, el: 12, k: .26, geser: [0, -.6, 0], fov: 34, siap: () => langkah(HW.emu, 0)}),
  BU('Emu — kawanan berlari (006)', HW.emu, {az: 25, el: 14, k: 1.25, geser: [0, 0, -1.8], tampil: [HW.emu, ...HW.kawanan], siap: () => { langkah(HW.emu, .25); HW.kawanan.forEach((e, i) => langkah(e, (.15 + i * .21) % 1)); }}),
  BU('Merpati batu berdiri ¾ (014)', HW.merpati, {az: 40, el: 12, siap: () => patuk(HW.merpati, 0)}),
  BU('Merpati — leher hijau-ungu, sere putih, mata jingga', HW.merpati, {az: 50, el: 8, k: .3, geser: [0, .22, .12], fov: 34, siap: () => patuk(HW.merpati, 0)}),
  BU('Merpati — mematuk layar; 2 garis sayap, ekor 12 bulu berujung hitam', HW.merpati, {az: 140, el: 22, k: .62, fov: 34, siap: () => patuk(HW.merpati, 1)}),
  BU('Merpati terbang ¾ (014)', HW.merpatiT, {az: 35, el: 18, siap: () => kepak(HW.merpatiT, .25)}),
  BU('Merpati terbang — 10 primer + 10 sekunder per sayap, ekor mekar', HW.merpatiT, {az: 0, el: 82, k: .62, fov: 34, siap: () => kepak(HW.merpatiT, 0)}),
  BU('Kelelawar ekor-bebas + bom api kecil ¾ (010)', HW.kelelawar, {az: 35, el: 22, siap: () => { kepak(HW.kelelawar, .2); bom(true); }}),
  BU('Kelelawar — jari 2–5 bersendi, ibu jari bercakar, selaput bertepi lengkung', HW.kelelawar, {az: 0, el: 80, k: .62, fov: 34, siap: () => { kepak(HW.kelelawar, 0); bom(false); }}),
  BU('Kelelawar — telinga 6 rusuk, bibir 4 lipatan, kapsul + jepit + tali', HW.kelelawar, {az: 20, el: 4, k: .3, geser: [0, -.03, .12], fov: 34, siap: () => { kepak(HW.kelelawar, .35); bom(true); }}),
  BU('Kelelawar didinginkan, tidur menggantung (010)', HW.tidur[1], {az: 30, el: 6, k: 1.5, tampil: [...HW.tidur, PALANG]}),
  BU('Ayam jago ¾ (006, 016)', HW.ayam, {az: 40, el: 10, siap: () => patuk(HW.ayam, 0)}),
  BU('Ayam jago — jengger 5 gerigi, 2 pial, cuping, bulu leher 36 helai', HW.ayam, {az: 55, el: 6, k: .22, geser: [0, .12, .45], fov: 34, siap: () => patuk(HW.ayam, 0)}),
  BU('Ayam jago — 4 bulu sabit, ekor 2 × 6, taji, kaki 8 sisik', HW.ayam, {az: 125, el: 14, k: .62, fov: 34, siap: () => patuk(HW.ayam, .5)}),
  BU('Ayam pedaging putih (016)', HW.putih, {az: 40, el: 12, siap: () => patuk(HW.putih, 0)}),
  BU('Ayam beku utuh: telentang, paha diikat, bunga es (016)', HW.beku, {az: 35, el: 32, k: .7}),
]);
