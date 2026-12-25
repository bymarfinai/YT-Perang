// Kit alutsista: pesawat baling-baling tambahan (gelombang 1). Berkas ini = RESEP keluarga `pesawat()` + pemburu satu mesin Perang Dunia II.
// Lanjutannya: -11 (Perang Dunia I, sayap ganda, serang, torpedo) · -12 (dua mesin, empat mesin, sesudah 1945). Alat dasar & kontrak part: kit-alut-baling.mjs (baca kepalanya, terutama `sikap`).
// Pakai: node tools/forma/kit-alut-baling-10.mjs [kunci…] → FORMA=… node tools/forma-build.mjs <kunci> → ringkas-glb.mjs → node tools/forma/kit-alut-baling.mjs --padat <kunci…>
//
// RESEP  s = jarak dari ujung hidung/spinner ke belakang (m), z = tinggi dari tanah dalam sikap terbang mendatar, x = jarak dari tengah (selalu dua sisi).
//   badan [[s, a, atas, bawah, zc, lengkung atas, lengkung bawah]…] · kursi [{ s, z, w, … }] (z kosong = dihitung dari tinggi kanopi supaya helm muat) · kanopi [{ st: [[s, a, zPuncak, kotak]…], bingkai, rel, ruas: [[s, part]…], geser }]
//   sayap/sayapatas/ekor { st: [[x, sDepan, chord, z, tebal]…], r: panjang ujung bulat, ail/elev: [x0, x1, sEngselDalam, sEngselLuar] atau [x0, x1, pecahan], flap } atau { elips: [x0, b, chord, sSeperempat], z, dih }
//   sirip [{ x, st: [[z, sDepan, chord]…], kemudi: [z0, z1, sBawah, sAtas] }] · mesin { s, z, R, L, … } (radial) · gas [s0, s1, n, z] (mesin sebaris) · kipas { s, z, R, n, spinner }
//   nasel [{ x, st, mesin, kipas, gas, panel }] · roda { utama, ekor | hidung } · tembak [{ jenis: 'cincin' | 'bola' | 'kubah' | 'pinggang' | 'ujung', … }] · muatan [['bom' | 'tangki' | 'torpedo' | 'roket' | 'rudal', …]]
import { Bentuk, kulitBadan, sayapUtama, bidang, stabilo, siripTegak, ujungBulat, elips, pitaKamu, bercak, kokpit, kanopi, cowling, nasel, sumurRoda, runcing, kipas, knalpot, radiator, kakiUtama, rodaEkor, rodaPesawat, rodaBersepatu, larasMG, cermin, senapanCincin,
  antenaKawat, pitot, lampuSayap, pilon, tangkiLuar, bomMulus, tempel, gelang, garisBadan, jendela, kacaAngin, bibirKokpit, senapanBola, senapanTetap, hidungKaca, kubahBadan, silinderRadial, tiangLicin, kubahSenapan, torpedoUdara, rangkaGanda, kakiV, tongkatEkor, kawat, mesinPutar, Pesawat, daftar, DALAM, LOGAM, GELAP, KNALPOT,
  badan, cangkang, kotak, silinder, bubutY, bola, pipa, prismaX, prismaY, prismaZ, deret, lingkar, DUA, CAT, HITAM, BENING, KANVAS, KULIT, KROM, BESI, LAMPU, M, hex, tulis } from './kit-alut-baling.mjs';
import { ruangBom, ujungKaca, pinggang } from './kit-alut-baling-6.mjs';
export const DATA = {};
const ASET = {};
export const KP = 'Pesawat tempur Perang Dunia II', KS = 'Pesawat serang dan torpedo', KB = 'Pengebom Perang Dunia II', KW = 'Pesawat Perang Dunia I', KA = 'Angkut, glider, dan amfibi', KL = 'Pengintai ringan dan latih', KR = 'Serang ringan baling-baling';
export const KAYU_B = { bahan: CAT('#7d5534', .6), ujung: CAT('#7d5534', .6) }, KAYU_T = CAT('#9a7448', .7);
const acak = b => () => (b = (b * 16807) % 2147483647) / 2147483647;
const lerp = (R, x) => { let i = R.findIndex(r => r[0] >= x); if (i < 1) i = i < 0 ? R.length - 1 : 1; const a = R[i - 1], b = R[i], t = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return a.map((v, j) => v + ((b[j] ?? v) - v) * t); };

