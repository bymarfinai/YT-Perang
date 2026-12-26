// Alat bersama kit tank (kit-alut-tank.mjs, -2, -3, -4). Tidak membuat aset sendiri.
// Koordinat Sculta: x = kanan (+), y = panjang dengan DEPAN di −y, z = atas, meter. Sisi "l" = x negatif, "r" = x positif.
// T(kunci, meta, warna, fn) mendaftarkan satu kendaraan: fn(K) dijalankan sekali saat dimuat (tanpa rantai) untuk mengumpulkan poros,
// batas gerak, dan titik orang dari part yang dibuat, lalu sekali lagi saat berkasnya ditulis.
import {
  Rakit, f, P, hex, M, cr, rrect, pts2, titik3, deret, lingkar, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftTelur, bubut, bubutY,
  CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, GAGANG, KANVAS, KANVAS_TUA, KULIT,
  lintasanRantai, bagiLintasan, senapanMesin, gulungan, antena, potong, KIRI,
} from './alat-perang.mjs';

const acak = benih => { let a = benih * 7919 + 13; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const gelap = (h, k = .86) => '#' + hex(h).map(v => Math.round(Math.min(1, v * k) * 255).toString(16).padStart(2, '0')).join('');
const satukan = daftar => daftar.reduce((a, b) => `${a} | add(${b})`);
/** prisma dibatasi tiga siluet: samping (y,z) ∩ penampang depan (x,z) ∩ denah (x,y) → semua bidang miring sekaligus */
export const tigaSisi = (yz, xz, xy, lebar = 4, panjang = 9) =>
  [prismaX(yz, -lebar, lebar), xz && `intersect(${prismaY(xz, -panjang, panjang)})`, xy && `intersect(${prismaZ(xy, -.5, 5)})`].filter(Boolean).join(' | ');
/** separuh kanan [[x,z], …] dari bawah ke atas → poligon penuh simetris */
export const cermin = h => h.concat([...h].reverse().filter(([x]) => x > 1e-6).map(([x, z]) => [-x, z]));

/* =====================================================================================================
   PERAKIT: awalan part otomatis, kulit bercat belang, lubang palka
   ===================================================================================================== */
export class Tank extends Rakit {
  constructor(kunci, warna) {
    super(kunci);
    const [a, b = gelap(a), ...belang] = [].concat(warna);
    this.W = { a: CAT(a), b: CAT(b), c: CAT(gelap(a, .72)), belang: belang.map(h => CAT(h)) };
    Object.assign(this, { poros: {}, anak: {}, gerak: {}, titik: {}, bagianBuka: [], awalan: '', idKini: '', kering: false, benih: 1, catatRantai: [], catatSpatbor: [], setel: null });
  }
  add(n, b, m) { super.add(n.startsWith('r_') ? n : this.awalan + n, b, m); }
  ulang(n, b, t, m, r) { if (t.length) super.ulang(n.startsWith('r_') ? n : this.awalan + n, b, t, m, r); }
  /** part gerak: semua yang dibuat di dalam fn diberi awalan r_<id>_; induk otomatis = part yang sedang terbuka. poros [x,y,z] koordinat Sculta */
  part(id, poros, gerak, fn) {
    const lama = [this.awalan, this.idKini];
    this.poros[id] = [f(poros[0]), f(poros[2]), f(-poros[1])];
    if (gerak) this.gerak[id] = gerak;
    if (this.idKini) this.anak[id] = this.idKini;
    [this.awalan, this.idKini] = [`r_${id}_`, id];
    fn();
    [this.awalan, this.idKini] = lama;
  }
  orang(jenis, x, y, z, siapa, ry = 0) { (this.titik[jenis] ||= []).push([f(x), f(z), f(-y), ry, siapa]); }
  /** kulit luar: boleh dilubangi belakangan (lubangi) dan otomatis bercat belang kalau palet punya warna ke-3 dst. buka = { idPart: wilayah } */
  kulitC(nama, bentuk, { bahan = this.W.a, belang = true, rongga = [], buka = null, puncak = null } = {}) {
    this.isi.push({ kulit: 1, kunciK: nama, nama: this.unik(this.awalan + nama), bentuk, bahan, belang, cuts: [...rongga], buka });
  }
  lubangi(nama, bentuk) {
    const q = this.isi.find(e => e.kulit && e.kunciK === nama);
    if (!q) throw new Error(`${this.kunci}: kulit ${nama} belum ada`);
    q.cuts.push(bentuk);
  }
  /** gumpalan belang: kerucut lonjong miring menembus dari sisi ke tengah badan; [y0, y1, setengah lebar, tinggi tengah, setengah tinggi, jumlah] */
  gumpal(luas, geser = 0) {
    const r = acak(this.benih + geser), [y0, y1, lx, zc, zh, n] = luas, nb = this.W.belang.length;
    return this.W.belang.map((_, c) => satukan(Array.from({ length: n * 2 }, (_, i) => {
      const s = i % 2 ? 1 : -1, y = y0 + ((Math.floor(i / 2) + .1 + .45 * r() + c / nb) / n) * (y1 - y0), z = zc + zh * (r() * 2 - 1) * .7, L = lx * (1.15 + .5 * r()), a = zh * (.7 + .5 * r()), b = ((y1 - y0) / n / nb) * (.32 + .3 * r());
      const kerucut = (dy, dz, k) => `cone(1,.35,${f(L)},segs=${this.segGumpal || 9}) | scale${P(a * k, b * k, 1)} | rot(0,${-s * 90},0) | rot(${f(-30 + 60 * r())},0,${f(-24 + 48 * r())}) | move${P(s * (lx * 1.12 - L / 2), y + dy, z + dz)}`;
      return `${kerucut(0, 0, 1)} | add(${kerucut(b * (r() < .5 ? -.7 : .7), a * (r() - .5), .72)})`;
    })));
  }
  get baris() {
    const out = [], ada = this.isi.some(q => q.kulit && q.belang) && this.W.belang.length;
    const [y0, y1, lx, zt] = this.luas || [-3.4, 3.4, 1.7, 2.2];
    if (ada) this.gumpal([y0, y1, lx, zt * .55, zt * .5, this.jumlahBelang || Math.max(2, Math.round((y1 - y0) / 2.2))]).forEach((g, i) => out.push(`_belang${i} = ${g}`));
    const sudahM = new Set();                                                 // tiap menara punya gumpalan sendiri supaya selalu kena belang
    this.isi.forEach((q, i) => {
      if (q.temp) return out.push(q.temp);
      if (q.kulit) {
        out.push(`_s${i} = ${potong(q.bentuk, q.cuts)}`);
        const pm = ada && q.belang && q.nama.match(/^r_([a-z0-9]+)_/)?.[1], B = pm ? `_belang${pm}` : '_belang';
        if (pm && !sudahM.has(pm)) { sudahM.add(pm); const [px, pz, py] = this.poros[pm], lm = this.luasMenara || [-1.2, 1.4, 1.1, .35, .5]; this.gumpal([-py + lm[0], -py + lm[1], lm[2], pz + lm[3], lm[4], this.jumlahMenara || 2], 31).forEach((g, k) => out.push(`${B}${k} = ${g} | move(${f(px)},0,0)`)); }
        const wilayah = q.buka ? [...Object.entries(q.buka).map(([id, w]) => [q.nama.replace(/^(r_[a-z0-9]+_)?/, `r_${id}_`), `intersect(${w})`]), [q.nama, Object.values(q.buka).map(w => `cut(${w})`).join(' | ')]] : [[q.nama, '']];
        wilayah.forEach(([nama, op]) => {
          const dasar = `_s${i}${op ? ' | ' + op : ''}`;
          if (!q.belang || !ada) return out.push(`${nama} = ${dasar} | ${q.bahan}`);
          this.W.belang.forEach((c, k) => out.push(`${nama}_b${k} = ${dasar} | intersect(${B}${k})${Array.from({ length: k }, (_, m) => ` | cut(${B}${m})`).join('')} | ${c}`));
          out.push(`${nama} = ${dasar}${this.W.belang.map((_, k) => ` | cut(${B}${k})`).join('')} | ${q.bahan}`);
        });
        return;
      }
      const rot = q.putar ? `, rot=${titik3(q.putar)}` : '';
      out.push(q.titik ? `${q.nama} = inst(${q.bentuk} | ${q.bahan}, at=${titik3(q.titik)}${rot}, name="${q.nama}")` : `${q.nama} = ${q.bentuk} | ${q.bahan}`);
    });
    return out;
  }
}

/** daftar satu kendaraan di DATA & ASET milik kit */
export const pendaftar = (ASET, DATA) => (kunci, meta, warna, fn) => {
  let setel = null;
  const rakit = kering => { const K = new Tank(kunci, warna); K.setel = setel; K.kering = kering; K.benih = [...kunci].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7); fn(K); return K; };
  let K;
  try { K = rakit(true); setel = setelRantai(K); if (setel) K = rakit(true); } catch (e) { return console.error(`✘ ${kunci}: ${e.message}`); }   // satu aset rusak tidak boleh mematikan seluruh kit
  const sopirSumur = meta.titik?.duduk && !meta.titik.duduk.some(t => /sopir/.test(t[4])) ? (K.titik.duduk || []).filter(t => /sopir/.test(t[4]) && t[5]) : [];   // titik interior ditulis tangan; jok sopir di sumur palka ikut dari badan
  DATA[kunci] = { halus: 22, kotor: .55, ...meta, poros: { ...K.poros, ...meta.poros }, anak: { ...K.anak, ...meta.anak }, gerak: { ...K.gerak, roda: 1, ...meta.gerak }, titik: { ...K.titik, ...meta.titik, ...(sopirSumur.length ? { duduk: [...meta.titik.duduk, ...sopirSumur] } : {}) }, buka: K.bagianBuka };
  ASET[kunci] = Object.assign(() => rakit(false).baris, { buat: fn, warna });   // buat: untuk aset turunan (mis. versi rusak) di kit cerita
};

/* =====================================================================================================
   KAKI: rantai, roda jalan, roda gigi, pemalas, rol, lengan ayun
   ===================================================================================================== */
// sepatu rantai: paling banyak 2 potongan (baja, karet) supaya berkas kecil. Panjang di y, sisi tanah −z.
function sepatuTank(pola, w, p, t) {
  const h = t / 2, a = p * .47, tanduk = (x, tg = .085, l = .3) => `${prismaX([[-p * l, 0], [p * l, 0], [p * .1, h + tg], [-p * .1, h + tg]], x - .022, x + .022)}`;
  if (pola === 'karet') return [                                               // rantai barat modern: bantalan karet kembar + penyambung ujung
    [satukan([kotak(w * .92, p * .62, t * .8), kotak(w * .07, p * .97, t, -w * .465), kotak(w * .07, p * .97, t, w * .465), kotak(w * .09, p * .97, t * .9), tanduk(0)]), 'baja'],
    [satukan([kotak(w * .34, p * .8, h + .015, -w * .235, 0, -h * .5 - .0075), kotak(w * .34, p * .8, h + .015, w * .235, 0, -h * .5 - .0075)]), 'karet']];
  if (pola === 'gerigi') return [[satukan([prismaX([[-a, h * .8], [-a, -h * .4], [-a * .6, -h * .5], [-a * .5, -h - .015], [-a * .15, -h - .015], [-a * .05, -h * .4], [a, -h * .4], [a, h * .8]], -w / 2, w / 2), kotak(w * .05, p * .6, h + .01, -w * .3, p * .1, -h * .5 - .005), kotak(w * .05, p * .6, h + .01, w * .3, p * .1, -h * .5 - .005), tanduk(0)]), 'baja']];
  if (pola === 'kembar') return [[satukan([prismaX([[-a, h * .8], [-a, -h * .4], [-a * .6, -h * .5], [-a * .5, -h - .015], [-a * .1, -h - .015], [0, -h * .4], [a, -h * .4], [a, h * .8]], -w / 2, w / 2), kotak(w * .03, p * .7, h + .008, -w * .42, 0, -h * .5 - .004), kotak(w * .03, p * .7, h + .008, w * .42, 0, -h * .5 - .004), tanduk(-w * .14, .075), tanduk(w * .14, .075)]), 'baja']];
  if (pola === 'pita') return [[satukan([kotak(w, p * 1.02, t * .5, 0, 0, h * .4), kotak(w * .97, p * .42, h + .015, 0, 0, -h * .5 - .0075), tanduk(0, .07)]), 'karet']];   // sabuk karet utuh
  return [[satukan([prismaX([[-a, h * .8], [-a, -h * .5], [-a * .5, -h - .015], [-a * .25, -h * .3], [a, -h * .3], [a, h * .8]], -w / 2, w / 2), kotak(w * .06, p * .8, t, -w * .2, 0, h * 1.1), kotak(w * .06, p * .8, t, w * .2, 0, h * 1.1)]), 'baja']];   // 'pelat': PD I
}

