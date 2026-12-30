/* ============ [kit] LAUT, AIR, API, ASAP (seri Opa Jenderal) ============
   Semua fungsi dari t (tidak ada keadaan yang disimpan antar-frame). Butuh THREE, UK, UL, GLSL_KABUT, GLSL_LANGIT, GLSL_NOISE, V3, C, hash, clamp, lerp.
     LAUT           grup laut Gerstner (y = 0). LAUTU.uAmp tinggi ombak · uGeser laut yang bergerak (kapal diam di tempat, laut lewat: gerak maju murah)
                    · uK1/uK2 buih sekeliling lambung [x, z, yaw, setengah panjang] · uTorp jejak torpedo [x awal, x kepala, z, kuat] · uSosok benda di bawah permukaan [x, z, setengah panjang, kuat] · uPotong 1 = belahan: laut di x > 0 hilang
     Butuh kit langit (GLSL_AWAN, GLSL_DERAU, gambarData) dipasang lebih dulu: awan terpantul di laut, riak dan buih dari assets/langit/.
     LAUTU.uBadai   0..1 ombak badai panjang (kapal yang memakai ombakH ikut naik turun); diatur kit cuaca
     ombakH(x, z, t)            tinggi air (sama dengan shader)
     PUF            satu sistem gumpalan untuk semrotan air, uap, asap, dan bola api. Tiap frame: PUF.awal(); PUF.push(...); …; PUF.akhir(cam);  (diurut dari jauh ke dekat)
     API            lidah api: API.awal(); API.push(x, y, z, lebar, tinggi, benih, kuat); API.akhir();
     kolomAir(u, x, y, z, tinggi, jari, o)   semburan ledakan di air, u = detik sejak meledak
     ledakan(u, x, y, z, s, o)               ledakan di darat/geladak: kilat, bola api, asap, pecahan
     asapTerus(t, n, benih, sumber(tb, i), o) asap mengepul terus   ·   semprotAir(t, dari, arah, laju, o) air dari selang, jatuh menurut gravitasi */
const LAUT = new THREE.Group(); DUNIA.add(LAUT);
const LAUTU = {uDeep: {value: C('#0B3F5C')}, uCrest: {value: C('#2C8FA6')}, uBuih: {value: C('#F2F6F4')}, uK1: {value: new THREE.Vector4()}, uK2: {value: new THREE.Vector4()}, uK3: {value: new THREE.Vector4()}, uTorp: {value: new THREE.Vector4()}, uSosok: {value: new THREE.Vector4()}, uEkor: {value: 0},
  uAmp: {value: 1}, uBadai: {value: 0}, uGeser: {value: new THREE.Vector2()}, uPotong: {value: 0}};
