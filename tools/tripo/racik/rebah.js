/* Resep gerak racikan kelompok 10 "tiarap dan ruang sempit" (tanpa kredit Tripo): paket 2 dari docs/GERAK-060-077.md.
   Pinggul di titik asal, kepala ke +z. Benda diletakkan dulu (meta 'benda', meter), tangan menyusul. Alat tangan dari usung.js (__RKtangan). */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, PI = Math.PI, { siap, pegang, kepala, atasDiam, kotak, silinder, qArah, QX, QZ, sg, SISI, jauh } = window.__RKtangan;
  const BADAN = /^(Hips|Spine|Spine1|Spine2|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftFoot|RightFoot|LeftToeBase|RightToeBase)$/;
  const tanah = (K, P, y, r0, ar) => { const r = Math.sqrt(Math.max(1e-4, r0 * r0 - (P.y - y) ** 2)), q = K.V(ar.x, 0, ar.z).normalize(); return K.V(P.x + q.x * r, y, P.z + q.z * r); };
  // satu tungkai rebah di lantai: w 0 = lurus ke belakang, 1 = lutut ditarik ke samping
  const tungkai = (K, sd, w, buka = .12) => { const A = K.R.A, B = K.B, s = sg(sd), U = K.P(sd + 'UpLeg'), Kn = tanah(K, U, .085, K.panjang[sd][0], K.V(s * (buka + .9 * w), 0, -1 + .75 * w)); A.arahkan(B[sd + 'UpLeg'], B[sd + 'Leg'], K.dunia(Kn)); K.segar();
    const sh = K.V(-s * .38 * w + s * (.035 + .6 * buka) * (1 - w), 2.2 * w / (1 + w) - .01, -1).normalize().multiplyScalar(K.panjang[sd][1]); A.arahkan(B[sd + 'Leg'], B[sd + 'Foot'], K.dunia(K.P(sd + 'Leg').add(sh))); K.segar();
    const y = K.rotY(s * (.25 - .5 * w)).multiply(K.rotX(PI - .75)); A.setW(B[sd + 'Foot'], y.clone().multiply(K.qKaki[sd])); A.setW(B[sd + 'ToeBase'], y.clone().multiply(K.qJari[sd])); K.segar(); };
  // badan tiarap. dada: lengkung punggung ke atas (rad), nengok: [angguk, toleh, miring] kepala. Tinggi pinggul dihitung dari kulit
  const tiarap = (K, t, o = {}) => { let hy = .15; for (let i = 0; i < 5; i++) { atasDiam(K, t); K.pinggul([o.x || 0, hy, o.z || 0], o.yaw || 0, PI / 2 - .04, o.roll || 0); const d = o.dada || 0; for (const n of ['Spine', 'Spine1', 'Spine2']) K.putar(n, [1, 0, 0], -d / 3);
      const k = o.kepala || [-.9, 0, 0], lh = o.leher || 0; K.putar('Neck', [1, 0, 0], k[0] * .5 + lh); K.putar('Head', [1, 0, 0], k[0] * .5 - lh);   // leher: menurunkan kepala tanpa mengubah arah muka
       K.putar('Neck', [0, 1, 0], k[1] * .4); K.putar('Head', [0, 1, 0], k[1] * .6); K.putar('Head', [0, 0, 1], k[2]);
      for (const sd of SISI) tungkai(K, sd, (o.w || {})[sd] || 0, o.buka); hy += .012 - K.terendah(BADAN); } return hy; };
  // titik mulut (m) dari tulang kepala: letak di pose berdiri dibawa ikut putaran kepala
  const mulut = K => { const A = K.R.A; if (!K._ml) { const q = {}; for (const b in K.B) q[b] = K.B[b].quaternion.clone(); const h = K.B.Hips.position.clone(); K.terap(K.diam); const H = K.P('Head'), f = K.terjauh(/^Head$/, K.V(0, 0, 1), P => P.y > H.y - .02 && P.y < H.y + .1); K._ml = { o: K.V(0, .015, f.d - H.z - .01), q: A.wq(K.B.Head).clone().invert() }; K.terap(q); K.B.Hips.position.copy(h); K.segar(); }
    return K._ml.o.clone().applyQuaternion(A.wq(K.B.Head).clone().multiply(K._ml.q)).add(K.P('Head')); };

  // ---------- 1. tiarap menembak senapan mesin ringan lewat celah papan (berulang 2 dtk); turun = berhenti menembak, kepala turun ke lengan (2,4 dtk) ----------
  RK.tembak = o => { const K = siap(), turun = !!o.turun, T = turun ? 2.4 : 2, GX = -.09, GY = .205; K.sikuBebas = true;
    const pegangan = '(Left|Right)(Hand|ForeArm)', W = '#3f4347', KY = '#6b4a2b', bg = (b, q = [0, 0, 0, 1]) => ({ b, q });
    const bagian = [[kotak([.034, .07, .17], null, KY, 'popor', { gerak: true, abaikan: pegangan }), [0, -.016, .485]], [kotak([.044, .06, .4], null, W, 'badan senapan', { gerak: true, abaikan: pegangan }), [0, 0, .77]], [silinder(.012, .46, W, 'laras', { gerak: true }), [0, .006, 1.2], QZ], [kotak([.026, .13, .055], null, W, 'magasin', { gerak: true }), [0, .09, .93]],
      [silinder(.015, .085, KY, 'pegangan', { gerak: true, abaikan: pegangan }), [0, -.07, .62]], [silinder(.007, .2, W, 'kaki kiri', { gerak: true, uji: false }), [.045, -.1, 1.12], qArah(K.V(-.45, 1, 0))], [silinder(.007, .2, W, 'kaki kanan', { gerak: true, uji: false }), [-.045, -.1, 1.12], qArah(K.V(.45, 1, 0))]];
    const papan = [kotak([1.7, .12, .03], [0, .06, 1.24], '#8a6a45', 'papan bawah'), kotak([1.7, .3, .03], [0, .45, 1.24], '#8a6a45', 'papan atas')];
    const isi = t => turun ? 0 : Math.max(K.sst(.1, .16, t) * (1 - K.sst(.85, .9, t)), K.sst(1.2, 1.26, t) * (1 - K.sst(1.65, 1.7, t)));   // dua rentetan
    const hent = t => isi(t) * [0, -.009, -.004][Math.round(t * 30) % 3];
    const meta = { benda: [...bagian.map(x => x[0]), ...papan], tanpaPijak: true, rendah: true, ...(turun ? { sentuhDiri: ['kepala'] } : { jenis: 'siklus' }) };
    return K.rekam(T, t => { const u = turun ? K.sst(.35, 1.45, t) : 0, h = hent(t), g = .004 * Math.sin(2 * PI * t / T) * (turun ? 0 : 1);
      tiarap(K, turun ? 0 : t, { z: h * .5, dada: K.mix(.34, .39, u) - (turun ? .012 * Math.sin(PI * K.sst(1.5, 2.4, t)) : 0), kepala: [K.mix(-.72, -.06, u) + g, 0, K.mix(-.07, .1, u)], w: { Left: .04, Right: .08 }, buka: .24 });
      const pr = .115 * u, qp = K.rotX(-pr), PV = K.V(0, -.12, 1.12), gz = p => K.V(...p).sub(PV).applyQuaternion(qp).add(PV).add(K.V(GX, GY, h)), benda = [...bagian.map(([, p, q]) => { const P = gz(p), Q = q ? qp.clone().multiply(new THREE.Quaternion(q.x ?? q[0], q.y ?? q[1], q.z ?? q[2], q.w ?? q[3])) : qp; return [P.x, P.y, P.z, Q.x, Q.y, Q.z, Q.w]; }), [], []];   // popor turun ke tanah, berputar di ujung kaki dua
      const kr = pegang(K, 'Right', gz([0, -.066, .62]), [1, 0, 0], [0, -.05, 1], { r: .015, tebal: .02, siku: [-1, -.25, -.2], kepal: .8 });
      // tangan kiri: menopang dari bawah, lalu lengan dilipat melintang di atas popor sebagai alas dahi
      const a = K.V(GX + .01, GY - .03, .7 + h), b = K.V(GX + .02, .185, .6), P = a.clone().lerp(b, u).add(K.V(.15 * Math.sin(PI * u), 0, 0)), n = K.V(.0, K.mix(1, -1, u), .0).add(K.V(-1.2 * Math.sin(PI * u), 0, 0)), kl = pegang(K, 'Left', P, n, [-1, .02, K.mix(.35, .1, u)], { tebal: .02, siku: [1, -.35, -.1], kepal: K.mix(.55, .1, u), ibu: K.mix(.4, 0, u) });
      K.pg = { Left: 1, Right: 1 }; return { sisa: 0, kurang: Math.max(kr, kl), benda }; }, meta, { putaran: 0 }); };

  // ---------- 2. merayap rata di celah 60 cm: siku dan lutut bergantian, badan tidak naik. 18 cm per putaran 1,5 dtk ----------
  RK.merayapCelah = o => { const K = siap(), DUR = 1.5, D = .18, v = D / DUR, B = K.B, A = K.R.A, langit = kotak([1.9, .03, 2.6], [0, .615, .1], '#6d7276', 'langit-langit celah (60 cm)');
    const f0 = sd => sd === 'Right' ? 0 : .5, siku = sd => { const L = []; for (let n = -2; n <= 3; n++) L.push({ t0: (n + f0(sd)) * DUR, t1: (n + f0(sd) + .3) * DUR, ke: K.V(sg(sd) * .3, .05, .38 + (n + 1) * D - f0(sd) * D), tinggi: .025 }); return K.jejak(K.V(sg(sd) * .3, .05, .38 - 2 * D - f0(sd) * D), L); }, SK = { Left: siku('Left'), Right: siku('Right') };
    const tarik = (t, sd) => { const u = (((t / DUR - f0(sd === 'Left' ? 'Right' : 'Left')) % 1) + 1) % 1; return .32 * (u < .3 ? K.sst(0, .3, u) : 1 - K.sst(.3, .92, u)); };
    return K.rekam(DUR, t => { const g = v * t, dw = tarik(t, 'Left') - tarik(t, 'Right'), hz = -.012 * Math.cos(4 * PI * t / DUR);
      tiarap(K, t, { z: hz, dada: -.02, yaw: .06 * dw, roll: .12 * dw, kepala: [-.68, .1 * Math.sin(2 * PI * t / DUR), .05 * dw], leher: .46, w: { Left: .08 + tarik(t, 'Left'), Right: .08 + tarik(t, 'Right') } });
      for (const sd of SISI) { const s = sg(sd), S = K.P(sd + 'Arm'), Et = SK[sd](t).p.clone().sub(K.V(0, 0, g)), E = tanah(K, S, Et.y, K.lengan[sd][0], Et.clone().sub(S)); A.arahkan(B[sd + 'Arm'], B[sd + 'ForeArm'], K.dunia(E)); K.segar();
        const W = K.P(sd + 'ForeArm').add(K.V(-s * .3, -.02, 1).normalize().multiplyScalar(K.lengan[sd][1])); A.arahkan(B[sd + 'ForeArm'], B[sd + 'Hand'], K.dunia(W)); K.segar(); A.setW(B[sd + 'Hand'], K.arahTangan(sd, K.V(-s * .3, 0, 1), [0, 1, 0])); K.genggam(sd, .15, -.6); K.segar();
        const lo = K.terendah(new RegExp('^' + sd + '(Hand|ForeArm)')); if (lo < .008) { K.putar(sd + 'Arm', [0, 0, 1], s * (.01 - lo) / .3); } }
      return { sisa: 0, benda: [[]] }; }, { jenis: 'siklus', laju: [0, 0, D], tanpaPijak: true, rendah: true, benda: [langit] }, { putaran: 0 }); };

  // ---------- 3. bersembunyi tiarap dengan radio: diam (4 dtk), menoleh (3,4 dtk), angkat / turun (1,2 dtk), bisik (4 dtk) ----------
  RK.sembunyi = o => { const K = siap(), m = o.mode, T = { diam: 4, menoleh: 3.4, angkat: 1.2, bisik: 4 }[m]; K.sikuBebas = true;
    const pg = '(Left|Right)(Hand|ForeArm)', benda = [kotak([.05, .2, .04], null, '#3c4038', 'radio', { gerak: true, abaikan: pg + '|Spine.*' }), silinder(.005, .16, '#24262a', 'antena', { gerak: true, abaikan: pg + '|Spine.*' })];
    const meta = { benda, tanpaPijak: true, rendah: true, sentuhDiri: ['kepala'], ...(m === 'diam' || m === 'bisik' ? { jenis: 'siklus' } : {}) };
    return K.rekam(T, t => { const u = m === 'bisik' ? 1 : m === 'angkat' ? K.sst(0, 1.2, t) : 0, n = m === 'diam' || m === 'bisik' ? Math.sin(2 * PI * t / T) : 0, tl = m === 'menoleh' ? .75 * K.sst(.2, .7, t) - 1.4 * K.sst(1.4, 2.1, t) + .65 * K.sst(2.7, 3.35, t) : 0, bc = m === 'bisik' ? .035 * Math.sin(2 * PI * t / T * 5) * (.5 + .5 * Math.sin(2 * PI * t / T)) : 0;
      tiarap(K, 0, { dada: K.mix(.36, .38, u) + .012 * n, kepala: [K.mix(-.5, -.33, u) - .02 * n + bc - .1 * Math.abs(tl), tl, .06 * u], w: { Left: .35, Right: .06 }, buka: .18 });
      // radio: berdiri menempel di dada di bawah dagu → di depan mulut
      const S = K.P('Spine2'), M = mulut(K), hd = K.B.Head, q0 = K.V(-.035, .118, S.z + .19), q1 = M.clone().add(K.V(-.08, -.045, .1)), P = q0.clone().lerp(q1, u).add(K.V(0, 0, .1 * Math.sin(PI * u))), d = K.V(K.mix(0, -.12, u), 1, K.mix(-.12, .35, u)).normalize(), Q = qArah(d);
      const nR = K.V(K.mix(.25, .75, u), 0, K.mix(-1, -.65, u)).normalize(), kr = pegang(K, 'Right', P.clone().addScaledVector(nR, -.02), nR, [K.mix(1, .65, u), K.mix(.1, .25, u), K.mix(.2, .7, u)], { tebal: .02, siku: [-1, -.6, .0], kepal: K.mix(.45, .6, u) });
      const a = K.V(.2, .012, .56), b = M.clone().add(K.V(.1, -.045, .11)), L = a.clone().lerp(b, u).add(K.V(.05 * Math.sin(PI * u), 0, .03 * Math.sin(PI * u))), nL = K.V(K.mix(0, -.75, u), K.mix(-1, 0, u), K.mix(0, -.6, u)), kl = pegang(K, 'Left', L, nL, [K.mix(-.35, -.35, u), K.mix(0, .9, u), K.mix(1, .1, u)], { tebal: .025, siku: [1, -.5, 0], kepal: K.mix(.1, .3, u), ibu: K.mix(0, .2, u) });
      const an = P.clone().addScaledVector(d, .18).add(K.V(.0, 0, 0)); K.pg = { Left: u, Right: 1 }; return { sisa: 0, kurang: Math.max(kr, kl), benda: [[P.x, P.y, P.z, ...Q], [an.x, an.y, an.z, ...Q]] }; }, meta, { putaran: 0 }); };
  RK.sembunyiTurun = o => K_balik(RK.sembunyi({ mode: 'angkat' }));
  const K_balik = r => __RK.balik(r);

  // ---------- 4. setengah rebah terluka di geladak anjungan: tangan kiri memegang rel, tangan kanan menekan perut. Berulang 4 dtk ----------
  RK.bertahanRel = o => { const K = siap(), T = 4, XR = .4, W = '#7d8488'; K.sikuBebas = true;
    const benda = [silinder(.02, 1.9, W, 'rel atas', { p: [XR, .95, .1], q: QZ }), silinder(.018, 1.9, W, 'rel tengah', { p: [XR, .52, .1], q: QZ, abaikan: 'Left(Hand|ForeArm)' }), ...[-.75, .1, .95].map(z => silinder(.02, .95, W, 'tiang rel', { p: [XR, .475, z] }))];
    const PT = /^(Hips|Spine|Spine1|Spine2|LeftUpLeg|RightUpLeg)$/; let hy = .14;
    return K.rekam(T, t => { const n = Math.sin(2 * PI * t / T), ny = K.sst(1.2, 1.7, t) * (1 - K.sst(2.3, 3.4, t));   // nyeri: badan mengencang sebentar
      for (let i = 0; i < 5; i++) { atasDiam(K, t, T); K.pinggul([0, hy, 0], .1, -.82 + .05 * ny, -.2); K.putar('Spine', [1, 0, 0], .1); K.putar('Spine1', [1, 0, 0], .1 + .09 * ny + .02 * n); K.putar('Spine2', [1, 0, 0], .05 * ny);
        for (const [sd, x, z, y, lt] of [['Left', .17, .47, .3, [.45, 1, .2]], ['Right', -.2, .66 + .015 * ny, -.25, [-.6, 1, 0]]]) { const F = K.tapak(sd, x, z, y); K.kaki(sd, F.p.add(K.V(0, sd === 'Right' ? .02 : 0, 0)), { yaw: y, a: sd === 'Right' ? -.35 : F.a, lutut: lt }); }
        hy += .016 - K.terendah(PT); }
      kepala(K, .22 + .28 * ny + .03 * n, -.18 + .1 * ny, .1);
      const kl = pegang(K, 'Left', K.V(XR, .52, -.12), [0, -1, 0], [1, 0, .15], { r: .018, tebal: .02, siku: [.5, -1, -.4], kepal: .8 }), S = K.P('Spine1'), up = K.P('Spine2').sub(K.P('Hips')).setX(0).normalize(), dp = K.V(0, -up.z, up.y), F = K.terjauh(/^(Spine|Spine1)$/, dp, P => Math.abs(P.x - S.x) < .1 && Math.abs(P.y - S.y) < .06).P || S.clone().add(K.V(0, 0, .14)); F.copy(S.clone().addScaledVector(dp, F.clone().sub(S).dot(dp)).add(K.V(-.01, 0, 0)));
      const kr = pegang(K, 'Right', F.clone().addScaledVector(dp, .008).add(K.V(.02, 0, 0)), dp.clone().negate(), [1, -.1, -.05], { tebal: .03, siku: [-1, -.5, .1], kepal: .15 + .25 * ny, ibu: 0 });
      K.pg = { Left: 1 }; return { sisa: 0, kurang: Math.max(kl, kr) }; }, { benda, jenis: 'siklus', tanpaPijak: true, rendah: true }, { putaran: 0 }); };
  for (const f of ['tembak', 'merayapCelah', 'sembunyi', 'sembunyiTurun', 'bertahanRel']) { const g = RK[f]; RK[f] = o => { jauh.Left = jauh.Right = 0; const r = g(o); r.catat = 'lengan kurang ' + SISI.map(s => (jauh[s] * 100).toFixed(1) + '@' + (jauh['t' + s] ?? 0).toFixed(1)).join('/') + ' cm'; return r; }; }
})();
