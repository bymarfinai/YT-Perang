# Tank dan kendaraan rantai (136 aset luar + 5 interior)

Generator: `tools/forma/kit-alut-tank.mjs` (PD I, antarperang, PD II), `-2` (PD II lanjutan), `-3` (Perang Dingin), `-4` (modern), `-5` (pengangkut, tempur infanteri, teknik), `-6` (interior), pustaka bersama `kit-alut-tank-alat.mjs`.
Disetujui user sebagai stok 25 Des 2026.

- L = lebar, P = panjang dengan laras, T = tinggi **tanpa** antena, senapan atap, stasiun senjata, dan teropong putar. Banyak T acuan justru menghitungnya; itu sebab selisih T yang besar (lihat Catatan).
- Rantai: `kaki()` milik kit ini memakai lintasan bersama dan nama simpul yang sama dengan `rantai()`, jadi berjalan di medan. Satu benda hanya punya satu pasang rantai hidup; rantai gandengan `kendaraan-salju-gandeng-80` diam.
- Awak: `awak.sh kit-alut-tank` = 0 dari 128 benda berawak dengan kepala menembus (24 Des 2026, InstancedMesh ikut dihitung). Alat itu hanya mengukur kepala; badan dan kaki tidak diukur.
- **Sumur sopir** (ditandai SS): palka di bawah laras tidak bisa dipakai menjulurkan kepala, jadi sopir duduk utuh di bawah palka tertutup. Tank rendah dibantu bibir palka sampai 6 cm dan cekungan pelat dasar di bawah jok. Pada yang paling rendah telapak kaki bisa sedikit melewati pelat dasar (tidak terlihat dari luar); untuk potongan melintang pakai gaya `selonjor`.
- Dilewati: T-34/76 (sudah ada: `tank-miring-43`), Mark IV (sudah ada di stok lama).
- Purwarupa (AbramsX, KF51, Tipe baru, M10 Booker, dan sejenisnya): ukuran dari foto dan angka umum, perkiraan.

## Interior

| Kunci | Isi | Part bergerak khusus | Catatan |
|---|---|---|---|
| `tank-pipih-gurun-20-dalam` | 4 awak, rak peluru buntut menara, turbin | `pintuamol`, `pintuamor` geser | sopir setengah rebah aslinya, di sini duduk |
| `tank-bundar-73-dalam` | 3 awak, pengisi otomatis 22 slot, V12 melintang | `karusel` berputar, `angkat` naik 0,95 m | lantai penutup piringan sengaja separuh supaya piringan terlihat |
| `tank-sedang-miring-43-dalam` | 5 awak, rak peluru sponson, V12, radiator + kipas | — | |
| `pengangkut-kotak-64-dalam` | sopir, komandan, 6 prajurit berhadapan, mesin di balik sekat | `rampa` | aslinya 11 prajurit; tokoh berkepala besar hanya muat 6 |
| `kendaraan-tempur-gurun-88-dalam` | sopir, 2 awak menara, 6 prajurit, rudal cadangan | `rampa` | |

`buka` menyembunyikan `bukaa` (atap + sisi kiri badan) dan `bukam` (separuh kiri menara).

## Tank Perang Dunia I

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `tank-ringan-menara-17` | Renault FT-17 | 1.8 × 5.2 × 2.21 | 1.74 × 5 × 2.14 | +3% +4% +3% | 147 |  |
| `tank-kotak-18` | A7V | 3.1 × 7.63 × 3.24 | 3.1 × 7.34 × 3.3 | 0% +4% -2% | 168 |  |
| `tank-kasemat-belakang-18` | Medium Mark A Whippet | 2.65 × 6.07 × 2.68 | 2.62 × 6.1 × 2.74 | +1% 0% -2% | 123 |  |
| `tank-hidung-panjang-17` | Saint-Chamond | 2.67 × 8.81 × 2.29 | 2.67 × 8.83 × 2.34 | 0% 0% -2% | 145 |  |
| `tank-pemotong-kawat-16` | Schneider CA1 | 2.06 × 6.35 × 2.28 | 2.05 × 6.32 × 2.3 | 0% 0% -1% | 142 |  |

