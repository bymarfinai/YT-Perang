/* ============ [kit] MEDAN TEMPUR (seri Opa Jenderal) ============
   Tanah tidak rata + kendaraan, tentara, dan benda yang benar-benar menapak di atasnya. Butuh THREE; kendaraan butuh forma.js.
     const MD = medanTempur({w: 60, d: 40, benih: 3, kawah: 14, gelombang: .35, datar: [[x, z, lebar, panjang, ry]], jalan: [[x, z], …]}); S.add(MD.grup);
     MD.tinggi(x, z)              tinggi tanah (persis permukaan segitiganya); MD.normal(x, z)
     MD.taruh(aktor, x, z, ry, {condong: 1, benam: .02, alas: [lebar, panjang]})   benda diam: ditaruh & dimiringkan mengikuti tanah (condong 0 = tetap tegak)
     const TK = formaAktor('tank-sedang-44', {…, jalan: true}); S.add(TK);          // jalan: true = rantai dipisah jadi sepatu hidup
     const L = lajuKendaraan(TK, MD, {lintasan: [[x, z], …], laju: 4});             // m/dtk, atau jarak: t => meter. SESUDAH formaSiap()
     tiap frame: L.pose(t)        badan mengayun di pegas, tiap roda naik-turun sendiri, roda & rantai berputar sejauh jalannya, roda depan membelok
     ukir: (x, z, h) => h baru   membentuk tanah sendiri (mis. alurSungai().ukir di kit alam)
     MD.jejak(L, warna) → jejak rantai/ban di tanah; jejak.sampai(t)
   Semua fungsi dari t (dihitung dulu di awal), jadi aman diputar maju-mundur dan dirender per frame.
   Bangunan & parit: pakai `datar` supaya tanah di bawahnya rata. Tentara: YTGerakLapis.pijakMedan (engine/gerak-lapis.js). */
const MEDAN_ACAK = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mHalus = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, mJepit = (x, a, b) => Math.min(b, Math.max(a, x));

