#!/usr/bin/env python3
"""Ukur apakah narator kalah oleh efek suara: python motion/tools/cek-campur.py <EP> <sfx.mp3> [vol SFX=1] [mulai VO=0.4]   (butuh numpy + ffmpeg)
Dibandingkan per kata di 500-4000 Hz, yaitu nada yang menentukan kata terdengar jelas. VO dan kata.js dibaca dari output/mf/<EP>/.
Patokan 039 (disetujui user): median 17,5 dB, 5 dari 176 kata di bawah 0 dB. Angka bukan pengganti telinga: user tetap harus mendengar."""
import json, subprocess, sys
import numpy as np
EP, F = sys.argv[1], sys.argv[2]; V = float(sys.argv[3]) if len(sys.argv) > 3 else 1; M = float(sys.argv[4]) if len(sys.argv) > 4 else .4
R = f'output/mf/{EP}/'; SR = 16000
baca = lambda f, af: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', str(SR), '-ac', '1', '-af', af, '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
geser = lambda a: np.concatenate([np.zeros(int(M * SR), np.float32), a]); db = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-6)
B = 'highpass=f=500,highpass=f=500,lowpass=f=4000'; VO = R + 'assets/audio/vo.mp3'
v, x = geser(baca(VO, B)), baca(F, B) * V
W = json.loads(open(R + 'kata.js').read().split('window.KATA=')[1].rstrip().rstrip(';')); o = []
for w in W:
    a, b = int(w['t0'] * SR), int(w['t1'] * SR)
    if b > a and b <= min(len(v), len(x)): o.append((db(v[a:b]) - db(x[a:b]), w['w'], w['t0']))
r = np.array([q[0] for q in o]); print(f'narator di atas efek: median {np.median(r):.1f} dB | <3 dB: {(r < 3).sum()} | <0 dB: {(r < 0).sum()} dari {len(r)} kata')
print('terlemah:', ' '.join(f'{b}@{c:.1f}:{a:.0f}' for a, b, c in sorted(o)[:12]))
# puncak dihitung per kanal di 44,1 kHz: '-ac 1' milik ffmpeg menjumlahkan kiri + kanan (+3 dB) dan membuat angka pecah ketinggian
st = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', '44100', '-af', 'aformat=channel_layouts=stereo' if f != VO else 'pan=stereo|c0=c0|c1=c0', '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
xa = st(F) * V; va = np.concatenate([np.zeros((int(M * 44100), 2), np.float32), st(VO)]); n = min(len(va), len(xa)); m = va[:n] + xa[:n]
print(f'puncak gabungan {abs(m).max():.2f} | sampel di atas 1 (pecah): {(abs(m) > 1).sum()} dari {m.size}')