/* lima ombak besar (gerak kapal ikut ini); riak kecilnya dari ubin gambar supaya halus di kejauhan dan ringan */
const _OMB = [[.3, 1, .5, 62], [-.45, 1, .3, 31], [.8, .6, .16, 14], [-.7, .7, .08, 6.8], [.1, -1, .035, 3.2]].map(([a, b, A, L]) => { const n = Math.hypot(a, b); return [a / n, b / n, A, 2 * Math.PI / L]; }), _g = v => v.toFixed(5);
/* ombak badai: tiga ombak panjang, tinggi total ±5,6 m saat uBadai = 1; 0 (bawaan) = laut lama persis. Diatur kit cuaca */
const _OMBB = [[.35, 1, 3.0, 150], [-.3, 1, 1.9, 88], [.9, .7, .7, 46]].map(([a, b, A, L]) => { const n = Math.hypot(a, b); return [a / n, b / n, A, 2 * Math.PI / L]; });
const GLSL_OMBAK = `uniform float uAmp,uBadai;uniform vec2 uGeser;
 float ombak(vec2 q,out vec2 g){vec2 p=q+uGeser;float h=0.,f;g=vec2(0.);${_OMB.map(([a, b, A, k]) => `f=dot(vec2(${_g(a)},${_g(b)}),p)*${_g(k)}-uT*${_g(Math.sqrt(9.8 * k))};h+=${_g(A)}*sin(f);g+=${_g(A * k)}*cos(f)*vec2(${_g(a)},${_g(b)});`).join('')}h*=uAmp;g*=uAmp;if(uBadai>0.){${_OMBB.map(([a, b, A, k]) => `f=dot(vec2(${_g(a)},${_g(b)}),p)*${_g(k)}-uT*${_g(Math.sqrt(9.8 * k))};h+=uBadai*${_g(A)}*sin(f);g+=uBadai*${_g(A * k)}*cos(f)*vec2(${_g(a)},${_g(b)});`).join('')}}return h;}
 vec2 runcing(vec2 q){vec2 p=q+uGeser,d=vec2(0.);float f;${_OMB.map(([a, b, A, k]) => `f=dot(vec2(${_g(a)},${_g(b)}),p)*${_g(k)}-uT*${_g(Math.sqrt(9.8 * k))};d+=${_g(A * 1.1)}*cos(f)*vec2(${_g(a)},${_g(b)});`).join('')}d*=uAmp;if(uBadai>0.){${_OMBB.map(([a, b, A, k]) => `f=dot(vec2(${_g(a)},${_g(b)}),p)*${_g(k)}-uT*${_g(Math.sqrt(9.8 * k))};d+=uBadai*${_g(A * 1.1)}*cos(f)*vec2(${_g(a)},${_g(b)});`).join('')}}return d;}`;
{ /* jaring melingkar yang selalu berpusat di kamera: rapat di dekat, renggang di jauh */
  const RN = 190, SN = 300, P = new Float32Array((RN * SN + 1) * 3), I = []; for (let r = 0; r < RN; r++) { const R = .6 * Math.pow(9000 / .6, r / (RN - 1)); for (let s = 0; s < SN; s++) { const a = (s + (r % 2) * .5) / SN * 2 * Math.PI, i = (r * SN + s + 1) * 3; P[i] = Math.cos(a) * R; P[i + 2] = Math.sin(a) * R; } }
  for (let s = 0; s < SN; s++) I.push(0, 1 + (s + 1) % SN, 1 + s); for (let r = 0; r < RN - 1; r++) for (let s = 0; s < SN; s++) { const a = 1 + r * SN + s, b = 1 + r * SN + (s + 1) % SN, c = a + SN, d = b + SN; if (r % 2) I.push(a, b, d, a, d, c); else I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(I);
  const m = new THREE.ShaderMaterial({uniforms: Object.assign({tOmbak: {value: gambarData('ombak')}, tBuih: {value: gambarData('buih')}}, LAUTU, UK, UL, AWANU),
    vertexShader: `uniform float uT;varying vec3 vW;varying vec2 vP;varying float vH;${GLSL_OMBAK}
    void main(){vec2 q=position.xz+cameraPosition.xz,g;float f=1.-smoothstep(350.,1800.,length(position.xz)),h=ombak(q,g)*f;vP=q;vH=h;vW=vec3(q.x,h,q.y);vW.xz+=runcing(q)*f;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: `uniform float uT,uPotong,uEkor;uniform vec3 uDeep,uCrest,uBuih;uniform vec4 uK1,uK2,uK3,uTorp,uSosok;uniform sampler2D tOmbak,tBuih;varying vec3 vW;varying vec2 vP;varying float vH;
    ${GLSL_KABUT}${GLSL_LANGIT}${GLSL_AWAN}${GLSL_OMBAK}
    vec2 lok(vec2 p,vec4 k){vec2 q=p-k.xy;float c=cos(k.z),s=sin(k.z);return vec2(c*q.x-s*q.y,s*q.x+c*q.y);}
    /* badan kapal: tengah lurus, haluan meruncing, buritan membulat → jarak kira-kira (meter) dari garis air */
    float lambung(vec2 p,vec4 k,float r){vec2 q=lok(p,k);float u=q.y/k.w,b=k.w*r*(u>0.?1.-pow(clamp((u-.5)/.5,0.,1.),1.7):1.-.55*pow(clamp((-u-.6)/.4,0.,1.),2.2));return max(abs(q.x)-b,(abs(u)-1.)*k.w);}
    float ekor(vec2 p,vec4 k,float r){vec2 q=lok(p,k);float d=-q.y-k.w*.96;if(d<0.)return 0.;float b=k.w*r*.72+d*.11;return smoothstep(b,b*.35,abs(q.x))*exp(-d/130.);}
    /* satu lapis riak: ubin selebar L meter, diputar a, merambat v m/dtk ke arah ombaknya */
    vec3 riak(vec2 p,float L,float a,float v){float c=cos(a),s=sin(a);vec2 q=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);q.y-=uT*v;vec3 t=texture2D(tOmbak,q/L).rgb;vec2 g=(t.xy-.5)*1.2;return vec3(c*g.x-s*g.y,s*g.x+c*g.y,t.z);}
    void main(){if(uPotong>.5&&(vW.x>0.||(vW.x>-9.6&&abs(vW.z)<66.)))discard;vec3 rel=vW-cameraPosition;float D=length(rel);vec3 V=-rel/D;vec2 P=vP+uGeser,g;
     float am=.35+.65*min(uAmp,1.);ombak(vP,g);g*=1.-smoothstep(150.,900.,D);
     vec3 r1=riak(P,64.,-.28,3.6),r2=riak(P,37.,.62,2.7),r3=riak(P,13.,-.75,1.7),r4=riak(P,4.3,.35,1.05);
     g+=(r1.xy*.80+r2.xy*.62+r3.xy*.62+r4.xy*.60)*am;if(D<70.){vec3 r5=riak(P,1.35,-.2,.55);g+=r5.xy*.62*am*(1.-D/70.);}float kasar=(.025+.15*(1.-exp(-D/240.)))*am;
     vec3 N=normalize(vec3(-g.x,1.,-g.y));float nv0=dot(N,V),ndv=.5*(nv0+sqrt(nv0*nv0+.06));   /* sisi ombak yang membelakangi kamera tertutup ombak di depannya, jangan jadi cermin penuh */
     float fr=.02+.98*pow(max(1.-ndv,0.),5.*exp(-2.69*kasar))/(1.+22.7*pow(kasar,1.5));vec3 R=reflect(-V,normalize(vec3(-g.x*.6,1.,-g.y*.6)));R.y=abs(R.y)+.01;R=normalize(R);
     float hl=max(dot(N,uSun),0.),tb=pow(clamp(dot(V,-normalize(uSun+N*.45))*.5+.5,0.,1.),3.);
     vec3 badan=uDeep*(.45+.75*hl)+uCrest*(.09+.20*ndv*ndv)*(.4+.6*hl)+uCrest*tb*clamp(vH*.55+.30+length(g)*.7,0.,1.4)*.85;
     /* benda panjang tepat di bawah permukaan (torpedo): bayangan gelap yang dibiaskan riak, tidak bergantung kedalaman jaring laut */
     float sosok=0.;if(uSosok.w>0.){vec2 q=vW.xz-uSosok.xy+g*.55;float lx=clamp(q.x,-uSosok.z+.3,uSosok.z-.3),dd=length(q-vec2(lx,0.));sosok=uSosok.w*smoothstep(.40,.24,dd*(1.+.5*smoothstep(-uSosok.z*.5,-uSosok.z,q.x)));
       badan=mix(badan,mix(vec3(.085,.125,.14),vec3(.24,.24,.20),smoothstep(uSosok.z-1.1,uSosok.z-.9,q.x))*(.45+.75*smoothstep(.22,.0,abs(q.y+.08))),sosok*.88);}
     vec3 c=mix(badan,mix(berawan(R,6.2),uMid*.9,.6),fr*.82*(1.-.65*sosok));
     vec3 Hh=normalize(uSun+V);float nh=max(dot(N,Hh),1e-3),al=.028+kasar*.9,a2=al*al,c2=nh*nh,ks=exp((c2-1.)/(c2*a2))/(3.1416*a2*c2*c2);c+=uSunC*min(ks*(.02+.98*pow(max(1.-dot(V,Hh),0.),5.))*.22,9.);
     /* buih: seberapa tertutup (tp), lalu dipecah jadi serat oleh gambar buih */
     vec3 b1=texture2D(tBuih,P/11.+r1.xy*.05).rgb,b2=texture2D(tBuih,P.yx/3.7+uT*.004).rgb;float aw=texture2D(tBuih,P/90.).b,serat=max(b1.r*.95,b2.r*.80)*.8+b2.g*.35;
     float tp=smoothstep(.30,1.1,r1.z*.75+r2.z*.55+vH*.45*step(.01,uAmp)+(aw-.55)*1.3)*.75*am*uAmp;
     vec4 K[3];K[0]=uK1;K[1]=uK2;K[2]=uK3;for(int i=0;i<3;i++){if(K[i].w<=0.)continue;float r=i==0?.133:.1,e=lambung(vW.xz,K[i],r);
      tp+=smoothstep(2.6,0.,e)*step(-1.2,e)*(.35+.55*aw)+uEkor*smoothstep(9.,0.,e)*step(-1.2,e)*(.30+.35*aw);
      tp+=uEkor*ekor(vW.xz,K[i],r)*(.45+.6*aw);}
     if(uTorp.w>0.&&vW.x>uTorp.x&&vW.x<uTorp.y){float u=(uTorp.y-vW.x),b=(.12+.26*min(u/7.,1.)+u*.022);tp+=uTorp.w*smoothstep(b*1.9,b*.1,abs(vW.z-uTorp.z+(b1.b-.5)*.6))*(.55+.45*aw)*exp(-u/55.);}
     tp=clamp(tp,0.,1.15);float jauh=smoothstep(60.,420.,D),buih=mix(clamp((serat+tp*1.45-1.)/.42,0.,1.),tp*.8,jauh)*smoothstep(.02,.2,tp);
     c+=uCrest*tp*.22*(1.-buih);c=mix(c,uBuih*(.40+.62*hl)*(.82+.18*b2.r),buih*.94);
     c=kabut(c,rel);gl_FragColor=vec4(c,1.);}`});
  m.side = THREE.DoubleSide; const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 8;   /* digambar sesudah kapal: bagian yang tertutup tidak dihitung */
  LAUT.add(M); LAUT.userData.M = M; }
/* tinggi air di titik dunia (x, z): ombaknya meruncing (bergeser mendatar), jadi titik asalnya dicari dulu */
const ombakH = (x, z, t) => { const G = LAUTU.uGeser.value, A = LAUTU.uAmp.value, Bd = LAUTU.uBadai.value; let u = x, v = z; for (let n = 0; n < 2; n++) { let dx = 0, dz = 0; for (const [a, b, h, k] of _OMB) { const c = Math.cos((a * (u + G.x) + b * (v + G.y)) * k - t * Math.sqrt(9.8 * k)) * h * 1.1 * A; dx += a * c; dz += b * c; } if (Bd) for (const [a, b, h, k] of _OMBB) { const c = Math.cos((a * (u + G.x) + b * (v + G.y)) * k - t * Math.sqrt(9.8 * k)) * h * 1.1 * Bd; dx += a * c; dz += b * c; } u = x - dx; v = z - dz; }
  return A * _OMB.reduce((s, [a, b, h, k]) => s + h * Math.sin((a * (u + G.x) + b * (v + G.y)) * k - t * Math.sqrt(9.8 * k)), 0) + (Bd ? Bd * _OMBB.reduce((s, [a, b, h, k]) => s + h * Math.sin((a * (u + G.x) + b * (v + G.y)) * k - t * Math.sqrt(9.8 * k)), 0) : 0); };

/* ---------- gumpalan: air, uap, asap, bola api ---------- */
const GLSL_BARA = `vec3 bara(float h){return h<=0.?vec3(0.):mix(mix(vec3(.42,.035,.004),vec3(1.5,.30,.025),smoothstep(.05,.5,h)),vec3(2.6,1.25,.30),smoothstep(.5,1.,h))*smoothstep(0.,.18,h);}`;
const PUF = (() => { const N = 2600, g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
  const mk = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }, P = mk('iP', 3), U = mk('iU', 4), V = mk('iV', 4), D = mk('iD', 3);
  const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: Object.assign({uCahaya: {value: new THREE.Vector3()}, uTeduh: {value: new THREE.Vector3()}, tDerau: {value: DERAU}}, UK, UL),
    vertexShader: `attribute vec3 iP,iD;attribute vec4 iU,iV;varying vec2 vU;varying vec4 vS;varying float vA,vL;varying vec3 vRel;varying mat2 vM;
     void main(){vU=uv*2.-1.;vS=iV;vA=iU.z;vL=iU.w;vec4 c=viewMatrix*vec4(iP,1.);float a=iV.x;vec2 dv=(viewMatrix*vec4(iD,0.)).xy;float ld=length(dv);vec2 y=ld>.001?dv/ld:vec2(sin(a),cos(a)),x=vec2(y.y,-y.x);vM=mat2(x,y);
      c.xy+=x*position.x*iU.x+y*position.y*iU.y;vec3 r=c.xyz;vRel=(vec4(r,0.)*viewMatrix).xyz;gl_Position=projectionMatrix*c;}`,
    fragmentShader: `uniform vec3 uCahaya,uTeduh;varying vec2 vU;varying vec4 vS;varying float vA,vL;varying vec3 vRel;varying mat2 vM;
     ${GLSL_KABUT}${GLSL_DERAU}${GLSL_BARA}
     void main(){float r=length(vU);if(r>1.)discard;vec2 s=vec2(vL*37.,vL*91.),p=vU*mix(1.5,2.6,max(vS.w,0.))+s;vec3 q=derau(p,max(-vS.w,0.)*3.4);float n=q.x;
      float a=smoothstep(1.,.35,r+(n-.5)*1.25)*smoothstep(1.,.86,r)*vA;if(a<.004)discard;
      vec3 N=normalize(vec3(vM*(vU*.95-q.yz*5.),sqrt(max(1.-r*r,0.))+.25)),W=normalize((vec4(N,0.)*viewMatrix).xyz);
      float l=clamp(dot(W,uSun)*.62+.38,0.,1.);l=l*(.72+.5*n);vec3 alb=vS.z<0.?mix(vec3(.060,.040,.025),vec3(.40,.30,.20),-vS.z):mix(vec3(.030,.027,.026),vec3(.80,.86,.87),vS.z);
      vec3 c=alb*(uCahaya*l+uTeduh*(.65+.35*W.y));float h=vS.y;if(h>0.)c+=bara(clamp(h*(1.25-r*.75)+(n-.5)*1.5*min(h*1.6,1.),0.,1.));
      gl_FragColor=vec4(kabut(c,vRel),a);}`});
  const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 5; DUNIA.add(M); let L = [];
  return {M, U: m.uniforms, awal() { L = []; },
    /* x,y,z pusat; w,h ukuran penuh (m); a pekat 0..1; benih; o: {putar, panas 0..1, putih 0 hitam..1 putih, minus = warna tanah (−.1 gelap..−1 debu terang), halus 0..1 butir (−1 = debu lembut tanpa butir), d: [dx,dy,dz] arah lonjong} */
    push(x, y, z, w, h, a, benih, o) { if (a > .004 && w > 0) L.push([x, y, z, w, h, a, benih % 1, o.putar || 0, o.panas || 0, o.putih ?? 1, o.halus || 0, o.d]); },
    akhir(cam) { const c = cam.position, f = cam.getWorldDirection(new THREE.Vector3()); L.forEach(q => { q.k = (q[0] - c.x) * f.x + (q[1] - c.y) * f.y + (q[2] - c.z) * f.z; }); L = L.filter(q => q.k > -q[3]); L.sort((a, b) => b.k - a.k); if (L.length > N) L = L.slice(L.length - N);
      L.forEach((q, i) => { P.setXYZ(i, q[0], q[1], q[2]); U.setXYZW(i, q[3], q[4], q[5] * clamp((q.k - q[3] * .12) / (q[3] * .5 + .3)), q[6]); V.setXYZW(i, q[7], q[8], q[9], q[10]); if (q[11]) D.setXYZ(i, q[11][0], q[11][1], q[11][2]); else D.setXYZ(i, 0, 0, 0); }); g.instanceCount = L.length; M.visible = L.length > 0; [P, U, V, D].forEach(a => { a.needsUpdate = true; });
      m.uniforms.uCahaya.value.set(matahari.color.r, matahari.color.g, matahari.color.b).multiplyScalar(matahari.intensity * .42); m.uniforms.uTeduh.value.set(hemi.color.r, hemi.color.g, hemi.color.b).multiplyScalar(hemi.intensity * .75 + isi.intensity * .12); }}; })();

/* ---------- lidah api ---------- */
const API = (() => { const N = 260, g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
  const mk = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; }, P = mk('iP', 3), U = mk('iU', 4);
  const m = new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: {uT: UL.uT, tDerau: {value: DERAU}}, vertexShader: `attribute vec3 iP;attribute vec4 iU;varying vec2 vU;varying float vB,vK;void main(){vU=vec2(uv.x*2.-1.,uv.y);vB=iU.z;vK=iU.w;vec3 R=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);R=normalize(R);vec3 w=iP+R*position.x*iU.x+vec3(0.,1.,0.)*(position.y+.44)*iU.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: `uniform float uT;varying vec2 vU;varying float vB,vK;${GLSL_DERAU}${GLSL_BARA}
     void main(){float y=vU.y,T=uT*(1.5+.5*fract(vB*7.));vec2 s=vec2(vB*53.,vB*17.);float x=vU.x+(derau(vec2(vU.x*.8,y*1.7-T*1.1)+s).x-.5)*1.5*y;
      float n=derau(vec2(x*2.3,y*2.2-T*1.7)+s*1.7).x,b=.78*pow(max(1.-y,0.),.55)*smoothstep(-.02,.20,y);float v=(1.-abs(x)/max(b,.001))*.75+(n-.52)*1.9-y*.35;v*=smoothstep(.0,.16,y+.5*(n-.5)*.3)*smoothstep(1.,.82,abs(vU.x))*smoothstep(1.,.8,y);
      float a=smoothstep(.02,.34,v)*vK;if(a<.01)discard;gl_FragColor=vec4(bara(clamp(v*1.15+.12-y*.25,0.,1.))*(.75+.5*vK),a*.94);}`});
  const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 4; DUNIA.add(M); let n = 0;
  return {M, awal() { n = 0; }, push(x, y, z, w, h, benih, k = 1) { if (n >= N || k <= .01) return; P.setXYZ(n, x, y, z); U.setXYZW(n, w, h, benih % 1, k); n++; }, akhir() { g.instanceCount = n; M.visible = n > 0; P.needsUpdate = U.needsUpdate = true; }}; })();

