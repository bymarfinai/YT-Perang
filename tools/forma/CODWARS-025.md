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
