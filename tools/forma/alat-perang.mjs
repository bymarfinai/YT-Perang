// Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, helikopter). Tidak membuat aset sendiri.
// Isi: alat bentuk/roda/rantai/kabin dari kit-kendaraan-perang.mjs + alat badan melengkung (pesawat, rudal, kapal) di bawah.
// Koordinat Sculta: x = kanan (+) / kiri (−), y = kedalaman dengan DEPAN di −y, z = atas, meter.
import fs from 'node:fs';
import { f, M, hex, pts2, P, cr, rrect } from './kit-kendaraan.mjs';
import { deret, loftY, bubutY, silinder, kotak, pipa, CAT, KARET, KROM } from './kit-kendaraan-perang.mjs';
export * from './kit-kendaraan-perang.mjs';
export { f, M, hex, pts2, P, cr, rrect };

/** penampang lonjong di bidang (x,z): a = setengah lebar, ta/tb = tinggi di atas/bawah pusat zc, ea/eb = kekotakan atas/bawah (2 = elips, 4 = hampir kotak, 1,4 = belah ketupat) */
export const penampang = (a, ta, tb, zc = 0, ea = 2, eb = ea, seg = 28, xc = 0) => Array.from({ length: seg }, (_, i) => {
  const t = (i / seg) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), e = 2 / (s >= 0 ? ea : eb);
  return [xc + a * Math.sign(c) * Math.abs(c) ** e, zc + (s >= 0 ? ta : tb) * Math.sign(s) * Math.abs(s) ** e];
});

/** Badan memanjang (badan pesawat, rudal gemuk, nasel, lambung selam): st = [[y, a, ta, tb, zc, ea, eb], …] dari HIDUNG (y kecil) ke EKOR.
 *  n = titik antara (1 = tetap bersegi/faset), seg = titik keliling. Ujung runcing: pakai a kecil (≥ .01), bukan 0. */
export function badan(st, { n = 4, seg = 28, xc = 0 } = {}) {
  const L = st.map(s => [s[0], s[1], s[2], s[3] ?? s[2], s[4] ?? 0, s[5] ?? 2, s[6] ?? s[5] ?? 2]);
  let halus = L;
  if (n > 1) {
    // Hermite monoton per kolom terhadap y: licin tapi tidak pernah menggelembung melewati titik kontrol
    const Y = L.map(s => s[0]), iris = L.slice(1).map((s, i) => s.map((v, j) => (v - L[i][j]) / (s[0] - L[i][0])));
    const g = L.map((s, i) => s.map((_, j) => {
      const a = iris[i - 1]?.[j], b = iris[i]?.[j];
      if (a === undefined) return b;
      if (b === undefined) return a;
      return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    }));
    halus = [];
    for (let i = 0; i < L.length - 1; i++) {
      const h = Y[i + 1] - Y[i];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        halus.push(L[i].map((v, j) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * h * g[i][j] + (-2 * t3 + 3 * t2) * L[i + 1][j] + (t3 - t2) * h * g[i + 1][j]));
      }
    }
    halus.push(L.at(-1));
  }
  return loftY(halus.map(([y, a, ta, tb, zc, ea, eb]) => [y, penampang(Math.max(a, .004), Math.max(ta, .004), Math.max(tb, .004), zc, ea, eb, seg, xc)]));
}

/** Kulit tipis berongga dari stasiun badan() (kanopi, kaca hidung, kubah): tebal t. buka = [depan, belakang] → ujungnya tembus (mulut udara, pipa) */
export function cangkang(st, t, { buka = [false, false], ...o } = {}) {
  const a = st[0][0], b = st.at(-1)[0], geser = Math.max(t * 1.7, .013);
  const dalam = st.map((s, i) => [
    i === 0 ? a + (buka[0] ? -geser : geser) : i === st.length - 1 ? b + (buka[1] ? geser : -geser) : s[0],
    ...s.slice(1, 4).map((v, j) => Math.max((v ?? s[2]) - t, .004)), ...(s.length > 4 ? s.slice(4) : [])]);
  return `${badan(st, o)} | cut(${badan(dalam, o)})`;
}

