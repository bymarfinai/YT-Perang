# P9 — Episode 025 Cod Wars: asset library draft

Base: 8cbda71056b719bd7a209fc549080165215921d8. Independent asset-only branch; no changes to episode scripts, licensed motion format, scene or animation.

## Rebuild
```sh
node tools/forma/kit-codwars.mjs
FORMA=/path/to/sculta-wrapper node tools/forma-build.mjs kapal-penjaga-pantai-islandia,kapal-fregat-inggris,kapal-pukat-inggris,alat-pemotong-jaring,barang-jaring-pukat,ikan-kod,fasad-islandia,gudang-ikan-islandia,gudang-ikan-inggris,fasad-inggris-pesisir,pesawat-patroli-maritim,menara-radar-kubah,kapal-selam-soviet,barang-peti-ikan,barang-pelampung,barang-bolder,barang-winch-kapal,barang-tali-gulung,barang-pelampung-ring
```
Sculta 0.4.7; strict build, no no-strict override. Generator emits all 19 sources. Preview PNGs in qa/forma.

## Reference / observation vs inference
- Óðinn: https://www.shipspotting.com/photos/253551 and https://www.shipspotting.com/photos/382463 — stepped bridge, tall tower, aft funnel, rescue craft, gray hull. Model dimensions, underwater surfaces, deck fittings and period layout approximated; contemporary museum markings omitted.
- Frigate: https://film.iwmcollections.org.uk/record/38963 and https://commons.wikimedia.org/wiki/File:SHIPS_OF_THE_ROYAL_NAVY_1945-1989_HU129982.jpg — Leander-inspired silhouette, raised forward deck, gray superstructure, mast. Generic exterior visual only; not exact HMS Scylla configuration.
- Trawler: https://www.nationalhistoricships.org.uk/register/628/arctic-corsair and https://www.hullmuseums.co.uk/arctic-corsair-north-end-ship-yard — sidewinder deck, black hull, aft bridge, derrick and rigging. Hull and machinery simplified; no working mechanisms.
- Cutter: https://news.hull.gov.uk/31/08/2017/icelandic-delegation-to-donate-maritime-relic/ — historical artifact, deliberately symbolic blunt solid display prop, no cutting function.
- Cod: https://www.marlin.ac.uk/species/detail/2095 — three dorsal fins, two anal fins, pale belly, chin barbel. Color/size variation and spots artistic.
- Iceland harbor: https://icelandmag.is/node/158383 and https://commons.wikimedia.org/wiki/Category:Historical_images_of_Reykjav%C3%ADk_harbour — period environment; generic inferred corrugated houses and warehouse, not surveyed buildings.
- UK harbor: https://maritimehull.co.uk/whats-happening/online-galleries-and-exhibitions/photo-gallery-of-hull-in-1975 and https://www.huckmag.com/article/photos-documenting-a-lost-1970s-fishing-community-in-hull — brick buildings inspired by period setting, not exact addresses; footprint/roof/rear inferred.
- Keflavik: https://commons.wikimedia.org/wiki/Category:P-3_Orion_at_Naval_Air_Station_Keflavik — four-engine maritime aircraft visual. Aircraft, radome, submarine and small harbor props are generic period-inspired exterior drafts. Radar and submarine not exact station or class reconstructions.

## Coordinate / animation contract
Forma x width, y depth/front negative, z up; engine (x,z,-y). Ships rest keel z=0: approximate draft 4.0 m (guard), 4.7 m (frigate), 4.5 m (trawler). Exterior waterline strip marks approximate offset. Grounded building/prop bases. Moving groups: radar, aftradar, lamps, prop (ships); tail (cod); drum (winch); prop1–4, kaki, roda (aircraft). Pivots must be verified in engine before scene integration. No labels in mesh; dressing/signage intentionally deferred until period-specific verification. Assets not a motion deliverable.

## QA scope
Compiler pass and generated orthographic/ISO preview only. These are first-pass exterior models, not approved Gerbang 1; close-up engine dressing, lighting, visual fidelity and detailed pivot tests remain. Do not describe as exact historical reconstructions. No motion format work or scene modifications.

## V2 — Review Claude, 16 Des 2026
- Revisi 9: kod (64 titik penampang, 96 segmen loft, 3 dorsal, 2 anal, bintik dan garis lateral), prop pemotong (pengait tumpul dan rantai dekoratif), tiga kapal (jangkar visual, tangga, ventilasi, tali tambat dan railing), kapal selam (detail kulit, sail, ekor dan prop visual), pesawat (panel, nacelle, antena, roda dengan part sendiri), radar (pintu, ventilasi, railing, tangga dan tanda), gudang Inggris (pilaster, plinth, cornice, kanopi belakang, skylight, tangga dan tanda).
- Referensi ciri terlihat: https://www.marlin.ac.uk/species/detail/2095 ; https://www.fisheries.noaa.gov/species/atlantic-cod/seafood ; https://www.hullmuseums.co.uk/arctic-corsair-north-end-ship-yard ; https://maritimehull.co.uk/whats-happening/online-galleries-and-exhibitions/photo-gallery-arctic-corsair-restoration ; https://commons.wikimedia.org/wiki/File:P-3C_Orion_VP-56_at_NAS_Keflavik_1977.JPEG ; https://www.usrsi.org/h-1 ; https://commons.wikimedia.org/wiki/File:Whiskey_class_submarine.jpeg ; https://www.hullfishingheritage.org.uk/educational-hub/ ; https://news.hull.gov.uk/31/08/2017/icelandic-delegation-to-donate-maritime-relic/ . Ciri dan susunan detail tersembunyi, warna, bentuk panel, ukuran dan letak perlengkapan adalah estimasi visual, bukan replika terukur atau rancangan fungsional.
- 10 aset yang dinilai baik tetap identik byte-for-byte (GLB, src, preview). Fungsi codPeti mempertahankan bentuk isi peti V1.
- Build strict 9/9 lulus. Preview compiler: depan, samping, atas atau ISO belakang sesuai keluaran otomatis, ISO. Galeri: qa/eps025/PREVIEW.md. Bukan potret engine.
- Uji asli: motion/pustaka/uji-codwars.js, menggunakan studio-uji dan formaAktor + formaSiap, palet siang/senja, 3/4 depan/belakang, atas, close-up bertarget koordinat generator, lampu mati/nyala dan pose pivot. Belum dijalankan: skill motion-format asli tidak tersedia di workspace. Hias dan pivot belum diverifikasi visual di engine.
- Status: menunggu Gerbang 1. Tidak mengubah aset episode lain, template, renderer, shader atau efek layar.

## V2.1 — Penutupan produksi aset
Loader asli dan pengujian numerik 19/19 lulus. Lunas kapal selam dipindah turun 0,20 m; pivot prop di engine [0, 3.8, -43.9]. Jaring tetap identik, offset penempatan +0,09 m × skala. QA teknis: qa/eps025/QA-TEKNIS.md. Aset selesai; Gerbang 1 visual, storyboard dan animasi bukan lingkup pekerjaan ini.
