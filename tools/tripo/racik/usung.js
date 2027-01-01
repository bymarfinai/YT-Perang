/* Resep gerak racikan kelompok 9 "menolong dan mengusung" (tanpa kredit Tripo): paket 1 dari docs/GERAK-060-077.md.
   Semua klip satu gerak memakai titik asal yang sama; _a di asal menghadap +z. Benda diletakkan dulu (meta 'benda', meter), tangan menyusul.
   Orang yang telentang (di tandu, di celah, di perahu) direbahkan dengan punggung baju di alas, bukan ransel: di adegan pakai tokoh TANPA ransel. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, T3 = THREE, PI = Math.PI;
  /* Siku bebas (K.sikuBebas = true di resep): siku diputar mengelilingi garis bahu–tangan sampai lengan keluar dari badan sendiri (cekBadan, sama dengan uji-racik 'diri');
     tangan tetap di bendanya. Putaran terkecil per frame dicari dulu untuk kedua arah, satu arah dipilih untuk seluruh klip, lalu dihaluskan di waktu supaya siku tidak meloncat. */
  const SB = { mode: 0, data: {}, pakai: {}, i: 0, n: {} }, AMAN = .004, LEGA = .04;   // LEGA: ruang tambahan (m) di luar badan cetakan, supaya tokoh yang lebih tebal ikut bebas
  const siapkanSiku = (K, D, f, sik) => { const NF = Math.round(D * 30) + 1, ix = i => sik ? ((i % (NF - 1)) + NF - 1) % (NF - 1) : Math.min(NF - 1, Math.max(0, i)); SB.data = {}; SB.pakai = {}; SB.mode = 1;
    for (let i = 0; i < NF; i++) { SB.i = i; SB.n = {}; K._t = i / 30; f(i / 30, 0); }
    for (const k in SB.data) { const nilai = q => { let b = 0; for (const v of Object.values(SB.data[k])) b = Math.max(b, v[q][0] + v[q][1] * 40); return b; }, q = nilai(0) <= nilai(1) ? 0 : 1, L = 7, a = Array.from({ length: NF }, (_, i) => (SB.data[k][i] || [[0], [0]])[q][0]);
      const mx = a.map((_, i) => { let v = 0; for (let j = -L; j <= L; j++) v = Math.max(v, a[ix(i + j)]); return v; });
      SB.pakai[k] = mx.map((_, i) => { let u = 0, w = 0; for (let j = -L; j <= L; j++) { const g = Math.exp(-(j * j) / 18); u += g * mx[ix(i + j)]; w += g; } return (q ? -1 : 1) * u / w; }); }
    SB.mode = 2; };
  const siap = () => { const K = __RK.siap(); K._hz0 = K.P('Hips').z; K.sikuBebas = false; if (!K._rk) { K._rk = K.rekam; K.rekam = (D, f, m = {}, ...x) => { SB.mode = 0; if (K.sikuBebas) siapkanSiku(K, D, f, m.jenis === 'siklus');
    const h = K._rk(D, (t, a) => { K._t = t; SB.i = Math.round(t * 30); SB.n = {}; return f(t, a); }, m, ...x); SB.mode = 0; return h; }; } return K; };
  const masukDiri = (K, sd) => { const A = YTGerakLapis, R = K.R, M = A.keIstirahat(R), P = n => R.A.P(K.B[sd + n]), E = P('ForeArm'), W = P('Hand'), H = P('HandMiddle1'), r = (.042 + LEGA) / R.k; let d = 0; for (const [q, x] of [[E, r], [E.clone().lerp(W, .5), r * .9], [W, r * .9], [W.clone().lerp(H, .6), r * .9]]) { const c = A.cekBadan(R, q, x, M); if (c) d = Math.max(d, c.dalam * R.k); } return d; };
  // K.tangan dengan putaran siku otomatis (kalau K.sikuBebas)
  const tanganS = (K, sd, X, o) => { if (!SB.mode) return K.tangan(sd, X, o); const n = SB.n[sd] = (SB.n[sd] || 0) + 1, k = sd + n, S = K.P(sd + 'Arm'), dn = X.clone().sub(S).normalize(), h0 = vek(K, o.siku), BN = ['Arm', 'ForeArm', 'Hand'].map(x => K.B[sd + x]), awal = BN.map(b => b.quaternion.clone());
    const coba = a => { BN.forEach((b, i) => b.quaternion.copy(awal[i])); K.segar(); return K.tangan(sd, X, { ...o, siku: h0.clone().applyAxisAngle(dn, a) }); };
    if (SB.mode === 2) return coba((SB.pakai[k] || [])[SB.i] || 0);
    const cari = q => { const H = []; for (let a = 0; a <= 1.4; a += .07) { coba(q * a); const d = Math.max(0, masukDiri(K, sd) - AMAN); H.push([a, d]); if (d <= 0) break; } const m = Math.min(...H.map(x => x[1])); return H.find(x => x[1] <= m + .003); };   // tidak ada yang bebas penuh: putaran terkecil yang hampir sebaik yang terbaik
    (SB.data[k] ??= {})[SB.i] = [cari(1), cari(-1)]; return coba(0); };
  const kotak = (u, p, w, nama, o = {}) => ({ bentuk: 'kotak', u, p, w, nama, ...o }), silinder = (r, l, w, nama, o = {}) => ({ bentuk: 'silinder', u: [r, l], w, nama, ...o });
  const Y = new T3.Vector3(0, 1, 0), qArah = d => { const Q = new T3.Quaternion().setFromUnitVectors(Y, d.clone().normalize()); return [Q.x, Q.y, Q.z, Q.w]; };
  const QX = qArah(new T3.Vector3(1, 0, 0)), QZ = qArah(new T3.Vector3(0, 0, 1)), sg = sd => sd === 'Left' ? 1 : -1, SISI = ['Left', 'Right'];
  const vek = (K, v) => v.isVector3 ? v.clone() : K.V(...v);
  // jari menekuk ke arah telapak yang sebenarnya (n = arah telapak, jari = arah jari); w 0 lurus .. 1 kepal
  const kepal = (K, sd, jari, n, w, ibu = .4) => { K.genggam(sd, 0, ibu); if (w <= 0) return; const sb = vek(K, jari).cross(vek(K, n)).normalize();
    for (const j of ['Index', 'Middle', 'Ring', 'Pinky']) for (const [i, a] of [[1, .75], [2, .95], [3, .6]]) if (K.B[sd + 'Hand' + j + i]) K.R.A.putarSumbu(K.B[sd + 'Hand' + j + i], sb, a * w); K.segar(); };
  // pegang: titik C (sumbu batang jari-jari r, atau titik di permukaan dengan r = 0) ada di telapak; n = arah telapak, jari = arah jari. Hasil: kekurangan jangkauan (m)
  const jauh = { Left: 0, Right: 0 };   // kekurangan jangkauan lengan terbesar (m), dicatat di keluaran racik
  const pegang = (K, sd, C, n, jari, o = {}) => { const N = vek(K, n).normalize(), J = vek(K, jari); J.addScaledVector(N, -J.dot(N)).normalize();
    const P = C.clone().addScaledVector(N, -((o.r || 0) + (o.tebal ?? .03))).addScaledVector(J, -(o.mundur ?? .075)), w = o.w == null ? 1 : o.w; if (w <= 0 && !o.awal) return 0;   // awal: letak tangan sebelum memegang = tangan diam + geseran ini (menjauh dari paha atau badan)
    const X = w < 1 && !o.lurus ? K.P(sd + 'Hand').add(o.awal ? vek(K, o.awal) : K.V(0, 0, 0)).lerp(P, K.sst(0, 1, w)) : P; const q0 = K.R.A.wq(K.B[sd + 'Hand']).clone(); if (o.busur && w < 1) X.add(vek(K, o.busur).multiplyScalar(Math.sin(PI * K.sst(0, 1, w))));
    const s = tanganS(K, sd, X, { w: o.awal ? 1 : Math.min(1, w * 3), siku: o.siku || [sg(sd) * .8, -1, -.3], q: o.awal ? (o.tengah && w < 1 ? (w < .5 ? q0.slerp(K.arahTangan(sd, vek(K, o.tengah), K.V(sg(sd), 0, 0)), K.sst(0, .5, w)) : K.arahTangan(sd, vek(K, o.tengah), K.V(sg(sd), 0, 0)).slerp(K.arahTangan(sd, J, N.clone().negate()), K.sst(.5, 1, w))) : q0.slerp(K.arahTangan(sd, J, N.clone().negate()), K.sst(0, 1, w))) : K.arahTangan(sd, J, N.clone().negate()) }); kepal(K, sd, J, N, (o.kepal ?? .6) * w, o.ibu ?? .4); if (w >= 1 && s > jauh[sd]) { jauh[sd] = s; jauh['t' + sd] = K._t; } return w >= 1 ? s : 0; };
  const kepala = (K, p = 0, y = 0, r = 0) => { K.putar('Neck', [1, 0, 0], p * .4); K.putar('Head', [1, 0, 0], p * .6); if (y) { K.putar('Neck', [0, 1, 0], y * .45); K.putar('Head', [0, 1, 0], y * .55); } if (r) K.putar('Head', [0, 0, 1], r); };
  const atasDiam = (K, t, T) => { K.terap(K.diam, n => K.ATAS.test(n)); if (T) { const n = Math.sin(2 * PI * t / T); K.putar('Spine2', [1, 0, 0], .012 * n); } };   // badan atas diam + napas, untuk klip berulang
  // titik ransel di kulit cetakan (komponen mesh terpisah di punggung, cara memilahnya sama dengan engine/ragam-tripo.js)
  const topengRansel = K => { if (K._rs) return K._rs; K.terap(K.diam); const sm = K.R.sm, g = sm.geometry, n = g.attributes.position.count, po = g.attributes.position, ix = g.index, k = K.R.k, v = new T3.Vector3(), P = []; sm.skeleton.update();
    for (let i = 0; i < n; i++) { sm.getVertexPosition(i, v); P.push(v.applyMatrix4(sm.matrixWorld).multiplyScalar(k).toArray()); }
    const id = new Map(), rep = []; for (let i = 0; i < n; i++) { const q = [po.getX(i), po.getY(i), po.getZ(i)].map(x => x.toFixed(4)).join(); if (!id.has(q)) id.set(q, id.size); rep[i] = id.get(q); }
    const u = Array.from({ length: id.size }, (_, i) => i), akar = x => { while (u[x] !== x) x = u[x] = u[u[x]]; return x; }; for (let i = 0; i < ix.count; i += 3) { const a = akar(rep[ix.getX(i)]); u[akar(rep[ix.getX(i + 1)])] = a; u[akar(rep[ix.getX(i + 2)])] = a; }
    const S = {}; for (let i = 0; i < n; i++) { const s = S[akar(rep[i])] ??= { lo: [9, 9, 9], hi: [-9, -9, -9], n: 0 }; s.n++; for (let e = 0; e < 3; e++) { s.lo[e] = Math.min(s.lo[e], P[i][e]); s.hi[e] = Math.max(s.hi[e], P[i][e]); } }
    const besar = Object.values(S).reduce((a, b) => b.n > a.n && b.hi[1] > 1.5 && b.lo[1] < 1 ? b : a, { n: 0 });
    return K._rs = P.map((p, i) => { const s = S[akar(rep[i])]; if (s === besar) return p[2] < -.145 && p[1] > .85 && p[1] < 1.31; return s.lo[1] <= 1.35 && s.lo[1] > .05 && s.lo[0] < .25 && s.hi[0] > -.25 && (s.hi[2] < -.08 || s.lo[1] > .99 || (s.n > 200 && s.hi[1] > 1.2)); }); };
  const TANPA = /^(Hips|Spine|Spine1|Spine2|Neck|Head|LeftUpLeg|RightUpLeg)$/;
  const terendahTR = K => { if (!K._tr) { const m = topengRansel(K); K.terendah(TANPA, () => false); const kn = String(TANPA); K._td[kn] = K._td[kn].filter(i => !m[i]); K._tr = 1; } return K.terendah(TANPA); };
  // telentang di alas setinggi y0 (tanpa ransel): kepala ke −z lokal, muka ke atas, lalu diputar yaw. atur(H) memasang tungkai dan lengan. Tinggi pinggul dihitung sekali
  const telentang = (K, y0, yaw, o = {}) => { K.terap(K.diam); terendahTR(K); const pas = (x, y, z) => { K.terap(K.diam, n => K.ATAS.test(n)); K.pinggul([x, y, z], yaw, -PI / 2 + (o.angkat || 0)); if (o.badan) o.badan(); };
    let h = .15; for (let u = 0; u < 4; u++) { pas(0, h, 0); for (const sd of SISI) K.kaki(sd, K.P('Hips').add(K.V(sg(sd) * .08, -.02, .58).applyAxisAngle(Y, yaw)), { yaw, a: -.6, lutut: [0, 1, 0] }); h += .003 - terendahTR(K); }
    return { h: h + y0, pas }; };
  const tapakJalan = (K, sd, x, z, y = 0, yaw = 0) => { const F = K.tapak(sd, x, z, yaw); F.p.y += y; return F; };

  // ---------- 1. mengusung tandu: _a depan, _b belakang (2,5 m, langkah berlawanan), _c orang di tandu. Berulang 1,2 dtk ----------
  const TD = { XP: .27, YP: .7, L: 2.95, ZB: -2.5, YK: .67, ZC: -1.16 }, oyong = (t, Ts) => .006 * Math.sin(2 * PI * t / Ts);
  RK.usung = o => { const K = siap(), pr = o.peran, Ts = .6, d = .36, b = pr === 'b';
    const batang = silinder(.018, TD.L, '#6b4a2c', 'gagang tandu', { gerak: true, abaikan: '(Left|Right)(Hand|ForeArm)' }), kain = kotak([.47, .012, 1.72], null, '#8b8560', 'kain tandu', { gerak: true });
    const bendaDi = t => { const y = TD.YP + oyong(t, Ts), zc = TD.ZB / 2 + .02; return [[TD.XP, y, zc, ...QZ], [-TD.XP, y, zc, ...QZ], [0, y - .036, -1.27, 0, 0, 0, 1]]; };
    const nama = { a: 'tripo:usung_tandu_a', b: 'tripo:usung_tandu_b', c: 'tripo:usung_tandu_c' }, meta = { benda: [batang, { ...batang }, kain], pasangan: Object.keys(nama).filter(x => x !== pr).map(x => nama[x]) };
    if (pr === 'c') { const R0 = telentang(K, TD.YK, 0);
      return K.rekam(2 * Ts, t => { const y = R0.h + oyong(t, Ts), n = Math.sin(2 * PI * t / (2 * Ts)); R0.pas(0, y, TD.ZC); const H = K.P('Hips');
        for (const sd of SISI) K.kaki(sd, K.V(sg(sd) * .085, TD.YK + oyong(t, Ts) + K.a0s[sd] + .004, H.z + (sd === 'Left' ? .44 : .5)), { yaw: 0, a: 0, lutut: [sg(sd) * .25 + .06 * n, 1, .1] });
        kepala(K, .06, .22 + .05 * n, 0);
        const p = K.P('Spine1'); pegang(K, 'Right', p.clone().add(K.V(-.02, .165, .06)), [0, -1, 0], [.8, 0, .4], { siku: [-1, .3, 0], kepal: .3 }); pegang(K, 'Left', p.clone().add(K.V(.04, .175, -.06)), [0, -1, 0], [-.8, 0, .3], { siku: [1, .3, 0], kepal: .3 });
        return { sisa: 0, benda: bendaDi(t) }; }, { jenis: 'siklus', tanpaPijak: true, laju: [0, 0, 2 * d], ...meta }, { putaran: 0 }); }
    const opsi = { Ts, d, fase: b ? Ts : 0, tinggi: .05 }, R1 = K.rencanaJalan(opsi); let z0 = 0; for (let i = 0; i < 12; i++) { const t = i * Ts / 6; z0 += (R1.pinggulDi(t).z - R1.v * t) / 12; }   // letak pinggul rata-rata rencana: digeser supaya pinggul di titik asal
    const R0 = K.rencanaJalan({ ...opsi, oz: (b ? TD.ZB : 0) - z0 });
    return K.jalan({ DUR: 2 * Ts, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, 2 * d], ...meta }, geser: t => [0, R0.v * t],
      pinggul: t => { const h = R0.pinggulDi(t); return [h.x * .7, h.y - .015, h.z, 0, b ? .05 : .09]; },
      atas: t => { const u = (t + (b ? Ts : 0)) / Ts, k = Math.floor(u); return { tau: K.tauWalk(k % 2 ? 'Left' : 'Right', u - k), w: .3, wl: 0 }; },
      sesudah: t => { kepala(K, b ? .16 : -.05); for (const sd of SISI) pegang(K, sd, K.V(sg(sd) * TD.XP, TD.YP + oyong(t, Ts), (b ? TD.ZB : 0) + .04), [-sg(sd), 0, 0], [0, -1, .25], { r: .018, siku: [sg(sd) * .6, 0, -1], kepal: .75 }); K.pg = { Left: 1, Right: 1 }; },
      benda: t => bendaDi(t) }); };

  // ---------- 2. saling menarik ke rakit: _a duduk bersandar di rakit, _b di air. tahan = klip berulang sesudahnya ----------
  RK.rakit = o => { const K = siap(), _s = K.sikuBebas = o.peran === 'a', b = o.peran === 'b', tahan = !!o.tahan, DUR = tahan ? 3 : 3.8, DH = 1.0, ZE = .1, ZB = +(o.zb ?? .37), C = K.V(0, 0, ZB / 2), TH = 3;
    const B = [kotak([2, .12, 1.7], [0, DH - .06, ZE - .85], '#7a6a45', 'rakit'), kotak([3, .02, 1.7], [0, DH - .1, ZE + .87], '#3d5a6c', 'permukaan air', { uji: false })];
    const toL = V => K.V(2 * C.x - V.x, V.y, 2 * C.z - V.z), dirL = V => K.V(-V.x, V.y, -V.z);
    const u = t => tahan ? 1 : K.sst(.9, 2.7, t), hent = t => tahan ? 0 : .5 * Math.sin(PI * K.sst(.9, 1.5, t)), n = t => tahan ? Math.sin(2 * PI * t / TH) : 0;
    const G = (t, s) => K.V(s * K.mix(.12, .1, u(t)), DH + K.mix(.2, .14, u(t)) + .006 * n(t), K.mix(-.03, -.165, u(t)));   // titik genggam (s = sisi dunia +1/−1)
    const meta = { benda: B, tanpaPijak: true, lubang: [[-3, 3, -3, 3]], pasangan: 'tripo:' + (tahan ? 'bertahan' : 'tarik') + '_rakit_' + (b ? 'a' : 'b'), sentuh: 'Hand|ForeArm', ...(b ? {} : { jok: [-.35, .35, -.95, -.2, DH], jokMaks: .14 }), ...(tahan ? { jenis: 'siklus' } : {}) }, raih = t => tahan ? 1 : K.sst(0, .75, t);
    if (!b) { let ys = DH + .14; const pose = (t, y) => { const U = u(t); atasDiam(K, t); K.pinggul([0, y, -.5 - .0 * U], 0, K.mix(-.08, -.34, U) - .1 * hent(t) + .012 * n(t)); K.putar('Spine1', [1, 0, 0], .12);
        for (const sd of SISI) { const s = sg(sd), F = tapakJalan(K, sd, s * .37, -.05, DH, s * .3); K.kaki(sd, F.p, { yaw: s * .3, a: F.a, lutut: [s * 2.4, 1, .1] }); } };
      for (let i = 0; i < 4; i++) { pose(0, ys); ys += DH + .003 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/); }
      const PT = /^(Hips|LeftUpLeg|RightUpLeg)$/;
      return K.rekam(DUR, t => { let y = ys; for (let i = 0; i < 3; i++) { pose(t, y); y += DH + .003 - K.terendah(PT); } pose(t, y); kepala(K, K.mix(.05, .5, u(t)));
        for (const sd of SISI) { const s = sg(sd); const q = raih(t); pegang(K, sd, G(t, s).add(K.V(s * (.035 - .05 * (1 - q)), .1 * (1 - q), -.04 * (1 - q))), [-s, -.25, 0], [0, -.25, 1], { siku: [s * 1.3, -.4, -.2], kepal: .25 + .45 * q }); }
        K.pg = { Left: 1, Right: 1 }; return 0; }, meta, { putaran: 0 }); }
    return K.rekam(DUR, t => { const U = u(t); atasDiam(K, t); K.pinggul([0, K.mix(.72, .93, U) + .008 * n(t) + .02 * hent(t), K.mix(.02, -.02, U)], 0, K.mix(.08, .62, U)); K.putar('Spine2', [1, 0, 0], -.1 * U);
      for (const sd of SISI) { const s = sg(sd), H = K.P('Hips'), ayun = tahan ? .05 * s * Math.sin(2 * PI * t / TH) : .09 * s * Math.sin(2 * PI * t / .9) * (1 - K.sst(2.6, 3.6, t)); K.kaki(sd, H.add(K.V(s * .1, -.5, K.mix(-.2, -.33, U) + ayun)), { yaw: 0, a: .9, lutut: [s * .1, -.2, 1] }); }
      kepala(K, K.mix(-.25, -.3, U), 0);
      for (const sd of SISI) { const s = sg(sd), q = raih(t), P = toL(G(t, -s)).add(K.V(s * .1 * (1 - q), -.1 * (1 - q) + .05 * Math.sin(PI * q), -.17 * (1 - q))); pegang(K, sd, P, [0, -1, 0], [0, .1 * (1 - q), 1], { tebal: 0, mundur: .045, siku: [s, -.5, 0], kepal: .15 + .25 * q }); }
      K.putarAsal(PI, C); return 0; }, meta, { putaran: 0 }); };

  // ---------- 3. menarik bahu orang telentang yang memeluk bom di celah rendah: berulang 3 dtk, maju 14 cm (ke −z) lalu diam ----------
  RK.celah = o => { const K = siap(), _s = K.sikuBebas = o.peran === 'a', b = o.peran === 'b', T = 3, D = .14, v = D / T, XB = .56, ZS = +(o.zs ?? .12), B3 = K.B, A = K.R.A;   // XB: letak badan _b di kiri _a; ZS: letak bahu _b
    const seret = t => D * K.sst(.25, 1.0, t), susul = t => D * K.sst(1.9, 2.6, t);   // _b terseret dulu, _a beringsut mundur belakangan, di antaranya diam
    const bom = silinder(.085, .46, '#4d5548', 'bom', { gerak: true, abaikan: '(Left|Right)(Hand|ForeArm|Arm)' }), sirip = kotak([.15, .15, .07], null, '#4d5548', 'sirip bom', { gerak: true, uji: false });
    const langit = kotak([1.9, .03, 3.4], [.25, .615, .1], '#6d7276', 'langit-langit celah (60 cm)');
    const R0 = b ? telentang(K, 0, 0, { badan: () => kepala(K, .12) }) : null, HZ = ZS + .335, YB = .43, bz = t => HZ - .14 - seret(t) + v * t;
    const bendaDi = t => [[XB, YB, bz(t), ...QZ], [XB, YB, bz(t) + .24, 0, 0, 0, 1], []];
    const meta = { benda: [bom, sirip, langit], jenis: 'siklus', laju: [0, 0, -D], tanpaPijak: true, ...(b ? {} : { rendah: true }), pasangan: b ? 'tripo:tarik_celah_a' : 'tripo:tarik_celah_b', sentuh: 'Hand|ForeArm|Shoulder|Arm|^$' };
    if (b) return K.rekam(T, t => { const g = v * t, z = HZ - seret(t) + g; R0.pas(XB, R0.h, z); K.putar('Head', [0, 1, 0], .05 * Math.sin(2 * PI * t / T));
      // tumit mendorong: telapak diam selagi badan terseret, lalu disusulkan satu-satu
      for (const sd of SISI) { const s = sg(sd), sl = sd === 'Left' ? K.sst(1.25, 1.65, t) : K.sst(1.7, 2.1, t), F = K.tapak(sd, XB + s * .11, HZ + .44 - D * sl + g); F.p.y += .03 * Math.sin(PI * sl) + .02; K.kaki(sd, F.p, { yaw: s * .15, a: -.12, lutut: [s * .55, 1, 0] }); }
      for (const sd of SISI) { const s = sg(sd), n = K.V(-s * .85, -.5, 0).normalize(), P = K.V(XB, YB, bz(t) + (sd === 'Left' ? .0 : .04)).addScaledVector(n, -.085); pegang(K, sd, P, n, [-s * .4, .55, .5], { siku: [s * .45, -.2, 1], kepal: .45 }); }
      K.pg = { Left: 1, Right: 1 }; return { sisa: 0, benda: bendaDi(t) }; }, meta, { putaran: 0 });
    const tanah = (P, y, r0, ar) => { const r = Math.sqrt(Math.max(1e-4, r0 * r0 - (P.y - y) ** 2)), q = K.V(ar.x, 0, ar.z).normalize(); return K.V(P.x + q.x * r, y, P.z + q.z * r); };
    return K.rekam(T, t => { const g = v * t, tg = K.sst(.15, .5, t) * (1 - K.sst(1.0, 1.4, t)), zh = -.36 - susul(t) + g; let hy = .15;
      for (let it = 0; it < 5; it++) { atasDiam(K, t); K.pinggul([0, hy, zh], .1, PI / 2 - .04, .06 - .05 * tg); K.putar('Neck', [0, 0, 1], .5); K.putar('Head', [0, 0, 1], .75); K.putar('Head', [1, 0, 0], -.12);   /* pipi di lantai, menoleh ke _b */ kepala(K, 0, 0, 0);
        for (const sd of SISI) { const s = sg(sd), w = sd === 'Right' ? .55 + .15 * Math.sin(PI * K.sst(1.9, 2.6, t)) : .12, U = K.P(sd + 'UpLeg'), Kn = tanah(U, .085, K.panjang[sd][0], K.V(s * (.12 + .9 * w), 0, -1 + .75 * w)); A.arahkan(B3[sd + 'UpLeg'], B3[sd + 'Leg'], K.dunia(Kn)); K.segar();
          const sh = K.V(-s * .45 * w + s * .05, .04, -1).normalize().multiplyScalar(K.panjang[sd][1]); A.arahkan(B3[sd + 'Leg'], B3[sd + 'Foot'], K.dunia(K.P(sd + 'Leg').add(sh))); K.segar();
          A.setW(B3[sd + 'Foot'], K.rotY(-s * .5 * w).multiply(K.rotX(PI - .12)).multiply(K.qKaki[sd])); A.setW(B3[sd + 'ToeBase'], K.rotY(-s * .5 * w).multiply(K.rotX(PI - .12)).multiply(K.qJari[sd])); K.segar(); }
        hy += .02 - K.terendah(/^(Hips|Spine|Spine1|Spine2|Neck|Head|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftFoot|RightFoot|LeftToeBase|RightToeBase)$/); }
      const zb = ZS - seret(t) + g;   // bahu _b
      const s1 = pegang(K, 'Left', K.V(XB - .1, .25, zb - .01), [0, -1, .15], [.35, 0, 1], { siku: [.6, .5, -.6], kepal: .5 }), gs = K.sst(1.2, 1.65, t),
        // tangan kanan menumpu di lantai di samping kepala: diam di lantai selagi badan didorong mundur, lalu dipindah mundur
        s2 = pegang(K, 'Right', K.V(-.37, .058 + .05 * Math.sin(PI * gs), +(o.zt ?? .16) + g - D * gs), [0, -1, 0], [.25, 0, 1], { siku: [-1, .35, -.3], kepal: 0, ibu: 0, tebal: .035 });
      K.pg = { Left: 1, Right: 1 }; return { sisa: 0, kurang: Math.max(s1, s2), benda: bendaDi(t) }; }, meta, { putaran: 0 }); };

  // ---------- 4. menarik bahu orang yang terjepit di kokpit: _a berdiri di sayap, _b duduk menghadap +x. Dua tarikan, lalu gagal. 4 dtk ----------
  RK.kokpit = o => { const K = siap(), _s = K.sikuBebas = o.peran === 'a', b = o.peran === 'b', DUR = 4, XB = +(o.xb ?? .36), ZB = +(o.zb ?? .5), SH = .5;
    const W = '#4b5a6b', B = [kotak([1.5, .78, .03], [.55, .39, ZB - .27], W, 'dinding kokpit dekat'), kotak([1.5, .78, .03], [.55, .39, ZB + .27], W, 'dinding kokpit jauh'), kotak([.3, .06, .46], [XB - .02, SH - .03, ZB], '#3f3f3a', 'dudukan'), kotak([.05, .4, .46], [XB - .27, SH + .14, ZB], '#3f3f3a', 'sandaran', { abaikan: 'Shoulder|Arm' }), kotak([.05, .3, .5], [XB + .5, .63, ZB], '#2f3236', 'papan alat', { abaikan: 'Leg|Foot|Toe' })];
    const tarik = t => K.sst(.75, 1.15, t) * (1 - K.sst(1.35, 1.75, t)) + 1.25 * K.sst(1.95, 2.4, t) * (1 - K.sst(2.95, 3.4, t)), getar = t => .004 * Math.sin(2 * PI * 7 * t) * K.sst(2.2, 2.4, t) * (1 - K.sst(2.9, 3.0, t));
    const angkat = t => .045 * tarik(t) + getar(t), meta = { benda: B, pasangan: b ? 'tripo:tarik_kokpit_a' : 'tripo:tarik_kokpit_b', sentuh: b ? 'Left(Arm|Shoulder|ForeArm)|Spine|Neck' : 'Hand|ForeArm' };
    const bahuB = t => K.V(XB - .02 - .02 * tarik(t), SH + .1 + .33 + angkat(t), ZB - .127 - .04 * tarik(t));   // perkiraan bahu kiri _b (sisi dekat)
    if (b) { let ys = SH + .1; const ayun = t => tarik(t) - .5 * K.sst(3.0, 3.5, t) * (1 - K.sst(3.6, 4, t)), pose = (t, y) => { const a = tarik(t); atasDiam(K, t); K.pinggul([0, y + angkat(t) * .7, 0], 0, .05 - .06 * a, -.02); K.putar('Spine1', [0, 0, 1], -.09 * ayun(t)); K.putar('Spine2', [0, 0, 1], -.08 * ayun(t)); K.putar('Spine2', [1, 0, 0], .1 - .14 * a);
        for (const sd of SISI) { const s = sg(sd), F = tapakJalan(K, sd, s * .09, .34, .06); K.kaki(sd, F.p, { yaw: 0, a: F.a, lutut: [s * .1, 1, .6] }); } };
      for (let i = 0; i < 4; i++) { pose(0, ys); ys += SH + .004 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/, P => P.z < .12); }
      return K.rekam(DUR, t => { pose(t, ys); const a = tarik(t); kepala(K, .38 - .55 * a, 0, -.16 - .1 * a);
        for (const sd of SISI) { const s = sg(sd), a0 = K.P(sd + 'UpLeg'), l = K.P(sd + 'Leg'), P = a0.lerp(l, .75).add(K.V(0, .09, 0)); pegang(K, sd, P, [0, -1, 0], [-s * .25, -.1, 1], { siku: [s * .5, -.5, -.5], kepal: .35 + .3 * a, tebal: .02 }); }
        const Q = K.rotY(PI / 2), H = K.P('Hips').applyQuaternion(Q).add(K.V(XB, 0, ZB)); K.B.Hips.position.copy(K.B.Hips.parent.worldToLocal(K.dunia(H))); K.R.A.setW(K.B.Hips, Q.multiply(K.R.A.wq(K.B.Hips))); K.segar(); return 0; }, { ...meta, tanpaPijak: true, jok: [XB - .3, XB + .13, ZB - .23, ZB + .23, SH], jokMaks: .14 }, { putaran: 0 }); }
    const lb = K.lebarKaki; return K.rekam(DUR, (t, tr) => { const a = tarik(t), w = K.sst(.05, .65, t), lelah = K.sst(3.1, 3.7, t);
      atasDiam(K, t); K.pinggul([-.03 - .03 * a, K.pinggulDiam - .07 + .035 * a - tr, K._hz0 + .0 - .05 * a], .3, .3 * w - .22 * a + .03 * lelah, 0); K.putar('Spine2', [0, 1, 0], .15 * w); kepala(K, -.12 * w - .2 * a, .1, .12 * w);
      let s = 0; for (const [sd, x, z, y] of [['Left', lb + .09, -.04, .1], ['Right', -lb - .1, -.2, -.25]]) { const F = K.tapak(sd, x, z, y); s = Math.max(s, K.kaki(sd, F.p, { yaw: y, a: F.a })); }
      const S = bahuB(t); const s1 = pegang(K, 'Left', S.clone().add(K.V(-.03, -.07, -.05)), [-.2, 1, .35], [.1, .1, 1], { w, siku: [.8, -1, -.2], kepal: .5, busur: [.04, .1, 0], tebal: .02, awal: [.07, .03, -.02] }), s2 = pegang(K, 'Right', S.clone().add(K.V(-.15, .02, -.05)), [.9, 0, .3], [0, .15, 1], { w, siku: [-.9, -.7, -.2], kepal: .5, busur: [-.1, .07, .05], tebal: .02, awal: [-.1, .09, -.05] });
      K.pg = { Left: 1, Right: 1 }; return { sisa: s, kurang: Math.max(s1, s2) }; }, meta); };

  // ---------- 5. mengangkat orang lemas ke perahu: _a di bahu, _b di lutut (70 cm di kiri _a), _c yang diangkat. 5,2 dtk; tutup = menutup dengan bambu, 3 dtk ----------
  const PR = { XA: .015, XB: .745, YN: .84, ZC0: .455, DZ: .4, YL: .38, YG: .5 };
  const perahu = [kotak([2.6, .03, .62], [.25, PR.YL - .015, PR.ZC0 + PR.DZ + .13], '#6d5433', 'lantai perahu'), kotak([2.6, .26, .03], [.25, PR.YG - .13, PR.ZC0 + PR.DZ - .185], '#5b4529', 'lambung dekat'), kotak([2.6, .26, .03], [.25, PR.YG - .13, PR.ZC0 + PR.DZ + .45], '#5b4529', 'lambung jauh')];
  RK.perahu = o => { const K = siap(), _s = K.sikuBebas = o.peran !== 'c', pr = o.peran, tutup = !!o.tutup, DUR = tutup ? 3 : 5.2, X = tutup ? 0 : pr === 'b' ? PR.XB : PR.XA, lb = K.lebarKaki + .035;
    const naik = t => K.sst(1.0, 2.1, t), maju = t => K.sst(2.1, 3.1, t), turun = t => K.sst(3.1, 4.1, t);
    const yC = t => tutup ? PR.YL : K.mix(PR.YN * naik(t), PR.YL, turun(t)), zC = t => PR.ZC0 + (tutup ? 1 : maju(t)) * PR.DZ;   // alas punggung _c
    const na = tutup ? ['tutup_bambu_a', 'tutup_bambu_b'] : ['angkat_perahu_a', 'angkat_perahu_b', 'angkat_perahu_c'], aku = tutup ? (pr === 'c' ? na[1] : na[0]) : 'angkat_perahu_' + pr;
    const bambu = [-.12, 0, .12, .06, -.06].map((z, i) => silinder(.022, 1.55 - .1 * (i % 3), i % 2 ? '#8f9a4e' : '#a3a65a', 'bambu', { gerak: true, abaikan: '(Left|Right)(Hand|ForeArm)', _z: z, _y: i > 2 ? .038 : 0 }));
    const letak = t => { const u = K.sst(.5, 1.5, t); return K.V(-.02 + .22 * u, K.mix(.86, PR.YG + .43, u) + .05 * Math.sin(PI * u), K.mix(.42 + .35, PR.ZC0 + PR.DZ + .06, u)); };
    const bendaDi = t => [[], [], [], ...(tutup ? bambu.map(q => { const p = letak(t); return [p.x, p.y + q._y, p.z + q._z, ...QX]; }) : [])], meta = { benda: [...perahu, ...(tutup ? bambu : [])], pasangan: na.filter(x => x !== aku).map(x => 'tripo:' + x), sentuh: pr === 'c' ? '.|^$' : 'Hand|ForeArm|^$' };   // yang diangkat menempel di badan pengangkat; ^$: kantong dan tali (tanpa tulang) di dada pengangkat menekan lengan _c
    if (pr === 'c') { const R0 = telentang(K, 0, PI / 2), HX = .34;
      return K.rekam(DUR, t => { const y = yC(t), gt = tutup ? 0 : K.sst(0, .22, y) * (1 - K.sst(3.2, 3.75, t)), z = zC(t); R0.pas(HX, R0.h + y, z); const H = K.P('Hips');   // gt: menggantung, badan melengkung di antara dua pengangkat
        K.putar('Spine1', [0, 0, 1], .0); K.putar('Neck', [0, 0, 1], .22 * gt); K.putar('Head', [0, 0, 1], .25 * gt); K.putar('Head', [1, 0, 0], -.3);
        for (const sd of SISI) { const s = sg(sd), P = K.V(H.x + (tutup ? .56 : K.mix(.56, .47, K.sst(.8, 1.4, t) * (1 - K.sst(3.1, 3.65, t)))), Math.max(tutup || t > 2.6 ? 0 : K.a0 + .012 + .07 * K.sst(0, .3, gt), y + K.mix(.075, -.02, gt)), z - s * .075 - .035 * K.sst(1.25, 1.55, t) * (1 - K.sst(1.9, 2.5, t))); K.kaki(sd, P, { yaw: PI / 2, a: K.mix(-.9, .3, gt * K.sst(.08, .5, y)), lutut: [-.1, 1, -s * .1] }); }
        const p = K.P('Spine1'); pegang(K, 'Left', p.clone().add(K.V(.03, .17, .0)), [0, -1, 0], [.3, 0, 1], { siku: [.1, .6, -.6], kepal: .25 });
        const S = K.P('RightArm'); pegang(K, 'Right', K.V(S.x + .3, y + K.mix(.05, .1, gt), S.z + .06), [0, -1, 0], [1, -.1, -.1], { siku: [.2, 0, 1], kepal: .25 });
        return { sisa: 0, benda: bendaDi(t) }; }, { ...meta, tanpaPijak: true }, { putaran: 0 }); }
    const kn = K.langkah('Right', { x: X - lb, z: 0, yaw: 0 }, [{ t0: 2.15, t1: 2.65, ke: { x: X - lb, z: PR.DZ, yaw: 0 }, tinggi: .06, jenis: 'samping' }]), kr = K.langkah('Left', { x: X + lb, z: 0, yaw: 0 }, [{ t0: 2.65, t1: 3.15, ke: { x: X + lb, z: PR.DZ, yaw: 0 }, tinggi: .06, jenis: 'samping' }]);
    return K.rekam(DUR, (t, tr) => { let s = 0; const m = tutup ? 1 : maju(t), z = PR.DZ * m;
      if (tutup) { const u = K.sst(.5, 1.5, t) * (1 - K.sst(2.0, 2.8, t)); atasDiam(K, t); K.pinggul([X, K.pinggulDiam - .03 - .06 * u - tr, z + K._hz0 - .06 * u], 0, .04 + .4 * u); kepala(K, .12 + .1 * u);
        for (const sd of SISI) { const F = K.tapak(sd, X + sg(sd) * lb, z); s = Math.max(s, K.kaki(sd, F.p, { yaw: 0, a: F.a })); }
        const w = 1 - K.sst(1.65, 2.3, t); for (const sd of SISI) { const P = letak(t).add(K.V(0, 0, -.12)); P.x = K.mix(P.x, 0, 1) + sg(sd) * .25; pegang(K, sd, P, [0, 1, -.1], [-sg(sd) * .15, .1, 1], { r: .022, w, siku: [sg(sd), -.2, -.2], kepal: .5, busur: [sg(sd) * .1, .06, .04] }); }
        K.pg = { Left: w, Right: w }; return { sisa: s, benda: bendaDi(t) }; }
      const jk = K.sst(.1, .8, t) * (1 - naik(t)), bk = K.sst(3.1, 4.0, t) * (1 - K.sst(4.35, 5.1, t)), g = K.sst(.9, 1.1, t) * (1 - K.sst(4.1, 4.3, t));   // jongkok mengambil, membungkuk menaruh
      atasDiam(K, t); K.pinggul([X, K.pinggulDiam - .02 - .49 * jk - .27 * bk - tr, z + K._hz0 - (pr === 'b' ? .15 : .175) * jk - (pr === 'b' ? .15 : .17) * bk - .1 * Math.sin(PI * K.sst(1.15, 1.95, t))], 0, .1 + (pr === 'b' ? .85 : .9) * jk + (pr === 'b' ? .58 : .59) * bk); kepala(K, .1 - .5 * jk - .74 * bk);
      for (const [sd, f] of [['Left', kr(t)], ['Right', kn(t)]]) { const F = { ...f, p: f.p }; s = Math.max(s, K.kaki(sd, F.p, { yaw: F.yaw + sg(sd) * 0, a: F.a, j: F.j, lutut: [sg(sd) * (.25 + .2 * jk + .22 * bk), .1, 1] })); }
      const w = Math.min(K.sst(.5, 1.05, t), 1 - K.sst(4.15, 4.8, t)); let kr2 = 0;
      for (const sd of SISI) { const px = pr === 'a' ? (sd === 'Left' ? .2 : -.085) : (sd === "Left" ? .8 : .58), kaki = pr === 'b', yy = yC(t) + (kaki ? K.mix(.08, .06, g) : .0), P = K.V(px, Math.max(.035 + (t > 3 ? 0 : 0), yy - .005), zC(t) - .18);
        kr2 = Math.max(kr2, pegang(K, sd, P, [0, 1, 0], [-sg(sd) * .1, .05, 1], { w, siku: [sg(sd) * 1.1, -.5, -.3], kepal: .3 * g, busur: [sg(sd) * .03, .15, .15], tebal: .02, awal: [(pr === 'b') === (sd === 'Right') ? 0 : sg(sd) * .04, .15 * Math.max(jk, bk), .29 * Math.max(jk, bk)], tengah: [0, -.7, .7] })); }
      K.pg = { Left: w, Right: w }; return { sisa: s, kurang: kr2, benda: bendaDi(t) }; }, meta); };

  // ---------- 6. menarik teman masuk lubang palka: _a di tangga sebatas dada, _b duduk di tepi lubang lalu melorot turun. 4 dtk ----------
  RK.palka = o => { const K = siap(), b = o.peran === 'b', DUR = 4, H = .28, DH = 1.8, ZE = +(o.ze ?? .74), ZB = ZE + .1, ZT = -.17, C = K.V(0, 0, ZB / 2), Z0 = -.36;
    const gel = (u, p) => kotak(u, p, '#5a6064', 'geladak'), B = [gel([2, .06, 1], [0, DH - .03, ZE + .5]), gel([2, .06, .6], [0, DH - .03, Z0 - .3]), gel([.6, .06, ZE - Z0], [.7, DH - .03, (ZE + Z0) / 2]), gel([.6, .06, ZE - Z0], [-.7, DH - .03, (ZE + Z0) / 2]),
      kotak([.035, DH - .12, .035], [.24, (DH - .12) / 2, ZT], '#77706a', 'tangga'), kotak([.035, DH - .12, .035], [-.24, (DH - .12) / 2, ZT], '#77706a', 'tangga')];
    for (let i = 1; i <= 5; i++) B.push(silinder(.014, .46, '#77706a', 'anak tangga', { p: [0, i * H - .014, ZT + .02], q: QX }));
    const pull = t => K.sst(.8, 1.7, t), sink = t => K.sst(1.9, 3.4, t), toL = V => K.V(-V.x, V.y, 2 * C.z - V.z);
    const hipB = t => K.V(0, DH + .14 + .05 * Math.sin(PI * K.sst(.75, 2.3, t)) - .27 * sink(t), ZB - .2 * pull(t) - .16 * K.sst(1.6, 2.5, t));
    const G = (t, s) => K.V(s * .16, DH + K.mix(.24, .16, pull(t)), K.mix(.37, .3, pull(t)));   // tempat kedua pasang tangan bertemu
    const meta = { benda: B, tanpaPijak: true, pasangan: b ? 'tripo:tarik_palka_a' : 'tripo:tarik_palka_b', sentuh: 'Hand|ForeArm' }, lepasT = t => 1 - K.sst(1.62, 2.5, t), T1 = 1.75;
    if (!b) { const nk = (sd, t) => { const L = sd === 'Left' ? [[1.7, 2.1, 3, 2], [2.5, 2.9, 2, 0]] : [[2.1, 2.5, 3, 1], [2.9, 3.3, 1, 0]]; let y = 3, br = 0; for (const [a, c, d, e] of L) { y += (e - d) * K.sst(a, c, t); br += Math.sin(PI * K.sst(a, c, t)); } return { y: y * H, z: -.04 + .09 * br }; };
      return K.rekam(DUR, (t, tr) => { const L = nk('Left', t), Rr = nk('Right', t), yk = Math.min((L.y + Rr.y) / 2, Math.min(L.y, Rr.y) + .14), p = pull(t) * lepasT(t); atasDiam(K, t); K.pinggul([0, yk + K.pinggulDiam - .05 - tr, .03 - .03 * pull(t)], 0, .2 * K.sst(.1, .7, t) * (1 - pull(t)) - .1 * p - .02); kepala(K, -.2 - .3 * sink(t));
        let s = 0; for (const [sd, q] of [['Left', L], ['Right', Rr]]) { const F = tapakJalan(K, sd, sg(sd) * .085, q.z, q.y); s = Math.max(s, K.kaki(sd, F.p, { yaw: 0, a: 0, lutut: [sg(sd) * .5, .1, 1] })); }
        const w = K.sst(0, .95, t) * lepasT(t), wt = K.sst(2.0, 2.8, t);
        for (const sd of SISI) { const q = sg(sd); if (w > 0) pegang(K, sd, G(Math.min(t, T1), q).add(K.V(q * .035, 0, 0)), [-q, -.2, 0], [0, .1, 1], { w, siku: [q, -.7, -.2], kepal: .7, busur: [0, .08, -.05] });
          if (wt > 0) { const S = K.P(sd + 'Arm'); pegang(K, sd, K.V(q * .24, S.y - .34, ZT), [-q, 0, -.2], [0, -.6, -1], { r: .031, w: wt, siku: [q, -.4, -.3], kepal: .4, busur: [q * .1, 0, .06] }); } }   // sesudah melepas: berpegangan di tiang tangga
        return s; }, meta); }
    return K.rekam(DUR, t => { const Hw = toL(hipB(t)), S = sink(t), p = pull(t); atasDiam(K, t); K.pinggul([0, Hw.y, Hw.z], 0, K.mix(.18, .4, p) * (1 - S) + .02 * S); kepala(K, .2 - .1 * S);
      for (const sd of SISI) { const s = sg(sd); K.kaki(sd, K.V(s * .13, Hw.y - K.mix(.36, .55, K.sst(.1, .8, S)), Hw.z + K.mix(.27, -.02, S)), { yaw: s * .1, a: K.mix(.25, .5, S), lutut: [s * .3, .4, 1] }); }
      const q = K.sst(0, .7, t), wd = K.sst(1.8, 2.4, t);   // pangkuan → digenggam _a → menahan di tepi kiri-kanan lubang waktu melorot
      for (const sd of SISI) { const s = sg(sd), P = toL(G(Math.min(t, T1), -s)).add(K.V(0, -.03 * (1 - q), -.18 * (1 - q) - .05 * q)), E = K.V(s * .45, DH + .092, Math.max(.02, Hw.z + .02));
        P.lerp(E, wd); P.y += .1 * Math.sin(PI * wd); pegang(K, sd, P, [-s * .12 * wd, -1, 0], [s * .8 * wd, 0, 1 - .5 * wd], { tebal: 0, mundur: K.mix(0, .06, wd), siku: [s * K.mix(1, .6, wd), K.mix(-.6, .6, wd), -wd], kepal: (.15 + .25 * q) * (1 - wd), ibu: .4 * (1 - wd) }); }
      K.putarAsal(PI, C); return 0; }, meta, { putaran: 0 }); };

  // ---------- 7. mengoper benda berantai. Orang berderet ke −x berjarak J, bergantian klip _a dan _b (beda setengah putaran); benda masuk dari kiri, keluar ke kanan. 2 dtk ----------
  RK.oper = o => { const K = siap(), _s = K.sikuBebas = true, b = o.peran === 'b', botol = !!o.botol, T = 2, J = botol ? .92 : .8, TW = botol ? 1 : 1.3, lb = K.lebarKaki + .07, na = botol ? 'oper_botol_' : 'oper_peluru_';
    const lk = t => { const u = ((t / T) % 1 + 1) % 1; return u; };   // 0 = menerima di kiri, .5 = memberi di kanan
    const xs = u => u < .5 ? Math.cos(PI * K.sst(.07, .43, u)) : -Math.cos(PI * K.sst(.57, .93, u));   // sisi badan: +1 kiri .. −1 kanan
    const pos = u => { const x = xs(u); return K.V(x * J / 2, (botol ? 1.02 : .93) + .03 * (1 - x * x), K.mix(botol ? .36 : .44, botol ? .22 : .36, Math.abs(x) ** (botol ? 2 : 3))); };
    const BD = botol ? [silinder(.034, .19, '#4f6b4a', 'botol', { gerak: true, abaikan: '(Left|Right)(Hand|ForeArm)' }), silinder(.014, .07, '#4f6b4a', 'leher botol', { gerak: true, uji: false })] : [silinder(.052, .36, '#a5813c', 'peluru meriam', { gerak: true, abaikan: '(Left|Right)(Hand|ForeArm)' }), silinder(.045, .1, '#6a6f66', 'kepala peluru', { gerak: true, uji: false })];
    // benda milik _a selama u < 0,5, lalu dibawa tetangga kanannya (_b): di klip _a digambar keduanya supaya berulang mulus
    const bendaDi = t => { const u = lk(t), P = u < .5 ? pos(u) : pos(u - .5).add(K.V(-J, 0, 0)); return botol ? [[P.x, P.y, P.z, 0, 0, 0, 1], [P.x, P.y + .13, P.z, 0, 0, 0, 1]] : [[P.x, P.y, P.z, ...QX], [P.x - .23, P.y, P.z, ...QX]]; };
    const meta = { jenis: 'siklus', benda: BD, pasangan: 'tripo:' + na + (b ? 'a' : 'b'), sentuh: 'Hand|ForeArm' };
    return K.rekam(T, (t, tr) => { const u = lk(t + (b ? T / 2 : 0)), x = xs(u), pegangi = u < .5, P = pos(u < .5 ? u : 1 - u); atasDiam(K, t, T);
      K.pinggul([.055 * x, K.pinggulDiam - .035 - tr, K._hz0], .22 * TW * x, .06, -.03 * x); K.putar('Spine1', [0, 1, 0], .28 * TW * x); K.putar('Spine2', [0, 1, 0], .28 * TW * x); kepala(K, .15, .12 * (2 - TW) * x);
      let s = 0; for (const sd of SISI) { const F = K.tapak(sd, sg(sd) * lb, 0, sg(sd) * .2); s = Math.max(s, K.kaki(sd, F.p, { yaw: sg(sd) * .2, a: F.a })); }
      let kr = 0, erL = 1, erR = 1; const lepas = pegangi ? 0 : Math.min(K.sst(.5, .58, u), 1 - K.sst(.92, 1, u));   // tangan kosong kembali ke kiri lewat jalur sedikit lebih rendah dan dekat badan
      if (!botol) { for (const sd of SISI) { const s2 = sg(sd), C = P.clone().add(K.V(-x * .085 + s2 * .075, -.052 - .03 * lepas, -.02 + .045 * lepas)); kr = Math.max(kr, pegang(K, sd, C, [0, 1, .15], [-s2 * .15 + x * .35, .1, 1], { siku: [s2 * 1.6, -.6, .1], kepal: .45 * (1 - lepas), tebal: .02 })); } }
      else { // tangan kiri menerima (di bagian atas botol), pindah ke tangan kanan di tengah (bagian bawah), tangan kanan memberi
        const diam = s2 => K.V(s2 * .2, .93, .21).applyAxisAngle(K.V(0, 1, 0), .6 * x), wl = pegangi ? 1 - K.sst(.27, .42, u) : K.sst(.72, .95, u), wr = pegangi ? K.sst(.06, .22, u) : 1 - K.sst(.55, .78, u), Pk = pegangi ? P : pos(1 - u), kiri = pos(0), kanan = pos(.5);
        erL = wl; erR = wr; const hd = (sd, w, Q, dy) => { const s2 = sg(sd), n = K.V(-s2, 0, .25).normalize(), G = Q.clone().add(K.V(0, dy, 0)).addScaledVector(n, -.034 - .05 * (1 - w)), X = diam(s2).lerp(G, w).add(K.V(0, 0, .11 * Math.sin(PI * w)));   // lewat depan perut, tidak memotong badan
          return pegang(K, sd, X, n, [s2 * .1 + .5 * x, .15, 1], { siku: [s2 * .9, -1, -.3], kepal: .15 + .45 * w }); };
        kr = Math.max(hd('Left', wl, pegangi ? P : kiri, .045), hd('Right', wr, pegangi ? P : kanan, -.045)); }
      if (b) { const H = K.P('Hips'); H.x -= J; K.B.Hips.position.copy(K.B.Hips.parent.worldToLocal(K.dunia(H))); K.segar(); }   // _b berdiri J di kanan _a, titik asal klip sama
      K.pg = { Left: 1, Right: 1 }; K.erat = botol ? { Left: erL ** 3, Right: erR ** 3 } : { Left: 1 - lepas, Right: 1 - lepas }; return { sisa: s, kurang: kr, benda: bendaDi(t) }; }, meta); };

  // ---------- 8. berjabat tangan sambil duduk berhadapan, meja kecil di antara. 4 dtk; _b = resep yang sama dari seberang ----------
  RK.jabatDuduk = o => { const K = siap(), _s = K.sikuBebas = true, b = o.peran === 'b', DUR = 4, J = .92, SH = .45, C = K.V(0, 0, J / 2), MT = .68;
    const kursi = z => [kotak([.44, .045, .36], [0, SH - .0225, z], '#6b4a2b', 'kursi'), ...[-.19, .19].flatMap(x => [-.15, .15].map(q => kotak([.035, SH - .045, .035], [x, (SH - .045) / 2, z + q], '#5a3d22', 'kaki kursi')))], B = [...kursi(-.07), ...kursi(J + .07), kotak([.62, .025, .3], [0, MT, C.z], '#8a6a45', 'meja kecil'), kotak([.05, MT - .02, .05], [0, (MT - .02) / 2, C.z], '#6b4a2b', 'kaki meja')];
    const lb = K.lebarKaki; let ys = SH + .1; const pose = (t, y, w) => { atasDiam(K, t + (b ? 1 : 0), 2); K.pinggul([0, y, 0], 0, .03 + .13 * w); K.putar('Spine2', [0, 1, 0], .3 * w); K.putar('Head', [0, 1, 0], -.22 * w); K.putar('Head', [1, 0, 0], -.08 * w);
      for (const sd of SISI) { const s = sg(sd), F = K.tapak(sd, s * (lb + .03), .2, s * .12); K.kaki(sd, F.p, { yaw: s * .12, a: F.a, lutut: [s * .2, .3, 1] }); } }, PT = /^(Hips|Spine|LeftUpLeg|RightUpLeg)$/;
    for (let i = 0; i < 4; i++) { pose(0, ys, 0); ys += SH + .003 - K.terendah(PT, P => P.z < .11); }
    const meta = { benda: B, tanpaPijak: true, pasangan: 'tripo:jabat_duduk_' + (b ? 'a' : 'b'), sentuh: 'RightHand|RightForeArm', jok: b ? [-.22, .22, J - .11, J + .25, SH] : [-.22, .22, -.25, .11, SH], jokMaks: .14 };
    return K.rekam(DUR, t => { const w = K.sst(.4, 1.15, t) * (1 - K.sst(2.9, 3.6, t)), gy = .025 * Math.sin(2 * PI * (t - 1.35) / .42) * K.sst(1.25, 1.5, t) * (1 - K.sst(2.45, 2.7, t)); pose(t, ys, w);
      const paha = sd => { const s = sg(sd), a = K.P(sd + 'UpLeg'), l = K.P(sd + 'Leg'), ar = l.clone().sub(a).normalize(); return [a.lerp(l, .72).add(K.V(s * .01, .075, 0)), ar]; };
      { const [P, ar] = paha('Left'); pegang(K, 'Left', P, [0, -1, 0], ar, { siku: [.6, -.4, -.6], kepal: .2, tebal: .02 }); }
      { const [P, ar] = paha('Right'); pegang(K, 'Right', P, [0, -1, 0], ar, { siku: [-.6, -.4, -.6], kepal: .2, tebal: .02 }); }
      let kr = 0; if (w > 0) kr = pegang(K, 'Right', K.V(0, MT + .15 + gy, C.z), [1, 0, 0], [.12, .05, 1], { w, tebal: .022, mundur: .085, siku: [-.7, -1, -.2], kepal: .6 * K.sst(1.05, 1.3, t) * (1 - K.sst(2.7, 2.95, t)), busur: [-.06, .1, -.08] });
      if (b) K.putarAsal(PI, C); K.pg = { Right: w }; return { sisa: 0, kurang: kr }; }, meta, { putaran: 0 }); };
  window.__RKtangan = { siap, pegang, kepal, kepala, atasDiam, kotak, silinder, qArah, QX, QZ, sg, SISI, vek, masukDiri, jauh };   // dipakai rebah.js
  for (const f of ['usung', 'rakit', 'celah', 'kokpit', 'perahu', 'palka', 'oper', 'jabatDuduk']) { const g = RK[f]; RK[f] = o => { jauh.Left = jauh.Right = 0; const r = g(o); r.catat = 'lengan kurang ' + SISI.map(s => (jauh[s] * 100).toFixed(1) + '@' + (jauh['t' + s] ?? 0).toFixed(1)).join('/') + ' cm'; return r; }; }
})();
