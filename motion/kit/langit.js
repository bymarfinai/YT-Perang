/* ============ [kit] LANGIT BERAWAN (seri Opa Jenderal) ============
   Awan 3D dipanggang sekali jadi panorama (motion/tools/panggang-langit.py → assets/langit/), jadi di layar cuma satu pembacaan gambar per titik.
   Pasang SEBELUM kit laut: laut memantulkan awan yang sama. Gambarnya dibawa langit-data.js (dibuat ep-rakit.py kalau ep.src memuat kit ini).
     AWANU.uAwan   x = putar panorama (radian, tambahan di atas arah matahari) · y = pekat 0..1 · z = terang bagian teduh
     GLSL_AWAN     vec3 berawan(vec3 arah, float kabur)   langit + awan (butuh GLSL_LANGIT dan uT)
   Arah cahaya di awan mengikuti ARAH_MATAHARI: panoramanya diputar di shader. */
const GBR_LANGIT = {}, gambarData = k => { const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = k === 'awan' ? 1 : 8; GBR_LANGIT[k] = t;
  const src = (window.__LANGIT || {})[k]; if (!src) console.warn('gambar langit belum ada: ' + k); else FORMA_ANTRE.push(new Promise(ok => { const im = new Image(); im.onload = () => { t.image = im; t.format = THREE.RGBFormat; t.needsUpdate = true; ok(); }; im.onerror = () => { console.warn('gambar langit rusak: ' + k); ok(); }; im.src = src; })); return t; };
const AWANU = {tAwan: {value: gambarData('awan')}, uAwan: {value: new THREE.Vector3(0, 1, 1)}};
const GLSL_AWAN = `uniform sampler2D tAwan;uniform vec3 uAwan;
vec3 berawan(vec3 d,float kabur){vec3 c=langit(d);float e=asin(clamp(d.y,0.,1.))*57.29578,v=pow(e/80.,.6),u=(atan(d.z,d.x)-atan(uSun.z,uSun.x)-uAwan.x)/6.2831853+uT*.00012;
 vec4 q=texture2DLodEXT(tAwan,vec2(u,clamp(v,.004,.997)),kabur);float a=clamp((q.b-.03)/.95,0.,1.)*uAwan.y;
 vec3 w=uSunC*q.r*.50+mix(uMid,uHor,.45)*q.g*.34*uAwan.z;return mix(c,mix(w,c,.10),a);}`;
langitM.uniforms = Object.assign(langitM.uniforms, AWANU);
langitM.fragmentShader = `uniform vec3 uSun,uKw;uniform float uT;varying vec3 vD;${GLSL_LANGIT}${GLSL_AWAN}
  void main(){vec3 d=normalize(vD);vec3 c=berawan(d,0.);float s=max(dot(d,uSun),0.);c+=uSunC*smoothstep(.99935,.9996,s)*8.;
   c=mix(c,uKw*1.1+uSunC*.25*pow(s,5.),(1.-smoothstep(-.012,.055,d.y))*.72);gl_FragColor=vec4(c,1.);}`;
langitM.needsUpdate = true; kubah.renderOrder = 9;   /* paling akhir, hanya di titik yang benar-benar langit */
/* DERAU: derau gumpal siap pakai (R = nilai, G,B = lereng) untuk asap, air, dan api; menggantikan puluhan hitungan per titik */
const DERAU = (() => { const N = 1024, T = 32, h = new Float32Array(T * 4 * T * 4), s4 = (x, y, m, o) => { const f = v => v * v * (3 - 2 * v), i = Math.floor(x), j = Math.floor(y), a = f(x - i), b = f(y - j), g = (p, q) => hash(((p % m) + m) % m * 157 + ((q % m) + m) % m * 311 + o); return lerp(lerp(g(i, j), g(i + 1, j), a), lerp(g(i, j + 1), g(i + 1, j + 1), a), b); };
  const F = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * T, v = y / N * T; F[y * N + x] = s4(u, v, T, .5) * .55 + s4(u * 2, v * 2, T * 2, 7.5) * .3 + s4(u * 4, v * 4, T * 4, 19.5) * .15; }
  const D = new Uint8Array(N * N * 4), q = v => Math.max(0, Math.min(255, Math.round(v * 255))); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, a = F[i]; D[i * 4] = q(a); D[i * 4 + 1] = q((F[y * N + (x + 7) % N] - a) * 1.4 + .5); D[i * 4 + 2] = q((F[(y + 7) % N * N + x] - a) * 1.4 + .5); D[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(D, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; })();
const GLSL_DERAU = `uniform sampler2D tDerau;vec3 derau(vec2 p,float kabur){vec3 q=texture2D(tDerau,p/32.,kabur).rgb;return vec3(q.r,(q.gb-.5)/1.4);}vec3 derau(vec2 p){return derau(p,0.);}`;
