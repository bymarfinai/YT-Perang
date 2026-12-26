#!/usr/bin/env python3
# Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu JPG berjudul nama biasa + tanda BARU/STOK.
# Pakai: python tools/forma/lembar-episode.py <daftar.json> <keluar.jpg> [folder sementara] [nomor,nomor = potret ulang saja yang ini]
# daftar.json: {"judul":…, "lajur":3, "isi":[{"nama":…, "tag":"BARU|STOK", "kunci":"a b", "opsi":["--kamera","…"], "lebar":1}]}
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
D = json.load(open(sys.argv[1])); keluar = sys.argv[2]; tmp = sys.argv[3] if len(sys.argv) > 3 else 'output/lembar'; ulang = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else None; os.makedirs(tmp, exist_ok=True)
AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); W, H, J, JD = 760, 760, 18, 44
def potret(i):
    q = D['isi'][i]; b = f'{tmp}/{i}.jpg'
    if ulang is not None and str(i) not in ulang and os.path.exists(b): return b
    if os.path.exists(b): os.remove(b)
    r = subprocess.run(['node', 'tools/forma/potret.mjs', b, '--orang', '0', '--kotak', str(W * min(2, q.get('lebar', 1))), *q.get('opsi', ['--lihat', 'd34']), *q['kunci'].split()], cwd=AKAR, capture_output=True, text=True, timeout=170)
    if not os.path.exists(b): print('GAGAL', i, q['nama'], (r.stderr or r.stdout)[-300:])
    return b
with ThreadPoolExecutor(3) as ex: F = list(ex.map(potret, range(len(D['isi']))))
try: ft, fj = [ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', n) for n in (23, 40)]
except OSError: ft = fj = ImageFont.load_default()
n = D.get('lajur', 3); baris, sisa = [[]], n
for i, q in enumerate(D['isi']):
    if q.get('lebar', 1) > sisa: baris.append([]); sisa = n
    baris[-1].append(i); sisa -= q.get('lebar', 1)
tinggi = 420; TB = tinggi + JD; X = J + n * (W + J); Y = 90 + len(baris) * (TB + J) + J
im = Image.new('RGB', (X, Y), '#1d1f1c'); d = ImageDraw.Draw(im); d.text((J, 24), D['judul'], font=fj, fill='#f1ead8')
for b, L in enumerate(baris):
    x = J
    for i in L:
        q = D['isi'][i]; w = q.get('lebar', 1); lw = w * W + (w - 1) * J; y = 90 + b * (TB + J)
        if os.path.exists(F[i]):
            g = Image.open(F[i]).convert('RGB'); g = g.crop((0, 22, g.width, g.height)); t = q.get('potong', [0, .5 - (tinggi / H) / 2, 1, .5 + (tinggi / H) / 2]) if w == 1 else q.get('potong', [0, 0, 1, 1]); g = g.crop((int(t[0] * g.width), int(t[1] * g.height), int(t[2] * g.width), int(t[3] * g.height)))
            s = max(lw / g.width, tinggi / g.height); g = g.resize((round(g.width * s), round(g.height * s)), Image.LANCZOS); a, c = (g.width - lw) // 2, (g.height - tinggi) // 2; im.paste(g.crop((a, c, a + lw, c + tinggi)), (x, y))
        baru = q['tag'] == 'BARU'; d.rectangle((x, y + tinggi, x + lw, y + TB), fill='#2b2e29'); d.rectangle((x + 8, y + tinggi + 8, x + 84, y + TB - 8), fill='#c9772b' if baru else '#4f6b58'); d.text((x + 16, y + tinggi + 9), q['tag'], font=ft, fill='#fff'); d.text((x + 98, y + tinggi + 8), q['nama'], font=ft, fill='#f1ead8'); x += lw + J
im.save(keluar, quality=88); print(keluar, im.size)
