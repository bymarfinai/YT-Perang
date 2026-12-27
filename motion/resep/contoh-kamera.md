# Contoh terbaik per resep kamera (dari scene.ed, apa adanya)

Konvensi bersama (kit `motion/kit/`):
- `rel(K)` (drama.js): spline Catmull-Rom antar kunci `[t, p, s, fov]`; `p` = letak kamera, `s` = titik yang dilihat.
- `geser(a, b, pA, pB, sA, sB, fov)` (seri.js): lerp `p` pA→pB dan `s` sA→sB dari detik a ke b.
- `bidikanDari(BIDIKAN)` (seri.js): pilih entri `[t, f]` terakhir yang `t <= sekarang`.
- Kunci tambahan yang dibaca seri.js: `goyang` (bawaan .01), `miring` (roll radian, `cam.rotateZ`), `bebas: 1` (tidak dijepit di atas tanah).
- `dari('nama', W, A, B)` / `potong(t0, t1, W, A, B)` (052): `[t0, W(rel([[t0, ...A], [t1, ...B]]))]`.
- Hampir semua pembungkus = `obj.localToWorld(V3(...p))` dan sama untuk `s`, jadi angka di bawah adalah koordinat lokal benda (sumbu +z = depan benda kecuali disebut lain).

---

## mataPilot — 052 Robert Johnson, `hook`
```js
dari('hook', K_, [[.0, 1.33, -.40], [.0, 1.455, .5], 72], [[.0, 1.36, -.33], [.0, 1.475, .5], 66]),
```
- Pembungkus: `L_ = (x,y,z) => PSW.localToWorld(V3(x,y,z)).toArray()`, `P_ = f => t => ({...B, p: L_(...B.p), s: L_(...B.s), goyang: .016, bebas: 1})`, `K_ = f => P_(t => ({...B, p: [x, y + 1.62, z - .43], s: [x, y + 1.62, z - .43]}))` = koordinat kokpit rinci (titik 0 di lantai kokpit, mata pilot ±y 1.33–1.36 + 1.62).
- Benda: pesawat Johnson `PSW`. Kamera di kepala pilot (z −.40 → −.33, maju 7 cm), lihat lurus ke depan sedikit naik (s z +.5, y +.12). fov 72 → 66 (lebar, menyempit).
- Miring/goyang: cakrawala miring karena `PSW.rotation` (oleng, `posePsw`), goyang .016 + `kuatRt(w)` × .018 saat di dalam (`BIDIK` menambah guncangan dari kerusakan).

## hidungKaca — 042 Old 666, `serang`
```js
[tl('serang'), P_(rel([[tl('serang'), [.46, 3.52, 3.75], [-.10, 3.10, 7.2], 60], [tl('lempar'), [.42, 3.52, 4.05], [-.08, 3.12, 7.2], 58]]), .10)]
```
- Pembungkus: `L_ = (x,y,z) => PSW.localToWorld(V3(x,y,z)).toArray()`; `P_ = (f, k = 0) => t => { g = k ? guncang(JW(t), HT) : 0; p: L_(p + g*k), s: L_(s + g*k*.5), goyang: .004, bebas: 1 }` (k = kuat guncang hantaman).
- Benda: pengebom B-17 `PSW`, hidung kaca di z ≈ +4..+7. Kamera di belakang bahu kanan pembidik (x +.46, y 3.52), lihat ke depan-bawah lewat kaca hidung (s z 7.2, y 3.10). Maju 30 cm, fov 60 → 58. Guncang k = .10.

## cerminKokpit — 052, `cermin`
```js
dari('cermin', K_, [[.13, 1.43, -.10], [.003, 1.555, .30], 54], [[.06, 1.49, .06], [.001, 1.563, .30], 44]),
/* cerminnya: */ m.position.set(0, 1.565, .3065); m.rotation.y = PI; KK.add(m);   // KCM, PlaneGeometry(.215,.05), map: RCM.texture
function rekamCermin() { ... camC.position.set(1.5, ALT + 4.4, -3.2); camC.lookAt(LWN.position.x*.8, LWN.position.y + 1.2, LWN.position.z); REN.setRenderTarget(RCM); REN.render(S, camC); ... }
```
- Pembungkus `K_` sama dengan mataPilot. Cermin = bidang di kokpit (`KK`) di lokal (0, 1.565, .3065) yang teksturnya render target dari kamera kedua `camC` (fov 9.5, aspek 4.3) di belakang kepala melihat ke lawan.
- Kamera mendekat dari mata pilot ke cermin (z −.10 → +.06, y 1.43 → 1.49), fov 54 → 44 (zoom masuk sampai cermin penuh).

