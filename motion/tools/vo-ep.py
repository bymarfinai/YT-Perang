#!/usr/bin/env python3
"""Salin suara narator satu episode ke folder kerja, dipotong kalau episodenya berhenti sebelum naskah habis. Dipanggil siapkan.sh dan ep-rakit.py.
   python3 motion/tools/vo-ep.py <EP>
Sumbernya episodes/<EP>/voice.mp3 (tidak pernah diubah). Potongannya di motion/episodes/<EP>/potong-vo.txt: "<mulai memudar> <lama memudar> <akhir>" dalam detik voice.mp3; tanpa berkas itu suaranya disalin utuh.
Dibuat 30 Des 2026: potongan 057 pernah tertimpa suara utuh tiap kali dirakit ulang."""
import shutil, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; EP = sys.argv[1]
vo = R / 'episodes' / EP / 'voice.mp3'; vk = R / 'output/mf' / EP / 'assets/audio/vo.mp3'; pt = R / 'motion/episodes' / EP / 'potong-vo.txt'; cap = vk.with_suffix('.potong')
if not vo.exists(): sys.exit(0)
vk.parent.mkdir(parents=True, exist_ok=True)
if not pt.exists():
    cap.unlink(missing_ok=True)
    if not (vk.exists() and vk.read_bytes() == vo.read_bytes()): shutil.copy(vo, vk)
    sys.exit(0)
a, d, z = [float(x) for x in next(l for l in pt.read_text().splitlines() if l.strip() and not l.startswith('#')).split()]; tanda = f'{a} {d} {z} {vo.stat().st_size}'
if vk.exists() and cap.exists() and cap.read_text() == tanda and vk.stat().st_mtime <= cap.stat().st_mtime: sys.exit(0)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(vo), '-af', f'afade=t=out:st={a}:d={d},atrim=0:{z}', '-b:a', '192k', str(vk)], check=True); cap.write_text(tanda)
print(f'suara narator dipotong di {z} dtk (potong-vo.txt)')
