/* YT-Perang · tokoh khusus cerita 061–077 di atas laci yang ada: penerbang jet, penerjun Jerman, penjaga perdamaian, pelaut 1988, dokter lapangan, nelayan Vietnam, awak kargo. Muat PALING AKHIR, sesudah pasukan-perang.js. Tanpa Tripo.
   Berkas ini hanya menambah: topi, perlengkapan, dan tokoh bernama baru. Tokoh dan pasukan stok tidak berubah.
   Pasukan baru (YTPasukanPerang.rekrut / YTOrangTripo.barisan, orangnya beda-beda): penerjunJerman44 | perdamaian61 | pelaut88
   Bidang resep yang ditambahkan:
     topi: 'penerjun' = helm terjun tanpa bibir | 'pelindung' = topi lapangan berlidah melengkung
     topi: 'jet60' = helm keras berumah kaca (1960–1970-an) | 'jet90' = helm keras ringan tanpa rumah kaca (1980–1990-an)
     visor: 'naik' (bawaan) | 'turun' = kaca gelap menutup mata
     masker: warna masker oksigen (menutup hidung dan mulut); warnaSelang: warna selangnya. Tanpa masker = helm saja.
     perlengkapan: { tali: warna tali parasut, kantong: warna kantong rompi, saku: warna saku paha, papan: true = papan catatan di paha }
   Semua dibuat dalam cm di pose istirahat; tali dan selang ikut tulang lewat kulit terdekat. Tanpa lambang, pangkat, tulisan, atau bendera. */