## Tank Perang Dunia II

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `tank-sedang-ramping-41` | Panzer III Ausf. L | 3.03 × 6.45 × 2.46 | 2.95 × 6.28 × 2.5 | +3% +3% -2% | 207 |  |
| `tank-sedang-miring-43` | Panther Ausf. G | 3.49 × 8.9 × 2.92 | 3.42 × 8.66 × 2.99 | +2% +3% -2% | 277 | **interior** |
| `tank-miring-menara-besar-44` | T-34/85 | 3.14 × 8.15 × 2.6 | 3 × 8.1 × 2.72 | +5% +1% -4% | 204 |  |
| `tank-ringan-meriam-kecil-40` | Panzer II Ausf. F | 2.3 × 4.89 × 2.06 | 2.28 × 4.81 × 2.15 | +1% +2% -4% | 158 |  |
| `tank-berperisai-43` | Panzer IV Ausf. H | 3.33 × 7.35 × 2.59 | 3.33 × 7.02 × 2.68 | 0% +5% -3% | 247 | SS |
| `tank-berat-menara-panjang-44` | Tiger II | 3.75 × 10.4 × 3.01 | 3.76 × 10.29 × 3.09 | 0% +1% -3% | 268 |  |
| `tank-super-berat-44` | Panzer VIII Maus | 3.84 × 10.09 × 3.61 | 3.71 × 10.2 × 3.63 | +4% -1% -1% | 257 |  |
| `tank-berat-41` | KV-1 1941 | 3.32 × 6.82 × 2.65 | 3.32 × 6.75 × 2.71 | 0% +1% -2% | 173 | SS |
| `tank-berat-menara-kotak-40` | KV-2 | 3.32 × 6.93 × 3.15 | 3.32 × 6.95 × 3.24 | 0% 0% -3% | 185 | SS |
| `tank-berat-laras-besar-44` | IS-2 | 3.07 × 9.83 × 2.59 | 3.09 × 9.9 × 2.73 | -1% -1% -5% | 209 |  |
| `tank-kerdil-41` | T-60 | 2.45 × 4.06 × 1.71 | 2.39 × 4.1 × 1.75 | +3% -1% -2% | 138 |  |
| `tank-infanteri-40` | Matilda II | 2.59 × 5.52 × 2.49 | 2.59 × 5.61 × 2.52 | 0% -2% -1% | 248 |  |
| `tank-penjelajah-41` | Crusader | 2.8 × 5.73 × 2.11 | 2.77 × 5.97 × 2.24 | +1% -4% -6% | 181 | T acuan termasuk periskop/senapan |
| `tank-panjang-43` | Churchill Mk VII | 3.24 × 7.35 × 2.46 | 3.25 × 7.44 × 2.49 | 0% -1% -1% | 170 |  |
| `tank-penjelajah-cepat-44` | Cromwell Mk IV | 2.93 × 6.68 × 2.45 | 2.91 × 6.35 × 2.49 | +1% +5% -2% | 186 | SS |
| `tank-penjelajah-akhir-45` | Comet | 3.03 × 7.88 × 2.59 | 3.04 × 7.66 × 2.67 | 0% +3% -3% | 197 | SS |
| `tank-meriam-ganda-41` | M3 Lee | 2.76 × 5.81 × 3.05 | 2.72 × 5.64 × 3.12 | +1% +3% -2% | 187 |  |
| `tank-sedang-laras-panjang-44` | Sherman Firefly | 2.76 × 7.74 × 2.7 | 2.64 × 7.77 × 2.74 | +5% 0% -1% | 231 | SS |
| `tank-penyapu-ranjau-44` | Sherman Crab | 3.44 × 8.54 × 2.7 | 3.5 × 8.23 × 2.74 | -2% +4% -1% | 244 | SS |
| `tank-berat-akhir-45` | M26 Pershing | 3.58 × 8.76 × 2.73 | 3.51 × 8.65 × 2.78 | +2% +1% -2% | 246 | SS |
| `tank-ringan-pengintai-44` | M24 Chaffee | 2.92 × 5.62 × 2.7 | 3 × 5.56 × 2.77 | -3% +1% -3% | 204 | SS |
| `tank-tapal-kuda-37` | Type 97 Chi-Ha | 2.34 × 5.28 × 2.16 | 2.33 × 5.52 × 2.23 | 0% -4% -3% | 210 |  |
| `tank-ringan-hutan-36` | Type 95 Ha-Go | 2.07 × 4.16 × 2.13 | 2.06 × 4.38 × 2.18 | 0% -5% -2% | 195 |  |
| `tank-meriam-lambung-36` | Char B1 bis | 2.57 × 6.57 × 2.71 | 2.46 × 6.37 × 2.79 | +4% +3% -3% | 217 |  |
| `tank-kavaleri-cor-36` | SOMUA S35 | 2.18 × 5.28 × 2.58 | 2.12 × 5.38 × 2.62 | +3% -2% -2% | 204 |  |
| `tank-kecil-cor-35` | Renault R35 | 1.96 × 3.98 × 2.15 | 1.87 × 4.02 × 2.13 | +5% -1% +1% | 169 |  |
| `tank-gurun-berpaku-40` | M13/40 | 2.2 × 4.93 × 2.34 | 2.2 × 4.92 × 2.37 | 0% 0% -1% | 178 |  |

