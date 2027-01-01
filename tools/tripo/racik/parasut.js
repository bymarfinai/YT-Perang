/* Resep gerak racikan kelompok 11 "parasut" (tanpa kredit Tripo): paket 3 dari docs/GERAK-060-077.md.
   Titik asal = lantai di bawah pinggul waktu diam, tokoh menghadap +z. Tali ada di meta 'benda' (meter), tangan menyusul. Alat tangan dari usung.js (__RKtangan). */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, PI = Math.PI, { siap, pegang, kepala, atasDiam, kotak, silinder, qArah, sg, SISI, jauh } = window.__RKtangan;
  const TALI = '#cfc8b0', PG = '(Left|Right)(Hand|ForeArm)';
  // batang dari titik A ke B sebagai isi 'benda' [x, y, z, q]
  const batang = (A, B) => { const m = A.clone().add(B).multiplyScalar(.5); return [m.x, m.y, m.z, ...qArah(B.clone().sub(A))]; };
  // tungkai tergantung bebas: ayun = sudut depan/belakang, buka = ke samping (rad), tekuk = 0 lurus .. 1
  const gantungKaki = (K, sd, q, ayun, buka, tekuk, tukik) => { const L = (K.panjang[sd][0] + K.panjang[sd][1]) * (.985 - .16 * tekuk), U = K.P(sd + 'UpLeg'), d = K.V(sg(sd) * Math.sin(buka), -1, Math.sin(ayun)).normalize().applyQuaternion(q);
    K.kaki(sd, U.addScaledVector(d, L), { yaw: sg(sd) * .16, a: tukik, lutut: K.V(sg(sd) * .2, .1, 1).applyQuaternion(q) }); };

  // ---------- 1. tergantung di parasut; 2. tergantung di tali derek helikopter. Berulang 3 dtk ----------
  RK.gantung = o => { const K = siap(), T = 3, H = .6, derek = o.di === 'derek', PV = K.V(0, 5.2 + H, 0); K.sikuBebas = true;
    const benda = derek ? [silinder(.009, 3.2, '#4a4d50', 'tali derek', { gerak: true, abaikan: PG }), kotak([.035, .08, .035], null, '#8a5a1e', 'pengait', { gerak: true, uji: false }), ...['kiri', 'kanan'].map(x => silinder(.015, .46, '#b8862f', 'sabuk angkat ' + x, { gerak: true, uji: false })), kotak([.4, .07, .025], null, '#b8862f', 'sabuk punggung', { gerak: true, uji: false })]
      : ['kiri', 'kanan'].map(x => silinder(.013, 1.15, TALI, 'tali bahu ' + x, { gerak: true, abaikan: PG + '|(Left|Right)(Shoulder|Arm)|Spine2' }));
    const meta = { benda, jenis: 'siklus', tanpaPijak: true, lubang: [[-9, 9, -9, 9]] };
    return K.rekam(T, t => { const f = 2 * PI * t / T, ay = derek ? .022 : .034, rol = ay * Math.sin(f), pit = ay * .7 * Math.sin(f + 1.3), q = K.rotX(pit).multiply(K.rotZ(rol)), M = p => p.clone().sub(PV).applyQuaternion(q).add(PV), pt = (x, y, z) => M(K.V(x, y + H, z)), condong = derek ? -.14 : -.03;
      atasDiam(K, t, T); K.pinggul(M(K.V(0, K.pinggulDiam + H, derek ? .015 : 0)), 0, pit + condong, rol);
      kepala(K, (derek ? -.12 : .2) + .03 * Math.sin(f + .6), (derek ? -.3 : .16) + .1 * Math.sin(f + .4), .03 * Math.sin(f + 2));
      for (const sd of SISI) { const k = sd === 'Left', lb = f - .7 - (k ? 0 : .5); gantungKaki(K, sd, q, (k ? .2 : .03) + (derek ? .12 : 0) + .1 * Math.sin(lb), .08 - .05 * Math.sin(lb + 1) * sg(sd), (k ? .55 : .25) + .12 * Math.sin(lb), .55 + .08 * Math.sin(lb)); }
      if (derek) { const zt = .285, C = y => pt(0, y, zt);
        const kr = pegang(K, 'Right', C(1.235), K.V(.55, 0, .8).applyQuaternion(q), K.V(.8, .15, -.4), { r: .01, siku: [-1, -.8, .1], kepal: .8 }), kl = pegang(K, 'Left', C(1.12), K.V(-.55, 0, .8).applyQuaternion(q), K.V(-.8, .15, -.4), { r: .01, siku: [1, -.8, .1], kepal: .8 });
        K.pg = { Left: 1, Right: 1 }; const kt = C(1.02), kp = C(1.03), pg = pt(0, 1.0, -.135);
        return { sisa: 0, kurang: Math.max(kr, kl), benda: [batang(C(1.03), C(4.23)), [kp.x, kp.y, kp.z, q.x, q.y, q.z, q.w], batang(kt, pt(.2, 1.0, -.13)), batang(kt, pt(-.2, 1.0, -.13)), [pg.x, pg.y, pg.z, q.x, q.y, q.z, q.w]] }; }
      const isi = []; let s = 0; for (const sd of SISI) { const x = sg(sd), a = pt(x * .16, 1.17, -.01), b = pt(x * .83, 2.1, -.01), d = b.clone().sub(a).normalize(); isi.push(batang(a, b));
        s = Math.max(s, pegang(K, sd, a.clone().addScaledVector(d, .27 + (sd === 'Left' ? .02 : 0)), K.V(-x * .55, .1, -.8).applyQuaternion(q), d.clone().cross(K.V(0, 0, 1)).multiplyScalar(-x).add(K.V(0, .75, .2)), { r: .013, siku: [x, -.35, .25], kepal: .75 })); }
      K.pg = { Left: 1, Right: 1 }; return { sisa: 0, kurang: s, benda: isi }; }, meta, { putaran: 0 }); };

  // ---------- 3. melompat dari pintu pesawat: merunduk di ambang, melangkah keluar, jatuh meringkuk. 2 dtk (jatuh bebas 0,9 dtk, sekitar 4 m) ----------
  RK.lompatPintu = o => { const K = siap(), T = 2, ZP = .16, XK = .46, TL = 1.08, lb = K.lebarKaki; K.sikuBebas = true;
    const KS = '#6d7265', benda = [kotak([.06, 1.6, .06], [XK, .8, ZP - .03], KS, 'kusen kiri'), kotak([.06, 1.6, .06], [-XK, .8, ZP - .03], KS, 'kusen kanan', { abaikan: 'Right(Hand|ForeArm)' }), kotak([.98, .08, .06], [0, 1.64, ZP - .03], KS, 'kusen atas'), kotak([1.6, .05, 1.4], [0, -.025, ZP - .7], '#59605a', 'lantai pesawat', { uji: false })];
    const meta = { benda, tanpaPijak: true, lubang: [[-9, 9, ZP, 99]] }, Y = [[0, -.2], [.35, -.215], [.75, -.25], [TL, -.2]], Z = [[0, -.36], [.4, -.34], [.75, -.17], [TL, .16]], v = 1.45;
    const R1 = K.langkah('Right', { x: -lb, z: -.38, yaw: 0 }, [{ t0: .3, t1: .62, ke: { x: -lb, z: ZP - .16, yaw: 0 }, tinggi: .06 }]), L1 = K.langkah('Left', { x: lb, z: -.2, yaw: 0 }, []);
    return K.rekam(T, (t, turun) => { const j = Math.max(0, t - TL), u = K.sst(TL - .05, TL + .5, t), hy = K.pinggulDiam + (j ? K.hermite(Y, 1, TL) + .35 * j - 4.9 * j * j : K.hermite(Y, 1, t) - turun), hz = j ? K.hermite(Z, 1, TL) + v * j : K.hermite(Z, 1, t);
      atasDiam(K, 0); const cd = K.mix(.5 + .06 * Math.sin(PI * K.sst(0, .6, t)), .72, K.sst(.6, TL, t)) + .22 * j; K.pinggul([0, hy, hz], 0, cd, .05 * u); K.putar('Spine1', [1, 0, 0], .12 + .2 * u); K.putar('Spine2', [1, 0, 0], .1 + .16 * u);
      kepala(K, K.mix(-.42, .12, u), .18 * K.sst(0, .3, t) * (1 - K.sst(.4, .7, t))); const q = K.rotX(cd); let s = 0;
      // kaki kiri melangkah ke udara lebih dulu, kaki kanan menolak di tepi, lalu keduanya ditarik ke badan
      for (const [sd, F, tl] of [['Left', L1, .68], ['Right', R1, TL + .02]]) { const w = K.sst(tl, tl + (sd === 'Left' ? .4 : .22), t), ft = F(Math.min(t, tl)); const U = K.P(sd + 'UpLeg'), Lg = K.panjang[sd][0] + K.panjang[sd][1];
        const udara = U.clone().addScaledVector(K.V(sg(sd) * .1, K.mix(-1, -.95, u), K.mix(sd === 'Left' ? .75 : -.2, .28, u)).normalize().applyQuaternion(K.rotX(cd * .55 * u)), Lg * K.mix(.9, .62, u)), P = ft.p.clone().lerp(udara, w); if (w < 1 && t < TL) P.y += .09 * Math.sin(PI * w) * (sd === 'Left' ? 1 : 0); if (sd === 'Right' && t >= TL) P.y += .16 * Math.sin(PI * K.sst(TL, TL + .4, t));
        const lu = K.V(sg(sd) * .25, .3, 1).applyQuaternion(K.rotX(cd * .3)); const r = K.kaki(sd, P, { yaw: K.mix(ft.yaw, sg(sd) * .1, w), a: K.mix(ft.a || 0, .5 + cd * .5, w), lutut: lu }); if (t < tl) s = Math.max(s, r); }
      // tangan kanan di kusen sampai badan keluar, tangan kiri di dada; sesudahnya keduanya memeluk dada
      const D = K.P('Spine2'), dp = K.V(0, 0, 1).applyQuaternion(K.rotX(cd + .3)), at = K.V(0, 1, 0).applyQuaternion(K.rotX(cd + .3)), dada = K.terjauh(/^(Spine1|Spine2)$/, dp, P => Math.abs(P.x) < .1).d, tt = (x, y) => D.clone().addScaledVector(dp, dada - D.dot(dp)).addScaledVector(at, y).add(K.V(x, 0, 0));
      pegang(K, 'Left', tt(.02, .035).addScaledVector(dp, .02), dp.clone().negate(), K.V(-1, 0, 0).addScaledVector(at, .25), { tebal: .035, siku: K.V(1, 0, 0).addScaledVector(at, -.8), kepal: .35 });
      const w = K.sst(TL - .56, TL - .01, t), Kn = K.V(-XK + .02, .92, ZP - .05), B = tt(-.01, -.05).addScaledVector(dp, .02), C = Kn.clone().lerp(B, w).addScaledVector(dp, .03 * w + .16 * Math.sin(PI * w)), n = K.V(-.3, 0, 1).lerp(dp.clone().negate(), w).addScaledVector(K.V(0, 0, -1), .5 * Math.sin(PI * w)), kr = pegang(K, 'Right', C, n, K.V(-.35, .9, .1).lerp(K.V(1, 0, 0).addScaledVector(at, .2), w), { tebal: .035, siku: K.V(-1, -.4, -.4).lerp(K.V(-1, 0, 0).addScaledVector(at, -.8), w), kepal: K.mix(.55, .35, w) });
      K.pg = { Left: 1, Right: 1 }; K.erat = { Left: w, Right: Math.max((1 - w) ** 3, w ** 3) }; return { sisa: s, kurang: kr }; }, meta, { putaran: 2 }); };

  // ---------- 4. melepas tali parasut lalu lari: dua tangan ke gesper dada, tali didorong lepas dari bahu, lalu tiga langkah lari. 2,8 dtk ----------
  RK.lepasParasut = o => { const K = siap(), T = 2.76, lb = K.lebarKaki * .95, P0 = (s, z) => ({ x: sg(s) * lb * 1.15, z, yaw: sg(s) * .12 }), P1 = (s, z) => ({ x: sg(s) * lb * .8, z, yaw: 0 }), A = 1.5, S = .3; K.sikuBebas = true;
    const kaki = { Right: K.langkah('Right', P0('Right', -.06), [{ t0: A, t1: A + .32, ke: P1('Right', .36), tinggi: .1 }, { t0: A + .62, t1: A + .96, ke: P1('Right', 1.42), tinggi: .16, dorong: .26 }]), Left: K.langkah('Left', P0('Left', .06), [{ t0: A + .3, t1: A + .64, ke: P1('Left', .86), tinggi: .14, dorong: .22 }, { t0: A + .9, t1: A + 1.3, ke: P1('Left', 2.02), tinggi: .16, dorong: .26 }]) };
    const kz = [[0, 0], [A - .1, .01], [A + .3, .17], [A + .62, .6], [A + .94, 1.12], [T, 1.68]], ky = [[0, -.05], [.4, -.07], [1.1, -.05], [A, -.09], [A + .4, -.07], [T, -.07]];
    const benda = [...['kiri', 'kanan'].map(x => silinder(.017, .3, TALI, 'tali bahu ' + x, { gerak: true, uji: false })), kotak([.06, .05, .02], null, '#8d9094', 'gesper', { gerak: true, uji: false })];
    return K.rekam(T, (t, turun) => { const w = K.sst(A - .1, A + .5, t), R2 = K.lari((t - A) / .63), u1 = K.sst(.1, .5, t), u2 = K.sst(.95, 1.35, t), u3 = K.sst(1.38, 1.7, t), sentak = Math.exp(-(((t - .82) / .06) ** 2));
      K.terap(K.campur(K.diam, R2, n => K.LENGAN.test(n) ? w * .85 : w * .6, n => K.ATAS.test(n))); K.pinggul([0, K.pinggulDiam + K.hermite(ky, 1, t) - turun, K.hermite(kz, 1, t)], 0, .06 + .2 * w + .03 * sentak);
      kepala(K, .3 * u1 * (1 - K.sst(.85, 1.15, t)) - .12 * w, .5 * K.sst(.95, 1.25, t) * (1 - K.sst(1.4, 1.75, t))); let s = 0; for (const sd of SISI) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
      const q = K.wq('Spine2').clone().multiply(K._qs2 ??= (() => { const h = K.ambil(), hp = K.B.Hips.position.clone(); K.terap(K.diam); const r = K.wq('Spine2').clone().invert(); K.terap(h); K.B.Hips.position.copy(hp); K.segar(); return r; })()), D = K.P('Spine2'), L = (x, y, z) => K.V(x, y, z).applyQuaternion(q).add(D), dep = K.terjauh(/^(Spine1|Spine2)$/, K.V(0, 0, 1).applyQuaternion(q), P => Math.abs(P.x) < .08), zd = dep.d - D.dot(K.V(0, 0, 1).applyQuaternion(q)), isi = [], pg = {};
      for (const sd of SISI) { const x = sg(sd), ge = L(x * .03, -.05, zd + .045), bh = L(x * .1, .13, zd - .02), lp = L(x * .4, -.12, .02), jt = K.V(x * .3, .02, -.3), J = ge.clone().lerp(bh, .45);
        // telapak: di gesper → menggenggam tali di dada → mendorongnya ke luar bahu
        const C = L(x * .055, -.05, zd + .068 + .012 * sentak).lerp(J.clone().add(K.V(x * .03, 0, .045)), K.sst(.88, 1.0, t)).lerp(lp, u2).add(K.V(0, 0, .1 * Math.sin(PI * u2))), n = K.V(-x * .75, 0, -1).lerp(K.V(x * .2, -1, -.1), u2), jr = K.V(-x * .7, .75, 0).lerp(K.V(x * .5, -.2, 1), u2);
        const wt = u1 * (1 - K.sst(1.35, 1.72, t)); pegang(K, sd, C, n, jr, { w: wt, tebal: .035, siku: [x, -.3, -.1], kepal: .55, busur: [x * .05, 0, .1] });
        // tali: di dada, lalu ikut tangan, lalu jatuh ke tanah
        const a1 = ge.clone().lerp(C, u2).lerp(jt, u3), b1 = bh.clone().lerp(C.clone().add(K.V(x * .06, .24, -.1)), u2).lerp(jt.clone().add(K.V(x * .2, 0, .2)), u3); if (u2 > 0 && u3 >= 0 && t > 1.36) { const Q = K._jt[sd]; a1.copy(Q[0]).lerp(jt, u3); b1.copy(Q[1]).lerp(jt.clone().add(K.V(x * .2, 0, .2)), u3); const g = 1 - (1 - u3) ** .7; a1.y = K.mix(Q[0].y, .02, u3 * u3 * .4 + g * .6); b1.y = K.mix(Q[1].y, .02, u3 * u3 * .4 + g * .6); } else (K._jt ??= {})[sd] = [a1.clone(), b1.clone()];
        isi.push(batang(a1, b1)); pg[sd] = wt; if (sd === 'Left') { const g = L(0, -.05, zd + .045).lerp(a1, u2); isi.gs = [g.x, g.y, g.z, q.x, q.y, q.z, q.w]; } }
      K.pg = pg; return { sisa: s, benda: [...isi, isi.gs] }; }, { benda, pindahKe: 'tripo:run' }, { putaran: 2 }); };
  for (const f of ['gantung', 'lompatPintu', 'lepasParasut']) { const g = RK[f]; RK[f] = o => { jauh.Left = jauh.Right = 0; const r = g(o); r.catat = 'lengan kurang ' + SISI.map(s => (jauh[s] * 100).toFixed(1) + '@' + (jauh['t' + s] ?? 0).toFixed(1)).join('/') + ' cm'; return r; }; }
})();
