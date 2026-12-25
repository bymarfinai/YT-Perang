# Jet tempur dan serang (80 aset)

Generator: `tools/forma/kit-alut-jet.mjs` (mesin keluarga + generasi 1–2), `kit-alut-jet-2.mjs` (generasi 3–4), `kit-alut-jet-3.mjs` (4,5 sampai terbaru).
Disetujui user sebagai stok 25 Des 2026.

- L = bentang sayap, P = panjang, T = tinggi. Panjang acuan umumnya sudah termasuk pipa pitot.
- Semua: kanopi bisa dibuka, kokpit berisi, kemudi dan ekor bergerak, kaki roda dan muatan part terpisah berstatus `lepas` (bisa disembunyikan atau diluncurkan per butir).
- Awak: awak.sh kit-alut-jet = 0 dari 80 kepala menembus (tentara 1,75 m berhelm di tiap titik duduk). Tinggi jok dihitung otomatis dari lengkung kanopi; bak kaki menyempit mengikuti perut badan.
- Sayap ayun berputar sebagai satu bagian; muatan digantung di bagian sayap yang tetap.
- J-11B dan J-16 digabung satu aset (badan sama, dibuat versi dua kursi J-16).
- Jet siluman tampil tanpa muatan luar karena senjatanya di ruang dalam; ruang itu belum dimodelkan.
- Purwarupa terbaru (Su-75, KAAN, J-35, J-36): bentuk dari foto umum, ukuran J-36 perkiraan.

## Jet perintis 1942–1955

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-hidung-bolong-49` | MiG-15bis | 10.11 × 10.2 × 3.7 | 10.08 × 10.1 × 3.7 | 0% +1% 0% | 165 | muatan lepas: tangki |
| `jet-mesin-ganda-44` | Me 262A-1a | 12.59 × 10.5 × 3.5 | 12.6 × 10.6 × 3.5 | 0% -1% 0% | 223 |  |
| `jet-roket-44` | Me 163B | 9.35 × 6 × 2.75 | 9.33 × 5.98 × 2.75 | 0% 0% 0% | 153 | `kincir` |
| `jet-punggung-45` | He 162A-2 | 7.23 × 8.91 × 2.59 | 7.2 × 9.05 × 2.6 | 0% -2% 0% | 211 |  |
| `jet-mesin-sayap-49` | Gloster Meteor F.8 | 11.35 × 13.39 × 3.96 | 11.33 × 13.59 × 3.96 | 0% -1% 0% | 228 | muatan lepas: tangki |
| `jet-sayap-lurus-45` | P-80C | 12.03 × 10.34 × 3.43 | 12 × 10.5 × 3.43 | 0% -2% 0% | 186 | muatan lepas: roket, tangki |
| `jet-sayap-sapu-49` | F-86F | 11.33 × 11.3 × 4.5 | 11.31 × 11.44 × 4.5 | 0% -1% 0% | 177 | muatan lepas: rudal, tangki |
| `jet-hidung-bolong-53` | MiG-17F | 9.66 × 11.25 × 3.8 | 9.63 × 11.26 × 3.8 | 0% 0% 0% | 201 | muatan lepas: bom, tangki |
| `jet-ekor-ganda-45` | Vampire FB.5 | 11.61 × 9.15 × 2.69 | 11.58 × 9.37 × 2.69 | 0% -2% 0% | 230 | muatan lepas: roket, tangki |
| `jet-serang-ramping-56` | Hawker Hunter F.6 | 10.29 × 13.73 × 4.01 | 10.26 × 13.98 × 4.01 | 0% -2% 0% | 234 | muatan lepas: roket, tangki |
| `jet-kapal-induk-49` | F9F-2 Panther | 11.59 × 11.08 × 3.45 | 11.58 × 11.35 × 3.45 | 0% -2% 0% | 212 | muatan lepas: bom, roket, tangki |

## Jet supersonik 1955–1965

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-segitiga-59` | MiG-21bis | 7.18 × 15.97 × 4.13 | 7.15 × 15.76 × 4.13 | 0% +1% 0% | 202 | muatan lepas: rudal, roket, tangki |
| `jet-pertama-supersonik-54` | F-100D | 11.85 × 15.3 × 4.95 | 11.82 × 15.2 × 4.95 | 0% +1% 0% | 219 | muatan lepas: bom, tangki |
| `jet-peluru-58` | F-104G | 7.33 × 16.77 × 4.08 | 7.3 × 16.66 × 4.09 | 0% +1% 0% | 229 | muatan lepas: rudal, bom, tangki |
| `jet-penerobos-61` | F-105D | 10.67 × 19.76 × 5.99 | 10.65 × 19.6 × 5.99 | 0% +1% 0% | 241 | muatan lepas: bom, tangki |
| `jet-pencegat-delta-59` | F-106A | 11.69 × 21.61 × 6.18 | 11.67 × 21.55 × 6.18 | 0% 0% 0% | 200 | muatan lepas: rudal, tangki |
| `jet-buaya-57` | F-8E Crusader | 10.89 × 16.51 × 4.8 | 10.87 × 16.53 × 4.8 | 0% 0% 0% | 191 | muatan lepas: rudal, bom |
| `jet-mesin-tumpuk-59` | Lightning F.6 | 10.65 × 16.6 × 5.97 | 10.62 × 16.84 × 5.97 | 0% -1% 0% | 185 | muatan lepas: rudal, tangki |
| `jet-delta-61` | Mirage IIIE | 8.25 × 14.85 × 4.5 | 8.22 × 15.03 × 4.5 | 0% -1% 0% | 242 | muatan lepas: rudal, tangki |
| `jet-delta-ganda-60` | Saab J 35F Draken | 9.45 × 15.29 × 3.89 | 9.42 × 15.35 × 3.89 | 0% 0% 0% | 230 | muatan lepas: rudal, tangki |
| `jet-hidung-bolong-55` | MiG-19S | 9.03 × 14.95 × 3.88 | 9 × 14.64 × 3.88 | 0% +2% 0% | 170 | muatan lepas: roket, tangki |
| `jet-serang-pipa-59` | Su-7BKL | 9.34 × 17.8 × 4.99 | 9.31 × 18 × 4.99 | 0% -1% 0% | 209 | muatan lepas: bom, roket, tangki |

