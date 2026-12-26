// Alat keluarga meriam: laras + buaian + sungsang, perisai, ekor, roda kayu/padat, kereta atas, kursi juru tembak, perbekalan.
// Tidak membuat aset. Dipakai kit-alut-artileri.mjs (meriam tarik) dan kit-alut-artileri-2.mjs (swagerak).
// Frame Sculta: x kanan, y belakang (DEPAN = −y), z atas, meter. Jarak `d` pada laras = maju dari poros dongak (trunnion).
import {
  Rakit, PERANG_POROS, PERANG_ANAK, kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, bubut, bubutX, bubutY, deret, lingkar, lengkung, DUA, CAT, KARET, BESI, BAJA_TUA, HITAM, SENJATA, KROM, KACA,
  KAYU, GAGANG, KANVAS, KULIT, TALI, rodaBan, f, M, hex, P, pts2, cr, rrect,
} from './alat-perang.mjs';
export * from './alat-perang.mjs';

/* ---------- perakit ---------- */
const rad = a => (a * Math.PI) / 180, der = a => (a * 180) / Math.PI;
const kali = (A, B) => A.map((b, i) => [0, 1, 2].map(j => A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]));
export const matriks = ([a, b, c]) => {                                        // Rz·Ry·Rx, sama dengan urutan rot(a,b,c)
  const [ca, sa, cb, sb, cc, sc] = [a, b, c].flatMap(v => [Math.cos(rad(v)), Math.sin(rad(v))]);
  return [[cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa], [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa], [-sb, cb * sa, cb * ca]];
};
const sudut = m => {
  if (Math.abs(m[2][0]) > 1 - 1e-7) { const s = -Math.sign(m[2][0]); return [der(Math.atan2(s * m[0][1], m[1][1])), 90 * s, 0]; }
  return [der(Math.atan2(m[2][1], m[2][2])), der(Math.asin(-m[2][0])), der(Math.atan2(m[1][0], m[0][0]))];
};
export const putarTitik = (m, p) => m.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);

let nomor = 0;
/** Rakit yang bisa ditempelkan ke rakitan lain dengan putaran bebas; temp() mengembalikan nama rujukannya */
export class Sub extends Rakit {
  constructor(kunci = '') { super(kunci); this.sid = `t${nomor++}`; }
  temp(n, b) { const t = `${this.sid}${n}`; this.isi.push({ temp: `_${t} = ${b}` }); return `_${t}`; }
  /** tempel L: awalan nama ('r_laras_'), geser [x,y,z], putar [rx,ry,rz] derajat */
  tempel(L, awalan = '', [x, y, z] = [0, 0, 0], rot = [0, 0, 0]) {
    const m = matriks(rot), nol = !rot[0] && !rot[1] && !rot[2];
    const nama = n => (n.startsWith('r_') ? n : awalan + n);
    L.isi.forEach(q => {
      if (q.temp) this.isi.push(q);
      else if (q.titik) this.ulang(nama(q.nama), q.bentuk, q.titik.map(p => putarTitik(m, p).map((v, i) => v + [x, y, z][i])), q.bahan, nol ? q.putar : (q.putar || q.titik.map(() => [0, 0, 0])).map(r => sudut(kali(m, matriks(r)))));
      else this.add(nama(q.nama), `${q.bentuk}${nol ? '' : ` | rot${P(...rot)}`} | move${P(x, y, z)}`, q.bahan);
    });
    return this;
  }
  // titik orang dalam koordinat Sculta → engine
kulit(nama, luar, lubang, buka, bahan, awalan = '') {                         // sama dengan Rakit.kulit, memakai nama acuan unik
    const t = this.temp(`k${this.isi.length}`, [luar, ...lubang.map(b => `cut(${b})`)].join(' | '));
    Object.entries(buka).forEach(([id, w]) => this.add(`r_${id}_${nama}`, `${t} | intersect(${w})`, bahan));
    this.add(awalan + nama, [t, ...Object.values(buka).map(w => `cut(${w})`)].join(' | '), bahan);
  }
    duduk(x, y, z, ry, siapa, opsi) { (this.D.titik.duduk ||= []).push([+f(x), +f(z), +f(-y), ry, siapa, ...(opsi ? [opsi] : [])]); }
  berdiri(x, y, z, ry, siapa) { (this.D.titik.berdiri ||= []).push([+f(x), +f(z), +f(-y), ry, siapa]); }
  /** daftarkan part gerak: poros titik Sculta, sumbu, batas, induk */
  part(id, [x, y, z], sumbu, a, b, induk) { this.D.poros[id] = [+f(x), +f(z), +f(-y)]; if (sumbu) this.D.gerak[id] = [sumbu, a, b]; if (induk) this.D.anak[id] = induk; }
}
/** pendaftar aset: aset(kunci, data, K => …) mengisi ASET & DATA; poros/gerak/titik dicatat sambil membangun */
export function pendaftar() {
  const ASET = {}, DATA = {};
  const aset = (kunci, d, buat) => {
    const K = new Sub(kunci), D = { halus: 24, kotor: .5, ...d };
    D.poros = { ...d.poros }; D.anak = { ...d.anak }; D.gerak = { ...d.gerak }; D.titik = { ...d.titik };
    K.D = D; PERANG_POROS[kunci] = D.poros; PERANG_ANAK[kunci] = D.anak;
    buat(K);
    if (!Object.keys(D.anak).length) delete D.anak;
    const baris = K.baris;
    ASET[kunci] = Object.assign(() => baris, { buat }); DATA[kunci] = D;   // buat: untuk aset turunan di kit cerita
  };
  return { ASET, DATA, aset };
}

