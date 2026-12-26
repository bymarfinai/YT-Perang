# 046 — papan versi Claude (dibuat dari nol, 26 Des 2026)
Angka yang habis: **jarum baterai** (alat ukur kecil di atas layar + panel aslinya di kapal), ditambah 1, 2, 3 HOURS. Empat tempat: ruang kendali Venturer (satu ruang yang sama), ruang torpedo, bawah laut, permukaan laut.
Cerita sunyi: orang bekerja pelan sambil menahan suara. Pertanyaan pembuka: bisa kena sebelum baterainya habis? Dijawab "they run right into the fourth" dan "make it home".

| # | Orang & aksi | Bidikan | Judul / angka | Bunyi yang kelihatan sumbernya |
|---|---|---|---|---|
| 1 hook | Venturer muncul dari gelap, haluan menuju kamera | bawah laut, rendah tiga perempat depan | — | dengung motor listrik, gelembung |
| 2 dalam | dua juru kemudi kedalaman, juru dengar, juru peta, juru waktu, kapten dari belakang di tengah | menyusuri ruang kendali → panel baterai, juru listrik mencatat | jarum baterai muncul | detak, kipas, besi mengerang |
| 3 buru | dua kapal selam: yang besar berkelok, yang kecil mengikuti; lalu yang besar menghilang di gelap | dari atas, dua siluet → dari dek Venturer | jarum turun | baling-baling jauh hilang-timbul |
| 4 norwegia | tiang periskop membelah laut dingin, gunung bersalju | setinggi air | OFF NORWAY · FEBRUARY 1945 | angin, ombak |
| 5 uboat | U-864 lewat besar; mesinnya tersendat, bunyinya menyebar sebagai riak | dari bawah haluan → buritan | — | mesin batuk, satu riak tiap hentakan |
| 6 dengar | juru dengar memutar roda, kapten berdiri di belakangnya; semua menahan diri | dari balik bahu kapten → dekat juru dengar | jarum | mesin lawan di pelantang |
| 7 jam | jam dinding berputar; juru kemudi berkeringat dingin; juru dengar menekan pelantang; jarum jatuh | dekat-dekat, dipotong cepat | 1 HOUR · 2 HOURS · 3 HOURS | detak makin rapat |
| 8 peta | juru peta menggambar zigzag, juru waktu memegang jam henti, kapten mengamati | sedang → dekat peta | jarum hampir merah | goresan pensil |
| 9 titik | garis putus-putus sampai titik kosong; titik yang sama di laut, di depan U-864 | peta dari atas → laut dari atas | — | goresan, lalu dengung |
| 10 putus | kapten menurunkan tangan, semua kepala menoleh; regu torpedo menarik tuas | ruang kendali → ruang torpedo | jarum berhenti | hening, tuas, hentakan udara |
| 11 luncur | empat torpedo keluar menyebar, Venturer menukik | depan haluan | 1 2 3 4 | empat desis, lambung berderak |
| 12 hindar | U-864 berbelok, tiga torpedo lewat; yang keempat **gerak lambat** | mengikuti torpedo → samping lambung → hidung torpedo ke-4 | 1 · 2 · 3 · 4 | tiga lintasan, lalu hening |
| 13 kena | siluet disinari ledakan dari jauh | luar, jauh | — | satu ledakan dalam yang besar |
| 14 hilang | air gelap kosong, gelembung naik; lalu awak Venturer diam, juru dengar menurunkan kepala | jauh → ruang kendali | — | besi jauh, sunyi |
| 15 pulang | haluan Venturer menembus permukaan, awak di menara menatap pantai | samping haluan → menara | — | air, udara, ombak |
| 16 akhir | tangan menyelesaikan garis pensil dan berhenti tepat di titik | peta dari atas, kamera melambat | — | goresan terakhir, satu detak |

Gerak lambat: satu kali, 58,1–60,35 dtk (jeda narator). Tiga torpedo pertama kecepatan normal. Normal lagi = potong ke luar + ledakan.
Tanpa orang yang kelihatan (sengaja): 1, 3, 4, 5, 9, 11, 12, 13 dari luar kapal; 8–9 dan 16 dekat peta. Awak U-864 tidak diperlihatkan, ledakannya tidak dirayakan.

**Temuan `cek-gerak.cjs` yang memang disengaja:** semua MUNCUL/HILANG/MELONCAT/BERHENTI ada di potongan gambar di dalam satu adegan (4,59 panel baterai · 13,4 pindah ke dek Venturer · 35,1 panel · 38,3 dekat peta · 44,1 dari peta ke laut · 47,5 ruang torpedo · 64,2 kembali ke ruang kendali · 66,8 ke menara). Torpedo MUNCUL 48,8 / 49,4 / 50,0 = keluar dari tabung haluan, tertutup semburan gelembung.

**Revisi 26 Des (putaran 1):**
- **Ledakan (adegan 13):** U-864 dipotong jadi dua di depan menara (`PCH`): kilat pendek, cangkang kejut, semburan gelembung bercabang (`ledakAir`), serpihan (`SERPIH`), udara bocor dari kedua ujung patah, lalu dua bagian tenggelam. Awan bulat yang lama dibuang.
- **Baju awak:** jangan pakai `kerah: 'bulu'` untuk sweter; itu kerah bulu cerpelai (berbintik hitam, tepinya bergerigi). Sekarang tanpa kerah tambahan.
- **Ruang kendali pembuka (adegan 2):** dua juru kemudi, juru waktu, dan juru katup kelihatan di posnya di sekitar kapten.

## Revisi 2 (26 Des 2026, atas penilaian user: gerak masih kaku, orang menembus benda, gerak lambat tidak terasa)

- **Gerak lambat (58,1–60,35):** kamera pindah ke depan torpedo keempat. Setengah detik ia melesat mendekat dengan kecepatan biasa, lalu waktu turun ke 17% selama 2,0 detik; torpedo lewat di samping kamera dan masuk ke lambung, kamera bergeser menyamping. Normal lagi tepat di ledakan. Torpedo ketiga dimajukan ke 57,36 supaya ada tempat; suaranya ikut, ditambah bunyi torpedo keempat melesat.
- **Kena:** kamera dari sekitar 162 m jadi 75 m, ledakan dan patahan memenuhi lebar layar.
- **Awak:** semua yang duduk sekarang tegak dan tangannya bekerja (memutar kenop, menulis, menyetir). Klip duduk stok membungkuk dalam di tengahnya; itu yang dulu membuat kepala masuk ke peta dan juru dengar tiba-tiba tegak. Dipakai opsi baru `sikap` di `panggang-tokoh.cjs`: badan bertahan di satu sikap, tangan tetap bekerja.
- **Kapten:** memberi isyarat tahan waktu "won't use his sonar", menunjuk waktu "longer" lewat perpindahan halus (kaki tidak meluncur lagi), menunduk pelan di "lost".
- **Buru (13–16):** U-864 menyilang di depan haluan sambil meninggalkan jejak, kamera bergerak maju sepanjang geladak.
- **cek-tembus:** sebelum 9 temuan (8 kaku, 1 kaki meluncur), sesudah 0.
- **cek-gerak:** 41 temuan, semuanya di pergantian gambar di dalam adegan (4,6; 13,42; 35,1; 38,3; 44,05; 47,45; 57,6; 64,25; 66,8) atau torpedo keluar tabung (48,79; 49,43; 50,03).
- **Yang masih kurang:** di 58,35–60,0 baling-baling dan gelembung torpedo keempat ada di luar bingkai (yang kelihatan badan dan hidungnya); belum dicoba di HP asli.
