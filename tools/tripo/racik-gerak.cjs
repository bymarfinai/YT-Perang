#!/usr/bin/env node
/* Racik gerak baru dari klip Tripo yang sudah ada (tanpa kredit Tripo): resep di tools/tripo/racik/*.js dijalankan di halaman galeri,
   hasilnya dipanggang ke format yang sama dengan tools/tripo/padat.mjs → assets/gerak/tripo/<nama>.json, jadi langsung terbaca galeri,
   uji-gerak.cjs, dan panggang-tokoh.cjs. Label dan kelompoknya tetap ditulis di tools/tripo/preset.json (bagian preset, dengan "racik").
     node tools/tripo/racik-gerak.cjs [nama,nama]        (tanpa nama = semua resep di RESEP)
   Klip racikan yang kakinya sudah diletakkan sendiri (tangga) membawa "kakiTetap": lapisan kaki galeri (lantai datar) tidak dipasang lagi,
   dan "tangga": {arah, n, h, d} = ukuran tangga yang dipakai (meter): galeri menggambarnya, adegan harus memakai tangga seukuran itu. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), zlib = require('zlib'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), OUT = process.env.YT_GERAK ? path.resolve(process.env.YT_GERAK) : path.join(ROOT, 'assets/gerak/tripo'), LUNCUR = fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};
// nama: [berkas resep, fungsi, opsi]
// nama: [berkas resep, fungsi, opsi, klip bahan tambahan]. Resep baru memakai alat bersama racik/alat.js (window.__RK), dimuat lebih dulu.
const RESEP = {
  'naik_tangga': ['tangga.js', '__racikTangga', { arah: 'naik', n: 6, h: .17, d: .28 }],
  'turun_tangga': ['tangga.js', '__racikTangga', { arah: 'turun', n: 6, h: .17, d: .28 }],
  ...require('./racik/daftar.cjs'),
};
const BAHAN = ['tripo:walk', 'tripo:idle'];

function padatkan(r) {   // sama dengan padat.mjs: rotasi int16 selisih antar-frame (per tulang, per komponen) + pinggul float32, gzip
  const n = r.n, nb = r.tulang.length, q = new Int16Array(nb * n * 4); let o = 0;
  for (let b = 0; b < nb; b++) for (let i = 0; i < 4; i++) { let lalu = 0; for (let t = 0; t < n; t++) { const x = Math.round(r.q[(b * n + t) * 4 + i] * 32767); q[o++] = x - lalu; lalu = x; } }
  const P = Float32Array.from(r.h), isi = Buffer.concat([Buffer.from(q.buffer), Buffer.from(P.buffer)]);
  const pindah = Math.hypot(P[(n - 1) * 3] - P[0], P[(n - 1) * 3 + 1] - P[1], P[(n - 1) * 3 + 2] - P[2]);
  const hasil = { n, fps: r.fps, jenis: (r.meta && r.meta.jenis) || 'sekali', beda: 0, pindah: +pindah.toFixed(2), tulang: r.tulang, pinggul: r.pinggul, kakiTetap: true, tangga: r.tangga };
  if (r.meta) { const { jenis, ...m } = r.meta; Object.assign(hasil, m); if (hasil.jenis === 'siklus' && hasil.laju) hasil.pindah = 0; }
  hasil.d = zlib.gzipSync(isi, { level: 9 }).toString('base64'); return hasil;
}

(async () => {
  const pilih = process.argv[2] ? process.argv[2].split(',') : Object.keys(RESEP), tmp = path.join(ROOT, process.env.YT_TMP || 'output/racik'); fs.mkdirSync(tmp, { recursive: true });
  const G = path.join(tmp, 'galeri-bahan.html');
  const bahan = new Set(BAHAN); for (const n of pilih) for (const x of RESEP[n][3] || []) bahan.add(x);
  execFileSync('node', [path.join(ROOT, 'tools/tripo/galeri-tripo.mjs'), '--klip', ['⚔angkat-bidik-tembak', ...bahan].join(','), '--out', G], { stdio: 'ignore' });
  const b = await chromium.launch(LUNCUR), BUTUH = { 'rebah.js': ['usung.js'], 'parasut.js': ['usung.js'], 'hentak.js': ['usung.js'], 'kapal.js': ['usung.js'], 'senjata.js': ['usung.js', 'kapal.js'], 'tank.js': ['usung.js', 'kapal.js'] };   // resep yang memakai alat tangan (pegang, siku bebas) dari usung.js
  const buka = async n => { const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); if (process.env.LOG) p.on('console', m => console.log('LOG', m.text()));
  await p.goto('file://' + G); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 });
  await p.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'racik/alat.js'), 'utf8') });
  for (const f of [...(BUTUH[RESEP[n][0]] || []), RESEP[n][0]]) await p.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'racik', f), 'utf8') });
  for (const f of ['../manusia.js', 'manusiakan.js']) await p.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'racik', f), 'utf8') });
  return p; };   // satu halaman baru tiap klip: hasilnya tidak tergantung klip yang diracik sebelumnya
  for (const n of pilih) { const [, fn, opsi] = RESEP[n], p = await buka(n); const r = await p.evaluate(([fn, o, mn]) => { const r = fn.split('.').reduce((a, x) => a[x], window)(o); return mn ? __manusiakan(r) : r; }, [fn, opsi, !process.env.TANPA_MANUSIA]);
    fs.writeFileSync(path.join(OUT, n + '.json'), JSON.stringify(padatkan(r)) + '\n');
    console.log(n.padEnd(16), r.n + ' frame', r.dur + ' dtk', 'tungkai kurang ' + r.sisa + ' cm', r.turunMaks != null ? 'pinggul diturunkan maks ' + r.turunMaks + ' cm' : '', r.catat || '', r.manusia || '', r.sisaSendi ? '| SENDI ' + r.sisaSendi : ''); if (process.env.DIAG && r.diag && !r.kunci) console.log(JSON.stringify(r.diag)); if (process.env.DIAG && r.kunci) console.log(JSON.stringify(r.diag), JSON.stringify(r.langkah), JSON.stringify(r.kunci.map(x=>x.map(v=>+v.toFixed(2))))); await p.close(); }
  await b.close();
  // label galeri: resep dengan info {k, nama, catatan} dicatat di preset.json (bagian preset, dengan "racik")
  // satu baris per preset (format berkas dipertahankan): ganti baris lama, atau sisipkan sesudah klip racikan terakhir
  const PF = path.join(ROOT, 'tools/tripo/preset.json'), L = fs.readFileSync(PF, 'utf8').split('\n'); let ubah = 0;
  const bar = v => JSON.stringify(v).replace(/^\{/, '{ ').replace(/\}$/, ' }').replace(/","/g, '", "').replace(/":"/g, '": "');
  for (const n of pilih) { const inf = RESEP[n][4]; if (!inf) continue; const v = bar({ k: inf.k, nama: inf.nama, racik: RESEP[n][0], catatan: inf.catatan }), i = L.findIndex(x => x.startsWith('    "' + n + '": '));
    if (i >= 0) { const baru = '    "' + n + '": ' + v + (L[i].trimEnd().endsWith(',') ? ',' : ''); if (L[i] !== baru) { L[i] = baru; ubah = 1; } continue; }
    let j = -1; L.forEach((x, k) => { if (/^    "[^"]+": \{.*"racik":/.test(x)) j = k; }); L.splice(j + 1, 0, '    "' + n + '": ' + v + ','); ubah = 1; }
  if (ubah) { JSON.parse(L.join('\n')); fs.writeFileSync(PF, L.join('\n')); }
})();
