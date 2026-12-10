/* ============ [uji] PUSTAKA ASET FORMA — P6 benda (audio 004, patung sandi 008, tabung bom kelelawar 010, kit kabur 013,
   hidung bom merpati 014, paikrit/es 018, ukiran elang + alat sadap 019, terowongan 022, meja paranormal 023) ============
   Badan statis Forma (tools/forma/kit-benda.mjs) + dandanan seri (motion/kit/forma.js), di studio + cahaya + efek layar 002.
   GLB_UJI=motion/pustaka/glb-benda.txt UJI_JS=motion/pustaka/uji-benda.js motion/tools/uji-aset.sh 002-ghost-army forma
   Benda kecil diperbesar di lembar ini saja (s) supaya bidikan dekat tidak menabrak bidang dekat kamera. */
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
/* poros engine (x, y atas, z depan) = Forma (x, z, -y); sama dengan *_POROS di tools/forma/kit-benda.mjs */
const fb = (k, o = {}) => formaAktor(k, Object.assign({induk: STUDIO, kotor: .15, halus: 30}, o));
const BD = {
  pita: fb('pemutar-pita', {s: 2.5, benih: 81, poros: {gulunga: [-.09, .15, -.025], gulungb: [.09, .15, -.025]}}),
  kaset: fb('kaset', {s: 6, benih: 82, kotor: 0}),
  corong: fb('pengeras-suara', {s: 1.6, benih: 83}),
  patung: fb('patung-sandi', {benih: 84, halus: 14}),
  tabung: fb('tabung-bom-kelelawar', {s: 1.3, benih: 85, poros: {tutupl: [0, .12, 0], tutupr: [0, .12, 0]}}),
  hidung: fb('hidung-merpati', {s: 1.6, benih: 86, lampu: .8}),
  papan: fb('papan-permainan', {s: 2.2, benih: 87, kotor: 0, halus: 14}),
  peta: fb('peta-sutra', {s: 2.2, benih: 88, kotor: 0, halus: 14}),
  kompas: fb('kompas', {s: 14, benih: 89, kotor: 0, lampu: .6}),
  gergaji: fb('gergaji', {s: 5, benih: 90, kotor: 0, halus: 14}),
  paikrit: fb('balok-paikrit', {s: 2, pos: [-.6, 0, 0], benih: 91, halus: 14}),
  es: fb('balok-es', {s: 2, pos: [.65, 0, .1], ry: -.2, benih: 92, kotor: 0, halus: 14}),
  elang: fb('ukiran-elang', {s: 1.6, ry: Math.PI - .35, benih: 93, kotor: 0}),   // dihadapkan ke matahari studio
  sadap: fb('alat-sadap', {s: 4, benih: 94, kotor: 0}),
  terowongan: fb('terowongan', {benih: 95, lampu: 2.2}),
  meja: fb('meja-paranormal', {benih: 96, kotor: .1, lampu: .6})
};
const SEMUA_BD = Object.values(BD);
const pp = (o, id) => o.userData.parts[id];
const BU = (ket, obj, o = {}) => { const b = Object.assign({ket, set: 'studio', pal: 'siang', tampil: [obj], semua: SEMUA_BD, kam: [0, 5, 10], lihat: [0, 1, 0]}, o), siap0 = o.siap;
  b.siap = t => { if (siap0) siap0(t); obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(obj), c = bb.getCenter(V3()), r = bb.getBoundingSphere(new THREE.Sphere()).radius;
    const a = (o.az ?? 38) * DEG, e = (o.el ?? 20) * DEG, fh = 2 * Math.atan(Math.tan((o.fov || 40) * DEG / 2) * 9 / 16), d = r / Math.sin(fh / 2) * (o.k ?? .78);
    if (o.geser) c.add(V3(...o.geser));
    b.kam = [c.x + d * Math.cos(e) * Math.sin(a), c.y + d * Math.sin(e), c.z + d * Math.cos(e) * Math.cos(a)]; b.lihat = [c.x, c.y, c.z];
    if (o.kamTetap) { b.kam = o.kamTetap[0]; b.lihat = o.kamTetap[1]; }
    const rb = r * Math.min(1.3, (o.k ?? .78) * 1.8);
    b.bay = [c.x, c.y, c.z, Math.max(4, rb), Math.max(30, r * 4)]; };
  return b; };
