# tools/cozyclay — gerak tokoh dari CozyClay

[CozyClay](https://github.com/HaD0Yun/CozyClay) (AGPL-3.0) dipakai sebagai **alat panggang gerak**. Kodenya tidak disimpan di repo ini.
Yang disimpan hanya spec gerak kita (`assets/gerak/src/*.json`) dan hasil panggangnya (`assets/gerak/*.json`, berupa data sudut sendi).

## Alur

```bash
git clone --depth 1 https://github.com/HaD0Yun/CozyClay /home/user/had0yun/cozyclay   # sekali per container
node tools/cozyclay/bake.mjs jalan          # spec → compile + QA CozyClay → retarget ke rig chars3d (COZYCLAY_DIR bisa diganti)
node tools/cozyclay/galeri.mjs              # dist/gerak-galeri.html: lama | CozyClay: jalan, diam, gestur, Opa masuk/keluar, 5 tab aksi
```

- `bake.mjs` berhenti kalau QA CozyClay (POP/SLIDE/FLOAT/REACH/…) belum bersih. Ikuti `hint` yang dicetak, lalu ubah spec.
- Retarget: posisi 65 tulang X Bot diubah jadi sudut Euler rig `engine/chars3d.js`. Cek FK ulang dengan selisih arah ruas ≤ 5°.
  Panggul boleh condong (`hipX`, untuk tiarap/jongkok) dan paha boleh memuntir (`kR_tw`/`kL_tw`, untuk merangkak/berlutut), karena engsel lutut rig kita cuma satu sumbu.
  Kaki dikalibrasi ke pose dasar X Bot, lalu sikap berdiri diluruskan 70% (`lurus`), karena kaki tokoh kita kurus dan lurus.
  Sudut telapak diambil dari garis pergelangan→ujung jari (`Toe_End`), karena telapak tokoh berupa balok kaku.
- Satuan klip = **meter X Bot**. Engine menskalakan per tokoh dengan `C.skala = 2·kaki_tokoh / 0,889`, jadi satu klip cocok untuk semua tokoh.

## Pustaka (`assets/gerak/*.json`, dipasang build sebagai `window.GERAK_LIB`)

| klip | jenis | dipakai untuk |
|---|---|---|
| `jalan`, `jalan-cepat` | siklus | semua tokoh berjalan. Fase dihitung dari jarak tempuh (telapak menapak di kecepatan berapa pun). Di atas ±1,3 m/s X Bot otomatis pindah ke jalan cepat |
| `diam` | diam | berdiri: napas dan pindah tumpuan. Tiap tokoh punya fase sendiri (`C.seed`) |
| `g-tunjuk`, `g-buka`, `g-kepal`, `g-dua-naik`, `g-kepala`, `g-turun` | gestur | profil waktu perpindahan pose lengan (bahu dulu, siku menyusul, badan ikut) |
| `opa-masuk-kanan/kiri`, `opa-keluar-kanan/kiri` | sekali | Opa (atau tokoh lain) berjalan masuk ke titik pijak / keluar dari titik pijak |
| `tiarap`, `jongkok`, `intip`, `berlutut-bidik` | sekali | 003 jenderal tiarap, berlindung, mengintip lewat lubang, 006 penembak |
| `ngumpet`, `ngumpet-bangkit` | sekali | 009 petak umpet: jongkok meringkuk di balik drum (kepala tak terlihat), lalu bangkit kaget |
| `duduk` (+ `duduk<` = berdiri), `duduk-tulis`, `duduk-ketik` | sekali / diam | 008, 010, 013, 016, 022, 023: duduk di kursi, menulis, mengetik |
| `angkat`, `pikul`, `gali` | sekali / diam | 001/016/022 mengangkat barang, 002 tank tiup diangkat, 022/007 menggali |
| `lempar`, `loncat-kaget`, `hormat` | sekali | 003 Opa melempar remot, 018 laksamana terlonjak, 006/015 hormat |
| `tepuk`, `tertawa`, `teropong`, `lari` | diam / sekali / siklus | 019 tepuk tangan, 014 tertawa, pengintai/fotografer, kabur (003/010) |

`opa-masuk-tunjuk` adalah klip uji pertama dan tidak masuk pustaka. Spec aksi dibuat oleh `tools/cozyclay/aksi-spec.py`.

## Menyalakan per episode

Tulis `window.GERAK_CC=true;` di blok `//@@SET` `story.js`. Baris di luar SET dibuang saat build. Tanpa flag ini episode tidak berubah sama sekali.

- **Jalan dan diam**: otomatis lewat `putC3`. Lengan ikut klip hanya saat lengan episode sedang diam (tidak sedang berpose).
- **Gestur**: otomatis (`gesturCC`). Pose akhir tetap persis yang ditulis episode, hanya perpindahannya yang memakai profil CozyClay.
  Lonjakan > 0,3 rad dalam satu frame dianggap transisi. Transisi di-reset tiap ganti shot atau saat waktu melompat.
- **Opa masuk/keluar**: ganti `putC3(g,x,z,st,t)` dengan `putKlip(g,'opa-masuk-kanan',t0,x,z,st,t)` (atau `opa-keluar-kiri`, dst.).
  Untuk `masuk`: sebelum `t0` tidak terlihat, dan setelah klip selesai arah hadap berputar halus ke kamera.
  Untuk `keluar`: sebelum `t0` tokoh berdiri biasa, dan setelah klip selesai tokoh hilang.
- **Aksi badan penuh**: `putKlip(g,'tiarap',t0,x,z,st,t)`. Klip `sekali` ditahan di pose akhir; klip `diam` diulang di tempat. Nama berakhiran `<` diputar mundur (`'duduk<'` = berdiri dari kursi).
  Kursi: `const K=kursiKlip(g,warna);scene.add(K)` di SET, lalu `taruhKursi(K,x,z,face)` dengan x,z,face yang sama seperti `putKlip(g,'duduk',t0,x,z,st,t,0,face)`. Pakai face tetap supaya kursi tidak ikut berputar dengan kamera. Dudukan berada 0,42 × `C.skala` di belakang titik pijak. Meja, mesin ketik, dan peti ditaruh dengan `posisiTangan(g,'duduk-tulis')` → `{y, maju, lebar}`, karena lengan dan badan tokoh jauh lebih besar dari X Bot.
- **Benda yang dihitung per frame dari waktu lengan** (mis. ukiran 019 yang diangkat ke atas kepala): beri `lenganLangsung:true` di state supaya lengan tokoh itu tidak memakai transisi gestur CC dan tetap pas dengan bendanya.
- **Sesudah aksi**, cek `node tools/qa-tembus.mjs NNN`: tokoh yang condong (ngumpet, tiarap) atau lengan yang lewat (transisi gestur) bisa masuk ke meja/drum di depannya. Mundurkan tokohnya sedikit, jangan memakai pengecualian.
- Siklus `lari` otomatis dicampur di atas ±3,1 m/s X Bot (±1,3 m/s dunia untuk tokoh berkaki pendek). CozyClay tidak punya fase melayang, jadi hasilnya lari kecil.

## Penjaga di engine (hanya jalur klip)

- **Penapak**: pinggul digeser supaya pergelangan kaki terendah tetap di tinggi diamnya, karena proporsi pinggul/kaki tokoh berbeda dari X Bot.
- **Lantai**: ujung dan tumit sepatu tidak boleh di bawah lantai. Saat mengayun, ujung sepatu dijaga setinggi ujung jari X Bot (kolom `tR`/`tL`), karena sepatu tokoh ±1,7× lebih panjang.

## Batas

- Arah jalan harus tetap dalam ±0,62 rad dari kamera, karena wajah berupa gambar dan engine membatasi arah hadap. Lintasan yang menyerong aman.
- Lengan bawah tidak bisa memuntir. Hewan dan `crowd3D` (salinan beku) tidak tercakup.