function medanTempur({w = 60, d = 40, benih = 1, sel = .25, kawah = 12, gelombang = .35, kasar = .035, datar = [], jalan = null, lebarJalan = 3.4, hias = true, warna = {}, ukir = null} = {}) {
  const r = MEDAN_ACAK(benih * 7919 + 11), nx = Math.round(w / sel), nz = Math.round(d / sel), H = new Float32Array((nx + 1) * (nz + 1)), LUBANG = new Float32Array(H.length), JL = new Float32Array(H.length);
  // derau nilai halus
  const T = Float32Array.from({length: 65536}, r), n2 = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = mHalus(0, 1, x - i), v = mHalus(0, 1, z - j), q = (a, b) => T[((a & 255) << 8) | (b & 255)]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v - .5; };
  const K = Array.isArray(kawah) ? kawah : Array.from({length: kawah}, () => { const R = .7 + 1.9 * Math.pow(r(), 1.6); return [(r() - .5) * w * .94, (r() - .5) * d * .94, R, R * (.24 + r() * .12)]; });
  const jarakJalan = (x, z) => { let m = 1e9; for (let i = 1; i < jalan.length; i++) { const [ax, az] = jalan[i - 1], [bx, bz] = jalan[i], u = mJepit(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2 || 1), 0, 1); m = Math.min(m, Math.hypot(x - ax - u * (bx - ax), z - az - u * (bz - az))); } return m; };
  const dasar = (x, z) => gelombang * (n2(x / 9 + 3, z / 9 + 7) * 2 + n2(x / 3.7 + 41, z / 3.7 + 17) * .8);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = i * sel - w / 2, z = j * sel - d / 2, q = j * (nx + 1) + i;
    let h = dasar(x, z), butir = kasar * (n2(x / .9 + 9, z / .9) * 1.6 + n2(x / .42, z / .42 + 5)), lb = 0;
    for (const [cx, cz, R, dl] of K) { const e = Math.hypot(x - cx, z - cz) / R * (1 + .16 * n2(x * 1.3 + cx, z * 1.3)); if (e > 1.9) continue;
      h += e < 1 ? -dl * (1 - e * e) ** 1.15 + dl * .3 * e ** 6 : dl * .3 * (1 - mHalus(1, 1.9, e)); lb = Math.max(lb, 1 - mHalus(.55, 1.5, e)); butir *= e < 1 ? .5 : 1; }
    if (jalan) { const u = 1 - mHalus(lebarJalan * .4, lebarJalan * .85, jarakJalan(x, z)); JL[q] = u; h = h * (1 - .45 * u); butir *= 1 - .4 * u; }
    H[q] = ukir ? ukir(x, z, h + butir) : h + butir; LUBANG[q] = lb; }
  for (const [cx, cz, lb, pj, ry = 0] of datar) { const c = Math.cos(ry), s = Math.sin(ry), y0 = dasar(cx, cz);   // alas rata untuk bangunan, tepinya landai 1,6 m
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = i * sel - w / 2 - cx, z = j * sel - d / 2 - cz, u = Math.abs(x * c - z * s) - lb / 2, v = Math.abs(x * s + z * c) - pj / 2, k = 1 - mHalus(.1, 1.6, Math.hypot(Math.max(u, 0), Math.max(v, 0))); if (k > 0) { const q = j * (nx + 1) + i; H[q] += (y0 - H[q]) * k; LUBANG[q] *= 1 - k; } } }
  // tinggi = interpolasi di segitiga yang sama dengan mesh, jadi roda & kaki tidak pernah meleset dari permukaan yang terlihat
  const tinggi = (x, z) => { const a = mJepit((x + w / 2) / sel, 0, nx - 1e-4), b = mJepit((z + d / 2) / sel, 0, nz - 1e-4), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, q = j * (nx + 1) + i, h00 = H[q], h10 = H[q + 1], h01 = H[q + nx + 1], h11 = H[q + nx + 2];
    return u + v <= 1 ? h00 + (h10 - h00) * u + (h01 - h00) * v : h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v); };
  const normal = (x, z, e = .12) => new THREE.Vector3(tinggi(x - e, z) - tinggi(x + e, z), 2 * e, tinggi(x, z - e) - tinggi(x, z + e)).normalize();
  const lembut = (x, z, R = .45) => { let s = tinggi(x, z) * 2, n = 2; for (let k = 0; k < 8; k++) { s += tinggi(x + Math.cos(k * .785) * R, z + Math.sin(k * .785) * R); n++; } return s / n; };
  const g = new THREE.BufferGeometry(), P = new Float32Array(H.length * 3), W = new Float32Array(H.length * 3), ix = [], C1 = c => new THREE.Color(c);
  const cT = C1(warna.tanah || '#8a6f4c'), cK = C1(warna.kering || '#a58a60'), cL = C1(warna.lumpur || '#57432f'), cR = C1(warna.rumput || '#7d7f46'), cJ = C1(warna.jalan || '#76603f'), c = new THREE.Color();
  for (let q = 0; q < H.length; q++) { const i = q % (nx + 1), j = (q - i) / (nx + 1), x = i * sel - w / 2, z = j * sel - d / 2; P.set([x, H[q], z], q * 3);
    const ce = H[q] - (H[Math.max(0, q - 3)] + H[Math.min(H.length - 1, q + 3)] + H[Math.max(0, q - 3 * (nx + 1))] + H[Math.min(H.length - 1, q + 3 * (nx + 1))]) / 4;   // cekung = gelap, puncak = kering
    c.copy(cT).lerp(cR, mHalus(-.02, .22, n2(x / 5 + 80, z / 5)) * .75 * (1 - LUBANG[q])).lerp(cK, mHalus(.0, .1, ce) * .8).lerp(cL, Math.min(1, LUBANG[q] * .85 + mHalus(0, .1, -ce) * .5)).lerp(cJ, JL[q] * .7).multiplyScalar(.94 + .16 * r()); W.set([c.r, c.g, c.b], q * 3); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, e = a + nx + 1, f = e + 1; ix.push(a, e, b, b, e, f); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(W, 3)); g.setIndex(ix); g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .96}), mesh = new THREE.Mesh(g, mat); mesh.receiveShadow = mesh.castShadow = true; mesh.name = 'tanah'; if (typeof kabutkan === 'function') kabutkan(mat);
  const grup = new THREE.Group(); grup.name = 'medan'; grup.add(mesh);
  let rumputIM = null; const boleh = (x, z) => !datar.some(([cx, cz, lb, pj, ry = 0]) => { const cc = Math.cos(ry), s = Math.sin(ry), a = x - cx, b = z - cz; return Math.abs(a * cc - b * s) < lb / 2 + .3 && Math.abs(a * s + b * cc) < pj / 2 + .3; }) && !(jalan && jarakJalan(x, z) < lebarJalan * .6);
  if (hias) { const o = new THREE.Object3D(), tabur = (geo, wrn, n, fn) => { const m = new THREE.MeshStandardMaterial({color: wrn, roughness: .95, side: THREE.DoubleSide}), im = new THREE.InstancedMesh(geo, m, n); if (typeof kabutkan === 'function') kabutkan(m); let k = 0;
      for (let a = 0; a < n * 6 && k < n; a++) { const x = (r() - .5) * w * .98, z = (r() - .5) * d * .98; if (!boleh(x, z)) continue; o.position.set(x, tinggi(x, z), z); o.rotation.set(0, r() * 6.28, 0); o.scale.setScalar(1); if (fn(o, x, z) === false) continue; o.updateMatrix(); im.setMatrixAt(k++, o.matrix); }
      im.count = k; im.userData.jenis = geo; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; grup.add(im); };
    const luas = w * d, batu = new THREE.IcosahedronGeometry(1, 0);
    tabur(batu, warna.batu || '#8d8371', Math.round(luas * .1), p => { const s = .03 + .09 * r() ** 3; p.scale.set(s * (1 + r() * .7), s * .7, s); p.position.y += s * .15; p.rotation.x = r(); });
    tabur(batu, warna.lumpur || '#5d4932', Math.round(luas * .16), (p, x, z) => { if (!K.some(([a, b, R]) => { const e = Math.hypot(x - a, z - b) / R; return e > .7 && e < 1.9; })) return false; const s = .02 + .06 * r() ** 2; p.scale.set(s * 1.3, s * .8, s); p.rotation.x = r() * 3; });
    const bl = [], bi = []; for (let k = 0; k < 7; k++) { const a = k * 2.4, l = .03 + .012 * (k % 3), x = Math.cos(a) * l, z = Math.sin(a) * l, t = .13 + .09 * ((k * 5) % 7) / 7, q = bl.length / 3; bl.push(x - z * .3, -.01, z + x * .3, x + z * .3, -.01, z - x * .3, x * 3.4, t, z * 3.4); bi.push(q, q + 1, q + 2); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(bl, 3)); rg.setIndex(bi); rg.computeVertexNormals();
    tabur(rg, warna.rumputDaun || '#83894a', Math.round(luas * 1.1), (p, x, z) => { if (n2(x / 5 + 80, z / 5) < .04 || K.some(([a, b, R]) => Math.hypot(x - a, z - b) < R * 1.25)) return false; p.scale.setScalar(.55 + r() * .75); }); rumputIM = grup.children[grup.children.length - 1]; }

  const qY = new THREE.Quaternion(), qM = new THREE.Quaternion(), YY = new THREE.Vector3(0, 1, 0);
  function taruh(o, x, z, ry = 0, {condong = 1, benam = .02, alas = null} = {}) { let lb, pj; if (alas) [lb, pj] = alas; else { const p = o.position.clone(), q = o.quaternion.clone(); o.position.set(0, 0, 0); o.quaternion.identity(); o.updateMatrixWorld(true); const u = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3()); lb = u.x * .8; pj = u.z * .8; o.position.copy(p); o.quaternion.copy(q); }
    // bidang kuadrat terkecil di tapak benda, lalu diturunkan sampai sudutnya tidak menggantung
    const c = Math.cos(ry), s = Math.sin(ry), S = []; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const u = a / 4 * lb, v = b / 4 * pj; S.push([u, v, tinggi(x + u * c + v * s, z - u * s + v * c)]); }
    const m = S.reduce((t, q) => t + q[2], 0) / S.length, su = S.reduce((t, q) => t + q[0] * q[0], 0) || 1, sv = S.reduce((t, q) => t + q[1] * q[1], 0) || 1, A = S.reduce((t, q) => t + q[0] * q[2], 0) / su * condong, B = S.reduce((t, q) => t + q[1] * q[2], 0) / sv * condong;
    const gantung = Math.max(0, ...S.map(q => m + A * q[0] + B * q[1] - q[2])); qY.setFromAxisAngle(YY, ry); qM.setFromUnitVectors(YY, new THREE.Vector3(-A, 1, -B).normalize());
    o.position.set(x, m - Math.min(gantung, .18) - benam, z); o.quaternion.copy(qY).multiply(qM); o.updateMatrixWorld(true); return {gantung, miring: Math.atan(Math.hypot(A, B)) * 180 / Math.PI}; }

  function jejak(L, wrn = '#4a3826') { const G = new THREE.Group(), T = []; for (const {x, lebar, a, b} of L.tapak) { const N = Math.ceil(L.panjang / .18), P2 = [], I = []; for (let i = 0; i <= N; i++) { const [px, pz, yaw] = L.titik(i / N * L.panjang), c = Math.cos(yaw), s = Math.sin(yaw); for (const u of [-1, -.5, 0, .5, 1]) { const xx = px + (x + u * lebar / 2) * c, zz = pz - (x + u * lebar / 2) * s; P2.push(xx, tinggi(xx, zz) + .012, zz); } if (i) for (let u = 0; u < 4; u++) { const q = (i - 1) * 5 + u; I.push(q, q + 1, q + 5, q + 1, q + 6, q + 5); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); g.setIndex(I.flatMap((_, i) => i % 3 ? [] : [I[i], I[i + 2], I[i + 1]])); g.computeVertexNormals(); const m = new THREE.MeshStandardMaterial({color: wrn, roughness: .9, transparent: true, opacity: .55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide}); if (typeof kabutkan === 'function') kabutkan(m); const o = new THREE.Mesh(g, m); o.receiveShadow = true; G.add(o); T.push([g, N, b]); }
    // rumput di jalur roda rebah begitu tapak depan lewat
    const RB = []; if (rumputIM) { const m = new THREE.Matrix4(); for (let i = 0; i < rumputIM.count; i++) { rumputIM.getMatrixAt(i, m); const x = m.elements[12], z = m.elements[14]; let k = null; for (let s = 0; s <= L.panjang; s += .25) { const [px, pz, yw] = L.titik(s), dx = x - px, dz = z - pz, maju = dx * Math.sin(yw) + dz * Math.cos(yw); if (Math.abs(maju) > .15) continue; const lt = dx * Math.cos(yw) - dz * Math.sin(yw); for (const T of L.tapak) if (Math.abs(lt - T.x) < T.lebar / 2 + .06) k = s - T.depan; } if (k !== null) RB.push([i, k, m.clone(), m.clone().multiply(new THREE.Matrix4().makeScale(1.25, .16, 1.25)), 0]); } }
    grup.add(G); G.sampai = t => { const s = L.jarak(t); let ub = 0; for (const q of RB) { const v = s >= q[1] ? 1 : 0; if (v !== q[4]) { q[4] = v; rumputIM.setMatrixAt(q[0], q[v ? 3 : 2]); ub = 1; } } if (ub) rumputIM.instanceMatrix.needsUpdate = true; for (const [g, N, b] of T) g.setDrawRange(0, Math.max(0, Math.floor((s + b) / L.panjang * N)) * 24); }; return G; }
  return {grup, mesh, tinggi, normal, lembut, taruh, jejak, kawah: K, w, d, boleh, H, LUBANG, JL, nx, nz, sel};
}