## Jet tempur 1970–1990

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-tempur-ringan-78` | F-16A/C | 9.93 × 15.39 × 5.05 | 10 × 15 × 5.1 | -1% +3% -1% | 218 | muatan lepas: rudal, bom, tangki |
| `jet-unggul-udara-79` | F-15C | 13.07 × 19.67 × 5.63 | 13.05 × 19.43 × 5.63 | 0% +1% 0% | 221 | muatan lepas: rudal, tangki |
| `jet-delta-84` | Mirage 2000C | 9.16 × 14.87 × 5.2 | 9.13 × 14.36 × 5.2 | 0% +4% 0% | 251 | muatan lepas: rudal, tangki |
| `jet-pencegat-jauh-81` | MiG-31 | 13.49 × 22.16 × 6.15 | 13.46 × 22.69 × 6.15 | 0% -2% 0% | 228 | dua kursi; muatan lepas: rudal |
| `jet-kucing-laut-74` | F-14A Tomcat | 19.58 × 19.08 × 4.88 | 19.55 × 19.1 × 4.88 | 0% 0% 0% | 227 | sayap ayun (`sayapl/r`); dua kursi; muatan lepas: rudal |
| `jet-kapal-induk-serbaguna-83` | F/A-18C Hornet | 12.15 × 16.75 × 4.66 | 12.3 × 17.07 × 4.66 | -1% -2% 0% | 218 | muatan lepas: rudal, bom, tangki |
| `jet-dua-sirip-83` | MiG-29 | 11.39 × 17.16 × 4.73 | 11.36 × 17.32 × 4.73 | 0% -1% 0% | 254 | muatan lepas: rudal, tangki |
| `jet-bangau-85` | Su-27S | 14.59 × 21.85 × 5.93 | 14.7 × 21.94 × 5.93 | -1% 0% 0% | 238 | muatan lepas: rudal |

## Jet Perang Dingin 1960–1970

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-serbaguna-dua-awak-67` | F-4E Phantom II | 11.74 × 18.95 × 5.02 | 11.71 × 19.2 × 5.02 | 0% -1% 0% | 264 | dua kursi; muatan lepas: rudal, bom, tangki |
| `jet-ringan-dua-mesin-72` | F-5E Tiger II | 8.83 × 14.4 × 4.08 | 8.53 × 14.45 × 4.08 | +4% 0% 0% | 229 | muatan lepas: rudal, bom, roket, tangki |
| `jet-kanard-71` | Saab AJ 37 Viggen | 10.63 × 15.91 × 5.9 | 10.6 × 16.3 × 5.9 | 0% -2% 0% | 262 | muatan lepas: rudal, tangki |
| `jet-sayap-ayun-74` | MiG-23ML | 13.99 × 16.51 × 4.82 | 13.97 × 16.7 × 4.82 | 0% -1% 0% | 244 | sayap ayun (`sayapl/r`); muatan lepas: rudal, tangki |
| `jet-pencegat-raksasa-70` | MiG-25PDS | 14.03 × 21.86 × 6.1 | 14.01 × 22.3 × 6.1 | 0% -2% 0% | 203 | muatan lepas: rudal |
| `jet-sayap-tinggi-73` | Mirage F1C | 9.16 × 15.29 × 4.5 | 9.32 × 15.3 × 4.5 | -2% 0% 0% | 193 | muatan lepas: rudal, tangki |

