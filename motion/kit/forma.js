/* ============ [kit] FORMA GLB (pustaka aset seri Opa Jenderal) ============
   Badan statis dari Forma (assets/forma/*.glb, dibangkitkan tools/forma/kit-*.mjs), detail & bagian bergerak tetap Three.js.
   Data GLB datang dari window.__GLB = {kunci: base64} (file glb-data.js, dibuat motion/tools/siapkan.sh dari
   motion/episodes/<EP>/glb.txt) dan diurai THREE.GLTFLoader r128 (motion/kit/vendor/GLTFLoader.js).
   Pakai:  const PETI = formaAktor('barang-peti', {pos: [x, y, z], ry, s, induk: S, benih: 3, kotor: .8});
           SCENE.muat: () => Promise.all([...font..., formaSiap()])     ← wajib, supaya potret/render menunggu GLB.
   Material dipilih dari NAMA material Forma: kayu (wood/oak/oak2/door/shutter/planks/siding), plester (plaster/concrete),
   batu (stone), bata (brick), genteng (tiles/tile/shingle), kain (canvas/sack/rug/felt/rope/cardboard/books),
   cat logam (paint/iron/zinc/olive/green/black/trim/plate/rust), logam kilap (chrome/brass), rubber, glass (gelap), clearglass (bening, untuk benda berinterior), skyglass.
   Node bernama r_<id>_* jadi Group sendiri berpivot di tengahnya → g.userData.parts[id] (roda, kubah, laras, baling-baling).
   pisah: {bola: /^bola_(badan|jok)/} = simpul TANPA r_ yang cocok ikut jadi parts.bola, supaya bisa disembunyikan sendiri (mis. adegan dibelah).
   Opsi: benih, kotor (tinggi lumpur/jelaga dari tanah, meter; 0 = mati), halus (sudut lipat normal, derajat; kit-militer 14, taksi 38;
   terlalu besar → bayangan bergerigi di lipatan tajam),
   skalaTex, warna {namaMat: '#hex'} (timpa warna), cat '#hex' (timpa 'paint'), nyala (0..1 jendela menyala), env (envMap), lampu (terang lampu 'skyglass', 0,12),
   tex {namaMat: {map: Texture, skala: meter per ulangan}} (timpa tekstur, mis. cat dazzle di 'paint'; proyeksi kotak, sisi kapal = u panjang, v tinggi),
   poros {id: [x,y,z]} (pivot part dalam koordinat aset), anak {id: 'idInduk'} (part ikut part lain, mis. laras ikut kubah).
   GLB BERTEKSTUR (hasil tools/forma/tanam-tekstur.py: material 'aset' dengan peta warna + ORM + normal) dipakai apa adanya: uv, normal, dan ketiga
   petanya dipertahankan; yang ditambahkan cuma lumpur dekat tanah, kabut, dan envMap. Opsi warna/cat/tex/skalaTex/halus tidak berlaku untuk bagian itu.
   jalan: true (rantai tank bisa berputar & mengikuti tanah; pose lewat lajuKendaraan di motion/kit/medan.js).
   isi 'kunci-dalam' (berkas interior; ikut dimuat di glb.txt). Titik duduk/berdiri/kamera & part yang dibuka: tools/forma/stok-perang.mjs (isi, titik, buka).
   Butuh dari template: THREE, C, rng, kanvas, tekstur. Opsional: kabutkan, envLangit. Depan aset = +z, tapak di y = 0. */
/* kedalaman 24-bit untuk RT multisample template: three r128 memberi renderbuffer DEPTH_COMPONENT16 kalau RT tanpa depthTexture →
   di adegan besar (kapal 200 m, pelabuhan) tutup dalam lambung menembus kulit luar jadi gigi gergaji. Ketelitian saja; efek layar tidak berubah. */
if (typeof RT !== 'undefined' && RT.isWebGLMultisampleRenderTarget && !RT.depthTexture) { RT.depthTexture = new THREE.DepthTexture(RT.width, RT.height); RT.depthTexture.type = THREE.UnsignedIntType; }
const GLB_DATA = window.__GLB || {}, GLB = {}, FORMA_ANTRE = [];
const GLB_SIAP = (async () => { if (!THREE.GLTFLoader) { if (Object.keys(GLB_DATA).length) console.warn('GLTFLoader belum dimuat'); return; }
  const L = new THREE.GLTFLoader();
  for (const [k, b64] of Object.entries(GLB_DATA)) { const s = atob(b64); let b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    if (b[0] === 31 && b[1] === 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());   // data ringkas (glb-data.py): ±25% lebih kecil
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
/* salin geometri jadi segitiga lepas berangka desimal biasa. GLB padat (mis. senapan-tripo: normal bilangan bulat, data berselang-seling) dibaca salah oleh toNonIndexed/applyMatrix4
   three r128 → bentuk pecah dan kotak hitam (normal 0 → NaN); lewat sini semua GLB aman */
function formaPolos(g) { const ix = g.index, n = ix ? ix.count : g.attributes.position.count, h = new THREE.BufferGeometry();
  for (const nm in g.attributes) { const A = g.attributes[nm], z = A.itemSize, ar = A.isInterleavedBufferAttribute ? A.data.array : A.array, st = A.isInterleavedBufferAttribute ? A.data.stride : z, of = A.isInterleavedBufferAttribute ? A.offset : 0, q = A.normalized ? ({1: ar instanceof Int8Array ? 127 : 255, 2: ar instanceof Int16Array ? 32767 : 65535})[ar.BYTES_PER_ELEMENT] || 1 : 1, F = new Float32Array(n * z);
    for (let i = 0; i < n; i++) { const a = (ix ? ix.getX(i) : i) * st + of; for (let c = 0; c < z; c++) F[i * z + c] = ar[a + c] / q; } h.setAttribute(nm, new THREE.BufferAttribute(F, z)); }
  return h; }
function formaDandani(root, o = {}) { const rnd = rng(o.benih ?? 1), grup = new Map(), bagian = new Map(), inv = new THREE.Matrix4(), v = V3(), nn = V3(), jerat = [];
  root.updateMatrixWorld(true); inv.copy(root.matrixWorld).invert(); root.traverse(m => { if (m.isMesh) jerat.push(m); });
  const asli = jerat.some(m => m.material.map);   // aset bertekstur sendiri: kaca, permata, dan lampunya juga memakai warna asli
  const env = o.env ?? (typeof envLangit !== 'undefined' ? envLangit : null), kotor = o.kotor ?? .9;
  // opsi jalan: sepatu rantai (r_…_rantai<l|r>_<potongan>_<urut>) tidak digabung, tapi jadi InstancedMesh yang bisa berputar (motion/kit/medan.js)
  const trek = {}, RT_SEPATU = /^(?:r_([a-z0-9]+)_)?rantai([lr])_(\d+)_(\d+)$/; if (o.jalan) for (let i = jerat.length - 1; i >= 0; i--) { const m = jerat[i], q = (m.name || m.parent?.name || '').match(RT_SEPATU); if (!q) continue; jerat.splice(i, 1);
    const T = trek[q[2]] || (trek[q[2]] = {induk: q[1], potong: {}, urut: []}); (T.potong[q[3]] = T.potong[q[3]] || [])[+q[4]] = m; }
  jerat.forEach(m => { const mat = m.material, nama = (mat.name || '').toLowerCase().replace(/[^a-z0-9].*$/, ''), kel = FORMA_KEL[nama];
    const lukis = !!mat.map, geo = formaPolos(m.geometry); if (!lukis) geo.deleteAttribute('uv'); geo.deleteAttribute('color'); geo.deleteAttribute('tangent');
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld)); if (!lukis) { if (o.halus) formaLipat(geo, o.halus); else geo.computeVertexNormals(); }
    const P = geo.attributes.position, N = geo.attributes.normal;
    const tt = lukis ? null : o.tex?.[nama]; if (tt) geo.userData.tt = 1;
    if (!lukis && (kel || tt)) { const uv = new Float32Array(P.count * 2), sk = tt ? (tt.skala ?? 10) : FORMA_SKALA[kel] * (o.skalaTex ?? 1);   // proyeksi kotak (triplanar keras) dalam meter
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); nn.fromBufferAttribute(N, i); const ax = Math.abs(nn.x), ay = Math.abs(nn.y), az = Math.abs(nn.z);
        const [a, b] = ay > ax && ay > az ? [v.x, v.z] : ax > az ? [v.z, v.y] : [v.x, v.y]; uv[i * 2] = a / sk; uv[i * 2 + 1] = b / sk; }
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
    const cw = new Float32Array(P.count * 3);   // lumpur/jelaga dekat tanah + sedikit gelap di sisi bawah (oklusi murah)
    for (let i = 0; i < P.count; i++) { const y = P.getY(i), ny = N.getY(i), k = (kotor ? .74 + .26 * THREE.MathUtils.smoothstep(y, 0, kotor) : 1) * (lukis ? 1 : .86 + .14 * (ny * .5 + .5)); cw.set([k, k * .985, k * .96], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(cw, 3));
    let kunci = nama + '|' + (lukis ? mat.uuid : mat.color.getHexString()); if (nama === 'glass') kunci += rnd() < (o.nyala ?? 0) ? '|n' + Math.floor(rnd() * FORMA_NYALA.length) : '|g';
    const nm = m.name || m.parent?.name || '', ps = o.pisah && Object.keys(o.pisah).find(k => o.pisah[k].test(nm)), pm = ps ? [0, ps] : nm.match(/^r_([a-z0-9]+)_/), G = pm ? (bagian.get(pm[1]) || bagian.set(pm[1], new Map()).get(pm[1])) : grup;
    if (!G.has(kunci)) G.set(kunci, {mat, nama, kel, lukis, daftar: []}); G.get(kunci).daftar.push(geo); });
  while (root.children.length) root.remove(root.children[0]);
  const U = root.userData, MC = new Map(); U.nyalaMat = []; U.parts = {};
  const buat = (gr, kunci) => { if (MC.has(kunci)) return MC.get(kunci); let m; const w = o.warna?.[gr.nama], col = w ? C(w) : gr.mat.color.clone();
    if (gr.nama === 'paint' && o.cat) col.copy(C(o.cat));
    if (gr.lukis) { const a = gr.mat; m = new THREE.MeshStandardMaterial({map: a.map, normalMap: a.normalMap, normalScale: a.normalScale.clone(), roughnessMap: a.roughnessMap, metalnessMap: a.metalnessMap, color: C('#ffffff'),
      roughness: a.roughnessMap ? 1 : a.roughness, metalness: a.metalnessMap ? (env ? .85 : .2) : Math.min(a.metalness, env ? .85 : .2), envMap: env, envMapIntensity: .45, vertexColors: true}); for (const t of [a.map, a.normalMap, a.roughnessMap]) if (t) t.anisotropy = 4; }   // aset bertekstur sendiri
    else if (asli && gr.nama === 'glass' && !/\|n\d$/.test(kunci)) { const a = gr.mat, tb = a.transparent; m = new THREE.MeshStandardMaterial({color: col, roughness: a.roughness, metalness: Math.min(a.metalness, .5), envMap: env, envMapIntensity: .6, transparent: tb, opacity: a.opacity, depthWrite: !tb}); }
    else if (asli && gr.nama === 'skyglass' && gr.mat.emissive.getHex()) m = new THREE.MeshStandardMaterial({color: col, emissive: gr.mat.emissive.clone(), emissiveIntensity: o.lampu ?? 1, roughness: .5});
    else if (gr.nama === 'skyglass') m = new THREE.MeshStandardMaterial({color: col, emissive: col.clone(), emissiveIntensity: o.lampu ?? .12, roughness: .2});   // lampu: siang redup, malam naikkan (o.lampu)
    else if (gr.nama === 'clearglass') m = new THREE.MeshStandardMaterial({color: col, roughness: .08, metalness: 0, transparent: true, opacity: o.bening ?? .2, depthWrite: false, side: THREE.DoubleSide, envMap: env, envMapIntensity: .5});   // kaca bening: isi ruang & sopir kelihatan
    else if (gr.nama === 'glass') { const n = kunci.match(/\|n(\d)$/); m = new THREE.MeshStandardMaterial({color: C('#1d2630'), roughness: .12, metalness: env ? .6 : .3, envMap: env, envMapIntensity: .45,
      emissive: C(n ? FORMA_NYALA[+n[1]] : '#000000'), emissiveIntensity: 0}); if (n) U.nyalaMat.push(m); }
    else if (gr.nama === 'chrome' || gr.nama === 'brass') m = new THREE.MeshStandardMaterial({color: col, roughness: .28, metalness: env ? .9 : .45, envMap: env, envMapIntensity: 1, vertexColors: true});
    else if (gr.nama === 'rubber') m = new THREE.MeshStandardMaterial({color: col, roughness: .92, metalness: 0, vertexColors: true});
    else if (o.tex?.[gr.nama]) m = new THREE.MeshStandardMaterial({map: o.tex[gr.nama].map, color: C('#ffffff'), roughness: gr.mat.roughness ?? .8, metalness: Math.min(gr.mat.metalness ?? 0, env ? 1 : .2), envMap: env, envMapIntensity: .35, vertexColors: true});
    else m = new THREE.MeshStandardMaterial({map: gr.kel ? texForma(gr.kel) : null, color: gr.kel ? col.multiplyScalar(1.12) : col, roughness: gr.mat.roughness ?? .85,
      metalness: Math.min(gr.mat.metalness ?? 0, env ? 1 : .2), envMap: env, envMapIntensity: .2, vertexColors: true});
    if (typeof kabutkan === 'function') kabutkan(m); MC.set(kunci, m); return m; };
  const taruh = (induk, gr, kunci, geser) => { const g = formaGabung(gr.daftar); if (geser) g.translate(-geser.x, -geser.y, -geser.z); g.computeBoundingSphere();
    const x = new THREE.Mesh(g, buat(gr, kunci)); x.castShadow = x.receiveShadow = gr.nama !== 'skyglass' && gr.nama !== 'clearglass' && !(asli && gr.mat.transparent); x.name = gr.nama; induk.add(x); };
  grup.forEach((gr, k) => taruh(root, gr, k));
  bagian.forEach((G, id) => { const bb = new THREE.Box3(); G.forEach(gr => gr.daftar.forEach(g => { g.computeBoundingBox(); bb.union(g.boundingBox); }));
    const c = o.poros?.[id] ? V3(...o.poros[id]) : bb.getCenter(V3()), pg = new THREE.Group(); pg.name = 'r_' + id; pg.position.copy(c); G.forEach((gr, k) => taruh(pg, gr, k, c)); root.add(pg); U.parts[id] = pg; });
  const tetap = {}; for (const id in U.parts) tetap[id] = U.parts[id].position.clone();   // letak asli dicatat dulu: part bertingkat (dudukan → laras → tabung) boleh ditulis dalam urutan apa pun
  for (const [id, ind] of Object.entries(o.anak || {})) { const a = U.parts[id], b = U.parts[ind]; if (a && b) { a.position.copy(tetap[id]).sub(tetap[ind]); b.add(a); } }
  if (Object.keys(trek).length) formaTrek(root, trek, inv, buat, o);
  U.malam = k => U.nyalaMat.forEach(m => { m.emissiveIntensity = 1.6 * k; }); if (o.malam) U.malam(o.malam); return root; }

/* --- rantai hidup: tiap potongan sepatu = satu InstancedMesh; urutan & letak aslinya disimpan untuk poseTrek (medan.js) --- */
function formaTrek(root, trek, inv, buat, o) { const U = root.userData, q = new THREE.Quaternion(), s = V3(), p = V3(), bb = new THREE.Box3(); U.trek = {};
  for (const [sd, D] of Object.entries(trek)) { const G = new THREE.Group(); G.name = 'rantai' + sd; const mesh = [], P = Object.values(D.potong), M = m => new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), pose = P[0].map(m => { M(m).decompose(p, q, s); return {x: p.x, y: p.y, z: p.z, a: 2 * Math.atan2(q.x, q.w)}; }), N = pose.length; bb.makeEmpty();
    for (const L of P) { const m0 = L[0], mat = m0.material, nama = (mat.name || '').toLowerCase().replace(/[^a-z0-9].*$/, ''), kel = FORMA_KEL[nama], lukis = !!mat.map, g = m0.geometry.index ? m0.geometry.toNonIndexed() : m0.geometry.clone(); if (!lukis) g.deleteAttribute('uv'); g.deleteAttribute('color'); g.deleteAttribute('tangent'); if (!lukis) { if (o.halus) formaLipat(g, o.halus); else g.computeVertexNormals(); } g.computeBoundingBox(); bb.union(g.boundingBox);
      const A = g.attributes.position, B = g.attributes.normal, n = A.count, uv = new Float32Array(n * 2), c = new Float32Array(n * 3), sk = kel ? FORMA_SKALA[kel] * (o.skalaTex ?? 1) : 1;
      for (let i = 0; i < n; i++) { const ax = Math.abs(B.getX(i)), ay = Math.abs(B.getY(i)), az = Math.abs(B.getZ(i)); uv.set((ay > ax && ay > az ? [A.getX(i), A.getZ(i)] : ax > az ? [A.getZ(i), A.getY(i)] : [A.getX(i), A.getY(i)]).map(x => x / sk), i * 2); c.set([.8, .785, .765], i * 3); }
      if (!lukis) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeBoundingSphere();
      const im = new THREE.InstancedMesh(g, buat({mat, nama, kel, lukis}, nama + '|' + (lukis ? mat.uuid : mat.color.getHexString())), N); im.name = nama; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; L.forEach((m, i) => im.setMatrixAt(i, M(m))); G.add(im); mesh.push(im); }
    const ind = U.parts[D.induk] || root; if (ind !== root) G.position.copy(ind.position).negate(); ind.add(G);
    // arah: di bagian bawah, urutan naik harus bergerak ke belakang (−z) saat maju; sudut: selisih putaran sepatu terhadap arah lintasan
    const yb = Math.min(...pose.map(t => t.y)), i0 = pose.map((t, i) => [Math.abs(t.z) + (t.y > yb + .02 ? 99 : 0), i]).sort((a, b) => a[0] - b[0])[0][1], a = pose[(i0 + N - 1) % N], b = pose[(i0 + 1) % N];
    U.trek[sd] = {x: pose[0].x, w: bb.max.x - bb.min.x, tebal: -bb.min.y, pose, mesh, bawah: yb, arah: b.z < a.z ? 1 : -1, sudut: pose[i0].a + Math.atan2(b.y - a.y, b.z - a.z)}; } }

