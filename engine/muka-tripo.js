/* YT-Perang · muka untuk tokoh ber-rig (infantri Tripo): menempel di tulang Head, 14 ekspresi seri (YTChars.MUKA), kedip, lirikan, mulut bicara.
   Gaya: 'bulat' = bawaan, pilihan user 23 Des 2026 (mata putih besar) · 'seri' = gambar yang sama dengan tokoh 2D/TOKOH_V2 · '3d' = bola mata, kelopak & alis 3D.
     const F = YTMukaTripo.pasang(THREE, R, peta);      // R = YTGerakLapis.rig, peta = assets/tokoh/<tokoh>.muka.json
     F.pose(t, { expr: 'stern' | [[0,'neutral'],[1.2,'shock']], talk: 0..1, look: -1..1 });
   pose() hanya bergantung pada t dan argumennya, jadi render per frame selalu sama. */
(function (root) {
  const jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), hl = x => { x = jepit(x); return x * x * (3 - 2 * x); };
  const PX = 5.6, W = 180, H = 152;                   // gambar 2D: px per cm; kanvas (px gambar) = kotak peta
  const YM = 142.9, YA = 148.9, YL = 133.7, DX0 = 6.1;   // tinggi mata, alis, mulut & jarak mata dari tengah (cm, pose istirahat)
  /* Kulit polos Tripo menjadi abu-abu di bawah helm karena mukanya menghadap agak ke bawah. Piksel kulit diberi warna krem seri dan
     sedikit cahaya sendiri (emissive) supaya bayangannya tetap ada tetapi tidak kusam. Sekali per tokoh. */
  const KREM = '#f4e9da', CAHAYA = .3;
  function kulitCerah(THREE, R) {
    const m = R.sm.material; if (R.sm.userData.kulit) return R.sm.userData.kulit; if (R._kulit) return R._kulit; const im = m.map && m.map.image; if (!im) return null;
    const L = Math.min(2048, im.width), cv = document.createElement('canvas'), ce = document.createElement('canvas'); cv.width = cv.height = L; ce.width = ce.height = 512; const c = new THREE.Color(KREM).getRGB({}, THREE.SRGBColorSpace);
    const cat = (k, n, isi) => { const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, n, n); const d = g.getImageData(0, 0, n, n), a = d.data; for (let i = 0; i < a.length; i += 4) { const lo = Math.min(a[i], a[i + 1], a[i + 2]), hi = Math.max(a[i], a[i + 1], a[i + 2]), w = hl((lo - 185) / 30) * hl((30 - (hi - lo)) / 12); isi(a, i, w); } g.putImageData(d, 0, 0); };
    cat(cv, L, (a, i, w) => { const v = Math.min(1, a[i + 1] / 236); [c.r, c.g, c.b].forEach((x, k) => { a[i + k] += (x * 255 * v - a[i + k]) * w; }); });
    cat(ce, 512, (a, i, w) => { [c.r, c.g, c.b].forEach((x, k) => { a[i + k] = x * 255 * w; }); });
    const tek = (k, asal) => { const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.flipY = asal.flipY; t.wrapS = asal.wrapS; t.wrapT = asal.wrapT; t.anisotropy = 4; return t; };
    const baru = m.clone(); baru.map = tek(cv, m.map); baru.emissiveMap = tek(ce, m.map); baru.emissive = new THREE.Color('#ffffff'); baru.emissiveIntensity = CAHAYA; R.sm.material = baru;
    return (R._kulit = { warna: new THREE.Color(KREM).multiply(m.color), pijar: new THREE.Color(KREM) });
  }
  function pasang(THREE, R, peta, o = {}) {
    o = { alis: R.sm.userData.alis, ...o };
    const YC = root.YTChars, MUKA = YC.MUKA, INK = YC.INK, gaya = o.gaya || 'bulat', benih = o.benih || 0, k = R.k * 100, wj = R.sm.userData.wajah || {}, hd = wj.hidung || [1, 1, 1], DX = DX0 + (wj.jarak || 0);   // wj = beda wajah per tokoh (engine/orang-tripo.js)
    const { nx, ny, lx, y0, y1, z } = peta, G = new THREE.Group(), kulit = kulitCerah(THREE, R) || { warna: new THREE.Color(KREM), pijar: new THREE.Color(0) };
    // ruang G = cm di pose istirahat model, ikut tulang Head
    const h = R.rest.Head, qi = h.w.clone().invert(); G.name = 'muka'; G.quaternion.copy(qi); const sT = R.B.Head.getWorldScale(new THREE.Vector3()).x / R.model.getWorldScale(new THREE.Vector3()).x; G.scale.setScalar(1 / k / sT); G.position.copy(h.pw).negate().applyQuaternion(qi).divideScalar(sT); R.B.Head.add(G);   // sT = skala tulang (tokoh yang lebih tinggi/pendek)
    const Z = (i, j) => { const v = z[j * nx + i]; return v; };
    const zPada = (x, y) => { const u = jepit((x + lx) / (2 * lx) * (nx - 1), 0, nx - 1.001), v = jepit((y - y0) / (y1 - y0) * (ny - 1), 0, ny - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = [[i, j, (1 - a) * (1 - b)], [i + 1, j, a * (1 - b)], [i, j + 1, (1 - a) * b], [i + 1, j + 1, a * b]];
      let s = 0, w = 0; for (const [m, n, c] of q) { const zz = Z(m, n); if (zz !== null) { s += zz * c; w += c; } } return w ? s / w : 0; };
    const normal = (x, y) => new THREE.Vector3(-(zPada(x + .8, y) - zPada(x - .8, y)) / 1.6, -(zPada(x, y + .8) - zPada(x, y - .8)) / 1.6, 1).normalize();

    // ---------- lembar gambar di permukaan kulit ----------
    const SK = 4, cv = document.createElement('canvas'); cv.width = W * SK; cv.height = H * SK; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    { const ps = [], uv = [], id = [], nr = [], peta2 = {}; let n = 0;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (Z(i, j) === null) continue; const x = -lx + 2 * lx * i / (nx - 1), y = y0 + (y1 - y0) * j / (ny - 1), m = normal(x, y);
        ps.push(x + m.x * .16, y + m.y * .16, Z(i, j) + m.z * .16); nr.push(m.x, m.y, m.z); uv.push(.5 + x * PX / W, 1 - ((YM - y) * PX + 56) / H); peta2[j * nx + i] = n++; }
      for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = peta2[j * nx + i], b = peta2[j * nx + i + 1], c = peta2[(j + 1) * nx + i], d = peta2[(j + 1) * nx + i + 1]; if (a !== undefined && b !== undefined && c !== undefined && d !== undefined) id.push(a, b, d, a, d, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id);
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: CAHAYA, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.frustumCulled = false; m.renderOrder = 2; G.add(m); }
    // hidung: tonjolan kecil warna kulit, supaya muka punya profil dari samping
    const mKulit = new THREE.MeshStandardMaterial({ color: kulit.warna, emissive: kulit.pijar, emissiveIntensity: CAHAYA, roughness: .95 });
    { const y = 138.7, s = gaya === '3d' ? 1.25 : 1, m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), mKulit); m.scale.set(1.75 * s * hd[0], 1.6 * s * hd[1], 2 * s * hd[2]); m.position.set(0, y, zPada(0, y) + .2 * s); m.frustumCulled = false; G.add(m);
      if (wj.batang) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), mKulit); b.scale.set(.95 * hd[0] ** .5, 3.6, 1.15 * wj.batang * hd[2] ** .5); b.position.set(0, y + 2.9, zPada(0, y + 2.9) + .1); b.rotation.x = -.12; b.frustumCulled = false; G.add(b); } }

    // ---------- gaya 3d: bola mata, kelopak, alis ----------
    const mata = [];
    if (gaya === '3d') {
      const RM = 3.7, putih = new THREE.MeshStandardMaterial({ color: '#fbfaf5', roughness: .25 }), tinta = new THREE.MeshStandardMaterial({ color: INK, roughness: .8 }), iris = new THREE.MeshStandardMaterial({ color: '#5a3a22', roughness: .3 }), pupil = new THREE.MeshStandardMaterial({ color: '#14100f', roughness: .2 }), kilap = new THREE.MeshBasicMaterial({ color: '#ffffff' });
      for (const s of [-1, 1]) { const x = s * DX, m = normal(x, YM), E = new THREE.Group(); E.position.set(x, YM, zPada(x, YM)).addScaledVector(m, -RM * .5); E.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), m.clone().lerp(new THREE.Vector3(0, 0, 1), .45).normalize()); G.add(E);
        E.add(new THREE.Mesh(new THREE.SphereGeometry(RM, 32, 24), putih));
        const P = new THREE.Group(), cak = (r, zz, mt) => { const c = new THREE.Mesh(new THREE.SphereGeometry(RM * zz, 24, 12, 0, Math.PI * 2, 0, r), mt); c.rotation.x = Math.PI / 2; P.add(c); return c; };
        cak(.5, 1.012, iris); cak(.31, 1.022, pupil); const kl = new THREE.Mesh(new THREE.SphereGeometry(.42, 10, 8), kilap); kl.position.set(-.8, 1.05, RM * .955); P.add(kl); E.add(P);
        // kelopak: dua belahan bola yang berputar di sumbu samping mata, bertepi tinta
        const lid = arah => { const L = new THREE.Group(), a = new THREE.Mesh(new THREE.SphereGeometry(RM * 1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), mKulit), t = new THREE.Mesh(new THREE.TorusGeometry(RM * 1.07, arah > 0 ? .3 : .13, 8, 40), tinta); if (arah < 0) a.rotation.x = Math.PI; t.rotation.x = Math.PI / 2; L.add(a, t); E.add(L); return L; };
        const a = lid(1), b = lid(-1), al = new THREE.Mesh(new THREE.CapsuleGeometry(.72, 5.2, 6, 14), tinta); al.scale.z = .75; G.add(al); mata.push({ s, E, P, atas: a, bawah: b, alis: al, m });
      }
      G.traverse(x => { if (x.isMesh) x.frustumCulled = false; });
    }

    // ---------- gambar ----------
    const PI2 = Math.PI / 2;
    function kulitWajah(g) {   // di bawah mata & alis: rona pipi, bintik, kerut, luka
      const el = (x, y, a, b, w) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, w); q.addColorStop(1, w.replace(/[\d.]+\)$/, '0)')); g.save(); g.translate(x, y); g.scale(a, b); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
      if (wj.pipi) for (const s of [-1, 1]) el(s * 47, 31, 19, 13, 'rgba(222,84,70,' + (.42 * wj.pipi).toFixed(2) + ')');
      if (wj.bintik) { g.fillStyle = 'rgba(150,82,44,' + (.55 * wj.bintik).toFixed(2) + ')'; for (const s of [-1, 1]) for (const [x, y] of [[36, 28], [43, 32], [50, 28], [46, 25], [39, 34], [54, 33]]) { g.beginPath(); g.arc(s * x + (s > 0 ? 1 : 0), y, 1.5, 0, 7); g.fill(); } }
      if (wj.kerut) { g.save(); g.lineCap = 'round'; g.lineWidth = 2; g.strokeStyle = 'rgba(92,52,38,' + (.5 * wj.kerut).toFixed(2) + ')'; const L = (...p) => { g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[2], p[3], p[4], p[5]); g.stroke(); }; for (const s of [-1, 1]) { L(s * 20, 27, s * 34, 34, s * 47, 27); L(s * 17, 29, s * 27, 38, s * 28, 48); L(s * 59, -4, s * 64, -6, s * 68, -10); L(s * 59, 4, s * 65, 5, s * 69, 7); } g.restore(); }
      if (wj.luka) { g.save(); g.lineCap = 'round'; g.lineWidth = 2.6; g.strokeStyle = 'rgba(150,60,50,.75)'; g.beginPath(); g.moveTo(48, 20); g.lineTo(60, 42); g.stroke(); g.restore(); }
    }
    function mataBulat(g, M, look, kedip) {
      for (const s of [-1, 1]) { const x = s * DX * PX, buka = kedip ? Math.min(M.buka, 1 - kedip) : M.buka, tutup = jepit(1 - buka), lebar = jepit(buka - 1), mt = wj.mata || 1, rx = (19 + 2 * lebar) * mt * (wj.mataX || 1), ry = (23 + 4 * lebar) * mt * (wj.mataY || 1);
        if (tutup > .75 || M.jepit > .5 || M.pusing > .5) continue;
        const lid = M.lid * .8 + (1 - M.lid * .8) * tutup / .8, y = -ry + lid * ry * 2, el = () => { g.beginPath(); g.ellipse(x, 0, rx, ry, 0, 0, 7); }, garis = () => { g.moveTo(x - rx - 6, y - s * M.tilt * .7); g.quadraticCurveTo(x, y - 6 * (1 - tutup), x + rx + 6, y + s * M.tilt * .7); };
        g.save(); el(); g.clip(); g.beginPath(); garis(); g.lineTo(x + rx + 8, ry + 9); g.lineTo(x - rx - 8, ry + 9); g.closePath(); g.clip();
        g.fillStyle = '#fffdf6'; g.fillRect(x - 40, -40, 80, 80);
        const px = x - s * 2.5 + look * 7, r = (12.5 - 4.5 * lebar) * mt; g.beginPath(); g.arc(px, 2, r, 0, 7); g.fillStyle = wj.iris || '#5a3a22'; g.fill(); g.beginPath(); g.arc(px, 2, r * .66, 0, 7); g.fillStyle = '#17110f'; g.fill(); g.beginPath(); g.arc(px - r * .38, 2 - r * .42, r * .28, 0, 7); g.fillStyle = '#fff'; g.fill();
        g.lineWidth = 9; g.strokeStyle = 'rgba(60,45,40,.22)'; g.beginPath(); garis(); g.stroke(); g.restore();
        g.save(); g.beginPath(); g.moveTo(x - 60, 60); g.lineTo(x - 60, y - s * M.tilt * .7); g.lineTo(x - rx - 6, y - s * M.tilt * .7); g.quadraticCurveTo(x, y - 6 * (1 - tutup), x + rx + 6, y + s * M.tilt * .7); g.lineTo(x + 60, y + s * M.tilt * .7); g.lineTo(x + 60, 60); g.closePath(); g.clip(); el(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore();
        g.save(); g.beginPath(); g.ellipse(x, 0, rx + 3, ry + 3, 0, 0, 7); g.clip(); g.beginPath(); garis(); g.lineWidth = 7; g.globalAlpha = hl(lid / .1); g.strokeStyle = INK; g.stroke(); g.restore();
        if (wj.bulu) { g.save(); g.strokeStyle = INK; g.lineCap = 'round'; const yT = Math.max(-ry, y - 5); g.lineWidth = 5; g.beginPath(); g.ellipse(x, 0, rx + .5, Math.max(4, -yT), 0, s > 0 ? -PI2 * .8 : -PI2 * 1.75, s > 0 ? -PI2 * .25 : -PI2 * 1.2); g.stroke(); for (const [a, l] of [[.3, 8], [.5, 8], [.7, 6]]) { const ax = Math.cos(a) * s, ay = -Math.sin(a); g.lineWidth = 3.4; g.beginPath(); g.moveTo(x + ax * rx, ay * -yT); g.quadraticCurveTo(x + ax * (rx + l * .6), ay * -yT - 1, x + ax * (rx + l * wj.bulu), ay * -yT - 5); g.stroke(); } g.restore(); } }
    }
    let kunci = '';
    function gambar(M, look, kedip, talk) {
      const kk = JSON.stringify([M, look, kedip, talk]); if (kk === kunci) return; kunci = kk;
      const g = cv.getContext('2d'), m2 = { ...M, buka: M.buka * (1 - kedip) }, st = { muka: m2, look, talk, _tr: true }, lebarK = DX * PX / .2; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
      g.setTransform(SK, 0, 0, SK, SK * W / 2, SK * 56);   // pusat = tengah kedua mata
      if (gaya === 'bulat') kulitWajah(g);
      const pejam = 1 - m2.buka > .75 || M.jepit > .5 || M.pusing > .5;
      if (gaya === 'seri' || (gaya === 'bulat' && pejam)) YC.wajah.eyesP(g, 0, 0, lebarK, st); else if (gaya === 'bulat') mataBulat(g, m2, look, 0); else if (M.air > .05) { g.save(); g.beginPath(); g.rect(-W, 23, 2 * W, H); g.clip(); YC.wajah.eyesP(g, 0, 12, lebarK, { ...st, muka: { ...MUKA.neutral, buka: 0, air: M.air } }); g.restore(); }   // air mata saja; matanya sudah 3D
      if (gaya !== '3d') { const yA = -(YA - YM) * PX + (gaya === 'bulat' ? -2 : 0); if (gaya === 'bulat') for (const s of [-1, 1]) { const x = s * DX * PX, ta = 9 + 8 * ((wj.alis || 1) - 1); g.beginPath(); g.moveTo(x - s * 19, yA + M.bi - 1 - ta * .3 + 2.7); g.quadraticCurveTo(x, yA + (M.bi + M.bo) / 2 - ta, x + s * 23, yA + M.bo + 1); g.quadraticCurveTo(x, yA + (M.bi + M.bo) / 2 + 3, x - s * 19, yA + M.bi + 8); g.closePath(); g.lineJoin = 'round'; if (o.alis) { g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } g.fillStyle = o.alis || INK; g.fill(); if (!o.alis) { g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); } } else YC.wajah.browsP(g, 0, yA, lebarK, st); }
      g.save(); g.translate(0, (YM - YL) * PX + 5 * jepit(M.bulat)); g.scale(.94, .94);
      if (wj.bibir) { const mo = M.mo + talk * 16 * (1 - jepit(M.gigi)), sd = M.sudut, yE = -(sd > 0 ? 3 : 8) * sd, yC = (sd > 0 ? 9 : 6) * sd, w = M.mw; g.fillStyle = g.strokeStyle = wj.bibir; g.lineJoin = 'round';
        if (mo < 3) { if (M.ombak < .5) { const ym = (yE + yC) / 2, q = w * .74; g.beginPath(); g.moveTo(-q, ym + (yE - ym) * .5); g.quadraticCurveTo(-q * .5, ym - 9, -3, ym - 8); g.lineTo(0, ym - 6.4); g.lineTo(3, ym - 8); g.quadraticCurveTo(q * .5, ym - 9, q, ym + (yE - ym) * .5); g.quadraticCurveTo(0, ym + 21, -q, ym + (yE - ym) * .5); g.fill(); } }
        else { const yT = yE - 8 - M.bulat * 12 + Math.min(6, mo * .2) * (sd > 0 ? 1 : 0), dn = Math.min(40, mo * 1.25); g.beginPath(); g.moveTo(-w, yE - 6); g.quadraticCurveTo(1, yT, w + 2, yE - 8); g.bezierCurveTo(w + M.bulat * 4, yE + dn, -w + 2 - M.bulat * 4, yE + dn + 2, -w, yE - 6); g.closePath(); g.lineWidth = 15; g.stroke(); } }
      YC.wajah.mouthP(g, 0, 0, st); g.restore(); tx.needsUpdate = true;
    }
    function pose3D(M, look, kedip) {
      for (const e of mata) { const buka = jepit(M.buka, 0, 2) * (1 - kedip) * (1 - jepit(M.jepit)), lebar = jepit(buka - 1), tutup = jepit(1 - buka), lid = M.lid + (1 - M.lid) * tutup;
        const at = -.95 + lid * 1.05 - lebar * .25 + tutup * .12, bw = .72 - tutup * .55 + lebar * .2 - .15 * jepit(M.jepit), temu = -.45 * M.lengk, wl = Math.abs(M.lengk) * tutup, ca = (a, b) => a + (b - a) * wl;   // terpejam: garis temu kelopak naik (tertawa ∩) atau turun (menangis ∪)
        e.atas.rotation.set(ca(at, temu + .02), 0, -e.s * M.tilt * .042); e.bawah.rotation.set(ca(bw, temu), 0, e.s * M.tilt * .012); e.P.rotation.set(.04, look * .42 - e.s * .1, 0); e.P.scale.setScalar(1);
        const bi = -M.bi / PX, bo = -M.bo / PX, y = YA + .1 + (bi + bo) / 2 + lebar * .4, x = e.s * (DX + .2), n = normal(x, Math.min(y, y1 - 1)); e.alis.position.set(x, y, zPada(x, Math.min(y, y1 - 1))).addScaledVector(n, .75);
        const d = new THREE.Vector3(e.s * 5.6, bo - bi, zPada(x + e.s * 2.8, y) - zPada(x - e.s * 2.8, y)).normalize(); e.alis.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); }
    }

    // ---------- waktu ----------
    const acak = n => { const x = Math.sin(n * 127.1 + benih * 31.7) * 43758.5453; return x - Math.floor(x); };
    const kedipPada = t => { const S = 3.4, i = Math.floor(t / S), t0 = i * S + .6 + acak(i) * 2.2, f = u => u < 0 || u > .2 ? 0 : u < .07 ? hl(u / .07) : 1 - hl((u - .07) / .13); return Math.max(f(t - t0), acak(i + 99) > .75 ? f(t - t0 - .28) : 0); };   // sesekali kedip dua kali
    function ekspresi(t, ex) {   // berpindah bertahap: mata dulu, alis menyusul, mulut terakhir
      if (!Array.isArray(ex)) return { ...(MUKA[ex] || MUKA.neutral) };
      let i = 0; while (i < ex.length - 1 && t >= ex[i + 1][0]) i++; const B = MUKA[ex[i][1]] || MUKA.neutral; if (!i) return { ...B }; const A = MUKA[ex[i - 1][1]] || MUKA.neutral, u = t - ex[i][0], o = {};
      for (const q in B) { const tunda = /buka|lid|tilt|lengk|jepit|pusing/.test(q) ? 0 : /^b[io]$/.test(q) ? .04 : .08; o[q] = A[q] + (B[q] - A[q]) * hl((u - tunda) / .2); } return o;
    }
    function pose(t, st = {}) {
      const M = ekspresi(t, st.expr || 'neutral'), n1 = Math.sin(t * 1.7 + benih) * .5 + Math.sin(t * .63) * .5, kuat = Math.min(1, M.gigi + M.mo / 40), nf = Math.sin(t * 7.3) * .5 + Math.sin(t * 3.1) * .5;
      M.bi += n1 * 1.1 + nf * 1.2 * kuat; M.bo += Math.sin(t * 1.1 + 2) * .9; M.mo *= 1 + .1 * nf * kuat;
      if (wj.pelupuk && M.buka < 1.5) M.lid = jepit(M.lid + wj.pelupuk, 0, .7); M.tilt += wj.miring || 0; M.bi += 6 * (wj.alisMiring || 0) - 5 * (wj.alisTinggi || 0); M.bo += -5 * (wj.alisMiring || 0) - 5 * (wj.alisTinggi || 0); M.mw *= wj.mulut || 1; if (M.sudut > 0) M.sudut *= wj.senyum || 1;
      const kd = M.buka > 1.4 || M.pusing > .5 || M.buka < .5 || M.jepit > .5 ? 0 : kedipPada(t), i = Math.floor(t / 2.3), a = (acak(i + 7) - .5) * 1.1, b = (acak(i + 6) - .5) * 1.1, look = st.look !== undefined ? st.look : b + (a - b) * hl((t / 2.3 - i) * 2.3 / .12);
      const bl = (x, s) => Math.round(x * s) / s; for (const q in M) M[q] = bl(M[q], 20);
      gambar(M, bl(look, 20), bl(kd, 12), bl(st.talk || 0, 12)); if (gaya === '3d') pose3D(M, look, kd); return { M, look, kedip: kd };
    }
    { const bk = R.sm.userData.bentuk, q = new THREE.Vector3(); if (bk && gaya !== '3d') for (const m of G.children) if (m.isMesh) { m.updateMatrix(); m.geometry.applyMatrix4(m.matrix); m.position.set(0, 0, 0); m.scale.set(1, 1, 1); const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) { bk(q.fromBufferAttribute(a, i)); a.setXYZ(i, q.x, q.y, q.z); } } }   // muka mengikuti bentuk kepala
    pose(0);
    return { pose, gaya, G, lepas() { G.removeFromParent(); G.traverse(x => { if (x.isMesh) { x.geometry.dispose(); x.material.dispose(); } }); tx.dispose(); } };
  }
  root.YTMukaTripo = { pasang, GAYA: { seri: 'Gaya seri', bulat: 'Mata bulat', '3d': 'Muka 3D' } };
})(typeof window !== 'undefined' ? window : globalThis);
