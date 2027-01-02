# 201: lanjutan (Revisi 2 selesai 2 Jan 2027, menunggu user menilai pratinjau)

Branch `claude/confident-brahmagupta-rjra4f`. Naskah: `docs/segmen-baru/ROBSON-01.md` (teksnya tidak diubah).
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 201-robson-left-for-dead`, `python3 motion/tools/ep-urai.py 201-robson-left-for-dead`.

## Sudah jadi
- Suara ElevenLabs (izin user khusus segmen ini): narator Vincent, Robson Harry, Cole Liam, sersan George. 75,6 detik dengan jeda, 199 kata; `episodes/201-robson-left-for-dead/meta.json` (`blok`). Jangan dibuat ulang tanpa izin.
- **Revisi 1** (permintaan user): kamera keluar dari tank di 16 bidikan (`LUR` di scene). Jet, rudal, dan hantamannya kelihatan; Cole dan sersan di tempat aslinya; gerak lambat di rudal, ledakan, kabin, dan Cole membidik (`WL`, `JW`).
- **Revisi 2** (permintaan user): kabin dan awaknya kacau sesudah kena rudal, kit `rusak` (belum dinilai): jelaga, sobekan dinding membara, kabel putus, panel copot, serpihan, debu rontok (`GTR`), muka kotor, baju sobek. Sebelum `BUM` kabin dan orangnya tetap bersih. Semuanya di grup `RUS` dan `kabinRusak()`.
- Tiga jeda hening disisipkan ke `voice.mp3` (2,6 dtk sesudah "ago", 1,1 sesudah "alive?", 1,5 sesudah "now."); suaranya tidak dibuat ulang. **Jangan disisipkan lagi.** `sfx.py` sekarang menghitung detiknya dari `kata.js`, bukan angka mati.
- Video 79 detik, 14 adegan. Badan semua 1,76 m = 100% (sersan 1,80). Ruang 16/16 MUAT.
- **Badai** (permintaan user, kit `cuaca` yang belum dinilai, khusus episode ini): hujan dan petir di layar, air masuk lewat celah atap, genangan mengepung radio. Petir satu jadwal: `PETIR` di scene, detik yang sama di `sfx.py`.
- Gerak kelompok 16 menggantikan semua gerak sementara Tahap 1: guncang bahu, pingsan, tarik kaki, raih lantai, kendali macet, runduk kaget, angkat dan bidik peluncur, raut `bidik`. Tidak ada lagi gerak yang kurang.
- Efek suara lengkap (`sfx.py`): narator di atas efek median 13,1 dB.
- Gerbang: GAGAL 0. Daftar LEMAH ada di `motion/STATUS-NILAI.md` baris 201.

## Belum
- Penilaian user. Revisi hanya kalau diminta.
- MP4 belum dirender (hanya kalau diminta).
- Part 2 belum ada naskahnya.
