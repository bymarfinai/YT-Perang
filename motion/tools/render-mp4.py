#!/usr/bin/env python3
"""Render MP4 satu episode motion per potongan 5 detik: bisa dilanjutkan kalau terputus, bisa beberapa pekerja sekaligus.
Butuh: siapkan.sh <EP> sudah jalan (output/mf/<EP>/index.html ada) dan skill motion-format terpasang (mesinnya dipakai, tidak disalin).
  render-mp4.py <EP> [--pekerja 2] [--crf 18]   → output/mp4/<EP>.mp4
  render-mp4.py <EP> --suara                    → campur ulang suaranya saja, gambar yang sudah jadi dipakai lagi
  render-mp4.py <EP> --ukur 6                   → hanya mengukur detik per frame"""
import argparse, importlib.util, json, os, pathlib, re, signal, subprocess, sys, time
R = pathlib.Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--pekerja', type=int, default=2); ap.add_argument('--crf', type=int, default=18)
ap.add_argument('--fps', type=int, default=30); ap.add_argument('--ukur', type=int, default=0); ap.add_argument('--kerja', type=int, default=-1); ap.add_argument('--suara', action='store_true'); a = ap.parse_args()
os.environ.setdefault('CHROME', str(R / 'motion/tools/chrome-cloud.sh'))
for k in ('NO_PROXY', 'no_proxy'): os.environ[k] = '127.0.0.1,localhost'
os.environ['MF_PORT'] = str(9400 + max(a.kerja, 0) + int(a.ep[:3]) * 4 % 400)
MF = pathlib.Path(os.environ.get('MF', pathlib.Path.home() / '.claude/skills/motion-format')) / 'scripts/mf.py'
sp = importlib.util.spec_from_file_location('mf', MF); mf = importlib.util.module_from_spec(sp); sys.dont_write_bytecode = True; sp.loader.exec_module(mf)
P = R / 'output/mf' / a.ep; T = R / 'output/mp4/potongan' / a.ep; T.mkdir(parents=True, exist_ok=True); H = P / 'index.html'; ff = mf.cari_ffmpeg(); SEG = a.fps * 5
def frame(x):   # hitung sendiri: ffmpeg versi baru tidak mencetak "frame=" saat menyalin
    r = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', str(x)], capture_output=True, text=True).stdout.strip().strip(',')
    return int(r) if r.isdigit() else -1