/** profil sayap di bidang (y,z): tepi depan di y0 (depan = −y), panjang c, tebal t (bagian dari c), lengkung (camber) m, puntir derajat; ekor setebal ≥ 6 mm */
export function airfoil(y0, c, z0, t = .12, m = .02, puntir = 0, n = 9) {
  const xs = Array.from({ length: n + 1 }, (_, i) => .5 - .5 * Math.cos((Math.PI * i) / n));
  const tebal = x => 5 * t * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4) + (x * .003) / Math.max(c, .05);
  const garis = x => 4 * m * x * (1 - x), r = (puntir * Math.PI) / 180;
  const putar = (x, z) => [y0 + c * (.25 + (x - .25) * Math.cos(r) + z * Math.sin(r)), z0 + c * (z * Math.cos(r) - (x - .25) * Math.sin(r))];
  return [...xs.map(x => putar(x, garis(x) - tebal(x))), ...xs.slice(1).reverse().map(x => putar(x, garis(x) + tebal(x)))];
}
/** loft melintang x: [[x, [[y,z], …]], …] */
export const loftX = tingkat => `loft([${[...tingkat].sort((a, b) => a[0] - b[0]).map(([x, p]) => `(${f(x)},${pts2(p)})`).join(',')}]) | rot(90,0,90)`;
/** Satu sayap/stabilo di sisi s (−1 kiri, +1 kanan): st = [[|x|, yTepiDepan, panjang, z, tebal, camber, puntir], …] dari akar ke ujung (≥ 2). Ujung bulat: tambah stasiun terakhir yang panjangnya mengecil. */
export const sayap = (s, st, n = 9) => loftX(st.map(([x, y, c, z = 0, t = .11, m = .015, p = 0]) => [s * x, airfoil(y, c, z, t, m, p, n)]));
/** Sirip tegak: st = [[z, yTepiDepan, panjang, x, tebal], …] dari bawah ke atas; x berubah = sirip miring (canted) */
export const sirip = (st, n = 8) => `loft([${st.map(([z, y, c, x = 0, t = .09]) => `(${f(z)},${pts2(airfoil(y, c, 0, t, 0, 0, n).map(([yy, xx]) => [x + xx, yy]))})`).join(',')}])`;

/** Baling-baling pesawat menghadap −y, pusat (x,y,z), jari-jari R, n bilah → part r_<id>_* (putar sumbu z engine). lebar = lebar bilah, spinner = [jari, panjang] */
export function baling(K, id, x, y, z, R, n, { lebar = R * .13, spinner = [R * .14, R * .3], bahan = CAT('#2a2b2d', .5, .2), ujung = CAT('#d8b12f'), catSpinner = bahan, kait: arah = 1, pedang = 0 } = {}) {
  const [sr, sp] = spinner;
  K.add(`r_${id}_spinner`, bubutY([[0, -sp * .25], [sr, -sp * .25], [sr, 0], [sr * .93, sp * .25], [sr * .72, sp * .5], [sr * .42, sp * .68], [0, sp * .75]], x, y, z, 24), catSpinner);
  const irisan = (r, w, a) => {   // penampang bilah di jari r (loft ke +z), puntir a derajat
    const t = w * .13, k = (a * Math.PI) / 180;
    const geser = pedang * (r / R) ** 2 * R;
    return [[-.5, 0], [-.3, -.8], [.1, -1], [.5, -.12], [.5, .12], [.1, 1], [-.3, .8]].map(([u, v]) => [u * w, v * t * .5]).map(([u, v]) => [arah * (u * Math.cos(k) - v * Math.sin(k)) + arah * geser, u * Math.sin(k) + v * Math.cos(k)]).sort(() => 0);
  };
  const lebarDi = u => (u < .2 ? .55 : u < .45 ? .55 + (u - .2) * 1.8 : u < .8 ? 1 : 1 - (u - .8) * 2.2);
  const bilah = (a, b, c) => `loft([${deret(a, b, c).map(u => `(${f(u * R)},${pts2(arah > 0 ? irisan(u * R, lebar * lebarDi(u), 58 - 40 * u) : irisan(u * R, lebar * lebarDi(u), 58 - 40 * u).reverse())})`).join(',')}])`;
  const putar = Array.from({ length: n }, (_, i) => [0, (360 * i) / n, 0]), titik = putar.map(() => [x, y, z]);
  K.ulang(`r_${id}_bilah`, bilah(sr / R * .6, .9, 8), titik, bahan, putar);
  K.ulang(`r_${id}_ujung`, bilah(.9, 1, 3), titik, ujung, putar);
}

