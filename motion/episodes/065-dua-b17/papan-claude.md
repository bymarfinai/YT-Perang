# 065: papan versi Claude, 50 detik (Tahap 1, 31 Des 2026)

Dibuat dari nol; versi 065 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator dipotong sesudah "So you tell your crew to jump." (kata ke-138), suara 47,0 detik, video 50,4 detik. Pertanyaan pembuka dibiarkan menggantung; kalimat berikutnya "And he says no" menambah sekitar 5–6 detik.
- Benda pengikat: menara pesawat bawah yang menancap di perut pesawat atas, dan dua setir. Pembuka (dua pilot di balik kaca) dibalas penutup (kaca yang sama, awaknya sudah terjun).
- Gerak lambat satu kali: 21,4–23,1 detik, paling lambat 17%, normal lagi tepat di "and now two planes are one".

## Jebakan yang ketemu di sini
- `ukur-ruang.cjs` macet dengan `YTMukaTripo is not defined` kalau `mukaHidup` menyala. Sudah dibetulkan di alatnya: muka hidup dimatikan selama mengukur.
- Kaca kokpit memutihkan muka dari dekat: `bening: .06` di aktor pesawatnya.
- Hamparan awan yang gundukannya naik turun bebas menelan bayangan pesawat dan pesawatnya sendiri dari atas. Tingginya sekarang dijepit di sekitar nol (`HR`).
- Bayangan dua pesawat di awan cuma terbaca kalau mataharinya tinggi: palet `asap-atas` dipakai khusus adegan 8.
- `raut: 'tegang'` terbaca menyeringai (sama dengan 059): dipakai `stern` dan `sakit`. `happy` tidak dikenal.
- Parasut harus digantung dari tulang `Spine2` orangnya, bukan dari titik lompatnya; kalau tidak, talinya lepas dari badan.
