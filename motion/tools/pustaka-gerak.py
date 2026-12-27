#!/usr/bin/env python3
"""Tulis motion/PUSTAKA-GERAK.md: semua gerak siap pakai untuk tentara.json, dari tools/tripo/preset.json dan assets/gerak/senjata.json.
Pakai: python3 motion/tools/pustaka-gerak.py   (jalankan ulang kalau pustaka gerak bertambah)"""
import json, os, glob, collections
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
P = json.load(open(os.path.join(R, 'tools/tripo/preset.json')))
S = json.load(open(os.path.join(R, 'assets/gerak/senjata.json')))
RG = json.load(open(os.path.join(R, 'motion/ruang-gerak.json')))   # motion/tools/ukur-gerak.cjs
def rg(k):   # kolom Ruang: depan / belakang / samping / tinggi (m)
    r = RG.get(k)
    if not r: return 'TIDAK BISA DIPAKAI (klip dasarnya diarsipkan)'
    f = lambda x: ('%.1f' % (int(x * 10 + .999) / 10)).replace('.', ',')
    return '%s / %s / %s / %s%s' % (f(r['depan']), f(r['belakang']), f(max(r['kiri'], r['kanan'])), f(r['tinggi']), ' · berpindah %s' % f(r['pindah']) if r.get('pindah') else '')
pakai = collections.Counter()
for f in glob.glob(os.path.join(R, 'motion/episodes/*/tentara.json')):
    try: pakai.update(v[0] for v in json.load(open(f)).get('klip', {}).values())
    except Exception: pass
def nama(v): return v.get('nama', '') if isinstance(v, dict) else ''
GAYA = {'patroli': 'laras ke bawah', 'berdiri-siaga': 'laras ke bawah', 'jalan-sandang': 'senapan di dada', 'berdiri-sandang': 'senapan di dada', 'sprint-sandang': 'senapan di dada'}
def tr(v):   # gerak tripo yang dipasangi senapan: [klip, sikap senapan atau {nama, …}]
    d = v[1] if isinstance(v, list) and len(v) > 1 else ''
    if isinstance(d, dict): x = d.get('nama', '').capitalize(); return x + ('.' if 'senapan' in x else ', membawa senapan.')
    return nama(P['preset'].get(v[0], {})).capitalize() + ', ' + GAYA.get(d, d) + '.'
def sn(v): return isinstance(v, str) and v or (isinstance(v, dict) and (v.get('catatan') or v.get('nama')) or '')
L = ['# Pustaka gerak untuk tentara stok (jalur motion)', '',
     'Dibuat otomatis oleh `motion/tools/pustaka-gerak.py`, jangan diedit tangan. **Pilih gerak dari sini dulu.** Memutar tulang sendiri hanya untuk yang benar-benar tidak ada, dan sebisa mungkin lewat `motion/kit/raih.js`.',
     '', 'Ketemu 27 Des 2026: 039–053 hanya memakai %d dari %d gerak yang ada (`tripo:sit` saja 48 kali), lalu tiap episode masih memutar tulang sendiri sekitar 20 kali. Hasilnya gerak kaku dan mirip di semua episode.' % (len(pakai), len(P['preset']) + len(S) - 1 + len(P['bersenjata'])),
     '', '## Cara memakai', '',
     'Di `motion/episodes/<EP>/tentara.json`, bagian `klip`: `"namaku": ["<klip>", dari, sampai, "<raut>", fps, {opsi}]`. Contoh lengkap: `motion/episodes/053-buang-ly/tentara.json`, `042-old-666/tentara.json`. Cara memutar di adegan: kepala `motion/kit/tentara.js` (`A.pose`, `A.jalan`, `A.maju`, `campur` untuk menyambung dua klip).',
     '- `sampai` = 0: klip berulang (jalan, lari, diam). Isi detik akhir untuk gerak sekali jalan.',
     '- Opsi `{duduk: {...}}` untuk `tripo:sit` (jok, setir, tuas), `{pegang: {tangan: [...], kerja}}` untuk orang berdiri yang memegang alat. Rinciannya di kepala `tools/tripo/panggang-tokoh.cjs`.',
     '- Tangan menggenggam benda di adegan: `pegang()`; badan membungkuk `tekuk()`; kepala `nunduk()`; kaki di anak tangga `pijak()`; merangkak `rangkak()`. Semua di kepala `motion/kit/raih.js`.',
     '- Melihat geraknya: `node tools/tripo/galeri-tripo.mjs --tambahan --perang` → `dist/gerak-tripo.html`. Aturan dan jebakan: `docs/GERAK-3D.md`.', '']
L += ['## Ruang tiap gerak', '',
      'Kolom **Ruang** = titik terjauh badan, tangan, kaki, dan ujung laras dari pinggang di awal klip: **depan / belakang / samping / tinggi**, meter, untuk orang 1,76 m (kalikan kalau tokohnya lebih besar). "Berpindah" = badannya sendiri bergeser. Diukur sepanjang klip oleh `motion/tools/ukur-gerak.cjs` (`motion/ruang-gerak.json`), jadi bukan perkiraan.',
      'Benda, dinding, atau orang lain harus lebih jauh dari angka itu, kecuali yang memang disentuh lewat `raih.js` atau opsi `{duduk}` / `{pegang}`. Di ruang sempit tidak perlu dihitung sendiri: `motion/tools/ukur-ruang.cjs` yang mengukurnya.', '']
L += ['## Gerak bersenjata (`⚔nama`)', '', 'Senapan sudah menempel di tangan, kaki menapak, anti-tembus sudah beres.', '', '| Klip | Keterangan | Dipakai | Ruang |', '|---|---|---|---|']
for k, v in S.items():
    if k != '_': L.append('| `⚔%s` | %s | %s | %s |' % (k, sn(v).replace('|', '/')[:90], pakai.get('⚔' + k, ''), rg('⚔' + k)))
for k, v in P['bersenjata'].items():
    L.append('| `⚔%s` | %s | %s | %s |' % (k, (tr(v) if isinstance(v, list) else sn(v)).replace('|', '/')[:90], pakai.get('⚔' + k, ''), rg('⚔' + k)))
L += ['', 'Kaget sambil memegang senapan (`⚔tripo-kaget-*`, disetujui user): `docs/GERAK-3D.md` bagian "Kaget sambil pegang senapan".', '']
kel = P['kelompok']
L += ['## Gerak tanpa senjata (`tripo:nama`)', '']
for g, judul in kel.items():
    L += ['### ' + judul, '', '| Klip | Gerak | Dipakai | Ruang |', '|---|---|---|---|']
    for k, v in P['preset'].items():
        if isinstance(v, dict) and v.get('k') == g: L.append('| `tripo:%s` | %s | %s | %s |' % (k, nama(v), pakai.get('tripo:' + k, ''), rg('tripo:' + k)))
    L.append('')
L.append('Kolom "Dipakai" = berapa kali muncul di `tentara.json` semua episode. Yang kosong belum pernah dicoba: periksa dulu di galeri sebelum memutar tulang sendiri.')
open(os.path.join(R, 'motion/PUSTAKA-GERAK.md'), 'w').write('\n'.join(L) + '\n')
print('motion/PUSTAKA-GERAK.md:', sum(1 for l in L if l.startswith('| `')), 'gerak')
