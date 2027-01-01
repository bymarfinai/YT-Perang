# Panduan membuat episode motion (satu-satunya, baca utuh)

Semua aturan membuat episode ada di sini (disatukan 27 Des 2026 dari enam berkas; aslinya di `motion/arsip/`, tidak berlaku lagi).
**Kalau dokumen lain berbeda dengan ini, ini yang benar.** Pelajaran baru ditulis di bagian yang cocok di sini, bukan di berkas baru dan bukan di chat. **Berlaku untuk semua episode yang dikerjakan dari sekarang**, tanpa batas nomor; yang dikecualikan hanya episode lama di `motion/episode-lama.txt`. Diperiksa `motion/tools/cek-resep.py`: `mulai.sh` dan `gerbang.sh` berhenti kalau belum dibaca utuh.
Cara user memakainya: buka sesi baru, tulis "kerjakan 0NN, ikuti motion/PANDUAN.md". **Satu episode = satu sesi baru**, lalu berhenti sesudah pratinjaunya ditunjukkan.

| § | Isi | § | Isi |
|---|---|---|---|
| 1 | Mulai: container dan bacaan | 8 | Dunia, benda, dan efek |
| 2 | Aturan tetap | 9 | Jam yang habis dan gerak lambat |
| 3 | Urutan kerja | 10 | Suara |
| 4 | `rencana.md` | 11 | Ending |
| 5 | Menggambarkan adegan | 12 | Gerbang dan ukuran adegan bagus |
| 6 | Sudut kamera | 13 | Pengecekan |
| 7 | Orang, tangan, dan tembus | 14–15 | Jebakan; selesai dan revisi |

## 1. Mulai

**Siapkan container (sekali)**
1. Skill motion-format. Kalau `~/.claude/skills/motion-format` belum ada, ambil titipan privat user: alat `mcp__claude-artifacts__read_file`, slug `c8d1bdca-0d61-4083-9deb-f058c70fff0a`, `paths: ["mf.txt"]`. Berkasnya tersimpan di scratchpad; lalu:
   `mkdir -p ~/.claude/skills && base64 -d <mf.txt> > /tmp/mf.zip && unzip -qo /tmp/mf.zip -d ~/.claude/skills/ && rm /tmp/mf.zip`
   Hanya bisa dibuka dari akun user. Isi skill tidak pernah masuk repo, chat, atau perintah untuk asisten lain.
2. `motion/tools/siap-alat.sh`
3. **Jangan `npm install` di repo**: itu memasang Playwright versi lain dan semua alat potret mati.

**Yang dibaca, sebelum menulis rencana**
| Baca | Untuk |
|---|---|
| berkas ini, utuh | semua aturan |
| `qa/contoh-adegan/patokan-*.jpg` (empat gambar), `banding.jpg` | wujud nilai 9; yang disetujui lawan yang kurang |
| skill motion-format: **panggil lewat alat Skill**, lalu baca `references/gaya/sejarah-3d.md` di folder skill-nya, utuh | rasa Sejarah 3D Sinematik. Kalau bertentangan dengan repo ini, repo yang menang |
| `motion/POLA-9.md`, utuh (wajib) | kesalahan yang berulang, perbaikan yang terbukti, contoh bernilai 2 |
| `episodes/<EP>/LEMBAR.md`; kalau tidak ada: bagiannya di `docs/NASKAH-*.md` | naskah, jam yang habis, fakta, catatan khusus |
| `qa/eps<NNN>/ASET-<NNN>.md` + `lembar.jpg` | benda per adegan, titik ujung laras, tempat berdiri |
| `motion/SUDUT.md` | sudut khas yang sudah terpakai |
| `motion/PUSTAKA-GERAK.md`, dan daftar sudut di `motion/LEMBAR-KIT.md` bagian Kamera | memilih gerak dan shot yang sudah ada |

`katalog/KATALOG.md` dicari, tidak dibaca utuh. Kalau `LEMBAR-KIT.md` tidak menjawab, contoh kode dicari dengan `grep` (barisnya saja, bukan membuka berkasnya) di `motion/episodes/`: `042-old-666` (udara), `041-tanker-ohio` (laut, geladak), `039-lost-battalion` (hutan, parit), `uji-alam` (tanah, tank, ledakan).

**Langkah persetujuan di alur skill dilewati.** Gaya, naskah, dan suara sudah diputuskan, jadi jangan menunggu user di tengah jalan. **Satu pertanyaan boleh di awal, sebelum rencana:** kalau `LEMBAR.md` bilang panjangnya belum diputuskan, tanya user mau berhenti di kalimat mana, tawarkan 2 pilihan berikut detiknya, dan tunggu jawabannya (10 dari 11 episode dulu dipotong sesudah jadi). Yang ditunjukkan: laporan gerak yang kurang, lembar potret di akhir tahap 1, dan pratinjau akhir. Berhenti di tengah hanya di titik potong memori, atau kalau masih tembus sesudah 2 kali dibetulkan.

## 2. Aturan tetap

**Repo dan biaya**
- Skill motion-format berlisensi: jangan commit kode skill atau zip-nya, sebagian atau seluruhnya. Adegan disimpan sebagai `scene.ed` lewat `simpan.sh`. `index.html`/`scene.html` rakitan jangan dikirim ke luar Claude; artefak privat boleh.
- Commit dan push hanya di branch kerja; tanpa PR atau merge kecuali user meminta. Repo publik: tanpa API key dan data pribadi. `output/`, `dist/`, MP4 tidak di-commit.
- Jangan habiskan kredit ElevenLabs atau Tripo tanpa izin user.
- Jawab user dalam bahasa Indonesia santai.

**Isi video**
- Efek layar (bloom, grain, vignette, tilt-shift) tidak diubah tanpa izin. Kabut, palet, dan cahaya itu isi adegan, boleh diubah.
- Tanpa logo, simbol, bendera, atau lambang. Kendaraan dan seragam generik.
- **Muka tokoh bernama boleh tampil**, juga dari depan (user, 27 Des), kecuali `LEMBAR.md` episodenya melarang. Jangan disembunyikan: di 054 itu menurunkan nilai. Tepat di kata yang menyebut nama atau "he", yang tampil tokohnya sendiri, bukan muka orang lain.
- Luka dan jenazah tidak diperlihatkan, kematian tidak dirayakan, dua pihak dihormati. Fakta di layar = fakta di naskah; angka tidak dikarang.
- **Bahan yang sudah jadi tidak diubah tanpa izin user:** naskah dan suara narator (`episodes/<EP>/voice.mp3`, `words.json`), aset dan tokoh stok yang sudah disetujui, tampilan kit. Sesi tidak memotong naskah sendiri; kalau terlalu panjang, tanya user. Kit boleh ditambah fungsi baru.
- **Pakai yang sudah ada dulu, wajib** (user, 27 Des). Yang benar-benar tidak ada baru dibuat, lalu dipanen (§15).

