// Kit pertahanan udara generik PD2 (Sculta/Forma), ukuran 1:1 (meter), TANPA lambang/nomor/merek/huruf.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; engine: (x, z, -y).
//   meriam-antipesawat (024): meriam antipesawat berat generik di dudukan silang 4 kaki.
//     r_putar (meja putar + pipi + kursi awak + roda tangan; arah = rotation.y, poros [0, .7, 0])
//     r_laras (laras 4,4 m + buaian + pemulih + sungsang + baki isi; elevasi = rotation.x NEGATIF, poros [0, 1.95, -.35], anak 'putar'; aman s.d. 55°)
//   lampu-sorot (024): lampu sorot 1,5 m generik di kereta 4 roda.
//     r_putar (meja putar + garpu; poros [0, .83, 0]) · r_kepala (drum + lensa 'skyglass'; dongak = rotation.x NEGATIF, poros [0, 2, 0], anak 'putar')
//     Nyala + berkas cahaya: sorotNyala(B, k) di motion/kit/forma.js.
//   meriam-rel-raksasa + peluru-raksasa (027) · barang-bom-mesiu + barang-bor-tangan (028): lihat komentar tiap fungsi.
// Pakai: node tools/forma/kit-artileri.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, multi } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const deret = (a, b, n) => Array.from({length: n}, (_, i) => n > 1 ? a + (b - a) * i / (n - 1) : (a + b) / 2);
const mt = (n, h, r = .8, m = 0) => M(n, hex(h).map(v => Math.pow(v, 1.8)), r, m);
const gabung = a => a.reduce((x, y) => `${x} | add(${y})`);
const lingkar = (n, r, fn, a0 = 0) => [...Array(n)].map((_, k) => { const a = a0 + k * 2 * Math.PI / n; return fn(r * Math.cos(a), r * Math.sin(a), a * 180 / Math.PI, k); });
// pelat profil (y,z) setebal t di sumbu x
const pelatYZ = (p, t) => `extrude2d(${pts2(p)}, z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90)`;
const rodaTangan = (r, n = 6) => `torus(${f(r)},0.013,segs=28) | rot(0,90,0) | add(${[...Array(n / 2)].map((_, k) => `box(0.012,${f(r * 2)},0.014) | rot(${f(k * 360 / n)},0,0)`).join(') | add(')}) | add(cyl(0.03,0.05,segs=12,axis=x)) | add(cyl(0.012,0.09,segs=8,axis=x) | move(0.04,${f(r * .82)},0))`;
const CAT = mt('olive', '#5a6040', .7, .2), GELAP = mt('black', '#2a2c26', .6, .3), BAJA = mt('iron', '#4a4c48', .45, .6), KARET = M('rubber', [.03, .03, .03], .85);
const KUNING = M('brass', [.34, .23, .085], .4, 1), KULIT = mt('leather', '#3a2a1c', .75), HITAM = M('black', [.02, .02, .02], .5, .2);

/* ---------- MERIAM ANTIPESAWAT generik PD2 (024) ----------
   Dudukan silang 4 kaki 3 m + dongkrak ulir bertapak, hub 12 baut, lantai awak cincin Ø 3,5 m (24 rusuk pijak), meja putar + tumpuan kerucut,
   2 pipi berlubang peringan + tutup trunnion 6 baut, 2 silinder penyeimbang, laras 4,4 m bertingkat + cincin moncong, buaian + pemulih bawah +
   2 silinder rem atas, sungsang + tuas, baki isi, 2 kursi awak + roda tangan arah/elevasi, penyetel sumbu 2 lubang, 2 penerima data, teleskop. */