/* --- isi ruang (berkas interior terpisah, titik asal sama): part bernama sama ikut part luarnya, sisanya masuk parts --- */
function formaIsi(luar, o) { const d = GLB[o.isi]; if (!d) { console.warn('GLB belum ada di glb.txt: ' + o.isi); return; }
  const U = luar.userData, poros = {}, pasak = id => { const v = V3(); for (let p = U.parts[id]; p && p !== luar; p = p.parent) v.add(p.position); return v; };
  for (const id in U.parts) poros[id] = pasak(id).toArray();
  const dl = d.scene.clone(true); luar.add(dl); formaDandani(dl, {...o, poros: {...o.poros, ...poros}, anak: {}}); const malam = U.malam; U.malam = k => { malam(k); dl.userData.malam(k); };
  const baru = []; for (const [id, p] of Object.entries(dl.userData.parts)) { if (U.parts[id]) { p.position.set(0, 0, 0); U.parts[id].add(p); } else { U.parts[id] = p; baru.push(id); } }
  for (const id of baru) { const ind = U.parts[o.anak?.[id]]; if (ind) { const v = pasak(o.anak[id]); U.parts[id].position.sub(v); ind.add(U.parts[id]); } } }
/* tampilan potong: formaBuka(aktor, ['bukaa', …]) menyembunyikan atap/dinding/kulit; panggil dengan false untuk menutup lagi */
const formaBuka = (g, ids, ya = true) => ids.forEach(id => { const p = g.userData.parts[id]; if (p) p.visible = !ya; });

/* --- aktor: Group langsung dipakai (posisi/rotasi/skala), isi dimasukkan setelah GLB terurai --- */
function formaAktor(kunci, o = {}) { const g = new THREE.Group(); g.name = kunci; g.userData.parts = {}; g.userData.malam = () => {};
  if (o.pos) g.position.set(...o.pos); if (o.ry) g.rotation.y = o.ry; if (o.s) typeof o.s === 'number' ? g.scale.setScalar(o.s) : g.scale.set(...o.s); if (o.induk) o.induk.add(g);
  FORMA_ANTRE.push(GLB_SIAP.then(() => { const d = GLB[kunci]; if (!d) { console.warn('GLB belum ada di glb.txt: ' + kunci); return; }
    const isi = d.scene.clone(true); g.add(isi); formaDandani(isi, o); g.userData.parts = isi.userData.parts; g.userData.malam = isi.userData.malam; g.userData.trek = isi.userData.trek; if (o.isi) formaIsi(isi, o);
    if (o.hias !== false && typeof FORMA_HIAS !== 'undefined' && FORMA_HIAS[kunci]) { const F = HIAS_FONT();   // tunggu font dulu: tulisan dilukis sekali dengan huruf yang benar
      return Promise.all([document.fonts.load(`400 40px '${F.j}'`), document.fonts.load(`800 40px '${F.s}'`)]).catch(() => {}).then(() => FORMA_HIAS[kunci](isi, o, rng((o.benih ?? 1) * 131 + 7))); } }));
  return g; }
const formaBarang = (k, o = {}) => formaAktor('barang-' + k, Object.assign({skalaTex: .45, kotor: .35}, o));
const formaKendaraan = (k, o = {}) => formaAktor('kendaraan-' + k, Object.assign({halus: 38, kotor: 1.1}, o));   // kit lama (taksi): bodi rapat, aman dihaluskan 38°
/* aset kit-militer: halus 14° saja — sudut lebih besar menyatukan normal di lipatan tajam → bayangan bergerigi (shadow terminator) */
const formaMiliter = (k, o = {}) => formaAktor(k, Object.assign({halus: 14, kotor: .9}, o));
/* roda kendaraan Forma: putar semua bagian roda (fl/fr/rl/rr/…) sejauh d meter; R = jari-jari roda */
const formaGulir = (g, d, R = .45) => { const P = g.userData.parts; for (const k in P) if (/^[fr][lrc]\d?$|^w\d+[lr]?$/.test(k)) P[k].rotation.x = d / R; };

/* ============ [kit] HIAS FORMA: tulisan & cetakan di atas aset (huruf, angka, label, punggung buku, papan permainan) ============
   GLB Forma hanya geometri + warna, jadi tulisan dilukis di kanvas lalu ditempel sebagai stiker tipis di permukaan aset.
   Dipanggil otomatis oleh formaAktor sesudah formaDandani: FORMA_HIAS[kunci](isi, o, rnd). Matikan per aktor: o.hias = false.
   Isi khusus episode lewat o.hias = {kertas: [...baris], kapur: [...baris], label: [...4 laci]} (opsional).
   Koordinat = koordinat engine aset: Forma (x, y, z) → (x, z, −y); depan aset = +z, atas = +y. */
const HIAS_TEX = (w, h, fn) => (typeof kanvasTexF === 'function' ? kanvasTexF : kanvasTex)(w, h, fn);
const HIAS_FONT = () => ({j: typeof FONT !== 'undefined' ? FONT.judul : 'Georgia', s: typeof FONT !== 'undefined' ? FONT.sub : 'Arial', m: `'Courier New', 'Liberation Mono', monospace`});
function hiasStiker(induk, tex, w, h, pos, o = {}) {
  const m = new THREE.MeshStandardMaterial({map: tex, transparent: true, alphaTest: .03, roughness: o.kasar ?? .75, metalness: o.logam ?? 0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: o.tulisDalam ?? true});
  if (o.redup) m.color.setScalar(o.redup); if (typeof kabutkan === 'function') kabutkan(m);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); s.position.set(...pos); s.receiveShadow = true;
  if (o.atas) { s.rotation.x = -Math.PI / 2; if (o.rz) s.rotation.z = o.rz; } else if (o.ry) s.rotation.y = o.ry;
  induk.add(s); return s; }
/* teks bertumpuk ("A\nB") yang dipas ke lebar maks */
function hiasTeks(x, t, cx, cy, maxW, px, font, o = {}) { const b = String(t).split('\n'); let p = px; x.font = font(p);
  while (p > 6 && Math.max(...b.map(s => x.measureText(s).width)) > maxW) { p -= 1; x.font = font(p); }
  const lh = p * (o.lh ?? 1.08), y0 = cy - (b.length - 1) * lh / 2; x.textAlign = o.align || 'center'; x.textBaseline = 'middle';
  b.forEach((s, i) => x.fillText(s, cx, y0 + i * lh)); return p; }

/* --- PAPAN PERMAINAN (013): papan MONOPOLY London 1935 yang dipakai untuk peta kabur, 40 petak dengan nama, harga, ikon --- */
const HIAS_MONO_W = {coklat: '#7A4A2C', biru: '#9CCFEA', pink: '#C8418A', oranye: '#EC8A2C', merah: '#D4302C', kuning: '#F2D23A', hijau: '#2E8E4C', birutua: '#26468E'};
const HIAS_MONO = [
  [['OLD KENT\nROAD', 60, 'coklat'], ['COMMUNITY\nCHEST', 0, 0, 'dana'], ['WHITECHAPEL\nROAD', 60, 'coklat'], ['INCOME\nTAX', 200, 0, 'pajak'], ["KING'S CROSS\nSTATION", 200, 0, 'stasiun'],
   ['THE ANGEL\nISLINGTON', 100, 'biru'], ['CHANCE', 0, 0, 'peluang'], ['EUSTON\nROAD', 100, 'biru'], ['PENTONVILLE\nROAD', 120, 'biru']],
  [['PALL\nMALL', 140, 'pink'], ['ELECTRIC\nCOMPANY', 150, 0, 'listrik'], ['WHITEHALL', 140, 'pink'], ['NORTHUMB\'ND\nAVENUE', 160, 'pink'], ['MARYLEBONE\nSTATION', 200, 0, 'stasiun'],
   ['BOW\nSTREET', 180, 'oranye'], ['COMMUNITY\nCHEST', 0, 0, 'dana'], ['MARLBOROUGH\nSTREET', 180, 'oranye'], ['VINE\nSTREET', 200, 'oranye']],
  [['STRAND', 220, 'merah'], ['CHANCE', 0, 0, 'peluang'], ['FLEET\nSTREET', 220, 'merah'], ['TRAFALGAR\nSQUARE', 240, 'merah'], ['FENCHURCH ST.\nSTATION', 200, 0, 'stasiun'],
   ['LEICESTER\nSQUARE', 260, 'kuning'], ['COVENTRY\nSTREET', 260, 'kuning'], ['WATER\nWORKS', 150, 0, 'air'], ['PICCADILLY', 280, 'kuning']],
  [['REGENT\nSTREET', 300, 'hijau'], ['OXFORD\nSTREET', 300, 'hijau'], ['COMMUNITY\nCHEST', 0, 0, 'dana'], ['BOND\nSTREET', 320, 'hijau'], ['LIVERPOOL ST.\nSTATION', 200, 0, 'stasiun'],
   ['CHANCE', 0, 0, 'peluang'], ['PARK\nLANE', 350, 'birutua'], ['SUPER\nTAX', 100, 0, 'pajak'], ['MAYFAIR', 400, 'birutua']]];