/* ---------- warna cat ---------- */
export const W = {
  zaitun: ['#76774f', '#606240'], zaitunTua: ['#666c49', '#525839'], hijauTimur: ['#6d7850', '#58623f'], hijauTimur2: ['#6a7760', '#56624d'], hijauNato: ['#747d61', '#5d664c'],
  kuningTua: ['#b09a62', '#958150'], abuLapangan: ['#7b827a', '#656b63'], abuHijau: ['#828a70', '#6b725a'], abuBiru: ['#879aa3', '#6f808a'], khaki: ['#988c5e', '#7f744d'], perunggu: ['#6a725b', '#555c48'],
  pasir: ['#bba677', '#a08c65'], hijauKini: ['#7c8169', '#646a54'], abuKini: ['#8a918b', '#717873'], hijauTiongkok: ['#717a55', '#5b6344'],
};
export const cat = (n, r = .72) => (W[n] || n).map(h => CAT(h, r));
export const KUNINGAN = M('brass', hex('#b8934c'), .35, .8);
export const BAJA = M('iron', hex('#8a8c88'), .38, .6);
const BULU = M('sack', hex('#a99d82'), .95);

/* ---------- batang antara dua titik ---------- */
export const batang = (a, b, r) => pipa([a, b], r);
const siluetXZ = (g, y0, y1) => prismaY(g, y0, y1);

/* =====================================================================================================
   LARAS
   ===================================================================================================== */
/** rem moncong di ujung laras; kembali [panjang, fn(L, d0, r, kal, bahan)] */
const REM = {
  // dua sekat: tabung bertingkap samping, bibir melebar
  ganda: (L, d, r, k, b, q = 1) => {
    const R = r * 1.75 * q, p = r * 6.2 * q, t = [[k, 0], [r * 1.12, 0], [R * .82, p * .08], [R * .82, p * .2], [R, p * .4], [R, p * .5], [R * .8, p * .56], [R * .82, p * .72], [R, p * .92], [R, p], [k, p], [k, 0]];
    L.add('rem', `${bubutY(t, 0, -d, 0, 26)} | cut(${kotak(R * 4, p * .19, R * 1.02, 0, -d - p * .27, 0)}) | cut(${kotak(R * 4, p * .2, R * 1.02, 0, -d - p * .7, 0)})`, b);
    return p;
  },
  // satu sekat besar melebar (gaya G5 / 2S19)
  tunggal: (L, d, r, k, b, q = 1) => {
    const R = r * 1.9 * q, p = r * 5.2 * q;
    L.add('rem', `${bubutY([[k, 0], [r * 1.15, 0], [r * 1.2, p * .15], [R, p * .34], [R, p * .42], [r * 1.35, p * .5], [r * 1.35, p * .7], [R, p * .92], [R, p], [k, p], [k, 0]], 0, -d, 0, 26)} | cut(${kotak(R * 4, p * .3, r * 2.1, 0, -d - p * .62, 0)}) | cut(${kotak(R * 4, p * .1, r * 1.9, 0, -d - p * .24, 0)})`, b);
    return p;
  },
  // banyak celah miring (gaya Soviet/Swedia)
  celah: (L, d, r, k, b, q = 1, n = 5) => {
    const R = r * 1.45, p = r * 7.5 * q;
    L.add('rem', bubutY([[k, 0], [r * 1.05, 0], [R, p * .06], [R, p * .96], [R * .94, p], [k, p], [k, 0]], 0, -d, 0, 26), b);
    const dd = deret(.16, .88, n);
    L.ulang('rem_celah', kotak(R * .12, p * .5 / n, R * 1.15, 0, 0, 0, 0, [-22, 0, 0]), dd.flatMap(u => [[-R * .965, -d - p * u, 0], [R * .965, -d - p * u, 0]]), HITAM);
    L.ulang('rem_rusuk', bubutY([[R * .98, -p * .016], [R * 1.07, -p * .012], [R * 1.07, p * .012], [R * .98, p * .016], [R * .98, -p * .016]], 0, 0, 0, 22), [...dd.slice(1).map((u, i) => (u + dd[i]) / 2), .05, .95].map(u => [0, -d - p * u, 0]), b);
    return p;
  },
  // tabung berlubang kecil ("lada")
  lada: (L, d, r, k, b, q = 1, n = 7) => {
    const R = r * 1.34, p = r * 8.5 * q;
    L.add('rem', bubutY([[k, 0], [r * 1.02, 0], [R, p * .07], [R * .97, p * .97], [R * .9, p], [k, p], [k, 0]], 0, -d, 0, 24), b);
    const a = 8, c = deret(.14, .9, n).flatMap((u, i) => Array.from({ length: a }, (_, j) => [u, (360 / a) * (j + (i % 2) / 2)]));
    L.ulang('rem_lubang', silinder(R * .17, R * .1, 0, 0, 0, 'z', 8), c.map(([u, t]) => [R * .955 * Math.sin(rad(t)), -d - p * u, R * .955 * Math.cos(rad(t))]), HITAM, c.map(([, t]) => [0, t, 0]));
    return p;
  },
  // tiga sekat ramping (2A65)
  tiga: (L, d, r, k, b, q = 1) => {
    const R = r * 1.7 * q, p = r * 7.6 * q, g = [[k, 0], [r * 1.1, 0]];
    [.12, .42, .72].forEach(u => g.push([r * 1.25, p * u], [R * .95, p * (u + .13)], [R, p * (u + .17)], [R, p * (u + .22)], [r * 1.25, p * (u + .25)]));
    L.add('rem', `${bubutY([...g, [r * 1.25, p], [k, p], [k, 0]], 0, -d, 0, 26)}${[.17, .47, .77].map(u => ` | cut(${kotak(R * 4, p * .1, r * 1.7, 0, -d - p * u, 0)})`).join('')}`, b);
    return p;
  },
  // cincin penebal di moncong
  bibir: (L, d, r, k, b, q = 1) => {
    const p = r * 2.2 * q;
    L.add('rem', bubutY([[k, 0], [r * .98, 0], [r * 1.14, p * .3], [r * 1.22, p * .55], [r * 1.22, p * .85], [r * 1.12, p], [k, p], [k, 0]], 0, -d, 0, 26), b);
    return p;
  },
  // corong peredam kilat
  corong: (L, d, r, k, b, q = 1) => {
    const p = r * 8 * q, R = r * 2.1;
    L.add('rem', bubutY([[k, 0], [r * 1.25, 0], [r * 1.25, p * .12], [r * 1.12, p * .16], [R, p * .96], [R, p], [R * .9, p], [r * .96, p * .22], [k, p * .2], [k, 0]], 0, -d, 0, 22), b);
    return p;
  },
};

