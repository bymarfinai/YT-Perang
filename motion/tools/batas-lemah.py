#!/usr/bin/env python3
"""Hitung batas adegan LEMAH dan MUKA GELAP dari episode yang disetujui user (039, 041-053), simpan di motion/batas-lemah.json.
Pakai: motion/tools/siapkan.sh dan node motion/tools/cek-lemah.cjs untuk tiap episodenya dulu, lalu  python3 motion/tools/batas-lemah.py
Aturannya: LEMAH = lebih buruk dari 9 di antara 10 adegan yang disetujui (gambar mirip: 97 di antara 100, karena ukurannya kasar dan tidak sejalan dengan nilai juri lama); MUKA GELAP = lebih gelap dari 98 di antara 100 muka yang disetujui (karena itu wajib dibetulkan). MUKA BERUBAH: LEMAH di 90, GAGAL di 98 di antara 100."""
import glob, json, os
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); H, EPS = [], []
for f in sorted(glob.glob(f'{R}/output/mf/*/cek-lemah.json')):
    d = json.load(open(f)); n = int(d['ep'][:3]) if d['ep'][:3].isdigit() else 0
    if n == 39 or 41 <= n <= 53: H += d['angka']; EPS.append(d['ep'][:3])
if len(EPS) < 14: raise SystemExit(f'baru {len(EPS)} dari 14 episode yang diukur: {", ".join(EPS)}')
def q(k, p, S=lambda x: True): v = sorted(x[k] for x in H if x[k] is not None and S(x)); return round(v[min(len(v) - 1, int(p * len(v)))], 3)
W = sorted(v[1] for x in H for v in x['wajah'].values() if v[1] is not None); w = lambda p: W[min(len(W) - 1, int(p * len(W)))]
B = {'beda': q('beda', .1), 'dunia': q('dunia', .1), 'mirip': q('mirip', .97), 'orang': q('orang', .1, lambda x: x['orang'] > 0), 'muka': q('muka', .02), 'wajah': w(.9), 'wajahGagal': w(.98)}
json.dump({'dari': EPS, 'adegan': len(H), 'batas': B}, open(f'{R}/motion/batas-lemah.json', 'w'), indent=1); print(len(H), 'adegan', B)
