#!/usr/bin/env python3
"""Narator Inggris gratis (Kokoro, jalan di mesin sendiri, tanpa kredit). Dipakai 041 dan disetujui user.
Siapkan sekali, DI LUAR repo:
  python3 -m venv ~/kokoro/v && ~/kokoro/v/bin/pip install kokoro-onnx soundfile numpy
  unduh kokoro-v1.0.onnx dan voices-v1.0.bin (rilis "model-files-v1.0" di github.com/thewh1teagle/kokoro-onnx) ke ~/kokoro
Pakai (dari root repo):  ~/kokoro/v/bin/python motion/tools/vo-gratis.py <EP> [--model ~/kokoro] [--suara am_michael] [--laju 1.03] [--jeda .35,.45,…] [--lambat 'all ten torpedoes,=2.2']
Baca episodes/<EP>/narasi.txt (satu paragraf = satu tarikan, dipisah baris kosong), tulis episodes/<EP>/voice.mp3.
--lambat: jeda panjang sesudah potongan kalimat itu, tempat gerak lambat (SERAH-TERIMA §4d no. 19). Volume akhirnya disamakan dengan 042 (−19,7 LUFS, puncak −1,9 dB) supaya ledakan punya ruang.
--ucap 'Nama=IPA': cara baca nama yang salah diucapkan (contoh 058: Matjan, Tutul, Yos). Subtitle tetap memakai ejaan naskah.
Angka ditulis dengan huruf ("nineteen forty two"). Sesudahnya: sejajar-vo.py untuk waktu per kata."""
import argparse, os, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
a = argparse.ArgumentParser(); a.add_argument('ep'); a.add_argument('--model', default='~/kokoro'); a.add_argument('--suara', default='am_michael'); a.add_argument('--laju', type=float, default=1.03); a.add_argument('--jeda', default=''); a.add_argument('--lambat', default=''); a.add_argument('--keluar', default='')
a.add_argument('--ucap', action='append', default=[], help="cara baca nama, IPA: 'Matjan=mˈɑːtʃɑːn' (boleh berulang)")
o = a.parse_args(); M = os.path.expanduser(o.model); D = f'episodes/{o.ep}'
P = [p.strip().replace('\n', ' ') for p in open(f'{D}/narasi.txt', encoding='utf8').read().split('\n\n') if p.strip()]
J = [float(x) for x in o.jeda.split(',')] if o.jeda else [.5] * (len(P) - 1) + [.2]; assert len(J) == len(P), f'{len(P)} paragraf tapi {len(J)} jeda'
if o.lambat:   # potong paragrafnya di sana, beri jeda panjang
    f, d = o.lambat.rsplit('=', 1); n = [i for i, p in enumerate(P) if f in p]; assert len(n) == 1, f'"{f}" ada di {len(n)} paragraf'
    i = n[0]; x, y = P[i].split(f, 1)
    if y.strip(): P[i:i + 1] = [x + f, y.strip()]; J[i:i + 1] = [float(d), J[i]]
    else: J[i] = float(d)   # potongannya di ujung paragraf
k = Kokoro(f'{M}/kokoro-v1.0.onnx', f'{M}/voices-v1.0.bin'); out = []
for p, j in zip(P, J):
    f = k.tokenizer.phonemize(p, 'en-us')
    for u in o.ucap:
        w, b = u.split('=', 1); lama = k.tokenizer.phonemize(w, 'en-us').strip()
        if w in p: assert lama in f, f'{w}: {lama} tidak ada di {f}'; f = f.replace(lama, b)
    x, sr = k.create(f, voice=o.suara, speed=o.laju, lang='en-us', is_phonemes=True); x = np.trim_zeros(x); out += [x, np.zeros(int(sr * j))]; print(f'{len(x) / sr:5.1f} dtk  {p[:60]}')
K = o.keluar or f'{D}/voice.mp3'
with tempfile.TemporaryDirectory() as t:
    sf.write(f'{t}/v.wav', np.concatenate(out), sr); e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{t}/v.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; g = -19.3 - float(e.rsplit('I:', 1)[1].split('LUFS')[0])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{t}/v.wav', '-af', f'volume={g:.1f}dB,alimiter=limit=.68:attack=3:release=60:level=0', '-codec:a', 'libmp3lame', '-b:a', '160k', K], check=True)
print(K, f'{sum(map(len, out)) / sr:.1f} dtk')