/**
 * Laras lengkap di sumbu y, poros dongak di titik asal. Kembali Sub (tempel dengan 'r_laras_').
 * kal = kaliber; depan/belakang = jarak moncong (tanpa rem) & muka sungsang dari poros; rb/rm = jari-jari pangkal/moncong; tebal = panjang bagian tebal
 * naik = tinggi sumbu laras di atas poros; rem = kunci REM; evak = [jarak, panjang, jari] kantong asap; selubung = [jari, dari, sampai]
 * buaian = {w,h,z,dari,sampai,bulat}; tabung = [[x,z,r,dari,sampai,bahan?],…]; klem = [d,…]; sungsang = 'baji'|'ulir'|'mendatar'|null, sw/sh/sp ukurannya
 * busur = jari busur gigi dongak (0 = tanpa); jaga = pagar hentakan
 */
export function larasMeriam({ kal, depan, belakang = 1, rb = kal * 1.15, rm = kal * .72, tebal = depan * .3, naik = 0, rem = 'bibir', remSkala = 1, remN, ruas, evak, selubung, buaian, tabung = [], klem = [], cincin = [],
  sungsang = 'baji', sw = rb * 2.5, sh = rb * 2.6, sp = rb * 3, terbuka = 1, busur = 0, busurX = .12, jaga = 0, poros = 0, catA, catB, remCat = catB, larasCat = catA, sayap = 0 }) {
  const G = new Sub(), L = new Sub(), k = kal / 2, a = -belakang + sp * .8;
  const prof = ruas || [[rb, a], [rb, tebal * .5], [rb * .95, tebal * .5 + rb * .3], [rb * .9, tebal], [(rb * .9 + rm) / 2 * .98, tebal + (depan - tebal) * .45], [rm, depan]];
  L.add('tabung', bubutY([[0, prof[0][1]], ...prof, [k, prof.at(-1)[1]], [k, prof.at(-1)[1] - Math.min(.5, depan * .15)], [0, prof.at(-1)[1] - Math.min(.5, depan * .15)]], 0, 0, 0, 28), larasCat);
  let ujung = depan;
  if (rem) ujung += REM[rem](L, depan - .01, rm, k, remCat, remSkala, remN);
  cincin.forEach(([d, r, t = .04]) => L.add('cincin', bubutY([[r * .8, -t], [r, -t * .8], [r, t * .8], [r * .8, t], [r * .8, -t]], 0, -d, 0, 24), catB));
  if (evak) L.add('evak', bubutY([[evak[2] * .55, 0], [evak[2] * .9, evak[1] * .1], [evak[2], evak[1] * .22], [evak[2], evak[1] * .78], [evak[2] * .9, evak[1] * .9], [evak[2] * .55, evak[1]]], 0, -evak[0], 0, 26), catB);
  if (selubung) {
    const [r, p, q] = selubung;
    L.add('selubung', bubutY([[r * .7, p], [r * .97, p + .01], [r, p + .05], [r, q - .05], [r * .97, q - .01], [r * .7, q]], 0, 0, 0, 26), catA);
    L.ulang('selubung_pita', bubutY([[r * .9, -.03], [r * 1.05, -.025], [r * 1.05, .025], [r * .9, .03], [r * .9, -.03]], 0, 0, 0, 24), deret(p + .1, q - .1, Math.max(2, Math.round((q - p) / .55))).map(d => [0, -d, 0]), catB);
  }
  // sungsang + pintu
  if (sungsang) {
    const y = belakang - sp / 2;
    const badan = `${kotak(sw, sp, sh, 0, y, 0, Math.min(.04, sw * .1))}`;
    if (sungsang === 'ulir') {
      L.add('sungsang', `${badan} | cut(${silinder(k * 1.35, sp * .8, 0, belakang, 0, 'y', 24)})`, catB);
      if (terbuka) {
        const D = new Sub(), rp = k * 1.3;
        D.add('sumbat', `${silinder(rp, sp * .34, 0, -sp * .17, 0, 'y', 24)} | add(${silinder(rp * 1.3, sp * .16, 0, sp * .07, 0, 'y', 24)}) | add(${bola(rp * .55, sp * .14, rp * .55, 0, sp * .16, 0, 14)})`, BAJA);
        D.ulang('ulir', bubutY([[rp * .9, -.008], [rp * 1.04, 0], [rp * .9, .008], [rp * .9, -.008]], 0, 0, 0, 22), deret(-sp * .3, -sp * .06, 4).map(v => [0, v, 0]), BESI);
        D.add('tuas', `${pipa([[0, sp * .2, 0], [rp * .6, sp * .28, rp * .6], [rp * .9, sp * .3, rp * 1.7]], .016)} | add(${bola(.032, .032, .032, rp * .9, sp * .3, rp * 1.75, 10)})`, BAJA);
        D.add('lengan', kotak(sw * .62, sp * .14, sh * .3, -sw * .3, sp * .12, 0, .012), catB);
        L.tempel(D, 'pintu_', [sw * .5 + rp * .55, belakang + rp * 1.15, 0], [0, 0, 105]);
        L.add('pintu_engsel', silinder(.032, sh * .5, sw * .5, belakang - .01, 0, 'z', 12), BAJA);
      }
    } else {
      const tegak = sungsang === 'baji';
      L.add('sungsang', `${badan} | cut(${tegak ? kotak(sw * .5, sp * .36, sh * 1.2, 0, belakang - sp * .32, sh * .3) : kotak(sw * 1.2, sp * .36, sh * .5, sw * .3, belakang - sp * .32, 0)}) | cut(${silinder(k * 1.12, sp, 0, belakang, 0, 'y', 22)})`, catB);
      L.add('baji', tegak ? kotak(sw * .48, sp * .34, sh * .75, 0, belakang - sp * .32, -sh * .3, .01) : kotak(sw * .8, sp * .34, sh * .48, sw * .42, belakang - sp * .32, 0, .012), BAJA);
      L.add('tuas', `${silinder(.02, sw * .5, sw * .65, belakang - sp * .32, sh * .3, 'x', 10)} | add(${pipa([[sw * .85, belakang - sp * .32, sh * .3], [sw * .9, belakang - sp * .1, sh * .52], [sw * .9, belakang - sp * .05, sh * .72]], .014)}) | add(${bola(.028, .028, .028, sw * .9, belakang - sp * .05, sh * .74, 10)})`, BAJA);
    }
    L.add('lubang', silinder(k, .02, 0, belakang - sp * .82, 0, 'y', 20), HITAM);
  }
  if (buaian) {
    const { w, h, z, dari, sampai, bulat, bahan = catA } = buaian, p = sampai - dari, ty = -(dari + sampai) / 2;
    if (bulat) L.add('buaian', bubutY([[w * .3, dari], [w / 2, dari], [w / 2, sampai - .06], [w * .47, sampai], [w * .3, sampai]], 0, 0, z, 26), bahan);
    else {
      const c = Math.min(w, h) * .22;
      L.add('buaian', `${prismaY([[-w / 2, z - h / 2 + c], [-w / 2 + c, z - h / 2], [w / 2 - c, z - h / 2], [w / 2, z - h / 2 + c], [w / 2, z + h / 2], [-w / 2, z + h / 2]], ty - p / 2, ty + p / 2)} | bevel(sharp,0.01)`, bahan);
      L.add('buaian_rel', `${kotak(w * 1.12, p * .98, h * .12, 0, ty, z + h * .44 + .005)} | add(${kotak(w * .8, .03, h * .7, 0, -sampai - .012, z)})`, catB);
      L.ulang('buaian_rusuk', prismaY([[-w / 2 - .012, z - h / 2 + c], [-w / 2 + c, z - h / 2 - .012], [w / 2 - c, z - h / 2 - .012], [w / 2 + .012, z - h / 2 + c], [w / 2 + .012, z + h * .38], [-w / 2 - .012, z + h * .38]], -.02, .02), deret(-dari - p * .14, -sampai + p * .14, Math.max(2, Math.round(p / .6))).map(y => [0, y, 0]), catB);
    }
  }
  tabung.forEach(([x, z, r, p, q, bh = catA], i) => {
    L.add(`silinder${i}`, bubutY([[0, p], [r * .8, p], [r * .92, p + .02], [r, p + .05], [r, q - .05], [r * .92, q - .02], [r * .6, q], [r * .5, q + r * .5], [0, q + r * .5]], x, 0, z, 20), bh);
    L.ulang(`silinder${i}_gelang`, bubutY([[r * .9, -.025], [r * 1.1, -.02], [r * 1.1, .02], [r * .9, .025], [r * .9, -.025]], x, 0, z, 18), [p + (q - p) * .12, p + (q - p) * .88].map(d => [0, -d, 0]), catB);
  });
  // klem pemegang laras: [d, jari luar, atas?]
  klem.forEach(([d, r, zz = 0, w = r * 2, h = r * 2]) => L.add('klem', `${kotak(w, .07, h, 0, -d, zz, Math.min(.03, r * .3))}`, catB));
  if (sayap) L.ulang('mur', silinder(.012, .03, 0, 0, 0, 'x', 6), [-1, 1].flatMap(s => deret(0, .5, 4).map(d => [s * rb, -d, 0])), BESI);
  G.tempel(L, '', [0, 0, naik]);
  if (busur) DUA.forEach(([s]) => {
    const g = deret(100, 172, 9).map(t => [Math.sin(rad(t)) * busur * .95 * -1 * -1, Math.cos(rad(t)) * busur * .95]), d = deret(172, 100, 9).map(t => [Math.sin(rad(t)) * busur * .8, Math.cos(rad(t)) * busur * .8]);
    G.add('busur', prismaX([...g, ...d], s * busurX - .02, s * busurX + .02), BAJA);
  });
  if (poros) G.add('poros', `${silinder(rb * .6, poros, 0, 0, 0, 'x', 20)} | add(${silinder(rb * .85, poros * .8, 0, 0, 0, 'x', 20)})`, BAJA);
  if (jaga) G.add('jaga', pipa(lengkung([[-sw * .7, belakang - sp, naik - sh * .3], [-sw * .75, belakang + jaga, naik - sh * .35], [-sw * .4, belakang + jaga * 1.25, naik - sh * .4], [sw * .4, belakang + jaga * 1.25, naik - sh * .4], [sw * .75, belakang + jaga, naik - sh * .35], [sw * .7, belakang - sp, naik - sh * .3]], 3), .015), catB);
  G.ujung = ujung;
  return G;
}
/** pasang laras ke K: titik poros [x,y,z], dongak derajat pose diam, batas [naik, turun] derajat tambahan */
export function pasangLaras(K, L, [x, y, z], dongak, [naik, turun], { id = 'laras', induk = 'menara' } = {}) {
  K.tempel(L, `r_${id}_`, [x, y, z], [-dongak, 0, 0]);
  K.part(id, [x, y, z], 'x', -rad(naik), rad(turun), induk);
  const c = Math.cos(rad(dongak)), s = Math.sin(rad(dongak));
  return (d, h = 0) => [x, y - d * c + h * s * 1, z + d * s + h * c];   // titik pada laras miring
}

