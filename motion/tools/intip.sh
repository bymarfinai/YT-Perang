#!/usr/bin/env bash
# Rakit lalu potret banyak detik sekaligus jadi SATU lembar (sekitar setengah menit). Pakai ini tiap habis mengubah adegan, bukan potret satu-satu.
# Pakai (dari root repo):  motion/tools/intip.sh <EP> "0.5,3,7.2" [--besar] [--js "PSW.position.toArray()"] [--par 3] [--tanpa-rakit]
#   lembar: output/mf/<EP>/intip/lembar.jpg   ·   --besar: 720 px per gambar, lihat sN.jpg satu-satu   ·   --js: cetak nilai di detik itu
set -uo pipefail
EP="$1"; T="$2"; shift 2; PAR=3; LB=270; JS=''; R=1; cd "$(dirname "$0")/../.."; export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
while [ $# -gt 0 ]; do case "$1" in --besar) LB=720;; --js) JS="$2"; shift;; --par) PAR="$2"; shift;; --tanpa-rakit) R=0;; esac; shift; done
D="output/mf/$EP/intip"; mkdir -p "$D"; rm -f "$D"/s*.jpg "$D/lembar.jpg"
[ $R = 0 ] || python3 motion/tools/ep-rakit.py "$EP" > "$D/rakit.log" 2>&1 || { tail -5 "$D/rakit.log"; exit 1; }
[ $R = 0 ] || [ ! -f "motion/episodes/$EP/rencana.md" ] || python3 motion/tools/cek-alur.py "$EP" > "$D/alur.log" 2>&1 || { echo "PERINGATAN: rencana.md belum lolos cek-alur, betulkan sebelum menulis adegan"; grep "^  - " "$D/alur.log" | head -4; }
timeout 170 node motion/tools/intip.cjs "$EP" "$D" "$T" "$PAR" "$LB" "$JS"; G=$?
python3 - "$D" <<'P'
import glob, os, sys
from PIL import Image, ImageDraw
F = sorted(glob.glob(sys.argv[1] + '/s*.jpg')); n = len(F); c = min(6, n)
if n:
    I = Image.new('RGB', (c * 330, -(-n // c) * 586))
    for i, f in enumerate(F): im = Image.open(f).resize((330, 586)); ImageDraw.Draw(im).text((6, 4), os.path.basename(f)[1:-4], fill=(255, 255, 0)); I.paste(im, ((i % c) * 330, (i // c) * 586))
    I.save(sys.argv[1] + '/lembar.jpg', quality=88); print('lembar:', sys.argv[1] + '/lembar.jpg')
P
exit $G
