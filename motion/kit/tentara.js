/* Tentara stok (Tripo, engine/pasukan-perang.js) di jalur motion. Paketnya dibuat tools/tripo/panggang-tokoh.cjs dari motion/episodes/<EP>/tentara.json,
   jadi kaki, tangan di senapan, dan anti-tembus sudah beres; di sini tinggal diputar. Semua hanya bergantung pada t.
     const A = tentara('a1', {induk, tinggi: 1.76, senapan: true});       // boleh banyak salinan dari orang yang sama (bentuk & tekstur dipakai bersama)
     A.pose('runduk', detik, {x, z, y, ry, laju, raut: 'takut', lirik: -1|0|1 (1 = mulut bicara, jangan untuk muka takut), campur: ['duduk', detik2, 0..1], tengok: [kiri/kanan, bawah]});   // panggil tiap frame; A.sembunyi()
     muka hidup ("mukaHidup": true di tentara.json): raut boleh jadwal [[detik T_NOW, 'neutral'], [detik, 'shock'], …] → berpindah halus (mata dulu, alis, lalu mulut); nama tunggal yang diganti lewat `t > 3 ? 'takut' : 'stern'` tetap melompat.
       Dengan campur dan tanpa raut, ekspresi dua klipnya ikut bercampur. bicara: true (suku kata otomatis) atau 0..1 (dari suara); lirik jadi -1..1 halus, dan kalau kosong matanya bergerak sendiri.
     sendi bantu ("sendiBantu": true di tentara.json): tulang puntir dan koreksi, dihitung sendiri tiap gambar; tidak ada yang perlu ditulis di adegan.
     lampu tepi ("lampuTepi": true di tentara.json, atau tentara(id, {tepi: true | {kuat: 0..2, sisi: -1|0|1, warna: '#…'}})): garis cahaya tipis di pinggir badan dan senapan; warna dan sisinya ikut langit dan matahari adegan. pose(…, {tepi: 0..2 | {kuat, sisi, warna}}) = khusus frame itu, mis. {warna: '#ffb868'} di ruangan berlampu kuning.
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
  const mat = (o, H) => { const m = new THREE.MeshStandardMaterial(Object.assign({roughness: .88, metalness: 0, skinning: true, side: THREE.DoubleSide}, o)); if (rinci) _rinci(m, !!o.vertexColors); if (H) _lentur(m, H); if (typeof kabutkan === 'function') kabutkan(m); return m; };
  const inv = []; for (let i = 0; i < d.inv.length; i += 16) inv.push(new THREE.Matrix4().fromArray(d.inv, i));
  const klip = {}; for (const k in d.klip) klip[k] = Object.assign({}, d.klip[k], {p: _bk(d.klip[k].p, Int16Array), q: _bk(d.klip[k].q, Int16Array)});
  const tB = tek(d.badan.map, d.badan.flip), oB = Object.assign({map: tB, emissiveMap: tB, emissive: new THREE.Color(1, .80, .62), emissiveIntensity: .11}, rinci ? {normalMap: tekL(d.badan.nor), roughnessMap: tekL(d.badan.kas), normalScale: new THREE.Vector2(1, -1)} : {});
  /* sendi bantu ("sendiBantu": true di tentara.json): tulang puntir dan koreksi di belakang tulang asli; userData.induk = tulang asli tempat tiap tulang bantu menempel, untuk alat ukur */
  const bantu = d.bantu ? window.YTSendiBantu.rancang(THREE, d.tl, inv) : null, induk = bantu ? window.YTSendiBantu.induk(bantu) : null, geoB = q => { const g = geo(q); if (induk) g.userData.induk = induk; return g; };
  return _TB[id] = {d, inv, bantu, klip, badan: geoB(d.badan), polos: geoB(d.polos), muka: geo(d.muka), mat, oB, mB: d.muka.hidup ? null : mat(oB), mP: d.muka.hidup ? null : mat({vertexColors: true}), tM: d.muka.map}; }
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
/* Muka hidup (hanya kalau paketnya dipanggang dengan mukaHidup): rahang turun, pipi naik, dan alis menonjol mengikuti ekspresi. Satu rumus untuk kulit, gambar muka, janggut, kacamata, dan tali helm,
   arahnya dihitung dari letak (bukan dari permukaan masing-masing), jadi semuanya bergeser bersama dan tidak saling tembus. Hanya titik yang ikut tulang kepala; tengkorak, topi, dan belakang kepala diam. Semua ukuran dalam cm. */
