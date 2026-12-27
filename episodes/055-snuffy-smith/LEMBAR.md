# 055 · "Snuffy" Smith: UJI 30 DETIK PERTAMA

Permintaan user (27 Des 2026): coba 30 detik pertama dulu dengan panduan baru, lihat hasilnya jadi atau tidak. Aturannya di `motion/PANDUAN.md`.

## Batas uji ini
- **Panjang: sudah diputuskan**, tidak perlu ditanyakan. Hanya sampai "Then the bullets start going off." (kata terakhir di 30,5 detik), ditambah 3–3,5 detik gambar. Total sekitar 34 detik, **sekitar 8–9 adegan**, bukan 14–19.
- Semua langkah PANDUAN §3 tetap dijalankan, termasuk suara, gerbang, dan juri. Batas putarannya juga sama.
- **Gerak lambat tidak ada di potongan ini** (letaknya sesudah "So he picks up the boxes,"). Pesan `GERAK LAMBAT: TIDAK ADA` dari alat cek boleh diabaikan.
- Gambar terakhirnya bahaya yang sedang memuncak (peluru mulai meletus di dekat Smith dan yang terluka), bukan penutup cerita.
- Juri otomatis membandingkannya dengan bagian awal 039 dan 041 yang sama panjang (`"potongan"` di `meta.json`).
- **Mulai dari nol.** Jangan membuka atau menyalin adegan dari branch 055 yang lama (`claude/eps-055-snuffy-smith`, `claude/eps-055-alur-baru`, `claude/eps-055-uji-30dtk`). Yang terakhir sudah jadi (dibuat sebelum alur dua tahap) dan dipakai user sebagai pembanding hasil dan ongkos. Pelajarannya sudah ada di `motion/POLA-9.md` (ditulis "055 lama").
- Bangun supaya bisa disambung: kalau user suka, sisanya diteruskan dari sini.

| Bahan | Letak |
|---|---|
| Suara narator dan waktu per kata (sudah dipotong) | `voice.mp3`, `words.json`, `narasi.txt` di folder ini |
| Versi penuh, 69 detik, belum dipakai | `voice-penuh.mp3`, `words-penuh.json`, `narasi-penuh.txt` |
| Aset (disetujui user) dan titik duduk, berdiri, api, kotak | `qa/eps055/ASET-055.md`, `lembar.jpg` |
| Fakta dan sumber | `docs/NASKAH-053-059.md` bagian 055 |

## Catatan khusus
- Jam di potongan ini: api yang makin dekat ke kotak peluru. Api di lorong harus terasa mengecil dan membesar sesuai ceritanya.
- Api pada aset kotak peluru kaku: tutup dengan api dan asap dari kit efek.
- Tiga orang yang melompat: cukup parasut menjauh.
- Luka tidak digambar terbuka: yang kelihatan perban dan tangan yang membalut.
- Muka Smith boleh tampil.

## Naskah dan papan awal
Jenis gambar di tabel ini cuma bahan; pilih ulang menurut PANDUAN §5.

| Detik | Naskah | Gambar | Siapa sedang apa | Suara |
|---|---|---|---|---|
| 0–5 | Your bomber's on fire, three of your crew just jumped, and it's your first mission. | lorong pesawat penuh asap, pintu terbuka, langit di luar | satu orang berdiri sendiri melihat parasut menjauh | api, angin menderu |
| 5–11 | You could jump too. But there's a wounded man back here, and the fire's right next to the ammunition. | kotak peluru di samping api | Smith melihat ke temannya, lalu ke pintu | kayu terbakar |
| 11–21 | It's May nineteen forty three, off the coast of France. Maynard Smith climbs out of the turret under the plane, and the whole middle of it is burning. | dari luar: pengebom berasap di atas laut, menara bulat di perutnya | penembak lain menembak dari ekor | empat mesin, meriam |
| 21–28 | He empties one extinguisher. Then another. He stops to patch up the wounded man, and he goes back to the fire. | semprotan putih habis, tangan membalut lengan | Smith bolak-balik, yang terluka memegang perban | desis habis, langkah |
| 29–34 | Then the bullets start going off. | kotak peluru meletus | Smith dan yang terluka di dekatnya | letupan peluru |
