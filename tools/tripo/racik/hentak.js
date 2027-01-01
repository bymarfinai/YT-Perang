/* Resep gerak racikan kelompok 12 "hentakan" (tanpa kredit Tripo): paket 4 dari docs/GERAK-060-077.md.
   Titik asal = lantai di bawah pinggul waktu diam, tokoh menghadap +z. Dinding dan kursi ada di meta 'benda' (meter). Alat tangan dari usung.js (__RKtangan).
   Urutan tenaganya sama di semua klip: pinggul didorong dulu, dada menyusul, kepala dan lengan paling akhir; itu yang membuat badannya kelihatan berat. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, PI = Math.PI, { siap, pegang, kepala, atasDiam, kotak, sg, SISI } = window.__RKtangan;
  const BAJA = '#5d666b', PG = '(Left|Right)(Hand|ForeArm|Arm|Shoulder)';
  const tulangBelakang = (K, p, r = 0, y = 0) => { for (const [n, f] of [['Spine', .3], ['Spine1', .35], ['Spine2', .35]]) { if (p) K.putar(n, [1, 0, 0], p * f); if (r) K.putar(n, [0, 0, 1], r * f); if (y) K.putar(n, [0, 1, 0], y * f); } };
  // lengan bebas: tangan di titik relatif bahu (x ke luar badan, y, z), siku ke bawah-belakang
  const lepas = (K, sd, p, o = {}) => { const S = K.P(sd + 'Arm'), P = S.add(K.V(sg(sd) * p[0], p[1], p[2])); return K.tangan(sd, P, { w: o.w ?? 1, siku: o.siku || [sg(sd) * .5, -.8, -.5], q: o.q }); };
  // telapak terbuka di permukaan: jempol (dan jari) yang menjorok ke arah permukaan (n) diputar ke bidang telapak
  const rata = (K, sd, n, w = 1) => { const N = K.V(...n).normalize(); for (const [j, mk] of [['Thumb', .95], ['Index', .5], ['Middle', .5], ['Ring', .5], ['Pinky', .5]]) { const b = K.B[sd + 'Hand' + j + '1'], u = K.B[sd + 'Hand' + j + '4'] ? j + '4' : j + '3'; if (!b) continue; const d = K.P(sd + 'Hand' + u).sub(K.P(sd + 'Hand' + j + '1')), a = Math.asin(Math.max(-1, Math.min(1, d.clone().normalize().dot(N)))) + .1; if (a <= 0) continue;
    K.R.A.putarSumbu(b, d.cross(N).normalize(), -Math.min(mk, a) * w); K.segar(); } };
  const kaki1 = (K, x0, z0) => sd => ({ x: sg(sd) * K.lebarKaki + x0, z: z0, yaw: 0 });

  // ---------- 1. terhempas ke samping sampai bahu dan punggung tangan kena dinding, lalu bertumpu. Dinding di kiri (+x). 2,4 dtk ----------
  RK.hempasSamping = o => { const K = siap(), T = 2.4, XW = .86, A = kaki1(K, 0, 0), lb = K.lebarKaki; K.sikuBebas = true;
    const benda = [kotak([.14, 2.1, 1.8], [XW + .07, 1.05, 0], BAJA, 'dinding baja')], meta = { benda };
    const kaki = { Left: K.langkah('Left', A('Left'), [{ t0: .3, t1: .6, ke: { x: lb + .34, z: .03, yaw: 0 }, tinggi: .07, jenis: 'samping' }]), Right: K.langkah('Right', A('Right'), [{ t0: .58, t1: .92, ke: { x: .1, z: -.06, yaw: 0 }, tinggi: .06, jenis: 'samping' }]) };
    const X = [[0, 0], [.18, 0], [.42, .15], [.72, .44], [.95, .435], [1.4, .41], [T, .4]], Y = [[0, 0], [.2, -.015], [.45, -.05], [.78, -.1], [1.15, -.07], [1.7, -.04], [T, -.04]], RL = [[0, 0], [.2, .0], [.42, .13], [.66, -.05], [.85, -.13], [1.2, -.09], [T, -.07]], RB = [[0, 0], [.22, 0], [.46, .2], [.74, -.02], [.95, -.07], [1.35, -.03], [T, -.03]], KR = [[0, 0], [.26, 0], [.5, .3], [.72, .12], [.9, -.14], [1.15, -.04], [1.6, .03], [T, 0]];
    return K.rekam(T, (t, tr) => { const h = (Kc, i = 1) => K.hermite(Kc, i, t); atasDiam(K, t); K.pinggul([h(X), K.pinggulDiam + h(Y) - tr, 0], 0, .05 + .1 * K.sst(.3, .9, t) * (1 - .5 * K.sst(1.2, 2, t)), h(RL)); tulangBelakang(K, .08 * K.sst(.4, .9, t), h(RB));
      kepala(K, .12 * K.sst(.5, .8, t) * (1 - K.sst(1.1, 1.7, t)), -.3 * K.sst(1.3, 1.9, t), h(KR)); let s = 0; for (const sd of SISI) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
      // kiri: naik menyambut dinding, telapak menahan. kanan: terlempar ke samping karena tertinggal, lalu turun
      const w = K.sst(.3, .68, t), S = K.P('LeftArm'), kr = pegang(K, 'Left', K.V(XW - .012, S.y - .16, S.z + .3), [1, 0, 0], [0, -.2, 1], { w, tebal: .05, siku: [-.05, -1, -.7], kepal: 0, ibu: 0, busur: [-.085, 0, .1] }); rata(K, 'Left', [1, 0, 0], w); K.pg = { Left: w }; K.erat = { Left: w ** 3 };
      const u = K.sst(.26, .55, t) * (1 - K.sst(.72, 1.35, t)); if (u > 0) lepas(K, 'Right', [.34, -.14, .1], { w: u }); K.genggam('Right', .2, .2);
      return { sisa: s, kurang: kr }; }, meta); };

  // ---------- 2. terhempas ke belakang sampai punggung kena dinding, lutut melipat, dua telapak menahan di dinding. 2,4 dtk ----------
  RK.hempasBelakang = o => { const K = siap(), T = 2.4, ZW = -.86, A = kaki1(K, 0, 0); K.sikuBebas = true;
    const benda = [kotak([1.8, 2.1, .14], [0, 1.05, ZW - .07], BAJA, 'dinding baja')], meta = { benda };
    const L = sd => ({ x: sg(sd) * (K.lebarKaki + .055), yaw: sg(sd) * .14 });
    const kaki = { Right: K.langkah('Right', A('Right'), [{ t0: .3, t1: .58, ke: { ...L('Right'), z: -.42 }, tinggi: .07, jenis: 'mundur' }]), Left: K.langkah('Left', A('Left'), [{ t0: .52, t1: .86, ke: { ...L('Left'), z: -.3 }, tinggi: .07, jenis: 'mundur' }]) };
    const Z = [[0, 0], [.18, .01], [.42, -.2], [.74, -.575], [1.0, -.555], [1.5, -.56], [T, -.56]], Y = [[0, 0], [.2, -.02], [.5, -.06], [.8, -.13], [1.15, -.17], [1.7, -.13], [T, -.12]], PT = [[0, 0], [.2, .02], [.42, .3], [.72, .02], [.95, -.04], [1.4, .02], [T, .02]], PB = [[0, 0], [.22, .0], [.48, .32], [.76, .0], [.98, .08], [1.5, .12], [T, .1]], KP = [[0, 0], [.24, 0], [.5, .34], [.78, -.16], [.98, .3], [1.3, .2], [1.8, .05], [T, .02]];
    return K.rekam(T, (t, tr) => { const h = Kc => K.hermite(Kc, 1, t); atasDiam(K, t); K.pinggul([0, K.pinggulDiam + h(Y) - tr, K._hz0 + h(Z)], 0, h(PT)); tulangBelakang(K, h(PB)); kepala(K, h(KP), .15 * K.sst(1.4, 2, t));
      let s = 0; for (const sd of SISI) s = Math.max(s, K.pijak(sd, kaki[sd](t), { lutut: [sg(sd) * .02, .2, 1] }));
      // lengan tertinggal di depan waktu badan terdorong, lalu terbanting ke dinding di samping badan
      let kr = 0; const u = K.sst(.24, .5, t), w = K.sst(.5, .84, t); for (const sd of SISI) { if (u > 0) lepas(K, sd, [.05, -.3, .36], { w: u }); K.genggam(sd, .2, .2); const S = K.P(sd + 'Arm'); kr = Math.max(kr, pegang(K, sd, K.V(S.x + sg(sd) * .2, S.y - .31, ZW), [0, 0, -1], [sg(sd) * .5, -.85, 0], { w, tebal: .05, siku: [sg(sd), -.1, -.2], kepal: 0, ibu: 0, busur: [sg(sd) * .16, 0, 0] })); rata(K, sd, [0, 0, -1], w); }
      K.pg = { Left: w, Right: w }; K.erat = { Left: w ** 3, Right: w ** 3 }; return { sisa: s, kurang: kr }; }, meta); };

  // ---------- 3. terangkat dari lantai lalu jatuh berlutut, dua tangan menahan di lantai. 2,6 dtk. Melayang 0,42 dtk (jatuh bebas) ----------
  RK.hempasAngkat = o => { const K = siap(), T = 2.6, T0 = .3, TD = .74, g = 9.8, V0 = g * (TD - T0) / 2, lb = K.lebarKaki * 1.05;
    const YK = [[TD, 0], [TD + .1, -.14], [1.05, -.33], [1.3, -.395], [T, -.4]], ZP = [[0, 0], [T0, 0], [TD, .06], [1.05, .28], [1.3, .36], [T, .36]], PT = [[0, 0], [T0, .03], [.55, .2], [TD, .22], [1.0, .62], [1.35, 1.3], [1.9, 1.25], [T, 1.23]], KP = [[0, 0], [T0, -.02], [.5, .25], [TD, .05], [.95, .42], [1.3, -.1], [1.8, -.5], [T, -.6]];
    return K.rekam(T, (t, tr) => { const j = Math.min(t, TD) - T0, naik = j > 0 && t < TD ? V0 * j - g * j * j / 2 : 0, h = Kc => K.hermite(Kc, 1, t), wk = K.sst(TD - .04, 1.14, t); let s = 0, ang = 0;
      for (let u = 0; u < 3; u++) { atasDiam(K, t); K.pinggul([0, K.pinggulDiam - .01 + naik + (t > TD ? K.hermite(YK, 1, t) : 0) - tr + ang, K._hz0 + h(ZP)], 0, h(PT)); tulangBelakang(K, .12 * K.sst(T0, .6, t) + .28 * K.sst(.9, 1.3, t)); kepala(K, h(KP));
        const ud = K.sst(T0, T0 + .16, t) * (1 - K.sst(TD - .14, TD, t)); s = 0;
        for (const sd of SISI) { const k = sd === 'Left', zj = k ? .05 : -.02, aT = 1.42 * wk, tj = K.V(sg(sd) * lb, K.a0s[sd] + K.ujung[sd].y, zj + K.ujung[sd].z), F = K.tapak(sd, sg(sd) * lb, K.mix(0, zj, K.sst(T0, TD, t)), 0);
          const P = tj.clone().sub(K.ujung[sd].clone().applyQuaternion(K.rotX(aT))); P.z += F.p.z - zj; P.y += naik * (t < TD ? 1 : 0) * (k ? .95 : 1.05) + .05 * ud; P.z -= (k ? .1 : .2) * ud;
          const r = K.kaki(sd, P, { yaw: 0, a: K.mix((k ? .3 : .55) * ud, aT, wk), j: -.05 * wk, lutut: K.V(sg(sd) * .12, -.5 * wk, 1) }); if (t < T0 || t > TD) s = Math.max(s, r); }
        if (wk < .5) break; const lo = K.terendah(/^(Left|Right)(Leg|UpLeg|ToeBase|Foot)$/); if (lo >= .003) break; ang += .005 - lo; }
      const u = K.sst(T0 - .04, T0 + .22, t) * (1 - K.sst(.82, 1.1, t)), w = K.sst(.84, 1.24, t); let kr = 0; for (const sd of SISI) { if (u > 0) lepas(K, sd, [.33, .02, .2], { w: u }); K.genggam(sd, .15, .2); kr = Math.max(kr, pegang(K, sd, K.V(sg(sd) * .23, 0, .72 + (sd === 'Left' ? .05 : 0)), [0, -1, 0], [sg(sd) * .15, 0, 1], { w, tebal: .045, siku: [sg(sd) * .8, .1, -.5], kepal: 0, ibu: 0, busur: [sg(sd) * .05, .05, .12] })); rata(K, sd, [0, -1, 0], w); }
      K.pg = { Left: w, Right: w }; K.erat = { Left: w ** 3, Right: w ** 3 }; return { sisa: t > 1.25 ? 0 : s, kurang: kr }; }, { tanpaPijak: true }, { putaran: 2 }); };

  // ---------- kursi berbeban sabuk, dipakai dua klip di bawah ----------
  const SH = .45, ZS = -.02, kursi = () => { const b = [kotak([.46, .05, .3], [0, SH - .025, ZS - .11], '#4c4a3e', 'dudukan'), kotak([.44, .62, .05], [0, SH + .33, ZS - .285], '#4c4a3e', 'sandaran', { abaikan: PG })]; for (const x of [-.19, .19]) b.push(kotak([.04, SH - .05, .24], [x, (SH - .05) / 2, ZS - .12], '#3a3a36', 'kaki kursi')); return b; };
  const JOK = { tanpaPijak: true, jok: [-.22, .22, ZS - .26, ZS + .04, SH], jokMaks: .14 };
  const sabuk = (nama, u) => kotak(u, null, '#b59a5a', nama, { gerak: true, uji: false });
  const dudukDi = K => { const F = {}; for (const sd of SISI) F[sd] = K.tapak(sd, sg(sd) * K.lebarKaki * 1.1, ZS + .15 + (sd === 'Left' ? .03 : 0)); let ys = SH + .1; const kaki = () => { let s = 0; for (const sd of SISI) s = Math.max(s, K.kaki(sd, F[sd].p, { yaw: 0, a: F[sd].a, lutut: [sg(sd) * .12, .3, 1] })); return s; };
    atasDiam(K, 0); for (let u = 0; u < 5; u++) { K.pinggul([0, ys, ZS - .07], 0, -.08); kaki(); ys += SH + .004 - K.terendah(/^(Hips|Spine|LeftUpLeg|RightUpLeg)$/, P => P.z < ZS + .04); } return { F, ys, kaki }; };
  const sabukDi = (K, y) => { const q = K.wq('Spine1'), H = K.P('Hips'); return [[0, y + .035, H.z + .13, 0, 0, 0, 1]]; };
  // tangan di paha dekat lutut, seperti duduk biasa
  const diPaha = (K, sd, u = 0.66) => { const a = K.P(sd + 'UpLeg'), l = K.P(sd + 'Leg'), p = a.clone().lerp(l, u); p.y += .1; p.x += sg(sd) * .15; return { p, arah: l.clone().sub(a).normalize() }; };

  // ---------- 4. tersentak ke depan di kursi bersabuk: badan atas terlempar ke depan, lengan dan kepala menyusul, balik ke sandaran, tangan memegang tepi dudukan. 2 dtk ----------
  RK.sentakKursi = o => { const K = siap(), T = 2, D = (K.sikuBebas = true, dudukDi(K)), YL = SH + .275, XL = 0.27, lengan = ['kiri', 'kanan'].map((x, i) => kotak([.05, .04, .36], [i ? -XL : XL, YL - .02, ZS + .0], '#3a3a36', 'sandaran lengan ' + x, { abaikan: PG })); const PT = [[0, -.08], [.22, -.08], [.46, .16], [.62, .18], [1.0, -.1], [1.25, -.07], [T, -.08]], PB = [[0, .02], [.24, .02], [.52, .62], [.66, .6], [1.06, -.06], [1.3, .03], [T, .02]], KP = [[0, 0], [.28, -.04], [.58, .5], [.72, .42], [1.1, -.22], [1.35, .06], [T, 0]], ZP = [[0, 0], [.2, 0], [.44, .035], [.62, .035], [1.0, 0], [T, 0]];
    return K.rekam(T, t => { const h = Kc => K.hermite(Kc, 1, t); atasDiam(K, t); K.pinggul([0, D.ys, ZS - .07 + h(ZP)], 0, h(PT)); tulangBelakang(K, h(PB)); kepala(K, h(KP)); D.kaki(); let kr = 0; const u = K.sst(.26, .54, t) * (1 - K.sst(.66, 1.02, t)), w = 1 - K.sst(.2, .5, t) * (1 - K.sst(.86, 1.24, t));
      for (const sd of SISI) { if (u > 0) lepas(K, sd, [.06, -.1, .42], { w: u }); K.genggam(sd, .25, .2);
        kr = Math.max(kr, pegang(K, sd, K.V(sg(sd) * XL, YL, ZS + 0.16), [0, -1, 0], [-sg(sd) * .05, -.1, 1], { w, tebal: .032, siku: [sg(sd), .6, -.3], kepal: .55 * w, busur: [0, .07, 0] })); }
      K.pg = { Left: w, Right: w }; K.erat = { Left: w ** 3, Right: w ** 3 }; return { sisa: 0, kurang: kr, benda: sabukDi(K, D.ys) }; }, { benda: [sabuk('sabuk', [.36, .05, .012]), ...kursi(), ...lengan], ...JOK }, { putaran: 0 }); };

  // ---------- 5. badan terangkat dari dudukan, tertahan sabuk, lalu terbanting duduk lagi. 2,4 dtk ----------
  RK.angkatKursi = o => { const K = siap(), T = 2.4, D = (K.sikuBebas = true, dudukDi(K)); const N = [[0, 0], [.3, 0], [.62, .075], [.9, .085], [1.12, .03], [1.24, 0], [T, 0]], PB = [[0, .02], [.3, .0], [.7, -.05], [1.05, .0], [1.34, .26], [1.7, .03], [T, .02]], KP = [[0, 0], [.34, .04], [.72, -.16], [1.1, -.06], [1.36, .36], [1.75, -.02], [T, 0]];
    return K.rekam(T, t => { const h = Kc => K.hermite(Kc, 1, t), n = h(N); atasDiam(K, t); K.pinggul([0, D.ys + n, ZS - .07 + n * .2], 0, -.08 + .05 * K.sst(.3, .7, t) * (1 - K.sst(1.1, 1.5, t))); tulangBelakang(K, h(PB)); kepala(K, h(KP));
      const ud = K.sst(.36, .72, t) * (1 - K.sst(.92, 1.2, t)); for (const sd of SISI) { const F = D.F[sd], k = sd === 'Left'; K.kaki(sd, F.p.clone().add(K.V(0, (k ? .07 : .1) * ud, .03 * ud)), { yaw: 0, a: F.a + (k ? .1 : .18) * ud, lutut: [sg(sd) * .12, .3, 1] }); }
      let kr = 0; const w0 = 1 - K.sst(.26, .6, t), u = K.sst(.32, .74, t) * (1 - K.sst(1.02, 1.3, t)), w = K.sst(1.16, 1.5, t); for (const sd of SISI) { const k = sd === 'Left', G = diPaha(K, sd); if (w0 > 0) K.tangan(sd, G.p, { w: w0, siku: [sg(sd), 0, -.5], q: K.arahTangan(sd, G.arah, [0, 1, 0]) }); if (u > 0) lepas(K, sd, [.17, k ? .1 : .02, .33], { w: u }); K.genggam(sd, .22, .2); if (w > 0) K.tangan(sd, G.p, { w, siku: [sg(sd), 0, -.5], q: K.arahTangan(sd, G.arah, [0, 1, 0]) }); }
      const pw = Math.max(w0, w); K.pg = { Left: pw, Right: pw }; K.erat = { Left: .3 * pw, Right: .3 * pw }; return { sisa: 0, kurang: kr, benda: sabukDi(K, D.ys + n) }; }, { benda: [sabuk('sabuk', [.36, .05, .012]), ...kursi()], ...JOK }, { putaran: 0 }); };
  const { jauh } = window.__RKtangan; for (const f of ['hempasSamping', 'hempasBelakang', 'hempasAngkat', 'sentakKursi', 'angkatKursi']) { const g = RK[f]; RK[f] = o => { jauh.Left = jauh.Right = 0; const r = g(o); r.catat = 'lengan kurang ' + SISI.map(s => (jauh[s] * 100).toFixed(1) + '@' + (jauh['t' + s] ?? 0).toFixed(1)).join('/') + ' cm '; return r; }; }
})();