// bentuk roda di titik asal, muka luar ke +x → [[akhiran, bentuk, bahan], …]
function bentukRoda(R, W, { gaya = 'cekung', ban = .14, dobel = true, n = 6, cat, karet = KARET, seg = 22, baut = 8, isi = .8 }) {
  const h = W / 2, ri = R * (1 - ban), g = W * .09, k = (pr, s = seg) => `${bubut(pr, s)} | rot(0,90,0)`;
  const dalam = R - (R - ri) * .7, out = [];
  if (ban) out.push(['ban', k(dobel ? [[ri * .97, -h], [R * .97, -h], [R, -h * .84], [R, -g], [dalam, -g], [dalam, g], [R, g], [R, h * .84], [R * .97, h], [ri * .97, h], [ri * .97, -h]] : [[ri * .97, -h], [R * .97, -h], [R, -h * .8], [R, h * .8], [R * .97, h], [ri * .97, h], [ri * .97, -h]]), karet]);
  const keliling = (jumlah, b) => Array.from({ length: jumlah }, (_, i) => `${b} | rot(${f((i * 360) / jumlah)},0,0)`);
  const mur = (r, jumlah, x, besar = R * .035) => jumlah && out.push(['baut', satukan(lingkar(jumlah, r, (a, b) => silinder(besar, W * .14, x, a, b, 'x', 6))), BESI]);
  const mangkuk = (d, naf = 1.2) => [[0, -h * .9], [ri, -h * .9], [ri, h * .94], [ri * .91, h * .94], [ri * .83, h * d], [ri * .48, h * (d + .12)], [ri * .42, h], [ri * .27, h * naf], [0, h * naf]];
  if (gaya === 'cekung') out.push(['piring', k(mangkuk(.3)), cat]), mur(ri * .62, baut, h * .4);
  if (gaya === 'datar') out.push(['piring', k([[0, -h * .9], [ri, -h * .9], [ri, h * .8], [ri * .5, h * .7], [ri * .46, h], [ri * .2, h * 1.15], [0, h * 1.15]]), cat]), mur(ri * .34, baut, h * 1.06);
  if (gaya === 'bintang') out.push(['piring', satukan([k(mangkuk(-.1, 1.25)), ...keliling(n, prismaY([[h * -.2, ri * .4], [h * .92, ri * .4], [h * .8, ri * .84], [h * -.2, ri * .88]], -ri * .1, ri * .1))]), cat]), mur(ri * .32, 8, h * 1.1);
  if (gaya === 'lubang') out.push(['piring', potong(k(mangkuk(.35)), keliling(n, silinder(ri * .15, W * 3, 0, 0, ri * .66, 'x', 12))), cat]), out.push(['isi', silinder(ri * .8, W * .1, -h * isi, 0, 0, 'x', 18), HITAM]), mur(ri * .32, baut, h * 1.05);
  if (gaya === 'jari') out.push(['piring', potong(k(mangkuk(.45)), keliling(n, `${prismaX([[-.13, .45], [.13, .45], [.26, .8], [0, .84], [-.26, .8]].map(([a, b]) => [a * ri * 5.4 / n, b * ri]), -W, W)}`)), cat]), out.push(['isi', silinder(ri * .82, W * .1, -h * isi, 0, 0, 'x', 18), HITAM]);
  return out;
}
function bentukGigi(R, W, { gigi = 13, cat, baja = BESI }) {
  const garis = [];
  for (let k = 0; k < gigi; k++) [[.05, R * .92], [.38, R * 1.12], [.66, R * 1.12], [.95, R * .92]].forEach(([u, r]) => { const a = ((k + u) * 2 * Math.PI) / gigi; garis.push([r * Math.cos(a), r * Math.sin(a)]); });
  const cakram = x => `extrude2d(${pts2(garis)}, z0=${f(x - .018)}, z1=${f(x + .018)}) | rot(0,90,0)`;
  return [
    ['gigi', satukan([cakram(-W * .36), cakram(W * .36)]), baja],
    ['drum', `${bubut([[0, -W * .47], [R * .7, -W * .47], [R * .7, W * .3], [R * .62, W * .46], [R * .55, W * .5], [R * .34, W * .56], [R * .26, W * .72], [0, W * .72]], 24)} | rot(0,90,0)`, cat],
    ['baut', satukan(lingkar(9, R * .8, (a, b) => silinder(R * .05, .035, W * .36 + .025, a, b, 'x', 6))), baja]];
}

const titikRantai = ({ R, t = .05, roda, gigi, pemalas, rol = [], rr = .1, pitch = .155, kendur = .035, naik = 0, jalanAtas = 0, bantu = [] }) => {
  const h = t / 2, zj = R + t + .02 + naik;
  return bagiLintasan(lintasanRantai([[gigi[0], gigi[1], gigi[2]], [pemalas[0], pemalas[1], pemalas[2] + h], ...roda.map(y => [y, zj, R + h + .005]), ...bantu.map(([y, z, r]) => [y, z, r + h])], kendur,
    rol.length ? rol.map(([y, z]) => [y, z, rr + h]) : jalanAtas ? [] : roda.map(y => [y, zj, R + h])), pitch);
};
/** puncak luar mata rantai di paruh atas: [[y, z], …] (dua sudut luar tiap mata) */
const puncakRantai = (o, renggang = 0) => {
  const { t = .05, pitch = .155 } = o, e = t / 2 + .017 + renggang, T = titikRantai(o), zt = (Math.min(...T.map(q => q.z)) + Math.max(...T.map(q => q.z))) / 2;
  return T.filter(q => q.z > zt).flatMap(q => { const a = q.sudut * Math.PI / 180, l = [Math.cos(a), Math.sin(a)], n = [Math.sin(a), -Math.cos(a)]; return [-.47, -.3, -.15, 0, .15, .3, .47].map(u => [q.y + l[0] * u * pitch + n[0] * e, q.z + l[1] * u * pitch + n[1] * e]); });
};
/** Rantai tidak boleh menembus spatbor: rol, roda gigi, dan pemalas diturunkan secukupnya, lalu lidah spatbor dinaikkan mengikuti busur rantai. Hasilnya dipakai kaki() dan spatbor() lewat K.setel; null = tidak perlu diubah */
const RANTAI_TETAP = new Set(`howitzer-gerak-jerman-98 howitzer-gerak-korea-99 howitzer-gerak-polandia-08 howitzer-gerak-timur-07 howitzer-gerak-timur-89 howitzer-gerak-timur-97 howitzer-gerak-tiongkok-05
  kendaraan-derek-pemulihan-91 kendaraan-jembatan-lipat-63 kendaraan-pengintai-berat-20 kendaraan-tempur-alpen-02 kendaraan-tempur-amfibi-11 kendaraan-tempur-amfibi-prancis-73
  kendaraan-tempur-anatolia-13 kendaraan-tempur-baji-66 kendaraan-tempur-baji-menara-segi-00 kendaraan-tempur-berat-15 kendaraan-tempur-ganda-87 kendaraan-tempur-gurun-88
  kendaraan-tempur-kucing-18 kendaraan-tempur-modul-15 kendaraan-tempur-panah-02 kendaraan-tempur-prajurit-87 kendaraan-tempur-ramping-80 kendaraan-tempur-rendah-58
  kendaraan-tempur-semenanjung-09 kendaraan-tempur-terjun-04 kendaraan-tempur-terjun-kecil-03 kendaraan-tempur-timur-89 kendaraan-tempur-utara-93 mortir-gerak-lintas-udara-81
  pelontar-tali-peledak-78 peluncur-rudal-muncul-79 peluncur-rudal-radar-05 penembus-ranjau-10 pengangkut-berat-menara-anjing-90 pengangkut-empat-roda-63 pengangkut-kotak-inggris-63
  pengangkut-kotak-modern-23 pengangkut-menara-geser-66 pengangkut-panjang-89 pengangkut-renang-54 pengangkut-rendah-64 pengangkut-rendah-timur-60 pengangkut-ringan-inggris-81
  pengangkut-semenanjung-85 penghancur-tank-lapis-miring-43 penghancur-tank-laras-seratus-44 penghancur-tank-menara-belakang-89 penghancur-tank-terbuka-43 penghancur-tank-terjun-05
  robot-tempur-rantai-16 tank-bersegi-90 tank-besar-anatolia-23 tank-busur-09 tank-domba-jantan-95 tank-ekspor-inggris-65 tank-ekspor-selatan-85 tank-hibrida-22
  tank-jembatan-geser-73 tank-jembatan-gunting-06 tank-kandang-antidrone-24 tank-kapsul-awak-15 tank-kavaleri-nusantara-17 tank-kota-bilah-06 tank-kotak-persia-10 tank-macan-14
  tank-medium-nusantara-20 tank-menara-kotak-85 tank-menara-panah-14 tank-menara-tegak-99 tank-menengah-tudung-25 tank-meriam-130-22 tank-miring-menara-besar-44
  tank-mungil-rumania-37 tank-panah-ekspor-14 tank-panah-knalpot-ekor-16 tank-panah-panjang-15 tank-panjang-43 tank-pegunungan-18 tank-pendukung-23 tank-penyembur-api-44
  tank-perisai-aktif-25 tank-perisai-baru-25 tank-perisai-tebal-98 tank-pipih-gurun-20 tank-pipih-laras-tebal-85 tank-pipih-semenanjung-87 tank-pipih-turbin-81
  tank-ringan-himalaya-24 tank-ringan-jangkung-36 tank-ringan-menara-prisma-42 tank-ringkas-23 tank-ringkas-timur-12 tank-semenanjung-01 tank-zeni-pelontar-bom-44`.split(/\s+/));   // sudah disetujui dan rantainya tidak kelihatan tembus dari luar (ukuran 26 Des 2026): jangan diubah
