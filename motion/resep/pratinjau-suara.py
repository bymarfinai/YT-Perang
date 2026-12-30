#!/usr/bin/env python3
"""Halaman dengar: setiap bunyi di motion/kit/{racikan,suasana,suara,bahan}.py dibuat jadi satu klip mp3 pendek + index.html dengan tombol putar dan nilai (bagus / kurang).
Pakai: /root/alat-opa/v/bin/python motion/resep/pratinjau-suara.py [nama …]   (tanpa nama: semua; dengan nama: hanya bunyi itu yang dibuat ulang)
Nilai user dibaca dari motion/resep/nilai-suara.json: yang dibuat ulang tampil di kelompok PERBAIKAN dengan versi lamanya di sebelah (dist/suara/lama/<nama>.mp3, kalau berkasnya ada).
Hasil: dist/suara/ (tidak di-commit). Berhenti dengan kode 1 kalau ada bunyi yang rusak, bisu, atau gagal dibuat.
Keras tiap klip disamakan supaya enak dibandingkan; keras aslinya di video diatur lewat v."""
import sys; sys.dont_write_bytecode = True
import os, re, json, base64, inspect, subprocess, contextlib, io
os.environ.setdefault('OMP_NUM_THREADS', '1')
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); KIT = os.path.join(R, 'motion/kit'); OUT = os.path.join(R, 'dist/suara'); sys.path.insert(0, KIT)
import numpy as np, suara, suasana, racikan, bahan, cuaca
from multiprocessing import Pool
N, T = suara.N, suara.T; NILAI = json.load(open(os.path.join(R, 'motion/resep/nilai-suara.json'))); GANTI = {b: a for a, b in NILAI['diganti'].items()}; PERBAIKAN = 'dibuat ulang'
PEMBANTU = set('rg der saring coklat lambat turun tutup norm nada reso lambda_F kata rms resep latar naik guntur'.split())
PANJANG = dict(siul=.9, erang=2, sobek=1, decit=.9, corong=2, kertas=.28, embus=.9, sirene=2.5, bisik=3.0)
T0 = dict(bom_laut=2.8, bom_jatuh=1.0, peluru_datang=1.0, pesawat_lewat=1.5, dentuman_puncak=.6, parasut=.6)

def daftar():
    L = []
    for f, mod in (('racikan.py', racikan), ('suasana.py', suasana), ('suara.py', suara), ('bahan.py', bahan), ('cuaca.py', cuaca)):
        kel = ''
        for l in open(os.path.join(KIT, f)).read().split('\n'):
            h = re.match(r'# -{5,} (.+?) -{5,}', l)
            if h: kel = h[1]
            m = re.match(r'def ([a-z]\w*)\((.*?)\):(?=\s)(.*)$', l)
            if not m or m[1] in PEMBANTU or m[1] in NILAI['diganti'] or (f == 'bahan.py' and m[1] not in GANTI): continue   # bahan lain terdengar lewat racikannya
            c = re.search(r'#\s*([^#]+)$', m[3]); ket = c[1].strip() if c else m[1].replace('_', ' '); a = re.match(r'(0\d\d[^:]*):\s*(.+)$', ket)
            latar = f in ('suasana.py', 'cuaca.py') and m[2].startswith('C,')
            n = re.split(r'; (?:\w+ = |\w+\(u\)|hz |f0 |paling dekat di|titik terdekat)|, sumber untuk', a[2] if a else ket)[0]; L.append(dict(k=m[1], n=n, asal=a[1] if a else '', cara=f'{m[1]}({m[2]})', f=f, **ulang(m[1]), g=PERBAIKAN if ulang(m[1])['id'] != m[1] and ulang(m[1])['id'] not in NILAI['bagus'] else kel if f == 'racikan.py' else 'bunyi latar' if latar else 'bunyi tunggal'))
    return sorted(L, key=lambda a: a['g'] != PERBAIKAN)

def ulang(k):  # id untuk nilai + nama versi lamanya
    v = NILAI['versi'].get(k, 1); lama = GANTI.get(k) or (k if v > 1 else ''); return dict(id=f'{k}@{max(v, 2)}' if lama else k, lama=lama)

