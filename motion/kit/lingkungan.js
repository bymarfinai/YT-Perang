/* ============ [kit] LINGKUNGAN P7 (seri Opa Jenderal) ============
   Adegan lingkungan prosedural: medan (warna vertex + tekstur butir), vegetasi instanced berdetail hitung, air/es, api/asap, langit khusus.
   Semua di dalam satu blok → hanya `LING` yang keluar (tidak bentrok dengan global episode). Butuh dari template: THREE, C, kanvasTex, PALET.
   LING.hutan() · LING.laut() · LING.ladang() · LING.gurun() · LING.danau() · LING.strato() · LING.pelabuhan()  → {grup, pal, h(x,z), …}
   Bangunan keras = Forma (tools/forma/kit-lingkungan.mjs: kincir-angin, rumah-ladang, menara-kontrol, hangar, dermaga-kayu) ditaruh episode/uji.
   Lampu (sorot, api) ada DI DALAM grup → ikut tersembunyi bila grup tak tampil. */
const LING = (() => {
  const TAU = Math.PI * 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), ATAS = V(0, 1, 0), DS = THREE.DoubleSide, M4L = () => new THREE.Matrix4();
  const acak = s => { let a = (s * 2654435761) >>> 0 || 1; return () => { a ^= a << 13; a >>>= 0; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; }; };
  const hs = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
  const nz = (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), a = f(x - X), b = f(y - Y), c = f(z - Z), h = (i, j, k) => hs(X + i, Y + j, Z + k), l = (p, q, t) => p + (q - p) * t;
    return l(l(l(h(0, 0, 0), h(1, 0, 0), a), l(h(0, 1, 0), h(1, 1, 0), a), b), l(l(h(0, 0, 1), h(1, 0, 1), a), l(h(0, 1, 1), h(1, 1, 1), a), b), c); };
  const fbm = (x, z, o = 4, y = 0) => { let s = 0, a = .5, f = 1, t = 0; for (let i = 0; i < o; i++) { s += a * nz(x * f, y * f, z * f); t += a; f *= 2.03; a *= .5; } return s / t; };
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
  const K = h => C(h), campur = (a, b, t) => a.clone().lerp(b, Math.min(1, Math.max(0, t)));
  const ENV = () => typeof envLangit !== 'undefined' ? envLangit : null, BULAT = typeof titikLembut !== 'undefined' ? titikLembut : null;

  /* ---------- alat geometri ---------- */
  function rakit(daftar) { let n = 0; const bag = daftar.map(([g, m4, w]) => { g = g.index ? g.toNonIndexed() : g.clone(); if (m4) g.applyMatrix4(m4); if (!g.attributes.normal) g.computeVertexNormals(); n += g.attributes.position.count; return [g, typeof w === 'string' ? K(w) : (w || K('#ffffff'))]; });
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), Kc = new Float32Array(n * 3); let o = 0;
    bag.forEach(([g, c]) => { const k = g.attributes.position.count, col = g.attributes.color; P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3);
      for (let i = 0; i < k; i++) { const j = (o + i) * 3; Kc[j] = c.r * (col ? col.getX(i) : 1); Kc[j + 1] = c.g * (col ? col.getY(i) : 1); Kc[j + 2] = c.b * (col ? col.getZ(i) : 1); } o += k; });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(Kc, 3)); g.computeBoundingSphere(); return g; }
  // silinder dari a ke b (jari-jari r0 di a, r1 di b)
  const ruas = (a, b, r0, r1, seg = 8, w = '#ffffff') => { const d = b.clone().sub(a), L = d.length(); return [new THREE.CylinderGeometry(r1, r0, L, seg, 1, true), M4L().compose(a.clone().add(b).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(ATAS, d.normalize()), V(1, 1, 1)), w]; };
  const taruh = (g, p, s = [1, 1, 1], ry = 0, w = '#ffffff') => [g, M4L().compose(p, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V(...s)), w];
  // gumpalan daun ber-noise (warna vertex: atas terang, cekung gelap)
  function gumpal(seg = 14, amp = .3, frek = 2.2, off = 0) { const g = new THREE.SphereGeometry(1, seg, Math.max(6, Math.round(seg * .7))), p = g.attributes.position, Kc = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = nz(x * frek + off, y * frek + off * 1.7, z * frek - off) * .65 + nz(x * frek * 2.3 + 9, y * frek * 2.3, z * frek * 2.3 - off) * .35, e = 1 + amp * (d - .5) * 2;
      p.setXYZ(i, x * e, y * e, z * e); const k = .42 + .62 * (.55 * (.5 + .5 * y) + .45 * sm(1 - amp, 1 + amp, e)); Kc.set([k, k, k * .96], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(Kc, 3)); g.computeVertexNormals(); return g; }
  // penumpuk segitiga: pita daun di sepanjang tulang (titik[]) dengan lebar(u) dan arah muka kira-kira `nrm`
  function Tumpuk() { const P = [], Kc = []; let cc = K('#ffffff');
    const tri = (a, b, c, ka, kb, kc) => { P.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); Kc.push(cc.r * ka, cc.g * ka, cc.b * ka, cc.r * kb, cc.g * kb, cc.b * kb, cc.r * kc, cc.g * kc, cc.b * kc); };
    return { warna(c) { cc = typeof c === 'string' ? K(c) : c; return this; }, tri,
      pita(tt, lebar, nrm, k0 = .7, k1 = 1) { const n = tt.length, Lf = [], Rt = [];
        for (let i = 0; i < n; i++) { const a = tt[Math.max(0, i - 1)], b = tt[Math.min(n - 1, i + 1)], t = b.clone().sub(a).normalize(), s = t.clone().cross(nrm).normalize().multiplyScalar(lebar(i / (n - 1)) / 2); Lf.push(tt[i].clone().sub(s)); Rt.push(tt[i].clone().add(s)); }
        for (let i = 0; i < n - 1; i++) { const ka = k0 + (k1 - k0) * i / (n - 1), kb = k0 + (k1 - k0) * (i + 1) / (n - 1); tri(Lf[i], Rt[i], Lf[i + 1], ka, ka, kb); tri(Rt[i], Rt[i + 1], Lf[i + 1], ka, kb, kb); } },
      geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Kc, 3)); g.computeVertexNormals(); return g; } }; }
  const lengkung = (p0, dir, L, naik, turun, n = 10) => Array.from({length: n}, (_, i) => { const u = i / (n - 1); return p0.clone().addScaledVector(dir, L * u).addScaledVector(ATAS, L * (naik * u - turun * u * u)); });
  /* ---------- medan & sebaran ---------- */
  const texButir = (ulang, gelap = .3, seed = 7) => kanvasTex(512, 512, (x, w, h) => { const r = acak(seed); x.fillStyle = '#f0f0f0'; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 12000; k++) { const v = 255 - (r() * gelap * 255 | 0), s = 1 + r() * 5; x.fillStyle = `rgba(${v},${v},${v},.55)`; x.fillRect(r() * w, r() * h, s, s * (.5 + r())); } }, ulang);
  function medan({w, d, nx, nzz, h, warna, x0 = 0, z0 = 0, kasar = .95, ulang, bayang = true, tex}) {
    const g = new THREE.PlaneGeometry(w, d, nx, nzz); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + x0, z = p.getZ(i) + z0; p.setXYZ(i, x, h(x, z), z); }
    g.computeVertexNormals(); const n = g.attributes.normal, Kc = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const c = warna(p.getX(i), p.getY(i), p.getZ(i), n.getY(i)); Kc[i * 3] = c.r; Kc[i * 3 + 1] = c.g; Kc[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(Kc, 3));
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({vertexColors: true, roughness: kasar, map: tex || texButir(ulang || [w / 10, d / 10])})); m.receiveShadow = true; m.castShadow = bayang; return m; }
  function sebar(geo, mat, daftar, par, bayang = true) { if (!daftar.length) return null; const im = new THREE.InstancedMesh(geo, mat, daftar.length), o = new THREE.Object3D();
    daftar.forEach((d, i) => { const [x, y, z, ry = 0, s = 1, sy = s, rx = 0, rz = 0] = d; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(s, sy, s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.castShadow = bayang; im.receiveShadow = true; im.frustumCulled = false; par.add(im); return im; }
  // ambil n titik (x,z) acak di persegi ±R yang lolos syarat `ok`
  const tabur = (n, R, seed, ok, maks = 30) => { const r = acak(seed), out = []; for (let k = 0; k < n * maks && out.length < n; k++) { const x = (r() * 2 - 1) * R, z = (r() * 2 - 1) * R; if (ok(x, z, r)) out.push([x, z, r()]); } return out; };
  const mV = (o = {}) => new THREE.MeshStandardMaterial(Object.assign({vertexColors: true, roughness: .85}, o));
  const mAir = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: K(c), roughness: .2, metalness: 0, envMap: ENV(), envMapIntensity: 1}, o));
  const kabutTitik = (n, kotak, ukuran, warna, opas, seed, par) => { const r = acak(seed), P = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) P.set([kotak[0] + r() * (kotak[1] - kotak[0]), kotak[2] + r() * (kotak[3] - kotak[2]), kotak[4] + r() * (kotak[5] - kotak[4])], i * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    const pt = new THREE.Points(g, new THREE.PointsMaterial({size: ukuran, color: K(warna), map: BULAT, transparent: true, opacity: opas, depthWrite: false})); pt.frustumCulled = false; par.add(pt); return pt; };

  /* ---------- palet langit/cahaya per lingkungan (ditambahkan ke PALET episode) ---------- */
  Object.assign(PALET, {
    rimba: {zen: '#3A5A72', mid: '#9FB4B0', hor: '#DFE0C8', sun: '#FFE6B8', kb: '#93A79C', ks: '#E4DCBC', arah: [-.4, .55, -.73], sI: 2.8, isi: .5, hem: .55, kd: .009, kh: 16},
    dalam: {zen: '#0E3046', mid: '#082034', hor: '#041420', sun: '#6A9AB8', kb: '#05141F', ks: '#0B2636', arah: [.1, 1, .05], sI: .3, isi: .04, hem: .14, kd: .035, kh: 1000},
    gandum: {zen: '#2C5C94', mid: '#8FB2D0', hor: '#E6DCC0', sun: '#FFF0CC', kb: '#C4C2B0', ks: '#F0E4C4', arah: [-.45, .62, -.64], sI: 3.0, isi: .55, hem: .5, kd: .0016, kh: 40},
    gurun: {zen: '#1C2240', mid: '#5A4A6A', hor: '#E88A4A', sun: '#FF9A50', kb: '#6A5058', ks: '#D08050', arah: [.6, .1, -.79], sI: 2.2, isi: .3, hem: .3, kd: .0035, kh: 30},
    salju: {zen: '#2E5078', mid: '#90A8C0', hor: '#D4DAE0', sun: '#FFF0DC', kb: '#A4B4C4', ks: '#EEE8DC', arah: [-.5, .35, -.79], sI: 2.4, isi: .5, hem: .5, kd: .00035, kh: 160},
    pelabuhan: {zen: '#4A6A8A', mid: '#A8B8C4', hor: '#DCD8CC', sun: '#FFE8C8', kb: '#A8B4BC', ks: '#E8DCC4', arah: [-.5, .45, -.74], sI: 2.6, isi: .6, hem: .55, kd: .0012, kh: 30},
    strato: {zen: '#02040C', mid: '#0A1636', hor: '#F08A4A', sun: '#FFB070', kb: '#E09060', ks: '#FFC890', arah: [.2, .03, -.98], sI: 2.4, isi: .22, hem: .18, kd: 0, kh: 100}});

  /* ---------- tumbuhan berdetail (geometri sekali, dipakai ulang lewat instancing) ---------- */
  // pohon tropis raksasa: batang 24–32 m, 5 sirip banir, 5 cabang + tajuk payung (6 gumpal), 3 liana menjuntai
  function pohonBanir(seed) { const r = acak(seed), L = [], Ht = 24 + r() * 8, daun = ['#2E4A26', '#3A5A2A', '#34502E'][seed % 3];
    L.push(ruas(V(), V(0, Ht, 0), .8, .38, 12, '#7A6E5C'));
    for (let k = 0; k < 5; k++) { const a = k * TAU / 5 + r() * .5, sh = new THREE.Shape(), lx = 2 + r() * 1.2, ly = 3.8 + r() * 2;
      sh.moveTo(0, 0); sh.lineTo(lx, 0); sh.quadraticCurveTo(lx * .18, ly * .18, 0, ly); sh.lineTo(0, 0);
      const g = new THREE.ExtrudeGeometry(sh, {depth: .2, bevelEnabled: false, curveSegments: 6}); g.translate(0, 0, -.1); L.push([g, M4L().makeRotationY(a), '#6E6250']); }
    const ujung = [];
    for (let k = 0; k < 5; k++) { const a = k * TAU / 5 + r(), y0 = Ht * (.74 + r() * .16), e = V(Math.cos(a) * (4 + r() * 3), y0 + 3 + r() * 3, Math.sin(a) * (4 + r() * 3)); L.push(ruas(V(0, y0, 0), e, .3, .12, 6, '#6A5E4E')); ujung.push(e); }
    ujung.forEach((e, k) => { const s = 3.2 + r() * 1.6; L.push(taruh(gumpal(14, .34, 2.2, seed + k), e.clone().add(V(0, .9, 0)), [s * 1.25, s * .8, s * 1.25], 0, daun));
      L.push(taruh(gumpal(12, .34, 2.4, seed + k + 20), e.clone().lerp(V(0, Ht, 0), .5).add(V(0, 1.6, 0)), [s, s * .75, s], 0, daun)); });
    L.push(taruh(gumpal(16, .3, 2, seed + 9), V(0, Ht + 1.6, 0), [5.2, 3.2, 5.2], 0, daun));
    ujung.slice(0, 3).forEach((e, k) => { const c = new THREE.CatmullRomCurve3([e.clone().multiplyScalar(.85), e.clone().multiplyScalar(.8).setY(e.y * .55), V(e.x * .9 + r() - .5, 0, e.z * .9 + r() - .5)]); L.push([new THREE.TubeGeometry(c, 24, .05, 5), null, '#4A4632']); });
    return rakit(L); }
  function pohonTengah(seed) { const r = acak(seed), L = [], Ht = 9 + r() * 5, daun = ['#3E5E2E', '#456A30', '#365428'][seed % 3];
    L.push(ruas(V(), V(r() - .5, Ht, r() - .5), .32, .2, 8, '#6E624E'));
    for (let k = 0; k < 6; k++) { const a = k * 1.7 + r(), d = k ? 1.6 + r() : 0, s = 2.0 + r() * 1.1; L.push(taruh(gumpal(12, .34, 2.3, seed * 3 + k), V(Math.cos(a) * d, Ht + (k ? -1.4 + r() * 2.2 : .6), Math.sin(a) * d), [s, s * .85, s], 0, daun)); }
    return rakit(L); }
  // palem: batang 8–12 m bercincin (±24 cincin tiap 0,42 m), 14 pelepah × 26 pasang anak daun
  function palem(seed) { const r = acak(seed), Ht = 8 + r() * 4, lean = V(r() - .5, 0, r() - .5).multiplyScalar(.3);
    const g = new THREE.CylinderGeometry(1, 1, Ht, 9, 140, true); g.translate(0, Ht / 2, 0); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), u = y / Ht, rr = (.21 - .06 * u) * (1 + .13 * Math.pow(.5 + .5 * Math.cos(y * TAU / .42), 10)); p.setXYZ(i, p.getX(i) * rr + lean.x * u * u * Ht, y, p.getZ(i) * rr + lean.z * u * u * Ht); }
    g.computeVertexNormals(); const T = V(lean.x * Ht, Ht, lean.z * Ht), D = Tumpuk().warna('#4C6C2C');
    for (let k = 0; k < 14; k++) { const a = k * 2.399 + r() * .3, dir = V(Math.cos(a), 0, Math.sin(a)), naik = [.7, .45, .2][k % 3], L = 3.2 + r() * .7, tt = lengkung(T, dir, L, naik, .75, 12);
      D.pita(tt, () => .05, ATAS, .55, .8);
      for (let j = 1; j <= 26; j++) { const u = .1 + .88 * j / 26, i0 = Math.min(10, Math.floor(u * 11)), b = tt[i0].clone().lerp(tt[i0 + 1], u * 11 - i0), tg = tt[i0 + 1].clone().sub(tt[i0]).normalize(), sd = tg.clone().cross(ATAS).normalize(), len = .2 + .62 * Math.pow(Math.sin(Math.PI * u), .6);
        [-1, 1].forEach(s => { const dd = sd.clone().multiplyScalar(s * .85).addScaledVector(tg, .45).addScaledVector(ATAS, -.25).normalize();
          D.pita([b, b.clone().addScaledVector(dd, len * .5).addScaledVector(ATAS, -.03), b.clone().addScaledVector(dd, len).addScaledVector(ATAS, -.16)], v => .075 * Math.sin(Math.PI * (.2 + .8 * v)) + .01, ATAS, .62, 1.0); }); } }
    return rakit([[g, null, '#7A6A54'], [D.geo(), null, '#ffffff']]); }
  // rumpun bambu: 16 batang × ±26 ruas (cincin buku tiap 0,42 m), daun lanset di 10 buku teratas
  function bambu(seed) { const r = acak(seed), L = [], D = Tumpuk().warna('#4E6E2E');
    for (let c = 0; c < 16; c++) { const a0 = r() * TAU, b0 = V(Math.cos(a0) * r() * .9, 0, Math.sin(a0) * r() * .9), dir = V(Math.cos(a0), 0, Math.sin(a0)), H = 9 + r() * 5, lean = .25 + r() * .35, n = Math.round(H / .42);
      const pt = i => { const y = i / n * H, u = y / H; return b0.clone().addScaledVector(dir, lean * u * u * H).setY(y * (1 - .12 * u * u * lean)); };
      for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1), rr = .055 * (1 - .45 * i / n); L.push(ruas(a, b, rr, rr * .97, 7, i % 2 ? '#6E7E3C' : '#687838')); L.push(ruas(b.clone().addScaledVector(b.clone().sub(a).normalize(), -.02), b.clone().addScaledVector(b.clone().sub(a).normalize(), .02), rr * 1.28, rr * 1.28, 7, '#4E5A2C'));
        if (i > n - 11) for (let k = 0; k < 5; k++) { const aa = r() * TAU, dd = V(Math.cos(aa), -.35 - r() * .3, Math.sin(aa)).normalize(), l = .22 + r() * .12; D.pita([b, b.clone().addScaledVector(dd, l * .5).addScaledVector(ATAS, .02), b.clone().addScaledVector(dd, l)], v => .045 * Math.sin(Math.PI * (.15 + .85 * v)), ATAS, .65, 1); } } }
    L.push([D.geo(), null, '#ffffff']); return rakit(L); }
  // pisang: batang semu 2,6 m + 8 daun dayung (tulang daun terang)
  function pisang(seed) { const r = acak(seed), L = [ruas(V(), V(0, 2.6, 0), .17, .11, 10, '#6A7044')], D = Tumpuk(), T = V(0, 2.5, 0);
    for (let k = 0; k < 8; k++) { const a = k * 2.2 + r() * .4, dir = V(Math.cos(a), 0, Math.sin(a)), tt = lengkung(T.clone().addScaledVector(ATAS, k * .04), dir, 2.0 + r() * .5, 1.1 - k % 2 * .3, 1.2, 12);
      D.warna('#4E7A30').pita(tt, u => .62 * Math.pow(Math.sin(Math.PI * (.04 + .96 * u)), .55), ATAS, .62, 1); D.warna('#9AA86A').pita(tt.map(q => q.clone().addScaledVector(ATAS, .012)), () => .035, ATAS, 1, 1); }
    L.push([D.geo(), null, '#ffffff']); return rakit(L); }
  // pakis: roset 10 pelepah × 14 pasang anak daun
  function pakis(seed) { const r = acak(seed), D = Tumpuk().warna('#4A6A2A');
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + r() * .3, dir = V(Math.cos(a), 0, Math.sin(a)), tt = lengkung(V(), dir, 1.0 + r() * .3, 1.0, 1.0, 9);
      D.pita(tt, () => .02, ATAS, .5, .7);
      for (let j = 1; j <= 14; j++) { const u = j / 15, i0 = Math.min(7, Math.floor(u * 8)), b = tt[i0].clone().lerp(tt[i0 + 1], u * 8 - i0), tg = tt[i0 + 1].clone().sub(tt[i0]).normalize(), sd = tg.clone().cross(ATAS).normalize(), len = .25 * Math.sin(Math.PI * (.1 + .9 * u)) + .03;
        [-1, 1].forEach(s => D.pita([b, b.clone().addScaledVector(sd, s * len).addScaledVector(tg, len * .3)], () => .045, ATAS, .6, .95)); } }
    return D.geo(); }

  /* ================= HUTAN RIMBA (004) ================= */
  function hutan() { const G = new THREE.Group(), r = acak(404);
    const sx = z => 16 * Math.sin(z / 46) + 7 * Math.sin(z / 17 + 1), jarak = (x, z) => Math.abs(x - sx(z));
    const h = (x, z) => { const bukit = 4 + 16 * fbm(x / 110 + 3, z / 110) + 3 * fbm(x / 25, z / 25); return -2.4 + (bukit + 2.4) * sm(5, 34, jarak(x, z)); };
    const cLumpur = K('#4A3E2C'), cSerasah = K('#3E3424'), cLumut = K('#3A4424'), cTebing = K('#5A4A34');
    G.add(medan({w: 420, d: 420, nx: 210, nzz: 210, h, warna: (x, y, z, ny) => { let c = campur(cSerasah, cLumut, fbm(x / 9, z / 9) * 1.4 - .2); c = campur(c, cTebing, (1 - ny) * 3); return campur(cLumpur, c, sm(4, 12, jarak(x, z))); }}));
    const air = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), mAir('#1E2A22', {roughness: .38, envMapIntensity: .5})); air.rotation.x = -Math.PI / 2; air.position.y = -1.1; air.receiveShadow = true; G.add(air);
    // panggung contoh (bidikan dekat): satu kelompok tertata di P
    const P = V(-34, 0, 16); P.y = h(P.x, P.z);
    const jauh = (x, z, d) => Math.hypot(x - P.x, z - P.z) > d, mD = mV({side: DS, roughness: .8}), mB = mV({roughness: .9});
    const GB = [0, 1, 2].map(k => pohonBanir(41 + k)), GT = [0, 1, 2].map(k => pohonTengah(51 + k)), GP = [0, 1].map(k => palem(61 + k)), GBb = bambu(71), GPs = pisang(81), GPk = pakis(91);
    const di = (x, z, extra = []) => [x, h(x, z) - .2, z, ...extra];
    const banir = tabur(170, 200, 1, (x, z) => jarak(x, z) > 14 && jauh(x, z, 14)), tengah = tabur(950, 205, 2, (x, z) => jarak(x, z) > 9 && jauh(x, z, 8)), plm = tabur(150, 190, 3, (x, z) => jarak(x, z) > 7 && jauh(x, z, 10)),
      bmb = tabur(26, 190, 4, (x, z) => jarak(x, z) > 7 && jarak(x, z) < 28 && jauh(x, z, 12)), psg = tabur(200, 180, 5, (x, z) => jarak(x, z) > 6 && jauh(x, z, 7)), pks = tabur(1400, 180, 6, (x, z) => jarak(x, z) > 5);
    [0, 1, 2].forEach(k => sebar(GB[k], mB, banir.filter((_, i) => i % 3 === k).map(([x, z, q]) => di(x, z, [q * TAU, .85 + q * .3])), G));
    sebar(GB[0], mB, [di(P.x, P.z, [.6, 1])], G);
    [0, 1, 2].forEach(k => sebar(GT[k], mB, tengah.filter((_, i) => i % 3 === k).map(([x, z, q]) => di(x, z, [q * TAU, .8 + q * .5])), G));
    [0, 1].forEach(k => sebar(GP[k], mD, plm.filter((_, i) => i % 2 === k).map(([x, z, q]) => di(x, z, [q * TAU, .85 + q * .3])).concat(k ? [] : [di(P.x + 7, P.z + 4, [1, 1]), di(P.x - 6, P.z + 7, [2.5, .9])]), G));
    sebar(GBb, mD, bmb.map(([x, z, q]) => di(x, z, [q * TAU, .9 + q * .3])).concat([di(P.x + 9, P.z - 5, [0, 1])]), G);
    sebar(GPs, mD, psg.map(([x, z, q]) => di(x, z, [q * TAU, .8 + q * .4])).concat([di(P.x + 3.5, P.z + 3, [.4, 1]), di(P.x - 3.8, P.z + 1.5, [2, .9]), di(P.x + .5, P.z - 4.5, [4, 1.1])]), G);
    sebar(new THREE.BufferGeometry().copy(GPk), mD, pks.map(([x, z, q]) => di(x, z, [q * TAU, .7 + q * .6])).concat(Array.from({length: 9}, (_, i) => di(P.x + Math.cos(i * .7) * (2.2 + i * .35), P.z + Math.sin(i * .7) * (2.2 + i * .35), [i, .9 + (i % 3) * .2]))), G);
    // semak bawah (3 gumpal) mengisi lantai hutan
    const smk = rakit([0, 1, 2].map(k => taruh(gumpal(10, .38, 2.4, k + 5), V((k - 1) * .9, .7, (k % 2) * .5), [1.1, .9, 1.1], 0, ['#2E4626', '#3A5228', '#34482A'][k])));
    sebar(smk, mB, tabur(700, 190, 7, (x, z) => jarak(x, z) > 6 && jauh(x, z, 5)).map(([x, z, q]) => di(x, z, [q * TAU, .8 + q * .9])), G);
    // kabut lembah di atas sungai
    if (BULAT) for (let k = 0; k < 26; k++) { const z = -180 + k * 14 + r() * 6, s = new THREE.Sprite(new THREE.SpriteMaterial({map: BULAT, color: K('#A8B4AA'), transparent: true, opacity: .1, depthWrite: false})); s.position.set(sx(z), 2 + r() * 4, z); s.scale.set(46 + r() * 20, 9 + r() * 4, 1); G.add(s); }
    return {grup: G, pal: 'rimba', h, contoh: P, sungai: sx}; }

  /* ================= DASAR LAUT DALAM (005) ================= */
  function laut() { const G = new THREE.Group(), r = acak(505);
    const gundukan = (x, z) => 1.4 * Math.exp(-Math.pow((Math.abs(x) - 7.5) / 3.5, 2) - Math.pow(z / 50, 4));
    const riak = (x, z) => .13 * Math.sin(x * 1.15 + 1.6 * Math.sin(z * .13)) * sm(.35, .7, fbm(x / 15 + 9, z / 15));
    const h = (x, z) => 1.8 * fbm(x / 45, z / 45) - .9 + riak(x, z) + gundukan(x, z);
    const cA = K('#4E4A40'), cB = K('#3A3730'), cC = K('#625C4C');
    G.add(medan({w: 260, d: 260, nx: 260, nzz: 260, h, warna: (x, y, z) => campur(campur(cB, cA, .5 + riak(x, z) * 4), cC, fbm(x / 20 + 4, z / 20) * 1.6 - .6)}));
    const mBatu = mV({roughness: .95});
    sebar(rakit([[gumpal(12, .45, 1.6, 3), null, '#3C3A34']]), mBatu, tabur(50, 120, 11, (x, z) => Math.abs(x) > 12 || Math.abs(z) > 60).map(([x, z, q]) => [x, h(x, z) - .3 * q, z, q * TAU, .4 + q * q * 2.4, (.4 + q * q * 2.4) * .55]), G);
    // bintil mangan (±2.500) — butir hitam setengah terbenam
    sebar(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({color: K('#24201C'), roughness: .55}), tabur(2500, 90, 12, () => true).map(([x, z, q]) => [x, h(x, z) - .02, z, q * TAU, .05 + q * .1, (.05 + q * .1) * .6]), G, false);
    // spons kaca (vas berkaki) + teripang
    const spons = rakit([[new THREE.LatheGeometry([[.015, 0], [.03, .3], [.06, .42], [.13, .7], [.17, 1.0], [.16, 1.03], [.12, .72]].map(([a, b]) => new THREE.Vector2(a, b)), 14), null, '#B8B0A0']]);
    sebar(spons, mV({side: DS, roughness: .7}), tabur(36, 80, 13, (x, z) => Math.abs(x) > 10).map(([x, z, q]) => [x, h(x, z), z, q * TAU, .6 + q * .8]), G);
    sebar(rakit([[new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(.05, .2, 4, 8) : new THREE.CylinderGeometry(.05, .05, .3, 8), M4L().makeRotationZ(Math.PI / 2), '#8A6A5A']]), mV({roughness: .6}), tabur(40, 70, 14, () => true).map(([x, z, q]) => [x, h(x, z) + .04, z, q * TAU, .8 + q * .6]), G, false);
    // puing pelat lambung + pipa di sekitar bangkai
    const mPuing = new THREE.MeshStandardMaterial({color: K('#2E302E'), roughness: .7, metalness: .45, envMap: ENV()});
    sebar(new THREE.BoxGeometry(1, .05, 1), mPuing, tabur(26, 30, 15, (x, z) => Math.abs(x) > 6).map(([x, z, q]) => [x, h(x, z) + .05, z, q * TAU, .6 + q * 2.4, 1, (q - .5) * .5, (q - .3) * .4]), G);
    sebar(new THREE.CylinderGeometry(.12, .12, 1, 10), mPuing, tabur(10, 28, 16, (x, z) => Math.abs(x) > 6).map(([x, z, q]) => [x, h(x, z) + .12, z, q * TAU, 1, 2 + q * 4, Math.PI / 2, 0]), G);
    kabutTitik(5000, [-60, 60, 0, 30, -60, 60], .07, '#D8E4E8', .55, 17, G);   // salju laut
    // 2 lampu sorot dari kendaraan penangkap + kerucut sinar
    const sinarM = new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: DS, uniforms: {uC: {value: K('#9AB8D0').multiplyScalar(.16)}},
      vertexShader: 'varying float vU;varying vec3 vN,vV;void main(){vU=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform vec3 uC;varying float vU;varying vec3 vN,vV;void main(){float e=pow(abs(dot(vN,vV)),1.6);gl_FragColor=vec4(uC*e*pow(vU,1.8),1.);}'});
    const lampu = [[V(-13, 17, -24), V(0, 1, -2)], [V(11, 19, -27), V(2, 1, 12)], [V(-2, 22, -30), V(-1, 2, 28)]].map(([p, t], k) => {
      const L = new THREE.SpotLight(K('#E4EEFF'), 3.2, 110, .36, .6, 1.1); L.position.copy(p); L.target.position.copy(t); G.add(L, L.target);
      const d = t.clone().sub(p), Lb = d.length() * 1.15, cg = new THREE.ConeGeometry(Math.tan(.33) * Lb, Lb, 32, 1, true); cg.translate(0, -Lb / 2, 0);
      const s = new THREE.Mesh(cg, sinarM); s.position.copy(p); s.quaternion.setFromUnitVectors(V(0, -1, 0), d.normalize()); s.renderOrder = 5; G.add(s);
      const kp = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshStandardMaterial({color: K('#FFFFFF'), emissive: K('#E8F0FF'), emissiveIntensity: 4})); kp.position.copy(p); G.add(kp); return L; });
    return {grup: G, pal: 'dalam', h, lampu}; }

  /* ================= LADANG GANDUM (006, Australia Barat 1932) ================= */
  function ladang() { const G = new THREE.Group(), r = acak(606);
    const h = (x, z) => 3.5 * fbm(x / 160, z / 160) + .8 * fbm(x / 30 + 5, z / 30) - 2.2;
    const jx = z => 30 + 6 * Math.sin(z / 40), JALAN = (x, z) => Math.abs(x - jx(z)), PAGAR_Z = -24, HAL = V(78, 0, 46);
    const halaman = (x, z) => Math.hypot(x - HAL.x, z - HAL.z) < 34, diLadang = (x, z) => z > PAGAR_Z + 1.5 && JALAN(x, z) > 3.4 && !halaman(x, z);
    const cGandum = K('#A88E50'), cTanah = K('#8A6A48'), cRumput = K('#8E8456'), cHal = K('#7E6446');
    G.add(medan({w: 900, d: 900, nx: 225, nzz: 225, h, warna: (x, y, z) => { if (JALAN(x, z) < 3.2) return campur(cTanah, cHal, Math.abs(JALAN(x, z) - 1.4) < .5 ? .7 : 0); if (halaman(x, z)) return campur(cHal, cRumput, fbm(x / 6, z / 6)); return z < PAGAR_Z ? campur(cRumput, cTanah, fbm(x / 14, z / 14) * .8) : campur(cGandum, cRumput, fbm(x / 22, z / 22) * .5); }}));
    // gandum dekat: batang + bulir 2 × 8 butir + janggut (±13.000 batang di lingkar 9 m sekitar F)
    const F = V(0, 0, 12), T = Tumpuk(), cB = K('#B09658'), cBu = K('#C8A860'), cJ = K('#D8C490');
    T.warna(cB).pita([V(0, 0, 0), V(.01, .45, 0), V(.025, .86, 0)], () => .006, V(0, 0, 1), .55, 1); T.pita([V(0, 0, 0), V(.01, .45, 0), V(.025, .86, 0)], () => .006, V(1, 0, 0), .55, 1);
    for (let i = 0; i < 8; i++) { const y = .87 + i * .017, w = .009 * (1 - i / 11); [-1, 1].forEach(s => { const c = V(.026 + s * .006, y, 0); T.warna(cBu); T.tri(c.clone().add(V(0, -.009, 0)), c.clone().add(V(s * w, 0, .004)), c.clone().add(V(0, .011, 0)), .7, 1, 1); T.tri(c.clone().add(V(0, -.009, 0)), c.clone().add(V(0, .011, 0)), c.clone().add(V(s * w, 0, -.004)), .7, 1, .85);
      T.warna(cJ).tri(c.clone().add(V(0, .008, 0)), c.clone().add(V(.0015, .008, 0)), c.clone().add(V(s * .012, .06, 0)), .9, .9, 1.1); }); }
    const gG = T.geo(), mG = mV({side: DS, roughness: .8});
    const dekat = []; for (let x = -9; x <= 9; x += .15) for (let z = -9; z <= 9; z += .15) { const q = hs(x * 7, 0, z * 7); if (Math.hypot(x, z) > 9 || !diLadang(F.x + x, F.z + z)) continue; const px = F.x + x + (q - .5) * .12, pz = F.z + z + (hs(z, 3, x) - .5) * .12; dekat.push([px, h(px, pz), pz, q * TAU, .85 + q * .3, .85 + q * .3, (q - .5) * .25, (hs(x, z, 1) - .5) * .25]); }
    sebar(gG, mG, dekat, G);
    // gandum jauh: kartu silang bertekstur (normal ke atas → terang rata)
    // warna (kanvas penuh) + alfa (kanvas topeng) digabung jadi DataTexture → tepi kartu tidak menghitam
    const texG = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), q = acak(66), cm = document.createElement('canvas'); cm.width = cm.height = 256; const xm = cm.getContext('2d');
      x.fillStyle = '#B09660'; x.fillRect(0, 0, 256, 256); xm.fillStyle = '#000'; xm.fillRect(0, 0, 256, 256);
      const gambar = (x, putih) => { const q = acak(66);
      for (let k = 0; k < 40; k++) { const bx = 8 + q() * 240, tinggi = 150 + q() * 90, lean = (q() - .5) * 26, w1 = `rgb(${150 + q() * 40 | 0},${125 + q() * 30 | 0},${70 + q() * 20 | 0})`, w2 = `rgb(${190 + q() * 30 | 0},${160 + q() * 25 | 0},${90 + q() * 20 | 0})`;
        x.strokeStyle = putih || w1; x.lineWidth = 2.4;
        x.beginPath(); x.moveTo(bx, 256); x.quadraticCurveTo(bx + lean * .3, 256 - tinggi * .5, bx + lean, 256 - tinggi); x.stroke(); x.fillStyle = putih || w2;
        x.save(); x.translate(bx + lean, 256 - tinggi); x.rotate(lean / 120); x.beginPath(); x.ellipse(0, -14, 5, 16, 0, 0, TAU); x.fill(); x.strokeStyle = putih || 'rgba(230,210,160,.8)'; x.lineWidth = 1.2; for (let a = 0; a < 6; a++) { x.beginPath(); x.moveTo(0, -20 + a * 4); x.lineTo((a % 2 ? 7 : -7), -40 + a * 3); x.stroke(); } x.restore(); } };
      gambar(x, null); gambar(xm, '#fff');
      const dc = x.getImageData(0, 0, 256, 256).data, dm = xm.getImageData(0, 0, 256, 256).data, D = new Uint8Array(256 * 256 * 4);
      for (let i = 0; i < 256 * 256; i++) { const j = ((255 - (i >> 8)) * 256 + (i & 255)) * 4, o = i * 4; D[o] = dc[j]; D[o + 1] = dc[j + 1]; D[o + 2] = dc[j + 2]; D[o + 3] = dm[j]; }
      const t = new THREE.DataTexture(D, 256, 256, THREE.RGBAFormat); t.encoding = THREE.sRGBEncoding; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })();
    const kg = (() => { const a = new THREE.PlaneGeometry(1.5, 1.1).toNonIndexed(), b = a.clone().rotateY(Math.PI / 2); a.translate(0, .55, 0); b.translate(0, .55, 0); const g = new THREE.BufferGeometry(), gab = k => { const x = a.attributes[k].array, y = b.attributes[k].array, z = new Float32Array(x.length + y.length); z.set(x); z.set(y, x.length); return z; };
      g.setAttribute('position', new THREE.BufferAttribute(gab('position'), 3)); g.setAttribute('uv', new THREE.BufferAttribute(gab('uv'), 2)); const n = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < n.length; i += 3) n[i + 1] = 1; g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); return g; })();
    const kartu = []; for (let rad = 8.5; rad < 230; ) { const ds = .75 + rad * .011, n = Math.floor(TAU * rad / ds); for (let i = 0; i < n; i++) { const a = (i + hs(rad, i, 2)) / n * TAU, x = F.x + Math.cos(a) * rad, z = F.z + Math.sin(a) * rad; if (!diLadang(x, z)) continue; const s = ds / .8 * (.9 + hs(i, rad, 5) * .3); kartu.push([x, h(x, z) - .05, z, hs(i, 1, rad) * TAU, s, .8 + hs(rad, i, 9) * .25]); } rad += ds; }
    const mK = new THREE.MeshStandardMaterial({map: texG, alphaTest: .45, side: DS, roughness: .9, color: K('#E8DCC0')});
    mK.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace(/normal\s*=\s*normal\s*\*\s*faceDirection\s*;/g, '').replace(/\*\s*\(\s*float\(\s*gl_FrontFacing\s*\)\s*\*\s*2\.0\s*-\s*1\.0\s*\)/g, '')); };   // sisi belakang kartu tetap menghadap atas
    sebar(kg, mK, kartu, G, false);
    // pagar kawat: 200 tiang kayu tiap 3 m + 4 utas kawat
    const mKayu = mV({roughness: .95}), tiang = rakit([[new THREE.BoxGeometry(.11, 1.35, .11), M4L().makeTranslation(0, .55, 0), '#6A5A48']]);
    const tp = []; for (let x = -300; x <= 300; x += 3) tp.push([x, h(x, PAGAR_Z), PAGAR_Z, hs(x, 1, 1) * .4, 1, .9 + hs(x, 2, 2) * .2, (hs(x, 3, 3) - .5) * .08, (hs(x, 4, 4) - .5) * .08]);
    sebar(tiang, mKayu, tp, G);
    const mKawat = new THREE.MeshStandardMaterial({color: K('#5A5652'), roughness: .5, metalness: .6});
    [.38, .66, .94, 1.2].forEach(y => { const pts = []; for (let x = -300; x <= 300; x += 3) pts.push(V(x, h(x, PAGAR_Z) + y - .12, PAGAR_Z)); const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, .006, 4), mKawat); m.castShadow = true; G.add(m); });
    // kayu putih (eukaliptus): batang pucat bercabang 3 + tajuk jarang; 2 pohon mati
    const kayuPutih = (seed, mati) => { const q = acak(seed), L = [], kulit = mati ? '#A8A49C' : ['#C8C0B2', '#B4A894'][seed % 2], daun = '#6A7254';
      const b0 = V(), b1 = V(q() - .5, 4.5 + q() * 1.5, q() - .5); L.push(ruas(b0, b1, .42, .3, 9, kulit));
      for (let k = 0; k < 3; k++) { const a = k * 2.1 + q(), m1 = b1.clone().add(V(Math.cos(a) * 2.5, 3 + q() * 2, Math.sin(a) * 2.5)), m2 = m1.clone().add(V(Math.cos(a + .5) * 2, 2.5 + q() * 2, Math.sin(a + .5) * 2)); L.push(ruas(b1, m1, .24, .14, 7, kulit), ruas(m1, m2, .14, .06, 6, kulit));
        if (!mati) [m2, m1.clone().lerp(m2, .4).add(V(Math.cos(a - 1) * 1.5, .5, Math.sin(a - 1) * 1.5))].forEach((e, j) => { const s = 1.5 + q() * 1.1; L.push(taruh(gumpal(12, .42, 2.0, seed * 5 + k * 2 + j), e, [s * 1.2, s * .6, s * 1.2], 0, daun)); }); }
      return rakit(L); };
    const kp = [[HAL.x - 22, HAL.z - 6], [HAL.x + 18, HAL.z + 20], [HAL.x - 8, HAL.z + 28], [HAL.x + 26, HAL.z - 14], [-40, PAGAR_Z - 4], [-110, PAGAR_Z - 3], [90, PAGAR_Z - 5], [150, PAGAR_Z - 2], [-160, 80], [60, 150], [-70, 180], [180, 60]];
    [0, 1, 2].forEach(k => sebar(kayuPutih(31 + k, false), mV({roughness: .85}), kp.filter((_, i) => i % 3 === k).map(([x, z], i) => [x, h(x, z) - .1, z, i * 1.9 + k, .9 + (i % 2) * .25]), G));
    sebar(kayuPutih(39, true), mV({roughness: .9}), [[-25, PAGAR_Z - 9], [120, 110]].map(([x, z]) => [x, h(x, z), z, 1, 1]), G);
    return {grup: G, pal: 'gandum', h, F, halaman: HAL, pagarZ: PAGAR_Z, jalanX: jx}; }

  /* ================= GURUN PANGKALAN TERBAKAR (010, senja) ================= */
  const apiM = new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: DS, uniforms: {uT: {value: 0}},
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float uT;varying vec2 vUv;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
      void main(){vec2 p=vUv;float n=fb(vec2(p.x*4.,p.y*3.-uT*2.2));float w=(1.-p.y)*.42+.04;
       float f=smoothstep(w,w-.22,abs(p.x-.5)+(n-.5)*.32*(.35+p.y));f*=smoothstep(1.,.3,p.y+(n-.5)*.5);f*=smoothstep(0.,.05,p.y);
       vec3 c=mix(vec3(1.,.22,.03),vec3(1.,.66,.2),smoothstep(.2,.8,f));c=mix(c,vec3(1.,.92,.65),smoothstep(.75,1.,f)*(1.-p.y));
       gl_FragColor=vec4(c*f*3.,1.);}`});
  // api: 3 bidang silang × 3 lidah + 36 gumpal asap naik condong angin + lampu titik
  function api(par, x, y, z, s = 1, seed = 1) { const g = new THREE.Group(), q = acak(seed); g.position.set(x, y, z); par.add(g);
    for (let j = 0; j < 3; j++) { const ox = (q() - .5) * 4 * s, oz = (q() - .5) * 3 * s, ww = (3 + q() * 2) * s, hh = (5 + q() * 4) * s;
      for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), apiM); m.position.set(ox, hh / 2 - .2, oz); m.rotation.y = k * Math.PI / 3 + q(); m.renderOrder = 6; g.add(m); } }
    if (BULAT) for (let k = 0; k < 36; k++) { const u = k / 36, sp = new THREE.Sprite(new THREE.SpriteMaterial({map: BULAT, color: campur(K('#1E1A18'), K('#4A4440'), u), transparent: true, opacity: .55 - u * .35, depthWrite: false}));
      sp.position.set((u * 26 + (q() - .5) * 4 * (1 + u)) * s, (6 + u * 46) * s, (q() - .5) * 5 * (1 + u) * s); const sc = (4 + u * 20) * s; sp.scale.set(sc, sc, 1); g.add(sp); }
    const L = new THREE.PointLight(K('#FF8A3A'), 3.2 * s, 70 * s, 1.6); L.position.set(0, 3 * s, 0); g.add(L); return g; }
  function gurun() { const G = new THREE.Group();
    const h = (x, z) => { const r0 = Math.hypot(x, z); let y = (.6 * fbm(x / 60, z / 60) - .3) * sm(150, 420, r0); y += 7 * sm(260, 560, r0) * fbm(x / 120 + 4, z / 120);
      const m = fbm(x / 240 + 11, z / 240 + 3); y += sm(520, 760, r0) * (130 * sm(.47, .55, m) + 35 * fbm(x / 70, z / 70)); return y; };
    const cPasir = K('#A88C68'), cGelap = K('#84684C'), cBatu = K('#8C5E42'), cLapis = K('#B07A54');
    G.add(medan({w: 2000, d: 2000, nx: 400, nzz: 400, h, warna: (x, y, z, ny) => { let c = campur(cPasir, cGelap, fbm(x / 30, z / 30) * 1.4 - .4); if (y > 12) c = campur(c, campur(cBatu, cLapis, .5 + .5 * Math.sin(y * .35)), sm(.95, .75, ny) + sm(40, 90, y) * .5); return c; }}));
    // landasan pacu 30 × 500 m + 20 garis tengah + 2 × 8 garis ambang, apron
    const LX = -95, mAspal = new THREE.MeshStandardMaterial({color: K('#3A3834'), roughness: .9, map: texButir([6, 100], .35, 3)}), mCat = new THREE.MeshStandardMaterial({color: K('#C8C2B4'), roughness: .8});
    const lp = new THREE.Mesh(new THREE.BoxGeometry(30, .3, 500), mAspal); lp.position.set(LX, .05, 0); lp.receiveShadow = true; G.add(lp);
    sebar(new THREE.BoxGeometry(.9, .02, 12), mCat, Array.from({length: 20}, (_, i) => [LX, .21, -228 + i * 24]), G, false);
    sebar(new THREE.BoxGeometry(1.8, .02, 18), mCat, [-1, 1].flatMap(s => Array.from({length: 8}, (_, i) => [LX - 12.6 + i * 3.6, .21, s * 236])), G, false);
    const ap = new THREE.Mesh(new THREE.BoxGeometry(70, .2, 44), new THREE.MeshStandardMaterial({color: K('#8A8478'), roughness: .9, map: texButir([10, 8], .3, 4)})); ap.position.set(-45, 0, 62); ap.receiveShadow = true; G.add(ap);
    // semak kreosot (7 batang + 6 gumpal), yucca (26 daun + tangkai 8 kuntum), batu
    const krs = rakit([...Array.from({length: 7}, (_, k) => ruas(V(), V(Math.cos(k) * .5, .9 + (k % 3) * .2, Math.sin(k) * .5), .025, .012, 5, '#4A3E30')),
      ...Array.from({length: 6}, (_, k) => taruh(gumpal(10, .4, 2.4, k + 3), V(Math.cos(k * 1.1) * .45, .85 + (k % 3) * .18, Math.sin(k * 1.1) * .45), [.36, .28, .36], 0, '#5E6244'))]);
    const Y = Tumpuk(); for (let k = 0; k < 26; k++) { const a = k * 2.399, e = .55 + (k % 4) * .25, d = V(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), l = .6 + (k % 3) * .12; Y.warna(k % 5 ? '#6A7A4A' : '#8A8A5A').pita([V(0, .25, 0), V(0, .25, 0).addScaledVector(d, l * .5), V(0, .25, 0).addScaledVector(d, l)], v => .05 * (1 - v) + .004, V(-d.z, 0, d.x).normalize().cross(d), .6, 1); }
    const yuc = rakit([ruas(V(), V(0, .3, 0), .1, .08, 8, '#6A5A40'), ruas(V(0, .3, 0), V(.05, 1.9, 0), .025, .015, 6, '#7A7050'), [Y.geo(), null, '#ffffff'], ...Array.from({length: 8}, (_, k) => taruh(new THREE.SphereGeometry(.06, 8, 6), V(.04 + Math.cos(k * 2.4) * .08, 1.3 + k * .07, Math.sin(k * 2.4) * .08), [1, 1.3, 1], 0, '#E4DCC4'))]);
    const bebas = (x, z) => !(x > -120 && x < 110 && z > -70 && z < 110) && Math.abs(x - LX) > 22;
    sebar(krs, mV({roughness: .9}), tabur(700, 460, 21, bebas).map(([x, z, q]) => [x, h(x, z), z, q * TAU, .7 + q * .8]), G);
    sebar(yuc, mV({side: DS, roughness: .85}), tabur(90, 400, 22, bebas).map(([x, z, q]) => [x, h(x, z), z, q * TAU, .9 + q * .5]), G);
    sebar(rakit([[gumpal(10, .45, 1.8, 7), null, '#8A7458']]), mV({roughness: .95}), tabur(160, 460, 23, bebas).map(([x, z, q]) => [x, h(x, z) - .1, z, q * TAU, .3 + q * 1.2, (.3 + q * 1.2) * .6]), G);
    const CT = V(185, 0, -170); sebar(yuc, mV({side: DS, roughness: .85}), [[-2, 1], [1.5, 3.5], [3, -1.5]].map(([x, z], i) => [CT.x + x, h(CT.x + x, CT.z + z), CT.z + z, i * 2, 1.1 + i * .15]), G);
    sebar(krs, mV({roughness: .9}), [[-4.5, 3], [0, -3], [5, 2.5], [-1, 6], [4, 7], [-6, -2]].map(([x, z], i) => [CT.x + x, h(CT.x + x, CT.z + z), CT.z + z, i, 1 + (i % 3) * .2]), G);
    return {grup: G, pal: 'gurun', h, landasX: LX, contoh: CT, api: (x, z, s, seed) => api(G, x, h(x, z), z, s, seed), apiM}; }

  /* ================= DANAU BERSALJU (018, Kanada musim dingin) ================= */
  function cemaraSalju(seed) { const r = acak(seed), L = [ruas(V(), V(0, 2.2, 0), .26, .2, 8, '#3A2E24')], hijau = K('#1A281E'), salju = K('#9EA8B6');
    for (let k = 0; k < 8; k++) { const u = k / 7, R = 2.6 - 2.1 * u, y0 = 1.6 + k * 1.15, g = new THREE.ConeGeometry(R, 1.9 - u * .6, 16, 3, true), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rr = Math.hypot(x, z), a = Math.atan2(z, x), j = nz(Math.cos(a) * 2 + k + seed, y * 2, Math.sin(a) * 2) - .5; p.setXYZ(i, x * (1 + j * .45), y - Math.pow(rr / R, 2) * .45 + j * .25, z * (1 + j * .45)); }
      g.computeVertexNormals(); const n = g.attributes.normal, Kc = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const sj = sm(.5, .9, n.getY(i)) * (.3 + .5 * nz(p.getX(i) * 3 + seed, p.getY(i) * 3, p.getZ(i) * 3)), c = campur(hijau, salju, sj); Kc.set([c.r, c.g, c.b], i * 3); }
      g.setAttribute('color', new THREE.BufferAttribute(Kc, 3)); L.push([g, M4L().makeTranslation(0, y0 + .9, 0), '#ffffff']); }
    return rakit(L); }
  function danau() { const G = new THREE.Group(), r = acak(818);
    const el = (x, z) => Math.hypot(x / 190, z / 115);
    const h = (x, z) => { const e = el(x, z); if (e < 1) return -2.5 * (1 - e); return (20 * sm(1, 2.7, e) * (.55 + .7 * fbm(x / 90, z / 90)) + 2.2 * fbm(x / 18, z / 18)) * sm(1, 1.25, e); };
    const cSalju = K('#A2ACBA'), cBatu = K('#4E4A46'), cHutan = K('#1E2A24'), cTepi = K('#7E8690');
    const warna = (x, y, z, ny) => { let c = campur(cSalju, cTepi, fbm(x / 7, z / 7) * .8 - .1); return campur(c, cBatu, sm(.86, .66, ny)); };
    G.add(medan({w: 820, d: 560, nx: 328, nzz: 224, h, warna}));
    const ridge = (x, z) => { const v = 1 - Math.abs(2 * fbm(x, z, 5) - 1); return v * v; };
    const hJ = (x, z) => { const r0 = Math.hypot(x / 1.25, z); if (r0 < 430) return -40; return sm(430, 1100, r0) * (160 + 620 * ridge(x / 700 + 2, z / 700)) - 20 * (1 - sm(430, 600, r0)); };
    G.add(medan({w: 5200, d: 5200, nx: 260, nzz: 260, h: hJ, warna: (x, y, z, ny) => { let c = campur(cHutan, cSalju, y > 260 ? 1 : .25 + .5 * fbm(x / 40, z / 40)); return campur(c, cBatu, sm(.8, .55, ny) * .85); }, ulang: [120, 120]}));
    // permukaan es: dasar biru-abu, retakan, alur salju tertiup
    const texEs = kanvasTex(1024, 1024, (x, w, hh) => { const q = acak(19); x.fillStyle = '#d2dbe2'; x.fillRect(0, 0, w, hh);
      for (let k = 0; k < 120; k++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); x.save(); x.translate(q() * w, q() * hh); x.rotate(.3); x.scale(60 + q() * 140, 10 + q() * 26); g.addColorStop(0, 'rgba(250,252,255,.55)'); g.addColorStop(1, 'rgba(250,252,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fill(); x.restore(); }
      x.strokeStyle = 'rgba(70,90,105,.55)'; for (let k = 0; k < 46; k++) { let px = q() * w, py = q() * hh; x.lineWidth = .8 + q() * 1.4; x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 9; s++) { px += (q() - .5) * 90; py += (q() - .5) * 90; x.lineTo(px, py); } x.stroke(); } }, [3, 2]);
    const es = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshStandardMaterial({map: texEs, color: K('#8E9CA8'), roughness: .3, envMap: ENV(), envMapIntensity: .6})); es.rotation.x = -Math.PI / 2; es.scale.set(194, 119, 1); es.position.y = .02; es.receiveShadow = true; G.add(es);
    // dermaga di tepi selatan, menghadap tengah danau + air terbuka di ujungnya + bongkah es
    const a = -1.75, S = V(190 * Math.cos(a), 0, 115 * Math.sin(a)), d = S.clone().negate().normalize(), ry = Math.atan2(-d.x, -d.z), U = S.clone().addScaledVector(d, 28);
    const ab = new THREE.Mesh(new THREE.CircleGeometry(26, 48), mAir('#18222A', {roughness: .3, envMapIntensity: .6})); ab.rotation.x = -Math.PI / 2; ab.position.set(U.x, .04, U.z); ab.scale.set(1, .7, 1); ab.rotation.z = ry; G.add(ab);
    sebar(new THREE.CylinderGeometry(1, 1, .35, 7), new THREE.MeshStandardMaterial({color: K('#D8E2EA'), roughness: .4}), Array.from({length: 30}, (_, k) => { const t = k / 30 * TAU, rr = 24 + r() * 6; return [U.x + Math.cos(t) * rr, .05, U.z + Math.sin(t) * rr * .75, r() * TAU, 1 + r() * 2.4, .4]; }), G);
    // cemara bersalju (±1.100) berkelompok di lereng
    const GC = [0, 1, 2].map(k => cemaraSalju(71 + k)), mC = mV({roughness: .85});
    const tc = tabur(1100, 410, 31, (x, z, q) => { const e = el(x, z); return e > 1.08 && e < 3.4 && fbm(x / 60 + 2, z / 60) > .42 && Math.hypot(x - S.x, z - S.z) > 22; });
    [0, 1, 2].forEach(k => sebar(GC[k], mC, tc.filter((_, i) => i % 3 === k).map(([x, z, q]) => [x, h(x, z) - .3, z, q * TAU, .8 + q * .8]), G));
    kabutTitik(4000, [S.x - 90, S.x + 90, 0, 50, S.z - 90, S.z + 90], .12, '#F4F6FA', .8, 33, G);   // salju turun
    return {grup: G, pal: 'salju', h, dermaga: {x: S.x, z: S.z, ry, ujung: U}}; }

  /* ================= LANGIT STRATOSFER SENJA (011) ================= */
  function strato() { const G = new THREE.Group(), R = 1500, TG = 5, DIP = Math.sqrt(1 - Math.pow(R / (R + TG), 2));
    const NOISE = `float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float fb3(vec3 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}`;
    const sun = {value: V(.2, .03, -.98).normalize()};
    const kubahS = new THREE.Mesh(new THREE.SphereGeometry(2400, 64, 32), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {uSun: sun, uDip: {value: DIP}},
      vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z=gl_Position.w*.99999;}',
      fragmentShader: `uniform vec3 uSun;uniform float uDip;varying vec3 vW;
        void main(){vec3 d=normalize(vW-cameraPosition);float x=d.y+uDip;vec2 hz=normalize(d.xz+1e-5),hs=normalize(uSun.xz+1e-5);float az=max(dot(hz,hs),0.);float s=max(dot(d,uSun),0.);
         vec3 c=mix(vec3(.012,.035,.13),vec3(.0015,.003,.012),smoothstep(0.,.45,x));
         vec3 jingga=mix(vec3(.85,.2,.05),vec3(1.,.66,.28),pow(az,5.));
         c+=jingga*exp(-max(x,0.)*38.)*(.12+1.7*pow(az,3.));
         c+=vec3(.08,.22,.6)*exp(-max(x,0.)*8.)*(.25+.45*az);
         c+=vec3(1.,.82,.56)*(pow(s,900.)*60.+pow(s,40.)*.7+pow(s,6.)*.12);
         vec3 g=floor(d*380.);float st=step(.9988,fract(sin(dot(g,vec3(12.9898,78.233,37.719)))*43758.5453));c+=st*smoothstep(.12,.5,x)*.7;
         gl_FragColor=vec4(c,1.);}`}));
    kubahS.frustumCulled = false; kubahS.renderOrder = -9; kubahS.onBeforeRender = (rn, sc, cm) => { kubahS.position.copy(cm.position); kubahS.updateMatrixWorld(); };
    const bumi = new THREE.Mesh(new THREE.SphereGeometry(R, 256, 128), new THREE.ShaderMaterial({uniforms: {uSun: sun},
      vertexShader: 'varying vec3 vN,vW;void main(){vN=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `uniform vec3 uSun;varying vec3 vN,vW;${NOISE}
        void main(){vec3 n=normalize(vN);vec3 Vv=normalize(cameraPosition-vW);float mu=max(dot(n,Vv),0.);float sd=dot(n,uSun);
         vec3 q=n*520.;float c=fb3(q);float awan=smoothstep(.5,.68,c);awan=max(awan,smoothstep(.56,.64,fb3(q*.22+7.))*.9);
         float lit=smoothstep(-.08,.22,sd);vec3 awanC=mix(vec3(.95,.55,.42),vec3(.86,.86,.92),smoothstep(.02,.35,sd));
         float relief=fb3(q*2.6+3.);vec3 col=mix(vec3(.008,.022,.06),awanC*(.35+.65*lit)*(.55+.45*relief),awan)*(.12+.88*lit);
         vec2 vh=normalize(-Vv.xz+1e-5),sh=normalize(uSun.xz+1e-5);float arah=pow(max(dot(vh,sh),0.),3.);
         vec3 hz=mix(vec3(.04,.1,.3),vec3(1.,.42,.14)*1.3,arah)*(.25+.75*lit);
         col=mix(col,hz,clamp(exp(-mu*32.)*1.1,0.,.95));gl_FragColor=vec4(col,1.);}`, depthWrite: false, depthTest: false}));
    bumi.frustumCulled = false; bumi.renderOrder = -8; bumi.onBeforeRender = (rn, sc, cm) => { bumi.position.set(cm.position.x, cm.position.y - R - TG, cm.position.z); bumi.updateMatrixWorld(); };
    G.add(kubahS, bumi); return {grup: G, pal: 'strato', langit: false, matahari: sun}; }

  /* ================= PELABUHAN 1960–70-an (016, juga latar 015/020) =================
     Laut di z > 0, dermaga beton (lantai y = 2,5) membentang x ±200, kedalaman 90 m ke darat (z −90 … 0), halaman beton sampai z −260.
     Detail hitung: lantai beton petak 6 × 6 m (sambungan), tepi dermaga bercat kuning-hitam, 50 bantalan karet (tiap 8 m), 27 bolder (tiap 15 m),
     10 tangga besi tertanam di muka dermaga, 2 rel derek (z −2 / −32), 2 jalur rel kereta + ±1.140 bantalan, 12 tiang lampu 14 m (kepala ganda),
     pemecah ombak batu ±900 bongkah + mercusuar 16 m (kubah kaca, galeri berpagar 16 tiang), bukit rendah di belakang.
     Kembali {grup, pal, tepi: 0 (z muka dermaga), lantai: 2.5, gudangZ, derekZ, relZ, lampuZ}. Bangunan/kapal Forma ditaruh episode/uji. */
  function pelabuhan() { const G = new THREE.Group(), r = acak(919), Y = 2.5, X0 = -200, X1 = 200, ZD = -260;
    // air pelabuhan: biru-abu keruh + riak (bumpMap) — tanpa kilau berlebihan
    const riak = kanvasTex(512, 512, (x, w, h) => { const q = acak(23); x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 2600; k++) { const v = q() < .5 ? '40,40,40' : '220,220,220', g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${v},.22)`); g.addColorStop(1, `rgba(${v},0)`);
        x.save(); x.translate(q() * w, q() * h); x.scale(6 + q() * 16, 2 + q() * 4); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fill(); x.restore(); } }, [260, 260]);
    const air = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), mAir('#2E3E46', {roughness: .46, bumpMap: riak, bumpScale: .25, envMapIntensity: .5}));
    air.rotation.x = -Math.PI / 2; air.position.set(0, 0, 1900); air.receiveShadow = false; G.add(air);
    // dermaga: blok beton + lantai bertekstur petak 6 m
    const texLantai = kanvasTex(512, 512, (x, w, h) => { const q = acak(29); x.fillStyle = '#a8a69e'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 9000; k++) { const v = 130 + q() * 90 | 0; x.fillStyle = `rgba(${v},${v - 2},${v - 8},.35)`; x.fillRect(q() * w, q() * h, 1 + q() * 4, 1 + q() * 4); }
      for (let k = 0; k < 14; k++) { x.fillStyle = `rgba(70,66,60,${.08 + q() * .1})`; x.beginPath(); x.ellipse(q() * w, q() * h, 20 + q() * 70, 10 + q() * 40, q() * 3, 0, TAU); x.fill(); }
      x.strokeStyle = 'rgba(60,58,54,.75)'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 4); x.lineTo(w, i * h / 4); x.stroke(); } }, [(X1 - X0) / 24, -ZD / 24]);
    const mBeton = new THREE.MeshStandardMaterial({color: K('#B0ACA2'), roughness: .9, map: texLantai});
    const blok = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, Y + 6, -ZD), [0, 1, 2, 3, 4, 5].map(i => i === 2 ? mBeton : new THREE.MeshStandardMaterial({color: K('#8E8A82'), roughness: .95, map: texButir([40, 2])})));
    blok.position.set((X0 + X1) / 2, (Y - 6) / 2, ZD / 2); blok.receiveShadow = blok.castShadow = true; G.add(blok);
    // garis tepi kuning-hitam (pita miring dicat) + bekas lumut di muka dermaga
    const texTepi = kanvasTex(256, 32, (x, w, h) => { x.fillStyle = '#C8A43A'; x.fillRect(0, 0, w, h); x.fillStyle = '#1E1E1C'; for (let i = -1; i < 9; i++) { x.beginPath(); x.moveTo(i * 32, h); x.lineTo(i * 32 + 16, h); x.lineTo(i * 32 + 32, 0); x.lineTo(i * 32 + 16, 0); x.fill(); } }, [(X1 - X0) / 8, 1]);
    const tepi = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, .25, .6), new THREE.MeshStandardMaterial({map: texTepi, roughness: .7})); tepi.position.set(0, Y + .12, -.3); G.add(tepi);
    const lumut = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, 1.4), new THREE.MeshStandardMaterial({color: K('#3A4436'), roughness: 1, transparent: true, opacity: .75})); lumut.position.set(0, .55, .02); G.add(lumut);
    // 50 bantalan karet tegak (tiap 8 m), 27 bolder (tiap 15 m), 10 tangga tertanam
    const mKaret = new THREE.MeshStandardMaterial({color: K('#161616'), roughness: .85}), mBesi = new THREE.MeshStandardMaterial({color: K('#3A3634'), roughness: .6, metalness: .5});
    const fender = new THREE.BoxGeometry(1.2, 2.6, .5); fender.translate(0, 0, .25);
    sebar(fender, mKaret, deret(X0 + 4, X1 - 4, 50).map(x => [x, 1.0, 0]), G);
    const bolder = rakit([[new THREE.CylinderGeometry(.42, .5, .2, 16), M4L().makeTranslation(0, .1, 0)], [new THREE.CylinderGeometry(.28, .3, .55, 16), M4L().makeTranslation(0, .47, 0)], [new THREE.CylinderGeometry(.42, .34, .14, 16), M4L().makeTranslation(0, .8, 0)]]);
    sebar(bolder, mV({roughness: .55, metalness: .5, color: K('#4A4440')}), deret(X0 + 5, X1 - 5, 27).map(x => [x, Y, -1.3]), G);
    const tangga = rakit([[new THREE.BoxGeometry(.08, Y + 2.4, .08), M4L().makeTranslation(-.25, (Y - 2.4) / 2, 0)], [new THREE.BoxGeometry(.08, Y + 2.4, .08), M4L().makeTranslation(.25, (Y - 2.4) / 2, 0)],
      ...deret(-2, Y - .1, 8).map(y => [new THREE.CylinderGeometry(.025, .025, .5, 6), M4L().makeRotationZ(Math.PI / 2).setPosition(0, y, 0)]),
      [new THREE.TorusGeometry(.3, .03, 6, 12, Math.PI), M4L().makeTranslation(0, Y + .02, -.05)]]);
    sebar(tangga, mV({roughness: .6, metalness: .4, color: K('#4A3E36')}), deret(X0 + 20, X1 - 20, 10).map(x => [x, 0, .08]), G);
    // rel derek (2) + rel kereta (2 jalur) dengan ±1.140 bantalan
    const mRel = new THREE.MeshStandardMaterial({color: K('#5A5654'), roughness: .35, metalness: .8});
    [-2, -32].forEach(z => { const g = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, .12, .2), mRel); g.position.set(0, Y + .06, z); G.add(g); });
    const relZ = [-41, -45.5]; relZ.forEach(z => [-.72, .72].forEach(d => { const g = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, .16, .08), mRel); g.position.set(0, Y + .2, z + d); g.castShadow = true; G.add(g); }));
    sebar(new THREE.BoxGeometry(.26, .14, 2.5), new THREE.MeshStandardMaterial({color: K('#4A3E34'), roughness: .95}), relZ.flatMap(z => deret(X0 + .5, X1 - .5, 570).map(x => [x, Y + .07, z, (r() - .5) * .03])), G);
    // 12 tiang lampu 14 m berkepala ganda (lampu menyala redup pagi)
    const tiang = rakit([[new THREE.CylinderGeometry(.12, .2, 14, 10), M4L().makeTranslation(0, 7, 0)], [new THREE.CylinderGeometry(.35, .4, .6, 10), M4L().makeTranslation(0, .3, 0)],
      [new THREE.BoxGeometry(2.6, .14, .14), M4L().makeTranslation(0, 13.6, 0)], ...[-1.2, 1.2].map(x => [new THREE.BoxGeometry(.7, .22, .45), M4L().makeTranslation(x, 13.45, 0)])]);
    sebar(tiang, mV({roughness: .5, metalness: .5, color: K('#5A5E60')}), deret(X0 + 15, X1 - 15, 12).map(x => [x, Y, -48]), G);
    sebar(new THREE.BoxGeometry(.6, .05, .4), new THREE.MeshStandardMaterial({color: K('#FFF2D4'), emissive: K('#FFE2A8'), emissiveIntensity: .8}), deret(X0 + 15, X1 - 15, 12).flatMap(x => [[x - 1.2, Y + 13.33, -48], [x + 1.2, Y + 13.33, -48]]), G, false);
    // pemecah ombak batu + mercusuar di ujungnya
    const BW = [-420, 140], zB = 340, gb = gumpal(9, .35, 1.6, 3), mBatu = mV({roughness: .95, color: K('#7A766E')});
    sebar(gb, mBatu, Array.from({length: 900}, () => { const x = BW[0] + r() * (BW[1] - BW[0]), z = zB + (r() - .5) * 18, s = 1.4 + r() * 2.2; return [x, -1 + (1 - Math.abs(z - zB) / 9) * 3.4 + r() * .8, z, r() * TAU, s, s * (.6 + r() * .3)]; }), G);
    const mPutih = new THREE.MeshStandardMaterial({color: K('#D8D4CA'), roughness: .7}), mMerah = new THREE.MeshStandardMaterial({color: K('#9A3A2E'), roughness: .6});
    const mc = new THREE.Group(); mc.position.set(BW[1] + 6, 3, zB); G.add(mc);
    const bag = (g, m, y) => { const o = new THREE.Mesh(g, m); o.position.y = y; o.castShadow = o.receiveShadow = true; mc.add(o); return o; };
    bag(new THREE.CylinderGeometry(4.5, 5, 2, 24), new THREE.MeshStandardMaterial({color: K('#8A867E'), roughness: .95}), 0);
    bag(new THREE.CylinderGeometry(1.8, 2.6, 12, 20), mPutih, 7); bag(new THREE.CylinderGeometry(2.1, 2.25, 2.4, 20), mMerah, 6); bag(new THREE.CylinderGeometry(2.6, 2.6, .3, 24), mBesi, 13.15);
    deret(0, 15, 16).forEach(k => { const a = k / 16 * TAU, o = bag(new THREE.CylinderGeometry(.03, .03, 1, 6), mBesi, 13.8); o.position.x = Math.cos(a) * 2.5; o.position.z = Math.sin(a) * 2.5; });
    bag(new THREE.TorusGeometry(2.5, .04, 6, 32), mBesi, 14.3).rotation.x = Math.PI / 2;
    bag(new THREE.CylinderGeometry(1.2, 1.2, 1.8, 12), new THREE.MeshStandardMaterial({color: K('#E8F0F0'), emissive: K('#FFF0C0'), emissiveIntensity: .7, roughness: .1}), 14.4);
    bag(new THREE.ConeGeometry(1.5, 1.4, 12), mMerah, 16); bag(new THREE.SphereGeometry(.2, 8, 6), mBesi, 16.8);
    // bukit rendah + garis pantai di belakang halaman
    const hB = (x, z) => z > ZD + 2 ? -6 : Y - .3 + sm(ZD, ZD - 260, z) * (30 + 50 * fbm(x / 260 + 4, z / 260)) + 3 * fbm(x / 30, z / 30);
    G.add(medan({w: 2400, d: 900, nx: 240, nzz: 90, x0: 0, z0: ZD - 440, h: hB, warna: (x, y, z, ny) => campur(K('#5E6A4C'), K('#7E7A66'), fbm(x / 50, z / 50) * 1.2 - .2), ulang: [80, 30]}));
    const pantai = new THREE.Mesh(new THREE.PlaneGeometry(1200, 300), new THREE.MeshStandardMaterial({color: K('#8A8270'), roughness: 1, map: texButir([60, 15])})); pantai.rotation.x = -Math.PI / 2; pantai.position.set(-800, .4, -100); G.add(pantai);
    return {grup: G, pal: 'pelabuhan', tepi: 0, lantai: Y, x: [X0, X1], derekZ: -17, relZ, lampuZ: -48, gudangZ: -70, mercu: mc.position.clone()}; }

  return {hutan, laut, ladang, gurun, danau, strato, pelabuhan, api, apiM, rakit, gumpal, medan, sebar, tabur};
})();
