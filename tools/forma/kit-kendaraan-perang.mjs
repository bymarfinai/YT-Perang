// Kit kendaraan perang generik seri Opa Jenderal (Sculta/Forma): tank, lapis baja, truk, motor, kapal pendarat, helikopter, bangkai.
// Ukuran 1:1 (meter). Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas, tapak z = 0. Engine: (x, z, -y), depan +z.
// Bentuk dari ciri umum tiap jenis (perkiraan artistik); TANPA lambang, bendera, angka, tulisan, atau merek.
//
// KONTRAK UMUM
//   Meter ukuran asli · depan = −y (di engine: +z) · tapak z = 0 · sisi "l" = x negatif, "r" = x positif · tanpa lambang/angka/tulisan.
//   Sumbu di bawah ini sumbu ENGINE (x kanan, y atas, z depan). Poros part (PERANG_POROS) juga koordinat engine, seluruhnya diukur dari titik asal aset.
//   Part tanpa entri di PERANG_POROS (roda) berputar di pusat kotak batasnya sendiri; roda simetris jadi itu sudah tepat.
//   Roda: rotation.x + = maju. formaGulir memakai satu R untuk semua roda; kalau ukuran roda berbeda, isi rotation.x = jarak / R per roda.
//   Rantai berjalan: formaAktor(…, { jalan: true }) lalu lajuKendaraan() atau poseTrek() di motion/kit/medan.js (tiap sepatu rantai node sendiri, berurutan).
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
//   heli-angkut-68       r_rotor (y) · r_ekor (x) · r_pintul / r_pintur (position.z, 0 = terbuka, +2,02 = tertutup; lipat dulu senapannya: r_mgl y −1,57, r_mgr y +1,57) · r_mgl / r_mgr (y ±,45)
//   tank-bangkai, truk-bangkai: statis
//
// INTERIOR (tahap 2)
//   '<kunci>-dalam' = isi ruang, berkas terpisah, titik asal & koordinat sama dengan '<kunci>'. Isi yang ikut bergerak memakai nama part yang sama
//   (r_menara_*, r_laras_*, r_pintul_*, …): pakai PERANG_POROS & PERANG_ANAK dari '<kunci>' untuk kedua berkas dan putar keduanya bersama.
//   jip-40 & motor-gandeng terbuka semua → isinya langsung di berkas utama, tanpa '-dalam'.
//   BUKA['<kunci>']  = part yang disembunyikan (di kedua berkas) untuk tampilan potong: r_bukaa kulit/atap/terpal, r_bukab dinding/kap, r_bukac kap truk,
//                      r_bukam separuh kiri menara (anak menara), plus palka/pintu/meriam yang menempel di kulit itu.
//   TITIK['<kunci>'] = { duduk, berdiri, kamera } koordinat ENGINE; tokoh 1,75 m kepala besar. ambulans punya tambahan `rebah` (pasien di tandu).
//   Part baru (rotation; 0 = tertutup):
//     r_palka* tank & panser (x, 0..−1,5) · tank-miring r_palkas = pelat depan sopir (x, 0..−1,4) · kapal-pendarat r_palka ruang mesin (x, 0..−1,3)
//     tank-parit r_pintul (y, 0..+1,9) / r_pintur (y, 0..−1,9) · truk-militer r_pintul (y, 0..+1,1) / r_pintur (y, 0..−1,1)
//
//
// Aturan umum part (koordinat & sumbu ENGINE):
//   sisi "l" = x negatif, sisi "r" = x positif (sama dengan kit-darat / kit-militer).
//   roda & roda rantai: rotation.x positif = maju (formaGulir(g, meter, jariJari)). Rantai diam kecuali dipasang dengan `jalan: true`.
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
  constructor(kunci = '') {
    this.kunci = kunci;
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
  `box${P(w, d, t)}${b && Math.max(w, d, t) >= .14 ? ` | bevel(sharp,${f(b)})` : ''}${rot ? ` | rot${P(...rot)}` : ''} | move${P(x, y, z)}`;
const segR = (r, seg = 20) => Math.min(seg, r < .012 ? 6 : r < .025 ? 8 : r < .06 ? 12 : 99);
const silinder = (r, h, x = 0, y = 0, z = 0, sumbu = 'z', seg = 20) => `cyl(${f(r)},${f(h)},segs=${segR(r, seg)},axis=${sumbu}) | move${P(x, y, z)}`;
const bola = (a, b, c, x = 0, y = 0, z = 0, seg = Math.max(a, b, c) < .04 ? 8 : Math.max(a, b, c) < .1 ? 10 : 20) => `sphere(1,segs=${seg}) | scale${P(a, b, c)} | move${P(x, y, z)}`;
const pipa = (titik, r) => `tube(${titik3(titik)}, r=${f(r)}${r < .0085 ? ', segs=4' : r < .013 ? ', segs=6' : r < .024 ? ', segs=8' : ''})`;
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
   2b. KULIT BERONGGA + KOMPONEN INTERIOR
   Semua komponen isi dibuat menghadap DEPAN (−y) di titik asalnya sendiri lalu ditaruh lewat K.taruh(nama, [x,y,z], putarZ, fn).
   Alat dinding (panel, radio, rak) mukanya ke +y (ke arah orang yang duduk di belakangnya); putar dengan putarZ.
   ===================================================================================================== */
const KREM = CAT('#d8d1b4', .75, .05);
const KREM2 = CAT('#bdb593', .75, .05);
const ABU_ISI = CAT('#7b8078', .7, .1);
const MUKA_JAM = M('plaster', hex('#ece6d2'), .6);
const JARUM = M('paint', hex('#b03a24'), .6);
const KUNINGAN = M('brass', hex('#b8934c'), .35, .8);
const MERAH = CAT('#a5382a', .5, .1);
const BENING = M('clearglass', hex('#cfe0e4'), .08);
const KAIN_PUTIH = M('canvas', hex('#ddd6c0'), .95);
const SELIMUT = M('canvas', hex('#77705a'), .95);
const KERTAS = M('plaster', hex('#e2d8b8'), .9);

// poligon digeser ke dalam sejauh d (sisi demi sisi) → rongga dengan tebal dinding rata
function susut(poli, d) {
  const n = poli.length;
  const luas = poli.reduce((a, p, i) => a + p[0] * poli[(i + 1) % n][1] - poli[(i + 1) % n][0] * p[1], 0);
  const arah = Math.sign(luas);
  const garis = poli.map((p, i) => {
    const q = poli[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const nx = (-(q[1] - p[1]) / L) * arah, ny = ((q[0] - p[0]) / L) * arah;
    return [nx, ny, nx * p[0] + ny * p[1] + d];
  });
  return garis.map((g, i) => {
    const h = garis[(i + n - 1) % n], det = h[0] * g[1] - g[0] * h[1];
    if (Math.abs(det) < 1e-4) return [poli[i][0] + g[0] * d, poli[i][1] + g[1] * d];
    return [(h[2] * g[1] - g[2] * h[1]) / det, (h[0] * g[2] - g[0] * h[2]) / det];
  });
}
// kurva Catmull-Rom 3D (cr dari kit-kendaraan hanya 2D)
const lengkung = (p, n = 3) => p.flatMap((b, i) => {
  if (i === p.length - 1) return [b];
  const a = p[Math.max(0, i - 1)], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
  return deret(0, 1 - 1 / n, n).map(t => b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)));
});
const gabung = daftar => daftar.reduce((a, b) => `${a} | add(${b})`);
const potong = (dasar, daftar) => [dasar, ...daftar.map(b => `cut(${b})`)].join(' | ');

// setengah ruang x < s atau x > s
const KIRI = (s = 0) => kotak(20, 40, 20, s - 10, 0, 0);
const KANAN = (s = 0) => kotak(20, 40, 20, s + 10, 0, 0);

Object.assign(Rakit.prototype, {
  // kulit = bentuk luar dikurangi rongga & lubang, lalu dibagi: wilayah buka → part r_<id>_*, sisanya tetap di badan
  kulit(nama, luar, lubang, buka, bahan, awalan = '') {
    const t = `k${this.isi.length}`;
    this.temp(t, potong(luar, lubang));
    Object.entries(buka).forEach(([id, w]) => this.add(`r_${id}_${nama}`, `_${t} | intersect(${w})`, bahan));
    this.add(awalan + nama, potong(`_${t}`, Object.values(buka)), bahan);
  },
  // pindahkan bagian yang sudah dibuat ke part r_<id>_*; syarat: fungsi titik untuk memilah instansi, atau 'kiri'/'kanan' untuk membelah bentuk di x = 0
  pindah(id, pola, syarat = null) {
    const baru = [];
    this.isi.forEach(q => {
      if (!q.nama || !pola.test(q.nama)) return baru.push(q);
      const dasar = q.nama.replace(/^r_[a-z0-9]+_/, '');
      if (q.titik && typeof syarat === 'function') {
        const ya = q.titik.map(p => syarat(p));
        const pilih = v => ({ ...q, titik: q.titik.filter((_, i) => ya[i] === v), putar: q.putar && q.putar.filter((_, i) => ya[i] === v) });
        if (ya.includes(true)) baru.push({ ...pilih(true), nama: this.unik(`r_${id}_${dasar}`) });
        if (ya.includes(false)) baru.push(pilih(false));
      } else if (syarat === 'belah') {
        const t = `k${this.isi.length}b${baru.length}`;
        baru.push({ temp: `_${t} = ${q.bentuk}` }, { ...q, nama: this.unik(`r_${id}_${dasar}`), bentuk: `_${t} | intersect(${KIRI()})` }, { ...q, bentuk: `_${t} | cut(${KIRI()})` });
      } else baru.push({ ...q, nama: this.unik(`r_${id}_${dasar}`) });
    });
    this.isi = baru;
  },
  // rakit sekelompok benda di koordinat lokal, putar rz derajat, lalu taruh di titik
  taruh(nama, [x, y, z], rz, fn, k = 1) {
    const L = new Rakit();
    fn(L);
    const c = Math.cos((rz * Math.PI) / 180), s = Math.sin((rz * Math.PI) / 180);
    L.isi.forEach(q => {
      if (q.temp) throw new Error('temp di dalam taruh');
      const akhir = `${k !== 1 ? ` | scale(${k},${k},${k})` : ''}${rz ? ` | rot(0,0,${f(rz)})` : ''}`;
      if (q.titik) this.ulang(`${nama}_${q.nama}`, k !== 1 ? `${q.bentuk} | scale(${k},${k},${k})` : q.bentuk, q.titik.map(([a, b, d]) => [x + (a * c - b * s) * k, y + (a * s + b * c) * k, z + d * k]), q.bahan, (q.putar || (rz ? q.titik.map(() => [0, 0, 0]) : null))?.map(([a, b, d]) => [a, b, d + rz]));
      else this.add(`${nama}_${q.nama}`, `${q.bentuk}${akhir} | move${P(x, y, z)}`, q.bahan);
    });
  },
});

/* ---------- tempat duduk & kendali ---------- */
// asal = tengah permukaan dudukan; h = tinggi dudukan di atas lantai
const kursi = ({ h = .4, w = .44, d = .42, sandar = .46, miring = -9, kaki = 'tiang', bahan = KULIT, sabuk = false, rangka = HITAM, tb = .09, rz = -.1 } = {}) => L => {   // rz = tinggi rel rangka; naikkan untuk kursi yang hampir rata lantai
  L.add('dudukan', `${prismaZ(rrect(w / 2, d / 2, .07, .07, 3), -tb, 0)} | bevel(sharp,0.02)`, bahan);
  L.add('alas', prismaZ(rrect(w / 2 - .02, d / 2 - .02, .06, .06, 3), -tb - .025, -tb + .002), rangka);
  L.ulang('jahitan', `${kotak(.012, d * .82, .012, 0, 0, 0)}`, [-.25, 0, .25].map(u => [u * w, 0, .001]), rangka);
  if (sandar) {
    const S = b => `${b} | rot(${f(miring)},0,0) | move(0,${f(d / 2 + .01)},0.05)`;
    L.add('sandaran', S(`${prismaY(rrect(w / 2, sandar / 2, .08, .08, 3).map(([a, b]) => [a, b + sandar / 2 + .03]), -.035, .035)} | bevel(sharp,0.018)`), bahan);
    L.add('sandaran_jahitan', S([-.25, 0, .25].map(u => kotak(.012, .012, sandar * .8, u * w, -.036, sandar / 2 + .03)).reduce((a, b) => `${a} | add(${b})`)), rangka);
    L.add('rangka', pipa([[-w / 2 + .03, -d / 2 + .05, rz], [-w / 2 + .03, d / 2 + .02, rz], [-w / 2 + .03, d / 2 + .1, sandar * .8], [w / 2 - .03, d / 2 + .1, sandar * .8], [w / 2 - .03, d / 2 + .02, rz], [w / 2 - .03, -d / 2 + .05, rz]], .014), rangka);
  }
  const t = Math.max(.004, h - tb - .025);
  if (kaki === 'tiang' && t < .14) kaki = 'kotak';
  if (kaki === 'tiang') L.add('kaki', `${bubut([[0, -h + .001], [.11, -h + .001], [.11, -h + .026], [.035, -h + .03], [.035, -.155], [.055, -.15], [.055, -.105], [0, -.105]], 12)}`, rangka), L.add('kaki_injak', `${pipa([[0, 0, -.16], [w * .36, -.03, -.16], [w * .5, -.06, -.13]], .011)}`, rangka);
  if (kaki === 'kotak') L.add('kaki', `${kotak(w * .86, d * .8, t, 0, 0, -tb - .023 - t / 2)}`, rangka);
  // gantung: dua pipa naik ke cincin menara; ke = [dx, dy, dz] titik gantung relatif dudukan
  if (Array.isArray(kaki)) L.add('gantungan', `${pipa([[-w * .3, 0, -tb - .01], [kaki[0] - .06, kaki[1], -tb - .01], [kaki[0] - .06, kaki[1], kaki[2]]], .016)}`, rangka), L.add('gantungan', `${pipa([[0, d * .3, -tb - .012], [kaki[0] + .06, kaki[1], -tb - .012], [kaki[0] + .06, kaki[1], kaki[2]]], .016)}`, rangka);
  if (kaki === 'lengan') L.add('kaki', `${pipa([[w * .5, 0, -.1], [w * .5 + .1, 0, -.1], [w * .5 + .1, 0, .12]], .022)}`, rangka);
  if (sabuk) {
    L.add('sabuk', DUA.map(([s]) => `${kotak(.045, .012, sandar * .95, 0, 0, 0)} | rot(${f(miring)},0,0) | move${P(s * w * .27, d / 2 - .045 + .03, sandar / 2 + .09)} | add(${kotak(.19, .045, .014, s * w * .28, .02, .009, 0, [0, 0, s * 18])})`).reduce((a, b) => `${a} | add(${b})`), KANVAS);
    L.add('sabuk_gesper', kotak(.07, .055, .025, 0, -.03, .014, .008), KROM);
  }
};
// tuas lantai: batang + bola pegangan + sepatu; asal = lantai
const tuas = (h = .5, { condong = .1, pasak = true, warna = HITAM, jempol = false } = {}) => L => {
  L.add('batang', pipa([[0, 0, 0], [0, condong * .25, h * .5], [0, condong, h]], .013), BESI);
  L.add('pegangan', jempol ? `${silinder(.022, .13, 0, condong, h + .03, 'z', 12)} | add(${silinder(.012, .03, 0, condong, h + .1, 'z', 8)})` : bola(.03, .03, .034, 0, condong, h + .015), warna);
  if (pasak) L.add('sepatu', `${kotak(.07, .2, .03, 0, 0, .014, .008)} | add(${bubut([[0, 0], [.045, 0], [.03, .05], [.016, .08], [0, .08]], 8)} | move(0,0,0.02))`, HITAM);
};
// sepasang tuas kemudi tank: gagang karet + pelat celah bergerigi
const tuasKemudi = (jarak = .34, h = .52) => L => {
  DUA.forEach(([s]) => {
    L.add('batang', pipa([[s * jarak / 2, 0, .02], [s * jarak / 2, .03, h * .55], [s * jarak * .46, .12, h]], .015), BESI);
    L.add('gagang', pipa([[s * jarak * .466, .105, h - .07], [s * jarak * .455, .145, h + .07]], .023), KARET);
    L.add('sepatu', `${kotak(.06, .26, .05, s * jarak / 2, 0, .025, .01)} | add(${prismaX(lingkar(18, .1, (a, b) => [a, b + .05]).filter(([, b]) => b >= .04), s * jarak / 2 - .012 + .03, s * jarak / 2 + .012 + .03)})`, HITAM);
  });
  L.add('palang', silinder(.018, jarak + .16, 0, 0, .05, 'x', 12), BESI);
};
// pedal: n injakan karet beralur di lengan baja; asal = lantai, injakan condong ke arah sopir
const pedal = (n = 3, jarak = .13) => L => {
  const xs = deret(-(n - 1) / 2, (n - 1) / 2, n).map(i => i * jarak);
  L.ulang('lengan', pipa([[0, -.14, .01], [0, -.1, .1], [0, -.02, .17]], .011), xs.map(x => [x, 0, 0]), BESI);
  L.ulang('injakan', `${kotak(.085, .022, .12, 0, 0, 0, .008)} | add(${kotak(.03, .016, .1, 0, .013, 0)}) | rot(32,0,0)`, xs.map(x => [x, 0, .18]), KARET);
  L.add('poros', silinder(.014, jarak * (n - 1) + .1, 0, -.14, .02, 'x', 10), HITAM);
};
// kemudi lingkaran + batang; asal = pusat lingkaran
const kemudi = (r = .2, miring = -50, batang = .55) => L => {
  L.add('lingkar', `torus(${r},0.016,segs=22,rings=5) | rot(${miring},0,0)`, HITAM);
  L.add('jari', `${kotak(r * 1.95, .03, .012)} | add(${kotak(.03, r * .98, .012, 0, -r * .49)}) | add(${bubut([[0, -.02], [.05, -.02], [.05, .008], [.035, .024], [0, .026]], 18)}) | rot(${miring},0,0)`, BESI);
  L.add('batang', `${silinder(.018, batang, 0, 0, -batang / 2 - .01, 'z', 12)} | add(${silinder(.03, batang * .5, 0, 0, -batang * .7, 'z', 12)}) | rot(${miring},0,0)`, HITAM);
};

/* ---------- alat ukur & listrik ---------- */
// papan jarum; asal = tengah papan, muka ke +y. jam = [[x, z, r, sudutJarum], …]; sakelar = [[x, z], …]
const papanJarum = (w, h, jam, { sakelar = [], lampu = [], bahan = HITAM, tebal = .045 } = {}) => L => {
  L.add('papan', `${prismaY(rrect(w / 2, h / 2, Math.min(.03, h * .2), Math.min(.03, h * .2), 3), -tebal, 0)} | bevel(sharp,0.006)`, bahan);
  L.ulang('sekrup', silinder(.008, .008, 0, .003, 0, 'y', 6), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (w / 2 - .02), 0, b * (h / 2 - .02)]), KROM);
  [...new Set(jam.map(j => j[2]))].forEach((r, i) => {
    const J = jam.filter(j => j[2] === r).map(([x, z, , a]) => [x, z, a]);
    L.ulang(`jam_bingkai${'abc'[i] || i}`, `${bubut([[r * .84, 0], [r, 0], [r, .014], [r * .92, .02], [r * .84, .014], [r * .84, 0]], 16)} | rot(-90,0,0)`, J.map(([x, z]) => [x, 0, z]), KROM);
    L.ulang(`jam_muka${'abc'[i] || i}`, silinder(r * .86, .008, 0, .003, 0, 'y', 20), J.map(([x, z]) => [x, 0, z]), MUKA_JAM);
    L.ulang(`jam_garis${'abc'[i] || i}`, lingkar(7, r * .68, (a, b, t) => kotak(r * .2, .003, r * .055, 0, 0, 0, 0, [0, (-t * 180) / Math.PI, 0]) + ` | move${P(a, .008, b)}`, -.52).reduce((a, b) => `${a} | add(${b})`), J.map(([x, z]) => [x, 0, z]), HITAM);
    L.ulang(`jam_jarum${'abc'[i] || i}`, `${kotak(r * .09, .004, r * .74, 0, .0115, r * .28)} | add(${silinder(r * .12, .008, 0, .011, 0, 'y', 8)})`, J.map(([x, z]) => [x, 0, z]), JARUM, J.map(([, , a]) => [0, a, 0]));
  });
  if (sakelar.length) L.ulang('sakelar', `${silinder(.012, .012, 0, .005, 0, 'y', 8)} | add(${silinder(.005, .035, 0, .024, .008, 'y', 6)})`, sakelar.map(([x, z]) => [x, 0, z]), KROM);
  if (lampu.length) L.ulang('lampu', bola(.013, .012, .013, 0, .004, 0), lampu.map(([x, z]) => [x, 0, z]), LAMPU_MERAH);
};
// jam tunggal bundar, muka ke +y lalu didongakkan a derajat
const jamBundar = (r, a = 0, jarum = 30) => L => {
  const D = b => `${b} | rot(${a},0,0)`;
  L.add('bingkai', D(`${bubut([[0, -r * .9], [r * .7, -r * .9], [r, -r * .3], [r, .014], [r * .92, .02], [r * .84, .012], [r * .84, 0], [0, 0]], 18)} | rot(-90,0,0)`), KROM);
  L.add('muka', D(silinder(r * .85, .008, 0, .004, 0, 'y', 20)), MUKA_JAM);
  L.add('garis', D(lingkar(9, r * .68, (c, s, t) => kotak(r * .2, .003, r * .06, 0, 0, 0, 0, [0, (-t * 180) / Math.PI, 0]) + ` | move${P(c, .009, s)}`, -.7).reduce((x, y) => `${x} | add(${y})`)), HITAM);
  L.add('jarum', D(`${kotak(r * .09, .004, r * .74, 0, 0, r * .28)} | add(${silinder(r * .12, .008, 0, 0, 0, 'y', 8)}) | rot(0,${jarum},0) | move(0,0.0125,0)`), JARUM);
};
// radio lapangan 2 kotak di rak; asal = tengah dasar, muka ke +y
const radio = ({ dua = true, bahan = CAT('#4f5745', .7), tangan = true } = {}) => L => {
  const kotakRadio = (n, x, z, w, h) => {
    L.add(`${n}_badan`, `${kotak(w, .24, h, x, 0, z + h / 2, .012)}`, bahan);
    L.add(`${n}_muka`, `${kotak(w - .04, .016, h - .04, x, .124, z + h / 2, .005)}`, HITAM);
    L.add(`${n}_skala`, `${kotak(w * .34, .01, h * .2, x - w * .2, .135, z + h * .72, .003)} | add(${silinder(h * .13, .01, x + w * .24, .135, z + h * .68, 'y', 18)})`, MUKA_JAM);
    L.add(`${n}_jarum`, `${kotak(.006, .006, h * .17, x - w * .16, .142, z + h * .72)} | add(${kotak(.006, .006, h * .1, x + w * .24, .142, z + h * .7, 0, [0, 25, 0])})`, JARUM);
    L.ulang(`${n}_kenop`, `${bubut([[0, 0], [.024, 0], [.02, .025], [0, .025]], 12)} | rot(-90,0,0)`, deret(-.34, .34, 5).map(u => [x + u * w, .13, z + h * .24]), KREM2);
    L.ulang(`${n}_pegangan`, pipa([[0, 0, -h * .22], [0, .045, -h * .22], [0, .045, h * .22], [0, 0, h * .22]], .008), [[x - w / 2 + .03, .125, z + h / 2], [x + w / 2 - .03, .125, z + h / 2]], KROM);
  };
  kotakRadio('a', dua ? -.14 : 0, .04, .4, .26);
  if (dua) kotakRadio('b', .2, .04, .24, .2);
  L.add('rak', `${kotak(dua ? .74 : .46, .27, .025, dua ? .01 : 0, 0, .02, .005)} | add(${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => kotak(.03, .03, .02, (dua ? .01 : 0) + a * (dua ? .33 : .19), b * .1, .009)).reduce((a, b) => `${a} | add(${b})`)})`, BESI);
  L.add('kabel', `${pipa(lengkung([[-.24, .13, .08], [-.25, .19, .03], [-.05, .2, .0], [.06, .19, .04], [.1, .13, .1]], 2), .007)}`, HITAM);
  const xg = dua ? .3 : .235;
  if (tangan) L.add('gagang_bicara', `${pipa([[xg, .13, .1], [xg, .17, .13], [xg, .17, .23], [xg, .13, .26]], .014)} | add(${silinder(.028, .03, xg, .12, .1, 'y', 12)}) | add(${silinder(.028, .03, xg, .12, .26, 'y', 12)})`, HITAM);
};
// alat dengar bergantung; asal = kait
const alatDengar = () => L => {
  L.add('busur', pipa(lingkar(16, .085, (a, b) => [a, 0, b * 1.1 - .09]).filter(p => p[2] > -.12).sort((a, b) => a[0] - b[0]), .009), HITAM);
  L.ulang('kuping', `${bubut([[0, 0], [.042, 0], [.045, .02], [.03, .035], [0, .035]], 14)} | rot(0,90,0)`, [[-.1, 0, -.13], [.066, 0, -.13]], HITAM);
  L.add('kait', `${silinder(.007, .06, 0, -.02, .012, 'y', 8)}`, KROM);
  L.add('kabel', pipa(lengkung([[-.08, 0, -.165], [-.1, .01, -.26], [-.04, 0, -.33], [.02, 0, -.27]], 3), .005), HITAM);
};
// periskop dalam: kotak prisma + bantalan dahi; asal = langit-langit, orang di +y
const periskop = () => L => {
  L.add('badan', `${kotak(.2, .1, .2, 0, 0, -.1, .012)} | add(${kotak(.24, .13, .025, 0, 0, -.014, .006)})`, HITAM);
  L.add('kaca', kotak(.15, .012, .06, 0, .05, -.135, .003), KACA);
  L.add('bantalan', `${silinder(.024, .2, 0, .06, -.075, 'x', 12)}`, KULIT);
  L.add('gagang', `${pipa([[-.1, 0, -.17], [-.15, .01, -.18]], .01)} | add(${pipa([[.1, 0, -.17], [.15, .01, -.18]], .01)})`, KROM);
};
// lampu kabin kubah berkawat; asal = langit-langit
const lampuKabin = () => L => {
  L.add('dasar', `${bubut([[0, -.022], [.062, -.022], [.07, 0], [0, 0]], 18)}`, HITAM);
  L.add('kaca', bola(.05, .05, .04, 0, 0, -.02), LAMPU);
  L.add('kawat', `${pipa([[-.06, 0, -.015], [-.045, 0, -.05], [0, 0, -.068], [.045, 0, -.05], [.06, 0, -.015]], .005)}`, KROM);
  L.add('kawat', `${pipa([[0, -.06, -.015], [0, -.045, -.05], [0, 0, -.068], [0, .045, -.05], [0, .06, -.015]], .005)}`, KROM);
};
// jalur kabel/pipa di dinding dengan kotak sambung di ujung
const kabelDinding = (titik, r = .011) => L => {
  L.add('pipa', pipa(titik, r), BESI);
  L.ulang('sambung', kotak(.06, .06, .06, 0, 0, 0, .01), [titik[0], titik[titik.length - 1]], HITAM);
};

/* ---------- perlengkapan ---------- */
const pemadam = () => L => {                                                   // asal = dasar tabung, menempel dinding di −y
  L.add('tabung', bubut([[0, 0], [.055, 0], [.06, .015], [.06, .27], [.045, .32], [.02, .34], [0, .34]], 18), MERAH);
  L.add('kepala', `${silinder(.018, .05, 0, 0, .36, 'z', 10)} | add(${pipa([[0, -.02, .385], [0, .07, .4]], .009)}) | add(${pipa([[0, .02, .36], [.05, .05, .34], [.07, .05, .2], [.065, .04, .1]], .01)})`, HITAM);
  L.ulang('klem', `${bubut([[.061, -.012], [.068, -.012], [.068, .012], [.061, .012], [.061, -.012]], 18)} | add(${kotak(.05, .03, .024, 0, -.075, 0)})`, [[0, 0, .08], [0, 0, .23]], BESI);
};
const kotakAlat = (bahan = CAT('#5a6048')) => L => {                            // asal = dasar
  L.add('badan', `${kotak(.44, .2, .15, 0, 0, .075, .008)} | add(${kotak(.45, .21, .035, 0, 0, .165, .01)})`, bahan);
  L.add('gagang', pipa([[-.08, 0, .18], [-.08, 0, .215], [.08, 0, .215], [.08, 0, .18]], .01), HITAM);
  L.ulang('kunci', `${kotak(.035, .012, .06, 0, 0, 0, .003)}`, [[-.13, .108, .145], [.13, .108, .145]], KROM);
  L.ulang('rusuk', kotak(.012, .206, .13), [[-.2, 0, .07], [.2, 0, .07]], bahan);
};
const petiPeluru = (buka = false, bahan = CAT('#565d42')) => L => {              // kaleng amunisi; asal = dasar
  L.add('badan', buka ? `${kotak(.15, .3, .18, 0, 0, .09, .008)} | cut(${kotak(.13, .28, .18, 0, 0, .105)})` : `${kotak(.15, .3, .18, 0, 0, .09, .008)} | add(${kotak(.162, .312, .03, 0, 0, .185, .006)})`, bahan);
  if (buka) {
    L.add('tutup', `${kotak(.162, .312, .025, .09, 0, 0)} | rot(0,-105,0) | move(0.085,0,0.19)`, bahan);
    L.ulang('selongsong', `cyl(0.011,0.11,segs=8,axis=x)`, deret(-.11, .11, 7).flatMap(y => [[0, y, .165], [0, y + .012, .142]]), KUNINGAN);
  } else L.add('gagang', pipa([[0, -.06, .2], [0, -.05, .235], [0, .05, .235], [0, .06, .2]], .008), BESI);
  L.add('kunci', kotak(.04, .015, .08, 0, -.155, .14, .004), BESI);
};
const ransel = (gulung = true) => L => {                                       // asal = dasar, punggung di −y
  L.add('badan', `${kotak(.34, .17, .36, 0, 0, .18, .045)}`, KANVAS_TUA);
  L.add('tutup', `${kotak(.355, .19, .13, 0, .004, .31, .04)}`, KANVAS);
  L.ulang('saku', `${kotak(.13, .07, .17, 0, 0, 0, .025)} | add(${kotak(.136, .078, .05, 0, 0, .065, .015)})`, [[-.085, .1, .11], [.085, .1, .11]], KANVAS);
  L.ulang('tali', kotak(.025, .012, .25), [[-.09, .102, .24], [.09, .102, .24]], KULIT);
  if (gulung) {
    L.add('selimut', `${silinder(.065, .4, 0, 0, .425, 'x', 14)}`, SELIMUT);
    L.ulang('selimut_tali', 'cyl(0.069,0.022,segs=14,axis=x)', [[-.11, 0, .425], [.11, 0, .425]], KULIT);
  }
};
// senapan laras panjang berdiri; asal = popor di lantai, laras ke +z, sisi atas ke −y
const senapan = () => L => {
  L.add('popor', `${prismaX([[-.02, 0], [.1, .015], [.085, .12], [.045, .3], [.05, .42], [.04, .86], [.0, .86], [-.01, .42], [-.012, .32], [-.03, .2]], -.02, .02)} | bevel(sharp,0.009)`, GAGANG);
  L.add('laras', `${silinder(.011, .78, 0, -.004, .82, 'z', 10)} | add(${kotak(.03, .035, .2, 0, -.01, .42, .006)}) | add(${kotak(.012, .02, .03, 0, -.02, 1.17)}) | add(${pipa([[.012, -.01, .38], [.055, .0, .38]], .008)}) | add(${bola(.013, .013, .013, .06, 0, .38)})`, SENJATA);
  L.add('pelatuk', `${pipa([[0, .045, .32], [0, .085, .33], [0, .09, .38], [0, .05, .41]], .006)}`, SENJATA);
  L.add('tali', pipa(lengkung([[0, .07, .12], [0, .12, .35], [0, .11, .6], [0, .045, .78]], 3), .009), KULIT);
};
// rebahkan benda tegak: laras/puncak ke +y, sisi depan (−y) jadi atas; arahkan lagi dengan putarZ di taruh
const tidur = fn => condong(fn, -90);
const condong = (fn, a) => L => {
  const A = new Rakit();
  fn(A);
  A.isi.forEach(q => { if (q.titik) throw new Error('condong: instansi'); L.add(q.nama, `${q.bentuk} | rot(${f(a)},0,0)`, q.bahan); });
};
const botolAir = () => L => {                                                  // asal = gantungan
  L.add('badan', bola(.075, .045, .09, 0, 0, -.15), SELIMUT);
  L.add('tutup', silinder(.02, .035, 0, 0, -.05, 'z', 10), HITAM);
  L.add('tali', `${pipa([[-.072, 0, -.15], [-.05, 0, -.03], [0, 0, .03], [.05, 0, -.03], [.072, 0, -.15]], .007)} | add(${kotak(.03, .098, .19, 0, 0, -.152, .01)})`, KULIT);
};
const peta = (w = .34, d = .26) => L => {                                       // papan peta datar; asal = tengah bawah. garis kontur + jalur, tanpa tulisan
  L.add('papan', `${kotak(w, d, .012, 0, 0, .006, .003)}`, GAGANG);
  L.add('kertas', kotak(w * .92, d * .9, .005, 0, 0, .0145), KERTAS);
  L.add('garis', `${pipa(lengkung([[-w * .4, -d * .2, .018], [-w * .15, d * .1, .018], [w * .1, -d * .05, .018], [w * .4, d * .22, .018]], 3), .003)} | add(${pipa(lengkung([[-w * .3, d * .3, .018], [-w * .05, d * .22, .018], [w * .15, d * .32, .018]], 3), .0025)})`, JARUM);
  L.add('kontur', `${pipa(lingkar(12, .05, (a, b) => [a * 1.2 + w * .2, b - d * .2, .018]).concat([[w * .2 + .06, -d * .2, .018]]), .0022)} | add(${pipa(lingkar(10, .028, (a, b) => [a * 1.2 + w * .2, b - d * .2, .018]).concat([[w * .2 + .0336, -d * .2, .018]]), .0022)})`, SELIMUT);
  L.add('jepit', kotak(.08, .025, .016, 0, -d * .46, .018, .004), KROM);
  L.add('pensil', `${silinder(.005, .14, w * .1, d * .3, .022, 'x', 6)}`, KUNINGAN);
};
const selimutLipat = (w = .36, d = .28, bahan = SELIMUT) => L => {
  [0, 1, 2].forEach(i => L.add('lapis', `${kotak(w - i * .012, d - i * .01, .042, (i % 2) * .008, 0, .021 + i * .04, .016)}`, i === 1 ? KANVAS : bahan));
};
const tasMedis = () => L => {                                                  // tas bahu dokter, polos tanpa lambang
  L.add('badan', kotak(.32, .15, .24, 0, 0, .12, .03), KANVAS);
  L.add('tutup', `${kotak(.33, .165, .1, 0, .004, .2, .025)}`, KANVAS_TUA);
  L.ulang('gesper', kotak(.03, .012, .07, 0, 0, 0, .003), [[-.09, .09, .16], [.09, .09, .16]], KROM);
  L.add('tali', pipa(lengkung([[-.16, 0, .2], [-.13, 0, .36], [.0, 0, .42], [.13, 0, .36], [.16, 0, .2]], 3), .01), KULIT);
};

/* ---------- amunisi meriam ---------- */
// peluru berdiri (pangkal di asal, hidung +z)
const bentukPeluru = (r, h) => [bubut([[0, 0], [r * 1.1, 0], [r * 1.1, h * .02], [r, h * .035], [r, h * .56], [r * .84, h * .62], [0, h * .62]], 10), `${bubut([[0, h * .6], [r * .8, h * .6], [r * .8, h * .74], [r * .66, h * .86], [r * .34, h * .96], [0, h]], 10)}`];
function peluru(K, n, titik, r, h, putar) {
  const [a, b] = bentukPeluru(r, h);
  K.ulang(`${n}_selongsong`, a, titik, KUNINGAN, putar);
  K.ulang(`${n}_hidung`, b, titik, BAJA_TUA, putar);
}
// rak peluru tegak menempel dinding: baki, sekat, pita penahan; asal = dasar tengah, baris sepanjang x lokal
const rakTegak = (n, baris, r, h, bahan = BESI) => L => {
  const j = r * 2.5, w = n * j + .02, d = baris * j + .02;
  peluru(L, 'peluru', deret(0, baris - 1, baris).flatMap(b => deret(0, n - 1, n).map(i => [(i - (n - 1) / 2) * j, (b - (baris - 1) / 2) * j, .018])), r, h);
  L.add('baki', `${kotak(w, d, .02, 0, 0, .01)} | add(${kotak(w, .014, .06, 0, d / 2, .035)}) | add(${kotak(w, .014, .06, 0, -d / 2, .035)})`, bahan);
  L.add('pita', `${kotak(w, .012, .035, 0, d / 2, h * .44)} | add(${kotak(w, .012, .035, 0, -d / 2, h * .44)}) | add(${kotak(.012, d, .035, w / 2, 0, h * .44)}) | add(${kotak(.012, d, .035, -w / 2, 0, h * .44)})`, bahan);
  L.ulang('tiang', kotak(.018, .018, h * .46), [[-w / 2, -d / 2, h * .23], [w / 2, -d / 2, h * .23], [-w / 2, d / 2, h * .23], [w / 2, d / 2, h * .23]], bahan);
};
// rak peluru rebah: hidung ke −y, pangkal kuningan menghadap awak; n kolom × t tingkat; asal = dasar tengah
const rakRebah = (n, t, r, h, bahan = BESI) => L => {
  const j = r * 2.6, w = n * j + .03, H = t * j + .03;
  const titik = deret(0, t - 1, t).flatMap(b => deret(0, n - 1, n).map(i => [(i - (n - 1) / 2) * j, h * .48, .02 + (b + .5) * j]));
  peluru(L, 'peluru', titik, r, h, titik.map(() => [90, 0, 0]));
  L.ulang('bingkai', `${kotak(w, .02, H, 0, 0, H / 2)} | cut(${titik.map(([x, , z]) => `cyl(${f(r * 1.12)},0.2,segs=8,axis=y) | move${P(x, 0, z)}`).reduce((a, b) => `${a} | add(${b})`)})`, [[0, -.32 * h, 0], [0, .3 * h, 0]], bahan);
  L.add('alas', `${kotak(w, h * .7, .014, 0, 0, .007)}`, bahan);
};

/* ---------- isi menara ---------- */
// sungsang meriam + pelindung hentakan + teropong; asal = poros laras (sumbu meriam), k = skala, sisi = sisi penembak (+1/−1)
const sungsang = (k = 1, sisi = 1, { pelindung = 1, bahan = KREM2, maju = 0, mg = true } = {}) => L => {
  const s = sisi;
  L.add('tabung', `${bubut([[0, -.25 * k + maju], [.105 * k, -.25 * k + maju], [.105 * k, .12 * k], [.13 * k, .14 * k], [.13 * k, .3 * k], [0, .3 * k]], 22)} | rot(-90,0,0)`, ABU_ISI);
  L.add('blok', `${kotak(.34 * k, .3 * k, .34 * k, 0, .44 * k, 0, .025 * k)} | cut(${silinder(.06 * k, .3 * k, 0, .56 * k, 0, 'y', 20)}) | cut(${kotak(.15 * k, .1 * k, .5 * k, 0, .5 * k, .16 * k)})`, ABU_ISI);
  L.add('baji', `${kotak(.14 * k, .09 * k, .3 * k, 0, .5 * k, -.2 * k, .008)}`, KROM);
  L.add('kamar', `${bubut([[.046 * k, 0], [.066 * k, 0], [.066 * k, .02 * k], [.046 * k, .02 * k], [.046 * k, 0]], 20)} | rot(-90,0,0) | move(0,${f(.585 * k)},0)`, KROM);
  L.add('tuas_blok', `${pipa([[-s * .18 * k, .47 * k, .06 * k], [-s * .24 * k, .47 * k, .08 * k], [-s * .24 * k, .6 * k, .2 * k]], .014 * k)}`, HITAM);
  L.add('tuas_blok_bola', bola(.026 * k, .026 * k, .026 * k, -s * .24 * k, .61 * k, .21 * k), HITAM);
  // buaian + 2 tabung hentak
  L.add('buaian', `${kotak(.26 * k, .5 * k, .06 * k, 0, .03 * k, -.15 * k, .012)}`, bahan);
  L.add('hentak', DUA.map(([q]) => `${silinder(.036 * k, .62 * k, q * .1 * k, .08 * k, .155 * k, 'y', 14)}`).join(' | add(') + ')', bahan);
  if (pelindung) {
    const Y = (.62 + .52 * pelindung) * k;
    const hp = (Y - .3 * k) / 2, tp = (Y + .3 * k) / 2, pelat = (a, c, r, x0, x1) => prismaX(rrect(a, c, r, r, 3).map(([u, v]) => [u + tp, v]), x0, x1);
    DUA.forEach(([q]) => L.add('pelindung', pelat(hp, .17 * k, .05 * k, q * .215 * k - .007, q * .215 * k + .007) + (hp > .16 ? ` | cut(${pelat(hp - .06, .17 * k - .055, .03, q * .215 * k - .05, q * .215 * k + .05)})` : ''), bahan));
    L.add('pelindung_belakang', `${pipa([[-.215 * k, Y - .01, .1 * k], [-.215 * k, Y + .03, .1 * k], [.215 * k, Y + .03, .1 * k], [.215 * k, Y - .01, .1 * k]], .012)} | add(${kotak(.44 * k, .02, .16 * k, 0, Y + .02, -.02 * k, .006)})`, bahan);
    L.add('bantal_belakang', kotak(.36 * k, .035, .12 * k, 0, Y - .008, -.02 * k, .014), KULIT);
    L.add('kantong', `${loftZ([[-.42 * k, rrect(.13 * k, .1 * k, .03, .03, 3).map(([a, b]) => [a, b + .82 * k])], [-.18 * k, rrect(.19 * k, .15 * k, .03, .03, 3).map(([a, b]) => [a, b + .82 * k])]])}`, KANVAS_TUA);
    L.add('kantong_bingkai', pipa([[-.2 * k, .66 * k, -.175 * k], [.2 * k, .66 * k, -.175 * k], [.2 * k, .98 * k, -.175 * k], [-.2 * k, .98 * k, -.175 * k], [-.2 * k, .66 * k, -.175 * k]], .009), BESI);
  }
  // teropong bidik + bantalan dahi, roda dongak, senapan sejajar di sisi pengisi
  const xt = s * .29 * k;
  L.add('teropong', `${bubut([[0, -.2 * k], [.026 * k, -.2 * k], [.026 * k, .22 * k], [.036 * k, .23 * k], [.036 * k, .38 * k], [0, .38 * k]], 16)} | rot(-90,0,0) | move${P(xt, 0, .06 * k)}`, HITAM);
  L.add('teropong_karet', `${bubut([[.018 * k, .37 * k], [.036 * k, .37 * k], [.05 * k, .43 * k], [.034 * k, .43 * k], [.018 * k, .4 * k], [.018 * k, .37 * k]], 10)} | rot(-90,0,0) | move${P(xt, 0, .06 * k)}`, KARET);
  L.add('teropong_dahi', `${silinder(.024 * k, .19 * k, xt, .38 * k, .15 * k, 'x', 12)} | add(${pipa([[xt, .3 * k, .09 * k], [xt, .36 * k, .145 * k]], .01)})`, KULIT);
  L.add('teropong_klem', `${kotak(.13 * k, .03, .05, s * .2 * k, .02, .06 * k)} | add(${kotak(.13 * k, .03, .05, s * .2 * k, .2 * k, .06 * k)})`, bahan);
  L.add('roda_dongak', `torus(${f(.085 * k)},0.011,segs=16,rings=5) | rot(0,90,0) | move${P(s * .33 * k, .14 * k, -.17 * k)}`, HITAM);
  L.add('roda_dongak_jari', `${kotak(.014, .16 * k, .016, s * .33 * k, .14 * k, -.17 * k)} | add(${silinder(.013, .11 * k, s * .28 * k, .14 * k, -.17 * k, 'x', 10)}) | add(${silinder(.011, .06, s * (.33 * k + .03), .14 * k + .07 * k, -.17 * k, 'x', 8)})`, HITAM);
  if (!mg) return;
  L.add('mg', `${kotak(.075, .38 * k, .11, -s * .28 * k, .1 * k, .03 * k, .012)} | add(${pipa([[-s * .28 * k, .3 * k, -.02], [-s * .28 * k, .34 * k, -.09]], .014)})`, SENJATA);
  L.add('mg_peti', kotak(.11, .2, .13, -s * (.28 * k + .1), .12 * k, -.03 * k, .01), CAT('#565d42'));
  L.add('mg_sabuk', `${kotak(.07, .07, .02, -s * (.28 * k + .05), .1 * k, .05 * k, 0, [0, s * 25, 0])}`, KUNINGAN);
};
// roda putar menara: rumah gigi + engkol; asal = di dinding, muka ke +y
const rodaPutar = () => L => {
  L.add('rumah', `${kotak(.14, .12, .2, 0, 0, 0, .02)} | add(${silinder(.05, .16, 0, 0, .1, 'z', 14)})`, ABU_ISI);
  L.add('roda', `torus(0.09,0.011,segs=16,rings=5) | rot(90,0,0) | move(0,0.11,-0.01)`, HITAM);
  L.add('roda_jari', `${kotak(.17, .014, .018, 0, .11, -.01)} | add(${silinder(.014, .08, 0, .08, -.01, 'y', 10)})`, HITAM);
  L.add('engkol', `${silinder(.014, .08, .075, .15, -.01, 'y', 10)}`, GAGANG);
};
// keranjang menara: cincin, lantai bertekstur, tiang, dinding kawat separuh; asal = pusat menara di lantai keranjang; H = tinggi sampai cincin
const keranjang = (r, H, { tiang = [35, 145, 215, 325], bahan = KREM2, lantai = true } = {}) => L => {
  if (lantai) {
  L.add('lantai', bubut([[0, -.03], [r, -.03], [r, 0], [0, 0]], 26), ABU_ISI);
  L.add('bibir', `torus(${f(r - .012)},0.016,segs=24,rings=4) | move(0,0,0.02)`, bahan);
  const alur = deret(-r * .75, r * .75, 7);
  L.ulang('alur', kotak(.11, .022, .008), alur.flatMap(y => { const l = Math.sqrt(r * r - y * y) - .1; return deret(-l, l, Math.max(2, Math.floor((l * 2) / .25))).map(x => [x, y, .003]); }), BESI);
  L.ulang('tiang', `${silinder(.018, H, 0, 0, H / 2, 'z', 10)} | add(${kotak(.07, .07, .02, 0, 0, .012, .004)})`, tiang.map(a => [(r - .035) * Math.cos((a * Math.PI) / 180), (r - .035) * Math.sin((a * Math.PI) / 180), 0]), bahan);
  }
  L.add('cincin', bubut([[r - .05, H - .035], [r + .015, H - .035], [r + .015, H], [r - .05, H], [r - .05, H - .035]], 26), ABU_ISI);
  L.ulang('cincin_gigi', kotak(.022, .03, .03), lingkar(22, r - .055, (a, b) => [a, b, H - .02]), BESI, lingkar(22, 1, (a, b, t) => [0, 0, (t * 180) / Math.PI]));
};

/* ---------- mesin ---------- */
// mesin bensin V: blok, 2 kepala berbusi & kabel, saluran buang, saringan udara, kipas + sabuk, dinamo; asal = dasar tengah, kipas di +y
const mesinV = ({ L: P0 = 1.0, w = .5, h = .5, sil = 6, bahan = CAT('#5f6a5c', .6, .2) } = {}) => L => {
  const p = P0 / 2;
  L.add('bak', `${prismaY([[-w * .3, 0], [w * .3, 0], [w * .42, h * .22], [w * .42, h * .42], [w * .2, h * .62], [-w * .2, h * .62], [-w * .42, h * .42], [-w * .42, h * .22]], -p, p)} | bevel(sharp,0.012)`, bahan);
  DUA.forEach(([s]) => {
    const M1 = b => `${b} | rot(0,${s * 38},0) | move${P(s * w * .3, 0, h * .5)}`;
    L.add('kepala', M1(`${kotak(w * .3, P0 * .94, h * .3, 0, 0, h * .15, .014)} | add(${kotak(w * .26, P0 * .9, h * .1, 0, 0, h * .34, .02)})`), bahan);
    L.add('tutup_kepala', M1(deret(-p * .8, p * .8, 4).map(y => silinder(.014, .02, 0, y, h * .395, 'z', 6)).reduce((a, b) => `${a} | add(${b})`)), KROM);
    const ys = deret(-p * .78, p * .78, sil);
    L.ulang('buang', pipa([[0, 0, 0], [s * w * .1, 0, -.01], [s * w * .15, 0, -h * .12]], .022), ys.map(y => [s * w * .5, y, h * .54]), BAJA_TUA);
    L.add('buang_pipa', `${silinder(.034, P0 * .94, s * w * .66, 0, h * .4, 'y', 14)}`, BAJA_TUA);
    L.ulang('busi', `${silinder(.011, .05, 0, 0, 0, 'z', 8)} | rot(0,${-s * 40},0)`, ys.map(y => [s * w * .2, y, h * .82]), KREM);
    L.add('kabel_busi', `${silinder(.014, P0 * .82, s * w * .13, 0, h * .87, 'y', 8)}`, HITAM);
    ys.forEach((y, i) => { if (i % 2 === 0) L.add('kabel_busi', pipa(lengkung([[s * w * .2, y, h * .85], [s * w * .17, y + .02, h * .93], [s * w * .13, y + .05, h * .88]], 2), .006), HITAM); });
  });
  L.add('saringan', `${bubut([[0, 0], [w * .1, 0], [w * .1, .03], [w * .24, .04], [w * .24, .12], [w * .2, .14], [0, .14]], 16)} | move${P(0, -p * .35, h * .84)}`, HITAM);
  L.add('karburator', `${kotak(w * .2, .16, h * .24, 0, -p * .35, h * .74, .015)} | add(${silinder(.02, P0 * .5, 0, p * .2, h * .74, 'y', 10)})`, KUNINGAN);
  L.add('dinamo', `${silinder(.07, .24, s0(w), p * .72, h * .2, 'y', 16)} | add(${silinder(.045, .04, s0(w), p * .72 + .14, h * .2, 'y', 14)})`, HITAM);
  L.add('kipas_poros', `${silinder(.05, .1, 0, p + .05, h * .4, 'y', 12)} | add(${silinder(.09, .03, 0, p + .04, h * .4, 'y', 12)}) | add(${silinder(.09, .03, 0, p + .04, h * .12, 'y', 12)})`, BESI);
  L.ulang('kipas', `${kotak(.075, .008, h * .34, 0, 0, h * .2, .003)} | rot(0,0,24)`, lingkar(6, 1, () => [0, p + .09, h * .4]), BAJA_TUA, lingkar(6, 1, (a, b, t) => [0, (t * 180) / Math.PI, 0]));
  L.add('sabuk', `${prismaY([[-.095, h * .12], [-.095, h * .4], [.095, h * .4], [.095, h * .12]], p + .03, p + .05)} | cut(${prismaY([[-.08, h * .1], [-.08, h * .42], [.08, h * .42], [.08, h * .1]], p, p + .1)})`, KARET);
  L.add('selang', pipa(lengkung([[w * .1, p, h * .6], [w * .12, p + .08, h * .72], [w * .2, p + .17, h * .75]], 3), .028), KARET);
  L.add('kaki', `${kotak(w * 1.05, .06, .05, 0, -p * .7, h * .12)} | add(${kotak(w * 1.05, .06, .05, 0, p * .7, h * .12)})`, BESI);
};
const s0 = w => -w * .52;
// mesin sebaris (truk/jip/panser): blok, kepala, busi, saluran, saringan; asal = dasar tengah, kipas di −y (depan)
const mesinBaris = ({ L: P0 = .9, w = .3, h = .6, sil = 6, bahan = CAT('#5f6a5c', .6, .2) } = {}) => L => {
  const p = P0 / 2, ys = deret(-p * .8, p * .8, sil);
  L.add('blok', `${kotak(w, P0, h * .6, 0, 0, h * .4, .02)} | add(${kotak(w * .7, P0 * .8, h * .14, 0, 0, h * .07, .02)}) | add(${kotak(w * .86, P0 * .98, h * .16, 0, 0, h * .78, .012)})`, bahan);
  L.ulang('busi', `${silinder(.013, .07, 0, 0, 0, 'z', 8)} | add(${silinder(.02, .02, 0, 0, -.03, 'z', 6)})`, ys.map(y => [w * .12, y, h * .9]), KREM);
  L.add('kabel_busi', `${pipa(lengkung([[w * .12, -p * .8, h * .96], [w * .3, -p * .3, h * 1.02], [w * .3, p * .3, h * 1.02], [w * .12, p * .8, h * .96]], 3), .009)}`, HITAM);
  L.ulang('cabang', pipa([[0, 0, 0], [.07, 0, 0], [.1, 0, -.05]], .021), ys.map(y => [w / 2 - .01, y, h * .66]), BAJA_TUA);
  L.add('buang', `${silinder(.036, P0 * .92, w / 2 + .1, 0, h * .56, 'y', 14)}`, BAJA_TUA);
  L.add('saringan', `${bubut([[0, 0], [.03, 0], [.03, .08], [.12, .09], [.12, .2], [.1, .22], [0, .22]], 20)} | move${P(-w * .3, p * .25, h * .82)}`, HITAM);
  L.add('dinamo', `${silinder(.06, .22, -w * .72, -p * .5, h * .4, 'y', 16)}`, HITAM);
  L.add('kipas_poros', `${silinder(.035, .1, 0, -p - .05, h * .55, 'y', 12)} | add(${silinder(.08, .025, 0, -p - .03, h * .55, 'y', 18)}) | add(${silinder(.09, .025, 0, -p - .03, h * .22, 'y', 18)})`, BESI);
  L.ulang('kipas', `${kotak(.07, .008, h * .32, 0, 0, h * .19, .003)} | rot(0,0,24)`, lingkar(5, 1, () => [0, -p - .09, h * .55]), BAJA_TUA, lingkar(5, 1, (a, b, t) => [0, (t * 180) / Math.PI, 0]));
};
// dinding api: pelat berusuk + pintu periksa + baut; asal = tengah dasar, muka ke −y
// bahu = [lebar atas, tinggi mulai melebar] untuk ruang tank berbentuk T
const dindingApi = (w, h, { bahan = KREM, bahu = null, poli = null } = {}) => L => {
  L.add('pelat', poli ? prismaY(poli, -.0125, .0125) : bahu ? prismaY([[-w / 2, 0], [w / 2, 0], [w / 2, bahu[1]], [bahu[0] / 2, bahu[1]], [bahu[0] / 2, h], [-bahu[0] / 2, h], [-bahu[0] / 2, bahu[1]], [-w / 2, bahu[1]]], -.0125, .0125) : kotak(w, .025, h, 0, 0, h / 2), bahan);
  L.add('rusuk', `${kotak(.04, .03, h * .96, -w * .34, -.022, h / 2)} | add(${kotak(.04, .03, h * .96, w * .34, -.022, h / 2)})`, KREM2);
  L.add('pintu', `${kotak(w * .42, .025, h * .5, 0, -.022, h * .45, .008)}`, KREM2);
  L.add('pintu_engsel', `${silinder(.012, .09, -w * .21, -.04, h * .6, 'z', 8)} | add(${silinder(.012, .09, -w * .21, -.04, h * .3, 'z', 8)}) | add(${pipa([[w * .16, -.035, h * .4], [w * .16, -.075, h * .4], [w * .16, -.075, h * .52], [w * .16, -.035, h * .52]], .009)})`, HITAM);
  L.ulang('baut', silinder(.012, .014, 0, 0, 0, 'y', 6), deret(-w * .46, w * .46, 6).flatMap(x => [[x, -.018, h * .05], [x, -.018, h * .95]]), BESI);
};
// kotak persneling + poros di lantai (depan tank); asal = lantai, tengah
const persneling = (w = .5, d = .6, h = .34) => L => {
  L.add('rumah', `${prismaX([[-d / 2, 0], [d / 2, 0], [d * .42, h * .7], [d * .2, h], [-d * .3, h], [-d / 2, h * .6]], -w / 2, w / 2)} | bevel(sharp,0.025,segs=2)`, ABU_ISI);
  L.ulang('rusuk', prismaX([[-d * .47, .01], [d * .47, .01], [d * .43, h * .72], [d * .21, h + .015], [-d * .31, h + .015], [-d * .49, h * .62]], -.012, .012), [[-w * .3, 0, 0], [w * .3, 0, 0]], ABU_ISI);
  L.ulang('baut', silinder(.013, .02, 0, 0, 0, 'z', 6), deret(-w * .4, w * .4, 5).map(x => [x, -.02, h + .005]), KROM);
};

/* ---------- pelapis dinding dalam ---------- */
// rongga(d) = bentuk ruang yang menyusut d; pelapis = kulit tipis 1,4 cm menempel di dinding dalam (cat interior)
function pelapis(K, nama, rongga, lubang, buka, bahan, awalan = '') {
  K.kulit(nama, rongga(.003), [rongga(.017), ...lubang], buka, bahan, awalan);
}

/* ---------- palka yang bisa dibuka ---------- */
// daun palka persegi membulat, engsel di sisi belakang (+y): part r_<id>, rotation.x 0..−1,9 = terbuka. a, b = setengah lebar & panjang; z = alas daun
function palka(K, id, x, y, z, a, b, cat, { periskop: per = false, anak = '', gt = .09, gd = .04 } = {}) {   // gt, gd = tinggi gagang luar & dalam gagang dalam
  K.add(`r_${id}_daun`, `${prismaZ(rrect(a, b, .1, .1, 4), 0, .045)} | move${P(x, y, z)}`, cat);
  K.add(`r_${id}_engsel`, `${silinder(.02, a * 1.3, x, y + b + .012, z + .022, 'x', 10)} | add(${kotak(.06, .1, .025, x - a * .45, y + b - .04, z + Math.min(.05, gt - .02), .006)}) | add(${kotak(.06, .1, .025, x + a * .45, y + b - .04, z + Math.min(.05, gt - .02), .006)})`, BESI);
  K.add(`r_${id}_gagang`, pipa([[x - .08, y - b * .62, z + .04], [x - .08, y - b * .62, z + gt], [x + .08, y - b * .62, z + gt], [x + .08, y - b * .62, z + .04]], .01), BESI);
  K.add(`r_${id}_gagang_dalam`, `${pipa([[x - .07, y + b * .3, z + .005], [x - .07, y + b * .3, z - gd], [x + .07, y + b * .3, z - gd], [x + .07, y + b * .3, z + .005]], .01)} | add(${kotak(.12, .03, .02, x, y - b * .75, z - .008)})`, BESI);
  if (per) {
    K.add(`r_${id}_periskop`, `${kotak(.17, .14, .1, x, y, z + .085, .015)} | add(${kotak(.21, .05, .02, x, y, z + .145)})`, cat);
    K.add(`r_${id}_kaca`, kotak(.12, .02, .05, x, y - .075, z + .095), KACA);
  }
  PERANG_POROS[K.kunci][id] = [x, z + .02, -(y + b + .012)];
  if (anak) PERANG_ANAK[K.kunci][id] = anak;
}
// kubah komandan berongga: cincin tebal + balok kaca tembus pandang + daun palka bundar berengsel belakang (part r_<id>)
function kupolaBuka(K, id, n, x, y, z, r, t, cat, { kaca = 6, anak = 'menara' } = {}) {
  const rd = r * .94;
  K.add(`${n}_badan`, `${bubut([[rd, -.03], [r * 1.12, -.03], [r * 1.08, t * .7], [r, t], [rd, t], [rd, -.03]], 28)} | move${P(x, y, z)}`, cat);
  K.ulang(`${n}_kaca`, `box${P(r * .42, .05, t * .34)}`, lingkar(kaca, r * 1.075, (a, b) => [x + a, y + b, z + t * .42]), KACA, lingkar(kaca, 1, (a, b, w) => [0, 0, (w * 180) / Math.PI + 90]));
  K.ulang(`${n}_kaca_dalam`, `${kotak(r * .42, .03, t * .42, 0, 0, 0, .006)}`, lingkar(kaca, rd - .008, (a, b) => [x + a, y + b, z + t * .42]), HITAM, lingkar(kaca, 1, (a, b, w) => [0, 0, (w * 180) / Math.PI + 90]));
  K.add(`r_${id}_daun`, `${bubut([[0, 0], [r * .99, 0], [r * .99, .03], [r * .85, .055], [0, .06]], 26)} | move${P(x, y, z + t + .004)}`, cat);
  K.add(`r_${id}_engsel`, `${kotak(.14, .12, .05, x, y + r * 1.02, z + t + .03, .01)} | add(${silinder(.022, .2, x, y + r * 1.1, z + t + .02, 'x', 10)})`, BESI);
  K.add(`r_${id}_gagang`, pipa([[x - .08, y - r * .35, z + t + .05], [x - .08, y - r * .35, z + t + .1], [x + .08, y - r * .35, z + t + .1], [x + .08, y - r * .35, z + t + .05]], .01), BESI);
  K.add(`r_${id}_bantal`, `${bubut([[0, -.03], [r * .6, -.03], [r * .66, -.015], [r * .66, .01], [0, .01]], 20)} | move${P(x, y, z + t)}`, KULIT);
  PERANG_POROS[K.kunci][id] = [x, z + t + .02, -(y + r * 1.1)];
  if (anak) PERANG_ANAK[K.kunci][id] = anak;
}
// senapan mesin depan bagian dalam: badan, gagang pistol, kotak & sabuk peluru; asal = pusat bola dudukan
const mgDalam = () => L => {
  L.add('badan', `${kotak(.08, .3, .1, 0, .2, 0, .012)} | add(${silinder(.035, .12, 0, .04, 0, 'y', 12)})`, SENJATA);
  L.add('gagang', `${prismaX([[.27, -.04], [.33, -.04], [.36, -.16], [.31, -.17]], -.016, .016)}`, GAGANG);
  L.add('peti', kotak(.11, .2, .13, .11, .2, -.05, .01), CAT('#565d42'));
  L.add('sabuk', kotak(.07, .06, .018, .06, .2, .055, 0, [0, 22, 0]), KUNINGAN);
};
function palkaBundar(K, id, x, y, z, r, cat, { anak = '', periskop: per = false } = {}) {
  K.add(`r_${id}_daun`, `${bubut([[0, 0], [r, 0], [r, .035], [r * .88, .06], [0, .066]], 26)} | move${P(x, y, z)}`, cat);
  K.add(`r_${id}_engsel`, `${silinder(.024, r * .8, x, y + r + .015, z + .028, 'x', 10)} | add(${kotak(.05, .12, .025, x - r * .28, y + r - .03, z + .062)}) | add(${kotak(.05, .12, .025, x + r * .28, y + r - .03, z + .062)})`, BESI);
  K.add(`r_${id}_gagang`, pipa([[x - .08, y - r * .45, z + .05], [x - .08, y - r * .45, z + .105], [x + .08, y - r * .45, z + .105], [x + .08, y - r * .45, z + .05]], .01), BESI);
  K.add(`r_${id}_bantal`, `${bubut([[0, -.03], [r * .55, -.03], [r * .62, -.012], [r * .62, .01], [0, .01]], 18)} | move${P(x, y, z)}`, KULIT);
  if (per) K.add(`r_${id}_periskop`, kotak(.18, .14, .08, x, y - r * .28 + .06, z + .1, .012), cat);
  PERANG_POROS[K.kunci][id] = [x, z + .028, -(y + r + .015)];
  if (anak) PERANG_ANAK[K.kunci][id] = anak;
}
// pos sopir tank: kursi, sepasang tuas, pedal, tuas gigi. x, y = kursi; lt = lantai; h = tinggi dudukan
function posSopir(K, { x, y, lt, h = .2, tb = .09, maju = .52, gigi = -1, rz = -.1 }) {
  K.taruh('sopir_kursi', [x, y, lt + h], 0, kursi({ h, tb, rz }));
  K.taruh('sopir_tuas', [x, y - maju, lt], 0, tuasKemudi(.2, .5));
  K.taruh('sopir_pedal', [x, y - maju - .24, lt], 0, pedal(3, .13));
  K.taruh('sopir_gigi', [x + gigi * .27, y - .2, lt], 0, tuas(.46));
}

/* =====================================================================================================
   3. ASET
   ===================================================================================================== */
export const PERANG_POROS = {};
export const PERANG_ANAK = {};
// TITIK[kunci] = {duduk: [[x,y,z,ry,'siapa'],…], berdiri: […], kamera: [[dariX,dariY,dariZ, keX,keY,keZ],…]} di koordinat ENGINE; duduk y = permukaan dudukan, berdiri y = lantai.
export const TITIK = {};
// BUKA[kunci] = part yang disembunyikan (visible = false, di berkas luar DAN -dalam) untuk tampilan potong
export const BUKA = {};
const ASET = {};

/* ---------- 1. TANK SEDANG 1944 (gaya Amerika) ----------
   P badan 5,95 (dengan laras 7,3) × L 2,66 × T 2,95 m. Rantai lebar 0,42 m, roda jalan Ø 0,51 m, 3 bogi berpegas per sisi (2 roda),
   roda gigi depan, roda pemalas belakang. Ciri: menara cor membulat berekor, lambung depan miring 47°, rumah gigi depan membulat. */
PERANG_POROS['tank-sedang-44'] = { menara: [0, 2.0, .3], laras: [0, 2.36, 1.16], bukam: [0, 2.0, .3], palkad: [-.5, 1.988, 1.138], palkas: [.5, 1.988, 1.138], palkak: [.45, 2.89, -.483], palkap: [-.42, 2.725, -.452] };
PERANG_ANAK['tank-sedang-44'] = { laras: 'menara', bukam: 'menara', palkak: 'menara', palkap: 'menara' };
BUKA['tank-sedang-44'] = ['bukaa', 'bukam', 'palkas', 'palkad', 'palkap'];
TITIK['tank-sedang-44'] = {
  duduk: [[.46, .76, 1.5, 0, 'sopir'], [-.46, .76, 1.5, 0, 'penembak depan'], [.46, 1.4, .5, 0, 'penembak'], [.45, 1.4, -.24, 0, 'komandan']],
  berdiri: [[-.45, .68, .05, 1.2, 'pengisi'], [.45, 1.72, -.14, 0, 'komandan palka']],
  kamera: [[-.5, 2.42, -.75, .25, 2.12, 1.2], [-.35, 1.55, .35, .3, 1.05, 2.1]],
};
ASET['tank-sedang-44'] = () => {
  const K = new Rakit('tank-sedang-44');
  const OL = CAT('#787552');
  const OL2 = CAT('#6b6847');
  lambungSedang(K, OL, OL2);
  menaraSedang(K, OL, OL2);
  return K.baris;
};
// ruang dalam tank sedang: rongga(d) = lambung bawah + hidung + sponson, dinding setebal d
const SEDANG = {
  bawah: [[-2.45, .5], [2.3, .46], [2.72, .72], [2.72, 1.12], [-2.45, 1.12]],
  hidung: cr([[-2.3, .46], [-2.62, .5], [-2.84, .66], [-2.9, .86], [-2.82, 1.04], [-2.62, 1.16], [-2.3, 1.2]], 4),
  samping: [[-2.6, 1.13], [-1.78, 1.97], [1.35, 1.97], [2.72, 1.84], [2.84, 1.06], [2.4, 1.06], [-2.5, 1.06]],
  rongga(d) {
    const bw = susut([[-2.45, .5], [2.3, .46], [2.72, .72], [2.72, 1.22 + d], [-2.45, 1.22 + d]], d).map(([y, z]) => [y < -2.3 ? -2.4 : y, z]);
    return gabung([prismaX(bw, -.87 + d, .87 - d), prismaX(susut(this.hidung, d), -.86 + d, .86 - d), prismaX(susut([[-1.78, 1.97], [1.35, 1.97], [2.72, 1.84], [2.84, 1.06], [-2.08, 1.06], [-2.18, 1.17], [-2.56, 1.17]], d), -1.33 + d, 1.33 - d)]);
  },
  // yang dibuka: atap penuh + sisi kiri lambung atas
  buka: `${prismaX([[-3.2, 1.9], [1.36, 1.9], [3.2, 1.725], [3.2, 2.6], [-3.2, 2.6]], -2, 2)} | add(${prismaX([[-3.2, 1.24], [-2.13, 1.24], [-2.05, 1.12], [2.66, 1.12], [2.66, 2.5], [-3.2, 2.5]], -2, 0)})`,
  lubang: [silinder(.875, .5, 0, -.3, 1.98, 'z', 40), ...DUA.map(([s]) => `${prismaZ(rrect(.28, .26, .09, .09, 4), 1.8, 2.1)} | move(${s * .5},-1.44,0)`)],
  // rongga menara; d tambahan
  menara: (d = 0, n = 3, seg = 36) => loftTelur([[1.87, .845, .86, .845, 2.2], [2.03, .845, .86, .85, 2.2], [2.17, .965, .945, 1.33, 2.4], [2.31, 1.0, .98, 1.59, 2.5], [2.47, .95, .89, 1.58, 2.5], [2.59, .81, .70, 1.43, 2.5], [2.665, .6, .46, 1.16, 2.4]].filter((_, i) => n > 1 || i !== 5).map(([z, a, b, c, e]) => [z - (z > 2.6 ? d : 0) + (z < 1.9 ? .03 * Math.sign(d) : 0), a - d, b - d, c - d, e]), -.3, n, seg),
  lubangMenara: [silinder(.31, .4, .45, .12, 2.75, 'z', 30), `${prismaZ(rrect(.28, .26, .09, .09, 4), 2.5, 2.9)} | move(-0.42,0.15,0)`, kotak(.96, .7, .42, 0, -1.35, 2.36)],
};
// lambung + kaki tank sedang; o.rongsok → versi terbakar untuk tank-bangkai
function lambungSedang(K, OL, OL2, o = {}) {
  const TX = 1.12, LEBAR = 1.33;
  // lambung bawah di antara rantai + rumah gigi depan membulat (berongga, dinding 4,5 cm)
  const { hidung, samping } = SEDANG;
  if (o.rongsok) {
    K.add('lambung_bawah', prismaX(SEDANG.bawah, -.87, .87), OL2);
    K.add('rumah_gigi', prismaX(hidung, -.86, .86), OL);
  } else {
    K.temp('rongga', SEDANG.rongga(.045));
    K.kulit('lambung_bawah', prismaX(SEDANG.bawah, -.87, .87), ['_rongga'], {}, OL2);
    K.kulit('rumah_gigi', prismaX(hidung, -.86, .86), ['_rongga'], {}, OL);
  }
  K.ulang('rumah_gigi_rusuk', prismaX(cr([[-2.3, .44], [-2.64, .47], [-2.87, .64], [-2.93, .86], [-2.85, 1.06], [-2.62, 1.19], [-2.3, 1.22]], 3), -.025, .025), [[-.3, 0, 0], [.3, 0, 0]], OL2);
  K.ulang('rumah_gigi_baut', silinder(.022, .04, 0, 0, 0, 'y', 6), deret(-.8, .8, 11).map(x => [x, -2.66, 1.17]), BESI);
  // lambung atas: kotak samping (sponson), depan miring 47°, belakang menurun
  if (!o.rongsok) K.kulit('lambung_atas', `${prismaX(samping, -LEBAR, LEBAR)} | bevel(sharp,0.022)`, ['_rongga', ...SEDANG.lubang], { bukaa: SEDANG.buka }, OL);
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
    if (!o.rongsok) palka(K, s < 0 ? 'palkad' : 'palkas', s * .5, -1.44, 1.968, .31, .29, OL2, { periskop: true });
    else if (s < 0) K.add('palka_awak_terbuka', kotak(.52, .05, .5, -.52, -1.2, 2.2, .015, [16, 0, 0]), OL);
    else {
      K.add(`palka_awak${sd}`, `${prismaZ(rrect(.29, .26, .1, .1, 4), 0, .05)} | move${P(s * .52, -1.45, 1.965)}`, OL2);
      K.add(`palka_periskop${sd}`, `${kotak(.17, .14, .1, s * .52, -1.45, 2.05, .015)} | add(${kotak(.21, .05, .02, s * .52, -1.45, 2.11)})`, OL2);
      K.add(`palka_kaca${sd}`, kotak(.12, .02, .05, s * .52, -1.525, 2.06), KACA);
    }
    if (o.rongsok) K.add(`palka_engsel${sd}`, silinder(.02, .4, s * .52, -1.17, 1.99, 'x', 8), BESI);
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
  // yang menempel di kulit yang dibuka ikut part-nya
  K.pindah('bukaa', /^(lampul|bola_mg|kabel|kisi_|tutup_tangki|terpal|jeriken|las_samping$|rel_samping$|kait_samping$)/);
  K.pindah('bukaa', /^ransel_/, p => p[0] < 0);
}

function menaraSedang(K, OL, OL2, o = {}) {
  const ZT = 1.97, YT = -.3;
  // cincin + cangkang cor: denah telur bertingkat, ekor menggantung di belakang
  const cangkang = loftTelur([[ZT + .05, .9, .92, .95, 2.4], [ZT + .16, 1.02, 1.0, 1.42, 2.5], [ZT + .33, 1.06, 1.04, 1.66, 2.5], [ZT + .5, 1.01, .95, 1.64, 2.5],
    [ZT + .64, .87, .76, 1.5, 2.5], [ZT + .72, .68, .54, 1.28, 2.4], [ZT + .75, .45, .32, 1.0, 2.3]], YT);
  if (o.rongsok) {
    K.add('r_menara_cincin', silinder(.92, .08, 0, YT, ZT + .02, 'z', 36), OL2);
    K.add('r_menara_cangkang', cangkang, OL);
  } else {
    K.add('r_menara_cincin', `${bubut([[.87, -.02], [.92, -.02], [.92, .06], [.87, .06], [.87, -.02]], 40)} | move${P(0, YT, ZT)}`, OL2);
    K.kulit('cangkang', cangkang, [SEDANG.menara(), ...SEDANG.lubangMenara], { bukam: KIRI() }, OL, 'r_menara_');
  }
  // perisai laras (mantel) lebar membulat + kerah; bidik samping
  K.add('r_laras_mantel', `${prismaZ(cr([[-.62, .12], [-.6, -.06], [-.42, -.17], [0, -.21], [.42, -.17], [.6, -.06], [.62, .12]], 4), -.24, .27)} | bevel(sharp,0.05,segs=2) | move${P(0, YT - .92, ZT + .38)}`, OL);
  K.add('r_laras_kerah', bubutY([[0, 0], [.22, 0], [.2, .1], [.14, .24], [.12, .3], [0, .3]], 0, YT - 1.08, ZT + .39), OL2);
  laras(K, 'r_laras_tabung', [[.105, 0], [.1, .9], [.078, 1.0], [.066, 2.9], [.066, 2.96], [.115, 2.98], [.115, 3.12], [.075, 3.14], [.075, 3.2], [.115, 3.22], [.115, 3.36]], 0, YT - 1.2, ZT + .39, OL, .042);
  K.add('r_laras_mg', bubutY([[0, 0], [.03, 0], [.022, .3], [0, .3]], -.3, YT - 1.06, ZT + .42, 10), SENJATA);
  K.add('r_laras_bidik', silinder(.035, .05, .33, YT - 1.12, ZT + .46, 'y', 12), KACA);
  if (o.rongsok) return;
  // atap: kubah komandan, palka pengisi, periskop, kipas, gelang angkat
  kupolaBuka(K, 'palkak', 'r_menara_kupola', .45, YT + .42, ZT + .7, .33, .2, OL2);
  palka(K, 'palkap', -.42, YT + .45, ZT + .735, .31, .29, OL2, { anak: 'menara' });
  K.ulang('r_menara_periskop', kotak(.16, .14, .1, 0, 0, 0, .012), [[-.38, YT - .06, ZT + .77], [.32, YT - .08, ZT + .76]], OL2);
  K.add('r_menara_kipas', `${bubut([[0, 0], [.17, 0], [.17, .05], [.1, .09], [0, .1]], 20)} | move${P(0, YT + 1.02, ZT + .72)}`, OL2);
  K.ulang('r_menara_gelang', 'torus(0.05,0.016,segs=14,rings=6) | rot(90,0,0)', [[-.72, YT - .45, ZT + .62], [.72, YT - .45, ZT + .62], [-.62, YT + 1.25, ZT + .7], [.62, YT + 1.25, ZT + .7]], BESI);
  // pegangan samping, gulungan & ransel di ekor menara, antena, senapan mesin atap
  DUA.forEach(([s]) => pegangan(K, 'r_menara_pegangan', [s * 1.03, YT + .5, ZT + .34], [s * 1.02, YT + 1.0, ZT + .34], [s * .06, 0, 0]));
  gulungan(K, 'r_menara_terpal', 0, YT + 1.8, ZT + .42, 1.25, .13, KANVAS);
  K.add('r_menara_rak', `${pipa([[-.6, YT + 1.55, ZT + .28], [-.6, YT + 1.95, ZT + .28], [.6, YT + 1.95, ZT + .28], [.6, YT + 1.55, ZT + .28]], .015)}`, BESI);
  K.ulang('r_menara_ransel', kotak(.3, .16, .26, 0, 0, 0, .04), [[-1.12, YT + 1.02, ZT + .3], [1.12, YT + 1.02, ZT + .3]], KANVAS_TUA, [[0, 0, 82], [0, 0, 98]]);
  antena(K, 'r_menara_antena', -.55, YT + 1.32, ZT + .68, 1.9);
  senapanMesin(K, 'r_menara_mg', -.02, YT + .62, ZT + 1.14, { tiang: .34, k: 1.05 });
  K.pindah('bukam', /^r_menara_(kipas|terpal|rak$|antena|mg_|pegangan$)/);
  K.pindah('bukam', /^r_menara_(periskop|ransel|gelang)/, p => p[0] < 0);
}

// isi tank sedang
ASET['tank-sedang-44-dalam'] = () => {
  const K = new Rakit('tank-sedang-44'), S = SEDANG, LT = .55, KR = .68;
  // cat dalam krem di ruang awak (y < 0,95); ruang mesin tetap warna baja
  pelapis(K, 'lapis', d => S.rongga(.045 + d), [...S.lubang, kotak(4, 4, 4, 0, 2.95, 1)], { bukaa: S.buka }, KREM);
  pelapis(K, 'lapis', d => S.menara(d, 1, 16), [...S.lubangMenara, kotak(4, 4, 1, 0, 0, 1.52)], { bukam: KIRI() }, KREM, 'r_menara_');
  K.add('lantai', `${kotak(1.6, 3.2, .03, 0, -.66, .535)} | add(${kotak(1.55, .5, .03, 0, -2.45, .565, 0, [-8, 0, 0])})`, ABU_ISI);
  // depan: persneling di tengah, sopir di kanan (+x), penembak depan di kiri
  K.taruh('gigi', [0, -2.4, LT], 0, persneling(.52, .62, .46));
  K.add('poros_gerak', `${silinder(.05, 3.0, 0, -.6, .61, 'y', 14)} | add(${silinder(.075, .1, 0, -2.02, .61, 'y', 14)})`, BESI);
  posSopir(K, { x: .46, y: -1.5, lt: LT, h: .21, maju: .56 });
  K.taruh('depan_kursi', [-.46, -1.5, LT + .21], 0, kursi({ h: .21 }));
  K.taruh('panel', [.52, -2.24, 1.3], 0, papanJarum(.52, .24, [[-.16, .03, .07, -40], [0, .03, .07, 25], [.16, .03, .07, 70], [-.2, -.075, .03, 10], [.2, -.075, .03, -60]], { sakelar: [[-.12, -.08], [-.06, -.08], [0, -.08]], lampu: [[.07, -.08], [.12, -.08]] }));
  K.add('panel_braket', `${pipa([[.32, -2.27, 1.3], [.32, -2.33, 1.3]], .018)} | add(${pipa([[.72, -2.27, 1.3], [.72, -2.33, 1.3]], .018)})`, BESI);
  K.taruh('r_bukaa_mg_dalam', [-.55, -2.17, 1.56], 0, mgDalam());
  DUA.forEach(([s, sd]) => K.taruh(`r_bukaa_periskop${sd}`, [s * .5, -1.8, 1.915], 0, periskop(), .72));
  // sponson kanan: rak peluru meriam panjang + kaleng amunisi; kiri: rak pendek, kotak alat, ransel
  K.taruh('rak_kanan', [1.07, -.28, 1.12], 90, rakTegak(9, 2, .042, .62));
  K.taruh('rak_kiri', [-1.07, .1, 1.12], 90, rakTegak(5, 3, .042, .62));
  K.taruh('peti', [1.07, -1.42, 1.115], 0, petiPeluru());
  K.taruh('peti_b', [1.07, -1.08, 1.115], 0, petiPeluru(true));
  K.taruh('alat', [-1.07, -1.35, 1.115], 90, kotakAlat());
  K.taruh('ransel', [-1.09, -.78, 1.115], 90, ransel(false));
  K.taruh('botol', [1.2, -1.75, 1.62], 90, botolAir());
  K.taruh('pemadam', [.745, -1.02, .56], 90, pemadam());
  K.taruh('pemadam_b', [-.745, -1.02, .56], -90, pemadam());
  K.taruh('kabel', [1.262, 0, 1.84], 0, kabelDinding([[0, .8, 0], [0, -1.2, 0]], .013));
  // dinding api + mesin + radiator + tangki bahan bakar
  K.taruh('api', [0, .98, .52], 0, dindingApi(1.62, 1.385, { bahu: [2.54, .61] }));
  K.taruh('mesin', [0, 1.66, .56], 0, mesinV({ L: 1.1, w: .82, h: .82 }));
  K.add('radiator', `${kotak(1.3, .1, .62, 0, 2.52, .98, .02)} | add(${kotak(1.36, .12, .06, 0, 2.52, 1.3, .015)})`, HITAM);
  K.ulang('radiator_sirip', kotak(.02, .012, .54), deret(-.58, .58, 17).map(x => [x, 2.466, .98]), BESI);
  DUA.forEach(([s, sd]) => {
    K.add(`tangki${sd}`, `${kotak(.36, 1.15, .56, s * 1.08, 1.72, 1.4, .05)}`, ABU_ISI);
    K.ulang(`tangki_pita${sd}`, kotak(.37, .04, .57, 0, 0, 0, .05), [[s * 1.08, 1.4, 1.4], [s * 1.08, 2.05, 1.4]], BESI);
    K.add(`tangki_pipa${sd}`, pipa(lengkung([[s * .92, 1.3, 1.2], [s * .7, 1.3, 1.24], [s * .5, 1.4, 1.2]], 3), .014), KUNINGAN);
  });
  // menara: keranjang, sungsang, 3 kursi, roda putar, radio, lampu, rak siap tembak
  K.taruh('r_menara_keranjang', [0, -.3, KR], 0, keranjang(.815, 1.97 - KR));
  K.taruh('r_laras_meriam', [0, -1.16, 2.36], 0, sungsang(.8, 1));
  K.taruh('r_menara_kursi_penembak', [.46, -.5, 1.4], 0, kursi({ h: 1.4 - KR, w: .36, d: .34, sandar: .3 }));
  K.taruh('r_menara_kursi_komandan', [.45, .24, 1.4], 0, kursi({ h: 1.4 - KR, w: .36, d: .34, sandar: .3 }));
  K.taruh('r_menara_kursi_pengisi', [-.52, .28, 1.1], 0, kursi({ h: 1.1 - KR, w: .32, d: .3, sandar: 0 }));
  K.add('r_menara_pijakan', `${kotak(.32, .12, .025, .46, -.86, .98, .006)} | add(${pipa([[.32, -.86, .97], [.32, -.86, .69]], .013)}) | add(${pipa([[.6, -.86, .97], [.6, -.86, .69]], .013)})`, BESI);
  K.taruh('r_menara_putar', [.44, -.9, 1.84], 0, rodaPutar());
  K.taruh('r_menara_rak', [-.46, -.75, KR], -30, rakTegak(3, 1, .042, .62));
  K.taruh('r_menara_radio', [.27, .92, 2.2], 180, radio({ dua: false }));
  K.taruh('r_menara_lampu', [.06, .66, 2.655], 0, lampuKabin());
  K.taruh('r_menara_dengar', [.62, .7, 2.52], 150, alatDengar(), .9);
  return K.baris;
};

/* ---------- 2. TANK PELAT MIRING 1943 (gaya Soviet) ----------
   P badan 5,95 (dengan laras 6,75) × L 3,0 × T 2,6 m. Rantai lebar 0,5 m, 5 roda besar Ø 0,83 m per sisi, roda pemalas depan, roda gigi belakang,
   tanpa rol atas: rantai kendur menumpang di roda. Ciri: semua pelat miring, menara segi enam, 2 palka bundar, drum bahan bakar di samping. */
// engsel palka ditulis di sini juga: daftar stok hanya mengimpor berkas ini tanpa menjalankan ASET[…]()
PERANG_POROS['tank-miring-43'] = { menara: [0, 1.62, .45], laras: [0, 1.98, 1.35], bukam: [0, 1.62, .45], palkas: [.46, 1.601, 1.931], palkap: [-.32, 2.27, .11], palkak: [.32, 2.27, .11] };
PERANG_ANAK['tank-miring-43'] = { laras: 'menara', bukam: 'menara', palkap: 'menara', palkak: 'menara' };
BUKA['tank-miring-43'] = ['bukaa', 'bukam', 'palkap'];
TITIK['tank-miring-43'] = {
  duduk: [[.46, .52, 1.52, 0, 'sopir'], [-.5, .52, 1.52, 0, 'penembak depan'], [.42, 1.06, .74, 0, 'penembak'], [.42, 1.06, .06, 0, 'komandan']],
  berdiri: [[-.42, .47, .3, 1.2, 'pengisi'], [.32, 1.1, .43, 0, 'komandan palka']],
  kamera: [[-.3, 1.95, -.42, .2, 1.7, 1.3], [-.25, 1.35, .3, .25, .95, 2.1]],
};
// ruang dalam tank pelat miring: rongga(d) & wilayah buka
const MIRING = {
  // rumah palka rendah (6,5 cm di atas geladak) di atas kepala sopir & penembak depan; tetap di bawah putaran menara
  rumah: (d = 0) => [.46, -.5].map(x => prismaX(susut([[-1.875, 1.44], [-1.855, 1.65], [-1.82, 1.685], [-1.33, 1.685], [-1.295, 1.65], [-1.275, 1.44]], d), x - .245 + d, x + .245 - d)),
  dim: (z, d) => { const t = z - 1.05; return [1.5 - t * .842 - d * 1.307, -2.92 + t * 2 + d * 2.236, 2.72 - t * .947 - d * 1.377]; },
  rongga(d) {
    const kotakAras = z => { const [w, a, b] = this.dim(z, d); return [[-w, a], [w, a], [w, b], [-w, b]]; };
    const bawah = susut([[-2.75, .89], [-2.28, .42], [2.3, .42], [2.62, .72], [2.62, 1.12 + d], [-2.75, 1.12 + d]], d);
    // lantai di atas roda pemalas & roda gigi ditinggikan supaya sepatu rantai tidak menembus
    const ganjal = DUA.flatMap(([s]) => [-2.7, 2.65].map(y => kotak(.7, .9, .24 + d * 2, s * 1.25, y, .99)));
    return gabung([potong(loftZ([[.99 + d, kotakAras(1.05)], [1.62 - d, kotakAras(1.62 - d)]]), ganjal), prismaX(bawah, -.98 + d, .98 - d), ...this.rumah(d)]);
  },
  buka: `${prismaX([[-3.2, 1.555], [2.04, 1.555], [1.9, 1.75], [-3.2, 1.75]], -2, 2)} | add(${prismaX([[-3.2, 1.19], [-2.18, 1.19], [-2.1, 1.09], [2.1, 1.09], [2.14, 1.19], [2.5, 1.19], [2.02, 1.7], [-3.2, 1.7]], -2, 0)})`,
  denah: (k, dy = 0) => [[-.6, -1.0], [.6, -1.0], [.98, -.2], [.86, .72], [.52, 1.12], [-.52, 1.12], [-.86, .72], [-.98, -.2]].map(([x, y]) => [x * k, -.45 + dy + y * k]),
  menara(d = 0) {
    const q = (k, dy = 0) => susut(this.denah(k, dy), .055 + d);
    return `${loftZ([[1.72 + d, q(.965)], [1.76 + d, q(1)], [2.195 - d, q(.82, -.02)]])} | add(${silinder(.78 - d, .4, 0, -.45, 1.68, 'z', 36)})`;
  },
  lubangMenara: [silinder(.285, .5, .32, -.43, 2.3, 'z', 26), silinder(.285, .5, -.32, -.43, 2.3, 'z', 26), kotak(.62, .6, .4, 0, -1.42, 1.98)],
};
ASET['tank-miring-43'] = () => {
  const K = new Rakit('tank-miring-43');
  const HJ = CAT('#66744f'), HJ2 = CAT('#576444');
  const TX = 1.25, RJ = .4, ZJ = RJ + .075;
  // lambung bawah: hidung & ekor miring
  K.temp('rongga', MIRING.rongga(.045));
  K.kulit('lambung_bawah', prismaX([[-2.9, 1.0], [-2.28, .42], [2.3, .42], [2.86, .95], [2.86, 1.02], [-2.9, 1.02]], -.98, .98), ['_rongga'], {}, HJ2);
  // lambung atas: semua sisi miring
  const bawah = [[-1.5, -2.92], [1.5, -2.92], [1.5, 2.72], [-1.5, 2.72]], atas = [[-1.02, -1.78], [1.02, -1.78], [1.02, 2.18], [-1.02, 2.18]];
  const [yp, zp] = [-2.92 + .62 * 1.14, 1.05 + .62 * .57];
  const lubangSopir = `${prismaZ(rrect(.3, .29, .06, .06, 3), -.25, .25)} | rot(26.6,0,0) | move${P(.46, yp, zp)}`;
  K.kulit('lambung_atas', `${loftZ([[.99, bawah], [1.05, bawah], [1.62, atas]])} | bevel(sharp,0.018) | ${MIRING.rumah().map(b => `add(${b} | bevel(sharp,0.012))`).join(' | ')}`, ['_rongga', silinder(.79, .4, 0, -.45, 1.62, 'z', 36), lubangSopir], { bukaa: MIRING.buka }, HJ);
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
    K.add(`spatbor${sd}`, `${prismaX(pita(g.concat(b), .025), s > 0 ? .99 : -1.53, s > 0 ? 1.53 : -.99)} | cut(${loftZ([[.9, bawah.map(([x, y]) => [x * .99, y * .99])], [1.05, bawah.map(([x, y]) => [x * .99, y * .99])], [1.62, atas.map(([x, y]) => [x * .99, y * .99])]])})`, HJ);
    K.ulang(`lengan${sd}`, kotak(.1, .5, .12, 0, 0, 0, .02), roda.map(y => [s * 1.02, y - .18, .58]), HJ2, roda.map(() => [-22, 0, 0]));
  });
  // pelat depan: palka pengemudi (kiri pengemudi = +x), dudukan senapan bola cor, kait, lampu, pegangan
  const mir = u => [-2.92 + u * 1.14, 1.05 + u * .57];                       // titik di pelat depan, u 0..1
  const SD = 26.6;
  K.add('r_palkas_daun', `${prismaZ(rrect(.34, .33, .06, .06, 3), 0, .07)} | rot(${SD},0,0) | move${P(.46, yp, zp)}`, HJ2);
  K.add('r_palkas_periskop', `${kotak(.17, .12, .08, -.12, -.12, .1, .015)} | add(${kotak(.17, .12, .08, .12, -.12, .1, .015)}) | rot(${SD},0,0) | move${P(.46, yp, zp)}`, HJ);
  K.add('r_palkas_dalam', `${pipa([[-.1, .1, .01], [-.1, .1, -.05], [.1, .1, -.05], [.1, .1, .01]], .011)} | rot(${SD},0,0) | move${P(.46, yp, zp)}`, BESI);
  PERANG_POROS[K.kunci].palkas = [.46, zp + .34 * Math.sin(SD * Math.PI / 180) + .045, -(yp + .34 * Math.cos(SD * Math.PI / 180) - .022)];
  K.add('r_palkas_engsel', `${silinder(.03, .14, -.2, .34, .05, 'x', 10)} | add(${silinder(.03, .14, .2, .34, .05, 'x', 10)}) | rot(${SD},0,0) | move${P(.46, yp, zp)}`, BESI);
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
  K.pindah('bukaa', /^(bola_mg|pegangan_depanl|sepatu_cadangan|drum(_sabuk)?l|rell|kotak_alat|alat_|geladak_)/);
  menaraSegienam(K, HJ, HJ2);
  return K.baris;
};
ASET['tank-miring-43-dalam'] = () => {
  const K = new Rakit('tank-miring-43'), S = MIRING, LT = .485;
  pelapis(K, 'lapis', d => S.rongga(.045 + d), [silinder(.79, .4, 0, -.45, 1.62, 'z', 36), `${prismaZ(rrect(.3, .29, .06, .06, 3), -.25, .25)} | rot(26.6,0,0) | move(0.46,-2.2132,1.4034)`, kotak(4, 4, 4, 0, 2.53, 1)], { bukaa: S.buka }, KREM);
  pelapis(K, 'lapis', d => S.menara(d), [...S.lubangMenara, kotak(4, 4, 1, 0, 0, 1.18)], { bukam: KIRI() }, KREM, 'r_menara_');
  K.add('lantai', kotak(1.82, 2.72, .02, 0, -.85, .474), ABU_ISI);
  K.ulang('lantai_alur', kotak(.13, .022, .008), deret(-1.1, .35, 8).flatMap((y, i) => deret(-.72, .72, 5).map(x => [x + (i % 2) * .12, y, .486])), BESI);
  // depan
  posSopir(K, { x: .46, y: -1.52, lt: LT, h: .035, tb: .032, maju: .53, rz: -.018 });
  K.taruh('depan_kursi', [-.5, -1.52, LT + .035], 0, kursi({ h: .035, tb: .032, rz: -.018 }));
  K.taruh('panel', [.46, -2.55, .98], 0, papanJarum(.5, .2, [[-.16, .02, .06, -40], [0, .02, .06, 25], [.16, .02, .06, 70]], { sakelar: [[-.1, -.07], [-.04, -.07], [.02, -.07]], lampu: [[.1, -.07]] }));
  K.add('panel_braket', `${pipa([[.28, -2.58, .98], [.28, -2.68, .98]], .016)} | add(${pipa([[.64, -2.58, .98], [.64, -2.68, .98]], .016)})`, BESI);
  K.taruh('r_bukaa_mg_dalam', [-.52, -2.15, 1.36], 0, mgDalam());
  K.taruh('kompresor', [0, -2.28, LT], 0, persneling(.3, .36, .3));
  K.ulang('botol_udara', `${bubut([[0, -.22], [.05, -.22], [.07, -.17], [.07, .17], [.05, .22], [0, .22]], 14)} | rot(0,90,0)`, [[0, -2.42, .74], [0, -2.55, .88]], MERAH);
  // sponson: rak peluru rebah + kaleng + ransel + alat
  K.ulang('rak_alas_samping', kotak(.24, .06, .02), [[1.06, -1.0, 1.06], [-1.06, -.9, 1.06]], BESI);
  K.taruh('rak_a', [1.06, -.95, 1.05], 0, rakRebah(2, 2, .042, .58));
  K.taruh('rak_b', [1.06, -.25, 1.05], 0, rakRebah(2, 2, .042, .58));
  K.taruh('rak_c', [-1.06, -.25, 1.05], 0, rakRebah(2, 2, .042, .58));
  K.taruh('peti', [1.08, -1.55, 1.045], 0, petiPeluru());
  K.taruh('alat', [-1.08, -.95, 1.045], 90, kotakAlat());
  K.taruh('peti_b', [-1.08, -1.45, 1.045], 0, petiPeluru(true));
  K.taruh('rak_kiri', [-.62, .32, LT], 0, rakTegak(4, 2, .042, .6));
  K.taruh('rak_kanan', [.62, .32, LT], 0, rakTegak(4, 2, .042, .6));
  K.taruh('pemadam', [.855, -.95, .5], 90, pemadam());
  K.taruh('radio', [-.86, -.55, .62], -90, radio({ dua: false }));
  K.add('radio_kaki', `${kotak(.2, .4, .03, -.84, -.55, .61)} | add(${kotak(.03, .03, .13, -.76, -.4, .545)}) | add(${kotak(.03, .03, .13, -.76, -.7, .545)})`, BESI);
  // dinding api + mesin
  K.taruh('api', [0, .56, .475], 0, dindingApi(1.8, 1.05, { poli: [[-.91, 0], [.91, 0], [.91, .585], [1.4, .585], [.99, 1.075], [-.99, 1.075], [-1.4, .585], [-.91, .585]] }));
  K.taruh('mesin', [0, 1.38, .475], 0, mesinV({ L: 1.25, w: .8, h: .78 }));
  DUA.forEach(([s, sd]) => {
    K.add(`tangki${sd}`, prismaY([[.96, 1.06], [1.34, 1.06], [1.1, 1.36], [.96, 1.36]].map(([x, z]) => [s * x, z]), .72, 1.9), ABU_ISI);
    K.ulang(`tangki_pita${sd}`, prismaY([[.95, 1.05], [1.36, 1.05], [1.105, 1.37], [.95, 1.37]].map(([x, z]) => [s * x, z]), -.02, .02), [[0, .95, 0], [0, 1.65, 0]], BESI);
    K.add(`radiator${sd}`, `${kotak(.12, 1.1, .5, s * .78, 1.38, .78, .02)}`, HITAM);
  });
  // menara: cincin, sungsang, 2 kursi gantung + kursi pengisi, roda putar, lampu, rak samping
  K.taruh('r_menara_keranjang', [0, -.45, 0], 0, keranjang(.77, 1.62, { lantai: false }));
  K.taruh('r_laras_meriam', [0, -1.35, 1.98], 0, sungsang(.72, 1, { pelindung: .8 }));
  K.taruh('r_menara_kursi_penembak', [.42, -.74, 1.06], 0, kursi({ w: .36, d: .34, sandar: .26, kaki: [.18, -.02, .54] }));
  K.taruh('r_menara_kursi_komandan', [.42, -.06, 1.06], 0, kursi({ w: .36, d: .34, sandar: .26, kaki: [.18, -.02, .54] }));
  K.taruh('r_menara_kursi_pengisi', [-.52, -.05, 1.0], 0, kursi({ w: .3, d: .28, sandar: 0, kaki: [-.08, .1, .6] }));
  K.taruh('r_menara_putar', [.42, -.93, 1.62], -10, rodaPutar());
  K.taruh('r_menara_lampu', [.12, .1, 2.19], 0, lampuKabin());
  K.taruh('r_menara_dengar', [.74, -.02, 2.02], 90, alatDengar(), .9);
  K.taruh('r_menara_botol', [.7, .2, 1.98], 60, botolAir());
  return K.baris;
};

function menaraSegienam(K, HJ, HJ2) {
  const ZT = 1.62, YT = -.45;
  const { denah } = MIRING;
  K.add('r_menara_cincin', `${bubut([[.785, -.01], [.83, -.01], [.83, .055], [.785, .055], [.785, -.01]], 36)} | move${P(0, YT, ZT)}`, HJ2);
  K.kulit('cangkang', `${loftZ([[ZT + .05, denah(.95)], [ZT + .12, denah(1)], [ZT + .55, denah(.83, -.02)], [ZT + .62, denah(.77, -.02)]])} | bevel(sharp,0.045,segs=2)`, [MIRING.menara(), ...MIRING.lubangMenara], { bukam: KIRI() }, HJ, 'r_menara_');
  K.add('r_menara_las', `${kotak(1.3, .02, .02, 0, YT + .1, ZT + .625)}`, HJ2);
  // mantel: kotak cor membulat + rumah penahan balik di bawah laras
  const YM = YT - .82;
  K.add('r_laras_mantel', `${prismaX(cr([[.16, .22], [-.02, .25], [-.17, .17], [-.24, 0], [-.17, -.17], [-.02, -.24], [.16, -.22]], 4), -.36, .36)} | bevel(sharp,0.03) | move${P(0, YM, ZT + .36)}`, HJ2);
  K.add('r_laras_rumah', `${prismaY(cr([[-.13, -.16], [-.16, 0], [-.12, .11], [0, .15], [.12, .11], [.16, 0], [.13, -.16]], 3), YM - .78, YM - .1)} | bevel(sharp,0.02) | move(0,0,${f(ZT + .32)})`, HJ);
  laras(K, 'r_laras_tabung', [[.075, 0], [.072, .8], [.06, .85], [.055, 1.96], [.062, 1.97], [.062, 2.06]], 0, YM - .12, ZT + .38, HJ, .038);
  K.add('r_laras_mg', bubutY([[0, 0], [.022, 0], [.018, .16], [0, .16]], -.25, YM - .2, ZT + .37, 10), SENJATA);
  // atap: 2 palka bundar besar, 2 kipas jamur, periskop
  DUA.forEach(([s, sd]) => {
    palkaBundar(K, s > 0 ? 'palkak' : 'palkap', s * .32, YT + .02, ZT + .622, .305, HJ2, { anak: 'menara' });
    pegangan(K, `r_menara_rel${sd}`, [s * .9, YT - .12, ZT + .38], [s * .78, YT + .62, ZT + .38], [s * .06, 0, .02], .014);
    K.ulang(`r_menara_celah${sd}`, kotak(.05, .18, .04, 0, 0, 0, .008), [[s * .88, YT - .38, ZT + .34]], HITAM, [[0, s * -12, s * -25]]);
  });
  K.ulang('r_menara_kipas', bubut([[0, 0], [.1, 0], [.1, .05], [.14, .05], [.14, .08], [.06, .12], [0, .12]], 16), [[-.2, YT + .62, ZT + .61], [.2, YT + .62, ZT + .61]], HJ2);
  K.add('r_menara_periskop', `${silinder(.07, .12, .3, YT - .48, ZT + .66, 'z', 14)} | add(${kotak(.12, .1, .09, .3, YT - .48, ZT + .74, .015)})`, HJ2);
  K.add('r_menara_periskop_kaca', kotak(.08, .02, .05, .3, YT - .535, ZT + .745), KACA);
  K.ulang('r_menara_gelang', 'torus(0.045,0.015,segs=12,rings=6) | rot(90,0,90)', [[-.42, YT - .7, ZT + .6], [.42, YT - .7, ZT + .6], [-.36, YT + .82, ZT + .6], [.36, YT + .82, ZT + .6]], BESI);
  gulungan(K, 'r_menara_terpal', 0, YT + 1.14, ZT + .42, 1.05, .12, KANVAS);
  K.pindah('bukam', /^r_menara_(rell|celahl|terpal|las$)/);
  K.pindah('bukam', /^r_menara_(kipas|gelang)/, p => p[0] < 0);
}

/* ---------- 3. TANK BERAT 1943 (gaya Jerman) ----------
   P badan 6,3 (dengan laras 8,45) × L 3,6 × T 3,0 m. Rantai lebar 0,72 m, 8 as roda berselang-seling Ø 0,8 m per sisi, roda gigi depan.
   Ciri: lambung kotak berpelat tegak, menara tapal kuda, laras panjang + rem moncong ganda, kotak bekal di belakang menara. */
PERANG_POROS['tank-berat-43'] = { menara: [0, 1.82, 0], laras: [0, 2.22, .95], bukam: [0, 1.82, 0], palkad: [-.64, 1.83, 1.3], palkas: [.64, 1.83, 1.3], palkak: [.42, 2.92, -.787], palkap: [-.42, 2.642, -.192] };
PERANG_ANAK['tank-berat-43'] = { laras: 'menara', bukam: 'menara', palkak: 'menara', palkap: 'menara' };
BUKA['tank-berat-43'] = ['bukaa', 'bukam', 'palkas', 'palkad', 'palkap'];
TITIK['tank-berat-43'] = {
  duduk: [[.62, .66, 1.5, 0, 'sopir'], [-.62, .66, 1.5, 0, 'penembak depan'], [.46, 1.28, .42, 0, 'penembak'], [.44, 1.42, -.38, 0, 'komandan']],
  berdiri: [[-.45, .64, .05, 1.2, 'pengisi'], [.42, 1.76, -.38, 0, 'komandan palka']],
  kamera: [[-.5, 2.38, -.72, .2, 1.95, 1.2], [-.35, 1.5, .5, .15, 1.0, 2.2]],
};
// ruang dalam tank berat
const BERAT = {
  kotak: [[-2.95, 1.12], [-2.12, 1.27], [-2.03, 1.8], [3.02, 1.8], [3.16, 1.16], [3.16, 1.12]],
  rongga(d) {
    const bawah = susut([[-2.93, 1.1], [-3.0, .98], [-2.71, .52], [2.95, .5], [3.1, .62], [3.1, 1.26 + d], [-2.08, 1.26 + d], [-2.16, 1.255]], d);
    return gabung([prismaX(susut([[-2.12, 1.12], [-2.12, 1.27], [-2.03, 1.8], [3.02, 1.8], [3.168, 1.12]], d), -1.6 + d, 1.6 - d), prismaX(bawah, -.98 + d, .98 - d)]);
  },
  buka: `${prismaX([[-3.2, 1.73], [3.6, 1.73], [3.6, 2], [-3.2, 2]], -2, 2)} | add(${prismaX([[-2.2, 1.19], [2.98, 1.19], [2.9, 1.95], [-2.2, 1.95]], -2, 0)})`,
  lubang: [silinder(.885, .5, 0, 0, 1.8, 'z', 40), ...DUA.map(([s]) => silinder(.285, .5, s * .64, -1.62, 1.8, 'z', 26))],
  denah: k => [[-.88, -.98], [.88, -.98]].concat(Array.from({ length: 19 }, (_, i) => { const a = (i * Math.PI) / 18; return [1.02 * Math.cos(a), .12 + 1.0 * Math.sin(a)]; })).map(([x, y]) => [x * k, y * k]),
  menara(d = 0) {
    return `${loftZ([[1.905 + d, susut(this.denah(1), .055 + d)], [2.575 - d, susut(this.denah(.985), .055 + d)]])} | add(${silinder(.87 - d, .4, 0, 0, 1.87, 'z', 40)})`;
  },
  lubangMenara: [silinder(.335, .5, .42, .38, 2.7, 'z', 28), `${prismaZ(rrect(.27, .25, .06, .06, 3), 2.4, 2.8)} | move(-0.42,-0.1,0)`, kotak(1.1, .6, .44, 0, -.95, 2.22)],
};
ASET['tank-berat-43'] = () => {
  const K = new Rakit('tank-berat-43');
  const PS = CAT('#b09b6c'), PS2 = CAT('#998659'), BELANG = CAT('#6d6a45'), BELANG2 = CAT('#7f5f42');
  const TX = 1.4, RJ = .4, ZJ = RJ + .08, LB = 1.6;
  // lambung bawah + lambung atas berundak
  K.temp('rongga', BERAT.rongga(.045));
  K.kulit('lambung_bawah', prismaX([[-2.92, 1.12], [-3.02, .98], [-2.72, .52], [2.95, .5], [3.12, .62], [3.12, 1.14], [-2.9, 1.14]], -.98, .98), ['_rongga'], {}, PS2);
  K.temp('kotak', prismaX(BERAT.kotak, -LB, LB));
  K.kulit('lambung_atas', '_kotak', ['_rongga', ...BERAT.lubang], { bukaa: BERAT.buka }, PS);
  K.temp('rongga_belang', BERAT.rongga(.03));
  // belang kamuflase: irisan bergelombang lambung, menonjol 5 mm
  const belang = (n, y, lebar, miring, bahan) => {
    const kiri = cr([[y - lebar / 2, 1.0], [y - lebar * .35 + miring * .3, 1.25], [y - lebar * .6 + miring * .7, 1.5], [y - lebar * .4 + miring, 1.9]], 4);
    const kanan = cr([[y + lebar / 2, 1.0], [y + lebar * .6 + miring * .3, 1.25], [y + lebar * .35 + miring * .7, 1.5], [y + lebar * .55 + miring, 1.9]], 4);
    K.kulit(n, `_kotak | intersect(${prismaX(kiri.concat(kanan.reverse()), -2, 2)})`, ['_rongga_belang | scale(0.9968,1,0.9974)', ...BERAT.lubang], { bukaa: BERAT.buka }, bahan);
    K.isi.filter(q => q.nama && q.nama.endsWith(n)).forEach(q => (q.bentuk += ' | scale(1.0032,1,1.0026)'));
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
    K.add(`lidah_depan${sd}`, `${prismaX(pita(cr([[-2.5, 1.215], [-2.72, 1.255], [-2.95, 1.19], [-3.13, 1.02], [-3.2, .8]], 3), -.025), s > 0 ? 1.0 : -1.78, s > 0 ? 1.78 : -1.0)} | add(${prismaX([[-2.3, 1.05], [-2.3, 1.24], [-2.72, 1.262], [-2.95, 1.195], [-3.12, 1.03], [-3.0, .98], [-2.8, 1.05]], s > 0 ? 1.765 : -1.79, s > 0 ? 1.79 : -1.765)})`, PS);
    K.ulang(`lidah_engsel${sd}`, silinder(.02, .16, 0, 0, 0, 'x', 10), [[s * 1.15, -2.93, 1.215], [s * 1.6, -2.93, 1.215]], BESI);
    K.add(`lidah_belakang${sd}`, `${prismaX([[3.1, 1.17], [3.32, 1.1], [3.4, .92], [3.375, .91], [3.3, 1.08], [3.1, 1.145]], s > 0 ? 1.0 : -1.78, s > 0 ? 1.78 : -1.0)}`, PS);
    kait(K, `kait_depan${sd}`, s * .86, -3.0, .8, -1);
    kait(K, `kait_belakang${sd}`, s * .86, 3.13, .72, 1);
    lampuDepan(K, `lampu${sd}`, s * 1.32, -2.3, 1.42, .085, PS2, false);
    K.add(`lampu_kaki${sd}`, kotak(.05, .05, .16, s * 1.32, -2.27, 1.29), PS2);
    // palka awak depan
    palkaBundar(K, s > 0 ? 'palkas' : 'palkad', s * .64, -1.62, 1.802, .305, PS2, { periskop: true });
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
  K.pindah('bukaa', /^(bola_mg|kabel[lr]|kipas|kisi|tutup_mesin|batang_|antena)/);
  return K.baris;
};
ASET['tank-berat-43-dalam'] = () => {
  const K = new Rakit('tank-berat-43'), S = BERAT, LT = .56, KR = .64;
  pelapis(K, 'lapis', d => S.rongga(.045 + d), [...S.lubang, kotak(4.4, 4, 4.4, 0, 3.036, 1)], { bukaa: S.buka }, KREM);
  pelapis(K, 'lapis', d => S.menara(d), [...S.lubangMenara, kotak(4, 4, 1, 0, 0, 1.38)], { bukam: KIRI() }, KREM, 'r_menara_');
  K.add('lantai', kotak(1.82, 3.62, .02, 0, -.86, .555), ABU_ISI);
  K.add('poros_gerak', silinder(.045, 3.0, 0, -.5, .6, 'y', 14), BESI);
  K.taruh('gigi', [0, -2.25, LT], 0, persneling(.44, .8, .5));
  posSopir(K, { x: .62, y: -1.5, lt: LT, h: .1, tb: .06, maju: .52 });
  K.taruh('sopir_kemudi', [.62, -2.12, 1.1], 0, kemudi(.17, -38, .32));
  K.taruh('depan_kursi', [-.62, -1.5, LT + .1], 0, kursi({ h: .1, tb: .06 }));
  K.taruh('panel', [.2, -2.02, 1.4], 0, papanJarum(.34, .24, [[-.08, .04, .065, -40], [.08, .04, .065, 25]], { sakelar: [[-.1, -.07], [-.05, -.07], [0, -.07]], lampu: [[.06, -.07], [.11, -.07]] }));
  K.taruh('visor_dalam', [.62, -2.01, 1.56], 0, L => {
    L.add('badan', `${kotak(.5, .08, .16, 0, 0, 0, .015)} | add(${silinder(.025, .4, 0, .05, .06, 'x', 10)})`, HITAM);
    L.add('kaca', kotak(.34, .015, .05, 0, .045, -.01), KACA);
  });
  K.taruh('radio', [0, -1.72, 1.12], 0, radio());
  K.add('radio_rak', `${kotak(.8, .3, .025, 0, -1.72, 1.115, .005)} | add(${kotak(.04, .04, .1, -.2, -1.88, 1.06)}) | add(${kotak(.04, .3, .06, .1, -1.72, 1.08)}) | add(${prismaX([[-1.86, 1.105], [-1.62, 1.105], [-1.9, .9]], .08, .12)}) | add(${prismaX([[-1.86, 1.105], [-1.62, 1.105], [-1.9, .9]], -.12, -.08)})`, BESI);
  K.taruh('r_bukaa_mg_dalam', [-.66, -2.06, 1.55], 0, mgDalam());
  // rak peluru besar di sponson kanan & kiri, siap ambil dari belakang
  K.taruh('rak_a', [1.28, -.85, 1.185], 0, rakRebah(4, 3, .05, .8));
  K.taruh('rak_b', [1.28, .3, 1.185], 0, rakRebah(4, 3, .05, .8));
  K.taruh('rak_c', [-1.28, .3, 1.185], 0, rakRebah(4, 3, .05, .8));
  K.taruh('peti', [-1.2, -1.75, 1.18], 0, petiPeluru());
  K.taruh('peti_b', [-1.42, -1.75, 1.18], 0, petiPeluru(true));
  K.taruh('alat', [-1.28, -1.25, 1.18], 90, kotakAlat());
  K.taruh('ransel', [-1.36, -.72, 1.18], 90, ransel());
  K.taruh('peti_c', [1.3, -1.75, 1.18], 90, petiPeluru());
  K.taruh('botol', [1.5, -1.5, 1.66], 90, botolAir());
  K.taruh('pemadam', [.85, -.98, .57], 90, pemadam());
  K.taruh('pemadam_b', [-.85, -.98, .57], -90, pemadam());
  // dinding api, mesin, radiator, tangki
  K.taruh('api', [0, 1.05, .56], 0, dindingApi(1.84, 1.18, { bahu: [3.06, .63] }));
  K.taruh('mesin', [0, 1.92, .56], 0, mesinV({ L: 1.3, w: .95, h: .9 }));
  DUA.forEach(([s, sd]) => {
    K.add(`tangki${sd}`, kotak(.5, .6, .5, s * 1.26, 1.42, 1.44, .05), ABU_ISI);
    K.ulang(`tangki_pita${sd}`, kotak(.51, .04, .51, 0, 0, 0, .05), [[s * 1.26, 1.26, 1.44], [s * 1.26, 1.58, 1.44]], BESI);
    K.add(`radiator${sd}`, `${kotak(.5, .1, .42, s * 1.26, 2.72, 1.4, .02)}`, HITAM);
    K.ulang(`radiator_sirip${sd}`, kotak(.02, .012, .36), deret(-.2, .2, 7).map(x => [s * 1.26 + x, 2.665, 1.4]), BESI);
    K.add(`kipas_mesin${sd}`, `${silinder(.05, .3, s * .98, 2.2, 1.55, 'z', 12)}`, BESI);
    K.ulang(`kipas_mesin_daun${sd}`, `${kotak(.17, .07, .012, .11, 0, 0)} | rot(18,0,0)`, lingkar(6, 1, () => [s * .98, 2.2, 1.62]), BAJA_TUA, lingkar(6, 1, (a, b, t) => [0, 0, (t * 180) / Math.PI]));
    K.add(`kipas_mesin_kaki${sd}`, kotak(.08, .5, .05, s * .98, 2.2, 1.4), BESI);
  });
  // menara
  K.taruh('r_menara_keranjang', [0, 0, KR], 0, keranjang(.845, 1.82 - KR));
  K.taruh('r_laras_meriam', [0, -.95, 2.22], 0, sungsang(.9, 1));
  K.taruh('r_menara_kursi_penembak', [.46, -.42, 1.28], 0, kursi({ h: 1.28 - KR, w: .36, d: .34, sandar: .3 }));
  K.taruh('r_menara_kursi_komandan', [.44, .38, 1.42], 0, kursi({ h: 1.42 - KR, w: .36, d: .34, sandar: .3 }));
  K.taruh('r_menara_kursi_pengisi', [-.55, .45, 1.08], 0, kursi({ h: 1.08 - KR, w: .32, d: .3, sandar: 0 }));
  K.add('r_menara_pijakan', `${kotak(.32, .14, .025, .46, -.68, .84, .006)} | add(${pipa([[.32, -.68, .83], [.32, -.68, .65]], .013)}) | add(${pipa([[.6, -.68, .83], [.6, -.68, .65]], .013)})`, BESI);
  K.taruh('r_menara_putar', [.5, -.66, 1.6], 0, rodaPutar());
  K.taruh('r_menara_rak', [-.5, -.5, KR], -40, rakTegak(3, 1, .05, .8));
  K.taruh('r_menara_lampu', [.06, .78, 2.565], 0, lampuKabin());
  K.taruh('r_menara_dengar', [.9, .12, 2.45], 90, alatDengar(), .9);
  K.taruh('r_menara_botol', [.8, .62, 2.42], 45, botolAir());
  K.taruh('r_menara_peti', [.3, .92, 1.915], 90, petiPeluru());
  return K.baris;
};

function menaraTapalKuda(K, PS, PS2, BELANG) {
  const ZT = 1.82, H = .8, YT = 0;
  // dinding tapal kuda (pelat dilengkungkan) + atap tipis berundak
  const { denah } = BERAT;
  K.add('r_menara_cincin', `${bubut([[.875, -.02], [.95, -.02], [.95, .045], [.875, .045], [.875, -.02]], 40)} | move${P(0, YT, ZT)}`, PS2);
  K.temp('dinding', loftZ([[ZT + .04, denah(1)], [ZT + H - .05, denah(.985)], [ZT + H, denah(.95)]]));
  K.kulit('dinding', '_dinding', [BERAT.menara(), ...BERAT.lubangMenara], { bukam: KIRI() }, PS, 'r_menara_');
  K.temp('belang_m', `_dinding | intersect(${prismaX(cr([[-.55, 1.7], [-.4, 2.0], [-.62, 2.3], [-.45, 2.7], [-.05, 2.7], [-.18, 2.35], [.05, 2.05], [-.1, 1.7]], 4, true), -2, 2)}) | cut(${BERAT.menara(-.02)})`);
  K.add('r_bukam_belang', potong(`_belang_m | intersect(${KIRI()})`, BERAT.lubangMenara) + ' | scale(1.006,1,1.002)', BELANG);
  K.add('r_menara_belang', potong(`_belang_m | cut(${KIRI()})`, BERAT.lubangMenara) + ' | scale(1.006,1,1.002)', BELANG);
  // mantel: pelat lebar + tonjolan
  const YM = YT - 1.0, ZL = ZT + .4;
  K.add('r_laras_mantel', `${prismaY(rrect(.78, .3, .08, .08, 3).map(([x, z]) => [x, z + ZL]), YM - .17, YM + .06)} | bevel(sharp,0.025)`, PS);
  K.add('r_laras_tonjol', `${prismaY(cr([[-.46, -.24], [.3, -.24], [.36, 0], [.3, .24], [-.46, .24], [-.52, 0]], 3, true).map(([x, z]) => [x, z + ZL]), YM - .3, YM - .1)} | bevel(sharp,0.03)`, PS2);
  K.ulang('r_laras_bidik', silinder(.045, .04, 0, 0, 0, 'y', 14), [[.36, YM - .3, ZL + .08], [.26, YM - .3, ZL + .08]], HITAM);
  laras(K, 'r_laras_tabung', [[.19, 0], [.18, .3], [.135, .36], [.13, 1.3], [.105, 1.36], [.085, 3.72], [.085, 3.78], [.14, 3.8], [.15, 3.88], [.15, 3.98], [.105, 4.02], [.105, 4.1], [.14, 4.13], [.14, 4.26], [.12, 4.32]], 0, YM - .28, ZL, PS, .05);
  K.ulang('r_laras_rem', silinder(.05, .32, 0, 0, 0, 'x', 12), [[0, YM - .28 - 3.92, ZL], [0, YM - .28 - 4.18, ZL]], HITAM);
  K.add('r_laras_mg', bubutY([[0, 0], [.028, 0], [.02, .14], [0, .14]], -.45, YM - .3, ZL, 10), SENJATA);
  // kubah komandan tinggi, palka persegi, periskop, kipas, tutup lontar
  kupolaBuka(K, 'palkak', 'r_menara_kupola', .42, YT + .38, ZT + H - .02, .37, .3, PS2, { kaca: 5 });
  palka(K, 'palkap', -.42, YT - .1, ZT + H + .002, .3, .28, PS2, { anak: 'menara' });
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
  K.pindah('bukam', /^r_menara_(periskop$|kipas|asapl|asap_kakil|kotak)/);
  K.pindah('bukam', /^r_menara_rantai$/, p => p[0] < 0);
  K.pindah('bukam', /^r_menara_rantai_kait/, 'belah');
}

/* ---------- 4. TANK PARIT PERANG DUNIA I (belah ketupat, 1917) ----------
   P 8,05 × L 4,1 (termasuk sponson) × T 2,65 m. Rantai lebar 0,52 m mengelilingi seluruh badan. Meriam pendek di sponson kiri & kanan.
   r_meriaml / r_meriamr: perisai + meriam sponson; arah = rotation.y, l: −1.4 … +0.2, r: −0.2 … +1.4 (0 = lurus ke depan). */
PERANG_POROS['tank-parit-17'] = { meriaml: [-1.62, 1.32, 1.05], meriamr: [1.62, 1.32, 1.05], pintul: [-2.02, 1.28, -.63], pintur: [2.02, 1.28, -.63], palkak: [0, 2.642, 2.008] };
PERANG_ANAK['tank-parit-17'] = {};
BUKA['tank-parit-17'] = ['bukaa', 'bukab', 'meriaml', 'pintul', 'palkak'];
TITIK['tank-parit-17'] = {
  duduk: [[.36, 1.38, 2.28, 0, 'sopir'], [-.36, 1.38, 2.28, 0, 'komandan'], [1.02, .95, .28, 0, 'penembak kanan'], [-1.02, .95, .28, 0, 'penembak kiri'], [0, .74, -2.0, 0, 'mekanik']],
  berdiri: [[0, 1.48, 2.32, 0, 'komandan palka']],
  kamera: [[.1, 1.72, -1.6, -.05, 1.3, 1.2], [-.45, 1.75, -.2, 1.35, 1.2, .9]],
};
// ruang dalam tank parit: satu ruang terbuka (badan tengah + rongga rangka kiri-kanan + dua sponson + kabin)
const PARIT = {
  badan: [[-3.3, 1.25], [-2.6, .55], [-1.4, .3], [1.6, .3], [3.0, .7], [3.45, 1.15], [3.2, 1.62], [1.4, 2.05], [-1.9, 2.18], [-2.75, 2.1], [-3.2, 1.7]],
  kabin: [[-3.05, 1.72], [-2.92, 2.5], [-2.78, 2.62], [-1.95, 2.62], [-1.72, 2.1], [-1.9, 1.7]],
  denah: (s, atas = false, x0 = 1.3) => {
    const p = (atas ? [[x0, -1.3], [1.6, -1.22], [1.94, -.68], [1.94, .52], [1.66, 1.02], [x0, 1.02]] : [[x0, -1.35], [1.66, -1.3], [2.04, -.72], [2.04, .55], [1.72, 1.1], [x0, 1.1]]).map(([x, y]) => [s * x, y]);
    return s > 0 ? p : p.reverse();
  },
  rongga(d) {
    const e = d - .045, ruang = (x, y0, y1, z0, z1) => kotak(2 * (x - e), y1 - y0 - 2 * e, z1 - z0 - 2 * e, 0, (y0 + y1) / 2, (z0 + z1) / 2);
    return gabung([prismaX(susut(this.badan, d), -.76 + d, .76 - d), prismaX(susut(this.kabin, d), -.74 + d, .74 - d), ruang(1.3, -1.28, 1.45, .55, 1.8), ruang(1.297, -1.1, .62, .7, 2.06),
      ...DUA.map(([s]) => loftZ([[.91 + e, susut(this.denah(s, false, 1.12), d)], [1.7 - e, susut(this.denah(s, false, 1.12), d)], [1.812 - e, susut(this.denah(s, true, 1.12), d)]]))]);
  },
  buka: { bukaa: `${prismaX([[-3.6, 1.86], [-2.0, 1.94], [1.4, 1.94], [3.7, 1.39], [3.7, 3], [-3.6, 3]], -.95, .95)}`, bukab: kotak(3, 8, 3, -2.1, 0, 1.4) },
  lubang: [`${prismaZ(rrect(.25, .27, .06, .06, 3), 2.45, 2.8)} | move(0,-2.32,0)`, ...DUA.flatMap(([s]) => [kotak(.3, .3, .045, s * .36, -3.0, 2.32), kotak(.3, .22, .04, s * .74, -2.45, 2.44),
    silinder(.425, .8, s * 1.62, -1.05, 1.32, 'z', 36), kotak(.3, .4, .64, s * 1.9, .84, 1.29, 0, [0, 0, s * 30])]), kotak(.5, .58, .5, 0, .35, 2.09)],
};
ASET['tank-parit-17'] = () => {
  const K = new Rakit('tank-parit-17');
  K.temp('rongga', PARIT.rongga(.045));
  const LP = CAT('#8b8064', .8, .1), LP2 = CAT('#7a7056', .8, .1);
  const TX = 1.06, LR = .52;
  // garis luar belah ketupat = sabuk ketat di sekitar 7 lingkaran [y, z, r]: hidung tinggi di depan, dasar mendatar, ekor menurun
  const LUAR = [[-3.42, 1.7, .56], [-2.5, 1.95, .5], [.15, 1.92, .5], [3.4, 1.09, .56], [2.0, .59, .5], [1.0, .53, .5], [-.7, .53, .5]];
  const kecil = d => sabukKetat(LUAR.map(([y, z, r]) => [y, z, r - d]), 32);
  // rangka samping (dua kotak belah ketupat) + rantai
  DUA.forEach(([s, sd]) => {
    const x0 = s > 0 ? .74 : -1.36, x1 = s > 0 ? 1.36 : -.74;
    K.kulit(`rangka${sd}`, prismaX(kecil(.075), x0, x1), ['_rongga'], {}, LP);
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
  K.kulit('badan', prismaX(PARIT.badan, -.76, .76), ['_rongga', PARIT.lubang.at(-1)], PARIT.buka, LP2);
  K.kulit('kabin', `${prismaX(PARIT.kabin, -.74, .74)} | bevel(sharp,0.012)`, ['_rongga', ...PARIT.lubang], { bukaa: PARIT.buka.bukaa }, LP);
  K.ulang('kabin_visor', `${kotak(.44, .05, .2, 0, 0, 0, .012)} | cut(${kotak(.3, .2, .045)}) | rot(-9.5,0,0)`, [[-.36, -3.0, 2.32], [.36, -3.0, 2.32]], LP2);
  K.ulang('kabin_paku', silinder(.018, .03, 0, 0, 0, 'y', 6), deret(-.68, .68, 11).map(x => [x, -3.04, 1.82]), LP2);
  K.add('mg_depan', `${bola(.13, .13, .13, 0, -3.06, 1.95)} | add(${bubutY([[0, 0], [.05, 0], [.05, .42], [.03, .44], [.03, .5], [0, .5]], 0, -3.12, 1.95, 14)})`, SENJATA);
  palka(K, 'palkak', 0, -2.32, 2.622, .28, .3, LP2);
  K.add('menara_intai', `${kotak(.62, .7, .32, 0, .35, 2.22, .02)} | add(${kotak(.66, .74, .03, 0, .35, 2.39)}) | cut(${kotak(.52, .6, .6, 0, .35, 2.04)}) | cut(${kotak(.24, 1, .035, 0, .35, 2.28)}) | cut(${kotak(1, .24, .035, 0, .35, 2.28)})`, LP);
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
  K.pindah('bukaa', /^(kabin|mg_depan|menara_intai|knalpot|peredam|rel_|balok)/);
  K.pindah('bukab', /^(rangka(_tepi)?|rantai|paku|sambungan(_paku)?|pengatur(_ulir)?|gigi_tutup|gigi_baut|corong|sponson\w*)l(_|$)/);
  return K.baris;
};

// kotak meriam di sisi tank parit: dinding miring ke depan, perisai bundar, senapan & pintu di belakang
function sponson(K, s, sd, LP, LP2) {
  const D = p => p.map(([x, y]) => [s * x, y]).slice(0);
  const urut = p => (s > 0 ? p : p.slice().reverse());
  const denah = PARIT.denah(s), denahAtas = PARIT.denah(s, true);
  K.kulit(`sponson${sd}`, loftZ([[.86, denah], [1.72, denah], [1.86, denahAtas]]), ['_rongga', ...PARIT.lubang], {}, LP);
  K.add(`sponson_dasar${sd}`, loftZ([[.72, urut(D([[1.3, -1.1], [1.5, -1.05], [1.8, -.6], [1.8, .45], [1.6, .9], [1.3, .9]]))], [.865, denah]]), LP2);
  const paku = [];
  deret(-.6, .45, 8).forEach(y => paku.push([s * 2.045, y, 1.62], [s * 2.045, y, .95]));
  deret(1.0, 1.55, 4).forEach(z => paku.push([s * 2.045, -.62, z], [s * 2.045, .46, z]));
  K.ulang(`sponson_paku${sd}`, silinder(.02, .025, 0, 0, 0, 'x', 6), paku, LP2);
  // pintu sponson berengsel (part r_pintu<sisi>): l 0..+1,9 · r 0..−1,9 = terbuka ke luar
  const PT = b => `${b} | rot(0,0,${s * 30}) | move${P(s * 1.9, .84, 1.29)}`;
  K.add(`r_pintu${sd}_daun`, PT(kotak(.035, .48, .72, s * .005, 0, 0, .01)), LP2);
  K.add(`r_pintu${sd}_engsel`, PT(`${silinder(.022, .12, s * .03, -.225, .22, 'z', 10)} | add(${silinder(.022, .12, s * .03, -.225, -.22, 'z', 10)}) | add(${kotak(.02, .3, .035, s * .025, -.1, .22)}) | add(${kotak(.02, .3, .035, s * .025, -.1, -.22)})`), BESI);
  K.add(`r_pintu${sd}_gagang`, PT(`${pipa([[s * .02, .16, .07], [s * .07, .16, .07], [s * .07, .16, -.07], [s * .02, .16, -.07]], .011)} | add(${pipa([[-s * .01, .16, .07], [-s * .06, .16, .07], [-s * .06, .16, -.07], [-s * .01, .16, -.07]], .011)})`), BESI);
  K.add(`sponson_mg${sd}`, `${bola(.12, .12, .12, s * 2.03, .12, 1.38)} | add(${bubutX([[0, 0], [.05, 0], [.05, .34], [.03, .36], [.03, .42], [0, .42]], s, s * 2.06, .12, 1.38, 14)})`, SENJATA);
  K.add(`sponson_celah${sd}`, kotak(.03, .2, .03, s * 2.045, -.3, 1.5), HITAM);
  // part: perisai silinder tegak + meriam pendek (poros di tengah perisai)
  const id = `r_meriam${sd}`, x = s * 1.62, y = -1.05, z = 1.32;
  K.add(`${id}_perisai`, `${bubut([[.365, -.42], [.4, -.42], [.42, -.38], [.42, .38], [.4, .42], [.365, .42], [.365, -.42]], 30)} | cut(${kotak(1, .6, 1, 0, .53, 0)}) | move${P(x, y, z)}`, LP2);
  K.ulang(`${id}_paku`, silinder(.018, .03, 0, 0, 0, 'y', 6), deret(-1.0, 1.0, 7).flatMap(a => [-.32, .32].map(dz => [x + .42 * Math.sin(a), y - .42 * Math.cos(a), z + dz])), LP, deret(-1.0, 1.0, 7).flatMap(a => [0, 1].map(() => [0, 0, (a * 180) / Math.PI])));
  K.add(`${id}_celah`, kotak(.14, .04, .5, x, y - .41, z + .02), HITAM);
  laras(K, `${id}_laras`, [[.13, 0], [.13, .28], [.1, .32], [.085, .95], [.07, 1.0], [.07, 1.42], [.085, 1.44], [.085, 1.52]], x, y - .3, z, SENJATA, .04);
  K.add(`${id}_buaian`, `${kotak(.2, .5, .1, x, y - .55, z - .13, .015)}`, LP);
}

ASET['tank-parit-17-dalam'] = () => {
  const K = new Rakit('tank-parit-17'), S = PARIT, LT = .42;
  pelapis(K, 'lapis', d => S.rongga(.045 + d), S.lubang, S.buka, KREM);
  // lantai pelat + papan pijak di rongga rangka
  K.add('lantai', `${kotak(1.36, 3.3, .02, 0, .1, LT - .01)}`, ABU_ISI);
  K.ulang('lantai_alur', kotak(.13, .022, .008), deret(-1.3, 1.6, 9).flatMap((y, i) => [-.55, -.38, .38, .55].map(x => [x + (i % 2) * .05, y, LT + .004])), BESI);
  K.ulang('papan_kanan', kotak(.17, 2.5, .03, 0, 0, 0, .008), [[.85, .08, .6], [1.04, .08, .6], [1.22, .08, .6]], KAYU);
  K.ulang('r_bukab_papan', kotak(.17, 2.5, .03, 0, 0, 0, .008), [[-.85, .08, .6], [-1.04, .08, .6], [-1.22, .08, .6]], KAYU);
  // mesin besar di tengah: blok panjang, pagar pipa, roda gila, engkol, radiator
  K.taruh('mesin', [0, .3, LT], 180, mesinBaris({ L: 1.5, w: .42, h: 1.05 }));
  K.add('pagar', `${pipa([[-.36, -.62, LT], [-.36, -.62, 1.18], [-.36, 1.14, 1.18], [-.36, 1.14, LT]], .016)} | add(${pipa([[.42, -.62, LT], [.42, -.62, 1.18], [.42, 1.14, 1.18], [.42, 1.14, LT]], .016)}) | add(${pipa([[-.36, -.62, .8], [-.36, 1.14, .8]], .012)}) | add(${pipa([[.42, -.62, .8], [.42, 1.14, .8]], .012)})`, KUNINGAN);
  K.add('roda_gila', `${bubut([[0, -.05], [.27, -.05], [.27, .05], [.22, .05], [.22, .02], [.08, .02], [.08, .06], [0, .06]], 26)} | rot(90,0,0) | move(0,-.64,.76)`.replace('-.64,.76', '-0.64,0.76'), BAJA_TUA);
  K.add('engkol', pipa([[0, -.7, .76], [0, -.86, .76], [.2, -.86, .76], [.2, -1.0, .76]], .02), BESI);
  K.add('pipa_buang', pipa(lengkung([[-.31, .3, 1.02], [-.34, .3, 1.5], [.1, .5, 1.75], [.35, 1.0, 1.93]], 3), .045), BAJA_TUA);
  K.add('radiator', `${kotak(1.1, .14, .8, 0, 2.72, 1.12, .02)} | add(${kotak(1.16, .17, .08, 0, 2.72, 1.55, .02)})`, HITAM);
  K.ulang('radiator_sirip', kotak(.025, .012, .7), deret(-.5, .5, 13).map(x => [x, 2.645, 1.12]), BESI);
  K.taruh('gigi', [0, 1.45, LT], 0, persneling(.46, .44, .56));
  K.taruh('mekanik_kursi', [0, 2.0, .74], 0, kursi({ h: .3, w: .4, d: .36, sandar: 0, kaki: 'kotak' }));
  DUA.forEach(([s, sd]) => K.taruh(`mekanik_tuas${sd}`, [s * .3, 1.72, LT + .02], 0, tuas(.55)));
  // panggung depan: sopir (+x) & komandan, tuas panjang, pedal, panel
  K.add('panggung', `${kotak(1.38, 1.15, .04, 0, -2.42, .96, .008)} | add(${kotak(.06, .06, .5, -.6, -1.92, .7)}) | add(${kotak(.06, .06, .5, .6, -1.92, .7)}) | add(${kotak(.5, .2, .03, 0, -1.76, .7)}) | add(${kotak(.03, .2, .3, -.24, -1.76, .56)}) | add(${kotak(.03, .2, .3, .24, -1.76, .56)})`, BESI);
  DUA.forEach(([s, sd]) => K.taruh(s > 0 ? 'sopir_kursi' : 'komandan_kursi', [s * .36, -2.28, 1.38], 0, kursi({ h: .4, w: .42, d: .4, sandar: .4 })));
  K.taruh('sopir_tuas', [.36, -2.74, .98], 0, tuasKemudi(.2, .62));
  K.taruh('sopir_pedal', [.36, -2.86, 1.0], 0, pedal(2, .16));
  K.taruh('sopir_gigi', [.05, -2.5, .98], 0, tuas(.55));
  K.taruh('sopir_rem', [-.05, -2.5, .98], 0, tuas(.5, { warna: MERAH }));
  K.taruh('panel', [.36, -2.96, 1.92], 0, papanJarum(.4, .18, [[-.1, 0, .065, -40], [.06, 0, .065, 25]], { sakelar: [[.15, .04], [.15, -.04]] }));
  K.taruh('peta', [-.36, -2.84, 1.5], 0, peta(.36, .26));
  K.add('peta_meja', `${kotak(.42, .3, .02, -.36, -2.84, 1.488, .005)} | add(${pipa([[-.36, -2.96, 1.48], [-.36, -3.12, 1.35]], .014)})`, BESI);
  K.taruh('r_bukaa_mg_dalam', [0, -3.0, 1.95], 0, mgDalam(), .85);
  K.taruh('pelita', [0, -1.6, 2.1], 0, lampuKabin());
  K.taruh('r_bukaa_pelita', [.35, 1.35, 2.0], 0, lampuKabin());
  // sponson: sungsang meriam, kursi penembak, rak peluru, senapan samping, kaleng, helm & botol di dinding
  DUA.forEach(([s, sd]) => {
    const B = s < 0 ? 'r_bukab_' : '';
    K.taruh(`r_meriam${sd}_isi`, [s * 1.62, -1.05, 1.32], 0, sungsang(.62, -s, { pelindung: .5 }));
    K.taruh(`${B}penembak_kursi${sd}`, [s * 1.02, -.28, .95], 0, kursi({ h: .335, w: .38, d: .36, sandar: 0 }));
    K.taruh(`${B}rak_peluru${sd}`, [s * 1.03, .92, .625], 0, rakRebah(4, 6, .04, .5));
    K.taruh(`${B}mg_samping${sd}`, [s * 1.98, .12, 1.38], s * 90, mgDalam(), .8);
    K.taruh(`${B}peti${sd}`, [s * 1.62, .45, .915], 0, petiPeluru(s > 0));
    K.taruh(`${B}peti_b${sd}`, [s * 1.42, .45, .915], 0, petiPeluru());
    K.taruh(`${B}rak_siap${sd}`, [s * 1.24, -.72, .91], 90, rakTegak(3, 1, .04, .5));
  });
  K.taruh('pemadam', [.64, -1.55, LT], 90, pemadam());
  K.taruh('alat', [.45, 1.72, LT + .02], 90, kotakAlat());
  K.taruh('senapan', [.66, 1.62, LT], 90, senapan());
  K.taruh('senapan_b', [.66, 1.78, LT], 90, senapan());
  K.taruh('botol', [.66, -1.75, 1.8], 90, botolAir());
  K.taruh('ransel', [-.42, 2.32, .62], 180, ransel(false));
  K.taruh('kabel', [.69, 0, 1.86], 0, kabelDinding([[0, .9, .05], [0, 2.3, -.24]], .013));
  return K.baris;
};

/* ---------- 5. TANK RINGAN 1942 (gaya Jepang di Hindia) ----------
   P 4,4 × L 2,1 × T 2,3 m. Rantai lebar 0,26 m, 4 roda Ø 0,58 m per sisi dalam 2 bogi, pegas mendatar di sisi, 2 rol atas.
   Ciri: badan mungil berpaku keling, sisi badan membulat, menara kerucut kecil bergeser ke satu sisi, meriam pendek, senapan belakang menara. */
PERANG_POROS['tank-ringan-42'] = { menara: [.16, 1.6, .05], laras: [.16, 1.9, .62], bukam: [.16, 1.6, .05], palkak: [.3, 2.24, -.486] };
PERANG_ANAK['tank-ringan-42'] = { laras: 'menara', bukam: 'menara', palkak: 'menara' };
BUKA['tank-ringan-42'] = ['bukaa', 'bukam'];
TITIK['tank-ringan-42'] = {
  duduk: [[-.27, .495, 1.0, 0, 'sopir'], [.38, .495, .92, 0, 'penembak depan'], [.28, .93, -.18, 0, 'komandan']],
  berdiri: [[.3, .98, -.15, 0, 'komandan palka']],
  kamera: [[.42, 1.99, -.42, -.1, 1.62, .7], [.05, 1.32, -.55, .02, .95, 1.4]],
};
const denahRingan = (k, dy = k) => cr([[-.62, -1.42], [0, -1.46], [.62, -1.42], [.92, -.9], [1.03, -.2], [1.03, .55], [.95, 1.0], [.78, 1.2], [0, 1.22], [-.78, 1.2], [-.95, 1.0], [-1.03, .55], [-1.03, -.2], [-.92, -.9]], 3, true).map(([x, y]) => [x * k, y * dy]);
const RINGAN = {
  rongga(d) {
    const e = d - .045;
    const perahu = susut([[-1.97, .985], [-2.11, .82], [-1.99, .58], [-1.7, .4], [1.75, .4], [2.12, .68], [2.14, 1.02], [1.75, 1.31], [1.0, 1.41], [-1.1, 1.41], [-1.12, 1.215], [-1.35, 1.215]], d);
    return gabung([prismaX(perahu, -.7 + d, .7 - d), loftZ([[1.125 + e, denahRingan(.955 - e, .963 - e)], [1.3, denahRingan(.945 - e, .94 - e)], [1.555 - e, denahRingan(.785 - e, .785 - e)]]),
      prismaX(susut(RINGAN.rumahSopir(1.04), d), -.56 + d, .02 - d), RINGAN.rumahDepan(d)]);
  },
  // tonjolan sopir + rumah palka penembak depan, 6 cm di atas geladak supaya helm tidak menyentuh atap
  rumahSopir: z => [[-1.62, z], [-1.52, 1.6], [-1.42, 1.65], [-.9, 1.665], [-.8, z]],
  rumahDepan: (d = 0) => prismaX(susut([[-1.36, 1.2], [-1.3, 1.6], [-1.24, 1.65], [-.86, 1.665], [-.81, 1.2]], d), .14 + d, .62 - d),
  buka: `${prismaX([[-1.8, 1.49], [.9, 1.49], [.98, 1.33], [1.75, 1.23], [2.4, .9], [2.4, 1.8], [-1.8, 1.8]], -1.2, 1.2)} | add(${prismaX([[-1.8, 1.17], [2.04, 1.17], [2.04, 1.7], [-1.8, 1.7]], -1.2, .035)})`,
  lubang: [silinder(.515, .5, .16, -.05, 1.6, 'z', 34), kotak(.24, .2, .04, -.27, -1.6, 1.43), silinder(.13, .4, .38, -1.42, 1.35, 'y', 16)],
  menara(d = 0, n = 30) {
    return `${loftZ([[1.675 + d, telur(.572 - d, .572 - d, .692 - d, 2.1, -.05, n)], [2.03 - d, telur(.495 - d, .495 - d, .595 - d, 2.1, -.05, n)], [2.058 - d, telur(.455 - d, .455 - d, .545 - d, 2.1, -.05, n)]])} | add(${silinder(.505 - d, .4, 0, -.05, 1.62, 'z', n)}) | move(0.16,0,0)`;
  },
  lubangMenara: [silinder(.285, .5, .3, .15, 2.1, 'z', 26), kotak(.32, .4, .3, .16, -.62, 1.88), ...DUA.map(([s]) => kotak(.3, .14, .03, .16 + s * .58, -.17, 1.88)), silinder(.075, .3, -.24, .49, 1.86, 'z', 6)],
};
ASET['tank-ringan-42'] = () => {
  const K = new Rakit('tank-ringan-42');
  const KH = CAT('#93865a', .8), KH2 = CAT('#80744c', .8), LUMUT = CAT('#5f6b42', .8), TANAH = CAT('#7a5a3c', .8);
  const TX = .89, RJ = .285, ZJ = RJ + .055;
  K.temp('rongga', RINGAN.rongga(.045));
  const LB = ['_rongga', ...RINGAN.lubang], BK = { bukaa: RINGAN.buka };
  K.kulit('lambung_bawah', prismaX([[-1.95, .95], [-2.12, .82], [-2.0, .58], [-1.7, .4], [1.75, .4], [2.12, .68], [2.15, 1.02], [-1.95, 1.02]], -.72, .72), LB, {}, KH2);
  // badan atas: denah menggembung di tengah, sisi miring, geladak mesin menurun
  const denah = denahRingan;
  K.temp('badan', loftZ([[.98, denah(.86, .98)], [1.12, denah(1, 1)], [1.3, denah(.99, .98)], [1.6, denah(.8, .8)]]));
  K.kulit('badan_atas', '_badan', LB, BK, KH);
  const belang = (n, b, bahan) => {
    K.kulit(n, b, [`${RINGAN.rongga(.03)} | scale(0.994,1,0.998)`, ...RINGAN.lubang], BK, bahan);
    K.isi.filter(q => q.nama && q.nama.endsWith(n)).forEach(q => (q.bentuk += ' | scale(1.006,1,1.002)'));
  };
  belang('belang_a', `_badan | intersect(${prismaX(cr([[-.95, .8], [-.75, 1.15], [-.9, 1.4], [-.6, 1.8], [.0, 1.8], [-.2, 1.4], [.0, 1.15], [-.25, .8]], 4, true), -2, 2)})`, LUMUT);
  belang('belang_b', `_badan | intersect(${prismaX(cr([[.4, .8], [.6, 1.1], [.45, 1.4], [.75, 1.8], [1.15, 1.8], [.95, 1.4], [1.05, 1.1], [.85, .8]], 4, true), -2, 2)})`, TANAH);
  K.kulit('geladak_depan', `${prismaX([[-2.0, .98], [-1.35, 1.22], [-1.1, 1.22], [-1.1, .98]], -.7, .7)}`, LB, {}, KH);
  K.kulit('geladak_mesin', `${prismaX([[1.0, .98], [1.0, 1.42], [1.75, 1.32], [2.16, 1.02], [2.16, .98]], -.7, .7)} | bevel(sharp,0.02)`, LB, BK, KH);
  K.ulang('kisi_mesin', kotak(.5, .035, .04, 0, 0, 0, 0, [-20, 0, 0]), deret(1.2, 1.68, 6).flatMap(y => [[-.33, y, 1.4 - (y - 1.1) * .13], [.33, y, 1.4 - (y - 1.1) * .13]]), HITAM);
  // tonjolan pengemudi + visor, senapan depan
  K.kulit('sopir', `${prismaX(RINGAN.rumahSopir(1.12), -.56, .02)} | bevel(sharp,0.03,segs=2)`, LB, BK, KH);
  K.kulit('depan', `${RINGAN.rumahDepan()} | bevel(sharp,0.03,segs=2)`, LB, BK, KH);
  K.add('sopir_visor', `${kotak(.36, .05, .2, -.27, -1.585, 1.42, .015, [-12, 0, 0])} | cut(${kotak(.24, .3, .035, -.27, -1.585, 1.43)})`, KH2);
  K.kulit('mg_tonjol', `${bola(.22, .2, .2, .38, -1.35, 1.35, 32)}`, ['_rongga'], {}, KH2);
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
  K.add('lampu_belakang', silinder(.035, .04, .8, 2.06, 1.05, 'y', 12), LAMPU_MERAH);
  K.add('lampu_belakang_kaki', kotak(.03, .025, .12, .8, 2.035, 1.0), KH2);
  alatSamping(K, 'alat', 1, .95, 1.55, 1.12);
  // menara kerucut kecil bergeser ke +x, kubah, meriam, senapan belakang, ikat ranting penyamar
  const XT = .16, YT = -.05, ZT = 1.6;
  K.add('r_menara_cincin', `${bubut([[.508, -.015], [.59, -.015], [.59, .035], [.508, .035], [.508, -.015]], 32)} | move${P(XT, YT, ZT)}`, KH2);
  K.temp('menara', loftZ([[ZT + .03, telur(.62, .62, .74, 2.1, YT, 30)], [ZT + .44, telur(.54, .54, .64, 2.1, YT, 30)], [ZT + .5, telur(.48, .48, .57, 2.1, YT, 30)]]) + ` | move(${XT},0,0)`);
  const KM = { bukam: KIRI(-.02) };
  K.kulit('badan', '_menara', [RINGAN.menara(), ...RINGAN.lubangMenara], KM, KH, 'r_menara_');
  K.kulit('belang', `_menara | intersect(${prismaX(cr([[-.1, 1.55], [.05, 1.8], [-.05, 2.2], [.5, 2.2], [.4, 1.85], [.55, 1.55]], 4, true), -2, 2)})`, [RINGAN.menara(-.015), ...RINGAN.lubangMenara], KM, LUMUT, 'r_menara_');
  K.isi.filter(q => q.nama && /^r_\w+_belang$/.test(q.nama)).forEach(q => (q.bentuk += ' | scale(1.006,1,1.002)'));
  K.ulang('r_menara_paku', silinder(.014, .025, 0, 0, 0, 'y', 6), lingkar(18, .625, (a, b) => [XT + a, YT + b * 1.02 + (b > 0 ? .1 * b / .625 : 0), ZT + .08]), KH2, lingkar(18, 1, (a, b, t) => [0, 0, (t * 180) / Math.PI + 90]));
  kupolaBuka(K, 'palkak', 'r_menara_kupola', XT + .14, YT + .2, ZT + .48, .305, .14, KH2, { kaca: 5 });
  K.add('r_menara_mg', `${bola(.12, .1, .12, XT - .42, YT + .56, ZT + .26)} | add(${bubut([[0, 0], [.035, 0], [.035, .14], [.018, .16], [.018, .36], [0, .36]], 12)} | rot(-90,0,37) | move${P(XT - .46, YT + .62, ZT + .26)})`, SENJATA);
  K.add('r_laras_mantel', `${prismaX(cr([[.1, .19], [-.06, .19], [-.15, 0], [-.06, -.19], [.1, -.19]], 3), -.2, .2)} | bevel(sharp,0.025) | move${P(XT, YT - .57, ZT + .28)}`, KH2);
  laras(K, 'r_laras_tabung', [[.075, 0], [.07, .22], [.045, .25], [.035, 1.02], [.042, 1.03], [.042, 1.1]], XT, YT - .68, ZT + .3, SENJATA, .02);
  K.add('r_laras_buaian', silinder(.035, .4, XT, YT - .85, ZT + .21, 'y', 12), KH2);
  gulungan(K, 'terpal', 0, 1.92, 1.32, .9, .09, KANVAS);
  jeriken(K, 'kaleng', .55, 1.62, 1.5, KH2, 90);
  K.pindah('bukaa', /^(sopir_|kisi_mesin|terpal|kaleng|knalpot)/);
  K.pindah('bukaa', /^paku_samping/, p => p[0] < 0);
  K.pindah('bukam', /^r_menara_mg/);
  K.pindah('bukam', /^r_menara_(paku)/, p => p[0] < -.02);
  return K.baris;
};
ASET['tank-ringan-42-dalam'] = () => {
  const K = new Rakit('tank-ringan-42'), S = RINGAN, LT = .46, XT = .16, YT = -.05;
  pelapis(K, 'lapis', d => S.rongga(.045 + d), [...S.lubang, kotak(4, 4, 4, 0, 2.92, 1)], { bukaa: S.buka }, KREM);
  pelapis(K, 'lapis', d => S.menara(d, 22), [...S.lubangMenara, kotak(4, 4, 1, 0, 0, 1.17)], { bukam: KIRI(-.02) }, KREM, 'r_menara_');
  K.add('lantai', kotak(1.28, 2.55, .015, 0, -.4, LT - .007), ABU_ISI);
  K.ulang('lantai_alur', kotak(.12, .022, .008), deret(-1.4, .7, 8).flatMap((y, i) => deret(-.5, .42, 4).map(x => [x + (i % 2) * .1, y, LT + .004])), BESI);
  K.taruh('gigi', [.06, -1.66, LT], 0, persneling(.3, .28, .34));
  K.add('poros_gerak', silinder(.035, 2.4, .06, -.3, LT + .045, 'y', 10), BESI);
  posSopir(K, { x: -.27, y: -1.0, lt: LT, h: .035, tb: .032, maju: .44, gigi: .85, rz: -.018 });
  K.taruh('depan_kursi', [.38, -.92, LT + .035], 0, kursi({ h: .035, tb: .032, w: .4, rz: -.018 }));
  K.taruh('panel', [-.3, -1.62, 1.0], 0, papanJarum(.4, .15, [[-.12, 0, .055, -40], [0, 0, .055, 25], [.12, 0, .055, 70]]));
  K.add('panel_braket', `${pipa([[-.44, -1.64, 1.03], [-.44, -1.7, 1.045]], .014)} | add(${pipa([[-.16, -1.64, 1.03], [-.16, -1.7, 1.045]], .014)})`, BESI);
  K.taruh('mg_dalam', [.38, -1.42, 1.35], 0, mgDalam(), .9);
  K.taruh('rak_kanan', [.745, .05, 1.14], 90, rakTegak(9, 2, .025, .3));
  K.taruh('rak_kiri', [-.745, -.1, 1.14], 90, rakTegak(6, 2, .025, .3));
  K.taruh('peti', [-.76, .42, 1.138], 0, petiPeluru(), .8);
  K.taruh('peti_b', [.52, .3, LT], 0, petiPeluru(true));
  K.taruh('peti_c', [.52, -.05, LT], 0, petiPeluru());
  K.taruh('alat', [-.38, .72, LT], 0, kotakAlat());
  K.taruh('radio', [-.32, .72, 1.0], 180, radio({ dua: false }));
  K.add('radio_rak', `${kotak(.5, .3, .02, -.32, .74, .995)} | add(${prismaX([[.88, .985], [.62, .985], [.88, .76]], -.54, -.51)}) | add(${prismaX([[.88, .985], [.62, .985], [.88, .76]], -.13, -.1)})`, BESI);
  K.taruh('pemadam', [.575, -.5, LT], 90, pemadam());
  K.taruh('botol', [-.6, -.45, 1.02], -90, botolAir());
  K.taruh('api', [0, .9, LT], 0, dindingApi(1.28, 1.04, { poli: [[-.64, 0], [.64, 0], [.64, .69], [.8, .69], [.7, 1.035], [-.7, 1.035], [-.8, .69], [-.64, .69]] }));
  K.taruh('mesin', [0, 1.42, LT], 0, mesinV({ L: .72, w: .62, h: .62, sil: 4 }));
  DUA.forEach(([s, sd]) => {
    K.add(`tangki${sd}`, kotak(.2, .62, .5, s * .52, 1.38, .98, .04), ABU_ISI);
    K.ulang(`tangki_pita${sd}`, kotak(.206, .03, .506, 0, 0, 0, .04), [[s * .52, 1.2, .98], [s * .52, 1.56, .98]], BESI);
  });
  K.taruh('r_menara_keranjang', [XT, YT, 0], 0, keranjang(.5, 1.6, { lantai: false }));
  K.taruh('r_laras_meriam', [XT, -.62, 1.9], 0, sungsang(.5, 1, { pelindung: .45, mg: false }));
  K.taruh('r_menara_kursi', [.28, .18, .93], 0, kursi({ w: .34, d: .32, sandar: .24, tb: .06, kaki: [.21, .06, .64] }));
  K.taruh('r_menara_putar', [.44, -.35, 1.56], -25, rodaPutar(), .7);
  K.taruh('r_bukam_mg_dalam', [-.2, .43, 1.86], 217, mgDalam(), .7);
  K.taruh('r_menara_rak', [.5, .24, 1.68], 115, rakTegak(3, 1, .025, .3));
  K.taruh('r_menara_lampu', [.08, -.28, 2.045], 0, lampuKabin(), .8);
  return K.baris;
};

/* ---------- 6. PANSER RODA 6×6 1940-an ----------
   P 5,0 × L 2,54 × T 2,3 m. Roda Ø 1,06 m: r_fl/r_fr (depan), r_rl/r_rr, r_rl2/r_rr2 (tandem belakang). Menara kecil terbuka, meriam ringan. */
PERANG_POROS['panser-roda'] = { menara: [0, 1.56, -.05], laras: [0, 1.86, .62], bukam: [0, 1.56, -.05], palkad: [-.33, 1.754, 1.048], palkas: [.33, 1.754, 1.048] };
PERANG_ANAK['panser-roda'] = { laras: 'menara', bukam: 'menara' };
BUKA['panser-roda'] = ['bukaa', 'bukam', 'palkas', 'palkad'];
TITIK['panser-roda'] = {
  duduk: [[.33, .61, 1.2, 0, 'sopir'], [-.33, .61, 1.2, 0, 'pembantu sopir'], [.32, 1.12, -.12, 0, 'penembak']],
  berdiri: [[-.32, .68, -.2, 0, 'komandan']],
  kamera: [[-.3, 2.02, -.52, .15, 1.45, 1.0], [-.05, 1.42, .1, .25, 1.0, 2.0]],
};
const PANSER = {
  lapis: (a, yd, yb, c = .3) => [[-a + c, yd], [a - c, yd], [a, yd + c * 1.3], [a, yb - .15], [a - .15, yb], [-a + .15, yb], [-a, yb - .15], [-a, yd + c * 1.3]],
  cincin: (k, e = 2.6) => telur(.74 * k, .72 * k, .86 * k, e, .05, 32),
  kotakSopir: s => [s > 0 ? .04 : -.62, s > 0 ? .62 : -.04],
  rongga(d) {
    const e = d - .045, L = (a, yd, yb, c) => this.lapis(a - e, yd + e * 1.6, yb - e, c);
    return gabung([loftZ([[.56 + e, L(.64, -1.76, 2.02, .1)], [.95, L(.77, -2.33, 2.34, .22)], [1.16, L(.925, -2.08, 2.29, .3)], [1.512 - e, L(.765, -1.2, 1.85, .2)]]),
      ...DUA.map(([s]) => { const [a, b] = this.kotakSopir(s); return prismaX(susut([[-1.81, 1.2], [-1.52, 1.685], [-1.44, 1.72], [-1.05, 1.74], [-.9, 1.5], [-.9, 1.2]], d), a + d, b - d); })]);
  },
  buka: `${prismaX([[-2.6, 1.495], [2.6, 1.495], [2.6, 1.8], [-2.6, 1.8]], -2, 2)} | add(${prismaX([[-2.6, 1.2], [2.12, 1.2], [1.8, 1.7], [-2.6, 1.7]], -2, 0)})`,
  lubang: [silinder(.655, .5, 0, .05, 1.56, 'z', 36), ...DUA.flatMap(([s]) => [`${prismaZ(rrect(.2, .185, .05, .05, 3), 1.6, 1.9)} | move(${s * .33},-1.27,0)`, kotak(.3, .4, .04, s * .33, -1.665, 1.5)])],
};
ASET['panser-roda'] = () => {
  const K = new Rakit('panser-roda');
  const OL = CAT('#717656'), OL2 = CAT('#62674a');
  const R = .52, TX = 1.02, YF = -1.5, YR = [.72, 1.86];
  // lambung bentuk perahu: penampang bertingkat, hidung & ekor miring
  const { lapis } = PANSER;
  K.temp('rongga', PANSER.rongga(.045));
  K.temp('rongga_luar', PANSER.rongga(.022));
  K.kulit('lambung', `${loftZ([[.5, lapis(.68, -1.75, 2.1, .1)], [.95, lapis(.82, -2.42, 2.42, .22)], [1.16, lapis(.98, -2.2, 2.38, .3)], [1.56, lapis(.8, -1.2, 1.9, .2)]])} | bevel(sharp,0.012)`, ['_rongga', ...PANSER.lubang], { bukaa: PANSER.buka }, OL);
  K.add('hidung_sambungan', kotak(1.3, .05, .05, 0, -2.42, .95, .015), OL2);
  K.ulang('baut_hidung', silinder(.018, .03, 0, 0, 0, 'z', 6), deret(-.5, .5, 7).map(x => [x, -2.25, 1.13]), OL2);
  // rumah pengemudi: 2 tutup miring bercelah + periskop
  DUA.forEach(([s, sd]) => {
    K.kulit(`sopir${sd}`, `${prismaX([[-1.75, 1.3], [-1.52, 1.685], [-1.44, 1.72], [-1.05, 1.74], [-.9, 1.5], [-.9, 1.3]], s > 0 ? .04 : -.62, s > 0 ? .62 : -.04)} | bevel(sharp,0.02)`, ['_rongga', ...PANSER.lubang], {}, OL);
    K.add(`sopir_tutup${sd}`, `${kotak(.46, .035, .26, s * .33, -1.665, 1.49, .012, [-32.6, 0, 0])} | cut(${kotak(.3, .4, .04, s * .33, -1.665, 1.5)})`, OL2);
    palka(K, s > 0 ? 'palkas' : 'palkad', s * .33, -1.27, 1.734, .24, .21, OL2, { gt: .062, gd: .022 });
    // spatbor depan membulat + spatbor panjang belakang dengan rak
    K.add(`spatbor_depan${sd}`, `${prismaX(pita(cr([[-2.2, .72], [-2.14, 1.0], [-1.88, 1.2], [-1.5, 1.24], [-1.12, 1.18], [-.86, .92], [-.8, .66]], 4), .03), s > 0 ? .8 : -1.27, s > 0 ? 1.27 : -.8)} | cut(_rongga_luar)`, OL);
    K.add(`spatbor_belakang${sd}`, `${prismaX(pita(cr([[.02, .68], [.1, 1.0], [.36, 1.16], [.8, 1.2], [1.9, 1.2], [2.3, 1.14], [2.5, .95], [2.54, .72]], 4), .03), s > 0 ? .8 : -1.27, s > 0 ? 1.27 : -.8)} | cut(_rongga_luar)`, OL);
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
  // menara terbuka: dinding tebal berongga, tonjolan depan; lantai keranjang rendah supaya awak berdiri di dalam
  const ZT = 1.56, YT = .05;
  const { cincin } = PANSER, KM = { bukam: KIRI() };
  K.kulit('dinding', loftZ([[ZT + .02, cincin(1)], [ZT + .1, cincin(1.03)], [ZT + .52, cincin(.93)]]), [loftZ([[ZT - .1, cincin(.92)], [ZT + .7, cincin(.86)]]), kotak(.42, .4, .3, 0, -.68, ZT + .3)], KM, OL, 'r_menara_');
  K.add('r_menara_cincin', `${bubut([[.66, -.03], [.72, -.03], [.72, .05], [.66, .05], [.66, -.03]], 36)} | move${P(0, YT, ZT)}`, OL2);
  K.kulit('bibir', loftZ([[ZT + .5, cincin(.95)], [ZT + .545, cincin(.945)]]), [prismaZ(cincin(.84), ZT, ZT + 1)], KM, OL2, 'r_menara_');
  K.add('r_menara_lantai', `${bubut([[0, 0], [.6, 0], [.6, .025], [0, .025]], 32)} | move${P(0, YT, .625)}`, HITAM);
  K.add('r_laras_mantel', `${prismaY(rrect(.32, .2, .06, .06, 3).map(([x, z]) => [x, z + ZT + .3]), YT - .84, YT - .62)} | bevel(sharp,0.03)`, OL2);
  laras(K, 'r_laras_tabung', [[.085, 0], [.08, .2], [.055, .24], [.04, 1.5], [.05, 1.51], [.05, 1.6]], 0, YT - .8, ZT + .3, OL, .022);
  K.add('r_laras_mg', bubutY([[0, 0], [.025, 0], [.018, .24], [0, .24]], -.19, YT - .82, ZT + .32, 10), SENJATA);
  K.add('r_menara_ransel', `${kotak(.5, .2, .28, 0, YT + .92, ZT + .3, .05)}`, KANVAS_TUA);
  pegangan(K, 'r_menara_pegangan', [.74, YT - .1, ZT + .3], [.72, YT + .4, ZT + .3], [.06, 0, 0]);
  pegangan(K, 'r_menara_pegangan', [-.74, YT - .1, ZT + .3], [-.72, YT + .4, ZT + .3], [-.06, 0, 0]);
  senapanMesin(K, 'r_menara_mg', 0, YT + .8, ZT + .86, { tiang: .36 });
  K.pindah('bukaa', /^(sopir|kisi_atas|kisi_bingkai|antena|terpal)/);
  K.pindah('bukam', /^r_menara_(ransel|mg_|pegangan_1)/);
  return K.baris;
};
ASET['panser-roda-dalam'] = () => {
  const K = new Rakit('panser-roda'), S = PANSER, LT = .6, KR = .655;
  pelapis(K, 'lapis', d => S.rongga(.045 + d), [...S.lubang, kotak(4, 4, 4, 0, 2.87, 1)], { bukaa: S.buka }, KREM);
  K.add('lantai', `${kotak(1.2, 2.3, .02, 0, -.42, LT - .012)} | ${DUA.map(([s]) => `cut(${kotak(.43, .43, .2, s * .35, -1.2, LT)})`).join(' | ')}`, ABU_ISI);   // dudukan tenggelam di lubang lantai
  K.ulang('lantai_alur', kotak(.13, .022, .008), deret(-1.5, -.7, 5).flatMap((y, i) => deret(-.45, .4, 4).map(x => [x + (i % 2) * .06, y, LT]).filter(([, yy]) => yy < -.6)), BESI);
  // terowongan gardan di tengah + persneling
  K.add('terowongan', `${prismaY([[-.17, 0], [.17, 0], [.13, .12], [-.13, .12]], -2.0, -.62)} | move(0,0,${f(LT - .02)})`, ABU_ISI);
  // sopir: kemudi bundar, pedal, tuas, panel; pembantu: radio + senapan
  K.taruh('sopir_kursi', [.35, -1.2, .61], 0, kursi({ h: .05, tb: .04, w: .42, sandar: .4, rz: -.02 }));
  K.taruh('pembantu_kursi', [-.35, -1.2, .61], 0, kursi({ h: .05, tb: .04, w: .42, sandar: .4, rz: -.02 }));
  K.taruh('kemudi', [.35, -1.72, 1.12], 0, kemudi(.17, -42, .42));
  K.taruh('pedal', [.35, -1.92, .66], 0, pedal(3, .12));
  K.taruh('tuas_a', [.05, -1.34, LT + .09], 0, tuas(.4));
  K.taruh('tuas_b', [-.05, -1.34, LT + .09], 0, tuas(.36, { warna: MERAH }));
  K.taruh('panel', [.35, -1.95, 1.12], 0, papanJarum(.46, .18, [[-.14, 0, .06, -40], [0, 0, .06, 25], [.14, 0, .06, 70]], { lampu: [[-.07, -.06], [.07, -.06]] }));
  K.add('panel_braket', `${pipa([[.2, -1.98, 1.12], [.2, -2.08, 1.1]], .014)} | add(${pipa([[.5, -1.98, 1.12], [.5, -2.08, 1.1]], .014)})`, BESI);
  K.taruh('peta', [-.35, -1.82, 1.02], 0, peta(.34, .24));
  K.add('peta_meja', `${kotak(.38, .27, .02, -.35, -1.82, 1.009, .005)} | add(${pipa([[-.35, -1.9, 1.0], [-.35, -2.2, .9]], .014)})`, BESI);
  // dinding kiri: radio + alat dengar; kanan: rak peluru meriam kecil + kaleng
  K.taruh('radio', [-.74, -.52, .985], -90, radio({ dua: false }));
  K.add('radio_rak', `${kotak(.26, .48, .02, -.74, -.52, .978)} | add(${prismaY([[-.8, .97], [-.62, .97], [-.76, .8]], -.72, -.69)}) | add(${prismaY([[-.8, .97], [-.62, .97], [-.76, .8]], -.35, -.32)})`, BESI);
  K.taruh('rak_kanan', [.77, -.42, 1.0], 90, rakTegak(8, 2, .028, .38));
  K.add('rak_kanan_siku', `${kotak(.16, .6, .02, .76, -.42, .99)} | add(${prismaY([[.82, .985], [.68, .985], [.78, .82]], -.68, -.65)}) | add(${prismaY([[.82, .985], [.68, .985], [.78, .82]], -.2, -.17)})`, BESI);
  K.taruh('senapan_a', [-.6, .68, LT], -90, senapan(), .78);
  K.taruh('senapan_b', [-.6, .56, LT], -90, senapan(), .78);
  K.add('senapan_rak', `${kotak(.05, .3, .03, -.7, .62, 1.12)} | add(${kotak(.06, .3, .04, -.66, .62, LT + .02)})`, KAYU);
  K.taruh('pemadam', [.62, .62, LT], 90, pemadam());
  K.taruh('peti', [.78, .3, 1.0], 0, petiPeluru(true), .85);
  K.add('peti_siku', `${kotak(.16, .3, .02, .76, .3, .99)} | add(${prismaY([[.82, .985], [.68, .985], [.78, .82]], .285, .315)})`, BESI);
  // dinding api + mesin sebaris + tangki
  K.taruh('api', [0, .84, .57], 0, dindingApi(1.2, .92, { poli: [[-.61, 0], [.61, 0], [.74, .38], [.89, .59], [.75, .92], [-.75, .92], [-.89, .59], [-.74, .38]] }));
  K.taruh('mesin', [0, 1.5, .72], 0, mesinBaris({ L: .85, w: .34, h: .68 }));
  K.add('mesin_dudukan', `${kotak(.7, .06, .1, 0, 1.2, .75)} | add(${kotak(.7, .06, .1, 0, 1.75, .75)})`, BESI);
  DUA.forEach(([s, sd]) => {
    K.add(`tangki${sd}`, kotak(.26, .75, .38, s * .6, 1.4, 1.1, .05), ABU_ISI);
    K.ulang(`tangki_pita${sd}`, kotak(.266, .035, .386, 0, 0, 0, .05), [[s * .6, 1.18, 1.1], [s * .6, 1.62, 1.1]], BESI);
  });
  K.add('radiator', `${kotak(.9, .1, .5, 0, 2.12, 1.0, .02)}`, HITAM);
  // menara
  K.taruh('r_menara_keranjang', [0, .05, KR], 0, keranjang(.61, 1.56 - KR));
  K.taruh('r_laras_meriam', [0, -.62, 1.86], 0, sungsang(.56, 1, { pelindung: .7, mg: false }));
  K.taruh('r_menara_kursi_penembak', [.32, .12, 1.12], 0, kursi({ h: 1.12 - KR, w: .34, d: .32, sandar: .24 }));
  K.taruh('r_menara_kursi_lipat', [-.36, .42, 1.12], 0, kursi({ h: 1.12 - KR, w: .3, d: .28, sandar: 0 }));
  K.taruh('r_menara_putar', [.4, -.42, 1.62], 0, rodaPutar(), .85);
  K.taruh('r_menara_peti', [-.28, -.36, KR], 60, petiPeluru());
  K.taruh('r_menara_dengar', [.6, .4, 1.98], 60, alatDengar(), .9);
  K.taruh('r_menara_botol', [.63, .1, 1.94], 90, botolAir(), .9);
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
BUKA['jip-40'] = [];
TITIK['jip-40'] = {
  duduk: [[.36, .79, -.12, 0, 'sopir'], [-.36, .79, -.12, 0, 'penumpang depan'], [0, .81, -1.1, 0, 'penumpang belakang']],
  berdiri: [],
  kamera: [[-.1, 1.62, -.95, .12, .98, .5], [-.75, 1.35, -.35, .3, .85, .35]],
};
ASET['jip-40'] = () => {
  const K = new Rakit('jip-40');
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
  K.taruh('panel', [0, -.236, .925], 0, papanJarum(.46, .13, [[-.17, 0, .042, -50], [-.06, 0, .042, 20], [.05, 0, .042, 65], [.16, .015, .03, -20]], { sakelar: [[.1, -.045], [.14, -.045], [.18, -.045]], lampu: [[-.115, -.045], [-.005, -.045]] }));
  K.taruh('pedal', [.36, -.235, .515], 0, pedal(3, .12));
  K.taruh('tuas_gigi', [0, -.14, .515], 0, tuas(.4));
  K.taruh('tuas_gandar', [.085, -.1, .515], 0, tuas(.27, { warna: MERAH, condong: .05 }));
  K.taruh('tuas_rem', [-.09, -.1, .515], 0, tuas(.3, { condong: .14, jempol: true }));
  // kaca depan (part r_kaca): bingkai pipa + 2 kaca + palang tengah + wiper; sedikit miring ke belakang
  const kaca = b => `${b} | rot(-9,0,0) | move(0,-0.42,1.03)`;
  K.add('r_kaca_bingkai', kaca(`${prismaY(rrect(.66, .32, .02, .09, 4).map(([x, z]) => [x, z + .33]), -.018, .018)} | cut(${kotak(.57, .2, .42, -.305, 0, .37, .02)}) | cut(${kotak(.57, .2, .42, .305, 0, .37, .02)})`), OL);
  K.add('r_kaca_bening', kaca(`${kotak(.576, .006, .426, -.305, 0, .37)} | add(${kotak(.576, .006, .426, .305, 0, .37)})`), BENING);
  // senapan di dudukan bawah kaca (laras ke kiri)
  K.taruh('r_kaca_senapan', [.56, -.355, 1.12], 90, tidur(senapan()), .92);
  K.ulang('r_kaca_senapan_klem', `${kotak(.05, .07, .02, 0, 0, 0)} | add(${kotak(.05, .014, .1, 0, .035, .035, 0, [-8, 0, 0])})`, [[.32, -.385, 1.075], [-.3, -.385, 1.075]], BESI);
  K.add('r_kaca_wiper', kaca(`${kotak(.012, .012, .26, -.2, -.026, .3, 0, [0, 24, 0])} | add(${kotak(.012, .012, .26, .4, -.026, .3, 0, [0, 24, 0])})`), HITAM);
  K.ulang('engsel_kaca', `${kotak(.05, .07, .07, 0, 0, 0, .01)}`, [[-.56, -.42, 1.03], [.56, -.42, 1.03]], BESI);
  // kabin: 2 jok depan, bangku belakang, setir, pelana kanvas atap terlipat
  DUA.forEach(([s, sd]) => K.taruh(`jok${sd}`, [s * .36, .12, .79], 0, kursi({ h: .27, tb: .08, w: .46, d: .44, sandar: .44, bahan: KANVAS_TUA })));
  K.add('bangku', `${kotak(.92, .4, .1, 0, 1.12, .76, .035)} | add(${kotak(.92, .08, .36, 0, 1.38, .96, .03, [-10, 0, 0])})`, KANVAS_TUA);
  K.ulang('bangku_jahitan', `${kotak(.012, .34, .012, 0, 1.12, .809)} | add(${kotak(.012, .012, .3, 0, 1.337, .965, 0, [-10, 0, 0])})`, deret(-.3, .3, 5).map(x => [x, 0, 0]), HITAM);
  K.add('bangku_kaki', kotak(.86, .34, .18, 0, 1.12, .62), HITAM);
  K.taruh('setir', [.36, -.21, 1.15], 0, kemudi(.2, -48, .52));   // rim bawah di atas paha sopir
  // perlengkapan: peta di dasbor, kotak alat di belakang jok, pemadam, kaleng peluru di atas rumah roda, botol air, selimut
  K.taruh('peta', [-.38, -.345, 1.008], 0, peta(.36, .19));
  K.taruh('kotak_alat', [-.36, .66, .515], 0, kotakAlat());
  K.taruh('pemadam', [.66, .47, .515], 90, pemadam());
  K.taruh('peti_peluru', [-.625, 1.02, .85], 0, petiPeluru(), .9);
  K.taruh('selimut', [.62, 1.02, .85], 90, selimutLipat(.34, .2));
  K.taruh('ransel', [.28, .74, .515], 180, ransel(), .8);
  K.taruh('botol', [-.27, -.19, .86], 0, botolAir(), .85);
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
BUKA['setengah-rantai'] = ['bukaa', 'bukab'];
TITIK['setengah-rantai'] = {
  duduk: [[.5, 1.23, .38, 0, 'sopir'], [-.5, 1.23, .38, 0, 'pembantu sopir'],
    ...DUA.flatMap(([s]) => [-.75, -1.55, -2.35].map((z, i) => [s * .74, 1.44, z, -s * Math.PI / 2, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`]))],
  berdiri: [[0, .945, -1.5, 0, 'penembak']],
  kamera: [[0, 2.15, -2.8, 0, 1.35, .4], [-.12, 1.95, -.05, .22, 1.4, 1.1]],
};
ASET['setengah-rantai'] = () => {
  const K = new Rakit('setengah-rantai');
  const OL = CAT('#77734f'), OL2 = CAT('#686444'), DALAM = CAT('#575a40');
  const YF = -2.02, R = .46, TX = .84;
  K.add('rangka', DUA.map(([s]) => kotak(.09, 5.7, .16, s * .42, .1, .72)).join(' | add(') + ')', HITAM);
  K.add('rangka_silang', [-2.7, -1.2, .4, 1.6, 2.8].map(y => kotak(.8, .09, .12, 0, y, .72)).join(' | add(') + ')'.repeat(4), HITAM);
  gandar(K, 'gandar', YF, R, 1.5, .15);
  K.add('mesin_bawah', `${kotak(.4, 1.0, .3, 0, -1.8, .72, .05)} | add(${silinder(.035, 1.6, 0, -.4, .6, 'y', 10)}) | add(${kotak(.36, .4, .28, 0, .45, .6, .05)}) | add(${silinder(.06, 1.5, 0, .55, .58, 'x', 12)})`, HITAM);
  // kap lapis baja bersegi + tutup radiator berbilah + kisi samping
  const kap = (y, a, z1, c) => [y, [[-a, .82], [a, .82], [a, z1 - c], [a - c * 1.1, z1], [-a + c * 1.1, z1], [-a, z1 - c]]];
  const kapD = (y, a, z1, c) => kap(y, a - .025, z1 - .025, c).map((q, i) => (i ? q.map(([x, z], j) => [x, j < 2 ? .7 : z]) : q));
  K.kulit('kap', `${loftY([kap(-2.72, .42, 1.42, .1), kap(-2.62, .47, 1.5, .12), kap(-1.0, .66, 1.62, .14)])} | bevel(sharp,0.01)`, [loftY([kapD(-2.695, .434, 1.445, .105), kapD(-2.62, .47, 1.5, .12), kapD(-.9, .672, 1.627, .14)])], { bukab: kotak(8, 8, 4, 0, 0, 2.98) }, OL);
  K.add('radiator', `${kotak(.86, .06, .56, 0, -2.74, 1.1, .015)}`, OL2);
  K.ulang('radiator_bilah', kotak(.74, .03, .085, 0, 0, 0, 0, [-32, 0, 0]), deret(.9, 1.3, 6).map(z => [0, -2.785, z]), OL);
  DUA.forEach(([s, sd]) => {
    K.ulang(`kap_kisi${sd}`, kotak(.03, .05, .3, 0, 0, 0, 0, [0, 0, s * 30]), deret(-2.3, -1.4, 8).map(y => [s * (.49 + (y + 2.62) * .117), y, 1.2]), HITAM);
    K.ulang(`kap_kunci${sd}`, kotak(.05, .06, .05), [-2.4, -1.3].map(y => [s * (.47 + (y + 2.62) * .117), y, 1.42]), BESI);
    // spatbor membulat menyambung ke papan injak
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-2.68, .72], [-2.62, .95], [-2.38, 1.1], [-2.02, 1.13], [-1.66, 1.05], [-1.38, .82], [-1.2, .66]], 4), .03), s > 0 ? .5 : -1.08, s > 0 ? 1.08 : -.5), OL);
    K.add(`spatbor_bibir${sd}`, pipa(lengkung([[-2.68, .72], [-2.62, .95], [-2.38, 1.1], [-2.02, 1.13], [-1.66, 1.05], [-1.38, .82], [-1.2, .66]], 2).map(([y, z]) => [s * 1.08, y, z - .01]), .018), OL2);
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
  K.add('kaca_bening', `${kotak(.9, .01, .32, -.48, -1.02, 1.83)} | add(${kotak(.9, .01, .32, .48, -1.02, 1.83)})`, BENING);
  K.add('pelat_kaca', `${kotak(1.98, .4, .025, 0, -1.22, 2.06, .006, [6, 0, 0])}`, OL2);
  K.ulang('pelat_kaca_celah', kotak(.34, .035, .03, 0, 0, 0, 0, [6, 0, 0]), [[-.48, -1.2, 2.062], [.48, -1.2, 2.062]], HITAM);
  K.add('pelat_kaca_sangga', DUA.map(([s]) => pipa([[s * .95, -1.04, 1.85], [s * .95, -1.36, 2.03]], .012)).join(' | add(') + ')', BESI);
  K.taruh('setir', [.5, -.71, 1.61], 0, kemudi(.21, -48, .5));
  DUA.forEach(([s, sd]) => K.taruh(`jok${sd}`, [s * .5, -.38, 1.23], 0, kursi({ h: .285, tb: .08, w: .5, d: .44, sandar: .46, bahan: KANVAS_TUA })));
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
  K.pindah('bukab', /^kap_/);
  K.pindah('bukaa', /^(pintu_(kabin|lipat|engsel|gagang)l|pipi_kacal|dinding(_bibir|_rusuk|_baut)?l|rakl|rak_tiangl|ransell|antena)/);
  K.pindah('bukaa', /^gulungan_samping/, ([x]) => x < 0);
  return K.baris;
};
ASET['setengah-rantai-dalam'] = () => {
  const K = new Rakit('setengah-rantai'), LT = .945;
  // kabin sopir
  K.taruh('panel', [.12, -.779, 1.565], 0, papanJarum(.62, .13, [[-.24, 0, .046, -50], [-.12, 0, .046, 15], [0, 0, .046, 60], [.12, 0, .046, -20]], { sakelar: [[.2, .02], [.24, .02], [.28, .02]], lampu: [[.2, -.025], [.24, -.025]] }));
  K.taruh('pedal', [.5, -.84, LT], 0, pedal(3, .13));
  K.taruh('tuas_gigi', [.06, -.62, LT], 0, tuas(.5));
  K.taruh('tuas_gandar', [.15, -.58, LT], 0, tuas(.38, { warna: MERAH }));
  K.taruh('tuas_rem', [-.06, -.58, LT], 0, tuas(.42, { jempol: true }));
  K.taruh('peta', [-.5, -.9, 1.631], 0, peta(.42, .2));
  K.taruh('pemadam', [.93, -.62, LT], 90, pemadam());
  K.ulang('lantai_alur', kotak(.14, .024, .008), deret(-.92, 2.8, 16).flatMap((y, i) => deret(-.3, .3, 3).map(x => [x + (i % 2) * .1, y, LT + .003])), BESI);
  K.ulang('kantong_pintu', `${kotak(.05, .5, .22, 0, 0, 0, .012)} | cut(${kotak(.03, .46, .22, 0, 0, .02)})`, [[.962, -.56, 1.12]], KANVAS_TUA);
  // radio di rak dinding kiri, senapan di rak belakang, ransel tergantung, peluru, kotak alat
  K.taruh('radio', [-.83, .06, 1.165], -90, radio({ dua: false }));
  K.add('radio_kaki', `${kotak(.28, .5, .02, -.83, .06, 1.155)} | add(${pipa([[-.71, -.17, 1.15], [-.71, -.17, LT]], .014)}) | add(${pipa([[-.71, .29, 1.15], [-.71, .29, LT]], .014)}) | add(${pipa([[-.95, -.17, 1.15], [-.95, -.17, LT]], .014)}) | add(${pipa([[-.95, .29, 1.15], [-.95, .29, LT]], .014)})`, BESI);
  K.taruh('radio_dengar', [-.7, .3, 1.36], -90, alatDengar(), .8);
  DUA.forEach(([s, sd]) => {
    [.5, .63, .76].forEach(x => K.taruh(`senapan${sd}`, [s * x, 2.86, LT], 0, senapan(), .86));
    K.add(`senapan_rak${sd}`, `${kotak(.42, .04, .035, s * .63, 2.93, 1.52, .006)} | add(${kotak(.42, .13, .03, s * .63, 2.88, LT + .014, .006)})`, KAYU);
    K.ulang(`senapan_klem${sd}`, `${pipa([[-.035, .08, 0], [-.035, .01, 0], [.035, .01, 0], [.035, .08, 0]], .007)}`, [.5, .63, .76].map(x => [s * x, 2.86, 1.52]), BESI);
    K.ulang(`bangku_kunci${sd}`, `${kotak(.02, .07, .05)}`, [.95, 1.55, 2.15].map(y => [s * .642, y, 1.27]), KROM);
    K.ulang(`bangku_garis${sd}`, `${kotak(.012, .02, .33)}`, [1.15, 1.95].map(y => [s * .648, y, 1.15]), BESI);
  });
  K.taruh('ransel_gantung', [.885, .02, 1.22], 90, ransel(), .92);
  K.add('ransel_kait', `${pipa([[.985, -.07, 1.62], [.9, -.07, 1.62], [.9, -.07, 1.56]], .009)} | add(${pipa([[.985, .11, 1.62], [.9, .11, 1.62], [.9, .11, 1.56]], .009)})`, BESI);
  K.taruh('kotak_alat', [.82, .02, LT], 90, kotakAlat());
  K.taruh('peti_a', [.36, .52, LT], 0, petiPeluru(true));
  K.taruh('peti_b', [.36, .9, LT], 0, petiPeluru());
  K.taruh('peti_c', [-.36, .56, LT], 0, petiPeluru());
  K.taruh('peti_d', [-.36, .94, LT], 0, petiPeluru());
  K.taruh('peti_e', [-.36, .75, LT + .21], 0, petiPeluru());
  K.taruh('ransel_lantai', [0, .18, LT], 180, ransel(false));
  [[-.95, 1.15, 1.8], [.95, 1.95, 1.8]].forEach(([x, y, z], i) => K.taruh(`botol${i}`, [x, y, z], 90, botolAir()));
  // ruang mesin
  K.taruh('mesin', [0, -1.75, .82], 0, mesinBaris({ L: 1.0, w: .34, h: .56 }));
  K.add('radiator_inti', kotak(.72, .09, .5, 0, -2.6, 1.14, .01), HITAM);
  K.ulang('radiator_sirip', kotak(.7, .1, .012), deret(.93, 1.35, 9).map(z => [0, -2.6, z]), BAJA_TUA);
  K.add('radiator_selang', `${pipa(lengkung([[.1, -2.56, 1.34], [.12, -2.4, 1.36], [.08, -2.2, 1.3]], 3), .03)} | add(${pipa(lengkung([[-.2, -2.56, .96], [-.22, -2.4, .92], [-.1, -2.22, .95]], 3), .03)})`, KARET);
  K.add('aki', `${kotak(.18, .28, .2, -.42, -1.3, 1.1, .012)} | add(${kotak(.22, .32, .03, -.42, -1.3, .99)}) | add(${pipa([[-.42, -1.22, 1.2], [-.42, -1.22, 1.23]], .02)}) | add(${pipa([[-.42, -1.38, 1.2], [-.42, -1.38, 1.23]], .02)})`, HITAM);
  K.add('aki_dudukan', kotak(.26, .36, .03, -.48, -1.3, .965), BESI);
  K.add('mesin_dudukan', `${kotak(.86, .07, .09, 0, -2.1, .85)} | add(${kotak(.86, .07, .09, 0, -1.4, .85)})`, BESI);
  return K.baris;
};

/* ---------- 9. TRUK MILITER KANVAS 6×6 2,5 TON ----------
   P 6,75 × L 2,24 × T 2,94 m (atap kabin 2,6). Roda Ø 0,92 m; belakang tandem roda kembar. Kap membulat, kabin tertutup membulat, bak berdinding bilah kayu,
   terpal melengkung kendur di antara busur. Part: r_fl/r_fr, r_rl/r_rr, r_rl2/r_rr2 (tiap id = roda kembar) ·
   r_bak (papan belakang; engsel bawah; buka = rotation.x − sampai −1,6 → menggantung ke luar). */
PERANG_POROS['truk-militer-kanvas'] = { bak: [0, 1.2, -3.32], pintul: [-1.0, 1.5, 1.215], pintur: [1.0, 1.5, 1.215] };
BUKA['truk-militer-kanvas'] = ['bukaa', 'bukab', 'bukac', 'pintul'];
TITIK['truk-militer-kanvas'] = {
  duduk: [[.45, 1.41, .745, 0, 'sopir'], [-.45, 1.41, .745, 0, 'pembantu sopir'],
    ...DUA.flatMap(([s]) => [-.65, -1.41, -2.17, -2.93].map((z, i) => [s * .74, 1.65, z, -s * Math.PI / 2, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`]))],
  berdiri: [],
  kamera: [[0, 2.3, .6, .13, 1.5, 1.4], [0, 2.4, -3.2, 0, 1.75, .3]],
};
ASET['truk-militer-kanvas'] = () => {
  const K = new Rakit('truk-militer-kanvas');
  const OL = CAT('#6c7250'), OL2 = CAT('#5d6344');
  const R = .46, YF = -2.32, YR = [1.38, 2.5];
  sasisTruk(K, OL, OL2, { R, YF, YR });
  // kap membulat menyempit ke depan + garis engsel + kisi samping
  const kap = (y, a, z1) => [y, cr([[-a, .92], [a, .92], [a * 1.02, z1 - .34], [a * .9, z1 - .1], [a * .5, z1], [0, z1 + .02], [-a * .5, z1], [-a * .9, z1 - .1], [-a * 1.02, z1 - .34]], 2, true)];
  const kapD = (y, a, z1) => { const q = kap(y, a - .025, z1 - .025); return [y, q[1].map(([x, z]) => [x, z < .96 ? .8 : z])]; };
  K.kulit('kap', loftY([kap(-3.0, .4, 1.56), kap(-2.5, .44, 1.6), kap(-1.42, .6, 1.68)]), [loftY([kapD(-2.975, .402, 1.562), kapD(-2.5, .44, 1.6), kapD(-1.38, .606, 1.683)])], { bukac: kotak(8, 8, 4, 0, 0, 2.98) }, OL);
  K.add('kap_engsel', pipa([[0, -2.98, 1.578], [0, -2.5, 1.62], [0, -1.44, 1.7]], .012), OL2);
  DUA.forEach(([s, sd]) => {
    K.ulang(`kap_kisi${sd}`, kotak(.03, .045, .3, 0, 0, 0, 0, [0, 0, s * 28]), deret(-2.62, -1.75, 9).map(y => [s * (.455 + (y + 2.5) * .145), y, 1.24]), HITAM);
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-3.02, .78], [-2.94, 1.02], [-2.66, 1.17], [-2.3, 1.19], [-1.96, 1.1], [-1.72, .9], [-1.56, .74]], 4), .03), s > 0 ? .44 : -1.08, s > 0 ? 1.08 : -.44), OL);
    K.add(`spatbor_bibir${sd}`, pipa(lengkung([[-3.02, .78], [-2.94, 1.02], [-2.66, 1.17], [-2.3, 1.19], [-1.96, 1.1], [-1.72, .9], [-1.56, .74]], 2).map(([y, z]) => [s * 1.08, y, z - .012]), .018), OL2);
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
    // bangku lipat: bilah kayu di rangka U berengsel ke dinding, permukaan 1,65 m (42 cm di atas lantai papan)
    K.ulang(`bangku_bilah${sd}`, kotak(.075, PB - .35, .026, 0, 0, 0, .006), [.63, .72, .81, .9].map(x => [s * x, YM, 1.637]), KAYU);
    K.ulang(`bangku_rangka${sd}`, `${pipa([[s * .6, 0, 1.613], [s * 1.04, 0, 1.613]], .014)} | add(${pipa([[s * .64, 0, 1.613], [s * .64, 0, 1.24]], .014)}) | add(${pipa([[s * .64, 0, 1.36], [s * 1.0, 0, 1.6]], .01)})`, deret(Y0 + .3, Y1 - .3, 5).map(y => [0, y, 0]), BESI);
    K.add(`lampu_belakang${sd}`, `${silinder(.05, .05, s * .62, 3.33, 1.02, 'y', 12)}`, LAMPU_MERAH);
    K.add(`lampu_belakang_kaki${sd}`, kotak(.05, .06, .16, s * .62, 3.28, 1.08), HITAM);
    K.ulang(`lidah_lumpur${sd}`, kotak(.46, .015, .42), [[s * .86, 3.06, .9]], KARET);
  });
  K.add('bak_depan', kotak(2.2, .05, .86, 0, Y0, ZB + .46), OL);
  K.add('r_bak_papan', `${kotak(2.12, .05, .4, 0, Y1 + .01, ZB + .21, .01)}`, OL);
  K.ulang('r_bak_rusuk', kotak(.07, .03, .38), deret(-.9, .9, 5).map(x => [x, Y1 + .045, ZB + .21]), OL2);
  // rantai papan belakang: menggantung dari sudut papan (ikut part), ujungnya berkait; mata kait di tiang bak
  K.ulang('r_bak_rantai', 'torus(0.024,0.008,segs=10,rings=5) | scale(1,1.5,1) | rot(90,0,0)', DUA.flatMap(([s]) => deret(0, 1, 7).map(u => [s * .99, Y1 + .05, ZB + .36 - u * .3])), BESI, DUA.flatMap(() => deret(0, 6, 7).map(i => [0, 0, i % 2 ? 90 : 0])));
  K.ulang('r_bak_mata', `${kotak(.05, .03, .05)} | add(${pipa([[0, .01, 0], [0, .035, 0]], .012)})`, DUA.map(([s]) => [s * .99, Y1 + .03, ZB + .385]), BESI);
  K.ulang('bak_kait', pipa([[0, -.02, 0], [0, .03, 0], [0, .05, .03], [0, .03, .06]], .009), DUA.map(([s]) => [s * 1.09, Y1 - .06, ZB + .72]), BESI);
  // terpal: penampang busur tapal kuda, mengempis di antara busur; dalamnya berongga
  const busur = (k, turun) => [[-1.12 * k, ZB + .55]].concat(cr([[-1.12 * k, ZB + 1.1], [-1.09 * k, ZB + 1.4], [-.9 * k, ZB + 1.62 - turun], [-.5 * k, ZB + 1.73 - turun], [0, ZB + 1.76 - turun], [.5 * k, ZB + 1.73 - turun], [.9 * k, ZB + 1.62 - turun], [1.09 * k, ZB + 1.4], [1.12 * k, ZB + 1.1]], 2), [[1.12 * k, ZB + .55]]);
  const yb = deret(Y0 - .03, Y1 + .03, 6), aras = [];
  yb.forEach((y, i) => {
    aras.push([y, busur(1, 0)]);
    if (i < yb.length - 1) [.18, .5, .82].forEach((u, j) => aras.push([y + (yb[i + 1] - y) * u, busur(j === 1 ? .972 : .982, j === 1 ? .05 : .032)]));
  });
  K.add('terpal', `${loftY(aras)} | cut(${loftY([[Y0 + .06, busur(.95, .075).map(([x, z]) => [x, z < ZB + .6 ? ZB : z])], [Y1 + .5, busur(.95, .075).map(([x, z]) => [x, z < ZB + .6 ? ZB : z])]])})`, KANVAS);
  yb.forEach((y, i) => { if (i && i < yb.length - 1) K.add('terpal_busur', pipa(busur(1.004, -.004).map(([x, z]) => [x, y, z]), .02), KANVAS_TUA); });
  K.ulang('terpal_tali', pipa([[0, 0, 0], [.0, .05, -.24]], .009), DUA.flatMap(([s]) => yb.slice(0, 5).flatMap(y => [[s * 1.125, y + .25, ZB + .58], [s * 1.125, y + .5, ZB + .58]])), TALI);
  // tirai belakang tergulung setengah + ikatan
  gulungan(K, 'tirai', 0, Y1 + .06, ZB + 1.42, 1.8, .075, KANVAS_TUA);
  K.ulang('tirai_tepi', kotak(.2, .03, .84), [[-.98, Y1 + .03, ZB + .97], [.98, Y1 + .03, ZB + .97]], KANVAS_TUA);
  // samping: tangki, peti alat, ban serep, jeriken
  K.add('tangki', `${prismaY(rrect(.17, .19, .06, .06, 4).map(([x, z]) => [x + .86, z + .8]), -.25, .62)}`, OL);
  K.ulang('tangki_sabuk', kotak(.37, .04, .41, 0, 0, 0, .02), [[.86, -.05, .8], [.86, .42, .8]], HITAM);
  K.add('peti', `${kotak(.36, .7, .34, -.86, .2, .82, .02)} | add(${kotak(.38, .72, .03, -.86, .2, 1.0)})`, OL2);
  K.ulang('peti_kunci', kotak(.03, .05, .08), [[-1.055, 0, .95], [-1.055, .4, .95]], BESI);
  jeriken(K, 'jeriken', .93, -.8, .98, OL2);
  alatSamping(K, 'alat', -1, -1.13, 1.2, 1.36);
  K.pindah('bukaa', /^(terpal|tirai)/);
  K.pindah('bukac', /^kap_/);
  return K.baris;
};
ASET['truk-militer-kanvas-dalam'] = () => {
  const K = new Rakit('truk-militer-kanvas'), LT = .98, ZB = 1.18, LB = 1.2375, Y0 = -.45, Y1 = 3.3;
  // kabin
  K.add('karpet', `${kotak(1.66, .74, .012, 0, -.96, LT + .005)}`, KARET);
  K.ulang('karpet_alur', kotak(1.5, .018, .008), deret(-1.28, -1.1, 4).map(y => [0, y, LT + .013]), HITAM);
  K.taruh('panel', [.45, -1.199, 1.6], 0, papanJarum(.56, .15, [[-.2, 0, .05, -50], [-.07, .01, .058, 15], [.07, .01, .058, 60], [.2, 0, .05, -20]], { sakelar: [[-.02, -.055], [.02, -.055]], lampu: [[-.135, -.05], [.135, -.05]] }));
  K.add('laci', `${kotak(.46, .02, .13, -.42, -1.196, 1.6, .006)} | add(${kotak(.08, .03, .02, -.42, -1.185, 1.63, .004)})`, HITAM);
  K.taruh('pedal', [.45, -1.25, LT + .01], 0, pedal(3, .13));
  K.taruh('tuas_gigi', [.04, -1.16, LT + .01], 0, tuas(.44));
  K.taruh('tuas_gandar', [.12, -1.12, LT + .01], 0, tuas(.32, { warna: MERAH }));
  K.taruh('tuas_rem', [-.05, -1.12, LT + .01], 0, tuas(.36, { jempol: true }));
  K.taruh('peta', [-.42, -1.275, 1.7], 0, peta(.4, .15));
  K.taruh('r_bukab_lampu', [0, -.82, 2.532], 0, lampuKabin(), .8);
  K.taruh('pemadam', [-.86, -1.2, LT + .01], -90, pemadam());
  K.taruh('termos', [0, -.72, LT + .01], 0, L => {
    L.add('badan', `${bubut([[0, 0], [.045, 0], [.045, .2], [.03, .23], [.03, .28], [0, .28]], 14)}`, CAT('#5a6048'));
    L.add('cangkir', bubut([[0, .24], [.036, .24], [.038, .3], [0, .3]], 14), KROM);
  });
  DUA.forEach(([s, sd]) => {
    const id = `r_pintu${sd}`, x = s * .93;
    K.add(`${id}_panel`, `${kotak(.016, .46, .52, x, -.92, 1.3, .006)}`, KULIT);
    K.add(`${id}_kantong`, `${kotak(.04, .36, .17, x - s * .024, -.9, 1.15, .01)} | cut(${kotak(.022, .33, .17, x - s * .024, -.9, 1.17)})`, KANVAS_TUA);
    K.add(`${id}_engkol`, `${silinder(.022, .02, x - s * .016, -.86, 1.47, 'x', 10)} | add(${pipa([[x - s * .025, -.86, 1.47], [x - s * .03, -.78, 1.44]], .008)}) | add(${bola(.016, .014, .016, x - s * .045, -.78, 1.44, 8)})`, KROM);
    K.add(`${id}_tuas`, `${kotak(.02, .1, .02, x - s * .02, -.74, 1.54, .004)}`, KROM);
    K.add(`r_bukab_penahan_silau${sd}`, `${kotak(.4, .012, .11, s * .42, -1.07, 2.4, .005, [-46, 0, 0])}`, KULIT);
  });
  // ruang mesin
  K.taruh('mesin', [0, -2.08, .92], 0, mesinBaris({ L: .95, w: .34, h: .54 }));
  K.add('radiator_inti', kotak(.62, .08, .5, 0, -2.9, 1.2, .01), HITAM);
  K.ulang('radiator_sirip', kotak(.6, .09, .012), deret(.98, 1.42, 9).map(z => [0, -2.9, z]), BAJA_TUA);
  K.add('radiator_selang', `${pipa(lengkung([[.1, -2.87, 1.42], [.12, -2.72, 1.42], [.08, -2.54, 1.36]], 3), .03)} | add(${pipa(lengkung([[-.2, -2.87, 1.0], [-.2, -2.7, .98], [-.1, -2.52, 1.02]], 3), .03)})`, KARET);
  K.add('aki', `${kotak(.16, .26, .19, -.4, -1.7, 1.12, .012)} | add(${pipa([[-.4, -1.62, 1.21], [-.4, -1.62, 1.24]], .018)}) | add(${pipa([[-.4, -1.78, 1.21], [-.4, -1.78, 1.24]], .018)})`, HITAM);
  K.add('aki_dudukan', kotak(.24, .34, .03, -.44, -1.7, 1.012), BESI);
  // bak: busur rangka terpal, senapan di dinding depan, peti kayu, ransel, kaleng peluru di bawah bangku, lampu gantung, tali
  const busur = (k, turun) => [[-1.12 * k, ZB + .55]].concat(cr([[-1.12 * k, ZB + 1.1], [-1.09 * k, ZB + 1.4], [-.9 * k, ZB + 1.62 - turun], [-.5 * k, ZB + 1.73 - turun], [0, ZB + 1.76 - turun], [.5 * k, ZB + 1.73 - turun], [.9 * k, ZB + 1.62 - turun], [1.09 * k, ZB + 1.4], [1.12 * k, ZB + 1.1]], 2), [[1.12 * k, ZB + .55]]);
  K.ulang('busur', pipa(busur(.918, .105).map(([x, z]) => [x, 0, z]), .016), deret(Y0 - .03, Y1 + .03, 6).map((y, i) => [0, i ? (i === 5 ? 3.26 : y) : -.36, 0]), KAYU);
  K.add('busur_palang', [-.5, 0, .5].map(x => silinder(.012, 3.62, x * .918, 1.45, ZB + (x ? 1.605 : 1.635), 'y', 8)).join(' | add(') + '))', KAYU);
  [-.42, -.28, -.14, .14, .28, .42].forEach(x => K.taruh('senapan', [x, -.33, LB], 180, senapan(), .84));
  K.add('senapan_rak', `${kotak(1.04, .04, .035, 0, -.4, 1.82, .006)} | add(${kotak(1.04, .15, .03, 0, -.35, LB + .014, .006)})`, KAYU);
  K.ulang('senapan_klem', pipa([[-.035, -.08, 0], [-.035, -.01, 0], [.035, -.01, 0], [.035, -.08, 0]], .007), [-.42, -.28, -.14, .14, .28, .42].map(x => [x, -.33, 1.82]), BESI);
  const petiKayu = (w, d, h) => L => {
    L.add('badan', kotak(w, d, h, 0, 0, h / 2, .006), KAYU);
    L.ulang('lis', kotak(.05, d + .024, h + .012, 0, 0, 0, .004), [[-w * .36, 0, h / 2], [w * .36, 0, h / 2]], KAYU);
    L.add('garis', `${kotak(w + .006, d + .006, .008, 0, 0, h * .33)} | add(${kotak(w + .006, d + .006, .008, 0, 0, h * .8)})`, HITAM);
    L.ulang('tali', pipa([[0, -.09, 0], [0, -.05, -.05], [0, .05, -.05], [0, .09, 0]], .011), [[-w / 2 - .012, 0, h * .66], [w / 2 + .012, 0, h * .66]], TALI);
  };
  K.taruh('peti_kayu_a', [0, .02, LB], 0, petiKayu(.62, .36, .3));
  K.taruh('peti_kayu_b', [-.03, .03, LB + .31], 6, petiKayu(.52, .32, .24));
  K.taruh('ransel_a', [-.5, .1, LB], 176, ransel());
  K.taruh('ransel_b', [.5, .1, LB], 187, ransel(), .95);
  K.taruh('ransel_c', [.02, 1.0, LB], 95, ransel(), .95);
  DUA.forEach(([s, sd]) => {
    [.95, 1.75, 2.55].forEach((y, i) => K.taruh(`kaleng${sd}`, [s * .84, y, LB], 0, petiPeluru(s > 0 && i === 1)));
    K.taruh(`selimut${sd}`, [s * .84, .32, LB], 0, selimutLipat(.3, .34));
    K.ulang(`pegangan_tali${sd}`, pipa(lengkung([[0, -.09, 0], [0, -.05, -.16], [0, .05, -.16], [0, .09, 0]], 2), .009), [1.03, 1.79].map(y => [s * .46, y + .38, ZB + 1.605]), TALI);
  });
  K.taruh('lentera', [0, 2.17, ZB + 1.63], 0, L => {
    L.add('gantungan', pipa([[0, 0, 0], [0, 0, -.08], [-.05, 0, -.12], [-.05, 0, -.24]], .006) + ` | add(${pipa([[0, 0, -.08], [.05, 0, -.12], [.05, 0, -.24]], .006)})`, BESI);
    L.add('badan', `${bubut([[0, -.3], [.06, -.3], [.06, -.26], [.045, -.24], [0, -.24]], 14)} | add(${bubut([[0, -.13], [.05, -.13], [.03, -.1], [0, -.1]], 14)})`, CAT('#5a6048'));
    L.add('kaca', bubut([[0, -.24], [.034, -.24], [.045, -.19], [.034, -.13], [0, -.13]], 14), LAMPU);
  });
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
  // truk utuh: atap 2,6 m & kaca depan lebih tegak supaya awak duduk 43 cm di atas lantai; bangkai: atap 2,36 m
  const sisi = cr(hangus ? [[-1.46, .92], [-1.46, 1.66], [-1.3, 1.72], [-1.12, 2.2], [-1.0, 2.3], [-.6, 2.35], [-.56, 2.3], [-.5, 1.7], [-.5, .92]] : [[-1.46, .92], [-1.46, 1.66], [-1.32, 1.72], [-1.2, 2.4], [-1.08, 2.54], [-.58, 2.59], [-.51, 2.52], [-.5, 1.7], [-.5, .92]], 1);
  const [t1, t2, t3, t4] = hangus ? [2.08, 2.25, 2.33, 2.36] : [2.3, 2.48, 2.57, 2.6];
  const potong = cr([[0, .92], [.98, .92], [1.0, 1.3], [1.0, 1.7], [.94, t1], [.84, t2], [.6, t3], [0, t4], [-.6, t3], [-.84, t2], [-.94, t1], [-1.0, 1.7], [-1.0, 1.3], [-.98, .92]], 2, true);
  K.temp('kabin', `${prismaX(sisi, -1.1, 1.1)} | intersect(${prismaY(potong, -2, 0)})`);
  K.temp('rongga', `${prismaX(hangus ? [[-1.38, .98], [-1.38, 1.62], [-1.22, 1.72], [-1.05, 2.2], [-.62, 2.26], [-.56, 1.7], [-.56, .98]] : [[-1.4, .98], [-1.4, 1.62], [-1.27, 1.72], [-1.15, 2.38], [-1.05, 2.49], [-.62, 2.56], [-.55, 2.48], [-.54, 1.7], [-.54, .98]], -.96, .96)} | intersect(${prismaY(potong.map(([x, z]) => [x * .945, .98 + (z - .92) * .93]), -2.2, .2)})`);
  const zk = hangus ? 2.17 : 2.36;
  const kacaDepan = s => prismaY(s > 0 ? [[.05, 1.76], [.84, 1.76], [.78, zk], [.05, zk + .02]] : [[-.84, 1.76], [-.05, 1.76], [-.05, zk + .02], [-.78, zk]], -1.6, -1.0);
  const kacaPintu = hangus ? [[-1.16, 1.72], [-1.02, 2.14], [-.72, 2.17], [-.68, 1.72]] : [[-1.17, 1.72], [-1.075, 2.32], [-.69, 2.34], [-.67, 1.72]];
  K.temp('jendela', `${prismaX(kacaPintu, -1.4, 1.4)} | add(${kacaDepan(1)}) | add(${kacaDepan(-1)}) | add(${prismaY(rrect(.42, .15, .05, .05, 3).map(([x, z]) => [x, z + (hangus ? 1.98 : 2.16)]), -.7, 0)})`);
  if (hangus) {
    // pintu copot/menganga: lubang pintu tembus di dua sisi
    const lubang = [[-1.2, 1.0], [-1.2, 1.7], [-1.06, 2.15], [-.64, 2.17], [-.64, 1.0]];
    K.temp('lubang_pintu', `${prismaX(lubang, -1.3, -.72)} | add(${prismaX(lubang, .72, 1.3)})`);
    K.add('kabin', '_kabin | cut(_rongga) | cut(_jendela) | cut(_lubang_pintu)', OL);
  } else {
    // pintu = part berengsel depan; atap + kaca depan + dinding belakang atas = r_bukab
    const daun = [[-1.22, .985], [-1.22, 1.7], [-1.115, 2.37], [-.62, 2.4], [-.62, .985]];
    K.temp('daun_l', prismaX(daun, -1.3, -.7));
    K.temp('daun_r', prismaX(daun, .7, 1.3));
    const W = { pintul: '_daun_l', pintur: '_daun_r', bukab: `${kotak(4, 4, 2, 0, -1, 2.69)} | cut(_daun_l) | cut(_daun_r)` };
    K.kulit('kabin', '_kabin', ['_rongga', '_jendela'], W, OL);
    Object.entries(W).forEach(([id, w]) => K.add(`r_${id}_kaca`, `_kabin | intersect(_jendela) | cut(_rongga) | intersect(${w})`, BENING));
  }
  // garis pintu, engsel, gagang, spion, talang, jok, setir
  DUA.forEach(([s, sd]) => {
    if (hangus) return;
    K.add(`pintu_garis${sd}`, `${kotak(.012, .014, .74, s * 1.003, -1.22, 1.32)} | add(${kotak(.012, .014, .74, s * 1.003, -.62, 1.32)}) | add(${kotak(.012, .6, .014, s * .99, -.92, .97)})`, HITAM);
    K.ulang(`pintu_engsel${sd}`, silinder(.02, .09, 0, 0, 0, 'z', 8), [[s * 1.01, -1.24, 1.15], [s * 1.01, -1.24, 1.55]], OL2);
    K.add(`pintu_gagang${sd}`, kotak(.03, .13, .03, s * 1.02, -.72, 1.5), BESI);
    K.add(`spion${sd}`, `${pipa([[s * .98, -1.28, 1.68], [s * 1.2, -1.36, 1.74], [s * 1.2, -1.36, 2.05]], .012)} | add(${kotak(.15, .025, .24, s * 1.2, -1.375, 2.03, .01)})`, HITAM);
    K.add(`wiper${sd}`, kotak(.014, .014, .34, s * .42, -1.3, 1.93, 0, [-10, s * 35, 0]), HITAM);
  });
  if (hangus) return;
  K.pindah('bukab', /^(spion|wiper)/);
  K.pindah('pintul', /^pintu_gagangl/);
  K.pindah('pintur', /^pintu_gagangr/);
  K.add('dasbor', kotak(1.7, .16, .19, 0, -1.28, 1.6, .03), OL2);
  // jok di atas kotak alat, sandaran menempel dinding belakang (dudukan 43 cm di atas lantai)
  DUA.forEach(([s, sd]) => {
    K.taruh(`jok${sd}`, [s * .45, -.755, 1.41], 0, kursi({ h: .43, tb: .1, w: .54, d: .34, sandar: 0, kaki: 'kotak' }));
    K.add(`jok_sandaran${sd}`, `${prismaY(rrect(.26, .25, .07, .07, 3).map(([x, z]) => [x + s * .45, z + 1.71]), -.602, -.538)} | bevel(sharp,0.018)`, KULIT);
    K.ulang(`jok_jahitan${sd}`, kotak(.012, .01, .4), [-.13, 0, .13].map(x => [s * .45 + x, -.602, 1.71]), HITAM);
    K.add(`jok_gesper${sd}`, `${kotak(.07, .014, .05, s * .45, -.9, 1.18, .004)} | add(${kotak(.3, .012, .16, s * .45, -.895, 1.17, .004)})`, OL2);
  });
  K.taruh('setir', [.45, -1.09, 1.75], 0, kemudi(.19, -50, .5));
}

/* ---------- 10. AMBULANS LAPANGAN 1940-an ----------
   P 4,95 × L 1,96 × T 2,88 m (atap kabin 2,44), jarak sumbu 3,05 m, roda Ø 0,9 m. Badan rawat beratap tinggi: orang berdiri tegak di lorong
   (bersih 1,97 m); atap kabin naik melengkung ke badan. TANPA lambang apa pun: fungsinya kebaca dari tandu di dalam dan di atap. Part: roda r_fl/r_fr/r_rl/r_rr ·
   r_pintul / r_pintur = pintu belakang ganda (engsel sisi luar; buka l: rotation.y + sampai +1,9; r: − sampai −1,9). */
PERANG_POROS['ambulans-lapangan'] = { pintul: [-.86, 1.5, -2.36], pintur: [.86, 1.5, -2.36] };
BUKA['ambulans-lapangan'] = ['bukaa', 'bukab'];
TITIK['ambulans-lapangan'] = {
  duduk: [[.45, 1.225, .19, 0, 'sopir'], [-.45, 1.225, .19, 0, 'pembantu sopir'], [-.62, 1.225, -1.24, Math.PI / 2, 'perawat'], [-.62, 1.225, -1.86, Math.PI / 2, 'perawat 2']],
  berdiri: [[-.27, .805, -.6, Math.PI / 2, 'petugas medis di samping tandu']],
  rebah: [[.55, 1.205, -1.24, Math.PI, 'pasien bawah (kepala ke depan)'], [.55, 1.965, -1.24, Math.PI, 'pasien atas (kepala ke depan)']],
  kamera: [[-.1, 2.3, -2.24, .1, 1.6, -.3], [0, 2.12, -.08, .16, 1.42, .75]],
};
const AMBULANS = {
  LT: .805,                                                                      // permukaan lantai
  // tinggi atap luar di sepanjang y: kabin 2,44 → badan rawat 2,88, naik mulus di atas sekat
  atap: y => { const t = Math.min(1, Math.max(0, (y + .08) / .5)); return 2.44 + .44 * t * t * (3 - 2 * t); },
  aras: [-1.6, -.08, 0, .08, .17, .26, .34, .42, 3],
  luar: h => cr([[0, .7], [.9, .7], [.97, .85], [.98, 1.4], [.95, h - .42], [.86, h - .16], [.62, h - .04], [0, h], [-.62, h - .04], [-.86, h - .16], [-.95, h - .42], [-.98, 1.4], [-.97, .85], [-.9, .7]], 2, true),
  dalam: h => [[.93, .78], [.945, 1.4], [.91, h - .44], [.82, h - .2], [.6, h - .08], [-.6, h - .08], [-.82, h - .2], [-.91, h - .44], [-.945, 1.4], [-.93, .78]],
  // dua jendela rawat per sisi
  jendela: t => gabung([.76, 1.72].map(y => prismaX(rrect(.2 + t, .17 + t, .05, .05, 3).map(([a, z]) => [a + y, z + 2.03]), -1.4, 1.4))),
  pintu: (d, y) => kotak(1.71, d, 1.82, 0, y, 1.71),
  // ruang dalam yang menyusut d dari dinding: siluet samping ∩ penampang yang mengikuti atap
  ruang: d => `${prismaX(susut([[-.86, .78], [-.86, 1.44], [-.605, 2.16], [-.47, 2.28], [-.22, 2.36], [0, 2.95], [2.05, 2.95], [2.24, 2.74], [2.33, 2.56], [2.33, .78]], d), -1, 1)} | intersect(${loftY(AMBULANS.aras.map(y => [y, susut(AMBULANS.dalam(AMBULANS.atap(y)), d)]))})`,
  buka: `${kotak(4, 6, 1, 0, .5, 2.7)} | add(${prismaX([[-.8, .81], [-.8, 1.46], [-.53, 2.25], [2.35, 2.25], [2.35, .81]], -2, -.7)})`,
  arch: silinder(.56, 3, 0, 1.45, .47, 'x', 32),
};
ASET['ambulans-lapangan'] = () => {
  const K = new Rakit('ambulans-lapangan');
  const AB = CAT('#868b6c', .65), AB2 = CAT('#74795c', .65);
  const R = .45, YF = -1.55, YR = 1.45, TX = .79;
  K.add('rangka', DUA.map(([s]) => kotak(.08, 4.5, .15, s * .4, .1, .66)).join(' | add(') + ')', HITAM);
  K.ulang('rangka_silang', kotak(.8, .08, .1), [-2.0, -.8, .5, 2.2].map(y => [0, y, .66]), HITAM);
  gandar(K, 'gandar_depan', YF, R, 1.5, .15);
  gandar(K, 'gandar_belakang', YR, R, 1.5, .17);
  K.add('poros', `${silinder(.035, 2.6, 0, .1, .5, 'y', 10)} | add(${kotak(.38, .9, .3, 0, -1.3, .66, .05)})`, HITAM);
  K.add('knalpot', `${bubut([[0, -.35], [.07, -.35], [.085, -.3], [.085, .3], [.07, .35], [0, .35]], 14)} | rot(90,0,0) | move(-0.55,0.3,0.55) | add(${pipa([[-.55, .65, .55], [-.55, 2.2, .55], [-.6, 2.45, .5]], .028)})`, BAJA_TUA);
  // badan: siluet samping ∩ penampang ∩ denah
  const sisi = cr([[-.98, .78], [-.98, 1.42], [-.9, 1.5], [-.66, 2.16], [-.52, 2.34], [-.26, 2.42], [-.04, 2.6], [.2, 2.95], [2.0, 2.95], [2.28, 2.8], [2.38, 2.62], [2.4, 1.4], [2.4, .72], [-.6, .72]], 2, true);
  K.temp('badan', `${prismaX(sisi, -1.1, 1.1)} | intersect(${loftY(AMBULANS.aras.map(y => [y, AMBULANS.luar(AMBULANS.atap(y))]))}) | intersect(${prismaZ(rrect(.98, 2.4, .1, .14, 4), 0, 3)})`);
  K.temp('ruang', `${AMBULANS.ruang(0)} | add(${AMBULANS.pintu(.8, 2.6)})`);
  const kd = s => prismaY(s > 0 ? [[.04, 1.52], [.82, 1.52], [.75, 2.12], [.04, 2.16]] : [[-.82, 1.52], [-.04, 1.52], [-.04, 2.16], [-.75, 2.12]], -1.4, -.4);
  K.temp('jendela', `${kd(1)} | add(${kd(-1)}) | add(${prismaX([[-.76, 1.5], [-.54, 2.12], [.06, 2.12], [.06, 1.5]], -1.4, 1.4)}) | add(${AMBULANS.jendela(0)})`);
  K.kulit('badan', '_badan', ['_ruang', '_jendela', AMBULANS.arch], { bukaa: AMBULANS.buka }, AB);
  K.add('r_bukaa_kaca', `_badan | intersect(_jendela) | cut(_ruang) | intersect(${AMBULANS.buka})`, BENING);
  K.add('kaca', `_badan | intersect(_jendela) | cut(_ruang) | cut(${AMBULANS.buka})`, BENING);
  // rusuk bodi, lis, talang, garis pintu kabin
  DUA.forEach(([s, sd]) => {
    K.ulang(`lis${sd}`, kotak(.018, 2.15, .035, 0, 0, 0, .005), [[s * .985, 1.32, 1.42]], AB2);
    K.ulang(`rusuk${sd}`, kotak(.016, .03, .8, 0, 0, 0, 0, [0, s * -1.6, 0]), [.38, 1.24, 2.16].map(y => [s * .975, y, 1.795]), AB2);
    K.ulang(`r_bukaa_rusuk_atas${sd}`, kotak(.016, .03, .22, 0, 0, 0, 0, [0, s * -1.6, 0]), [.38, 1.24, 2.16].map(y => [s * .96, y, 2.3]), AB2);
    K.add(`jendela_bingkai${sd}`, `${AMBULANS.jendela(.03)} | cut(${AMBULANS.jendela(-.004)}) | intersect(${kotak(.03, 4, 1, s * .972, 1, 2.03, 0, [0, s * -1.6, 0])})`, AB2);
    K.add(`talang${sd}`, pipa([-.48, -.1, 0, .08, .17, .26, .34, .44, 1.3, 2.26].map(y => [s * .888, y, AMBULANS.atap(y) - .2]), .016), AB2);
    K.add(`pintu_garis${sd}`, `${kotak(.012, .014, .7, s * .985, -.8, 1.16)} | add(${kotak(.012, .014, 1.3, s * .975, .15, 1.48)}) | add(${kotak(.012, .95, .014, s * .982, -.33, .84)})`, HITAM);
    K.add(`pintu_gagang${sd}`, kotak(.03, .13, .03, s * 1.0, .02, 1.36), BESI);
    K.ulang(`pintu_engsel${sd}`, silinder(.02, .09, 0, 0, 0, 'z', 8), [[s * .99, -.82, 1.0], [s * .99, -.82, 1.36]], AB2);
    K.add(`spion${sd}`, `${pipa([[s * .95, -.82, 1.5], [s * 1.16, -.9, 1.56], [s * 1.16, -.9, 1.84]], .012)} | add(${kotak(.14, .025, .22, s * 1.16, -.915, 1.82, .01)})`, HITAM);
    K.add(`wiper${sd}`, kotak(.014, .014, .28, s * .36, -.86, 1.68, 0, [-26, s * 38, 0]), HITAM);
    // spatbor depan bulat menyatu papan injak; lengkung roda belakang
    K.add(`spatbor${sd}`, prismaX(pita(cr([[-2.22, .66], [-2.18, .92], [-1.94, 1.1], [-1.55, 1.14], [-1.18, 1.04], [-.96, .82], [-.8, .66]], 4), .035), s > 0 ? .42 : -1.0, s > 0 ? 1.0 : -.42), AB);
    K.add(`spatbor_bibir${sd}`, pipa(lengkung([[-2.22, .66], [-2.18, .92], [-1.94, 1.1], [-1.55, 1.14], [-1.18, 1.04], [-.96, .82], [-.8, .66]], 2).map(([y, z]) => [s * 1.0, y, z - .014]), .02), AB2);
    K.add(`injak${sd}`, `${kotak(.22, 1.55, .04, s * .92, .02, .64, .01)}`, AB2);
    K.add(`lengkung${sd}`, prismaX(pita(lingkar(24, .58, (a, b) => [YR + a, R + .02 + b]).filter(([, z]) => z > .68).sort((a, b) => a[0] - b[0]), .03), s > 0 ? .6 : -1.02, s > 0 ? 1.02 : -.6), AB2);
    K.add(`sumur_roda${sd}`, `${silinder(.57, .02, s * .592, YR, R + .02, 'x', 32)} | intersect(${kotak(4, 4, 1, 0, YR, 1.09)})`, HITAM);
    lampuDepan(K, `lampu${sd}`, s * .7, -2.1, 1.24, .1, AB2, false, .1);
    K.add(`lampu_sein${sd}`, bola(.03, .045, .03, s * .7, -1.75, 1.2, 10), LAMPU);
    rodaBan(K, s < 0 ? 'fl' : 'fr', s, s * TX, YF, R, .22, { cat: AB });
    rodaBan(K, s < 0 ? 'rl' : 'rr', s, s * TX, YR, R, .22, { cat: AB });
    perDaun(K, `per_depan${sd}`, s * .48, YF, .54, .95, .07);
    perDaun(K, `per_belakang${sd}`, s * .48, YR, .54, 1.1, .07);
    // pintu belakang (part)
    const id = `r_pintu${sd}`, x = s * .435;
    K.add(`${id}_daun`, `${kotak(.85, .04, 1.81, x, 2.4, 1.71, .01)} | cut(${kotak(.46, .2, .42, x, 2.4, 2.12, .03)})`, AB);
    K.add(`${id}_bingkai`, `${kotak(.7, .02, .035, x, 2.428, 1.62)} | add(${kotak(.7, .02, .035, x, 2.428, 1.3)}) | add(${kotak(.7, .02, .035, x, 2.428, .98)}) | add(${kotak(.56, .024, .52, x, 2.424, 2.12, .008)} | cut(${kotak(.46, .2, .42, x, 2.4, 2.12, .03)}))`, AB2);
    K.add(`${id}_kaca`, kotak(.46, .012, .42, x, 2.4, 2.12), BENING);
    K.add(`${id}_gagang`, `${pipa([[s * .09, 2.42, 1.3], [s * .09, 2.47, 1.3], [s * .09, 2.47, 1.5], [s * .09, 2.42, 1.5]], .012)}`, BESI);
    if (s > 0) K.add(`${id}_lidah`, kotak(.05, .014, 1.79, 0, 2.427, 1.71, .004), AB2);
    K.ulang(`engsel_belakang${sd}`, silinder(.024, .1, 0, 0, 0, 'z', 10), [[s * .875, 2.42, 1.05], [s * .875, 2.42, 1.72], [s * .87, 2.42, 2.4]], AB2);
    K.add(`lampu_belakang${sd}`, `${bubutY([[0, -.03], [.05, -.03], [.05, .02], [0, .02]], s * .82, 2.47, .78, 14)}`, LAMPU_MERAH);
  });
  // kap membulat + gril berkisi + pelindung
  const kap = (y, a, z1) => [y, cr([[-a, .8], [a, .8], [a * 1.02, z1 - .3], [a * .9, z1 - .09], [a * .5, z1], [0, z1 + .015], [-a * .5, z1], [-a * .9, z1 - .09], [-a * 1.02, z1 - .3]], 2, true)];
  const kapD = (y, a, z1) => { const q = kap(y, a - .025, z1 - .025); return [y, q[1].map(([x, z]) => [x, z < .84 ? .7 : z])]; };
  K.kulit('kap', loftY([kap(-2.12, .38, 1.36), kap(-1.6, .46, 1.42), kap(-.95, .66, 1.48)]), [loftY([kapD(-2.095, .384, 1.363), kapD(-1.6, .46, 1.42), kapD(-1.0, .645, 1.475)])], { bukab: kotak(8, 8, 4, 0, 0, 2.85) }, AB);
  K.add('kap_engsel', pipa([[0, -2.1, 1.372], [0, -1.6, 1.432], [0, -.97, 1.492]], .011), AB2);
  DUA.forEach(([s, sd]) => K.ulang(`kap_kisi${sd}`, kotak(.03, .04, .22, 0, 0, 0, 0, [0, 0, s * 26]), deret(-1.75, -1.15, 7).map(y => [s * (.47 + (y + 1.6) * .3), y, 1.2]), HITAM));
  K.add('gril', `${prismaY(rrect(.42, .32, .05, .12, 4).map(([x, z]) => [x, z + 1.05]), -2.17, -2.1)} | cut(${prismaY(rrect(.35, .25, .04, .08, 4).map(([x, z]) => [x, z + 1.05]), -2.3, -2.13)})`, AB2);
  K.add('gril_isi', kotak(.7, .02, .5, 0, -2.125, 1.05), HITAM);
  K.ulang('gril_bilah', kotak(.025, .05, .5), deret(-.29, .29, 9).map(x => [x, -2.15, 1.05]), AB);
  K.add('bemper', `${kotak(1.9, .09, .18, 0, -2.4, .7, .03)} | add(${kotak(.08, .3, .12, -.4, -2.25, .68)}) | add(${kotak(.08, .3, .12, .4, -2.25, .68)})`, AB2);
  DUA.forEach(([s, sd]) => kait(K, `kait${sd}`, s * .4, -2.44, .72, -1));
  // dalam (isi ruang rawat ada di berkas -dalam): lantai, jok, dasbor, setir
  K.add('lantai', `${kotak(1.76, 3.2, .05, 0, .78, AMBULANS.LT - .025)} | cut(${silinder(.565, 1, 1.09, 1.45, .47, 'x', 32)}) | cut(${silinder(.565, 1, -1.09, 1.45, .47, 'x', 32)})`, HITAM);
  DUA.forEach(([s, sd]) => K.taruh(`jok${sd}`, [s * .45, -.19, 1.225], 0, kursi({ h: .42, tb: .1, kaki: 'kotak', w: .5, d: .42, sandar: .5, miring: -4 })));
  K.add('dasbor', kotak(1.6, .14, .2, 0, -.78, 1.36, .03), AB2);
  K.taruh('setir', [.45, -.6, 1.55], 0, kemudi(.19, -50, .42));
  // atap: 2 kipas, rel, tandu cadangan terlipat; sisi: ban serep & kotak P3K polos; belakang: pijakan
  K.ulang('kipas_atap', bubut([[0, 0], [.13, 0], [.13, .05], [.16, .05], [.16, .08], [.08, .12], [0, .12]], 18), [[0, .72, 2.865], [0, 1.98, 2.865]], AB2);
  DUA.forEach(([s, sd]) => {
    K.add(`rel_atap${sd}`, pipa([[s * .55, .55, 2.83], [s * .55, .55, 2.93], [s * .55, 2.12, 2.93], [s * .55, 2.12, 2.83]], .016), AB2);
    K.ulang(`tandu_lipat${sd}`, `${silinder(.024, 1.96, -.05, 0, 0, 'y', 10)} | add(${silinder(.024, 1.96, .05, 0, 0, 'y', 10)})`, [[s * .36, 1.34, 2.965]], GAGANG);
    K.add(`tandu_lipat_kain${sd}`, `${bubut([[0, -.78], [.055, -.78], [.075, -.73], [.075, .73], [.055, .78], [0, .78]], 12)} | rot(90,0,0) | move${P(s * .36, 1.34, 2.985)}`, M('canvas', hex('#cfc6a4'), .95));
    K.ulang(`tandu_lipat_sabuk${sd}`, 'cyl(0.085,0.04,segs=12,axis=y)', [[s * .36, .85, 2.985], [s * .36, 1.83, 2.985]], KULIT);
  });
  K.ulang('rak_atap', kotak(1.14, .04, .03), [[0, .72, 2.925], [0, 1.96, 2.925]], AB2);
  K.add('pijakan_belakang', `${kotak(1.3, .3, .04, 0, 2.56, .58, .01)} | add(${kotak(.05, .3, .14, -.5, 2.45, .63)}) | add(${kotak(.05, .3, .14, .5, 2.45, .63)})`, AB2);
  K.add('serep_ban', `${bubut([[.25, -.09], [.36, -.11], [.43, -.08], [.45, 0], [.43, .08], [.36, .11], [.25, .09], [.25, -.09]], 28)} | rot(0,90,0) | move(1.08,0.5,1.02)`, KARET);
  K.add('serep_pelek', `${bubut([[0, 0], [.14, .02], [.21, -.04], [.26, -.06], [.26, .06], [.22, .06], [.12, .07], [0, .07]], 22)} | rot(0,90,0) | move(1.1,0.5,1.02)`, AB);
  jeriken(K, 'jeriken', -.92, .3, .88, AB2);
  K.pindah('bukaa', /^(lisl|rusukl|jendela_bingkail|talang|pintu_garisl|pintu_gagangl|kipas_atap|rel_atap|tandu_lipat|rak_atap)/);
  K.pindah('bukab', /^kap_/);
  return K.baris;
};
ASET['ambulans-lapangan-dalam'] = () => {
  const K = new Rakit('ambulans-lapangan'), A = AMBULANS, LT = A.LT;
  const KAIN = M('canvas', hex('#cfc6a4'), .95), KRIM = CAT('#dcd6bd', .7), KRIM2 = CAT('#c3bd9f', .7), KERAMIK = M('plaster', hex('#eeeade'), .4), KACABOTOL = M('clearglass', hex('#b9cfc8'), .1), COKLAT = M('clearglass', hex('#8a5a34'), .2);
  // pelapis dinding ruang rawat (belakang sekat) + rusuk atap
  pelapis(K, 'lapis', d => A.ruang(d), [A.jendela(0), A.arch, kotak(4, 2, 4, 0, -.85, 1.5), kotak(4, 6, .1, 0, 0, .8), A.pintu(.3, 2.33)], { bukaa: A.buka }, KRIM);
  K.temp('ruang', A.ruang(.018));
  K.temp('sekat', `${kotak(3, .03, 3, 0, .168, 1.5)} | intersect(_ruang)`);
  K.kulit('sekat', '_sekat', [`${prismaY(rrect(.24, .6, .06, .06, 4).map(([x, z]) => [x, z + 1.48]), 0, .4)}`], { bukaa: kotak(4, 6, 1, 0, .5, 2.7) }, KRIM);
  K.add('sekat_bingkai', `${prismaY(rrect(.265, .625, .07, .07, 4).map(([x, z]) => [x, z + 1.48]), .15, .188)} | cut(${prismaY(rrect(.238, .598, .06, .06, 4).map(([x, z]) => [x, z + 1.48]), 0, .4)})`, KRIM2);
  K.ulang('lantai_alur', kotak(.3, .022, .008), deret(.35, 2.2, 10).map(y => [0, y, LT + .003]), BESI);
  // tutup sumur roda kanan (yang kiri di dalam kotak bangku)
  K.add('sumur_tutup', `${silinder(.58, .36, .75, 1.45, .47, 'x', 32)} | cut(${silinder(.563, .33, .77, 1.45, .47, 'x', 32)}) | intersect(${kotak(4, 4, 1, 0, 1.45, LT + .5)}) | intersect(_ruang)`, KRIM2);
  // rak tandu kanan: 2 tiang berlubang + lengan siku, 2 tandu berpasien kosong: kain, gagang, kaki, bantal, selimut, sabuk
  const rakT = [.42, 2.02];
  K.ulang('rak_tiang', `${kotak(.04, .05, 1.28, 0, 0, .64, .006)} | add(${kotak(.09, .09, .02, 0, 0, .01)})`, rakT.flatMap(y => [[.245, y, LT], [.858, y, LT]]), KRIM2);
  K.ulang('rak_lengan', `${kotak(.62, .04, .035, .55, 0, 0, .006)} | add(${prismaY([[.27, -.015], [.27, -.12], [.38, -.015]], -.01, .01)}) | add(${kotak(.03, .05, .06, .29, 0, .03)}) | add(${kotak(.03, .05, .06, .81, 0, .03)})`, rakT.flatMap(y => [[0, y, 1.15], [0, y, 1.91]]), KRIM2);
  [1.19, 1.95].forEach((z, i) => {
    const n = 'ab'[i];
    K.add(`tandu_kain_${n}`, `${prismaY([[-.25, .008], [-.12, -.008], [.12, -.008], [.25, .008], [.25, .022], [.12, .006], [-.12, .006], [-.25, .022]], .36, 2.12)} | move(0.55,0,${f(z)})`, KAIN);
    K.add(`tandu_gagang_${n}`, `${silinder(.021, 2.12, .29, 1.25, z, 'y', 10)} | add(${silinder(.021, 2.12, .81, 1.25, z, 'y', 10)})`, GAGANG);
    K.add(`tandu_bantal_${n}`, `${kotak(.4, .3, .024, .55, .6, z + .014, .011)}`, KAIN_PUTIH);
    // kasur tipis + selimut dilipat di bawah badan pasien; permukaan = titik rebah + ,09
    K.add(`tandu_kasur_${n}`, `${kotak(.5, 1.28, .06, .55, 1.46, z + .034, .024)}`, KAIN_PUTIH);
    K.add(`tandu_selimut_${n}`, `${kotak(.52, 1.02, .022, .55, 1.58, z + .074, .01)} | add(${kotak(.525, .1, .016, .55, 1.12, z + .088, .007)})`, SELIMUT);
    K.ulang(`tandu_sabuk_${n}`, `${kotak(.55, .045, .012, .55, 0, 0)} | add(${kotak(.06, .055, .016, .8, 0, -.02)}) | add(${kotak(.012, .045, .08, .278, 0, -.036)}) | add(${kotak(.012, .045, .08, .822, 0, -.036)})`, [[0, 1.4, z + .09], [0, 1.9, z + .09]], KULIT);
  });
  // bangku perawat kiri di atas kotak simpan (menutup sumur roda) + sandaran + sabuk
  K.add('bangku_kotak', `${kotak(.34, 1.36, 1.17 - LT, -.735, 1.55, (1.17 + LT) / 2)} | cut(${A.arch} | intersect(${kotak(.33, 4, 3, -.76, 1.5, 1)}))`, KRIM2);
  K.ulang('bangku_pintu', `${kotak(.014, .38, .28, 0, 0, 0, .005)} | add(${kotak(.03, .1, .02, .012, 0, .08, .004)})`, [1.12, 1.55, 1.98].map(y => [-.56, y, .98]), KRIM);
  K.ulang('bangku_bantal', `${kotak(.36, .64, .055, 0, 0, 0, .022)}`, [1.21, 1.89].map(y => [-.735, y, 1.197]), KULIT);
  K.ulang('bangku_sandaran', `${kotak(.05, .6, .26, 0, 0, 0, .022)}`, [1.21, 1.89].map(y => [-.895, y, 1.49]), KULIT);
  K.ulang('bangku_sabuk', kotak(.02, .045, .24, 0, 0, 0, .004), [1.05, 1.37, 1.73, 2.05].map(y => [-.868, y, 1.49]), KANVAS);
  // meja cuci kecil + lemari obat berpintu kaca berisi botol, di kiri depan
  K.add('meja', `${kotak(.36, .56, .69, -.735, .48, LT + .345, .008)}`, KRIM2);
  K.add('meja_alas', `${kotak(.4, .6, .03, -.725, .48, 1.51, .008)} | cut(${bola(.13, .15, .13, -.7, .56, 1.54, 20)})`, KERAMIK);
  K.add('meja_pintu', `${kotak(.014, .26, .58, -.55, .345, 1.16, .005)} | add(${kotak(.014, .26, .58, -.55, .615, 1.16, .005)}) | add(${kotak(.02, .02, .09, -.538, .45, 1.3, .004)}) | add(${kotak(.02, .02, .09, -.538, .51, 1.3, .004)})`, KRIM);
  K.add('wastafel', `${bola(.15, .17, .13, -.7, .56, 1.52, 20)} | cut(${bola(.13, .15, .115, -.7, .56, 1.53, 20)}) | cut(${kotak(1, 1, 1, -.7, .56, 2.026)}) | add(${silinder(.022, .02, -.7, .56, 1.412, 'z', 10)})`, KERAMIK);
  K.add('wastafel_bibir', `torus(0.15,0.012,segs=22,rings=6) | scale(1,1.12,1) | move(-0.7,0.56,1.527)`, KROM);
  K.add('keran', `${pipa(lengkung([[-.88, .56, 1.52], [-.88, .56, 1.67], [-.82, .56, 1.71], [-.76, .56, 1.65]], 3), .012)} | add(${kotak(.02, .09, .016, -.88, .56, 1.68, .004)})`, KROM);
  K.add('sabun', `${kotak(.05, .08, .025, -.62, .3, 1.54, .01)}`, M('plaster', hex('#c9b98a'), .7));
  K.add('lemari', `${kotak(.2, .34, .5, -.79, .375, 1.98, .008)} | cut(${kotak(.2, .3, .21, -.765, .375, 1.855)}) | cut(${kotak(.2, .3, .21, -.765, .375, 2.095)})`, KRIM2);
  K.add('lemari_pintu', `${kotak(.016, .34, .5, -.682, .375, 1.98, .004)} | cut(${kotak(.1, .27, .19, -.682, .375, 1.855)}) | cut(${kotak(.1, .27, .19, -.682, .375, 2.095)}) | add(${kotak(.02, .02, .08, -.668, .525, 1.98, .004)})`, KRIM);
  K.add('lemari_kaca', kotak(.004, .28, .46, -.682, .375, 1.98), BENING);
  const botol = (r, h) => bubut([[0, 0], [r, 0], [r, h * .62], [r * .42, h * .78], [r * .42, h], [0, h]], 12);
  K.ulang('botol_a', botol(.026, .13), [[-.76, .26, 1.752], [-.76, .33, 1.752], [-.76, .49, 1.992]], COKLAT);
  K.ulang('botol_b', botol(.022, .15), [[-.76, .41, 1.752], [-.76, .48, 1.752], [-.76, .26, 1.992]], KACABOTOL);
  K.ulang('botol_c', botol(.03, .1), [[-.76, .34, 1.992], [-.76, .415, 1.992]], KERAMIK);
  K.ulang('botol_tutup', silinder(.013, .02, 0, 0, 0, 'z', 8), [[-.76, .26, 1.89], [-.76, .33, 1.89], [-.76, .49, 2.13], [-.76, .41, 1.91], [-.76, .48, 1.91], [-.76, .26, 2.15], [-.76, .34, 2.1], [-.76, .415, 2.1]], HITAM);
  // infus tergantung di rel atap, selangnya turun ke tandu
  K.add('r_bukaa_rel_infus', `${silinder(.011, 1.7, .22, 1.35, 2.7, 'y', 8)} | add(${pipa([[.22, .6, 2.7], [.22, .6, 2.79]], .009)}) | add(${pipa([[.22, 2.1, 2.7], [.22, 2.1, 2.79]], .009)})`, KROM);
  [[1.0, 1.95], [1.5, 1.19]].forEach(([y, z]) => {
    K.add('r_bukaa_infus', `${bubut([[0, 0], [.018, 0], [.02, .03], [.045, .05], [.045, .17], [.03, .19], [0, .19]], 14)} | move${P(.22, y, 2.46)}`, KACABOTOL);
    K.add('r_bukaa_infus_gantung', `${pipa([[.22 - .046, y, 2.56], [.22 - .046, y, 2.65], [.22, y, 2.712], [.22 + .046, y, 2.65], [.22 + .046, y, 2.56]], .006)} | add(${silinder(.014, .03, .22, y, 2.45, 'z', 8)})`, KROM);
    K.add('r_bukaa_infus_selang', pipa(lengkung([[.22, y, 2.44], [.21, y + .02, 2.27], [.2, y + .06, z + .1], [.23, y + .08, z + .03], [.29, y + .1, z + .03]], 3), .006), KERAMIK);
  });
  [.72, 1.8].forEach((y, i) => K.taruh(`r_bukaa_lampu${i}`, [-.2, y, 2.79], 0, lampuKabin(), .8));
  K.add('r_bukaa_rusuk', deret(.62, 2.02, 3).map(y => `${kotak(1.16, .035, .022, 0, y, 2.776)}`).join(' | add(') + '))', KRIM2);
  // perlengkapan lepas
  K.taruh('tas', [.56, .74, LT], 0, tasMedis(), .8);
  K.taruh('selimut_a', [.62, .3, LT], 0, selimutLipat(.36, .2, KAIN_PUTIH));
  K.taruh('selimut_b', [.62, .3, LT + .125], 0, selimutLipat(.35, .2));
  K.taruh('pemadam', [-.3, .24, LT], 0, pemadam());
  K.add('ember', `${bubut([[0, 0], [.09, 0], [.12, .2], [.128, .2], [.128, .215], [.112, .215], [.083, .012], [0, .012]], 18)} | move${P(.45, 1.72, LT)}`, KROM);
  K.add('ember_gagang', pipa(lengkung([[.33, 1.72, LT + .2], [.37, 1.72, LT + .27], [.45, 1.72, LT + .3], [.53, 1.72, LT + .27], [.57, 1.72, LT + .2]], 2), .006), BESI);
  K.taruh('botol_air', [.225, .36, 1.75], 90, botolAir());
  // kabin sopir: panel, pedal, tuas, peta, pelindung silau, panel pintu
  K.taruh('panel', [.42, -.708, 1.37], 0, papanJarum(.5, .14, [[-.17, 0, .046, -50], [-.05, .008, .052, 15], [.07, .008, .052, 60], [.18, 0, .046, -20]], { lampu: [[-.11, -.05], [.12, -.05]] }));
  K.add('laci', `${kotak(.46, .02, .12, -.42, -.706, 1.36, .006)} | add(${kotak(.08, .03, .02, -.42, -.695, 1.39, .004)})`, HITAM);
  K.taruh('pedal', [.45, -.68, LT], 0, pedal(3, .13));
  K.taruh('tuas_gigi', [.05, -.56, LT], 0, tuas(.44));
  K.taruh('tuas_rem', [-.05, -.5, LT], 0, tuas(.36, { jempol: true }));
  K.taruh('peta', [-.42, -.775, 1.461], 0, peta(.36, .13));
  DUA.forEach(([s, sd]) => {
    const x = s * .915, id = s < 0 ? 'r_bukaa_' : '';
    K.add(`${id}pintu_panel${sd}`, `${kotak(.016, .7, .46, x, -.37, 1.18, .006)}`, KULIT);
    K.add(`${id}pintu_kantong${sd}`, `${kotak(.04, .4, .17, x - s * .026, -.3, 1.05, .01)} | cut(${kotak(.022, .37, .17, x - s * .026, -.3, 1.07)})`, KANVAS_TUA);
    K.add(`${id}pintu_engkol${sd}`, `${silinder(.022, .02, x - s * .016, -.3, 1.34, 'x', 10)} | add(${pipa([[x - s * .025, -.3, 1.34], [x - s * .03, -.22, 1.31]], .008)}) | add(${bola(.016, .014, .016, x - s * .045, -.22, 1.31, 8)}) | add(${kotak(.02, .1, .02, x - s * .02, -.08, 1.38, .004)})`, KROM);
    K.add(`r_bukaa_penahan_silau${sd}`, `${kotak(.36, .012, .1, s * .4, -.53, 2.17, .005, [-48, 0, 0])}`, KULIT);
  });
  // ruang mesin
  K.taruh('mesin', [0, -1.55, .8], 0, mesinBaris({ L: .8, w: .3, h: .45 }));
  K.add('radiator_inti', kotak(.6, .07, .42, 0, -2.05, 1.06, .01), HITAM);
  K.add('radiator_selang', pipa(lengkung([[.1, -2.02, 1.24], [.12, -1.95, 1.24], [.06, -1.88, 1.16]], 3), .026), KARET);
  K.add('mesin_dudukan', `${kotak(.82, .06, .09, 0, -1.8, .79)} | add(${kotak(.82, .06, .09, 0, -1.25, .79)})`, BESI);
  K.add('aki', `${kotak(.15, .24, .17, -.36, -1.17, .94, .012)} | add(${pipa([[-.36, -1.1, 1.02], [-.36, -1.1, 1.05]], .016)}) | add(${pipa([[-.36, -1.24, 1.02], [-.36, -1.24, 1.05]], .016)})`, HITAM);
  K.add('aki_dudukan', kotak(.2, .3, .03, -.38, -1.17, .845), BESI);
  return K.baris;
};

/* ---------- 11. MOTOR + SESPAN 1940-an ----------
   P 2,4 × L 1,75 × T 1,1 m. Motor di x = −0,5, sespan di sisi +x; roda jari-jari Ø 0,68 m.
   Part: r_setang (garpu + setang + lampu + spatbor depan; belok = rotation.y ±0,35) · r_fc (roda depan, anak setang) · r_rc (roda belakang) ·
   r_rr (roda sespan). Roda: rotation.x. */
PERANG_POROS['motor-gandeng'] = { setang: [-.5, .8, .42], fc: [-.5, .34, .74], rc: [-.5, .34, -.68], rr: [.74, .34, -.52] };
PERANG_ANAK['motor-gandeng'] = { fc: 'setang' };
BUKA['motor-gandeng'] = [];
TITIK['motor-gandeng'] = {
  duduk: [[-.5, .75, -.1, 0, 'pengemudi'], [-.5, .86, -.7, 0, 'pembonceng'], [.225, .56, -.11, 0, 'penumpang sespan']],
  berdiri: [],
  kamera: [[-.5, 1.5, -.35, -.44, .85, .5], [.225, 1.45, -.45, .225, .6, .35]],
};
ASET['motor-gandeng'] = () => {
  const K = new Rakit('motor-gandeng');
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
  // speedometer miring ke pengemudi, tuas kopling & rem dengan kabel, kaca spion
  K.taruh('r_setang_jam', [X, -.47, .945], 0, jamBundar(.052, 55, 35));
  K.add('r_setang_jam_kaki', `${kotak(.05, .05, .06, X, -.475, .915, .008)}`, CT2);
  K.add('r_setang_kabel_b', `${pipa(lengkung([[X - .32, -.29, .975], [X - .2, -.46, .96], [X - .1, -.47, .8]], 3), .006)} | add(${pipa(lengkung([[X + .32, -.29, .975], [X + .22, -.47, .95], [X + .12, -.47, .78]], 3), .006)})`, HITAM);
  K.add('r_setang_spion', `${pipa([[X - .27, -.3, 1.0], [X - .31, -.33, 1.12], [X - .33, -.33, 1.17]], .007)} | add(${bola(.05, .012, .04, X - .335, -.33, 1.2, 12)})`, HITAM);
  K.add('r_setang_spion_kaca', `${bola(.043, .006, .033, X - .335, -.319, 1.2, 12)}`, LOGAM);
  // tuas gigi tangan di sisi tangki, engkol kaki, pedal rem
  K.add('tuas_gigi', `${pipa([[X + .14, .08, .5], [X + .175, .04, .66], [X + .175, -.02, .74]], .009)} | add(${bola(.022, .022, .024, X + .175, -.024, .755, 10)}) | add(${kotak(.02, .12, .03, X + .15, .06, .6, .004)})`, HITAM);
  K.add('engkol', `${pipa([[X - .1, .22, .36], [X - .15, .24, .4], [X - .15, .34, .48]], .011)} | add(${silinder(.015, .09, X - .19, .34, .485, 'x', 8)})`, LOGAM);
  K.add('pedal_rem', `${pipa([[X + .13, .1, .27], [X + .16, -.06, .27], [X + .16, -.1, .29]], .009)} | add(${kotak(.07, .05, .014, X + .18, -.11, .298, .004)})`, LOGAM);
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
  const sadel = (n, y, z, pegas = 4) => {
    K.add(n, `${prismaZ(cr([[0, -.17], [.05, -.13], [.075, 0], [.13, .08], [.13, .14], [0, .165], [-.13, .14], [-.13, .08], [-.075, 0], [-.05, -.13]], 3, true).map(([a, b]) => [X + a, y + b]), z - .03, z + .03)} | bevel(sharp,0.012)`, KULIT);
    K.ulang(`${n}_pegas`, 'torus(0.022,0.006,segs=12,rings=5)', DUA.flatMap(([s]) => deret(0, pegas - 1, pegas).map(i => [X + s * .085, y + .1, z - .05 - i * .016])), LOGAM);
  };
  sadel('sadel_depan', .13, .72);
  sadel('sadel_belakang', .65, .83, 3);
  K.add('sadel_tiang', `${pipa([[X, .46, .6], [X, .52, .7], [X, .6, .79]], .016)} | add(${kotak(.2, .2, .016, X, .66, .788, .005)})`, CT2);
  K.add('pegangan_penumpang', pipa([[X - .035, .53, .82], [X - .035, .47, .9], [X + .035, .47, .9], [X + .035, .53, .82]], .01), HITAM);
  spat('spatbor_belakang', X, .68, 150, -5, .16);
  K.add('lampu_belakang', silinder(.028, .03, X, 1.06, .56, 'y', 12), LAMPU_MERAH);
  K.add('standar', pipa([[X - .1, .22, .27], [X - .22, .34, .14], [X - .24, .36, .06]], .012), HITAM);
  // sespan: badan perahu dari loft, kokpit dipotong, bibir berlapis
  const XS = .225, bagian = (a, z0, z1, e = .62) => lingkar(24, 1, (c, s) => [XS + a * Math.sign(c) * Math.abs(c) ** e, (z0 + z1) / 2 + ((z1 - z0) / 2) * Math.sign(s) * Math.abs(s) ** e]);
  K.temp('sespan', loftY([[-1.02, bagian(.05, .5, .6)], [-.98, bagian(.13, .42, .66)], [-.82, bagian(.2, .33, .74)], [-.5, bagian(.285, .27, .83)], [-.1, bagian(.335, .25, .88)], [.4, bagian(.335, .25, .88)], [.72, bagian(.28, .28, .84)], [.88, bagian(.21, .34, .76)], [.92, bagian(.12, .42, .68)]]));
  const kokpit = cr([[-.225, -.38], [0, -.42], [.225, -.38], [.275, -.1], [.255, .31], [0, .35], [-.255, .31], [-.275, -.1]], 3, true).map(([a, b]) => [XS + a, b]);
  K.add('sespan_badan', `_sespan | cut(${prismaZ(kokpit, .36, 1.2)})`, CT);
  K.add('sespan_dalam', prismaZ(kokpit.map(([a, b]) => [XS + (a - XS) * .985, b * .985]), .35, .375), HITAM);
  K.add('sespan_bibir', `tube(${titik3(kokpit.concat([kokpit[0]]).map(([a, b]) => [a, b, .875 - .06 * Math.max(0, (Math.abs(a - XS) - .14) / .13) ** 2]))}, r=0.022)`, KULIT);
  K.add('sespan_jok', `${kotak(.46, .34, .16, XS, .12, .48, .04)} | add(${kotak(.46, .1, .4, XS, .275, .71, .04, [-10, 0, 0])})`, KULIT);
  K.add('sespan_lis', `_sespan | intersect(${kotak(2, 3, .03, 0, 0, .57)}) | move${P(-XS, 0, 0)} | scale(1.03,1.006,1) | move${P(XS, 0, 0)} | cut(${prismaZ(kokpit, .3, 1.2)})`, CT2);
  K.add('sespan_garis', `_sespan | intersect(${kotak(2, .02, 2, XS, .5, .5)}) | move${P(-XS, 0, -.57)} | scale(1.02,1,1.02) | move${P(XS, 0, .57)}`, CT2);
  // isi sespan: papan peta di sekat depan, tas, selimut, botol air, sabuk jok, lis jahitan
  K.taruh('sespan_peta', [XS, -.335, .68], 0, condong(peta(.3, .2), -70));
  K.taruh('sespan_tas', [XS - .14, -.23, .376], 0, tasMedis(), .5);
  K.taruh('sespan_selimut', [XS + .13, -.21, .376], 0, selimutLipat(.2, .2), .8);
  K.ulang('sespan_jok_jahitan', `${kotak(.01, .29, .01, 0, .11, .562)} | add(${kotak(.01, .01, .32, 0, .217, .72, 0, [-10, 0, 0])})`, [-.12, 0, .12].map(x => [XS + x, 0, 0]), HITAM);
  pegangan(K, 'sespan_pegangan', [XS - .1, -.46, .84], [XS + .1, -.46, .84], [0, -.03, .08], .012, HITAM);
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
  gulungan(K, 'selimut', XS, -.63, .865, .42, .07, KANVAS);
  senapanMesin(K, 'mg', XS, -.52, 1.03, { tiang: .15, k: .62, dongak: -2 });
  return K.baris;
};

/* ---------- 12. KAPAL PENDARAT 1940-an ----------
   P 11,0 × L 3,3 × T 2,35 m (lambung), lunas di z = 0, garis air di z ≈ 0,75 (engine menurunkan 0,75 m; di pantai biarkan 0).
   Badan kayu bercat + pintu depan baja. Part: r_pintu (pintu haluan; engsel bawah; buka = rotation.x + sampai +2,0 → ujungnya di tanah) ·
   r_prop (baling-baling, rotation.z). */
PERANG_POROS['kapal-pendarat'] = { pintu: [0, .62, 5.2], prop: [0, .42, -4.55] };
PERANG_POROS['kapal-pendarat'].palka = [0, 1.93, -3.73];
BUKA['kapal-pendarat'] = ['bukaa', 'palka'];
TITIK['kapal-pendarat'] = {
  duduk: DUA.flatMap(([s]) => [3.3, 2.35, 1.4, .45, -.5].map((z, i) => [s * .92, 1.1, z, -s * Math.PI / 2, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`])),
  berdiri: [[.85, 1.36, -2.92, 0, 'juru mudi'], [-.66, 1.4, -4.6, 0, 'penembak kiri'], [.66, 1.4, -4.6, 0, 'penembak kanan'], [0, .69, 3.9, 0, 'komandan regu'], [0, .69, -1.2, 0, 'awak palka']],
  kamera: [[0, 2.15, -1.75, 0, 1.15, 2.4], [.45, 2.45, -3.35, .8, 1.95, -2.2]],
};
ASET['kapal-pendarat'] = () => {
  const K = new Rakit('kapal-pendarat');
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
  K.temp('rongga', `${loftZ([[.62, rrect(1.16, 3.9, .02, .05, 2).map(([x, y]) => [x, y - 1.85])], [2.6, rrect(1.3, 3.9, .02, .05, 2).map(([x, y]) => [x, y - 1.85])]])} | add(${prismaZ([[-1.24, 2.15], [1.24, 2.15], [1.2, 5.25], [-1.2, 5.25]], 1.32, 2.6)}) | add(${kotak(.9, 1.4, 1.2, 0, 2.95, 1.14)})`);
  K.temp('kulit', '_lambung | cut(_rongga)');
  // r_bukaa = dinding kiri palka sampai setinggi lantai + pagar kiri buritan
  const KIRIKAPAL = `${kotak(2, 6.35, 3, -2.0, -1.175, 2.18)} | add(${kotak(2, 3.0, 3, -2.0, 3.45, 2.842)})`;
  const belah = (nama, bentuk, bahan) => { K.add(`r_bukaa_${nama}`, `${bentuk} | intersect(${KIRIKAPAL})`, bahan); K.add(nama, `${bentuk} | cut(${KIRIKAPAL})`, bahan); };
  belah('lambung_atas', `_kulit | cut(${kotak(8, 14, 2, 0, 0, -.22)})`, ABU);
  K.add('lambung_bawah', `_kulit | intersect(${kotak(8, 14, 2, 0, 0, -.22)})`, DASAR);
  // bibir, rel gesek, sambungan papan mengikuti lekuk lambung
  const garis = (s, u, luar) => halus.map((y, i) => [s * (b1[i] + (b2[i] - b1[i]) * u + luar), y, zb[i] + (zg[i] - zb[i]) * u]);
  DUA.forEach(([s, sd]) => {
    const pasang = s < 0 ? belah : (...a) => K.add(...a);
    pasang(`bibir${sd}`, pipa(garis(s, 1, 0), .055), ABU2);
    pasang(`rel_gesek${sd}`, pipa(garis(s, .62, .02), .05), KAYU);
    [.3, .46, .8].forEach((u, i) => pasang(`papan${sd}${i}`, pipa(garis(s, u, -.004), .012), ABU2));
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
  // kotak mesin berongga + tutup berengsel belakang (part r_palka) → ruang mesin di bawah geladak
  K.add('kotak_mesin', `${kotak(1.0, 1.5, .62, 0, 2.95, 1.62, .04)} | cut(${kotak(.9, 1.4, 1, 0, 2.95, 1.62)})`, ABU);
  K.add('r_palka_tutup', `${kotak(1.06, 1.56, .05, 0, 2.95, 1.956, .015)}`, ABU2);
  K.ulang('r_palka_kisi', kotak(.7, .05, .03), deret(2.5, 3.4, 7).map(y => [0, y, 1.991]), HITAM);
  K.add('r_palka_gagang', DUA.map(([s]) => pipa([[s * .3 - .07, 2.24, 1.97], [s * .3 - .07, 2.24, 2.02], [s * .3 + .07, 2.24, 2.02], [s * .3 + .07, 2.24, 1.97]], .011)).join(' | add(') + ')', BESI);
  K.add('r_palka_rusuk', `${kotak(.84, .05, .03, 0, 2.55, 1.918)} | add(${kotak(.84, .05, .03, 0, 3.35, 1.918)})`, ABU2);
  K.ulang('palka_engsel', silinder(.022, .16, 0, 0, 0, 'x', 10), [[-.32, 3.735, 1.93], [.32, 3.735, 1.93]], BESI);
  K.ulang('tangga', kotak(.42, .05, .04), [.85, 1.12, 1.39].map(z => [-.85, 1.98, z]), BESI);
  K.add('geladak_buritan', `${kotak(2.36, 3.06, .04, 0, 3.7, 1.34)} | cut(${kotak(.9, 1.4, 1, 0, 2.95, 1.62)})`, DALAM);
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
  K.pindah('bukaa', /^(papan_dalaml|kabell|dapral|dapra_talil)/);
  K.pindah('bukaa', /^(gadingl|bolderl)/, ([, y]) => y > -4.3 && y < 4.95);
  return K.baris;
};
ASET['kapal-pendarat-dalam'] = () => {
  const K = new Rakit('kapal-pendarat'), LT = .66, GB = 1.36, ROMPI = M('canvas', hex('#b98a4a'), .95);
  // palka: bangku bilah di dua sisi, rel tali pegangan, rompi pelampung, ransel, peti, pompa tangan
  DUA.forEach(([s, sd]) => {
    K.ulang(`bangku_bilah${sd}`, kotak(.085, 4.9, .028, 0, 0, 0, .007), [.8, .905, 1.01, 1.115].map(x => [s * x, -1.3, 1.086]), KAYU);
    K.ulang(`bangku_kaki${sd}`, `${kotak(.38, .06, .04, s * .955, 0, 1.052)} | add(${kotak(.05, .05, .4, s * .81, 0, LT + .2)}) | add(${kotak(.05, .05, .4, s * 1.11, 0, LT + .2)}) | add(${kotak(.28, .035, .045, s * .96, 0, .8)})`, deret(-3.6, 1.0, 6).map(y => [0, y, 0]), KAYU);
    const n = s < 0 ? 'r_bukaa_' : '';
    K.add(`${n}tali_pegangan${sd}`, pipa(deret(-3.7, 1.7, 7).flatMap((y, i, a) => (i < a.length - 1 ? [0, .25, .5, .75].map(u => [s * 1.2, y + .9 * u, 1.62 - Math.sin(u * Math.PI) * .13]) : [[s * 1.2, y, 1.62]])), .014), TALI);
    K.ulang(`${n}tali_mata${sd}`, `torus(0.026,0.008,segs=10,rings=5) | rot(90,0,0) | add(${kotak(.05, .035, .035, s * .025, 0, 0)})`, deret(-3.7, 1.7, 7).map(y => [s * 1.2, y, 1.64]), BESI);
    // rompi pelampung terlipat di bawah bangku
    K.ulang(`rompi${sd}`, `${kotak(.26, .2, .1, 0, 0, 0, .035)} | add(${kotak(.26, .2, .1, 0, 0, .105, .035)})`, [-3.15, -2.2, -1.25, -.35, .55].map(y => [s * .96, y, LT + .055]), ROMPI);
    K.ulang(`rompi_tali${sd}`, kotak(.03, .21, .21), [-3.15, -2.2, -1.25, -.35, .55].flatMap(y => [[s * .96 - .06, y, LT + .105], [s * .96 + .06, y, LT + .105]]), KAIN_PUTIH);
  });
  K.taruh('ransel_a', [-.42, 1.62, LT + .03], 175, ransel());
  K.taruh('ransel_b', [.05, 1.68, LT + .03], 190, ransel(), .95);
  [[-.2, 1.22], [.0, 1.2]].forEach(([x, y], i) => K.taruh(`peluru${'ab'[i]}`, [x, y, LT + .03], i * 4, petiPeluru(i === 0)));
  // pompa bilga tangan di sekat belakang palka
  K.taruh('pompa', [.72, 1.78, LT], 0, L => {
    L.add('badan', `${bubut([[0, 0], [.13, 0], [.13, .03], [.085, .04], [.085, .5], [.1, .5], [.1, .54], [.04, .56], [0, .56]], 20)}`, CAT('#5b6a63', .6, .2));
    L.add('batang', `${silinder(.014, .3, 0, 0, .66, 'z', 8)} | add(${pipa([[0, .12, .52], [0, .12, .8], [0, .0, .81], [0, -.42, .93]], .016)})`, BESI);
    L.add('gagang', silinder(.022, .22, 0, -.42, .93, 'x', 10), KAYU);
    L.add('selang', pipa(lengkung([[.08, 0, .42], [.2, .02, .42], [.26, .06, .55], [.26, .12, .95], [.26, .2, 1.17]], 4), .028), KARET);
    L.add('isap', pipa(lengkung([[-.08, 0, .12], [-.2, 0, .1], [-.24, -.1, .03]], 3), .028), KARET);
  });
  K.add('ember', `${bubut([[0, 0], [.1, 0], [.135, .23], [.143, .23], [.143, .245], [.125, .245], [.092, .012], [0, .012]], 18)} | move${P(.4, 1.72, LT + .03)}`, BAJA_TUA);
  K.add('ember_gagang', pipa(lengkung([[.265, 1.72, LT + .25], [.3, 1.74, LT + .35], [.4, 1.76, LT + .39], [.5, 1.74, LT + .35], [.535, 1.72, LT + .25]], 2), .007), BESI);
  // pos kemudi: panel jarum, kompas, tuas gas ganda, peta, peluit
  K.taruh('panel', [.52, 2.176, 1.9], 0, papanJarum(.29, .2, [[-.075, .035, .05, -45], [.06, .035, .05, 30], [-.075, -.062, .03, 60], [0, -.062, .03, -20]], { sakelar: [[.06, -.06], [.1, -.06]], lampu: [[.12, .06]] }));
  K.add('kompas', `${bubut([[0, 0], [.075, 0], [.075, .04], [.06, .05], [0, .05]], 18)} | move(0.85,2.33,2.08)`, HITAM);
  K.add('kompas_muka', `cyl(0.056,0.006,segs=18) | move(0.85,2.33,2.134)`, MUKA_JAM);
  K.add('kompas_jarum', `${kotak(.01, .09, .005, .85, 2.33, 2.14, 0, [0, 0, 24])}`, JARUM);
  K.add('kompas_kubah', `${bola(.066, .066, .045, .85, 2.33, 2.132, 16)} | cut(${kotak(.3, .3, .1, .85, 2.33, 2.082)})`, BENING);
  K.add('gas_rumah', `${kotak(.12, .16, .3, 1.1, 2.36, 1.51, .015)} | add(${prismaX(lingkar(18, .08, (a, b) => [2.36 + a, 1.66 + b]), 1.045, 1.065)}) | add(${prismaX(lingkar(18, .08, (a, b) => [2.36 + a, 1.66 + b]), 1.135, 1.155)})`, HITAM);
  K.add('gas_tuas', `${pipa([[1.12, 2.36, 1.66], [1.12, 2.4, 1.86], [1.12, 2.38, 1.96]], .012)} | add(${bola(.028, .028, .03, 1.12, 2.38, 1.98, 10)})`, MERAH);
  K.taruh('r_palka_peta', [-.02, 2.42, 1.981], 90, peta(.36, .26));
  K.taruh('pemadam', [-1.14, 2.42, GB], -90, pemadam());
  // buritan: jangkar kecil + rantai + gulungan tali, kaleng peluru di sumur senapan
  K.taruh('jangkar', [-.45, 5.08, GB + .035], 90, L => {
    L.add('batang', `${silinder(.022, .62, 0, 0, 0, 'y', 10)} | add(${silinder(.018, .4, 0, .24, .0, 'z', 8)} | rot(0,60,0) | move(0,0,0.02))`, BAJA_TUA);
    L.add('lengan', `${pipa(lengkung([[-.2, -.14, 0], [-.12, -.27, 0], [0, -.32, 0], [.12, -.27, 0], [.2, -.14, 0]], 3), .022)} | add(${prismaZ([[-.27, -.14], [-.15, -.08], [-.17, -.22]], -.012, .012)}) | add(${prismaZ([[.27, -.14], [.15, -.08], [.17, -.22]], -.012, .012)})`, BAJA_TUA);
    L.add('mata', 'torus(0.04,0.012,segs=14,rings=6) | move(0,0.34,0)', BAJA_TUA);
  });
  K.ulang('jangkar_tali', 'torus(0.13,0.02,segs=20,rings=6)', [0, 1, 2].map(i => [.12, 5.06, GB + .02 + i * .036]), TALI);
  DUA.forEach(([s, sd]) => {
    K.taruh(`peluru_mg${sd}`, [s * .86, 4.24, 1.4], s * 35, petiPeluru(s > 0));
    K.add(`sabuk_mg${sd}`, `${pipa([[s * .3, 4.66, 1.95], [s * .45, 4.82, 1.9], [s * .66, 4.86, 1.93], [s * .87, 4.82, 1.9], [s * 1.02, 4.66, 1.95]], .013)}`, KANVAS);
  });
  // ruang mesin
  K.taruh('mesin', [0, 2.98, .6], 0, mesinBaris({ L: 1.05, w: .36, h: .72, bahan: CAT('#7d8f92', .6, .2) }));
  K.add('mesin_balok', `${kotak(.08, 1.38, .1, -.24, 2.95, .6)} | add(${kotak(.08, 1.38, .1, .24, 2.95, .6)})`, KAYU);
  K.add('mesin_dudukan', `${kotak(.6, .06, .05, 0, 2.62, .67)} | add(${kotak(.6, .06, .05, 0, 3.32, .67)})`, BESI);
  K.add('mesin_poros', `${silinder(.05, .16, 0, 3.58, .62, 'y', 14)} | add(${silinder(.09, .04, 0, 3.54, .62, 'y', 16)})`, BESI);
  K.add('mesin_pipa', pipa(lengkung([[.29, 3.3, .98], [.36, 3.44, 1.0], [.36, 3.58, 1.05], [.36, 3.62, 1.4], [.36, 3.62, 1.8]], 3), .035), BAJA_TUA);
  K.add('aki', `${kotak(.16, .28, .2, -.35, 2.42, .66, .012)} | add(${pipa([[-.35, 2.34, .76], [-.35, 2.34, .79]], .018)}) | add(${pipa([[-.35, 2.5, .76], [-.35, 2.5, .79]], .018)})`, HITAM);
  return K.baris;
};

/* ---------- 13. HELIKOPTER ANGKUT 1960-an (kabin panjang, pintu geser terbuka) ----------
   Badan P 12,6 m (hidung y −4,1 → ekor +8,5) × L 2,6 × T 4,6 m; kabin bersih 1,98 m (orang berdiri tegak); rotor 2 bilah Ø 14,4 m, diam memanjang depan-belakang.
   Kabin tembus pandang kiri-kanan dengan bangku kanvas (beda dari aset `heli` yang berkabin tertutup + pengeras suara).
   Part: r_rotor (rotation.y) · r_ekor (rotation.x) · r_pintul / r_pintur (pintu geser, diam = TERBUKA; tutup = position.z + 2,02) ·
   r_mgl / r_mgr = senapan pintu di tiang ayun (rotation.y ±0,5). Pintu boleh digeser sampai 0,95 selagi senapan keluar; menutup penuh:
   ayunkan dulu senapan sejajar pintu (mgl rotation.y −1,57, mgr +1,57) atau sembunyikan. */
PERANG_POROS['heli-angkut-68'] = { rotor: [0, 4.13, .1], ekor: [.3, 3.74, -8.02], mgl: [-1.2, 1.74, .86], mgr: [1.2, 1.74, .86] };
BUKA['heli-angkut-68'] = ['bukaa'];
TITIK['heli-angkut-68'] = {
  duduk: [[.5, 1.18, 2.02, 0, 'pilot kanan'], [-.5, 1.18, 2.02, 0, 'pilot kiri'],
    ...DUA.flatMap(([s]) => [.2, -.55].map((z, i) => [s * .5, 1.18, z, s * Math.PI / 2, `pasukan ${s < 0 ? 'kiri' : 'kanan'} ${i + 1}`]))],
  berdiri: DUA.map(([s]) => [s * .42, .76, .86, s * Math.PI / 2, `penembak pintu ${s < 0 ? 'kiri' : 'kanan'}`]),
  kamera: [[0, 2.3, 1.05, 0, 1.45, 2.9], [.6, 2.4, 1.2, -.1, 1.35, -.9]],
};
ASET['heli-angkut-68'] = () => {
  const K = new Rakit('heli-angkut-68');
  const HJ = CAT('#6a7050', .6), HJ2 = CAT('#565c41', .6), GEL = CAT('#3d4034', .8);
  // badan: loft penampang [y, z bawah, z atas, setengah lebar, kekotakan]
  const ST = [[-4.12, 1.12, 1.36, .14, .9], [-4.0, .92, 1.52, .46, .85], [-3.7, .74, 1.78, .8, .8], [-3.2, .62, 2.16, 1.04, .72], [-2.6, .54, 2.6, 1.18, .66], [-2.0, .5, 2.84, 1.26, .58], [-1.3, .48, 2.93, 1.3, .5], [.8, .48, 2.93, 1.3, .5], [1.9, .55, 2.9, 1.28, .52], [2.6, .82, 2.78, 1.02, .66], [3.2, 1.22, 2.6, .62, .8], [3.8, 1.48, 2.45, .44, .9], [5.8, 1.72, 2.36, .31, .95], [7.6, 1.94, 2.34, .2, 1], [7.9, 2.0, 2.3, .13, 1]];
  const kol = j => cr(ST.map((q, i) => [i, q[j]]), 3).map(q => q[1]);
  const [ys, z0, z1, a, e] = [0, 1, 2, 3, 4].map(kol);
  const potong = i => lingkar(32, 1, (c, s) => [a[i] * Math.sign(c) * Math.abs(c) ** e[i], (z0[i] + z1[i]) / 2 + ((z1[i] - z0[i]) / 2) * Math.sign(s) * Math.abs(s) ** e[i]], Math.PI / 32);
  // penampang badan ditebalkan d ke luar (d negatif = menyusut ke dalam) untuk ruas y1..y2
  const selimut = (d, y1 = -9, y2 = 9) => loftY(ys.map((y, i) => [y, i]).filter(([y]) => y >= y1 && y <= y2).map(([y, i]) => [y, lingkar(32, 1, (c, s) => [(a[i] + d) * Math.sign(c) * Math.abs(c) ** e[i], (z0[i] + z1[i]) / 2 + ((z1[i] - z0[i]) / 2 + d) * Math.sign(s) * Math.abs(s) ** e[i]], Math.PI / 32)]));
  // tinggi kulit atas di titik (x, y) → benda luar menempel tepat di kulit
  const atas = (x, y) => {
    const i = Math.max(1, ys.findIndex(v => v >= y)), t = (y - ys[i - 1]) / (ys[i] - ys[i - 1]), m = L => L[i - 1] + (L[i] - L[i - 1]) * t;
    return (m(z0) + m(z1)) / 2 + ((m(z1) - m(z0)) / 2) * (1 - Math.min(1, Math.abs(x) / m(a)) ** (2 / m(e))) ** (m(e) / 2);
  };
  K.temp('badan', loftY(ys.map((y, i) => [y, potong(i)])));
  K.temp('garis', `${selimut(.008, -2.7, 2.7)} | cut(_badan)`);
  // kaca kokpit: kaca depan 2 bidang, kaca dagu, jendela pintu, jendela atap
  K.temp('kaca_depan', `${prismaX([[-3.56, 1.5], [-2.72, 1.56], [-2.42, 2.5], [-2.64, 2.68], [-4.2, 2.5], [-4.2, 1.5]], -1.3, 1.3)} | cut(${kotak(.09, 4, 3, 0, -3, 2)})`);
  K.temp('kaca_dagu', `${prismaX([[-3.94, .76], [-3.34, .5], [-3.26, .98], [-3.86, 1.16], [-4.2, 1.1], [-4.2, .76]], -1.3, 1.3)} | cut(${kotak(.62, 4, 3, 0, -3, 1)})`);
  K.temp('kaca_pintu', prismaX([[-2.58, 1.58], [-1.72, 1.58], [-1.72, 2.4], [-2.25, 2.4]], -1.4, 1.4));
  K.temp('kaca_atap', `${kotak(.62, .72, .5, -.42, -2.02, 2.84)} | add(${kotak(.62, .72, .5, .42, -2.02, 2.84)})`);
  K.temp('kaca', '_kaca_depan | add(_kaca_dagu) | add(_kaca_pintu)');
  // kabin: bukaan pintu tembus + rongga
  K.temp('kabin', `${kotak(4, 1.96, 1.92, 0, -.22, 1.7, .12)} | add(${selimut(-.05, -1.7, 2.3)} | intersect(${kotak(4, 2.75, 2.04, 0, .1, 1.72, .06)}))`);
  // kokpit berongga: penampang badan menyusut 5 cm dari hidung sampai kabin
  const dalam = ys.map((y, i) => [y, i]).filter(([y]) => y > -3.98 && y < -.95);
  dalam.push([-1.0, dalam[dalam.length - 1][1]]);
  K.temp('kokpit', loftY(dalam.map(([y, i]) => [y, lingkar(32, 1, (c, s) => [(a[i] - .05) * Math.sign(c) * Math.abs(c) ** e[i], (z0[i] + z1[i]) / 2 + ((z1[i] - z0[i]) / 2 - .05) * Math.sign(s) * Math.abs(s) ** e[i]], Math.PI / 32)])));
  K.temp('ruang', '_kabin | add(_kokpit)');
  // r_bukaa = separuh kiri hidung (kulit + kaca + pintu kokpit kiri) di atas lantai
  const BUKAKIRI = kotak(4, 3.2, 3, -2.06, -2.96, 2.26);
  K.kulit('badan', '_badan', ['_kaca', '_kaca_atap', '_ruang'], { bukaa: BUKAKIRI }, HJ);
  [['kaca', '_badan | intersect(_kaca) | cut(_ruang)'], ['kaca_atap', '_badan | intersect(_kaca_atap) | cut(_ruang)']].forEach(([n, b]) => {
    K.add(`r_bukaa_${n}`, `${b} | intersect(${BUKAKIRI})`, BENING);
    K.add(n, `${b} | cut(${BUKAKIRI})`, BENING);
  });
  // rangka jendela kokpit + garis pintu kokpit + wiper
  DUA.forEach(([s, sd]) => {
    K.add(`pintu_kokpit${sd}`, `_garis | intersect(${kotak(.6, .02, 1.7, s * 1.2, -1.5, 1.6)})`, GEL);
    K.add(`pintu_kokpit_gagang${sd}`, kotak(.03, .14, .035, s * 1.285, -1.68, 1.4), HITAM);
    K.add(`wiper${sd}`, pipa([[.3, -3.6], [.4, -3.4], [.5, -3.2]].map(([x, y]) => [s * x, y, atas(x, y) + .008]), .012), HITAM);
    // rel pintu geser atas & bawah
    K.add(`rel_atas${sd}`, `${kotak(.05, 4.1, .05, s * 1.2, .75, 2.72, .01)} | add(${gabung([-1.1, .4, 1.8].map(y => kotak(.12, .06, .04, s * 1.13, y, 2.71)))})`, GEL);
    K.add(`rel_bawah${sd}`, `${kotak(.06, 3.9, .05, s * 1.2, .72, .7, .01)} | add(${gabung([-1.1, .4, 1.8].map(y => kotak(.14, .06, .04, s * 1.13, y, .71)))})`, GEL);
    // pintu geser terbuka: kulit melengkung ikut badan, digeser ke belakang 2,02 m dan keluar 6 cm
    const id = `r_pintu${sd}`;
    const panel = `_badan | intersect(${kotak(.6, 1.98, 1.95, s * 1.3, -.22, 1.7)}) | cut(${selimut(-.045, -1.7, 2.3)})`;
    K.add(`${id}_daun`, `${panel} | cut(${kotak(1, .62, .62, s * 1.3, -.72, 2.0, .06)}) | cut(${kotak(1, .62, .62, s * 1.3, .28, 2.0, .06)}) | move${P(s * .08, 2.02, 0)}`, HJ);
    K.add(`${id}_kaca`, `_badan | intersect(${gabung([-.72, .28].map(y => kotak(1, .62, .62, s * 1.3, y, 2.0, .06)))}) | cut(${selimut(-.03, -1.7, 2.3)}) | move${P(s * .07, 2.02, 0)}`, BENING);
    K.add(`${id}_gagang`, `${kotak(.04, .05, .18, s * 1.395, .95, 1.42, .01)}`, HITAM);
    // dalam kabin: bangku kanvas menghadap keluar + rangka pipa
    K.add(`bangku${sd}`, `${kotak(.42, 1.7, .05, s * .42, .3, 1.155, .02)} | add(${kotak(.05, 1.7, .5, s * .2, .3, 1.475, .02)})`, KANVAS);
    K.ulang(`bangku_sabuk${sd}`, kotak(.44, .05, .06), deret(-.35, .95, 4).map(y => [s * .42, y, 1.153]), KANVAS_TUA);
    K.add(`bangku_rangka${sd}`, `${pipa([[s * .62, -.55, .74], [s * .62, -.55, 1.125], [s * .62, 1.15, 1.125], [s * .62, 1.15, .74]], .018)} | add(${pipa([[s * .22, -.55, .74], [s * .22, -.55, 1.735], [s * .22, 1.15, 1.735], [s * .22, 1.15, .74]], .018)})`, M('zinc', hex('#8b8f8c'), .5, .3));
    K.add(`pijakan${sd}`, `${kotak(.2, 1.5, .03, s * 1.32, -.4, .5, .01)} | add(${kotak(.05, .05, .12, s * 1.25, -.9, .55)}) | add(${kotak(.05, .05, .12, s * 1.25, .1, .55)})`, GEL);
    // senapan pintu di tiang ayun (part r_mg*): tiang dari lantai, lengan ke ambang pintu, dudukan garpu, dua gagang tegak, kotak peluru
    const mg = `r_mg${sd}`, pasang = q => `${q} | rot(0,0,${s * 90}) | move${P(s * 1.2, -.86, 1.74)}`;
    K.add(`mg_tiang${sd}`, `${bubut([[0, 0], [.1, 0], [.1, .02], [.045, .035], [.036, .08], [.032, .72], [0, .72]], 16)} | move${P(s * 1.0, -.86, .755)} | add(${pipa(lengkung([[s * 1.0, -.86, 1.45], [s * 1.02, -.86, 1.56], [s * 1.12, -.86, 1.62], [s * 1.2, -.86, 1.63]], 3), .026)}) | add(${silinder(.036, .06, s * 1.2, -.86, 1.63, 'z', 14)})`, HITAM);
    K.add(`mg_tiang_sokong${sd}`, pipa([[s * .98, -.86, 1.2], [s * .92, -.62, .78]], .016), HITAM);
    K.add(`${mg}_garpu`, pasang(`${silinder(.022, .08, 0, 0, -.06, 'z', 12)} | add(${kotak(.13, .06, .02, 0, 0, -.03, .004)}) | add(${kotak(.014, .06, .1, -.06, 0, .01)}) | add(${kotak(.014, .06, .1, .06, 0, .01)})`), BESI);
    K.add(`${mg}_badan`, pasang(`${kotak(.09, .42, .12, 0, .08, .03, .012)} | add(${kotak(.075, .2, .03, 0, .02, .1, .008)}) | add(${kotak(.03, .05, .05, 0, .24, .11, .006)})`), SENJATA);
    K.add(`${mg}_laras`, pasang(`${bubut([[0, 0], [.03, 0], [.03, .3], [.018, .32], [.018, .62], [.026, .63], [.026, .7], [0, .7]], 14)} | rot(90,0,0) | move(0,-0.11,0.035) | add(${kotak(.008, .012, .05, 0, -.74, .08)})`), SENJATA);
    K.add(`${mg}_gagang`, pasang(gabung([-.06, .06].map(x => pipa([[x * .6, .28, .06], [x, .335, .1], [x, .345, -.03], [x * .6, .28, -.01]], .014)))), HITAM);
    K.add(`${mg}_peti`, pasang(`${kotak(.11, .2, .16, -s * .125, .02, -.005, .012)} | add(${kotak(.12, .21, .022, -s * .125, .02, .075, .006)})`), CAT('#5f6440'));
    K.add(`${mg}_sabuk`, pasang(`${kotak(.05, .07, .014, -s * .062, .02, .094, 0, [0, s * 12, 0])}`), KUNINGAN);
    // ski pendarat: dua tabung melengkung + kaki lengkung
    K.add(`ski${sd}`, pipa(lengkung([[-2.95, .34], [-2.75, .16], [-2.45, .06], [-1.6, .055], [1.2, .055], [1.9, .055]], 4).map(([y, z]) => [s * 1.3, y, z]), .055), GEL);
    K.ulang(`ski_sepatu${sd}`, kotak(.13, .5, .03), [[s * 1.3, -1.6, .02], [s * 1.3, 1.1, .02]], BESI);
    K.add(`sirip_datar${sd}`, `${loftY([[5.3, [[s * .2, 2.0], [s * 1.35, 2.02], [s * 1.35, 2.06], [s * .2, 2.1]]], [5.95, [[s * .2, 2.04], [s * 1.35, 2.035], [s * 1.35, 2.05], [s * .2, 2.06]]]].map(([y, q]) => [y, s > 0 ? q : q.slice().reverse()]))}`, HJ);
    K.add(`lampu_navigasi${sd}`, bola(.035, .05, .035, s * 1.09, -1.8, .74, 10), s > 0 ? LAMPU_MERAH : M('skyglass', hex('#3f9a5a'), .3));
    // panel badan belakang: kisi & tutup
    K.add(`panel${sd}`, `_garis | intersect(${kotak(.8, .02, 1.9, s * 1.2, 2.5, 1.7)})`, GEL);
    K.ulang(`kisi_mesin${sd}`, kotak(.05, .06, .26, 0, 0, 0, 0, [0, s * 14, 0]), deret(.55, 1.45, 8).map(y => [s * .565, y, 3.19]), HITAM);
  });
  [-1.55, 1.05].forEach((y, i) => K.add(`kaki${i}`, pipa(lengkung([[-1.3, .06], [-1.12, .36], [-.7, .56], [0, .62], [.7, .56], [1.12, .36], [1.3, .06]], 3).map(([x, z]) => [x, y, z]), .05), GEL));
  // lantai & dinding kabin gelap, tiang girboks, peti amunisi di lantai
  K.add('lantai', `${kotak(2.6, 2.86, .06, 0, .08, .73)} | intersect(${selimut(-.004, -1.7, 2.3)})`, GEL);
  K.ulang('lantai_rusuk', kotak(2.18, .04, .02), deret(-1.1, 1.3, 9).map(y => [0, y, .765]), M('zinc', hex('#7a7e78'), .5, .3));
  K.add('tiang_girboks', `${kotak(.34, .9, 2.02, 0, .78, 1.75, .04)}`, GEL);
  K.add('lantai_kokpit', `${kotak(3, 2.0, .05, 0, -2.36, .735)} | intersect(_kokpit)`, GEL);
  DUA.forEach(([s, sd]) => K.taruh(`kursi${sd}`, [s * .5, -2.02, 1.18], 0, kursi({ h: .42, tb: .08, w: .5, d: .46, sandar: .62, miring: -7, kaki: 'kotak', bahan: KANVAS_TUA, sabuk: true })));
  // selubung mesin di atap + lubang isap + pipa buang + kerucut tiang rotor
  const mesin = (y, w, z) => [y, cr([[-w, 2.72], [w, 2.72], [w * 1.02, z - .22], [w * .8, z - .04], [0, z], [-w * .8, z - .04], [-w * 1.02, z - .22]], 3, true)];
  K.add('selubung', loftY([mesin(-.85, .3, 3.05), mesin(-.6, .44, 3.25), mesin(-.1, .52, 3.41), mesin(.4, .56, 3.45), mesin(1.6, .54, 3.41), mesin(2.4, .42, 3.24), mesin(2.85, .32, 3.02)]), HJ);
  K.add('selubung_garis', `${kotak(1.2, .02, .5, 0, .42, 3.0)} | intersect(${prismaY(cr([[-.57, 2.6], [.57, 2.6], [.585, 2.98], [.46, 3.16], [0, 3.195], [-.46, 3.16], [-.585, 2.98]], 3, true), .3, .5)}) | move(0,0,0.27)`, GEL);
  K.add('isap', `${kotak(.9, .06, .26, 0, -.42, 3.27, .02, [-24, 0, 0])}`, HITAM);
  K.add('pipa_buang', `${bubut([[.2, 0], [.235, 0], [.225, .62], [.2, .62], [.2, 0]], 24)} | rot(-78,0,0) | move(0,2.55,3.2)`, BAJA_TUA);
  K.add('pipa_buang_dalam', `cyl(0.2,0.05,segs=20,axis=y) | move(0,2.72,3.23)`, HITAM);
  K.add('kerucut', `${bubut([[0, 0], [.34, 0], [.2, .22], [.12, .3], [0, .3]], 24)} | move(0,-0.1,3.37)`, HJ2);
  K.add('tiang_rotor', silinder(.06, .5, 0, -.1, 3.85, 'z', 14), BESI);
  // rotor utama (part): naf, 2 bilah ber-kelopak sedikit terkulai, batang penyeimbang
  const YR = -.1, ZR = 4.13;
  K.add('r_rotor_naf', `${kotak(.26, .9, .13, 0, YR, ZR, .03)} | add(${silinder(.13, .2, 0, YR, ZR, 'z', 18)}) | add(${silinder(.05, .34, 0, YR, ZR + .1, 'z', 12)})`, BESI);
  [-1, 1].forEach(s => {
    const y = t => YR + s * t, st = [[.4, 0], [2.6, -.01], [5.0, -.09], [7.2, -.24]];
    const bilah = st.map(([t, d]) => [y(t), [[-.265, ZR + d - .012], [.12, ZR + d - .035], [.265, ZR + d], [.12, ZR + d + .035], [-.265, ZR + d + .012]]]);
    K.add('r_rotor_bilah', loftY(bilah), CAT('#3b3e3a', .6));
    K.add('r_rotor_ujung', loftY([[y(6.95), bilah[3][1].map(([x, z]) => [x * 1.02, z + .025])], [y(7.22), bilah[3][1].map(([x, z]) => [x * 1.02, z])]].map(([yy, q]) => [yy, q])), M('paint', hex('#c9a23c'), .6));
    K.add('r_rotor_kelopak', `${kotak(.32, .62, .05, 0, y(.72), ZR, .012)}`, BESI);
    K.add('r_rotor_penyeimbang', `${pipa([[0, YR, ZR + .24], [s * 1.35, YR, ZR + .24]], .018)} | add(${bola(.07, .07, .07, s * 1.35, YR, ZR + .24, 14)})`, BESI);
    K.add('r_rotor_batang', `${pipa([[s * .16, YR + s * .1, 3.69], [s * .2, YR + s * .22, ZR - .03]], .014)} | add(${pipa([[s * .3, YR, ZR + .24], [s * .12, YR + s * .3, ZR + .06]], .012)})`, BESI);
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
  K.add('lampu_suar', bola(.07, .07, .08, 0, 1.95, 3.39, 14), LAMPU_MERAH);
  K.add('lampu_darat', `${bubutY([[0, -.06], [.08, -.05], [.1, .02], [0, .02]], 0, -3.3, .6, 16)} | rot(0,0,0)`, LAMPU);
  K.add('pitot', `${pipa([[.38, -3.9, 1.5], [.38, -4.35, 1.5]], .014)} | add(${pipa([[-.38, -3.9, 1.5], [-.38, -4.35, 1.5]], .014)})`, BESI);
  K.add('antena', `${pipa([[0, -1.1, 2.92], [0, -.95, 3.5]], .012)} | add(${kotak(.03, .3, .22, 0, 4.4, 1.5, .01)})`, HITAM);
  K.pindah('bukaa', /^(wiperl|pintu_kokpitl|pintu_kokpit_gagangl)/);
  return K.baris;
};
ASET['heli-angkut-68-dalam'] = () => {
  const K = new Rakit('heli-angkut-68'), LT = .76, ALU = M('zinc', hex('#8b8f8c'), .5, .3), GEL = CAT('#3d4034', .8);
  // panel depan: badan berpelindung silau, 2 kelompok jam kiri-kanan + tengah
  K.add('panel_badan', `${prismaX([[-3.2, 1.2], [-3.2, 1.5], [-2.88, 1.53], [-2.9, 1.48], [-3.0, 1.46], [-2.96, 1.1], [-3.04, 1.06]], -.8, .8)}`, HITAM);
  const jam6 = (x0, a) => [[x0 - .13, .085, .055, a], [x0, .085, .055, a + 70], [x0 + .13, .085, .055, a - 60], [x0 - .13, -.045, .055, a + 120], [x0, -.045, .055, a + 20], [x0 + .13, -.045, .055, a - 100]];
  K.taruh('panel', [0, -2.945, 1.29], 0, papanJarum(1.52, .32, [...jam6(.5, 0), ...jam6(-.5, 25), [-.17, .1, .036, 40], [-.08, .1, .036, 10], [.01, .1, .036, -30], [.1, .1, .036, 60], [.19, .1, .036, -10], [-.17, .01, .036, -50], [-.08, .01, .036, 30], [.01, .01, .036, 80], [.1, .01, .036, 0], [.19, .01, .036, 20]], { sakelar: deret(-.18, .18, 7).map(x => [x, -.075]), lampu: deret(-.15, .15, 5).map(x => [x, -.125]) }));
  // konsol tengah: radio, kenop, tuas kecil
  K.add('konsol', `${prismaX([[-2.96, LT], [-2.96, 1.16], [-2.55, 1.1], [-1.75, 1.1], [-1.75, LT]], -.15, .15)}`, GEL);
  K.ulang('konsol_muka', kotak(.26, .2, .012, 0, 0, 0, .003), [-2.42, -2.19, -1.96].map(y => [0, y, 1.104]), HITAM);
  K.ulang('konsol_kenop', `${silinder(.018, .022, 0, 0, .01, 'z', 10)}`, [-2.42, -2.19, -1.96].flatMap(y => [[-.085, y - .04, 1.11], [0, y - .04, 1.11], [.085, y - .04, 1.11]]), KROM);
  K.ulang('konsol_jendela', kotak(.2, .035, .006), [-2.42, -2.19, -1.96].map(y => [0, y + .05, 1.111]), MUKA_JAM);
  // panel atas: sakelar berbaris menghadap ke bawah
  K.add('panel_atas', `${kotak(.34, .74, .06, 0, -2.0, 2.63, .012)} | add(${kotak(.06, .05, .14, 0, -2.25, 2.67)}) | add(${kotak(.06, .05, .22, 0, -1.75, 2.72)})`, HITAM);
  K.ulang('panel_atas_sakelar', `${silinder(.012, .012, 0, 0, 0, 'z', 8)} | add(${silinder(.005, .035, 0, .006, -.02, 'z', 6)})`, deret(-2.28, -1.74, 6).flatMap(y => deret(-.12, .12, 4).map(x => [x, y, 2.596])), KROM);
  K.ulang('panel_atas_lampu', bola(.012, .012, .01), [-.06, .06].map(x => [x, -2.33, 2.598]), LAMPU_MERAH);
  DUA.forEach(([s, sd]) => {
    // tuas kendali di antara lutut, tuas angkat di sisi kiri tiap kursi, pedal
    K.add(`tongkat${sd}`, pipa(lengkung([[s * .5, -2.42, LT], [s * .5, -2.5, LT + .22], [s * .5, -2.42, LT + .46]], 3), .015), HITAM);
    K.add(`tongkat_gagang${sd}`, `${prismaX([[-2.45, LT + .44], [-2.4, LT + .43], [-2.385, LT + .58], [-2.42, LT + .61], [-2.455, LT + .58]], s * .5 - .02, s * .5 + .02)} | bevel(sharp,0.008)`, HITAM);
    K.add(`tongkat_tombol${sd}`, `${silinder(.009, .012, s * .5, -2.42, LT + .612, 'z', 8)}`, MERAH);
    K.add(`tongkat_sepatu${sd}`, `${bubut([[0, 0], [.07, 0], [.05, .05], [.02, .09], [0, .09]], 12)} | move${P(s * .5, -2.42, LT)}`, KARET);
    const xk = s * .5 - .33;
    K.add(`angkat${sd}`, `${pipa([[xk, -1.8, LT + .06], [xk, -2.3, LT + .33]], .018)} | add(${kotak(.05, .1, .08, xk, -1.8, LT + .04, .01)})`, HITAM);
    K.add(`angkat_gagang${sd}`, `${pipa([[xk, -2.2, LT + .276], [xk, -2.34, LT + .352]], .026)}`, KARET);
    K.taruh(`pedal${sd}`, [s * .5, -2.72, LT], 0, pedal(2, .2));
    // alat dengar bergantung di sandaran + peta/papan lutut di pintu
    K.taruh(`dengar${sd}`, [s * .84, -1.4, 2.0], s * 90, alatDengar(), .95);
    K.add(`dengar_kait${sd}`, `${pipa([[s * .84, -1.4, 2.0], [s * .84, -1.4, 2.12], [s * 1.02, -1.4, 2.16]], .008)}`, BESI);
  });
  K.add('kompas', `${bola(.045, .045, .05, 0, -2.98, 1.6, 14)} | add(${silinder(.012, .08, 0, -2.99, 1.54, 'z', 8)})`, HITAM);
  K.add('kompas_muka', `${silinder(.03, .006, 0, -2.934, 1.6, 'y', 14)}`, MUKA_JAM);
  K.taruh('peta', [0, -1.86, 1.113], 0, peta(.24, .18));
  // kabin: lantai berpola titik, sabuk pengaman bangku, jaring bagasi di dinding belakang, tas medis, pemadam, kaleng peluru
  K.ulang('lantai_titik', `cyl(0.022,0.008,segs=8)`, deret(-1.0, 1.35, 9).flatMap((y, i) => deret(-1.0, 1.0, 9).map(x => [x + (i % 2 ? .06 : -.06), y, LT + .003])), ALU);
  K.ulang('lantai_cincin', 'torus(0.03,0.008,segs=10,rings=5)', [[-.95, -.45], [.95, -.45], [-.95, .3], [.95, .3]].map(([x, y]) => [x, y, LT + .008]), BESI);
  DUA.forEach(([s, sd]) => {
    K.ulang(`sabuk${sd}`, `${kotak(.05, .012, .4, s * .245, -.13, .24)} | add(${kotak(.05, .012, .4, s * .245, .13, .24)}) | add(${kotak(.3, .045, .012, s * .4, -.13, .012, 0, [0, 0, s * 14])}) | add(${kotak(.3, .045, .012, s * .4, .13, .012, 0, [0, 0, s * -14])})`, [-.2, .55].map(y => [0, y, 1.183]), KAIN_PUTIH);
    K.ulang(`sabuk_gesper${sd}`, `${kotak(.05, .08, .02, 0, 0, 0, .005)}`, [-.2, .55].map(y => [s * .55, y, 1.2]), KROM);
    K.taruh(`peluru${sd}`, [s * .92, 1.26, LT], 0, petiPeluru(s < 0));
    K.ulang(`tali_gantung${sd}`, pipa(lengkung([[0, -.05, 0], [0, -.03, -.13], [0, .03, -.13], [0, .05, 0]], 2), .009), [-.75, 0, .7].map(y => [s * .72, y, 2.735]), KAIN_PUTIH);
  });
  K.add('dinding_belakang', `${prismaY(lingkar(32, 1, (c, s) => [1.24 * Math.sign(c) * Math.abs(c) ** .5, Math.min(2.735, Math.max(.76, 1.705 + 1.17 * Math.sign(s) * Math.abs(s) ** .5))], Math.PI / 32), 1.456, 1.468)}`, GEL);
  K.ulang('dinding_jahitan', kotak(.02, .02, 1.94), deret(-.96, .96, 7).map(x => [x, 1.452, 1.74]), ALU);
  K.ulang('dinding_jahitan_datar', kotak(2.1, .02, .02), [1.1, 1.5, 1.95, 2.4].map(z => [0, 1.452, z]), ALU);
  K.taruh('tas_medis', [-.45, 1.375, 1.46], 0, L => { tasMedis()(L); L.add('kait', kotak(.36, .16, .02, 0, 0, -.008), ALU); });
  K.taruh('pemadam', [.42, 1.385, 1.45], 180, pemadam());
  K.taruh('botol', [.68, 1.4, 1.85], 0, botolAir());
  K.taruh('selimut', [.72, 1.3, LT], 0, selimutLipat(.2, .26));
  K.taruh('lampu', [0, -.55, 2.735], 0, lampuKabin(), .9);
  return K.baris;
};

/* ---------- 14. TANK BANGKAI (tank sedang terbakar) ----------
   Ukuran sama dengan tank-sedang-44. Statis, tanpa part. Menara terangkat & miring, laras terkulai, rantai sisi +x lepas menjulur di tanah,
   2 roda hilang (satu tergeletak), lambung berlubang + geladak mesin robek, palka terbuka, warna karat + jelaga + sisa cat. */
BUKA['tank-bangkai'] = ['bukaa'];
TITIK['tank-bangkai'] = { duduk: [], berdiri: [], kamera: [[.2, 1.72, -1.05, -.35, 1.3, 1.6], [2.6, 2.1, -1.4, .2, 1.45, -.45]] };
ASET['tank-bangkai'] = () => {
  const K = new Rakit('tank-bangkai');
  const KR = M('rust', hex('#84583c'), .95), KR2 = M('rust', hex('#6b4733'), .95), JELAGA = M('black', hex('#2c2826'), .95), SISA = CAT('#69664a', .9), BK = M('rust', hex('#57473c'), .9, .2);
  lambungSedang(K, KR, KR2, { rongsok: true, baja: BK, karet: JELAGA });
  // lambung atas berongga: dipotong lubang robek, lubang tembus, bukaan cincin menara, geladak mesin menganga
  const samping = [[-2.6, 1.13], [-1.78, 1.97], [1.35, 1.97], [2.72, 1.84], [2.84, 1.06], [2.4, 1.06], [-2.5, 1.06]];
  const dalam = [[-2.38, 1.12], [-1.72, 1.9], [1.35, 1.9], [2.62, 1.78], [2.7, 1.0], [-2.38, 1.0]];
  const robek = (n, ry, rz, acak) => lingkar(n, 1, (c, s, t, i) => [ry * c * acak[i % acak.length], rz * s * acak[(i * 3 + 1) % acak.length]]);
  const besar = robek(13, .52, .33, [1, .62, 1.12, .8, 1.05, .55, .92]).map(([y, z]) => [y + .55, z + 1.52]);
  const geladak = robek(12, .55, .52, [1, .7, 1.1, .85, .6, 1.05]).map(([x, y]) => [x - .1, y + 1.82]);
  K.temp('atas', `${prismaX(samping, -1.33, 1.33)} | cut(${prismaX(dalam, -1.27, 1.27)}) | cut(${prismaX(besar, .9, 1.6)}) | cut(${prismaZ(geladak, 1.6, 2.4)}) | cut(cyl(0.9,1,segs=32) | move(0,-0.3,2.0)) | cut(${silinder(.07, .8, -.95, -2.1, 1.55, 'y', 12)}) | cut(${silinder(.065, .6, 1.3, -1.35, 1.5, 'x', 12)})`);
  const BKR = `${kotak(3, 5.25, 2, -1.52, -.075, 2.13)}`;
  K.add('r_bukaa_lambung_atas', `_atas | intersect(${BKR})`, KR);
  K.add('lambung_atas', `_atas | cut(${BKR})`, KR);
  const bercak = (n, titik, bahan) => [['r_bukaa_' + n, 'intersect'], [n, 'cut']].forEach(([m, op]) => K.add(m, `_atas | intersect(${prismaX(cr(titik, 3, true), -2, 2)}) | ${op}(${BKR}) | scale(1.003,1,1.002)`, bahan));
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
  K.pindah('bukaa', /^(lubang_a|pelat_geladak|lampul|bola_mg|palka_awak_terbuka|palka_engsell)/);
  // roda copot & serpihan di tanah
  K.add('roda_copot', `${bubut([[0, -.09], [.05, -.1], [.21, -.1], [.25, -.08], [.25, .08], [.21, .1], [.19, .04], [.09, .05], [.06, .11], [0, .11]], 24)} | rot(8,0,0) | move(2.05,0.6,0.13)`, KR2);
  K.ulang('serpihan', `extrude2d([(-0.16,-0.1),(0.12,-0.14),(0.2,0.05),(0.02,0.16),(-0.14,0.08)], z0=0, z1=0.018)`, [[1.95, -1.1, .02], [2.2, 1.6, .01], [-1.9, 1.9, .01], [.5, 3.5, .01], [-1.8, -2.4, .02]], KR2, [[8, 0, 20], [0, -7, 110], [5, 4, 200], [0, 9, 300], [-8, 0, 60]]);
  K.add('pelat_jatuh', `${kotak(.9, .55, .03, 1.95, -.2, .16, .005, [0, 22, 14])}`, KR);
  K.add('spatbor_copot', prismaX(pita(cr([[-.3, 0], [-.1, .16], [.15, .2], [.4, .16]], 3), .02), -.2, .2) + ' | rot(0,0,35) | move(-1.75,-3.1,0.02)', KR);
  return K.baris;
};

ASET['tank-bangkai-dalam'] = () => {
  const K = new Rakit('tank-bangkai');
  const KR = M('rust', hex('#84583c'), .95), KR2 = M('rust', hex('#6b4733'), .95), JELAGA = M('black', hex('#2c2826'), .95), ABU = M('plaster', hex('#4b4641'), 1), BK = M('rust', hex('#57473c'), .9, .2);
  const LT = 1.127;
  // jok tinggal rangka + pegas ulir
  const jokHangus = L => {
    L.add('rangka', `${pipa([[-.2, -.2, .16], [.2, -.2, .16], [.2, .2, .16], [-.2, .2, .16], [-.2, -.2, .16]], .014)} | add(${pipa([[-.18, .2, .16], [-.16, .27, .56], [.18, .3, .54], [.2, .2, .16]], .014)}) | add(${pipa([[-.17, .24, .36], [.19, .255, .35]], .011)})`, KR2);
    L.add('kaki', DUA.flatMap(([s]) => [-.18, .18].map(y => pipa([[s * .18, y, .16], [s * .2, y, 0]], .012))).join(' | add(') + ')))', KR2);
    L.ulang('pegas', 'torus(0.042,0.007,segs=10,rings=4)', [-.12, 0, .12].flatMap((x, i) => [-.1, .06].flatMap((y, j) => [0, 1, 2].map(k => [x + ((i + j) % 2) * .012 * k, y, .1 + k * .034]))), KR);
  };
  K.taruh('jok_sopir', [.5, -1.32, LT], 0, jokHangus);
  K.taruh('jok_kiri', [-.5, -1.3, LT], 14, jokHangus);
  K.taruh('jok_jatuh', [-.55, .35, LT], 118, jokHangus);
  // tuas kemudi bengkok, kotak persneling, panel berlubang dengan kabel terurai
  K.add('tuas', `${pipa(lengkung([[.38, -1.78, LT], [.38, -1.72, LT + .2], [.42, -1.6, LT + .4]], 3), .015)} | add(${pipa(lengkung([[.62, -1.78, LT], [.62, -1.76, LT + .18], [.55, -1.68, LT + .33]], 3), .015)})`, KR2);
  K.taruh('gigi', [0, -1.72, LT], 0, L => { persneling(.42, .5, .34)(L); L.isi.forEach(q => (q.bahan = JELAGA)); });
  K.add('panel', `${kotak(.5, .025, .2, .5, -2.03, 1.42, .006, [0, 7, 0])} | cut(${silinder(.05, .2, .36, -2.03, 1.44, 'y', 14)}) | cut(${silinder(.05, .2, .5, -2.03, 1.42, 'y', 14)}) | cut(${silinder(.035, .2, .63, -2.03, 1.41, 'y', 12)})`, KR2);
  K.add('panel_kaki', `${pipa([[.3, -2.04, 1.36], [.3, -2.06, LT]], .012)} | add(${pipa([[.7, -2.04, 1.34], [.7, -2.06, LT]], .012)})`, KR2);
  [[.36, .1, 0], [.5, -.05, .06], [.63, .06, -.04]].forEach(([x, dx, dy]) => K.add('panel_kabel', pipa(lengkung([[x, -2.0, 1.42], [x + dx * .5, -1.9 + dy, 1.32], [x + dx, -1.86 + dy, 1.18]], 3), .008), JELAGA));
  // sungsang meriam jatuh miring di bawah lubang menara, roda putar, selongsong
  K.taruh('sungsang', [.05, -.28, LT + .15], -28, L => {
    L.add('blok', `${kotak(.26, .34, .26, 0, .1, 0, .02)} | cut(${kotak(.12, .5, .14, 0, .2, .02)}) | add(${bubutY([[0, 0], [.11, 0], [.1, .36], [.075, .4], [.075, .9], [.045, .9], [.045, .7], [0, .7]], 0, -.06, 0, 18)})`, BK);
    L.add('pelindung', `${kotak(.02, .5, .2, -.21, .42, .0, .004)} | add(${kotak(.02, .42, .17, .21, .38, .0, .004)}) | add(${kotak(.44, .02, .13, 0, .66, -.02, .004)})`, KR);
    L.add('engkol', `${pipa([[.13, .12, .08], [.2, .14, .12], [.22, .2, .24]], .013)}`, KR2);
  });
  K.taruh('roda_putar', [.62, -.42, LT + .03], 40, L => L.add('roda', `torus(0.13,0.013,segs=18,rings=5) | add(${kotak(.25, .022, .015)}) | add(${kotak(.022, .25, .015)}) | add(${silinder(.035, .05)}) | rot(12,-8,0)`, KR2));
  // rak peluru kosong di dinding kanan & kiri: pelat berlubang, sebagian roboh
  const rak = L => {
    L.add('pelat', `${kotak(.66, .02, .42, 0, 0, .23, .004)} | ${[-.22, 0, .22].flatMap(x => [.13, .32].map(z => `cut(${silinder(.066, .2, x, 0, z, 'y', 12)})`)).join(' | ')}`, KR2);
    L.add('pelat_b', `${kotak(.66, .02, .42, 0, .26, .23, .004)} | ${[-.22, 0, .22].flatMap(x => [.13, .32].map(z => `cut(${silinder(.066, .2, x, .26, z, 'y', 12)})`)).join(' | ')}`, KR);
    L.add('siku', DUA.map(([s]) => kotak(.03, .28, .03, s * .315, .13, .035)).join(' | add(') + ')', KR2);
  };
  K.taruh('rak_kiri', [-.82, -.62, LT], 90, rak);
  K.taruh('rak_belakang', [.35, .86, LT], 4, rak);
  K.ulang('selongsong', bubut([[0, 0], [.052, 0], [.052, .012], [.046, .02], [.043, .36], [.036, .36], [.038, .03], [0, .03]], 10) + ' | rot(90,0,0)', [[-.2, .55, LT + .055], [.02, .72, LT + .055], [-.62, -.25, LT + .055], [.32, .36, LT + .055]], BK, [[0, 0, 20], [0, 0, 75], [0, 0, 130], [0, 0, -40]]);
  // kabel putus menggantung dari geladak, tumpukan abu
  [[-.85, -.95, .5], [-.3, .72, .62], [.75, 1.0, .5], [.95, -.8, .56]].forEach(([x, y, h], i) => K.add('kabel', pipa(lengkung([[x, y, 1.9], [x + .05, y + .04, 1.9 - h * .4], [x - .04, y + .1, 1.9 - h * .75], [x + .06, y + .06, 1.9 - h]], 3), .009 + (i % 2) * .004), JELAGA));
  K.ulang('abu', `${bola(.34, .26, .07, 0, 0, 0, 12)} | cut(${kotak(1, 1, .2, 0, 0, -.1)})`, [[-.35, .95, LT], [.75, .1, LT], [-.8, -1.8, LT], [.15, -.95, LT]], ABU, [[0, 0, 0], [0, 0, 70], [0, 0, 140], [0, 0, 30]]);
  K.taruh('radio', [-.75, 1.0, LT], 200, L => {
    L.add('kotak', `${kotak(.44, .24, .26, 0, 0, .13, .01, [0, 0, 0])} | cut(${kotak(.38, .2, .2, 0, .05, .14)})`, KR2);
    L.add('isi', `${kotak(.3, .05, .1, 0, -.03, .09)} | add(${silinder(.035, .09, -.1, .03, .09, 'z', 10)}) | add(${silinder(.03, .08, .08, .03, .08, 'z', 10)})`, JELAGA);
  });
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
BUKA['truk-bangkai'] = [];
TITIK['truk-bangkai'] = { duduk: [], berdiri: [], kamera: [[1.75, 1.75, .75, .05, 1.15, .95], [.62, 1.75, -2.1, -.3, 1.1, .2]] };
ASET['truk-bangkai'] = () => {
  const K = new Rakit('truk-bangkai');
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
  // kap terlempar: lembar bengkok tergeletak di tanah, jauh dari roda
  K.add('kap_copot', `${prismaX(pita(cr([[-.55, 0], [-.4, .1], [0, .15], [.4, .08], [.6, .0]], 3), .018), -.5, .5)} | rot(4,-3,62) | move${P(2.15, -2.9, TURUN + .03)}`, KR);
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
  const busur = (y, bengkok, geser) => pipa(lengkung([[-1.07, ZB], [-1.08, ZB + .9], [-.95, ZB + 1.3], [-.5, ZB + 1.55 - bengkok], [0, ZB + 1.6 - bengkok * 1.6], [.5, ZB + 1.55 - bengkok], [.95, ZB + 1.3 - bengkok * .4], [1.08, ZB + .9], [1.07, ZB]], 3).map(([x, z]) => [x + geser * (z - ZB) * .4, y + geser * (z - ZB) * .5, z]), .022);
  [[-.35, 0, 0], [.55, .22, .25], [1.5, .1, -.2], [2.4, .42, .5], [3.2, .05, .15]].forEach(([y, b, d]) => K.add('busur', busur(y, b, d), KR));
  K.add('kanvas_sobek', `${prismaY(pita(cr([[-1.1, ZB + .7], [-1.09, ZB + .95], [-.98, ZB + 1.3], [-.6, ZB + 1.54], [-.2, ZB + 1.59]], 3), -.012), -.4, .1)} | cut(${prismaX([[.2, 1.5], [.2, 3], [-.05, 2.6], [.02, 2.4], [-.2, 2.25], [-.08, 2.05], [-.25, 1.5]], -2, 2)})`, M('canvas', hex('#4a4336'), .95));
  K.add('tangki', `${prismaY(rrect(.17, .19, .06, .06, 4).map(([x, z]) => [x + .86, z + .8]), -.25, .62)} | cut(${bola(.16, .2, .14, 1.04, .1, .9, 12)})`, KR2);
  K.add('kanopi_jelaga', `_kabin | cut(_rongga) | cut(_jendela) | cut(_lubang_pintu) | intersect(${prismaX(cr([[-1.5, 1.7], [-1.2, 1.9], [-1.0, 2.5], [-.4, 2.5], [-.4, 1.6], [-.8, 1.5]], 3, true), -1.3, 1.3)}) | scale(1.004,1,1.003)`, JELAGA);
  K.geser(0, 0, -TURUN);
  // di tanah (tanpa geser): pelek lepas, sisa ban meleleh, serpihan
  K.add('pelek_lepas', `${bubut([[0, -.03], [.2, -.03], [.225, -.09], [.278, -.09], [.278, .09], [.24, .09], [.21, .02], [.12, .04], [.1, .08], [0, .08]], 26)} | rot(6,-4,0) | move(1.55,1.55,0.12)`, KR);
  K.ulang('kawat_ban', 'torus(0.33,0.012,segs=26,rings=5) | scale(1,0.85,1)', [[1.5, 1.6, .02], [-1.55, 2.3, .02], [-1.5, 2.36, .035]], JELAGA);
  K.ulang('serpihan', 'extrude2d([(-0.14,-0.09),(0.1,-0.13),(0.19,0.05),(0.02,0.14),(-0.13,0.07)], z0=0, z1=0.014)', [[1.7, -.4, .01], [-1.7, .6, .01], [.3, 3.75, .01], [1.35, 3.2, .015], [-1.4, -3.2, .01]], KR2, [[6, 0, 15], [0, 6, 100], [0, -5, 210], [7, 0, 290], [-6, 0, 50]]);
  return K.baris;
};

ASET['truk-bangkai-dalam'] = () => {
  const K = new Rakit('truk-bangkai'), T = .46 - .278, LT = 1.01, LB = 1.198;
  const KR = M('rust', hex('#875a3d'), .95), KR2 = M('rust', hex('#6a4a37'), .95), JELAGA = M('black', hex('#2c2826'), .95), ABU = M('plaster', hex('#4b4641'), 1), ARANG = M('planks', hex('#3a302a'), .95);
  // kabin: dasbor tinggal pelat berlubang, kabel terurai, pedal, tuas bengkok, rangka jok kedua, abu
  K.add('dasbor', `${prismaX([[-1.36, 1.68], [-1.19, 1.66], [-1.18, 1.5], [-1.2, 1.5], [-1.21, 1.64], [-1.36, 1.66]], -.86, .86)} | cut(${silinder(.055, .2, .3, -1.19, 1.58, 'y', 14)}) | cut(${silinder(.055, .2, .45, -1.19, 1.58, 'y', 14)}) | cut(${silinder(.055, .2, .6, -1.19, 1.58, 'y', 14)}) | cut(${kotak(.36, .2, .09, -.42, -1.19, 1.58)})`, KR2);
  [[.3, -.06, .3], [.45, .05, .36], [.6, .02, .26], [-.3, .04, .3]].forEach(([x, dx, h]) => K.add('kabel', pipa(lengkung([[x, -1.22, 1.58], [x + dx, -1.13, 1.55 - h * .4], [x - dx, -1.12, 1.55 - h]], 3), .008), JELAGA));
  K.taruh('pedal', [.45, -1.2, LT], 0, L => { pedal(3, .13)(L); L.isi.forEach(q => (q.bahan = KR2)); });
  K.add('tuas', `${pipa(lengkung([[.02, -1.08, LT], [.03, -1.02, LT + .2], [.1, -.98, LT + .38]], 3), .013)} | add(${bola(.026, .026, .028, .1, -.98, LT + .39, 8)}) | add(${pipa(lengkung([[-.08, -1.06, LT], [-.1, -1.04, LT + .16], [-.18, -1.0, LT + .25]], 3), .012)})`, KR2);
  K.ulang('abu', `${bola(.32, .22, .06, 0, 0, 0, 12)} | cut(${kotak(1, 1, .2, 0, 0, -.1)})`, [[-.5, -1.0, LT], [.3, -.8, LT], [-.66, .3, LB], [-.15, 2.6, LB], [.4, .4, LB]], ABU, [[0, 0, 0], [0, 0, 60], [0, 0, 100], [0, 0, 10], [0, 0, 150]]);
  // bak: rangka bangku lipat, peti gosong menganga, jeriken pecah, kerangka helm, drum berkarat, senapan hangus
  DUA.forEach(([s, sd]) => {
    K.ulang(`bangku_rangka${sd}`, `${pipa([[s * .62, 0, .33], [s * 1.02, 0, .33]], .013)} | add(${pipa([[s * .66, 0, .33], [s * .66, 0, 0]], .013)}) | add(${pipa([[s * .66, 0, .07], [s * .98, 0, .3]], .009)})`, (s < 0 ? [.2, 1.1, 2.0, 2.9] : [.1, .8]).map(y => [0, y, LB]), KR2);
  });
  K.add('bangku_sisa', `${kotak(.08, 1.7, .024, -.7, 1.1, LB + .355, .004, [0, 3, 2])} | add(${kotak(.08, .9, .024, -.86, .7, LB + .355, .004)})`, ARANG);
  K.taruh('peti', [-.35, -.05, LB], 12, L => {
    L.add('badan', `${kotak(.6, .4, .3, 0, 0, .15, .004)} | cut(${kotak(.55, .35, .3, 0, 0, .18)}) | cut(${kotak(.3, .3, .2, .3, .2, .3, 0, [0, 30, 20])})`, ARANG);
    L.add('tutup', `${kotak(.6, .4, .025, 0, 0, 0, .004)} | rot(62,0,8) | move(0.02,0.36,0.19)`, ARANG);
  });
  K.ulang('kaleng', `${kotak(.15, .3, .18, 0, 0, .09, .008)} | cut(${kotak(.13, .28, .18, 0, 0, .105)})`, [[-.86, 1.45, LB], [-.84, 2.4, LB]], KR2, [[0, 0, 8], [0, 0, -24]]);
  K.add('drum', `${bubut([[0, -.36], [.24, -.36], [.25, -.33], [.24, -.3], [.24, -.12], [.252, -.1], [.24, -.08], [.24, .1], [.252, .12], [.24, .14], [.24, .3], [.25, .33], [.24, .36], [.22, .36], [.22, -.3], [0, -.3]], 22)} | rot(90,0,0) | rot(0,0,24) | move${P(.12, 1.55, LB + .25)}`, KR);
  K.add('senapan_hangus', `${silinder(.011, .8, 0, 0, 0, 'y', 8)} | add(${kotak(.035, .3, .04, 0, .5, 0, .006)}) | add(${pipa([[0, .5, -.02], [0, .54, -.06], [0, .6, -.02]], .006)}) | rot(0,0,38) | move${P(-.45, 2.05, LB + .03)}`, KR2);
  K.ulang('helm', `${bola(.14, .16, .13, 0, 0, 0, 16)} | cut(${bola(.128, .148, .118, 0, 0, -.004, 16)}) | cut(${kotak(1, 1, 1, 0, 0, -.5)})`, [[.42, 2.45, LB + .02], [-.2, 3.0, LB + .02]], KR2, [[-24, 0, 30], [0, 18, 0]]);
  K.geser(0, 0, -T);
  return K.baris;
};

/* =====================================================================================================
   4. TULIS BERKAS
   ===================================================================================================== */
export { ASET as KENDARAAN_PERANG };
// alat bantu bentuk, roda, rantai, dan perabot kabin: dipakai kit alutsista lain lewat tools/forma/alat-perang.mjs
export {
  titik3, deret, lingkar, DUA, Rakit, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftY, bubut, bubutY, bubutX, telur, loftTelur,
  CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, KAYU, GAGANG, KANVAS, KANVAS_TUA, KULIT, TALI,
  sabukKetat, lintasanRantai, bagiLintasan, sepatu, rantai, rodaTank, rodaGigi, rodaBan, laras, senapanMesin, pegangan, jeriken, gulungan, alatSamping,
  kabelDerek, lampuDepan, kait, antena, kupola, susut, lengkung, potong, KIRI, KANAN,
  kursi, tuas, tuasKemudi, pedal, kemudi, papanJarum, jamBundar, radio, periskop, lampuKabin, kabelDinding, pemadam, kotakAlat, petiPeluru, ransel, senapan,
  KREM, KREM2, BENING, rakTegak, rakRebah, sungsang, rodaPutar, keranjang, mesinV, mesinBaris, dindingApi, persneling, pelapis, palka,
};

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
