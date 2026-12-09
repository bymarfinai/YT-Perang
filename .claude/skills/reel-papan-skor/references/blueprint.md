# Blueprint 1:1: 10 beat, kamera, papan, kerangka story.js

## 1. Beat per detik (durasi total ±33,5 dtk; kalau VO lebih panjang, skalakan proporsional)
| # | Dtk (porsi) | Kata | Narasi (rumus) | Layar | Kamera | Opa | Papan |
|---|---|---|---|---|---|---|---|
| 1 | 0–3,3 (10 %) | ±9 | Pertanyaan ke penonton + perintah singkat ("Mau lihat …? Cepat!") | Opa di bawah papan, kerumunan di kiri-kanan | Medium sedikit rendah, push-in pelan; di kata perintah Opa melesat ke lensa → cut | smug → **shock mata bulat** + lunge ke kamera | Angka judul (angka paling mencengangkan) sudah tampil |
| 2 | 3,3–6,8 (10 %) | ±10 | Angka skala #1 ("Lebih dari 4.000 orang …") | Papan + kerumunan/benda besar, lalu skala penuh set dari udara | **Crane naik** dari peron sampai hampir top-down, papan tetap di frame | tidak tampil / kecil di kerumunan | Dikosongkan → `big` diketik; `sub` berganti di akhir kalimat |
| 3 | 6,8–11,1 (13 %) | ±7 | "Karena …" + angka #2 | Opa + papan | Medium, drift pelan ke samping | gestur ke papan, tertawa | Berganti tepat di kata angka |
| 4 | 11,1–14,7 (11 %) | ±6 | Angka #3 + waktu ("… dalam 6 minggu") | Opa di atas benda/kendaraan, papan miring | **Dutch tilt** ±8°, rendah | angkat baret / lambaian | 2 kali berganti (angka, lalu waktu) |
| 5 | 14,7–19,1 (13 %) | ±10 | Twist: "Dan … semuanya X. [kalimat penjelas]" | Opa di depan bangunan kedua di set yang sama | Medium, push pelan terus berjalan | menunjuk ke atas, smug | – |
|   | ↳ CLAY | | kata X = `CLAY.t0`; kalimat penjelas = `sw`…`t1` | Dunia jadi tanah liat + garis tinta, lalu disapu kembali | kamera tetap bergerak, sapuan diagonal kiri-atas → kanan-bawah | ikut jadi tanah liat | ikut jadi tanah liat |
| 6 | 19,1–23,2 (12 %) | ±10 | Cara kerjanya ("Di dalamnya, …") | Opa di depan kendaraan/bangunan dengan tokoh di jendela; **kartu dokumen/cetak biru melayang** di atas Opa (`cardMesh`, `popCard`) | Medium-wide statis-drift | ekspresi bangga | – |
| 7 | 23,2–26,4 (10 %) | ±9 | Kalimat menuju dunia baru ("… lalu jadilah …") | Kartu membesar | **Push-in masuk ke kartu** sampai isinya memenuhi frame → cut ke dunia isi kartu | kecil di bawah kartu | – |
| 8 | 26,4–27,6 (4 %) | ±4 | Punch singkat | **Makro** benda kunci (jejak, roda, peluru, sambungan) | Tilt turun mengikuti gerak benda, DOF kuat | tidak tampil | – |
| 9 | 27,6–29,9 (7 %) | ±6 | Angka terakhir ("Setiap hari, puluhan …") | Papan dari bawah + Opa berjalan mendekat lalu lewat | **Kamera di lantai**, sudut sangat rendah | jalan melewati kamera | 2 kali berganti |
| 10 | 29,9–33,5 (11 %) | ±5 | CTA: "Komentar OPA, dan ikut naik!" | Opa naik ke kendaraan / pergi, kendaraan berangkat | Follow cam lalu diam, kendaraan menjauh | lambaian terakhir, tertawa | (di luar frame) + `makeCommentBox` mengetik kata kunci |

Shot boleh ditambah jadi 11–12 kalau VO lebih panjang, tapi **rata-rata tetap ±3 dtk** dan papan tetap jadi benda utama.

## 2. Contoh naskah (struktur, FAKTA WAJIB DICEK ULANG sebelum dipakai)
Topik contoh: meriam rel raksasa Jerman PD II.
1. "Mau lihat meriam terbesar yang pernah dibuat? Cepat, ikut Opa!"
2. "Lebih dari empat ribu orang… cuma untuk mengurus satu meriam."
3. "Karena beratnya… seribu tiga ratus lima puluh ton."
4. "Pelurunya tujuh ton. Jangkauannya empat puluh tujuh kilometer."
5. "Dan semua itu… nyaris sia-sia. Dipakai bertempur cuma sekali."
6. "Rakitnya saja butuh berminggu-minggu, di atas rel khusus."
7. "Begitu siap, ia menembak benteng Sevastopol…"
8. "…dari jarak puluhan kilometer."
9. "Empat puluhan peluru, lalu disimpan selamanya."
10. "Komentar OPA, dan ikut naik!"

