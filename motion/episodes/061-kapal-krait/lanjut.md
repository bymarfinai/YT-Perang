# 061: lanjut dari sini (Tahap 2 selesai, pratinjau menunggu user, 31 Des 2026)

Branch `claude/eps-061-krait-50dtk`. Pratinjau privat: https://claude.ai/artifact/5Lz3dc3G1o99hiMrEpSjdQ (perbarui artefak yang sama, slug 232ed77b-4285-4236-9ca4-b298afb89a5f). User menyetujui gerak pengganti ("pakai gerak pengganti dulu").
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

## Gerbang: lulus (GAGAL 0, LEMAH 1)
- LEMAH: peta, cuma kamera yang bergerak (isi berubah 1%, batas 7%). User yang memutuskan.
- Sudah dibetulkan: kaki nelayan (melayang, lalu kena jala), kamera peta yang diam, nelayan dan penembak yang kaku.

## Sudah dipanen
- `tapakRata` di `motion/kit/raih.js`; `mesin_lawan` dan `riak_lambung` di `motion/kit/racikan.py`; 9 nama gerak di `katalog/nama.json`. Pantulan lampu di air (adegan kano) belum dijadikan kit.
- Catatan alat: `MELAYANG ... telapak N cm` di `cek-tembus` artinya telapak KAKI, bukan tangan di lutut.

## Menunggu user
- Lihat pratinjau, beri nilai atau revisi. MP4 belum dirender.
- Gerak tiarap di senapan sudah ada di `main` sejak 31 Des 08:35 UTC (`tripo:tembak_tiarap`, `tripo:tembak_tiarap_turun`, kelompok 10, disetujui user); branch ini belum memuatnya. Kalau user mau: ambil dari `main`, ganti klip `tiarap` di adegan 9, 12, 14.
- `katalog/KATALOG.md` dan `katalog.json` belum dibuat ulang: di container ini 126 bahan dari cabang lain tidak terbaca.