## 3. Urutan kerja

Dua tahap, dipisah satu kali potong memori (disepakati user, 27 Des 2026, sesudah 055 dibedah: 8 putaran potret karena letak orang dan tangan ditebak, dan memori penuh tiga kali).

**Tahap 1: rencana sampai bentuk kasar**

| # | Langkah | Yang dikerjakan | Selesai kalau |
|---|---|---|---|
| 1 | **Baca sekali** | daftar di §1. Kode kit dan kode episode lama **tidak dibuka** | semua terbaca, tidak diulang |
| 2 | **Rencana** | `rencana.md` (§4): lima keputusan besar, bagi naskah jadi adegan (isinya tidak dipotong), kejadian awal → akhir, shot, orang dan geraknya, benda di tangan, suasana, periksa sendiri ke §4–§7 dan `POLA-9.md`. Angka letak dan jarak **tidak** ditulis di sini | tabelnya lengkap. Langsung lanjut, user tidak perlu melihatnya |
| 3 | **Cek library** | tiap gerak, pegangan, dan benda dicari di katalog. Yang tidak ada dikumpulkan jadi **satu** laporan ke user (bentuknya di §7) | laporan terkirim; adegan lain jalan terus |
| 4 | **Ukur ruang** | `mulai.sh <EP>`, `tentara.json` (tiga baris rupa tokoh langsung dinyalakan di sini, §7), `ep-rakit.py <EP>`, lalu `ruang.json` dan `node motion/tools/ukur-ruang.cjs <EP>` (§7). Alat itu sekaligus memeriksa `rencana.md` (`cek-alur.py`); tidak ada orang yang perlu diukur = jalankan `python3 motion/tools/cek-alur.py <EP>` sendiri | semua MUAT, satu ukuran badan untuk seluruh episode, dan rencana lolos. **Belum lolos = jangan menulis adegan** |
| 5 | **Baca lembar kit** | `motion/LEMBAR-KIT.md`, satu halaman | |
| 6 | **Tulis SEMUA adegan** | tempat, kamera, orang, waktu dari `kt()`, dan kejadian kunci tiap kalimat. Angka letak disalin dari langkah 4 | semua adegan ada |
| 7 | **Potret dan cek tembus**, sekaligus, sekali untuk semua adegan | `intip.sh <EP> "<awal dan akhir tiap adegan>"` bersama `cek-tembus.cjs <EP>` | satu lembar + satu daftar temuan |
| 8 | **Betulkan** semuanya dalam satu kali tulis, periksa ulang adegan itu saja (`--adegan`) | paling banyak **2 kali** | NEMBUS 0. Masih ada = berhenti, lapor ke user adegan mana dan kenapa |
| 9 | **Simpan** | `simpan.sh <EP>`, `papan-claude.md`, `motion/episodes/<EP>/lanjut.md` (yang sudah jadi, yang belum, ukuran badan, adegan yang menunggu gerak baru), commit (termasuk `bacaan.json`), push, lembar potret dikirim ke user | user punya gambarnya |

✂️ **Potong memori.** Berhenti di sini dan minta user mengetik `/compact`, atau membuka sesi baru dengan "lanjut 0NN dari lanjut.md". Tahap 2 cukup membaca berkas ini, `lanjut.md`, dan `rencana.md`; di sesi baru pun begitu, karena bacaan tahap 1 sudah tercatat di `bacaan.json` (ditulis alat, jangan dibuat tangan). Container baru tetap menjalankan §1 dan `siapkan.sh`.

**Tahap 2: detail sampai pratinjau** (disepakati user, 27 Des 2026)

| # | Langkah | Yang dikerjakan | Selesai kalau |
|---|---|---|---|
| 10 | **Baca catatan** | berkas ini, `lanjut.md`, `rencana.md`. Yang lain tidak dibaca ulang | |
| 11 | **Isi detail** semua adegan sekaligus | jari menggenggam, efek, asap, api, orang tambahan, kerusakan yang menetap, ekspresi (ditulis sebagai jadwal) dan warna lampu tepi di ruangan berlampu (§7), gerak lambat. Gerak baru dari user dipasang di sini kalau sudah jadi | semua adegan terisi |
| 12 | **Potret detail**, sekali untuk semua adegan | `intip.sh <EP> "<awal dan akhir tiap adegan>" --besar` bersama `cek-tembus.cjs <EP> --tangan 48` (cara melihatnya §13). Semua temuan dibetulkan dalam **satu** kali tulis | tiap adegan dilihat dan diberi ✓ di `rencana.md` |
| 13 | **Suara** (§10) | `motion/episodes/<EP>/sfx.py`, `motion/tools/suara.sh <EP>` | median sekitar 14 dB, kata di bawah 0 dB paling banyak 1 dari 15, tidak pecah |
| 14 | **Gerbang** (§12) | `python3 motion/tools/bangun-pub.py output/mf/<EP> <pub>/index.html`, lalu `motion/tools/gerbang.sh <EP> <pub>` | keluar dua daftar: GAGAL dan LEMAH |
| 15 | **Betulkan yang GAGAL** | semuanya sekali tulis, lalu `gerbang.sh <EP> <pub> --adegan a,b` untuk adegan itu saja. Paling banyak **2 kali**. Yang LEMAH **tidak** dibetulkan sendiri | GAGAL 0. Masih ada = berhenti, lapor ke user adegan mana dan kenapa |
| 16 | **Pratinjau** artefak privat, dikirim bersama daftar LEMAH | `publish_files`, semua berkas di folder pub (di atas 64 MB kirim dua kali); isi `output/mf/<EP>/gerbang.md` ditulis di pesannya | link dan daftarnya sampai ke user |
| 17 | **Simpan** (§15) | `simpan.sh <EP>`, status, panen, commit, push | tunggu jawaban user. Revisi hanya kalau user meminta |

Tidak ada juri AI di alur ini: gerbang mencari yang salah dan yang lemah, user yang menilai.

Commit dan push tiap tahap selesai, supaya sesi yang berhenti di tengah tidak kehilangan kerja. Jangan memoles adegan 1 sebelum semua adegan ada.

