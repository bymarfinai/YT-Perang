# 059: keadaan sesudah Tahap 1 (29 Des 2026)

Branch `claude/eps-059-dua-tahap`. **Berhenti di titik potong memori, menunggu user melihat lembar potret.** Container baru: PANDUAN §1, `motion/tools/siapkan.sh 059-cabanatuan`, `python3 motion/tools/ep-urai.py 059-cabanatuan`.

## Sudah
- 15 adegan tertulis semua di `scene.ed`, dipotret awal dan akhirnya (30 potret).
- Tempat sempit diukur: 8 dari 8 muat, ukuran badan tetap 100% (tinggi 1,76).
- Betulkan: 2 putaran, jatahnya habis.

## BELUM LULUS: NEMBUS 4 (harus 0)
Semua di adegan 15 (gerbang), lengan atau dada pasangan yang memang saling menempel. Alat menyebutnya "cuma menyerempet tipis"; yang pertama bertanda besar di layar:
- papah: `RG[0]`+`TW[0]` (46,2–50,8) dan `RG[6]`+`TW[6]` (47,0–51,2)
- bopong: `RG[3]`+`TW[4]` (46,0–48,0) dan `RG[9]`+`TW[10]` (46,2–47,6)

Sudah digeser 5,5 cm (papah) dan 6 cm (bopong), bobotnya turun sekitar sepertiga sampai separuh. Betulkan pertama di Tahap 2, sebelum menambah detail.

## Belum (Tahap 2)
- Detail tiap adegan, suara (`sfx.py`), gerbang penuh, pratinjau.
- Lihat gambar dekat tangan (`cek-tembus --tangan 48`): belum dijalankan.
- Yang kelihatan lemah di potret: 3 ladang (dari atas, orang merayap terbaca seperti berdiri dan agak berkabut); 8 matahari (akhirnya gelap, separuh layar atap menara); 9 pesawat (frame terakhir gelap, asapnya hampir tidak kelihatan); 11 dongak (tanahnya sepi); 12 gelap (awalnya terlalu putih); 13 tembak (asap menutup sisi kiri); 2 kawat (kain belakang topi penjaga bercelah dari dekat, tawanan belum terasa ratusan, tiga pasang geraknya kembar).
- 16 catatan KAKU dan SELIP pilot 52 m/dtk: yang pilot itu gerak pesawatnya, bukan kaki.

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Adegan |
|---|---|---|
| tiarap mengintip diam | `merayap` diperlambat | 1, 3 |
| merayap sambil membawa senapan | `merayap` tangan kosong | 3, 7, 8, 11 |
| tiarap membidik dan menembak | `merunduk-bidik`, `kuda-kuda-tembak` | 12, 13 |
| mencoba berdiri lalu jatuh duduk | `duduk_kursi` dimundurkan lalu dimajukan | 6 |
| mendorong orang keluar | memapah, menuntun, bopong | 15 |
