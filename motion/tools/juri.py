#!/usr/bin/env python3
"""Juri banding (motion/PANDUAN.md): episode baru dinilai BERSAMA patokan 039 dan 041, tanpa juri tahu yang mana.
Alur sejak 27 Des 2026 (keputusan user): juri rencana tulisan DIHAPUS; lembar kasar paling banyak 2 putaran; juri penuh 1 kali + 1 revisi.
  juri.py siap <EP> --kasar     lembar kasar (semua adegan ada, belum ada gerak halus, efek, suara); juri diberi tahu itu, plus gambar kecil resep kamera
  juri.py siap <EP>             video jadi (juri penuh)
  juri.py siap <EP> --adegan 3,7   nilai ulang hanya adegan yang diubah (lembar-juri.cjs <EP> --adegan 3,7 dulu); digabung dengan nilai adegan lain
  juri.py nilai <EP> [--kasar] [--adegan …] [--simpan]   hitung; --simpan menulis skor-kasar.json / skor.json + catatan juri tiap putaran di motion/episodes/<EP>/juri/ + catat ke motion/resep/asal.json, lalu memperbarui motion/POLA-9.md (pola-9.py). Keluar 0 kalau lulus (>= 9,0)
  juri.py jalan <EP> [--kasar] [--pilih "16:C,18:B,J"]   "jalan ke 9": tiap kelemahan + usul juri + kenaikannya; --pilih menghitung perkiraan dan menulis jalan.json (revisi hanya boleh kalau >= 9,3 dan paling banyak 8 adegan)
     Perkiraan memakai angka "jadi" yang DITULIS JURI, bukan anggapan semua naik ke 2 (055: perkiraan 9,53 dan 10,67, hasilnya 8,1 dua kali). Juri berbeda = yang lebih rendah; tanpa usul = tidak naik.
     Di penilaian berikutnya, nilai yang didapat dibandingkan dengan janji itu dan selisihnya dicatat di jalan.json ("hasil").
     KUNCI (user, 27 Des): adegan yang rata-rata dua jurinya >= 9 tidak boleh dipilih; di adegan yang direvisi, butir yang sudah 2 dari kedua juri dijaga ("jaga" di jalan.json).
     Turun di kedua juri sesudah revisi = "mundur": wajib dipilih lagi di putaran berikutnya. Membuka kunci: --buka "11=tembus" (alasan: tembus, rusak, atau user kalau user sendiri yang meminta).
     siap membandingkan gambar tiap adegan dengan putaran lalu: adegan terkunci yang gambarnya berubah = berhenti.
  juri.py usul <EP> [--kasar] [--ambil]   nilai lama yang belum punya usul (055): minta usul saja tanpa menilai ulang; --ambil memasukkannya. Tidak memakai jatah putaran
  juri.py banding <EP>          uji ukur: nilai lembar kasar lawan nilai jadi per adegan (055 ulang)
Total = 9 + (angka episode - angka patokan); cerita = 9 + selisih A, C, E saja (skala 10); NILAI = yang terendah, dirata-rata dua juri.
Untuk 055 ke atas nilai SELALU disimpan, dan siap menolak: putaran di atas batas, revisi tanpa jalan.json yang boleh (>= 9,3), juri penuh tanpa lembar kasar yang lulus,
serta resep yang tidak cocok dengan kode (cek-alur.py). --izin-user hanya kalau user sendiri yang meminta lanjut; tercatat di riwayat.
Angka episode = 70% rata-rata adegan (ditimbang durasi, tiap adegan /12) + 30% F..J."""
import glob, hashlib, json, os, random, re, shutil, signal, sys, tempfile, subprocess
signal.signal(signal.SIGPIPE, signal.SIG_DFL)
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); C = f'{R}/qa/contoh-adegan'

def opsi(n):
    i = sys.argv.index(n) if n in sys.argv else -1; return sys.argv[i + 1] if 0 <= i < len(sys.argv) - 1 else ''
A = [a for i, a in enumerate(sys.argv[1:], 1) if not a.startswith('--') and sys.argv[i - 1] not in ('--adegan', '--pilih', '--buka')]
if len(A) < 2: sys.exit(__doc__)
mode, EP = A[0], A[1]; SIMPAN, KASAR = '--simpan' in sys.argv, '--kasar' in sys.argv
IZIN = '--izin-user' in sys.argv; BARU = (re.match(r'\d+', EP) or [0])[0]; BARU = int(BARU) >= 55
if BARU and mode == 'nilai': SIMPAN = True
BATAS = 3 if KASAR else 2   # penilaian: yang pertama + revisi (kasar 2, jadi 1)
ULANG = [x.strip() for x in opsi('--adegan').split(',') if x.strip()]
if '--rencana' in sys.argv: sys.exit('Juri rencana tulisan sudah DIHAPUS (keputusan user 27 Des 2026: 054 lulus 9,3 di tulisan lalu 8,0 di video). Pakai lembar kasar: lembar-juri.cjs <EP>, lalu juri.py siap <EP> --kasar')
O = f'{R}/output/mf/{EP}'; JENIS = 'kasar' if KASAR else 'jadi'
ED = (glob.glob(f'{R}/motion/episodes/{EP}') or glob.glob(f'{R}/motion/episodes/{EP[:3]}-*') or [f'{R}/motion/episodes/{EP}'])[0]
SKOR = f'{ED}/skor-kasar.json' if KASAR else f'{ED}/skor.json'
# meja di folder bernama acak: nama episode di alamatnya membocorkan ke juri mana yang sedang diuji
JM = JENIS + ('-ulang' if ULANG else '')
M = f'{tempfile.gettempdir()}/juri-' + hashlib.sha1((EP + JM).encode()).hexdigest()[:8]; KUNCI = f'{O}/kunci-{JM}.json'; HE, HP = 'ABCDES', 'FGHIJ'; MAKS = 8   # adegan yang boleh disentuh satu putaran revisi
BENTUK_USUL = '''"usul": {"16:C": {"jadi": 2, "ubah": "api mengecil sampai padam dalam satu bidikan"}, "J": {"jadi": 1, "ubah": "...", "adegan": [16, 17]}}'''
TULIS_USUL = 'satu usul: "ubah" = perbaikan konkret, yaitu apa yang harus TERLIHAT di layar (bukan "perjelas" atau "lebih dramatis"), dan "jadi" = nilai yang jujur menurutmu tercapai kalau hanya itu yang dikerjakan (0, 1, atau 2; boleh sama dengan sekarang kalau tidak akan naik). Ragu = angka yang lebih rendah. Untuk F sampai J tulis juga "adegan": nomor adegan yang harus diubah'
def baris(p): return [[x.strip() for x in l.strip().strip('|').split('|')] for l in open(p) if re.match(r'^\| *\d+ *\|', l)]
def kartu(): return re.search(r'<!-- KARTU -->(.*?)<!-- /KARTU -->', open(f'{R}/motion/PANDUAN.md').read(), re.S)[1].strip() + '\n'
def kolom(p, nama):  # isi kolom bernama di tabel rencana.md, per nomor adegan
    if not os.path.exists(p): return {}
    L = [l for l in open(p) if l.startswith('|')]; hd = next(([x.strip().lower() for x in l.strip().strip('|').split('|')] for l in L if not re.match(r'^\| *\d', l) and nama in l.lower()), None)
    if not hd: return {}
    j = hd.index(next(x for x in hd if nama in x)); return {b[0]: b[j] for b in baris(p) if len(b) > j and b[j] not in ('', '-', '—')}