## lewatBidikan — 052, `tak`
```js
potong(tl('tak'), tTk2, B_, [[0, 3.0, .15], [2.4, .4, 1], 42], [[0, 3.0, .15], [-.3, .2, 1], 34]),
```
- `E_ = f => t => { letakLwn(TMP, JLR[n], JW(t)); p,s = TMP.localToWorld(...) , goyang .004, bebas }` (lokal pesawat lawan sesuai jalurnya).
- `B_ = f => t => { e = E_(()=>({p: B.p, s: B.s}))(t).p; return {p: e, s: [PSW.x + B.s[0] + .5*sin(5.3t), PSW.y + 2.5 + B.s[1] + .35*sin(6.7t), B.s[2]], fov, bebas: 1, goyang: .02} }`: p = mata pilot lawan (lokal lawan [0, 3.0, .15]); s = **simpangan bidik dari pesawat Johnson** dalam meter (x 2.4 → −.3, y .4 → .2) + ayunan sinus (bidikan goyah lalu mengunci).
- Lingkaran bidik = lapisan (overlay) di layar, bukan bagian kamera. fov 42 → 34.

## atasEkor — 052, `belakang`
```js
dari('belakang', P_, [[1.75, 4.7, 1.6], [-1.6, 3.6, -9], 58], [[.55, 4.1, -.2], [.1, 3.5, -9], 48]),
```
- Pembungkus `P_` (lokal `PSW`, goyang .016, bebas). Kamera di atas-kanan badan di belakang kokpit (y 4.7 ≈ 2 m di atas kanopi), lihat ke belakang (s z −9 = di belakang ekor) dan sedikit turun. Bergeser ke tengah dan turun (x 1.75 → .55, y 4.7 → 4.1), fov 58 → 48. Tambahan goyang .055 untuk adegan ini di `BIDIK`.

## ikutBelakang — 039 Lost Battalion, `terbang` (benda bergerak umum: merpati)
```js
[tl('terbang'), gG(t => { const p = posT(t), q = posT(t - .16), k = antara(t, tl('terbang'), AKn('terbang')); return {p: [q.x + lerp(.42, -.30, k), p.y + lerp(.46, .30, k), p.z - lerp(1.75, 1.45, k)], s: [p.x * .9, p.y - .05, p.z + 1.6], fov: 54, goyang: .03}; })]
```
- `gG = (f, L = LD) => t => { g = goncang(t, L, B.p); p += g, s += g*.5 }` (guncang dari ledakan di dekatnya).
- Benda: merpati, `posT(t)` = posisi di jalurnya (maju ke +z). Kamera di posisi benda 0,16 dtk yang lalu (`q`), +1,75 m di belakang, +.46 m di atas, sisi bergeser kanan → kiri; lihat 1,6 m di depan benda. fov tetap 54, goyang .03.
- Varian lain: 047 `tembus` (peluru, kamera di garis a→b, 1,25 m di belakang + (.10, .30)), 041 `torpedo` (`G_` guncang, x kamera = x torpedo − 12,5…26), 042 `tukik` (pesawat menukik, `TKK(u − .1 − .1u)` dari 24–20 m di belakang/13–16 m di atas).

## depanMenoleh — 048 Pulau Wake, `tembak`
```js
q0('tembak', [[0, [.62, 4.72, 8.3], [-.28, 4.45, 5.0], 48], [.6, [.95, 4.75, 10.4], [-.30, 4.5, 5.6], 46], [2.6, [1.2, 4.8, 13.0], [-.3, 4.5, 6], 44]])
```
- `q0 = (n, K) => [tl(n), rel(K.map(([u, ...r]) => [tl(n) + u, ...r]))]` (waktu relatif awal adegan; koordinat dunia, meriam di dekat z ≈ 5, laras mengarah +z).
- Kamera terbang mendahului peluru ke +z (z 8.3 → 13.0, makin lambat: 2,1 m di 0,6 dtk pertama — gerak lambat), menoleh ke belakang ke mulut laras (s z 5 → 6). Sedikit ke kanan (x .62 → 1.2). fov 48 → 44.

