/* Daftar resep gerak racikan (selain tangga biasa), dibaca tools/tripo/racik-gerak.cjs.
   nama klip: [berkas resep di racik/, fungsi di window.__racik, opsi, klip bahan tambahan selain walk + idle] */
const r = (f, fn, o = {}, bahan = [], info) => [f, '__racik.' + fn, o, bahan, info];
const Pk = (k, f) => (nama, catatan) => ({ k, nama, catatan: catatan + ' Racikan tanpa kredit (racik/' + f + '), belum disetujui user.' });
const P = Pk('lokomosi', 'pindah.js'), PD = Pk('diam', 'duduk.js');
module.exports = {
  jalan_mundur: r('pindah.js', 'mundur', {}, [], P('jalan mundur', 'Melangkah mundur 32 cm per langkah, bola kaki mendarat dulu, lengan berayun kecil. Berulang di tempat, laju di `laju`.')),
  geser_kiri: r('pindah.js', 'samping', { arah: 'kiri' }, [], P('melangkah ke samping kiri', 'Kaki kiri menjauh 28 cm, kaki kanan menyusul (1 dtk per langkah). Berulang di tempat, laju di `laju` (m per klip).')),
  geser_kanan: r('pindah.js', 'samping', { arah: 'kanan' }, [], P('melangkah ke samping kanan', 'Kebalikan geser_kiri.')),
  belok_kiri: r('pindah.js', 'belok', { sudut: 90 }, [], P('belok kiri 90°', 'Berbelok di tempat dengan 3 langkah kecil, kepala mendahului badan. Berakhir menghadap +x.')),
  belok_kanan: r('pindah.js', 'belok', { sudut: -90 }, [], P('belok kanan 90°', 'Berbelok di tempat dengan 3 langkah kecil. Berakhir menghadap −x.')),
  balik_badan: r('pindah.js', 'belok', { sudut: 180 }, [], P('balik badan 180°', 'Berbalik di tempat dengan 4 langkah kecil, lewat kiri. Berakhir menghadap −z.')),
  mulai_jalan: r('pindah.js', 'mulaiHenti', { arah: 'mulai' }, [], P('mulai jalan', 'Dari berdiri: 5 langkah memanjang (28 → 61 cm) dengan irama tripo:walk, badan atas berbaur dari idle ke walk. Sambung dengan tripo:walk.')),
  berhenti_jalan: r('pindah.js', 'mulaiHenti', { arah: 'berhenti' }, [], P('berhenti jalan', 'Dari jalan (irama tripo:walk): langkah memendek lalu kaki merapat, badan atas kembali ke idle.')),
  jalan_terseok: r('pindah.js', 'terseok', {}, [], P('jalan terseok (kaki kanan sakit)', 'Kaki kanan diseret pendek dan rendah, tumpu di kanan singkat, badan miring saat menumpu. Berulang di tempat.')),
  naik_lereng: r('pindah.js', 'lereng', { arah: 'naik' }, [], P('mendaki lereng', 'Dari lantai datar mendaki lereng 15° (7 langkah), badan condong ke depan. Lereng digambar sebagai benda; adegan pakai lereng 15° mulai z = 0.')),
  turun_lereng: r('pindah.js', 'lereng', { arah: 'turun' }, [], P('menuruni lereng', 'Dari dataran setinggi 0,91 m menuruni lereng 15° ke lantai (7 langkah), lutut lebih menekuk.')),
  naik_tangga_tegak: r('pindah.js', 'tanggaTegak', { arah: 'naik' }, [], P('naik tangga tegak', 'Memanjat tangga kayu tegak (anak tiap 28 cm, di z = 0,34 m): kaki bergantian naik satu anak, tangan menyusul dua anak; dari lantai sampai kaki di anak ke-4. Tangga digambar sebagai benda.')),
  turun_tangga_tegak: r('pindah.js', 'tanggaTegak', { arah: 'turun' }, [], P('turun tangga tegak', 'Kebalikan naik_tangga_tegak: dari kaki di anak ke-4 turun sampai lantai.')),
  lompat_parit: r('pindah.js', 'lompatParit', {}, ['tripo:run'], P('lompat parit', 'Ancang-ancang 3 langkah lari kecil, tolakan kaki kanan, melompati parit selebar 80 cm (z 0 … 0,8 m), mendarat kaki kiri, lalu berhenti. Parit digambar sebagai benda.')),
  merangkak: r('pindah.js', 'merangkak', {}, [], P('merangkak (tangan dan lutut)', 'Merangkak dengan tangan dan lutut, urutan lutut kiri, tangan kiri, lutut kanan, tangan kanan; 26 cm per putaran 1,6 dtk. Berulang di tempat.')),
  merayap: r('pindah.js', 'merayap', {}, [], P('merayap tiarap (tanpa senjata)', 'Tiarap merayap: siku kanan maju dan lutut kiri ditarik ke samping, badan didorong, lalu bergantian; 36 cm per putaran 2,4 dtk. Berulang di tempat.')),
  duduk_kursi: r('duduk.js', 'dudukKursi', {}, ['tripo:sit'], PD('duduk di kursi lalu berdiri', 'Berdiri di depan kursi (dudukan 45 cm, di belakang tokoh), duduk dengan tangan di paha, lalu berdiri lagi bertumpu di paha. Telapak tidak berpindah. Kursi digambar sebagai benda.')),
  bersila: r('duduk.js', 'bersila', {}, [], PD('duduk bersila lalu berdiri', 'Dari berdiri turun jongkok, tangan menumpu lantai di belakang, duduk bersila dengan tangan di lutut, lalu berdiri lagi.')),
  berlutut: r('duduk.js', 'berlutut', {}, [], PD('berlutut satu kaki lalu berdiri', 'Kaki kanan mundur, lutut kanan turun ke lantai, tangan di paha dan lutut kiri; lalu berdiri lagi.')),
  bangun_berbaring: r('duduk.js', 'bangunBerbaring', {}, [], PD('bangun dari berbaring', 'Telentang di lantai, duduk, telapak ditarik dan tangan menumpu di belakang, maju ke jongkok, lalu berdiri (berakhir 38 cm di depan titik awal pinggul).')),
  berbaring: r('duduk.js', 'berbaring', {}, [], PD('berbaring dari berdiri', 'Kebalikan bangun_berbaring: jongkok, duduk, lalu rebah telentang.')),
  tidur: r('duduk.js', 'tidur', {}, [], PD('tidur miring', 'Rebah di sisi kanan (kepala ke −x), lutut ditekuk, tangan kanan di bawah kepala; napas pelan. Berulang 4 dtk.')),
  terbaring_luka: r('duduk.js', 'terbaringLuka', {}, [], PD('terbaring luka', 'Telentang, lutut kanan ditekuk dan bergoyang, tangan kanan menekan perut, tangan kiri mencengkeram tanah, kepala berpaling. Berulang 3,2 dtk.')),
};
