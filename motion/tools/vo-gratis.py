#!/usr/bin/env python3
"""Narator Inggris gratis (Kokoro, jalan di mesin sendiri, tanpa kredit). Dipakai 041 dan disetujui user.
Siapkan sekali, DI LUAR repo:
  python3 -m venv ~/kokoro/v && ~/kokoro/v/bin/pip install kokoro-onnx soundfile numpy
  unduh kokoro-v1.0.onnx dan voices-v1.0.bin (rilis "model-files-v1.0" di github.com/thewh1teagle/kokoro-onnx) ke ~/kokoro
Pakai (dari root repo):  ~/kokoro/v/bin/python motion/tools/vo-gratis.py <EP> [--model ~/kokoro] [--suara am_michael] [--laju 1.03] [--jeda .35,.45,…]
Baca episodes/<EP>/narasi.txt (satu paragraf = satu tarikan, dipisah baris kosong), tulis episodes/<EP>/voice.mp3.
Angka ditulis dengan huruf ("nineteen forty two"). Sesudahnya: sejajar-vo.py untuk waktu per kata."""
import argparse, os, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
a = argparse.ArgumentParser(); a.add_argument('ep'); a.add_argument('--model', default='~/kokoro'); a.add_argument('--suara', default='am_michael'); a.add_argument('--laju', type=float, default=1.03); a.add_argument('--jeda', default=''); a.add_argument('--keluar', default='')
o = a.parse_args(); M = os.path.expanduser(o.model); D = f'episodes/{o.ep}'
P = [p.strip().replace('\n', ' ') for p in open(f'{D}/narasi.txt', encoding='utf8').read().split('\n\n') if p.strip()]
J = [float(x) for x in o.jeda.split(',')] if o.jeda else [.6] * len(P); assert len(J) == len(P), f'{len(P)} paragraf tapi {len(J)} jeda'
k = Kokoro(f'{M}/kokoro-v1.0.onnx', f'{M}/voices-v1.0.bin'); out = []
for p, j in zip(P, J):
    x, sr = k.create(p, voice=o.suara, speed=o.laju, lang='en-us'); x = np.trim_zeros(x); out += [x, np.zeros(int(sr * j))]; print(f'{len(x) / sr:5.1f} dtk  {p[:60]}')
K = o.keluar or f'{D}/voice.mp3'
with tempfile.TemporaryDirectory() as t:
    sf.write(f'{t}/v.wav', np.concatenate(out), sr); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{t}/v.wav', '-codec:a', 'libmp3lame', '-b:a', '160k', K], check=True)
print(K, f'{sum(map(len, out)) / sr:.1f} dtk')
