# 061: papan versi Claude, 50 detik (Tahap 1, 31 Des 2026)

Dibuat dari nol; versi 061 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator berhenti di "…the warship just turns away.", video 51,3 detik termasuk ekor.
- Benda pengikat: hitungan menit 0 → 5 → 10 → 15 selama kapal musuh menempel di sebelah.
- Warna: malam biru dengan bulan di balik kapal musuh, fajar kuning hanya untuk ledakan di Singapura, lampu minyak jingga hanya di palka.
- Gerak lambat satu kali: 28,5–30,3 detik, paling lambat 17%.

## Jebakan yang ketemu di sini
- **Nama tokoh satu huruf di `tentara.json` membuat kepalanya hilang.** `tentara.js` mengambil bibit acak dari huruf kedua nama, jadi `b` menghasilkan NaN dan seluruh kepala tidak tergambar. Sudah dibetulkan di kit (nama dua huruf ke atas hasilnya sama persis).
- **`ukur-ruang.cjs` macet kalau `mukaHidup` menyala.** Sudah dibetulkan: muka hidup dimatikan selama mengukur.
- Geladak kapal nelayan tertutup rata di bawah tutup palkanya, jadi lubangnya dibuat dengan shader di `scene.ed` (asetnya tidak diubah).
- `kt('=and', n)` mudah salah hitung; dua waktu adegan pernah meleset karena ini. Cocokkan dengan `words.json`.
- Klip `tarik_celah_a` memutar kepala ke samping sekitar 70°; `tegakKepala()` di `scene.ed` menulis arah kepalanya langsung.