/* --- kendaraan di medan ---
   Pegas-redam tiap roda (naik-turun, angguk, guling badan) disimulasikan dulu dengan langkah tetap lalu disimpan; pose(t) hanya membaca. */
const PEGAS_BAWAAN = {rantai: {f: 1.35, z: .42, naik: .13, turun: .10}, roda: {f: 1.5, z: .45, naik: .11, turun: .12}, kaku: {f: 3.2, z: .6, naik: .03, turun: .03}};
function lajuKendaraan(aktor, medan, {lintasan, laju = 4, jarak: fJarak = null, mulai = 0, pegas = {}, belokMaks = .55, hati = 1} = {}) {
  const U = aktor.userData, PT = U.parts, inv = new THREE.Matrix4(), bb = new THREE.Box3(), v = new THREE.Vector3();
  aktor.position.set(0, 0, 0); aktor.quaternion.identity(); aktor.updateMatrixWorld(true);
  // roda: pusat & jari-jari dibaca dari bentuknya
  const RODA = Object.keys(PT).filter(k => /^[fr][lrc]\d?$|^w\d+[lr]?$/.test(k)).map(id => { const p = PT[id]; bb.setFromObject(p); const c = bb.getCenter(new THREE.Vector3()); p.rotation.order = 'YXZ'; return {id, p, y0: p.position.y, x: c.x, y: c.y, z: c.z, R: (bb.max.y - bb.min.y) / 2, W: bb.max.x - bb.min.x}; });
  const TREK = Object.values(U.trek || {}), rel = TREK.length > 0;
  for (const T of TREK) { T.bawah = Math.min(...T.pose.map(q => q.y)); T.roda = RODA.filter(r => Math.sign(r.x) === Math.sign(T.x) && r.y - r.R < T.bawah + .11 && !/^[fr]/.test(r.id)).sort((a, b) => a.z - b.z); }
  const dirantai = new Set(TREK.flatMap(T => T.roda)), jenis = !RODA.length || TREK.some(T => !T.roda.length) ? 'kaku' : rel ? 'rantai' : 'roda', PG = {...PEGAS_BAWAAN[jenis], ...(U.pegas || {}), ...pegas};
  // titik tumpu: [x, y tapak, z, R efektif, beban awal?]
  const TP = []; for (const r of RODA) if (dirantai.has(r)) { const T = TREK.find(t => t.roda.includes(r)); TP.push({r, x: T.x, y: T.bawah - T.tebal, z: r.z, R: r.R + .28, W: T.w, isi: 1}); } else if (r.y - r.R < .12) TP.push({r, x: r.x, y: r.y - r.R, z: r.z, R: r.R, W: r.W * .6, isi: 1});
  for (const T of TREK) { if (!T.roda.length) { const D = T.pose.filter(q => q.y < T.bawah + .06), a = Math.min(...D.map(q => q.z)), b = Math.max(...D.map(q => q.z)); T.dasar = [a, b]; for (let i = 0; i < 7; i++) TP.push({x: T.x, y: T.bawah - T.tebal, z: a + (b - a) * i / 6, R: .6, W: T.w, isi: 1}); for (let i = 0; i < T.pose.length; i += 3) { const q = T.pose[i]; if (q.y > T.bawah + .06 && q.y < T.bawah + 1.1) TP.push({x: T.x, y: q.y - T.tebal, z: q.z, R: .12, W: T.w, isi: 0}); } }
    const zs = T.pose.map(q => q.z), za = Math.min(...zs), zb = Math.max(...zs); for (const [z0, tepi] of [[za, 1], [zb, -1]]) for (const u of [.22, .5]) { const D = T.pose.filter(q => Math.abs(q.z - z0 - tepi * u) < .16); if (D.length) { const y = Math.min(...D.map(q => q.y)); if (y > T.bawah + .06) TP.push({x: T.x, y: y - T.tebal, z: z0 + tepi * u, R: .3, W: T.w, isi: 0}); } } }
  // perut: titik terbawah badan per petak, supaya badan bertumpu di bibir kawah dan tidak masuk tanah
  { const K = new Map(), akar = aktor.children[0], v = new THREE.Vector3(); (akar ? akar.children : []).forEach(o => { if (!o.isMesh || o.isInstancedMesh) return; o.updateMatrix(); const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrix); const {x, y, z} = v; if (y > .95 || y < .02) continue; const k = Math.round(x / .2) + ',' + Math.round(z / .2), q = K.get(k); if (!q || y < q.y) K.set(k, {x, y, z, R: .1, W: .1, isi: 0}); } }); TP.push(...K.values()); }
  const nIsi = TP.filter(p => p.isi).length || 1, ISI = TP.filter(p => p.isi), zMin = Math.min(...ISI.map(p => p.z)), zMaks = Math.max(...ISI.map(p => p.z)), xM = Math.max(...ISI.map(p => Math.abs(p.x)), .3), zc = TP.filter(p => p.isi).reduce((s, p) => s + p.z, 0) / nIsi, xc = TP.filter(p => p.isi).reduce((s, p) => s + p.x, 0) / nIsi;
  // lintasan → kurva berjarak rata
  const kv = new THREE.CatmullRomCurve3(lintasan.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'), NK = Math.max(60, Math.ceil(kv.getLength() / .1)), TK = kv.getSpacedPoints(NK), panjang = kv.getLength(), hadap = TK.map((p, i) => { const a = TK[Math.max(0, i - 1)], b = TK[Math.min(NK, i + 1)]; return Math.atan2(b.x - a.x, b.z - a.z); });
  for (let i = 1; i <= NK; i++) { while (hadap[i] - hadap[i - 1] > Math.PI) hadap[i] -= 2 * Math.PI; while (hadap[i] - hadap[i - 1] < -Math.PI) hadap[i] += 2 * Math.PI; }
  const titik = s => { const u = s / panjang * NK, i = mJepit(Math.floor(u), 0, NK - 1), f = u - i, a = TK[i], b = TK[i + 1]; return [a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f, hadap[i] + (hadap[i + 1] - hadap[i]) * mJepit(f, 0, 1)]; };
  // tinggi tanah di bawah roda: cakram roda tidak boleh memotong tepi kawah
  const bawahRoda = (x, z, yaw, R, W) => { const c = Math.cos(yaw), s = Math.sin(yaw); let m = -1e9; for (const u of [-1, 0, 1]) for (const e of [-.62, -.32, 0, .32, .62]) { const dz = e * R, dx = u * W * .42; m = Math.max(m, medan.tinggi(x + dx * c + dz * s, z - dx * s + dz * c) - (R - Math.sqrt(R * R - dz * dz))); } return m; };
  // sopir melambat di tanah kasar (hati: 0 = laju tetap). Kasar = selisih tinggi tanah terhadap garis lurus sepanjang kendaraan
  const pj = Math.max(1.6, zMaks - zMin), NS = Math.ceil(panjang / .1), WK = new Float64Array(NS + 1); if (!fJarak) { const kas = Array.from({length: NS + 1}, (_, i) => { let m = 0; for (const x of [-xM, xM]) { const h = [-.7, -.35, 0, .35, .7].map(e => { const [px, pz, yw] = titik(mJepit(i * .1 + e * pj, 0, panjang)); return bawahRoda(px + x * Math.cos(yw), pz - x * Math.sin(yw), yw, .5, .3); }); m = Math.max(m, Math.abs(h[2] - (h[0] + h[4]) / 2), Math.abs(h[1] - (h[0] + h[2]) / 2), Math.abs(h[3] - (h[2] + h[4]) / 2)); } return m; });
    for (let i = 0; i < NS; i++) { let k = 0, n = 0; for (let j = -14; j <= 18; j++) { const q = kas[i + j]; if (q === undefined) continue; const w = 1 - Math.abs(j - 2) / 17; k += q * w; n += w; } WK[i + 1] = WK[i] + .1 / (laju / (1 + hati * (k / n) / .07)); } }
  const sDari = t => { let a = 0, b = NS; while (b - a > 1) { const m = (a + b) >> 1; if (WK[m] <= t) a = m; else b = m; } return (a + (t - WK[a]) / (WK[b] - WK[a])) * .1; }, tMulai = fJarak ? 0 : (i => WK[i] + (mulai / .1 - i) * ((WK[i + 1] || WK[i]) - WK[i]))(Math.min(NS, Math.floor(mulai / .1)));
  const jarak = t => mJepit(fJarak ? mulai + fJarak(t) : sDari(mJepit(t + tMulai, 0, WK[NS] - 1e-6)), 0, panjang), durasi = fJarak ? 60 : WK[NS] - tMulai;
  // simulasi: y = tinggi badan, a = angguk (rotasi x), b = guling (rotasi z)
  const k0 = (2 * Math.PI * PG.f) ** 2, e0 = Math.min(9.81 / k0, PG.turun * 1.1), g0 = e0 * k0, cD = 2 * PG.z * 2 * Math.PI * PG.f, Ip = Math.max(.25, (zMaks - zMin) ** 2 / 9), Ir = Math.max(.12, xM * xM * .75), dt = 1 / 120, F = [];
  let st = null; const N = Math.ceil(durasi * 60) + 1;
  const langkah = (s, h, mantap) => { const [px, pz, yaw] = titik(s), c = Math.cos(yaw), sn = Math.sin(yaw); if (!st) { st = {y: medan.lembut(px, pz, 1), vy: 0, a: 0, va: 0, b: 0, vb: 0}; }
    let Fy = -g0, Ma = 0, Mb = 0; const e = []; TP.forEach((p, i) => { const wx = px + p.x * c + p.z * sn, wz = pz - p.x * sn + p.z * c, tn = bawahRoda(wx, wz, yaw, p.R, p.W), yb = st.y + p.y - (p.z - zc) * st.a + (p.x - xc) * st.b, d = tn - yb, vb = st.vy - (p.z - zc) * st.va + (p.x - xc) * st.vb; e[i] = d; let f = 0;
      if (p.isi) { f = k0 * (d + e0) - cD * vb; if (d > PG.naik) f += k0 * 5 * (d - PG.naik) - cD * 2.5 * Math.min(0, vb); f = d < -e0 ? 0 : Math.max(0, f); } else if (d > 0) f = Math.max(0, k0 * (5 * d + 12 * Math.max(0, d - .03)) - cD * vb); f /= p.isi ? nIsi : Math.min(nIsi, 4);
      Fy += f; Ma -= f * (p.z - zc); Mb += f * (p.x - xc); });
    st.vy += Fy * h; st.va += Ma / Ip * h; st.vb += Mb / Ir * h; if (mantap) { st.vy *= .9; st.va *= .9; st.vb *= .9; } st.y += st.vy * h; st.a += st.va * h; st.b += st.vb * h; return e; };
  for (let i = 0; i < 360; i++) langkah(jarak(0), dt, true); st.vy = st.va = st.vb = 0;
  for (let i = 0; i < N; i++) { const t = i / 60, s = jarak(t), e = langkah(s, dt, false); langkah(jarak(t + dt), dt, false); F.push({s, y: st.y, a: st.a, b: st.b, e: Float32Array.from(e), l: 0, r: 0}); }
  // l = sisi x negatif, r = sisi x positif. Belok ke +x (yaw naik): sisi −x menempuh lebih jauh
  { let l = 0, r = 0, yw = titik(F[0].s)[2], ss = F[0].s; for (const q of F) { const yy = titik(q.s)[2], dy = yy - yw, ds = (q.s - ss) / Math.cos(q.a); yw = yy; ss = q.s; l += ds + dy * xM; r += ds - dy * xM; q.l = l; q.r = r; } }
  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), eu = new THREE.Euler();
  const L = {durasi, panjang, titik, jarak, roda: RODA, trek: TREK, tumpu: TP, jenis, tapak: (() => { const per = new Map(); for (const p of TP) if (p.isi) { const k = p.x.toFixed(1), q = per.get(k) || {x: p.x, lebar: p.W * (p.r && !dirantai.has(p.r) ? 1.5 : 1), a: p.z, b: p.z}; q.a = Math.min(q.a, p.z); q.b = Math.max(q.b, p.z); per.set(k, q); } return [...per.values()].map(q => ({...q, depan: q.b, b: q.a})); })() };
  L.data = t => { const u = mJepit(t * 60, 0, F.length - 1), i = Math.min(F.length - 2, Math.floor(u)), f = u - i, A = F[Math.max(0, i)], B = F[Math.max(0, i) + 1] || A, m = k => A[k] + (B[k] - A[k]) * f; return {s: m('s'), y: m('y'), a: m('a'), b: m('b'), l: m('l'), r: m('r'), e: A.e.map((x, j) => x + (B.e[j] - x) * f)}; };
  L.pose = t => { const D = L.data(t), [px, pz, yaw] = titik(D.s), off = new Map();
    q1.setFromAxisAngle(v.set(0, 1, 0), yaw); q2.setFromEuler(eu.set(D.a, 0, D.b, 'XYZ')); aktor.quaternion.copy(q1).multiply(q2);
    v.set(xc, 0, zc).applyQuaternion(q2); aktor.position.set(px, D.y, pz).add(new THREE.Vector3(xc - v.x, -v.y, zc - v.z).applyQuaternion(q1));
    TP.forEach((p, i) => { if (p.r) off.set(p.r, mJepit(D.e[i], -PG.turun, PG.naik)); });
    const dp = titik(Math.min(panjang, D.s + .6))[2] - titik(Math.max(0, D.s - .6))[2], blk = mJepit(Math.atan((zMaks - zMin) * dp / 1.2), -belokMaks, belokMaks); L.belok = blk;
    for (const r of RODA) { const o = off.get(r) || 0, j = r.x < -.05 ? D.l : r.x > .05 ? D.r : D.s; r.p.position.y = r.y0 + o; r.p.rotation.x = j / (r.R || .4); if (/^f/.test(r.id)) r.p.rotation.y = blk; }
    if (PT.setang) PT.setang.rotation.y = blk;
    aktor.updateMatrixWorld(true); for (const T of TREK) poseTrek(T, T.x < 0 ? D.l : D.r, T.roda.map(r => [r.z, off.get(r) || 0]), aktor, medan, PG); return D; };
  L.pose(0); return L; }

