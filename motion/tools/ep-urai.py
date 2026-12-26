"""Kebalikan ep-rakit.py: ambil lagi ep.src dari scene.html (dipakai saat merevisi episode di container baru, karena ep.src tidak disimpan di repo).
Pakai (dari root repo):  motion/tools/siapkan.sh <EP>; python3 motion/tools/ep-urai.py <EP>     → output/mf/<EP>/ep.src (tidak menimpa; tambah --timpa)"""
import pathlib, re, subprocess, sys, tempfile
YTP = pathlib.Path(__file__).resolve().parents[2]; K = YTP / 'output/mf' / sys.argv[1]; O = K / 'ep.src'
if O.exists() and '--timpa' not in sys.argv: sys.exit(f'{O} sudah ada')
with tempfile.NamedTemporaryFile(suffix='.html') as f:
    subprocess.run(['python3', str(YTP / 'motion/tools/kit-sisip.py'), 'lipat', str(K / 'scene.html'), f.name], check=True); h = pathlib.Path(f.name).read_text(encoding='utf-8')
def antara(a, b, mulai=0): i = h.index(a, mulai) + len(a); return h[i:h.index(b, i)]
B = {'JUDUL': antara('<!--@TITLE ', '-->'), 'GAYA': antara('pointer-events:none;z-index:9}\n', '</style>'), 'BODY': antara('<!--@BODY-->\n', '\n<!--@SCRIPT-->'), 'KEPALA': antara('DEG = Math.PI / 180;\n', '\nconst adegan = t =>'),
     'PALET': re.search(r'const PALET = \{\n  meja: [^\n]*\n(.*?)\};\n+let _pk', h, re.S)[1], 'ISI': h[h.index('/*@KIT seri*/') + len('/*@KIT seri*/\n'):]}
O.write_text('\n'.join(f'//@@{k}\n{v.strip(chr(10))}' for k, v in B.items()) + '\n', encoding='utf-8'); print(O)
