/* ============ [kit] KENDARAAN HALUS (seri Opa Jenderal) ============
   kotakHalus: kotak bersudut membulat (tepi menangkap cahaya). rodaLathe: ban + velg cekung + baut (sumbu y, seperti Cylinder).
   texCat: cat pudar + goresan + noda hujan + lumpur di bagian bawah (v kecil = bawah). Semua generik, tanpa lambang/nomor. */
function kotakHalus(w, h, d, r = .05, m = 3) { const sg = 2 * m + 1, g = new THREE.BoxGeometry(w, h, d, sg, sg, sg), p = g.attributes.position, hf = [w / 2, h / 2, d / 2];
  r = Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3);
  const peta = (u, H) => { const k = Math.round((u + H) / (2 * H) * sg); return k <= m ? -H + r * k / m : H - r * (sg - k) / m; };
  for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)].map((u, j) => peta(u, hf[j])), c = q.map((u, j) => clamp(u, -hf[j] + r, hf[j] - r)), o = q.map((u, j) => u - c[j]), L = Math.hypot(...o);
    p.setXYZ(i, ...c.map((u, j) => u + (L > 1e-6 ? o[j] / L * r : 0))); }
  g.computeVertexNormals(); return g; }
function rodaLathe({r = .3, w = .3, ban = .07, tapak = 0, baut = 6, warnaBan = '#1C1B19', warnaVelg = '#4A4C40', seg = 36} = {}) {
  const T = [[r - ban, -w / 2], [r - .015, -w / 2], [r, -w / 2 + .03], [r, w / 2 - .03], [r - .015, w / 2], [r - ban, w / 2]].map(([a, b]) => new THREE.Vector2(a, b));
  const tg = new THREE.LatheGeometry(T, seg * 2); if (tapak) { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), rr = Math.hypot(x, z); if (rr > r - .02) { const a = Math.atan2(z, x), k = 1 + tapak * sstep(-.3, .3, Math.sin(a * seg * .5 + Math.sign(p.getY(i)) * .8)); p.setX(i, x * k); p.setZ(i, z * k); } } tg.computeVertexNormals(); }
  const rv = r - ban + .005, V = [[.001, w * .46], [r * .16, w * .46], [r * .2, w * .36], [r * .5, w * .3], [rv * .92, w * .36], [rv, w * .44], [rv, -w * .44], [rv * .92, -w * .36], [r * .5, -w * .3], [r * .2, -w * .36], [r * .16, -w * .46], [.001, -w * .46]].map(([a, b]) => new THREE.Vector2(a, b));
  const L = [[tg, M4(), warnaBan], [new THREE.LatheGeometry(V, seg), M4(), warnaVelg]];
  for (let k = 0; k < baut; k++) { const a = k / baut * 6.283; [-1, 1].forEach(s => L.push([new THREE.CylinderGeometry(.016, .016, .03, 6), M4().makeTranslation(Math.cos(a) * r * .3, s * w * .39, Math.sin(a) * r * .3), '#2A2A24'])); }
  return gabungV(L); }
/* cat kendaraan lapuk: v=0 bawah (lumpur), v=1 atas (debu) */
const texCat = (warna, seed = 1, kotor = 1) => kanvasTex(512, 512, (x, w, h) => { const r = rng(seed); x.fillStyle = warna; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 60; k++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); const c = r() < .5 ? '0,0,0' : '255,250,230'; g.addColorStop(0, `rgba(${c},${.05 + r() * .05})`); g.addColorStop(1, `rgba(${c},0)`);
    x.save(); x.translate(r() * w, r() * h); x.scale(40 + r() * 120, 30 + r() * 90); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); }
  for (let k = 0; k < 160; k++) { const a = r() * w, b = r() * h * .7; x.strokeStyle = `rgba(20,18,12,${.05 + r() * .08})`; x.lineWidth = 1 + r() * 3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - .5) * 4, b + 20 + r() * 90); x.stroke(); }
  for (let k = 0; k < 220; k++) { x.strokeStyle = `rgba(150,145,120,${.05 + r() * .08})`; x.lineWidth = .6 + r(); x.beginPath(); const a = r() * w, b = r() * h; x.moveTo(a, b); x.lineTo(a + (r() - .5) * 24, b + (r() - .5) * 8); x.stroke(); }
  for (let k = 0; k < 90; k++) { x.fillStyle = `rgba(60,50,38,${.25 + r() * .3})`; x.beginPath(); x.ellipse(r() * w, r() * h, 1 + r() * 4, 1 + r() * 3, r() * 3, 0, 7); x.fill(); }
  const gl = x.createLinearGradient(0, h, 0, h * .55); gl.addColorStop(0, `rgba(48,38,27,${.7 * kotor})`); gl.addColorStop(.5, `rgba(48,38,27,${.22 * kotor})`); gl.addColorStop(1, 'rgba(48,38,27,0)'); x.fillStyle = gl; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 400 * kotor; k++) { const b = h - Math.pow(r(), 2) * h * .45; x.fillStyle = `rgba(${46 + r() * 24 | 0},${36 + r() * 16 | 0},${26 + r() * 10 | 0},${.2 + r() * .4})`; x.beginPath(); x.ellipse(r() * w, b, 1 + r() * 5, 1 + r() * 4, 0, 0, 7); x.fill(); }
  const gd = x.createLinearGradient(0, 0, 0, h * .12); gd.addColorStop(0, 'rgba(150,140,110,.1)'); gd.addColorStop(1, 'rgba(150,140,110,0)'); x.fillStyle = gd; x.fillRect(0, 0, w, h); }, [1, 1]);
const texCatK = (...a) => { const t = texCat(...a); t.wrapT = THREE.ClampToEdgeWrapping; return t; };
/* UV kotak ulang: u menyusur panjang, v = tinggi dunia (bawah → lumpur) */
const uvTinggi = (g, y0, y1, sk = 4) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + p.getZ(i)) / sk, (p.getY(i) - y0) / (y1 - y0)); return g; };
/* paku keling: bola pipih instanced di sepanjang daftar titik (koordinat lokal par) */
const keling = (titik, r, mat, par) => inst(new THREE.SphereGeometry(r, 8, 5, 0, 6.283, 0, 1.6), mat, titik.length, (o, i) => { const [x, y, z, rx = 0, rz = 0] = titik[i]; o.position.set(x, y, z); o.rotation.set(rx, 0, rz); }, par);
const garisTitik = (a, b, n) => Array.from({length: n}, (_, i) => a.map((v, j) => lerp(v, b[j], (i + .5) / n)));