/** resep(ASET, DATA)(kunci, [nama, kelompok, acuan, tahun, [L, P, T]], S, ciri(K, J)) */
export const resep = (ASET, DATA) => { const buat = daftar(ASET, DATA); return (kunci, [nama, kelompok, acuan, tahun, ukuran], S, ciri) => buat(kunci, { nama, kelompok, acuan, tahun, ukuran, ...(S.data || {}) }, K => {
  const o = S.o ?? ukuran[1] * .32, Y = s => s - o, c = S.cat || {}, A = CAT(c.atas || '#5c5f42', .72), P = CAT(c.bawah || '#9aa0a0', .72), HD = c.hidung ? CAT(c.hidung, .65) : A, SP = c.spinner ? CAT(c.spinner, .6) : HD, B1 = CAT(c.bingkai || c.atas || '#5c5f42', .7), EK = c.ekor ? CAT(c.ekor, .7) : A, KAIN = c.sayap ? CAT(c.sayap, .8) : A;
  const LG = c.perak ? CAT(c.atas, .42, .45) : A, LB = c.perak ? CAT(c.bawah || c.atas, .42, .45) : P;
  const kamu = S.kamo && S.kamo.warna.map((w, i) => { const r = acak(977 * (S.kamo.benih || 7) + i * 131), n = [].concat(S.kamo.n)[i] ?? [].concat(S.kamo.n)[0], q = [].concat(S.kamo.r)[i] ?? [].concat(S.kamo.r)[0]; return { bahan: CAT(w, .72), poli: S.kamo.pita ? deret(.09, .91, n).map((u, k) => pitaKamu(Y(ukuran[1] * u), S.kamo.pita, (k % 2 ? -1 : 1) * .22, .24, r() * 6, ukuran[0] / 2 + .6, 3)) : Array.from({ length: n }, (_, k) => bercak((r() - .5) * ukuran[0] * .92, Y(ukuran[1] * (.12 + .84 * ((k + r()) / n))), q * (.75 + r() * .5), q * (.5 + r() * .35), r() * 6)) }; });
  const B = new Bentuk(S.badan.map(([s, ...q]) => [Y(s), ...q]), { seg: S.seg || 26 }); K.lubang ||= [];
  const J = { K, B, Y, A: LG, P: LB, HD, SP, B1, kamu, titik: (s, d) => B.titik(Y(s), d) };
  const [s0, s1] = [S.badan[0][0], S.badan.at(-1)[0]];
  /* --- kursi --- */
  const KN = [].concat(S.kanopi || []), atap = y => Math.max(-9, ...KN.filter(q => Y(q.st[0][0]) < y && Y(q.st.at(-1)[0]) > y).map(q => lerp(q.st.map(([s, , z]) => [Y(s), z]), y)[1]));
  if (S.hidungKaca) { const h = S.hidungKaca; hidungKaca(K, B, { warna: B1, ...h, sampai: Y(h.sampai), ...(h.dalam ? { dalam: Y(h.dalam) } : {}), bingkai: (h.bingkai || []).map(Y), ...(h.rel ? { rel: h.rel.map(r => Array.isArray(r) ? [r[0], Y(r[1]), Y(r[2])] : r) } : {}) }); }
  (S.kursi || []).flatMap(q => q.dampingan ? [{ ...q, dx: -q.dampingan, peran: 'kopilot', panel: false, setir: q.setir ?? 1 }, { ...q, dx: q.dampingan, lubang: false, panel: false, setir: q.setir ?? 1, peran: 'pilot' }] : [q]).forEach((q, i) => {
    const y = Y(q.s), zt = Math.min(atap(y - .15), atap(y), atap(y + .15)), terbuka = q.angin || zt < 0, dasar = B.bawah(y) + .08, z = q.z ?? (terbuka ? Math.max(B.atas(y) - .56, dasar + .16) : Math.max(zt - 1.13, dasar + .16)), lantai = q.lantai ?? Math.max(.15, Math.min(.34, z - dasar));
    if (!terbuka && z + 1.1 > zt) console.log(`! ${kunci}: kanopi di kursi ${i} kurang tinggi ${(z + 1.1 - zt).toFixed(2)} m`);
    const m = q.hadap === 180, w = q.w ?? Math.min(.34, B.di(y)[1] * .82);
    kokpit(K, B, { y, w, z, lantai, depan: q.depan ?? (m ? .45 : .8), belakang: q.belakang ?? (m ? .5 : .38), bahan: DALAM[q.dalam || S.dalam || 'hijau'], jok: KULIT, peran: q.peran || (m ? 'penembak belakang' : 'pilot'), panel: q.panel ?? !m, tongkat: q.setir ? 'setir' : q.tongkat === undefined ? (m || q.peran ? null : 'batang') : q.tongkat, hadap: q.hadap || 0, lubang: q.lubang ?? true, bidik: q.bidik ?? (i === 0 && !!S.bidik), dx: q.dx || 0 });
    if (q.angin) { const [sw, w1, h1] = q.angin === true ? [q.s - (q.depan ?? .8) + .02, w * 1.5, .24] : q.angin; if (h1) kacaAngin(K, 0, Y(sw), B.atas(Y(sw)) - .02, w1, h1, B1); bibirKokpit(K, B, y - (q.depan ?? .8) + .06, y + (q.belakang ?? .38) - .03, w * .96); }
  });
  (S.sandaran || []).forEach(([s, L, h]) => { const y = Y(s), z = B.atas(y); K.add('sandaran', badan([[y, .1, h * .8, .1, z - .04], [y + L * .15, .15, h, .12, z - .05], [y + L, .03, .03, .06, B.atas(y + L) - .02]], { seg: 14 }), LG); });
  if (S.ruangBom) { const q = S.ruangBom; ruangBom(K, B, Y(q.s[0]), Y(q.s[1]), q.w, { zA: q.zA, bom: q.bom || [], bahan: LB }); }
  (S.tembak || []).filter(q => q.jenis === 'kubah' && !q.lepas).forEach(q => kubahBadan(K, B, q.id, Y(q.s), q.R || .5, { bahan: B1, dongak: q.bawah ? -4 : 6, ...q, s: undefined }));
  if (S.sebelumKulit) S.sebelumKulit(K, J);
  kulitBadan(K, 'badan', B, { bahan: LG, bawah: S.satuWarna ? undefined : { bahan: LB, k: S.k ?? .3 }, kamu, panel: (S.panel || []).map(Y), garis: (S.garis || []).map(([d, a, b]) => [d, Y(a), Y(b)]), zona: S.zona ? S.zona.map(([a, b, w]) => ({ bahan: CAT(w, .65), potong: kotak(8, b - a, 9, 0, Y((a + b) / 2), 2) })) : [] });
  KN.forEach((q, i) => { const nm = 'kanopi' + (i ? 'bcd'[i - 1] : ''); kanopi(K, B, { nama: nm, st: q.st.map(([s, ...r]) => [Y(s), ...r]), bingkai: (q.bingkai || []).map(Y), rel: (q.rel || [52]).map(r => Array.isArray(r) ? [r[0], Y(r[1]), Y(r[2])] : r), ruas: q.ruas && [...q.ruas, [q.st.at(-1)[0]]].filter((r, j, a) => !j || r[0] > a[j - 1][0]).map(([s, part]) => ({ sampai: Y(s), part })), geser: q.geser, warna: B1, r: q.r || .014 }); if (q.gerak) Object.assign(K.gerak, q.gerak); if (q.poros) Object.assign(K.poros, q.poros); });
  /* --- mesin badan --- */
  const mesin = (nm, q, x = 0) => cowling(K, nm, x, Y(q.s), q.z, q.R, q.L, { mulut: q.mulut ?? q.R * .7, ekor: q.ekor ?? q.R * .96, bahan: q.warna ? CAT(q.warna, .6) : c.perak && !c.hidung ? LG : HD, bibir: q.bibir ? CAT(q.bibir, .6) : undefined, n: q.n ?? 7, baris: q.baris ?? 1, sirip: q.sirip ?? 12, pipih: q.pipih ?? 1, seg: q.seg ?? 26 });
  if (S.mesin) mesin('mesin', S.mesin);
  if (S.gas) { const [a, b, n, z, r, naik] = S.gas; knalpot(K, B, Y(a), Y(b), n, z, { r: r || .036, panjang: .14, naik: naik || 0 }); }
  const R = S.roda || {}, u = R.utama;
  // tinggi roda ekor supaya sikap parkir sekitar 13°, tetapi kakinya tetap wajar (.16–.42 m di bawah badan)
  const zE = (e, y) => { const d = y - Y(u.s), r = e.R || .15, w = R.sudut ?? .23, z = u.R + (d * Math.sin(w) - (u.R - r)) / Math.cos(w); return Math.max(B.bawah(y) - .42, Math.min(B.bawah(y) - .16, z)); };
  const miring = !R.ekor || !u ? 0 : (() => { const e = R.ekor, y = Y(e.s), r = e.tongkat ? .02 : e.R || .15, zR = e.zR ?? zE({ R: r }, y), d = y - Y(u.s); let a = 0; for (let i = 0; i < 40; i++) a = Math.asin((u.R - r + (zR - u.R) * Math.cos(a)) / d); return a; })();
  // sudut bilah diam dipilih supaya puncak bilah pas dengan tinggi acuan (bilah boleh berhenti di mana saja)
  const sudutBilah = (n, y, z, r) => { if (!u) return 0; const h = u.R + (z - u.R) * Math.cos(miring) + (Y(u.s) - y) * Math.sin(miring), k = (ukuran[2] - h) / (r * Math.cos(miring)); return Math.min(180 / n, k >= 1 ? 0 : Math.acos(Math.max(k, -1)) * 57.3); };
  const kip = (id, q, x) => { const sp = q.spinner ?? [q.R * .15, q.R * .35]; const kb = q.kayu ? { ...KAYU_B, catSpinner: LOGAM } : { catSpinner: q.catSpinner ? CAT(q.catSpinner, .6) : SP }; const n = q.n ?? 3, put = q.putar ?? sudutBilah(n, Y(q.s ?? sp[1] * .75), q.z, q.R), U = K.ulang;   // bilah tidak dibiarkan tegak supaya tinggi terukur = tinggi pesawat
    K.ulang = (a, b, d, e, r) => U.call(K, a, b, d, e, r?.map(v => [0, v[1] + put, 0])); kipas(K, id, x, Y(q.s ?? sp[1] * .75), q.z, q.R, n, { lebar: q.lebar ?? q.R * .17, spinner: sp, ...kb }); delete K.ulang; };
  [].concat(S.kipas || []).forEach((q, i) => kip('baling' + (i || ''), q, q.x || 0));
  /* --- sayap, ekor, sirip --- */
  const stasiun = q => { if (q.elips) { const [x0, b, c0, sq] = q.elips, E = elips(x0, b, c0, Y(sq), { g: q.g ?? .3, z: q.z, dih: q.dih ?? .08, t0: q.t0 ?? .14, t1: q.t1 ?? .08, pangkat: q.pangkat ?? .48 }); return [...(q.akar || []).map(([x, s, ch, z, t]) => [x, Y(s), ch, z, t ?? .14, .02, 0]), ...E]; }
    const T = q.st.map(([x, s, ch, z, t, m]) => [x, Y(s), ch, z, t ?? .13, m ?? (q.m ?? .02), 0]), r = q.r ?? .4; if (!r) return T; const b = T.at(-1)[0], u = lerp(T, b - r); return ujungBulat([...T.filter(t => t[0] < b - r - .02), u], r, q.g ?? .45, q.n ?? 4); };
  const kendali = k => k && [k[0], k[1], k[3] === undefined && k[2] < 1 ? k[2] : [Y(k[2]), Y(k[3] ?? k[2])]];
  const catS = q => ({ atas: q.warna ? CAT(q.warna, .75) : c.sayap ? KAIN : LG, bawah: q.satu ? (q.warna ? CAT(q.warna, .75) : c.sayap ? KAIN : LG) : LB, kamu, rusuk: q.rusuk || [], rusukBahan: q.warna ? CAT(q.warna, .75) : c.sayap ? KAIN : LG });
  J.st = {};
  for (const nm of ['sayap', 'sayapatas']) if (S[nm]) { const q = S[nm]; J.st[nm] = stasiun(q); sayapUtama(K, nm, J.st[nm], { ...catS(q), ail: kendali(q.ail), flap: q.flap && (Array.isArray(q.flap[0]) ? q.flap.map(kendali) : kendali(q.flap)) }); }
  if (S.ekor) { J.st.ekor = stasiun({ m: 0, ...S.ekor }).map(q => [...q.slice(0, 5), 0, 0]); stabilo(K, J.st.ekor, { ...catS({ ...S.ekor }), ...(c.ekor ? { atas: EK } : {}), elev: kendali(S.ekor.elev) }); }
  (S.sirip || []).forEach((q, i) => (q.x ? DUA : [[1, '']]).forEach(([sd, n]) => siripTegak(K, 'sirip' + (i || '') + n, q.st.map(([z, s, ch, dx = 0]) => [z, Y(s), ch, sd * ((q.x || 0) + dx), q.tebal ?? .09]), { bahan: q.warna ? CAT(q.warna, .7) : c.ekor ? EK : LG, kamu: c.ekor || q.warna ? undefined : kamu, kemudi: q.kemudi && { id: 'kemudi' + (i || '') + n, z0: q.kemudi[0], z1: q.kemudi[1], u: [Y(q.kemudi[2]), Y(q.kemudi[3] ?? q.kemudi[2])], ...(c.kemudi ? { bahan: CAT(c.kemudi, .75) } : {}) } })));
  const SY = J.st.sayap || J.st.sayapatas, utama = S.sayap || S.sayapatas;
  J.zSayap = x => { const q = lerp(SY, x); return q[3]; }; J.tepi = x => lerp(SY, x)[1];
  /* --- nasel sayap: id baling dinomori dari kiri layar (x −) ke kanan --- */
  const X = (S.nasel || []).flatMap((q, i) => [[-q.x, i], [q.x, i]]).sort((a, b) => a[0] - b[0]);
  (S.nasel || []).forEach((q, i) => {
    const nm = 'nasel' + (i || ''); const N = nasel(K, nm, [-q.x, q.x], q.st.map(([s, ...r]) => [Y(s), ...r]), { bahan: LG, bawah: { bahan: LB, k: q.k ?? .3 }, panel: (q.panel || []).map(Y) });
    if (q.mesin) mesin('mesin' + (i || ''), q.mesin, [-q.x, q.x]);
    if (q.gas) { const [a, b, n, z] = q.gas; K.ulang('gas' + (i || ''), pipa([[0, -.06, 0], [0, .15, 0]], .036), deret(Y(a), Y(b), n).flatMap(y => { const w = N.titik(y, N.sudutDi(y, z))[0]; return [q.x, -q.x].flatMap(x => [[x + w + .01, y, z], [x - w - .01, y, z]]); }), KNALPOT); }
    X.filter(e => e[1] === i).forEach(e => kip('baling' + (X.indexOf(e) + 1), q.kipas, e[0]));
  });
  /* --- roda --- */
  if (u) { const y = Y(u.s), xa = u.xa ?? u.x ?? 1, za = u.za ?? J.zSayap(xa) - .02;
    const f0 = R.hidung ? 'r' : 'f';   // beroda hidung: roda utama = roda belakang
    if (u.jenis === 'sendiri');   // digambar di ciri(); di sini hanya untuk menghitung sikap
    else if (u.jenis === 'V') kakiV(K, { x: u.x, y, R: u.R, W: u.W, w: u.w, y0: Y(u.s0), y1: Y(u.s1), zb: u.zb, bahan: u.warna ? CAT(u.warna, .7) : KAYU_T, kain: u.kain ? CAT(u.kain, .8) : undefined, jari: u.jari || 0, sayap: u.sayap });
    else DUA.forEach(([sd, n]) => { if (u.jenis === 'sepatu') rodaBersepatu(K, f0 + n, sd * u.x, y, u.R, u.W, za, { xa: sd * xa, ya: Y(u.sa ?? u.s), bahan: LG, tiang: u.tiang || [.55, .18], ekor: u.ekor || 2 });
      else kakiUtama(K, f0 + n, { x: sd * u.x, y, R: u.R, W: u.W, xa: sd * xa, ya: Y(u.sa ?? u.s + .15), za, sisi: sd * (u.sisi || 1), garpu: u.garpu, ganda: u.ganda || 0, r: u.r, pintu: u.pintu === 0 ? undefined : u.pintu || [u.R * 1.0, u.R * 1.4, za - .14], pintuBahan: LB }); });
    if (u.sumur && S.sayap) sumurRoda(K, J.st.sayap, u.sumur[0], Y(u.sumur[1]), u.R * 1.08, u.sumur[2] || 0); }
  if (R.ekor) { const e = R.ekor, y = Y(e.s); if (e.tongkat) tongkatEkor(K, y, e.za ?? B.bawah(y) + .04, e.zR ?? zE({ R: .02 }, y)); else rodaEkor(K, 0, y, B.bawah(y - (e.R || .15)) + .04, e.R || .15, e.W || .1, { zR: e.zR ?? zE(e, y) }); }
  if (R.hidung) { const e = R.hidung; kakiUtama(K, 'fc', { x: 0, y: Y(e.s), R: e.R, W: e.W, ya: Y(e.sa ?? e.s + .08), za: e.za ?? B.bawah(Y(e.s)) + .06, garpu: true, ganda: e.ganda || 0 }); K.ulang('pintu_hidung', kotak(.02, e.R * 2.4, e.R * 1.1, 0, Y(e.s) + .1, (e.za ?? B.bawah(Y(e.s))) - e.R * .5, .01), [[-e.W * 1.15, 0, 0], [e.W * 1.15, 0, 0]], LB); }
  /* --- senjata --- */
  (S.laras || []).forEach(([T, L, r, sel], i) => larasMG(K, 'senapan' + (i || ''), T.flatMap(([x, s, z]) => x ? cermin([x, Y(s), z]) : [[0, Y(s), z]]), L, r || .018, { selongsong: sel ?? .6 }));
  (S.tembak || []).forEach(q => { const y = q.s === undefined ? 0 : Y(q.s), z = q.z;
    if (q.jenis === 'cincin') senapanCincin(K, q.id, q.x || 0, y, z ?? B.atas(y) + .02, { R: q.R || .4, arah: q.arah ?? 180, dongak: q.dongak ?? 14, laras: q.laras || 1, L: q.L || .95, piringan: q.piringan, maju: q.maju ?? .2, cincin: q.cincin ?? true });
    else if (q.jenis === 'bola') (q.x ? DUA : [[1, '']]).forEach(([sd, n]) => senapanBola(K, q.id + n, sd * (q.x || 0), y, z, { arah: q.x && q.arah === undefined ? -sd * 90 : q.arah ?? 180, dongak: q.dongak ?? 10, L: q.L || .8, dalam: q.dalam ?? .22 }));
    else if (q.jenis === 'pinggang') pinggang(K, B, y, q.d ?? 12, q.uk || [.7, .42], { bingkai: B1, geser: q.geser || 0, terbuka: q.terbuka ?? false });
    else if (q.jenis === 'ujung') ujungKaca(K, B, q.id, { depan: q.depan, L: q.L || .7, warna: B1, laras: q.laras ?? 2, Lm: q.Lm || .8, bingkai: q.bingkai ?? 2 });
    else if (q.lepas) kubahSenapan(K, q.id, q.x || 0, y, z, q.R, { bahan: B1, ...q, s: undefined }); });
  (S.muatan || []).forEach(([j, x, s, z, r, L, w], i) => { const id = j + (i || ''), xs = x ? [-x, x] : [0], y = Y(s), bh = typeof w === 'string' && CAT(w, .6);
    if (j === 'bom') bomMulus(K, id, x ? xs : 0, y, z, r, L, bh ? { bahan: bh } : {}); else if (j === 'tangki') tangkiLuar(K, id, x ? xs : 0, y + L * .42, z, r, L, bh || LB);
    else if (j === 'torpedo') return torpedoUdara(K, 0, y, z, r || .225, L || 5, { kayu: w !== 0 });
    else if (j === 'roket') { const n = r || 1; K.ulang(id, `${bubutY([[0, 0], [.03, -.04], [.055, -.22], [.055, -.5], [.03, -.54], [.03, -1.45], [0, -1.45]], 0, 0, 0, 10)} | add(${kotak(.26, .2, .008, 0, 1.33, 0)}) | add(${kotak(.008, .2, .26, 0, 1.33, 0)})`, Array.from({ length: n }, (_, k) => k).flatMap(k => cermin([x + k * (L || .42), y, z + k * (w || .0)])), CAT('#4a4f45', .6)); K.ulang(id + '_tiang', kotak(.025, .1, .14), Array.from({ length: n }, (_, k) => k).flatMap(k => [.35, 1.0].flatMap(d => cermin([x + k * (L || .42), y + d, z + k * (w || 0) + .1]))), GELAP); return; }
    const zt = x ? J.zSayap(x) - .04 : B.bawah(y + L * .4); if (zt - z - r > .02) pilon(K, id + '_tiang', x ? xs : 0, y + L * .42, z + r * .8, zt + .05, Math.min(.8, L * .4), LB); });
  (S.radiator || []).forEach(([x, s, z, w, L, h], i) => radiator(K, 'radiator' + (i || ''), x ? [-x, x] : 0, Y(s), z, w, L, h, LB, { kisi: 4 }));
  (S.jendela || []).forEach(([T, d, pj, w, bulat], i) => jendela(K, 'jendela' + (i || ''), B, T.map(Y), d, pj, w, { bulat: bulat || 0, bingkai: B1 }));
  /* --- sayap ganda: tiang, kabane --- */
  if (S.rangka) rangkaGanda(K, J.st.sayap, J.st.sayapatas, S.rangka.petak, { bahan: S.rangka.warna ? CAT(S.rangka.warna, .6) : KAYU_T, ...S.rangka, warna: undefined, petak: undefined });
  (S.kabane || []).forEach(([sb, xb, sa, xa, t]) => DUA.forEach(([sd, n]) => { const p = B.titik(Y(sb), B.sudutDi(Y(sb), xb)), q = lerp(J.st.sayapatas, Math.max(xa, J.st.sayapatas[0][0])); K.add('kabane_' + n, tiangLicin([sd * (p[0] - .02), Y(sb), p[2]], [sd * xa, Y(sa), q[3]], t || .07, .028), S.rangka?.warna ? CAT(S.rangka.warna, .6) : KAYU_T); }));
  /* --- kecil-kecil --- */
  const SL = J.st.sayapatas && J.st.sayapatas.at(-1)[0] > (J.st.sayap?.at(-1)[0] ?? 0) ? J.st.sayapatas : SY;   // sayap terlebar
  if (S.lampu !== 0 && SY) { const e = SL.at(-1); lampuSayap(K, ukuran[0] / 2 - (S.lampuMasuk ?? .06), e[1] + e[2] * .3, e[3]); }
  if (S.pitot) { const [x, , z, L] = S.pitot, Q = [SL, SY].map(w => lerp(w, Math.abs(x))).sort((a, b) => z === undefined ? 0 : Math.abs(a[3] - z) - Math.abs(b[3] - z))[0]; pitot(K, x, Q[1] + .05, Q[3], L || .45); }   // pangkalnya selalu di tepi depan sayap
  if (S.antena) { const [a, za, b, zb, h] = S.antena; antenaKawat(K, [0, Y(a), za ?? B.atas(Y(a))], [0, Y(b), zb], h ?? .45); }
  ciri?.(K, J);
}); };
const pesawat = resep(ASET, DATA);

