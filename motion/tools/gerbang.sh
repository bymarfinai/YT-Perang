#!/usr/bin/env bash
# Gerbang sebelum pratinjau motion ditunjukkan ke user: titik rusak (kotak hitam), gerak, jumlah orang, dan halaman pratinjau.
# Pakai (dari root repo, sesudah ep-rakit dan bangun-pub):  motion/tools/gerbang.sh <EP> <folder pub>
# Gerbang AKHIR cukup teks (keputusan user 27 Des: tiap adegan sudah dicek dan dicentang waktu jadi, jadi gambarnya tidak dibuka ulang).
# Gambar dilihat PER ADEGAN saat adegan itu jadi atau diubah: motion/PRODUKSI-CEPAT.md §3, aturan pengecekan no. 4.
set -uo pipefail
EP="$1"; PUB="${2:-}"; export NODE_PATH="${NODE_PATH:-$(npm root -g)}"; cd "$(dirname "$0")/../.."; G=0
echo "== 0. narator, subtitle, dan gambar mulai bersamaan"; python3 motion/tools/cek-vo.py "$EP" || G=1
echo "== 0b. resep Sejarah 3D Sinematik (054 ke atas)"; python3 motion/tools/cek-resep.py "$EP" || G=1
echo "== 0b2. alur juri (055 ke atas): resep di rencana = resep di kode, jalan ke 9, batas putaran"; python3 motion/tools/cek-alur.py "$EP" --akhir || G=1
echo "== 0c. cek panen (peringatan saja: kode yang layak jadi kit)"; python3 motion/tools/cek-panen.py "$EP" || true
echo "== 1. titik rusak (harus 0)"; node motion/tools/cek-titik.cjs "$EP" --langkah "${LANGKAH:-.8}" || G=1
echo "== 2. gerak (tiap temuan dibetulkan atau dijelaskan)"; node motion/tools/cek-gerak.cjs "$EP" 2>&1 | grep -v GL_
echo "== 2b. orang yang kelihatan (SENDIRI/KOSONG harus ada alasannya di papan)"; node motion/tools/cek-orang.cjs "$EP" || G=1
echo "== 2c. tokoh: nembus, melayang, beku, kembar + gerak lambat (temuan di adegan yang sudah dicentang: buka gambar adegan itu saja)"; timeout 300 node motion/tools/cek-tembus.cjs "$EP" --langkah .4 --baris 40 || G=1   # 055 ke atas otomatis cara ketat: NEMBUS harus 0
if [ -n "$PUB" ]; then echo "== 3. halaman pratinjau"; node motion/tools/cek-pub.cjs "$PUB" || G=1; else echo "== 3. halaman pratinjau: DILEWATI (folder pub tidak disebut)"; fi
[ $G = 0 ] && echo "GERBANG: titik dan halaman lulus. Baca temuan teksnya; gambar hanya untuk adegan yang muncul di temuan." || echo "GERBANG: ADA YANG GAGAL, jangan ditunjukkan dulu."; exit $G
