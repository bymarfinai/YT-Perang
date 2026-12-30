/* ============ [kit] RESEP SUASANA: satu nama untuk cahaya, langit, kabut, laut, cuaca, dan bunyi latar (seri Opa Jenderal) ============
   Angkanya disalin dari PALET episode yang disetujui (039, 041–053); asal tiap resep ditulis di `asal`. Status: DISETUJUI user (27 Des 2026): jangan ubah angka resep tanpa izin user; resep baru boleh ditambah.
   Efek layar (bloom, grain, vignette, tilt-shift) TIDAK diatur di sini dan tidak boleh diubah.
   Pasang sesudah blok PALET episode (butuh PALET dan pakaiPalet dari kerangka):  penanda KIT resep-suasana
     RS.pasang()                       semua resep masuk PALET dengan kuncinya sendiri ('malam-laut', 'kokpit', …), lalu EP.pal = n => 'malam-laut' seperti biasa
     RS.pasang(['kokpit', 'bawah-laut'], {kokpit: {arah: [.4, .5, .7]}})   hanya sebagian, boleh diubah sedikit per episode (arah matahari biasanya beda)
     RS.pakai(nama)                    → {pal, laut, kit, bunyi, …}: pal = baris PALET; laut = {tampak, amp}; kit = kit yang harus dipasang supaya suasananya utuh
     RS.dunia(nama, t)                 tiap frame (opsional): LAUT.visible dan LAUTU.uAmp.value menurut resep; UK.uAir kalau kit bawahlaut dipasang
   Bunyi latar yang sama: motion/kit/suasana.py → latar(C, 'kokpit', a, z). Lembar pratinjau: motion/resep/lembar.jpg (motion/resep/pratinjau.sh).
   node motion/kit/resep-suasana.js json   → semua resep sebagai JSON (dibaca suasana.py dan katalog)
   Kunci PALET: zen/mid/hor = warna langit atas/tengah/cakrawala, sun = matahari, kb/ks = kabut biasa/ke arah matahari, arah = arah matahari, sI/isi/hem = kuat matahari/isi/hemisfer, kd/kh = kerapatan/tinggi kabut. */
