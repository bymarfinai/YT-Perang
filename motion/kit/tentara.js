/* Tentara stok (Tripo, engine/pasukan-perang.js) di jalur motion. Paketnya dibuat tools/tripo/panggang-tokoh.cjs dari motion/episodes/<EP>/tentara.json,
   jadi kaki, tangan di senapan, dan anti-tembus sudah beres; di sini tinggal diputar. Semua hanya bergantung pada t.
     const A = tentara('a1', {induk, tinggi: 1.76, senapan: true});       // boleh banyak salinan dari orang yang sama (bentuk & tekstur dipakai bersama)
     A.pose('runduk', detik, {x, z, y, ry, laju, raut: 'takut', lirik: -1|0|1 (1 = mulut bicara, jangan untuk muka takut), campur: ['duduk', detik2, 0..1], tengok: [kiri/kanan, bawah]});   // panggil tiap frame; A.sembunyi()
     A.jalan('jalan', detik, {x, z, ry, mulai: detikAwal})  → berjalan lurus dari (x, z), telapak tidak selip;  A.maju('jalan', detik) → jarak tempuh untuk jalur sendiri;  A.tulang('RightHand', v) → posisi dunia
     A.kepala(false) → kepala disembunyikan (kamera dari matanya sendiri), A.kepala(true) → kembali. Ukuran tulang terkunci, tidak bisa diubah kode episode.
     TENTARA_LAJU('a1','jalan') → meter/detik klip itu */
