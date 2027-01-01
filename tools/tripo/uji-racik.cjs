#!/usr/bin/env node
/* Uji gerak racikan (tools/tripo/racik-gerak.cjs) di halaman galeri. Tiap frame (30/dtk) seluruh kulit tokoh dan bendanya diperiksa terhadap
   lantai, tangga seukuran klip, benda klip (meta 'benda': kotak/silinder/bola, diam atau bergerak), dan tokoh pasangan (meta 'pasangan',
   didekati kapsul per tulang); lalu telapak yang menapak diperiksa tidak bergeser (klip berulang: laju klip ditambahkan dulu).
     node tools/tripo/uji-racik.cjs <galeri.html> [klip,klip] [--tokoh 0,1,5] [--rinci]   → tabel; kode keluar 1 kalau ada yang gagal
   Batas sama dengan uji-tangga.cjs: sol 1,5 cm, badan 1,5 cm, orang 1,5 cm, geser 0,6 cm per frame (titik sol yang sama, menempel < 4 mm di dua frame).
   Badan sendiri (sama dengan uji-gerak.cjs): lengan masuk badan (diri) 1,5 cm, tangan masuk kepala 1,5 cm, tangan masuk paha 2,5 cm.
   Sentuhan yang memang ceritanya ditulis di klip: meta.sentuhDiri ['kepala'|'paha'|'diri']; klip stok lama di racik/pengecualian.json.
   Pengecualian yang disengaja ditulis di klipnya: benda.abaikan (regex tulang yang boleh menyentuh benda itu, mis. tangan yang menggenggam),
   meta.sentuh (regex tulang tokoh yang boleh menyentuh pasangan), meta.lubang [[x0,x1,z0,z1]] (lantai tidak ada, mis. parit). */
