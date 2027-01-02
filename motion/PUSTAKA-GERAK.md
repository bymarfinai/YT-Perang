# Pustaka gerak untuk tentara stok (jalur motion)

Dibuat otomatis oleh `motion/tools/pustaka-gerak.py`, jangan diedit tangan. **Pilih gerak dari sini dulu.** Memutar tulang sendiri hanya untuk yang benar-benar tidak ada, dan sebisa mungkin lewat `motion/kit/raih.js`.

Ketemu 27 Des 2026: 039–053 hanya memakai 110 dari 299 gerak yang ada (`tripo:sit` saja 48 kali), lalu tiap episode masih memutar tulang sendiri sekitar 20 kali. Hasilnya gerak kaku dan mirip di semua episode.

## Cara memakai

Di `motion/episodes/<EP>/tentara.json`, bagian `klip`: `"namaku": ["<klip>", dari, sampai, "<raut>", fps, {opsi}]`. Contoh lengkap: `motion/episodes/053-buang-ly/tentara.json`, `042-old-666/tentara.json`. Cara memutar di adegan: kepala `motion/kit/tentara.js` (`A.pose`, `A.jalan`, `A.maju`, `campur` untuk menyambung dua klip).
- `sampai` = 0: klip berulang (jalan, lari, diam). Isi detik akhir untuk gerak sekali jalan.
- Opsi `{duduk: {...}}` untuk `tripo:sit` (jok, setir, tuas), `{pegang: {tangan: [...], kerja}}` untuk orang berdiri yang memegang alat. Rinciannya di kepala `tools/tripo/panggang-tokoh.cjs`.
- Tangan menggenggam benda di adegan: `pegang()`; badan membungkuk `tekuk()`; kepala `nunduk()`; kaki di anak tangga `pijak()`; merangkak `rangkak()`. Semua di kepala `motion/kit/raih.js`.
- Melihat geraknya: `node tools/tripo/galeri-tripo.mjs --tambahan --perang` → `dist/gerak-tripo.html`. Aturan dan jebakan: `docs/GERAK-3D.md`.

## Ruang tiap gerak

Kolom **Ruang** = titik terjauh badan, tangan, kaki, dan ujung laras dari pinggang di awal klip: **depan / belakang / samping / tinggi**, meter, untuk orang 1,76 m (kalikan kalau tokohnya lebih besar). "Berpindah" = badannya sendiri bergeser. Diukur sepanjang klip oleh `motion/tools/ukur-gerak.cjs` (`motion/ruang-gerak.json`), jadi bukan perkiraan.
Benda, dinding, atau orang lain harus lebih jauh dari angka itu, kecuali yang memang disentuh lewat `raih.js` atau opsi `{duduk}` / `{pegang}`. Di ruang sempit tidak perlu dihitung sendiri: `motion/tools/ukur-ruang.cjs` yang mengukurnya.

## Gerak bersenjata (`⚔nama`)

Senapan sudah menempel di tangan, kaki menapak, anti-tembus sudah beres.

