// Kit 042 Old 666 (pemotretan pantai Bougainville, Juni 1943).
// Pesawatnya diturunkan dari sumber stok alutsista (kit-alut-baling-*); aset stoknya sendiri TIDAK diubah.
// Frame Sculta: x = lebar, HIDUNG = -y, z = atas, tanah z = 0. Di engine hidung menghadap +z.
//   pengebom-benteng-peta-42   B-17E: stok B-17G tanpa menara dagu, satu senapan tetap di hidung kaca, senapan pinggang menghadap KELUAR
//                              (di stok laras pinggangnya masuk ke dalam badan), lubang kamera di perut. Letak kamera = perkiraan.
//   pemburu-lincah-terbang-40  pemburu lincah stok, rodanya bisa disembunyikan
//     r_kakidarat_…  tiang, krom, as, pintu roda: sembunyikan bersama roda saat terbang
//   kamera-peta-udara-40       kamera pemetaan: rumah lensa, badan, magasin film, rangka gantung; r_rana_ = daun rana, r_gulung_ = gulungan film
// Pakai: node tools/forma/kit-petapasifik.mjs → forma-build → cek-kedip → tanam-tekstur
import fs from 'node:fs';
const SRC = 'assets/forma/src';
const KOP = k => `# Kit 042 — "${k}" (dibuat oleh tools/forma/kit-petapasifik.mjs; edit generatornya, bukan file ini)`;
const baca = k => fs.readFileSync(`${SRC}/${k}.forma`, 'utf8').split('\n').slice(1);
const tulis = (k, L) => fs.writeFileSync(`${SRC}/${k}.forma`, [KOP(k), ...L].join('\n'));
const HITAM = 'mat("black", color=(0.1,0.105,0.115), roughness=0.55, metallic=0.35)', ABU = 'mat("paint", color=(0.34,0.36,0.37), roughness=0.6, metallic=0.2)';
const KROM = 'mat("chrome", color=(0.62,0.64,0.66), roughness=0.3, metallic=0.85)', KACA = 'mat("clearglass", color=(0.35,0.45,0.55), roughness=0.05, metallic=0)';
const kakiJadiPart = L => L.map(b => b.replace(/^kaki_/, 'r_kakidarat_').replace(/name="kaki_/, 'name="r_kakidarat_'));

function benteng() {
  let L = baca('pengebom-benteng-43').filter(b => !/^(r_)?kubahdagu/.test(b));
  L = kakiJadiPart(L).map(b => b.replace(/^pedal_1 =/, 'r_pedalp_injak =')).map(b => /^r_mgsampingl_(laras|kotak)/.test(b) ? b.replace(/rot\(0,0,90\) \| move/, 'rot(0,0,-90) | move') : /^r_mgsampingr_(laras|kotak)/.test(b) ? b.replace(/rot\(0,0,-90\) \| move/, 'rot(0,0,90) | move') : b);
  // lubang menara dagu ditutup pelat lengkung setebal kulit
  L.push(`tambal_dagu = _badan | intersect(cyl(.39,.9,segs=26,axis=z) | move(0,-5.75,1.95)) | mat("paint", color=(0.549,0.5725,0.5686), roughness=0.75, metallic=0.1)`);
  // senapan hidung: laras menembus kaca, badan dan dua gagang di dalam
  L.push(`r_mghidung_laras = cyl(.03,.62,segs=12,axis=y) | move(0,-6.86,3.0) | add(cyl(.017,.62,segs=10,axis=y) | move(0,-7.42,3.0)) | add(cyl(.026,.06,segs=10,axis=y) | move(0,-7.73,3.0)) | ${HITAM}`);
  L.push(`r_mghidung_bola = sphere(.075,segs=14) | move(0,-6.75,3.0) | ${ABU}`);
  L.push(`r_mghidung_badan = box(.09,.52,.13) | bevel(sharp,.012) | move(0,-6.31,3.0) | add(box(.12,.1,.05) | move(0,-6.05,3.0)) | ${HITAM}`);
  L.push(`r_mghidung_gagang = cyl(.017,.15,segs=10,axis=z) | move(-.075,-5.99,3.02) | add(cyl(.017,.15,segs=10,axis=z) | move(.075,-5.99,3.02)) | add(box(.17,.02,.02) | move(0,-5.99,2.955)) | ${HITAM}`);
  L.push(`r_mghidung_peluru = box(.16,.24,.17) | bevel(sharp,.012) | move(.14,-6.27,2.96) | mat("paint", color=(0.3373,0.3608,0.2549), roughness=0.8, metallic=0.1)`);
  // lubang kamera di perut
  L.push(`kamera_bingkai = torus(.23,.028,segs=28,rings=8) | move(0,6.35,1.965) | ${ABU}`, `kamera_kaca = cyl(.21,.05,segs=28,axis=z) | move(0,6.35,1.975) | ${KACA}`);
  tulis('pengebom-benteng-peta-42', L);
}
function pemburu() { tulis('pemburu-lincah-terbang-40', kakiJadiPart(baca('pemburu-lincah-induk-40'))); }
function kamera() {
  const L = [];
  L.push(`cincin_bawah = torus(.2,.022,segs=40,rings=10) | move(0,0,.05) | ${KROM}`);
  L.push(`rumah_lensa = revolve([(.135,.06),(.2,.06),(.205,.1),(.175,.2),(.15,.38),(.15,.46),(.12,.46),(.12,.38),(.13,.2),(.135,.06)], segs=40) | ${HITAM}`);
  L.push(`lensa = revolve([(0,.13),(.06,.122),(.128,.1),(.13,.13),(0,.165)], segs=40) | ${KACA}`);
  for (let i = 0; i < 8; i++) L.push(`r_rana_${i} = extrude2d([(0,0),(.123,-.02),(.112,.055),(.06,.105)], z0=.24, z1=.243) | rot(0,0,${i * 45}) | move(0,0,${(i * .0036).toFixed(4)}) | ${ABU}`);
  L.push(`kerah = cyl(.19,.05,segs=40,axis=z) | cut(cyl(.12,.1,segs=30,axis=z)) | move(0,0,.485) | ${KROM}`);
  L.push(`badan = box(.5,.46,.2) | bevel(sharp,.025) | move(0,0,.61) | ${HITAM}`, `badan_rusuk = box(.53,.04,.16) | move(0,-.16,.61) | add(box(.53,.04,.16) | move(0,.16,.61)) | ${ABU}`);
  L.push(`magasin = box(.56,.4,.24) | bevel(sharp,.05) | move(0,0,.835) | ${ABU}`, `pelat_atas = box(.4,.26,.02) | bevel(sharp,.006) | move(0,0,.965) | ${HITAM}`);
  for (const [n, x] of [['kiri', -.17], ['kanan', .17]]) { L.push(`tutup_gulung_${n} = cyl(.115,.42,segs=32,axis=y) | move(${x},0,.85) | ${ABU}`); L.push(`r_gulung${n}_kenop = cyl(.05,.05,segs=20,axis=y) | add(box(.09,.035,.018) | move(0,-.035,0)) | move(${x},-.235,.85) | ${KROM}`); }
  L.push(`hitungan = box(.12,.02,.06) | move(0,-.237,.62) | ${KROM}`, `hitungan_kaca = box(.1,.01,.045) | move(0,-.25,.62) | ${KACA}`);
  L.push(`gagang = tube([(-.31,-.1,.6),(-.37,-.1,.62),(-.37,.1,.62),(-.31,.1,.6)], r=.016, segs=10) | add(tube([(.31,-.1,.6),(.37,-.1,.62),(.37,.1,.62),(.31,.1,.6)], r=.016, segs=10)) | add(box(.1,.05,.03) | move(-.28,-.1,.6)) | add(box(.1,.05,.03) | move(-.28,.1,.6)) | add(box(.1,.05,.03) | move(.28,-.1,.6)) | add(box(.1,.05,.03) | move(.28,.1,.6)) | ${KROM}`);
  L.push(`rangka = torus(.31,.022,segs=44,rings=10) | move(0,0,.42) | ${ABU}`);
  L.push(`rangka_kaki = ${[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b], i) => `${i ? 'add(' : ''}tube([(${.225 * a},${.225 * b},.42),(${.33 * a},${.33 * b},.36),(${.33 * a},${.33 * b},0)], r=.018, segs=10)${i ? ')' : ''}`).join(' | ')} | ${ABU}`);
  L.push(`rangka_jepit = box(.62,.05,.03) | move(0,0,.475) | cut(cyl(.185,.1,segs=30,axis=z) | move(0,0,.475)) | ${KROM}`);
  L.push(`kabel = tube([(.2,.24,.62),(.26,.32,.58),(.33,.36,.4),(.35,.35,.12),(.42,.42,.02)], r=.012, segs=8) | ${HITAM}`);
  tulis('kamera-peta-udara-40', L);
}
benteng(); pemburu(); kamera();
