// Dihasilkan dari storyboard.md oleh: npm run storyboard 915  (salin ke //@@STORY lalu lengkapi)
// id | Narasi → Layar | Kamera | Lokasi | Catatan
// h1 | "Prajurit ini mengangkut" → Wojtek memanggul peti peluru, bendera Polandia (= prajurit) | medium rendah | cassino | 
// h1b | "peti peluru artileri di medan" → close-up peti peluru di pelukan Wojtek | close rendah, roll | cassino | 
// h1c | "perang..." → asap ledakan + peti amunisi bertumpuk (= medan perang) | wide, shake | cassino | 
// h2 | "padahal dia" → kepala Wojtek close (= dia) | close | cassino | 
// h3 | "beruang." → OPA pop-in, kedip + nunjuk | host | meja-opa | opa
// y42 | "Tahun 1942, di" → teks 1942 di atas kamp gurun | wide | kamp | teks
// camp | "Iran, tentara Polandia yang" → tiga tentara Polandia di kamp | medium | kamp | 
// camp2 | "baru lepas dari kamp Soviet" → tentara lesu (= baru keluar dari kamp) | medium sisi kiri | kamp | glide
// buy | "membeli seekor anak beruang dari" → bocah menyodorkan anak beruang ke tentara (= membeli) | medium rendah | kamp | 
// buy2 | "seorang bocah." → bocah penjual (= seorang bocah) | medium, roll | kamp | 
// name | "Namanya Voytek." → anak beruang minum dari botol (= Wojtek) | medium | kamp | 
// drink | "Dia minum susu dari botol," → close anak beruang minum, teks WOJTEK (= dia) | close rendah | kamp | glide, teks
// sleep | "tidur dekat para tentara, dan" → anak beruang di samping tentara (= tidur bareng) | rendah | kamp | 
// play | "bergulat dengan mereka tiap hari." → anak beruang bergulat dengan tentara | medium | kamp | 
// ship | "Masalahnya, tahun 1944" → kapal pasukan di laut (= masalahnya: harus berlayar) | wide | kapal | 
// ship2 | "pasukan harus" → kapal pasukan dari permukaan laut, teks 1944 | rendah | kapal | glide, teks
// ship3 | "berlayar ke Italia," → kapal berlayar, teks 1944 | wide samping | kapal | teks
// ban | "dan hewan peliharaan" → Wojtek di dek ditunjuk perwira (= hewan peliharaan) | medium | kapal | 
// ban2 | "dilarang naik kapal." → papan DILARANG BAWA HEWAN | close | kapal | kartu
// sol | "Solusinya? Voytek" → OPA tanya "solusinya?" | host | meja-opa | opa
// sol2 | "didaftarkan resmi jadi tentara." → kartu prajurit Wojtek dicap (= didaftarkan) | close | meja-opa | glide, kartu
// doc | "Lengkap dengan pangkat prajurit, nomor, dan" → kartu prajurit lengkap | medium | meja-opa | kartu
// doc2 | "jatah makan." → close baris "Jatah makan" di kartu | close miring | meja-opa | glide
// y44b | "Mei 1944," → teks MEI 1944 di atas bukit Cassino | wide | cassino | teks
// battle | "pertempuran Monte Kasino. Di" → biara Monte Cassino + meriam (= pertempuran) | wide, shake | cassino | 
// carry | "tengah dentuman artileri," → Wojtek memanggul peti di tengah dentuman | medium rendah | cassino | 
// carry2 | "Voytek ikut mengangkat peti peluru" → Wojtek memanggul peti, kamera ikut dari belakang | follow rendah | cassino | glide
// kg | "seberat sekitar empat puluh lima kilo..." → Wojtek memeluk peluru artileri, teks ±45 KG (= seberat) | medium | cassino | teks
// nodrop | "dan konon tak satu pun jatuh." → tumpukan peti utuh, tak satu pun jatuh | medium | cassino | 
// promo | "Untungnya, dia naik pangkat jadi kopral." → Wojtek bangga (= naik pangkat kopral) | medium | cassino | 
// emblem | "Gambar beruang memanggul peluru bahkan jadi" → lambang kompi bergambar Wojtek | close | meja-opa | kartu
// emblem2 | "lambang kompinya." → close lambang 22 Kompi | close dekat | meja-opa | glide
// sial | "Sialnya... perang selesai, dan" → OPA serius | host | meja-opa | opa
// exile | "banyak tentara Polandia tak bisa" → barisan tentara Polandia sedih, senja (= banyak) | wide | kamp | 
// exile2 | "pulang ke negerinya." → satu tentara menatap kosong (= tak bisa pulang) | medium | kamp | 
// zoo | "Voytek menghabiskan sisa hidup di" → Wojtek di kandang kebun binatang | medium | kebun-binatang | 
// zoo2 | "kebun binatang Edinbra." → Wojtek di balik pagar kebun binatang | rendah | kebun-binatang | glide
// game1 | "Bayangkan rekan kerja" → OPA di meja kantor | host | meja-opa | opa
// game1b | "paling rajin di kantor..." → meja kantor dengan map + toples madu (= kantor) | medium | meja-opa | glide
// game2 | "ternyata beratnya dua ratus" → OPA kaget, Wojtek di balik meja | host | meja-opa | opa
// game3 | "kilo dan suka madu." → Wojtek di balik meja kantor (= 200 kilo) | medium | meja-opa | 
// final1 | "Karena kadang, prajurit paling setia..." → OPA bangga | host | meja-opa | opa
// final2 | "tidak pernah mendaftar sendiri." → OPA wink + kartu pertanyaan | host | meja-opa | opa, kartu
const S=[[0,'h1'],[A('peti'),'h1b'],[A('perang'),'h1c'],[A('padahal'),'h2'],[A('beruang'),'h3'],[A('tahun'),'y42'],[A('iran'),'camp'],[A('baru'),'camp2'],[A('membeli'),'buy'],[A('seorang'),'buy2'],[A('namanya'),'name'],[A('dia',2),'drink'],[A('tidur'),'sleep'],[A('bergulat'),'play'],[A('masalahnya'),'ship'],[A('pasukan',1),'ship2'],[A('berlayar'),'ship3'],[A('dan',2),'ban'],[A('dilarang'),'ban2'],[A('solusinya'),'sol'],[A('didaftarkan'),'sol2'],[A('lengkap'),'doc'],[A('jatah'),'doc2'],[A('mei'),'y44b'],[A('pertempuran'),'battle'],[A('tengah'),'carry'],[A('wojtek',3),'carry2'],[A('seberat'),'kg'],[A('dan',4),'nodrop'],[A('untungnya'),'promo'],[A('gambar'),'emblem'],[A('lambang'),'emblem2'],[A('sialnya'),'sial'],[A('banyak'),'exile'],[A('pulang'),'exile2'],[A('wojtek',4),'zoo'],[A('kebun'),'zoo2'],[A('bayangkan'),'game1'],[A('paling',1),'game1b'],[A('ternyata'),'game2'],[A('kilo',2),'game3'],[A('karena'),'final1'],[A('tidak'),'final2'],[END+5,'end']];
const HOST_SHOTS=['h3','sol','sial','game1','game2','final1','final2'];
const GLIDE={camp2:.8,drink:.8,ship2:.8,sol2:.8,doc2:.8,carry2:.8,emblem2:.8,zoo2:.8,game1b:.8};
const SUBJ={
  h1:{say:'prajurit',at:subjBox(/* TODO: Wojtek memanggul peti peluru, bendera Polandia (= prajurit) */)},
  h1b:{say:'peti',at:subjBox(/* TODO: close-up peti peluru di pelukan Wojtek */)},
  h1c:{say:'perang',at:subjBox(/* TODO: asap ledakan + peti amunisi bertumpuk (= medan perang) */)},
  h2:{say:'padahal',at:subjBox(/* TODO: kepala Wojtek close (= dia) */)},
  y42:{say:'1942',at:subjBox(/* TODO: teks 1942 di atas kamp gurun */)},
  camp:{say:'tentara',at:subjBox(/* TODO: tiga tentara Polandia di kamp */)},
  camp2:{say:'baru',at:subjBox(/* TODO: tentara lesu (= baru keluar dari kamp) */)},
  buy:{say:'membeli',at:subjBox(/* TODO: bocah menyodorkan anak beruang ke tentara (= membeli) */)},
  buy2:{say:'seorang',at:subjBox(/* TODO: bocah penjual (= seorang bocah) */)},
  name:{say:'namanya',at:subjBox(/* TODO: anak beruang minum dari botol (= Wojtek) */)},
  drink:{say:'dia',n:2,at:subjBox(/* TODO: close anak beruang minum, teks WOJTEK (= dia) */)},
  sleep:{say:'tidur',at:subjBox(/* TODO: anak beruang di samping tentara (= tidur bareng) */)},
  play:{say:'bergulat',at:subjBox(/* TODO: anak beruang bergulat dengan tentara */)},
  ship:{say:'masalahnya',at:subjBox(/* TODO: kapal pasukan di laut (= masalahnya: harus berlayar) */)},
  ship2:{say:'pasukan',at:subjBox(/* TODO: kapal pasukan dari permukaan laut, teks 1944 */)},
  ship3:{say:'berlayar',at:subjBox(/* TODO: kapal berlayar, teks 1944 */)},
  ban:{say:'peliharaan',at:subjBox(/* TODO: Wojtek di dek ditunjuk perwira (= hewan peliharaan) */)},
  ban2:{say:'dilarang',at:subjBox(/* TODO: papan DILARANG BAWA HEWAN */)},
  sol2:{say:'didaftarkan',at:subjBox(/* TODO: kartu prajurit Wojtek dicap (= didaftarkan) */)},
  doc:{say:'lengkap',at:subjBox(/* TODO: kartu prajurit lengkap */)},
  doc2:{say:'jatah',at:subjBox(/* TODO: close baris "Jatah makan" di kartu */)},
  y44b:{say:'1944',n:2,at:subjBox(/* TODO: teks MEI 1944 di atas bukit Cassino */)},
  battle:{say:'pertempuran',at:subjBox(/* TODO: biara Monte Cassino + meriam (= pertempuran) */)},
  carry:{say:'tengah',at:subjBox(/* TODO: Wojtek memanggul peti di tengah dentuman */)},
  carry2:{say:'wojtek',n:3,at:subjBox(/* TODO: Wojtek memanggul peti, kamera ikut dari belakang */)},
  kg:{say:'seberat',at:subjBox(/* TODO: Wojtek memeluk peluru artileri, teks ±45 KG (= seberat) */)},
  nodrop:{say:'jatuh',at:subjBox(/* TODO: tumpukan peti utuh, tak satu pun jatuh */)},
  promo:{say:'kopral',at:subjBox(/* TODO: Wojtek bangga (= naik pangkat kopral) */)},
  emblem:{say:'gambar',at:subjBox(/* TODO: lambang kompi bergambar Wojtek */)},
  emblem2:{say:'lambang',at:subjBox(/* TODO: close lambang 22 Kompi */)},
  exile:{say:'banyak',at:subjBox(/* TODO: barisan tentara Polandia sedih, senja (= banyak) */)},
  exile2:{say:'pulang',at:subjBox(/* TODO: satu tentara menatap kosong (= tak bisa pulang) */)},
  zoo:{say:'wojtek',n:4,at:subjBox(/* TODO: Wojtek di kandang kebun binatang */)},
  zoo2:{say:'kebun',at:subjBox(/* TODO: Wojtek di balik pagar kebun binatang */)},
  game1b:{say:'paling',at:subjBox(/* TODO: meja kantor dengan map + toples madu (= kantor) */)},
  game3:{say:'kilo',n:2,at:subjBox(/* TODO: Wojtek di balik meja kantor (= 200 kilo) */)},
};