| Klip | Keterangan | Dipakai | Ruang |
|---|---|---|---|
| `⚔berdiri-siaga` | Berdiri jaga, laras ke bawah. | 6 | 1,1 / 0,2 / 1,0 / 1,8 |
| `⚔berdiri-sandang` | Berdiri, senapan menyilang di dada. |  | 1,0 / 0,3 / 1,0 / 1,8 |
| `⚔berdiri-bidik` | Berdiri membidik. | 9 | 1,4 / 0,2 / 1,1 / 1,8 |
| `⚔berdiri-tembak` | Berdiri menembak satu-satu. | 4 | 1,4 / 0,2 / 1,1 / 1,8 |
| `⚔awas-sekeliling` | Menoleh waspada sambil siaga. |  | 1,2 / 0,2 / 0,5 / 1,7 |
| `⚔angkat-bidik-tembak` | Dari siaga: angkat, bidik, tembak, turun lagi. |  | 1,4 / 0,2 / 1,1 / 1,8 |
| `⚔kuda-kuda-bidik` | Kuda-kuda tempur, membidik. | 2 | 1,5 / 0,2 / 0,5 / 1,7 |
| `⚔kuda-kuda-tembak` | Kuda-kuda tempur, menembak. | 2 | 1,5 / 0,2 / 0,5 / 1,7 |
| `⚔tembak-cepat` | Tembakan beruntun cepat. |  | 1,5 / 0,2 / 0,5 / 1,7 |
| `⚔tembak-pinggul` | Menembak dari pinggul. | 2 | 1,3 / 0,2 / 0,5 / 1,7 |
| `⚔patroli` | Jalan patroli, laras ke bawah. | 2 | 1,0 / 0,3 / 0,4 / 1,8 |
| `⚔patroli-bidik` | Maju pelan sambil membidik. |  | 1,3 / 0,3 / 0,3 / 1,8 |
| `⚔maju-tembak` | Maju sambil menembak. | 2 | 1,3 / 0,3 / 0,3 / 1,8 |
| `⚔serbu-tembak-pinggul` | Maju cepat menembak dari pinggul. |  | 1,2 / 0,3 / 0,4 / 1,8 |
| `⚔jalan-sandang` | Jalan tegap, senapan di dada. | 1 | 0,8 / 0,3 / 0,8 / 1,8 |
| `⚔baris-sandang` | Baris-berbaris bersenjata. |  | 0,8 / 0,4 / 0,9 / 1,8 |
| `⚔mengendap-siaga` | Mengendap merunduk, senapan siap. | 2 | 1,2 / 0,3 / 0,5 / 1,7 |
| `⚔mengendap-bidik` | Mengendap sambil membidik. | 1 | 1,5 / 0,3 / 0,6 / 1,7 |
| `⚔mundur-tembak` | Mundur sambil menembak (tembakan perlindungan). |  | 1,4 / 0,3 / 0,3 / 1,8 |
| `⚔geser-bidik` | Melangkah ke samping sambil membidik. |  | 1,4 / 0,2 / 0,3 / 1,8 |
| `⚔takut-siaga` | Maju ragu-ragu, senapan dipeluk. |  | 1,1 / 0,3 / 0,5 / 1,8 |
| `⚔pincang-siaga` | Prajurit terluka tetap membawa senapan. | 2 | 1,3 / 0,2 / 0,5 / 1,5 |
| `⚔lari-sandang` | Lari kecil, senapan di dada. |  | 0,8 / 0,4 / 0,8 / 1,8 |
| `⚔lari-siaga` | Lari kecil, laras ke bawah. | 8 | 1,1 / 0,4 / 0,4 / 1,8 |
| `⚔sprint-sandang` | Lari kencang membawa senapan. | 1 | 0,9 / 0,6 / 0,8 / 1,7 |
| `⚔mulai-lari-sandang` | Dari diam langsung lari, senapan diangkat ke dada. |  | 3,8 / 0,2 / 0,7 / 1,8 · berpindah 3,0 |
| `⚔lari-berhenti-bidik` | Lari, berhenti, langsung membidik. |  | 4,0 / 0,4 / 2,8 / 1,8 · berpindah 3,5 |
| `⚔lompat-rintangan-sandang` | Melompati rintangan sambil membawa senapan. |  | 5,0 / 0,6 / 0,8 / 2,1 · berpindah 4,4 |
| `⚔merunduk-siaga` | Merunduk berlindung, senapan siap. | 9 | 1,4 / 0,2 / 0,6 / 1,7 |
| `⚔merunduk-bidik` | Merunduk lalu membidik. | 11 | 1,6 / 0,2 / 0,6 / 1,7 |
| `⚔jongkok-bidik` | Turun jongkok lalu membidik. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔jongkok-tembak` | Turun jongkok lalu menembak. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔tiarap-bidik` | Menjatuhkan diri tiarap lalu membidik. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔tiarap-tembak` | Tiarap lalu menembak. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔tripo-patroli` | Jalan, laras ke bawah. | 7 | 1,0 / 0,3 / 0,4 / 1,8 |
| `⚔tripo-jalan-sandang` | Jalan, senapan di dada. | 5 | 0,8 / 0,3 / 0,8 / 1,8 |
| `⚔tripo-lari-sandang` | Lari, senapan di dada. | 1 | 0,9 / 0,6 / 0,9 / 1,5 |
| `⚔tripo-diam-siaga` | Berdiri diam, laras ke bawah. | 2 | 1,1 / 0,2 / 0,4 / 1,8 |
| `⚔tripo-celingukan-siaga` | Celingak-celinguk, laras ke bawah. | 2 | 1,1 / 0,2 / 0,7 / 1,8 |
| `⚔tripo-menunggu-sandang` | Menunggu, senapan di dada. | 2 | 0,8 / 0,2 / 0,8 / 1,8 |
| `⚔tripo-balik-siaga` | Berbalik, laras ke bawah. |  | 1,0 / 1,3 / 1,1 / 1,7 · berpindah 0,5 |
| `⚔tripo-kaget-mundur` | Kaget, mundur selangkah, membawa senapan. | 5 | 1,1 / 0,2 / 1,0 / 1,8 |
| `⚔tripo-kaget-merunduk` | Kaget, merunduk, membawa senapan. | 4 | 1,2 / 0,2 / 0,6 / 1,8 |
| `⚔tripo-takut-sandang` | Ketakutan, senapan didekap. |  | 0,8 / 0,2 / 0,9 / 1,7 |

Kaget sambil memegang senapan (`⚔tripo-kaget-*`, disetujui user): `docs/GERAK-3D.md` bagian "Kaget sambil pegang senapan".

## Gerak tanpa senjata (`tripo:nama`)