function _lentur(m, H, maju) { const l = m.onBeforeCompile, kunci = Object.prototype.hasOwnProperty.call(m, 'customProgramCacheKey') ? m.customProgramCacheKey() : 'polos'; m.onBeforeCompile = (sh, R) => { l.call(m, sh, R); Object.assign(sh.uniforms, H);
    sh.vertexShader = `uniform vec4 uMk;uniform vec3 uMul,uPip,uAls;uniform float uMcm,uMkp;
vec3 lentur(vec3 p,float w){vec3 q=(p-uMul)/uMcm,a=vec3(abs(p.x),p.yz),n=normalize(vec3(q.x,0.,max(q.z+13.,1.)));float j=uMk.x*smoothstep(2.,-3.5,q.y)*smoothstep(-15.,-2.,q.z);vec3 d=vec3(-.045*q.x*j,-1.8*j,-.4*j);
 vec3 c=(a-uPip)/uMcm;float g=exp(-dot(c,c)/15.);d+=uMk.y*g*(n*1.15+vec3(0.,.8,0.));
 c=(a-uAls)/uMcm;c.y-=uMk.z*.5;g=exp(-(c.x*c.x/16.+c.y*c.y/6.+c.z*c.z/16.));d+=g*(n*.6*min(1.,abs(uMk.z)*.5+uMk.w)+vec3(0.,uMk.z*.42,0.));
 c=(p-vec3(0.,uAls.y,uAls.z))/uMcm;c.y+=1.;g=exp(-(c.x*c.x/6.+c.y*c.y/6.+c.z*c.z/30.));d+=n*g*.55*uMk.w;return p+d*uMcm*w;}
` + sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
float mkW=dot(skinWeight,vec4(equal(skinIndex,vec4(uMkp))));vec3 mkP=position;if(mkW>.01){vec3 mkN=normalize(objectNormal),mkA=normalize(abs(mkN.y)<.9?cross(mkN,vec3(0.,1.,0.)):cross(mkN,vec3(1.,0.,0.))),mkB=cross(mkN,mkA);float mkE=.3*uMcm;
 mkP=lentur(position,mkW);objectNormal=normalize(cross(lentur(position+mkA*mkE,mkW)-mkP,lentur(position+mkB*mkE,mkW)-mkP));}`).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=mkP;')
      /* gambar muka jaringnya lebih halus dari kepala: dihitung 0,25 cm lebih dekat ke kamera (letaknya tidak bergeser), supaya kulit yang menonjol tidak menutupinya */
      .replace('#include <project_vertex>', '#include <project_vertex>' + (maju ? '\n{vec4 q=projectionMatrix*(mvPosition+vec4(0.,0.,.0025,0.));gl_Position.z=q.z/q.w*gl_Position.w;}' : '')); };
  m.customProgramCacheKey = () => 'tentara-hidup-' + (maju ? 'muka-' : '') + kunci; return m; }
/* Lampu tepi (hanya kalau dinyalakan): garis cahaya di pinggir badan yang membelakangi matahari, seperti lampu ketiga di studio foto, supaya tokoh lepas dari latar gelap. Dihitung di bahan tokohnya sendiri:
   tidak menambah lampu adegan, tidak menyinari benda lain, dan ikut tertutup kabut. Warnanya dari cakrawala dan matahari PALET (uniform yang sama, jadi selalu suasana frame itu); matahari di belakang tokoh = tepi di sisi matahari;
   matahari tepat di atas atau depan = tipis di dua sisi. TENTARA_TEPI.kuat = pengali semua orang (0 = mati). */
const TENTARA_TEPI = {kuat: {value: 1}, matahari: {value: new THREE.Vector3(.5, .5, .5)}, langit: {value: new THREE.Color(.5, .5, .5)}, sinar: {value: new THREE.Color(1, 1, 1)}};
const _tepiO = o => typeof o === 'object' ? o : {kuat: +o}, _tepiW = (v, w) => { if (w) { const c = new THREE.Color(w).convertSRGBToLinear(); v.set(c.r, c.g, c.b, 1); } else v.set(0, 0, 0, 0); return v; };
const _tepiU = o => { o = _tepiO(o); const uk = typeof UK !== 'undefined' && UK.uSun, ul = typeof UL !== 'undefined' && UL.uHor;
  return {uTpS: uk ? UK.uSun : TENTARA_TEPI.matahari, uTpH: ul ? UL.uHor : TENTARA_TEPI.langit, uTpM: ul ? UL.uSunC : TENTARA_TEPI.sinar, uTpG: TENTARA_TEPI.kuat, uTpK: {value: o.kuat ?? 1}, uTpX: {value: o.sisi ?? 9}, uTpW: {value: _tepiW(new THREE.Vector4(), o.warna)}, asal: o}; };
function _tepi(m, T) { const l = m.onBeforeCompile, kunci = Object.prototype.hasOwnProperty.call(m, 'customProgramCacheKey') ? m.customProgramCacheKey() : l.toString(); m.onBeforeCompile = (sh, R) => { l.call(m, sh, R); for (const k in T) if (k !== 'asal') sh.uniforms[k] = T[k];
    sh.fragmentShader = 'uniform vec3 uTpS,uTpH,uTpM;uniform vec4 uTpW;uniform float uTpG,uTpK,uTpX;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{vec3 tpN=geometryNormal,tpV=normalize(vViewPosition),tpL=(viewMatrix*vec4(uTpS,0.)).xyz;
 float tpX=uTpX<2.?uTpX:clamp(-tpL.x*2.2,-1.,1.)*mix(1.,-1.,smoothstep(-.15,-.55,tpL.z)),tpD=abs(tpX);
 float tpQ=dot(tpN,tpV),tpE=smoothstep(.55,.92,1.-clamp(tpQ,0.,1.));tpE*=gl_FrontFacing?smoothstep(-.3,0.,tpQ)*(1.-smoothstep(.3,.8,fwidth(tpQ)*2.5)):0.;   /* sisi dalam baju dan lipatan setipis satu titik layar dilewati: kalau tidak, muncul garis putus-putus */
 float tpA=mix(abs(tpN.x)*.6,tpN.x*sign(tpX),tpD)*.85+tpN.y*.5;
 tpE*=1.-.65*smoothstep(.72,.97,abs(dot(tpN,viewMatrix[1].xyz)));   /* pinggiran topi dan bahu yang datar jangan menyala penuh */
 vec3 tpC=mix(uTpH/max(max(uTpH.r,max(uTpH.g,uTpH.b)),1e-3),uTpM/max(max(uTpM.r,max(uTpM.g,uTpM.b)),1e-3),.5);tpC=mix(mix(tpC,vec3(1.),.2),uTpW.rgb,uTpW.a);
 totalEmissiveRadiance+=tpC*(.4+.6*sqrt(max(diffuseColor.rgb,0.)))*tpE*smoothstep(.05,.75,tpA)*(.8-.25*min(dot(uTpH,vec3(.3333)),1.))*uTpG*uTpK;}`); };
  m.customProgramCacheKey = () => 'tentara-tepi-' + kunci; return m; }
