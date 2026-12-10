/* ============ [kit] FORMA GLB (pustaka aset seri Opa Jenderal) ============
   Badan statis dari Forma (assets/forma/*.glb, dibangkitkan tools/forma/kit-*.mjs), detail & bagian bergerak tetap Three.js.
   Data GLB datang dari window.__GLB = {kunci: base64} (file glb-data.js, dibuat motion/tools/siapkan.sh dari
   motion/episodes/<EP>/glb.txt) dan diurai THREE.GLTFLoader r128 (motion/kit/vendor/GLTFLoader.js).
   Pakai:  const PETI = formaAktor('barang-peti', {pos: [x, y, z], ry, s, induk: S, benih: 3, kotor: .8});
           SCENE.muat: () => Promise.all([...font..., formaSiap()])     ← wajib, supaya potret/render menunggu GLB.
   Material dipilih dari NAMA material Forma: kayu (wood/oak/oak2/door/shutter/planks/siding), plester (plaster/concrete),
   batu (stone), bata (brick), genteng (tiles/tile/shingle), kain (canvas/sack/rug/felt/rope/cardboard/books),
   cat logam (paint/iron/zinc/olive/green/black/trim/plate/rust), logam kilap (chrome/brass), rubber, glass, skyglass.
   Node bernama r_<id>_* jadi Group sendiri berpivot di tengahnya → g.userData.parts[id] (roda, kubah, laras, baling-baling).
   Opsi: benih, kotor (tinggi lumpur/jelaga dari tanah, meter; 0 = mati), halus (sudut lipat normal, derajat; kit-militer 14, taksi 38;
   terlalu besar → bayangan bergerigi di lipatan tajam),
   skalaTex, warna {namaMat: '#hex'} (timpa warna), cat '#hex' (timpa 'paint'), nyala (0..1 jendela menyala), env (envMap), lampu (terang lampu 'skyglass', 0,12),
   tex {namaMat: {map: Texture, skala: meter per ulangan}} (timpa tekstur, mis. cat dazzle di 'paint'; proyeksi kotak, sisi kapal = u panjang, v tinggi),
   poros {id: [x,y,z]} (pivot part dalam koordinat aset), anak {id: 'idInduk'} (part ikut part lain, mis. laras ikut kubah).
   Butuh dari template: THREE, C, rng, kanvas, tekstur. Opsional: kabutkan, envLangit. Depan aset = +z, tapak di y = 0. */
/* kedalaman 24-bit untuk RT multisample template: three r128 memberi renderbuffer DEPTH_COMPONENT16 kalau RT tanpa depthTexture →
   di adegan besar (kapal 200 m, pelabuhan) tutup dalam lambung menembus kulit luar jadi gigi gergaji. Ketelitian saja; efek layar tidak berubah. */
if (typeof RT !== 'undefined' && RT.isWebGLMultisampleRenderTarget && !RT.depthTexture) { RT.depthTexture = new THREE.DepthTexture(RT.width, RT.height); RT.depthTexture.type = THREE.UnsignedIntType; }
const GLB_DATA = window.__GLB || {}, GLB = {}, FORMA_ANTRE = [];
const GLB_SIAP = (async () => { if (!THREE.GLTFLoader) { if (Object.keys(GLB_DATA).length) console.warn('GLTFLoader belum dimuat'); return; }
  const L = new THREE.GLTFLoader();
  for (const [k, b64] of Object.entries(GLB_DATA)) { const s = atob(b64), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    GLB[k] = await new Promise((ok, gagal) => L.parse(b.buffer, '', ok, gagal)); } })();
const formaSiap = () => GLB_SIAP.then(() => Promise.all(FORMA_ANTRE));

