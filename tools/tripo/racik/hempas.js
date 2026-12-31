/* Resep gerak racikan kelompok "terlempar dan melompat" (tanpa kredit Tripo): P4.1 dan P3.2 di docs/GERAK-060-077.md, dibuat untuk 065.
   Tokoh di titik asal menghadap +z (kiri = +x). Hentakannya selalu di detik 0,35, jadi adegan tinggal menyamakan detik itu dengan benturannya.
   Tiga arah P4.1: ke samping (bahu kiri kena dinding di +x), ke belakang (punggung kena dinding di −z), dan terangkat dari lantai lalu jatuh berlutut. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, HT = .35;
  const siap = () => { const K = __RK.siap(); K._hz0 = K.P('Hips').z; return K; }, sg = s => (s === 'Left' ? 1 : -1);
  const kn = (K, L) => t => L[0].slice(1).map((_, i) => K.hermite(L, i + 1, t));       // titik kunci [t, a, b, …]
  const atas = (K, t) => K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n));
  const campur3 = (K, A, B, w) => A.clone().lerp(B, w);
  // kaki di udara: letak pergelangan terhadap sendi paha, dalam bingkai pinggul (condong p), telapak tukik a
  const gantung = (K, s, [x, y, z], p, a) => { const o = K.V(sg(s) * x, y, z).applyQuaternion(K.rotX(p)); return { p: K.P(s + 'UpLeg').add(o), a: p + a }; };
  // tangan terlempar: letak pergelangan terhadap bahu (x keluar badan), bobot w
  const lempar = (K, s, [x, y, z], w, siku) => { if (w <= 0) return; K.tangan(s, K.P(s + 'Arm').add(K.V(sg(s) * x, y, z)), { w, siku: siku || [sg(s) * .8, -.6, -.4] }); K.genggam(s, .25 * w, .2); };
  // pasang kaki di udara, lalu naikkan pergelangan sampai tidak ada kulit telapak atau betis di bawah lantai (zMaks: lantai habis di z itu)
  const kakiAtas = (K, s, P, o, zMaks = 99) => { const re = new RegExp('^' + s + '(Foot|Toe|Leg$)'); let r = K.kaki(s, P, o); for (let i = 0; i < 5; i++) { const lo = K.terendah(re, v => v.z < zMaks); if (lo > .004 || lo > 8) break; P = P.clone(); P.y += .010 - lo; r = K.kaki(s, P, o); } return r; };
  const q0 = [0, 0, 0, 1], kotak = (u, p, w, o = {}) => ({ bentuk: 'kotak', u, p, w, ...o });

  // P4.1a: lantai menghentak ke atas, dua kaki lepas dari lantai, lalu jatuh ke dua lutut dan dua tangan, kepala terangkat. 2,8 dtk, berakhir ditahan
  RK.terangkat = o => { const K = siap(), DUR = 2.8, lb = K.lebarKaki * .95, hy = K.pinggulDiam, TJ = .98, YL = .49;   // TJ: lutut menyentuh lantai
    const naik = t => { if (t < HT) return -.06 * K.sst(0, HT, t); const u = t - HT; if (t < TJ) return -.06 + 2.15 * u - 4.9 * u * u; return YL - hy; }, yT = naik(TJ - 1e-4);
    const sikap = kn(K, [[0, .02, 0], [HT, .10, 0], [.55, -.10, -.02], [.78, .04, -.06], [TJ, .34, -.10], [1.18, .98, -.10], [1.75, .94, -.10], [2.5, .66, -.10], [DUR, .66, -.10]]);
    const lantaiTg = t => K.sst(.88, 1.14, t) * (1 - .0 * t), lutut = t => K.sst(.74, TJ, t);
    const F0 = { Left: K.tapak('Left', lb, 0), Right: K.tapak('Right', -lb, 0) };
    return K.rekam(DUR, (t, tr) => { const [pt, dz] = sikap(t), wk = lutut(t), y = t < TJ ? naik(t) : K.mix(yT, YL - hy, K.sst(TJ, TJ + .12, t)) - .02 * Math.exp(-(((t - 1.16) / .08) ** 2)); let ang = 0, s = 0;
      for (let u = 0; u < 4; u++) { atas(K, t * .5); K.pinggul([0, hy + y + ang - (t < HT ? tr : 0), K._hz0 + dz], 0, pt);
        for (const sd of ['Left', 'Right']) { const f = F0[sd], lep = K.sst(HT + .03, HT + .2, t), G = gantung(K, sd, [.05 + (sd === 'Left' ? .03 : 0), sd === 'Left' ? -.62 : -.70, sd === 'Left' ? -.10 : -.22], pt * .5, .55);
          // berlutut: telapak tegak di ujung jari, di belakang lutut
          const zr = K._hz0 + dz - .36, aR = 1.15, T0 = K.V(sg(sd) * (lb + .02), K.a0s[sd] + K.ujung[sd].y, zr + K.ujung[sd].z), Pk = T0.sub(K.ujung[sd].clone().applyQuaternion(K.rotX(aR)));
          const P = campur3(K, campur3(K, f.p, G.p, lep), Pk, wk), a = K.mix(K.mix(f.a, G.a, lep), aR, wk), op = { yaw: 0, a, j: K.mix(a * .6, 0, wk), lutut: [sg(sd) * .12, -.5 * wk, 1] }, r = t > HT + .1 && wk < .98 ? kakiAtas(K, sd, P, op) : K.kaki(sd, P, op); if (t < HT) s = Math.max(s, r); }
        if (t < HT + .1) break; const lo = K.terendah(/^(Left|Right)(Leg|UpLeg)$/); if (lo >= .003 && (t < TJ || lo < .012)) break; ang += .006 - lo; }
      K.putar('Head', [1, 0, 0], .22 * K.sst(.3, .5, t) * (1 - K.sst(.6, .85, t)) - (pt * .85) * K.sst(1.35, 2.1, t) + .02 * K.sst(TJ, 1.15, t) * (1 - K.sst(1.5, 2.0, t)));
      // tangan: terangkat ke samping atas selagi melayang, lalu menahan jatuh di lantai di depan lutut, akhirnya satu tangan naik ke paha
      const wl = K.sst(HT, .52, t), wt = lantaiTg(t), wp = K.sst(1.9, 2.5, t);
      for (const sd of ['Left', 'Right']) { const G = K.P(sd + 'Arm').add(K.V(sg(sd) * .30, sd === 'Left' ? .26 : .14, .20)), L = K.V(sg(sd) * .23, .1, K._hz0 + dz + .50), qL = K.arahTangan(sd, [sg(sd) * .15, 0, 1], [0, 1, 0]);
        const P = campur3(K, G, L, wt); if (wl <= 0) continue; const siku = [sg(sd) * .9, K.mix(-.7, .1, wt), -.5];
        if (sd === 'Right' && wp > 0) { const T2 = K.P('RightLeg').lerp(K.P('RightUpLeg'), .35).add(K.V(-.03, .115, .02)); P.lerp(T2, wp); P.y += .08 * Math.sin(Math.PI * wp); K.tangan(sd, P, { siku, q: K.arahTangan(sd, [.15, -.25, 1], [0, 1, .2]) }); K.genggam(sd, .3 * wp, .1); }
        else { K.tangan(sd, P, wt > .3 ? { w: wl, siku, q: qL } : { w: wl, siku }); K.genggam(sd, .15, .1); }
        if (wt > .95 && !(sd === 'Right' && wp > 0)) for (let u = 0; u < 4; u++) { const lo = K.terendah(new RegExp('^' + sd + 'Hand')); if (lo >= .003 && lo < .01) break; P.y += .006 - lo; K.tangan(sd, P, { siku, q: qL }); K.genggam(sd, .15, .1); } }
      return s; }, { tanpaPijak: true, sentuhDiri: ['paha'] }); };

  // P4.1b: terhempas ke samping kiri: badan terlempar, dua kaki melangkah tersandung, bahu kiri menghantam dinding, lalu bersandar menahan diri. 2,4 dtk, berakhir ditahan
  RK.hempasSamping = o => { const K = siap(), DUR = 2.4, XW = +(o.xw ?? .66), lb = K.lebarKaki * .95, hy = K.pinggulDiam, TB = .74;   // TB: bahu kena dinding
    const L = { Left: [{ t0: .37, t1: .66, ke: { x: lb + .20, z: .03, yaw: 0 }, tinggi: .09, jenis: 'samping' }], Right: [{ t0: .5, t1: .92, ke: { x: -lb + .17, z: -.03, yaw: 0 }, tinggi: .13, jenis: 'samping' }] };
    const kaki = { Left: K.langkah('Left', { x: lb, z: 0, yaw: 0 }, L.Left), Right: K.langkah('Right', { x: -lb, z: 0, yaw: 0 }, L.Right) };
    const jl = kn(K, [[0, 0, 0, 0, .02], [HT, 0, -.05, .03, .06], [.55, .13, -.02, -.10, .02], [TB, .27, -.05, -.20, .04], [.86, .25, -.10, -.13, .12], [1.2, .265, -.13, -.15, .14], [1.8, .265, -.12, -.14, .10], [DUR, .265, -.12, -.14, .10]]);   // x, y, guling (− = ke kiri), condong
    const din = kotak([.1, 2.1, 2.2], [XW + .05, 1.05, 0], '#5d6a62', { nama: 'dinding' });
    return K.rekam(DUR, (t, tr) => { const [x, y, gl, pt] = jl(t); let s = 0, dx = 0, lbh = 0;
      const kepala = K.hermite([[0, 0], [HT, 0], [.55, .16], [TB, .05], [.84, -.10], [1.15, 0], [1.7, 0], [DUR, 0]], 1, t);
      for (let u = 0; u < 6; u++) { atas(K, t * .5); const taruh = () => { K.pinggul([x + dx, hy + y - tr, K._hz0], 0, pt, gl); }; taruh(); K.putar('Spine1', [0, 0, 1], gl * .25);
        if (t > .45) { const m = K.terjauh(/^(Spine.*|Hips|LeftShoulder)$/, K.V(1, 0, 0)).d - (XW - .04), e = t >= TB ? -m : -Math.max(0, m); dx += e - lbh; taruh(); }   /* bahu tepat di dinding; sisa 4 cm untuk tebal lengan */
        K.putar('Head', [0, 0, 1], kepala - gl * .8 * K.sst(1.2, 1.7, t)); K.putar('Head', [0, 1, 0], -.5 * K.sst(1.2, 1.8, t));
        for (let v = 0; v < 10 && K.terjauh(/^Head/, K.V(1, 0, 0)).d > XW - .115; v++) K.putar('Head', [0, 0, 1], .06);   // helm dan topi lebih lebar 5 cm dari kepala cetakan: kepala dimiringkan menjauhi dinding
        s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
        // tangan kiri menahan di dinding di depan bahu, tangan kanan terlempar ke atas lalu ikut menekan dinding / turun menjaga imbang
        const wl = K.sst(HT, .56, t), Pk = K.V(XW - .10, 1.02, .36), G = K.P('LeftArm').add(K.V(.16, -.16, .34)); const wdL = K.sst(.6, .86, t), P = campur3(K, G, Pk, wdL);
        if (wl > 0) { K.tangan('Left', P, { w: wl, siku: [-.6, -1, -.2], q: wdL > .2 ? K.arahTangan('Left', [.05, .85, .5], [-1, 0, 0]) : null }); K.genggam('Left', .12, .1);
          const pasang = () => { K.tangan('Left', P, { w: wl, siku: [-.9, -.8, .1], q: wdL > .2 ? K.arahTangan('Left', [.05, .85, .5], [-1, 0, 0]) : null }); K.genggam('Left', .12, .1); }; pasang();
          for (let v = 0; v < 8; v++) { const f = K.terjauh(/^LeftForeArm$/, K.V(1, 0, 0)).d - (XW - .035), e = XW - .004 - K.terjauh(/^LeftHand/, K.V(1, 0, 0)).d; if (f > 0) P.x -= Math.max(.006, f); else if (wdL > .9 && u === 0 ? Math.abs(e) >= .002 && v < 4 : e < 0) P.x += e; else break; pasang(); } }   // sisa 3,5 cm untuk lengan jaket yang tebal
        const kr = kn(K, [[0, .1, -.45, .1], [HT, .1, -.45, .1], [.58, .42, .05, .16], [.80, .34, -.02, .30], [1.2, .20, -.26, .34], [1.7, .20, -.34, .28], [DUR, .20, -.34, .28]])(t); lempar(K, 'Right', kr, wl);
        if (t < .45) break; const l2 = K.terjauh(/^(LeftArm|LeftUpLeg|Spine.*|Hips|LeftShoulder)$/, K.V(1, 0, 0)).d - (XW - .004); if (l2 <= .001) break; lbh += l2; }
      return { sisa: s, benda: [[...din.p, ...q0]] }; }, { benda: [din] }); };

  // P4.1c: terhempas ke belakang: dua kaki terangkat, punggung menghantam dinding, kepala tersentak, lalu melorot setengah jongkok dengan telapak di dinding. 2,4 dtk, berakhir ditahan
  RK.hempasBelakang = o => { const K = siap(), DUR = 2.4, ZW = -(o.zw ?? .74), lb = K.lebarKaki * .95, hy = K.pinggulDiam, TB = .74, ZK = -.27;
    const L = s => [{ t0: s === 'Left' ? .38 : .40, t1: s === 'Left' ? .72 : .80, ke: { x: sg(s) * (lb + .03), z: ZK + (s === 'Left' ? .05 : 0), yaw: 0 }, tinggi: s === 'Left' ? .10 : .14, jenis: 'samping' }];
    const kaki = { Left: K.langkah('Left', { x: lb, z: 0, yaw: 0 }, L('Left')), Right: K.langkah('Right', { x: -lb, z: 0, yaw: 0 }, L('Right')) };
    const jl = kn(K, [[0, 0, 0, .02], [HT, 0, -.05, .06], [.55, -.18, .03, .16], [TB, -.40, -.05, .02], [.9, -.38, -.13, -.02], [1.35, -.38, -.24, -.06], [1.9, -.38, -.24, -.04], [DUR, -.38, -.24, -.04]]);   // z, y, condong
    const din = kotak([2.2, 2.1, .1], [0, 1.05, ZW - .05], '#5d6a62', { nama: 'dinding' });
    return K.rekam(DUR, (t, tr) => { const [z, y, pt] = jl(t); let s = 0, dz = 0; const kepala = K.hermite([[0, 0], [HT, 0], [.58, .30], [TB, .12], [.84, -.24], [1.15, .16], [1.7, .06], [DUR, .06]], 1, t), wl = K.sst(HT, .54, t), wd = K.sst(.95, 1.35, t);
      for (let u = 0; u < 3; u++) { atas(K, t * .5); K.pinggul([0, hy + y - tr, K._hz0 + z + dz], 0, pt); K.putar('Head', [1, 0, 0], kepala);
        s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, kaki[sd](t), { lutut: [sg(sd) * .22, .2, 1] }));
        const m = K.terjauh(/Spine|Hips|Shoulder|Neck|Head/, K.V(0, 0, -1)).d, lebih = m - (-ZW - .006), e = t >= TB ? lebih : Math.max(0, lebih); if (t < .5 || Math.abs(e) < .002) break; dz += e; }
      // tangan terlempar ke depan (tertinggal dari badan), lalu telapak menahan di dinding di samping pinggul
      for (const sd of ['Left', 'Right']) { if (wl <= 0) continue; const f = kn(K, [[0, .1, -.4, .15], [HT, .1, -.4, .15], [.62, .16, .02, .46], [.80, .26, .10, .34], [1.2, .32, -.30, .10], [DUR, .32, -.30, .10]])(t), G = K.P(sd + 'Arm').add(K.V(sg(sd) * f[0], f[1], f[2])), Pd = K.V(sg(sd) * .50, .80, ZW + .10), P = campur3(K, G, Pd, wd), siku = [sg(sd) * 1, -.1, -.1];
        const qd = wd > .15 ? K.arahTangan(sd, [sg(sd) * .75, -.65, 0], [0, 0, 1]) : null; K.tangan(sd, P, { w: wl, siku, q: qd }); K.genggam(sd, .12, .1);
        if (wd > .95) for (let v = 0; v < 3; v++) { const e = (-ZW - .004) - K.terjauh(new RegExp('^' + sd + 'Hand'), K.V(0, 0, -1)).d; if (Math.abs(e) < .002) break; P.z -= e; K.tangan(sd, P, { siku, q: K.arahTangan(sd, [sg(sd) * .75, -.65, 0], [0, 0, 1]) }); K.genggam(sd, .12, .1); } }
      return { sisa: s, benda: [[...din.p, ...q0]] }; }, { benda: [din] }); };

  // P3.2: merunduk di ambang pintu pesawat (satu tangan di kusen), melangkah keluar, badan meringkuk memegang tali parasut di dada, lalu terlentang.
  // Ambang di z 0,36. Sesudah keluar (detik 1,45) badan di klip hanya turun sampai 90 cm; jalur jatuh yang sebenarnya ditulis di adegan
  RK.lompatPintu = o => { const K = siap(), DUR = 3.2, ZA = .36, YP = 1.64, XK = .46, TL = 1.45, lb = K.lebarKaki * .95, hy = K.pinggulDiam;
    const pintu = [kotak([.08, YP, .10], [-XK, YP / 2, ZA - .06], '#5d6a62', { nama: 'kusen kanan', abaikan: '^RightHand' }), kotak([.08, YP, .10], [XK, YP / 2, ZA - .06], '#5d6a62', { nama: 'kusen kiri' }), kotak([2 * XK + .08, .08, .10], [0, YP + .04, ZA - .06], '#5d6a62', { nama: 'ambang atas' }), kotak([1.6, .05, 1.2], [0, -.025, ZA - .6], '#49544d', { nama: 'lantai', uji: false })];
    const L = { Right: [{ t0: .5, t1: .92, ke: { x: -lb * .7, z: .20, yaw: 0 }, tinggi: .06 }] }, kaki = { Left: K.langkah('Left', { x: lb, z: -.12, yaw: 0 }, []), Right: K.langkah('Right', { x: -lb, z: -.12, yaw: 0 }, L.Right) };
    const jl = kn(K, [[0, -.13, -.16, .34], [.5, -.12, -.18, .36], [.95, .06, -.21, .42], [1.2, .20, -.24, .50], [TL, .52, -.16, .42], [1.65, .78, -.22, .22], [2.0, 1.02, -.50, -.25], [2.6, 1.18, -.84, -1.15], [DUR, 1.22, -.90, -1.30]]);   // z, y, condong
    const lepas = { Left: t => K.sst(1.12, 1.42, t), Right: t => K.sst(1.42, 1.62, t) }, ringkuk = t => K.sst(1.5, 2.0, t), lurus = t => K.sst(2.3, 3.0, t);
    return K.rekam(DUR, (t, tr) => { const [z, y, pt] = jl(t), diLantai = t < 1.42; atas(K, t * .6); K.pinggul([0, hy + y - (diLantai ? tr : 0), K._hz0 + z], 0, pt); const wr = ringkuk(t), wu = lurus(t); let s = 0;
      K.putar('Spine1', [1, 0, 0], .16 * wr * (1 - .5 * wu)); K.putar('Head', [1, 0, 0], K.mix(-.28, .30, wr) * (1 - .6 * wu));
      for (const sd of ['Left', 'Right']) { const F = kaki[sd](t), wv = lepas[sd](t), kn1 = sd === 'Left' ? [.03, -.44, .40] : [.03, -.68, -.16], kn2 = [.05, sd === 'Left' ? -.16 : -.22, .36], kn3 = [.07, sd === 'Left' ? -.42 : -.54, .34];
        if (wv <= 0) { s = Math.max(s, K.pijak(sd, F)); continue; }
        const of = kn1.map((v, i) => K.mix(K.mix(v, kn2[i], wr), kn3[i], wu)), G = gantung(K, sd, of, pt * K.mix(.25, 1, wr), K.mix(.35, .5, wr)), P = campur3(K, F.p, G.p, wv); if (sd === 'Left') P.y += .06 * Math.sin(Math.PI * wv);
        const lu = K.V(sg(sd) * .16, .25 * wr, 1).applyQuaternion(K.rotX(pt)); kakiAtas(K, sd, P, { yaw: 0, a: K.mix(F.a, G.a, wv), j: K.mix(F.j ?? F.a, G.a, wv), lutut: lu }, t < 1.75 ? ZA : -9); }
      // tangan kanan di kusen sampai badan keluar, tangan kiri di lutut lalu berayun; sesudahnya dua tangan ke tali parasut di dada
      const dep = K.V(0, 0, 1).applyQuaternion(A2(K)), naikB = K.V(0, 1, 0).applyQuaternion(A2(K)), dada = K.P('Spine2'), wk = 1 - K.sst(1.26, 1.46, t), wd = K.sst(1.5, 1.95, t);
      for (const sd of ['Left', 'Right']) { const D = dada.clone().addScaledVector(dep, .25).addScaledVector(naikB, -.07).add(K.V(sg(sd) * .125, 0, 0)), B = K.P(sd + 'Arm').add(K.V(sg(sd) * .22, sd === 'Left' ? -.12 : .02, .32)), siku = K.V(sg(sd) * 1.3, -.45, -.05).applyQuaternion(K.rotX(pt));
        if (sd === 'Right' && wk > 0) { const H = K.V(-XK + .12, 1.16, ZA - .15), P = campur3(K, B, H, wk); K.tangan(sd, P, { siku: [-.6, -1, -.5], q: K.arahTangan(sd, [-.45, .25, .85], [.8, 0, .5]) }); K.genggam(sd, .55 * wk, .3); continue; }
        const w = K.sst(.2, .6, t), P0 = sd === 'Left' ? K.P('LeftLeg').lerp(K.P('LeftUpLeg'), .3).add(K.V(.04, .13, .03)) : B, wb = K.sst(1.05, 1.4, t), P = campur3(K, sd === 'Left' ? campur3(K, P0, B, wb) : B, D, wd);
        K.tangan(sd, P, { w: sd === 'Left' ? w : 1, siku, q: wd > .3 ? K.arahTangan(sd, naikB.clone().multiplyScalar(.75).add(K.V(-sg(sd) * .65, 0, 0)), dep) : null }); K.genggam(sd, .2 + .55 * wd, .4); }
      return { sisa: diLantai ? s : 0, benda: pintu.map(b => [...b.p, ...q0]) }; }, { benda: pintu, lubang: [[-9, 9, ZA, 99]], tanpaPijak: true, sentuhDiri: ['paha'] }, { putaran: 2 }); };
  const A2 = K => { const q = K.wq('Hips').clone().multiply(K.qPinggul.clone().invert()); return q; };   // putaran badan terhadap berdiri tegak
})();
