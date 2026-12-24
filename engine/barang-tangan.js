/* YT-Perang · barang di tangan tokoh ber-rig Tripo: bentuk barang dari assets/forma/genggam-*.glb (generator tools/forma/kit-genggam.mjs),
   letak, genggaman jari, dan sikap lengan dari berkas ini. Muat sesudah three.js, three-gltf, dan gerak-lapis.js.
     const BT = YTBarangTangan, glb = {}; for (const n of BT.berkas(id)) glb[n] = (await loader.parseAsync(...)).scene;
     const P = BT.pasang(THREE, R, glb, id);           // id tokoh stok (daftar MILIK) atau [{ barang, sikap, tangan }]
     tiap frame, SESUDAH klip & lapisan kaki, SEBELUM GL.tabrak: P.terap(t);  lalu GL.tabrak(R, { sisi: P.bebas })
     P.tampil(false) menyimpan barang (mis. saat push-up); P.lepas() melepasnya dan membuka jari lagi.
   Barang laras (jenis 'laras') bisa juga dipakai gerak bersenjata: R.senapan = P.ukuran, isi pembungkus senapan = P.laras().
   Koordinat barang (engine): +y = searah gagang ke sisi ibu jari, +z = depan barang, titik 0 = genggaman. Satuan meter pada tokoh 1,75 m. */
