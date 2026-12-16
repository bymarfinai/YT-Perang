#!/usr/bin/env node
/* YT-Perang · panggang gerak tokoh dari CozyClay ke rig chars3d.
   CozyClay (github.com/HaD0Yun/CozyClay, AGPL-3.0) TIDAK disimpan di repo ini: clone sendiri, lalu
     COZYCLAY_DIR=/path/ke/cozyclay node tools/cozyclay/bake.mjs opa-masuk-tunjuk
   Masukan : assets/gerak/src/<nama>.json  { jenis, spec (cozyclay.motion-spec.v1), ambil?, jangkar?, tangan?, gestur? }
             ATAU mocap: assets/gerak/src/mocap/<nama>.json { jenis, bvh: "139/139_05.bvh", ambil?, kecepatan?, hadap?, lantai? }
               MOCAP_DIR=/path/ke/cmu/data node tools/cozyclay/bake.mjs mocap/<nama>     (lihat bvh.mjs; CozyClay tidak diperlukan)
   Keluaran: assets/gerak/<nama>.json      sudut sendi chars3d per frame (24 fps) + akar dalam METER X BOT
             (engine menskalakan akar & ayunan panggul dengan panjang kaki tiap tokoh → satu klip untuk semua tokoh)
   jenis:
     sekali  klip utuh; akar absolut, atau digeser ke frame akhir/awal kalau jangkar = "akhir" | "awal" (Opa masuk/keluar; arah tidak diputar)
     siklus  satu siklus jalan [ambil = [frame awal, panjang]]: akar dalam bingkai badan, maju linear dibuang → loop;
             'panjang' = jarak maju per siklus (m X Bot), engine memutar fase dari jarak tempuh (telapak tidak meluncur)
     diam    lapisan diam CozyClay (napas, geser berat badan, kepala) [ambil]; ujung disambung halus → loop
     gestur  klip transisi lengan [ambil]; ditambah profil waktu bahu/siku/badan (0..1, boleh <0 / >1) untuk transisi pose
   Yang masuk repo hanya spec kita + hasil panggang (data), bukan kode CozyClay.

   Retarget: posisi dunia 65 tulang X Bot → sudut Euler XYZ rig chars3d
     akar  : titik panggul di lantai (m X Bot; engine × panjang kaki tokoh / X Bot → langkah ikut skala, tidak meluncur)
     hip   : (0, yaw, roll) dari garis paha kiri-kanan, relatif arah badan (kanal yaw spec)
     kaki  : paha (x, 0, z) dari arah paha, lutut x, telapak x  (kaki[0] = kanan tokoh, k=-1)
     torso : (x, y, z) dari garis bahu + tulang belakang, relatif hip
     lengan: bahu (x, 0, z) dari arah lengan atas, siku (x, 0, z) dari lengan bawah, tangan x
   Semua di-cek ulang: FK rig kita dijalankan lagi dan arah tiap ruas dibandingkan dengan sumber. */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const CC = process.env.COZYCLAY_DIR || '/home/user/had0yun/cozyclay';
