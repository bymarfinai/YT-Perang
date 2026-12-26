#!/usr/bin/env python3
"""Juri banding (motion/KARTU-SKOR.md): episode baru dinilai BERSAMA patokan 039 dan 041, tanpa juri tahu yang mana.
  juri.py siap <EP>            sesudah lembar-juri.cjs: siapkan dua meja juri (lawan 039, lawan 041), cetak perintah untuk tiap juri
  juri.py siap <EP> --rencana  gerbang 1: yang dibandingkan tabel rencana.md, tanpa kalimatnya
  juri.py nilai <EP> [--rencana] [--simpan]   hitung; --simpan menulis motion/episodes/<EP>/skor.json. Keluar 0 kalau lulus (>= 9,0)
Total = 9 + (angka episode - angka patokan); cerita = 9 + selisih A, C, E saja (skala 10); NILAI = yang terendah, dirata-rata dua juri."""
import glob, hashlib, json, os, random, re, shutil, signal, sys, tempfile, subprocess
signal.signal(signal.SIGPIPE, signal.SIG_DFL)
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); C = f'{R}/qa/contoh-adegan'
A = [a for a in sys.argv[1:] if not a.startswith('--')]; mode, EP = A[0], A[1]; REN, SIMPAN = '--rencana' in sys.argv, '--simpan' in sys.argv
O = f'{R}/output/mf/{EP}'; JENIS = 'rencana' if REN else 'jadi'
# meja di folder bernama acak: nama episode di alamatnya membocorkan ke juri mana yang sedang diuji
M = f'{tempfile.gettempdir()}/juri-' + hashlib.sha1((EP + JENIS).encode()).hexdigest()[:8]; KUNCI = f'{O}/kunci-{JENIS}.json'; HE, HP = 'ABCDES', 'FGHIJ'
def baris(p): return [[x.strip() for x in l.strip().strip('|').split('|')] for l in open(p) if re.match(r'^\| *\d+ *\|', l)]
def kartu(): return re.search(r'<!-- KARTU -->(.*?)<!-- /KARTU -->', open(f'{R}/motion/KARTU-SKOR.md').read(), re.S)[1].strip() + '\n'
def rencana(p, tuju):  # kolom: # | Kalimat | Jenis gambar | Yang dilihat | Awal -> akhir | Dtk | Kamera | Tangan
    B = baris(p); salah = [b[0] for b in B if len(b) < 7 or not all(b[:7])]
    if not B or salah: sys.exit(f'{p}: tabel kosong atau kolom kurang di baris {salah}')
    atas = [l for l in open(p) if l.startswith('- ')]
    open(f'{tuju[0]}', 'w').write(''.join(atas) + '\n| # | Jenis gambar | Yang dilihat | Awal → akhir | Kamera | Dtk |\n|---|---|---|---|---|---|\n' + ''.join(f'| {b[0]} | {b[2]} | {b[3]} | {b[4]} | {b[6]} | {b[5]} |\n' for b in B))
    open(f'{tuju[1]}', 'w').write('| # | dtk | kalimat |\n|---|---|---|\n' + ''.join(f'| {b[0]} | {b[5]} | {b[1]} |\n' for b in B)); return [float(b[5].replace(',', '.')) for b in B], [b[2] for b in B]
def siap():
    if REN and subprocess.call([sys.executable, f'{R}/motion/tools/cek-resep.py', EP]): sys.exit(1)
    shutil.rmtree(M, ignore_errors=True); K = {}
    for k, pat in enumerate(('039', '041'), 1):
        D = f'{M}/{k}'; os.makedirs(D); hrf = ['P', 'Q']; random.shuffle(hrf); K[str(k)] = {'patokan': pat, 'P' if hrf[0] == 'P' else 'Q': 'episode', 'Q' if hrf[0] == 'P' else 'P': 'patokan'}; ringkas = []
        for h, ep in ((hrf[0], True), (hrf[1], False)):
            if REN: d, _ = rencana(f'{R}/motion/episodes/{EP}/rencana.md' if ep else f'{C}/rencana-{pat}.md', (f'{D}/{h}-rencana.md', f'{D}/{h}-kalimat.md'))
            else:
                F = sorted(glob.glob(f'{O}/juri/bisu-*.jpg' if ep else f'{C}/patokan-{pat}-*.jpg')); T = f'{O}/juri/kalimat.md' if ep else f'{C}/patokan-{pat}.md'
                if not F: sys.exit('belum ada lembar: jalankan dulu  node motion/tools/lembar-juri.cjs ' + EP)
                for i, f in enumerate(F, 1): shutil.copy(f, f'{D}/{h}-bisu-{i}.jpg')
                B = baris(T); d = [float(b[2]) for b in B]; open(f'{D}/{h}-kalimat.md', 'w').write('| # | dtk | kalimat |\n|---|---|---|\n' + ''.join(f'| {b[0]} | {b[2]} | {b[3]} |\n' for b in B))
            ringkas.append(f'{h}: {len(d)} adegan, rata-rata {sum(d) / len(d):.1f} dtk, terpendek {min(d)}, terpanjang {max(d)}')
        open(f'{D}/kartu.md', 'w').write(kartu()); apa = 'P-rencana.md dan Q-rencana.md' if REN else 'semua P-bisu-*.jpg dan Q-bisu-*.jpg'
        print(f'''\n===== PERINTAH JURI {k} (salin apa adanya ke alat Agent, general-purpose, tanpa konteks tambahan) =====
Kamu juri video pendek sejarah (9:16, animasi 3D kartun). Ada dua {"rencana video" if REN else "video"}, P dan Q, dari pembuat berbeda. Kamu tidak tahu ceritanya. Folder: {D}
(1) Buka HANYA {apa}. {"Tiap baris satu adegan." if REN else "Tiap kotak bernomor satu adegan: gambar awal, tengah, akhir."} Tulis tebakan singkat untuk tiap nomor di P dan Q: siapa atau apa, sedang terjadi apa, apa yang berubah.
(2) Baru sesudah semua tebakan tertulis, buka P-kalimat.md, Q-kalimat.md, dan kartu.md. Nilai A sampai E dan S untuk tiap adegan dan F sampai J untuk tiap video, dengan ukuran yang persis sama untuk keduanya. A dinilai dari tebakanmu tadi, jangan diubah. Jangan membuka berkas lain, dan jangan menebak judul atau asal videonya.
Irama: {"; ".join(sorted(ringkas))}.{" D belum bisa dinilai dari rencana: isi 2 semua." if REN else ""}
(3) Tulis {D}/skor-P.json dan {D}/skor-Q.json, bentuknya {{"adegan": {{"1": [A,B,C,D,E,S], ...}}, "episode": {{"F":0,"G":0,"H":0,"I":0,"J":0}}, "catatan": {{"nomor": "alasan singkat untuk angka di bawah 2"}}}}.
Balas maksimal 150 kata: mana yang lebih kuat dan kenapa, lalu lima adegan terlemah dari MASING-MASING beserta perbaikannya.''')
    os.makedirs(O, exist_ok=True); json.dump(K, open(KUNCI, 'w'))
