#!/usr/bin/env node
/* Uji gerak racikan tangga (tools/tripo/racik-gerak.cjs) di halaman galeri: tiap frame (30/dtk) seluruh kulit tokoh dan bendanya diperiksa
   terhadap tangga seukuran klip (sama dengan yang digambar galeri), lalu telapak yang sedang menapak diperiksa tidak bergeser.
     node tools/tripo/uji-tangga.cjs <galeri.html> [klip,klip] [--tokoh 0,1,5]   → tabel; kode keluar 1 kalau ada yang gagal
   Batas: sol masuk tangga/lantai 1,5 cm, bagian badan lain 1,5 cm (sama dengan uji-gerak), bola kaki menapak bergeser 0,6 cm per frame,
   tumit menapak bergeser 0,6 cm per frame. Geser = titik sol yang sama, yang menempel (< 4 mm dari permukaan) di frame ini dan sebelumnya,
   berpindah mendatar; jari yang mulai mengelupas waktu kaki diangkat dan bola kaki yang berguling tidak dihitung. */
const { chromium } = require('playwright'), path = require('path');
const LUNCUR = require('fs').existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};
const [, , HTML, PILIH] = process.argv, ai = process.argv.indexOf('--tokoh'), TOKOH = ai > 0 ? process.argv[ai + 1].split(',').map(Number) : [0];
const BATAS = { sol: 1.5, badan: 1.5, geser: .6 };
(async () => {
  const kerja = async tk => {
    const b = await chromium.launch(LUNCUR), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('file://' + path.resolve(HTML)); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 });
    if (tk) { await p.evaluate(n => __tokoh(n), tk); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 }); }
    const r = await p.evaluate(({ PILIH, BATAS, JEJAK }) => {
      const T = THREE, R = __R, k = R.k, out = [], daftar = PILIH ? PILIH.split(',') : __daftar.filter(n => __K[n] && __K[n].tangga);
      // titik kulit: semua mesh terlihat di tokoh (badan ber-skin + helm, ransel, dll.), dijarangkan; sol = berbobot >50% di Foot/Toe
      const titik = []; __M.updateMatrixWorld(true);
      __M.traverse(m => { if (!m.isMesh || !m.visible) return; let o = m; while (o) { if (!o.visible) return; o = o.parent; } const g = m.geometry, n = g.attributes.position.count, sk = m.isSkinnedMesh;
        const nb = sk ? m.skeleton.bones.map(b => YTGerakLapis.nm(b.name)) : null;
        for (let i = 0; i < n; i += sk ? 3 : 5) { let sol = false, bag = ''; if (sk) { let w = 0, mx = 0; for (let c = 0; c < 4; c++) { const bi = g.attributes.skinIndex.getComponent(i, c), ww = g.attributes.skinWeight.getComponent(i, c); if (/Foot|Toe/.test(nb[bi])) w += ww; if (ww > mx) { mx = ww; bag = nb[bi]; } } sol = w > .5; } titik.push({ m, i, sol, bag: bag || m.name, sisi: sol ? (/^Left/.test(bag) ? 'Left' : 'Right') : '', depan: /Toe/.test(bag) }); } });
      const v = new T.Vector3();
      for (const n of daftar) {
        __pilih(n); __lapis(1); const g = __K[n].tangga, dur = __dur(), N = Math.round(dur * 30) + 1, nk = g.n;
        const kotak = []; for (let j = 1; j <= nk; j++) { const y = g.arah === 'naik' ? j * g.h : (nk - j) * g.h, z0 = (j - 1) * g.d, z1 = j === nk ? z0 + 1.6 : j * g.d; if (y > 0) kotak.push([y, z0, z1]); } if (g.arah !== 'naik') kotak.push([nk * g.h, -1.6, 0]);
        const muka = z => { let y = 0; for (const [yy, z0, z1] of kotak) if (z >= z0 && z < z1) y = Math.max(y, yy); return y; };
        const masuk = (x, y, z) => { if (Math.abs(x) > .5) return Math.max(0, -y); let d = Math.max(0, -y); for (const [yy, z0, z1] of kotak) if (z > z0 && z < z1 && y < yy) d = Math.max(d, Math.min(yy - y, z - z0)); return d; };
        const r = { n, sol: 0, badan: 0, bagBadan: '', tSol: 0, tBadan: 0, geserBola: 0, geserTumit: 0, tGeser: 0, napak: 0 };
        let lalu = {};
        for (let f = 0; f < N; f++) { const t = Math.min(f / 30, dur); __set(t); R.sm.skeleton.update();
          const sentuh = { Left: [9, 9], Right: [9, 9] }, ttk = { Left: [null, null], Right: [null, null] };   // sol terendah di atas permukaan: [belakang, depan] (m) + titiknya
          for (const q of titik) { q.m.getVertexPosition(q.i, v); v.applyMatrix4(q.m.matrixWorld).multiplyScalar(k); q.p = v.clone(); const d = masuk(v.x, v.y, v.z) * 100;
            if (q.sol) { const e = sentuh[q.sisi], hh = v.y - muka(v.z), c = q.depan ? 1 : 0; if (hh < e[c]) { e[c] = hh; ttk[q.sisi][c] = q; } }
            if (q.sol) { if (d > r.sol) { r.sol = d; r.tSol = t; r.bagSol = q.bag; } } else if (d > r.badan) { r.badan = d; r.tBadan = t; r.bagBadan = q.bag; } }
          // geser = titik sol yang sama (yang terendah di frame sebelumnya) berpindah mendatar selagi menapak; berguling di bola kaki tidak dihitung geser
          for (const s of ['Left', 'Right']) { const L0 = lalu[s], bl = L0 && L0.qb ? L0.qb.p : new T.Vector3(), tm = L0 && L0.qt ? L0.qt.p : new T.Vector3();
            const hb = sentuh[s][1], ht = sentuh[s][0];   // bola kaki menapak = sol depan < 0,8 cm dari permukaan; tumit = sol belakang
            const L = lalu[s]; if (L) { if (hb < .008) r.napak++; const nb = L0 && L0.qb ? L0.qb.p.y - muka(L0.qb.p.z) : 9; if (L.hb < .004 && nb < .004) { const d = Math.hypot(bl.x - L.bl.x, bl.z - L.bl.z) * 100; if (d > r.geserBola) { r.geserBola = d; r.tBola = t; r.sBola = s; } }
              const nt = L0 && L0.qt ? L0.qt.p.y - muka(L0.qt.p.z) : 9; if (L.ht < .004 && nt < .004) { const d = Math.hypot(tm.x - L.tm.x, tm.z - L.tm.z) * 100; if (d > r.geserTumit) { r.geserTumit = d; r.tTumit = t; r.sTumit = s; } } }
            if (JEJAK && JEJAK[0] === n && JEJAK[1] === s && t >= +JEJAK[2] && t <= +JEJAK[3]) r.jejak = (r.jejak || '') + t.toFixed(2) + ' depan ' + (hb * 100).toFixed(1) + ' @' + (ttk[s][1] ? [ttk[s][1].p.x, ttk[s][1].p.y, ttk[s][1].p.z].map(x => (x * 100).toFixed(1)) : '') + ' i' + (ttk[s][1] && ttk[s][1].i) + ' | lama→kini ' + (L0 && L0.bl ? [L0.bl.z * 100, bl.z * 100].map(x => x.toFixed(1)).join('→') : '') + '\n';
            lalu[s] = { bl: ttk[s][1] && ttk[s][1].p, tm: ttk[s][0] && ttk[s][0].p, hb, ht, qb: ttk[s][1], qt: ttk[s][0] }; } }
        r.gagal = [r.sol > BATAS.sol && 'sol', r.badan > BATAS.badan && 'badan', (r.geserBola > BATAS.geser || r.geserTumit > BATAS.geser) && 'geser', r.napak < N * .5 && 'tidak-menapak'].filter(Boolean);
        out.push(r);
      }
      return out;
    }, { PILIH, BATAS, JEJAK: process.env.JEJAK ? process.env.JEJAK.split('/') : null });
    await b.close(); return r.map(x => ({ ...x, tk }));
  };
  const hasil = (await Promise.all(TOKOH.map(kerja))).flat(), f = x => (typeof x === 'number' ? x.toFixed(1) : String(x)).padStart(7);
  console.log('tokoh gerak'.padEnd(26) + '  sol masuk @t (tulang)   badan masuk @t (bagian)   geser bola cm/frame @t   geser tumit @t   frame menapak  gagal');
  for (const r of hasil) { if (r.jejak) console.log(r.jejak); } for (const r of hasil) console.log((r.tk + ' ' + r.n).padEnd(26) + f(r.sol) + ' @' + r.tSol.toFixed(2) + ' (' + (r.bagSol || '') + ')' + f(r.badan) + ' @' + r.tBadan.toFixed(2) + ' (' + r.bagBadan + ')' + f(r.geserBola) + ' @' + (r.tBola || 0).toFixed(2) + ' ' + (r.sBola || '') + f(r.geserTumit) + ' @' + (r.tTumit || 0).toFixed(2) + ' ' + (r.sTumit || '') + f(r.napak) + '  ' + r.gagal.join(','));
  const g = hasil.filter(r => r.gagal.length); console.log(`\n${hasil.length - g.length}/${hasil.length} lulus`); process.exit(g.length ? 1 : 0);
})();