(root => {
  const R = {
    // ---------- laut siang dan sore ----------
    'siang-laut': { nama: 'Siang cerah di laut', ket: 'Langit biru tua, cakrawala terang, laut bergelombang. Konvoi, kapal berlayar, serangan udara siang', asal: '041 siang',
      pal: {zen: '#2E6FA8', mid: '#86B6D4', hor: '#DDE8E8', sun: '#FFF0D2', kb: '#A9C3CF', ks: '#EADFC8', arah: [-.5, .62, .42], sI: 2.5, isi: .75, hem: .85, kd: .0011, kh: 60}, laut: {tampak: 1, amp: 1}, kit: ['langit', 'laut'], bunyi: [['alas_laut', 1]] },
    'kelabu-laut': { nama: 'Laut kelabu, langit mendung', ket: 'Awan rendah, cahaya datar dingin, laut gelap. Pertempuran laut yang berat, hujan badai', asal: '043 kelabu',
      pal: {zen: '#59626A', mid: '#828C91', hor: '#C6CAC4', sun: '#F3EAD6', kb: '#98A4A7', ks: '#CBC5B2', arah: [.62, .40, .52], sI: 1.7, isi: .8, hem: .95, kd: .00030, kh: 900}, laut: {tampak: 1, amp: 1.3}, kit: ['langit', 'laut'], bunyi: [['mesin_kapal', 1], ['hujan', .6]] },
    'tabir-asap': { nama: 'Tabir asap keemasan', ket: 'Kabut kuning kecokelatan menelan kapal, matahari tembus samar. Kapal bersembunyi di asap', asal: '043 kabut',
      pal: {zen: '#6E7C80', mid: '#B0A88F', hor: '#EBCF9A', sun: '#FFD9A0', kb: '#C4B692', ks: '#F0CE94', arah: [.42, .30, .72], sI: 2.1, isi: .85, hem: .95, kd: .00042, kh: 900}, laut: {tampak: 1, amp: 1}, kit: ['langit', 'laut', 'efek'], bunyi: [['mesin_kapal', 1]] },
    'geladak-terbakar': { nama: 'Geladak terbakar', ket: 'Siang kelabu tembaga, asap hitam mengepul, api di geladak. Kapal kena tembak', asal: '043 laga',
      pal: {zen: '#4E565D', mid: '#767F84', hor: '#BDBFB6', sun: '#F6E4C4', kb: '#8C979A', ks: '#C6BBA2', arah: [.72, .42, .30], sI: 1.9, isi: .7, hem: .85, kd: .00034, kh: 900}, laut: {tampak: 1, amp: 1.2}, kit: ['langit', 'laut', 'efek'], api: 1, asap: 1, bunyi: [['mesin_kapal', .8], ['bakar', 1]] },
    'sore-emas': { nama: 'Sore keemasan', ket: 'Matahari rendah jingga dari samping, bayangan panjang. Pulang, selamat, penutup yang lega', asal: '041 sore',
      pal: {zen: '#4E7898', mid: '#C0B8A8', hor: '#FFD9A0', sun: '#FFD49A', kb: '#C8B8A0', ks: '#FFDCA8', arah: [.66, .26, .5], sI: 2.3, isi: .6, hem: .75, kd: .0016, kh: 40}, laut: {tampak: 1, amp: .8}, kit: ['langit', 'laut'], bunyi: [['alas_laut', .8]] },
    'fajar-laut': { nama: 'Fajar di laut', ket: 'Langit biru pucat ke jingga di cakrawala, cahaya rendah dari depan. Pagi sesudah malam yang panjang', asal: '045 fajar',
      pal: {zen: '#5F86AE', mid: '#D3B9A6', hor: '#FFD9A6', sun: '#FFC98C', kb: '#D8BFAE', ks: '#FFD9A8', arah: [-.86, .20, -.30], sI: 2.0, isi: .5, hem: .62, kd: .0006, kh: 600}, laut: {tampak: 1, amp: .7}, kit: ['langit', 'laut'], bunyi: [['alas_laut', .7]] },
    'pantai-tropis': { nama: 'Pantai tropis siang', ket: 'Biru tajam, cakrawala putih, matahari tinggi. Pulau, pantai pendaratan', asal: '048 pantai',
      pal: {zen: '#1F6AAE', mid: '#79B4D8', hor: '#DDEBEA', sun: '#FFF0D0', kb: '#B9D2D8', ks: '#F0E6CC', arah: [-.70, .56, .22], sI: 2.7, isi: .75, hem: .85, kd: .00022, kh: 900}, laut: {tampak: 1, amp: .8}, kit: ['langit', 'laut', 'alam'], bunyi: [['alas_laut', 1]] },
    // ---------- malam ----------
    'malam-laut': { nama: 'Malam di laut', ket: 'Hampir hitam biru, bulan dingin dari samping, laut memantul samar. Menyusup malam, kapal selam di permukaan', asal: '045 malam',
      pal: {zen: '#060D1C', mid: '#12243C', hor: '#2E4C64', sun: '#7288AE', kb: '#172A3E', ks: '#2C4258', arah: [-.55, .55, .35], sI: 2.7, isi: .34, hem: .40, kd: .0014, kh: 500}, laut: {tampak: 1, amp: .9}, kit: ['langit', 'laut'], bunyi: [['malam_laut', 1]] },
    'malam-padang': { nama: 'Malam di padang', ket: 'Biru gelap, bulan pucat dari samping rendah. Zeni menyelinap, ledakan malam terlihat terang', asal: '047 malam',
      pal: {zen: '#070D1C', mid: '#14233C', hor: '#2C4058', sun: '#A9C4F0', kb: '#16233A', ks: '#1F304B', arah: [-.86, .46, .22], sI: .95, isi: .16, hem: .24, kd: .0060, kh: 14}, laut: {tampak: 0}, kit: ['medan', 'alam', 'efek'], bunyi: [['ladang_sunyi', .6]] },
    // ---------- darat ----------
    'kabut-hutan': { nama: 'Kabut hutan tempur', ket: 'Kelabu cokelat, kabut tebal rendah di antara pohon, matahari pucat. Hutan Argonne, terkepung', asal: '039 tempur',
      pal: {zen: '#4A5058', mid: '#87857E', hor: '#C6AE8A', sun: '#FFD8A8', kb: '#7E7A72', ks: '#C2A47C', arah: [.55, .42, -.62], sI: 1.7, isi: .9, hem: 1.05, kd: .017, kh: 26}, laut: {tampak: 0}, kit: ['medan', 'alam', 'efek'], bunyi: [['ladang_sunyi', .5]] },
    'padang-siang': { nama: 'Padang siang terang', ket: 'Langit biru, ladang hijau, kabut tipis di kejauhan. Tank di jalan, pertempuran terbuka', asal: '047 siang',
      pal: {zen: '#3F7DB8', mid: '#9CC3DB', hor: '#E6E6D4', sun: '#FFEBC4', kb: '#B9C4BC', ks: '#EFE0B8', arah: [-.62, .56, .40], sI: 2.5, isi: .55, hem: .72, kd: .0038, kh: 18}, laut: {tampak: 0}, kit: ['medan', 'alam', 'efek'], bunyi: [['ladang_sunyi', 1]] },
    'padang-fajar': { nama: 'Fajar di padang', ket: 'Cakrawala jingga, kabut pagi tebal, matahari rendah di belakang benda. Sebelum serangan', asal: '047 pagi',
      pal: {zen: '#5C7FA8', mid: '#D6B79C', hor: '#FFCF94', sun: '#FFC27C', kb: '#C9B49C', ks: '#FFD49A', arah: [.70, .20, -.52], sI: 2.3, isi: .5, hem: .55, kd: .0085, kh: 12}, laut: {tampak: 0}, kit: ['medan', 'alam'], bunyi: [['ladang_sunyi', .8]] },
    'salju-siang': { nama: 'Salju siang kelabu', ket: 'Langit putih kelabu, salju turun, cahaya datar. Ladang salju, hutan cemara musim dingin', asal: '044 salju',
      pal: {zen: '#8F9294', mid: '#AEB2B4', hor: '#D3D5D4', sun: '#FFF1DE', kb: '#B4BEC6', ks: '#D4D3CC', arah: [.62, .50, .35], sI: 1.55, isi: .42, hem: .62, kd: .0052, kh: 40}, laut: {tampak: 0}, kit: ['medan', 'alam', 'salju', 'efek'], salju: 1, bunyi: [['dingin', 1]] },
    'salju-senja': { nama: 'Senja di salju', ket: 'Biru tua ke jingga merah di cakrawala, matahari hampir tenggelam. Pertahanan terakhir sebelum gelap', asal: '044 senja',
      pal: {zen: '#33425A', mid: '#66788F', hor: '#C59C80', sun: '#FFB67C', kb: '#73839A', ks: '#C49A80', arah: [.36, .105, .85], sI: 1.35, isi: .30, hem: .40, kd: .0060, kh: 32}, laut: {tampak: 0}, kit: ['medan', 'alam', 'salju', 'efek'], salju: 1, bunyi: [['dingin', 1], ['bakar', .5]] },
    'salju-terang': { nama: 'Salju terang tinggi', ket: 'Biru jernih, salju berkilau, matahari rendah keemasan. Terbang rendah di atas desa salju', asal: '051 salju',
      pal: {zen: '#2F527A', mid: '#86A0BA', hor: '#E8D8BE', sun: '#FFD6A0', kb: '#93A8BE', ks: '#EFD8B4', arah: [-.66, .27, -.46], sI: 2.9, isi: .24, hem: .34, kd: .0008, kh: 70}, laut: {tampak: 0}, kit: ['medan', 'alam', 'salju'], bunyi: [['dingin', .8]] },
    'landasan': { nama: 'Landasan siang', ket: 'Biru muda, cahaya keras, kabut tipis di landasan. Pesawat lepas landas, pangkalan pulau', asal: '048 landas',
      pal: {zen: '#2C74B0', mid: '#8FC0DA', hor: '#E6ECE2', sun: '#FFEFCC', kb: '#C6D6D2', ks: '#F2E6C6', arah: [-.60, .52, .46], sI: 2.7, isi: .75, hem: .85, kd: .0008, kh: 90}, laut: {tampak: 1, amp: .7}, kit: ['langit', 'laut', 'medan'], bunyi: [['dek_terbuka', 1]] },
    // ---------- udara ----------
    'langit-tinggi': { nama: 'Langit tinggi', ket: 'Biru dalam di atas awan, cahaya keras, kabut nyaris tidak ada. Pesawat di ketinggian 7.000 m', asal: '042 tinggi',
      pal: {zen: '#2566A2', mid: '#7FB2D4', hor: '#D3E3E9', sun: '#FFF1D6', kb: '#BCD0DA', ks: '#E8E2D0', arah: [.42, .72, .38], sI: 2.6, isi: .8, hem: .85, kd: .00016, kh: 2600}, laut: {tampak: 1, amp: 1}, kit: ['langit', 'laut', 'drama'], bunyi: [['luar_pesawat', 1]] },
    'kokpit': { nama: 'Kokpit di udara', ket: 'Langit tinggi, cahaya dari depan atas masuk kaca, isi lembut di panel. Mata pilot, cermin, bidikan', asal: '052 kokpit',
      pal: {zen: '#2A639A', mid: '#7DAECB', hor: '#D9E2E2', sun: '#FFE7BE', kb: '#B9CBD3', ks: '#E8DEC8', arah: [.40, .52, .66], sI: 2.7, isi: .8, hem: .7, kd: .00012, kh: 2600}, laut: {tampak: 1, amp: 1}, kit: ['langit', 'laut', 'drama'], bunyi: [['kabin_pesawat', 1]] },
    'kabin-pesawat': { nama: 'Di dalam badan pesawat', ket: 'Ruang rusuk logam, sinar matahari masuk dari jendela samping. Penembak, juru foto, penumpang', asal: '042 rusuk',
      pal: {zen: '#2566A2', mid: '#7FB2D4', hor: '#D3E3E9', sun: '#FFE9C4', kb: '#BCD0DA', ks: '#E8E2D0', arah: [-.80, .52, -.20], sI: 2.7, isi: .9, hem: .62, kd: .00016, kh: 2600}, laut: {tampak: 1, amp: 1}, kit: ['langit', 'laut', 'drama'], bunyi: [['kabin_pesawat', 1, {bolong: .3}], ['geletar', .5]] },
    // ---------- di dalam dan di bawah air ----------
    'bawah-laut': { nama: 'Di bawah laut', ket: 'Biru hijau pekat, sinar dari permukaan, salju laut melayang. Kapal selam berburu, torpedo di air', asal: '046 air',
      pal: {zen: '#0D3A4C', mid: '#0D3A4C', hor: '#0D3A4C', sun: '#CFEFF2', kb: '#0E4256', ks: '#1D6A7E', arah: [-.30, .90, .32], sI: 2.3, isi: .55, hem: .95, kd: .0052, kh: 1e6}, laut: {tampak: 0}, air: 1, kit: ['langit', 'laut', 'bawahlaut'], bunyi: [['laut_dalam', 1]] },
    'ruang-kapal-selam': { nama: 'Ruang kendali kapal selam', ket: 'Gelap kelabu dingin, cahaya putih dari lampu atas, kabut rapat. Periskop, jarum, juru torpedo', asal: '046 kendali',
      pal: {zen: '#10161c', mid: '#10161c', hor: '#10161c', sun: '#CFE0EA', kb: '#141a20', ks: '#141a20', arah: [.18, .95, .30], sI: .75, isi: .28, hem: .34, kd: .012, kh: 1e6}, laut: {tampak: 0}, kit: ['laut'], bunyi: [['ruang_selam', 1]] },
    'darurat-merah': { nama: 'Lampu darurat merah', ket: 'Hampir hitam, satu lampu merah redup, kabut tebal. Kapal selam karam, ruang gelap tanpa listrik', asal: '050 darurat',
      pal: {zen: '#0c0a0c', mid: '#0c0a0c', hor: '#0c0a0c', sun: '#E0A898', kb: '#1c0f0e', ks: '#1c0f0e', arah: [.18, .95, .30], sI: .12, isi: .09, hem: .11, kd: .035, kh: 1e6}, laut: {tampak: 0}, kit: ['laut', 'genang'], bunyi: [['lambung_erang', 1]] },
    'ruang-banjir': { nama: 'Ruang kapal kemasukan air', ket: 'Gelap hijau kehitaman, senter dan cahaya dari palka, air naik. Mengambil buku sandi sebelum tenggelam', asal: '049 ruang',
      pal: {zen: '#0A0D0E', mid: '#0E1312', hor: '#141A18', sun: '#FFE2B0', kb: '#0B1211', ks: '#121A18', arah: [.3, .9, .2], sI: .02, isi: .10, hem: .24, kd: .010, kh: 60}, laut: {tampak: 0}, kit: ['laut', 'genang'], bunyi: [['ruang_banjir', 1]] },
    'ruang-batu': { nama: 'Lorong batu terang', ket: 'Dinding kelabu pucat, cahaya dari atas, kabut nyaris tidak ada. Penjara, lorong benteng', asal: '051 lorong',
      pal: {zen: '#8FA0B0', mid: '#B4BEC6', hor: '#D9DCDA', sun: '#FFE9CC', kb: '#8b8f90', ks: '#b9b2a4', arah: [.30, .90, .22], sI: 2.2, isi: .30, hem: .42, kd: .0004, kh: 900}, laut: {tampak: 0}, kit: ['medan'], bunyi: [['ruang_batu', 1]] },
    'kantor-lampu': { nama: 'Ruang kantor lampu kuning', ket: 'Cokelat gelap, lampu meja hangat, kabut tipis. Membaca dokumen, ruang komandan', asal: '049 kantor',
      pal: {zen: '#14100C', mid: '#1C1712', hor: '#241C14', sun: '#FFDCA8', kb: '#1A140E', ks: '#2C2116', arah: [.35, .8, .45], sI: .10, isi: .22, hem: .42, kd: .006, kh: 60}, laut: {tampak: 0}, kit: [], bunyi: [['ruang_batu', .5]] },
    // ---------- cuaca (30 Des 2026, dari uji-cuaca; belum dinilai user). Pakai bersama kit cuaca: tiap frame CUACA.atur(t, {...RS.pakai(nama).cuaca, …}); pal = langit sebelum cuaca ----------
    'gerimis-pagi': { nama: 'Gerimis pagi di hutan', ket: 'Hujan tipis, cahaya lembut kelabu hijau, tanah basah, genangan bercincin. Patroli, menunggu, mundur diam-diam', asal: 'uji-cuaca gerimis',
      pal: {zen: '#6F8798', mid: '#A9B9BE', hor: '#DDE0D6', sun: '#FFEBD0', kb: '#AEB8B4', ks: '#D8D6C4', arah: [-.55, .48, -.50], sI: 2.1, isi: .7, hem: .95, kd: .0045, kh: 26}, laut: {tampak: 0}, kit: ['medan', 'alam', 'cuaca'], cuaca: {hujan: .22, basah: .75}, bunyi: [['gerimis', 1]] },
    'hujan-deras': { nama: 'Hujan deras di hutan', ket: 'Kelabu pekat, hujan miring, lumpur mengilap, pandangan pendek. Serbuan di lumpur, tank terjebak', asal: 'uji-cuaca deras',
      pal: {zen: '#5C6E7A', mid: '#8FA0A6', hor: '#CDD2CC', sun: '#F6E8D2', kb: '#98A3A4', ks: '#C4C6BC', arah: [-.55, .48, -.50], sI: 2.0, isi: .8, hem: 1.05, kd: .0050, kh: 30}, laut: {tampak: 0}, kit: ['medan', 'alam', 'cuaca'], cuaca: {hujan: .85}, bunyi: [['hujan_deras', 1]] },
    'badai-petir': { nama: 'Malam badai petir', ket: 'Hampir gelap, hujan deras, petir menerangi semuanya sekejap dengan bayangan tajam. Menyusup, penyergapan malam', asal: 'uji-cuaca petir',
      pal: {zen: '#131E30', mid: '#263A52', hor: '#4A657F', sun: '#A9C4F0', kb: '#2A3C54', ks: '#384F6B', arah: [-.86, .46, .22], sI: 1.7, isi: .34, hem: .50, kd: .0050, kh: 22}, laut: {tampak: 0}, kit: ['medan', 'alam', 'cuaca'], cuaca: {hujan: .75, petir: [[.6, .6, .3]]}, bunyi: [['hujan_deras', .9], ['angin_badai', .5]] },
    'badai-laut': { nama: 'Badai di laut', ket: 'Ombak setinggi rumah, buih tertiup angin, langit gelap, hujan mendatar. Konvoi dihantam badai, kapal tenggelam', asal: 'uji-cuaca lautbadai',
      pal: {zen: '#4E5C68', mid: '#7D8B92', hor: '#C2C8C4', sun: '#F0E6D4', kb: '#8A979C', ks: '#B8B8AC', arah: [.62, .40, .52], sI: 1.9, isi: .8, hem: 1.0, kd: .0006, kh: 900}, laut: {tampak: 1, amp: 1.5}, kit: ['langit', 'laut', 'cuaca'], cuaca: {badai: 1, hujan: .6, angin: [13, 6]}, bunyi: [['badai_laut', 1]] },
    'badai-pasir': { nama: 'Badai pasir gurun', ket: 'Udara cokelat jingga, pasir melesat mendatar, matahari nyaris hilang, pandangan puluhan meter. Tersesat, konvoi gurun', asal: 'uji-cuaca pasir',
      pal: {zen: '#3F74A8', mid: '#A9C0C8', hor: '#EBDDC0', sun: '#FFE9C0', kb: '#CDBB9A', ks: '#EED9AE', arah: [.50, .52, -.55], sI: 2.7, isi: .6, hem: .80, kd: .0010, kh: 40}, laut: {tampak: 0}, kit: ['cuaca'], cuaca: {debu: .85, angin: [13, 3]}, bunyi: [['badai_pasir', 1]] },
  };
  const salin = x => JSON.parse(JSON.stringify(x));
  const RS = {
    R, daftar: () => Object.keys(R),
    pakai: nama => { const r = R[nama]; if (!r) throw new Error('resep suasana tidak ada: ' + nama + ' (ada: ' + Object.keys(R).join(', ') + ')'); return salin(r); },
    pasang(nama = Object.keys(R), ubah = {}) { if (typeof PALET === 'undefined') throw new Error('resep-suasana: pasang sesudah blok PALET'); for (const n of nama) PALET[n] = Object.assign(salin(R[n].pal), ubah[n] || {}); return RS; },
    dunia(nama, t) { const r = R[nama]; if (!r) return; if (typeof LAUT !== 'undefined') LAUT.visible = !!r.laut.tampak; if (r.laut.tampak && typeof LAUTU !== 'undefined') LAUTU.uAmp.value = r.laut.amp ?? 1;
      if (typeof UK !== 'undefined' && UK.uAir) UK.uAir.value = r.air ? 1 : 0; if (typeof SALJU_TURUN !== 'undefined') SALJU_TURUN.visible = !!r.salju; },
  };
  root.RS = RS;
  if (typeof process !== 'undefined' && process.argv && /resep-suasana\.js$/.test(process.argv[1] || '') && process.argv[2] === 'json') process.stdout.write(JSON.stringify(R));
})(typeof window !== 'undefined' ? window : globalThis);
