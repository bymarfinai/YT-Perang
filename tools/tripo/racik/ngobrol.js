/* Resep gerak racikan kelompok "ngobrol" (tanpa kredit Tripo). Badan atas dari tripo:idle, telapak di tempat; kepala dan tangan digerakkan
   di atasnya. Lawan bicara dianggap di depan tokoh (z +), kecuali berbisik dan menunjuk arah (ke kanan tokoh, x −). */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  const siap = () => { const K = __RK.siap(); K._hz0 = K.P('Hips').z; return K; };
  const berdiri = (K, t, o = {}) => { const lb = K.lebarKaki * .95; K.terap(K.siklus('tripo:idle', t + (o.fase || 0)), n => K.ATAS.test(n));
    K.pinggul([o.x || 0, K.pinggulDiam - (o.turun || 0), (o.z || 0) + K._hz0], o.yaw || 0, o.condong || 0, o.guling || 0); let s = 0;
    for (const sd of ['Left', 'Right']) { const F = K.tapak(sd, (sd === 'Left' ? 1 : -1) * lb, 0); s = Math.max(s, K.kaki(sd, F.p, { yaw: 0, a: F.a })); } return s; };
  const pulsa = (t, puncak, lebar) => puncak.reduce((m, p) => Math.max(m, Math.exp(-((t - p) ** 2) / (2 * lebar * lebar))), 0);
  // kepala: angguk (pitch), geleng (yaw), miring (roll), dibagi ke leher dan kepala
  const kepala = (K, p = 0, y = 0, r = 0) => { K.putar('Neck', [1, 0, 0], p * .4); K.putar('Head', [1, 0, 0], p * .6); K.putar('Neck', [0, 1, 0], y * .45); K.putar('Head', [0, 1, 0], y * .55); if (r) K.putar('Head', [0, 0, 1], r); };
  // tangan dari pose diam ke P (bobot w), arah jari dan punggung tangan
  const ke = (K, sd, P, w, jari, punggung, siku) => { if (w <= 0) return; const A = K.P(sd + 'Hand'); K.tangan(sd, A.lerp(P, w), { w: Math.min(1, w * 3), siku, q: K.arahTangan(sd, jari, punggung) }); };
  // titik muka dari kulit kepala (pose sekarang): dagu = kulit kepala terendah di depan leher, depan = kulit terdepan searah hadap kepala
  const muka = (K, yaw) => { const H = K.P('Head'), dpn = K.V(Math.sin(yaw), 0, Math.cos(yaw));   // yaw = putaran kepala total terhadap hadap tokoh
    const dg = K.terendah(/^Head$/, P => P.clone().sub(H).dot(dpn) > .03), dz = K.terjauh(/^Head$/, dpn).d; return { H, dpn, dagu: dg, depan: dz }; };
  const SIKU = { Left: [.8, -1, -.25], Right: [-.8, -1, -.25] };

  // mengangguk: tiga anggukan setuju, berulang 2,4 dtk
  RK.mengangguk = o => { const K = siap(), DUR = 2.4;
    return K.rekam(DUR, (t, tr) => { const s = berdiri(K, t, { turun: tr }), a = pulsa(t, [.35, .85, 1.35], .13); kepala(K, .05 + .26 * a); return s; }, { jenis: 'siklus' }); };

  // menggeleng: kepala menoleh kiri-kanan dua setengah kali, makin pelan, berulang 2,4 dtk
  RK.menggeleng = o => { const K = siap(), DUR = 2.4;
    return K.rekam(DUR, (t, tr) => { const s = berdiri(K, t, { turun: tr }), u = t / DUR, amp = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** .8;
      kepala(K, .04, .38 * amp * Math.sin(2 * Math.PI * 2.5 * u), 0); K.putar('Spine2', [0, 1, 0], .05 * amp * Math.sin(2 * Math.PI * 2.5 * u - .4)); return s; }, { jenis: 'siklus' }); };

  // berpikir: tangan kanan di dagu, tangan kiri menyangga siku kanan, kepala miring dan mata ke atas-samping; jari mengetuk dagu. Berulang 4 dtk
  RK.berpikir = o => { const K = siap(), DUR = 4;
    return K.rekam(DUR, (t, tr) => { const u = t / DUR, s = berdiri(K, t, { turun: tr, guling: .03, yaw: .04 * Math.sin(2 * Math.PI * u) });
      kepala(K, -.12 + .04 * Math.sin(2 * Math.PI * u), -.15 + .1 * Math.sin(2 * Math.PI * u + 1), .1);
      const m = muka(K, .04 * Math.sin(2 * Math.PI * u) - .15 + .1 * Math.sin(2 * Math.PI * u + 1)), ketuk = .012 * pulsa((t % 2), [.5, .8], .07), C = m.H.clone().addScaledVector(m.dpn, m.depan - m.H.dot(m.dpn) - .045); C.y = m.dagu - .075 - ketuk;   // kepalan di bawah dagu
      ke(K, 'Right', C, 1, K.V(.05, 1, .3), K.V(-.3, -.15, 1), [-.2, -1, .3]); K.genggam('Right', .85, .5, { Index: .5 });
      const sk = K.P('RightForeArm'); ke(K, 'Left', sk.add(K.V(.035, -.06, .03)), 1, K.V(-1, .05, .1), K.V(0, .3, 1), [.3, -1, .4]); K.genggam('Left', .45, .2); K.pg = { Right: 1, Left: 1 };
      return s; }, { jenis: 'siklus' }); };

  // berbisik: badan condong ke kanan (lawan bicara di x −0,45), kepala mendekat, tangan kiri menutup sisi mulut, lalu kembali. 5 dtk
  RK.berbisik = o => { const K = siap(), DUR = 5;
    return K.rekam(DUR, (t, tr) => { const w = K.sst(.4, 1.4, t) * (1 - K.sst(3.9, 4.8, t)), bicara = w * .02 * Math.sin(2 * Math.PI * 3 * t);
      const s = berdiri(K, t, { turun: tr + .02 * w, yaw: -.32 * w, guling: .1 * w, condong: .1 * w, x: -.03 * w });
      K.putar('Spine2', [0, 0, 1], .08 * w); kepala(K, .12 * w + bicara, -.25 * w, .18 * w);
      const m = muka(K, -.57 * w), kiri = K.V(m.dpn.z, 0, -m.dpn.x), P = m.H.clone().addScaledVector(m.dpn, m.depan - m.H.dot(m.dpn) - .05).addScaledVector(kiri, .075); P.y = m.dagu - .06;   // pergelangan di sisi kiri dagu, jari naik menutup sudut mulut
      ke(K, 'Left', P, w, K.V(0, 1, 0).addScaledVector(m.dpn, .25), kiri.clone().addScaledVector(m.dpn, -.3), [.7, -1, .1]); K.genggam('Left', .25 * w, .1); K.pg = { Left: Math.min(1, w * 3) };
      return s; }); };

  // berdebat: condong maju, tangan kanan menebas ke bawah menekankan kata, tangan kiri terbuka menengadah, kepala menyentak. Berulang 3 dtk
  RK.berdebat = o => { const K = siap(), DUR = 3;
    return K.rekam(DUR, (t, tr) => { const u = t / DUR, tebas = pulsa(t, [.55, 1.05, 2.1], .11), buka = Math.sin(Math.PI * K.sst(1.2, 2.0, t)), sentak = pulsa(t, [.5, 1.0, 2.05], .09);
      const s = berdiri(K, t, { turun: tr + .015, condong: .1 + .04 * sentak, yaw: .06 * Math.sin(2 * Math.PI * u) });
      kepala(K, -.05 + .14 * sentak, .08 * Math.sin(2 * Math.PI * u + .5), 0);
      ke(K, 'Right', K.V(-.17, 1.22 - .2 * tebas, .33 + .03 * tebas), 1, K.V(.1, .25, 1), K.V(-1, .15, 0), SIKU.Right); K.genggam('Right', .15 + .2 * tebas, .1);
      ke(K, 'Left', K.V(.2, 1.02 + .08 * buka, .3 + .06 * buka), 1, K.V(-.3, .1, 1), K.V(.1, -1, .1), SIKU.Left); K.genggam('Left', .2, .1);
      return s; }, { jenis: 'siklus' }); };

  // menunjuk arah: menoleh dan memutar badan ke kanan (x −), lengan kanan lurus setinggi bahu, telunjuk menunjuk, ditahan, lalu turun. 4,6 dtk
  RK.menunjukArah = o => { const K = siap(), DUR = 4.6;
    return K.rekam(DUR, (t, tr) => { const w = K.sst(.5, 1.4, t) * (1 - K.sst(3.4, 4.3, t)), lihat = K.sst(.3, 1.0, t) * (1 - K.sst(3.6, 4.4, t)), tekan = .02 * pulsa(t, [1.9, 2.6], .1) * w;
      const s = berdiri(K, t, { turun: tr, yaw: -.18 * lihat });
      K.putar('Spine2', [0, 1, 0], -.12 * lihat); kepala(K, -.03, -.45 * lihat, 0);
      const B = K.P('RightArm'), d = K.V(-.86, .12, .5).normalize(), P = B.clone().addScaledVector(d, .58 + tekan);
      ke(K, 'Right', P, w, d, K.V(0, 1, 0), [-.2, -1, -.6]); K.genggam('Right', w, .6 * w, { Index: .03 });
      return s; }); };

  // bicara sambil berisyarat: dua tangan bergantian membuka dan berputar di depan dada, kepala mengangguk kecil dan menoleh. Berulang 4 dtk
  RK.bicaraTangan = o => { const K = siap(), DUR = 4;
    return K.rekam(DUR, (t, tr) => { const u = t / DUR, a = 2 * Math.PI * u, s = berdiri(K, t, { turun: tr, yaw: .05 * Math.sin(a) });
      kepala(K, .03 + .06 * Math.sin(2 * a + .3), .12 * Math.sin(a + .8), .04 * Math.sin(a));
      const R0 = K.V(-.15 - .05 * Math.sin(2 * a), 1.04 + .07 * Math.sin(2 * a + 1), .3 + .05 * Math.cos(2 * a)), L0 = K.V(.15 + .05 * Math.sin(2 * a + 2), 1.0 + .06 * Math.sin(2 * a + 3), .28 + .04 * Math.cos(2 * a + 2));
      const bR = .5 + .5 * Math.sin(2 * a + 1), bL = .5 + .5 * Math.sin(2 * a + 3);   // telapak: dari menghadap ke dalam ke menengadah
      ke(K, 'Right', R0, 1, K.V(.2, .2, 1), K.V(-1 + bR * .8, -bR, 0), SIKU.Right); K.genggam('Right', .2 + .2 * (1 - bR), .1);
      ke(K, 'Left', L0, 1, K.V(-.2, .2, 1), K.V(1 - bL * .8, -bL, 0), SIKU.Left); K.genggam('Left', .2 + .2 * (1 - bL), .1);
      return s; }, { jenis: 'siklus' }); };
})();
