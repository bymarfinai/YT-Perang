// Kit kendaraan perang generik seri Opa Jenderal (Sculta/Forma): tank, lapis baja, truk, motor, kapal pendarat, helikopter, bangkai.
// Ukuran 1:1 (meter). Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas, tapak z = 0. Engine: (x, z, -y), depan +z.
// Bentuk dari ciri umum tiap jenis (perkiraan artistik); TANPA lambang, bendera, angka, tulisan, atau merek.
//
// KONTRAK UMUM
//   Meter ukuran asli · depan = −y (di engine: +z) · tapak z = 0 · sisi "l" = x negatif, "r" = x positif · tanpa lambang/angka/tulisan.
//   Sumbu di bawah ini sumbu ENGINE (x kanan, y atas, z depan). Poros part (PERANG_POROS) juga koordinat engine, seluruhnya diukur dari titik asal aset.
//   Part tanpa entri di PERANG_POROS (roda) berputar di pusat kotak batasnya sendiri; roda simetris jadi itu sudah tepat.
//   Roda: rotation.x + = maju. formaGulir memakai satu R untuk semua roda; kalau ukuran roda berbeda, isi rotation.x = jarak / R per roda.
//   Sepatu rantai statis: untuk tank melaju, putar roda + debu; jangan close-up rantai yang sedang jalan.
//
// PART PER ASET (R roda dalam meter)
//   tank-sedang-44       r_menara (y) · r_laras (x, − = naik, aman −0,35..+0,1; anak menara) · r_w0..w7 l/r (w0 gigi depan .31, w1–w6 .27, w7 .27)
//   tank-miring-43       r_menara (y) · r_laras (x, aman −0,4..+0,05; anak menara) · r_w0..w6 l/r (w0 pemalas depan, w6 gigi belakang)
//   tank-berat-43        r_menara (y) · r_laras (x, aman −0,3..+0,08; anak menara) · r_w0..w9 l/r (w0 gigi depan, w9 pemalas)
//   tank-parit-17        r_meriaml (y, 0..−0,7) · r_meriamr (y, 0..+0,7) = menyapu ke luar, arah sebaliknya menembus lambung; x ±0,15
//   tank-ringan-42       r_menara (y) · r_laras (x, aman −0,3..+0,1; anak menara) · roda r_w*
//   panser-roda          r_menara (y) · r_laras (x, aman −0,4..+0,1; anak menara) · roda ban r_*
//   jip-40               roda r_fl r_fr r_rl r_rr (R .36) · r_kaca (x, 0..+1,65 = rebah ke kap)
//   setengah-rantai      r_fl r_fr (R .46) · r_w0..w5 l/r · r_pintu (y, 0..−1,7 = buka)
//   truk-militer-kanvas  r_fl r_fr r_rl r_rr r_rl2 r_rr2 (R .46) · r_bak (x, 0..−1,6 = turun mendatar ke luar)
//   ambulans-lapangan    r_fl r_fr r_rl r_rr (R .45) · r_pintul (y, 0..+1,9) · r_pintur (y, 0..−1,9)
//   motor-gandeng        r_setang (y ±0,35) · r_fc roda depan (anak setang) · r_rc · r_rr (R .34)
//   kapal-pendarat       r_pintu (x, 0..+1,98 = turun ke tanah) · r_prop (z); garis air z ≈ 0,75 → di laut turunkan aset 0,75 m
//   heli-angkut-68       r_rotor (y) · r_ekor (x) · r_pintul / r_pintur (position.z, 0 = terbuka, +2,02 = tertutup)
//   tank-bangkai, truk-bangkai: statis
//
//
// Aturan umum part (koordinat & sumbu ENGINE):
//   sisi "l" = x negatif, sisi "r" = x positif (sama dengan kit-darat / kit-militer).
//   roda & roda rantai: rotation.x positif = maju (formaGulir(g, meter, jariJari)). Rantai & sepatunya diam (statis).
//   r_menara_*: putar rotation.y bebas 360°. r_laras_*: rotation.x NEGATIF = mendongak; anak dari menara.
//   Pasang poros lewat opsi formaAktor: {poros: PERANG_POROS['<kunci>'], anak: PERANG_ANAK['<kunci>']}.
// Pakai: node tools/forma/kit-kendaraan-perang.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
//   lalu (menghemat ±40%): node tools/forma/ringkas-glb.mjs [kunci…]  → membuang catatan penyunting di GLB, geometri tetap.
import fs from 'node:fs';
import { f, M, hex, pts2, P, cr, rrect } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';

/* =====================================================================================================
   1. PERAKIT & ALAT BANTU BENTUK
   ===================================================================================================== */
const titik3 = a => `[${a.map(p => P(...p)).join(',')}]`;
const deret = (a, b, n) => Array.from({ length: n }, (_, i) => (n > 1 ? a + ((b - a) * i) / (n - 1) : (a + b) / 2));
const lingkar = (n, r, fn, a0 = 0) => Array.from({ length: n }, (_, i) => fn(r * Math.cos(a0 + (i * 2 * Math.PI) / n), r * Math.sin(a0 + (i * 2 * Math.PI) / n), a0 + (i * 2 * Math.PI) / n, i));
const DUA = [[-1, 'l'], [1, 'r']];

class Rakit {
  constructor() {
    this.isi = [];
    this.nama = new Map();
  }
  unik(n) {
    const k = this.nama.get(n) || 0;
    this.nama.set(n, k + 1);
    return k ? `${n}_${k}` : n;
  }
  // bagian biasa
  add(nama, bentuk, bahan) {
    this.isi.push({ nama: this.unik(nama), bentuk, bahan });
  }
  // bentuk sementara (tidak diekspor)
  temp(nama, bentuk) {
    this.isi.push({ temp: `_${nama} = ${bentuk}` });
  }
  // satu bentuk diulang di banyak titik (jaring dipakai bersama → berkas kecil); putar = [[rx,ry,rz], …] opsional
  ulang(nama, bentuk, titik, bahan, putar) {
    this.isi.push({ nama: this.unik(nama), bentuk, bahan, titik, putar });
  }
  // geser semua isi
  geser(dx, dy, dz) {
    this.isi.forEach(q => {
      if (q.titik) q.titik = q.titik.map(([x, y, z]) => [x + dx, y + dy, z + dz]);
      else if (q.nama) q.bentuk += ` | move${P(dx, dy, dz)}`;
    });
    return this;
  }
  get baris() {
    return this.isi.map(q => {
      if (q.temp) return q.temp;
      if (!q.titik) return `${q.nama} = ${q.bentuk} | ${q.bahan}`;
      const rot = q.putar ? `, rot=${titik3(q.putar)}` : '';
      return `${q.nama} = inst(${q.bentuk} | ${q.bahan}, at=${titik3(q.titik)}${rot}, name="${q.nama}")`;
    });
  }
}