def hitung(D, h):
    S = json.load(open(f'{D}/skor-{h}.json')); d = {b[0]: float(b[1].replace(',', '.')) for b in baris(f'{D}/{h}-kalimat.md')}; a, e = S['adegan'], S['episode']
    if set(a) != set(d) or any(len(v) != 6 or any(x not in (0, 1, 2) for x in v) for v in a.values()) or any(e.get(x) not in (0, 1, 2) for x in HP): sys.exit(f'{D}/skor-{h}.json belum lengkap')
    T = sum(d.values()); return dict(n=.7 * sum(sum(v) / 1.2 * d[k] for k, v in a.items()) / T + .3 * sum(e[x] for x in HP), a=a, e=e, d=d, T=T, c=S.get('catatan', {}), r=[sum(v[i] for v in a.values()) / len(a) for i in range(6)])
def nilai():
    K = json.load(open(KUNCI)); H = []
    if [1 for k in K for h in 'PQ' if not os.path.exists(f'{M}/{k}/skor-{h}.json')]: sys.exit('juri belum selesai: skor-P.json / skor-Q.json belum lengkap di ' + M)
    print(EP, '· gerbang', 'rencana' if REN else 'jadi')
    for k in K:
        x = {K[k][h]: hitung(f'{M}/{k}', h) for h in 'PQ'}; e, p = x['episode'], x['patokan']; tot = 9 + e['n'] - p['n']; ce = 9 + sum(e['r'][i] - p['r'][i] for i in (0, 2, 4)) * 10 / 6; H.append((tot, e, ce))
        print(f'  lawan {K[k]["patokan"]}: total {tot:.1f} · cerita {ce:.1f}   ' + '  '.join(f'{h} {e["r"][i]:.2f}/{p["r"][i]:.2f}' for i, h in enumerate(HE)) + '   ' + ' '.join(f'{h}{e["e"][h]}/{p["e"][h]}' for h in HP))
    NT, NC = sum(h[0] for h in H) / len(H), sum(h[2] for h in H) / len(H); N = min(NT, NC); H = [(h[0], h[1]) for h in H]; a = H[0][1]['a']; g = {k: [min(e['a'][k][i] for _, e in H) for i in range(6)] for k in a}; stop = []
    if [k for k in g if all(e['a'][k][0] == 0 for _, e in H)]: stop.append('tidak terbaca oleh kedua juri: adegan ' + ', '.join(k for k in g if all(e['a'][k][0] == 0 for _, e in H)))
    if [k for k in g if all(e['a'][k][3] == 0 for _, e in H)]: stop.append('rusak menurut kedua juri: adegan ' + ', '.join(k for k in g if all(e['a'][k][3] == 0 for _, e in H)))
    sud = sum(sum(v[5] == 2 for v in e['a'].values()) / len(a) for _, e in H) / len(H)
    if sud < .5: stop.append(f'sudut kamera biasa saja: baru {sud:.0%} adegan bernilai S = 2, perlu 50% (patokan: qa/contoh-adegan/sudut-052.jpg)')
    ok = N >= 8.95 and not stop; print(f'  NILAI {N:.1f}  (total {NT:.1f} · cerita {NC:.1f}, dipakai yang terendah)  sudut berani {sud:.0%}  ' + ('LULUS' if ok else 'BELUM LULUS (perlu 9,0)')); [print('  wajib dibetulkan:', s) for s in stop]; print('  yang paling menurunkan nilai:')
    rugi = lambda k: sum((12 - sum(e['a'][k])) / 1.2 * e['d'][k] / e['T'] for _, e in H) * .7
    for k in sorted(a, key=rugi, reverse=True)[:8]: print(f'   {k:>2}  -{rugi(k):.2f}  ' + ' | '.join(''.join(f'{h}{x}' for h, x in zip(HE, e['a'][k])) + ' ' + str(e['c'].get(k, ''))[:170] for _, e in H))
    if SIMPAN: json.dump({'gerbang': 'rencana' if REN else 'jadi', 'nilai': round(N, 1), 'total': round(NT, 1), 'cerita': round(NC, 1), 'sudut': round(sud, 2), 'adegan': g}, open(f'{R}/motion/episodes/{EP}/skor.json', 'w'), indent=1)
    sys.exit(0 if ok else 1)
siap() if mode == 'siap' else nilai()
