# 057: papan versi Claude, 50 detik (Tahap 1, 29 Des 2026)

Dibuat dari nol; versi 057 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Berhenti di kalimat puncak "And she comes up." (kata terakhir selesai 49,3 dtk), video 52,4 dtk. **Titik berhentinya disetujui user (29 Des 2026).**
- Benda pengikat: pesawat pengebom dan sekop tawanan. Jamnya: sup penjaga yang makin habis.
- Pembuka dan penutup dari lubang galian yang sama: pesawat diam di belakang tawanan ↔ pesawat sudah di langit, sekopnya tertinggal.
- Gerak lambat satu kali: 46,1–48,35 dtk (roda lepas dari salju), normal lagi tepat di "And she comes up".

## Jebakan yang ketemu di sini
- **Kit salju memakai `sst` dari kit drama.** Urutan yang jalan: langit, laut, efek, drama, medan, alam, salju, tentara, raih. Kalau salju di depan drama, halamannya gagal dimuat.
- **Pohon papan (`*-papan`) lewat `formaAktor` jadi kotak abu-abu**: `alphaCutoff` dari asetnya tidak terbawa. Dibetulkan di episode ini lewat `beresHutan()` (`alphaTest` .45 sesudah aset dimuat).
- **Mata dan mulut tokoh hilang di balik lapisan tembus pandang** kalau lapisannya menulis kedalaman: `depthWrite: false` di salju kaca (`SELIMUT`).
- Kokpit atau pesawat yang jadi patokan kamera ditaruh dulu di fungsi `benda`/`pusat` resepnya (`taruhKok`), karena kamera dihitung sebelum dunia.
- Jendela ruang makan ada di x −2,6, 0, dan 2,6; yang bebas tirai cuma ±0,44 m dari tengahnya. Dari luar cuma dua penjaga (x −0,9 dan 0,84) yang kelihatan.
- Nama klip duduk harus memuat kata "duduk" atau "setir", kalau tidak `ukur-ruang.cjs` menganggapnya berdiri dan menyuruh jongkok.
- **Klip `tripo:shovel` cuma 15,5 detik dan tidak berulang**: sesudah detik itu orangnya beku. Dibetulkan dengan detik % 14.
- **Kaca bawaan (`bening` .2) dua sisi membuat muka di baliknya pucat**: dipasang .07 di kokpit dan .06 di ruang makan.
- **Api roket di atas salju putih tidak kelihatan kalau bahannya cahaya yang ditambahkan** (`mGlow`): pakai bahan warna biasa.
- **Orang di kokpit yang melaju dibaca `cek-tembus` sebagai kaki meluncur** (GAGAL di gerbang): kokpitnya didiamkan, dunia luarnya yang digeser ke belakang (`luncur()`).
- Bayangan sekop baru kebaca sesudah daunnya selalu menghadap cahaya dan ayunannya di bidang yang sejajar dinding; klip `chop` menutupinya dengan badan.
- Kamera di depan roket harus keluar dari menara uji: menaranya digeser 17 m dari titik luncur.
