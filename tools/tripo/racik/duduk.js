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
    const duduk = t => K.sst(1.6, 2.6, t) * (1 - K.sst(4.4, 5.3, t)), dorong = t => K.sst(.9, 1.6, t) * (1 - K.sst(2.4, 3.0, t)) + K.sst(4.2, 4.6, t) * (1 - K.sst(5.4, 6.1, t));
    const kursi = [{ bentuk: 'kotak', u: [.46, .045, .4], p: [0, SH - .0225, zs - .05], w: '#6b4a2b' }, { bentuk: 'kotak', u: [.46, .42, .035], p: [0, SH + .25, zs - .27], w: '#6b4a2b' }];
    for (const x of [-.21, .21]) for (const z of [zs - .23, zs + .12]) kursi.push({ bentuk: 'kotak', u: [.035, SH - .045, .035], p: [x, (SH - .045) / 2, z], w: '#5a3d22' });
    const r = K.rekam(DUR, (t, turun) => { const h = H(t), wd = duduk(t);
      K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : wd * .4, n => K.ATAS.test(n)));
      let s = 0, ang = 0; for (let u = 0; u < 3; u++) { K.pinggul([h[0], h[1] - turun + ang, h[2]], 0, h[3]); tegakkan(K, h[3]); K.putar('Spine2', [1, 0, 0], -.12 * wd);
        s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.kaki(sd, F[sd].p, { yaw: 0, a: F[sd].a, lutut: [(sd === 'Left' ? 1 : -1) * .1, .3, 1] }));
        const lo = K.terendah(/^(Hips|Spine|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg)$/, P => P.z < zs + .15 && P.z > zs - .25 && Math.abs(P.x) < .23); if (lo >= SH + .002) break; ang += SH + .004 - lo; }   // pantat dan paha tidak masuk dudukan
      const wt = Math.max(wd, dorong(t)); for (const sd of ['Left', 'Right']) { if (wt <= 0) break; const g = diPaha(K, sd, .6 + .25 * dorong(t)); K.tangan(sd, g.p, { w: wt, siku: [(sd === 'Left' ? 1 : -1) * .7, -.4, -.6], q: K.arahTangan(sd, g.arah, [0, 1, 0]) }); K.genggam(sd, .25 * wt, .2); }
      return t > 2.3 && t < 4.6 ? 0 : s; }, { benda: kursi }); r.catat = 'pinggul duduk ' + ys.toFixed(3) + ' m'; return r; };

  // berdiri → duduk bersila di lantai → bersila sebentar → berdiri lagi
  RK.bersila = o => { const K = __RK.siap(), DUR = 9.0, lb = K.lebarKaki * .95, hz0 = K.P('Hips').z, hy0 = K.pinggulDiam;
    const F0 = { Left: K.tapak('Left', lb, 0), Right: K.tapak('Right', -lb, 0) };
    // tinggi pinggul saat bersila: pantat di lantai
    const pose = (s, w) => { const sg = s === 'Left' ? 1 : -1;   // w: 0 = jongkok (telapak di lantai), 1 = bersila (pergelangan di bawah lutut seberang)
      const jongkok = K.V(sg * .17, K.a0, .2), sila = K.V(-sg * .1, .07, .18 + (s === 'Left' ? .05 : 0));
      return { p: jongkok.clone().lerp(sila, w), yaw: sg * 1.25 * w, a: 0, g: -sg * 1.1 * w, lutut: K.V(sg * (.4 + .9 * w), 1 - .4 * w, .7 - .5 * w) }; };
    let yb = .2; { K.terap(K.diam); for (let u = 0; u < 3; u++) { K.pinggul([0, yb, -.02], 0, .12); for (const s of ['Left', 'Right']) { const q = pose(s, 1); K.kaki(s, q.p, q); } yb += .004 - K.terendah(/^(Hips|LeftUpLeg|RightUpLeg)$/); } }
    const H = jalur(K, [[0, 0, hy0, hz0, 0], [.6, 0, hy0 - .01, hz0, .02], [1.6, 0, .55, .02, .55], [2.4, 0, .42, -.02, .35], [3.1, 0, yb + .02, -.02, .15], [3.8, 0, yb, -.02, .12],
      [5.4, 0, yb, -.02, .12], [6.0, 0, yb + .02, 0, .4], [6.6, 0, .42, .02, .6], [7.5, 0, .62, .02, .55], [8.4, 0, hy0 - .02, hz0, .05], [DUR, 0, hy0, hz0, 0]]);
    const sila = t => K.sst(2.9, 3.8, t) * (1 - K.sst(5.5, 6.3, t)), turun = t => K.sst(.6, 1.6, t) * (1 - K.sst(7.6, 8.4, t)), tumpu = t => K.sst(1.9, 2.5, t) * (1 - K.sst(3.4, 3.9, t)) + K.sst(5.6, 6.0, t) * (1 - K.sst(6.9, 7.4, t));
    return K.rekam(DUR, (t, tr) => { const h = H(t), ws = sila(t), wt = tumpu(t);
      K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([h[0], h[1] - tr, h[2]], 0, h[3]); tegakkan(K, h[3], [.3, .2, .3]);
      let s = 0; for (const sd of ['Left', 'Right']) { const w = turun(t); if (w <= 0) { s = Math.max(s, K.kaki(sd, F0[sd].p, { yaw: 0, a: F0[sd].a })); continue; }
        const q = pose(sd, ws), P = F0[sd].p.clone().lerp(q.p, Math.min(1, w * 1.0)); s = Math.max(s, K.kaki(sd, P, { ...q, yaw: q.yaw * w, g: q.g * w })); }
      // tangan: menumpu lantai di belakang samping waktu turun dan naik, lalu di lutut waktu bersila
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, lt = K.P(sd + 'Leg').add(K.V(-sg * .05, .045, -.05));
        const lantai = K.V(sg * .3, .045, -.12), P = lt.clone().lerp(lantai, wt / Math.max(1e-3, wt + ws)), w = Math.max(wt, ws);
        if (w > 0) { K.tangan(sd, P, { w, siku: [sg * .8, -.2, -.5], q: K.arahTangan(sd, wt > ws ? K.V(sg * .3, 0, -1) : K.V(sg * .35, -.7, .6), [0, 1, 0]) }); K.genggam(sd, .2 * w, .1); } }
      return t > 2.6 && t < 6.2 ? 0 : s; }, { rendah: true }); };
})();
