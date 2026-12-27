#!/usr/bin/env python3
"""Cek panen: tunjukkan kode di folder episode yang kelihatan bisa dipakai ulang tapi belum masuk kit atau pustaka.
Dipanggil gerbang.sh (hanya peringatan). Pakai: motion/tools/cek-panen.py <EP> [--ketat]  (--ketat: keluar 1 kalau ada temuan)
Yang dicari:
  - fungsi atau konstanta besar di scene.ed / ep.src (>= 600 huruf, atau >= 300 huruf dan memakai THREE/shader) yang namanya belum ada di motion/kit
  - def di sfx.py yang belum ada di motion/kit/suara.py, suasana.py, atau racikan.py; juga tumpukan 4 bunyi ke atas di detik yang sama yang belum jadi fungsi
  - klip racikan di tentara.json (opsi duduk/pegang) — sudah terbaca katalog, cukup diberi nama yang jelas
Panen = SALIN ke motion/kit/<nama>.js (gambar), racikan.py atau suasana.py (bunyi) (penanda /*@KIT nama*/), catat asalnya di kepala berkas, lalu jalankan node katalog/katalog.cjs. Episode yang sudah ditutup tidak diubah."""
import glob, json, os, re, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
EP = sys.argv[1] if len(sys.argv) > 1 else ''
d = (glob.glob(os.path.join(R, 'motion/episodes', EP[:3] + '-*')) or glob.glob(os.path.join(R, 'motion/episodes', EP)) or [None])[0]
if not d: print('cek-panen: folder episode tidak ketemu: ' + EP); sys.exit(0)
kit = ''.join(open(f, errors='ignore').read() for f in glob.glob(os.path.join(R, 'motion/kit/*')) if os.path.isfile(f))
nama_kit = set(re.findall(r'(?:function\s+|const\s+|let\s+|def\s+)([A-Za-z_]\w*)', kit))
src = [p for p in [os.path.join(R, 'output/mf', os.path.basename(d), 'ep.src'), os.path.join(d, 'scene.ed')] if os.path.exists(p)]
temu = []
if src:
    t = open(src[0], errors='ignore').read()
    t = t.split('//@@ISI', 1)[-1] if '//@@ISI' in t else t
    pola = re.compile(r'^(?:function\s+([A-Za-z_]\w*)\s*\(|const\s+([A-Za-z_]\w*)\s*=\s*(?:\(|function|new THREE|\{|\[|[A-Za-z_]\w*\s*=>))', re.M)
    m = list(pola.finditer(t))
    for i, x in enumerate(m):
        n = x[1] or x[2]; isi = t[x.start(): m[i + 1].start() if i + 1 < len(m) else len(t)]
        if n in nama_kit or n in ('ADEGAN', 'TOTAL', 'BIDIKAN', 'SCENE', 'EP', 'PAL', 'FONT', 'SL', 'BOM', 'KR', 'SR', 'RESEP') or n.startswith('_'): continue
        bsr = len(isi) >= 600 or (len(isi) >= 300 and re.search(r'THREE\.|ShaderMaterial|onBeforeCompile|BufferGeometry|CanvasTexture', isi))
        if bsr: temu.append(f'kode  {n:<22} {len(isi):>6} huruf  ({os.path.relpath(src[0], R)})')
sp = os.path.join(d, 'sfx.py')
if os.path.exists(sp):
    for n in re.findall(r'^def\s+(\w+)', open(sp, errors='ignore').read(), re.M):
        if n not in nama_kit and n not in ('main', 'tulis', 'jalan'): temu.append(f'suara {n:<22} (sfx.py) belum ada di suara.py / suasana.py / racikan.py')
    for l in open(sp, errors='ignore').read().split('\n'):   # satu kejadian berlapis yang ditulis langsung
        if re.match(r'\s*(#|def )', l): continue
        for w in set(re.findall(r'\bC\(([A-Za-z_]\w*)', l)):
            if len(re.findall(r'\bC\(' + w + r'\b', l)) >= 4: nm = re.findall(r"'([^']{3,40})'\)", l); temu.append(f"suara lapis {w:<16} (sfx.py) {', '.join(nm[:3])}: kalau bisa dipakai lagi, jadikan fungsi di racikan.py")
tj = os.path.join(d, 'tentara.json')
if os.path.exists(tj):
    try:
        k = [a for a, v in json.load(open(tj)).get('klip', {}).items() if isinstance(v, list) and len(v) > 5 and isinstance(v[5], dict)]
        if k: print(f'cek-panen: {len(k)} klip racikan di tentara.json (sudah masuk katalog sebagai gerak "racikan episode"): ' + ', '.join(k[:8]))
    except Exception: pass
if not temu: print('cek-panen: tidak ada kode besar yang tertinggal di folder episode'); sys.exit(0)
print(f'cek-panen: {len(temu)} calon panen (salin ke motion/kit, lalu node katalog/katalog.cjs; lihat motion/PESAN-SESI.md bagian Selesai):')
for x in temu[:40]: print('  ' + x)
sys.exit(1 if '--ketat' in sys.argv else 0)