const ZT = 1.95, YT = .35;
function meriamAntipesawat() {
  const L = [];
  // --- dudukan (diam) ---
  L.push(`hub = cyl(0.62,0.5,segs=40) | move(0,0,0.4) | add(cyl(0.34,0.15,segs=28) | move(0,0,0.075)) | ${CAT}`);
  L.push(`hub_baut = ${multi('cyl(0.022,0.03,segs=8)', lingkar(12, .53, (x, y) => [x, y, .66]))} | ${BAJA}`);
  [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([dx, dy], i) => { const pj = dx ? [2.5, .3] : [.3, 2.5], c = [dx * 1.75, dy * 1.75], u = [dx * 2.86, dy * 2.86];
    L.push(`kaki${i} = box(${pj[0]},${pj[1]},0.22) | bevel(vertical,0.03) | move(${c[0]},${c[1]},0.36) | add(box(${dx ? 2.3 : .08},${dx ? .08 : 2.3},0.05) | move(${c[0]},${c[1]},0.49)) | ${CAT}`);
    L.push(`kaki_lubang${i} = ${multi(`cyl(0.07,0.32,segs=14,axis=${dx ? 'y' : 'x'})`, deret(1.0, 2.3, 4).map(d => [dx * d, dy * d, .36]))} | ${GELAP}`);
    L.push(`dongkrak${i} = cyl(0.045,0.56,segs=14) | move(${u[0]},${u[1]},0.33) | add(cyl(0.09,0.12,segs=16) | move(${u[0]},${u[1]},0.5)) | add(cyl(0.014,0.36,segs=8,axis=${dx ? 'y' : 'x'}) | move(${u[0]},${u[1]},0.6)) | ${BAJA}`);
    L.push(`tapak${i} = cyl(0.27,0.05,segs=28) | add(cyl(0.12,0.06,segs=16) | move(0,0,0.05)) | move(${u[0]},${u[1]},0.025) | ${GELAP}`);
    L.push(`tiang_lantai${i} = cyl(0.03,0.26,segs=10) | move(${dx * 1.55},${dy * 1.55},0.59) | ${BAJA}`); });
  L.push(`lantai = cyl(1.75,0.04,segs=64) | cut(cyl(0.66,0.3,segs=40)) | move(0,0,0.72) | ${CAT}`);
  L.push(`lantai_tepi = torus(1.75,0.028,segs=64) | move(0,0,0.72) | add(torus(0.66,0.022,segs=40) | move(0,0,0.735)) | ${GELAP}`);
  L.push(`lantai_rusuk = ${gabung(lingkar(24, 1.2, (x, y, a) => `box(0.9,0.03,0.012) | rot(0,0,${f(a)}) | move${PT(x, y, .746)}`, .13))} | ${GELAP}`);
  L.push(`lantai_siku = ${gabung(lingkar(4, 1.1, (x, y, a) => `box(1.0,0.06,0.07) | rot(0,0,${f(a)}) | move${PT(x, y, .665)}`, Math.PI / 4))} | ${BAJA}`);
  // --- bagian berputar (r_putar) ---
  L.push(`r_putar_meja = cyl(0.56,0.12,segs=40) | move(0,0,0.77) | add(cone(0.5,0.36,0.5,segs=40) | move(0,0,1.08)) | ${CAT}`);
  L.push(`r_putar_meja_cincin = torus(0.56,0.02,segs=40) | move(0,0,0.83) | add(torus(0.37,0.018,segs=32) | move(0,0,1.32)) | ${GELAP}`);
  L.push(`r_putar_meja_baut = ${multi('cyl(0.018,0.03,segs=8)', lingkar(16, .5, (x, y) => [x, y, .84]))} | ${BAJA}`);
  L.push(`r_putar_sadel = box(1.06,0.62,0.14) | bevel(vertical,0.04) | move(0,0.02,1.39) | add(box(1.06,0.5,0.12) | move(0,${f(YT + .2)},1.38)) | ${CAT}`);
  const pipi = [[-.32, 1.4], [YT + .42, 1.4], [YT + .22, ZT + .12], [YT + .06, ZT + .2], [YT - .1, ZT + .2], [YT - .26, ZT + .1]];
  [-1, 1].forEach((s, i) => { const x = s * .47;
    L.push(`r_putar_pipi${i} = ${pelatYZ(pipi, .06)} | cut(cyl(0.11,0.4,segs=20,axis=x) | move(0,${f(YT - .02)},1.62)) | cut(cyl(0.07,0.4,segs=16,axis=x) | move(0,-0.08,1.56)) | move(${x},0,0) | ${CAT}`);
    L.push(`r_putar_pipi_tepi${i} = ${pelatYZ([[-.34, 1.4], [YT + .44, 1.4], [YT + .44, 1.46], [-.34, 1.46]], .1)} | move(${x},0,0) | ${CAT}`);
    L.push(`r_putar_tutup${i} = cyl(0.15,0.07,segs=24,axis=x) | move(${f(s * .525)},${YT},${ZT}) | ${BAJA}`);
    L.push(`r_putar_tutup_baut${i} = ${multi('cyl(0.014,0.03,segs=8,axis=x)', lingkar(6, .115, (y, z) => [s * .56, YT + y, ZT + z]))} | ${KUNING}`);
    L.push(`r_putar_imbang${i} = cyl(0.075,0.95,segs=20,axis=y) | add(cyl(0.035,0.5,segs=12,axis=y) | move(0,-0.6,0)) | add(torus(0.078,0.012,segs=20) | rot(90,0,0) | move(0,-0.44,0)) | add(torus(0.078,0.012,segs=20) | rot(90,0,0) | move(0,0.44,0)) | rot(-22,0,0) | move(${f(s * .61)},-0.02,1.62) | ${CAT}`);
    // kursi awak + lengan + pijakan
    L.push(`r_putar_lengan${i} = box(0.62,0.07,0.07) | move(${f(s * .68)},0.5,0.98) | add(cyl(0.03,0.22,segs=10) | move(${f(s * .95)},0.5,1.08)) | add(box(0.3,0.05,0.03) | move(${f(s * .95)},0.2,0.9)) | add(box(0.05,0.3,0.05) | move(${f(s * .95)},0.35,0.94)) | ${BAJA}`);
    L.push(`r_putar_kursi${i} = cyl(0.19,0.05,segs=24) | scale(1,0.9,1) | move(${f(s * .95)},0.5,1.21) | add(box(0.3,0.04,0.2) | bevel(vertical,0.015) | rot(-10,0,0) | move(${f(s * .95)},0.69,1.36)) | ${KULIT}`);
    // roda tangan (kiri arah, kanan elevasi) di braket depan kursi
    L.push(`r_putar_braket${i} = box(0.36,0.06,0.06) | move(${f(s * .68)},0.1,1.5) | add(box(0.1,0.14,0.14) | move(${f(s * .84)},0.1,1.5)) | ${CAT}`);
    L.push(`r_putar_rodatangan${i} = ${rodaTangan(.15)} | scale(${s},1,1) | move(${f(s * .92)},0.1,1.5) | ${BAJA}`);
    // penerima data (2 jarum) di pipi luar
    L.push(`r_putar_penerima${i} = box(0.1,0.24,0.2) | bevel(vertical,0.02) | move(${f(s * .56)},${f(YT + .3)},1.62) | ${CAT}`);
    L.push(`r_putar_penerima_muka${i} = cyl(0.075,0.012,segs=20,axis=x) | move(${f(s * .615)},${f(YT + .3)},1.63) | ${HITAM}`);
    L.push(`r_putar_penerima_cincin${i} = torus(0.078,0.01,segs=20) | rot(0,90,0) | move(${f(s * .618)},${f(YT + .3)},1.63) | ${KUNING}`); });
  L.push(`r_putar_palang = cyl(0.03,1.0,segs=12,axis=x) | move(0,-0.26,1.52) | ${BAJA}`);
  // penyetel sumbu (kiri belakang) + teleskop bidik (kanan)
  L.push(`r_putar_sumbu = box(0.3,0.3,0.34) | bevel(vertical,0.03) | move(-0.72,0.92,1.2) | add(box(0.08,0.4,0.08) | move(-0.6,0.72,1.05)) | ${CAT}`);
  L.push(`r_putar_sumbu_lubang = ${multi('cyl(0.06,0.02,segs=16)', [[-.79, .92, 1.372], [-.65, .92, 1.372]])} | ${HITAM}`);
  L.push(`r_putar_sumbu_engkol = cyl(0.012,0.14,segs=8,axis=x) | move(-0.92,0.92,1.2) | add(sphere(0.025,segs=10) | move(-0.99,0.92,1.2)) | ${BAJA}`);
  L.push(`r_putar_teleskop = cyl(0.035,0.46,segs=14,axis=y) | add(cyl(0.045,0.08,segs=14,axis=y) | move(0,-0.22,0)) | add(box(0.05,0.08,0.26) | move(0,0.08,-0.15)) | move(0.62,${f(YT - .05)},${f(ZT + .32)}) | ${GELAP}`);
  // --- bagian elevasi (r_laras) ---
  const y = v => f(YT + v);
  L.push(`r_laras_tabung = cyl(0.07,4.0,segs=28,axis=y) | move(0,${y(-2.4)},${ZT}) | cut(cyl(0.045,4.4,segs=20,axis=y) | move(0,${y(-2.5)},${ZT})) | ${CAT}`);
  L.push(`r_laras_jaket = cyl(0.115,1.3,segs=28,axis=y) | move(0,${y(-.1)},${ZT}) | add(cone(0.115,0.088,0.5,segs=28) | rot(90,0,0) | move(0,${y(-1)},${ZT})) | add(cone(0.088,0.072,1.2,segs=28) | rot(90,0,0) | move(0,${y(-1.85)},${ZT})) | ${CAT}`);
  L.push(`r_laras_moncong = cyl(0.088,0.14,segs=28,axis=y) | cut(cyl(0.046,0.3,segs=20,axis=y)) | move(0,${y(-4.37)},${ZT}) | ${CAT}`);
  L.push(`r_laras_lubang = cyl(0.045,0.02,segs=20,axis=y) | move(0,${y(-4.42)},${ZT}) | ${HITAM}`);
  L.push(`r_laras_cincin = ${multi('torus(0.118,0.012,segs=28) | rot(90,0,0)', [[0, YT - .74, ZT], [0, YT - .2, ZT], [0, YT + .5, ZT]])} | ${GELAP}`);
  L.push(`r_laras_buaian = box(0.34,1.9,0.2) | bevel(vertical,0.04) | move(0,${y(-.45)},${f(ZT - .2)}) | ${CAT}`);
  L.push(`r_laras_pemulih = cyl(0.08,1.8,segs=20,axis=y) | move(0,${y(-.55)},${f(ZT - .36)}) | add(cyl(0.05,0.12,segs=14,axis=y) | move(0,${y(-1.5)},${f(ZT - .36)})) | ${CAT}`);
  L.push(`r_laras_pemulih_garis = ${multi('torus(0.083,0.009,segs=20) | rot(90,0,0)', deret(-1.3, .2, 5).map(v => [0, YT + v, ZT - .36]))} | ${GELAP}`);
  [-1, 1].forEach((s, i) => L.push(`r_laras_rem${i} = cyl(0.045,1.5,segs=16,axis=y) | add(cyl(0.022,0.5,segs=10,axis=y) | move(0,0.9,0)) | add(cyl(0.055,0.06,segs=16,axis=y) | move(0,-0.75,0)) | move(${f(s * .1)},${y(-.5)},${f(ZT + .15)}) | ${BAJA}`));
  L.push(`r_laras_rem_klem = ${multi('box(0.32,0.05,0.09)', [[0, YT - 1.1, ZT + .14], [0, YT + .1, ZT + .14]])} | ${CAT}`);
  L.push(`r_laras_sungsang = box(0.38,0.42,0.38) | bevel(vertical,0.04) | move(0,${y(.76)},${ZT}) | ${BAJA}`);
  L.push(`r_laras_sungsang_lubang = cyl(0.075,0.02,segs=20,axis=y) | move(0,${y(.975)},${ZT}) | ${HITAM}`);
  L.push(`r_laras_tuas = cyl(0.02,0.3,segs=10,axis=x) | move(0.3,${y(.8)},${f(ZT + .08)}) | add(sphere(0.04,segs=12) | move(0.46,${y(.8)},${f(ZT + .08)})) | add(cyl(0.05,0.05,segs=14,axis=x) | move(0.2,${y(.8)},${f(ZT + .08)})) | ${BAJA}`);
  L.push(`r_laras_baki = box(0.26,0.34,0.025) | move(0,${y(1.03)},${f(ZT - .13)}) | add(box(0.025,0.34,0.08) | move(-0.13,${y(1.03)},${f(ZT - .1)})) | add(box(0.025,0.34,0.08) | move(0.13,${y(1.03)},${f(ZT - .1)})) | ${CAT}`);
  L.push(`r_laras_trunnion = cyl(0.09,1.0,segs=20,axis=x) | move(0,${YT},${ZT}) | ${BAJA}`);
  L.push(`r_laras_busur = ${pelatYZ([[YT - .05, ZT - .28], [YT + .5, ZT - .28], [YT + .42, ZT - .62], [YT + .22, ZT - .5]], .05)} | move(0.3,0,0) | ${BAJA}`);
  return L;
}