def buat(e):
    k = e['k']; mod = {'racikan.py': racikan, 'suasana.py': suasana, 'suara.py': suara, 'bahan.py': bahan, 'cuaca.py': cuaca}[e['f']]; fn = getattr(mod, k)
    p = list(inspect.signature(getattr(fn, '__wrapped__', fn)).parameters) if not e['cara'].startswith(k + '(d') else ['d']
    try:
        C = suara.Campur(9.0)
        if p[0] == 'C':
            if p[2] == 'z': fn(C, .3, 4.3)
            else: fn(C, T0.get(k, .4))
        else:
            d = PANJANG.get(k, 3.0)
            if k == 'lewat': y = fn(np.hypot(8, 60 * (T(4.) - 2)), suara.pemburu(3))
            elif k in ('sirene', 'pemburu'): y = fn(3)(3.0)   # sumber bunyi untuk lewat()
            elif k == 'langkah': y = fn(6)
            elif k == 'torpedo_lewat': y = fn(3, 3.0, 20, 6)
            elif k == 'baling_air': y = fn(3.0, 3, 5.0)
            elif p[0] == 'd': y = fn(d, 3)
            else: y = fn(3)
            C(.1, y, 1.)
        asli = float(np.abs(C.x).max())
        if not np.isfinite(C.x).all(): return k, None, 'angka rusak'
        if asli < 1e-3: return k, None, 'bisu'
        en = np.abs(C.x).max(0); ada = np.nonzero(en > asli * .01)[0]; C.dur = min(9.0, ada[-1] / suara.SR + .9)
        w = f'/tmp/suara-{os.getpid()}.wav'
        with contextlib.redirect_stdout(io.StringIO()): C.simpan(w, .5 if e['g'] == 'bunyi latar' else .9)
        import wave; h = wave.open(w); x = np.frombuffer(h.readframes(h.getnframes()), '<i2').reshape(-1, 2).astype(float) / 32768
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-b:a', '96k', f'{OUT}/s/{k}.mp3'], check=True); os.remove(w)
        q = np.array([np.sqrt((c ** 2).mean()) for c in np.array_split(x, 56)]); q = q / q.max()
        return k, dict(d=round(C.dur, 1), w=[int(round(99 * v)) for v in q]), ''
    except Exception as x: return k, None, repr(x)[:160]

if __name__ == '__main__':
    os.makedirs(OUT + '/s', exist_ok=True); D = daftar(); pilih = set(sys.argv[1:]); fd = OUT + '/daftar.json'
    lama = {a['k']: a for a in json.load(open(fd))} if os.path.exists(fd) else {}
    kerja = [e for e in D if not pilih or e['k'] in pilih or e['k'] not in lama]
    with Pool(min(4, os.cpu_count() or 1)) as P: H = {k: (h, s) for k, h, s in P.imap_unordered(buat, kerja, chunksize=4)}
    buruk = [f'{k}: {s}' for k, (h, s) in H.items() if not h]
    A = [{**e, **({x: lama[e['k']][x] for x in ('d', 'w')} if e['k'] not in H else H[e['k']][0] or {})} for e in D]; A = [a for a in A if 'w' in a]
    for a in A: a['lama'] = a['lama'] if a['lama'] and os.path.exists(f"{OUT}/lama/{a['lama']}.mp3") else ''
    json.dump(A, open(fd, 'w'), ensure_ascii=False)
    G = list(dict.fromkeys(a['g'] for a in A))   # klip dikemas per kelompok: satu berkas json, satu bunyi per baris
    for i, g in enumerate(G):
        X = [a for a in A if a['g'] == g]; open(f'{OUT}/k{i}.json', 'w').write('[\n' + ',\n'.join(json.dumps(dict(k=n, mp3=base64.b64encode(open(f'{OUT}/{p}.mp3', 'rb').read()).decode())) for a in X for n, p in [(a['id'], f"s/{a['k']}")] + ([(a['id'] + ':lama', f"lama/{a['lama']}")] if a['lama'] else [])) + '\n]')
    t = open(os.path.join(R, 'motion/resep/pratinjau-suara.html')).read().replace('/*@NILAI*/{}', json.dumps({k: 'bagus' for k in NILAI['bagus']})).replace('/*@DATA*/[]', json.dumps(A, ensure_ascii=False).replace('<', '\\u003c')); open(OUT + '/index.html', 'w').write(t)
    print(f'{len(A)} dari {len(D)} bunyi siap, {sum(os.path.getsize(f"{OUT}/s/{a["k"]}.mp3") for a in A) / 1e6:.1f} MB → dist/suara/index.html + k0..k{len(G) - 1}.json')
    for b in buruk: print('  RUSAK ' + b)
    sys.exit(1 if buruk else 0)