## 4. `rencana.md`

Contoh jadinya: `qa/contoh-adegan/rencana-039.md`, `rencana-041.md`. Di atas tabel, lima baris berawalan `- `: **benda pengikat** (di adegan mana saja), **gambar pertama ↔ gambar terakhir**, **palet dan titik baliknya**, **angka yang habis**, **puncak dan gerak lambatnya**.

| # | Kalimat | Jenis gambar | Yang dilihat (satu hal) | Awal → akhir (kata kerja) | Dtk | Kamera ada di mana | Tangan memegang apa | Yang berubah (keadaan) | Kejadian kunci di lembar kasar | Resep kamera | Resep suasana |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | down to his last bird | benda tunggal | sangkar berisi di sebelah sangkar kosong | melewati yang kosong satu demi satu sampai satu-satunya yang berisi | 3,3 | setinggi sangkar, melihat lewat jeruji sangkar kosong | tidak ada tangan | kita mengira masih banyak burung → tinggal satu | sangkar-sangkar kosong dan satu burung di sangkar terakhir | lewatCelah | kabut-hutan |

- **Kamera** menyebut tempat yang nyata ("menempel di laras"), bukan "close-up" atau "dinamis". **Tangan** menyebut gagangnya; tidak ada gagang = tulis apa yang ditambahkan.
- **Yang berubah**: `keadaan awal → keadaan akhir`, bukan gerak kamera, atau diawali `senyap` (paling banyak dua adegan). Wajib, juga kolom **kejadian kunci**.
- **Resep kamera**: nama dari library (21 resep) dulu. Shot baru ditulis `baru: <alasannya>`, paling banyak 3 dari 10 adegan (30%), dan yang disukai user masuk library. Satu resep paling banyak 2 adegan. **Resep suasana**: nama dari katalog, atau `-`.
- Rencanakan sudut berani jauh di atas 50%: 053 merencanakan 77%, jadinya 52%.

**Tabel "Orang dan tempat"** (wajib, dicek `cek-alur.py`): satu baris per orang per adegan, kolom pertama nama orang. Tanpa angka jarak: angkanya keluar dari `ukur-ruang.cjs`.

| Orang | Adegan | Gerak | Tempat | Yang dipegang / di dekatnya |
|---|---|---|---|---|
| penembak | 3 | ⚔berdiri-bidik | luas | tembok karung |
| pilot | 4 | tripo:sit + duduk | sempit: lorong-pengebom-43 duduk[0] | tuas kemudi |
| - | 5 | - | - | - |

- `sempit` = kokpit, kabin, kapal selam, parit, lorong, dan semua tempat yang dindingnya dalam jangkauan tangan. Orang di `sempit`, dan orang yang memegang benda yang terpasang, **wajib** ada di `ruang.json` dengan nomor adegan yang sama.
- Titik stok dilihat dengan `node motion/tools/titik.mjs <kunci>`. Ruang buatan sendiri: tulis `tanpa titik stok`; tidak bisa diukur alat, jadi dilihat di potret.

## 5. Menggambarkan adegan

**Kenapa 039 dan 041 bernilai 9**
1. Tanpa suara dan subtitle ceritanya terbaca.
2. Satu adegan satu hal; latarnya tenang.
3. Kejadiannya selesai di dalam bidikan itu: kapal terangkat lalu jatuh, jarum turun ke nol. Karena itu boleh 3–8 detik.
4. Jenis gambarnya terus berganti.
5. Satu benda mengikat cerita, dan gambar terakhir membalas gambar pertama.
6. Satu suasana, dibalik sekali di titik balik cerita.

Yang **bukan** penyebabnya: potongan cepat, banyak muka dekat, kamera yang selalu bergerak. Angka `cek-bidikan.cjs` petunjuk mencari masalah, bukan target.

**Tiap adegan menjawab lima hal sebelum dibuat**
1. Siapa yang diikuti, dan apa yang tangannya kerjakan. Satu kalimat = satu kata kerja yang kelihatan dilakukan.
2. Depan, tengah, belakang: benda dekat kamera, pelakunya, lalu bahayanya, dalam bingkai yang sama. Penonton ada di samping orangnya, bukan di belakang barisan punggung.
3. Apa yang berubah dari gambar pertama ke terakhir. "Kamera mendekat" bukan perubahan.
4. Ukurannya: muka/tangan (≥ 45% tinggi layar), badan (25–45%), atau besar (benda utama ≥ setengah lebar layar). Tidak tiga kali berturut-turut sama.
5. Sumber cahaya hangatnya apa, dan benda utama lepas dari latar karena apa.

**Paling sering kalah di C (kejadian) dan E (baru).** Kalimat yang isinya "masih begitu" ("he keeps firing") digambar lewat akibatnya yang bertambah: selongsong setinggi lutut, laras merah, musuh sudah di jarak lempar. Sudah pernahkah penonton melihat gambar ini?

**Tambahan**
- **Detik 0–3**: bahaya dan orang yang bekerja, lalu mukanya. Tempat yang mestinya ramai jangan berisi satu dua orang.
- **Muka**: minimal 3 adegan jelas dengan ekspresi yang cocok, satu memenuhi layar. Ekspresi salah nada (tersenyum sesudah korban disebut) = rusak.
- **Adegan panjang** boleh selama isinya terus berubah; tidak ada yang berubah = pindah sesudah 2 detik. Peta dan kertas sama: pion muncul, tulisan terisi.
- **Kamera mengikuti sesuatu yang bergerak**, bukan mengelilingi benda diam. Bidikan jauh hanya untuk tempat dan jumlah, sekitar 3 detik.
- **Benda utama jangan lebih kecil dari orang di sebelahnya.** Musuh yang jauh boleh dibesarkan lewat teropong atau potongan ke geladaknya.
- **Laut, langit, salju, dan air gelap kosong** paling banyak sepertiga layar, kecuali sunyi itu ceritanya.
- **Akibat menetap**: lubang, api, bangkai, dan kerusakan ikut sampai adegan akhir. Ruangan ikut memburuk bersama ceritanya (cahaya, asap, air, kemiringan).
- **Adegan besar tanpa orang** disisipi 1–1,5 detik orang yang merasakan akibatnya.
- **Tidak mulai dari hitam** tiap adegan: pakai `EP.sambung`; hitam hanya untuk 2–3 pergantian waktu besar.
- Bingkai 9:16: lebar pandang hanya sekitar ±25°. Bidikan lebar disusun vertikal; subtitle tidak menimpa muka atau orang utama.

