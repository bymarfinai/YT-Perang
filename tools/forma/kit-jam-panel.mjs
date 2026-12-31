#!/usr/bin/env node
// Jam panel berjarum gerak untuk bidikan dekat (063–077): bensin dan ketinggian. Dipakai semua episode yang butuh jarum turun tanpa kokpit utuh.
// Pakai: node tools/forma/kit-jam-panel.mjs [kunci…]. Muka panel menghadap +y (ke kamera/pilot), pusat jam di titik asal, meter.
// Jarum: r_bensin (z 0 = penuh, −4,363 = kosong) · r_tinggia panjang, r_tinggib pendek (z: 6,283 = satu putaran). r_awas_nyala = lampu merah, sembunyikan kalau padam.
import { pabrikCerita, tulisCerita, kotak, CAT } from './alat-cerita.mjs';
import { panel, jamGerak, lampuPeringatan, sakelarBesar } from './alat-kokpit.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = 'Jam panel bergerak', POLOS = Object.fromEntries('papan papan_tepi papan_sakelar awas_rumah papan_jam sakelar_dudukan'.split(' ').map(k => [k, { pola: 'polos' }]));
const papan = (K, jenis, id, warna, sisa) => {
  K.add('pelat_belakang', kotak(.36, .012, .25, 0, -.026, 0, .006), CAT('#2a2d2c', .8));
  panel(K, 'papan', { y: -.014, warna, tepi: [[-.17, -.115], [.17, -.115], [.17, .115], [-.17, .115]], ...sisa }); jamGerak(K, id, [0, -.008, 0], .062, { jenis });
};
buat('jam-panel-bensin', { nama: 'Jam bensin panel berjarum gerak', kelompok: KEL, acuan: 'Jam bensin pesawat umum, bentuk umum', tahun: 1944, halus: 40, lukis: { px: 1024, lepas: 'bensin|awas', bagian: POLOS } }, K => {
  papan(K, 'bensin', 'bensin', CAT('#3a3e3d', .75), { jam: [[.118, .055, .036, 35], [.118, -.04, .036, -60], [-.118, .055, .036, 80], [-.118, -.04, .036, -15]], sakelar: [[-.03, -.092], [0, -.092], [.03, -.092]] });
  lampuPeringatan(K, 'awas', [[0, .094]], -.012, [.04, .016]); K.titik.kamera = [[0, .02, .32, 0, 0, 0]];
});
buat('jam-panel-ketinggian', { nama: 'Jam ketinggian panel berjarum gerak', kelompok: KEL, acuan: 'Jam ketinggian pesawat umum, bentuk umum', tahun: 1944, halus: 40, lukis: { px: 1024, lepas: 'tinggi|sakelar', bagian: POLOS } }, K => {
  papan(K, 'tinggi', 'tinggi', CAT('#2c302f', .75), { jam: [[.118, .055, .036, -35], [.118, -.04, .036, 60], [-.118, .055, .036, -80], [-.118, -.04, .036, 15]] });
  sakelarBesar(K, 'sakelar', [[.06, -.09], [.02, -.09], [-.02, -.09], [-.06, -.09]], -.012); K.titik.kamera = [[0, .02, .32, 0, 0, 0]];
});

if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-jam-panel.mjs', ASET);