const kotak = (w, d, t, x = 0, y = 0, z = 0, b = 0, rot = null) =>
  `box${P(w, d, t)}${b ? ` | bevel(sharp,${f(b)})` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const silinder = (r, h, x = 0, y = 0, z = 0, sumbu = 'z', seg = 20) => `cyl(${f(r)},${f(h)},segs=${seg},axis=${sumbu}) | move${P(x, y, z)}`;
const bola = (a, b, c, x = 0, y = 0, z = 0, seg = 20) => `sphere(1,segs=${seg}) | scale${P(a, b, c)} | move${P(x, y, z)}`;
const pipa = (titik, r) => `tube(${titik3(titik)}, r=${f(r)})`;
// prisma: siluet samping (y,z) dilebarkan di x · denah (x,y) ditinggikan di z · penampang (x,z) dipanjangkan di y
const prismaX = (yz, x0, x1) => `extrude2d(${pts2(yz)}, z0=${f(x0)}, z1=${f(x1)}) | rot(90,0,90)`;
const prismaZ = (xy, z0, z1) => `extrude2d(${pts2(xy)}, z0=${f(z0)}, z1=${f(z1)})`;
const prismaY = (xz, y0, y1) => `extrude2d(${pts2(xz)}, z0=${f(-y1)}, z1=${f(-y0)}) | rot(90,0,0)`;
// pita pelat: garis terbuka [[y,z], …] ditebalkan ke arah normalnya (spatbor, lidah lumpur, tutup melengkung)
const pita = (garis, t) => {
  const luar = garis.map((p, i) => {
    const a = garis[Math.max(0, i - 1)], b = garis[Math.min(garis.length - 1, i + 1)];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] + ((b[1] - a[1]) / d) * t, p[1] - ((b[0] - a[0]) / d) * t];
  });
  return garis.concat(luar.reverse());
};
// loft bertingkat di z: [[z, [[x,y], …]], …] (jumlah titik harus sama)
const loftZ = tingkat => `loft([${tingkat.map(([z, p]) => `(${f(z)},${pts2(p)})`).join(',')}])`;
// loft sepanjang y: [[y, [[x,z], …]], …] dari belakang ke depan atau sebaliknya
const loftY = tingkat => `loft([${tingkat.map(([y, p]) => [-y, p]).sort((a, b) => a[0] - b[0]).map(([z, p]) => `(${f(z)},${pts2(p)})`).join(',')}]) | rot(90,0,0)`;
// bubut: profil [[jari, jarak], …]; sumbuY → jarak menuju DEPAN (-y); sumbuX → jarak ke sisi s
const bubut = (profil, seg = 28) => `revolve(${pts2(profil)}, segs=${seg})`;
const bubutY = (profil, x, y, z, seg = 24) => `${bubut(profil, seg)} | rot(90,0,0) | move${P(x, y, z)}`;
const bubutX = (profil, s, x, y, z, seg = 28) => `${bubut(profil, seg)} | rot(0,${s * 90},0) | move${P(x, y, z)}`;
// denah lonjong "telur": a = setengah lebar, bf/br = panjang ke depan/belakang, e = kekotakan (2 = elips)
const telur = (a, bf, br, e = 2.4, yc = 0, n = 32) => lingkar(n, 1, (c, s) => {
  const k = v => Math.sign(v) * Math.abs(v) ** (2 / e);
  return [a * k(c), yc + (s < 0 ? bf : br) * k(s)];
});

// loft lonjong halus: aras = [[z, a, bf, br, e], …] dihaluskan dengan kurva → dinding cor membulat tanpa undakan
function loftTelur(aras, yc, n = 3, seg = 36) {
  const banyak = [];
  for (let j = 1; j < aras[0].length; j++) cr(aras.map((q, i) => [i, q[j]]), n).forEach((q, i) => ((banyak[i] ||= [])[j] = q[1]));
  cr(aras.map((q, i) => [i, q[0]]), n).forEach((q, i) => (banyak[i][0] = q[1]));
  return loftZ(banyak.map(([z, a, bf, br, e]) => [z, telur(a, bf, br, e, yc, seg)]));
}

/* ---------- bahan ---------- */
const CAT = (h, r = .72, m = .1) => M('paint', hex(h), r, m);
const KARET = M('rubber', hex('#2b2b2c'), .9);
const BESI = M('iron', hex('#55554f'), .55, .45);
const BAJA_TUA = M('iron', hex('#4a4640'), .7, .35);
const HITAM = M('black', hex('#26272a'), .65, .1);
const SENJATA = M('black', hex('#3a3d40'), .45, .4);
const KROM = M('chrome', hex('#c8ccd0'), .25, .8);
const KACA = M('glass', hex('#3c5058'), .1, .2);
const LAMPU = M('skyglass', hex('#f4ead0'), .2);
const LAMPU_MERAH = M('skyglass', hex('#b8281c'), .3);
const KAYU = M('planks', hex('#a07c50'), .85);
const GAGANG = M('oak', hex('#a9834f'), .8);
const KANVAS = M('canvas', hex('#8d8762'), .95);
const KANVAS_TUA = M('canvas', hex('#6f6a4c'), .95);
const KULIT = M('canvas', hex('#5e4430'), .85);
const TALI = M('rope', hex('#b89a66'), .95);

/* =====================================================================================================
   2. KOMPONEN BERSAMA (rantai, roda, senapan, perlengkapan)
   ===================================================================================================== */

// Sabuk ketat (selubung cembung) mengelilingi lingkaran [y, z, r]; urutan berlawanan jarum jam: bawah → belakang → atas → depan
function sabukKetat(lingkaran, n = 48) {
  const titik = [];
  lingkaran.forEach(([y, z, r]) => {
    for (let k = 0; k < n; k++) titik.push([y + r * Math.cos((2 * k * Math.PI) / n), z + r * Math.sin((2 * k * Math.PI) / n)]);
  });
  titik.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const silang = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const separuh = daftar => {
    const h = [];
    daftar.forEach(p => {
      while (h.length > 1 && silang(h[h.length - 2], h[h.length - 1], p) <= 1e-9) h.pop();
      h.push(p);
    });
    h.pop();
    return h;
  };
  return separuh(titik).concat(separuh(titik.slice().reverse()));
}
// Lintasan rantai: sabuk ketat yang diturunkan di bentang atas (kendur) tapi tidak menembus penopang
function lintasanRantai(lingkaran, kendur, penopang) {
  const sabuk = sabukKetat(lingkaran);
  const halus = [];
  const zAtas = Math.max(...sabuk.map(p => p[1]));
  sabuk.forEach((p, i) => {
    const q = sabuk[(i + 1) % sabuk.length];
    const panjang = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n = Math.max(1, Math.round(panjang / .05));
    const atas = panjang > .5 && (p[1] + q[1]) / 2 > zAtas * .55;
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const y = p[0] + (q[0] - p[0]) * t;
      let z = p[1] + (q[1] - p[1]) * t;
      if (atas) {
        let lantai = -9;
        penopang.forEach(([yc, zc, r]) => {
          if (Math.abs(y - yc) < r) lantai = Math.max(lantai, zc + Math.sqrt(r * r - (y - yc) ** 2));
        });
        z = Math.max(z - kendur * 4 * t * (1 - t), Math.min(z, lantai));
      }
      halus.push([y, z]);
    }
  });
  return halus;
}

// titik + sudut berjarak sama sepanjang lintasan tertutup
function bagiLintasan(lintasan, langkah) {
  const jarak = [0];
  const N = lintasan.length;
  for (let i = 0; i < N; i++) jarak.push(jarak[i] + Math.hypot(lintasan[(i + 1) % N][0] - lintasan[i][0], lintasan[(i + 1) % N][1] - lintasan[i][1]));
  const total = jarak[N];
  const n = Math.round(total / langkah);
  const di = s => {
    s = ((s % total) + total) % total;
    let i = 0;
    while (jarak[i + 1] < s) i++;
    const t = (s - jarak[i]) / (jarak[i + 1] - jarak[i] || 1);
    const a = lintasan[i], b = lintasan[(i + 1) % N];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  return Array.from({ length: n }, (_, k) => {
    const s = (k * total) / n;
    const a = di(s - langkah * .45), b = di(s + langkah * .45);
    const [y, z] = di(s);
    const ny = b[1] - a[1], nz = -(b[0] - a[0]);                             // normal keluar (lintasan berlawanan jarum jam)
    return { y, z, sudut: (Math.atan2(ny, -nz) * 180) / Math.PI };
  });
}

// Sepatu rantai (bentuk lokal: panjang di y, sisi tanah di -z, tebal ±t/2). Pola: blok karet, gerigi baja, ganda, pelat PD1.
function sepatu(pola, w, p, t) {
  const h = t / 2, a = p * .46;
  if (pola === 'karet') return [
    [`${prismaX([[-a, -h * .2], [-a * .85, -h], [a * .85, -h], [a, -h * .2], [a, h * .6], [-a, h * .6]], -w * .43, w * .43)} | add(${kotak(w * .86, p * .2, t * .5, 0, 0, -h * 1.15)})`, 'karet'],
    [`${kotak(w * .09, p * .98, t * .8, -w * .46, 0, 0)} | add(${kotak(w * .09, p * .98, t * .8, w * .46, 0, 0)}) | add(${kotak(w * .9, p * .22, t * .3, 0, 0, h * .55)})`, 'baja'],
    [`${prismaX([[-p * .22, h * .3], [p * .22, h * .3], [p * .1, h + .075], [-p * .1, h + .075]], -.02, .02)}`, 'baja']];
  if (pola === 'gerigi') return [
    [`${prismaX([[-a, h * .3], [-a, -h * .3], [-a * .75, -h * .4], [-a * .7, -h * 1.3], [-a * .45, -h * 1.3], [-a * .4, -h * .4], [a * .4, -h * .4], [a * .45, -h * 1.3], [a * .7, -h * 1.3], [a * .75, -h * .4], [a, -h * .3], [a, h * .3]], -w / 2, w / 2)}`, 'baja'],
    [`${kotak(w * .05, p * .7, t * .45, -w * .25, 0, -h * .8)} | add(${kotak(w * .05, p * .7, t * .45, w * .25, 0, -h * .8)})`, 'baja'],
    [`${prismaX([[-p * .3, 0], [p * .3, 0], [p * .1, h + .11], [-p * .1, h + .11]], -.028, .028)}`, 'baja']];
  if (pola === 'ganda') return [
    [`${prismaX([[-a, h * .4], [-a, -h * .2], [-a * .5, -h * .3], [-a * .4, -h * 1.4], [-a * .1, -h * 1.4], [0, -h * .3], [a * .6, -h * .3], [a, -h * .2], [a, h * .4]], -w / 2, w / 2)} | cut(${kotak(w * .13, p * .3, t * 3, -w * .24, p * .2, 0)}) | cut(${kotak(w * .13, p * .3, t * 3, w * .24, p * .2, 0)})`, 'baja'],
    [`${kotak(w * .04, p * .5, t * .7, -w * .38, 0, -h * .7)} | add(${kotak(w * .04, p * .5, t * .7, w * .38, 0, -h * .7)})`, 'baja'],
    [`${prismaX([[-p * .26, 0], [p * .26, 0], [p * .1, h + Math.min(.09, p * .55)], [-p * .1, h + Math.min(.09, p * .55)]], -.025, .025)} | move(${f(-w * .13)},0,0) | add(${prismaX([[-p * .26, 0], [p * .26, 0], [p * .1, h + Math.min(.09, p * .55)], [-p * .1, h + Math.min(.09, p * .55)]], -.025, .025)} | move(${f(w * .13)},0,0))`, 'baja']];
  return [                                                                    // 'pelat': sepatu lebar polos berbibir (Perang Dunia I)
    [`${prismaX([[-a, h * .3], [-a, -h * .5], [-a * .6, -h * 1.3], [-a * .4, -h * 1.3], [-a * .25, -h * .3], [a, -h * .3], [a, h * .3]], -w / 2, w / 2)}`, 'baja'],
    [`${kotak(w * .06, p * .8, t * 1.1, -w * .2, 0, h * .9)} | add(${kotak(w * .06, p * .8, t * 1.1, w * .2, 0, h * .9)})`, 'baja']];
}

function rantai(K, nama, { x, w, pitch, t = .05, pola, lingkaran, kendur = 0, penopang = [], baja = BESI, karet = KARET, buang = null }) {
  let s = bagiLintasan(lintasanRantai(lingkaran, kendur, penopang), pitch);
  if (buang) s = s.filter(q => !buang(q));
  sepatu(pola, w, pitch, t).forEach(([bentuk, bahan], i) =>
    K.ulang(`${nama}_${i}`, bentuk, s.map(q => [x, q.y, q.z]), bahan === 'karet' ? karet : baja, s.map(q => [q.sudut, 0, 0])));
}

// Roda jalan tank: ban karet + piringan cekung + naf + lubang/jari + baut. id → r_<id>_*
function rodaTank(K, id, s, x, y, z, R, W, { cat, gaya = 'cekung', ban = .16, baut = 8, karet = KARET, part = true }) {
  const n = part ? `r_${id}` : id;
  const h = W / 2, ri = R * (1 - ban);
  if (ban > 0) K.add(`${n}_ban`, bubutX([[ri, -h], [R * .97, -h], [R, -h * .75], [R, h * .75], [R * .97, h], [ri, h], [ri, -h]], s, x, y, z, 32), karet);
  if (gaya === 'cekung') {
    K.add(`${n}_piring`, bubutX([[0, -h * .8], [ri, -h * .8], [ri, h * .86], [ri * .9, h * .86], [ri * .82, h * .3], [ri * .45, h * .42], [ri * .4, h * .9], [ri * .3, h * 1.15], [0, h * 1.15]], s, x, y, z, 28), cat);
    if (baut) K.ulang(`${n}_baut`, silinder(R * .035, W * .12, 0, 0, 0, 'x', 6), lingkar(baut, ri * .86, (a, b) => [x + s * h * .9, y + a, z + b]), BESI);
  }
  if (gaya === 'lubang') {                                                    // piringan berlubang bundar + rusuk
    const lubang = lingkar(6, ri * .66, (a, b) => `cut(${silinder(ri * .15, W * 3, 0, a, b, 'x', 12)})`, .3).join(' | ');
    K.add(`${n}_piring`, `${bubut([[0, -h * .8], [ri, -h * .8], [ri, h * .86], [ri * .9, h * .86], [ri * .86, h * .2], [ri * .46, h * .34], [ri * .4, h * .95], [0, h * 1.2]], 28)} | rot(0,${s * 90},0) | ${lubang} | move${P(x, y, z)}`, cat);
    K.add(`${n}_isi`, silinder(ri * .8, W * .2, x - s * h * .4, y, z, 'x', 20), HITAM);
    if (baut) K.ulang(`${n}_baut`, silinder(R * .03, W * .12, 0, 0, 0, 'x', 6), lingkar(baut, ri * .3, (a, b) => [x + s * h * 1.1, y + a, z + b]), BESI);
  }
  if (gaya === 'jari') {                                                      // roda cor berjari-jari
    K.add(`${n}_pelek`, bubutX([[ri * .8, -h * .8], [ri, -h * .8], [ri, h * .85], [ri * .84, h * .85], [ri * .8, h * .5], [ri * .8, -h * .8]], s, x, y, z, 28), cat);
    K.add(`${n}_naf`, bubutX([[0, -h * .9], [ri * .4, -h * .9], [ri * .42, h * .7], [ri * .28, h * 1.2], [0, h * 1.2]], s, x, y, z, 20), cat);
    K.ulang(`${n}_jari`, `box${P(W * .45, ri * .17, ri * .5)}`, lingkar(6, ri * .62, (a, b) => [x, y + a, z + b]), cat, lingkar(6, 1, (a, b, t) => [(t * 180) / Math.PI - 90, 0, 0]));
    K.add(`${n}_isi`, silinder(ri * .82, W * .12, x - s * h * .75, y, z, 'x', 20), HITAM);
  }
}

// Roda gigi penggerak: dua cincin bergigi mengapit rantai + piringan tengah + baut
function rodaGigi(K, id, s, x, y, z, R, W, { cat, gigi = 13, baja = BESI, part = true }) {
  const n = part ? `r_${id}` : id;
  const garis = [];
  for (let k = 0; k < gigi; k++) [[0, R * .9], [.28, R * .9], [.42, R * 1.1], [.7, R * 1.1], [.85, R * .9]].forEach(([u, r]) => {
    const a = ((k + u) * 2 * Math.PI) / gigi;
    garis.push([r * Math.cos(a), r * Math.sin(a)]);
  });
  K.ulang(`${n}_gigi`, `extrude2d(${pts2(garis)}, z0=-0.018, z1=0.018) | rot(0,90,0)`, [[x - W * .36, y, z], [x + W * .36, y, z]], baja);
  K.add(`${n}_drum`, silinder(R * .72, W * .95, x, y, z, 'x', 24), cat);
  K.add(`${n}_tutup`, bubutX([[0, 0], [R * .62, 0], [R * .56, W * .1], [R * .3, W * .12], [R * .22, W * .22], [0, W * .22]], s, x + s * W * .46, y, z, 22), cat);
  K.ulang(`${n}_baut`, silinder(R * .05, .03, 0, 0, 0, 'x', 6), lingkar(9, R * .8, (a, b) => [x + s * (W * .36 + .022), y + a, z + b]), baja);
}

// Roda ban kendaraan beroda: ban berkembang + pelek baja + naf + mur. ganda = roda kembar belakang
function rodaBan(K, id, s, x, y, R, W, { cat, tanpaBan = false, part = true, z = R, mur = 6, kembang = 20 }) {
  const n = part ? `r_${id}` : id;
  const h = W / 2, rp = R * .57;
  if (!tanpaBan) {
    K.add(`${n}_ban`, bubutX([[rp, -h * .8], [R * .8, -h], [R * .93, -h * .92], [R * .97, -h * .6], [R * .97, h * .6], [R * .93, h * .92], [R * .8, h], [rp, h * .8], [rp, -h * .8]], s, x, y, z, 30), KARET);
    const a = lingkar(kembang, R * .965, (u, v, t) => [u, v, (t * 180) / Math.PI - 90]);
    K.ulang(`${n}_kembang`, `box${P(W * .42, R * .13, R * .07)} | rot(0,0,18)`, a.map(([u, v]) => [x - W * .25, y + u, z + v]).concat(a.map(([u, v]) => [x + W * .25, y + u, z + v])), KARET, a.concat(a).map(q => [q[2], 0, 0]));
  }
  K.add(`${n}_pelek`, bubutX([[0, -h * .3], [rp * .8, -h * .3], [rp * .86, -h * .9], [rp * 1.06, -h * .9], [rp * 1.06, h * .86], [rp * .92, h * .86], [rp * .84, h * .15], [rp * .5, h * .3], [rp * .42, h * .75], [rp * .2, h * .95], [0, h * .95]], s, x, y, z, 26), cat);
  K.ulang(`${n}_mur`, silinder(R * .03, W * .14, 0, 0, 0, 'x', 6), lingkar(mur, rp * .62, (a, b) => [x + s * h * .3, y + a, z + b]), BESI);
}

// Laras bubut mengarah ke depan dari (x, y, z): ruas = [[jari, jarak], …]; ujungnya berlubang
function laras(K, nama, ruas, x, y, z, bahan, kaliber = .04) {
  const [r, p] = ruas[ruas.length - 1];
  K.add(nama, bubutY([[0, ruas[0][1]], ...ruas, [Math.min(kaliber, r * .8), p], [Math.min(kaliber, r * .8), p - .22], [0, p - .22]], x, y, z, 22), bahan);
}

// Senapan mesin berat generik di tiang: kotak mekanisme + laras berselubung + pegangan + peti peluru (menghadap -y)
function senapanMesin(K, n, x, y, z, { k = 1, tiang = .3, dongak = -4 } = {}) {
  const T = (bentuk) => `${bentuk} | rot(${f(dongak)},0,0) | scale(${k},${k},${k}) | move${P(x, y, z)}`;
  K.add(`${n}_kotak`, T(`${kotak(.09, .52, .13, 0, .08, 0, .012)} | add(${kotak(.07, .2, .03, 0, .02, .07)})`), SENJATA);
  K.add(`${n}_laras`, T(`${bubut([[0, 0], [.034, 0], [.034, .3], [.02, .32], [.018, .86], [.028, .87], [.028, .95], [.01, .95], [.01, .85], [0, .85]], 14)} | rot(90,0,0) | move(0,-0.17,0.01)`), SENJATA);
  K.add(`${n}_gagang`, T(`${pipa([[-.05, .34, .05], [-.05, .43, .05], [-.05, .45, -.06]], .013)} | add(${pipa([[.05, .34, .05], [.05, .43, .05], [.05, .45, -.06]], .013)})`), GAGANG);
  K.add(`${n}_peti`, T(kotak(.13, .26, .17, .13, .02, -.03, .012)), CAT('#5f6440'));
  K.add(`${n}_sabuk`, T(kotak(.09, .09, .03, .06, .02, .065, 0, [0, 25, 0])), M('brass', hex('#a8864a'), .4, .8));
  if (tiang) K.add(`${n}_tiang`, `${silinder(.028, tiang, x, y, z - tiang / 2 - .04 * k, 'z', 12)} | add(${kotak(.1, .14, .06, x, y, z - .07 * k)})`, SENJATA);
}

// perlengkapan kecil
const pegangan = (K, n, a, b, luar, r = .012, bahan = BESI) => K.add(n, pipa([a, a.map((v, i) => v + luar[i]), b.map((v, i) => v + luar[i]), b], r), bahan);
function jeriken(K, n, x, y, z, cat, rz = 0) {
  K.add(n, `${kotak(.17, .34, .44, 0, 0, 0, .03)} | rot(0,0,${rz}) | move${P(x, y, z)}`, cat);
  K.add(`${n}_atas`, `${pipa([[0, -.1, .2], [0, -.1, .27], [0, .08, .27], [0, .08, .2]], .012)} | add(${silinder(.035, .06, 0, .13, .24, 'z', 10)}) | rot(0,0,${rz}) | move${P(x, y, z)}`, cat);
  K.add(`${n}_rusuk`, `${kotak(.176, .22, .018, 0, 0, .09)} | add(${kotak(.176, .22, .018, 0, 0, -.02)}) | add(${kotak(.176, .22, .018, 0, 0, -.13)}) | rot(0,0,${rz}) | move${P(x, y, z)}`, cat);
}
// gulungan terpal melintang di x dengan dua sabuk
function gulungan(K, n, x, y, z, panjang, r, bahan = KANVAS, sumbu = 'x') {
  const putar = sumbu === 'x' ? 'rot(0,90,0)' : 'rot(90,0,0)';
  const L = panjang / 2;
  K.add(n, `${bubut([[0, -L], [r * .75, -L], [r * .96, -L * .94], [r, -L * .5], [r * .95, 0], [r * 1.02, L * .5], [r * .94, L * .94], [r * .72, L], [0, L]], 16)} | ${putar} | move${P(x, y, z)}`, bahan);
  K.ulang(`${n}_sabuk`, `cyl(${f(r * 1.07)},0.04,segs=16,axis=${sumbu})`, [-.55, .55].map(k => (sumbu === 'x' ? [x + k * L, y, z] : [x, y + k * L, z])), KULIT);
}
// sekop + kapak + linggis di sisi (bidang x tetap), memanjang di y
function alatSamping(K, n, s, x, y, z) {
  K.add(`${n}_gagang`, `${silinder(.018, .95, x, y, z, 'y', 8)} | add(${silinder(.018, .8, x, y + .1, z - .13, 'y', 8)})`, GAGANG);
  K.add(`${n}_mata`, `${kotak(.025, .28, .2, x, y - .58, z, .01)} | add(${prismaX([[y - .38, z - .24], [y - .2, z - .21], [y - .2, z - .05], [y - .38, z - .02]], x - .014, x + .014)})`, BESI);
  K.add(`${n}_klem`, `${kotak(.05, .04, .22, x, y - .15, z - .065)} | add(${kotak(.05, .04, .22, x, y + .35, z - .065)})`, HITAM);
}
// kabel derek baja dengan mata di dua ujung
function kabelDerek(K, n, titik, r = .022) {
  K.add(n, pipa(titik, r), BAJA_TUA);
  const a = titik[0], b = titik[titik.length - 1];
  K.ulang(`${n}_mata`, `torus(0.055,0.02,segs=14,rings=6)`, [a, b], BESI);
}
// lampu depan bundar + pelindung batang
// kacaLampu: ganti untuk lampu pecah/gosong
function lampuDepan(K, n, x, y, z, r, cat, jaga = true, kaki = 0, kacaLampu = LAMPU) {
  if (kaki) K.add(`${n}_kaki`, silinder(r * .28, kaki, x, y + r * .3, z - r * .7 - kaki / 2, 'z', 10), cat);
  K.add(`${n}_rumah`, bubutY([[0, -r * 1.3], [r * .6, -r * 1.1], [r, -r * .3], [r * 1.08, 0], [r * 1.08, r * .25], [r * .92, r * .25], [r * .9, 0], [0, 0]], x, y, z, 18), cat);
  K.add(`${n}_kaca`, silinder(r * .9, r * .2, x, y - r * .08, z, 'y', 18), kacaLampu);
  if (jaga) K.add(`${n}_jaga`, `${pipa([[x - r * 1.5, y + r, z - r], [x - r * 1.5, y - r, z + r * .2], [x - r * 1.2, y - r * .8, z + r * 1.7], [x + r * 1.2, y - r * .8, z + r * 1.7], [x + r * 1.5, y - r, z + r * .2], [x + r * 1.5, y + r, z - r]], r * .13)}`, cat);
}
// kait derek U (bidang tegak, menonjol ke arah dy)
const kait = (K, n, x, y, z, dy) => K.add(n, `${pipa([[x - .05, y, z], [x - .05, y + dy * .11, z], [x + .05, y + dy * .11, z], [x + .05, y, z]], .02)} | add(${kotak(.16, .04, .1, x, y, z)})`, BESI);
function antena(K, n, x, y, z, t = 1.8) {
  K.add(`${n}_dudukan`, `${silinder(.045, .08, x, y, z + .03, 'z', 12)} | add(${silinder(.028, .16, x, y, z + .12, 'z', 10)})`, HITAM);
  K.add(`${n}_batang`, bubut([[0, 0], [.013, 0], [.007, t], [0, t]], 6) + ` | move${P(x, y, z + .18)}`, SENJATA);
}
// kubah komandan: silinder + balok kaca keliling + palka berengsel
function kupola(K, n, x, y, z, r, t, cat, { kaca = 6, buka = 0 } = {}) {
  K.add(`${n}_badan`, `${bubut([[0, 0], [r * 1.08, 0], [r * 1.04, t * .7], [r * .92, t], [0, t]], 26)} | move${P(x, y, z)}`, cat);
  K.ulang(`${n}_kaca`, `box${P(r * .42, .05, t * .34)}`, lingkar(kaca, r * 1.045, (a, b) => [x + a, y + b, z + t * .45]), KACA, lingkar(kaca, 1, (a, b, w) => [0, 0, (w * 180) / Math.PI + 90]));
  if (buka) K.add(`${n}_palka`, `cyl(${f(r * .8)},0.045,segs=24) | move(0,${f(r * .8)},0.02) | rot(${buka},0,0) | move${P(x, y + -r * .8, z + t)}`, cat);
  else K.add(`${n}_palka`, `cyl(${f(r * .82)},0.045,segs=24) | add(${kotak(.12, .16, .05, 0, r * .82, 0)}) | move${P(x, y, z + t + .02)}`, cat);
  if (!buka) pegangan(K, `${n}_gagang`, [x - .08, y - r * .3, z + t + .03], [x + .08, y - r * .3, z + t + .03], [0, 0, .05], .01);
}

/* =====================================================================================================
   3. ASET
   ===================================================================================================== */
export const PERANG_POROS = {};
export const PERANG_ANAK = {};
const ASET = {};

/* ---------- 1. TANK SEDANG 1944 (gaya Amerika) ----------
   P badan 5,95 (dengan laras 7,3) × L 2,66 × T 2,95 m. Rantai lebar 0,42 m, roda jalan Ø 0,51 m, 3 bogi berpegas per sisi (2 roda),
   roda gigi depan, roda pemalas belakang. Ciri: menara cor membulat berekor, lambung depan miring 47°, rumah gigi depan membulat. */
PERANG_POROS['tank-sedang-44'] = { menara: [0, 2.0, .3], laras: [0, 2.36, 1.16] };
PERANG_ANAK['tank-sedang-44'] = { laras: 'menara' };
ASET['tank-sedang-44'] = () => {
  const K = new Rakit();
  const OL = CAT('#787552');
  const OL2 = CAT('#6b6847');
  lambungSedang(K, OL, OL2);
  menaraSedang(K, OL, OL2);
  return K.baris;
};

// lambung + kaki tank sedang; o.rongsok → versi terbakar untuk tank-bangkai
function lambungSedang(K, OL, OL2, o = {}) {
  const TX = 1.12, LEBAR = 1.33;
  // lambung bawah di antara rantai + rumah gigi depan membulat
  K.add('lambung_bawah', prismaX([[-2.45, .5], [2.3, .46], [2.72, .72], [2.72, 1.12], [-2.45, 1.12]], -.87, .87), OL2);
  const hidung = cr([[-2.3, .46], [-2.62, .5], [-2.84, .66], [-2.9, .86], [-2.82, 1.04], [-2.62, 1.16], [-2.3, 1.2]], 4);
  K.add('rumah_gigi', prismaX(hidung, -.86, .86), OL);
  K.ulang('rumah_gigi_rusuk', prismaX(cr([[-2.3, .44], [-2.64, .47], [-2.87, .64], [-2.93, .86], [-2.85, 1.06], [-2.62, 1.19], [-2.3, 1.22]], 3), -.025, .025), [[-.3, 0, 0], [.3, 0, 0]], OL2);
  K.ulang('rumah_gigi_baut', silinder(.022, .04, 0, 0, 0, 'y', 6), deret(-.8, .8, 11).map(x => [x, -2.66, 1.17]), BESI);
  // lambung atas: kotak samping (sponson), depan miring 47°, belakang menurun
  const samping = [[-2.6, 1.13], [-1.78, 1.97], [1.35, 1.97], [2.72, 1.84], [2.84, 1.06], [2.4, 1.06], [-2.5, 1.06]];
  if (!o.rongsok) K.add('lambung_atas', `${prismaX(samping, -LEBAR, LEBAR)} | bevel(sharp,0.022)`, OL);
  // spatbor depan melengkung + belakang
  DUA.forEach(([s]) => {
    const lk = cr([[-2.98, .92], [-2.93, 1.06], [-2.74, 1.15], [-2.45, 1.16]], 4);
    if (!(o.rongsok && s > 0)) K.add('spatbor', prismaX(pita(lk, .025), s > 0 ? .9 : -1.33, s > 0 ? 1.33 : -.9), OL);
    K.add('spatbor_belakang', kotak(.43, .3, .025, s * TX, 2.92, 1.12, 0, [-14, 0, 0]), OL);
  });
  // rantai
  const roda = [-1.72, -.98, -.27, .47, 1.18, 1.92];
  const RJ = .255, ZJ = RJ + .07;
  const atas = [[-1.35, .87, .1], [.1, .87, .1], [1.55, .87, .1]];
  DUA.forEach(([s, sd]) => {
    const kosong = o.rongsok && s > 0;
    if (!kosong) rantai(K, `rantai${sd}`, { x: s * TX, w: .42, pitch: .15, pola: o.rongsok ? 'gerigi' : 'karet', kendur: .05, baja: o.baja || BESI, karet: o.karet || KARET,
      lingkaran: [[-2.36, .74, .35], [2.42, .66, .3], ...roda.map(y => [y, ZJ, RJ + .03])], penopang: atas.map(([y, z, r]) => [y, z, r + .03]) });
    const buang = o.rongsok ? (s > 0 ? [1, 4] : []) : [];
    roda.forEach((y, i) => { if (!buang.includes(i)) rodaTank(K, `w${i + 1}${sd}`, s, s * TX, y, o.rongsok && s > 0 ? RJ : ZJ, RJ, .22, { cat: OL, gaya: 'jari', ban: o.rongsok ? .04 : .2, karet: o.karet || KARET, part: !o.rongsok }); });
    rodaGigi(K, `w0${sd}`, s, s * TX, -2.36, .74, .31, .34, { cat: OL, baja: o.baja || BESI, part: !o.rongsok });
    rodaTank(K, `w7${sd}`, s, s * TX, 2.42, .66, .27, .2, { cat: OL, gaya: 'lubang', ban: .06, karet: BESI, part: !o.rongsok });
    // bogi berpegas: braket cor, dua per kerucut, lengan ke roda, rol atas
    [-1.35, .1, 1.55].forEach((yb, i) => {
      const xb = s * .99;
      K.add(`bogi${i}${sd}`, `${prismaX([[yb - .15, .4], [yb + .15, .4], [yb + .22, .56], [yb + .17, .8], [yb + .1, .92], [yb - .1, .92], [yb - .17, .8], [yb - .22, .56]], xb - .1, xb + .1)} | bevel(sharp,0.015)`, OL2);
      K.ulang(`per${i}${sd}`, bubut([[0, 0], [.085, 0], [.085, .035], [.07, .05], [.075, .085], [.06, .1], [.065, .135], [.05, .15], [.05, .2], [0, .2]], 14), [[xb + s * .1, yb - .08, .5], [xb + s * .1, yb + .08, .5]], BESI);
      K.add(`lengan${i}${sd}`, prismaX([[yb - .42, ZJ - .06], [yb - .33, ZJ - .06], [yb - .05, .38], [yb + .05, .38], [yb + .33, ZJ - .06], [yb + .42, ZJ - .06], [yb + .4, ZJ + .05], [yb + .08, .47], [yb - .08, .47], [yb - .4, ZJ + .05]], xb + s * .235 - .02, xb + s * .235 + .02), OL2);
      K.add(`rol${i}${sd}`, silinder(.1, .24, s * TX, yb, .87, 'x', 16), BESI);
      K.add(`rol_dudukan${i}${sd}`, kotak(.08, .1, .12, xb, yb, .88), OL2);
    });
  });
  // depan: 2 palka awak bersayap periskop, senapan bola, lampu berpelindung, kait
  DUA.forEach(([s, sd]) => {
    if (o.rongsok && s < 0) K.add('palka_awak_terbuka', kotak(.52, .05, .5, -.52, -1.2, 2.2, .015, [16, 0, 0]), OL);
    else {
      K.add(`palka_awak${sd}`, `${prismaZ(rrect(.29, .26, .1, .1, 4), 0, .05)} | move${P(s * .52, -1.45, 1.965)}`, OL2);
      K.add(`palka_periskop${sd}`, `${kotak(.17, .14, .1, s * .52, -1.45, 2.05, .015)} | add(${kotak(.21, .05, .02, s * .52, -1.45, 2.11)})`, OL2);
      K.add(`palka_kaca${sd}`, kotak(.12, .02, .05, s * .52, -1.525, 2.06), KACA);
    }
    K.add(`palka_engsel${sd}`, silinder(.02, .4, s * .52, -1.17, 1.99, 'x', 8), BESI);
    lampuDepan(K, `lampu${sd}`, s * .92, -2.38, 1.5, .085, OL, !o.rongsok, 0, o.rongsok ? o.karet : LAMPU);
    kait(K, `kait_depan${sd}`, s * .62, -2.88, .78, -1);
    kait(K, `kait_belakang${sd}`, s * .62, 2.74, .74, 1);
  });
  K.add('bola_mg', `${bola(.15, .15, .15, -.55, -2.17, 1.56)} | add(${bubutY([[0, 0], [.2, 0], [.18, .05], [.12, .07], [0, .07]], 0, 0, 0, 18)} | rot(-43,0,0) | move(-0.55,-2.12,1.6))`, OL2);
  K.add('bola_mg_laras', bubutY([[0, 0], [.03, 0], [.03, .22], [.016, .24], [.016, .46], [0, .46]], -.55, -2.25, 1.57, 10), SENJATA);
  // geladak mesin: kisi, tutup tangki, pipa buang, pintu belakang
  if (!o.rongsok) {
    K.add('kisi_bingkai', `${kotak(1.5, .95, .03, 0, 1.78, 1.945, .01, [-5.4, 0, 0])}`, OL2);
    K.ulang('kisi_bilah', kotak(.68, .035, .045, 0, 0, 0, 0, [30, 0, 0]), deret(1.38, 2.16, 11).flatMap(y => [[-.36, y, 1.985 - (y - 1.35) * .095], [.36, y, 1.985 - (y - 1.35) * .095]]), HITAM);
    K.ulang('tutup_tangki', bubut([[0, 0], [.11, 0], [.11, .035], [.05, .05], [0, .05]], 16), [[-1.05, 1.5, 1.95], [1.05, 1.5, 1.95], [-1.05, .9, 1.965]], OL2);
  }
  K.ulang('pintu_mesin', `${kotak(.5, .035, .5, 0, 0, 0, .012)} | add(${silinder(.018, .3, -.22, .03, 0, 'z', 8)})`, [[-.27, 2.73, .92], [.27, 2.73, .92]], OL);
  K.ulang('knalpot', `${bubutY([[.045, 0], [.06, 0], [.06, .34], [.045, .34], [.045, 0]], 0, 0, 0, 14)}`, [[-.42, 3.02, 1.24], [.42, 3.02, 1.24]], BAJA_TUA);
  K.add('knalpot_sirip', kotak(1.3, .3, .03, 0, 2.92, 1.38, 0, [-20, 0, 0]), OL2);
  K.ulang('lampu_belakang', silinder(.045, .05, 0, 0, 0, 'y', 12), [[-1.1, 2.86, 1.62], [1.1, 2.86, 1.62]], o.rongsok ? o.karet : LAMPU_MERAH);
  if (o.rongsok) return;
  // perlengkapan: alat, kabel, sepatu cadangan di pelat depan, gulungan & jeriken di belakang
  alatSamping(K, 'alat', 1, 1.36, .2, 1.72);
  kabelDerek(K, 'kabel', [[-1.36, -1.3, 1.72], [-1.37, -.7, 1.55], [-1.37, .1, 1.49], [-1.37, .9, 1.52], [-1.36, 1.6, 1.64], [-1.36, 2.1, 1.68]]);
  K.ulang('sepatu_cadangan', kotak(.4, .13, .05, 0, 0, 0, .012), deret(-.3, .3, 4).map(u => [.36, -2.2 + u * .68, 1.58 + u * .7]), BESI, deret(0, 1, 4).map(() => [45.7, 0, 0]));
  // sambungan las + rel samping dengan ransel & kotak bekal (supaya sisi lambung tidak polos)
  DUA.forEach(([s]) => {
    K.add('las_samping', `${kotak(.016, .03, .8, s * 1.333, -.55, 1.5)} | add(${kotak(.016, .03, .78, s * 1.333, 1.38, 1.47)})`, OL2);
    K.add('rel_samping', pipa([[s * 1.33, 1.5, 1.72], [s * 1.38, 1.5, 1.74], [s * 1.38, 2.55, 1.68], [s * 1.33, 2.55, 1.66]], .012), BESI);
    K.ulang('kait_samping', kotak(.05, .09, .04), [-1.2, -.7, -.2].map(y => [s * 1.345, y, 1.88]), OL2);
  });
  K.ulang('ransel_samping', kotak(.17, .34, .32, 0, 0, 0, .05), [[1.43, 1.75, 1.55], [1.43, 2.2, 1.52], [-1.43, 2.35, 1.5]], KANVAS_TUA);
  K.ulang('ransel_tutup', kotak(.18, .3, .1, 0, 0, 0, .03), [[1.44, 1.75, 1.67], [1.44, 2.2, 1.64], [-1.44, 2.35, 1.62]], KANVAS);
  gulungan(K, 'terpal', 0, 2.62, 2.02, 1.7, .14);
  jeriken(K, 'jeriken_a', -.95, 2.35, 2.1, OL2);
  jeriken(K, 'jeriken_b', -.75, 2.35, 2.1, OL);
}

function menaraSedang(K, OL, OL2, o = {}) {
  const ZT = 1.97, YT = -.3;
  // cincin + cangkang cor: denah telur bertingkat, ekor menggantung di belakang
  K.add('r_menara_cincin', silinder(.92, .08, 0, YT, ZT + .02, 'z', 36), OL2);
  K.add('r_menara_cangkang', loftTelur([[ZT + .05, .9, .92, .95, 2.4], [ZT + .16, 1.02, 1.0, 1.42, 2.5], [ZT + .33, 1.06, 1.04, 1.66, 2.5], [ZT + .5, 1.01, .95, 1.64, 2.5],
    [ZT + .64, .87, .76, 1.5, 2.5], [ZT + .72, .68, .54, 1.28, 2.4], [ZT + .75, .45, .32, 1.0, 2.3]], YT), OL);
  // perisai laras (mantel) lebar membulat + kerah; bidik samping
  K.add('r_laras_mantel', `${prismaZ(cr([[-.62, .12], [-.6, -.06], [-.42, -.17], [0, -.21], [.42, -.17], [.6, -.06], [.62, .12]], 4), -.24, .27)} | bevel(sharp,0.05,segs=2) | move${P(0, YT - .92, ZT + .38)}`, OL);
  K.add('r_laras_kerah', bubutY([[0, 0], [.22, 0], [.2, .1], [.14, .24], [.12, .3], [0, .3]], 0, YT - 1.08, ZT + .39), OL2);
  laras(K, 'r_laras_tabung', [[.105, 0], [.1, .9], [.078, 1.0], [.066, 2.9], [.066, 2.96], [.115, 2.98], [.115, 3.12], [.075, 3.14], [.075, 3.2], [.115, 3.22], [.115, 3.36]], 0, YT - 1.2, ZT + .39, OL, .042);
  K.add('r_laras_mg', bubutY([[0, 0], [.03, 0], [.022, .3], [0, .3]], -.3, YT - 1.06, ZT + .42, 10), SENJATA);
  K.add('r_laras_bidik', silinder(.035, .05, .33, YT - 1.12, ZT + .46, 'y', 12), KACA);
  if (o.rongsok) return;
  // atap: kubah komandan, palka pengisi, periskop, kipas, gelang angkat
  kupola(K, 'r_menara_kupola', .45, YT + .42, ZT + .7, .33, .2, OL2);
  K.add('r_menara_palka', `${prismaZ(rrect(.27, .23, .1, .1, 4), 0, .05)} | move${P(-.42, YT + .45, ZT + .735)}`, OL2);
  pegangan(K, 'r_menara_palka_gagang', [-.5, YT + .36, ZT + .78], [-.34, YT + .36, ZT + .78], [0, 0, .045], .01);
  K.add('r_menara_periskop', `${kotak(.16, .14, .1, -.38, YT + .02, ZT + .77, .012)} | add(${kotak(.16, .14, .1, .32, YT - .08, ZT + .76, .012)})`, OL2);
  K.add('r_menara_kipas', `${bubut([[0, 0], [.17, 0], [.17, .05], [.1, .09], [0, .1]], 20)} | move${P(0, YT + 1.02, ZT + .72)}`, OL2);
  K.ulang('r_menara_gelang', 'torus(0.05,0.016,segs=14,rings=6) | rot(90,0,0)', [[-.72, YT - .45, ZT + .62], [.72, YT - .45, ZT + .62], [-.62, YT + 1.25, ZT + .7], [.62, YT + 1.25, ZT + .7]], BESI);
  // pegangan samping, gulungan & ransel di ekor menara, antena, senapan mesin atap
  DUA.forEach(([s]) => pegangan(K, 'r_menara_pegangan', [s * 1.03, YT + .5, ZT + .34], [s * 1.02, YT + 1.0, ZT + .34], [s * .06, 0, 0]));
  gulungan(K, 'r_menara_terpal', 0, YT + 1.8, ZT + .42, 1.25, .13, KANVAS);
  K.add('r_menara_rak', `${pipa([[-.6, YT + 1.55, ZT + .28], [-.6, YT + 1.95, ZT + .28], [.6, YT + 1.95, ZT + .28], [.6, YT + 1.55, ZT + .28]], .015)}`, BESI);
  K.ulang('r_menara_ransel', kotak(.3, .16, .26, 0, 0, 0, .04), [[-1.12, YT + 1.02, ZT + .3], [1.12, YT + 1.02, ZT + .3]], KANVAS_TUA, [[0, 0, 82], [0, 0, 98]]);
  antena(K, 'r_menara_antena', -.55, YT + 1.32, ZT + .68, 1.9);
  senapanMesin(K, 'r_menara_mg', -.02, YT + .62, ZT + 1.14, { tiang: .34, k: 1.05 });
}

/* ---------- 2. TANK PELAT MIRING 1943 (gaya Soviet) ----------
   P badan 5,95 (dengan laras 6,75) × L 3,0 × T 2,6 m. Rantai lebar 0,5 m, 5 roda besar Ø 0,83 m per sisi, roda pemalas depan, roda gigi belakang,
   tanpa rol atas: rantai kendur menumpang di roda. Ciri: semua pelat miring, menara segi enam, 2 palka bundar, drum bahan bakar di samping. */
PERANG_POROS['tank-miring-43'] = { menara: [0, 1.62, .45], laras: [0, 1.98, 1.35] };
PERANG_ANAK['tank-miring-43'] = { laras: 'menara' };
ASET['tank-miring-43'] = () => {
  const K = new Rakit();
  const HJ = CAT('#66744f'), HJ2 = CAT('#576444');
  const TX = 1.25, RJ = .4, ZJ = RJ + .075;
  // lambung bawah: hidung & ekor miring
  K.add('lambung_bawah', prismaX([[-2.9, 1.0], [-2.28, .42], [2.3, .42], [2.86, .95], [2.86, 1.02], [-2.9, 1.02]], -.98, .98), HJ2);
  // lambung atas: semua sisi miring
  const bawah = [[-1.5, -2.92], [1.5, -2.92], [1.5, 2.72], [-1.5, 2.72]], atas = [[-1.02, -1.78], [1.02, -1.78], [1.02, 2.18], [-1.02, 2.18]];
  K.add('lambung_atas', `${loftZ([[.99, bawah], [1.05, bawah], [1.62, atas]])} | bevel(sharp,0.018)`, HJ);
  K.add('hidung', silinder(.06, 2.96, 0, -2.9, 1.0, 'x', 14), HJ2);
  // rantai, roda, roda gigi belakang, pemalas depan
  const roda = [-1.86, -.97, .04, .95, 1.86];
  DUA.forEach(([s, sd]) => {
    rantai(K, `rantai${sd}`, { x: s * TX, w: .5, pitch: .165, t: .05, pola: 'gerigi', kendur: .2,
      lingkaran: [[-2.6, .66, .31], [2.58, .66, .33], ...roda.map(y => [y, ZJ, RJ + .035])], penopang: roda.map(y => [y, ZJ, RJ + .03]) });
    roda.forEach((y, i) => rodaTank(K, `w${i + 1}${sd}`, s, s * TX, y, ZJ, RJ, .32, { cat: HJ, gaya: i % 2 ? 'lubang' : 'jari', ban: .15, baut: 6 }));
    rodaTank(K, `w0${sd}`, s, s * TX, -2.6, .66, .27, .3, { cat: HJ, gaya: 'jari', ban: .06, karet: BESI });
    rodaGigi(K, `w6${sd}`, s, s * TX, 2.58, .66, .3, .34, { cat: HJ, gigi: 8 });
    // spatbor tipis dengan ujung membulat depan-belakang
    const g = cr([[-3.02, .84], [-2.98, 1.0], [-2.8, 1.085], [-2.5, 1.09]], 4), b = cr([[2.5, 1.09], [2.8, 1.08], [2.98, .98], [3.0, .84]], 4);
    K.add(`spatbor${sd}`, prismaX(pita(g.concat(b), .025), s > 0 ? 1.0 : -1.53, s > 0 ? 1.53 : -1.0), HJ);
    K.ulang(`lengan${sd}`, kotak(.1, .5, .12, 0, 0, 0, .02), roda.map(y => [s * 1.02, y - .18, .58]), HJ2, roda.map(() => [-22, 0, 0]));
  });
  // pelat depan: palka pengemudi (kiri pengemudi = +x), dudukan senapan bola cor, kait, lampu, pegangan
  const mir = u => [-2.92 + u * 1.14, 1.05 + u * .57];                       // titik di pelat depan, u 0..1
  const SD = 26.6;
  const [yp, zp] = mir(.62);
  K.add('palka_sopir', `${prismaZ(rrect(.34, .33, .06, .06, 3), 0, .07)} | rot(${SD},0,0) | move${P(.46, yp, zp)}`, HJ2);
  K.add('palka_sopir_periskop', `${kotak(.17, .12, .08, -.12, -.12, .1, .015)} | add(${kotak(.17, .12, .08, .12, -.12, .1, .015)}) | rot(${SD},0,0) | move${P(.46, yp, zp)}`, HJ);
  K.add('palka_sopir_engsel', `${silinder(.03, .14, -.2, .34, .05, 'x', 10)} | add(${silinder(.03, .14, .2, .34, .05, 'x', 10)}) | rot(${SD},0,0) | move${P(.46, yp, zp)}`, BESI);
  const [ym, zm] = mir(.6);
  K.add('bola_mg', `${bola(.25, .25, .16, 0, 0, .02)} | rot(${SD},0,0) | move${P(-.52, ym, zm)}`, HJ2);
  K.add('bola_mg_laras', bubutY([[0, 0], [.055, 0], [.055, .16], [.02, .18], [.02, .42], [0, .42]], -.52, ym - .1, zm + .1, 12), SENJATA);
  DUA.forEach(([s, sd]) => {
    const [yk, zk] = mir(.12);
    kait(K, `kait_depan${sd}`, s * .72, yk - .02, zk + .06, -1);
    kait(K, `kait_belakang${sd}`, s * .72, 2.7, .84, 1);
    pegangan(K, `pegangan_depan${sd}`, [s * 1.12, -2.25, 1.32], [s * 1.02, -1.85, 1.5], [s * .02, -.05, .06]);
  });
  lampuDepan(K, 'lampu', 1.12, -2.5, 1.42, .09, HJ, false);
  K.add('lampu_tiang', kotak(.04, .06, .22, 1.12, -2.44, 1.3), HJ2);
  K.ulang('sepatu_cadangan', sepatu('gerigi', .5, .165, .05)[0][0], [mir(.22), mir(.38), mir(.54)].map(([y, z]) => [-.02, y, z + .035]).slice(0, 2), BESI, [[180 + SD, 0, 0], [180 + SD, 0, 0]]);
  // samping: 2 drum bahan bakar + kotak + gergaji/kabel + rel pegangan penumpang
  DUA.forEach(([s, sd]) => {
    const drum = s > 0 ? [.55, 1.55] : [1.55];
    K.ulang(`drum${sd}`, `${bubut([[0, -.4], [.15, -.4], [.17, -.38], [.17, -.2], [.18, -.19], [.18, -.16], [.17, -.15], [.17, .15], [.18, .16], [.18, .19], [.17, .2], [.17, .38], [.15, .4], [0, .4]], 20)} | rot(90,0,0)`, drum.map(y => [s * 1.42, y, 1.32]), HJ2);
    K.ulang(`drum_sabuk${sd}`, 'cyl(0.185,0.035,segs=20,axis=y)', drum.flatMap(y => [[s * 1.42, y - .27, 1.32], [s * 1.42, y + .27, 1.32]]), BESI);
    pegangan(K, `rel${sd}`, [s * 1.17, -1.0, 1.46], [s * 1.17, .1, 1.46], [s * .07, 0, .05], .014);
  });
  K.add('kotak_alat', `${kotak(.3, .85, .24, -1.34, .3, 1.22, .02)} | add(${kotak(.31, .87, .03, -1.34, .3, 1.345)})`, HJ2);
  K.ulang('kotak_alat_kunci', kotak(.03, .05, .08), [[-1.5, .08, 1.3], [-1.5, .52, 1.3]], BESI);
  kabelDerek(K, 'kabel', [[1.44, -1.9, 1.14], [1.45, -1.3, 1.16], [1.45, -.6, 1.15], [1.45, 0, 1.14]], .024);
  alatSamping(K, 'alat', -1, -1.33, -1.25, 1.26);
  // geladak mesin: bubungan tengah, kisi samping, kisi belakang
  K.add('geladak_bubungan', `${prismaX([[.95, 1.6], [1.05, 1.74], [2.0, 1.74], [2.2, 1.6]], -.42, .42)} | bevel(sharp,0.02)`, HJ);
  K.ulang('geladak_kisi', kotak(.4, .05, .035, 0, 0, 0, 0, [25, 0, 0]), DUA.flatMap(([s]) => deret(1.1, 2.0, 9).map(y => [s * .72, y, 1.635])), HITAM);
  K.add('geladak_bingkai', DUA.map(([s]) => kotak(.03, 1.05, .05, s * .94, 1.55, 1.64)).join(' | add(') + ')', HJ2);
  K.ulang('geladak_baut', silinder(.02, .03, 0, 0, 0, 'z', 6), deret(1.15, 1.95, 4).flatMap(y => [[-.36, y, 1.75], [.36, y, 1.75]]), BESI);
  // pelat belakang: palka bundar berbaut, 2 pipa buang bertopi
  const SB = -46.5, rb = 'rot(' + (90 + 43.5) + ',0,0)';
  K.add('palka_belakang', `cyl(0.3,0.05,segs=28) | rot(${f(SB)},0,0) | move(0,2.46,1.34)`, HJ2);
  K.ulang('palka_belakang_baut', silinder(.022, .04, 0, 0, 0, 'z', 6), lingkar(10, .25, (a, b) => [a, 2.46 + b * Math.cos(.8116) + .03, 1.34 - b * Math.sin(.8116) + .028]), BESI, lingkar(10, 1, () => [SB, 0, 0]));
  DUA.forEach(([s, sd]) => {
    K.add(`knalpot_topi${sd}`, bola(.15, .2, .13, s * .55, 2.52, 1.3), HJ2);
    K.add(`knalpot${sd}`, `${pipa([[s * .55, 2.5, 1.32], [s * .55, 2.72, 1.28], [s * .55, 2.86, 1.12]], .065)}`, BAJA_TUA);
  });
  menaraSegienam(K, HJ, HJ2);
  return K.baris;
};

function menaraSegienam(K, HJ, HJ2) {
  const ZT = 1.62, YT = -.45;
  const denah = (k, dy = 0) => [[-.6, -1.0], [.6, -1.0], [.98, -.2], [.86, .72], [.52, 1.12], [-.52, 1.12], [-.86, .72], [-.98, -.2]].map(([x, y]) => [x * k, YT + dy + y * k]);
  K.add('r_menara_cincin', silinder(.82, .06, 0, YT, ZT + .02, 'z', 36), HJ2);
  K.add('r_menara_cangkang', `${loftZ([[ZT + .05, denah(.95)], [ZT + .12, denah(1)], [ZT + .55, denah(.83, -.02)], [ZT + .62, denah(.77, -.02)]])} | bevel(sharp,0.045,segs=2)`, HJ);
  K.add('r_menara_las', `${kotak(1.3, .02, .02, 0, YT + .1, ZT + .625)}`, HJ2);
  // mantel: kotak cor membulat + rumah penahan balik di bawah laras
  const YM = YT - .82;
  K.add('r_laras_mantel', `${prismaX(cr([[.16, .22], [-.02, .25], [-.17, .17], [-.24, 0], [-.17, -.17], [-.02, -.24], [.16, -.22]], 4), -.36, .36)} | bevel(sharp,0.03) | move${P(0, YM, ZT + .36)}`, HJ2);
  K.add('r_laras_rumah', `${prismaY(cr([[-.13, -.16], [-.16, 0], [-.12, .11], [0, .15], [.12, .11], [.16, 0], [.13, -.16]], 3), YM - .78, YM - .1)} | bevel(sharp,0.02) | move(0,0,${f(ZT + .32)})`, HJ);
  laras(K, 'r_laras_tabung', [[.075, 0], [.072, .8], [.06, .85], [.055, 1.96], [.062, 1.97], [.062, 2.06]], 0, YM - .12, ZT + .38, HJ, .038);
  K.add('r_laras_mg', bubutY([[0, 0], [.022, 0], [.018, .16], [0, .16]], -.25, YM - .2, ZT + .37, 10), SENJATA);
  // atap: 2 palka bundar besar, 2 kipas jamur, periskop
  DUA.forEach(([s, sd]) => {
    K.add(`r_menara_palka${sd}`, `${bubut([[0, 0], [.27, 0], [.27, .035], [.24, .06], [0, .07]], 26)} | move${P(s * .31, YT + .02, ZT + .615)}`, HJ2);
    K.add(`r_menara_palka_engsel${sd}`, silinder(.028, .22, s * .31, YT + .3, ZT + .65, 'x', 10), BESI);
    pegangan(K, `r_menara_palka_gagang${sd}`, [s * .31 - .07, YT - .1, ZT + .67], [s * .31 + .07, YT - .1, ZT + .67], [0, 0, .045], .01);
    pegangan(K, `r_menara_rel${sd}`, [s * .9, YT - .12, ZT + .38], [s * .78, YT + .62, ZT + .38], [s * .06, 0, .02], .014);
    K.ulang(`r_menara_celah${sd}`, kotak(.05, .18, .04, 0, 0, 0, .008), [[s * .88, YT - .38, ZT + .34]], HITAM, [[0, s * -12, s * -25]]);
  });
  K.ulang('r_menara_kipas', bubut([[0, 0], [.1, 0], [.1, .05], [.14, .05], [.14, .08], [.06, .12], [0, .12]], 16), [[-.2, YT + .62, ZT + .61], [.2, YT + .62, ZT + .61]], HJ2);
  K.add('r_menara_periskop', `${silinder(.07, .12, .3, YT - .48, ZT + .66, 'z', 14)} | add(${kotak(.12, .1, .09, .3, YT - .48, ZT + .74, .015)})`, HJ2);
  K.add('r_menara_periskop_kaca', kotak(.08, .02, .05, .3, YT - .535, ZT + .745), KACA);
  K.ulang('r_menara_gelang', 'torus(0.045,0.015,segs=12,rings=6) | rot(90,0,90)', [[-.42, YT - .7, ZT + .6], [.42, YT - .7, ZT + .6], [-.36, YT + .82, ZT + .6], [.36, YT + .82, ZT + .6]], BESI);
  gulungan(K, 'r_menara_terpal', 0, YT + 1.14, ZT + .42, 1.05, .12, KANVAS);
}

/* ---------- 3. TANK BERAT 1943 (gaya Jerman) ----------
   P badan 6,3 (dengan laras 8,45) × L 3,6 × T 3,0 m. Rantai lebar 0,72 m, 8 as roda berselang-seling Ø 0,8 m per sisi, roda gigi depan.
   Ciri: lambung kotak berpelat tegak, menara tapal kuda, laras panjang + rem moncong ganda, kotak bekal di belakang menara. */
PERANG_POROS['tank-berat-43'] = { menara: [0, 1.82, 0], laras: [0, 2.22, .95] };
PERANG_ANAK['tank-berat-43'] = { laras: 'menara' };
ASET['tank-berat-43'] = () => {
  const K = new Rakit();
  const PS = CAT('#b09b6c'), PS2 = CAT('#998659'), BELANG = CAT('#6d6a45'), BELANG2 = CAT('#7f5f42');
  const TX = 1.4, RJ = .4, ZJ = RJ + .08, LB = 1.6;
  // lambung bawah + lambung atas berundak
  K.add('lambung_bawah', prismaX([[-2.92, 1.12], [-3.02, .98], [-2.72, .52], [2.95, .5], [3.12, .62], [3.12, 1.25], [-2.92, 1.25]], -.98, .98), PS2);
  K.temp('kotak', `${prismaX([[-2.95, 1.12], [-2.12, 1.27], [-2.03, 1.8], [3.02, 1.8], [3.16, 1.16], [3.16, 1.12]], -LB, LB)}`);
  K.add('lambung_atas', '_kotak', PS);
  // belang kamuflase: irisan bergelombang lambung, menonjol 5 mm
  const belang = (n, y, lebar, miring, bahan) => {
    const kiri = cr([[y - lebar / 2, 1.0], [y - lebar * .35 + miring * .3, 1.25], [y - lebar * .6 + miring * .7, 1.5], [y - lebar * .4 + miring, 1.9]], 4);
    const kanan = cr([[y + lebar / 2, 1.0], [y + lebar * .6 + miring * .3, 1.25], [y + lebar * .35 + miring * .7, 1.5], [y + lebar * .55 + miring, 1.9]], 4);
    K.add(n, `_kotak | intersect(${prismaX(kiri.concat(kanan.reverse()), -2, 2)}) | scale(1.0032,1,1.0026)`, bahan);
  };
  belang('belang_a', -1.45, .5, .35, BELANG);
  belang('belang_b', -.35, .36, -.3, BELANG2);
  belang('belang_c', .85, .55, .4, BELANG);
  belang('belang_d', 2.05, .4, -.35, BELANG2);
  // rantai lebar + roda berselang (tiap as 2 cakram; as ganjil di luar, as genap di celahnya)
  const as = deret(-1.86, 1.86, 8);
  DUA.forEach(([s, sd]) => {
    rantai(K, `rantai${sd}`, { x: s * TX, w: .72, pitch: .142, t: .055, pola: 'ganda', kendur: .13,
      lingkaran: [[-2.62, .75, .38], [2.62, .7, .33], ...as.map(y => [y, ZJ, RJ + .035])], penopang: as.map(y => [y, ZJ, RJ + .03]) });
    as.forEach((y, i) => (i % 2 ? [.12, -.19] : [.27, -.04]).forEach(dx => rodaTank(K, `w${i + 1}${sd}`, s, s * (TX + dx), y, ZJ, RJ, .09, { cat: PS, ban: .11, baut: dx > 0 ? 8 : 0 })));
    rodaGigi(K, `w0${sd}`, s, s * TX, -2.62, .75, .34, .56, { cat: PS, gigi: 16 });
    rodaTank(K, `w9${sd}`, s, s * TX, 2.62, .7, .3, .4, { cat: PS, gaya: 'lubang', ban: .06, karet: BESI });
    // pelat pelindung samping 5 potong + baut, lidah spatbor depan & belakang
    deret(-1.62, 2.3, 5).forEach(y => K.add(`skirt${sd}`, `${kotak(.2, .94, .025, s * 1.69, y, 1.15)} | add(${kotak(.02, .94, .13, s * 1.785, y, 1.1)})`, PS2));
    K.ulang(`skirt_baut${sd}`, silinder(.022, .03, 0, 0, 0, 'x', 6), deret(-2.0, 2.65, 15).map(y => [s * 1.8, y, 1.12]), BESI);
    K.add(`lidah_depan${sd}`, `${prismaX(pita(cr([[-2.2, 1.27], [-2.75, 1.27], [-3.1, 1.2], [-3.36, 1.02]], 3), -.025), s > 0 ? 1.0 : -1.78, s > 0 ? 1.78 : -1.0)}`, PS);
    K.add(`lidah_belakang${sd}`, `${prismaX([[3.1, 1.17], [3.32, 1.1], [3.4, .92], [3.375, .91], [3.3, 1.08], [3.1, 1.145]], s > 0 ? 1.0 : -1.78, s > 0 ? 1.78 : -1.0)}`, PS);
    kait(K, `kait_depan${sd}`, s * .86, -3.0, .8, -1);
    kait(K, `kait_belakang${sd}`, s * .86, 3.13, .72, 1);
    lampuDepan(K, `lampu${sd}`, s * 1.32, -2.3, 1.42, .085, PS2, false);
    K.add(`lampu_kaki${sd}`, kotak(.05, .05, .16, s * 1.32, -2.27, 1.29), PS2);
    // palka awak depan
    K.add(`palka_awak${sd}`, `${bubut([[0, 0], [.27, 0], [.27, .04], [.22, .06], [0, .06]], 24)} | move${P(s * 1.06, -1.62, 1.8)}`, PS2);
    K.add(`palka_periskop${sd}`, kotak(.18, .14, .08, s * 1.06, -1.7, 1.88, .012), PS2);
    // kabel derek di atap lambung + pasak
    kabelDerek(K, `kabel${sd}`, [[s * 1.42, -1.75, 1.84], [s * 1.47, -.9, 1.835], [s * 1.36, .1, 1.835], [s * 1.46, 1.1, 1.835], [s * 1.3, 1.75, 1.84]], .026);
  });
  // pelat depan: celah lihat pengemudi, senapan bola, kepingan rantai cadangan di pelat hidung
  K.add('visor', `${kotak(.62, .1, .2, .62, -2.1, 1.56, .02)}`, PS2);
  K.add('visor_celah', kotak(.44, .02, .045, .62, -2.155, 1.56), HITAM);
  K.add('bola_mg', `${bubutY([[0, 0], [.21, 0], [.2, .05], [.12, .1], [0, .11]], -.66, -2.06, 1.55, 22)}`, PS2);
  K.add('bola_mg_laras', bubutY([[0, 0], [.03, 0], [.03, .1], [.018, .12], [.018, .36], [0, .36]], -.66, -2.15, 1.55, 10), SENJATA);
  K.ulang('sepatu_cadangan', kotak(.13, .5, .06, 0, 0, 0, .012), deret(-.72, .72, 9).map(x => [x, -2.96, .77]), BESI, deret(0, 1, 9).map(() => [59, 0, 0]));
  K.add('sepatu_batang', kotak(1.7, .03, .05, 0, -3.0, .8, 0, [59, 0, 0]), PS2);
  // geladak mesin: 2 kisi bundar kipas + kisi persegi + tutup + alat
  DUA.forEach(([s, sd]) => {
    K.add(`kipas${sd}`, `${bubut([[.24, 0], [.31, 0], [.31, .05], [.24, .05], [.24, 0]], 28)} | move${P(s * .98, 2.2, 1.79)}`, PS2);
    K.ulang(`kipas_bilah${sd}`, kotak(.02, .5, .03), deret(-.18, .18, 6).map(d => [s * .98 + d, 2.2, 1.82]), HITAM);
    K.add(`kisi_bingkai${sd}`, `${kotak(.62, .8, .05, s * .98, 1.42, 1.81)} | cut(${kotak(.52, .7, .2, s * .98, 1.42, 1.81)})`, PS2);
    K.ulang(`kisi${sd}`, kotak(.52, .035, .03), deret(1.12, 1.72, 8).map(y => [s * .98, y, 1.815]), HITAM);
    // knalpot bertabung + selubung pelindung
    K.add(`knalpot${sd}`, `${bubut([[0, 0], [.1, 0], [.1, .62], [.075, .66], [.075, .74], [.055, .74], [.055, .6], [0, .6]], 18)} | move${P(s * .48, 3.3, 1.12)}`, BAJA_TUA);
    K.add(`selubung${sd}`, `${bubut([[.2, 0], [.225, 0], [.225, .56], [.2, .56], [.2, 0]], 22)} | cut(${kotak(.6, .3, 2, 0, .2, 0)}) | rot(0,0,180) | move${P(s * .48, 3.32, 1.1)}`, PS);
  });
  K.add('tutup_mesin', `${prismaZ(rrect(.52, .5, .06, .06, 3), 0, .04)} | move(0,1.75,1.8)`, PS2);
  K.ulang('tutup_mesin_engsel', silinder(.025, .16, 0, 0, 0, 'x', 10), [[-.3, 1.24, 1.83], [.3, 1.24, 1.83]], BESI);
  K.ulang('tutup_mesin_kipas', bubut([[0, 0], [.13, 0], [.13, .05], [.06, .09], [0, .09]], 18), [[-.22, 1.75, 1.84], [.22, 1.75, 1.84]], PS);
  K.add('rak_dongkrak', `${kotak(.62, .14, .2, 0, 3.24, .78, .02)} | add(${silinder(.07, .3, .24, 3.26, .95, 'z', 14)})`, BESI);
  K.add('kotak_belakang', `${kotak(.36, .22, .36, -1.18, 3.26, 1.42, .03)} | add(${kotak(.36, .22, .36, 1.18, 3.26, 1.42, .03)})`, PS2);
  // samping: batang pembersih laras + alat
  K.ulang('batang_pembersih', silinder(.022, 2.6, 0, 0, 0, 'y', 8), [[-1.625, .2, 1.64], [-1.625, .3, 1.58]], GAGANG);
  K.ulang('batang_klem', kotak(.05, .05, .16), [-.8, .3, 1.2].map(y => [-1.625, y, 1.61]), HITAM);
  alatSamping(K, 'alat', 1, 1.62, .2, 1.66);
  menaraTapalKuda(K, PS, PS2, BELANG);
  return K.baris;
};

function menaraTapalKuda(K, PS, PS2, BELANG) {
  const ZT = 1.82, H = .8, YT = 0;
  // dinding tapal kuda (pelat dilengkungkan) + atap tipis berundak
  const denah = (k) => [[-.88, -.98], [.88, -.98]].concat(Array.from({ length: 19 }, (_, i) => { const a = (i * Math.PI) / 18; return [1.02 * Math.cos(a), .12 + 1.0 * Math.sin(a)]; })).map(([x, y]) => [x * k, YT + y * k]);
  K.add('r_menara_cincin', silinder(.94, .06, 0, YT, ZT + .01, 'z', 36), PS2);
  K.temp('dinding', loftZ([[ZT + .04, denah(1)], [ZT + H - .05, denah(.985)], [ZT + H, denah(.95)]]));
  K.add('r_menara_dinding', '_dinding', PS);
  K.add('r_menara_belang', `_dinding | intersect(${prismaX(cr([[-.55, 1.7], [-.4, 2.0], [-.62, 2.3], [-.45, 2.7], [-.05, 2.7], [-.18, 2.35], [.05, 2.05], [-.1, 1.7]], 4, true), -2, 2)}) | scale(1.006,1,1.002)`, BELANG);
  // mantel: pelat lebar + tonjolan
  const YM = YT - 1.0, ZL = ZT + .4;
  K.add('r_laras_mantel', `${prismaY(rrect(.78, .3, .08, .08, 3).map(([x, z]) => [x, z + ZL]), YM - .17, YM + .06)} | bevel(sharp,0.025)`, PS);
  K.add('r_laras_tonjol', `${prismaY(cr([[-.46, -.24], [.3, -.24], [.36, 0], [.3, .24], [-.46, .24], [-.52, 0]], 3, true).map(([x, z]) => [x, z + ZL]), YM - .3, YM - .1)} | bevel(sharp,0.03)`, PS2);
  K.ulang('r_laras_bidik', silinder(.045, .04, 0, 0, 0, 'y', 14), [[.36, YM - .3, ZL + .08], [.26, YM - .3, ZL + .08]], HITAM);
  laras(K, 'r_laras_tabung', [[.19, 0], [.18, .3], [.135, .36], [.13, 1.3], [.105, 1.36], [.085, 3.72], [.085, 3.78], [.14, 3.8], [.15, 3.88], [.15, 3.98], [.105, 4.02], [.105, 4.1], [.14, 4.13], [.14, 4.26], [.12, 4.32]], 0, YM - .28, ZL, PS, .05);
  K.ulang('r_laras_rem', silinder(.05, .32, 0, 0, 0, 'x', 12), [[0, YM - .28 - 3.92, ZL], [0, YM - .28 - 4.18, ZL]], HITAM);
  K.add('r_laras_mg', bubutY([[0, 0], [.028, 0], [.02, .14], [0, .14]], -.45, YM - .3, ZL, 10), SENJATA);
  // kubah komandan tinggi, palka persegi, periskop, kipas, tutup lontar
  kupola(K, 'r_menara_kupola', .42, YT + .38, ZT + H - .02, .37, .3, PS2, { kaca: 5 });
  K.add('r_menara_palka', `${kotak(.5, .44, .05, -.42, YT - .1, ZT + H + .02, .012)} | add(${silinder(.025, .34, -.42, YT + .15, ZT + H + .045, 'x', 10)})`, PS2);
  pegangan(K, 'r_menara_palka_gagang', [-.5, YT - .2, ZT + H + .04], [-.34, YT - .2, ZT + H + .04], [0, 0, .05], .011);
  K.add('r_menara_periskop', kotak(.2, .18, .09, -.42, YT - .55, ZT + H + .03, .012), PS2);
  K.add('r_menara_kipas', `${bubut([[0, 0], [.18, 0], [.18, .05], [.1, .09], [0, .09]], 20)} | move${P(-.1, YT + .55, ZT + H)}`, PS2);
  // sisi: kepingan rantai cadangan, 3 pelontar asap per sisi, palka lari, kotak bekal belakang
  K.ulang('r_menara_rantai', `${kotak(.075, .13, .56, 0, 0, 0, .012)} | add(${kotak(.12, .03, .5, 0, .02, 0)})`, DUA.flatMap(([s]) => deret(0, .5, 4).map(y => [s * 1.045, YT + y - .05, ZT + .42])), BESI);
  K.add('r_menara_rantai_kait', DUA.map(([s]) => kotak(.05, .75, .035, s * 1.04, YT + .2, ZT + .73)).join(' | add(') + ')', PS2);
  DUA.forEach(([s, sd]) => {
    K.ulang(`r_menara_asap${sd}`, `${bubut([[0, 0], [.05, 0], [.05, .2], [.036, .2], [.036, .06], [0, .06]], 14)} | rot(48,0,${s * 22})`, [0, 1, 2].map(i => [s * (1.0 + i * .035), YT - .48 - i * .14, ZT + .42]), PS2);
    K.add(`r_menara_asap_kaki${sd}`, kotak(.1, .42, .04, s * .98, YT - .6, ZT + .4), BESI);
  });
  K.add('r_menara_kotak', `${prismaZ(cr([[-.72, .86], [-.76, 1.1], [-.62, 1.34], [-.3, 1.46], [.3, 1.46], [.62, 1.34], [.76, 1.1], [.72, .86]], 3).map(([x, y]) => [x, YT + y]), ZT + .16, ZT + .66)} | bevel(sharp,0.02)`, PS2);
  K.add('r_menara_kotak_tutup', `${prismaZ(cr([[-.74, .84], [-.78, 1.1], [-.64, 1.36], [-.3, 1.48], [.3, 1.48], [.64, 1.36], [.78, 1.1], [.74, .84]], 3).map(([x, y]) => [x, YT + y]), ZT + .64, ZT + .69)}`, PS);
  K.ulang('r_menara_kotak_kunci', kotak(.05, .03, .1), [[-.35, YT + 1.475, ZT + .6], [.35, YT + 1.475, ZT + .6]], BESI);
  antena(K, 'antena', -1.25, 2.72, 1.8, 1.9);
}

/* ---------- 4. TANK PARIT PERANG DUNIA I (belah ketupat, 1917) ----------
   P 8,05 × L 4,1 (termasuk sponson) × T 2,65 m. Rantai lebar 0,52 m mengelilingi seluruh badan. Meriam pendek di sponson kiri & kanan.
   r_meriaml / r_meriamr: perisai + meriam sponson; arah = rotation.y, l: −1.4 … +0.2, r: −0.2 … +1.4 (0 = lurus ke depan). */
PERANG_POROS['tank-parit-17'] = { meriaml: [-1.62, 1.32, 1.05], meriamr: [1.62, 1.32, 1.05] };
ASET['tank-parit-17'] = () => {
  const K = new Rakit();
  const LP = CAT('#8b8064', .8, .1), LP2 = CAT('#7a7056', .8, .1);
  const TX = 1.06, LR = .52;
  // garis luar belah ketupat = sabuk ketat di sekitar 7 lingkaran [y, z, r]: hidung tinggi di depan, dasar mendatar, ekor menurun
  const LUAR = [[-3.42, 1.7, .56], [-2.5, 1.95, .5], [.15, 1.92, .5], [3.4, 1.09, .56], [2.0, .59, .5], [1.0, .53, .5], [-.7, .53, .5]];
  const kecil = d => sabukKetat(LUAR.map(([y, z, r]) => [y, z, r - d]), 32);
  // rangka samping (dua kotak belah ketupat) + rantai
  DUA.forEach(([s, sd]) => {
    const x0 = s > 0 ? .74 : -1.36, x1 = s > 0 ? 1.36 : -.74;
    K.add(`rangka${sd}`, prismaX(kecil(.075), x0, x1), LP);
    K.add(`rangka_tepi${sd}`, `extrude2d(${pts2(kecil(.1))}, z0=${s > 0 ? 1.35 : -1.375}, z1=${s > 0 ? 1.375 : -1.35}, holes=[${pts2(kecil(.2))}]) | rot(90,0,90)`, LP2);
    rantai(K, `rantai${sd}`, { x: s * TX, w: LR, pitch: .19, t: .05, pola: 'pelat', lingkaran: LUAR, baja: BAJA_TUA });
    // paku keling: tepi rangka + sambungan pelat tegak
    const tepi = kecil(.15), paku = [];
    const jalur = tepi.concat([tepi[0]]);
    let sisa = 0;
    for (let i = 0; i < tepi.length; i++) {
      const a = jalur[i], b = jalur[i + 1], q = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (sisa < q) {
        paku.push([s * 1.385, a[0] + ((b[0] - a[0]) * sisa) / q, a[1] + ((b[1] - a[1]) * sisa) / q]);
        sisa += .16;
      }
      sisa -= q;
    }
    K.ulang(`paku${sd}`, silinder(.02, .025, 0, 0, 0, 'x', 6), paku, LP2);
    [-2.55, 1.6, 2.55].forEach((y, i) => {
      const [z0, z1] = [[.95, 2.24], [.42, 1.92], [.62, 1.7]][i];
      K.add(`sambungan${sd}`, kotak(.016, .12, z1 - z0, s * 1.368, y, (z0 + z1) / 2), LP2);
      K.ulang(`sambungan_paku${sd}`, silinder(.018, .025, 0, 0, 0, 'x', 6), deret(z0 + .1, z1 - .1, 9).flatMap(z => [[s * 1.38, y - .035, z], [s * 1.38, y + .035, z]]), LP);
    });
    // celah pengatur rantai depan & tutup gigi belakang + corong lumpur
    K.add(`pengatur${sd}`, `${kotak(.03, .7, .2, s * 1.37, -3.25, 1.68, .012)}`, LP2);
    K.add(`pengatur_ulir${sd}`, `${silinder(.03, .56, s * 1.39, -3.25, 1.68, 'y', 10)} | add(${kotak(.06, .1, .12, s * 1.39, -3.3, 1.68)})`, BESI);
    K.add(`gigi_tutup${sd}`, bubutX([[0, 0], [.34, 0], [.34, .025], [.16, .04], [.13, .07], [0, .07]], s, s * 1.365, 3.35, 1.18, 24), LP2);
    K.ulang(`gigi_baut${sd}`, silinder(.022, .03, 0, 0, 0, 'x', 6), lingkar(10, .28, (a, b) => [s * 1.4, 3.35 + a, 1.18 + b]), BESI);
    K.ulang(`corong${sd}`, kotak(.03, .3, .22, 0, 0, 0, .01, [-14, 0, 0]), [[s * 1.37, 1.98, 1.72], [s * 1.37, 2.95, 1.5]], HITAM);
    K.add(`kait${sd}`, pipa([[s * .55, -3.1, 1.2], [s * .55, -3.42, 1.1], [s * .55, -3.38, .96], [s * .55, -2.9, .92]], .035), BESI);
  });
  // badan di antara rangka: perut, atap, kabin pengemudi bertingkat
  K.add('badan', prismaX([[-3.3, 1.25], [-2.6, .55], [-1.4, .3], [1.6, .3], [3.0, .7], [3.45, 1.15], [3.2, 1.62], [1.4, 2.05], [-1.9, 2.18], [-2.75, 2.1], [-3.2, 1.7]], -.76, .76), LP2);
  K.add('kabin', `${prismaX([[-3.05, 1.72], [-2.92, 2.5], [-2.78, 2.62], [-1.95, 2.62], [-1.72, 2.1], [-1.9, 1.7]], -.74, .74)} | bevel(sharp,0.012)`, LP);
  K.add('kabin_visor', `${kotak(.44, .05, .2, -.36, -3.0, 2.32, .012, [-9.5, 0, 0])} | add(${kotak(.44, .05, .2, .36, -3.0, 2.32, .012, [-9.5, 0, 0])})`, LP2);
  K.add('kabin_celah', `${kotak(.3, .03, .03, -.36, -3.035, 2.32)} | add(${kotak(.3, .03, .03, .36, -3.035, 2.32)})`, HITAM);
  K.ulang('kabin_celah_samping', kotak(.03, .22, .03), [[-.745, -2.45, 2.44], [.745, -2.45, 2.44]], HITAM);
  K.ulang('kabin_paku', silinder(.018, .03, 0, 0, 0, 'y', 6), deret(-.68, .68, 11).map(x => [x, -3.04, 1.82]), LP2);
  K.add('mg_depan', `${bola(.13, .13, .13, 0, -3.08, 1.95)} | add(${bubutY([[0, 0], [.05, 0], [.05, .42], [.03, .44], [.03, .5], [0, .5]], 0, -3.12, 1.95, 14)})`, SENJATA);
  K.add('palka_atap', `${kotak(.5, .56, .06, 0, -2.32, 2.64, .015)} | add(${silinder(.02, .4, 0, -2.02, 2.67, 'x', 8)})`, LP2);
  K.add('menara_intai', `${kotak(.62, .7, .28, 0, .35, 2.24, .02)} | add(${kotak(.66, .74, .03, 0, .35, 2.39)})`, LP);
  K.ulang('menara_intai_celah', kotak(.2, .02, .03), [[0, -.01, 2.28], [0, .71, 2.28]], HITAM);
  // pipa buang di atap + peredam
  K.add('knalpot', `${pipa([[.35, 1.0, 2.05], [.35, 1.0, 2.3], [.35, 1.25, 2.34], [.35, 3.1, 1.86], [.35, 3.45, 1.62]], .05)}`, BAJA_TUA);
  K.add('peredam', `${bubut([[0, -.5], [.1, -.5], [.13, -.44], [.13, .44], [.1, .5], [0, .5]], 18)} | rot(75.4,0,0) | move(0.35,2.0,2.17)`, BAJA_TUA);
  // rel & balok penolong parit di atap belakang
  DUA.forEach(([s, sd]) => {
    K.add(`rel_balok${sd}`, `${pipa([[s * .84, -2.6, 2.42], [s * .84, -2.4, 2.72], [s * .84, -.2, 2.72], [s * .84, 1.8, 2.42], [s * .84, 3.4, 1.98], [s * .84, 3.55, 1.74]], .03)}`, BESI);
    K.ulang(`rel_kaki${sd}`, kotak(.05, .05, .36), [[s * .84, -1.4, 2.55], [s * .84, -.2, 2.55], [s * .84, 1.0, 2.38], [s * .84, 2.2, 2.16]], BESI);
  });
  K.add('balok', `${kotak(2.5, .34, .24, 0, 1.45, 2.66, .02, [-13, 0, 0])}`, KAYU);
  K.ulang('balok_pelat', kotak(.09, .37, .27, 0, 0, 0, 0, [-13, 0, 0]), [[-1.1, 1.45, 2.66], [-.84, 1.45, 2.66], [.84, 1.45, 2.66], [1.1, 1.45, 2.66]], BESI);
  K.ulang('balok_rantai', 'torus(0.055,0.016,segs=10,rings=5) | scale(1,1.5,1)', deret(0, 1, 9).flatMap(u => [-.84, .84].map(x => [x, 1.72 + u * .95, 2.56 - u * .26])), BESI, deret(0, 8, 9).flatMap(i => [0, 1].map(() => [-14, (i % 2) * 90, 0])));
  // belakang: tangki bahan bakar + pintu kecil + kait
  K.add('tangki', `${kotak(1.3, .42, .62, 0, 3.5, 1.12, .03, [8, 0, 0])}`, LP);
  K.ulang('tangki_rusuk', kotak(.05, .46, .66, 0, 0, 0, 0, [8, 0, 0]), [[-.4, 3.5, 1.12], [.4, 3.5, 1.12]], LP2);
  K.ulang('tangki_paku', silinder(.018, .03, 0, 0, 0, 'y', 6), deret(-.6, .6, 9).flatMap(x => [[x, 3.73, 1.36], [x, 3.67, .9]]), LP2);
  kait(K, 'kait_belakang', 0, 3.6, .74, 1);
  DUA.forEach(([s, sd]) => sponson(K, s, sd, LP, LP2));
  alatSamping(K, 'alat', 1, .74, -.9, 2.28);
  return K.baris;
};

// kotak meriam di sisi tank parit: dinding miring ke depan, perisai bundar, senapan & pintu di belakang
function sponson(K, s, sd, LP, LP2) {
  const D = p => p.map(([x, y]) => [s * x, y]).slice(0);
  const urut = p => (s > 0 ? p : p.slice().reverse());
  const denah = urut(D([[1.3, -1.35], [1.66, -1.3], [2.04, -.72], [2.04, .55], [1.72, 1.1], [1.3, 1.1]]));
  const denahAtas = urut(D([[1.3, -1.3], [1.6, -1.22], [1.94, -.68], [1.94, .52], [1.66, 1.02], [1.3, 1.02]]));
  K.add(`sponson${sd}`, loftZ([[.86, denah], [1.72, denah], [1.86, denahAtas]]), LP);
  K.add(`sponson_dasar${sd}`, loftZ([[.72, urut(D([[1.3, -1.1], [1.5, -1.05], [1.8, -.6], [1.8, .45], [1.6, .9], [1.3, .9]]))], [.865, denah]]), LP2);
  const paku = [];
  deret(-.6, .45, 8).forEach(y => paku.push([s * 2.045, y, 1.62], [s * 2.045, y, .95]));
  deret(1.0, 1.55, 4).forEach(z => paku.push([s * 2.045, -.62, z], [s * 2.045, .46, z]));
  K.ulang(`sponson_paku${sd}`, silinder(.02, .025, 0, 0, 0, 'x', 6), paku, LP2);
  K.add(`sponson_pintu${sd}`, `${kotak(.03, .42, .62, s * 1.9, .84, 1.28, .01, [0, 0, s * 30])}`, LP2);
  K.add(`sponson_mg${sd}`, `${bola(.12, .12, .12, s * 2.03, .12, 1.38)} | add(${bubutX([[0, 0], [.05, 0], [.05, .34], [.03, .36], [.03, .42], [0, .42]], s, s * 2.06, .12, 1.38, 14)})`, SENJATA);
  K.add(`sponson_celah${sd}`, kotak(.03, .2, .03, s * 2.045, -.3, 1.5), HITAM);
  // part: perisai silinder tegak + meriam pendek (poros di tengah perisai)
  const id = `r_meriam${sd}`, x = s * 1.62, y = -1.05, z = 1.32;
  K.add(`${id}_perisai`, `${bubut([[0, -.42], [.4, -.42], [.42, -.38], [.42, .38], [.4, .42], [0, .42]], 30)} | move${P(x, y, z)}`, LP2);
  K.ulang(`${id}_paku`, silinder(.018, .03, 0, 0, 0, 'y', 6), deret(-1.0, 1.0, 7).flatMap(a => [-.32, .32].map(dz => [x + .42 * Math.sin(a), y - .42 * Math.cos(a), z + dz])), LP, deret(-1.0, 1.0, 7).flatMap(a => [0, 1].map(() => [0, 0, (a * 180) / Math.PI])));
  K.add(`${id}_celah`, kotak(.14, .04, .5, x, y - .41, z + .02), HITAM);
  laras(K, `${id}_laras`, [[.13, 0], [.13, .28], [.1, .32], [.085, .95], [.07, 1.0], [.07, 1.42], [.085, 1.44], [.085, 1.52]], x, y - .3, z, SENJATA, .04);
  K.add(`${id}_buaian`, `${kotak(.2, .5, .1, x, y - .55, z - .13, .015)}`, LP);
}

/* ---------- 5. TANK RINGAN 1942 (gaya Jepang di Hindia) ----------
   P 4,4 × L 2,1 × T 2,3 m. Rantai lebar 0,26 m, 4 roda Ø 0,58 m per sisi dalam 2 bogi, pegas mendatar di sisi, 2 rol atas.
   Ciri: badan mungil berpaku keling, sisi badan membulat, menara kerucut kecil bergeser ke satu sisi, meriam pendek, senapan belakang menara. */
PERANG_POROS['tank-ringan-42'] = { menara: [.16, 1.6, .05], laras: [.16, 1.9, .62] };
PERANG_ANAK['tank-ringan-42'] = { laras: 'menara' };
ASET['tank-ringan-42'] = () => {
  const K = new Rakit();
  const KH = CAT('#93865a', .8), KH2 = CAT('#80744c', .8), LUMUT = CAT('#5f6b42', .8), TANAH = CAT('#7a5a3c', .8);
  const TX = .89, RJ = .285, ZJ = RJ + .055;
  K.add('lambung_bawah', prismaX([[-1.95, .95], [-2.12, .82], [-2.0, .58], [-1.7, .4], [1.75, .4], [2.12, .68], [2.15, 1.02], [-1.95, 1.02]], -.72, .72), KH2);
  // badan atas: denah menggembung di tengah, sisi miring, geladak mesin menurun
  const denah = (k, dy) => cr([[-.62, -1.42], [0, -1.46], [.62, -1.42], [.92, -.9], [1.03, -.2], [1.03, .55], [.95, 1.0], [.78, 1.2], [0, 1.22], [-.78, 1.2], [-.95, 1.0], [-1.03, .55], [-1.03, -.2], [-.92, -.9]], 3, true).map(([x, y]) => [x * k, y * dy]);
  K.temp('badan', loftZ([[.98, denah(.86, .98)], [1.12, denah(1, 1)], [1.3, denah(.99, .98)], [1.6, denah(.8, .8)]]));
  K.add('badan_atas', '_badan', KH);
  K.add('belang_a', `_badan | intersect(${prismaX(cr([[-.95, .8], [-.75, 1.15], [-.9, 1.4], [-.6, 1.8], [.0, 1.8], [-.2, 1.4], [.0, 1.15], [-.25, .8]], 4, true), -2, 2)}) | scale(1.006,1,1.002)`, LUMUT);
  K.add('belang_b', `_badan | intersect(${prismaX(cr([[.4, .8], [.6, 1.1], [.45, 1.4], [.75, 1.8], [1.15, 1.8], [.95, 1.4], [1.05, 1.1], [.85, .8]], 4, true), -2, 2)}) | scale(1.006,1,1.002)`, TANAH);
  K.add('geladak_depan', `${prismaX([[-2.0, .98], [-1.35, 1.22], [-1.1, 1.22], [-1.1, .98]], -.7, .7)}`, KH);
  K.add('geladak_mesin', `${prismaX([[1.0, .98], [1.0, 1.42], [1.75, 1.32], [2.16, 1.02], [2.16, .98]], -.7, .7)} | bevel(sharp,0.02)`, KH);
  K.ulang('kisi_mesin', kotak(.5, .035, .04, 0, 0, 0, 0, [-20, 0, 0]), deret(1.2, 1.68, 6).flatMap(y => [[-.33, y, 1.4 - (y - 1.1) * .13], [.33, y, 1.4 - (y - 1.1) * .13]]), HITAM);
  // tonjolan pengemudi + visor, senapan depan
  K.add('sopir', `${prismaX([[-1.62, 1.12], [-1.52, 1.56], [-1.0, 1.6], [-.9, 1.12]], -.56, .02)} | bevel(sharp,0.04,segs=2)`, KH);
  K.add('sopir_visor', kotak(.36, .05, .2, -.27, -1.585, 1.42, .015, [-12, 0, 0]), KH2);
  K.add('sopir_celah', kotak(.24, .02, .025, -.27, -1.617, 1.43), HITAM);
  K.add('mg_tonjol', `${bola(.22, .2, .2, .38, -1.35, 1.35, 32)}`, KH2);
  K.add('mg_laras', bubutY([[0, 0], [.045, 0], [.045, .16], [.02, .18], [.02, .4], [0, .4]], .38, -1.5, 1.35, 12), SENJATA);
  // rantai & kaki
  const roda = [-1.16, -.5, .42, 1.08];
  DUA.forEach(([s, sd]) => {
    rantai(K, `rantai${sd}`, { x: s * TX, w: .26, pitch: .105, t: .04, pola: 'ganda', kendur: .05,
      lingkaran: [[-1.8, .74, .29], [1.78, .56, .26], ...roda.map(y => [y, ZJ, RJ + .025])], penopang: [[-.62, .9, .1], [.75, .87, .1]] });
    roda.forEach((y, i) => rodaTank(K, `w${i + 1}${sd}`, s, s * TX, y, ZJ, RJ, .2, { cat: KH, gaya: i % 2 ? 'cekung' : 'cekung', ban: .18, baut: 8 }));
    rodaGigi(K, `w0${sd}`, s, s * TX, -1.8, .74, .25, .2, { cat: KH, gigi: 14 });
    rodaTank(K, `w5${sd}`, s, s * TX, 1.78, .56, .23, .16, { cat: KH, gaya: 'jari', ban: .08, karet: BESI });
    K.ulang(`rol${sd}`, silinder(.085, .2, 0, 0, 0, 'x', 16), [[s * TX, -.62, .88], [s * TX, .75, .85]], BESI);
    // bogi segitiga + tabung pegas mendatar
    [-.83, .75].forEach((y, i) => K.add(`bogi${i}${sd}`, `${prismaX([[y - .36, ZJ - .05], [y - .26, ZJ - .06], [y, .5], [y + .26, ZJ - .06], [y + .36, ZJ - .05], [y + .3, ZJ + .06], [y + .06, .66], [y - .06, .66], [y - .3, ZJ + .06]], s * 1.02 - .02, s * 1.02 + .02)} | add(${silinder(.05, .12, s * 1.03, y, .57, 'x', 14)})`, KH2));
    K.add(`pegas${sd}`, `${bubut([[0, -.5], [.05, -.5], [.05, -.4], [.09, -.38], [.09, .38], [.05, .4], [.05, .5], [0, .5]], 18)} | rot(90,0,0) | move${P(s * .99, -.05, .72)}`, KH2);
    K.ulang(`pegas_cincin${sd}`, 'cyl(0.1,0.03,segs=18,axis=y)', [-.25, 0, .25].map(d => [s * .99, -.05 + d, .72]), KH);
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-2.18, .82], [-2.1, 1.0], [-1.85, 1.09], [-1.4, 1.08], [1.6, 1.0], [2.0, .96], [2.12, .84]], 3), .022), s > 0 ? .72 : -1.04, s > 0 ? 1.04 : -.72), KH);
    lampuDepan(K, `lampu${sd}`, s * .86, -1.95, 1.23, .08, KH2, false, .14);
    kait(K, `kait_depan${sd}`, s * .45, -2.1, .72, -1);
  });
  // paku keling
  K.ulang('paku_depan', silinder(.016, .03, 0, 0, 0, 'z', 6), deret(-.62, .62, 9).flatMap(x => [[x, -1.9, 1.02], [x, -1.4, 1.205]]), KH2, deret(1, 18, 18).map(() => [20, 0, 0]));
  K.ulang('paku_belakang', silinder(.016, .03, 0, 0, 0, 'y', 6), deret(-.62, .62, 9).flatMap(x => [[x, 2.16, .95], [x, 2.13, .72]]), KH2);
  K.ulang('paku_samping', silinder(.016, .03, 0, 0, 0, 'x', 6), DUA.flatMap(([s]) => deret(-.35, .6, 8).flatMap(y => [[s * 1.03, y, 1.14], [s * 1.02, y, 1.28]])), KH2);
  // knalpot di sisi + saringan pelindung
  K.add('knalpot', `${bubut([[0, -.36], [.08, -.36], [.095, -.3], [.095, .3], [.08, .36], [0, .36]], 18)} | rot(90,0,0) | move(-0.93,1.45,1.2)`, BAJA_TUA);
  K.add('knalpot_pipa', pipa([[-.72, 1.02, 1.28], [-.9, 1.02, 1.28], [-.93, 1.15, 1.2]], .035) + ` | add(${pipa([[-.93, 1.78, 1.2], [-.93, 1.98, 1.2], [-.97, 2.12, 1.14]], .035)})`, BAJA_TUA);
  K.ulang('knalpot_saringan', 'torus(0.115,0.01,segs=16,rings=5) | rot(90,0,0)', deret(1.15, 1.75, 6).map(y => [-.93, y, 1.2]), BESI);
  K.ulang('pintu_belakang', `${kotak(.5, .03, .22, 0, 0, 0, .01)}`, [[-.3, 2.16, .85], [.3, 2.16, .85]], KH);
  K.add('lampu_belakang', silinder(.035, .04, .8, 2.12, 1.05, 'y', 12), LAMPU_MERAH);
  alatSamping(K, 'alat', 1, .95, 1.55, 1.12);
  // menara kerucut kecil bergeser ke +x, kubah, meriam, senapan belakang, ikat ranting penyamar
  const XT = .16, YT = -.05, ZT = 1.6;
  K.add('r_menara_cincin', silinder(.58, .05, XT, YT, ZT + .01, 'z', 32), KH2);
  K.temp('menara', loftZ([[ZT + .03, telur(.62, .62, .74, 2.1, YT, 30)], [ZT + .44, telur(.54, .54, .64, 2.1, YT, 30)], [ZT + .5, telur(.48, .48, .57, 2.1, YT, 30)]]) + ` | move(${XT},0,0)`);
  K.add('r_menara_badan', '_menara', KH);
  K.add('r_menara_belang', `_menara | intersect(${prismaX(cr([[-.1, 1.55], [.05, 1.8], [-.05, 2.2], [.5, 2.2], [.4, 1.85], [.55, 1.55]], 4, true), -2, 2)}) | scale(1.006,1,1.002)`, LUMUT);
  K.ulang('r_menara_paku', silinder(.014, .025, 0, 0, 0, 'y', 6), lingkar(18, .625, (a, b) => [XT + a, YT + b * 1.02 + (b > 0 ? .1 * b / .625 : 0), ZT + .08]), KH2, lingkar(18, 1, (a, b, t) => [0, 0, (t * 180) / Math.PI + 90]));
  kupola(K, 'r_menara_kupola', XT + .12, YT + .2, ZT + .48, .25, .14, KH2, { kaca: 5 });
  K.add('r_menara_mg', `${bola(.12, .1, .12, XT - .42, YT + .56, ZT + .26)} | add(${bubut([[0, 0], [.035, 0], [.035, .14], [.018, .16], [.018, .36], [0, .36]], 12)} | rot(-90,0,37) | move${P(XT - .46, YT + .62, ZT + .26)})`, SENJATA);
  K.add('r_menara_celah', DUA.map(([s]) => kotak(.03, .14, .025, XT + s * .585, YT - .12, ZT + .28, 0, [0, s * -10, 0])).join(' | add(') + ')', HITAM);
  K.add('r_laras_mantel', `${prismaX(cr([[.1, .19], [-.06, .19], [-.15, 0], [-.06, -.19], [.1, -.19]], 3), -.2, .2)} | bevel(sharp,0.025) | move${P(XT, YT - .57, ZT + .28)}`, KH2);
  laras(K, 'r_laras_tabung', [[.075, 0], [.07, .22], [.045, .25], [.035, 1.02], [.042, 1.03], [.042, 1.1]], XT, YT - .68, ZT + .3, SENJATA, .02);
  K.add('r_laras_buaian', silinder(.035, .4, XT, YT - .85, ZT + .21, 'y', 12), KH2);
  gulungan(K, 'terpal', 0, 1.92, 1.32, .9, .09, KANVAS);
  jeriken(K, 'kaleng', .55, 1.62, 1.5, KH2, 90);
  return K.baris;
};

/* ---------- 6. PANSER RODA 6×6 1940-an ----------
   P 5,0 × L 2,54 × T 2,3 m. Roda Ø 1,06 m: r_fl/r_fr (depan), r_rl/r_rr, r_rl2/r_rr2 (tandem belakang). Menara kecil terbuka, meriam ringan. */
PERANG_POROS['panser-roda'] = { menara: [0, 1.56, -.05], laras: [0, 1.86, .62] };
PERANG_ANAK['panser-roda'] = { laras: 'menara' };
ASET['panser-roda'] = () => {
  const K = new Rakit();
  const OL = CAT('#717656'), OL2 = CAT('#62674a');
  const R = .52, TX = 1.02, YF = -1.5, YR = [.72, 1.86];
  // lambung bentuk perahu: penampang bertingkat, hidung & ekor miring
  const lapis = (a, yd, yb, c = .3) => [[-a + c, yd], [a - c, yd], [a, yd + c * 1.3], [a, yb - .15], [a - .15, yb], [-a + .15, yb], [-a, yb - .15], [-a, yd + c * 1.3]];
  K.add('lambung', `${loftZ([[.5, lapis(.68, -1.75, 2.1, .1)], [.95, lapis(.82, -2.42, 2.42, .22)], [1.16, lapis(.98, -2.2, 2.38, .3)], [1.56, lapis(.8, -1.2, 1.9, .2)]])} | bevel(sharp,0.012)`, OL);
  K.add('hidung_sambungan', kotak(1.3, .05, .05, 0, -2.42, .95, .015), OL2);
  K.ulang('baut_hidung', silinder(.018, .03, 0, 0, 0, 'z', 6), deret(-.5, .5, 7).map(x => [x, -2.25, 1.13]), OL2);
  // rumah pengemudi: 2 tutup miring bercelah + periskop
  DUA.forEach(([s, sd]) => {
    K.add(`sopir${sd}`, `${prismaX([[-1.75, 1.3], [-1.52, 1.66], [-1.05, 1.7], [-.9, 1.5], [-.9, 1.3]], s > 0 ? .04 : -.62, s > 0 ? .62 : -.04)} | bevel(sharp,0.02)`, OL);
    K.add(`sopir_tutup${sd}`, kotak(.46, .035, .26, s * .33, -1.665, 1.49, .012, [-32.6, 0, 0]), OL2);
    K.add(`sopir_celah${sd}`, kotak(.3, .025, .035, s * .33, -1.68, 1.5, 0, [-32.6, 0, 0]), HITAM);
    K.add(`sopir_palka${sd}`, kotak(.46, .36, .04, s * .33, -1.27, 1.695, .012, [5, 0, 0]), OL2);
    // spatbor depan membulat + spatbor panjang belakang dengan rak
    K.add(`spatbor_depan${sd}`, `${prismaX(pita(cr([[-2.2, .72], [-2.14, 1.0], [-1.88, 1.2], [-1.5, 1.24], [-1.12, 1.18], [-.86, .92], [-.8, .66]], 4), .03), s > 0 ? .8 : -1.27, s > 0 ? 1.27 : -.8)}`, OL);
    K.add(`spatbor_belakang${sd}`, `${prismaX(pita(cr([[.02, .68], [.1, 1.0], [.36, 1.16], [.8, 1.2], [1.9, 1.2], [2.3, 1.14], [2.5, .95], [2.54, .72]], 4), .03), s > 0 ? .8 : -1.27, s > 0 ? 1.27 : -.8)}`, OL);
    K.add(`peti_samping${sd}`, `${kotak(.38, .62, .42, s * 1.05, -.4, .86, .025)} | add(${kotak(.4, .64, .03, s * 1.05, -.4, 1.08)})`, OL2);
    K.ulang(`peti_kunci${sd}`, kotak(.03, .05, .09), [[s * 1.25, -.55, 1.02], [s * 1.25, -.25, 1.02]], BESI);
    K.add(`pijakan${sd}`, kotak(.3, .7, .035, s * 1.06, -.4, .6, .01), OL2);
    lampuDepan(K, `lampu${sd}`, s * .72, -2.2, 1.24, .085, OL2);
    kait(K, `kait_depan${sd}`, s * .5, -2.2, .72, -1);
    kait(K, `kait_belakang${sd}`, s * .5, 2.3, .7, 1);
    const W = .27, o = { cat: OL };
    rodaBan(K, s < 0 ? 'fl' : 'fr', s, s * TX, YF, R, W, o);
    rodaBan(K, s < 0 ? 'rl' : 'rr', s, s * TX, YR[0], R, W, o);
    rodaBan(K, s < 0 ? 'rl2' : 'rr2', s, s * TX, YR[1], R, W, o);
    K.ulang(`per${sd}`, `${kotak(.07, .9, .03)} | add(${kotak(.07, .7, .03, 0, 0, -.028)}) | add(${kotak(.07, .48, .03, 0, 0, -.056)})`, [[s * .6, YF, .5], [s * .6, 1.29, .52]], BESI);
    K.add(`spion${sd}`, `${pipa([[s * .75, -1.5, 1.4], [s * 1.05, -1.6, 1.55]], .012)} | add(${kotak(.13, .025, .18, s * 1.1, -1.62, 1.58, .01)})`, HITAM);
  });
  K.ulang('gandar', `${silinder(.055, 1.8, 0, 0, 0, 'x', 12)} | add(${bola(.17, .17, .17)})`, [YF, ...YR].map(y => [0, y, R]), HITAM);
  K.add('poros', silinder(.045, 3.3, 0, .15, .54, 'y', 10), HITAM);
  // geladak mesin, kisi belakang, knalpot, lampu, bekal
  K.ulang('kisi_atas', kotak(1.05, .05, .035, 0, 0, 0, 0, [25, 0, 0]), deret(1.12, 1.8, 9).map(y => [0, y, 1.575]), HITAM);
  K.add('kisi_bingkai', `${kotak(1.2, .82, .03, 0, 1.46, 1.565)} | cut(${kotak(1.08, .72, .2, 0, 1.46, 1.565)})`, OL2);
  K.ulang('kisi_belakang', kotak(1.0, .03, .04), deret(1.18, 1.42, 5).map(z => [0, 2.41 - (z - 1.16) * 1.18, z]), HITAM);
  K.add('knalpot', `${bubut([[0, -.4], [.08, -.4], [.1, -.35], [.1, .35], [.08, .4], [0, .4]], 18)} | rot(0,90,0) | move(0,2.44,1.02) | add(${pipa([[.38, 2.44, 1.02], [.62, 2.44, 1.02], [.66, 2.56, .96]], .035)})`, BAJA_TUA);
  K.ulang('lampu_belakang', silinder(.045, .05, 0, 0, 0, 'y', 12), [[-1.05, 2.56, .92], [1.05, 2.56, .92]], LAMPU_MERAH);
  jeriken(K, 'jeriken_a', -1.0, 2.0, 1.44, OL2);
  jeriken(K, 'jeriken_b', -1.0, 1.62, 1.44, OL);
  gulungan(K, 'terpal', 1.0, 1.65, 1.35, .95, .13, KANVAS, 'y');
  alatSamping(K, 'alat', 1, .93, .35, 1.4);
  antena(K, 'antena', -.62, 1.02, 1.55, 1.9);
  // menara terbuka: dinding tebal berongga, tonjolan depan, awak bisa berdiri di dalam (lantai gelap)
  const ZT = 1.56, YT = .05;
  const cincin = (k, e = 2.6) => telur(.74 * k, .72 * k, .86 * k, e, YT, 32);
  K.add('r_menara_dinding', `${loftZ([[ZT + .02, cincin(1)], [ZT + .1, cincin(1.03)], [ZT + .52, cincin(.93)]])} | cut(${loftZ([[ZT + .06, cincin(.93)], [ZT + .7, cincin(.8)]])})`, OL);
  K.add('r_menara_lantai', `${prismaZ(cincin(.95), ZT + .03, ZT + .09)}`, HITAM);
  K.add('r_menara_bibir', `${loftZ([[ZT + .5, cincin(.95)], [ZT + .545, cincin(.945)]])} | cut(${prismaZ(cincin(.84), ZT, ZT + 1)})`, OL2);
  K.add('r_menara_jok', `${silinder(.17, .06, .3, YT + .3, ZT + .3, 'z', 18)} | add(${silinder(.17, .06, -.3, YT + .3, ZT + .3, 'z', 18)}) | add(${silinder(.03, .22, .3, YT + .3, ZT + .17, 'z', 8)}) | add(${silinder(.03, .22, -.3, YT + .3, ZT + .17, 'z', 8)})`, KULIT);
  K.add('r_menara_sungsang', `${kotak(.2, .5, .22, 0, YT - .22, ZT + .3, .02)}`, SENJATA);
  K.add('r_laras_mantel', `${prismaY(rrect(.32, .2, .06, .06, 3).map(([x, z]) => [x, z + ZT + .3]), YT - .84, YT - .62)} | bevel(sharp,0.03)`, OL2);
  laras(K, 'r_laras_tabung', [[.085, 0], [.08, .2], [.055, .24], [.04, 1.5], [.05, 1.51], [.05, 1.6]], 0, YT - .8, ZT + .3, OL, .022);
  K.add('r_laras_mg', bubutY([[0, 0], [.025, 0], [.018, .24], [0, .24]], -.19, YT - .82, ZT + .32, 10), SENJATA);
  K.add('r_menara_ransel', `${kotak(.5, .2, .28, 0, YT + .92, ZT + .3, .05)}`, KANVAS_TUA);
  pegangan(K, 'r_menara_pegangan', [.74, YT - .1, ZT + .3], [.72, YT + .4, ZT + .3], [.06, 0, 0]);
  pegangan(K, 'r_menara_pegangan', [-.74, YT - .1, ZT + .3], [-.72, YT + .4, ZT + .3], [-.06, 0, 0]);
  senapanMesin(K, 'r_menara_mg', 0, YT + .55, ZT + .86, { tiang: .36 });
  return K.baris;
};

/* ---------- komponen kendaraan beroda ---------- */
// per daun: bilah melengkung bertumpuk + 2 klem
function perDaun(K, n, x, y, z, L, w = .07) {
  const bilah = [1, .78, .56, .34].map((k, i) => prismaX(pita([[y - (L / 2) * k, z + .09 * k * k - i * .024], [y - (L / 4) * k, z + .025 * k * k - i * .024], [y, z - i * .024], [y + (L / 4) * k, z + .025 * k * k - i * .024], [y + (L / 2) * k, z + .09 * k * k - i * .024]], .02), x - w / 2, x + w / 2));
  bilah.forEach(b => K.add(n, b, BESI));
  K.add(`${n}_klem`, kotak(w * 1.35, .1, .15, x, y, z - .04), HITAM);
}
// gandar + bola gardan
function gandar(K, n, y, z, lebar, r = .16) {
  K.add(n, `${silinder(.05, lebar, 0, y, z, 'x', 12)} | add(${bola(r * .95, r, r, 0, y, z, 16)})`, HITAM);
}
// jok kanvas berangka pipa
function jok(K, n, x, y, z, w = .48, bahan = KANVAS_TUA) {
  K.add(`${n}_dudukan`, `${kotak(w, .44, .1, x, y, z, .035)}`, bahan);
  K.add(`${n}_sandaran`, `${kotak(w, .08, .42, 0, 0, 0, .03, [-12, 0, 0])} | move${P(x, y + .26, z + .3)}`, bahan);
  K.add(`${n}_rangka`, `${pipa([[x - w / 2, y - .2, z - .06], [x - w / 2, y + .22, z - .06], [x - w / 2, y + .34, z + .5], [x + w / 2, y + .34, z + .5], [x + w / 2, y + .22, z - .06], [x + w / 2, y - .2, z - .06]], .016)} | add(${kotak(w * .8, .36, .16, x, y, z - .13)})`, HITAM);
}
function setir(K, n, x, y, z, r = .2, miring = -50) {
  K.add(`${n}_roda`, `torus(${r},0.016,segs=26,rings=8) | rot(${miring},0,0) | move${P(x, y, z)}`, HITAM);
  K.add(`${n}_jari`, `${kotak(r * 1.96, .03, .012)} | add(${kotak(.03, r * 1.96, .012)}) | add(${silinder(.035, .04)}) | add(${silinder(.018, .6, 0, 0, -.3, 'z', 10)}) | rot(${miring},0,0) | move${P(x, y, z)}`, HITAM);
}

/* ---------- 7. JIP 1940-an ----------
   P 3,36 × L 1,58 × T 1,75 m (kaca depan tegak), jarak sumbu 2,03 m, roda Ø 0,72 m. Bak terbuka, kap rata, gril celah tegak.
   Part: roda r_fl/r_fr/r_rl/r_rr · r_kaca (kaca depan berbingkai; rebah ke kap = rotation.x + sampai +1,65; engsel di bawah kaca). */
PERANG_POROS['jip-40'] = { kaca: [0, 1.03, .42] };
ASET['jip-40'] = () => {
  const K = new Rakit();
  const OL = CAT('#73774f'), OL2 = CAT('#646843');
  const R = .36, YF = -1.02, YR = 1.02, TX = .63;
  // rangka + bawah: gandar, per, poros, mesin, peredam
  K.add('rangka', DUA.map(([s]) => kotak(.07, 3.1, .11, s * .34, .02, .47)).join(' | add(') + ')', HITAM);
  K.add('rangka_silang', [-1.4, -.4, .5, 1.45].map(y => kotak(.66, .07, .08, 0, y, .47)).join(' | add(') + ')'.repeat(3), HITAM);
  gandar(K, 'gandar_depan', YF, R, 1.2, .13);
  gandar(K, 'gandar_belakang', YR, R, 1.2, .13);
  DUA.forEach(([s, sd]) => {
    perDaun(K, `per_depan${sd}`, s * .42, YF, .43, .85, .05);
    perDaun(K, `per_belakang${sd}`, s * .42, YR, .43, .95, .05);
  });
  K.add('mesin_bawah', `${kotak(.34, .8, .26, 0, -.75, .5, .05)} | add(${kotak(.26, .5, .2, 0, -.1, .46, .05)}) | add(${silinder(.03, 1.2, 0, .45, .4, 'y', 10)})`, HITAM);
  K.add('knalpot', `${bubut([[0, -.25], [.06, -.25], [.075, -.2], [.075, .2], [.06, .25], [0, .25]], 14)} | rot(90,0,0) | move(-0.5,0.2,0.38) | add(${pipa([[-.5, .4, .38], [-.5, .62, .38], [-.72, .74, .36]], .022)})`, BAJA_TUA);
  // kap mesin: menyempit ke depan, atas sedikit cembung
  const lapisKap = (y, a, z1) => [y, [[-a, .6], [a, .6], [a, z1 - .05], [a - .03, z1 - .012], [a * .5, z1 + .008], [0, z1 + .014], [-a * .5, z1 + .008], [-a + .03, z1 - .012], [-a, z1 - .05]]];
  K.add('kap', loftY([lapisKap(-1.36, .38, .96), lapisKap(-.95, .43, .985), lapisKap(-.42, .56, 1.01)]), OL);
  K.add('kap_garis', `${kotak(.012, .92, .012, 0, -.89, 1.005, 0, [3, 0, 0])}`, OL2);
  DUA.forEach(([s, sd]) => {
    K.add(`kap_kunci${sd}`, `${kotak(.03, .05, .1, s * .45, -.9, .92, .008)}`, BESI);
    K.ulang(`kap_celah${sd}`, kotak(.02, .035, .16), [-.72, -.65, -.58].map(y => [s * (.445 + (y + .95) * .245), y, .82]), HITAM, [0, 1, 2].map(() => [0, 0, s * -14]));
  });
  // gril: pelat datar bersudut bulat, 8 celah tegak dipotong, 2 lampu bundar masuk ke pelat, 2 lampu kecil
  const celah = deret(-.24, .24, 8).map(x => `cut(${kotak(.036, .2, .27, x, -1.4, .79)})`).join(' | ');
  K.add('gril', `${prismaY(rrect(.56, .23, .02, .07, 4).map(([x, z]) => [x, z + .76]), -1.425, -1.39)} | ${celah} | cut(${silinder(.1, .2, -.4, -1.4, .8, 'y', 20)}) | cut(${silinder(.1, .2, .4, -1.4, .8, 'y', 20)})`, OL);
  K.add('radiator', kotak(.56, .04, .34, 0, -1.37, .78), HITAM);
  DUA.forEach(([s, sd]) => {
    K.add(`lampu${sd}`, `${bubutY([[0, -.1], [.07, -.08], [.098, 0], [.098, .015], [0, .015]], s * .4, -1.4, .8, 20)}`, BESI);
    K.add(`lampu_kaca${sd}`, bubutY([[0, 0], [.088, 0], [.07, .02], [0, .03]], s * .4, -1.412, .8, 20), LAMPU);
    K.add(`lampu_kecil${sd}`, bubutY([[0, -.02], [.035, -.02], [.035, .015], [0, .02]], s * .4, -1.42, .61, 12), LAMPU);
    // spatbor depan datar menekuk + penguat
    K.add(`spatbor${sd}`, prismaX(pita([[-1.52, .7], [-1.44, .8], [-1.38, .82], [-.72, .82], [-.64, .79], [-.45, .5]], .022), s > 0 ? .42 : -.79, s > 0 ? .79 : -.42), OL);
    K.add(`spatbor_dalam${sd}`, prismaX([[-1.42, .6], [-1.4, .81], [-.7, .81], [-.5, .55]], s * .43 - .01, s * .43 + .01), OL2);
    // dinding bak: lekuk pintu, bibir atas, lengkung roda belakang
    const dinding = [[-.45, .44], [-.45, 1.0], [-.37, 1.02], [-.3, .92], [-.24, .66], [-.16, .59], [.16, .58], [.25, .64], [.34, .84], [.44, .91], [1.52, .92], [1.52, .5], [1.43, .5], ...lingkar(24, .43, (a, b) => [YR + a, R + b]).filter(([, z]) => z > .5).sort((a, b) => b[0] - a[0]), [.58, .44]];
    K.add(`dinding${sd}`, prismaX(dinding, s * .755 - .018, s * .755 + .018), OL);
    K.add(`bibir${sd}`, pipa([[s * .755, -.37, 1.02], [s * .755, -.29, .9], [s * .755, -.23, .66], [s * .755, -.15, .595], [s * .755, .16, .585], [s * .755, .26, .65], [s * .755, .35, .85], [s * .755, .45, .915], [s * .755, 1.52, .925]], .018), OL2);
    K.add(`rumah_roda${sd}`, `${prismaX(pita(cr([[.56, .5], [.62, .72], [.8, .84], [1.24, .84], [1.42, .72], [1.5, .5]], 3), .02), s > 0 ? .5 : -.74, s > 0 ? .74 : -.5)} | add(${prismaX([[.56, .45], [.64, .72], [.8, .83], [1.24, .83], [1.42, .72], [1.5, .45]], s * .5 - .01, s * .5 + .01)})`, OL2);
    pegangan(K, `pegangan${sd}`, [s * .775, .55, .8], [s * .775, .85, .8], [s * .04, 0, 0], .011, OL2);
    pegangan(K, `pegangan_belakang${sd}`, [s * .5, 1.53, .72], [s * .68, 1.53, .72], [0, .05, 0], .011, OL2);
    K.add(`pijakan${sd}`, kotak(.05, .5, .03, s * .78, -.05, .5, .008), HITAM);
    K.add(`lampu_belakang${sd}`, silinder(.04, .04, s * .67, 1.55, .6, 'y', 14), LAMPU_MERAH);
    K.add(`bemper_belakang${sd}`, `${pipa([[s * .32, 1.5, .47], [s * .32, 1.64, .47], [s * .72, 1.64, .47]], .035)}`, OL2);
    rodaBan(K, s < 0 ? 'fl' : 'fr', s, s * TX, YF, R, .17, { cat: OL, mur: 5, kembang: 18 });
    rodaBan(K, s < 0 ? 'rl' : 'rr', s, s * TX, YR, R, .17, { cat: OL, mur: 5, kembang: 18 });
  });
  // lantai, dinding belakang, sekat dasbor
  K.add('lantai', `${kotak(1.48, 1.95, .03, 0, .53, .5)}`, OL2);
  K.ulang('lantai_rusuk', kotak(1.0, .03, .014), deret(-.25, 1.4, 8).map(y => [0, y, .52]), OL2);
  K.add('dinding_belakang', kotak(1.51, .035, .44, 0, 1.52, .7), OL);
  K.add('sekat', `${prismaX([[-.46, .52], [-.46, 1.02], [-.24, 1.0], [-.24, .84], [-.4, .8], [-.4, .52]], -.74, .74)}`, OL);
  K.ulang('jam', silinder(.036, .02, 0, 0, 0, 'y', 14), [-.14, -.05, .05, .14].map(x => [x, -.23, .92]), HITAM);
  K.ulang('tuas', `${pipa([[0, 0, 0], [0, .05, .22], [0, .14, .34]], .011)} | add(${bola(.024, .024, .024, 0, .14, .35, 10)})`, [[0, -.2, .52], [.07, -.17, .52], [-.07, -.17, .52]], HITAM);
  // kaca depan (part r_kaca): bingkai pipa + 2 kaca + palang tengah + wiper; sedikit miring ke belakang
  const kaca = b => `${b} | rot(-9,0,0) | move(0,-0.42,1.03)`;
  K.add('r_kaca_bingkai', kaca(`${prismaY(rrect(.66, .32, .02, .09, 4).map(([x, z]) => [x, z + .33]), -.018, .018)} | cut(${kotak(.57, .2, .42, -.305, 0, .37, .02)}) | cut(${kotak(.57, .2, .42, .305, 0, .37, .02)})`), OL);
  // kaca bening sengaja tidak dibuat (material glass di engine gelap → muka sopir tertutup); bingkai kosong terbaca sebagai kaca bersih
  K.add('r_kaca_wiper', kaca(`${kotak(.012, .012, .26, -.2, -.026, .3, 0, [0, 24, 0])} | add(${kotak(.012, .012, .26, .4, -.026, .3, 0, [0, 24, 0])})`), HITAM);
  K.ulang('engsel_kaca', `${kotak(.05, .07, .07, 0, 0, 0, .01)}`, [[-.56, -.42, 1.03], [.56, -.42, 1.03]], BESI);
  // kabin: 2 jok depan, bangku belakang, setir, pelana kanvas atap terlipat
  jok(K, 'jok_kiri', -.36, .12, .74);
  jok(K, 'jok_kanan', .36, .12, .74);
  K.add('bangku', `${kotak(.92, .4, .1, 0, 1.12, .76, .035)} | add(${kotak(.92, .08, .36, 0, 1.38, .96, .03, [-10, 0, 0])})`, KANVAS_TUA);
  K.add('bangku_kaki', kotak(.86, .34, .18, 0, 1.12, .62), HITAM);
  setir(K, 'setir', .36, -.12, 1.0, .2, -48);
  DUA.forEach(([s, sd]) => K.add(`busur${sd}`, pipa([[s * .74, 1.3, .9], [s * .76, 1.62, 1.02], [s * .74, 1.68, 1.02]], .016), OL2));
  gulungan(K, 'atap_kanvas', 0, 1.62, 1.03, 1.42, .075, KANVAS);
  // belakang: ban serep + jeriken bergantung; depan: bemper, tali, kait
  K.add('serep_dudukan', `${silinder(.07, .16, -.26, 1.6, .74, 'y', 14)}`, BESI);
  K.add('serep_ban', `${bubut([[.2, -.075], [.29, -.09], [.345, -.06], [.36, 0], [.345, .06], [.29, .09], [.2, .075], [.2, -.075]], 28)} | rot(90,0,0) | move(-0.26,1.7,0.74)`, KARET);
  K.ulang('serep_kembang', kotak(.12, .05, .03), lingkar(20, .347, (a, b) => [-.26 + a, 1.7, .74 + b]), KARET, lingkar(20, 1, (a, b, t) => [0, 90 - (t * 180) / Math.PI, 0]));
  K.add('serep_pelek', `${bubut([[0, 0], [.12, .02], [.17, -.04], [.205, -.05], [.205, .05], [.18, .05], [.1, .06], [0, .06]], 22)} | rot(90,0,0) | move(-0.26,1.72,0.74)`, OL);
  jeriken(K, 'jeriken', .4, 1.66, .76, OL2, 90);
  K.add('jeriken_rak', `${kotak(.4, .22, .03, .4, 1.66, .53)} | add(${kotak(.4, .02, .12, .4, 1.77, .6)}) | add(${kotak(.42, .24, .035, .4, 1.655, .82)})`, BESI);
  K.add('bemper', `${kotak(1.32, .06, .13, 0, -1.6, .5, .015)} | add(${kotak(.06, .18, .09, -.34, -1.52, .48)}) | add(${kotak(.06, .18, .09, .34, -1.52, .48)})`, OL);
  K.ulang('bemper_tali', `cyl(0.022,0.17,segs=8,axis=z)`, deret(-.13, .13, 7).map(x => [x, -1.645, .5]), TALI);
  K.ulang('kait_depan', 'torus(0.04,0.013,segs=12,rings=6) | rot(0,90,0)', [[-.34, -1.65, .55], [.34, -1.65, .55]], BESI);
  alatSamping(K, 'alat', 1, .79, .95, .78);
  antena(K, 'antena', -.68, 1.42, .92, 1.5);
  return K.baris;
};

/* ---------- 8. SETENGAH RANTAI (halftrack) 1940-an ----------
   P 6,2 × L 2,22 × T 2,35 m. Roda depan Ø 0,92 m (r_fl/r_fr), belakang rantai karet 0,3 m dengan 4 roda kecil per sisi (r_w1l…r_w4r),
   roda gigi depan r_w0*, pemalas r_w5*. r_pintu = pintu belakang bak (engsel sisi +x; buka = rotation.y −, sampai −1,7). */
PERANG_POROS['setengah-rantai'] = { pintu: [.36, 1.36, -2.97] };
ASET['setengah-rantai'] = () => {
  const K = new Rakit();
  const OL = CAT('#77734f'), OL2 = CAT('#686444'), DALAM = CAT('#575a40');
  const YF = -2.02, R = .46, TX = .84;
  K.add('rangka', DUA.map(([s]) => kotak(.09, 5.7, .16, s * .42, .1, .72)).join(' | add(') + ')', HITAM);
  K.add('rangka_silang', [-2.7, -1.2, .4, 1.6, 2.8].map(y => kotak(.8, .09, .12, 0, y, .72)).join(' | add(') + ')'.repeat(4), HITAM);
  gandar(K, 'gandar', YF, R, 1.5, .15);
  K.add('mesin_bawah', `${kotak(.4, 1.0, .3, 0, -1.8, .72, .05)} | add(${silinder(.035, 1.6, 0, -.4, .6, 'y', 10)}) | add(${kotak(.36, .4, .28, 0, .45, .6, .05)}) | add(${silinder(.06, 1.5, 0, .55, .58, 'x', 12)})`, HITAM);
  // kap lapis baja bersegi + tutup radiator berbilah + kisi samping
  const kap = (y, a, z1, c) => [y, [[-a, .82], [a, .82], [a, z1 - c], [a - c * 1.1, z1], [-a + c * 1.1, z1], [-a, z1 - c]]];
  K.add('kap', `${loftY([kap(-2.72, .42, 1.42, .1), kap(-2.62, .47, 1.5, .12), kap(-1.0, .66, 1.62, .14)])} | bevel(sharp,0.01)`, OL);
  K.add('radiator', `${kotak(.86, .06, .56, 0, -2.74, 1.1, .015)}`, OL2);
  K.ulang('radiator_bilah', kotak(.74, .03, .085, 0, 0, 0, 0, [-32, 0, 0]), deret(.9, 1.3, 6).map(z => [0, -2.785, z]), OL);
  DUA.forEach(([s, sd]) => {
    K.ulang(`kap_kisi${sd}`, kotak(.03, .05, .3, 0, 0, 0, 0, [0, 0, s * 30]), deret(-2.3, -1.4, 8).map(y => [s * (.49 + (y + 2.62) * .117), y, 1.2]), HITAM);
    K.ulang(`kap_kunci${sd}`, kotak(.05, .06, .05), [-2.4, -1.3].map(y => [s * (.47 + (y + 2.62) * .117), y, 1.42]), BESI);
    // spatbor membulat menyambung ke papan injak
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-2.68, .72], [-2.62, .95], [-2.38, 1.1], [-2.02, 1.13], [-1.66, 1.05], [-1.38, .82], [-1.2, .66]], 4), .03), s > 0 ? .5 : -1.08, s > 0 ? 1.08 : -.5), OL);
    K.add(`spatbor_bibir${sd}`, pipa(cr([[-2.68, .72], [-2.62, .95], [-2.38, 1.1], [-2.02, 1.13], [-1.66, 1.05], [-1.38, .82], [-1.2, .66]], 2).map(([y, z]) => [s * 1.08, y, z - .01]), .018), OL2);
    K.add(`injak${sd}`, `${kotak(.36, 1.1, .035, s * .9, -.66, .65, .01)}`, OL2);
    lampuDepan(K, `lampu${sd}`, s * .74, -2.52, 1.25, .09, OL2, true, .06);
    jeriken(K, `jeriken${sd}`, s * .87, -1.24, .96, OL);
    K.add(`jeriken_rak${sd}`, `${kotak(.26, .42, .1, s * .87, -1.24, .71)} | add(${kotak(.19, .36, .03, s * .87, -1.24, .99)})`, BESI);
    rodaBan(K, s < 0 ? 'fl' : 'fr', s, s * TX, YF, R, .23, { cat: OL });
    perDaun(K, `per${sd}`, s * .5, YF, .55, 1.0, .07);
    // kaki rantai karet
    const roda = [1.12, 1.42, 1.76, 2.06], ZJ = .15 + .055;
    rantai(K, `rantai${sd}`, { x: s * TX, w: .3, pitch: .1, t: .045, pola: 'karet', kendur: .03, baja: BAJA_TUA,
      lingkaran: [[.5, .62, .27], [2.72, .56, .24], ...roda.map(y => [y, ZJ, .175])], penopang: [[1.6, .79, .1]] });
    rodaGigi(K, `w0${sd}`, s, s * TX, .5, .62, .24, .24, { cat: OL, gigi: 14 });
    rodaTank(K, `w5${sd}`, s, s * TX, 2.72, .56, .21, .2, { cat: OL, gaya: 'jari', ban: .08, karet: BESI });
    roda.forEach((y, i) => rodaTank(K, `w${i + 1}${sd}`, s, s * TX, y, ZJ, .15, .24, { cat: OL, ban: .22, baut: 5 }));
    K.add(`bogi${sd}`, `${prismaX([[1.05, .16], [1.5, .16], [1.55, .32], [1.62, .32], [1.68, .16], [2.12, .16], [2.12, .24], [1.86, .42], [1.76, .66], [1.42, .66], [1.32, .42], [1.05, .24]], s * 1.0 - .025, s * 1.0 + .025)} | bevel(sharp,0.01)`, OL2);
    K.ulang(`bogi_per${sd}`, bubut([[0, 0], [.055, 0], [.055, .03], [.045, .045], [.05, .08], [.04, .09], [.04, .13], [0, .13]], 12), [[s * 1.04, 1.52, .46], [s * 1.04, 1.66, .46]], BESI);
    K.add(`bogi_balok${sd}`, `${kotak(.55, .16, .16, s * .7, 1.59, .5)} | add(${silinder(.08, .2, s * TX, 1.6, .78, 'x', 14)})`, HITAM);
    K.add(`pemalas_lengan${sd}`, `${kotak(.08, .5, .09, s * .66, 2.55, .6, .015, [8, 0, 0])}`, HITAM);
  });
  // kabin: dinding baja, pintu berlipat, sekat, kaca + pelat penutup terangkat
  const ZB = .96, LB = 1.0;
  DUA.forEach(([s, sd]) => {
    K.add(`pintu_kabin${sd}`, `${prismaX([[-1.02, .82], [-1.02, 1.62], [-.1, 1.62], [-.1, .82]], s * LB - .015, s * LB + .015)}`, OL);
    K.add(`pintu_lipat${sd}`, `${kotak(.025, .72, .34, s * (LB + .03), -.55, 1.44, .006)}`, OL2);
    K.ulang(`pintu_engsel${sd}`, silinder(.018, .1, 0, 0, 0, 'y', 8), [[s * 1.05, -.8, 1.61], [s * 1.05, -.3, 1.61]], BESI);
    K.add(`pintu_gagang${sd}`, kotak(.03, .14, .03, s * 1.03, -.25, 1.16), BESI);
    K.add(`pipi_kaca${sd}`, `${prismaX([[-1.02, 1.6], [-1.02, 2.0], [-.88, 2.0], [-.7, 1.62]], s * LB - .012, s * LB + .012)}`, OL);
  });
  K.add('sekat_api', `${kotak(2.0, .04, .82, 0, -1.02, 1.22)} | add(${kotak(1.9, .24, .1, 0, -.9, 1.58, .02)})`, OL);
  K.add('bingkai_kaca', `${kotak(2.0, .05, .42, 0, -1.02, 1.82)} | cut(${kotak(.88, .2, .3, -.48, -1.02, 1.83)}) | cut(${kotak(.88, .2, .3, .48, -1.02, 1.83)})`, OL);
  // kaca bening sengaja kosong (lihat jip-40)
  K.add('pelat_kaca', `${kotak(1.98, .4, .025, 0, -1.22, 2.06, .006, [6, 0, 0])}`, OL2);
  K.ulang('pelat_kaca_celah', kotak(.34, .035, .03, 0, 0, 0, 0, [6, 0, 0]), [[-.48, -1.2, 2.062], [.48, -1.2, 2.062]], HITAM);
  K.add('pelat_kaca_sangga', DUA.map(([s]) => pipa([[s * .95, -1.04, 1.85], [s * .95, -1.36, 2.03]], .012)).join(' | add(') + ')', BESI);
  setir(K, 'setir', .48, -.62, 1.52, .22, -48);
  jok(K, 'jok_kiri', -.52, -.38, 1.18, .5);
  jok(K, 'jok_kanan', .52, -.38, 1.18, .5);
  // bak terbuka: lantai, dinding tipis berusuk, bangku kayu, sabuk, tiang senapan
  K.add('lantai', `${kotak(1.98, 4.0, .05, 0, .98, ZB - .04)}`, DALAM);
  DUA.forEach(([s, sd]) => {
    K.add(`dinding${sd}`, `${kotak(.03, 3.08, .82, s * LB, 1.44, 1.42)}`, OL);
    K.add(`dinding_bibir${sd}`, `${kotak(.06, 3.1, .035, s * (LB - .01), 1.44, 1.84)}`, OL2);
    K.ulang(`dinding_rusuk${sd}`, kotak(.03, .05, .8), deret(.1, 2.8, 5).map(y => [s * (LB - .03), y, 1.42]), DALAM);
    K.ulang(`dinding_baut${sd}`, silinder(.018, .02, 0, 0, 0, 'x', 6), deret(.05, 2.85, 12).flatMap(y => [[s * (LB + .02), y, 1.1], [s * (LB + .02), y, 1.74]]), OL2);
    K.add(`bangku${sd}`, `${kotak(.36, 2.5, .05, s * .76, 1.55, 1.36, .01)} | add(${kotak(.03, 2.5, .3, s * .945, 1.55, 1.6)})`, KAYU);
    K.add(`bangku_peti${sd}`, `${kotak(.3, 2.46, .36, s * .8, 1.55, 1.15)}`, DALAM);
    K.add(`bangku_bantal${sd}`, `${kotak(.33, .7, .06, s * .76, .75, 1.41, .02)} | add(${kotak(.33, .7, .06, s * .76, 1.55, 1.41, .02)}) | add(${kotak(.33, .7, .06, s * .76, 2.35, 1.41, .02)})`, KANVAS_TUA);
    // rak ranjau/ransel di luar
    K.add(`rak${sd}`, `${pipa([[s * 1.02, .3, 1.08], [s * 1.18, .3, 1.08], [s * 1.18, 2.5, 1.08], [s * 1.02, 2.5, 1.08]], .014)} | add(${pipa([[s * 1.02, .3, 1.42], [s * 1.18, .3, 1.42], [s * 1.18, 2.5, 1.42], [s * 1.02, 2.5, 1.42]], .014)})`, BESI);
    K.ulang(`rak_tiang${sd}`, silinder(.012, .34, 0, 0, 0, 'z', 8), deret(.3, 2.5, 6).map(y => [s * 1.18, y, 1.25]), BESI);
    K.ulang(`ransel${sd}`, `${kotak(.15, .4, .34, 0, 0, 0, .05)} | add(${kotak(.17, .34, .1, 0, 0, .1, .03)})`, (s > 0 ? [.55, 1.42, 1.9] : [.55, 1.0, 2.2]).map(y => [s * 1.1, y, 1.28]), KANVAS_TUA);
    K.add(`lampu_belakang${sd}`, silinder(.045, .05, s * .86, 3.0, 1.06, 'y', 12), LAMPU_MERAH);
    K.add(`bemper_belakang${sd}`, kotak(.5, .12, .16, s * .62, 3.03, .76, .015), OL2);
  });
  K.ulang('gulungan_samping', `${bubut([[0, -.32], [.09, -.32], [.11, -.28], [.115, 0], [.11, .28], [.09, .32], [0, .32]], 14)} | rot(90,0,0)`, [[1.12, .98, 1.55], [-1.12, 1.6, 1.55]], KANVAS);
  K.add('dinding_belakang', `${kotak(2.02, .03, .82, 0, 2.97, 1.42)} | cut(${kotak(.7, .2, .76, 0, 2.97, 1.4)})`, OL);
  K.add('r_pintu_daun', `${kotak(.72, .03, .8, 0, 2.985, 1.41, .006)}`, OL);
  K.add('r_pintu_rangka', `${kotak(.6, .02, .05, 0, 3.005, 1.68)} | add(${kotak(.6, .02, .05, 0, 3.005, 1.14)}) | add(${kotak(.05, .02, .54, -.27, 3.005, 1.41)}) | add(${kotak(.05, .02, .54, .27, 3.005, 1.41)})`, OL2);
  K.add('r_pintu_gagang', `${kotak(.14, .03, .03, -.24, 3.03, 1.42)}`, BESI);
  K.ulang('pintu_engsel_belakang', silinder(.022, .1, 0, 0, 0, 'z', 10), [[.37, 3.0, 1.15], [.37, 3.0, 1.68]], BESI);
  kait(K, 'kait_belakang', 0, 2.98, .74, 1);
  K.add('tiang_mg_kaki', `${bubut([[0, 0], [.24, 0], [.24, .03], [.08, .08], [.06, .5], [0, .5]], 18)} | move(0,0.75,${ZB - .02})`, OL2);
  senapanMesin(K, 'mg', 0, .75, 2.12, { tiang: .7, k: 1.1 });
  // depan: rol penolong + bemper, kait
  K.add('rol_depan', `${bubut([[0, -.62], [.05, -.62], [.05, -.56], [.15, -.54], [.15, .54], [.05, .56], [.05, .62], [0, .62]], 20)} | rot(0,90,0) | move(0,-3.02,0.72)`, OL2);
  K.add('rol_lengan', DUA.map(([s]) => kotak(.06, .52, .12, s * .6, -2.8, .72, .012)).join(' | add(') + ')', HITAM);
  gulungan(K, 'terpal', 0, 3.1, 1.66, 1.5, .1, KANVAS);
  K.add('terpal_rak', DUA.map(([s]) => pipa([[s * .6, 2.97, 1.58], [s * .6, 3.18, 1.55], [s * .6, 3.2, 1.66]], .014)).join(' | add(') + ')', BESI);
  antena(K, 'antena', -.9, -.02, 1.6, 1.7);
  return K.baris;
};

/* ---------- 9. TRUK MILITER KANVAS 6×6 2,5 TON ----------
   P 6,75 × L 2,24 × T 2,8 m. Roda Ø 0,92 m; belakang tandem roda kembar. Kap membulat, kabin tertutup membulat, bak berdinding bilah kayu,
   terpal melengkung kendur di antara busur. Part: r_fl/r_fr, r_rl/r_rr, r_rl2/r_rr2 (tiap id = roda kembar) ·
   r_bak (papan belakang; engsel bawah; buka = rotation.x − sampai −1,6 → menggantung ke luar). */
PERANG_POROS['truk-militer-kanvas'] = { bak: [0, 1.2, -3.32] };
ASET['truk-militer-kanvas'] = () => {
  const K = new Rakit();
  const OL = CAT('#6c7250'), OL2 = CAT('#5d6344');
  const R = .46, YF = -2.32, YR = [1.38, 2.5];
  sasisTruk(K, OL, OL2, { R, YF, YR });
  // kap membulat menyempit ke depan + garis engsel + kisi samping
  const kap = (y, a, z1) => [y, cr([[-a, .92], [a, .92], [a * 1.02, z1 - .34], [a * .9, z1 - .1], [a * .5, z1], [0, z1 + .02], [-a * .5, z1], [-a * .9, z1 - .1], [-a * 1.02, z1 - .34]], 2, true)];
  K.add('kap', loftY([kap(-3.0, .4, 1.56), kap(-2.5, .44, 1.6), kap(-1.42, .6, 1.68)]), OL);
  K.add('kap_engsel', pipa([[0, -2.98, 1.578], [0, -2.5, 1.62], [0, -1.44, 1.7]], .012), OL2);
  DUA.forEach(([s, sd]) => {
    K.ulang(`kap_kisi${sd}`, kotak(.03, .045, .3, 0, 0, 0, 0, [0, 0, s * 28]), deret(-2.62, -1.75, 9).map(y => [s * (.455 + (y + 2.5) * .145), y, 1.24]), HITAM);
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-3.02, .78], [-2.94, 1.02], [-2.66, 1.17], [-2.3, 1.19], [-1.96, 1.1], [-1.72, .9], [-1.56, .74]], 4), .03), s > 0 ? .44 : -1.08, s > 0 ? 1.08 : -.44), OL);
    K.add(`spatbor_bibir${sd}`, pipa(cr([[-3.02, .78], [-2.94, 1.02], [-2.66, 1.17], [-2.3, 1.19], [-1.96, 1.1], [-1.72, .9], [-1.56, .74]], 2).map(([y, z]) => [s * 1.08, y, z - .012]), .018), OL2);
    K.add(`injak${sd}`, `${kotak(.32, .95, .04, s * .94, -1.1, .72, .01)}`, OL2);
    lampuDepan(K, `lampu${sd}`, s * .72, -2.88, 1.3, .095, OL2, false, .08);
    K.add(`lampu_kecil${sd}`, bola(.035, .05, .035, s * .92, -2.72, 1.22, 10), LAMPU);
  });
  // gril + pelindung batang tegak
  K.add('radiator', `${prismaY(rrect(.42, .34, .04, .12, 4).map(([x, z]) => [x, z + 1.22]), -3.04, -2.98)} | cut(${prismaY(rrect(.36, .28, .04, .09, 4).map(([x, z]) => [x, z + 1.22]), -3.2, -3.015)})`, OL);
  K.add('radiator_isi', kotak(.72, .02, .56, 0, -3.01, 1.22), HITAM);
  K.ulang('gril', silinder(.014, .66, 0, 0, 0, 'z', 8), deret(-.36, .36, 9).map(x => [x, -3.09, 1.2]), OL2);
  K.ulang('gril_palang', silinder(.018, .84, 0, 0, 0, 'x', 8), [[0, -3.09, .92], [0, -3.09, 1.2], [0, -3.09, 1.5]], OL2);
  K.add('tutup_radiator', silinder(.04, .05, 0, -2.94, 1.6, 'z', 12), BESI);
  // kabin membulat: siluet samping ∩ penampang, jendela dipotong
  kabinTruk(K, OL, OL2);
  // bak: lantai baja, papan samping berbilah, tiang, papan belakang part
  const Y0 = -.45, Y1 = 3.3, YM = (Y0 + Y1) / 2, PB = Y1 - Y0, ZB = 1.18;
  K.add('bak_lantai', `${kotak(2.2, PB, .07, 0, YM, ZB, .012)}`, OL2);
  K.ulang('bak_balok', kotak(2.0, .09, .13), deret(Y0 + .2, Y1 - .2, 6).map(y => [0, y, ZB - .1]), HITAM);
  K.ulang('lantai_papan', kotak(.2, PB - .06, .025), deret(-.94, .94, 9).map(x => [x, YM, ZB + .045]), KAYU);
  DUA.forEach(([s, sd]) => {
    K.add(`bak_sisi${sd}`, `${kotak(.05, PB, .34, s * 1.08, YM, ZB + .2)} | add(${kotak(.09, PB, .04, s * 1.08, YM, ZB + .38)})`, OL);
    K.ulang(`bak_rusuk${sd}`, kotak(.03, .07, .32), deret(Y0 + .12, Y1 - .12, 7).map(y => [s * 1.115, y, ZB + .19]), OL2);
    K.ulang(`bak_papan${sd}`, kotak(.03, PB - .05, .11), [0, 1, 2].map(i => [s * 1.06, YM, ZB + .5 + i * .16]), KAYU);
    K.ulang(`bak_tiang${sd}`, kotak(.05, .07, .52), deret(Y0 + .1, Y1 - .1, 6).map(y => [s * 1.095, y, ZB + .62]), KAYU);
    K.add(`bangku${sd}`, kotak(.34, PB - .5, .04, s * .86, YM, ZB + .5), KAYU);
    K.add(`lampu_belakang${sd}`, `${silinder(.05, .05, s * .62, 3.33, 1.02, 'y', 12)}`, LAMPU_MERAH);
    K.add(`lampu_belakang_kaki${sd}`, kotak(.05, .06, .16, s * .62, 3.28, 1.08), HITAM);
    K.ulang(`lidah_lumpur${sd}`, kotak(.46, .015, .42), [[s * .86, 3.06, .9]], KARET);
  });
  K.add('bak_depan', kotak(2.2, .05, .86, 0, Y0, ZB + .46), OL);
  K.add('r_bak_papan', `${kotak(2.12, .05, .4, 0, Y1 + .01, ZB + .21, .01)}`, OL);
  K.ulang('r_bak_rusuk', kotak(.07, .03, .38), deret(-.9, .9, 5).map(x => [x, Y1 + .045, ZB + .21]), OL2);
  K.ulang('bak_rantai', 'torus(0.03,0.009,segs=10,rings=5) | scale(1,1,1.4)', DUA.flatMap(([s]) => deret(0, 1, 6).map(u => [s * 1.07, Y1 + .05, ZB + .4 + u * .28])), BESI, deret(0, 11, 12).map(i => [90, 0, (i % 2) * 90]));
  // terpal: penampang busur tapal kuda, mengempis di antara busur; dalamnya berongga
  const busur = (k, turun) => [[-1.12 * k, ZB + .55]].concat(cr([[-1.12 * k, ZB + 1.02], [-1.09 * k, ZB + 1.3], [-.9 * k, ZB + 1.52 - turun], [-.5 * k, ZB + 1.63 - turun], [0, ZB + 1.66 - turun], [.5 * k, ZB + 1.63 - turun], [.9 * k, ZB + 1.52 - turun], [1.09 * k, ZB + 1.3], [1.12 * k, ZB + 1.02]], 2), [[1.12 * k, ZB + .55]]);
  const yb = deret(Y0 - .03, Y1 + .03, 6), aras = [];
  yb.forEach((y, i) => {
    aras.push([y, busur(1, 0)]);
    if (i < yb.length - 1) [.18, .5, .82].forEach((u, j) => aras.push([y + (yb[i + 1] - y) * u, busur(j === 1 ? .972 : .982, j === 1 ? .05 : .032)]));
  });
  K.add('terpal', `${loftY(aras)} | cut(${loftY([[Y0 + .06, busur(.93, .1).map(([x, z]) => [x, z < ZB + .6 ? ZB : z])], [Y1 + .5, busur(.93, .1).map(([x, z]) => [x, z < ZB + .6 ? ZB : z])]])})`, KANVAS);
  yb.forEach((y, i) => { if (i && i < yb.length - 1) K.add('terpal_busur', pipa(busur(1.004, -.004).map(([x, z]) => [x, y, z]), .02), KANVAS_TUA); });
  K.ulang('terpal_tali', pipa([[0, 0, 0], [.0, .05, -.24]], .009), DUA.flatMap(([s]) => yb.slice(0, 5).flatMap(y => [[s * 1.125, y + .25, ZB + .58], [s * 1.125, y + .5, ZB + .58]])), TALI);
  // tirai belakang tergulung setengah + ikatan
  gulungan(K, 'tirai', 0, Y1 + .06, ZB + 1.32, 1.8, .075, KANVAS_TUA);
  K.ulang('tirai_tepi', kotak(.2, .03, .74), [[-.98, Y1 + .03, ZB + .92], [.98, Y1 + .03, ZB + .92]], KANVAS_TUA);
  // samping: tangki, peti alat, ban serep, jeriken
  K.add('tangki', `${prismaY(rrect(.17, .19, .06, .06, 4).map(([x, z]) => [x + .86, z + .8]), -.25, .62)}`, OL);
  K.ulang('tangki_sabuk', kotak(.37, .04, .41, 0, 0, 0, .02), [[.86, -.05, .8], [.86, .42, .8]], HITAM);
  K.add('peti', `${kotak(.36, .7, .34, -.86, .2, .82, .02)} | add(${kotak(.38, .72, .03, -.86, .2, 1.0)})`, OL2);
  K.ulang('peti_kunci', kotak(.03, .05, .08), [[-1.055, 0, .95], [-1.055, .4, .95]], BESI);
  jeriken(K, 'jeriken', .93, -.8, .98, OL2);
  alatSamping(K, 'alat', -1, -1.13, 1.2, 1.36);
  return K.baris;
};

// sasis truk 6×6: balok rangka, gandar, per, poros, bemper, roda (dipakai juga oleh truk-bangkai lewat o.hangus)
function sasisTruk(K, OL, OL2, { R, YF, YR, hangus = false, bahan = HITAM }) {
  K.add('rangka', DUA.map(([s]) => kotak(.09, 6.1, .2, s * .42, .15, .86)).join(' | add(') + ')', bahan);
  K.ulang('rangka_silang', kotak(.8, .1, .14), [-2.75, -1.5, -.2, .9, 1.94, 3.1].map(y => [0, y, .86]), bahan);
  [YF, ...YR].forEach((y, i) => gandar(K, `gandar${i}`, y, R, i ? 1.7 : 1.5, .17));
  K.add('poros', `${silinder(.04, 3.4, 0, -.3, .62, 'y', 10)} | add(${kotak(.36, .5, .3, 0, -.35, .7, .05)}) | add(${kotak(.4, 1.0, .34, 0, -2.0, .82, .05)})`, bahan);
  DUA.forEach(([s, sd]) => {
    perDaun(K, `per_depan${sd}`, s * .52, YF, .6, 1.1, .08);
    perDaun(K, `per_belakang${sd}`, s * .52, (YR[0] + YR[1]) / 2, .62, 1.3, .1);
    kait(K, `kait_depan${sd}`, s * .42, -3.28, .84, -1);
    const o = { cat: OL, tanpaBan: hangus, z: R, part: !hangus };
    rodaBan(K, s < 0 ? 'fl' : 'fr', s, s * .84, YF, R, .21, o);
    YR.forEach((y, i) => [.74, .99].forEach(x => rodaBan(K, `${s < 0 ? 'rl' : 'rr'}${i ? 2 : ''}`, s, s * x, y, R, .21, { ...o, kembang: 16 })));
  });
  K.add('bemper', `${kotak(2.1, .1, .2, 0, -3.26, .86, .025)} | add(${kotak(.09, .3, .16, -.42, -3.1, .86)}) | add(${kotak(.09, .3, .16, .42, -3.1, .86)})`, OL);
  K.add('winch', `${bubut([[0, -.3], [.11, -.3], [.11, -.26], [.07, -.25], [.07, .25], [.11, .26], [.11, .3], [0, .3]], 16)} | rot(0,90,0) | move(0,-3.13,0.98)`, BESI);
  K.add('knalpot', `${bubut([[0, -.4], [.08, -.4], [.1, -.34], [.1, .34], [.08, .4], [0, .4]], 16)} | rot(90,0,0) | move(-0.62,-0.75,0.66) | add(${pipa([[-.62, -.35, .66], [-.62, .75, .66], [-.98, .92, .6]], .032)})`, BAJA_TUA);
}

function kabinTruk(K, OL, OL2, { hangus = false } = {}) {
  const sisi = cr([[-1.46, .92], [-1.46, 1.66], [-1.3, 1.72], [-1.12, 2.2], [-1.0, 2.3], [-.6, 2.35], [-.56, 2.3], [-.5, 1.7], [-.5, .92]], 1);
  const potong = cr([[0, .92], [.98, .92], [1.0, 1.3], [1.0, 1.7], [.94, 2.08], [.84, 2.25], [.6, 2.33], [0, 2.36], [-.6, 2.33], [-.84, 2.25], [-.94, 2.08], [-1.0, 1.7], [-1.0, 1.3], [-.98, .92]], 2, true);
  K.temp('kabin', `${prismaX(sisi, -1.1, 1.1)} | intersect(${prismaY(potong, -2, 0)})`);
  K.temp('rongga', `${prismaX([[-1.38, .98], [-1.38, 1.62], [-1.22, 1.72], [-1.05, 2.2], [-.62, 2.26], [-.56, 1.7], [-.56, .98]], -.96, .96)} | intersect(${prismaY(potong.map(([x, z]) => [x * .945, .98 + (z - .92) * .93]), -2.2, .2)})`);
  const kacaDepan = s => prismaY(s > 0 ? [[.05, 1.76], [.84, 1.76], [.78, 2.17], [.05, 2.19]] : [[-.84, 1.76], [-.05, 1.76], [-.05, 2.19], [-.78, 2.17]], -1.6, -1.0);
  K.temp('jendela', `${prismaX([[-1.16, 1.72], [-1.02, 2.14], [-.72, 2.17], [-.68, 1.72]], -1.4, 1.4)} | add(${kacaDepan(1)}) | add(${kacaDepan(-1)}) | add(${prismaY(rrect(.42, .15, .05, .05, 3).map(([x, z]) => [x, z + 1.98]), -.7, 0)})`);
  K.add('kabin', '_kabin | cut(_rongga) | cut(_jendela)', OL);
  if (!hangus) K.add('kabin_kaca', '_kabin | intersect(_jendela) | cut(_rongga)', KACA);
  // garis pintu, engsel, gagang, spion, talang, jok, setir
  DUA.forEach(([s, sd]) => {
    if (hangus) return;
    K.add(`pintu_garis${sd}`, `${kotak(.012, .014, .74, s * 1.003, -1.22, 1.32)} | add(${kotak(.012, .014, .74, s * 1.003, -.62, 1.32)}) | add(${kotak(.012, .6, .014, s * .99, -.92, .97)})`, HITAM);
    K.ulang(`pintu_engsel${sd}`, silinder(.02, .09, 0, 0, 0, 'z', 8), [[s * 1.01, -1.24, 1.15], [s * 1.01, -1.24, 1.55]], OL2);
    K.add(`pintu_gagang${sd}`, kotak(.03, .13, .03, s * 1.02, -.72, 1.5), BESI);
    K.add(`spion${sd}`, `${pipa([[s * .98, -1.28, 1.68], [s * 1.2, -1.36, 1.74], [s * 1.2, -1.36, 1.95]], .012)} | add(${kotak(.15, .025, .2, s * 1.2, -1.375, 1.95, .01)})`, HITAM);
    K.add(`wiper${sd}`, kotak(.014, .014, .3, s * .42, -1.33, 1.92, 0, [-18, s * 35, 0]), HITAM);
  });
  if (hangus) return;
  K.add('dasbor', kotak(1.7, .16, .2, 0, -1.28, 1.6, .03), OL2);
  K.add('bangku_kabin', `${kotak(1.7, .4, .14, 0, -.8, 1.36, .04)} | add(${kotak(1.7, .1, .5, 0, -.62, 1.66, .03)})`, KULIT);
  setir(K, 'setir', .45, -1.05, 1.68, .2, -50);
}

/* ---------- 10. AMBULANS LAPANGAN 1940-an ----------
   P 4,95 × L 1,96 × T 2,3 m, jarak sumbu 3,05 m, roda Ø 0,9 m. Badan kotak membulat menyatu dengan kabin, TANPA lambang apa pun:
   fungsinya kebaca dari tandu di dalam dan di atap. Part: roda r_fl/r_fr/r_rl/r_rr ·
   r_pintul / r_pintur = pintu belakang ganda (engsel sisi luar; buka l: rotation.y + sampai +1,9; r: − sampai −1,9). */
PERANG_POROS['ambulans-lapangan'] = { pintul: [-.86, 1.5, -2.36], pintur: [.86, 1.5, -2.36] };
ASET['ambulans-lapangan'] = () => {
  const K = new Rakit();
  const AB = CAT('#868b6c', .65), AB2 = CAT('#74795c', .65);
  const R = .45, YF = -1.55, YR = 1.45, TX = .79;
  K.add('rangka', DUA.map(([s]) => kotak(.08, 4.5, .15, s * .4, .1, .66)).join(' | add(') + ')', HITAM);
  K.ulang('rangka_silang', kotak(.8, .08, .1), [-2.0, -.8, .5, 2.2].map(y => [0, y, .66]), HITAM);
  gandar(K, 'gandar_depan', YF, R, 1.5, .15);
  gandar(K, 'gandar_belakang', YR, R, 1.5, .17);
  K.add('poros', `${silinder(.035, 2.6, 0, .1, .5, 'y', 10)} | add(${kotak(.38, .9, .3, 0, -1.3, .66, .05)})`, HITAM);
  K.add('knalpot', `${bubut([[0, -.35], [.07, -.35], [.085, -.3], [.085, .3], [.07, .35], [0, .35]], 14)} | rot(90,0,0) | move(-0.55,0.3,0.55) | add(${pipa([[-.55, .65, .55], [-.55, 2.2, .55], [-.6, 2.45, .5]], .028)})`, BAJA_TUA);
  // badan: siluet samping ∩ penampang ∩ denah
  const sisi = cr([[-.98, .78], [-.98, 1.42], [-.9, 1.5], [-.64, 2.06], [-.5, 2.2], [-.2, 2.27], [.8, 2.3], [2.0, 2.28], [2.3, 2.2], [2.38, 2.05], [2.4, 1.4], [2.4, .72], [-.6, .72]], 2, true);
  const potong = cr([[0, .7], [.9, .7], [.97, .85], [.98, 1.4], [.95, 1.9], [.86, 2.16], [.62, 2.28], [0, 2.32], [-.62, 2.28], [-.86, 2.16], [-.95, 1.9], [-.98, 1.4], [-.97, .85], [-.9, .7]], 2, true);
  K.temp('badan', `${prismaX(sisi, -1.1, 1.1)} | intersect(${prismaY(potong, -2, 3)}) | intersect(${prismaZ(rrect(.98, 2.4, .1, .14, 4), 0, 3)})`);
  K.temp('ruang', `${prismaX([[-.86, .84], [-.86, 1.44], [-.52, 2.06], [-.3, 2.18], [2.6, 2.18], [2.6, .84]], -.89, .89)} | intersect(${prismaY(rrect(.855, .605, .04, .04, 3).map(([x, z]) => [x, z + 1.465]), -2, 3)})`);
  const kd = s => prismaY(s > 0 ? [[.04, 1.52], [.82, 1.52], [.74, 2.04], [.04, 2.08]] : [[-.82, 1.52], [-.04, 1.52], [-.04, 2.08], [-.74, 2.04]], -1.4, -.4);
  K.temp('jendela', `${kd(1)} | add(${kd(-1)}) | add(${prismaX([[-.76, 1.5], [-.5, 2.02], [.06, 2.02], [.06, 1.5]], -1.4, 1.4)}) | add(${prismaX(rrect(.17, .15, .04, .04, 3).map(([y, z]) => [y + .72, z + 1.78]), -1.4, 1.4)})`);
  const arch = `${silinder(.56, 3, 0, YR, R + .02, 'x', 32)}`;
  K.add('badan', `_badan | cut(_ruang) | cut(_jendela) | cut(${arch})`, AB);
  K.add('kaca', `_badan | intersect(_jendela) | cut(_ruang)`, KACA);
  // rusuk bodi, lis, talang, garis pintu kabin
  DUA.forEach(([s, sd]) => {
    K.ulang(`lis${sd}`, kotak(.018, 2.15, .035, 0, 0, 0, .005), [[s * .985, 1.32, 1.42]], AB2);
    K.ulang(`rusuk${sd}`, kotak(.016, .03, .62), [1.05, 1.95].map(y => [s * .985, y, 1.72]), AB2);
    K.add(`talang${sd}`, pipa([[s * .9, -.55, 2.12], [s * .91, 0, 2.15], [s * .91, 2.2, 2.15]], .014), AB2);
    K.add(`pintu_garis${sd}`, `${kotak(.012, .014, .7, s * .985, -.8, 1.16)} | add(${kotak(.012, .014, 1.24, s * .98, .15, 1.45)}) | add(${kotak(.012, .95, .014, s * .982, -.33, .84)})`, HITAM);
    K.add(`pintu_gagang${sd}`, kotak(.03, .13, .03, s * 1.0, .02, 1.36), BESI);
    K.ulang(`pintu_engsel${sd}`, silinder(.02, .09, 0, 0, 0, 'z', 8), [[s * .99, -.82, 1.0], [s * .99, -.82, 1.36]], AB2);
    K.add(`spion${sd}`, `${pipa([[s * .95, -.82, 1.5], [s * 1.16, -.9, 1.56], [s * 1.16, -.9, 1.76]], .012)} | add(${kotak(.14, .025, .19, s * 1.16, -.915, 1.76, .01)})`, HITAM);
    K.add(`wiper${sd}`, kotak(.014, .014, .28, s * .36, -.86, 1.68, 0, [-26, s * 38, 0]), HITAM);
    // spatbor depan bulat menyatu papan injak; lengkung roda belakang
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-2.22, .66], [-2.18, .92], [-1.94, 1.1], [-1.55, 1.14], [-1.18, 1.04], [-.96, .82], [-.8, .66]], 4), .035), s > 0 ? .42 : -1.0, s > 0 ? 1.0 : -.42), AB);
    K.add(`spatbor_bibir${sd}`, pipa(cr([[-2.22, .66], [-2.18, .92], [-1.94, 1.1], [-1.55, 1.14], [-1.18, 1.04], [-.96, .82], [-.8, .66]], 2).map(([y, z]) => [s * 1.0, y, z - .014]), .02), AB2);
    K.add(`injak${sd}`, `${kotak(.22, 1.55, .04, s * .92, .02, .64, .01)}`, AB2);
    K.add(`lengkung${sd}`, prismaX(pita(lingkar(24, .58, (a, b) => [YR + a, R + .02 + b]).filter(([, z]) => z > .68).sort((a, b) => a[0] - b[0]), .03), s > 0 ? .6 : -1.02, s > 0 ? 1.02 : -.6), AB2);
    K.add(`sumur_roda${sd}`, `${kotak(.02, 1.1, .5, s * .58, YR, .82)}`, HITAM);
    lampuDepan(K, `lampu${sd}`, s * .7, -2.1, 1.24, .1, AB2, false, .1);
    K.add(`lampu_sein${sd}`, bola(.03, .045, .03, s * .7, -1.75, 1.2, 10), LAMPU);
    rodaBan(K, s < 0 ? 'fl' : 'fr', s, s * TX, YF, R, .22, { cat: AB });
    rodaBan(K, s < 0 ? 'rl' : 'rr', s, s * TX, YR, R, .22, { cat: AB });
    perDaun(K, `per_depan${sd}`, s * .48, YF, .54, .95, .07);
    perDaun(K, `per_belakang${sd}`, s * .48, YR, .54, 1.1, .07);
    // pintu belakang (part)
    const id = `r_pintu${sd}`, x = s * .435;
    K.add(`${id}_daun`, `${kotak(.85, .04, 1.2, x, 2.4, 1.46, .01)} | cut(${kotak(.44, .2, .34, x, 2.4, 1.78, .03)})`, AB);
    K.add(`${id}_bingkai`, `${kotak(.7, .02, .035, x, 2.428, 1.36)} | add(${kotak(.7, .02, .035, x, 2.428, 1.02)})`, AB2);
    K.add(`${id}_kaca`, kotak(.44, .012, .34, x, 2.4, 1.78), KACA);
    K.add(`${id}_gagang`, `${pipa([[s * .09, 2.42, 1.3], [s * .09, 2.47, 1.3], [s * .09, 2.47, 1.5], [s * .09, 2.42, 1.5]], .012)}`, BESI);
    K.ulang(`engsel_belakang${sd}`, silinder(.024, .1, 0, 0, 0, 'z', 10), [[s * .875, 2.42, 1.05], [s * .875, 2.42, 1.85]], AB2);
    K.add(`lampu_belakang${sd}`, `${bubutY([[0, -.03], [.05, -.03], [.05, .02], [0, .02]], s * .82, 2.47, .78, 14)}`, LAMPU_MERAH);
  });
  // kap membulat + gril berkisi + pelindung
  const kap = (y, a, z1) => [y, cr([[-a, .8], [a, .8], [a * 1.02, z1 - .3], [a * .9, z1 - .09], [a * .5, z1], [0, z1 + .015], [-a * .5, z1], [-a * .9, z1 - .09], [-a * 1.02, z1 - .3]], 2, true)];
  K.add('kap', loftY([kap(-2.12, .38, 1.36), kap(-1.6, .46, 1.42), kap(-.95, .66, 1.48)]), AB);
  K.add('kap_engsel', pipa([[0, -2.1, 1.372], [0, -1.6, 1.432], [0, -.97, 1.492]], .011), AB2);
  DUA.forEach(([s, sd]) => K.ulang(`kap_kisi${sd}`, kotak(.03, .04, .22, 0, 0, 0, 0, [0, 0, s * 26]), deret(-1.75, -1.15, 7).map(y => [s * (.47 + (y + 1.6) * .3), y, 1.2]), HITAM));
  K.add('gril', `${prismaY(rrect(.42, .32, .05, .12, 4).map(([x, z]) => [x, z + 1.05]), -2.17, -2.1)} | cut(${prismaY(rrect(.35, .25, .04, .08, 4).map(([x, z]) => [x, z + 1.05]), -2.3, -2.13)})`, AB2);
  K.add('gril_isi', kotak(.7, .02, .5, 0, -2.125, 1.05), HITAM);
  K.ulang('gril_bilah', kotak(.025, .05, .5), deret(-.29, .29, 9).map(x => [x, -2.15, 1.05]), AB);
  K.add('bemper', `${kotak(1.9, .09, .18, 0, -2.4, .7, .03)} | add(${kotak(.08, .3, .12, -.4, -2.25, .68)}) | add(${kotak(.08, .3, .12, .4, -2.25, .68)})`, AB2);
  DUA.forEach(([s, sd]) => kait(K, `kait${sd}`, s * .4, -2.44, .72, -1));
  // dalam: lantai, sekat, 2 rak bertandu, kotak obat, jok, setir
  K.add('lantai', kotak(1.76, 3.2, .05, 0, .78, .84), HITAM);
  const tandu = (n, x, y, z) => {
    K.add(`${n}_kain`, `${kotak(.5, 1.75, .035, x, y, z, .01)}`, M('canvas', hex('#cfc6a4'), .95));
    K.add(`${n}_gagang`, `${silinder(.022, 2.2, x - .26, y, z, 'y', 10)} | add(${silinder(.022, 2.2, x + .26, y, z, 'y', 10)})`, GAGANG);
    K.add(`${n}_bantal`, `${kotak(.38, .26, .09, x, y - .7, z + .06, .035)}`, M('canvas', hex('#e4dcc4'), .95));
  };
  DUA.forEach(([s, sd]) => {
    tandu(`tandu_bawah${sd}`, s * .52, 1.2, 1.08);
    tandu(`tandu_atas${sd}`, s * .52, 1.2, 1.62);
    K.ulang(`rak${sd}`, kotak(.62, .04, .04), [.35, 2.05].flatMap(y => [[s * .55, y, 1.04], [s * .55, y, 1.58]]), BESI);
  });
  K.add('rak_tiang', DUA.flatMap(([s]) => [.35, 2.05].map(y => silinder(.02, 1.3, s * .22, y, 1.5, 'z', 8))).join(' | add(') + ')'.repeat(3), BESI);
  jok(K, 'jok_kiri', -.45, -.28, 1.14, .5, KULIT);
  jok(K, 'jok_kanan', .45, -.28, 1.14, .5, KULIT);
  K.add('dasbor', kotak(1.6, .14, .2, 0, -.78, 1.36, .03), AB2);
  setir(K, 'setir', .45, -.5, 1.44, .2, -50);
  // atap: 2 kipas, rel, tandu cadangan terlipat; sisi: ban serep & kotak P3K polos; belakang: pijakan
  K.ulang('kipas_atap', bubut([[0, 0], [.13, 0], [.13, .05], [.16, .05], [.16, .08], [.08, .12], [0, .12]], 18), [[0, .55, 2.29], [0, 1.85, 2.28]], AB2);
  DUA.forEach(([s, sd]) => {
    K.add(`rel_atap${sd}`, pipa([[s * .55, .2, 2.28], [s * .55, .2, 2.38], [s * .55, 2.1, 2.38], [s * .55, 2.1, 2.27]], .016), AB2);
    K.ulang(`tandu_lipat${sd}`, `${silinder(.024, 2.2, -.05, 0, 0, 'y', 10)} | add(${silinder(.024, 2.2, .05, 0, 0, 'y', 10)})`, [[s * .36, 1.15, 2.42]], GAGANG);
    K.add(`tandu_lipat_kain${sd}`, `${bubut([[0, -.85], [.055, -.85], [.075, -.8], [.075, .8], [.055, .85], [0, .85]], 12)} | rot(90,0,0) | move${P(s * .36, 1.15, 2.45)}`, M('canvas', hex('#cfc6a4'), .95));
    K.ulang(`tandu_lipat_sabuk${sd}`, 'cyl(0.085,0.04,segs=12,axis=y)', [[s * .36, .6, 2.45], [s * .36, 1.7, 2.45]], KULIT);
  });
  K.ulang('rak_atap', kotak(1.14, .04, .03), [[0, .5, 2.38], [0, 1.8, 2.38]], AB2);
  K.add('pijakan_belakang', `${kotak(1.3, .3, .04, 0, 2.56, .58, .01)} | add(${kotak(.05, .3, .14, -.5, 2.45, .63)}) | add(${kotak(.05, .3, .14, .5, 2.45, .63)})`, AB2);
  K.add('serep_ban', `${bubut([[.25, -.09], [.36, -.11], [.43, -.08], [.45, 0], [.43, .08], [.36, .11], [.25, .09], [.25, -.09]], 28)} | rot(0,90,0) | move(1.0,0.5,1.02)`, KARET);
  K.add('serep_pelek', `${bubut([[0, 0], [.14, .02], [.21, -.04], [.26, -.06], [.26, .06], [.22, .06], [.12, .07], [0, .07]], 22)} | rot(0,90,0) | move(1.02,0.5,1.02)`, AB);
  jeriken(K, 'jeriken', -.92, .3, .88, AB2);
  return K.baris;
};

/* ---------- 11. MOTOR + SESPAN 1940-an ----------
   P 2,4 × L 1,75 × T 1,1 m. Motor di x = −0,5, sespan di sisi +x; roda jari-jari Ø 0,68 m.
   Part: r_setang (garpu + setang + lampu + spatbor depan; belok = rotation.y ±0,35) · r_fc (roda depan, anak setang) · r_rc (roda belakang) ·
   r_rr (roda sespan). Roda: rotation.x. */
PERANG_POROS['motor-gandeng'] = { setang: [-.5, .8, .42], fc: [-.5, .34, .74], rc: [-.5, .34, -.68], rr: [.74, .34, -.52] };
PERANG_ANAK['motor-gandeng'] = { fc: 'setang' };
ASET['motor-gandeng'] = () => {
  const K = new Rakit();
  const CT = CAT('#6f7358', .6), CT2 = CAT('#5c604a', .6), LOGAM = M('chrome', hex('#9ea3a4'), .4, .6);
  const X = -.5, R = .34;
  const roda = (id, x, y) => {
    K.add(`r_${id}_ban`, `${bubut([[.255, -.045], [.3, -.056], [.332, -.035], [.34, 0], [.332, .035], [.3, .056], [.255, .045], [.255, -.045]], 34)} | rot(0,90,0) | move${P(x, y, R)}`, KARET);
    K.ulang(`r_${id}_kembang`, kotak(.075, .035, .018), lingkar(26, .334, (a, b) => [x, y + a, R + b]), KARET, lingkar(26, 1, (a, b, t) => [(t * 180) / Math.PI - 90, 0, 0]));
    K.add(`r_${id}_pelek`, `${bubut([[.238, -.042], [.262, -.046], [.262, .046], [.238, .042], [.238, -.042]], 34)} | rot(0,90,0) | move${P(x, y, R)}`, CT);
    K.ulang(`r_${id}_jari`, 'cyl(0.005,0.2,segs=5)', lingkar(20, .148, (a, b, t, i) => [x + (i % 2 ? .018 : -.018), y + a, R + b]), LOGAM, lingkar(20, 1, (a, b, t, i) => [(t * 180) / Math.PI - 90 + (i % 4 < 2 ? 9 : -9), 0, 0]));
    K.add(`r_${id}_naf`, bubutX([[0, -.07], [.03, -.07], [.034, -.045], [.075, -.04], [.075, .04], [.034, .045], [.03, .07], [0, .07]], 1, x, y, R, 18), CT2);
  };
  roda('fc', X, -.74);
  roda('rc', X, .68);
  roda('rr', .74, .52);
  // spatbor: pita melengkung dengan bibir membulat
  const spat = (n, x, y, a0, a1, w, R2 = .4) => {
    const g = deret(a0, a1, 13).map(a => [y + R2 * Math.cos((a * Math.PI) / 180), R + R2 * Math.sin((a * Math.PI) / 180)]);
    K.add(n, prismaX(pita(g, .012), x - w / 2, x + w / 2), CT);
    [-1, 1].forEach(s => K.add(`${n}_bibir`, pipa(g.map(([yy, zz]) => [x + (s * w) / 2, yy, zz - .008]), .012), CT));
  };
  // garpu + setang (part)
  spat('r_setang_spatbor', X, -.74, 175, 30, .15);
  DUA.forEach(([s]) => {
    K.add('r_setang_garpu', `${pipa([[X + s * .085, -.74, .34], [X + s * .085, -.56, .66], [X + s * .085, -.44, .88]], .022)}`, CT2);
    K.add('r_setang_selubung', `${pipa([[X + s * .085, -.63, .535], [X + s * .085, -.5, .77]], .032)}`, CT);
    K.add('r_setang_gagang', `${pipa([[X + s * .02, -.4, .93], [X + s * .16, -.38, .98], [X + s * .28, -.3, 1.0], [X + s * .4, -.14, .97]], .013)}`, HITAM);
    K.add('r_setang_karet', `${pipa([[X + s * .355, -.2, .978], [X + s * .41, -.125, .967]], .021)}`, KARET);
    K.add('r_setang_tuas', `${pipa([[X + s * .32, -.27, .985], [X + s * .41, -.2, .95]], .008)}`, LOGAM);
  });
  K.add('r_setang_mahkota', `${kotak(.24, .07, .04, X, -.43, .9, .012, [-27, 0, 0])} | add(${kotak(.24, .07, .03, X, -.52, .74, .01, [-27, 0, 0])})`, CT2);
  lampuDepan(K, 'r_setang_lampu', X, -.6, .8, .092, CT2, false);
  K.add('r_setang_kabel', pipa([[X + .2, -.36, .98], [X + .16, -.5, .9], [X + .1, -.45, .74]], .007), HITAM);
  // rangka pipa
  DUA.forEach(([s]) => K.add('rangka', pipa([[X + s * .04, -.4, .74], [X + s * .11, -.3, .3], [X + s * .11, .2, .26], [X + s * .09, .68, .34]], .017), CT2));
  K.add('rangka_atas', `${pipa([[X, -.4, .8], [X, -.1, .72], [X, .22, .6], [X, .3, .4]], .02)} | add(${silinder(.036, .16, X, -.41, .81, 'z', 14)})`, CT2);
  DUA.forEach(([s]) => K.add('rangka_belakang', pipa([[X + s * .02, .2, .6], [X + s * .09, .5, .58], [X + s * .09, .68, .36]], .014), CT2));
  // tangki tetes air
  const oval = (a, z0, z1, n = 18) => lingkar(n, 1, (c, s) => [X + a * Math.sign(c) * Math.abs(c) ** .8, (z0 + z1) / 2 + ((z1 - z0) / 2) * Math.sign(s) * Math.abs(s) ** .8]);
  K.add('tangki', loftY([[-.38, oval(.05, .76, .84)], [-.35, oval(.11, .7, .9)], [-.24, oval(.145, .66, .925)], [-.08, oval(.14, .66, .9)], [.08, oval(.1, .68, .83)], [.16, oval(.04, .7, .77)]]), CT);
  K.add('tangki_tutup', `${silinder(.034, .025, X, -.2, .93, 'z', 14)}`, LOGAM);
  K.ulang('tangki_lutut', kotak(.012, .16, .09, 0, 0, 0, .004), [[X - .143, -.1, .78], [X + .143, -.1, .78]], KARET);
  // mesin dua silinder mendatar + girboks + poros
  K.add('mesin', `${bubut([[0, -.19], [.12, -.19], [.145, -.15], [.15, .1], [.13, .2], [0, .2]], 22)} | rot(90,0,0) | move${P(X, -.1, .4)}`, LOGAM);
  K.add('mesin_atas', `${kotak(.16, .3, .12, X, -.06, .54, .03)} | add(${kotak(.2, .22, .24, X, .22, .42, .04)})`, LOGAM);
  DUA.forEach(([s]) => {
    K.add('silinder', silinder(.05, .2, X + s * .23, -.14, .42, 'x', 14), BAJA_TUA);
    K.ulang('sirip', `${prismaY(rrect(.012, .085, .003, .003, 1), -.075, .075)}`, deret(.17, .31, 7).map(d => [X + s * d, -.14, .42]), LOGAM);
    K.add('kepala', `${kotak(.07, .17, .17, X + s * .345, -.14, .42, .03)}`, LOGAM);
    K.add('karburator', `${silinder(.03, .1, X + s * .24, -.02, .5, 'y', 10)}`, LOGAM);
    K.add('knalpot_pipa', pipa([[X + s * .28, -.22, .38], [X + s * .27, -.3, .3], [X + s * .22, -.2, .2], [X + s * .19, .2, .18]], .02), BAJA_TUA);
    K.add('knalpot', `${bubut([[0, 0], [.02, 0], [.045, .08], [.045, .52], [.025, .58], [.012, .7], [0, .7]], 14)} | rot(-90,0,0) | move${P(X + s * .19, .18, .185)}`, BAJA_TUA);
    K.add('pijakan', `${silinder(.014, .12, X + s * .22, .06, .27, 'x', 8)} | add(${kotak(.1, .06, .02, X + s * .26, .06, .285, .005)})`, KARET);
    // tas samping kulit + sabuk
    K.add('tas', `${kotak(.12, .32, .26, X + s * .17, .72, .58, .03)} | add(${kotak(.135, .33, .1, X + s * .17, .72, .67, .02)})`, KULIT);
    K.ulang('tas_sabuk', kotak(.142, .03, .24), [[X + s * .17, .64, .59], [X + s * .17, .8, .59]], HITAM);
  });
  // 2 sadel berpegas
  const sadel = (n, y, z) => {
    K.add(n, `${prismaZ(cr([[0, -.17], [.05, -.13], [.075, 0], [.13, .08], [.13, .14], [0, .165], [-.13, .14], [-.13, .08], [-.075, 0], [-.05, -.13]], 3, true).map(([a, b]) => [X + a, y + b]), z - .03, z + .03)} | bevel(sharp,0.012)`, KULIT);
    K.ulang(`${n}_pegas`, 'torus(0.022,0.006,segs=12,rings=5)', DUA.flatMap(([s]) => [0, 1, 2, 3].map(i => [X + s * .085, y + .1, z - .05 - i * .016])), LOGAM);
  };
  sadel('sadel_depan', .16, .72);
  sadel('sadel_belakang', .56, .8);
  K.add('sadel_tiang', `${pipa([[X, .48, .6], [X, .56, .7]], .016)} | add(${kotak(.2, .2, .02, X, .6, .7, .005)})`, CT2);
  K.add('pegangan_penumpang', pipa([[X - .12, .4, .76], [X - .12, .37, .84], [X + .12, .37, .84], [X + .12, .4, .76]], .01), HITAM);
  spat('spatbor_belakang', X, .68, 150, -5, .16);
  K.add('lampu_belakang', silinder(.028, .03, X, 1.06, .56, 'y', 12), LAMPU_MERAH);
  K.add('standar', pipa([[X - .1, .22, .27], [X - .22, .34, .14], [X - .24, .36, .06]], .012), HITAM);
  // sespan: badan perahu dari loft, kokpit dipotong, bibir berlapis
  const XS = .2, bagian = (a, z0, z1, e = .62) => lingkar(24, 1, (c, s) => [XS + a * Math.sign(c) * Math.abs(c) ** e, (z0 + z1) / 2 + ((z1 - z0) / 2) * Math.sign(s) * Math.abs(s) ** e]);
  K.temp('sespan', loftY([[-1.02, bagian(.05, .5, .6)], [-.98, bagian(.13, .42, .66)], [-.82, bagian(.2, .33, .74)], [-.5, bagian(.27, .27, .83)], [-.1, bagian(.31, .25, .88)], [.4, bagian(.31, .25, .88)], [.72, bagian(.27, .28, .84)], [.88, bagian(.21, .34, .76)], [.92, bagian(.12, .42, .68)]]));
  const kokpit = cr([[-.2, -.34], [0, -.38], [.2, -.34], [.235, -.1], [.22, .3], [0, .34], [-.22, .3], [-.235, -.1]], 3, true).map(([a, b]) => [XS + a, b]);
  K.add('sespan_badan', `_sespan | cut(${prismaZ(kokpit, .36, 1.2)})`, CT);
  K.add('sespan_dalam', prismaZ(kokpit.map(([a, b]) => [XS + (a - XS) * .985, b * .985]), .35, .375), HITAM);
  K.add('sespan_bibir', `tube(${titik3(kokpit.concat([kokpit[0]]).map(([a, b]) => [a, b, .875 - .06 * Math.max(0, (Math.abs(a - XS) - .1) / .13) ** 2]))}, r=0.022)`, KULIT);
  K.add('sespan_jok', `${kotak(.4, .34, .12, XS, .12, .46, .04)} | add(${kotak(.4, .1, .4, XS, .27, .68, .04, [-10, 0, 0])})`, KULIT);
  K.add('sespan_lis', `_sespan | intersect(${kotak(2, 3, .03, 0, 0, .57)}) | move${P(-XS, 0, 0)} | scale(1.03,1.006,1) | move${P(XS, 0, 0)}`, CT2);
  K.add('sespan_garis', `_sespan | intersect(${kotak(2, .02, 2, XS, .5, .5)}) | move${P(-XS, 0, -.57)} | scale(1.02,1,1.02) | move${P(XS, 0, .57)}`, CT2);
  pegangan(K, 'sespan_pegangan', [XS - .1, -.42, .84], [XS + .1, -.42, .84], [0, -.03, .08], .012, HITAM);
  // rangka penghubung + roda sespan + spatbor + lampu
  K.add('rangka_sespan', `${pipa([[X + .1, -.28, .3], [.1, -.4, .24], [.46, -.4, .24], [.52, -.2, .24], [.52, .7, .26], [X + .1, .7, .3]], .02)}`, CT2);
  K.add('rangka_sespan_palang', `${pipa([[X + .1, .1, .27], [.52, .1, .24]], .018)} | add(${pipa([[.5, .52, .28], [.74, .52, .34]], .026)}) | add(${pipa([[X + .04, -.36, .66], [.0, -.42, .34]], .014)})`, CT2);
  spat('spatbor_sespan', .74, .52, 172, 8, .16);
  K.add('spatbor_sespan_kaki', `${pipa([[.5, .2, .27], [.6, .16, .5], [.7, .16, .52]], .012)} | add(${pipa([[.5, .7, .27], [.6, .86, .5], [.7, .87, .52]], .012)})`, CT2);
  lampuDepan(K, 'lampu_sespan', .74, .42, .8, .045, CT2, false, .03);
  // ban serep di ekor sespan, jeriken, gulungan selimut, senapan mesin di hidung
  K.add('serep_ban', `${bubut([[.25, -.045], [.3, -.056], [.332, -.035], [.34, 0], [.332, .035], [.3, .056], [.25, .045], [.25, -.045]], 30)} | rot(14,0,0) | move${P(XS, .72, .9)}`, KARET);
  K.add('serep_pelek', `${bubut([[.232, -.04], [.262, -.04], [.262, .04], [.232, .04], [.232, -.04]], 30)} | rot(14,0,0) | move${P(XS, .72, .9)}`, CT);
  K.ulang('serep_jari', 'cyl(0.005,0.19,segs=5,axis=x)', lingkar(14, .15, (a, b) => [XS + a, .72 + b * .97, .9 + b * .242]), LOGAM, lingkar(14, 1, (a, b, t) => [14, 0, (t * 180) / Math.PI]));
  K.add('serep_naf', `${bubut([[0, -.06], [.07, -.05], [.07, .03], [.03, .06], [0, .06]], 16)} | rot(14,0,0) | move${P(XS, .72, .9)}`, CT2);
  gulungan(K, 'selimut', XS, -.6, .87, .42, .07, KANVAS);
  senapanMesin(K, 'mg', XS, -.46, 1.03, { tiang: .15, k: .62, dongak: -2 });
  return K.baris;
};

/* ---------- 12. KAPAL PENDARAT 1940-an ----------
   P 11,0 × L 3,3 × T 2,35 m (lambung), lunas di z = 0, garis air di z ≈ 0,75 (engine menurunkan 0,75 m; di pantai biarkan 0).
   Badan kayu bercat + pintu depan baja. Part: r_pintu (pintu haluan; engsel bawah; buka = rotation.x + sampai +2,0 → ujungnya di tanah) ·
   r_prop (baling-baling, rotation.z). */
PERANG_POROS['kapal-pendarat'] = { pintu: [0, .62, 5.2], prop: [0, .42, -4.55] };
ASET['kapal-pendarat'] = () => {
  const K = new Rakit();
  const ABU = CAT('#8b9493', .75), ABU2 = CAT('#737d7e', .75), DASAR = M('rust', hex('#7d4a38'), .85), DALAM = M('planks', hex('#a39a80'), .9);
  // penampang lambung [y, setengah lebar bilga, setengah lebar bibir, z lunas, z bilga, z bibir]
  const ST = [[-5.15, 1.22, 1.42, .55, .62, 2.12], [-4.4, 1.32, 1.5, .3, .42, 2.05], [-3.0, 1.42, 1.58, .08, .26, 1.94], [-1.0, 1.46, 1.62, 0, .2, 1.84], [1.5, 1.46, 1.62, 0, .2, 1.78], [3.6, 1.42, 1.58, .1, .26, 1.76], [5.0, 1.34, 1.5, .28, .36, 1.78], [5.45, 1.28, 1.44, .36, .42, 1.8]];
  const di = (y, j) => {
    let i = 1;
    while (i < ST.length - 1 && y > ST[i][0]) i++;
    const t = Math.min(1, Math.max(0, (y - ST[i - 1][0]) / (ST[i][0] - ST[i - 1][0])));
    return ST[i - 1][j] + (ST[i][j] - ST[i - 1][j]) * t;
  };
  const halus = cr(ST.map((q, i) => [i, q[0]]), 3).map(q => q[1]);
  const kolom = j => cr(ST.map((q, i) => [i, q[j]]), 3).map(q => q[1]);
  const [b1, b2, zk, zb, zg] = [1, 2, 3, 4, 5].map(kolom);
  const lapis = (kx, dz) => halus.map((y, i) => [y, [[-b1[i] + kx, zb[i] + dz], [0, zk[i] + dz], [b1[i] - kx, zb[i] + dz], [b2[i] - kx * .8, zg[i]], [0, zg[i]], [-b2[i] + kx * .8, zg[i]]]]);
  K.temp('lambung', loftY(lapis(0, 0)));
  // rongga: palka pasukan (terbuka ke haluan) + ruang kemudi di buritan
  K.temp('rongga', `${loftZ([[.62, rrect(1.16, 3.9, .02, .05, 2).map(([x, y]) => [x, y - 1.85])], [2.6, rrect(1.3, 3.9, .02, .05, 2).map(([x, y]) => [x, y - 1.85])]])} | add(${prismaZ([[-1.24, 2.15], [1.24, 2.15], [1.2, 5.25], [-1.2, 5.25]], 1.32, 2.6)})`);
  K.temp('kulit', '_lambung | cut(_rongga)');
  K.add('lambung_atas', `_kulit | cut(${kotak(8, 14, 2, 0, 0, -.22)})`, ABU);
  K.add('lambung_bawah', `_kulit | intersect(${kotak(8, 14, 2, 0, 0, -.22)})`, DASAR);
  // bibir, rel gesek, sambungan papan mengikuti lekuk lambung
  const garis = (s, u, luar) => halus.map((y, i) => [s * (b1[i] + (b2[i] - b1[i]) * u + luar), y, zb[i] + (zg[i] - zb[i]) * u]);
  DUA.forEach(([s, sd]) => {
    K.add(`bibir${sd}`, pipa(garis(s, 1, 0), .055), ABU2);
    K.add(`rel_gesek${sd}`, pipa(garis(s, .62, .02), .05), KAYU);
    [.3, .46, .8].forEach(u => K.add(`papan${sd}`, pipa(garis(s, u, -.004), .012), ABU2));
    K.ulang(`gading${sd}`, kotak(.05, .08, 1.2, 0, 0, 0, 0, [0, s * 4, 0]), deret(-4.9, 1.7, 11).map(y => [s * 1.21, y, 1.2]), DALAM);
    K.add(`papan_dalam${sd}`, `${kotak(.03, 6.9, .22, s * 1.17, -1.65, 1.0, 0, [0, s * 4, 0])} | add(${kotak(.03, 6.9, .22, s * 1.205, -1.65, 1.45, 0, [0, s * 4, 0])})`, DALAM);
    K.add(`pelat_haluan${sd}`, `${kotak(.05, .72, 1.4, s * 1.36, -4.78, 1.38, .008, [0, s * 6, 0])}`, ABU2);
    K.ulang(`pelat_baut${sd}`, silinder(.022, .03, 0, 0, 0, 'x', 6), deret(-5.05, -4.45, 4).flatMap(y => [[s * 1.34, y, .95], [s * 1.44, y, 1.95]]), BESI);
    // tiang katrol pintu + kabel
    K.add(`tiang${sd}`, `${pipa([[s * 1.42, -4.3, 1.95], [s * 1.42, -4.75, 2.5]], .04)} | add(${pipa([[s * 1.42, -4.95, 2.05], [s * 1.42, -4.75, 2.5]], .035)})`, BESI);
    K.add(`katrol${sd}`, silinder(.09, .06, s * 1.42, -4.78, 2.48, 'x', 16), HITAM);
    K.add(`kabel${sd}`, pipa([[s * 1.38, -4.4, 2.05], [s * 1.36, 2.2, 1.95]], .012), HITAM);
    K.ulang(`bolder${sd}`, `${silinder(.045, .16, 0, 0, .08, 'z', 12)} | add(${silinder(.03, .22, 0, 0, .12, 'y', 10)})`, [[s * 1.52, -3.4, 1.98], [s * 1.52, 3.1, 1.78], [s * 1.42, 5.1, 1.8]], BESI);
    // ban bekas sebagai dapra + tali
    K.ulang(`dapra${sd}`, `${bubut([[.14, -.07], [.22, -.08], [.27, -.04], [.27, .04], [.22, .08], [.14, .07], [.14, -.07]], 20)} | rot(0,90,0)`, [-2.2, 2.4].map(y => [s * (di(y, 1) + .2), y, 1.12]), KARET);
    K.ulang(`dapra_tali${sd}`, 'cyl(0.012,0.6,segs=6)', [-2.2, 2.4].map(y => [s * (di(y, 1) + .2), y, 1.58]), TALI);
  });
  // lantai palka papan melintang + lis pijak
  K.ulang('lantai', kotak(2.28, .3, .04), deret(-5.0, 1.75, 21).map(y => [0, y, .64]), DALAM);
  K.ulang('lantai_lis', kotak(2.1, .05, .03), deret(-4.4, 1.4, 8).map(y => [0, y, .675]), KAYU);
  // sekat belakang palka + kotak mesin + kisi, tangga
  K.add('sekat', `${kotak(2.5, .06, 1.15, 0, 2.05, 1.2)}`, ABU2);
  K.add('kotak_mesin', `${kotak(1.0, 1.5, .62, 0, 2.95, 1.62, .04)}`, ABU);
  K.add('kotak_mesin_tutup', `${kotak(1.06, 1.56, .05, 0, 2.95, 1.94, .015)}`, ABU2);
  K.ulang('kotak_mesin_kisi', kotak(.7, .05, .03), deret(2.5, 3.4, 7).map(y => [0, y, 1.975]), HITAM);
  K.ulang('tangga', kotak(.42, .05, .04), [.85, 1.12, 1.39].map(z => [-.85, 1.98, z]), BESI);
  K.add('geladak_buritan', kotak(2.42, 3.1, .04, 0, 3.7, 1.34), DALAM);
  // pos kemudi (sisi kiri kapal = +x): roda kemudi, tuas, pelindung
  K.add('kemudi_tiang', `${kotak(.34, .22, .72, .85, 2.35, 1.72, .03)}`, ABU2);
  K.add('kemudi_roda', `torus(0.24,0.018,segs=26,rings=8) | rot(-70,0,0) | move(0.85,2.54,1.98)`, KAYU);
  K.add('kemudi_jari', `${kotak(.46, .02, .025)} | add(${kotak(.025, .02, .46)}) | add(${silinder(.05, .06, 0, 0, 0, 'y', 12)}) | rot(20,0,0) | move(0.85,2.54,1.98)`, KAYU);
  K.add('kemudi_tuas', `${pipa([[1.08, 2.4, 1.7], [1.08, 2.48, 2.12]], .014)} | add(${bola(.03, .03, .03, 1.08, 2.48, 2.13, 10)})`, BESI);
  K.add('pelindung', `${kotak(.95, .035, .5, .82, 2.12, 2.02, .01)} | cut(${kotak(.36, .2, .09, .82, 2.12, 2.14)})`, ABU2);
  // 2 sumur senapan bundar di buritan
  DUA.forEach(([s, sd]) => {
    K.add(`sumur${sd}`, `${bubut([[.42, 0], [.47, 0], [.47, .72], [.42, .72], [.42, 0]], 30)} | move${P(s * .66, 4.45, 1.34)}`, ABU);
    K.add(`sumur_bibir${sd}`, `torus(0.445,0.035,segs=30,rings=8) | move${P(s * .66, 4.45, 2.07)}`, ABU2);
    K.add(`sumur_lantai${sd}`, silinder(.42, .04, s * .66, 4.45, 1.38, 'z', 28), HITAM);
    senapanMesin(K, `mg${sd}`, s * .66, 4.1, 2.38, { tiang: .3, k: .95, dongak: -6 });
  });
  // pintu haluan baja (part): trapesium mengikuti lebar lambung, rusuk luar, lis pijak dalam, celah intip
  const TP = 1.54, lebarP = z => 1.25 + .2 * (z / TP);
  const diPintu = b => `${b} | move(0,-5.2,0.62)`;
  const sisiPintu = s => prismaY([[s * (lebarP(0) - .1), 0], [s * lebarP(0), 0], [s * lebarP(TP), TP], [s * (lebarP(TP) - .1), TP]], -.1, 0);
  K.add('r_pintu_daun', diPintu(`${prismaY([[-lebarP(0), 0], [lebarP(0), 0], [lebarP(TP), TP], [-lebarP(TP), TP]], -.03, .03)} | cut(${kotak(.5, .3, .07, -.6, 0, 1.3)}) | cut(${kotak(.5, .3, .07, .6, 0, 1.3)})`), ABU);
  K.add('r_pintu_rangka', diPintu(`${kotak(lebarP(.05) * 2, .1, .1, 0, -.05, .05, .012)} | add(${kotak(lebarP(TP) * 2, .1, .1, 0, -.05, TP - .04, .012)}) | add(${sisiPintu(1)}) | add(${sisiPintu(-1)})`), ABU2);
  K.add('r_pintu_rusuk', diPintu([-.62, 0, .62].map(x => kotak(.08, .07, TP - .1, x, -.05, TP / 2)).join(' | add(') + '))'), ABU2);
  K.add('r_pintu_palang', diPintu(`${kotak(2.5, .05, .08, 0, -.045, .54)} | add(${kotak(2.62, .05, .08, 0, -.045, 1.02)})`), ABU2);
  K.add('r_pintu_lis', diPintu(deret(.2, 1.15, 6).map(z => kotak(2.2, .04, .05, 0, .045, z)).join(' | add(') + ')'.repeat(5)), BESI);
  K.add('r_pintu_engsel', DUA.map(([s]) => silinder(.055, .3, s * .8, -5.2, .62, 'x', 14)).join(' | add(') + ')', BESI);
  K.add('ambang', `${kotak(2.42, .16, .12, 0, -5.1, .55, .02)}`, ABU2);
  // buritan bawah: skeg, poros, baling-baling (part), kemudi
  K.add('skeg', `${prismaX([[.5, .1], [4.3, .32], [4.3, .08], [2.5, -.0], [.9, .0]], -.06, .06)}`, DASAR);
  K.add('poros', silinder(.04, 1.4, 0, 4.0, .42, 'y', 10), BESI);
  const KUN = M('brass', hex('#b08d4c'), .4, .8);
  K.add('r_prop_naf', `${bubut([[0, -.1], [.06, -.1], [.075, 0], [.05, .1], [0, .14]], 16)} | rot(-90,0,0) | move(0,4.55,0.42)`, KUN);
  K.add('r_prop_bilah', `${bola(.1, .02, .16, 0, 0, .2, 16)} | rot(0,0,28) | radial(3,r=0,axis=y) | move(0,4.55,0.42)`, KUN);
  K.add('kemudi_daun', `${kotak(.05, .42, .56, 0, 4.95, .42, .015)} | add(${silinder(.03, .7, 0, 4.82, .6, 'z', 10)})`, BESI);
  K.ulang('buritan_paku', silinder(.025, .03, 0, 0, 0, 'y', 6), deret(-1.2, 1.2, 9).flatMap(x => [[x, 5.45, .75], [x, 5.45, 1.62]]), ABU2);
  K.ulang('buritan_papan', kotak(2.75, .02, .02), [.95, 1.2, 1.45].map(z => [0, 5.455, z]), ABU2);
  // perlengkapan: gulungan tambang, pelampung, kait perahu, peti, jangkar kecil
  K.ulang('tambang', `torus(0.2,0.035,segs=24,rings=7)`, [0, 1, 2].map(i => [-.95, 2.75, 1.4 + i * .06]), TALI);
  K.add('pelampung', `torus(0.27,0.065,segs=26,rings=10) | rot(90,0,0) | move(-0.72,2.0,1.56)`, M('canvas', hex('#d9d0b4'), .9));
  K.add('kait_perahu', `${silinder(.02, 3.4, 1.12, -.4, 1.72, 'y', 8)} | add(${kotak(.03, .1, .14, 1.12, -2.12, 1.76)})`, GAGANG);
  K.add('peti', `${kotak(.6, .4, .34, -.86, 3.45, 1.53, .02)} | add(${kotak(.64, .44, .04, -.86, 3.45, 1.71)})`, KAYU);
  jeriken(K, 'jeriken_a', .98, 3.25, 1.6, ABU2);
  jeriken(K, 'jeriken_b', .98, 3.62, 1.6, CAT('#6b7050'));
  antena(K, 'antena', -1.12, 5.05, 1.78, 1.5);
  return K.baris;
};

/* ---------- 13. HELIKOPTER ANGKUT 1960-an (kabin panjang, pintu geser terbuka) ----------
   Badan P 12,6 m (hidung y −4,1 → ekor +8,5) × L 2,6 × T 4,3 m; rotor 2 bilah Ø 14,4 m, diam memanjang depan-belakang.
   Kabin tembus pandang kiri-kanan dengan bangku kanvas (beda dari aset `heli` yang berkabin tertutup + pengeras suara).
   Part: r_rotor (rotation.y) · r_ekor (rotation.x) · r_pintul / r_pintur (pintu geser, diam = TERBUKA; tutup = position.z + 2,02). */
PERANG_POROS['heli-angkut-68'] = { rotor: [0, 3.86, .1], ekor: [.3, 3.74, -8.02] };
ASET['heli-angkut-68'] = () => {
  const K = new Rakit();
  const HJ = CAT('#6a7050', .6), HJ2 = CAT('#565c41', .6), GEL = CAT('#3d4034', .8);
  // badan: loft penampang [y, z bawah, z atas, setengah lebar, kekotakan]
  const ST = [[-4.12, 1.12, 1.36, .14, .9], [-4.0, .92, 1.52, .46, .85], [-3.7, .74, 1.74, .8, .8], [-3.2, .62, 2.05, 1.04, .72], [-2.6, .55, 2.42, 1.18, .66], [-2.0, .52, 2.6, 1.26, .58], [-1.3, .5, 2.66, 1.3, .5], [.8, .5, 2.66, 1.3, .5], [1.9, .56, 2.66, 1.28, .52], [2.6, .82, 2.6, 1.02, .66], [3.2, 1.22, 2.5, .62, .8], [3.8, 1.48, 2.42, .44, .9], [5.8, 1.72, 2.36, .31, .95], [7.6, 1.94, 2.34, .2, 1], [7.9, 2.0, 2.3, .13, 1]];
  const kol = j => cr(ST.map((q, i) => [i, q[j]]), 3).map(q => q[1]);
  const [ys, z0, z1, a, e] = [0, 1, 2, 3, 4].map(kol);
  const potong = i => lingkar(32, 1, (c, s) => [a[i] * Math.sign(c) * Math.abs(c) ** e[i], (z0[i] + z1[i]) / 2 + ((z1[i] - z0[i]) / 2) * Math.sign(s) * Math.abs(s) ** e[i]], Math.PI / 32);
  K.temp('badan', loftY(ys.map((y, i) => [y, potong(i)])));
  // kaca kokpit: kaca depan 2 bidang, kaca dagu, jendela pintu, jendela atap
  K.temp('kaca_depan', `${prismaX([[-3.56, 1.5], [-2.72, 1.56], [-2.42, 2.36], [-2.62, 2.5], [-4.2, 2.3], [-4.2, 1.5]], -1.3, 1.3)} | cut(${kotak(.09, 4, 3, 0, -3, 2)})`);
  K.temp('kaca_dagu', `${prismaX([[-3.94, .76], [-3.34, .5], [-3.26, .98], [-3.86, 1.16], [-4.2, 1.1], [-4.2, .76]], -1.3, 1.3)} | cut(${kotak(.62, 4, 3, 0, -3, 1)})`);
  K.temp('kaca_pintu', prismaX([[-2.58, 1.58], [-1.72, 1.58], [-1.72, 2.26], [-2.28, 2.26]], -1.4, 1.4));
  K.temp('kaca_atap', `${kotak(.62, .72, .5, -.42, -2.02, 2.6)} | add(${kotak(.62, .72, .5, .42, -2.02, 2.6)})`);
  K.temp('kaca', '_kaca_depan | add(_kaca_dagu) | add(_kaca_pintu)');
  // kabin: bukaan pintu tembus + rongga
  K.temp('kabin', `${kotak(4, 1.96, 1.52, 0, -.22, 1.6, .12)} | add(${kotak(2.3, 2.75, 1.62, 0, .1, 1.62, .08)})`);
  K.add('badan', '_badan | cut(_kaca) | cut(_kaca_atap) | cut(_kabin)', HJ);
  K.add('kaca', '_badan | intersect(_kaca)', KACA);
  K.add('kaca_atap', '_badan | intersect(_kaca_atap)', KACA);
  // rangka jendela kokpit + garis pintu kokpit + wiper
  DUA.forEach(([s, sd]) => {
    K.add(`pintu_kokpit${sd}`, `${kotak(.016, .02, 1.5, s * 1.29, -1.5, 1.45)}`, GEL);
    K.add(`pintu_kokpit_gagang${sd}`, kotak(.03, .14, .035, s * 1.285, -1.68, 1.4), HITAM);
    K.add(`wiper${sd}`, pipa([[s * .3, -3.56, 1.58], [s * .52, -3.18, 1.94]], .012), HITAM);
    // rel pintu geser atas & bawah
    K.add(`rel_atas${sd}`, `${kotak(.05, 4.1, .05, s * 1.29, .75, 2.41, .01)}`, GEL);
    K.add(`rel_bawah${sd}`, `${kotak(.06, 3.9, .05, s * 1.31, .72, .8, .01)}`, GEL);
    // pintu geser terbuka: kulit melengkung ikut badan, digeser ke belakang 2,02 m dan keluar 6 cm
    const id = `r_pintu${sd}`;
    const panel = `_badan | intersect(${kotak(.6, 1.98, 1.58, s * 1.3, -.22, 1.6)}) | cut(${kotak(.6, 3, 3, s * .92, -.22, 1.6)})`;
    K.add(`${id}_daun`, `${panel} | cut(${kotak(1, .62, .56, s * 1.3, -.72, 1.88, .06)}) | cut(${kotak(1, .62, .56, s * 1.3, .28, 1.88, .06)}) | move${P(s * .06, 2.02, 0)}`, HJ);
    K.add(`${id}_kaca`, `${kotak(.02, .6, .54, s * 1.29, 1.3, 1.88)} | add(${kotak(.02, .6, .54, s * 1.29, 2.3, 1.88)})`, KACA);
    K.add(`${id}_gagang`, `${kotak(.04, .05, .18, s * 1.385, .95, 1.42, .01)}`, HITAM);
    // dalam kabin: bangku kanvas menghadap keluar + rangka pipa
    K.add(`bangku${sd}`, `${kotak(.42, 1.7, .05, s * .42, .3, 1.24, .02)} | add(${kotak(.05, 1.7, .5, s * .2, .3, 1.56, .02)})`, KANVAS);
    K.ulang(`bangku_sabuk${sd}`, kotak(.44, .05, .06), deret(-.35, .95, 4).map(y => [s * .42, y, 1.24]), KANVAS_TUA);
    K.add(`bangku_rangka${sd}`, `${pipa([[s * .62, -.55, .9], [s * .62, -.55, 1.21], [s * .62, 1.15, 1.21], [s * .62, 1.15, .9]], .018)} | add(${pipa([[s * .22, -.55, .9], [s * .22, -.55, 1.82], [s * .22, 1.15, 1.82], [s * .22, 1.15, .9]], .018)})`, M('zinc', hex('#8b8f8c'), .5, .3));
    K.add(`pijakan${sd}`, `${kotak(.2, 1.5, .03, s * 1.32, -.4, .5, .01)} | add(${kotak(.05, .05, .12, s * 1.25, -.9, .55)}) | add(${kotak(.05, .05, .12, s * 1.25, .1, .55)})`, GEL);
    // senapan mesin pintu di lengan, menghadap ke luar-depan
    K.add(`mg_lengan${sd}`, `${pipa([[s * 1.05, 1.0, .9], [s * 1.3, 1.0, 1.02], [s * 1.42, .92, 1.36]], .028)}`, HITAM);
    K.add(`mg${sd}`, `${kotak(.09, .5, .13, 0, .1, 0, .012)} | add(${bubut([[0, 0], [.03, 0], [.03, .25], [.018, .27], [.018, .62], [.026, .63], [.026, .7], [0, .7]], 12)} | rot(90,0,0) | move(0,-0.13,0.01)) | add(${kotak(.05, .2, .1, 0, .42, -.01, .01)}) | rot(-4,0,${s * 48}) | move${P(s * 1.46, .9, 1.42)}`, SENJATA);
    K.add(`mg_peti${sd}`, kotak(.2, .3, .24, s * 1.18, 1.14, 1.0, .015), CAT('#5f6440'));
    // ski pendarat: dua tabung melengkung + kaki lengkung
    K.add(`ski${sd}`, pipa(cr([[-2.95, .34], [-2.75, .16], [-2.45, .06], [-1.6, .055], [1.2, .055], [1.9, .055]], 4).map(([y, z]) => [s * 1.3, y, z]), .055), GEL);
    K.ulang(`ski_sepatu${sd}`, kotak(.13, .5, .03), [[s * 1.3, -1.6, .02], [s * 1.3, 1.1, .02]], BESI);
    K.add(`sirip_datar${sd}`, `${loftY([[5.3, [[s * .2, 2.0], [s * 1.35, 2.02], [s * 1.35, 2.06], [s * .2, 2.1]]], [5.95, [[s * .2, 2.04], [s * 1.35, 2.035], [s * 1.35, 2.05], [s * .2, 2.06]]]].map(([y, q]) => [y, s > 0 ? q : q.slice().reverse()]))}`, HJ);
    K.add(`lampu_navigasi${sd}`, bola(.035, .05, .035, s * 1.3, -2.0 + .2, .74, 10), s > 0 ? LAMPU_MERAH : M('skyglass', hex('#3f9a5a'), .3));
    // panel badan belakang: kisi & tutup
    K.add(`panel${sd}`, `${kotak(.016, .02, 1.7, s * 1.3, 1.78, 1.6)}`, GEL);
    K.ulang(`kisi_mesin${sd}`, kotak(.05, .06, .26, 0, 0, 0, 0, [0, s * 14, 0]), deret(.55, 1.45, 8).map(y => [s * .565, y, 2.92]), HITAM);
  });
  [-1.55, 1.05].forEach((y, i) => K.add(`kaki${i}`, pipa(cr([[-1.3, .06], [-1.12, .36], [-.7, .56], [0, .62], [.7, .56], [1.12, .36], [1.3, .06]], 3).map(([x, z]) => [x, y, z]), .05), GEL));
  // lantai & dinding kabin gelap, tiang girboks, peti amunisi di lantai
  K.add('lantai', kotak(2.42, 2.9, .06, 0, .08, .83), GEL);
  K.ulang('lantai_rusuk', kotak(2.3, .04, .02), deret(-1.1, 1.3, 9).map(y => [0, y, .865]), M('zinc', hex('#7a7e78'), .5, .3));
  K.add('tiang_girboks', `${kotak(.34, .9, 1.6, 0, .78, 1.62, .04)}`, GEL);
  K.add('kursi_awak', DUA.map(([s]) => `${kotak(.5, .1, .9, s * .52, -1.16, 1.36, .04)}`).join(' | add(') + ')', KANVAS_TUA);
  // selubung mesin di atap + lubang isap + pipa buang + kerucut tiang rotor
  const mesin = (y, w, z) => [y, cr([[-w, 2.5], [w, 2.5], [w * 1.02, z - .22], [w * .8, z - .04], [0, z], [-w * .8, z - .04], [-w * 1.02, z - .22]], 3, true)];
  K.add('selubung', loftY([mesin(-.85, .3, 2.78), mesin(-.6, .44, 2.98), mesin(-.1, .52, 3.14), mesin(.4, .56, 3.18), mesin(1.6, .54, 3.14), mesin(2.4, .42, 3.0), mesin(2.75, .32, 2.86)]), HJ);
  K.add('selubung_garis', `${kotak(1.2, .02, .5, 0, .42, 3.0)} | intersect(${prismaY(cr([[-.57, 2.6], [.57, 2.6], [.585, 2.98], [.46, 3.16], [0, 3.195], [-.46, 3.16], [-.585, 2.98]], 3, true), .3, .5)})`, GEL);
  K.add('isap', `${kotak(.9, .06, .26, 0, -.42, 3.0, .02, [-24, 0, 0])}`, HITAM);
  K.add('pipa_buang', `${bubut([[.2, 0], [.235, 0], [.225, .62], [.2, .62], [.2, 0]], 24)} | rot(-78,0,0) | move(0,2.55,2.96)`, BAJA_TUA);
  K.add('pipa_buang_dalam', `cyl(0.2,0.05,segs=20,axis=y) | move(0,2.72,2.99)`, HITAM);
  K.add('kerucut', `${bubut([[0, 0], [.34, 0], [.2, .22], [.12, .3], [0, .3]], 24)} | move(0,-0.1,3.1)`, HJ2);
  K.add('tiang_rotor', silinder(.06, .5, 0, -.1, 3.58, 'z', 14), BESI);
  // rotor utama (part): naf, 2 bilah ber-kelopak sedikit terkulai, batang penyeimbang
  const YR = -.1, ZR = 3.86;
  K.add('r_rotor_naf', `${kotak(.26, .9, .13, 0, YR, ZR, .03)} | add(${silinder(.13, .2, 0, YR, ZR, 'z', 18)}) | add(${silinder(.05, .34, 0, YR, ZR + .1, 'z', 12)})`, BESI);
  [-1, 1].forEach(s => {
    const y = t => YR + s * t, st = [[.4, 0], [2.6, -.01], [5.0, -.09], [7.2, -.24]];
    const bilah = st.map(([t, d]) => [y(t), [[-.265, ZR + d - .012], [.12, ZR + d - .035], [.265, ZR + d], [.12, ZR + d + .035], [-.265, ZR + d + .012]]]);
    K.add('r_rotor_bilah', loftY(bilah), CAT('#3b3e3a', .6));
    K.add('r_rotor_ujung', loftY([[y(6.95), bilah[3][1].map(([x, z]) => [x * 1.02, z + .025])], [y(7.22), bilah[3][1].map(([x, z]) => [x * 1.02, z])]].map(([yy, q]) => [yy, q])), M('paint', hex('#c9a23c'), .6));
    K.add('r_rotor_kelopak', `${kotak(.32, .62, .05, 0, y(.72), ZR, .012)}`, BESI);
    K.add('r_rotor_penyeimbang', `${pipa([[0, YR, ZR + .24], [s * 1.35, YR, ZR + .24]], .018)} | add(${bola(.07, .07, .07, s * 1.35, YR, ZR + .24, 14)})`, BESI);
    K.add('r_rotor_batang', `${pipa([[s * .16, YR + s * .1, 3.42], [s * .2, YR + s * .22, ZR - .03]], .014)} | add(${pipa([[s * .3, YR, ZR + .24], [s * .12, YR + s * .3, ZR + .06]], .012)})`, BESI);
  });
  // sirip ekor tegak + rotor ekor (part) + penahan ekor + antena
  K.add('sirip_tegak', `${prismaX(cr([[7.1, 2.2], [7.62, 2.9], [8.0, 3.85], [8.14, 4.14], [8.42, 4.16], [8.5, 3.9], [8.32, 3.1], [8.05, 2.3], [7.8, 1.98], [7.4, 1.95]], 3, true), -.07, .07)} | bevel(sharp,0.02)`, HJ);
  K.add('sirip_garis', `${kotak(.15, .02, 1.7, 0, 8.02, 3.1, 0, [-14, 0, 0])}`, GEL);
  K.add('ekor_girboks', `${bola(.12, .16, .12, .1, 8.02, 3.74, 16)} | add(${silinder(.04, .3, .2, 8.02, 3.74, 'x', 12)})`, GEL);
  K.add('r_ekor_naf', `${silinder(.07, .12, .3, 8.02, 3.74, 'x', 14)}`, BESI);
  K.add('r_ekor_bilah', `${kotak(.03, .2, 2.5, .33, 8.02, 3.74, .008)}`, CAT('#3b3e3a', .6));
  K.add('r_ekor_ujung', `${kotak(.034, .205, .14, .33, 8.02, 4.92)} | add(${kotak(.034, .205, .14, .33, 8.02, 2.56)})`, M('paint', hex('#c9a23c'), .6));
  K.add('penahan_ekor', pipa([[0, 7.5, 1.98], [0, 8.1, 1.5], [0, 8.35, 1.5]], .025), GEL);
  K.add('poros_ekor', `${prismaY(rrect(.09, .06, .02, .05, 2).map(([x, z]) => [x, z + 2.44]), 2.9, 7.3)} | rot(1.2,0,0) | move(0,0,-0.06)`, HJ2);
  K.ulang('poros_ekor_klem', kotak(.21, .05, .1), deret(3.4, 6.9, 6).map(y => [0, y, 2.44 - (y - 3.4) * .012 + .04]), GEL);
  K.ulang('gelang_ekor', kotak(.02, .02, .02), [[0, 7.9, 2.2]], GEL);
  K.add('lampu_suar', bola(.07, .07, .08, 0, 1.95, 3.14, 14), LAMPU_MERAH);
  K.add('lampu_darat', `${bubutY([[0, -.06], [.08, -.05], [.1, .02], [0, .02]], 0, -3.3, .6, 16)} | rot(0,0,0)`, LAMPU);
  K.add('pitot', `${pipa([[.38, -3.9, 1.5], [.38, -4.35, 1.5]], .014)} | add(${pipa([[-.38, -3.9, 1.5], [-.38, -4.35, 1.5]], .014)})`, BESI);
  K.add('antena', `${pipa([[0, -1.1, 2.66], [0, -.95, 3.3]], .012)} | add(${kotak(.03, .3, .22, 0, 4.4, 1.5, .01)})`, HITAM);
  return K.baris;
};

/* ---------- 14. TANK BANGKAI (tank sedang terbakar) ----------
   Ukuran sama dengan tank-sedang-44. Statis, tanpa part. Menara terangkat & miring, laras terkulai, rantai sisi +x lepas menjulur di tanah,
   2 roda hilang (satu tergeletak), lambung berlubang + geladak mesin robek, palka terbuka, warna karat + jelaga + sisa cat. */
ASET['tank-bangkai'] = () => {
  const K = new Rakit();
  const KR = M('rust', hex('#84583c'), .95), KR2 = M('rust', hex('#6b4733'), .95), JELAGA = M('black', hex('#2c2826'), .95), SISA = CAT('#69664a', .9), BK = M('rust', hex('#57473c'), .9, .2);
  lambungSedang(K, KR, KR2, { rongsok: true, baja: BK, karet: JELAGA });
  // lambung atas berongga: dipotong lubang robek, lubang tembus, bukaan cincin menara, geladak mesin menganga
  const samping = [[-2.6, 1.13], [-1.78, 1.97], [1.35, 1.97], [2.72, 1.84], [2.84, 1.06], [2.4, 1.06], [-2.5, 1.06]];
  const dalam = [[-2.38, 1.12], [-1.72, 1.9], [1.35, 1.9], [2.62, 1.78], [2.7, 1.0], [-2.38, 1.0]];
  const robek = (n, ry, rz, acak) => lingkar(n, 1, (c, s, t, i) => [ry * c * acak[i % acak.length], rz * s * acak[(i * 3 + 1) % acak.length]]);
  const besar = robek(13, .52, .33, [1, .62, 1.12, .8, 1.05, .55, .92]).map(([y, z]) => [y + .55, z + 1.52]);
  const geladak = robek(12, .55, .52, [1, .7, 1.1, .85, .6, 1.05]).map(([x, y]) => [x - .1, y + 1.82]);
  K.temp('atas', `${prismaX(samping, -1.33, 1.33)} | cut(${prismaX(dalam, -1.27, 1.27)}) | cut(${prismaX(besar, .9, 1.6)}) | cut(${prismaZ(geladak, 1.6, 2.4)}) | cut(cyl(0.9,1,segs=32) | move(0,-0.3,2.0)) | cut(${silinder(.07, .8, -.95, -2.1, 1.55, 'y', 12)}) | cut(${silinder(.065, .6, 1.3, -1.35, 1.5, 'x', 12)})`);
  K.add('lambung_atas', '_atas', KR);
  const bercak = (n, titik, bahan) => K.add(n, `_atas | intersect(${prismaX(cr(titik, 3, true), -2, 2)}) | scale(1.003,1,1.002)`, bahan);
  bercak('jelaga', [[.0, 1.2], [.1, 1.6], [-.1, 2.1], [1.0, 2.1], [1.35, 1.7], [1.1, 1.25]], JELAGA);
  bercak('sisa_cat', [[-2.7, 1.0], [-2.3, 1.6], [-1.6, 1.75], [-1.3, 1.3], [-1.7, 1.0]], SISA);
  bercak('sisa_cat_b', [[2.0, 1.0], [1.9, 1.3], [2.3, 1.55], [2.9, 1.4], [2.9, 1.0]], SISA);
  // bibir robekan melengkung keluar + bibir lubang tembus
  [[0, .24, .1, 62], [2, .13, .07, 25], [3, .3, .13, 74], [6, .17, .11, 40], [10, .22, .08, 15]].forEach(([i, pj, lb, tekuk]) => {
    const [y, z] = besar[i], arah = (Math.atan2(z - 1.52, y - .55) * 180) / Math.PI;
    K.add('kelopak', `extrude2d(${pts2([[-lb, -.09], [lb * .8, -.09], [lb * .5, pj * .6], [lb * .1, pj], [-lb * .7, pj * .5]])}, z0=-0.01, z1=0.01) | rot(${f(-tekuk + 90)},0,0) | rot(0,0,90) | rot(${f(arah + 90)},0,0) | move${P(1.33, y, z)}`, KR2);
  });
  K.add('lubang_a', `torus(0.085,0.022,segs=18,rings=7) | rot(47,0,0) | move(-0.95,-2.17,1.58)`, KR2);
  K.add('lubang_b', `torus(0.08,0.02,segs=18,rings=7) | rot(0,90,0) | move(1.335,-1.35,1.5)`, KR2);
  // isi lambung gosong: mesin, rak peluru, balok patah
  K.add('mesin', `${kotak(.9, .9, .5, 0, 1.85, 1.42, .05)} | add(${bubut([[0, -.4], [.16, -.4], [.16, .4], [0, .4]], 14)} | rot(90,0,0) | move(-0.2,1.85,1.68)) | add(${bubut([[0, -.4], [.16, -.4], [.16, .4], [0, .4]], 14)} | rot(90,0,0) | move(0.2,1.85,1.68))`, JELAGA);
  K.ulang('rak_peluru', 'cyl(0.05,0.6,segs=10,axis=y)', [[.9, .4, 1.2], [.78, .62, 1.2], [.98, .75, 1.21], [.86, .5, 1.3]], BK, [[0, 0, 12], [0, 0, -20], [0, 0, 34], [6, 0, 70]]);
  K.add('sekat', kotak(2.4, .04, .75, 0, 1.2, 1.5, 0, [6, 0, 0]), JELAGA);
  K.add('lantai_dalam', kotak(2.4, 4.8, .05, 0, .1, 1.1), JELAGA);
  K.add('pelat_geladak', `${prismaZ(geladak.map(([x, y]) => [x * .8, (y - 1.8) * .8]), -.015, .015)} | rot(-34,0,18) | move(-0.35,2.42,1.98)`, KR2);
  // menara: dirakit di tempat aslinya lalu dimiringkan & digeser utuh (hanya bagian tanpa pengulangan)
  const T = new Rakit();
  menaraSedang(T, KR, KR2, { rongsok: true });
  T.isi.forEach(q => {
    const laras = q.nama.startsWith('r_laras');
    const turun = laras ? ' | move(0,1.16,-2.36) | rot(16,0,0) | move(0,-1.16,2.36)' : '';
    K.add(`bangkai_${q.nama.slice(2)}`, `${q.bentuk}${turun} | move(0,0.3,-1.97) | rot(-7,13,24) | move(-0.16,0.12,2.16)`, q.nama.includes('cangkang') ? KR : q.bahan);
  });
  const mir = b => `${b} | move(0,0.3,-1.97) | rot(-7,13,24) | move(-0.16,0.12,2.16)`;
  K.add('kupola', mir(`${bubut([[.24, 0], [.34, 0], [.32, .15], [.26, .2], [.24, .2], [.24, 0]], 24)} | move(0.45,0.12,2.66)`), KR2);
  K.add('kupola_palka', mir(`cyl(0.27,0.04,segs=22) | rot(-72,0,0) | move(0.45,0.5,3.02)`), KR2);
  K.add('kupola_dalam', mir('cyl(0.24,0.03,segs=20) | move(0.45,0.12,2.74)'), JELAGA);
  K.add('menara_jelaga', mir(`${bubut([[0, 0], [.27, 0], [.27, .02], [0, .02]], 20)} | move(-0.42,0.15,2.695)`), JELAGA);
  K.add('menara_palka', mir(`${kotak(.52, .05, .44, -.42, .42, 2.92, .012, [14, 0, 0])}`), KR2);
  // rantai sisi +x terlepas: menjulur ke depan lalu melengkung di tanah
  const jalur = cr([[1.12, 2.35], [1.13, 1.4], [1.12, 0], [1.14, -1.6], [1.2, -2.8], [1.42, -3.7], [1.95, -4.35], [2.6, -4.4], [2.95, -3.9]], 12);
  rantaiRebah(K, 'rantai_lepas', jalur, .15, .42, BK);
  // roda copot & serpihan di tanah
  K.add('roda_copot', `${bubut([[0, -.09], [.05, -.1], [.21, -.1], [.25, -.08], [.25, .08], [.21, .1], [.19, .04], [.09, .05], [.06, .11], [0, .11]], 24)} | rot(8,0,0) | move(2.05,0.6,0.13)`, KR2);
  K.ulang('serpihan', `extrude2d([(-0.16,-0.1),(0.12,-0.14),(0.2,0.05),(0.02,0.16),(-0.14,0.08)], z0=0, z1=0.018)`, [[1.95, -1.1, .02], [2.2, 1.6, .01], [-1.9, 1.9, .01], [.5, 3.5, .01], [-1.8, -2.4, .02]], KR2, [[8, 0, 20], [0, -7, 110], [5, 4, 200], [0, 9, 300], [-8, 0, 60]]);
  K.add('pelat_jatuh', `${kotak(.9, .55, .03, 1.95, -.2, .16, .005, [0, 22, 14])}`, KR);
  K.add('spatbor_copot', prismaX(pita(cr([[-.3, 0], [-.1, .16], [.15, .2], [.4, .16]], 3), .02), -.2, .2) + ' | rot(0,0,35) | move(-1.75,-3.1,0.02)', KR);
  return K.baris;
};

// rantai rebah di tanah mengikuti jalur [x, y] terbuka
function rantaiRebah(K, nama, jalur, pitch, w, baja) {
  const titik = [];
  let sisa = 0;
  for (let i = 0; i < jalur.length - 1; i++) {
    const [ax, ay] = jalur[i], [bx, by] = jalur[i + 1];
    const q = Math.hypot(bx - ax, by - ay);
    while (sisa < q) {
      titik.push([ax + ((bx - ax) * sisa) / q, ay + ((by - ay) * sisa) / q, (Math.atan2(by - ay, bx - ax) * 180) / Math.PI - 90]);
      sisa += pitch;
    }
    sisa -= q;
  }
  sepatu('gerigi', w, pitch, .05).forEach(([bentuk], i) => K.ulang(`${nama}_${i}`, bentuk, titik.map(([x, y], j) => [x, y, .034 + (j % 5 === 3 ? .008 : 0)]), baja, titik.map(([, , a], j) => [0, (j % 7) - 3, a])));
}

/* ---------- 15. TRUK BANGKAI (rangka truk hangus tanpa ban) ----------
   Dari truk-militer-kanvas: pelek telanjang di tanah, kabin tanpa kaca berlubang, pintu menganga, kap hilang (mesin kelihatan),
   busur terpal bengkok, sisa papan bak, pegas jok. Statis, tanpa part. P 6,8 × L 2,6 × T 2,5 m. */
ASET['truk-bangkai'] = () => {
  const K = new Rakit();
  const KR = M('rust', hex('#875a3d'), .95), KR2 = M('rust', hex('#6a4a37'), .95), JELAGA = M('black', hex('#2c2826'), .95), SISA = CAT('#62634c', .9), ARANG = M('planks', hex('#3a302a'), .95);
  const R = .46, YF = -2.32, YR = [1.38, 2.5], TURUN = .46 - .278;
  sasisTruk(K, KR, KR2, { R, YF, YR, hangus: true, bahan: KR2 });
  kabinTruk(K, KR, KR2, { hangus: true });
  // mesin telanjang + radiator + sisa rangka kap
  K.add('mesin', `${kotak(.44, 1.0, .42, 0, -2.05, 1.14, .04)} | add(${kotak(.3, .94, .16, 0, -2.05, 1.42, .03)})`, JELAGA);
  K.ulang('mesin_busi', `${silinder(.03, .12, 0, 0, 0, 'z', 8)}`, deret(-2.4, -1.7, 6).map(y => [.02, y, 1.54]), KR2);
  K.add('mesin_saringan', `${silinder(.14, .16, -.14, -1.8, 1.6, 'z', 18)} | add(${silinder(.05, .2, -.14, -1.8, 1.48, 'z', 10)})`, KR2);
  K.add('mesin_kipas', `${kotak(.07, .02, .5)} | add(${kotak(.5, .02, .07)}) | add(${silinder(.06, .1, 0, 0, 0, 'y', 12)}) | rot(0,20,0) | move(0,-2.64,1.2)`, KR2);
  K.add('mesin_manifold', pipa([[.25, -2.4, 1.32], [.34, -2.2, 1.3], [.34, -1.8, 1.28], [.3, -1.6, .8]], .04), KR);
  K.add('radiator', `${prismaY(rrect(.42, .34, .04, .12, 4).map(([x, z]) => [x, z + 1.22]), -3.04, -2.94)} | cut(${prismaY(rrect(.35, .27, .04, .09, 4).map(([x, z]) => [x, z + 1.22]), -3.3, -2.7)}) | rot(0,3,0) | move(-0.06,0,0.01)`, KR);
  K.ulang('radiator_kisi', kotak(.72, .012, .018), deret(.98, 1.46, 9).map(z => [-.0, -2.99, z]), KR2, deret(-3, 5, 9).map(a => [0, a, 0]));
  K.ulang('gril_sisa', silinder(.014, .64, 0, 0, 0, 'z', 8), [[-.34, -3.1, 1.18], [-.25, -3.11, 1.17], [-.08, -3.13, 1.14], [.2, -3.1, 1.17], [.34, -3.1, 1.18]], KR2, [[0, 0, 0], [0, 5, 0], [6, -9, 0], [0, 4, 0], [0, 0, 0]]);
  // kap terlempar: lembar bengkok bersandar di sisi +x
  K.add('kap_copot', `${prismaX(pita(cr([[-.55, 0], [-.4, .1], [0, .15], [.4, .08], [.6, .0]], 3), .018), -.5, .5)} | rot(0,-58,8) | move(1.28,-2.35,0.62)`, KR);
  // spatbor: kiri utuh, kanan melesak
  const g = cr([[-3.02, .78], [-2.94, 1.02], [-2.66, 1.17], [-2.3, 1.19], [-1.96, 1.1], [-1.72, .9], [-1.56, .74]], 4);
  K.add('spatbor_l', prismaX(pita(g, .025), -1.08, -.44), KR);
  K.add('spatbor_r', `${prismaX(pita(g.map(([y, z]) => [y, z - .16 * Math.exp(-(((y + 2.6) / .25) ** 2))]), .025), .44, 1.06)} | rot(0,4,0) | move(0,0,0.04)`, KR2);
  K.add('spatbor_sisa_cat', prismaX(pita(g.slice(10, 17).map(([y, z]) => [y, z + .004]), .03), -1.0, -.6), SISA);
  K.add('lampu_kosong', `${bubutY([[.06, -.1], [.1, -.06], [.104, .02], [.09, .02], [.085, -.05], [.06, -.08], [.06, -.1]], -.72, -2.88, 1.3, 18)} | add(${silinder(.025, .12, -.72, -2.84, 1.2, 'z', 8)})`, KR2);
  // pintu: sisi +x menganga, sisi −x lepas tergeletak
  const pintu = `${kotak(.03, .6, .78, 0, .3, 0, .008)} | add(${pipa([[0, .02, .38], [0, .1, .74], [0, .5, .78], [0, .58, .4]], .016)})`;
  K.add('pintu_buka', `${pintu} | rot(0,4,-62) | move(1.0,-1.22,1.32)`, KR);
  K.add('pintu_jatuh', `${pintu} | rot(4,84,30) | move(-1.65,-1.2,0.24)`, KR2);
  // dalam kabin: rangka jok + pegas ulir, setir tanpa pelapis, lantai
  K.add('lantai_kabin', kotak(1.8, .84, .04, 0, -.96, .99), JELAGA);
  K.ulang('pegas_jok', 'torus(0.055,0.009,segs=12,rings=5)', [-.7, -.42, -.14, .14, .42, .7].flatMap((x, i) => [0, 1, 2, 3].map(k => [x + (i % 2) * .02 * k, -.78, 1.22 + k * .05])), KR);
  K.add('rangka_jok', `${pipa([[-.82, -.95, 1.2], [.82, -.95, 1.2], [.82, -.6, 1.2], [.8, -.57, 1.72], [-.8, -.57, 1.72], [-.82, -.6, 1.2], [-.82, -.95, 1.2]], .018)}`, KR2);
  K.add('setir', `torus(0.2,0.012,segs=24,rings=6) | rot(-50,0,0) | move(0.45,-1.05,1.66) | add(${pipa([[.45, -1.3, 1.36], [.45, -1.05, 1.66]], .016)})`, KR2);
  // bak: balok lantai, sisa papan arang, dinding baja melengkung, busur terpal bengkok
  const Y0 = -.45, Y1 = 3.3, ZB = 1.18;
  K.ulang('bak_balok', kotak(2.0, .09, .13), deret(Y0 + .1, Y1 - .1, 7).map(y => [0, y, ZB - .1]), KR2);
  K.add('bak_tepi', `${DUA.map(([s]) => kotak(.06, 3.75, .1, s * 1.05, 1.42, ZB - .02)).join(' | add(')})`, KR);
  [[-.78, -.45, 2.6], [-.56, -.45, 3.3], [-.1, .5, 3.3], [.36, -.45, 1.5], [.6, 1.9, 3.3], [.84, -.45, 3.1]].forEach(([x, a, b], i) => K.add('papan_arang', `${kotak(.18, b - a, .03, x, (a + b) / 2, ZB, .004, [0, (i % 3) - 1, 0])}`, ARANG));
  K.add('bak_sisi_l', `${prismaX([[Y0, ZB], [Y1, ZB], [Y1, ZB + .3], [2.4, ZB + .4], [1.6, ZB + .36], [.9, ZB + .4], [Y0, ZB + .4]], -1.1, -1.07)}`, KR);
  K.add('bak_sisi_r', `${prismaX([[Y0, ZB], [1.9, ZB], [1.7, ZB + .16], [1.45, ZB + .2], [1.2, ZB + .38], [Y0, ZB + .4]], 1.07, 1.1)} | rot(0,5,0) | move(-0.08,0,0.1)`, KR2);
  K.add('bak_depan', `${prismaY([[-1.1, ZB], [1.1, ZB], [1.1, ZB + .55], [.5, ZB + .8], [-.3, ZB + .72], [-1.1, ZB + .86]], Y0 - .02, Y0 + .02)}`, KR);
  const busur = (y, bengkok, geser) => pipa(cr([[-1.07, ZB], [-1.08, ZB + .9], [-.95, ZB + 1.3], [-.5, ZB + 1.55 - bengkok], [0, ZB + 1.6 - bengkok * 1.6], [.5, ZB + 1.55 - bengkok], [.95, ZB + 1.3 - bengkok * .4], [1.08, ZB + .9], [1.07, ZB]], 3).map(([x, z]) => [x + geser * (z - ZB) * .4, y + geser * (z - ZB) * .5, z]), .022);
  [[-.35, 0, 0], [.55, .22, .25], [1.5, .1, -.2], [2.4, .42, .5], [3.2, .05, .15]].forEach(([y, b, d]) => K.add('busur', busur(y, b, d), KR));
  K.add('kanvas_sobek', `${prismaY(pita(cr([[-1.1, ZB + .7], [-1.09, ZB + .95], [-.98, ZB + 1.3], [-.6, ZB + 1.54], [-.2, ZB + 1.59]], 3), -.012), -.4, .1)} | cut(${prismaX([[.2, 1.5], [.2, 3], [-.05, 2.6], [.02, 2.4], [-.2, 2.25], [-.08, 2.05], [-.25, 1.5]], -2, 2)})`, M('canvas', hex('#4a4336'), .95));
  K.add('tangki', `${prismaY(rrect(.17, .19, .06, .06, 4).map(([x, z]) => [x + .86, z + .8]), -.25, .62)} | cut(${bola(.16, .2, .14, 1.04, .1, .9, 12)})`, KR2);
  K.add('kanopi_jelaga', `_kabin | cut(_rongga) | cut(_jendela) | intersect(${prismaX(cr([[-1.5, 1.7], [-1.2, 1.9], [-1.0, 2.5], [-.4, 2.5], [-.4, 1.6], [-.8, 1.5]], 3, true), -1.3, 1.3)}) | scale(1.004,1,1.003)`, JELAGA);
  K.geser(0, 0, -TURUN);
  // di tanah (tanpa geser): pelek lepas, sisa ban meleleh, serpihan
  K.add('pelek_lepas', `${bubut([[0, -.03], [.2, -.03], [.225, -.09], [.278, -.09], [.278, .09], [.24, .09], [.21, .02], [.12, .04], [.1, .08], [0, .08]], 26)} | rot(6,-4,0) | move(1.55,1.55,0.12)`, KR);
  K.ulang('kawat_ban', 'torus(0.33,0.012,segs=26,rings=5) | scale(1,0.85,1)', [[1.5, 1.6, .02], [-1.55, 2.3, .02], [-1.5, 2.36, .035]], JELAGA);
  K.ulang('serpihan', 'extrude2d([(-0.14,-0.09),(0.1,-0.13),(0.19,0.05),(0.02,0.14),(-0.13,0.07)], z0=0, z1=0.014)', [[1.7, -.4, .01], [-1.7, .6, .01], [.3, 3.75, .01], [1.35, 3.2, .015], [-1.4, -3.2, .01]], KR2, [[6, 0, 15], [0, 6, 100], [0, -5, 210], [7, 0, 290], [-6, 0, 50]]);
  return K.baris;
};

/* =====================================================================================================
   4. TULIS BERKAS
   ===================================================================================================== */
export { ASET as KENDARAAN_PERANG };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const minta = process.argv.slice(2);
  let n = 0;
  for (const [kunci, buat] of Object.entries(ASET)) {
    if (minta.length && !minta.includes(kunci)) continue;
    const kepala = `# Kit kendaraan perang YT-Perang — "${kunci}" (dibuat oleh tools/forma/kit-kendaraan-perang.mjs; edit generatornya, bukan file ini)\n`;
    fs.writeFileSync(`${OUT}/${kunci}.forma`, kepala + buat().join('\n') + '\n');
    n++;
  }
  console.log('✔', n, 'aset →', OUT);
}
