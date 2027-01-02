# Lembar kit (dibaca sekali, sebelum menulis semua adegan)

Cukup ini. Isi berkas kit dan kode episode lama tidak dibuka; kalau satu fungsi butuh rincian, `grep` satu barisnya di `motion/kit/<nama>.js`.
Kode ditulis di `output/mf/<EP>/ep.src` (dibuat `mulai.sh`). Kit dipasang dengan `/*@KIT nama*/`, urut: `langit, laut, medan, alam, efek, drama, tentara, raih, resep-kamera, resep-suasana` (yang dipakai saja). Semua dihitung dari `t`, tidak ada yang disimpan antar-frame.

## Waktu dan adegan
| Tulis | Artinya |
|---|---|
| `kt('=fire')`, `kt('=fire', 1)` | detik kata itu diucapkan (yang pertama, yang kedua). Jangan mengetik detik sendiri |
| `ADEGAN = [[0, 'hook'], [T1, 'pintu']]` | detik mulai dan nama adegan |
| `sst(a, b, t)` | 0 → 1 mulus antara detik a dan b · `pulsa(t - a, kuat)` hentakan sesaat |
| `JW = jamLambat({a, b, v: .17})`, `w = JW(t)` | gerak lambat dari a, normal lagi tepat di b. Benda memakai `w`; kamera dan tulisan `t` |
| `HUD.tampil(html, alfa, skala)` | angka besar di layar |

## Orang (`tentara`, `raih`): urutan tiap frame selalu begini
```js
const SM = tentara('sm', {induk: DUNIA, tinggi: 1.62, senapan: false});   // tinggi = dari ukur-ruang, SAMA di semua adegan
SM.pose('diam', t, {x, z, y: Y(…), ry, raut: 'takut', tengok: [kiri, bawah]});   // 1. angka x z y ry dari ukur-ruang.cjs
turun(SM, .12);                                     // 2. badan turun, telapak tetap menapak (dari ukur-ruang)
tekuk(SM, .20);                                     // 3. membungkuk (dari ukur-ruang)
pegang(SM, 'Right', titik, sumbu, {tebal: .018});   // 4. menggenggam gagang; sumbu ke arah ibu jari
raih(SM, 'Left', titik, {jari, telapak, siku});     //    menyentuh atau menyangga
```
- `pegang`/`raih` mengembalikan kekurangan jangkauan (meter). Di atas 0,03 = tidak sampai: ulangi `ukur-ruang`, jangan digeser dengan kira-kira.
- Gagang telepon radio: `RAIH.gagang(RADIO, bagianGagang, A, 'Right')` sesudah `A.pose()`; kembaliannya titik kabel.
- Ribuan orang dari jauh atau dari atas: kit `pengepung`, `lautanOrang(3000, {baju}).susun(w, i => [x, y, z, hadap])`.
- `SM.jalan('jalan', t, {x, z, ry, mulai})` berjalan tanpa selip · `SM.maju('jalan', t)` jarak tempuh · `SM.sembunyi()` · `SM.tulang('RightHand')` letak tulang · `SM.kepala(false)` kamera dari matanya sendiri.
- `nunduk(SM, angguk, geleng)` · `pijak(SM, 'Right', titik)` kaki di anak tangga · `rangkak(SM, klip, {x, z, ry, d})`.
- Raut sebagai jadwal supaya berpindah halus: `raut: [[0, 'stern'], [3.2, 'shock']]` (detik = `T_NOW`). Lampu tepi di frame itu: `tepi: {warna, kuat}` atau `0`.
- Raut yang biasa dipakai: `tegang worried takut shock stern sad neutral sakit happy smirk`. `lirik: 1` = mulut bicara.

