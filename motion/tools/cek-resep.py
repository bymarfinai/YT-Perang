#!/usr/bin/env python3
"""Bukti sesi ini benar-benar memanggil skill motion-format dan membaca resep Sejarah 3D Sinematik.
Yang dibaca catatan sesi (transkrip) di mesin ini, bukan pengakuan di rencana.md. Wajib untuk semua episode di luar motion/episode-lama.txt: skill, resep, motion/PANDUAN.md utuh, motion/POLA-9.md utuh,
sudah mencari di katalog pusat (node katalog/katalog.cjs cari …, tercatat di dist/katalog/cari.log),
dan kalau rencana.md sudah ada, tabelnya punya kolom 'Resep kamera' dan 'Resep suasana'.
dipanggil otomatis oleh mulai.sh, juri.py siap, dan gerbang.sh.   Pakai: cek-resep.py <EP>"""
import glob, json, os, re, sys
EP = sys.argv[1] if len(sys.argv) > 1 else '999'
n = re.match(r'\d+', EP)
from aturan import lama
if lama(EP): sys.exit(0)
skill = resep = pola = pesan = False
for f in glob.glob(os.path.expanduser('~/.claude/projects/**/*.jsonl'), recursive=True):
    for l in open(f, errors='ignore'):
        if 'motion-format' not in l and 'sejarah-3d' not in l and 'PANDUAN' not in l and 'POLA-9' not in l: continue
        try: isi = json.loads(l).get('message', {}).get('content')
        except Exception: continue
        for c in isi if isinstance(isi, list) else []:
            if not isinstance(c, dict) or c.get('type') != 'tool_use': continue
            i = c.get('input') or {}
            if c['name'] == 'Skill' and str(i.get('skill', '')).split(':')[-1] == 'motion-format': skill = True
            if c['name'] == 'Read' and str(i.get('file_path', '')).endswith('gaya/sejarah-3d.md') and not i.get('limit'): resep = True
            if c['name'] == 'Bash' and re.search(r'(^|[;&\n]\s*)(cat|sed -n [\'"]?1,\d{3,}p[\'"]?) +\S*gaya/sejarah-3d\.md[\'"]?\s*($|[;&\n])', str(i.get('command', ''))): resep = True
            if c['name'] == 'Read' and str(i.get('file_path', '')).endswith('motion/PANDUAN.md') and not i.get('limit') and not i.get('offset'): pesan = True
            if c['name'] == 'Bash' and re.search(r'(^|[;&\n]\s*)cat +\S*motion/PANDUAN\.md\s*($|[;&\n])', str(i.get('command', ''))): pesan = True
            if c['name'] == 'Read' and str(i.get('file_path', '')).endswith('motion/POLA-9.md') and not i.get('limit') and not i.get('offset'): pola = True
            if c['name'] == 'Bash' and re.search(r'(^|[;&\n]\s*)cat +\S*motion/POLA-9\.md\s*($|[;&\n])', str(i.get('command', ''))): pola = True
kurang = []
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
ED = (glob.glob(os.path.join(R, 'motion/episodes', EP[:3] + '-*')) or [os.path.join(R, 'motion/episodes', EP)])[0]; BACA = os.path.join(ED, 'bacaan.json')
# Tahap 2 di sesi baru: tahap 1 sudah membuktikan bacaannya (bacaan.json, ditulis alat ini) dan meninggalkan lanjut.md. Sesi itu cukup membaca PANDUAN.md utuh
LANJUT = os.path.exists(BACA) and os.path.exists(os.path.join(ED, 'lanjut.md'))
if LANJUT: skill = resep = pola = True
log = os.path.join(R, 'dist/katalog/cari.log')
if not LANJUT and not (os.path.exists(log) and any(l.strip() for l in open(log, errors='ignore'))): kurang.append('katalog pusat belum dicari (node katalog/katalog.cjs cari <kata>, sebelum membuat sudut, suasana, gerak, atau benda)')
rp = glob.glob(os.path.join(ED, 'rencana.md'))
if rp:
    t = open(rp[0], errors='ignore').read().lower()
    if 'resep kamera' not in t or 'resep suasana' not in t: kurang.append("rencana.md belum punya kolom 'Resep kamera' dan 'Resep suasana' (isi nama resep atau '-')")
if kurang: print('BERHENTI: ' + '; '.join(kurang) + '. Lihat motion/PANDUAN.md.'); sys.exit(1)
if skill and resep and pesan and pola:
    if not LANJUT: os.makedirs(ED, exist_ok=True); json.dump({'skill': True, 'sejarah-3d': True, 'PANDUAN': True, 'POLA-9': True, 'katalog': True}, open(BACA, 'w'))
    print('bacaan: ' + ('lanjutan tahap 1, sudah tercatat di bacaan.json' if LANJUT else 'skill, resep Sejarah 3D Sinematik, panduan, dan pola sudah dibaca')); sys.exit(0)
print('BERHENTI: ' + ' dan '.join((['skill motion-format belum dipanggil (alat Skill)'] if not skill else []) + (['references/gaya/sejarah-3d.md belum dibaca utuh (alat Read)'] if not resep else []) + (['motion/PANDUAN.md belum dibaca utuh (alat Read)'] if not pesan else []) + (['motion/POLA-9.md belum dibaca utuh (alat Read), sebelum menulis rencana.md'] if not pola else [])) + '. Lihat motion/PANDUAN.md §1.')
sys.exit(1)