function setelRantai(K) {
  if (RANTAI_TETAP.has(K.kunci)) return null;
  const rantai = K.catatRantai.map(() => ({})), sp = K.catatSpatbor.map(() => ({})), sisa = []; let ubah = false;
  K.catatRantai.forEach((asli, i) => {
    const xa = Math.abs(asli.x), S = K.catatSpatbor.map((s, k) => [s, k]).filter(([s]) => Math.min(xa + asli.w / 2, Math.max(Math.abs(s.x0), Math.abs(s.x1))) - Math.max(xa - asli.w / 2, Math.min(Math.abs(s.x0), Math.abs(s.x1))) > asli.w * .2);
    if (!S.length) return;
    const o = { ...asli, gigi: [...asli.gigi], pemalas: [...asli.pemalas], rol: (asli.rol || []).map(q => [...q]) }, batas = (y, tepi = 0) => Math.min(...S.filter(([s]) => y >= s.y0 - tepi && y <= s.y1 + tepi).map(([s]) => s.z - (s.t ?? .03) - .006));
    let ganti = false, P = puncakRantai(o);
    const permukaan = (s, y) => { if (y >= s.y0 && y <= s.y1) return s.z; const [a, e, v] = y < s.y0 ? [-1, s.y0, s.depan === undefined ? [.25, .16] : s.depan] : [1, s.y1, s.belakang === undefined ? [.12, .14] : s.belakang], u = (y - e) * a; if (!v || u > v[0]) return 99; const g = lidah(a, e, s.z, v).map(p => [(p[0] - e) * a, p[1]]), j = g.findIndex((p, q) => q && u <= p[0] + 1e-9); return j < 1 ? s.z - v[1] : g[j - 1][1] + (g[j][1] - g[j - 1][1]) * (u - g[j - 1][0]) / (g[j][0] - g[j - 1][0] || 1); };
    if (!P.some(([y, z]) => S.some(([s]) => z > permukaan(s, y) - .003))) return;   // tidak ada mata rantai yang muncul di atas pelat: biarkan apa adanya
    for (let k = 0; k < 10; k++) {
      const T = [o.gigi, o.pemalas, ...o.rol], perlu = T.map(() => 0);
      P.forEach(([y, z]) => { const d = z - batas(y, .02); if (!(d > .0005)) return; let b = 0; T.forEach((q, j) => { if (Math.abs(q[0] - y) < Math.abs(T[b][0] - y)) b = j; }); perlu[b] = Math.max(perlu[b], d); });
      if (!perlu.some(d => d > 0)) break;
      T.forEach((q, j) => { const d = perlu[j]; if (!d) return; ganti = true; if (j > 1) q[1] -= d; else { const awal = (j ? asli.pemalas : asli.gigi)[2], r = Math.max(awal * .88, q[2] - d / 2); q[1] -= d - (q[2] - r); q[2] = r; } });
      P = puncakRantai(o);
    }
    if (ganti && o.rol.length) { const T = titikRantai(o), tg = T.reduce((m, q) => m + q.z, 0) / T.length; o.rol.forEach((q, j) => { const dekat = T.filter(p => p.z > tg).sort((p, r) => Math.abs(p.y - q[0]) - Math.abs(r.y - q[0]))[0]; q[1] = Math.min(asli.rol[j][1], Math.max(q[1], dekat.z - (o.rr ?? .1) - (o.t ?? .05) / 2)); }); }   // rol tidak turun lebih dari rantainya
    if (ganti) { ubah = true; rantai[i] = { gigi: o.gigi, pemalas: o.pemalas, rol: o.rol }; }
    sisa.push(Math.max(0, ...P.map(([y, z]) => z - batas(y, .02))));
    S.forEach(([s, k]) => [['depan', -1, s.y0, s.depan === undefined ? [.25, .16] : s.depan], ['belakang', 1, s.y1, s.belakang === undefined ? [.12, .14] : s.belakang]].forEach(([id, a, y, v]) => {
      if (!v) return; const g = lidah(a, y, s.z, v), jauh = v[0], minta = puncakRantai(o, (s.t ?? .03) + .014).map(([py, pz]) => [(py - y) * a, pz]).filter(([u]) => u > 0 && u <= jauh + .02).map(([u, z]) => [Math.min(u, jauh), Math.min(z, s.z)]);
      const L = puncakRantai(o, (s.t ?? .03) + .014).map(([py, pz]) => [(py - y) * a, pz]).sort((p, q) => p[0] - q[0]), n = L.findIndex(p => p[0] >= jauh);   // tepat di bibir lidah: tanpa titik ini ujungnya jatuh tegak menembus rantai
      if (n > 0) { const [p, q] = [L[n - 1], L[n]]; minta.push([jauh, Math.min(s.z, Math.max(p[1] + (q[1] - p[1]) * (jauh - p[0]) / (q[0] - p[0] || 1), q[1]))]); }
      const asal = u => { for (let q = 0; q + 1 < g.length; q++) { const [b, c] = [g[q], g[q + 1]].map(p => [(p[0] - y) * a, p[1]]); if (u >= b[0] - 1e-9 && u <= c[0] + 1e-9) return b[1] + (c[1] - b[1]) * (u - b[0]) / (c[0] - b[0] || 1); } return s.z - v[1]; };
      if (!minta.some(([u, z]) => z > asal(u) + .01)) return;
      const Q = [...(sp[k][id] || g).map(p => [(p[0] - y) * a, p[1]]), ...minta].map(([u, z]) => [+u.toFixed(5), z]).sort((p, q) => p[0] - q[0] || q[1] - p[1]), H = [];   // jarak ke rantai diukur tegak lurus lengkungnya; selubung atas: cembung, jadi lengkungnya tetap mulus
      for (const p of Q) { if (H.length && p[0] - H.at(-1)[0] < 1e-6) continue; while (H.length > 1 && (H.at(-1)[0] - H.at(-2)[0]) * (p[1] - H.at(-2)[1]) - (H.at(-1)[1] - H.at(-2)[1]) * (p[0] - H.at(-2)[0]) >= 0) H.pop(); H.push(p); }
      ubah = true; sp[k][id] = H.reduce((h, p, j) => { if (!j || j === H.length - 1) { if (j && h.length > 1 && Math.hypot(p[0] - h.at(-1)[0], p[1] - h.at(-1)[1]) < .03) h.pop(); h.push(p); } else if (p[0] - h.at(-1)[0] > .012) h.push(p); return h; }, []).map(([u, z]) => [y + a * u, z]);
    }));
  });
  if (process.env.SETEL && ubah) console.log('SETEL', K.kunci, JSON.stringify({ sisa: sisa.map(d => +d.toFixed(3)), rantai: rantai.map((q, i) => q.gigi && { gigi: [K.catatRantai[i].gigi, q.gigi.map(v => +v.toFixed(3))], pemalas: [K.catatRantai[i].pemalas, q.pemalas.map(v => +v.toFixed(3))], rol: q.rol.map((r, j) => +(K.catatRantai[i].rol[j][1] - r[1]).toFixed(3)) }), lidah: sp.map(q => Object.keys(q)) }));
  return ubah ? { rantai, spatbor: sp } : null;
}

/** Kaki rantai dua sisi. x = tengah rantai, w = lebar rantai, R/lebar = roda jalan, roda = daftar y; gigi & pemalas = [y, z, R];
 *  rol = [[y, z], …] rol atas (kosong = rantai menumpang roda); seling = geser x roda selang-seling (roda bertumpuk); bb = setengah lebar lambung bawah (pangkal lengan) */
export function kaki(K, o) {
  K.catatRantai.push(o); if (K.setel) o = { ...o, ...K.setel.rantai[K.catatRantai.length - 1] };
  const { x, w, R, lebar = w * .62, t = .05, roda, gigi, pemalas, rol = [], rr = .1, gaya = 'cekung', ban = .14, dobel = true, n = 6, pola = 'karet', pitch = .155, kendur = .035,
    cat = K.W.a, karet = KARET, lengan = 'ayun', seling = 0, bb = x - w * .62, gigiN = 13, idler = {}, sisi = DUA, naik = 0, arah = 1, awal = '', baut = 8, jalanAtas = 0, bantu = [] } = o; // bantu = [[y, z, R]]: lingkar tambahan yang ikut dililit rantai (roda ujung ketiga pada buldoser)
  const h = t / 2, zj = R + t + .02 + naik;
  if (!K.kering) sisi.forEach(([s, sd]) => {
    const titik = titikRantai(o);
    sepatuTank(pola, w, pitch, t).forEach(([b, m], i) => K.ulang(`rantai${awal}${sd}_${i}`, b, titik.map(q => [s * x, q.y, q.z]), m === 'karet' ? KARET : BESI, titik.map(q => [q.sudut, 0, 0])));
  });
  const depan = gigi[0] < pemalas[0] ? 'gigi' : 'pemalas', belakang = depan === 'gigi' ? 'pemalas' : 'gigi', urut = [...roda].sort((a, b) => a - b);
  const jalan = bentukRoda(R, lebar, { gaya, ban, dobel, n, cat, karet, baut }), pg = bentukGigi(gigi[2], w * .92, { gigi: gigiN, cat });
  const pm = bentukRoda(pemalas[2], lebar * .92, { gaya, ban: ban ? Math.min(ban, .1) : 0, dobel, n, cat, karet: BESI, baut, ...idler });
  sisi.forEach(([s, sd]) => {
    const pasang = (id, bentuk, px, y, z) => bentuk.forEach(([a, b, m]) => K.ulang(`r_${awal}w${id}${sd}_${a}`, b, [[s * px, y, z]], m, [[0, 0, s > 0 ? 0 : 180]]));
    const ujung = { gigi: [pg, gigi], pemalas: [pm, pemalas] };
    pasang(0, ujung[depan][0], x, ujung[depan][1][0], ujung[depan][1][1]);
    urut.forEach((y, i) => pasang(i + 1, jalan, x + (seling ? (i % 2 ? -seling : seling) : 0), y, zj));
    pasang(urut.length + 1, ujung[belakang][0], x, ujung[belakang][1][0], ujung[belakang][1][1]);
    if (rol.length) {
      K.ulang(`rol${awal}${sd}`, `${bubut([[0, -w * .3], [rr, -w * .3], [rr, -w * .08], [rr * .7, -w * .07], [rr * .7, w * .07], [rr, w * .08], [rr, w * .3], [rr * .5, w * .34], [0, w * .34]], 16)} | rot(0,90,0)`, rol.map(([y, z]) => [s * x, y, z]), K.W.b, rol.map(() => [0, 0, s > 0 ? 0 : 180]));
      K.ulang(`rol_as${awal}${sd}`, silinder(rr * .4, Math.max(.05, x - bb), 0, 0, 0, 'x', 8), rol.map(([y, z]) => [s * (x + bb) / 2, y, z]), K.W.c);
    }
    const xl = (bb + x - w * .2) / 2, panjang = Math.min(.34, R * .95) * arah;
    if (lengan === 'ayun') {
      K.ulang(`lengan${awal}${sd}`, satukan([`${prismaX([[-.065, -.05], [.065, -.05], [panjang + .075, .1], [panjang + .075, .24], [panjang - .075, .24], [-.065, .06]], -.035, .035)}`, silinder(.075, .16, 0, panjang, .17, 'x', 12), silinder(.05, Math.max(.12, x - bb), 0, 0, 0, 'x', 10)]), urut.map(y => [s * xl, y, zj]), K.W.c);
    }
    if (lengan === 'bogi') for (let i = 0; i + 1 < urut.length; i += 2) {      // bogi dua roda: braket + dua per tegak + palang
      const yb = (urut[i] + urut[i + 1]) / 2, d = (urut[i + 1] - urut[i]) / 2;
      K.add(`bogi${awal}${sd}`, `${prismaX([[yb - .13, zj + .02], [yb + .13, zj + .02], [yb + .2, zj + .2], [yb + .12, zj + .45], [yb - .12, zj + .45], [yb - .2, zj + .2]], s * xl - .08, s * xl + .08)} | bevel(sharp,0.012)`, K.W.b);
      K.add(`bogi_palang${awal}${sd}`, prismaX([[yb - d - .05, zj - .06], [yb - d + .05, zj - .06], [yb, zj - .02], [yb + d - .05, zj - .06], [yb + d + .05, zj - .06], [yb + d + .05, zj + .05], [yb + .07, zj + .13], [yb - .07, zj + .13], [yb - d - .05, zj + .05]], s * (x + lebar / 2 + .015) - .02, s * (x + lebar / 2 + .015) + .02), K.W.c);
      K.ulang(`bogi_per${awal}${sd}`, silinder(.055, .2, 0, 0, 0, 'z', 10), [[s * (xl + .1), yb - .075, zj + .3], [s * (xl + .1), yb + .075, zj + .3]], BESI);
    }
    if (lengan === 'datar') for (let i = 0; i + 1 < urut.length; i += 2) {     // pasangan roda dengan per mendatar di antaranya (gaya Inggris)
      const yb = (urut[i] + urut[i + 1]) / 2, d = (urut[i + 1] - urut[i]) / 2;
      K.add(`per${awal}${sd}`, `${silinder(.085, d * 1.1, s * (x + lebar * .1), yb, zj + .18, 'y', 14)} | add(${silinder(.11, d * .3, s * (x + lebar * .1), yb, zj + .18, 'y', 14)})`, K.W.c);
      K.add(`per_lengan${awal}${sd}`, `${prismaX([[yb - d - .06, zj - .06], [yb - d + .06, zj - .06], [yb + .05, zj + .3], [yb - .1, zj + .3]], s * xl - .05, s * xl + .05)} | add(${prismaX([[yb + d - .06, zj - .06], [yb + d + .06, zj - .06], [yb + .1, zj + .3], [yb - .05, zj + .3]], s * xl - .055, s * xl + .055)})`, K.W.c);
    }
    if (lengan === 'daun') for (let i = 0; i + 1 < urut.length; i += 2) {      // pasangan roda dengan per daun
      const yb = (urut[i] + urut[i + 1]) / 2, d = (urut[i + 1] - urut[i]) / 2;
      K.ulang(`daun${awal}${sd}`, satukan([0, 1, 2, 3].map(j => prismaX(pita([[-d * (1 - j * .2), .1 - j * .0], [0, .02], [d * (1 - j * .2), .1]].map(([a, b]) => [a, b - j * .028]), .024), -.045, .045))), [[s * (x + lebar / 2 - .02), yb, zj + .12]], BESI);
      K.add(`daun_braket${awal}${sd}`, prismaX([[yb - .1, zj - .04], [yb + .1, zj - .04], [yb + .15, zj + .34], [yb - .15, zj + .34]], s * xl - .06, s * xl + .06), K.W.c);
    }
  });
  return { zj, t };
}