/* ---------- LAMPU SOROT 1,5 m generik PD2 (024) ----------
   Kereta 4 roda ber-ban + per daun + batang tarik bermata, 4 dongkrak sudut, dek + kotak alat, meja putar, garpu 2 lengan + bantalan,
   roda tangan dongak, kotak kendali 2 meter kuningan, drum Ø 1,56 m: 3 gelang penguat, kubah belakang + pintu servis, cerobong ventilasi beratap,
   bingkai pintu depan 12 pengunci, kaca berjeruji 7 bilah, lensa 'skyglass' (menyala lewat sorotNyala). */
const ZS = 2.0, RD = .78;
function lampuSorot() {
  const L = [];
  // --- kereta (diam) ---
  L.push(`rangka = box(1.5,2.5,0.12) | bevel(vertical,0.05) | move(0,0,0.62) | add(box(0.1,2.7,0.16) | move(-0.62,0,0.56)) | add(box(0.1,2.7,0.16) | move(0.62,0,0.56)) | ${CAT}`);
  L.push(`dek = box(1.56,2.56,0.03) | bevel(vertical,0.05) | move(0,0,0.695) | ${GELAP}`);
  L.push(`dek_rusuk = ${multi('box(1.4,0.025,0.012)', deret(-1.15, 1.15, 12).map(v => [0, v, .716]))} | ${CAT}`);
  [-.85, .85].forEach((yy, j) => { L.push(`gandar${j} = cyl(0.045,1.9,segs=14,axis=x) | move(0,${yy},0.37) | ${BAJA}`);
    [-1, 1].forEach((s, i) => { const x = s * .92, n = `${j}${i}`;
      L.push(`pelek${n} = cyl(0.25,0.17,segs=32,axis=x) | cut(${multi('cyl(0.045,0.4,segs=12,axis=x)', lingkar(6, .15, (a, b) => [0, a, b]))}) | add(cyl(0.08,0.24,segs=16,axis=x)) | move(${x},${yy},0.37) | ${CAT}`);
      L.push(`ban${n} = torus(0.28,0.09,segs=40) | rot(0,90,0) | scale(1.25,1,1) | move(${x},${yy},0.37) | ${KARET}`);
      L.push(`per${n} = box(0.06,0.7,0.035) | add(box(0.06,0.5,0.03) | move(0,0,-0.033)) | add(box(0.06,0.3,0.03) | move(0,0,-0.064)) | move(${f(s * .62)},${yy},0.46) | ${BAJA}`);
      L.push(`spatbor${n} = box(0.3,0.86,0.025) | move(${x},${yy},0.77) | add(box(0.3,0.025,0.14) | rot(${j ? -25 : 25},0,0) | move(${x},${f(yy + (j ? .45 : -.45))},0.71)) | ${CAT}`);
      const yd = yy + (j ? .38 : -.38);
      L.push(`dongkrak${n} = cyl(0.03,0.5,segs=10) | move(${f(s * .74)},${f(yd)},0.31) | add(cyl(0.11,0.03,segs=16) | move(${f(s * .74)},${f(yd)},0.07)) | add(cyl(0.012,0.2,segs=8,axis=x) | move(${f(s * .74)},${f(yd)},0.53)) | ${BAJA}`); }); });
  L.push(`batang_tarik = ${pelatYZ([[1.25, .52], [1.25, .62], [2.35, .5], [2.35, .44]], .1)} | add(box(0.9,0.08,0.08) | move(0,1.3,0.57)) | ${CAT}`);
  L.push(`mata_tarik = torus(0.065,0.02,segs=18) | move(0,2.42,0.47) | ${BAJA}`);
  L.push(`kotakalat = box(0.56,0.3,0.24) | bevel(vertical,0.02) | move(0,1.05,0.83) | add(box(0.58,0.32,0.02) | move(0,1.05,0.96)) | ${CAT}`);
  L.push(`kotakalat_kunci = ${multi('box(0.05,0.02,0.05)', [[-.16, .895, .9], [.16, .895, .9]])} | ${KUNING}`);
  L.push(`kabel_gulung = cyl(0.17,0.26,segs=24,axis=x) | move(0,-1.02,0.9) | ${HITAM}`);
  L.push(`kabel_piring = ${multi('cyl(0.22,0.02,segs=24,axis=x)', [[-.14, -1.02, .9], [.14, -1.02, .9]])} | add(box(0.34,0.06,0.2) | move(0,-1.02,0.78)) | ${BAJA}`);
  L.push(`cincin_dasar = cyl(0.6,0.1,segs=40) | move(0,0,0.76) | ${CAT}`);
  L.push(`cincin_baut = ${multi('cyl(0.016,0.03,segs=8)', lingkar(12, .56, (x, y) => [x, y, .81]))} | ${BAJA}`);
  // --- meja putar + garpu (r_putar) ---
  L.push(`r_putar_meja = cyl(0.52,0.1,segs=40) | move(0,0,0.86) | add(cone(0.42,0.3,0.12,segs=32) | move(0,0,0.97)) | ${CAT}`);
  L.push(`r_putar_balok = box(2.04,0.4,0.14) | bevel(vertical,0.06) | move(0,0,1.07) | ${CAT}`);
  L.push(`r_putar_balok_rusuk = ${multi('box(0.03,0.42,0.16)', deret(-.6, .6, 5).map(x => [x, 0, 1.07]))} | ${GELAP}`);
  [-1, 1].forEach((s, i) => { const x = s * .95;
    L.push(`r_putar_garpu${i} = ${pelatYZ([[-.2, 1.1], [.2, 1.1], [.12, ZS + .02], [.06, ZS + .14], [-.06, ZS + .14], [-.12, ZS + .02]], .1)} | cut(cyl(0.06,0.4,segs=14,axis=x) | move(0,0,1.45)) | cut(cyl(0.045,0.4,segs=14,axis=x) | move(0,0,1.68)) | move(${x},0,0) | ${CAT}`);
    L.push(`r_putar_bantalan${i} = cyl(0.15,0.08,segs=24,axis=x) | move(${f(s * 1.02)},0,${ZS}) | ${BAJA}`);
    L.push(`r_putar_bantalan_baut${i} = ${multi('cyl(0.014,0.03,segs=8,axis=x)', lingkar(6, .11, (a, b) => [s * 1.06, a, ZS + b]))} | ${KUNING}`);
    L.push(`r_putar_siku${i} = ${pelatYZ([[-.2, 1.14], [-.52, 1.14], [-.14, 1.55]], .04)} | move(${x},0,0) | ${CAT}`); });
  L.push(`r_putar_rodatangan = ${rodaTangan(.16)} | move(1.14,0,1.5) | ${BAJA}`);
  L.push(`r_putar_rodatangan_as = cyl(0.025,0.14,segs=10,axis=x) | move(1.07,0,1.5) | ${BAJA}`);
  L.push(`r_putar_kendali = box(0.16,0.32,0.4) | bevel(vertical,0.02) | move(-1.08,0,1.42) | ${CAT}`);
  L.push(`r_putar_kendali_muka = ${multi('cyl(0.055,0.012,segs=18,axis=x)', [[-1.165, -.07, 1.5], [-1.165, .07, 1.5]])} | ${HITAM}`);
  L.push(`r_putar_kendali_cincin = ${multi('torus(0.058,0.009,segs=18) | rot(0,90,0)', [[-1.168, -.07, 1.5], [-1.168, .07, 1.5]])} | ${KUNING}`);
  L.push(`r_putar_kendali_tuas = cyl(0.012,0.1,segs=8,axis=x) | move(-1.2,0,1.33) | add(sphere(0.024,segs=10) | move(-1.25,0,1.33)) | ${BAJA}`);
  // --- drum (r_kepala) ---
  L.push(`r_kepala_drum = cyl(${RD},0.95,segs=64,axis=y) | move(0,-0.025,${ZS}) | add(sphere(${RD},segs=48) | scale(1,0.36,1) | move(0,0.45,${ZS})) | ${CAT}`);
  L.push(`r_kepala_gelang = ${multi(`torus(${RD + .004},0.022,segs=64) | rot(90,0,0)`, [[0, -.3, ZS], [0, .02, ZS], [0, .34, ZS]])} | ${GELAP}`);
  L.push(`r_kepala_bingkai = cyl(${RD + .03},0.07,segs=64,axis=y) | cut(cyl(0.705,0.3,segs=64,axis=y)) | move(0,-0.535,${ZS}) | ${GELAP}`);
  L.push(`r_kepala_kunci = ${gabung(lingkar(12, RD + .035, (a, b, d) => `box(0.07,0.09,0.035) | rot(0,${f(90 - d)},0) | move${PT(a, -.53, ZS + b)}`, .26))} | ${KUNING}`);
  L.push(`r_kepala_lensa = cyl(0.71,0.02,segs=64,axis=y) | move(0,-0.515,${ZS}) | ${M('skyglass', [.3, .35, .42], .2)}`);
  L.push(`r_kepala_jeruji = ${multi('box(0.014,0.014,1.4)', deret(-.54, .54, 7).map(x => [x, -.545, ZS]))} | intersect(cyl(0.71,0.2,segs=48,axis=y) | move(0,-0.545,${ZS})) | ${GELAP}`);
  L.push(`r_kepala_palang = box(1.42,0.016,0.02) | move(0,-0.548,${ZS}) | add(cyl(0.05,0.03,segs=16,axis=y) | move(0,-0.552,${ZS})) | ${GELAP}`);
  L.push(`r_kepala_naf = ${multi('cyl(0.17,0.1,segs=24,axis=x)', [[-.84, 0, ZS], [.84, 0, ZS]])} | ${BAJA}`);
  L.push(`r_kepala_cerobong = box(0.24,0.34,0.2) | bevel(vertical,0.03) | move(0,0.08,${f(ZS + RD + .07)}) | add(box(0.34,0.46,0.025) | move(0,0.08,${f(ZS + RD + .21)})) | ${CAT}`);
  L.push(`r_kepala_cerobong_kisi = ${multi('box(0.26,0.3,0.012)', [[0, .08, ZS + RD + .08], [0, .08, ZS + RD + .12]])} | add(${multi('cyl(0.012,0.05,segs=8)', [[-.14, -.1, ZS + RD + .185], [.14, -.1, ZS + RD + .185], [-.14, .26, ZS + RD + .185], [.14, .26, ZS + RD + .185]])}) | ${GELAP}`);
  L.push(`r_kepala_pintu = cyl(0.3,0.03,segs=32,axis=y) | move(0,0.735,${ZS}) | add(torus(0.3,0.016,segs=32) | rot(90,0,0) | move(0,0.74,${ZS})) | ${GELAP}`);
  L.push(`r_kepala_pintu_gagang = cyl(0.012,0.2,segs=8,axis=x) | move(0,0.775,${ZS}) | add(${multi('cyl(0.012,0.04,segs=8,axis=y)', [[-.1, .76, ZS], [.1, .76, ZS]])}) | ${BAJA}`);
  L.push(`r_kepala_intip = ${multi('cyl(0.05,0.03,segs=16,axis=x)', [[-.775, .2, ZS + .1], [.775, .2, ZS + .1]])} | ${KUNING}`);
  L.push(`r_kepala_pegangan = ${gabung([-1, 1].map(s => `cyl(0.014,0.34,segs=8,axis=y) | move(${f(s * .6)},0.3,${f(ZS - .62)})`))} | ${BAJA}`);
  return L;
}

