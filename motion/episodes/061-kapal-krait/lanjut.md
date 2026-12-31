# 061: lanjut dari sini (Tahap 2 berhenti di gerbang, 31 Des 2026)

Branch `claude/eps-061-krait-50dtk`. Belum ada pratinjau. Gerbang GAGAL 2 sesudah 2 kali dibetulkan; menunggu izin user untuk pembetulan ketiga. User menyetujui gerak pengganti ("pakai gerak pengganti dulu").
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 061-kapal-krait`, `python3 motion/tools/ep-urai.py 061-kapal-krait`.

## Yang sudah jadi
- 14 adegan, 51,3 detik, semua punya tempat, kamera, orang, dan waktu kata.
- Ukuran badan satu untuk semua orang: 1,70 m (100%). `ukur-ruang`: 38 dari 38 MUAT.
- `cek-tembus`: NEMBUS 0 dan TAKSAMPAI 0 (cek penuh, lalu tempel, kano, tatap, palka, tiarap, pergi, napas diulang sesudah pembetulan terakhir).
- `cek-alur`: cocok.

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Adegan |
|---|---|---|
| tiarap di belakang senapan mesin, lalu kepala turun ke lengan | `tarik_celah_a` ditahan, tangan ke senapan, kepala ditegakkan kode | 9 tiarap, 12 tatap, 14 pergi |
| mendayung kano duduk menghadap depan, dayung berdaun dua | `sit` ditahan, tangan ikut dayung | 6 kano |
| menahan kano dan menempelkan peledak dengan tongkat, berdua | `sit` ditahan, tangan di tongkat dan dayung | 7 tempel |

## Sudah di Tahap 2
- 8 ledak: enam kapal didekatkan, bola api besar, gerak lambat jatuh tepat di apinya. 6 kano: lambung kapal barang dekat, lampu dan pantulannya, penjaga berjalan di pagar. 11 menit: kaca bening, jarum dan garis terbaca. 10 tabrak: tangan di setir sejak awal, kamera ke peti lebih pelan. 3 dan 13 palka: semua duduk dengan telapak di lantai.
- Efek suara: `sfx.py`, narator median 15,6 dB di atas efek, 7 dari 139 kata di bawah 0 dB, tidak pecah.

## Yang menahan (GAGAL 2)
- 4 intai dan 11 menit, orang b (fungsi `duduk` di `scene.ed`): betis kirinya di x -0,21 (koordinat kapal), tepi tumpukan jala setinggi betis di z -0,87 sampai x -0,24. Di hook dan kapal posisi yang sama tidak kena.
- Pembetulan yang diusulkan: badan dan kedua telapak maju 6 cm ke +x (pose x -0,51 → -0,45, titik pijak -0,21 → -0,15), lalu `cek-tembus` empat adegan b (hook, kapal, intai, menit) sampai bersih, BARU `gerbang.sh --adegan intai,menit`.

## Sesudah lolos
- Pratinjau artefak privat bersama daftar LEMAH di `output/mf/061-kapal-krait/gerbang.md`: hook KAKU, peta awal mirip akhir (10%, batas 13%), pergi KAKU.
- Panen: `tapakRata` (telapak rata sesudah `pijak()`) ke `motion/kit/raih.js`; pantulan lampu di air (`PNT`); suara `lawan` (kapal menggeram di dekat) dan napas tercekat ke `racikan.py`; `cek-panen.py`, `asal.json`, `katalog/nama.json`.
- Catatan alat: `MELAYANG ... telapak N cm` di `cek-tembus` artinya telapak KAKI. Jangan dianggap tangan di lutut.