/* ---------- resep kejadian ---------- */
const GRAV = 9.8;
function kolomAir(u, x, y, z, tinggi, jari, o = {}) { if (u < 0 || u > 7) return; const n = o.n || 260, b = (o.benih || 1) * 17.3, lb = o.laut ?? y;
  for (let i = 0; i < n; i++) { const h1 = hash(b + i), h2 = hash(b + i * 1.7 + 50), h3 = hash(b + i * 2.3 + 90), h4 = hash(b + i * 3.1 + 130), inti = i < n * .62, d = inti ? h1 * .55 : h1 * .15, a = u - d; if (a < 0) continue;
    const H0 = tinggi * (inti ? .30 + .70 * Math.pow(1 - h1, .8) * (.7 + .3 * h2) : .12 + .4 * h2), v0 = Math.sqrt(2 * GRAV * H0), yy = v0 * a - GRAV / 2 * a * a, vy = v0 - GRAV * a, ang = h3 * 6.283, vr = jari * (inti ? .10 + .20 * h4 : .5 + .7 * h4), rr = jari * .28 * h2 + vr * (1 - Math.exp(-a * .9)) / .9 * (inti ? .8 : 1);
    if (y + yy < lb - 1.5 && vy < 0) continue; const w = jari * (inti ? .42 + .34 * h2 : .28 + .3 * h2) * (1 + a * .42), st = clamp(Math.abs(vy) / 14, 0, 1.2), al = (inti ? .85 : .7) * clamp(a / .07) * (1 - sst01((a - 1.6) / (v0 / GRAV * 2 - 1.0 + .6)));
    const px = x + Math.cos(ang) * rr, pz = z + Math.sin(ang) * rr; PUF.push(px, y + yy, pz, w, w * (1 + st * 1.1), al, h1 * 7 + h3, {putar: h4 * 6, putih: .93 + .07 * h2, halus: .55 + .45 * h4, d: st > .25 ? [Math.cos(ang) * vr * .5, vy, Math.sin(ang) * vr * .5] : null}); }
  for (let i = 0; i < 46; i++) { const a = u - .05, h1 = hash(b + i * 5.1 + 7), ang = i / 46 * 6.283 + h1, R = jari * (.6 + 2.3 * (1 - Math.exp(-a * .9)) * (.7 + .5 * h1)); if (a > 0) PUF.push(x + Math.cos(ang) * R, lb + jari * .16, z + Math.sin(ang) * R, jari * .7 * (1 + a * .25), jari * .42 * (1 + a * .12), .6 * clamp(a / .1) * (1 - sst01((a - 1.2) / 3)), h1 * 9, {putih: 1, halus: .6}); } }