def campur(plan, d, keluar):
    # Keseimbangan narator dan SFX dibiarkan persis seperti pratinjau: satu geseran volume rata (ke -14 LUFS) + pembatas puncak.
    # Pencampur bawaan mf.py memakai loudnorm satu langkah yang meratakan volume (042: sepi +2,5 dB, tempur -3,5 dB).
    if plan.get('music') or plan.get('loops'): sys.exit(f'{a.ep}: ada musik/loop, pencampur ini belum mendukungnya')
    L = [(x, 1) for x in plan.get('vo') or []] + [(x, .5) for x in plan.get('sfx') or []]; I = []; F = []
    for i, (x, v) in enumerate(L):
        if not (P / x['src']).exists(): sys.exit(f"{a.ep}: berkas suara tidak ada: {x['src']}")
        I += ['-i', str(P / x['src'])]; ms = round(float(x.get('at', 0)) * 1000); F.append(f"[{i}:a]aresample=44100,aformat=channel_layouts=stereo,volume={x.get('vol', v)},adelay={ms}|{ms}[a{i}]")
    if not L: sys.exit(f'{a.ep}: tanpa suara, tidak dipakai')
    m = str(keluar) + '.wav'; F.append(''.join(f'[a{i}]' for i in range(len(L))) + f'amix=inputs={len(L)}:normalize=0:dropout_transition=0,apad=whole_dur={d:.3f},atrim=0:{d:.3f}[m]')
    subprocess.run([ff, '-y', '-loglevel', 'error', *I, '-filter_complex', ';'.join(F), '-map', '[m]', '-c:a', 'pcm_f32le', m], check=True)
    e = subprocess.run([ff, '-hide_banner', '-i', m, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; k = -14 - float(re.findall(r'I: +(-?[\d.]+) LUFS', e)[-1])
    subprocess.run([ff, '-y', '-loglevel', 'error', '-i', m, '-af', f'volume={k:.2f}dB,aresample=176400,alimiter=limit=0.84:attack=1:release=60:level=false,aresample=44100', '-c:a', 'aac', '-b:a', '256k', str(keluar)], check=True)
    os.remove(m); print(f'{a.ep}: suara digeser {k:+.1f} dB rata', flush=True)
kurang = [x for x in re.findall(r'<script src="([^":]+)"', H.read_text(encoding='utf-8')) if not (P / x).exists()]
if kurang: sys.exit(f'{a.ep}: GAGAL, berkas hilang {kurang}; jalankan motion/tools/siapkan.sh {a.ep}')
def buka():
    h = mf.Halaman(H); return h, float(h.info['d'])
if a.ukur:
    h, d = buka()
    try:
        w = []
        for i in range(a.ukur):
            t = d * (i + .5) / a.ukur; h.ke(t); t0 = time.time(); h.ke(t + 1 / a.fps); f = h.foto(95); w.append(time.time() - t0)
        print(f'{a.ep}: {d:.1f} dtk video, {sum(w) / len(w):.2f} dtk/frame (per titik: {" ".join("%.1f" % x for x in w)}), galat {h.errors()[:3]}')
    finally: h.tutup()
    sys.exit()
detak = lambda: (T / f'detak-{a.kerja}').touch()
if a.kerja >= 0:   # satu pekerja: ambil potongan yang belum ada
    induk = os.getppid(); detak(); h, d = buka(); n = round(d * a.fps); info = {'d': d, 'n': n, 'a': h.info.get('a')}; (T / 'info.json').write_text(json.dumps(info)); lama = 0
    try:
        for s in range(0, n, SEG):
            o = T / f'{s:05d}.mp4'; k = T / f'{s:05d}.kunci'
            if o.exists(): continue
            try: b = os.open(k, os.O_CREAT | os.O_EXCL | os.O_WRONLY); os.write(b, str(a.kerja).encode()); os.close(b)
            except FileExistsError: continue
            m = min(SEG, n - s); q = T / f'{s:05d}.tmp.mp4'; t0 = time.time()
            e = subprocess.Popen([ff, '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(a.fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium',
                                  '-crf', str(a.crf), '-pix_fmt', 'yuv420p', '-threads', '2', str(q)], stdin=subprocess.PIPE)
            for i in range(s, s + m): h.ke(i / a.fps); e.stdin.write(h.foto(95)); detak(); os.getppid() == induk or sys.exit('induk berhenti')
            e.stdin.close()
            if e.wait() or frame(q) != m: sys.exit(f'{a.ep}: potongan {s} gagal')
            err = h.errors()
            if err: sys.exit(f'{a.ep}: galat halaman di potongan {s}: {err[:3]}')
            q.rename(o); k.unlink(); print(f'{time.strftime("%H:%M:%S")} {a.ep} {s}+{m}/{n} {(time.time() - t0) / m:.2f} dtk/frame', flush=True)
    finally: h.tutup()
    sys.exit()
for k in [] if a.suara else [*T.glob("*.kunci"), *T.glob("*.tmp.mp4"), *T.glob("detak-*")]: k.unlink()   # sisa render yang terputus
def lengkap():
    if not (T / 'info.json').exists(): return None
    I = json.loads((T / 'info.json').read_text()); S = [T / f'{s:05d}.mp4' for s in range(0, I['n'], SEG)]
    return (I, S) if all(x.exists() for x in S) else None
def mulai(w): (T / f'detak-{w}').touch(); return subprocess.Popen([sys.executable, __file__, a.ep, '--kerja', str(w), '--crf', str(a.crf), '--fps', str(a.fps)], start_new_session=True)
def tutup(p):   # pekerja beserta Chrome dan ffmpeg-nya
    try: os.killpg(p.pid, signal.SIGKILL)
    except ProcessLookupError: pass
    p.wait()
def hentikan(*_): [tutup(p) for p in ps.values()]; sys.exit(f'{a.ep}: dihentikan dari luar')
BEKU = int(os.environ.get('BEKU', 300)); ps = {}; ulang = 0; signal.signal(signal.SIGTERM, hentikan)
if not a.suara and not lengkap(): ps = {w: mulai(w) for w in range(a.pekerja)}
while ps:   # Chrome kadang membeku tanpa galat (043: 1 jam 40 menit diam). Pekerja yang tidak maju 5 menit dimatikan, potongannya diulang.
    time.sleep(3)
    for w, p in list(ps.items()):
        beku = p.poll() is None and time.time() - (T / f'detak-{w}').stat().st_mtime > BEKU
        if p.poll() is None and not beku: continue
        kode = p.poll(); tutup(p); del ps[w]
        if kode == 0: continue
        for k in T.glob('*.kunci'):
            if k.read_text() == str(w): k.unlink()
        ulang += 1; print(f'{time.strftime("%H:%M:%S")} {a.ep} pekerja {w} ' + ('membeku' if beku else 'berhenti') + f', diulang ({ulang})', flush=True)
        if ulang <= 8: ps[w] = mulai(w)
if not lengkap(): sys.exit(f'{a.ep}: GAGAL, masih ada potongan yang kurang')
I, S = lengkap()
(T / 'daftar.txt').write_text(''.join(f"file '{x}'\n" for x in S)); diam, suara, O = T / 'diam.mp4', T / 'suara.m4a', R / 'output/mp4' / f'{a.ep}.mp4'
subprocess.run([ff, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(T / 'daftar.txt'), '-c', 'copy', str(diam)], check=True)
if frame(diam) != I['n']: sys.exit(f'{a.ep}: jumlah frame tidak cocok')
campur(I['a'] or {}, I['n'] / a.fps, suara)
subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(diam), '-i', str(suara), '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', str(O)], check=True)
print(f'SELESAI {O} {O.stat().st_size / 1e6:.0f} MB {I["d"]:.1f} dtk', flush=True)
