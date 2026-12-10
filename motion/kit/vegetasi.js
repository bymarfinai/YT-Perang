/* ============ [kit] VEGETASI HALUS (seri Opa Jenderal) ============
   Gumpalan daun = bola terindeks + fbm noise berbasis posisi (tanpa retak), normal halus, AO di warna vertex.
   gabungV() menjaga warna vertex (gabung() biasa menimpa dengan satu warna). */
const n3 = (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = x - X, v = y - Y, w = z - Z, s = k => k * k * (3 - 2 * k), a = s(u), b = s(v), c = s(w);
  const h = (i, j, k) => hash((X + i) * 157 + (Y + j) * 311 + (Z + k) * 613 + .5);
  return lerp(lerp(lerp(h(0, 0, 0), h(1, 0, 0), a), lerp(h(0, 1, 0), h(1, 1, 0), a), b), lerp(lerp(h(0, 0, 1), h(1, 0, 1), a), lerp(h(0, 1, 1), h(1, 1, 1), a), b), c); };
const fbm3 = (x, y, z, o = 4) => { let v = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { v += a * n3(x * f, y * f, z * f); f *= 2.03; a *= .5; } return v / (1 - Math.pow(.5, o)); };
/* gumpal: bola daun. amp = kedalaman lekuk, frek = ukuran lekuk, off = benih noise. Warna vertex: atas terang, bawah & cekung gelap. */
function gumpal({seg = 26, amp = .32, frek = 2.2, off = 0, pipih = 1, ao = .55} = {}) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * .7)), p = g.attributes.position, K = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = fbm3(x * frek + off, y * frek + off * 1.7, z * frek - off), e = 1 + amp * (d - .5) * 2;
    p.setXYZ(i, x * e, y * e * pipih, z * e); const terang = clamp(.55 + .45 * y) * (1 - ao) + ao * clamp((e - 1 + amp) / (2 * amp)), k = .45 + .6 * terang; K.set([k, k * 1.02, k * .95], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.computeVertexNormals(); return g; }
function gabungV(daftar) { let n = 0; const bag = daftar.map(([g, m4, w]) => { g = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(m4); if (!g.attributes.normal) g.computeVertexNormals(); n += g.attributes.position.count; return [g, C(w)]; });
  const Pp = new Float32Array(n * 3), N = new Float32Array(n * 3), K = new Float32Array(n * 3); let o = 0;
  bag.forEach(([g, c]) => { const k = g.attributes.position.count, col = g.attributes.color; Pp.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3);
    for (let i = 0; i < k; i++) { const f = col ? [col.getX(i), col.getY(i), col.getZ(i)] : [1, 1, 1]; K.set([c.r * f[0], c.g * f[1], c.b * f[2]], (o + i) * 3); } o += k; });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(Pp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); return g; }
/* tekstur daun kecil untuk bump: bintik-bintik daun */
const texDaun = kanvasTex(256, 256, (x, w, h) => { const r = rng(91); x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 2600; k++) { const v = 60 + r() * 150 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.ellipse(r() * w, r() * h, 2 + r() * 4, 1 + r() * 2, r() * 3, 0, 7); x.fill(); } }, [6, 4]);
const mDaun = o => new THREE.MeshStandardMaterial(Object.assign({vertexColors: true, roughness: .88, bumpMap: texDaun, bumpScale: .04}, o));
/* semak bocage: 3–4 gumpal bertumpuk */
const semakHalusG = (seed = 1) => { const r = rng(seed), L = []; for (let k = 0; k < 4; k++) { const s = .55 + r() * .45; L.push([gumpal({seg: 22, amp: .3, frek: 2.4, off: seed * 3 + k * 5.3}), M4().makeTranslation((k - 1.5) * .55 + (r() - .5) * .2, s * .55 + r() * .15, (r() - .5) * .3).multiply(M4().makeScale(s * 1.1, s * .85, s)), '#ffffff']); } return gabungV(L); };
/* poplar: batang + 5 gumpal ramping bertumpuk (siluet bergelombang) */
const poplarHalusG = (seed = 2, warnaDaun = '#3A5A2C', warnaBatang = '#3A3026') => { const r = rng(seed), L = [[new THREE.CylinderGeometry(.14, .26, 5, 8), M4().makeTranslation(0, 2.5, 0), warnaBatang]];
  for (let k = 0; k < 16; k++) { const u = (k + r() * .6) / 16 * .9, y = 3.4 + u * 10.5, env = 1.25 * Math.pow(Math.sin(Math.PI * (u * .92 + .07)), .7) + .45, a = r() * 6.283, d = env * (.2 + r() * .3), s = env * (.6 + r() * .25);
    L.push([gumpal({seg: 22, amp: .24, frek: 2.6, off: seed * 7 + k * 2.1}), M4().makeTranslation(Math.cos(a) * d, y, Math.sin(a) * d).multiply(M4().makeScale(s, s * (1.1 + r() * .4), s)), warnaDaun]); }
  return gabungV(L); };
