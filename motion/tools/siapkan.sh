#!/usr/bin/env bash
# Rakit ulang folder kerja motion-format satu episode dari repo ini + skill yang terpasang.
# Pakai (dari root YT-Perang):  motion/tools/siapkan.sh 007-pulau-run-manhattan
set -euo pipefail
EP="$1"; YTP="$(cd "$(dirname "$0")/../.." && pwd)"; SRC="$YTP/motion/episodes/$EP"; MF="${MF:-$HOME/.claude/skills/motion-format}"
[ -d "$MF" ] || { echo "skill motion-format belum terpasang di $MF (unzip zip milikmu ke ~/.claude/skills/)"; exit 1; }
RESEP=$(sed -n 's/^resep: //p' "$SRC/resep.txt"); SHA=$(sed -n 's/^template_sha256: //p' "$SRC/resep.txt")
TPL="$MF/assets/gaya/$RESEP/scene.html"
[ "$(sha256sum "$TPL" | cut -d' ' -f1)" = "$SHA" ] || echo "PERINGATAN: template $RESEP beda versi dari saat resep dibuat — periksa hasilnya"
KERJA="$YTP/output/mf/$EP"; mkdir -p "$KERJA/assets/audio"
cp -r "$SRC/." "$KERJA/"; rm -f "$KERJA/scene.ed" "$KERJA/resep.txt" "$KERJA/sfx.mjs" "$KERJA/glb.txt" "$KERJA/uji-aset.js"
python3 "$YTP/motion/tools/edpatch.py" terapkan "$TPL" "$SRC/scene.ed" "$KERJA/scene.html"
python3 "$YTP/motion/tools/kit-sisip.py" sisip "$KERJA/scene.html"   # penanda /*@KIT nama*/ → isi motion/kit/nama.js
cp "$MF/assets/vendor/three.min.js" "$MF/assets/vendor/gsap.min.js" "$YTP/engine/chars.js" "$YTP/engine/chars3d.js" "$KERJA/"
python3 "$YTP/motion/tools/gerak-lib.py" "$KERJA" >/dev/null   # pustaka gerak CozyClay (aktif hanya bila episode menyalakan GERAK_CC)
[ -f "$YTP/episodes/$EP/voice.mp3" ] && cp "$YTP/episodes/$EP/voice.mp3" "$KERJA/assets/audio/vo.mp3"
[ -f "$SRC/glb.txt" ] && python3 "$YTP/motion/tools/glb-data.py" "$KERJA" "$SRC/glb.txt"
python3 "$YTP/motion/tools/data-ep.py" "$EP"   # gerak tentara, langit, alam
python3 "$MF/scripts/mf.py" rakit "$KERJA"; echo "siap: $KERJA"