const { chromium } = require('playwright'), path = require('path');
const LUNCUR = require('fs').existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};
const arg = process.argv.slice(2).filter((x, i, a) => !x.startsWith('--') && !(a[i - 1] || '').startsWith('--')), [HTML, PILIH] = arg, ai = process.argv.indexOf('--tokoh'), TOKOH = ai > 0 ? process.argv[ai + 1].split(',').map(Number) : [0];
const BATAS = { sol: 1.5, badan: 1.5, orang: 1.5, geser: .6, diri: 1.5, kepala: 1.5, paha: 2.5 };   // diri/kepala/paha: sama dengan uji-gerak.cjs
const KECUALI = (() => { try { return require('./racik/pengecualian.json'); } catch (e) { return {}; } })();   // klip stok lama yang sudah disetujui dengan sentuhan disengaja
const RINCI = process.argv.includes('--rinci');   // --rinci: tulis juga titik kulit terdalam (meter) di kolom badan
(async () => {
  const kerja = async tk => {
    const b = await chromium.launch(LUNCUR), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + path.resolve(HTML)); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 });
    if (tk) { await p.evaluate(n => __tokoh(n), tk); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 }); }
    const daftar = PILIH ? PILIH.split(',') : await p.evaluate(() => __daftar.filter(n => __K[n] && __K[n].kakiTetap)), out = [];
    for (const n of daftar) { await p.evaluate(n => __pilih(n), n); if (await p.evaluate(n => !!__K[n].pasangan, n)) await p.waitForFunction(() => window.__pasangan && __pasangan() && (!window.__pasanganSemua || __pasanganSemua()), null, { timeout: 60000 });
      out.push(await p.evaluate(({ n, BATAS, RINCI, KECUALI }) => {
      const T = THREE, R = __R, k = R.k, KL = __K[n], v = new T.Vector3();
      const titik = []; __M.updateMatrixWorld(true); if (window.__bantuKini) __bantuKini();
      const indukBantu = n => n.replace(/^(Left|Right)Bantu(\w+)$/, (_, s, x) => s + ({ Lutut: 'Leg', MataKaki: 'Foot', Pinggul: 'UpLeg', Siku: 'ForeArm', Pergelangan: 'ForeArm' }[x]));   // tulang koreksi (engine/sendi-bantu.js) dihitung sebagai tulang aslinya; nama bagian diambil dari kulit asalnya
      __M.traverse(m => { if (!m.isMesh || !m.visible || !(m.layers.mask & 1)) return; let o = m; while (o) { if (!o.visible) return; o = o.parent; } const g = m.geometry, nn = g.attributes.position.count, sk = m.isSkinnedMesh, asal = m.userData.asal && m.userData.asal.isSkinnedMesh ? m.userData.asal : m, ga = asal.geometry, nb = sk ? asal.skeleton.bones.map(b => indukBantu(YTGerakLapis.nm(b.name))) : null, ix = g.index, pakai = ix ? new Set(ix.array) : null;   // pakai: titik yang sudah tidak dipakai segitiga mana pun (ransel, helm yang dilepas dari tokoh) tidak kelihatan, jadi tidak diuji
        for (let i = 0; i < nn; i += sk ? 3 : 5) { if (pakai && !pakai.has(i)) continue; let sol = false, bag = ''; if (sk) { let w = 0, mx = 0; for (let c = 0; c < 4; c++) { const bi = ga.attributes.skinIndex.getComponent(i, c), ww = ga.attributes.skinWeight.getComponent(i, c); if (/Foot|Toe/.test(nb[bi])) w += ww; if (ww > mx) { mx = ww; bag = nb[bi]; } } sol = w > .5; } titik.push({ m, i, sol, bag: bag || m.name, sisi: sol ? (/^Left/.test(bag) ? 'Left' : 'Right') : '', depan: /Toe/.test(bag) }); } });
      // jarak bertanda ke permukaan (m): negatif = masuk. Lantai y = 0 (kecuali lubang), tangga, benda
      const kotakT = []; if (KL.tangga) { const g = KL.tangga, nk = g.n; for (let j = 1; j <= nk; j++) { const y = g.arah === 'naik' ? j * g.h : (nk - j) * g.h, z0 = (j - 1) * g.d, z1 = j === nk ? z0 + 1.6 : j * g.d; if (y > 0) kotakT.push({ bentuk: 'kotak', u: [g.lebar || 1, y, z1 - z0], p: [0, y / 2, (z0 + z1) / 2] }); } if (g.arah !== 'naik') kotakT.push({ bentuk: 'kotak', u: [g.lebar || 1, nk * g.h, 1.6], p: [0, nk * g.h / 2, -.8] }); }
      const benda = [...kotakT, ...(KL.benda || [])].map(b => ({ ...b, re: b.abaikan ? new RegExp(b.abaikan) : null }));
      const sdfB = (b, P, f) => { const pos = f ? new T.Vector3(f[0], f[1], f[2]) : new T.Vector3(...(b.p || [0, 0, 0])), q = f ? new T.Quaternion(f[3], f[4], f[5], f[6]) : new T.Quaternion(...(b.q || [0, 0, 0, 1])), L = P.clone().sub(pos).applyQuaternion(q.clone().invert()), u = b.u || [.1, .1, .1];
        if (b.bentuk === 'bola') return L.length() - u[0];
        if (b.bentuk === 'silinder') { const dr = Math.hypot(L.x, L.z) - u[0], dy = Math.abs(L.y) - u[1] / 2; return Math.min(Math.max(dr, dy), 0) + Math.hypot(Math.max(dr, 0), Math.max(dy, 0)); }
        const dx = Math.abs(L.x) - u[0] / 2, dy = Math.abs(L.y) - u[1] / 2, dz = Math.abs(L.z) - u[2] / 2; return Math.min(Math.max(dx, dy, dz), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0)); };
      const lubang = KL.lubang || [], lantai = P => lubang.some(([x0, x1, z0, z1]) => P.x > x0 && P.x < x1 && P.z > z0 && P.z < z1) ? 9 : P.y;
      let kena = ''; const sdf = (P, t, bag) => { let d = lantai(P), d2 = 9; kena = 'lantai'; benda.forEach((b, i) => { if (b.uji === false) return; const f = b.f ? b.f[Math.min(b.f.length - 1, Math.round(t * 30))] : null, x = sdfB(b, P, f); if (b.re && b.re.test(bag)) { d2 = Math.min(d2, x); return; } if (x < d) { d = x; kena = 'benda' + i; } }); return [d, Math.min(d, d2)]; };
      // pasangan: kapsul per tulang
      const KP = [['Hips', 'Spine2', .13], ['Spine2', 'Neck', .14], ['Neck', 'Head', .06], ['LeftUpLeg', 'LeftLeg', .075], ['RightUpLeg', 'RightLeg', .075], ['LeftLeg', 'LeftFoot', .05], ['RightLeg', 'RightFoot', .05], ['LeftArm', 'LeftForeArm', .045], ['RightArm', 'RightForeArm', .045], ['LeftForeArm', 'LeftHand', .038], ['RightForeArm', 'RightHand', .038]];
      const MS = KL.pasangan ? (window.__pasanganSemua ? __pasanganSemua() : [__pasangan()]) : null, M2 = MS && MS[0], TB = (MS || []).map(M => { const tb = {}; M.traverse(o => { if (o.isBone) tb[YTGerakLapis.nm(o.name)] = o; }); return tb; });   // satu atau lebih tokoh pasangan
      const reS = KL.sentuh ? new RegExp(KL.sentuh) : null, kaps = () => TB.flatMap((tb2, ip) => KP.map(([a, b2, r]) => [tb2[a].getWorldPosition(new T.Vector3()).multiplyScalar(k), tb2[b2].getWorldPosition(new T.Vector3()).multiplyScalar(k), r, (ip ? ip + ':' : '') + a]).concat([[tb2.Head.getWorldPosition(new T.Vector3()).multiplyScalar(k).add(new T.Vector3(0, .09, 0)), tb2.Head.getWorldPosition(new T.Vector3()).multiplyScalar(k).add(new T.Vector3(0, .09, 0)), .1, (ip ? ip + ':' : '') + 'Head']]));
      const dKap = (P, [a, b2, r]) => { const ab = b2.clone().sub(a), u = Math.max(0, Math.min(1, P.clone().sub(a).dot(ab) / (ab.lengthSq() || 1))); return P.distanceTo(a.clone().addScaledVector(ab, u)) - r; };
      const dur = __dur(), N = Math.round(dur * 30) + 1, laju = KL.jenis === 'siklus' && KL.laju ? new T.Vector3(...KL.laju) : null;
      const r = { n, diri: 0, kepala: 0, paha: 0, tDiri: 0, tKepala: 0, tPaha: 0, sol: 0, badan: 0, orang: 0, bagBadan: '', bagOrang: '', tSol: 0, tBadan: 0, tOrang: 0, geserBola: 0, geserTumit: 0, napak: 0 };
      let lalu = {}; const kulit = new Set(titik.map(q => q.m.skeleton).filter(Boolean));
      for (let fr = 0; fr < N; fr++) { const t = Math.min(fr / 30, dur), u = __set(t) || {}; if ((u.lenganMasuk || 0) > r.diri) { r.diri = u.lenganMasuk; r.tDiri = t; } if ((u.tanganKepala || 0) > r.kepala) { r.kepala = u.tanganKepala; r.tKepala = t; } if ((u.tanganKaki || 0) > r.paha) { r.paha = u.tanganKaki; r.tPaha = t; } R.sm.skeleton.update(); if (window.__bantuKini) { __bantuKini(); for (const s of kulit) s.update(); } const geser = laju ? laju.clone().multiplyScalar(t / dur) : null, K2 = M2 ? kaps() : null;
        const sentuh = { Left: [9, 9], Right: [9, 9] }, ttk = { Left: [null, null], Right: [null, null] };
        for (const q of titik) { q.m.getVertexPosition(q.i, v); v.applyMatrix4(q.m.matrixWorld).multiplyScalar(k); q.p = v.clone(); if (geser) q.p.add(geser); const [dd, dAll] = sdf(v, t, q.bag), d = -dd * 100;
          if (q.sol) { const e = sentuh[q.sisi], c = q.depan ? 1 : 0; if (dAll < e[c]) { e[c] = dAll; ttk[q.sisi][c] = q; } if (d > r.sol) { r.sol = d; r.tSol = t; r.bagSol = q.bag + (RINCI ? '/' + kena + ' di ' + v.toArray().map(x => x.toFixed(3)) : ''); } }
          else if (d > r.badan) { r.badan = d; r.tBadan = t; r.bagBadan = q.bag + '/' + kena + (RINCI ? ' di ' + v.toArray().map(x => x.toFixed(3)) : ''); }
          if (K2 && !(reS && reS.test(q.bag))) for (const c of K2) { const x = -dKap(v, c) * 100; if (x > r.orang) { r.orang = x; r.tOrang = t; r.bagOrang = q.bag + '→' + c[3]; } } }
        for (const s of ['Left', 'Right']) { const L0 = lalu[s], hb = sentuh[s][1], ht = sentuh[s][0], qb = ttk[s][1], qt = ttk[s][0];
          if (L0) { if (hb < .008) r.napak++; const dist = q => q ? Math.abs(sdf(q.p.clone().sub(geser || new T.Vector3()), t, q.bag)[1]) : 9;
            if (L0.hb < .004 && L0.qb && dist(L0.qb) < .004) { const d = Math.hypot(L0.qb.p.x - L0.bl.x, L0.qb.p.z - L0.bl.z) * 100; if (d > r.geserBola) { r.geserBola = d; r.tBola = t; r.sBola = s + (RINCI ? '/' + kena + ' di ' + L0.qb.p.toArray().map(x => x.toFixed(3)) : ''); } }
            if (L0.ht < .004 && L0.qt && dist(L0.qt) < .004) { const d = Math.hypot(L0.qt.p.x - L0.tm.x, L0.qt.p.z - L0.tm.z) * 100; if (d > r.geserTumit) { r.geserTumit = d; r.tTumit = t; r.sTumit = s + (RINCI ? '/' + kena + ' di ' + L0.qt.p.toArray().map(x => x.toFixed(3)) : ''); } } }
          lalu[s] = { bl: qb && qb.p.clone(), tm: qt && qt.p.clone(), hb, ht, qb, qt }; } }
      const tanpaPijak = KL.tanpaPijak, boleh = [...(KL.sentuhDiri || []), ...(KECUALI[n.replace(/^tripo:/, '')] || {}).boleh || []];   // meta.sentuhDiri: ['kepala'] / ['paha'] / ['diri'] untuk sentuhan yang memang ceritanya (bercukur, makan, tangan di paha)   // klip yang memang tidak menapak (berbaring, digendong, berkuda): syarat menapak tidak dipakai
      r.gagal = [r.sol > BATAS.sol && 'sol', r.badan > BATAS.badan && 'badan', r.orang > BATAS.orang && 'orang', (r.geserBola > BATAS.geser || r.geserTumit > BATAS.geser) && 'geser', !tanpaPijak && r.napak < N * .5 && 'tidak-menapak', ...['diri', 'kepala', 'paha'].filter(x => r[x] > BATAS[x] && !boleh.includes(x))].filter(Boolean);
      return r; }, { n, BATAS, RINCI, KECUALI })); }
    await b.close(); return out.map(x => ({ ...x, tk }));
  };
  const hasil = (await Promise.all(TOKOH.map(kerja))).flat(), f = x => (typeof x === 'number' ? x.toFixed(1) : String(x)).padStart(7);
  console.log('tokoh gerak'.padEnd(30) + 'diri  kep  paha    sol masuk @t (tulang)   badan masuk @t (bagian)   orang masuk @t   geser bola @t   geser tumit @t   menapak  gagal');
  for (const r of hasil) console.log((r.tk + ' ' + r.n).padEnd(30) + f(r.diri).slice(2) + f(r.kepala).slice(2) + f(r.paha).slice(2) + '  ' + f(r.sol) + ' @' + r.tSol.toFixed(2) + ' (' + (r.bagSol || '') + ')' + f(r.badan) + ' @' + r.tBadan.toFixed(2) + ' (' + r.bagBadan + ')' + f(r.orang) + ' @' + r.tOrang.toFixed(2) + ' (' + r.bagOrang + ')' + f(r.geserBola) + ' @' + (r.tBola || 0).toFixed(2) + ' ' + (r.sBola || '') + f(r.geserTumit) + ' @' + (r.tTumit || 0).toFixed(2) + ' ' + (r.sTumit || '') + f(r.napak) + '  ' + r.gagal.join(','));
  const g = hasil.filter(r => r.gagal.length); console.log(`\n${hasil.length - g.length}/${hasil.length} lulus`); process.exit(g.length ? 1 : 0);
})();
