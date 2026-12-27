#!/usr/bin/env python3
"""Cek alur juri (keputusan user 27 Des 2026, motion/PANDUAN.md §12), untuk episode 055 ke atas. Yang dicek alat, bukan juri:
- nama di kolom 'Resep kamera' rencana.md memang ada, dan kode adegan itu benar-benar memanggilnya (output/mf/<EP>/juri/resep.json dari lembar-juri.cjs);
- satu resep paling banyak 3 adegan (056 ke atas 2, dan shot baru paling banyak 30% dengan alasan 'baru: …'); peringatan kalau resepnya juga dipakai episode sebelumnya atau nilai gabungannya di bawah 1,2;
- 056 ke atas: kolom 'Yang berubah (keadaan)' dan 'Kejadian kunci di lembar kasar' terisi benar untuk tiap adegan (motion/POLA-9.md bagian 5);
- 056 ke atas: tabel 'Orang dan tempat' lengkap, dan tiap orang di ruang sempit sudah diukur dan MUAT (ukur-ruang.cjs → motion/episodes/<EP>/ruang-hasil.json); 055 memakai tabel lama 'Orang dan jarak' dan hanya diingatkan;
- tiap revisi yang sudah dinilai punya rencana 'jalan ke 9' dengan perkiraan >= 9,3 (jalan.json), dan jumlah putarannya tidak lewat batas.
Dipanggil juri.py siap dan gerbang.sh.   Pakai: cek-alur.py <EP> [--akhir]   (--akhir = gerbang akhir: lembar kasar juga harus sudah dinilai)"""
import collections, glob, hashlib, json, os, re, subprocess, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); EP = sys.argv[1]; n = re.match(r'\d+', EP)
if not n or int(n[0]) < 55: sys.exit(0)
ED = (glob.glob(f'{R}/motion/episodes/{EP}') or glob.glob(f'{R}/motion/episodes/{EP[:3]}-*') or [f'{R}/motion/episodes/{EP}'])[0]
salah, ingat = [], []
def muat(p, d=None): return json.load(open(p)) if os.path.exists(p) else d
def kolom(nama):
    if not os.path.exists(f'{ED}/rencana.md'): return None
    j, out = None, {}
    for l in open(f'{ED}/rencana.md'):
        if not l.startswith('|'): continue
        b = [x.strip() for x in l.strip().strip('|').split('|')]
        if re.match(r'^\d+$', b[0]):
            if j is not None and len(b) > j: out[b[0]] = b[j].strip('`')
        elif any(nama in x.lower() for x in b): j = next(i for i, x in enumerate(b) if nama in x.lower())
    return out if j is not None else None