(function (root) {
  const OR = root.YTOrangTripo, TB = root.YTOrangTambahan, RG = root.YTRagamTripo;
  const PI = Math.PI, jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), hl = x => { x = jepit(x); return x * x * (3 - 2 * x); }, gs = (x, s) => Math.exp(-x * x / (s * s));

  // ---------- helm penerbang jet ----------
  // tepi bawah helm: sudut keliling kepala (0 = depan) → tinggi, cm
  const TEPI = [[0, 157.6], [.5, 157], [.8, 153], [.98, 146], [1.06, 139], [1.2, 132.6], [1.7, 131], [2.3, 133.4], [3.15, 134]];

  /* masker oksigen: badan karet mengikuti muka, corong keras di depan, tali ke helm */
  function masker({ THREE, r, titik, sudutY, selongsong, sulur, masuk, letak, mt, lin }) {
    const karet = mt(r.masker, .75), keras = mt(new THREE.Color(r.masker).multiplyScalar(.62), .5), logam = mt('#aab0b3', .35);
    const LA = .56, atas = a => 141.6 - 4.6 * hl(Math.abs(a) / LA), bawah = a => 127.4 + 3.4 * hl(Math.abs(a) / LA);
    selongsong({ a0: -LA, a1: LA, ka: 72, kv: 44, tepiA: 9, tepi: 2.2, t0: a => sudutY(a, atas(a)), t1: a => Math.min(2.86, sudutY(a, bawah(a))),
      tebal: (x, y, z, a) => 1.5 + 5 * gs(a, .34) * gs(y - 133.6, 6.4) }, karet);
    const p = titik(sudutY(0, 133), 0, 6);
    masuk(new THREE.CylinderGeometry(2.5, 3.3, 2, 32), keras, letak(0, 133, p.z + .1, PI / 2 + .12));
    masuk(new THREE.CylinderGeometry(1.5, 1.5, .7, 24), logam, letak(0, 132.9, p.z + 1.3, PI / 2 + .12));
    // tali kiri dan kanan dari masker ke kait di helm
    for (const s of [-1, 1]) {
      const T = [[.44, 136.4, 1.5], [.7, 137.6, 1.3], [.94, 138.6, 1.8], [1.13, 139.4, 3.5]].map(([a, y, e]) => { const q = titik(sudutY(s * a, y), s * a, e); return [q.x, q.y, q.z]; });
      sulur(T, () => .95, keras, 26, 10, .6);
      const q = T[3]; masuk(new THREE.BoxGeometry(1.4, 3.2, 3), logam, letak(q[0], q[1], q[2], 0, s * -.35, 0));
    }
    return p.z;
  }

  /* tebal cangkang telur licin di atas kulit kepala; rambut dan telinga cetakan di bawahnya tidak ikut kelihatan. Dipakai helm, rumah kaca, dan kacanya supaya selalu bersusun rapi */
  const telur = (x, y, z, tebal) => {
    const d = [x, y - 151, z - 1], l = Math.hypot(...d), A = 20.6, B = d[1] > 0 ? 22.8 : 25, C = d[2] > 0 ? 19.6 : 21.6;
    const luar = l / Math.hypot(d[0] / A, d[1] / B, d[2] / C) + (tebal - 2.2) * .8, alas = l + 1.2, h = jepit(.5 + (luar - alas) / 3);
    return alas + (luar - alas) * h + .75 * h * (1 - h) - l;
  };

  /* cangkang helm bersama: tutup telinga menonjol, lis karet di tepi */
  function cangkang(a, tebal, lis) {
    const { THREE, selongsong, sudutY, lin, titik, masuk, mT } = a;
    selongsong({ t1: q => sudutY(q, lin(TEPI, q)), tepi: 1.5, ka: 200, kv: 90, tebal: (x, y, z, q) => telur(x, y, z, tebal) + 1.3 * gs(Math.abs(q) - 1.62, .36) * gs(y - 143.5, 6.5) }, mT);
    const L = []; for (let i = 0; i < 72; i++) { const q = -PI + 2 * PI * i / 72; L.push(titik(sudutY(q, lin(TEPI, q) + .3), q, tebal * .55)); }
    masuk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L, true), 220, .95, 10, true), a.mt(lis, .85));
  }
  /* titik di atas cangkang, sejauh e cm dari permukaannya */
  const diHelm = ({ sudutY, titik }, tebal, q, y, e) => { const t = sudutY(q, y), p = titik(t, q); return titik(t, q, telur(p.x, p.y, p.z, tebal) + e); };
  /* tepi bawah kaca waktu turun: lekuk kecil di atas hidung, menutup mata sampai pipi */
  const tepiKaca = q => 136.8 + 4.6 * gs(q, .15) + 4 * hl((Math.abs(q) - .55) / .6);

  const TOPI = {
    jet60: { l: 'Helm penerbang jet 1960-an', y: 140, tutup: true, buat(a) {
      const { THREE, r, selongsong, sudutY, masuk, letak, mt, sulur, mP } = a, kaca = mt('#1d2b26', .12), turun = r.visor === 'turun', TB0 = 2.5;
      cangkang(a, TB0, '#2a2622');
      // kaca gelap, lalu rumah kaca di dahi dengan alur dan kenop di tengah
      selongsong({ a0: -1.04, a1: 1.04, ka: 100, kv: 50, tepiA: 5, tepi: 1, t0: q => sudutY(q, 163), t1: q => sudutY(q, turun ? tepiKaca(q) : 155.6 + 1.2 * hl((Math.abs(q) - .3) / .7)), tebal: (x, y, z) => telur(x, y, z, TB0) + (turun ? 1.5 : .7) }, kaca);
      selongsong({ a0: -1.16, a1: 1.16, ka: 110, kv: 46, tepiA: 9, tepi: 1.7, t0: q => sudutY(q, 174 - 4 * hl(Math.abs(q) / 1.1)), t1: q => sudutY(q, 157.8 + 1.4 * hl(Math.abs(q) / 1.1)), tebal: (x, y, z) => telur(x, y, z, TB0) + 2 }, mP);
      sulur([159.6, 162, 164.6, 167.2, 169.8, 171.6].map(y => diHelm(a, TB0, 0, y, 2).toArray()), () => .6, mt('#23221f', .7), 40, 10);
      const k = diHelm(a, TB0, 0, turun ? 161 : 168, 2.6); masuk(new THREE.CylinderGeometry(1.35, 1.5, 1.8, 22), mt('#1b1a19', .5), letak(k.x, k.y, k.z, turun ? 1.25 : .85));
      for (const s of [-1, 1]) { const p = diHelm(a, TB0, s * 1.05, 161.4, 1.9); masuk(new THREE.SphereGeometry(1, 16, 12), mt('#8f959a', .4), letak(p.x, p.y, p.z, 0, s * 1.05, 0, 1, 1, .5)); }
      if (r.masker) masker(a);
    } },
    jet90: { l: 'Helm penerbang jet 1990-an', y: 140, tutup: true, buat(a) {
      const { THREE, r, selongsong, sudutY, masuk, letak, mt, sulur } = a, kaca = mt('#17191d', .1), turun = r.visor === 'turun', TB0 = 2, LA = 1.12;
      cangkang(a, TB0, '#1d1e20');
      const at = q => (turun ? 163 : 172) - 2.6 * hl(Math.abs(q) / LA);
      selongsong({ a0: -LA, a1: LA, ka: 120, kv: 50, tepiA: 8, tepi: .9, t0: q => sudutY(q, at(q)), t1: q => sudutY(q, turun ? tepiKaca(q) : 157.2 + 1.4 * hl((Math.abs(q) - .3) / .7)), tebal: (x, y, z) => telur(x, y, z, TB0) + .9 }, kaca);
      const T = []; for (let i = 0; i <= 40; i++) { const q = (i / 20 - 1) * (LA - .05); T.push(diHelm(a, TB0, q, at(q) - .2, .5).toArray()); } sulur(T, () => .55, mt('#2b2d30', .6), 90, 8);
      for (const s of [-1, 1]) { const p = diHelm(a, TB0, s * 1.2, turun ? 153 : 161, .5); masuk(new THREE.CylinderGeometry(1.7, 1.9, 1.3, 26), mt('#3a3d40', .5), letak(p.x, p.y, p.z, 0, 0, -s * PI / 2)); }
      if (r.masker) masker(a);
    } },
    // helm terjun 1940-an: pendek, nyaris tanpa bibir, tali kulit bercabang di depan dan belakang telinga
    penerjun: { l: 'Helm penerjun tanpa bibir', y: 157, buat({ THREE, r, putar, mt, taliDagu, sulur, titik, sudutY, masuk, letak }) {
      const m = mt(r.warnaTopi || '#66705a', .75), k = mt('#3a2a1e', .8);
      putar([[19.4, 154.6], [20.9, 153.4], [21.5, 153.7], [21.4, 155.6], [21, 159], [20.1, 163.6], [18.2, 168.6], [14.6, 172.6], [8.2, 175.4], [0, 176.2]], m, v => { const b = hl((160 - v.y) / 7); v.y += b * (2.6 * hl((v.z - 5) / 13) - 2.2 * hl((-v.z - 2) / 14)) + (v.z - 1) * .02; });
      for (const a of [.62, -.62, 2.5, -2.5]) masuk(new THREE.SphereGeometry(.7, 14, 10), mt('#4b5145', .6), letak(Math.sin(a) * 20.7, 160, 1 + Math.cos(a) * 20.7, 0, a, 0, 1, 1, .5));
      taliDagu(150, k, .5);
      for (const s of [-1, 1]) sulur([[2.15, 151], [2.02, 145.4], [1.72, 140.6], [1.36, 138.4], [1.06, 138.5]].map(([a, y]) => { const q = titik(sudutY(s * a, y), s * a, .55); return [q.x, q.y, q.z]; }), () => .75, k, 24, 8, .5);
    } },
    // topi lapangan berlidah: enam panel, kancing kecil di puncak
    pelindung: { l: 'Topi berlidah melengkung', y: 157, buat({ THREE, r, putar, mt, masuk, letak }) {
      const m = mt(r.warnaTopi || '#27334d', .95), g2 = mt(new THREE.Color(r.warnaTopi || '#27334d').multiplyScalar(.8), .95);
      putar([[18.8, 156.6], [19.5, 156.3], [19.8, 157.6], [19.9, 162], [18.8, 167.4], [15.4, 171.6], [8.6, 174], [0, 174.6]], m, v => { v.y += (v.z - 1) * .03 + .8 * hl((v.z - 8) / 9) * hl((v.y - 158) / 8); });
      putar([[19.4, 157.6], [19.6, 156.6], [21, 156.5], [21.2, 157], [19.8, 158]], g2, v => { const a = Math.atan2(v.x, v.z - 1), q = Math.hypot(v.x, v.z - 1), k = hl((q - 19.7) / 1.3), d = hl((.86 - Math.abs(a)) / .5); if (q > 19.7) { const l = 19.7 + (q - 19.7) * (.15 + 7.2 * d); v.x = Math.sin(a) * l; v.z = 1 + Math.cos(a) * l; } v.y += (v.z - 1) * .03 - k * d * (1.4 + 3.4 * a * a); });
      masuk(new THREE.SphereGeometry(1, 16, 10), g2, letak(0, 174.7, 1, 0, 0, 0, 1, .55, 1));
    } },
  };
  TB.haluskan(TOPI); for (const k in TOPI) OR.LACI.topi[k] = TOPI[k].l; Object.assign(OR.topiTambahan, TOPI);

  // ---------- tali parasut, kantong, dan selang di badan ----------
  OR.perlengkapan = function (al) {
    const { THREE, R, r, P, B0, V3, kena, depan, jahit, mt, TL } = al, K = r.perlengkapan, hasil = [];
    /* pita pipih di permukaan badan: S = [{ p: titik kulit, n: arah keluar }], lebar & tebal cm */
    const pita = (S, lebar, tebal, m, o = {}) => {
      const N = S.length, tutup = !!o.tutup, ps = [], id = [], PR = [[-.5, .1], [-.5, .75], [-.4, 1], [.4, 1], [.5, .75], [.5, .1]], L = PR.length;
      for (let i = 0; i < N; i++) {
        const a = S[tutup ? (i + N - 1) % N : Math.max(0, i - 1)].p, b = S[tutup ? (i + 1) % N : Math.min(N - 1, i + 1)].p, t = b.clone().sub(a).normalize(), n = S[i].n.clone().addScaledVector(t, -S[i].n.dot(t)).normalize(), s = new THREE.Vector3().crossVectors(t, n);
        for (const [u, v] of PR) { const q = S[i].p.clone().addScaledVector(s, u * lebar).addScaledVector(n, (o.angkat || .15) + v * tebal); ps.push(q.x, q.y, q.z); }
      }
      for (let i = 0; i < (tutup ? N : N - 1); i++) for (let j = 0; j < L; j++) { const a = i * L + j, b = i * L + (j + 1) % L, c = (i + 1) % N * L + j, d = (i + 1) % N * L + (j + 1) % L; id.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setIndex(id);
      const x = jahit(g, m, { dekat: 2.4, halus: 2, nama: 'tali', saring: o.saring }); hasil.push(x); return x; };
    // ratakan titik supaya tali tidak bergerigi mengikuti lipatan, tapi tidak pernah masuk ke badan
    const rata = (S, tutup, kali = 3) => { for (let u = 0; u < kali; u++) { const A = S.map(q => q.p.clone()); S.forEach((q, i) => { if (!tutup && (!i || i === S.length - 1)) return; const a = A[(i + S.length - 1) % S.length], b = A[(i + 1) % S.length], m = a.clone().add(b).multiplyScalar(.5), d = m.sub(A[i]), k = d.dot(q.n); q.p.addScaledVector(d, .5); if (k < 0) q.p.addScaledVector(q.n, -.5 * k); }); } return S; };
    // titik di bidang tegak (x tetap): sudut f 0 = depan, 90° = atas, 180° = belakang
    const busur = (xf, f, cy = 108) => { const d = [0, Math.sin(f), Math.cos(f)], x = xf(f), h = kena([x, cy + d[1] * 80, d[2] * 80], d.map(q => -q)); return h && { p: h.clone(), n: V3(...d) }; };
    const muka = (x, y) => ({ p: V3(x, y, depan(x, y)), n: V3(x * .02, 0, 1).normalize() });
    const gesper = (q, w, h, m, o = {}) => { const g = new THREE.BoxGeometry(w, h, .9, 2, 2, 1), a = g.attributes.position; g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 0, 1), q.n.clone().normalize()))); const c = q.p.clone().addScaledVector(q.n, o.jarak ?? .9); g.translate(c.x, c.y, c.z); void a; hasil.push(jahit(g, m, { satu: q.p.toArray(), nama: 'gesper' })); };
    const mt2 = w => { const m = mt(w, .9); return m; }, mL = mt('#9aa0a3', .35), mG = mt('#3c4043', .5);
    const iT = q => TL.indexOf(q);

    if (K.kantong) {   // kantong rompi penolong: kotak kain membulat di dada dan perut
      const m = mt2(K.kantong), m2 = mt2(new THREE.Color(K.kantong).multiplyScalar(.82)), kotak = (x, y, w, h, t) => {
        const NX = 10, NY = 10, ps = [], id = [], g = new THREE.BufferGeometry(); // bantal: tepi menempel di badan, tengah menonjol
        for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) { const u = i / NX * 2 - 1, v = j / NY * 2 - 1, px = x + u * w / 2, py = y + v * h / 2, tp = Math.pow(1 - Math.pow(Math.abs(u), 6), .5) * Math.pow(1 - Math.pow(Math.abs(v), 6), .5); ps.push(px, py, depan(px, py) + .1 + t * tp); }
        for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const a = i * (NY + 1) + j, b = a + NY + 1; id.push(a, b, a + 1, a + 1, b, b + 1); }
        g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setIndex(id); return g; };
      for (const [x, y, w, h, t] of K.letak || [[-10.4, 98.6, 5.6, 7.6, 1.9], [10.4, 98.6, 5.6, 7.6, 1.9], [-3.9, 98.4, 5.6, 6.6, 1.6], [3.9, 98.4, 5.6, 6.6, 1.6], [12.2, 111.4, 4.4, 7.4, 1.6]]) {
        hasil.push(jahit(kotak(x, y, w, h, t), m, { dekat: 2.6, nama: 'kantong' }));
        hasil.push(jahit(kotak(x, y + h * .32, w + .5, h * .4, t + .45), m2, { dekat: 2.6, nama: 'kantong' }));   // tutup kantong
      }
    }
    if (K.tali) {
      const m = mt2(K.tali);
      for (const s of [-1, 1]) {   // tali bahu: pinggang depan → bahu → pinggang belakang
        const S = [], X = y => s * (7.8 + 2.4 * hl((104 - y) / 16)), pjg = [];
        for (let y = 86; y < 100; y += 1.4) S.push(muka(X(y), y));
        for (let i = 0; i <= 44; i++) { const f = (-34 + 214 * i / 44) * PI / 180, q = busur(g => s * (7.8 + .8 * hl(Math.sin(g))), f, 107); if (q) S.push(q); }
        for (let y = 105; y > 86; y -= 1.4) pjg.push(y); for (const y of pjg) { const h = kena([X(y), y, -80], [0, 0, 1]); if (h) S.push({ p: h.clone(), n: V3(0, 0, -1) }); }
        pita(rata(S, false, 4), 3.4, .55, m, { angkat: K.kantong ? .5 : .15, saring: (x, y) => Math.abs(x) < 14 });
        gesper(muka(s * 8.2, 116.4), 4.2, 3.6, mL, { jarak: 1.2 });
      }
      { const S = []; for (let i = 0; i <= 24; i++) S.push(muka(-9 + 18 * i / 24, 106.6)); pita(rata(S, false, 4), 3, .5, m, { angkat: .75 }); gesper(muka(0, 106.6), 4.6, 4, mL, { jarak: 1.6 }); }
      { const S = [], y0 = 87.5; for (let i = 0; i < 72; i++) { const f = i / 72 * 2 * PI, n = V3(Math.sin(f), 0, Math.cos(f)), h = kena([0, y0, 0], [n.x, 0, n.z]); if (h) S.push({ p: h.clone(), n }); }   // sabuk pinggang
        pita(rata(S, true, 6), 3.6, .55, m, { tutup: true, angkat: .55, saring: (x, y) => y > 78 && y < 98 }); gesper(muka(0, y0), 5, 4.2, mL, { jarak: 1.5 }); }
      if (K.ritsleting !== false) { const S = []; for (let y = 90; y <= 103; y += 1) S.push(muka(0, y)); pita(rata(S, false, 2), 1, .3, mt('#8b8f86', .5), { angkat: .05 }); }
      for (const s of [-1, 1]) {   // lingkar paha miring: naik ke luar
        const y0 = 70, T = B0.filter(i => Math.abs(P[i * 3 + 1] - y0) < 2 && s * P[i * 3] > 1.5), cx = T.reduce((a, i) => a + P[i * 3], 0) / T.length, cz = T.reduce((a, i) => a + P[i * 3 + 2], 0) / T.length, S = [];
        for (let i = 0; i < 60; i++) { const f = i / 60 * 2 * PI, n = V3(Math.sin(f), 0, Math.cos(f)), naik = s * Math.sin(f) * .42, d = [n.x, naik, n.z], l = Math.hypot(...d), h = kena([cx, y0, cz], d.map(q => q / l)); if (h) S.push({ p: h.clone(), n }); }
        // sisi dalam: jangan melewati garis tengah
        for (const q of S) if (s * q.p.x < .9) q.p.x = s * .9;
        pita(rata(S, true, 5), 3.4, .5, m, { tutup: true, angkat: .12, saring: (x, y) => s * x > -.5 && y < 92 });
        const g = S.reduce((a, q) => q.n.z > .8 && s * q.n.x > .2 && s * q.n.x < .5 ? q : a, S[0]); gesper(g, 3.8, 3.4, mL, { jarak: .9 });
      }
    }
    if (K.saku) for (const s of [-1, 1]) { const m = mt2(K.saku), y0 = K.papan && s > 0 ? 0 : 1; if (!y0) continue;   // saku betis di sisi depan-luar
      const y = 36, T = B0.filter(i => Math.abs(P[i * 3 + 1] - y) < 2 && s * P[i * 3] > 1.5); if (!T.length) continue; const cx = T.reduce((a, i) => a + P[i * 3], 0) / T.length, cz = T.reduce((a, i) => a + P[i * 3 + 2], 0) / T.length, NX = 10, NY = 12, ps = [], id = [];
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) { const u = i / NX * 2 - 1, v = j / NY * 2 - 1, f = s * .75 + u * .55, yy = y + v * 6, h = kena([cx, yy, cz], [Math.sin(f), 0, Math.cos(f)]), tp = Math.pow(1 - Math.abs(u) ** 6, .5) * Math.pow(1 - Math.abs(v) ** 6, .5), q = h || V3(cx + 6 * Math.sin(f), yy, cz + 6 * Math.cos(f)); ps.push(q.x + Math.sin(f) * (.1 + 1.3 * tp), q.y, q.z + Math.cos(f) * (.1 + 1.3 * tp)); }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const a = i * (NY + 1) + j, b = a + NY + 1; id.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setIndex(id); hasil.push(jahit(g, m, { dekat: 2.4, nama: 'kantong', saring: (x, yy) => s * x > 0 && yy < 60 })); }

    if (r.masker) {   // selang beralur dari corong masker ke dada kiri; ujung atas ikut kepala, ujung bawah ikut dada
      const m = mt(r.warnaSelang || '#4c5450', .8), xb = 5.4, yb = 107, zb = depan(xb, yb) + 1.6, zA = K.zMasker || 25.2, KV = new THREE.CatmullRomCurve3([V3(0, 131.8, zA - .6), V3(.1, 129.4, zA + 1.2), V3(.9, 124.6, zA + .6), V3(2.6, 118, Math.max(zA - 3.4, depan(2.6, 118) + 3.6)), V3(4.4, 111.6, depan(4.4, 111.6) + 2.6), V3(xb, yb, zb)]), sg = 120, ln = 12, g = new THREE.TubeGeometry(KV, sg, 1, ln), a = g.attributes.position;
      for (let i = 0; i <= sg; i++) { const c = KV.getPointAt(i / sg), q = 1.45 + .22 * Math.sin(i / sg * 2 * PI * 24); for (let j = 0; j <= ln; j++) { const e = i * (ln + 1) + j; a.setXYZ(e, c.x + (a.getX(e) - c.x) * q, c.y + (a.getY(e) - c.y) * q, c.z + (a.getZ(e) - c.z) * q); } }
      const kp = iT('Head'); hasil.push(jahit(g, m, { dekat: 4, nama: 'selang', saring: (x, y) => y > 100, bobot: (q, x, y, z, W) => { const u = hl((y - 110) / 18); for (let b = 0; b < W.length; b++) W[b] *= 1 - u; W[kp] += u; } }));
      gesper({ p: V3(xb, yb, depan(xb, yb)), n: V3(0, 0, 1) }, 4, 4.6, mG, { jarak: 1.1 });
    }
    return hasil;
  };

  // ---------- tokoh ----------
  const wjh = (hidung, o = {}) => ({ hidung, ...o });
  const TERBANG = { atasan: 'kemeja', sabuk: false, kantong: false, ransel: false, raut: 'stern' };
  const J67 = { ...TERBANG, baju: '#6f7555', celana: '#6a7051', kaos: '#d9d4c2', sepatu: '#1f1c1b', tangan: '#8d8a72', topi: 'jet60', warnaTopi: '#ece9e0', pitaTopi: '#e2dfd5', masker: '#5c6a5e', warnaSelang: '#4d574f', perlengkapan: { tali: '#a39a74', kantong: '#5b6247', saku: '#5f6549' } };
  const J95 = { ...TERBANG, baju: '#66705a', celana: '#616b56', kaos: '#4b4f45', sepatu: '#1a1919', tangan: '#6f7763', topi: 'jet90', warnaTopi: '#b4b8b8', masker: '#6d7471', warnaSelang: '#3f4443', perlengkapan: { tali: '#7d8468', kantong: '#4c5546', saku: '#565f4c' } };
  const lepas = { topi: null, masker: null };
  const NELAYAN = { sabuk: false, kantong: false, ransel: false, atasan: 'kemeja', lengan: 'gulung', celanaPendek: true, kausY: 2, nyeker: true, tangan: null };
  const DOKTER = { kulit: '#f3d2ba', rambut: '#4a3222', gaya: 'cepak', atasan: 'kemeja', baju: '#7f8060', celana: '#737556', kaos: '#d9d4c0', kulitnya: '#6b5a38', kanvas: '#8c835c', kantong: false, ransel: false, sepatu: '#5a3f28', tangan: null, kacamata: 'bulat', warnaKacamata: '#3a3436', wajah: { hidung: [1.1, 1.1, 1.35], mata: .92, alis: 1.1 }, kepala: { lebar: 1.01, tinggi: 1.02 }, raut: 'worried', gemuk: .04, skala: .99 };
  const KARGO = { atasan: 'kemeja', baju: '#f1efe8', kaos: '#f1efe8', dasi: '#262b3d', celana: '#2b3040', masuk: true, celanaPanjang: true, kulitnya: '#1d1a1a', kantong: false, ransel: false, sepatu: '#1a1819', tangan: null, headset: '#2b2d31' };
  const TOKOH = {
    penerbangJet67: { ...J67, nama: 'Penerbang jet 1967', kulit: '#f0c5a6', rambut: '#4a3222', gaya: 'cepak', wajah: wjh([1, 1, 1], { mata: .96, alis: 1.2 }), kepala: { rahang: .16 }, skala: 1.01 },
    'penerbangJet67-2': { ...J67, nama: 'Penerbang jet 1967 (2)', kulit: '#f4d3bc', rambut: '#b8862e', gaya: 'cepak', warnaTopi: '#d9d6cb', pitaTopi: '#69704f', wajah: wjh([1, 1, 1], { mata: 1.04, alisWarna: '#a3772a', iris: '#4a7391' }), kepala: { tinggi: 1.03, lebar: .97 }, raut: 'worried', gemuk: -.04, skala: .99 },
    'penerbangJet67-lepas': { ...J67, ...lepas, nama: 'Penerbang jet 1972, tanpa helm', kulit: '#ecc0a0', rambut: '#8d8780', gaya: 'cepak', tangan: null, wajah: wjh([1.25, 1.2, 1.4], { kerut: .8, cukur: .8, alisWarna: '#7d776e', mata: .9 }), kepala: { lebar: 1.02 }, raut: 'worried', gemuk: .04 },
    penerbangJet95: { ...J95, nama: 'Penerbang jet 1995', kulit: '#efc3a2', rambut: '#6b4526', gaya: 'cepak', wajah: wjh([1, 1, 1], { mata: 1, alis: 1.1, iris: '#4d7355' }), kepala: { rahang: .1 }, skala: 1 },
    'penerbangJet95-lepas': { ...J95, ...lepas, nama: 'Penerbang jet 1995, tanpa helm', kulit: '#efc3a2', rambut: '#6b4526', gaya: 'cepak', tangan: null, wajah: wjh([1.1, 1.1, 1.35], { mata: 1, cukur: .7, alis: 1.1, iris: '#4d7355', alisWarna: '#5a3a20' }), kepala: { rahang: .1 }, raut: 'worried', skala: 1 },
    // 073: dua orang berbaju nelayan di sampan (satu Amerika, satu Vietnam)
    'nelayanVietnam-1': { ...NELAYAN, nama: 'Penyamar nelayan Vietnam (1)', kulit: '#edc4a4', rambut: '#5a3a26', gaya: 'acak', baju: '#43454c', kaos: '#43454c', celana: '#34353a', topi: 'caping', warnaTopi: '#cdb27a', wajah: wjh([1, 1.05, 1.3], { mata: .95, cukur: .9, iris: '#4a7391' }), kepala: { rahang: .08, lebar: .97 }, raut: 'stern', gemuk: -.06, skala: .99 },
    'nelayanVietnam-2': { ...NELAYAN, nama: 'Penyamar nelayan Vietnam (2)', kulit: '#dca878', rambut: '#1a1412', gaya: 'cepak', baju: '#5b4a3a', kaos: '#5b4a3a', celana: '#33302c', topi: 'caping', warnaTopi: '#c3a468', wajah: wjh([1.2, .85, .9], { mata: .93, mataY: .9 }), kepala: { tinggi: .97 }, raut: 'stern', gemuk: -.05, skala: .955 },
    // 071: dokter gigi yang jadi dokter bedah lapangan
    dokterLapangan44: { ...DOKTER, nama: 'Dokter lapangan 1944', lengan: 'gulung', topi: null },
    'dokterLapangan44-helm': { ...DOKTER, nama: 'Dokter lapangan 1944, berhelm', topi: 'helm', warnaHelm: '#5b5f3e', raut: 'stern' },
    // 075: tiga awak pesawat kargo
    'awakKargo03-1': { ...KARGO, nama: 'Kapten kargo 2003', kulit: '#f0c8ac', rambut: '#4a3222', gaya: 'rapi', wajah: wjh([1.05, 1.1, 1.35], { mata: .96, alis: 1.2, cukur: .5, iris: '#4d7355' }), kepala: { rahang: .14 }, raut: 'stern', gemuk: .02, skala: 1.01 },
    'awakKargo03-2': { ...KARGO, nama: 'Kopilot kargo 2003', kulit: '#f4d3bc', rambut: '#b8862e', gaya: 'cepak', lengan: 'gulung', wajah: wjh([.95, 1, 1.25], { mata: 1.03, alisWarna: '#a3772a', iris: '#4a7f96' }), kepala: { tinggi: 1.04, lebar: .96 }, raut: 'worried', gemuk: -.05, skala: 1.03 },
    'awakKargo03-3': { ...KARGO, nama: 'Juru mesin kargo 2003', kulit: '#edc4a4', rambut: '#8d8780', gaya: 'pinggir', baju: '#dfe4e6', dasi: null, wajah: wjh([1.35, 1.2, 1.4], { mata: .9, kerut: .8, alisWarna: '#7d776e' }), kepala: { lebar: 1.05, rahang: .12 }, kumis: '#8d8780', bentukKumis: 'sikat', raut: 'worried', gemuk: .12, skala: .98 },
  };
  for (const k in TOKOH) if (RG.RESEP[k]) throw new Error('orang-cerita: nama sudah dipakai: ' + k);
  Object.assign(RG.RESEP, TOKOH);

  // ---------- pasukan baru: orangnya diracik mesin pasukan, jadi tidak ada yang kembar ----------
  const PP = root.YTPasukanPerang, JAKET = { bawah: 60, atas: 96, lebar: .07, belah: .8, tebal: 1 }, LORENG = { pola: 'kamuflase', warnaPola: '#5b6846', warnaPola2: '#7a6446' };
  const PASUKAN = {
    penerjunJerman44: { nama: 'Penerjun Jerman', zaman: '1944', asal: 'eropa', kumis: 0, janggut: 0, senjata: [['senapan'], ['karabin'], ['senapan']], seragam: { atasan: 'kemeja', baju: '#9a966e', celana: '#666d70', kaos: '#59615c', kulitnya: '#26201d', kanvas: '#7a7458', kantong: false, tangan: '#2a2624', sepatu: '#1f1b1b', topi: 'penerjun', warnaTopi: '#69715c' },
      ubah: [{ ...LORENG, rok: { ...JAKET, ...LORENG, ulang: 18 } }, { baju: '#78826a', rok: JAKET, warnaTopi: '#5f675a' }, { ...LORENG, warnaTopi: '#7a7a5e', rok: { ...JAKET, ...LORENG, ulang: 18 } }], tugas: { 0: ['pemimpin', { ransel: false }], 5: ['medis', { ransel: false }], 8: ['pengintai'] } },
    perdamaian61: { nama: 'Penjaga perdamaian', zaman: '1961', asal: 'eropa', kumis: 2, janggut: 0, senjata: [['senapan'], ['karabin'], ['senapan']], seragam: { atasan: 'kemeja', baju: '#c4ab7a', celana: '#b89e6c', kaos: '#d9cda8', kulitnya: '#6b5236', kanvas: '#a8925f', kantong: true, ransel: false, tangan: null, sepatu: '#2c2320', topi: 'baret', warnaTopi: '#86b4d6' },
      ubah: [{}, { lengan: 'gulung', topi: 'helm', warnaHelm: '#8db8d6' }, { lengan: 'gulung' }, { topi: 'helm', warnaHelm: '#8db8d6' }, { lengan: 'pendek', celanaPendek: true, kausKaki: '#b8a678', solSepatu: '#1a1615' }], tugas: { 0: ['pemimpin'], 3: ['radio', { ransel: true }], 6: ['medis', { ransel: false }] } },
    pelaut88: { nama: 'Pelaut Amerika', zaman: '1988', asal: 'campur', kumis: 2, janggut: 0, senjata: [], seragam: { atasan: 'kemeja', baju: '#8ea6bf', celana: '#2f3c55', kaos: '#eceae2', masuk: true, celanaPanjang: true, kulitnya: '#1f1d1f', kantong: false, ransel: false, tangan: null, sepatu: '#1a1819', topi: 'pelindung', warnaTopi: '#26324c' },
      ubah: [{}, { lengan: 'gulung' }, { topi: 'helm', warnaHelm: '#8a9196' }, { topi: '', lengan: 'gulung' }, { topi: 'helm', warnaHelm: '#8a9196', lengan: 'gulung' }], tugas: { 7: ['radio', { ransel: false }] } },
  };
  for (const k in PASUKAN) { if (PP.PASUKAN[k]) throw new Error('orang-cerita: pasukan sudah ada: ' + k); PP.PASUKAN[k] = PASUKAN[k]; PP.rekrut(k, PP.ISI); }
  root.YTOrangCerita = { TOKOH, TOPI, PASUKAN };
})(typeof window !== 'undefined' ? window : globalThis);
