// Kit pertahanan udara generik PD2 (Sculta/Forma), ukuran 1:1 (meter), TANPA lambang/nomor/merek/huruf.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; engine: (x, z, -y).
//   meriam-antipesawat (024): meriam antipesawat berat generik di dudukan silang 4 kaki.
//     r_putar (meja putar + pipi + kursi awak + roda tangan; arah = rotation.y, poros [0, .7, 0])
//     r_laras (laras 4,4 m + buaian + pemulih + sungsang + baki isi; elevasi = rotation.x NEGATIF, poros [0, 1.95, -.35], anak 'putar'; aman s.d. 55°)
//   lampu-sorot (024): lampu sorot 1,5 m generik di kereta 4 roda.
//     r_putar (meja putar + garpu; poros [0, .83, 0]) · r_kepala (drum + lensa 'skyglass'; dongak = rotation.x NEGATIF, poros [0, 2, 0], anak 'putar')
//     Nyala + berkas cahaya: sorotNyala(B, k) di motion/kit/forma.js.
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

export const ARTILERI = { 'meriam-antipesawat': meriamAntipesawat, 'lampu-sorot': lampuSorot };
export const ARTILERI_OPSI = {
  'meriam-antipesawat': { poros: { putar: [0, .7, 0], laras: [0, ZT, -YT] }, anak: { laras: 'putar' } },
  'lampu-sorot': { poros: { putar: [0, .83, 0], kepala: [0, ZS, 0] }, anak: { kepala: 'putar' } } };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(ARTILERI)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit pertahanan udara YT-Perang — "${k}" (dibuat oleh tools/forma/kit-artileri.mjs; edit generatornya, bukan file ini)\n# forma: no-strict\n` + fn().join('\n') + '\n');
  console.log('✔', Object.keys(ARTILERI).length, 'aset →', OUT);
}
