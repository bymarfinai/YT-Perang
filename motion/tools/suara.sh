#!/usr/bin/env bash
# Seluruh rantai suara sekali jalan: sfx.py → heboh → naik → cek narator (volume patokan 042).
# Pakai (dari root repo):  motion/tools/suara.sh <EP>     (venv dari motion/tools/siap-alat.sh)
set -euo pipefail
EP="$1"; cd "$(dirname "$0")/../.."; PY="${PY:-$HOME/alat-opa/v/bin/python}"; O="output/mf/$EP/assets/audio"; W=$(mktemp -d); trap 'rm -rf "$W"' EXIT; N="${EP%%-*}"
"$PY" "motion/episodes/$EP/sfx.py" "$W/sfx.wav"; motion/tools/sfx-heboh.sh "$W/sfx.wav" "$O/vo.mp3" "$W/heboh.wav" 5 0.4 0.80
"$PY" motion/tools/sfx-naik.py "$EP" "$W/heboh.wav" "$O/sfx-$N.mp3" 3 5; "$PY" motion/tools/cek-campur.py "$EP" "$O/sfx-$N.mp3"