/* ================= sekutu, Belanda, dan kawan-kawan ================= */
/* Ciri: "tong terbang": badan pendek gemuk seperti tong, sayap di tengah badan, kaki roda melipat dari sisi badan, kanopi rumah kaca panjang. Andalan Hindia Belanda melawan Jepang 1941–42. P 8,03 × L 10,67 × T 3,68 */
pesawat('pemburu-tong-41', ['Pemburu gemuk seperti tong', KP, 'Brewster B-339C/D Buffalo (dipakai KNIL di Jawa 1941–1942)', 1941, [10.67, 8.03, 3.68]], {
  cat: { atas: '#57604a', bawah: '#9aa3a3', hidung: '#57604a' }, kamo: { warna: ['#6d5b43'], n: 5, r: 1.5, benih: 41 }, bidik: 1,
  badan: [[1.2, .62, .62, .66, 2.0, 2.05], [1.9, .66, .68, .76, 2.0, 2.1], [2.9, .62, .74, .8, 2.02, 2.1], [4.2, .5, .74, .68, 2.06], [5.6, .32, .56, .42, 2.14], [6.9, .14, .3, .2, 2.24], [7.7, .04, .12, .08, 2.32]],
  mesin: { s: .55, z: 2.0, R: .66, L: .85, mulut: .46, n: 9 }, kipas: { s: .32, z: 2.0, R: 1.56, spinner: [.16, .4] },
  kursi: [{ s: 3.05 }], kanopi: [{ st: [[2.1, .28, 2.72, 2.4], [2.45, .37, 3.12, 2.6], [3.0, .39, 3.22, 2.5], [3.7, .37, 3.18, 2.4], [4.7, .28, 2.98, 2.3], [5.3, .14, 2.72]], bingkai: [2.45, 3.0, 3.6, 4.2, 4.75], ruas: [[2.45], [3.6, 'kanopi']], geser: ['pz', 0, -.7] }],
  sayap: { st: [[.45, 1.75, 2.45, 1.86, .16], [5.335, 2.45, 1.25, 2.2, .09]], r: .7, ail: [3.2, 4.9, .78], flap: [.7, 3.1, .8] }, ekor: { st: [[.05, 6.4, 1.25, 2.5, .1], [2.0, 6.75, .75, 2.5, .07]], r: .45, elev: [.2, 1.8, 7.15] },
  sirip: [{ st: [[2.1, 7.35, .45], [2.35, 6.75, 1.15], [2.7, 6.1, 1.9], [3.2, 6.6, 1.35], [3.55, 6.95, .9], [3.68, 7.2, .45]], kemudi: [2.12, 3.64, 7.5, 7.45] }],
  roda: { utama: { x: 1.12, s: 2.2, R: .35, W: .18, xa: .55, sa: 2.35, za: 1.5, pintu: [.45, .55, 1.3] }, ekor: { s: 7.05, R: .13 } },
  laras: [[[[.2, 1.4, 2.56]], .35], [[[2.3, 2.0, 1.99]], .35]], garis: [[-15, 1.3, 7]], panel: [1.25, 2.6, 4.6, 5.8], pitot: [-4.4, 2.35], antena: [5.0, 2.78, 7.1, 3.6, .4],
}, (K, J) => { DUA.forEach(([s, n]) => K.add('kaki_miring_' + n, pipa([[s * .98, J.Y(2.25), .5], [s * .42, J.Y(2.9), 1.5]], .032), LOGAM)); K.add('jendela_perut', tempel(J.B, J.Y(3.4), -90, [.6, .4, .03], { tanam: .7 }), M('glass', hex('#33464f'), .12, .2)); });

