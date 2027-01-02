/* ============ [kit] CUACA (seri Opa Jenderal): hujan, petir, badai laut, debu dan badai pasir, permukaan basah, tetes di kaca ============
   Satu kekuatan 0..1 per cuaca, boleh berubah pelan di dalam adegan (gerimis .15, hujan .5, deras .8, badai 1). Semua fungsi dari t, aman diputar maju-mundur.
   Pasang SESUDAH kit langit, laut, alam, dan resep-suasana (yang dipakai saja; langit dan laut wajib ada karena PUF): penanda KIT cuaca.
     CUACA.alam(AL)                sekali, sesudah alam(): tanah ikut basah, genangan bercincin kena tetes hujan. JANGAN bersama saljuTanah(AL)
     const KC = CUACA.kaca({w, h, induk, pos, rot})            kaca jendela atau kokpit yang kena hujan (tetes menempel, mengalir). KC.visible seperti benda biasa
       atau CUACA.kaca({bentuk: mesh, sumbu: 'xy'|'zy'|'xz'})  memakai bentuk kaca yang sudah ada (melengkung)
     tiap frame di EP.dunia, SESUDAH PUF.awal(), WAJIB juga waktu cerah (tanpa isi = cuaca mati):
     CUACA.atur(t, {
       hujan: 0..1, basah: 0..1 (bawaan ikut hujan; 0 untuk ruang dalam), badai: 0..1 (ombak tinggi, buih tertiup, langit gelap), debu: 0..1 (.2 debu tipis … 1 badai pasir),
       petir: [[detik, km, arah, {kilatSaja: 1}], …]     km = jarak sambaran (.3 dekat … 8 jauh), arah = radian (0 = +z, PI/2 = +x). Adegan terang sekejap, bayangan jatuh dari arah sambaran.
                                                          Guntur: cuaca.py petir(C, detik, km). Dibatasi otomatis: paling banyak 3 kilatan per sambaran (mata penonton)
       angin: [x, z] m/dtk atau fungsi t → [x, z]        (bawaan [3, 1.5] dikali kekuatannya); hujan, debu, dan buih miring ke situ. AL.U.uAngin (pohon, rumput) ikut kalau CUACA.alam dipanggil
       geser: [x, y, z] m/dtk                             laju hujan tambahan kalau kendaraannya diam dan dunia yang lewat (kokpit, kabin truk)
       atap: [{o: benda, kotak: [x0, x1, z0, z1], y}]     daerah kering di bawah atap/kabin, ukuran di ruang lokal benda o (paling banyak 3)
       bidang: [{o: benda, kotak: [x0, x1, z0, z1], y}]   permukaan benda yang ikut kecipratan (atap tank, geladak)
       tanah: (x, z) => y                                 tinggi permukaan tempat tetes pecah (bawaan: laut kalau tampak, tanah alam, lalu TANAH)
       pandang: meter                                     jarak pandang (bawaan dari kekuatannya: hujan deras ±170 m, badai pasir ±45 m)
       lampu: [[x, y, z, jari], …≤3]                      hujan dan debu tampak menyala di sekitar lampu (malam)
       tembok: {arah, jarak, lebar, tinggi, kuat}         dinding badai pasir yang datang dari jauh; ubah jarak menurut t
       lambat: 0..1                                       gerak lambat: garis hujan jadi butir (t yang dikirim juga harus t yang diperlambat)
     })
     CUACA.hempas(u, [x, y, z], [dx, dz], s)              ombak pecah di haluan, u = detik sejak pecah, s = lebar (m)      CUACA.tetes(t, [[x, y, z, jatuh m], …])  air menetes dari topi atau atap
     CUACA.kilat(t)                                       0..1 terang petir saat ini (untuk muka kaget, layar radar, dsb.)
   Warna langit, cahaya, dan kabut dihitung dari PALET adegan itu setiap frame, jadi resep suasana mana pun bisa diberi cuaca. Efek layar (bloom, grain, vignette, tilt-shift) tidak disentuh.
   Resep jadinya: resep-suasana.js 'gerimis-pagi', 'hujan-deras', 'badai-petir', 'badai-laut', 'badai-pasir' → CUACA.atur(t, {...RS.pakai(nama).cuaca, …}). Bunyi: motion/kit/cuaca.py. */