### Aksi & kena serang

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:fire` | tembak (diam) |  | 1,3 / 0,2 / 0,3 / 1,7 |
| `tripo:shoot` | maju lalu menembak jongkok | 8 | 5,0 / 0,5 / 1,0 / 1,6 · berpindah 3,7 |
| `tripo:dive` | terjun berguling | 2 | 4,8 / 0,3 / 1,1 / 1,5 · berpindah 4,1 |
| `tripo:fall` | jatuh roboh | 3 | 0,8 / 0,5 / 2,2 / 2,1 · berpindah 1,1 |
| `tripo:hurt` | kesakitan (duduk di tanah) | 5 | 0,7 / 0,4 / 0,6 / 1,2 |
| `tripo:hit_to_head` | kena pukul kepala |  | 0,9 / 0,7 / 1,0 / 1,9 |
| `tripo:hit_to_body_01` | kena pukul badan 1 | 1 | 0,9 / 0,2 / 0,9 / 1,7 |
| `tripo:hit_to_body_02` | kena pukul badan 2 |  | 0,9 / 0,2 / 0,8 / 1,8 |
| `tripo:hit_to_stomach` | kena pukul perut |  | 0,8 / 0,2 / 0,8 / 1,7 |
| `tripo:hit_to_side` | kena pukul samping | 1 | 1,1 / 0,3 / 0,8 / 1,7 |
| `tripo:slash` | menebas |  | 0,9 / 0,2 / 1,1 / 1,7 |
| `tripo:box_01` | tinju 1 |  | 1,0 / 0,6 / 0,4 / 1,8 |
| `tripo:box_02` | tinju 2 |  | 1,0 / 0,6 / 0,6 / 1,7 |
| `tripo:box_03` | tinju 3 |  | 0,8 / 0,5 / 0,5 / 1,8 |
| `tripo:front_kick_01` | tendang depan 1 |  | 0,5 / 0,6 / 1,6 / 1,9 · berpindah 0,8 |
| `tripo:front_kick_02` | tendang depan 2 |  | 0,9 / 0,9 / 1,0 / 1,8 |
| `tripo:flee_01` | kabur 1 | 2 | 1,6 / 1,4 / 0,7 / 1,8 |
| `tripo:flee_02` | kabur 2 |  | 10,8 / 0,6 / 0,9 / 2,9 · berpindah 10,3 |
| `tripo:climb` | memanjat naik | 6 | 3,0 / 0,5 / 0,9 / 3,2 · berpindah 2,4 |
| `tripo:jump_down` | lompat turun | 4 | 2,3 / 0,5 / 0,5 / 2,6 · berpindah 1,6 |
| `tripo:defeat_02` | kalah 1 |  | 0,5 / 0,6 / 0,4 / 1,8 |
| `tripo:defeat_03` | kalah 2 (ambruk) |  | 1,2 / 1,1 / 1,8 / 2,0 · berpindah 0,7 |

### Lokomosi

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:walk` | jalan | 23 | 0,5 / 0,3 / 0,3 / 1,8 |
| `tripo:run` | lari | 19 | 0,8 / 0,6 / 0,5 / 1,5 |
| `tripo:swagger` | jalan petantang-petenteng |  | 0,5 / 0,4 / 0,5 / 1,8 |
| `tripo:depressed` | jalan lesu | 11 | 0,9 / 0,5 / 0,5 / 1,8 |
| `tripo:run_upstairs` | lari naik tangga |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:naik_tangga` | naik tangga (jalan) |  | 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 |
| `tripo:turun_tangga` | turun tangga (jalan) |  | 2,0 / 0,2 / 0,5 / 2,8 · berpindah 1,8 |
| `tripo:jalan_mundur` | jalan mundur |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:geser_kiri` | melangkah ke samping kiri |  | 0,2 / 0,2 / 0,5 / 1,7 |
| `tripo:geser_kanan` | melangkah ke samping kanan |  | 0,2 / 0,2 / 0,5 / 1,7 |
| `tripo:belok_kiri` | belok kiri 90° |  | 0,5 / 0,4 / 0,4 / 1,8 |
| `tripo:belok_kanan` | belok kanan 90° |  | 0,4 / 0,4 / 0,5 / 1,8 |
| `tripo:balik_badan` | balik badan 180° |  | 0,5 / 0,4 / 0,5 / 1,8 |
| `tripo:mulai_jalan` | mulai jalan |  | 2,9 / 0,2 / 0,5 / 1,8 · berpindah 2,5 |
| `tripo:berhenti_jalan` | berhenti jalan |  | 2,4 / 0,2 / 0,4 / 1,8 · berpindah 2,2 |
| `tripo:jalan_terseok` | jalan terseok (kaki kanan sakit) | 1 | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:naik_lereng` | mendaki lereng |  | 3,0 / 0,2 / 0,5 / 2,3 · berpindah 2,8 |
| `tripo:turun_lereng` | menuruni lereng |  | 3,1 / 0,2 / 0,5 / 2,7 · berpindah 2,9 |
| `tripo:naik_tangga_tegak` | naik tangga tegak | 3 | 0,5 / 0,2 / 0,3 / 2,6 |
| `tripo:turun_tangga_tegak` | turun tangga tegak | 1 | 0,4 / 0,2 / 0,3 / 2,6 |
| `tripo:lompat_parit` | lompat parit |  | 3,8 / 0,2 / 0,4 / 1,8 · berpindah 3,5 |
| `tripo:merangkak` | merangkak (tangan dan lutut) | 4 | 0,9 / 0,8 / 0,3 / 0,9 |
| `tripo:merayap` | merayap tiarap (tanpa senjata) | 1 | 0,9 / 0,7 / 0,3 / 0,9 |
| `tripo:turn` | berbalik | 1 | 0,6 / 0,9 / 0,7 / 1,7 · berpindah 0,5 |
| `tripo:jump` | lompat | 1 | 0,4 / 0,3 / 0,4 / 2,1 |
| `tripo:flip` | salto |  | 2,8 / 0,2 / 0,7 / 1,8 · berpindah 2,5 |
| `tripo:swim` | berenang | 3 | 1,0 / 0,8 / 0,7 / 0,8 |

### Diam

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:duduk_kursi` | duduk di kursi lalu berdiri | 3 | 0,4 / 0,2 / 0,4 / 1,8 · berpindah 0,3 |
| `tripo:bersila` | duduk bersila lalu berdiri |  | 0,5 / 0,2 / 0,5 / 1,8 |
| `tripo:berlutut` | berlutut satu kaki lalu berdiri | 5 | 0,3 / 0,4 / 0,4 / 1,8 |
| `tripo:bangun_berbaring` | bangun dari berbaring |  | 0,9 / 1,0 / 0,4 / 1,8 · berpindah 0,4 |
| `tripo:berbaring` | berbaring dari berdiri |  | 0,5 / 1,4 / 0,4 / 1,8 · berpindah 0,4 |
| `tripo:tidur` | tidur miring | 1 | 0,5 / 0,2 / 1,0 / 0,5 |
| `tripo:terbaring_luka` | terbaring luka | 1 | 0,8 / 1,0 / 0,4 / 0,7 |
| `tripo:idle` | berdiri diam | 79 | 0,2 / 0,2 / 0,5 / 1,8 |
| `tripo:wait` | menunggu | 3 | 0,3 / 0,2 / 0,4 / 1,8 |
| `tripo:standing_relax` | berdiri santai | 6 | 0,2 / 0,2 / 0,5 / 1,8 |
| `tripo:look_around` | celingak-celinguk | 29 | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:fold_arms` | lipat tangan | 5 | 0,4 / 0,2 / 0,5 / 1,8 |
| `tripo:sit` | duduk | 80 | 0,8 / 0,2 / 0,3 / 1,5 |
| `tripo:scratch` | peregangan |  | 0,9 / 0,5 / 0,6 / 1,8 |

### Emosi

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:angry_01` | marah 1 | 1 | 0,7 / 0,4 / 0,7 / 1,8 |
| `tripo:angry_02` | marah 2 (sambil jalan) |  | 0,7 / 0,6 / 0,4 / 1,8 |
| `tripo:angry_03` | marah 3 | 1 | 0,9 / 0,2 / 0,5 / 1,8 |
| `tripo:frustrated_01` | frustrasi 1 |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:frustrated_02` | frustrasi 2 |  | 0,5 / 0,4 / 0,7 / 1,8 |
| `tripo:complain_01` | mengeluh 1 | 1 | 0,8 / 0,4 / 0,7 / 1,8 |
| `tripo:complain_02` | mengeluh 2 |  | 0,7 / 0,5 / 0,7 / 1,8 |
| `tripo:afraid` | takut | 16 | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:scared_01` | ngeri 1 | 8 | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:scared_02` | ngeri 2 | 3 | 0,4 / 0,2 / 0,3 / 1,7 |
| `tripo:frightened` | kaget ketakutan | 14 | 0,6 / 0,4 / 0,8 / 1,8 |
| `tripo:freaky` | gemetar aneh |  | 0,7 / 0,2 / 0,4 / 1,5 |
| `tripo:cry` | menangis |  | 0,4 / 0,3 / 0,4 / 1,8 |
| `tripo:sob` | tersedu |  | 0,5 / 0,2 / 0,5 / 1,8 |
| `tripo:laugh_01` | tertawa 1 | 1 | 0,9 / 0,2 / 0,6 / 1,8 |
| `tripo:laugh_02` | tertawa 2 |  | 0,8 / 0,4 / 0,7 / 1,8 |
| `tripo:cheer` | bersorak | 7 | 0,6 / 0,3 / 0,7 / 1,8 |
| `tripo:victory_celebration` | rayakan menang | 3 | 0,4 / 0,4 / 0,6 / 1,8 |
| `tripo:clap` | tepuk tangan | 5 | 0,5 / 0,2 / 0,3 / 1,8 |

### Sosial

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:salaman_a` | bersalaman (tokoh utama) |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:salaman_b` | bersalaman (pasangan) |  | 0,2 / 0,4 / 0,4 / 1,8 |
| `tripo:serah_terima_a` | serah-terima (tokoh utama) |  | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:serah_terima_b` | serah-terima (pasangan) |  | 0,2 / 0,5 / 0,4 / 1,8 |
| `tripo:menuntun_a` | menuntun (tokoh utama) | 1 | 0,4 / 0,4 / 0,4 / 1,7 |
| `tripo:menuntun_b` | menuntun (pasangan) | 1 | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:memapah_a` | memapah (tokoh utama) | 2 | 0,4 / 0,3 / 0,6 / 1,7 |
| `tripo:memapah_b` | memapah (yang dipapah) | 2 | 0,4 / 0,3 / 0,7 / 1,7 |
| `tripo:bopong_a` | membopong teman luka (tokoh utama) | 1 | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:bopong_b` | dibopong (pasangan) | 1 | 0,3 / 0,7 / 0,9 / 1,4 |
| `tripo:agree` | mengangguk setuju | 1 | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:bow` | membungkuk hormat |  | 0,9 / 0,2 / 0,4 / 1,8 |
| `tripo:greet_01` | menyapa 1 (sambil jalan) | 12 | 0,6 / 0,3 / 0,4 / 1,8 |
| `tripo:greet_02` | menyapa 2 | 5 | 0,6 / 0,2 / 0,5 / 1,8 |
| `tripo:greet_03` | menyapa 3 |  | 0,7 / 0,2 / 0,5 / 1,8 |
| `tripo:greet_04` | menyapa 4 (sambil jalan) |  | 0,6 / 0,3 / 0,7 / 1,8 |
| `tripo:wave_goodbye_01` | dadah 1 (duduk) | 1 | 0,7 / 0,2 / 0,3 / 1,5 |
| `tripo:wave_goodbye_02` | dadah 2 |  | 1,9 / 0,3 / 0,8 / 1,8 · berpindah 1,7 |
| `tripo:hug` | berpelukan |  | 0,5 / 0,5 / 1,2 / 1,8 · berpindah 0,6 |
| `tripo:heart_pose` | pose hati |  | 0,5 / 0,2 / 0,9 / 1,8 |
| `tripo:make_a_call_01` | menelepon 1 (duduk) | 2 | 0,5 / 0,2 / 0,3 / 1,5 |
| `tripo:make_a_call_02` | menelepon 2 | 3 | 0,5 / 0,3 / 0,6 / 1,8 |
| `tripo:play_mobile_game` | main HP (duduk) | 2 | 0,7 / 0,2 / 0,3 / 1,5 |
| `tripo:play_video_game` | main gim (duduk) |  | 0,7 / 0,2 / 0,5 / 1,5 |
| `tripo:cast_a_spell` | merapal mantra |  | 0,9 / 0,6 / 0,5 / 1,8 |

### Pintu & benda

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:ketuk_pintu` | mengetuk pintu |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:dorong_pintu` | mendorong pintu |  | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:tarik_pintu` | menarik pintu |  | 0,5 / 0,5 / 0,4 / 1,8 · berpindah 0,5 |
| `tripo:ambil_lantai` | mengambil benda dari lantai | 1 | 0,7 / 0,2 / 0,4 / 1,8 |
| `tripo:taruh_meja` | menaruh benda di meja |  | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:minum` | minum dari botol | 1 | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:makan` | makan dari mangkuk |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:baca_surat` | membaca surat |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:tunjuk_peta` | menunjuk peta di meja |  | 0,7 / 0,2 / 0,4 / 1,8 |
| `tripo:dorong_gerobak` | mendorong gerobak | 1 | 0,6 / 0,3 / 0,4 / 1,7 |
| `tripo:tarik_gerobak` | menarik gerobak |  | 0,4 / 0,3 / 0,5 / 1,7 |
| `tripo:angkat_peti_a` | mengangkat peti berdua (tokoh utama) | 1 | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:angkat_peti_b` | mengangkat peti berdua (pasangan) |  | 0,2 / 0,6 / 0,4 / 1,8 |

### Kendaraan & hewan

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:naik_jip` | naik jip (sisi sopir) | 1 | 0,6 / 0,2 / 1,2 / 2,1 · berpindah 0,8 |
| `tripo:turun_jip` | turun dari jip (sisi sopir) |  | 0,7 / 0,2 / 1,0 / 2,1 · berpindah 0,8 |
| `tripo:menyetir` | menyetir jip |  | 0,7 / 0,2 / 0,4 / 1,8 |
| `tripo:berkuda` | berkuda (jalan) |  | 0,4 / 0,2 / 0,4 / 2,9 |
| `tripo:berunta` | naik unta (jalan) |  | 0,4 / 0,2 / 0,5 / 3,4 |
| `tripo:mendayung` | mendayung sampan |  | 0,8 / 0,2 / 0,3 / 1,6 |

