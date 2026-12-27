#!/usr/bin/env bash
# Gerbang sebelum pratinjau ditunjukkan ke user: semua cek dijalankan, hasilnya dua daftar, GAGAL (wajib dibetulkan) dan LEMAH (user yang memutuskan). Aturannya motion/PANDUAN.md §12; isinya gerbang.py.
# Pakai (dari root repo, sesudah ep-rakit dan bangun-pub):  motion/tools/gerbang.sh <EP> <folder pub> [--adegan a,b] [--izin-user]
exec python3 "$(dirname "$0")/gerbang.py" "$@"
