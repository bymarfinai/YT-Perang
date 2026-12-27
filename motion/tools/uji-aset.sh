#!/usr/bin/env bash
# Rakit adegan uji aset (motion/arsip/SERAH-TERIMA.md §5 tahap A) dari adegan episode yang sudah disiapkan (motion/tools/siapkan.sh <EP>).
# Kit disisipkan sebelum `const SCENE`, lalu motion/episodes/<EP>/uji-aset.js sesudah blok SCENE (memanggil ujiPasang).
# Pakai (dari root YT-Perang):  motion/tools/uji-aset.sh 002-ghost-army karet buldoser
#   Aset Forma: GLB_UJI=motion/pustaka/glb-uji.txt UJI_JS=motion/pustaka/uji-aset.js motion/tools/uji-aset.sh 002-ghost-army forma
#   → output/mf/uji-002-ghost-army (dirakit). Potret: mf.py potret output/mf/uji-<EP> --t 0.5,1.5,...
set -euo pipefail
EP="$1"; shift; YTP="$(cd "$(dirname "$0")/../.." && pwd)"; MF="${MF:-$HOME/.claude/skills/motion-format}"
SRC="$YTP/output/mf/$EP"; DST="$YTP/output/mf/uji-$EP"
[ -f "$SRC/scene.html" ] || { echo "jalankan dulu: motion/tools/siapkan.sh $EP"; exit 1; }
rm -rf "$DST"; mkdir -p "$DST"; (cd "$SRC" && tar cf - --exclude=.potret --exclude=.riwayat --exclude=index.html --exclude=lembar.jpg .) | (cd "$DST" && tar xf -)
KIT=""; for k in "$@" studio-uji; do KIT="$KIT $YTP/motion/kit/$k.js"; done
python3 - "$DST/scene.html" "${UJI_JS:-$YTP/motion/episodes/$EP/uji-aset.js}" $KIT <<'PY'
import sys, re
p, uji, kits = sys.argv[1], sys.argv[2], sys.argv[3:]
s = open(p, encoding='utf-8').read()
i = s.index('\nconst SCENE = {')
j = s.index('\n};', i) + 3
isi_kit = ''.join('\n' + open(k, encoding='utf-8').read() for k in kits)
s = s[:i] + isi_kit + s[i:j] + '\n' + open(uji, encoding='utf-8').read() + s[j:]
open(p, 'w', encoding='utf-8').write(s)
PY
[ -n "${GLB_UJI:-}" ] && python3 "$YTP/motion/tools/glb-data.py" "$DST" $GLB_UJI   # GLB_UJI="daftar.txt" atau "k1 k2" untuk uji aset Forma
python3 "$MF/scripts/mf.py" rakit "$DST"; echo "siap: $DST"