### Ngobrol

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:mengangguk` | mengangguk |  | 0,2 / 0,2 / 0,4 / 1,8 |
| `tripo:menggeleng` | menggeleng | 1 | 0,2 / 0,2 / 0,4 / 1,8 |
| `tripo:berpikir` | berpikir |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:berbisik` | berbisik |  | 0,5 / 0,2 / 0,5 / 1,8 |
| `tripo:berdebat` | berdebat |  | 0,6 / 0,2 / 0,3 / 1,8 |
| `tripo:menunjuk_arah` | menunjuk arah | 3 | 0,3 / 0,2 / 0,7 / 1,8 |
| `tripo:bicara_tangan` | bicara sambil berisyarat | 1 | 0,6 / 0,2 / 0,3 / 1,8 |

### Kerja

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:memalu` | memalu paku |  | 0,6 / 0,2 / 0,3 / 1,7 |
| `tripo:menggergaji` | menggergaji |  | 0,6 / 0,2 / 0,4 / 1,7 |
| `tripo:menimba` | menimba air |  | 0,6 / 0,2 / 0,2 / 1,8 |
| `tripo:memancing` | memancing |  | 0,5 / 0,2 / 0,3 / 1,8 |
| `tripo:shovel` | menyekop | 1 | 1,2 / 0,3 / 0,7 / 1,7 · berpindah 0,6 |
| `tripo:dig` | menggali | 1 | 0,9 / 0,3 / 0,4 / 0,9 |
| `tripo:chop` | membacok / menebang | 4 | 0,9 / 0,2 / 0,6 / 1,7 |
| `tripo:lift_heavy` | angkat beban berat | 12 | 3,5 / 0,4 / 0,9 / 1,8 · berpindah 3,2 |

### Gerak naskah 055–059

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:gendong_a` | menggendong di punggung (tokoh utama) |  | 0,6 / 0,2 / 0,4 / 1,6 |
| `tripo:gendong_b` | digendong (pasangan) |  | 0,7 / 0,2 / 0,4 / 2,0 |
| `tripo:angkat_tangan` | berdiri mengangkat tangan | 4 | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:mengecat` | mengecat | 2 | 0,6 / 0,2 / 0,3 / 1,8 |
| `tripo:menahan_dahan` | menahan dahan |  | 0,4 / 0,2 / 0,3 / 1,7 |
| `tripo:bercukur` | bercukur |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:balut_a` | membalut luka (tokoh utama) | 2 | 0,7 / 0,2 / 0,2 / 1,4 |
| `tripo:balut_b` | dibalut (pasangan) | 2 | 0,2 / 0,6 / 0,3 / 1,5 |
| `tripo:ambang_a` | melangkahi ambang pintu lalu ditarik balik (tokoh utama) |  | 1,0 / 0,2 / 0,5 / 1,8 · berpindah 0,4 |
| `tripo:ambang_b` | menarik balik (pasangan) |  | 0,7 / 0,3 / 0,4 / 1,8 |
| `tripo:tarik_air_a` | menarik orang dari air (tokoh utama) |  | 0,8 / 0,2 / 0,4 / 2,5 |
| `tripo:tarik_air_b` | ditarik dari air (pasangan) |  | 0,3 / 0,5 / 0,6 / 1,9 |
| `tripo:kemudi_a` | menarik kemudi bersama (pilot) |  | 0,6 / 0,2 / 0,2 / 1,6 |
| `tripo:kemudi_b` | ikut menarik kemudi (penolong kanan) |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:kemudi_c` | ikut menarik kemudi (penolong kiri) |  | 0,5 / 0,2 / 0,5 / 1,7 |

### Menolong dan mengusung

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:usung_tandu_a` | mengusung tandu (depan) |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:usung_tandu_b` | mengusung tandu (belakang) |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:usung_tandu_c` | diusung di tandu |  | 0,7 / 1,0 / 0,3 / 1,2 |
| `tripo:tarik_rakit_a` | menarik orang ke rakit | 1 | 0,7 / 0,2 / 0,6 / 2,1 |
| `tripo:tarik_rakit_b` | ditarik ke rakit |  | 0,5 / 0,7 / 0,4 / 1,8 |
| `tripo:bertahan_rakit_a` | bertahan di rakit (di atas) |  | 0,7 / 0,2 / 0,6 / 2,1 |
| `tripo:bertahan_rakit_b` | bertahan di rakit (di air) |  | 0,4 / 0,7 / 0,2 / 1,8 |
| `tripo:tarik_celah_a` | menarik orang di celah sempit (tiarap) | 1 | 1,1 / 0,9 / 0,6 / 0,4 |
| `tripo:tarik_celah_b` | ditarik di celah sempit sambil memeluk bom | 1 | 0,8 / 1,0 / 0,3 / 0,6 |
| `tripo:tarik_kokpit_a` | menarik orang dari kokpit (gagal) |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:tarik_kokpit_b` | terjepit di kokpit |  | 0,4 / 0,3 / 0,6 / 1,7 |
| `tripo:angkat_perahu_a` | mengangkat orang ke perahu (bahu) |  | 0,9 / 0,2 / 0,4 / 1,7 · berpindah 0,4 |
| `tripo:angkat_perahu_b` | mengangkat orang ke perahu (lutut) |  | 0,9 / 0,2 / 0,4 / 1,7 · berpindah 0,4 |
| `tripo:angkat_perahu_c` | diangkat ke perahu |  | 0,8 / 0,3 / 1,0 / 1,4 · berpindah 0,4 |
| `tripo:tutup_bambu_a` | menutup orang dengan bambu |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:tutup_bambu_b` | berbaring di perahu |  | 0,4 / 0,3 / 1,0 / 0,9 |
| `tripo:tarik_palka_a` | menarik teman masuk palka |  | 0,4 / 0,2 / 0,5 / 2,6 |
| `tripo:tarik_palka_b` | ditarik masuk palka |  | 0,2 / 0,9 / 0,6 / 2,9 · berpindah 0,4 |
| `tripo:oper_peluru_a` | mengoper peluru meriam (berantai) | 1 | 0,5 / 0,2 / 0,5 / 1,7 |
| `tripo:oper_peluru_b` | mengoper peluru meriam (selang-seling) | 1 | 0,6 / 0,2 / 0,5 / 1,7 |
| `tripo:oper_botol_a` | mengoper botol (berantai) | 1 | 0,4 / 0,2 / 0,7 / 1,7 |
| `tripo:oper_botol_b` | mengoper botol (selang-seling) | 1 | 0,4 / 0,2 / 0,7 / 1,7 |
| `tripo:jabat_duduk_a` | berjabat tangan sambil duduk |  | 0,6 / 0,2 / 0,4 / 1,6 |
| `tripo:jabat_duduk_b` | berjabat tangan sambil duduk (pasangan) |  | 0,2 / 0,6 / 0,4 / 1,6 |