(function (root) {
  const DEG = Math.PI / 180, jepit = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---------- barang ----------
     tebal: jari-jari gagang (m) → seberapa rapat jari menekuk · sikap: cara memegang bawaan (lihat SIKAP)
     titik: titik barang yang masuk genggaman kalau bukan 0 · panjang ke bawah/atas dipakai supaya ujungnya tidak masuk tanah */
  const BARANG = {
    'senapan-lontak': { nama: 'Senapan lontak', jenis: 'laras', ukuran: { popor: .30, depan: .24, depanBawah: .03, tuas: [.056, .02, .056], moncong: 1.03 } },
    'karabin': { nama: 'Senapan pendek', jenis: 'laras', ukuran: { popor: .26, depan: .2, depanBawah: .0, tuas: [.05, .02, .08], moncong: .45 } },
    'senapan': { nama: 'Senapan', jenis: 'laras', luar: 'assets/tokoh/senapan-tripo.glb' },
    'pedang-pelaut': { nama: 'Pedang pelaut', sikap: 'jinjing', tebal: .018, bawah: 28 },
    'keris': { nama: 'Keris', sikap: 'tegak', tebal: .018 },
    'tambang': { nama: 'Gulungan tambang', sikap: 'gantung', tebal: .03 },
    'teropong-panjang': { nama: 'Teropong panjang', sikap: 'mata', tebal: .024 },
    'teropong-dua': { nama: 'Teropong', sikap: 'mata', tebal: .04 },
    'peta-terbuka': { nama: 'Peta terbuka', sikap: 'baca', tebal: .018 },
    'peta-gulung': { nama: 'Gulungan peta', sikap: 'jinjing', tebal: .026 },
    'kantong-koin': { nama: 'Kantong koin', sikap: 'tegak', tebal: .022 },
    'buku-terbuka': { nama: 'Buku catatan', sikap: 'topang', tebal: .02 },
    'buku-tutup': { nama: 'Buku', sikap: 'kepit', tebal: .025 },
    'pena-bulu': { nama: 'Pena bulu', sikap: 'tulis', tebal: .008 },
    'tongkat-raja': { nama: 'Tongkat kerajaan', sikap: 'tegak', tebal: .02 },
    'keranjang-pala': { nama: 'Keranjang pala', sikap: 'gantung', tebal: .0125 },
    'tampah-pala': { nama: 'Tampah pala', sikap: 'nampan', tebal: .02 },
    'tongkat-tua': { nama: 'Tongkat kayu', sikap: 'tumpu', tebal: .02, kaki: 1.035 },
    'bambu-runcing': { nama: 'Bambu runcing', sikap: 'tumpu', tebal: .018, kaki: 1.045 },
    'tombak': { nama: 'Tombak', sikap: 'tumpu', tebal: .0165, kaki: 1.055 },
    'tongkat-jalan': { nama: 'Tongkat jalan', sikap: 'tumpu', tebal: .0165, kaki: .765, datar: true },
    'kunci-inggris': { nama: 'Kunci inggris', sikap: 'jinjing', tebal: .018 },
    'radio-genggam': { nama: 'Radio genggam', sikap: 'telinga', tebal: .02 },
    'papan-jepit': { nama: 'Papan jepit', sikap: 'topang', tebal: .02 },
    'kamera': { nama: 'Kamera', sikap: 'mata', tebal: .03 },
    'bor-gigi': { nama: 'Bor gigi', sikap: 'tegak', tebal: .016 },
    'kaca-mulut': { nama: 'Kaca mulut', sikap: 'tegak', tebal: .0115 },
    'bendera-polos': { nama: 'Bendera polos', sikap: 'tumpu', tebal: .0145, kaki: 1.052 },
    'layangan': { nama: 'Layang-layang', sikap: 'acung', tebal: .01, titik: [0, -.205, .006] },
    'bola': { nama: 'Bola', sikap: 'peluk', lebar: .108 },
    'boneka': { nama: 'Boneka beruang', sikap: 'peluk', lebar: .05 },
    'lolipop': { nama: 'Permen lolipop', sikap: 'tegak', tebal: .008 },
    'tas-belanja': { nama: 'Tas belanja', sikap: 'gantung', tebal: .016 },
    'tongkat-komando': { nama: 'Tongkat komando', sikap: 'jinjing', tebal: .0135 },
    'cangkul': { nama: 'Cangkul', sikap: 'panggul', tebal: .017 },
    'ikat-padi': { nama: 'Seikat padi', sikap: 'tegak', tebal: .022 },
    'palu': { nama: 'Palu', sikap: 'jinjing', tebal: .0165 },
    'pancing': { nama: 'Pancing', sikap: 'panggul', tebal: .0185, titik: [0, -.05, 0] },
    'kuas-lukis': { nama: 'Kuas', sikap: 'tulis', tebal: .0125 },
    'palet': { nama: 'Palet cat', sikap: 'nampan', satu: true, tebal: .02 },
    'cangkir': { nama: 'Cangkir', sikap: 'tegak', tebal: .0105 },
    'tas-kerja': { nama: 'Tas kerja', sikap: 'gantung', tebal: .0135 },
    'tas-tangan': { nama: 'Tas tangan', sikap: 'gantung', tebal: .0095 },
    'ember': { nama: 'Ember', sikap: 'gantung', tebal: .0145 },
    'lentera': { nama: 'Lentera', sikap: 'gantung', tebal: .011 },
    'jeriken': { nama: 'Jeriken', sikap: 'gantung', tebal: .0125 }
  };

  /* ---------- siapa memegang apa ---------- (yang pertama = bawaan; tiap isi: [kanan] atau [kanan, kiri]) */
  const MILIK = {
    pelautVoc: [['pedang-pelaut']], 'pelautVoc-2': [['tambang']], 'pelautVoc-3': [['ember']], 'pelautVoc-4': [['lentera']],
    saudagar: [['kantong-koin']], 'saudagar-2': [['pena-bulu', 'buku-terbuka']], raja: [['tongkat-raja']],
    nakhoda: [['teropong-panjang'], ['peta-terbuka'], ['peta-gulung']], milisi: [['senapan-lontak']], 'milisi-2': [['senapan-lontak']],
    wargaBanda: [['keranjang-pala']], 'wargaBanda-2': [['tongkat-tua']], 'wargaBanda-3': [['tampah-pala']], 'wargaBanda-4': [['keranjang-pala']],
    awakTank: [['kunci-inggris']], 'awakTank-2': [['jeriken']], 'awakTank-3': [['palu']], 'awakTank-4': [['teropong-dua']],
    belanda49: [['senapan']], 'belanda49-2': [['senapan']], 'belanda49-3': [['senapan']], 'belanda49-4': [['senapan']], 'belanda49-5': [['radio-genggam']], 'belanda49-6': [['tongkat-komando'], ['teropong-dua']], 'belanda49-7': [['senapan']], 'belanda49-8': [['senapan']],
    australia: [['senapan']], 'australia-2': [['senapan']], 'australia-3': [['senapan']], 'australia-4': [['cangkir']],
    penjaga: [['senapan']], 'penjaga-2': [['lentera']], 'penjaga-3': [['senapan']], 'penjaga-4': [['papan-jepit']],
    vietnam: [['senapan']], 'vietnam-2': [['senapan']], 'vietnam-3': [['keranjang-pala']], 'vietnam-4': [['peta-terbuka'], ['teropong-dua']],
    pelautIndonesia: [['teropong-dua']], 'pelautIndonesia-2': [['kunci-inggris']], 'pelautIndonesia-3': [['tambang']], 'pelautIndonesia-4': [['peta-gulung'], ['teropong-dua']],
    pelautAsing: [['teropong-dua']], 'pelautAsing-2': [['tambang']], 'pelautAsing-3': [['cangkir']], 'pelautAsing-4': [['ember']],
    pasukanKhusus: [['karabin']], 'pasukanKhusus-2': [['karabin']], 'pasukanKhusus-3': [['karabin']], 'pasukanKhusus-4': [['karabin']],
    teknisi: [['cangkir'], ['papan-jepit']], 'teknisi-2': [['papan-jepit']], fotografer: [['kamera']], 'fotografer-2': [['kamera']],
    dokterGigi: [['bor-gigi', 'kaca-mulut']], astronot: [['bendera-polos']],
    anak: [['bola']], 'anak-2': [['boneka']], 'anak-3': [['layangan']], 'anak-4': [['lolipop']], nenek: [['tongkat-jalan']], 'nenek-2': [['tas-belanja']],
    pejabat: [['tas-kerja']], perwira: [['tongkat-komando']], soviet: [['papan-jepit']], laksamana: [['teropong-dua']], petani: [['cangkul']], capingan: [['ikat-padi']],
    insinyur: [['peta-gulung']], profesor: [['buku-tutup']], buruh: [['palu']], nelayan: [['pancing']], wartawan: [['kamera']], penerbang: [['peta-terbuka']],
    sultan: [['keris']], seniman: [['kuas-lukis', 'palet']], bapak: [['cangkir']], turis: [['kamera']], pejuangwati: [['senapan']], penyandi: [['pena-bulu', 'buku-terbuka']],
    mekanik: [['kunci-inggris']], nona: [['tas-tangan']]
  };
  // gerak yang badannya rebah, terbalik, atau kedua tangannya terpakai: barang disimpan dulu
  const SIMPAN = /press-up|crunch|flip|swim|dive|fall|climb|jump_down|defeat|football|volleyball|baseball|basketball|dribble|golf|surf|warm_up|jump_rope|clap|hug|heart|shovel|dig|chop|lift_heavy|play_|cast_|dance|sob|cheer|victory|box_|kick|scared|afraid|frightened|freaky|make_a_call|wave|greet|fold_arms|scratch|complain|angry|frustrated|cry|sing|laugh|slash|shoot|fire|hit_|hurt|flee/;

  const daftar = (id, ke = 0) => { const m = typeof id === 'string' ? (MILIK[id] || [])[ke] : id; return (m || []).map((x, i) => typeof x === 'string' ? { barang: x, tangan: i ? 'Left' : 'Right' } : { tangan: i ? 'Left' : 'Right', ...x }); };
  // pose membungkuk rapat: barang besar tidak muat di antara lutut dan dada, jadi ikut disimpan; barang satu tangan yang kecil tetap dipegang
  const RAPAT = /(^|:)(sit|depressed)/, RAPAT_LARAS = /(^|:)(sit|depressed|bow|swagger)/, BESAR = /mata|baca|nampan|peluk|tumpu|panggul/;
  const cocok = (klip, id, ke) => !SIMPAN.test(klip) && !(id && daftar(id, ke).some(x => { const b = BARANG[x.barang]; return b.jenis === 'laras' ? !/^⚔/.test(klip) && RAPAT_LARAS.test(klip) : RAPAT.test(klip) && BESAR.test(x.sikap || b.sikap); }));
  const berkas = (id, ke) => daftar(id, ke).map(x => x.barang);
  const jalur = n => BARANG[n].luar || 'assets/forma/genggam-' + n + '.glb';

  function pasang(THREE, R, glb, id, ke) {
    const GL = root.YTGerakLapis, { A, B, k, model } = R, m = x => x / k, V = (x, y, z) => new THREE.Vector3(x, y, z), grup = new THREE.Group();
    (model.parent || model).add(grup);
    const isi = daftar(id, ke).map(x => ({ ...BARANG[x.barang], ...x })), O = [];
    for (const it of isi) { const g = new THREE.Group(), a = glb[it.barang].clone(true);
      a.traverse(o => { if (!o.isMesh) return; o.frustumCulled = false; o.material = [o.material].flat().map(q => { const w = q.clone(); if (!it.luar) w.metalness = Math.min(.15, w.metalness || 0); w.side = THREE.DoubleSide; return w; }); if (o.material.length === 1) o.material = o.material[0]; });
      if (it.titik) a.position.set(...it.titik.map(v => -v)); g.add(a); g.scale.setScalar(1 / k); g.userData.barang = it.barang; grup.add(g); O.push(g); it.g = g; it.kotak = new THREE.Box3().setFromObject(a); }

    /* ---- jari: tekukan dihitung sekali dari pose istirahat, dipasang mutlak supaya tidak menumpuk ---- */
    const RUAS = ['Index', 'Middle', 'Ring', 'Pinky'], jari = {};
    function kepal(s, sudut, jempol) {   // sudut: [ruas1, ruas2, ruas3] derajat; → { tulang: quaternion lokal }
      const kunci = s + sudut + jempol; if (jari[kunci]) return jari[kunci];
      const simpan = {}; for (const n in R.rest) if (B[n]) simpan[n] = B[n].quaternion.clone(); for (const n in R.rest) if (B[n]) B[n].quaternion.copy(R.rest[n].l); model.updateMatrixWorld(true);
      const { f, n, a } = rangkaTangan(s), out = {}, sb = f.clone().cross(n).normalize();   // putar f → n
      for (const j of RUAS) sudut.forEach((d, i) => { const b = B[s + 'Hand' + j + (i + 1)]; if (b && b.isBone) { A.putarSumbu(b, sb, d * DEG); out[b.name] = [b, b.quaternion.clone()]; } });
      const [ja, ...js] = jempol; if (B[s + 'HandThumb1'] && B[s + 'HandThumb1'].isBone) A.putarSumbu(B[s + 'HandThumb1'], a, ja * DEG * (s === 'Right' ? 1 : -1));
      js.forEach((d, i) => { const b = B[s + 'HandThumb' + (i + 1)]; if (b && b.isBone) { A.putarSumbu(b, sb, d * DEG); out[b.name] = [b, b.quaternion.clone()]; } });
      for (const nn in simpan) B[nn].quaternion.copy(simpan[nn]); model.updateMatrixWorld(true);
      return jari[kunci] = out;
    }
    const pakaiJari = o => { for (const n in o) o[n][0].quaternion.copy(o[n][1]); };
    // kerangka tangan kini: f = arah jari, n = keluar dari telapak, a = ke sisi ibu jari (searah gagang)
    function rangkaTangan(s) { const h = A.P(B[s + 'Hand']), f = A.P(B[s + 'HandMiddle1']).sub(h).normalize(), n = GL.normalTelapak(R, s), a = V(0, 0, 0).crossVectors(f, n).multiplyScalar(s === 'Right' ? 1 : -1).normalize(); return { h, f, n, a }; }
    const alas = (x, y, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    const G = it => ({ f: it.gf ?? .103, n: it.gn ?? .043 + Math.max(0, (it.tebal || .02) - .02) * 1.5 });   // tengah genggaman dari pergelangan: gagang kecil terbungkus kepalan, yang besar menempel telapak
    /* tangan ke genggaman: titik = pusat genggaman (dunia), a = arah gagang (ibu jari), f = arah jari */
    function taruhTangan(s, it, titik, f, a, siku) {
      const F1 = f.clone().normalize(), a1 = a.clone().addScaledVector(F1, -a.dot(F1)).normalize(), n1 = V(0, 0, 0).crossVectors(a1, F1).multiplyScalar(s === 'Right' ? 1 : -1), g = G(it);
      const w = titik.clone().addScaledVector(F1, -m(g.f)).addScaledVector(n1, -m(g.n));
      GL.ik(R, s, w, siku); const c = rangkaTangan(s);
      A.putarW(B[s + 'Hand'], alas(F1, n1, V(0, 0, 0).crossVectors(F1, n1)).multiply(alas(c.f, c.n, V(0, 0, 0).crossVectors(c.f, c.n)).invert()));
      return A.P(B[s + 'Hand']).distanceTo(w);
    }
    const pusat = (s, it) => { const c = rangkaTangan(s), g = G(it); return { ...c, p: c.h.clone().addScaledVector(c.f, m(g.f)).addScaledVector(c.n, m(g.n)) }; };
    function letak(it, p, y, z) {   // barang: titik 0 di p, +y = y, +z sedekat mungkin ke z (dunia)
      const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), q = alas(V(0, 0, 0).crossVectors(Y, Z), Y, Z), g = it.g;
      g.quaternion.copy(q); g.position.copy(p); if (g.parent) { g.parent.updateMatrixWorld(true); g.quaternion.premultiply(A.wq(g.parent).invert()); g.parent.worldToLocal(g.position); } g.updateMatrixWorld(true); }

    /* ---- badan: jarak muka badan & kain dari sumbu dada, sekali ukur ---- */
    const depanBadan = Math.max(...R.torso.pita.slice(2).map(b => b.zf)) - (R.rest[GL.nm(R.dada.name)].pw.z - R.torso.z0), sampingBadan = Math.max(...R.torso.pita.slice(0, 5).map(b => b.a));
    const tanah = () => R.lantaiDunia || 0;

    /* ---- bentuk badan untuk mendorong barang keluar: per tulang, jarak kulit/kain dari sumbunya (10 pita × 16 arah), diukur sekali dari mesh istirahat ---- */
    const NP = 10, NS = 16, badan = (() => { const simpan = {}, out = [], sm = R.sm, g = sm.geometry.attributes, nb = sm.skeleton.bones.map(b => GL.nm(b.name)), titik = {}, v = V(0, 0, 0);
      for (const n in R.rest) if (B[n]) { simpan[n] = [B[n].quaternion.clone(), B[n].position.clone()]; B[n].quaternion.copy(R.rest[n].l); } model.updateMatrixWorld(true); sm.skeleton.update();
      for (let i = 0; i < g.position.count; i++) { let w = 0, j = 0; for (let c = 0; c < 4; c++) if (g.skinWeight.getComponent(i, c) > w) { w = g.skinWeight.getComponent(i, c); j = g.skinIndex.getComponent(i, c); } const n = nb[j]; if (!/^(Hips|Spine\d*|Neck|Head|(Left|Right)(UpLeg|Leg|Foot|ToeBase))$/.test(n)) continue; sm.getVertexPosition(i, v); (titik[n] = titik[n] || []).push(v.clone().applyMatrix4(sm.matrixWorld)); }
      for (const n in titik) { const P = titik[n]; if (P.length < 12) continue; const kaki = /UpLeg|Leg$/.test(n), tp = /Foot|Toe/.test(n), o = kaki ? A.P(B[n]) : P.reduce((a, p) => a.add(p), V(0, 0, 0)).multiplyScalar(1 / P.length), anak = n.replace('UpLeg', '#').replace('Leg', 'Foot').replace('#', 'Leg'), y = kaki ? A.P(B[anak]).sub(o).normalize() : tp ? V(0, 0, 1) : V(0, 1, 0), x = V(1, 0, 0).addScaledVector(y, -y.x).normalize(), z = V(0, 0, 0).crossVectors(x, y);
        let lo = 1e9, hi = -1e9; const U = P.map(p => { const d = p.clone().sub(o), h = d.dot(y); lo = Math.min(lo, h); hi = Math.max(hi, h); return [h, Math.atan2(d.dot(z), d.dot(x)), Math.hypot(d.dot(z), d.dot(x))]; }), J = Array.from({ length: NP }, () => new Float64Array(NS));
        for (const [h, a, r] of U) { const i = Math.min(NP - 1, Math.floor((h - lo) / (hi - lo || 1) * NP)), q = (Math.round(a / (2 * Math.PI) * NS) + NS) % NS; J[i][q] = Math.max(J[i][q], r); }
        for (let i = 0; i < NP; i++) { const ada = J[i].some(r => r); if (!ada) { if (i) J[i].set(J[i - 1]); continue; } for (let q = 0; q < NS; q++) if (!J[i][q]) { let a = 1, b = 1; while (!J[i][(q - a + NS) % NS] && a < NS) a++; while (!J[i][(q + b) % NS] && b < NS) b++; J[i][q] = -(J[i][(q - a + NS) % NS] * b + J[i][(q + b) % NS] * a) / (a + b); } J[i] = J[i].map(Math.abs); }
        out.push({ n, b: B[n], keRest: B[n].matrixWorld.clone(), o, x, y, z, lo, hi, J }); }
      for (const n in simpan) { B[n].quaternion.copy(simpan[n][0]); B[n].position.copy(simpan[n][1]); } model.updateMatrixWorld(true); return out; })();
    // titik contoh di permukaan barang, di ruang barang itu sendiri
    for (const t of badan) t.sela = m(/Leg|Head/.test(t.n) ? .032 : .008);   // paha & kepala dilonggarkan: kulitnya melebar waktu menekuk
    for (const it of isi) { it.contoh = []; if (it.jenis === 'laras') continue; it.g.updateMatrixWorld(true); const inv = it.g.matrixWorld.clone().invert(), L = []; it.g.traverse(o => { if (o.isMesh) L.push(o); }); const v = V(0, 0, 0); for (const o of L) { const p = o.geometry.attributes.position, st = Math.max(1, Math.ceil(p.count / Math.max(14, 90 / L.length))); for (let i = 0; i < p.count; i += st) it.contoh.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv).clone()); } }
    /* seberapa dalam barang (dan lengan pemegangnya) masuk badan, serta arah keluarnya */
    const mat = new THREE.Matrix4();
    function kena(it, sisi) { const TT = badan.map(t => ({ t, ke: mat.clone().copy(t.keRest).multiply(mat.copy(t.b.matrixWorld).invert()) })), out = { d: 0, a: null, tanah: 0 }, y0 = tanah() + m(.012), q = V(0, 0, 0), w = V(0, 0, 0); it.g.updateMatrixWorld(true);
      for (const c of it.contoh) { w.copy(c).applyMatrix4(it.g.matrixWorld); if (y0 - w.y > out.tanah) out.tanah = y0 - w.y;
        for (const { t, ke } of TT) { q.copy(w).applyMatrix4(ke).sub(t.o); const h = q.dot(t.y); if (h < t.lo || h > t.hi) continue; const X = q.dot(t.x), Z = q.dot(t.z), rr = Math.hypot(X, Z); if (rr > m(.5)) continue;
          const fi = jepit((h - t.lo) / (t.hi - t.lo || 1) * NP - .5, 0, NP - 1), i = Math.min(NP - 2, Math.floor(fi)), u = fi - i, fa = (Math.atan2(Z, X) / (2 * Math.PI) * NS + NS) % NS, j = Math.floor(fa) % NS, e = fa - Math.floor(fa), l = (n) => t.J[n][j] * (1 - e) + t.J[n][(j + 1) % NS] * e, d = Math.min(l(i) * (1 - u) + l(i + 1) * u + t.sela - rr, Math.min(h - t.lo, t.hi - h) + m(.015));
          if (d > out.d) { out.d = d; out.a = t.x.clone().multiplyScalar(X).addScaledVector(t.z, Z).transformDirection(mat.copy(ke).invert()); } } }
      const M = GL.keIstirahat(R), rl = m(.042); for (const s of sisi) { const E = A.P(B[s + 'ForeArm']), W = A.P(B[s + 'Hand']); for (const p of [E.clone(), E.clone().lerp(W, .4), E.lerp(W, .75), W]) { const c = GL.cekBadan(R, p, rl, M); if (c && c.dalam > out.d) { out.d = c.dalam; out.a = c.keluar.clone().sub(p).normalize(); } } }
      return out; }

    /* ---- sikap: tiap frame, F = bingkai badan. luar = ke sisi tangan itu ---- */
    let geser = V(0, 0, 0), ayun = {};   // geser: dorongan keluar dari badan; ayun: letak tangan menurut klip
    const pos = (o, v) => dari(o, v).add(geser), catat = d => { S.selisih = Math.max(S.selisih, d * k); };
    const TADAH = [[8, 12, 10], [0, 0, 0, 0]], bulatkan = v => Math.round(v * 2) / 2;
    // tekukan jari menurut jari-jari gagang (diukur dari irisan mesh tangan): .008 → rapat, .02 → kepal, ≥ .035 → mengait
    const JARI = [[.008, [55, 80, 65], [15, 30, -20, -40]], [.02, [40, 62, 60], [0, 30, -20, -40]], [.035, [10, 45, 55], [0, 22, 0, -10]]];
    const kepalan = r => { r = jepit(r || .02, .008, .035); const i = r < .02 ? 0 : 1, [r0, a0, b0] = JARI[i], [r1, a1, b1] = JARI[i + 1], u = (r - r0) / (r1 - r0), c = (p, q) => p.map((v, j) => bulatkan(v + (q[j] - v) * u)); return [c(a0, a1), c(b0, b1)]; };
    const arahB = (F, luar, atas, maju, s) => F.kiri.clone().multiplyScalar(s === 'Right' ? -luar : luar).addScaledVector(F.UP, atas).addScaledVector(F.maju, maju);
    const dari = (o, v) => o.clone().addScaledVector(v, 1 / k), sikuBawah = (F, s, l = .55) => arahB(F, l, -1, -.25, s);
    const SIKAP = {
      // tangan turun di samping paha, lengan tetap berayun ikut klip; gagang menunjuk ke depan
      jinjing(it, s, F) { const c = turun(it, s, F), y = arahB(F, .1, -Math.sin((it.bawah ?? 12) * DEG), Math.cos((it.bawah ?? 12) * DEG), s); taruhTangan(s, it, c, arahB(F, .1, -1, .05, s), y, sikuSamping(F, s)); const p = pusat(s, it); letak(it, p.p, p.a, p.f); return null; },
      // barang bergantung lurus ke bawah dari kepalan
      gantung(it, s, F) { const c = turun(it, s, F, .5), y = V(0, 1, 0), z = arahB(F, 0, 0, 1, s); z.y = 0; taruhTangan(s, it, c, arahB(F, .06, -1, 0, s), z, sikuSamping(F, s)); const p = pusat(s, it); const ay = p.p.clone().sub(A.P(B[s + 'Arm'])); y.addScaledVector(F.maju, jepit(-ay.dot(F.maju) / Math.max(1e-6, ay.length()) * .35, -.16, .16)); letak(it, p.p, y, z); return null; },
      // tegak di depan dada-perut, lengan bawah ke depan
      tegak(it, s, F) { const c = pos(A.P(B[s + 'Arm']), arahB(F, it.keluar ?? .03, it.tinggi ?? -.2, it.maju ?? .3, s)); taruhTangan(s, it, c, arahB(F, -.28, .05, 1, s), arahB(F, .08, 1, .12, s), sikuBawah(F, s)); const p = pusat(s, it); letak(it, p.p, p.a, p.f); return null; },
      acung(it, s, F) { const c = pos(A.P(B[s + 'Arm']), arahB(F, .24, -.14, .24, s)); taruhTangan(s, it, c, arahB(F, .05, .35, 1, s), arahB(F, .85, 1, .1, s), sikuBawah(F, s, .8)); const p = pusat(s, it); letak(it, p.p, p.a, p.f); return null; },
      // menulis/melukis: di depan dada, ujung alat ke bawah-dalam (pena) atau ke atas (kuas)
      tulis(it, s, F) { const pena = it.barang === 'pena-bulu', c = pos(A.P(R.dada), arahB(F, .1, pena ? -.055 : -.02, m2(depanBadan) + (pena ? .2 : .26), s)); taruhTangan(s, it, c, arahB(F, -.75, -.1, .65, s), arahB(F, .3, 1, pena ? -.1 : .35, s), sikuBawah(F, s, 1.4)); const p = pusat(s, it); letak(it, p.p, p.a, p.f); return null; },
      // buku terbuka / papan rebah miring di telapak yang menghadap ke atas, jari ke depan; muka barang ke pemegang
      topang(it, s, F) { const it2 = { ...it, gn: .046, gf: .1 }, c = pos(A.P(B[s + 'Arm']), arahB(F, .02, -.19, .27, s)); taruhTangan(s, it2, c, arahB(F, -.4, .4, 1, s), arahB(F, 1, .1, .4, s), sikuBawah(F, s, 1.4));
        const p = pusat(s, it2), y = arahB(F, 0, .5, 1, s); y.addScaledVector(p.n, -y.dot(p.n)).normalize(); letak(it, p.p.addScaledVector(y, m(it.barang === 'papan-jepit' ? .05 : .065)), y, p.n.clone().negate()); return TADAH; },
      kepit(it, s, F) { const c = turun(it, s, F, .6), it2 = { ...it, gn: .06, gf: .09 }; taruhTangan(s, it2, c, arahB(F, 0, -1, .08, s), arahB(F, 0, .1, 1, s), sikuSamping(F, s)); const p = pusat(s, it2); letak(it, dari(p.p, p.f.clone().multiplyScalar(.05)), p.f.clone().negate(), p.a.clone().negate()); return TADAH; },
      // gagang di telinga, corong ke mulut
      telinga(it, s, F) { const H = kepala(), sd = s === 'Right' ? -1 : 1, c = pos(H.o, H.x.clone().multiplyScalar(sd * (lebarKepala + .035)).addScaledVector(H.y, -.02).addScaledVector(H.z, .055)); const y = H.y.clone().multiplyScalar(1).addScaledVector(H.z, -.42).addScaledVector(H.x, sd * .22);
        taruhTangan(s, it, c, H.x.clone().multiplyScalar(-sd * .5).addScaledVector(H.y, .35).addScaledVector(H.z, -.3), y, sikuBawah(F, s, .7)); const p = pusat(s, it); letak(it, p.p, p.a, H.x.clone().multiplyScalar(sd)); return null; },
      // tongkat/tiang bertumpu di tanah, ujungnya melangkah bersama kaki seberang
      tumpu(it, s, F) { const L = it.kaki, lw = s === 'Right' ? 'Left' : 'Right', h = A.P(B.Hips), kf = A.P(B[lw + 'Foot']), sd = arahB(F, 1, 0, 0, s); sd.y = 0; sd.normalize(); const mj = F.maju.clone(); mj.y = 0; mj.normalize();
        const naik = Math.max(0, kf.y - tanah() - kakiDatar), z0 = kf.clone().sub(h).dot(mj), panjang = /bambu-runcing|tombak/.test(it.barang) ? .05 : 0 /* tiang setinggi kepala: sedikit lebih maju, supaya tidak kena lengan saat lari */, uj = h.clone().addScaledVector(sd, m(it.datar ? .3 : .36)).addScaledVector(mj, m(it.datar ? .1 : .16) + z0 * .75); uj.add(geser); uj.y = tanah() + m(.008) + naik * .6;
        const at = h.clone().addScaledVector(sd, m(it.datar ? .27 : .33)).addScaledVector(mj, m(it.datar ? .12 : .2 + panjang) + z0 * .22); at.add(geser); at.y = uj.y + m(L); const y = at.sub(uj).normalize(), c = uj.clone().addScaledVector(y, m(L));
        if (it.datar) { letak(it, c, y, mj); catat(taruhTangan(s, it, c, arahB(F, .12, -1, .12, s), mj.clone(), sikuSamping(F, s))); }
        else { letak(it, c, y, it.barang === 'bendera-polos' ? mj.clone().multiplyScalar(s === 'Right' ? -1 : 1) : mj);   // kain bendera berkibar ke luar, tidak menutupi muka
          catat(taruhTangan(s, it, c, arahB(F, -.15, 0, 1, s), y, sikuBawah(F, s, .5))); } return null; },
      // gagang panjang bersandar di bahu, tangan memegang ujung bawahnya di depan dada
      panggul(it, s, F) { const bh = pos(A.P(B[s + 'Arm']), arahB(F, .05, .125, 0, s)), y = arahB(F, .2, .62, -.78, s).normalize(), c = bh.clone().addScaledVector(y, -m(.31)); catat(taruhTangan(s, it, c, arahB(F, -.35, .75, .55, s), y, sikuBawah(F, s, .5))); letak(it, c, y, it.barang === 'pancing' ? arahB(F, 1, -.45, -.1, s) : arahB(F, .1, -1, -.6, s)); return null; }   // penggulung pancing ke sisi luar, tidak menjepit lengan
    };
    const m2 = x => x * k, turunBadan = Math.max(sampingBadan * k + .085, .2);
    // letak genggaman saat lengan menggantung: ayunan klip dipertahankan (r = bagian ayunan yang dipakai), digeser keluar supaya barang lepas dari paha
    function turun(it, s, F, r = .8) { const b = A.P(B[s + 'Arm']), L = (R.lengan[s][0] + R.lengan[s][1]), h = ayun[s].clone().sub(b), ay = jepit(h.dot(F.maju) / L, -.5, .6) * r, sisi = arahB(F, 1, 0, 0, s), pg = A.P(B.Hips), gt = it.sikap === 'gantung', lebar = Math.max(it.kotak ? Math.max(-it.kotak.min.x, it.kotak.max.x) * (gt ? 1 : .6) : 0, .02),
        kaki = gt ? Math.max(...[['UpLeg', .1], ['Leg', .095], ['Foot', .1]].map(([n, t]) => A.P(B[s + n]).sub(pg).dot(sisi) * k + t)) : 0;
      const luar = Math.max(.04, Math.max(turunBadan - (gt ? .06 : 0), kaki) + lebar - b.clone().sub(pg).dot(sisi) * k), t = L * .95 + m(.07), l2 = Math.min(m(luar), t * .8), o = b.clone().addScaledVector(arahB(F, 1, 0, 0, s), l2);
      return o.add(geser).addScaledVector(F.maju, ay * t).addScaledVector(V(0, -1, 0), Math.sqrt(Math.max(t * t * (1 - ay * ay) - l2 * l2, t * t * .1))); }
    const sikuSamping = (F, s) => arahB(F, .5, -.1, -1, s);
    const kakiDatar = R.rest.LeftFoot.pw.y - R.sol.lantai, HT = R.kepala.lokal, lebarKepala = .125;
    const kepala = () => { const q = A.wq(B.Head).multiply(HT); return { q, o: matanya(q), x: V(1, 0, 0).applyQuaternion(q), y: V(0, 1, 0).applyQuaternion(q), z: V(0, 0, 1).applyQuaternion(q) }; };
    // titik tengah mata: diukur dari puncak kepala & muka mesh istirahat
    const mt = (() => { const h = R.rest.Head.pw, t = B.HeadTop_End ? R.rest.HeadTop_End.pw : h.clone().add(V(0, m(.25), 0)); return { atas: (t.y - h.y) * .42 }; })(), matanya = q => A.P(B.Head).addScaledVector(V(0, 1, 0).applyQuaternion(q), mt.atas);

    /* ---- barang dua tangan: barang diletakkan dulu, lalu kedua tangan meraih titik pegangnya ---- */
    const DUA = {
      mata(it, F) { const H = kepala(), jauh = mukaKepala + (it.barang === 'kamera' ? .045 : it.barang === 'teropong-dua' ? .12 : .195), sm = it.barang === 'teropong-panjang' ? -.045 : 0, o = dari(H.o, H.z.clone().multiplyScalar(jauh).addScaledVector(H.x, sm).addScaledVector(H.y, it.barang === 'kamera' ? -.03 : 0)), pj = it.barang === 'teropong-panjang';
        const at = (x, y, z) => dari(o, H.x.clone().multiplyScalar(x).addScaledVector(H.y, y).addScaledVector(H.z, z));
        return { p: o, y: H.y, z: H.z, siku: .75, tangan: pj ? { Right: [at(0, 0, -.07), arah(H, .35, 1, .15), arah(H, 0, .1, -1), {}] }
          : it.barang === 'kamera' ? { Right: [at(-.075, -.002, 0), arah(H, .3, .35, 1), arah(H, 0, 1, -.35), {}], Left: [at(.075, -.002, 0), arah(H, -.3, .35, 1), arah(H, 0, 1, -.35), {}] }
            : { Right: [at(-.043, 0, 0), arah(H, .3, 1, .25), arah(H, 0, .2, -1), {}], Left: [at(.043, 0, 0), arah(H, -.3, 1, .25), arah(H, 0, .2, -1), {}] }, jari: null }; },
      baca(it, F) { const y = arahB(F, 0, 1, .5, 'Left').normalize(), z = arahB(F, 0, -.5, 1, 'Left').normalize(), o = dari(A.P(R.dada), arahB(F, 0, -.12, m2(depanBadan) + .17, 'Left')), x = V(0, 0, 0).crossVectors(y, z), at = (u, v, w) => dari(o, x.clone().multiplyScalar(u).addScaledVector(y, v).addScaledVector(z, w));
        return { p: o, y, z, siku: .8, tangan: { Right: [at(-.225, -.03, .004), F.maju.clone().multiplyScalar(1).addScaledVector(x, .45), y, {}], Left: [at(.225, -.03, .004), F.maju.clone().addScaledVector(x, -.45), y, {}] }, jari: null }; },
      nampan(it, F) { const o = dari(A.P(R.dada), arahB(F, 0, -.17, m2(depanBadan) + .29, 'Left')), y = F.UP.clone().addScaledVector(F.maju, .06).normalize(), at = (u, v, w) => dari(o, F.kiri.clone().multiplyScalar(u).addScaledVector(y, v).addScaledVector(F.maju, w)), g = { gn: .034, gf: .1 };
        return { p: o, y, z: F.maju, siku: .7, tangan: { Right: [at(-.165, -.006, -.08), arahB(F, -.6, -.02, .8, 'Right'), arahB(F, -1, 0, -.75, 'Right').negate(), g], Left: [at(.165, -.006, -.08), arahB(F, -.6, -.02, .8, 'Left'), arahB(F, 1, 0, .75, 'Left'), g] }, jari: TADAH }; },
      peluk(it, F) { const lb = it.lebar, bn = it.barang === 'boneka', o = dari(A.P(R.dada), arahB(F, 0, bn ? -.11 : -.15, m2(depanBadan) + (bn ? .085 : .17), 'Left')), at = u => dari(o, F.kiri.clone().multiplyScalar(u)), g = { gn: .036, gf: bn ? .11 : .1 };
        return { p: o, y: F.UP, z: F.maju, siku: 1.5, tangan: { Right: [at(-lb), arahB(F, bn ? -.55 : -.12, .12, 1, 'Right'), F.UP, g], Left: [at(lb), arahB(F, bn ? -.55 : -.12, .12, 1, 'Left'), F.UP, g] }, jari: bn ? kepalan(.03) : TADAH }; }
    };
    const arah = (H, x, y, z) => H.x.clone().multiplyScalar(x).addScaledVector(H.y, y).addScaledVector(H.z, z), mukaKepala = .135;
    // palet: nampan satu tangan kiri, ibu jari lewat lubang
    SIKAP.nampan = (it, s, F) => { const it2 = { gn: .042, gf: .085 }, c = pos(A.P(B[s + 'Arm']), arahB(F, .02, -.2, .27, s)); taruhTangan(s, it2, c, arahB(F, -.35, .1, 1, s), arahB(F, 1, .1, .35, s), sikuBawah(F, s, 1.2)); const p = pusat(s, it2); letak(it, p.p, p.n, arahB(F, .25, 0, 1, s)); return TADAH; };

    const S = { grup, isi, bebas: ['Left', 'Right'], tampak: true, selisih: 0, laras: () => (isi.find(x => x.jenis === 'laras') || {}).g, ukuran: (isi.find(x => x.jenis === 'laras') || {}).ukuran || null };
    S.terap = () => { S.bebas = ['Left', 'Right']; S.selisih = 0; for (const it of isi) if (it.jenis !== 'laras') it.g.visible = S.tampak; if (!S.tampak) return; model.updateMatrixWorld(true);
      const F0 = GL.bingkaiDada(R), Ft = (() => { const UP = F0.UP.clone().lerp(V(0, 1, 0), .65).normalize(), maju = F0.maju.clone().addScaledVector(UP, -F0.maju.dot(UP)); if (maju.lengthSq() < .05) return F0; maju.normalize(); const kiri = V(0, 0, 0).crossVectors(UP, maju).normalize(); if (kiri.dot(F0.kiri) < 0) kiri.negate(); return { ...F0, UP, maju, kiri, kanan: kiri.clone().negate() }; })(), pakai = s => { S.bebas = S.bebas.filter(x => x !== s); };
      for (const s of ['Left', 'Right']) ayun[s] = A.P(B[s + 'Hand']);
      for (const it of isi) { if (it.jenis === 'laras') continue; const nm = it.sikap, F = /tegak|acung|topang|nampan/.test(nm) ? Ft : F0, dua = DUA[nm] && !it.satu, sisi = dua ? ['Right', 'Left'] : [it.tangan], bantu = dua ? F.maju.clone() : arahB(F, 1, 0, /jinjing|gantung|kepit|tumpu/.test(nm) ? 0 : 1, it.tangan).normalize(); geser = V(0, 0, 0);
        const sel0 = S.selisih; let baik = 1e9, gBaik = null; for (let u = 0; ; u++) { S.selisih = sel0; if (dua) { const D = DUA[nm](it, F), gs = geser.clone();
          // kedua lengan harus sampai: barang ditarik mendekat kalau kejauhan
          for (let u = 0; u < 14; u++) { let ada = 0; for (const s in D.tangan) { const [p, f, a, g] = D.tangan[s], gg = G({ ...it, ...g }), f1 = f.clone().normalize(), w = p.clone().add(gs).addScaledVector(f1, -m(gg.f)), b = A.P(B[s + 'Arm']), d = b.sub(w), mx = (R.lengan[s][0] + R.lengan[s][1]) * .95, l = d.length(); if (l > mx) { gs.addScaledVector(d, (l - mx) / l); ada = 1; } } if (!ada) break; }
          letak(it, D.p.clone().add(gs), D.y, D.z); for (const s in D.tangan) { const [p, f, a, g] = D.tangan[s]; catat(taruhTangan(s, { ...it, ...g }, p.clone().add(gs), f, a, sikuBawah(F, s, D.siku))); pakaiJari(kepal(s, ...(D.jari || kepalan(g.tebal || it.tebal)))); } }
          else { const s = it.tangan, j = SIKAP[nm](it, s, F); pakaiJari(kepal(s, ...(j || kepalan(it.tebal)))); }
          model.updateMatrixWorld(true); const c = kena(it, sisi); if (nm === 'tumpu') c.tanah = 0; const buruk = Math.max(c.d, c.tanah); if (buruk < baik) { baik = buruk; gBaik = geser.clone(); } if (u > 12 || buruk < m(.003)) break; if (u === 12) { geser = gBaik; continue; }   // tidak tuntas: pakai geseran terbaik
          geser.y += c.tanah; if (!c.a) continue; const a = c.a.clone(); if (/tumpu|gantung/.test(nm)) a.y = 0; a.normalize().addScaledVector(bantu, .55).normalize(); geser.addScaledVector(a, Math.min(c.d, m(.06)) / Math.max(.6, a.dot(c.a))); }
        for (const s of (dua ? Object.keys(DUA[nm](it, F).tangan) : sisi)) pakai(s); }
      model.updateMatrixWorld(true); };
    S.tampil = v => { S.tampak = !!v; for (const it of isi) if (it.jenis !== 'laras') it.g.visible = S.tampak; if (!v) bukaJari(); };
    const bukaJari = () => { for (const n in R.rest) if (/Hand(Index|Middle|Ring|Pinky|Thumb)\d/.test(n) && B[n]) B[n].quaternion.copy(R.rest[n].l); };
    S.lepas = () => { bukaJari(); grup.removeFromParent(); };
    return S;
  }
  root.YTBarangTangan = { BARANG, MILIK, daftar, berkas, jalur, cocok, pasang };
})(typeof window !== 'undefined' ? window : globalThis);
