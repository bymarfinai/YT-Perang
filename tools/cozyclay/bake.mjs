#!/usr/bin/env node
/* YT-Perang · panggang gerak tokoh dari CozyClay ke rig chars3d.
   CozyClay (github.com/HaD0Yun/CozyClay, AGPL-3.0) TIDAK disimpan di repo ini: clone sendiri, lalu
     COZYCLAY_DIR=/path/ke/cozyclay node tools/cozyclay/bake.mjs opa-masuk-tunjuk
   Masukan : assets/gerak/src/<nama>.json  { tokoh, tinggi, tangan, spec (cozyclay.motion-spec.v1) }
   Keluaran: assets/gerak/<nama>.json      sudut sendi chars3d per frame (24 fps) + posisi/arah akar
   Yang masuk repo hanya spec kita + hasil panggang (data), bukan kode CozyClay.

   Retarget: posisi dunia 65 tulang X Bot → sudut Euler XYZ rig chars3d
     akar  : titik panggul di lantai × rasio kaki (kaki tokoh kita lebih pendek; langkah ikut diskalakan → tidak meluncur)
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
if (!fs.existsSync(path.join(CC, 'src/motion3/pipeline.js'))) { console.error(`CozyClay tidak ada di ${CC} (clone github.com/HaD0Yun/CozyClay, set COZYCLAY_DIR)`); process.exit(2); }
const imp = p => import(pathToFileURL(path.join(CC, p)).href);
const { compileSpec } = await imp('src/motion3/pipeline.js');
const { motionScene } = await imp('src/motion3/scene.js');
const { skeletonFor } = await imp('src/motion3/rigs/index.js');

const src = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/gerak/src', nama + '.json'), 'utf8'));
const sk = skeletonFor(src.rig || 'x-bot-tpose');
const res = compileSpec(src.spec, { sk, scene: motionScene(src.objects || []) });
const qa = res.qa;
console.log(`compile ${res.out.frames.length} frame · QA ${qa.ok ? 'bersih' : 'ADA MASALAH'}${qa.ok ? '' : ': ' + qa.groups.map(g => `${g.kind} ${g.subject} (${g.hint || g.cause || ''})`).join(' | ')}`);
if (res.observations?.planned) console.log('rencana jalan:', JSON.stringify(res.observations.planned));
if (!qa.ok && !process.env.PAKSA) { console.error('QA CozyClay belum bersih — betulkan spec (PAKSA=1 untuk tetap menulis)'); process.exit(1); }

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

// ---------- rig chars3d (satuan kartu, lihat engine/chars3d.js) ----------
const charsJs = fs.readFileSync(path.join(ROOT, 'engine/chars.js'), 'utf8'), iLook = charsJs.search(new RegExp(`\\n\\s*${src.tokoh}\\s*:\\s*\\{`));
const coatM = iLook >= 0 && charsJs.slice(iLook).match(/coatLen:\s*(\d+)/);
if (!coatM) { console.error(`tokoh '${src.tokoh}' tidak ada di engine/chars.js`); process.exit(1); }
const GY = 820, HEM = +coatM[1], HIP = HEM - 12, legLen = ((GY - HIP) - 32) / 2;
const S = src.tinggi / 840;
const P0 = sk.restWorldPos, ix = n => sk.index[n];
const xbLeg = len(sub(P0[ix('LeftUpLeg')], P0[ix('LeftLeg')])) + len(sub(P0[ix('LeftLeg')], P0[ix('LeftFoot')]));
const rasio = (2 * legLen * S) / xbLeg;                                       // meter X Bot → meter tokoh kita
const hips0 = P0[ix('Hips')][1];
const footRest = (() => { const w = sub(P0[ix('LeftToeBase')], P0[ix('LeftFoot')]); return Math.atan2(-w[1], w[2]); })();
console.log(`rasio kaki ${rasio.toFixed(3)} (kaki tokoh ${(2 * legLen * S).toFixed(3)} m, X Bot ${xbLeg.toFixed(3)} m)`);

const r3 = v => Math.round(v * 1000) / 1000;
const out = [], cek = [];
for (const fr of res.out.frames) {
  const W = fr.s.P, p = n => W[ix(n)], c = fr.c;
  const head = (c.yaw || 0) * D;                                              // arah badan (kanal yaw)
  const hp = p('Hips');
  // akar: proyeksi panggul ke lantai, diskalakan
  const ax = hp[0] * rasio, az = hp[2] * rasio, bob = (hp[1] - hips0) * rasio / S;
  // hip: garis paha kiri-kanan dalam bingkai arah badan
  const Mb = Ry(head), lh = mv(T(Mb), sub(p('LeftUpLeg'), p('RightUpLeg')));
  const hy = Math.atan2(-lh[2], lh[0]), hz = Math.atan2(lh[1], Math.hypot(lh[0], lh[2]));
  const Mh = mm(Mb, eXYZ(0, hy, hz));
  const kaki = [['RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase'], ['LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase']].map(([a, b, f, t]) => {
    const u = nrm(mv(T(Mh), sub(p(b), p(a)))), [tx, tz] = hang(u), Mt = mm(Mh, eXYZ(tx, 0, tz));
    const v = nrm(mv(T(Mt), sub(p(f), p(b)))), kn = Math.atan2(-v[2], -v[1]), Ms = mm(Mt, Rx(kn));
    const w = mv(T(Ms), sub(p(t), p(f))), ft = Math.atan2(-w[1], w[2]) - footRest;
    cek.push(Math.acos(Math.min(1, dot(nrm(mv(Ms, [0, -1, 0])), nrm(sub(p(f), p(b)))))));
    return [tx, tz, kn, ft];
  });
  // torso: rotasi dunia Spine2 relatif pose diam (garis bahu tidak dipakai: ikut terangkat saat lengan naik → badan miring)
  const Mtw = mm(fr.s.R[ix('Spine2')], T(sk.restWorldRot[ix('Spine2')])), tor = fromXYZ(mm(T(Mh), Mtw)), Mt = mm(Mh, eXYZ(...tor));
  const lengan = [['RightArm', 'RightForeArm', 'RightHand', 'RightHandMiddle1'], ['LeftArm', 'LeftForeArm', 'LeftHand', 'LeftHandMiddle1']].map(([a, b, h, m]) => {
    const u = nrm(mv(T(Mt), sub(p(b), p(a)))), [sx, sz] = hang(u), Ms = mm(Mt, eXYZ(sx, 0, sz));
    const v = nrm(mv(T(Ms), sub(p(h), p(b)))), [ex, ez] = hang(v), Me = mm(Ms, eXYZ(ex, 0, ez));
    const w = nrm(mv(T(Me), sub(p(m), p(h)))), hx = Math.atan2(-w[2], -w[1]);
    cek.push(Math.acos(Math.min(1, dot(nrm(mv(Me, [0, -1, 0])), nrm(sub(p(h), p(b)))))));
    return [sx, sz, ex, ez, hx];
  });
  // kepala: kanal head_* relatif dada (dipakai lembut; wajah = gambar, engine tetap membatasi ke kamera)
  const kep = [(c.head_pitch || 0) * D, (c.head_yaw || 0) * D, -(c.head_roll || 0) * D];
  out.push([ax, az, head, bob, hy, hz, ...kaki.flat(), ...tor, ...lengan.flat(), ...kep].map(r3));
}
const maxErr = Math.max(...cek) / D;
console.log(`cek FK: selisih arah ruas maks ${maxErr.toFixed(2)}°`);
if (maxErr > 5) { console.error('retarget meleset (>5°)'); process.exit(1); }

const KOLOM = ['x', 'z', 'yaw', 'bob', 'hipY', 'hipZ', 'kR_th', 'kR_ab', 'kR_kn', 'kR_ft', 'kL_th', 'kL_ab', 'kL_kn', 'kL_ft', 'torX', 'torY', 'torZ',
  'lR_sx', 'lR_sz', 'lR_ex', 'lR_ez', 'lR_hx', 'lL_sx', 'lL_sz', 'lL_ex', 'lL_ez', 'lL_hx', 'kepX', 'kepY', 'kepZ'];
const hasil = { nama, sumber: 'CozyClay motion3 (AGPL-3.0, dijalankan lokal; hanya data hasil disimpan)', tokoh: src.tokoh, tinggi: src.tinggi, fps: res.out.fps, rasio: r3(rasio),
  qa: { ok: qa.ok, total: qa.total ?? 0 }, tangan: src.tangan || {}, kolom: KOLOM, f: out };
fs.writeFileSync(path.join(ROOT, 'assets/gerak', nama + '.json'), JSON.stringify(hasil).replace(/\],\[/g, '],\n['));
console.log(`tulis assets/gerak/${nama}.json (${out.length} frame)`);
