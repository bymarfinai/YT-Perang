/* Resep gerak racikan kelompok "pindah tempat" (tanpa kredit Tripo). Dijalankan di halaman galeri oleh tools/tripo/racik-gerak.cjs,
   sesudah racik/alat.js. Badan atas dan ayunan lengan dari tripo:walk / tripo:idle, kaki diletakkan sendiri (K.langkah + IK).
   Klip berulang (siklus) dipanggang di tempat: laju maju dibuang dan dicatat di 'laju' (m per klip), seperti klip jalan Tripo. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  // langkah bergantian kanan-kiri, satu langkah tiap Ts detik: kaki k (genap = kanan) mendarat di dasar + k·d (vektor per langkah)
  const gantian = (K, { Ts, ayun = .72, d, lebar, k0 = -4, k1 = 12, jenis = 'maju', tinggi, yaw = 0, mulai = 'Right' }) => {
    const L = { Left: [], Right: [] }, awal = {}, pos = (s, k) => ({ x: (s === 'Left' ? 1 : -1) * lebar * Math.cos(yaw) + k * d[0], z: -(s === 'Left' ? 1 : -1) * lebar * Math.sin(yaw) + k * d[1], yaw });
    for (let k = k0; k <= k1; k++) { const s = (k % 2 === 0) === (mulai === 'Right') ? 'Right' : 'Left'; if (!(s in awal)) awal[s] = pos(s, k - 1); L[s].push({ t0: k * Ts, t1: k * Ts + ayun * Ts, ke: pos(s, k), jenis, tinggi }); }
    return { Left: K.langkah('Left', awal.Left, L.Left), Right: K.langkah('Right', awal.Right, L.Right) }; };
  const naikTurun = (t, Ts, ayun, amp = .012) => -amp * (.5 + .5 * Math.cos(2 * Math.PI * (t - ayun * Ts) / Ts));   // pinggul terendah saat kaki mendarat

  // jalan mundur: langkah 34 cm, bola kaki mendarat dulu, ayunan lengan kecil dan terbalik, badan sedikit condong ke depan
  RK.mundur = o => { const K = __RK.siap(), Ts = 20 / 30, ay = .7, d = -.32, v = d / Ts, DUR = 2 * Ts, lb = K.lebarKaki * .95;
    const kaki = gantian(K, { Ts, ayun: ay, d: [0, d], lebar: lb, jenis: 'mundur', tinggi: .06 });
    return K.jalan({ DUR, kaki, meta: { jenis: 'siklus', laju: [0, 0, +(v * DUR).toFixed(4)] }, geser: t => [0, v * t],
      pinggul: t => [.012 * Math.cos(Math.PI * (t - ay * Ts) / Ts), K.pinggulDiam - .03 + naikTurun(t, Ts, ay), d * ((t - ay * Ts) / Ts - .5) + .02, 0, .05],
      atas: t => { const k = Math.floor(t / Ts), s = k % 2 === 0 ? 'Right' : 'Left'; return { tau: K.tauWalk(s, t / Ts - k, true), w: .45, wl: .5 }; } }); };
  // melangkah ke samping (kiri = +x): kaki depan menjauh 28 cm, kaki belakang menyusul; badan atas dari idle
  RK.samping = o => { const K = __RK.siap(), sg = o.arah === 'kanan' ? -1 : 1, D = .28, DUR = 1, lb = K.lebarKaki * .95, v = sg * D / DUR, dp = sg > 0 ? 'Left' : 'Right', bl = sg > 0 ? 'Right' : 'Left';
    const L = { [dp]: [], [bl]: [] }, px = (s, k) => ({ x: (s === 'Left' ? 1 : -1) * lb + sg * k * D, z: 0, yaw: 0 });
    for (let k = -3; k <= 5; k++) { L[dp].push({ t0: k, t1: k + .42, ke: px(dp, k), jenis: 'samping', tinggi: .05 }); L[bl].push({ t0: k + .5, t1: k + .9, ke: px(bl, k), jenis: 'samping', tinggi: .04 }); }
    const kaki = { [dp]: K.langkah(dp, px(dp, -4), L[dp]), [bl]: K.langkah(bl, px(bl, -4), L[bl]) };
    return K.jalan({ DUR, kaki, meta: { jenis: 'siklus', laju: [+(v * DUR).toFixed(4), 0, 0] }, geser: t => [v * t, 0],
      pinggul: t => [sg * D * (t - .9) + sg * .012 * Math.sin(2 * Math.PI * (t - .2)), K.pinggulDiam - .03 - .012 * (.5 + .5 * Math.cos(2 * Math.PI * (t - .45) * 2)), 0, 0, .03, -sg * .03 * Math.sin(2 * Math.PI * t)],
      atas: t => ({ klip: 'tripo:idle', tau: t, w: 1 }), sesudah: () => K.putar('Head', [0, 1, 0], sg * .25) }); };

  // berbelok di tempat: sudut (derajat, + = ke kiri), 3–4 langkah kecil; kepala mendahului badan
  RK.belok = o => { const K = __RK.siap(), th = o.sudut * Math.PI / 180, sg = Math.sign(th), lb = K.lebarKaki * .95, n = Math.abs(o.sudut) > 120 ? 4 : 3, Ts = .42;
    const dp = sg > 0 ? 'Left' : 'Right', bl = sg > 0 ? 'Right' : 'Left', tp = (s, a) => ({ x: (s === 'Left' ? 1 : -1) * lb * Math.cos(a), z: -(s === 'Left' ? 1 : -1) * lb * Math.sin(a), yaw: a });
    const L = { Left: [], Right: [] }, A0 = .35; let s = dp;
    for (let i = 0; i < n; i++) { const a = i === n - 1 ? th : th * (i + 1) / (n - 1), sdI = i % 2 ? bl : dp; L[sdI].push({ t0: A0 + i * Ts, t1: A0 + i * Ts + Ts * .85, ke: tp(sdI, Math.min(Math.abs(a), Math.abs(th)) * sg), jenis: 'samping', tinggi: .045 }); }
    const DUR = A0 + n * Ts + .55, kaki = { Left: K.langkah('Left', tp('Left', 0), L.Left), Right: K.langkah('Right', tp('Right', 0), L.Right) }, yaw = t => th * K.sst(A0 - .05, A0 + (n - .6) * Ts, t);
    return K.jalan({ DUR, kaki, meta: {}, pinggul: t => [0, K.pinggulDiam - .015 - .02 * Math.sin(Math.PI * K.sst(A0 - .1, A0 + n * Ts, t)), 0, yaw(t), .03],
      atas: t => ({ klip: 'tripo:idle', tau: t, w: 1 }), sesudah: t => { const lead = th * K.sst(A0 - .2, A0 + (n - 1.2) * Ts, t) - yaw(t); K.putar('Spine2', [0, 1, 0], lead * .35); K.putar('Head', [0, 1, 0], lead * .65); } }); };

  // mulai jalan dari berdiri / berhenti dari jalan: langkah memanjang (berhenti: memendek), badan atas berbaur idle ↔ walk
  const TSJ = .6, DJ = .5;   // irama jalan racikan: 0,6 dtk dan 50 cm per langkah (± 0,83 m/dtk)
  RK.mulaiHenti = o => { const K = __RK.siap(), mulai = o.arah === 'mulai', Ts = TSJ, P = mulai ? [.25, .42, DJ, DJ, DJ, DJ] : [DJ, DJ, DJ, .4, .22, 0], A0 = mulai ? .4 : 0;
    const D = mulai ? K.deret({ P, Ts, A0, akhir: .1 }) : null, n = P.length;
    const R0 = mulai ? null : K.deret({ P: [DJ / 2, ...P], Ts, A0: A0 - Ts, z0: -DJ * 1.5 - DJ / 4, akhir: .8 }), DD = mulai ? D : R0, DUR = mulai ? D.DUR : A0 + n * Ts + .8;
    const jw = t => mulai ? K.sst(A0 - .1, A0 + 1.6 * Ts, t) : 1 - K.sst(A0 + (n - 2.5) * Ts, A0 + (n - .3) * Ts, t), ph = t => (t - A0) / Ts;
    return K.jalan({ DUR, kaki: DD.kaki, meta: {}, pinggul: t => { const c = DD.tengah(t); return [c[0] + .012 * Math.sin(Math.PI * ph(t)) * jw(t), K.pinggulDiam - .005 - .02 * jw(t) - .012 * jw(t) * (.5 + .5 * Math.cos(2 * Math.PI * (ph(t) - .72))), c[1] + .03 * jw(t), 0, .04 * jw(t)]; },
      atas: t => { const i = Math.max(0, Math.min(n - 1, Math.floor(ph(t)))); return { tau: K.tauWalk(DD.sisi(mulai ? i : i + 1), ph(t) - i), w: jw(t) }; } }); };

  // jalan terseok (kaki kanan sakit): kaki kanan diseret pendek dan rendah, tumpu di kanan singkat, badan miring ke kanan saat menumpu
  RK.terseok = o => { const K = __RK.siap(), DUR = 1.4, D = .62, lb = K.lebarKaki * .95, v = D / DUR;
    const L = { Left: [], Right: [] }, px = (s, z) => ({ x: (s === 'Left' ? 1 : -1) * lb, z, yaw: s === 'Right' ? -.12 : 0 });
    for (let k = -3; k <= 4; k++) { L.Right.push({ t0: k * DUR, t1: k * DUR + .62, ke: px('Right', k * D), tinggi: .05, angkat: .1, dorong: .14, tumit: .06 }); L.Left.push({ t0: k * DUR + .8, t1: k * DUR + 1.18, ke: px('Left', k * D + .3), tinggi: .065 }); }
    const kaki = { Left: K.langkah('Left', px('Left', -4 * D + .3), L.Left), Right: K.langkah('Right', px('Right', -4 * D), L.Right) };
    const tg = K.tengah(kaki, DUR / 2), tumpuK = t => { const u = ((t % DUR) + DUR) % DUR; return K.sst(.55, .7, u) * (1 - K.sst(.95, 1.15, u)); };   // menumpu di kaki kanan
    return K.jalan({ DUR, kaki, meta: { jenis: 'siklus', laju: [0, 0, +D.toFixed(4)] }, geser: t => [0, v * t],
      pinggul: t => { const c = tg(t); return [c[0] - .03 * tumpuK(t) + .015, K.pinggulDiam - .03 + .01 * tumpuK(t), c[1] + .02, 0, .1, -.07 * tumpuK(t)]; },
      atas: t => ({ klip: 'tripo:walk', tau: K.tauWalk(t % DUR < .7 ? 'Right' : 'Left', ((t % DUR) % .7) / .7), w: .5, wl: .4 }),
      sesudah: t => { K.putar('Spine1', [0, 0, 1], .08 * tumpuK(t)); K.putar('Head', [1, 0, 0], .12); } }); };

  // naik / turun lereng 15°: berjalan dari lantai datar ke lereng (turun: dari dataran tinggi ke lantai). Lereng digambar sebagai benda
  RK.lereng = o => { const K = __RK.siap(), naik = o.arah === 'naik', th = 15 * Math.PI / 180, tn = Math.tan(th), Lr = 3.4, H = Lr * tn, Ts = naik ? .72 : .66;
    K.tanah = naik ? (x, z) => z < 0 ? 0 : Math.min(z, Lr) * tn : (x, z) => z < 0 ? H : z > Lr ? 0 : H - z * tn;
    const d = naik ? .42 : .44, n = 8, z0 = -.9, A0 = .45, Dr = K.deret({ P: [d / 2, d, d, d, d, d, d, 0], Ts, A0, z0, tinggi: naik ? .09 : .06, ayun: .74, akhir: .5, opsi: naik ? {} : { dorong: .1, angkat: .16, pra: .24 } }), kaki = Dr.kaki, DUR = Dr.DUR, hz = t => Dr.tengah(t)[1];
    const jw = t => K.sst(A0 - .1, A0 + Ts, t) * (1 - K.sst(A0 + (n - 1.5) * Ts, DUR - .1, t));
    const tinggiP = t => { const z = hz(t); return (K.tanah(0, z - .12) + K.tanah(0, z + .12)) / 2; };
    const lr = naik ? [{ bentuk: 'kotak', u: [1.4, .4, Lr], q: [Math.sin(-th / 2), 0, 0, Math.cos(-th / 2)], p: [0, Math.sin(th) * Lr / 2 - Math.cos(th) * .2, Math.cos(th) * Lr / 2 + Math.sin(th) * .2], w: '#9c8462' }, { bentuk: 'kotak', u: [1.4, H, 2], p: [0, H / 2, Lr * Math.cos(th) * 0 + Lr + 1], w: '#8e7757' }]
                    : [{ bentuk: 'kotak', u: [1.4, H, 2.4], p: [0, H / 2, -1.2], w: '#8e7757' }, { bentuk: 'kotak', u: [1.4, .4, Lr / Math.cos(th)], q: [Math.sin(th / 2), 0, 0, Math.cos(th / 2)], p: [0, H / 2 - Math.cos(th) * .2, Lr / 2 - Math.sin(th) * .2], w: '#9c8462' }];
    return K.jalan({ DUR, kaki, meta: { benda: lr, lereng: { arah: o.arah, sudut: 15, panjang: Lr } },
      pinggul: t => [.012 * Math.sin(Math.PI * (t - A0) / Ts) * jw(t), tinggiP(t) + K.pinggulDiam - .01 - (naik ? .03 : .05) * jw(t) - .012 * jw(t) * (.5 + .5 * Math.cos(2 * Math.PI * (t - A0 - .74 * Ts) / Ts)), hz(t), 0, (naik ? .14 : -.02) * jw(t) + (naik ? .02 : 0)],
      atas: t => { const i = Math.max(0, Math.min(n - 1, Math.floor((t - A0) / Ts))), s = i % 2 ? 'Left' : 'Right'; return { tau: K.tauWalk(Dr.sisi(i), (t - A0) / Ts - i), w: jw(t), wl: .8 }; },
      sesudah: t => K.putar('Head', [1, 0, 0], (naik ? -.1 : .18) * jw(t)) }); };
  // tangga tegak (kayu): anak tangga tiap 28 cm di z = 0,34; kaki kanan-kiri bergantian naik satu anak, tangan menyusul dua anak.
  // Turun = naik diputar mundur. Tangan menggenggam anak tangga dari atas, kaki menapak dengan bola kaki.
  RK.tanggaTegak = o => { const K = __RK.siap(), ZL = .34, JR = .28, RR = .018, lb = K.lebarKaki * .95, HX = .12, MV = .62, A0 = .5;
    const zA = ZL - K.ball.Right.z, kakiDi = (s, j) => j ? K.V((s === 'Left' ? 1 : -1) * lb, j * JR + RR + K.a0, zA) : K.V((s === 'Left' ? 1 : -1) * lb, K.a0, ZL - .12 - K.ujung.Right.z);
    const tanganDi = (s, j) => K.V((s === 'Left' ? 1 : -1) * HX, j * JR + .036, ZL - .085);
    const urut = [['F', 'Right', 0, 1], ['H', 'Right', 3, 5], ['F', 'Left', 0, 2], ['H', 'Left', 4, 6], ['F', 'Right', 1, 3], ['H', 'Right', 5, 7], ['F', 'Left', 2, 4], ['H', 'Left', 6, 8]];
    const gerak = urut.map((m, i) => ({ jenis: m[0], s: m[1], dari: m[2], ke: m[3], t0: A0 + i * MV, t1: A0 + i * MV + MV * .85 })), DUR = A0 + urut.length * MV + .7;
    const posisi = (jenis, s, t) => { const L = gerak.filter(g => g.jenis === jenis && g.s === s); let j = L[0].dari; for (const g of L) if (t >= g.t1) j = g.ke; const g = L.find(g => t >= g.t0 && t < g.t1); const di = jenis === 'F' ? kakiDi : tanganDi;
      if (!g) return { p: di(s, j), u: 1 }; const u = K.sst(0, 1, (t - g.t0) / (g.t1 - g.t0)), P0 = di(s, g.dari), P1 = di(s, g.ke), mundur = jenis === 'F' ? .12 : .09;
      return { p: K.bez([P0, P0.clone().add(K.V(0, .09, -mundur * .3)), P1.clone().add(K.V(0, .07, -mundur)), P1], u), u, g }; };
    const tinggiKaki = t => { const a = posisi('F', 'Left', t).p.y, b = posisi('F', 'Right', t).p.y; return Math.max(a, b) * .6 + Math.min(a, b) * .4 - K.a0; };
    const ky = []; for (let i = 0; i <= 80; i++) { const t = DUR * i / 80; ky.push([t, tinggiKaki(t)]); } const yH = t => { let s = 0, w = 0; for (const [tt, y] of ky) { const g = Math.exp(-((tt - t) ** 2) / (2 * .18 ** 2)); s += g * y; w += g; } return s / w; };
    const rung = []; for (let j = 1; j <= 12; j++) rung.push({ bentuk: 'silinder', u: [RR, .7, RR], p: [0, j * JR, ZL], q: [0, 0, Math.SQRT1_2, Math.SQRT1_2], w: '#8a6a45', abaikan: 'Hand|Foot|Toe' });
    rung.push({ bentuk: 'kotak', u: [.04, 3.5, .06], p: [.37, 1.75, ZL], w: '#7a5a3a' }, { bentuk: 'kotak', u: [.04, 3.5, .06], p: [-.37, 1.75, ZL], w: '#7a5a3a' });
    let r = K.rekam(DUR, (t, turun) => { const naikW = K.sst(.1, A0 + .2, t);
      K.terap(K.diam, n => K.ATAS.test(n)); K.pinggul([0, yH(t) + K.pinggulDiam - .07 - turun, zA - .2 - .03 * naikW - .06 * (1 - K.sst(A0, A0 + MV, t))], 0, -.03 * naikW);
      K.putar('Spine1', [1, 0, 0], -.04); K.putar('Head', [1, 0, 0], -.3 * naikW);
      let s = 0; for (const sd of ['Left', 'Right']) { const f = posisi('F', sd, t); s = Math.max(s, K.kaki(sd, f.p, { a: f.g ? Math.sin(Math.PI * f.u) * .25 : 0, lutut: [sd === 'Left' ? .5 : -.5, .35, 1] })); }
      for (const sd of ['Left', 'Right']) { const h = posisi('H', sd, t), w = K.sst(0, A0, t), P = h.p.clone(), awalP = K.V((sd === 'Left' ? 1 : -1) * .2, .82, zA - .02);
        K.tangan(sd, awalP.clone().lerp(P, w), { siku: [(sd === 'Left' ? 1 : -1) * .8, -1, -.4] }); const gp = h.g ? 1 - Math.sin(Math.PI * h.u) : 1;
        K.tangan(sd, awalP.clone().lerp(P, w), { siku: [(sd === 'Left' ? 1 : -1) * .8, -1, -.4], q: K.arahTangan(sd, [0, -.15, 1], [0, 1, -.25]), w: w });
        K.genggam(sd, .95 * w * gp + .15, .2); }
      return s; }, { benda: rung, tanggaTegak: { z: ZL, jarak: JR, anak: 12 } });
    r.catat = 'tangan akhir di anak 7–8, kaki di anak 3–4'; if (o.arah === 'turun') r = K.balik(r); return r; };
  // lompat parit selebar 80 cm (z 0 … 0,8): ancang-ancang 3 langkah lari kecil, tolakan kaki kanan, mendarat kaki kiri, lalu berhenti
  RK.lompatParit = o => { const K = __RK.siap(), lb = K.lebarKaki * .95, P = (s, z) => ({ x: (s === 'Left' ? 1 : -1) * lb, z, yaw: 0 }), Z0 = -1.95;
    const L = { Right: [{ t0: .35, t1: .7, ke: P('Right', -1.6), tinggi: .08 }, { t0: 1.05, t1: 1.38, ke: P('Right', -.27), tinggi: .12, dorong: .2 }, { t0: 1.5, t1: 2.42, ke: P('Right', 1.55), tinggi: .38, dorong: .3, pra: .12 }],
      Left: [{ t0: .7, t1: 1.05, ke: P('Left', -.95), tinggi: .12 }, { t0: 1.3, t1: 2.08, ke: P('Left', 1.08), tinggi: .3, dorong: .28, tumit: .3 }, { t0: 2.72, t1: 3.05, ke: P('Left', 1.55), tinggi: .05 }] };
    const kaki = { Left: K.langkah('Left', P('Left', Z0), L.Left), Right: K.langkah('Right', P('Right', Z0), L.Right) }, DUR = 3.7;
    const ky = [[0, 0], [.5, -.02], [1.0, -.05], [1.42, -.07], [1.58, -.02], [1.83, .17], [2.08, -.06], [2.22, -.11], [2.5, -.07], [3.0, -.04], [3.7, 0]];
    const kz = [[0, Z0], [.7, -1.73], [1.05, -1.22], [1.38, -.6], [1.56, -.2], [2.08, .98], [2.42, 1.33], [3.0, 1.52], [3.7, 1.55]];
    const lari = t => K.sst(.2, .8, t) * (1 - K.sst(2.4, 3.4, t)), dRun = K.dur('tripo:run');
    return K.rekam(DUR, (t, turun) => { const w = lari(t), P2 = K.siklus('tripo:run', t * dRun / .7);
      K.terap(K.campur(K.diam, P2, n => K.LENGAN.test(n) ? w * .7 : w * .5, n => K.ATAS.test(n)));
      K.pinggul([0, K.pinggulDiam + K.hermite(ky, 1, t) - turun, K.hermite(kz, 1, t)], 0, .08 + .14 * w + .1 * K.sst(1.3, 1.5, t) * (1 - K.sst(1.9, 2.4, t)));
      K.putar('Head', [1, 0, 0], -.1 * w); let s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
      const melayang = t > 1.52 && t < 2.08; return melayang ? 0 : s; }, { benda: [{ bentuk: 'kotak', u: [2.4, .004, .8], p: [0, .002, .4], w: '#3a2e22', uji: false }, { bentuk: 'kotak', u: [2.4, .06, .18], p: [0, .03, -.1], w: '#7d6a4c', uji: false }, { bentuk: 'kotak', u: [2.4, .06, .18], p: [0, .03, .9], w: '#7d6a4c', uji: false }], lubang: [[-1.2, 1.2, 0, .8]], parit: { z0: 0, z1: .8 } }, { putaran: 2 }); };

  // merangkak (tangan dan lutut): urutan menyamping lutut kiri, tangan kiri, lutut kanan, tangan kanan; 26 cm per putaran 1,6 dtk
  RK.merangkak = o => { const K = __RK.siap(), DUR = 1.6, D = .26, v = D / DUR, B = K.B, RL = .055, panjangBadan = .58;
    const titik = (jenis, s) => { const fase = { Left: { K: 0, H: .25 }, Right: { K: .5, H: .75 } }[s][jenis], x = (s === 'Left' ? 1 : -1) * (jenis === 'K' ? .1 : .16), y = jenis === 'K' ? RL : .045, z0 = jenis === 'K' ? 0 : panjangBadan, L = [];
      for (let n = -2; n <= 3; n++) L.push({ t0: (n + fase) * DUR, t1: (n + fase + .32) * DUR, ke: K.V(x, y, z0 + (n + 1) * D - fase * D), tinggi: jenis === 'K' ? .05 : .07 }); return K.jejak(K.V(x, y, z0 - 2 * D - fase * D), L); };
    const T4 = { LK: titik('K', 'Left'), RK: titik('K', 'Right'), LH: titik('H', 'Left'), RH: titik('H', 'Right') };
    return K.rekam(DUR, (t, turun) => { const g = v * t, lk = T4.LK(t).p, rk = T4.RK(t).p, lh = T4.LH(t).p, rh = T4.RH(t).p;
      let hy = .5, pit = 1.25; const hz = (lk.z + rk.z) / 2 + .1, hx = (lk.x + rk.x) / 2 * .3;
      for (let it = 0; it < 5; it++) { K.terap(K.diam, n => K.ATAS.test(n)); K.pinggul([hx, hy, hz - g], .04 * Math.sin(2 * Math.PI * t / DUR), pit, .03 * Math.sin(2 * Math.PI * t / DUR));
        K.putar('Neck', [1, 0, 0], -pit * .55); K.putar('Head', [1, 0, 0], -pit * .35);
        const U = K.P('LeftUpLeg').add(K.P('RightUpLeg')).multiplyScalar(.5), l1 = K.panjang.Left[0], dz = U.z - (hz - g - .1), want = RL + Math.sqrt(Math.max(.01, l1 * l1 - dz * dz)) - .005; hy += want - U.y;
        const S = K.P('LeftArm').add(K.P('RightArm')).multiplyScalar(.5), la = (K.lengan.Left[0] + K.lengan.Left[1]) * .93 + .085; pit += (S.y - la) / .45 * .9; }
      for (const [sd, kp] of [['Left', lk], ['Right', rk]]) { const Kp = kp.clone().sub(K.V(0, 0, g)), U = K.P(sd + 'UpLeg'), l1 = K.panjang[sd][0], d = Kp.clone().sub(U); d.setLength(l1); const Kn = U.clone().add(d);
        B[sd + 'UpLeg'] && K.R.A.arahkan(B[sd + 'UpLeg'], B[sd + 'Leg'], K.dunia(Kn)); K.segar(); const Kr = K.P(sd + 'Leg'), An = Kr.clone().add(K.V(0, .035, -1).setLength(K.panjang[sd][1])); K.R.A.arahkan(B[sd + 'Leg'], B[sd + 'Foot'], K.dunia(An)); K.segar();
        K.R.A.setW(B[sd + 'Foot'], K.rotX(Math.PI - .45).multiply(K.qKaki[sd])); K.R.A.setW(B[sd + 'ToeBase'], K.rotX(Math.PI - .05).multiply(K.qJari[sd])); K.segar(); }
      for (const [sd, hp] of [['Left', lh], ['Right', rh]]) { const H = hp.clone().sub(K.V(0, 0, g)); K.tangan(sd, H, { siku: [(sd === 'Left' ? 1 : -1) * .35, 0, -1] }); K.tangan(sd, H, { siku: [(sd === 'Left' ? 1 : -1) * .35, 0, -1], q: K.arahTangan(sd, [(sd === 'Left' ? .15 : -.15), 0, 1], [0, 1, 0]) }); K.genggam(sd, .05, -1.2); for (let u = 0; u < 4; u++) { const lo = K.terendah(new RegExp('^' + sd + 'Hand')); if (lo >= .006) break; H.y += .008 - lo; K.tangan(sd, H, { siku: [(sd === 'Left' ? 1 : -1) * .35, 0, -1], q: K.arahTangan(sd, [(sd === 'Left' ? .15 : -.15), 0, 1], [0, 1, 0]) }); K.genggam(sd, .05, -1.2); } }
      return 0; }, { jenis: 'siklus', laju: [0, 0, D], tanpaPijak: true, rendah: true }, { putaran: 0 }); };
  // merayap tiarap tanpa senjata: siku kanan maju + lutut kiri ditarik ke samping, lalu badan didorong; bergantian. 36 cm per putaran 2,4 dtk
  RK.merayap = o => { const K = __RK.siap(), DUR = 2.4, D = .36, v = D / DUR, B = K.B, A = K.R.A, YT = .022;
    const fase = (t, sd) => { const u = (((t / DUR) % 1) + 1) % 1, f0 = sd === 'Right' ? 0 : .5; return (((u - f0) % 1) + 1) % 1; };   // 0..1, 0–0,25 = meraih / menarik
    const siku = sd => { const L = [], f0 = sd === 'Right' ? 0 : .5; for (let n = -2; n <= 3; n++) L.push({ t0: (n + f0) * DUR, t1: (n + f0 + .25) * DUR, ke: K.V((sd === 'Left' ? 1 : -1) * .25, .05, .42 + (n + 1) * D - f0 * D), tinggi: .06 }); return K.jejak(K.V((sd === 'Left' ? 1 : -1) * .25, .05, .42 - 2 * D - f0 * D), L); };
    const SK = { Left: siku('Left'), Right: siku('Right') }, tarik = (t, sd) => { const u = fase(t, sd === 'Left' ? 'Right' : 'Left'); return u < .25 ? K.sst(0, .25, u) : 1 - K.sst(.25, .85, u); };   // lutut ditarik saat siku seberang meraih
    const tanah = (P, y, panjang, arah) => { const r = Math.sqrt(Math.max(.0001, panjang * panjang - (P.y - y) ** 2)); const d = K.V(arah.x, 0, arah.z).normalize(); return K.V(P.x + d.x * r, y, P.z + d.z * r); };
    return K.rekam(DUR, (t, turun) => { const g = v * t, hz = v * t - .035 * Math.cos(4 * Math.PI * t / DUR), rl = .1 * (tarik(t, 'Left') - tarik(t, 'Right')); let hy = .16;
      for (let it = 0; it < 6; it++) { K.terap(K.diam, n => K.ATAS.test(n)); K.pinggul([0, hy, hz - g], .05 * (tarik(t, 'Left') - tarik(t, 'Right')), Math.PI / 2 - .1, rl);
        K.putar('Neck', [1, 0, 0], -.85); K.putar('Head', [1, 0, 0], -.4);
        for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, w = tarik(t, sd), U = K.P(sd + 'UpLeg'), arah = K.V(sg * (.12 + .9 * w), 0, -1 + .75 * w), Kn = tanah(U, .06, K.panjang[sd][0], arah);
          A.arahkan(B[sd + 'UpLeg'], B[sd + 'Leg'], K.dunia(Kn)); K.segar(); const Kr = K.P(sd + 'Leg'), sh = K.V(-sg * .45 * w + sg * .05, .04, -1).normalize().multiplyScalar(K.panjang[sd][1]); A.arahkan(B[sd + 'Leg'], B[sd + 'Foot'], K.dunia(Kr.clone().add(sh))); K.segar();
          A.setW(B[sd + 'Foot'], K.rotY(-sg * .5 * w).multiply(K.rotX(Math.PI - .55)).multiply(K.qKaki[sd])); A.setW(B[sd + 'ToeBase'], K.rotY(-sg * .5 * w).multiply(K.rotX(Math.PI / 2 + .25)).multiply(K.qJari[sd])); K.segar(); }
        for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, S = K.P(sd + 'Arm'), Et = SK[sd](t).p.clone().sub(K.V(0, 0, g)), E = tanah(S, Et.y, K.lengan[sd][0], Et.clone().sub(S));
          A.arahkan(B[sd + 'Arm'], B[sd + 'ForeArm'], K.dunia(E)); K.segar(); const Er = K.P(sd + 'ForeArm'), W = Er.clone().add(K.V(-sg * .55, .05, 1).normalize().multiplyScalar(K.lengan[sd][1])); A.arahkan(B[sd + 'ForeArm'], B[sd + 'Hand'], K.dunia(W)); K.segar();
          A.setW(B[sd + 'Hand'], K.arahTangan(sd, K.V(-sg * .5, -.1, 1), [0, 1, 0])); K.genggam(sd, .25, -.6); }
        const lo = Math.min(K.terendah(/^(Hips|Spine|Spine1|Spine2)$/), K.terendah(/(Arm|ForeArm|Hand|UpLeg|Leg|Foot|Toe|Neck|Head)/)); hy += YT - lo; }
      return 0; }, { jenis: 'siklus', laju: [0, 0, D], tanpaPijak: true, rendah: true }, { putaran: 0 }); };
})();