## dalamTabung — 046 Venturer, `luncur`
```js
[X('luncur'), G_(diKapal(V), [X('luncur'), [-.72, 2.82, 22.3], [-.62, 2.70, 30], 66], [tTb, [-.72, 2.82, 22.9], [-.62, 2.70, 30], 62])]
```
- `G_ = (f, ...a) => t => f(rel(a)(t))`; `diKapal = g => r => ({p: lok(g, ...r.p), s: lok(g, ...r.s), fov})`, `lok = (g,x,y,z) => g.localToWorld(V3(x,y,z))`.
- Benda: kapal selam `V` (Venturer), tabung haluan kiri di x −.72, y 2.82. Kamera di sumbu tabung (z 22.3, di dalam), lihat lurus keluar ke depan (s z 30). Maju 60 cm, fov 66 → 62 (lebar; dinding tabung mengisi tepi).
- Varian: 043 `habis` `RR('habis', [0, [-.6, 7.13, .30], [-4.2, 7.02, .34], 38], ...)` (tabung kosong menghadap ke laut, fov 38); 050 `hook`.

## lensaTanah — 047 KV Raseiniai, `antre` (kolong truk)
```js
jl(awl('antre'), awl('kv'), [1.55, g0(1.5, 43, .30), 43.2], [1.5, g0(1.5, 43, .95), 50], 60, [1.75, g0(1.5, 43, .55), 43.0], [1.1, g0(1.5, 43, 1.5), 50], 56)
```
- `jl = (a, b, p0, s0, f0, p1, s1, f1) => [a, rel([[a, p0, s0, f0], [b, p1, s1, f1]])]`; `g0 = (x, z, h) => AL.tinggi(x, z) + h` (tinggi di atas tanah kit alam).
- Lensa 30 cm di atas jalan, memandang sepanjang jalan agak naik (s 7 m di depan, 95 cm); truk lewat di atasnya. Akhir naik ke 55 cm dan menengadah (s 1.5 m). fov 60 → 56.
- Varian: 044 `tentara` (K_ obyek: `[[0, [.62, .16, 17.4], [.55, 1.75, 24], 60], ...]` lensa 16 cm di salju, menengadah ke sepatu), 053 `datang` (`K(13.0, .42, -76.6 + .8u)` di geladak, roda lewat di atas).

## tegakLurus — 050 USS Tang, `atas`
```js
[X('atas'), G_(dunia_, [X('atas'), [46, 176, -36], [46.5, 0, -36], 58], [cAtas, [48, 166, -36], [48.5, 0, -36], 58])]
```
- `G_ = (f, ...a) => { R = rel(a); return t => f(R(t)); }`, `dunia_ = r => r` (dunia).
- Kamera 176 m di atas, s tepat di bawahnya (selisih x .5 supaya `lookAt` tidak tegak sempurna/gimbal), turun 10 m dan geser 2 m. fov tetap 58.
- Varian miring: 053 `putar`: `{p: KV(-9 + 1.2u, 86 - 3u, 24), s: KV(-16.5, 12, 1.5), miring: .16 + .05u, fov: 63}` (`KV` = V3 dengan y + DK tinggi geladak) — hampir tegak lurus di atas menara, roll .16 → naik.

## naikLurus — 044 Audie Murphy, `sendiri`
```js
sendiri: [[0, [.40, 9.6, -5.0], [.10, 0, -4.0], 50], [.25, [.45, 10.6, -5.5], [.10, 0, -4.4], 50], [1, [.9, 19.0, -8.8], [.2, 0, -6.6], 50]],
```
- Obyek `K_` per adegan; `kE(n, d, ...K)` mengubah u 0..1 ke detik adegan; `BIDIKAN` menambah `YT` (tinggi geladak) bila dekat pusat (hypot(x,z) < 6) atau `y1 = AL.tinggi + h` bila jauh. Titik 0 = kendaraan Murphy.
- Kamera hampir tegak di atas kendaraan (s di tanah, selisih horizontal ±1 m), naik 9.6 → 19 m sambil mundur sedikit (z −5 → −8.8); fov tetap 50 → ladang terungkap.
- Varian: 039 `kepung`: `p: [lerp(.4, 1.2, k), lerp(h0 + 3.2, 23, k), lerp(5.4, 15.5, k)], s: [0, lerp(h0 + .6, .2, k), lerp(-1, -.6, k)]`, `k = E.io(...)` (naik dari bibir lubang ke 23 m, sambil mundur).

