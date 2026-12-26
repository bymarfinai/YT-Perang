#!/usr/bin/env python3
"""Naikkan volume SFX tanpa menutupi narator dan tanpa suara pecah. Langkah terakhir, sesudah sfx-heboh.sh.
Pakai: python motion/tools/sfx-naik.py <EP> <sfx-heboh.wav> <keluar.mp3> [naik_dB=3] [target_dB=3] [mulai VO=0.4]   (butuh numpy + scipy + ffmpeg)
  1. semua efek naik naik_dB; nada 350 Hz ke atas (tempat suara orang) tidak ikut naik selama kata diucapkan, dentum rendah tetap ikut
  2. kata yang masih kalah: efeknya minggir lagi (paling banyak 7 dB) hanya selama kata itu, sampai narator menang target_dB
  3. pembatas mengikuti narator: jumlah SFX + narator dijaga di bawah 0,9 sebelum jadi mp3, jadi tidak pecah; di sela kata efek boleh lebih tinggi
Masih ada sampel di atas 1 (mp3 menambah sedikit)? Ulangi dengan PLAFON=.90 di depan perintah (bawaan .94).
Sesudahnya ukur dengan cek-campur.py."""
import json, os, subprocess, sys
import numpy as np
from scipy.ndimage import maximum_filter1d, minimum_filter1d
from scipy.signal import butter, sosfiltfilt
EP, F, OUT = sys.argv[1:4]; NAIK, TARGET, M = [float(a) for a in (sys.argv[4:7] + ['3', '3', '.4'][len(sys.argv) - 4:])]
R = f'output/mf/{EP}/'; SR = 44100
def baca(f, ch): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', str(SR), '-ac', str(ch), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).T.astype(np.float64)
x = baca(F, 2); n = x.shape[1]; v = np.concatenate([np.zeros(int(M * SR)), baca(R + 'assets/audio/vo.mp3', 1)[0], np.zeros(n)])[:n]
W = json.loads(open(R + 'kata.js').read().split('window.KATA=')[1].rstrip().rstrip(';'))
sar = lambda a, lo, hi: sosfiltfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), a); db = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-6)
halus = lambda e, d: (lambda h: np.convolve(e, h / h.sum(), 'same'))(np.hanning(int(d * SR)))
xb, vb = sar(x.mean(0), 500, 4000), sar(v, 500, 4000); e = np.zeros(n); d = np.zeros(n); akhir = -1
for w in W:
    a, b = int((w['t0'] - .04) * SR), min(n, int((w['t1'] + .03) * SR)); a = max(0, a)
    if b <= a: continue
    if akhir >= 0 and a - akhir < .22 * SR: e[akhir:a] = 1            # sela pendek antar kata ikut turun, supaya volumenya tidak naik-turun cepat
    e[a:b] = 1; akhir = b; kurang = TARGET - (db(vb[a:b]) - db(xb[a:b]))
    if kurang > 0: d[a:b] = np.maximum(d[a:b], min(7, kurang))
G = 10 ** (NAIK / 20); mid = 10 ** (-(NAIK * halus(e, .10) + halus(d, .08)) / 20)
lo = sosfiltfilt(butter(2, 350, fs=SR, output='sos'), x, axis=1); y = (lo + (x - lo) * mid) * G
batas = np.maximum(.25, float(os.environ.get("PLAFON", .94)) - maximum_filter1d(np.abs(v), int(.03 * SR))); g = np.minimum(1, batas / np.maximum(maximum_filter1d(np.abs(y).max(0), int(.004 * SR)), 1e-6))
g = halus(minimum_filter1d(g, int(.015 * SR)), .015); y *= g
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '160k', OUT], input=y.T.astype('<f4').tobytes(), check=True)
sela = halus(e, .1) < .05; k = lambda a: 20 * np.log10(np.sqrt(np.mean(a[:, sela] ** 2)) + 1e-9)
print(f'efek di sela kata naik {k(y) - k(x):.1f} dB | kata yang dibantu {sum(1 for w in W if d[min(n - 1, int((w["t0"] + .03) * SR))] > 0)} | pembatas paling dalam {20 * np.log10(g.min()):.1f} dB')