### Tiarap dan ruang sempit

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:tembak_tiarap` | tiarap menembak senapan mesin ringan |  | 0,9 / 0,9 / 0,3 / 0,6 |
| `tripo:tembak_tiarap_turun` | berhenti menembak, kepala turun ke lengan | 1 | 1,0 / 0,9 / 0,3 / 0,6 |
| `tripo:merayap_celah` | merayap di celah 60 cm | 1 | 1,0 / 0,9 / 0,4 / 0,4 |
| `tripo:sembunyi_diam` | tiarap bersembunyi, radio di dada |  | 0,9 / 0,9 / 0,3 / 0,7 |
| `tripo:sembunyi_menoleh` | tiarap bersembunyi, menoleh |  | 0,9 / 0,9 / 0,3 / 0,7 |
| `tripo:sembunyi_angkat` | radio dari dada ke mulut |  | 0,9 / 0,9 / 0,3 / 0,6 |
| `tripo:sembunyi_bisik` | tiarap berbisik ke radio |  | 1,0 / 0,9 / 0,3 / 0,6 |
| `tripo:sembunyi_turun` | radio dari mulut ke dada |  | 0,9 / 0,9 / 0,3 / 0,6 |
| `tripo:bertahan_rel` | terluka, bertahan di rel | 1 | 0,9 / 0,5 / 0,4 / 1,1 |

### Parasut

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:gantung_parasut` | tergantung di parasut |  | 0,4 / 0,2 / 0,6 / 2,4 |
| `tripo:gantung_derek` | tergantung di tali derek helikopter |  | 0,5 / 0,2 / 0,3 / 2,4 |
| `tripo:lompat_pintu` | melompat dari pintu pesawat |  | 2,8 / 0,2 / 0,6 / 1,4 · berpindah 1,9 |
| `tripo:lepas_parasut` | melepas parasut lalu lari |  | 2,2 / 0,2 / 0,4 / 1,7 · berpindah 1,7 |

