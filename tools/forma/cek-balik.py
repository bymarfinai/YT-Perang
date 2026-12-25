#!/usr/bin/env python3
"""Cek jaring terbalik di GLB buatan sendiri (tangan, benda pahat): python tools/forma/cek-balik.py assets/forma/tangan-*.glb   (butuh numpy)
Volume negatif = segitiganya menghadap ke dalam: yang terlihat sisi dalam benda, tampak bolong atau tembus (kejadian di 039).
Hanya berarti untuk jaring tertutup. Lembaran terbuka (kain, manset, daun) boleh diabaikan. Keluar 1 kalau ada yang negatif."""
import json, struct, sys
import numpy as np
JENIS = {5126: '<f4', 5123: '<u2', 5125: '<u4', 5121: 'u1', 5122: '<i2', 5120: 'i1'}; LEBAR = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
buruk = 0
for f in sys.argv[1:]:
    b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); B = b[20 + n + 8:]
    def baca(i):
        a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; T = np.dtype(JENIS[a['componentType']]); c = LEBAR[a['type']]
        o = v.get('byteOffset', 0) + a.get('byteOffset', 0); s = v.get('byteStride') or T.itemsize * c
        return np.ndarray((a['count'], c), T, B, o, (s, T.itemsize)).astype(float if T.kind != 'u' else np.int64)
    for m in J['meshes']:
        for p in m['primitives']:
            if 'indices' not in p: print(f, m.get('name'), 'tanpa indeks, dilewati'); continue
            v = baca(p['attributes']['POSITION']).astype(float); t = baca(p['indices']).reshape(-1, 3)
            vol = (np.cross(v[t[:, 0]], v[t[:, 1]]) * v[t[:, 2]]).sum() / 6 * 1e6
            buruk += vol < 0; print(f"{'TERBALIK' if vol < 0 else 'ok      '} {f.split('/')[-1]} {m.get('name')} {vol:.1f} cm3")
sys.exit(1 if buruk else 0)