function lukisMonopoly(x, W, lubang = true) { const F = HIAS_FONT(), S = .5, C = .066 / S * W, w = (W - 2 * C) / 9, TINTA = '#1E1E1C';
  const fS = p => `800 ${p}px '${F.s}'`, fJ = p => `400 ${p}px '${F.j}'`;
  x.fillStyle = '#B9D2B6'; x.fillRect(0, 0, W, W);
  const ikon = (jenis, cx, cy, s) => { x.save(); x.translate(cx, cy); x.strokeStyle = x.fillStyle = TINTA; x.lineWidth = s * .06;
    if (jenis === 'stasiun') { x.fillRect(-s * .45, -s * .12, s * .62, s * .26); x.fillRect(s * .12, -s * .34, s * .26, s * .48); x.fillRect(-s * .36, -s * .3, s * .1, s * .2);
      [-.3, -.02, .26].forEach(u => { x.beginPath(); x.arc(u * s, s * .2, s * .1, 0, 7); x.fill(); }); }
    else if (jenis === 'peluang') { x.fillStyle = '#E2862A'; x.font = `400 ${s * 1.1}px '${F.j}'`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 0, s * .05); }
    else if (jenis === 'dana') { x.fillStyle = '#7A5228'; x.fillRect(-s * .4, -s * .1, s * .8, s * .4); x.beginPath(); x.ellipse(0, -s * .1, s * .4, s * .2, 0, Math.PI, 0); x.fill();
      x.fillStyle = '#E8C040'; x.fillRect(-s * .06, -s * .08, s * .12, s * .16); x.strokeRect(-s * .4, -s * .1, s * .8, s * .4); }
    else if (jenis === 'listrik') { x.beginPath(); x.arc(0, -s * .1, s * .26, Math.PI * .8, Math.PI * 2.2); x.lineTo(s * .1, s * .25); x.lineTo(-s * .1, s * .25); x.closePath(); x.fillStyle = '#F2E07A'; x.fill(); x.stroke();
      x.fillStyle = TINTA; x.fillRect(-s * .1, s * .27, s * .2, s * .1); }
    else if (jenis === 'air') { x.fillRect(-s * .4, -s * .2, s * .5, s * .12); x.fillRect(-s * .02, -s * .2, s * .12, s * .3); x.fillRect(-s * .22, -s * .34, s * .12, s * .16);
      x.fillStyle = '#3A7AC8'; x.beginPath(); x.moveTo(s * .04, s * .16); x.quadraticCurveTo(s * .14, s * .32, s * .04, s * .38); x.quadraticCurveTo(-s * .06, s * .32, s * .04, s * .16); x.fill(); }
    else if (jenis === 'pajak') { x.beginPath(); x.moveTo(0, -s * .3); x.lineTo(s * .28, 0); x.lineTo(0, s * .3); x.lineTo(-s * .28, 0); x.closePath(); x.stroke(); }
    x.restore(); };
  /* sisi j digambar sebagai baris bawah (sudut di kanan) lalu diputar j × 90° searah jarum jam; urutan dimulai dari kiri-atas (MULAI) supaya
     PARKIR BEBAS jatuh di sudut depan-kanan (sesuai episode 013) */
  const SUDUT = [['GO', 'mulai'], ['IN\nJAIL', 'penjara'], ['FREE\nPARKING', 'parkir'], ['GO TO\nJAIL', 'kepenjara']];
  HIAS_MONO.forEach((sisi, j) => { x.save(); x.translate(W / 2, W / 2); x.rotate((j + 2) * Math.PI / 2); x.translate(-W / 2, -W / 2);
    sisi.forEach(([nama, harga, warna, jenis], k) => { const x0 = W - C - w * (k + 1), y0 = W - C;
      x.fillStyle = '#E6DCC0'; x.fillRect(x0, y0, w, C); x.strokeStyle = TINTA; x.lineWidth = 3; x.strokeRect(x0, y0, w, C);
      let ty = y0 + C * .3;
      if (warna) { x.fillStyle = HIAS_MONO_W[warna]; x.fillRect(x0 + 1.5, y0 + 1.5, w - 3, C * .21); x.strokeRect(x0, y0, w, C * .21); ty = y0 + C * .36; }
      x.fillStyle = TINTA; hiasTeks(x, nama, x0 + w / 2, ty, w * .88, 19, fS);
      if (jenis) ikon(jenis, x0 + w / 2, y0 + C * .64, w * .62);
      if (jenis === 'pajak') { x.fillStyle = TINTA; hiasTeks(x, `PAY £${harga}`, x0 + w / 2, y0 + C * .9, w * .86, 17, fS); }
      else if (harga) { x.fillStyle = TINTA; hiasTeks(x, `£${harga}`, x0 + w / 2, y0 + C * .9, w * .8, 22, fS); } });
    const [teks, jenis] = SUDUT[j], cx = W - C / 2, cy = W - C / 2; x.fillStyle = '#E6DCC0'; x.fillRect(W - C, W - C, C, C); x.strokeStyle = TINTA; x.lineWidth = 3; x.strokeRect(W - C, W - C, C, C);
    x.save(); x.translate(cx, cy);
    if (jenis === 'penjara') { x.fillStyle = '#EC8A2C'; x.fillRect(-C * .5, -C * .5, C * .72, C * .72); x.strokeRect(-C * .5, -C * .5, C * .72, C * .72);
      x.save(); x.translate(-C * .14, -C * .14); x.rotate(Math.PI / 4); x.fillStyle = TINTA; hiasTeks(x, teks, 0, 0, C * .5, 30, fS); x.restore();
      x.fillStyle = TINTA; x.save(); x.translate(0, C * .38); hiasTeks(x, 'JUST', -C * .14, 0, C * .5, 20, fS); x.restore();
      x.save(); x.translate(C * .38, 0); x.rotate(-Math.PI / 2); hiasTeks(x, 'VISITING', C * .1, 0, C * .62, 20, fS); x.restore(); }
    else { x.rotate(-Math.PI / 4);
      x.fillStyle = jenis === 'mulai' ? '#C8302A' : TINTA;
      if (jenis === 'mulai') { hiasTeks(x, teks, 0, -C * .04, C * .9, 92, fJ); x.fillStyle = TINTA; hiasTeks(x, 'COLLECT £200 SALARY\nAS YOU PASS', 0, -C * .36, C * .95, 15, fS);
        x.fillStyle = '#C8302A'; x.beginPath(); x.moveTo(-C * .38, C * .3); x.lineTo(-C * .2, C * .2); x.lineTo(-C * .2, C * .26); x.lineTo(C * .34, C * .26); x.lineTo(C * .34, C * .34); x.lineTo(-C * .2, C * .34); x.lineTo(-C * .2, C * .4); x.closePath(); x.fill(); }
      else if (jenis === 'parkir') { hiasTeks(x, teks, 0, -C * .22, C * .82, 30, fS);
        x.fillStyle = '#C8302A'; x.beginPath(); x.moveTo(-C * .26, C * .2); x.lineTo(-C * .2, C * .06); x.lineTo(C * .14, C * .06); x.lineTo(C * .26, C * .2); x.lineTo(C * .26, C * .28); x.lineTo(-C * .26, C * .28); x.fill();
        x.fillStyle = TINTA; [-.14, .16].forEach(u => { x.beginPath(); x.arc(u * C, C * .3, C * .055, 0, 7); x.fill(); }); }
      else { hiasTeks(x, teks, 0, -C * .2, C * .82, 30, fS); x.strokeStyle = '#26468E'; x.lineWidth = 5; x.beginPath(); x.arc(0, C * .18, C * .14, 0, 7); x.stroke();
        x.fillStyle = '#26468E'; x.fillRect(-C * .12, C * .02, C * .24, C * .06); } }
    x.restore(); x.restore(); });
  /* tengah: pita diagonal MONOPOLY + tempat kartu */
  const T0 = C, T1 = W - C; x.strokeStyle = TINTA; x.lineWidth = 4; x.strokeRect(T0, T0, T1 - T0, T1 - T0);
  x.save(); x.translate(W / 2, W / 2); x.rotate(-Math.PI / 4); x.fillStyle = '#C8302A'; x.fillRect(-W * .36, -W * .07, W * .72, W * .14); x.strokeStyle = '#F4EEE0'; x.lineWidth = 6; x.strokeRect(-W * .35, -W * .06, W * .7, W * .12);
  x.fillStyle = '#F4EEE0'; hiasTeks(x, 'MONOPOLY', 0, W * .006, W * .62, 190, fJ); x.restore();
  [[-1, 'COMMUNITY\nCHEST', '#7A5228'], [1, 'CHANCE', '#E2862A']].forEach(([s, t, c]) => { x.save(); x.translate(W / 2 + s * W * .2, W / 2 + s * W * .2); x.rotate(Math.PI / 4);
    x.setLineDash([14, 10]); x.strokeStyle = c; x.lineWidth = 5; x.strokeRect(-W * .1, -W * .06, W * .2, W * .12); x.setLineDash([]); x.fillStyle = c; hiasTeks(x, t, 0, 0, W * .17, 40, fS); x.restore(); });
  /* lubang kantong rahasia (panel tengah terpotong) */
  if (lubang) x.clearRect((.09 - .06 + .25) / S * W, (.25 - .14) / S * W, .12 / S * W, .1 / S * W); }
function hiasPapanMain(isi, o) { const W = 2048, T = .012;
  const tex = HIAS_TEX(W, W, (x) => lukisMonopoly(x, W)); hiasStiker(isi, tex, .5, .5, [0, T + .0019, 0], {atas: true, kasar: .85, redup: .82});
  const tk = isi.userData.parts?.tutupkantong; if (tk) { /* potongan gambar yang sama di tutup kantong (miring 62° di GLB, ikut dibuka episode) */
    const X0 = (.03 + .25) / .5 * W, Y0 = (.25 - .14) / .5 * W, k = 512 / (.24 * W);
    const tt = HIAS_TEX(512, 427, (x) => { x.setTransform(k, 0, 0, k, -X0 * k, -Y0 * k); lukisMonopoly(x, W, false); x.setTransform(1, 0, 0, 1, 0, 0); });
    const s = hiasStiker(new THREE.Group(), tt, .12, .1, [0, 0, 0]); const g = new THREE.Group(); tk.add(g);
    const piv = tk.position, a = -62 * Math.PI / 180; g.position.set(.09 - piv.x, T + .0008 - piv.y, -.14 - piv.z); g.rotation.x = -a;
    s.parent.remove(s); s.rotation.x = -Math.PI / 2; s.position.set(0, .0019, .05); g.add(s); }
  /* uang kertas: pecahan + bingkai di lembar paling atas tiap tumpukan */
  [[1, '#E8E4D8'], [5, '#E0C8C8'], [10, '#D8E0C0'], [50, '#C8D8E8'], [100, '#E8DCA8']].forEach(([n, c], k) => {
    const tx = HIAS_TEX(256, 128, (x) => { const F = HIAS_FONT(); x.fillStyle = c; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#3A3A30'; x.lineWidth = 4; x.strokeRect(8, 8, 240, 112);
      x.lineWidth = 1; for (let i = 0; i < 10; i++) { x.beginPath(); x.arc(46, 64, 8 + i * 3, 0, 7); x.stroke(); }
      x.fillStyle = '#2A2A24'; hiasTeks(x, `£${n}`, 160, 58, 150, 58, p => `400 ${p}px '${F.j}'`); hiasTeks(x, 'MONOPOLY', 160, 100, 140, 18, p => `800 ${p}px '${F.s}'`); });
    hiasStiker(isi, tx, .07, .035, [.31, .004 + k * .0015 + .0003, .2 - k * .045], {atas: true, rz: (k * 4 - 8) * Math.PI / 180}); });
  /* tutup kotak */
  const tl = HIAS_TEX(512, 1024, (x) => { const F = HIAS_FONT(); x.fillStyle = '#2E5A3A'; x.fillRect(0, 0, 512, 1024); x.fillStyle = '#C8302A'; x.fillRect(193, 0, 126, 1024);
    x.save(); x.translate(256, 512); x.rotate(-Math.PI / 2); x.fillStyle = '#F4EEE0'; hiasTeks(x, 'MONOPOLY', 0, 0, 820, 120, p => `400 ${p}px '${F.j}'`);
    hiasTeks(x, 'A PROPERTY TRADING GAME', 0, -150, 760, 40, p => `800 ${p}px '${F.s}'`); hiasTeks(x, 'LONDON EDITION', 0, 150, 600, 34, p => `800 ${p}px '${F.s}'`); x.restore(); });
  const lid = hiasStiker(isi, tl, .266, .516, [-.43, .0413, -.02], {atas: true}); const pt = isi.userData.parts?.tutup; if (pt) { /* bila tutup jadi part, ikut part */ }
  isi.userData.hiasTutup = lid; }

/* --- LEMARI BUKU: buku satu-satu (tebal, tinggi, warna beda) dengan punggung bertulisan; balok buku GLB disembunyikan --- */
const HIAS_JUDUL = ['ATLAS OF THE WORLD', 'ENCYCLOPAEDIA', 'NAVAL HISTORY', 'WAR AND PEACE', 'MOBY DICK', 'LAW REPORTS', 'DICTIONARY', 'THE ODYSSEY', 'HISTORY OF EUROPE',
  'FIELD MANUAL', 'GREAT EXPECTATIONS', 'SHAKESPEARE', 'ALMANAC', 'CHEMISTRY', 'STATISTICS', 'GEOGRAPHY', 'ARMY LIST', 'CODES & CIPHERS', 'TREATIES', 'RADIO MANUAL', 'POETRY',
  'MATHEMATICS', 'ASTRONOMY', 'ECONOMICS', 'MAPS & CHARTS', 'BIOLOGY', 'PHYSICS', 'PARLIAMENT', 'ANNUAL REPORT', 'ENGINEERING', 'AVIATION', 'THE IRON SHIP', 'FOLK TALES', 'ARCHIVE'];
const HIAS_SAMPUL = ['#5A1E1A', '#1E2E4A', '#23402A', '#6A4A28', '#2A2622', '#7A2A22', '#3A3A44', '#8A6A3A', '#4A2A3A', '#C8B890', '#2E4A5A', '#6A5A4A'];
function hiasBuku(isi, o, rnd) { const F = HIAS_FONT(); isi.traverse(m => { if (m.isMesh && m.name === 'books') m.visible = false; });
  const RAK = [.09, .57, 1.05, 1.53], buku = []; RAK.forEach(y0 => { let x = -.488;
    while (x < .47) { if (rnd() < .07) { x += .03 + rnd() * .05; continue; }
      if (rnd() < .06 && x < .35) { const n = 3 + Math.floor(rnd() * 3); let yy = y0; const lebar = .16 + rnd() * .06, dalam = .2 + rnd() * .04;   // tumpukan rebah
        for (let i = 0; i < n; i++) { const tb = .025 + rnd() * .025; buku.push({w: lebar, h: tb, d: dalam, x: x + lebar / 2 + (rnd() - .5) * .01, y: yy + tb / 2, rot: 0, rebah: 1, c: HIAS_SAMPUL[Math.floor(rnd() * 12)], j: HIAS_JUDUL[Math.floor(rnd() * HIAS_JUDUL.length)]}); yy += tb; }
        x += lebar + .01; continue; }
      const set = rnd() < .22 ? 3 + Math.floor(rnd() * 5) : 1, c = HIAS_SAMPUL[Math.floor(rnd() * 12)], j = HIAS_JUDUL[Math.floor(rnd() * HIAS_JUDUL.length)], h = .24 + rnd() * .13, t0 = .026 + rnd() * .03;
      for (let i = 0; i < set && x < .47; i++) { const t = set > 1 ? t0 : .022 + rnd() * .04, hh = set > 1 ? h : .22 + rnd() * .16;
        buku.push({w: t, h: Math.min(hh, .4), d: .2 + rnd() * .05, x: x + t / 2, y: y0 + Math.min(hh, .4) / 2, rot: 0, c, j: set > 1 ? j : HIAS_JUDUL[Math.floor(rnd() * HIAS_JUDUL.length)], vol: set > 1 ? i + 1 : 0}); x += t + .001; }
      if (rnd() < .05 && x < .42) { const t = .03, hh = .3; buku.push({w: t, h: hh, d: .22, x: x + .06, y: y0 + hh / 2 * Math.cos(.35) + .012, rot: -.35, c: HIAS_SAMPUL[Math.floor(rnd() * 12)], j: HIAS_JUDUL[Math.floor(rnd() * HIAS_JUDUL.length)]}); x += .12; } } });
  /* atlas punggung: sel 48 × 384 px */
  const CW = 48, CH = 384, KOL = 42, BAR = Math.ceil(buku.length / KOL), W = CW * KOL, H = CH * BAR;
  const roman = n => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n - 1] || n;
  const tex = HIAS_TEX(W, H, (x) => { buku.forEach((b, i) => { const cx = (i % KOL) * CW, cy = Math.floor(i / KOL) * CH; x.fillStyle = b.c; x.fillRect(cx, cy, CW, CH);
      const terang = parseInt(b.c.slice(1, 3), 16) > 150, tinta = terang ? '#2A2218' : '#D8B860';
      x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(cx, cy, 4, CH); x.fillRect(cx + CW - 4, cy, 4, CH);
      x.fillStyle = tinta; [16, 24, CH - 26, CH - 18].forEach(yy => x.fillRect(cx + 5, cy + yy, CW - 10, 2.5));
      if (b.vol) { x.font = `800 15px '${F.s}'`; x.textAlign = 'center'; x.fillText(roman(b.vol), cx + CW / 2, cy + CH - 40); }
      if (!terang && i % 3 === 0) { x.fillStyle = '#1A1410'; x.fillRect(cx + 7, cy + 60, CW - 14, CH * .5); x.fillStyle = '#D8B860'; }
      x.save(); x.translate(cx + CW / 2, cy + CH * .42); x.rotate(Math.PI / 2); x.fillStyle = tinta;
      hiasTeks(x, b.j, 0, 0, CH * .62, 22, p => `${i % 2 ? 800 : 400} ${p}px '${i % 2 ? F.s : F.j}'`); x.restore(); }); });
  /* geometri: sampul (warna per verteks) + punggung (UV atlas) */
  const pS = [], nS = [], cS = [], pP = [], nP = [], uP = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = V3(), nv = V3(), col = C('#ffffff');
  const kertas = C('#E8DEC4');
  buku.forEach((b, i) => { const g = new THREE.BoxGeometry(b.rebah ? b.w : b.w, b.h, b.d); g.translate(0, 0, b.d / 2);
    q.setFromEuler(new THREE.Euler(0, 0, b.rot)); m4.compose(V3(b.x, b.y, -.14), q, V3(1, 1, 1)); g.applyMatrix4(m4); const gi = g.toNonIndexed(), P = gi.attributes.position, N = gi.attributes.normal, U = gi.attributes.uv;
    const u0 = (i % KOL) * CW / W, v0 = 1 - (Math.floor(i / KOL) + 1) * CH / H, du = CW / W, dv = CH / H; col.set(b.c);
    for (let f = 0; f < 6; f++) for (let k = 0; k < 6; k++) { const idx = f * 6 + k; v.fromBufferAttribute(P, idx); nv.fromBufferAttribute(N, idx);
      const punggung = b.rebah ? f === 4 : f === 4, halaman = b.rebah ? (f === 0 || f === 1) : f === 2;
      if (punggung) { pP.push(v.x, v.y, v.z); nP.push(nv.x, nv.y, nv.z); const uu = U.getX(idx), vv = U.getY(idx);
        if (b.rebah) uP.push(u0 + vv * du, v0 + (1 - uu) * dv); else uP.push(u0 + uu * du, v0 + vv * dv); }
      else { const cc = halaman ? kertas : col; pS.push(v.x, v.y, v.z); nS.push(nv.x, nv.y, nv.z); cS.push(cc.r, cc.g, cc.b); } } });
  const gS = new THREE.BufferGeometry(); gS.setAttribute('position', new THREE.Float32BufferAttribute(pS, 3)); gS.setAttribute('normal', new THREE.Float32BufferAttribute(nS, 3)); gS.setAttribute('color', new THREE.Float32BufferAttribute(cS, 3));
  const gP = new THREE.BufferGeometry(); gP.setAttribute('position', new THREE.Float32BufferAttribute(pP, 3)); gP.setAttribute('normal', new THREE.Float32BufferAttribute(nP, 3)); gP.setAttribute('uv', new THREE.Float32BufferAttribute(uP, 2));
  const mS = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .78}), mP = new THREE.MeshStandardMaterial({map: tex, roughness: .6});
  if (typeof kabutkan === 'function') { kabutkan(mS); kabutkan(mP); }
  [[gS, mS], [gP, mP]].forEach(([g, m]) => { const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; me.name = 'buku'; isi.add(me); }); }

