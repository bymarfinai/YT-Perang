/* Resep gerak racikan kelompok "pintu dan benda" (tanpa kredit Tripo). Benda diletakkan dulu (meta 'benda', diam atau bergerak), tangan
   menyusul ke titik pegangnya. Badan atas dari tripo:idle, telapak di tempat kecuali disebut. Ukuran benda ada di meta klip (meter), jadi
   adegan bisa memasang aset yang seukuran: pintu 90×205 cm, meja 74 cm, peti kecil 20×12×15 cm, peti besar 90×35×45 cm, gerobak. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  const siap = () => { const K = __RK.siap(); K._hz0 = K.P('Hips').z; return K; };
  // berdiri di tempat: badan atas idle, pinggul (x, z) + turun + condong, telapak tetap (atau di 'tapak': {Left: [x, z], Right: [x, z]})
  const berdiri = (K, t, o = {}) => { const lb = K.lebarKaki * .95; K.terap(K.siklus('tripo:idle', t + (o.fase || 0)), n => K.ATAS.test(n));
    K.pinggul([o.x || 0, K.pinggulDiam - (o.turun || 0), (o.z || 0) + K._hz0], o.yaw || 0, o.condong || 0, o.guling || 0); let s = 0;
    for (const sd of ['Left', 'Right']) { const tp = o.tapak && o.tapak[sd], F = tp ? null : K.tapak(sd, (sd === 'Left' ? 1 : -1) * lb, 0);
      s = Math.max(s, tp ? K.pijak(sd, tp) : K.kaki(sd, F.p, { yaw: 0, a: F.a, lutut: o.lutut ? o.lutut(sd) : undefined })); } return s; };
  const q = Q => [Q.x, Q.y, Q.z, Q.w];
  // meraih: tangan berangkat dari posisinya di pose diam lewat garis lurus ke P (u 0→1), bobot IK naik cepat di awal; tidak menyapu benda
  const pg = w => Math.min(1, Math.max(0, w * 4));   // bobot meta.tangan: cepat penuh (jalur pergelangan cetakan sendiri sudah bebas tembus)
  const raih = (K, sd, P, u, o = {}) => { const A = K.P(sd + 'Hand'), U = K.sst(0, 1, u); K.erat = { ...K.erat, [sd]: U ** 1.5 }; K.tangan(sd, A.lerp(P, U), { ...o, q: o.q && K.wq(sd + 'Hand').slerp(o.q, K.sst(0, .9, u)), w: K.sst(0, .3, u) }); return U; };
  const pulsa = (t, puncak, lebar) => puncak.reduce((m, p) => Math.max(m, Math.exp(-((t - p) ** 2) / (2 * lebar * lebar))), 0);
  // tangan ke P lalu geser sampai kulit tangan (sarung ikut) paling jauh ke 'arah' = batas (mis. permukaan pintu); 2 putaran
  const tempel = (K, sd, P, arah, batas, o) => { const H = P.clone(); for (let u = 0; u < 3; u++) { K.tangan(sd, H, o); if (o.gg) K.genggam(sd, ...o.gg); const m = K.terjauh(new RegExp('^' + sd + 'Hand'), arah).d, e = batas - m; if (Math.abs(e) < .002) break; H.addScaledVector(arah.clone().normalize(), e); } return H; };

  // mengetuk pintu tiga kali dengan buku jari tangan kanan. Pintu di z 0,42 (muka) di depan
  RK.ketukPintu = o => { const K = siap(), DUR = 3.4, ZP = .42, pintu = { bentuk: 'kotak', u: [.9, 2.05, .05], p: [-.12, 1.025, ZP + .025], w: '#7a5b3a', nama: 'pintu' };
    return K.rekam(DUR, (t, tr) => { const s = berdiri(K, t, { turun: tr, condong: .03 }), w = Math.min(K.sst(.3, 1.05, t), 1 - K.sst(2.3, 3.1, t)), ketuk = pulsa(t, [1.25, 1.55, 1.85], .055);
      K.putar('Head', [1, 0, 0], .05);
      K.pg = { Right: pg(w) }; if (w > 0) { const o = { siku: [-.8, -1, -.2], q: K.arahTangan('Right', K.V(0, .25, 1), K.V(-1, 0, 0)) }, P = K.V(-.1, 1.28, ZP - .2), arah = K.V(0, 0, 1);
        if (w < 1) { raih(K, 'Right', P, w, o); K.genggam('Right', w, .5); } else tempel(K, 'Right', P, arah, ZP - .004 - .04 * (1 - ketuk), { ...o, gg: [1, .5] }); }
      return s; }, { benda: [pintu] }); };

  // pintu berengsel: engsel (hx, hz), lebar L, sudut f (+ = membuka menjauh ke +z); titik di daun pintu sejauh r dari engsel
  const daun = (hx, hz, L, f, sg = 1) => { const c = Math.cos(f), s = Math.sin(f); return { titik: (r, y) => [hx - sg * r * c, y, hz + r * s], pusat: [hx - sg * L / 2 * c, 1.025, hz + L / 2 * s], q: [0, Math.sin(sg * f / 2), 0, Math.cos(sg * f / 2)], n: [sg * s, 0, c] }; };   // sg 1: engsel di kanan daun (+x), −1: di kiri

  // mendorong pintu sampai terbuka: melangkah setengah langkah dengan kaki kiri, telapak kanan menekan daun pintu, dilepas, pintu terus berayun
  RK.dorongPintu = o => { const K = siap(), DUR = 3.8, HX = .45, HZ = .44, L = .9;
    const sudut = t => 1.5 * K.sst(1.0, 3.2, t) ** 1.2;
    const pintu = { bentuk: 'kotak', u: [L, 2.05, .05], w: '#7a5b3a', gerak: true, nama: 'pintu (engsel di x 0,45, z 0,44)' };
    return K.rekam(DUR, (t, tr) => { const f = sudut(t), D = daun(HX, HZ, L, f), w = Math.min(K.sst(.3, 1.0, t), 1 - K.sst(1.6, 2.2, t));
      const s = berdiri(K, t, { turun: tr, condong: .04 + .07 * K.sst(.9, 1.6, t) * (1 - K.sst(1.8, 2.6, t)) });
      K.pg = { Right: pg(w) }; if (w > 0) { const n = K.V(...D.n), o = { siku: [-.7, -1, -.4], q: K.arahTangan('Right', K.V(0, 1, 0), n.clone().negate()) }, P = K.V(...D.titik(.62, 1.12)).addScaledVector(n, -.025 - .05 - .14 * (1 - K.sst(.82, 1.15, t))); raih(K, 'Right', P, t < 1.3 ? K.sst(.3, .75, t) : w, o); K.genggam('Right', .1, .2);
        if (t > 1.0 && t < 1.62) tempel(K, 'Right', P, n, n.dot(K.V(...D.pusat)) - .025 - .003, { ...o, w: Math.min(1, w * 1.5), gg: [.1, .2] }); }
      return { sisa: s, benda: [[...D.pusat, ...D.q]] }; }, { benda: [pintu] }); };

  // menarik pintu ke arah badan: tangan kanan di gagang, menarik sambil mundur dua langkah, dilepas; pintu terus membuka pelan ke arah tokoh
  RK.tarikPintu = o => { const K = siap(), DUR = 4.2, HX = .8, HZ = .5, L = .9, R0 = .8, gagang = .95, lb = K.lebarKaki * .95, MZ = -.42, MX = -.14;
    const mundur = t => .5 * K.sst(.85, 1.6, t) + .5 * K.sst(1.5, 2.25, t), sudut = t => -.62 * K.sst(1.0, 2.4, t) ;
    const kanan = K.langkah('Right', { x: -lb, z: 0, yaw: 0 }, [{ t0: .95, t1: 1.5, ke: { x: -lb + MX, z: MZ, yaw: 0 }, tinggi: .07, jenis: 'samping' }]), kiri = K.langkah('Left', { x: lb, z: 0, yaw: 0 }, [{ t0: 1.6, t1: 2.15, ke: { x: lb + MX, z: MZ, yaw: 0 }, tinggi: .07, jenis: 'samping' }]);
    const pintu = { bentuk: 'kotak', u: [L, 2.05, .05], w: '#7a5b3a', gerak: true, nama: 'pintu (engsel di x 0,8, z 0,5; membuka ke arah tokoh)' };
    return K.rekam(DUR, (t, tr) => { const f = sudut(t), D = daun(HX, HZ, L, f), w = Math.min(K.sst(.3, .9, t), 1 - K.sst(2.25, 2.7, t)), tarik = K.sst(1.0, 1.4, t) * (1 - K.sst(2.2, 2.8, t));
      const s = berdiri(K, t, { turun: tr, x: MX * mundur(t), z: MZ * mundur(t), condong: .05 - .07 * tarik, tapak: { Left: kiri(t), Right: kanan(t) } });
      K.pg = { Right: pg(w) }; if (w > 0) { const n = K.V(...D.n), sp = K.V(-n.z, 0, n.x), P = K.V(...D.titik(R0, gagang)).addScaledVector(n, -.222).addScaledVector(sp, .05); raih(K, 'Right', P, w, { siku: [-1, -.8, -.2], q: K.arahTangan('Right', n, sp) }); K.genggam('Right', .55 * K.sst(.8, 1.0, t) * Math.min(1, w * 2), .6); }
      K.putar('Head', [1, 0, 0], .1 * w);
      const Gg = K.V(...D.titik(R0, gagang)).addScaledVector(K.V(...D.n), -.075); return { sisa: s, benda: [[...D.pusat, ...D.q], [Gg.x, Gg.y, Gg.z, ...D.q]] }; },
      { benda: [pintu, { bentuk: 'silinder', u: [.012, .12], w: '#5a5a5a', gerak: true, nama: 'gagang' }] }); };

  // mengambil peti kecil dari lantai: jongkok condong, dua tangan di sisi peti, berdiri sambil membawanya di depan pinggang
  RK.ambilLantai = o => { const K = siap(), DUR = 4.2, U = [.2, .12, .15], Z0 = .48;
    const peti = { bentuk: 'kotak', u: U, w: '#6b5a3a', gerak: true, nama: 'peti kecil' };
    const angkat = t => K.sst(2.1, 3.3, t), turun = t => .36 * K.sst(.5, 1.6, t) * (1 - K.sst(2.1, 3.3, t)), py = t => K.mix(U[1] / 2, .86, angkat(t)), pz = t => K.mix(Z0, .34, K.sst(2.9, 3.4, t));
    return K.rekam(DUR, (t, tr) => { const w = K.sst(.6, 1.75, t), s = berdiri(K, t, { turun: turun(t) + tr, condong: .55 * K.sst(.5, 1.6, t) * (1 - K.sst(2.1, 3.3, t)) + .04, lutut: sd => K.V(sd === 'Left' ? .25 : -.25, 0, 1) });
      K.putar('Head', [1, 0, 0], .25 * (1 - angkat(t)));
      if (w > 0) pegangPeti(K, K.V(0, py(t), pz(t)), U, w);
      return { sisa: s, benda: [[0, py(t), pz(t), 0, 0, 0, 1]] }; }, { benda: [peti] }); };

  // menaruh peti kecil di meja: peti dibawa di depan dada, diletakkan di meja (tinggi 74 cm), tangan dilepas dan turun
  RK.taruhMeja = o => { const K = siap(), DUR = 3.8, U = [.2, .12, .15], MT = .74, meja = { bentuk: 'kotak', u: [.9, MT, .5], p: [0, MT / 2, .62], w: '#8a6a45', nama: 'meja' };
    const peti = { bentuk: 'kotak', u: U, w: '#6b5a3a', gerak: true, nama: 'peti kecil' }, taruh = t => K.sst(.6, 1.7, t), py = t => K.mix(.9, MT + U[1] / 2 + .002, taruh(t)) + .05 * Math.sin(Math.PI * taruh(t)), pz = t => K.mix(.3, .48, taruh(t));
    return K.rekam(DUR, (t, tr) => { const w = 1 - K.sst(2.25, 2.95, t), s = berdiri(K, t, { turun: tr, condong: .04 + .14 * Math.sin(Math.PI * K.sst(.6, 2.6, t)) });
      if (w > 0) pegangPeti(K, K.V(0, py(t) + .03 * K.sst(.6, 1.5, t) + .1 * K.sst(1.9, 2.25, t), pz(t) - .05 * K.sst(1.9, 2.3, t)), U, w);
      return { sisa: s, benda: [[...meja.p, 0, 0, 0, 1], [0, py(t), pz(t), 0, 0, 0, 1]] }; }, { benda: [meja, peti] }); };

  // dua tangan di sisi peti (ukuran U, pusat C), lengan meraih kalau u < 1; telapak menempel tanpa masuk
  const pegangPeti = (K, C, U, u, rapat = .25) => { K.pg = { Left: pg(u), Right: pg(u) }; for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, P = K.V(sg * (U[0] / 2 + .05), C.y + .03, C.z - .02).add(K.V(sg * .1 * (1 - u), .12 * (1 - u), 0)), o = { siku: [sg * .9, -.6, -.1], q: K.arahTangan(sd, K.V(-sg * .2, -.35, .9), K.V(sg, 0, 0)) };
      if (u < 1) { const sn = K.ambil(), H = tempel(K, sd, P, K.V(-sg, 0, 0), -sg * C.x - U[0] / 2 - .003, { ...o, gg: [rapat, .2] }); K.terap(sn); raih(K, sd, H.add(K.V(sg * .05 * (1 - u), 0, 0)), Math.min(1, u * 1.4), o); K.genggam(sd, rapat * Math.min(1, u * 1.4), .2); } else tempel(K, sd, P, K.V(-sg, 0, 0), -sg * C.x - U[0] / 2 - .003, { ...o, gg: [rapat, .2] }); } };
  // memegang benda silinder (botol, sendok, mangkuk) di tangan sd: telapak menghadap sumbu benda; hasil pusat benda
  const genggamBotol = (K, sd, P, arahJari, nTelapak, w, rapat = .75) => { K.tangan(sd, P, { w, siku: [sd === 'Left' ? .8 : -.8, -1, -.2], q: K.arahTangan(sd, arahJari, nTelapak.clone().negate()) }); K.genggam(sd, rapat * w, .55); };

  // minum dari botol air: botol dibawa dari depan pinggang ke mulut, dimiringkan, kepala menengadah, lalu turun
  RK.minum = o => { const K = siap(), DUR = 4.6, botol = { bentuk: 'silinder', u: [.038, .18], w: '#3f4a35', gerak: true, nama: 'botol air' };
    return K.rekam(DUR, (t, tr) => { const s = berdiri(K, t, { turun: tr }), a = K.sst(.6, 1.6, t) * (1 - K.sst(3.2, 4.1, t)), mir = 1.1 * K.sst(1.5, 2.1, t) * (1 - K.sst(2.8, 3.3, t));
      K.putar('Neck', [1, 0, 0], -.25 * mir); K.putar('Head', [1, 0, 0], -.3 * mir);
      const M = K.P('Head').add(K.V(-.01, -.03, .22)), Q0 = K.rotX(-.15), Q = K.rotX(-1.0 - .9 * mir), mulut = M.clone().add(K.V(0, -.09, .0).applyQuaternion(Q)), awal = K.V(-.2, .92, .27);
      const C = awal.clone().lerp(mulut, a), qb = Q0.clone().slerp(Q, a), ax = K.V(0, 1, 0).applyQuaternion(qb), lat = K.V(1, 0, 0).applyQuaternion(qb);
      const P = C.clone().addScaledVector(lat, -(.038 + .042)).addScaledVector(ax, -.02).add(K.V(0, 0, -.035).applyQuaternion(qb));
      genggamBotol(K, 'Right', P, K.V(0, 0, 1).applyQuaternion(qb), lat, 1, .8); K.pg = { Right: 1 };
      return { sisa: s, benda: [[C.x, C.y, C.z, ...q(qb)]] }; }, { benda: [botol] }); };

  // makan dari mangkuk: tangan kiri memegang mangkuk di depan dada, tangan kanan menyendok lalu ke mulut (berulang 2,4 dtk)
  RK.makan = o => { const K = siap(), DUR = 2.4, mangkuk = { bentuk: 'silinder', u: [.075, .06], w: '#8f8a7a', gerak: true, nama: 'mangkuk' }, sendok = { bentuk: 'kotak', u: [.025, .008, .15], w: '#9a9a9a', gerak: true, nama: 'sendok' };
    return K.rekam(DUR, (t, tr) => { const s = berdiri(K, t, { turun: tr, condong: .06 }), u = (t % DUR) / DUR, ke = Math.sin(Math.PI * K.sst(.15, .55, u)) ** .7, sendokUp = Math.max(0, Math.sin(2 * Math.PI * u));
      K.putar('Head', [1, 0, 0], .22 - .12 * ke);
      const B0 = K.V(.13, .98, .3), M = K.P('Head').add(K.V(0, -.09, .19)), S = B0.clone().add(K.V(-.02, .03, 0)).lerp(M, ke);
      tempel(K, 'Left', B0.clone().add(K.V(.085, -.08, -.09)), K.V(0, 1, 0), B0.y - .03 - .003, { siku: [.8, -1, -.2], q: K.arahTangan('Left', K.V(-.5, .15, 1), K.V(0, -1, 0)), gg: [.3, .55] });
      const qs = K.rotX(1.0 * (1 - ke) - .4 * ke).multiply(K.rotY(-.5)), ujung = K.V(0, 0, .06).applyQuaternion(qs); genggamBotol(K, 'Right', S.clone().sub(ujung).add(K.V(-.02, .03 * (1 - ke), -.03)), K.V(.4, .1, 1), K.V(.3, 1, 0), 1, .6);
      K.pg = { Left: 1, Right: 1 }; return { sisa: s, benda: [[B0.x, B0.y, B0.z, 0, 0, 0, 1], [S.x, S.y, S.z, ...q(qs)]] }; }, { jenis: 'siklus', benda: [mangkuk, sendok] }); };

  // membaca surat/peta lipat: dua tangan memegang ujung atas kertas di depan dada, kepala menunduk, mata mengikuti baris (berulang 4 dtk)
  RK.bacaSurat = o => { const K = siap(), DUR = 4, U = [.22, .004, .3], kertas = { bentuk: 'kotak', u: U, w: '#e8e0c8', gerak: true, nama: 'surat' };
    return K.rekam(DUR, (t, tr) => { const s = berdiri(K, t, { turun: tr, condong: .05 }), u = t / DUR, baris = (u * 3) % 1, gy = .01 * Math.sin(2 * Math.PI * u);
      K.putar('Head', [1, 0, 0], .42 + .06 * baris); K.putar('Head', [0, 1, 0], .08 * Math.sin(2 * Math.PI * baris));
      const qk = K.rotX(-1.0), C = K.V(0, 1.06 + gy, .3), atas = K.V(0, 0, -U[2] / 2).applyQuaternion(qk);   // kertas condong ke wajah
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, P = C.clone().add(atas.clone().multiplyScalar(.75)).add(K.V(sg * (U[0] / 2 + .01), -.02, -.02)); K.tangan(sd, P, { siku: [sg * .9, -1, -.2], q: K.arahTangan(sd, K.V(-sg * .5, .6, .4), K.V(-sg * .4, -.2, 1)) }); K.genggam(sd, .45, .7); }
      K.pg = { Left: 1, Right: 1 }; return { sisa: s, benda: [[C.x, C.y, C.z, ...q(qk)]] }; }, { jenis: 'siklus', benda: [kertas] }); };

  // menunjuk peta di meja: condong, telapak kiri bertumpu di meja, telunjuk kanan berpindah ke tiga titik di peta
  RK.tunjukPeta = o => { const K = siap(), DUR = 5.4, MT = .76, meja = { bentuk: 'kotak', u: [1.1, MT, .7], p: [0, MT / 2, .72], w: '#8a6a45', nama: 'meja' }, peta = { bentuk: 'kotak', u: [.62, .004, .46], p: [-.05, MT + .002, .62], w: '#d9cfa8', nama: 'peta' };
    const titik = [[0, -.14, .5], [.7, -.14, .5], [1.6, -.24, .55], [2.6, -.08, .62], [3.6, -.02, .53], [4.3, -.02, .53], [5.4, -.14, .46]];
    return K.rekam(DUR, (t, tr) => { const c = K.sst(.2, 1.0, t) * (1 - K.sst(4.5, 5.3, t)), s = berdiri(K, t, { turun: tr + .05 * c, condong: .05 + .36 * c, z: .05 * c });
      K.putar('Head', [1, 0, 0], .15 * c);
      const T0 = K.kunci(titik, t), ujung = K.V(T0[0], MT + .016 + .04 * (1 - K.sst(.9, 1.2, t)), T0[1]);
      const angkat = .2 * K.sst(4.2, 4.7, t), u = Math.min(K.sst(.2, .9, t), 1 - K.sst(4.6, 5.3, t)); if (u > 0) { const oL = { siku: [1, .2, -.6], q: K.arahTangan('Left', K.V(-.15, 0, 1), K.V(0, 1, 0)) }, oR = { siku: [-.9, -.3, -.4], q: K.arahTangan('Right', K.V(.15, -.6, .8), K.V(0, .8, .6)) };
        const PL = K.V(.27, MT + .1 + angkat + .12 * (1 - K.sst(.6, .9, t)), .48 - angkat * 1.3).add(K.V(.03, .2, -.06).multiplyScalar(Math.sin(Math.PI * K.sst(0, 1, u)))), H = ujung.clone().add(K.V(.02, .12 + angkat + .12 * (1 - K.sst(.6, .9, t)), -.13 - angkat * .4));
        K.pg = { Left: pg(u), Right: pg(u) }; raih(K, 'Left', PL, u, oL); K.genggam('Left', .08 * u, 0); raih(K, 'Right', H, u, oR); K.genggam('Right', .95 * u, .6 * u, { Index: .05 });
        if (u >= 1) { const tip = K.terjauh(/^RightHand/, K.V(0, -1, 0)); if (-tip.d < MT + .01) { K.tangan('Right', H.add(K.V(0, MT + .012 + tip.d, 0)), oR); K.genggam('Right', .95, .6, { Index: .05 }); } } }
      return s; }, { benda: [meja, peta] }); };

  // mendorong gerobak tangan (berulang): berjalan condong, dua tangan di ujung gagang; gerobak ada di klip dan ikut maju sejauh 'laju'
  const gerobak = (zG, arah) => { const sg = arah, badan = { bentuk: 'kotak', u: [.62, .32, .9], p: [0, .56, zG], w: '#6e5537', nama: 'bak gerobak' };
    const gagang = [-1, 1].map(x => ({ bentuk: 'kotak', u: [.035, .035, .62], p: [x * .26, .8 - .0, zG - sg * .72], q: [Math.sin(-sg * .12 / 2), 0, 0, Math.cos(-sg * .12 / 2)], w: '#5a4430', nama: 'gagang' }));
    const roda = [-1, 1].map(x => ({ bentuk: 'silinder', u: [.22, .05], p: [x * .36, .22, zG], q: [0, 0, Math.SQRT1_2, Math.SQRT1_2], w: '#3b3027', nama: 'roda', uji: false }));
    return [badan, ...gagang, ...roda]; };
  const gagangY = (b, z) => { const th = 2 * Math.asin(b.q[0]); return b.p[1] - Math.tan(th) * (z - b.p[2]); };   // tinggi sumbu gagang miring di z
  RK.dorongGerobak = o => { const K = siap(), Ts = .62, RA = K.rencanaJalan({ Ts, d: .3, tinggi: .05 }), ZG = RA.pinggulDi(0).z + 1.41, B = gerobak(ZG, 1);   // pinggul klip jalan tidak di z 0
    return K.jalanRencana({ ...RA, pinggulDi: t => RA.pinggulDi(t).add(K.V(0, -.04, -.02)) }, { Ts, condong: .22, wl: 0, meta: { benda: B },
      sesudah: (t, G) => { K.pg = { Left: 1, Right: 1 }; for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, z = ZG - .72 - .31 + .07, P = K.V(sg * .326, gagangY(B[1], z) + .08, z - .04); K.tangan(sd, P, { siku: [sg * .5, -.4, -1], q: K.arahTangan(sd, K.V(-sg * .1, -.8, .55), K.V(sg, .1, 0)) }); K.genggam(sd, .85, .5); } } }); };
  // menarik gerobak (berulang): berdiri di antara dua gagang, tangan memegang gagang di sisi pinggang, gerobak di belakang
  RK.tarikGerobak = o => { const K = siap(), Ts = .66, RA = K.rencanaJalan({ Ts, d: .3, tinggi: .05 }), ZG = RA.pinggulDi(0).z - .89, B = gerobak(ZG, -1);
    B.forEach(b => { if (b.nama === 'gagang') { b.p[0] *= 1.35; b.u[2] = .9; b.p[2] = ZG + .74; b.p[1] = .72; } });
    return K.jalanRencana({ ...RA, pinggulDi: t => RA.pinggulDi(t).add(K.V(0, -.03, 0)) }, { Ts, condong: .2, wl: 0, meta: { benda: B },
      sesudah: (t, G) => { K.pg = { Left: 1, Right: 1 }; for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, z = ZG + .74 + .45 - .2, P = K.V(sg * .395, gagangY(B[1], z + .07) + .1, z + .04); K.tangan(sd, P, { siku: [sg * .3, .2, -1], q: K.arahTangan(sd, K.V(-sg * .1, -1, .35), K.V(sg, .1, 0)) }); K.genggam(sd, .3, .4); } } }); };

  // mengangkat peti besar berdua: _a di asal, _b di seberang (1,7 m) menghadap balik; jongkok, pegang tali di ujung peti, berdiri bersama
  RK.angkatPeti = o => { const K = siap(), DUR = 5, b = o.peran === 'b', J = 1.7, C = K.V(0, 0, J / 2), U = [.45, .35, .9];
    const peti = { bentuk: 'kotak', u: U, w: '#5e4b30', gerak: true, nama: 'peti besar' }, tali = { bentuk: 'kotak', u: [.2, .025, .03], w: '#8a7a55', gerak: true, nama: 'pegangan tali', uji: false }, naik = t => K.sst(2.4, 3.6, t), py = t => U[1] / 2 + .6 * naik(t);
    return K.rekam(DUR, (t, tr) => { const turun = .34 * K.sst(.5, 1.7, t) * (1 - naik(t)), w = K.sst(.9, 1.9, t);
      const s = berdiri(K, t, { turun: turun + tr, condong: .5 * K.sst(.5, 1.7, t) * (1 - naik(t)) + .06 * naik(t), fase: b ? 1.1 : 0, lutut: sd => K.V(sd === 'Left' ? .3 : -.3, 0, 1) });
      K.pg = { Left: pg(w), Right: pg(w) }; for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; if (w > 0) { const P = K.V(sg * .07, py(t) + .1 + .03 + .1 * (1 - w), C.z - U[2] / 2 - .1 - .08 * (1 - w)), o = { siku: [sg * .6, -1, -.4], q: K.arahTangan(sd, K.V(-sg * .1, -.8, .6), K.V(0, .6, 1)) };
        const sn = K.ambil(), H = tempel(K, sd, P, K.V(0, 0, 1), C.z - U[2] / 2 - .004, { ...o, gg: [.85, .5] }); if (w < 1) { K.terap(sn); raih(K, sd, H, w, o); K.genggam(sd, .85 * w, .5); } } }   // raih ke titik tempel, bukan ke P: jempol tidak mendahului
      if (b) K.putarAsal(Math.PI, C);
      return b ? s : { sisa: s, benda: [[0, py(t), C.z, 0, 0, 0, 1], [0, py(t) + .1, C.z - U[2] / 2 - .04, 0, 0, 0, 1], [0, py(t) + .1, C.z + U[2] / 2 + .04, 0, 0, 0, 1]] }; }, b ? {} : { benda: [peti, tali, { ...tali }], pasangan: 'tripo:angkat_peti_b', sentuh: 'Hand' }); };
})();