/* pohon berdaun bulat (ek/kenari): batang + 5 gumpal */
const pohonBulatG = (seed = 3, warnaDaun = '#3E5E2E') => { const r = rng(seed), L = [[new THREE.CylinderGeometry(.18, .32, 3.2, 8), M4().makeTranslation(0, 1.6, 0), '#3A3026']];
  for (let k = 0; k < 5; k++) { const a = k * 1.3 + r(), d = k ? .9 : 0, s = k ? 1.3 + r() * .4 : 1.8; L.push([gumpal({seg: 20, amp: .3, frek: 2.3, off: seed * 5 + k * 3.7}), M4().makeTranslation(Math.cos(a) * d, 4.2 + (k ? (r() - .3) * 1.2 : .6), Math.sin(a) * d).multiply(M4().makeScale(s, s * .85, s)), warnaDaun]); }
  return gabungV(L); };
/* cemara: batang + 6 tingkat rok kerucut terkulai ber-noise, gelap di dalam */
const cemaraHalusG = (seed = 4, warnaDaun = '#1F2E22') => { const L = [[new THREE.CylinderGeometry(.1, .2, 2.0, 8), M4().makeTranslation(0, 1.0, 0), '#2A2018']];
  for (let k = 0; k < 6; k++) { const u = k / 5, R = lerp(2.3, .5, u), y0 = 1.3 + k * 1.05, g = new THREE.ConeGeometry(R, 1.9 - u * .5, 22, 4, true), p = g.attributes.position, K = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rr = Math.hypot(x, z), a = Math.atan2(z, x), j = fbm3(Math.cos(a) * 2 + k + seed, y * 2, Math.sin(a) * 2) - .5;
      const tepi = rr / R; p.setXYZ(i, x * (1 + j * .5), y - tepi * tepi * .35 + j * .25, z * (1 + j * .5)); const kk = .5 + .55 * tepi * (.7 + .3 * (j + .5)); K.set([kk, kk, kk], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.computeVertexNormals(); L.push([g, M4().makeTranslation(0, y0 + .9, 0), warnaDaun]); }
  return gabungV(L); };
/* rumpun rumput halus: banyak bilah tipis melengkung, pangkal gelap → ujung terang */
const rumpunHalusG = ({n = 20, tinggi = [.12, .3], lebar = .009, warna = ['#3E5A26', '#5E7E34', '#8A9450'], seed = 5} = {}) => { const r = rng(seed), L = [];
  for (let k = 0; k < n; k++) { const hh = tinggi[0] + r() * (tinggi[1] - tinggi[0]), g = new THREE.PlaneGeometry(lebar, hh, 1, 4); g.translate(0, hh / 2, 0);
    const p = g.attributes.position, K = new Float32Array(p.count * 3), lk = .03 + r() * .09;
    for (let i = 0; i < p.count; i++) { const u = p.getY(i) / hh; p.setX(i, p.getX(i) * (1 - u * .92)); p.setZ(i, u * u * lk); const c = .45 + .75 * u; K.set([c, c, c * .9], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(K, 3)); const a = r() * 6.283, d = Math.pow(r(), .7) * .07;
    L.push([g, M4().makeTranslation(Math.cos(a) * d, 0, Math.sin(a) * d).multiply(M4().makeRotationY(r() * 6.283)).multiply(M4().makeRotationX((r() - .5) * .3)), warna[Math.floor(r() * warna.length)]]); }
  return gabungV(L); };
