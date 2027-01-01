/* Kain digenggam lalu jatuh, dan kertas diremas. Dipanen dari 070 Tujuh Provinsi (31 Des 2026, belum dinilai user). Pakai: salin ke adegan sesudah kit seri dimuat.
   Butuh dari kerangka adegan: THREE, DUNIA, mStd, C, lerp, sst, M3. */
/*@KIT kain*/
/* kain(G, k, w, rebah, arah): G = [x, y, z] kepalan yang memegang, k 0..1 (0 digenggam berlipat, .5 mengembang di udara, 1 rebah berkerut di lantai), w = jam dunia,
   rebah = [x, y, z] tempat jatuhnya, arah = putaran mendatar dalam radian. Gerak lambat: beri k dan w dari jam dunia, bukan jam video. */
const NU = 34, NV = 30, KG = new THREE.PlaneGeometry(1, 1, NU, NV), KAIN = new THREE.Mesh(KG, mStd('#ece9df', .93, 0, {side: THREE.DoubleSide, emissive: C('#c9ced2'), emissiveIntensity: .42})); KAIN.castShadow = KAIN.receiveShadow = true; KAIN.frustumCulled = false; KAIN.visible = false; DUNIA.add(KAIN);
/* pegang = titik tangan; lepas 0..1 = jatuh; rebah = [x, y, z] tempatnya di geladak */
function kain(G, k, w, rebah, arah = 0) { const P = KG.attributes.position, e = k * k * (3 - 2 * k), mb = sst(.05, .5, k), d = sst(.62, 1, k); let i = 0; KAIN.visible = true;
  for (let b = 0; b <= NV; b++) for (let a = 0; a <= NU; a++, i++) { const u = a / NU - .5, v = b / NV, s1 = Math.sin(a * .95 + v * 2.2), s2 = Math.sin(a * .41 + b * .23 + 1.7), g = .010 + .175 * v ** .75;
    /* digenggam: berkumpul di kepalan, jatuh berlipat ke bawah */
    const x0 = u * 2 * g + .010 * s2, y0 = -.035 - v * (.60 + .10 * Math.sin(a * .5)), z0 = (.003 + .052 * v ** .8) * s1 + .02 * Math.sin(w * 1.8 + v * 3) * v;
    /* melayang: mengembang seperti payung lalu miring */
    const x1 = u * .95, y1 = .13 * Math.cos(u * 3.4) * Math.cos((v - .5) * 3) + .05 * Math.sin(u * 9 + w * 9) + .045 * Math.sin(v * 8 - w * 7) + (v - .5) * .24, z1 = (v - .5) * .74;
    /* rebah: berkerut di atas papan */
    const x2 = u * .98 + .03 * s2, z2 = (v - .5) * .78 + .03 * s1 * v, y2 = .010 + .055 * Math.max(0, .55 * s2 + .45 * Math.sin(a * .72 - b * .37)) * (1 - 1.5 * u * u) + .04 * Math.exp(-((u + .1) ** 2 + (v - .45) ** 2) * 22);
    const p = [lerp(lerp(x0, x1, mb), x2, d), lerp(lerp(y0, y1, mb), y2, d), lerp(lerp(z0, z1, mb), z2, d)], q = M3(G, rebah || G, sst(0, 1, k)), y = lerp(G[1], rebah ? rebah[1] : G[1], Math.min(1, e * 1.0)); const c = Math.cos(arah), s = Math.sin(arah);
    P.setXYZ(i, q[0] + p[0] * c + p[2] * s, y + p[1], q[2] - p[0] * s + p[2] * c); } P.needsUpdate = true; KG.computeVertexNormals(); }
/*@KIT remas*/
/* remas(geo, asal, k): geo = PlaneGeometry(.21, .28, 24, 32), asal = salinan titiknya sebelum diremas (geo.attributes.position.array.slice()), k 0..1. Tulisan di kertas ikut berkerut. */
function remas(geo, asal, k) { const P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const x = asal[i * 3], y = asal[i * 3 + 1], n = Math.sin(x * 58 + y * 31) * Math.cos(y * 47 - x * 22), m = Math.sin(x * 23 - y * 66 + 1.3); P.setXYZ(i, x * (1 - .34 * k) + .010 * k * m, y * (1 - .30 * k) + .010 * k * n, .006 * Math.sin(x * 14) + k * (.034 * n + .020 * m)); } P.needsUpdate = true; geo.computeVertexNormals(); }
