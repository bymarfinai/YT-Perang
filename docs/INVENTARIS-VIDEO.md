# Inventaris video perang (seri Opa Jenderal)

Didata 30 Des 2026 dari `main` (`e79f312`), cabang episode, riwayat sesi cloud, dan daftar pratinjau. Ini foto keadaan hari itu, bukan catatan yang memperbarui diri. Tautan pratinjau semuanya privat (hanya pemilik akun yang bisa membuka).

| Status | Jumlah | Episode |
|---|---:|---|
| Siap upload | 31 | 039, 041–070 (055 jadi dua video, jadi 32 MP4). MP4 semuanya sudah dirender. 060–070 sudah diunduh user, menurut keterangannya di chat inventaris |
| Baru naskah | 7 | 071–077 |
| Arsip | 39 | 001–038 dan 040, keputusan user 30 Des 2026: tidak dipakai lagi |
| Sudah tayang | tidak ketahuan | tidak ada catatan upload di repo maupun di sesi yang terbaca |

## Pembaruan 1 Jan 2027: 060–070
Dicek sekitar 10:10 UTC dari `main` (`5d1fe2f2`), cabang, dan chat tiap episode. Semuanya GAGAL 0 menurut catatan gerbangnya; waktu itu MP4 belum ada.

- **Dirender dan diunduh:** 11 MP4 dirender dari `main` pada 1 Jan 2027 (1080×1920, lolos cek teknis), dikirim di chat inventaris, lalu diunduh user. Puncak suara 070 diturunkan sesudah render (tadinya +0,7 dBFS), gambarnya sama. Nilai angka belum ada. Render ulang 070 harus mengulang penurunan suara itu.

- **Siap render (11, sesudah 061, 062, dan 066 ikut digabung):** yang lebih dulu di `main`: 060, 063, 064, 065, 067, 068, 069, 070. Sudah di `main`; user: "udh gua cek semua itu gua yg suruh ke main". 068 sekarang 48,4 dtk, 15 adegan, LEMAH 1. Enam yang dicoba (060, 063, 064, 065, 067, 068) bisa dirakit dari `main`; 069 dan 070 belum dicoba.
- **061 dan 062:** digabung ke `main` 1 Jan 2027 atas permintaan user, jadi ikut siap render. Keduanya bisa dirakit dari hasil gabungan, 8 gambar contoh per episode utuh.
- **066:** revisi 2 selesai, digabung ke `main` 1 Jan 2027 atas permintaan user (48,3 detik, 17 adegan).

Tabel di bawah ini keadaan sebelum penggabungan (31 Des 2026).

