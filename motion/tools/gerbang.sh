#!/usr/bin/env bash
# Gerbang sebelum pratinjau motion ditunjukkan ke user: titik rusak (kotak hitam), gerak, jumlah orang, dan halaman pratinjau.
# Pakai (dari root repo, sesudah ep-rakit dan bangun-pub):  motion/tools/gerbang.sh <EP> <folder pub>
# Lembar gerak tetap wajib DILIHAT sendiri: node motion/tools/cek-gerak.cjs <EP> --lembar
set -uo pipefail
EP="$1"; PUB="${2:-}"; export NODE_PATH="${NODE_PATH:-$(npm root -g)}"; cd "$(dirname "$0")/../.."; G=0
echo "== 0. narator, subtitle, dan gambar mulai bersamaan"; python3 motion/tools/cek-vo.py "$EP" || G=1
echo "== 0b. resep Sejarah 3D Sinematik (054 ke atas)"; python3 motion/tools/cek-resep.py "$EP" || G=1
echo "== 1. titik rusak (harus 0)"; node motion/tools/cek-titik.cjs "$EP" --langkah "${LANGKAH:-.8}" || G=1
echo "== 2. gerak (tiap temuan dibetulkan atau dijelaskan)"; node motion/tools/cek-gerak.cjs "$EP" 2>&1 | grep -v GL_
echo "== 2b. orang yang kelihatan (SENDIRI/KOSONG harus ada alasannya di papan)"; node motion/tools/cek-orang.cjs "$EP" || G=1
echo "== 2c. tokoh: nembus, melayang, beku, kembar + gerak lambat (tiap baris dibetulkan atau dijelaskan sesudah melihat gambarnya)"; timeout 300 node motion/tools/cek-tembus.cjs "$EP" --langkah .4 --tangan 48 --baris 40 || G=1
if [ -n "$PUB" ]; then echo "== 3. halaman pratinjau"; node motion/tools/cek-pub.cjs "$PUB" || G=1; else echo "== 3. halaman pratinjau: DILEWATI (folder pub tidak disebut)"; fi
[ $G = 0 ] && echo "GERBANG: titik dan halaman lulus. Sisanya: baca temuan gerak dan jumlah orang, lihat lembar gerak, cek-campur.py untuk suara." || echo "GERBANG: ADA YANG GAGAL, jangan ditunjukkan dulu."; exit $G
