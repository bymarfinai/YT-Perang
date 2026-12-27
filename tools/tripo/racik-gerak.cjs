#!/usr/bin/env node
/* Racik gerak baru dari klip Tripo yang sudah ada (tanpa kredit Tripo): resep di tools/tripo/racik/*.js dijalankan di halaman galeri,
   hasilnya dipanggang ke format yang sama dengan tools/tripo/padat.mjs → assets/gerak/tripo/<nama>.json, jadi langsung terbaca galeri,
   uji-gerak.cjs, dan panggang-tokoh.cjs. Label dan kelompoknya tetap ditulis di tools/tripo/preset.json (bagian preset, dengan "racik").
     node tools/tripo/racik-gerak.cjs [nama,nama]        (tanpa nama = semua resep di RESEP)
   Klip racikan yang kakinya sudah diletakkan sendiri (tangga) membawa "kakiTetap": lapisan kaki galeri (lantai datar) tidak dipasang lagi,
   dan "tangga": {arah, n, h, d} = ukuran tangga yang dipakai (meter): galeri menggambarnya, adegan harus memakai tangga seukuran itu. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), zlib = require('zlib'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(ROOT, 'assets/gerak/tripo'), LUNCUR = fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};
// nama: [berkas resep, fungsi, opsi]
const RESEP = {
  'naik_tangga': ['tangga.js', '__racikTangga', { arah: 'naik', n: 6, h: .17, d: .28 }],
  'turun_tangga': ['tangga.js', '__racikTangga', { arah: 'turun', n: 6, h: .17, d: .28 }],
};
const BAHAN = ['tripo:walk', 'tripo:idle'];

function padatkan(r) {   // sama dengan padat.mjs: rotasi int16 selisih antar-frame (per tulang, per komponen) + pinggul float32, gzip
  const n = r.n, nb = r.tulang.length, q = new Int16Array(nb * n * 4); let o = 0;
  for (let b = 0; b < nb; b++) for (let i = 0; i < 4; i++) { let lalu = 0; for (let t = 0; t < n; t++) { const x = Math.round(r.q[(b * n + t) * 4 + i] * 32767); q[o++] = x - lalu; lalu = x; } }
  const P = Float32Array.from(r.h), isi = Buffer.concat([Buffer.from(q.buffer), Buffer.from(P.buffer)]);
  const pindah = Math.hypot(P[(n - 1) * 3] - P[0], P[(n - 1) * 3 + 1] - P[1], P[(n - 1) * 3 + 2] - P[2]);
  return { n, fps: r.fps, jenis: 'sekali', beda: 0, pindah: +pindah.toFixed(2), tulang: r.tulang, pinggul: r.pinggul, kakiTetap: true, tangga: r.tangga, d: zlib.gzipSync(isi, { level: 9 }).toString('base64') };
}

(async () => {
  const pilih = process.argv[2] ? process.argv[2].split(',') : Object.keys(RESEP), tmp = path.join(ROOT, 'output/racik'); fs.mkdirSync(tmp, { recursive: true });
  const G = path.join(tmp, 'galeri-bahan.html');
  execFileSync('node', [path.join(ROOT, 'tools/tripo/galeri-tripo.mjs'), '--klip', ['⚔angkat-bidik-tembak', ...BAHAN].join(','), '--out', G], { stdio: 'ignore' });
  const b = await chromium.launch(LUNCUR), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + G); await p.waitForFunction(() => window.__siap, null, { timeout: 120000 });
  for (const f of new Set(pilih.map(n => RESEP[n][0]))) await p.addScriptTag({ content: fs.readFileSync(path.join(__dirname, 'racik', f), 'utf8') });
  for (const n of pilih) { const [, fn, opsi] = RESEP[n]; const r = await p.evaluate(([fn, o]) => window[fn](o), [fn, opsi]);
    fs.writeFileSync(path.join(OUT, n + '.json'), JSON.stringify(padatkan(r)) + '\n');
    console.log(n.padEnd(16), r.n + ' frame', r.dur + ' dtk', 'tungkai kurang ' + r.sisa + ' cm', 'pinggul diturunkan maks ' + r.turunMaks + ' cm'); if (process.env.DIAG) console.log(JSON.stringify(r.diag), JSON.stringify(r.langkah), JSON.stringify(r.kunci.map(x=>x.map(v=>+v.toFixed(2))))); }
  await b.close();
})();
