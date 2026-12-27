#!/usr/bin/env python3
"""Cek alur juri (keputusan user 27 Des 2026, motion/KARTU-SKOR.md), untuk episode 055 ke atas. Yang dicek alat, bukan juri:
- nama di kolom 'Resep kamera' rencana.md memang ada, dan kode adegan itu benar-benar memanggilnya (output/mf/<EP>/juri/resep.json dari lembar-juri.cjs);
- satu resep paling banyak 3 adegan; peringatan kalau resepnya juga dipakai episode sebelumnya atau nilai gabungannya di bawah 1,2;
- 056 ke atas: kolom 'Yang berubah (keadaan)' dan 'Kejadian kunci di lembar kasar' terisi benar untuk tiap adegan (motion/POLA-9.md bagian 5);
- tiap revisi yang sudah dinilai punya rencana 'jalan ke 9' dengan perkiraan >= 9,3 (jalan.json), dan jumlah putarannya tidak lewat batas.
Dipanggil juri.py siap dan gerbang.sh.   Pakai: cek-alur.py <EP> [--akhir]   (--akhir = gerbang akhir: lembar kasar juga harus sudah dinilai)"""
import collections, glob, json, os, re, sys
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
    kenal = re.findall(r"^\s{4}(\w+): \{ nama: '", open(f'{R}/motion/kit/resep-kamera.js').read(), re.M); pakai = {k: v for k, v in rk.items() if v not in ('', '-', '—')}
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
            if rk.get(k, '-') in ('', '-', '—'): salah.append(f"adegan {k}: kode memakai resep {', '.join(v)}, tapi rencana.md menulis '-'")
    for v, c in collections.Counter(pakai.values()).items():
        if c > 3: salah.append(f'resep {v} dipakai {c} adegan (paling banyak 3)')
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
    if sum(v.lower().startswith('senyap') for v in (kb or {}).values()) > 2: salah.append("lebih dari dua adegan 'senyap' (KARTU-SKOR.md: paling banyak dua)")
    for k, v in (kk or {}).items():
        if len(v) < 6 or re.search(r'\b(nanti|menyusul|belum ada)\b', v.lower()): salah.append(f"adegan {k}: 'Kejadian kunci' harus menyebut apa yang SUDAH terlihat di lembar kasar, sekarang: '{v[:60]}'")
    for K in (kb, kk):
        if K is not None and rk: [salah.append(f'adegan {k}: kolom periksa diri kosong') for k in rk if k not in K]
JL = (muat(f'{ED}/jalan.json') or {}).get('putaran', [])
for g, batas in (('kasar', 3), ('jadi', 2)):
    S = muat(f'{ED}/skor-kasar.json' if g == 'kasar' else f'{ED}/skor.json'); riw = (S or {}).get('riwayat', [])
    if '--akhir' in sys.argv and g == 'kasar' and not riw: salah.append('lembar kasar belum dinilai juri (juri.py siap <EP> --kasar)')
    if len(riw) > batas and not riw[-1].get('izin_user'): salah.append(f'{g}: {len(riw)} penilaian, batasnya {batas} (1 + {batas - 1} revisi)')
    for i in range(1, len(riw)):
        if not riw[i].get('izin_user') and not any(x['gerbang'] == g and x['dari_skor_riwayat'] == i and x['boleh'] for x in JL): salah.append(f"{g}: revisi ke-{i} tanpa rencana 'jalan ke 9' >= 9,3 (juri.py jalan)")
for x in ingat: print('  ingat:', x)
if salah: print('BERHENTI (alur juri):'); [print('  -', x) for x in salah]; sys.exit(1)
print('alur juri: cocok (resep = kode, putaran dalam batas)')
