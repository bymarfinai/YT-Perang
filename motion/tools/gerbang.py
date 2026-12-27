#!/usr/bin/env python3
"""GERBANG akhir: jalankan semua cek, lalu pisahkan hasilnya jadi dua daftar (disepakati user, 27 Des 2026; motion/PANDUAN.md §12).
  GAGAL = salah, wajib dibetulkan sebelum user melihat pratinjaunya.   LEMAH = boleh dibiarkan, user yang memutuskan; daftarnya dikirim bersama pratinjau.
Pakai (dari root repo, sesudah ep-rakit dan bangun-pub):
  motion/tools/gerbang.sh <EP> <folder pub>                    → semua adegan
  motion/tools/gerbang.sh <EP> <folder pub> --adegan a,b       → sesudah membetulkan: cek ulang adegan itu, DITAMBAH adegan lain yang gambarnya ternyata ikut berubah (tokoh, lampu, kapal yang dipakai bersama); sisanya diambil dari hasil sebelumnya
Perbaikan paling banyak 2 kali, dihitung dari halaman yang berubah sejak GAGAL, juga kalau gerbang lengkap yang dijalankan. Sesudah itu menolak jalan; --izin-user hanya kalau user sendiri yang meminta lanjut.
Hasil: output/mf/<EP>/gerbang.json dan gerbang.md (daftar untuk user).
Temuan MUNCUL, HILANG, MELONCAT, BERHENTI, MUKA GELAP, dan MUKA BERUBAH yang memang disengaja ditulis di motion/episodes/<EP>/gerbang-wajar.json: [{"ad", "jenis", "alasan"}]; alasannya ikut tampil di laporan. Tembus punya berkas sendiri (tembus-wajar.json)."""
import hashlib, json, os, re, shutil, subprocess, sys, threading, time
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); os.chdir(R)
A = sys.argv[1:]; PIL = None; IZIN = '--izin-user' in A; A = [a for a in A if a != '--izin-user']
if '--adegan' in A: i = A.index('--adegan'); PIL = A[i + 1].split(','); del A[i:i + 2]
if not A: sys.exit(__doc__)
EP = A[0]; PUB = A[1] if len(A) > 1 else ''; K = f'output/mf/{EP}'; T = 'motion/tools/'
if not os.path.exists(f'{K}/index.html'): sys.exit(f'{K}/index.html belum ada: motion/tools/siapkan.sh {EP}')
E = dict(os.environ); E['NODE_PATH'] = E.get('NODE_PATH') or subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()
muat = lambda p, d=None: json.load(open(p)) if os.path.exists(p) else d
lama = muat(f'{K}/gerbang.json')
if PIL and not lama: sys.exit('--adegan hanya sesudah gerbang lengkap pernah jalan')
OUT, LAMA_DTK = {}, {}
SHA = hashlib.sha256(open(f'{K}/index.html', 'rb').read()).hexdigest()[:16]
gagal0 = lama and any(h['daftar'] == 'GAGAL' for h in lama['temuan'])
ulang = 0 if IZIN or not gagal0 else lama.get('ulang', 0) + (SHA != lama.get('sha'))   # halaman sama = bukan perbaikan baru
if ulang > 2: sys.exit('GERBANG: sudah 2 kali dibetulkan dan masih GAGAL. Berhenti, lapor ke user adegan mana dan kenapa (output/mf/%s/gerbang.md). --izin-user hanya kalau user sendiri yang meminta lanjut.' % EP)
def jalan(nm, *c, batas=420):
    t = time.time()
    try: r = subprocess.run(c, capture_output=True, text=True, env=E, timeout=batas); OUT[nm] = (r.returncode, r.stdout + r.stderr)
    except subprocess.TimeoutExpired: OUT[nm] = (99, f'tidak selesai dalam {batas} detik')
    LAMA_DTK[nm] = time.time() - t