const sst01 = k => { k = clamp(k); return k * k * (3 - 2 * k); };
function ledakan(u, x, y, z, s, o = {}) { if (u < 0 || u > 6) return; const b = (o.benih || 1) * 11.7;
  if (u < .16) PUF.push(x, y + s * .5, z, s * 4.5, s * 4.5, 1 - u / .16, .3, {panas: 1, putih: 1});
  for (let i = 0; i < 34; i++) { const h1 = hash(b + i), h2 = hash(b + i * 1.9 + 20), h3 = hash(b + i * 2.7 + 60), a = u - h1 * .12; if (a < 0) continue; const ang = h2 * 6.283, k = 1 - Math.exp(-a * 3.2), R = s * (.3 + 1.1 * h3) * k; PUF.push(x + Math.cos(ang) * R, y + s * (.2 + 1.7 * h1) * k + a * s * .5, z + Math.sin(ang) * R, s * (.7 + .8 * h2) * (.5 + k), s * (.7 + .8 * h2) * (.5 + k), clamp(a / .05) * (1 - sst01((a - .9) / (1.6 + 2 * h1))), h1 * 5 + h2, {putar: h3 * 6 + a * .4, panas: Math.max(0, 1.05 - a * (1.3 + h3)), putih: .04 + .10 * h2}); }
  for (let i = 0; i < (o.pecah ?? 40); i++) { const h1 = hash(b + i * 4.1 + 200), h2 = hash(b + i * 5.3 + 230), h3 = hash(b + i * 6.7 + 260), ang = h1 * 6.283, v = s * (3 + 5 * h2), vy = s * (4 + 7 * h3), yy = vy * u - GRAV / 2 * u * u; if (yy < -s) continue; const w = .05 * s * (1 + h2); PUF.push(x + Math.cos(ang) * v * u * .7, y + yy, z + Math.sin(ang) * v * u * .7, w, w * 3.2, 1, h1, {panas: Math.max(0, .9 - u * .6), putih: .05, d: [Math.cos(ang) * v * .7, vy - GRAV * u, Math.sin(ang) * v * .7]}); } }