/* =====================================================================================================
   BADAN: lambung, spatbor, rok, kisi mesin, bak
   ===================================================================================================== */
/** Lambung = siluet samping ∩ penampang ∩ denah. sisi [[y,z]…]; tampang = separuh kanan [[x,z]…] bawah → atas; denah [[x,y]…] opsional */
export function lambung(K, { sisi, tampang, denah = null, nama = 'lambung', tepi = .018, ...o }) {
  if (nama === 'bak') tampang = tampang.map(([x, z]) => [x - .008, z]);   // bak bawah 8 mm lebih sempit, supaya sisinya tidak sebidang dengan lambung di atasnya
  K.kulitC(nama, `${tigaSisi(sisi, cermin(tampang), denah)}${tepi ? ` | bevel(sharp,${tepi})` : ''}`, o);
}
/** garis lidah spatbor dari ujung datar (y, z) ke luar; a = −1 depan, 1 belakang; v = [panjang, turun] */
const lidah = (a, y, z, v) => a < 0 ? cr([[y - v[0], z - v[1]], [y - v[0] * .72, z - v[1] * .38], [y - v[0] * .3, z - .01], [y, z]], 3).reverse() : cr([[y, z], [y + v[0] * .4, z - .01], [y + v[0] * .8, z - v[1] * .4], [y + v[0], z - v[1]]], 2);
/** spatbor dua sisi: x0..x1, y0..y1 di tinggi z; depan/belakang = [panjang, turun] lidah lengkung */
export function spatbor(K, { x0, x1, y0, y1, z, t = .03, depan = [.25, .16], belakang = [.12, .14], lis = .05, nama = 'spatbor', sisi = DUA, belang = false, siku = 0 }) {
  const setel = K.setel?.spatbor[K.catatSpatbor.length] || {}, g = [];
  K.catatSpatbor.push({ x0, x1, y0, y1, z, t, depan, belakang });
  if (depan) g.push(...(setel.depan ? [...setel.depan].reverse() : lidah(-1, y0, z, depan).reverse())); else g.push([y0, z]);
  if (belakang) g.push(...(setel.belakang || lidah(1, y1, z, belakang))); else g.push([y1, z]);
  sisi.forEach(([s]) => {
    const a = Math.min(s * x0, s * x1), b = Math.max(s * x0, s * x1);
    K.kulitC(nama, prismaX(pita(g, t), a, b), { belang });
    if (lis) K.add(`${nama}_lis`, kotak(.018, y1 - y0, lis, s * (x1 - .003), (y0 + y1) / 2, z - lis / 2 + .008), K.W.b);
    if (siku) K.ulang(`${nama}_siku`, prismaX([[-.012, 0], [.012, 0], [.012, -.12], [-.012, -.12]], -(x1 - x0) * .4, (x1 - x0) * .4), deret(y0 + .3, y1 - .3, siku).map(y => [s * (x0 + x1) / 2, y, z - .02]), K.W.c);
  });
}
/** rok samping: siluet [[y,z]…] dibagi n panel (celah), baut & engsel di tepi atas */
export function rok(K, { x, sisi, t = .03, n = 6, batas = null, nama = 'rok', belang = true, engsel = .1, gelombang = 0, bahan = K.W.a, rapat = false, miring = 0 }) {
  const ys = sisi.map(p => p[0]), y0 = Math.min(...ys), y1 = Math.max(...ys), zt = Math.max(...sisi.map(p => p[1])), garis = batas || deret(y0, y1, n + 1).slice(1, -1);
  DUA.forEach(([s]) => {
    let b = prismaX(sisi, s * x - t / 2, s * x + t / 2);
    if (miring) b += ` | move(${f(-s * x)},0,${f(-zt)}) | rot(0,${f(s * miring)},0) | move(${f(s * x)},0,${f(zt)})`;
    K.kulitC(nama, rapat ? b : potong(b, garis.map(y => kotak(t * 6, .022, 4, s * x, y, zt - 1.95 + (rapat ? 0 : 0)))), { belang, bahan });
    if (engsel) K.ulang(`${nama}_engsel`, `${kotak(.03, .1, .06)} | add(${silinder(.018, .13, .012 * s, 0, .03, 'y', 8)})`, [y0 + .12, ...garis.flatMap(y => [y - .1, y + .1]), y1 - .12].map(y => [s * (x + t / 2 + .008), y, zt - engsel]), K.W.b);
    if (gelombang) K.ulang(`${nama}_rusuk`, kotak(.02, .045, gelombang), [y0, ...garis].map((y, i, a) => (y + (a[i + 1] ?? y1)) / 2).map(y => [s * (x + t / 2 + .006), y, zt - gelombang / 2 - engsel - .08]), K.W.b);
  });
}
/** kisi mesin: bingkai + dasar gelap + bilah. rx = kemiringan geladak (derajat) */
export function kisi(K, nama, { x = 0, y, z, w, d, n = 8, rx = 0, bilah = 35, tegak = false, bahan = K.W.b, bingkai = .035 }) {
  const T = b => `${b} | rot(${f(rx)},0,0) | move${P(x, y, z)}`, c = Math.cos((rx * Math.PI) / 180), s = Math.sin((rx * Math.PI) / 180);
  K.add(`${nama}_bingkai`, T(`${kotak(w, d, .04, 0, 0, .012)} | cut(${kotak(w - bingkai * 2, d - bingkai * 2, .2)})`), bahan);
  K.add(`${nama}_dasar`, T(kotak(w - bingkai, d - bingkai, .012, 0, 0, .001)), HITAM);
  if (tegak) K.ulang(`${nama}_bilah`, `${kotak(.02, d - bingkai * 2, .04)} | rot(0,${bilah},0) | rot(${f(rx)},0,0)`, deret(-w / 2 + bingkai * 1.7, w / 2 - bingkai * 1.7, n).map(u => [x + u, y - s * .018, z + c * .018]), bahan);
  else K.ulang(`${nama}_bilah`, `${kotak(w - bingkai * 2, .02, .05)} | rot(${f(rx + bilah)},0,0)`, deret(-d / 2 + bingkai * 1.7, d / 2 - bingkai * 1.7, n).map(u => [x, y + u * c - s * .018, z + u * s + c * .018]), bahan);
}
/** bak perkakas berpenutup; daftar = [[x, y, z, w, d, t], …] (z = alas) */
export function bak(K, nama, daftar, bahan = K.W.a) {
  daftar.forEach(([x, y, z, w, d, t]) => {
    K.add(nama, `${kotak(w, d, t, x, y, z + t / 2, .02)} | add(${kotak(w + .016, d + .016, .03, x, y, z + t * .8, .008)})`, bahan);
    const s = x < 0 ? -1 : 1, nk = Math.max(1, Math.round(d / .55));
    K.ulang(`${nama}_kancing`, kotak(.022, .05, .08), deret(-d / 2 + d / (nk * 2), d / 2 - d / (nk * 2), nk).map(u => [x + s * (w / 2 + .012), y + u, z + t * .72]), HITAM);
  });
}
/** garis las / sambungan pelat: kotak tipis di daftar [[w,d,t,x,y,z,rx,ry,rz]…] */
export const garis = (K, nama, daftar, bahan = K.W.b) => daftar.forEach(([w, d, t, x, y, z, ...r]) => K.add(nama, kotak(w, d, t, x, y, z, 0, r.length ? r : null), bahan));
/** baut kepala segi enam di banyak titik; sumbu */
export const baut = (K, nama, titik, r = .022, sumbu = 'z', bahan = K.W.c) => K.ulang(nama, silinder(r, .03, 0, 0, 0, sumbu, 6), titik, bahan);

/* =====================================================================================================
   MENARA, LARAS, PALKA, KUBAH
   ===================================================================================================== */
/** cangkang cor: aras = [[z, a, depan, belakang, kekotakan], …]; yc = pusat denah */
export const menaraCor = (K, aras, yc, { nama = 'cangkang', n = K.W.belang.length ? 2 : 3, seg = K.W.belang.length ? 24 : 34, ...o } = {}) => K.kulitC(nama, loftTelur(aras, yc, n, seg), o);
/** menara pelat las: [[z, [[x,y]…separuh kanan dari depan ke belakang]], …]; dicerminkan. sisi (y,z) opsional = memotong atap/dagu miring */
export function menaraLas(K, aras, { nama = 'cangkang', sisi = null, tepi = .015, kurang = [], ...o } = {}) {
  const penuh = h => h.concat([...h].reverse().filter(([x]) => x > 1e-6).map(([x, y]) => [-x, y]));
  let b = loftZ(aras.map(([z, h]) => [z, penuh(h)]));
  if (sisi) b += ` | intersect(${prismaX(sisi, -4, 4)})`;
  if (kurang.length) b = potong(b, kurang);
  K.kulitC(nama, `${b}${tepi ? ` | bevel(sharp,${tepi})` : ''}`, o);
}
/** cincin putaran menara */
export const cincin = (K, y, z, r, t = .08) => K.add('cincin', `${silinder(r, t, 0, y, z, 'z', 36)}`, K.W.c);

/** Laras meriam dari (x, y, z) ke depan sepanjang L. r0/r1 = jari pangkal/ujung.
 *  rem: 'ganda' (dua sekat, PD II) | 'satu' | 'pot' (silinder berlubang) | 'T' | 'lubang' (deret lubang) | null ; pembuang = [awal, panjang, r] tabung penghisap asap;
 *  selubung = [dari, ke, r, nGelang] selubung panas; bertingkat = [[jarak, r], …] tambahan profil sendiri */