const _TD = window.__TENTARA || {}, _TB = {}, _bk = (s, K) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new K(u.buffer); };
const TENTARA_LAJU = (id, klip) => _TD[id].klip[klip].laju;
function _paketTentara(id) { if (_TB[id]) return _TB[id]; const d = _TD[id]; if (!d) throw new Error('tentara belum dipanggang: ' + id);
  const tek = (src, flip) => { const t = new THREE.Texture(); t.encoding = THREE.sRGBEncoding; t.flipY = flip; t.anisotropy = 4; FORMA_ANTRE.push(new Promise(ok => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; ok(); }; im.onerror = ok; im.src = src; })); return t; };
  const geo = q => { const g = new THREE.BufferGeometry(), P = _bk(q.p, Int16Array), F = new Float32Array(P.length); for (let i = 0; i < P.length; i++) F[i] = P[i] * 1e-4; g.setAttribute('position', new THREE.BufferAttribute(F, 3)); const NR = _bk(q.nr, Int8Array); for (let i = 0; i < NR.length; i += 3) if (!NR[i] && !NR[i + 1] && !NR[i + 2]) NR[i + 1] = 127;   /* normal kosong = NaN = kotak hitam di layar */ g.setAttribute('normal', new THREE.BufferAttribute(NR, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(_bk(q.uv, Uint16Array), 2, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(_bk(q.j, Uint8Array), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(_bk(q.b, Uint8Array), 4, true)); if (q.c) { const c = _bk(q.c, Uint8Array), f = new Float32Array(c.length), w = new THREE.Color(); for (let i = 0; i < c.length; i += 3) { w.setRGB(c[i] / 255, c[i + 1] / 255, c[i + 2] / 255).convertSRGBToLinear(); f.set([w.r, w.g, w.b], i); } g.setAttribute('color', new THREE.BufferAttribute(f, 3)); }
    if (q.ks) g.setAttribute('aKas', new THREE.BufferAttribute(_bk(q.ks, Uint8Array), 1, true));
    g.setIndex(new THREE.BufferAttribute(_bk(q.i, q.i32 ? Uint32Array : Uint16Array), 1)); return g; };
  const rinci = !!d.badan.nor, tekL = src => { const t = tek(src, d.badan.flip); t.encoding = THREE.LinearEncoding; return t; };
  const mat = o => { const m = new THREE.MeshStandardMaterial(Object.assign({roughness: .88, metalness: 0, skinning: true, side: THREE.DoubleSide}, o)); if (rinci) _rinci(m, !!o.vertexColors); if (typeof kabutkan === 'function') kabutkan(m); return m; };
  const inv = []; for (let i = 0; i < d.inv.length; i += 16) inv.push(new THREE.Matrix4().fromArray(d.inv, i));
  const klip = {}; for (const k in d.klip) klip[k] = Object.assign({}, d.klip[k], {p: _bk(d.klip[k].p, Int16Array), q: _bk(d.klip[k].q, Int16Array)});
  return _TB[id] = {d, inv, klip, badan: geo(d.badan), polos: geo(d.polos), muka: geo(d.muka), mB: (() => { const t = tek(d.badan.map, d.badan.flip); return mat(Object.assign({map: t, emissiveMap: t, emissive: new THREE.Color(1, .80, .62), emissiveIntensity: .11}, rinci ? {normalMap: tekL(d.badan.nor), roughnessMap: tekL(d.badan.kas), normalScale: new THREE.Vector2(1, -1)} : {})); })(), mP: mat({vertexColors: true}), tM: d.muka.map}; }
/* Ukuran tulang DIKUNCI (user, 27 Des 2026: "ukuran tokoh yaa harusnya gak berubah"). Yang boleh hanya menyembunyikan (< .01, mis. kepala untuk bidikan dari mata pelakunya) dan kembali;
   nilai lain diabaikan dan selalu kembali ke ukuran aslinya. Asalnya: 055, kepala dan leher Smith menyusut ke 57% karena dikembalikan ke 1, padahal aslinya 1,75. */
function _kunciUkuran(s, asli) { const pas = v => { const k = v < .01 ? v : asli; s.x = s.y = s.z = k; return s; }; s.setScalar = pas; s.set = x => pas(x); s.copy = q => pas(q.x); s.multiplyScalar = s.multiply = s.lerp = () => s; }
/* Kain rinci (hanya kalau paketnya dipanggang dengan kainRinci): anyaman kain dihitung di sini dari letak titik di pose istirahat, jadi menempel di baju dan tidak menambah ukuran berkas.
   Memudar sendiri kalau orangnya jauh. TENTARA_RINCI.anyam = kuatnya (0 = mati), .rapat = benang per meter. */
const TENTARA_RINCI = {anyam: {value: 1}, rapat: {value: 440}};
function _rinci(m, polos) { m.roughness = polos ? .88 : 1; m.onBeforeCompile = sh => { sh.uniforms.uAny = TENTARA_RINCI.anyam; sh.uniforms.uRpt = TENTARA_RINCI.rapat;
    sh.vertexShader = (polos ? 'attribute float aKas;varying float vKas;' : '') + 'varying vec3 vIst;varying vec3 vIsN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvIst=position;vIsN=normal;' + (polos ? 'vKas=aKas;' : ''));
    sh.fragmentShader = (polos ? 'varying float vKas;' : '') + `varying vec3 vIst;varying vec3 vIsN;uniform float uAny,uRpt;
vec2 anyam2(vec2 p){p*=uRpt*3.14159265;float a=cos(p.x+p.y)*.6,b=cos(p.x-p.y)*.4;return vec2(a+b,a-b);}
vec3 anyam(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec2 a=anyam2(p.zy)*w.x,b=anyam2(p.xz)*w.y,c=anyam2(p.xy)*w.z;return vec3(b.x+c.x,a.y+c.y,a.x+b.y);}
` + sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>' + (polos ? '\nroughnessFactor=vKas;' : ''))
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{float kn=uAny*smoothstep(.84,.89,roughnessFactor),fw=max(length(dFdx(vIst)),length(dFdy(vIst)))*uRpt;kn*=1.-smoothstep(.25,.58,fw);
 if(kn>.001){vec3 g=anyam(vIst,normalize(vIsN))*.13*kn,sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;
  normal=normalize(abs(dt)*normal-sign(dt)*(dot(g,dFdx(vIst))*r1+dot(g,dFdy(vIst))*r2));}}`); };
  m.customProgramCacheKey = () => 'tentara-rinci-' + (polos ? 1 : 0); return m; }
const _te = new THREE.Euler(), _tp = new THREE.Vector3(), _tq = new THREE.Quaternion(), _tr = new THREE.Quaternion(), _ts = new THREE.Vector3();
function tentara(id, o = {}) { const K = _paketTentara(id), d = K.d, nt = d.tl.length, root = new THREE.Group(), tulang = d.tl.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.scale.setScalar(d.skala[i]); _kunciUkuran(b.scale, d.skala[i]); root.add(b); return b; });
  root.scale.setScalar((o.tinggi || 1.76) / 1.76); root.visible = false; (o.induk || DUNIA).add(root); const sk = new THREE.Skeleton(tulang, K.inv);
  /* muka: tekstur sendiri per orang supaya ekspresi bisa beda (geser uv, gambarnya sama) */
  if (!K.imM) { K.imM = new THREE.Texture(); FORMA_ANTRE.push(new Promise(ok => { const im = new Image(); im.onload = () => { K.imM.image = im; (K.tMs || []).forEach(t => { t.image = im; t.needsUpdate = true; }); ok(); }; im.onerror = ok; im.src = K.tM; })); }
  const tM = new THREE.Texture(); tM.encoding = THREE.sRGBEncoding; tM.repeat.set(1 / d.muka.u, 1 / d.muka.expr.length); (K.tMs = K.tMs || []).push(tM);
  const mM = new THREE.MeshStandardMaterial({map: tM, transparent: true, depthWrite: false, roughness: .9, skinning: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}); if (typeof kabutkan === 'function') kabutkan(mM);
  for (const [g, m] of [[K.badan, K.mB], [K.polos, K.mP], [K.muka, mM]]) { const x = new THREE.SkinnedMesh(g, m); x.bind(sk, new THREE.Matrix4()); x.frustumCulled = false; x.castShadow = m !== mM; x.receiveShadow = true; if (m === mM) x.renderOrder = 2; root.add(x); }
  /* senapan: ruang SN galeri (asal = gagang, +y laras, +z atas), satuan meter */
  const SN = new THREE.Group(); root.add(SN); SN.visible = false; if (o.senapan !== false && d.klip && Object.values(d.klip).some(k => k.sn)) { const k = typeof o.senapan === 'string' ? o.senapan : 'senapan-tripo', r = formaAktor(k, {induk: SN, kotor: 0}); if (k === 'senapan-tripo') { r.scale.setScalar(1.12); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(0, .28, -.0896); } else r.quaternion.set(0, Math.SQRT1_2, Math.SQRT1_2, 0); }
  const benih = id.charCodeAt(1) * 7.3 + (o.benih || 0) * 3.1, ambil = (k, tt) => { const c = K.klip[k]; if (!c) throw new Error('klip ' + k + ' tidak dipanggang untuk ' + id); let f = tt * c.fps; if (c.siklus) f = (f % c.n + c.n) % c.n; else if (c.tenang && f > 0) { const N = c.n - 1.0001, e = Math.min(.18 * c.fps, N * .2), x = f % (2 * N), y = x > N ? 2 * N - x : x, h = q => q >= e ? q : e / 2 + q * q / (2 * e); f = f < N - e ? f : N - h(N - Math.max(h(y), 0)); f = Math.max(0, Math.min(N, f)); }   /* klip tenang diputar bolak-balik (dibelokkan halus): tokoh tidak beku sesudah klipnya habis */
    else f = Math.max(0, Math.min(c.n - 1.0001, f)); const a = Math.floor(f), b = c.siklus ? (a + 1) % c.n : Math.min(c.n - 1, a + 1); return [c, a, b, f - a]; };
  const baca = ([c, a, b, u], j, p, q) => { const nb = nt + 1, i = (a * nb + j), l = (b * nb + j); p.set(c.p[i * 3] + (c.p[l * 3] - c.p[i * 3]) * u, c.p[i * 3 + 1] + (c.p[l * 3 + 1] - c.p[i * 3 + 1]) * u, c.p[i * 3 + 2] + (c.p[l * 3 + 2] - c.p[i * 3 + 2]) * u).multiplyScalar(1e-4);
    q.set(c.q[i * 4], c.q[i * 4 + 1], c.q[i * 4 + 2], c.q[i * 4 + 3]).normalize(); _tr.set(c.q[l * 4], c.q[l * 4 + 1], c.q[l * 4 + 2], c.q[l * 4 + 3]).normalize(); q.slerp(_tr, u); };
  const pA = new THREE.Vector3(), qA = new THREE.Quaternion();
  root.userData.ukuran = root.scale.x;
  const A = {id, root, senapan: SN, kepala(ada) { ['Neck', 'Head', 'HeadTop_End'].forEach(n => { const b = tulang[d.tl.indexOf(n)]; if (b) b.scale.setScalar(ada ? 1 : .001); }); return A; }, klip: K.klip, sembunyi() { root.visible = false; }, tulang(n, v) { root.updateMatrixWorld(true); return tulang[d.tl.indexOf(n)].getWorldPosition(v || new THREE.Vector3()); },
    pose(k, tt, p = {}) { const F = ambil(k, tt), G = p.campur && p.campur[2] > 0 ? ambil(p.campur[0], p.campur[1]) : null, w = G ? p.campur[2] : 0; root.visible = true; root.userData.klip = w > .5 ? p.campur[0] : k; const x = p.x || 0, z = p.z || 0; root.position.set(x, p.y !== undefined ? p.y : TANAH(x, z), z); root.rotation.set(p.condong || 0, p.ry || 0, 0, 'YXZ');
      for (let j = 0; j <= nt; j++) { const b = j < nt ? tulang[j] : SN; baca(F, j, b.position, b.quaternion); if (G) { baca(G, j, pA, qA); b.position.lerp(pA, w); b.quaternion.slerp(qA, w); } } SN.visible = !!(w > .5 ? G[0] : F[0]).sn;
      { const c = F[0], hd = tulang[d.tl.indexOf('Head')], T = T_NOW * .55 + benih, L = p.tengok || (c.tenang && !c.sn && w < .5 ? [.11 * Math.sin(T) + .07 * Math.sin(T * 2.3 + 1), .05 * Math.sin(T * 1.4 + 2)] : null); if (hd && L) { _tr.setFromEuler(_te.set(L[1], L[0], 0, 'YXZ')); hd.quaternion.premultiply(_tr); } }   /* kepala hidup: lirikan kecil untuk klip tenang; p.tengok = [kiri/kanan, bawah] (radian) menimpanya */
      if (p.raut && d.muka.expr.indexOf(p.raut) < 0) throw new Error('raut ' + p.raut + ' tidak dipanggang untuk ' + id);
      const e = p.raut ? d.muka.expr.indexOf(p.raut) : (w > .5 ? G[0] : F[0]).ex, t = T_NOW + benih, s = Math.floor(t / 2.9), kd = t - s * 2.9 - .4 - 1.9 * hash(s + 11), u = kd > 0 && kd < .13 ? 1 : p.lirik < 0 ? 2 : p.lirik > 0 ? 3 : 0; tM.offset.set(u / d.muka.u, 1 - (e + 1) / d.muka.expr.length); return A; },
    /* jarak tempuh (m) klip siklus pada detik tt: pakai ini untuk posisi, telapak yang menapak tidak selip walau geraknya tersendat (pincang, lesu) */
    maju(k, tt) { const c = K.klip[k], f = tt * c.fps, n = Math.floor(f / c.n), r = f - n * c.n, a = Math.floor(r); return (n * c.maju[c.n] + c.maju[a] + (c.maju[Math.min(c.n, a + 1)] - c.maju[a]) * (r - a)) * root.scale.x; },
    jalan(k, tt, p) { const d = A.maju(k, tt) - A.maju(k, p.mulai || 0), r = p.ry || 0; return A.pose(k, tt, Object.assign({}, p, {x: p.x + Math.sin(r) * d, z: p.z + Math.cos(r) * d})); }};
  return A; }
