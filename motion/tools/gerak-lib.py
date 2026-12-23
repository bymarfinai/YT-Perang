"""Pasang pustaka gerak CozyClay (assets/gerak/*.json, data hasil panggang) ke folder kerja motion-format:
ditempel di ujung salinan chars3d.js sebagai window.GERAK_LIB (chars3d membacanya saat pose, jadi urutan skrip tidak penting).
Aman diulang: blok lama diganti. Pakai: python3 motion/tools/gerak-lib.py <folder-kerja>"""
import json, pathlib, sys
YTP = pathlib.Path(__file__).resolve().parents[2]; K = pathlib.Path(sys.argv[1]); F = K / 'chars3d.js'
TANDA = '\n/*@GERAK_LIB*/'
lib = {}
for f in sorted((YTP / 'assets/gerak').glob('*.json')):
    if f.stem.startswith('opa-masuk-tunjuk'): continue
    d = json.loads(f.read_text()); d.pop('sumber', None); d.pop('catatan', None); lib[f.stem] = d
js = F.read_text(); js = js.split(TANDA)[0]
F.write_text(js + TANDA + '\nwindow.GERAK_LIB=' + json.dumps(lib, separators=(',', ':')) + ';\n')
print('GERAK_LIB', len(lib), 'klip →', F)
