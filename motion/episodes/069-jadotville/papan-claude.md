# 069: papan versi Claude, 50 detik (Tahap 1 dan 2, 31 Des 2026)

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
- `Campur.redam()` hanya menurunkan suara keringnya; gemanya tetap lewat. Kalau narator masih kalah: `C.g *= C.tekan` sebelum `simpan()` (naik dari 10,9 ke 12,3 dB).
- Ganti klip saat berdiri ke `turun` membuat orang meloncat 0,68 m: campur dulu 0,4 detik (`campur: ['turun', 0, k]`) sambil tingginya ikut turun.
- `cek-alur` tidak mengenali resep kamera yang dibungkus fungsi: tulis `RK.nama({...})` langsung di daftar kamera.