**Jenis gambar** (minimal 7 per episode, tidak dua kali berturut-turut)
| Jenis | Untuk kalimat seperti | Contoh |
|---|---|---|
| muka bereaksi | takut, menunggu, sadar | 039 `lubang`, 041 `telepon` |
| orang mengerjakan | "you put it out" | 041 `hook`, `api`; 042 `bangkit` |
| tangan dan kertas dari mata pelakunya | menulis, membaca, memilih | 039 `tulis`, `nota`, `tutup` |
| benda tunggal yang bercerita | "last bird", "engines are dead" | 039 `kandang`; 041 `mesin` |
| naik ke udara mengungkap keadaan | terkepung, sendirian | 039 `kepung`; 041 `tutup` |
| ikut benda yang bergerak | torpedo, bom, burung | 039 `terbang`; 041 `torpedo`; 042 `tukik` |
| peta yang bergerak | letak, jumlah, arah | 039 `peta`; 041 `peta` |
| dibelah, yang tidak terlihat | "under your feet" | 041 `bawah`, `pompa` |
| besar melawan kecil | "lift the whole ship" | 041 `angkat`, `gandeng` |
| banyak orang | sorak, mundur, keluar | 041 `sorak`; 039 `keluar` |
| senyap | berhenti, terlambat, hilang | 039 `sunyi`, `mendarat` |

## 6. Sudut kamera

**Paling sedikit setengah adegan bersudut berani** (S = 2, user: "sayang banget kalo gak dipake shot2 dramatisnya"). Contoh: `qa/contoh-adegan/sudut-052.jpg`. Yang ditiru cara mikirnya, bukan gambarnya. Untuk tiap adegan tanya enam hal, ambil jawaban yang paling mengagetkan:
1. Kamera bisa **menempel** di mana? Ekor, laras, roda, tali, peluru, tutup palka.
2. Dari **mata siapa**? Pelakunya, lawannya, orang ketiga.
3. **Lewat apa** melihatnya? Cermin, lubang peluru, celah palka, teropong, pantulan.
4. **Bagian mana dari aset** yang paling detail? Penuhi layar dengannya saat ia bekerja.
5. Apa yang **lewat dekat sekali** di depan lensa?
6. **Lensanya** bisa berubah? Kena oli, embun, air, debu, retak.

- Cari sudut dari benda episodemu sendiri. Mulai dari resep: `node katalog/katalog.cjs cari --jenis kamera <kata>` → `RK.<nama>({a, b, …})` di `motion/kit/resep-kamera.js`.
- Satu resep atau satu sudut di `SUDUT.md` dipakai **paling banyak 2 adegan per episode**, dan bukan sudut khas episode tepat sebelumnya. Shot baru paling banyak 3 dari 10 adegan (§4).
- Berani bukan berarti bingung: A tetap 2. Setengah sisanya tenang supaya yang berani terasa.
- Mencari sudut: isi satu `RR()` dengan 5–6 calon tiap 0,4 detik, `intip.sh` sekali, pilih yang terbaik.

## 7. Orang, tangan, dan tembus

**Tidak sepi** (user, 26 Des). Tiap orang punya tugas; uji: "orang ini sedang ___ karena ___". Berdiri dengan tangan menggantung menghadap kamera tidak dihitung ramai.

| Gambar | Orang yang kelihatan (patokan) |
|---|---|
| dekat, satu orang jadi fokus | 1–2 di depan + 2–4 bekerja di belakangnya |
| geladak, parit, jalan | 5–9, dalam 2–3 kelompok kecil |
| kapal, pangkalan, medan dari jauh | 6–12 sosok kecil di posnya |
| ruang sempit | sebanyak pos yang memang ada |
| kerumunan, serbuan, sorakan | 15–30 |

- Tiga lapis: cerita utama, kerja yang mendukung, kehidupan di belakang. Bereaksi pada kejadian yang sama, beda 0,2–0,8 detik. Pelaku utama tetap paling jelas.
- Boleh sepi kalau sepinya itu ceritanya; alasannya ditulis di papan. Cek: `cek-orang.cjs <EP>`.
- Hemat: satu resep orang sekitar 2,3 MB, salinannya (`tentara('a1', {benih: 2})`) gratis. 10–14 resep cukup. Klip atau detik awalnya dibedakan paling sedikit 0,7 detik supaya tidak kembar.
- Pakai tentara stok (`tentara.json` + `motion/kit/tentara.js`), `orang-tripo` (20), `orang-tambahan` (62), `barang-tangan`. Yang tidak ada diracik dari komponen (`ragam-tripo.js`, laci `orang-tripo.js`); tokoh stok lama tidak diubah.

**Rupa tokoh: empat upgrade, bawaan untuk episode baru** (disetujui user, 30 Des dan 1 Jan). Di pangkal `tentara.json`, sejak pertama ditulis:
`"kainRinci": true, "mukaHidup": true, "lampuTepi": true, "sendiBantu": true`
- **Tahap 1, langkah 4**: cukup empat baris itu, tanpa kerja lain. Dinyalakan belakangan = semua tentara dipanggang ulang. Episode yang tentaranya sudah dipanggang tanpa ini, dan semua episode lama, dibiarkan kecuali user meminta.
- **Tahap 2, langkah 11**: ekspresi ditulis sebagai jadwal, `raut: [[0, 'stern'], [3.2, 'shock']]` (detik = `T_NOW`), supaya berpindah halus. `raut: t > 3.2 ? 'shock' : 'stern'` tetap melompat. Daftar `raut` di `tentara.json` tidak perlu.
- **Tokoh berjaket panjang, rok, atau mantel**: tulis `"warnaTitik": "motif"` (loreng) atau `true` (polos) di orangnya. Tanpa itu kainnya jadi putih (066). Alat panggang mencetak PERINGATAN kalau lupa.
- **Ruangan berlampu di adegan malam**: lampu tepinya kebiruan karena ikut langit; ganti di `pose()`: `{tepi: {warna: '#ffb868'}}`. Dinding menghalangi cahaya: `tepi: 0`.
- **Langkah 12**: dilihat di potret detail yang memang dibuat, tanpa potret tambahan. Pinggirannya terlalu terang: `{tepi: {kuat: .6}}` (biasanya 1). Kain atau sepatunya terlalu mengkilap: jangan diakali, laporkan ke user bersama pratinjau.
- Rincian hanya kalau macet: `docs/GERAK-3D.md`, "Kain dan kilap", "Muka hidup", "Lampu tepi", "Sendi bantu".

