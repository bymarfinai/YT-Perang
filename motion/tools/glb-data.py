"""Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri, lihat motion/kit/forma.js).
- tulis <kerja>/glb-data.js  → window.__GLB = {kunci: base64 dari GLB yang di-gzip}  (kunci = nama file tanpa .glb di assets/forma/)
- salin motion/kit/vendor/GLTFLoader.js (three r128, MIT) ke <kerja>/
- sisipkan <script src="GLTFLoader.js"> + <script src="glb-data.js"> ke kepala scene.html (sekali saja)
Baris "kunci @1024" = tekstur di dalam GLB dikecilkan ke 1024 px untuk episode ini saja (berkas di assets/forma tidak berubah).
Pakai: python3 motion/tools/glb-data.py <kerja> <daftar.txt | kunci1 kunci2 ...>"""
import base64, gzip, io, json, pathlib, shutil, struct, sys
def kecilkan(b, px):   # tulis ulang potongan biner GLB dengan gambar yang lebih kecil
    from PIL import Image
    n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); biner = b[28 + n:]; gb = {i['bufferView'] for i in j.get('images', [])}; out = bytearray()
    for k, v in enumerate(j['bufferViews']):
        d = biner[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]
        if k in gb:
            im = Image.open(io.BytesIO(d)).convert('RGB')
            if max(im.size) > px: im = im.resize([max(1, s * px // max(im.size)) for s in im.size], Image.LANCZOS); f = io.BytesIO(); im.save(f, 'JPEG', quality=88, subsampling=0); d = f.getvalue()
            for i in j['images']:
                if i['bufferView'] == k and d[:2] == b'\xff\xd8': i['mimeType'] = 'image/jpeg'
        v['byteOffset'] = len(out); v['byteLength'] = len(d); out += d; out += b'\0' * (-len(out) % 4)
    j['buffers'] = [{'byteLength': len(out)}]; js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
    return struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(out)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(out), b'BIN\0') + bytes(out)
YTP = pathlib.Path(__file__).resolve().parents[2]
D = pathlib.Path(sys.argv[1]); arg = sys.argv[2:]
if len(arg) == 1 and arg[0].endswith('.txt'):
    arg = [l.split('#')[0].strip() for l in pathlib.Path(arg[0]).read_text().splitlines()]
kunci = [k for k in arg if k]
isi, total = [], 0
for k in kunci:
    k, _, px = k.partition('@'); k = k.strip()
    f = YTP / 'assets/forma' / f'{k}.glb'
    if not f.exists(): f = YTP / 'assets/tokoh' / f'{k}.glb'
    if not f.exists(): sys.exit(f'GLB tidak ada: {f}')
    b = f.read_bytes(); b = kecilkan(b, int(px)) if px else b; total += len(b); isi.append(f'"{k}":"{base64.b64encode(gzip.compress(b, 9)).decode()}"')
(D / 'glb-data.js').write_text('/* dibuat motion/tools/glb-data.py — jangan disunting */\nwindow.__GLB={' + ',\n'.join(isi) + '};\n')
shutil.copy(YTP / 'motion/kit/vendor/GLTFLoader.js', D / 'GLTFLoader.js')
p = D / 'scene.html'; s = p.read_text()
tag = '<script src="GLTFLoader.js"></script><script src="glb-data.js"></script>'
if tag not in s:
    a = '<script src="chars.js"></script>'
    assert a in s, 'penanda <script src="chars.js"> tidak ada di scene.html'
    s = s.replace(a, tag + '\n' + a, 1); p.write_text(s)
print(f'glb: {len(kunci)} aset, {total / 1024:.0f} KB → {D / "glb-data.js"}')