## Tank antarperang

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `tank-ringan-silinder-33` | T-26 / Vickers 6-ton | 2.46 × 4.8 × 2.21 | 2.44 × 4.65 × 2.24 | +1% +3% -1% | 157 |  |
| `tank-cepat-37` | BT-7 | 2.32 × 5.78 × 2.33 | 2.29 × 5.66 × 2.42 | +1% +2% -4% | 130 |  |
| `tank-lima-menara-35` | T-35 | 3.22 × 9.58 × 3.38 | 3.2 × 9.72 × 3.43 | +1% -1% -1% | 203 |  |
| `tank-tiga-menara-33` | T-28 | 2.88 × 7.3 × 2.76 | 2.87 × 7.44 × 2.82 | 0% -2% -2% | 214 |  |
| `tank-mini-34` | Panzer I Ausf. A | 2.06 × 3.87 × 1.6 | 2.06 × 4.02 × 1.72 | 0% -4% -7% | 123 | badan asli memang hanya 1,1 m; sopir menjulur di samping menara |

## Penghancur tank dan meriam serbu

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `meriam-serbu-rendah-43` | StuG III Ausf. G | 3.03 × 7.05 × 2.1 | 2.95 × 6.77 × 2.16 | +3% +4% -3% | 230 |  |
| `penghancur-tank-mungil-44` | Jagdpanzer 38(t) Hetzer | 2.67 × 6.43 × 1.96 | 2.63 × 6.27 × 2.17 | +2% +3% -10% | 187 | T acuan termasuk senapan atap |
| `penghancur-tank-miring-44` | Jagdpanther | 3.49 × 10.16 × 2.7 | 3.42 × 9.87 × 2.71 | +2% +3% 0% | 242 |  |
| `penghancur-tank-raksasa-44` | Jagdtiger | 3.75 × 10.69 × 3.06 | 3.63 × 10.65 × 2.95 | +3% 0% +4% | 243 |  |
| `penghancur-tank-terbuka-43` | Marder III Ausf. M | 2.22 × 4.91 × 2.42 | 2.15 × 4.95 × 2.48 | +3% -1% -2% | 138 |  |
| `penghancur-tank-lapis-miring-43` | SU-85 | 3.14 × 8.22 × 2.4 | 3 × 8.15 × 2.45 | +5% +1% -2% | 155 |  |
| `meriam-serbu-berat-43` | SU-152 | 3.32 × 9.01 × 2.46 | 3.25 × 8.95 × 2.45 | +2% +1% 0% | 173 |  |
| `penghancur-tank-menara-terbuka-42` | M10 | 3.06 × 6.86 × 2.49 | 3.05 × 6.83 × 2.57 | 0% 0% -3% | 175 | SS |
| `penghancur-tank-cepat-43` | M18 | 2.8 × 6.7 × 2.52 | 2.87 × 6.65 × 2.57 | -2% +1% -2% | 160 |  |