/* =====================================================================================================
   RODA
   ===================================================================================================== */
/** roda kayu berjari-jari dengan ban besi; R jari-jari, n jari-jari kayu */
export function rodaKayu(K, id, s, x, y, R, { n = 12, w = .075, cat = KAYU, naf = 1, z = R, karet = false } = {}) {
  const a = `r_${id}_`, d = R - R * .13;
  K.add(`${a}pelek`, bubutX([[d, -w / 2], [R - .018, -w / 2], [R - .018, w / 2], [d, w / 2], [d, -w / 2]], s, x, y, z, 40), cat);
  K.add(`${a}ban`, bubutX([[R - .02, -w / 2 - .005], [R, -w / 2 - .005], [R, w / 2 + .005], [R - .02, w / 2 + .005], [R - .02, -w / 2 - .005]], s, x, y, z, 40), karet ? KARET : BESI);
  K.ulang(`${a}jari`, `cone(${f(R * .045)},${f(R * .032)},${f(d - R * .08)},segs=8) | move(0,0,${f(d / 2 + R * .04)})`, lingkar(n, 1, () => [x - s * .008, y, z]), cat, lingkar(n, 1, (_, __, t) => [der(t), 0, 0]));
  K.add(`${a}naf`, bubutX([[0, -.15 * naf], [R * .085, -.15 * naf], [R * .1, -.06], [R * .16, -.045], [R * .16, .045], [R * .1, .06], [R * .085, .15 * naf], [R * .05, .17 * naf], [0, .17 * naf]], s, x, y, z, 22), cat);
  K.ulang(`${a}naf_besi`, bubutX([[R * .07, -.012], [R * .115, -.012], [R * .115, .012], [R * .07, .012], [R * .07, -.012]], s, 0, y, z, 20), [-.11, .08, .14].map(d2 => [x + s * d2 * naf, 0, 0]), BESI);
  K.ulang(`${a}sambung`, kotak(.012, R * .16, R * .08), lingkar(6, R - R * .07, (p, q) => [x + s * w * .5, y + p, z + q]), BESI, lingkar(6, 1, (_, __, t) => [der(t) + 90, 0, 0]));
}
/** roda baja cakram berlubang, ban karet padat (atau besi) */
export function rodaPadat(K, id, s, x, y, R, w, { cat: c, n = 8, ban = .12, lubang = .11, z = R, gaya = 'lubang', karet = KARET }) {
  const a = `r_${id}_`, r = R * (1 - ban), h = w / 2;
  K.add(`${a}ban`, bubutX([[r, -h], [R * .98, -h], [R, -h * .8], [R, h * .8], [R * .98, h], [r, h], [r, -h]], s, x, y, z, 34), karet);
  const piring = bubut([[0, -h * .6], [r * .24, -h * .6], [r * .3, -h * .1], [r * .8, -h * .25], [r * .86, -h * .92], [r, -h * .92], [r, h * .92], [r * .88, h * .92], [r * .82, h * .15], [r * .34, h * .35], [r * .26, h * 1.1], [r * .14, h * 1.35], [0, h * 1.35]], 28);
  if (gaya === 'lubang') K.add(`${a}piring`, `${piring} | rot(0,${s * 90},0) | ${lingkar(n, r * .6, (p, q) => `cut(${silinder(r * lubang, w * 3, 0, p, q, 'x', 12)})`, .2).join(' | ')} | move${P(x, y, z)}`, c);
  else {                                                                       // cor berjari-jari lebar (Pak 40, sFH 18)
    K.add(`${a}piring`, `${piring} | rot(0,${s * 90},0) | ${lingkar(n, r * .59, (p, q, t) => `cut(${kotak(w * 3, r * .3, r * 1.9 / n, 0, 0, 0, 0, [der(t), 0, 0])} | move(0,${f(p)},${f(q)}))`, .2).join(' | ')} | move${P(x, y, z)}`, c);
  }
  K.ulang(`${a}mur`, silinder(R * .03, .03, 0, 0, 0, 'x', 6), lingkar(6, r * .19, (p, q) => [x + s * h * 1.05, y + p, z + q]), BESI);
}
/** roda ban karet (bungkus rodaBan) — kembang jarang supaya ringan */
export const rodaKaret = (K, id, s, x, y, R, w, o = {}) => rodaBan(K, id, s, x, y, R, w, { kembang: 16, mur: 8, ...o });

