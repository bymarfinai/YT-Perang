# Pustaka gerak untuk tentara stok (jalur motion)

Dibuat otomatis oleh `motion/tools/pustaka-gerak.py`, jangan diedit tangan. **Pilih gerak dari sini dulu.** Memutar tulang sendiri hanya untuk yang benar-benar tidak ada, dan sebisa mungkin lewat `motion/kit/raih.js`.

Ketemu 27 Des 2026: 039–053 hanya memakai 57 dari 145 gerak yang ada (`tripo:sit` saja 48 kali), lalu tiap episode masih memutar tulang sendiri sekitar 20 kali. Hasilnya gerak kaku dan mirip di semua episode.

## Cara memakai

Di `motion/episodes/<EP>/tentara.json`, bagian `klip`: `"namaku": ["<klip>", dari, sampai, "<raut>", fps, {opsi}]`. Contoh lengkap: `motion/episodes/053-buang-ly/tentara.json`, `042-old-666/tentara.json`. Cara memutar di adegan: kepala `motion/kit/tentara.js` (`A.pose`, `A.jalan`, `A.maju`, `campur` untuk menyambung dua klip).
- `sampai` = 0: klip berulang (jalan, lari, diam). Isi detik akhir untuk gerak sekali jalan.
- Opsi `{duduk: {...}}` untuk `tripo:sit` (jok, setir, tuas), `{pegang: {tangan: [...], kerja}}` untuk orang berdiri yang memegang alat. Rinciannya di kepala `tools/tripo/panggang-tokoh.cjs`.
- Tangan menggenggam benda di adegan: `pegang()`; badan membungkuk `tekuk()`; kepala `nunduk()`; kaki di anak tangga `pijak()`; merangkak `rangkak()`. Semua di kepala `motion/kit/raih.js`.
- Melihat geraknya: `node tools/tripo/galeri-tripo.mjs --tambahan --perang` → `dist/gerak-tripo.html`. Aturan dan jebakan: `docs/GERAK-3D.md`.

## Gerak bersenjata (`⚔nama`)

Senapan sudah menempel di tangan, kaki menapak, anti-tembus sudah beres.