/** Kaki roda pesawat: tiang peredam + garpu + roda. Asal pasang di (x, y, zAtas), roda di z = R. n roda sejajar 1|2; sisi = arah as roda menonjol bila satu roda */
export function kakiRoda(K, nama, x, y, zAtas, R, W, { roda = 1, sisi = 1, bahan = CAT('#b9bcb8', .5, .3), pelek = bahan, tiang = R * .16, tandem = 0, part = '' } = {}) {
  const dy = tandem ? [-tandem / 2, tandem / 2] : [0], a = part ? `r_${part}_` : '';
  K.add(`${a}${nama}_tiang`, `${silinder(tiang, zAtas - R * 1.5, x, y, (zAtas + R * 1.5) / 2)} | add(${silinder(tiang * .68, R * 1.2, x, y, R * 1.5)})`, bahan);
  K.add(`${a}${nama}_krom`, silinder(tiang * .72, R * .5, x, y, R * 1.75), KROM);
  K.add(`${a}${nama}_gunting`, pipa([[x, y + tiang * 1.1, R * 2.2], [x, y + tiang * 1.1 + R * .35, R * 1.75], [x, y + tiang * 1.1, R * 1.3]], tiang * .28), bahan);
  if (tandem) K.add(`${a}${nama}_bogi`, kotak(tiang * 1.8, tandem, tiang * 1.8, x, y, R, tiang * .3), bahan);
  dy.forEach((d, i) => (roda === 2 ? [-1, 1] : [sisi]).forEach(s => {
    const rx = x + s * (roda === 2 ? tiang * 1.2 + W / 2 : tiang + W / 2 + .01), id = `${a}${nama}_${i}${s > 0 ? 'r' : 'l'}`;
    K.add(`${id}_ban`, `revolve(${pts2([[R * .55, -W / 2 + .01], [R * .86, -W / 2], [R * .96, -W * .4], [R, -W * .22], [R, W * .22], [R * .96, W * .4], [R * .86, W / 2], [R * .55, W / 2 - .01]])}, segs=26) | rot(0,90,0) | move${P(rx, y + d, R)}`, KARET);
    K.add(`${id}_pelek`, `revolve(${pts2([[0, -W * .34], [R * .2, -W * .4], [R * .5, -W * .3], [R * .57, -W * .42], [R * .57, W * .42], [R * .5, W * .3], [R * .2, W * .4], [0, W * .34]])}, segs=22) | rot(0,90,0) | move${P(rx, y + d, R)}`, pelek);
  }));
}

/** Rudal/bom ramping sepanjang −y, HIDUNG di (x, yHidung, z): R jari badan, L panjang, hidung = panjang hidung, siripnya: [[posisiDariHidung, panjangAkar, panjangUjung, tinggi, geserUjung], …] silang 4 (sudut 45 = X) */
export function rudal(K, nama, x, yHidung, z, R, L, { hidung = R * 5, bulat = false, bahan = CAT('#d9dad4', .5), hidungBahan = bahan, sirip: S = [], sudut = 45, siripBahan = bahan, gelang = [], gelangBahan = CAT('#c9a227'), n = 4, tirus = .75, seg = 20 } = {}) {
  const ogif = deret(0, 1, bulat ? 6 : 7).map(u => [R * (bulat ? Math.sqrt(1 - (1 - u) ** 2) : Math.sin((u * Math.PI) / 2) ** .85), -u * hidung]);
  K.add(`${nama}_hidung`, bubutY([...ogif, [R * .98, -hidung - .002], [0, -hidung - .002]].map(([r, d]) => [Math.max(r, 0), d]), x, yHidung, z, seg), hidungBahan);
  K.add(`${nama}_badan`, bubutY([[0, -hidung], [R, -hidung], [R, -L + R * .8], [R * tirus, -L], [R * tirus * .7, -L], [R * tirus * .55, -L + R * .6], [0, -L + R * .6]], x, yHidung, z, seg), bahan);
  gelang.forEach(([d, w], i) => K.add(`${nama}_gelang${i}`, silinder(R * 1.012, w, x, yHidung + d, z, 'y', seg), gelangBahan));
  S.forEach(([d, akar, ujung, h, geser = 0], i) => {
    const t = Math.max(R * .07, .006), bentuk = `extrude2d(${pts2([[d, R * .9], [d + geser, R + h], [d + geser + ujung, R + h], [d + akar, R * .9]])}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90)`;
    const putar = Array.from({ length: n }, (_, k) => [0, sudut + (360 * k) / n, 0]);
    K.ulang(`${nama}_sirip${i}`, bentuk, putar.map(() => [x, yHidung, z]), siripBahan, putar);
  });
}

/** Tulis semua aset satu kit. ASET[kunci] = () => baris[]; dipanggil di akhir tiap kit lewat: if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-….mjs', ASET) */
export function tulis(namaKit, ASET, OUT = 'assets/forma/src') {
  fs.mkdirSync(OUT, { recursive: true });
  const minta = process.argv.slice(2);
  let n = 0;
  for (const [kunci, buat] of Object.entries(ASET)) {
    if (minta.length && !minta.includes(kunci)) continue;
    fs.writeFileSync(`${OUT}/${kunci}.forma`, `# Kit alutsista YT-Perang — "${kunci}" (dibuat oleh tools/forma/${namaKit}; edit generatornya, bukan file ini)\n` + buat().join('\n') + '\n');
    n++;
  }
  const asing = minta.filter(k => !ASET[k]);
  if (asing.length) console.log('tidak dikenal:', asing.join(' '));
  console.log('✔', n, 'aset →', OUT);
}