const putar = (o, a) => { ['gulunga', 'gulungb'].forEach((id, i) => { const p = pp(o, id); if (p) p.rotation.y = a * (i ? 1.6 : 1); }); };
const buka = k => { const l = pp(BD.tabung, 'tutupl'), r = pp(BD.tabung, 'tutupr'); if (l) l.rotation.z = -1.25 * k; if (r) r.rotation.z = 1.25 * k; };
ujiPasang([
  BU('Pemutar pita gulung portabel 60-an ¾ (004)', BD.pita, {az: 35, el: 28, siap: () => putar(BD.pita, .4)}),
  BU('Pemutar — 2 gulungan (3 jendela), kepala pita, capstan, roda penjepit', BD.pita, {az: 10, el: 62, k: .5, geser: [0, 0, 0], fov: 34, siap: () => putar(BD.pita, 1.1)}),
  BU('Pemutar — 6 tombol piano, 2 meter VU, 4 kenop, kisi 12 bilah', BD.pita, {az: 8, el: 18, k: .5, geser: [0, -.05, .2], fov: 34}),
  BU('Kaset kompak — 2 roda gigi 6, 5 sekrup, label polos (004)', BD.kaset, {az: 25, el: 40, k: .9}),
  BU('Pengeras suara corong militer ¾ (004, 002)', BD.corong, {az: 35, el: 12}),
  BU('Corong — bibir 16 baut, penggerak 8 sirip, garpu berporos', BD.corong, {az: 140, el: 16, k: .62, fov: 34}),
  BU('Patung tembaga S berlubang huruf ¾ (008) — huruf acak', BD.patung, {az: 30, el: 12}),
  BU('Patung — 768 huruf berlubang, 16 lajur pelat, alas batu', BD.patung, {az: 15, el: 6, k: .28, geser: [-.6, .5, .2], fov: 34}),
  BU('Tabung bom kelelawar ¾ tertutup (010)', BD.tabung, {az: 40, el: 18, siap: () => buka(0)}),
  BU('Tabung dibuka — 26 baki karton × 28 sel, batang tengah, parasut', BD.tabung, {az: 25, el: 34, k: .62, siap: () => buka(1)}),
  BU('Hidung bom merpati dipotong ¼ (014) — 3 sekat, 3 layar, 3 selongsong', BD.hidung, {az: 140, el: 30, k: .72}),
  BU('Hidung — 3 lensa di muka depan', BD.hidung, {az: 8, el: 10, k: .6, fov: 34}),
  BU('Papan permainan generik ¾ (013) — 40 petak, 2 dadu, 4 pion', BD.papan, {az: 30, el: 38}),
  BU('Papan — kantong rahasia terbuka: peta sutra terlipat 4 lapis + kompas', BD.papan, {kamTetap: [[.5, .6, .32], [.16, .02, -.2]], fov: 38}),
  BU('Peta sutra kabur (013) — pantai, 3 sungai, jalan, kisi, lipatan', BD.peta, {az: 10, el: 50, k: .55}),
  BU('Kompas kancing — 24 gerigi, 8 garis arah, titik utara, jarum 2 warna', BD.kompas, {az: 20, el: 55, k: .62}),
  BU('Gergaji kecil — 48 gigi, 2 lubang pasak, ujung dibebat', BD.gergaji, {az: 30, el: 35, k: .62}),
  BU('Balok paikrit vs balok es (018)', BD.paikrit, {az: 30, el: 22, k: 1.5, tampil: [BD.paikrit, BD.es], geser: [.6, 0, 0]}),
  BU('Es — lubang tembak, 8 retakan, sudut gompal, pecahan; paikrit — kawah dangkal', BD.es, {az: 12, el: 16, k: .55, fov: 34, tampil: [BD.paikrit, BD.es]}),
  BU('Ukiran kayu elang berperisai polos (019) — generik', BD.elang, {az: 195, el: 8, k: .7}),
  BU('Alat sadap rongga pasif dipotong ¼ (019) — tiang jamur, selaput, antena', BD.sadap, {az: 40, el: 18, k: .35, geser: [0, .38, 0], fov: 34}),
  BU('Terowongan sadap lapis baja ¾ (022) — 17 cincin × 12 baut', BD.terowongan, {az: 40, el: 22}),
  BU('Terowongan dalam — papan lantai, 3 kabel, lampu berkurung, lemari sambungan', BD.terowongan, {kamTetap: [[.25, 1.25, 4.7], [-.05, .95, -4.5]], fov: 50}),
  BU('Meja sesi paranormal ¾ (023)', BD.meja, {az: 35, el: 22}),
  BU('Meja — sketsa, 2 pensil, lampu leher angsa, perekam kaset, cangkir', BD.meja, {kamTetap: [[.05, 1.45, .75], [-.12, .74, .05]], fov: 40}),
]);
