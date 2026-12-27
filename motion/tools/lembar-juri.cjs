/* Lembar untuk JURI (tes bisu, motion/PANDUAN.md §12): tiap adegan 3 gambar (awal, tengah, akhir) TANPA subtitle, diberi nomor saja.
     node motion/tools/lembar-juri.cjs <EP> [--par 2] [--adegan 3,7]
   Hasil di output/mf/<EP>/juri/: bisu-1.jpg, bisu-2.jpg … (12 adegan per lembar) resep.json (resep kamera yang dipanggil kode tiap adegan, untuk cek-alur.py), dan kalimat.md (kalimat narator per adegan; juri membukanya SESUDAH menebak). */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const R = path.resolve(__dirname, '../..'), A = process.argv.slice(2), EP = A[0], ops = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : A[i + 1]; }, D = path.join(R, 'output/mf', EP, 'juri');
(async () => {
  fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
  const buka = async () => { const p = await b.newPage({ viewport: { width: 270, height: 480 } }); p.on('pageerror', e => console.log('GALAT', ('' + e).slice(0, 300))); await p.goto('file://' + path.join(R, 'output/mf', EP, 'index.html') + '?clean=1'); await p.waitForFunction(() => window.MF && window.MF.ready, null, { timeout: 120000 }); await p.addStyleTag({ content: '.bisu{display:none!important}' }); await p.evaluate(() => SUB.frasa.forEach(f => f.el.classList.add('bisu'))); return p; };
  const n = Math.max(1, +ops('par', 2)), H = [await buka()];
  const info = await H[0].evaluate(() => ({ ad: ADEGAN.map((a, i) => [a[0], a[1], ADEGAN[i + 1] ? ADEGAN[i + 1][0] : TOTAL]), kata: (window.KATA || []).map(k => [k.t0, k.w]), resep: window.RK && RK.dipakai ? Object.values(RK.dipakai) : [] }));
  const rs = {}; for (const [k, a, b] of info.resep) { const i = info.ad.findIndex(([x, , z]) => (a + b) / 2 >= x && (a + b) / 2 < z); if (i >= 0 && !(rs[i + 1] = rs[i + 1] || []).includes(k)) rs[i + 1].push(k); }
  fs.writeFileSync(path.join(D, 'resep.json'), JSON.stringify(rs));   // adegan → resep kamera yang benar-benar dipanggil kodenya; dibaca cek-alur.py
  const pil = ops('adegan', '') && ops('adegan', '').split(',').map(Number); const L = [];
  let md = `# ${EP}: kalimat narator per adegan (buka SESUDAH menebak dari gambar)\n\n| # | adegan | dtk | kalimat |\n|---|---|---|---|\n`;
  info.ad.forEach(([a, nm, z], i) => { md += `| ${i + 1} | ${nm} | ${(z - a).toFixed(1)} | ${info.kata.filter(k => k[0] >= a - .15 && k[0] < z - .15).map(k => k[1]).join(' ')} |\n`; if (pil && !pil.includes(i + 1)) return; const d = Math.min(.35, (z - a) * .2); [a + d, (a + z) / 2, z - d].forEach((t, k) => L.push([t, `a${String(i + 1).padStart(2, '0')}-${k}.jpg`])); });
  fs.writeFileSync(path.join(D, 'kalimat.md'), md); while (H.length < n) H.push(await buka());
  await Promise.all(H.map(async (p, k) => { for (const [t, f] of L.filter((_, i) => i % n === k)) { await p.evaluate(async t => { const O = window.MF; await (O.seekFrame ? O.seekFrame(t) : O.seek(t)); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }, t); await p.screenshot({ path: path.join(D, f), type: 'jpeg', quality: 88 }); } })); await b.close();
  console.log(execFileSync('python3', ['-c', `
import glob, sys
from PIL import Image, ImageDraw, ImageFont
D = sys.argv[1]; N = sorted({f.split('/')[-1][:3] for f in glob.glob(D + '/a*.jpg')}); w, h, g = 200, 356, 14
try: F = ImageFont.truetype('DejaVuSans-Bold.ttf', 26)
except Exception: F = ImageFont.load_default()
for p in range(0, len(N), 12):
    B = N[p:p + 12]; I = Image.new('RGB', (3 * (3 * w + g), -(-len(B) // 3) * (h + g)), (255, 255, 255)); d = ImageDraw.Draw(I)
    for i, a in enumerate(B):
        x, y = (i % 3) * (3 * w + g), i // 3 * (h + g)
        for k in range(3): I.paste(Image.open(f'{D}/{a}-{k}.jpg').resize((w, h)), (x + k * w, y))
        d.rectangle([x, y, x + 46, y + 32], fill=(0, 0, 0)); d.text((x + 6, y + 1), str(int(a[1:])), fill=(255, 230, 0), font=F)
    I.save(f'{D}/bisu-{p // 12 + 1}.jpg', quality=88); print(f'{D}/bisu-{p // 12 + 1}.jpg')
`, D]).toString().trim());
})().catch(e => { console.log('GALAT', e.message.slice(0, 500)); process.exit(1); });