## tungganLaras — 048 Pulau Wake, `tahan`
```js
q0('tahan', [[0, [.42, 5.75, 5.6], [.12, 4.45, -1.6], 31], [4.6, [.36, 5.5, 4.3], [.10, 4.52, -2.0], 31]])
```
- `q0` lihat depanMenoleh (dunia; meriam pantai, awak di z ≈ −1.6, laras ke +z).
- Kamera di atas ujung laras (y 5.75 ≈ 1,3 m di atas sumbu, z 5.6 dekat moncong), melihat balik sepanjang laras ke awak (s z −1.6). Merayap 1,3 m ke arah awak dan turun 25 cm dalam 4,6 dtk. fov sempit 31 (laras memendek, awak besar).
- Varian: 043 `tabung` `TBL(t, .36, 3.0 - .2 * SIAP(t), .1)` → `TBL(t, .12, 1.55, 5.2)` (menempel di atas tabung torpedo yang berputar, fov 60); 046 `putus` (di atas deret lampu menghadap juru torpedo).

## susurLaras — 044 Audie Murphy, `murphy`
```js
murphy: [[0, [.10, 3.10, .42], [-.02, 3.12, -2.0], 44], [1, [.07, 3.08, .22], [-.02, 3.14, -2.0], 42]],
```
- Obyek `K_` 044 (lihat naikLurus; y + `YT`). Senapan mesin di z ≈ 0 mengarah +z, Murphy di z ≈ −2.
- Kamera di depan/atas moncong (z +.42 → +.22), segaris laras (x .10, y 3.10 ≈ tinggi laras), lihat sepanjang laras ke muka penembak (s z −2, y 3.12). Mendekat 20 cm, fov 44 → 42. Guncang tembakan dari `BIDIK`: `q = .012 * clamp(...)` saat `menembak(w)`.
- Varian: 047 `incar` `jl(..., [.12, g0(0, 26, .92), 25.35], [-.98, g0(-1, 27.6, .98), 27.9], 46, ...)` (di depan moncong senapan lawan).

## balikKaca — 046 Venturer, `dalam` (bagian panel baterai)
```js
[X('dalam'), G_(r => r, [X('dalam'), [-.74, 1.50, 1.72], [-.13, 1.27, 2.60], 54], [tPan, [-.70, 1.48, 1.78], [-.14, 1.28, 2.60], 52])]
```
- `G_ = (f, ...a) => t => f(rel(a)(t))`, `r => r` = dunia ruang kendali (ruang dibangun di titik dunia sendiri). Lalu bidikan berikut di `tPan` menempel di panel, muka juru listrik terlihat di balik kaca jarum.
- Paling bersih untuk fungsi umum: 053 `radio`: `[MS('radio'), rel([[MS('radio'), [.004, 1.195, 1.135], [0, 1.20, .3], 47], [Z('radio'), [-.004, 1.20, 1.10], [0, 1.205, .3], 47]])]` — kamera di dalam kotak radio tepat di belakang kaca jarum (z 1.135), lihat lurus keluar ke muka operator (s z .3, ±0,8 m), hanyut 4 mm kiri-kanan, fov 47. Jarum/kaca jadi lapisan depan.

## lewatCelah — 049 U-559, `laci`
```js
[a_('laci'), t => { const w = JW(t), u = w - W0('laci'), v = clamp(.10 * sst(.12, .22, u) + .28 * sst(.42, .55, u) + .62 * sst(.72, 1.0, u)); return {r: 1, p: [1.80 - .30 * v, 1.306, -1.725], s: [.95 - .3 * v, 1.36 + .08 * sst(1.6, 2.2, u), -1.715 + .05 * sst(1.6, 2.2, u)], f: 70}; }]
```
- `a_ = tl`; `r: 1` = koordinat ruang kendali (`Rk = K => t => { B = rel(K)(t); B.r = 1; return B; }`, diubah ke dunia di BIDIK); `f` = fov.
- Kamera di dalam laci (y 1.306, di belakang buku), ikut laci yang ditarik keluar dalam tiga sentakan (`v` 0 → 1, x 1.80 → 1.50), lihat ke arah bukaan (s x .95 → .65), lalu naik sedikit ke muka penarik. fov 70 (lebar, dinding laci jadi bingkai).
- Varian: 049 `naik` `Rk([[a_('naik'), [-1.915, 1.50, -1.43], [-1.0, 1.50, -1.52], 82], ...])` (di balik jari-jari roda katup, fov 82); 047 `celah` (celah intip: `[.02, YD + 1.0, .93] → s [.1, yt(1.15), 20]`, fov 40 → 34).