function asapTerus(t, n, benih, sumber, o = {}) { const L = o.umur || 5, an = o.angin || [0, 0, 0]; for (let i = 0; i < n; i++) { const h1 = hash(benih + i), h2 = hash(benih + i * 1.7 + 40), h3 = hash(benih + i * 2.9 + 80), k = (t / L + (i + h1 * .6) / n), n0 = Math.floor(k), u = k - n0, a = u * L, s = sumber(t - a, i); if (!s) continue; const hs = hash(benih + i * 3.3 + n0 * 7.7);
    const w = lerp(o.w0 || 1, o.w1 || 5, Math.pow(u, .7)) * (.7 + .6 * h2), sb = (o.sebar || .4) * (1 + u * 4), q = a * (o.naik || 2.4) * (1 - .25 * u) * (.75 + .5 * h3); PUF.push(s[0] + an[0] * a * (.4 + .6 * u) + (hs - .5) * sb, s[1] + q, s[2] + an[2 > an.length - 1 ? 1 : 2] * a * (.4 + .6 * u) + (h2 - .5) * sb, w, w, (o.alfa || .6) * (s[3] ?? 1) * clamp(u / .08) * Math.pow(1 - u, .8), hs + h1, {putar: h3 * 6 + a * .25 * (h1 - .5), panas: Math.max(0, (o.panas || 0) * (1 - u * (o.dingin || 7))), putih: (o.putih ?? .05) + .05 * h2}); } }
