# 201: lanjutan (versi gabungan selesai 2 Jan 2027, menunggu user menilai pratinjau)

Branch `claude/confident-brahmagupta-rjra4f`. Naskah: `docs/segmen-baru/ROBSON-01.md` (teksnya tidak diubah).
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 201-robson-left-for-dead`, `python3 motion/tools/ep-urai.py 201-robson-left-for-dead`.

## Sudah jadi
- Suara ElevenLabs (izin user khusus segmen ini): narator Vincent, Robson Harry, Cole Liam, sersan George. 75,6 detik dengan jeda, 199 kata; `episodes/201-robson-left-for-dead/meta.json` (`blok`). Jangan dibuat ulang tanpa izin.
- **Revisi 1** (permintaan user): kamera keluar dari tank di 16 bidikan (`LUR` di scene). Jet, rudal, dan hantamannya kelihatan; Cole dan sersan di tempat aslinya; gerak lambat di rudal, ledakan, kabin, dan Cole membidik (`WL`, `JW`).
- **Revisi 2** (permintaan user): kabin dan awaknya kacau sesudah kena rudal, kit `rusak` (belum dinilai): jelaga, sobekan dinding membara, kabel putus, panel copot, serpihan, debu rontok (`GTR`), muka kotor, baju sobek. Sebelum `BUM` kabin dan orangnya tetap bersih. Semuanya di grup `RUS` dan `kabinRusak()`.
- **Versi gabungan** (permintaan user): `scene.ed` sekarang yang ini. Sampai Cole memanggul peluncur sama dengan Revisi 2; sejak kendali macet kamera di dalam terus (layar penuh muka Cole, muka Robson, tangan ke radio), keluar sekali saja di 'bidik'. Pembukanya (2,2–6,0) layar glitch dari versi lama, karena user suka: **jangan diganti kamera luar lagi.** Pratinjau: https://claude.ai/artifact/Xjjy8BsdpwGFzoR3p6mkUs (privat). Revisi 2 yang keluar terus: commit `787b57a2`, pratinjau https://claude.ai/artifact/C38ydiLwdphKAxDaFZtR4v.
- Tiga jeda hening disisipkan ke `voice.mp3` (2,6 dtk sesudah "ago", 1,1 sesudah "alive?", 1,5 sesudah "now."); suaranya tidak dibuat ulang. **Jangan disisipkan lagi.** `sfx.py` sekarang menghitung detiknya dari `kata.js`, bukan angka mati.
- Video 79 detik, 14 adegan. Badan semua 1,76 m = 100% (sersan 1,80). Ruang 16/16 MUAT.
- **Badai** (permintaan user, kit `cuaca` yang belum dinilai, khusus episode ini): hujan dan petir di layar, air masuk lewat celah atap, genangan mengepung radio. Petir satu jadwal: `PETIR` di scene, detik yang sama di `sfx.py`.
- Gerak kelompok 16 menggantikan semua gerak sementara Tahap 1: guncang bahu, pingsan, tarik kaki, raih lantai, kendali macet, runduk kaget, angkat dan bidik peluncur, raut `bidik`. Tidak ada lagi gerak yang kurang.
- Efek suara lengkap (`sfx.py`): narator di atas efek median 13,1 dB.
- Gerbang: GAGAL 0. Daftar LEMAH ada di `motion/STATUS-NILAI.md` baris 201.

## Varian untuk dibandingkan (permintaan user, 2 Jan 2027)
`varian-dalam/` = versi lama (Tahap 2, 75 detik, kamera di dalam tank, jalan hanya lewat layar) ditambah kabin hancur dan awak kotor dari Revisi 2. Gerbang: GAGAL 0, LEMAH 4 (KAKU di 1 dan 3, adegan 10 mirip sebelumnya, adegan 14 cuma kamera yang gerak). Pratinjau: https://claude.ai/artifact/Xsbba62J6cdxfy7AV7x9f8 (privat).
Kalau user memilih ini: salin isi `varian-dalam/` ke folder episode, lalu ambil suara tanpa jeda dari commit `d602c40f` (`episodes/201-robson-left-for-dead/`, tiga berkas: `voice.mp3`, `words.json`, `meta.json`), lalu `siapkan.sh` dan `suara.sh`.

## Belum
- User memilih versi: gabungan (utama), Revisi 2 (commit `787b57a2`), atau `varian-dalam/`.
- Penilaian user. Revisi hanya kalau diminta.
- MP4 belum dirender (hanya kalau diminta).
- Part 2 belum ada naskahnya.
