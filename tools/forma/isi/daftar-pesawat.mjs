// Daftar keluarga pesawat: jet, baling-baling, pesawat besar, dan drone. Yang tidak disebut di sini memakai ukuran otomatis dari .glb.
import { taruhKotak, taruhSaluran, isiJet, isiBaling, isiKapalUdara, isiBesar, isiDrone } from './pesawat.mjs';
export const PESAWAT = {
  'jet-pencegat-pod-roket-54': { y: 2.05 },
  // muatan gantung yang di asetnya terbenam di dalam lorong mesin: tidak ikut dibongkar
  'jet-bangau-14': { nama: q => /^(r_|tiang)rudal2[lr]/.test(q.nm) ? 'x' : undefined }, 'jet-bebek-14': { nama: q => /^(r_|tiang)bom1[lr]/.test(q.nm) ? 'x' : undefined },
  // mesinnya di dalam badan sayap, bukan di nasel sendiri
  'jet-sayap-kelelawar-44': { nama: q => /^mesin[lr](_k\d+)?$/.test(q.nm) ? 'badan!' : undefined },
  'pemburu-kilat-italia-40': { golong: q => q.nm === 'g28' && q.mn[2] > 1.5 && 'x' },
  // mesin di nasel gepeng atau di dalam badan: letaknya disebut di sini
  'pengebom-jet-nasel-gepeng-48': { golong: q => q.v > 5 && q.u[2] > 7 && q.mn[0] * q.mx[0] > 0 && q.u[0] < 2.3 ? `nasel${q.p[0] < 0 ? 'l' : 'r'}!` : undefined, pod: [{ nasel: 1, x: [-2.92, -3.88, 2.92, 3.88], y: 2.42, zb: -3.1, r: .46 }] },
  'pengintai-tinggi-batang-kembar-88': { pod: [{ x: [-.6, .6], y: 2.2, zb: -6.3, r: .55 }] }, 'pengintai-tinggi-81': { pod: [{ x: [0], y: 1.86, zb: -8.6, r: .5 }] },
  'pengebom-putih-sayap-ayun-87': { golong: q => /^mesin_[lr]$/.test(q.nm) ? `nasel${q.nm.at(-1)}!` : undefined, pod: [{ nasel: 1, x: [-4.02, -5.38, 4.02, 5.38], y: 2.8, zb: -13.6, r: .62 }] },
  'pengebom-mach-tiga-64': { golong: q => q.nm === 'kotak_mesin' ? 'nasel!' : undefined, pod: [{ nasel: 1, x: [-3.5, -2.1, -.7, .7, 2.1, 3.5], y: 3.62, zb: -22.6, r: .58 }] },
  'jet-siluman-bersegi-83': { pod: [{ x: [-1.45, 1.45], y: 1.9, zb: -6.6, r: .5 }], sesudah: A => { for (const q of A.R.L) if (q.id === 'pompa') q.p[0] = Math.abs(q.p[0]); } },
  'pengebom-siluman-89': { y: 3.35 }, 'angkut-pasukan-khusus-11': { muatan: 'kargo' }, 'pemburu-mundur-45': { sayapBelakang: true },
  'drone-kelelawar-12': { listrik: true }, 'drone-sayap-panah-05': { listrik: true }, 'robot-serigala-25': { jet: false, listrik: true }, 'drone-heli-ikan-05': { mesin: 'mesin-boxer-kecil' }, 'drone-heli-jepang-07': { mesin: 'mesin-datar' },
  // mesin ramjet: tanpa bilah berputar, hanya pipa lurus dari mulut ke corong
  'drone-ramjet-hitam-66': { jet: false, sesudahMesin: (A, G) => { const a = A.P.find(q => q.nm === 'mulut_dalam'), b = A.P.find(q => q.nm === 'buang_dalam'), t = taruhSaluran(G, [0, 1.06, a.mn[2] - .15, .27, .27], [0, 1.06, b.mx[2] + .15, .27, .27], { n: 6, f: [1] }); if (t) { A.d.rangka.push({ j: 'saluran', id: 'saluran', titik: t, warna: '#9a9488' }); A.item('saluran', { pakai: 'pipasembur', urai: [0, 1.6, -.8], urut: 3 }); } } },
  'drone-badan-kembar-15': { golong: q => { const m = q.nm.match(/^(badan|kepala|panel_radar)_\d/); return m ? 'nasel1' + (q.p[0] < 0 ? 'l' : 'r') + (m[1] === 'panel_radar' ? '' : '!') : q.nm === 'nasel' ? 'badan!' : undefined; }, badan: /^nasel$/, sesudah: A => { for (const sd of ['l', 'r']) { const N = A.punya('nasel1' + sd).filter(q => q.pejal), k = A.u.kotak(N), G = A.ruang(N, .055), s = sd === 'l' ? -1 : 1; taruhKotak(A.R, G, 'tangkis' + sd, 'tangki-bbm', { z: [k.mn[2] + 1.5, k.mx[2] - 3], x: [k.p[0]], W: [1.1, .5], H: [1, .4], L: [2.2, .8], satu: 3 }); for (const z of [2, 1.2]) { const G0 = A.R.G; A.R.G = G; A.R.pasang('elektronik' + sd, 'kotak-elektronik', { dekat: [k.p[0], 0, k.mx[2] - z - .4], s: [1.3, .6], geser: 1.2 }); A.R.G = G0; } for (const a of ['a', 'b']) A.item('nasel' + a + '1' + sd, { pakai: 'badankembar' }); A.item('tangkis' + sd, { pakai: 'tangkijet', urai: [s * 2, 2, 0] }); A.item('elektronik' + sd, { pakai: 'elektronik', urai: [s * 2, 1.7, .8], urut: 3 }); } } },
  'drone-katapel-sayap-sapu-05': { badan: /^r_pesawat_badan$/, golong: q => (/^r_pesawat/.test(q.nm) ? undefined : 'dudukan') },
  'angkut-sayap-ganda-57': { penumpang: true },
};
// jenis mesin menurut kelasnya; bentuk umum saja
const MESIN = {
  'mesin-segaris': 'latih-sayap-ganda-39 pemburu-ikan-perak-17 pemburu-badan-ikan-17 pemburu-hidung-kotak-18 pengebom-kain-17 pengintai-sayap-merpati-12 pengebom-empat-mesin-14 serang-parit-granat-17 serang-seng-gelombang-17 pengebom-tiga-mesin-italia-16',
  'mesin-datar': 'pengamat-anjing-burung-50 pengamat-tarik-dorong-67 pengamat-ringan-43 latih-sayap-atas-68 latih-mula-swiss-81',
  'mesin-bintang': 'serbaguna-gelatik-64 latih-kedok-benjol-46 perahu-terbang-penolong-36 pemburu-mungil-37 perintis-rangka-kayu-09',
  'mesin-bintang-ganda': 'pemburu-mundur-45',
  'mesin-v-pesawat': 'pemburu-krem-radiator-bundar-16 pemburu-sayap-glider-45',
  'mesin-turboprop': 'serang-baling-kembar-53',
};
/** yang tidak dibuatkan isi, dengan alasannya */
export const LEWAT_PESAWAT = [
  ['badan balon hanya berisi gas, tanpa ruang', 'balon-pengamat-16'],
  ['sudah punya berkas interior sendiri (-dalam)', 'angkut-penerjun-42 pengebom-benteng-43 angkut-empat-baling-42 angkut-empat-baling-74 angkut-jet-gemuk-93 radar-terbang-piringan-77 amfibi-penyelamat-17 pengebom-delapan-mesin-61 pos-kendali-drone-08'],
  ['hanya rangka, baterai dan alatnya sudah terlihat dari luar', 'drone-fpv-kabel-24 drone-fpv-peledak-22 drone-penjatuh-granat-22 drone-pencegat-peluru-25'],
  ['terlalu kecil untuk diberi isi (badannya selebar 2 cm)', 'drone-heli-saku-13'],
  ['rak berisi lima drone yang sama dengan drone-peledak-delta-21', 'rak-peluncur-drone-23'],
];
for (const [alasan, L] of LEWAT_PESAWAT) for (const k of L.split(' ')) PESAWAT[k] = { lewat: alasan };
for (const [mesin, L] of Object.entries(MESIN)) for (const k of L.split(' ')) PESAWAT[k] = { mesin, ...PESAWAT[k] };
// pesawat besar: jenis mesin baling-baling yang tak tertebak dari tahunnya
for (const [mesinBaling, L] of Object.entries({ 'mesin-bintang-ganda': 'angkut-ekor-kembar-49 meriam-terbang-ekor-kembar-69 angkut-serbu-rimba-66 angkut-lumba-tiga-sirip-53 radar-terbang-lumba-55 angkut-paus-roda-ekor-44 meriam-terbang-roda-ekor-64 angkut-landas-pendek-61 angkut-dua-baling-54 amfibi-penolong-53 pemburu-selam-kapal-induk-62 patroli-laut-baling-jet-55 tanker-dua-gelembung-53 tanker-baling-jet-57 pengebom-enam-baling-dorong-53 angkut-dua-tingkat-52 angkut-gudang-terbang-55 angkut-dua-geladak-55 angkut-telur-batang-kembar-53', 'mesin-v-pesawat': 'pengebom-berat-sirip-lonjong-45 patroli-laut-roda-ekor-52 patroli-laut-baling-lawan-57' })) for (const k of L.split(' ')) PESAWAT[k] = { mesinBaling, ...PESAWAT[k] };
/** kelompok stok → perakitnya */
const KELOMPOK = [
  [isiJet, ['Jet siluman', 'Jet perintis 1942–1955', 'Jet supersonik 1955–1965', 'Jet serang', 'Jet Perang Dingin 1960–1970', 'Jet latih bersenjata', 'Jet tempur 1970–1990', 'Jet tempur modern']],
  [isiBaling, ['Pesawat tempur Perang Dunia II', 'Pengintai ringan dan latih', 'Pesawat serang dan torpedo', 'Pesawat Perang Dunia I', 'Serang ringan baling-baling', 'Pengebom Perang Dunia II', 'Angkut, glider, dan amfibi', 'Balon dan kapal udara']],
  [isiBesar, ['Pesawat angkut', 'Pesawat patroli laut', 'Pengebom jet', 'Pesawat pengintai', 'Pesawat tanker', 'Pesawat khusus', 'Pesawat radar terbang']],
  [isiDrone, ['Drone kecil', 'Drone tempur dan pengintai', 'Drone jet dan siluman', 'Drone peledak', 'Drone multirotor dan heli']],
];
export const fungsiPesawat = st => (/^kapal-udara/.test(st.kunci) ? isiKapalUdara : KELOMPOK.find(([, L]) => L.includes(st.kelompok))?.[0]);
/** 12 contoh paling beragam untuk halaman bongkar-contoh (--pilihan pesawat) */
export const PILIHAN_PESAWAT = ['jet-hidung-bolong-49', 'jet-bangau-tandem-biru-08', 'jet-tegak-loreng-70', 'pemburu-sayap-lonjong-42', 'pemburu-tiga-sayap-17', 'pengebom-malam-43', 'angkut-empat-baling-99', 'radar-terbang-piringan-04', 'pengebom-siluman-89', 'kapal-udara-raksasa-15', 'drone-dua-batang-14', 'drone-siluman-dek-11'];
/** baris otomatis: semua pesawat dan drone, kecuali yang sudah punya resep sendiri (punya) atau dilewati */
export const barisPesawat = (STOK, punya = new Set()) => STOK.filter(s => fungsiPesawat(s) && s.kunci !== 'drone-heli-kapal-25' /* dirakit daftar-heli.mjs */ && !punya.has(s.kunci) && !PESAWAT[s.kunci]?.lewat).map(s => [s.kunci, fungsiPesawat(s), PESAWAT[s.kunci] || {}]);
