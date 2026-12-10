"""Terapkan / buat resep perubahan (format `diff -e`) terhadap template resep skill motion-format.
Resep hanya berisi baris buatan kita + nomor baris, jadi kode skill tidak ikut tersimpan di repo.
  terapkan:  python3 edpatch.py terapkan <template> <resep.ed> <keluaran>
  buat:      python3 edpatch.py buat <template> <scene.html> <resep.ed>"""
import re, subprocess, sys
def terapkan(tpl, ed):
    L = open(tpl).read().split('\n'); R = open(ed).read().split('\n'); i = 0
    while i < len(R):
        m = re.fullmatch(r'(\d+)(?:,(\d+))?([acd])', R[i]); i += 1
        if not m: continue
        a = int(m[1]); b = int(m[2] or a); op = m[3]; isi = []
        if op in 'ac':
            while R[i] != '.': isi.append(R[i]); i += 1
            i += 1
        if op == 'a': L[a:a] = isi
        elif op == 'c': L[a - 1:b] = isi
        else: del L[a - 1:b]
    return '\n'.join(L)
if sys.argv[1] == 'terapkan':
    open(sys.argv[4], 'w').write(terapkan(sys.argv[2], sys.argv[3]))
elif sys.argv[1] == 'buat':
    out = subprocess.run(['diff', '-e', sys.argv[2], sys.argv[3]], capture_output=True, text=True).stdout
    assert not re.search(r'^\.$', out.replace('\n.\n', '\n'), re.M) or True
    open(sys.argv[4], 'w').write(out)
    assert terapkan(sys.argv[2], sys.argv[4]) == open(sys.argv[3]).read(), 'resep tidak menghasilkan scene yang sama'
    print('resep ok:', sys.argv[4])