## Pengangkut pasukan berantai

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `pengangkut-rantai-terbuka-40` | Universal Carrier | 2.04 × 3.72 × 1.53 | 2.06 × 3.65 × 1.57 | -1% +2% -3% | 122 |  |
| `pengangkut-kotak-64` | M113A1 | 2.74 × 5.02 × 2.06 | 2.69 × 4.86 × 2.5 | +2% +3% -18% | 173 | T acuan termasuk senapan (atap 1,85 cocok); **interior** |
| `pengangkut-kotak-perisai-66` | M113 ACAV | 2.74 × 5.02 × 2.42 | 2.69 × 4.86 × 2.6 | +2% +3% -7% | 178 | T acuan termasuk senapan |
| `pengangkut-kotak-modern-23` | AMPV | 3.52 × 6.79 × 2.75 | 3.6 × 6.55 × 2.95 | -2% +4% -7% | 190 | T acuan termasuk senapan |
| `pengangkut-amfibi-72` | AAV7A1 | 3.2 × 8.24 × 3.09 | 3.27 × 7.94 × 3.26 | -2% +4% -5% | 205 |  |
| `pengangkut-renang-54` | BTR-50P | 3.08 × 7.08 × 2.08 | 3.14 × 7.08 × 1.97 | -2% 0% +6% | 149 | T termasuk kubah samping |
| `pengangkut-rendah-64` | MT-LB | 2.92 × 6.55 × 1.86 | 2.86 × 6.45 × 1.86 | +2% +2% 0% | 145 |  |
| `pengangkut-berat-gurun-08` | Namer | 3.74 × 7.81 × 2.8 | 3.72 × 7.6 × 2.85 | +1% +3% -2% | 178 | SS |
| `pengangkut-rantai-timur-42` | Type 1 Ho-Ki | 2.33 × 4.84 × 2.58 | 2.19 × 4.78 × 2.58 | +6% +1% 0% | 143 | L termasuk palang tenda & perkakas; atap kabin dinaikkan 19 cm supaya sopir muat |
| `kendaraan-salju-gandeng-80` | Bv 206 | 2.11 × 6.89 × 2.63 | 1.87 × 6.9 × 2.4 | +13% 0% +10% | 146 | L termasuk spion, T termasuk rak atap berisi |

## Kendaraan teknik dan robot rantai

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `peledak-kendali-kabel-42` | Goliath Sd.Kfz. 302 | 0.88 × 2.35 × 0.57 | 0.85 × 1.5 × 0.56 | +4% +57% +2% | 74 | P ikut gulungan kabel yang terulur di belakang |
| `robot-tempur-rantai-16` | Uran-9 | 2.58 × 5.18 × 2.45 | 2.53 × 5.12 × 2.5 | +2% +1% -2% | 156 |  |
| `robot-gendong-rantai-19` | THeMIS Combat | 2.08 × 2.38 × 0.91 | 2 × 2.4 × 1.15 | +4% -1% -21% | 131 | T acuan termasuk menara senjata/sensor penuh |
| `kendaraan-jembatan-lipat-63` | M60 AVLB | 3.95 × 10.91 × 3.96 | 4 × 11.28 × 4 | -1% -3% -1% | 189 |  |
| `kendaraan-derek-pemulihan-91` | M88A2 | 3.73 × 8.6 × 2.97 | 3.66 × 8.58 × 3.12 | +2% 0% -5% | 215 |  |
| `buldoser-lapis-baja-00` | Caterpillar D9R berlapis baja | 4.4 × 8.05 × 3.94 | 4.42 × 8.1 × 4 | 0% -1% -2% | 105 |  |
| `penembus-ranjau-10` | M1150 ABV | 4.14 × 11.18 × 2.66 | 4.2 × 12 × 2.95 | -1% -7% -10% | 201 | bajak tidak terulur penuh; T acuan termasuk stasiun senjata |
| `pelontar-tali-peledak-78` | UR-77 | 2.94 × 7.65 × 2.57 | 2.85 × 7.86 × 2.54 | +3% -3% +1% | 156 |  |

