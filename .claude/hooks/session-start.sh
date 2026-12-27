#!/bin/bash
# Cek skill Claude yang dipakai repo ini, lalu ingatkan peta skill di AGENTS.md §4.
# Hanya memeriksa, tidak memasang apa pun. Teks yang dicetak masuk ke konteks sesi.
set -uo pipefail
cari() { find "$HOME/.claude/skills" "$HOME/.claude/plugins" -maxdepth 3 -type d -name "$1" 2>/dev/null | head -1; }
ada=(); hilang=()
for s in motion-format opa-gerak-3d opa-explainer motion-shorts-3d; do
  if [ -n "$(cari "$s")" ]; then ada+=("$s"); else hilang+=("$s"); fi
done
echo "[YT-Perang] Skill terpasang: ${ada[*]:-tidak ada}."
if [ ${#hilang[@]} -gt 0 ]; then
  echo "[YT-Perang] Skill TIDAK ada di sesi ini: ${hilang[*]}. Jangan menebak isinya. motion-format: ambil dulu lewat motion/PANDUAN.md §1. Yang lain, atau kalau itu gagal: beri tahu user bahwa skill itu perlu diunggah ke akun Claude-nya."
fi
echo "[YT-Perang] Pilih skill sesuai pekerjaan menurut peta di AGENTS.md §4 (motion-format = jalur B motion; opa-gerak-3d = karakter/gerak 3D; opa-explainer = teknik penjelas; motion-shorts-3d = hanya engine A). Isi skill tidak boleh di-commit."
echo "[YT-Perang] Membuat atau merevisi episode motion: baca motion/PANDUAN.md UTUH dulu, satu-satunya panduan (satu episode = satu sesi). Bahan tiap episode: episodes/<EP>/LEMBAR.md. Skill motion-format wajib DIPANGGIL dan references/gaya/sejarah-3d.md dibaca utuh sebelum rencana. Diperiksa motion/tools/cek-resep.py."
# daftar pusat bahan (katalog/katalog.cjs): cepat karena hanya berkas yang berubah yang dibaca ulang (cache dist/katalog/)
( cd "$(dirname "$0")/../.." && timeout 45 node katalog/katalog.cjs mulai 2>/dev/null ) || echo "[YT-Perang] Daftar pusat bahan belum bisa dibuat; jalankan: node katalog/katalog.cjs"
exit 0
