# 069: papan versi Claude, 50 detik (Tahap 1, 31 Des 2026)

Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator dipotong sesudah "…until our last bullet is spent."
- Benda pengikat: peti peluru. Penuh lalu tinggal sebaris (adegan 3), masih dipakai (11), tinggal satu butir (16).
- Warna: siang berdebu = bertahan, fajar = diserang waktu misa, sore emas = pesan radio dan penutup.
- Pihak lawan hanya jauh dan netral. Luka dan korban tidak diperlihatkan.

## Jebakan yang ketemu di sini
- `ukur-ruang.cjs` berhenti dengan "YTMukaTripo is not defined" kalau `tentara.json` memakai `mukaHidup`. Sekarang muka hidup dan lampu tepi dilepas khusus saat mengukur.
- `peti-peluru` sudah berisi peluru yang menyatu dengan bendanya, jadi isinya tidak bisa habis. Di sini petinya dibangun di kode adegan dengan ukuran ruang yang sama; stoknya tidak diubah.
- Lingkaran merah di `peta-katanga-61` juga menyatu dengan peta: hanya pin dan panah bantuan yang bisa digerakkan.
- `resep kamera` yang memakai `benda` membaca letak benda dari frame sebelumnya: benda diam harus diberi `pos` waktu dibuat.
- `g0(...T1P)` ikut mengirim arah hadap sebagai tinggi: orang melayang 26 cm.
- `campur` ke klip lain pada orang yang memakai `pegang` membuat lengannya mulur (KERUT).