**Gerak dan pegangan: ada di library = pakai, tidak ada = lapor** (user, 27 Des). Gerak tidak dikarang di sesi episode; user membuatkannya di sesi tersendiri supaya fokus dan masuk library.
1. Cari di `PUSTAKA-GERAK.md` dan katalog (`cari --jenis gerak <kata>`).
2. Boleh disetel di `tentara.json`: potong `dari`/`sampai`, ubah `fps`, opsi `{duduk}` / `{pegang}`. Tangan yang **diam** memegang atau menyentuh benda: `pegang()` / `raih()`.
3. Selain itu (membalut, menggendong, memapah, menarik orang, melangkahi ambang, …) masuk laporan. Satu laporan untuk seluruh episode, di langkah 3:

   | KURANG | Dipakai | Badan | Tangan | Benda | Tempat |
   |---|---|---|---|---|---|
   | membalut lengan | 055 adegan 9 | jongkok, agak membungkuk | kanan memutar gulungan, kiri menyangga | gulungan perban, lengan orang duduk | lorong pesawat, sempit |

4. Adegan yang menunggu tetap ditulis tanpa gerak itu (gerak library terdekat) dan dicatat di `lanjut.md`.
5. Gerak baru disimpan bersama ruang geraknya **dan letak benda di tangannya**, supaya bendanya mengikuti tangan, bukan tangan yang mengejar benda.

**Ukur ruang, sebelum menulis kode** (user, 27 Des): `motion/episodes/<EP>/ruang.json`, lalu `node motion/tools/ukur-ruang.cjs <EP>` (sekitar 3 detik per orang; bentuk berkasnya di kepala alat).
- Alat mencari titik berdiri, arah, `turun`, dan `tekuk` yang tidak menembus benda dan tangannya sampai, sepanjang geraknya, terhadap bentuk `.glb` yang asli. Barisnya disalin apa adanya ke kode.
- **Satu ukuran badan untuk semua adegan.** Kalau tidak muat, semua orang dikecilkan rata (seperti Ctrl+T, kepala ikut sebanding), paling kecil 90%. Tidak pernah hanya kepalanya, dan tidak pernah beda antar adegan.
- `GANTI` = tidak muat juga di 90%: ganti gerak, tempat, atau gagangnya. Jangan dipaksa di kode.
- Benda yang bergerak di tangan: `titik` diisi beberapa titik jalurnya. Bagian yang disembunyikan di adegan itu ditulis di `tanpa`.
- Yang tidak dihitung: kamera, efek, benda buatan sendiri di kode. Karena itu potret dan `cek-tembus` tetap jalan sekali sesudahnya.

**Tangan menggenggam, syarat mutlak** (user, 26 Des). Contoh: `qa/contoh-adegan/tangan-benar.jpg` lawan `tangan-salah.jpg`.
- `pegang(A, 'Right', titik, sumbu, {tebal})` untuk gagang, tuas, setir, pistol, tali, pagar, teropong. `raih()` tanpa jari hanya untuk menyentuh. Kembaliannya di atas 0,03 = tangannya tidak sampai: dekatkan. Gagang di atas kepala paling tinggi setinggi mata.
- Gagangnya harus ada, jari-jari sekitar 1,5 cm (lebih tebal dari kepalan akan robek di sela jari). Benda bergerak → titik dan sumbunya dihitung tiap frame, sesudah `pose()` dan `updateMatrixWorld(true)`.
- Orang di depan alat memegangnya. Duduk `{duduk: {maju, tangan, kerja}}`, berdiri `{pegang: {tangan: [samping, tinggi, depan], kerja}}`; `kerja` = `setir`, `putar`, `tulis`, `ketik`. Kertas dijepit di tepi samping. Tangan dari dekat diukur, tidak cukup dilihat: `docs/GERAK-3D.md`, "Tangan dari dekat".

**Tidak ada yang tembus, syarat mutlak**
- Dicegah di langkah ukur ruang, lalu dicek `cek-tembus.cjs` cara ketat (tebal badan, barang di tangan, orang lain, tiap 0,2 detik).
- **NEMBUS 0 di akhir tahap 1 dan sebelum pratinjau**; `gerbang.sh` menolak kalau belum. Tanda `!!` tidak boleh dibiarkan; salah lapor kecil ditulis alasannya di `tembus-wajar.json`. `tembus.json` ikut di-commit.
- Perban dan benda empuk: `userData.empuk = true`; permukaan air dinamai `air…`. Jangan menandai benda keras supaya lolos.
- `--tangan 48`: lihat **setiap** kotak di `output/mf/<EP>/tangan/`. `KOSONG` hanya boleh kalau memang melambai, menunjuk, atau menggantung; bisa salah untuk kertas dan palang. `SILANG` dan `KERUT` juga harus 0.
- Yang tidak terlihat alat: baju tembus baju, kerumunan `InstancedMesh`, barang yang menempel di badan (helm, headphone), muka masuk lingkaran kemudi, benda lawan benda. Dilihat sendiri dalam gambar besar.

**Jebakan tokoh stok**
- Isi klip dilihat dari awal sampai habis, jangan percaya namanya. `greet_01` = jalan di tempat sambil hormat, bukan menunjuk.
- `tripo:sit` tegak hanya di detik 0–1,9 (juga 6,9–9); di antaranya membungkuk dalam. Pakai `["tripo:sit", 0, 1.9, …]`, geraknya dari `kerja`, `campur`, `tengok`.
- Jangan pakai potongan `tripo:shoot` untuk jongkok (lengannya mengerut). Merangkak pakai `rangkak()`, bukan klip renang.
- Kiri badan orang = +x kalau ia menghadap +z, jadi tuas di −x dipegang tangan kanan.
- `lirik: 1` = mulut bicara, takut terlihat tersenyum. Orang diam pakai `lirik: -1` atau `tengok`.
- Klip tenang bolak-balik otomatis; berhenti di gambar terakhir: `{tahan: true}`. Lari dipercepat paling banyak 1,4 kali. Yang tiba atau pergi berjalan atau berlari, tidak meluncur.
- Naik, turun, atau memanjat: jejaknya di luar badan kendaraan sepanjang gerak, periksa 6 gambar per detik.
- Tokoh tambahan ikut disembunyikan di awal tiap frame (masukkan ke daftar orang adeganmu).
- Seragam racikan: lihat bahu, kerah, dan lengan dari dekat; bintik = dua lapis kain tembus. `kerah: 'bulu'` itu cerpelai, bukan sweter. Rambut dan kulit yang menyala di matahari: turunkan cahaya atau warna bahannya.