### Hentakan

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:hempas_samping` | terhempas ke dinding di samping |  | 0,5 / 0,2 / 0,9 / 1,8 · berpindah 0,5 |
| `tripo:hempas_belakang` | terhempas ke dinding di belakang |  | 0,4 / 1,0 / 0,5 / 1,7 · berpindah 0,6 |
| `tripo:hempas_angkat` | terangkat dari lantai lalu jatuh berlutut |  | 1,4 / 0,3 / 0,7 / 1,9 · berpindah 0,4 |
| `tripo:sentak_kursi` | tersentak ke depan di kursi bersabuk |  | 0,8 / 0,2 / 0,4 / 1,6 |
| `tripo:angkat_kursi` | terangkat dari kursi lalu terbanting duduk |  | 0,5 / 0,2 / 0,4 / 1,7 |

### Kerja di kapal

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:isi_laras` | mengisi laras meriam |  | 0,8 / 0,2 / 0,4 / 1,7 · berpindah 0,4 |
| `tripo:turunkan_bom_a` | menurunkan bom dengan tali (orang kanan) |  | 0,5 / 0,2 / 0,3 / 1,6 |
| `tripo:turunkan_bom_b` | menurunkan bom dengan tali (orang kiri) |  | 0,5 / 0,2 / 0,3 / 1,6 |
| `tripo:tarik_kabel_kanan` | menarik kabel bersama (kabel di kanan badan) |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:tarik_kabel_kiri` | menarik kabel bersama (kabel di kiri badan) |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:tahan_pintu_bahu` | menahan pintu kedap dengan bahu |  | 0,4 / 0,4 / 0,5 / 1,6 |
| `tripo:tutup_palka` | menutup palka dari tangga lalu memutar rodanya |  | 0,5 / 0,3 / 0,3 / 2,5 |
| `tripo:dayung_kayak` | mendayung kayak menghadap depan |  | 0,7 / 0,2 / 0,4 / 1,3 |
| `tripo:dayung_sampan` | mendayung sampan menghadap depan |  | 0,7 / 0,2 / 0,3 / 1,4 |
| `tripo:tempel_peledak_a` | menahan kayak ke lambung kapal |  | 0,7 / 0,2 / 0,6 / 1,8 |
| `tripo:tempel_peledak_b` | menempelkan peledak dari kayak |  | 0,7 / 0,2 / 0,5 / 1,8 |
| `tripo:putar_kapstan` | memutar kapstan sambil berjalan melingkar |  | 1,8 / 1,8 / 1,8 / 1,6 |
| `tripo:lempar_tali` | melempar gulungan tali |  | 0,8 / 0,4 / 0,5 / 1,8 |