## Benda dan ledakan
| Tulis | Artinya |
|---|---|
| `formaAktor('kunci', {induk, pos, ry, s})` | benda stok (kuncinya juga di `glb.txt`) · bagian bergerak: `.userData.parts['pintu']` · simpul tanpa `r_` yang mau disembunyikan sendiri: `pisah: {bola: /^bola_/}` → `parts.bola` |
| `PUF.awal(); API.awal(); EFEK.awal(w, cam); DRAMA.awal();` … `DRAMA.akhir(); EFEK.akhir(); PUF.akhir(cam); API.akhir();` | pembuka dan penutup tiap frame, sudah ada di kerangka |
| `EFEK.bom(u, x, y, z, s)` · `EFEK.air(…)` · `EFEK.moncong(u, [x,y,z], arah, s)` | ledakan di tanah · di air · tembakan laras. `u` = detik sejak terjadi |
| `EFEK.guncang(t, [[detik, x, z, s]], cam)` | guncangan kamera |
| `kenaMesin(d, titik, arah, {s})` · `lempar('kaca' \| 'selongsong', u, n, …)` · `rentetan(w, a, b, rps, …)` | benda kena tembak · pecahan melayang · senapan mesin |
| `asapTerus(t, n, benih, sumber, o)` · `API.push(x, y, z, lebar, tinggi, benih, kuat)` · `semprotAir(…)` | asap · api · air dari selang |
| `/*@KIT darurat*/` → `DARURAT.kepal(A)` · `.parasut()` + `.buka(g, u)` · `.semprot(t, asal, arah, k)` · `.perban().lilit(siku, tangan, k)` | ketakutan tanpa lengan menyilang · parasut mengembang · semburan pemadam · perban melilit (dari 055) |
| `/*@KIT udara*/` → `UDARA.rimba()` + `.atur(w, laju)` · `.awanLaju({laju, alt})` · `.letusan(u, p, s, benih)` · `.jejak(G, p, w, {…})` · `.nyalaNosel([[induk, x, y, z]])` · `.jangkauan(induk, [x,y,z])` → `(jari, k, alfa)` | hutan dan sungai dari udara, awan lewat cepat, ledakan antipesawat, jejak bensin/asap/api, nyala jet, lingkaran jangkauan bensin di peta (dari 063, belum dinilai user) |
| `ombakH(x, z, t)` | tinggi air; kapal dan perahu ikut |
| `alam(MD, {…})`, `AL.jejakLangkah`, `AL.kawah`, `AL.tanam` | tanah, jejak, kawah, pohon (kepala `alam.js` kalau adegannya di darat) |

`kecil.js` (dari 059, belum dinilai): `bayanganPesawat()` menyapu tanah · `percikLogam(q, x, y, z)` gembok ditembak · `campurPal(a, b, k)` suasana berpindah di dalam satu adegan · `topiPelaut(jenis)` topi lepas (062) · `lipatBadan(obj, {z0, l, sudut})` badan kapal bengkok sedikit demi sedikit (062). Belum dimuat otomatis: salin fungsinya ke adegan.
`kapal-malam.js` (dari 060, belum dinilai): `armadaSiluet({benih, n, pesan, kosong})` puluhan kapal pengangkut dari jauh, tidak ada yang bersentuhan · `berkas(dari, ke, lebar, terang, lampu)` lampu sorot di udara malam.
`pandangan.js` (dari 068, belum dinilai): `kacaBerlubang(l, t, benih)` lubang peluru bergerigi di kaca · `selaputMata()` pandangan kabur, kelopak mata, tersapu air mata (`U.uK`, `U.uL`, `U.uB`) · `jamBensinBening()` jam bensin tembus pandang, `isi(0..1)` · `lingkaranBidik()` cincin bidik di kaca kokpit
`kain.js` (dari 070, belum dinilai): `kain(G, k, w, rebah, arah)` kain digenggam, melayang, rebah di lantai · `remas(geo, asal, k)` kertas bertulisan diremas. Belum dimuat otomatis, salin ke adegan. Bunyinya di `racikan.py`: `kapstan`, `remas_kertas`, `gelas_beradu`.
`tinta-peta.js` (dari 070, belum dinilai): warna merembes dari satu titik ke seluruh daratan di peta meja, dan jejak tinta di belakang kapal (`UT.uTr`, `UT.uJk`). Belum dimuat otomatis, salin dan sesuaikan ke petanya.

Padang rumput tinggi tempat orang sembunyi: `AL.rumput({titik: [[x, z, tinggi, lebar 1..4], …]})` (contoh: `padang()` di 059). Orang tiarap butuh rumput sekitar 1 m.

## Suasana
`RS.pasang()` sekali, lalu `EP.pal = n => 'malam-laut'`. Namanya: `siang-laut kelabu-laut tabir-asap geladak-terbakar sore-emas fajar-laut pantai-tropis malam-laut malam-padang kabut-hutan padang-siang padang-fajar salju-siang salju-senja salju-terang landasan langit-tinggi kokpit kabin-pesawat bawah-laut ruang-kapal-selam darurat-merah ruang-banjir ruang-batu kantor-lampu`.