const nama = process.argv[2];
if (!nama) { console.error('pakai: node tools/cozyclay/bake.mjs <nama>'); process.exit(2); }
// GERAK_SRC / GERAK_OUT: folder lain untuk uji coba (bawaan: assets/gerak/src → assets/gerak)
const DSRC = process.env.GERAK_SRC || path.join(ROOT, 'assets/gerak/src'), DOUT = process.env.GERAK_OUT || path.join(ROOT, 'assets/gerak');
const src = JSON.parse(fs.readFileSync(path.join(DSRC, nama + '.json'), 'utf8'));
const JENIS = src.jenis || 'sekali';
// dua macam sumber: spec CozyClay (src.spec) atau mocap BVH (src.bvh, lihat bvh.mjs) — retarget di bawah sama untuk keduanya
let sk, FR, fps, qa, compileSpec, motionScene, sumber;
if (src.bvh) {
  const MD = process.env.MOCAP_DIR, file = MD && path.join(MD, src.bvh);
  if (!file || !fs.existsSync(file)) { console.error(`BVH ${src.bvh} tidak ada — set MOCAP_DIR ke folder data mocap (lihat tools/cozyclay/README.md)`); process.exit(2); }
  const { muatBVH } = await import('./bvh.mjs');
  const m = muatBVH(file, { kecepatan: src.kecepatan, hadap: src.hadap, acuan: src.acuan ?? src.ambil?.[0] ?? 0, lantai: src.lantai });
  ({ sk, frames: FR, fps } = m); qa = { ok: true, total: 0 }; sumber = src.sumber || 'mocap BVH';
  console.log(`BVH ${src.bvh}: ${m.info.frameAsli} frame @${m.info.fpsAsli} fps → ${FR.length} frame @24 · skala ${m.info.skala.toFixed(4)} · pergelangan menapak ${(m.info.tapak * 100).toFixed(1)} cm`);
} else {
  if (!fs.existsSync(path.join(CC, 'src/motion3/pipeline.js'))) { console.error(`CozyClay tidak ada di ${CC} (clone github.com/HaD0Yun/CozyClay, set COZYCLAY_DIR)`); process.exit(2); }
  const imp = p => import(pathToFileURL(path.join(CC, p)).href);
  ({ compileSpec } = await imp('src/motion3/pipeline.js'));
  ({ motionScene } = await imp('src/motion3/scene.js'));
  const { skeletonFor } = await imp('src/motion3/rigs/index.js');
  sk = skeletonFor(src.rig || 'x-bot-tpose');
  const res = compileSpec(src.spec, { sk, scene: motionScene(src.objects || []) });
  qa = res.qa; FR = res.out.frames; fps = res.out.fps; sumber = 'CozyClay motion3 (AGPL-3.0, dijalankan lokal; hanya data hasil disimpan)';
  console.log(`compile ${FR.length} frame · QA ${qa.ok ? 'bersih' : 'ADA MASALAH'}${qa.ok ? '' : ': ' + qa.groups.map(g => `${g.kind} ${g.subject} (${g.hint || g.cause || ''})`).join(' | ')}`);
  if (res.observations?.planned) console.log('rencana jalan:', JSON.stringify(res.observations.planned));
  if (!qa.ok && !process.env.PAKSA) { console.error('QA CozyClay belum bersih — betulkan spec (PAKSA=1 untuk tetap menulis)'); process.exit(1); }
}

// ---------- matematika kecil (matriks 3×3 baris) ----------
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = a => Math.hypot(...a), nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mv = (M, v) => M.map(r => dot(r, v)), T = M => [0, 1, 2].map(i => M.map(r => r[i])), mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const Rx = a => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const Ry = a => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const Rz = a => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
const eXYZ = (x, y, z) => mm(mm(Rx(x), Ry(y)), Rz(z));                       // urutan Euler 'XYZ' three.js
const fromXYZ = M => { const y = Math.asin(Math.max(-1, Math.min(1, M[0][2]))); return Math.abs(M[0][2]) < .9999 ? [Math.atan2(-M[1][2], M[2][2]), y, Math.atan2(-M[0][1], M[0][0])] : [Math.atan2(M[2][1], M[1][1]), y, 0]; };
// ruas menggantung (0,-1,0) diputar (x,0,z) → arah u:  z = asin(ux), x = atan2(-uz, -uy)
const hang = u => { const z = Math.asin(Math.max(-1, Math.min(1, u[0]))); return [Math.atan2(-u[2], -u[1]), z]; };
const D = Math.PI / 180;

