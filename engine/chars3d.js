/* YT-Perang · karakter 3D (versi C): wajah & seragam dari gambar 2D (chars.js) ditempel ke bentuk 3D,
   topi/lengan/kaki 3D, kerangka gerak bersama (jalan: panggul-dada berlawanan, tumit-jari, siku menyusul;
   berhenti: mengendap; diam: bernapas).
   Satuan internal = piksel kartu (560×840, tanah di y 820); root diskalakan ke meter (tinggi kartu = hMeters).
   Pakai:  const c = YTChars3D.make(THREE, 'host', 1.95, {hull:true, mat:'toon'});  scene.add(c.root);
           c.pose({t, ph, vv, q, ant, st:{expr,talk,blink,look,armL,armR,handL,handR,wind}});            */
(function (root) {
  const GY = 820, CX = 280, TOP = 40, HH = 190, HW = 168, SHY = TOP + HH + 26, NECK = SHY - 10;
  const lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); }, XB_LEG = .889;   // panjang kaki X Bot (m), rig sumber klip CozyClay
  // ---- pustaka gerak CozyClay (window.GERAK_LIB = {nama: data bake}; dipasang build) ----
  /* kepala mocap ditegakkan: penanda kepala CMU dipasang beda-beda tiap sesi rekaman, jadi tiap klip membawa miring-angguk bawaan sendiri
     (mis. `menunggu` = berdiri diam, wajah terekam mendongak 17° terus-menerus). Untuk klip berkepala 'asli' dihitung arah wajah tegak-dunia
     ≈ −(hipX + torX + kepX) pada frame badan tegak. Patokannya kuartil bawah (bukan median): klip yang wajahnya bahkan di saat paling rendah pun
     masih mendongak = miring bawaan rekaman, digeser supaya kuartil bawah = −5° (sedikit menunduk, seperti orang melihat jalan). Klip yang kepalanya
     memang banyak bergerak (tertawa terbahak, jatuh berputar) kuartil bawahnya sudah rendah → tidak tersentuh. Anggukan & gerak kepala di dalam klip tetap; klip menunduk tidak disentuh; klip yang memang menatap ke atas dikecualikan. */
  const KEP_ATAS = { 'lompat-tangkap': 1, sundul: 1 };
  const kepTegak = (d, nama) => { if (!d || !d.f || d.kepala !== 'asli' || d.__kep !== undefined || KEP_ATAS[nama] || root.KEPALA_TEGAK === 0) return;
    const c = d.kolom, ix = n => c.indexOf(n), iK = ix('kepX'), iH = ix('hipX'), iT = ix('torX'); d.__kep = 0; if (iK < 0) return;
    const up = []; for (const r of d.f) { const bd = (iH < 0 ? 0 : r[iH]) + (iT < 0 ? 0 : r[iT]); if (Math.abs(bd) < .8) up.push(-(bd + r[iK])); }
    if (up.length < d.f.length * .3) return; up.sort((x, y) => x - y); const q1 = up[up.length >> 2], tgt = -5 / 57.3;
    if (q1 <= tgt) return; const off = Math.min(q1 - tgt, 35 / 57.3); d.__kep = off; for (const r of d.f) r[iK] += off; };
  const LIB = () => { const R = root.GERAK_LIB; if (!R) return {}; if (!R.__k) { R.__k = 1; for (const k in R) if (R[k] && R[k].kolom) { R[k].__c = R[k].kolom; kepTegak(R[k], k); } R.jalanCepat = R['jalan-cepat']; } return R; };
  // Interpolasi antar-frame klip: kurva Catmull-Rom lewat 4 frame (z = sebelum a, c = sesudah b) → kecepatan tidak patah di tiap frame 24 fps.
  // Loncatan > π antar-frame = sudut yang sama ditulis beda putaran → ambil jalan terpendek.
  const P2 = 6.283185307, dK = d => d > 3.2 || d < -3.2 ? d - Math.round(d / P2) * P2 : d;
  const rowK = (cols, a, b, k, z, c, o = {}) => { const k2 = k * k, k3 = k2 * k, h1 = 3 * k2 - 2 * k3, h2 = k3 - 2 * k2 + k, h3 = k3 - k2;
    for (let j = 0; j < cols.length; j++) { const d1 = dK(b[j] - a[j]), d0 = z ? dK(a[j] - z[j]) : d1, d2 = c ? dK(c[j] - b[j]) : d1; o[cols[j]] = a[j] + d1 * h1 + (d0 + d1) * .5 * h2 + (d1 + d2) * .5 * h3; } return o; };
  const cycAt = (d, u) => { if (d.__kep === undefined) kepTegak(d, d.nama); const n = d.f.length, x = ((u % 1) + 1) % 1 * n, i = Math.floor(x) % n; return rowK(d.kolom, d.f[i], d.f[(i + 1) % n], x - Math.floor(x), d.f[(i + n - 1) % n], d.f[(i + 2) % n]); };
  // ekspresi bawaan klip: d.ekspresi = 'nama' atau [[bagian 0..1, 'nama'], …] (dipakai hanya kalau adegan tidak menentukan st.expr)
  const exprAt = (d, f) => { const e = d && d.ekspresi; if (!e) return undefined; if (typeof e === 'string') return e; let x; for (const [f0, v] of e) if (f >= f0 - 1e-6) x = v; return x; };
  /* lapisan gaya siklus (TOKOH_V2). Diukur terhadap animasi rujukan (three.js Soldier/Xbot = Mixamo, RobotExpressive = kartun buatan tangan),
     siklus mocap kita "lebih kecil" hampir di semua ukuran: panggul nyaris tidak berputar (2° vs 11–14°; putaran itu ada di kanal `yaw` yang dibuang saat siklus),
     lengan menempel badan (1° vs 16–18°), ayunan paha/lutut/lengan & puntir bahu lebih kecil, lutut terkunci lurus, sprint membungkuk 46° (rujukan 10–12°).
     gaya(d) mengembalikan salinan data siklus yang sudah dikoreksi (di-cache per data); kaki tetap tidak meluncur karena akar dihitung dari data hasil koreksi. */
  const GAYA = new WeakMap();
  const gaya = d => { if (!d || !d.f || d.jenis !== 'siklus' || root.GAYA_GERAK === 0) return d; let g = GAYA.get(d); if (g) return g;
    const ix = n => d.kolom.indexOf(n), n = d.f.length, rata = c => c < 0 ? 0 : d.f.reduce((a, r) => a + r[c], 0) / n, I = {}, M = {};
    for (const k of ['yaw', 'hipX', 'hipY', 'torX', 'torY', 'bob', 'kepX', 'kR_th', 'kL_th', 'kR_kn', 'kL_kn', 'lR_sx', 'lL_sx', 'lR_sz', 'lL_sz']) { I[k] = ix(k); M[k] = rata(I[k]); }
    const rebah = Math.abs(M.hipX + M.torX) > 1.0, lebih = Math.max(0, M.hipX - .38) * .85, kuat = (r, k, f) => { if (I[k] >= 0) r[I[k]] = M[k] + (r[I[k]] - M[k]) * f; };
    // putaran panggul = kanal yaw tanpa hanyutan (awal dan akhir siklus harus menyambung, kalau tidak seluruh badan meloncat tiap putaran) dan tanpa rata-rata
    let yw = null; if (I.yaw >= 0 && I.hipY >= 0 && n > 3) { const y = d.f.map(r => r[I.yaw]), celah = y[n - 1] + (y[n - 1] - y[n - 2]) - y[0]; yw = y.map((v, i) => v - celah * i / n); const m = yw.reduce((a, v) => a + v, 0) / n; yw = yw.map(v => v - m); }
    const f = d.f.map((r0, fi) => { const r = r0.slice(); if (rebah) return r;
      if (yw) r[I.hipY] += yw[fi] * 1.3;                                  // putaran panggul dikembalikan
      kuat(r, 'kR_th', 1.18); kuat(r, 'kL_th', 1.18); kuat(r, 'torY', 1.4); kuat(r, 'bob', 1.3); kuat(r, 'lR_sx', 1.25); kuat(r, 'lL_sx', 1.25);
      for (const k of ['kR_kn', 'kL_kn']) if (I[k] >= 0) { const v = M[k] + (r[I[k]] - M[k]) * 1.15; r[I[k]] = Math.sign(M[k] || 1) * Math.hypot(v, .12); }   // lutut tidak pernah terkunci lurus
      for (const [kz, kx, sg] of [['lR_sz', 'lR_sx', -1], ['lL_sz', 'lL_sx', 1]]) if (I[kz] >= 0) r[I[kz]] += sg * .2 * Math.max(0, 1 - Math.abs(r0[I[kx]] || 0) / 1.4);   // lengan yang menggantung dibuka ±11° dari badan
      if (lebih > 0) { r[I.hipX] -= lebih; if (I.kepX >= 0) r[I.kepX] += lebih; for (const k of ['kR_th', 'kL_th']) if (I[k] >= 0) r[I[k]] += lebih; }   // paha anak panggul: arah paha di dunia dipertahankan                                 // condong berlebihan dikurangi, kepala disesuaikan
      return r; });
    if (!rebah && root.GULIR_KAKI !== 0) gulirKaki(d.kolom, f, d.xbLeg);
    g = { ...d, f, __c: d.kolom }; GAYA.set(d, g); GAYA.set(g, g); return g; };
  /* gulir kaki tumit→ujung (TOKOH_V2, siklus saja). Diukur ke Soldier/Xbot (Mixamo): saat tumit mendarat ujung sepatu naik ~20° (lari ~12°),
     saat kaki lepas tumit sudah terangkat −10…−15° (lari ~−20°), dan selama mengayun ujung tidak menukik lebih dari ~−50°.
     Siklus mocap kita: mendarat 10° (jalan-gagah), lepas masih rata (+4°), mengayun −65…−88°. Fase tapak dicari dari tinggi pergelangan
     (FK bidang sagital, satuan meter X Bot); hanya kaki yang benar-benar melangkah maju (pergelangan mundur relatif panggul saat menapak). */
  const gulirKaki = (kol, f, leg) => { const ix = c => kol.indexOf(c), n = f.length, Lg = (leg || .882) / 2, cH = ix('hipX'), cB = ix('bob'), D = Math.PI / 180;
    if (n < 8) return; const lun = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
    for (const s of ['R', 'L']) { const cT = ix('k' + s + '_th'), cK = ix('k' + s + '_kn'), cF = ix('k' + s + '_ft'); if (cT < 0 || cK < 0 || cF < 0) continue;
      const A = f.map(r => (cH >= 0 ? r[cH] : 0) + r[cT]), B = f.map((r, i) => A[i] + r[cK]);
      const h = f.map((r, i) => (cB >= 0 ? r[cB] : 0) - Lg * (Math.cos(A[i]) + Math.cos(B[i]))), z = A.map((a, i) => -Lg * (Math.sin(a) + Math.sin(B[i])));
      const p = f.map((r, i) => -(B[i] + r[cF])), h0 = Math.min(...h), kon = h.map(v => v - h0 < .06 * Lg), fr = kon.filter(Boolean).length / n;
      if (fr < .12 || fr > .78) continue;
      let dz = 0, nk = 0; for (let i = 0; i < n; i++) if (kon[i] && kon[(i + 1) % n]) { dz += z[(i + 1) % n] - z[i]; nk++; }
      if (!nk || dz / nk > -.004) continue;                                         // di tempat / mundur / menyamping: biarkan
      const lari = fr < .36, Phs = (lari ? 12 : 20) * D, Pto = (lari ? -22 : -15) * D, a = Math.max(2, Math.round(.12 * n)), b = Math.max(2, Math.round(.14 * n)), c = Math.max(2, Math.round(.16 * n)), e2 = Math.max(2, Math.round(.1 * n));
      const naik = new Array(n).fill(0), turun = new Array(n).fill(0);
      for (let i = 0; i < n; i++) { if (!kon[i] || kon[(i + n - 1) % n]) continue; let j = i; while (kon[(j + 1) % n] && j - i < n) j++; j %= n;   // tapak i … j
        const dh = Math.max(0, Phs - p[i]), dt = Math.min(0, Pto - p[j]);
        for (let k = -a; k <= b; k++) { const q = (i + k + n) % n, w = k <= 0 ? lun((k + a) / a) : 1 - lun(k / b); naik[q] = Math.max(naik[q], dh * w); }
        for (let k = -c; k <= e2; k++) { const q = (j + k + n) % n, w = k <= 0 ? lun((k + c) / c) : 1 - lun(k / e2); turun[q] = Math.min(turun[q], dt * w); } }
      let del = p.map((v, i) => { const pp = v + naik[i] + turun[i], ex = -42 * D - pp; return naik[i] + turun[i] + (ex > 0 ? .7 * ex * ex / (ex + .04) : 0); });
      for (let it = 0; it < 2; it++) del = del.map((_, i) => (del[(i + n - 2) % n] + 2 * del[(i + n - 1) % n] + 3 * del[i] + 2 * del[(i + 1) % n] + del[(i + 2) % n]) / 9);
      f.forEach((r, i) => { r[cF] -= del[i]; }); } };
  const loopAt = (d, t) => cycAt(d, t * (d.fps || 24) / d.f.length);
  const mixK = (A, B, k) => { const o = {}; for (const c in A) o[c] = typeof A[c] === 'number' ? A[c] + (B[c] - A[c]) * k : A[c]; return o; };

  function make(THREE, lookName, hMeters, opts = {}) {
    const YC = root.YTChars, L = typeof lookName === 'string' ? YC.LOOKS[lookName] : lookName, INK = YC.INK;
    // TOKOH_V2 (window.TOKOH_V2 / opts.v2): badan berpinggul
    //   - sendi panggul naik ke dalam mantel (30% tinggi mantel) → paha lebih panjang, tersembunyi saat berdiri (siluet berdiri sama persis)
    //   - rok mantel (di bawah panggul) melipat mengikuti paha: duduk/jongkok/menendang terbaca, lutut tidak menembus kain
    //   - pinggang menekuk: bagian atas mantel ikut dada, bagian bawah ikut panggul
    //   - sepatu membulat
    const V2 = opts.v2 ?? !!root.TOKOH_V2;
    const S = hMeters / 840, HEM = L.coatLen, HIP = V2 && L.pinggul ? L.pinggul : V2 && L.celana && L.belt ? Math.min(HEM - 12, SHY + 167) : HEM - 12 - (V2 ? Math.round((HEM - SHY) * .3) : 0);   // L.pinggul (TOKOH_V2): tinggi panggul ditetapkan → atur panjang tungkai   // jaket bersabuk + celana: panggul tepat di garis sabuk
    const yUp = py => GY - py;                                     // card y (down) → px up from ground
    const grad = new THREE.DataTexture(new Uint8Array([140, 140, 140, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat);
    grad.needsUpdate = true; grad.minFilter = grad.magFilter = THREE.NearestFilter;
    // matcap cel: bayangan tetap, tidak ikut lampu adegan (lampu hangat bikin kilau emas di bahan toon)
    let MCAP = null; if (opts.mat !== 'toon' && opts.mat !== 'std') { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), im = g.createImageData(128, 128), Lx = -.45, Ly = .55, Lz = .7, ln = Math.hypot(Lx, Ly, Lz);
      for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const nx = (x - 63.5) / 63.5, ny = (63.5 - y) / 63.5, r2 = nx * nx + ny * ny, i = (y * 128 + x) * 4; if (r2 > 1) { im.data[i + 3] = 0; continue; }
        const nz = Math.sqrt(1 - r2), d = (nx * Lx + ny * Ly + nz * Lz) / ln, v = d > .12 ? 236 : 186, rim = r2 > .9 && d < .12 ? -12 : 0; im.data[i] = v + rim; im.data[i + 1] = v - 3 + rim; im.data[i + 2] = v - 6 + rim; im.data[i + 3] = 255; }
      g.putImageData(im, 0, 0); MCAP = new THREE.CanvasTexture(cv); MCAP.colorSpace = THREE.SRGBColorSpace; }
    const MC = {}, dimC = c => opts.dim ? '#' + new THREE.Color(c).multiplyScalar(opts.dim).getHexString() : c, mat = c0 => { const c = dimC(c0); return MC[c] || (MC[c] = opts.mat === 'std' ? new THREE.MeshStandardMaterial({ color: c, roughness: .82 }) : (MCAP ? new THREE.MeshMatcapMaterial({ color: c, matcap: MCAP, toneMapped: false }) : new THREE.MeshToonMaterial({ color: c, gradientMap: grad, toneMapped: opts.toneMapped !== false }))); };
    const inkM = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
    const meshes = [];
    function P(par, geo, col, x = 0, y = 0, z = 0, hull = 5) {
      const m = new THREE.Mesh(geo, typeof col === 'string' ? mat(col) : col); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; par.add(m); meshes.push(m);
      if (hull && opts.hull !== false) { geo.computeBoundingSphere(); const r = geo.boundingSphere.radius, h = new THREE.Mesh(geo, inkM); h.scale.setScalar(1 + hull / Math.max(4, r)); m.add(h); meshes.push(h); }
      return m;
    }
    const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12).translate(0, -l / 2, 0);
    /* engsel jari sepatu (TOKOH_V2): bagian depan sepatu menekuk di bola kaki (z=26, sol y=-26) seperti tulang jari kaki pada rig Mixamo.
       Bukan pecahan mesh (tidak ada sambungan/celah): titik sudut sepatu di depan bola kaki diputar, dengan pita halus ±9 px supaya lipatannya membulat.
       set(θ) θ>0 = jari menekuk ke atas (tumit terangkat, ujung tetap rata di tanah). Garis tinta ikut karena berbagi geometri. */
    const engselJari = ft => { const ZB = 26, YB = -26, W = 9, ms = [];
      ft.children.forEach(m => { if (!m.isMesh) return; m.updateMatrix(); const g = m.geometry, pa = g.attributes.position, na = g.attributes.normal, n = pa.count, M = m.matrix, N = new THREE.Matrix3().setFromMatrix4(M);
        const p0 = new Float32Array(n * 3), n0 = new Float32Array(n * 3), v = new THREE.Vector3(); let ada = false;
        for (let i = 0; i < n; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(M); p0.set([v.x, v.y, v.z], i * 3); if (v.z > ZB - W) ada = true; if (na) { v.fromBufferAttribute(na, i).applyMatrix3(N); n0.set([v.x, v.y, v.z], i * 3); } }
        if (ada) ms.push({ g, p0, n0: na ? n0 : null, inv: M.clone().invert(), invN: N.clone().invert() }); });
      const v = new THREE.Vector3(), J = { th: 0, set(th) { th = Math.max(0, Math.min(.85, th)); if (Math.abs(th - J.th) < 2e-3) return; J.th = th;
        for (const o of ms) { const pa = o.g.attributes.position, na = o.g.attributes.normal, n = pa.count;
          for (let i = 0; i < n; i++) { const y = o.p0[i * 3 + 1], z = o.p0[i * 3 + 2], u = (z - ZB + W) / (2 * W), w = u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), a = -th * w, ca = Math.cos(a), sa = Math.sin(a);
            v.set(o.p0[i * 3], YB + (y - YB) * ca - (z - ZB) * sa, ZB + (y - YB) * sa + (z - ZB) * ca).applyMatrix4(o.inv); pa.setXYZ(i, v.x, v.y, v.z);
            if (o.n0) { const ny = o.n0[i * 3 + 1], nz = o.n0[i * 3 + 2]; v.set(o.n0[i * 3], ny * ca - nz * sa, ny * sa + nz * ca).applyMatrix3(o.invN).normalize(); na.setXYZ(i, v.x, v.y, v.z); } }
          pa.needsUpdate = true; if (na) na.needsUpdate = true; } } };
      return ms.length ? J : null; };
    const C = { root: new THREE.Group(), look: L }, _M4 = new THREE.Matrix4(), _V3 = new THREE.Vector3();
    const _Qt = new THREE.Quaternion(), _Qw = new THREE.Quaternion(), _Qi = new THREE.Quaternion(), _Minv = new THREE.Matrix4(), _M4b = new THREE.Matrix4();
    const body = new THREE.Group(); body.scale.setScalar(S); C.root.add(body);

    // ---------- kaki ----------
    C.hip = new THREE.Group(); C.hip.position.y = yUp(HIP); body.add(C.hip);
    const legLen = (yUp(HIP) - 32) / 2;
    const CEL = V2 && L.celana ? L.celana : null;                    // { warna:[terang,gelap], pendek?, kaus?, kulit? } → kaki bercelana (hanya TOKOH_V2)
    const RP = CEL ? (CEL.pendek ? 27 : 33) : 24, RB = CEL ? (CEL.pendek ? 19 : 25) : 19;   // jari-jari paha/betis rata-rata untuk penjaga tembus
    /* bentuk kaki berotot (TOKOH_V2 bercelana): profil putar (lathe) dari daftar [jari-jari, y] atas→bawah, dihaluskan spline.
       Penampang sedikit lonjong (dz), betis menonjol ke belakang (bel: [y puncak, tambahan]) — seperti kaki kartun rujukan: paha tebal → lutut menyempit → betis → pergelangan ramping. */
    const bentukKaki = (prof, dz = .94, bel = null) => { const sp = new THREE.SplineCurve(prof.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(prof.length * 6).reverse();
      const g = new THREE.LatheGeometry([new THREE.Vector2(0, sp[0].y)].concat(sp, [new THREE.Vector2(0, sp[sp.length - 1].y)]), 22).scale(1, 1, dz);
      if (bel) { const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) { const z = pa.getZ(i); if (z < 0) { const u = (pa.getY(i) - bel[0]) / bel[2]; pa.setZ(i, z * (1 + bel[1] * Math.exp(-u * u))); } } g.computeVertexNormals(); }
      return g; };
    const rDi = (prof, y) => { for (let i = 1; i < prof.length; i++) if (y >= prof[i][1]) { const [r0, y0] = prof[i - 1], [r1, y1] = prof[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return prof[prof.length - 1][0]; };
    if (CEL) { const pg = P(C.hip, new THREE.SphereGeometry(1, 18, 12).scale(66, 44, 50), CEL.warna[0], 0, -8, 0, 0); pg.userData.part = 'panggul'; }
    C.legs = [-1, 1].map(k => {
      const th = new THREE.Group(); th.position.set(k * (CEL ? 31 : 26), 0, 0); C.hip.add(th);
      const sh = new THREE.Group(); sh.position.y = -legLen; th.add(sh);
      if (CEL) {   // kaki berisi + detail pakaian (standar kit: siluet benar, bagian sekunder, detail kecil)
        const [c1, c2] = CEL.warna, kulit = CEL.kulit || '#f6f3ec', strip = CEL.strip || c2, cyl = (r1, r2, h, y) => new THREE.CylinderGeometry(r1, r2, h, 18).translate(0, y, 0);
        if (CEL.pendek) {
          P(th, bentukKaki([[25, 8], [24.5, -legLen * .25], [20.5, -legLen * .68], [17.5, -legLen]]), kulit, 0, 0, 0, 3);                              // paha berisi menyempit ke lutut
          P(sh, new THREE.SphereGeometry(18, 14, 10).scale(1, 1, 1.08).translate(0, 0, 1.5), kulit, 0, 0, 0, 0);                                    // tempurung lutut
          const pj = legLen * .5; P(th, cyl(29, 35, pj, -pj / 2), c1, 0, 0, 0, 3);                                                               // pipa celana melebar ke bawah
          P(th, cyl(35.6, 35.6, 7, -pj + 3.5), strip, 0, 0, 0, 0);                                                                               // kelim bawah
          P(th, new THREE.BoxGeometry(5, pj - 10, 16).translate(k * 31.5, -pj / 2 + 3, 0), strip, 0, 0, 0, 0);                                   // setrip samping
          const bt = [[17, 6], [20.5, -legLen * .26], [15.5, -legLen * .66], [12.5, -legLen + 6]], bel = [-legLen * .28, .32, legLen * .22];   // betis menonjol ke belakang
          P(sh, bentukKaki(bt, .94, bel), kulit, 0, 0, 0, 3);
          if (CEL.kaus) { const kj = legLen * .56, y0 = -legLen + kj, ks = [[rDi(bt, y0) + 2, y0], [rDi(bt, -legLen * .66) + 2, -legLen * .66], [14.5, -legLen + 4]];   // kaus kaki: badan mengikuti betis, lipatan atas, dua setrip, pelindung tulang kering
            P(sh, bentukKaki(ks, .94, bel), CEL.kaus, 0, 0, 0, 3); P(sh, cyl(ks[0][0] + 1.6, ks[0][0] + 1.6, 13, y0 - 2), CEL.kaus, 0, 0, 0, 2);
            [14, 23].forEach(d => P(sh, cyl(ks[0][0] + 1.9, ks[0][0] + 1.9, 4, y0 - 2 - d + 9), strip, 0, 0, 0, 0));
            P(sh, new THREE.SphereGeometry(1, 12, 10).scale(13, kj * .36, 9).translate(0, y0 - kj * .5, 13), CEL.kaus, 0, 0, 0, 0); }
        } else {
          const pa = [[37, 10], [36, -legLen * .22], [31, -legLen * .55], [25.5, -legLen * .85], [24, -legLen]], rk = rDi(pa, -legLen * .52) * .97;   // paha: tebal di atas, menyempit ke lutut
          P(th, bentukKaki(pa), c1, 0, 0, 0, 3); P(sh, new THREE.SphereGeometry(25.5, 14, 10).scale(1, 1, 1.08).translate(0, 0, 3), c1, 0, 0, 0, 0);   // lutut
          P(sh, bentukKaki([[24.5, 6], [27.5, -legLen * .25], [22.5, -legLen * .6], [20.5, -(legLen - 32)]], .94, [-legLen * .27, .2, legLen * .22]), c1, 0, 0, 0, 3);   // pipa celana betis
          if (!CEL.polos) P(th, new THREE.BoxGeometry(9, 46, 34).translate(k * (rk + .5), -legLen * .52, 2), c1, 0, 0, 0, 2);                                     // kantong kargo + tutup + kancing
          if (!CEL.polos) { P(th, new THREE.BoxGeometry(11, 15, 37).translate(k * (rk + 1), -legLen * .52 + 20, 2), c2, 0, 0, 0, 0); P(th, new THREE.SphereGeometry(3.2, 8, 6), '#b9a46a', k * (rk + 7), -legLen * .52 + 15, 2, 0);
          P(sh, new THREE.BoxGeometry(30, 26, 6).translate(0, -4, 20), c2, 0, 0, 0, 0); }   // celana polos (Opa): tanpa kantong kargo & tambalan                                                           // tambalan lutut
          P(sh, new THREE.TorusGeometry(21, 6.5, 8, 18).rotateX(Math.PI / 2).translate(0, -legLen + 40, 0), c1, 0, 0, 0, 2);                      // celana digelembungkan di atas sepatu
        }
      } else { P(th, cap(6, legLen), INK, 0, 0, 0, 0); P(sh, cap(6, legLen), INK, 0, 0, 0, 0); }
      const ft = new THREE.Group(); ft.position.y = -legLen; sh.add(ft); if (V2 && root.SEPATU_BESAR !== 0) ft.scale.set(1.22, 1.14, 1.26);   // sepatu kartun lebih gempal (titik jaga sol tetap di koordinat lokal)
      if (V2) {   // sepatu bot membulat: sol lonjong + punggung kaki rendah memanjang + kubah pergelangan; ukuran luar sama dengan balok lama (titik sol (0,-26,-22)…(0,-26,50) tetap)
        P(ft, new THREE.CylinderGeometry(19, 19.5, 8, 24).scale(1, 1, 36 / 19).translate(0, -22, 14), L.boots[1], 0, 0, 0, 2);
        P(ft, new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(17.5, 21, 34.5).translate(0, -19, 14), L.boots[0], 0, 0, 0, 3);
        P(ft, new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(16.5, 31, 21).translate(0, -19, -1), L.boots[0], 0, 0, 0, 3);
        if (CEL) { const tali = CEL.pendek ? '#f4f2ec' : '#8a7a58';
          for (let i = 0; i < (CEL.pendek ? 3 : 4); i++) P(ft, new THREE.BoxGeometry(17, 2.6, 3.2).translate(0, -4.5 - i * 3.6, 15 + i * 6.4), tali, 0, 0, 0, 0).rotation.x = .5;   // tali sepatu
          if (CEL.pendek) { [[-11, 40], [11, 40], [-12, 16], [12, 16], [-10, -12], [10, -12]].forEach(([x, z]) => P(ft, new THREE.CylinderGeometry(3.6, 2.8, 5, 8).translate(x, -27.5, z), L.boots[1], 0, 0, 0, 0));   // pul
            P(ft, new THREE.BoxGeometry(2.5, 7, 30).translate(k * 16.6, -12, 12), '#f4f2ec', 0, 0, 0, 0).rotation.x = .28;                        // setrip samping sepatu
            P(ft, new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(11, 9, 8).translate(0, 1, 9), L.boots[0], 0, 0, 0, 0); }   // lidah
          else { P(ft, new THREE.CylinderGeometry(20, 18.5, 50, 16).translate(0, 16, -1), L.boots[0], 0, 0, 0, 3);                                 // leher bot tinggi
            P(ft, new THREE.TorusGeometry(19.5, 2.6, 6, 16).rotateX(Math.PI / 2).translate(0, 40, -1), L.boots[1], 0, 0, 0, 0);
            P(ft, new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(18.3, 15, 15).translate(0, -19, 34), L.boots[1], 0, 0, 0, 0);   // topi ujung sepatu
            P(ft, new THREE.BoxGeometry(34, 6, 22).translate(0, -27, -9), L.boots[1], 0, 0, 0, 0); } }                                             // hak
      } else {       P(ft, new THREE.BoxGeometry(34, 30, 66).translate(0, -4, 14), L.boots[0], 0, 0, 0, 3); P(ft, new THREE.BoxGeometry(38, 8, 72).translate(0, -22, 14), L.boots[1], 0, 0, 0, 2); }
      return { th, sh, ft, len: legLen, jk: V2 ? engselJari(ft) : null };
    });

    // ---------- badan: mantel bulat + gambar seragam 2D di bagian depan ----------
    C.torso = new THREE.Group(); C.hip.add(C.torso);
    const h0 = -(HEM - HIP), hTop = HIP - (SHY - 14), hS = HIP - SHY;
    const NL = 14;                                                   // V2: kepala naik segini (px) supaya leher terlihat
    const WY = hS * .42, WB = hS * .2;                              // tinggi pinggang & setengah lebar pita tekuk (px di atas titik panggul)
    const prof = [[1, h0], [92, h0], [90, h0 + (hS - h0) * .3], [85, h0 + (hS - h0) * .62], [80, hS - 40], [74, hS], [50, hTop - 4], [1, hTop]].map(([r, y]) => new THREE.Vector2(r, y));
    if (V2) { const d = []; for (let i = 0; i < prof.length - 1; i++) { const n = i === 0 || i === prof.length - 2 ? 1 : Math.max(1, Math.round(Math.abs(prof[i + 1].y - prof[i].y) / 16)); for (let k = 0; k < n; k++) d.push(prof[i].clone().lerp(prof[i + 1], k / n)); } d.push(prof[prof.length - 1]); prof.length = 0; prof.push(...d); }   // cincin tiap ±16 px → tekukan pinggang mulus
    C.coatM = [P(C.torso, new THREE.LatheGeometry(prof, 32), L.coat[0], 0, 0, 0, 5)]; C.coatM[0].scale.z = .74;
    const BX0 = CX - 112, BY0 = SHY - 44, BW = 224, BH = HEM + 18 - BY0;
    C.bodyCv = document.createElement('canvas'); C.bodyCv.width = BW * 2; C.bodyCv.height = BH * 2; C.bodyTx = new THREE.CanvasTexture(C.bodyCv); C.bodyTx.colorSpace = THREE.SRGBColorSpace;
    {
      const g = new THREE.LatheGeometry(prof, 32, -Math.PI / 2, Math.PI), p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 112) / BW, 1 - ((HIP - p.getY(i)) - BY0) / BH);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: C.bodyTx, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false }));
      m.scale.set(1.012, 1, .75); C.torso.add(m); meshes.push(m); C.coatM.push(m);
    }

    C.coatM.forEach(m => { m.userData.base = Float32Array.from(m.geometry.attributes.position.array); });
    // ---------- lengan 3D (sudut seperti di kartu 2D) ----------
    C.arms = [-1, 1].map(k => {
      const sh = new THREE.Group(); let cl = null;
      if (V2) {   // tulang selangka: bahu ikut naik saat lengan diangkat (poros dekat pangkal leher), plus bola bahu supaya sambungan ke badan tetap tertutup
        cl = new THREE.Group(); cl.position.set(k * 16, HIP - (SHY + 18), 0); C.torso.add(cl); sh.position.set(k * 51, 0, 0); cl.add(sh); P(sh, new THREE.SphereGeometry(21, 14, 10), L.coat[0], 0, 0, 0, 4);
      } else { sh.position.set(k * 67, HIP - (SHY + 18), 0); C.torso.add(sh); }
      P(sh, cap(17, 104), L.coat[0], 0, 0, 0, 4);
      const pdk = V2 && L.lenganPendek, kulitL = (L.celana && L.celana.kulit) || '#f6f3ec';
      const el = new THREE.Group(); el.position.y = -104; sh.add(el); P(el, cap(pdk ? 14.5 : 16, 88), pdk ? kulitL : L.coat[0], 0, 0, 0, 4);
      if (pdk) { P(sh, new THREE.CylinderGeometry(19, 21, 62, 14).translate(0, -30, 0), L.coat[0], 0, 0, 0, 3); P(sh, new THREE.CylinderGeometry(21.6, 21.6, 7, 14).translate(0, -60, 0), L.trim || L.coat[1], 0, 0, 0, 0); P(sh, new THREE.SphereGeometry(14.5, 10, 8), kulitL, 0, -104, 0, 0); }   // lengan kaus + kelim + siku
      if (L.sarung && V2) { P(el, new THREE.CylinderGeometry(19, 17, 26, 12).translate(0, -80, 0), L.sarung, 0, 0, 0, 3).userData.part = 'hand'; P(el, new THREE.CylinderGeometry(19.6, 19.6, 5, 12).translate(0, -70, 0), L.trim || L.coat[1], 0, 0, 0, 0); }
      else if (!pdk) P(el, cap(18, 12).translate(0, -82, 0), L.coat[1], 0, 0, 0, 3).userData.part = 'hand';   // manset ikut dihitung tangan (qa-tembus)
      const hand = new THREE.Group(); hand.position.y = -100; hand.userData.part = 'hand'; el.add(hand); const wT = V2 ? (L.sarung || L.tangan || '#211a1d') : '#211a1d', bs = V2 && L.sarung ? 1.22 : 1;
      let jr = null;
      if (V2) {   // tangan menggenggam: telapak + tiga jari menyatu + telunjuk (masing-masing dua ruas) + jempol; sisi telapak menghadap badan (−k·x), jempol di depan (+z)
        const HG = new THREE.Group(); HG.scale.setScalar(bs); hand.add(HG);
        /* tangan sarung kartun: telapak + satu bilah jari (dua ruas, menekuk bersama) + telunjuk (tersembunyi di dalam bilah, hanya keluar saat menunjuk) + jempol.
           Bentuk dipanggang ke geometri (superelips: bulat tapi agak kotak) supaya garis tinta tipis & rata — versi lama memakai bola satuan berskala,
           garis tintanya jadi 50% lebih besar dari bagiannya (tangan tampak bergumpal). */
        const sup = (rx, ry, rz, e = .72) => { const g = new THREE.SphereGeometry(1, 18, 12), a = g.attributes.position, f = v => Math.sign(v) * Math.pow(Math.abs(v), e);
          for (let n = 0; n < a.count; n++) a.setXYZ(n, f(a.getX(n)) * rx, f(a.getY(n)) * ry, f(a.getZ(n)) * rz); g.computeVertexNormals(); return g; };
        const el2 = (par, rx, ry, rz, x, y, z, e) => P(par, sup(rx, ry, rz, e), wT, x, y, z, 2);
        // pakem sarung tangan kartun: telapak membulat + TIGA jari sosis tebal (tanpa garis buku, panjangnya tidak seragam) + jempol di sisi bawah jari
        el2(HG, 8.5, 13, 15.5, 0, -8.5, 0, .8);
        const sos = (par, r, l, z) => P(par, new THREE.CapsuleGeometry(r, l, 5, 12).translate(0, -l / 2, 0), wT, 0, 0, z, 2);
        const ruas = jari => { const a = new THREE.Group(); a.position.set(-k * 1, -19.5, 0); HG.add(a); const b2 = new THREE.Group(); b2.position.set(0, -10.5, 0); a.add(b2);
          for (const [z, r, l2] of jari) { sos(a, r, 10.5, z); sos(b2, r - .5, l2, z); } return [a, b2]; };
        const jp = new THREE.Group(); jp.position.set(-k * 2.5, -6, 11); HG.add(jp); P(jp, new THREE.CapsuleGeometry(5.6, 8, 5, 12).rotateX(Math.PI / 2).translate(0, 0, 6), wT, 0, 0, 0, 2);
        const jp2 = new THREE.Group(); jp2.position.set(0, 0, 11); jp.add(jp2); P(jp2, new THREE.CapsuleGeometry(5, 5, 5, 12).rotateX(Math.PI / 2).translate(0, 0, 3), wT, 0, 0, 0, 2);
        const gr = new THREE.Group(); HG.add(gr);   // titik genggam: sumbu gagang = z lokal
        jr = { tiga: ruas([[0, 5.5, 9.5], [-9.8, 5.2, 6.5]]), tel: ruas([[9.8, 5.3, 8]]), jp, jp2, gr, HG, p: null };
      } else {
      const gl = P(hand, new THREE.SphereGeometry(20, 14, 10), wT, 0, -6, 0, 3); gl.scale.set(bs, 1.15 * bs, .9 * bs);
      P(hand, new THREE.SphereGeometry(8, 10, 8), wT, -k * 14, 2, 8, 2).scale.setScalar(bs);
      }
      const baton = new THREE.Group(); hand.add(baton); baton.position.set(0, -8, 6); baton.rotation.x = Math.PI / 2 - .25;
      P(baton, new THREE.CylinderGeometry(6, 6, 96, 10), INK, 0, 0, 0, 0); [-48, 48].forEach(y => P(baton, new THREE.SphereGeometry(8, 10, 8), '#d8b25a', 0, y, 0, 2));
      const finger = new THREE.Group(); hand.add(finger); finger.position.set(0, -22, 0); P(finger, new THREE.CapsuleGeometry(7, 26, 4, 8).translate(0, -13, 0), '#211a1d', 0, 0, 0, 2);
      if (V2) { baton.position.set(-k * 15 * bs, -17 * bs, 4); baton.rotation.x = Math.PI / 2; }
      return { sh, el, hand, k, baton, finger, cl, jr };
    });

    // ---------- kepala: bola + wajah 2D di belahan depan ----------
    C.head = new THREE.Group();
    if (V2) {   // leher pendek: sendi sendiri di pangkal leher, kepala naik sedikit; putaran kepala dibagi leher 40% / kepala 60%
      C.neck = new THREE.Group(); C.neck.position.y = HIP - NECK - 6; C.torso.add(C.neck); C.leherM = P(C.neck, new THREE.CylinderGeometry(24, 28, 44, 14).translate(0, 12, 0), '#f6f3ec', 0, 0, 0, 3);
      C.head.position.y = NL + 6; C.neck.add(C.head);
    } else { C.head.position.y = HIP - NECK; C.torso.add(C.head); }
    const hc = NECK - (TOP + HH / 2);                                  // neck → head centre (px)
    // TOKOH_V2: tengkorak (bola + wajah + telinga + hidung) di grup sendiri → bisa meregang saat mulut terbuka/kaget tanpa menggeser topi
    const TK = V2 ? new THREE.Group() : C.head; if (V2) { C.head.add(TK); C.tk = TK; }
    // TOKOH_V2: kulit kepala berbayang LEMBUT (gradasi halus, bukan dua warna bergaris) dan wajah digambar transparan di atasnya
    // → tidak ada lagi tambalan terang di depan / belahan gelap-terang / garis tengah.
    let KULIT = '#f6f3ec';
    if (V2 && opts.mat !== 'std') { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), im = g.createImageData(128, 128), Lx = -.4, Ly = .5, Lz = .77;
      for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const nx = (x - 63.5) / 63.5, ny = (63.5 - y) / 63.5, r2 = Math.min(1, nx * nx + ny * ny), nz = Math.sqrt(1 - r2), d = nx * Lx + ny * Ly + nz * Lz, k = smooth((d + .35) / 1.1), i = (y * 128 + x) * 4;
        im.data[i] = 222 + 26 * k; im.data[i + 1] = 216 + 29 * k; im.data[i + 2] = 205 + 33 * k; im.data[i + 3] = 255; }
      g.putImageData(im, 0, 0); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; KULIT = new THREE.MeshMatcapMaterial({ color: opts.dim ? new THREE.Color(1, 1, 1).multiplyScalar(opts.dim) : 0xffffff, matcap: tx, toneMapped: false }); }
    { const sk = P(TK, new THREE.SphereGeometry(84, V2 ? 40 : 28, V2 ? 28 : 20), KULIT, 0, hc, 0, 5); sk.scale.set(1, 1.12, .96); }
    if (V2) { const kulit = KULIT; if (C.leherM && typeof KULIT !== 'string') C.leherM.material = KULIT;
      // telinga: cakram tebal di sisi kepala setinggi mata, sedikit condong ke belakang + lekuk dalam → arah hadap terbaca dari samping/belakang
      [-1, 1].forEach(k => { const e = P(TK, new THREE.SphereGeometry(1, 14, 10).scale(9, 21, 14), kulit, k * 83, hc + 2, -8, 3); e.rotation.set(0, k * .35, -k * .12);
        const d = P(TK, new THREE.SphereGeometry(1, 10, 8).scale(3, 11, 7), '#d9d3c4', k * 90, hc + 1, -7, 0); d.rotation.copy(e.rotation); });
      // hidung: tonjolan rendah di antara mata dan mulut (dari depan nyaris tak terlihat, dari samping memberi profil)
      P(TK, new THREE.SphereGeometry(1, 14, 10).scale(7, 8.5, 13), kulit, 0, hc - 22, 75, 2.2);   // warna datar = sama dengan gambar wajah → dari depan cuma garis tipis
      if (L.hair) { const r = P(TK, new THREE.SphereGeometry(86.5, 24, 14, Math.PI * 1.05, Math.PI * .9, Math.PI * .22, Math.PI * .5), L.hair, 0, hc, 0, 0); r.scale.set(1, 1.12, .97); }   // rambut belakang/tengkuk di bawah topi
    }
    const FX0 = CX - 96, FY0 = TOP - 6, FW = 192, FH = HH + 30;
    C.faceCv = document.createElement('canvas'); C.faceCv.width = FW * 2; C.faceCv.height = FH * 2; C.faceTx = new THREE.CanvasTexture(C.faceCv); C.faceTx.colorSpace = THREE.SRGBColorSpace;
    {
      const g = new THREE.SphereGeometry(84.6, 32, 24, Math.PI * .14, Math.PI * .72); g.scale(1, 1.12, .96); g.translate(0, hc, 0);
      const p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 96) / FW, 1 - ((NECK - p.getY(i)) - FY0) / FH);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: C.faceTx, transparent: true, toneMapped: false })); TK.add(m); meshes.push(m);
    }
    // ---------- topi 3D ----------
    C.hat = new THREE.Group(); C.hat.position.y = hc + 95; C.head.add(C.hat); const HEAD = C.head; C.head = C.hat;
    const hy = 0;                                                // top of head (px above neck)
    const [h1, h2] = L.hatC || ['#444', '#222'];
    const GOLD = '#e3bf55';
    if (L.hat === 'beret') {
      const b = P(C.head, new THREE.SphereGeometry(100, 24, 14), h1, 10, hy - 18, 0, 5); b.scale.set(1.07, .42, 1); b.rotation.z = -.16;
      P(C.head, new THREE.TorusGeometry(78, 7, 8, 28).rotateX(Math.PI / 2), h2, 2, hy - 38, 0, 0).rotation.z = -.1;
      P(C.head, cap(5, 14), h2, 6, hy + 30, 0, 2);
      if (L.stars) for (let i = 0; i < L.stars; i++) P(C.head, new THREE.OctahedronGeometry(7), GOLD, -14 + i * 20, hy - 12 + i * -1, 96 - Math.abs(i - 1) * 4, 2);
      if (L.badge) P(C.head, new THREE.CylinderGeometry(13, 13, 5, 16).rotateX(Math.PI / 2), GOLD, -62, hy - 14, 82, 2).rotation.y = -.55;
    } else if (L.hat === 'fedora') {
      P(C.head, new THREE.CylinderGeometry(122, 126, 7, 32), h1, 0, hy - 30, 0, 4).scale.z = .92;
      const cr = P(C.head, new THREE.CylinderGeometry(66, 78, 70, 24), h1, 0, hy + 6, 0, 4); cr.scale.z = .9;
      P(C.head, new THREE.SphereGeometry(30, 12, 8), h2, 0, hy + 40, 0, 0).scale.set(1.6, .35, 1.6);
      P(C.head, new THREE.CylinderGeometry(79, 80, 16, 24), h2, 0, hy - 20, 0, 0).scale.z = .9;
    } else if (L.hat === 'peaked' || L.hat === 'whitecap') {
      const top = L.hat === 'whitecap' ? h1 : h1, band = L.hat === 'whitecap' ? '#1b1519' : h2;
      P(C.head, new THREE.CylinderGeometry(84, 84, 26, 28), band, 0, hy - 26, 0, 4).scale.z = .94;
      const cr = P(C.head, new THREE.SphereGeometry(104, 24, 12), top, 0, hy - 8, -6, 5); cr.scale.set(1, .34, .96);
      const vz = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 6, 20, 1, false, -Math.PI / 2, Math.PI), mat('#1b1519'));
      vz.position.set(0, hy - 38, 52); vz.rotation.x = .32; vz.scale.set(1, 1, .7); C.head.add(vz); meshes.push(vz);
      if (L.buttons) P(C.head, new THREE.SphereGeometry(8, 10, 8), L.buttons, 0, hy - 24, 82, 2);
    } else if (L.hat === 'garrison') {                                 // peci lipat (side cap) memanjang depan-belakang
      const g1 = P(C.head, new THREE.SphereGeometry(60, 20, 12), h1, 4, hy - 8, 0, 4); g1.scale.set(.66, .44, 1.5); g1.rotation.z = -.2;
      P(C.head, new THREE.BoxGeometry(6, 10, 150), h2, 4, hy + 14, 0, 0).rotation.z = -.2;
    } else if (L.hat === 'flatcap') {
      const cr = P(C.head, new THREE.SphereGeometry(92, 24, 12), h1, 0, hy - 14, 8, 4); cr.scale.set(1.02, .34, 1.1);
      const br = P(C.head, new THREE.CylinderGeometry(62, 62, 6, 20, 1, false, -Math.PI / 2, Math.PI), h2, 0, hy - 30, 66, 3); br.rotation.x = .14; br.scale.z = .6;
    } else if (L.hat === 'sunhat' || L.hat === 'widebrim' || L.hat === 'cavalier' || L.hat === 'slouch') {
      const R = L.hat === 'sunhat' ? 140 : L.hat === 'slouch' ? 130 : 150, tall = L.hat === 'sunhat' ? 0 : L.hat === 'slouch' ? 54 : 64;
      const brim = P(C.head, new THREE.CylinderGeometry(R, R + 5, 7, 36), h1, 0, hy - 32, 0, 4);
      if (L.hat === 'cavalier') brim.rotation.z = .26; if (L.hat === 'slouch') brim.rotation.z = -.14;
      if (L.hat === 'sunhat') { const d = P(C.head, new THREE.SphereGeometry(80, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), h1, 0, hy - 30, 0, 4); d.scale.y = .62; }
      else { P(C.head, new THREE.CylinderGeometry(68, 80, tall, 24), h1, 0, hy - 30 + tall / 2, 0, 4); P(C.head, new THREE.SphereGeometry(68, 16, 8), h1, 0, hy - 30 + tall, 0, 0).scale.set(1, .18, 1); }
      P(C.head, new THREE.CylinderGeometry(81, 81, 14, 24), h2, 0, hy - 22, 0, 0);
      if (L.hat === 'cavalier') { const fe = P(C.head, new THREE.SphereGeometry(40, 14, 10), '#f4f1ea', -58, hy + 34, -12, 3); fe.scale.set(.34, 1.7, .5); fe.rotation.z = .7; }
    } else if (L.hat === 'cloche') {
      const b = P(C.head, new THREE.SphereGeometry(96, 24, 14, 0, Math.PI * 2, 0, Math.PI * .56), h1, 0, -84, 0, 4); b.scale.y = .95;
      P(C.head, new THREE.CylinderGeometry(98, 108, 8, 28), h1, 0, -66, 0, 3); P(C.head, new THREE.TorusGeometry(93, 6, 8, 28).rotateX(Math.PI / 2), h2, 0, -50, 0, 0);
    } else if (L.hat === 'fieldcap') {
      P(C.head, new THREE.CylinderGeometry(86, 84, 44, 28), h1, 0, hy - 8, 0, 4).scale.z = .94; P(C.head, new THREE.CylinderGeometry(86, 86, 14, 28), h2, 0, hy - 26, 0, 0).scale.z = .95;
      const vz = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 6, 20, 1, false, -Math.PI / 2, Math.PI), mat(h2)); vz.position.set(0, hy - 34, 54); vz.rotation.x = .3; vz.scale.set(1, 1, .7); C.head.add(vz); meshes.push(vz);
    } else if (L.hat === 'pith') {
      const d = P(C.head, new THREE.SphereGeometry(88, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), h1, 0, hy - 38, 0, 4); d.scale.set(1.12, .8, 1.24);
      P(C.head, new THREE.CylinderGeometry(116, 122, 5, 32), h1, 0, hy - 40, 0, 3).scale.z = 1.18; P(C.head, new THREE.CylinderGeometry(99, 99, 10, 28), h2, 0, hy - 34, 0, 0).scale.z = 1.2;
    } else if (L.hat === 'flighthelmet' || L.hat === 'tankhelmet') {    // helm kulit/empuk: menutup ubun-ubun, sisi & telinga, wajah tetap terbuka
      P(C.head, new THREE.SphereGeometry(91, 24, 12, 0, Math.PI * 2, 0, Math.PI * .3), h1, 0, -92, 0, 4).scale.y = 1.08;
      P(C.head, new THREE.SphereGeometry(90, 24, 14, Math.PI * .8, Math.PI * 1.4, 0, Math.PI * .64), h1, 0, -92, 0, 4).scale.y = 1.08;
      if (L.hat === 'tankhelmet') [-38, 0, 38].forEach(x => { const r = new THREE.Mesh(new THREE.TorusGeometry(91, 9, 6, 18, Math.PI * .62).rotateZ(Math.PI * .19).rotateY(Math.PI / 2), mat(h2)); r.position.set(x, -92, 0); r.scale.set(1, 1.08, 1); C.head.add(r); meshes.push(r); });
      else [-1, 1].forEach(k => P(C.head, new THREE.CylinderGeometry(24, 24, 12, 16).rotateZ(Math.PI / 2), h2, k * 90, -100, 0, 3));
    } else if (L.hat === 'turban') {
      P(C.head, new THREE.TorusGeometry(78, 24, 10, 28).rotateX(Math.PI / 2), h1, 0, hy - 40, 0, 4);
      const t2 = P(C.head, new THREE.TorusGeometry(70, 22, 10, 28).rotateX(Math.PI / 2), h2, 0, hy - 12, -4, 4); t2.rotation.x = -.12;
      P(C.head, new THREE.SphereGeometry(66, 18, 10), h1, 0, hy + 4, -6, 3).scale.y = .55; P(C.head, new THREE.SphereGeometry(12, 10, 8), '#e3bf55', 0, hy - 22, 98, 2);
    } else if (L.hat === 'm1') {
      P(C.head, new THREE.SphereGeometry(100, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), h1, 0, -62, 0, 4).scale.y = .8; P(C.head, new THREE.TorusGeometry(100, 6, 8, 32).rotateX(Math.PI / 2), h2, 0, -62, 0, 2);
    } else if (L.hat === 'brodie') {                                  // helm baja 1916–1918: mangkuk ceper + pinggiran lebar melengkung turun, tali dagu
      const pr = [[0, 58], [26, 56], [50, 49], [70, 36], [84, 18], [93, 0], [104, -8], [124, -14], [141, -19], [143, -23], [139, -25], [122, -20], [100, -14], [88, -8]].map(([r, y]) => new THREE.Vector2(r, y));
      const hl = P(C.head, new THREE.LatheGeometry(pr, 40), h1, 0, hy - 20, 0, 4); hl.rotation.x = .05; hl.scale.set(1, 1, 1.06); hl.material = hl.material.clone(); hl.material.side = THREE.DoubleSide;
      [-1, 1].forEach(k => { const st = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 92, 6), mat('#4a3526')); st.position.set(k * 86, hy - 82, 26); st.rotation.z = k * .12; C.head.add(st); meshes.push(st); });
    } else if (L.hat) {                                               // topi lain: gambar 2D-nya dipasang menghadap depan
      const cv = document.createElement('canvas'); cv.width = 400; cv.height = 220; const g = cv.getContext('2d'); g.translate(-(CX - 200), -(TOP - 120));
      YC.drawChar(g, L, { part: 'head', sub: ['hat'] }); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(200, 110), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, side: THREE.DoubleSide }));
      pl.position.set(0, NECK - (TOP - 120) - 55 - (hc + 95), 40); C.head.add(pl); meshes.push(pl);
    }

    if (L.headphones) {                                               // headset 3D: dua mangkuk telinga + bando melengkung
      [-1, 1].forEach(k => { P(C.head, new THREE.CylinderGeometry(27, 27, 22, 18).rotateZ(Math.PI / 2), '#2b2628', k * 94, -92, 0, 3); P(C.head, new THREE.CylinderGeometry(17, 17, 6, 14).rotateZ(Math.PI / 2), '#4a4245', k * 107, -92, 0, 0); });
      const band = P(C.head, new THREE.TorusGeometry(97, 7, 8, 28, Math.PI), '#4a4245', 0, -92, 0, 2); band.scale.y = 1.2;
    }
    if (L.goggles) [-1, 1].forEach(k => { P(C.head, new THREE.CylinderGeometry(19, 19, 12, 16).rotateX(Math.PI / 2), '#d6aa4e', k * 30, -16, 80, 2).rotation.x = -.35; P(C.head, new THREE.CylinderGeometry(12, 12, 2, 14).rotateX(Math.PI / 2), '#8fc0d9', k * 30, -18, 87, 0).rotation.x = -.35; });
    C.head = HEAD;
    // ---------- TOKOH_V2: perlengkapan (L.kit = ['kantong','veldples','ransel','senapan','kerah']) ----------
    if (V2) {
      const kit = L.kit || [], rAt = y => { for (let i = 0; i < prof.length - 1; i++) { const a = prof[i], b = prof[i + 1]; if (y >= a.y && y <= b.y && b.y > a.y) return a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y); } return 84; };
      const di = (par, y, ph, d) => { const r = rAt(y) + d, G = new THREE.Group(); G.position.set(Math.sin(ph) * r, y, Math.cos(ph) * r * .74); G.rotation.y = Math.atan2(Math.sin(ph) * .74, Math.cos(ph)); par.add(G); return G; };   // titik di permukaan mantel, menghadap keluar
      const KH = '#8a7c56', KH2 = '#6a5e3e', LOG = '#b9a46a', KAYU = '#6e4a2c', BAJA = '#3a3a3e';
      if (kit.includes('kantong')) [-1, 1].forEach(k => [.42, .86].forEach((ph, j) => { const G = di(C.hip, 0, k * ph, 9);                    // kantong amunisi di sabuk: badan, tutup, tali, kancing
        P(G, new THREE.BoxGeometry(27, 34, 15).translate(0, -4, 0), KH, 0, 0, 0, 2); P(G, new THREE.BoxGeometry(29, 13, 17).translate(0, 8, .5), KH2, 0, 0, 0, 0);
        P(G, new THREE.BoxGeometry(5, 24, 2).translate(0, -4, 8.6), KH2, 0, 0, 0, 0); P(G, new THREE.SphereGeometry(2.8, 8, 6), LOG, 0, -12, 9.8, 0); }));
      if (kit.includes('veldples')) { const G = di(C.hip, -8, -2.15, 12);                                                                       // veldples: badan pipih, leher, tutup, sarung bertali silang
        P(G, new THREE.SphereGeometry(1, 16, 12).scale(21, 25, 11), '#5f6a44', 0, 0, 0, 2); P(G, new THREE.CylinderGeometry(6, 7, 9, 10).translate(0, 27, 0), BAJA, 0, 0, 0, 0); P(G, new THREE.CylinderGeometry(7.5, 7.5, 5, 10).translate(0, 33, 0), '#22201c', 0, 0, 0, 0);
        P(G, new THREE.BoxGeometry(5, 50, 23), KH2, 0, 0, 0, 0); P(G, new THREE.BoxGeometry(43, 5, 23), KH2, 0, -2, 0, 0); }
      if (kit.includes('ransel')) { const y = hS * .58, G = di(C.torso, y, Math.PI, 24);                                                        // ransel: badan, tutup, dua kantong samping, gulungan selimut + dua pengikat, tali bahu, gesper
        P(G, new THREE.BoxGeometry(108, 112, 44), KH, 0, 0, 0, 3); P(G, new THREE.BoxGeometry(112, 46, 48).translate(0, 36, 1), KH2, 0, 0, 0, 2);
        [-1, 1].forEach(k => { P(G, new THREE.BoxGeometry(18, 58, 34).translate(k * 62, -20, -2), KH, 0, 0, 0, 2); P(G, new THREE.BoxGeometry(20, 16, 36).translate(k * 62, 4, -2), KH2, 0, 0, 0, 0);
          P(G, new THREE.BoxGeometry(6, 60, 3).translate(k * 26, 14, 24.5), KH2, 0, 0, 0, 0); P(G, new THREE.BoxGeometry(9, 8, 4).translate(k * 26, -12, 25.5), LOG, 0, 0, 0, 0); });
        P(G, new THREE.CylinderGeometry(19, 19, 128, 14).rotateZ(Math.PI / 2).translate(0, 74, 2), '#7a6a52', 0, 0, 0, 3); [-1, 1].forEach(k => P(G, new THREE.TorusGeometry(19.8, 2.6, 6, 14).rotateY(Math.PI / 2).translate(k * 40, 74, 2), KH2, 0, 0, 0, 0));
        [-1, 1].forEach(k => { const t = P(C.torso, new THREE.TorusGeometry(1, .09, 6, 26).rotateY(Math.PI / 2).scale(1, 62, 66), KH2, k * 42, y + 14, -4, 0); t.rotation.z = -k * .07; }); }   // tali bahu melingkari dada
      if (kit.includes('senapan')) { const G = di(C.torso, hS * .5, Math.PI, 12); G.rotation.z = .62;                                           // senapan disandang di punggung: popor, kotak mekanik, laras, pejera, magasen, tali sandang
        P(G, new THREE.BoxGeometry(15, 74, 11).translate(0, -92, 0), KAYU, 0, 0, 0, 2); P(G, new THREE.BoxGeometry(17, 12, 13).translate(0, -131, 0), BAJA, 0, 0, 0, 0);
        P(G, new THREE.BoxGeometry(13, 70, 10).translate(0, -22, 0), KAYU, 0, 0, 0, 2); P(G, new THREE.BoxGeometry(11, 34, 9).translate(0, -40, 5), BAJA, 0, 0, 0, 0);
        P(G, new THREE.CylinderGeometry(3.6, 3.6, 150, 8).translate(0, 84, 0), BAJA, 0, 0, 0, 2); P(G, new THREE.BoxGeometry(3, 9, 6).translate(0, 152, 4), BAJA, 0, 0, 0, 0);
        P(G, new THREE.BoxGeometry(9, 24, 12).translate(0, -34, -9), BAJA, 0, 0, 0, 0); P(G, new THREE.BoxGeometry(11, 60, 9).translate(0, 30, 0), KAYU, 0, 0, 0, 0); }
      if (kit.includes('kerah')) { P(C.torso, new THREE.TorusGeometry(31, 6, 8, 20).rotateX(Math.PI / 2).scale(1, 1, .8), L.trim || L.coat[1], 0, hTop - 3, 0, 2);   // kerah kaus + kelim bawah
        P(C.hip, new THREE.TorusGeometry(1, .035, 6, 32).rotateX(Math.PI / 2).scale(rAt(h0 + 6) + 1, 1, (rAt(h0 + 6) + 1) * .74).scale(1, 60, 1), L.trim || L.coat[1], 0, h0 + 6, 0, 0); }
    }
    // ---------- gambar wajah/seragam (redraw hanya kalau berubah) ----------
    const noHat = { ...L, hat: null };
    let faceKey = '', bodyKey = '';
    function paint(st) {
      const fk = JSON.stringify([st.expr, st.talk, st.blink, st.look, st.muka]);
      if (fk !== faceKey) { faceKey = fk; const g = C.faceCv.getContext('2d'); g.setTransform(2, 0, 0, 2, -FX0 * 2, -FY0 * 2); if (V2) { g.clearRect(0, 0, 560, 840); YC.drawChar(g, noHat, { ...st, _tr: true, part: 'head', sub: ['face'] }); } else { g.fillStyle = '#f6f3ec'; g.fillRect(0, 0, 560, 840); YC.drawChar(g, noHat, { ...st, part: 'head', sub: ['base', 'face'] }); } C.faceTx.needsUpdate = true; }
      const bk = JSON.stringify([st.wind, st.breath]);
      if (bk !== bodyKey) { bodyKey = bk; const g = C.bodyCv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, BW * 2, BH * 2); g.setTransform(2, 0, 0, 2, -BX0 * 2, -BY0 * 2); YC.drawChar(g, L, { ...st, part: 'body' }); C.bodyTx.needsUpdate = true; }
    }

    // ---------- gerak ----------
    // m: {t, ph (fase langkah, rad), vv (0..1 kecepatan), q (pantulan berhenti), ant (ancang-ancang), turn (langkah di tempat), jongkok (0..1 lutut ditekuk dalam), condong (rad, badan maju), st:{...pose 2D}}
    C.pose = function (m) {
      const t = m.t || 0, vv = m.vv || 0, ph = m.ph || 0, q = m.q || 0, ant = m.ant || 0, turn = m.turn || 0, jk = m.jongkok || 0, cd = m.condong || 0, st = m.st || {}, idle = 1 - vv;
      const c = Math.cos(ph), s = Math.sin(ph), cl = Math.cos(ph - .45);
      const bob = -.014 * vv - Math.cos(2 * ph) * .017 * vv - q * .022 - ant * .014 - turn * .012 - jk * .34;           // meter
      C.hip.position.set((s * .022 * vv + Math.sin(t * .9) * .006 * idle) / S, yUp(HIP) + bob / S, 0);
      C.hip.rotation.set(0, c * .16 * vv, s * .045 * vv + Math.sin(t * .9) * .01 * idle);
      C.legs.forEach((l, i) => {
        const p = ph + (i ? Math.PI : 0), ci = Math.cos(p), si = -Math.sin(p), sw = Math.pow(Math.max(0, si), .8), lift = turn * Math.max(0, Math.sin(t * 15 + i * Math.PI)) * .5;
        const thR = -ci * .5 * vv - sw * .42 * vv - q * .12 - ant * .1 - lift * .5 - jk * 1.15, kn = (.07 + sw * 1.05 + Math.max(0, -ci - .6) * .5) * vv + q * .26 + ant * .22 + lift + jk * 2.0;
        const heel = Math.max(0, ci - .55) * .9 * (si < 0 ? 1 : .3), toe = Math.max(0, -ci - .35) * .9;
        l.th.rotation.set(thR, 0, (i ? -1 : 1) * .02 * idle); l.sh.rotation.x = kn; l.ft.rotation.x = -(thR + kn) + (-heel * .45 + toe * .5) * vv + sw * .25 * vv;
      });
      C.torso.rotation.set(.07 * vv + .07 * ant - q * .09 + jk * .5 + cd, -c * .3 * vv, -s * .05 * vv);
      C.torso.scale.set(1, 1 - q * .03 + Math.sin(t * 2.1) * .008 * idle, 1 + Math.sin(t * 2.1) * .012 * idle);
      // lengan: pose 2D (sudut keluar, tekuk) + ayunan jalan berlawanan kaki, siku menyusul
      [st.armL || [.12, .1], st.armR || [.12, .1]].forEach((ar, i) => {
        const A = C.arms[i], k = A.k, raised = clamp((ar[0] - .5) / 1.2), sw = (i ? -1 : 1) * cl * .62 * vv * (1 - raised);
        const fw = (i ? st.fwdR : st.fwdL) || 0, hd = (i ? st.handR : st.handL) || 'mitt'; A.baton.visible = hd === 'baton'; A.finger.visible = hd === 'point';
        A.sh.rotation.set(sw - fw, 0, k * (ar[0] + .06 * vv) * (1 - .35 * clamp(fw)));
        A.el.rotation.set(-.12 - .28 * vv * (1 - raised) - Math.max(0, -sw) * .6, 0, k * ar[1]);
        A.hand.rotation.set(-.1 + sw * .3, 0, 0);
      });
      // klip gerak hasil panggang (tools/cozyclay/bake.mjs): sendi mengikuti data, gerak sekunder di bawah tetap jalan.
      // m.clip = klip utuh; tanpa m.clip tapi m.gerak (window.GERAK_CC) → siklus jalan CozyClay (fase dari jarak) + lapisan diam
      let K = m.clip, armsFromK = !!K; C.__v3 = null;   // TOKOH_V3: klip + fase yang sedang diputar (data mocap utuh dipakai kalau ada)
      if (K && C._kf && C._kf.n && LIB()[C._kf.n]) { const D = LIB()[C._kf.n], n = D.f.length; C.__v3 = { nama: C._kf.n, frac: D.jenis === 'sekali' ? (K.frame || 0) / Math.max(1, n - 1) : (K.frame || 0) / n }; }
      if (!K && m.gerak && LIB().jalan) {
        const G = m.gerak, L = LIB(), v = G.v || 0, vXB = v / C.skala, j = G.jarak || 0;
        let wW = smooth((v - .04) / .3); const cF = L.jalanCepat ? smooth((vXB - 1.25) / .4) : 0;
        let Kw = null;
        // st.siklus = nama siklus pilihan dari pustaka (mocap: 'sprint', 'baris', 'mengendap', 'pincang', …) → menggantikan jalan bawaan, fase tetap dari jarak tempuh
        // st.diam   = nama klip diam pilihan ('lihat-sekeliling', 'menunggu', …) → menggantikan lapisan diam bawaan saat tokoh berhenti
        const cs0 = G.siklus && L[G.siklus] && L[G.siklus].panjang > .02 ? L[G.siklus] : null, cs = V2 ? gaya(cs0) : cs0, cd0 = G.diam && L[G.diam] ? L[G.diam] : null;
        // siklus pilihan: bobotnya diukur terhadap kecepatan asli klip itu (merangkak/mengendap/menyeret memang lambat → jangan tercampur pose berdiri)
        const Ak = cs && C.akar ? C.akar(cs) : null, Lc = cs ? (Ak && Ak.L > .02 ? Ak.L : cs.panjang * C.skala) : 1;   // panjang siklus efektif = langkah tokoh sendiri (bukan langkah mocap × skala)
        if (cs) wW = smooth((v / (Lc * 24 / cs.f.length) - .08) / .3);
        if (wW > 0 && cs) Kw = cycAt(cs, j / Lc);
        else if (wW > 0) { Kw = cycAt(L.jalan, j / (L.jalan.panjang * C.skala)); if (cF > 0) Kw = mixK(Kw, cycAt(L.jalanCepat, j / (L.jalanCepat.panjang * C.skala)), cF);
          const cL = L.lari ? smooth((vXB - 3.1) / .5) : 0; if (cL > 0) Kw = mixK(Kw, cycAt(L.lari, j / (L.lari.panjang * C.skala)), cL); }   // > ±3,1 m/s X Bot (tokoh kaki pendek: ±1,3 m/s dunia) → lari kecil (badan condong, lengan menekuk)
        const Kd = cd0 ? loopAt(cd0, t + (G.seed || 0)) : L.diam ? loopAt(L.diam, t + (G.seed || 0)) : null;
        if (cs && wW > .5) C.__v3 = { nama: G.siklus, frac: (((j / Lc) % 1) + 1) % 1 }; else if (cd0 && wW <= .5) C.__v3 = { nama: G.diam, frac: ((((t + (G.seed || 0)) * 24 / cd0.f.length) % 1) + 1) % 1 };
        K = Kw && Kd ? mixK(Kd, Kw, wW) : (Kw || Kd);
        if (K && ((cs && cs.kepala === 'asli' && wW > .5) || (cd0 && cd0.kepala === 'asli' && wW <= .5))) K.kepAsli = 1;
        if (K) { const de = wW > .5 ? cs : cd0; if (de) { K.expr = exprAt(de, wW > .5 ? (((j / Lc) % 1) + 1) % 1 : ((t * 24 / de.f.length) % 1 + 1) % 1); K.bicara = de.bicara; } }
        const restA = a => !a || (a[0] < .55 && a[1] < .6), rest = restA(st.armL) && restA(st.armR) && !st.fwdL && !st.fwdR;
        armsFromK = rest && (cd0 || wW > .02) ? (cd0 ? 1 : wW) : 0;
        if (K && Ak && Ak.L > .02 && wW > 0) { const r = Ak.res(j / Lc * cs.f.length); K = { ...K, x: r[0] * wW / C.skala, z: r[1] * wW / C.skala }; }
        if (K) K = { ...K, bob: K.bob - q * .022 / C.skala, kR_kn: K.kR_kn + q * .26, kL_kn: K.kL_kn + q * .26 };
      }
      if (K) {
        const bobPx = K.bob * C.skala / S;
        C.hip.position.set(m.clip ? 0 : K.x * C.skala / S, yUp(HIP) + bobPx, m.clip ? 0 : K.z * C.skala / S); C.hip.rotation.set(K.hipX || 0, K.hipY, K.hipZ);
        [[K.kR_th, K.kR_ab, K.kR_kn, K.kR_ft, K.kR_tw], [K.kL_th, K.kL_ab, K.kL_kn, K.kL_ft, K.kL_tw]].forEach(([th, ab, kn, ft, tw], i) => { const l = C.legs[i]; l.th.rotation.set(th, tw || 0, ab); l.sh.rotation.x = kn; l.ft.rotation.x = ft; });
        // penjaga lantai: telapak chars3d lebih panjang dari X Bot → ujung/tumit bisa menukik ke bawah lantai saat mengayun.
        // Putar pergelangan secukupnya supaya ujung (0,-26,50) & tumit (0,-26,-22) tetap ≥ 4 px di atas tanah (ruang badan).
        // penapak: proporsi pinggul/kaki tokoh ≠ X Bot → pergelangan terendah dikembalikan ke tinggi diamnya (32 px), jadi kaki tumpu tidak tenggelam/melayang
        const ank = () => { C.hip.updateMatrix(); return Math.min(...C.legs.map(l => { l.th.updateMatrix(); l.sh.updateMatrix(); l.ft.updateMatrix();
          return _V3.set(0, 0, 0).applyMatrix4(_M4.multiplyMatrices(C.hip.matrix, l.th.matrix).multiply(l.sh.matrix).multiply(l.ft.matrix)).y; })); };
        C.hip.position.y += clamp(yUp(GY - 32) - ank(), -3, 14);
        C.hip.updateMatrix(); C.legs.forEach((l, i) => { l.th.updateMatrix(); l.sh.updateMatrix(); const tMin = 4 + Math.min(40, Math.max(0, (i ? K.tL : K.tR) || 0) * C.skala / S);
          for (let it = 0; it < 3; it++) { l.ft.updateMatrix(); const M = _M4.multiplyMatrices(C.hip.matrix, l.th.matrix).multiply(l.sh.matrix).multiply(l.ft.matrix);
            const yT = _V3.set(0, -26, l.jk ? 26 : 50).applyMatrix4(M).y, yH = _V3.set(0, -26, -22).applyMatrix4(M).y, hMin = l.jk ? 1 : 4;   // V2: jari menekuk di bola kaki → yang dijaga bola kaki
            if (yT < tMin - .5) l.ft.rotation.x -= (tMin - yT) / (l.jk ? 26 : 50); else if (yH < hMin) l.ft.rotation.x += (hMin - yH) / 22; else break; }
          if (l.jk) { l.ft.updateMatrix(); const M = _M4.multiplyMatrices(C.hip.matrix, l.th.matrix).multiply(l.sh.matrix).multiply(l.ft.matrix), hy = _V3.set(0, -26, -22).applyMatrix4(M).y, hx = _V3.x, hz = _V3.z;
            _V3.set(0, -26, 26).applyMatrix4(M); const pit = Math.atan2(_V3.y - hy, Math.hypot(_V3.x - hx, _V3.z - hz)), dekat = 1 - smooth((_V3.y - tMin - 2) / 22);
            l.jk.set(Math.max(0, -pit) * dekat); } });
        C.torso.rotation.set(K.torX, K.torY, K.torZ); C.torso.scale.set(1, 1 + Math.sin(t * 2.1) * .006, 1 + Math.sin(t * 2.1) * .009);
        if (armsFromK) { const w = armsFromK === true ? 1 : armsFromK;
          [[K.lR_sx, K.lR_sz, K.lR_ex, K.lR_ez, K.lR_hx], [K.lL_sx, K.lL_sz, K.lL_ex, K.lL_ez, K.lL_hx]].forEach(([sx, sz, ex, ez, hx], i) => { const A = C.arms[i], r = A.sh.rotation, e = A.el.rotation, h = A.hand.rotation;
            r.set(lerp(r.x, sx, w), 0, lerp(r.z, sz, w)); e.set(lerp(e.x, ex, w), 0, lerp(e.z, ez, w)); h.set(lerp(h.x, hx, w), 0, h.z); }); }
      } else if (V2) C.legs.forEach(l => l.jk && l.jk.set(0));
      if (m.torsoAdd) { C.torso.rotation.x += m.torsoAdd[0]; C.torso.rotation.y += m.torsoAdd[1]; C.torso.rotation.z += m.torsoAdd[2]; }
      // kepala menstabilkan diri: melawan putaran dada & panggul
      if (K && K.kepAsli) C.head.rotation.set(K.kepX, K.kepY, K.kepZ);   // mocap: arah kepala relatif dada apa adanya (bukan ditegakkan melawan condong badan)
      else C.head.rotation.set(-C.torso.rotation.x * .7 + Math.cos(2 * ph - .6) * .02 * vv + (K ? K.kepX * .6 - (K.hipX || 0) * .95 : 0), -C.torso.rotation.y * .85 - C.hip.rotation.y * .6 + (m.headYaw || 0) + (K ? K.kepY * .6 : 0), -C.torso.rotation.z * .6 - q * .03 + (m.headTilt || 0) + (K ? K.kepZ * .6 : 0));
      // ---- gerak sekunder: ujung mantel, topi, lengan diam, syal/dasi/kacu ----
      if (V2) {   // dada berputar di pinggang (WY di atas titik panggul), bukan di ujung bawah mantel
        _Qt.setFromEuler(C.torso.rotation); _V3.set(0, WY, 0).applyQuaternion(_Qt); C.torso.position.set(-_V3.x, WY - _V3.y, -_V3.z);
        _Minv.makeRotationFromQuaternion(_Qw.copy(_Qt).invert()); }
      const hemX = Math.sin(ph - 1.0) * 9 * vv + Math.sin(t * 1.7) * 1.2 * idle - (m.turnV || 0) * 6, hemZ = -10 * vv - q * 6 + Math.sin(2 * ph - 1.2) * 3 * vv;
      let thL = C.legs[0].th.rotation.x, thR = C.legs[1].th.rotation.x;
      if (V2) [thL, thR] = C.legs.map(Lg => { _V3.set(0, -1, 0).applyEuler(Lg.th.rotation); return Math.atan2(-_V3.z, Math.max(.05, -_V3.y)); });   // rok ikut ARAH paha (bukan angka Euler-nya, yang bisa berpindah cabang)
      C.coatM.forEach(mm => { const b = mm.userData.base, pa = mm.geometry.attributes.position, a = pa.array;
        for (let i = 0; i < a.length; i += 3) { const y = b[i + 1]; if (y >= 0) { a[i] = b[i]; a[i + 2] = b[i + 2]; continue; }
          const w = Math.pow(clamp(-y / -h0), 1.6), x = b[i], kick = (x < 0 ? thL : thR) * -16 * w * clamp(Math.abs(x) / 60);
          a[i] = x + hemX * w; a[i + 2] = b[i + 2] + hemZ * w + (b[i + 2] > 0 ? kick : kick * .3); a[i + 1] = y; }
        if (V2) {   // rok: tiap titik di bawah panggul diputar di sumbu panggul mengikuti paha di sisinya; sisi depan ikut paha yang maju, sisi belakang ikut paha yang ke belakang
          const sz0 = mm.scale.z;
          for (let i = 0; i < a.length; i += 3) { const y0 = b[i + 1]; if (y0 >= 0) continue;
            const u = clamp(b[i] / 52 + .5), th = thL + (thR - thL) * u, f = clamp(b[i + 2] * sz0 / 100 + .5), wz = th < 0 ? .12 + .88 * f : .12 + .88 * (1 - f);
            const ang = Math.max(-1.75, Math.min(1.2, th)) * wz * smooth(-y0 / 36), cs = Math.cos(ang), sn = Math.sin(ang), y = a[i + 1], z = a[i + 2] * sz0;
            a[i + 1] = y * cs - z * sn; a[i + 2] = (y * sn + z * cs) / sz0; }
        }
        if (V2) {   // bagian bawah mantel ikut panggul, bagian atas ikut dada; di pita pinggang rotasinya dibagi bertahap (slerp per cincin)
          const sz = mm.scale.z, sx = mm.scale.x, ring = {};
          for (let i = 0; i < a.length; i += 3) { const y0 = b[i + 1]; let M = ring[y0];
            if (M === undefined) { const w = smooth((y0 - (WY - WB)) / (2 * WB)); M = ring[y0] = w > .999 ? null : _M4b.clone().makeRotationFromQuaternion(_Qw.copy(_Qi).slerp(_Qt, w)).premultiply(_Minv); }
            if (!M) { a[i + 1] = y0; continue; }   // di atas pita: kaku terhadap dada (sudah benar)
            _V3.set(a[i] * sx, (y0 < 0 ? a[i + 1] : y0) - WY, a[i + 2] * sz).applyMatrix4(M); a[i] = _V3.x / sx; a[i + 1] = _V3.y + WY; a[i + 2] = _V3.z / sz; } }
        pa.needsUpdate = true; mm.geometry.computeBoundingSphere(); });
      C.hat.rotation.set(Math.cos(2 * ph - 1.3) * .035 * vv + q * .05, 0, Math.sin(ph - .8) * .02 * vv + Math.sin(t * 1.3) * .008 * idle);
      C.hat.position.y = hc + 95 + Math.max(0, Math.cos(2 * ph - 1.6)) * 2 * vv;
      if (!armsFromK) C.arms.forEach((A, i) => { A.sh.rotation.z += Math.sin(t * 1.3 + i * 2.1) * .035 * idle; A.hand.rotation.z = Math.sin(t * 1.7 + i) * .06 * idle; });
      if (V2) {
        // bahu: seberapa tinggi lengan atas menunjuk (−1 menggantung … +1 lurus ke atas) → selangka terangkat sampai ±0,55 rad; arah lengan di dunia dijaga tetap
        C.arms.forEach(A => { _Qw.setFromEuler(A.sh.rotation); _V3.set(0, -1, 0).applyQuaternion(_Qw); const lift = smooth((_V3.y + .35) / 1.2) * .55 + (m.angkatBahu || 0);
          A.cl.rotation.set(0, 0, A.k * lift); A.sh.quaternion.copy(_Qi).setFromEuler(A.cl.rotation).invert().multiply(_Qw); });
        const hr = C.head.rotation; C.neck.rotation.set(hr.x * .4, hr.y * .4, hr.z * .4); hr.set(hr.x * .6, hr.y * .6, hr.z * .6);
        if (K && !root.__tanpaJaga) C.jaga();   // klip gerak (proporsi X Bot ≠ tokoh bermantel lebar): lengan/lutut tidak boleh masuk badan
        if (K) C.tanah();
        C.jari(t, st, K); if (K) C.tanah(true);   // jari yang menekuk bisa menyelip ke tanah → lengan dikoreksi sekali lagi   // klip gerak (proporsi X Bot ≠ tokoh bermantel lebar): lengan/lutut tidak boleh masuk badan
      }
      const wind = (st.wind || 0) - vv * 1.2 + Math.sin(2 * ph - 1.0) * .35 * vv + Math.sin(t * 2.3) * .18 * idle + q * .6;
      // wajah mengikuti klip kalau adegan tidak menentukan ekspresi/bicara sendiri
      const eK = K && st.expr === undefined ? K.expr : undefined, bK = K && K.bicara && st.talk === undefined ? +(Math.max(0, Math.sin(t * 9.5) * .6 + Math.sin(t * 5.3) * .4) * .9).toFixed(1) : undefined;
      // wajah halus: angka-angka wajah mengejar ekspresi tujuan (±0,25 dtk), plus sedikit "hidup" (alis & mulut ikut tenaga gerak). Lompat waktu → langsung pas.
      let muka, eN = eK, lirik;
      if (V2 && YC.MUKA) { const e0 = st.expr !== undefined ? st.expr : (K && K.expr) || 'neutral'; if (YC.MUKA[e0] && e0 !== 'wink') eN = e0; }
      if (eN && YC.MUKA && !V2) { const T = YC.MUKA[eN] || YC.MUKA.neutral, W = C._muka, dt = W ? t - W.t : 9;
        if (!W || dt < 0 || dt > .4) C._muka = { t, p: { ...T } }; else { const k = 1 - Math.exp(-dt * 11); for (const q in T) W.p[q] += (T[q] - W.p[q]) * k; W.t = t; }
        const P = C._muka.p, nf = Math.sin(t * 7.3) * .5 + Math.sin(t * 3.1) * .5, kuat = Math.min(1, (P.gigi || 0) + P.mo / 40);
        muka = {}; for (const q in P) muka[q] = Math.round(P[q] * 20) / 20; muka.mo = Math.round((P.mo * (1 + .12 * nf * kuat)) * 2) / 2; muka.bi = Math.round(P.bi + nf * 1.2 * kuat); }
      else if (eN && YC.MUKA) {
        /* wajah hidup (TOKOH_V2): 1) ekspresi berpindah bertahap: mata dulu, alis menyusul dengan sedikit lewat-balik, mulut paling akhir; 2) kedip menutup-membuka halus, berjadwal acak
           + kedip saat ganti ekspresi; 3) lirikan mata berpindah-pindah; 4) alis, kelopak & sudut mulut bergerak tipis terus (tidak pernah beku); 5) kadar ekspresi naik-turun pelan. */
        const N0 = YC.MUKA.neutral, T0 = YC.MUKA[eN], sd = C.seed || 0, hsh = n => { const x = Math.sin(n * 127.1 + sd * 31.7) * 43758.5453; return x - Math.floor(x); };
        const kuatE = /teriak|sakit|tawa|tangis|shock|takut|tegang|dizzy/.test(eN), gel = Math.sin(t * .83 + sd) * .6 + Math.sin(t * .37 + sd * 2) * .4, kadar = eN === 'neutral' ? 1 : kuatE ? .9 + .1 * gel : .7 + .26 * gel, T = {};   // ekspresi yang ditahan lama tidak dipasang penuh terus: kadarnya naik-turun pelan
        for (const q in N0) T[q] = N0[q] + (((T0 || N0)[q] ?? N0[q]) - N0[q]) * kadar;
        let W = C._muka; const dt = W ? t - W.t : 9;
        if (!W || !W.v || dt < 0 || dt > .4) W = C._muka = { t, p: { ...T }, v: { bi: 0, bo: 0, tilt: 0 }, e: eN, tg: -9, lk: 0 };
        else { if (W.e !== eN) { W.e = eN; W.tg = t; }
          for (let n = Math.max(1, Math.ceil(dt * 60)), h = dt / n, i = 0; i < n; i++) for (const q in T) {
            if (q in W.v) { const om = 15, a = om * om * (T[q] - W.p[q]) - 2 * .5 * om * W.v[q]; W.v[q] += a * h; W.p[q] += W.v[q] * h; }               // alis: pegas, sedikit lewat lalu balik
            else W.p[q] += (T[q] - W.p[q]) * (1 - Math.exp(-h * (q === 'buka' || q === 'lid' || q === 'lengk' || q === 'jepit' || q === 'pusing' ? 20 : 8.5))); }   // mata cepat, mulut menyusul
          W.t = t; }
        const P = W.p, nf = Math.sin(t * 7.3) * .5 + Math.sin(t * 3.1) * .5, kuat = Math.min(1, (P.gigi || 0) + P.mo / 40);
        muka = {}; for (const q in P) muka[q] = P[q];
        const n1 = Math.sin(t * .93 + sd * 3) + Math.sin(t * 1.71 + sd), n2 = Math.sin(t * .61 + sd * 5) + Math.sin(t * 1.37 + sd * 2), n3 = Math.sin(t * 1.13 + sd * 7) * Math.sin(t * .29 + sd);
        muka.bi += n1 * 1.1 + nf * 1.2 * kuat; muka.bo += n2 * 1.0; muka.tilt += n3 * 1.3; muka.lid = clamp(muka.lid + n2 * .035, 0, .95); muka.sudut += n1 * .06; muka.mw += n3 * .8; muka.mo *= 1 + .12 * nf * kuat;
        // kedip: jadwal acak tiap ±3 dtk (kadang dobel) + satu kedip tepat saat ekspresi berganti; mata terbelalak tidak berkedip
        const kd = d => d > 0 && d < .17 ? Math.pow(Math.sin(Math.PI * d / .17), .8) : 0, sl = Math.floor(t / 3.1); let tutup = 0;
        for (const i of [sl - 1, sl]) { const tb = i * 3.1 + hsh(i) * 2.5; tutup = Math.max(tutup, kd(t - tb), hsh(i + 400) > .78 ? kd(t - tb - .27) : 0); }
        tutup = Math.max(tutup, kd(t - W.tg - .02)); if (P.buka > 1.4 || P.pusing > .5) tutup = 0; muka.buka = muka.buka * (1 - tutup);
        // lirikan: tiap ±1,6 dtk pindah sasaran (sering kembali ke tengah), berpindah cepat seperti mata sungguhan
        const gs = Math.floor(t / 1.6 + hsh(7) * 3), sas = hsh(gs + 90) < .45 ? 0 : (hsh(gs + 200) - .5) * 1.3; W.lk += (sas - W.lk) * (dt > 0 && dt <= .4 ? 1 - Math.exp(-dt * 26) : 1); lirik = clamp((st.look || 0) + W.lk, -1, 1);
        for (const q in muka) muka[q] = Math.round(muka[q] * 20) / 20; muka.mo = Math.round(muka.mo * 2) / 2; muka.bi = Math.round(muka.bi * 2) / 2; muka.bo = Math.round(muka.bo * 2) / 2; muka.mw = Math.round(muka.mw * 2) / 2;
      } else C._muka = null;
      if (C.tk) {   // regang-mampat: rahang turun saat mulut terbuka lebar, kepala memanjang sedikit saat terbelalak (volume dijaga), bertumpu di ubun-ubun
        const sy = muka ? 1 + .055 * Math.min(1, muka.mo / 32) * (1 - (muka.gigi || 0)) + .03 * clamp(muka.buka - 1) : 1, sx = 1 / Math.sqrt(sy), yU = hc + 94;
        if (sy > .5 && sy < 2) C.tk.scale.set(sx, sy, sx); else C.tk.scale.set(1, 1, 1), C.tk.position.y = 0;
        if (sy > .5 && sy < 2) C.tk.position.y = yU * (1 - sy); }
      paint({ ...st, ...(eN ? { expr: eN } : null), ...(muka ? { muka } : null), ...(lirik !== undefined ? { look: +lirik.toFixed(2), blink: false } : null), ...(bK !== undefined ? { talk: bK } : null), wind: +wind.toFixed(1) });
    };
    // ---- badan sebagai volume (ruang panggul, px): alat ukur tembus (C.tembus) & penjaga lengan/lutut (TOKOH_V2, klip gerak) ----
    const PR0 = [[92, h0], [90, h0 + (hS - h0) * .3], [85, h0 + (hS - h0) * .62], [80, hS - 40], [74, hS], [50, hTop - 4], [1, hTop]];
    const Rb = y => { if (y <= h0) return 92; for (let i = 1; i < PR0.length; i++) if (y <= PR0[i][1]) { const a = PR0[i - 1], b = PR0[i]; return a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) || 1); } return 1; };
    const V = () => new THREE.Vector3(), _Pa = V(), _S = V(), _E = V(), _H = V(), _T = V(), _d0 = V(), _d1 = V(), _Mi = new THREE.Matrix4(), _Mc = new THREE.Matrix4(), _Ms = new THREE.Matrix4(), _Me = new THREE.Matrix4(), _Mk = new THREE.Matrix4(), _Qd = new THREE.Quaternion(), _Qp = new THREE.Quaternion(), _Qq = new THREE.Quaternion();
    // titik p terhadap badan: lat = kelonggaran samping (lengan memang menempel di sisi badan), rad = jari-jari ruas, yMin = batas bawah yang diperiksa.
    // Mengembalikan kedalaman (px, 0 = di luar); kalau `out` diberi, diisi titik terdekat di permukaan.
    const SISI = {};   // sisi keluar (depan/belakang) tiap titik, dikunci sejak titik itu mulai masuk → tidak berpindah sisi di tengah jalan
    function keluar(p, lat, rad, yMin, out, kunci) {
      const atas = !V2 || p.y > WY, q = _Pa.copy(p); if (atas) q.applyMatrix4(_Mi.copy(C.torso.matrix).invert());
      if (q.y < yMin || q.y > hTop + rad * .4) return 0;
      const R = Rb(q.y), a = Math.max(10, R - lat + rad), b = R * .74 + rad * .85, n = Math.hypot(q.x / a, q.z / b);
      if (n >= 1) { if (kunci) SISI[kunci] = 0; return 0; }
      if (out) {   // keluar lewat depan/belakang (x tetap) selama titik masih di tengah badan; mendekati sisi → keluar menyamping (radial). Dicampur halus supaya tidak meloncat.
        const u = Math.min(.98, Math.abs(q.x) / a), sg = (kunci && SISI[kunci]) || (q.z >= 0 ? 1 : -1), zs = b * Math.sqrt(1 - u * u) * sg, w = n < .05 ? 0 : smooth((u - .55) / .35);
        const rx = n < .05 ? q.x : q.x / n, rz = n < .05 ? zs : q.z / n; q.x += (rx - q.x) * w; q.z = zs + (rz - zs) * w;
        if (kunci) SISI[kunci] = sg;
        if (atas) q.applyMatrix4(C.torso.matrix); out.copy(q); }
      return (1 - n) * Math.min(a, b);
    }
    function keluarKepala(p, rad, out) {
      const H = C.head; H.updateMatrix(); _Mk.copy(C.torso.matrix); if (C.neck) { C.neck.updateMatrix(); _Mk.multiply(C.neck.matrix); } _Mk.multiply(H.matrix);
      const q = _Pa.copy(p).applyMatrix4(_Mi.copy(_Mk).invert()), a = 84 + rad, b = 94 + rad, c = 81 + rad, n = Math.hypot(q.x / a, (q.y - hc) / b, q.z / c);
      if (n >= 1) return 0;
      if (out) { if (n < .05) q.z = c; else { q.x /= n; q.y = hc + (q.y - hc) / n; q.z /= n; } out.copy(q.applyMatrix4(_Mk)); }
      return (1 - n) * c;
    }
    /* dorongan halus (tangan & lengan bawah): bukan "tabrak lalu proyeksikan" (itu membuat patahan tiap tangan menyentuh badan saat berayun),
       melainkan pemetaan jarak yang mulus: n = jarak ternormalisasi ke penampang badan; n ≥ 1,3 dibiarkan, di bawah itu n → 1 − 0,2367n² + 0,3186n³
       (nilai & turunannya menyambung di 1,3; di permukaan n = 1 jadi 1,08). Batas atas/bawah badan dipudarkan supaya tidak meloncat. */
    const NC = 1.3, petaN = n => Math.max(1, 1 - .2367 * n * n + .3186 * n * n * n);
    function lunak(p, lat, rad, out) { const atas = p.y > WY, q = _Pa.copy(p); if (atas) q.applyMatrix4(_Mi.copy(C.torso.matrix).invert());
      const y0 = h0 - 70, y1 = hTop + rad * .4, wy = smooth((q.y - y0) / 40) * smooth((y1 - q.y) / 30); if (wy <= 0) return 0;
      const R = Rb(Math.min(q.y, hTop - 1)), a = Math.max(10, R - lat + rad), b = R * .74 + rad * .85, n = Math.hypot(q.x / a, q.z / b); if (n >= NC) return 0;
      const f = n < .05 ? 0 : 1 + (petaN(n) / n - 1) * wy, x0 = q.x, z0 = q.z; if (n < .05) q.z += b * wy; else { q.x *= f; q.z *= f; }
      const d = Math.hypot(q.x - x0, q.z - z0); if (atas) q.applyMatrix4(C.torso.matrix); out.copy(q); return d; }
    // tangan vs paha (duduk, jongkok, tangan di paha): titik didorong ke permukaan ruas paha terdekat
    const _K0 = V(), _K1 = V(), _Kn = V();
    function keluarPaha(p, rad, out) { let dm = 0; for (const l of C.legs) { l.th.updateMatrix(); _K0.setFromMatrixPosition(l.th.matrix); _K1.set(0, -legLen, 0).applyMatrix4(l.th.matrix); _K1.sub(_K0);
        const u = clamp(_Kn.copy(p).sub(_K0).dot(_K1) / (_K1.lengthSq() || 1)); _K0.addScaledVector(_K1, u); _Kn.copy(p).sub(_K0); const d = _Kn.length(), rr = RP + rad * .8, n = d / rr, g = n < NC && d > 1e-6 ? (petaN(n) - n) * rr : 0;
        if (g > dm) { dm = g; if (out) out.copy(_K0).addScaledVector(_Kn, petaN(n) * rr / d); } } return dm; }
    // putar sendi `node` (induknya bermatriks Mpar di ruang panggul) di titik `pivot` supaya arah pivot→dari menjadi pivot→ke
    const putarKe = (node, Mpar, pivot, dari, ke) => { _d0.copy(dari).sub(pivot).normalize(); _d1.copy(ke).sub(pivot).normalize(); _Qd.setFromUnitVectors(_d0, _d1);
      if (Mpar) { _Qp.setFromRotationMatrix(Mpar); _Qq.copy(_Qp).invert().multiply(_Qd).multiply(_Qp); } else _Qq.copy(_Qd); node.quaternion.premultiply(_Qq); };
    const LAT = 34, YKAKI = 24;
    const lenganM = A => { if (A.cl) { A.cl.updateMatrix(); _Mc.multiplyMatrices(C.torso.matrix, A.cl.matrix); } else _Mc.copy(C.torso.matrix); A.sh.updateMatrix(); _Ms.multiplyMatrices(_Mc, A.sh.matrix); A.el.updateMatrix(); _Me.multiplyMatrices(_Ms, A.el.matrix); };
    // penjaga: siku, lengan bawah & tangan didorong ke permukaan badan/kepala; lutut didorong keluar dada; betis yang masuk dada → tekukan lutut dikurangi
    C.jaga = () => { C.torso.updateMatrix();
      C.arms.forEach((A, ai) => { for (let it = 0; it < 2; it++) { lenganM(A); _S.setFromMatrixPosition(_Ms); _E.set(0, -104, 0).applyMatrix4(_Ms);
        if (keluar(_E, LAT, 17, h0, _T, 's' + ai) > 1) { putarKe(A.sh, _Mc, _S, _E, _T); lenganM(A); _E.set(0, -104, 0).applyMatrix4(_Ms); }
        let ubah = false; for (const [yy, rad] of [[-106, 21], [-52, 16]]) { _H.set(0, yy, 0).applyMatrix4(_Me);
          if ((A.jr ? 0 : keluar(_H, LAT, rad, h0, _T, 'h' + ai + yy)) > 1 || keluarKepala(_H, rad, _T) > 1) { putarKe(A.el, _Ms, _E, _H, _T); lenganM(A); ubah = true; } }
        if (!ubah) break; }
        if (A.jr) {   // tangan & lengan bawah vs badan/paha: SATU lintasan dorongan halus dengan urutan tetap (tanpa ambang, tanpa ulangan → hasilnya menyambung antar-frame).
          // Kelonggaran samping mengecil ke arah tangan: siku boleh menempel di sisi mantel (34), lengan bawah 22, telapak & jari 6.
          const sT = A.jr.HG.scale.x; A.hand.updateMatrix(); lenganM(A); _E.set(0, -104, 0).applyMatrix4(_Ms);
          for (const [yy, rad, lat] of [[-52, 16, 22], [-200, 21 * sT, 6], [-201, 23 * sT, 6]]) { if (yy > -200) _H.set(0, yy, 0); else (yy === -200 ? _H.set(0, -13 * sT, 0) : _H.set(-A.k * 11 * sT, -21 * sT, 2 * sT)).applyMatrix4(A.hand.matrix); _H.applyMatrix4(_Me);
            if (lunak(_H, lat, rad, _T) > 0) { putarKe(A.el, _Ms, _E, _H, _T); lenganM(A); if (yy <= -200) _H.copy(_T); }
            if (yy === -200 && keluarPaha(_H, rad, _T) > 0) { putarKe(A.el, _Ms, _E, _H, _T); lenganM(A); } } } });
      C.legs.forEach(l => { l.th.updateMatrix(); _S.setFromMatrixPosition(l.th.matrix); _E.set(0, -legLen, 0).applyMatrix4(l.th.matrix);
        if (keluar(_E, 6, 22, YKAKI, _T) > 1) { putarKe(l.th, null, _S, _E, _T); l.th.updateMatrix(); }
        // betis/pergelangan masuk dada → tekukan lutut dikurangi sampai pas di luar (bagi dua: hasilnya berubah halus antar-frame, tidak bertangga)
        const kn0 = l.sh.rotation.x, masuk = f => { l.sh.rotation.x = kn0 * f; l.sh.updateMatrix(); _Ms.multiplyMatrices(l.th.matrix, l.sh.matrix);
          return keluar(_H.set(0, -legLen, 0).applyMatrix4(_Ms), 6, 18, YKAKI) > 2 || keluar(_T.set(0, -legLen * .55, 0).applyMatrix4(_Ms), 6, 18, YKAKI) > 2; };
        if (masuk(1)) { let lo = 0, hi = 1; for (let it = 0; it < 9; it++) { const f = (lo + hi) / 2; if (masuk(f)) hi = f; else lo = f; } l.sh.rotation.x = kn0 * lo; } }); };
    /* penjaga tanah (TOKOH_V2): pose rendah dari mocap (tiarap, rebah, bangun, jatuh, merangkak, duduk di tanah) dibuat untuk manusia berproporsi X Bot;
       pada tokoh berkepala besar & bermantel tebal badan/kepala/tangan bisa masuk tanah. Urutan: (1) badan+kepala+paha+betis: seluruh tokoh diangkat
       setinggi bagian yang paling dalam; (2) lengan: lengan atas & bawah diputar sampai siku dan tangan di atas tanah; (3) telapak sepatu: pergelangan diputar.
       Diukur dari verteks mesh asli; mesh yang jelas jauh di atas tanah dilewati (pose berdiri hampir tanpa biaya). */
    let TN = null; const _gW = new THREE.Vector3(), _gS = new THREE.Sphere(), _gQ = new THREE.Quaternion(), _gQ2 = new THREE.Quaternion(), _gA = new THREE.Vector3(), _gB = new THREE.Vector3(), _gP = new THREE.Vector3();
    const anakDari = (m, o) => { for (let x = m; x; x = x.parent) if (x === o) return true; return false; };
    const siapTanah = () => { TN = { badan: [], lengan: [[], []], tangan: [[], []], kaki: [[], []] };
      C.hip.traverse(m => { if (!m.isMesh || m.material.side === THREE.BackSide) return; if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
        const ai = C.arms.findIndex(A => anakDari(m, A.sh) || (A.cl && anakDari(m, A.cl))), li = m.userData.kakiIdx !== undefined ? m.userData.kakiIdx : C.legs.findIndex(l => anakDari(m, l.ft));
        if (ai >= 0) (anakDari(m, C.arms[ai].hand) ? TN.tangan : TN.lengan)[ai].push(m); else if (li >= 0) TN.kaki[li].push(m); else TN.badan.push(m); }); };
    const terendah = (ms, batas) => { let mn = Infinity, at = null; for (const m of ms) { if (!m.visible) continue; let v = true; for (let o = m.parent; o && o !== C.root; o = o.parent) if (!o.visible) { v = false; break; } if (!v) continue;
        const a = m.geometry.attributes.position, sk = m.isSkinnedMesh; if (sk) { if (m.userData.sinkron) m.userData.sinkron(); m.skeleton.update(); if (m.bindMode === 'attached') m.bindMatrixInverse.copy(m.matrixWorld).invert(); }   // updateWorldMatrix tidak memperbarui bindMatrixInverse   // kaki glTF: posisi setelah skinning
        else { _gS.copy(m.geometry.boundingSphere).applyMatrix4(m.matrixWorld); if (_gS.center.y - _gS.radius > Math.min(batas, mn)) continue; }
        for (let i = 0; i < a.count; i++) { if (sk) m.getVertexPosition(i, _gW).applyMatrix4(m.matrixWorld); else _gW.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); if (_gW.y < mn) { mn = _gW.y; at = at || new THREE.Vector3(); at.copy(_gW); } } } return { y: mn, p: at }; };
    // putar sendi `node` (dunia) di sekitar pivot supaya titik `dari` berpindah ke arah `ke`
    const putarDunia = (node, pivot, dari, ke) => { _gA.copy(dari).sub(pivot).normalize(); _gB.copy(ke).sub(pivot).normalize(); _gQ.setFromUnitVectors(_gA, _gB);
      qDunia(node.parent, _gQ2); const qp = _gQ2.clone(); qDunia(node, _gQ2); node.quaternion.copy(qp.invert().multiply(_gQ).multiply(_gQ2)); node.updateWorldMatrix(false, true); };
    C.__tanahUlang = () => { TN = null; };   // kakiGLB: daftar mesh tanah disusun ulang
    C.tanah = (lenganSaja) => { if (!V2 || root.__tanpaTanah) return; if (!TN) siapTanah(); C.root.updateWorldMatrix(true, true);
      const g0 = dunia(C.root).getWorldPosition(_gP).y, sk = C.torso.matrixWorld.getMaxScaleOnAxis(), tol = 2 * sk, batas = g0 + 200 * sk;
      // (1) angkat
      const tb = C.__kaki && C.__kaki.aktif ? 3 : 12;   // sol sepatu prosedural boleh tertanam 12 px (bawaan berdiri); bot glTF bersol tebal: 3 px
      let low = terendah(TN.badan, batas).y; for (let i = 0; i < 2; i++) low = Math.min(low, terendah(TN.kaki[i], g0 + 60 * sk).y + tb * sk);
      const angkat = lenganSaja ? 0 : g0 + tol - low; if (angkat > 0) { C.hip.position.y += angkat / sk; C.root.updateWorldMatrix(true, true); }
      // (2) lengan
      C.arms.forEach((A, i) => { if (PG[i] || (PG[1 - i] && PG[1 - i].titik2)) return;   // tangan yang memegang benda diatur IK benda
        for (let it = 0; it < 4; it++) { let ubah = false;
        const e = terendah(TN.lengan[i], batas); if (e.p && e.y < g0 + tol) { dunia(A.sh).getWorldPosition(_gA); const piv = _gA.clone(); putarDunia(A.sh, piv, e.p, e.p.clone().setY(g0 + tol + 1 * sk)); ubah = true; }
        const h = terendah(TN.tangan[i], batas); if (h.p && h.y < g0 + tol) { dunia(A.el).getWorldPosition(_gA); const piv = _gA.clone(); putarDunia(A.el, piv, h.p, h.p.clone().setY(g0 + tol + 1 * sk)); ubah = true; }
        if (!ubah) break; } });
      // (3) ujung/tumit sepatu: pergelangan diputar
      if (!lenganSaja) C.legs.forEach((l, i) => { const f = terendah(TN.kaki[i], g0 + 60 * sk); if (f.p && f.y < g0 - tb * sk) { dunia(l.ft).getWorldPosition(_gA); const piv = _gA.clone(); putarDunia(l.ft, piv, f.p, f.p.clone().setY(g0 - (tb - 1) * sk)); } }); };
    // ukur: kedalaman tembus terparah (px) per bagian pada pose sekarang
    C.tembus = () => { C.torso.updateMatrix(); const o = { siku: 0, lengan: 0, tangan: 0, kepala: 0, lutut: 0, betis: 0 }, mx = (k, v) => { if (v > o[k]) o[k] = v; };
      C.arms.forEach(A => { lenganM(A); mx('siku', keluar(_E.set(0, -104, 0).applyMatrix4(_Ms), LAT, 17, h0)); _H.set(0, -52, 0).applyMatrix4(_Me); mx('lengan', keluar(_H, LAT, 16, h0)); mx('kepala', keluarKepala(_H, 16));
        _H.set(0, -106, 0).applyMatrix4(_Me); mx('tangan', keluar(_H, LAT, 21, h0)); mx('kepala', keluarKepala(_H, 21)); });
      C.legs.forEach(l => { l.th.updateMatrix(); l.sh.updateMatrix(); mx('lutut', keluar(_E.set(0, -legLen, 0).applyMatrix4(l.th.matrix), 6, 22, YKAKI)); _Ms.multiplyMatrices(l.th.matrix, l.sh.matrix);
        mx('betis', keluar(_H.set(0, -legLen, 0).applyMatrix4(_Ms), 6, 18, YKAKI)); mx('betis', keluar(_H.set(0, -legLen * .55, 0).applyMatrix4(_Ms), 6, 18, YKAKI)); }); return o; };
    // ---------- tangan menggenggam (TOKOH_V2) ----------
    // bentuk: buka | mitt (santai) | fist | point | baton/brush/camera/genggam (melingkari gagang berjari-jari r). Tiap bentuk = {c: tekuk tiga jari, i: tekuk telunjuk, j: jempol menutup, r: jari-jari gagang}
    const BENTUK = { open: { c: .05, i: .03, j: 0 }, mitt: { c: .4, i: .3, j: .35 }, fist: { c: 1, i: 1, j: 1 }, point: { c: 1, i: 0, j: 1 }, baton: { r: 6 }, brush: { r: 5 }, camera: { r: 16 }, genggam: { r: 8 } };
    const bentukR = r => { const c = clamp(1.02 - r * .017, .3, 1); return { c, i: c, j: clamp(1.05 - r * .02, .3, 1), r }; };
    // sikap bersenjata (st.sikap): p = titik pegang tangan pelatuk relatif bahu (px, ruang dada); d = arah laras (akar: ruang tokoh, selain itu ruang dada); yaw = dada menyerong; cd = condong; mi = pipi ke popor
    const SIKAP = {   // p = letak POPOR relatif sendi bahu kanan… (px, ruang dada, x=0 di tengah); d = arah laras; kA = arah siku tangan pelatuk
      bidik: { p: [-50, 12, 30], d: [0, 0, 1], akar: 1, yaw: -.75, cd: .08, mi: .2, kA: [1, -.35, -.25] },          // berdiri menembak: badan menyamping ±45°, bahu kiri di depan, popor di cekungan bahu, pipi di popor, siku kanan terangkat
      pinggul: { p: [-84, -118, 0], d: [0, 0, 1], akar: 1, yaw: -.5, cd: .1 },                                       // popor dijepit di sisi pinggul
      siaga: { p: [-56, -8, 28], d: [.3, -.62, .72], akar: 1, yaw: -.4, cd: .04 },                                   // siaga rendah: popor tetap dekat bahu, laras turun ±40°
      sandang: { p: [-88, -158, 40], d: [.8, .56, .2], yaw: 0 } };                                                  // menyilang di dada, moncong ke kiri-atas
    SIKAP.tembak = SIKAP.bidik; SIKAP['tembak-pinggul'] = SIKAP.pinggul;
    const PG = [null, null], hA_ = new THREE.Vector3(), hB_ = new THREE.Vector3(), hD_ = new THREE.Vector3(), hE_ = new THREE.Vector3(), hF_ = new THREE.Vector3(), hX_ = new THREE.Vector3(), hY_ = new THREE.Vector3(), hZ_ = new THREE.Vector3(), hQa_ = new THREE.Quaternion(), hQb_ = new THREE.Quaternion(), hMb_ = new THREE.Matrix4(), TURUN = new THREE.Vector3(0, -1, 0);
    const dunia = o => { o.updateWorldMatrix(true, false); return o; }, qDunia = (o, q) => dunia(o).getWorldQuaternion(q);
    // putar tangan supaya sumbu genggam (z lokal) sejajar gagang, jari tetap searah lengan bawah
    function sejajar(A, ax) { qDunia(A.el, hQa_); hF_.set(0, -1, 0).applyQuaternion(hQa_); qDunia(A.hand, hQb_); hZ_.set(0, 0, 1).applyQuaternion(hQb_); hZ_.copy(ax).multiplyScalar(hZ_.dot(ax) < 0 ? -1 : 1).normalize();
      hY_.copy(hF_).addScaledVector(hZ_, -hF_.dot(hZ_)); if (hY_.lengthSq() < 1e-4) hY_.set(0, -1, 0).applyQuaternion(hQb_).addScaledVector(hZ_, -hY_.dot(hZ_)); hY_.normalize().negate(); hX_.crossVectors(hY_, hZ_);
      hQb_.setFromRotationMatrix(hMb_.makeBasis(hX_, hY_, hZ_)); A.hand.quaternion.copy(hQa_.invert()).multiply(hQb_); }
    const titikGenggam = (A, v) => dunia(A.jr.gr).getWorldPosition(v);
    // raih: bahu + siku diputar (dua ruas) supaya titik genggam tepat di T; arah siku mengikuti pose yang sedang berjalan
    function raih(A, T, ax, kutub) { const sk = dunia(A.sh).matrixWorld.getMaxScaleOnAxis(), a = 104 * sk, b = 100 * sk;
      for (let it = 0; it < 4; it++) { if (ax) sejajar(A, ax);
        dunia(A.hand).getWorldPosition(hA_); titikGenggam(A, hB_); hD_.copy(T).sub(hB_).add(hA_);                 // sasaran pergelangan
        dunia(A.sh).getWorldPosition(hA_); dunia(A.el).getWorldPosition(hE_); if (kutub) hE_.copy(hA_).add(kutub); hB_.copy(hD_).sub(hA_); const d0 = hB_.length(), d = Math.min(Math.max(d0, Math.abs(a - b) + 1e-3), a + b - 1e-3); hB_.multiplyScalar(1 / (d0 || 1));
        hE_.sub(hA_).addScaledVector(hB_, -hE_.dot(hB_)); if (hE_.lengthSq() < 1e-8) hE_.set(0, -1, -.4).addScaledVector(hB_, -hE_.dot(hB_)); hE_.normalize();
        const cs = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), sn = Math.sqrt(1 - cs * cs); hE_.multiplyScalar(sn).addScaledVector(hB_, cs);   // arah lengan atas (dunia)
        hF_.copy(hB_).multiplyScalar(d).addScaledVector(hE_, -a).normalize();                                     // arah lengan bawah (dunia)
        qDunia(A.sh.parent, hQa_).invert(); A.sh.quaternion.setFromUnitVectors(TURUN, hE_.applyQuaternion(hQa_).normalize());
        qDunia(A.sh, hQa_).invert(); A.el.quaternion.setFromUnitVectors(TURUN, hF_.applyQuaternion(hQa_).normalize()); }
      if (ax) sejajar(A, ax); return titikGenggam(A, hB_).distanceTo(T) / sk; }
    // jarak titik → ruas (n diisi arah dari ruas ke titik); jarak ruas ↔ ruas (dicuplik, cukup untuk penjaga)
    const sK0_ = new THREE.Vector3(), sK1_ = new THREE.Vector3(), sK2_ = new THREE.Vector3(), sP_ = new THREE.Vector3(), sQ_ = new THREE.Vector3(), sN_ = new THREE.Vector3(), sR_ = new THREE.Vector3(), sS_ = new THREE.Vector3();
    const jarakRuas = (p, a, b, n) => { sR_.copy(b).sub(a); const u = clamp(sS_.copy(p).sub(a).dot(sR_) / (sR_.lengthSq() || 1)); n.copy(p).sub(a).addScaledVector(sR_, -u); const d = n.length(); if (d > 1e-9) n.multiplyScalar(1 / d); else n.set(0, 1, 0); return d; };
    const sT_ = new THREE.Vector3(), sM_ = new THREE.Vector3(), jarak2Ruas = (p, q, a, b) => { let m = 1e9; for (let i = 0; i <= 6; i++) m = Math.min(m, jarakRuas(sT_.copy(p).lerp(q, i / 6), a, b, sM_)); return m; };
    // raih untuk sikap: arah tangan ditentukan lebih dulu dari gagang + arah siku (tidak bergantung pada hasil IK), jadi sasaran pergelangan pasti dan IK cukup sekali
    const hQh_ = new THREE.Quaternion(), hG_ = new THREE.Vector3();
    function raihK(A, T, ax, kutub) { const sk = dunia(A.sh).matrixWorld.getMaxScaleOnAxis(), a = 104 * sk, b = 100 * sk; dunia(A.sh).getWorldPosition(hA_);
      hE_.copy(kutub).normalize(); hF_.copy(T).sub(hA_).addScaledVector(hE_, -a * .9).normalize(); hZ_.copy(ax); hY_.copy(hF_).addScaledVector(hZ_, -hF_.dot(hZ_)); if (hY_.lengthSq() < 1e-4) hY_.copy(hE_).addScaledVector(hZ_, -hE_.dot(hZ_)); hY_.normalize().negate(); hX_.crossVectors(hY_, hZ_);
      hQh_.setFromRotationMatrix(hMb_.makeBasis(hX_, hY_, hZ_)); hG_.copy(A.jr.gr.position).multiplyScalar(A.jr.HG.scale.x * sk).applyQuaternion(hQh_); hD_.copy(T).sub(hG_);
      hB_.copy(hD_).sub(hA_); const d0 = hB_.length(), d = Math.min(Math.max(d0, Math.abs(a - b) + 1e-3), a + b - 1e-3); hB_.multiplyScalar(1 / (d0 || 1));
      hE_.addScaledVector(hB_, -hE_.dot(hB_)); if (hE_.lengthSq() < 1e-8) hE_.set(0, -1, -.4).addScaledVector(hB_, -hE_.dot(hB_)); hE_.normalize();
      const cs = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1), sn = Math.sqrt(1 - cs * cs); hE_.multiplyScalar(sn).addScaledVector(hB_, cs); hF_.copy(hB_).multiplyScalar(d).addScaledVector(hE_, -a).normalize();
      qDunia(A.sh.parent, hQa_).invert(); A.sh.quaternion.setFromUnitVectors(TURUN, hE_.applyQuaternion(hQa_).normalize());
      qDunia(A.sh, hQa_).invert(); A.el.quaternion.setFromUnitVectors(TURUN, hF_.applyQuaternion(hQa_).normalize());
      qDunia(A.el, hQa_).invert(); A.hand.quaternion.copy(hQa_).multiply(hQh_); return titikGenggam(A, hB_).distanceTo(T) / sk; }
    // benda mengikuti genggaman: titik pegang benda = titik genggam, sumbu gagang = sumbu genggam
    function tempel(obj, P0, q) { const sc = obj.scale.x; hX_.copy(obj.userData._tk).multiplyScalar(sc).applyQuaternion(q); hY_.copy(P0).sub(hX_);
      if (obj.parent) { dunia(obj.parent); obj.parent.worldToLocal(hY_); obj.parent.getWorldQuaternion(hQa_); q = hQb_.copy(hQa_.invert()).multiply(q); } obj.position.copy(hY_); obj.quaternion.copy(q); }
    const hQo_ = new THREE.Quaternion(), hP1_ = new THREE.Vector3(), hP2_ = new THREE.Vector3(), hU_ = new THREE.Vector3(), hW_ = new THREE.Vector3(), hT2_ = new THREE.Vector3();
    /* C.pegang(i, benda, {r, titik, sumbu, titik2, atas, arah})
         i       0 = tangan kiri layar, 1 = kanan layar
         titik   titik pegang di ruang benda; sumbu = arah gagang di ruang benda (default y)
         titik2  kalau diisi: tangan satunya ikut memegang di titik ini (dua tangan) → benda membentang di antara kedua tangan, tangan kedua diraih pakai IK
         arah    [x,y,z] ruang tokoh: arah gagang dipaksa tetap (mis. tongkat tegak); tanpa ini benda mengikuti putaran pergelangan
       C.lepas(i) melepas. C.ukurPegang() → selisih (px) titik genggam ↔ titik pegang benda; 0 = benar-benar digenggam. */
    C.pegang = (i, obj, o = {}) => { const v = a => new THREE.Vector3().fromArray(a); obj.userData.held = true; obj.userData._tk = v(o.titik || [0, 0, 0]);
      PG[i] = { obj, popor: o.popor ? v(o.popor) : null, r: o.r ?? 8, sumbu: v(o.sumbu || [0, 1, 0]).normalize(), titik2: o.titik2 && v(o.titik2), atas: v(o.atas || [0, 1, 0]), arah: o.arah && v(o.arah).normalize(), r2: o.r2 ?? o.r ?? 8, galat: 0 }; return C; };
    C.lepas = i => { if (PG[i]) PG[i].obj.userData.held = false; PG[i] = null; return C; };
    C.ukurPegang = () => PG.map(g => g ? +g.galat.toFixed(2) : null);
    C.__pegang = () => !!(PG[0] || PG[1]); C.__benda = () => PG.map((g, i) => g && { obj: g.obj, i }).filter(Boolean);   // TOKOH_V3: ada benda dipegang → badan atas & lengan ikut lapisan sikap (IK), bukan mocap mentah
    // seberapa dalam benda pegangan masuk dada/kepala (px): titik-titik sepanjang popor → tangan depan (+ laras sejauh itu lagi)
    C.tembusBenda = () => { let dada = 0, kepala = 0; C.torso.updateMatrix(); PG.forEach(g => { if (!g) return; const o = g.obj, a = g.popor || o.userData._tk, b = g.titik2 || o.userData._tk; dunia(o);
        for (let u = 0; u <= 1.6; u += .1) { hG_.copy(a).lerp(b, u); o.localToWorld(hG_); dunia(C.torso.parent).worldToLocal(hG_); kepala = Math.max(kepala, keluarKepala(hG_, 6)); hD_.copy(hG_).applyMatrix4(hMb_.copy(C.torso.matrix).invert());
          if (hD_.y > h0 - 30 && hD_.y < hTop) { const R = Rb(hD_.y), n = Math.hypot(hD_.x / (R + 4), hD_.z / (R * .74 + 4)); if (n < 1) dada = Math.max(dada, (1 - n) * R * .74); } } }); return { dada: +dada.toFixed(1), kepala: +kepala.toFixed(1) }; };
    C.jari = (t, st, K) => {
      C.arms.forEach((A, i) => { const J = A.jr, g = PG[i], g2 = PG[1 - i], k = A.k, hd = (i ? st.handR : st.handL) || (K && K.tangan && (i ? K.tangan.handR : K.tangan.handL)) || 'mitt';
        let T = g ? bentukR(g.r) : g2 && g2.titik2 ? bentukR(g2.r2) : BENTUK[hd] || BENTUK.mitt; if (T.r !== undefined && T.c === undefined) T = bentukR(T.r);
        const W = J.p, dt = W ? t - W.t : 9; if (!W || dt < 0 || dt > .4) J.p = { t, c: T.c, i: T.i, j: T.j, r: T.r ?? 8 }; else { const q = 1 - Math.exp(-dt * 14); W.c += (T.c - W.c) * q; W.i += (T.i - W.i) * q; W.j += (T.j - W.j) * q; W.r += ((T.r ?? 8) - W.r) * q; W.t = t; }
        const p = J.p; J.tiga[0].rotation.z = -k * p.c * 1.35; J.tiga[1].rotation.z = -k * p.c * 1.55; J.tel[0].rotation.z = -k * p.i * 1.35; J.tel[1].rotation.z = -k * p.i * 1.55;
        J.jp.rotation.set(p.j * .35, -k * (.25 + p.j * 1.0), 0); J.jp2.rotation.y = -k * p.j * .9; J.gr.position.set(-k * (8.5 + p.r), -17, 2);
        A.finger.visible = false; A.baton.visible = hd === 'baton' && !g; });
      // benda: satu tangan (ikut pergelangan / arah tetap) lalu dua tangan
      PG.forEach((g, i) => { if (!g) return; const A = C.arms[i], B = C.arms[1 - i], obj = g.obj;
        const sk0 = g.titik2 && (st.sikap === undefined ? 'siaga' : st.sikap), SK = sk0 && sk0 !== 'bebas' && (SIKAP[sk0] || SIKAP.bidik);   // benda dua tangan tanpa sikap → siaga; 'bebas' = ikut tangan klip (bisa menembus badan)
        if (SK) {   // sikap bersenjata: senapan ditaruh relatif bahu (ruang dada) / arah hadap tokoh, kedua tangan diraih ke gagang → badan atas stabil, kaki tetap dari klip
          hU_.copy(g.titik2).sub(obj.userData._tk); const Ld = hU_.length() * obj.scale.x; hU_.normalize(); const skl = dunia(C.torso).matrixWorld.getMaxScaleOnAxis();
          const laju = st.laju ?? (sk0.startsWith('tembak') ? 1.1 : 0), ph = laju > 0 ? ((t * laju) % 1 + 1) % 1 / laju : 9, kick = Math.exp(-ph * 10) * (1 - Math.exp(-ph * 80)); C.tembakFase = ph; C.hentak = kick;
          // arah hadap = arah panggul di bidang datar, dihaluskan (panggul berayun saat melangkah; klip di tempat sering menyerong dari arah akar)
          hZ_.set(0, 0, 1).applyQuaternion(qDunia(C.hip, hQa_)); let hd = Math.atan2(hZ_.x, hZ_.z); const H = C._hd, dh = H ? t - H.t : 9;
          if (!H || dh < 0 || dh > .4 || Math.hypot(hZ_.x, hZ_.z) < .3) C._hd = { t, a: H && Math.hypot(hZ_.x, hZ_.z) < .3 ? H.a : hd }; else { let d = hd - H.a; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; H.a += d * (1 - Math.exp(-dh * 3.5)); H.t = t; }
          const qR = new THREE.Quaternion().setFromAxisAngle(hY_.set(0, 1, 0), C._hd.a), qRi = qR.clone().invert();
          // sasaran: arah di ruang akar; posisi di ruang dada
          const W = C._sk, dt = W ? t - W.t : 9, pT = hP2_.fromArray(SK.p), dT = hF_.fromArray(SK.d).normalize(); if (SK.akar) { if (st.bidikY) dT.set(0, Math.sin(st.bidikY), Math.cos(st.bidikY)); if (st.bidikX) dT.applyAxisAngle(hY_.set(0, 1, 0), st.bidikX); }
          const E = (!W || dt < 0 || dt > .4) ? (C._sk = { t, p: pT.clone(), d: null, yaw: SK.yaw, cd: SK.cd || 0, mi: SK.mi || 0 }) : W, q = 1 - Math.exp(-Math.min(dt, .4) * 7);
          E.yaw += (SK.yaw - E.yaw) * (E === W ? q : 1); E.cd += ((SK.cd || 0) - E.cd) * q; E.mi += ((SK.mi || 0) - E.mi) * q; E.p.lerp(pT, E === W ? q : 1); E.t = t;
          E.w = (E.w ?? (SK.mi ? 1 : 0)) + ((SK.mi ? 1 : 0) - (E.w ?? (SK.mi ? 1 : 0))) * q; C.torso.rotation.x = lerp(C.torso.rotation.x, Math.min(.3, Math.max(-.1, C.torso.rotation.x)), E.w); C.torso.rotation.z *= 1 - .6 * E.w;
          C.torso.rotation.y += E.yaw; C.torso.rotation.x += E.cd - kick * .035; C.head.rotation.y -= E.yaw * .6; C.neck.rotation.y -= E.yaw * .4; C.head.rotation.z += E.mi; C.head.rotation.x += E.cd * .5;
          if (!SK.akar) dT.applyQuaternion(qDunia(C.torso, hQb_)).applyQuaternion(qRi);                // arah ruang dada → ruang akar
          if (!E.d) E.d = dT.clone(); else E.d.lerp(dT, q).normalize();
          hW_.copy(E.d).applyQuaternion(qR).normalize(); hW_.y += kick * .05; hW_.normalize();
          if (E.w > .01) { hZ_.copy(hW_); hZ_.y *= .7; hZ_.normalize(); hX_.set(0, 1, 0).cross(hZ_).normalize(); hY_.crossVectors(hZ_, hX_); hQb_.setFromRotationMatrix(hMb_.makeBasis(hX_, hY_, hZ_));   // membidik: kepala menghadap searah laras
            C.neck.rotation.x *= 1 - E.w; C.neck.rotation.z *= 1 - E.w; qDunia(C.head.parent, hQa_).invert().multiply(hQb_); C.head.quaternion.slerp(hQa_, E.w * .9); C.head.rotateZ(E.mi); C.head.rotateX(.1 * E.w); C.neck.rotation.x += .2 * E.w; C.neck.rotation.z += E.mi * .6; }
          const tarik = (g.popor ? g.popor.distanceTo(obj.userData._tk) * obj.scale.x / skl : 100);   // jarak popor → tangan pelatuk (px)
          hP1_.copy(E.p); hP1_.y += HIP - (SHY + 18); dunia(C.torso).localToWorld(hP1_); hP1_.addScaledVector(hW_, (tarik - kick * 14) * skl);
          { // senapan tidak boleh masuk dada: titik-titik sepanjang popor→tangan depan diuji terhadap penampang badan (elips), lalu seluruh senapan didorong ke depan dada
            let dorong = 0; for (const u of [-tarik, -tarik * .66, -tarik * .33, 0, Ld / skl * .5, Ld / skl]) { hG_.copy(hP1_).addScaledVector(hW_, u * skl); C.torso.worldToLocal(hG_); if (hG_.y < h0 - 30 || hG_.y > hTop) continue;
              const R = Rb(hG_.y), a = R + 12, b = R * .74 + 14, ux = hG_.x / a; if (Math.abs(ux) < 1) dorong = Math.max(dorong, b * Math.sqrt(1 - ux * ux) - hG_.z); }
            if (dorong > 0) { hG_.set(0, 0, 1).applyQuaternion(qDunia(C.torso, hQa_)); hP1_.addScaledVector(hG_, dorong * skl); } }
          hZ_.copy(g.atas).addScaledVector(hU_, -g.atas.dot(hU_)).normalize(); hX_.crossVectors(hU_, hZ_); hQa_.setFromRotationMatrix(hMb_.makeBasis(hX_, hU_, hZ_)).invert();
          hY_.set(0, 1, 0).addScaledVector(hW_, -hW_.y); if (hY_.lengthSq() < 1e-4) hY_.set(0, 0, 1); hY_.normalize(); hE_.crossVectors(hW_, hY_); hQo_.setFromRotationMatrix(hMb_.makeBasis(hE_, hW_, hY_)).multiply(hQa_);
          const Q0 = hQo_.clone(), P0 = hP1_.clone(), Wd = hW_.clone(), kt = new THREE.Vector3(), JK = 182 * skl;
          // penjaga sikap: tangan, manset & lengan bawah (kedua lengan) diuji terhadap badan + perlengkapan; kalau masuk, SELURUH senapan digeser keluar searah normal badan lalu IK diulang.
          // Siku yang masuk sisi badan → kutub siku dibuka ke samping. (Sebelumnya hanya garis senapan yang diuji, jadi tangan/manset bisa terbenam di perut.)
          const kA = SK.kA || [.55, -1, -.35], Pd = P0.clone(), buka = [0, 0], nW = new THREE.Vector3(), T2 = new THREE.Vector3(); let e1 = 0, e2 = 0; C.torso.updateMatrix(); dunia(C.hip);
          const ukurB = (pH, rad, lat) => { const atas = pH.y > WY, q = _Pa.copy(pH); if (atas) q.applyMatrix4(_Mi.copy(C.torso.matrix).invert()); if (q.y < h0 - 60 || q.y > hTop + rad * .4) return 0;
            const R = Rb(q.y), a = Math.max(10, R - lat + rad), b = R * .74 + rad * .85 + (q.z > 0 ? 9 : 0), n = Math.hypot(q.x / a, q.z / b); if (n >= 1) return 0;
            _T.set(q.x / (a * a), 0, q.z / (b * b)); if (_T.lengthSq() < 1e-12) _T.set(0, 0, 1); _T.normalize(); if (atas) _T.transformDirection(C.torso.matrix); return (1 - n) * Math.min(a, b); };
          for (let it = 0; it < 5; it++) { P0.copy(Pd);
            dunia(A.sh).getWorldPosition(hA_); hB_.copy(P0).sub(hA_); if (hB_.length() > JK) P0.copy(hA_).addScaledVector(hB_.normalize(), JK);      // tangan pelatuk harus sampai
            dunia(B.sh).getWorldPosition(hA_); let sg = 1; for (; sg > .42; sg -= .04) if (hB_.copy(P0).addScaledVector(Wd, Ld * sg).distanceTo(hA_) <= JK) break;   // tangan depan boleh bergeser sepanjang laras
            if (!it) E.sg = E.sg === undefined || E === C._sk && dt > .4 ? sg : E.sg + (sg - E.sg) * (1 - Math.exp(-Math.min(dt, .4) * 10)); T2.copy(P0).addScaledVector(Wd, Ld * Math.min(sg, E.sg));
            e1 = raihK(A, P0, Wd, kt.set(A.k * (kA[0] + buka[0]), kA[1], kA[2]).applyQuaternion(qR)); e2 = raihK(B, T2, Wd, kt.set(B.k * (.2 + buka[1]), -1, .05).applyQuaternion(qR));
            let dM = 0, ubah = false; [A, B].forEach((X, j) => { lenganM(X); _E.set(0, -104, 0).applyMatrix4(_Ms); if (buka[j] < 1.8 && ukurB(_E, 17, 16) > 1.5) { buka[j] += .45; ubah = true; }
              X.hand.updateMatrix(); const rT = 19 * X.jr.HG.scale.x;
              for (const [yy, rad, tg] of [[-56, 16, 0], [-88, 19, 0], [-11, rT, 1], [-21, rT * 1.15, 2]]) { _H.set(tg === 2 ? -X.k * 11 * X.jr.HG.scale.x : 0, yy * (tg ? X.jr.HG.scale.x : 1), 0); if (tg) _H.applyMatrix4(X.hand.matrix); _H.applyMatrix4(_Me); const d = ukurB(_H, rad, 8); if (d > dM) { dM = d; nW.copy(_T); } } });
            if (dM > 0) nW.transformDirection(C.hip.matrixWorld);
            { // senapan & tangan vs paha/betis (jongkok, merunduk, lari angkat lutut): titik sepanjang senapan + kedua titik genggam dijauhkan dari ruas kaki
              const tk = [[-tarik * skl, 9], [-tarik * .5 * skl, 9], [0, 22], [Ld * .5, 9], [T2.distanceTo(P0), 22], [Ld * 1.7, 6]];
              for (const l of C.legs) { dunia(l.th).getWorldPosition(sK0_); dunia(l.sh).getWorldPosition(sK1_); dunia(l.ft).getWorldPosition(sK2_);
                for (const [u, r] of tk) { sP_.copy(P0).addScaledVector(Wd, u); for (const [a0, a1, rr] of [[sK0_, sK1_, RP - 2], [sK1_, sK2_, RB - 1]]) { const d = (rr + r) - jarakRuas(sP_, a0, a1, sN_) / skl; if (d > dM) { dM = d; nW.copy(sN_); } } } } }
            { // popor vs lengan sendiri (lengan bawah & atas): kalau berimpit, siku lengan itu dibuka menjauh
              sP_.copy(P0).addScaledVector(Wd, -tarik * skl); sQ_.copy(P0).addScaledVector(Wd, -Math.min(tarik, 30) * skl);
              [A, B].forEach((X, j) => { if (buka[j] >= 1.8) return; dunia(X.sh).getWorldPosition(sK0_); dunia(X.el).getWorldPosition(sK1_); dunia(X.hand).getWorldPosition(sK2_); sK2_.lerp(sK1_, .12);
                if (Math.min(jarak2Ruas(sP_, sQ_, sK0_, sK1_), jarak2Ruas(sP_, sQ_, sK1_, sK2_)) / skl < 27) { buka[j] += .45; ubah = true; } }); }
            if (dM > 1) { Pd.addScaledVector(nW, (dM + 1) * skl); ubah = true; }
            if (!ubah) break; }
          tempel(obj, P0, Q0); g.galat = Math.max(e1, e2);
        } else
        if (g.titik2) { hU_.copy(g.titik2).sub(obj.userData._tk); const Ld = hU_.length() * obj.scale.x; hU_.normalize();
          for (let it = 0; it < 3; it++) { titikGenggam(A, hP1_); titikGenggam(B, hP2_); hW_.copy(hP2_).sub(hP1_); if (hW_.lengthSq() < 1e-8) hW_.set(0, 0, 1); hW_.normalize();
            // basis benda: hU_ → hW_, "atas" benda sedekat mungkin ke atas dunia
            hZ_.copy(g.atas).addScaledVector(hU_, -g.atas.dot(hU_)).normalize(); hX_.crossVectors(hU_, hZ_); hQa_.setFromRotationMatrix(hMb_.makeBasis(hX_, hU_, hZ_)).invert();
            hY_.set(0, 1, 0).addScaledVector(hW_, -hW_.y); if (hY_.lengthSq() < 1e-4) hY_.set(0, 0, 1); hY_.normalize(); hE_.crossVectors(hW_, hY_); hQo_.setFromRotationMatrix(hMb_.makeBasis(hE_, hW_, hY_)).multiply(hQa_);
            hD_.copy(g.sumbu).applyQuaternion(hQo_); sejajar(A, hD_); }
          titikGenggam(A, hP1_); titikGenggam(B, hP2_); tempel(obj, hP1_, hQo_); hT2_.copy(hP1_).addScaledVector(hW_, Math.min(Ld * 1.12, Math.max(Ld * .4, hP2_.distanceTo(hP1_)))); hD_.copy(g.sumbu).applyQuaternion(hQo_); const axB = hD_.clone(); qDunia(B.hand, hQa_); if (hZ_.set(0, 0, 1).applyQuaternion(hQa_).dot(axB) < 0) axB.negate(); const T2b = hT2_.clone(), ktB = dunia(B.el).getWorldPosition(new THREE.Vector3()).sub(dunia(B.sh).getWorldPosition(hA_)); g.galat = raihK(B, T2b, axB, ktB);
        } else { const ax = g.arah ? hD_.copy(g.arah).applyQuaternion(qDunia(C.root, hQa_)).normalize() : null; if (ax) sejajar(A, ax);
          qDunia(A.hand, hQo_); hZ_.set(0, 0, 1).applyQuaternion(hQo_); hQa_.setFromUnitVectors(g.sumbu, hZ_.applyQuaternion(hQb_.copy(hQo_).invert())); hQo_.multiply(hQa_); titikGenggam(A, hP1_); tempel(obj, hP1_, hQo_); g.galat = 0; } });
    };
    /* akar dari tapak (TOKOH_V2): proporsi kaki tokoh ≠ sumber mocap, jadi akar mocap × skala membuat kaki tumpu meluncur (jalan: badan 0,85 m/s, kaki hanya 0,63 m/s).
       Di sini perpindahan akar tiap frame diturunkan dari kaki tokoh sendiri: selama satu kaki menapak, akar bergerak persis sebesar kaki itu berayun ke belakang → tapak diam di lantai.
       Saat melayang (lari/lompat) dipakai akar mocap × nisbah langkah klip itu. Badan rebah (merangkak, guling) tetap akar mocap.
       C.akar(data) → { at(frame) → [x, z] meter (klip sekali/diam), L = panjang siklus efektif, T = vektor tempuh per siklus, res(frame) → sisa gerak dalam siklus } */
    C._akar = new WeakMap();
    C.akar = data => { if (!V2 || !data || !data.f) return null; data = gaya(data); let A = C._akar.get(data); if (A !== undefined) return A;
      const n = data.f.length, sik = data.jenis === 'siklus', fps = data.fps || 24, Fk = clip(data), sk = C.skala, ar = data.arah || [0, 0];
      const Ks = data.f.map((_, f) => sik ? cycAt(data, f / n) : Fk(f / fps));
      const an = Ks.map(K => { C.hip.position.set(0, yUp(HIP) + K.bob * sk / S, 0); C.hip.rotation.set(K.hipX || 0, K.hipY, K.hipZ); C.hip.updateMatrix(); const yw = sik ? 0 : K.yaw || 0, cy = Math.cos(yw), sy = Math.sin(yw);
        return [[K.kR_th, K.kR_ab, K.kR_kn, K.kR_ft, K.kR_tw], [K.kL_th, K.kL_ab, K.kL_kn, K.kL_ft, K.kL_tw]].map(([th, ab, kn, ft, tw], i) => { const l = C.legs[i]; l.th.rotation.set(th, tw || 0, ab); l.sh.rotation.x = kn; l.ft.rotation.x = ft; l.th.updateMatrix(); l.sh.updateMatrix(); l.ft.updateMatrix();
          _V3.set(0, 0, 0).applyMatrix4(_M4.multiplyMatrices(C.hip.matrix, l.th.matrix).multiply(l.sh.matrix).multiply(l.ft.matrix)); const x = _V3.x * S, z = _V3.z * S; return [x * cy + z * sy, _V3.y * S, -x * sy + z * cy]; }); });
      const mr = Ks.map((K, f) => sik ? [(K.x + ar[0] * f / n) * sk, (K.z + ar[1] * f / n) * sk] : [K.x * sk, K.z * sk]);
      const ym = [0, 1].map(i => Math.min(...an.map(a => a[i][1]))), tegak = Ks.map(K => Math.abs(K.torX || 0) < 1.05 && K.bob * sk > -1.5 * legLen * S);
      const N = sik ? n : n - 1, D = [], kon = []; let sF = 0, sM = 0;
      // satu kaki tumpu, dipertahankan sampai ia terangkat (kaki ayun yang datang rendah tapi masih bergerak tidak dihitung menapak)
      const rendah = (f, i) => an[f][i][1] < ym[i] + .03; let tp = an[0][0][1] - ym[0] <= an[0][1][1] - ym[1] ? 0 : 1; const TP = [];
      for (let ps = 0; ps < (sik ? 2 : 1); ps++) for (let f = 0; f < N; f++) { const g = (f + 1) % n; if (!(rendah(f, tp) && rendah(g, tp))) { const o = 1 - tp; tp = rendah(f, o) && rendah(g, o) ? o : (an[f][o][1] - ym[o] < an[f][tp][1] - ym[tp] ? o : tp); } TP[f] = rendah(f, tp) && rendah(g, tp) ? tp : -1; }
      for (let f = 0; f < N; f++) { const g = (f + 1) % n, dm = [mr[g][0] - mr[f][0] + (sik && g === 0 ? ar[0] * sk : 0), mr[g][1] - mr[f][1] + (sik && g === 0 ? ar[1] * sk : 0)]; let dx = 0, dz = 0, c = 0;
        if (tegak[f] && tegak[g] && TP[f] >= 0) { const i = TP[f]; dx -= an[g][i][0] - an[f][i][0]; dz -= an[g][i][2] - an[f][i][2]; c++; }
        if (c) { const lm = Math.hypot(dm[0], dm[1]); if (lm > 1e-4) { sF += (dx * dm[0] + dz * dm[1]) / lm; sM += lm; } D.push([dx, dz]); kon.push(1); } else { D.push(dm); kon.push(0); } }
      const rho = sM > .05 ? clamp(sF / sM, .5, 1.3) : 1; for (let f = 0; f < N; f++) if (!kon[f]) { D[f][0] *= rho; D[f][1] *= rho; }
      for (let it = 0; it < 2; it++) { const o = D.map(d => d.slice()); for (let f = 0; f < N; f++) { const a = sik ? (f + N - 1) % N : Math.max(0, f - 1), b = sik ? (f + 1) % N : Math.min(N - 1, f + 1); D[f] = [(o[a][0] + 2 * o[f][0] + o[b][0]) / 4, (o[a][1] + 2 * o[f][1] + o[b][1]) / 4]; } }
      const cum = [[sik ? 0 : mr[0][0], sik ? 0 : mr[0][1]]]; for (let f = 0; f < N; f++) cum.push([cum[f][0] + D[f][0], cum[f][1] + D[f][1]]);
      if (data.jenis === 'diam') { const ex = cum[N][0] - cum[0][0] - (mr[N][0] - mr[0][0]), ez = cum[N][1] - cum[0][1] - (mr[N][1] - mr[0][1]); for (let f = 0; f <= N; f++) { cum[f][0] -= ex * f / N; cum[f][1] -= ez * f / N; } }
      const T = sik ? cum[N] : [0, 0], L = Math.hypot(T[0], T[1]);
      const at = u => { if (sik) u = ((u % n) + n) % n; else u = clamp(u, 0, N); const i = Math.min(N - 1, Math.floor(u)), k = u - i, pt = j => sik ? (j < 0 ? [cum[j + N][0] - T[0], cum[j + N][1] - T[1]] : j > N ? [cum[j - N][0] + T[0], cum[j - N][1] + T[1]] : cum[j]) : cum[Math.max(0, Math.min(N, j))];
        const a = pt(i - 1), b = cum[i], c = cum[i + 1], d = pt(i + 2), cr = q => { const m0 = (c[q] - a[q]) / 2, m1 = (d[q] - b[q]) / 2, k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * b[q] + (k3 - 2 * k2 + k) * m0 + (-2 * k3 + 3 * k2) * c[q] + (k3 - k2) * m1; }; return [cr(0), cr(1)]; };
      A = { at, T, L, rho, res: u => { u = ((u % n) + n) % n; const p = at(u); return [p[0] - T[0] * u / n, p[1] - T[1] * u / n]; } }; C._akar.set(data, A); return A; };
    C.handPos = (i, v) => C.arms[i].hand.getWorldPosition(v || new THREE.Vector3());
    C.skala = 2 * legLen * S / XB_LEG;                                 // meter tokoh per meter X Bot (klip CozyClay)
    C.setLayer = n => meshes.forEach(o => o.layers.set(n));
    C.meshes = meshes;
    return C;
  }

  /* pelacak gerak untuk adegan: posisi (fungsi dari t) → fase langkah, kecepatan, pantulan berhenti, arah hadap */
  function tracker(stride = .52) {
    let lastT = null, lp = null, vS = 0, dir = 0, stopT = -9, moving = false, jarak = null, vC = 0;
    return function (x, z, t) {
      let v = 0, seq = false;
      if (lastT !== null && t > lastT && t - lastT < .25) { const dx = x - lp.x, dz = z - lp.z, d = Math.hypot(dx, dz); v = d / (t - lastT); if (d > 1e-4) dir = Math.atan2(dx, dz);
        if (v < 6) { jarak += d; seq = true; vC += (v - vC) * .35; } else vC = 0; }   // > 6 m/s = dipindah (ganti shot), bukan berjalan
      else if (lastT !== null && Math.abs(t - lastT) >= .25) vS = 0;
      if (!seq && t !== lastT) vC = 0;
      if (!seq && t !== lastT) jarak = x * Math.sin(dir) + z * Math.cos(dir);   // lompat waktu: jarak dari posisi (sama seperti fase lama)
      vS += (v - vS) * .35; const vv = clamp(vS / 1.15);
      if (moving && vv < .08) stopT = t; moving = vv > .12;
      lastT = t; lp = { x, z };
      const ph = Math.PI * ((x * Math.sin(dir) + z * Math.cos(dir)) / stride);
      const tau = t - stopT, q = tau > 0 && tau < 1.2 ? Math.exp(-5 * tau) * Math.cos(13 * tau) : 0;
      return { ph, vv, q, dir, v: vC, jarak };   // v (m/s) & jarak tempuh kumulatif: untuk siklus jalan CozyClay
    };
  }
  /* klip gerak (assets/gerak/<nama>.json dari tools/cozyclay/bake.mjs) → fungsi t (detik) → {x, z, yaw, ...sudut sendi, tangan:{handL, handR}};
     frame diinterpolasi linear; di luar rentang ditahan di frame pertama/terakhir */
  function clip(data) {
    kepTegak(data, data.nama); const F = data.f, n = F.length, cols = data.kolom, fps = data.fps || 24, tg = data.tangan || {};
    const handAt = (side, f) => { let h; for (const [f0, v] of tg[side] || []) if (f >= f0) h = v; return h; };
    return function (t, putar) {   // putar = klip berulang (siklus/diam): frame terakhir bersambung ke frame 0 lewat interpolasi, bukan meloncat
      if (putar) { const K = loopAt(data, t), u = ((t * fps) % n + n) % n; if (data.kepala === 'asli') K.kepAsli = 1; K.expr = exprAt(data, u / n); K.bicara = data.bicara; K.tangan = { handL: handAt('handL', u), handR: handAt('handR', u) }; K.frame = u; return K; }
      const u = clamp(t * fps, 0, n - 1), i = Math.max(0, Math.min(n - 2, Math.floor(u))), k = u - i, a = F[i], b = F[i + 1] || a, K = rowK(cols, a, b, k, F[i - 1], F[i + 2]); if (data.kepala === 'asli') K.kepAsli = 1; K.expr = exprAt(data, u / Math.max(1, n - 1)); K.bicara = data.bicara;
      K.tangan = { handL: handAt('handL', u), handR: handAt('handR', u) }; K.frame = u;
      return K;
    };
  }

  /* kaki aset Blender (Baku, tools/baku/README.md) di belakang TOKOH_V2 + window.KAKI_BLENDER (default mati).
     gltf = hasil GLTFLoader (rangka paha, lutut, betis, kaki, jari); klon = THREE.SkeletonUtils.clone.
     Mesh kaki prosedural disembunyikan (grup th/sh/ft tetap ada: penjaga tanah, tembus, IK tetap memakainya).
     Tulang mengikuti sendi tokoh di updateMatrixWorld akar glTF (anak terakhir C.hip → paha/betis/kaki sudah dihitung). */
  function kakiGLB(THREE, C, gltf, klon) {
    if (!C || !gltf || C.__kaki) return null; const L = C.look, CEL = L && L.celana; if (!CEL) return null;
    const vis = m => m.isMesh && m.material.side !== THREE.BackSide, URUT = ['paha', 'lutut', 'betis', 'kaki', 'jari'];
    const M = () => new THREE.Matrix4(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), mA = M(), mB = M();
    const ink = new THREE.MeshBasicMaterial({ color: (root.YTChars && root.YTChars.INK) || '#1a1714', side: THREE.BackSide });
    ink.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\n transformed += normalize(objectNormal) * 3.0;'); };
    const l0 = C.legs[0], mP = l0.th.children.find(vis).material, ftM = l0.ft.children.filter(vis).map(m => m.material);
    const gelap = mP.clone(); gelap.color = mP.color.clone().multiplyScalar(.72); const kanc = mP.clone(); kanc.color = new THREE.Color('#b9a46a');
    const kulit = mP.clone(); kulit.color = new THREE.Color(CEL.kulit || '#f6f3ec'); const kaus = mP.clone(); kaus.color = new THREE.Color(CEL.kaus || '#f4f2ec'); const strip = mP.clone(); strip.color = new THREE.Color(CEL.strip || CEL.warna[1]);
    const tali = mP.clone(); tali.color = new THREE.Color(CEL.pendek ? '#f4f2ec' : '#8a7a58');   // sama dengan tali sepatu prosedural
    const celana = CEL.pendek ? Object.assign(mP.clone(), { color: new THREE.Color(CEL.warna[0]) }) : mP;   // celana pendek: mP = kulit paha → warna celana sendiri
    const MAP = { Celana: celana, Sepatu: ftM[1] || ftM[0], Sol: ftM[0], CelanaGelap: gelap, Kancing: kanc, Kulit: kulit, Kaus: kaus, Strip: strip, Tali: tali };
    const segM = (bn, l) => { if (bn === 'paha') return l.th.matrixWorld; if (bn === 'betis') return l.sh.matrixWorld; if (bn === 'kaki') return l.ft.matrixWorld; if (bn === 'jari') { const j = l.jk ? l.jk.th : 0; if (!j || !l.__bola) return l.ft.matrixWorld;   // engsel jari engine: lipat di bola kaki (kepala tulang jari)
        const b = l.__bola; return mA.copy(l.ft.matrixWorld).multiply(mB.makeTranslation(b.x, b.y, b.z)).multiply(new THREE.Matrix4().makeRotationX(-j)).multiply(new THREE.Matrix4().makeTranslation(-b.x, -b.y, -b.z)); }
      l.th.matrixWorld.decompose(p, q1, s); l.sh.matrixWorld.decompose(p, q2, s); q1.slerp(q2, .5); return mA.compose(p, q1, s); };
    const lama = []; C.legs.forEach(l => [l.th, l.sh, l.ft].forEach(n => n.children.forEach(m => { if (m.isMesh) lama.push(m); })));
    const kaki = C.legs.map((l, li) => { const r = klon(gltf.scene), B = {}; r.position.copy(l.th.position); if (l.th.position.x > 0) r.scale.x = -1;
      r.traverse(o => { if (o.isBone) B[o.name] = o; if (o.isSkinnedMesh && CEL.polos && /^(Kantong|Tutup|Kancing|Tambalan)/.test(o.name)) { o.visible = false; return; } if (o.isSkinnedMesh) { o.material = MAP[o.material.name] || o.material; o.frustumCulled = false; o.castShadow = true; o.userData.part = 'kaki'; o.userData.kakiIdx = li;
        const h = new THREE.SkinnedMesh(o.geometry, ink); h.bind(o.skeleton, o.bindMatrix); h.frustumCulled = false; o.parent.add(h); } });
      C.hip.add(r); return { l, r, B, rest: {} }; });
    // pose istirahat: sendi tokoh nol ↔ tulang glTF apa adanya
    C.root.updateMatrixWorld(true);
    for (const k of kaki) { const sv = [k.l.th.rotation.clone(), k.l.sh.rotation.clone(), k.l.ft.rotation.clone()]; k.l.th.rotation.set(0, 0, 0); k.l.sh.rotation.set(0, 0, 0); k.l.ft.rotation.set(0, 0, 0); C.root.updateMatrixWorld(true);
      // kepala tulang ditempel ke sendi tokoh (panjang tungkai glTF bisa beda sedikit dari legLen, mis. wasit 218 vs 221.5): geser = sendi − kepala tulang
      const geser = {}, pos = new THREE.Vector3(), seg = new THREE.Vector3(); for (const bn of ['betis', 'kaki']) if (k.B[bn]) { k.B[bn].getWorldPosition(pos); seg.setFromMatrixPosition(segM(bn, k.l)); geser[bn] = seg.clone().sub(pos); }
      geser.lutut = geser.betis; geser.jari = geser.kaki;
      if (k.B.jari) k.l.__bola = k.l.ft.worldToLocal(k.B.jari.getWorldPosition(new THREE.Vector3()).add(geser.kaki || new THREE.Vector3()));
      for (const bn of URUT) if (k.B[bn]) { const bw = k.B[bn].matrixWorld.clone(); if (geser[bn]) bw.premultiply(new THREE.Matrix4().makeTranslation(geser[bn].x, geser[bn].y, geser[bn].z));
        k.rest[bn] = { segInv: segM(bn, k.l).clone().invert(), bone: bw }; }
      k.l.th.rotation.copy(sv[0]); k.l.sh.rotation.copy(sv[1]); k.l.ft.rotation.copy(sv[2]); }
    const ikut = k => { for (const bn of URUT) { const bo = k.B[bn]; if (!bo) continue; const r = k.rest[bn];
      mB.multiplyMatrices(segM(bn, k.l), r.segInv).multiply(r.bone); bo.matrix.copy(mA.copy(bo.parent.matrixWorld).invert().multiply(mB));
      bo.matrix.decompose(bo.position, bo.quaternion, bo.scale); bo.updateMatrixWorld(true); } };
    for (const k of kaki) { const r = k.r, up = r.updateMatrixWorld; r.updateMatrixWorld = function (f) { up.call(this, f); if (this.visible) ikut(k); };
      r.traverse(o => { if (o.isSkinnedMesh) o.userData.sinkron = () => ikut(k); }); }   // penjaga tanah membaca kaki ini setelah tulangnya mengikuti sendi
    lama.forEach(m => { m.visible = false; }); C.legs.forEach(l => { if (l.jk) l.jk.set = th => { l.jk.th = Math.max(0, Math.min(.85, th)); }; });   // geometri prosedural tersembunyi: simpan sudutnya saja (dipakai tulang jari)
    C.__kaki = { lama, kaki, aktif: true, nyala(v) { this.aktif = !!v; lama.forEach(m => { m.visible = !v; }); kaki.forEach(k => { k.r.visible = !!v; }); } };
    if (C.__tanahUlang) C.__tanahUlang();
    return C.__kaki;
  }
  /* TOKOH_V3 (Opa): badan Blender ber-rig 21 tulang (assets/tokoh/opa-badan.glb, nama Mixamo) menggantikan badan engine.
     Kepala (wajah 2D, topi, kacamata) dan tangan engine (jari menggenggam) dipindah ke tulang Head/Hand lewat pembungkus, jadi
     rotasi yang engine tulis ke C.head / A.hand tetap berlaku. Tiap C.pose(): kalau klipnya punya data mocap utuh (V3[nama]) → dipakai;
     kalau tidak → pose kerangka lama disalin sendi per sendi. Lalu penapak: telapak & jari dekat tanah sejajar tanah, badan diangkat bila sepatu tembus. */
  function badanGLB(THREE, C, gltf, klon, V3) {
    if (!C || !gltf || C.__badan || !C.tk || !C.neck) return null;
    const body = C.hip.parent, M = klon(gltf.scene), B = {}, L = C.look;
    let ref = null; C.torso.traverse(o => { if (!ref && o.isMesh && o.material.side !== THREE.BackSide && o.material.color) ref = o.material; });
    const COL = { Kulit: '#f6f3ec', Celana: '#283a63', Mantel: L.coat[0], Emas: '#e3bf55', Merah: '#c0302f', Syal: '#f7f4ee', Sabuk: L.belt || '#1f1a1c', Sepatu: L.boots[0], Sol: L.boots[1],
      Teropong: '#2a2a2e', Kaca: '#6b7b8c', Pita0: '#c0302f', Pita1: '#f2efe8', Pita2: '#2f7a4a', Pita3: '#e3bf55', Pita4: '#2c5aa0', Pita5: '#c0302f' };
    const ink = new THREE.MeshBasicMaterial({ color: (root.YTChars && root.YTChars.INK) || '#1a1714', side: THREE.BackSide });
    ink.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <skinning_vertex>', '#include <skinning_vertex>\n transformed += normalize(objectNormal) * 3.0;'); };
    const MC = {}, bot = [];
    M.traverse(o => { if (o.isBone) B[o.name] = o; if (!o.isSkinnedMesh) return; if (/^Kepala/.test(o.name)) { o.visible = false; return; }
      const nm = o.material.name, m = MC[nm] || (MC[nm] = Object.assign(ref.clone(), { color: new THREE.Color(COL[nm] || '#888888') })); o.material = m; o.frustumCulled = false; o.castShadow = true; o.userData.part = 'badan3';
      const h = new THREE.SkinnedMesh(o.geometry, ink); h.bind(o.skeleton, o.bindMatrix); h.frustumCulled = false; o.parent.add(h); if (/^Bot/.test(o.name)) bot.push(o); });
    body.add(M); M.updateMatrixWorld(true);
    const q = () => new THREE.Quaternion(), v = () => new THREE.Vector3(), wq = o => o.getWorldQuaternion(q()), wp = o => o.getWorldPosition(v());
    const qMi = wq(M).invert(), rest = {}; for (const n in B) rest[n] = { q: B[n].quaternion.clone(), w: qMi.clone().multiply(wq(B[n])) }; const hip0 = B.Hips.position.clone();
    // kepala: pembungkus di tulang Head, tengkorak tepat di tengah kepala telur badan (z 686 px)
    const WH = new THREE.Group(); M.add(WH); const hr = C.head.rotation.clone(); C.head.parent.remove(C.head); WH.add(C.head); C.head.rotation.set(0, 0, 0); M.updateMatrixWorld(true);
    { const c = M.worldToLocal(new THREE.Box3().setFromObject(C.tk).getCenter(v())); WH.position.set(-c.x, 686 - c.y, -c.z); M.updateMatrixWorld(true); B.Head.attach(WH); C.head.rotation.copy(hr); }
    // tangan: pembungkus berbingkai lengan bawah, pergelangan tepat di kepala tulang Hand (posisi tangan engine = (0,-100) di siku)
    const HY = C.arms.map(A => A.hand.position.y);   // pergelangan engine = (0, HY) di ruang lengan bawah lama
    C.arms.forEach((A, i) => { const bn = B[(i ? 'Left' : 'Right') + 'Hand'], W = new THREE.Group(); M.add(W); W.position.copy(M.worldToLocal(wp(bn))).add(new THREE.Vector3(0, -A.hand.position.y, 0));
      A.hand.parent.remove(A.hand); W.add(A.hand); M.updateMatrixWorld(true); bn.attach(W); });
    const lama = []; C.root.traverse(o => { if (!o.isMesh) return; for (let x = o; x; x = x.parent) if (x === M) return; lama.push(o); });
    const tetap = new Set(); [C.head, ...C.arms.map(A => A.hand)].forEach(g => g.traverse(o => tetap.add(o)));
    const PETA = [['Hips', C.hip], ['Spine1', C.torso], ['Neck', C.neck], ...C.arms.flatMap((A, i) => { const s = i ? 'Left' : 'Right'; return [[s + 'Shoulder', A.cl], [s + 'Arm', A.sh], [s + 'ForeArm', A.el], [s + 'Hand', A.el]]; }),
      ...C.legs.flatMap((l, i) => { const s = i ? 'Left' : 'Right'; return [[s + 'UpLeg', l.th], [s + 'Leg', l.sh], [s + 'Foot', l.ft]]; })].filter(x => x[1]);
    const peta = new Map(PETA), urut = Object.keys(B).sort((a, b) => { const d = o => { let n = 0; for (let x = B[o]; x; x = x.parent) n++; return n; }; return d(a) - d(b); });
    const qa = q(), qb = q(), tv = v();
    const salin = (qR, qM, hanya) => { for (const t of urut) { if (hanya && !hanya.has(t)) continue; const bn = B[t], src = peta.get(t), qw = src ? wq(src).multiply(qR.clone().invert()).multiply(qM).multiply(rest[t].w) : wq(bn.parent).multiply(rest[t].q);
      bn.quaternion.copy(wq(bn.parent).invert().multiply(qw)); bn.updateMatrixWorld(true); } };
    const ATAS = new Set(['Spine1', 'Neck', ...['Right', 'Left'].flatMap(s => [s + 'Shoulder', s + 'Arm', s + 'ForeArm', s + 'Hand'])]);
    // IK dua ruas di lengan rangka baru: pergelangan ke titik pergelangan hasil sikap engine, siku ke arah siku engine
    const putarKe = (bn, dari, ke) => { const d = q().setFromUnitVectors(dari.normalize(), ke.normalize()), qw = d.multiply(wq(bn)); bn.quaternion.copy(wq(bn.parent).invert().multiply(qw)); bn.updateMatrixWorld(true); };
    const ikLengan = (A, i, qR, qM) => { const s = i ? 'Left' : 'Right', ua = B[s + 'Arm'], fa = B[s + 'ForeArm'], hd = B[s + 'Hand'];
      const W = dunia0(A.el).localToWorld(v().set(0, HY[i], 0)), P = wp(A.el), S0 = wp(ua), E0 = wp(fa), H0 = wp(hd), a = S0.distanceTo(E0), b = E0.distanceTo(H0);
      const SW = W.clone().sub(S0), d0 = SW.length(), d = Math.min(Math.max(d0, Math.abs(a - b) + 1e-4), a + b - 1e-4); SW.normalize();
      const pol = P.clone().sub(S0); pol.addScaledVector(SW, -pol.dot(SW)); if (pol.lengthSq() < 1e-8) pol.set(0, -1, 0); pol.normalize();
      const cs = Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))), E = S0.clone().addScaledVector(SW, a * cs).addScaledVector(pol, a * Math.sqrt(1 - cs * cs));
      putarKe(ua, E0.clone().sub(S0), E.clone().sub(S0)); const E1 = wp(fa), H1 = wp(hd); putarKe(fa, H1.sub(E1), S0.clone().addScaledVector(SW, d).sub(E1));
      salin(qR, qM, new Set([s + 'Hand'])); };
    const dunia0 = o => { o.updateWorldMatrix(true, false); return o; };
    const upd = () => {
      for (const o of lama) if (!tetap.has(o)) o.visible = false;
      // benda yang dipegang sudah ditempel engine ke tangan (pose sebelum badan baru bergerak): simpan relasinya ke tangan, pasang lagi sesudah pose
      M.updateMatrixWorld(true); const pegangan = (C.__benda ? C.__benda() : []).map(({ obj, i }) => { const h = C.arms[i].hand; h.updateWorldMatrix(true, false); obj.updateWorldMatrix(true, false);
        return { obj, h, rel: new THREE.Matrix4().copy(h.matrixWorld).invert().multiply(obj.matrixWorld) }; });
      C.root.updateMatrixWorld(true); const qR = wq(C.root), qM = wq(M), info = C.__v3, c = info && V3 && V3[info.nama];
      if (c) { let f = info.frac * (c.jenis === 'sekali' ? c.n - 1 : c.n); f = c.jenis === 'sekali' ? Math.max(0, Math.min(c.n - 1, f)) : ((f % c.n) + c.n) % c.n;
        const a = Math.floor(f), b = c.jenis === 'sekali' ? Math.min(c.n - 1, a + 1) : (a + 1) % c.n, u = f - a, A = c.q[a], Bq = c.q[b];
        c.tulang.forEach((t, k) => { qa.set(A[k * 4], A[k * 4 + 1], A[k * 4 + 2], A[k * 4 + 3]); qb.set(Bq[k * 4], Bq[k * 4 + 1], Bq[k * 4 + 2], Bq[k * 4 + 3]); B[t].quaternion.copy(qa).slerp(qb, u); });
        const pa = c.p[a], pb = c.p[b], h0 = M.worldToLocal(wp(C.hip)); M.updateMatrixWorld(true);
        tv.set(h0.x, pa[1] + (pb[1] - pa[1]) * u, h0.z); B.Hips.position.copy(B.Hips.parent.worldToLocal(M.localToWorld(tv.clone())));
      } else { salin(qR, qM); B.Hips.position.copy(B.Hips.parent.worldToLocal(wp(C.hip))); }
      M.updateMatrixWorld(true);
      // memegang benda (senapan, tongkat, …): badan atas & lengan dari lapisan sikap engine, lalu IK supaya tangan tepat di genggaman; kepala ikut arah bidik engine
      const pg = C.__pegang && C.__pegang(); if (pg) { if (c) salin(qR, qM, ATAS); C.arms.forEach((A, i) => ikLengan(A, i, qR, qM)); M.updateMatrixWorld(true); } else if (c) C.head.rotation.set(0, 0, 0);
      // penapak (tanah datar setinggi akar tokoh)
      const g0 = wp(C.root).y, sk = M.matrixWorld.getMaxScaleOnAxis(), SOL = 29.6 * sk, N = new THREE.Vector3(0, 1, 0);
      for (const s of ['Left', 'Right']) for (const t of [s + 'Foot', s + 'ToeBase']) { const bn = B[t], qw = wq(bn), up = new THREE.Vector3(0, 1, 0).applyQuaternion(qw.clone().multiply(qM.clone().multiply(rest[t].w).invert()));
        const ank = wp(B[s + 'Foot']), ball = wp(B[s + 'ToeBase']), h = (t.endsWith('Foot') ? Math.min(ank.y - SOL, ball.y) : ball.y) - g0, w = 1 - Math.min(1, Math.max(0, h / (40 * sk))); if (w <= 0) continue;
        const qn = q().slerp(q().setFromUnitVectors(up.normalize(), N), w).multiply(qw); bn.quaternion.copy(wq(bn.parent).invert().multiply(qn)); bn.updateMatrixWorld(true); }
      M.updateMatrixWorld(true); let mn = 1e9; for (const o of bot) { o.skeleton.update(); const P = o.geometry.attributes.position; for (let k = 0; k < P.count; k += 3) { o.getVertexPosition(k, tv); o.localToWorld(tv); mn = Math.min(mn, tv.y - g0); } }
      if (mn < 0) { const hp = wp(B.Hips); hp.y -= mn; B.Hips.position.copy(B.Hips.parent.worldToLocal(hp)); M.updateMatrixWorld(true); }
      for (const g of pegangan) { g.h.updateWorldMatrix(true, false); const m = new THREE.Matrix4().multiplyMatrices(g.h.matrixWorld, g.rel); if (g.obj.parent) { g.obj.parent.updateWorldMatrix(true, false); m.premultiply(new THREE.Matrix4().copy(g.obj.parent.matrixWorld).invert()); }
        m.decompose(g.obj.position, g.obj.quaternion, g.obj.scale); g.obj.updateMatrixWorld(true); } };
    const pose0 = C.pose; C.pose = function (m) { const r = pose0.call(this, m); try { upd(); } catch (e) { if (!C.__badanErr) { C.__badanErr = 1; console.warn('badanGLB', e); } } return r; };
    C.__badan = { M, B, upd };
    return C.__badan;
  }
  root.YTChars3D = { make, tracker, clip, kakiGLB, badanGLB };
})(typeof window !== 'undefined' ? window : globalThis);