const _bicara = t => { const s = .5 + .5 * Math.sin(t * 25.7), j = .5 + .5 * Math.sin(t * 5.3 + 1.2) * Math.sin(t * 2.1 + .4); return Math.max(0, Math.min(1, s * (.25 + .95 * j))); };   // suku kata ±4 per detik dengan jeda
const _te = new THREE.Euler(), _tp = new THREE.Vector3(), _tq = new THREE.Quaternion(), _tr = new THREE.Quaternion(), _ts = new THREE.Vector3();
function tentara(id, o = {}) { const K = _paketTentara(id), d = K.d, nt = d.tl.length, root = new THREE.Group(), tulang = d.tl.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.scale.setScalar(d.skala[i]); _kunciUkuran(b.scale, d.skala[i]); root.add(b); return b; });
  root.scale.setScalar((o.tinggi || 1.76) / 1.76); root.visible = false; (o.induk || DUNIA).add(root); const SB = K.bantu, TBn = SB ? SB.nama.map(n => { const b = new THREE.Bone(); b.name = n; b.matrixAutoUpdate = false; return b; }) : [], sk = new THREE.Skeleton(SB ? [...tulang, ...TBn] : tulang, SB ? [...K.inv, ...TBn.map(() => new THREE.Matrix4())] : K.inv);
  /* tulang bantu dihitung dari letak akhir tulang asli, sesudah campur, tengok, dan tangan raih.js; tidak ikut pohon tokoh, letaknya langsung di dunia */
  let arahB = null; if (SB) { const asli = root.updateMatrixWorld; root.updateMatrixWorld = function (f) { asli.call(root, f); if (!root.visible) return; window.YTSendiBantu.pose(SB, (i, m) => m.copy(tulang[i].matrixWorld), TBn, arahB); for (const b of TBn) { b.updateMatrix(); b.matrixWorld.copy(b.matrix); } }; }
  /* muka: tekstur sendiri per orang supaya ekspresi bisa beda (geser uv, gambarnya sama) */
  const HD = d.muka.hidup, mv = a => ({value: new THREE.Vector3().fromArray(a)}), UH = HD ? {uMk: {value: new THREE.Vector4()}, uMul: mv(HD.titik.mulut), uPip: mv(HD.titik.pipi), uAls: mv(HD.titik.alis), uMcm: {value: HD.cm}, uMkp: {value: HD.kepala}} : null;
  if (!HD && !K.imM) { K.imM = new THREE.Texture(); FORMA_ANTRE.push(new Promise(ok => { const im = new Image(); im.onload = () => { K.imM.image = im; (K.tMs || []).forEach(t => { t.image = im; t.needsUpdate = true; }); ok(); }; im.onerror = ok; im.src = K.tM; })); }
  let tM, F2 = null; if (HD) { const Z = YTMukaTripo.UKURAN, cv = document.createElement('canvas'); cv.width = Z.W * 4; cv.height = Z.H * 4; tM = new THREE.CanvasTexture(cv); tM.encoding = THREE.sRGBEncoding; tM.anisotropy = 4;
    F2 = YTMukaTripo.pelukis({cv, wj: HD.wj, alis: HD.alis, hidup: true, benih: (id.charCodeAt(1) || id.charCodeAt(0)) * 7.3 + (o.benih || 0) * 3.1, sudah: () => { tM.needsUpdate = true; }}); }
  else { tM = new THREE.Texture(); tM.encoding = THREE.sRGBEncoding; tM.repeat.set(1 / d.muka.u, 1 / d.muka.expr.length); (K.tMs = K.tMs || []).push(tM); }
  const TP = o.tepi ?? d.tepi ? _tepiU(o.tepi ?? d.tepi) : null, kulit = (w, bersama) => { const m = HD ? K.mat(w, UH) : TP ? K.mat(w) : bersama; return TP ? _tepi(m, TP) : m; };
  const mM = new THREE.MeshStandardMaterial({map: tM, transparent: true, depthWrite: false, roughness: .9, skinning: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}); if (HD) _lentur(mM, UH, true); if (typeof kabutkan === 'function') kabutkan(mM);
  for (const [g, m] of [[K.badan, kulit(K.oB, K.mB)], [K.polos, kulit({vertexColors: true}, K.mP)], [K.muka, mM]]) { const x = new THREE.SkinnedMesh(g, m); x.bind(sk, new THREE.Matrix4()); x.frustumCulled = false; x.castShadow = m !== mM; x.receiveShadow = true; if (m === mM) x.renderOrder = 2; root.add(x); }
  /* senapan: ruang SN galeri (asal = gagang, +y laras, +z atas), satuan meter */
  const SN = new THREE.Group(); root.add(SN); SN.visible = false; if (o.senapan !== false && d.klip && Object.values(d.klip).some(k => k.sn)) { const k = typeof o.senapan === 'string' ? o.senapan : 'senapan-tripo', r = formaAktor(k, {induk: SN, kotor: 0}); if (k === 'senapan-tripo') { r.scale.setScalar(1.12); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(0, .28, -.0896); } else r.quaternion.set(0, Math.SQRT1_2, Math.SQRT1_2, 0);
    if (TP) FORMA_ANTRE.push(GLB_SIAP.then(() => { const sudah = new Map(); r.traverse(x => { if (!x.isMesh || !x.material.isMeshStandardMaterial || x.material.transparent) return; const a = x.material; if (!sudah.has(a)) { const m = a.clone(); m.onBeforeCompile = a.onBeforeCompile; sudah.set(a, _tepi(m, TP)); } x.material = sudah.get(a); }); })); }
  const benih = (id.charCodeAt(1) || id.charCodeAt(0)) * 7.3 + (o.benih || 0) * 3.1, ambil = (k, tt) => { const c = K.klip[k]; if (!c) throw new Error('klip ' + k + ' tidak dipanggang untuk ' + id); let f = tt * c.fps; if (c.siklus) f = (f % c.n + c.n) % c.n; else if (c.tenang && f > 0) { const N = c.n - 1.0001, e = Math.min(.18 * c.fps, N * .2), x = f % (2 * N), y = x > N ? 2 * N - x : x, h = q => q >= e ? q : e / 2 + q * q / (2 * e); f = f < N - e ? f : N - h(N - Math.max(h(y), 0)); f = Math.max(0, Math.min(N, f)); }   /* klip tenang diputar bolak-balik (dibelokkan halus): tokoh tidak beku sesudah klipnya habis */
    else f = Math.max(0, Math.min(c.n - 1.0001, f)); const a = Math.floor(f), b = c.siklus ? (a + 1) % c.n : Math.min(c.n - 1, a + 1); return [c, a, b, f - a]; };
  const baca = ([c, a, b, u], j, p, q) => { const nb = nt + 1, i = (a * nb + j), l = (b * nb + j); p.set(c.p[i * 3] + (c.p[l * 3] - c.p[i * 3]) * u, c.p[i * 3 + 1] + (c.p[l * 3 + 1] - c.p[i * 3 + 1]) * u, c.p[i * 3 + 2] + (c.p[l * 3 + 2] - c.p[i * 3 + 2]) * u).multiplyScalar(1e-4);
    q.set(c.q[i * 4], c.q[i * 4 + 1], c.q[i * 4 + 2], c.q[i * 4 + 3]).normalize(); _tr.set(c.q[l * 4], c.q[l * 4 + 1], c.q[l * 4 + 2], c.q[l * 4 + 3]).normalize(); q.slerp(_tr, u); };
  const pA = new THREE.Vector3(), qA = new THREE.Quaternion();
  root.userData.ukuran = root.scale.x;
  const A = {id, root, senapan: SN, lentur: UH, kepala(ada) { ['Neck', 'Head', 'HeadTop_End'].forEach(n => { const b = tulang[d.tl.indexOf(n)]; if (b) b.scale.setScalar(ada ? 1 : .001); }); return A; }, klip: K.klip, sembunyi() { root.visible = false; }, tulang(n, v) { root.updateMatrixWorld(true); return tulang[d.tl.indexOf(n)].getWorldPosition(v || new THREE.Vector3()); },
    pose(k, tt, p = {}) { const F = ambil(k, tt), G = p.campur && p.campur[2] > 0 ? ambil(p.campur[0], p.campur[1]) : null, w = G ? p.campur[2] : 0; root.visible = true; if (TP) { const q = p.tepi === undefined ? TP.asal : Object.assign({}, TP.asal, _tepiO(p.tepi)); TP.uTpK.value = q.kuat ?? 1; TP.uTpX.value = q.sisi ?? 9; _tepiW(TP.uTpW.value, q.warna); } root.userData.klip = w > .5 ? p.campur[0] : k; const x = p.x || 0, z = p.z || 0; root.position.set(x, p.y !== undefined ? p.y : TANAH(x, z), z); root.rotation.set(p.condong || 0, p.ry || 0, 0, 'YXZ');
      for (let j = 0; j <= nt; j++) { const b = j < nt ? tulang[j] : SN; baca(F, j, b.position, b.quaternion); if (G) { baca(G, j, pA, qA); b.position.lerp(pA, w); b.quaternion.slerp(qA, w); } } SN.visible = !!(w > .5 ? G[0] : F[0]).sn;
      if (SB) { const jl = ([c, a, b, u]) => { const J = c.jalur || (c.jalur = window.YTSendiBantu.jalur(SB, c.n, (i, j, q) => { const l = (i * (nt + 1) + j) * 4; q.set(c.q[l], c.q[l + 1], c.q[l + 2], c.q[l + 3]).normalize(); })), np = SB.P.length; return no => J[a * np + no] + (b < a ? 0 : (J[b * np + no] - J[a * np + no]) * u); }, f = jl(F), g = G ? jl(G) : null; arahB = no => g ? f(no) + (g(no) - f(no)) * w : f(no); }
      { const c = F[0], hd = tulang[d.tl.indexOf('Head')], T = T_NOW * .55 + benih, L = p.tengok || (c.tenang && !c.sn && w < .5 ? [.11 * Math.sin(T) + .07 * Math.sin(T * 2.3 + 1), .05 * Math.sin(T * 1.4 + 2)] : null); if (hd && L) { _tr.setFromEuler(_te.set(L[1], L[0], 0, 'YXZ')); hd.quaternion.premultiply(_tr); } }   /* kepala hidup: lirikan kecil untuk klip tenang; p.tengok = [kiri/kanan, bawah] (radian) menimpanya */
      if (HD) { const nm = f => d.muka.expr[f[0].ex], cek = r => { if (!YTChars.MUKA[r]) throw new Error('raut ' + r + ' tidak dikenal (' + id + ')'); return r; }, r = p.raut, lk = p.lirik;
        const expr = Array.isArray(r) ? (r.forEach(x => cek(x[1])), r) : r ? cek(r) : G ? {campur: [nm(F), nm(G), w]} : nm(F), talk = p.bicara === true || (p.bicara === undefined && lk > 0) ? _bicara(T_NOW + benih) : +p.bicara || 0;
        const {M, naik} = F2.pose(T_NOW, {expr, talk, look: lk ? lk * .8 : undefined}), j = (x, a, b) => Math.max(a, Math.min(b, x)), gg = j(M.gigi, 0, 1), sn = j((M.sudut - .85) / .35, 0, 1), sd = j(-M.sudut / 1.5, 0, 1);
        UH.uMk.value.set(j((M.mo + talk * 16 * (1 - gg)) / 34, 0, 1.1) * (1 - .7 * gg), j(sn + .8 * M.jepit + .4 * gg - .5 * M.bulat - .3 * sd, -.6, 1.2), -naik / 5.6, j(M.bi / 12, 0, 1)); return A; }
      if (p.raut && d.muka.expr.indexOf(p.raut) < 0) throw new Error('raut ' + p.raut + ' tidak dipanggang untuk ' + id);
      const e = p.raut ? d.muka.expr.indexOf(p.raut) : (w > .5 ? G[0] : F[0]).ex, t = T_NOW + benih, s = Math.floor(t / 2.9), kd = t - s * 2.9 - .4 - 1.9 * hash(s + 11), u = kd > 0 && kd < .13 ? 1 : p.lirik < 0 ? 2 : p.lirik > 0 ? 3 : 0; tM.offset.set(u / d.muka.u, 1 - (e + 1) / d.muka.expr.length); return A; },
    /* jarak tempuh (m) klip siklus pada detik tt: pakai ini untuk posisi, telapak yang menapak tidak selip walau geraknya tersendat (pincang, lesu) */
    maju(k, tt) { const c = K.klip[k], f = tt * c.fps, n = Math.floor(f / c.n), r = f - n * c.n, a = Math.floor(r); return (n * c.maju[c.n] + c.maju[a] + (c.maju[Math.min(c.n, a + 1)] - c.maju[a]) * (r - a)) * root.scale.x; },
    jalan(k, tt, p) { const d = A.maju(k, tt) - A.maju(k, p.mulai || 0), r = p.ry || 0; return A.pose(k, tt, Object.assign({}, p, {x: p.x + Math.sin(r) * d, z: p.z + Math.cos(r) * d})); }};
  return A; }
