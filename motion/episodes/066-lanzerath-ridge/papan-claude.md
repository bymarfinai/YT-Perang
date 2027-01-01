# 066: papan versi Claude, 50 detik (Tahap 1, 31 Des 2026)

Dibuat dari nol; versi 066 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Narator dipotong sesudah "he pulls the trigger." (user, 1 Jan 2027: "sampai adegan 17 aja"): bendera putih dan epilog dilepas. Ending menggantung di jari yang menekan pelatuk, tanpa bunyi klik.
- Benda pengikat: peluru. Barisan 10 peluru di atas layar turun 10 → 6 → 3 → 0, lalu senapan musuh yang isinya tidak diketahui.
- Warna: siang salju pucat = bertahan, senja = kalah. Perpindahannya terjadi di dalam adegan 11.
- Gerak lambat satu kali: pelatuk (adegan 17).

## Jebakan yang ketemu di sini
- `ukur-ruang.cjs` macet kalau `mukaHidup` menyala ("YTMukaTripo is not defined"). Sudah dibetulkan di alatnya.
- `ep.src` tidak boleh menulis `R`, `envLangit`, atau kit `forma`, `lingkungan`, `seri`: kerangkanya sudah membawa semua itu.
- `glb.txt` harus memuat `senapan-tripo` supaya tentara stok memegang senapan.
- Titik `susurLaras` memakai koordinat benda, bukan dunia.
- Salju bawaan aset lubang lebih tinggi dari tanah: letak kaki orang di sekitarnya memakai `pijakan(x, z)`, bukan `TANAH`.
- Nomor orang di `cek-tembus` mengikuti urutan di dunia, bukan urutan daftar `ORG` (tiga tentara Jerman pertama pindah ke belakang sesudah `KRM.siap`).
- Tiga peramban sekaligus menghabiskan memori: cek tembus dijalankan sendirian.
