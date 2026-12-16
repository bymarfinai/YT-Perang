# Episode 033 — Kapal Vasa / produksi aset
Base Claude 0aa8af8. Naskah: episodes/033-kapal-vasa. Produksi aset saja; scene, VO, efek layar dan status episode tetap.

## Inventaris
- kapal-vasa-1628: 2313 part
- kapal-vasa-bangkai: 1663 part
- kapal-vasa-museum: 1877 part
- kapal-ponton-vasa: 114 part
- barang-pelampung-laut-klasik: 9 part
- barang-motor-mini-roda-kecil: 60 part
- perabot-dudukan-kapal-museum: 20 part
- perabot-platform-museum-kapal: 113 part
- barang-bollard-dermaga-kayu: 23 part

Reuse: fasad-belanda, fasad-belanda-kecil, barang-tong, barang-peti, barang-tali, barang-jangkar, dermaga-kayu, perabot-meja-kantor, perabot-kursi. Pintu istana dari fasad lama; karakter, air, kabel visual, papan puing dan pose kapal tetap scene. Port gelap berbingkai tidak tembus; meriam baru tidak termasuk. Bendera dan lambang ditiadakan. Sekoci/esping tidak dipasang di geladak; model sekoci khusus di luar batch.

## Referensi
- [Vasa Museum model 1:10](https://www.vasamuseet.se/en/visit/exhibitions/the-vasa-model), [foto buritan DigitaltMuseum](https://digitaltmuseum.se/021015510390/vasa-1-10-modellens-bemalning-07-08-19-maj-08-bemalad-och-klar-439-modellen), [foto ornamen](https://digitaltmuseum.se/021015510384/vasa-1-10-modellens-bemalning-07-08-19-maj-08-bemalad-och-klar-439-modellen): sterncastle bertingkat, panel merah, patung berwarna, galeri samping, rigging. Relief sederhana, bukan replika per patung.
- [Vasa Museum FAQ dimensi](https://faq.vasamuseet.se/category/45/article/4707?lang=en), [National Maritime Museum of Ireland](https://www.mariner.ie/vasa-50-years-on/): panjang nominal 69 m termasuk bowsprit, lebar 11,7 m, draft 4,8 m; tiang 47/52,4/39,4 m. Bentuk lambung per level, posisi detail dan layar perkiraan artistik. [Vasa Museum sailing ship](https://www.vasamuseet.se/en/visit/exhibitions/the-sailing-ship): empat layar terpasang; konfigurasi model ilustratif.
- [Vasa Museum pengangkatan](https://www.vasamuseet.se/en/visit/exhibitions/the-salvage), [foto 1961](https://digitaltmuseum.se/011014849367/bargningsflottan-och-publik-vid-bargningen-av-vasa): ponton dan rangka kisi; bentuk generik. Bangkai disederhanakan, bukan rekonstruksi kondisi dasar laut tepat.
- [Vasa Museum support](https://www.vasamuseet.se/en/support-vasa/questions-and-answers-about-the-support-vasa-project): dudukan pajangan visual generik, bukan rekayasa. Motor mini, bollard, platform dan pelampung interpretasi storyboard.

## Integrasi
Haluan engine +Z; scene lama longitudinal X, perlu rotasi oleh reviewer. Draft visual 4,8 m. Museum dengan tiang bawah, bangkai tunggul dan papan rusak; hull bangkai memiliki ceruk dek atas dangkal dipotong dari badan, bukan rekonstruksi interior. Rudder sumbu Y ±.2 rad, roda fl/rl sumbu X. Tidak ada tulisan.

## Build
node tools/forma/kit-vasa-033.mjs
FORMA=/path/sculta node tools/forma-build.mjs kapal-vasa-1628,kapal-vasa-bangkai,kapal-vasa-museum,kapal-ponton-vasa,barang-pelampung-laut-klasik,barang-motor-mini-roda-kecil,perabot-dudukan-kapal-museum,perabot-platform-museum-kapal,barang-bollard-dermaga-kayu

Fixture depan, belakang, atas, senja, dua detail, pose, samping dan rendah khusus. Final: 9 model, 6192 part, strict/reproducible/loader 9/9; 66 setup kamera numerik. Preview Sculta seluruh model diperiksa; revisi bidang merah, transom, ceruk dek bangkai, kabin ponton, setang motor dan akses tangga. Tambahan enam preview 1024 px (buritan/samping tiga varian kapal). Menunggu Gerbang 1 visual; tidak ada potret studio asli. [QA teknis](../../qa/asset-033-teknis.md) dan [galeri](../../qa/preview-033.md).