// ---------- ukuran X Bot (engine menskalakan ke tiap tokoh: skala = 2·kaki_tokoh / xbLeg) ----------
const P0 = sk.restWorldPos, ix = n => sk.index[n];
const xbLeg = len(sub(P0[ix('LeftUpLeg')], P0[ix('LeftLeg')])) + len(sub(P0[ix('LeftLeg')], P0[ix('LeftFoot')]));
const hips0 = P0[ix('Hips')][1];
// telapak chars3d = balok kaku → sudutnya dari garis pergelangan→ujung jari (Toe_End), bukan pangkal jari: saat tumit naik ujung tetap menapak
const TOE = src.telapak === 'pangkal' ? 'ToeBase' : 'Toe_End';
const HX0 = (() => { const u = sub(P0[ix('Spine')], P0[ix('Hips')]); return Math.atan2(u[2], u[1]); })();
const footRest = (() => { const w = sub(P0[ix('Left' + TOE)], P0[ix('LeftFoot')]); return Math.atan2(-w[1], w[2]); })();

const TWMAX = src.bvh ? Math.PI : 2.4;   // mocap: paha boleh muntir penuh (merangkak, berguling); klip CozyClay tetap seperti semula
const r3 = v => Math.round(v * 1000) / 1000;
const out = [], cek = [];
function baris(W, RW, c) {
  const p = n => W[ix(n)];
  const head = (c.yaw || 0) * D;                                              // arah badan (kanal yaw)
  const hp = p('Hips');
  // akar: proyeksi panggul ke lantai, diskalakan
  const ax = hp[0], az = hp[2], bob = hp[1] - hips0;                          // meter X Bot
  // hip: garis paha kiri-kanan dalam bingkai arah badan
  // panggul: condong depan/belakang (hipX, dari garis Hips→Spine relatif pose dasar; perlu untuk tiarap/jongkok/duduk), lalu garis paha kiri-kanan
  const Mb = Ry(head), up = mv(T(Mb), sub(p('Spine'), hp)), hx = Math.atan2(up[2], up[1]) - HX0;
  const lh = mv(T(mm(Mb, Rx(hx))), sub(p('LeftUpLeg'), p('RightUpLeg')));
  const hy = Math.atan2(-lh[2], lh[0]), hz = Math.atan2(lh[1], Math.hypot(lh[0], lh[2]));
  const Mh = mm(Mb, eXYZ(hx, hy, hz));
  const puntir = [];
  const kaki = [['RightUpLeg', 'RightLeg', 'RightFoot', 'Right' + TOE], ['LeftUpLeg', 'LeftLeg', 'LeftFoot', 'Left' + TOE]].map(([a, b, f, t]) => {
    const u = nrm(mv(T(Mh), sub(p(b), p(a)))), [tx0, tz0] = hang(u), Mt0 = mm(Mh, eXYZ(tx0, 0, tz0));
    // muntir paha: engsel lutut rig kita cuma sumbu x paha → kalau lutut X Bot menekuk ke samping (merangkak, plank, duduk bersila),
    // putar paha di porosnya dulu. Dipakai hanya bila lutut benar-benar menekuk (arah betis tak terdefinisi saat kaki lurus).
    const v0 = nrm(mv(T(Mt0), sub(p(f), p(b)))), hz0 = Math.hypot(v0[0], v0[2]), wT = Math.max(0, Math.min(1, (hz0 - .03) / .08));
    const tw = Math.max(-TWMAX, Math.min(TWMAX, Math.atan2(-v0[0], -v0[2]) * wT));
    const [tx, ty, tz] = fromXYZ(mm(eXYZ(tx0, 0, tz0), Ry(tw))), Mt = mm(Mh, eXYZ(tx, ty, tz)); puntir.push(ty);
    const v = nrm(mv(T(Mt), sub(p(f), p(b)))), kn = Math.atan2(-v[2], -v[1]), Ms = mm(Mt, Rx(kn));
    const w = mv(T(Ms), sub(p(t), p(f))), ft = Math.atan2(-w[1], w[2]) - footRest;
    cek.push(Math.acos(Math.min(1, dot(nrm(mv(Ms, [0, -1, 0])), nrm(sub(p(f), p(b)))))));
    return [tx, tz, kn, ft];
  });
  // torso: rotasi dunia Spine2 relatif pose diam (garis bahu tidak dipakai: ikut terangkat saat lengan naik → badan miring)
  const Mtw = mm(RW[ix('Spine2')], T(sk.restWorldRot[ix('Spine2')])), tor = fromXYZ(mm(T(Mh), Mtw)), Mt = mm(Mh, eXYZ(...tor));
  const lengan = [['RightArm', 'RightForeArm', 'RightHand', 'RightHandMiddle1'], ['LeftArm', 'LeftForeArm', 'LeftHand', 'LeftHandMiddle1']].map(([a, b, h, m]) => {
    const u = nrm(mv(T(Mt), sub(p(b), p(a)))), [sx, sz] = hang(u), Ms = mm(Mt, eXYZ(sx, 0, sz));
    const v = nrm(mv(T(Ms), sub(p(h), p(b)))), [ex, ez] = hang(v), Me = mm(Ms, eXYZ(ex, 0, ez));
    const w = nrm(mv(T(Me), sub(p(m), p(h)))), hx = Math.atan2(-w[2], -w[1]);
    cek.push(Math.acos(Math.min(1, dot(nrm(mv(Me, [0, -1, 0])), nrm(sub(p(h), p(b)))))));
    return [sx, sz, ex, ez, hx];
  });
  // kepala: kanal head_* relatif dada (dipakai lembut; wajah = gambar, engine tetap membatasi ke kamera)
  const kep = [(c.head_pitch || 0) * D, (c.head_yaw || 0) * D, -(c.head_roll || 0) * D];
  // jarak bebas ujung jari X Bot di atas lantai (m): engine menjaga ujung sepatu tokoh (lebih panjang) setinggi ini saat mengayun
  const bebas = ['Right', 'Left'].map(s => Math.max(0, p(s + 'Toe_End')[1] - P0[ix(s + 'Toe_End')][1]));
  return [ax, az, head, bob, hy, hz, ...kaki.flat(), ...tor, ...lengan.flat(), ...kep, ...bebas, hx, ...puntir];
}
// kalibrasi kaki: di X Bot paha & betis tidak segaris walau lurus (lutut sedikit maju); rig kita segaris → kurangi sudut pose dasar
const nCek = cek.length, REST = baris(sk.restWorldPos, sk.restWorldRot, {}); cek.length = nCek;
const KAKI = [6, 7, 8, 9, 10, 11, 12, 13];
console.log('kalibrasi kaki (pose dasar X Bot):', KAKI.map(j => REST[j].toFixed(3)).join(' '));
// sikap berdiri X Bot di CozyClay berlutut lentur (±12°); kaki tokoh kita kurus & lurus → kesannya jongkok.
// Kurangi LURUS × rata-rata sikap berdiri (konstan → telapak yang menapak tidak ikut bergeser) dan naikkan panggul sebesar selisih tinggi kaki.
const LURUS = src.lurus ?? .7;
const berdiri = src.bvh ? KAKI.map(() => 0) : (() => { const r0 = compileSpec({ schema: 'cozyclay.motion-spec.v1', fps: 24, frames: 30, idle: false, use: [{ skill: 'standIdle', f0: 0, args: { at: [0, 0], heading: 0 } }] }, { sk, scene: motionScene([]) });
  const n = cek.length, r = baris(r0.out.frames[10].s.P, r0.out.frames[10].s.R, r0.out.frames[10].c); cek.length = n; return KAKI.map(j => r[j] - REST[j]); })();
