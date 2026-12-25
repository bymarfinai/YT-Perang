# QA kit-alut-besar-5 dan -6: pesawat besar buatan China

Disusun 24 Des 2026. 14 pesawat (12 baris daftar + 2 tambahan: SH-5 dan Y-15) + 1 interior. Kompilasi ketat lolos, tiap aset dilihat di potret besar, cek awak: 14 benda, 0 kepala menembus. **Belum dilihat user.**

Ukuran L × P × T (meter). "sumber" = dicek ke tautan di bawah; "ingatan" = tidak dicek; "perkiraan" = tidak ada angka resmi.

| Kunci | Acuan | Acuan ukuran | Selisih | KB | Catatan |
|---|---|---|---|---|---|
| angkut-empat-baling-81 | Y-8 | 38×34,02×11,16 (ingatan) | ≤1% | 258 | hidung kaca panjang, menara ekor, rampa |
| angkut-empat-baling-12 | Y-9 | 38×36,07×11,3 (sumber) | 0 | 237 | rampa |
| radar-terbang-balok-06 | KJ-200 | 38×34,0×11,3 (sumber) | 1% | 218 | balok antena bertumpu tiang |
| patroli-laut-baling-15 | KQ-200 | 38×40,7×11,3 (panjang dengan sengat perkiraan) | 0 | 246 | ruang torpedo `boml`/`bomr` |
| pengacau-terbang-23 | Y-9LG | 38×36,07×11,3 (badan Y-9) | 0 | 229 | bentuk balok dan panel dari foto |
| angkut-dua-baling-92 | Y-7H | 29,2×23,98×8,58 (ingatan) | 0 | 238 | rampa, roda di nasel mesin |
| radar-terbang-dek-20 | KJ-600 | 25,0×18,14×5,72 (sumber) | 1% | 202 | piringan `radar` berputar; lipatan sayap hanya garis |
| radar-terbang-piringan-04 | KJ-2000 | 50,5×46,59×14,76 (sumber) | 0 | 248 | piringan TETAP, segitiga antena terlihat |
| radar-terbang-gemuk-24 | KJ-3000 | 45×47×15 (perkiraan, badan Y-20B) | 0 | 247 | ukuran piringan perkiraan foto |
| tanker-jet-gemuk-22 | YY-20 | 45×47×15 (ingatan) | 0 | 259 | tiga selang: `selangl`, `selangr`, `selangb` |
| pengebom-rudal-balistik-19 | H-6N | 33×36,2×10,36 (ingatan, panjang dengan belalai) | 0 | 219 | rudal 11,6 m perkiraan; `r_rudal` sekarang turun 0,5 m saja (dibatasi 25 Des 2026) |
| amfibi-penyelamat-17 | AG600 | 38,8×36,9×12,1 (sumber) | 0 | 260 | kabin berongga, jendela sungguhan, `buka: bukaa` |
| perahu-terbang-patroli-86 | SH-5 (tambahan) | 36×38,9×9,8 (sumber) | 0 | 258 | menara senapan berputar, ruang torpedo |
| angkut-empat-baling-ekor-t-25 | Y-15 / Y-30 (tambahan) | 42×39,5×13 (perkiraan foto) | 1% | 247 | belum ada angka resmi |

## Interior: `amfibi-penyelamat-17-dalam` (170 KB)
- Isi dari depan: tangga kokpit, dua konsol pencari, bangku berhadapan 20 korban, tandu susun dan lemari medis, pintu tolong dengan derek, kapsul rakit, pompa air pemadam.
- Titik di DATA benda luar: 22 duduk (di luar 2 pilot), 4 berdiri, 4 kamera. Sudah dipotret berisi orang.
- Tata letak karangan yang masuk akal, bukan salinan denah asli. Kokpitnya kokpit dasar.

## Sumber
- Y-9: wikipedia Shaanxi Y-9, mitchellaerospacepower.org/?p=14810 · KQ-200: mitchellaerospacepower.org/weapons/kq-200 · KJ-200: mitchellaerospacepower.org/?p=14816, globalmilitary.net
- KJ-2000: wikipedia KJ-2000 (piringan tetap 14 m, tiga antena segitiga) · KJ-600: wikipedia Xian KJ-600, globalsecurity.org · AG600: wikipedia AVIC AG600, flightglobal.com
- KJ-3000: theaviationist.com 29 Mei 2025, janes.com, scmp.com · Y-9LG: janes.com, twz.com, navalnews.com Sep 2024 · H-6N: navalnews.com Nov 2020, theaviationist.com 6 Apr 2025
- SH-5: wikipedia Harbin SH-5 · Y-15: twz.com, armyrecognition.com, ainonline.com (terbang perdana 16 Des 2025)

## Catatan teknis
- Sekat belakang kokpit bawaan `kokpit()` berupa kotak lurus; sudut atasnya bisa menembus badan yang mengecil. Di kit ini dipotong lewat fungsi `kok()`. **Cacat yang sama terlihat di aset lama `radar-terbang-piringan-15`** (segitiga kecil di belakang jendela kokpit). **Sudah dibetulkan 25 Des 2026:** `kokpit()` di `kit-alut-besar.mjs` sekarang memotong sekat mengikuti badan, dan 45 pesawat besar lama dibangun ulang.