/* rantai: lintasan asli dari berkas asetnya, bagian bawah digeser mengikuti roda, lalu sepatu dibagi rata lagi di sepanjang lintasan */
function poseTrek(T, maju, geser, aktor, medan, PG) { const N = T.pose.length, A = T._a || (T._a = {y: new Float64Array(N), z: new Float64Array(N), s: new Float64Array(N + 1), m: new THREE.Matrix4(), v: new THREE.Vector3()}), atas = T.bawah + (T.lereng || .42);
  const di = z => { if (!geser.length) return 0; if (z <= geser[0][0]) return geser[0][1]; for (let i = 1; i < geser.length; i++) if (z <= geser[i][0]) { const [a, p] = geser[i - 1], [b, q] = geser[i]; return p + (q - p) * mHalus(0, 1, (z - a) / (b - a)); } return geser[geser.length - 1][1]; };
  for (let i = 0; i < N; i++) { const q = T.pose[i], w = 1 - mHalus(T.bawah + .02, atas, q.y); let y = q.y + di(q.z) * w;
    if (w > .02 && aktor && geser.length) { A.v.set(T.x, y - T.tebal, q.z).applyMatrix4(aktor.matrixWorld); const naik = medan.tinggi(A.v.x, A.v.z) - A.v.y; if (naik > 0) y += Math.min(naik, .09) * w; }   // tanah di antara dua roda mengangkat rantai sedikit
    A.y[i] = y; A.z[i] = q.z; }
  for (let p = 0; p < 1 && geser.length; p++) { let y0 = A.y[N - 1]; const y1 = A.y[0]; for (let i = 0; i < N; i++) { const y = A.y[i], b = i < N - 1 ? A.y[i + 1] : y1, rt = T.pose[(i + N - 1) % N].y * .25 + T.pose[i].y * .5 + T.pose[(i + 1) % N].y * .25; A.y[i] = T.pose[i].y + (y0 * .25 + y * .5 + b * .25 - rt); y0 = y; } }   // rapikan patahan tanpa mengubah lengkung aslinya
  A.s[0] = 0; for (let i = 0; i < N; i++) { const j = (i + 1) % N; A.s[i + 1] = A.s[i] + Math.hypot(A.y[j] - A.y[i], A.z[j] - A.z[i]); }
  const Ls = A.s[N], per = Ls / N, fase = (((maju * T.arah / per) % N) + N) % N, titik = s => { s = ((s % Ls) + Ls) % Ls; let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (A.s[m] <= s) a = m; else b = m; } const j = (a + 1) % N, f = (s - A.s[a]) / (A.s[a + 1] - A.s[a] || 1); return [A.y[a] + (A.y[j] - A.y[a]) * f, A.z[a] + (A.z[j] - A.z[a]) * f]; };
  const M = A.m, e = per * .45, i0 = T.i0 ?? (T.i0 = T.pose.map((q, i) => [Math.abs(q.z) + (q.y > T.bawah + .02 ? 99 : 0), i]).sort((a, b) => a[0] - b[0])[0][1]), sA = A.s[i0];   // jangkar di tengah tapak: rantai memanjang ke dua ujungnya, bukan menyeret bagian yang menapak
  for (let i = 0; i < N; i++) { const s = sA + (i - i0 + fase) * per, [y, z] = titik(s), [ya, za] = titik(s - e), [yb, zb] = titik(s + e), a = Math.atan2(yb - ya, zb - za) , c = Math.cos(T.sudut - a), n = Math.sin(T.sudut - a), E = M.elements;
    E[0] = 1; E[1] = E[2] = E[3] = E[4] = 0; E[5] = c; E[6] = n; E[7] = E[8] = 0; E[9] = -n; E[10] = c; E[11] = 0; E[12] = T.x; E[13] = y; E[14] = z; E[15] = 1; for (const im of T.mesh) im.setMatrixAt(i, M); }
  for (const im of T.mesh) im.instanceMatrix.needsUpdate = true; }