## Jet serang

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-serang-mungil-56` | A-4 Skyhawk | 8.41 × 12.34 × 4.57 | 8.38 × 12.2 × 4.57 | 0% +1% 0% | 195 | muatan lepas: bom, tangki |
| `jet-serang-berudu-70` | A-6E Intruder | 16.18 × 16.4 × 4.93 | 16.15 × 16.69 × 4.93 | 0% -2% 0% | 207 | dua kursi; muatan lepas: bom, tangki |
| `jet-serang-gempal-66` | A-7E Corsair II | 11.83 × 13.83 × 4.9 | 11.8 × 14.06 × 4.9 | 0% -2% 0% | 194 | muatan lepas: rudal, bom, tangki |
| `jet-pengebom-sayap-ayun-67` | F-111F | 19.23 × 22.37 × 5.22 | 19.2 × 22.4 × 5.22 | 0% 0% 0% | 248 | sayap ayun (`sayapl/r`); dua kursi; muatan lepas: bom, pod |
| `jet-tegak-85` | AV-8B Harrier II | 9.27 × 13.9 × 3.55 | 9.25 × 14.12 × 3.55 | 0% -2% 0% | 245 | 4 pipa putar (`sembur*`); muatan lepas: rudal, pod, tangki |
| `jet-serang-sayap-ayun-75` | MiG-27M | 13.99 × 16.55 × 4.82 | 13.97 × 16.5 × 4.82 | 0% 0% 0% | 250 | sayap ayun (`sayapl/r`); muatan lepas: rudal, bom |
| `jet-serang-pipa-sayap-ayun-80` | Su-22M4 | 13.71 × 18.69 × 5.13 | 13.68 × 19.02 × 5.13 | 0% -2% 0% | 230 | sayap ayun (`sayapl/r`); muatan lepas: rudal, tangki |
| `jet-pengebom-garis-depan-75` | Su-24M | 17.67 × 23.45 × 6.19 | 17.64 × 24 × 6.19 | 0% -2% 0% | 201 | sayap ayun (`sayapl/r`); dua kursi; muatan lepas: rudal, bom |
| `jet-serang-tank-terbang-81` | Su-25 | 14.36 × 15.43 × 4.8 | 14.36 × 15.53 × 4.8 | 0% -1% 0% | 252 | muatan lepas: rudal, bom, roket |
| `jet-serang-gatling-77` | A-10C | 17.56 × 16.4 × 4.47 | 17.53 × 16.26 × 4.47 | 0% +1% 0% | 242 | muatan lepas: rudal, bom, roket, pod |
| `jet-serang-pahat-73` | Jaguar GR.3 | 8.72 × 16.4 × 4.89 | 8.69 × 16.83 × 4.89 | 0% -3% 0% | 232 | muatan lepas: rudal, bom, pod, tangki |
| `jet-penyerang-sirip-raksasa-79` | Tornado IDS | 13.94 × 16.51 × 5.95 | 13.91 × 16.72 × 5.95 | 0% -1% 0% | 239 | sayap ayun (`sayapl/r`); dua kursi; muatan lepas: rudal, bom, tangki |
| `jet-serang-ringkas-89` | AMX | 9.63 × 13.21 × 4.55 | 9.97 × 13.23 × 4.55 | -3% 0% 0% | 192 | muatan lepas: rudal, bom, tangki |

## Jet latih bersenjata

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-serang-ringan-94` | Hawk 209 | 9.83 × 11.08 × 4.13 | 9.94 × 11.38 × 4.13 | -1% -3% 0% | 225 | muatan lepas: rudal, bom, roket, tangki |
| `jet-latih-dua-mesin-79` | Alpha Jet A | 9.14 × 12.4 × 4.19 | 9.11 × 12.3 × 4.19 | 0% +1% 0% | 232 | dua kursi; muatan lepas: bom, pod, tangki |
| `jet-latih-tangki-ujung-74` | L-39ZA Albatros | 9.28 × 11.95 × 4.77 | 9.46 × 12.13 × 4.77 | -2% -1% 0% | 259 | dua kursi; muatan lepas: bom, roket, pod, tangki |

