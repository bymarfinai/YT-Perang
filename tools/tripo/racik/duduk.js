/* Resep gerak racikan kelompok "duduk dan bangun" (tanpa kredit Tripo). Dijalankan di halaman galeri oleh tools/tripo/racik-gerak.cjs,
   sesudah racik/alat.js. Badan atas dari tripo:idle / tripo:sit, kaki dan tangan diletakkan sendiri (IK), pinggul mengikuti titik kunci.
   Benda yang diduduki (kursi) disimpan di klip ('benda'); di adegan pakai benda seukuran itu di tempat yang sama terhadap tokoh. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  // titik kunci pinggul [t, x, y, z, condong] → nilai mulus (hermite) per waktu
  const jalur = (K, kunci) => t => K.kunci(kunci, t);
  // badan atas tegak: condong pinggul dikembalikan sebagian di tulang belakang dan leher, supaya kepala tetap melihat ke depan
  const tegakkan = (K, c, f = [.25, .2, .25]) => { K.putar('Spine1', [1, 0, 0], -c * f[0]); K.putar('Neck', [1, 0, 0], -c * f[1]); K.putar('Head', [1, 0, 0], -c * f[2]); };
  // tangan di paha: titik 60 % dari pangkal paha ke lutut, sedikit ke luar dan di atas kulit paha
  const diPaha = (K, s, u = .62, atas = .075) => { const a = K.P(s + 'UpLeg'), l = K.P(s + 'Leg'), p = a.clone().lerp(l, u); p.y += atas; p.x += (s === 'Left' ? 1 : -1) * .015; return { p, arah: l.clone().sub(a).normalize() }; };

  // duduk di kursi lalu berdiri lagi. Kursi: dudukan 45 cm, telapak tetap di tempat selama klip
  RK.dudukKursi = o => { const K = __RK.siap(), SH = o.tinggi || .45, DUR = 7.2, lb = K.lebarKaki * .95;
    const F = { Left: K.tapak('Left', lb, 0), Right: K.tapak('Right', -lb, 0) }, zs = -.27, hz0 = K.P('Hips').z, hy0 = K.pinggulDiam;
    // tinggi pinggul saat duduk: pantat (kulit pinggul dan paha terendah) tepat di atas dudukan
    let ys = SH + .1; { K.terap(K.pose('tripo:sit', 0), n => K.ATAS.test(n)); for (let u = 0; u < 3; u++) { K.pinggul([0, ys, zs], 0, .05); for (const s of ['Left', 'Right']) K.kaki(s, F[s].p, { yaw: 0, a: F[s].a, lutut: [(s === 'Left' ? 1 : -1) * .1, .3, 1] }); ys += SH + .004 - K.terendah(/^(Hips|Spine|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg)$/, P => P.z < zs + .15 && Math.abs(P.x) < .23); } }
    const H = jalur(K, [[0, 0, hy0, hz0, 0], [.7, 0, hy0 - .01, hz0, .02], [1.55, 0, .8, zs + .2, .5], [2.3, 0, ys + .03, zs + .015, .2], [2.65, 0, ys, zs, .06],
      [4.1, 0, ys, zs, .06], [4.6, 0, ys + .03, zs + .05, .5], [5.15, 0, .74, zs + .2, .58], [6.0, 0, hy0 - .02, hz0, .06], [6.6, 0, hy0, hz0, 0], [DUR, 0, hy0, hz0, 0]]);
    const duduk = t => K.sst(1.6, 2.6, t) * (1 - K.sst(4.4, 5.3, t)), dorong = t => K.sst(.9, 1.6, t) * (1 - K.sst(2.4, 3.0, t)) + K.sst(3.8, 4.6, t) * (1 - K.sst(5.4, 6.1, t));
    const kursi = [{ bentuk: 'kotak', u: [.46, .045, .4], p: [0, SH - .0225, zs - .05], w: '#6b4a2b' }, { bentuk: 'kotak', u: [.46, .42, .035], p: [0, SH + .25, zs - .27], w: '#6b4a2b' }];
    for (const x of [-.21, .21]) for (const z of [zs - .23, zs + .12]) kursi.push({ bentuk: 'kotak', u: [.035, SH - .045, .035], p: [x, (SH - .045) / 2, z], w: '#5a3d22' });
    const r = K.rekam(DUR, (t, turun) => { const h = H(t), wd = duduk(t);
      K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : wd * .4, n => K.ATAS.test(n)));
      let s = 0, ang = 0; const s0 = K.ambil(); for (let u = 0; u < 3; u++) { K.terap(s0, n => K.ATAS.test(n)); K.pinggul([h[0], h[1] - turun + ang, h[2]], 0, h[3]); tegakkan(K, h[3]); K.putar('Spine2', [1, 0, 0], -.2 * wd);
        s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.kaki(sd, F[sd].p, { yaw: 0, a: F[sd].a, lutut: [(sd === 'Left' ? 1 : -1) * .1, .3, 1] }));
        const lo = K.terendah(/^(Hips|Spine|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg)$/, P => P.z < zs + .15 && P.z > zs - .25 && Math.abs(P.x) < .23); if (lo >= SH + .002) break; ang += SH + .004 - lo; }   // pantat dan paha tidak masuk dudukan
      const wt = wd + dorong(t) - wd * dorong(t); K.pg = { Left: wt, Right: wt }; K.erat = { Left: .3 * wt, Right: .3 * wt }; for (const sd of ['Left', 'Right']) { if (wt <= 0) break; const g = diPaha(K, sd, .74 + .14 * dorong(t), .1); g.p.x += (sd === 'Left' ? 1 : -1) * .025; K.tangan(sd, g.p, { w: wt, siku: [(sd === 'Left' ? 1 : -1) * .7, -.4, -.6], q: K.arahTangan(sd, g.arah, [0, 1, 0]) }); K.genggam(sd, .25 * wt, .2); }
      return t > 2.3 && t < 4.6 ? 0 : s; }, { benda: kursi }); r.catat = 'pinggul duduk ' + ys.toFixed(3) + ' m'; return r; };

  // berdiri → duduk bersila di lantai → bersila sebentar → berdiri lagi
  RK.bersila = o => { const K = __RK.siap(), DUR = 9.0, lb = K.lebarKaki * .95, hz0 = K.P('Hips').z, hy0 = K.pinggulDiam;
    const F0 = { Left: K.tapak('Left', lb, 0), Right: K.tapak('Right', -lb, 0) };
    // tinggi pinggul saat bersila: pantat di lantai
    const pose = (s, w) => { const sg = s === 'Left' ? 1 : -1;   // w: 0 = jongkok (telapak di lantai), 1 = bersila (pergelangan di bawah lutut seberang)
      const jongkok = K.V(sg * .17, K.a0, .2), sila = K.V(-sg * .07, 0.11, .25 + (s === 'Left' ? .06 : 0));
      return { p: jongkok.clone().lerp(sila, w), yaw: sg * 1.25 * w, a: 0, g: -sg * 1.1 * w, lutut: K.V(sg * (.4 + 1.1 * w), 1 - .75 * w, .7 - .3 * w) }; };
    let yb = .2; { K.terap(K.diam); for (let u = 0; u < 3; u++) { K.pinggul([0, yb, -.02], 0, -0.2); for (const s of ['Left', 'Right']) { const q = pose(s, 1); K.kaki(s, q.p, q); } yb += .004 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/); } }
    const H = jalur(K, [[0, 0, hy0, hz0, 0], [.6, 0, hy0 - .01, hz0, .02], [1.6, 0, .55, .02, .55], [2.4, 0, .42, -.02, .35], [3.1, 0, yb + .07, -.02, .0], [3.8, 0, yb, -.02, -0.2],
      [5.4, 0, yb, -.02, -0.2], [6.0, 0, yb + .03, -.03, .0], [6.6, 0, .42, .02, .45], [7.5, 0, .62, .02, .55], [8.4, 0, hy0 - .02, hz0, .05], [DUR, 0, hy0, hz0, 0]]);
    const sila = t => K.sst(1.7, 2.7, t) * (1 - K.sst(6.2, 7.1, t)), turun = t => K.sst(.6, 1.6, t) * (1 - K.sst(7.6, 8.4, t)), tumpu = t => K.sst(2.3, 2.9, t) * (1 - K.sst(3.3, 3.8, t)) + K.sst(5.5, 6.0, t) * (1 - K.sst(6.3, 6.8, t));
    return K.rekam(DUR, (t, tr) => { const h = H(t), ws = sila(t), wt = tumpu(t);
      K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([h[0], h[1] - tr, h[2]], 0, h[3]); tegakkan(K, h[3], [.3, .2, .3]); K.putar('Spine', [1, 0, 0], .35 * K.sst(5.4, 6, t) * (1 - K.sst(6.1, 7, t)));
      let s = 0; for (const sd of ['Left', 'Right']) { const w = turun(t); if (w <= 0) { s = Math.max(s, K.kaki(sd, F0[sd].p, { yaw: 0, a: F0[sd].a })); continue; }
        const q = pose(sd, ws), P = F0[sd].p.clone().lerp(q.p, Math.min(1, w * 1.0)); s = Math.max(s, K.kaki(sd, P, { ...q, yaw: q.yaw * w, g: q.g * w })); }
      // tangan: menumpu lantai di belakang samping waktu turun dan naik, lalu di lutut waktu bersila
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, lt = K.P(sd + 'Leg').add(K.V(-sg * .05, .045, -.05));
        const lantai = K.V(sg * .485, .045, .11), P = lt.clone().lerp(lantai, wt / Math.max(1e-3, wt + ws)), w = Math.max(wt, ws);
        (K.pg ??= {})[sd] = w; (K.erat ??= {})[sd] = .3 * w; if (w > 0) { K.tangan(sd, P, { w, siku: [sg * 1, 0, 0], q: K.arahTangan(sd, K.V(sg * .35, -.7, .6).lerp(K.V(sg * .7, 0, .7), wt / Math.max(1e-3, wt + ws)), [0, 1, 0]) }); K.genggam(sd, .2 * w, .1); } }
      return t > 2.6 && t < 6.2 ? 0 : s; }, { rendah: true }); };
  // tubuh di lantai: pinggul [x,y,z] dan putaran (yaw, condong, guling) lalu tungkai dan lengan dipasang (atur()); pinggul dinaikkan sampai kulit terendah tepat di lantai.
  // L(v) = titik "lokal badan" (meter, pinggul di 0, sumbu badan berdiri) ke dunia: untuk sasaran kaki/tangan yang ikut badan rebah.
  // o.re: regex bagian yang ikut badan; tangan/kaki yang dipaku di dunia jangan ikut diukur
  const rebah = (K, h, yaw, pit, rol, atur, o = {}) => { const qb = K.rotY(yaw).multiply(K.rotX(pit)).multiply(K.rotZ(rol)); let y = h[1];
    for (let u = 0; u < (o.ulang ?? 4); u++) { const H = K.V(h[0], y, h[2]), L = v => (v.isVector3 ? v.clone() : K.V(...v)).applyQuaternion(qb).add(H);
      K.terap(o.dasar || K.diam, n => K.ATAS.test(n)); K.pinggul(H, yaw, pit, rol); if (o.badan) o.badan(); atur(L, H);
      if (o.bebas) break; const lo = K.terendah(o.re || /./) - (o.celah || 0); if (Math.abs(lo - .004) < .002) break; y += .004 - lo; }
    return y; };

  // berlutut satu kaki (lutut kanan di lantai) lalu berdiri lagi
  RK.berlutut = o => { const K = __RK.siap(), DUR = 6.0, lb = K.lebarKaki * .95, hz0 = K.P('Hips').z, hy0 = K.pinggulDiam, zk = -.2;
    const FL = K.tapak('Left', lb, .12), FR0 = K.tapak('Right', -lb, 0);
    const H = jalur(K, [[0, 0, hy0, hz0, 0], [.5, 0, hy0 - .01, hz0, 0], [1.2, 0, hy0 - .06, hz0 - .08, .1], [2.1, 0, .5, zk - .02, .12], [2.4, 0, .48, zk - .02, .08],
      [3.8, 0, .48, zk - .02, .08], [4.5, 0, .62, zk + .02, .25], [5.3, 0, hy0 - .02, hz0, .04], [DUR, 0, hy0, hz0, 0]]);
    const lutut = t => K.sst(1.3, 2.3, t) * (1 - K.sst(3.9, 4.8, t)), mundur = t => K.sst(.5, 1.1, t) * (1 - K.sst(4.9, 5.45, t)), kiri = t => 0;
    return K.rekam(DUR, (t, tr) => { const h = H(t), wk = lutut(t), wm = mundur(t); let s = 0, ang = 0;
      for (let u = 0; u < 3; u++) { K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([h[0], h[1] - tr + ang, h[2]], 0, h[3]); tegakkan(K, h[3]);
        const fl = K.tapak('Left', lb, .12 * kiri(t)); s = K.kaki('Left', fl.p, { yaw: 0, a: fl.a, lutut: [.15, .2, 1] });
        // kaki kanan: mundur ke z −0,45 (busur), lalu telapak tegak di ujung jari dan lutut turun ke lantai
        const zr = K.mix(0, -.42, wm), ang2 = Math.sin(Math.PI * K.sst(.4, 1.2, t)) * .06 + Math.sin(Math.PI * K.sst(4.8, 5.58, t)) * .06, aR = 1.1 * wk, T0 = K.V(-lb, K.a0s.Right + K.ujung.Right.y, zr + K.ujung.Right.z), Pr = T0.sub(K.ujung.Right.clone().applyQuaternion(K.rotX(aR))); Pr.y += ang2;   // telapak berputar di ujung jari
        s = Math.max(s, K.kaki('Right', Pr, { yaw: 0, a: aR, j: -.05 * wk, lutut: K.V(-.05, -.6 * wk, 1) }));
        if (wk < .5) break; const lo = K.terendah(/^Right(Leg|UpLeg)$/); if (lo >= .003) break; ang += .005 - lo; }
      // tangan kanan bertumpu di paha kiri saat turun dan naik, tangan kiri di lutut kiri
      for (const sd of ['Left', 'Right']) { const w = Math.min(1, wk * 1.3); (K.pg ??= {})[sd] = w; (K.erat ??= {})[sd] = .3 * w; if (w <= 0) continue; const g = diPaha(K, 'Left', sd === 'Left' ? 1 : .88, .1); g.p.x += sd === 'Left' ? .03 : -.19; if (sd === 'Right') g.p.z += .09;
        K.tangan(sd, g.p, { w, siku: [(sd === 'Left' ? 1 : -1) * 1, 0, .2], q: K.arahTangan(sd, g.arah, [0, 1, 0]) }); K.genggam(sd, .3 * w, .2); }
      return t > 2.1 && t < 4.2 ? 0 : s; }, {}); };

  // dari berbaring telentang: duduk, telapak ditarik, tangan menumpu di belakang, maju ke jongkok, lalu berdiri. 'berbaring' = kebalikannya
  RK.bangunBerbaring = o => { const K = __RK.siap(), DUR = 6.0, lb = K.lebarKaki * .95, hy0 = K.pinggulDiam, zF = .38, hz0 = K.P('Hips').z;
    // kunci: [t, x, y(perkiraan, rebah() menyesuaikan), z, condong]
    const H = jalur(K, [[0, 0, .14, 0, -1.57], [.8, 0, .14, 0, -1.57], [1.9, 0, .2, 0, .1], [2.4, 0, .2, .02, .25], [3.3, 0, .42, zF - .12, .75], [3.7, 0, .45, zF - .08, .65], [4.9, 0, hy0 - .03, zF + hz0 - .02, .08], [DUR, 0, hy0, zF + hz0, 0]]);
    const tarik = t => K.sst(1.2, 2.3, t), tumpu = t => K.sst(1.0, 1.6, t) * (1 - K.sst(2.9, 3.4, t)), dilantai = t => 1 - K.sst(3.0, 3.8, t);
    const FL = K.tapak('Left', lb, zF), FR = K.tapak('Right', -lb, zF);
    const r = K.rekam(DUR, (t, tr) => { const h = H(t), wt = tarik(t), wh = tumpu(t), wl = dilantai(t); let s = 0;
      const atur = (L, Hp) => { for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, F = sd === 'Left' ? FL : FR;
          const lurus = K.V(sg * .1, .09, Hp.z + .82), P = lurus.lerp(F.p, wt); P.y += .07 * Math.sin(Math.PI * K.sst(1.2, 2.45, t) ** .8); s = Math.max(s, K.kaki(sd, P, { yaw: 0, a: K.mix(-1.35, F.a, wt), j: K.mix(-1.2, 0, wt), lutut: K.V(sg * .1, 1, .4) })); }
        for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, P = K.V(sg * .35, .05, Hp.z - .2); const w = wh; (K.pg ??= {})[sd] = w; (K.erat ??= {})[sd] = .5 * w; if (w <= 0) continue;
          K.tangan(sd, P, { w, siku: [sg * .6, .1, -1], q: K.arahTangan(sd, K.V(sg * .2, 0, -1), [0, 1, 0]) }); K.genggam(sd, .15 * w, .1); } };
      if (wl > 0) { const y = rebah(K, [h[0], h[1], h[2]], 0, h[3], 0, atur, { celah: .036 * K.sst(1.3, 1.75, t) * (1 - K.sst(2, 2.3, t)), badan: () => tegakkan(K, Math.max(0, h[3]), [.3, .2, .3]) }); if (wl < 1) { const y2 = h[1] - tr; K.terap(K.campur(K.siklus('tripo:idle', t), K.diam, wl), n => K.ATAS.test(n)); K.pinggul([h[0], K.mix(y2, y, wl), h[2]], 0, h[3]); tegakkan(K, Math.max(0, h[3]), [.3, .2, .3]); atur(null, K.V(h[0], 0, h[2])); } }
      else { K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([h[0], h[1] - tr, h[2]], 0, h[3]); tegakkan(K, h[3], [.3, .2, .3]); atur(null, K.V(h[0], 0, h[2])); }
      return t < 3.6 ? 0 : s; }, { rendah: true });
    return r; };
  RK.berbaring = o => { const K = __RK.siap(); return K.balik(RK.bangunBerbaring(o)); };

  // tidur miring di sisi kanan, lutut ditekuk, tangan kanan di bawah kepala; napas pelan (berulang 4 dtk)
  RK.tidur = o => { const K = __RK.siap(), DUR = 4.0, ROL = Math.PI / 2;
    return K.rekam(DUR, (t) => { const n = Math.sin(2 * Math.PI * t / DUR);
      rebah(K, [0, .2, 0], 0, 0, ROL, (L, Hp) => {
        K.kaki('Right', L([-.1, -.5, .2]), { qKaki: K.rotZ(ROL).multiply(K.rotX(.3)).multiply(K.qKaki.Right), lutut: K.V(0, 0, 1) });
        K.kaki('Left', L([-.02, -.44, .3]), { qKaki: K.rotZ(ROL).multiply(K.rotX(.35)).multiply(K.qKaki.Left), lutut: K.V(0, 0, 1) });
        K.tangan('Right', L([-.13, .62, .1]), { siku: L([-.2, .3, .4]).sub(Hp), q: K.arahTangan('Right', K.V(.2, 0, .8), K.V(0, -1, 0)) }); K.genggam('Right', .35, .2);
        K.tangan('Left', L([.0, .28, .3]), { siku: K.V(0, .3, 1), q: K.arahTangan('Left', K.V(0, -.3, 1), K.V(0, 1, 0)) }); K.genggam('Left', .3, .2); },
        { badan: () => { K.putar('Spine2', [1, 0, 0], .015 * n); K.putar('Spine1', [0, 0, 1], -.06); K.putar('Neck', [0, 0, 1], -.25); K.putar('Head', [0, 0, 1], -.15); } });
      return 0; }, { jenis: 'siklus', tanpaPijak: true, rendah: true }, { putaran: 0 }); };

  // terbaring telentang terluka: lutut kanan ditekuk dan bergoyang, tangan kanan menekan perut, tangan kiri mencengkeram, kepala berpaling pelan (berulang 3,2 dtk)
  RK.terbaringLuka = o => { const K = __RK.siap(), DUR = 3.2;
    return K.rekam(DUR, (t) => { const u = 2 * Math.PI * t / DUR, n = Math.sin(u), c = Math.cos(u);
      rebah(K, [0, .14, 0], 0, -1.57, .04 * n, (L, Hp) => {
        K.kaki('Right', K.V(-.13, K.a0s.Right, Hp.z + .5), { yaw: -.1, a: 0, lutut: K.V(-.35 + .25 * n, 1, .2) });
        K.kaki('Left', K.V(.12, .09, Hp.z + .82), { yaw: .15, a: -1.3, j: -1.1, lutut: K.V(.2, 1, .2) });
        const perut = K.P('Spine1').add(K.V(-.03, .14, .02)); K.tangan('Right', perut, { siku: K.V(-1, .3, 0), q: K.arahTangan('Right', K.V(.6, 0, .4), K.V(0, 1, 0)) }); K.genggam('Right', .45 + .15 * n, .3);
        K.tangan('Left', K.V(.36, .05, Hp.z - .28 + .03 * c), { siku: K.V(1, .2, 0), q: K.arahTangan('Left', K.V(.5, 0, -.8), K.V(0, 1, 0)) }); K.genggam('Left', .55 + .3 * Math.max(0, n), .4); },
        { re: /^(Hips|Spine|Spine1|Spine2|Neck|Head|LeftShoulder|RightShoulder|LeftArm|RightArm|LeftUpLeg|RightUpLeg)$/, badan: () => { K.putar('Spine2', [0, 0, 1], .05 * n); K.putar('Neck', [0, 0, 1], .3 * n); K.putar('Head', [1, 0, 0], .15); } });
      return 0; }, { jenis: 'siklus', tanpaPijak: true, rendah: true }, { putaran: 0 }); };

})();