/* ---------- MERIAM REL RAKSASA generik PD2 (027) ----------
   Ukuran 1:1: panjang ±47 m, lebar 7 m, tinggi ±11,5 m, laras 32,5 m kaliber 0,8 m. Berdiri di DUA jalur rel sejajar (rel + bantalan + balas ikut
   dalam aset, 54 m), 8 bogi × 5 gandar = 80 roda, 2 gelagar bawah berusuk, kereta atas 2 sisi + sumur sungsang, 2 pipi raksasa berpanel + lubang,
   dek jalan + pagar 2 sisi, 4 tangga, panggung isi belakang + 2 derek peluru + baki, laras bertingkat + 4 silinder rem/pemulih + sungsang + busur elevasi.
   r_laras: elevasi = rotation.x NEGATIF, poros [0, 7.2, -1], aman s.d. 38°. */
const GZ = 7.2, GY = 1;
function meriamRel() {
  const L = [], ABU = mt('paint', '#4d5357', .7, .25), ABU2 = mt('iron', '#3c4144', .65, .35), KAYU = mt('wood', '#5a4630', .85), BALAS = mt('stone', '#6a665e', .95);
  const TX = 2.45, G = .7175;
  // dua jalur rel
  [-1, 1].forEach((s, i) => { const x = s * TX;
    L.push(`balas${i} = extrude2d(${pts2([[-1.9, 0], [1.9, 0], [1.45, .2], [-1.45, .2]])}, z0=-27, z1=27) | rot(90,0,0) | move(${x},0,0) | ${BALAS}`);
    L.push(`bantalan${i} = ${multi('box(2.6,0.24,0.14)', deret(-26.6, 26.6, 77).map(v => [x, v, .25]))} | ${KAYU}`);
    L.push(`rel${i} = ${multi('box(0.07,54,0.15) | add(box(0.13,54,0.03) | move(0,0,-0.07))', [[x - G, 0, .39], [x + G, 0, .39]])} | ${BAJA}`);
    // 4 bogi × 5 gandar
    const by = [-15.2, -8.2, 8.2, 15.2], gy = by.flatMap(b => deret(-2.6, 2.6, 5).map(d => b + d));
    L.push(`roda${i} = ${multi('cyl(0.48,0.13,segs=28,axis=x) | add(cyl(0.53,0.03,segs=28,axis=x) | move(0.05,0,0))', gy.flatMap(v => [[x - G, v, .945], [x + G + 0, v, .945]]))} | ${BAJA}`);
    L.push(`gandar${i} = ${multi('cyl(0.09,1.7,segs=12,axis=x)', gy.map(v => [x, v, .945]))} | ${GELAP}`);
    L.push(`bogi${i} = ${multi('box(2.3,6.4,0.34) | bevel(vertical,0.1)', by.map(v => [x, v, 1.22]))} | ${ABU2}`);
    L.push(`bogi_kotak${i} = ${multi('box(0.2,0.4,0.36)', gy.flatMap(v => [[x - 1.12, v, .98], [x + 1.12, v, .98]]))} | ${ABU}`);
    L.push(`bogi_per${i} = ${multi('box(0.12,1.0,0.1)', gy.filter((_, k) => k % 5 !== 2).flatMap(v => [[x - 1.14, v, 1.22], [x + 1.14, v, 1.22]]))} | ${GELAP}`);
    L.push(`bogi_poros${i} = ${multi('cyl(0.5,0.3,segs=24)', by.map(v => [x, v, 1.5]))} | ${ABU}`);
    // gelagar bawah (2 ruas, celah di tengah) + rusuk + flens
    [[-11.7, 14.6], [11.7, 14.6]].forEach(([c, pj], j) => { const n = `${i}${j}`;
      L.push(`gelagar${n} = box(2.0,${pj},1.5) | bevel(vertical,0.12) | move(${x},${c},2.4) | ${ABU}`);
      L.push(`gelagar_flens${n} = ${multi(`box(2.16,${pj},0.1)`, [[x, c, 1.68], [x, c, 3.12]])} | ${ABU2}`);
      L.push(`gelagar_rusuk${n} = ${multi('box(0.08,0.14,1.36)', deret(c - pj / 2 + .7, c + pj / 2 - .7, 11).flatMap(v => [[x + s * 1.03, v, 2.4]]))} | ${ABU2}`);
      L.push(`gelagar_paku${n} = ${multi('sphere(0.045,segs=8)', deret(c - pj / 2 + .35, c + pj / 2 - .35, 22).flatMap(v => [[x + s * 1.02, v, 1.85], [x + s * 1.02, v, 2.95]]))} | ${BAJA}`); });
    L.push(`sambung${i} = box(1.6,8.8,1.1) | move(${x},0,2.4) | ${ABU2}`);
    // kereta atas (sisi) + dek jalan luar + pagar
    L.push(`atas${i} = box(2.0,24,1.0) | bevel(vertical,0.1) | move(${f(s * 2.5)},0.5,3.67) | ${ABU}`);
    L.push(`atas_panel${i} = ${multi('box(0.06,1.7,0.7)', deret(-10.3, 11.3, 11).map(v => [s * 3.5, v, 3.67]))} | ${ABU2}`);
    L.push(`dek${i} = box(1.0,26,0.08) | move(${f(s * 3.3)},0.5,4.21) | ${GELAP}`);
    L.push(`dek_rusuk${i} = ${multi('box(0.9,0.05,0.02)', deret(-12, 13, 51).map(v => [s * 3.3, v, 4.26]))} | ${ABU2}`);
    L.push(`pagar_tiang${i} = ${multi('cyl(0.03,1.1,segs=8)', deret(-12.4, 13.4, 18).map(v => [s * 3.76, v, 4.8]))} | ${BAJA}`);
    L.push(`pagar_rel${i} = ${multi('cyl(0.025,25.8,segs=8,axis=y)', [[s * 3.76, .5, 5.33], [s * 3.76, .5, 4.82]])} | ${BAJA}`);
    // pipi raksasa + panel + lubang peringan + tutup trunnion
    const pp = [[-9.5, 4.17], [11.5, 4.17], [11.5, 5.2], [GY + 4, GZ + 1.1], [GY + 1.2, GZ + 1.7], [GY - 1.2, GZ + 1.7], [GY - 4.5, GZ + .4], [-9.5, 5.0]];
    L.push(`pipi${i} = ${pelatYZ(pp, .5)} | cut(cyl(1.0,2,segs=28,axis=x) | move(0,-5.6,5.3)) | cut(cyl(0.8,2,segs=28,axis=x) | move(0,7.4,5.6)) | cut(cyl(0.7,2,segs=24,axis=x) | move(0,${GY - 2.6},5.6)) | move(${f(s * 1.85)},0,0) | ${ABU}`);
    L.push(`pipi_tepi${i} = ${pelatYZ([[-9.6, 4.17], [11.6, 4.17], [11.6, 4.45], [-9.6, 4.45]], .7)} | move(${f(s * 1.85)},0,0) | ${ABU2}`);
    L.push(`pipi_rusuk${i} = ${multi('box(0.1,0.16,1.5)', deret(-8.6, 10.6, 9).map(v => [s * 2.14, v, 5.1]))} | ${ABU2}`);
    L.push(`pipi_tutup${i} = cyl(1.0,0.3,segs=32,axis=x) | add(cyl(0.5,0.42,segs=24,axis=x)) | move(${f(s * 2.2)},${GY},${GZ}) | ${ABU2}`);
    L.push(`pipi_baut${i} = ${multi('cyl(0.06,0.1,segs=8,axis=x)', lingkar(10, .8, (a, b) => [s * 2.37, GY + a, GZ + b]))} | ${BAJA}`);
    // tangga ke dek (depan & belakang)
    [[-11.3, -1], [12.3, 1]].forEach(([v, d], j) => { const n = `${i}${j}`;
      L.push(`tangga${n} = box(0.9,5.2,0.1) | rot(${-d * 52},0,0) | move(${f(s * 4.4)},${f(v + d * 1.3)},2.15) | ${ABU2}`);
      L.push(`tangga_anak${n} = ${multi('box(0.86,0.3,0.05)', deret(0, 12, 13).map(k => [s * 4.4, v - d * .28 + d * k * .245, .42 + k * .3]))} | ${GELAP}`);
      L.push(`tangga_bordes${n} = box(1.3,1.0,0.08) | move(${f(s * 4.3)},${v},4.21) | ${GELAP}`); }); });
  // balok silang depan/belakang + bumper
  L.push(`silang = ${multi('box(6.9,1.2,0.9)', [[0, -10.9, 3.67], [0, 11.9, 3.67]])} | ${ABU}`);
  L.push(`silang_bawah = ${multi('box(6.4,0.5,0.8)', [[0, -18.4, 2.4], [0, 18.4, 2.4], [0, -5.2, 2.4], [0, 5.2, 2.4]])} | ${ABU2}`);
  L.push(`penyangga = ${multi('cyl(0.16,0.5,segs=14,axis=y)', [-1, 1].flatMap(s => [-1, 1].flatMap(e => [-1, 1].map(g => [s * TX + g * .85, e * 19.2, 2.3]))))} | add(${multi('cyl(0.3,0.1,segs=16,axis=y)', [-1, 1].flatMap(s => [-1, 1].flatMap(e => [-1, 1].map(g => [s * TX + g * .85, e * 19.5, 2.3]))))}) | ${GELAP}`);
  // panggung isi belakang (tinggi) + kaki rangka + pagar + 2 derek peluru + baki + peluru di baki
  L.push(`panggung = box(6.4,9.5,0.25) | move(0,15.2,6.1) | ${ABU}`);
  L.push(`panggung_rusuk = ${multi('box(6.2,0.06,0.02)', deret(10.8, 19.6, 23).map(v => [0, v, 6.24]))} | ${ABU2}`);
  L.push(`panggung_kaki = ${multi('box(0.3,0.3,1.9)', [-1, 1].flatMap(s => [11.2, 15, 19.4].map(v => [s * 2.9, v, 5.1])))} | ${ABU2}`);
  L.push(`panggung_kaki2 = ${multi('box(0.24,0.24,3.9)', [-1, 1].flatMap(s => [14.5, 19.4].map(v => [s * 2.5, v, 4.05])))} | ${ABU2}`);
  L.push(`panggung_silang = ${gabung([-1, 1].flatMap(s => [-1, 1].map(d => `box(0.1,5.6,0.14) | rot(${d * 38},0,0) | move(${f(s * 2.5)},16.95,4.1)`)))} | ${ABU2}`);
  L.push(`panggung_tiang = ${multi('cyl(0.03,1.1,segs=8)', [...[-1, 1].flatMap(s => deret(10.6, 19.8, 8).map(v => [s * 3.12, v, 6.77])), ...deret(-2.4, 2.4, 5).map(x => [x, 19.86, 6.77])])} | ${BAJA}`);
  L.push(`panggung_rel = ${multi('cyl(0.025,9.3,segs=8,axis=y)', [-1, 1].flatMap(s => [[s * 3.12, 15.2, 7.3], [s * 3.12, 15.2, 6.8]]))} | add(${multi('cyl(0.025,6.24,segs=8,axis=x)', [[0, 19.86, 7.3], [0, 19.86, 6.8]])}) | ${BAJA}`);
  [-1, 1].forEach((s, i) => { L.push(`derek${i} = box(0.3,0.3,3.4) | move(${f(s * 2.8)},19.2,7.9) | add(box(0.26,3.6,0.3) | move(${f(s * 2.8)},20.7,9.5)) | add(box(0.12,2.6,0.12) | rot(42,0,0) | move(${f(s * 2.8)},20.1,8.6)) | ${ABU}`);
    L.push(`derek_tali${i} = cyl(0.025,6.2,segs=8) | move(${f(s * 2.8)},22.2,6.3) | add(box(0.2,0.2,0.34) | move(${f(s * 2.8)},22.2,3.1)) | add(cyl(0.2,0.24,segs=16,axis=x) | move(${f(s * 2.8)},22.3,9.6)) | ${GELAP}`); });
  L.push(`baki = box(1.5,6.2,0.16) | move(0,13.6,6.3) | add(box(0.12,6.2,0.4) | move(-0.75,13.6,6.5)) | add(box(0.12,6.2,0.4) | move(0.75,13.6,6.5)) | ${ABU2}`);
  L.push(`baki_rol = ${multi('cyl(0.1,1.3,segs=12,axis=x)', deret(10.9, 16.3, 9).map(v => [0, v, 6.42]))} | ${BAJA}`);
  L.push(`baki_peluru = cyl(0.39,2.1,segs=32,axis=y) | add(cone(0.39,0.06,1.4,segs=32) | rot(90,0,0) | move(0,-1.75,0)) | move(0,14.9,6.92) | ${GELAP}`);
  L.push(`baki_peluru_gelang = ${multi('cyl(0.4,0.1,segs=32,axis=y)', [[0, 15.75, 6.92], [0, 15.5, 6.92]])} | ${KUNING}`);
  // gubuk kendali di dek kiri + kotak-kotak mesin
  L.push(`kendali = box(1.1,2.2,1.5) | bevel(vertical,0.06) | move(-2.75,-7,4.95) | add(box(1.24,2.4,0.08) | move(-2.75,-7,5.74)) | ${ABU}`);
  L.push(`kendali_kaca = ${multi('box(0.04,0.5,0.4)', [[-3.31, -7.5, 5.2], [-3.31, -6.5, 5.2]])} | ${M('glass', [.1, .13, .16], .05, .3)}`);
  L.push(`mesin = ${multi('box(1.0,1.6,0.9) | bevel(vertical,0.05)', [[2.75, -7.5, 4.62], [2.75, -4.6, 4.62], [2.75, 9.5, 4.62]])} | ${ABU2}`);
  // --- laras (r_laras) ---
  const y = v => f(GY + v), z = v => f(GZ + v);
  L.push(`r_laras_tabung = cyl(1.0,9.5,segs=40,axis=y) | move(0,${y(1.25)},${GZ}) | add(cone(1.0,0.78,7,segs=40) | rot(90,0,0) | move(0,${y(-7)},${GZ})) | add(cone(0.78,0.6,15.5,segs=40) | rot(90,0,0) | move(0,${y(-18.25)},${GZ})) | ${ABU}`);
  L.push(`r_laras_moncong = cyl(0.68,0.7,segs=40,axis=y) | cut(cyl(0.4,2,segs=28,axis=y)) | move(0,${y(-26.3)},${GZ}) | ${ABU}`);
  L.push(`r_laras_lubang = cyl(0.4,0.05,segs=28,axis=y) | move(0,${y(-26.4)},${GZ}) | ${HITAM}`);
  L.push(`r_laras_gelang = ${multi('torus(1.02,0.07,segs=40) | rot(90,0,0)', [[0, GY - 3.4, GZ], [0, GY - .5, GZ], [0, GY + 2.5, GZ], [0, GY + 5.4, GZ]])} | add(torus(0.8,0.05,segs=40) | rot(90,0,0) | move(0,${y(-10.5)},${GZ})) | ${ABU2}`);
  L.push(`r_laras_buaian = box(2.5,12,1.3) | bevel(vertical,0.15) | move(0,${y(.5)},${z(-1.1)}) | ${ABU}`);
  L.push(`r_laras_buaian_rusuk = ${multi('box(2.6,0.12,1.1)', deret(-4.6, 5.6, 8).map(v => [0, GY + v, GZ - 1.1]))} | ${ABU2}`);
  L.push(`r_laras_rem = ${multi('cyl(0.28,8.5,segs=20,axis=y) | add(cyl(0.14,3,segs=12,axis=y) | move(0,-5,0)) | add(cyl(0.33,0.3,segs=20,axis=y) | move(0,-4.2,0))', [[-.62, GY + .6, GZ + 1.16], [.62, GY + .6, GZ + 1.16], [-.75, GY + .6, GZ - 1.95], [.75, GY + .6, GZ - 1.95]])} | ${ABU2}`);
  L.push(`r_laras_rem_klem = ${multi('box(2.0,0.3,0.5)', [[0, GY - 3.3, GZ + 1.1], [0, GY + 3.6, GZ + 1.1]])} | ${ABU}`);
  L.push(`r_laras_sungsang = box(2.6,2.4,2.6) | bevel(vertical,0.2) | move(0,${y(7)},${GZ}) | ${ABU2}`);
  L.push(`r_laras_sungsang_blok = box(1.5,0.3,1.6) | move(0,${y(8.3)},${GZ}) | add(cyl(0.42,0.1,segs=28,axis=y) | move(0,${y(8.5)},${GZ})) | ${GELAP}`);
  L.push(`r_laras_sungsang_tuas = cyl(0.07,1.2,segs=10,axis=x) | move(1.7,${y(7.3)},${z(.5)}) | add(sphere(0.14,segs=12) | move(2.3,${y(7.3)},${z(.5)})) | ${BAJA}`);
  L.push(`r_laras_trunnion = cyl(0.45,4.2,segs=24,axis=x) | move(0,${GY},${GZ}) | ${BAJA}`);
  L.push(`r_laras_busur = ${gabung([-1, 1].map(s => `${pelatYZ([[GY + .5, GZ - 1.7], [GY + 5.5, GZ - 1.7], [GY + 4.6, GZ - 3.9], [GY + 2.2, GZ - 3.2]], .16)} | move(${f(s * 1.36)},0,0)`))} | ${ABU2}`);
  return L;
}

