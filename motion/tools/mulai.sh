#!/usr/bin/env bash
# Mulai adegan episode baru: kerangka jalan (laut, kapal, jam, gerak lambat, ledakan) + waktu per kata, siap dipotret.
# Pakai (dari root repo):  motion/tools/mulai.sh <EP>      → output/mf/<EP>/ep.src (tidak menimpa yang sudah ada)
set -euo pipefail
EP="$1"; cd "$(dirname "$0")/../.."; python3 motion/tools/cek-resep.py "$EP"; K="output/mf/$EP"; M="motion/episodes/$EP"; mkdir -p "$K/assets/audio" "$M"
[ -f "$K/ep.src" ] && { echo "$K/ep.src sudah ada, tidak ditimpa"; exit 1; }
J=$(python3 -c "import json;print(json.load(open('episodes/$EP/meta.json'))['title'])"); python3 - "$K" "${EP%%-*}" "$J" <<'P'
import sys, pathlib; k, n, j = sys.argv[1:]; (pathlib.Path(k) / 'ep.src').write_text(pathlib.Path('motion/pustaka/kerangka-ep.src').read_text().replace('@NO@', n).replace('@JUDUL@', j))
P
[ -f "$M/glb.txt" ] || printf 'kapal-perusak-biru-44\nkapal-tempur-raksasa-41\n' > "$M/glb.txt"
[ -f "episodes/$EP/words.json" ] && python3 motion/tools/kata-ep.py "$EP"
python3 motion/tools/ep-rakit.py "$EP" | tail -1; echo "lanjut: motion/tools/intip.sh $EP \"1,5,9,12.5,13.2,16\""