/* Ciri: hidung radial besar bulat dengan leher, punggung "pisau" di belakang kokpit, kaki roda melipat ke belakang dengan gelembung di sayap. Satu skuadron membela Jawa 1942. P 8,79 × L 11,35 × T 3,7 */
pesawat('pemburu-elang-37', ['Pemburu hidung bundar 1937', KP, 'Curtiss Hawk 75A-7 / P-36 (dipakai KNIL 1942)', 1937, [11.35, 8.79, 3.7]], {
  cat: { atas: '#5b624c', bawah: '#a3a9a8' }, kamo: { warna: ['#75634a'], n: 5, r: 1.6, benih: 36 }, bidik: 1,
  badan: [[1.35, .58, .58, .6, 1.68, 2.05], [2.0, .58, .6, .66, 1.68, 2.1], [3.1, .52, .62, .68, 1.7, 2.1], [4.4, .42, .6, .58, 1.74], [6, .27, .44, .36, 1.82], [7.5, .11, .24, .16, 1.92], [8.6, .03, .08, .06, 1.98]],
  mesin: { s: .6, z: 1.68, R: .62, L: .95, mulut: .42, n: 9, baris: 2 }, kipas: { s: .36, z: 1.68, R: 1.52, spinner: [.16, .42] },
  kursi: [{ s: 3.45 }], kanopi: [{ st: [[2.5, .22, 2.32, 2.4], [2.85, .33, 2.72, 2.5], [3.45, .35, 2.84, 2.4], [4.1, .32, 2.76, 2.3], [4.55, .22, 2.5]], bingkai: [2.85, 3.3, 3.75], ruas: [[2.85], [4.1, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.42, 2.1, 2.55, 1.28, .15], [5.675, 2.75, 1.25, 1.72, .09]], r: .8, ail: [3.3, 5.2, .78], flap: [.7, 3.2, .8] }, ekor: { st: [[.05, 7.05, 1.3, 2.1, .1], [1.95, 7.4, .8, 2.1, .07]], r: .5, elev: [.2, 1.8, 7.75] },
  sirip: [{ st: [[1.8, 8.2, .5], [2.0, 7.55, 1.2], [2.3, 6.9, 1.85], [2.75, 7.35, 1.3], [3.15, 7.7, .85], [3.3, 7.95, .4]], kemudi: [1.82, 3.26, 8.2, 8.15] }],
  roda: { utama: { x: 1.24, s: 2.4, R: .38, W: .2, sa: 2.65, sumur: [1.24, 3.7] }, ekor: { s: 7.7, R: .15 } },
  laras: [[[[.2, 1.5, 2.22]], .35], [[[2.5, 2.3, 1.45]], .35]], panel: [1.5, 2.45, 4.7, 5.9, 7], garis: [[-18, 1.6, 7.4]], pitot: [-4.7, 2.7], antena: [4.8, 2.36, 8.0, 3.2, .4],
}, (K, J) => K.ulang('gelembung_kaki', badan([[J.Y(2.3), .1, .12, .1, 1.35], [J.Y(2.9), .19, .2, .16, 1.36], [J.Y(4.4), .16, .12, .16, 1.38], [J.Y(4.9), .03, .03, .04, 1.4]], { n: 2, seg: 14 }), [[-1.24, 0, 0], [1.24, 0, 0]], J.P));

/* Ciri: MESIN DI BELAKANG PILOT, poros lewat bawah kursi, meriam 37 mm menembus spinner, PINTU MOBIL di sisi kokpit, roda hidung. P 9,2 × L 10,36 × T 3,78 */
pesawat('pemburu-mesin-tengah-42', ['Pemburu bermesin tengah', KP, 'Bell P-39Q Airacobra', 1942, [10.36, 9.2, 3.78]], {
  cat: { atas: '#5c5f42', bawah: '#969c9d', spinner: '#5c5f42' }, bidik: 1,
  badan: [[.72, .27, .28, .3, 1.82], [1.4, .36, .4, .42, 1.82], [2.6, .42, .5, .52, 1.84, 2.1], [3.8, .43, .55, .54, 1.86, 2.1], [5, .38, .56, .5, 1.9], [6.4, .25, .4, .34, 1.96], [7.8, .12, .22, .16, 2.04], [9.0, .03, .07, .06, 2.1]],
  kipas: { z: 1.82, R: 1.6, spinner: [.275, .95] }, gas: [4.35, 5.3, 6, 2.2],
  kursi: [{ s: 3.35, belakang: .4 }], kanopi: [{ st: [[2.3, .2, 2.34, 2.2], [2.7, .33, 2.8, 2.5], [3.35, .36, 2.97, 2.5], [4.0, .34, 2.9, 2.4], [4.9, .16, 2.52]], bingkai: [2.7, 3.75], rel: [[52, 2.3, 2.7]] }],
  sayap: { st: [[.4, 3.0, 2.5, 1.5, .15], [5.18, 3.6, 1.2, 1.88, .09]], r: .6, ail: [3.0, 4.8, .8], flap: [.6, 2.9, .8] }, ekor: { st: [[.05, 7.75, 1.2, 2.16, .1], [1.98, 8.05, .7, 2.16, .07]], r: .4, elev: [.2, 1.8, 8.4] },
  sirip: [{ st: [[1.9, 8.55, .55], [2.2, 7.9, 1.25], [2.55, 7.4, 1.65], [3.1, 7.85, 1.15], [3.55, 8.2, .7], [3.68, 8.4, .4]], kemudi: [1.92, 3.64, 8.55, 8.5] }],
  roda: { utama: { x: 1.72, s: 4.3, R: .33, W: .19, sa: 4.35, sumur: [.7, 4.3, .35] }, hidung: { s: 1.55, R: .24, W: .16, sa: 1.75 } },
  laras: [[[[.16, 1.35, 2.2]], .4], [[[2.1, 3.1, 1.55]], .35, .02]], radiator: [[0, 4.4, 1.36, .5, 1.1, .16]], panel: [.8, 1.7, 5.4, 6.6, 7.6], garis: [[8, 1.3, 7.5]], pitot: [-4.6, 3.5], antena: [5.1, 2.48, 8.4, 3.5, .4],
}, (K, J) => { K.add('meriam_37', silinder(.045, .3, 0, J.Y(.03), 1.82, 'y', 14), HITAM); DUA.forEach(([s, n]) => { K.add('pintu_garis_' + n, pipa([[2.75, 60], [2.8, 10], [2.95, -22], [3.75, -22], [3.95, 10], [3.95, 62]].map(([q, d]) => J.titik(q, s > 0 ? d : 180 - d)), .008), CAT('#33362c', .7)); K.add('gagang_pintu_' + n, tempel(J.B, J.Y(3.75), s > 0 ? 18 : 162, [.14, .03, .03], { tanam: .2 }), KROM); }); K.add('corong_karburator', badan([[J.Y(4.55), .1, .1, .06, 2.52], [J.Y(5.0), .12, .1, .1, 2.48], [J.Y(5.7), .03, .03, .05, 2.36]], { seg: 14 }), J.A); K.add('corong_lubang', silinder(.075, .02, 0, J.Y(4.545), 2.54, 'y', 12), HITAM); });

/* Ciri: jet-nya zaman baling-baling: mungil, bersayap rendah berkawat, dua sepatu roda BESAR, kokpit terbuka dengan sandaran tinggi, biru-kuning. P 7,19 × L 8,52 × T 3,07 */
pesawat('pemburu-kawat-34', ['Pemburu sayap rendah berkawat', KP, 'Boeing P-26A Peashooter (dipakai Filipina 1941)', 1934, [8.52, 7.19, 3.07]], {
  cat: { atas: '#3f5f7d', bawah: '#c79f3c', sayap: '#c79f3c', ekor: '#c79f3c', bingkai: '#3f5f7d' }, satuWarna: 1, o: 2.0,
  badan: [[1.0, .5, .5, .52, 1.62], [1.8, .48, .5, .54, 1.62, 2.1], [2.8, .42, .52, .5, 1.64, 2.1], [3.8, .33, .44, .4, 1.68], [5.2, .19, .28, .24, 1.76], [6.6, .06, .12, .1, 1.86], [7.05, .02, .05, .05, 1.9]],
  mesin: { s: .55, z: 1.62, R: .6, L: .45, mulut: .52, n: 9, sirip: 0, ekor: .57 }, kipas: { s: .32, z: 1.62, R: 1.42, n: 2, spinner: [.1, .22], catSpinner: '#9aa0a2' },
  kursi: [{ s: 3.05, angin: true, depan: .7 }], sandaran: [[3.45, 2.0, .42]],
  sayap: { elips: [.35, 4.26, 1.95, 2.35], z: 1.2, dih: .07, pangkat: .3, ail: [2.4, 4.0, .76] }, ekor: { elips: [.05, 1.5, 1.05, 5.95], z: 1.98, dih: 0, t0: .09, elev: [.15, 1.4, 6.35] },
  sirip: [{ st: [[1.75, 6.55, .6], [2.0, 6.0, 1.05], [2.4, 6.1, 1.0], [2.75, 6.35, .72], [2.85, 6.5, .45]], kemudi: [1.77, 2.82, 6.55, 6.5] }],
  roda: { utama: { jenis: 'sepatu', x: .98, s: 1.65, R: .36, W: .18, za: 1.24, sa: 1.95, tiang: [.95, .2], ekor: 2.4 }, ekor: { s: 6.2, R: .11 } }, laras: [[[[.17, 1.15, 1.98]], .3]], panel: [1.2, 2.2], lampu: 0,
}, (K, J) => { DUA.forEach(([s, n]) => K.add('kawat_' + n, kawat([[s * .42, J.Y(1.7), 1.92], [s * 2.7, J.Y(2.1), 1.42]], [[s * .4, J.Y(2.8), 1.98], [s * 2.7, J.Y(2.9), 1.42]], [[s * 1.0, J.Y(1.6), .55], [s * 2.7, J.Y(2.1), 1.36]], [[s * 1.0, J.Y(1.9), .55], [s * 2.7, J.Y(2.9), 1.36]]), BESI)); K.add('kawat_kaki', kawat([[-.9, J.Y(1.6), .55], [.9, J.Y(1.6), .55]]), BESI); K.ulang('gas', pipa([[0, 0, 0], [0, .12, 0]], .035), lingkar(9, .5, (c, s) => [c, J.Y(1.02), 1.62 + s]), KNALPOT); });

/* Ciri: paling kecil dan paling galak dari keluarga kucing kapal induk: badan pendek, mesin raksasa, kanopi gelembung, baling empat bilah nyaris menyentuh tanah. P 8,61 × L 10,92 × T 4,2. Dipakai Prancis dan Thailand sesudah perang */
pesawat('pemburu-beruang-induk-45', ['Pemburu kapal induk ringkas', KP, 'Grumman F8F-1 Bearcat', 1945, [10.92, 8.61, 4.21]], {
  cat: { atas: '#2f3d52', bawah: '#2f3d52' }, satuWarna: 1, bidik: 1,
  badan: [[1.5, .66, .66, .72, 2.2, 2.05], [2.2, .64, .68, .8, 2.2, 2.1], [3.3, .56, .66, .8, 2.2, 2.1], [4.6, .42, .56, .62, 2.24], [6, .26, .4, .36, 2.3], [7.4, .11, .22, .16, 2.38], [8.4, .03, .08, .06, 2.44]],
  mesin: { s: .75, z: 2.2, R: .7, L: .95, mulut: .5, n: 9, baris: 2 }, kipas: { s: .5, z: 2.2, R: 1.91, n: 4, lebar: .32, spinner: [.19, .5] },
  kursi: [{ s: 3.55 }], kanopi: [{ st: [[2.6, .24, 2.88, 2.3], [2.95, .34, 3.3, 2.3], [3.5, .37, 3.47, 2.2], [4.2, .33, 3.38, 2.1], [5.0, .14, 2.9]], bingkai: [2.95], rel: [[52, 2.6, 2.95]], ruas: [[2.98], [5.0, 'kanopi']], geser: ['pz', 0, -.7] }],
  sayap: { st: [[.45, 2.3, 2.75, 1.72, .16], [5.46, 2.95, 1.25, 2.12, .1]], r: .25, g: .3, ail: [3.2, 5.1, .78], flap: [.7, 3.1, .78] }, ekor: { st: [[.05, 6.75, 1.35, 2.62, .1], [2.4, 7.15, .7, 2.62, .07]], r: .3, elev: [.2, 2.2, 7.45, 7.5] },
  sirip: [{ st: [[2.2, 8.0, .55], [2.45, 7.35, 1.2], [2.75, 5.9, 2.5], [3.1, 6.6, 1.75], [3.7, 7.05, 1.2], [4.05, 7.4, .75], [4.18, 7.6, .4]], kemudi: [2.22, 4.14, 7.95, 7.8] }],
  roda: { utama: { x: 1.5, s: 2.35, R: .42, W: .2, xa: 1.75, sa: 2.75, sumur: [.7, 2.9, .4] }, ekor: { s: 7.3, R: .15 } }, laras: [[[[2.0, 2.55, 1.86], [2.35, 2.6, 1.89]], .4, .022]],
  muatan: [['tangki', 0, 1.7, 1.12, .28, 2.3], ['roket', 3.0, 2.6, 1.72, 2, .5, .04]], panel: [1.7, 2.6, 5.0, 6.2], garis: [[10, 1.6, 7]], pitot: [-4.9, 2.9], antena: [5.3, 2.75, 7.7, 4.1, .35],
}, (K, J) => K.add('kait', pipa([[0, J.Y(7.3), 2.16], [0, J.Y(8.5), 2.3], [0, J.Y(8.6), 2.22]], .022), GELAP));

/* Ciri: DAGU BESAR menganga: radiator raksasa di bawah hidung, sayap tebal, empat meriam panjang, delapan roket, garis hitam-putih tidak dipasang. Pemburu lokomotif. P 9,73 × L 12,67 × T 4,67 */
pesawat('pemburu-serang-topan-43', ['Pemburu serang berdagu menganga', KP, 'Hawker Typhoon Mk IB', 1943, [12.67, 9.73, 4.67]], {
  cat: { atas: '#5e6b55', bawah: '#a2adb0', spinner: '#a2adb0' }, kamo: { warna: ['#6f757a'], n: 6, r: 1.6, benih: 43 }, k: .15, bidik: 1,
  badan: [[.72, .33, .33, .62, 2.12, 2, 2.3], [1.0, .38, .37, .82, 2.12, 2, 2.4], [1.9, .44, .45, .84, 2.14, 2.2, 2.4], [2.7, .46, .52, .66, 2.14, 2.2], [3.8, .45, .58, .6, 2.14, 2.1], [5, .38, .5, .5, 2.16], [6.6, .24, .36, .32, 2.22], [8.2, .1, .22, .16, 2.3], [9.4, .03, .1, .08, 2.36]],
  kipas: { z: 2.12, R: 2.1, n: 4, lebar: .3, spinner: [.34, .96] }, gas: [1.25, 2.25, 6, 2.36, .045],
  kursi: [{ s: 3.75 }], kanopi: [{ st: [[2.8, .24, 2.72, 2.3], [3.2, .34, 3.2, 2.3], [3.75, .37, 3.38, 2.2], [4.5, .34, 3.3, 2.1], [5.7, .1, 2.68]], bingkai: [3.2], rel: [[52, 2.8, 3.2]], ruas: [[3.22], [5.7, 'kanopi']], geser: ['pz', 0, -.8] }],
  sayap: { st: [[.4, 2.55, 2.95, 1.7, .19], [2.2, 2.62, 2.75, 1.68, .19], [6.335, 3.35, 1.35, 2.05, .11]], r: .7, ail: [3.8, 5.8, .8], flap: [.6, 3.7, .82] }, ekor: { st: [[.05, 7.9, 1.4, 2.5, .11], [1.95, 8.2, .9, 2.5, .08]], r: .45, elev: [.2, 1.8, 8.75] },
  sirip: [{ st: [[2.1, 9.0, .6], [2.4, 8.4, 1.25], [2.75, 7.5, 2.1], [3.3, 8.05, 1.5], [3.85, 8.5, 1.0], [4.05, 8.75, .5]], kemudi: [2.12, 3.98, 9.0, 8.95] }],
  roda: { utama: { x: 2.05, s: 2.55, R: .43, W: .24, xa: 2.2, sa: 3.1, sumur: [1.0, 3.2, .6] }, ekor: { s: 8.0, R: .17 } }, laras: [[[[2.55, 2.7, 1.72], [2.85, 2.78, 1.75]], 1.05, .03, .55]],
  muatan: [['roket', 3.5, 2.6, 1.62, 4, .4, .035]], panel: [1.95, 2.75, 5.1, 6.4, 7.7], garis: [[20, 1, 2.6], [-8, 2.8, 8]], pitot: [-5.4, 3.2], antena: [5.9, 2.62, 8.7, 4.0, .3],
}, (K, J) => { K.add('mulut_radiator', silinder(.31, .03, 0, J.Y(.715), 1.78, 'y', 26) + ' | scale(1,1,1)', HITAM); K.add('mulut_inti', silinder(.11, .05, 0, J.Y(.7), 1.74, 'y', 16), LOGAM); });

/* Ciri: KUBAH EMPAT SENAPAN di belakang pilot dan tidak ada satu pun senapan ke depan; badannya mirip Hurricane. P 10,77 × L 11,99 × T 3,46 */
pesawat('pemburu-kubah-40', ['Pemburu berkubah senapan', KP, 'Boulton Paul Defiant Mk I', 1940, [11.99, 10.77, 3.46]], {
  cat: { atas: '#4a5539', bawah: '#a3a890', spinner: '#33362f' }, kamo: { warna: ['#6e5d40'], n: 6, r: 1.6, benih: 40 }, k: .4,
  badan: [[.68, .32, .32, .34, 1.9], [1.5, .4, .4, .5, 1.9, 2.2], [2.7, .46, .5, .6, 1.9, 2.3], [3.9, .48, .62, .64, 1.9, 2.2], [5.4, .46, .62, .6, 1.92, 2.2], [6.6, .34, .5, .44, 1.94], [8.4, .18, .34, .24, 2.0], [10.4, .04, .12, .08, 2.1]],
  kipas: { z: 1.9, R: 1.75, spinner: [.325, .9] }, gas: [1.15, 2.2, 6, 2.1],
  kursi: [{ s: 3.75 }], kanopi: [{ st: [[2.85, .22, 2.5, 2.3], [3.25, .34, 2.92, 2.5], [3.8, .36, 3.05, 2.4], [4.35, .33, 2.98, 2.3], [4.6, .3, 2.84]], bingkai: [3.25, 3.75], ruas: [[3.25], [4.35, 'kanopi']], geser: ['pz', 0, -.5] }],
  tembak: [{ jenis: 'kubah', id: 'kubah', s: 5.2, R: .56, laras: 4, arah: 180, tinggi: .7, L: 1.05, benam: .12, sumur: .5 }],
  sayap: { st: [[.42, 2.75, 2.75, 1.36, .17], [2.0, 2.78, 2.6, 1.4, .16], [5.995, 3.55, 1.2, 1.78, .09]], r: .6, ail: [3.6, 5.5, .8], flap: [.6, 3.5, .82] }, ekor: { st: [[.05, 8.85, 1.4, 2.24, .1], [2.0, 9.2, .8, 2.24, .07]], r: .4, elev: [.2, 1.8, 9.7] },
  sirip: [{ st: [[1.95, 10.05, .55], [2.2, 9.5, 1.2], [2.5, 8.7, 2.0], [2.95, 9.2, 1.45], [3.45, 9.65, .95], [3.62, 9.9, .5]], kemudi: [1.97, 3.56, 10.0, 9.95] }],
  roda: { utama: { x: 1.72, s: 2.7, R: .4, W: .2, sa: 3.1, sumur: [.85, 3.25, .4] }, ekor: { s: 9.0, R: .16 } }, radiator: [[0, 4.3, 1.3, .66, 1.2, .34]], panel: [1.55, 2.75, 6.7, 8, 9.2], garis: [[-10, 1.5, 9]], pitot: [-5.0, 3.3],
}, (K, J) => K.add('punggung', badan([[J.Y(5.85), .3, .34, .1, 2.4], [J.Y(7.2), .2, .2, .1, 2.38], [J.Y(8.6), .04, .05, .05, 2.3]], { seg: 18 }), J.A));

/* Ciri: "hidung panjang" Jerman: mesin sebaris berkerah bundar membuat hidung lurus panjang, ekor disambung lebih panjang, baling kayu lebar tiga bilah. P 10,19 × L 10,5 × T 3,36 */
pesawat('pemburu-hidung-panjang-44', ['Pemburu hidung panjang', KP, 'Focke-Wulf Fw 190D-9', 1944, [10.5, 10.19, 3.36]], {
  cat: { atas: '#5a6158', bawah: '#a2b0b4', hidung: '#4c5446', spinner: '#2f3a2d' }, kamo: { warna: ['#4c5446'], n: 6, r: 1.4, benih: 190 }, k: .25, bidik: 1,
  badan: [[.82, .5, .5, .5, 1.78], [1.3, .52, .52, .54, 1.78], [2.6, .5, .54, .6, 1.8, 2.2], [3.7, .46, .58, .62, 1.82, 2.2], [5, .38, .5, .52, 1.86], [6.8, .24, .34, .32, 1.94], [8.6, .12, .24, .18, 2.02], [9.9, .03, .1, .08, 2.08]],
  kipas: { s: .55, z: 1.78, R: 1.75, lebar: .38, spinner: [.33, .72] }, gas: [1.5, 2.6, 6, 1.98, .034],
  kursi: [{ s: 4.05 }], kanopi: [{ st: [[3.1, .22, 2.4, 2.4], [3.45, .33, 2.84, 2.4], [4.0, .355, 2.98, 2.2], [4.7, .31, 2.9, 2.1], [5.7, .12, 2.42]], bingkai: [3.45], rel: [[52, 3.1, 3.45]], ruas: [[3.48], [5.7, 'kanopi']], geser: ['pz', 0, -.7] }],
  sayap: { st: [[.4, 3.0, 2.45, 1.42, .15], [5.25, 3.45, 1.1, 1.92, .09]], r: .3, g: .35, ail: [2.9, 4.9, .8], flap: [.6, 2.8, .8] }, ekor: { st: [[.05, 8.0, 1.2, 2.24, .1], [1.8, 8.25, .8, 2.24, .07]], r: .2, elev: [.2, 1.7, 8.8] },
  sirip: [{ st: [[1.95, 9.55, .5], [2.2, 8.75, 1.35], [2.5, 7.9, 2.1], [3.0, 8.3, 1.6], [3.5, 8.65, 1.15], [3.65, 8.8, .85]], kemudi: [1.97, 3.62, 9.4, 9.4] }],
  roda: { utama: { x: 1.72, s: 2.55, R: .36, W: .2, xa: 1.95, sa: 3.2, sumur: [.7, 3.3, .4] }, ekor: { s: 8.3, R: .18 } }, laras: [[[[.18, 2.0, 2.34]], .35], [[[.95, 3.05, 1.5]], .75, .024]],
  muatan: [['tangki', 0, 3.1, .92, .26, 2.3]], panel: [1.35, 2.75, 5.3, 6.9, 7.4], garis: [[12, 1.4, 7]], pitot: [-4.6, 3.3], antena: [5.3, 2.5, 8.8, 3.58, 0],
}, (K, J) => { K.add('kerah', bubutY([[.36, 0], [.44, .02], [.5, -.04], [.5, -.14], [.4, -.14], [.36, 0]], 0, J.Y(.72), 1.78, 28), J.HD); K.add('kerah_dalam', silinder(.46, .02, 0, J.Y(.83), 1.78, 'y', 26), HITAM); K.ulang('kisi', kotak(.02, .02, .12), lingkar(18, .41, (c, s) => [c, J.Y(.81), 1.78 + s]), LOGAM, lingkar(18, 1, (c, s, t) => [0, 90 - t * 57.3, 0])); });

/* Ciri: pemburu Jepang terbaik akhir perang: mesin radial berkerah rapat, kanopi kecil, sayap lurus meruncing, dua tangki di sayap. P 9,92 × L 11,24 × T 3,39 */
pesawat('pemburu-badai-44', ['Pemburu badai 1944', KP, 'Nakajima Ki-84 Hayate', 1944, [11.24, 9.92, 3.39]], {
  cat: { atas: '#4a5340', bawah: '#a9ada6', hidung: '#4a5340' }, bidik: 1,
  badan: [[1.45, .58, .58, .62, 1.76, 2.05], [2.2, .57, .58, .66, 1.76, 2.1], [3.4, .5, .6, .64, 1.78, 2.1], [4.8, .39, .54, .54, 1.82], [6.6, .24, .38, .32, 1.9], [8.4, .1, .22, .16, 2.0], [9.7, .03, .08, .06, 2.06]],
  mesin: { s: .75, z: 1.76, R: .61, L: .95, mulut: .42, n: 9, baris: 2 }, kipas: { s: .5, z: 1.76, R: 1.52, n: 4, lebar: .26, spinner: [.24, .62] },
  kursi: [{ s: 3.95 }], kanopi: [{ st: [[3.0, .22, 2.36, 2.3], [3.35, .33, 2.76, 2.4], [3.95, .35, 2.92, 2.3], [4.6, .31, 2.82, 2.2], [5.4, .14, 2.44]], bingkai: [3.35, 4.0, 4.55], ruas: [[3.35], [4.6, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.42, 2.45, 2.65, 1.4, .16], [5.62, 3.25, 1.1, 1.92, .09]], r: .6, ail: [3.3, 5.2, .78], flap: [.7, 3.1, .74] }, ekor: { st: [[.05, 7.7, 1.25, 2.2, .1], [2.1, 8.1, .7, 2.2, .07]], r: .45, elev: [.2, 1.9, 8.4] },
  sirip: [{ st: [[1.9, 9.2, .5], [2.15, 8.65, 1.15], [2.45, 7.9, 1.85], [2.95, 8.4, 1.3], [3.45, 8.8, .8], [3.62, 9.05, .4]], kemudi: [1.92, 3.58, 9.15, 9.1] }],
  roda: { utama: { x: 1.72, s: 2.5, R: .35, W: .18, sa: 2.8, sumur: [.8, 2.95, .4] }, ekor: { s: 8.3, R: .13 } }, laras: [[[[.2, 1.7, 2.3]], .35], [[[2.35, 2.7, 1.58]], .5, .024]],
  muatan: [['tangki', 2.9, 2.5, 1.2, .23, 2.1]], panel: [1.7, 2.6, 5.2, 6.8, 8], garis: [[14, 1.6, 8]], pitot: [-4.6, 3.05], antena: [4.95, 2.48, 9.0, 3.5, .4],
}, (K, J) => { K.add('pendingin', badan([[J.Y(1.35), .16, .06, .16, 1.2, 3], [J.Y(2.0), .17, .06, .18, 1.16, 3], [J.Y(2.7), .06, .04, .04, 1.14, 3]], { seg: 16 }), J.A); K.add('pendingin_mulut', kotak(.26, .02, .15, 0, J.Y(1.345), 1.12, .02), HITAM); });

/* Ciri: pemburu kapal induk pertama yang bersayap tunggal: kokpit TERBUKA, roda tetap bersepatu, sayap lonjong, badan bulat mungil. P 7,57 × L 11 × T 3,2 */
pesawat('pemburu-kapal-induk-36', ['Pemburu kapal induk kokpit terbuka', KP, 'Mitsubishi A5M4 ("Claude")', 1936, [11.0, 7.57, 3.2]], {
  cat: { atas: '#b3b8ba', bawah: '#b3b8ba', ekor: '#a13c30', hidung: '#2b2d30', perak: 1, bingkai: '#3a3b3a' }, satuWarna: 1, bidik: 1,
  badan: [[1.15, .54, .54, .56, 1.72], [1.8, .52, .55, .6, 1.72], [2.9, .44, .56, .54, 1.74], [4.2, .34, .48, .42, 1.8], [5.6, .2, .32, .26, 1.88], [6.9, .07, .14, .1, 1.98], [7.4, .02, .05, .05, 2.02]],
  mesin: { s: .55, z: 1.72, R: .58, L: .7, mulut: .44, n: 9, sirip: 10 }, kipas: { s: .32, z: 1.72, R: 1.38, spinner: [.12, .3], catSpinner: '#9aa0a2' },
  kursi: [{ s: 3.0, angin: [2.4, .5, .26], depan: .7 }], sandaran: [[3.38, 2.4, .36]],
  sayap: { elips: [.36, 5.5, 2.1, 2.5], z: 1.32, dih: .085, pangkat: .42, ail: [3.1, 5.1, .76], flap: [.6, 3.0, .8] }, ekor: { elips: [.05, 1.95, 1.2, 6.1], z: 2.1, dih: 0, t0: .09, elev: [.15, 1.8, 6.6] },
  sirip: [{ st: [[1.85, 7.0, .5], [2.1, 6.3, 1.2], [2.4, 5.7, 1.7], [2.85, 6.2, 1.2], [3.2, 6.6, .75], [3.32, 6.8, .4]], kemudi: [1.87, 3.28, 6.9, 6.85] }],
  roda: { utama: { jenis: 'sepatu', x: 1.3, s: 1.6, R: .33, W: .16, za: 1.42, sa: 1.95, tiang: [.7, .18], ekor: 2.1 }, ekor: { s: 6.4, R: .11, W: .08 } }, laras: [[[[.17, 1.25, 2.2]], .35]], muatan: [['tangki', 0, 1.9, .86, .22, 2.0]], panel: [1.3, 2.2, 4.4, 5.5], pitot: [4.6, 2.35], antena: [3.6, 2.6, 6.6, 3.2, .35],
});

/* Ciri: "halilintar" gendut: badan cerutu bulat paling gemuk di tengah, hidung meruncing dengan kipas pendingin, sayap kecil, kanopi menonjol. Pencegat B-29. P 9,7 × L 10,8 × T 3,81 */
pesawat('pemburu-halilintar-44', ['Pemburu pencegat badan cerutu', KP, 'Mitsubishi J2M3 Raiden', 1944, [10.8, 9.7, 3.81]], {
  cat: { atas: '#43523c', bawah: '#a9ada6', hidung: '#43523c', spinner: '#6a5648' }, bidik: 1,
  badan: [[1.1, .5, .5, .52, 1.95], [1.7, .62, .63, .66, 1.95], [2.6, .72, .74, .78, 1.96, 2.1], [3.7, .7, .78, .78, 1.98, 2.1], [5, .56, .68, .64, 2.02], [6.6, .34, .48, .4, 2.08], [8.4, .13, .25, .18, 2.16], [9.5, .03, .08, .06, 2.22]],
  mesin: { s: .72, z: 1.95, R: .52, L: .5, mulut: .4, n: 9, sirip: 0 }, kipas: { s: .5, z: 1.95, R: 1.65, n: 4, lebar: .3, spinner: [.27, .66] },
  kursi: [{ s: 3.95 }], kanopi: [{ st: [[2.95, .28, 2.74, 2.4], [3.3, .38, 3.1, 2.5], [3.9, .4, 3.22, 2.4], [4.6, .36, 3.12, 2.2], [5.4, .16, 2.72]], bingkai: [3.3, 3.95, 4.55], ruas: [[3.3], [4.6, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.55, 2.75, 2.7, 1.5, .16], [5.4, 3.45, 1.15, 2.0, .1]], r: .6, ail: [3.2, 5.0, .78], flap: [.8, 3.1, .74] }, ekor: { st: [[.05, 7.75, 1.3, 2.34, .1], [2.2, 8.15, .7, 2.34, .07]], r: .45, elev: [.2, 2.0, 8.5] },
  sirip: [{ st: [[2.05, 9.1, .5], [2.35, 8.5, 1.2], [2.65, 7.6, 2.0], [3.15, 8.1, 1.45], [3.7, 8.55, .95], [3.92, 8.8, .5]], kemudi: [2.07, 3.86, 9.0, 8.95] }],
  roda: { utama: { x: 1.85, s: 2.75, R: .38, W: .2, sa: 3.1, sumur: [.85, 3.25, .5] }, ekor: { s: 8.2, R: .14 } }, laras: [[[[2.4, 3.0, 1.68], [2.75, 3.05, 1.72]], .55, .024]], muatan: [['tangki', 0, 3.1, .92, .24, 2.1]], panel: [1.25, 2.4, 5.4, 6.8, 7.8], garis: [[5, 1.4, 8]], pitot: [-4.5, 3.4], antena: [5.6, 2.68, 8.9, 3.9, .35],
}, (K, J) => { K.add('corong_dagu', badan([[J.Y(1.05), .17, .06, .15, 1.5, 3], [J.Y(1.7), .18, .06, .16, 1.36, 3], [J.Y(2.4), .05, .03, .04, 1.24, 3]], { seg: 16 }), J.A); K.add('corong_dagu_mulut', kotak(.27, .02, .13, 0, J.Y(1.045), 1.44, .02), HITAM); K.ulang('gas', pipa([[0, 0, 0], [0, .14, 0]], .035), cermin(...[-35, -22, 24, 37].map(d => { const p = J.titik(1.55, d); return [p[0], p[1], p[2]]; })), KNALPOT); });

/* Ciri: sayap lebar berujung bulat, hidung radial, empat meriam panjang, kanopi gelembung berpetak; "ungu nila" laut yang jadi pemburu darat. P 9,38 × L 11,99 × T 3,96 */
pesawat('pemburu-nila-45', ['Pemburu sayap rendah 1945', KP, 'Kawanishi N1K2-J Shiden Kai', 1945, [11.99, 9.38, 3.96]], {
  cat: { atas: '#3f4d3a', bawah: '#a9ada6', spinner: '#6a5648' }, bidik: 1,
  badan: [[1.4, .62, .62, .66, 1.9, 2.05], [2.1, .61, .62, .72, 1.9, 2.1], [3.2, .53, .64, .72, 1.92, 2.1], [4.6, .4, .56, .58, 1.96], [6.2, .26, .4, .36, 2.02], [7.9, .11, .24, .18, 2.1], [9.2, .03, .08, .06, 2.16]],
  mesin: { s: .7, z: 1.9, R: .65, L: .95, mulut: .45, n: 9, baris: 2 }, kipas: { s: .46, z: 1.9, R: 1.65, n: 4, lebar: .28, spinner: [.25, .6] },
  kursi: [{ s: 3.7 }], kanopi: [{ st: [[2.7, .24, 2.5, 2.3], [3.05, .35, 2.94, 2.4], [3.7, .37, 3.1, 2.3], [4.5, .32, 2.96, 2.2], [5.3, .14, 2.56]], bingkai: [3.05, 3.55, 4.05, 4.5], ruas: [[3.05], [4.5, 'kanopi']], geser: ['pz', 0, -.65] }],
  sayap: { st: [[.45, 2.2, 2.85, 1.5, .16], [5.995, 3.05, 1.25, 1.98, .09]], r: .85, ail: [3.5, 5.4, .78], flap: [.7, 3.4, .74] }, ekor: { st: [[.05, 7.2, 1.4, 2.3, .1], [2.3, 7.65, .75, 2.3, .07]], r: .5, elev: [.2, 2.1, 8.0] },
  sirip: [{ st: [[1.95, 8.75, .5], [2.2, 8.1, 1.25], [2.5, 7.2, 2.1], [3.05, 7.75, 1.5], [3.65, 8.2, 1.0], [3.9, 8.5, .5]], kemudi: [1.97, 3.84, 8.7, 8.65] }],
  roda: { utama: { x: 1.95, s: 2.3, R: .37, W: .2, sa: 2.65, sumur: [.9, 2.8, .5] }, ekor: { s: 7.8, R: .14 } }, laras: [[[[2.35, 2.5, 1.7], [2.75, 2.58, 1.74]], .65, .026]], panel: [1.6, 2.5, 5.0, 6.3, 7.4], garis: [[12, 1.6, 7.6]], pitot: [-5.0, 2.85], antena: [5.0, 2.55, 8.5, 3.85, .4],
}, (K, J) => { K.add('corong_minyak', badan([[J.Y(1.0), .14, .06, .14, 1.28, 3], [J.Y(1.6), .15, .06, .14, 1.24, 3], [J.Y(2.2), .04, .03, .03, 1.2, 3]], { seg: 14 }), J.A); K.add('corong_minyak_mulut', kotak(.22, .02, .12, 0, J.Y(.995), 1.22, .02), HITAM); });

/* Ciri: pesawat MUNDUR: baling-baling ENAM BILAH di belakang, sayap menyapu di buntut dengan dua sirip, sayap kecil di hidung, roda hidung. Purwarupa Agustus 1945. P 9,66 × L 11,11 × T 3,92 */
pesawat('pemburu-mundur-45', ['Pemburu baling-baling belakang', KP, 'Kyushu J7W1 Shinden', 1945, [11.11, 9.66, 3.92]], {
  cat: { atas: '#46523d', bawah: '#a9ada6', spinner: '#6a5648' }, o: 5.6, bidik: 1,
  badan: [[0, .06, .06, .06, 2.0], [.25, .2, .2, .2, 2.0], [1.2, .34, .36, .34, 2.02], [2.6, .42, .5, .46, 2.06], [4, .48, .6, .58, 2.1, 2.1], [5.8, .58, .64, .64, 2.12], [7.4, .56, .58, .6, 2.12], [8.7, .36, .37, .38, 2.12], [8.85, .33, .34, .34, 2.12]],
  kursi: [{ s: 3.8 }], kanopi: [{ st: [[2.75, .24, 2.6, 2.4], [3.15, .34, 3.04, 2.4], [3.75, .37, 3.2, 2.3], [4.4, .33, 3.1, 2.2], [5.2, .16, 2.78]], bingkai: [3.15, 3.75, 4.35], ruas: [[3.15], [4.4, 'kanopi']], geser: ['pz', 0, -.6] }],
  sayap: { st: [[.5, 5.45, 2.9, 1.82, .13], [5.555, 7.6, 1.15, 1.98, .08]], r: .35, ail: [2.75, 5.1, .78], flap: [.8, 2.3, .8] },
  sirip: [{ x: 2.55, st: [[1.62, 7.55, 1.0], [1.95, 7.35, 1.6], [2.6, 7.75, 1.25], [3.05, 8.05, .85], [3.15, 8.2, .5]], kemudi: [1.98, 3.1, 8.55, 8.5] }],
  roda: { utama: { x: 2.05, s: 6.35, R: .37, W: .2, sa: 6.4 }, hidung: { s: 1.35, R: .28, W: .16 } }, laras: [[[[.13, .55, 2.12], [.13, .75, 1.92]], .55, .024]], panel: [1.0, 2.2, 5.4, 6.8, 8], garis: [[0, 1, 8.4]], pitot: [-4.3, 6.9, 1.96], lampuMasuk: .08,
}, (K, J) => {
  const y = J.Y(9.02), S = CAT('#6a5648', .6);   // baling mendorong: spinner menghadap ke belakang
  K.add('r_baling_spinner', bubutY([[0, .1], [.32, .1], [.32, 0], [.28, -.25], [.16, -.48], [0, -.58]], 0, y, 2.12, 22), S);
  const bilah = deret(.22, 1.0, 8).map(u => { const w = .24 * (u < .4 ? .6 + u : u > .85 ? 1 - (u - .85) * 2.4 : 1), k = (52 - 34 * u) / 57.3, t = w * .11; return `(${(u * 1.7).toFixed(3)},[${[[-.5, 0], [-.25, -.8], [.15, -1], [.5, -.1], [.5, .1], [.15, 1], [-.25, .8]].map(([a, b]) => [a * w, b * t * .5]).map(([a, b]) => `(${(a * Math.cos(k) - b * Math.sin(k)).toFixed(4)},${(a * Math.sin(k) + b * Math.cos(k)).toFixed(4)})`).join(',')}])`; });
  const put = [0, 60, 120, 180, 240, 300]; K.ulang('r_baling_bilah', `loft([${bilah.join(',')}])`, put.map(() => [0, y, 2.12]), CAT('#2a2b2d', .5, .2), put.map(a => [0, a, 0])); K.poros.baling = [0, 2.12, -y]; K.gerak.baling = ['z', 0, 99];
  sayapUtama(K, 'kanard', ujungBulat([[.2, J.Y(.95), .75, 2.0, .1, 0, 0], [1.75, J.Y(1.15), .55, 2.02, .08, 0, 0]], .15, .4, 3), { atas: J.A, bawah: J.P }); stabilo(K, [[.35, J.Y(1.62), .3, 2.0, .1, 0, 0], [1.6, J.Y(1.66), .24, 2.02, .1, 0, 0]], { atas: J.A, bawah: J.P, nama: 'r_elev' });
  DUA.forEach(([s, n]) => { const p = J.titik(5.1, 2); K.add('corong_' + n, badan([[J.Y(4.75), .1, .34, .36, 2.14, 3], [J.Y(5.4), .16, .36, .38, 2.14, 3], [J.Y(7.2), .06, .22, .24, 2.13, 3]], { seg: 16, xc: s * (p[0] + .02) }), J.A); K.add('corong_mulut_' + n, badan([[J.Y(4.735), .075, .3, .32, 2.14, 3], [J.Y(4.76), .075, .3, .32, 2.14, 3]], { n: 1, seg: 16, xc: s * (p[0] + .02) }), HITAM); K.add('roda_sirip_' + n, pipa([[s * 2.55, J.Y(8.3), 1.7], [s * 2.55, J.Y(8.35), 1.35]], .025), LOGAM); K.add('roda_sirip_roda_' + n, silinder(.09, .06, s * 2.55, J.Y(8.35), 1.3, 'x', 12), HITAM); });
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-baling-10.mjs', ASET);
