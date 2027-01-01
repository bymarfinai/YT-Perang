/* Resep gerak racikan kelompok 8 "naskah 055–059" (tanpa kredit Tripo): gerak yang diminta naskah 055–059 dan belum ada di stok.
   Benda diletakkan dulu (meta 'benda', ukuran meter), tangan menyusul. Badan atas dari tripo:idle, telapak di tempat.
   Gerak berpasangan memakai aturan kelompok "dua orang" (dua.js): <nama>_a di asal menghadap +z, pasangannya dengan titik asal yang sama. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  const siap = () => { const K = __RK.siap(); K._hz0 = K.P('Hips').z; return K; };
  const berdiri = (K, t, o = {}) => { const lb = K.lebarKaki * .95; K.terap(K.siklus('tripo:idle', t + (o.fase || 0)), n => K.ATAS.test(n));
    K.pinggul([o.x || 0, K.pinggulDiam - (o.turun || 0), (o.z || 0) + K._hz0], o.yaw || 0, o.condong || 0, o.guling || 0); let s = 0;
    for (const sd of ['Left', 'Right']) { const tp = o.tapak && o.tapak[sd], F = K.tapak(sd, tp ? tp[0] : (sd === 'Left' ? 1 : -1) * lb, tp ? tp[1] : 0, tp ? tp[2] || 0 : 0);
      s = Math.max(s, K.kaki(sd, F.p, { yaw: tp ? tp[2] || 0 : 0, a: F.a })); } return s; };
  const q = Q => [Q.x, Q.y, Q.z, Q.w];
  const kotak = (u, p, w, o = {}) => ({ bentuk: 'kotak', u, p, w, ...o });
  const qArah = d => q(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  // menggenggam batang (titik C di sumbu, jari-jari r): batang di sisi 'n' pergelangan, jari ke 'jari' (tegak lurus sumbu)
  const genggam = (K, sd, C, n, jari, r, w = 1, siku) => { const P = C.clone().addScaledVector(n, -(r + .028)).addScaledVector(jari, -.035);
    K.tangan(sd, P, { w, siku: siku || [sd === 'Left' ? .8 : -.8, -1, -.25], q: K.arahTangan(sd, jari, n.clone().negate()) }); K.genggam(sd, .85 * w, .55); };
  const kepala = (K, p = 0, y = 0, r = 0) => { K.putar('Neck', [1, 0, 0], p * .4); K.putar('Head', [1, 0, 0], p * .6); K.putar('Neck', [0, 1, 0], y * .45); K.putar('Head', [0, 1, 0], y * .55); if (r) K.putar('Head', [0, 0, 1], r); };
  const Y = new THREE.Vector3(0, 1, 0);

  // berdiri mengangkat tangan (menyerah): diam sebentar, kedua tangan naik ke atas kepala dengan telapak terbuka ke depan, ditahan sambil
  // sedikit gemetar, kepala agak menunduk. Berakhir ditahan (bukan siklus). 4 dtk
  RK.angkatTangan = o => { const K = siap(), DUR = 4;
    return K.rekam(DUR, (t, tr) => { const w = K.sst(.4, 1.7, t), g = .006 * Math.sin(2 * Math.PI * 7 * t) * K.sst(1.6, 2, t);
      const s = berdiri(K, t, { turun: tr, condong: -.03 * w }); kepala(K, .12 * w, 0);
      // jalur tangan: dari samping paha naik lewat depan dada (bukan melebar ke samping), lalu ke atas bahu
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, S = K.P(sd + 'Arm'), A = K.P(sd + 'Hand'), P = S.clone().add(K.V(sg * .25, .49 + g * sg, .08)), M = S.clone().add(K.V(sg * .06, -.12, .3));
        const ww = w, N = M.clone().multiplyScalar(2).addScaledVector(A, -.5).addScaledVector(P, -.5), X = A.clone().lerp(N, ww).lerp(N.clone().lerp(P, ww), ww);
        if (w > 0) K.tangan(sd, X, { w: Math.min(1, w * 4), siku: [sg, -.3 - .4 * (1 - w), -.6 + .3 * w], q: K.arahTangan(sd, K.V(sg * .1, K.mix(-1, 1, ww), K.mix(.3, .05, ww)), K.V(sg * (1 - ww) * .8, 0, -ww)) }); K.genggam(sd, .12, 0); }
      K.pg = { Left: 1, Right: 1 }; K.erat = { Left: w ** 3, Right: w ** 3 }; return s; }, {}); };

  // mengecat dinding (lambung kapal): kuas di tangan kanan disapukan naik-turun di dinding, kaleng cat di tangan kiri. Berulang 1,6 dtk
  RK.mengecat = o => { const K = siap(), T = 1.6, ZW = .55, a = K.V(0, .25, 1).normalize();
    const dinding = kotak([2.4, 2.2, .1], [0, 1.1, ZW + .05], '#7d7f78', { nama: 'dinding' }), bercak = [[-.2, 1.25, .5, .7], [.25, .9, .45, .35], [-.55, .7, .3, .4]].map(([x, y, w, h]) => kotak([w, h, .004], [x, y, ZW - .002], '#9a978c', { nama: 'cat basah', uji: false }));
    const gagang = { bentuk: 'silinder', u: [.012, .18], w: '#6b4a2c', gerak: true, nama: 'gagang kuas', abaikan: 'Right(Hand|ForeArm)' }, bulu = kotak([.07, .03, .05], [0, 0, 0], '#cfc8b0', { gerak: true, nama: 'bulu kuas', uji: false });
    const kaleng = { bentuk: 'silinder', u: [.085, .14], w: '#59606a', gerak: true, nama: 'kaleng cat', abaikan: 'Left' }, bail = { bentuk: 'silinder', u: [.004, .17], w: '#333', gerak: true, nama: 'pegangan kaleng', uji: false };
    const B = [dinding, ...bercak, gagang, bulu, kaleng, bail], NS = 1 + bercak.length;
    return K.rekam(T, (t, tr) => { const u = (t % T) / T, yb = 1.2 + .24 * Math.sin(2 * Math.PI * u), xb = -.14 + .03 * Math.sin(4 * Math.PI * u);
      const s = berdiri(K, t, { turun: tr + .02, condong: .08, tapak: { Left: [.13, .05], Right: [-.13, -.05] } }); kepala(K, -.12 + .1 * Math.sin(2 * Math.PI * u) * -.5, .12);
      const Bc = K.V(xb, yb, ZW - .025), Hc = Bc.clone().addScaledVector(a, -(.025 + .09)), G = Hc.clone().addScaledVector(a, -.04);
      genggam(K, 'Right', G, K.V(0, -1, 0), K.V(.7, 0, .7), .012, 1, [-1, -.6, -.3]);
      const Lh = K.V(.24, .98, .24); K.tangan('Left', Lh, { siku: [1, -.7, -.2], q: K.arahTangan('Left', K.V(0, 0, 1), K.V(1, .3, 0)) }); K.genggam('Left', .85, .5);
      K.pg = { Left: 1, Right: 1 }; const qa = qArah(a), kq = [0, 0, Math.SQRT1_2, Math.SQRT1_2];
      return { sisa: s, benda: [...B.slice(0, NS).map(() => []), [Hc.x, Hc.y, Hc.z, ...qa], [Bc.x, Bc.y, Bc.z, ...qa], [Lh.x - .01, Lh.y - .13, Lh.z + .02, 0, 0, 0, 1], [Lh.x - .01, Lh.y - .02, Lh.z + .02, ...kq]] }; }, { benda: B, jenis: 'siklus' }); };

  // menahan dahan berdaun di atas kepala supaya tidak bergoyang (kamuflase): agak merunduk, dua tangan di batang, kepala menengadah, napas
  // tertahan. Dahan bergoyang sedikit. Berulang 3 dtk
  RK.menahanDahan = o => { const K = siap(), T = 3, S1 = K.V(-.04, 1.18, .3);
    const batang = { bentuk: 'silinder', u: [.03, 1.8], w: '#5b4630', gerak: true, nama: 'batang dahan', abaikan: '(Left|Right)(Hand|ForeArm)' };
    const DAUN = [[.6, .28, 0, 0], [1.05, .3, .12, .05], [1.2, .26, -.15, .1], [1.45, .3, .05, -.08], [.85, .22, -.18, -.1]];
    const daun = DAUN.map(() => ({ bentuk: 'bola', u: [.27], w: '#4f6b35', gerak: true, nama: 'daun', uji: false }));
    return K.rekam(T, (t, tr) => { const u = (t % T) / T, sw = .035 * Math.sin(2 * Math.PI * u), a = K.V(.08 + sw, 1, .18).normalize();
      const s = berdiri(K, t, { turun: tr + .06, condong: .05, tapak: { Left: [.14, .06], Right: [-.12, -.04] } }); kepala(K, -.35, .05);
      genggam(K, 'Right', S1, K.V(.8, 0, .6), K.V(-.6, 0, .8), .03, 1, [-1, -.7, -.2]); genggam(K, 'Left', S1.clone().addScaledVector(a, .3), K.V(-.8, 0, .6), K.V(.6, 0, .8), .03, 1, [1, -.6, -.2]);
      K.pg = { Left: 1, Right: 1 }; const c = S1.clone().addScaledVector(a, .55), qa = qArah(a), sd = K.V(1, 0, 0), dp = K.V(0, 0, 1);
      return { sisa: s, benda: [[c.x, c.y, c.z, ...qa], ...DAUN.map(([l, r, x, z]) => { const P = S1.clone().addScaledVector(a, l).addScaledVector(sd, x).addScaledVector(dp, z + .1); return [P.x, P.y, P.z, 0, 0, 0, 1]; })] }; },
      { benda: [batang, ...daun], jenis: 'siklus' }); };

  // bercukur di depan cermin: kepala menoleh ke kiri dan menengadah, pisau cukur disapukan turun di pipi kanan dua kali (depan dan samping),
  // jari tangan kiri menahan pipi kiri. Berulang 2,4 dtk
  RK.bercukur = o => { const K = siap(), T = 2.4, YW = .35;
    const cermin = kotak([.34, .44, .02], [.02, 1.6, .52], '#c9d3d8', { nama: 'cermin' }), rak = kotak([.5, .05, .22], [.02, 1.02, .46], '#8a7a62', { nama: 'rak' }), baskom = { bentuk: 'silinder', u: [.15, .1], p: [.02, 1.095, .45], w: '#d8d8d0', nama: 'baskom', uji: false };
    const gagang = { bentuk: 'silinder', u: [.007, .1], w: '#3a3a3a', gerak: true, nama: 'gagang pisau cukur', uji: false }, mata = kotak([.045, .012, .016], [0, 0, 0], '#b8bcc0', { gerak: true, nama: 'mata pisau cukur', uji: false });
    const B = [cermin, rak, baskom, gagang, mata];
    return K.rekam(T, (t, tr) => { const u = (t % T) / T, f = (u * 2) % 1, ke = Math.floor(u * 2), turun = K.sst(.05, .72, f) * (1 - K.sst(.72, 1, f)), angkat = Math.sin(Math.PI * K.sst(.72, 1, f));
      const s = berdiri(K, t, { turun: tr + .01, condong: .1 }); kepala(K, -.22, YW, -.08);
      // pipi kanan: kulit kepala terjauh ke arah pipi (ikut toleh), dibatasi pita tinggi di atas dagu
      const H = K.P('Head'), dg = K.terendah(/^Head$/, P => P.clone().sub(H).dot(K.V(Math.sin(YW), 0, Math.cos(YW))) > .03);
      const sisi = K.mix(ke, 1 - ke, K.sst(.72, 1, f)), nR = K.V(K.mix(-.85, -.55, sisi), 0, K.mix(.5, .83, sisi)).applyAxisAngle(Y, YW).normalize(), yC = K.mix(dg + .12, dg + .04, turun);
      const dS = [-1, 0, 1].reduce((a, j) => a + K.terjauh(/^Head$/, nR, P => Math.abs(P.y - yC - j * .012) < .025).d * (j ? .25 : .5), 0), S = H.clone().addScaledVector(nR, dS - H.dot(nR)).setY(yC), out = nR.clone().multiplyScalar(.008 + .03 * angkat);
      const M = S.clone().add(out), G = M.clone().add(K.V(0, -.055, 0)).addScaledVector(nR, .012);   // mata pisau di kulit, gagang turun dari mata
      genggam(K, 'Right', G, nR.clone().negate(), nR.clone().cross(Y).multiplyScalar(.4).add(Y).normalize(), .007, 1, [-1, -.4, -.4]);
      const nL = K.V(.8, 0, .6).applyAxisAngle(Y, YW).normalize(), SL = K.terjauh(/^Head$/, nL, P => Math.abs(P.y - (dg + .09)) < .015).P || H.clone();
      K.tangan('Left', SL.clone().addScaledVector(nL, .035).add(K.V(0, -.07, 0)), { siku: [1, -.6, -.1], q: K.arahTangan('Left', K.V(0, 1, .15), nL) }); K.genggam('Left', .15, .1);
      K.pg = { Left: 1, Right: 1 }; const qg = qArah(K.V(0, 1, 0)), qm = q(new THREE.Quaternion().setFromUnitVectors(K.V(0, 0, 1), nR));
      const gc = M.clone().add(K.V(0, -.05, 0));
      return { sisa: s, benda: [[], [], [], [gc.x, gc.y, gc.z, ...qg], [M.x, M.y, M.z, ...qm]] }; }, { benda: B, jenis: 'siklus' }); };

  // ---- pose dasar untuk gerak berpasangan ----
  const tegakkan = (K, c, f = [.25, .2, .25]) => { K.putar('Spine1', [1, 0, 0], -c * f[0]); K.putar('Neck', [1, 0, 0], -c * f[1]); K.putar('Head', [1, 0, 0], -c * f[2]); };
  // duduk di peti setinggi SH (asal lokal, menghadap +z, pinggul di z zs): tinggi pinggul dicari sekali supaya pantat tepat di dudukan
  const dudukPeti = (K, SH, zs) => { const lb = K.lebarKaki * .95, F = { Left: K.tapak('Left', lb + .02, .05), Right: K.tapak('Right', -lb - .02, .05) }; let ys = SH + .1;
    const pose = t => { K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : .4, n => K.ATAS.test(n))); K.pinggul([0, ys, zs], 0, .05); tegakkan(K, .05);
      for (const sd of ['Left', 'Right']) K.kaki(sd, F[sd].p, { yaw: 0, a: F[sd].a, lutut: [(sd === 'Left' ? 1 : -1) * .1, .3, 1] }); };
    for (let u = 0; u < 4; u++) { pose(0); ys += SH + .004 - K.terendah(/^(Hips|Spine|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg)$/, P => P.z < zs + .15 && P.z > zs - .25 && Math.abs(P.x) < .23); }
    return pose; };
  // berlutut satu kaki (lutut kanan di lantai, telapak kiri di depan), seperti tahap diam tripo:berlutut; dz menggeser maju, c = condong
  const berlutut1 = (K, t, { dz = 0, c = .1, x = 0, y0 = 0, kz = 0, dua = false } = {}) => { const lb = K.lebarKaki * .95; let ang = 0;   // y0: tinggi lantai (mis. di atas geladak)
    for (let u = 0; u < 3; u++) { K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([x, y0 + .48 + ang, -.22 + dz], 0, c); tegakkan(K, c);
      const lutut = sd => { const sg = sd === 'Left' ? 1 : -1, aR = 1.1, T0 = K.V(sg * lb + x, y0 + K.a0s[sd] + K.ujung[sd].y, -.42 + dz + K.ujung[sd].z), Pr = T0.sub(K.ujung[sd].clone().applyQuaternion(K.rotX(aR)));
        K.kaki(sd, Pr, { yaw: 0, a: aR, j: -.05, lutut: K.V(sg * .05, -.6, 1) }); };
      if (dua) lutut('Left'); else { const fl = K.tapak('Left', lb + x, .12 + dz - kz); fl.p.y += y0; K.kaki('Left', fl.p, { yaw: 0, a: fl.a, lutut: [.15, .2, 1] }); }
      lutut('Right'); const lo = K.terendah(dua ? /^(Left|Right)(Leg|UpLeg)$/ : /^Right(Leg|UpLeg)$/) - y0; if (lo >= .003) break; ang += .005 - lo; } };   // dua: berlutut dua kaki

  // membalut luka: _b duduk di peti menyodorkan lengan kiri; _a berlutut di depannya, tangan kanan memutar gulungan perban mengelilingi lengan
  // bawah _b, tangan kiri menyangga pergelangan _b. Berulang 2,4 dtk (tiga lilitan)
  RK.balut = o => { const K = siap(), b = o.peran === 'b', T = 2.4, SH = .42, ZS = -.27, BX = +(o.bx ?? .34), BZ = +(o.bz ?? .86), C = K.V(BX / 2, 0, (BZ + ZS) / 2);
    const toL = V => K.V(2 * C.x - V.x, V.y, 2 * C.z - V.z), dirL = V => K.V(-V.x, V.y, -V.z);   // dunia → lokal _b (diputar 180° di C)
    const Ew = K.V(BX - .2, .7, BZ - .26), Ww = K.V(.04, .74, .32), u = Ww.clone().sub(Ew).normalize(), Wc = Ew.clone().lerp(Ww, .55);   // siku, pergelangan, titik lilitan (dunia)
    const e1 = K.V(0, 1, 0).addScaledVector(u, -u.y).normalize(), e2 = u.clone().cross(e1).normalize();
    const peti = kotak([.46, SH, .3], [BX, SH / 2, BZ + .1], '#6b5a3a', { nama: 'peti' });   // di bawah pinggul _b (pinggul duduk di z lokal −0,27 → dunia BZ; dudukan dangkal 30 cm supaya betis tokoh tebal tidak kena tepi depan)
    const lilit = { bentuk: 'silinder', u: [.05, .1], p: [Wc.x, Wc.y, Wc.z], q: qArah(u), w: '#e8e4da', nama: 'perban terlilit', uji: false };
    const gulung = { bentuk: 'silinder', u: [.028, .07], w: '#f0ece2', gerak: true, nama: 'gulungan perban', uji: false };
    const B = [peti, lilit, gulung], meta = { benda: B, jenis: 'siklus', pasangan: b ? 'tripo:balut_a' : 'tripo:balut_b', sentuh: b ? 'LeftHand|LeftForeArm' : 'Hand|ForeArm' };
    const roll = t => { const ph = 2 * Math.PI * t / .8, s0 = .03 * Math.sin(2 * Math.PI * t / T); return { R: Wc.clone().addScaledVector(u, s0).addScaledVector(e1, .085 * Math.cos(ph)).addScaledVector(e2, .085 * Math.sin(ph)), rad: e1.clone().multiplyScalar(Math.cos(ph)).addScaledVector(e2, Math.sin(ph)), tan: e1.clone().multiplyScalar(-Math.sin(ph)).addScaledVector(e2, Math.cos(ph)) }; };
    const bendaDi = t => { const { R } = roll(t); return [[], [], [R.x, R.y, R.z, ...qArah(u)]]; };
    if (b) { const pose = dudukPeti(K, SH, ZS);
      return K.rekam(T, t => { pose(t); kepala(K, .35, .15);
        const W = toL(Ww), jari = dirL(u);   // tangan kiri lurus ke depan, telapak menghadap bawah
        K.tangan('Left', W.clone().addScaledVector(jari, .02), { siku: [.7, -1, -.2], q: K.arahTangan('Left', jari, K.V(0, 1, 0)) }); K.genggam('Left', .25, .15);
        const a = K.P('RightUpLeg'), l = K.P('RightLeg'), pp = a.clone().lerp(l, .65); pp.y += .085; K.tangan('Right', pp, { siku: [-.7, -.4, -.6], q: K.arahTangan('Right', l.clone().sub(a).normalize(), K.V(0, 1, 0)) }); K.genggam('Right', .3, .2);
        K.putarAsal(Math.PI, C); return { sisa: 0, benda: bendaDi(t) }; }, { ...meta, tanpaPijak: true, jok: [BX - .23, BX + .23, BZ - .05, BZ + .25, SH], jokMaks: .14 }); }   // jok: tokoh tebal diangkat di galeri
    return K.rekam(T, t => { berlutut1(K, t, { dz: +(o.dz ?? .1), c: +(o.c ?? .3) }); kepala(K, .35, -.05);
      const { R, rad, tan } = roll(t); genggam(K, 'Right', R, K.V(1, -.35, .1).addScaledVector(rad, -.25).normalize(), K.V(.1, -.1, 1).addScaledVector(tan, .25).normalize(), .028, 1, [-1, -.6, -.2]);
      const S = Ww.clone().add(K.V(-.01, -.075, .03)); K.tangan('Left', S, { siku: [1, -.7, -.2], q: K.arahTangan('Left', K.V(-1, 0, -.2), K.V(0, -1, 0)) }); K.genggam('Left', .35, .2);
      K.pg = { Left: 1, Right: 1 }; return { sisa: 0, benda: bendaDi(t) }; }, meta); };

  // melangkahi ambang pintu lalu ditarik balik: _a melangkahkan kaki kanan melewati ambang (10 cm) sambil berpegangan ke kusen, condong ke luar;
  // _b di belakang-kirinya meraih ransel _a dengan tangan kanan dan menarik, _a melangkah balik melewati ambang. 4,5 dtk, berakhir ditahan
  RK.ambang = o => { const K = siap(), b = o.peran === 'b', DUR = 4.5, ZD = .5, lb = K.lebarKaki * .95, BX = .3, BZ = -.62;
    const pintu = [kotak([.84, .1, .12], [0, .05, ZD], '#5a4632', { nama: 'ambang' }), kotak([.06, 1.95, .12], [-.45, .975, ZD], '#5a4632', { nama: 'kusen' }), kotak([.06, 1.95, .12], [.45, .975, ZD], '#5a4632', { nama: 'kusen' }), kotak([.96, .08, .12], [0, 1.99, ZD], '#5a4632', { nama: 'kusen atas' })];
    const maju = t => K.sst(.6, 1.4, t) * (1 - K.sst(2.05, 2.8, t)), tarik = t => K.sst(1.95, 2.35, t), jauh = .76, hzA = t => K._hz0 + .38 * maju(t) - .06 * tarik(t);
    const meta = { benda: pintu, pasangan: b ? 'tripo:ambang_a' : 'tripo:ambang_b', sentuh: b ? 'RightHand|RightForeArm' : '^$|Spine|Shoulder|Neck' };
    if (!b) return K.rekam(DUR, (t, tr) => { const f = maju(t), pl = tarik(t), FL = K.tapak('Left', lb, 0), z = jauh * f, FR = K.tapak('Right', -lb, z);
      const naik = .2 * K.sst(.1, .26, z) * (1 - K.sst(.64, .74, z)) + .06 * Math.sin(Math.PI * f);   // tinggi telapak menurut letaknya terhadap ambang (z 0,44–0,56)
      K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([0, K.pinggulDiam - tr - .07 * f, hzA(t)], 0, .12 * f - .14 * pl * (1 - K.sst(3.2, 4.2, t)));
      let s = K.kaki('Left', FL.p, { yaw: 0, a: FL.a }); const P = FR.p.clone(); P.y += naik; s = Math.max(s, K.kaki('Right', P, { yaw: 0, a: FR.a + .35 * Math.sin(Math.PI * f) }));
      kepala(K, .2 * f - .15 * pl, -.1 * pl);
      // tangan kanan berpegangan di kusen kanan saat condong keluar, lepas saat ditarik; lengan kiri terangkat kaget
      // tangan kanan: telapak di sisi dalam kusen saat condong keluar; waktu ditarik langsung pindah ke depan badan (tidak menyapu kusen), lalu turun
      const Sr = K.P('RightArm'), Pp = K.V(-.42, 1.14, ZD - .125), Pf = Sr.clone().add(K.V(-.12, -.1, .34)), m = K.sst(1.98, 2.35, t), wk = t < 1.98 ? K.sst(.55, 1.15, t) : 1 - K.sst(2.9, 3.6, t);
      const e = K.sst(.55, 1.15, t), A0 = K.P('RightHand'), Pv = Pp.clone().add(K.V(.07, -.06, -.03)), X = t < 1.98 ? (e < .6 ? A0.clone().lerp(Pv, K.sst(0, .6, e)) : Pv.clone().lerp(Pp, K.sst(.6, 1, e))) : Pp.clone().lerp(Pf, m).add(K.V(.04, 0, -.14).multiplyScalar(Math.sin(Math.PI * m)));   // datang dari sisi dalam
      if (wk > 0) { K.tangan('Right', X, { w: t < 1.98 ? Math.min(1, e * 4) : wk, siku: [-1, -1 + .8 * m, .2], q: K.arahTangan('Right', K.V(.12, 1, 0).lerp(K.V(-.3, .2, 1), m), K.V(0, 0, -1).lerp(K.V(0, 1, 0), m)) }); K.genggam('Right', .08 + .25 * m, .05); }
      const wl = Math.sin(Math.PI * K.sst(2.0, 3.4, t)); if (wl > 0) { const S = K.P('LeftArm'); K.tangan('Left', S.clone().add(K.V(.12, -.04, .38)), { w: wl, siku: [1, -.3, .3], q: K.arahTangan('Left', K.V(.5, .2, .8), K.V(0, 1, 0)) }); K.genggam('Left', .3, .2); }
      K.pg = { Right: wk }; return s; }, meta);
    return K.rekam(DUR, (t, tr) => { const pl = tarik(t), mund = K.sst(2.0, 2.7, t), FL = K.tapak('Left', BX + lb, BZ - .28 * mund), FR = K.tapak('Right', BX - lb, BZ);
      K.terap(K.siklus('tripo:idle', t + 1.3), n => K.ATAS.test(n)); K.pinggul([BX, K.pinggulDiam - tr - .03 * K.sst(1.4, 1.9, t), BZ + K._hz0 + .1 * K.sst(1.3, 1.9, t) - .2 * mund], 0, .14 * K.sst(1.3, 1.9, t) - .2 * pl);
      const L = FL.p.clone(); L.y += .08 * Math.sin(Math.PI * mund); let s = K.kaki('Left', L, { yaw: 0, a: FL.a }); s = Math.max(s, K.kaki('Right', FR.p, { yaw: 0, a: FR.a }));
      kepala(K, .1, -.1);
      // meraih tali ransel _a di atas punggungnya, lalu menarik
      const w = K.sst(1.45, 1.95, t), G = K.V(-.03, K.pinggulDiam + .42, hzA(t) - .22); if (w > 0) { K.tangan('Right', G, { w, siku: [-.6, -1, -.3], q: K.arahTangan('Right', K.V(0, .3, 1), K.V(0, 1, -.3)) }); K.genggam('Right', .85 * K.sst(1.8, 2.0, t), .5); }
      const wl = K.sst(1.6, 2.2, t); if (wl > 0) { const S = K.P('LeftArm'); K.tangan('Left', S.clone().add(K.V(.05, -.3, .3)), { w: wl, siku: [1, -1, -.2], q: K.arahTangan('Left', K.V(0, 0, 1), K.V(1, 0, 0)) }); K.genggam('Left', .4, .3); }
      K.pg = { Right: w }; return s; }, meta); };

  // menarik orang dari air ke geladak: _a berlutut di tepi geladak (1,1 m di atas dasar), membungkuk meraih pergelangan _b, lalu menarik sambil
  // menegakkan badan; _b di air setinggi dada mengangkat kedua tangan, terangkat sampai dadanya di tepi geladak. 4,5 dtk, berakhir ditahan
  RK.tarikAir = o => { const K = siap(), b = o.peran === 'b', DUR = 4.5, DH = 1.1, ZE = .35, ZB = +(o.zb ?? .58), C = K.V(0, 0, ZB / 2), lb = K.lebarKaki * .95;
    const toL = V => K.V(2 * C.x - V.x, V.y, 2 * C.z - V.z), dirL = V => K.V(-V.x, V.y, -V.z);
    const B = [kotak([2.4, DH, 1.85], [0, DH / 2, ZE - .925], '#4a4f52', { nama: 'geladak dan lambung' }), kotak([2.4, .02, 1.6], [0, .93, ZE + .8], '#3d5a6c', { nama: 'permukaan air', uji: false })];
    const raih = t => K.sst(0, .7, t), tarik = t => K.sst(1.0, 3.3, t), G0 = K.V(0, 1.5, .4), G1 = K.V(0, 1.6, .27);
    const G = t => { const u = tarik(t); return G0.clone().lerp(G1, u).add(K.V(0, .1 * Math.sin(Math.PI * u), 0)); };
    const meta = { benda: B, pasangan: b ? 'tripo:tarik_air_a' : 'tripo:tarik_air_b', sentuh: 'Hand|ForeArm' };
    if (!b) return K.rekam(DUR, t => { const u = tarik(t); berlutut1(K, t, { dz: .12, dua: true, c: K.mix(1.0, .18, u) + .04 * Math.sin(Math.PI * u), y0: DH }); kepala(K, K.mix(.45, .15, u), 0);
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, A = K.P(sd + 'Hand'), P = G(t).add(K.V(sg * .3, .02, -.02)), w = raih(t);
        K.tangan(sd, A.lerp(P, w), { siku: [sg * .7, -1, -.3], q: K.arahTangan(sd, K.V(-sg * .1, -1, .4), K.V(sg, 0, -.5)) }); K.genggam(sd, .8 * K.sst(.55, .8, t), .5); }
      K.pg = { Left: 1, Right: 1 }; return 0; }, { ...meta, tanpaPijak: true });   // berlutut dua kaki: ujung jari kaki dan lutut di geladak
    return K.rekam(DUR, t => { const u = tarik(t), FL = K.tapak('Left', lb, -.24), FR = K.tapak('Right', -lb, -.16), lepas = K.sst(.2, .6, u);
      K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([0, K.mix(K.pinggulDiam - .04, K.pinggulDiam + .19, u), K._hz0 - .1 * Math.sin(Math.PI * K.sst(0, .9, u)) - .045 * u], 0, K.mix(.05, .38, K.sst(.5, 1, u)));
      K.putar('Spine2', [1, 0, 0], -.1 * u);   // dada terangkat, kepala tetap memandang ke atas
      for (const [sd, F] of [['Left', FL], ['Right', FR]]) { const H = K.P('Hips'), sg = sd === 'Left' ? 1 : -1, P = F.p.clone().lerp(H.clone().add(K.V(sg * .12, -.78, -.22)), K.sst(.3, .75, u));
        P.y = Math.max(P.y, F.p.y + .16 * K.sst(.1, .3, u));   /* telapak naik lurus dulu, baru menggantung */ K.kaki(sd, P, { yaw: 0, a: K.mix(F.a, .7, lepas), lutut: [sg * .1, .3, 1] }); }
      kepala(K, K.mix(-.5, -.15, u), 0);
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, A = K.P(sd + 'Hand'), P = toL(G(t).add(K.V(-sg * .27, -.02, .02))), w = K.sst(0, .75, t);
        K.tangan(sd, A.lerp(P, w).add(K.V(sg * .2 * Math.sin(Math.PI * w), 0, -.1 * Math.sin(Math.PI * w))), { siku: [sg * .7, -.6, .2], q: K.wq(sd + 'Hand').slerp(K.arahTangan(sd, dirL(K.V(sg * .2, 1, -.3)), dirL(K.V(0, 0, 1))), K.sst(.2, 1, w)) }); K.erat = { ...K.erat, [sd]: w ** 3 };   /* naik menjauhi lambung */ K.genggam(sd, .8 * K.sst(.5, .75, t), .5); }
      K.putarAsal(Math.PI, C); return 0; }, { ...meta, tanpaPijak: true }); };

  // menggendong di punggung: _a berjalan pelan membungkuk, kedua tangan menahan paha _b di samping pinggang; _b menempel di punggung (di belakang
  // ransel), lengan melingkar di depan bahu _a, kaki menggantung di samping. Berulang 1,4 dtk, 0,3 m/dtk. Pola sama dengan bopong (dua.js)
  RK.gendong = o => { const K = siap(), b = o.peran === 'b', Ts = .7, RA = K.rencanaJalan({ Ts, d: .21, tinggi: .045 }), CON = .42, BH = K.V(0, +(o.by ?? .48), -(+(o.bz ?? .35)));
    const hA = (t, G) => RA.pinggulDi(t).add(K.V(0, -.05, 0)).sub(G), hB = (t, G) => hA(t, G).add(BH), paha = (t, G, sg) => hA(t, G).add(K.V(sg * .24, .1, -.1));
    const meta = { pasangan: b ? 'tripo:gendong_a' : 'tripo:gendong_b', sentuh: b ? 'Hand|ForeArm|Arm|UpLeg|Leg|Spine|Hips' : 'Hand|ForeArm|Neck|Shoulder|Spine|Hips|^$' };   // ^$: ransel dan tali (tanpa tulang)
    if (!b) return K.jalanRencana({ ...RA, pinggulDi: t => RA.pinggulDi(t).add(K.V(0, -.05, 0)) }, { Ts, condong: CON, wl: 0, meta,
      sesudah: (t, G) => { for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, P = paha(t, G, sg).add(K.V(sg * .03, -.125, .1));
          K.tangan(sd, P, { siku: [sg * .6, -.3, -1], q: K.arahTangan(sd, K.V(-sg * .2, .25, 1), K.V(sg * .6, -.8, 0)) }); K.genggam(sd, .55, .4); }
        K.putar('Head', [1, 0, 0], -.3); } });
    return K.rekam(2 * Ts, t => { const G = K.V(0, 0, RA.v * t), H = hB(t, G), n = Math.sin(2 * Math.PI * t / Ts); K.terap(K.diam, n => K.ATAS.test(n));
      K.pinggul(H, 0, .55 + .02 * n); K.putar('Spine1', [1, 0, 0], .1); kepala(K, -.25, .35);   // kepala bersandar menoleh ke samping
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, Lt = paha(t, G, sg).add(K.V(sg * .06, .03, .06)); K.kaki(sd, Lt.clone().add(K.V(sg * .06, -.32, .06)), { yaw: 0, a: .3, lutut: K.V(sg * .35, .1, 1) }); }
      const D = hA(t, G);   // tangan di depan dada _a, lengan melewati atas bahu
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; K.tangan(sd, D.clone().add(K.V(sg * .03, .29, .28)), { siku: [sg * .2, .7, .1], q: K.arahTangan(sd, K.V(-sg, -.3, .2), K.V(0, 0, 1)) }); K.genggam(sd, .4, .3); }
      return 0; }, { jenis: 'siklus', tanpaPijak: true, laju: [0, 0, +(RA.v * 2 * Ts).toFixed(4)], ...meta }, { putaran: 0 }); };

  // beberapa orang menarik kemudi pesawat bersama: _a pilot duduk, dua tangan di roda kemudi; _b (kanan pilot) dan _c (kiri pilot) berdiri di
  // samping kursi, tangan depan di tanduk roda, tangan belakang bertumpu di sandaran. Tuas ditarik ke arah pilot sambil menahan tenaga. 4,5 dtk
  RK.kemudi = o => { const K = siap(), peran = o.peran || 'a', DUR = 4.5, SH = .45, ZS = -.27, PV = K.V(0, .05, +(o.pz ?? .24)), LT = .74;
    const tarik = t => K.sst(1.0, 3.0, t), getar = t => .008 * Math.sin(2 * Math.PI * 6 * t) * K.sst(1, 1.3, t) * (1 - K.sst(3.4, 4, t));
    const th = t => K.mix(.12, -.1, tarik(t)) + getar(t), W = t => PV.clone().add(K.V(0, LT * Math.cos(th(t)), LT * Math.sin(th(t))));   // roda di ujung tuas
    const kursi = [kotak([.46, SH, .3], [0, SH / 2, ZS - .1], '#4a4a44', { nama: 'kursi pilot' }), kotak([.46, .55, .06], [0, SH + .275, ZS - .32], '#4a4a44', { nama: 'sandaran' })];
    const tuas = { bentuk: 'silinder', u: [.022, LT], w: '#2f3236', gerak: true, nama: 'tuas kemudi', abaikan: '(Left|Right)(Leg|UpLeg)' }, roda = { bentuk: 'silinder', u: [.016, .44], w: '#2f3236', gerak: true, nama: 'roda kemudi', uji: false };
    const tanduk = [1, -1].map(sg => ({ bentuk: 'kotak', u: [.03, .11, .03], w: '#2f3236', gerak: true, nama: 'tanduk kemudi', uji: false }));
    const B = [...kursi, tuas, roda, ...tanduk], bendaDi = t => { const w = W(t), a = w.clone().sub(PV).normalize(), c = PV.clone().add(w).multiplyScalar(.5), qa = qArah(a), qr = [0, 0, Math.SQRT1_2, Math.SQRT1_2];
      return [[], [], [c.x, c.y, c.z, ...qa], [w.x, w.y, w.z, ...qr], ...[1, -1].map(sg => [w.x + sg * .17, w.y + .055, w.z, ...qa])]; };
    const semua = ['a', 'b', 'c'], meta = { benda: B, pasangan: semua.filter(x => x !== peran).map(x => 'tripo:kemudi_' + x), sentuh: 'Hand|ForeArm' };
    if (peran === 'a') { const pose = dudukPeti(K, SH, ZS);
      return K.rekam(DUR, t => { pose(t); const u = tarik(t); K.putar('Spine1', [1, 0, 0], -.1 * u); kepala(K, -.12 - .1 * u, 0);
        for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, w = W(t), C = w.clone().add(K.V(sg * .12, 0, 0)), n = K.V(0, .35, 1).normalize();
          genggam(K, sd, C, n, K.V(0, 1, -.35).normalize(), .016, 1, [sg * .8, -1, -.3]); }
        K.pg = { Left: 1, Right: 1 }; return { sisa: 0, benda: bendaDi(t) }; }, { ...meta, tanpaPijak: true, jok: [-.23, .23, ZS - .25, ZS + .05, SH], jokMaks: .14 }); }
    // penolong: berdiri di samping depan kursi menghadap +z seperti pilot (sg = sisi dunia: −1 kanan pilot, +1 kiri pilot), dua tangan di tanduk roda
    const sg = peran === 'b' ? -1 : 1, XP = sg * +(o.xp ?? .52), lb = K.lebarKaki * .95, dalam = sg < 0 ? 'Left' : 'Right', luar = sg < 0 ? 'Right' : 'Left';
    return K.rekam(DUR, (t, tr) => { const u = tarik(t), s = berdiri(K, t + (sg < 0 ? .7 : 1.6), { x: XP, z: -.02, turun: tr + .03 + .02 * u, condong: K.mix(.2, .04, u), yaw: -sg * .12, tapak: { Left: [XP + lb + .02, -.06], Right: [XP - lb - .02, .04] } });
      K.putar('Spine2', [0, 1, 0], -sg * .1); kepala(K, .22, -sg * .15);
      const w = W(t), Hn = w.clone().add(K.V(sg * .17, 0, 0)), n = K.V(-sg, 0, .3).normalize(), j = K.V(0, 0, 1).addScaledVector(n, -n.z).normalize();
      genggam(K, dalam, Hn.clone().add(K.V(0, .055, 0)), K.V(0, -1, .15).normalize(), K.V(-sg * .55, .1, .85).normalize(), .015, 1, [-sg * .8, -1, -.3]);   // tangan dalam di atas tanduk
      genggam(K, luar, Hn.clone().add(K.V(sg * .05, .0, 0)), K.V(-sg * .9, 0, .4).normalize(), K.V(sg * .15, -.1, .9).normalize(), .016, 1, [sg * .5, -1.2, -.5]);   // tangan luar di ujung roda, di luar tanduk
      K.pg = { Left: 1, Right: 1 }; return { sisa: s, benda: bendaDi(t) }; }, meta); };
})();