def resep_episode(ep):  # nomor adegan → resep kamera: episode baru dari rencana.md, patokan dari motion/resep/asal.json
    if ep in ('039', '041'):
        a = json.load(open(f'{R}/motion/resep/asal.json')).get(ep, []); return {str(x['no']): x['kamera'] for x in a if x.get('kamera')}
    return kolom(f'{ED}/rencana.md', 'resep kamera')
def lembar_resep(rs, tuju):  # gambar kecil resep dari motion/resep/kamera.jpg, diberi nomor adegan
    if not rs: return False
    from PIL import Image, ImageDraw, ImageFont
    KR = json.loads(re.search(r'const KR = (\[[^\]]*\])', open(f'{R}/motion/resep/uji-resep.src').read())[1].replace("'", '"')); L = Image.open(f'{R}/motion/resep/kamera.jpg'); w, h = L.width // 6, L.height // -(-len(KR) // 6)
    rs = [(k, v) for k, v in sorted(rs.items(), key=lambda x: int(x[0])) if v in KR]
    if not rs: return False
    tw, th = 150, int(150 * h / w); I = Image.new('RGB', (min(6, len(rs)) * tw, -(-len(rs) // 6) * th), (255, 255, 255)); d = ImageDraw.Draw(I)
    try: F = ImageFont.truetype('DejaVuSans-Bold.ttf', 20)
    except Exception: F = ImageFont.load_default()
    for n, (k, v) in enumerate(rs):
        i = KR.index(v); x, y = n % 6 * tw, n // 6 * th; I.paste(L.crop((i % 6 * w, i // 6 * h, i % 6 * w + w, i // 6 * h + h)).resize((tw, th)), (x, y)); d.rectangle([x, y + th - 28, x + 40, y + th], fill=(0, 0, 0)); d.text((x + 5, y + th - 26), k, fill=(255, 230, 0), font=F)
    I.save(tuju, quality=85); return True
def entri(J, n):  # rencana 'jalan ke 9' yang berlaku untuk revisi ke-n: yang terbaru dan boleh, kalau tidak ada yang terbaru saja
    return next((x for x in sorted(reversed(J.get('putaran', [])), key=lambda x: not x['boleh']) if x['gerbang'] == JENIS and x['dari_skor_riwayat'] == n), None)
def terkunci(H):  # adegan yang sudah >= 9 menurut rata-rata kedua juri dan tidak dinilai tak terbaca / rusak oleh satu pun: jangan disentuh
    return {k for k in H[0][1]['a'] if sum(sum(e['a'][k]) for _, e in H) / len(H) / 1.2 >= 9 and all(e['a'][k][0] and e['a'][k][3] for _, e in H)}
def gambar_lalu(n): return f'{O}/juri-lalu/{JENIS}-{n}'   # 3 gambar tiap adegan yang dinilai di putaran ke-n (lokal, tidak di-commit)
def berubah(n):  # adegan → bagian layar yang berubah dibanding putaran ke-n (0..1). Halaman dihitung dari waktu, jadi adegan yang tidak disentuh hasilnya sama
    from PIL import Image, ImageChops
    out = {}; kecil = lambda f: Image.open(f).convert('RGB').resize((68, 120))
    for f in sorted(glob.glob(f'{O}/juri/a[0-9]*-[0-9].jpg')):
        l = f'{gambar_lalu(n)}/{os.path.basename(f)}'
        if os.path.exists(l): h = ImageChops.difference(kecil(f), kecil(l)).convert('L').histogram(); k = str(int(os.path.basename(f)[1:].split('-')[0])); out[k] = max(out.get(k, 0), sum(h[20:]) / sum(h))
    return out
def cek_kunci(n):  # sebelum juri ulang: yang dikunci harus masih sama, yang tidak dipilih diberi peringatan
    P = f'{ED}/jalan.json'; x = entri(json.load(open(P)), n) if os.path.exists(P) else None
    if not x or 'kunci' not in x: return
    if not os.path.isdir(gambar_lalu(n)): print('  ingat: gambar putaran lalu tidak ada di mesin ini, jadi adegan terkunci (' + (', '.join(x['kunci']) or '-') + ') tidak bisa dibandingkan otomatis: pastikan sendiri tidak berubah'); return
    B = {k: v for k, v in berubah(n).items() if v > .1 and k not in x['adegan'] and k not in x.get('buka', {})}; kena = [k for k in B if k in x['kunci']]; lain = [k for k in B if k not in x['kunci']]
    if lain: print('  ingat: adegan ini berubah padahal tidak dipilih di jalan ke 9: ' + ', '.join(f'{k} ({B[k]:.0%} layar)' for k in lain))
    if kena: sys.exit('BERHENTI: adegan yang sudah >= 9 dikunci, tapi gambarnya berubah: ' + ', '.join(f'{k} ({B[k]:.0%} layar)' for k in kena) + f'. Kembalikan ke versi putaran lalu (gambarnya: {os.path.relpath(gambar_lalu(n), R)}). Memang harus dibuka? ulangi jalan --pilih yang sama dengan --buka "<nomor>=tembus|rusak|user"')
def boleh(n, tercatat=False):  # revisi ke-n sudah punya rencana 'jalan ke 9' yang memenuhi syarat?
    p = f'{ED}/jalan.json'; return os.path.exists(p) and any(x['gerbang'] == JENIS and x['dari_skor_riwayat'] == n and (x['boleh'] or tercatat) for x in json.load(open(p))['putaran'])
def tembus():  # 055 ke atas: orang tidak boleh menembus apa pun SEBELUM juri dipanggil (user, 27 Des 2026). Hasilnya dari cek-tembus.cjs cara ketat pada halaman yang sama persis
    P, H = f'{O}/cek-tembus-ketat.json', f'{O}/index.html'; cara = f'node motion/tools/cek-tembus.cjs {EP} --potret 16'
    if not os.path.exists(P): return f'cek tembus belum dijalankan: {cara}'
    x = json.load(open(P)); kini = hashlib.sha1(b''.join(open(f, 'rb').read() for f in [H] + sorted(glob.glob(f'{O}/*.js')))).hexdigest() if os.path.exists(H) else ''; belum = [a for a in x['semua'] if a not in x['adegan']]; kena = {a: v for a, v in x['adegan'].items() if v}
    if x['sidik'] != kini: return f'halaman berubah sesudah cek tembus terakhir, jalankan lagi: {cara}'
    if belum: return f'cek tembus baru sebagian (belum: {", ".join(belum)}), jalankan tanpa --adegan: {cara}'
    if kena: return f'masih ada yang tembus, harus NEMBUS 0 dulu: ' + '; '.join(f'{a}: {v[0]["apa"]}' + (f' (gerak {v[0]["gerak"]})' if v[0].get('gerak') else '') + (f' +{len(v) - 1} lagi' if len(v) > 1 else '') for a, v in kena.items())
def patokan(pat, P):  # lembar dan kalimat patokan. Episode uji yang hanya bagian awal (meta.json "potongan": detik) dilawan bagian awal patokan yang sama panjang
    F, T = sorted(glob.glob(f'{C}/patokan-{pat}-*.jpg')), f'{C}/patokan-{pat}.md'
    if not P: return F, T
    from PIL import Image
    B = [l for l in open(T) if re.match(r'^\| *\d+ *\|', l)]; n, s = 0, 0
    for l in B:
        x = float(l.split('|')[3])
        if s + x / 2 > P: break
        n += 1; s += x
    D = tempfile.mkdtemp(); out = []; w, h = 614, 370   # ukuran kotak lembar-juri.cjs, 12 kotak per lembar
    for p, f in enumerate(F):
        m = min(12, n - p * 12)
        if m <= 0: break
        L = Image.open(f); I = Image.new('RGB', (L.width, -(-m // 3) * h), (255, 255, 255))
        for i in range(m): k = (i % 3 * w, i // 3 * h); I.paste(L.crop((*k, k[0] + w, k[1] + h)), k)
        out.append(f'{D}/{p}.jpg'); I.save(out[-1], quality=92)
    open(f'{D}/k.md', 'w').writelines(B[:n]); return out, f'{D}/k.md'
def siap():
    mt = f'{R}/episodes/{EP}/meta.json'; POT = json.load(open(mt)).get('potongan') if os.path.exists(mt) else None
    if BARU:
        if subprocess.call([sys.executable, f'{R}/motion/tools/cek-resep.py', EP]) or subprocess.call([sys.executable, f'{R}/motion/tools/cek-alur.py', EP]): sys.exit(1)
        lalu = json.load(open(SKOR)) if os.path.exists(SKOR) else {}; riw = lalu.get('riwayat', []); alasan = ''; pk = f'{ED}/skor-kasar.json'
        if not KASAR and not (os.path.exists(pk) and json.load(open(pk)).get('lulus')): alasan = 'lembar kasar belum lulus (juri.py siap <EP> --kasar). Sudah habis 2 revisi: lapor ke user adegan mana dan kurang berapa'
        elif len(riw) >= BATAS: alasan = f'jatah juri {JENIS} habis ({len(riw)} penilaian = 1 + {BATAS - 1} revisi). Tutup, lalu lapor ke user adegan mana dan kurang berapa'
        elif riw and lalu.get('lulus'): alasan = f'{JENIS} sudah lulus, jangan dinilai lagi'
        elif riw and not boleh(len(riw)): alasan = f'revisi belum punya "jalan ke 9" yang boleh (perkiraan >= 9,3): juri.py jalan {EP}{" --kasar" if KASAR else ""} --pilih "..."'
        elif riw and not KASAR and not ULANG: alasan = 'revisi video jadi hanya menilai ulang adegan yang diubah: pakai --adegan <nomor,nomor>'
        tb = tembus()
        if tb: sys.exit('BERHENTI: ' + tb)
        if alasan and not IZIN: sys.exit('BERHENTI: ' + alasan)
        if IZIN and riw and not boleh(len(riw), True): sys.exit(f'BERHENTI: izin user melewati batas putaran dan syarat 9,3, tapi pilihannya tetap harus tercatat dulu supaya janjinya bisa dicek: juri.py jalan {EP}{" --kasar" if KASAR else ""} --pilih "..."')
        if riw: cek_kunci(len(riw))
    shutil.rmtree(M, ignore_errors=True); K = {}
    if ULANG and not os.path.exists(SKOR): sys.exit(f'--adegan butuh nilai sebelumnya ({os.path.relpath(SKOR, R)}): nilai dulu seluruh video')
    for k, pat in enumerate(('039', '041'), 1):
        D = f'{M}/{k}'; os.makedirs(D); hrf = ['P', 'Q']; random.shuffle(hrf); K[str(k)] = {'patokan': pat, 'P' if hrf[0] == 'P' else 'Q': 'episode', 'Q' if hrf[0] == 'P' else 'P': 'patokan'}; ringkas = []; ada_resep = []
        for h, ep in ((hrf[0], True), (hrf[1], False)):
            F, T = (sorted(glob.glob(f'{O}/juri/bisu-*.jpg')), f'{O}/juri/kalimat.md') if ep else patokan(pat, POT)
            if not F: sys.exit('belum ada lembar: jalankan dulu  node motion/tools/lembar-juri.cjs ' + EP + (' --adegan ' + ','.join(ULANG) if ULANG else ''))
            for i, f in enumerate(F, 1): shutil.copy(f, f'{D}/{h}-bisu-{i}.jpg')
            B = baris(T); d = [float(b[2]) for b in B]; open(f'{D}/{h}-kalimat.md', 'w').write('| # | dtk | kalimat |\n|---|---|---|\n' + ''.join(f'| {b[0]} | {b[2]} | {b[3]} |\n' for b in B))
            if KASAR and lembar_resep(resep_episode(EP if ep else pat), f'{D}/{h}-resep.jpg'): ada_resep.append(h)
            ringkas.append(f'{h}: {len(d)} adegan, rata-rata {sum(d) / len(d):.1f} dtk, terpendek {min(d)}, terpanjang {max(d)}')
        open(f'{D}/kartu.md', 'w').write(kartu()); hE = next(h for h in 'PQ' if K[str(k)][h] == 'episode')
        kasar = (f' Salah satu video mungkin masih LEMBAR KASAR: gerak halus, asap, ledakan, cahaya akhir, dan suara belum ada. Jangan turunkan nilai karena itu. Tapi KEJADIAN KUNCINYA harus sudah terlihat walau bentuknya masih kasar (api mengecil lalu padam, perban terpasang, benda patah dua, orang jatuh): kalau kalimatnya menyebut kejadian dan gambarnya tidak menunjukkannya, turunkan A dan C seperti biasa. Nilai apa yang terbaca, apa yang berubah, susunan bidikan, dan sudut kamera. D hanya untuk bentuk yang rusak, tembus, atau salah tempat.'
                 + (f' Berkas {" dan ".join(f"{h}-resep.jpg" for h in ada_resep)}: gambar kecil sudut kamera yang dimaksud untuk adegan bernomor itu (dibuka di langkah 2), untuk membayangkan bidikan yang belum halus; bukan alasan menaikkan nilai.' if ada_resep else '')) if KASAR else ''
        ulang = f' Untuk {hE} hanya adegan {", ".join(ULANG)} yang ada di lembar: nilai A sampai E dan S hanya untuk nomor itu. F sampai J untuk {hE} isi 1 semua (tidak dipakai) dan tidak perlu usul.' if ULANG else ''
        print(f'''\n===== PERINTAH JURI {k} (salin apa adanya ke alat Agent, general-purpose, tanpa konteks tambahan) =====
Kamu juri video pendek sejarah (9:16, animasi 3D kartun). Ada dua video, P dan Q, dari pembuat berbeda. Kamu tidak tahu ceritanya. Folder: {D}{kasar}{ulang}
(1) Buka HANYA semua P-bisu-*.jpg dan Q-bisu-*.jpg. Tiap kotak bernomor satu adegan: gambar awal, tengah, akhir. Tulis tebakan singkat untuk tiap nomor di P dan Q: siapa atau apa, sedang terjadi apa, apa yang berubah.
(2) Baru sesudah semua tebakan tertulis, buka P-kalimat.md, Q-kalimat.md, kartu.md{" dan berkas -resep.jpg" if ada_resep else ""}.{' Kedua video adalah bagian awal dari cerita yang lebih panjang: berhentinya belum ending, jadi G menilai utasnya sampai titik itu dan J menilai puncak yang ada di bagian ini.' if POT else ''} Nilai A sampai E dan S untuk tiap adegan dan F sampai J untuk tiap video, dengan ukuran yang persis sama untuk keduanya. A dinilai dari tebakanmu tadi, jangan diubah. Jangan membuka berkas lain, dan jangan menebak judul atau asal videonya.
Irama: {"; ".join(sorted(ringkas))}.
(3) Tulis {D}/skor-P.json dan {D}/skor-Q.json, bentuknya {{"adegan": {{"1": [A,B,C,D,E,S], ...}}, "episode": {{"F":0,"G":0,"H":0,"I":0,"J":0}}, "catatan": {{"nomor": "alasan singkat untuk angka di bawah 2"}}, {BENTUK_USUL}}}.
Untuk SETIAP nilai di bawah 2 di kedua video, A sampai E, S, dan F sampai J, tulis {TULIS_USUL}.
Balas maksimal 150 kata: mana yang lebih kuat dan kenapa, lalu lima adegan terlemah dari MASING-MASING beserta perbaikannya.''')
    os.makedirs(O, exist_ok=True); json.dump(K, open(KUNCI, 'w'))
def hitung(D, h, lama=None, cek_usul=False):
    S = json.load(open(f'{D}/skor-{h}.json')); d = {b[0]: float(b[1].replace(',', '.')) for b in baris(f'{D}/{h}-kalimat.md')}; a, e = S['adegan'], S['episode']
    if lama:   # nilai ulang sebagian: adegan lain dan F..J dari penilaian sebelumnya
        if not set(a) <= set(ULANG): sys.exit(f'{D}/skor-{h}.json menilai adegan di luar --adegan {",".join(ULANG)}')
        if set(a) != set(ULANG): sys.exit(f'{D}/skor-{h}.json belum menilai semua adegan {",".join(ULANG)}')
        a = {**lama['a'], **a}; e = lama['e']
    if set(a) != set(d) or any(len(v) != 6 or any(x not in (0, 1, 2) for x in v) for v in a.values()) or any(e.get(x) not in (0, 1, 2) for x in HP): sys.exit(f'{D}/skor-{h}.json belum lengkap')
    u = S.get('usul') or {}
    if lama: u = {**{k: v for k, v in (lama.get('usul') or {}).items() if k.split(':')[0] not in ULANG}, **{k: v for k, v in u.items() if k not in HP}}
    if BARU and cek_usul: periksa_usul(u, a, e, f'{D}/skor-{h}.json', ULANG or None)
    return {**angka(a, e, d, S.get('catatan', {})), 'usul': u}
def rendah(a, e, hanya=None):  # semua butir di bawah 2: '16:C', …, 'F'..'J'
    return [f'{k}:{h}' for k in a if not hanya or k in hanya for i, h in enumerate(HE) if a[k][i] < 2] + ([] if hanya else [h for h in HP if e[h] < 2])
def periksa_usul(u, a, e, nama, hanya=None):
    salah = []
    for b in rendah(a, e, hanya):
        x = u.get(b)
        if not isinstance(x, dict) or type(x.get('jadi')) is not int or x['jadi'] not in (0, 1, 2) or len(str(x.get('ubah') or '').strip()) < 8: salah.append(b)
        elif b in HP and x['jadi'] > e[b] and not (isinstance(x.get('adegan'), list) and x['adegan'] and all(str(n) in a for n in x['adegan'])): salah.append(b + ' (adegan)')
    if salah: sys.exit(f'{nama}: usul juri belum lengkap untuk {", ".join(salah)}. Minta juri yang sama melengkapinya (bentuk: {BENTUK_USUL})')
def angka(a, e, d, c=None):
    T = sum(d.values()); ad = sum(sum(v) / 1.2 * d[k] for k, v in a.items()) / T; return dict(n=.7 * ad + .3 * sum(e[x] for x in HP), ad=ad, a=a, e=e, d=d, T=T, c=c or {}, r=[sum(v[i] for v in a.values()) / len(a) for i in range(6)])
def campur(p, l, e):  # patokan untuk nilai ulang sebagian: adegan lama dibanding patokan juri lama, adegan baru dibanding patokan juri baru
    w = sum(e['d'][k] for k in ULANG) / e['T']; c = len(ULANG) / len(e['d']); ad = w * p['ad'] + (1 - w) * l['ad']
    return dict(n=.7 * ad + .3 * sum(l['e'][x] for x in HP), ad=ad, e=l['e'], r=[c * x + (1 - c) * y for x, y in zip(p['r'], l['r'])])
def ringkas(H):  # H: [(patokan, episode)] per juri → nilai, total, cerita, sudut, adegan 0
    T = [9 + e['n'] - p['n'] for p, e in H]; Cr = [9 + sum(e['r'][i] - p['r'][i] for i in (0, 2, 4)) * 10 / 6 for p, e in H]; NT, NC = sum(T) / len(T), sum(Cr) / len(Cr)
    a = H[0][1]['a']; sud = sum(sum(v[5] == 2 for v in e['a'].values()) / len(a) for _, e in H) / len(H)
    nol = {i: [k for k in a if all(e['a'][k][i] == 0 for _, e in H)] for i in (0, 3)}; return min(NT, NC), NT, NC, sud, nol, T, Cr
def nilai():
    K = json.load(open(KUNCI)); H = []; lama = json.load(open(SKOR)).get('mentah') if ULANG else None
    if ULANG and not lama: sys.exit(f'{os.path.relpath(SKOR, R)} belum menyimpan nilai mentah per juri: nilai ulang seluruh video')
    if [1 for k in K for h in 'PQ' if not os.path.exists(f'{M}/{k}/skor-{h}.json')]: sys.exit('juri belum selesai: skor-P.json / skor-Q.json belum lengkap di ' + M)
    print(EP, '· gerbang', JENIS + (' · nilai ulang adegan ' + ','.join(ULANG) if ULANG else ''))
    for k in K:
        x = {K[k][h]: hitung(f'{M}/{k}', h, lama[int(k) - 1] if lama and K[k][h] == 'episode' else None, K[k][h] == 'episode') for h in 'PQ'}; e, p = x['episode'], x['patokan']; H.append((campur(p, lama[int(k) - 1]['p'], e) if lama else p, e))
    N, NT, NC, sud, nol, T, Cr = ringkas(H)
    for (p, e), t, c, k in zip(H, T, Cr, K): print(f'  lawan {K[k]["patokan"]}: total {t:.1f} · cerita {c:.1f}   ' + '  '.join(f'{h} {e["r"][i]:.2f}/{p["r"][i]:.2f}' for i, h in enumerate(HE)) + '   ' + ' '.join(f'{h}{e["e"][h]}/{p["e"][h]}' for h in HP))
    stop = (['tidak terbaca oleh kedua juri: adegan ' + ', '.join(nol[0])] if nol[0] else []) + (['rusak menurut kedua juri: adegan ' + ', '.join(nol[3])] if nol[3] else []) + ([f'sudut kamera biasa saja: baru {sud:.0%} adegan bernilai S = 2, perlu 50% (patokan: qa/contoh-adegan/sudut-052.jpg)'] if sud < .5 else [])
    ok = N >= 8.95 and not stop; print(f'  NILAI {N:.1f}  (total {NT:.1f} · cerita {NC:.1f}, dipakai yang terendah)  sudut berani {sud:.0%}  ' + ('LULUS' if ok else 'BELUM LULUS (perlu 9,0)')); [print('  wajib dibetulkan:', s) for s in stop]
    a = H[0][1]['a']; g = {k: [min(e['a'][k][i] for _, e in H) for i in range(6)] for k in a}
    if not ok: print(f'  langkah berikut: python3 motion/tools/juri.py jalan {EP}{" --kasar" if KASAR else ""}  (daftar perbaikan + kenaikan nilainya)')
    if SIMPAN:
        lalu = json.load(open(SKOR)) if os.path.exists(SKOR) else {}; meja = hashlib.sha1(b''.join(open(f'{M}/{k}/skor-{h}.json', 'rb').read() for k in K for h in 'PQ')).hexdigest()[:8]
        sebelum = [x for x in lalu.get('riwayat', []) if x.get('meja') != meja]; riw = sebelum + [{'nilai': round(N, 2), 'lulus': ok, 'adegan_diulang': ULANG, 'meja': meja, **({'izin_user': True} if IZIN else {}), 'waktu': __import__('time').strftime('%Y-%m-%d %H:%M')}]
        json.dump({'gerbang': JENIS, 'lulus': ok, 'nilai': round(N, 1), 'total': round(NT, 1), 'cerita': round(NC, 1), 'sudut': round(sud, 2), 'adegan': g, 'riwayat': riw,
                   'mentah': [{'patokan': K[k]['patokan'], 'p': {x: p[x] for x in ('n', 'ad', 'r', 'e')}, 'a': e['a'], 'e': e['e'], 'd': e['d'], 'usul': e['usul']} for (p, e), k in zip(H, K)]}, open(SKOR, 'w'), indent=1)
        if glob.glob(f'{O}/juri/a[0-9]*-[0-9].jpg'):   # gambar yang barusan dinilai, pembanding untuk revisi berikutnya
            G, L = gambar_lalu(len(riw)), gambar_lalu(len(sebelum)); shutil.rmtree(G, ignore_errors=True)
            shutil.copytree(L, G) if os.path.isdir(L) else os.makedirs(G)
            for f in glob.glob(f'{O}/juri/a[0-9]*-[0-9].jpg'): shutil.copy(f, G)
        print('  disimpan:', os.path.relpath(SKOR, R)); janji_lalu = cek_janji(H, N, len(sebelum)); KASAR or catat_resep(g)
        catat_juri({'episode': os.path.basename(ED), 'gerbang': JENIS, 'ke': len(riw), 'waktu': riw[-1]['waktu'], 'meja': meja, 'nilai': round(N, 2), 'total': round(NT, 2), 'cerita': round(NC, 2), 'sudut': round(sud, 2), 'lulus': ok, 'adegan_diulang': ULANG,
                    'juri': [{'patokan': K[k]['patokan'], 'adegan': e['a'], 'episode': e['e'], 'catatan': e['c'], 'usul': e['usul'], 'nilai_patokan': {'adegan': p.get('a'), 'episode': p['e']}} for (p, e), k in zip(H, K)], **({'janji': janji_lalu} if janji_lalu else {})})
    sys.exit(0 if ok else 1)
def catat_juri(x):  # alasan, usul, dan janji lawan hasil tiap putaran: di-commit, dibaca pola-9.py (motion/POLA-9.md). Juri tidak pernah membacanya
    P = f"{ED}/juri/{x['gerbang']}-{x['ke']}.json"; os.makedirs(os.path.dirname(P), exist_ok=True); json.dump(x, open(P, 'w'), ensure_ascii=False, indent=1); print('  catatan juri:', os.path.relpath(P, R), '(ikut di-commit)')
    subprocess.call([sys.executable, f'{R}/motion/tools/pola-9.py', '--potret', EP] if x['gerbang'] == 'jadi' else [sys.executable, f'{R}/motion/tools/pola-9.py'])
def cek_janji(H, N, n):  # nilai yang didapat lawan "jadi" yang dijanjikan juri sebelumnya untuk butir yang dipilih
    P = f'{ED}/jalan.json'; J = json.load(open(P)) if os.path.exists(P) else {}; x = entri(J, n)
    if not n or not x: return
    B = {}
    for b, j in (x.get('janji') or {}).items():
        k, _, h = b.partition(':'); v = [e['a'][k][HE.index(h)] if h else e['e'][k] for _, e in H if h == '' or k in e['a']]
        if v: B[b] = {'janji': j['jadi'], 'dapat': v, 'selisih': round(sum(v) / len(v) - sum(j['jadi']) / len(j['jadi']), 2)}
    x['hasil'] = {'nilai': round(N, 2), 'selisih_nilai': round(N - x['perkiraan'], 2), 'butir': B, **({'tercapai': sum(b['selisih'] >= 0 for b in B.values()), 'dari': len(B), 'selisih_rata': round(sum(b['selisih'] for b in B.values()) / len(B), 2)} if B else {})}
    M2 = {f'{k}:{h}': [e['a'][k][HE.index(h)] for _, e in H] for k, hh in (x.get('jaga') or {}).items() for h in hh if k in H[0][1]['a']}; turun = {b: v for b, v in M2.items() if all(z < 2 for z in v)}
    if 'jaga' in x: x['hasil']['mundur'] = turun
    if turun:
        print('  MUNDUR: tadinya 2 dari kedua juri, sesudah direvisi turun di keduanya: ' + ', '.join(f'{b} (2/2 → {"/".join(map(str, v))})' for b, v in turun.items()))
        print(f'    Bandingkan gambarnya ({os.path.relpath(gambar_lalu(n), R)} lawan {os.path.relpath(gambar_lalu(n + 1), R)}) dan kembalikan HANYA bagian itu' + (f' (versi lama: git show {x["versi"]})' if x.get('versi') else '') + '; perbaikan lainnya tetap. Kalau masih ada putaran, butir ini wajib dipilih lagi. Kalau sudah lulus atau jatah habis, laporkan ke user.')
    json.dump(J, open(P, 'w'), indent=1, ensure_ascii=False); print(f'  janji lawan hasil: perkiraan {x["perkiraan"]:.2f}, didapat {N:.2f} ({N - x["perkiraan"]:+.2f})' + (f'; {x["hasil"]["tercapai"]} dari {len(B)} butir tercapai. Meleset: ' + (', '.join(f'{b} {v["selisih"]:+.1f}' for b, v in sorted(B.items(), key=lambda t: t[1]['selisih']) if v['selisih'] < 0) or 'tidak ada') if B else ' (dibuat sebelum ada janji per butir)'))
    return {**{k: v for k, v in x['hasil'].items() if k != 'butir'}, 'perkiraan': x['perkiraan'], 'butir': {b: {**v, 'dari': (x.get('janji') or {})[b].get('dari'), 'ubah': (x.get('janji') or {})[b].get('ubah')} for b, v in B.items()}}
def catat_resep(g):  # nilai per adegan otomatis tercatat ke resep yang dipakai (katalog membaca motion/resep/asal.json + skor.json)
    rk, rs = kolom(f'{ED}/rencana.md', 'resep kamera'), kolom(f'{ED}/rencana.md', 'resep suasana')
    if not rk and not rs: print('  (rencana.md belum punya kolom Resep kamera / Resep suasana: nilai tidak tercatat ke resep)'); return
    P = f'{R}/motion/resep/asal.json'; A = json.load(open(P)); ep = os.path.basename(ED)[:3]
    bersih = lambda x: None if x in (None, '', '-') else x.strip('`')
    A[ep] = [{'no': int(k), 'kamera': bersih(rk.get(k)), 'suasana': bersih(rs.get(k))} for k in sorted(g, key=int)]
    json.dump(A, open(P, 'w'), ensure_ascii=False, indent=0); open(P, 'a').write('\n')
    print(f'  dicatat ke resep: {sum(1 for x in A[ep] if x["kamera"] or x["suasana"])} adegan → motion/resep/asal.json; sesudah commit, node katalog/katalog.cjs menghitung nilainya')
def muat_H():
    if not os.path.exists(SKOR): sys.exit(f'belum ada {os.path.relpath(SKOR, R)}: juri.py nilai {EP}{" --kasar" if KASAR else ""} --simpan dulu')
    S = json.load(open(SKOR))
    if 'mentah' not in S: sys.exit(f'{os.path.relpath(SKOR, R)} dibuat sebelum 27 Des (tanpa nilai mentah per juri): nilai ulang dengan --simpan')
    return S, [(m['p'], {**angka(m['a'], m['e'], m['d']), 'usul': m.get('usul') or {}}) for m in S['mentah']]
def nilai_kini(e, b): k, _, h = b.partition(':'); return e['a'][k][HE.index(h)] if h else e['e'][k]
def janji(H, b):  # nilai tiap juri untuk butir b sesudah diperbaiki: "jadi" yang TERENDAH dari juri yang menilainya di bawah 2; tanpa usul = tidak naik
    kini = [nilai_kini(e, b) for _, e in H]; j = [(e['usul'].get(b) or {}).get('jadi', v) for (_, e), v in zip(H, kini) if v < 2]
    return [max(v, min(j)) if j else v for v in kini]
def sentuh(H, b):  # adegan yang ikut diubah oleh butir ini
    return {b.split(':')[0]} if ':' in b else {str(n) for _, e in H for n in (e['usul'].get(b) or {}).get('adegan', [])}
def naik(H, ubah):  # ubah: {'16:C', 'J', …} → H baru dengan nilai yang dijanjikan juri
    J = {b: janji(H, b) for b in ubah}; out = []
    for q, (p, e) in enumerate(H):
        a, v = {k: list(x) for k, x in e['a'].items()}, dict(e['e'])
        for b, n in J.items():
            k, _, h = b.partition(':')
            if h: a[k][HE.index(h)] = n[q]
            else: v[k] = n[q]
        out.append((p, {**angka(a, v, e['d']), 'usul': e['usul']}))
    return out
def jalan():
    S, H = muat_H(); N0, _, _, sud0, nol, _, _ = ringkas(H); a = H[0][1]['a']; n = len(a); tb = ' --kasar' if KASAR else ''
    if not all(e['usul'] or not rendah(e['a'], e['e']) for _, e in H): sys.exit(f'nilai ini belum punya usul juri, jadi tidak ada dasar perkiraannya. Minta dulu (tanpa menilai ulang): juri.py usul {EP}{tb}')
    nr = len(S.get('riwayat', [])); JP = f'{ED}/jalan.json'; lalu = json.load(open(JP)) if os.path.exists(JP) else {}; mundur = ((entri(lalu, nr - 1) or {}).get('hasil') or {}).get('mundur') or {}
    for _, e in H:   # yang mundur sudah pernah 2 dari kedua juri: janjinya kembali ke situ
        for b in mundur: e['usul'][b] = {'jadi': 2, 'ubah': 'KEMBALIKAN seperti putaran sebelumnya (dulu 2 dari kedua juri)'}
    buka = {}
    for x in filter(None, (x.strip() for x in opsi('--buka').split(','))):
        k, _, al = x.partition('=')
        if k not in a or al not in ('tembus', 'rusak', 'user'): sys.exit(f'--buka "{x}" tidak dikenal: bentuknya nomor=alasan, alasannya tembus, rusak, atau user (hanya kalau user sendiri yang meminta)')
        buka[k] = al
    semua_kunci = terkunci(H); kunci = semua_kunci - set(buka) - {b.split(':')[0] for b in mundur}
    print(f'{EP} · jalan ke 9 ({JENIS}) · nilai sekarang {N0:.2f}, sudut berani {sud0:.0%} · revisi boleh mulai kalau perkiraan >= 9,30 dan paling banyak {MAKS} adegan')
    lemah = list(dict.fromkeys(b for _, e in H for b in rendah(e['a'], e['e']))); gab = lambda X: sum(ringkas(naik(H, X))[1:3]) - sum(ringkas(H)[1:3]); per = {b: gab({b}) for b in lemah}
    wajib = [f'adegan {k}: {"tidak terbaca (A = 0)" if i == 0 else "rusak (D = 0)"}' for i in (0, 3) for k in nol[i]]
    perlu = max(0, -(-int(.5 * n * 100 - sud0 * n * 100) // 100)) if sud0 < .5 else 0
    if perlu: wajib.append(f'sudut berani {sud0:.0%} < 50%: naikkan S ke 2 di sekitar {perlu} adegan lagi (pilih dari usul S di bawah)')
    wajib += [f'{b} mundur sesudah revisi lalu (dulu 2 dari kedua juri): kembalikan' for b in mundur]
    if kunci: print('  DIKUNCI, sudah >= 9 dan tidak boleh disentuh: adegan ' + ', '.join(sorted(kunci, key=int)))
    print('  WAJIB dulu:' if wajib else '  tidak ada yang wajib (adegan 0 / syarat sudut sudah aman)'); [print('   -', w) for w in wajib]
    print('  kelemahan, nilai kedua juri → janji juri (yang terendah), dari kenaikan terbesar:')
    for b in sorted(lemah, key=lambda b: -per[b]):
        ub = ' | '.join(dict.fromkeys(str((e['usul'].get(b) or {}).get('ubah', '')).strip() for _, e in H if (e['usul'].get(b) or {}).get('ubah'))); st = ' (tidak dinilai ulang di tahap jadi, jadi tidak bisa dipilih)' if b in HP and not KASAR else ' (adegan ' + ', '.join(sorted(sentuh(H, b), key=int)) + ')' if b in HP else ''
        print(f'   {b}{st} {"/".join(str(nilai_kini(e, b)) for _, e in H)}→{"/".join(map(str, janji(H, b)))}{" [DIKUNCI]" if sentuh(H, b) & kunci else ""}: +{ringkas(naik(H, {b}))[0] - N0:.2f}  {ub[:220]}')
    boleh_pilih = [b for b in lemah if KASAR or b not in HP]; ad, terbaik = [], N0   # batas atas yang jujur: adegan ditambah satu-satu, selalu yang paling menaikkan
    isi = lambda X: {b for b in boleh_pilih if sentuh(H, b) and sentuh(H, b) <= set(X)}
    while len(ad) < min(MAKS, n - len(kunci)): k = max((k for k in a if k not in ad and k not in kunci), key=lambda k: gab(isi(ad + [k]))); ad.append(k)
    terbaik = ringkas(naik(H, isi(ad)))[0]; print(f'  kalau semua usul di {len(ad)} adegan terkuat ({", ".join(sorted(ad, key=int))}) berhasil: sekitar {terbaik:.2f}' + ('' if terbaik >= 9.295 else ' → di bawah 9,30: satu putaran kemungkinan besar tidak sampai. Jangan dipaksakan, lapor ke user'))
    pil = opsi('--pilih')
    if not pil: print(f'  pilih perbaikan lalu hitung:  juri.py jalan {EP}{tb} --pilih "16:C,18:B,8:A{",J" if KASAR else ""}"'); return
    ubah = set()
    for x in pil.split(','):
        k, _, hh = x.strip().partition(':')
        if not hh and k and k.upper() in HP and len(k) == 1:
            if not KASAR: sys.exit('F sampai J tidak dinilai ulang di tahap jadi: pilih perbaikan per adegan')
            ubah.add(k.upper()); continue
        if k not in a or not hh or any(h not in HE for h in hh.upper()): sys.exit(f'--pilih "{x}" tidak dikenal: bentuknya nomor:huruf, mis. 16:C atau 16:CS')
        ubah |= {f'{k}:{h}' for h in hh.upper()}
    ubah = {b for b in ubah if b in per}; kena = set().union(*(sentuh(H, b) for b in ubah)) if ubah else set()
    if kena & kunci: sys.exit(f'DITOLAK: adegan {", ".join(sorted(kena & kunci, key=int))} sudah >= 9 dan dikunci' + (' (ikut tersentuh oleh usul ' + ', '.join(sorted(b for b in ubah if b in HP and sentuh(H, b) & kunci)) + ')' if any(b in HP and sentuh(H, b) & kunci for b in ubah) else '') + '. Pilih adegan lain. Dibuka hanya kalau tembus, rusak, atau user yang meminta: --buka "<nomor>=tembus|rusak|user"')
    if len(kena) > MAKS: sys.exit(f'DITOLAK: pilihan ini menyentuh {len(kena)} adegan ({", ".join(sorted(kena, key=int))}), batasnya {MAKS} per putaran (F sampai J ikut menghitung adegan di usulnya). Pilih yang paling berpengaruh, kerjakan sampai benar-benar terlihat')
    N1, _, _, sud1, nol1, _, _ = ringkas(naik(H, ubah)); kurang = ([f'sudut berani masih {sud1:.0%}'] if sud1 < .5 else []) + ([f'masih ada adegan bernilai 0: {", ".join(nol1[0] + nol1[3])}'] if nol1[0] or nol1[3] else []) + ([f'perkiraan {N1:.2f} < 9,30'] if N1 < 9.295 else []) + ([f'yang mundur belum dipilih untuk dikembalikan: {", ".join(b for b in mundur if b not in ubah)}'] if set(mundur) - ubah else [])
    jaga = {k: hh for k in sorted(kena | set(buka), key=int) if (hh := ''.join(h for i, h in enumerate(HE) if all(e['a'][k][i] == 2 for _, e in H)))}; versi = subprocess.run(['git', '-C', R, 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip()
    kotor = [l[3:] for l in subprocess.run(['git', '-C', R, 'status', '--porcelain', '--', ED], capture_output=True, text=True).stdout.splitlines() if not l.endswith('jalan.json')]; sc, sd = f'{O}/scene.html', f'{ED}/scene.ed'
    if kotor or (os.path.exists(sc) and os.path.exists(sd) and os.path.getmtime(sc) > os.path.getmtime(sd)): kurang.append(f'versi yang dinilai belum tersimpan, jadi tidak bisa dikembalikan: motion/tools/simpan.sh {EP}, commit, lalu ulangi')
    putaran = [x for x in lalu.get('putaran', []) if x.get('gerbang') == JENIS]
    jj = {b: {'dari': [nilai_kini(e, b) for _, e in H], 'jadi': janji(H, b), 'ubah': [(e['usul'].get(b) or {}).get('ubah', '') for _, e in H]} for b in sorted(ubah, key=lambda b: (int(b.split(':')[0]) if ':' in b else 999, b))}
    J = {'putaran': lalu.get('putaran', []) + [{'gerbang': JENIS, 'ke': len(putaran) + 1, 'dari_nilai': round(N0, 2), 'dari_skor_riwayat': len(S.get('riwayat', [])), 'pilih': pil, 'adegan': sorted(kena, key=int), 'kunci': sorted(kunci, key=int), **({'buka': buka} if buka else {}), 'jaga': jaga, 'versi': versi, 'janji': jj, 'perkiraan': round(N1, 2), 'sudut_perkiraan': round(sud1, 2), 'boleh': not kurang, 'waktu': __import__('time').strftime('%Y-%m-%d %H:%M')}]}
    json.dump(J, open(f'{ED}/jalan.json', 'w'), indent=1, ensure_ascii=False)
    print(f'  pilihan {pil} ({len(kena)} adegan): perkiraan {N1:.2f}, sudut {sud1:.0%} → ' + ('BOLEH revisi. Tercatat di ' if not kurang else 'BELUM BOLEH (' + '; '.join(kurang) + '). Tetap dicatat di ') + os.path.relpath(f'{ED}/jalan.json', R))
    if jaga:
        print('  JAGA waktu merevisi (sudah 2 dari kedua juri, jangan ikut berubah): ' + ' · '.join(f'adegan {k}: {" ".join(hh)}' for k, hh in jaga.items()))
        if any('S' in hh for hh in jaga.values()): print('    S = sudut kameranya sudah bagus: jangan pindahkan kamera di adegan ' + ', '.join(k for k, hh in jaga.items() if 'S' in hh))
    sys.exit(0 if not kurang else 1)
def usul():  # nilai lama tanpa usul: tiap juri baru hanya mengusulkan perbaikan untuk nilai yang sudah ada, nilainya tidak berubah
    S, H = muat_H(); U = f'{tempfile.gettempdir()}/juri-' + hashlib.sha1((EP + JENIS + 'usul').encode()).hexdigest()[:8]
    if '--ambil' in sys.argv:
        for q, (_, e) in enumerate(H):
            f = f'{U}/{q + 1}/usul.json'
            if not os.path.exists(f): sys.exit('juri belum selesai: ' + f)
            u = json.load(open(f)); u = u.get('usul', u); periksa_usul(u, e['a'], e['e'], f); S['mentah'][q]['usul'] = u
        json.dump(S, open(SKOR, 'w'), indent=1, ensure_ascii=False); cj = f"{ED}/juri/{JENIS}-{len(S.get('riwayat', []))}.json"
        if os.path.exists(cj):
            x = json.load(open(cj)); [y.update(usul=m['usul']) for y, m in zip(x['juri'], S['mentah'])]; catat_juri(x)
        print(f'usul juri masuk ke {os.path.relpath(SKOR, R)}; nilainya tidak berubah. Lanjut: juri.py jalan {EP}{" --kasar" if KASAR else ""}'); return
    F = sorted(glob.glob(f'{O}/juri/bisu-*.jpg')); T = f'{O}/juri/kalimat.md'
    if not F or not os.path.exists(T): sys.exit('belum ada lembar: node motion/tools/lembar-juri.cjs ' + EP)
    B = baris(T)
    if {b[0] for b in B} != set(H[0][1]['a']): sys.exit('nomor adegan di lembar tidak sama dengan yang dinilai: buat ulang lembar dari versi yang dinilai (lembar-juri.cjs tanpa --adegan)')
    for q, (_, e) in enumerate(H):
        D = f'{U}/{q + 1}'; os.makedirs(D, exist_ok=True)
        for i, f in enumerate(F, 1): shutil.copy(f, f'{D}/bisu-{i}.jpg')
        open(f'{D}/kalimat.md', 'w').write('| # | dtk | kalimat |\n|---|---|---|\n' + ''.join(f'| {b[0]} | {b[2]} | {b[3]} |\n' for b in B)); open(f'{D}/kartu.md', 'w').write(kartu())
        json.dump({b: nilai_kini(e, b) for b in rendah(e['a'], e['e'])}, open(f'{D}/nilai.json', 'w'), indent=0)
        if os.path.exists(f'{D}/usul.json'): os.rename(f'{D}/usul.json', f'{D}/usul-lama.json')
        print(f"""\n===== PERINTAH USUL {q + 1} (salin apa adanya ke alat Agent, general-purpose, tanpa konteks tambahan) =====
Kamu juri video pendek sejarah (9:16, animasi 3D kartun). Videonya sudah dinilai dengan kartu.md; nilainya tidak boleh diubah. Folder: {D}
Buka bisu-*.jpg (tiap kotak bernomor satu adegan: awal, tengah, akhir), kalimat.md, kartu.md, dan nilai.json (semua nilai di bawah 2: "16:C" = adegan 16 butir C, "F" sampai "J" = seluruh video). Jangan membuka berkas lain.{" Ini LEMBAR KASAR: gerak halus, asap, ledakan, dan suara memang belum ada dan tidak perlu diusulkan, tapi kejadian kuncinya harus sudah terlihat walau kasar." if KASAR else ""}
Untuk SETIAP butir di nilai.json tulis {TULIS_USUL}.
Tulis {D}/usul.json, bentuknya {{{BENTUK_USUL}}}. Balas maksimal 80 kata: tiga perbaikan yang paling menentukan.""")
    print(f'\nSesudah kedua juri selesai: juri.py usul {EP}{" --kasar" if KASAR else ""} --ambil')
def banding():
    P = [f'{ED}/skor-kasar.json', f'{ED}/skor.json']
    if not all(map(os.path.exists, P)): sys.exit('perlu skor-kasar.json dan skor.json di ' + os.path.relpath(ED, R))
    k, j = (json.load(open(p)) for p in P); print(f'{EP} · lembar kasar {k["nilai"]} lawan jadi {j["nilai"]} (sudut {k["sudut"]:.0%} lawan {j["sudut"]:.0%})')
    x = [(n, sum(k['adegan'][n]), sum(j['adegan'][n])) for n in k['adegan'] if n in j['adegan']]
    for n, a, b in sorted(x, key=lambda t: int(t[0])): print(f'  adegan {n:>2}: kasar {a:>2}/12  jadi {b:>2}/12  {"+" if b >= a else ""}{b - a}')
    if len(x) > 2:
        import statistics as st
        try: print(f'  korelasi per adegan: {st.correlation([a for _, a, _ in x], [b for _, _, b in x]):.2f} (1 = lembar kasar meramal hasil dengan baik)')
        except Exception: pass
{'siap': siap, 'nilai': nilai, 'jalan': jalan, 'usul': usul, 'banding': banding}[mode]()
