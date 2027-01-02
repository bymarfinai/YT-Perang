/* Resep gerak racikan kelompok 16 "awak tank dan peluncur" (tanpa kredit Tripo): delapan gerak yang diminta episode 201.
   Gerak duduk: y 0 = lantai ruang awak, x 0 z 0 = tengah pinggul, menghadap +z (kiri = +x). Joknya rendah (6 cm), kaki selonjor, dua gagang kendali 43 cm dari lantai:
   ukuran tank-menara-tanpa-awak-25-dalam (di sana titik asal klip ini = [0, 0.51, 1.95]; orang kedua 62 cm di kirinya).
   Peluncur: ukuran meriam-panggul-64; benda 'titik asal peluncur' = letak dan putaran GLB-nya. Alat tangan dari usung.js (__RKtangan) dan kapal.js (__RKbatang). */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, T3 = THREE, PI = Math.PI, { siap, pegang, kepala, atasDiam, kotak, silinder, qArah, QX, QZ, sg, SISI, jauh } = window.__RKtangan, { tulang, batang, DIAM, TG } = window.__RKbatang;
  const BESI = '#4a4f45', KAIN = '#4c4a3e', GELAP = '#33362f', SH = .06, JARAK = .62, YK = .43, ZKD = .54;   // JARAK dua kursi, YK/ZKD tinggi dan letak gagang kendali
  const puncak = (t, c, w) => Math.exp(-((t - c) ** 2) / (w * w));
  const kursi = (x = 0) => { const q = K0(-.18); return [kotak([.42, SH, .36], [x, SH / 2, .04], KAIN, 'jok'), kotak([.4, .68, .05], [x, .42, -.275], KAIN, 'sandaran', { q, abaikan: 'Spine.*' })]; };
  const K0 = a => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)];
  /* duduk rendah selonjor. pas(o): pitch/roll/yaw pinggul, x geser; kaki selalu di tempatnya (telapak tidak bergeser) */
  const duduk = (K, x0 = 0) => { const F = {}; for (const sd of SISI) F[sd] = K.tapak(sd, x0 + sg(sd) * .12, sd === 'Left' ? .52 : .54, 0); let ys = SH + .1; const PT = /^(Hips|LeftUpLeg|RightUpLeg)$/;
    const pas = (o = {}) => { K.pinggul([x0 + (o.x || 0), ys + (o.y || 0), o.z || 0], o.yaw || 0, o.pitch ?? -.14, o.roll || 0); let s = 0; for (const sd of SISI) s = Math.max(s, K.kaki(sd, F[sd].p.clone().add(K.V(0, .012, 0)), { yaw: 0, a: -.1, lutut: [sg(sd) * (.3 + (o.buka || 0)), 1, .15] })); return s; };
    atasDiam(K, 0); for (let u = 0; u < 5; u++) { pas(); ys += SH + .028 - K.terendah(PT, P => P.z < .1 && Math.abs(P.x - x0) < .2); } return pas; };
  const JOK = (x0 = 0) => ({ tanpaPijak: true, jok: [x0 - .2, x0 + .2, -.1, .2, SH], jokMaks: .14 });
  // telapak di atas paha sendiri, u = 0 pinggul .. 1 lutut
  const diPaha = (K, sd, u = .7, o = {}) => { const a = K.P(sd + 'UpLeg'), l = K.P(sd + 'Leg'), d = l.clone().sub(a).normalize(), at = K.V(0, 1, 0); at.addScaledVector(d, -at.dot(d)).normalize(); const C = a.clone().lerp(l, u).addScaledVector(at, .085).add(K.V(sg(sd) * (o.luar ?? .015), 0, 0));
    return pegang(K, sd, C, at.clone().negate(), d.clone().add(K.V(-sg(sd) * .25, 0, 0)), { tebal: .035, kepal: .2, ibu: .15, mundur: .06, siku: [sg(sd) * 1.2, -.3, -.3], ...o }); };
  // mencengkeram paha kanan dari sisi (kanan = dari luar, jari ke bawah) atau dari atas dekat lutut (kiri, jari ke luar)
  const cengkeramPaha = (K, sd, u, o = {}) => { const a = K.P('RightUpLeg'), l = K.P('RightLeg'), d = l.clone().sub(a).normalize(), at = K.V(0, 1, 0); at.addScaledVector(d, -at.dot(d)).normalize(); const sp = d.clone().cross(at).normalize(); if (sp.x < 0) sp.negate(); const s = sg(sd);
    if (sd === 'Left') return pegang(K, sd, a.clone().lerp(l, u).addScaledVector(at, .085).addScaledVector(sp, .01), at.clone().negate().addScaledVector(sp, -.15), sp.clone().multiplyScalar(-.8).addScaledVector(d, .6), { tebal: .035, mundur: .06, kepal: .5, ibu: .3, siku: [1.4, -.1, .2], ...o });
    const C = a.clone().lerp(l, u).addScaledVector(sp, s * .055).addScaledVector(at, .03); return pegang(K, sd, C, sp.clone().multiplyScalar(-s).addScaledVector(at, -.35), at.clone().multiplyScalar(-1).addScaledVector(d, .35), { tebal: .06, mundur: .05, kepal: .5, ibu: .3, siku: [s * 1.4, -.1, -.2], ...o }); };
  const zLepas = (K, sd) => K.P(sd + 'Arm').z + .07;
  // tangan lunglai: jatuh di lantai di samping jok, telapak setengah ke atas
  const lunglai = (K, sd, x0, n = 0) => { const s = sg(sd); return pegang(K, sd, K.V(x0 + s * .265, .065, zLepas(K, sd) + .006 * n), [-s * .55, -.8, 0], [s * .12, -.1, 1], { tebal: .035, kepal: .3, ibu: .2, siku: [s * 1, .25, -.6] }); };

  // ---------- 1. pingsan di kursi: punggung merosot, kepala jatuh ke dada lalu miring ----------
  // k 0 = duduk biasa, 1 = lunglai penuh; g = guncangan (-1..1, + = terdorong ke kirinya), gk = guncangan kepala (menyusul), n = napas
  const sikapPingsan = (K, pas, t, { k = 1, g = 0, gk = 0, n = 0, dada = k, miring = k, x0 = 0, tangan = true }) => { atasDiam(K, 0); pas({ pitch: -.14 - .1 * k, roll: -.03 * k - .03 * g }); tulang(K, .42 * k + .015 * n + .03 * Math.abs(g), -.07 * k - .1 * g, .07 * g); kepala(K, .62 * dada - .02 * n, .12 * miring + .1 * gk, .34 * miring - .2 * gk);
    return tangan ? Math.max(...SISI.map(sd => lunglai(K, sd, x0, n))) : 0; };
  RK.dudukPingsan = o => { const K = siap(), T = 4, pas = duduk(K); K.sikuBebas = true;
    return K.rekam(T, t => { const a = 2 * PI * t / T, r = sikapPingsan(K, pas, t, { n: Math.sin(a), g: .22 * Math.sin(2 * a), gk: .35 * Math.sin(2 * a - .9) }); return { sisa: 0, kurang: r }; }, { benda: kursi(), jenis: 'siklus', ...JOK() }, { putaran: 0 }); };
  RK.jatuhPingsan = o => { const K = siap(), T = 2.4, pas = duduk(K); K.sikuBebas = true;
    return K.rekam(T, t => { const k = K.hermite([[0, 0], [.2, 0], [.95, 1.06], [1.3, .97], [T, 1]], 1, t), dd = K.hermite([[0, 0], [.1, 0], [.72, 1.12], [1.0, .9], [1.35, 1]], 1, t), mr = K.sst(.75, 1.7, t), w = 1 - K.sst(.25, .62, t), l = K.sst(.3, 1.1, t); sikapPingsan(K, pas, t, { k, dada: dd, miring: mr, tangan: false }); let kr = 0;
      for (const sd of SISI) { const s = sg(sd); diPaha(K, sd); const C0 = (() => { const a = K.P(sd + 'UpLeg'), b = K.P(sd + 'Leg'), d = b.clone().sub(a).normalize(), at = K.V(0, 1, 0); at.addScaledVector(d, -at.dot(d)).normalize(); return { C: a.clone().lerp(b, .7).addScaledVector(at, .085).add(K.V(s * .015, 0, 0)), n: at.negate(), j: d.add(K.V(-s * .25, 0, 0)) }; })();
        const C = C0.C.lerp(K.V(s * .265, .065, zLepas(K, sd)), l).add(K.V(s * .1, .05, 0).multiplyScalar(Math.sin(PI * l))), n = C0.n.lerp(K.V(-s * .55, -.8, 0), l), j = C0.j.normalize().lerp(K.V(s * .12, -.1, 1), l); kr = Math.max(kr, pegang(K, sd, C, n, j, { tebal: .035, kepal: .2 + .1 * l, ibu: .15, mundur: K.mix(.06, .075, l), siku: [s * 1.2, K.mix(-.3, .25, l), K.mix(-.3, -.6, l)] })); }
      return { sisa: 0, kurang: kr }; }, { benda: kursi(), ...JOK() }, { putaran: 0 }); };

  // ---------- 2. mengguncang bahu teman di kursi sebelah: _a yang mengguncang, _b yang pingsan (62 cm di kirinya). Titik asal sama. 3,2 dtk ----------
  RK.guncangBahu = o => { const K = siap(), b = o.peran === 'b', T = 3.2, pA = duduk(K, 0), pB = duduk(K, JARAK); K.sikuBebas = true;
    const am = t => K.sst(.75, .95, t) * (1 - K.sst(2.3, 2.6, t)), gA = t => am(t) * Math.sin(2 * PI * 2 * (t - .75)), teman = t => sikapPingsan(K, pB, t, { x0: JARAK, g: gA(t - .03), gk: 1.5 * gA(t - .13), n: .3 * Math.sin(2 * PI * t / T) });
    return K.rekam(T, t => { const kr0 = teman(t); if (b) return { sisa: 0, kurang: kr0 };
      const B = K.P('RightArm').clone(), g = gA(t), w = K.sst(.12, .68, t); atasDiam(K, t); pA({ pitch: -.14 + .05 * w, yaw: 0, roll: -.05 * w - .02 * g }); tulang(K, .06 + .08 * w, -.16 * w - .05 * g, .34 * w + .05 * g); kepala(K, .1 * w, .42 * w, 0);
      const kr = diPaha(K, 'Right', .95, { tebal: .06, luar: .03, siku: [-1.4, -.1, .1] }), C = B.add(K.V(-.065, .045, .03)); diPaha(K, 'Left'); const kl = pegang(K, 'Left', C, [.8, -.55, -.1], [.5, .55, -.35], { w, tebal: .03, kepal: .55, ibu: .4, siku: [.25, -.55, .6], busur: [-.02, .07, .1], lurus: false });
      K.pg = { Left: w, Right: 1 }; return { sisa: 0, kurang: Math.max(kr, kl) }; }, { benda: [...kursi(0), ...kursi(JARAK)], ...JOK(b ? JARAK : 0), pasangan: 'tripo:guncang_bahu_' + (b ? 'a' : 'b'), sentuh: b ? 'Right(Arm|Shoulder)' : 'Left(Hand.*|ForeArm)' }, { putaran: 0 }); };

  // ---------- 3. menarik kaki kanan yang terjepit: dua tangan mencengkeram paha kanan, tiga tarikan, lalu menyerah. 4,2 dtk ----------
  RK.tarikKakiJepit = o => { const K = siap(), T = 4.2, pas = duduk(K); K.sikuBebas = true; const besi = kotak([.3, .012, .17], [-.15, .165, .61], '#6a6554', 'besi penjepit', { q: new T3.Quaternion().setFromEuler(new T3.Euler(.12, .05, -.06)).toArray(), uji: false });
    const TR = [[0, 0], [.5, 0], [.82, 1], [1.02, .85], [1.3, .15], [1.62, 1.1], [1.84, .95], [2.14, .2], [2.5, 1.2], [3.0, 1.12], [3.5, .0], [T, 0]], NY = t => K.sst(3.0, 3.7, t);   // TR tarikan (1 = penuh), NY menyerah
    return K.rekam(T, t => { const k = K.hermite(TR, 1, t), y = NY(t), e = K.sst(2.5, 2.6, t) * (1 - K.sst(2.95, 3.05, t)) * .012 * Math.sin(2 * PI * 7 * t), w = K.sst(.05, .48, t), ly = .2 * w * (1 - .1 * y); atasDiam(K, t); pas({ pitch: -.14 + .16 * w - .17 * k, roll: .03 * k, y: .004 * k, buka: .15 * w }); tulang(K, .16 + ly - .2 * k + .02 * y + e, .05 * w, -.1 * w - .04 * k); kepala(K, .3 * w - .34 * k + .3 * y, -.12 * w, .03 * k);
      let kr = 0; for (const sd of SISI) { diPaha(K, sd); kr = Math.max(kr, cengkeramPaha(K, sd, sd === 'Left' ? .97 : .74, { w, busur: [0, .05, 0] })); }   // paha ikut badan, tangan menyusulnya
      K.pg = { Left: w, Right: w }; return { sisa: 0, kurang: kr, benda: [] }; }, { benda: [...kursi(), besi], ...JOK() }, { putaran: 0 }); };

  // ---------- 4. condong ke samping meraih benda di lantai, kurang 6 cm. 3,8 dtk ----------
  RK.raihLantaiDuduk = o => { const K = siap(), T = 3.8, pas = duduk(K), RD = [.40, .03, .64]; K.sikuBebas = true;
    const radio = [kotak([.06, .05, .15], RD, '#2c3130', 'radio di lantai')], J = [[0, 0], [.2, 0], [1.25, .92], [1.55, .9], [1.85, 1], [2.1, .95], [2.45, 1.03], [2.95, 1.02], [T, .62]];
    return K.rekam(T, t => { const k = K.hermite(J, 1, t), w = K.sst(.15, 1.0, t), e = K.sst(2.35, 2.5, t) * (1 - K.sst(2.9, 3.05, t)) * .004 * Math.sin(2 * PI * 6 * t); atasDiam(K, t); pas({ pitch: -.14 + .2 * k, roll: -.12 * k, yaw: -.0 * k, buka: 0 }); tulang(K, .1 + .42 * k, -.44 * k, -.2 * k); kepala(K, -.16 * k + .1, .3 * k, .22 * k);
      const kr = cengkeramPaha(K, 'Right', .7);
      const S = K.P('LeftArm'), tj = K.V(RD[0] - .012, .085, RD[2] - .125), u = tj.clone().sub(S).normalize(), jg = .52 + .03 * K.sst(2.3, 2.5, t) * (1 - K.sst(2.95, 3.3, t)) - .07 * K.sst(3.0, T, t), uj = S.clone().addScaledVector(u, Math.min(jg + .06, tj.distanceTo(S)) + e);   // ujung jari pada garis bahu–radio
      const C = uj.clone().addScaledVector(u, -.095); diPaha(K, 'Left'); const kl = pegang(K, 'Left', C, K.V(-.1, -1, .2), u, { w, tebal: 0, mundur: .075, kepal: .12 - .1 * k, ibu: -.2, siku: [1, .2, -.5], busur: [.1, .1, 0] });
      K.pg = { Right: 1, Left: 0 }; return { sisa: 0, kurang: kr, ujung: kl, benda: [] }; }, { benda: [...kursi(), ...radio], ...JOK() }, { putaran: 0 }); };

  // ---------- 5. memaksa kendali meriam yang macet: memutar, tersangkut, disentak tiga kali, lalu didorong dengan bahu. 4 dtk ----------
  const YP = YK - .02, putarK = a => [0, 0, Math.sin(a / 2), Math.cos(a / 2)];
  RK.kendaliMacet = o => { const K = siap(), T = 4, pas = duduk(K); K.sikuBebas = true;
    const A = [[0, 0], [.25, .02], [.5, -.12], [.72, -.09], [1.35, .26], [1.44, .235], [1.7, .235], [1.86, .275], [2.02, .225], [2.18, .275], [2.34, .225], [2.5, .275], [2.66, .23], [3.0, .28], [3.6, .28], [T, .24]], D = [[0, 0], [1.2, .1], [1.42, .55], [1.7, .2], [2.6, .35], [3.05, 1], [3.55, 1], [T, .45]];   // A sudut kendali, D dorongan bahu
    const benda = [...kursi(), silinder(.016, .1, GELAP, 'gagang kendali kiri', { gerak: true, abaikan: TG }), silinder(.016, .1, GELAP, 'gagang kendali kanan', { gerak: true, abaikan: TG }), kotak([.24, .03, .06], null, BESI, 'kendali', { gerak: true, abaikan: TG }), kotak([.05, .05, .2], [0, YK - .05, ZKD + .14], BESI, 'lengan kendali', { abaikan: TG })];
    return K.rekam(T, t => { const a = K.hermite(A, 1, t), d = K.hermite(D, 1, t), e = K.sst(3.0, 3.1, t) * (1 - K.sst(3.5, 3.65, t)) * .01 * Math.sin(2 * PI * 7 * t); atasDiam(K, t); pas({ pitch: .02 + .07 * d, roll: .05 * a }); tulang(K, .3 + .14 * d + e, .22 * a + .08 * d, .25 * a); kepala(K, -.22 - .14 * d, -.2 * a, -.14 * d);
      const q = new T3.Quaternion(...putarK(a)), O = K.V(0, YP, ZKD), up = K.V(0, 1, 0).applyQuaternion(q); let kr = 0; const P = {}; for (const sd of SISI) { const s = sg(sd); P[sd] = K.V(s * .115, .03, 0).applyQuaternion(q).add(O); kr = Math.max(kr, batang(K, sd, P[sd], up.clone().negate(), { r: .016, kepal: .9, siku: [s * (1 + .2 * d), -.55, -.2] })); }
      const Q = [q.x, q.y, q.z, q.w], M = K.V(0, -.035, .015).applyQuaternion(q).add(O); K.pg = { Left: 1, Right: 1 }; return { sisa: 0, kurang: kr, benda: [...DIAM(2), ...SISI.map(sd => [P[sd].x, P[sd].y, P[sd].z, ...Q]), [M.x, M.y, M.z, ...Q], []] }; }, { benda, ...JOK() }, { putaran: 0 }); };

  // ---------- 6. merunduk kaget tanpa senapan: sesuatu lewat rendah di atas kepala; satu tangan melindungi kepala. 2,4 dtk ----------
  RK.rundukKaget = o => { const K = siap(), T = 2.4; K.sikuBebas = true; const J = [[0, 0], [.1, 0], [.52, 1.06], [.74, .98], [1.25, 1], [T, .3]];
    return K.rekam(T, (t, tr) => { const j = K.hermite(J, 1, t), w = K.sst(.06, .58, t), ik = K.sst(.55, 1.5, t); atasDiam(K, t); K.pinggul([.0, K.pinggulDiam - .01 - .23 * j - tr, K._hz0 - .09 * j], 0, .3 * j); tulang(K, .3 * j, 0, .12 * j); K.putar('RightShoulder', [0, 0, 1], -.3 * w); kepala(K, -1.05 * j, K.mix(-.22, .3, ik) * j, 0); let s = 0;
      for (const sd of SISI) { const k = sd === 'Left', f = K.tapak(sd, sg(sd) * (K.lebarKaki + .05), k ? .09 : -.1, k ? .05 : -.3); s = Math.max(s, K.kaki(sd, f.p, { yaw: f.yaw, a: f.a, lutut: k ? [.25, .2, 1] : [-.45, .2, 1] })); }
      const H = K.P('Head'), C = H.clone().add(K.V(-.1, .235, .15)).add(K.V(0, -.02, 0));
      const kr = pegang(K, 'Right', C, [.6, -.35, -.7], [.45, .9, -.05], { w, tebal: .02, kepal: .18, ibu: .1, siku: [-1, -.6, .1], busur: [-.1, .0, .12] });
      const G = K.P('LeftArm').add(K.V(.2, -.2, .3)), kl = pegang(K, 'Left', G, [.1, -1, .25], [-.1, .35, 1], { w: w * .95, tebal: .03, kepal: .1, ibu: .1, siku: [1, -.7, -.3] }); return { sisa: s, kurang: kr }; }, {}); };

  // ---------- 7–8. peluncur roket panggul ----------
  // asal = titik asal GLB meriam-panggul-64: gagang belakang z 0, gagang depan z .19, tabung setinggi .255
  const PB = [[[.012, .012, .012], [0, .25, 0], 'titik asal peluncur', { uji: false }], [null, [0, .255, .05], 'tabung', { r: .06, l: 1.06, abaikan: '.*(Shoulder|Arm|Hand.*)' }], [[.03, .1, .036], [0, .155, -.005], 'gagang belakang', {}], [[.03, .1, .036], [0, .16, .19], 'gagang depan', {}], [[.05, .05, .14], [0, .185, -.16], 'sandaran bahu', { abaikan: '.*(Shoulder|Arm|Spine2)' }], [[.04, .05, .17], [-.06, .345, .02], 'teropong', {}]];
  const KKI = [-1, 1].map(s => [[0, .21, .11], [s * .1, .005, .11]]);
  const peluncur = () => [...PB.map(([u, , nama, o]) => u ? kotak(u, null, nama === 'teropong' ? GELAP : BESI, nama, { gerak: true, abaikan: TG, ...o }) : silinder(o.r, o.l, BESI, nama, { gerak: true, abaikan: o.abaikan })), ...KKI.map(() => silinder(.009, .23, GELAP, 'kaki peluncur', { gerak: true, abaikan: TG }))];
  const peluncurDi = (K, G, Q) => [...PB.map(([u, p, nama]) => { const P = nama === 'titik asal peluncur' ? G.clone() : K.V(...p).applyQuaternion(Q).add(G), q = u ? Q : Q.clone().multiply(new T3.Quaternion(...QZ)); return [P.x, P.y, P.z, q.x, q.y, q.z, q.w]; }),
    ...KKI.map(([a, b]) => { const A = K.V(...a), B = K.V(...b), P = A.clone().add(B).multiplyScalar(.5).applyQuaternion(Q).add(G), q = Q.clone().multiply(new T3.Quaternion(...qArah(B.sub(A)))); return [P.x, P.y, P.z, q.x, q.y, q.z, q.w]; })];
  const genggamP = (K, sd, G, Q, o = {}) => batang(K, sd, K.V(0, sd === 'Right' ? .155 : .158, sd === 'Right' ? -.005 : .19).applyQuaternion(Q).add(G), K.V(0, -1, 0).applyQuaternion(Q), { r: .017, tebal: .024, kepal: .85, siku: sd === 'Right' ? [-.75, -1, -.2] : [.35, -1, .1], ...o });
  const KK = K => ({ Left: K.tapak('Left', K.lebarKaki + .03, .2, -.05), Right: K.tapak('Right', -K.lebarKaki - .05, -.2, -.75) });
  const dibahu = (K, n = 0) => K.P('RightArm').add(K.V(-.035, .062 - .19 - .002, .135)), YW = -.5;
  // badan waktu membidik: k 0 tegak .. 1 membidik penuh
  const badanBidik = (K, k, n, tr) => { tulang(K, .05 * k + .012 * n, -.03 * k, YW * .35 * k); kepala(K, .05 * k, -YW * .98 * k, -.06 * k); };
  RK.bidikPeluncur = o => { const K = siap(), T = 4; K.sikuBebas = true; const F = KK(K);
    return K.rekam(T, (t, tr) => { const a = 2 * PI * t / T, n = Math.sin(a), m = Math.sin(a + .8); atasDiam(K, 0); K.pinggul([.004 * m, K.pinggulDiam - .055 - tr, K._hz0 + .02], YW * .65, .05); badanBidik(K, 1, n); let s = 0; for (const sd of SISI) s = Math.max(s, K.kaki(sd, F[sd].p, { yaw: F[sd].yaw, a: F[sd].a }));
      const G = dibahu(K), Q = K.rotX(-.004 * n).multiply(K.rotY(.006 * m)), kr = Math.max(genggamP(K, 'Right', G, Q), genggamP(K, 'Left', G, Q)); K.pg = { Left: 1, Right: 1 }; return { sisa: s, kurang: kr, benda: peluncurDi(K, G, Q) }; }, { benda: peluncur(), jenis: 'siklus' }); };
  RK.angkatPeluncur = o => { const K = siap(), T = 3.4; K.sikuBebas = true; const F = KK(K), G0 = K.V(-.1, -.03, .5), Q0 = K.rotY(.6).multiply(K.rotX(-.31));
    return K.rekam(T, (t, tr) => { const j = K.sst(.1, .85, t) * (1 - K.sst(1.25, 2.4, t)), k = K.sst(1.5, 2.6, t), w = K.sst(.2, .95, t), u = K.sst(1.05, 2.45, t); atasDiam(K, t); K.pinggul([.0, K.pinggulDiam - .02 - .035 * k - .43 * j - tr, K._hz0 + .02 * k - .02 * j], YW * .65 * (.45 + .55 * k), .62 * j + .05 * k); tulang(K, .7 * j, 0, 0); badanBidik(K, k, 0); kepala(K, -.35 * j); let s = 0;
      for (const sd of SISI) { const f = F[sd], aj = sd === 'Right' ? .45 * j : 0; s = Math.max(s, K.kaki(sd, aj ? K.putarBola(sd, f.p, f.yaw, aj, f.a) : f.p, { yaw: f.yaw, a: f.a + aj, j: f.a, lutut: sd === 'Left' ? [.3, .2, 1] : [-.7, .2, .8] })); }
      const GB = dibahu(K), uz = K.sst(1.25, 2.4, t), G = K.V(K.mix(G0.x, GB.x, K.sst(1.05, 1.9, t)) - .09 * Math.sin(PI * u), K.mix(G0.y, GB.y, u), K.mix(G0.z, GB.z, uz) + .03 * Math.sin(PI * u)), Q = Q0.clone().slerp(K.rotX(0), K.sst(1.3, 2.4, t)).multiply(K.rotX(-.22 * Math.sin(PI * u))); let kr = 0; for (const sd of SISI) kr = Math.max(kr, genggamP(K, sd, G, Q, { w, busur: [sg(sd) * .06, .06, .05] }));
      K.pg = { Left: w, Right: w }; return { sisa: s, kurang: kr, benda: peluncurDi(K, G, Q) }; }, { benda: peluncur() }); };

  for (const f of ['dudukPingsan', 'jatuhPingsan', 'guncangBahu', 'tarikKakiJepit', 'raihLantaiDuduk', 'kendaliMacet', 'rundukKaget', 'bidikPeluncur', 'angkatPeluncur']) { const g = RK[f]; RK[f] = o => { jauh.Left = jauh.Right = 0; const r = g(o); r.meta.manusia = { tebal: .03, ...r.meta.manusia }; r.catat = 'lengan kurang ' + SISI.map(s => (jauh[s] * 100).toFixed(1) + '@' + (jauh['t' + s] ?? 0).toFixed(1)).join('/') + ' cm '; return r; }; }
})();