rk = kolom('resep kamera')
if rk is None: salah.append("rencana.md belum ada atau belum punya kolom 'Resep kamera'")
else:
    kenal = re.findall(r"^\s{4}(\w+): \{ nama: '", open(f'{R}/motion/kit/resep-kamera.js').read(), re.M); U56 = int(n[0]) >= 56; pakai = {k: v for k, v in rk.items() if v not in ('', '-', '—') and not v.lower().startswith('baru')}
    if U56:
        BR = [k for k in rk if k not in pakai]
        for k in BR:
            if len(re.sub(r'^baru\W*', '', rk[k].lower())) < 8: salah.append(f"adegan {k}: shot buatan sendiri harus ditulis 'baru: <alasannya>' (PANDUAN.md §4)")
        if len(BR) > .3 * len(rk) + .5: salah.append(f'{len(BR)} dari {len(rk)} adegan memakai shot baru (paling banyak 3 dari 10). Ambil dari library: motion/LEMBAR-KIT.md')
    for k, v in pakai.items():
        if v not in kenal: salah.append(f"adegan {k}: resep '{v}' tidak ada di resep-kamera.js")
    J = f'{R}/output/mf/{EP}/juri/resep.json'; kode = muat(J)
    if kode is None: ingat.append('belum ada resep.json (jalankan lembar-juri.cjs): rencana belum dicocokkan dengan kode')
    else:
        H = f'{R}/output/mf/{EP}/index.html'
        if os.path.exists(H) and os.path.getmtime(H) > os.path.getmtime(J): ingat.append('halaman episode lebih baru dari resep.json: jalankan lembar-juri.cjs lagi supaya cocoknya pasti')
        for k, v in pakai.items():
            if v in kenal and v not in kode.get(k, []): salah.append(f"adegan {k}: rencana menulis resep {v}, kodenya memakai {', '.join(kode.get(k, [])) or 'tidak satu pun resep'}")
        for k, v in kode.items():
            if k in rk and k not in pakai or k not in rk: salah.append(f"adegan {k}: kode memakai resep {', '.join(v)}, tapi rencana.md tidak menulisnya")
    for v, c in collections.Counter(pakai.values()).items():
        if c > (2 if U56 else 3): salah.append(f'resep {v} dipakai {c} adegan (paling banyak {2 if U56 else 3})')
    asal = muat(f'{R}/motion/resep/asal.json', {}); lama = [e for e in asal if e.isdigit() and int(e) < int(n[0])]
    if lama:
        s = max(lama); sama = {x.get('kamera') for x in asal[s]} & set(pakai.values())
        if sama: ingat.append(f'resep yang juga dipakai episode sebelumnya ({s}): {", ".join(sorted(sama))}. Sudut khas episode sebelumnya jangan diulang (SUDUT.md)')
    kat = muat(f'{R}/katalog/katalog.json', {}); L = kat.get('aset', [])
    for a in L:
        if a.get('j') == 'kamera' and a.get('k') in pakai.values() and (a.get('nilai') or {}).get('gabung') is not None and a['nilai']['gabung'] < 1.2: ingat.append(f"resep {a['k']} bernilai rendah di episode lama (gabungan {a['nilai']['gabung']:.1f})")
kb, kk = kolom('yang berubah'), kolom('kejadian kunci')
if int(n[0]) >= 56 or kb is not None or kk is not None:   # periksa diri terhadap POLA-9.md
    for nm, K in (('Yang berubah (keadaan)', kb), ('Kejadian kunci di lembar kasar', kk)):
        if K is None: salah.append(f"rencana.md belum punya kolom '{nm}' (motion/POLA-9.md bagian 5)")
    for k, v in (kb or {}).items():
        x = re.sub(r'\s+', ' ', v); a, p, z = (x.partition('→') if '→' in x else x.partition('->')); a, z = a.strip().lower(), z.strip().lower()
        if x.lower().startswith('senyap'): continue
        if not p or len(a) < 4 or len(z) < 4 or a == z: salah.append(f"adegan {k}: 'Yang berubah' harus berbentuk keadaan awal → keadaan akhir (atau diawali 'senyap' kalau memang disengaja), sekarang: '{x[:60]}'")
        elif re.match(r'(kamera|zoom|bidikan)\b', a) and re.match(r'(kamera|zoom|bidikan|dekat|jauh)\b', z): salah.append(f"adegan {k}: 'Yang berubah' hanya gerak kamera; tulis apa yang berubah pada orang, benda, atau pengetahuan kita")
    if sum(v.lower().startswith('senyap') for v in (kb or {}).values()) > 2: salah.append("lebih dari dua adegan 'senyap' (PANDUAN.md §4: paling banyak dua)")
    for k, v in (kk or {}).items():
        if len(v) < 6 or re.search(r'\b(nanti|menyusul|belum ada)\b', v.lower()): salah.append(f"adegan {k}: 'Kejadian kunci' harus menyebut apa yang SUDAH terlihat di lembar kasar, sekarang: '{v[:60]}'")
    for K in (kb, kk):
        if K is not None and rk: [salah.append(f'adegan {k}: kolom periksa diri kosong') for k in rk if k not in K]