| No | Judul | Durasi | LEMAH | Dibuka | Pratinjau | Cabang | Langkah berikutnya |
|---|---|---:|---:|---|---|---|---|
| 060 | The Last Shells of the Houston | 51,0 dtk | 0 | belum | [buka](https://claude.ai/artifact/RXTrL6aQhzCEfoenLLiFQG) | `claude/060-tahap1-50dtk` | tonton revisinya |
| 061 | Fifteen Minutes in Lombok Strait | 51,3 dtk | 1 | ya | [buka](https://claude.ai/artifact/5Lz3dc3G1o99hiMrEpSjdQ) | `claude/eps-061-krait-50dtk` | putuskan: pasang gerak tiarap yang asli (adegan 9, 12, 14) atau biarkan; tiga gerak masih pengganti |
| 062 | The Open Hatch | 54 dtk | 0 | ya | [buka](https://claude.ai/artifact/7XHqHJ458ZZvPZghrTcdfj) | `claude/sharp-sagan-vlnynf` | putuskan: pasang gerak kapten yang baru (5 adegan) atau biarkan; dua gerak masih pengganti |
| 063 | Pardo's Push | 50 dtk | 0 | ya | [buka](https://claude.ai/artifact/FDq8dEd7Sae6kofCy1365e) | `claude/zealous-ritchie-g0mdx5` | setujui |
| 064 | Two Bombs on the Thrasher | 50 dtk | 0 | ya | [buka](https://claude.ai/artifact/K6u9YgrT7qSqZWWUZqPJnV) | `claude/blissful-clarke-3121gb` | setujui; bentrok dengan `main` di data gerak waktu digabung |
| 065 | Two Bombers, One Landing | 51,2 dtk | 0 | ya | [buka](https://claude.ai/artifact/FRA9zq5koE819rJxqyuaUo) | `claude/eloquent-mccarthy-bukbzu` | setujui videonya dan empat gerak barunya; bentrok dengan `main`, termasuk `lompat_pintu` |
| 066 | Eighteen Against Five Hundred | 48,3 dtk | 1 | ya | [buka](https://claude.ai/artifact/9rUs8H94PfowaHVyHcLs4R) | `claude/magical-mendel-6n2sf0` | digabung ke `main` 1 Jan 2027 |
| 067 | The Torpedo Fired at the President | 51,2 dtk | 0 | ya | [buka](https://claude.ai/artifact/95vc2hfrr9s8ioCYVJWzAb) | `claude/ecstatic-pascal-dsco6y` | setujui |
| 068 | Six Hundred Miles Home | 50,3 dtk | 0 | ya | [buka](https://claude.ai/artifact/VUzxQ7n71g87WHmwUpdQ42) | `claude/intelligent-bell-2m8qoc` | setujui; dengar "You" di 0,4, 31,8, dan 43,3 dtk |
| 069 | The Siege of Jadotville | 51,1 dtk | 0 | ya | [buka](https://claude.ai/artifact/HCTKgRd6KmhU6fYCrWXZBB) | `claude/exciting-goldberg-mvaomm` | setujui |
| 070 | Ten Minutes on the Seven Provinces | 50,9 dtk | 0 | belum (baru versi sebelum revisi) | [buka](https://claude.ai/artifact/2WVx4fwFYUyvSboVQaTmJt) | `claude/charming-darwin-1hrz96` | tonton revisinya; dengar "Surabaya" di 32,4 dtk |

## Pembaruan 30 Des 2026: 054–059 sudah dirender
Atas permintaan user, tujuh MP4 (1080×1920, 30 fps, sekitar −14 LUFS) dirender dan dikirim lewat chat sesi "Inventaris video perang". Tidak di-commit. Dicek: jumlah frame, volume, layar hitam atau macet, dan 20 gambar contoh; kecocokan narator dengan gambar tidak didengar.

| No | Durasi | Ukuran | Tonton dulu sebelum upload |
|---|---:|---:|---|
| 059 | 51,5 dtk | 263 MB | – |
| 058 | 46,7 dtk | 186 MB | empat kata "you" pelan |
| 057 | 43,4 dtk | 149 MB | – |
| 056 | 54,2 dtk | 233 MB | versi revisi 1, belum tercatat pernah ditonton user |
| 055 Bagian 1 | 38,1 dtk | 149 MB | – |
| 055 Bagian 2 | 34,8 dtk | 126 MB | sudut baru adegan 4 belum dijawab user |
| 054 | 62,1 dtk | 246 MB | digabung ke `main` 30 Des 2026 |

Bagian "Siap render" dan "Menunggu user" di bawah adalah catatan sebelum render ini.

## Batas pendataan
- **MP4 039 dan 041–053 pernah dikirim ke chat**, tapi tidak ada di repo. Apakah berkasnya tersimpan di laptop: tidak ketahuan.
- Tidak ada komentar user soal MP4-nya di bagian sesi yang terbaca (26 Des 15:35 sampai 27 Des 09:31 UTC, lalu 27 Des 11:21 sampai 30 Des). Persetujuan di bawah adalah untuk pratinjaunya.
- Percakapan 10–22 Des hanya terbaca sebagian, jadi persetujuan 001–023, 026, dan 027 bisa saja ada tapi tidak ketemu.
- Isi videonya tidak ditonton dan suaranya tidak didengar dalam pendataan ini.
- `EPISODES.md` tertinggal (masih menulis 0 rendered); untuk 039 ke atas pakai `motion/STATUS-NILAI.md`.

"Bukti lemah" = tidak ketemu kalimat setuju dari user untuk versi akhirnya, hanya tindakan (minta dipotong, digabung, dirender) atau catatan asisten.

## Siap upload
MP4 1080×1920, 30 fps, dirender dan dikirim lewat chat 26 Des 2026 (jam UTC). Tidak ada perubahan adegan sesudahnya. Langkah berikutnya sama untuk semua: tonton MP4-nya sekali, lalu upload; kalau berkasnya hilang, render ulang dari `main`.

| No | Judul | Durasi | Status | MP4 dikirim | Persetujuan user | Pratinjau | Catatan |
|---|---|---:|---|---|---|---|---|
| 039 | The Lost Battalion: Shelled by Their Own Side | 70,7 dtk | Siap upload | 15:55 | "udh bagus" | [buka](https://claude.ai/artifact/DB9Apy2rZbB3GDM9QD9vZz) |  |
| 041 | The Tanker That Refused to Sink | 67,9 dtk | Siap upload | sekitar 16:30 | "udh ok ini gausah pasang vincent" | [buka](https://claude.ai/artifact/UcMK8FtQSutdxHGNr1L32L) |  |
| 042 | Old 666: The Bomber That Flew Straight | 76,8 dtk | Siap upload | sebelum 15:35 | "sumpah ini keren banget", "Volume sudah pas" | [buka](https://claude.ai/artifact/WW3gxNantsJxuYiR5bPvbi) | Terkirim dua kali: **pakai kiriman kedua**, volume yang pertama rata. Narator mendahului gambar 0,4 dtk |
| 043 | USS Johnston vs the Biggest Battleship | 50,9 dtk | Siap upload | 18:43 | **Bukti lemah**: minta berhenti di adegan 17, lalu digabung | [buka](https://claude.ai/artifact/8Djk99NtztRKpLf63L8ks6) |  |
| 044 | Audie Murphy on the Burning Tank Destroyer | 59,9 dtk | Siap upload | 19:29 | **Bukti lemah**: minta dipotong sampai adegan 18, lalu digabung | [buka](https://claude.ai/artifact/3VQdYHg3EXhFnJHXfVCpyj) |  |
| 045 | The Ship That Was a Bomb | 66,5 dtk | Siap upload | 20:41 | "udh ok sih", lalu "biar gantung" | [buka](https://claude.ai/artifact/Fxw3HP3RwcKunzGBqYMHrt) | Narator mendahului gambar 0,4 dtk |
| 046 | The Only Underwater Submarine Kill | 68,6 dtk | Siap upload | 19:28 | disetujui (catatan repo 26 Des) | [buka](https://claude.ai/artifact/VQJQipj5TeZjUvkiMyDCaf) |  |
| 047 | One Tank on the Road | 70,6 dtk | Siap upload | 20:41 | **Bukti lemah**: minta selesai di adegan 22, "Gabung 045 dan 047" | [buka](https://claude.ai/artifact/SnRdSdm2DD3U3Y3GXzvZhX) |  |
| 048 | Wake Island: Hold Your Fire | 56,9 dtk | Siap upload | 21:23 | disetujui (catatan repo 26 Des) | [buka](https://claude.ai/artifact/WpkkgSQCCDSoUoW9B4yErJ) |  |
| 049 | The Codebooks of U-559 | 62,7 dtk | Siap upload | 21:23 | **Bukti lemah**: minta selesai di adegan 20, lalu digabung | [buka](https://claude.ai/artifact/XpXuBA25XUPqZJmWe5ms3R) |  |
| 050 | The Torpedo That Came Back | 54,5 dtk | Siap upload | 22:01 | **Bukti lemah**: minta berhenti di adegan 14, lalu digabung | [buka](https://claude.ai/artifact/Ee3uU7m7XJH6MyRz2wqhr9) |  |
| 051 | Bomb the Prison | 52,7 dtk | Siap upload | 22:01 | "sampai adegan 14 aja cukup biarin gantung" | [buka](https://claude.ai/artifact/QNSfuzZiC6785FcNV6LsTc) |  |
| 052 | He Ran Out of Bullets | 75,2 dtk | Siap upload | 22:49 | "udh cukup sih" | [buka](https://claude.ai/artifact/Qt2vJyv28wtNSCcpxQc3Fd) | Narator mendahului gambar 0,4 dtk |
| 053 | One Hour of Fuel | 67,0 dtk | Siap upload | 22:49 | **Bukti lemah**: minta dipotong sampai adegan 21, lalu digabung | [buka](https://claude.ai/artifact/CJqTj3EPwjLiH1scnu23vx) |  |

Bukti kiriman: hasil alat kirim berkas di sesi "Lanjut Opa Jenderal motion-format", dan untuk 042 pernyataan sesi itu. Catatan repo: commit `e470575a`. Narator 042, 045, 052 dibiarkan atas pilihan user ("Biarkan saja").

## Siap render
Sudah di `main` lengkap dengan suara, tidak ada kesalahan wajib di gerbang cek, MP4 belum ada. Langkah berikutnya: render.

| No | Judul | Durasi | Status | Bukti | Pratinjau | Perlu diingat |
|---|---|---:|---|---|---|---|
| 059 | Thirty Minutes at Cabanatuan | 51,5 dtk | Siap render | `53725ea`; user 30 Des: "udh ok sih masuk ke main aja" | [buka](https://claude.ai/artifact/9MZGrNb6vBJy5A2uMrovEr) |  |
| 058 | Three Boats at Arafura | 46,8 dtk | Siap render | `64790a32`; user minta sampai adegan 15, membuka pratinjaunya, lalu "ya gabungin 058 ke main" (30 Des) | [buka](https://claude.ai/artifact/Kn1JakJo5D49q3jh483GYn) | Empat kata "you" pelan (detik 1,9 · 7,0 · 9,6 · 10,3); orang kecil di adegan 3, 4, 12 |
| 057 | Stealing a Bomber | 43,4 dtk | Siap render | `1c2d0a0`; user: "ini sampai adegan 14 aja lalu simpen di main", lalu "okk merge ke main dong" sesudah pratinjaunya jadi (30 Des) | [buka](https://claude.ai/artifact/PcnGnHdmHknnRSDBxkfxXd) | Penutup adegan 14 dibuat baru; tidak ada komentar khusus soal itu |
| 056 | The Ship That Became an Island | 54,2 dtk | Siap render | `8087e70`; **bukti lemah**: user "merge ke main" (29 Des), tapi pratinjau revisi 1 tidak tercatat pernah dibuka | [buka](https://claude.ai/artifact/1aZs8EXduG2Z2R7VBeXA25) | Tonton revisi 1 dulu; yang pernah dibuka itu versi sebelum revisi |

## Menunggu user

| No | Judul | Durasi | Status | Bukti | Pratinjau | Langkah berikutnya |
|---|---|---:|---|---|---|---|
| 055 | Ninety Minutes of Fire | 38,1 + 34,8 dtk | Menunggu user | `af34b4b3`, sudah di `main` sebagai dua video ("merge ke main yg dipisah jadi 2 dongg", 29 Des). Sudut baru adegan 4 di Bagian 2 belum dijawab cocok atau tidak | [Bagian 1](https://claude.ai/artifact/FCzKs73MswBK4SYuVxEG8t) · [Bagian 2](https://claude.ai/artifact/ErxZX5wsj5MLUim7YB7CoV) | Jawab soal sudut itu, lalu render dua berkas. Bagian 1 berhenti 0,5 dtk sesudah kata terakhir; Bagian 2 mulai tanpa pengantar |
| 054 | How Many Can You Fit? | 62,1 dtk | Menunggu user | User: "Tutup versi ini" (29 Des). Masih di cabang `claude/eps-054-lightoller-dunkirk`, belum di `main`. Nilai juri 8,2, di bawah target 9 | [buka](https://claude.ai/artifact/2PEkz4RR3wSd2HVpfLrUcq) | Putuskan digabung dan dirender, atau dibiarkan |

### 001–014 dan 016–023: diarsipkan user 30 Des 2026

Tidak dirender dan tidak diunggah. Isi di bawah ini catatan keadaan sebelum diarsipkan.

Semua bersuara (Tigor) dan sudah di `main` dalam dua versi. Yang dipakai di sini versi motion, karena user memilih pindah ke gaya itu untuk 001–023. MP4 tidak ketemu, baik versi lama maupun motion.

Tiga hal yang membuatnya belum masuk "siap render":
- Kalimat setuju dari user untuk versi akhir tidak ketemu (**semua bukti lemah**).
- Semuanya masih memakai tokoh berkaki garis (`TOKOH_V2` belum dinyalakan), yang sudah dikeluhkan user terlihat seperti kerangka.
- Selain 007, isi repo berubah sesudah pratinjau penuhnya dibuat, jadi tautannya bisa berbeda dari versi terakhir.

Langkah berikutnya sama untuk semua: user memutuskan dirender apa adanya, atau diganti dulu tokohnya.

| No | Judul | Durasi (kira-kira) | Status | Bukti khusus | Pratinjau |
|---|---|---:|---|---|---|
| 001 | Czech Hedgehog: senjata anti-tank yang nggak dipaku ke tanah | 68,5 dtk | Menunggu user | `2b9d2db1`; catatan repo: pratinjau disetujui (Des) | [buka](https://claude.ai/artifact/XGXmZSypg2eMx64rAeCZD1) |
| 002 | Ghost Army: tank karet yang menipu musuh | 71,4 dtk | Menunggu user | `2b9d2db1`; catatan repo: pratinjau disetujui (Des) | [buka](https://claude.ai/artifact/2LcZF9hcHEMHmYTndCaVsn) |
| 003 | Great Panjandrum: roda roket yang lepas kendali | 71,1 dtk | Menunggu user | catatan repo: aset dan papan cerita disetujui, animasi akhir belum | [buka](https://claude.ai/artifact/PXPoCmBypqQBaL9D8jAbsD) |
| 004 | Ghost Tape No. 10: Tentara yang Menyerang Pakai Suara Hantu | 61,8 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/KmRu2rqtgaUfpPbN9oWHUK) |
| 005 | Project Azorian: Kapal Tambang Palsu Pencuri Kapal Selam | 76,0 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/EycWxzpmfAHqg4bgjtrwJ3) |
| 006 | Emu War: Australia Perang Lawan Burung dan Kalah | 66,5 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/Ah7kzZAQWxK3dTaCSZU47m) |
| 007 | Pulau Run: Ditukar dengan Manhattan | 70,8 dtk | Menunggu user | catatan repo: "kualitas acuan"; perbaikan SFX yang dijanjikan tidak dicek | [buka](https://claude.ai/artifact/5PDCiQcgroR6CMtUxP7VWd) |
| 008 | Kryptos: Kode CIA yang Jawabannya Ketemu di Arsip | 72,9 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/7zcpPejkrswcKcCVnYw4Mm) |
| 009 | F-117: Pesawat Siluman Kotak-Kotak | 69,4 dtk | Menunggu user | satu revisi user sudah diterapkan | [buka](https://claude.ai/artifact/LQBztAmGzxkYpTvjhCDdWD) |
| 010 | Bom Kelelawar: Pangkalan Sendiri yang Terbakar | 69,6 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/1PmLD3q15aor6XhRsTAhJK) |
| 011 | U-2: Pesawat Mata-Mata yang Dikira UFO | 74,4 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/5XKY4hDYs9HnDnvdyeQfE2) |
| 012 | Operation Northwoods: Rencana Serangan Palsu 1962 | 68,9 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/RsrGDDvt5sKLbiPgt1tNJ5) |
| 013 | Monopoly: Peta Kabur untuk Tawanan Perang | 63,4 dtk | Menunggu user | keluhan user soal tulisan tercatat sudah dibetulkan | [buka](https://claude.ai/artifact/L8TrTU6pqcmYH85vFog7Kz) |
| 014 | Project Pigeon: Rudal yang Dikemudikan Merpati | 70,3 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/FJ8cfLe9zjYNA1N76yBat1) |
| 016 | Chicken Tax: Perang Ayam yang Bikin Pikap Mahal | 74,7 dtk | Menunggu user | satu revisi user sudah diterapkan | [buka](https://claude.ai/artifact/3xy8GGNwwUwyiRe7mPuyTy) |
| 017 | SR-71 Blackbird: Pesawat yang Sengaja Bocor | 74,0 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/QmJ7MQAipRSqFRBsJxGBHJ) |
| 018 | Project Habakkuk: Kapal Induk dari Es | 74,7 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/Jmra9ZgLTe7qx62WUnGXTX) |
| 019 | The Thing: Hadiah Lambang Kayu yang Menyadap Dubes Amerika | 73,7 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/LYPQYjnmFG3uaJWXEZfcXi) |
| 020 | Dazzle Camouflage: Kapal Perang Belang-Belang | 64,4 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/2czdgwp3F18WertMZaYrdi) |
| 021 | Ekranoplan: Monster Laut Kaspia | 76,7 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/RgfNHLpsoVTAk85xUTqphT) |
| 022 | Operation Gold: Terowongan Sadap yang Sudah Ketahuan dari Awal | 81,0 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/VrHpRfUphE5T8Tahfv39HQ) |
| 023 | Project Stargate: Mata-Mata Paranormal Amerika | 75,2 dtk | Menunggu user | tidak ada catatan persetujuan | [buka](https://claude.ai/artifact/7ch6g33CyYb5uwAFsYvma3) |

## Belum selesai

024–028 dan 030–038 di tabel ini sudah **diarsipkan** user 30 Des 2026; yang masih berjalan hanya 060–062.

`voice.mp3` 024–038 semuanya hening (−91 dB), jadi durasinya masih perkiraan. Langkah berikutnya: putuskan masih mau dilanjutkan atau tidak, dengan suara siapa.

| No | Judul | Durasi | Status | Bukti | Pratinjau |
|---|---|---:|---|---|---|
| 024 | Battle of Los Angeles: Perang Lawan Musuh yang Tidak Ada | ±77 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 025 | Cod Wars: Islandia Menang Lawan Angkatan Laut Inggris | ±76 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 026 | Serangan Umum 1 Maret 1949: Enam Jam yang Membungkam Belanda | ±80 dtk | Belum selesai | versi motion ada; user mengeluh tokohnya "masih pakai kerangka2", lalu dibetulkan; persetujuan akhir tidak ketemu | [buka](https://claude.ai/artifact/RwCsHPgfdNHm7Bt46z4X41) |
| 027 | Schwerer Gustav: Meriam Raksasa yang Cuma Menembak Puluhan Kali | ±78 dtk | Belum selesai | versi motion masih draf (`0879b3c2`) | [buka](https://claude.ai/artifact/3EomQYXn2YCDQdCxDxinEk) |
| 028 | Turtle 1775: Kapal Selam Pertama yang Digerakkan Engkol | ±83 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 030 | Operation Paperclip: Roket ke Bulan dari Ilmuwan Musuh | ±78 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 031 | Agen Garbo: Mata-mata yang Dapat Medali dari Dua Pihak | ±78 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 032 | Lowongan Pemecah Sandi Lewat TTS Koran | ±76 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 033 | Kapal Vasa: Termegah, Tenggelam Sebelum Keluar Pelabuhan | ±76 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 034 | 12 Kapal Selam Whiskey: Saat Indonesia Jadi Raja Bawah Laut | ±72 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 035 | Perang Zanzibar: 38 Menit, Tagihannya Datang Belakangan | ±74 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 036 | Pesawat Colditz: Kabur Lewat Atap Penjara | ±80 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 037 | Operasi Woyla: Tiga Menit di Bangkok | ±80 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 038 | Dead Hand: Sistem Kiamat yang Dirahasiakan | ±80 dtk | Belum selesai | hanya versi lama; versi motion belum dibuat | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) |
| 060 | Selat Sunda | ±71 dtk | Belum selesai | baru naskah, menunggu dibaca user (`docs/NASKAH-060-062.md` di `claude/cool-newton-efx07v`) | – |
| 061 | Kapal nelayan Krait | ±68 dtk | Belum selesai | baru naskah, menunggu dibaca user (`docs/NASKAH-060-062.md` di `claude/cool-newton-efx07v`) | – |
| 062 | Kapal selam Growler | ±75 dtk | Belum selesai | baru naskah, menunggu dibaca user (`docs/NASKAH-060-062.md` di `claude/cool-newton-efx07v`) | – |

## 015, 029, 040: diarsipkan user 30 Des 2026

| No | Judul | Durasi | Status | Bukti | Pratinjau | Langkah berikutnya |
|---|---|---:|---|---|---|---|
| 015 | Wojtek: Beruang yang Jadi Tentara | 76,6 dtk | Ditahan | `meta.json`: ditahan user 5 Des, "kualitas kurang bagus"; versi motion dilewati | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) | Jangan diunggah sampai diperbaiki |
| 029 | Football War: Perang Seratus Jam Gara-gara Bola? | ±78 dtk | Ditahan | `meta.json`: ditahan user 5 Des, "kualitas kurang bagus"; suaranya juga belum ada | [kumpulan 001–038](https://claude.ai/artifact/NhFJ8nLrvKdcsmeuxRE7Ur) | Jangan diunggah sampai diperbaiki |
| 040 | Hürtgen | – | Disimpan | Keputusan user 26 Des: "trus yg 040 gausah di produksi" | – | Tidak ada |