## 3. Kerangka `story.js` (pola engine sekarang; lihat juga 001 & 819 untuk `rig`, host, `SUBJ`)
```js
//@@SET
TOWN.forEach(o=>o.visible=false);
CINE={light:{sun:1.5,hemi:.5,fill:.8,el:[8,14],exp:1.08},bloom:{amt:.4,th:1},grade:{split:.5,warm:.6,grain:.04,ca:.003,con:.3},softFx:true,fog:{k:1.4,cool:.3},noHookFlash:true};
DIRECT={antic:true,eye:1};
ENVOPT={particles:'dust',birds:5,wind:1};
// palet: hijau papan · emas · navy Opa · langit ungu-oranye
const BRD=makeBoard({w:4,h:2.6,post:3.2});BRD.position.set(0,0,-2);   // satu papan, dipakai ulang di banyak shot
const CB=makeCommentBox();
// … set utama (makeGround, bangunan Forma, kendaraan, kerumunan char3D) …

//@@STORY
MUSIC_MODE='comic';PRESET_B='golden';
const PROPER=new Set([/* … */]);const FIX={};
const T_CTA=A('komentar');
const CAPSTYLE={keys:[A('terbesar'),A('cepat'),A('ribu'),A('ton'),A('sekali'),A('opa')]};   // ±40–50 % potongan kuning
const CLAY=[{t0:A('semua'),sw:A('dipakai'),t1:A('sekali',1,true)}];
BRD.states=[
  {t:0,          head:'REKOR PD II', big:'1.350 T', sub:'SATU MERIAM'},
  {t:A('ribu'),  head:'REKOR PD II', big:'4.000+',  sub:'ORANG'},
  {t:A('ton'),   head:'REKOR PD II', big:'1.350 T', sub:'BERATNYA'},
  {t:A('tujuh'), head:'REKOR PD II', big:'7 TON',   sub:'SATU PELURU'},
  {t:A('kilometer'),head:'REKOR PD II',big:'47 KM', sub:'JANGKAUAN'},
  {t:A('empat',2),head:'REKOR PD II',big:'±48',     sub:'TEMBAKAN'},
];
const S=[[0,'hook'],[A('lebih'),'crane'],[A('karena'),'why'],[A('pelurunya'),'tilt'],[A('dan'),'twist'],
         [A('rakitnya'),'panel'],[A('begitu'),'into'],[A('dari',2),'macro'],[A('empat',2),'floor'],[T_CTA,'cta']];
const HOST_SHOTS=['hook','why','tilt','twist','panel','into','floor','cta'];
const GLIDE={};          // format ini mengandalkan gerak di dalam shot, bukan glide antar sub-shot
const IMPACTS=[[A('cepat'),.06]];
function rig(t){ /* tiap shot: r.pos bergerak sepanjang shot (P(a,b,sp)), r.creep kecil, papan dibingkai utuh; shot papan: r.noBokeh=1 */ }
const SUBJ={ crane:{say:'ribu',at:subjBox(BRD)}, macro:{say:'jarak',at:subjBox(/* benda makro */)} /* … semua shot cerita … */ };

//@@SFX
const SFX_EVENTS=[
  [A('cepat'),(S,w)=>S.whoosh(w)],                                   // Opa melesat ke lensa
  ...BRD.states.slice(1).map(s=>[s.t,(S,w)=>{S.click(w);S.type(w+.16,6)}]),   // papan dikosongkan lalu diketik
  [A('semua'),(S,w)=>{S.whoosh(w);S.zap(w+.1)}],[A('dipakai'),(S,w)=>S.whoosh(w)],   // CLAY masuk & sapuan cahaya
];
function ambience(t){return {beds:{crowd:.35,wind:.2}}}

//@@UPDATE
  BRD.upd(t);CB.upd(t,T_CTA,'OPA','Komentar OPA, nanti Opa balas');
  capEl.style.top=t>=T_CTA?'61%':'75%';
```
Catatan: isi `rig()`, blok host Opa, dan `SUBJ` ikuti pola episode 001 dan 819. Kata di `A()` contoh ini harus diganti dengan kata yang benar-benar ada di `words.json`.
