# 064: papan versi Claude, 50 detik (31 Des 2026)

Dibuat dari nol; versi 064 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator berhenti di "…a little bit at a time."; bunyi denting bom dari kalimat berikutnya jadi gambar penutup tanpa narasi.
- Benda pengikat: dua bom di kapal sendiri. Angka: 2 BOMBS → 1 BOMB → 2 FEET HIGH → 20 → 19 FEET TO GO.
- Warna: malam biru dengan satu senter hangat; di celah senternya mati, tinggal garis bulan.
- Gerak lambat satu kali: bom pertama jatuh ke laut, 31,4–33,1 dtk.

## Jebakan yang ketemu di sini
- `ukur-ruang.cjs` gagal (`YTMukaTripo is not defined`) kalau `mukaHidup` nyala. Sudah dibetulkan di alatnya: muka hidup dimatikan khusus waktu mengukur.
- Nama `AKn`, `L3`, dan `ikut` sudah dipakai kit `seri`; menulisnya lagi di adegan = seluruh video gagal jalan.
- Bom yang datang dari samping ke pelukan orang telentang selalu memotong lengan. Yang bersih: tangan menjepit ekor bom sejak awal, lalu bom dan tangan naik bersama dari paha ke dada.
- Kepala orang tiarap dan telentang menghadap ke samping di klip aslinya. `nunduk` tidak cukup; ada `muka(A, arah, ubun)` di `scene.ed`: kepala langsung diarahkan ke koordinat geladak.
- `raut: 'tegang'` dan `'sakit'` terbaca seperti menyeringai: dipakai `stern`, `worried`, `shock`.
- Senter digenggam dengan `pegang(…)` di tengah gagangnya, bukan `raih` di titik senter: lengan jadi tidak menembusnya.
- Tiang pagar geladak persis di depan muka kalau orang berdiri di z 0,9–1,6. Digeser ke antara dua tiang (z −0,1 dan 0,5).
- Roda selam: tangan digenggamkan ke lingkarannya (bidang x 1,50, jari-jari 0,236 m dari pusat roda), bukan ke pusatnya.
- Lensa senter tidak bisa disembunyikan lewat nama bagian (`lensa` sudah menyatu); yang diredupkan bahannya, mesh `skyglass`.
- Bom yang masuk air tetap digambar 0,5 dtk sesudah menyentuh permukaan. Kalau dihilangkan tepat di situ, ekornya lenyap sebelum semburannya menutupi.
- `tungganLaras` untuk muka orang di sebelah benda: geser `awak` ke arah mukanya, bukan ke tengah benda.
