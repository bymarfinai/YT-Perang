# 053 — papan versi Claude (dibuat dari nol, 26 Des 2026)

Rencana per adegan, kamera, dan pegangan tangan: `rencana.md`. Nilai: gerbang 1 = 9,1 (dinilai ulang 9,0 sesudah kolom sudut dan tangan ditambah), gerbang 3 = 9,7 (belum lulus, adegan 2 dianggap rusak) lalu **9,6 LULUS** sesudah adegan 2, 7, dan 20 dibetulkan. Rinciannya di `skor.json`.

- Benda pengikat: pesawat kecil berisi tujuh orang dan secarik surat. Gambar pertama (satu keluarga berdesakan) dibalas gambar terakhir (pesawat yang sama sendirian di geladak kosong).
- Gerak lambat satu kali: 56,1–58,3 dtk, pesawat memantul lalu melayang (paling lambat 17%).
- Suara: 201 bunyi (`sfx.py`), narator di atas efek median 13,1 dB, 17 dari 203 kata masih kalah oleh efek (042: 14,2 dB, 11 kata).

## Temuan alat yang dibiarkan, dengan alasannya
- NEMBUS 0, titik rusak 0.
- KAKU: anak di awal hook (ketakutan, diam 2 detik), dua hakim di sidang (memang duduk menatap).
- MELAYANG: anak di pangkuan dan di bangku (telapak di atas benda lain yang tidak dikenali alat), awak bersorak yang melompat, penarik kabel.
- SELIP: awak tiarap menghindar waktu gerak lambat, bukan melangkah.
- MUNCUL, HILANG, MELONCAT di `cek-gerak`: terjadi di pergantian bidikan dalam satu adegan, bukan di tengah bidikan.
- Tanpa orang atau sendirian (sengaja): 2, 5, 8, 10, 16 dari benda atau luar kapal; 6 operator radio di balik kaca jarum; 11 nakhoda sendirian memutuskan.

## Jebakan yang ketemu di sini
- Warna per titik aset bisa keluar dari 0–1 di tepi segitiga, pantulan logamnya jadi minus = kotak hitam di perangkat penonton. Dijepit lewat `THREE.ShaderChunk.color_fragment` di `scene.ed`; sebaiknya dipindah ke kit.
- `localToWorld` benda yang baru dipindah: panggil `updateMatrixWorld(true)` dulu, kalau tidak tangan memegang posisi lama.
- Memegang kertas: jepit di tepi samping, bukan di tengah, supaya lengan bawah tidak lewat kertasnya.
