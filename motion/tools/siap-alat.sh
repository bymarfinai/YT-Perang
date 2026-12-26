#!/usr/bin/env bash
# Pasang semua kebutuhan jalur B di container baru (sekitar 1–2 menit), di luar repo. Aman diulang.
# Pakai (dari root repo):  motion/tools/siap-alat.sh [--narator]     --narator: Kokoro, hanya untuk episode yang belum punya voice.mp3
set -euo pipefail
cd "$(dirname "$0")/../.."; A="$HOME/alat-opa"; mkdir -p "$A"; MF="$HOME/.claude/skills/motion-format"
[ -d "$MF" ] || { echo "skill motion-format BELUM ada. Ambil dari titipan privat user dulu: motion/PRODUKSI-CEPAT.md §1"; exit 1; }
[ -x "$A/v/bin/python" ] || python3 -m venv "$A/v"; "$A/v/bin/pip" install -q numpy scipy pocketsphinx & P1=$!
python3 -c "import PIL" 2>/dev/null || pip install -q pillow 2>/dev/null || pip install -q --break-system-packages pillow
[ ! -d node_modules/playwright ] || echo "PERHATIAN: ada node_modules/playwright di repo (dari npm install); versinya tidak cocok dengan Chromium di container, alat potret dan gerbang akan gagal. Pindahkan node_modules dulu."
wait $P1
if [ "${1:-}" = --narator ]; then K="$HOME/kokoro"; mkdir -p "$K"; [ -x "$K/v/bin/python" ] || python3 -m venv "$K/v"; "$K/v/bin/pip" install -q kokoro-onnx soundfile numpy
  for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$K/$f" ] || curl -fsSL -o "$K/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"; done; fi
[ -f output/mf/003-great-panjandrum/scene.html ] || motion/tools/siapkan.sh 003-great-panjandrum > /dev/null
command -v ffmpeg > /dev/null || echo "ffmpeg belum ada: apt-get install -y ffmpeg"; echo "siap. python suara: $A/v/bin/python"