export function larasTank(K, { x = 0, y, z, L, r0, r1 = r0 * .8, kal = r1 * .62, rem = null, pembuang = null, selubung = null, profil = null, bahan = K.W.a, nama = 'tabung', acuanMoncong = false, seg = 22 }) {
  const p = profil ? [...profil] : [[r0, 0], [r0, L * .16], [r0 * .93, L * .19], [r1, L * .97], [r1 * 1.08, L * .972], [r1 * 1.08, L]];
  const ujung = p.at(-1)[1], re = p.at(-1)[0];
  K.add(nama, bubutY([[0, p[0][1]], ...p, [Math.min(kal, re * .8), ujung], [Math.min(kal, re * .8), ujung - .25], [0, ujung - .25]], x, y, z, seg), bahan);
  if (pembuang) {
    const [a, l, r] = pembuang;
    K.add(`${nama}_pembuang`, bubutY([[r1 * .7, a], [r * .82, a], [r, a + l * .12], [r, a + l * .88], [r * .82, a + l], [r1 * .7, a + l]], x, y, z, seg), bahan);
    K.ulang(`${nama}_pembuang_gelang`, silinder(r * 1.03, .025, 0, 0, 0, 'y', seg), [a + l * .2, a + l * .8].map(d => [x, y - d, z]), K.W.b);
  }
  if (selubung) {
    const [a, b, r, m] = selubung;
    K.add(`${nama}_selubung`, bubutY([[r1 * .7, a], [r, a], [r, b], [r1 * .7, b]], x, y, z, seg), bahan);
    K.ulang(`${nama}_selubung_gelang`, `${silinder(r * 1.06, .035, 0, 0, 0, 'y', seg)} | add(${kotak(.03, .05, .03, 0, 0, r * 1.07)})`, deret(a + .06, b - .06, m).map(d => [x, y - d, z]), K.W.b);
  }
  const R = r1;
  if (rem === 'ganda') K.add(`${nama}_rem`, `${bubutY([[R * .9, L - .02], [R * 1.5, L], [R * 1.75, L + .06], [R * 1.75, L + .13], [R * 1.2, L + .15], [R * 1.2, L + .23], [R * 1.6, L + .25], [R * 1.6, L + .37], [R * 1.4, L + .4], [kal, L + .4], [kal, L + .1], [0, L + .1], [0, L - .02]], x, y, z, 14)} | cut(${kotak(R * 5, .07, R * 1.5, x, y - L - .19, z)}) | cut(${kotak(R * 5, .055, R * 1.5, x, y - L - .31, z)})`, bahan);
  if (rem === 'satu') K.add(`${nama}_rem`, `${bubutY([[R * .9, L - .02], [R * 1.35, L], [R * 1.5, L + .05], [R * 1.5, L + .27], [R * 1.3, L + .3], [kal, L + .3], [kal, L + .1], [0, L + .1], [0, L - .02]], x, y, z, 14)} | cut(${kotak(R * 5, .12, R * 1.4, x, y - L - .16, z)})`, bahan);
  if (rem === 'pot') { K.add(`${nama}_rem`, bubutY([[R * .9, L - .02], [R * 1.5, L], [R * 1.5, L + .34], [R * 1.3, L + .36], [kal, L + .36], [kal, L + .1], [0, L + .1], [0, L - .02]], x, y, z, 14), bahan); K.ulang(`${nama}_rem_lubang`, silinder(R * .22, R * 3.06, 0, 0, 0, 'x', 8), [.07, .15, .23].flatMap(d => [-1, 1].map(u => [x, y - L - d - .04, z + u * R * .45])), HITAM); }
  if (rem === 'T') K.add(`${nama}_rem`, `${kotak(R * 5, R * 2.6, R * 2.6, x, y - L - R * 1.1, z, .02)} | cut(${silinder(R * .85, R * 9, x, y - L - R * 1.1, z, 'x', 12)}) | cut(${silinder(kal, .4, x, y - L - R * 2.4, z, 'y', 14)})`, bahan);
  if (rem === 'lubang') K.ulang(`${nama}_rem_lubang`, silinder(R * .2, R * 2.12, 0, 0, 0, 'x', 8), deret(L - .42, L - .06, 6).flatMap(d => [-1, 1].map(u => [x, y - d, z + u * R * .42])), HITAM);
  if (acuanMoncong) K.add(`${nama}_acuan`, kotak(.05, .06, .05, x, y - L + .05, z + r1 + .02, .01), K.W.b);
}
/** mantel laras membulat (bidang x,z) tebal d di depan y; perisai = kotak/lonjong */
export const mantel = (K, { x = 0, y, z, a, t, d = .3, e = 3, tirus = .7, nama = 'mantel', bahan = K.W.a }) => {
  const lon = k => lingkar(24, 1, (c, s) => [x + a * k * Math.sign(c) * Math.abs(c) ** (2 / e), z + t * k * Math.sign(s) * Math.abs(s) ** (2 / e)]);
  K.add(nama, `loft([${[[0, 1], [d * .55, 1], [d * .85, (1 + tirus) / 2 + .06], [d, tirus]].map(([q, k]) => `(${f(q)},${pts2(lon(k))})`).join(',')}]) | rot(90,0,0) | move(0,${f(y)},0)`, bahan);
};

/** Palka berengsel: bundar (r) atau persegi (a, b). engsel 'b' belakang | 'd' depan | 'l' | 'r'. di = nama kulit yang dilubangi; rx = kemiringan pelat; orang = nama awak yang bisa berdiri di situ */
/** SUMUR SOPIR: palka yang berada di bawah laras/mantel tidak bisa dipakai menjulurkan kepala, jadi orangnya duduk utuh di bawah daun tertutup.
 *  Angka = tinggi pelat dasar badan (m). Badan rendah dibantu bibir palka (≤6 cm) dan cekungan pelat dasar di bawah jok, seperti pada tank aslinya. */