## Tank Perang Dingin

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `tank-helm-58` | T-54/T-55 | 3.4 × 8.93 × 2.38 | 3.27 × 9 × 2.4 | +4% -1% -1% | 203 |  |
| `tank-mangkuk-61` | T-62 | 3.4 × 9.28 × 2.44 | 3.3 × 9.34 × 2.4 | +3% -1% +2% | 210 |  |
| `tank-roda-kecil-67` | T-64A | 3.89 × 9.6 × 2.24 | 3.42 × 9.23 × 2.17 | +14% +4% +3% | 220 | L termasuk pelat samping terbuka model sirip; SS |
| `tank-bundar-73` | T-72A | 3.62 × 10.15 × 2.32 | 3.59 × 9.53 × 2.23 | +1% +7% +4% | 260 | P termasuk tong belakang; **interior**; SS |
| `tank-turbin-78` | T-80B | 3.58 × 9.77 × 2.3 | 3.58 × 9.65 × 2.22 | 0% +1% +4% | 256 | SS |
| `tank-hidung-tombak-53` | T-10 | 3.67 × 10.41 × 2.47 | 3.57 × 9.87 × 2.43 | +3% +5% +2% | 212 | SS |
| `tank-renang-51` | PT-76 | 3.12 × 7.76 × 2.18 | 3.14 × 7.63 × 2.2 | -1% +2% -1% | 188 | SS |
| `tank-helm-asia-59` | Type 59-II | 3.4 × 8.93 × 2.38 | 3.27 × 9.04 × 2.4 | +4% -1% -1% | 227 |  |
| `tank-ringan-51` | M41 Walker Bulldog | 3.28 × 8.14 × 2.68 | 3.2 × 8.21 × 2.73 | +2% -1% -2% | 220 | SS |
| `tank-tempurung-53` | M48A3 Patton | 3.77 × 8.89 × 2.99 | 3.63 × 8.69 × 3.09 | +4% +2% -3% | 228 | SS |
| `tank-menara-jarum-60` | M60A3 | 3.77 × 9.38 × 3.2 | 3.63 × 9.31 × 3.27 | +4% +1% -2% | 262 | SS |
| `tank-berat-raksasa-57` | M103 | 3.86 × 11.18 × 3.03 | 3.76 × 11.32 × 3.2 | +3% -1% -5% | 249 | SS |
| `tank-lintas-udara-67` | M551 Sheridan | 2.92 × 6.43 × 2.73 | 2.82 × 6.3 × 2.95 | +4% +2% -7% | 210 | T acuan termasuk senapan; SS |
| `tank-menara-peti-53` | Centurion Mk 5 | 3.45 × 9.89 × 2.87 | 3.39 × 9.85 × 3.01 | +2% 0% -5% | 225 | SS |
| `tank-kepala-hiu-67` | Chieftain Mk 5 | 3.61 × 11.02 × 2.61 | 3.66 × 10.8 × 2.89 | -1% +2% -10% | 268 | T acuan termasuk senapan atap; SS |
| `tank-berat-penjaga-55` | Conqueror | 4.11 × 11.61 × 3.13 | 3.99 × 11.58 × 3.35 | +3% 0% -7% | 205 | T acuan termasuk senapan atap; SS |
| `tank-kilat-73` | FV101 Scorpion | 2.31 × 5.01 × 2.1 | 2.24 × 4.79 × 2.1 | +3% +5% 0% | 215 |  |
| `tank-menara-ayun-52` | AMX-13 | 2.55 × 6.53 × 2.39 | 2.51 × 6.36 × 2.3 | +2% +3% +4% | 159 |  |
| `tank-telur-66` | AMX-30B | 3.19 × 9.3 × 2.6 | 3.1 × 9.48 × 2.86 | +3% -2% -9% | 234 | T acuan termasuk senapan di kubah; SS |
| `tank-lincah-65` | Leopard 1A3 | 3.39 × 9.68 × 2.79 | 3.37 × 9.54 × 2.61 | +1% +1% +7% | 230 | T terukur termasuk lampu sorot; SS |
| `tank-tanpa-menara-67` | Strv 103C | 3.73 × 9.21 × 2 | 3.63 × 8.99 × 2.14 | +3% +2% -7% | 239 | T acuan termasuk senapan |
| `tank-gunung-61` | Pz 61 | 3.14 × 9.51 × 2.66 | 3.06 × 9.43 × 2.72 | +3% +1% -2% | 204 | SS |
| `tank-baji-ekspor-80` | OF-40 | 3.39 × 9.62 × 2.52 | 3.51 × 9.22 × 2.45 | -3% +4% +3% | 249 | SS |
| `tank-pampa-79` | TAM | 3.3 × 8.44 × 2.5 | 3.29 × 8.23 × 2.42 | 0% +3% +3% | 255 |  |
| `tank-jongkok-74` | Type 74 | 3.26 × 9.41 × 2.22 | 3.18 × 9.41 × 2.25 | +3% 0% -1% | 261 | SS |
| `tank-mesin-depan-79` | Merkava Mk 1 | 3.73 × 8.62 × 2.65 | 3.7 × 8.63 × 2.64 | +1% 0% 0% | 222 | SS |