const L1 = len(sub(P0[ix('LeftUpLeg')], P0[ix('LeftLeg')])), L2 = len(sub(P0[ix('LeftLeg')], P0[ix('LeftFoot')]));
const tinggi = (th, kn) => L1 * Math.cos(th) + L2 * Math.cos(th + kn);
const dBob = (tinggi(berdiri[0] * (1 - LURUS), berdiri[2] * (1 - LURUS)) - tinggi(berdiri[0], berdiri[2]) + tinggi(berdiri[4] * (1 - LURUS), berdiri[6] * (1 - LURUS)) - tinggi(berdiri[4], berdiri[6])) / 2;
console.log(`sikap berdiri: paha ${berdiri[0].toFixed(3)}/${berdiri[4].toFixed(3)} lutut ${berdiri[2].toFixed(3)}/${berdiri[6].toFixed(3)} → diluruskan ${LURUS * 100}%, panggul +${(dBob * 100).toFixed(1)} cm`);
for (const fr of FR) { const r = baris(fr.s.P, fr.s.R, fr.c); KAKI.forEach((j, q) => { r[j] -= REST[j] + LURUS * berdiri[q]; }); r[8] = Math.max(-.02, r[8]); r[12] = Math.max(-.02, r[12]); r[3] += dBob; out.push(r.map(r3)); }
const maxErr = Math.max(...cek) / D;
if (process.env.DEBUG_FK) cek.forEach((e, i) => { if (e / D > 5) console.log('FK', 'frame', Math.floor(i / 4), ['kakiR', 'kakiL', 'lenganR', 'lenganL'][i % 4], (e / D).toFixed(1)); });
console.log(`cek FK: selisih arah ruas maks ${maxErr.toFixed(2)}°`);
if (maxErr > 5) { console.error('retarget meleset (>5°)'); process.exit(1); }