### Senjata dan salju

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:ganti_sabuk` | mengganti sabuk peluru lalu mengokang |  | 0,6 / 0,3 / 0,4 / 1,4 |
| `tripo:isi_magasin` | memasukkan magasin senapan |  | 0,6 / 0,2 / 0,3 / 1,7 |
| `tripo:raih_senapan` | meraih senapan dari tanah lalu siap tembak |  | 1,0 / 0,2 / 0,4 / 1,8 |
| `tripo:taruh_senapan` | meletakkan senapan di tanah |  | 1,0 / 0,2 / 0,4 / 1,8 |
| `tripo:timbun_salju` | menimbun salju dengan dua tangan |  | 0,8 / 0,3 / 0,3 / 1,1 |

### Awak tank dan peluncur

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:jatuh_pingsan` | duduk lalu jatuh pingsan |  | 0,8 / 0,2 / 0,4 / 1,2 |
| `tripo:runduk_kaget` | merunduk kaget tanpa senapan |  | 0,6 / 0,2 / 0,5 / 1,8 |
| `tripo:duduk_pingsan` | duduk terkulai pingsan, ikut terguncang |  | 0,8 / 0,2 / 0,3 / 1,1 |
| `tripo:kendali_macet` | memaksa kendali meriam yang macet |  | 0,8 / 0,2 / 0,2 / 1,1 |
| `tripo:guncang_bahu_b` | pingsan di kursi, bahunya diguncang teman |  | 0,8 / 0,2 / 0,3 / 1,1 |
| `tripo:raih_lantai_duduk` | duduk condong meraih benda di lantai, tidak sampai |  | 0,8 / 0,2 / 0,5 / 1,2 |
| `tripo:bidik_peluncur` | membidik dengan peluncur roket di bahu |  | 0,4 / 0,3 / 0,3 / 1,7 |
| `tripo:guncang_bahu_a` | mengguncang bahu teman di kursi sebelah |  | 0,8 / 0,2 / 0,5 / 1,2 |
| `tripo:tarik_kaki_jepit` | duduk menarik kaki kanan yang terjepit |  | 0,8 / 0,2 / 0,4 / 1,2 |
| `tripo:angkat_peluncur` | mengangkat peluncur roket dari tanah ke bahu |  | 0,9 / 0,2 / 0,4 / 1,8 |

