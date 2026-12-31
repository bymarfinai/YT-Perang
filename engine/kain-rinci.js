/* YT-Perang · kain dan kilap untuk tokoh ber-rig Tripo (paket 1 upgrade karakter, 30 Des 2026). PILIHAN yang harus dinyalakan, bawaan mati:
     "kainRinci": true   di pangkal motion/episodes/<EP>/tentara.json (atau di satu orang)
   Kenapa dihitung sendiri: tekstur lipatan bawaan Tripo hampir rata dan kilapnya ditimpa satu nilai saat seragam dicat ulang (engine/ragam-tripo.js), jadi membawanya saja tidak kelihatan.
   Isi: peta lipatan (tangent space, hijau ke atas seperti glTF) dari letak sendi di pose istirahat + kelim dan kantong yang tergambar di tekstur warna, dan peta kilap per bahan.
   Anyaman kain tidak di sini: dihitung shader di motion/kit/tentara.js, tanpa menambah ukuran berkas.
   Dipanggil tools/tripo/panggang-tokoh.cjs; warna, bentuk, dan gerak tokoh tidak disentuh.
     const K = YTKainRinci.hitung(R)  → { nor, kas }  (kanvas D × D)     YTKainRinci.kasarPolos(material, resep) → kasar 0..1 untuk topi, rambut, kancing */
