/* Batas gerak sendi manusia, diukur dari letak dan arah tulang (bukan angka putaran rig), di halaman galeri Tripo. Dipakai cek-manusia.cjs dan manusiakan.cjs.
   Angka = derajat, acuannya rentang gerak orang sehat (goniometri klinis) + LONGGAR untuk badan kartun. Tanda: lihat tiap sendi di BATAS. */
window.YTManusia = (() => {
  const T = THREE, D = 180 / Math.PI, V = (x, y, z) => new T.Vector3(x, y, z), LONGGAR = 10;
  const BATAS = { // [terendah, tertinggi] tanpa kelonggaran
    punggungTekuk: [-30, 90], punggungMiring: [-38, 38], punggungPutar: [-45, 45],      // + = membungkuk
    leherTekuk: [-65, 55], leherMiring: [-45, 45], leherPutar: [-80, 80],               // + = menunduk
    bahuBelakang: [-180, 55], bahuSilang: [-180, 50], bahuPutar: [-85, 90],             // lengan ke belakang bidang badan; menyilang garis tengah; putaran lengan atas (+ = ke luar)
    siku: [0, 150], lengkung: [-85, 85],                                                // lengkung = telapak tengkurap/telentang terhadap tekukan siku (0 = jempol ke atas)
    pergelanganTekuk: [-75, 80], pergelanganSamping: [-35, 25],                         // + = ke arah telapak; + = ke arah jempol
    pahaMaju: [-25, 128], pahaBuka: [-30, 55], pahaPutar: [-45, 55],                    // + = lutut ke depan; + = ke luar; + = ke luar
    lutut: [0, 152], betisPutar: [-35, 45],                                             // + = ujung kaki ke luar
    kakiTekuk: [-32, 55], kakiMiring: [-40, 40] };                                      // + = jinjit, - = punggung kaki ke arah tulang kering
  const siapkan = R => { if (R._mn) return R._mn; const sm = R.sm, I = {}, qi = {}, P0 = {}; sm.skeleton.bones.forEach((b, i) => { const n = YTGerakLapis.nm(b.name), m = sm.skeleton.boneInverses[i], q = new T.Quaternion(); m.decompose(V(0, 0, 0), q, V(0, 0, 0)); I[n] = b; qi[n] = q; P0[n] = V(0, 0, 0).setFromMatrixPosition(m.clone().invert()); });
    const kk = {}; for (const s of ['Left', 'Right']) { const sh = P0[s + 'Foot'].clone().sub(P0[s + 'Leg']).normalize(), f = P0[s + 'ToeBase'].clone().sub(P0[s + 'Foot']); kk[s] = f.angleTo(sh) * D; } return R._mn = { I, qi, P0, sudutKaki: kk }; };
  const bungkus = a => a - 360 * Math.round(a / 360), tegak = (v, a) => v.clone().addScaledVector(a, -v.dot(a)), putarDi = (dari, ke, sumbu) => { const a = tegak(dari, sumbu).normalize(), b = tegak(ke, sumbu).normalize(); return Math.atan2(a.clone().cross(b).dot(sumbu), a.dot(b)) * D; };
  const pq = new T.Vector3(), sc = new T.Vector3();
  /* semua sudut satu pose: {nama: [sudut, bobot 0..1]}; bobot kecil = sudutnya tidak bermakna di pose itu (mis. putaran lengan saat siku lurus) */
  function ukur(R) { const S = siapkan(R), kul = n => { const q = new T.Quaternion(); S.I[n].matrixWorld.decompose(pq, q, sc); return q.multiply(S.qi[n]); }, P = n => V(0, 0, 0).setFromMatrixPosition(S.I[n].matrixWorld), o = {}, jelas = (a, x, y) => Math.max(0, Math.min(1, (a - x) / (y - x)));
    const qH = kul('Hips'), qD = kul('Spine2'), qK = kul('Head'), rel = (a, b) => a.clone().invert().multiply(b);
    const tiga = (q, a) => { const y = V(0, 1, 0).applyQuaternion(q), z = V(0, 0, 1).applyQuaternion(q), t = new T.Quaternion().setFromUnitVectors(y, V(0, 1, 0)), zz = z.clone().applyQuaternion(t); o[a + 'Tekuk'] = [Math.atan2(y.z, y.y) * D, 1]; o[a + 'Miring'] = [Math.asin(Math.max(-1, Math.min(1, y.x))) * D, 1]; o[a + 'Putar'] = [Math.atan2(zz.x, zz.z) * D, 1]; };
    tiga(rel(qH, qD), 'punggung'); tiga(rel(qD, qK), 'leher');
    for (const s of ['Left', 'Right']) { const sg = s === 'Left' ? 1 : -1, k = n => n + '.' + (sg > 0 ? 'ki' : 'ka'), cer = v => V(v.x * sg, v.y, v.z);   // cermin: sisi kanan dihitung seperti kiri (+x = ke luar)
      const iD = qD.clone().invert(), iH = qH.clone().invert(), pA = P(s + 'Arm'), pE = P(s + 'ForeArm'), pW = P(s + 'Hand'), u = cer(pE.clone().sub(pA).normalize().applyQuaternion(iD)), f = cer(pW.clone().sub(pE).normalize().applyQuaternion(iD)), fl = u.angleTo(f) * D;
      o[k('bahuBelakang')] = [Math.asin(Math.max(-1, Math.min(1, -u.z))) * D, 1]; o[k('bahuSilang')] = [Math.asin(Math.max(-1, Math.min(1, -u.x))) * D, 1]; o[k('siku')] = [fl, 1];
      const ay = new T.Quaternion().setFromUnitVectors(V(0, -1, 0), u), nol = V(0, 0, 1).applyQuaternion(ay), js = jelas(fl, 12, 30) * jelas(180 - fl, 5, 20); o[k('bahuPutar')] = [putarDi(nol, f, u) * 1, js * jelas(180 - V(0, -1, 0).angleTo(u) * D, 20, 50)];
      const j = P(s + 'HandMiddle1').sub(pW).normalize(), tl = P(s + 'HandIndex1').sub(P(s + 'HandPinky1')).normalize(), jj = cer(j.applyQuaternion(iD)), jt = tegak(cer(tl.applyQuaternion(iD)), jj).normalize();   // arah jari, arah jempol
      const nt = jj.clone().cross(jt).multiplyScalar(-1).normalize();   // arah telapak (sisi kiri tercermin)
      // tekukan pergelangan dulu, supaya arah jempol dibandingkan di garis lengan bawah
      const qj = new T.Quaternion().setFromUnitVectors(jj, f), jt2 = jt.clone().applyQuaternion(qj), nt2 = nt.clone().applyQuaternion(qj), ke = tegak(u.clone().negate(), f); o[k('lengkung')] = [putarDi(ke, jt2, f), jelas(fl, 12, 30)];
      o[k('pergelanganTekuk')] = [Math.atan2(jj.dot(nt2), jj.dot(f)) * D, 1]; o[k('pergelanganSamping')] = [Math.asin(Math.max(-1, Math.min(1, jj.dot(jt2)))) * D, 1];
      const pU = P(s + 'UpLeg'), pL = P(s + 'Leg'), pF = P(s + 'Foot'), pT = P(s + 'ToeBase'), t = cer(pL.clone().sub(pU).normalize().applyQuaternion(iH)), b = cer(pF.clone().sub(pL).normalize().applyQuaternion(iH)), kf = cer(pT.clone().sub(pF).normalize().applyQuaternion(iH)), lf = t.angleTo(b) * D;
      let mj = Math.atan2(t.z, -t.y) * D; if (mj < -90) mj += 360; if (t.z > 0) mj = Math.min(mj, V(0, -1, 0).angleTo(t) * D); o[k('pahaMaju')] = [mj, jelas(Math.hypot(t.z, t.y), .2, .5)]; o[k('pahaBuka')] = [Math.asin(Math.max(-1, Math.min(1, t.x))) * D, 1]; o[k('lutut')] = [lf, 1];
      const at = new T.Quaternion().setFromUnitVectors(V(0, -1, 0), t), n2 = V(0, 0, -1).applyQuaternion(at); o[k('pahaPutar')] = [-putarDi(n2, b, t), jelas(lf, 15, 35) * jelas(180 - lf, 5, 15) * jelas(180 - V(0, -1, 0).angleTo(t) * D, 20, 50)];
      const dp = tegak(t, b); o[k('betisPutar')] = [putarDi(dp, kf, b) * -1, jelas(lf, 15, 35) * jelas(Math.abs(90 - Math.abs(kf.angleTo(b) * D - 90)), 15, 35)];
      o[k('kakiTekuk')] = [S.sudutKaki[s] - kf.angleTo(b) * D, 1];
      const qF = rel(kul(s + 'Leg'), kul(s + 'Foot')), fx = V(1, 0, 0).applyQuaternion(qF); o[k('kakiMiring')] = [Math.asin(Math.max(-1, Math.min(1, fx.y))) * D, 1]; }
    return o; }
  const lebih = (n, a, longgar = LONGGAR) => { const [x, y] = BATAS[n.split('.')[0]]; return Math.max(0, x - longgar - a, a - y - longgar); };
  return { BATAS, LONGGAR, siapkan, ukur, lebih, putarDi, tegak, D };
})();