## 8. Dunia, benda, dan efek

**Cari dulu di katalog, wajib** (dicek `cek-resep.py`): `node katalog/katalog.cjs cari <kata>`, bisa kalimat biasa, `--jenis kamera|suasana|gerak|benda|kit|suara`.
- **Benda**: `ASET-<NNN>.md` → `tools/forma/stok-cerita.mjs`, `stok-alutsista.mjs`, `stok-perang.mjs` → `ls assets/forma`. Aset baru ikut `tools/forma/PANDUAN-ASET.md`. Yang tidak dekat kamera ditulis `kunci @1024` atau `@512` di `glb.txt` sejak awal.
- **Suasana**: `RS.pasang()`, `RS.dunia()` di `motion/kit/resep-suasana.js` (25 resep yang disetujui; 5 resep cuaca di sana belum dinilai user, jangan dipakai dulu), bunyi latarnya di `suasana.py`.
- **Kit**: `laut` (ombak, buih, asap, api; `langit` dipasang tepat sebelumnya), `langit`, `alam` (tanah, rumput, pohon, sungai), `medan`, `vegetasi`, `lingkungan`, `efek` (ledakan, tembakan; sesudah `langit` dan `laut`), `drama` (gerak lambat, rel kamera, angka di layar, peluru), `genang` (air di dalam ruangan), `bawahlaut`, `salju`. Jangan membuat laut, tanah, pohon, atau ledakan sendiri lagi.
- Alam secukupnya: tidak semua tanah becek. `AL.pantul(cam)` paling akhir; `cermin: true` hanya di adegan yang ada airnya; kendaraan di alur dalam memakai `AL.pijak()`.

**Efek**
- Tiap dentuman kelihatan sumbernya di detik yang sama, dan besar-kecilnya dibedakan.
- Ledakan puncak = gambar terbesar di cerita: kamera cukup dekat, kilat memenuhi layar, gelombang kejut, semburan tidak beraturan, serpihan, bendanya hancur, puing jatuh beberapa detik, kerusakannya menetap. Bukan gumpalan kapas bulat di depan benda. Lihat 5 gambar berurutan ukuran besar.
- Tiang air dan asap ditaruh di sisi benda yang kena, supaya kerusakannya kelihatan. `asapTerus` minimal 200 gumpalan. `EFEK.air` dekat kamera: sembunyikan mesh `kejut`.
- Benda bergerak lewat garis yang terus maju sampai keluar layar; jangan menjepit waktunya selama masih terlihat. Kapal, pesawat, dan peluru tidak berhenti di udara dan tidak saling menembus. Yang menabrak melambat, orang di atasnya terlempar ke depan.
- Kapal putih di malam hari atau bawah air jangan menyala: turunkan cahaya dasarnya. Garis laut dan langit dari kamera tinggi disamarkan kabut.
- **Bagian hitam** dicari di semua adegan: bayangan benda POV (`castShadow = false`), kamera melihat ke bawah tepi peta, ruang tertutup (naikkan `isi`, `hem`), peneduh teks (tipiskan `.selubung`), aset luar bernormal bulat (`formaPolos()`).

## 9. Jam yang habis dan gerak lambat

- **Angka yang habis** (waktu, jarak, peluru, baterai): disebut di 10 detik pertama, diingatkan 2–3 kali makin kecil (narasi, tulisan kecil, detak yang makin rapat). Kejadian terbesar tepat di nol.
- **Gerak lambat satu kali per episode**, 2–2,5 detik di layar, di jeda kalimat. Titiknya di `LEMBAR.md`; jedanya sudah ada di suara.
- **Harus terasa**: yang dilambatkan benda yang tepat sebelumnya cepat dan banyak (puing, percikan, orang berlari). Mulai sesudah gerak cepatnya terlihat sekitar setengah detik, turun ke 17–20%, tidak pernah berhenti. Kapal yang memang pelan tidak terasa lambat.
- **Satu waktu untuk seluruh dunia**: `JW(t)` untuk semua benda; kamera dan narator tetap memakai `t`. Potongannya tanpa redup hitam. Tepat saat normal kembali, kejadian terbesar terlihat dan terdengar.
- Sesudahnya jam dunia tertinggal: kejadian berikutnya memakai `JW(kt(…))`. Untuk `sfx.py`, cetak waktunya dari adegan (`WAKTU()` di 043 → `waktu.json`), jangan disalin tangan.
- Lihat 8 gambar per detik dari 1 detik sebelum sampai 1 detik sesudahnya.

## 10. Suara

- **Narator**: Kokoro gratis, sudah jadi untuk 043–059. Episode lain: `siap-alat.sh --narator`, `vo-gratis.py --lambat`, `sejajar-vo.py`. `SCENE.audio.vo` wajib `at: .4`, dicek `cek-vo.py`. Narator tidak pernah dilambatkan. Narator diganti = semua adegan dipotret ulang, karena waktunya bergeser.
- **Cari bunyinya dulu**: `cari --jenis suara <kata>` → `racikan.py` (kejadian berlapis: `tembok_runtuh(C, t)`, `detak(C, a, z)`), `suasana.py` (latar), `suara.py` (tunggal), `bahan.py` (derit, gesekan, suara orang; pengganti `erang`, `kena`, `sorak`, `corong` yang dinilai kurang). Racikan baru yang bisa dipakai lagi ditulis di `racikan.py`.
- **Seheboh 041** (user): ledakan berlapis (`ledak()`/`plume()`), didahului siulan pendek, suara lain disunyikan sesaat `C.redam()`, sesudahnya ada ekornya (tanah jatuh, gema, besi mengerang). Satu `boom` tidak keluar di speaker HP. Yang lewat pakai `lewat()`. Alas (mesin, angin, air) tidak pernah kosong. Yang terbesar di jeda kalimat.
- **Sekeras 042** (user: "volume sudah pas"): `suara.sh` sudah memuat urutannya (`sfx-heboh.sh` → `sfx-naik.py` → `cek-campur.py`). Puncak narator sekitar −2 dB. Di adegan `vol: 1`; volume diubah di alatnya. Masih pecah: ulangi dengan `PLAFON=.90`.

## 11. Ending