/* ---------- PELURU RAKSASA 0,8 m di troli (027) ---------- panjang 3,6 m, 2 gelang kuningan, troli 4 roda + 2 sadel + mata angkat. Tanpa tulisan. */
function peluruRaksasa() {
  const L = [], ABU2 = mt('iron', '#3c4144', .65, .35), Z = 1.05;
  L.push(`badan = cyl(0.4,2.2,segs=40,axis=y) | move(0,0.6,${Z}) | add(cone(0.4,0.34,0.5,segs=40) | rot(90,0,0) | move(0,-0.75,${Z})) | add(cone(0.34,0.21,0.5,segs=40) | rot(90,0,0) | move(0,-1.25,${Z})) | add(cone(0.21,0.05,0.45,segs=40) | rot(90,0,0) | move(0,-1.725,${Z})) | add(sphere(0.055,segs=14) | move(0,-1.94,${Z})) | ${GELAP}`);
  L.push(`gelang = ${multi('cyl(0.412,0.1,segs=40,axis=y)', [[0, 1.3, Z], [0, 1.05, Z]])} | ${KUNING}`);
  L.push(`garis = ${multi('torus(0.402,0.012,segs=40) | rot(90,0,0)', [[0, -.48, Z], [0, .2, Z]])} | ${BAJA}`);
  L.push(`dasar = cyl(0.36,0.06,segs=32,axis=y) | move(0,1.72,${Z}) | add(cyl(0.1,0.05,segs=16,axis=y) | move(0,1.76,${Z})) | ${ABU2}`);
  L.push(`troli = box(1.0,2.8,0.12) | bevel(vertical,0.05) | move(0,0.4,0.42) | add(box(0.08,2.8,0.16) | move(-0.42,0.4,0.33)) | add(box(0.08,2.8,0.16) | move(0.42,0.4,0.33)) | ${CAT}`);
  L.push(`sadel = ${multi('box(0.9,0.2,0.36) | cut(cyl(0.41,0.5,segs=32,axis=y) | move(0,0,0.42))', [[0, -.2, .63], [0, 1.2, .63]])} | ${KULIT}`);
  L.push(`sabuk = ${multi('torus(0.415,0.018,segs=32) | rot(90,0,0)', [[0, -.2, Z], [0, 1.2, Z]])} | ${BAJA}`);
  L.push(`roda = ${multi('cyl(0.2,0.1,segs=24,axis=x) | add(cyl(0.07,0.14,segs=12,axis=x))', [[-.54, -.55, .2], [.54, -.55, .2], [-.54, 1.35, .2], [.54, 1.35, .2]])} | ${BAJA}`);
  L.push(`gandar = ${multi('cyl(0.035,1.1,segs=10,axis=x)', [[0, -.55, .2], [0, 1.35, .2]])} | ${GELAP}`);
  L.push(`gagang = cyl(0.025,0.9,segs=8,axis=x) | move(0,2.25,0.9) | add(${multi('cyl(0.022,0.75,segs=8,axis=y) | rot(-40,0,0)', [[-.4, 2.0, .66], [.4, 2.0, .66]])}) | ${BAJA}`);
  return L;
}