## Tank modern

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `tank-menara-kotak-85` | Leopard 2A4 | 3.76 × 9.78 × 2.64 | 3.7 × 9.67 × 2.55 | +2% +1% +4% | 258 |  |
| `tank-menara-panah-14` | Leopard 2A7V | 3.78 × 11.08 × 2.74 | 3.76 × 10.97 × 2.64 | +1% +1% +4% | 274 | SS |
| `tank-pipih-turbin-81` | M1 Abrams | 3.72 × 9.86 × 2.56 | 3.66 × 9.77 × 2.44 | +2% +1% +5% | 251 | SS |
| `tank-perisai-tebal-98` | Challenger 2 | 3.56 × 11.54 × 2.55 | 3.52 × 11.55 × 2.49 | +1% 0% +2% | 269 | SS |
| `tank-domba-jantan-95` | C1 Ariete | 3.64 × 9.79 × 2.55 | 3.61 × 9.67 × 2.5 | +1% +1% +2% | 262 | SS |
| `tank-bundar-berbata-16` | T-72B3 | 3.54 × 9.49 × 2.34 | 3.59 × 9.53 × 2.23 | -1% 0% +5% | 240 | SS |
| `tank-turbin-berbata-17` | T-80BVM | 3.54 × 9.8 × 2.31 | 3.6 × 9.65 × 2.2 | -2% +2% +5% | 255 | SS |
| `tank-pendamping-13` | BMPT Terminator | 3.8 × 7.3 × 2.96 | 3.8 × 7.2 × 3.33 | 0% +1% -11% | 196 | T acuan termasuk teropong putar |
| `tank-panah-timur-06` | Type 96A | 3.4 × 10.01 × 2.45 | 3.4 × 10.28 × 2.37 | 0% -3% +3% | 259 | SS |
| `tank-bersegi-90` | Type 90 | 3.42 × 9.87 × 2.47 | 3.4 × 9.8 × 2.33 | +1% +1% +6% | 252 | T terukur termasuk teropong |
| `tank-semenanjung-01` | K1A2 | 3.61 × 9.8 × 2.38 | 3.59 × 9.71 × 2.25 | +1% +1% +6% | 252 | T terukur termasuk teropong |
| `tank-busur-09` | Arjun Mk 1A | 3.9 × 10.62 × 2.58 | 3.86 × 10.64 × 2.4 | +1% 0% +8% | 270 | T terukur termasuk teropong; SS |
| `tank-anak-benua-01` | Al-Khalid | 3.5 × 9.78 × 2.44 | 3.5 × 10.07 × 2.43 | 0% -3% 0% | 264 | SS |

