/* Resep gerak racikan kelompok "dua orang" (tanpa kredit Tripo). Tiap gerak = dua klip dengan titik asal yang sama: <nama>_a (tokoh
   utama, di asal, menghadap +z) dan <nama>_b (pasangan). Klip _a membawa meta 'pasangan' (nama klip _b) dan 'sentuh' (tulang yang memang
   bersentuhan), jadi galeri memutar keduanya bersama dan uji-racik memeriksa tabrakan antar-tokoh. Di adegan, pasang kedua tokoh di titik
   asal yang sama dan putar kedua klip di waktu yang sama. Resep _b yang butuh pose _a membaca klip _a (bahan) lewat K.pose. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik;
  const JARAK = .84;   // jarak pinggul dua orang yang berhadapan (m)
  // badan atas idle, telapak di tempat (posisi idle), pinggul di asal
  const berdiri = (K, t, o = {}) => { const lb = K.lebarKaki * .95, h = K.P('Hips'); K.terap(K.siklus('tripo:idle', t + (o.fase || 0)), n => K.ATAS.test(n));
    K.pinggul([o.x || 0, K.pinggulDiam - (o.turun || 0), (o.z || 0) + K._hz0], 0, o.condong || 0); let s = 0;
    for (const sd of ['Left', 'Right']) { const F = K.tapak(sd, (sd === 'Left' ? 1 : -1) * lb + (o.x || 0), o.z || 0); s = Math.max(s, K.kaki(sd, F.p, { yaw: 0, a: F.a })); } return s; };
  const siap = () => { const K = __RK.siap(); K._hz0 = K.P('Hips').z; return K; };

  // bersalaman: maju sedikit, tangan kanan bertemu di tengah, digoyang tiga kali, dilepas. _b = resep yang sama dari seberang
  RK.salaman = o => { const K = siap(), DUR = 4.2, b = o.peran === 'b', C = K.V(0, 0, JARAK / 2);
    return K.rekam(DUR, (t, tr) => { const w = K.sst(.5, 1.3, t) * (1 - K.sst(2.9, 3.6, t)), gy = Math.sin(2 * Math.PI * (t - 1.45) / .4) * .035 * K.sst(1.35, 1.55, t) * (1 - K.sst(2.5, 2.75, t));
      const s = berdiri(K, t, { condong: .06 * w, turun: tr, fase: b ? 1.3 : 0 }); K.putar('Head', [1, 0, 0], .08 * w);
      const S = K.P('RightArm'), H = K.V(-.04, S.y - .42 + gy, C.z - .025);
      if (w > 0) { K.tangan('Right', H, { w, siku: [-.6, -1, -.2], q: K.arahTangan('Right', K.V(.1, -.25, 1), K.V(1, 0, 0)) }); K.genggam('Right', .75 * K.sst(1.1, 1.4, t) * (1 - K.sst(2.7, 3.0, t)), .5); }
      if (b) K.putarAsal(Math.PI, C); return s; }, b ? {} : { pasangan: 'tripo:salaman_b', sentuh: 'RightHand' }); };
  // serah-terima peti kecil: _a menyodorkan peti dengan dua tangan, _b menyambut, keduanya memegang sebentar, _a melepas, _b menarik ke dada
  RK.serahTerima = o => { const K = siap(), DUR = 4.4, b = o.peran === 'b', J = .95, C = K.V(0, 0, J / 2), U = [.26, .14, .3], Y0 = .95;
    const zA = t => K.mix(K.mix(.38, C.z, K.sst(.5, 1.6, t)), J - .38, K.sst(2.3, 3.5, t)), yA = t => Y0 + .06 * Math.sin(Math.PI * K.sst(.5, 3.5, t));
    const kotak = { bentuk: 'kotak', u: U, w: '#6b5a3a', gerak: true, nama: 'peti kecil' }, HB = +(o.hb ?? .034);   // HB: pergelangan di bawah dasar peti
    return K.rekam(DUR, (t, tr) => { const z = b ? J - zA(t) : zA(t), y = yA(t), w = b ? K.sst(1.15, 1.75, t) : 1 - K.sst(2.05, 2.45, t);
      const s = berdiri(K, t, { condong: .07 * Math.sin(Math.PI * K.sst(b ? 1 : .4, b ? 3.6 : 2.6, t)), turun: tr, fase: b ? 1.3 : 0 }); K.putar('Head', [1, 0, 0], .1);
      // peti diangkat dari bawah: pergelangan di bawah dasar peti, telapak menghadap atas, jari ke depan; penerima memegang separuh yang jauh
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, H = K.V(sg * .075, y - U[1] / 2 - HB - (sg < 0 ? +(o.hk ?? .022) : 0), z - .185);
        if (w > 0) { K.tangan(sd, H, { w, siku: [sg * .6, -1, -.4], q: K.arahTangan(sd, K.V(-sg * .1, 0, 1), K.V(0, 1, 0)) }); K.genggam(sd, .1 * w, .1); } }
      if (b) K.putarAsal(Math.PI, C);
      return b ? s : { sisa: s, benda: [[0, y, zA(t), 0, 0, 0, 1]] }; }, b ? {} : { benda: [kotak], pasangan: 'tripo:serah_terima_b', sentuh: 'Hand' }); };

  // jalan berdua (klip berulang, dipanggang di tempat): langkah bergantian dengan asal digeser (ox, oz) dan fase (detik)
  const rencana = (K, { Ts, d, ox = 0, oz = 0, fase = 0, tinggi = .06 }) => {
    const lb = K.lebarKaki * .95, ay = .72, v = d / Ts, L = { Left: [], Right: [] }, awal = {}, pos = (s, k) => ({ x: ox + (s === 'Left' ? 1 : -1) * lb, z: oz + k * d - v * fase, yaw: 0 });
    for (let k = -4; k <= 8; k++) { const s = k % 2 === 0 ? 'Right' : 'Left'; if (!(s in awal)) awal[s] = pos(s, k - 1); L[s].push({ t0: k * Ts - fase, t1: k * Ts - fase + ay * Ts, ke: pos(s, k), jenis: 'maju', tinggi }); }
    const kaki = { Left: K.langkah('Left', awal.Left, L.Left), Right: K.langkah('Right', awal.Right, L.Right) }, tg = K.tengah(kaki, Ts);
    return { kaki, v, ay, pinggulDi: t => { const c = tg(t); return K.V(c[0] + .012 * Math.sin(Math.PI * (t + fase - ay * Ts) / Ts), K.pinggulDiam - .025 - .012 * (.5 + .5 * Math.cos(2 * Math.PI * (t + fase - ay * Ts) / Ts)), c[1] + .03); } }; };
  const jalanBerdua = (K, R0, { Ts, fase = 0, condong = .04, wl = .5, sesudah, meta = {} }) => K.jalan({ DUR: 2 * Ts, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, +(R0.v * 2 * Ts).toFixed(4)], ...meta }, geser: t => [0, R0.v * t],
    pinggul: t => { const h = R0.pinggulDi(t); return [h.x, h.y, h.z, 0, condong]; },
    atas: t => { const u = (t + fase) / Ts, k = Math.floor(u), s = ((k % 2) + 2) % 2 === 0 ? 'Right' : 'Left'; return { tau: K.tauWalk(s, u - k), w: .5, wl }; }, sesudah });

  // menuntun: _a berjalan di depan sambil menggandeng tangan kiri _b dengan tangan kanannya ke belakang; _b mengikuti di belakang-kanan (45 cm, 38 cm)
  RK.menuntun = o => { const K = siap(), b = o.peran === 'b', Ts = .6, d = .3, OX = -.46, OZ = -.45, RA = rencana(K, { Ts, d }), RB = rencana(K, { Ts, d, ox: OX, oz: OZ, fase: Ts * .5 });
    const H = (t, G) => RA.pinggulDi(t).add(K.V(-.24, .03, -.21)).sub(G);   // titik genggam: dari pinggul _a (keduanya menghitung yang sama)
    return jalanBerdua(K, b ? RB : RA, { Ts, fase: b ? Ts * .5 : 0, condong: b ? .02 : .06,
      sesudah: (t, G) => { const P = H(t, G); if (b) { K.tangan('Left', P.add(K.V(-.022, 0, -.03)), { siku: [1, -.6, -.4], q: K.arahTangan('Left', K.V(-.1, -.5, 1), K.V(1, 0, 0)) }); K.genggam('Left', .75, .5); }
        else { K.tangan('Right', P.add(K.V(.022, 0, .03)), { siku: [-1, -.4, .5], q: K.arahTangan('Right', K.V(.1, -.5, -1), K.V(-1, 0, 0)) }); K.genggam('Right', .75, .5); K.putar('Spine2', [0, 1, 0], -.12); K.putar('Head', [0, 1, 0], -.35); } },
      meta: b ? {} : { pasangan: 'tripo:menuntun_b', sentuh: 'RightHand' } }); };

  // langkah terseok (kaki kanan luka, sama dengan RK.terseok) dengan asal digeser: satu siklus 1,4 dtk, 62 cm
  const rencanaSeok = (K, { ox = 0, oz = 0 }) => { const DUR = 1.4, D = .62, lb = K.lebarKaki * .95, v = D / DUR, L = { Left: [], Right: [] }, px = (s, z) => ({ x: ox + (s === 'Left' ? 1 : -1) * lb, z: oz + z, yaw: s === 'Right' ? -.12 : 0 });
    for (let k = -3; k <= 4; k++) { L.Right.push({ t0: k * DUR, t1: k * DUR + .62, ke: px('Right', k * D), tinggi: .05, angkat: .1, dorong: .14, tumit: .06 }); L.Left.push({ t0: k * DUR + .8, t1: k * DUR + 1.18, ke: px('Left', k * D + .3), tinggi: .065 }); }
    const kaki = { Left: K.langkah('Left', px('Left', -4 * D + .3), L.Left), Right: K.langkah('Right', px('Right', -4 * D), L.Right) }, tg = K.tengah(kaki, DUR / 2), tumpuK = t => { const u = ((t % DUR) + DUR) % DUR; return K.sst(.55, .7, u) * (1 - K.sst(.95, 1.15, u)); };
    return { kaki, v, tumpuK, pinggulDi: t => { const c = tg(t); return K.V(c[0] - .03 * tumpuK(t) + .015, K.pinggulDiam - .035 + .01 * tumpuK(t), c[1] + .02); } }; };

  // memapah: _b (kaki kanan luka) berjalan terseok di kanan _a, lengan kiri merangkul bahu _a; tangan kanan _a menahan pinggang belakang _b. Berulang 1,4 dtk
  RK.memapah = o => { const K = siap(), b = o.peran === 'b', OX = -.44, DUR = 1.4, RA = rencana(K, { Ts: .7, d: .31, tinggi: .05 }), RB = rencanaSeok(K, { ox: OX }),
      hip0 = K.P('Hips'), bahuKiri = K.P('LeftArm').sub(hip0), punggung = K.V(.07, .1, -.13);   // ukuran dari pose istirahat cetakan
    const R0 = b ? RB : RA;
    return K.jalan({ DUR, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, +(R0.v * DUR).toFixed(4)], ...(b ? {} : { pasangan: 'tripo:memapah_b', sentuh: 'Right(Hand|ForeArm|Arm)|Shoulder|Neck' }) }, geser: t => [0, R0.v * t],
      pinggul: t => { const h = R0.pinggulDi(t); return b ? [h.x, h.y, h.z, 0, .1, .1 + .04 * RB.tumpuK(t)] : [h.x, h.y, h.z, 0, .06, -.04]; },
      atas: t => b ? { klip: 'tripo:walk', tau: K.tauWalk(t % DUR < .7 ? 'Right' : 'Left', ((t % DUR) % .7) / .7), w: .4, wl: .3 } : { tau: K.tauWalk(Math.floor(t / .7) % 2 ? 'Left' : 'Right', (t % .7) / .7), w: .45, wl: .4 },
      sesudah: (t, G) => { const hA = RA.pinggulDi(t).sub(G), hB = RB.pinggulDi(t).sub(G);
        if (b) { const P = hA.clone().add(bahuKiri).add(K.V(.02, .095, -.01)); K.tangan('Left', P, { siku: [.2, .3, -1], q: K.arahTangan('Left', K.V(.3, -.6, .6), K.V(0, -1, 0)) }); K.genggam('Left', .55, .4);
          K.putar('Spine1', [0, 0, 1], .08); K.putar('Head', [1, 0, 0], .18); K.putar('Head', [0, 0, 1], .1);
          const perut = hB.clone().add(K.V(-.05, .2, .1)); K.tangan('Right', perut, { siku: [-1, -.5, 0], q: K.arahTangan('Right', K.V(.7, 0, .2), K.V(0, 0, -1)) }); K.genggam('Right', .45, .3); }
        else { const P = hB.clone().add(punggung); K.tangan('Right', P, { siku: [-.6, -.8, -.6], q: K.arahTangan('Right', K.V(-.9, 0, .2), K.V(0, 0, 1)) }); K.genggam('Right', .4, .3); K.putar('Head', [0, 1, 0], -.2); } } }); };

  // membopong teman luka di depan dada: _a berjalan pelan, lengan kanan di bawah lutut _b, lengan kiri menahan punggung _b; _b telentang miring,
  // kepala di kiri _a, lengan kanan merangkul leher _a, lengan kiri terkulai. Ransel _b di sisi bawah (ke arah _a): keduanya diuji timbal balik.
  RK.bopong = o => { const K = siap(), b = o.peran === 'b', Ts = .7, RA = rencana(K, { Ts, d: .22, tinggi: .045 }), Q = K.rotX(-.7).multiply(K.rotZ(-1.05)), BH = K.V(-.04, .2, +(o.bz ?? .4));
    const atas = K.V(0, 1, 0).applyQuaternion(Q), kiriB = K.V(1, 0, 0).applyQuaternion(Q), depanB = K.V(0, 0, 1).applyQuaternion(Q);   // arah badan _b di dunia
    const hA = (t, G) => RA.pinggulDi(t).add(K.V(0, -.03, 0)).sub(G), hB = (t, G) => hA(t, G).add(BH), lutut = (t, G) => hB(t, G).add(K.V(-.34, .04, -.02));
    const meta = { pasangan: b ? 'tripo:bopong_a' : 'tripo:bopong_b', sentuh: b ? 'Right(Hand|ForeArm|Arm)|Leg|Spine|Hips' : 'Hand|ForeArm|Neck|Shoulder|^$' };   // ^$: tali ransel dan bagian tanpa tulang di bahu yang ditumpangi lengan _b
    if (!b) return jalanBerdua(K, { ...RA, pinggulDi: t => RA.pinggulDi(t).add(K.V(0, -.03, 0)) }, { Ts, condong: -.1, wl: 0, meta,
      sesudah: (t, G) => { const L = lutut(t, G).add(K.V(.02, -.085, .0)); K.tangan('Right', L, { siku: [-1, -.6, .1], q: K.arahTangan('Right', K.V(.1, .2, 1), K.V(0, 1, 0)) }); K.genggam('Right', .6, .4);
        const P = hB(t, G).add(atas.clone().multiplyScalar(.27)).add(depanB.clone().multiplyScalar(-.17)); K.tangan('Left', P, { siku: [1, -.5, .2], q: K.arahTangan('Left', K.V(-.2, .3, 1), depanB) }); K.genggam('Left', .45, .3);
        K.putar('Head', [1, 0, 0], .12); K.putar('Head', [0, 1, 0], .2); } });
    return K.rekam(2 * Ts, (t) => { const G = K.V(0, 0, RA.v * t), H = hB(t, G), n = Math.sin(2 * Math.PI * t / (2 * Ts)); K.terap(K.diam, n => K.ATAS.test(n));
      K.pinggul(H, 0, -.7, -1.05); K.putar('Spine1', [1, 0, 0], .15); K.putar('Head', atas, +(o.hy ?? .35)); K.putar('Head', kiriB, .03 * n);   // sumbu dunia: menoleh ke arah yang membopong
      const Ln = lutut(t, G); for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; K.kaki(sd, Ln.clone().add(K.V(-.08, -.31, sg * .06)), { yaw: 1.4, a: .3, lutut: K.V(0, 1, .2) }); }
      K.tangan('Right', hA(t, G).add(K.V(.06, .4, -.12)), { siku: [0, .2, 1], q: K.arahTangan('Right', K.V(-1, 0, -.2), K.V(0, -.3, 1)) }); K.genggam('Right', .5, .3);
      K.tangan('Left', H.clone().add(kiriB.clone().multiplyScalar(.22)).add(atas.clone().multiplyScalar(.12)).add(K.V(0, -.18, 0)), { siku: [0, 0, 1], q: K.arahTangan('Left', K.V(0, -1, 0), K.V(0, 0, -1)) }); K.genggam('Left', .3, .2);
      return 0; }, { jenis: 'siklus', tanpaPijak: true, laju: [0, 0, +(RA.v * 2 * Ts).toFixed(4)], ...meta }, { putaran: 0 }); };
})();