/* ---------- ALAT TURTLE 1776 (028) ----------
   barang-bom-mesiu: tong kayu ek 0,75 m (16 bilah, 4 gelang besi), kotak jam pemicu kuningan + kenop, cincin + tali rami tergulung.
   barang-bor-tangan: bor ulir tegak 1,1 m (mata ulir 6 lilit + ujung runcing, selongsong, engkol + gagang kayu). */
function bomMesiu() {
  const L = [], EK = mt('oak', '#6b4a2c', .8), TALI = mt('canvas', '#b59a6a', .95);
  const tong = r => `cyl(${f(r)},0.3,segs=40,axis=y) | add(cone(${f(r)},${f(r - .045)},0.22,segs=40) | rot(90,0,0) | move(0,-0.26,0)) | add(cone(${f(r)},${f(r - .045)},0.22,segs=40) | rot(-90,0,0) | move(0,0.26,0))`;
  L.push(`tong = ${tong(.28)} | move(0,0,0.3) | ${EK}`);
  L.push(`bilah = ${gabung(lingkar(16, .001, (a, b, d) => `box(0.012,0.74,0.62) | rot(0,${f(d)},0)`))} | intersect(${tong(.284)}) | move(0,0,0.3) | ${GELAP}`);
  L.push(`gelang = ${multi('torus(0.283,0.014,segs=40) | rot(90,0,0)', [[0, -.14, .3], [0, .14, .3]])} | add(${multi('torus(0.253,0.014,segs=40) | rot(90,0,0)', [[0, -.3, .3], [0, .3, .3]])}) | ${BAJA}`);
  L.push(`tutup = ${multi('cyl(0.235,0.02,segs=32,axis=y)', [[0, -.372, .3], [0, .372, .3]])} | ${EK}`);
  L.push(`jam = box(0.18,0.2,0.1) | bevel(vertical,0.02) | move(0,0,0.63) | add(cyl(0.06,0.03,segs=20) | move(0,0,0.69)) | ${KUNING}`);
  L.push(`jam_kenop = cyl(0.014,0.05,segs=8) | move(0.05,0.06,0.7) | add(box(0.05,0.012,0.012) | move(0,0,0.708)) | ${BAJA}`);
  L.push(`cincin = torus(0.045,0.012,segs=16) | rot(0,90,0) | move(0,-0.4,0.3) | ${BAJA}`);
  L.push(`tali = ${multi('torus(0.13,0.016,segs=28)', [[.45, -.25, .016], [.45, -.25, .046], [.45, -.25, .076]])} | add(tube([(0.45,-0.38,0.05),(0.3,-0.5,0.03),(0.08,-0.47,0.12),(0,-0.44,0.3)], r=0.014)) | ${TALI}`);
  L.push(`ganjal = ${multi('box(0.5,0.08,0.06)', [[0, -.2, .03], [0, .2, .03]])} | ${EK}`);
  return L;
}
function borTangan() {
  const L = [], EK = mt('oak', '#6b4a2c', .8);
  L.push(`batang = cyl(0.016,0.9,segs=12) | move(0,0,0.55) | ${BAJA}`);
  L.push(`ulir = ${gabung(deret(0, 5, 6).map(k => `torus(${f(.036 - k * .004)},0.008,segs=16) | rot(14,0,0) | rot(0,0,${k * 60}) | move(0,0,${f(.9 + k * .032)})`))} | add(cone(0.018,0.002,0.12,segs=12) | move(0,0,1.1)) | ${BAJA}`);
  L.push(`selongsong = cyl(0.03,0.3,segs=16) | move(0,0,0.4) | add(torus(0.032,0.008,segs=16) | move(0,0,0.55)) | add(torus(0.032,0.008,segs=16) | move(0,0,0.25)) | ${KUNING}`);
  L.push(`engkol = cyl(0.012,0.22,segs=8,axis=x) | move(0.11,0,0.14) | add(cyl(0.012,0.1,segs=8) | move(0.22,0,0.1)) | ${BAJA}`);
  L.push(`gagang = cyl(0.024,0.12,segs=12) | move(0.22,0,0.06) | ${EK}`);
  L.push(`dasar = cyl(0.07,0.03,segs=20) | move(0,0,0.015) | add(cyl(0.04,0.08,segs=14) | move(0,0,0.07)) | ${KUNING}`);
  return L;
}

export const ARTILERI = { 'meriam-antipesawat': meriamAntipesawat, 'lampu-sorot': lampuSorot, 'meriam-rel-raksasa': meriamRel, 'peluru-raksasa': peluruRaksasa, 'barang-bom-mesiu': bomMesiu, 'barang-bor-tangan': borTangan };
export const ARTILERI_OPSI = {
  'meriam-antipesawat': { poros: { putar: [0, .7, 0], laras: [0, ZT, -YT] }, anak: { laras: 'putar' } },
  'lampu-sorot': { poros: { putar: [0, .83, 0], kepala: [0, ZS, 0] }, anak: { kepala: 'putar' } },
  'meriam-rel-raksasa': { poros: { laras: [0, GZ, -GY] } } };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(ARTILERI)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit pertahanan udara YT-Perang — "${k}" (dibuat oleh tools/forma/kit-artileri.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(ARTILERI).length, 'aset →', OUT);
}
