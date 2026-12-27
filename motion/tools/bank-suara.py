#!/usr/bin/env python3
"""Bank suara orang untuk motion/kit/bahan.py (teriak, sorai, gumam, bisik, telepon): potongan ucapan dari narator gratis Kokoro, tanpa rekaman orang asli dan tanpa kredit.
Dibuat sekali, hasilnya di-commit; dijalankan lagi hanya kalau mau menambah potongan. Alat: bash motion/tools/siap-alat.sh --narator
Pakai: ~/kokoro/v/bin/python motion/tools/bank-suara.py   → assets/bunyi/orang.npz (int16, 24 kHz)"""
import os, numpy as np
from kokoro_onnx import Kokoro
M = os.path.expanduser('~/kokoro'); k = Kokoro(f'{M}/kokoro-v1.0.onnx', f'{M}/voices-v1.0.bin')
PRIA = ['am_adam', 'am_echo', 'am_eric', 'am_fenrir', 'am_liam', 'am_onyx', 'bm_daniel', 'bm_fable', 'bm_george', 'bm_lewis']; WANITA = ['af_sarah', 'bf_emma', 'af_nova']
TERIAK = ['Hey! Over here!', 'Come on! Move! Move!', 'Get down! Get down!', 'Go! Go! Go!', 'Look out!', 'Hurry up! Come on!']
HORE = ['Hooray!', 'Yeah!', 'Wahoo!', 'Yes! Yes!']
OBROL = ['They said it would be over by the end of the week, but nobody here believes that any more.', 'I have not heard from my brother since we left the harbour, and the mail never comes.',
         'Well, somebody has to carry the water up, and it was my turn yesterday, so not me.', 'Do you know how far it is from here to the river, because my boots are finished.', 'He told me the same thing last night, and then he went to sleep as if nothing happened.']
B = {}
def buat(n, teks, suara, laju):
    x, sr = k.create(teks, voice=suara, speed=laju, lang='en-us'); assert sr == 24000
    i = np.nonzero(np.abs(x) > .01 * np.abs(x).max())[0]; x = x[max(0, i[0] - 200):i[-1] + 800]; B[n] = (x / np.abs(x).max() * 30000).astype('<i2')
for i, v in enumerate(PRIA):
    for j in (0, 1): buat(f'teriak{i}{j}', TERIAK[(i + 3 * j) % 6], v, 1.05)
    buat(f'hore{i}0', HORE[i % 4], v, .7); buat(f'hore{i}1', HORE[(i + 1) % 4], v, .8)
for i, v in enumerate(PRIA + WANITA): buat(f'obrol{i:02}', OBROL[i % 5], v, 1.0 + .03 * (i % 4))
os.makedirs('assets/bunyi', exist_ok=True); np.savez_compressed('assets/bunyi/orang.npz', **B)
print(len(B), 'potongan', round(sum(map(len, B.values())) / 24000), 'dtk', os.path.getsize('assets/bunyi/orang.npz') // 1024, 'KB')