### Terlempar dan melompat

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:terangkat_berlutut` | terangkat dari lantai lalu jatuh berlutut | 1 | 0,8 / 0,4 / 0,6 / 2,0 |
| `tripo:terhempas_samping` | terhempas ke dinding di samping | 1 | 0,6 / 0,2 / 0,7 / 1,8 · berpindah 0,4 |
| `tripo:terhempas_belakang` | terhempas ke dinding di belakang | 1 | 0,4 / 0,8 / 0,7 / 1,8 · berpindah 0,5 |
| `tripo:lompat_ambang` | melompat dari pintu pesawat | 1 | 2,2 / 0,2 / 0,5 / 1,5 · berpindah 1,4 |

### Olahraga

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:warm_up` | pemanasan |  | 0,9 / 0,6 / 0,9 / 1,8 |
| `tripo:press-up` | push-up | 1 | 1,0 / 0,8 / 0,4 / 0,9 |
| `tripo:cross_body_crunch` | sit-up silang |  | 0,9 / 0,7 / 0,5 / 1,0 |
| `tripo:jump_rope_01` | lompat tali 1 |  | 0,5 / 0,5 / 1,0 / 1,9 · berpindah 0,4 |
| `tripo:jump_rope_02` | lompat tali 2 |  | 0,5 / 0,7 / 0,6 / 1,8 |
| `tripo:football_pass` | umpan bola |  | 0,9 / 0,2 / 1,9 / 1,8 · berpindah 1,3 |
| `tripo:football_save` | kiper menyelamatkan bola |  | 3,4 / 0,2 / 0,9 / 1,8 · berpindah 3,1 |
| `tripo:football_catch` | kiper menangkap bola | 1 | 0,8 / 0,2 / 0,8 / 2,1 · berpindah 0,6 |
| `tripo:dribble` | menggiring bola basket |  | 1,8 / 0,9 / 1,7 / 1,7 · berpindah 1,7 |
| `tripo:crossover_dribble` | giring silang basket |  | 0,8 / 0,3 / 0,8 / 1,7 · berpindah 0,6 |
| `tripo:basketball_shot` | tembakan basket |  | 2,6 / 0,2 / 0,5 / 1,9 · berpindah 2,2 |
| `tripo:volleyball` | voli |  | 1,9 / 1,0 / 0,6 / 2,0 · berpindah 1,2 |
| `tripo:pitch_baseball` | lempar bisbol |  | 1,1 / 0,6 / 0,6 / 1,8 · berpindah 0,4 |
| `tripo:golf` | golf |  | 0,5 / 0,5 / 0,6 / 1,8 |
| `tripo:surf` | berselancar |  | 0,8 / 0,5 / 0,7 / 1,5 |

### Tari & nyanyi

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:dance_01` | joget 1 |  | 1,2 / 0,9 / 1,4 / 1,8 |
| `tripo:dance_02` | joget 2 |  | 0,5 / 0,8 / 0,8 / 1,8 · berpindah 0,5 |
| `tripo:dance_03` | joget 3 |  | 0,8 / 0,6 / 1,0 / 1,8 |
| `tripo:dance_04` | joget 4 |  | 0,6 / 0,2 / 0,8 / 1,8 |
| `tripo:dance_05` | joget 5 |  | 0,6 / 0,3 / 0,6 / 1,7 |
| `tripo:dance_06` | joget 6 |  | 0,5 / 0,4 / 0,5 / 1,8 |
| `tripo:sing_01` | menyanyi 1 |  | 0,6 / 0,6 / 0,8 / 1,8 |
| `tripo:sing_02` | menyanyi 2 |  | 1,1 / 0,6 / 1,0 / 1,8 · berpindah 0,9 |
| `tripo:sing_03` | menyanyi 3 |  | 1,6 / 0,6 / 1,0 / 1,8 · berpindah 1,4 |
| `tripo:sing_04` | menyanyi 4 |  | 0,7 / 0,3 / 0,7 / 1,8 |

Kolom "Dipakai" = berapa kali muncul di `tentara.json` semua episode. Yang kosong belum pernah dicoba: periksa dulu di galeri sebelum memutar tulang sendiri.