/* =====================================================================================================
   PERISAI, KERETA, EKOR
   ===================================================================================================== */
/** perisai pelat: garis = [[x,z],…] separuh KANAN dari bawah tengah ke atas tengah (dicerminkan); y = letak di alas z0; miring = derajat rebah ke belakang
 *  celah = [setengah lebar, z bawah, z atas]; baut = titik [x,z]; lubang = [[x,z,w,h],…] jendela bidik; sayap = {garis:[[dx,z],…] dari tepi, x, sudut} */
export function perisai(K, n, garis, { y, z0 = garis[0][1], miring = 12, t = .014, celah, baut = [], lubang = [], sayap, bahan, bahan2 = bahan, rusuk = [] }) {
  const S = new Sub(), penuh = garis.concat(garis.slice().reverse().filter(([x]) => x > 1e-4).map(([x, z]) => [-x, z])).map(([x, z]) => [x, z - z0]);
  const potong = [celah && kotak(celah[0] * 2, .4, celah[2] - celah[1], 0, 0, (celah[1] + celah[2]) / 2 - z0), ...lubang.map(([x, z, w, h]) => kotak(w, .4, h, x, 0, z - z0))].filter(Boolean);
  S.add('pelat', [prismaY(penuh, -t / 2, t / 2), ...potong.map(p => `cut(${p})`)].join(' | '), bahan);
  if (baut.length) S.ulang('baut', silinder(.014, .02, 0, 0, 0, 'y', 7), baut.flatMap(([x, z]) => [[-x, -t / 2 - .006, z - z0], [x, -t / 2 - .006, z - z0]]), bahan2);
  rusuk.forEach(([x0, za, x1, zb]) => DUA.forEach(([s]) => S.add('rusuk', pipa([[s * x0, t, za - z0], [s * x1, t, zb - z0]], .018), bahan2)));
  if (lubang.length) S.ulang('tutup', kotak(.1, .012, .03), lubang.map(([x, z, w, h]) => [x, -t, z - z0 + h / 2 + .012]), bahan2);
  if (sayap) DUA.forEach(([s]) => {
    const W2 = new Sub();
    W2.add('sayap', `${prismaY(sayap.garis.map(([x, z]) => [s * x, z - z0]).slice()[s > 0 ? 'slice' : 'reverse'](), -t / 2, t / 2)}`, bahan);
    W2.ulang('engsel', silinder(.016, .09, 0, 0, 0, 'z', 8), deret(sayap.garis[0][1] + .1, sayap.garis.at(-1)[1] - .1, 3).map(z => [0, -.004, z - z0]), bahan2);
    S.tempel(W2, '', [s * sayap.x, 0, 0], [0, 0, s * sayap.sudut]);
  });
  K.tempel(S, n, [0, y, z0], [-miring, 0, 0]);
}
/** dua pipi kereta atas: garis [[y,z],…], jarak = setengah jarak antar pipi, bantalan poros di T */
export function pipi(K, n, garis, jarak, t, T, { bahan, bahan2, lubang = [], rb = .09, dataran = 1 }) {
  DUA.forEach(([s, d]) => {
    K.add(`${n}pipi${d}`, `${prismaX(garis, s * jarak - t / 2, s * jarak + t / 2)}${lubang.map(([y, z, r]) => ` | cut(${silinder(r, .3, s * jarak, y, z, 'x', 18)})`).join('')}${dataran ? ' | bevel(sharp,0.006)' : ''}`, bahan);
    K.add(`${n}bantalan${d}`, bubutX([[0, 0], [rb * 1.25, 0], [rb * 1.25, t * .8], [rb, t * 1.3], [rb * .5, t * 1.5], [0, t * 1.5]], s, s * jarak, T[0], T[1], 20), bahan2);
    K.ulang(`${n}bautpipi${d}`, silinder(.014, .02, 0, 0, 0, 'x', 6), [[-.5, .16], [0, .13], [.5, .16]].map(([u]) => { const y0 = Math.min(...garis.map(p => p[0])), y1 = Math.max(...garis.map(p => p[0])), z0 = Math.min(...garis.map(p => p[1])); return [s * (jarak + t / 2 + .006), (y0 + y1) / 2 + u * (y1 - y0) * .8, z0 + .05]; }), BESI);
  });
}
/** satu kaki ekor kotak meruncing dari engsel [x,y,z] ke belakang: p panjang, h0/h1 tinggi, w lebar, zu = z pusat ujung; sudut = buka ke luar; sekop = {w,h,miring} */
export function ekor(K, n, s, [x, y, z], p, { sudut = 25, h0 = .24, h1 = .15, w = .14, w1 = w * .8, zu = .14, sekop = { w: .5, h: .34, miring: 22 }, bahan, bahan2, bulat = false, rusuk = 4, gagang = 2, peti = 0, roda = 0, mata = 0, engsel = .06 }) {
  const E = new Sub(), dz = zu - z, zp = u => dz * u;
  if (bulat) E.add('balok', `loft([${[[0, h0 / 2], [p, h1 / 2]].map(([a, r]) => `(${f(a)},${pts2(lingkar(16, r, (c, d) => [c, d]))})`).join(',')}]) | rot(-90,0,0) | rot(${f(der(Math.atan2(dz, p)))},0,0)`, bahan);
  else E.add('balok', `loft([${[[0, w, h0], [p * .12, w, h0], [p, w1, h1]].map(([a, ww, h]) => `(${f(-a)},${pts2([[-ww / 2, zp(a / p) - h / 2], [ww / 2, zp(a / p) - h / 2], [ww / 2, zp(a / p) + h / 2], [-ww / 2, zp(a / p) + h / 2]])})`).reverse().join(',')}]) | rot(90,0,0) | bevel(sharp,${f(Math.min(.014, w * .1))})`, bahan);
  if (rusuk) deret(.14, .86, rusuk).forEach(u => { const h = h0 + (h1 - h0) * u, ww = w + (w1 - w) * u; E.add('rusuk', bulat ? silinder(h / 2 + .012, .05, 0, p * u, zp(u), 'y', 16) : kotak(ww + .024, .05, h + .02, 0, p * u, zp(u), .006), bahan2); });
  E.add('engsel', silinder(engsel, h0 * 1.25, 0, 0, 0, 'z', 16), bahan2);
  if (gagang) deret(.62, .84, gagang).forEach(u => E.add('gagang', pipa([[s * w * .4, p * u - .12, zp(u) + .02], [s * (w * .5 + .075), p * u - .1, zp(u) + .02], [s * (w * .5 + .075), p * u + .1, zp(u) + .02], [s * w * .4, p * u + .12, zp(u) + .02]], .013), BESI));
  if (sekop) {
    const { w: sx, h: sz, miring = 22, sirip = 1 } = sekop, zb = zu + (sz / 2 - zu) + .005 - 0;
    E.add('sekop', `${kotak(sx, .026, sz, 0, 0, 0, .008)} | rot(${miring},0,0) | move(0,${f(p + .03)},${f(sz / 2 * Math.cos(rad(miring)) + .008 - z)})`, bahan2);
    if (sirip) E.ulang('sekop_sirip', prismaX([[p - .32, zu - z + h1 * .3], [p - .3, zu - z - h1 * .5], [p - .02, Math.max(.03 - z, zu - z - h1)], [p + .02, sz * .8 - z]], -.012, .012), [[-sx * .3, 0, 0], [sx * .3, 0, 0]], bahan2);
  }
  if (peti) E.add('peti', `${kotak(w * 1.5, .42, .16, 0, p * .42, zp(.42) + (h0 + h1) / 4 + .08, .015)} | add(${kotak(w * 1.58, .44, .03, 0, p * .42, zp(.42) + (h0 + h1) / 4 + .15, .008)})`, bahan2);
  if (mata) E.add('mata', `torus(${f(mata)},${f(mata * .3)},segs=20,rings=8) | move(0,${f(p + mata + .06)},${f(zu - z)}) | add(${kotak(.06, .14, .06, 0, p + .05, zu - z, .01)})`, BAJA);
  if (roda) { E.add('roda_kecil', bubutX([[0, -.05], [roda * .7, -.05], [roda, -.035], [roda, .035], [roda * .7, .05], [0, .05]], 1, s * (w * .5 + .1), p * .86, roda - z, 20), KARET); E.add('roda_garpu', `${kotak(.03, .08, roda + .12, s * (w * .5 + .025), p * .86, roda * 1.3 - z, .006)} | add(${silinder(.02, .16, s * (w * .5 + .06), p * .86, roda - z, 'x', 10)})`, bahan2); }
  K.tempel(E, n, [x, y, z], [0, 0, -s * sudut]);
  const c = Math.cos(rad(sudut)), q = Math.sin(rad(sudut));
  return u => [x + s * q * p * u, y + c * p * u];                              // titik di sepanjang ekor
}