const SUMUR = {
  'kendaraan-tempur-ganda-87': { palkas: 0.45 },
  'kendaraan-tempur-terjun-04': { palkas: 0.45 },
  'pengangkut-berat-gurun-08': { palkas: .5 },
  'tank-pipih-gurun-20': { palkas: { zb: .48, rongga: 1 } },
  'tank-bundar-73': { palkas: { zb: .47, rongga: 1 } },
  'penghancur-tank-menara-terbuka-42': { palkasl: 0.44, palkasr: 0.44 },
  'tank-anak-benua-01': { palkas: 0.47 },
  'tank-baji-ekspor-80': { palkas: 0.47 },
  'tank-berat-41': { palkap: 0.46 },
  'tank-berat-akhir-45': { palkasl: 0.5, palkasr: 0.5 },
  'tank-berat-menara-kotak-40': { palkap: 0.46 },
  'tank-berat-penjaga-55': { palkas: 0.52 },
  'tank-berat-raksasa-57': { palkas: 0.5 },
  'tank-berperisai-43': { palkas: 0.4, palkar: 0.4 },
  'tank-besar-anatolia-23': { palkas: 0.48 },
  'tank-bundar-berbata-16': { palkas: 0.47 },
  'tank-busur-09': { palkas: 0.48 },
  'tank-domba-jantan-95': { palkas: 0.48 },
  'tank-gunung-61': { palkas: 0.48 },
  'tank-hibrida-22': { palkab: 0.48 },
  'tank-hidung-tombak-53': { palkas: 0.48 },
  'tank-jongkok-74': { palkas: 0.45 },
  'tank-kandang-antidrone-24': { palkas: 0.47 },
  'tank-kepala-hiu-67': { palkas: 0.52 },
  'tank-las-bersudut-20': { palkas: 0.47 },
  'tank-lincah-65': { palkas: 0.47 },
  'tank-lintas-udara-67': { palkas: 0.5 },
  'tank-macan-14': { palkas: 0.48 },
  'tank-menara-jarum-60': { palkas: 0.48 },
  'tank-menara-panah-14': { palkas: 0.48 },
  'tank-menara-peti-53': { palkas: 0.52 },
  'tank-meriam-130-22': { palkas: 0.48 },
  'tank-mesin-depan-11': { palkas: 0.5 },
  'tank-mesin-depan-79': { palkas: 0.5 },
  'tank-panah-panjang-15': { palkas: 0.48 },
  'tank-panah-timur-06': { palkas: 0.47 },
  'tank-pegunungan-18': { palkas: 0.48 },
  'tank-penjelajah-akhir-45': { palkas: 0.42, palkad: 0.42 },
  'tank-penjelajah-cepat-44': { palkas: 0.42, palkad: 0.42 },
  'tank-penyapu-ranjau-44': { palkasl: 0.44, palkasr: 0.44 },
  'tank-perisai-aktif-25': { palkas: 0.48 },
  'tank-perisai-baru-25': { palkas: 0.48 },
  'tank-perisai-tebal-98': { palkas: 0.48 },
  'tank-pipih-turbin-81': { palkas: 0.48 },
  'tank-renang-51': { palkas: 0.45 },
  'tank-ringan-51': { palkas: 0.46 },
  'tank-ringan-pengintai-44': { palkasl: 0.45, palkasr: 0.45 },
  'tank-ringkas-23': { palkas: 0.48 },
  'tank-ringkas-timur-12': { palkas: 0.48 },
  'tank-roda-kecil-67': { palkas: 0.47 },
  'tank-sedang-laras-panjang-44': { palkasl: 0.44, palkasr: 0.44 },
  'tank-telur-66': { palkas: 0.46 },
  'tank-tempurung-53': { palkas: 0.48 },
  'tank-turbin-78': { palkas: 0.47 },
  'tank-turbin-berbata-17': { palkas: 0.47 },
};
/** palka sopir yang cukup digeser titiknya sedikit (masih di dalam lubang palka) */
const GESER_TITIK = { 'tank-bersegi-90': [0, -.1], 'tank-menara-ayun-52': [-.05, 0], 'tank-tapal-kuda-37': [.02, -.05], 'tank-semenanjung-01': [0, -.05], 'kendaraan-tempur-amfibi-11': [0, -.05], 'kendaraan-tempur-kucing-18': [0, -.05], 'kendaraan-tempur-modul-15': [-.04, -.04] };
function sumurSopir(K, id, data, { x, y, z, a, b, rx, orang }) {
  const { zb, rongga } = typeof data === 'number' ? { zb: data } : data;
  const naik = Math.min(.06, Math.max(0, .11 - (z - 1.075 - zb))), zl = z + naik, jok = zl - 1.075, ada = K.isi.find(q => q.kulit && /^(lambung|badan|atas|cangkang_badan)$/.test(q.kunciK) && !q.nama.startsWith('r_'));
  if (ada) { const sumur = `${silinder(.27, .44, x, y, z - .03 - .16 * Math.abs(Math.tan((rx * Math.PI) / 180)) - .22, 'z', 26)} | add(${prismaZ(rrect(Math.max(a * .9, .2), Math.max(b * .9, .2), .08, .08, 3).map(([p, q]) => [p + x, q + y]), z - .3, z + .25)})`; K.isi.filter(q => q.kulit && !/^r_|rok|spat|sisi/.test(q.nama)).forEach(q => q.cuts.push(sumur)); K.add(`${id}_dasar`, silinder(.25, .02, x, y, z - .455, 'z', 24), HITAM); }
  if (naik > .008) K.add(`${id}_bibir`, `${prismaZ(rrect(Math.max(a, .23) + .02, Math.max(b, .23) + .02, .1, .1, 4).map(([p, q]) => [p + x, q + y]), z - .05, zl + .002)} | cut(${prismaZ(rrect(Math.max(a * .9, .21), Math.max(b * .9, .21), .09, .09, 4).map(([p, q]) => [p + x, q + y]), z - .2, zl + .1)})`, K.W.a);
  const dalamC = `${loftZ([[jok - .035, rrect(.24, .32, .09, .09, 4).map(([p, q]) => [p + x, q + y - .1])], [zb + .12, rrect(.34, .44, .11, .11, 4).map(([p, q]) => [p + x, q + y - .1])]])}`; if (rongga && jok - .05 < zb) K.lubangi(ada.kunciK, dalamC);
  if (jok - .05 < zb) K.add(`${id}_cekungan`, `${rongga ? '(' : ''}${loftZ([[jok - .06, rrect(.26, .34, .1, .1, 4).map(([p, q]) => [p + x, q + y - .1])], [zb + .04, rrect(.36, .46, .12, .12, 4).map(([p, q]) => [p + x, q + y - .1])]])}${rongga ? `) | cut(${dalamC})` : ''}`, K.W.a);
  (K.titik.duduk ||= []).push([f(x), f(jok), f(-y - .05), 0, orang, { lantai: .12, maju: .5 }]); return naik;
}
export function palkaTank(K, id, { x = 0, y, z, r = 0, a = r, b = r, engsel = 'b', di = null, rx = 0, tebal = .045, periskop = 0, orang = '', bantal = true, turun = 1.12, dalam = .34, bahan = K.W.b, pegang = true }) {
  const zbSumur = orang && SUMUR[K.kunci]?.[id]; if (zbSumur) { z += sumurSopir(K, id, zbSumur, { x, y, z, a, b, rx, orang }); di = null; orang = ''; bantal = false; }
  if (orang && !/sopir|depan/.test(orang)) turun -= .15;                    // awak menara: dagu di atas senapan atap
  const bulat = r > 0, ex = engsel === 'l' ? -a - .015 : engsel === 'r' ? a + .015 : 0, ey = engsel === 'b' ? b + .015 : engsel === 'd' ? -b - .015 : 0, sx = engsel === 'l' || engsel === 'r';
  const T = q => `${q}${rx ? ` | rot(${f(rx)},0,0)` : ''} | move${P(x, y, z)}`, c = Math.cos((rx * Math.PI) / 180), sn = Math.sin((rx * Math.PI) / 180);
  if (di) {
    K.lubangi(di, T(bulat ? silinder(r * .9, dalam * 2, 0, 0, 0, 'z', 24) : prismaZ(rrect(a * .9, b * .9, .06, .06, 3), -dalam, dalam)));
    K.add(`${id}_dasar`, T(bulat ? silinder(r * .91, .02, 0, 0, -dalam + .012, 'z', 24) : kotak(a * 1.82, b * 1.82, .02, 0, 0, -dalam + .012)), HITAM);
  }
  const gerak = { b: ['x', 0, -1.5], d: ['x', 0, 1.5], l: ['z', 0, 1.5], r: ['z', 0, -1.5] }[engsel];
  K.part(id, [x + ex, y + ey * c, z + ey * sn + .02], gerak, () => {
    K.add('daun', T(bulat ? bubut([[0, -.004], [r, -.004], [r, tebal * .6], [r * .9, tebal], [0, tebal * 1.05]], 26) : `${prismaZ(rrect(a, b, .07, .07, 3), -.004, tebal)} | bevel(sharp,0.01)`), bahan);
    const pj = (sx ? b : a) * .9;
    K.add('engsel', T(`${silinder(.022, pj, ex, ey, .024, sx ? 'y' : 'x', 10)} | add(${sx ? kotak(.12, .05, .022, ex * .84, -pj * .32, tebal + .006) : kotak(.05, .12, .022, -pj * .32, ey * .84, tebal + .006)}) | add(${sx ? kotak(.12, .05, .022, ex * .84, pj * .32, tebal + .006) : kotak(.05, .12, .022, pj * .32, ey * .84, tebal + .006)})`), BESI);
    if (pegang) K.add('gagang', T(pipa(sx ? [[-Math.sign(ex) * a * .55, -.07, tebal * .8], [-Math.sign(ex) * a * .55, -.07, tebal + .05], [-Math.sign(ex) * a * .55, .07, tebal + .05], [-Math.sign(ex) * a * .55, .07, tebal * .8]] : [[-.07, -ey * .55, tebal * .8], [-.07, -ey * .55, tebal + .05], [.07, -ey * .55, tebal + .05], [.07, -ey * .55, tebal * .8]], .011)), BESI);
    if (bantal) K.add('bantal', T(bulat ? silinder(r * .6, .03, 0, 0, -.018, 'z', 18) : kotak(a * 1.2, b * 1.2, .03, 0, 0, -.018, .01)), KULIT);
    if (periskop) { K.add('periskop', T(`${kotak(.19, .13, .09, 0, engsel === 'd' ? b * .3 : -b * .35, tebal + .04, .012)}`), K.W.a); K.add('periskop_kaca', T(kotak(.15, .015, .045, 0, (engsel === 'd' ? b * .3 : -b * .35) - .066, tebal + .05)), KACA); }
  });
  if (orang) { const [gx, gy] = GESER_TITIK[K.kunci] && orang === 'sopir' ? GESER_TITIK[K.kunci] : [0, 0]; K.orang('berdiri', x + gx, y + gy, z - turun, orang); }
}
/** orang duduk utuh di dalam badan pejal tanpa palka di atasnya: rongga kepala digali di semua kulit yang disebut; atap = tinggi atap badan, zb = pelat dasar */
export function dudukDalam(K, x, y, atap, zb, kulit, siapa = 'sopir') {
  const jok = atap - 1.1; kulit.forEach(n => K.lubangi(n, silinder(.26, .46, x, y, atap - .26, 'z', 24)));
  if (jok - .05 < zb) K.add('cekungan', `${loftZ([[jok - .06, rrect(.26, .34, .1, .1, 4).map(([p, q]) => [p + x, q + y - .1])], [zb + .04, rrect(.36, .46, .12, .12, 4).map(([p, q]) => [p + x, q + y - .1])]])}`, K.W.a);
  (K.titik.duduk ||= []).push([f(x), f(jok), f(-y - .05), 0, siapa, { lantai: .12, maju: .5 }]);
}
/** Pintu tegak berengsel. sisi 'l'|'r' (samping), 'b' (belakang), 'd' (depan); (x,y,z) = tengah daun; w = lebar, t = tinggi; engsel = −1|+1: sisi samping → depan|belakang, sisi belakang/depan → kiri|kanan; miring = derajat condong pelat ke dalam di atas */
export function pintuTegak(K, id, { x, y, z, w, t, sisi = 'b', engsel = 1, tebal = .045, miring = 0, bahan = K.W.b, sudut = .05, celah = false, induk = null, buka = 1.7 }) {
  const samping = sisi === 'l' || sisi === 'r', s = sisi === 'l' ? -1 : 1, rz = { b: 180, d: 0, r: 90, l: -90 }[sisi];
  const T0 = b => `${b} | rot(${f(miring)},0,0) | rot(0,0,${rz}) | move${P(x, y, z)}`;                    // bentuk asli menghadap depan (−y)
  const eL = samping ? (sisi === 'r' ? engsel : -engsel) : sisi === 'b' ? -engsel : engsel;                 // sisi engsel di koordinat lokal
  const poros = samping ? [x, y + (engsel * w) / 2, z] : [x + (engsel * w) / 2, y, z], ar = samping ? s * engsel : sisi === 'b' ? -engsel : engsel;
  K.part(id, poros, ['y', 0, ar * buka], () => {
    K.add('daun', T0(`${prismaY(rrect(w / 2, t / 2, sudut, sudut, 3), -tebal, .004)} | bevel(sharp,0.008)`), bahan);
    K.add('engsel', T0(satukan([-.3, .3].map(u => `${silinder(.022, .12, eL * w / 2, -tebal * .6, u * t, 'z', 10)} | add(${kotak(.13, .02, .06, eL * (w / 2 - .06), -tebal - .004, u * t)})`))), BESI);
    K.add('gagang', T0(`${pipa([[-eL * w * .34, -tebal, -.07], [-eL * w * .34, -tebal - .05, -.07], [-eL * w * .34, -tebal - .05, .07], [-eL * w * .34, -tebal, .07]], .012)}`), BESI);
    if (celah) K.add('celah', T0(`${kotak(.17, .03, .06, 0, -tebal - .006, t * .28, .008)}`), KACA);
  });
}
/** Kubah komandan: cincin berkaca + palka bundar. tinggi t; kaca = jumlah blok kaca */
export function kubah(K, id, { x, y, z, r = .33, t = .16, kaca = 7, di = 'cangkang', engsel = 'b', orang = 'komandan', bahan = K.W.a, tirus = 1.06, nama = 'kubah', turun = 1.12 }) {
  K.add(nama, `${bubut([[r * .9, -.05], [r * 1.16, -.05], [r * tirus * 1.04, t * .75], [r * tirus * .98, t], [r * .9, t], [r * .9, -.05]], 28)} | move${P(x, y, z)}`, bahan);
  if (kaca) {
    const rk = r * (tirus + .055);
    K.ulang(`${nama}_kaca`, kotak(r * .5, .05, t * .36), lingkar(kaca, rk, (a, b) => [x + a, y + b, z + t * .5], -Math.PI / 2), KACA, lingkar(kaca, 1, (a, b, w) => [0, 0, (w * 180) / Math.PI + 90], -Math.PI / 2));
    K.ulang(`${nama}_alis`, kotak(r * .56, .07, .022), lingkar(kaca, rk, (a, b) => [x + a, y + b, z + t * .76], -Math.PI / 2), K.W.b, lingkar(kaca, 1, (a, b, w) => [0, 0, (w * 180) / Math.PI + 90], -Math.PI / 2));
  }
  palkaTank(K, id, { x, y, z: z + t, r: r * .96, engsel, orang, turun: turun + t * .5 });
  if (di) { K.lubangi(di, silinder(r * .88, .6, x, y, z, 'z', 24)); K.add(`${id}_dasar`, silinder(r * .9, .02, x, y, z - .27, 'z', 24), HITAM); }
}
/** blok periskop kecil di banyak titik [[x, y, z, putarZ], …] */
export function periskopLuar(K, nama, titik, k = 1) {
  K.ulang(nama, `${prismaX([[-.07, 0], [.07, 0], [.07, .07], [.0, .1], [-.07, .09]].map(([a, b]) => [a * k, b * k]), -.1 * k, .1 * k)} | bevel(sharp,0.008)`, titik.map(p => p.slice(0, 3)), K.W.b, titik.map(p => [0, 0, p[3] || 0]));
  K.ulang(`${nama}_kaca`, kotak(.16 * k, .012, .045 * k, 0, -.072 * k, .055 * k), titik.map(p => p.slice(0, 3)), KACA, titik.map(p => [0, 0, p[3] || 0]));
}

/* =====================================================================================================
   PERLENGKAPAN LUAR
   ===================================================================================================== */
