// Bake klip mocap CMU UTUH ke rangka Opa v3 (21 tulang bernama Mixamo) → assets/gerak/v3/<nama>.json
//   node tools/baku/bake-v3.cjs <folder-bvh> [nama,nama...]      (folder berisi 127_127_03.bvh dst.; BVH mentah tidak di repo)
// Beda dengan bake lama (tools/cozyclay): tidak diperas jadi ±20 sudut; tiap tulang mengikuti rotasi dunia tulang mocap-nya,
// disejajarkan arah tulang pada pose istirahat — KECUALI telapak & jari (CMU 14° vs Opa 42° ke bawah: dua pose istirahat
// sama-sama menapak rata, jadi tidak disamakan arahnya). Penapak tanah dijalankan saat diputar (bukan di sini), supaya ikut medan.
// Format: { nama, jenis, fps:24, n, tulang:[...], q:[[x,y,z,w × tulang] per frame] (lokal), p:[[x,y,z] per frame] (panggul, px model) }
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), DIR = process.argv[2], PILIH = process.argv[3] ? process.argv[3].split(',') : null;
const SRC = path.join(ROOT, 'assets/gerak/src/mocap'), OUT = path.join(ROOT, 'assets/gerak/v3'); fs.mkdirSync(OUT, { recursive: true });
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader'] }); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + ROOT + '/dist/gerak-mocap.html'); await p.waitForTimeout(600); await p.addScriptTag({ path: ROOT + '/engine/three-gltf.iife.min.js' });
  await p.evaluate(async glb => { const T = __T, bin = Uint8Array.from(atob(glb), c => c.charCodeAt(0)).buffer, g = await new Promise((r, j) => new T.GLTFLoader().parse(bin, '', r, j));
    const M = g.scene, bones = {}; M.traverse(o => { if (o.isBone) bones[o.name] = o; }); M.updateMatrixWorld(true); window.__M = M; window.__B = bones;
    window.__rest0 = {}; for (const n in bones) __rest0[n] = bones[n].quaternion.clone(); window.__hip0 = bones.Hips.position.clone(); }, fs.readFileSync(path.join(ROOT, 'assets/tokoh/opa-badan.glb')).toString('base64'));
  const daftar = fs.readdirSync(SRC).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).filter(n => !PILIH || PILIH.includes(n)); let total = 0;
  for (const nama of daftar) { const src = JSON.parse(fs.readFileSync(path.join(SRC, nama + '.json'), 'utf8')), fb = path.join(DIR, src.bvh.replace('/', '_'));
    if (!fs.existsSync(fb)) { console.log('LEWAT (BVH tidak ada)', nama); continue; }
    const r = await p.evaluate(({ bvh, src }) => { const T = __T, M = __M, bones = __B; for (const n in bones) bones[n].quaternion.copy(__rest0[n]); bones.Hips.position.copy(__hip0); M.updateMatrixWorld(true);
      const tok = bvh.split(/\s+/).filter(Boolean); let i = 0; const J = [];
      const parse = par => { const kind = tok[i++]; const name = kind === 'End' ? (tok[i++], par.name + '_end') : tok[i++]; i++; const j = { name, par, off: null, ch: [], kids: [] }; J.push(j); if (par) par.kids.push(j);
        while (tok[i] !== '}') { const t = tok[i++]; if (t === 'OFFSET') j.off = new T.Vector3(+tok[i++], +tok[i++], +tok[i++]); else if (t === 'CHANNELS') { const n = +tok[i++]; for (let k = 0; k < n; k++) j.ch.push(tok[i++]); } else if (t === 'JOINT' || t === 'End') { i--; parse(j); } } i++; return j; };
      i = tok.indexOf('ROOT'); const root = parse(null); i = tok.indexOf('Frames:') + 1; const nF = +tok[i++]; i += 2; const dt = +tok[i++]; const nch = J.reduce((a, j) => a + j.ch.length, 0), D0 = i;
      const AX = { X: new T.Vector3(1, 0, 0), Y: new T.Vector3(0, 1, 0), Z: new T.Vector3(0, 0, 1) };
      const pose = f => { let k = D0 + Math.max(0, Math.min(nF - 1, f)) * nch; const W = {}; const walk = (j, pq, pp) => { const q = new T.Quaternion(), tr = new T.Vector3();
          for (const c of j.ch) { const v = +tok[k++]; if (c.endsWith('position')) tr.setComponent('XYZ'.indexOf(c[0]), v); else q.multiply(new T.Quaternion().setFromAxisAngle(AX[c[0]], v * Math.PI / 180)); }
          const wq = pq.clone().multiply(q), wp = j.par ? pp.clone().add(j.off.clone().applyQuaternion(pq)) : tr.clone().add(j.off); W[j.name] = { q: wq, p: wp }; for (const c of j.kids) walk(c, wq, wp); };
        walk(root, new T.Quaternion(), new T.Vector3()); return W; };
      const restB = {}; const walkR = (j, pp) => { const wp = j.par ? pp.clone().add(j.off) : j.off.clone(); restB[j.name] = wp; j.kids.forEach(c => walkR(c, wp)); }; walkR(root, new T.Vector3());
      const ALIAS = { Spine: ['Spine', 'LowerBack'], Spine1: ['Spine1', 'Spine2', 'Chest'], Neck: ['Neck'], Head: ['Head'] }, MAP = {};
      for (const t of Object.keys(bones)) { const k = (ALIAS[t] || [t]).find(n => restB[n]); if (k) MAP[t] = k; }
      const ANAK = { Hips: 'Spine', Spine: 'Spine1', Spine1: 'Neck', Neck: 'Head' }; for (const s of ['Left', 'Right']) Object.assign(ANAK, { [s + 'Shoulder']: s + 'Arm', [s + 'Arm']: s + 'ForeArm', [s + 'ForeArm']: s + 'Hand', [s + 'UpLeg']: s + 'Leg', [s + 'Leg']: s + 'Foot', [s + 'Foot']: s + 'ToeBase' });
      const wp = o => o.getWorldPosition(new T.Vector3()), wq = o => o.getWorldQuaternion(new T.Quaternion());
      const rest = {}; for (const t in MAP) { const bn = bones[t], bj = MAP[t]; let qa = new T.Quaternion();
        if (ANAK[t] && MAP[ANAK[t]] && !/Foot|ToeBase/.test(t)) { const d1 = wp(bones[ANAK[t]]).sub(wp(bn)).normalize(), d2 = restB[MAP[ANAK[t]]].clone().sub(restB[bj]).normalize(); qa.setFromUnitVectors(d1, d2); }
        rest[t] = { qa, qw: wq(bn) }; }
      const urut = Object.keys(MAP).sort((a, b) => { const d = o => { let n = 0; for (let x = bones[o]; x; x = x.parent) n++; return n; }; return d(a) - d(b); });
      // waktu: 24 fps seperti bake lama (frame 24-an ke-k = sumber 1 + round(k·langkah))
      const langkah = 1 / dt / 24 * (src.kecepatan || 1), nAll = Math.floor((nF - 2) / langkah) + 1, [a, n] = src.ambil || [0, nAll], siklus = src.jenis === 'siklus';
      const srcF = k => 1 + Math.round(Math.min(nAll - 1, k) * langkah);
      // arah: garis paha kiri-kanan di frame acuan → menghadap +Z, panggul di (0,0)
      const W0 = pose(srcF(a)), l = new T.Vector3();
      // arah badan: garis paha kiri-kanan dirata-rata sepanjang potongan (putaran panggul saat berlari saling meniadakan) → menghadap +Z.
      // Bukan arah perpindahan: jalan mundur / menyamping / menarik tetap menghadap depan.
      for (let k = a; k < a + n; k++) { const Wk = pose(srcF(k)), d = Wk.LeftUpLeg.p.clone().sub(Wk.RightUpLeg.p); d.y = 0; if (d.length() > 1e-6) l.add(d.normalize()); }
      const yaw = Math.atan2(l.z, l.x);
      const Ry = new T.Quaternion().setFromAxisAngle(AX.Y, yaw), Ryi = Ry.clone().invert(), p0 = W0.Hips.p.clone();
      const hipT = wp(bones.Hips).y, hipB = restB.Hips.y - Math.min(...Object.values(restB).map(v => v.y)), skB = hipT / hipB, Ms = M.matrixWorld.clone().invert();
      let y0 = 1e9; for (let k = a; k < a + n + 1; k++) { const W = pose(srcF(k)); for (const nm in W) y0 = Math.min(y0, W[nm].p.y); }
      const q = [], pos = [], tul = urut;
      for (let k = a; k < a + n + (siklus ? 1 : 0); k++) { const Wb = pose(srcF(k)), row = [];
        for (const t of urut) { const r = rest[t], bn = bones[t], qb = Ry.clone().multiply(Wb[MAP[t]].q), qwt = qb.multiply(r.qa).multiply(r.qw);
          bn.quaternion.copy(wq(bn.parent).invert().multiply(qwt)); bn.updateMatrixWorld(true); const x = bn.quaternion; row.push(+x.x.toFixed(4), +x.y.toFixed(4), +x.z.toFixed(4), +x.w.toFixed(4)); }
        const hp = Wb.Hips.p.clone().sub(p0).applyQuaternion(Ry), w = new T.Vector3(hp.x * skB, (Wb.Hips.p.y - y0) * skB, hp.z * skB).applyMatrix4(Ms);   // dunia (skala model) → px model
        q.push(row); pos.push([+w.x.toFixed(1), +w.y.toFixed(1), +w.z.toFixed(1)]); }
      if (siklus) { const d = [pos[n][0] - pos[0][0], pos[n][2] - pos[0][2]]; for (let k = 0; k <= n; k++) { pos[k][0] = +(pos[k][0] - d[0] * k / n).toFixed(1); pos[k][2] = +(pos[k][2] - d[1] * k / n).toFixed(1); } q.pop(); pos.pop();
        return { n, tulang: tul, q, p: pos, maju: [+d[0].toFixed(1), +d[1].toFixed(1)] }; }
      return { n, tulang: tul, q, p: pos }; }, { bvh: fs.readFileSync(fb, 'utf8'), src });
    const out = { nama, jenis: src.jenis, fps: 24, sumber: src.sumber, ...r }, teks = JSON.stringify(out); fs.writeFileSync(path.join(OUT, nama + '.json'), teks); total += teks.length;
    console.log(nama.padEnd(24), src.jenis.padEnd(7), String(r.n).padStart(4), 'frame', (teks.length / 1024 | 0) + ' KB'); }
  console.log('total', (total / 1048576).toFixed(1), 'MB'); await b.close(); })();
