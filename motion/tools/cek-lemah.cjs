#!/usr/bin/env node
/* Ukur adegan yang LEMAH (user yang memutuskan) dan muka yang terlalu GELAP (wajib dibetulkan). Dipanggil gerbang.py; bisa juga sendiri.
     node motion/tools/cek-lemah.cjs <EP> [--adegan a,b] [--kerja 2] [--angka]     → temuan; --angka = semua angka mentah per adegan
   Hasil: output/mf/<EP>/cek-lemah.json. Batasnya di motion/batas-lemah.json, dihitung dari episode yang disetujui user (039, 041-053), dibuat ulang: python3 motion/tools/batas-lemah.py
   Yang diukur per adegan (5 gambar: awal, 30%, tengah, 70%, akhir):
     beda    bagian layar yang berubah dari gambar awal ke akhir                                → kecil = AWAL SAMA DENGAN AKHIR
     dunia   sama, tapi kameranya ditahan di tempat awal dan di tempat akhir (diambil terbesar) → kecil padahal layarnya berubah = CUMA KAMERA YANG GERAK
     mirip   kemiripan susunan dan warna dengan adegan sebelumnya (1 = kembar)                  → besar = GAMBAR MIRIP ADEGAN SEBELUMNYA
     orang   tinggi orang terbesar dibanding tinggi layar; 0 = tidak ada orang                  → kecil = ORANG TERLALU KECIL
     muka    terang kulit muka terbesar yang menghadap kamera (0-1)                             → kecil = MUKA GELAP
     wajah   tiap orang: terang mukanya, dan berapa kali beda dari biasanya orang itu di video  → besar = MUKA BERUBAH ANTAR ADEGAN (055: lampu diredupkan, Smith terlihat seperti orang lain)
   Angka ini alat bantu, bukan penilai: apakah ceritanya nyambung dan gambarnya menarik tetap mata user. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..'), A = process.argv.slice(2), EP = A[0], ops = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : A[i + 1]; }, K = path.join(R, 'output/mf', EP);
const PILIH = ops('adegan', '') ? ops('adegan', '').split(',') : null, KERJA = Math.max(1, +ops('kerja', 2));
const HALUAN = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'];
const PASANG = () => {
  const w = 270, h = 480, G = 18, B = 32, T = THREE; REN.setSize(w, h, false); [[RT, 1], [R2, 2], [B4a, 4], [B4b, 4], [B8a, 8], [B8b, 8], [RSIN, 4], [RRAY, 4], [RTS, 4], [RTSb, 4]].forEach(([t, k]) => t.setSize(w / k | 0, h / k | 0));
  matahari.shadow.mapSize.set(1024, 1024); if (matahari.shadow.map) { matahari.shadow.map.dispose(); matahari.shadow.map = null; }
  const kv = document.createElement('canvas'); kv.width = w; kv.height = h; const cx = kv.getContext('2d', { willReadFrequently: true }), TG = new T.WebGLRenderTarget(w, h), BF = new Uint8Array(w * h * 4);
  /* gambar → petak rata-rata G x B, tiga warna */
  const petak = (D, balik) => { const o = new Float32Array(G * B * 3), n = new Float32Array(G * B); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = ((balik ? h - 1 - y : y) * w + x) * 4, k = (y * B / h | 0) * G + (x * G / w | 0); o[k * 3] += D[i]; o[k * 3 + 1] += D[i + 1]; o[k * 3 + 2] += D[i + 2]; n[k]++; } for (let k = 0; k < G * B; k++) for (let c = 0; c < 3; c++) o[k * 3 + c] /= n[k] * 255; return [...o]; };
  const mentah = K => { const au = REN.shadowMap.autoUpdate; REN.shadowMap.autoUpdate = false; REN.setRenderTarget(TG); REN.clear(); REN.render(S, K); REN.readRenderTargetPixels(TG, 0, 0, w, h, BF); REN.setRenderTarget(null); REN.shadowMap.autoUpdate = au; return petak(BF, true); };
  const salin = () => { const k = new T.PerspectiveCamera(); cam.updateMatrixWorld(true); k.matrixAutoUpdate = false; k.matrix.copy(cam.matrixWorld); k.matrixWorld.copy(cam.matrixWorld); k.matrixWorldInverse.copy(cam.matrixWorld).invert(); k.projectionMatrix.copy(cam.projectionMatrix); k.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); k.layers.mask = cam.layers.mask; return k; };
  const nama = m => { if (typeof _TB === 'undefined') return null; for (const k in _TB) if ([_TB[k].badan, _TB[k].polos, _TB[k].muka].includes(m.geometry)) return k; return null; };
  const OR = []; S.traverse(m => { if (!m.isSkinnedMesh) return; const Q = m.skeleton.bones, g = n => Q.find(x => x.name.replace(/^mixamorig:?/, '') === n), a = g('Head'), f = g('LeftFoot'); if (a && f && !OR.some(o => o.a === a)) OR.push({ m, a, f, id: nama(m) }); });
  const tampak = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, V = new T.Vector3(), W = new T.Vector3(), C = new T.Vector3(), Z = new T.Vector3();
  const orang = D => { let besar = 0, muka = null, luas = 0; const PER = {}; cam.getWorldPosition(C); for (const o of OR) { if (!tampak(o.m)) continue; o.a.getWorldPosition(V); o.f.getWorldPosition(W); const j = V.distanceTo(C), tg = V.distanceTo(W) * 1.18; Z.copy(V).project(cam); if (Z.z > 1 || Math.abs(Z.x) > .95 || Math.abs(Z.y) > 1) continue; const s = tg / (2 * j * Math.tan(cam.fov * Math.PI / 360)); if (s > besar) besar = s;
      const hadap = Z.set(0, 0, 1).transformDirection(o.a.matrixWorld).dot(C.clone().sub(V).normalize()); if (hadap < .35 || s < .35 || s <= luas && !(o.id && s > (PER[o.id] || [0])[0])) continue;
      const p = V.clone().add(new T.Vector3(0, tg * .05, 0).applyQuaternion(o.a.getWorldQuaternion(new T.Quaternion()))).project(cam), px = (p.x + 1) / 2 * w, py = (1 - p.y) / 2 * h, r = Math.max(3, s * h * .035); if (px - r < 0 || px + r > w || py - r < 0 || py + r > h) continue;
      const L = []; for (let y = py - r | 0; y < py + r; y++) for (let x = px - r | 0; x < px + r; x++) { const i = (y * w + x) * 4; L.push((D[i] * .3 + D[i + 1] * .59 + D[i + 2] * .11) / 255); } L.sort((a, b) => a - b); const tr = L[L.length * .75 | 0]; if (o.id && s > (PER[o.id] || [0])[0]) PER[o.id] = [s, tr]; if (s > luas) { luas = s; muka = tr; } }
    return [besar, muka, PER]; };
  window.__lemah = i => { const a = ADEGAN[i][0], z = ADEGAN[i + 1] ? ADEGAN[i + 1][0] : TOTAL, d = Math.min(.35, (z - a) * .2), F = [], O = []; let k0, m00, m01;
    [a + d, a + (z - a) * .3, (a + z) / 2, a + (z - a) * .7, z - d].forEach((t, n) => { SCENE.frame(t); cx.drawImage(REN.domElement, 0, 0, w, h); const D = cx.getImageData(0, 0, w, h).data; F.push(petak(D, false)); O.push(orang(D)); if (n === 0) { k0 = salin(); m00 = mentah(k0); } if (n === 4) { const k1 = salin(); m01 = mentah(k0); const m11 = mentah(k1); SCENE.frame(a + d); window.__d = [m00, m01, mentah(k1), m11]; } });
    return { ad: ADEGAN[i][1], dur: z - a, F, O, dunia: window.__d }; };
};
const G = 18, beda = (p, q) => { let n = 0; for (let k = 0; k < p.length; k += 3) { const d = Math.abs(p[k] - q[k]) + Math.abs(p[k + 1] - q[k + 1]) + Math.abs(p[k + 2] - q[k + 2]), r = (p[k] + p[k + 1] + p[k + 2] + q[k] + q[k + 1] + q[k + 2]) / 2; if (d / (r + .15) > .25) n++; } return n / (p.length / 3); };
const mirip = (p, q) => { const L = x => { const o = []; for (let k = 0; k < x.length; k += 3) o.push(x[k] * .3 + x[k + 1] * .59 + x[k + 2] * .11); const m = o.reduce((a, b) => a + b) / o.length; return o.map(v => v - m); }, a = L(p), b = L(q); let s = 0, u = 0, v = 0; a.forEach((x, i) => { s += x * b[i]; u += x * x; v += b[i] * b[i]; }); return s / Math.sqrt(u * v + 1e-9); };
/* susunan terang-gelap saja menipu (jam besar di tengah = peta di meja): warnanya juga harus sama */
const kembar = (p, q) => Math.max(0, mirip(p, q)) * (1 - beda(p, q));
(async () => {
  const b = await chromium.launch({ args: HALUAN }), H = [];
  const buka = async () => { const p = await b.newPage({ viewport: { width: 270, height: 480 } }); p.on('pageerror', e => console.log('GALAT', e.message.slice(0, 200))); await p.goto('file://' + path.join(K, 'index.html') + '?clean=1'); await p.waitForFunction(() => window.MF && window.MF.ready, null, { timeout: 110000 }); await p.evaluate(PASANG); return p; };
  const p0 = await buka(), info = await p0.evaluate(() => ({ ad: ADEGAN.map((a, i) => [a[1], a[0], ADEGAN[i + 1] ? ADEGAN[i + 1][0] : TOTAL]), dur: TOTAL })), nm = info.ad.map(a => a[0]), asing = (PILIH || []).filter(x => !nm.includes(x)); if (asing.length) throw new Error('adegan tidak ada: ' + asing.join(', '));
  { /* resep kamera yang benar-benar dipanggil kode tiap adegan → resep.json, dibaca cek-alur.py */
    const pakai = await p0.evaluate(() => window.RK && RK.dipakai ? Object.values(RK.dipakai) : []), rs = {}; for (const [k, a, b] of pakai) { const i = info.ad.findIndex(([, x, z]) => (a + b) / 2 >= x && (a + b) / 2 < z); if (i >= 0 && !(rs[i + 1] = rs[i + 1] || []).includes(k)) rs[i + 1].push(k); } fs.writeFileSync(path.join(K, 'resep.json'), JSON.stringify(rs)); }
  /* adegan sebelum yang dipilih ikut dibuka: dibutuhkan untuk membandingkan sudut; begitu juga adegan sesudahnya */
  const perlu = nm.map((_, i) => i).filter(i => !PILIH || [i - 1, i, i + 1].some(j => PILIH.includes(nm[j]))); let ix = 0;
  const hal = [p0]; while (hal.length < Math.min(KERJA, perlu.length)) hal.push(await buka());
  await Promise.all(hal.map(async p => { while (ix < perlu.length) { const i = perlu[ix++]; H[i] = await p.evaluate(i => __lemah(i), i); } })); await b.close();
  const N = nm.map((n, i) => { const x = H[i], y = H[i - 1]; if (!x) return null; const D = x.dunia, mk = x.O.map(o => o[1]).filter(v => v !== null).sort((a, b) => a - b);
    return { ad: n, dur: +x.dur.toFixed(2), beda: beda(x.F[0], x.F[4]), dunia: Math.max(beda(D[0], D[1]), beda(D[2], D[3])), mirip: y ? Math.max(kembar(y.F[2], x.F[2]), kembar(y.F[4], x.F[0])) : null, orang: Math.max(...x.O.map(o => o[0])), muka: mk.length ? mk[mk.length >> 1] : null, wajah: Object.fromEntries([...new Set(x.O.flatMap(o => Object.keys(o[2])))].map(k => { const v = x.O.filter(o => o[2][k]).map(o => o[2][k][1]).sort((a, b) => a - b); return [k, [+v[v.length >> 1].toFixed(3)]]; })) }; }).filter(x => x && (!PILIH || PILIH.includes(x.ad)));
  N.forEach(x => ['beda', 'dunia', 'mirip', 'orang', 'muka'].forEach(k => { if (x[k] !== null) x[k] = +x[k].toFixed(3); }));
  /* patokan tiap orang = nilai tengah mukanya di semua adegan; dua adegan saja = yang lebih terang */
  const biasa = {}; for (const x of N) for (const k in x.wajah) (biasa[k] = biasa[k] || []).push(x.wajah[k][0]); for (const k in biasa) biasa[k] = biasa[k].length > 1 ? biasa[k].sort((a, b) => a - b)[biasa[k].length >> 1] : null;
  for (const x of N) for (const k in x.wajah) { const r = (x.wajah[k][0] + .02) / (biasa[k] + .02); x.wajah[k].push(biasa[k] === null ? null : +Math.max(r, 1 / r).toFixed(2)); }
  const FB = path.join(R, 'motion/batas-lemah.json'), BT = fs.existsSync(FB) ? JSON.parse(fs.readFileSync(FB, 'utf8')).batas : null, T = [], pc = x => (x * 100).toFixed(0) + '%';
  if (BT) for (const x of N) { const t = (jenis, daftar, apa) => T.push({ ad: x.ad, jenis, daftar, apa });
    if (x.muka !== null && x.muka < BT.muka) t('MUKA GELAP', 'GAGAL', `terang muka ${pc(x.muka)}, paling sedikit ${pc(BT.muka)}`);
    for (const [k, [v, r]] of Object.entries(x.wajah)) if (r !== null && BT.wajah && r > BT.wajah) t('MUKA BERUBAH ANTAR ADEGAN', BT.wajahGagal && r > BT.wajahGagal ? 'GAGAL' : 'LEMAH', `muka ${k} ${v < biasa[k] ? 'lebih gelap' : 'lebih terang'} dari biasanya: ${pc(v)}, di adegan lain sekitar ${pc(biasa[k])}`);
    if (x.beda < BT.beda) t('AWAL SAMA DENGAN AKHIR', 'LEMAH', `cuma ${pc(x.beda)} layar yang berubah dari awal ke akhir (batas ${pc(BT.beda)})`); else if (x.dunia < BT.dunia) t('CUMA KAMERA YANG GERAK', 'LEMAH', `isi adegannya cuma berubah ${pc(x.dunia)} (batas ${pc(BT.dunia)})`);
    if (x.mirip !== null && x.mirip > BT.mirip) t('GAMBAR MIRIP ADEGAN SEBELUMNYA', 'LEMAH', `kemiripan ${pc(x.mirip)} (batas ${pc(BT.mirip)})`);
    if (x.orang > 0 && x.orang < BT.orang) t('ORANG TERLALU KECIL', 'LEMAH', `paling besar ${pc(x.orang)} tinggi layar (batas ${pc(BT.orang)})`); }
  if (!PILIH) fs.writeFileSync(path.join(K, 'cek-lemah-petak.json'), JSON.stringify(H.map((x, i) => [nm[i], x.F.map(f => f.map(v => Math.round(v * 1000)))])));   /* dibandingkan gerbang.py: adegan mana yang gambarnya berubah */
  if (!PILIH) fs.writeFileSync(path.join(K, 'cek-lemah.json'), JSON.stringify({ ep: EP, waktu: info.ad, angka: N, temuan: T }, null, 1)); if (A.includes('--angka') || !BT) N.forEach(x => console.log(x.ad.padEnd(10), 'beda', x.beda, 'dunia', x.dunia, 'mirip', x.mirip, 'orang', x.orang, 'muka', x.muka, 'wajah', JSON.stringify(x.wajah)));
  if (A.includes('--json')) console.log('JSON ' + JSON.stringify(T)); else T.forEach(t => console.log(`  ${t.daftar.padEnd(5)} ${t.ad.padEnd(10)} ${t.jenis}: ${t.apa}`)); console.log(`${EP}: ${N.length} adegan diukur, ${T.length} temuan`);
})().catch(e => { console.log('GALAT', e.message.slice(0, 500)); process.exit(2); });