## Tank generasi terbaru

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `tank-perisai-aktif-25` | Leopard 2A8 | 3.72 × 11.13 × 2.74 | 3.77 × 11.08 × 2.7 | -1% 0% +1% | 248 | SS |
| `tank-meriam-130-22` | KF51 Panther | 3.85 × 11.08 × 2.88 | 3.8 × 11 × 3.2 | +1% +1% -10% | 247 | T acuan termasuk stasiun senjata; angka umum; SS |
| `tank-pipih-gurun-20` | M1A2 SEPv3 | 3.74 × 9.94 × 2.7 | 3.66 × 9.83 × 2.44 | +2% +1% +11% | 274 | T terukur termasuk perisai senapan pengisi; **interior**; SS |
| `tank-hibrida-22` | AbramsX (demonstrator) | 3.71 × 9.92 × 2.46 | 3.66 × 9.8 × 3 | +1% +1% -18% | 225 | T acuan termasuk stasiun senjata; ukuran purwarupa = perkiraan; SS |
| `tank-perisai-baru-25` | Challenger 3 | 3.57 × 11.6 × 2.66 | 3.52 × 11.5 × 2.6 | +1% +1% +2% | 250 | SS |
| `tank-ringkas-23` | Leclerc XLR | 3.76 × 10 × 2.57 | 3.71 × 9.87 × 2.53 | +1% +1% +2% | 267 | SS |
| `tank-besar-anatolia-23` | Altay T1 | 3.83 × 10.89 × 2.71 | 3.9 × 10.8 × 2.65 | -2% +1% +2% | 264 | SS |
| `tank-medium-nusantara-20` | Harimau (Pindad/FNSS) | 3.26 × 9.22 × 2.51 | 3.36 × 9.11 × 2.46 | -3% +1% +2% | 224 |  |
| `tank-pendukung-23` | M10 Booker (ukuran taksiran) | 3.26 × 8.85 × 2.93 | 3.4 × 8.6 × 2.95 | -4% +3% -1% | 231 |  |
| `tank-las-bersudut-20` | T-90M | 3.74 × 9.65 × 2.45 | 3.78 × 9.63 × 2.3 | -1% 0% +7% | 253 | T terukur termasuk teropong; SS |
| `tank-kapsul-awak-15` | T-14 Armata | 3.89 × 10.89 × 2.9 | 3.9 × 10.8 × 3.3 | 0% +1% -12% | 215 | T acuan termasuk teropong putar & stasiun senjata |
| `tank-kandang-antidrone-24` | T-72 berkandang (ukuran kandang kira-kira) | 4.28 × 9.49 × 3.39 | 4.4 × 9.53 × 3.1 | -3% 0% +9% | 224 | T = kandang atap, bervariasi di lapangan; SS |
| `tank-panah-panjang-15` | Type 99A | 3.63 × 11.12 × 2.65 | 3.7 × 11 × 2.35 | -2% +1% +13% | 269 | T terukur termasuk kepala laser; SS |
| `tank-pegunungan-18` | ZTQ-15 (Type 15) | 3.34 × 9.22 × 2.49 | 3.3 × 9.2 × 2.5 | +1% 0% 0% | 235 | SS |
| `tank-ringkas-timur-12` | Type 10 | 3.17 × 9.52 × 2.4 | 3.24 × 9.42 × 2.3 | -2% +1% +4% | 236 | SS |
| `tank-macan-14` | K2 | 3.58 × 10.85 × 2.52 | 3.6 × 10.8 × 2.4 | -1% 0% +5% | 256 | SS |
| `tank-mesin-depan-11` | Merkava Mk 4M | 3.75 × 9.15 × 2.73 | 3.72 × 9.04 × 2.66 | +1% +1% +3% | 234 | SS |