/** pelontar granat asap: tabung n × baris menyebar; (x,y,z) = tengah alas; s = sisi */
export function asap(K, nama, x, y, z, s, { n = 4, baris = 1, arah = 40, dongak = 35, sebar = 9, r = .042, L = .22, jarak = .105, bahan = K.W.b, alas = true } = {}) {
  const pos = [], rot = [], c = Math.cos((arah * Math.PI) / 180), sn = Math.sin((arah * Math.PI) / 180);
  for (let b = 0; b < baris; b++) for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * jarak; pos.push([x + s * u * c, y + u * sn, z + b * jarak]); rot.push([-dongak, 0, s * (arah + (i - (n - 1) / 2) * sebar)]); }
  K.ulang(nama, `${bubut([[0, 0], [r, 0], [r, L], [r * .78, L], [r * .78, L * .8], [0, L * .8]], 12)} | rot(90,0,0)`, pos, bahan, rot);
  K.ulang(`${nama}_tutup`, silinder(r * .77, .02, 0, -L * .86, 0, 'y', 12), pos, HITAM, rot);
  if (alas) K.add(`${nama}_alas`, `${kotak(n * jarak + .03, .07, baris * jarak + .02, 0, .02, (baris - 1) * jarak / 2 - .02, .01)} | rot(0,0,${f(s * arah)}) | move${P(x, y, z)}`, K.W.c);
}
/** senapan mesin atap di gelang/tiang */
export const senapanAtap = (K, x, y, z, o = {}) => senapanMesin(K, `mg${o.id || ''}`, x, y, z + (o.tiang ?? .24) + .04, { tiang: .24, k: 1, ...o });
/** stasiun senjata kendali jauh: tiang putar, badan, laras, kamera; id part = rws */
export function stasiunSenjata(K, id, x, y, z, { k = 1, L = 1.0, laras: lr = .022, bahan = K.W.b, granat = false } = {}) {
  const S = b => `${b} | scale(${k},${k},${k}) | move${P(x, y, z)}`;
  K.part(id, [x, y, z], ['y', -1.2, 1.2], () => {
    K.add('alas', S(bubut([[0, -.02], [.19, -.02], [.19, .05], [.12, .09], [.12, .16], [0, .16]], 20)), K.W.c);
    K.add('garpu', S(satukan([kotak(.36, .16, .05, 0, 0, .18, .01), kotak(.045, .2, .26, -.16, 0, .3, .012), kotak(.045, .2, .26, .16, 0, .3, .012)])), bahan);
    K.add('badan', S(satukan([kotak(.13, .55, .14, 0, .05, .36, .015), kotak(.05, .2, .05, 0, -.12, .45)])), SENJATA);
    K.add('laras', S(`${bubut([[0, 0], [lr * 1.7, 0], [lr * 1.7, L * .28], [lr, L * .3], [lr * .9, L * .92], [lr * 1.5, L * .93], [lr * 1.5, L], [0, L]], 12)} | rot(90,0,0) | move(0,-0.2,0.37)`), SENJATA);
    K.add('peti', S(kotak(.15, .36, .24, .27, .05, .33, .015)), K.W.a);
    K.add('kamera', S(`${kotak(.15, .26, .2, -.27, -.02, .37, .02)} | add(${kotak(.17, .06, .02, -.27, -.14, .48)})`), K.W.a);
    K.add('kamera_kaca', S(`${silinder(.045, .02, -.27, -.155, .41, 'y', 14)} | add(${silinder(.03, .02, -.27, -.155, .32, 'y', 12)})`), KACA);
    if (granat) asap(K, 'granat', x - .27 * k, y + .15 * k, z + .5 * k, 1, { n: 2, arah: 0, r: .035, L: .16 });
  });
}
/** teropong panorama komandan (kepala berputar) */
export function panorama(K, id, x, y, z, { r = .13, t = .32, bahan = K.W.a, tiang = .12, kotakan = false } = {}) {
  K.add(`${id}_tiang`, `${bubut([[0, -.04], [r * 1.25, -.04], [r * 1.15, tiang * .5], [r * .85, tiang], [0, tiang]], 20)} | move${P(x, y, z)}`, K.W.b);
  K.part(id, [x, y, z], ['y', -1.5, 1.5], () => {
    K.add('kepala', kotakan ? kotak(r * 2.1, r * 2.3, t, x, y, z + tiang + t / 2, .03) : `${bubut([[0, 0], [r, 0], [r, t * .82], [r * .8, t], [0, t]], 20)} | add(${kotak(r * 1.5, r * .9, t * .72, 0, -r * .6, t * .46, .015)}) | move${P(x, y, z + tiang)}`, bahan);
    const yd = kotakan ? r * 1.15 : r * 1.06;
    K.add('kaca', `${kotak(r * 1.1, .02, t * .42, x, y - yd, z + tiang + t * .55, .006)}`, KACA);
    K.add('alis', kotak(r * 1.5, .09, .018, x, y - yd - .02, z + tiang + t * .82), K.W.b);
  });
}
/** rumah bidik penembak berpintu: kaca menghadap depan */
export function bidik(K, nama, x, y, z, { w = .42, d = .45, t = .24, dua = true, bahan = K.W.a } = {}) {
  K.add(nama, `${prismaX([[-d / 2, 0], [d / 2, 0], [d / 2, t * .8], [d * .3, t], [-d / 2 - .03, t], [-d / 2 - .03, t * .86], [-d / 2, t * .84]], -w / 2, w / 2)} | bevel(sharp,0.015) | cut(${kotak(w * .84, .12, t * .62, 0, -d / 2, t * .45)}) | move${P(x, y, z)}`, bahan);
  K.add(`${nama}_kaca`, dua ? `${kotak(w * .42, .015, t * .5, x - w * .2, y - d / 2 + .055, z + t * .45)} | add(${kotak(w * .3, .015, t * .5, x + w * .24, y - d / 2 + .055, z + t * .45)})` : kotak(w * .8, .015, t * .55, x, y - d / 2 + .055, z + t * .45), KACA);
}
/** rak keranjang pipa di belakang menara + muatan. jalur = [[x,y], …] denah pagar (terbuka), z0 = alas, t = tinggi */
export function rakMenara(K, jalur, z0, t, { nama = 'rak', tingkat = 3, bahan = K.W.b, r = .016, tiap = .28, muatan = [], alas = 0 } = {}) {
  deret(0, 1, tingkat).forEach(u => K.add(nama, pipa(jalur.map(([x, y]) => [x, y, z0 + u * t]), r), bahan));
  const tiang = [];
  for (let i = 0; i + 1 < jalur.length; i++) { const [a, b] = [jalur[i], jalur[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / tiap)); for (let k = i ? 1 : 0; k <= n; k++) tiang.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, z0 + t / 2]); }
  K.ulang(`${nama}_tiang`, kotak(.022, .022, t), tiang, bahan);
  if (alas) { const xs = jalur.map(p => p[0]), ys = jalur.map(p => p[1]); K.ulang(`${nama}_alas`, kotak(Math.max(...xs) - Math.min(...xs), .02, .014), deret(Math.min(...ys) + .04, Math.max(...ys) - .03, alas).map(y => [(Math.max(...xs) + Math.min(...xs)) / 2, y, z0]), bahan); }
  muatan.forEach(([jenis, x, y, p, q, w], i) => {
    if (jenis === 'gulung') gulungan(K, `muatan${i}`, x, y, z0 + q + .01, p, q, w ? KANVAS_TUA : KANVAS);
    if (jenis === 'tas') { K.add(`muatan${i}`, `${kotak(p, q, .3, x, y, z0 + .16, .05)}`, w ? KANVAS_TUA : KANVAS); K.add(`muatan${i}_tali`, `${kotak(.03, q + .01, .31, x - p * .25, y, z0 + .16, .03)} | add(${kotak(.03, q + .01, .31, x + p * .25, y, z0 + .16, .03)})`, KULIT); }
    if (jenis === 'peti') { K.add(`muatan${i}`, `${kotak(p, q, .24, x, y, z0 + .125, .015)} | add(${kotak(p + .015, q + .015, .03, x, y, z0 + .2, .006)})`, w ? CAT('#565d42') : K.W.c); }
  });
}
/** lampu depan bundar di banyak titik, dengan pelindung batang */
export function lampu(K, nama, titik, r = .085, { jaga = true, bahan = K.W.a, kaca = LAMPU } = {}) {
  K.ulang(nama, `${bubut([[0, -r * 1.2], [r * .7, -r], [r, -r * .2], [r * 1.08, r * .3], [r * .9, r * .3], [r * .88, .0], [0, 0]], 16)} | rot(90,0,0)`, titik, bahan);
  K.ulang(`${nama}_kaca`, silinder(r * .88, .02, 0, -.012, 0, 'y', 16), titik, kaca);
  if (jaga) K.ulang(`${nama}_jaga`, pipa([[-r * 1.5, r * 1.6, -r], [-r * 1.5, -r * .9, -r * .2], [-r * .9, -r * 1.1, r * 1.5], [r * .9, -r * 1.1, r * 1.5], [r * 1.5, -r * .9, -r * .2], [r * 1.5, r * 1.6, -r]], .012), titik, bahan);
}
export const lampuBelakang = (K, titik, nama = 'lampu_belakang') => { K.ulang(nama, kotak(.13, .05, .08, 0, 0, 0, .012), titik, HITAM); K.ulang(`${nama}_kaca`, kotak(.09, .02, .045, 0, .022, 0), titik, LAMPU_MERAH); };
/** kait derek di titik; arah −1 depan, +1 belakang */
export const kaitTank = (K, nama, titik, arah = -1) => K.ulang(nama, `${pipa([[-.055, 0, 0], [-.055, arah * .11, 0], [.055, arah * .11, 0], [.055, 0, 0]], .022)} | add(${kotak(.18, .05, .11)})`, titik, BESI);
/** kabel derek melingkar lentur dengan mata */
export function kabel(K, nama, titik, r = .02) { K.add(nama, pipa(titik, r), BAJA_TUA); K.ulang(`${nama}_mata`, 'torus(0.055,0.02,segs=12,rings=6)', [titik[0], titik.at(-1)], BESI); }
/** perkakas di spatbor/sisi: sekop, kapak, linggis; bidang atas (z tetap) memanjang y */
export function perkakas(K, nama, x, y, z, { tegak = false, s = 1 } = {}) {
  const R = b => `${b}${tegak ? ` | rot(0,${s * 90},0)` : ''} | move${P(x, y, z)}`;
  K.add(`${nama}_gagang`, R(`${silinder(.018, 1.0, 0, .05, .02, 'y', 8)} | add(${silinder(.017, .8, .13, .1, .02, 'y', 8)})`), GAGANG);
  K.add(`${nama}_mata`, R(`${prismaZ([[-.1, -.72], [0, -.76], [.1, -.72], [.1, -.5], [.04, -.45], [-.04, -.45], [-.1, -.5]], .012, .03)} | add(${prismaZ([[.03, -.32], [.23, -.36], [.23, -.18], [.03, -.24]], .008, .034)}) | add(${silinder(.014, 1.1, -.13, 0, .02, 'y', 6)})`), BESI);
  K.add(`${nama}_klem`, R(`${kotak(.36, .035, .05, 0, -.14, .02)} | add(${kotak(.36, .035, .05, 0, .42, .02)})`), HITAM);
}
/** drum/tong bahan bakar rebah: sumbu 'x' atau 'y', panjang L */
export function drum(K, nama, titik, R, L, sumbu = 'x', bahan = K.W.a) {
  const p = `${bubut([[0, -L / 2], [R * .9, -L / 2], [R * .9, -L / 2 + .02], [R, -L / 2 + .02], [R, -L * .2], [R * 1.04, -L * .18], [R * 1.04, -L * .14], [R, -L * .12], [R, L * .12], [R * 1.04, L * .14], [R * 1.04, L * .18], [R, L * .2], [R, L / 2 - .02], [R * .9, L / 2 - .02], [R * .9, L / 2], [0, L / 2]], 20)} | rot(${sumbu === 'x' ? '0,90,0' : '90,0,0'})`;
  K.ulang(nama, p, titik, bahan);
  K.ulang(`${nama}_pita`, silinder(R * 1.05, .035, 0, 0, 0, sumbu, 20), titik.flatMap(([x, y, z]) => [-.36, .36].map(u => (sumbu === 'x' ? [x + u * L, y, z] : [x, y + u * L, z]))), K.W.c);
}
/** balok kayu penarik (batang pohon) melintang */
export function balok(K, nama, x, y, z, L, r = .11, sumbu = 'x') {
  K.add(nama, `${bubut([[0, -L / 2], [r * .9, -L / 2], [r, -L / 2 + .03], [r * .96, 0], [r * 1.02, L / 2 - .03], [r * .9, L / 2], [0, L / 2]], 10)} | rot(${sumbu === 'x' ? '0,90,0' : '90,0,0'}) | move${P(x, y, z)}`, GAGANG);
  K.ulang(`${nama}_rantai`, silinder(r * 1.08, .04, 0, 0, 0, sumbu, 10), [-.3, .3].map(u => (sumbu === 'x' ? [x + u * L, y, z] : [x, y + u * L, z])), HITAM);
}
/** bata reaktif: grid nu × nv dari asal, langkah vektor U dan V, ukuran [w,d,t], rotasi tetap. lewati(i,j) = true → kosong */
export function bata(K, nama, { asal, nu, nv = 1, U, V = [0, 0, 0], ukuran, rot = [0, 0, 0], bahan = K.W.a, lewati = () => false, mur = true, cerminkan = false }) {
  const p = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) if (!lewati(i, j)) p.push(asal.map((v, k) => v + i * U[k] + j * V[k]));
  const [w, d, t] = ukuran, b = `${kotak(w, d, t, 0, 0, t / 2, Math.min(.014, t * .2))}${mur ? ` | add(${silinder(.014, .02, -w * .3, 0, t + .004, 'z', 6)}) | add(${silinder(.014, .02, w * .3, 0, t + .004, 'z', 6)})` : ''}`;
  K.ulang(nama, b, p, bahan, p.map(() => rot));
  if (cerminkan) K.ulang(nama, b, p.map(([x, y, z]) => [-x, y, z]), bahan, p.map(() => [rot[0], -rot[1], -rot[2]]));
}
/** pagar bilah antiroket (slat): lintasan denah [[x,y], …], z0..z1, n bilah */
export function sangkar(K, nama, jalur, z0, z1, { n = 5, bahan = K.W.c, t = .035, tiap = .5, tebal = .012 } = {}) {
  const bilah = [], rb = [], tiang = [], L0 = [];
  for (let i = 0; i + 1 < jalur.length; i++) {
    const [a, b] = [jalur[i], jalur[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), sudut = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    K.ulang(`${nama}_bilah`, kotak(l, tebal, t), deret(z0, z1, n).map(z => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z]), bahan, deret(z0, z1, n).map(() => [0, 0, sudut]));
    const m = Math.max(1, Math.round(l / tiap));
    for (let k = i ? 1 : 0; k <= m; k++) tiang.push([a[0] + ((b[0] - a[0]) * k) / m, a[1] + ((b[1] - a[1]) * k) / m, (z0 + z1) / 2]);
  }
  K.ulang(`${nama}_tiang`, kotak(.03, .03, z1 - z0 + .06), tiang, bahan);
}
/** knalpot kotak bersirip di sisi/belakang; arah 'y' keluar belakang */
export const knalpot = (K, nama, titik, { w = .36, d = .12, t = .2 } = {}) => { K.ulang(nama, `${kotak(w, d, t, 0, 0, 0, .015)} | cut(${kotak(w * .84, d, t * .76, 0, d * .5, 0)})`, titik, BAJA_TUA); K.ulang(`${nama}_sirip`, kotak(w * .84, .014, .02), titik.flatMap(([x, y, z]) => [-.25, 0, .25].map(u => [x, y + d * .3, z + u * t])), HITAM); };
export const pegangan2 = (K, nama, titik, l = .24, sumbu = 'y', keluar = [0, 0, .06], bahan = BESI) => K.ulang(nama, pipa(sumbu === 'y' ? [[0, -l / 2, 0], [keluar[0], -l / 2, keluar[2]], [keluar[0], l / 2, keluar[2]], [0, l / 2, 0]] : sumbu === 'x' ? [[-l / 2, 0, 0], [-l / 2, keluar[1], keluar[2]], [l / 2, keluar[1], keluar[2]], [l / 2, 0, 0]] : [[0, 0, -l / 2], [keluar[0], keluar[1], -l / 2], [keluar[0], keluar[1], l / 2], [0, 0, l / 2]], .012), titik, bahan);