## mundurUngkap — 053 Buang-Ly, `laut`
```js
[MS('laut'), t => { const u = (t - MS('laut')) / (Z('laut') - MS('laut')), d = 1.05 * Math.exp(6.1 * u * u * (1.55 - .55 * u)), k = sst(.12, .85, u), ar = V3(lerp(1, .45, k), lerp(.02, .95, k), lerp(-.10, -.75, k)).normalize(), c = KK(.32, 1.17, -.95); return {p: c.clone().addScaledVector(ar, d).toArray(), s: c.clone().add(V3(0, -.03, 0)).toArray(), fov: 44, goyang: .004}; }]
```
- `KK = (x,y,z) => KOK.localToWorld(V3(x,y,z))` (lokal pesawat kecil `KOK`). Titik `c` = muka anak di jendela.
- Jarak mundur eksponensial `d` 1,05 m → ±1,05·e^6.1 ≈ 470 m; arah mundur berputar dari samping (1, .02, −.1) ke atas-belakang (.45, .95, −.75), selalu melihat muka (pesawat mengecil jadi titik di laut). fov tetap 44, goyang .004.
- Varian: 045 `hook` `cL(0, [[0, [.4, 1.7, -51.6], [-3.6, .72, -50.35], 48], [T0b, ...]])` lalu `cL(T0b, [[T0b, [4.6, 2.5, -48.5], ...], [T1, [21, 7.4, -69], [-4, 2.9, -45], 46]])` (dari kabel bom mundur ke potongan haluan).

## bendaKeLensa — 051 Penjara Amiens, `bom`
```js
bom: kE('bom', [0, [16.7, .50, -70.6], [17.3, 3.2, -48], 56], [.30, [16.7, .50, -70.7], [17.3, 3.3, -48], 56], [1, [15.6, .80, -77.5], [16.8, 6.2, -48], 56]),
```
- `kE = (n, ...K) => rel(K.map(([u, p, s, f]) => [T0[n] + u * D_(n), p, s, f]))` (u 0..1 adegan); dunia.
- Lensa 50 cm di salju di depan tembok, menengadah ke tembok (s 22 m di depan, 3 m); bom memantul lewat di samping lensa (jalur bom yang diatur dekat kamera, bukan kameranya). Diam 30%, lalu mundur 7 m dan naik (bata beterbangan ke kamera). fov 56.
- Varian: 046 `hilang` `{p: [c.x + 16, c.y + 40, c.z - 26 + v], s: [c.x + 1, c.y - 8 - 2v, c.z + 2], fov: 56}` (topi jatuh lewat lensa); 052 `habis` (selongsong lewat, `E_` lokal lawan, gerak lambat).

## mataPelaku — 039 Lost Battalion, `tulis`
```js
[tl('tulis'), gG(geser(tl('tulis'), AKn('tulis'), [.075, h0 + 1.55 + .42, .52], [.03, h0 + 1.55 + .37, .45], [.012, h0 + 1.55, .115], [.006, h0 + 1.55, .115], 37))]
```
- `geser` lerp; `gG` guncang ledakan; `h0` = dasar lubang, kertas di y h0 + 1.55, z ≈ .115.
- Kamera 42 → 37 cm di atas kertas dan 40 cm di depan (mata penulis), lihat ke ujung pensil; mendekat 7 cm. fov 37. Tangan kelihatan di bawah bingkai.
- Varian dalam pesawat: 053 `tulis` `dKK(rel([[MS('tulis'), [.02, 1.27, .0], [.09, .75, .37], 52], [Z('tulis'), [.03, 1.20, .05], [.09, .75, .37], 52]]))` (`dKK` = lokal `KOK`, bebas; dari mata ayah menunduk ke lutut). 051 `perintah`: `kokLihat(t, [.30 + .01k, 1.455 - .02k, .045 + .01k], [.292, 1.02, .172 - .015k], 42)` (`P3(KOK, ...)`).

