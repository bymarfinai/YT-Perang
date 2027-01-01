/* Sendi bantu: tulang tambahan yang TIDAK ada di klip, dihitung tiap gambar dari 65 tulang aslinya. Dipakai tools/tripo/panggang-tokoh.cjs ("sendiBantu": true), pemutar motion/kit/tentara.js, dan galeri.
   - Tulang puntir (twist): putaran telapak dibagi bertahap sepanjang lengan bawah, putaran lengan atas dan paha dimulai dari nol di pangkalnya, putaran telapak kaki dibagi di betis. Tanpa ini semua putaran ditanggung satu garis, kulitnya terperas seperti bungkus permen.
   - Tulang koreksi (corrective): di bahu, siku, pergelangan, pinggul, lutut, mata kaki ada satu tulang yang menekuk separuh, jadi sendi tetap tebal waktu ditekuk dalam.
   Tulang asli, klip, letak tangan, telapak, dan benda di tangan tidak berubah; di pose istirahat bentuk tokoh sama persis.
   Tulang bantu memakai ruang ikat langsung (inverse = identitas): matriksnya = matriks kulit. */
(function (G) {
  const BADAN = ['Spine', 'Spine1', 'Spine2', 'Neck'], SD = ['Left', 'Right'], hl = x => Math.max(0, Math.min(1, x)), lm = x => { x = hl(x); return x * x * (3 - 2 * x); };
  // dasar = tulang yang ditambah puntiran, ujung = ujung ruasnya, putar = [induk, anak] yang puntirannya dibagi, k = bagian di tiap simpul (0 = tulang aslinya), di = letak di ruas tempat bagiannya berubah, redup = puntiran memudar waktu sendinya menekuk sangat dalam (di sana arah puntiran tak bermakna dan bisa meloncat satu putaran)
  const PUNTIR = s => [
    { dasar: s + 'ForeArm', ujung: s + 'Hand', putar: [s + 'ForeArm', s + 'Hand'], k: [0, .25, .5, .75, 1], di: [.08, .9] },
    { dasar: s + 'Arm', ujung: s + 'ForeArm', putar: [s + 'Shoulder', s + 'Arm'], k: [-1, -.667, -.333, 0], di: [.05, .8] },
    { dasar: s + 'UpLeg', ujung: s + 'Leg', putar: ['Hips', s + 'UpLeg'], k: [-1, -.5, 0], di: [.05, .75], redup: [.15, .6] },
    { dasar: s + 'Leg', ujung: s + 'Foot', putar: [s + 'Leg', s + 'Foot'], k: [0, .5, 1], di: [.25, .9] }];
  // induk dan anak = kelompok bobot yang bertemu di sendi; dari / ke = tulang (atau simpul puntir) yang dirata-rata; jauh = jarak dari sendi (tinggi tokoh = 1) tempat koreksinya memudar, supaya sisi dada di bawah ketiak tidak ikut terungkit; tengah = jarak dari garis tengah badan tempat koreksinya mulai dipakai, supaya selangkangan tidak ketarik turun waktu duduk mengangkang
  const jr = s => ['', 'Index1', 'Index2', 'Index3', 'Index4', 'Middle1', 'Middle2', 'Middle3', 'Middle4', 'Pinky1', 'Pinky2', 'Pinky3', 'Pinky4', 'Ring1', 'Ring2', 'Ring3', 'Ring4', 'Thumb1', 'Thumb2', 'Thumb3', 'Thumb4'].map(x => s + 'Hand' + x);
  const KOREKSI = s => [
    { n: s + 'BantuSiku', sendi: s + 'ForeArm', induk: [s + 'Arm'], anak: [s + 'ForeArm'], dari: s + 'Arm', ke: s + 'ForeArm' },
    { n: s + 'BantuPergelangan', sendi: s + 'Hand', induk: [s + 'ForeArm'], anak: jr(s), dari: s + 'ForeArm~4', ke: s + 'Hand' },
    { n: s + 'BantuPinggul', sendi: s + 'UpLeg', induk: ['Hips', 'Spine', 'Spine1'], anak: [s + 'UpLeg'], dari: 'Hips', ke: s + 'UpLeg~0', jauh: [.08, .14], tengah: [.008, .045], ikut: .35 },
    { n: s + 'BantuLutut', sendi: s + 'Leg', induk: [s + 'UpLeg'], anak: [s + 'Leg'], dari: s + 'UpLeg', ke: s + 'Leg' },
    { n: s + 'BantuMataKaki', sendi: s + 'Foot', induk: [s + 'Leg'], anak: [s + 'Foot', s + 'ToeBase', s + 'Toe_End'], dari: s + 'Leg~2', ke: s + 'Foot' }];

  /* T = THREE (r128 atau yang baru); tl = nama 65 tulang; inv = boneInverses (Matrix4). Hasil: rancangan yang dipakai bobot() dan pose() */
  function rancang(T, tl, inv) {
    const I = {}, X = {}, qi = {}, nama = [], P = [], C = []; tl.forEach((n, i) => { I[n] = i; const m = inv[i].clone().invert(); X[n] = new T.Vector3().setFromMatrixPosition(m); });
    for (const s of SD) { for (const p of PUNTIR(s)) { if (!(p.dasar in I) || !(p.ujung in I)) continue; const a = X[p.ujung].clone().sub(X[p.dasar]), L = a.length(); a.divideScalar(L);
        const simpul = p.k.map((k, j) => { if (!k) return I[p.dasar]; nama.push(p.dasar + '~' + j); return tl.length + nama.length - 1; }); P.push({ ...p, a, L, X: X[p.dasar], simpul, no: P.length }); } }
    for (const s of SD) for (const c of KOREKSI(s)) if (c.sendi in I) { nama.push(c.n); C.push({ ...c, X: X[c.sendi], no: tl.length + nama.length - 1 }); }
    const cari = n => n in I ? I[n] : nama.indexOf(n) >= 0 ? tl.length + nama.indexOf(n) : I[n.split('~')[0]]; for (const c of C) { c.iDari = cari(c.dari); c.iKe = cari(c.ke); c.iSendi = I[c.sendi]; c.iInduk = c.induk.map(n => I[n]).filter(x => x !== undefined); c.iAnak = c.anak.map(n => I[n]).filter(x => x !== undefined); }
    for (const p of P) { p.iP = I[p.putar[0]]; p.iA = I[p.putar[1]]; p.iD = I[p.dasar]; }
    const perlu = [...new Set([...P.flatMap(p => [p.iP, p.iA, p.iD]), ...C.flatMap(c => [c.iDari, c.iKe, c.iSendi])])].filter(i => i < tl.length);
    return { T, nt: tl.length, nama, P, C, inv, perlu, qInv: perlu.reduce((o, i) => { const q = new T.Quaternion(); inv[i].decompose(new T.Vector3(), q, new T.Vector3()); o[i] = q; return o; }, {}) };
  }

  /* b = { p: Float32Array xyz ruang ikat, j: Uint8Array ×4, b: Uint8Array ×4 (jumlah 255), i: indeks }: pembagian bobotnya diubah di tempat. Barang kaku (satu tulang, 100%) tetap kaku. */
  function bobot(R, b) {
    const n = b.p.length / 3, nt = R.nt + R.nama.length, u = Int32Array.from({ length: n }, (_, i) => i), akar = x => { while (u[x] !== x) x = u[x] = u[u[x]]; return x; }, kaku = i => b.b[i * 4] === 255;
    const kunci = new Map(); for (let i = 0; i < n; i++) { if (!kaku(i)) continue; const k = b.j[i * 4] + '|' + [0, 1, 2].map(c => Math.round(b.p[i * 3 + c] / 2e-4)).join(); if (kunci.has(k)) u[akar(i)] = akar(kunci.get(k)); else kunci.set(k, i); }
    for (let i = 0; i < b.i.length; i += 3) for (let q = 1; q < 3; q++) { const x = b.i[i], y = b.i[i + q]; if (kaku(x) && kaku(y) && b.j[x * 4] === b.j[y * 4]) u[akar(x)] = akar(y); }
    const ps = new Map(R.P.map(p => [p.iD, p])), letak = (p, i) => ((b.p[i * 3] - p.X.x) * p.a.x + (b.p[i * 3 + 1] - p.X.y) * p.a.y + (b.p[i * 3 + 2] - p.X.z) * p.a.z) / p.L, pulau = new Map();
    // potongan kaku = semua titiknya terikat 100% ke tulang yang sama; potongan yang menyambung ke titik lentur bukan barang, tapi bagian kulit
    const lentur = new Set(); for (let i = 0; i < b.i.length; i += 3) { const t = [b.i[i], b.i[i + 1], b.i[i + 2]], j0 = b.j[t[0] * 4]; if (t.some(x => !kaku(x) || b.j[x * 4] !== j0)) for (const x of t) if (kaku(x)) lentur.add(akar(x)); }
    for (let i = 0; i < n; i++) { const p = kaku(i) && ps.get(b.j[i * 4]); if (!p) continue; const k = akar(i); if (lentur.has(k)) continue; const l = letak(p, i), z = pulau.get(k) || pulau.set(k, { a: 9, b: -9 }).get(k); z.a = Math.min(z.a, l); z.b = Math.max(z.b, l); }
    const W = new Float32Array(nt), bagi = (p, l, w) => { const k = hl((l - p.di[0]) / (p.di[1] - p.di[0])) * (p.simpul.length - 1), a = Math.min(p.simpul.length - 2, Math.floor(k)), f = k - a; W[p.simpul[a]] += w * (1 - f); W[p.simpul[a + 1]] += w * f; };
    for (let i = 0; i < n; i++) { W.fill(0); for (let c = 0; c < 4; c++) W[b.j[i * 4 + c]] += b.b[i * 4 + c] / 255; const z = kaku(i) ? pulau.get(akar(i)) : null, jml = (L) => { let s = 0; for (const x of L) s += W[x]; return s; };
      if (!z) { const cs = R.C.map(c => [c, jml(c.iInduk), jml(c.iAnak)]).filter(x => x[1] > .004 && x[2] > .004), ambil = {}, tambah = [];
        for (const [c, wi, wa] of cs) { const lain = cs.filter(x => x[0] !== c && x[0].iInduk.some(q => c.iInduk.includes(q))).reduce((s, x) => s + x[2], 0), d = c.jauh ? Math.hypot(b.p[i * 3] - c.X.x, b.p[i * 3 + 1] - c.X.y, b.p[i * 3 + 2] - c.X.z) : 0, m = Math.min(wi * wa / (wa + lain), wa) * (c.jauh ? 1 - lm((d - c.jauh[0]) / (c.jauh[1] - c.jauh[0])) : 1) * (c.tengah ? lm((Math.abs(b.p[i * 3]) - c.tengah[0]) / (c.tengah[1] - c.tengah[0])) : 1) * (c.kuat || 1); if (m < 1e-4) continue; for (const [L, t] of [[c.iInduk, wi], [c.iAnak, wa]]) for (const x of L) if (W[x]) ambil[x] = (ambil[x] || 0) + W[x] / t * m; tambah.push([c.no, 2 * m]); }
        for (const x in ambil) W[x] = Math.max(0, W[x] - ambil[x]); for (const [x, w] of tambah) W[x] += w; }
      for (const p of R.P) { const w = W[p.iD]; if (!w) continue; W[p.iD] = 0; bagi(p, z && z.b - z.a < .4 ? (z.a + z.b) / 2 : letak(p, i), w); }
      const L = []; let s = 0; for (let t = 0; t < nt; t++) if (W[t] > 1e-3) L.push([t, W[t]]); L.sort((x, y) => y[1] - x[1]); L.length = Math.min(4, L.length); for (const x of L) s += x[1]; const q = L.map(x => Math.round(x[1] / s * 255)); q[0] += 255 - q.reduce((x, y) => x + y, 0);
      for (let c = 0; c < 4; c++) { b.j[i * 4 + c] = L[c] ? L[c][0] : 0; b.b[i * 4 + c] = q[c] || 0; } }
  }

  const bungkus = x => x - 2 * Math.PI * Math.round(x / (2 * Math.PI));
  /* puntiran anak terhadap induk di sumbu a (radian, ±π) dari putaran kulit keduanya; m[0] = seberapa jelas (0 = tekukan hampir 180°, puntiran tak bermakna) */
  function sudut(qp, qa, a, m) { const dw = qp.w * qa.w + qp.x * qa.x + qp.y * qa.y + qp.z * qa.z, dx = qp.w * qa.x - qp.x * qa.w - qp.y * qa.z + qp.z * qa.y, dy = qp.w * qa.y + qp.x * qa.z - qp.y * qa.w - qp.z * qa.x, dz = qp.w * qa.z - qp.x * qa.y + qp.y * qa.x - qp.z * qa.w, v = dx * a.x + dy * a.y + dz * a.z; if (m) m[0] = Math.hypot(v, dw); return bungkus(2 * Math.atan2(v, dw)); }
  /* jalur puntiran satu klip, disambung antar-rekaman supaya tidak melompat di ±180°. baca(i, j, q) = isi q dengan putaran tulang j di rekaman i. Hasil [rekaman × puntiran] */
  function jalur(R, n, baca) { const np = R.P.length, F = new Float32Array(n * np), A = new R.T.Quaternion(), B = new R.T.Quaternion(), m = [1]; for (const p of R.P) { let l = 0, s = 0; for (let i = 0; i < n; i++) { baca(i, p.iP, A); baca(i, p.iA, B); A.multiply(R.qInv[p.iP]); B.multiply(R.qInv[p.iA]); let t = sudut(A, B, p.a, m); if (i) t = m[0] < .12 ? l : l + bungkus(t - l); F[i * np + p.no] = l = t; s += t; } const g = 2 * Math.PI * Math.round(s / n / (2 * Math.PI)); if (g) for (let i = 0; i < n; i++) F[i * np + p.no] -= g; } return F; }

  /* kulit(i, m) = isi Matrix4 m dengan matriks tulang asli ke-i (ruang akar tokoh); tuju[h] = Object3D tulang bantu ke-h (anak akar); arah(no) = puntiran yang diharapkan (radian) untuk memilih putaran yang benar, boleh kosong */
  function pose(R, kulit, tuju, arah) { const T = R.T, Z = R._z || (R._z = { j: [1], m: new T.Matrix4(), S: {}, v: new T.Vector3(), w: new T.Vector3(), q: new T.Quaternion() }), S = Z.S, baru = i => S[i] || (S[i] = { p: new T.Vector3(), q: new T.Quaternion(), s: new T.Vector3() }), tik = (s, X, o) => o.copy(X).applyQuaternion(s.q).multiplyScalar(s.s.x).add(s.p);
    for (const i of R.perlu) { const s = baru(i); kulit(i, Z.m); Z.m.multiply(R.inv[i]).decompose(s.p, s.q, s.s); }
    const taruh = (h, X, sumber, q) => { const s = baru(h); s.q.copy(q); s.s.copy(sumber.s); tik(sumber, X, Z.v); s.p.copy(X).applyQuaternion(q).multiplyScalar(-s.s.x).add(Z.v); const o = tuju[h - R.nt]; o.position.copy(s.p); o.quaternion.copy(s.q); o.scale.copy(s.s); };
    R.kini = R.kini || []; for (const p of R.P) { let t = sudut(S[p.iP].q, S[p.iA].q, p.a, Z.j); if (p.redup) t *= lm((Z.j[0] - p.redup[0]) / (p.redup[1] - p.redup[0])); else if (arah) { const g = arah(p.no); if (g !== undefined) t = g + bungkus(t - g); } R.kini[p.no] = t; const D = S[p.iD]; p.k.forEach((k, j) => { if (k) taruh(p.simpul[j], p.X, D, Z.q.setFromAxisAngle(p.a, k * t).premultiply(D.q)); }); }
    for (const c of R.C) { Z.q.copy(S[c.iDari].q).slerp(S[c.iKe].q, c.ikut || .5); taruh(c.no, c.X, S[c.iSendi], Z.q); } }

  /* Galeri (three baru): gambar ulang tokoh di M dengan tulang bantu, di atas tokoh aslinya. Mesh asli dipindah ke lapisan 31 (tidak digambar), jadi alat uji tetap mengukur tokoh aslinya. Panggil sebelum tiap gambar; nyala = false → kembali ke aslinya.
     kunci = nama klip: selama klipnya sama, puntiran disambung dari gambar sebelumnya. */
  function lapisi(T, M, nyala, kunci) {
    const LB = M.userData.bantu || (M.userData.bantu = { sudah: new Set(), rk: new Map(), L: [] }), tl = o => o.name.replace(/^mixamorig:?/, '');
    if (nyala) { const baru = []; M.traverse(m => { if (m.isMesh && !LB.sudah.has(m) && !m.userData.lapisanBantu) baru.push(m); }); if (baru.length) { M.updateMatrixWorld(true); let utama = null; M.traverse(m => { if (!utama && m.isSkinnedMesh && !m.userData.lapisanBantu && m.skeleton.bones.some(b => tl(b) === 'LeftForeArm') && m.skeleton.bones.some(b => tl(b) === 'LeftLeg')) utama = m; });
        const siap = []; for (const m of baru) { LB.sudah.add(m); if (!utama) continue; let sk = m.isSkinnedMesh ? m.skeleton : null, t0 = null; if (!sk) { let o = m; while (o && !o.isBone) o = o.parent; if (!o || !/^(Left|Right)(Arm|ForeArm|UpLeg|Leg)$/.test(tl(o))) continue; t0 = o; sk = utama.skeleton; } else if (!sk.bones.some(b => /ForeArm|UpLeg|Shoulder/.test(tl(b)))) continue;
          let K = LB.rk.get(sk); if (!K) { const R = rancang(T, sk.bones.map(tl), sk.boneInverses), h = R.nama.map(n => { const b = new T.Bone(); b.name = n; b.matrixAutoUpdate = false; return b; }); K = { R, h, tulang: sk.bones, sk: new T.Skeleton([...sk.bones, ...h], [...sk.boneInverses.map(x => x.clone()), ...h.map(() => new T.Matrix4())]) }; LB.rk.set(sk, K); }
          const g = m.geometry.clone(), n = g.attributes.position.count, v = new T.Vector3(), b = { p: new Float32Array(n * 3), j: new Uint8Array(n * 4), b: new Uint8Array(n * 4), i: g.index ? g.index.array : Uint32Array.from({ length: n }, (_, i) => i) }; let ikat = m.bindMatrix; if (t0) { const q = sk.bones.indexOf(t0); g.applyMatrix4(sk.boneInverses[q].clone().invert().multiply(t0.matrixWorld.clone().invert()).multiply(m.matrixWorld)); ikat = new T.Matrix4(); for (let i = 0; i < n; i++) { b.j[i * 4] = q; b.b[i * 4] = 255; } }
          for (let i = 0; i < n; i++) { v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(ikat); b.p.set([v.x, v.y, v.z], i * 3); if (!t0) { const w = [0, 1, 2, 3].map(c => g.attributes.skinWeight.getComponent(i, c)), t = w.reduce((x, y) => x + y, 0) || 1, q = w.map(x => Math.round(x / t * 255)); q[q.indexOf(Math.max(...q))] += 255 - q.reduce((x, y) => x + y, 0); for (let c = 0; c < 4; c++) { b.j[i * 4 + c] = g.attributes.skinIndex.getComponent(i, c); b.b[i * 4 + c] = q[c]; } } }
          siap.push({ m, g, b, K, t0, ikat }); }
        const U = siap.find(x => x.m === utama); if (U && G.YTSendiHalus && utama.userData.bagian) { const L = siap.filter(x => x !== U && x.K === U.K), n = L.reduce((a, x) => a + x.b.j.length / 4, 0), P = { p: new Float32Array(n * 3), j: new Uint8Array(n * 4), b: new Uint8Array(n * 4) }; let o = 0; for (const x of L) { P.p.set(x.b.p, o * 3); P.j.set(x.b.j, o * 4); P.b.set(x.b.b, o * 4); x.o = o; o += x.b.j.length / 4; }
          G.YTSendiHalus.halus(U.b, utama.skeleton.bones.map(tl), P, utama.userData.bagian); for (const x of L) { x.b.j.set(P.j.subarray(x.o * 4, x.o * 4 + x.b.j.length)); x.b.b.set(P.b.subarray(x.o * 4, x.o * 4 + x.b.b.length)); } }
        for (const { m, g, b, K, t0, ikat } of siap) { bobot(K.R, b); g.setAttribute('skinIndex', new T.BufferAttribute(b.j, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(b.b, 4, true)); const x = new T.SkinnedMesh(g, m.material); x.userData.lapisanBantu = 1; x.userData.asal = m; x.frustumCulled = false; x.castShadow = m.castShadow; x.receiveShadow = m.receiveShadow; x.renderOrder = m.renderOrder; if (!t0) { x.position.copy(m.position); x.quaternion.copy(m.quaternion); x.scale.copy(m.scale); } (t0 ? M : m.parent).add(x); x.updateMatrixWorld(true); x.bind(K.sk, ikat.clone()); LB.L.push([m, x]); } } }
    for (const [m, x] of LB.L) { let v = true, o = m; while (o && o !== M) { if (!o.visible) v = false; o = o.parent; } x.visible = nyala && v; x.material = m.material; if (nyala) m.layers.set(31); else m.layers.set(0); }
    if (!nyala) return; const sama = LB.kunci === kunci; LB.kunci = kunci; M.updateMatrixWorld(true); for (const K of LB.rk.values()) { const lalu = sama && K.R.kini ? K.R.kini.slice() : null; pose(K.R, (i, m) => m.copy(K.tulang[i].matrixWorld), K.h, lalu ? i => lalu[i] : null); for (const b of K.h) { b.updateMatrix(); b.matrixWorld.copy(b.matrix); } } }
  /* induk[i] = tulang asli tempat tulang ke-i menempel (tulang asli = dirinya sendiri): dipakai alat ukur yang mengelompokkan kulit per tulang */
  function induk(R) { const o = Array.from({ length: R.nt + R.nama.length }, (_, i) => i); for (const p of R.P) p.k.forEach((k, j) => { if (k) o[p.simpul[j]] = p.iD; }); for (const c of R.C) o[c.no] = c.iSendi; return o; }
  G.YTSendiBantu = { induk, rancang, bobot, jalur, pose, sudut, lapisi };
})(typeof window !== 'undefined' ? window : globalThis);