N = lambda f, *a: ('node', T + f, EP, *a)
AD = ('--adegan', ','.join(PIL)) if PIL else ()
def titik():
    if not PIL: return jalan('titik', *N('cek-titik.cjs', '--langkah', '.8', '--kerja', '2'))
    h = []   # potongan waktu adegan itu saja
    for a, x, z in lama['adegan']:
        if a in PIL: jalan('titik', *N('cek-titik.cjs', '--langkah', '.4', '--kerja', '1', '--dari', str(x + .02), '--sampai', str(z))); h.append(OUT['titik'])
    OUT['titik'] = (max(x[0] for x in h), '\n'.join(x[1] for x in h)) if h else (0, '')
PETAK, PETAK0 = f'{K}/cek-lemah-petak.json', f'{K}/gerbang-petak.json'
def lemah(): jalan('lemah', *N('cek-lemah.cjs', '--json'))   # selalu semua adegan: muka orang dibandingkan antar adegan
def ikut_berubah():
    a, b = dict(muat(PETAK0, [])), dict(muat(PETAK, [])); beda = lambda p, q: len(p) != len(q) or max(abs(x - y) for f, g in zip(p, q) for x, y in zip(f, g)) > 12   # 12 dari 1000
    return [n for n in b if n not in PIL and (n not in a or beda(a[n], b[n]))]
IKUT = []
# dua cek browser sekaligus, tidak lebih: tiap cek membuka 1-3 halaman (memori 16 GB pernah habis). Yang selesai dulu mengambil cek berikutnya.
KJ = [lambda: jalan('tembus', *N('cek-tembus.cjs', '--baris', '0', *AD)), lemah, titik, lambda: jalan('gerak', *N('cek-gerak.cjs'))]
if not PIL: KJ.insert(2, lambda: jalan('orang', *N('cek-orang.cjs', '--kerja', '2')))
if PUB: KJ.append(lambda: jalan('pub', 'node', T + 'cek-pub.cjs', PUB))
def jalur():
    while KJ:
        try: f = KJ.pop(0)
        except IndexError: return
        f()
t0 = time.time()
if PIL:   # gambar semua adegan dibandingkan dengan gerbang sebelumnya dulu, supaya perbaikan yang merusak adegan lain ikut dicek
    KJ.remove(lemah); lemah()
    if OUT['lemah'][0] == 0: IKUT = ikut_berubah(); PIL += IKUT; AD = ('--adegan', ','.join(PIL))
    if IKUT: print('Ikut berubah, jadi ikut dicek:', ', '.join(IKUT))
TH = [threading.Thread(target=jalur) for _ in range(2)]; [x.start() for x in TH]
jalan('vo', 'python3', T + 'cek-vo.py', EP); jalan('resep', 'python3', T + 'cek-resep.py', EP); jalan('panen', 'python3', T + 'cek-panen.py', EP); [x.join() for x in TH]
jalan('alur', 'python3', T + 'cek-alur.py', EP)   # terakhir: membaca resep.json yang baru ditulis cek-lemah
H = []; WJ = muat(f'motion/episodes/{EP}/gerbang-wajar.json', [])
def catat(daftar, ad, jenis, apa, t=None): H.append({'daftar': daftar, 'ad': ad, 'jenis': jenis, 'apa': apa, **({'t': round(t, 2)} if t is not None else {})})
ekor = lambda s, n=3: ' / '.join([x.strip() for x in s.strip().split('\n') if x.strip()][-n:])[:400]
for nm, jenis in (('vo', 'NARATOR TIDAK SEJAJAR'), ('resep', 'BACAAN BELUM LENGKAP'), ('alur', 'RENCANA TIDAK COCOK'), ('pub', 'HALAMAN PRATINJAU RUSAK')):
    if nm in OUT and OUT[nm][0]: catat('GAGAL', '-', jenis, ekor(OUT[nm][1], 8 if nm == 'alur' else 3))
# alat yang mati tidak boleh dianggap lulus
for nm, ok in (('tembus', (0, 1)), ('gerak', (0, 1)), ('lemah', (0,)), ('titik', (0, 1)), ('orang', (0,))):
    if nm in OUT and OUT[nm][0] not in ok: catat('GAGAL', '-', 'ALAT CEK MATI', f'{nm}: {ekor(OUT[nm][1])}')