### Cuaca (`/*@KIT cuaca*/`, sesudah `resep-suasana`; **belum dinilai user**)
Resep jadi: `gerimis-pagi hujan-deras badai-petir badai-laut badai-pasir`. Satu angka 0..1 per cuaca, boleh berubah menurut t.
```js
CUACA.alam(AL);                                                        // sekali: tanah ikut basah
PUF.awal(); … CUACA.atur(t, {...RS.pakai(nama).cuaca});               // TIAP frame, juga waktu cerah (isi {})
CUACA.atur(t, {hujan: .8, petir: [[6.35, .55, 2.7]], angin: [5, 2]});  // petir = [detik, km, arah]
```
`badai` laut mengamuk · `debu` .2 tipis, 1 badai · `tembok` dinding pasir datang · `atap` daerah kering · `geser` hujan menyongsong kendaraan · `CUACA.kaca` tetes di kaca · `CUACA.hempas` ombak pecah di haluan. Bunyi: `from cuaca import *`, `petir(C, 6.35, .55)` dengan detik dan km yang sama. Contoh: `motion/resep/uji-cuaca.src`.
Air masuk ruang: kit `bocor` (`genangan(induk)`, `atapBocor(induk, {celah, atap, lantai, titik}).atur(w, {deras, y})`). Peluncur roket dan kendali macet: kit `peluncur` (`ikutPeluncur(PLC, A, u, ry)`, `sudutKendali(u)`). Ruang dan orang sesudah ledakan: kit `rusak` (`jelagaRuang(grup, {pusat, atap, lantai})`, `kotorBadan(A, {benih, kaos, kulit})`, `kabelPutus`, `lubangBara`; `.k.value` 0 = bersih, 1 = hancur). Asal 201, belum dinilai user.

## Kamera: `[t0, RK.<nama>({a: t0, b: t1, …})]` di `BIDIKAN`
| Nama | Yang dilihat | Yang diisi |
|---|---|---|
| `mataPilot` · `cerminKokpit` · `hidungKaca` | dari mata pilot · lawan di cermin · lewat hidung kaca | `benda`, `mata`, `lihat` (`cermin`) |
| `atasEkor` · `lewatBidikan` | pengejar di belakang ekor · sasaran di lingkaran bidik | `benda`, `dari`, `lihat` · `penembak`, `sasaran` |
| `ikutBelakang` · `depanMenoleh` | menempel di belakang · di depan benda yang melaju | `jalur`, `jam`, `jarak` |
| `tungganLaras` · `susurLaras` · `dalamTabung` | di atas laras · dari moncong ke muka · dari dalam laras | `benda`, `ujung`, `awak` · `benda`, `moncong`, `muka` · `mulut`, `arah`, `dalam` |
| `lewatCelah` · `balikKaca` | lewat celah atau lubang · muka di balik kaca jarum | `celah`, `lihat`, `mundur` · `kaca`, `muka`, `jarak` |
| `lensaTanah` · `bawahPerut` | lensa di tanah · di bawah perut yang lewat | `titik`, `lihat`, `tinggi` · `titik`, `jalur`, `jam` |
| `tegakLurus` · `naikLurus` · `turunMenembus` | dari atas · naik · turun menembus geladak | `pusat`, `tinggi` · `dari`, `tinggi` · `atas`, `bawah`, `arah` |
| `mundurUngkap` · `bendaKeLensa` | mundur dari detail · benda lewat dekat lensa | `detail`, `arah`, `jarak` · `jalur`, `lewat`, `jam` |
| `mataPelaku` · `potongan` | dari mata pelakunya · dalam dan luar sekaligus | `kepala`, `lihat` · `pusat`, `normal`, `jarak` |

**Kaki tidak meluncur dan napas dingin** (`/*@KIT tapak*/`, sesudah `tentara` dan `efek`; asal 066): `jalanTapak(A, pasang, lama, {klip})` untuk gerak campuran (kaget lalu lari, berputar sambil jalan), dihitung sekali di `siapkan()`; `uap(A, w, benih, kuat)` = uap napas. Orang bersenapan yang membungkuk atau bergoyang: `RAIH.tekukSenapan`, bukan `tekuk` (tangannya terlepas).

Shot baru: `rel([[t, [p], [s], fov], …])`. Lewat dekat kepala atau dinding = kamera di dalam benda: itu kesalahan nomor satu di 055.