function semprotAir(t, dari, arah, laju, o = {}) { const n = o.n || 120, L = o.umur || .9, v = [arah[0] * laju, arah[1] * laju, arah[2] * laju], jatuh = o.lantai ?? -1e3; let ujung = null; for (let i = 0; i < n; i++) { const h1 = hash(i * 1.3 + 5), h2 = hash(i * 2.1 + 9), h3 = hash(i * 3.7 + 3), k = t / L + i / n, u = k - Math.floor(k), a = u * L, s = a * (o.sebar || .55), x = dari[0] + v[0] * a + (h1 - .5) * s, y = dari[1] + v[1] * a - GRAV / 2 * a * a + (h2 - .5) * s, z = dari[2] + v[2] * a + (h3 - .5) * s; if (y < jatuh) continue;
    const w = .05 + a * (o.tebal || .5); PUF.push(x, y, z, w, w * 2.2 + .25, (o.alfa || .62) * clamp(u * 14) * (1 - .55 * u), h1 + h2, {putih: 1, halus: .8, d: [v[0], v[1] - GRAV * a, v[2]]}); }
  { const a = L; ujung = [dari[0] + v[0] * a, dari[1] + v[1] * a - GRAV / 2 * a * a, dari[2] + v[2] * a]; } return ujung; }
