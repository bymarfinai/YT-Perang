"""Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri, lihat motion/kit/forma.js).
- tulis <kerja>/glb-data.js  → window.__GLB = {kunci: base64}  (kunci = nama file tanpa .glb di assets/forma/)
- salin motion/kit/vendor/GLTFLoader.js (three r128, MIT) ke <kerja>/
- sisipkan <script src="GLTFLoader.js"> + <script src="glb-data.js"> ke kepala scene.html (sekali saja)
Pakai: python3 motion/tools/glb-data.py <kerja> <daftar.txt | kunci1 kunci2 ...>"""
import base64, pathlib, shutil, sys
YTP = pathlib.Path(__file__).resolve().parents[2]
D = pathlib.Path(sys.argv[1]); arg = sys.argv[2:]
if len(arg) == 1 and arg[0].endswith('.txt'):
    arg = [l.split('#')[0].strip() for l in pathlib.Path(arg[0]).read_text().splitlines()]
kunci = [k for k in arg if k]
isi, total = [], 0
for k in kunci:
    f = YTP / 'assets/forma' / f'{k}.glb'
    if not f.exists(): sys.exit(f'GLB tidak ada: {f}')
    b = f.read_bytes(); total += len(b); isi.append(f'"{k}":"{base64.b64encode(b).decode()}"')
(D / 'glb-data.js').write_text('/* dibuat motion/tools/glb-data.py — jangan disunting */\nwindow.__GLB={' + ',\n'.join(isi) + '};\n')
shutil.copy(YTP / 'motion/kit/vendor/GLTFLoader.js', D / 'GLTFLoader.js')
p = D / 'scene.html'; s = p.read_text()
tag = '<script src="GLTFLoader.js"></script><script src="glb-data.js"></script>'
if tag not in s:
    a = '<script src="chars.js"></script>'
    assert a in s, 'penanda <script src="chars.js"> tidak ada di scene.html'
    s = s.replace(a, tag + '\n' + a, 1); p.write_text(s)
print(f'glb: {len(kunci)} aset, {total / 1024:.0f} KB → {D / "glb-data.js"}')