for nm in OUT:
    if 'GALAT' in OUT[nm][1] and nm not in ('pub',) and OUT[nm][0] in (0, 1): catat('GAGAL', '-', 'GALAT DI HALAMAN', f"{nm}: {next(l for l in OUT[nm][1].split(chr(10)) if 'GALAT' in l)[:300]}")
if OUT['titik'][0] == 1:
    for m in re.finditer(r'^\s+([\d.]+)\s+(\S+)\s+(\d+) titik', OUT['titik'][1], re.M): catat('GAGAL', m[2], 'KOTAK HITAM', f'{m[3]} titik rusak', float(m[1]))
if OUT['tembus'][0] in (0, 1):
    for g in muat(f'{K}/cek-tembus.json', []):
        if g.get('wajar') or PIL and g['ad'] not in PIL: continue
        j, besar = g['jenis'], g['skor'] >= 3; s = f"orang #{g['i']}: {g['apa']}"
        if j in ('NEMBUS', 'UKURAN') or j == 'TAKSAMPAI' and g['kotak'][2] > .3 or j in ('BERTUMPUK', 'MELAYANG', 'SELIP', 'SILANG', 'KERUT') and besar: catat('GAGAL', g['ad'], {'NEMBUS': 'TEMBUS', 'UKURAN': 'UKURAN BERUBAH', 'TAKSAMPAI': 'TANGAN TIDAK SAMPAI', 'SELIP': 'KAKI MELUNCUR', 'SILANG': 'LENGAN MENYILANG'}.get(j, j), s, g['t'])
        elif besar: catat('LEMAH', g['ad'], j, s, g['t'])
    m = re.search(r'GERAK LAMBAT: (.*)', OUT['tembus'][1])
    if m and not PIL and ('TIDAK ADA' in m[1] or '←' in m[1]): catat('LEMAH', '-', 'GERAK LAMBAT TIDAK TERASA', m[1].strip())
if OUT['gerak'][0] in (0, 1):
    GR = [g for g in muat(f'{K}/cek-gerak.json', []) if not PIL or g[0] in PIL]; pc = lambda g: float(g[4].split('%')[0])
    # 'Scene' = induk benda yang sama. Benda hilang tepat saat benda lain seukuran muncul = tukar model yang disengaja (kokpit dekat → pesawat utuh)
    GR = [g for g in GR if g[2] != 'Scene' or not any(q[2] != 'Scene' and q[0] == g[0] and q[3] == g[3] and abs(q[1] - g[1]) < .01 for q in GR)]
    tukar = lambda g: g[3][:6] in ('HILANG', 'MUNCUL') and any(q[0] == g[0] and {q[3][:6], g[3][:6]} == {'HILANG', 'MUNCUL'} and abs(q[1] - g[1]) < .07 and .5 < pc(q) / pc(g) < 2 for q in GR)
    for g in GR:
        if not tukar(g): catat('LEMAH' if g[3].startswith('BERHENTI') else 'GAGAL', g[0], g[3].upper(), f'{g[2]}: {g[4]}', g[1])
m = re.search(r'^JSON (.*)$', OUT['lemah'][1], re.M)
for x in json.loads(m[1]) if m else []: catat(x['daftar'], x['ad'], x['jenis'], x['apa'])
for h in H:
    w = next((w for w in WJ if w['ad'] == h['ad'] and h['jenis'].startswith(w['jenis']) and h['jenis'].startswith(('MUNCUL', 'HILANG', 'MELONCAT', 'BERHENTI', 'MUKA'))), None)
    if w: h['daftar'] = 'WAJAR'; h['alasan'] = w['alasan']