UK.uBasah = {value: 0};
/* permukaan basah untuk semua benda ber-kabut: warna menggelap, licin, dan memantulkan warna langit di sisi yang menghadap ke atas. uBasah 0 = persis seperti semula */
THREE.ShaderChunk.fog_pars_fragment = THREE.ShaderChunk.fog_pars_fragment.replace(/#endif\s*$/, 'uniform float uBasah;\n#endif');
THREE.ShaderChunk.normal_fragment_maps += `
#if defined(STANDARD) && defined(USE_FOG)
if(uBasah>0.){float ats=clamp((vec4(normal,0.)*viewMatrix).y*.6+.4,0.,1.),kb=uBasah*(.45+.55*ats),fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 diffuseColor.rgb*=mix(1.,.58,kb*smoothstep(.25,.85,roughnessFactor));
#ifdef DOUBLE_SIDED
 totalEmissiveRadiance+=uKw*.10*fr*kb*ats;
#else
 roughnessFactor=mix(roughnessFactor,max(.14,roughnessFactor*.34),kb*.9);totalEmissiveRadiance+=uKw*(.03+.55*fr)*kb*ats*.55;
#endif
}
#endif`;
const CUACA = (() => {
  const U = {uTc: {value: 0}, uHujan: {value: 0}, uBasahT: {value: 0}, uBadaiC: {value: 0}, uAnginC: {value: new THREE.Vector2(.9, .44)}, uCakram: {value: 8}, uKilat: {value: 0}, uKilatW: {value: C('#BFD2FF')}};
  const H = (i, n = 0) => { const s = Math.sin(i * 127.1 + n * 311.7 + 13.7) * 43758.5453; return s - Math.floor(s); }, st = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
  const ganti = (m, L, kunci, tambahU) => { const l = m.onBeforeCompile, kl = m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : () => ''; m.onBeforeCompile = (sh, R) => { if (l) l(sh, R); Object.assign(sh.uniforms, tambahU); for (const [a, b] of L) { if (!sh.fragmentShader.includes(a)) console.warn('cuaca: potongan shader tidak ketemu (' + kunci + ')', a.slice(0, 50)); sh.fragmentShader = sh.fragmentShader.replace(a, () => b); } }; m.customProgramCacheKey = () => 'cuaca-' + kunci + kl(); m.needsUpdate = true; };
  /* cincin tetes di muka air: tiga lapis kotak acak, tiap kotak satu tetes yang mekar lalu hilang */
  const GLSL_CINCIN = `float hC(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   vec2 cincin(vec2 p,float T){vec2 g=vec2(0.);for(int k=0;k<3;k++){float f=float(k);vec2 q=p*(3.2+f*1.7)+f*17.3,i=mod(floor(q),512.),c=fract(q)-.5;float h=hC(i+f*7.),w=T*(1.5+h*.7)+h*9.,u=fract(w),n=mod(floor(w),97.);
    vec2 d=c-(vec2(hC(i+n*1.3),hC(i.yx+n*2.1))-.5)*.42;float r=length(d),e=(r-u*.34)/.05;g+=d/max(r,.02)*sin(e*2.6)*exp(-e*e)*(1.-u)*(1.-smoothstep(.22,.30,r));}return g;}`;
  /* cakram matahari hilang di balik awan hujan */
  if (langitM.fragmentShader.includes('*8.;')) { langitM.fragmentShader = 'uniform float uCakram;' + langitM.fragmentShader.replace('*8.;', '*uCakram;'); langitM.uniforms.uCakram = U.uCakram; langitM.needsUpdate = true; }
  /* laut: cincin tetes di dekat kamera, permukaan jadi kasar, dan jalur buih memanjang menurut arah angin */
  { const m = LAUT.userData.M.material, L = [['void main(){if(uPotong', `uniform float uTc,uHujan,uBadaiC;uniform vec2 uAnginC;${GLSL_CINCIN}\n    void main(){if(uPotong`],
      ['vec3 N=normalize(vec3(-g.x,1.,-g.y));', 'if(uHujan>0.){g+=cincin(P*.8,uTc)*.9*min(uHujan*1.6,1.)*(1.-smoothstep(6.,38.,D));kasar+=.07*uHujan;}vec3 N=normalize(vec3(-g.x,1.,-g.y));'],
      ['vec4 K[3];', 'if(uBadaiC>0.){vec2 an=normalize(uAnginC);float sj=dot(P,an),ln=dot(P,vec2(-an.y,an.x))+r1.x*2.;float jl=texture2D(tBuih,vec2(ln/9.,sj/75.-uTc*.05)).r*.65+texture2D(tBuih,vec2(ln/3.1+.3,sj/34.-uTc*.09)).b*.5;tp=tp*(1.-uBadaiC*mix(.50,.95,smoothstep(40.,190.,D)))+uBadaiC*(smoothstep(.48,.90,jl)*(.30+.30*smoothstep(-1.,3.5,vH))+smoothstep(2.0,6.4,vH+(aw-.5)*4.)*.62)*(1.-.72*smoothstep(50.,260.,D));}\n     vec4 K[3];']];
    for (const [a, b] of L) { if (!m.fragmentShader.includes(a)) console.warn('cuaca: potongan laut tidak ketemu', a); m.fragmentShader = m.fragmentShader.replace(a, () => b); } Object.assign(m.uniforms, {uTc: U.uTc, uHujan: U.uHujan, uBadaiC: U.uBadaiC, uAnginC: U.uAnginC}); m.needsUpdate = true; }

  /* ---------- garis: butir air atau pasir di sekitar kamera, dihitung di GPU, posisinya berulang per kotak sehingga kamera boleh ke mana saja ---------- */
  const skala = new THREE.Vector2();
  const garis = (nama, n, o) => { const g = new THREE.InstancedBufferGeometry(), r = rng(o.benih), P = new Float32Array(n * 3), Q = new Float32Array(n * 3); for (let i = 0; i < n; i++) { P.set([r(), r(), r()], i * 3); Q.set([i / n, r(), i % 10 < o.dekat ? 0 : 1], i * 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iP', new THREE.InstancedBufferAttribute(P, 3)); g.setAttribute('iQ', new THREE.InstancedBufferAttribute(Q, 3));
    const u = {uK: {value: V3()}, uJalan: {value: V3()}, uLaju: {value: V3()}, uAnyam: {value: o.anyam || 0}, uTc: U.uTc, uKuat: {value: 0}, uBuka: {value: o.buka}, uTebal: {value: o.tebal}, uLayar: {value: new THREE.Vector2(540, 960)}, uW: {value: new THREE.Color()}, uA: {value: o.alfa}, uKilat: U.uKilat, uKilatW: U.uKilatW,
      uAtap: {value: [M4(), M4(), M4()]}, uAtapK: {value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()]}, uAtapY: {value: V3(-1e9, -1e9, -1e9)}, uLampu: {value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()]}};
    const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u, vertexShader: `attribute vec3 iP,iQ;uniform vec3 uK,uJalan,uLaju,uAtapY;uniform float uTc,uKuat,uBuka,uTebal,uAnyam;uniform vec2 uLayar;uniform mat4 uAtap[3];uniform vec4 uAtapK[3],uLampu[3];varying float vA,vS,vT,vN;
      bool kering(vec3 p){for(int i=0;i<3;i++){float y=i==0?uAtapY.x:i==1?uAtapY.y:uAtapY.z;if(y<-1e8)continue;vec3 q=(uAtap[i]*vec4(p,1.)).xyz;vec4 k=uAtapK[i];if(q.y<y&&q.x>k.x&&q.x<k.y&&q.z>k.z&&q.z<k.w)return true;}return false;}
      void main(){vec3 B=iQ.z<.5?${o.kotak1}:${o.kotak2};float c=.86+.28*iQ.y;vec3 p=iP*B+uJalan*c;p+=uAnyam*vec3(sin(uTc*2.1+iP.y*40.),sin(uTc*2.7+iP.x*50.)*.6,cos(uTc*1.9+iP.z*40.));p=mod(p-uK+B*.5,B)-B*.5+uK;vec3 e=p-uLaju*c*uBuka*(iQ.z<.5?1.:1.5);
       gl_Position=vec4(2.,2.,2.,1.);if(iQ.x>uKuat||kering(p))return;
       vec4 a=viewMatrix*vec4(p,1.),b=viewMatrix*vec4(e,1.);if(a.z>-.35||b.z>-.35)return;float j=-a.z;vec4 A=projectionMatrix*a,D=projectionMatrix*b;vec2 sa=A.xy/A.w*uLayar,sb=D.xy/D.w*uLayar,d=sb-sa;float pj=length(d);d=pj>.01?d/pj:vec2(0.,1.);
       float lb=uTebal*(iQ.z<.5?1.:2.2)*(.7+.6*iQ.y)*projectionMatrix[1][1]*uLayar.y/j,lm=max(lb,uLayar.y/960.*.62);vec4 q=mix(A,D,position.y);float pn=max(0.,1.2*lm-pj)*.5;
       q.xy+=(vec2(-d.y,d.x)*position.x*lm+d*(position.y*2.-1.)*pn)/uLayar*q.w;gl_Position=q;vS=position.x;vT=position.y;
       vA=min(lb/lm,1.)*smoothstep(.35,1.1,j)*(1.-smoothstep(B.x*.34,B.x*.49,length(p-uK)))*(iQ.z<.5?1.:.75);vN=0.;for(int i=0;i<3;i++)if(uLampu[i].w>0.){float s=length(p-uLampu[i].xyz)/uLampu[i].w;vN+=1.6*exp(-s*s*2.2);}}`,
      fragmentShader: `uniform vec3 uW,uKilatW;uniform float uA,uKilat;varying float vA,vS,vT,vN;void main(){float a=(1.-vS*vS)*smoothstep(0.,.25,vT)*smoothstep(1.,.55,vT)*vA*uA*(1.+.6*min(vN,1.));if(a<.004)discard;gl_FragColor=vec4(uW*(1.+vN)+uKilatW*uKilat*.8+vec3(1.,.85,.6)*vN*.35,min(a,1.));}`});
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 11; M.name = nama; M.visible = false; DUNIA.add(M); return {M, u, n}; };
  const HJ = garis('hujan', 15000, {benih: 71, dekat: 6, kotak1: 'vec3(15.,11.,15.)', kotak2: 'vec3(52.,26.,52.)', buka: .034, tebal: .0034, alfa: .52});
  const PS = garis('butir-debu', 9000, {benih: 83, dekat: 7, kotak1: 'vec3(14.,7.,14.)', kotak2: 'vec3(46.,14.,46.)', buka: .016, tebal: .0042, alfa: .75, anyam: .22});

  /* ---------- cipratan: tetes pecah di permukaan ---------- */
  const NC = 900, CP = (() => { const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); const A = new THREE.InstancedBufferAttribute(new Float32Array(NC * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(NC * 2), 2); [A, B].forEach(a => a.setUsage(THREE.DynamicDrawUsage)); g.setAttribute('iA', A); g.setAttribute('iB', B);
    const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: {uW: HJ.u.uW, uKilat: U.uKilat, uKilatW: U.uKilatW}, vertexShader: 'attribute vec4 iA;attribute vec2 iB;varying vec2 v;varying float vU,vH,vA;void main(){v=vec2(position.x*2.,position.y+.5);vU=iA.w;vH=iB.x;vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec4 c=viewMatrix*vec4(iA.xyz+R*position.x*iB.y*1.5+vec3(0.,(position.y+.38)*iB.y,0.),1.);vA=smoothstep(.3,1.,-c.z)*(1.-smoothstep(9.,17.,-c.z));gl_Position=projectionMatrix*c;}',
      fragmentShader: `uniform vec3 uW,uKilatW;uniform float uKilat;varying vec2 v;varying float vU,vH,vA;float h(float n){return fract(sin(n*91.7+vH*53.3)*4375.85);}void main(){float a=0.;vec2 p=vec2(v.x*.75,v.y-.12);for(int k=0;k<7;k++){float f=float(k),x=(h(f)-.5)*1.25,y=1.5+1.5*h(f+9.);vec2 d=p-vec2(x*vU,y*vU-3.1*vU*vU);a+=smoothstep(.055,.012,length(d))*step(0.,p.y+.03);}
       float r=length(vec2(p.x,p.y*4.2)),e=(r-.62*vU)/.07;a+=exp(-e*e)*.55*(1.-vU);a+=smoothstep(.16,.0,length(p-vec2(0.,.03)))*(1.-smoothstep(0.,.25,vU));a*=(1.-smoothstep(.65,1.,vU))*vA*.62;if(a<.01)discard;gl_FragColor=vec4(uW*1.08+uKilatW*uKilat*.7,min(a,.9));}`});
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 10; M.name = 'cipratan-hujan'; M.visible = false; DUNIA.add(M); return {M, g, A, B}; })();

  /* ---------- petir: garis patah bercabang, digambar menghadap kamera ---------- */
  const NP = 700, PT = (() => { const g = new THREE.BufferGeometry(), P = new THREE.BufferAttribute(new Float32Array(NP * 12), 3), S = new THREE.BufferAttribute(new Float32Array(NP * 8), 2); [P, S].forEach(a => a.setUsage(THREE.DynamicDrawUsage)); const I = []; for (let i = 0; i < NP; i++) I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); g.setAttribute('position', P); g.setAttribute('aS', S); g.setIndex(I);
    const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: {uK: {value: 1}}, vertexShader: 'attribute vec2 aS;varying vec2 v;void main(){v=aS;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.9999);}',
      fragmentShader: 'uniform float uK;varying vec2 v;void main(){float e=abs(v.x),a=v.y>1.5?pow(max(1.-e,0.),2.6)*.10*(v.y-2.):smoothstep(1.,.35,e)*v.y;gl_FragColor=vec4(mix(vec3(.45,.58,1.),vec3(1.),step(v.y,1.5))*a*uK*7.,1.);}'});
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 12; M.name = 'petir'; M.visible = false; DUNIA.add(M); return {M, g, P, S, u: m.uniforms}; })();
  const bentuk = {}, sambaran = b => { if (bentuk[b]) return bentuk[b]; const R = rng(Math.floor(b * 977) + 5), L = [];
    const patah = (a, z, kasar, n) => { let T = [a, z]; for (let k = 0; k < n; k++) { const N = [T[0]]; for (let i = 1; i < T.length; i++) { const p = T[i - 1], q = T[i], pj = Math.hypot(q[0] - p[0], q[1] - p[1]) * kasar; N.push([(p[0] + q[0]) / 2 + (R() - .5) * pj, (p[1] + q[1]) / 2 + (R() - .5) * pj * .5], q); } T = N; } return T; };
    const utama = patah([(R() - .5) * .3, 1], [0, 0], .42, 6); L.push([utama, 1]); for (let i = 0; i < 9; i++) { const k = 6 + Math.floor(R() * 46), p = utama[k], sd = R() < .5 ? -1 : 1, l = (.10 + .26 * R()) * (.4 + p[1]), c = patah(p, [p[0] + sd * l * (.5 + .6 * R()), p[1] - l * (.5 + .5 * R())], .5, 4); L.push([c, .42 + .2 * R()]); if (R() < .6) { const q = c[8]; L.push([patah(q, [q[0] + sd * l * .3 * R(), q[1] - l * .45], .5, 3), .25]); } }
    return bentuk[b] = L; };
  /* terang satu sambaran: paling banyak tiga kilatan, jarak antar kilatan > .13 dtk */
  const terang = u => u < 0 || u > 1.1 ? 0 : Math.max(Math.exp(-u / .075), u > .15 ? .8 * Math.exp(-(u - .15) / .09) : 0, u > .36 ? .38 * Math.exp(-(u - .36) / .17) : 0), kuatKm = km => 1 / (1 + (km / 1.7) ** 1.6);
  let kini = 0;

  /* ---------- warna ---------- */
  const lum = c => c.r * .30 + c.g * .59 + c.b * .11, _w = new THREE.Color(), kelabu = (c, k, gelap, biru = 1.08) => { const l = lum(c) * gelap; return c.lerp(_w.setRGB(l * .95, l, l * biru), k); }, coklat = (c, k, l) => c.lerp(_w.setRGB(l * 1.42, l * .93, l * .47), k);
  let anginMd = [3, 1.5], AL0 = null, awanTulis = null; const awanAsli = V3(), jalan = (f, t, q) => { if (typeof f !== 'function') { q.x += f[0] * t; if (f.length > 2) { q.y += f[1] * t; q.z += f[2] * t; } else q.z += f[1] * t; return q; } const n = Math.ceil(t / .1), d = t / Math.max(1, n); for (let i = 0; i < n; i++) jalan(f((i + .5) * d), d, q); return q; };
  const airAlam = (x, z) => { const {w, d, nx, nz, sel} = AL0.MD, i = Math.round((x - AL0.grup.position.x + w / 2) / sel), j = Math.round((z - AL0.grup.position.z + d / 2) / sel); return i < 0 || j < 0 || i > nx || j > nz ? -1e9 : AL0.AIR[j * (nx + 1) + i]; };
  const _v = V3(), _r = V3();

  function atur(t, o = {}) {
    const hj = clamp(o.hujan || 0), bd = clamp(o.badai || 0), db = clamp(o.debu || 0), bs = clamp(o.basah ?? st(0, .35, hj)), p = PALET[_pk], lampu = o.lampu || [], ada = Math.max(hj, bd, db);
    const ak = o.angin || (_ => { const k = db > 0 ? 3 + 9 * db : .4 + 1.6 * Math.max(hj, bd * 1.6); return [anginMd[0] * k * (db > 0 ? .33 : 1), anginMd[1] * k * (db > 0 ? .33 : 1)]; })(), an = typeof ak === 'function' ? ak(t) : ak, gs = o.geser || [0, 0, 0], gk = typeof gs === 'function' ? gs(t) : gs, la = Math.hypot(an[0], an[1]);
    U.uTc.value = t; U.uHujan.value = hj; U.uBasahT.value = bs; UK.uBasah.value = bs; U.uBadaiC.value = bd; U.uAnginC.value.set(an[0], an[1] || 1e-3); LAUTU.uBadai.value = bd;
    if (AL0) { if (!AL0._an) AL0._an = AL0.U.uAngin.value.clone(); if (ada > 0 && la > .01) AL0.U.uAngin.value.set(an[0] / la, an[1] / la, Math.max(AL0._an.z, Math.min(la / 3.2, 3.2))); else AL0.U.uAngin.value.copy(AL0._an); }
    /* petir yang paling terang sekarang */
    let f = 0, S0 = null; for (const s of o.petir || []) { const k = terang(t - s[0]) * kuatKm(s[1]); if (k > f) { f = k; S0 = s; } } if (f < .012) f = 0; kini = f; U.uKilat.value = f;
    /* langit, kabut, cahaya: dari palet adegan, lalu mendung, lalu debu, lalu kilat */
    const md = clamp(Math.max(st(0, .7, hj) * .94, st(0, .6, bd) * .96)), gl = 1 - .30 * md - .24 * Math.max(st(.4, 1, hj), st(.3, 1, bd)), zen = UL.uZen.value.copy(C(p.zen)), mid = UL.uMid.value.copy(C(p.mid)), hor = UL.uHor.value.copy(C(p.hor)), sun = UL.uSunC.value.copy(C(p.sun)), kb = UK.uKw.value.copy(C(p.kb)), ks = UK.uKs.value.copy(C(p.ks)).multiplyScalar(.9), lk = lum(hor);
    REN.shadowMap.autoUpdate = true;   // AL.pantul meninggalkannya mati; tanpa ini adegan tanpa alam sesudahnya memakai bayangan basi (AL.pantul dipanggil sesudah ini, jadi tidak terganggu)
    ARAH_MATAHARI.set(...p.arah).normalize(); matahari.color.copy(C(p.sun)); let sI = p.sI, hem = p.hem, isiK = p.isi, kd = p.kd, kh = p.kh ?? 10;
    if (md) { kelabu(zen, md, gl * .92, 1.16); kelabu(mid, md, gl * .84); kelabu(hor, md, gl * .74, 1.05); kelabu(kb, md, gl * .86, 1.05); kelabu(ks, md, gl * .80, 1.05); ks.lerp(kb, md * .8); kelabu(sun, md, .9); sun.multiplyScalar(1 - .86 * md); kelabu(matahari.color, md * .8, 1); sI *= 1 - .70 * md; hem *= 1 - .10 * md; isiK *= 1 - .25 * md; }
    if (db) { const k = st(0, .75, db); coklat(zen, k * .9, Math.max(lum(zen) * 1.25, lk * .24) * (1 - .25 * db)); coklat(mid, k * .95, lk * .40 * (1 - .25 * db)); coklat(hor, k, lk * .52 * (1 - .28 * db)); kb.copy(mid).lerp(hor, .6); ks.copy(kb).multiplyScalar(1.18); coklat(sun, k, .8); sun.multiplyScalar(1 - .8 * k); coklat(matahari.color, k * .8, .75); sI *= 1 - .72 * k; coklat(hemi.color.set('#8FA2C2').convertSRGBToLinear(), k * .8, .5); kh = lerp(kh, Math.max(kh, 60), k); } else hemi.color.copy(hemiAsli);
    LAUTU.uDeep.value.copy(lautAsli[0]); LAUTU.uCrest.value.copy(lautAsli[1]); if (md) { kelabu(LAUTU.uDeep.value, md * .80, .62, 1.25); kelabu(LAUTU.uCrest.value, md * .72, .62, 1.12); }
    U.uCakram.value = 8 * (1 - clamp(md * 1.3)) * (1 - .97 * st(.25, .7, db));
    const pd = o.pandang || (ada ? 1 / Math.max(1e-5, hj ** 1.4 / 170, bd ** 1.5 / 900, db ** 1.5 / 45) : 1e9); if (ada) kd += 2.1 / pd / (kh < 100 ? Math.max(.35, 1 - Math.exp(-pd / kh)) : 1); if (hj > 0 && kh < 60) kh = lerp(kh, 60, st(0, .5, hj));
    /* awan: kalau episode menulis ulang uAwan, itu jadi dasar yang baru */
    if (!awanTulis || !AWANU.uAwan.value.equals(awanTulis)) awanAsli.copy(AWANU.uAwan.value); AWANU.uAwan.value.copy(awanAsli); AWANU.uAwan.value.y = lerp(awanAsli.y, Math.min(1, awanAsli.y * 1.05), md) * (1 - .95 * st(.02, .35, db)); AWANU.uAwan.value.z = awanAsli.z * lerp(1, .62, md);
    if (f) { const w = U.uKilatW.value, a = S0[2] || 0, s0 = Math.atan2(ARAH_MATAHARI.z, ARAH_MATAHARI.x); hem += .70 * f; isiK += .3 * f;
      if (f > .07) { _v.set(Math.sin(a), .62, Math.cos(a)).normalize(); ARAH_MATAHARI.copy(_v); AWANU.uAwan.value.x += s0 - Math.atan2(_v.z, _v.x); matahari.color.lerp(w, Math.min(1, f * 3)); sI = sI * (1 - Math.min(1, f * 3)) + 3.6 * f; sun.copy(w).multiplyScalar(.95 * f); }
      [zen, mid, hor].forEach((c, i) => { c.r += w.r * f * [.10, .22, .34][i]; c.g += w.g * f * [.10, .22, .34][i]; c.b += w.b * f * [.10, .22, .34][i]; }); kb.r += w.r * f * .20; kb.g += w.g * f * .20; kb.b += w.b * f * .20; ks.r += w.r * f * .34; ks.g += w.g * f * .34; ks.b += w.b * f * .34; U.uCakram.value = 0; }
    sun.multiplyScalar(2.2); matahari.intensity = sI; hemi.intensity = hem; isi.intensity = isiK; UK.uKd.value = kd; UK.uKh.value = kh;
    awanTulis = AWANU.uAwan.value.clone();

    /* butir di sekitar kamera */
    REN.getDrawingBufferSize(skala).multiplyScalar(.5);
    const siap = (G, kuat, laju, posisi) => { G.M.visible = kuat > .003; if (!G.M.visible) return; const u = G.u; u.uK.value.copy(cam.position); u.uLayar.value.copy(skala); u.uKuat.value = kuat; u.uLaju.value.copy(laju); u.uJalan.value.copy(posisi); G.M.geometry.instanceCount = G.n * (kuat < 1 ? 1 : 1);
      for (let i = 0; i < 3; i++) { const a = (o.atap || [])[i], l = lampu[i]; if (a) { a.o.updateWorldMatrix(true, false); u.uAtap.value[i].copy(a.o.matrixWorld).invert(); u.uAtapK.value[i].set(...a.kotak); } u.uAtapY.value.setComponent(i, a ? a.y : -1e9); if (l) u.uLampu.value[i].set(...l); else u.uLampu.value[i].w = 0; } };
    const ter = Math.min(lum(hor), .75);
    if (hj) { const v = -(6.2 + 2.6 * hj); siap(HJ, .06 + .94 * hj ** 1.25, V3(an[0] + gk[0], v + gk[1], an[1] + gk[2]), jalan(gs, t, jalan(ak, t, V3(0, v * t, 0)))); HJ.u.uBuka.value = lerp(.034 + .016 * hj, .003, clamp(o.lambat || 0)); HJ.u.uTebal.value = .0024 + .0014 * hj; HJ.u.uW.value.copy(hor).lerp(_w.setRGB(1, 1, 1), .10 * ter).multiplyScalar(1.22); HJ.u.uA.value = .42 + .16 * hj; } else HJ.M.visible = false;
    if (db) { siap(PS, .10 + .9 * db, V3(an[0] + gk[0], -.25 + gk[1], an[1] + gk[2]), jalan(gs, t, jalan(ak, t, V3(0, -.25 * t, 0)))); PS.u.uBuka.value = lerp(.018, .002, clamp(o.lambat || 0)); PS.u.uW.value.copy(hor).multiplyScalar(1.12); PS.u.uA.value = .35 + .4 * db; } else PS.M.visible = false;

    /* cipratan di tanah, air, dan benda */
    const tinggi = o.tanah || (LAUT.visible ? (x, z) => ombakH(x, z, t) : AL0 ? (x, z) => Math.max(AL0.tinggi(x, z), airAlam(x, z)) : TANAH), BI = o.bidang || [];
    if (hj > .05) { const n = Math.round(NC * Math.min(1, .15 + hj)), nb = BI.length ? Math.round(n * .45) : 0, c = cam.getWorldDirection(_r), px = cam.position.x + c.x * 6, pz = cam.position.z + c.z * 6, LL = 17; let k = 0;
      for (let i = 0; i < n; i++) { const per = .30 + .16 * H(i, 1), w = t / per + H(i, 2), q = Math.floor(w), u = w - q; let x = H(i + q * 7.3, 3), z = H(i + q * 5.1, 4), y;
        if (i < nb) { const b = BI[i % BI.length], [x0, x1, z0, z1] = b.kotak; _v.set(lerp(x0, x1, x), typeof b.y === 'function' ? b.y(lerp(x0, x1, x), lerp(z0, z1, z)) : b.y, lerp(z0, z1, z)).applyMatrix4(b.o.matrixWorld); x = _v.x; y = _v.y; z = _v.z; }
        else { x = ((x * LL - px + LL / 2) % LL + LL) % LL - LL / 2 + px; z = ((z * LL - pz + LL / 2) % LL + LL) % LL - LL / 2 + pz; if ((o.atap || []).some(a => { _v.set(x, 0, z).applyMatrix4(_mi.copy(a.o.matrixWorld).invert()); return _v.x > a.kotak[0] && _v.x < a.kotak[1] && _v.z > a.kotak[2] && _v.z < a.kotak[3]; })) continue; y = tinggi(x, z); if (y < -100) continue; }
        CP.A.setXYZW(k, x, y, z, u); CP.B.setXY(k, H(i, q % 91), (.045 + .055 * H(i, 6)) * (.75 + .5 * hj)); k++; }
      CP.g.instanceCount = k; CP.A.needsUpdate = CP.B.needsUpdate = true; CP.M.visible = k > 0; } else CP.M.visible = false;

    /* uap hujan rendah, buih tertiup, dan gulungan debu: gumpalan PUF di sekitar kamera, berulang per kotak */
    const gumpal = (n, LL, benih, umur, fn) => { const c = cam.getWorldDirection(_r), px = cam.position.x + c.x * LL * .42, pz = cam.position.z + c.z * LL * .42, w0 = jalan(ak, t, V3()); for (let i = 0; i < n; i++) { const k = t / umur + H(i, benih), q = Math.floor(k), u = k - q, dx = (H(i + q * 3.7, benih + 1) * LL + w0.x - px + LL / 2) % LL, dz = (H(i + q * 5.9, benih + 2) * LL + w0.z - pz + LL / 2) % LL; fn((dx + LL) % LL - LL / 2 + px, (dz + LL) % LL - LL / 2 + pz, u, i, q); } }, ld = [an[0], 0, an[1]];
    if (hj > .55 && !o.tanpaUap) gumpal(20, 34, 11, 3.4, (x, z, u, i) => { const y = tinggi(x, z); if (y > -100) PUF.push(x, y + .35, z, 7 + 5 * H(i, 5), 1.3 + H(i, 6), .16 * st(.55, 1, hj) * Math.sin(Math.PI * u), H(i, 7), {putih: .85, halus: -1, d: null}); });
    if (bd > .25 && LAUT.visible) { gumpal(90, 130, 21, 1.5, (x, z, u, i, q) => { const y = ombakH(x, z, t), kt = st(.4, 3.6, y); if (kt > .02) PUF.push(x, y + .4 + 1.5 * u, z, 1.0 + 2.2 * u, 4 + 9 * u, .55 * bd * kt * Math.sin(Math.PI * Math.pow(u, .6)), H(i + q, 8), {putih: 1, halus: .5, d: ld}); }); gumpal(34, 420, 25, 4, (x, z, u, i) => PUF.push(x, ombakH(x, z, t) + 3, z, 60, 9, .20 * bd * Math.sin(Math.PI * u), H(i, 9), {putih: .9, halus: -1})); }
    if (db > .02) { gumpal(Math.round(30 + 60 * db), 60, 31, 3.2, (x, z, u, i) => { const y = tinggi(x, z); if (y > -100) PUF.push(x, y + .25 + .9 * db * H(i, 12), z, 1.2 + 2.0 * H(i, 13) + 2 * db, 5 + 6 * H(i, 14) + 6 * db, (.10 + .20 * db) * Math.sin(Math.PI * u), H(i, 15), {putih: -1, halus: -.3, d: ld}); });
      if (db > .35) gumpal(46, 95, 37, 6, (x, z, u, i) => { const s = 14 + 14 * H(i, 16); PUF.push(x, tinggi(x, z) + 2 + 9 * H(i, 17), z, s, s * .6, .30 * st(.35, 1, db) * Math.sin(Math.PI * u), H(i, 18), {putih: -1, halus: -.6, putar: t * .1 + i}); }); }
    if (o.tembok) { const b = {lebar: 260, tinggi: 70, kuat: 1, ...o.tembok}, a = b.arah || 0, sx = Math.cos(a), sz = -Math.sin(a), X = Math.sin(a) * b.jarak, Z = Math.cos(a) * b.jarak; for (let i = 0; i < 300; i++) { const h1 = H(i, 41), h2 = H(i, 42), h3 = H(i, 43), s = b.tinggi * (.28 + .30 * h3) * (1 - .35 * h2), l = (h1 - .5) * b.lebar, nk = (t * .10 * (.6 + h3) + h2) % 1, y = nk * b.tinggi * (.62 + .38 * Math.sin(h1 * 19 + 1.3)), mj = -b.tinggi * .16 * Math.sin(nk * Math.PI) * (1 + h3) + (h3 - .5) * 14; PUF.push(X + sx * l + Math.sin(a) * mj, y, Z + sz * l + Math.cos(a) * mj, s * 1.25, s, .92 * b.kuat * st(0, .10, nk) * (1 - st(.80, 1, nk)), h1 * 7 + h3, {putih: -.14 - .20 * h2, halus: .2, putar: h2 * 6 + t * .12 * (h1 - .5)}); } }

    /* garis petir */
    PT.M.visible = false; if (f && !(S0[3] && S0[3].kilatSaja)) { const [ts, km, a = 0] = S0, d = Math.min(km * 1000, cam.far * .8, 2300), sk = d / (km * 1000), tg = (km < 1 ? 520 : 900) * sk * (km < .7 ? .6 : 1), bx = cam.position.x + Math.sin(a) * d, bz = cam.position.z + Math.cos(a) * d, by = Math.min(0, cam.position.y) - 4, kx = Math.cos(a), kz = -Math.sin(a); let n = 0;
      for (const [T, w] of sambaran(ts)) for (let i = 1; i < T.length; i++) for (const lap of [0, 1]) { if (n >= NP) break; const p = T[i - 1], q = T[i], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, lb = d * (lap ? .020 * w : .0013 * w), nx = -dy / l * lb, ny = dx / l * lb, ts2 = v => lap ? 2 + w * st(1, .82, v) : w * st(1, .86, v);
        [[p, 1], [p, -1], [q, -1], [q, 1]].forEach(([v, s], j) => { const e = v[0] * tg + nx * s, y = v[1] * tg + ny * s; PT.P.setXYZ(n * 4 + j, bx + kx * e, by + y, bz + kz * e); PT.S.setXY(n * 4 + j, s, ts2(v[1])); }); n++; }
      PT.g.setDrawRange(0, n * 6); PT.P.needsUpdate = PT.S.needsUpdate = true; PT.u.uK.value = terang(t - ts) * (1 - .45 * hj); PT.M.visible = true; }
    KACA.forEach(k => { k.material.uniforms.uKuat.value = hj; });
  }
  const lautAsli = [LAUTU.uDeep.value.clone(), LAUTU.uCrest.value.clone()], hemiAsli = hemi.color.clone(), _mi = M4();

  /* ---------- tetes di kaca: menempel lalu mengalir; tiap tetes membiaskan langit terbalik (atas gelap, bawah terang) ---------- */
  const KACA = []; function kaca({w = 1, h = 1, induk = DUNIA, pos = [0, 0, 0], rot = [0, 0, 0], bentuk: bt = null, sumbu = 'xy', alir = [0, -1], ukuran = 1, kuat = 1} = {}) {
    const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: {uTc: U.uTc, uKuat: {value: 0}, uK0: {value: kuat}, uAlir: {value: new THREE.Vector2(...alir).normalize()}, uUk: {value: 1 / ukuran}, uHor: UL.uHor, uMid: UL.uMid, uZen: UL.uZen, uKw: UK.uKw, uKilat: U.uKilat, uKilatW: U.uKilatW},
      vertexShader: `varying vec2 vQ;void main(){vQ=${bt ? 'position.' + sumbu : `position.xy`};gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float uTc,uKuat,uK0,uUk,uKilat;uniform vec2 uAlir;uniform vec3 uHor,uMid,uZen,uKw,uKilatW;varying vec2 vQ;vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract(vec3((q.x+q.y)*q.z,(q.x+q.z)*q.y,(q.y+q.z)*q.x));}
       float diam(vec2 p,float s,float b){p*=s;vec2 i=floor(p),c=fract(p)-.5;vec3 n=h3(i+b);if(n.z>uKuat*.95+.05)return 0.;vec2 d=c-(n.xy-.5)*.62;d.x*=1.+.25*sin(d.y*9.+n.x*7.);float u=fract(uTc*.11+n.z*7.),r=(.10+.24*fract(n.z*17.))*smoothstep(0.,.05,u)*(1.-smoothstep(.72,1.,u));return smoothstep(r,r*.15,length(d));}
       /* aliran: kepala tetes turun tersendat, meninggalkan butir-butir di belakangnya */
       vec2 alur(vec2 p,float s,float b){p*=s;vec2 A=vec2(1.,.22);vec2 q=p*A;float kl=floor(q.x);float g=h3(vec2(kl,b)).x;q.y+=uTc*(.10+.10*g)+g*9.;vec2 i=vec2(kl,floor(q.y)),c=vec2(fract(q.x)-.5,fract(q.y));vec3 n=h3(i+b*3.);if(n.x>uKuat*1.05)return vec2(0.);
        float x=(n.y-.5)*.5+.09*sin(p.y*2.3+n.z*6.)*sin(p.y*.9+n.x*4.),tt=fract(uTc*(.16+.10*n.z)+n.z),y=1.-(tt+.10*sin(tt*18.8)*(1.-tt));vec2 d=(c-vec2(x,y*.86+.05))/A;float kp=smoothstep(.20,.05,length(d*vec2(1.,.72)));
        float jj=smoothstep(.10,.03,abs(c.x-x))*step(y*.86+.05,c.y)*(1.-smoothstep(y*.86+.05,1.,c.y));vec2 e=vec2(c.x-x,(fract(p.y*3.)-.5)/3.);float bt=smoothstep(.085,.02,length(e))*jj*1.5;return vec2(kp+bt*.8,jj);}
       float tinggi(vec2 p){return max(max(diam(p,34.,1.),diam(p+.37,58.,5.)*.7),max(alur(p,11.,2.).x,uKuat>.45?alur(p+.21,17.,9.).x:0.));}
       void main(){vec2 y=-uAlir,x=vec2(y.y,-y.x);vec2 p=vec2(dot(vQ,x),dot(vQ,y))*uUk;const float E=.0011;float t0=tinggi(p);vec2 n=vec2(tinggi(p+vec2(E,0.))-t0,tinggi(p+vec2(0.,E))-t0);float jl=alur(p,11.,2.).y;
        float a=smoothstep(.04,.35,t0);vec2 nn=n/(length(n)+.12);float e=nn.y*.5+.5;vec3 c=mix(uHor*1.12,mix(uKw,uZen,.5)*.42,smoothstep(.12,.80,e));c+=uHor*1.5*smoothstep(.80,1.,dot(nn,normalize(vec2(-.5,.8))))*a;c+=uKilatW*uKilat*.9*(1.-e);
        float al=max(a*(.50+.40*length(nn)),max(jl*.10,.05*uKuat));vec3 w=mix(uKw*1.02,c,a);al*=uK0*smoothstep(0.,.06,uKuat);if(al<.004)discard;gl_FragColor=vec4(w,al);}`});
    const M = new THREE.Mesh(bt ? bt.geometry : new THREE.PlaneGeometry(w, h), m); if (bt) bt.add(M); else { M.position.set(...pos); M.rotation.set(...rot); induk.add(M); } M.renderOrder = 13; M.name = 'kaca-hujan'; KACA.push(M); return M; }

  /* tanah alam: lumpur dan serasah menggelap, genangan bercincin */
  function alamBasah(AL) { AL0 = AL; AL.grup.traverse(o => { if (o.name === 'tanah-alam') ganti(o.material, [['vec3 gN,gPantul;', `uniform float uTc,uHujan,uBasahT;${GLSL_CINCIN}\nvec3 gN,gPantul;`], ['float basah=max(smoothstep(-.10,.0,dw),lum*.55);', 'float basah=max(max(smoothstep(-.10,.0,dw),lum*.55),uBasahT*(.62+.30*nT.r));'], ['gw/=1.+jr*.035;', 'gw/=1.+jr*.035;if(uHujan>0.)gw+=cincin(vP*1.15,uTc)*.85*min(uHujan*1.7,1.)*(1.-smoothstep(5.,26.,jr));']], 'tanah', {uTc: U.uTc, uHujan: U.uHujan, uBasahT: U.uBasahT}); }); return CUACA; }

  /* ombak pecah di haluan: dinding air terlempar ke atas dan ke samping, lalu tertiup angin */
  function hempas(u, [x, y, z], [dx, dz], s = 6, o = {}) { if (u < 0 || u > 3.4) return; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const b = (o.benih || 1) * 13.1, an = U.uAnginC.value; for (let i = 0; i < 620; i++) { const h1 = H(b + i, 1), h2 = H(b + i, 2), h3 = H(b + i, 3), h4 = H(b + i, 4), a = u - h1 * .32; if (a < 0) continue; const sd = (h2 - .5) * 2, v0 = Math.sqrt(2 * 9.8 * s * (.35 + .95 * h3 * (1 - .5 * Math.abs(sd)))), yy = v0 * a - 4.9 * a * a, vy = v0 - 9.8 * a; if (yy < -s * .4) continue; const vs = s * .55 * sd * (1 + .5 * h4), mj = s * .30 * (h4 - .2), k = (1 - Math.exp(-a * .8)) / .8, jt = i % 4 > 0, w = s * (jt ? .005 + .011 * h4 : .10 + .14 * h4) * (1 + a * (jt ? .8 : 1.4)), pj = jt ? 2.2 + 3.5 * h2 : 1.1;
      PUF.push(x + dz * (sd * s * .30 + vs * k) - dx * mj * k + an.x * a * a * .22, y + yy, z - dx * (sd * s * .30 + vs * k) - dz * mj * k + an.y * a * a * .22, w, w * pj, (jt ? .62 : .20) * clamp(a / .08) * (1 - st(1.0, 2.6, a)), h1 * 7 + h3, {putih: .96, halus: .35 + .5 * h2, putar: h4 * 6, d: jt ? [dz * vs + an.x * a * .4, vy, -dx * vs + an.y * a * .4] : null}); } }
  /* air menetes dari tepi topi, atap, atau laras: [x, y, z, jatuh berapa meter] */
  function tetes(t, L, o = {}) { L.forEach(([x, y, z, j = 1.2], i) => { for (let k = 0; k < 2; k++) { const per = (o.jeda || .55) * (.8 + .5 * H(i, k)), u = (t + H(i, 20 + k) * per) % per, d = 4.9 * u * u; if (d < j) PUF.push(x, y - d, z, .007, .012 + .05 * Math.min(u * 3, 1), .85, H(i, k), {putih: 1, halus: 0, d: [0, -1, 0]}); } }); }
  return {atur, alam: alamBasah, kaca, hempas, tetes, kilat: () => kini, U, hujan: HJ, debu: PS};
})();
