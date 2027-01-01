/* Resep gerak racikan kelompok "kerja" (tanpa kredit Tripo): memalu, menggergaji, menimba, memancing. Benda diletakkan dulu (meta 'benda',
   ukuran meter), tangan menyusul ke gagangnya. Badan atas dari tripo:idle, telapak di tempat.
   Ukuran: meja kerja 76 cm, palu 30 cm, gergaji 50 cm, sumur bibir 70 cm (garis tengah 90 cm) dengan katrol 2,1 m, joran 2,4 m. */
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
  const qArah = d => { const v = d.clone().normalize(); return q(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v)); };
  // menggenggam batang (sumbu 'ax', titik C di sumbu, jari-jari r): batang di sisi 'n' pergelangan, jari ke 'jari' (tegak lurus sumbu)
  const genggam = (K, sd, C, n, jari, r, w = 1, siku) => { const P = C.clone().addScaledVector(n, -(r + .028)).addScaledVector(jari, -.035);
    K.tangan(sd, P, { w, siku: siku || [sd === 'Left' ? .8 : -.8, -1, -.25], q: K.arahTangan(sd, jari, n.clone().negate()) }); K.genggam(sd, .85 * w, .55); };
  const MEJA = (z = .5, kz = .22) => [kotak([1.1, .05, .55], [0, .735, z], '#7a5f43', { nama: 'meja kerja' }), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => kotak([.06, .71, .06], [sx * .5, .355, z + sz * kz], '#6a5139', { nama: 'kaki meja' }))];

  // memalu paku di meja kerja: tangan kanan mengayun palu (naik pelan, turun cepat), tangan kiri menahan papan. Berulang 1 dtk
  RK.memalu = o => { const K = siap(), T = 1, N = K.V(-.1, .79, .52), papan = kotak([.5, .025, .18], [-.02, .7725, .52], '#a8865c', { nama: 'papan' }), paku = { bentuk: 'silinder', u: [.004, .03], p: [N.x, N.y + .012, N.z], w: '#888', nama: 'paku', uji: false };
    const gagang = { bentuk: 'silinder', u: [.014, .3], w: '#6b4a2c', gerak: true, nama: 'gagang palu', abaikan: 'Right(Hand|ForeArm)' }, kepala = { bentuk: 'kotak', u: [.035, .035, .11], w: '#555', gerak: true, nama: 'kepala palu', uji: false };
    const B = [...MEJA(.58), papan, paku, gagang, kepala];
    return K.rekam(T, (t, tr) => { const u = (t % T) / T, s01 = u < .5 ? 1 - K.sst(0, .5, u) : K.sst(.5, .68, u), ayun = Math.sin(Math.PI * Math.max(0, Math.min(1, (u - .5) / .18)));   // 1 = palu di paku
      const s = berdiri(K, t, { turun: tr + .03, condong: .2 + .04 * s01 });
      K.putar('Head', [1, 0, 0], .35); K.putar('Spine2', [0, 1, 0], .06 * ayun);
      const th = K.mix(1.45, -.22, s01), d = K.V(0, Math.sin(th), Math.cos(th));   // d = gagang dari kepalan ke kepala palu; saat kena, kepala sedikit lebih rendah dari kepalan
      const d1 = K.V(0, Math.sin(-.22), Math.cos(-.22)), G1 = N.clone().add(K.V(0, .025, 0)).addScaledVector(d1, -.26), G = G1.clone().add(K.V(.03, .19, -.03).multiplyScalar(1 - s01));   // kepalan naik saat palu diangkat
      const jr = K.V(0, -d.z, d.y);   // jari tegak lurus gagang
      genggam(K, 'Right', G, K.V(1, 0, 0), jr.clone().addScaledVector(d, 1.1).normalize(), .014, 1, [-.7, -1, -.4]);
      const pk = K.V(.17, .8, .5); K.tangan('Left', pk.clone().add(K.V(.0, .065, -.06)), { siku: [.8, -1, -.2], q: K.arahTangan('Left', K.V(-.3, 0, 1), K.V(0, 1, 0)) }); K.genggam('Left', .2, .1);
      K.pg = { Left: 1, Right: 1 };
      const pg = G.clone().addScaledVector(d, .11), kp = G.clone().addScaledVector(d, .26);
      return { sisa: s, benda: [...B.slice(0, 7).map(() => []), [pg.x, pg.y, pg.z, ...qArah(d)], [kp.x, kp.y, kp.z, ...qArah(d)]] }; }, { benda: B, jenis: 'siklus' }); };

  // basis putaran: sumbu lokal z ke 'a', y tegak lurus ke atas (benda pipih seperti gergaji)
  const qBasis = (a, x) => { const z = a.clone().normalize(), xx = x.clone().addScaledVector(z, -x.dot(z)).normalize(), y = z.clone().cross(xx); return q(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx, y, z))); };

  // menggergaji papan yang menjorok dari meja: tangan kanan mendorong-menarik gergaji (miring 40°), tangan kiri menahan papan. Berulang 1,2 dtk
  RK.menggergaji = o => { const K = siap(), T = 1.2, XC = -.2, K0 = K.V(XC, .79, .42), al = .7, a = K.V(0, -Math.sin(al), Math.cos(al)), X = K.V(1, 0, 0);
    const meja = MEJA(.5, .14).map(b => ({ ...b, p: [b.p[0] + .45, b.p[1], b.p[2]] })), papan = kotak([.9, .03, .22], [.15, .775, .42], '#a8865c', { nama: 'papan' });
    const bilah = { bentuk: 'kotak', u: [.004, .11, .5], w: '#9aa0a6', gerak: true, nama: 'bilah gergaji', uji: false }, gagang = { bentuk: 'kotak', u: [.03, .11, .1], w: '#6b4a2c', gerak: true, nama: 'gagang gergaji', abaikan: 'Right(Hand|ForeArm)' };
    const B = [...meja, papan, bilah, gagang], NS = meja.length + 1;
    return K.rekam(T, (t, tr) => { const u = (t % T) / T, o2 = .13 * Math.sin(2 * Math.PI * u), s = berdiri(K, t, { turun: tr + .05, condong: .24 + .03 * Math.sin(2 * Math.PI * u), yaw: -.08, x: -.04 });
      K.putar('Head', [1, 0, 0], .3); K.putar('Spine2', [0, 1, 0], -.05 + .04 * Math.sin(2 * Math.PI * u));
      const c = K0.clone().addScaledVector(a, o2 + .06).add(K.V(0, .02, 0)), up = K.V(0, Math.cos(al), Math.sin(al)), G = c.clone().addScaledVector(a, -.29).addScaledVector(up, .06);
      genggam(K, 'Right', G, X, a, .015, 1, [-.6, -1, -.5]);
      K.tangan('Left', K.V(.2, .865, .36), { siku: [.8, -1, -.2], q: K.arahTangan('Left', K.V(-.3, 0, 1), K.V(0, 1, 0)) }); K.genggam('Left', .2, .1);
      K.pg = { Left: 1, Right: 1 }; const qb = qBasis(a, X);
      return { sisa: s, benda: [...B.slice(0, NS).map(() => []), [c.x, c.y, c.z, ...qb], [G.x, G.y, G.z, ...qb]] }; }, { benda: B, jenis: 'siklus' }); };

  // menimba air dari sumur: tali katrol ditarik bergantian tangan kanan-kiri empat kali, ember naik dari dalam sumur sampai di atas bibir, lalu ditahan. 5 dtk
  RK.menimba = o => { const K = siap(), DUR = 5, ZW = .82, RW = .45, YB = .7, P0 = K.V(0, 2.03, ZW - .07), Q = K.V(-.02, .9, .36), L = Q.clone().sub(P0), LL = L.length(), Lu = L.clone().normalize();
    const sumur = [{ bentuk: 'silinder', u: [RW, YB], p: [0, YB / 2, ZW], w: '#8d8a80', nama: 'bibir sumur' }, kotak([.08, 2.2, .08], [.58, 1.1, ZW], '#6b4a2c', { nama: 'tiang' }), kotak([.08, 2.2, .08], [-.58, 1.1, ZW], '#6b4a2c', { nama: 'tiang' }),
      { bentuk: 'silinder', u: [.03, 1.24], p: [0, 2.12, ZW], q: [0, 0, Math.SQRT1_2, Math.SQRT1_2], w: '#5a4430', nama: 'palang', uji: false }, { bentuk: 'silinder', u: [.075, .04], p: [0, 2.04, ZW], q: [0, 0, Math.SQRT1_2, Math.SQRT1_2], w: '#4a3a2a', nama: 'katrol', uji: false }];
    const NE = 12, NT = 6, tali = { bentuk: 'silinder', u: [.008, .26], w: '#b49a6a', gerak: true, nama: 'tali', uji: false }, ember = { bentuk: 'silinder', u: [.14, .26], w: '#555b60', gerak: true, nama: 'ember', uji: false };
    const B = [...sumur, ember, ...Array.from({ length: NE + NT }, () => ({ ...tali, abaikan: 'Hand' }))];
    const TS = .9, NSTR = 4, NAIK = .45, ttk = y => P0.clone().addScaledVector(Lu, (P0.y - y) / -Lu.y);   // titik di tali sisi tangan setinggi y
    return K.rekam(DUR, (t, tr) => { const k = Math.min(NSTR - 1, Math.floor(t / TS)), uu = t < NSTR * TS ? (t - k * TS) / TS : 1, e = K.sst(.08, .8, uu), jalan = Math.min(NSTR, k + (t < NSTR * TS ? e : 1));
      const s = berdiri(K, t, { turun: tr + .02, condong: .05 - .05 * e * (t < NSTR * TS ? 1 : 0), tapak: { Left: [.12, -.02], Right: [-.14, .06] } });
      K.putar('Head', [1, 0, 0], -.25); 
      // tangan aktif (kanan di tarikan genap) dari 1,42 ke 1,0 m mengikuti tali; tangan lain lepas, naik di sisi badan, lalu menggenggam di atas
      const aktif = k % 2 ? 'Left' : 'Right', pasif = aktif === 'Left' ? 'Right' : 'Left', yA = K.mix(1.42, 1.0, e), selesai = t >= NSTR * TS;
      const yP = selesai ? 1.22 : uu < .7 ? K.mix(1.0, 1.44, K.sst(.15, .7, uu)) : 1.42, lepas = selesai ? 0 : Math.sin(Math.PI * K.sst(.1, .75, uu)) * .07;
      const hold = (sd, y, off) => { const sg = sd === 'Left' ? 1 : -1, C = ttk(y).add(K.V(0, 0, -off)); genggam(K, sd, C, K.V(-sg * .8, 0, .6), K.V(sg * .6, 0, .8), .008, 1, [sg * .7, -1, -.4]); };
      hold(aktif, selesai ? 1.02 : yA, 0); hold(pasif, yP, lepas);
      K.pg = { Left: 1, Right: 1 };
      const yb = -1.1 + NAIK * jalan, atasE = yb + .26, Lb = P0.y - .04 - atasE, out = sumur.map(() => []);
      out.push([0, yb + .13, ZW, 0, 0, 0, 1]);
      for (let i = 0; i < NE; i++) { const y = P0.y - .04 - .13 - i * Math.max(0, Lb - .26) / (NE - 1); out.push([0, y, ZW, 0, 0, 0, 1]); }
      const qt = qArah(Lu); for (let i = 0; i < NT; i++) { const P = P0.clone().addScaledVector(Lu, .13 + i * (LL - .26) / (NT - 1)); out.push([P.x, P.y, P.z, ...qt]); }
      return { sisa: s, benda: out }; }, { benda: B }); };

  // memancing: berdiri di tepi air, joran 2,4 m dipegang dua tangan (kanan di pangkal, kiri 45 cm di depannya), ujung dihentak kecil dua kali lalu diangkat pelan. Berulang 4 dtk
  RK.memancing = o => { const K = siap(), T = 4, B0 = K.V(-.13, .92, .14);
    const joran = { bentuk: 'silinder', u: [.012, 2.4], w: '#4a3a28', gerak: true, nama: 'joran', abaikan: '(Left|Right)(Hand|ForeArm)' }, gulung = { bentuk: 'silinder', u: [.035, .05], w: '#333', gerak: true, nama: 'gulungan', uji: false }, senar = { bentuk: 'silinder', u: [.0015, 4], w: '#ddd', gerak: true, nama: 'senar', uji: false };
    const B = [joran, gulung, senar];
    return K.rekam(T, (t, tr) => { const hentak = .07 * Math.exp(-((t - 1.0) ** 2) / .004) + .07 * Math.exp(-((t - 1.35) ** 2) / .004), angkat = .12 * Math.sin(Math.PI * K.sst(2.0, 3.8, t));
      const s = berdiri(K, t, { turun: tr, condong: .04 - .03 * angkat, tapak: { Left: [.14, .08], Right: [-.12, -.06] } });
      K.putar('Head', [1, 0, 0], -.1 - .2 * angkat); K.putar('Spine2', [0, 1, 0], -.05);
      const al = .55 + hentak + angkat, R = K.V(-.08, Math.sin(al), Math.cos(al)).normalize(), Bp = B0.clone().add(K.V(0, hentak * .3 + angkat * .3, 0));
      const up = K.V(0, 1, 0).addScaledVector(R, -R.y).normalize();
      genggam(K, 'Right', Bp.clone().addScaledVector(R, .08), K.V(.9, -.3, .1).normalize(), R.clone().multiplyScalar(.75).addScaledVector(up, -.65).normalize(), .012, 1, [-.8, -1, -.3]);
      genggam(K, 'Left', Bp.clone().addScaledVector(R, .44), up.clone().addScaledVector(K.V(1, 0, 0), -.5).normalize(), K.V(-.6, 0, 0).addScaledVector(R, .75).normalize(), .012, 1, [.8, -1, -.3]);
      K.pg = { Left: 1, Right: 1 };
      const c = Bp.clone().addScaledVector(R, 1.2), tip = Bp.clone().addScaledVector(R, 2.4), g = Bp.clone().addScaledVector(R, .2).addScaledVector(up, -.05);
      return { sisa: s, benda: [[c.x, c.y, c.z, ...qArah(R)], [g.x, g.y, g.z, 0, 0, Math.SQRT1_2, Math.SQRT1_2], [tip.x, tip.y - 2, tip.z, 0, 0, 0, 1]] }; }, { benda: B, jenis: 'siklus', catat: 'senar menerus ke bawah tanah (air): sembunyikan di bawah permukaan air adegan' }); };
})();