# ---- tabel "Orang dan jarak": | Orang | Adegan | Gerak | Tempat | Benda terdekat | Jarak (m) |  (kolom pertama bukan angka, supaya tidak tertukar dengan tabel adegan)
SEMPIT = r'kokpit|kabin|kapal selam|parit|lorong|menara|kubah|tank|panser|bunker|terowongan|\bgua\b|lubang|ruang mesin|ruang torpedo|palka|perahu karet|sekoci|dalam pesawat|dalam mobil|dalam truk'
JANGKAR = r'\b(duduk|pegang|pijak|tekuk|rangkak|raih)\b'
def jarak():
    p = f'{ED}/rencana.md'; T, hd = [], None
    for l in open(p) if os.path.exists(p) else []:
        if not l.startswith('|'): hd = None; continue
        b = [x.strip() for x in l.strip().strip('|').split('|')]
        if b[0].lower() == 'orang': hd = [x.lower() for x in b]
        elif hd and not set(b[0]) <= set('-: '): T.append(dict(zip(hd, b)))
        elif hd and b[0] in ('-', '—'): T.append(dict(zip(hd, b)))
    if not T: return ["rencana.md belum punya tabel 'Orang dan tempat' (bentuknya di motion/PANDUAN.md §4)"]
    RG = muat(f'{R}/motion/ruang-gerak.json', {}); KL = (muat(f'{ED}/tentara.json') or {}).get('klip', {}); S, titik = [], {}
    g = lambda b, n: next((v for k, v in b.items() if k.startswith(n)), '').replace('`', '').strip()
    aset = lambda t: re.findall(r'[a-z0-9]+(?:-[a-z0-9]+)+', t.split(':', 1)[1]) if ':' in t else []
    kunci = sorted({a for b in T for a in aset(g(b, 'tempat'))})
    if kunci:
        try: titik = json.loads(subprocess.run(['node', f'{R}/motion/tools/titik.mjs', '--json', *kunci], capture_output=True, text=True, timeout=90).stdout)
        except Exception as e: S.append(f'titik stok tidak terbaca ({e})')
    ada = set(); PERLU = []
    for b in T:
        no, o, gr, tp, dk, jr = g(b, 'adegan'), g(b, 'orang'), g(b, 'gerak'), g(b, 'tempat'), g(b, 'benda'), g(b, 'jarak'); ada.update(re.findall(r'\d+', no)); W = f"adegan {no or '?'} ({o})"
        if o in ('-', '—', ''): continue   # adegan tanpa orang
        m = re.match(r'(⚔|tripo:)?[\w-]+', gr); nm = m[0] if m else ''; k = KL.get(nm); asal = k[0] if k else nm; r = RG.get(asal); op = k[5] if k and len(k) > 5 and isinstance(k[5], dict) else {}
        ikat = bool(re.search(JANGKAR, gr[len(nm):]) or op.get('duduk') or op.get('pegang') or nm == 'rangkak')
        if not r and nm != 'rangkak': S.append(f"{W}: gerak '{nm or gr}' tidak ada di PUSTAKA-GERAK.md atau tentara.json (atau klipnya tidak bisa dipakai)"); continue
        sempit = tp.lower().startswith('sempit')
        if not sempit and not tp.lower().startswith('luas'): S.append(f"{W}: kolom Tempat harus diawali 'luas' atau 'sempit: <kunci benda> <duduk[0] / berdiri[0]>'"); continue
        if not sempit and re.search(SEMPIT, tp.lower()): S.append(f"{W}: '{tp[:50]}' itu ruang sempit: tulis 'sempit: ...' dan pakai titik stok")
        if sempit:
            if not ikat and r and r['tangan'] > .46: S.append(f"{W}: gerak bebas {nm} (tangan sampai {r['tangan']:.2f} m) dilarang di ruang sempit; pakai gerak duduk atau pegang")
            A = [a for a in aset(tp) if a in titik]; t = re.search(r'\b(duduk|berdiri|awak|tiarap|\w+)\[(\d+)\]', tp)
            if A:
                P = titik[A[0]]['titik']; pn = {x: len(v) for x, v in P.items() if isinstance(v, list) and x != 'kamera'}
                if pn and not t: S.append(f"{W}: sebut titiknya, mis. '{next(iter(pn))}[0]' (node motion/tools/titik.mjs {A[0]})")
                elif t and not (isinstance(P.get(t[1]), list) and int(t[2]) < len(P[t[1]])): S.append(f"{W}: {A[0]} tidak punya titik {t[0]}; yang ada: {', '.join(f'{x}[0..{n - 1}]' for x, n in pn.items()) or 'belum ada'}")
            elif 'tanpa titik' not in tp.lower(): S.append(f"{W}: benda di '{tp[:50]}' tidak ada di stok; tulis kuncinya yang benar, atau 'tanpa titik stok' kalau ruangnya dibangun sendiri")
        if int(n[0]) >= 56:   # jarak tidak ditulis tangan lagi: diukur ukur-ruang.cjs
            if sempit and 'tanpa titik' not in tp.lower(): PERLU.append((no, o))
            continue
        if ikat: continue
        if not dk or dk in ('-', '—'): S.append(f"{W}: benda terdekat kosong (dinding, orang, dan perabot ikut dihitung)"); continue
        x = re.search(r'(\d+(?:[.,]\d+)?)', jr)
        if not x: S.append(f"{W}: jarak ke {dk} kosong; tulis meter, atau pakai raih.js / duduk / pegang kalau memang disentuh"); continue
        d = float(x[1].replace(',', '.')); a = re.search(r'depan|belakang|kiri|kanan|samping|atas', jr.lower()); a = a[0] if a else ''
        q = r['ruang'] if not a else max(r['kiri'], r['kanan']) if a == 'samping' else max(0, r['tinggi']) if a == 'atas' else r[a]
        if a == 'atas' and d < 1.2: q = max(0, q - 1.76)   # jarak di atas kepala, bukan tinggi langit-langit
        if d <= q: S.append(f"{W}: {nm} butuh {q:.2f} m{' ' + a if a else ''}, tapi {dk} cuma {d:.2f} m. Mundurkan orangnya, ganti gerak, atau sentuh dengan raih.js")
    for k in (kolom('kalimat') or rk or {}):
        if k not in ada: S.append(f"adegan {k} belum ada di tabel orang (adegan tanpa orang: | - | {k} | - | - | - |)")
    HS = muat(f'{ED}/ruang-hasil.json'); RJ = f'{ED}/ruang.json'
    if PERLU and not HS: S.append(f"{len(PERLU)} orang di ruang sempit belum diukur: isi ruang.json lalu node motion/tools/ukur-ruang.cjs {EP}")
    elif HS:
        if not os.path.exists(RJ) or hashlib.sha256(open(RJ, 'rb').read()).hexdigest() != HS['sidik']: S.append(f'ruang.json berubah sesudah diukur: node motion/tools/ukur-ruang.cjs {EP}')
        H = [(set(re.findall(r'\d+', a['ad'])), a) for a in HS['adegan']]
        for no, o in PERLU:
            for q in re.findall(r'\d+', no):
                if not any(q in x and a['orang'].lower() == o.lower() for x, a in H): S.append(f"adegan {q} ({o}): ruang sempit tapi belum ada di ruang.json (\"ad\": \"{q}\", \"orang\": \"{o}\")")
        S += [f"adegan {a['ad']} ({a['orang']}): ukur-ruang bilang GANTI (tidak muat atau tangan tidak sampai)" for _, a in H if not a['ok'] and not a.get('tetap')]
    return S
