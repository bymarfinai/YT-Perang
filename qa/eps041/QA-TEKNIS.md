# 041 — cek teknis (25 Des 2026)
- Kompilasi strict 3/3 lulus; `cek-kedip` 0,01% semuanya; `cek-melar` 0,0% untuk ketiga kapal; bangkai 0,0% dan 0,1%. Kedip kedua bangkai tidak dites.
- Pemeran stok: 11 orang (4 awak, kapten, 6 warga).
- SFX: 87 efek, semua kata pemicu ketemu, tanpa efek tak dikenal. Belum didengarkan manusia. `cek-campur.py` menunggu VO.
- 18 adegan dirakit; sapuan potret tiap 1,6 dtk (`potret.jpg`, dibuat sebelum label adegan pompa dipindah), nol galat halaman. Diuji sebagai halaman ukuran HP (390x844): tombol putar jalan, waktu maju.

## Cacat yang ditemukan dan dibetulkan
| Adegan | Cacat | Perbaikan |
|---|---|---|
| api, tukik, patah | kamera di bawah atap anjungan, separuh layar hitam | kamera dipindah |
| api | kotak hitam di kerah pelaut (normal nol = NaN) | `motion/kit/tentara.js`, berlaku untuk semua episode |
| api | terlalu silau, api seperti bola | lampu diturunkan, tepi api digerus derau |
| geladak | pelaut menembus katup | posisi dipindah |
| kedua | kamera masuk ke dalam akil haluan, layar cokelat | jalur kamera naik dulu |
| telepon | tangan jauh dari telinga, satu kaki terangkat | pose diam + IK tangan ke gagang |
| api, tukik, apit | pergelangan yang sampai, bukan kepalan | `jangkau(..., {genggam: 1})` |
| torpedo | torpedo tidak terlihat, ledakan 0,3 dtk | dikejar di bawah air, ledakan 0,9 dtk |
| terangkat | tiang air seperti popcorn | tekstur percik + regangan |
| tarik | tali tidak terlihat | kamera ke haluan, tali dikencangkan |
| pelabuhan | warga berdiri di atas air | dipindah ke atas benteng |
| tutup | kapal tunda menutupi Ohio | digeser |
| pompa | label menabrak subtitle | dipindah ke atas |

## Masih lemah / belum dicek
- Belum ada narator; waktu kata perkiraan, `cek-campur.py` belum jalan. SFX belum didengarkan manusia.
- Lubang torpedo dari jauh terbaca sebagai bentuk hitam bergerigi; patahan punggung kapal halus dan sebagian tertutup asap.
- Pipa tangan pompa dan kaki awak penarik tali belum diperiksa dari dekat di tiap frame.
- Tiang air masih agak seperti kapas.
