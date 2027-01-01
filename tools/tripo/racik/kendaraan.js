/* Resep gerak racikan kelompok "kendaraan dan hewan" (tanpa kredit Tripo). Dijalankan di halaman galeri oleh tools/tripo/racik-gerak.cjs,
   sesudah racik/alat.js. Kendaraan diletakkan dulu (meta 'benda', kotak seukuran aset stok), kaki dan tangan menyusul ke tempatnya.
   Jip = stok jip-40 (tools/forma/kit-kendaraan-perang.mjs): di klip pusat jip ada di (JX, 0, JZ) menghadap +z, sama dengan tokoh,
   jadi di adegan pasang jip-40 di titik itu terhadap tokoh, tanpa diputar. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  const q = Q => [Q.x, Q.y, Q.z, Q.w];
  const JX = -1.15, JZ = .1, FL = .515;   // pusat jip-40 di klip, tinggi lantai bak
  const J = (x, z) => [x + JX, z + JZ];   // koordinat engine jip-40 → klip
  // setir jip-40: pusat (0,36; 1,15; 0,21) engine, jari-jari 0,2, miring 48° (normal ke arah sopir, ke atas-belakang)
  const TH = 48 * Math.PI / 180, SC = [.36 + JX, 1.15, .21 + JZ], SN = [0, Math.cos(TH), -Math.sin(TH)], SE2 = [0, Math.sin(TH), Math.cos(TH)];
  const kotak = (u, p, w = '#646843', o = {}) => ({ bentuk: 'kotak', u, p, w, ...o });
  // badan jip yang dekat sopir (diuji) + sisi lain (gambar saja)
  const jip = () => { const B = [], X = x => x + JX, Z = z => z + JZ, ol = '#73774f', ol2 = '#646843';
    B.push(kotak([1.48, .03, 1.95], [X(0), FL - .015, Z(-.525)], ol2, { nama: 'lantai' }));
    B.push(kotak([.036, .145, .45], [X(.755), .5125, Z(.025)], ol, { nama: 'ambang' }));
    B.push(kotak([.036, .22, .10], [X(.755), .55, Z(-.25)], ol));
    B.push(kotak([.036, .48, 1.22], [X(.755), .68, Z(-.91)], ol, { nama: 'dinding' }));
    B.push(kotak([.036, .22, .07], [X(.755), .55, Z(.235)], ol));
    B.push(kotak([.036, .51, .18], [X(.755), .695, Z(.36)], ol));
    B.push(kotak([.036, .48, 1.95], [X(-.755), .68, Z(-.525)], ol, { uji: false }));
    B.push(kotak([1.48, .18, .22], [X(0), .93, Z(.35)], ol, { nama: 'dasbor' }));
    B.push(kotak([1.48, .325, .06], [X(0), .6775, Z(.43)], ol));
    B.push(kotak([.06, .75, .04], [X(.73), 1.375, Z(.42)], ol2, { nama: 'tiang kaca' }));
    B.push(kotak([1.4, .67, .015], [X(0), 1.365, Z(.42)], '#9fb3b8', { nama: 'kaca' }));
    B.push(kotak([.05, .03, .5], [X(.78), .5, Z(.05)], '#222'));
    B.push(kotak([.37, .04, 1.07], [X(.605), .8, Z(.985)], ol, { nama: 'spatbor' }));
    B.push(kotak([.86, .4, .95], [X(0), .8, Z(.925)], ol, { uji: false }));
    for (const [x, z] of [[.63, -1.02], [.63, 1.02], [-.63, -1.02], [-.63, 1.02]]) B.push({ bentuk: 'silinder', u: [.36, .17], p: [X(x), .36, Z(z)], q: [0, 0, Math.SQRT1_2, Math.SQRT1_2], w: '#222', uji: x > 0 });
    for (const s of [1, -1]) { const o = s > 0 ? {} : { uji: false }, cx = X(s * .36), cz = Z(-.12);   // jok 46×44 cm, sudut membulat r 7 cm
      B.push(kotak([.46, .08, .30], [cx, .75, cz], '#7b7458', s > 0 ? { nama: 'jok' } : o), kotak([.32, .08, .44], [cx, .75, cz], '#7b7458', o));
      for (const dx of [-.16, .16]) for (const dz of [-.15, .15]) B.push({ bentuk: 'silinder', u: [.07, .08], p: [cx + dx, .75, cz + dz], w: '#7b7458', ...o });
      B.push({ bentuk: 'silinder', u: [.035, .195], p: [X(s * .36), .6125, Z(-.12)], w: '#222', ...(s > 0 ? {} : { uji: false }) });
      B.push(kotak([.44, .44, .05], [X(s * .36), 1.06, Z(-.404)], '#7b7458', { q: [-Math.sin(4.5 * Math.PI / 180), 0, 0, Math.cos(4.5 * Math.PI / 180)], ...(s > 0 ? { nama: 'sandaran (miring 9° ke belakang)' } : { uji: false }) })); }
    return B; };
  // setir: piringan + jari-jari yang ikut berputar (sudut a), tiang setir ke dasbor
  const setir = a => { const T = THREE, qt = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -TH), qa = qt.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), a));
    const tiang = SC.map((c, i) => c - SN[i] * .26);
    return [{ bentuk: 'silinder', u: [.2, .03], p: SC, q: q(qt), w: '#1d1d1d', abaikan: 'Hand', nama: 'setir' }, { bentuk: 'kotak', u: [.38, .02, .035], p: SC.map((c, i) => c + SN[i] * .018), q: q(qa), w: '#333', uji: false },
      { bentuk: 'silinder', u: [.025, .52], p: tiang, q: q(qt), w: '#1d1d1d', nama: 'tiang setir' }]; };
  // titik pegang di pelek setir: sudut b dari puncak (+ = ke kiri tokoh), setir diputar a
  const pegangSetir = (K, sd, b, a = 0) => { const V = K.V, c = V(...SC), n = V(...SN), e2 = V(...SE2), e1 = V(1, 0, 0), g = b + a, sg = sd === 'Left' ? 1 : -1;
    const rad = e1.clone().multiplyScalar(Math.sin(g)).add(e2.clone().multiplyScalar(Math.cos(g))), tg = e1.clone().multiplyScalar(Math.cos(g)).add(e2.clone().multiplyScalar(-Math.sin(g)));
    const P = c.clone().addScaledVector(rad, .2).addScaledVector(n, .02).addScaledVector(rad, .032), jari = rad.clone().multiplyScalar(-.25).add(n.clone().multiplyScalar(-.9)).addScaledVector(tg, sg * .2);
    return { P: P.addScaledVector(jari.clone().normalize(), -.065), o: { siku: [sg * .6, -1, -.3], q: K.arahTangan(sd, jari, rad.clone().addScaledVector(n, .5)) } }; };
  // tinggi pinggul duduk di jok sopir: pantat dan paha tepat di atas jok (0,79 m)
  const JOK = .79, XS = .36 + JX, ZS = -.17 + JZ;
  const JOKK = [JX + .36 - .16, JX + .36 + .16, JZ - .12 - .15, JZ - .12 + .1, JOK];   // kotak jok sopir untuk pengangkat tokoh tebal (meta.jok)
  // telapak di lantai jip (klip): tumit di lantai, ujung terangkat (tukik, seperti di pedal), yaw ke dalam supaya ujung tidak kena dinding
  const KAKI = { Left: { x: -.53, z: .32, tk: -.6, yaw: -.2 }, Right: { x: -1.07, z: .36, tk: -.75, yaw: 0 } }, MASUK = { Left: { x: -.49, z: .31, tk: -.6, yaw: -.35 }, Right: { x: -.55, z: .36, tk: -.75, yaw: 0 } };
  const kakiSopir = (K, D = KAKI) => { const F = {}; for (const sd of ['Left', 'Right']) { const d = D[sd], T = K.tapak(sd, d.x, d.z, d.yaw); F[sd] = { p: K.putarTumit(sd, T.p, d.yaw, d.tk), a: d.tk, yaw: d.yaw }; } return F; };
  const tegakkan = (K, c) => { K.putar('Spine1', [1, 0, 0], -c * .25); K.putar('Neck', [1, 0, 0], -c * .2); K.putar('Head', [1, 0, 0], -c * .25); };
  const pantatDiJok = P => P.x > XS - .2 && P.x < XS + .2 && P.z > -.12 - .21 + JZ && P.z < -.12 + .2 + JZ;
  const siapJip = () => { const K = __RK.siap(); K.tanah = (x, z) => x < -.42 && x > -1.88 && z > -1.42 && z < 1 ? FL : 0; return K; };
  const tinggiDuduk = (K, F) => { let ys = JOK + .1; K.terap(K.pose('tripo:sit', 0), n => K.ATAS.test(n));
    for (let u = 0; u < 4; u++) { K.pinggul([XS, ys, ZS], 0, .26); for (const s of ['Left', 'Right']) K.kaki(s, F[s].p, { yaw: F[s].yaw || 0, a: F[s].a, lutut: [s === 'Left' ? .6 : -.55, .3, 1] });
      ys += JOK + .01 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/, pantatDiJok); } return ys; };
  // jalur telapak: bezier kubik A → B lewat titik kendali c1, c2 ([x, y, z] pergelangan, m); tanpa kendali = angkat lurus setinggi h
  const bez = (K, A, B, c1, c2, u) => { const V = K.V, P1 = Array.isArray(c1) ? V(...c1) : A.clone().add(V(0, c1, 0)), P2 = Array.isArray(c2) ? V(...c2) : B.clone().add(V(0, c2, 0)), w = 1 - u;
    return A.clone().multiplyScalar(w * w * w).addScaledVector(P1, 3 * w * w * u).addScaledVector(P2, 3 * w * u * u).addScaledVector(B, u * u * u); };

  // naik ke jip-40 lewat sisi sopir lalu duduk dan memegang setir (turun: klip yang sama diputar mundur)
  RK.naikJip = o => { const K = siapJip(), DUR = 6.2, lb = K.lebarKaki * .95, hz0 = K.P('Hips').z, hy0 = K.pinggulDiam, V = K.V, balik = o.arah === 'turun';
    const F0 = { Left: K.tapak('Left', lb, 0), Right: K.tapak('Right', -lb, 0) }, FD = kakiSopir(K);
    const F1 = kakiSopir(K, MASUK);   // pijakan pertama di lantai jip
    const ys = tinggiDuduk(K, FD);
    const H = t => K.kunci([[0, 0, hy0, hz0, 0], [.8, 0, hy0, hz0, 0], [1.4, -.07, hy0 - .01, hz0 - .09, -.2], [1.8, -.225, hy0 - .01, hz0 - .07, -.12], [2.0, -.255, hy0, hz0 - .06, -.04], [2.45, -.31, hy0 + .11, hz0 - .07, .02], [2.9, -.40, hy0 + .15, ZS + .06, .1],
      [3.55, -.60, ys + .24, ZS + .02, .12], [3.875, (XS - .6) / 2, ys + .12, ZS + .01, .15], [4.15, XS, ys + .09, ZS + .01, .18], [4.65, XS, ys, ZS, .26], [DUR, XS, ys, ZS, .26]], t);
    // telapak: [t0, t1, dari, ke, angkat dari, angkat ke]
    const jalurKaki = { Right: [[1.0, 1.9, F0.Right, F1.Right, [-.14, .71, .08], [-.5, .8, .19]], [3.6, 4.15, F1.Right, FD.Right, [-.62, .74, .24], [-1.05, .78, .265]]], Left: [[2.05, 2.95, F0.Left, F1.Left, [.04, .7, .0], [-.5, .83, .02]], [4.75, 5.25, F1.Left, FD.Left, .035, .035]] };
    const kakiDi = (sd, t) => { let F = F0[sd]; for (const [t0, t1, A, B, h1, h2] of jalurKaki[sd]) { if (t >= t1) { F = B; continue; } if (t > t0) { const u = K.sst(t0, t1, t); return { p: bez(K, A.p, B.p, h1, h2, u), a: K.mix(A.a || 0, B.a || 0, u), yaw: K.mix(A.yaw || 0, B.yaw || 0, K.sst(0, .55, u)), udara: true }; } break; } return { p: F.p, a: F.a, yaw: F.yaw || 0 }; };
    const duduk = t => K.sst(3.2, 4.65, t);
    const tiang = V(.73 + JX - .075, 1.18, .42 + JZ - .12);   // tangan kanan di tiang kaca depan (sisi dalam)
    const r = K.rekam(DUR, (T, turun) => { const t = balik ? DUR - T : T, h = H(t), wd = duduk(t);
      K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : wd * .4, n => K.ATAS.test(n)));
      let s = 0, ang = 0; const s0 = K.ambil(); for (let u = 0; u < 3; u++) { K.terap(s0, n => K.ATAS.test(n)); K.pinggul([h[0], h[1] - turun * (1 - wd) + ang, h[2]], 0, h[3]); tegakkan(K, h[3] * .6 * (1 - wd)); K.putar('Head', [1, 0, 0], -.15 * wd);
        s = 0; for (const sd of ['Left', 'Right']) { const f = kakiDi(sd, t); const x = K.kaki(sd, f.p, { yaw: f.yaw, a: f.a, lutut: [(sd === 'Left' ? 1 : -1) * (sd === 'Left' ? .1 + .5 * wd : -.3 - .3 * K.sst(1.5, 1.85, t) + 1.3 * K.sst(3.75, 4.15, t)), .3, 1] }); if (!f.udara) s = Math.max(s, x); }
        if (h[0] > XS + .3) break; const lo = K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/, pantatDiJok); if (lo >= JOK + .008) break; ang += JOK + .01 - lo; }
      K.putar('Head', [0, 1, 0], -.25 * K.sst(.6, 1.3, t) * (1 - K.sst(3.4, 4.2, t)));
      // tangan kanan: tiang kaca 0,5–3,5 dtk, lalu ke setir; tangan kiri ke setir sesudah duduk
      const pgR = Math.min(K.sst(.45, 1.15, t), 1 - K.sst(3.3, 3.75, t)), wsR = K.sst(3.55, 4.3, t), wsL = K.sst(4.4, 5.2, t), pg = { Left: 1, Right: 0 };
      if (pgR > 0) { const oT = { siku: [-.5, -1, -.4], q: K.arahTangan('Right', V(0, .3, 1), V(-1, 0, .3)) }, A = K.P('RightHand'); K.tangan('Right', A.lerp(tiang, K.sst(0, 1, pgR)), { ...oT, w: K.sst(0, .3, pgR) }); K.genggam('Right', .9 * pgR, .5); pg.Right = pgR; }
      const wpL = K.sst(1.85, 2.7, t); if (wpL > 0) { const a = K.P('LeftUpLeg'), l = K.P('LeftLeg'), P = a.clone().lerp(l, .6).add(V(.02, .105, 0)).add(V(.07, .1, .05).multiplyScalar(Math.sin(Math.PI * K.sst(0, 1, wpL)))), A = K.P('LeftHand');   // tangan kiri bertumpu di paha
        K.tangan('Left', A.lerp(P, K.sst(0, 1, wpL)), { w: K.sst(0, .3, wpL), siku: [.8, -.3, -.5], q: K.arahTangan('Left', l.clone().sub(a), V(0, 1, 0)) }); }
      for (const [sd, w, b] of [['Right', wsR, -1.05], ['Left', wsL, 1.05]]) if (w > 0) { const g = pegangSetir(K, sd, b), A = K.P(sd + 'Hand'), Pm = g.P.clone().add(V(0, .04, -.15));   // lewat atas-belakang pelek: tidak menyapu dasbor
        K.tangan(sd, A.lerp(Pm, K.sst(0, .6, w)).lerp(g.P, K.sst(.45, 1, w)), { ...g.o, w: K.sst(0, .3, w) }); K.genggam(sd, .85 * w, .5); pg[sd] = Math.max(pg[sd], w); }
      K.pg = pg;
      return t > 3.5 ? 0 : s; }, { benda: [...jip(), ...setir(0)], tanpaPijak: false, jok: JOKK });
    r.catat = 'pinggul duduk ' + ys.toFixed(3) + ' m'; return r; };

  // menyetir jip-40: duduk di jok sopir, setir diputar ke kiri dan kanan, kepala melihat ke arah belokan. Berulang 4 dtk
  RK.menyetir = o => { const K = siapJip(), DUR = 4, V = K.V, FD = kakiSopir(K), ys = tinggiDuduk(K, FD);
    const sudut = t => .5 * Math.sin(2 * Math.PI * t / DUR);
    const r = K.rekam(DUR, (t) => { const a = sudut(t);
      K.terap(K.campur(K.siklus('tripo:idle', t * 1.5), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : .4, n => K.ATAS.test(n)));
      K.pinggul([XS, ys, ZS], 0, .26, -.04 * a / .5); K.putar('Head', [1, 0, 0], -.15);
      for (const sd of ['Left', 'Right']) K.kaki(sd, FD[sd].p, { yaw: FD[sd].yaw, a: FD[sd].a, lutut: [sd === 'Left' ? .6 : -.55, .3, 1] });
      K.putar('Spine2', [0, 1, 0], .08 * a); K.putar('Head', [0, 1, 0], .45 * Math.sin(2 * Math.PI * (t - .25) / DUR));
      for (const [sd, b] of [['Right', -1.05], ['Left', 1.05]]) { const g = pegangSetir(K, sd, b, a); K.tangan(sd, g.P, g.o); K.genggam(sd, .85, .5); }
      K.pg = { Left: 1, Right: 1 };
      return { sisa: 0, benda: [...jip().map(() => []), ...setir(a).map(b => [...b.p, ...(b.q || [0, 0, 0, 1])])] }; }, { benda: [...jip(), ...setir(0).map(b => ({ ...b, gerak: true }))], jenis: 'siklus', laju: [0, 0, 0], jok: JOKK, tanpaPijak: true });
    return r; };

  // ---------- hewan tunggangan (belum ada aset kuda/unta di stok: badannya di klip berupa silinder dan kotak seukuran) ----------
  // arah silinder: sumbu lokal y diputar ke vektor d
  const qArah = d => { const T = THREE, v = new T.Vector3(...d).normalize(); return q(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v)); };
  // H: hewan { r (jari-jari badan), yb (tinggi sumbu badan), pj (panjang), pelana (tinggi atas pelana), sanggur [x, y, z] pergelangan kaki (atau null = kaki menggantung), leher [y, z] }
  const tunggang = (K, H, o) => { const { DUR } = o, V = K.V;
    const kaki = s => { const sg = s === 'Left' ? 1 : -1; return H.sanggur ? V(sg * H.sanggur[0], H.sanggur[1], H.sanggur[2]) : V(sg * (H.r + .08), H.yb - .05, .12); };
    const pantat = P => Math.abs(P.x) < .16 && P.z > -.25 && P.z < .2;
    const lutut = s => [(s === 'Left' ? 1 : -1) * .22, 0, 1];
    let yh = H.pelana + .12; K.terap(K.pose('tripo:sit', 0), n => K.ATAS.test(n));
    for (let u = 0; u < 4; u++) { K.pinggul([0, yh, 0], 0, .05); for (const s of ['Left', 'Right']) K.kaki(s, kaki(s), { yaw: s === 'Left' ? .25 : -.25, a: .15, lutut: lutut(s) });
      yh += H.pelana + .004 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/, pantat); }
    const badan = [{ bentuk: 'silinder', u: [H.r, H.pj], p: [0, H.yb, .05], q: qArah([0, 0, 1]), w: H.warna, nama: 'badan ' + H.nama, abaikan: 'UpLeg|Leg|Foot|Toe' },
      { bentuk: 'kotak', u: [.24, .06, .46], p: [0, H.pelana - .03, -.02], w: '#6b4226', nama: 'pelana' },
      { bentuk: 'silinder', u: [H.r * .45, H.leher[2]], p: [0, H.leher[0], H.leher[1]], q: qArah([0, .75, .65]), w: H.warna, nama: 'leher' },
      { bentuk: 'kotak', u: [H.r * .7, H.r * .7, H.r * 1.6], p: [0, H.leher[0] + H.leher[2] * .38, H.leher[1] + H.leher[2] * .33 + H.r * .5], w: H.warna, nama: 'kepala', uji: false },
      ...[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sz]) => ({ bentuk: 'silinder', u: [.055, H.yb], p: [sx * H.r * .55, H.yb / 2, sz * H.pj * .36 + .05], w: H.warna, nama: 'kaki hewan', uji: false })),
      ...(H.punuk ? [{ bentuk: 'bola', u: [H.punuk[0]], p: [0, H.punuk[1], H.punuk[2]], w: H.warna, nama: 'punuk', uji: false }] : []),
      ...['Left', 'Right'].map(s => ({ bentuk: 'kotak', u: [.1, .02, .12], p: kaki(s).toArray().map((x, i) => i === 1 ? x - .1 : x), w: '#444', nama: 'sanggurdi', uji: false }))];
    const NB = badan.length;
    return K.rekam(DUR, t => { const g = o.gerak(t);   // {y, roll, pitch, yaw, kepala, tali}
      K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : .35, n => K.ATAS.test(n)));
      K.pinggul([0, yh + g.y, g.z || 0], 0, .05 + g.pitch, g.roll); K.putar('Spine1', [1, 0, 0], -g.pitch * .6); K.putar('Head', [1, 0, 0], -g.pitch * .4 - .05); K.putar('Spine1', [0, 0, 1], -g.roll * .7);
      for (const s of ['Left', 'Right']) { const f = kaki(s); f.y += g.yHewan * .7; K.kaki(s, f, { yaw: s === 'Left' ? .25 : -.25, a: .15, lutut: lutut(s) }); }
      // tangan memegang tali kekang di depan pelana
      const pg = {}; for (const s of ['Left', 'Right']) { const sg = s === 'Left' ? 1 : -1, P = V(sg * .1, H.pelana + .2 + g.y * .5 + g.tali, .3 + (g.z || 0));
        K.tangan(s, P, { siku: [sg * .5, -1, -.4], q: K.arahTangan(s, V(-sg * .3, -.2, 1), V(sg * .2, 1, .3)) }); K.genggam(s, .9, .5); pg[s] = 1; }
      K.pg = pg;
      const dy = g.yHewan, qb = qArah([0, Math.sin(g.pitchHewan), Math.cos(g.pitchHewan)]);
      const f = badan.map(b => [b.p[0], b.p[1] + dy, b.p[2], ...(b.q || [0, 0, 0, 1])]); f[0] = [0, H.yb + dy, .05, ...qb];
      return { sisa: 0, benda: f }; }, { benda: badan.map(b => ({ ...b, gerak: true })), jenis: 'siklus', laju: [0, 0, 0], kecepatan: o.laju, tanpaPijak: true, jok: [-.12, .12, -.25, .21, H.pelana], catat: H.nama }); };

  const KUDA = { nama: 'kuda (tinggi punggung 1,55 m)', r: .31, yb: 1.2, pj: 1.5, pelana: 1.55, sanggur: [.40, 1.1, .2], leher: [1.55, .78, .7], warna: '#7a4a2a' };
  const UNTA = { nama: 'unta (tinggi punuk 2,0 m)', r: .34, yb: 1.62, pj: 1.6, pelana: 2.02, sanggur: null, leher: [1.75, .95, .9], punuk: [.3, 1.9, -.45], warna: '#c8a06a' };
  // berkuda jalan: badan kuda naik-turun dua kali per langkah, penunggang mengikuti dan bergoyang sedikit. Berulang 1,2 dtk, 1,6 m/dtk
  RK.berkuda = o => { const K = __RK.siap(), T = 1.2, w = 2 * Math.PI / T;
    return tunggang(K, KUDA, { DUR: T, laju: 1.6, gerak: t => ({ y: .02 * Math.cos(2 * w * t - .6), yHewan: .025 * Math.cos(2 * w * t), pitchHewan: .03 * Math.sin(w * t), roll: .035 * Math.sin(w * t), pitch: .03 * Math.cos(2 * w * t - .6), z: .01 * Math.sin(2 * w * t), tali: .02 * Math.sin(2 * w * t) }) }); };
  // naik unta: langkah unta (dua kaki sesisi bersamaan) membuat penunggang berayun lebar ke samping dan ke depan-belakang. Berulang 1,6 dtk
  RK.berunta = o => { const K = __RK.siap(), T = 1.6, w = 2 * Math.PI / T;
    return tunggang(K, UNTA, { DUR: T, laju: 1.3, gerak: t => ({ y: .03 * Math.cos(2 * w * t), yHewan: .03 * Math.cos(2 * w * t + .4), pitchHewan: .04 * Math.sin(2 * w * t), roll: .09 * Math.sin(w * t), pitch: .07 * Math.sin(2 * w * t + .5), z: .02 * Math.sin(2 * w * t + .5), tali: .03 * Math.sin(w * t) }) }); };

  // ---------- mendayung sampan: duduk di bangku menghadap buritan (+z tokoh = buritan), dua dayung di dulang dayung ----------
  // perahu di klip: dasar 6 cm di atas tanah (lantai y 0,1), bangku 0,40, dulang dayung x ±0,62 y 0,62 z 0; tumpuan kaki di z 0,5
  RK.mendayung = o => { const K = __RK.siap(), T = 2.4, V = K.V, LT = .1, BK = .40, OL = [.62, .62, 0], cat = '#8a6a44';
    K.tanah = () => LT;
    const perahu = [kotak([1.1, .06, 3.6], [0, LT - .03, 0], cat, { nama: 'dasar perahu' }), kotak([.05, .55, 3.4], [.6, LT + .225, 0], cat, { nama: 'lambung kiri' }), kotak([.05, .55, 3.4], [-.6, LT + .225, 0], cat, { nama: 'lambung kanan' }),
      kotak([1.15, .04, .26], [0, BK - .02, -.12], '#9b7b52', { nama: 'bangku' }), kotak([1.15, .04, .26], [0, BK - .02, 1.3], '#9b7b52', { uji: false }), kotak([.5, .14, .05], [0, LT + .07, .72], '#6b4c2e', { nama: 'tumpuan kaki' })];
    const NP = perahu.length;
    // langkah dayung: u 0 = tangkap (condong ke depan, tangan jauh), 0–0,45 = tarik, 0,45–1 = kembali (bilah di atas air)
    const fase = t => (t / T) % 1, tarik = u => u < .45 ? K.sst(0, .45, u) : 1 - K.sst(.45, 1, u);
    const F = { Left: K.tapak('Left', .12, .5), Right: K.tapak('Right', -.12, .5) };
    let yh = BK + .12; K.terap(K.pose('tripo:sit', 0), n => K.ATAS.test(n));
    const pantat = P => Math.abs(P.x) < .18 && P.z > -.25 && P.z < .02;
    for (let u = 0; u < 4; u++) { K.pinggul([0, yh, -.1], 0, .1); for (const sd of ['Left', 'Right']) K.kaki(sd, F[sd].p, { a: F[sd].a, lutut: [(sd === 'Left' ? 1 : -1) * .3, .4, 1] }); yh += BK + .004 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/, pantat); }
    const dayung = (sd, H) => { const sg = sd === 'Left' ? 1 : -1, P = V(sg * OL[0], OL[1], OL[2]), d = P.clone().sub(H).normalize(), ujung = P.clone().addScaledVector(d, 1.55), m = H.clone().add(ujung).multiplyScalar(.5);
      return { batang: [m.x, m.y, m.z, ...qArah(d.toArray())], bilah: [...P.clone().addScaledVector(d, 1.4).toArray(), ...qArah(d.toArray())], L: H.distanceTo(ujung) }; };
    // bilah masuk air saat tangkap (tangan naik), tetap di air selama tarik, keluar di akhir tarik (tangan turun) dan kembali di atas air
    const pegang = (u, sd) => { const sg = sd === 'Left' ? 1 : -1, w = tarik(u), air = K.sst(0, .08, u) * (1 - K.sst(.42, .52, u)), naik = u < .45 ? 0 : Math.sin(Math.PI * K.sst(.45, 1, u)) * .05;
      return V(sg * .2, .64 + .09 * air - naik, K.mix(.62, .16, w)); };
    const g0 = { Left: dayung('Left', pegang(0, 'Left')), Right: dayung('Right', pegang(0, 'Right')) };
    const benda = [...perahu, ...['Left', 'Right'].flatMap(sd => [{ bentuk: 'silinder', u: [.022, g0[sd].L], w: '#a88a5c', gerak: true, nama: 'dayung', uji: false }, { bentuk: 'kotak', u: [.16, .5, .02], w: '#a88a5c', gerak: true, nama: 'bilah dayung', uji: false }])];
    return K.rekam(T, t => { const u = fase(t), w = tarik(u), c = K.mix(.5, -.28, w);   // condong: 0,5 rad ke depan saat tangkap, −0,28 saat akhir tarikan
      K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : .3, n => K.ATAS.test(n)));
      K.pinggul([0, yh, -.1], 0, c); K.putar('Spine1', [1, 0, 0], .1 * c); K.putar('Head', [1, 0, 0], -c * .55);
      for (const sd of ['Left', 'Right']) K.kaki(sd, F[sd].p, { a: F[sd].a, lutut: [(sd === 'Left' ? 1 : -1) * .3, .4, 1] });
      const out = perahu.map(() => []);
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, H = pegang(u, sd);
        K.tangan(sd, H, { siku: [sg * .7, -.6, -.4], q: K.arahTangan(sd, V(0, -.85, .5), V(0, .5, .85)) }); K.genggam(sd, 1, .6);
        const g = dayung(sd, H); out.push(g.batang, g.bilah); }
      K.pg = { Left: 1, Right: 1 };
      return { sisa: 0, benda: out }; }, { benda, jenis: 'siklus', laju: [0, 0, 0], kecepatan: -1.2, tanpaPijak: true, jok: [-.575, .575, -.25, .01, BK], catat: 'perahu bergerak ke −z tokoh' }); };
})();