/* --- JAM DINDING: angka 1–12, garis menit, merek generik di muka jam --- */
function hiasJam(isi, o, rnd) { const F = HIAS_FONT(), romawi = rnd() < .35;
  const tex = HIAS_TEX(512, 512, (x) => { x.clearRect(0, 0, 512, 512); x.save(); x.translate(256, 256); x.fillStyle = '#F2EEE2'; x.beginPath(); x.arc(0, 0, 254, 0, 7); x.fill();
    x.fillStyle = '#1C1C1C'; for (let i = 0; i < 60; i++) { x.save(); x.rotate(i * Math.PI / 30); x.fillRect(-(i % 5 ? 2 : 5), -240, i % 5 ? 4 : 10, i % 5 ? 14 : 28); x.restore(); }
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 178; x.save(); x.translate(Math.sin(a) * r, -Math.cos(a) * r); if (romawi) x.rotate(a);
      hiasTeks(x, romawi ? R[i] : (i || 12), 0, 0, 90, romawi ? 54 : 62, p => romawi ? `400 ${p}px '${F.j}'` : `800 ${p}px '${F.s}'`); x.restore(); }
    x.font = `800 20px '${F.s}'`; x.textAlign = 'center'; x.fillText('OFFICE', 0, -82); x.restore(); });
  hiasStiker(isi, tex, .32, .32, [0, 0, .0256]); }

/* --- TELEPON: piringan putar 10 lubang + angka & huruf, kartu nomor di tengah --- */
function hiasTelepon(isi) { const F = HIAS_FONT(), HUR = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'WXY', 'OPER'];
  const tex = HIAS_TEX(512, 512, (x) => { x.clearRect(0, 0, 512, 512); x.save(); x.translate(256, 256); x.fillStyle = '#CFC8B4'; x.beginPath(); x.arc(0, 0, 250, 0, 7); x.fill();
    for (let d = 0; d < 10; d++) { const a = (30 + d * 30) * Math.PI / 180, cx = Math.cos(a) * 170, cy = -Math.sin(a) * 170;
      x.fillStyle = '#E2DCCA'; x.beginPath(); x.arc(cx, cy, 44, 0, 7); x.fill(); x.fillStyle = '#1A1A1A'; hiasTeks(x, (d + 1) % 10, cx, cy - 8, 40, 38, p => `800 ${p}px '${F.s}'`);
      hiasTeks(x, HUR[d] || '', cx, cy + 22, 60, 15, p => `800 ${p}px '${F.s}'`); x.strokeStyle = '#2A2A2A'; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 46, 0, 7); x.stroke(); }
    x.fillStyle = '#F4F0E2'; x.beginPath(); x.arc(0, 0, 92, 0, 7); x.fill(); x.strokeStyle = '#2A2A2A'; x.lineWidth = 3; x.stroke();
    x.fillStyle = '#B02A20'; hiasTeks(x, 'WHITEHALL', 0, -22, 150, 26, p => `800 ${p}px '${F.s}'`); x.fillStyle = '#1A1A1A'; hiasTeks(x, '1212', 0, 18, 140, 40, p => `400 ${p}px '${F.j}'`);
    x.fillStyle = '#C8C8C0'; x.save(); x.rotate(-(-25) * Math.PI / 180); x.fillRect(150, -8, 100, 16); x.restore(); x.restore(); });
  hiasStiker(isi, tex, .1, .1, [0, .0703, .03], {atas: true, kasar: .6, redup: .62}); }

/* --- MESIN TIK: huruf di 30 tuts (3 baris QWERTY) + ketikan di kertas --- */
function hiasMesinTik(isi, o) { const F = HIAS_FONT(), BARIS = ['ZXCVBNM,./', 'ASDFGHJKL;', 'QWERTYUIOP'];
  BARIS.forEach((b, r) => { const tex = HIAS_TEX(660, 50, (x) => { x.clearRect(0, 0, 660, 50); for (let i = 0; i < 10; i++) { const cx = 33 + i * 66;
      x.fillStyle = '#B8BCC2'; x.beginPath(); x.arc(cx, 25, 24, 0, 7); x.fill(); x.fillStyle = '#16161A'; x.beginPath(); x.arc(cx, 25, 20, 0, 7); x.fill();
      x.fillStyle = '#F2F0E8'; hiasTeks(x, b[i], cx, 26, 30, 26, p => `800 ${p}px '${F.s}'`); } });
    hiasStiker(isi, tex, .33, .025, [-.0015 + r * .01, .1375 + r * .01 + .0004, .1 - r * .04], {atas: true, kasar: .35}); });
  const baris = o.hias?.kertas || ['MEMORANDUM', '', 'TO:      DIRECTOR', 'FROM:    SECTION B', 'SUBJECT: ROUTINE REPORT', '', 'The matter discussed last week', 'has been reviewed. Further', 'instructions will follow.', '', 'Regards,'];
  const tk = HIAS_TEX(440, 400, (x) => { x.clearRect(0, 0, 440, 400); x.fillStyle = '#26262A'; x.font = `700 21px ${F.m}`; x.textAlign = 'left';
    baris.forEach((s, i) => x.fillText(s, 26, 40 + i * 27)); });
  hiasStiker(isi, tk, .22, .2, [0, .27, -.1344], {kasar: .9}); }

/* --- PETA DINDING: peta dunia proyeksi silinder (garis bujur-lintang, benua, mawar angin, judul) --- */
const HIAS_BENUA = [
  [[-168, 65], [-160, 70], [-140, 70], [-125, 70], [-95, 72], [-80, 68], [-65, 60], [-55, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-90, 30], [-97, 27], [-97, 22], [-92, 18], [-87, 21], [-88, 15], [-83, 10], [-79, 8], [-82, 8], [-86, 12], [-92, 14], [-105, 20], [-110, 24], [-112, 30], [-117, 32], [-124, 40], [-124, 48], [-133, 57], [-150, 60], [-165, 60]],
  [[-45, 60], [-20, 70], [-20, 80], [-40, 83], [-60, 80], [-70, 76], [-55, 68]],
  [[-80, 9], [-75, 11], [-62, 10], [-50, 0], [-35, -5], [-39, -15], [-48, -25], [-58, -35], [-65, -42], [-68, -52], [-74, -52], [-73, -40], [-72, -30], [-70, -18], [-76, -12], [-81, -5], [-80, 0]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [5, 53], [9, 57], [12, 55], [15, 54], [21, 55], [28, 60], [23, 66], [17, 69], [25, 71], [31, 70], [40, 67], [60, 69], [70, 73], [80, 73], [100, 78], [110, 74], [140, 72], [160, 70], [180, 68], [180, 62],
   [163, 58], [156, 51], [140, 53], [135, 43], [128, 35], [122, 31], [121, 24], [110, 20], [108, 12], [104, 10], [100, 13], [98, 8], [103, 1], [98, 6], [95, 16], [90, 22], [80, 15], [77, 8], [72, 20], [67, 25], [57, 26], [51, 24], [56, 18], [44, 12],
   [38, 20], [34, 28], [35, 36], [27, 37], [26, 41], [22, 37], [19, 41], [13, 45], [17, 40], [12, 38], [10, 44], [3, 43], [-1, 37]],
  [[-17, 15], [-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 31], [32, 31], [34, 28], [43, 12], [51, 12], [40, -2], [40, -15], [35, -24], [32, -29], [20, -35], [18, -30], [12, -18], [13, -6], [9, 4], [-8, 5], [-13, 8]],
  [[114, -22], [122, -18], [131, -12], [137, -12], [141, -11], [145, -15], [153, -26], [150, -37], [141, -38], [135, -35], [129, -32], [115, -34]],
  [[-5.5, 50], [1, 51], [2, 53], [-1, 55], [-2, 57], [-4, 58.6], [-6, 57], [-5, 55], [-3, 54], [-4.5, 52], [-5.5, 51.8]], [[-10, 52], [-6, 52], [-6, 54.5], [-8, 55], [-10, 54]],
  [[130, 31], [135, 34], [140, 35], [141, 38], [141, 41], [140, 40], [136, 36], [131, 34]], [[44, -25], [47, -24], [50, -15], [49, -12], [44, -16]],
  [[95, 5], [98, 4], [106, -6], [104, -6], [100, -1], [95, 3]], [[105, -6], [114, -7], [114, -8.5], [106, -7]], [[109, 2], [111, -3], [116, -4], [119, 1], [117, 7], [115, 5]],
  [[119, -5], [120, 1], [125, 1], [121, -1], [123, -5]], [[131, -1], [141, -3], [150, -10], [143, -9], [138, -8], [132, -3]], [[173, -35], [178, -38], [174, -41], [167, -46], [171, -43]],
  [[-24, 64], [-14, 65], [-18, 66.5], [-23, 66]], [[-180, -70], [180, -70], [180, -85], [-180, -85]]];