- **Berhenti di kalimat puncak atau satu kalimat sesudahnya, boleh sengaja menggantung** (user memotong 043–051 seperti itu, panjangnya 51–69 detik). Tanpa epilog dan pertanyaan ke penonton, kecuali naskah yang disetujui user memang begitu (058).
- Yang tidak boleh: suara atau gerak terputus di tengah. **3–4 detik gambar sesudah kata terakhir** (`cek-pub.cjs` menerima 3–5); musik dan efek memudar.
- Gambar terakhir memperlihatkan arti kalimat terakhir dan membalas pembuka. Kamera melambat, gerak selesai, tidak ada benda baru. Penutup diam boleh kalau bendanya sudah dikenal penonton.
- Naskah terasa belum menjawab pembukanya: bilang ke user, jangan ditambah diam-diam.

## 12. Gerbang dan ukuran adegan bagus

**Gerbang** (`gerbang.sh`) menjalankan semua cek sekaligus dan memisahkan hasilnya:

| Daftar | Isinya | Yang dilakukan |
|---|---|---|
| **GAGAL** | tembus, tangan tidak sampai, narator tidak sejajar, kotak hitam, muka gelap, ukuran orang berubah, benda hilang/muncul/meloncat di dalam layar, rencana tidak cocok dengan kode, halaman rusak, alat cek mati | wajib dibetulkan sebelum user melihat |
| **LEMAH** | awal sama dengan akhir, cuma kamera yang gerak, gambar mirip adegan sebelumnya, orang terlalu kecil, gerak lambat tidak terasa, benda berhenti mendadak, orang kaku atau kembar | dikirim ke user bersama pratinjau, user yang memutuskan |

- Batas LEMAH dan muka gelap ada di `motion/batas-lemah.json`, dihitung dari 039 dan 041–053 (disetujui user): LEMAH = lebih buruk dari 9 di antara 10 adegan di sana. Jangan diubah supaya lolos. "Gambar mirip" paling kasar (sering salah tuduh): lihat gambarnya dulu sebelum ditulis ke user.
- Benda yang memang harus hilang atau berhenti, atau muka yang memang siluet: tulis di `motion/episodes/<EP>/gerbang-wajar.json` `[{"ad", "jenis", "alasan"}]`. Alasannya ikut tampil di laporan ke user.
- Alat tidak bisa menilai apakah ceritanya nyambung atau gambarnya menarik. Jangan bilang "sudah bagus" ke user karena gerbangnya lulus.

**Ukuran adegan bagus: setara 039 dan 041** (user, 26 Des). Kartu ini dipakai waktu menyusun rencana (langkah 2), bukan untuk memberi nilai sesudah jadi.

<!-- KARTU -->
Tiap jawaban 0, 1, atau 2. Ragu = angka yang lebih rendah.

**Per adegan (A–E dan S)**
| | Pertanyaan | 2 | 1 | 0 |
|---|---|---|---|---|
| A **Terbaca** | Tebakan dari gambar bisu cocok dengan kalimatnya? | siapa dan kejadian utamanya benar | tempat atau topiknya benar, kejadian utamanya tidak | salah atau tidak tahu |
| B **Satu pusat** | Mata langsung ke satu hal? | satu hal, besar atau berdiri sendiri, lepas dari latar | ada, tapi kecil, gelap, terpotong, atau bersaing | tidak jelas |
| C **Kejadian** | Apa yang berubah dari gambar pertama ke terakhir? Kamera yang bergerak dan tulisan yang muncul TIDAK dihitung | keadaan orang, benda, atau pengetahuan kita berubah (terisi, pecah, kosong, terungkap, sampai) | bergerak atau berpindah, keadaannya tetap | hampir sama |
| D **Bersih** | Ada yang salah? (gayanya memang kartun, itu bukan kesalahan) | tidak ada | satu hal mengganggu: terlalu pucat atau terang, terpotong janggal, ekspresi salah nada | tembus, melayang, hilang, rusak |
| E **Baru** | Dibanding SEMUA adegan sebelumnya | jenis gambarnya beda dan informasinya baru | salah satu saja | mengulang |
| S **Sudut** | Kameranya ditaruh di mana? | di tempat yang mengagetkan dan cuma ada di cerita ini: menempel di benda, dari mata pelakunya, lewat celah atau cermin, atau benda berdetail memenuhi layar | rapi tapi biasa: dari samping atau depan setinggi mata | jauh, datar, asal kelihatan |

Tangan yang dekat ke kamera tapi tidak menggenggam bendanya, atau badan dan tangan yang menembus benda: D = 0.

Senyap yang disengaja boleh C = 2 kalau kalimatnya memang tentang senyap atau itu penutup, paling banyak dua adegan per video.

**Per video (F–J)**
| | 2 | 1 | 0 |
|---|---|---|---|
| F **Pembuka** | bahaya dan orangnya terbaca di adegan 1 | salah satu saja | tidak terbaca |
| G **Utas dan penutup** | satu benda atau orang mengikat awal, tengah, akhir, dan gambar terakhir membalas yang pertama | ada pengikatnya, penutupnya biasa | adegan lepas-lepas |
| H **Suasana** | satu palet khas, dan berubah tepat di titik balik cerita | paletnya khas tapi rata terus | campur aduk atau pucat |
| I **Irama** | panjang adegan bervariasi jelas dan mengikuti cerita, momen besar diberi waktu | cukup, tapi rata atau terburu-buru | monoton |
| J **Puncak** | momen terbesar jadi gambar terbesar dan akibatnya menetap sesudahnya | ada puncak, tapi kecil atau akibatnya hilang | tidak ada puncak |
<!-- /KARTU -->

**Kejadian kunci wajib ada di lembar kasar.** Yang boleh menyusul hanya efek halus. Api mengecil sampai padam, perban terpasang, benda patah dua, orang roboh: sudah terlihat walau bentuknya kasar. Sebelum mengirim lembarnya, tutup kalimatnya dan sebutkan apa yang berubah di tiap adegan; tidak bisa disebut = belum siap. F sampai J (pembuka, puncak, irama) juga harus beres di sini.

**Revisi (hanya kalau user meminta)**
- Hanya adegan yang disebut user. Yang sudah bagus dikunci: adegan lain, dan sudut kamera yang tidak dikeluhkan, tidak ikut berubah.
- Yang besar dulu: kejadiannya dan sudutnya, bukan cacat kecil yang murah. Simpan dan commit versi sebelumnya dulu.
- Sesudahnya `gerbang.sh <EP> <pub> --adegan a,b`, lalu pratinjau baru.

**Jangan revisi tanpa akhir** (user). Begitu user bilang cukup, episode ditutup dan temuan ringan dicatat saja.