(function (root) {
  const jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), hl = x => { x = jepit(x); return x * x * (3 - 2 * x); };
  //            -    kulit rambut kain sepatu kanvas samak logam helm
  const KASAR = [.92, .70, .74, .93, .42, .90, .48, .36, .62];
  const acak = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); h = Math.imul(h ^ h >>> 13, 1103515245); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const derau = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = hl(x - i), b = hl(y - j), c = hl(z - k), l = (p, q, t) => p + (q - p) * t, f = (dj, dk) => l(acak(i, j + dj, k + dk), acak(i + 1, j + dj, k + dk), a); return l(l(f(0, 0), f(1, 0), b), l(f(0, 1), f(1, 1), b), c) * 2 - 1; };
  const kurang = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], titik = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], pj = a => Math.hypot(...a), satu = a => { const l = pj(a) || 1; return a.map(x => x / l); };
  const bel = (x, s) => Math.exp(-(x * x) / (s * s));
  /* satu alur lipatan: punggungnya membulat, lembahnya sempit; fase dibelokkan derau supaya tidak seperti cincin pegas */
  const alur = f => 1 - Math.pow(Math.abs(Math.sin(Math.PI * f)), .8);

  function hitung(R) {
    const sm = R.sm, B = sm.userData.bahan; if (!B) throw new Error('kain-rinci: tokoh ini tidak lewat ragam-tripo'); const { D, bag, bhn, letak, lengan, bahu, kaki } = B, N = D * D, H = new Float32Array(N);
    // terang tekstur warna yang benar-benar terlihat → kelim, tepi kantong, lipatan yang tergambar
    const kb = (im, n) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); if (im) x.drawImage(im, 0, 0, n, n); return x; }, W = kb(sm.material.map.image, D).getImageData(0, 0, D, D).data, T = new Float32Array(N), Tb = new Float32Array(N);
    for (let i = 0; i < N; i++) T[i] = (.3 * W[i * 4] + .59 * W[i * 4 + 1] + .11 * W[i * 4 + 2]) / 255;
    { const r = 5; for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const o = y * D + x; if (!bag[o]) continue; let s = 0, n = 0; for (let d = -r; d <= r; d++) for (const q of [x + d >= 0 && x + d < D ? o + d : -1, y + d >= 0 && y + d < D ? o + d * D : -1]) if (q >= 0 && bag[q] === bag[o] && bhn[q] === bhn[o]) { s += T[q]; n++; } Tb[o] = n ? s / n : T[o]; } }
    // sumbu tiap ruas
    const L = {}, K = {}; for (const s of [1, -1]) { const { A, E, W: P } = bahu[s]; L[s] = { A, E, P, u1: satu(kurang(E, A)), u2: satu(kurang(P, E)), l1: pj(kurang(E, A)), l2: pj(kurang(P, E)) }; K[s] = kaki[s]; }
    const lipat = (x, y, z, b, arm) => { const p = [x, y, z], s = x > 0 ? 1 : -1, w1 = derau(x * .13, y * .13, z * .13), w2 = derau(x * .31 + 9, y * .31, z * .31 + 4), tebal = .55 + .45 * derau(x * .09 + 3, y * .16, z * .09 + 7);
      let h = .16 * w1 + .07 * w2;   // kain tidak pernah rata sempurna
      const tambah = (f, w, a) => { if (w > .01) h += 1.9 * a * w * tebal * alur(f + .75 * w1 + .28 * w2); };
      if (arm > .4) { const q = L[s], a = titik(kurang(p, q.E), q.u1), e = titik(kurang(p, q.E), q.u2), t = a < 0 ? a : Math.max(0, e), poros = satu(q.u1), samping = titik(kurang(p, q.E), [0, .3, 1]);
        tambah((t + .35 * samping) / 3.3, bel(t, 7.5), .42);                                   // siku
        tambah((t + q.l1 + .5 * samping) / 3.8, bel(t + q.l1 - 4, 6.5), .38);                  // ketiak
        tambah((t - q.l2) / 2.5, bel(t - q.l2 + 5.5, 4.5), .30); }                             // kain menumpuk di ujung lengan
      else if (b === 2) { const [a, l, f] = K[s], dx = x - l[0], dz = z - l[2];
        tambah((y - l[1] + .32 * dz) / 3.6, bel(y - l[1], 8), .46);                            // lutut
        tambah((y - a[1] + .62 * Math.abs(x) - .2 * dz) / 4.2, bel(y - a[1] + 5, 7), .40);     // pangkal paha
        tambah((y + .2 * dx) / 3.0, bel(y - 25, 6), .42); }                                    // di atas sepatu
      else if (b === 1) { const ax = Math.abs(x), dada = (f, w, a) => { if (w > .01) h += 1.9 * a * w * tebal * alur(f + .30 * w1 + .08 * w2); };   // badan: lipatan panjang dan tenang, tidak melingkar
        dada((y + .55 * ax + .2 * z) / 4.6, bel(y - 99, 6), .30);                              // kain tertarik di atas sabuk
        dada((y - .95 * ax) / 5.2, bel(ax - 15, 7) * bel(y - 113, 9), .26); }                  // tarikan miring dari ketiak ke dada
      return h; };
    const KAIN = { 3: 1, 5: .22, 6: .12 };
    for (let o = 0; o < N; o++) { if (!bag[o]) continue; const k = bhn[o], x = letak[o * 3], y = letak[o * 3 + 1], z = letak[o * 3 + 2]; let h = 0;
      if (k === 3 || k === 5) h = lipat(x, y, z, bag[o], lengan[o]) * KAIN[k];
      else if (k === 4 || k === 6) h = .035 * derau(x * .9, y * .9, z * .9) + (k === 4 ? .10 * bel(y - 11, 4) * alur(y / 2.1 + .5 * derau(x * .3, y * .3, z * .3)) : 0);   // sepatu tertekuk di punggung kaki
      if (k !== 1 && k !== 2) h += jepit((T[o] - Tb[o]) * 1.5, -.12, .12); H[o] = h; }
    // kemiringan → arah permukaan. Tetangga hanya dihitung kalau satu bagian dan memang bersebelahan di badan
    const NO = kb(null, D), nd = NO.createImageData(D, D), KS = kb(null, D), kd = KS.createImageData(D, D), beda = (o, a, b) => { const sah = q => q >= 0 && q < N && bag[q] === bag[o] && (bhn[q] === 1) === (bhn[o] === 1); if (!sah(a)) a = o; if (!sah(b)) b = o; if (a === b) return 0; const d = Math.hypot(letak[a * 3] - letak[b * 3], letak[a * 3 + 1] - letak[b * 3 + 1], letak[a * 3 + 2] - letak[b * 3 + 2]); return d < .02 || d > 1.6 ? 0 : jepit((H[b] - H[a]) / d, -1.1, 1.1); };
    for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const o = y * D + x, i = o * 4; nd.data[i + 3] = kd.data[i + 3] = 255; let u = 0, v = 0, k = bhn[o] || 3; if (bag[o] && k !== 1 && k !== 2) { u = beda(o, x ? o - 1 : o, x < D - 1 ? o + 1 : o); v = beda(o, o - D, o + D); }
      const l = 1 / Math.hypot(u, v, 1); nd.data[i] = (-u * l * .5 + .5) * 255; nd.data[i + 1] = (v * l * .5 + .5) * 255; nd.data[i + 2] = (l * .5 + .5) * 255;
      let q = KASAR[k]; if (bag[o] && (k === 4 || k === 6 || k === 8)) q += .13 * derau(letak[o * 3] * .35, letak[o * 3 + 1] * .35, letak[o * 3 + 2] * .35);   // aus dan berdebu tidak merata
      kd.data[i] = kd.data[i + 1] = kd.data[i + 2] = jepit(q, .2, 1) * 255; }
    NO.putImageData(nd, 0, 0); KS.putImageData(kd, 0, 0); return { nor: NO.canvas, kas: KS.canvas };
  }
  /* bagian tanpa tekstur (topi, rambut, telinga, hidung, kancing, kacamata). ≥ .85 = kain, dianyam oleh shader */
  function kasarPolos(m, r, THREE) {
    const w = m.color.getHexString(), sama = h => h && new THREE.Color(h).getHexString() === w, ks = m.roughness === undefined ? .9 : m.roughness;
    if (m.emissive && m.emissive.getHex() || r.kulit && new THREE.Color(r.kulit).multiplyScalar(.72).getHexString() === w) return KASAR[1];
    if (sama(r.rambut) || sama(r.kumis) || r.janggut && sama(r.janggut.warna) || ks === .82) return KASAR[2];
    if (r.topi === 'penerbang' && sama(r.warnaTopi)) return .56;   // topi terbang dari kulit samak, bukan kain
    return ks <= .55 ? ks : ks <= .72 ? KASAR[8] : ks <= .8 ? .52 : .93;
  }
  root.YTKainRinci = { hitung, kasarPolos, KASAR };
})(typeof window !== 'undefined' ? window : globalThis);
