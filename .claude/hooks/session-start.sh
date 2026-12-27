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
  echo "[YT-Perang] Skill TIDAK ada di sesi ini: ${hilang[*]}. Jangan menebak isinya. motion-format: ambil dulu lewat motion/PRODUKSI-CEPAT.md §1. Yang lain, atau kalau itu gagal: beri tahu user bahwa skill itu perlu diunggah ke akun Claude-nya."
fi
echo "[YT-Perang] Pilih skill sesuai pekerjaan menurut peta di AGENTS.md §4 (motion-format = jalur B motion; opa-gerak-3d = karakter/gerak 3D; opa-explainer = teknik penjelas; motion-shorts-3d = hanya engine A). Isi skill tidak boleh di-commit."
echo "[YT-Perang] Membuat atau merevisi episode motion: mulai dari motion/PRODUKSI-CEPAT.md (satu episode = satu sesi). Skill motion-format hilang? Cara mengambilnya ada di §1 dokumen itu."
echo "[YT-Perang] WAJIB untuk episode motion baru, sebelum menulis rencana: panggil skill motion-format lewat alat Skill, lalu baca references/gaya/sejarah-3d.md utuh. Terpasang saja belum cukup; motion/tools/cek-resep.py menghentikan mulai.sh, juri.py --rencana, dan gerbang.sh kalau belum."
echo "[YT-Perang] Episode motion 056 ke atas: baca motion/PESAN-SESI.md UTUH dulu (pesan pembuka pengganti sesi pengawas; diperiksa cek-resep.py)."
echo "[YT-Perang] Episode motion: contoh yang disetujui user 039, 041, dan 042. Sebelum pratinjau ditunjukkan, wajib motion/tools/gerbang.sh dan daftar cek motion/SERAH-TERIMA.md §4d. Satu episode, lalu tunggu jawaban user."
# daftar pusat bahan (katalog/katalog.cjs): cepat karena hanya berkas yang berubah yang dibaca ulang (cache dist/katalog/)
( cd "$(dirname "$0")/../.." && timeout 45 node katalog/katalog.cjs mulai 2>/dev/null ) || echo "[YT-Perang] Daftar pusat bahan belum bisa dibuat; jalankan: node katalog/katalog.cjs"
exit 0