## 13. Pengecekan

1. **Dilihat, dicentang, jangan diulang** (user, 27 Des). Semua adegan dipotret sekali jalan (langkah 7 dan 12): `intip.sh <EP> "<detik>" --besar`, `cek-gerak.cjs <EP> --lembar`, `cek-tembus.cjs <EP> --tangan 48`. Lihat gambarnya satu per satu, beri ✓ di `rencana.md`. Sesudah itu hanya adegan yang diubah atau kena no. 2 yang dipotret lagi (`--lembar <adegan>`, `--adegan <nama>`).
2. **Benda yang dipakai bersama berubah** (kapal, tokoh, cahaya, fungsi kit) = potret satu detik dari setiap adegan yang memakainya.
3. **Perbaikan kecil**: cek adegan itu, detik terakhir adegan sebelumnya, dan detik pertama adegan sesudahnya.
4. **Gerbang lengkap** sekali di akhir (§12). Sesudah membetulkan, hanya adegan yang GAGAL yang dicek ulang.
5. Tiap adegan dibandingkan dengan `banding.jpg` waktu potret detail (langkah 12), bukan sesudah gerbang.
6. Bilang jujur ke user apa yang belum dicek; kelancaran di perangkat user tidak bisa diukur dari sini.

**Jangan kehabisan memori:** paling banyak dua cek berbasis browser sekaligus. `gerbang.sh` dan `cek-gerak.cjs --lembar` masing-masing sendirian; kalau tidak, sebagian mati diam-diam atau adegannya terpotret hitam.

**Hemat token:** `intip.sh` banyak detik sekaligus; jangan mencetak berkas data atau `index.html` ke chat; dokumen lain dibaca sebagiannya saja.

## 14. Jebakan teknis

- **Kotak hitam melebar = titik rusak (NaN)**: `cek-titik.cjs <EP>` harus 0. Di shader selalu `pow(max(x, 0.), …)`; normal kosong diisi (0, 1, 0).
- **Pratinjau macet** = shader dirakit saat adegan pertama muncul. `customProgramCacheKey` dipakai bersama oleh bahan yang kodenya sama, jangan uuid; jumlahnya lihat `REN.info.programs.length` (041: 55). Noise dari tekstur (`derau()`), tidak dihitung per titik.
- Benda yang dipotong `discard` perlu `customDepthMaterial` dengan potongan yang sama.
- Benda tepat di bawah permukaan air: `LAUTU.uSosok`. Kapal dibelah sedikit di belakang isi tangkinya. Buih haluan kapal ramping: kecilkan setengah panjang di `LAUTU.uK1`.
- Baling-baling diberi `poros` di `formaAktor`, kalau tidak bergoyang.
- `kt('=kata')` tanpa nomor mengambil kemunculan pertama. **Kata yang tidak ada di naskah jadi detik 0 tanpa galat**: kunci kamera sesudahnya terlewat dan kameranya diam (061, peta). Cek semua patokan kata sebelum potret pertama. `adegan(t)` mengembalikan nomor; namanya `ADEGAN[adegan(t)][1]`.
- Orang yang "hilang" di kapal oleng biasanya cuma keluar bingkai. `updateMatrixWorld` dipanggil sebelum `localToWorld`.
- Data aset di atas 30 MB dipecah otomatis (`glb-data-2.js`); terbitkan semua berkas di folder pub.
- Sesudah `git pull` atau pindah commit: `ep-urai.py <EP> --timpa`, kalau tidak yang dirakit masih versi lama.

## 15. Selesai dan revisi

**Selesai**
- Pratinjau artefak privat sampai ke user, `motion/tools/simpan.sh <EP>`, commit, push.
- `motion/STATUS-NILAI.md`: baris episodemu saja (keadaan, durasi, kata user, jumlah GAGAL dan LEMAH, model, lama sesi, ongkos tiap tahap). 3–6 sudut khasnya dicatat di `motion/SUDUT.md`.
- **Panen (wajib)**: `python3 motion/tools/cek-panen.py <EP>`. Kode yang bisa dipakai ulang (benda di kode, shader, bunyi, putaran tulang, sudut, suasana) disalin jadi fungsi bernama di `motion/kit/`: asalnya di kepala berkas, kalimat pertama komentar = keterangannya. Resep baru ke `resep-kamera.js` / `resep-suasana.js` dan `motion/resep/asal.json`.
- **Beri nama (wajib)**: gerak racikan di `katalog/nama.json` bagian `racikan` (`"056:klip": ["Duduk memutar katup", "kata cari lain"]`); benda baru punya `nama`, `acuan`, `tahun` di `DATA` kit-nya. Lalu `node katalog/katalog.cjs` dan `… cek`.
- Lapor ke user: link pratinjau, durasi, daftar LEMAH, yang belum dicek, gerak dan resep yang dipakai, yang dipanen. Lalu berhenti.

**Merevisi di container baru**: `motion/tools/siapkan.sh <EP>`, `python3 motion/tools/ep-urai.py <EP>`, ubah, `intip.sh`, gerbang, `simpan.sh`. Hanya bagian yang diminta user. Episode sebelum 053 sudah ditutup user.
**Render MP4** hanya kalau diminta: `render-mp4.py <EP> --pekerja 4`.
**Disuruh lanjut sesudah berhenti**: `git status`, simpan dulu, teruskan dari titik terakhir. Paling banyak 5 sesi episode bersamaan (11 sesi pernah kena limit semua).

**Pelajaran yang membentuk aturan di atas**
- 041–048 versi pertama dikebut dan ditolak user: potret diam tidak menangkap gerak. Kerja paralel bukan alasan melewatkan pemeriksaan.
- 054: rencana tulisan lulus 9,3, videonya 8,0 lalu 8,2, karena revisinya membetulkan dua cacat kecil dan membiarkan kelemahan besarnya. Juri rencana dihapus.
- 055 yang dibuat tanpa kartu ukuran dinilai user 4. Kartunya dipakai waktu menyusun rencana; juri AI-nya dikeluarkan user dari alur (27 Des) karena mahal dan mengulang kerja gerbang.
- 055 alur baru: perkiraan alat meleset selama tidak memakai usul juri, dan sudut yang sudah bagus ikut terganti waktu direvisi. Karena itu yang sudah bagus dikunci waktu revisi.
- 053 sekali jadi dalam sekitar 2 jam karena rencananya lengkap dulu dan NEMBUS sudah 0 sebelum dinilai.