const KOLOM = ['x', 'z', 'yaw', 'bob', 'hipY', 'hipZ', 'kR_th', 'kR_ab', 'kR_kn', 'kR_ft', 'kL_th', 'kL_ab', 'kL_kn', 'kL_ft', 'torX', 'torY', 'torZ',
  'lR_sx', 'lR_sz', 'lR_ex', 'lR_ez', 'lR_hx', 'lL_sx', 'lL_sz', 'lL_ex', 'lL_ez', 'lL_hx', 'kepX', 'kepY', 'kepZ', 'tR', 'tL', 'hipX', 'kR_tw', 'kL_tw'];
const C = Object.fromEntries(KOLOM.map((k, i) => [k, i]));
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
let F = out, extra = {};
if (src.ambil) { const [a, n] = src.ambil; if (a + n > out.length) { console.error(`ambil [${a}, ${n}] melewati ${out.length} frame`); process.exit(1); } F = out.slice(a, a + n + (JENIS === 'siklus' ? 1 : 0)); }
if (JENIS === 'siklus') {
  // bingkai badan di awal siklus; maju linear dibuang supaya akhir siklus = awal siklus berikutnya
  const h0 = F[0][C.yaw], [x0, z0] = [F[0][C.x], F[0][C.z]], loc = r => { const dx = r[C.x] - x0, dz = r[C.z] - z0; return [dx * Math.cos(h0) - dz * Math.sin(h0), dx * Math.sin(h0) + dz * Math.cos(h0)]; };
  const n = F.length - 1, maju = loc(F[n])[1], samping = loc(F[n])[0];
  F = F.map((r, i) => { const [lx, lz] = loc(r), q = r.slice(); q[C.x] = lx - samping * i / n; q[C.z] = lz - maju * i / n; q[C.yaw] = wrap(r[C.yaw] - h0); return q; });
  // mocap: akhir siklus tak pernah persis sama dengan awal → selisihnya disebar rata sepanjang siklus (kolom sudut & bob)
  if (src.bvh) { const sel = F[n].map((v, j) => j === C.x || j === C.z ? 0 : j === C.bob ? v - F[0][j] : wrap(v - F[0][j])); console.log(`  sambungan mocap sebelum ditutup: maks ${(Math.max(...sel.map(Math.abs)) / D).toFixed(1)}°`);
    F = F.map((r, i) => r.map((v, j) => v - sel[j] * i / n)); }
  const sambung = Math.max(...F[0].map((v, j) => j === C.z ? 0 : Math.abs(v - F[n][j]))) / D;
  console.log(`siklus ${n} frame, maju ${maju.toFixed(3)} m X Bot (${(maju / n * 24).toFixed(2)} m/s), selisih sambungan maks ${sambung.toFixed(2)}°`);
  F = F.slice(0, n); extra = src.bvh ? { panjang: r3(Math.hypot(maju, samping)), arah: [r3(samping), r3(maju)] } : { panjang: r3(maju) };   // mocap: jarak tempuh per siklus ke arah mana pun (jalan mundur/samping)
}
if (JENIS === 'diam') {
  // akar relatif rata-rata; ujung disambung ke awal (silang 1 dtk)
  const mx = F.reduce((a, r) => a + r[C.x], 0) / F.length, mz = F.reduce((a, r) => a + r[C.z], 0) / F.length, my = F.reduce((a, r) => a + r[C.yaw], 0) / F.length;
  const pusat = src.pusat !== false;   // pusat:false = akar tetap relatif titik pijak (gerak berulang sambil duduk/jongkok)
  F = F.map(r => { const q = r.slice(); if (pusat) { q[C.x] -= mx; q[C.z] -= mz; } q[C.yaw] = wrap(q[C.yaw] - my); return q; });
  const X = Math.min(24, F.length >> 2), n = F.length;
  for (let i = 0; i < X; i++) { const k = (i + 1) / (X + 1), a = F[n - X + i], b = F[i]; F[n - X + i] = a.map((v, j) => v + (b[j] - v) * k * k * (3 - 2 * k)); }
  F = F.map(r => r.map(r3));
}
if (src.jangkar === 'akhir' || src.jangkar === 'awal') {
  // akar digeser (tidak diputar) supaya frame jangkar di (0,0): arah tetap relatif kamera (+z = ke kamera), jalur menyerong tetap
  const R0 = src.jangkar === 'akhir' ? F[F.length - 1] : F[0], x0 = R0[C.x], z0 = R0[C.z];
  F = F.map(r => { const q = r.slice(); q[C.x] = r3(r[C.x] - x0); q[C.z] = r3(r[C.z] - z0); return q; });
}
if (JENIS === 'gestur') {
  // profil waktu: kemajuan arah lengan atas (bahu), lengan bawah (siku) dan badan dari pose awal ke pose akhir, per frame
  const side = src.gestur?.sisi === 'L' ? 'lL' : 'lR', n = F.length - 1;
  const dirU = r => { const [sx, sz] = [r[C[side + '_sx']], r[C[side + '_sz']]]; return [Math.sin(sz), -Math.cos(sz) * Math.cos(sx), -Math.cos(sz) * Math.sin(sx)]; };
  const ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
  const proj = (d, a, b) => { const tot = ang(a, b) || 1e-6, da = ang(d, a), db = ang(d, b); return (db > tot && da < db ? -da : da) / tot; };   // <0 ancang-ancang, >1 lewat
  const u0 = dirU(F[0]), u1 = dirU(F[n]);
  const prog = (j, a, b) => F.map(r => r3(Math.abs(b - a) < 1e-4 ? 1 : (r[j] - a) / (b - a)));
  extra = { profil: { bahu: F.map(r => r3(proj(dirU(r), u0, u1))), siku: prog(C[side + '_ex'], F[0][C[side + '_ex']], F[n][C[side + '_ex']]),
    badan: ['torX', 'torY', 'torZ'].map(k => F.map(r => r3(r[C[k]] - F[0][C[k]]))), sisi: side, besar: r3(ang(u0, u1)) } };
  console.log(`gestur ${n} frame, lengan bergerak ${(ang(u0, u1) / D).toFixed(0)}°, puncak badan ${Math.max(...extra.profil.badan.flat().map(Math.abs)).toFixed(3)} rad`);
}
const hasil = { nama: path.basename(nama), jenis: JENIS, sumber, satuan: 'akar & bob: meter X Bot', xbLeg: r3(xbLeg), fps,
  qa: { ok: qa.ok, total: qa.total ?? 0 }, ...extra, tangan: src.tangan || {}, kolom: KOLOM, f: F };
fs.mkdirSync(path.dirname(path.join(DOUT, nama)), { recursive: true });
fs.writeFileSync(path.join(DOUT, nama + '.json'), JSON.stringify(hasil).replace(/\],\[/g, '],\n['));
console.log(`tulis ${path.relative(ROOT, path.join(DOUT, nama + '.json'))} (${F.length} frame)`);