/* =====================================================================================================
   PERLENGKAPAN AWAK
   ===================================================================================================== */
/** roda tangan sumbu x di sisi s, dengan batang masuk sepanjang b */
export function engkol(K, n, x, y, z, r = .11, s = -1, b = .14) {
  K.add(n, `torus(${f(r)},0.012,segs=20,rings=6) | rot(0,90,0) | add(${kotak(.012, r * 2, .022)}) | add(${kotak(.012, .022, r * 2)}) | add(${silinder(.024, .05, 0, 0, 0, 'x', 12)}) | move${P(x, y, z)}`, BAJA);
  K.add(`${n}_batang`, `${silinder(.014, b, x - s * b / 2, y, z, 'x', 10)} | add(${silinder(.013, .07, x + s * .04, y + r * .7, z + r * .7, 'x', 8)})`, SENJATA);
}
/** teropong bidik panoramik: tiang, kepala, lensa mata; asal = pangkal braket, muka mata ke +y */
export function bidik(K, n, x, y, z, k = 1) {
  K.add(`${n}_tiang`, `${silinder(.028 * k, .24 * k, x, y, z + .12 * k, 'z', 14)} | add(${kotak(.09 * k, .1 * k, .05 * k, x, y, z + .02 * k, .01)}) | add(${bola(.045 * k, .045 * k, .045 * k, x, y, z + .27 * k, 14)}) | add(${silinder(.02 * k, .12 * k, x, y - .03 * k, z + .29 * k, 'y', 12)})`, SENJATA);
  K.add(`${n}_mata`, `${silinder(.018 * k, .12 * k, x, y + .07 * k, z + .12 * k, 'y', 12)} | add(${silinder(.028 * k, .03 * k, x, y + .135 * k, z + .12 * k, 'y', 12)})`, HITAM);
  K.add(`${n}_lensa`, silinder(.015 * k, .01, x, y - .092 * k, z + .29 * k, 'y', 10), KACA);
}
/** kursi juru tembak: sadel besi + sandaran di lengan dari titik `ke` */
export function kursiTembak(K, n, x, y, z, ke, { bahan = HITAM, sandar = .3, w = .36 } = {}) {
  K.add(`${n}_dudukan`, `${prismaZ(rrect(w / 2, .17, .09, .12, 4), -.03, .025)} | bevel(sharp,0.012) | move${P(x, y, z)}`, KULIT);
  K.add(`${n}_lengan`, `${pipa([[x, y, z - .02], [x, y, z - .1], ke], .022)}`, bahan);
  if (sandar) K.add(`${n}_sandar`, `${kotak(w * .92, .03, .17, x, y + .2, z + sandar, .02)} | add(${pipa([[x - w * .3, y + .1, z], [x - w * .3, y + .215, z + .05], [x - w * .3, y + .215, z + sandar]], .012)}) | add(${pipa([[x + w * .3, y + .1, z], [x + w * .3, y + .215, z + .05], [x + w * .3, y + .215, z + sandar]], .012)})`, bahan);
}
/** peluru meriam berdiri/rebah: r jari, h tinggi (granat); selongsong terpisah bila `kotakan` */
const granat = (r, h) => [bubut([[0, 0], [r * .8, 0], [r * .97, h * .06], [r, h * .1], [r, h * .5], [r * .93, h * .66], [r * .74, h * .8], [r * .45, h * .92], [0, h * .92]], 16), bubut([[0, h * .91], [r * .46, h * .91], [r * .4, h * .945], [r * .22, h * .97], [r * .12, h], [0, h]], 12), bubut([[r * .9, h * .12], [r * 1.04, h * .125], [r * 1.04, h * .155], [r * .9, h * .16], [r * .9, h * .12]], 16)];
export function granatTitik(K, n, titik, r, h, bahan = CAT('#5c6440'), putar) {
  const [a, b, c] = granat(r, h);
  K.ulang(`${n}_badan`, a, titik, bahan, putar); K.ulang(`${n}_sumbu`, b, titik, KUNINGAN, putar); K.ulang(`${n}_pita`, c, titik, KUNINGAN, putar);
}
/** perbekalan di belakang meriam (part r_awak): peti kayu berisi peluru rebah, granat berdiri di alas papan, tongkat pelantak */
export function perbekalan(K, x, y, rz, { r = .053, h = .5, n = 3, berdiri = 3, pelantak = 0, warna = '#5c6440', selongsong = 0, a = 'r_awak_' } = {}) {
  const L = new Sub(), w = n * r * 2.5 + .06, d = h + .1, t = r * 1.6 + .05;
  L.add('peti', `${kotak(w, d, t, 0, 0, t / 2 + .02, .008)} | cut(${kotak(w - .04, d - .04, t, 0, 0, t / 2 + .045)})`, KAYU);
  L.ulang('peti_kaki', kotak(w + .02, .05, .025, 0, 0, .012), [[0, -d * .32, 0], [0, d * .32, 0]], GAGANG);
  L.ulang('peti_tali', pipa([[0, -.07, 0], [.05, -.05, -.03], [.05, .05, -.03], [0, .07, 0]], .009), [[w / 2, 0, t * .75], [-w / 2, 0, t * .75]], TALI, [[0, 0, 0], [0, 0, 180]]);
  const X = deret(-(n - 1) * r * 1.25, (n - 1) * r * 1.25, n);
  granatTitik(L, 'rebah', X.map(v => [v, h / 2, .05 + r + .02]), r, h, CAT(warna), X.map(() => [90, 0, 0]));
  if (berdiri) {
    const b = berdiri * r * 2.8 + .05;
    L.add('alas', `${kotak(b, r * 4.4, .025, w / 2 + b / 2 + .1, 0, .0125, .004)}`, GAGANG);
    granatTitik(L, 'tegak', deret(-(berdiri - 1) * r * 1.4, (berdiri - 1) * r * 1.4, berdiri).map((v, i) => [w / 2 + b / 2 + .1 + v, (i % 2 ? 1 : -1) * r * .5, .025]), r, h, CAT(warna));
  }
  if (selongsong) {
    const rs = r * 1.08, hs = selongsong;
    L.ulang('selongsong', bubutY([[0, 0], [rs * 1.08, 0], [rs * 1.08, .015], [rs, .02], [rs * .96, hs], [rs * .88, hs], [rs * .9, .06], [0, .06]], 0, 0, rs * 1.08, 16), [[-w / 2 - .2, .1, 0], [-w / 2 - .42, -.12, 0], [-w / 2 - .3, .4, 0]], KUNINGAN, [[0, 0, 12], [0, 0, -38], [0, 0, 70]]);
  }
  if (pelantak) {
    L.add('pelantak', `${silinder(.018, pelantak, 0, 0, 0, 'y', 8)} | add(${silinder(r * .9, .12, 0, pelantak / 2, 0, 'y', 14)}) | move(${f(-w / 2 - .16)},0,${f(r)})`, GAGANG);
    L.add('pelantak_bulu', bubutY([[0, 0], [r * .7, 0], [r, .04], [r, .16], [r * .7, .2], [0, .2]], -w / 2 - .16, -pelantak / 2 + .1, r, 14), BULU);
  }
  K.tempel(L, a, [x, y, 0], [0, 0, rz]);
}
/** dongkrak ulir berkaki piring di (x,y), dari z atas ke tanah */
export function dongkrak(K, n, x, y, z, { r = .04, piring = .17, bahan, bahan2 = BESI, roda = 1 }) {
  K.add(`${n}_tabung`, silinder(r * 1.45, z * .62, x, y, z * .74, 'z', 16), bahan);
  K.add(`${n}_ulir`, `${silinder(r, z * .5, x, y, z * .28, 'z', 14)} | add(${bubut([[0, 0], [piring, 0], [piring, .02], [r * 2, .06], [0, .06]], 24)} | move${P(x, y, 0)})`, bahan2);
  if (roda) K.add(`${n}_gagang`, `torus(${f(r * 2.6)},0.01,segs=16,rings=6) | add(${kotak(r * 5.2, .014, .014)}) | add(${kotak(.014, r * 5.2, .014)}) | move${P(x, y, z * 1.05 + .05)} | add(${silinder(.012, .1, x, y, z * 1.05 + .01, 'z', 8)})`, bahan2);
}
export { rad, der, siluetXZ };