function lukisPetaDunia(x, W, H, o = {}) { const F = HIAS_FONT(), mx = W * .04, my = H * .1, w = W - 2 * mx, h = H - my - H * .05;
  const P = (lo, la) => [mx + (lo + 180) / 360 * w, my + (85 - la) / 170 * h];
  x.fillStyle = '#E6DCC0'; x.fillRect(0, 0, W, H); x.fillStyle = '#B8D0D0'; x.fillRect(mx, my, w, h);
  x.strokeStyle = 'rgba(60,80,90,.35)'; x.lineWidth = 1.5; for (let lo = -180; lo <= 180; lo += 30) { const [a] = P(lo, 0); x.beginPath(); x.moveTo(a, my); x.lineTo(a, my + h); x.stroke(); }
  for (let la = -60; la <= 80; la += 20) { const [, b] = P(0, la); x.beginPath(); x.moveTo(mx, b); x.lineTo(mx + w, b); x.stroke(); }
  x.strokeStyle = 'rgba(160,40,30,.5)'; x.setLineDash([8, 6]); const [, eq] = P(0, 0); x.beginPath(); x.moveTo(mx, eq); x.lineTo(mx + w, eq); x.stroke(); x.setLineDash([]);
  HIAS_BENUA.forEach((poly, i) => { x.beginPath(); poly.forEach(([lo, la], k) => { const [a, b] = P(lo, la); k ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath();
    x.fillStyle = ['#D8C48A', '#E8E4DA', '#C8B47A', '#CDB880', '#D4AE78', '#C8A870'][i % 6]; if (i === HIAS_BENUA.length - 1) x.fillStyle = '#EEF0EE'; x.fill(); x.strokeStyle = '#5A4A30'; x.lineWidth = 2; x.stroke(); });
  x.fillStyle = 'rgba(40,50,60,.75)'; [['PACIFIC OCEAN', -150, 5], ['ATLANTIC OCEAN', -38, 22], ['INDIAN OCEAN', 78, -22], ['ARCTIC OCEAN', 10, 80]].forEach(([t, lo, la]) => { const [a, b] = P(lo, la); hiasTeks(x, t, a, b, w * .2, H * .028, p => `italic 400 ${p}px '${F.j}'`); });
  x.fillStyle = '#2A2418'; hiasTeks(x, o.judul || 'MAP OF THE WORLD', W / 2, my * .5, W * .6, H * .06, p => `400 ${p}px '${F.j}'`);
  const [ra, rb] = P(-150, -45); x.save(); x.translate(ra, rb); x.fillStyle = '#2A2418'; for (let k = 0; k < 4; k++) { x.rotate(Math.PI / 2); x.beginPath(); x.moveTo(0, -H * .07); x.lineTo(H * .012, 0); x.lineTo(-H * .012, 0); x.fill(); }
  hiasTeks(x, 'N', 0, -H * .09, 40, H * .03, p => `800 ${p}px '${F.s}'`); x.restore();
  x.strokeStyle = '#3A2E1E'; x.lineWidth = 5; x.strokeRect(mx, my, w, h); }
function hiasPetaDinding(isi, o) { const tex = HIAS_TEX(1536, 996, (x, w, h) => lukisPetaDunia(x, w, h, {judul: o.hias?.judul}));
  hiasStiker(isi, tex, 1.28, .83, [0, 0, .0406], {kasar: .85}); }

/* --- PAPAN TULIS: coretan kapur (judul, daftar, diagram panah, hitungan) --- */
function hiasPapanTulis(isi, o, rnd) { const F = HIAS_FONT(), baris = o.hias?.kapur || ['PLAN', '1. ROUTE  →  TARGET', '2. TIME:  0400 HRS', '3. ?'];
  const tex = HIAS_TEX(1600, 800, (x, W, H) => { x.clearRect(0, 0, W, H); x.strokeStyle = x.fillStyle = 'rgba(240,240,230,.82)'; x.lineCap = 'round'; x.lineWidth = 5;
    hiasTeks(x, baris[0], W * .25, H * .13, W * .42, 84, p => `400 ${p}px '${F.j}'`, {align: 'center'}); x.beginPath(); x.moveTo(W * .08, H * .21); x.lineTo(W * .42, H * .205); x.stroke();
    baris.slice(1).forEach((s, i) => hiasTeks(x, s, W * .06, H * (.34 + i * .13), W * .44, 46, p => `700 ${p}px '${F.s}'`, {align: 'left'}));
    const r = rng(7); x.lineWidth = 4; x.beginPath(); x.ellipse(W * .72, H * .4, W * .12, H * .2, -.1, 0, 7); x.stroke();
    [[.62, .32], [.8, .46], [.7, .52]].forEach(([a, b]) => { x.beginPath(); x.arc(W * a, H * b, 12, 0, 7); x.fill(); });
    x.beginPath(); x.moveTo(W * .6, H * .75); x.bezierCurveTo(W * .68, H * .6, W * .8, H * .78, W * .88, H * .62); x.stroke(); x.beginPath(); x.moveTo(W * .88, H * .62); x.lineTo(W * .855, H * .62); x.moveTo(W * .88, H * .62); x.lineTo(W * .875, H * .66); x.stroke();
    hiasTeks(x, 'x = 2.4 km', W * .74, H * .88, W * .3, 44, p => `700 ${p}px '${F.s}'`);
    for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(240,240,230,${r() * .06})`; x.beginPath(); x.ellipse(r() * W, r() * H, 40 + r() * 160, 10 + r() * 30, r() * 3, 0, 7); x.fill(); } });
  hiasStiker(isi, tex, 2.1, 1.1, [0, 1.5, .0257], {kasar: .95}); }

/* --- LEMARI ARSIP: kartu label di tiap laci --- */
function hiasArsip(isi, o) { const F = HIAS_FONT(), L = o.hias?.label || ['A – F', 'G – L', 'M – R', 'S – Z'];
  L.forEach((s, k) => { const tex = HIAS_TEX(256, 112, (x) => { x.fillStyle = '#B8A060'; x.fillRect(0, 0, 256, 112); x.fillStyle = '#F2ECD8'; x.fillRect(12, 12, 232, 88);
      x.fillStyle = '#26262A'; hiasTeks(x, s, 128, 58, 210, 50, p => `700 ${p}px ${F.m}`); });
    hiasStiker(isi, tex, .09, .039, [0, .2 + k * .31 + .03, .3206], {kasar: .5}); }); }

/* --- RADIO: skala gelombang di piringan --- */
function hiasRadio(isi) { const F = HIAS_FONT();
  const tex = HIAS_TEX(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.save(); x.translate(128, 128); x.fillStyle = '#EAD8A8'; x.beginPath(); x.arc(0, 0, 126, 0, 7); x.fill();
    x.fillStyle = '#2A2218'; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.1 + i * .08); x.save(); x.rotate(a); x.fillRect(84, -1.5, 18, 3); x.restore();
      const n = [55, 60, 70, 80, 90, 100, 110, 120, 130, 145, 160][i]; hiasTeks(x, n, Math.cos(a) * 66, Math.sin(a) * 66, 40, 18, p => `800 ${p}px '${F.s}'`); }
    hiasTeks(x, 'KC', 0, 40, 60, 18, p => `800 ${p}px '${F.s}'`); x.fillStyle = '#B02A20'; x.save(); x.rotate(Math.PI * 1.55); x.fillRect(0, -2, 104, 4); x.restore(); x.restore(); });
  hiasStiker(isi, tex, .084, .084, [0, .115, .1263], {kasar: .3}); }

/* --- KERTAS DI MEJA (meja kantor, meja rapat): ketikan --- */
const texKetikan = (benih, judul) => HIAS_TEX(330, 450, (x, W, H) => { const F = HIAS_FONT(), r = rng(benih); x.fillStyle = '#F0ECE0'; x.fillRect(0, 0, W, H); x.fillStyle = '#2A2A30';
  x.font = `700 22px ${F.m}`; x.textAlign = 'left'; x.fillText(judul, 26, 44); x.fillRect(26, 54, W - 52, 2);
  for (let i = 0; i < 15; i++) { const y = 84 + i * 24, panjang = (i % 5 === 4 ? .45 : .7 + r() * .25) * (W - 52); let xx = 26; while (xx < 26 + panjang) { const ww = 12 + r() * 46; x.fillRect(xx, y, Math.min(ww, 26 + panjang - xx), 7); xx += ww + 9; } } });
function hiasMejaKantor(isi, o, rnd) { hiasStiker(isi, texKetikan(Math.floor(rnd() * 999), 'REPORT'), .22, .3, [.45, .8152, -.1], {atas: true, kasar: .9}); }
function hiasMejaRapat(isi, o, rnd) { const J = ['AGENDA', 'MINUTES', 'MEMO', 'BRIEFING']; for (let k = 0; k < 4; k++) hiasStiker(isi, texKetikan(Math.floor(rnd() * 999) + k, J[k]), .22, .3, [-1.1 + .75 * k, .8052, .35], {atas: true, kasar: .9}); }

/* --- kotak batas aset dalam koordinatnya sendiri (untuk stiker yang menyesuaikan ukuran: peti, kardus, drum) --- */
function hiasKotak(isi) { isi.updateWorldMatrix(true, true); const inv = isi.matrixWorld.clone().invert(), bb = new THREE.Box3(), b = new THREE.Box3(), m = new THREE.Matrix4();
  isi.traverse(o => { if (!o.isMesh || !o.geometry) return; o.geometry.computeBoundingBox(); b.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld)); bb.union(b); }); return bb; }
/* stensil cat semprot: huruf tebal berpinggir kasar */
function texStensil(baris, o = {}) { const W = o.w || 512, H = o.h || 256;
  return HIAS_TEX(W, H, (x) => { const F = HIAS_FONT(), r = rng(o.benih || 3); x.clearRect(0, 0, W, H); x.fillStyle = o.warna || 'rgba(20,20,18,.85)';
    baris.forEach((t, i) => { const y = H * (i + .5) / baris.length; hiasTeks(x, t, W / 2, y, W * .9, H / baris.length * .62, p => `800 ${p}px '${F.s}'`); });
    x.globalCompositeOperation = 'destination-out'; for (let k = 0; k < W * H / 260; k++) { x.fillStyle = `rgba(0,0,0,${.2 + r() * .6})`; x.fillRect(r() * W, r() * H, 1 + r() * 3, 1 + r() * 3); }
    if (o.jembatan) for (let k = 0; k < 40; k++) x.fillRect(r() * W, 0, 3, H);
    x.globalCompositeOperation = 'source-over'; }); }
function hiasPeti(isi, o, rnd) { const b = hiasKotak(isi), w = b.max.x - b.min.x, h = b.max.y - b.min.y, n = 10 + Math.floor(rnd() * 89);
  const t = texStensil(o.hias?.stensil || [`No. ${n}`, 'HANDLE WITH CARE'], {benih: n, warna: 'rgba(24,22,18,.8)'});
  hiasStiker(isi, t, w * .7, w * .35, [0, b.min.y + h * .5, b.max.z + .0015], {kasar: .9}); }
function hiasAmunisi(isi, o, rnd) { const b = hiasKotak(isi), w = b.max.x - b.min.x, h = b.max.y - b.min.y;
  const t = texStensil(o.hias?.stensil || ['.303 BALL', `${1000} ROUNDS`, `LOT ${20 + Math.floor(rnd() * 70)}`], {benih: 9, warna: 'rgba(226,196,70,.9)', h: 300});
  hiasStiker(isi, t, w * .78, h * .5, [0, b.min.y + h * .38, b.max.z + .0012], {kasar: .8}); }
function hiasKardus(isi, o, rnd) { const b = hiasKotak(isi), w = b.max.x - b.min.x, h = b.max.y - b.min.y;
  const t = HIAS_TEX(512, 300, (x) => { const F = HIAS_FONT(); x.clearRect(0, 0, 512, 300); x.fillStyle = 'rgba(40,30,22,.8)';
    [[90, 1], [420, 1]].forEach(([cx]) => { x.fillRect(cx - 8, 60, 16, 80); x.beginPath(); x.moveTo(cx - 30, 70); x.lineTo(cx, 25); x.lineTo(cx + 30, 70); x.fill(); x.fillRect(cx - 30, 150, 60, 8); });
    hiasTeks(x, o.hias?.atas || 'THIS SIDE UP', 256, 100, 280, 40, p => `800 ${p}px '${F.s}'`); hiasTeks(x, o.hias?.isi || `LOT  No. ${100 + Math.floor(rnd() * 800)}`, 256, 220, 420, 46, p => `700 ${p}px ${F.m}`); });
  hiasStiker(isi, t, w * .8, w * .47, [0, b.min.y + h * .55, b.max.z + .0012], {kasar: .95}); }
function hiasDrum(isi, o) { const b = hiasKotak(isi), r = (b.max.x - b.min.x) / 2 - .009, h = b.max.y - b.min.y;
  const t = texStensil(o.hias?.stensil || ['LUBRICATING OIL', '55 GAL'], {w: 512, h: 160, warna: 'rgba(236,232,220,.85)'});
  const m = new THREE.MeshStandardMaterial({map: t, transparent: true, alphaTest: .03, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2});
  if (typeof kabutkan === 'function') kabutkan(m); const c = new THREE.Mesh(new THREE.CylinderGeometry(r + .004, r + .004, h * .22, 24, 1, true, -.75, 1.5), m); c.position.y = b.min.y + h * .55; isi.add(c); }
function hiasKaset(isi, o) { const F = HIAS_FONT(); const t = HIAS_TEX(410, 200, (x) => { x.fillStyle = '#ECE4CC'; x.fillRect(0, 0, 410, 200); x.fillStyle = '#C8402E'; x.fillRect(0, 0, 410, 22);
    x.fillStyle = '#2A2A2E'; hiasTeks(x, 'A', 26, 60, 30, 34, p => `800 ${p}px '${F.s}'`); hiasTeks(x, 'C60', 384, 60, 50, 24, p => `800 ${p}px '${F.s}'`);
    x.fillStyle = '#1E2A6A'; hiasTeks(x, o.hias?.label || 'TAPE No. 10', 205, 52, 300, 34, p => `italic 400 ${p}px '${F.j}'`);
    x.clearRect(60, 92, 290, 86); x.strokeStyle = '#2A2A2E'; x.lineWidth = 2; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(60, 190 - k * 0); } });
  hiasStiker(isi, t, .082, .04, [0, .0128, .004], {atas: true, kasar: .85, redup: .72}); }
function hiasPita(isi) { const F = HIAS_FONT(); const t = HIAS_TEX(250, 130, (x) => { x.fillStyle = '#EEE6C8'; x.fillRect(0, 0, 250, 130); x.strokeStyle = '#1E1E1E'; x.lineWidth = 2.5;
    x.beginPath(); x.arc(125, 150, 110, Math.PI * 1.2, Math.PI * 1.62); x.stroke(); x.strokeStyle = '#C02A20'; x.lineWidth = 7; x.beginPath(); x.arc(125, 150, 106, Math.PI * 1.62, Math.PI * 1.8); x.stroke();
    x.fillStyle = '#1E1E1E'; ['-20', '-10', '-5', '0', '+3'].forEach((s, i) => { const a = Math.PI * (1.24 + i * .13); hiasTeks(x, s, 125 + Math.cos(a) * 86, 150 + Math.sin(a) * 86, 34, 16, p => `800 ${p}px '${F.s}'`); });
    hiasTeks(x, 'VU', 125, 110, 40, 24, p => `400 ${p}px '${F.j}'`); });
  [-1, 1].forEach(s => hiasStiker(isi, t, .05, .026, [s * .14, .1381, .112], {atas: true, kasar: .4})); }
function hiasMap(isi, o, rnd) { const F = HIAS_FONT(); const t = HIAS_TEX(320, 90, (x) => { x.fillStyle = '#F2ECD8'; x.fillRect(0, 0, 320, 90); x.fillStyle = '#26262A';
    hiasTeks(x, o.hias?.tab || `FILE ${String(Math.floor(rnd() * 9000) + 1000)}-${'ABCDEFGH'[Math.floor(rnd() * 8)]}`, 160, 46, 290, 40, p => `700 ${p}px ${F.m}`); });
  hiasStiker(isi, t, .09, .025, [-.055, .0062, -.112], {atas: true, kasar: .8, redup: .85}); }
function hiasKarpet(isi, o, rnd) { const t = HIAS_TEX(1300, 900, (x, W, H) => { const r = rng(5); x.fillStyle = '#7A2A22'; x.fillRect(0, 0, W, H);
    const bingkai = (m, c, lw) => { x.strokeStyle = c; x.lineWidth = lw; x.strokeRect(m, m, W - 2 * m, H - 2 * m); };
    bingkai(18, '#2A1E3A', 30); bingkai(50, '#D8B870', 8); bingkai(110, '#D8B870', 6); x.fillStyle = '#2A2440'; x.fillRect(58, 58, W - 116, 46); x.fillRect(58, H - 104, W - 116, 46); x.fillRect(58, 58, 46, H - 116); x.fillRect(W - 104, 58, 46, H - 116);
    x.fillStyle = '#C8A060'; for (let u = 80; u < W - 60; u += 44) { [81, H - 81].forEach(v => { x.save(); x.translate(u, v); x.rotate(Math.PI / 4); x.fillRect(-8, -8, 16, 16); x.restore(); }); }
    for (let v = 124; v < H - 100; v += 44) [81, W - 81].forEach(u => { x.save(); x.translate(u, v); x.rotate(Math.PI / 4); x.fillRect(-8, -8, 16, 16); x.restore(); });
    x.save(); x.translate(W / 2, H / 2); x.fillStyle = '#1E2A4A'; x.beginPath(); for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, rr = k % 2 ? 150 : 230; x.lineTo(Math.cos(a) * rr * 1.25, Math.sin(a) * rr * .85); } x.closePath(); x.fill();
    x.fillStyle = '#D8B870'; x.beginPath(); x.ellipse(0, 0, 110, 75, 0, 0, 7); x.fill(); x.fillStyle = '#8A2A22'; x.beginPath(); x.ellipse(0, 0, 70, 46, 0, 0, 7); x.fill(); x.restore();
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([a, b]) => { x.save(); x.translate(W / 2 + a * (W / 2 - 230), H / 2 + b * (H / 2 - 200)); x.fillStyle = '#1E2A4A'; x.beginPath(); x.moveTo(-a * 100, 0); x.quadraticCurveTo(0, 0, 0, -b * 90); x.lineTo(a * 40, b * 40); x.closePath(); x.fill(); x.restore(); });
    for (let k = 0; k < 2600; k++) { x.fillStyle = `rgba(${r() < .5 ? '255,230,190' : '20,10,10'},${r() * .06})`; x.fillRect(r() * W, r() * H, 2 + r() * 6, 1 + r() * 2); } });
  hiasStiker(isi, t, 2.6, 1.8, [0, .0192, 0], {atas: true, kasar: .98, redup: .9}); }
/* --- TEMPEL: stiker yang mengikuti lekuk permukaan (lambung kapal, sirip pesawat). Tiap titik grid ditembak (raycast) ke mesh bernama o.nama,
   jadi tulisan menempel di haluan yang melengkung / sirip yang miring. o.c = titik tengah, o.arah = arah tembak (dari luar ke permukaan),
   o.kotak = [[min],[max]] daerah permukaan sasaran (koordinat aset), o.ikut = arahkan ulang tegak lurus permukaan, o.tex = tekstur atau fungsi(terang) → tekstur (terang = permukaan terang → tulisan gelap). --- */
function hiasTempel(isi, o) {
  isi.updateWorldMatrix(true, true); const sasaran = []; isi.traverse(m => { if (m.isMesh && m.name !== 'hias' && m.name !== 'skyglass') sasaran.push(m); });
  const K = new THREE.Box3(new THREE.Vector3(...o.kotak[0]), new THREE.Vector3(...o.kotak[1]));   // hanya kena yang di dalam kotak ini (lambung / sirip): GLB digabung per material, nama bagian hilang
  const Wi = isi.matrixWorld, inv = Wi.clone().invert(), rc = new THREE.Raycaster(), jauh = o.jauh ?? 60;
  const tembak = (p, d) => { const a = p.clone().addScaledVector(d, -jauh).applyMatrix4(Wi); rc.set(a, d.clone().transformDirection(Wi)); rc.far = 1e9;
    for (const h of rc.intersectObjects(sasaran, false)) { const q = h.point.clone().applyMatrix4(inv); if (K.containsPoint(q)) return {p: q, h}; } return null; };
  let d = new THREE.Vector3(...o.arah).normalize(), C = new THREE.Vector3(...o.c); const h0 = tembak(C, d); if (!h0) return null;
  if (o.ikut && h0.h.face) { const n = h0.h.face.normal.clone().transformDirection(h0.h.object.matrixWorld).transformDirection(inv); if (n.dot(d) > 0) n.negate(); d = n.negate(); C = h0.p; }
  let terang = false; { const ob = h0.h.object, mt = Array.isArray(ob.material) ? ob.material[h0.h.face?.materialIndex || 0] : ob.material, c = (mt?.color || new THREE.Color(1, 1, 1)).clone(), va = ob.geometry.attributes.color;
    if (va && h0.h.face) c.multiply(new THREE.Color(va.getX(h0.h.face.a), va.getY(h0.h.face.a), va.getZ(h0.h.face.a))); terang = .2126 * c.r + .7152 * c.g + .0722 * c.b > .16; }
  const R = new THREE.Vector3().crossVectors(d, new THREE.Vector3(...(o.atas || [0, 1, 0]))).normalize(), U = new THREE.Vector3().crossVectors(R, d).normalize();
  const nx = o.seg?.[0] ?? 24, ny = o.seg?.[1] ?? 6, eps = o.eps ?? Math.max(o.w, o.h) * .002, pos = [], uv = [], ok = [], idx = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const P = C.clone().addScaledVector(R, (i / nx - .5) * o.w).addScaledVector(U, (j / ny - .5) * o.h), r = tembak(P, d);
    const q = r ? r.p.addScaledVector(d, -eps) : P; pos.push(q.x, q.y, q.z); uv.push(i / nx, j / ny); ok.push(!!r); }
  const k = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = k(i, j), b = k(i + 1, j), c = k(i + 1, j + 1), e = k(i, j + 1); if (ok[a] && ok[b] && ok[c] && ok[e]) idx.push(a, b, c, a, c, e); }
  if (!idx.length) return null;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const tex = typeof o.tex === 'function' ? o.tex(terang) : o.tex;
  const m = new THREE.MeshStandardMaterial({map: tex, transparent: true, alphaTest: .03, roughness: o.kasar ?? .8, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide});
  if (o.redup) m.color.setScalar(o.redup); if (typeof kabutkan === 'function') kabutkan(m);
  const s = new THREE.Mesh(g, m); s.receiveShadow = true; s.name = 'hias'; isi.add(s); return s; }
/* tulisan satu/dua baris di kanvas transparan (nama kapal, nomor ekor); aus sedikit */
function texTulisan(baris, o = {}) { const W = o.wpx || 1024, H = Math.max(32, Math.round(W * o.h / o.w));
  return HIAS_TEX(W, H, (x) => { const F = HIAS_FONT(), r = rng(o.benih || 5); x.clearRect(0, 0, W, H); x.fillStyle = o.warna;
    const bs = [].concat(baris), uk = o.uk || bs.map(() => 1), tot = uk.reduce((a, b) => a + b, 0); let y = 0;
    bs.forEach((t, i) => { const hb = H * uk[i] / tot; if (o.spasi) x.letterSpacing = `${Math.round(hb * o.spasi)}px`;
      hiasTeks(x, t, W / 2, y + hb / 2, W * .96, hb * .8, p => o.font ? o.font(p) : `800 ${p}px '${F.s}'`); y += hb; });
    x.letterSpacing = '0px'; x.globalCompositeOperation = 'destination-out';
    for (let k = 0; k < W * H / (o.aus ?? 500); k++) { x.fillStyle = `rgba(0,0,0,${.15 + r() * .5})`; x.fillRect(r() * W, r() * H, 1 + r() * 3, 1 + r() * 2); }
    x.globalCompositeOperation = 'source-over'; }); }
/* tanda garis air (draft marks): angka setinggi 6 inci tiap 2 kaki (o.metrik: tiap 20 cm, "4M" di meter bulat, angka 10 cm) dari y0 sampai y1 */
function texDraft(o) { const H = o.y1 - o.y0, Wp = 64, Hp = Math.min(4096, Math.round(Wp * H / o.w));
  return HIAS_TEX(Wp, Hp, (x) => { const F = HIAS_FONT(); x.clearRect(0, 0, Wp, Hp); x.fillStyle = o.warna; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const py = y => (o.y1 - y) / H * Hp;
    if (o.metrik) { for (let dm = Math.ceil(o.y0 / .2) * 2; dm * .1 <= o.y1 - .1; dm += 2) { const y = dm * .1, hg = (py(y) - py(y + .1)), m = dm % 10 === 0;
        x.font = `700 ${hg * 1.36}px '${F.s}'`; x.fillText(m ? `${dm / 10}M` : String(dm % 10), Wp / 2, py(y)); } }
    else for (let ft = Math.ceil(o.y0 / .3048 / 2) * 2; ft * .3048 <= o.y1 - .16; ft += 2) { const y = ft * .3048, hg = py(y) - py(y + .1524);
      x.font = `700 ${hg * 1.36}px '${F.s}'`; x.fillText(String(ft), Wp / 2, py(y)); } }); }
const HIAS_PUTIH = 'rgba(232,228,214,.92)', HIAS_HITAM = 'rgba(26,24,22,.9)';
const hiasKontras = (terang) => terang ? HIAS_HITAM : HIAS_PUTIH;
/* draft marks di haluan & buritan, kedua sisi */
function hiasDraftKapal(isi, c) { const tex = t => texDraft({y0: c.y0, y1: c.y1, w: c.w, warna: hiasKontras(t), metrik: c.metrik});
  for (const z of c.z) for (const sx of [1, -1]) hiasTempel(isi, {kotak: c.kotak, c: [sx * c.lebar, (c.y0 + c.y1) / 2, z], arah: [-sx, 0, 0], w: c.w, h: c.y1 - c.y0, seg: [2, Math.ceil((c.y1 - c.y0) * 3)], tex, kasar: .85}); }
/* nama kapal di kedua sisi haluan (+ buritan bila c.buritan) */
function hiasNamaKapal(isi, c, nama) { if (!nama) return; const tex = t => texTulisan(nama, {w: c.w, h: c.h, warna: c.warna || hiasKontras(t), spasi: .08, benih: nama.length});
  for (const sx of [1, -1]) hiasTempel(isi, {kotak: c.kotak, c: [sx * c.lebar, c.y, c.z], arah: [-sx, 0, 0], w: c.w, h: c.h, seg: [28, 4], tex, kasar: .85});
  if (c.buritan) { const b = c.buritan, nb = b.teks || nama, tb = t => texTulisan(nb, {w: b.w, h: b.h, warna: c.warna || hiasKontras(t), spasi: .08, benih: 9});
    hiasTempel(isi, {kotak: c.kotak, c: [b.x || 0, b.y, b.z], arah: [0, 0, 1], w: b.w, h: b.h, seg: [24, 3], tex: tb, kasar: .85}); } }
const HIAS_NAMA_KAPAL = ['MERIDIAN', 'SILVER BAY', 'NORTH CAPE', 'HALCYON', 'GREY HERON', 'ORIENT STAR', 'WESTWARD', 'CORMORANT', 'SEA PRINCE', 'HIGHLAND GLEN', 'MARGARET ANN', 'CLAN TRADER'];
const hiasPilih = (rnd, a) => a[Math.floor(rnd() * a.length) % a.length];
function hiasKargo(isi, o, rnd) { const H = o.hias || {}, N = [[-8.8, 0, -67.6], [8.8, 15, 70.8]];
  hiasDraftKapal(isi, {kotak: N, lebar: 8.7, y0: .3, y1: 14.4, w: .9, z: [61, -57]});
  hiasNamaKapal(isi, {kotak: N, lebar: 8.7, y: 13.3, z: 53, w: H.nama && H.nama.length < 7 ? 7 : 13, h: 1.25, buritan: {y: 12.9, z: -70, w: 8, h: 1}}, H.nama === undefined ? hiasPilih(rnd, HIAS_NAMA_KAPAL) : H.nama); }
function hiasDazzle(isi) { hiasDraftKapal(isi, {kotak: [[-8.8, 0, -67.6], [8.8, 15, 70.8]], lebar: 8.7, y0: .3, y1: 14.4, w: .9, z: [61, -57]}); }
function hiasTambang(isi, o) { const N = [[-17.6, 0, -94.6], [17.6, 17.8, 94.6]];
  hiasDraftKapal(isi, {kotak: N, lebar: 17.5, y0: .4, y1: 17, w: 1.1, z: [84, -88]});
  hiasNamaKapal(isi, {kotak: N, lebar: 17.5, y: 13.1, z: 58, w: 44, h: 2.1, buritan: {teks: 'GLOMAR EXPLORER', y: 13.6, z: -97, w: 24, h: 1.8}}, o.hias?.nama ?? 'HUGHES GLOMAR EXPLORER'); }
function hiasSelam(isi, o) { hiasDraftKapal(isi, {kotak: [[-3.2, 0, -33.6], [3.2, 5.1, 33.6]], lebar: 2.9, y0: .4, y1: 4.9, w: .45, z: [26, -25], metrik: true}); }
function hiasRoro(isi, o, rnd) { const N = [[-16.3, 0, -100.1], [16.3, 35.8, 99.9]];
  hiasDraftKapal(isi, {kotak: N, lebar: 16.1, y0: .5, y1: 14, w: 1, z: [93, -95]});
  hiasNamaKapal(isi, {kotak: N, lebar: 16.2, y: 25.5, z: 78, w: 30, h: 2.8}, o.hias?.nama ?? hiasPilih(rnd, ['NORDLAND', 'ELBE TRADER', 'WESERSTROM', 'NORDSEE'])); }
function hiasPatroli(isi, o, rnd) { const no = o.hias?.nomor || String(700 + Math.floor(rnd() * 99));
  for (const sx of [1, -1]) hiasTempel(isi, {kotak: [[-1.9, .6, -5], [1.9, 1.6, 5]], c: [sx * 1.8, 1.1, 3.1], arah: [-sx, 0, 0], w: 1, h: .32, seg: [10, 3], tex: t => texTulisan(no, {w: 1, h: .32, warna: hiasKontras(t), wpx: 256}), kasar: .85}); }
function hiasEkranoplan(isi) { hiasDraftKapal(isi, {kotak: [[-3.7, 1.8, -46.1], [3.7, 10.2, 46.1]], lebar: 3.6, y0: 2, y1: 6.2, w: .5, z: [39, -24], metrik: true}); }
/* nomor ekor di kedua sisi sirip (fin = nama mesh sirip; c = tengah sirip; tulisan bisa 2 baris) */
function hiasEkor(isi, sirip, c, w, h, teks, o = {}) { const bar = [].concat(teks);
  const tex = t => texTulisan(bar, {w, h, warna: o.warna || hiasKontras(t), uk: o.uk, wpx: 512, aus: 900, font: o.font});
  for (const sx of [1, -1]) hiasTempel(isi, {kotak: sirip, c: [c[0] + sx * (o.tebal ?? .3), c[1], c[2]], arah: o.arah ? o.arah(sx) : [-sx, 0, 0], ikut: true, w, h, seg: [12, 4], tex, kasar: o.kasar ?? .7}); }
function hiasJetHitam(isi, o, rnd) { const no = o.hias?.nomor || String(17950 + Math.floor(rnd() * 31)), m = {warna: 'rgba(176,34,28,.92)', tebal: .6};
  hiasEkor(isi, [[-4.4, 2.2, -12.7], [-3.1, 5.9, -7.3]], [-3.75, 4.1, -11], 2, .55, no, m); hiasEkor(isi, [[2.3, 2.2, -12.7], [5.2, 5.9, -7.3]], [3.75, 4.1, -11], 2, .55, no, m); }
function hiasJetSiluman(isi, o, rnd) { const no = o.hias?.nomor || `85-${813 + Math.floor(rnd() * 23)}`, m = {warna: 'rgba(92,94,100,.9)', uk: [1.6, 1], tebal: 0};
  hiasEkor(isi, [[-3.8, 1.7, -7.2], [-1.1, 4.7, -3.5]], [-2.44, 3.2, -5.6], 1.5, .95, ['HO', no], Object.assign({arah: sx => sx > 0 ? [-.74, -.67, 0] : [.74, .67, 0]}, m));
  hiasEkor(isi, [[.85, 1.7, -7.2], [4.05, 4.7, -3.5]], [2.44, 3.2, -5.6], 1.5, .95, ['HO', no], Object.assign({arah: sx => sx > 0 ? [-.74, .67, 0] : [.74, -.67, 0]}, m)); }
function hiasJetIntai(isi, o, rnd) { hiasEkor(isi, [[-.2, 2.15, -9.6], [.2, 4.3, -6.3]], [0, 2.7, -8.55], 1.45, .32, o.hias?.nomor || `56-66${75 + Math.floor(rnd() * 25)}`); }
function hiasTanker(isi, o, rnd) { hiasEkor(isi, [[-.3, 5.2, -21.3], [.3, 12.7, -12.4]], [0, 7.2, -17.8], 3.4, .8, o.hias?.nomor || `${57 + Math.floor(rnd() * 3)}-${String(1400 + Math.floor(rnd() * 99)).padStart(4, '0')}`); }
function hiasPenumpang(isi, o, rnd) { hiasEkor(isi, [[-.3, 4.1, -16.2], [.3, 9.2, -9.5]], [0, 5.4, -13.6], 3.4, .75, o.hias?.reg || `N${6100 + Math.floor(rnd() * 899)}C`); }
function hiasPesawat(isi, o, rnd) { hiasEkor(isi, [[-.15, .5, -4.7], [.15, 1.45, -3.3]], [0, .85, -4.13], .5, .13, o.hias?.nomor || `42-${10000 + Math.floor(rnd() * 89999)}`, {tebal: .1}); }
function hiasHeli(isi, o, rnd) { hiasEkor(isi, [[-.2, 2.1, -7.7], [.2, 4.0, -5.8]], [0, 2.9, -6.98], .58, .15, o.hias?.nomor || `66-${16000 + Math.floor(rnd() * 999)}`, {tebal: .1}); }
/* hangar (kit-lingkungan): daun pintu geser r_daun0..5 di 3 rel; k 0 = tertutup, 1 = terbuka 18,4 m (daun 1–4 ditumpuk ke 0 / 5).
   Panggil di kode frame (part baru ada setelah GLB termuat). */
function bukaHangar(H, k) { const P = H.userData.parts || {}; [[1, -1], [2, -2], [3, 2], [4, 1]].forEach(([i, n]) => { const d = P['daun' + i]; if (!d) return;
  if (d.userData.x0 === undefined) d.userData.x0 = d.position.x; d.position.x = d.userData.x0 + n * 4.6 * k; }); }
/* bioskop Rialto (kit-teater, ep 024; desain hias dari draf GPT): reader board, 2 poster, nomor 812.
   o.hias = {program: 'BARIS', poster: [[judul, sub, '#warna'], [..]]}. Program film Feb 1942 belum diverifikasi → teks generik.
   Lampu marquee = part 'lamps' (skyglass): bioskopNyala(B, k) di kode frame, k 0 = mati (blackout), 1 = menyala penuh. */
function hiasBioskop(isi, o) { const F = HIAS_FONT();
  const sign = HIAS_TEX(2048, 128, (x, W, H) => { x.fillStyle = '#E5D8B5'; x.fillRect(0, 0, W, H); x.fillStyle = '#372F2A';
    hiasTeks(x, o.hias?.program || 'FEATURE PICTURES    \u2022    NEWSREEL', W / 2, H / 2, W * .92, 78, p => `400 ${p}px '${F.j}', Georgia`);
    x.strokeStyle = '#7E674E'; x.lineWidth = 3; for (let y = 8; y < H; y += 36) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); } });
  const board = hiasStiker(isi, sign, 17.35, .93, [0, 4.25, 16.565], {kasar: .58}); board.name = 'bioskop-reader';
  board.material.emissive = new THREE.Color('#FFF1C8'); board.material.emissiveMap = sign; board.material.emissiveIntensity = 0;
  const PO = o.hias?.poster || [['MOTION', 'PICTURES', '#99402D'], ['WORLD', 'NEWS', '#244C60']];
  [-7.6, 7.6].forEach((xx, k) => { const [head, sub, col] = PO[k] || PO[0];
    const tex = HIAS_TEX(512, 768, (x, W, H) => { x.fillStyle = '#D9C79C'; x.fillRect(0, 0, W, H); x.fillStyle = col; x.fillRect(18, 18, W - 36, H - 36);
      x.strokeStyle = '#E1BB71'; x.lineWidth = 8; x.strokeRect(34, 34, W - 68, H - 68);
      x.fillStyle = '#ECD59F'; x.beginPath(); x.arc(W / 2, H * .36, 112, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#25262A'; x.beginPath(); x.arc(W / 2, H * .32, 45, 0, Math.PI * 2); x.fill(); x.beginPath(); x.ellipse(W / 2, H * .48, 90, 105, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#F1DFBA'; hiasTeks(x, head + '\n' + sub, W / 2, H * .74, W * .75, 67, p => `400 ${p}px '${F.j}', Georgia`);
      hiasTeks(x, 'AT THE RIALTO', W / 2, H * .92, W * .8, 25, p => `800 ${p}px '${F.s}', Arial`); });
    hiasStiker(isi, tex, 1.16, 1.99, [xx, 1.65, 13.005], {kasar: .65}).name = 'bioskop-poster'; });
  const adr = HIAS_TEX(512, 128, (x, W, H) => { x.fillStyle = '#DBC287'; hiasTeks(x, '812', W / 2, H / 2, W * .9, 88, p => `400 ${p}px '${F.j}', Georgia`); });
  hiasStiker(isi, adr, .65, .2, [0, 3.17, 12.7]).name = 'bioskop-nomor'; }
function bioskopNyala(B, k) { B.userData.malam(k); const L = (B.userData.parts || {}).lamps;
  if (L) L.traverse(m => { if (m.isMesh && m.material.emissive) m.material.emissiveIntensity = .12 + 2.1 * k; });
  B.traverse(m => { if (m.name === 'bioskop-reader') m.material.emissiveIntensity = .45 * k; }); }
/* --- pertahanan udara (024, tools/forma/kit-artileri.mjs) ---
   Opsi poros + anak untuk formaAktor: Object.assign({...}, ARTILERI_OPSI['lampu-sorot']).
   meriam-antipesawat: parts.putar.rotation.y = arah, parts.laras.rotation.x = -elevasi (maks ±55°).
   lampu-sorot: parts.putar.rotation.y = arah, parts.kepala.rotation.x = -dongak; sorotNyala(B, k) menyalakan lensa + berkas cahaya
   (kerucut aditif 90 m yang memudar, ikut kepala). k 0 = padam, 1 = penuh. */
const ARTILERI_OPSI = {
  'meriam-antipesawat': {poros: {putar: [0, .7, 0], laras: [0, 1.95, -.35]}, anak: {laras: 'putar'}},
  'lampu-sorot': {poros: {putar: [0, .83, 0], kepala: [0, 2, 0]}, anak: {kepala: 'putar'}},
  'meriam-rel-raksasa': {poros: {laras: [0, 7.2, -1]}},   // 027: parts.laras.rotation.x = -elevasi (maks 38°)
  'senapan-bolt': {poros: {baut: [0, .045, -.07]}}};   // kokang: parts.baut.rotation.z = -sudut (maks 90°), lalu parts.baut.position.z -= tarik (maks .10)
function sorotNyala(B, k, o = {}) { const K = (B.userData.parts || {}).kepala; if (!K) return;
  K.traverse(m => { if (m.isMesh && m.name === 'skyglass') m.material.emissiveIntensity = .02 + 6 * k; });
  let S = K.userData.berkas;
  if (!S) { const pj = o.panjang || 90, g = new THREE.CylinderGeometry(.7 + pj * .028, .7, pj, 40, 12, true); g.translate(0, pj / 2, 0); g.rotateX(Math.PI / 2);
    const pos = g.attributes.position, c = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) { const v = Math.pow(1 - pos.getZ(i) / pj, 1.6); c[i * 3] = .78 * v; c[i * 3 + 1] = .88 * v; c[i * 3 + 2] = v; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    S = K.userData.berkas = new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false}));
    S.name = 'berkas'; S.position.set(0, 0, .53); S.castShadow = S.receiveShadow = false; S.renderOrder = 5; K.add(S); }
  S.visible = k > .01; S.material.opacity = (o.terang ?? .11) * k; }
/* --- pustaka 029–038 (tools/forma/kit-roket.mjs, kit-armada.mjs, kit-benda2.mjs): formaAktor(kunci, PUSTAKA2_OPSI[kunci]) ---
   kapal-perang-1896: parts.meriam1/meriam2.rotation.y = arah; turunkan aktor 5 m (sarat). kapal-selam-whiskey: parts.prop1/prop2.rotation.z; garis air 4,5 m.
   roket-saturnus: parts.tahap1/tahap2.position.y turun = pisah tingkat. silo-roket: parts.tutup.position.z -= 6 membuka; roket-komando ditaruh di (0, 1.2, 0).
   motor-mini: parts.setang.rotation.y = belok, rodad/rodab.rotation.x. anjing-jaga: parts.kepala / parts.ekor. tiang-bendera: parts.bendera. */
const PUSTAKA2_OPSI = {
  'kapal-perang-1896': {poros: {meriam1: [0, 9.6, 33], meriam2: [0, 8.6, -34]}},
  'motor-mini': {poros: {setang: [0, .6, .31]}},
  'anjing-jaga': {poros: {kepala: [0, .55, .22], ekor: [0, .52, -.4]}},
  'tiang-bendera': {poros: {bendera: [0, 12.6, 0]}}};
/* --- lokomotif-uap (027, tools/forma/kit-kereta.mjs): formaAktor('lokomotif-uap', LOKO_OPSI) ---
   lokoJalan(B, a): a = sudut roda penggerak (radian, positif = maju). Memutar 3 gandar penggerak + 2 gandar bogi, menggeser batang kopel
   melingkar, dan menggerakkan batang penggerak + kepala silang supaya tetap tersambung ke pin roda tengah. Jarak tempuh = a × 0,9 m. */
const LOKO_OPSI = {poros: {utama: [0, .9, 1.75]}};
function lokoJalan(B, a) { const P = B.userData.parts || {}; if (!P.kopel) return; const c = .3, zp = -.6, zk0 = 1.75;
  ['d0', 'd1', 'd2'].forEach(k => { if (P[k]) P[k].rotation.x = a; }); ['b0', 'b1'].forEach(k => { if (P[k]) P[k].rotation.x = a * 2; });
  const U = B.userData.loko0 || (B.userData.loko0 = {k: P.kopel.position.clone(), u: P.utama.position.clone(), s: P.silang.position.clone()});
  const dy = c - c * Math.cos(a), dz = -c * Math.sin(a); P.kopel.position.set(U.k.x, U.k.y + dy, U.k.z + dz);
  const Lr = Math.hypot(c, zk0 - zp), py = -c * Math.cos(a), pz = zp - c * Math.sin(a), zk = pz + Math.sqrt(Lr * Lr - py * py);
  P.utama.position.z = U.u.z + zk - zk0; P.utama.rotation.x = Math.atan2(pz - zk, py) - Math.atan2(zp - zk0, -c); P.silang.position.z = U.s.z + zk - zk0; }
const FORMA_HIAS = {'papan-permainan': hiasPapanMain, 'perabot-lemari-buku': hiasBuku, 'perabot-jam-dinding': hiasJam, 'perabot-telepon': hiasTelepon,
  'perabot-mesin-tik': hiasMesinTik, 'perabot-peta-dinding': hiasPetaDinding, 'perabot-papan-tulis': hiasPapanTulis, 'perabot-arsip': hiasArsip, 'perabot-radio': hiasRadio,
  'perabot-meja-kantor': hiasMejaKantor, 'perabot-meja-rapat': hiasMejaRapat, 'perabot-karpet': hiasKarpet,
  'barang-peti': hiasPeti, 'barang-peti-kecil': hiasPeti, 'barang-peti-besar': hiasPeti, 'barang-amunisi': hiasAmunisi, 'barang-kardus': hiasKardus, 'barang-kardus-buka': hiasKardus,
  'barang-drum': hiasDrum, kaset: hiasKaset, 'pemutar-pita': hiasPita, 'map-rahasia': hiasMap,
  'kapal-kargo': hiasKargo, 'kapal-dazzle': hiasDazzle, 'kapal-tambang': hiasTambang, 'kapal-selam': hiasSelam, 'kapal-roro': hiasRoro, 'kapal-patroli': hiasPatroli, ekranoplan: hiasEkranoplan,
  'jet-hitam': hiasJetHitam, 'jet-siluman': hiasJetSiluman, 'jet-intai': hiasJetIntai, 'jet-tanker': hiasTanker, 'pesawat-penumpang': hiasPenumpang, pesawat: hiasPesawat, heli: hiasHeli, 'bioskop-rialto': hiasBioskop};

/* Kota LA 1942 — tanda generik (bukan merek), program khusus lewat o.hias. */
function hiasPapanKota(isi, teks, w, h, pos, o={}) {
 const F=HIAS_FONT(), tex=HIAS_TEX(1536,Math.max(80,Math.round(1536*h/w)),(x,W,H)=>{
  x.fillStyle=o.bg||'#42352c';x.fillRect(0,0,W,H);x.fillStyle=o.fg||'#eadcba';
  hiasTeks(x,teks,W/2,H/2,W*.94,H*.74,p=>'800 '+p+'px "'+F.s+'", Arial');
 });
 return hiasStiker(isi,tex,w,h,pos,{ry:o.ry||0,kasar:.7});
}
function hiasKafetariaBroadway(isi,o,rnd){
 const H=o.hias||{};
 hiasPapanKota(isi,H.nama||'BROADWAY CAFETERIA',10.2,.37,[0,9.63,9.245],{bg:'#b9ad92',fg:'#302c27'});
 hiasPapanKota(isi,H.kanopi||'CAFETERIA',4.10,.26,[0,3.66,11.185]);
 for(const x of [-5.35,5.35]){
  const tx=HIAS_TEX(384,768,(c,W,Hh)=>{c.fillStyle='#d2bd8d';c.fillRect(0,0,W,Hh);c.fillStyle='#773e2d';c.fillRect(15,15,W-30,Hh-30);
   c.fillStyle='#eedfc0';hiasTeks(c,H.menu||'HOT MEALS\nCOFFEE\nPIE',W/2,Hh*.42,W*.80,72,p=>'bold '+p+'px Georgia');hiasTeks(c,'DAILY',W/2,Hh*.84,W*.8,39,p=>p+'px Georgia');});
  hiasStiker(isi,tx,.57,1.19,[x,1.90,9.115]);
 }
}
function hiasGedungSudutModerne(isi,o,rnd){
 const H=o.hias||{};
 hiasPapanKota(isi,H.menara||'MEDICAL',1.82,2.9,[8.705,11.65,5.7],{ry:Math.PI/2,bg:'#15372f',fg:'#eadfc3'});
 hiasPapanKota(isi,H.menara||'MEDICAL',1.82,2.9,[7.495,11.65,5.7],{ry:-Math.PI/2,bg:'#15372f',fg:'#eadfc3'});
 hiasPapanKota(isi,H.kantor||'DENTAL OFFICES',9.4,.55,[-2,7.18,9.515],{bg:'#d2cbb5',fg:'#403d34'});
 hiasPapanKota(isi,H.toko||'DRUG STORE',9.4,.35,[-2,3.55,9.735],{bg:'#d2cbb5',fg:'#403d34'});
 hiasPapanKota(isi,H.samping||'PHARMACY',8.7,.36,[9.215,3.55,-2],{ry:Math.PI/2,bg:'#d2cbb5',fg:'#403d34'});
}
function kotaNyala(B,k){
 B.userData.malam(k);
 const P=(B.userData.parts||{}).lamps;
 if(P)P.traverse(m=>{if(m.isMesh&&m.material.emissive){m.material.emissiveIntensity=2.1*k;}});
}
FORMA_HIAS['fasad-kafetaria-broadway']=hiasKafetariaBroadway;
FORMA_HIAS['gedung-sudut-moderne']=hiasGedungSudutModerne;


// LA 1942 batch gedung: tulisan generik, override episode via o.hias.
function hiasTokoFotoDeco(isi,o){
 // Keep the lens permanently dark; only the small surrounding lamp nodes light up.
 const lens=isi.userData.parts?.lensa;
 if(lens)lens.traverse(m=>{if(m.isMesh&&m.material){const a=isi.userData.nyalaMat;const i=a.indexOf(m.material);if(i>=0)a.splice(i,1);m.material.emissive?.setHex(0);m.material.emissiveIntensity=0;}});
 hiasPapanKota(isi,o.hias?.nama||'PHOTO SUPPLIES',8.9,.65,[0,4.91,6.195],{bg:'#282a29',fg:'#eadfc3'});}
function hiasHotelBata(isi,o){hiasPapanKota(isi,o.hias?.nama||'CITY HOTEL',3.39,.40,[0,3.87,8.675]);}
function hiasMenaraDecoLA(isi,o){hiasPapanKota(isi,o.hias?.nama||'OFFICES',6.8,.47,[0,4.52,12.175]);}
function hiasKomersialPrewarLA(isi,o){hiasPapanKota(isi,o.hias?.kiri||'BOOKS & STATIONERY',5.35,.39,[-6.9,3.97,10.675]);hiasPapanKota(isi,o.hias?.kanan||'TAILOR & CLOTHING',5.35,.39,[6.9,3.97,10.675]);}
Object.assign(FORMA_HIAS,{'fasad-toko-foto-deco':hiasTokoFotoDeco,'gedung-hotel-bata':hiasHotelBata,'gedung-menara-deco-la':hiasMenaraDecoLA,'gedung-komersial-prewar-la':hiasKomersialPrewarLA});
// P9 Cod Wars only: generic lettering on modeled signboards, no national insignia.
function hiasPapanCodwars(isi, teks, w, h, pos) {
  const F = HIAS_FONT();
  const tex = HIAS_TEX(1024, 160, (x, W, H) => {
    x.fillStyle = '#D6C9A9';
    x.fillRect(0, 0, W, H);
    x.strokeStyle = '#504938';
    x.lineWidth = 5;
    x.strokeRect(8, 8, W - 16, H - 16);
    x.fillStyle = '#282C28';
    hiasTeks(x, teks, W / 2, H / 2, W * .90, 90, p => '800 ' + p + "px '" + F.s + "', Arial");
  });
  return hiasStiker(isi, tex, w, h, pos, {kasar: .85});
}
function hiasGudangCodwars(isi, o) {
  hiasPapanCodwars(isi, o.hias?.judul || 'FISH MERCHANTS', 3.94, .53, [0, 4.68, 10.272]);
}
function hiasRadarCodwars(isi, o) {
  hiasPapanCodwars(isi, o.hias?.judul || 'SERVICE', 1.36, .30, [0, 2.52, 2.302]);
}
function codwarsNyala(aktor, k) {
  aktor.userData.malam(k);
  const lamps = aktor.userData.parts?.lamps;
  if (!lamps) return;
  lamps.traverse(m => {
    if (m.isMesh && m.material.emissive) m.material.emissiveIntensity = 1.6 * k;
  });
}
FORMA_HIAS['gudang-ikan-inggris'] = hiasGudangCodwars;
FORMA_HIAS['menara-radar-kubah'] = hiasRadarCodwars;
// P10 / 026 — generic period lettering and instrument faces. Geometry and renderer unchanged.
function hiasPapanYogya(isi, teks, w, h, pos, gelap=false) {
  const F=HIAS_FONT();
  const tex=HIAS_TEX(1024,160,(x,W,H)=>{
    x.clearRect(0,0,W,H);
    x.fillStyle=gelap?'#E8D8B1':'#35322B';
    hiasTeks(x,teks,W/2,H/2,W*.92,108,p=>'800 '+p+"px '"+F.s+"', Arial");
  });
  return hiasStiker(isi,tex,w,h,pos,{kasar:.82});
}
function hiasHotelYogya(isi,o) {
  hiasPapanYogya(isi,o.hias?.judul||'HOTEL TOEGOE',6.2,.42,[0,4,8.606]);
}
function hiasPosYogya(isi,o) {
  hiasPapanYogya(isi,o.hias?.judul||'POSTKANTOOR',5.8,.48,[0,7.67,7.889]);
}
function hiasTokoYogya(isi,o) {
  hiasPapanYogya(isi,o.hias?.judul||'TOKO KELONTONG',5.65,.46,[0,3.84,4.506],true);
}
function hiasRadioPerjuangan(isi,o) {
  for(let i=0;i<3;i++) {
    const tex=HIAS_TEX(256,256,(x,W,H)=>{
      x.clearRect(0,0,W,H);
      x.fillStyle='#D9CAA6';
      x.beginPath(); x.arc(128,128,123,0,Math.PI*2); x.fill();
      x.strokeStyle='#4C4638'; x.lineWidth=3;
      for(let n=0;n<11;n++) {
        const a=Math.PI+(n/10)*Math.PI;
        x.beginPath(); x.moveTo(128+Math.cos(a)*94,144+Math.sin(a)*94);
        x.lineTo(128+Math.cos(a)*110,144+Math.sin(a)*110); x.stroke();
      }
      x.strokeStyle='#902E22'; x.lineWidth=4;
      x.beginPath(); x.moveTo(128,144); x.lineTo(86+28*i,67); x.stroke();
    });
    hiasStiker(isi,tex,.108,.108,[[-.19,.02,.23][i],.389,.269],{kasar:.68});
  }
}
function yogyaNyala(g,k) {
  g.userData.malam(k);
  const L=g.userData.parts?.lamps;
  if(L)L.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=1.6*k});
}
function yogyaBukaToko(g,k) {
  const p=g.userData.parts;
  for(const [id,a] of [['daun0',-1.45],['daun1',2.9],['daun2',-2.9],['daun3',1.45]]) {
    if(p[id])p[id].rotation.y=a*k;
  }
}
FORMA_HIAS['gedung-hotel-toegoe']=hiasHotelYogya;
FORMA_HIAS['gedung-kantor-pos-yogya']=hiasPosYogya;
FORMA_HIAS['fasad-toko-malioboro']=hiasTokoYogya;
FORMA_HIAS['perabot-radio-perjuangan']=hiasRadioPerjuangan;
// P11 / 028: asset-only helpers. No changes to existing materials, lighting or postprocess.
function turtleNyala(g,k) {
  g.userData.malam(k);
  const lamps=g.userData.parts?.lamps;
  if(lamps)lamps.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=1.6*k});
}
function turtleBukaLemari(g,k) {
  const p=g.userData.parts;
  if(p.daun0)p.daun0.rotation.y=-1.35*k;
  if(p.daun1)p.daun1.rotation.y=1.35*k;
}
// --- Episode 032: layer hias, tanpa perubahan renderer ---
function hiasStopwatch032(isi,o){
  const tex=HIAS_TEX(512,512,(x,W,H)=>{
    x.fillStyle='#e9e2d0';x.fillRect(0,0,W,H);
    x.fillStyle='#222';x.textAlign='center';x.textBaseline='middle';x.font='700 37px Georgia';
    for(let i=0;i<12;i++){const a=i*Math.PI/6;x.fillText(String(i===0?60:i*5),256+Math.sin(a)*175,256-Math.cos(a)*175);}
    x.font='600 22px Georgia';x.fillText('SECONDS',256,330);
  });
  hiasStiker(isi,tex,.085,.085,[0,.02715,0],{atas:true,kasar:.7});
}
function hiasEnigma032(isi,o){
  const letters=['QWERTZUIO','ASDFGHJK','PYXCVBNML'];
  for(let row=0;row<3;row++)for(let j=0;j<letters[row].length;j++){
    const ch=letters[row][j],xx=(j-(letters[row].length-1)/2)*.033;
    const tex=HIAS_TEX(96,96,(x,W,H)=>{x.fillStyle='#242422';x.fillRect(0,0,W,H);x.fillStyle='#eee7cf';x.font='700 65px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,W/2,H/2);});
    hiasStiker(isi,tex,.014,.014,[xx,.144,-(-.116+row*.035)],{atas:true,kasar:.65});
  }
}
function hiasKoran032(isi,o){
  const tex=HIAS_TEX(1024,730,(x,W,H)=>{
    x.fillStyle='#dfd5bc';x.fillRect(0,0,W,H);x.fillStyle='#29251e';x.textAlign='center';x.font='700 76px Georgia';x.fillText(o.hias?.judul||'THE DAILY NEWS',W/2,92);
    x.fillRect(40,115,W-80,5);x.font='700 44px Georgia';x.fillText('CROSSWORD CHALLENGE',W/2,176);
    for(let c=0;c<3;c++)for(let j=0;j<18;j++){const w=240-((j*17+c*13)%55);x.fillRect(48+c*320,210+j*26,w,3);}
    x.strokeStyle='#29251e';for(let i=0;i<=9;i++){x.beginPath();x.moveTo(720+i*25,440);x.lineTo(720+i*25,665);x.stroke();x.beginPath();x.moveTo(720,440+i*25);x.lineTo(945,440+i*25);x.stroke();}
  });
  hiasStiker(isi,tex,.39,.278,[0,.0842,0],{atas:true,kasar:.9});
}
function hiasLapak032(isi,o){
  const tex=HIAS_TEX(768,128,(x,W,H)=>{x.fillStyle='#d9cfad';x.fillRect(0,0,W,H);x.fillStyle='#26322b';x.font='700 82px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('NEWSPAPERS',W/2,H/2);});
  hiasStiker(isi,tex,1.32,.20,[0,1.72,-.301],{kasar:.8});
  const board=HIAS_TEX(768,320,(x,W,H)=>{x.fillStyle='#ddd2b3';x.fillRect(0,0,W,H);x.fillStyle='#272521';x.font='700 74px Georgia';x.textAlign='center';x.fillText('CROSSWORD',W/2,120);x.fillText('CHALLENGE',W/2,220);});
  hiasStiker(isi,board,.98,.41,[0,.56,.385],{kasar:.9});
}
function hiasBilik032(isi,o){
  const tex=HIAS_TEX(512,128,(x,W,H)=>{x.fillStyle='#e7dfc9';x.fillRect(0,0,W,H);x.fillStyle='#282521';x.font='700 68px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('TELEPHONE',W/2,H/2);});
  // All four transom signs remain fixed when the door opens.
  hiasStiker(isi,tex,.65,.15,[0,2.02,.496],{kasar:.7});
  for(const [x,z,ry] of [[.496,0,Math.PI/2],[0,-.496,Math.PI],[-.496,0,-Math.PI/2]])hiasStiker(isi,tex,.65,.15,[x,2.02,z],{ry,kasar:.7});
}
function stopwatchPutar032(B,detik){const p=B.userData.parts;if(p.jarum)p.jarum.rotation.y=detik*Math.PI/30;if(p.menit)p.menit.rotation.y=detik*Math.PI/1800;}
function lampu032(B,k){const p=B.userData.parts.lamps;if(p)p.traverse(m=>{if(m.isMesh&&m.name==='skyglass')m.material.emissiveIntensity=1.4*k;});}
Object.assign(FORMA_HIAS,{'barang-stopwatch-klasik':hiasStopwatch032,'barang-mesin-enigma':hiasEnigma032,'barang-tumpuk-koran':hiasKoran032,'barang-lapak-koran-london':hiasLapak032,'barang-bilik-telepon-london':hiasBilik032});
// Episode 033: display poses only.
function vasaKemudi033(B,a){const p=B.userData.parts.rudder;if(p)p.rotation.y=Math.max(-.20,Math.min(.20,a));}
function motorMiniGulir033(B,a){const p=B.userData.parts;for(const id of ['fl','rl'])if(p[id])p[id].rotation.x=a;}
 // Episode 034: text decals and tabletop prop poses, no renderer changes.
 function hiasPeti034(isi,o){
   const tex=HIAS_TEX(768,200,(x,W,H)=>{x.fillStyle='#ddd4b6';x.fillRect(0,0,W,H);x.fillStyle='#292722';x.font='700 77px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SUKU CADANG',W/2,H/2);});
   hiasStiker(isi,tex,.68,.165,[0,.28,.355],{kasar:.9});
 }
 function hiasBengkel034(isi,o){
   const tex=HIAS_TEX(768,350,(x,W,H)=>{x.fillStyle='#9e2722';x.fillRect(0,0,W,H);x.fillStyle='#eee8d9';x.font='700 128px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('BENGKEL',W/2,H*.30);x.fillText('TUTUP',W/2,H*.73);});
   hiasStiker(isi,tex,.30,.134,[0,.125,.017],{kasar:.85});
 }
 Object.assign(FORMA_HIAS,{'barang-peti-suku-cadang':hiasPeti034,'barang-papan-bengkel-tutup':hiasBengkel034});
 function motorMiniPose034(B,a,k){const p=B.userData.parts;for(const id of ['fl','rl'])if(p[id])p[id].rotation.x=a;if(p.panel){const init=B.userData.panel034||(B.userData.panel034=p.panel.position.clone());p.panel.position.copy(init);p.panel.position.x+=Math.max(0,Math.min(1,k))*.035;}}
 function petiPose034(B,a){const p=B.userData.parts.tutup;if(p)p.rotation.x=Math.max(-.2,Math.min(.2,a));}
// Episode 035 — dedicated hias and generic illustration poses.
function hiasKantor035(isi,o){
 const tex=HIAS_TEX(768,144,(x,W,H)=>{x.fillStyle='#292722';x.fillRect(0,0,W,H);x.fillStyle='#eee6d3';x.font='700 88px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('KONSULAT',W/2,H/2);});
 hiasStiker(isi,tex,2.9,.46,[0,3.65,3.615],{kasar:.8});
}
function hiasJam035(isi,o){
 const tex=HIAS_TEX(512,512,(x,W,H)=>{x.fillStyle='#eae2ce';x.fillRect(0,0,W,H);x.strokeStyle='#332b22';x.lineWidth=8;x.beginPath();x.arc(256,256,225,0,Math.PI*2);x.stroke();x.fillStyle='#302b24';x.textAlign='center';x.textBaseline='middle';x.font='700 40px Georgia';for(let j=1;j<=12;j++){const a=j*Math.PI/6;x.fillText(String(j),256+185*Math.sin(a),256-185*Math.cos(a));}});
 for(let a=0;a<4;a++){const q=a*Math.PI/2;hiasStiker(isi,tex,2.55,2.55,[2.515*Math.sin(q),11.15,2.515*Math.cos(q)],{ry:q,kasar:.8});}
}
function jamPose035(B,h,m){const p=B.userData.parts;for(let a=0;a<4;a++){const q=a*Math.PI/2,axis=V3(Math.sin(q),0,Math.cos(q));if(p['hour'+a])p['hour'+a].quaternion.setFromAxisAngle(axis,-h);if(p['minute'+a])p['minute'+a].quaternion.setFromAxisAngle(axis,-m);}}
function hiasTagihan035(isi,o){
 const tex=HIAS_TEX(500,1000,(x,W,H)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,W,H);x.fillStyle='#2b251d';x.textAlign='center';x.font='700 65px Georgia';x.fillText('TAGIHAN',250,100);x.font='700 30px Georgia';x.fillText('BIAYA PERANG — ILUSTRASI',250,155);x.fillRect(40,190,420,4);x.textAlign='left';x.font='35px Georgia';['Biaya administrasi','Biaya transportasi','Biaya logistik','Biaya lain-lain'].forEach((s,j)=>{x.fillText(s,42,285+j*115);x.fillRect(45,305+j*115,400,2);});x.font='700 48px Georgia';x.fillText('TOTAL:  ?',42,840);});
 hiasStiker(isi,tex,.25,.53,[0,.00415,0],{atas:true,kasar:.9});
}
function hiasLapangan035(isi,o){
 const tex=HIAS_TEX(600,400,(x,W,H)=>{x.fillStyle='#55873b';x.fillRect(0,0,W,H);x.strokeStyle='#f5f3e6';x.lineWidth=5;x.strokeRect(18,18,564,364);x.beginPath();x.moveTo(300,18);x.lineTo(300,382);x.stroke();x.beginPath();x.arc(300,200,52,0,Math.PI*2);x.stroke();x.strokeRect(18,115,90,170);x.strokeRect(492,115,90,170);});
 hiasStiker(isi,tex,.59,.39,[0,.0342,0],{atas:true,kasar:.9});
}
function papanBanding035(B,k){const p=B.userData.parts;for(const id of ['bar0','bar1'])if(p[id])p[id].scale.y=Math.max(.15,Math.min(1,k));}
function lampuZanzibar035(B,k){const p=B.userData.parts.lamps;if(p)p.traverse(m=>{if(m.isMesh&&m.name==='skyglass')m.material.emissiveIntensity=1.4*k;});}
Object.assign(FORMA_HIAS,{'fasad-kantor-kolonial-zanzibar':hiasKantor035,'menara-jam-pesisir-klasik':hiasJam035,'barang-tagihan-klasik':hiasTagihan035,'barang-papan-banding-sepakbola':hiasLapangan035});
// Episode 036 — checkered bedding cloth on decorative display only.
function hiasKainColditz036(isi,o){
 const tex=HIAS_TEX(256,256,(x,W,H)=>{for(let j=0;j<8;j++)for(let i=0;i<8;i++){x.fillStyle=(i+j)%2?'#eeeae0':'#41639b';x.fillRect(i*W/8,j*H/8,W/8+1,H/8+1);}});
 tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
 isi.traverse(m=>{
  if(!m.isMesh||m.name!=='canvas')return;
  // Consistent scenic checker size regardless of default canvas UV scale.
  const p=m.geometry.attributes.position,n=m.geometry.attributes.normal,uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));
   const a=ay>ax&&ay>az?x:ax>az?z:x,b=ay>ax&&ay>az?z:y;
   uv[i*2]=a/1.6;uv[i*2+1]=b/1.6;
  }
  m.geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  m.material=m.material.clone();m.material.map=tex;m.material.color.set(0xffffff);m.material.needsUpdate=true;
 });
}
FORMA_HIAS['pesawat-layang-colditz-pajangan']=hiasKainColditz036;
// Episode 037 — isolated decorative light state, no renderer changes.
function lampuProperti037(B,k){
 const p=B.userData.parts.lamps;
 if(!p)return;
 const v=Math.max(0,Math.min(1,k));
 p.visible=B.name!=='barang-lilin-penghormatan'||v>0;
 p.traverse(m=>{if(m.isMesh&&m.name==='skyglass')m.material.emissiveIntensity=1.6*v;});
}
// Episode 038 — fictional civilian displays and analogy props, not a system interface.
function hiasCRT038(isi,o){
 const tex=HIAS_TEX(640,480,(x,W,H)=>{
  x.fillStyle='#10271b';x.fillRect(0,0,W,H);
  x.fillStyle='#82c797';x.font='700 36px monospace';x.textAlign='left';
  x.fillText('ARSIP DIGITAL',48,86);x.fillRect(48,106,544,3);
  x.font='26px monospace';x.fillText('ILUSTRASI SEJARAH',48,167);
  x.fillText('ERA 1980-AN',48,226);x.fillText('> _',48,323);
  x.globalAlpha=.12;for(let y=0;y<H;y+=5)x.fillRect(0,y,W,1);x.globalAlpha=1;
 });
 hiasStiker(isi,tex,.382,.278,[0,.254,.174],{kasar:.85});
}
function hiasAwasAnjing038(isi,o){
 const tex=HIAS_TEX(768,420,(x,W,H)=>{
  x.fillStyle='#e8dfc7';x.fillRect(0,0,W,H);
  x.strokeStyle='#383025';x.lineWidth=12;x.strokeRect(15,15,W-30,H-30);
  x.fillStyle='#392d24';x.textAlign='center';x.textBaseline='middle';x.font='900 136px Arial';
  x.fillText('AWAS',W/2,H*.30);x.fillText('ANJING',W/2,H*.71);
 });
 hiasStiker(isi,tex,.87,.45,[0,1.43,.069],{kasar:.9});
}
function hiasKoran038(isi,o){
 const tex=HIAS_TEX(750,1000,(x,W,H)=>{
  x.fillStyle='#e9dfc7';x.fillRect(0,0,W,H);
  x.fillStyle='#332c24';x.textAlign='center';x.font='700 78px Georgia';x.fillText('ARSIP 1993',W/2,105);
  x.fillRect(35,126,W-70,5);x.font='700 29px Georgia';x.fillText('ILUSTRASI — BUKAN KORAN ASLI',W/2,178);
  x.font='700 57px Georgia';x.fillText('RAHASIA PERANG',W/2,260);x.fillText('DINGIN',W/2,322);
  x.fillStyle='#6d6b60';x.fillRect(40,365,305,235);
  x.fillStyle='#969080';for(let c=0;c<3;c++)for(let r=0;r<19;r++){if(c<1&&r<8)continue;x.fillRect(45+c*238,370+r*29,208-(r%4)*12,6);}
 });
 hiasStiker(isi,tex,.414,.554,[0,.0128,0],{atas:true,kasar:.9});
}
function lampuPeringatan038(B,k){
 const p=B.userData.parts.lamps;if(!p)return;
 const v=Math.max(0,Math.min(1,k));
 p.traverse(m=>{if(m.isMesh&&m.name==='skyglass')m.material.emissiveIntensity=1.5*v;});
}
Object.assign(FORMA_HIAS,{'perabot-terminal-crt-retro':hiasCRT038,'barang-papan-awas-anjing':hiasAwasAnjing038,'barang-koran-sejarah-1993':hiasKoran038});
