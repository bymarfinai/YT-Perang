"""Bagi satu episode jadi beberapa pratinjau berurutan tanpa mengubah versi utuhnya. Adegan, kamera, subtitle, dan suara dipakai persis sama; tiap bagian hanya jendela waktu dari halaman yang sudah dirakit.
Pakai (dari root repo, sesudah ep-rakit dan suara.sh):  python3 motion/tools/bagi-pub.py <EP> <folder keluaran> <detik potong[,detik …]>
  hasil: <folder keluaran>-1/, <folder keluaran>-2/ …  (isi folder pub biasa: terbitkan masing-masing jadi artefak sendiri)
Detik potong sebaiknya awal adegan (`WAKTU()`), dan ditolak kalau jatuh di tengah kata narator."""
import json, os, re, shutil, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; EP, OUT = sys.argv[1], sys.argv[2]; D = R / 'output/mf' / EP; h = (D / 'index.html').read_text()
K = json.loads((D / 'kata.js').read_text().split('window.KATA=')[1].rstrip().rstrip(';')); P = [float(x) for x in sys.argv[3].split(',')]
for p in P:
    for k in K:
        if k['t0'] - .02 < p < k['t1'] + .02: sys.exit(f"detik {p} jatuh di tengah kata \"{k['w']}\" ({k['t0']:.2f}–{k['t1']:.2f}): geser potongannya")
vo, at = re.search(r"vo: \[\{src: '(assets/audio/[^']+)', at: ([\d.]+)", h).groups(); sfx = re.search(r"sfx: \[\{src: '(assets/audio/[^']+)', at: 0", h).group(1); at = float(at)
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(D / sfx)])); T = [0.] + P + [None]; n = len(T) - 1
BOOT = "const DUR=SCENE.dur;const tl=gsap.timeline({paused:true});"; SUB = "subSiapkan((window.KATA&&window.KATA.length)?window.KATA:SCENE.kata,SCENE.sub);"; assert h.count(BOOT) == 1 and h.count(SUB) == 1
def potong(src, dst, a, z, masuk, keluar):   # a, z detik di berkas sumber; ujungnya dilunakkan supaya tidak berbunyi klik
    f = [f'afade=t=in:d={masuk}'] if masuk else []; f += [f'afade=t=out:st={z - a - keluar:.3f}:d={keluar}'] if keluar else []
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-t', f'{z - a:.3f}', '-i', str(src)] + (['-af', ','.join(f)] if f else []) + ['-b:a', '160k', str(dst)], check=True)
for i in range(n):
    a, z = T[i], T[i + 1]; ujung = z if z is not None else dur; W = R / 'output/mf' / f'{EP}-bagian-{i + 1}'; shutil.rmtree(W, ignore_errors=True); (W / 'assets/audio').mkdir(parents=True)
    for f in D.glob('*.js'): os.symlink(f, W / f.name)
    va, vz = max(0., a - at), ujung - at; potong(D / vo, W / vo, va, vz, 0, 0 if z is None else .03); potong(D / sfx, W / sfx, a, ujung, .05 if i else 0, 0 if z is None else .45)
    batas = f"""{{ const A = {a}, Z = {z if z is not None else 'SCENE.dur'}, f0 = SCENE.frame.bind(SCENE); SCENE.frame = t => f0(Math.min(t + A, Z - .01)); SCENE.dur = Z - A;   /* bagian {i + 1} dari {n} */
  const B = window.BAB || []; window.BAB = B.filter(([t], j) => t < Z - .05 && (j + 1 < B.length ? B[j + 1][0] : 1e9) > A + .05).map(([t, n]) => [Math.max(0, t - A), n]); window.PANAS = (window.PANAS || []).filter(t => t >= A && t < Z).map(t => t - A);
  if (typeof JUDUL !== 'undefined') {{ const J = JUDUL.filter(j => j.b > A && j.a < Z).map(j => ({{...j, a: Math.max(0, j.a - A), b: j.b - A}})); JUDUL.length = 0; JUDUL.push(...J); }}
  SCENE.kataBagian = window.KATA.filter(k => k.t0 >= A - .01 && k.t0 < Z).map(k => ({{...k, t0: k.t0 - A, t1: k.t1 - A}})); }}
"""
    s = h.replace(BOOT, batas + BOOT).replace(SUB, "subSiapkan(SCENE.kataBagian,SCENE.sub);"); s = s.replace(f"src: '{vo}', at: {at:g}".replace('at: 0.', 'at: .'), f"src: '{vo}', at: {max(0., at - a):g}")
    s = re.sub(r'<title>(.*?)</title>', lambda m: f'<title>{m[1]}, bagian {i + 1} dari {n}</title>', s, count=1); assert f"at: {max(0., at - a):g}" in s
    (W / 'index.html').write_text(s); O = Path(f'{OUT}-{i + 1}'); O.mkdir(parents=True, exist_ok=True); subprocess.run([sys.executable, str(R / 'motion/tools/bangun-pub.py'), str(W), str(O / 'index.html')], check=True, stdout=subprocess.DEVNULL); print(f'bagian {i + 1}: detik {a:.2f}–{ujung:.2f} ({ujung - a:.1f} dtk) → {O}')
