#!/usr/bin/env python3
"""Buat berkas data yang dipakai scene.html hasil siapkan.sh tapi tidak disimpan di repo: tentara-data.js, langit-data.js, alam-data.js.
Tanpa ini episode bertentara stok berhenti dengan "tentara belum dipanggang".  Pakai: data-ep.py <EP>  (dipanggil siapkan.sh)"""
import base64, json, os, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parents[2]; EP = sys.argv[1]; K = R / 'output/mf' / EP; h = (K / 'scene.html').read_text(encoding='utf-8')
b64 = lambda p: base64.b64encode(p.read_bytes()).decode(); src = re.findall(r'<script src="([^":]+)"', h)
if 'langit-data.js' in src:
    a = re.search(r'// langit: (\S+)', h); a = a[1] if a else 'cumulus'
    (K / 'langit-data.js').write_text('window.__LANGIT={' + ','.join(f'{k}:"data:image/webp;base64,{b64(R / "assets/langit" / n)}"' for k, n in (('awan', f'awan-{a}.webp'), ('ombak', 'ombak.webp'), ('buih', 'buih.webp'))) + '};\n')
if 'alam-data.js' in src:
    nm = {'tanah': 'tanah', 'tanahN': 'tanah-n', 'serasah': 'serasah', 'serasahN': 'serasah-n', 'kerikil': 'kerikil', 'kerikilN': 'kerikil-n', 'kulit': 'kulit', 'kulitN': 'kulit-n', 'daun': 'daun'}
    (K / 'alam-data.js').write_text('window.__ALAM={' + ','.join(f'{k}:"data:image/webp;base64,{b64(R / "assets/alam" / (n + ".webp"))}"' for k, n in nm.items()) + '};\n')
if 'tentara-data.js' in src:
    d = K / 'tentara-data.js'; resep = R / 'motion/episodes' / EP / 'tentara.json'
    if not d.exists() or resep.stat().st_mtime > d.stat().st_mtime:
        g = subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()
        subprocess.run(['node', str(R / 'tools/tripo/panggang-tokoh.cjs'), EP], check=True, cwd=R, env={**os.environ, 'NODE_PATH': g}, stdout=subprocess.DEVNULL)
    orang = json.loads(resep.read_text())['orang']; isi = d.read_text(); tak = [n for n in orang if json.dumps(n) + ':{' not in isi]
    if tak: d.unlink(); sys.exit(f'{EP}: orang yang belum jadi dipanggang: {tak}')
hilang = [s for s in src if not (K / s).exists()]
if hilang: sys.exit(f'{EP}: berkas ini dipakai adegan tapi tidak ada: {hilang}')
