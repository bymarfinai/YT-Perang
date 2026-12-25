#!/usr/bin/env node
/* Panggang tentara/tokoh Tripo untuk engine video (jalur motion, three r128): tiap orang jadi satu paket ringan = badan + topi + muka + rekaman tulang per klip
   (kaki, tangan, senapan, anti-tembus sudah dirapikan engine/gerak-lapis.js). Pemutarnya: motion/kit/tentara.js.
     node tools/tripo/panggang-tokoh.cjs <EP> [--galeri galeri.html] [--hanya a1,a2]   ← motion/episodes/<EP>/tentara.json   → output/mf/<EP>/tentara-data.js
   Galeri dibuat otomatis kalau --galeri tidak diisi. Ruang data = meter, tokoh menghadap +z, pijakan di y 0. Empat orang dikerjakan bersamaan. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), EP = process.argv[2], arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const RS = JSON.parse(fs.readFileSync(path.join(ROOT, 'motion/episodes', EP, 'tentara.json'), 'utf8')), KEL = path.join(ROOT, 'output/mf', EP, 'tentara'); fs.mkdirSync(KEL, { recursive: true });
let G = arg('galeri'); if (!G) { G = path.join(KEL, 'galeri.html'); execFileSync('node', [path.join(ROOT, 'tools/tripo/galeri-tripo.mjs'), '--tambahan', '--barang', '--perang', '--klip', ['⚔angkat-bidik-tembak', ...new Set(Object.values(RS.klip).map(k => k[0]))].join(','), '--out', G], { stdio: 'inherit' }); }
const HANYA = arg('hanya') && arg('hanya').split(','), daftar = Object.entries(RS.orang).filter(([n]) => !HANYA || HANYA.includes(n));

async function panggang([RP, KLIP, FPS0, RAUT]) {   // jalan di halaman galeri
  const T = THREE, k = __R.k, sm = __R.sm, TL = sm.skeleton.bones, no = new Map(TL.map((b, i) => [b, i])), sleep = ms => new Promise(r => setTimeout(r, ms));
  const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  if (RP.bawa) { const id = 'dibawa'; YTBarangTangan.MILIK[id] = [[RP.bawa]]; const s = document.getElementById('bg'); s.add(new Option(id, id + '#0')); await __barang(id + '#0'); }
  const nama1 = KLIP[RP.klip[0]][0]; __pilih(nama1); __set(0);
  // ---- bentuk: semua mesh jadi satu ruang ikat (inv tulang di bawah); mesh kaku menempel 100% di tulang induknya
  const K0 = new T.Matrix4().makeScale(k, k, k), inv = sm.skeleton.boneInverses.map(m => m.clone()), induk = o => { while (o && !no.has(o)) o = o.parent; return o; }, terlihat = o => { while (o && o !== __M) { if (!o.visible) return false; o = o.parent; } return true; };
  const badan = [], polos = [], muka = []; let F = null; __M.updateMatrixWorld(true);
  __M.traverse(m => { if (!m.isMesh || !terlihat(m)) return; if (m === sm) badan.push(m); else if (m.material.transparent && m.material.map) muka.push(m); else { if (RP.bawa && !m.isSkinnedMesh && (() => { let o = m; while (o) { if (/bendera|barang/i.test(o.name) || (o.userData && o.userData.barang)) return true; o = o.parent; } })()) return; polos.push(m); } });
  const kumpul = (L, warna) => { let nv = 0, ni = 0; for (const m of L) { nv += m.geometry.attributes.position.count; ni += (m.geometry.index || m.geometry.attributes.position).count; }
    const P = new Int16Array(nv * 3), N = new Int8Array(nv * 3), U = new Uint16Array(nv * 2), J = new Uint8Array(nv * 4), B = new Uint8Array(nv * 4), C = new Uint8Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0; const v = new T.Vector3(), M = new T.Matrix4(), Q = new T.Matrix3();
    for (const m of L) { const g = m.geometry, A = g.attributes, n = A.position.count; let tl = 0, peta = null; if (m.isSkinnedMesh) { M.copy(m.bindMatrix); peta = m.skeleton.bones.map(x => no.get(x)); if (m !== sm) { /* inv kancing bisa beda dengan badan: samakan lewat tulang terberat */ } } else { const t = induk(m); tl = no.get(t); M.copy(t.matrixWorld).invert().multiply(m.matrixWorld); M.premultiply(inv[tl].clone().invert()); }
      Q.getNormalMatrix(M); const balik = M.determinant() < 0; const w = m.material.color.clone().convertLinearToSRGB();
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(A.position, i).applyMatrix4(M); P.set([v.x, v.y, v.z].map(x => Math.max(-32767, Math.min(32767, Math.round(x * 1e4)))), (a + i) * 3); v.fromBufferAttribute(A.normal, i).applyMatrix3(Q).normalize(); N.set([v.x * 127, v.y * 127, v.z * 127], (a + i) * 3);
        if (A.uv) U.set([Math.round(Math.max(0, Math.min(1, A.uv.getX(i))) * 65535), Math.round(Math.max(0, Math.min(1, A.uv.getY(i))) * 65535)], (a + i) * 2); C.set([w.r * 255, w.g * 255, w.b * 255], (a + i) * 3);
        if (peta) { let W = [0, 1, 2, 3].map(c => A.skinWeight.getComponent(i, c)), s = W.reduce((x, y) => x + y, 0) || 1, q = W.map(x => Math.round(x / s * 255)); q[q.indexOf(Math.max(...q))] += 255 - q.reduce((x, y) => x + y, 0); J.set([0, 1, 2, 3].map(c => peta[A.skinIndex.getComponent(i, c)]), (a + i) * 4); B.set(q, (a + i) * 4); } else { J[(a + i) * 4] = tl; B[(a + i) * 4] = 255; } }
      const ix = g.index, c = ix ? ix.count : n; for (let i = 0; i < c; i += 3) { const t = [0, 1, 2].map(q => a + (ix ? ix.getX(i + q) : i + q)); if (balik) t.reverse(); I.set(t, b + i); } a += n; b += c; }
    return { n: nv, p: b64(P), nr: b64(N), uv: b64(U), j: b64(J), b: b64(B), ...(warna ? { c: b64(C) } : {}), i: b64(I), i32: nv > 65535 }; };
  const gambarkan = (im, L, tipe, q) => { const c = document.createElement('canvas'); c.width = c.height = L; const x = c.getContext('2d'); if (tipe === 'image/jpeg') { x.fillStyle = '#000'; x.fillRect(0, 0, L, L); } x.drawImage(im, 0, 0, L, L); return c.toDataURL(tipe, q); };
  const mt = sm.material, hasil = { inv: inv.map(m => m.elements.map(x => +x.toFixed(6))).flat(), badan: { ...kumpul(badan), flip: mt.map.flipY, map: gambarkan(mt.map.image, 1024, 'image/jpeg', .86) }, polos: kumpul(polos, 1), k };
  // ---- muka: kotak-kotak ekspresi (buka, kedip) di satu lembar; kanvas asli W 180 × H 152 satuan
  const EX = [...new Set([...RP.klip.map(n => KLIP[n][3]), ...RAUT])]; hasil.muka = { ...kumpul(muka), expr: EX, u: 4 };
  { const TW = 300, TH = 253, c = document.createElement('canvas'); c.width = TW * 4; c.height = TH * EX.length; const x = c.getContext('2d'), Fm = __F(), cv = muka[0].material.map.image; let tk = 0; for (let t = 0; t < 12; t += .01) { const r = Fm.pose(t, { expr: 'neutral', look: 0 }); if (r.kedip > .95) { tk = t; break; } }
    EX.forEach((e, j) => [[1.0, 0, 0], [tk, 0, 0], [1.0, -.8, 0], [1.0, .8, .7]].forEach(([t, look, talk], i) => { Fm.pose(t, { expr: e, look, talk }); x.drawImage(cv, i * TW, j * TH, TW, TH); })); hasil.muka.map = c.toDataURL('image/png'); hasil.muka.flip = true; }
  // ---- gerak: posisi (int16, 1e-4 m) + putaran (int16) + skala tiap tulang di ruang dunia, ditambah senapan
  hasil.klip = {}; const pos = new T.Vector3(), qt = new T.Quaternion(), sk = new T.Vector3(), mm = new T.Matrix4(), SK = TL.map(() => 0), kaki = ['LeftFoot', 'RightFoot', 'LeftToeBase', 'RightToeBase'].map(n => __R.B[n]).filter(Boolean);
  for (const n of RP.klip) { const [kl, t0, t1] = KLIP[n], FPS = KLIP[n][4] || FPS0; __pilih(kl); __set(0); const D = __dur(), sik = !__sekali() && !t1, A = t0, Z = t1 ? Math.min(t1, __sekali() ? D : t1) : D, N = Math.max(2, Math.round((Z - A) * FPS) + (sik ? 0 : 1)), nb = TL.length + 1, P = new Int16Array(N * nb * 3), Q = new Int16Array(N * nb * 4), FT = []; let ada = 0;
    for (let i = 0; i < N; i++) { const tt = A + (sik ? (Z - A) * i / N : (Z - A) * i / (N - 1)); __set(tt); let a = __M; while (a.parent) a = a.parent; a.updateMatrixWorld(true); ada = __SN.visible ? 1 : ada;
      [...TL, __SN].forEach((b, j) => { mm.multiplyMatrices(K0, b.matrixWorld).decompose(pos, qt, sk); if (j < TL.length && !i) SK[j] = sk.x; P.set([pos.x, pos.y, pos.z].map(x => Math.max(-32767, Math.min(32767, Math.round(x * 1e4)))), (i * nb + j) * 3); Q.set([qt.x, qt.y, qt.z, qt.w].map(x => Math.round(x * 32767)), (i * nb + j) * 4); });
      FT.push(kaki.map(b => b.getWorldPosition(new T.Vector3()).multiplyScalar(k))); }
    /* klip siklus jalan di tempat: maju[i] = jarak tempuh badan sampai rekaman ke-i, dari telapak yang menapak (telapak itu harus diam di tanah) */
    const mj = [0]; if (sik) { const d = []; for (let i = 0; i < N; i++) { const a = FT[i], b = FT[(i + 1) % N]; let m = 0; b.forEach((p, j) => { if (p.y + a[j].y < b[m].y + a[m].y) m = j; }); d.push(Math.max(0, a[m].z - b[m].z)); } for (let i = 0; i < N; i++) mj.push(+(mj[i] + (d[(i + N - 1) % N] + d[i] + d[(i + 1) % N]) / 3).toFixed(4)); }
    else if (A > 0) { const h = TL.indexOf(__R.B.Hips), x0 = P[h * 3], z0 = P[h * 3 + 2]; for (let i = 0; i < P.length; i += 3) { P[i] -= x0; P[i + 2] -= z0; } }   // potongan dari tengah klip: mulai dari titik 0 lagi
    const nyala = []; hasil.klip[n] = { n: N, fps: sik ? N / (Z - A) : (N - 1) / (Z - A), siklus: sik, laju: sik ? +(mj[N] / (Z - A)).toFixed(3) : 0, maju: sik ? mj : undefined, sn: ada, ex: EX.indexOf(KLIP[n][3]), p: b64(P), q: b64(Q) }; }
  hasil.skala = SK.map(x => +x.toFixed(5)); hasil.tl = TL.map(b => b.name.replace(/^mixamorig:?/, '')); return hasil;
}
(async () => {
  const b = await chromium.launch(), antre = daftar.slice(), hasil = {};
  const kerja = async () => { while (antre.length) { const [n, r] = antre.shift(), p = await b.newPage(); p.on('pageerror', e => { if (!/innerHTML/.test(e.message)) console.log('ERR', n, e.message); }); await p.goto('file://' + path.resolve(G)); await p.waitForFunction(() => window.__siap, null, { timeout: 60000 });
    await p.evaluate(([id, u]) => { window.__resep({ ...YTRagamTripo.RESEP[id], ...u }); }, [r.resep, r.ubah || {}]); await p.waitForTimeout(60); await p.waitForFunction(() => window.__siap, null, { timeout: 60000 });
    const h = await p.evaluate(panggang, [r, RS.klip, 20, RS.raut || []]); fs.writeFileSync(path.join(KEL, n + '.json'), JSON.stringify(h)); hasil[n] = 1; console.log(n, r.resep, (JSON.stringify(h).length / 1024 | 0) + ' KB', 'polos', h.polos.n, Object.entries(h.klip).map(([k, v]) => k + ' ' + v.n + (v.laju ? ' ' + v.laju + ' m/dtk' : '')).join(', ')); await p.close(); } };
  await Promise.all([1, 2, 3, 4].map(kerja)); await b.close();
  const isi = Object.keys(RS.orang).filter(n => fs.existsSync(path.join(KEL, n + '.json'))).map(n => JSON.stringify(n) + ':' + fs.readFileSync(path.join(KEL, n + '.json'), 'utf8')); fs.writeFileSync(path.join(ROOT, 'output/mf', EP, 'tentara-data.js'), '/* dibuat tools/tripo/panggang-tokoh.cjs — jangan disunting */\nwindow.__TENTARA={' + isi.join(',\n') + '};\n'); console.log('tentara-data.js', isi.length, 'orang');
})().catch(e => { console.error(e); process.exit(1); });
