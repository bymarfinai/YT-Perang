/* ============ [kit] ALAT MEJA PERANG: gunting, pion bunker, peta kertas berlubang ============
   Skala meja (1 = 1 m; peta 84 × 60 cm). Semua generik, tanpa lambang/tulisan merek.
   Butuh: THREE, C, V3, M4, rng, kanvasTex, mStd, tambah, gabung, lerp, envMeja. */

/* --- gunting penjahit ±18 cm: bilah baja poles, gagang hitam berpernis, baut poros kuningan. Tergeletak di meja (y = atas meja).
   userData.buka(sudut rad) membuka bilah; ujung bilah ke +x, poros di (0,0,0). --- */
const buatGunting = () => { const G = new THREE.Group();
  const mBilahG = mStd('#7E8286', .5, .85, {envMap: envMeja, envMapIntensity: .5}), mGagang = mStd('#121212', .32, .1, {envMap: envMeja, envMapIntensity: .8});
  const mPoros = mStd('#B88C3E', .34, .92, {envMap: envMeja, envMapIntensity: .9});
  const separuh = (s) => { const H = new THREE.Group(); G.add(H);
    const sh = new THREE.Shape(); sh.moveTo(-.006, s * .0055); sh.lineTo(.03, s * .0068); sh.quadraticCurveTo(.08, s * .0052, .118, s * .0006); sh.lineTo(.119, 0); sh.lineTo(.03, -s * .0012); sh.lineTo(-.006, -s * .0035); sh.lineTo(-.006, s * .0055);
    const bl = new THREE.ExtrudeGeometry(sh, {depth: .0016, bevelEnabled: true, bevelSize: .0004, bevelThickness: .0004, bevelSegments: 2, curveSegments: 12}); bl.rotateX(-Math.PI / 2);
    tambah(bl, mBilahG, 0, s > 0 ? .0028 : .0008, 0, H).rotation.x = s * .2;
    const tangkai = new THREE.Shape(); tangkai.moveTo(-.004, s * .004); tangkai.lineTo(-.04, s * .011); tangkai.lineTo(-.042, s * .004); tangkai.lineTo(-.004, -s * .002);
    const tg = new THREE.ExtrudeGeometry(tangkai, {depth: .0026, bevelEnabled: true, bevelSize: .0006, bevelThickness: .0006, bevelSegments: 2}); tg.rotateX(-Math.PI / 2);
    tambah(tg, mGagang, 0, s > 0 ? .0028 : .0003, 0, H);
    const cincin = new THREE.TorusGeometry(.013, .0032, 12, 32); cincin.rotateX(Math.PI / 2); cincin.scale(1.25, 1, .85);
    tambah(cincin, mGagang, -.054, s > 0 ? .0042 : .0018, s * .016, H);
    return H; };
  const A = separuh(1), B = separuh(-1);
  tambah(new THREE.CylinderGeometry(.0034, .0034, .0062, 20), mPoros, 0, .0028, 0, G);
  tambah(new THREE.SphereGeometry(.0034, 16, 8, 0, 6.283, 0, 1.3), mPoros, 0, .0059, 0, G).scale.y = .4;
  G.userData.buka = a => { A.rotation.y = a / 2; B.rotation.y = -a / 2; }; G.userData.buka(.05);
  G.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return G; };

/* --- pion bunker: alas kayu bubut + bunker beton bundar pendek (atap menjorok, 4 celah tembak), gundukan tanah.
   Terbaca dari segala arah. Tinggi ±1,6 cm. --- */
const pionBunkerG = (() => { const alas = new THREE.LatheGeometry([[0, 0], [.0128, 0], [.0132, .0018], [.0124, .0042], [.0108, .0052], [0, .0052]].map(([a, b]) => new THREE.Vector2(a, b)), 36);
  const tanah = new THREE.LatheGeometry([[0, 0], [.0112, 0], [.0104, .0012], [.0088, .0026], [0, .0028]].map(([a, b]) => new THREE.Vector2(a, b)), 36);
  const badan = new THREE.LatheGeometry([[0, 0], [.0084, 0], [.0082, .0042], [.0076, .0062], [0, .0062]].map(([a, b]) => new THREE.Vector2(a, b)), 36);
  const atap = new THREE.LatheGeometry([[0, 0], [.0096, 0], [.0098, .0006], [.0094, .0016], [.0078, .0026], [.004, .0031], [0, .0032]].map(([a, b]) => new THREE.Vector2(a, b)), 36);
  const L = [[alas, M4(), '#7A4C2A'], [tanah, M4().makeTranslation(0, .0052, 0), '#5C5840'], [badan, M4().makeTranslation(0, .0052, 0), '#9C998F'], [atap, M4().makeTranslation(0, .0052 + .0062, 0), '#8A877E']];
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .4; L.push([new THREE.BoxGeometry(.0016, .0013, .0042), M4().makeRotationY(-a).premultiply(M4().makeTranslation(Math.cos(a) * .0079, .0052 + .0047, Math.sin(a) * .0079)), '#0E0E0E']); }
  return gabung(L); })();
const mPionBunker = mStd('#ffffff', .48, 0, {vertexColors: true, envMap: envMeja, envMapIntensity: .5});

/* --- lembar kertas berketebalan dengan lubang (ExtrudeGeometry). kontur & lubang: [[x,z], ...] lokal di bidang meja.
   UV dicetak dari posisi (u = x/w + .5, v = .5 - z/d) supaya cetakan peta tetap menyambung antara lembar & potongan. --- */
function lembarKertas(kontur, lubang, w, d, tebal, matCetak, matTepi) {
  const keS = ([x, z]) => new THREE.Vector2(x, -z), sh = new THREE.Shape(kontur.map(keS));
  (lubang || []).forEach(L => sh.holes.push(new THREE.Path(L.map(keS))));
  const g = new THREE.ExtrudeGeometry(sh, {depth: tebal, bevelEnabled: false, curveSegments: 1}); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, .5 - p.getZ(i) / d);
  const m = new THREE.Mesh(g, [matCetak, matTepi]); m.castShadow = false; m.receiveShadow = true; return m; }
/* garis sejajar ke dalam: tiap titik digeser `jarak` menjauhi tepi, ke arah titik pusat */
const garisDalam = (P, pusat, jarak) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], t = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...t) || 1;
  let n = [-t[1] / L, t[0] / L]; if ((pusat[0] - p[0]) * n[0] + (pusat[1] - p[1]) * n[1] < 0) n = [-n[0], -n[1]]; return [p[0] + n[0] * jarak, p[1] + n[1] * jarak]; });
const sampelGaris = (P, jarak) => { const out = []; let sisa = jarak / 2; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let s = sisa; while (s < L) { const k = s / L; out.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]); s += jarak; } sisa = s - L; } return out; };
