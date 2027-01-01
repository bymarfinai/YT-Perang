/* Resep gerak naik dan turun tangga (jalan biasa, satu kaki per anak tangga). Dijalankan di halaman galeri oleh tools/tripo/racik-gerak.cjs.
   Bahannya klip Tripo: badan atas dan ayunan lengan dari tripo:walk, sikap berdiri awal/akhir dari tripo:idle. Kaki tidak diambil dari klip:
   tiap telapak diletakkan dulu di anak tangganya, lalu tungkai di-IK ke situ; pinggul mengikuti dan diturunkan sendiri kalau tungkai tidak sampai.
   Satuan meter, tokoh menghadap +z, kiri = +x. Tangga: anak ke-k (1..n) setinggi k·h, mulai z = (k-1)·d (naik) — lihat geometri(). */
window.__racikTangga = function (o) {
  const T = THREE, R = __R, A = R.A, B = R.B, k = R.k, FPS = 30, V = (x, y, z) => new T.Vector3(x, y, z);
  const { arah, n, h, d } = o, naik = arah === 'naik';
  const sst = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
  const mix = (a, b, u) => a + (b - a) * u;
  // ---- pose acuan
  const ATAS = ['Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand'];
  const LENGAN = /Shoulder|Arm|Hand/;
  const ambil = () => { const q = {}; for (const b in B) q[b] = B[b].quaternion.clone(); return q; };
  __lapis(0); __pilih('tripo:idle'); __set(0); R.model.updateMatrixWorld(true);
  const diam = ambil(), m = x => x.clone().multiplyScalar(k), dunia = x => x.clone().divideScalar(k);
  const qKaki = { Left: A.wq(B.LeftFoot), Right: A.wq(B.RightFoot) }, qJari = { Left: A.wq(B.LeftToeBase), Right: A.wq(B.RightToeBase) };
  const pinggulDiam = m(A.P(B.Hips)).y, tumit = {}, ball = {}, ujung = {};
  for (const s of ['Left', 'Right']) { const f = m(A.P(B[s + 'Foot'])); tumit[s] = f.y; ball[s] = m(A.P(B[s + 'ToeBase'])).sub(f); ujung[s] = m(A.P(B[s + 'Toe_End'])).sub(f); }
  // telapak rata: ukur kulit sol (bobot Foot/Toe > 50%) di sekitar pergelangan, miringkan supaya tumit dan ujung sama tinggi, lalu tinggi pergelangan = jarak ke sol terendah
  const sm = R.sm, gm = sm.geometry, nb = sm.skeleton.bones.map(b => YTGerakLapis.nm(b.name)), idSol = { Left: [], Right: [] };
  for (let i = 0; i < gm.attributes.position.count; i += 2) for (const s of ['Left', 'Right']) { let w = 0; for (let c = 0; c < 4; c++) if (nb[gm.attributes.skinIndex.getComponent(i, c)].startsWith(s) && /Foot|Toe/.test(nb[gm.attributes.skinIndex.getComponent(i, c)])) w += gm.attributes.skinWeight.getComponent(i, c); if (w > .5) idSol[s].push(i); }
  const rotX0 = a => new T.Quaternion().setFromAxisAngle(V(1, 0, 0), a), vv = new T.Vector3(), solRel = s => { sm.skeleton.update(); const f = m(A.P(B[s + 'Foot'])); return idSol[s].map(i => { sm.getVertexPosition(i, vv); return vv.clone().applyMatrix4(sm.matrixWorld).multiplyScalar(k).sub(f); }); };
  const tinggiSol = {}, putarZ = {};   // putarZ: titik sentuh sol depan (dari pergelangan) = poros saat tumit terangkat
  for (const s of ['Left', 'Right']) { for (let u = 0; u < 3; u++) { const L = solRel(s), zb = ball[s].z, hl = L.filter(p => p.z < -.02), tl = L.filter(p => p.z > zb + .015);
      const yh = Math.min(...hl.map(p => p.y)), yt = Math.min(...tl.map(p => p.y)), zh = hl.reduce((a, p) => a + p.z, 0) / hl.length, zt = tl.reduce((a, p) => a + p.z, 0) / tl.length, dl = Math.atan2(yt - yh, zt - zh);
      qKaki[s] = rotX0(dl).multiply(qKaki[s]); qJari[s] = rotX0(dl).multiply(qJari[s]); A.setW(B[s + 'Foot'], qKaki[s]); A.setW(B[s + 'ToeBase'], qJari[s]); R.model.updateMatrixWorld(true); }
    const f = m(A.P(B[s + 'Foot'])); ball[s] = m(A.P(B[s + 'ToeBase'])).sub(f); ujung[s] = m(A.P(B[s + 'Toe_End'])).sub(f); tinggiSol[s] = -Math.min(...solRel(s).map(p => p.y)) + .003;
    { const L = solRel(s).filter(p => p.z > ball[s].z - .03), mn = Math.min(...L.map(p => p.y)), c = L.filter(p => p.y < mn + .004); putarZ[s] = c.reduce((a, p) => a + p.z, 0) / c.length; } }
  const a0 = (tinggiSol.Left + tinggiSol.Right) / 2;   // tinggi pergelangan di atas lantai saat menapak rata
  const panjang = {}; for (const s of ['Left', 'Right']) { const a = m(A.P(B[s + 'UpLeg'])), l = m(A.P(B[s + 'Leg'])), f = m(A.P(B[s + 'Foot'])); panjang[s] = [a.distanceTo(l), l.distanceTo(f)]; }
  // walk: kapan tiap kaki mulai terangkat (toe-off), untuk menyelaraskan ayunan lengan
  __pilih('tripo:walk'); const durW = __dur(), lepas = {};
  { const N = Math.round(durW * FPS), y = { Left: [], Right: [] }; for (let i = 0; i < N; i++) { __set(i / FPS); for (const s of ['Left', 'Right']) y[s].push(m(A.P(B[s + 'Foot'])).y); }
    for (const s of ['Left', 'Right']) { const mn = Math.min(...y[s]); for (let i = 0; i < N; i++) if (y[s][i] < mn + .02 && y[s][(i + 1) % N] >= mn + .02) { lepas[s] = (i + 1) / FPS; break; } } }
  lepas.Left = lepas.Right + durW / 4; const setengah = durW / 4;   // tripo:walk berisi dua siklus (empat langkah)
  // ---- tangga dan pijakan
  const tinggiAnak = j => naik ? j * h : (n - j) * h;   // permukaan anak ke-j (j = 0 lantai awal, n = lantai akhir)
  const zAnak = j => (j - 1) * d;                       // tepi depan anak ke-j (naik: muka anak tangga; turun: bibir anak di atasnya)
  const lebar = .095;   // pergelangan dari garis tengah
  const tumpu = j => naik ? zAnak(j) + .03 : zAnak(j) + .14;   // sepatu tokoh ±31 cm: naik = tumit sedikit menggantung di bibir, ujung tidak kena anak berikutnya   // letak pergelangan di atas anak ke-j
  const z0 = naik ? -.29 : -(ujung.Left.z + ujung.Right.z) / 2 - .03;
  const Ts = naik ? .74 : .70, AYUN = .76, AWAL = .45, AKHIR = .7;
  const langkah = [];   // {s, dari, ke, t0, t1}: kaki s pindah dari anak 'dari' ke anak 'ke'
  let pos = { Right: 0, Left: 0 }, t = AWAL;
  for (let i = 0; i < n; i++) { const s = i % 2 ? 'Left' : 'Right'; langkah.push({ s, dari: pos[s], ke: i + 1, t0: t, t1: t + AYUN * Ts }); pos[s] = i + 1; t += Ts; }
  { const s = n % 2 ? 'Left' : 'Right'; langkah.push({ s, dari: pos[s], ke: n, t0: t, t1: t + AYUN * Ts * .8, rapat: 1 }); t += AYUN * Ts * .8; }
  const DUR = t + AKHIR, NF = Math.round(DUR * FPS) + 1;
  const titikKaki = (s, j, rapat) => V((s === 'Left' ? 1 : -1) * lebar, tinggiAnak(j) + a0, j === 0 ? z0 : rapat ? tumpu(j) : tumpu(j));
  // rintangan yang harus dilewati telapak terayun: bibir anak tangga di antara 'dari' dan 'ke'
  const bibir = (dari, ke) => { const L = []; for (let j = Math.min(dari, ke) + 1; j <= Math.max(dari, ke); j++) L.push(naik ? { z: zAnak(j), y: tinggiAnak(j) } : { z: zAnak(j), y: tinggiAnak(j - 1) }); return L; };
  const bez = (p, u) => { const w = 1 - u; return p[0].clone().multiplyScalar(w * w * w).addScaledVector(p[1], 3 * w * w * u).addScaledVector(p[2], 3 * w * u * u).addScaledVector(p[3], u * u * u); };
  const rotX = a => new T.Quaternion().setFromAxisAngle(V(1, 0, 0), a);
  // pergelangan berputar di titik sentuh sol di bawah bola kaki (bukan di tulang bola), ujung jari tetap di tempatnya: dipakai saat tumit terangkat / mendarat dengan bola kaki
  const putarSol = (s, P0, a) => { const C = P0.clone().add(V(0, ball[s].y, ball[s].z)); return C.clone().add(P0.clone().sub(C).applyQuaternion(rotX(a))); };
  const ujungDi = (s, P0) => { const u = ujung[s].clone(); return P0.clone().add(u); };
  // telapak s pada waktu t → {p: pergelangan, a: tukik (+ = ujung turun), tapak: menapak?}
  function telapak(s, t) {
    const L = langkah.filter(x => x.s === s); let akhir = 0; for (const x of L) if (t >= x.t1) akhir = x.ke;
    const x = L.find(x => t >= x.t0 && t < x.t1);
    if (!x) { const nx = L.find(x => x.t0 > t && !(x.rapat && x.dari === x.ke)), pre = .2 * Ts;   // tumit kaki tumpu mulai terangkat sebelum kakinya diayun
      if (nx && t > nx.t0 - pre) { const bl = ball[s].clone(); bl.x = 0; const a = (naik ? .38 : .22) * .45 * sst(nx.t0 - pre, nx.t0, t), P0 = titikKaki(s, akhir); return { p: putarSol(s, P0, a), a, j: 0, E: ujungDi(s, P0), tapak: 1 }; }
      return { p: titikKaki(s, akhir), a: 0, tapak: 1 }; }
    const u = (t - x.t0) / (x.t1 - x.t0), A0 = titikKaki(s, x.dari), A1 = titikKaki(s, x.ke, x.rapat);
    const bl = ball[s].clone(); bl.x = 0;   // dari pergelangan ke bola kaki
    if (x.rapat && x.dari === x.ke) { const p = A0.clone().lerp(A1, sst(0, 1, u)); p.y += Math.sin(Math.PI * u) * .07; return { p, a: Math.sin(Math.PI * u) * .12, tapak: 0 }; }
    const aLepas = naik ? .38 : .22, aDarat = naik ? -.05 : .42, uL = .2, uD = naik ? .88 : .70;
    const putarBola = (P0, a) => putarSol(s, P0, a);
    if (u < uL) { const a = aLepas * (.45 + .55 * sst(0, 1, u / uL)); return { p: putarBola(A0, a), a, j: 0, E: ujungDi(s, A0), tapak: 0 }; }
    const P1 = putarBola(A0, aLepas), Pd = naik ? A1.clone().add(V(0, .05, -.006)) : putarBola(A1, aDarat);
    if (u > uD) { const v = (u - uD) / (1 - uD); if (naik) { const a = aDarat * (1 - sst(0, 1, v)); return { p: Pd.clone().lerp(A1, sst(0, 1, v)), a, tapak: 0 }; } const a = aDarat * (1 - sst(0, 1, v)); return { p: putarBola(A1, a), a, j: 0, E: ujungDi(s, A1), tapak: 0 }; }
    const v = (u - uL) / (uD - uL), rt = bibir(x.dari, x.ke), atas = Math.max(...rt.map(b => b.y)) + a0 + (naik ? .085 : .05);
    const zl = naik ? Math.max(...rt.map(b => b.z)) : Math.max(...rt.map(b => b.z));
    const C = naik ? [P1, V(P1.x, atas + .02, P1.z + .03), V(Pd.x, atas + .03, Math.min(zl - .02, Pd.z) - .02), Pd]
                   : [P1, V(P1.x, atas, P1.z + .12), V(Pd.x, Math.max(atas, Pd.y + .09), Math.max(zl + .06, Pd.z - .02)), Pd];
    if (naik) { const vA = .36, Q = V(P1.x, atas + .02, P1.z + .01);   // naik: angkat lurus dulu sampai ujung kaki di atas bibir, baru menjangkau ke depan
      const p = v < vA ? P1.clone().lerp(Q, sst(0, 1, v / vA)) : bez([Q, V(Q.x, Q.y + .02, mix(Q.z, Pd.z, .45)), V(Pd.x, Pd.y + .05, Pd.z - .03), Pd], sst(0, 1, (v - vA) / (1 - vA)) * .5 + (v - vA) / (1 - vA) * .5);
      return { p, a: mix(aLepas, aDarat, sst(.2, .8, v)), j: mix(aLepas, aDarat, sst(.2, .8, v)) * sst(0, .35, v), E: ujungDi(s, A0), wE: 1 - sst(0, .3, v), tapak: 0 }; }
    { const vA = .25, Q = V(P1.x, atas, P1.z + .03);   // turun: angkat sedikit dulu, baru melangkah melewati bibir
      const C2 = [Q, V(Q.x, atas, Math.max(zl + .06, Q.z + .10)), V(Pd.x, Math.max(atas, Pd.y + .09), Math.max(zl + .06, Pd.z - .02)), Pd];
      const p = v < vA ? P1.clone().lerp(Q, sst(0, 1, v / vA)) : bez(C2, sst(0, 1, (v - vA) / (1 - vA)) * .7 + (v - vA) / (1 - vA) * .3), a = mix(aLepas, aDarat, sst(.15, 1, v));
      return { p, a, j: a * sst(0, .35, v) * (1 - sst(.55, 1, v)), E: v < .5 ? ujungDi(s, A0) : ujungDi(s, A1), wE: v < .5 ? 1 - sst(0, .3, v) : sst(.75, 1, v), tapak: 0 }; }
    const p = bez(C, sst(0, 1, v) * .7 + v * .3), a = naik ? mix(aLepas, aDarat, sst(0, .6, v)) : mix(aLepas, aDarat, sst(.15, 1, v));
    return { p, a, j: a * sst(0, .35, v) * (naik ? 1 : 1 - sst(.55, 1, v)), tapak: 0 };
  }
  // ---- pinggul: titik kunci, lalu dihaluskan
  const y00 = tinggiAnak(0), kunci = [[0, 0, z0 - .01, y00 + pinggulDiam], [AWAL - .05, 0, z0 - .01, y00 + pinggulDiam - .005]];
  const turunTekuk = .035;
  for (const x of langkah) { if (x.rapat) continue; const zk = tumpu(x.ke), yk = tinggiAnak(x.ke);
    if (naik) kunci.push([x.t1 + .9 * Ts, 0, zk - .05, yk + pinggulDiam - turunTekuk]);
    else { kunci.push([x.t1 - .08 * Ts, 0, zk - .14, yk + pinggulDiam - turunTekuk - .02]); kunci.push([x.t1 + .45 * Ts, 0, zk - .03, yk + pinggulDiam - turunTekuk]); } }
  { const L = langkah.at(-1); kunci.push([L.t1, 0, tumpu(n) - .03, tinggiAnak(n) + pinggulDiam - .01]); kunci.push([DUR, 0, tumpu(n) - .02, tinggiAnak(n) + pinggulDiam]); }
  { const tr = langkah.at(-1).t1 - .05; for (let i = kunci.length - 3; i >= 0; i--) if (kunci[i][0] > tr) kunci.splice(i, 1); }
  kunci.sort((a, b) => a[0] - b[0]);
  const hermite = (K, i, t) => { let j = 0; while (j < K.length - 2 && t > K[j + 1][0]) j++; const [a, b] = [K[j], K[j + 1]], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0] || 1))), dt = b[0] - a[0];
    const tg = q => { const p = K[Math.max(0, q - 1)], nx = K[Math.min(K.length - 1, q + 1)]; if (q === 0 || q === K.length - 1) return 0; const s1 = (K[q][i] - p[i]), s2 = (nx[i] - K[q][i]); if (s1 * s2 <= 0) return 0; return (nx[i] - p[i]) / (nx[0] - p[0]); };
    const m0 = tg(j) * dt, m1 = tg(j + 1) * dt, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[i] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[i] + (u3 - u2) * m1; };
  // bobot gerak jalan untuk badan atas: 0 saat berdiri di awal/akhir
  const wJalan = t => sst(AWAL - .2, AWAL + .5 * Ts, t) * (1 - sst(langkah.at(-1).t0, DUR - .15, t));
  // waktu klip walk yang sepadan (ayunan lengan selaras dengan kaki yang terayun)
  const tauWalk = t => { let x = langkah.filter(y => !y.rapat).find(y => t < y.t0 + Ts) || langkah[langkah.length - 2]; if (t < langkah[0].t0) x = langkah[0]; const u = (t - x.t0) / Ts; return ((lepas[x.s] + u * setengah) % durW + durW) % durW; };
  const condong = naik ? .16 : .05, tunduk = naik ? .16 : .30;
  // ---- satu frame
  const pose = (t, turun = 0) => {
    __set(tauWalk(t)); const w = wJalan(t);
    for (const b of ATAS.concat(['Hips'])) B[b].quaternion.slerp ? B[b].quaternion.copy(diam[b].clone().slerp(B[b].quaternion, LENGAN.test(b) ? w * .75 : w)) : 0;
    // pinggul
    const ph = V(Math.sin(Math.PI * Math.max(0, t - AWAL) / Ts) * .018 * w, hermite(kunci, 3, t) - turun, hermite(kunci, 2, t));
    B.Hips.position.copy(B.Hips.parent.worldToLocal(dunia(ph))); R.model.updateMatrixWorld(true);
    const lean = condong * (.35 + .65 * w); A.putarSumbu(B.Spine, V(1, 0, 0), lean * .6); A.putarSumbu(B.Spine1, V(1, 0, 0), lean * .4);
    A.putarSumbu(B.Neck, V(1, 0, 0), tunduk * .5 * w); A.putarSumbu(B.Head, V(1, 0, 0), tunduk * .5 * w);
    R.model.updateMatrixWorld(true);
    const kurang = {};
    for (const s of ['Left', 'Right']) { const ft = telapak(s, t), a = B[s + 'UpLeg'], l = B[s + 'Leg'], f = B[s + 'Foot'], S0 = A.P(a), ke = dunia(ft.p);
      const [l1, l2] = panjang[s].map(x => x / k), v = ke.clone().sub(S0), D = v.length(), j = Math.min(Math.max(D, Math.abs(l1 - l2) + 1e-4), (l1 + l2) * .9995), dn = v.normalize();
      kurang[s] = Math.max(0, D - (l1 + l2) * .985) * k;
      const mj = V(0, 0, 1), kt = mj.clone().add(V((s === 'Left' ? 1 : -1) * .12, .25, 0)); kt.addScaledVector(dn, -kt.dot(dn)).normalize();
      const ca = Math.min(1, Math.max(-1, (l1 * l1 + j * j - l2 * l2) / (2 * l1 * j))), lt = S0.clone().addScaledVector(dn, ca * l1).addScaledVector(kt, Math.sqrt(1 - ca * ca) * l1);
      A.arahkan(a, l, lt); A.arahkan(l, f, S0.clone().addScaledVector(dn, j));
      A.setW(f, rotX(ft.a).multiply(qKaki[s])); A.setW(B[s + 'ToeBase'], rotX(ft.j != null ? ft.j : ft.a).multiply(qJari[s])); if (ft.E && (ft.wE == null || ft.wE > 0)) { R.model.updateMatrixWorld(true); const E = dunia(ft.E), U = A.P(B[s + 'Toe_End']), O = A.P(B[s + 'ToeBase']), lj = U.distanceTo(O), w = (ft.wE == null ? 1 : ft.wE) * Math.max(0, 1 - Math.max(0, E.distanceTo(O) * k - lj * k) / .012);   // jari ditahan di lantai hanya selama ujungnya masih terjangkau
      if (w > 0) A.arahkan(B[s + 'ToeBase'], B[s + 'Toe_End'], O.clone().add(U.clone().sub(O).normalize().lerp(E.clone().sub(O).normalize(), w).normalize().multiplyScalar(lj))); }
    }
    R.model.updateMatrixWorld(true); return kurang;
  };
  // ---- dua putaran: ukur tungkai yang tidak sampai, turunkan pinggul seperlunya (dihaluskan di waktu)
  let turun = new Float32Array(NF);
  const diag = []; for (let i = 0; i < NF; i += 3) { const q = pose(i / FPS, 0); if (q.Left > .005 || q.Right > .005) diag.push([+(i / FPS).toFixed(2), +(q.Left * 100).toFixed(1), +(q.Right * 100).toFixed(1)]); }
  for (let ulang = 0; ulang < 3; ulang++) {
    const butuh = new Float32Array(NF); for (let i = 0; i < NF; i++) { const q = pose(i / FPS, turun[i]); butuh[i] = turun[i] + Math.max(q.Left, q.Right) * 1.15; }
    const lebarJ = 6, mx = Float32Array.from(butuh, (_, i) => { let v = 0; for (let j = -lebarJ; j <= lebarJ; j++) v = Math.max(v, butuh[Math.min(NF - 1, Math.max(0, i + j))]); return v; });
    turun = Float32Array.from(mx, (_, i) => { let s = 0, w = 0; for (let j = -lebarJ; j <= lebarJ; j++) { const g = Math.exp(-(j * j) / 18); s += g * mx[Math.min(NF - 1, Math.max(0, i + j))]; w += g; } return Math.max(s / w, butuh[i]); });
  }
  // ---- panggang: putaran lokal semua tulang klip + posisi pinggul
  __pilih('tripo:walk'); const nama = __K['tripo:walk'].tulang, tl = nama.map(x => B[YTGerakLapis.nm(x)]);
  const q = new Float32Array(nama.length * NF * 4), hp = new Float32Array(NF * 3); let sisa = 0;
  for (let i = 0; i < NF; i++) { const kr = pose(i / FPS, turun[i]); sisa = Math.max(sisa, kr.Left, kr.Right);
    tl.forEach((b, j) => { const o = (j * NF + i) * 4; let x = b.quaternion; if (i) { const p = (j * NF + i - 1) * 4; if (q[p] * x.x + q[p + 1] * x.y + q[p + 2] * x.z + q[p + 3] * x.w < 0) { q.set([-x.x, -x.y, -x.z, -x.w], o); return; } } q.set([x.x, x.y, x.z, x.w], o); });
    hp.set([B.Hips.position.x, B.Hips.position.y, B.Hips.position.z], i * 3); }
  // jari kaki: laju putarnya dibatasi (10°/frame), maju lalu mundur, supaya jari yang dilepas dari lantai tidak meloncat ke sikap telapak
  for (const nmJ of ['LeftToeBase', 'RightToeBase']) { const j = tl.indexOf(B[nmJ]), MX = 10 * Math.PI / 180, ambilQ = i => new T.Quaternion().fromArray(q, (j * NF + i) * 4);
    for (const arahU of [1, -1]) { for (let i = arahU > 0 ? 1 : NF - 2; arahU > 0 ? i < NF : i >= 0; i += arahU) { const a = ambilQ(i - arahU), b = ambilQ(i); if (a.dot(b) < 0) b.set(-b.x, -b.y, -b.z, -b.w); a.rotateTowards(b, MX); a.toArray(q, (j * NF + i) * 4); } } }
  return { n: NF, fps: FPS, tulang: nama, pinggul: nama[0], q: Array.from(q), h: Array.from(hp), sisa: +(sisa * 100).toFixed(2), turunMaks: +(Math.max(...turun) * 100).toFixed(1),
    tangga: { arah, n, h, d, z0: +z0.toFixed(3), lebar: 1.0 }, langkah: langkah.map(x => ({ s: x.s, ke: x.ke, t0: +x.t0.toFixed(3), t1: +x.t1.toFixed(3) })), dur: +(DUR).toFixed(3), diag, kunci };
};
