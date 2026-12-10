#!/usr/bin/env bash
# Simpan hasil kerja satu episode dari output/mf/<EP> ke motion/episodes/<EP> (scene jadi resep perubahan, tanpa kode skill).
# Pakai (dari root YT-Perang):  motion/tools/simpan.sh 007-pulau-run-manhattan [resep=sejarah-3d]
set -euo pipefail
EP="$1"; RESEP="${2:-sejarah-3d}"; YTP="$(cd "$(dirname "$0")/../.." && pwd)"; MF="${MF:-$HOME/.claude/skills/motion-format}"
KERJA="$YTP/output/mf/$EP"; DST="$YTP/motion/episodes/$EP"; TPL="$MF/assets/gaya/$RESEP/scene.html"; mkdir -p "$DST/assets/audio"
LIPAT=$(mktemp); python3 "$YTP/motion/tools/kit-sisip.py" lipat "$KERJA/scene.html" "$LIPAT"   # isi kit bersama tidak ikut resep
python3 "$YTP/motion/tools/edpatch.py" buat "$TPL" "$LIPAT" "$DST/scene.ed"; rm -f "$LIPAT"
printf 'resep: %s\ntemplate_sha256: %s\n' "$RESEP" "$(sha256sum "$TPL" | cut -d' ' -f1)" > "$DST/resep.txt"
for f in kata.js naskah.md gaya.md; do [ -f "$KERJA/$f" ] && cp "$KERJA/$f" "$DST/"; done
for f in "$KERJA"/assets/audio/sfx-*.mp3; do [ -f "$f" ] && cp "$f" "$DST/assets/audio/"; done
echo "tersimpan: $DST"