/* --- tekstur detail per keluarga (abu terang, dikali warna material) --- */
const FORMA_KEL = {wood: 'kayu', oak: 'kayu', oak2: 'kayu', door: 'kayu', shutter: 'kayu', planks: 'papan', siding: 'papan',
  plaster: 'plester', concrete: 'beton', stone: 'batu', brick: 'bata', tiles: 'genteng', tile: 'genteng', shingle: 'genteng',
  canvas: 'kain', sack: 'kain', rug: 'kain', felt: 'kain', rope: 'kain', cardboard: 'kain', books: 'kain',
  paint: 'cat', iron: 'cat', zinc: 'cat', olive: 'cat', green: 'cat', black: 'cat', trim: 'cat', plate: 'cat', rust: 'karat'};
const FORMA_SKALA = {kayu: 1.1, papan: 1.4, plester: 1.8, beton: 2.2, batu: 1.2, bata: .9, genteng: 1.0, kain: .8, cat: 1.6, karat: 1.2};
const FORMA_TEX = {};
function texForma(kel) { if (FORMA_TEX[kel]) return FORMA_TEX[kel];
  const c = kanvas(512, 512), x = c.getContext('2d'), r = rng(kel.length * 977 + kel.charCodeAt(0)), W = 512;
  const isi = v => { x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, 0, W, W); };
  const bintik = (n, a, s0, s1, gelap = .5) => { for (let k = 0; k < n; k++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1), cc = r() < gelap ? '0,0,0' : '255,255,255';
    g.addColorStop(0, `rgba(${cc},${a * (.5 + r() * .5)})`); g.addColorStop(1, `rgba(${cc},0)`); x.save(); x.translate(r() * W, r() * W); x.scale(s0 + r() * (s1 - s0), s0 + r() * (s1 - s0)); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); } };
  const serat = (n, a, panjang) => { for (let k = 0; k < n; k++) { x.strokeStyle = `rgba(${r() < .6 ? '40,30,20' : '255,250,240'},${a * (.4 + r() * .6)})`; x.lineWidth = .6 + r() * 1.6; x.beginPath(); const y0 = r() * W; x.moveTo(-10, y0);
    for (let u = 0; u <= W + 20; u += 32) x.lineTo(u, y0 + Math.sin(u * .01 + k) * 3 + (r() - .5) * 2); x.stroke(); } };
  if (kel === 'kayu' || kel === 'papan') { isi(222); serat(140, .16); bintik(30, .08, 30, 90);
    if (kel === 'papan') for (let y = 0; y < W; y += 64) { x.fillStyle = 'rgba(30,22,14,.5)'; x.fillRect(0, y, W, 2); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, y + 2, W, 1); } }
  else if (kel === 'plester' || kel === 'beton') { isi(226); bintik(140, .07, 20, 110); for (let k = 0; k < 9000; k++) { x.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .07})`; x.fillRect(r() * W, r() * W, 1 + r() * 2, 1 + r() * 2); }
    if (kel === 'beton') for (let y = 0; y < W; y += 128) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, y, W, 2); } }
  else if (kel === 'batu') { isi(200); for (let y = 0, b = 0; y < W; y += 64, b++) for (let u = (b % 2) * 48 - 48; u < W; u += 96) { const v = 190 + r() * 50 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(u + 3, y + 3, 90, 58); }
    bintik(120, .08, 10, 50); }
  else if (kel === 'bata') { isi(170); for (let y = 0, b = 0; y < W; y += 32, b++) for (let u = (b % 2) * 32 - 32; u < W; u += 64) { const v = 200 + r() * 50 | 0; x.fillStyle = `rgb(${v},${v * .97 | 0},${v * .95 | 0})`; x.fillRect(u + 2, y + 2, 60, 28); }
    bintik(60, .08, 10, 40); }
  else if (kel === 'genteng') { isi(200); for (let y = 0, b = 0; y < W; y += 42, b++) for (let u = (b % 2) * 26 - 26; u < W; u += 52) { const v = 205 + r() * 45 | 0, g = x.createLinearGradient(0, y, 0, y + 42);
    g.addColorStop(0, `rgb(${v * .8 | 0},${v * .8 | 0},${v * .8 | 0})`); g.addColorStop(1, `rgb(${v},${v},${v})`); x.fillStyle = g; x.fillRect(u + 2, y + 1, 48, 40); } }
  else if (kel === 'kain') { isi(222); for (let k = 0; k < W; k += 3) { x.fillStyle = `rgba(0,0,0,${.03 + r() * .04})`; x.fillRect(0, k, W, 1); x.fillRect(k, 0, 1, W); } bintik(50, .07, 30, 120); }
  else { isi(226); bintik(70, .045, 40, 140);   // cat logam lapuk: noda halus, goresan tegak (hujan), gores halus
    for (let k = 0; k < 160; k++) { const a = r() * W, b = r() * W * .7; x.strokeStyle = `rgba(20,18,12,${.03 + r() * .05})`; x.lineWidth = 1 + r() * 3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - .5) * 4, b + 20 + r() * 90); x.stroke(); }
    for (let k = 0; k < 220; k++) { x.strokeStyle = `rgba(255,255,255,${.04 + r() * .06})`; x.lineWidth = .6 + r(); x.beginPath(); const a = r() * W, b = r() * W; x.moveTo(a, b); x.lineTo(a + (r() - .5) * 24, b + (r() - .5) * 8); x.stroke(); }
    if (kel === 'karat') bintik(90, .2, 10, 60, .9); }
  const t = tekstur(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return FORMA_TEX[kel] = t; }

/* --- geometri: normal lipat (crease) + gabung per material --- */
function formaLipat(geo, deg) { const P = geo.attributes.position, n = P.count, cs = Math.cos(deg * DEG), fn = new Float32Array(n * 3), a = V3(), b = V3(), c = V3(), peta = new Map(), q = v => Math.round(v * 1e4);
  for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2); c.sub(b); a.sub(b); c.cross(a).normalize(); /* (c−b)×(a−b), sama dengan computeVertexNormals three.js */ for (let k = 0; k < 3; k++) fn.set([c.x, c.y, c.z], (i + k) * 3); }
  for (let i = 0; i < n; i++) { const k = q(P.getX(i)) + ',' + q(P.getY(i)) + ',' + q(P.getZ(i)); (peta.get(k) || peta.set(k, []).get(k)).push(i); }
  const out = new Float32Array(n * 3);
  peta.forEach(l => l.forEach(i => { let X = 0, Y = 0, Z = 0; l.forEach(j => { if (fn[i * 3] * fn[j * 3] + fn[i * 3 + 1] * fn[j * 3 + 1] + fn[i * 3 + 2] * fn[j * 3 + 2] >= cs) { X += fn[j * 3]; Y += fn[j * 3 + 1]; Z += fn[j * 3 + 2]; } });
    const L = Math.hypot(X, Y, Z) || 1; out.set([X / L, Y / L, Z / L], i * 3); }));
  geo.setAttribute('normal', new THREE.BufferAttribute(out, 3)); return geo; }
function formaGabung(gs) { const out = new THREE.BufferGeometry();
  for (const [k, n] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { if (!gs.every(g => g.attributes[k])) continue;
    const arr = new Float32Array(gs.reduce((s, g) => s + g.attributes[k].array.length, 0)); let o = 0; gs.forEach(g => { arr.set(g.attributes[k].array, o); o += g.attributes[k].array.length; });
    out.setAttribute(k, new THREE.BufferAttribute(arr, n)); }
  return out; }

/* --- dandani: ganti material Forma polos dengan material seri (tekstur, lumpur, kaca, logam) --- */
const FORMA_NYALA = ['#ffc477', '#ffd9a0', '#fff1dc', '#d6e4ff', '#ffb35a'];
function formaDandani(root, o = {}) { const rnd = rng(o.benih ?? 1), grup = new Map(), bagian = new Map(), inv = new THREE.Matrix4(), v = V3(), nn = V3(), jerat = [];
  root.updateMatrixWorld(true); inv.copy(root.matrixWorld).invert(); root.traverse(m => { if (m.isMesh) jerat.push(m); });
  const env = o.env ?? (typeof envLangit !== 'undefined' ? envLangit : null), kotor = o.kotor ?? .9;
  jerat.forEach(m => { const mat = m.material, nama = (mat.name || '').toLowerCase().replace(/[^a-z0-9].*$/, ''), kel = FORMA_KEL[nama];
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); geo.deleteAttribute('uv'); geo.deleteAttribute('color');
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)); if (o.halus) formaLipat(geo, o.halus); else geo.computeVertexNormals();
    const P = geo.attributes.position, N = geo.attributes.normal;
    const tt = o.tex?.[nama]; if (tt) geo.userData.tt = 1;
    if (kel || tt) { const uv = new Float32Array(P.count * 2), sk = tt ? (tt.skala ?? 10) : FORMA_SKALA[kel] * (o.skalaTex ?? 1);   // proyeksi kotak (triplanar keras) dalam meter
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); nn.fromBufferAttribute(N, i); const ax = Math.abs(nn.x), ay = Math.abs(nn.y), az = Math.abs(nn.z);
        const [a, b] = ay > ax && ay > az ? [v.x, v.z] : ax > az ? [v.z, v.y] : [v.x, v.y]; uv[i * 2] = a / sk; uv[i * 2 + 1] = b / sk; }
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
    const cw = new Float32Array(P.count * 3);   // lumpur/jelaga dekat tanah + sedikit gelap di sisi bawah (oklusi murah)
    for (let i = 0; i < P.count; i++) { const y = P.getY(i), ny = N.getY(i), k = (kotor ? .74 + .26 * THREE.MathUtils.smoothstep(y, 0, kotor) : 1) * (.86 + .14 * (ny * .5 + .5)); cw.set([k, k * .985, k * .96], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(cw, 3));
    let kunci = nama + '|' + mat.color.getHexString(); if (nama === 'glass') kunci += rnd() < (o.nyala ?? 0) ? '|n' + Math.floor(rnd() * FORMA_NYALA.length) : '|g';
    const pm = (m.name || m.parent?.name || '').match(/^r_([a-z0-9]+)_/), G = pm ? (bagian.get(pm[1]) || bagian.set(pm[1], new Map()).get(pm[1])) : grup;
    if (!G.has(kunci)) G.set(kunci, {mat, nama, kel, daftar: []}); G.get(kunci).daftar.push(geo); });
  while (root.children.length) root.remove(root.children[0]);
  const U = root.userData, MC = new Map(); U.nyalaMat = []; U.parts = {};
  const buat = (gr, kunci) => { if (MC.has(kunci)) return MC.get(kunci); let m; const w = o.warna?.[gr.nama], col = w ? C(w) : gr.mat.color.clone();
    if (gr.nama === 'paint' && o.cat) col.copy(C(o.cat));
    if (gr.nama === 'skyglass') m = new THREE.MeshStandardMaterial({color: col, emissive: col.clone(), emissiveIntensity: o.lampu ?? .12, roughness: .2});   // lampu: siang redup, malam naikkan (o.lampu)
    else if (gr.nama === 'glass') { const n = kunci.match(/\|n(\d)$/); m = new THREE.MeshStandardMaterial({color: C('#1d2630'), roughness: .12, metalness: env ? .6 : .3, envMap: env, envMapIntensity: .45,
      emissive: C(n ? FORMA_NYALA[+n[1]] : '#000000'), emissiveIntensity: 0}); if (n) U.nyalaMat.push(m); }
    else if (gr.nama === 'chrome' || gr.nama === 'brass') m = new THREE.MeshStandardMaterial({color: col, roughness: .28, metalness: env ? .9 : .45, envMap: env, envMapIntensity: 1, vertexColors: true});
    else if (gr.nama === 'rubber') m = new THREE.MeshStandardMaterial({color: col, roughness: .92, metalness: 0, vertexColors: true});
    else if (o.tex?.[gr.nama]) m = new THREE.MeshStandardMaterial({map: o.tex[gr.nama].map, color: C('#ffffff'), roughness: gr.mat.roughness ?? .8, metalness: Math.min(gr.mat.metalness ?? 0, env ? 1 : .2), envMap: env, envMapIntensity: .35, vertexColors: true});
    else m = new THREE.MeshStandardMaterial({map: gr.kel ? texForma(gr.kel) : null, color: gr.kel ? col.multiplyScalar(1.12) : col, roughness: gr.mat.roughness ?? .85,
      metalness: Math.min(gr.mat.metalness ?? 0, env ? 1 : .2), envMap: env, envMapIntensity: .2, vertexColors: true});
    if (typeof kabutkan === 'function') kabutkan(m); MC.set(kunci, m); return m; };
  const taruh = (induk, gr, kunci, geser) => { const g = formaGabung(gr.daftar); if (geser) g.translate(-geser.x, -geser.y, -geser.z); g.computeBoundingSphere();
    const x = new THREE.Mesh(g, buat(gr, kunci)); x.castShadow = x.receiveShadow = gr.nama !== 'skyglass'; x.name = gr.nama; induk.add(x); };
  grup.forEach((gr, k) => taruh(root, gr, k));
  bagian.forEach((G, id) => { const bb = new THREE.Box3(); G.forEach(gr => gr.daftar.forEach(g => { g.computeBoundingBox(); bb.union(g.boundingBox); }));
    const c = o.poros?.[id] ? V3(...o.poros[id]) : bb.getCenter(V3()), pg = new THREE.Group(); pg.name = 'r_' + id; pg.position.copy(c); G.forEach((gr, k) => taruh(pg, gr, k, c)); root.add(pg); U.parts[id] = pg; });
  for (const [id, ind] of Object.entries(o.anak || {})) { const a = U.parts[id], b = U.parts[ind]; if (a && b) { a.position.sub(b.position); b.add(a); } }
  U.malam = k => U.nyalaMat.forEach(m => { m.emissiveIntensity = 1.6 * k; }); if (o.malam) U.malam(o.malam); return root; }

/* --- aktor: Group langsung dipakai (posisi/rotasi/skala), isi dimasukkan setelah GLB terurai --- */
function formaAktor(kunci, o = {}) { const g = new THREE.Group(); g.name = kunci; g.userData.parts = {}; g.userData.malam = () => {};
  if (o.pos) g.position.set(...o.pos); if (o.ry) g.rotation.y = o.ry; if (o.s) typeof o.s === 'number' ? g.scale.setScalar(o.s) : g.scale.set(...o.s); if (o.induk) o.induk.add(g);
  FORMA_ANTRE.push(GLB_SIAP.then(() => { const d = GLB[kunci]; if (!d) { console.warn('GLB belum ada di glb.txt: ' + kunci); return; }
    const isi = d.scene.clone(true); g.add(isi); formaDandani(isi, o); g.userData.parts = isi.userData.parts; g.userData.malam = isi.userData.malam; }));
  return g; }
const formaBarang = (k, o = {}) => formaAktor('barang-' + k, Object.assign({skalaTex: .45, kotor: .35}, o));
const formaKendaraan = (k, o = {}) => formaAktor('kendaraan-' + k, Object.assign({halus: 38, kotor: 1.1}, o));   // kit lama (taksi): bodi rapat, aman dihaluskan 38°
/* aset kit-militer: halus 14° saja — sudut lebih besar menyatukan normal di lipatan tajam → bayangan bergerigi (shadow terminator) */
const formaMiliter = (k, o = {}) => formaAktor(k, Object.assign({halus: 14, kotor: .9}, o));
/* roda kendaraan Forma: putar semua bagian roda (fl/fr/rl/rr/…) sejauh d meter; R = jari-jari roda */
const formaGulir = (g, d, R = .45) => { const P = g.userData.parts; for (const k in P) if (/^[fr][lrc]\d?$|^w\d+[lr]?$/.test(k)) P[k].rotation.x = d / R; };