Jr = jarak()
if int(n[0]) >= 56: salah += Jr
elif Jr: ingat.append(f"{len(Jr)} catatan 'Orang dan jarak' (wajib mulai 056): {Jr[0]}")
JL = (muat(f'{ED}/jalan.json') or {}).get('putaran', [])
for g, batas in (('kasar', 3), ('jadi', 2)):
    S = muat(f'{ED}/skor-kasar.json' if g == 'kasar' else f'{ED}/skor.json'); riw = (S or {}).get('riwayat', [])
    if '--akhir' in sys.argv and g == 'kasar' and not riw and int(n[0]) < 56: salah.append('lembar kasar belum dinilai juri (juri.py siap <EP> --kasar)')
    if len(riw) > batas and not riw[-1].get('izin_user'): salah.append(f'{g}: {len(riw)} penilaian, batasnya {batas} (1 + {batas - 1} revisi)')
    for i in range(1, len(riw)):
        if not riw[i].get('izin_user') and not any(x['gerbang'] == g and x['dari_skor_riwayat'] == i and x['boleh'] for x in JL): salah.append(f"{g}: revisi ke-{i} tanpa rencana 'jalan ke 9' >= 9,3 (juri.py jalan)")
for x in ingat: print('  ingat:', x)
if salah: print('BERHENTI (alur juri):'); [print('  -', x) for x in salah]; sys.exit(1)
print('alur juri: cocok (resep = kode, putaran dalam batas)')