ADG = muat(f'{K}/cek-lemah.json', {}).get('waktu') or (lama or {}).get('adegan', [])
DARI_LEMAH = ('MUKA', 'AWAL SAMA', 'CUMA KAMERA', 'GAMBAR MIRIP', 'ORANG TERLALU')   # cek-lemah selalu mengukur semua adegan, jadi yang lama tidak dibawa
if PIL: H += [h for h in lama['temuan'] if not h['jenis'].startswith(DARI_LEMAH) and h['ad'] not in PIL and h['ad'] != '-' or h['ad'] == '-' and h['jenis'].startswith('GERAK LAMBAT')]
# satu baris per adegan + jenis: temuan yang sama di detik berbeda digabung
G, urut = {}, {a[0]: i for i, a in enumerate(ADG)}
for h in H: G.setdefault((h['daftar'], h['ad'], h['jenis']), []).append(h)
ringkas = sorted(G.items(), key=lambda x: (urut.get(x[0][1], -1), x[0][2]))
if OUT['lemah'][0] == 0: shutil.copy(PETAK, PETAK0)
json.dump({'ep': EP, 'sha': SHA, 'ulang': ulang, 'adegan': ADG, 'temuan': H}, open(f'{K}/gerbang.json', 'w'), indent=1, ensure_ascii=False)
def baris(d):
    for (q, ad, j), v in ringkas:
        if q != d: continue
        dt = sorted({f"{x['t']:.1f}" for x in v if 't' in x}, key=float); yield f"{(str(urut[ad] + 1) + ' ' + ad) if ad in urut else 'seluruh video' if ad == '-' else ad} · {j}{' · detik ' + ', '.join(dt[:6]) if dt else ''} · {v[0]['apa']}{f' (+{len(v) - 1} lagi)' if len(v) > 1 else ''}{' · disengaja: ' + v[0]['alasan'] if 'alasan' in v[0] else ''}"
D = {d: list(baris(d)) for d in ('GAGAL', 'LEMAH', 'WAJAR')}
open(f'{K}/gerbang.md', 'w').write(f'# {EP}: hasil gerbang\n' + ''.join(f'\n## {j} ({len(D[d])})\n' + ''.join(f'- {x}\n' for x in D[d]) for d, j in (('GAGAL', 'GAGAL, wajib dibetulkan'), ('LEMAH', 'LEMAH, user yang memutuskan'), ('WAJAR', 'Sudah dijelaskan'))))
for d, j in (('GAGAL', 'GAGAL (wajib dibetulkan)'), ('LEMAH', 'LEMAH (tidak dibetulkan sendiri; kirim ke user bersama pratinjau)'), ('WAJAR', 'SUDAH DIJELASKAN')):
    if D[d] or d != 'WAJAR': print(f'\n== {j}: {len(D[d])}'); [print('  -', x) for x in D[d]]
if 'orang' in OUT: s = [l.split()[1] for l in OUT['orang'][1].split('\n') if l.rstrip().endswith(('KOSONG', 'SENDIRI'))]; print(f"\nAdegan sepi (kosong atau sendirian, cocokkan dengan rencana.md): {', '.join(s) or 'tidak ada'}")
if OUT['panen'][1].strip(): print('Panen (untuk langkah Simpan):', ekor(OUT['panen'][1], 2))
print(f"Lama: {time.time() - t0:.0f} dtk (" + ', '.join(f'{k} {v:.0f}' for k, v in LAMA_DTK.items() if v > 3) + ')')
if not PUB: print('Halaman pratinjau BELUM dicek: folder pub tidak disebut')
if D['GAGAL']:
    n = ','.join(dict.fromkeys(k[1] for k, _ in ringkas if k[0] == 'GAGAL' and k[1] != '-'))
    print('\nGERBANG: ADA YANG GAGAL. ' + ('Sudah 2 kali dibetulkan: berhenti, lapor ke user adegan mana dan kenapa.' if ulang >= 2 else f'Betulkan semuanya sekali tulis, rakit, bangun-pub, lalu: motion/tools/gerbang.sh {EP} {PUB or "<folder pub>"}' + (f' --adegan {n}' if n else '')))
    sys.exit(1)
print('\nGERBANG: LULUS. Kirim pratinjau bersama daftar LEMAH di ' + f'{K}/gerbang.md')