export { acak, gelap, satukan, lingkar, deret, DUA, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, loftZ, loftTelur, bubut, bubutY, cr, rrect, f, P, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA, LAMPU, LAMPU_MERAH, GAGANG, KANVAS, KANVAS_TUA, KULIT, senapanMesin, gulungan, antena, potong, KIRI };
export { jeriken, KAYU, BENING, tulis, M, hex, pegangan, laras, rudal, badan, cangkang, loftY, KREM, KREM2, susut } from './alat-perang.mjs';

/* ================= tambahan: menara & bak terbuka ================= */
/** poligon separuh kanan digeser ke dalam (skala ke pusat denah) */
const susutDenah = (h, d) => { const ys = h.map(p => p[1]), a = Math.min(...ys), b = Math.max(...ys), c = (a + b) / 2, k = 1 - (2 * d) / (b - a); return h.map(([x, y]) => [Math.max(0, x - d), c + (y - c) * k]); };
/** bak/menara terbuka di atas: aras seperti menaraLas; tebal dinding, alas = tebal lantai */
export function bakTerbuka(K, aras, { nama = 'cangkang', tebal = .03, alas = .04, potongan = [], ...o } = {}) {
  const penuh = h => cermin(h), z0 = aras[0][0], n = aras.length - 1;
  const dalam = aras.map(([z, h], i) => [i === 0 ? z0 + alas : i === n ? z + .03 : z, penuh(susutDenah(h, tebal))]);
  return K.kulitC(nama, potong(`${loftZ(aras.map(([z, h]) => [z, penuh(h)]))} | bevel(sharp,0.008)`, [loftZ(dalam), ...potongan]), o);
}
/** sungsang meriam terbuka (dipasang di dalam part laras): y = pangkal laras, ke belakang +y */
export function sungsangTank(K, x, y, z, k = 1) {
  K.add('sungsang', `${kotak(.3 * k, .36 * k, .32 * k, x, y + .15 * k, z, .025)} | add(${kotak(.02, .7 * k, .24 * k, x - .2 * k, y + .6 * k, z - .02)}) | add(${kotak(.02, .7 * k, .24 * k, x + .2 * k, y + .6 * k, z - .02)})`, K.W.c);
  K.add('hentak', `${silinder(.045 * k, .7 * k, x - .1 * k, y - .1 * k, z + .2 * k, 'y', 12)} | add(${silinder(.045 * k, .7 * k, x + .1 * k, y - .1 * k, z + .2 * k, 'y', 12)})`, BESI);
  K.add('roda_putar', `torus(0.11,0.012,segs=16,rings=5) | rot(0,90,0) | move${P(x - .32 * k, y + .2, z - .1)}`, HITAM);
}
/** peluru berdiri/rebah di rak */
export const rakPeluru = (K, nama, titik, { r = .045, L = .75, putar = [0, 0, 0] } = {}) => K.ulang(nama, bubut([[0, 0], [r, 0], [r * .94, L * .6], [r * .66, L * .66], [r * .62, L * .82], [0, L]], 10), titik, M('brass', hex('#b8934c'), .35, .8), titik.map(() => putar));
export const kursiTank = (K, nama, titik, t = .34) => K.ulang(nama, `${silinder(.16, .05, 0, 0, t, 'z', 16)} | add(${silinder(.025, t, 0, 0, t / 2, 'z', 8)}) | add(${kotak(.3, .05, .22, 0, .17, t + .2, .02)})`, titik, KULIT);
export { SETIR_TANK };
const SETIR_TANK = (K, nama, x, y, z) => K.add(nama, satukan(DUA.map(([s]) => pipa([[x + s * .13, y, z], [x + s * .13, y + .04, z + .4]], .016))), HITAM);

/* ================= tambahan: rakitan isi menara & geladak (tank pasca-1945) ================= */
/** isi atap menara: kom/pen = {x,y,z, kubah?|r|a,b, …}; peris = [[x,y,z,rz]…]; asap = [[x,y,z,s,opsi]…]; antena = [[x,y,z,L]…]; mg = [x,y,z,opsi]; kipas = [x,y,z,r]; gelang = [[x,y,z]…] */
export function isiAtap(K, { kom, pen, peris, asap: as, antena: an, mg, kipas, gelang, terpal, bak: bk, pegang } = {}) {
  if (kom) (kom.kubah ? kubah(K, 'palkak', { r: .32, t: .16, kaca: 7, ...kom }) : palkaTank(K, 'palkak', { di: 'cangkang', orang: 'komandan', ...(kom.a ? {} : { r: .28 }), ...kom }));
  if (pen) palkaTank(K, 'palkap', { di: 'cangkang', orang: 'pengisi', ...(pen.a ? {} : { r: .26 }), ...pen });
  if (peris) periskopLuar(K, 'periskop', peris);
  (as || []).forEach(([x, y, z, s, o], i) => asap(K, 'asap' + i, x, y, z, s, o));
  (an || []).forEach(([x, y, z, L = 1.9], i) => antena(K, 'antena' + (i || ''), x, y, z, L));
  if (mg) senapanAtap(K, mg[0], mg[1], mg[2], { tiang: .24, k: 1.05, ...(mg[3] || {}) });
  if (kipas) K.add('kipas', `${bubut([[0, 0], [kipas[3] || .15, 0], [kipas[3] || .15, .06], [0, .1]], 18)} | move${P(...kipas.slice(0, 3))}`, K.W.b);
  if (gelang) K.ulang('gelang', 'torus(0.055,0.017,segs=12,rings=6) | rot(90,0,0)', gelang, BESI);
  if (terpal) gulungan(K, 'terpal', ...terpal);
  if (bk) bak(K, 'bak_menara', bk);
  if (pegang) pegangan2(K, 'pegangan', pegang, .32, 'y', [0, 0, .08]);
}
/** meriam utama di dalam menara: poros (x,y,z); mantel = {a,t,d,dy,e,tirus} atau fungsi; kerah = [r0, r1, L]; sisanya larasTank; mg = [dx, dy] */
export function meriamUtama(K, { x = 0, y, z, naik = .3, turun = .1, mantel: mt, kerah, mg, id = 'laras', isi, ...o }) {
  K.part(id, [x, y, z], ['x', -naik, turun], () => {
    let yy = y;
    if (typeof mt === 'function') mt(); else if (mt) { mantel(K, { x, y: y - (mt.dy ?? .15), z, d: .26, tirus: .82, ...mt }); yy = y - (mt.dy ?? .15) - (mt.d || .26) * .5; }
    if (kerah) { K.add('kerah', bubutY([[0, -.12], [kerah[0], -.12], [kerah[0], kerah[2] * .3], [kerah[1], kerah[2]], [0, kerah[2]]], x, yy, z, 22), K.W.b); yy -= kerah[2] - .04; }
    larasTank(K, { x, y: yy, z, ...o });
    if (mg) K.add('mg', silinder(.024, .3, x + mg[0], y - (mg[1] ?? .4), z + (mg[2] || 0), 'y', 10), SENJATA);
    if (isi) isi(yy);
  });
}
/** kelengkapan geladak lambung. kisi [[x,y,z,w,d,n,rx]…]; kait = [x, yd, zd, yb, zb]; lampu titik; ekor = [[x,y,z]…]; bak daftar; cerminkan kisi bila x > 0 */
export function geladak(K, { kisi: ks = [], kait, lampu: lp, ekor, bak: bk, alat, kabel: kb, tutup = [] }) {
  ks.forEach(([x, y, z, w, d, n = 7, rx = 0], i) => (x ? DUA.map(([s]) => s * x) : [0]).forEach(xx => kisi(K, 'kisi' + i, { x: xx, y, z, w, d, n, rx })));
  tutup.forEach(([w, d, t, x, y, z, rx = 0]) => K.add('tutup_mesin', kotak(w, d, t, x, y, z, .012, [rx, 0, 0]), K.W.b));
  if (kait) { kaitTank(K, 'kait', DUA.map(([s]) => [s * kait[0], kait[1], kait[2]])); kaitTank(K, 'kait_belakang', DUA.map(([s]) => [s * kait[0], kait[3], kait[4]]), 1); }
  if (lp) lampu(K, 'lampu', lp, .08); if (ekor) lampuBelakang(K, ekor); if (bk) bak(K, 'peti', bk);
  if (alat) perkakas(K, 'alat', ...alat); if (kb) kabel(K, 'kabel', kb);
}