| Klip | Keterangan | Dipakai |
|---|---|---|
| `⚔berdiri-siaga` | Berdiri jaga, laras ke bawah. | 3 |
| `⚔berdiri-sandang` | Berdiri, senapan menyilang di dada. |  |
| `⚔berdiri-bidik` | Berdiri membidik. | 6 |
| `⚔berdiri-tembak` | Berdiri menembak satu-satu. | 3 |
| `⚔awas-sekeliling` | Menoleh waspada sambil siaga. |  |
| `⚔angkat-bidik-tembak` | Dari siaga: angkat, bidik, tembak, turun lagi. |  |
| `⚔kuda-kuda-bidik` | Kuda-kuda tempur, membidik. | 2 |
| `⚔kuda-kuda-tembak` | Kuda-kuda tempur, menembak. | 1 |
| `⚔tembak-cepat` | Tembakan beruntun cepat. |  |
| `⚔tembak-pinggul` | Menembak dari pinggul. | 2 |
| `⚔patroli` | Jalan patroli, laras ke bawah. |  |
| `⚔patroli-bidik` | Maju pelan sambil membidik. |  |
| `⚔maju-tembak` | Maju sambil menembak. | 1 |
| `⚔serbu-tembak-pinggul` | Maju cepat menembak dari pinggul. |  |
| `⚔jalan-sandang` | Jalan tegap, senapan di dada. | 1 |
| `⚔baris-sandang` | Baris-berbaris bersenjata. |  |
| `⚔mengendap-siaga` | Mengendap merunduk, senapan siap. |  |
| `⚔mengendap-bidik` | Mengendap sambil membidik. | 1 |
| `⚔mundur-tembak` | Mundur sambil menembak (tembakan perlindungan). |  |
| `⚔geser-bidik` | Melangkah ke samping sambil membidik. |  |
| `⚔takut-siaga` | Maju ragu-ragu, senapan dipeluk. |  |
| `⚔pincang-siaga` | Prajurit terluka tetap membawa senapan. | 2 |
| `⚔lari-sandang` | Lari kecil, senapan di dada. |  |
| `⚔lari-siaga` | Lari kecil, laras ke bawah. | 5 |
| `⚔sprint-sandang` | Lari kencang membawa senapan. | 1 |
| `⚔mulai-lari-sandang` | Dari diam langsung lari, senapan diangkat ke dada. |  |
| `⚔lari-berhenti-bidik` | Lari, berhenti, langsung membidik. |  |
| `⚔lompat-rintangan-sandang` | Melompati rintangan sambil membawa senapan. |  |
| `⚔merunduk-siaga` | Merunduk berlindung, senapan siap. | 6 |
| `⚔merunduk-bidik` | Merunduk lalu membidik. | 5 |
| `⚔jongkok-bidik` | Turun jongkok lalu membidik. |  |
| `⚔jongkok-tembak` | Turun jongkok lalu menembak. |  |
| `⚔tiarap-bidik` | Menjatuhkan diri tiarap lalu membidik. |  |
| `⚔tiarap-tembak` | Tiarap lalu menembak. |  |
| `⚔tripo-patroli` | walk · patroli | 7 |
| `⚔tripo-jalan-sandang` | walk · jalan-sandang | 3 |
| `⚔tripo-lari-sandang` | run · sprint-sandang | 1 |
| `⚔tripo-diam-siaga` | idle · berdiri-siaga | 1 |
| `⚔tripo-celingukan-siaga` | look_around · berdiri-siaga |  |
| `⚔tripo-menunggu-sandang` | wait · berdiri-sandang | 1 |
| `⚔tripo-balik-siaga` | turn · berdiri-siaga |  |
| `⚔tripo-kaget-mundur` | frightened · {'nama': 'kaget, mundur selangkah', 'catatan': 'kaget (siaga, senapan ditarik | 2 |
| `⚔tripo-kaget-merunduk` | afraid · {'nama': 'kaget, merunduk', 'catatan': 'kaget (siaga, senapan ditarik ke dada, si | 3 |
| `⚔tripo-takut-sandang` | scared_01 · {'nama': 'ketakutan, senapan didekap', 'catatan': 'sandang', 'sikap': 'sandang |  |

Kaget sambil memegang senapan (`⚔tripo-kaget-*`, disetujui user): `docs/GERAK-3D.md` bagian "Kaget sambil pegang senapan".

## Gerak tanpa senjata (`tripo:nama`)

### Aksi & kena serang

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:fire` | tembak (diam) |  |
| `tripo:shoot` | maju lalu menembak jongkok | 8 |
| `tripo:dive` | terjun berguling | 2 |
| `tripo:fall` | jatuh roboh | 3 |
| `tripo:hurt` | kesakitan (duduk di tanah) | 3 |
| `tripo:hit_to_head` | kena pukul kepala |  |
| `tripo:hit_to_body_01` | kena pukul badan 1 | 1 |
| `tripo:hit_to_body_02` | kena pukul badan 2 |  |
| `tripo:hit_to_stomach` | kena pukul perut |  |
| `tripo:hit_to_side` | kena pukul samping |  |
| `tripo:slash` | menebas |  |
| `tripo:box_01` | tinju 1 |  |
| `tripo:box_02` | tinju 2 |  |
| `tripo:box_03` | tinju 3 |  |
| `tripo:front_kick_01` | tendang depan 1 |  |
| `tripo:front_kick_02` | tendang depan 2 |  |
| `tripo:flee_01` | kabur 1 | 2 |
| `tripo:flee_02` | kabur 2 |  |
| `tripo:climb` | memanjat naik | 5 |
| `tripo:jump_down` | lompat turun | 1 |
| `tripo:defeat_02` | kalah 1 |  |
| `tripo:defeat_03` | kalah 2 (ambruk) |  |

### Lokomosi

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:walk` | jalan | 11 |
| `tripo:run` | lari | 11 |
| `tripo:swagger` | jalan petantang-petenteng |  |
| `tripo:depressed` | jalan lesu | 10 |
| `tripo:run_upstairs` | lari naik tangga |  |
| `tripo:turn` | berbalik |  |
| `tripo:jump` | lompat | 1 |
| `tripo:flip` | salto |  |
| `tripo:swim` | berenang | 3 |

### Diam

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:idle` | berdiri diam | 30 |
| `tripo:wait` | menunggu | 2 |
| `tripo:standing_relax` | berdiri santai | 4 |
| `tripo:look_around` | celingak-celinguk | 16 |
| `tripo:fold_arms` | lipat tangan | 4 |
| `tripo:sit` | duduk | 51 |
| `tripo:scratch` | peregangan |  |

### Emosi

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:angry_01` | marah 1 |  |
| `tripo:angry_02` | marah 2 (sambil jalan) |  |
| `tripo:angry_03` | marah 3 |  |
| `tripo:frustrated_01` | frustrasi 1 |  |
| `tripo:frustrated_02` | frustrasi 2 |  |
| `tripo:complain_01` | mengeluh 1 | 1 |
| `tripo:complain_02` | mengeluh 2 |  |
| `tripo:afraid` | takut | 10 |
| `tripo:scared_01` | ngeri 1 | 6 |
| `tripo:scared_02` | ngeri 2 |  |
| `tripo:frightened` | kaget ketakutan | 9 |
| `tripo:freaky` | gemetar aneh |  |
| `tripo:cry` | menangis |  |
| `tripo:sob` | tersedu |  |
| `tripo:laugh_01` | tertawa 1 |  |
| `tripo:laugh_02` | tertawa 2 |  |
| `tripo:cheer` | bersorak | 5 |
| `tripo:victory_celebration` | rayakan menang | 3 |
| `tripo:clap` | tepuk tangan | 4 |

### Sosial

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:agree` | mengangguk setuju |  |
| `tripo:bow` | membungkuk hormat |  |
| `tripo:greet_01` | menyapa 1 (sambil jalan) | 11 |
| `tripo:greet_02` | menyapa 2 | 3 |
| `tripo:greet_03` | menyapa 3 |  |
| `tripo:greet_04` | menyapa 4 (sambil jalan) |  |
| `tripo:wave_goodbye_01` | dadah 1 (duduk) | 1 |
| `tripo:wave_goodbye_02` | dadah 2 |  |
| `tripo:hug` | berpelukan |  |
| `tripo:heart_pose` | pose hati |  |
| `tripo:make_a_call_01` | menelepon 1 (duduk) | 2 |
| `tripo:make_a_call_02` | menelepon 2 | 2 |
| `tripo:play_mobile_game` | main HP (duduk) | 2 |
| `tripo:play_video_game` | main gim (duduk) |  |
| `tripo:cast_a_spell` | merapal mantra |  |

### Kerja

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:shovel` | menyekop |  |
| `tripo:dig` | menggali |  |
| `tripo:chop` | membacok / menebang | 2 |
| `tripo:lift_heavy` | angkat beban berat | 11 |

### Olahraga

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:warm_up` | pemanasan |  |
| `tripo:press-up` | push-up | 1 |
| `tripo:cross_body_crunch` | sit-up silang |  |
| `tripo:jump_rope_01` | lompat tali 1 |  |
| `tripo:jump_rope_02` | lompat tali 2 |  |
| `tripo:football_pass` | umpan bola |  |
| `tripo:football_save` | kiper menyelamatkan bola |  |
| `tripo:football_catch` | kiper menangkap bola | 1 |
| `tripo:dribble` | menggiring bola basket |  |
| `tripo:crossover_dribble` | giring silang basket |  |
| `tripo:basketball_shot` | tembakan basket |  |
| `tripo:volleyball` | voli |  |
| `tripo:pitch_baseball` | lempar bisbol |  |
| `tripo:golf` | golf |  |
| `tripo:surf` | berselancar |  |

### Tari & nyanyi

| Klip | Gerak | Dipakai |
|---|---|---|
| `tripo:dance_01` | joget 1 |  |
| `tripo:dance_02` | joget 2 |  |
| `tripo:dance_03` | joget 3 |  |
| `tripo:dance_04` | joget 4 |  |
| `tripo:dance_05` | joget 5 |  |
| `tripo:dance_06` | joget 6 |  |
| `tripo:sing_01` | menyanyi 1 |  |
| `tripo:sing_02` | menyanyi 2 |  |
| `tripo:sing_03` | menyanyi 3 |  |
| `tripo:sing_04` | menyanyi 4 |  |

Kolom "Dipakai" = berapa kali muncul di `tentara.json` semua episode. Yang kosong belum pernah dicoba: periksa dulu di galeri sebelum memutar tulang sendiri.