## Jet siluman

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-siluman-tunggal-15` | F-35A | 10.7 × 15.52 × 4.38 | 10.67 × 15.67 × 4.38 | 0% -1% 0% | 162 |  |
| `jet-siluman-elang-05` | F-22A Raptor | 13.59 × 18.54 × 5.08 | 13.56 × 18.92 × 5.08 | 0% -2% 0% | 133 |  |
| `jet-siluman-tegak-15` | F-35B | 10.7 × 15.52 × 4.38 | 10.67 × 15.61 × 4.38 | 0% -1% 0% | 177 | `kipas`, `pintukipas`, `tekuk` |
| `jet-siluman-pipih-20` | Su-57 | 14.13 × 20.01 × 4.6 | 14.1 × 20.1 × 4.6 | 0% 0% 0% | 173 |  |
| `jet-siluman-dagu-21` | Su-75 Checkmate | 11.93 × 17.48 × 4.95 | 11.9 × 17.5 × 4.95 | 0% 0% 0% | 146 |  |
| `jet-siluman-naga-17` | J-20 | 13.04 × 21.1 × 4.69 | 13.01 × 21.2 × 4.69 | 0% 0% 0% | 150 |  |
| `jet-siluman-laut-25` | J-35 | 11.53 × 16.95 × 4.8 | 11.5 × 17.3 × 4.8 | 0% -2% 0% | 149 |  |
| `jet-siluman-raja-24` | TAI KAAN | 14.03 × 20.85 × 6 | 14 × 21 × 6 | 0% -1% 0% | 155 |  |
| `jet-tanpa-ekor-24` | J-36 (ukuran perkiraan foto) | 19.23 × 22.49 × 3.74 | 19.2 × 22.4 × 3.75 | 0% 0% 0% | 154 | dua kursi |

## Jet tempur modern

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Selisih | KB | Catatan |
|---|---|---|---|---|---|---|
| `jet-unggul-udara-tandem-21` | F-15EX | 13.07 × 19.67 × 5.63 | 13.05 × 19.45 × 5.64 | 0% +1% 0% | 236 | dua kursi; muatan lepas: rudal, bom, pod |
| `jet-kapal-induk-tandem-05` | F/A-18F Super Hornet | 13.35 × 18.1 × 4.88 | 13.62 × 18.31 × 4.88 | -2% -1% 0% | 215 | dua kursi; muatan lepas: rudal, bom, tangki |
| `jet-pengacau-radar-09` | EA-18G Growler | 13.62 × 18.1 × 4.88 | 13.62 × 18.31 × 4.88 | 0% -1% 0% | 214 | dua kursi; muatan lepas: rudal, pod, tangki |
| `jet-tempur-ringan-20` | F-16V Block 70 | 9.93 × 15.39 × 5.05 | 10 × 15.03 × 5.09 | -1% +2% -1% | 227 | muatan lepas: rudal, bom, pod, tangki |
| `jet-laut-biru-00` | F-2A | 11.03 × 15.84 × 4.91 | 11.13 × 15.52 × 4.96 | -1% +2% -1% | 250 | muatan lepas: rudal, tangki |
| `jet-delta-dagu-03` | Eurofighter Typhoon | 10.93 × 15.52 × 5.28 | 10.95 × 15.96 × 5.28 | 0% -3% 0% | 213 | muatan lepas: rudal, pod, tangki |
| `jet-delta-serbabisa-01` | Rafale C | 11.1 × 15.07 × 5.34 | 10.9 × 15.27 × 5.34 | +2% -1% 0% | 209 | muatan lepas: rudal, tangki |
| `jet-delta-ringan-19` | Gripen E | 8.81 × 15.19 × 4.5 | 8.6 × 15.2 × 4.5 | +2% 0% 0% | 208 | muatan lepas: rudal, tangki |
| `jet-delta-naga-18` | J-10C | 9.78 × 16.72 × 5.43 | 9.75 × 16.9 × 5.43 | 0% -1% 0% | 206 | muatan lepas: rudal, pod, tangki |
| `jet-delta-mungil-15` | HAL Tejas Mk1A | 8.23 × 13.27 × 4.4 | 8.2 × 13.2 × 4.4 | 0% +1% 0% | 205 | muatan lepas: rudal, bom, tangki |
| `jet-ringan-benjol-07` | JF-17 Thunder | 9.66 × 14.92 × 4.77 | 9.44 × 14.93 × 4.77 | +2% 0% 0% | 235 | muatan lepas: rudal, tangki |
| `jet-latih-supersonik-05` | T-50i / FA-50 | 9.79 × 13.12 × 4.94 | 9.45 × 13.14 × 4.94 | +4% 0% 0% | 242 | dua kursi; muatan lepas: rudal, bom, tangki |
| `jet-bangau-tandem-02` | Su-30MKI | 14.59 × 21.85 × 6.36 | 14.7 × 21.94 × 6.36 | -1% 0% 0% | 220 | dua kursi; muatan lepas: rudal |
| `jet-bangau-laut-98` | Su-33 | 14.59 × 21.12 × 5.93 | 14.7 × 21.19 × 5.93 | -1% 0% 0% | 253 | muatan lepas: rudal |
| `jet-bebek-14` | Su-34 | 14.74 × 23.1 × 6.09 | 14.7 × 23.34 × 6.09 | 0% -1% 0% | 260 | dua kursi; muatan lepas: rudal, bom, pod |
| `jet-bangau-14` | Su-35S | 14.74 × 21.85 × 5.9 | 14.75 × 21.9 × 5.9 | 0% 0% 0% | 260 | muatan lepas: rudal, pod |
| `jet-bangau-serang-15` | J-16 (J-11B satu badan) | 14.59 × 21.4 × 6.36 | 14.7 × 21.94 × 6.36 | -1% -2% 0% | 210 | dua kursi; muatan lepas: rudal |
| `jet-dua-sirip-19` | MiG-35 | 12.02 × 17.16 × 4.73 | 11.99 × 17.32 × 4.73 | 0% -1% 0% | 259 | dua kursi; muatan lepas: rudal, tangki |
| `jet-elang-muda-26` | KF-21 Boramae | 11.23 × 16.62 × 4.7 | 11.2 × 16.9 × 4.7 | 0% -2% 0% | 177 | muatan lepas: rudal, tangki |