## turunMenembus — 041 Tanker Ohio, `bawah`
```js
[tl('bawah'), K_(rel([[tl('bawah'), [9.5, D + 1.5, -5.4], [-1, D + 1.2, -6.2], 46], [kt('=feet') - .05, [13, D - .6, -4.6], [-1, D - 1.3, -5.2], 46], [kt('=10000') + .2, [27, 7.4, -3.6], [-1, 6.6, -3.8], 45], [tl('telepon'), [32, 6.8, -3.2], [-1, 6.4, -3.2], 45]]))]
```
- `K_ = f => t => ({...B, p: WK(...B.p), s: WK(...B.s)})`, `WK = (x,y,z) => KPL.localToWorld(V3(x,y,z)).toArray()` (lokal kapal); `D = 11.05` = tinggi geladak.
- Kamera di samping (x 9.5) setinggi geladak (D + 1.5), turun menembus garis geladak ke D − .6 sambil melihat ke tengah kapal (s x −1), lalu mundur ke x 27–32 sehingga irisan tangki di bawah geladak kelihatan. fov 46 → 45. Kapal dibuat "terbelah samping" (palet `belah`).

## bawahPerut — 051 Penjara Amiens, `rendah`
```js
else if (n === 'rendah') { const q = pRdh(0)(w); B = {p: [q[0] + .1, q[1] - .95, q[2] - 2.6], s: [q[0] + .9, q[1] - .2, q[2] + 22], fov: 66}; }
/* jalur pesawat: */ const pRdh = i => v => { const z = -262 + [0, 21, 44][i] + 66 * (v - W0.rendah); return [[-10, -4.5, -15][i] + .5 * Math.sin(v * 1.7 + i), [12.8, 11.6, 10.6][i] - 7.6 * sst(-222, -150, z) + 5 * sst(-100, -50, z), z]; };
```
- Dunia; pesawat pertama terbang ke +z 66 m/dtk dengan tinggi berubah (menukik rendah lalu naik di atas atap).
- Kamera menempel 95 cm di bawah dan 2,6 m di belakang titik pesawat, lihat 22 m ke depan sedikit naik; perut pesawat mengisi atas layar, atap/tembok menyapu di bawah. fov 66.
- Varian benda lewat di atas kamera diam: 053 `dorong` `G_(rel([[MS('dorong'), K(28.7, 1.15, 25.2), K(15, 2.0, 20), 58], ..., [Z('dorong'), K(29.6, .7, 22.0), K(23, 2.9, 20), 64]]), [[tD + .95, .05, .8]])` (di luar tepi geladak, heli didorong lewat atas kepala; `G_` = guncang noise pada t); 046 `hook` (`diKapal(V)` [2.5, 10.2, −13] → s [−3, 13, 40], U-864 lewat di atas).

## potongan — 047 KV Raseiniai, `getar`
```js
jl(awl('getar'), awl('besar'), [-3.70, YD + .84, 1.08], [0, YD + .62, 1.02], 48, [-3.50, YD + .84, 1.04], [0, YD + .62, .98], 46)
```
- `jl` = dua kunci `rel`; `YD` = tinggi lantai dalam tank (dunia, tank di titik 0 menghadap +z).
- Kamera 3,7 m di samping kiri tank tegak lurus pada dinding yang dipotong (material kedua dengan `clippingPlanes = [new THREE.Plane(V3(1, 0, 0), -.98)]` membuang sisi kiri badan KV, `KVI.L`), setinggi dada awak (YD + .84) melihat ke tengah (x 0). Dalam (awak selamat) dan luar (peluru kena pelat) sekaligus. Mendekat 20 cm, fov 48 → 46.
- Varian: 041 `pompa` `rel([[tl('pompa'), [25, 1.2, -8.5], [-1, -1.8, -7.8], 46], ..., [tl('tutup'), [27, -3.4, -5], [-1, -4.4, -5], 46]])` (irisan tangki dari samping, kamera turun di bawah garis air); 050 `ruang` (lambung dibelah).
