# Episode 037 — Woyla / produksi aset sipil dan penghormatan
Base Claude 0aa8af8. Naskah/story: episodes/037-operasi-woyla; aset saja. Tidak mengubah scene.

## Inventaris
- barang-miniatur-jet-sipil: 48 bagian
- perabot-kursi-penumpang-retro: 28 bagian
- barang-lilin-penghormatan: 8 bagian
- barang-tongkat-jalan-kayu: 7 bagian
- barang-lampu-jalan-natrium-retro: 21 bagian
- fasad-paviliun-publik-retro: 131 bagian

Reuse tersedia: pesawat-penumpang (ilustrasi generik nonspesifik), hangar (latar sipil generik), fasad-toko, mr-037-0 (interior generik), perabot-meja-kantor, perabot-kursi, perabot-peta-dinding, perabot-lampu-meja. Tidak ada rekonstruksi pesawat peristiwa, konfigurasi kabin, akses pesawat, perangkat pembajakan/operasi, posisi fasilitas atau urutan tindakan. Miniatur jet adalah properti meja terpisah, tidak menggantikan pesawat spesifik. Kursi tunggal bukan tata letak kabin. Paviliun fiktif bukan replika bandara.

## Referensi
- [Museum of Flight — Commercial Airlines Collection](https://archives.museumofflight.org/repositories/2/archival_objects/23387), [Smithsonian America by Air](https://www.si.edu/spotlight/america-air-exhibit): konteks visual era jet sipil; miniatur fiktif tanpa logo.
- [SFO Museum — Remain Seated](https://www.sfomuseum.org/exhibitions/remain-seated-airliner-passenger-chairs/gallery): bantalan, armrest dan rangka logam kursi generik.
- [London Museum — Walking stick](https://www.londonmuseum.org.uk/collections/v/object-123584/walking-stick/), [Smithsonian candlestick](https://americanhistory.si.edu/collections/object/nmah_994396): pegangan kayu, cincin kuningan dan tatakan dekoratif.
- [Smithsonian high pressure sodium lamp](https://americanhistory.si.edu/collections/object/nmah_995020): warna cahaya; lampu jalan generik, bukan perangkat fasilitas spesifik.
- [Take off in the city centre](https://elibrary.narr.digital/xibrary/10.24053-IV-2021-0098): ciri arsitektur terminal modernis, kaca, ritme kolom dan atap datar; komposisi paviliun sepenuhnya fiktif.

## Build
node tools/forma/kit-woyla-037.mjs
FORMA=/path/sculta node tools/forma-build.mjs barang-miniatur-jet-sipil,perabot-kursi-penumpang-retro,barang-lilin-penghormatan,barang-tongkat-jalan-kayu,barang-lampu-jalan-natrium-retro,fasad-paviliun-publik-retro

Fixture 41 setup numerik: depan, belakang, atas, senja, dua detail, tiga nyala/padam dan samping/rendah miniatur. Final: 6 model / 243 bagian, strict/reproducible/loader 6/6, 41 setup kamera numerik. Semua preview Sculta diperiksa; revisi bantalan kepala, kantong belakang kursi dan sambungan miniatur. Kontrol lampu tiga aset lulus numerik. Menunggu Gerbang 1 visual; potret studio asli dan integrasi scene belum. [QA](../../qa/asset-037-teknis.md) · [Preview](../../qa/preview-037.md).