## Kendaraan tempur infanteri

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `kendaraan-tempur-baji-66` | BMP-1 | 2.9 × 6.73 × 2.19 | 2.94 × 6.74 × 2.07 | -1% 0% +6% | 162 | T termasuk rudal di atas laras |
| `kendaraan-tempur-ramping-80` | BMP-2 | 3.02 × 6.79 × 2.4 | 3.15 × 6.74 × 2.45 | -4% +1% -2% | 170 |  |
| `kendaraan-tempur-ganda-87` | BMP-3 | 3.21 × 7.24 × 2.48 | 3.23 × 7.14 × 2.45 | -1% +1% +1% | 213 | SS |
| `kendaraan-tempur-terjun-04` | BMD-4M | 3.1 × 6.36 × 2.44 | 3.11 × 6.36 × 2.45 | 0% 0% 0% | 189 | SS |
| `kendaraan-tempur-berat-15` | T-15 | 4 × 9.08 × 3.21 | 4 × 9.5 × 3.5 | 0% -4% -8% | 198 | T acuan termasuk teropong putar |
| `kendaraan-tempur-amfibi-11` | ZBD-04A | 3.18 × 7.22 × 2.45 | 3.2 × 7.2 × 2.5 | -1% 0% -2% | 201 |  |
| `kendaraan-tempur-gurun-88` | M2A2 Bradley | 3.48 × 6.79 × 2.95 | 3.6 × 6.55 × 2.98 | -3% +4% -1% | 213 | **interior** |
| `kendaraan-tempur-musang-85` | Marder 1A3 | 3.3 × 7 × 2.91 | 3.38 × 6.88 × 3.02 | -2% +2% -4% | 210 |  |
| `kendaraan-tempur-modul-15` | Puma | 3.88 × 7.7 × 3.18 | 3.9 × 7.6 × 3.6 | -1% +1% -12% | 194 | T acuan termasuk teropong putar & antena |
| `kendaraan-tempur-kucing-18` | Lynx KF41 | 3.58 × 7.75 × 3.24 | 3.6 × 7.73 × 3.3 | -1% 0% -2% | 212 |  |
| `kendaraan-tempur-prajurit-87` | Warrior | 3.03 × 6.57 × 2.72 | 3.03 × 6.34 × 2.79 | 0% +4% -3% | 225 |  |
| `kendaraan-pengintai-berat-20` | Ajax | 3.37 × 7.7 × 3.02 | 3.35 × 7.62 × 3 | +1% +1% +1% | 222 |  |
| `kendaraan-tempur-utara-93` | CV90 (CV9035) | 3.23 × 6.99 × 2.76 | 3.19 × 6.8 × 2.75 | +1% +3% 0% | 215 |  |
| `kendaraan-tempur-semenanjung-09` | K21 | 3.4 × 7 × 2.7 | 3.4 × 6.9 × 2.6 | 0% +1% +4% | 211 |  |
| `kendaraan-tempur-timur-89` | Type 89 | 3.24 × 6.8 × 2.6 | 3.2 × 6.8 × 2.5 | +1% 0% +4% | 217 |  |
| `kendaraan-tempur-panah-02` | Dardo | 2.97 × 6.7 × 2.64 | 3 × 6.71 × 2.64 | -1% 0% 0% | 205 |  |
