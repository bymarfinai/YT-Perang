/* =====================================================================
   YT-Perang prop kit — detailed, generic (no insignia) 3D assets.
   Every asset follows the detail standard: correct primary silhouette,
   10–20 secondary parts, tertiary detail (bolts, seams, panel lines),
   real moving parts, weathering.
     const P = YTProps(THREE, {mesh, M, TX, rep, oliveTex, grime, prof, mergeGeos, L_FX});
     P.plane({body, trim})        x = nose, y = up, z = span. userData.prop / .disc
     P.dozer()                    x = blade end. userData.track(distance)
     P.wheel(r, w, opts)          axis = z
     P.compressor(), P.fieldGun(mat)
     P.landingCraft()             x = ramp end
     P.winch()                    drum axis = x, cable leaves drum top (0, 1.03, 0)
     P.beachHut(a, b), P.umbrella(a, b), P.deckChair(a, b)
   ===================================================================== */
(function (root) {
  root.YTProps = function (THREE, K) {
    const { mesh, TX, rep, oliveTex, grime, prof, mergeGeos, L_FX } = K;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
    const std = (color, r = .7, m = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: r, metalness: m, ...extra });
    const painted = (color, r = .75) => new THREE.MeshStandardMaterial({ map: oliveTex, color, roughness: r, metalness: .06 });
    const dirty = (color, r = .78) => new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color, roughness: r, metalness: .05 });
    const steel = std('#6b6a66', .5, .12), steelD = std('#3e3c39', .6, .1), rubber = std('#252322', .92), chrome = std('#b9bcc0', .3, .2);
    const glass = std('#9cc4d8', .12, .1, { transparent: true, opacity: .8 });
    function flip(geo) { geo = geo.index ? geo.toNonIndexed() : geo; for (const k of ['position', 'normal', 'uv']) { const a = geo.attributes[k]; if (!a) continue; const s = a.itemSize, arr = a.array; for (let i = 0; i < arr.length; i += 3 * s) for (let j = 0; j < s; j++) { const t = arr[i + s + j]; arr[i + s + j] = arr[i + 2 * s + j]; arr[i + 2 * s + j] = t; } a.needsUpdate = true; } return geo; }
    const mirrorZ = geo => flip(geo.clone().scale(1, 1, -1));
    // many small parts of one material → one draw call
    function merged(g, parts, mat, cast = true) { const m = mesh(mergeGeos(parts), mat, cast); g.add(m); return m; }
    // fake AO: darker low/inside, lighter on top (needs its own material)
    function shadeY(m, y0, y1, lo = .5, hi = 1.12, cx = 0, cz = 0, rad = 0) { const g = m.geometry, p = g.attributes.position, c = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { let k = Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0))); if (rad) k *= .65 + .35 * Math.min(1, Math.hypot(p.getX(i) - cx, p.getZ(i) - cz) / rad); const v = lo + (hi - lo) * k; c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = v; }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3)); m.material = m.material.clone(); m.material.vertexColors = true; return m; }
    const cyl = (r, l, axis = 'y', seg = 10, r2) => { const c = new THREE.CylinderGeometry(r2 ?? r, r, l, seg); if (axis === 'x') c.rotateZ(-Math.PI / 2); if (axis === 'z') c.rotateX(Math.PI / 2); return c; };
    const at = (geo, x, y, z) => geo.translate(x, y, z);
    // rod between two points
    function rodGeo(a, b, r, seg = 8) { const d = b.clone().sub(a), L = d.length(); const g = new THREE.CylinderGeometry(r, r, L, seg); g.translate(0, L / 2, 0);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z); return g; }
    function stripeTex(a, b, n = 8, vertical = true, w = 128) { const c = document.createElement('canvas'); c.width = w; c.height = w; const g = c.getContext('2d');
      for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; vertical ? g.fillRect(i * w / n, 0, w / n + 1, w) : g.fillRect(0, i * w / n, w, w / n + 1); }
      g.globalAlpha = .18; for (let i = 0; i < 160; i++) { g.fillStyle = i % 2 ? '#000' : '#fff'; g.fillRect(Math.random() * w, Math.random() * w, 6, 1); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

    /* ---------------- wheel (axis z): tyre with tread, rim, hub, lug nuts ---------------- */
    function wheel(r = .45, w = .3, o = {}) {
      const g = new THREE.Group(), rimM = o.rim || painted('#5f6340'), tyre = o.tyre || rubber;
      const tube = w * .5;
      add(g, new THREE.TorusGeometry(r - tube * .8, tube, 10, 30), tyre);
      add(g, cyl(r - tube * .55, w * .92, 'z', 28), tyre);
      // tread blocks
      const tr = []; const n = Math.round(r * 40); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const b = new THREE.BoxGeometry(.05, .045, w * .8); b.rotateZ(a); b.translate(Math.cos(a) * (r - .01), Math.sin(a) * (r - .01), 0); tr.push(b); }
      merged(g, tr, tyre);
      [-1, 1].forEach(k => { add(g, cyl(r * .62, .03, 'z', 24), rimM, 0, 0, k * w * .47); add(g, new THREE.TorusGeometry(r * .62, .02, 6, 24), steelD, 0, 0, k * w * .48);
        add(g, cyl(r * .22, .08, 'z', 14), rimM, 0, 0, k * w * .5);
        const nuts = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; nuts.push(at(cyl(.022, .05, 'z', 6), Math.cos(a) * r * .32, Math.sin(a) * r * .32, k * w * .52)); } merged(g, nuts, steel, false);
        add(g, cyl(r * .09, .06, 'z', 10), steelD, 0, 0, k * w * .56); });
      return g;
    }

    /* ---------------- airfoil surfaces ---------------- */
    function airfoilShape(chord, t = .13, n = 14) {
      const yt = x => 5 * t * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4);
      const sh = new THREE.Shape(); const X = x => (.3 - x) * chord;
      for (let i = 0; i <= n; i++) { const x = 1 - (i / n) ** 1.6; i ? sh.lineTo(X(x), yt(x) * chord) : sh.moveTo(X(x), yt(x) * chord); }
      for (let i = 1; i < n; i++) { const x = (i / n) ** 1.6; sh.lineTo(X(x), -yt(x) * chord); }
      sh.closePath(); return sh;
    }
    // wing panel extruded along +z, tapered/swept/dihedral
    function wingGeo(span, root, tip, sweep = 0, dihedral = 0, t = .13) {
      const geo = new THREE.ExtrudeGeometry(airfoilShape(root, t), { depth: span, bevelEnabled: false, steps: 2 });
      const p = geo.attributes.position; const k = tip / root;
      for (let i = 0; i < p.count; i++) { const f = p.getZ(i) / span, s = 1 + (k - 1) * f; p.setX(i, p.getX(i) * s - sweep * f); p.setY(i, p.getY(i) * s + dihedral * f); }
      geo.computeVertexNormals(); return geo;
    }

    /* ---------------- generic WW2 single-engine plane ---------------- */
    function plane(o = {}) {
      const g = new THREE.Group(), body = painted(o.body || '#8b938c', .6), trim = std(o.trim || '#5f6660', .6, .08), dark = std('#2a2826', .7), line = std('#3a3a38', .8);
      // fuselage (lathe, x = nose)
      const prof2 = [[-4.42, .03], [-4.3, .14], [-3.6, .3], [-2.6, .44], [-1.4, .58], [-.3, .7], [.8, .78], [2.0, .81], [2.75, .82]];
      const rAt = x => { for (let i = 1; i < prof2.length; i++) if (x <= prof2[i][0]) { const [x0, r0] = prof2[i - 1], [x1, r1] = prof2[i]; return r0 + (r1 - r0) * (x - x0) / (x1 - x0); } return .82; };
      const fus = new THREE.LatheGeometry(prof2.map(([x, r]) => new THREE.Vector2(r, x)), 28); fus.rotateZ(-Math.PI / 2);
      grime(fus, -.75, .1, '#55534c'); add(g, fus, new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: o.body || '#8b938c', roughness: .6, metalness: .06 }));
      // panel lines (raised hoops) + access hatch + step
      merged(g, [-3.4, -2.3, -1.1, .3, 1.7].map(x => { const r = rAt(x) + .004; const t = new THREE.TorusGeometry(r, .012, 4, 32); t.rotateY(Math.PI / 2); return at(t, x, 0, 0); }), line, false);
      const hatch = new THREE.BoxGeometry(.55, .4, .02); add(g, hatch, trim, -1.7, .05, rAt(-1.7) - .02, 0, 0, 0);
      add(g, new THREE.BoxGeometry(.18, .04, .1), steelD, -.9, -.55, .62);
      // engine: cowling, lip, cylinder heads, gills, exhausts, spinner
      const cowl = new THREE.CylinderGeometry(.8, .84, .95, 32, 1, true); cowl.rotateZ(-Math.PI / 2); const cm = trim.clone(); cm.side = THREE.DoubleSide; add(g, cowl, cm, 3.22, 0, 0);
      const lip = new THREE.TorusGeometry(.79, .055, 8, 32); lip.rotateY(Math.PI / 2); add(g, lip, trim, 3.7, 0, 0);
      add(g, cyl(.76, .05, 'x', 28), dark, 3.55, 0, 0);
      const heads = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; for (let f = 0; f < 4; f++) { const b = new THREE.BoxGeometry(.03, .2, .2); b.rotateX(a); b.translate(3.6 - f * .045, Math.cos(a) * .5, Math.sin(a) * .5); heads.push(b); } } merged(g, heads, steel, false);
      add(g, cyl(.24, .12, 'x', 16), steelD, 3.62, 0, 0);
      const gills = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const b = new THREE.BoxGeometry(.22, .015, .26); b.rotateZ(-.35); b.translate(0, .84, 0); b.rotateX(a); b.translate(2.68, 0, 0); gills.push(b); } merged(g, gills, trim, false);
      const ex = []; [-1, 1].forEach(k => { for (let i = 0; i < 4; i++) { const c = cyl(.045, .3, 'x', 8); c.rotateY(k * .35); ex.push(at(c, 2.45 - i * .02, -.18 - i * .13, k * .8)); } }); merged(g, ex, std('#5a3d2e', .8), false);
      [-1, 1].forEach(k => { const soot = mesh(new THREE.PlaneGeometry(1.5, .32), new THREE.MeshBasicMaterial({ color: '#2d2b29', transparent: true, opacity: .42, depthWrite: false }), false, false);
        soot.position.set(1.5, -.36, k * (rAt(1.5) + .012)); soot.rotation.y = k < 0 ? Math.PI : 0; soot.layers.set(L_FX); g.add(soot); });
      const prop = new THREE.Group(); prop.position.set(3.78, 0, 0); g.add(prop);
      add(prop, new THREE.ConeGeometry(.3, .6, 20).rotateZ(-Math.PI / 2), trim, .3, 0, 0); add(prop, cyl(.31, .06, 'x', 20), trim, 0, 0, 0);
      const bladeSh = new THREE.Shape(); bladeSh.moveTo(-.06, .1); bladeSh.lineTo(.07, .1); bladeSh.quadraticCurveTo(.1, .6, .055, 1.5); bladeSh.quadraticCurveTo(0, 1.62, -.05, 1.5); bladeSh.quadraticCurveTo(-.08, .6, -.06, .1);
      const bg = new THREE.ExtrudeGeometry(bladeSh, { depth: .03, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 1, steps: 1, curveSegments: 6 }); bg.translate(0, 0, -.015);
      { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = .65 + .6 * Math.min(1, y / 1.55); const x = p.getX(i), z = p.getZ(i); p.setX(i, x * Math.cos(a) - z * Math.sin(a)); p.setZ(i, x * Math.sin(a) + z * Math.cos(a)); } bg.computeVertexNormals(); }
      bg.rotateY(Math.PI / 2); const bm = std('#2a2624', .6);
      for (let i = 0; i < 3; i++) { const b = mesh(bg, bm); b.rotation.x = i / 3 * Math.PI * 2; prop.add(b); const tipP = mesh(new THREE.BoxGeometry(.035, .12, .1), std('#e3bf55', .5)); tipP.position.y = 1.5; b.add(tipP); }
      const disc = mesh(new THREE.CircleGeometry(1.62, 32).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#222', transparent: true, opacity: .16, depthWrite: false }), false, false); disc.position.x = .08; disc.layers.set(L_FX); prop.add(disc);
      // wings (low wing, airfoil section, taper, sweep, dihedral)
      const wg = wingGeo(5.4, 2.2, 1.05, .35, .42, .14);
      [wg, mirrorZ(wg)].forEach((geo, i) => { const w = add(g, geo, body, .75, -.42, 0); });
      // rounded tips + nav lights + pitot
      [-1, 1].forEach(k => { const tipG = new THREE.SphereGeometry(1, 18, 10); tipG.scale(.55, .07, .22); add(g, tipG, body, .75 - .35 + .05, -.42 + .42, k * 5.4);
        add(g, new THREE.SphereGeometry(.06, 10, 8), std(k < 0 ? '#e23b2e' : '#2fbf5a', .3, 0, { emissive: k < 0 ? '#7a1010' : '#0f5a26' }), .75 - .35 + .3, -.0, k * 5.58); });
      add(g, cyl(.018, .6, 'x', 6), chrome, 1.45, -.18, -4.2);
      // wing panel lines: spar line, aileron + flap hinge lines, chordwise ribs
      const wl = [];
      [-1, 1].forEach(k => { const zf = z => k * z, xAt = (f, z) => .75 + (.3 - f) * (2.2 + (1.05 - 2.2) * z / 5.4) - .35 * z / 5.4, yAt = z => -.42 + .42 * z / 5.4 + .1 * (1 - .4 * z / 5.4);
        const seg2 = (f, z0, z1) => { const a = V(xAt(f, z0), yAt(z0) + .02, zf(z0)), b = V(xAt(f, z1), yAt(z1) + .02, zf(z1)); wl.push(rodGeo(a, b, .012, 4)); };
        seg2(.74, 3.0, 5.25); seg2(.74, .85, 2.9); seg2(.25, .85, 5.2);
        [.85, 2.95, 3.0].forEach(z => { const a = V(xAt(.74, z), yAt(z) + .02, zf(z)), b = V(xAt(.98, z), yAt(z) + .005, zf(z)); wl.push(rodGeo(a, b, .012, 4)); });
        [1.8, 4.2].forEach(z => { const a = V(xAt(.05, z), yAt(z) + .02, zf(z)), b = V(xAt(.74, z), yAt(z) + .03, zf(z)); wl.push(rodGeo(a, b, .008, 4)); }); });
      merged(g, wl, line, false);
      // wing-root fillets + belly radiator scoop
      [-1, 1].forEach(k => { const f = new THREE.SphereGeometry(1, 16, 10); f.scale(1.25, .32, .3); add(g, f, body, .55, -.38, k * .62); });
      const scoop = prof([[-.9, -.95], [.6, -.95], [.75, -.7], [-.9, -.62]], .7, .05); add(g, scoop, trim, .2, 0, 0);
      add(g, new THREE.BoxGeometry(.06, .22, .56), dark, .78, -.82, 0);
      // cockpit: canopy glass + frames + windscreen + headrest + antenna mast & wire
      const can = add(g, new THREE.SphereGeometry(.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), glass, .55, .62, 0); can.scale.set(1.95, .82, .8);
      const fr = []; [-.25, .25, .75, 1.2].forEach(x => { const t = new THREE.TorusGeometry(.4 * Math.sqrt(Math.max(.05, 1 - ((x - .55) / .98) ** 2)), .022, 5, 16, Math.PI); t.rotateY(Math.PI / 2); fr.push(at(t, x, .62, 0)); });
      fr.push(rodGeo(V(-.42, .62 + .05, 0), V(1.5, .62 + .05, 0), .02, 5)); { const r2 = rodGeo(V(-.4, .98, 0), V(1.45, .98, 0), .025, 5); fr.push(r2); }
      merged(g, fr, trim, false);
      add(g, new THREE.BoxGeometry(.12, .3, .26), dark, -.25, .86, 0);
      const mast = new THREE.BoxGeometry(.05, .55, .1); mast.rotateZ(.35); add(g, mast, trim, -.8, 1.0, 0);
      g.add(mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(-.9, 1.25, 0), V(-4.05, 1.62, 0)), 2, .008, 4), dark, false, false));
      // tailplane (airfoil, both sides) + elevator hinge, fin + separate rudder + trim tab
      const tp = wingGeo(1.9, 1.15, .6, .25, .05, .1); [tp, mirrorZ(tp)].forEach(geo => add(g, geo, body, -3.65, .08, 0));
      const tl = []; [-1, 1].forEach(k => tl.push(rodGeo(V(-3.65 - .38, .16, k * .15), V(-3.65 - .25 - .55 * .1, .17, k * 1.85), .01, 4))); merged(g, tl, line, false);
      const finS = new THREE.Shape(); finS.moveTo(.55, 0); finS.quadraticCurveTo(-.1, .35, -.35, 1.25); finS.lineTo(-.62, 1.32); finS.lineTo(-.6, 0); finS.closePath();
      const fg = new THREE.ExtrudeGeometry(finS, { depth: .07, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2, curveSegments: 8 }); fg.translate(0, 0, -.035); add(g, fg, body, -3.55, .22, 0);
      const rudS = new THREE.Shape(); rudS.moveTo(0, -.25); rudS.lineTo(0, 1.32); rudS.quadraticCurveTo(-.45, 1.3, -.5, .7); rudS.lineTo(-.42, -.25); rudS.closePath();
      const rg = new THREE.ExtrudeGeometry(rudS, { depth: .05, bevelEnabled: true, bevelThickness: .025, bevelSize: .025, bevelSegments: 2, curveSegments: 8 }); rg.translate(0, 0, -.025);
      const rud = add(g, rg, trim, -4.2, .22, 0); add(rud, new THREE.BoxGeometry(.18, .2, .07), steelD, -.38, .05, 0);
      // landing gear: oleo + torque link + door + detailed wheel; tail wheel with fork
      [-1, 1].forEach(k => { const z = k * 1.45;
        add(g, cyl(.075, .55), steel, 1.1, -.72, z); add(g, cyl(.048, .5), chrome, 1.1, -1.12, z);
        const tl1 = new THREE.BoxGeometry(.04, .25, .05); add(g, tl1, steelD, 1.18, -.95, z, 0, 0, .5); add(g, tl1, steelD, 1.18, -1.15, z, 0, 0, -.5);
        add(g, new THREE.BoxGeometry(.55, .62, .025), trim, 1.1, -.8, z + k * .12);
        const wh = wheel(.3, .17, { rim: trim }); wh.position.set(1.1, -1.4, z - k * .05); g.add(wh); });
      add(g, new THREE.BoxGeometry(.04, .3, .14), steelD, -3.95, -.25, 0, 0, 0, .3); const tw = wheel(.11, .07, { rim: trim }); tw.position.set(-4.0, -.42, 0); g.add(tw);
      g.userData.prop = prop; g.userData.disc = disc; g.userData.rudder = rud; return g;
    }

    /* ---------------- generic crawler dozer with cable-controlled blade ---------------- */
    function dozer(o = {}) {
      const g = new THREE.Group(), body = painted(o.body || '#6f7046'), bodyD = dirty(o.body || '#6f7046'), D = Math.PI / 180;
      // track path (x along, y up)
      const idl = [1.35, .42, .38], spr = [-1.45, .5, .47], v2 = (x, y) => new THREE.Vector2(x, y);
      const path = new THREE.CurvePath();
      const iA = v2(idl[0] + idl[2] * Math.cos(-115 * D), idl[1] + idl[2] * Math.sin(-115 * D)), sB = v2(spr[0] + spr[2] * Math.cos(245 * D), spr[1] + spr[2] * Math.sin(245 * D));
      path.add(new THREE.LineCurve(v2(-1.2, .03), v2(1.1, .03))); path.add(new THREE.LineCurve(v2(1.1, .03), iA));
      path.add(new THREE.EllipseCurve(idl[0], idl[1], idl[2], idl[2], -115 * D, 90 * D, false, 0));
      path.add(new THREE.LineCurve(v2(idl[0], idl[1] + idl[2]), v2(spr[0], spr[1] + spr[2])));
      path.add(new THREE.EllipseCurve(spr[0], spr[1], spr[2], spr[2], 90 * D, 245 * D, false, 0)); path.add(new THREE.LineCurve(sB, v2(-1.2, .03)));
      const LEN = path.getLength(), N = Math.round(LEN / .19), TS = 600, samp = [];
      for (let i = 0; i < TS; i++) { const u = i / TS, p = path.getPointAt(u), t = path.getTangentAt(u); samp.push([p.x, p.y, Math.atan2(t.y, t.x)]); }
      const linkG = mergeGeos([new THREE.BoxGeometry(.18, .045, .52), new THREE.BoxGeometry(.035, .06, .52).translate(0, -.05, 0), new THREE.BoxGeometry(.07, .07, .09).translate(0, .055, -.1), new THREE.BoxGeometry(.07, .07, .09).translate(0, .055, .1)]);
      const TZ = .95, tracks = [-1, 1].map(k => { const im = new THREE.InstancedMesh(linkG, steelD, N); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.userData.k = k; g.add(im); return im; });
      const spin = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p3 = V(0, 0, 0), s1 = V(1, 1, 1);
      [-1, 1].forEach(k => { const z = k * TZ;
        add(g, grime(new THREE.BoxGeometry(2.45, .3, .3).translate(-.05, .42, z), .2, .7, '#5e4f3d'), bodyD);                                  // track frame
        add(g, new THREE.BoxGeometry(2.2, .06, .5), steelD, -.05, .6, z);                                   // frame top plate
        for (let i = 0; i < 5; i++) { const r = new THREE.Group(); r.position.set(-.95 + i * .48, .2, z); g.add(r); add(r, cyl(.14, .36, 'z', 16), steel); add(r, cyl(.16, .06, 'z', 16), steelD, 0, 0, .13); add(r, cyl(.16, .06, 'z', 16), steelD, 0, 0, -.13); spin.push([r, .16]); }
        const cr = new THREE.Group(); cr.position.set(-.1, .74, z); g.add(cr); add(cr, cyl(.1, .3, 'z', 14), steel); spin.push([cr, .1]);
        const sp = new THREE.Group(); sp.position.set(spr[0], spr[1], z); g.add(sp); add(sp, cyl(.4, .34, 'z', 24), steelD); add(sp, cyl(.18, .42, 'z', 14), steel);
        const teeth = []; for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2; const b = new THREE.BoxGeometry(.1, .12, .3); b.rotateZ(a); b.translate(Math.cos(a) * .43, Math.sin(a) * .43, 0); teeth.push(b); } merged(sp, teeth, steelD);
        const bl = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bl.push(at(cyl(.025, .48, 'z', 6), Math.cos(a) * .12, Math.sin(a) * .12, 0)); } merged(sp, bl, steel, false); spin.push([sp, .47]);
        const id = new THREE.Group(); id.position.set(idl[0], idl[1], z); g.add(id); add(id, cyl(.34, .3, 'z', 24), steel); add(id, cyl(.37, .06, 'z', 24), steelD, 0, 0, .14); add(id, cyl(.37, .06, 'z', 24), steelD, 0, 0, -.14); add(id, cyl(.1, .44, 'z', 12), steelD); spin.push([id, .38]);
        add(g, cyl(.09, .7, 'x', 12), steel, .75, .42, z + k * .17);                                       // recoil spring housing
        // fender over the operator area
        add(g, new THREE.BoxGeometry(1.3, .04, .62), body, -1.1, 1.03, z); add(g, new THREE.BoxGeometry(1.3, .12, .03), body, -1.1, .98, z + k * .31);
      });
      function track(dist) { const off = dist / LEN; for (const im of tracks) { for (let i = 0; i < N; i++) { let u = (i / N - off) % 1; if (u < 0) u += 1; const [x, y, a] = samp[Math.floor(u * TS) % TS]; p3.set(x, y, im.userData.k * TZ); q.setFromEuler(e.set(0, 0, a)); m4.compose(p3, q, s1); im.setMatrixAt(i, m4); } im.instanceMatrix.needsUpdate = true; }
        spin.forEach(([o2, r]) => o2.rotation.z = -dist / r); }
      // main frame + engine hood
      add(g, new THREE.BoxGeometry(2.8, .25, .8), steelD, -.15, .62, 0);
      const hood = grime(prof([[-.9, .74], [1.22, .74], [1.3, .9], [1.3, 1.5], [1.2, 1.58], [-.9, 1.58]], 1.0, .045), .75, 1.3, '#5e4f3d'); add(g, hood, bodyD);
      // louvers (both sides), side-door seams, hood hinge, lifting eyes
      const lv = [], seams = [];
      [-1, 1].forEach(k => { for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const b = new THREE.BoxGeometry(.1, .03, .03); b.rotateZ(-.5); lv.push(at(b, .12 + i * .14, 1.12 + r * .12, k * .515)); }
        [[-.2, 1.35], [1.05, 1.35]].forEach(([x]) => seams.push(at(new THREE.BoxGeometry(.015, .7, .012), x, 1.15, k * .51)));
        seams.push(at(new THREE.BoxGeometry(1.3, .015, .012), .42, 1.5, k * .51)); });
      merged(g, lv, steelD, false); merged(g, seams, steelD, false);
      add(g, cyl(.025, 2.0, 'x', 8), steel, .2, 1.6, 0);
      [[-.6, .3], [.9, -.3]].forEach(([x, z]) => { const eye = new THREE.TorusGeometry(.06, .018, 6, 12); add(g, eye, steel, x, 1.66, z); });
      // radiator grille + guard + cap + headlights + pull hook
      add(g, new THREE.BoxGeometry(.07, .78, .96), body, 1.34, 1.13, 0);
      merged(g, [...Array(10)].map((_, i) => at(new THREE.BoxGeometry(.04, .66, .025), 1.39, 1.13, -.4 + i * .089)).concat([0, 1, 2].map(i => at(new THREE.BoxGeometry(.04, .025, .9), 1.4, .9 + i * .23, 0))), steelD, false);
      add(g, cyl(.06, .08), steel, 1.15, 1.63, 0);
      [-1, 1].forEach(k => { add(g, cyl(.1, .14, 'x', 16), body, 1.32, 1.66, k * .36); add(g, cyl(.08, .02, 'x', 16), std('#fff3c2', .2, 0, { emissive: '#3a3420' }), 1.4, 1.66, k * .36); add(g, new THREE.TorusGeometry(.1, .012, 5, 14).rotateY(Math.PI / 2), steelD, 1.41, 1.66, k * .36); });
      add(g, new THREE.TorusGeometry(.08, .025, 6, 12).rotateY(Math.PI / 2), steelD, 1.42, .62, 0);
      // exhaust with muffler + rain cap, air pre-cleaner bowl
      add(g, cyl(.055, .8), steelD, .72, 1.98, -.25); add(g, cyl(.1, .3, 'y', 14), std('#3b2e26', .9), .72, 1.82, -.25);
      add(g, new THREE.BoxGeometry(.16, .015, .16), steelD, .74, 2.39, -.25, 0, 0, .35);
      add(g, cyl(.045, .4), steel, .98, 1.78, .25); add(g, cyl(.11, .2, 'y', 16), std('#c9d6c6', .2, 0, { transparent: true, opacity: .75 }), .98, 2.06, .25); add(g, cyl(.12, .04, 'y', 16), steelD, .98, 2.18, .25);
      // operator station: instrument panel, seat, fuel tank, levers
      add(g, new THREE.BoxGeometry(.06, .45, .9), steelD, -.93, 1.3, 0);
      merged(g, [-.25, 0, .25].map(z => at(cyl(.05, .02, 'x', 14), -.97, 1.38, z)), std('#e8e2d0', .4), false);
      add(g, new THREE.BoxGeometry(.55, .04, 1.9), steelD, -1.25, 1.02, 0);
      add(g, new THREE.BoxGeometry(.42, .22, .42), steelD, -1.25, 1.15, 0); add(g, new THREE.BoxGeometry(.48, .1, .5), std('#3a2a22', .9), -1.25, 1.31, 0);
      add(g, new THREE.BoxGeometry(.08, .48, .5), std('#3a2a22', .9), -1.5, 1.58, 0, 0, 0, -.18);
      add(g, cyl(.3, 1.4, 'z', 20), body, -1.78, 1.6, 0); add(g, cyl(.06, .08), steel, -1.78, 1.93, .45);
      [[-.15, '#c0302f'], [.15, '#1b1b1b'], [-.35, '#1b1b1b'], [.35, '#c0302f']].forEach(([z, c]) => { const a = V(-.95, 1.05, z), b = V(-1.05, 1.55, z * 1.05); g.add(mesh(rodGeo(a, b, .02), steel)); add(g, new THREE.SphereGeometry(.045, 10, 8), std(c, .5), b.x, b.y, b.z); });
      // rear cable control unit + drawbar
      add(g, new THREE.BoxGeometry(.45, .5, .7), body, -2.0, .98, 0); add(g, cyl(.16, .5, 'z', 18), steel, -2.0, 1.32, 0);
      add(g, cyl(.13, .05, 'z', 18), steelD, -2.0, 1.32, .27); add(g, cyl(.13, .05, 'z', 18), steelD, -2.0, 1.32, -.27);
      add(g, new THREE.BoxGeometry(.5, .12, .3), steelD, -2.1, .55, 0); add(g, cyl(.04, .14), steel, -2.25, .62, 0);
      // blade: curved moldboard (solid crescent), cutting edge, end bits, back ribs, spill lip
      const R = .95, cx = 3.0, cy = .75, A0 = .72, T = .07, sh = new THREE.Shape(), nA = 18;
      for (let i = 0; i <= nA; i++) { const ph = -A0 + 2 * A0 * i / nA; const x = cx - (R + T) * Math.cos(ph), y = cy + (R + T) * Math.sin(ph); i ? sh.lineTo(x, y) : sh.moveTo(x, y); }
      for (let i = nA; i >= 0; i--) { const ph = -A0 + 2 * A0 * i / nA; sh.lineTo(cx - R * Math.cos(ph), cy + R * Math.sin(ph)); }
      const bladeGeo = new THREE.ExtrudeGeometry(sh, { depth: 3.0, bevelEnabled: false }); bladeGeo.translate(0, 0, -1.5); grime(bladeGeo, .1, .7, '#5e4f3d'); add(g, bladeGeo, dirty(o.body || '#6f7046', .7));
      const lowY = cy - R * Math.sin(A0), lowX = cx - R * Math.cos(A0), topY = cy + R * Math.sin(A0), topX = lowX;
      add(g, new THREE.BoxGeometry(.1, .14, 3.04), steel, lowX + .02, lowY + .02, 0);
      [-1, 1].forEach(k => add(g, prof([[lowX - .12, lowY], [lowX + .2, lowY], [topX + .05, topY], [topX - .14, topY]], .05, .015), body, 0, 0, k * 1.52));
      merged(g, [-1.1, -.37, .37, 1.1].map(z => at(new THREE.BoxGeometry(.1, topY - lowY - .1, .07), lowX - .12, cy, z)), body);
      add(g, new THREE.BoxGeometry(.14, .06, 3.0), body, topX - .05, topY + .02, 0);
      // push arms (C-frame) with trunnions + diagonal braces
      [-1, 1].forEach(k => { const z = k * 1.33; g.add(mesh(rodGeo(V(-.2, .45, z), V(lowX - .14, .45, z), .09, 8), body)); add(g, new THREE.SphereGeometry(.12, 12, 10), steel, -.2, .45, z);
        g.add(mesh(rodGeo(V(.9, .48, z), V(lowX - .14, cy + .3, k * .9), .05, 8), body)); });
      // A-frame mast + sheaves + cable from control unit to blade
      const af = []; [-1, 1].forEach(k => af.push(rodGeo(V(1.3, .95, k * .45), V(2.0, 2.15, 0), .045, 8))); merged(g, af, body);
      add(g, cyl(.15, .06, 'z', 18), steel, 2.05, 2.2, 0); add(g, cyl(.1, .06, 'z', 14), steel, -1.95, 1.95, 0); add(g, cyl(.05, .3, 'y', 8), steelD, -1.95, 1.7, 0);
      const cab = new THREE.CatmullRomCurve3([V(-2.0, 1.48, 0), V(-1.95, 2.05, 0), V(.2, 2.0, 0), V(2.0, 2.35, 0), V(2.18, 2.2, 0), V(2.2, topY + .3, 0)]);
      g.add(mesh(new THREE.TubeGeometry(cab, 40, .018, 5), std('#2a2624', .6), false, false));
      add(g, new THREE.BoxGeometry(.16, .22, .12), steelD, 2.2, topY + .18, 0);
      track(0); g.userData.track = track; return g;
    }

    /* ---------------- trailer air compressor ---------------- */
    function compressor(o = {}) {
      const g = new THREE.Group(), body = painted(o.body || '#6f7046'), red = std('#a8322c', .55, .05);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.7, .1, .08), 0, .42, k * .32)).concat([-.7, 0, .7].map(x => at(new THREE.BoxGeometry(.08, .08, .7), x, .42, 0))), steelD);
      add(g, cyl(.04, 1.1, 'z'), steel, -.15, .25, 0);
      [-1, 1].forEach(k => { const w = wheel(.25, .14); w.position.set(-.15, .25, k * .5); g.add(w);
        const fs = new THREE.Shape(); const n = 12; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; const x = Math.cos(a) * .34, y = Math.sin(a) * .34; i ? fs.lineTo(x, y) : fs.moveTo(x, y); } for (let i = n; i >= 0; i--) { const a = Math.PI * i / n; fs.lineTo(Math.cos(a) * .3, Math.sin(a) * .3); }
        const fg = new THREE.ExtrudeGeometry(fs, { depth: .18, bevelEnabled: false }); fg.translate(0, 0, -.09); add(g, fg, body, -.15, .27, k * .5); });
      // receiver tank with domed ends, saddle straps, drain cock
      add(g, cyl(.3, 1.2, 'x', 24), red, -.05, .78, 0);
      [-1, 1].forEach(k => { const d = new THREE.SphereGeometry(.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); d.rotateZ(-k * Math.PI / 2); d.scale(.45, 1, 1); add(g, d, red, -.05 + k * .6, .78, 0); });
      merged(g, [-.4, .3].map(x => { const t = new THREE.TorusGeometry(.305, .02, 5, 24); t.rotateY(Math.PI / 2); return at(t, x, .78, 0); }), steelD, false);
      add(g, cyl(.02, .1), steel, .3, .45, 0);
      // engine/compressor housing with louvers, finned compressor heads, belt guard, flywheel, filter, exhaust
      add(g, new THREE.BoxGeometry(.75, .42, .62), body, .08, 1.28, 0);
      merged(g, [-1, 1].flatMap(k => [0, 1, 2, 3, 4].map(i => { const b = new THREE.BoxGeometry(.5, .025, .025); b.rotateX(k * .5); return at(b, .08, 1.15 + i * .06, k * .315); })), steelD, false);
      [-.12, .14].forEach(z => { add(g, cyl(.09, .26), steel, -.1, 1.62, z); merged(g, [0, 1, 2, 3].map(i => at(cyl(.12, .015, 'y', 14), -.1, 1.53 + i * .055, z)), steelD, false); add(g, cyl(.1, .04), steelD, -.1, 1.77, z); });
      add(g, new THREE.BoxGeometry(.5, .32, .06), steelD, .2, 1.58, .3); add(g, cyl(.13, .05, 'z', 18), steel, .38, 1.58, .34);
      add(g, cyl(.08, .16, 'y', 14), steelD, .3, 1.58, -.12); add(g, cyl(.025, .3), std('#3b2e26', .9), .3, 1.64, .1);
      // gauge + valve wheel + outlet manifold + tow drawbar + jack stand
      add(g, cyl(.07, .03, 'x', 16), steel, .48, 1.25, -.15); add(g, cyl(.058, .01, 'x', 16), std('#f2ece1', .4), .495, 1.25, -.15);
      add(g, new THREE.TorusGeometry(.07, .014, 5, 14).rotateY(Math.PI / 2), red, .5, .95, .1); add(g, cyl(.025, .12, 'x'), steel, .5, .78, .0);
      add(g, cyl(.04, .2, 'x'), steelD, .55, .55, 0);
      merged(g, [-1, 1].map(k => rodGeo(V(.8, .42, k * .3), V(1.45, .38, 0), .03)), steelD); add(g, new THREE.TorusGeometry(.06, .015, 6, 14), steel, 1.5, .38, 0, Math.PI / 2, 0, 0);
      add(g, cyl(.025, .4), steel, 1.1, .2, 0); add(g, new THREE.BoxGeometry(.14, .02, .14), steelD, 1.1, .01, 0);
      add(g, cyl(.02, .3), steel, -.85, .25, 0);
      return g;
    }

    /* ---------------- towed field gun (works as steel or as rubber decoy) ---------------- */
    function fieldGun(mat) {
      const g = new THREE.Group(), m = mat || painted('#767a4b'), d = steelD;
      [-1, 1].forEach(k => { const w = wheel(.55, .24, { rim: m }); w.position.set(0, .55, k * .95); g.add(w); });
      add(g, cyl(.07, 2.0, 'z'), m, 0, .55, 0);
      // shield: main plate with sight notch, upper fold, lower apron
      const ss = new THREE.Shape(); ss.moveTo(-.95, 0); ss.lineTo(.95, 0); ss.lineTo(.95, .95); ss.lineTo(.15, 1.05); ss.lineTo(.15, .85); ss.lineTo(-.05, .85); ss.lineTo(-.05, 1.05); ss.lineTo(-.95, .95); ss.closePath();
      const sg = new THREE.ExtrudeGeometry(ss, { depth: .04, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 1 }); sg.rotateY(Math.PI / 2); add(g, sg, m, .35, .6, 0, 0, 0, -.08);
      add(g, new THREE.BoxGeometry(.04, .3, 1.9), m, .3, .45, 0, 0, 0, .3);
      merged(g, [-.8, -.4, .4, .8].flatMap(z => [.75, 1.4].map(y => at(cyl(.018, .06, 'x', 6), .38, y, z))), d, false);
      // cradle, recuperator + recoil cylinders, barrel with muzzle brake, breech
      add(g, new THREE.BoxGeometry(1.0, .22, .3), m, .2, 1.05, 0);
      add(g, cyl(.085, 1.4, 'x', 16), m, .65, .92, 0); add(g, cyl(.06, 1.2, 'x', 14), m, .55, 1.2, 0);
      add(g, cyl(.085, 2.3, 'x', 18, .11), m, 1.5, 1.08, 0);
      add(g, cyl(.13, .35, 'x', 18), m, 2.7, 1.08, 0); merged(g, [-1, 1].flatMap(k => [0, 1].map(i => at(new THREE.BoxGeometry(.06, .06, .05), 2.62 + i * .14, 1.08, k * .13))), d, false);
      add(g, new THREE.BoxGeometry(.4, .3, .3), m, -.42, 1.07, 0); add(g, cyl(.04, .3, 'z'), d, -.55, 1.05, .17);
      // elevation + traverse handwheels, sight box
      [[-.05, .95, .3], [.05, .75, -.3]].forEach(([x, y, z]) => { add(g, new THREE.TorusGeometry(.12, .015, 6, 18), d, x, y, z); add(g, cyl(.012, .1, 'z'), d, x + .1, y, z + Math.sign(z) * .05); });
      add(g, new THREE.BoxGeometry(.22, .12, .1), d, .05, 1.28, .2);
      // split trail with spades and handles
      [-1, 1].forEach(k => { const tr = new THREE.Group(); tr.position.set(-.05, .45, k * .22); tr.rotation.set(0, k * .22, .17); g.add(tr);
        add(tr, new THREE.BoxGeometry(2.6, .16, .16), m, -1.3, 0, 0); add(tr, new THREE.BoxGeometry(.06, .4, .5), d, -2.6, -.15, 0);
        add(tr, new THREE.TorusGeometry(.09, .015, 6, 12, Math.PI), d, -2.2, .1, 0, Math.PI / 2, 0, 0); });
      return g;
    }

    /* ---- Ordnance QF 25-pounder Mk II on Carriage Mk I (the gun Wojtek's 22nd Artillery Supply Company fed).
       Real: barrel 2.47 m (87.6 mm), total length ≈ 4.6 m in action, width ≈ 2.13 m, wheels ≈ 1.1 m dia, single box trail,
       round firing platform (≈ 2.3 m) under the wheels, flat shield with sloped top wings, muzzle brake. x = muzzle. */
    function gun25pdr(o = {}) {
      const g = new THREE.Group(), m = painted(o.color || '#6e7448'), d = steelD;
      // firing platform (round, slightly dished) and the gun sitting on it
      add(g, cyl(1.15, .08, 'y', 28), d, 0, .04, 0); merged(g, [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return at(new THREE.BoxGeometry(.24, .05, .06).rotateY(-a), Math.cos(a) * 1.1, .1, Math.sin(a) * 1.1); }), d, false);
      [-1, 1].forEach(k => { const w = wheel(.56, .24, { rim: m }); w.position.set(0, .64, k * .93); g.add(w); }); add(g, cyl(.07, 1.9, 'z'), m, 0, .64, 0);
      // shield: centre plate with sight slot + angled wing plates
      const sp = (pts) => { const sh = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))); const geo = new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: false }); geo.rotateY(Math.PI / 2); return geo; };
      add(g, sp([[-.72, 0], [.72, 0], [.72, .78], [.16, .78], [.16, .62], [-.04, .62], [-.04, .78], [-.72, .78]]), m, .42, .72, 0);
      [-1, 1].forEach(k => { const w = add(g, sp([[0, 0], [.4 * k, 0], [.4 * k, .62], [0, .78]]), m, .42, .72, .72 * k); w.rotation.y = -k * .5; });
      add(g, new THREE.BoxGeometry(.03, .34, 1.5), m, .44, .52, 0, 0, 0, .25);
      // cradle, recuperator under the barrel, barrel, muzzle brake, breech ring
      add(g, new THREE.BoxGeometry(1.2, .24, .3), m, .1, 1.08, 0); add(g, cyl(.09, 1.6, 'x', 14), m, .6, .95, 0);
      add(g, cyl(.075, 2.3, 'x', 18, .085), m, 1.45, 1.12, 0); add(g, cyl(.11, .3, 'x', 14), m, 2.68, 1.12, 0); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.2, .1, .04), 2.7, 1.12, k * .12)), d, false);
      add(g, new THREE.BoxGeometry(.38, .32, .32), m, -.55, 1.1, 0); add(g, new THREE.BoxGeometry(.1, .06, .2), d, -.76, 1.18, 0);
      [[-.15, .92, .3], [-.1, .8, -.3]].forEach(([x, y, z]) => { add(g, new THREE.TorusGeometry(.11, .014, 6, 16), d, x, y, z); }); add(g, new THREE.BoxGeometry(.2, .14, .1), d, .0, 1.34, .22);
      // single box trail down to the spade, with handspike + trail eye
      const tr = new THREE.Group(); tr.position.set(-.2, .62, 0); tr.rotation.z = .2; g.add(tr);
      add(tr, new THREE.BoxGeometry(2.9, .26, .34), m, -1.45, 0, 0); add(tr, new THREE.BoxGeometry(.08, .5, .7), d, -2.85, -.2, 0); add(tr, new THREE.TorusGeometry(.1, .02, 6, 12), d, -3.0, .06, 0);
      add(tr, new THREE.BoxGeometry(.05, .05, .9), d, -2.5, .2, 0);
      // a few ready rounds in their cases
      merged(g, [0, 1, 2].map(i => at(cyl(.045, .5, 'x', 10), -1.0 - i * .02, .15, .7 + i * .1)), std('#c9a46a', .4, .3), false);
      return g;
    }

    /* ---- Emu (Dromaius novaehollandiae), 3D, built 1:1 in metres from field-guide figures.
       Real: standing height 1.5–1.9 m (head), back ≈ 1.25–1.35 m, body ≈ 0.95 m long × 0.45 m wide, neck ≈ 0.6 m,
       tarsus ≈ 0.45 m, three forward toes, shaggy drooping double-shafted plumage (brown-grey, darker tips), dark head,
       bluish skin showing on the throat, short broad dark bill, reddish-brown eye. x = forward, y = up.
       API: userData.pose({run:0..1 phase, running, peck:0..1, look, angry, helmet}) — legs are solved by 2-bone IK each call. */
    function emu(o = {}) {
      const g = new THREE.Group(), fea = std('#7d6a58', .95), feaD = std('#4f4238', .95), feaL = std('#a08a74', .95), skin = std('#5f78a8', .6), head = std('#3b3534', .9), bill = std('#2a2526', .5), leg = std('#8a857b', .75), claw = std('#2a2626', .4);
      const body = new THREE.Group(); body.position.y = 1.02; g.add(body);
      // core volume: a tilted egg (rump low, chest high), then shaggy drooping blades hung over it
      add(body, new THREE.SphereGeometry(1, 20, 14).scale(.5, .34, .25), fea, 0, .02, 0).rotation.z = .12;
      const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
      const L = [], D = [], LL = [], q = new THREE.Quaternion(), mtx = new THREE.Matrix4(), one = V(1, 1, 1);
      // hair-like drooping strands over the whole egg (top ones sweep back, side ones hang): the emu 'mop'
      for (let i = 0; i < 620; i++) { const th = Math.acos(1 - 2 * rnd()), ph = rnd() * Math.PI * 2; const n = V(Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph));
        if (n.y < -.55) continue; const p = V(n.x * .48, n.y * .32 + .02, n.z * .24);
        const nn = V(n.x / .48, n.y / .32, n.z / .24).normalize(), want = V(-.7, -1, 0), tg = want.clone().sub(nn.clone().multiplyScalar(want.dot(nn)));
        const dir = tg.normalize().add(nn.clone().multiplyScalar(.12 + (n.y < 0 ? .22 : 0))).normalize(); const len = .14 + rnd() * .12 + (n.y < .1 ? .1 : 0);
        const bl = new THREE.ConeGeometry(.04 + rnd() * .025, len, 4); bl.translate(0, -len / 2, 0); bl.scale(1, 1, .3);
        q.setFromUnitVectors(V(0, -1, 0), dir); bl.applyMatrix4(mtx.compose(p, q, one)); const r = rnd(); (r < .28 ? D : r < .42 ? LL : L).push(bl); }
      merged(body, L, fea); merged(body, D, feaD); merged(body, LL, feaL);
      // neck: 4 segments (shared pivot chain) — base at the chest, curving up to the head
      const nk = [], nb = new THREE.Group(); nb.position.set(.36, .2, 0); body.add(nb); let par = nb;
      const segL = [.17, .16, .15, .13], segR = [.07, .056, .048, .042];
      segL.forEach((l, i) => { const s = new THREE.Group(); s.position.y = i ? segL[i - 1] : 0; par.add(s); add(s, new THREE.CapsuleGeometry(segR[i], l, 4, 10).translate(0, l / 2, 0), i < 1 ? fea : head); if (i >= 1) add(s, new THREE.CapsuleGeometry(segR[i] * .7, l * .9, 4, 8).translate(0, l / 2, 0), skin, segR[i] * .42, 0, 0); nk.push(s); par = s; });
      merged(nk[0], [...Array(16)].map((_, i) => { const c = new THREE.ConeGeometry(.03, .16, 4); c.translate(0, -.08, 0); c.rotateZ(Math.PI - .4 + (i % 4) * .1); c.rotateY(i / 16 * Math.PI * 2); return at(c, 0, .12, 0); }), fea);
      // head + bill + eye + brow
      const hd = new THREE.Group(); hd.position.y = segL[3]; par.add(hd);
      add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.085, .06, .055), head, .02, .03, 0);
      const bl = new THREE.SphereGeometry(1, 12, 6).scale(.075, .016, .026); add(hd, bl, bill, .11, .02, 0); add(hd, new THREE.SphereGeometry(1, 12, 6).scale(.07, .012, .022), bill, .105, .002, 0);
      const eyes = []; [-1, 1].forEach(k => { add(hd, new THREE.SphereGeometry(.016, 10, 8), std('#b4532a', .3), .05, .05, k * .048); add(hd, new THREE.SphereGeometry(.008, 8, 6), std('#0e0b0b', .2), .058, .052, k * .058);
        const br = add(hd, new THREE.BoxGeometry(.05, .008, .012), head, .05, .072, k * .05); eyes.push(br); });
      const helm = new THREE.Group(); hd.add(helm); helm.visible = !!o.helmet; helm.position.set(.02, .085, 0);
      add(helm, new THREE.SphereGeometry(.08, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .7, 1), std('#6b6e4e', .7)); add(helm, cyl(.13, .012, 'y', 18), std('#5a5d40', .7), 0, .005, 0);
      // legs: thigh 'drumstick' (feathered, hidden), tibiotarsus, ankle, tarsometatarsus, 3 toes. IK each pose().
      const mkSeg = (r1, r2, mat) => { const m = mesh(cyl(1, 1, 'y', 10).translate(0, .5, 0), mat); m.userData.r = [r1, r2]; g.add(m); return m; };
      const legs = [-1, 1].map(k => { const tib = mkSeg(.062, .05, leg), tar = mkSeg(.038, .032, leg), ank = mesh(new THREE.SphereGeometry(.045, 10, 8), leg), thigh = mesh(new THREE.SphereGeometry(1, 12, 10).scale(.12, .17, .1), fea);
        const foot = new THREE.Group(); [[.13, 0], [.11, .05], [.11, -.05]].forEach(([l, z]) => { add(foot, cyl(.018, l, 'x', 6).translate(l / 2, 0, 0), leg, 0, .015, 0).rotation.y = -z * 6; add(foot, new THREE.ConeGeometry(.012, .03, 5).rotateZ(-Math.PI / 2), claw, Math.cos(z * 6) * l + .012, .012, Math.sin(z * 6) * l); });
        [ank, thigh, foot].forEach(o => g.add(o)); return { k, tib, tar, ank, thigh, foot }; });
      const place = (m, a, b) => { const d = b.clone().sub(a), l = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(m.userData.r[0] / 1, l, m.userData.r[0]); };
      const A = .5, B = .47;
      g.userData.pose = (s = {}) => {
        const run = !!s.running, ph = (s.run || 0) * Math.PI * 2, bob = run ? Math.abs(Math.sin(ph)) * .07 : 0, pk = s.peck || 0;
        body.position.y = 1.02 + bob; body.rotation.z = run ? -.08 : -pk * .18;
        // neck: upright S at rest; forward when running; down when pecking
        const nr = run ? [.9, -.2, -.25, -.15] : [.55 + pk * 1.0, -.35 + pk * .3, -.25 + pk * .25, -.1 + pk * .1];
        nk.forEach((sg, i) => sg.rotation.z = -nr[i]); nb.rotation.z = 0; hd.rotation.z = nr.reduce((a, b) => a + b, 0) - pk * .5; hd.rotation.y = (s.look || 0) * .5;
        eyes.forEach((b, i) => { b.rotation.z = s.angry ? (i ? .5 : .5) : 0; b.position.y = s.angry ? .066 : .072; }); helm.visible = !!s.helmet;
        legs.forEach(L => { const o = L.k > 0 ? 0 : Math.PI, a = run ? Math.sin(ph + o) : 0, lift = run ? Math.max(0, Math.cos(ph + o)) * .24 : 0;
          const H = V(-.04, body.position.y - .12, L.k * .11), F = V(.02 + a * .32, .06 + lift, L.k * .13);
          // 2-bone IK, ankle bends backward (−x)
          const d = Math.min(F.distanceTo(H), A + B - .001), dir = F.clone().sub(H).normalize(), ca = (A * A + d * d - B * B) / (2 * A * d), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
          const side = new THREE.Vector3().crossVectors(dir, V(0, 0, 1)).normalize(); const K = H.clone().add(dir.clone().multiplyScalar(A * ca)).add(side.multiplyScalar(A * sa * -1));
          if (K.x > H.x) K.x = H.x - (K.x - H.x);
          place(L.tib, H, K); place(L.tar, K, F); L.ank.position.copy(K); L.thigh.position.copy(H).add(V(.02, .05, 0)); L.foot.position.copy(F).setY(F.y - .05); L.foot.rotation.z = lift > .05 ? -.6 : 0; });
      };
      g.userData.pose({}); return g;
    }

    /* ---- Rock pigeon (Columba livia), 3D, 1:1 in metres. Real: length 0.29–0.37 m, wingspan 0.62–0.72 m, ~300 g.
       Plump smooth body, small head, iridescent green/purple neck, white cere, orange eye, two black wing bars,
       dark terminal tail band, short pink-red legs. x = forward. API: userData.pose({peck, flap:0..1 phase, fly, look, focus, cap:'pilot'}) */
    function pigeon(o = {}) {
      const g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.position.y = .145;
      const grey = std('#7f8698', .6), greyD = std('#5f6678', .65), slate = std('#4c5264', .6), bar = std('#1f1e24', .7), neckG = std('#3f7c66', .35, .15), neckP = std('#6a4a8c', .35, .15), legM = std('#cf5f6c', .55), beakM = std('#3a3538', .5), cere = std('#efece4', .6);
      add(body, new THREE.SphereGeometry(1, 18, 12).scale(.13, .075, .075), grey, -.01, 0, 0).rotation.z = .18;
      add(body, new THREE.SphereGeometry(1, 16, 12).scale(.075, .075, .068), grey, .06, .02, 0);
      // tail fan with dark band
      const tail = new THREE.Group(); tail.position.set(-.11, -.01, 0); tail.rotation.z = .15; body.add(tail);
      const tp = plate([[0, -.035], [-.12, -.05], [-.125, .05], [0, .035]], .006, .003); tp.rotateX(Math.PI / 2); add(tail, tp, slate);
      const tb = plate([[-.095, -.048], [-.128, -.052], [-.13, .052], [-.097, .048]], .007, .003); tb.rotateX(Math.PI / 2); add(tail, tb, bar, 0, .001, 0);
      // neck + head
      const nk = new THREE.Group(); nk.position.set(.07, .05, 0); body.add(nk);
      add(nk, new THREE.CapsuleGeometry(.04, .05, 4, 12).translate(0, .025, 0), neckG); add(nk, new THREE.SphereGeometry(1, 12, 8).scale(.046, .03, .05), neckP, -.004, -.004, 0);
      const hd = new THREE.Group(); hd.position.set(.012, .075, 0); nk.add(hd);
      add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.04, .036, .034), slate, 0, 0, 0);
      add(hd, new THREE.ConeGeometry(.007, .028, 8).rotateZ(-Math.PI / 2), beakM, .05, -.006, 0); add(hd, new THREE.SphereGeometry(1, 10, 6).scale(.012, .007, .01), cere, .038, .002, 0);
      const brows = []; [-1, 1].forEach(k => { add(hd, new THREE.SphereGeometry(.0085, 10, 8), std('#e8781e', .3), .018, .01, k * .03); add(hd, new THREE.SphereGeometry(.0045, 8, 6), std('#0e0b0b', .2), .022, .01, k * .035);
        brows.push(add(hd, new THREE.BoxGeometry(.018, .003, .004), slate, .018, .022, k * .031)); });
      const cap = new THREE.Group(); hd.add(cap); cap.visible = false;
      add(cap, new THREE.SphereGeometry(.043, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), std('#7a5434', .7), -.004, .004, 0); [-1, 1].forEach(k => { add(cap, new THREE.TorusGeometry(.011, .0025, 6, 12), std('#2a2a2a', .5), .02, .03, k * .016).rotation.y = Math.PI / 2; add(cap, cyl(.009, .002, 'x', 12), glass, .021, .03, k * .016); });
      // wings: built pointing outward (+z*k); fold = swing back along the body
      const wings = [-1, 1].map(k => { const w = new THREE.Group(); w.position.set(.04, .04, k * .055); body.add(w);
        const sh = (pts, y = 0) => { const p = plate(pts.map(([x, z]) => [x, z * k * .86]), .006, .003); p.rotateX(Math.PI / 2); return p; };
        add(w, sh([[.03, 0], [.02, .12], [-.04, .3], [-.09, .33], [-.1, .2], [-.08, 0]]), greyD);
        add(w, sh([[-.04, .2], [-.04, .3], [-.09, .34], [-.12, .3], [-.11, .2]]), slate, 0, -.001, 0);
        [[-.035, -.015], [-.06, -.04]].forEach(([a, b]) => [.004, -.004].forEach(y => add(w, sh([[a, .02], [a + .01, .13], [b, .13], [b - .005, .02]]), bar, 0, y, 0)));
        return [w, k]; });
      // legs
      const legs = [-1, 1].map(k => { const L = new THREE.Group(); L.position.set(.0, -.05, k * .025); body.add(L); add(L, cyl(.005, .06, 'y', 6).translate(0, -.03, 0), legM);
        [[.03, 0], [.025, .4], [.025, -.4], [.02, Math.PI]].forEach(([l, a]) => add(L, cyl(.003, l, 'x', 5).translate(l / 2, 0, 0), legM, 0, -.062, 0).rotation.y = a); return L; });
      g.userData.pose = (s = {}) => { const pk = s.peck || 0, fly = !!s.fly, ph = (s.flap || 0) * Math.PI * 2;
        body.rotation.z = fly ? .1 : -pk * .55; nk.rotation.z = -pk * .9 + (fly ? -.6 : 0); hd.rotation.z = pk * .2 + (fly ? .5 : 0); hd.rotation.y = (s.look || 0) * .5;
        wings.forEach(([w, k]) => { const spread = fly ? 1 : (s.spread || 0); w.rotation.y = -k * (1 - spread) * 1.42; w.rotation.x = fly ? -k * Math.sin(ph) * .9 : -k * 1.2 * (1 - spread); w.rotation.z = (1 - spread) * -.1; });
        legs.forEach(L => { L.rotation.z = fly ? 1.2 : 0; }); brows.forEach((b, i) => b.rotation.y = s.focus ? (i ? -.4 : .4) : 0); cap.visible = s.cap === 'pilot'; };
      g.userData.pose({}); if (o.scale) g.scale.setScalar(o.scale); return g;
    }

    /* ---- Guard dog (German Shepherd type), 3D, 1:1 in metres. Real: shoulder 0.60–0.65 m, body 0.75 m, head 0.25 m, ears erect,
       black saddle over tan, bushy tail held low. Built from capsules + ellipsoids (smooth coat, no fur strands), legs 2-segment.
       x = front, y = up. o.pose: 'stand' | 'growl' (head low, lips back, teeth). userData.pose(state, t) wags/breathes. */
    function dog(o = {}) {
      const g = new THREE.Group(), tan = std('#b07a3e', .8), saddle = std('#2a211b', .85), cream = std('#d9b27a', .8), nose = std('#121212', .4), tooth = std('#f4f0e2', .4), gum = std('#7a2a2a', .6), eyeM = std('#2a1a0c', .3);
      const ell = (rx, ry, rz, m, x, y, z, seg = 14) => add(g, new THREE.SphereGeometry(1, seg, 10).scale(rx, ry, rz), m, x, y, z);
      // torso: chest (deep), belly tuck, hips; black saddle shell on the back
      ell(.26, .2, .17, tan, .18, .5, 0); ell(.24, .16, .15, tan, -.18, .5, 0); ell(.2, .16, .16, tan, .32, .45, 0); ell(.27, .12, .175, saddle, 0, .6, 0);
      ell(.12, .1, .12, cream, .38, .38, 0);
      // neck + head (skull, stop, muzzle), ears, eyes, nose
      const head = new THREE.Group(); head.position.set(.42, .66, 0); g.add(head);
      const neck = add(head, new THREE.CapsuleGeometry(.11, .14, 4, 10), tan, -.05, -.05, 0); neck.rotation.z = -.5;
      const hd = new THREE.Group(); hd.position.set(.1, .12, 0); head.add(hd);
      add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.12, .1, .095), tan, 0, 0, 0); add(hd, new THREE.SphereGeometry(1, 12, 8).scale(.08, .06, .07), saddle, -.03, .05, 0);
      const muz = add(hd, new THREE.CapsuleGeometry(.056, .085, 4, 10), cream, .13, -.03, 0); muz.rotation.z = Math.PI / 2; muz.scale.set(1, 1, .9);
      add(hd, new THREE.SphereGeometry(.03, 10, 8), nose, .225, -.015, 0);
      const jaw = new THREE.Group(); jaw.position.set(.06, -.06, 0); hd.add(jaw); add(jaw, new THREE.BoxGeometry(.15, .025, .07), gum, .08, 0, 0);
      merged(jaw, [-1, 1].map(k => at(new THREE.ConeGeometry(.008, .03, 5), .14, .02, k * .025)), tooth, false); merged(hd, [-1, 1].flatMap(k => [at(new THREE.ConeGeometry(.009, .035, 5).rotateZ(Math.PI), .21, -.07, k * .025), at(new THREE.BoxGeometry(.08, .012, .05), .16, -.07, 0)]), tooth, false);
      [-1, 1].forEach(k => { const ear = new THREE.ConeGeometry(.045, .12, 4); ear.scale(1, 1, .45); const e = add(hd, ear, saddle, -.04, .14, k * .055); e.rotation.x = -k * .25;
        add(hd, new THREE.SphereGeometry(.016, 8, 6), eyeM, .08, .035, k * .055); add(hd, new THREE.SphereGeometry(.007, 6, 5), std('#ffffff', .2), .093, .04, k * .058); });
      // legs: upper + lower capsules, paws; hind legs angled (hock)
      const leg = (x, z, hind) => { const L1 = add(g, new THREE.CapsuleGeometry(.045, .2, 4, 8), hind ? tan : cream, x + (hind ? -.03 : 0), .33, z); L1.rotation.z = hind ? .35 : -.05;
        const L2 = add(g, new THREE.CapsuleGeometry(.032, .16, 4, 8), cream, x + (hind ? -.08 : .01), .12, z); L2.rotation.z = hind ? -.25 : 0; add(g, new THREE.SphereGeometry(1, 10, 6).scale(.05, .025, .04), cream, x + (hind ? -.06 : .03), .02, z); };
      [-1, 1].forEach(k => { leg(.3, k * .09, false); leg(-.28, k * .1, true); });
      // tail: low bushy sweep
      const tail = new THREE.Group(); tail.position.set(-.38, .55, 0); g.add(tail); const tc = add(tail, new THREE.CapsuleGeometry(.05, .3, 4, 8), saddle, -.08, -.14, 0); tc.rotation.z = -.5;
      // collar + tag
      add(head, new THREE.TorusGeometry(.085, .015, 6, 16).rotateY(Math.PI / 2).rotateZ(.7), std('#8a1e1e', .6), -.02, -.02, 0);
      const growl = (o.pose || 'growl') === 'growl';
      g.userData.pose = (state = growl ? 'growl' : 'stand', t = 0) => { const gr = state === 'growl'; head.rotation.z = gr ? -.28 : 0; hd.rotation.z = gr ? .1 : 0; jaw.rotation.z = gr ? -.25 - .05 * Math.sin(t * 9) : -.05; tail.rotation.z = gr ? -.25 : .15 * Math.sin(t * 6); g.position.y = gr ? -.02 : 0; };
      g.userData.pose(); g.userData.head = head; return g;
    }
    /* ---- Chicken (Gallus gallus domesticus), 3D, 1:1 in metres. White Leghorn hen by default: standing ≈ 0.45 m, body ≈ 0.38 m long,
       single comb (5 points), red wattles, white ear-lobe, yellow beak, orange eye, upright fanned tail, yellow scaled shanks, 3+1 toes.
       o.breed 'red' = Rhode Island Red (mahogany body, green-black tail, red lobe). API: userData.pose({running, run, peck, angry, talk, t, look}) */
    function chicken(o = {}) {
      const red = o.breed === 'red', g = new THREE.Group(), body = new THREE.Group(); g.add(body);
      const F = std(red ? '#9c4622' : '#f3efe4', .85), FD = std(red ? '#6e2c14' : '#d9d0bc', .85), TL = std(red ? '#203029' : '#ece6d6', .7), CM = std('#d23a2c', .55), BK = std('#efb230', .5), LG = std('#eeb23a', .55), lobe = std(red ? '#d0503c' : '#f4efe6', .5);
      add(body, new THREE.SphereGeometry(1, 18, 12).scale(.17, .12, .11), F, 0, 0, 0).rotation.z = -.2;
      add(body, new THREE.SphereGeometry(1, 14, 10).scale(.1, .1, .1), F, .08, .02, 0);
      // folded wing (layered plates) each side
      [-1, 1].forEach(k => { const w = new THREE.Group(); w.position.set(.05, .03, k * .1); w.rotation.set(-k * .15, 0, .25); body.add(w);
        [[0, F], [.012, FD], [.024, F]].forEach(([d, m], i) => add(w, new THREE.SphereGeometry(1, 12, 8).scale(.14 - i * .025, .07 - i * .012, .015), m, -.07 - i * .03, -.01 - i * .012, k * d * .3)); });
      // tail: upright fan of pointed feathers
      const tail = new THREE.Group(); tail.position.set(-.14, .06, 0); body.add(tail);
      const TF = []; for (let i = 0; i < 9; i++) { const a = -.2 + i * .14, len = .16 + (i % 3) * .03; const f = new THREE.SphereGeometry(1, 8, 6).scale(.03, len / 2, .012); f.translate(0, len / 2, 0); f.rotateZ(a); f.rotateY((i - 4) * .06); TF.push(f); } merged(tail, TF, TL);
      tail.rotation.z = .55;
      // neck + hackles + head
      const nk = new THREE.Group(); nk.position.set(.13, .07, 0); body.add(nk);
      add(nk, new THREE.CapsuleGeometry(.05, .08, 4, 12).translate(0, .04, 0), F); add(nk, new THREE.ConeGeometry(.075, .09, 12, 1, true).translate(0, -.0, 0), FD, -.005, .02, 0).rotation.z = .1;
      const hd = new THREE.Group(); hd.position.set(.02, .12, 0); nk.add(hd);
      add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.05, .042, .038), F, 0, 0, 0);
      const cs = new THREE.Shape(); cs.moveTo(-.04, 0); [[-.045, .03], [-.03, .02], [-.02, .05], [-.005, .028], [.008, .055], [.02, .028], [.032, .045], [.04, .018], [.05, .025], [.05, 0]].forEach(([x, y]) => cs.lineTo(x, y)); cs.lineTo(-.04, 0);
      const cg = new THREE.ExtrudeGeometry(cs, { depth: .01, bevelEnabled: true, bevelThickness: .003, bevelSize: .003, bevelSegments: 2 }); cg.translate(0, 0, -.005); add(hd, cg, CM, 0, .03, 0);
      const ub = add(hd, new THREE.ConeGeometry(.012, .04, 8).rotateZ(-Math.PI / 2).scale(1, .8, 1), BK, .062, -.004, 0); const lb = new THREE.Group(); lb.position.set(.045, -.012, 0); hd.add(lb); add(lb, new THREE.ConeGeometry(.008, .03, 8).rotateZ(-Math.PI / 2).scale(1, .6, 1), BK, .015, 0, 0);
      [-1, 1].forEach(k => { add(hd, new THREE.SphereGeometry(1, 10, 8).scale(.012, .02, .008), CM, .04, -.045, k * .008); add(hd, new THREE.SphereGeometry(1, 8, 6).scale(.01, .012, .004), lobe, -.005, -.012, k * .036); });
      const brows = []; [-1, 1].forEach(k => { add(hd, new THREE.SphereGeometry(.01, 10, 8), std('#e08a2a', .3), .022, .008, k * .033); add(hd, new THREE.SphereGeometry(.005, 8, 6), std('#0e0b0b', .2), .026, .008, k * .039);
        brows.push(add(hd, new THREE.BoxGeometry(.022, .004, .005), FD, .022, .022, k * .034)); });
      // legs: feathered thigh, yellow scaled shank, 3 front toes + hind toe; IK
      const mk = (r, m) => { const x = mesh(cyl(1, 1, 'y', 8).translate(0, .5, 0), m); x.userData.r = r; g.add(x); return x; };
      const legs = [-1, 1].map(k => { const tib = mk(.022, LG), tar = mk(.014, LG), th = mesh(new THREE.SphereGeometry(1, 10, 8).scale(.05, .06, .045), F), foot = new THREE.Group();
        [[.05, 0], [.045, .45], [.045, -.45], [.025, Math.PI]].forEach(([l, a]) => add(foot, cyl(.006, l, 'x', 5).translate(l / 2, 0, 0), LG, 0, .006, 0).rotation.y = a);
        [th, foot].forEach(o => g.add(o)); return { k, tib, tar, th, foot }; });
      const place = (m, a, b) => { const d = b.clone().sub(a), l = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(m.userData.r, l, m.userData.r); };
      const A = .085, B = .085;
      g.userData.pose = (s = {}) => { const run = !!s.running, ph = (s.run || 0) * Math.PI * 2, bob = run ? Math.abs(Math.sin(ph)) * .025 : 0, pk = s.peck || 0;
        body.position.y = .235 + bob; body.rotation.z = run ? -.25 : -pk * .5; nk.rotation.z = run ? -.45 : -pk * 1.1; hd.rotation.z = run ? .45 : pk * .3 + (s.angry ? -.1 : 0); hd.rotation.y = (s.look || 0) * .5;
        const op = Math.max(s.talk ? (.5 + .5 * Math.sin((s.t || 0) * 22)) : 0, s.angry ? .6 : 0); lb.rotation.z = -op * .45;
        brows.forEach((b, i) => { b.rotation.z = s.angry ? -.6 : 0; b.position.y = s.angry ? .018 : .022; });
        legs.forEach(L => { const o = L.k > 0 ? 0 : Math.PI, a = run ? Math.sin(ph + o) : 0, lift = run ? Math.max(0, Math.cos(ph + o)) * .07 : 0;
          const H = V(-.01, body.position.y - .07, L.k * .05), Fp = V(.01 + a * .085, .012 + lift, L.k * .055);
          const d = Math.min(Fp.distanceTo(H), A + B - .001), dir = Fp.clone().sub(H).normalize(), ca = (A * A + d * d - B * B) / (2 * A * d), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
          const side = new THREE.Vector3().crossVectors(dir, V(0, 0, 1)).normalize(); const K = H.clone().add(dir.clone().multiplyScalar(A * ca)).add(side.multiplyScalar(-A * sa)); if (K.x > H.x) K.x = 2 * H.x - K.x;
          place(L.tib, H, K); place(L.tar, K, Fp); L.th.position.copy(H).add(V(.01, .02, 0)); L.foot.position.copy(Fp).setY(Fp.y - .008); L.foot.rotation.z = lift > .02 ? -.7 : 0; }); };
      g.userData.pose({}); if (o.scale) g.scale.setScalar(o.scale); return g;
    }
    /* ---- frozen whole broiler, plucked, breast up, legs trussed up, on a foam tray in shrink-wrap with a yellow 'USA · FROZEN' label.
       Real: dressed broiler ≈ 0.25 × 0.18 × 0.12 m on a 0.30 × 0.22 m tray. */
    function frozenChicken(o = {}) {
      const g = new THREE.Group(), SK = std('#efc29a', .55), SKD = std('#d9a173', .6), BONE = std('#f6ead6', .5), tray = std('#eef0ec', .8);
      add(g, new THREE.BoxGeometry(.3, .025, .22), tray, 0, .0125, 0); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.3, .025, .012), 0, .03, k * .104)).concat([-1, 1].map(k => at(new THREE.BoxGeometry(.012, .025, .22), k * .144, .03, 0))), tray);
      add(g, new THREE.SphereGeometry(1, 18, 12).scale(.12, .065, .085), SK, 0, .085, 0);
      add(g, new THREE.BoxGeometry(.2, .006, .01), SKD, .0, .148, 0);
      [-1, 1].forEach(k => { add(g, new THREE.CapsuleGeometry(.032, .07, 4, 10).rotateZ(.9), SK, -.07, .11, k * .045); add(g, new THREE.SphereGeometry(.014, 10, 8), BONE, -.1, .16, k * .045); add(g, new THREE.SphereGeometry(.014, 10, 8), BONE, -.11, .155, k * .055);
        add(g, new THREE.SphereGeometry(1, 10, 8).scale(.05, .02, .025), SKD, .04, .06, k * .085); });
      const wrap = new THREE.MeshStandardMaterial({ color: '#d8ecf8', roughness: .08, metalness: .1, transparent: true, opacity: .28, depthWrite: false });
      add(g, new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(.16, .14, .12), wrap, 0, .03, 0);
      const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#ffd21f'; x.fillRect(0, 0, 256, 128); x.lineWidth = 10; x.strokeStyle = '#1b1519'; x.strokeRect(5, 5, 246, 118);
      x.fillStyle = '#1b1519'; x.textAlign = 'center'; x.font = '900 70px Arial'; x.fillText('USA', 128, 78); x.font = '800 26px Arial'; x.fillText('FROZEN', 128, 112); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const lab = mesh(new THREE.PlaneGeometry(.1, .05), new THREE.MeshStandardMaterial({ map: tx, roughness: .6 })); lab.rotation.x = -Math.PI / 2 + .35; lab.position.set(.03, .16, 0); g.add(lab);
      if (o.scale) g.scale.setScalar(o.scale); return g;
    }

    /* ---- Wojtek: Syrian brown bear (Ursus arctos syriacus), 3D, 1:1 in metres.
       Real (Wojtek grown): ≈ 1.8 m standing upright, ≈ 220 kg; on all fours: shoulder ≈ 0.95–1.0 m, body ≈ 1.5 m; pale sandy-tan coat,
       shoulder hump, long straight muzzle, small round ears, long pale claws. o.cub = 4-month cub (scaled 0.36, bigger head ratio).
       API: userData.pose({pose:'stand'|'walk'|'sit', run, carry:'crate'|'shell'|'bottle'|null, wave, cap, expr:'happy'|'proud'|'shock'|'sleepy'|..., look, t})
       Rig: spine group (x = forward along the back) pitched up for 'stand'/'sit'; 4 limbs solved with 2-bone IK every pose(). x = forward. */
    function bearV2(o = {}) {
      const cubK = o.cub ? .36 : 1, g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.scale.setScalar(cubK);
      const FUR = std('#b88b5c', .9), FURD = std('#a07a50', .9), FURL = std('#d2ae80', .9), MUZ = std('#d9be97', .85), PAW = std('#5a3d27', .85), CLAW = std('#efe4cc', .5), NOSE = std('#1b1519', .4);
      const spine = new THREE.Group(); body.add(spine);
      add(spine, new THREE.SphereGeometry(1, 24, 16).scale(.68, .37, .34), FUR, .52, .02, 0);
      add(spine, new THREE.SphereGeometry(1, 16, 12).scale(.3, .26, .3), FUR, .86, .1, 0);              // shoulder hump
      add(spine, new THREE.SphereGeometry(1, 16, 12).scale(.3, .3, .3), FUR, .14, .0, 0);            // rump
      add(spine, new THREE.SphereGeometry(1, 16, 12).scale(.42, .26, .26), FURL, .62, -.13, 0);          // pale belly/chest
      // short coat strands over the torso
      const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), q = new THREE.Quaternion(), mtx = new THREE.Matrix4(), one = V(1, 1, 1), FS = [[], [], []];
      for (let i = 0; i < 700; i++) { const th = Math.acos(1 - 2 * rnd()), ph = rnd() * Math.PI * 2, n = V(Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph));
        const p = V(.55 + n.x * .62, n.y * .36, n.z * .33), nn = V(n.x / .62, n.y / .36, n.z / .33).normalize(), want = V(-1, -.35, 0), tg = want.clone().sub(nn.clone().multiplyScalar(want.dot(nn))).normalize().add(nn.clone().multiplyScalar(.07)).normalize();
        const len = .05 + rnd() * .05, c = new THREE.ConeGeometry(.035 + rnd() * .015, len, 4); c.translate(0, len / 2, 0); c.scale(1, 1, .4); q.setFromUnitVectors(V(0, 1, 0), tg); c.applyMatrix4(mtx.compose(p, q, one)); FS[rnd() < .6 ? 0 : rnd() < .5 ? 1 : 2].push(c); }
      [merged(spine, FS[0], FUR), merged(spine, FS[1], FURD), merged(spine, FS[2], FURL)].forEach(m => m.layers.set(L_FX)); // coat texture without ink scribble
      // head (child of spine, counter-rotated to stay level)
      const hd = new THREE.Group(); hd.position.set(1.15, .2, 0); spine.add(hd); const hs = o.cub ? 1.35 : 1; hd.scale.setScalar(hs);
      add(hd, new THREE.SphereGeometry(1, 16, 12).scale(.2, .17, .18), FUR, 0, 0, 0);
      add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.18, .09, .1), MUZ, .2, -.05, 0);
      add(hd, new THREE.SphereGeometry(1, 12, 8).scale(.04, .032, .045), NOSE, .37, -.03, 0);
      [-1, 1].forEach(k => { add(hd, new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(.07, .07, .03), FUR, -.06, .15, k * .12).rotation.set(k * .3, 0, -.2); add(hd, new THREE.SphereGeometry(1, 8, 6).scale(.04, .04, .01), PAW, -.055, .16, k * .125).rotation.set(k * .3, 0, -.2); });
      const eyeL = [], lids = [], brows = []; [-1, 1].forEach(k => { eyeL.push(add(hd, new THREE.SphereGeometry(.022, 10, 8), NOSE, .13, .05, k * .1)); add(hd, new THREE.SphereGeometry(.007, 6, 4), std('#ffffff', .3), .145, .058, k * .105);
        lids.push(add(hd, new THREE.SphereGeometry(.025, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), FUR, .132, .05, k * .1)); brows.push(add(hd, new THREE.BoxGeometry(.07, .018, .03), FURL, .12, .09, k * .1)); });
      const jaw = new THREE.Group(); jaw.position.set(.12, -.1, 0); hd.add(jaw); add(jaw, new THREE.SphereGeometry(1, 12, 8).scale(.15, .04, .08), MUZ, .1, -.01, 0); add(jaw, new THREE.SphereGeometry(1, 10, 6).scale(.1, .02, .06), std('#7a2a2a', .6), .12, .025, 0);
      const cap = new THREE.Group(); cap.position.set(-.01, .13, 0); hd.add(cap); add(cap, new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(.2, .1, .19), std('#6d7448', .75)); add(cap, new THREE.SphereGeometry(.022, 8, 6), std('#d8b440', .4), .14, .06, 0);
      // limbs: cylinder + joint spheres, paws with claws; IK
      const seg = (r, m) => { const x = mesh(cyl(1, 1, 'y', 22).translate(0, .5, 0), m); x.userData.r = r; body.add(x); return x; }, joint = (r, m) => { const x = mesh(new THREE.SphereGeometry(r, 20, 14), m); body.add(x); return x; };
      const pawG = () => { const p = new THREE.Group(); add(p, new THREE.SphereGeometry(1, 12, 8).scale(.11, .055, .09), PAW, .02, .03, 0); merged(p, [-1.5, -.5, .5, 1.5].map(i => at(new THREE.ConeGeometry(.012, .06, 5).rotateZ(-Math.PI / 2 - .4), .13, .01, i * .035)), CLAW, false); body.add(p); return p; };
      const LIMBS = { lf: { a: [.98, -.12, .2], L: [.4, .38], r: [.11, .085], bend: 1, front: 1 }, rf: { a: [.98, -.12, -.2], L: [.4, .38], r: [.11, .085], bend: 1, front: 1 }, lh: { a: [.1, -.12, .2], L: [.42, .4], r: [.13, .09], bend: -1 }, rh: { a: [.1, -.12, -.2], L: [.42, .4], r: [.13, .09], bend: -1 } };
      Object.values(LIMBS).forEach(l => { l.u = seg(l.r[0], FUR); l.d = seg(l.r[1], FUR); l.j0 = joint(l.r[0], FUR); l.j1 = joint(l.r[1] * 1.05, FUR); l.p = pawG(); });
      const place = (m, a, b) => { const d = b.clone().sub(a), len = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(m.userData.r, len, m.userData.r); };
      const ik = (l, A0, T, bendSign) => { const [a, b] = l.L, d = Math.min(T.distanceTo(A0), a + b - .001), dir = T.clone().sub(A0).normalize(), ca = (a * a + d * d - b * b) / (2 * a * d), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
        const side = new THREE.Vector3().crossVectors(dir, V(0, 0, 1)).normalize().multiplyScalar(bendSign); const K = A0.clone().add(dir.clone().multiplyScalar(a * ca)).add(side.multiplyScalar(a * sa)); return K; };
      const crate = new THREE.Group(), shell = new THREE.Group(), bottle = new THREE.Group(); body.add(crate, shell, bottle);
      if (o.ammoCrate) crate.add(o.ammoCrate); if (o.shell) shell.add(o.shell);
      add(bottle, cyl(.03, .14, 'y', 10), std('#eef4f6', .15, 0, { transparent: true, opacity: .8 }), 0, .07, 0); add(bottle, cyl(.022, .05, 'y', 10), std('#e8d8a0', .6), 0, .15, 0);
      const tmp = new THREE.Vector3();
      g.userData.pose = (s = {}) => { const P = s.pose || 'stand', ph = (s.run || 0) * Math.PI * 2, E = s.expr || 'happy';
        // spine placement
        if (P === 'walk') { spine.position.set(-.55, .82 + Math.abs(Math.sin(ph)) * .03, 0); spine.rotation.set(0, 0, .04); }
        else if (P === 'sit') { spine.position.set(-.2, .3, 0); spine.rotation.set(0, 0, 1.05); }
        else { spine.position.set(.05, .74, 0); spine.rotation.set(0, 0, Math.PI / 2 - .12); }
        hd.rotation.set((s.look || 0) * .25, (s.look || 0) * .35, -spine.rotation.z + (P === 'stand' && E === 'proud' ? .12 : 0) + (P === 'walk' ? -.1 : 0));
        spine.updateMatrix(); body.updateMatrixWorld(true);
        const anchor = k => { const a = LIMBS[k].a; return V(a[0], a[1], a[2]).applyMatrix4(spine.matrix); };
        const targets = {};
        if (P === 'walk') { ['lf', 'rh', 'rf', 'lh'].forEach((k, i) => { const o2 = (i % 2) * Math.PI, sw = Math.sin(ph + o2) * .3, lift = Math.max(0, Math.cos(ph + o2)) * .12, A0 = anchor(k); targets[k] = V(A0.x + sw + (LIMBS[k].front ? .02 : 0), .05 + lift, A0.z * 1.05); }); }
        else if (P === 'sit') { ['lh', 'rh'].forEach(k => { const A0 = anchor(k); targets[k] = V(A0.x + .55, .08, A0.z * 1.3); }); }
        else { ['lh', 'rh'].forEach((k, i) => { const A0 = anchor(k), st = s.step ? Math.sin(ph + i * Math.PI) * .16 : 0, lf = s.step ? Math.max(0, Math.cos(ph + i * Math.PI)) * .08 : 0; targets[k] = V(A0.x + .05 + st, .05 + lf, A0.z * 1.1); }); }
        // arms
        const ch = anchor('lf').add(anchor('rf')).multiplyScalar(.5);
        crate.visible = s.carry === 'crate' && !!o.ammoCrate; shell.visible = s.carry === 'shell' && !!o.shell; bottle.visible = s.carry === 'bottle';
        if (P === 'walk') {} else if (s.carry === 'crate') { const c = ch.clone().add(V(.38, -.38, 0)); crate.position.copy(c).add(V(0, -.16, 0)); crate.rotation.set(0, Math.PI / 2, 0); targets.lf = c.clone().add(V(-.02, .02, .36)); targets.rf = c.clone().add(V(-.02, .02, -.36)); }
        else if (s.carry === 'shell') { const c = ch.clone().add(V(.3, -.32, 0)); shell.position.copy(c).add(V(0, -.2, 0)); shell.rotation.set(0, 0, -.25); targets.lf = c.clone().add(V(.04, .14, .12)); targets.rf = c.clone().add(V(.06, -.1, -.1)); }
        else if (s.carry === 'bottle') { const c = ch.clone().add(V(.32, .02, 0)); bottle.position.copy(c).add(V(0, -.08, 0)); bottle.rotation.set(0, 0, .9); targets.lf = c.clone().add(V(0, -.02, .07)); targets.rf = c.clone().add(V(0, -.02, -.07)); }
        else if (P === 'sit') { ['lf', 'rf'].forEach(k => { const A0 = anchor(k); targets[k] = V(A0.x + .3, .06, A0.z * 1.2); }); }
        else { ['lf', 'rf'].forEach(k => { const A0 = anchor(k); targets[k] = V(A0.x + .14, A0.y - .7, A0.z * 1.5); }); }
        if (s.wave && P !== 'walk') { const A0 = anchor('rf'); targets.rf = V(A0.x + .15, A0.y + .55 + Math.sin((s.t || 0) * 9) * .06, A0.z - .25); }
        Object.entries(LIMBS).forEach(([k, l]) => { const A0 = anchor(k), T = targets[k] || A0.clone().add(V(0, -.6, 0)); const bs = l.front ? (P === 'walk' ? 1 : -1) : (P === 'walk' ? -1 : 1);
          const K = ik(l, A0, T, l.front ? -bs : bs); place(l.u, A0, K); place(l.d, K, T); l.j0.position.copy(A0); l.j1.position.copy(K); l.p.position.copy(T); l.p.rotation.set(0, 0, (P === 'walk' || !l.front) ? 0 : 1.2); });
        // face
        const shut = s.blink || E === 'sleepy'; lids.forEach(l => { l.rotation.z = shut ? Math.PI : 0; l.visible = shut; }); eyeL.forEach(e => e.scale.setScalar(E === 'shock' ? 1.3 : 1));
        brows.forEach((b, i) => { b.rotation.x = 0; b.rotation.z = E === 'angry' || E === 'stern' ? -.4 : E === 'shock' ? .35 : 0; b.position.y = E === 'shock' ? .11 : .09; });
        jaw.rotation.z = -(E === 'shock' ? .5 : E === 'happy' ? .22 : (s.talk ? (.5 + .5 * Math.sin((s.t || 0) * 20)) * .35 : 0)); cap.visible = !!s.cap; };
      g.userData.pose({}); return g;
    }

    /* ---- Wojtek: Syrian brown bear (Ursus arctos syriacus), 3D, 1:1 in metres (v3, sculpted).
       Field-guide figures: head-and-body ≈ 1.6 m, shoulder height on all fours ≈ 0.9–1.0 m, ≈ 1.8 m standing upright,
       hind-foot ≈ 0.26 m (plantigrade), front claws 5–8 cm. Identifiers: muscle hump over the shoulders, rump lower than the hump,
       dished (concave) face with a long muzzle, small round ears set wide, bulky body on short thick legs, sandy-tan coat with darker legs.
       Torso = one lofted volume; limbs = tapered columns with flat plantigrade feet; head = loft with dished profile. API as before. */
    function bear(o = {}) {
      const cubK = o.cub ? .38 : 1, g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.scale.setScalar(cubK);
      const FUR = std('#b98e5f', .92), FURD = std('#7e5a39', .92), FURL = std('#d6b386', .92), MUZ = std('#cfb08a', .88), PAD = std('#2e221b', .8), CLAW = std('#d9cdb4', .5), NOSE = std('#141014', .35);
      const ellRing = (cy, w, top, bot, n = 14) => { const r = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); r.push([cy + (c >= 0 ? top : bot) * c, w * s * (1 - .12 * Math.abs(c))]); } return r; };
      const spine = new THREE.Group(); body.add(spine);
      // torso loft along spine x (0 = tail, + = head). [x, halfWidth, centreY, top, bottom]
      const TS = [[-.08, .02, .02, .02, .02], [-.03, .16, .02, .14, .14], [.06, .27, .02, .27, .26], [.22, .32, .0, .33, .33], [.45, .33, -.02, .31, .37], [.68, .34, .0, .36, .38], [.86, .33, .04, .46, .36], [1.0, .3, .06, .43, .32], [1.1, .24, .08, .33, .26], [1.2, .18, .1, .22, .19], [1.26, .15, .1, .17, .16]];
      add(spine, loftGeo(TS.map(([x, w, cy, t, b]) => ({ x, r: ellRing(cy, w, t, b, 22) }))), FUR);
      add(spine, new THREE.SphereGeometry(1, 16, 12).scale(.34, .16, .24), FURL, .58, -.24, 0);                 // pale belly
      add(spine, new THREE.SphereGeometry(1, 12, 8).scale(.06, .05, .05), FUR, -.07, .06, 0);                 // stubby tail
      // shaggy ruff along hump/neck and belly fringe (no ink)
      const rnd = (() => { let s = 23; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), q = new THREE.Quaternion(), mtx = new THREE.Matrix4(), one = V(1, 1, 1), S1 = [], S2 = [];
      for (let i = 0; i < 260; i++) { const x = rnd() * 1.2, row = TS.find((r, j) => TS[j + 1] && TS[j + 1][0] > x) || TS[0], a = rnd() * Math.PI * 2, belly = rnd() < .35;
        const ang = belly ? Math.PI + (rnd() - .5) * 1.2 : (rnd() - .5) * 2.6, y = row[2] + (Math.cos(ang) >= 0 ? row[3] : row[4]) * Math.cos(ang) * .97, z = row[1] * Math.sin(ang) * .97;
        const p = V(x, y, z), n = V(0, Math.cos(ang), Math.sin(ang)), dir = V(-.8, belly ? -1 : -.25, 0).add(n.clone().multiplyScalar(.15)).normalize(), len = belly ? .08 + rnd() * .06 : .05 + rnd() * .05;
        const c = new THREE.ConeGeometry(.035, len, 4); c.translate(0, len / 2, 0); c.scale(1, 1, .45); q.setFromUnitVectors(V(0, 1, 0), dir); c.applyMatrix4(mtx.compose(p, q, one)); (rnd() < .5 ? S1 : S2).push(c); }
      if (o.ruff) [merged(spine, S1, FUR), merged(spine, S2, FURL)].forEach(m => m.layers.set(L_FX));
      // head: dished profile loft (cranium → stop → straight muzzle), nose pad, small round ears set wide
      const hd = new THREE.Group(); hd.position.set(1.26, .1, 0); spine.add(hd); hd.scale.setScalar(o.cub ? 1.3 : 1);
      const HS = [[-.07, .06, .04, .05, .05], [-.04, .13, .04, .1, .1], [.02, .17, .05, .15, .13], [.1, .18, .04, .15, .13], [.17, .15, .02, .11, .11], [.22, .105, -.01, .075, .08], [.3, .088, -.02, .062, .066], [.36, .072, -.025, .052, .056], [.395, .05, -.025, .036, .04]];
      add(hd, loftGeo(HS.map(([x, w, cy, t, b]) => ({ x, r: ellRing(cy, w, t, b, 18) }))), FUR);
      add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.1, .055, .074), MUZ, .3, -.04, 0);
      add(hd, new THREE.SphereGeometry(1, 12, 8).scale(.032, .03, .042), NOSE, .395, -.012, 0);
      [-1, 1].forEach(k => { const e = add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.05, .055, .03), FUR, -.01, .16, k * .14); e.rotation.set(k * .45, 0, 0); add(hd, new THREE.SphereGeometry(1, 10, 8).scale(.03, .033, .012), FURD, .012, .165, k * .145).rotation.set(k * .45, 0, 0); });
      const eyes = [], lids = [], brows = []; [-1, 1].forEach(k => { eyes.push(add(hd, new THREE.SphereGeometry(.017, 10, 8), NOSE, .165, .07, k * .1)); add(hd, new THREE.SphereGeometry(.005, 6, 4), std('#ffffff', .3), .178, .075, k * .102);
        const l = add(hd, new THREE.SphereGeometry(.02, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), FUR, .167, .071, k * .1); l.visible = false; lids.push(l); brows.push(add(hd, new THREE.BoxGeometry(.055, .016, .03), FURL, .158, .1, k * .1)); });
      const jaw = new THREE.Group(); jaw.position.set(.2, -.075, 0); hd.add(jaw); add(jaw, new THREE.SphereGeometry(1, 12, 8).scale(.13, .03, .055), MUZ, .08, -.005, 0); add(jaw, new THREE.SphereGeometry(1, 10, 6).scale(.09, .015, .04), std('#7a2a2a', .6), .1, .018, 0);
      const cap = new THREE.Group(); cap.position.set(.06, .13, 0); hd.add(cap); add(cap, new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(.17, .08, .15), std('#6d7448', .75)); add(cap, new THREE.SphereGeometry(.02, 8, 6), std('#d8b440', .4), .12, .05, 0);
      // limbs: thick tapered columns (+ fat upper joint blending into the torso), flat plantigrade feet, long front claws
      const col = (r0, r1, m) => { const x = mesh(new THREE.CylinderGeometry(r1, r0, 1, 18).translate(0, .5, 0), m); body.add(x); return x; };
      const ball = (r, m, sy = 1) => { const x = mesh(new THREE.SphereGeometry(r, 18, 12).scale(1, sy, 1), m); body.add(x); return x; };
      const foot = (front) => { const p = new THREE.Group(); body.add(p); const L = front ? .2 : .27;
        add(p, new THREE.SphereGeometry(1, 14, 10).scale(L / 2, .055, .085), FURD, L / 2 - .05, .05, 0); add(p, new THREE.BoxGeometry(L * .9, .012, .14), PAD, L / 2 - .05, .006, 0);
        merged(p, [-2, -1, 0, 1, 2].map(i => at(new THREE.ConeGeometry(.011, front ? .075 : .045, 5).rotateZ(-Math.PI / 2 - .3), L - .03 + (front ? .03 : 0), .03, i * .03)), CLAW, false); return p; };
      const LIMBS = { lf: { a: [.92, -.18, .19], L: [.36, .34], r: [.13, .1, .085], front: 1 }, rf: { a: [.92, -.18, -.19], L: [.36, .34], r: [.13, .1, .085], front: 1 },
        lh: { a: [.18, -.14, .2], L: [.4, .34], r: [.17, .11, .09] }, rh: { a: [.18, -.14, -.2], L: [.4, .34], r: [.17, .11, .09] } };
      Object.values(LIMBS).forEach(l => { l.u = col(l.r[0], l.r[1], FUR); l.d = col(l.r[1], l.r[2], FURD); l.j0 = ball(l.r[0] * .98, FUR, 1.1); l.j1 = ball(l.r[1] * 1.02, FUR); l.ft = foot(l.front); });
      const place = (m, a, b) => { const d = b.clone().sub(a), len = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.set(1, len, 1); };
      const ik = (l, A0, T, bend) => { const [a, b] = l.L, d = Math.min(T.distanceTo(A0), a + b - .001), dir = T.clone().sub(A0).normalize(), ca = (a * a + d * d - b * b) / (2 * a * d), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
        const side = new THREE.Vector3().crossVectors(dir, V(0, 0, 1)).normalize().multiplyScalar(bend); return A0.clone().add(dir.clone().multiplyScalar(a * ca)).add(side.multiplyScalar(a * sa)); };
      const crate = new THREE.Group(), shell = new THREE.Group(), bottle = new THREE.Group(); body.add(crate, shell, bottle);
      if (o.ammoCrate) crate.add(o.ammoCrate); if (o.shell) shell.add(o.shell);
      add(bottle, cyl(.03, .14, 'y', 10), std('#eef4f6', .15, 0, { transparent: true, opacity: .8 }), 0, .07, 0); add(bottle, cyl(.022, .05, 'y', 10), std('#e8d8a0', .6), 0, .15, 0);
      g.userData.pose = (s = {}) => { const P = s.pose || 'stand', ph = (s.run || 0) * Math.PI * 2, E = s.expr || 'happy';
        if (P === 'walk') { spine.position.set(-.6, .84 + Math.abs(Math.sin(ph * 2)) * .02, 0); spine.rotation.set(0, 0, .03); }
        else if (P === 'sit') { spine.position.set(-.25, .34, 0); spine.rotation.set(0, 0, 1.12); }
        else { spine.position.set(-.02, .74, 0); spine.rotation.set(0, 0, Math.PI / 2 - .2); }
        hd.rotation.set((s.look || 0) * .2, (s.look || 0) * .35, -spine.rotation.z + (P === 'walk' ? -.25 : P === 'sit' ? -.1 : .05) + (E === 'proud' ? .1 : 0));
        spine.updateMatrix(); const anchor = k => { const a = LIMBS[k].a; return V(a[0], a[1], a[2]).applyMatrix4(spine.matrix); };
        const T = {}; const ground = (k, dx, lift = 0) => { const A0 = anchor(k); return V(A0.x + dx, .085 + lift, A0.z * 1.05); };
        if (P === 'walk') ['lf', 'rh', 'rf', 'lh'].forEach((k, i) => { const o2 = (i % 2) * Math.PI; T[k] = ground(k, Math.sin(ph + o2) * .26 + (LIMBS[k].front ? .03 : -.02), Math.max(0, Math.cos(ph + o2)) * .1); });
        else if (P === 'sit') { T.lh = ground('lh', .55); T.rh = ground('rh', .55); T.lh.z *= 1.3; T.rh.z *= 1.3; }
        else ['lh', 'rh'].forEach((k, i) => { T[k] = ground(k, .04 + (s.step ? Math.sin(ph + i * Math.PI) * .14 : 0), s.step ? Math.max(0, Math.cos(ph + i * Math.PI)) * .07 : 0); });
        const ch = anchor('lf').add(anchor('rf')).multiplyScalar(.5); crate.visible = s.carry === 'crate' && !!o.ammoCrate; shell.visible = s.carry === 'shell' && !!o.shell; bottle.visible = s.carry === 'bottle';
        if (P !== 'walk') { if (s.carry === 'crate') { const c = ch.clone().add(V(.36, -.3, 0)); crate.position.copy(c).add(V(0, -.16, 0)); crate.rotation.set(0, Math.PI / 2, 0); T.lf = c.clone().add(V(-.04, 0, .34)); T.rf = c.clone().add(V(-.04, 0, -.34)); }
          else if (s.carry === 'shell') { const c = ch.clone().add(V(.3, -.28, 0)); shell.position.copy(c).add(V(0, -.24, 0)); shell.rotation.set(0, 0, -.2); T.lf = c.clone().add(V(.06, .12, .1)); T.rf = c.clone().add(V(.08, -.12, -.08)); }
          else if (s.carry === 'bottle') { const c = ch.clone().add(V(.3, .05, 0)); bottle.position.copy(c).add(V(0, -.08, 0)); bottle.rotation.set(0, 0, .9); T.lf = c.clone().add(V(0, -.02, .07)); T.rf = c.clone().add(V(0, -.02, -.07)); }
          else if (P === 'sit') { T.lf = ground('lf', .25); T.rf = ground('rf', .25); }
          else ['lf', 'rf'].forEach(k => { const A0 = anchor(k); T[k] = V(A0.x + .12, A0.y - .62, A0.z * 1.25); });
          if (s.wave) { const A0 = anchor('rf'); T.rf = V(A0.x + .1, A0.y + .5 + Math.sin((s.t || 0) * 9) * .06, A0.z - .22); } }
        Object.entries(LIMBS).forEach(([k, l]) => { const A0 = anchor(k), Tg = T[k] || A0.clone().add(V(0, -.6, 0)); const bend = l.front ? (P === 'walk' ? 1 : (s.carry || P === 'sit' ? 1 : 1)) : (P === 'walk' ? -1 : -1);
          const K = ik(l, A0, Tg, l.front ? bend : bend); place(l.u, A0, K); place(l.d, K, Tg); l.j0.position.copy(A0); l.j1.position.copy(K);
          l.ft.position.copy(Tg).add(V(0, -.085, 0)); l.ft.rotation.set(0, 0, 0); if (l.front && P !== 'walk' && !(P === 'sit' && !s.carry)) { l.ft.position.copy(Tg).add(V(-.02, -.06, 0)); l.ft.rotation.set(0, 0, s.wave && k === 'rf' ? 1.6 : 1.3); } });
        const shut = s.blink || E === 'sleepy'; lids.forEach(l => l.visible = !!shut); eyes.forEach(e => e.scale.setScalar(E === 'shock' ? 1.35 : 1));
        brows.forEach(b => { b.rotation.z = E === 'angry' || E === 'stern' ? -.4 : E === 'shock' ? .35 : 0; b.position.y = E === 'shock' ? .11 : .095; });
        jaw.rotation.z = -(E === 'shock' ? .45 : E === 'happy' ? .2 : (s.talk ? (.5 + .5 * Math.sin((s.t || 0) * 20)) * .3 : 0)); cap.visible = !!s.cap; };
      g.userData.pose({}); return g;
    }

    /* ---- Wojtek, soft-toy style (original design; reference = classic rounded storybook bears in general, no specific character):
       one smooth pear body, big round head, short broad muzzle, small round ears, chunky limbs that are rounded capsules (no visible joints),
       sandy Syrian-brown coat with a pale belly and muzzle. Upright ≈ 1.8 m, on all fours ≈ 0.95 m at the shoulder. API = PK.bear.pose(). */
    function bearSoft(o = {}) {
      const cubK = o.cub ? .4 : 1, g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.scale.setScalar(cubK);
      const FUR = std(o.color || '#b58b5c', .85), FURD = std('#8f6a43', .85), PALE = std('#e2c79f', .85), NOSE = std('#2a1d18', .35), PAD = std('#6e4e33', .8);
      const spine = new THREE.Group(); body.add(spine);
      // pear torso: lathe along spine x (0 = rump, 1.05 = neck)
      const prof = [[0, 0], [.02, .2], [.08, .33], [.2, .42], [.38, .44], [.58, .41], [.76, .35], [.92, .27], [1.02, .18], [1.06, 0]];
      const tor = new THREE.LatheGeometry(prof.map(([x, r]) => new THREE.Vector2(r, x)), 32); tor.rotateZ(-Math.PI / 2); tor.scale(1, 1, .92); add(spine, tor, FUR);
      add(spine, new THREE.SphereGeometry(1, 24, 16).scale(.34, .3, .3), PALE, .42, -.16, 0);
      add(spine, new THREE.SphereGeometry(.07, 12, 10), FUR, -.02, .05, 0);
      // head
      const hd = new THREE.Group(); hd.position.set(1.08, 0, 0); spine.add(hd); hd.scale.setScalar(o.cub ? 1.25 : 1);
      add(hd, new THREE.SphereGeometry(.25, 28, 20), FUR, .1, .06, 0);
      add(hd, new THREE.SphereGeometry(1, 20, 14).scale(.13, .1, .12), PALE, .3, .0, 0);
      add(hd, new THREE.SphereGeometry(1, 16, 12).scale(.05, .038, .06), NOSE, .42, .03, 0);
      [-1, 1].forEach(k => { add(hd, new THREE.SphereGeometry(1, 18, 12).scale(.04, .085, .085), FUR, .03, .27, k * .17); add(hd, new THREE.SphereGeometry(1, 14, 10).scale(.02, .055, .055), PALE, .05, .27, k * .175); });
      const eyes = [], lids = [], brows = []; [-1, 1].forEach(k => { eyes.push(add(hd, new THREE.SphereGeometry(.026, 14, 10), NOSE, .31, .14, k * .1)); add(hd, new THREE.SphereGeometry(.008, 8, 6), std('#ffffff', .3), .333, .152, k * .104);
        const l = add(hd, new THREE.SphereGeometry(.03, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), FUR, .312, .142, k * .1); l.visible = false; lids.push(l); brows.push(add(hd, new THREE.CapsuleGeometry(.012, .05, 4, 8).rotateX(Math.PI / 2), FURD, .3, .2, k * .1)); });
      const mouth = add(hd, new THREE.SphereGeometry(1, 14, 8).scale(.05, .022, .06), std('#5a2420', .6), .385, -.055, 0);
      const cap = new THREE.Group(); cap.position.set(.06, .25, 0); hd.add(cap); add(cap, new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(.22, .1, .2), std('#6d7448', .75)); add(cap, new THREE.SphereGeometry(.025, 10, 8), std('#d8b440', .4), .16, .06, 0);
      // limbs: two fixed-length capsules each, rounded paws with pale pads
      const caps = (r, L, m) => { const x = mesh(new THREE.CapsuleGeometry(r, L, 6, 16).translate(0, L / 2, 0), m); body.add(x); return x; };
      const paw = (r) => { const p = new THREE.Group(); add(p, new THREE.SphereGeometry(1, 16, 12).scale(r * 1.25, r * .75, r), FUR, r * .3, 0, 0); add(p, new THREE.SphereGeometry(1, 12, 8).scale(r * .7, r * .2, r * .7), PAD, r * .45, -r * .55, 0); body.add(p); return p; };
      const LIMBS = { lf: { a: [.82, -.12, .24], L: [.32, .3], r: .11, front: 1 }, rf: { a: [.82, -.12, -.24], L: [.32, .3], r: .11, front: 1 }, lh: { a: [.16, -.12, .22], L: [.34, .3], r: .14 }, rh: { a: [.16, -.12, -.22], L: [.34, .3], r: .14 } };
      Object.values(LIMBS).forEach(l => { l.u = caps(l.r, l.L[0], FUR); l.d = caps(l.r * .9, l.L[1], FUR); l.p = paw(l.r * 1.05); });
      const place = (m, a, b) => { m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); };
      const ik = (l, A0, T, bend) => { const [a, b] = l.L, d = Math.min(T.distanceTo(A0), a + b - .001), dir = T.clone().sub(A0).normalize(), ca = (a * a + d * d - b * b) / (2 * a * d), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
        const side = new THREE.Vector3().crossVectors(dir, V(0, 0, 1)).normalize().multiplyScalar(bend); const K = A0.clone().add(dir.clone().multiplyScalar(a * ca)).add(side.multiplyScalar(a * sa)); const T2 = K.clone().add(T.clone().sub(K).normalize().multiplyScalar(b)); return [K, T2]; };
      const crate = new THREE.Group(), shell = new THREE.Group(), bottle = new THREE.Group(); body.add(crate, shell, bottle);
      if (o.ammoCrate) crate.add(o.ammoCrate); if (o.shell) shell.add(o.shell);
      add(bottle, cyl(.035, .16, 'y', 12), std('#eef4f6', .15, 0, { transparent: true, opacity: .85 }), 0, .08, 0); add(bottle, cyl(.026, .05, 'y', 12), std('#e8d8a0', .6), 0, .18, 0);
      g.userData.pose = (s = {}) => { const P = s.pose || 'stand', ph = (s.run || 0) * Math.PI * 2, E = s.expr || 'happy';
        if (P === 'walk') { spine.position.set(-.5, .78 + Math.abs(Math.sin(ph * 2)) * .02, 0); spine.rotation.set(0, 0, .05); }
        else if (P === 'sit') { spine.position.set(-.15, .36, 0); spine.rotation.set(0, 0, 1.25); }
        else { spine.position.set(0, .62, 0); spine.rotation.set(0, 0, Math.PI / 2 - .08); }
        hd.rotation.set((s.look || 0) * .2, (s.look || 0) * .35, -spine.rotation.z + (P === 'walk' ? -.15 : 0) + (E === 'proud' ? .12 : 0) + (E === 'sleepy' ? -.12 : 0));
        spine.updateMatrix(); const anchor = k => { const a = LIMBS[k].a; return V(a[0], a[1], a[2]).applyMatrix4(spine.matrix); };
        const T = {}, gr = (k, dx, lift = 0) => { const A0 = anchor(k); return V(A0.x + dx, .1 + lift, A0.z * 1.05); };
        if (P === 'walk') ['lf', 'rh', 'rf', 'lh'].forEach((k, i) => { const o2 = (i % 2) * Math.PI; T[k] = gr(k, Math.sin(ph + o2) * .22, Math.max(0, Math.cos(ph + o2)) * .09); });
        else if (P === 'sit') { T.lh = gr('lh', .5); T.rh = gr('rh', .5); T.lh.z *= 1.25; T.rh.z *= 1.25; }
        else ['lh', 'rh'].forEach((k, i) => { T[k] = gr(k, .02 + (s.step ? Math.sin(ph + i * Math.PI) * .12 : 0), s.step ? Math.max(0, Math.cos(ph + i * Math.PI)) * .06 : 0); });
        const ch = anchor('lf').add(anchor('rf')).multiplyScalar(.5); crate.visible = s.carry === 'crate' && !!o.ammoCrate; shell.visible = s.carry === 'shell' && !!o.shell; bottle.visible = s.carry === 'bottle';
        if (P !== 'walk') { if (s.carry === 'crate') { const c = ch.clone().add(V(.42, -.3, 0)); crate.position.copy(c).add(V(0, -.16, 0)); crate.rotation.set(0, Math.PI / 2, 0); T.lf = c.clone().add(V(-.02, .02, .37)); T.rf = c.clone().add(V(-.02, .02, -.37)); }
          else if (s.carry === 'shell') { const c = ch.clone().add(V(.36, -.25, 0)); shell.position.copy(c).add(V(0, -.26, 0)); shell.rotation.set(0, 0, -.15); T.lf = c.clone().add(V(.08, .14, .12)); T.rf = c.clone().add(V(.1, -.12, -.1)); }
          else if (s.carry === 'bottle') { const c = ch.clone().add(V(.36, .12, 0)); bottle.position.copy(c).add(V(0, -.09, 0)); bottle.rotation.set(0, 0, 1.0); T.lf = c.clone().add(V(-.02, -.02, .09)); T.rf = c.clone().add(V(-.02, -.02, -.09)); }
          else if (P === 'sit') { T.lf = gr('lf', .3); T.rf = gr('rf', .3); }
          else ['lf', 'rf'].forEach(k => { const A0 = anchor(k); T[k] = V(A0.x + .16, A0.y - .5, A0.z * 1.35); });
          if (s.wave) { const A0 = anchor('rf'); T.rf = V(A0.x + .12, A0.y + .48 + Math.sin((s.t || 0) * 9) * .06, A0.z - .22); } }
        Object.entries(LIMBS).forEach(([k, l]) => { const A0 = anchor(k), Tg = T[k] || A0.clone().add(V(0, -.55, 0)); const [K, T2] = ik(l, A0, Tg, l.front ? 1 : -1); place(l.u, A0, K); place(l.d, K, T2);
          l.p.position.copy(T2); l.p.rotation.set(0, 0, l.front && P !== 'walk' && !(P === 'sit' && !s.carry) ? 1.2 : 0); });
        const shut = s.blink || E === 'sleepy'; lids.forEach(l => l.visible = !!shut); eyes.forEach(e => e.scale.setScalar(E === 'shock' ? 1.4 : 1));
        brows.forEach((b, i) => { b.rotation.z = E === 'angry' || E === 'stern' ? -.4 * (i ? 1 : 1) : E === 'shock' ? .3 : 0; b.position.y = E === 'shock' ? .225 : .2; });
        mouth.scale.set(1, E === 'shock' ? 2.6 : E === 'happy' ? 1.6 : s.talk ? 1 + (.5 + .5 * Math.sin((s.t || 0) * 20)) * 1.5 : .8, 1); cap.visible = !!s.cap; };
      g.userData.pose({}); return g;
    }

    /* ---------------- landing craft (tank landing type) ---------------- */
    function landingCraft(o = {}) {
      const g = new THREE.Group(), grey = o.grey || '#8d949a', hull = new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: grey, roughness: .7, metalness: .05 }), deck = painted('#6e7377'), dk = std('#2b2e31', .6);
      // side walls with sheer + bow rake, bottom, transom, well deck
      [-1, 1].forEach(k => add(g, grime(prof([[-5.4, 0], [4.0, 0], [4.35, .45], [4.35, 1.75], [-5.4, 2.0]], .22, .04), .1, .55, '#2a2a2a'), hull, 0, 0, k * 2.0));
      add(g, grime(new THREE.BoxGeometry(9.6, .25, 4.2), .0, .3, '#2a2a2a'), hull, -.6, .12, 0);
      add(g, grime(prof([[-.11, 0], [.11, 0], [.11, 2.0], [-.11, 2.0]], 4.2, .03), .1, .5, '#2a2a2a'), hull, -5.4, 0, 0);
      add(g, new THREE.BoxGeometry(7.4, .08, 3.78), deck, .5, .72, 0);
      merged(g, [...Array(12)].map((_, i) => at(new THREE.BoxGeometry(.04, .03, 3.7), -2.8 + i * .6, .77, 0)), dk, false);
      // rub rails + side deck + bollards + cleats + hanging fenders
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(9.8, .1, .1), -.6, 1.25, k * 2.15), at(new THREE.BoxGeometry(9.8, .08, .08), -.6, 1.9, k * 2.14), at(new THREE.BoxGeometry(9.7, .06, .32), -.65, 2.0, k * 1.92)]), dk, false);
      [-1, 1].forEach(k => { [-4.8, -1.5, 2.2].forEach(x => { add(g, cyl(.08, .22), dk, x, 2.14, k * 1.9); add(g, cyl(.11, .03), dk, x, 2.26, k * 1.9); });
        [-3, 0, 3].forEach(x => { add(g, cyl(.12, .5, 'x', 12), rubber, x, 1.0, k * 2.3); g.add(mesh(rodGeo(V(x, 1.25, k * 2.3), V(x, 2.0, k * 2.05), .01, 4), dk, false)); }); });
      // stern superstructure: deck, wheelhouse with windows, bridge rail, mast + light, cowl vents, life rings, anchor winch
      add(g, new THREE.BoxGeometry(2.3, .12, 4.0), deck, -4.25, 2.0, 0);
      add(g, grime(new THREE.BoxGeometry(1.4, 1.25, 2.1), 2.0, 2.6, '#55534c'), hull, -4.4, 2.68, 0);
      merged(g, [-.6, -.2, .2, .6].map(z => at(new THREE.BoxGeometry(.04, .32, .28), -3.68, 2.95, z)), glass, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.5, .3, .04), -4.2, 2.95, k * 1.06)), glass, false);
      add(g, new THREE.BoxGeometry(1.5, .06, 2.2), dk, -4.4, 3.33, 0);
      const rail = []; [[-5.1, -1.05, -3.7, -1.05], [-5.1, 1.05, -3.7, 1.05], [-3.7, -1.05, -3.7, 1.05]].forEach(([x0, z0, x1, z1]) => { rail.push(rodGeo(V(x0, 3.75, z0), V(x1, 3.75, z1), .02)); for (let i = 0; i <= 4; i++) { const x = x0 + (x1 - x0) * i / 4, z = z0 + (z1 - z0) * i / 4; rail.push(rodGeo(V(x, 3.36, z), V(x, 3.75, z), .016)); } });
      merged(g, rail, dk, false);
      add(g, cyl(.05, 2.0), dk, -4.8, 4.3, 0); add(g, cyl(.025, 1.0, 'z'), dk, -4.8, 4.9, 0); add(g, new THREE.SphereGeometry(.07, 10, 8), std('#fff3c2', .3, 0, { emissive: '#3a3420' }), -4.8, 5.33, 0);
      [-1, 1].forEach(k => { add(g, cyl(.12, .7), deck, -3.4, 2.4, k * 1.3); const el = new THREE.TorusGeometry(.14, .1, 8, 12, Math.PI / 2); add(g, el, deck, -3.4, 2.75, k * 1.3 - .14 * 0, 0, k > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
        const ring = new THREE.Group(); ring.position.set(-4.4, 2.6, k * 1.07); g.add(ring); for (let i = 0; i < 4; i++) add(ring, new THREE.TorusGeometry(.22, .05, 6, 8, Math.PI / 2), std(i % 2 ? '#f4f1ea' : '#d9412e', .6), 0, 0, 0, 0, 0, i * Math.PI / 2); });
      add(g, cyl(.22, .7, 'z', 16), dk, -5.0, 2.3, 0); add(g, new THREE.BoxGeometry(.5, .25, .8), dk, -5.0, 2.07, 0);
      // bow ramp: hinged, cleated, with chains to the wall tops
      const ramp = new THREE.Group(); ramp.position.set(4.3, .3, 0); g.add(ramp);
      const rp = new THREE.Group(); rp.rotation.z = -1.25; ramp.add(rp);
      add(rp, grime(new THREE.BoxGeometry(.16, 2.6, 3.6).translate(0, 1.3, 0), 1.8, 2.6, '#2a2a2a'), hull);
      merged(rp, [...Array(9)].map((_, i) => at(new THREE.BoxGeometry(.06, .05, 3.4), .1, .3 + i * .26, 0)), dk, false);
      merged(rp, [-1, 1].map(k => at(new THREE.BoxGeometry(.3, 2.6, .08), .1, 1.3, k * 1.8)), hull, false);
      add(g, cyl(.09, 3.8, 'z', 12), dk, 4.3, .3, 0);
      const tipW = rp.localToWorld ? null : null; const tip = V(4.3 + Math.sin(1.25) * 2.5, .3 + Math.cos(1.25) * 2.5, 0);
      [-1, 1].forEach(k => g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(4.2, 1.85, k * 1.95), V((4.2 + tip.x) / 2, (1.85 + tip.y) / 2 - .35, k * 1.85), V(tip.x, tip.y + .05, k * 1.75)]), 12, .03, 5), dk, false, false)));
      g.userData.ramp = rp; return g;
    }

    /* ---------------- hand/engine winch on timber skids ---------------- */
    function winch() {
      const g = new THREE.Group(), wood = K.M ? K.M(rep(TX.wood, .5, 1.5), '#8a6038') : std('#8a6038', .9), frameM = painted('#6b6f74'), red = std('#a8322c', .6);
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(.22, .2, 2.2), wood, k * .62, .1, 0); });
      merged(g, [-.8, .8].map(z => at(new THREE.BoxGeometry(1.5, .1, .18), 0, .25, z)), wood);
      merged(g, [-1, 1].flatMap(k => [-.9, -.3, .3, .9].map(z => at(cyl(.025, .06), k * .62, .22, z))), steel, false);
      // side frames with bearing housings
      [-1, 1].forEach(k => { const f = prof([[-.7, .3], [.7, .3], [.32, 1.25], [-.32, 1.25]], .06, .015); f.rotateY(Math.PI / 2); add(g, f, frameM, k * .5, 0, 0);
        add(g, cyl(.12, .14, 'x', 16), steelD, k * .53, .75, 0); add(g, cyl(.06, .16, 'x', 12), steelD, k * .53, 1.08, -.18); });
      merged(g, [[.3, .9], [-.3, .9]].map(([z, y]) => at(cyl(.03, 1.0, 'x', 8), 0, y, z)), steelD, false);
      // drum + flanges + wound cable
      add(g, cyl(.28, .86, 'x', 22), steel, 0, .75, 0); [-.43, .43].forEach(x => add(g, cyl(.42, .04, 'x', 26), frameM, x, .75, 0));
      merged(g, [...Array(7)].map((_, i) => { const t = new THREE.TorusGeometry(.3, .026, 5, 22); t.rotateY(Math.PI / 2); return at(t, -.36 + i * .12, .75, 0); }), std('#2a2624', .6), false);
      // spur gear + pinion with teeth, crank handles, brake band + lever, ratchet pawl
      add(g, cyl(.44, .05, 'x', 32), steelD, .62, .75, 0);
      merged(g, [...Array(28)].map((_, i) => { const a = i / 28 * Math.PI * 2; const b = new THREE.BoxGeometry(.05, .06, .05); b.rotateX(a); return at(b, .62, .75 + Math.cos(a) * .46, Math.sin(a) * .46); }), steelD, false);
      add(g, cyl(.11, .06, 'x', 14), steel, .62, 1.08, -.18 - .26 * 0 + 0);
      [-1, 1].forEach(k => { const arm = new THREE.BoxGeometry(.04, .4, .06); add(g, arm, red, k * .72, 1.08 - .18, -.18 + 0, -.6, 0, 0); add(g, cyl(.03, .24, 'x', 8), std('#3a2a22', .8), k * .82, .92, .01); });
      add(g, new THREE.TorusGeometry(.43, .02, 5, 26, Math.PI * 1.2), steelD, -.47, .75, 0, 0, Math.PI / 2, 0);
      g.add(mesh(rodGeo(V(-.5, .4, .45), V(-.55, 1.2, .75), .025), red)); add(g, new THREE.SphereGeometry(.04, 8, 6), std('#1b1b1b', .5), -.55, 1.2, .75);
      add(g, new THREE.BoxGeometry(.04, .2, .05), steel, .58, 1.1, .45, .4, 0, 0);
      g.userData.cableOut = V(0, 1.03, 0); return g;
    }

    /* ---------------- seaside: beach hut, umbrella, deck chair ---------------- */
    function beachHut(a = '#d94a3a', b = '#f4f1ea') {
      const g = new THREE.Group(), white = std('#f4f1ea', .75), wood = std('#8a6038', .9), stripe = stripeTex(a, b, 8);
      // stilts, deck, steps
      merged(g, [[-1, -1], [-1, 1], [1, -1], [1, 1], [0, -1], [0, 1]].map(([x, z]) => at(new THREE.BoxGeometry(.1, .5, .1), x * 1.05, .25, z * .95)), wood);
      add(g, new THREE.BoxGeometry(2.3, .1, 2.6), wood, 0, .52, .2); merged(g, [...Array(9)].map((_, i) => at(new THREE.BoxGeometry(.01, .012, 2.6), -1.1 + i * .275, .575, .2)), std('#5a3a24', .9), false);
      [0, 1].forEach(i => add(g, new THREE.BoxGeometry(.9, .08, .3), wood, 0, .14 + i * .2, 1.65 - i * .22));
      // walls (striped canvas boards), plank seams, corner posts
      add(g, new THREE.BoxGeometry(2.0, 2.0, 1.8), new THREE.MeshStandardMaterial({ map: stripe, roughness: .85 }), 0, 1.57, 0);
      const seams = []; for (let i = 1; i < 8; i++) { seams.push(at(new THREE.BoxGeometry(.012, 2.0, .01), -1 + i * .25, 1.57, .905)); seams.push(at(new THREE.BoxGeometry(.012, 2.0, .01), -1 + i * .25, 1.57, -.905)); }
      for (let i = 1; i < 7; i++) [-1, 1].forEach(k => seams.push(at(new THREE.BoxGeometry(.01, 2.0, .012), k * 1.005, 1.57, -.9 + i * .257)));
      merged(g, seams, std('#3a2a22', .9), false);
      merged(g, [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z]) => at(new THREE.BoxGeometry(.09, 2.04, .09), x * 1.0, 1.57, z * .9)), white);
      // gable roof with overhang, bargeboards, ridge cap, finial
      const rs = new THREE.Shape(); rs.moveTo(-1.25, 0); rs.lineTo(1.25, 0); rs.lineTo(0, .95); rs.closePath();
      const rg = new THREE.ExtrudeGeometry(rs, { depth: 2.2, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 1 }); rg.translate(0, 0, -1.1); add(g, rg, std(a, .7), 0, 2.57, 0);
      [-1, 1].forEach(k => { const bb = []; [-1, 1].forEach(s => { const b2 = new THREE.BoxGeometry(1.62, .14, .05); b2.rotateZ(s * Math.atan2(.95, 1.25)); bb.push(at(b2, s * -.62, 2.57 + .5, k * 1.14)); }); merged(g, bb, white); });
      add(g, cyl(.05, 2.3, 'z', 8), white, 0, 3.53, 0); add(g, new THREE.ConeGeometry(.07, .3, 8), white, 0, 3.75, 1.15); add(g, new THREE.SphereGeometry(.06, 8, 6), white, 0, 3.92, 1.15);
      // door with Z-brace, hinges, knob, frame; side window with shutters
      add(g, new THREE.BoxGeometry(.86, 1.56, .04), std(a, .75), 0, 1.36, .93);
      merged(g, [at(new THREE.BoxGeometry(.76, .07, .03), 0, .74, .96), at(new THREE.BoxGeometry(.76, .07, .03), 0, 1.98, .96), (() => { const d = new THREE.BoxGeometry(.06, 1.38, .03); d.rotateZ(-.52); return at(d, 0, 1.36, .96); })()], white, false);
      merged(g, [at(new THREE.BoxGeometry(.08, 1.66, .06), -.47, 1.38, .93), at(new THREE.BoxGeometry(.08, 1.66, .06), .47, 1.38, .93), at(new THREE.BoxGeometry(1.02, .08, .06), 0, 2.2, .93)], white, false);
      merged(g, [.95, 1.75].map(y => at(new THREE.BoxGeometry(.14, .04, .02), -.36, y, .97)), steelD, false); add(g, new THREE.SphereGeometry(.035, 8, 6), std('#e3bf55', .4, .2), .32, 1.36, .98);
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(.03, .45, .5), glass, k * 1.0, 1.9, 0); add(g, new THREE.BoxGeometry(.05, .55, .6), white, k * 1.0, 1.9, 0).scale.set(1, 1, 1);
        merged(g, [-1, 1].map(s => at(new THREE.BoxGeometry(.03, .5, .26), k * 1.04, 1.9, s * .43)), std(a, .75), false); });
      return g;
    }
    function umbrella(a = '#d94a3a', b = '#f4f1ea') {
      const g = new THREE.Group(), white = std('#efe7d6', .7), stripe = stripeTex(a, b, 8);
      add(g, cyl(.22, .06, 'y', 18), std('#6b6f74', .6, .1), 0, .03, 0); add(g, cyl(.05, .25), steelD, 0, .15, 0);
      add(g, cyl(.028, 2.5, 'y', 8), white, 0, 1.3, 0); add(g, cyl(.05, .12), white, 0, 1.75, 0);
      const can = new THREE.ConeGeometry(1.35, .55, 8, 1, true); add(g, can, new THREE.MeshStandardMaterial({ map: stripe, roughness: .8, side: THREE.DoubleSide }), 0, 2.33, 0);
      const ribs = [], str = []; for (let i = 0; i < 8; i++) { const a2 = (i + .5) / 8 * Math.PI * 2; const rim = V(Math.sin(a2) * 1.33, 2.06, Math.cos(a2) * 1.33);
        ribs.push(rodGeo(V(0, 2.58, 0), rim, .012, 4)); str.push(rodGeo(V(0, 1.76, 0), V(rim.x * .5, 2.31, rim.z * .5), .01, 4)); }
      merged(g, ribs, steelD, false); merged(g, str, steelD, false);
      const val = new THREE.CylinderGeometry(1.36, 1.36, .14, 8, 1, true); add(g, val, new THREE.MeshStandardMaterial({ map: stripeTex(b, a, 16), roughness: .8, side: THREE.DoubleSide }), 0, 2.0, 0);
      merged(g, [...Array(16)].map((_, i) => { const a2 = i / 16 * Math.PI * 2; return at(new THREE.SphereGeometry(.04, 6, 5), Math.sin(a2) * 1.34, 1.9, Math.cos(a2) * 1.34); }), std(a, .7), false);
      add(g, new THREE.ConeGeometry(.06, .2, 8), white, 0, 2.7, 0); add(g, new THREE.SphereGeometry(.05, 8, 6), white, 0, 2.82, 0);
      return g;
    }
    function deckChair(a = '#3d6fb0', b = '#f4f1ea') {
      const g = new THREE.Group(), wood = std('#a57d4c', .85), w = .56;
      const F0 = V(.55, 0, 0), B1 = V(-.55, .95, 0), back0 = V(-.45, 0, 0), back1 = V(.05, .55, 0);
      [-1, 1].forEach(k => { const z = k * w / 2; g.add(mesh(rodGeo(V(F0.x, F0.y, z), V(B1.x, B1.y, z), .025, 6), wood)); g.add(mesh(rodGeo(V(back0.x, back0.y, z * 1.1), V(back1.x, back1.y, z * 1.1), .022, 6), wood));
        g.add(mesh(rodGeo(V(.42, .2, z * 1.18), V(.0, .4, z * 1.18), .02, 6), wood)); });
      merged(g, [[.53, .02], [-.53, .93], [.03, .55], [-.43, .02], [.0, .4]].map(([x, y]) => at(cyl(.02, w * 1.25, 'z', 6), x, y, 0)), wood);
      // canvas sling sagging between front bar and top bar
      const pg = new THREE.PlaneGeometry(1, w * .92, 12, 1); const p = pg.attributes.position;
      for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5; const x = lerp(.5, -.52, u), y = lerp(.06, .9, u) - Math.sin(Math.PI * u) * .22; p.setXYZ(i, x, y, p.getY(i)); }
      pg.computeVertexNormals(); const st = stripeTex(a, b, 6, false); add(g, pg, new THREE.MeshStandardMaterial({ map: st, roughness: .85, side: THREE.DoubleSide }));
      return g;
    }
    function lerp(a, b, t) { return a + (b - a) * t; }


    /* ---------------- Bell UH-1D/H "Huey", rebuilt 1:1 from published dimensions (then ×0.634 to fit the old sets).
       Real (US Army TM / Bell): fuselage 12.77 m, main rotor Ø14.63 m (2 blades + stabilizer bar), tail rotor Ø2.59 m on the LEFT,
       height 4.39 m to the rotor top, cabin ±2.4 m wide, skid gear ±2.6 m wide; rounded nose with overhead + chin windows,
       pilot doors, big sliding cargo doors (open, as in the loudspeaker sorties), engine doghouse, tapered boom with
       synchronized elevator, swept fin, 42°/90° gearboxes. Olive drab, no markings. x = nose. API: userData.rotor (spin y), tail (spin z), disc. */
    function helicopter(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(.634); root.add(g);
      const od = o.body || '#55593c', body = new THREE.MeshStandardMaterial({ map: oliveTex, color: od, roughness: .72, metalness: .05, side: THREE.DoubleSide }), body2 = painted(od, .7), dk = std('#232420', .75), line = std('#2f2f2b', .8),
        inside = std('#2d2f2a', .9), tint = std('#7aa89a', .1, .15, { transparent: true, opacity: .75 }), metal = std('#6c6e6a', .4, .5), blackM = std('#151515', .8);
      const GROUND = -2.05;
      // cabin + nose: loft of rounded-rectangle rings (floor -1.35 → roof .62)
      const rr = (w, y0, y1, r) => { const p = [], arc = (cz, cy, a0, a1) => { for (let i = 0; i <= 3; i++) { const a = a0 + (a1 - a0) * i / 3; p.push([cy + Math.sin(a) * r, cz + Math.cos(a) * r]); } };
        arc(w - r, y1 - r, 0, Math.PI / 2); arc(-(w - r), y1 - r, Math.PI / 2, Math.PI); arc(-(w - r), y0 + r, Math.PI, Math.PI * 1.5); arc(w - r, y0 + r, Math.PI * 1.5, Math.PI * 2); return p; };
      const ST = [[4.45, .12, -.55, -.3, .1], [4.25, .55, -.95, .05, .3], [3.85, .9, -1.2, .4, .45], [3.2, 1.1, -1.33, .6, .5], [2.4, 1.2, -1.35, .64, .45], [-1.0, 1.2, -1.35, .64, .4], [-1.6, 1.08, -1.2, .64, .4], [-2.2, .75, -.75, .64, .35], [-2.6, .55, -.2, .62, .25]];
      add(g, loftGeo(ST.map(([x, w, y0, y1, r]) => ({ x, r: rr(w, y0, y1, Math.min(r, w * .9, (y1 - y0) / 2)) }))), body);
      // tail boom (tapered, rising), synchronized elevator, swept fin, tail-rotor gearbox + 2-blade rotor on the left
      { const bs = [[-2.6, .52, .2], [-5, .38, .42], [-7.4, .24, .72], [-8.0, .2, .82]]; add(g, loftGeo(bs.map(([x, r, y]) => ({ x, r: [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return [y + Math.sin(a) * r, Math.cos(a) * r]; }) }))), body); }
      [-1, 1].forEach(k => { const e = plate([[0, .22], [-.85, .22], [-.8, 1.42], [-.35, 1.42]].map(([x, z]) => [x, z * k]), .07, .03); e.rotateX(Math.PI / 2); add(g, e, body2, -4.7, .42, 0); });
      add(g, plate([[0, 0], [-.9, 0], [-1.25, 1.75], [-.75, 1.75]], .14, .05), body2, -7.3, .8, 0);
      add(g, new THREE.BoxGeometry(.45, .35, .35), metal, -7.95, 1.95, -.05);
      const tr = new THREE.Group(); tr.position.set(-7.98, 2.0, -.3); g.add(tr); add(tr, cyl(.09, .14, 'z', 10), metal); [0, Math.PI].forEach(a => { const b = new THREE.Group(); b.rotation.z = a; tr.add(b); add(b, new THREE.BoxGeometry(.2, 1.25, .04), dk, 0, .66, 0); });
      merged(g, [rodGeo(V(-7.0, .45, 0), V(-7.75, .12, 0), .035, 6), rodGeo(V(-7.75, .12, 0), V(-7.6, .5, 0), .03, 6)], metal, false);
      // engine doghouse + cowl louvres + exhaust, transmission fairing, mast, oil cooler intake
      add(g, loftGeo([[2.1, .25, .64], [1.6, .62, .64], [-1.6, .62, .64], [-2.8, .45, .6], [-3.1, .3, .62]].map(([x, w, y0]) => ({ x, r: rr(w, y0 - .05, y0 + (x > 1.7 ? .35 : x < -2.9 ? .55 : .85), .18) }))), body2);
      merged(g, [-1, 1].flatMap(k => [...Array(7)].map((_, i) => at(new THREE.BoxGeometry(.12, .3, .02), -1.0 - i * .2, 1.1, k * .63))), dk, false);
      add(g, cyl(.24, .7, 'x', 14), blackM, -3.3, 1.12, 0); add(g, new THREE.CircleGeometry(.2, 14).rotateY(-Math.PI / 2), std('#0a0a0a', .9), -3.66, 1.12, 0);
      add(g, new THREE.BoxGeometry(.5, .2, .9), dk, -2.75, 1.38, 0);
      add(g, cyl(.13, .85, 'y', 10), metal, .95, 1.85, 0);
      // glazing: windscreen pair, overhead greenhouse, chin windows (tinted), pilot-door windows
      [-1, 1].forEach(k => { const w = new THREE.BoxGeometry(.04, .78, .95); w.rotateZ(-.62); w.rotateY(k * .32); add(g, w, glass, 3.8, .08, k * .5);
        add(g, new THREE.BoxGeometry(.7, .04, .7), tint, 3.25, .64, k * .45).rotation.z = -.12;
        const c = new THREE.BoxGeometry(.04, .55, .6); c.rotateZ(.55); c.rotateY(k * .5); add(g, c, tint, 4.05, -.72, k * .42);
        add(g, new THREE.BoxGeometry(.75, .7, .03), glass, 2.85, .05, k * 1.19); add(g, new THREE.BoxGeometry(.04, 1.75, .03), dk, 2.4, -.35, k * 1.21);
        // cargo door open: dark bay + door slid back over the boom root, window in the door
        add(g, new THREE.BoxGeometry(2.3, 1.75, .02), inside, .95, -.45, k * 1.205); merged(g, [rodGeo(V(2.1, -1.35, k * 1.22), V(2.1, .45, k * 1.22), .035, 6), rodGeo(V(-.2, -1.35, k * 1.22), V(-.2, .45, k * 1.22), .035, 6), rodGeo(V(-.2, .5, k * 1.24), V(-1.6, .5, k * 1.1), .02, 4)], dk, false);
        add(g, new THREE.BoxGeometry(1.15, 1.7, .04), body2, -.85, -.45, k * 1.26); add(g, new THREE.BoxGeometry(.6, .55, .02), glass, -.85, .05, k * 1.285);
        add(g, cyl(.07, .02, 'z', 10), std(k > 0 ? '#34e07a' : '#ff3b30', .3, 0, { emissive: k > 0 ? '#145a30' : '#5a1410' }), 1.7, .58, k * 1.21); });
      merged(g, [3.85, 3.25].map(x => at(new THREE.BoxGeometry(.06, .05, 2.0), x, x > 3.5 ? .35 : .64, 0)), dk, false);
      add(g, cyl(.02, .6, 'x', 6), metal, 4.1, .55, .3);
      // seats + crew bench silhouettes inside the open bay
      add(g, new THREE.BoxGeometry(.5, .45, 2.0), inside, -.6, -1.1, 0); add(g, new THREE.BoxGeometry(.15, .7, 2.0), inside, -.85, -.6, 0);
      // skid gear: two tubes with upturned toes, two arched cross tubes, steps
      merged(g, [-1, 1].flatMap(k => { const z = k * 1.3, t = []; t.push(at(cyl(.05, 3.8, 'x', 8), .6, GROUND + .05, z)); const toe = new THREE.TorusGeometry(.25, .05, 6, 10, Math.PI / 2); toe.rotateY(k > 0 ? 0 : 0); t.push(at(toe.rotateX(0), 2.5, GROUND + .3, z));
        [1.75, -.45].forEach(x => { t.push(rodGeo(V(x, GROUND + .05, z), V(x, GROUND + .6, z * .82), .045, 6)); t.push(rodGeo(V(x, GROUND + .6, z * .82), V(x, -1.35, z * .5), .045, 6)); }); t.push(at(new THREE.BoxGeometry(.4, .04, .2), .8, GROUND + .4, k * 1.25)); return t; })
        .concat([1.75, -.45].map(x => rodGeo(V(x, -1.36, -.65), V(x, -1.36, .65), .045, 6))), metal);
      // main rotor: hub, stabilizer bar with weights, 2 blades with slight droop (+ blur disc)
      const rotor = new THREE.Group(); rotor.position.set(.95, 2.3, 0); g.add(rotor);
      add(rotor, new THREE.BoxGeometry(.5, .25, .4), metal); add(rotor, new THREE.BoxGeometry(.12, .06, 2.6), metal, 0, .25, 0); merged(rotor, [-1, 1].map(k => at(cyl(.07, .35, 'z', 8), 0, .25, k * 1.4)), dk, false);
      [0, Math.PI].forEach(a => { const bg = new THREE.Group(); bg.rotation.y = a; rotor.add(bg); const b = add(bg, new THREE.BoxGeometry(7.0, .05, .53), dk, 3.8, -.06, 0); b.rotation.z = -.012; add(bg, new THREE.BoxGeometry(.25, .055, .53), std('#d8c44a', .5), 7.2, -.14, 0); });
      const disc = mesh(new THREE.CircleGeometry(7.3, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1b1b1b', transparent: true, opacity: .12, depthWrite: false }), false, false); disc.position.set(.95, 2.25, 0); g.add(disc);
      add(g, cyl(.015, .7), dk, -1.6, 1.0, .3); add(g, new THREE.SphereGeometry(.07, 8, 6), std('#e23b2e', .4, 0, { emissive: '#7a1010' }), -3.0, 1.45, 0);
      root.userData.rotor = rotor; root.userData.tail = tr; root.userData.disc = disc; return root;
    }
    /* ---------------- helicopter V1 (generic, pre-1:1) ---------------- */
    function helicopterV1(o = {}) {
      const g = new THREE.Group(), body = painted(o.body || '#55593c', .7), dk = std('#2a2826', .7), line = std('#2f2f2b', .8);
      // cabin + nose (lathe), tail boom (tapered), engine doghouse, exhaust
      const pr = [[-.2, .02], [.2, .55], [.8, .9], [1.6, 1.0], [2.3, .95], [2.9, .75], [3.25, .4], [3.35, .02]];
      const cab = new THREE.LatheGeometry(pr.map(([x, r]) => new THREE.Vector2(r, x)), 22); cab.rotateZ(-Math.PI / 2); cab.scale(1, .95, .78); grime(cab, -.8, .2, '#3e3a30');
      add(g, cab, new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: o.body || '#55593c', roughness: .7, metalness: .05 }), -.6, .1, 0);
      add(g, new THREE.BoxGeometry(2.4, .2, 1.4), body, 1.0, -.72, 0);
      const boom = new THREE.CylinderGeometry(.16, .42, 4.6, 14); boom.rotateZ(Math.PI / 2); add(g, boom, body, -2.9, .45, 0);
      add(g, prof([[-1.2, .9], [.9, .9], [.6, 1.35], [-.9, 1.4]], .9, .06), body, .2, 0, 0);
      add(g, cyl(.16, .5, 'x', 12), dk, -1.1, 1.15, 0); add(g, cyl(.2, .1, 'x', 12), std('#1a1918', .9), -1.38, 1.15, 0);
      // glazing: windscreen, chin windows, cabin side windows, open side door frame
      const can = new THREE.SphereGeometry(.9, 18, 10, -Math.PI / 2, Math.PI, 0, Math.PI / 2); can.rotateZ(-Math.PI / 2); can.scale(.7, .75, .74); add(g, can, glass, 2.25, .45, 0);
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(.5, .32, .02), glass, 2.55, -.35, k * .55, 0, k * .4, 0);
        add(g, new THREE.BoxGeometry(.55, .4, .02), glass, 1.55, .55, k * .76); add(g, new THREE.BoxGeometry(1.0, 1.05, .02), dk, .5, .05, k * .77);
        merged(g, [rodGeo(V(1.0, -.5, k * .78), V(1.0, .6, k * .78), .03), rodGeo(V(0, -.5, k * .78), V(0, .6, k * .78), .03), rodGeo(V(0, .6, k * .78), V(1.0, .6, k * .78), .03)], body, false); });
      // skids with cross tubes
      merged(g, [-1, 1].flatMap(k => [at(cyl(.05, 3.2, 'x', 8), .6, -1.25, k * .85), rodGeo(V(1.5, -1.25, k * .85), V(1.4, -.75, k * .55), .04), rodGeo(V(-.3, -1.25, k * .85), V(-.2, -.75, k * .55), .04)])
        .concat([1, -1].map(k => { const c = new THREE.TorusGeometry(.12, .05, 6, 10, Math.PI / 2); c.rotateY(Math.PI / 2); return at(c, 2.2, -1.13, k * .85); })), steelD);
      // mast + rotor head + 2 blades (+ disc), tail fin, stabilizer, tail rotor
      add(g, cyl(.08, .5), steelD, .6, 1.6, 0); add(g, cyl(.22, .14, 'y', 12), steelD, .6, 1.86, 0);
      const rotor = new THREE.Group(); rotor.position.set(.6, 1.9, 0); g.add(rotor);
      [0, Math.PI].forEach(a => { const b = add(rotor, new THREE.BoxGeometry(6.6, .04, .36), dk, 3.3, 0, 0); b.parent.remove(b); const bg = new THREE.Group(); bg.rotation.y = a; rotor.add(bg); bg.add(b); });
      add(rotor, new THREE.BoxGeometry(1.0, .12, .12), steel, 0, .12, 0, 0, .5, 0);
      const disc = mesh(new THREE.CircleGeometry(6.6, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1b1b1b', transparent: true, opacity: .12, depthWrite: false }), false, false); disc.position.y = 1.92; disc.position.x = .6; disc.layers.set(L_FX); g.add(disc);
      const finS = new THREE.Shape(); finS.moveTo(0, 0); finS.lineTo(.7, 0); finS.lineTo(.25, 1.2); finS.lineTo(-.1, 1.2); finS.closePath(); const fg = new THREE.ExtrudeGeometry(finS, { depth: .06, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 1 }); fg.translate(0, 0, -.03); add(g, fg, body, -5.6, .45, 0);
      add(g, new THREE.BoxGeometry(.5, .04, 1.4), body, -3.8, .5, 0);
      const tr = new THREE.Group(); tr.position.set(-5.3, 1.4, .14); g.add(tr); [0, Math.PI].forEach(a => add(tr, new THREE.BoxGeometry(.06, 1.2, .14), dk, 0, 0, 0, 0, 0, a).geometry.translate(0, .6, 0));
      // antennas, nav light, door gun mount (no markings)
      add(g, cyl(.012, .5), dk, -1.5, 1.2, .2); add(g, new THREE.SphereGeometry(.05, 8, 6), std('#e23b2e', .4, 0, { emissive: '#7a1010' }), -2.6, .9, 0);
      g.userData.rotor = rotor; g.userData.tail = tr; g.userData.disc = disc; return g;
    }

    /* ---------------- river patrol boat (Swift-type, generic) — x = bow ---------------- */
    function patrolBoatV1(o = {}) {
      const g = new THREE.Group(), hullM = new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: o.hull || '#8a9196', roughness: .7, metalness: .05 }), dk = std('#2b2e31', .6), deck = painted('#6e7377');
      const sh = new THREE.Shape(); sh.moveTo(-7.2, .0); sh.lineTo(5.6, .0); sh.quadraticCurveTo(7.4, .6, 7.6, 1.7); sh.lineTo(-7.2, 1.6); sh.closePath();
      [-1, 1].forEach(k => { const w = new THREE.ExtrudeGeometry(sh, { depth: .12, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 1 }); w.translate(0, 0, -.06); grime(w, .15, .6, '#262626');
        const m = add(g, w, hullM, 0, 0, k * 1.45); m.rotation.x = k * .12; });
      add(g, grime(prof([[-7.2, -.1], [5.8, -.1], [7.5, 1.0], [-7.2, .3]], 2.7, .05), -.1, .5, '#262626'), hullM);
      add(g, new THREE.BoxGeometry(14.2, .08, 2.9), deck, -.2, 1.45, 0);
      // pilothouse with windows, mast w/ radar, guns tub (no markings), rails, life ring, fenders
      add(g, grime(prof([[-2.2, 1.45], [1.4, 1.45], [1.9, 2.4], [1.6, 3.1], [-2.2, 3.1]], 2.3, .06), 1.4, 2.2, '#55534c'), hullM);
      merged(g, [-.75, -.25, .25, .75].map(z => at(new THREE.BoxGeometry(.04, .45, .38), 1.78, 2.72, z)), glass, false);
      merged(g, [-1, 1].flatMap(k => [-1.6, -.8, 0, .8].map(x => at(new THREE.BoxGeometry(.5, .4, .04), x, 2.65, k * 1.16))), glass, false);
      add(g, cyl(.06, 1.8), dk, -.8, 4.0, 0); add(g, new THREE.BoxGeometry(.9, .1, .2), dk, -.8, 4.8, 0, 0, .3, 0); add(g, cyl(.035, 1.0, 'z'), dk, -.8, 4.3, 0);
      add(g, cyl(.45, .6, 'y', 16, .5), dk, -.4, 3.4, 0); add(g, cyl(.05, 1.0, 'x', 8), steelD, .2, 3.55, .12);
      const rl = []; [-1, 1].forEach(k => { rl.push(rodGeo(V(-7, 1.95, k * 1.35), V(5.5, 1.95, k * 1.35), .02)); for (let x = -7; x <= 5.5; x += 1.25) rl.push(rodGeo(V(x, 1.47, k * 1.35), V(x, 1.95, k * 1.35), .015)); });
      merged(g, rl, dk, false);
      [-1, 1].forEach(k => { [-5, -2, 1, 4].forEach(x => add(g, cyl(.11, .5, 'x', 10), rubber, x, .95, k * 1.6)); });
      const ring = new THREE.Group(); ring.position.set(-2.2, 2.3, 1.2); g.add(ring); for (let i = 0; i < 4; i++) add(ring, new THREE.TorusGeometry(.22, .05, 6, 8, Math.PI / 2), std(i % 2 ? '#f4f1ea' : '#d9412e', .6), 0, 0, 0, 0, 0, i * Math.PI / 2);
      g.userData.mastTop = V(-.8, 4.9, 0); return g;
    }

    /* ---- PCF "Swift Boat" Mk I (US Navy, Vietnam), rebuilt from published dimensions.
       Real: LOA 15.24 m (50 ft), beam 3.99 m (13 ft 1 in), all-aluminium hull with flared raked bow and hard chines,
       pilothouse forward of midships with sloped windscreen and twin .50 gun tub on its roof, low cabin aft of it, mast with radar,
       open after-deck with over-under .50 cal / 81 mm mortar on a pedestal. Haze grey. Model in metres, x = bow. API: userData.mastTop */
    function patrolBoat(o = {}) {
      const g = new THREE.Group(), hullM = new THREE.MeshStandardMaterial({ map: oliveTex, color: o.hull || '#8a9196', roughness: .62, metalness: .12, side: THREE.DoubleSide }), sup = painted(o.sup || '#9aa1a5', .6), dk = std('#2b2e31', .6), deck = painted('#6e7377');
      // hull loft: [y,z] rings (deck centre → deck edge → chine → keel → mirror). deck sheer rises to the bow; bow flares above the chine.
      const ST = [[-7.62, 1.42, 1.95, .32, 1.92, .02], [-5, 1.42, 1.99, .3, 1.94, -.02], [-1, 1.46, 2.0, .26, 1.86, -.08], [2, 1.52, 1.96, .26, 1.66, -.1], [4.2, 1.6, 1.78, .38, 1.24, -.02],
        [5.8, 1.7, 1.42, .6, .78, .2], [6.9, 1.8, .86, .95, .34, .6], [7.62, 1.88, .06, 1.6, .02, 1.5]];
      const ring = ([x, dy, dz, cy, cz, ky]) => ({ x, r: [[dy, 0], [dy, dz], [cy, cz], [ky, 0], [cy, -cz], [dy, -dz]] });
      add(g, loftGeo(ST.map(ring)), hullM);
      { const [x, dy, dz, cy, cz, ky] = ST[0]; const sh = new THREE.Shape([[0, dy], [dz, dy], [cz, cy], [0, ky], [-cz, cy], [-dz, dy]].map(([z, y]) => new THREE.Vector2(z, y))); const tr = new THREE.ShapeGeometry(sh); tr.rotateY(-Math.PI / 2); add(g, tr, hullM, x, 0, 0); }
      // spray rail along the chine + boot-top
      [-1, 1].forEach(k => merged(g, ST.slice(0, -1).map((s, i) => rodGeo(V(s[0], s[3] + .02, k * (s[4] + .03)), V(ST[i + 1][0], ST[i + 1][3] + .02, k * (ST[i + 1][4] + .03)), .045, 4)), dk, false));
      // deck
      const dsh = new THREE.Shape(); dsh.moveTo(-7.6, -1.93); ST.forEach(s => dsh.lineTo(s[0], -s[2] + .03)); for (let i = ST.length - 1; i >= 0; i--) dsh.lineTo(ST[i][0], ST[i][2] - .03);
      const dg = new THREE.ShapeGeometry(dsh); dg.rotateX(Math.PI / 2); dg.scale(1, -1, 1); add(g, dg, deck, 0, 1.47, 0).rotation.x = 0;
      // pilothouse (sloped windscreen) + low after cabin
      add(g, prof([[-1.5, 1.45], [1.6, 1.45], [2.05, 2.25], [1.7, 3.15], [-1.5, 3.15]], 2.7, .05), sup);
      add(g, prof([[-4.4, 1.45], [-1.5, 1.45], [-1.5, 2.45], [-4.2, 2.45]], 2.5, .04), sup);
      merged(g, [-.9, -.3, .3, .9].map(z => at(new THREE.BoxGeometry(.05, .5, .5).rotateZ(.55), 1.9, 2.75, z)), glass, false);
      merged(g, [-1, 1].flatMap(k => [-1.0, -.1, .8].map(x => at(new THREE.BoxGeometry(.7, .45, .04), x, 2.7, k * 1.37))), glass, false);
      merged(g, [-1, 1].flatMap(k => [-3.8, -2.6].map(x => at(new THREE.BoxGeometry(.5, .32, .04), x, 2.1, k * 1.27))), glass, false);
      // roof gun tub with twin .50s
      add(g, cyl(.62, .55, 'y', 18, .62), sup, .5, 3.45, 0); add(g, cyl(.5, .56, 'y', 18), dk, .5, 3.47, 0);
      merged(g, [-.12, .12].map(z => at(cyl(.035, 1.5, 'x', 6), 1.15, 3.85, z)), steelD, false); add(g, new THREE.BoxGeometry(.5, .25, .4), steelD, .5, 3.82, 0);
      // mast + radar
      add(g, cyl(.07, 2.6), dk, -1.25, 4.35, 0); add(g, new THREE.BoxGeometry(.06, .06, 1.2), dk, -1.25, 5.0, 0);
      add(g, new THREE.SphereGeometry(.32, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .6, 1), std('#e8e8e2', .5), -1.25, 5.62, 0); add(g, cyl(.32, .12), std('#e8e8e2', .5), -1.25, 5.58, 0);
      // after-deck over-under .50 / 81 mm mortar on pedestal
      add(g, cyl(.16, .9), steelD, -6.0, 1.9, 0); add(g, cyl(.07, 1.3, 'x', 8), steelD, -5.5, 2.45, 0).rotation.z = -.35; add(g, cyl(.035, 1.2, 'x', 6), steelD, -5.5, 2.25, 0).rotation.z = -.15;
      // rails, fenders, life ring, bow cleat
      const rl = []; [-1, 1].forEach(k => { rl.push(rodGeo(V(-7.4, 2.15, k * 1.88), V(-4.5, 2.15, k * 1.9), .025)); for (let x = -7.4; x <= -4.5; x += .97) rl.push(rodGeo(V(x, 1.47, k * 1.88), V(x, 2.15, k * 1.88), .02));
        rl.push(rodGeo(V(2.2, 2.05, k * 1.7), V(6.6, 2.35, k * .8), .025)); [2.2, 3.7, 5.2].forEach((x, i) => rl.push(rodGeo(V(x, 1.5 + i * .1, k * (1.7 - i * .3)), V(x, 2.05 + i * .1, k * (1.7 - i * .3)), .02))); });
      merged(g, rl, dk, false);
      [-1, 1].forEach(k => [-5.5, -3, -.5, 2].forEach(x => add(g, cyl(.12, .55, 'x', 10), rubber, x, 1.05, k * 2.0)));
      const lr = new THREE.Group(); lr.position.set(-3, 2.0, 1.27); g.add(lr); for (let i = 0; i < 4; i++) add(lr, new THREE.TorusGeometry(.22, .05, 6, 8, Math.PI / 2), std(i % 2 ? '#f4f1ea' : '#d9412e', .6), 0, 0, 0, 0, 0, i * Math.PI / 2);
      add(g, new THREE.BoxGeometry(.3, .08, .12), dk, 6.6, 1.82, 0);
      g.userData.mastTop = V(-1.25, 5.9, 0); return g;
    }

    /* ---------------- loudspeaker cluster (psyops) — horns face +x ---------------- */
    function loudspeaker(n = 4, o = {}) {
      const g = new THREE.Group(), m = painted(o.color || '#5e6040', .6), dk = std('#141414', .9), mouths = [];
      const cols = n > 2 ? 2 : 1, rows = Math.ceil(n / cols);
      const fr = []; for (let r = 0; r <= rows; r++) fr.push(at(new THREE.BoxGeometry(.06, .06, cols * .7 + .1), -.12, (r - rows / 2) * .62, 0));
      for (let c = 0; c <= cols; c++) fr.push(at(new THREE.BoxGeometry(.06, rows * .62 + .06, .06), -.12, 0, (c - cols / 2) * .7)); merged(g, fr, steelD);
      add(g, cyl(.05, .5, 'x', 8), steelD, -.4, 0, 0); add(g, new THREE.BoxGeometry(.2, .25, .2), steelD, -.62, 0, 0);
      for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols; const hg = new THREE.Group(); hg.position.set(0, (r - (rows - 1) / 2) * .62, (c - (cols - 1) / 2) * .7); g.add(hg);
        const horn = new THREE.CylinderGeometry(.3, .08, .8, 4, 1, true); horn.rotateY(Math.PI / 4); horn.rotateZ(-Math.PI / 2); const hm = m.clone(); hm.side = THREE.DoubleSide; add(hg, horn, hm, .4, 0, 0);
        add(hg, cyl(.12, .25, 'x', 12), steelD, -.02, 0, 0); const d = mesh(new THREE.PlaneGeometry(.4, .4).rotateY(Math.PI / 2), dk, false, false); d.position.x = .79; hg.add(d); mouths.push(hg); }
      g.userData.mouths = mouths; return g;
    }

    /* ---------------- reel-to-reel tape recorder ---------------- */
    function reelRecorder() {
      const g = new THREE.Group(), body = std('#5b5348', .6), panel = std('#2a2826', .5), alu = std('#c9ccd0', .35, .1), reels = [];
      add(g, new THREE.BoxGeometry(1.1, .3, .9), body, 0, .15, 0); add(g, new THREE.BoxGeometry(1.05, .02, .85), panel, 0, .31, 0);
      [-.28, .28].forEach(x => { const r = new THREE.Group(); r.position.set(x, .36, -.05); g.add(r); add(r, cyl(.24, .015, 'y', 32), alu); add(r, cyl(.17, .05, 'y', 28), std('#4a3a2a', .6));
        merged(r, [0, 1, 2].map(i => { const b = new THREE.BoxGeometry(.04, .02, .4); b.rotateY(i * Math.PI / 3); return at(b, 0, .015, 0); }), panel, false); add(r, cyl(.04, .05), steel); reels.push(r); });
      add(g, new THREE.BoxGeometry(.3, .08, .1), steel, 0, .36, .28); add(g, new THREE.BoxGeometry(.56, .005, .02), std('#3a2a22'), 0, .4, .22);
      merged(g, [-.3, -.15, 0, .15, .3].map(x => at(cyl(.035, .04, 'y', 12), x, .34, .38)), std('#e8e2d0', .4), false);
      merged(g, [-.42, .42].map(x => at(cyl(.06, .02, 'y', 14), x, .32, .38)), std('#c0302f', .5), false);
      g.userData.reels = reels; return g;
    }

    /* ---------------- vegetation: palm, broadleaf jungle tree, fern clump ---------------- */
    function palm(h = 7, o = {}) {
      const g = new THREE.Group(), bark = std(o.bark || '#6b5536', .95), leaf = std(o.leaf || '#3f6b2a', .85, 0, { side: THREE.DoubleSide });
      const pts = []; for (let i = 0; i <= 8; i++) { const f = i / 8; pts.push(V(Math.sin(f * 1.3) * h * .12, f * h, 0)); }
      const curve = new THREE.CatmullRomCurve3(pts); add(g, new THREE.TubeGeometry(curve, 24, .18, 8), bark);
      merged(g, [...Array(14)].map((_, i) => { const p = curve.getPointAt(i / 14); const t = new THREE.TorusGeometry(.2, .035, 5, 10); t.rotateX(Math.PI / 2); return at(t, p.x, p.y, p.z); }), std('#4d3d27', .95), false);
      const top = curve.getPointAt(1);
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const fr = new THREE.PlaneGeometry(3.2, .9, 8, 1); const p = fr.attributes.position;
        for (let j = 0; j < p.count; j++) { const x = p.getX(j) + 1.6, y = p.getY(j); p.setXYZ(j, x, -x * x * .09 + Math.abs(y) * .2, y * (1 - x / 3.6)); }
        fr.computeVertexNormals(); const m = add(g, fr, leaf, top.x, top.y, top.z, 0, a, -.15 + (i % 3) * .1); }
      merged(g, [0, 1, 2, 3].map(i => at(new THREE.SphereGeometry(.13, 8, 6), top.x + Math.cos(i * 1.6) * .25, top.y - .25, top.z + Math.sin(i * 1.6) * .25)), std('#5a4a2a', .8), false);
      g.userData.wind = h; return g;
    }
    function jungleTree(h = 9, o = {}) {
      const g = new THREE.Group(), bark = std(o.bark || '#5a4a38', .95), leaf = std(o.leaf || '#2f5a2a', .9, 0, { flatShading: true });
      add(g, cyl(.35, h * .7, 'y', 10, .22).translate(0, h * .35, 0), bark);
      merged(g, [0, 1, 2, 3].map(i => { const a = i / 4 * Math.PI * 2 + .4; const b = new THREE.BoxGeometry(.12, .9, .8); b.rotateY(a); return at(b, Math.cos(a) * .45, .4, Math.sin(a) * .45); }), bark);
      const br = []; [[.3, .65, 1.2], [-1, .72, -.6], [.2, .8, -1.1]].forEach(([x, f, z]) => br.push(rodGeo(V(0, h * f * .9, 0), V(x * 1.6, h * f + .6, z * 1.4), .12, 6)));
      merged(g, br, bark);
      const blobs = [[0, h, 0, 2.6], [1.8, h * .82, 1.2, 1.9], [-1.7, h * .86, -.8, 2.0], [.6, h * .9, -1.8, 1.7], [-.6, h * 1.08, .9, 1.6]];
      const lb = merged(g, blobs.map(([x, y, z, r]) => { const s = new THREE.IcosahedronGeometry(r, 1); s.scale(1, .62, 1); return at(s, x, y, z); }), leaf); shadeY(lb, h * .72, h * 1.2, .48, 1.15, 0, 0, 2.6);
      const sub = []; const rr = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(Math.round(h * 13)); blobs.forEach(([x, y, z, r]) => { for (let i = 0; i < 4; i++) { const a = rr() * 6.28, e = rr() * 1.2; const s = new THREE.IcosahedronGeometry(r * (.32 + rr() * .18), 0); s.scale(1, .7, 1); sub.push(at(s, x + Math.cos(a) * r * .9, y + (e - .4) * r * .45, z + Math.sin(a) * r * .9)); } });
      const sb = merged(g, sub, std(o.leaf2 || o.leaf || '#3a6a30', .9, 0, { flatShading: true })); shadeY(sb, h * .7, h * 1.2, .55, 1.2);
      // hanging vines
      merged(g, [-1.4, .4, 1.6].map((x, i) => rodGeo(V(x, h * .85, (i - 1) * .9), V(x * 1.05, h * .4, (i - 1) * .95), .025, 4)), std('#3b5a2a', .9), false);
      g.userData.wind = h * 1.1; return g;
    }
    function fern(o = {}) {
      const g = new THREE.Group(), leaf = std(o.leaf || '#3d6b30', .9, 0, { side: THREE.DoubleSide });
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const fr = new THREE.PlaneGeometry(1.3, .35, 6, 1); const p = fr.attributes.position;
        for (let j = 0; j < p.count; j++) { const x = p.getX(j) + .65, y = p.getY(j); p.setXYZ(j, x, .5 * x - x * x * .45, y * (1 - x / 1.5)); }
        fr.computeVertexNormals(); add(g, fr, leaf, 0, .05, 0, 0, a, 0); }
      g.userData.wind = 1.0; return g;
    }


    /* ---------------- stilt house with thatched roof (Southeast Asia / Nusantara village) ---------------- */
    function stiltHouse(o = {}) {
      const g = new THREE.Group(), wood = std(o.wood || '#7a5a3a', .9), bamboo = new THREE.MeshStandardMaterial({ map: stripeTex('#b89a62', '#9c7f4c', 16), roughness: .9 }), thatch = std(o.roof || '#8a7448', .95, 0, { flatShading: true });
      merged(g, [[-1, -1], [-1, 1], [1, -1], [1, 1], [0, -1], [0, 1]].map(([x, z]) => at(cyl(.09, 1.4, 'y', 7), x * 1.6, .7, z * 1.2)), wood);
      add(g, new THREE.BoxGeometry(3.6, .12, 2.8), wood, 0, 1.4, 0);
      add(g, new THREE.BoxGeometry(3.2, 1.6, 2.4), bamboo, 0, 2.26, 0);
      merged(g, [-1.6, 1.6].flatMap(x => [-1.2, 1.2].map(z => at(new THREE.BoxGeometry(.1, 1.7, .1), x, 2.25, z))), wood);
      add(g, new THREE.BoxGeometry(.7, 1.2, .04), std('#3a2a1e', .9), .6, 2.05, 1.22); add(g, new THREE.BoxGeometry(.6, .5, .04), std('#1e1612', .9), -.8, 2.4, 1.22);
      const rs = new THREE.Shape(); rs.moveTo(-2.3, 0); rs.lineTo(2.3, 0); rs.lineTo(0, 1.7); rs.closePath();
      const rg = new THREE.ExtrudeGeometry(rs, { depth: 3.4, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 1 }); rg.translate(0, 0, -1.7); rg.rotateY(Math.PI / 2); add(g, rg, thatch, 0, 3.05, 0);
      merged(g, [...Array(5)].flatMap((_, i) => [-1, 1].map(k => { const b = new THREE.BoxGeometry(3.5, .05, .06); b.rotateX(k * .6); return at(b, 0, 3.2 + i * .3, k * (2.1 - i * .41)); })), std('#6e5c38', .95), false);
      // ladder
      const ld = []; [-.25, .25].forEach(z => ld.push(rodGeo(V(.6, 0, 1.9 + z * 0), V(.6, 1.4, 1.42), .04, 5).translate(0, 0, z)));
      for (let i = 1; i < 5; i++) ld.push(at(cyl(.025, .55, 'z', 5), .6, i * .28, 1.9 - i * .095)); merged(g, ld, wood);
      return g;
    }
    /* ---------------- military field tent ---------------- */
    function tent(o = {}) {
      const g = new THREE.Group(), canvas = painted(o.color || '#7a7650', .9), dk = steelD;
      const sh = new THREE.Shape(); sh.moveTo(-2.4, 0); sh.lineTo(-2.4, 1.2); sh.lineTo(0, 2.8); sh.lineTo(2.4, 1.2); sh.lineTo(2.4, 0); sh.lineTo(2.3, 0); sh.lineTo(2.3, 1.15); sh.lineTo(0, 2.7); sh.lineTo(-2.3, 1.15); sh.lineTo(-2.3, 0); sh.closePath();
      const tg = new THREE.ExtrudeGeometry(sh, { depth: 5, bevelEnabled: false }); tg.translate(0, 0, -2.5); add(g, tg, canvas);
      add(g, new THREE.BoxGeometry(4.8, 2.9, .05).translate(0, 0, 0), canvas, 0, 1.35, -2.5).scale.set(1, 1, 1);
      merged(g, [-2.5, 0, 2.5].map(z => at(cyl(.05, 2.8), 0, 1.4, z)).concat([at(cyl(.04, 5.1, 'z'), 0, 2.75, 0)]), dk);
      const ropes = []; [-1, 1].forEach(k => [-2.2, 0, 2.2].forEach(z => { ropes.push(rodGeo(V(k * 2.4, 1.2, z), V(k * 3.6, 0, z), .012, 4)); }));
      merged(g, ropes, std('#c9bc96', .9), false);
      merged(g, [-1, 1].flatMap(k => [-2.2, 0, 2.2].map(z => at(new THREE.BoxGeometry(.05, .3, .05), k * 3.6, .1, z))), std('#6b4a2e', .9), false);
      return g;
    }


    /* ---------------- deep-sea drill/recovery ship (Glomar-type, generic) — x = bow, length ~36 ---------------- */
    function drillShipV1(o = {}) {
      const g = new THREE.Group(), hullM = new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: o.hull || '#e8e4dc', roughness: .7, metalness: .05 }),
        red = std('#9a3a2e', .7), deck = painted('#7d8288'), dk = std('#2b2e31', .6), wh = std('#f2efe8', .6), ylw = std('#d9b23a', .6);
      const sh = new THREE.Shape(); sh.moveTo(-18, 0); sh.lineTo(15.5, 0); sh.quadraticCurveTo(19.5, 1.5, 19.6, 4.4); sh.lineTo(-18, 4.2); sh.closePath();
      const hg = new THREE.ExtrudeGeometry(sh, { depth: 6.4, bevelEnabled: true, bevelThickness: .15, bevelSize: .15, bevelSegments: 2 }); hg.translate(0, -2.2, -3.2); grime(hg, -2.2, -.6, '#7a2a22');
      add(g, hg, hullM);
      add(g, new THREE.BoxGeometry(37.5, .12, 6.4), deck, 0, 2.1, 0);
      // moon-pool well (dark slot) + gates
      add(g, new THREE.BoxGeometry(10, .05, 3.2), std('#101418', .9), 0, 2.17, 0);
      // derrick: lattice tower (4 legs + bracing) on a gimbal deck
      add(g, new THREE.BoxGeometry(7, .8, 7), wh, 0, 2.6, 0);
      const D = []; const legs = [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6]];
      legs.forEach(([x, z]) => D.push(rodGeo(V(x, 3, z), V(x * .25, 20, z * .25), .13, 6)));
      for (let i = 0; i < 8; i++) { const y0 = 3 + i * 2.1, y1 = y0 + 2.1, f0 = 1 - (y0 - 3) / 17 * .75, f1 = 1 - (y1 - 3) / 17 * .75;
        for (let k = 0; k < 4; k++) { const [ax, az] = legs[k], [bx, bz] = legs[(k + 1) % 4]; D.push(rodGeo(V(ax * f0, y0, az * f0), V(bx * f1, y1, bz * f1), .06, 4)); D.push(rodGeo(V(ax * f1, y1, az * f1), V(bx * f1, y1, bz * f1), .06, 4)); } }
      merged(g, D, ylw);
      add(g, new THREE.BoxGeometry(2.2, 1.0, 2.2), ylw, 0, 20.4, 0); add(g, cyl(.6, .3, 'z', 16), dk, 0, 21.2, 0);
      // pipe racks with stacked pipes, gantry crane
      [-1, 1].forEach(k => { const pr = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) pr.push(at(cyl(.22, 9, 'x', 10), -10, 2.5 + r * .42, k * (1.3 + c * .4) * .55)); merged(g, pr, std('#8a8f96', .45, .1));
        merged(g, [-14, -10, -6].map(x => at(new THREE.BoxGeometry(.2, 1.6, 2.4), x, 2.9, k * 1.5)), dk); });
      merged(g, [rodGeo(V(-15, 2.2, -3), V(-15, 7, -3), .18), rodGeo(V(-15, 2.2, 3), V(-15, 7, 3), .18), rodGeo(V(-15, 7, -3.2), V(-15, 7, 3.2), .2), rodGeo(V(-5, 2.2, -3), V(-5, 7, -3), .18), rodGeo(V(-5, 2.2, 3), V(-5, 7, 3), .18), rodGeo(V(-5, 7, -3.2), V(-5, 7, 3.2), .2)], ylw);
      // docking legs (two big columns fore & aft of the well)
      [-7.5, 7.5].forEach(x => { add(g, cyl(.8, 7, 'y', 16), red, x, 4.5, 0); add(g, new THREE.BoxGeometry(2.2, 1.2, 2.2), wh, x, 8.3, 0); });
      // bow superstructure: 4 decks with windows, bridge wings, mast, radar, funnel
      [0, 1, 2, 3].forEach(i => { const w = 6 - i * .6; add(g, new THREE.BoxGeometry(4.6 - i * .4, 1.3, w), wh, 15 - i * .2, 2.8 + i * 1.3, 0);
        merged(g, [-1, 1].flatMap(k => [...Array(6)].map((_, j) => at(new THREE.BoxGeometry(.4, .4, .04), 13.4 + j * .55 - i * .2, 2.9 + i * 1.3, k * (w / 2 + .01)))), glass, false);
        merged(g, [...Array(Math.round(w / .7))].map((_, j) => at(new THREE.BoxGeometry(.04, .4, .45), 17.32 - i * .4, 2.9 + i * 1.3, -w / 2 + .4 + j * .7)), glass, false); });
      add(g, new THREE.BoxGeometry(2.2, .2, 7.6), wh, 15.2, 7.6, 0);
      add(g, cyl(.12, 5), dk, 14.4, 10.2, 0); add(g, new THREE.BoxGeometry(1.8, .15, .3), dk, 14.4, 11.6, 0, 0, .4, 0); add(g, cyl(.04, 1.4, 'z'), dk, 14.4, 11.0, 0);
      add(g, cyl(.9, 3.2, 'y', 16, 1.1), red, 10.6, 5.4, 0); add(g, cyl(.95, .4, 'y', 16), dk, 10.6, 7.1, 0);
      // helipad at the stern, lifeboats, rails, cranes
      add(g, cyl(3, .15, 'y', 24), std('#3c5a3c', .8), -16, 2.3, 0); add(g, new THREE.TorusGeometry(1.8, .08, 4, 28).rotateX(Math.PI / 2), wh, -16, 2.4, 0);
      [-1, 1].forEach(k => { const lb = add(g, new THREE.CapsuleGeometry(.6, 2.2, 6, 10).rotateZ(Math.PI / 2), std('#e86a2a', .6), 12, 4.0, k * 3.5); });
      const rl = []; [-1, 1].forEach(k => { rl.push(rodGeo(V(-17.6, 2.9, k * 3.15), V(17, 2.9, k * 3.15), .04)); for (let x = -17.5; x < 17; x += 1.5) rl.push(rodGeo(V(x, 2.15, k * 3.15), V(x, 2.9, k * 3.15), .03)); }); merged(g, rl, dk, false);
      [[5.5, 2.6], [-11, -2.6]].forEach(([x, z]) => { add(g, cyl(.4, 3), ylw, x, 3.6, z); g.add(mesh(rodGeo(V(x, 5, z), V(x + 5, 9, z * .4), .2, 6), ylw)); });
      g.userData.wellY = 2.1; return g;
    }
    /* ---------------- small surveillance ship / trawler (generic, no markings) — x = bow ---------------- */
    function trawlerV1(o = {}) {
      const g = new THREE.Group(), hullM = new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: o.hull || '#5b6470', roughness: .7 }), wh = std('#d9d6cf', .6), dk = std('#2b2e31', .6);
      const sh = new THREE.Shape(); sh.moveTo(-8, 0); sh.lineTo(6.5, 0); sh.quadraticCurveTo(9, 1.2, 9.4, 3.4); sh.lineTo(-8, 3.0); sh.closePath();
      const hg = new THREE.ExtrudeGeometry(sh, { depth: 3.6, bevelEnabled: true, bevelThickness: .12, bevelSize: .12, bevelSegments: 2 }); hg.translate(0, -1.6, -1.8); grime(hg, -1.6, -.3, '#3a1e1a'); add(g, hg, hullM);
      add(g, new THREE.BoxGeometry(17, .1, 3.6), painted('#6e7377'), .4, 1.42, 0);
      add(g, new THREE.BoxGeometry(4, 2.0, 3.0), wh, 1.5, 2.4, 0); add(g, new THREE.BoxGeometry(2.6, 1.2, 2.6), wh, 1.8, 4.0, 0);
      merged(g, [-1, 1].flatMap(k => [0, 1, 2].map(j => at(new THREE.BoxGeometry(.5, .45, .04), .9 + j * .8, 4.1, k * 1.31)))
        .concat([...Array(4)].map((_, j) => at(new THREE.BoxGeometry(.04, .45, .5), 3.12, 4.1, -.9 + j * .6))), glass, false);
      add(g, cyl(.1, 6), dk, 0, 6.5, 0); add(g, cyl(.05, 2.4, 'z'), dk, 0, 8.4, 0); add(g, cyl(.06, 4), dk, -5, 3.5, 0);
      [V(0, 9.4, 0), V(-5, 5.5, 0)].forEach(a => [V(7.5, 1.6, 0), V(-7.6, 1.6, 0)].forEach(b => g.add(mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 2, .012, 4), dk, false, false))));
      add(g, new THREE.SphereGeometry(.35, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), wh, 1.8, 4.6, 0); add(g, new THREE.BoxGeometry(1.2, .1, .25), dk, 0, 9.2, 0, 0, .3, 0);
      const sl = new THREE.Group(); sl.position.set(3.2, 4.8, 1.0); g.add(sl); add(sl, cyl(.2, .4, 'x', 12), dk); add(sl, cyl(.17, .02, 'x', 12), std('#fff6d6', .3, 0, { emissive: '#8a7a40' }), .21, 0, 0);
      const rl = []; [-1, 1].forEach(k => { rl.push(rodGeo(V(-7.8, 2.0, k * 1.75), V(7, 2.0, k * 1.75), .03)); for (let x = -7.6; x < 7; x += 1.2) rl.push(rodGeo(V(x, 1.45, k * 1.75), V(x, 2.0, k * 1.75), .02)); }); merged(g, rl, dk, false);
      merged(g, [-6, -3].map(x => at(cyl(.35, 1.2, 'z', 12), x, 2.0, 0)), dk); add(g, new THREE.BoxGeometry(2.5, .1, 2.5), std('#3a3a3a'), -6.2, 1.55, 0);
      g.userData.light = sl; return g;
    }
    /* ---------------- diesel ballistic-missile submarine (generic) — x = bow, length ~20 ---------------- */
    function submarineV1(o = {}) {
      const g = new THREE.Group(), hullM = new THREE.MeshStandardMaterial({ map: oliveTex, vertexColors: true, color: o.hull || '#3c4248', roughness: .7 }), dk = std('#1e2124', .7), red = std('#6e2a26', .8), hullP = painted(o.hull || '#3c4248', .7);
      const pr = [[-10, .05], [-9.4, .5], [-8, 1.0], [-5, 1.35], [3, 1.4], [6.5, 1.3], [8.8, .95], [9.9, .4], [10.1, .05]];
      const hb = new THREE.LatheGeometry(pr.map(([x, r]) => new THREE.Vector2(r, x)), 24); hb.rotateZ(-Math.PI / 2); hb.scale(1, 1, .92); grime(hb, -1.4, -.2, '#6e2a26'); add(g, hb, hullM);
      // long sail with three missile tubes (Golf-type)
      const ss = new THREE.Shape(); ss.moveTo(-3.2, 0); ss.lineTo(3.4, 0); ss.quadraticCurveTo(3.6, 2.0, 2.4, 2.5); ss.lineTo(-2.6, 2.6); ss.quadraticCurveTo(-3.4, 1.6, -3.2, 0); ss.closePath();
      const sg = new THREE.ExtrudeGeometry(ss, { depth: 1.2, bevelEnabled: true, bevelThickness: .12, bevelSize: .12, bevelSegments: 3 }); sg.translate(0, 1.15, -.6); add(g, sg, hullP);
      merged(g, [-1.8, -.4, 1.0].map(x => at(cyl(.38, .16, 'y', 18), x, 3.85, 0)), dk); merged(g, [-1.8, -.4, 1.0].map(x => at(new THREE.TorusGeometry(.38, .05, 6, 18).rotateX(Math.PI / 2), x, 3.92, 0)), hullP);
      merged(g, [2.0, 2.4].map(x => at(cyl(.06, 1.4), x, 4.3, 0)), dk); add(g, new THREE.BoxGeometry(.5, .25, .1), dk, 2.2, 5.0, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.6, .08, .9), 2.0, 2.4, k * .95)), hullP);
      // deck casing, limber holes, hydroplanes, rudder, props
      add(g, new THREE.BoxGeometry(15, .25, 1.4), hullP, -.6, 1.3, 0);
      merged(g, [-1, 1].flatMap(k => [...Array(14)].map((_, i) => at(new THREE.BoxGeometry(.4, .12, .02), -6.8 + i * .95, .7, k * 1.31))), dk, false);
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(1.4, .08, 1.6), hullP, 7.2, .1, k * 1.8); add(g, new THREE.BoxGeometry(1.4, .08, 1.4), hullP, -8.6, 0, k * 1.2);
        const pp = new THREE.Group(); pp.position.set(-9.6, -.2, k * .75); g.add(pp); for (let i = 0; i < 4; i++) add(pp, new THREE.BoxGeometry(.06, .7, .2), std('#8a6a3a', .4, .2), 0, 0, 0, i * Math.PI / 2, 0, 0).geometry.translate(0, .35, 0); });
      add(g, new THREE.BoxGeometry(1.2, 1.8, .1), hullP, -9.2, 0, 0);
      g.userData.length = 20; return g;
    }
    /* ---------------- capture vehicle "claw" (generic recovery grab) — opens along x ---------------- */
    function clawV1(o = {}) {
      const g = new THREE.Group(), fr = std(o.color || '#c9a03a', .55, .08), dk = std('#2b2e31', .6), fingers = [];
      // strongback frame: two longitudinal box beams + cross beams + central lift fitting
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(14, .7, .6), 0, 0, k * 2.0)).concat([-5.5, -2, 2, 5.5].map(x => at(new THREE.BoxGeometry(.6, .6, 4.6), x, 0, 0))), fr);
      add(g, new THREE.BoxGeometry(2.4, 1.6, 2.4), fr, 0, .9, 0); add(g, cyl(.5, 1.4), dk, 0, 2.3, 0);
      merged(g, [-1, 1].flatMap(k => [-4, 4].map(x => rodGeo(V(x, .3, k * 2), V(0, 1.6, k * .9), .14, 6))), fr);
      // hydraulic cylinders + 8 grabber arms (davits), each a curved finger with a tip
      for (let i = 0; i < 8; i++) { const x = -6 + (i % 4) * 4, k = i < 4 ? -1 : 1; const f = new THREE.Group(); f.position.set(x, -.2, k * 2.2); g.add(f);
        const arm = new THREE.Group(); f.add(arm); const pts = [V(0, 0, 0), V(0, -1.6, k * .9), V(0, -3.4, k * .6), V(0, -4.6, -k * .6)]; const c = new THREE.CatmullRomCurve3(pts);
        arm.add(mesh(new THREE.TubeGeometry(c, 16, .22, 8), fr)); add(arm, new THREE.ConeGeometry(.3, .7, 8), dk, 0, -4.8, -k * .9).rotation.x = k * 2.2;
        arm.add(mesh(rodGeo(V(0, .3, -k * .4), V(0, -1.4, k * .7), .1, 6), dk)); add(f, cyl(.3, .5, 'x', 12), dk);
        fingers.push({ arm, k }); }
      g.userData.fingers = fingers; g.userData.setGrip = (a) => fingers.forEach(({ arm, k }) => arm.rotation.x = -k * (.6 - a * .9)); g.userData.setGrip(0); return g;
    }


    /* ---------------- Hughes Glomar Explorer 1:1 (then ×0.2): 188.6 m × 35.3 m, draught ±14 m, moon pool 199 × 75 ft amidships,
       derrick >24 storeys on a gimballed platform, docking legs fore & aft of the well, pipe-handling gantry, bow house + aft house
       (FAS/IRP; Wikipedia; Marine Technology). Frame: x = bow, waterline real 0 → local 0.6 → deck local 2.1 (userData.wellY). ---------------- */
    function drillShip(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(.2); g.position.y = .6; root.add(g);
      const hullM = std('#ffffff', .72, .04, { vertexColors: true }), wh = std('#ece9e1', .62), grey = std('#9aa0a6', .6), dk = std('#2b2e31', .6), red = std('#a8402e', .65),
        orange = std('#d9772a', .6), deckM = std('#6f757b', .85), der = std('#d8d4c8', .55, .08), ylw = std('#d9b23a', .6), glassM = std('#1c2a36', .2, .1);
      // hull: loft with raked bow, flat transom, bilge radius, slight flare forward
      const ST = [[-94.3, 17.2, -10.5, 7.8], [-90, 17.6, -13.6, 7.6], [-60, 17.65, -14, 7.5], [50, 17.65, -14, 7.5], [66, 16.6, -14, 7.8], [76, 13.8, -13.6, 8.2], [84, 9.6, -12.4, 8.8], [90, 5.2, -9.5, 9.3], [94.3, .6, -4, 9.6]];
      const sts = []; for (let i = 0; i < ST.length; i++) { const [x, b, bot, top] = ST[i], r = [], bil = Math.min(3.2, b * .5), flare = x > 60 ? (x - 60) / 34 * 1.6 : 0;
        r.push([bot, 0]); for (let j = 0; j <= 6; j++) { const a = j / 6 * Math.PI / 2; r.push([bot + bil - Math.cos(a) * bil, b - bil + Math.sin(a) * bil]); } r.push([top, b + flare]);
        const ring = [...r.map(([y, z]) => [y, z]), ...r.slice().reverse().map(([y, z]) => [y, -z])]; sts.push({ x, r: ring }); }
      const hg = loftGeo(sts, false); { const p = hg.attributes.position, c = new Float32Array(p.count * 3), cl = new THREE.Color();
        for (let i = 0; i < p.count; i++) { const y = p.getY(i); cl.set(y < -.4 ? '#7a2e24' : y < 5.6 ? (o.hull || '#3d4650') : '#e6e2d8'); if (y < 1 && y > -.4) cl.multiplyScalar(.85); c[i * 3] = cl.r; c[i * 3 + 1] = cl.g; c[i * 3 + 2] = cl.b; }
        hg.setAttribute('color', new THREE.BufferAttribute(c, 3)); } add(g, hg, std('#ffffff', .72, .04, { vertexColors: true, side: THREE.DoubleSide }));
      // transom plate + deck (with the moon-pool opening left dark)
      { const tsh = new THREE.Shape(); tsh.moveTo(-17.2, -10.5); tsh.lineTo(17.2, -10.5); tsh.lineTo(17.6, 7.8); tsh.lineTo(-17.6, 7.8); tsh.closePath(); const tg = new THREE.ShapeGeometry(tsh); tg.rotateY(-Math.PI / 2); add(g, tg, std(o.hull || '#3d4650', .72, 0, { side: THREE.DoubleSide }), -94.3, 0, 0); }
      { const dsh = new THREE.Shape(); dsh.moveTo(-94.3, -17.4); dsh.lineTo(60, -17.4); dsh.lineTo(76, -14); dsh.lineTo(90, -5.6); dsh.lineTo(94, 0); dsh.lineTo(90, 5.6); dsh.lineTo(76, 14); dsh.lineTo(60, 17.4); dsh.lineTo(-94.3, 17.4); dsh.closePath();
        const ho = new THREE.Path(); ho.moveTo(-30.3, -11.4); ho.lineTo(30.3, -11.4); ho.lineTo(30.3, 11.4); ho.lineTo(-30.3, 11.4); ho.closePath(); dsh.holes.push(ho);
        const dg = new THREE.ShapeGeometry(dsh); dg.rotateX(Math.PI / 2); add(g, dg, deckM, 0, 7.5, 0); add(g, new THREE.BoxGeometry(60.6, .3, 22.8), std('#0e1216', .95), 0, 1.2, 0); }
      // moon-pool walls + coaming + sliding well gates (rails)
      merged(g, [at(new THREE.BoxGeometry(60.6, 6.6, .4), 0, 4.3, -11.4), at(new THREE.BoxGeometry(60.6, 6.6, .4), 0, 4.3, 11.4), at(new THREE.BoxGeometry(.4, 6.6, 22.8), -30.3, 4.3, 0), at(new THREE.BoxGeometry(.4, 6.6, 22.8), 30.3, 4.3, 0)], std('#3a4048', .8));
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(64, .9, 1.2), 0, 7.95, k * 12.2)).concat([-1, 1].map(k => at(new THREE.BoxGeometry(1.2, .9, 25.6), k * 32, 7.95, 0))), ylw);
      // gimballed derrick platform on 4 columns straddling the well + lattice derrick (≈ 24 storeys) + crown block
      merged(g, [[-12, -12], [12, -12], [12, 12], [-12, 12]].map(([x, z]) => at(new THREE.BoxGeometry(3, 12, 3), x, 13.5, z)), grey); add(g, new THREE.BoxGeometry(30, 3.2, 30), wh, 0, 21, 0); add(g, new THREE.TorusGeometry(10.5, .9, 8, 32).rotateX(Math.PI / 2), grey, 0, 22.8, 0);
      const D = [], L = [[-9, -9], [9, -9], [9, 9], [-9, 9]], y0 = 22.6, y1 = 88, sc = y => 1 - (y - y0) / (y1 - y0) * .72; L.forEach(([x, z]) => D.push(rodGeo(V(x, y0, z), V(x * sc(y1), y1, z * sc(y1)), .55, 6)));
      for (let i = 0; i < 12; i++) { const a = y0 + i * (y1 - y0) / 12, b = a + (y1 - y0) / 12; for (let k = 0; k < 4; k++) { const [ax, az] = L[k], [bx, bz] = L[(k + 1) % 4]; D.push(rodGeo(V(ax * sc(a), a, az * sc(a)), V(bx * sc(b), b, bz * sc(b)), .26, 4), rodGeo(V(bx * sc(a), a, bz * sc(a)), V(ax * sc(b), b, az * sc(b)), .26, 4), rodGeo(V(ax * sc(b), b, az * sc(b)), V(bx * sc(b), b, bz * sc(b)), .3, 4)); } }
      merged(g, D, der); add(g, new THREE.BoxGeometry(8, 4, 8), der, 0, 90, 0); add(g, cyl(2.4, 1.6, 'z', 16), dk, 0, 93, 0); add(g, new THREE.BoxGeometry(6, 3, 6), red, 0, 26.5, 7.5);
      // docking legs (fore & aft of the well) in guide towers
      [-38, 38].forEach(x => { add(g, cyl(3.2, 62, 'y', 20), std('#c4c7ca', .5, .08), x, 25, 0); merged(g, [14, 30, 46].map(y => at(new THREE.CylinderGeometry(3.35, 3.35, 1.6, 20), x, y, 0)), orange); add(g, new THREE.CylinderGeometry(3.4, 3.4, 1.2, 20), dk, x, 56.4, 0);
        const T = []; [[-5, -5], [5, -5], [5, 5], [-5, 5]].forEach(([a, b]) => T.push(at(new THREE.BoxGeometry(1.1, 30, 1.1), x + a, 22.5, b))); for (let y = 10; y <= 36; y += 6.5) T.push(at(new THREE.BoxGeometry(11, .7, .7), x, y, -5), at(new THREE.BoxGeometry(11, .7, .7), x, y, 5), at(new THREE.BoxGeometry(.7, .7, 11), x - 5, y, 0), at(new THREE.BoxGeometry(.7, .7, 11), x + 5, y, 0));
        merged(g, T, grey); });
      // pipe-handling gantry + pipe storage aft of the derrick
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(1.8, 24, 1.8), -46, 19.5, k * 15), at(new THREE.BoxGeometry(1.8, 24, 1.8), -66, 19.5, k * 15)]).concat([at(new THREE.BoxGeometry(24, 2.4, 1.6), -56, 31.5, -15), at(new THREE.BoxGeometry(24, 2.4, 1.6), -56, 31.5, 15), at(new THREE.BoxGeometry(4, 3, 32), -52, 33, 0)]), ylw);
      { const P = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) [-1, 1].forEach(k => P.push(at(cyl(.55, 18, 'x', 10), -62, 8.4 + r * 1.15, k * (2.5 + c * 1.2)))); merged(g, P, std('#8a8f96', .45, .1));
        merged(g, [-70, -62, -54].flatMap(x => [-1, 1].map(k => at(new THREE.BoxGeometry(.8, 5, 12), x, 10, k * 8))), dk); }
      // bow house (5 decks + bridge + wings), mast with radars
      for (let i = 0; i < 5; i++) { const w = 30 - i * 2, len = 16 - i * 1.2, y = 7.5 + i * 3 + 1.5; add(g, new THREE.BoxGeometry(len, 3, w), wh, 74 - i * .4, y, 0);
        merged(g, [-1, 1].flatMap(k => [...Array(Math.round(len / 2.2))].map((_, j) => at(new THREE.BoxGeometry(1.2, 1.1, .08), 74 - len / 2 + 1.4 + j * 2.2 - i * .4, y + .2, k * (w / 2 + .02)))).concat([...Array(Math.round(w / 2.2))].map((_, j) => at(new THREE.BoxGeometry(.08, 1.1, 1.2), 74 + len / 2 - i * .4 + .02, y + .2, -w / 2 + 1.4 + j * 2.2))), glassM, false); }
      add(g, new THREE.BoxGeometry(8, 3, 34), wh, 73, 24.5, 0); merged(g, [...Array(14)].map((_, j) => at(new THREE.BoxGeometry(.1, 1.6, 1.6), 77.05, 24.8, -13 + j * 2)), glassM, false);
      add(g, cyl(.45, 18), grey, 72, 34, 0); add(g, new THREE.BoxGeometry(6, .4, .8), dk, 72, 40, 0, 0, .5, 0); add(g, new THREE.BoxGeometry(5, .4, .7), dk, 72, 36.5, 0, 0, -.7, 0); add(g, cyl(1.2, .6, 'y', 12), wh, 72, 43.3, 0);
      // aft house: 3 decks, twin funnels, helideck over the stern
      for (let i = 0; i < 3; i++) add(g, new THREE.BoxGeometry(20 - i * 2, 3, 32 - i * 3), wh, -82 + i * .5, 9 + i * 3, 0);
      [-1, 1].forEach(k => { add(g, cyl(2.1, 10, 'y', 14, 2.4), red, -78, 21, k * 6); add(g, new THREE.CylinderGeometry(2.2, 2.2, 1, 14), dk, -78, 26.5, k * 6); });
      add(g, new THREE.BoxGeometry(22, .6, 26), std('#3a5a3a', .8), -86, 18.6, 0); add(g, new THREE.TorusGeometry(7, .3, 4, 32).rotateX(Math.PI / 2), wh, -86, 19, 0);
      // deck cranes, lifeboats, rails
      [[52, 13], [-30, -15], [-30, 15]].forEach(([x, z], i) => { add(g, cyl(1.4, 9, 'y', 12), ylw, x, 12, z); g.add(mesh(rodGeo(V(x, 15.5, z), V(x + (i ? -14 : 14) * .9, 30, z * .5), .8, 6), ylw)); });
      [-1, 1].forEach(k => [62, -72].forEach(x => add(g, new THREE.CapsuleGeometry(1.6, 6.5, 6, 10).rotateZ(Math.PI / 2), std('#e86a2a', .6), x, 13, k * 18.4)));
      const rl = []; [-1, 1].forEach(k => { rl.push(rodGeo(V(-94, 8.7, k * 17.5), V(62, 8.7, k * 17.5), .12)); for (let x = -93; x < 62; x += 4) rl.push(rodGeo(V(x, 7.5, k * 17.5), V(x, 8.7, k * 17.5), .08)); }); merged(g, rl, dk, false);
      root.userData.wellY = 2.1; root.userData.real = { len: 188.6, beam: 35.3 }; return root;
    }
    /* ---------------- Golf II (Project 629A) diesel ballistic-missile submarine 1:1 (then ×0.2 → length 19.8):
       98.9 m × 8.2 m, three missile tubes in the after part of the long sail (FAS; russianships.info). x = bow. ---------------- */
    function submarine(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(.2); root.add(g);
      const hullM = std('#ffffff', .62, .05, { vertexColors: true }), hullP = std(o.hull || '#34393f', .6, .05), dk = std('#16181b', .7), bronze = std('#8a6a3a', .4, .15);
      // pressure hull + outer casing: lathe profile (blunt bow with sonar bulge, long parallel body, tapered stern)
      const pr = [[-49.5, .2], [-47, 1.6], [-42, 3.0], [-34, 3.9], [-20, 4.1], [20, 4.1], [32, 3.95], [40, 3.6], [45, 2.9], [48.2, 1.9], [49.4, .4]];
      const hb = new THREE.LatheGeometry(pr.map(([x, r]) => new THREE.Vector2(r, x)), 32); hb.rotateZ(-Math.PI / 2); hb.scale(1, 1.05, 1); { const p = hb.attributes.position, c = new Float32Array(p.count * 3), cl = new THREE.Color();
        for (let i = 0; i < p.count; i++) { const y = p.getY(i); cl.set(o.hull || '#34393f'); if (y < -2.6) cl.lerp(new THREE.Color('#5e2a24'), .55); c[i * 3] = cl.r; c[i * 3 + 1] = cl.g; c[i * 3 + 2] = cl.b; } hb.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
      add(g, hb, hullM);
      // flat-topped deck casing with limber (free-flood) holes along both sides
      add(g, new THREE.BoxGeometry(78, 1.6, 4.2), hullP, -2, 4.3, 0).geometry.translate(0, 0, 0); add(g, new THREE.BoxGeometry(80, .2, 4.6), hullP, -2, 5.15, 0);
      merged(g, [-1, 1].flatMap(k => [...Array(46)].map((_, i) => at(new THREE.BoxGeometry(.8, .45, .1), -38 + i * 1.65, 3.85, k * 2.13))), dk, false);
      // long sail: bridge forward, three missile tubes in the after part (hatches on top), periscopes / snorkel / radar mast
      const ss = new THREE.Shape(); ss.moveTo(-14, 0); ss.lineTo(17, 0); ss.quadraticCurveTo(18.4, 6.5, 14, 9.8); ss.lineTo(-11, 10.4); ss.quadraticCurveTo(-15, 6, -14, 0); ss.closePath();
      const sg = new THREE.ExtrudeGeometry(ss, { depth: 4.6, bevelEnabled: true, bevelThickness: .5, bevelSize: .5, bevelSegments: 3, curveSegments: 10 }); sg.translate(0, 5, -2.3); add(g, sg, hullP);
      merged(g, [-9.5, -4.5, .5].map(x => at(cyl(1.75, .6, 'y', 24), x, 15.7, 0)), dk); merged(g, [-9.5, -4.5, .5].map(x => at(new THREE.TorusGeometry(1.8, .22, 6, 24).rotateX(Math.PI / 2), x, 15.9, 0)), hullP);
      add(g, new THREE.BoxGeometry(5, 1.2, 5.2), hullP, 12.5, 15.6, 0); merged(g, [-1, 0, 1].map(k => at(new THREE.BoxGeometry(.9, .5, .1), 15.4, 15.8, k * 1.3)), std('#2a3640', .2, .1), false);
      merged(g, [[9.5, 6], [8, 5], [6.4, 7.5], [5, 4]].map(([x, h]) => at(cyl(.28, h), x, 15.2 + h / 2, 0)), dk); add(g, new THREE.BoxGeometry(2.4, .7, .5), dk, 6.4, 23.2, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(5, .35, 3.2), 11, 11, k * 4.2)), hullP);
      // bow planes, stern cruciform: rudder + stern planes, twin bronze screws on shafts
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(4.2, .3, 3.4), hullP, 40, 1.2, k * 4.6); add(g, new THREE.BoxGeometry(5, .35, 4.2), hullP, -44.5, 0, k * 4.4);
        add(g, cyl(.3, 4, 'x', 8), dk, -48.5, -.5, k * 2.2); const pp = new THREE.Group(); pp.position.set(-50.6, -.5, k * 2.2); g.add(pp); for (let i = 0; i < 4; i++) { const bl = new THREE.BoxGeometry(.3, 2.1, .9); bl.translate(0, 1.05, 0); const m = add(pp, bl, bronze); m.rotation.x = i * Math.PI / 2; m.rotation.y = .4; } add(pp, new THREE.SphereGeometry(.45, 10, 8), bronze); });
      add(g, new THREE.BoxGeometry(5, 9, .4), hullP, -46, 0, 0); add(g, new THREE.BoxGeometry(2.2, .5, 1.4), dk, 46, 3.3, 0);
      // capstans, hatches, rails along the casing
      merged(g, [32, 24, -30, -36].map(x => at(cyl(.6, .3, 'y', 12), x, 5.4, 0)), dk); merged(g, [-1, 1].flatMap(k => [...Array(12)].map((_, i) => at(cyl(.05, .9), 22 + i * 1.2, 5.7, k * 1.9))), dk, false);
      root.userData.length = 20; root.userData.real = { len: 98.9, beam: 8.2 }; return root;
    }
    /* ---------------- "Clementine" capture vehicle (Project Azorian) 1:1 (then ×0.2): ±54.6 m long strongback truss, 8 grabber
       davits (4 a side) that close under the hull, 4 telescopic breakout legs at the corners, lights/camera pods. setGrip(0..1) kept. ---------------- */
    function claw(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(.2); root.add(g);
      const fr = std(o.color || '#c9a03a', .5, .08), dk = std('#2b2e31', .6), steelM = std('#8a9096', .45, .1), lamp = std('#fff2c8', .3, 0, { emissive: '#ffd27a', emissiveIntensity: 1.2 }), fingers = [];
      // strongback: two deep Warren trusses + cross frames + central lift yoke on the pipe string
      const T = []; [-1, 1].forEach(k => { const z = k * 9; for (const y of [-1.5, 1.5]) T.push(rodGeo(V(-27, y, z), V(27, y, z), .7, 6)); for (let x = -27; x < 27; x += 4.5) T.push(rodGeo(V(x, -1.5, z), V(x + 4.5, 1.5, z), .4, 4), rodGeo(V(x + 4.5, -1.5, z), V(x + 4.5, 1.5, z), .4, 4)); });
      for (let x = -27; x <= 27.1; x += 9) T.push(rodGeo(V(x, 1.5, -9), V(x, 1.5, 9), .6, 6), rodGeo(V(x, -1.5, -9), V(x, -1.5, 9), .6, 6), rodGeo(V(x, -1.5, -9), V(x, 1.5, 9), .35, 4));
      merged(g, T, fr); add(g, new THREE.BoxGeometry(10, 5, 10), fr, 0, 3.5, 0); add(g, cyl(2.4, 6), dk, 0, 8.5, 0); merged(g, [-1, 1].flatMap(k => [-14, 14].map(x => rodGeo(V(x, 1.5, k * 9), V(0, 7, k * 2.5), .6, 6))), fr);
      // 8 davits: articulated tine arms with a wide curved shoe, hinged on the lower chord, each with its hydraulic ram
      for (let i = 0; i < 8; i++) { const x = -22 + (i % 4) * 14.6, k = i < 4 ? -1 : 1; const f = new THREE.Group(); f.position.set(x, -1.8, k * 9.6); g.add(f); const arm = new THREE.Group(); f.add(arm);
        const c = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0, -6, k * 3.5), V(0, -14, k * 2.5), V(0, -19, -k * 3)]); arm.add(mesh(new THREE.TubeGeometry(c, 20, .9, 8), fr));
        const shoe = new THREE.CylinderGeometry(4.2, 4.2, 4.5, 12, 1, true, 0, Math.PI * .5); shoe.rotateZ(Math.PI / 2); const sm = add(arm, shoe, std('#8a6a2a', .6, .05, { side: THREE.DoubleSide }), 0, -19.5, -k * 4.4); sm.rotation.x = k > 0 ? Math.PI * 1.1 : -Math.PI * .1;
        arm.add(mesh(rodGeo(V(0, 1.5, -k * 2.5), V(0, -6, k * 3), .45, 6), steelM)); add(f, cyl(1.3, 2.4, 'x', 12), dk); fingers.push({ arm, k }); }
      // breakout legs (telescopic, splayed) with seabed pads, lamp + camera pods
      [[-26, -9], [26, -9], [-26, 9], [26, 9]].forEach(([x, z]) => { const a = V(x, -1.5, z), b = V(x * 1.04, -13, z * 1.15);   /* breakout legs retracted (they extend only at breakout) */ g.add(mesh(rodGeo(a, b, 1.1, 8), steelM)); g.add(mesh(rodGeo(a, a.clone().lerp(b, .5), 1.5, 8), fr)); add(g, cyl(3, .6, 'y', 14), dk, b.x, b.y, b.z); });
      [[-27, 0], [27, 0], [0, -10], [0, 10]].forEach(([x, z]) => { add(g, new THREE.BoxGeometry(1.6, 1.6, 1.6), dk, x, -2.8, z); add(g, cyl(.6, .3, 'y', 10), lamp, x, -3.7, z); });
      root.userData.fingers = fingers; root.userData.setGrip = a => fingers.forEach(({ arm, k }) => arm.rotation.x = -k * (.6 - a * .9)); root.userData.setGrip(0); return root;
    }
    /* ---------------- distant-water side trawler ("sidewinder") 1:1 from Arctic Corsair (Hull, 1960): 57.0 m × 10.2 m,
       high flared bow + whaleback forecastle, low well deck with starboard trawl gallows + otter boards, bridge aft of midships,
       raked funnel, fore + mizzen masts (Wikipedia; National Historic Ships UK). Then ×0.3 to fit the old sets. x = bow. ---------------- */
    function trawler(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(.3); g.position.y = .4; root.add(g);
      const hullCol = o.hull || '#1f2226', wh = std('#e9e5da', .6), buff = std('#cfae6a', .6), dk = std('#24262a', .7), deckM = std('#8a6e4a', .9, 0, { side: THREE.DoubleSide }), red = std('#8a2a22', .7), rail = std('#2b2e31', .6), glassM = std('#1c2630', .2, .1);
      const ST = [[-28.4, 3.4, -2.6, 4.6], [-26, 4.6, -3.6, 4.0], [-20, 5.05, -4.2, 3.7], [-8, 5.1, -4.5, 3.4], [6, 5.1, -4.5, 3.6], [14, 4.8, -4.4, 5.4], [20, 4.0, -4.1, 6.2], [25, 2.6, -3.6, 6.8], [28.6, .4, -1.8, 7.2]];
      const sts = ST.map(([x, b, bot, top]) => { const r = [], flare = x > 12 ? (x - 12) / 16 * 1.3 : 0; for (let j = 0; j <= 8; j++) { const y = bot + (0 - bot) * j / 8, u = -y / -bot; r.push([y, Math.max(.2, b * Math.pow(1 - Math.pow(Math.max(0, u), 2.2), 1 / 2.2))]); }
        for (let j = 1; j <= 5; j++) { const y = top * j / 5; r.push([y, b + flare * (j / 5) ** 1.5]); } return { x, r: [...r, ...r.slice().reverse().map(([y, z]) => [y, -z])] }; });
      const hg = loftGeo(sts, false); { const p = hg.attributes.position, c = new Float32Array(p.count * 3), cl = new THREE.Color();
        for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); cl.set(y < -.3 ? '#8a2a22' : hullCol); if (y > 0 && y < .5) cl.multiplyScalar(.8); if (y < -.3) cl.multiplyScalar(.85 + .1 * Math.sin(x)); c[i * 3] = cl.r; c[i * 3 + 1] = cl.g; c[i * 3 + 2] = cl.b; }
        hg.setAttribute('color', new THREE.BufferAttribute(c, 3)); } add(g, hg, std('#ffffff', .62, .04, { vertexColors: true, side: THREE.DoubleSide }));
      // decks: aft casing, well deck, whaleback forecastle (shapes follow the hull)
      const lerpB = x => { let i = 0; while (i < ST.length - 2 && ST[i + 1][0] < x) i++; const A = ST[i], B = ST[i + 1], k = (x - A[0]) / (B[0] - A[0]); return A[1] + (B[1] - A[1]) * k; };
      const deck = (x0, x1, y, m = deckM) => { const sh = new THREE.Shape(), N = 10; for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; i ? sh.lineTo(x, -lerpB(x) + .15) : sh.moveTo(x, -lerpB(x) + .15); } for (let i = N; i >= 0; i--) { const x = x0 + (x1 - x0) * i / N; sh.lineTo(x, lerpB(x) - .15); } sh.closePath(); const dg = new THREE.ShapeGeometry(sh); dg.rotateX(Math.PI / 2); add(g, dg, m, 0, y, 0); };
      deck(-28.2, -6, 3.3); deck(-6, 14.5, 2.0); deck(14.5, 28.3, 5.2, std('#5a5e62', .8, 0, { side: THREE.DoubleSide }));
      add(g, new THREE.BoxGeometry(.3, 3.2, 9.4), std(hullCol, .6), 14.5, 3.6, 0); add(g, new THREE.BoxGeometry(.3, 1.3, 9.8), std(hullCol, .6), -6, 2.65, 0);
      // fish pounds + hatches on the well deck
      merged(g, [0, 1, 2, 3].flatMap(i => [at(new THREE.BoxGeometry(.12, .6, 7.6), -3 + i * 4.2, 2.3, 0), at(new THREE.BoxGeometry(4, .6, .12), -1 + i * 4.2, 2.3, 0)]), std('#6e5a3e', .9));
      add(g, new THREE.BoxGeometry(2.6, .5, 2.2), dk, 4, 2.25, 0);
      // starboard trawl gallows (fore + aft) with otter boards hanging, warp blocks, trawl winch
      [[11.5, 1], [-5, 1]].forEach(([x, k]) => { const z = k * (lerpB(x) - .2); merged(g, [rodGeo(V(x - 1.2, 2.0, z), V(x - 1.2, 6.2, z + k * .6), .22, 6), rodGeo(V(x + 1.2, 2.0, z), V(x + 1.2, 6.2, z + k * .6), .22, 6), rodGeo(V(x - 1.3, 6.2, z + k * .6), V(x + 1.3, 6.2, z + k * .6), .25, 6)], std('#c9a03a', .55));
        add(g, cyl(.35, .4, 'z', 10), dk, x, 6.0, z + k * .7); const ob = new THREE.BoxGeometry(3.2, 1.6, .2); add(g, ob, std('#3a3a36', .7), x, 4.6, z + k * 1.05).rotation.x = -k * .12; });
      add(g, new THREE.BoxGeometry(3.2, 1.6, 3.4), dk, 1.2, 2.9, 0); merged(g, [-1, 1].map(k => at(cyl(.8, .6, 'z', 16), 1.2, 3.0, k * 2.0)), std('#5a5e62', .6));
      // superstructure: house + bridge + wheelhouse with windows, wings, radar mast, searchlight
      add(g, new THREE.BoxGeometry(10, 2.6, 8.4), wh, -9, 4.6, 0); add(g, new THREE.BoxGeometry(7, 2.4, 7.6), wh, -8.4, 7.1, 0); add(g, new THREE.BoxGeometry(4.6, 2.2, 6.4), wh, -7.6, 9.4, 0);
      merged(g, [...Array(8)].map((_, j) => at(new THREE.BoxGeometry(.08, 1.0, .65), -5.28, 9.6, -2.8 + j * .8)).concat([-1, 1].flatMap(k => [0, 1, 2, 3].map(j => at(new THREE.BoxGeometry(.7, .9, .08), -9.4 + j * 1.1, 9.6, k * 3.22)))).concat([-1, 1].flatMap(k => [0, 1, 2, 3, 4].map(j => at(new THREE.BoxGeometry(.6, .6, .08), -13.2 + j * 1.6, 4.9, k * 4.22)))), glassM, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.6, .2, 1.8), -5.6, 8.4, k * 4.4)), wh); add(g, new THREE.BoxGeometry(5, .25, 7), dk, -7.6, 10.6, 0);
      add(g, cyl(.15, 6), dk, -7.8, 13.5, 0); add(g, new THREE.BoxGeometry(2.6, .2, .4), dk, -7.8, 15.2, 0, 0, .4, 0); add(g, cyl(.6, .5, 'y', 12), wh, -7.8, 16.6, 0);
      const sl = new THREE.Group(); sl.position.set(-5.9, 11.1, 2.2); g.add(sl); add(sl, cyl(.5, .9, 'x', 12), dk); add(sl, cyl(.42, .05, 'x', 12), std('#fff6d6', .3, 0, { emissive: '#8a7a40' }), .47, 0, 0);
      // raked funnel with band
      { const fg = new THREE.CylinderGeometry(1.2, 1.5, 6.2, 16); fg.scale(1.35, 1, 1); const f = add(g, fg, buff, -15.5, 8.4, 0); f.rotation.z = .12; const b = add(g, new THREE.CylinderGeometry(1.22, 1.24, 1.1, 16).scale(1.35, 1, 1), dk, -15.85, 11.1, 0); b.rotation.z = .12; }
      // aft casing house, lifeboats, masts with rigging, whaleback bulwark, rails
      add(g, new THREE.BoxGeometry(7, 2.2, 7.4), wh, -21, 4.4, 0); [-1, 1].forEach(k => add(g, new THREE.CapsuleGeometry(.8, 4.2, 6, 10).rotateZ(Math.PI / 2), std('#e86a2a', .6), -12.4, 6.6, k * 3.6));
      add(g, cyl(.25, 15, 'y', 8, .16), dk, 17, 12.5, 0); add(g, new THREE.BoxGeometry(.2, .2, 3.6), dk, 17, 15.4, 0); add(g, cyl(.18, 9, 'y', 8, .12), dk, -24.5, 8, 0);
      const rg = []; [[17, 20, 28.4, 7.0], [17, 20, 6, 2.3]].forEach(([x, y, x2, y2]) => rg.push(rodGeo(V(x, y, 0), V(x2, y2, 0), .05, 3))); [-1, 1].forEach(k => { rg.push(rodGeo(V(17, 18, 0), V(15.5, 5.4, k * 4.6), .04, 3), rodGeo(V(-7.8, 16, 0), V(-24.5, 12, 0), .04, 3), rodGeo(V(-24.5, 12, 0), V(-28, 4.6, 0), .04, 3)); });
      merged(g, rg, rail, false);
      const rl = []; [-1, 1].forEach(k => { for (const [x0, x1, y] of [[-28, -6, 4.4], [14.5, 27.5, 6.3]]) { rl.push(rodGeo(V(x0, y, k * (lerpB((x0 + x1) / 2) - .1)), V(x1, y, k * (lerpB(x1) - .1)), .05, 4)); } }); merged(g, rl, rail, false);
      root.userData.light = sl; root.userData.real = { len: 57, beam: 10.2 }; return root;
    }
    /* ---------------- 1930s flatbed truck — x = front ---------------- */
    // generic 1930s sedan (no badge): ~4.3 m long, ~1.6 m tall, ~1.2 t. front = +x
    function sedan30s(o = {}) {
      const g = new THREE.Group(), body = painted(o.body || '#2f3a4a', .55), dk = std('#1e1c1b', .7);
      add(g, prof([[-2.1, .45], [1.95, .45], [2.15, .6], [2.12, .92], [1.15, 1.0], [-1.65, 1.0], [-2.15, .82]], 1.5, .08), body);
      add(g, prof([[-1.55, .96], [.85, .96], [.55, 1.55], [-.95, 1.62], [-1.45, 1.38]], 1.34, .08), body);
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(.58, .34, .03), .12, 1.26, k * .7), at(new THREE.BoxGeometry(.62, .34, .03), -.66, 1.26, k * .7)]), glass, false);
      add(g, new THREE.BoxGeometry(.03, .5, 1.12), glass, .74, 1.25, 0, 0, 0, .47); merged(g, [at(new THREE.BoxGeometry(.04, .58, .05), 0, 0, -.58), at(new THREE.BoxGeometry(.04, .58, .05), 0, 0, .58), at(new THREE.BoxGeometry(.04, .04, 1.2), 0, 0, 0)], dk, false); { const wf = g.children[g.children.length - 1]; wf.position.set(.76, 1.25, 0); wf.rotation.z = .47; wf.scale.set(1, .86, 1) } add(g, new THREE.BoxGeometry(.03, .26, .9), glass, -1.24, 1.5, 0, 0, 0, -.9);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.03, .5, .02), -.27, 1.0, k * .76)), dk, false);
      add(g, new THREE.BoxGeometry(.1, .5, .66), chrome, 2.2, .73, 0); merged(g, [...Array(7)].map((_, i) => at(new THREE.BoxGeometry(.03, .4, .035), 2.26, .73, -.24 + i * .08)), dk, false);
      add(g, new THREE.BoxGeometry(.08, .1, 1.62), chrome, 2.2, .44, 0); add(g, new THREE.BoxGeometry(.08, .1, 1.62), chrome, -2.2, .48, 0);
      [-1, 1].forEach(k => { add(g, cyl(.11, .14, 'x', 14), chrome, 2.05, 1.02, k * .55); add(g, cyl(.085, .02, 'x', 14), std('#fff3c2', .2, 0, { emissive: '#ffe9a0', emissiveIntensity: .3 }), 2.13, 1.02, k * .55);
        [1.38, -1.38].forEach(x => add(g, new THREE.TorusGeometry(.44, .12, 8, 16, Math.PI), body, x, .4, k * .74));
        add(g, new THREE.BoxGeometry(1.7, .05, .26), dk, 0, .38, k * .86); });
      [1.38, -1.38].forEach(x => [-1, 1].forEach(k => { const w = wheel(.36, .18, { rim: body }); w.position.set(x, .36, k * .72); g.add(w); }));
      const sp = wheel(.34, .16, { rim: body }); sp.position.set(-2.25, .78, 0); sp.rotation.y = Math.PI / 2; g.add(sp);
      return g;
    }
    function truck30s(o = {}) {
      const g = new THREE.Group(), body = painted(o.body || '#5a6a4a', .7), dk = std('#1e1c1b', .7), chromeM = chrome, wood = std('#8a6a44', .9);
      add(g, new THREE.BoxGeometry(5.4, .22, 1.2), steelD, -.2, .72, 0);
      // hood with louvers, radiator shell + grille, round fenders, running boards, headlamps
      add(g, prof([[1.0, .9], [2.5, .9], [2.55, 1.6], [1.0, 1.65]], 1.05, .08), body);
      merged(g, [-1, 1].flatMap(k => [...Array(6)].map((_, i) => at(new THREE.BoxGeometry(.12, .2, .02), 1.25 + i * .2, 1.3, k * .53))), dk, false);
      add(g, new THREE.BoxGeometry(.14, .85, 1.0), chromeM, 2.6, 1.25, 0); merged(g, [...Array(9)].map((_, i) => at(new THREE.BoxGeometry(.04, .7, .03), 2.68, 1.25, -.38 + i * .095)), dk, false);
      [-1, 1].forEach(k => { const f = new THREE.TorusGeometry(.5, .14, 8, 16, Math.PI); add(g, f, body, 2.0, .62, k * .72, 0, 0, 0); const r = new THREE.TorusGeometry(.5, .14, 8, 16, Math.PI); add(g, r, body, -1.6, .62, k * .72);
        add(g, new THREE.BoxGeometry(2.0, .05, .3), wood, .2, .5, k * .78); add(g, cyl(.13, .16, 'x', 14), chromeM, 2.55, 1.38, k * .62); add(g, cyl(.1, .02, 'x', 14), std('#fff3c2', .2, 0, { emissive: '#3a3420' }), 2.64, 1.38, k * .62);
        g.add(mesh(rodGeo(V(2.4, 1.0, k * .55), V(2.55, 1.32, k * .62), .02), dk)); });
      // cab with rounded roof, windscreen, side windows, door seams
      add(g, prof([[-.3, .85], [1.0, .85], [1.0, 1.65], [.85, 2.45], [-.3, 2.5]], 1.25, .08), body);
      add(g, new THREE.BoxGeometry(.04, .55, 1.0), glass, .9, 2.05, 0, 0, 0, -.2); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.6, .45, .03), .3, 2.05, k * .63)), glass, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.015, 1.4, .02), -.1, 1.55, k * .635)), dk, false);
      // flatbed with drop sides + stake pockets
      add(g, new THREE.BoxGeometry(2.9, .12, 1.9), wood, -1.9, 1.0, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.9, .35, .06), -1.9, 1.23, k * .95)).concat([at(new THREE.BoxGeometry(.06, .35, 1.9), -3.35, 1.23, 0)]), wood);
      merged(g, [-1, 1].flatMap(k => [-3.1, -2.3, -1.5, -.7].map(x => at(new THREE.BoxGeometry(.08, .45, .08), x, 1.2, k * .98))), steelD, false);
      [[2.0], [-1.6]].forEach(([x]) => [-1, 1].forEach(k => { const w = wheel(.45, .2, { rim: body }); w.position.set(x, .45, k * .72); g.add(w); }));
      const sp = wheel(.45, .2, { rim: body }); sp.position.set(-.45, 1.25, -.75); sp.rotation.y = Math.PI / 2; sp.scale.setScalar(.9); g.add(sp);
      add(g, cyl(.04, .4, 'x', 8), dk, -3.4, .65, .4);
      return g;
    }
    /* ---------------- Lewis-type light machine gun on a bipod — x = muzzle ---------------- */
    function lewisGun() {
      const g = new THREE.Group(), blk = std('#2b2a28', .55, .1), wood = std('#7a5536', .8);
      add(g, cyl(.09, 1.05, 'x', 16), blk, .45, 0, 0); merged(g, [...Array(10)].map((_, i) => at(new THREE.BoxGeometry(.9, .015, .2), .45, 0, 0).rotateX(i / 10 * Math.PI)), blk, false);
      add(g, cyl(.03, .3, 'x', 8), blk, 1.1, 0, 0); add(g, cyl(.05, .08, 'x', 10), blk, 1.25, 0, 0);
      add(g, new THREE.BoxGeometry(.45, .16, .1), blk, -.2, -.02, 0); add(g, cyl(.24, .05, 'y', 26), blk, -.1, .11, 0); add(g, cyl(.06, .06, 'y', 10), blk, -.1, .15, 0);
      merged(g, [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return at(new THREE.BoxGeometry(.04, .02, .2), -.1 + Math.cos(a) * .12, .14, Math.sin(a) * .12).rotateY ? at(new THREE.BoxGeometry(.02, .015, .1), -.1 + Math.cos(a) * .16, .14, Math.sin(a) * .16) : null; }), std('#4a4a46', .5), false);
      add(g, prof([[-.9, -.18], [-.42, -.06], [-.42, .06], [-.9, .02]], .08, .02), wood); add(g, new THREE.BoxGeometry(.06, .2, .06), wood, -.35, -.14, 0, 0, 0, .3);
      [-1, 1].forEach(k => g.add(mesh(rodGeo(V(.7, -.05, 0), V(.85, -.65, k * .25), .015, 6), blk)));
      g.userData.muzzle = V(1.3, 0, 0); return g;
    }
    /* ---------------- Australian-style homestead: verandah, corrugated roof, water tank ---------------- */
    function homestead() {
      const g = new THREE.Group(), wall = std('#d8cbb0', .9), roof = new THREE.MeshStandardMaterial({ map: stripeTex('#a6aab0', '#7d8288', 24), roughness: .5, metalness: .1 }), wood = std('#7a5a3a', .9), white = std('#f2ece1', .8), red = std('#8a3a2a', .8);
      add(g, new THREE.BoxGeometry(6, 2.6, 4.4), wall, 0, 1.3, 0);
      const rs = new THREE.Shape(); rs.moveTo(-4, 0); rs.lineTo(4, 0); rs.lineTo(0, 1.6); rs.closePath(); const rg = new THREE.ExtrudeGeometry(rs, { depth: 5.6, bevelEnabled: false }); rg.translate(0, 0, -2.8); rg.rotateY(Math.PI / 2); add(g, rg, roof, 0, 2.6, 0).scale.set(.95, 1, .9);
      add(g, new THREE.BoxGeometry(7, .06, 2.0), roof, 0, 2.45, 3.2, -.18, 0, 0); merged(g, [-3.3, -1.1, 1.1, 3.3].map(x => at(new THREE.BoxGeometry(.1, 2.4, .1), x, 1.2, 4.1)), wood);
      add(g, new THREE.BoxGeometry(7, .1, 2.0), wood, 0, .18, 3.2); merged(g, [...Array(14)].map((_, i) => at(new THREE.BoxGeometry(.03, .6, .03), -3.3 + i * .5, .6, 4.15)), white, false); add(g, new THREE.BoxGeometry(6.8, .05, .06), white, 0, .9, 4.15);
      add(g, new THREE.BoxGeometry(.9, 1.8, .05), red, 0, 1.1, 2.22); merged(g, [-2, 2].map(x => at(new THREE.BoxGeometry(.9, .9, .05), x, 1.5, 2.22)), glass, false); merged(g, [-2, 2].flatMap(x => [at(new THREE.BoxGeometry(1.1, .08, .07), x, 2.0, 2.24), at(new THREE.BoxGeometry(1.1, .08, .07), x, 1.0, 2.24)]), white, false);
      add(g, new THREE.BoxGeometry(.6, 1.4, .6), red, 2.2, 3.4, -1); add(g, new THREE.BoxGeometry(.8, .1, .8), dkOf(red), 2.2, 4.1, -1);
      const tank = new THREE.Group(); tank.position.set(-4.2, 0, -1); g.add(tank); add(tank, cyl(1.0, 2.0, 'y', 20), roof, 0, 2.6, 0); add(tank, new THREE.ConeGeometry(1.05, .4, 20), roof, 0, 3.8, 0); merged(tank, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => at(new THREE.BoxGeometry(.14, 1.6, .14), x * .7, .8, z * .7)), wood);
      return g;
    }
    function dkOf(m) { const c = m.clone(); c.color = m.color.clone().multiplyScalar(.6); return c; }
    /* ---------------- wind pump (Southern-Cross style) — fan faces +x ---------------- */
    function windpump(h = 8) {
      const g = new THREE.Group(), st = std('#8a8f96', .5, .1), red = std('#b3262c', .6);
      const L = []; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, z]) => L.push(rodGeo(V(x * 1.2, 0, z * 1.2), V(x * .2, h, z * .2), .06, 5)));
      for (let i = 0; i < 5; i++) { const y = i * h / 5 + .6, f = 1 - y / h * .83; [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].forEach(([a, b, c, d]) => L.push(rodGeo(V(a * 1.2 * f, y, b * 1.2 * f), V(c * 1.2 * (f - .14), y + h / 5, d * 1.2 * (f - .14)), .03, 4))); }
      merged(g, L, st);
      const head = new THREE.Group(); head.position.y = h + .2; g.add(head); add(head, new THREE.BoxGeometry(.6, .4, .4), red); add(head, cyl(.06, .6, 'x', 8), st, .4, 0, 0);
      const fan = new THREE.Group(); fan.position.x = .75; head.add(fan);
      for (let i = 0; i < 18; i++) { const b = new THREE.BoxGeometry(.02, 1.2, .26); b.translate(0, .9, 0); const m = mesh(b, st); m.rotation.x = i / 18 * Math.PI * 2; m.rotation.y = .3; fan.add(m); }
      add(fan, new THREE.TorusGeometry(1.5, .03, 4, 36).rotateY(Math.PI / 2), st); add(fan, new THREE.TorusGeometry(.35, .03, 4, 20).rotateY(Math.PI / 2), st);
      const tail = new THREE.Group(); head.add(tail); g.add(mesh(rodGeo(V(0, h + .2, 0), V(-2.2, h + .3, 0), .04), st)); add(g, new THREE.BoxGeometry(.04, 1.0, 1.4), red, -2.4, h + .35, 0);
      add(g, cyl(.04, h, 'y', 6), st, 0, h / 2, 0); add(g, cyl(1.2, .8, 'y', 20), std('#6b6f74', .6), 2.4, .4, 0);
      g.userData.fan = fan; return g;
    }
    /* ---------------- wheat clump (bake + scatter) ---------------- */
    function wheatClump() {
      const g = new THREE.Group(), stem = std('#d9b45a', .9), ear = std('#c9963a', .85, 0, { flatShading: true }); const r = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(7);
      const st = [], ea = []; for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = r() * .22, h = .55 + r() * .22, lean = (r() - .5) * .2; const top = V(Math.cos(a) * d + lean, h, Math.sin(a) * d);
        st.push(rodGeo(V(Math.cos(a) * d * .5, 0, Math.sin(a) * d * .5), top, .008, 3)); const e = new THREE.CapsuleGeometry(.022, .1, 2, 5); e.translate(top.x, top.y + .05, top.z); ea.push(e); }
      merged(g, st, stem, false); merged(g, ea, ear, false); g.userData.wind = .7; return g;
    }


    /* ---------------- 17th-century East-Indiaman / galleon — x = bow. o.flag: 'nl' | 'en' ---------------- */
    function flagTex(kind) { const c = document.createElement('canvas'); c.width = 120; c.height = 80; const g = c.getContext('2d');
      if (kind === 'nl') { ['#c8102e', '#ffffff', '#21468b'].forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * 80 / 3, 120, 80 / 3 + 1); }); }
      else if (kind === 'id') { g.fillStyle = '#ce1126'; g.fillRect(0, 0, 120, 40); g.fillStyle = '#ffffff'; g.fillRect(0, 40, 120, 40); }
      else if (kind === 'is') { g.fillStyle = '#02529c'; g.fillRect(0, 0, 120, 80); g.fillStyle = '#fff'; g.fillRect(30, 0, 20, 80); g.fillRect(0, 30, 120, 20); g.fillStyle = '#dc1e35'; g.fillRect(35, 0, 10, 80); g.fillRect(0, 35, 120, 10); }
      else if (kind === 'pl') { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 120, 40); g.fillStyle = '#d4213d'; g.fillRect(0, 40, 120, 40); }
      else if (kind === 'us') { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#b22234'; g.fillRect(0, i * 80 / 13, 120, 80 / 13 + 1); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 50, 43); g.fillStyle = '#fff'; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) g.fillRect(4 + x * 8, 4 + y * 8, 2.4, 2.4); }
      else if (kind === 'de') { ['#111111', '#dd0000', '#ffce00'].forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * 80 / 3, 120, 80 / 3 + 1); }); }
      else if (kind === 'fr') { ['#002395', '#ffffff', '#ed2939'].forEach((col, i) => { g.fillStyle = col; g.fillRect(i * 40, 0, 41, 80); }); }
      else if (kind === 'uk') { g.fillStyle = '#012169'; g.fillRect(0, 0, 120, 80); g.strokeStyle = '#fff'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(120, 80); g.moveTo(120, 0); g.lineTo(0, 80); g.stroke(); g.strokeStyle = '#c8102e'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#fff'; g.fillRect(48, 0, 24, 80); g.fillRect(0, 28, 120, 24); g.fillStyle = '#c8102e'; g.fillRect(53, 0, 14, 80); g.fillRect(0, 33, 120, 14); }
      else if (kind === 'ca') { g.fillStyle = '#d52b1e'; g.fillRect(0, 0, 120, 80); g.fillStyle = '#fff'; g.fillRect(30, 0, 60, 80); g.fillStyle = '#d52b1e'; g.beginPath(); g.moveTo(60, 14); g.lineTo(68, 30); g.lineTo(78, 26); g.lineTo(72, 46); g.lineTo(82, 44); g.lineTo(60, 62); g.lineTo(38, 44); g.lineTo(48, 46); g.lineTo(42, 26); g.lineTo(52, 30); g.closePath(); g.fill(); g.fillRect(58, 58, 4, 12); }
      else if (kind === 'gb') { g.fillStyle = '#012169'; g.fillRect(0, 0, 120, 80); g.strokeStyle = '#fff'; g.lineWidth = 14; g.beginPath(); g.moveTo(0, 0); g.lineTo(120, 80); g.moveTo(120, 0); g.lineTo(0, 80); g.stroke(); g.fillStyle = '#fff'; g.fillRect(46, 0, 28, 80); g.fillRect(0, 26, 120, 28); g.fillStyle = '#c8102e'; g.fillRect(52, 0, 16, 80); g.fillRect(0, 32, 120, 16); }
      else if (kind === 'en') { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 120, 80); g.fillStyle = '#c8102e'; g.fillRect(50, 0, 20, 80); g.fillRect(0, 30, 120, 20); }
      else { g.fillStyle = kind || '#e8e2d0'; g.fillRect(0, 0, 120, 80); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
    function flag(kind, w = 1.6, h = 1.05) { const geo = new THREE.PlaneGeometry(w, h, 10, 4); geo.translate(w / 2, 0, 0); const m = mesh(geo, new THREE.MeshStandardMaterial({ map: flagTex(kind), roughness: .9, side: THREE.DoubleSide }), false, false);
      m.userData.base = geo.attributes.position.array.slice(); m.userData.wave = t => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = m.userData.base[i * 3]; p.setZ(i, Math.sin(x * 3 - t * 5) * .12 * x); } p.needsUpdate = true; }; return m; }
    function galleonV1(o = {}) {
      const g = new THREE.Group(), wood = std('#6b4a2e', .85), woodD = std('#4a3220', .9), trim = std(o.trim || '#c9a03a', .6), sailM = std('#ece2c8', .9, 0, { side: THREE.DoubleSide }), dk = std('#1e1a16', .8);
      const sh = new THREE.Shape(); sh.moveTo(-7, 3.6); sh.lineTo(-7.4, 1.2); sh.quadraticCurveTo(-6, -.6, -2, -.8); sh.lineTo(4, -.8); sh.quadraticCurveTo(7, -.4, 8.6, 2.4); sh.lineTo(7.2, 2.6); sh.lineTo(4, 2.2); sh.lineTo(-4, 2.2); sh.lineTo(-4.4, 3.6); sh.closePath();
      const hg = new THREE.ExtrudeGeometry(sh, { depth: 3.4, bevelEnabled: true, bevelThickness: .5, bevelSize: .5, bevelSegments: 4, curveSegments: 10 }); hg.translate(0, 0, -1.7); add(g, hg, wood);
      add(g, new THREE.BoxGeometry(11, .1, 3.6), std('#9a7a50', .9), .6, 2.25, 0); add(g, new THREE.BoxGeometry(3, .1, 3.8), std('#9a7a50', .9), -5.6, 3.65, 0);
      // wales, gunports, stern windows, lantern, beakhead + bowsprit
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(14, .14, .1), .4, .9, k * 2.25), at(new THREE.BoxGeometry(14, .12, .1), .2, 1.9, k * 2.22)]), woodD, false);
      merged(g, [-1, 1].flatMap(k => [...Array(7)].map((_, i) => at(new THREE.BoxGeometry(.4, .38, .06), -4 + i * 1.5, 1.4, k * 2.27))), std('#8a2a22', .8), false);
      merged(g, [-1, 1].flatMap(k => [...Array(7)].map((_, i) => at(cyl(.08, .5, 'z', 8), -4 + i * 1.5, 1.4, k * 2.45))), dk, false);
      add(g, new THREE.BoxGeometry(.1, 1.8, 3.2), trim, -7.55, 2.2, 0); merged(g, [-1, 0, 1].map(z => at(new THREE.BoxGeometry(.06, .6, .6), -7.62, 2.4, z * .9)), std('#ffd88a', .3, 0, { emissive: '#4a3a10' }), false);
      add(g, cyl(.15, .6), trim, -7.3, 4.2, 0); add(g, new THREE.SphereGeometry(.18, 8, 6), std('#ffd88a', .3, 0, { emissive: '#8a6a20' }), -7.3, 4.6, 0);
      g.add(mesh(rodGeo(V(8, 2.4, 0), V(12, 4.4, 0), .12, 6), woodD));
      // masts, yards, square sails (billowed), lateen on the mizzen, rigging, flags
      const sails = [];
      const mast = (x, h, yards) => { add(g, cyl(.16, h, 'y', 8, .1), woodD, x, 2.2 + h / 2, 0); add(g, new THREE.BoxGeometry(.6, .15, .6), woodD, x, 2.2 + h * .62, 0);
        yards.forEach(([y, w, sh2]) => { add(g, cyl(.07, w, 'z', 6), woodD, x, y, 0); const sg = new THREE.PlaneGeometry(w * .92, sh2, 6, 4); const p = sg.attributes.position;
          for (let i = 0; i < p.count; i++) { const zz = p.getX(i), yy = p.getY(i); p.setXYZ(i, Math.cos(zz / w * 2.2) * .5 * (1 - Math.abs(yy) / sh2) + .3, yy, zz); } sg.computeVertexNormals(); const s2 = add(g, sg, sailM, x + .1, y - sh2 / 2 - .05, 0); sails.push(s2); }); };
      mast(1.8, 13, [[7.2, 6.4, 4.0], [11.6, 4.6, 3.2], [14.4, 3.0, 1.8]]); mast(5.6, 10, [[6.6, 4.8, 3.2], [10.2, 3.4, 2.4]]);
      add(g, cyl(.13, 8, 'y', 8), woodD, -4.6, 7.6, 0); const lat = new THREE.Shape(); lat.moveTo(0, 0); lat.lineTo(-3.6, -.2); lat.lineTo(.4, 4.4); lat.closePath(); add(g, new THREE.ShapeGeometry(lat).rotateY(Math.PI / 2), sailM, -4.4, 5.2, 0).rotation.y = Math.PI / 2;
      add(g, new THREE.PlaneGeometry(2.4, 1.4).translate(0, 0, 0), sailM, 10.2, 3.2, 0, 0, Math.PI / 2, 0);
      const rig = []; [[1.8, 15], [5.6, 12]].forEach(([x, h]) => [-1, 1].forEach(k => { rig.push(rodGeo(V(x, 2.2 + h * .9, 0), V(x - 1.2, 2.3, k * 2.1), .02, 3)); rig.push(rodGeo(V(x, 2.2 + h * .6, 0), V(x + 1.0, 2.3, k * 2.1), .02, 3)); }));
      rig.push(rodGeo(V(1.8, 15, 0), V(5.6, 12, 0), .02, 3), rodGeo(V(5.6, 12, 0), V(12, 4.4, 0), .02, 3), rodGeo(V(1.8, 15, 0), V(-4.6, 11.4, 0), .02, 3)); merged(g, rig, std('#3a2e22', .9), false);
      const flags = []; [[1.8, 15.4, 1.2], [-6.9, 4.8, 1.4]].forEach(([x, y, sc]) => { const f = flag(o.flag || 'nl', 1.6 * sc, 1.05 * sc); f.position.set(x, y, 0); f.rotation.y = Math.PI; g.add(f); flags.push(f); add(g, cyl(.04, 1.6 * sc), woodD, x, y, 0); });
      g.userData.flags = flags; g.userData.sails = sails; return g;
    }
    /* ---------------- VOC retourschip / East Indiaman, rebuilt 1:1 from the Batavia (1628) reconstruction, then scaled ×0.36
       to fit the old sets. Real: upper deck ≈45 m, 56.6 m incl. bowsprit, beam 10.2–10.5 m, draught 5.1 m, air draught 30.5 m
       (WA Museum; Vasa Museum; Batavialand). Frame: x = bow, y = up (waterline 0 real → local 0.4), z = beam. Generic: no arms or names.
       API kept from V1: userData.flags (with .wave), userData.sails; deck at local y ≈ 2.25 (crew cards at (-2, 2.3, 0)). */
    function galleon(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale || .36); g.position.y = .4; root.add(g);
      const woodM = std('#ffffff', .85, 0, { vertexColors: true, side: THREE.DoubleSide }), wale = std('#1d1915', .8), deckM = std('#a8875c', .9),
        trim = std(o.trim || '#c9a03a', .55), paintG = std(o.panel || '#2f5a3a', .7), paintR = std('#8a2a22', .75), dk = std('#15120f', .85),
        sailM = std('#efe6cc', .92, 0, { side: THREE.DoubleSide }), spar = std('#3a2a1c', .85), rope = std('#2a221a', .95), glassM = std('#ffd890', .3, 0, { emissive: '#3a2a08' });
      // --- hull stations [x, maxHalfBeam, keelY, railY]
      const ST = [[-22, 4.4, -3.4, 13.4], [-20, 4.8, -4.3, 12.6], [-16, 5.05, -4.9, 10.4], [-10, 5.2, -5.1, 7.9], [-4, 5.25, -5.1, 6.5], [4, 5.25, -5.1, 6.4], [10, 5.0, -5.0, 6.7],
        [14, 4.5, -4.8, 8.3], [18, 3.4, -4.3, 8.6], [21, 2.0, -3.3, 8.9], [22.6, .55, -1.6, 9.1], [23.2, .12, 1.0, 9.2]];
      const lerpSt = x => { let i = 0; while (i < ST.length - 2 && ST[i + 1][0] < x) i++; const A = ST[i], B = ST[i + 1], k = Math.min(1, Math.max(0, (x - A[0]) / (B[0] - A[0]))), s = k * k * (3 - 2 * k) * .5 + k * .5;
        return [x, A[1] + (B[1] - A[1]) * s, A[2] + (B[2] - A[2]) * s, A[3] + (B[3] - A[3]) * s]; };
      // half width of the hull at (x, y): round bilge below the waterline, tumblehome above
      const hw = (x, y) => { const [, b, bot, top] = lerpSt(x); if (y <= 0) { const u = Math.min(1, (-y) / (-bot)); return Math.max(.25, b * Math.pow(1 - Math.pow(u, 2.4), 1 / 2.4)); }
        const u = Math.min(1, y / top); return b * (1 - .2 * Math.pow(u, 1.6)); };
      const NL = 9, NH = 9, stations = [];
      for (let i = 0; i <= 44; i++) { const x = -22 + 45.2 * i / 44, [, , bot, top] = lerpSt(x), r = [];
        for (let j = 0; j <= NL; j++) { const y = bot + (0 - bot) * j / NL; r.push([hw(x, y), y]); }
        for (let j = 1; j <= NH; j++) { const y = top * j / NH; r.push([hw(x, y), y]); }
        const ring = [...r.map(([z, y]) => [y, z]), ...r.slice().reverse().map(([z, y]) => [y, -z])]; stations.push({ x, r: ring }); }
      const hg = loftGeo(stations, false); { const p = hg.attributes.position, c = new Float32Array(p.count * 3), cl = new THREE.Color();
        const bottom = new THREE.Color('#d9d0b4'), w1 = new THREE.Color('#5e4128'), w2 = new THREE.Color('#4a321f'), up = new THREE.Color(o.upper || '#6a4a2c');
        for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); if (y < -.15) cl.copy(bottom).multiplyScalar(.92 + .08 * Math.sin(x * 2)); else if (y < 4.6) cl.copy(Math.floor(y / .45) % 2 ? w1 : w2); else cl.copy(up);
          if (y < -.15 && y > -.6) cl.multiplyScalar(.8); c[i * 3] = cl.r; c[i * 3 + 1] = cl.g; c[i * 3 + 2] = cl.b; }
        hg.setAttribute('color', new THREE.BufferAttribute(c, 3)); } add(g, hg, woodM);
      // keel + stem + sternpost
      add(g, new THREE.BoxGeometry(41, .7, .5), wale, 0, -5.0, 0); g.add(mesh(rodGeo(V(20.4, -4.6, 0), V(23.6, 1.0, 0), .3, 6), wale)); g.add(mesh(rodGeo(V(23.6, 1.0, 0), V(23.4, 9.2, 0), .28, 6), wale));
      add(g, new THREE.BoxGeometry(.5, 17, .5), wale, -22.2, 5, 0).rotation.z = .08;
      // transom ("spiegel"): flat stern panel with gallery windows, carved trim and lanterns
      const tShape = new THREE.Shape(); { const x = -22, [, , bot, top] = lerpSt(x), pts = []; for (let j = 0; j <= 16; j++) { const y = bot + (top + 1.2 - bot) * j / 16, yy = Math.min(y, top); pts.push([hw(x, yy) * (y > top ? .82 : 1), y]); }
        tShape.moveTo(0, bot); pts.forEach(([z, y]) => tShape.lineTo(z, y)); pts.slice().reverse().forEach(([z, y]) => tShape.lineTo(-z, y)); tShape.closePath();
        const tg = new THREE.ShapeGeometry(tShape); tg.rotateY(-Math.PI / 2); add(g, tg, std(o.upper || '#5a3d24', .85, 0, { side: THREE.DoubleSide }), -22.02, 0, 0);
        const win = []; [[7.4, 5], [9.6, 5], [11.8, 3]].forEach(([y, n]) => { for (let i = 0; i < n; i++) win.push(at(new THREE.BoxGeometry(.12, .9, .7), -22.1, y, (i - (n - 1) / 2) * 1.35)); }); merged(g, win, glassM, false);
        const tr = []; [6.7, 8.85, 11.05, 13.2].forEach(y => tr.push(at(new THREE.BoxGeometry(.2, .22, hw(-22, Math.min(y, 13.3)) * 1.9), -22.12, y, 0)));
        tr.push(at(new THREE.BoxGeometry(.25, 2.0, 2.6), -22.15, 3.9, 0)); merged(g, tr, trim, false); add(g, new THREE.BoxGeometry(.15, 1.5, 2.2), paintG, -22.25, 3.9, 0);
        [-1.6, 0, 1.6].forEach((z, i) => { add(g, cyl(.12, .8), trim, -21.6, 14.2 + (i === 1 ? .5 : 0), z); add(g, new THREE.SphereGeometry(.42, 10, 8), glassM, -21.6, 14.9 + (i === 1 ? .5 : 0), z); add(g, new THREE.ConeGeometry(.35, .5, 8), trim, -21.6, 15.4 + (i === 1 ? .5 : 0), z); }); }
      // quarter galleries (stern side balconies)
      [-1, 1].forEach(k => { const z = k * (hw(-19, 8) + .45); add(g, new THREE.BoxGeometry(3.4, 3.4, 1.0), std(o.upper || '#5a3d24', .85), -19.4, 8.4, z); merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(.7, .8, .1), -20.5 + i * 1.1, 8.6, z + k * .52)), glassM, false);
        add(g, new THREE.ConeGeometry(1.2, 1.2, 8), trim, -19.4, 10.7, z); add(g, new THREE.ConeGeometry(1.1, 1.6, 8).rotateX(Math.PI), trim, -19.4, 5.9, z); });
      // decks: main, quarterdeck, poop, forecastle (outline = inner hull width at that height)
      const deck = (x0, x1, y) => { const s = []; for (let i = 0; i <= 12; i++) { const x = x0 + (x1 - x0) * i / 12; s.push([x, hw(x, y) - .25]); }
        const sh = new THREE.Shape(); sh.moveTo(s[0][0], -s[0][1]); s.forEach(([x, z]) => sh.lineTo(x, -z)); s.slice().reverse().forEach(([x, z]) => sh.lineTo(x, z)); sh.closePath();
        const dg = new THREE.ShapeGeometry(sh); dg.rotateX(Math.PI / 2); add(g, dg, deckM, 0, y, 0); return s; };
      deck(-17.5, 21.5, 5.1); deck(-21.9, -6, 7.6); deck(-21.9, -14, 10.2); deck(13, 22.4, 7.6);
      // bulkheads at the deck breaks with doors/windows
      [[-6, 5.1, 7.6], [-14, 7.6, 10.2], [13, 5.1, 7.6]].forEach(([x, y0, y1]) => { const w = hw(x, y1) * 2 - .3; add(g, new THREE.BoxGeometry(.2, y1 - y0, w), std(o.upper || '#6a4a2c', .85), x, (y0 + y1) / 2, 0);
        merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.25, 1.6, .9), x + (x > 0 ? -.05 : .05), y0 + .85, k * w * .22)), dk, false); add(g, new THREE.BoxGeometry(.3, .18, w), trim, x, y1 - .05, 0); });
      // wales following the sheer (thick black strakes) + painted frieze below the rail
      const strake = (yOff, r, mat, x0 = -21.8, x1 = 22.8) => [-1, 1].forEach(k => { const pts = []; for (let i = 0; i <= 30; i++) { const x = x0 + (x1 - x0) * i / 30, [, , , top] = lerpSt(x), y = yOff(x, top); pts.push(V(x, y, k * (hw(x, y) + r * .6))); }
        g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 6), mat, false, false)); });
      strake((x, t) => .9 + (t - 6.4) * .12, .22, wale); strake((x, t) => 1.9 + (t - 6.4) * .14, .2, wale); strake((x, t) => 4.4 + (t - 6.4) * .2, .16, wale); strake((x, t) => t - .1, .14, trim, -21.9, 23);
      strake((x, t) => Math.min(t - .7, 6.1 + (t - 6.4) * .5), .09, paintG, -21, 21);
      // gunports: lower tier (10 a side) + quarterdeck (2 a side); lids open, painted red inside, barrels run out
      const ports = [], lids = [], guns = [];
      [-1, 1].forEach(k => { const row = (y, xs) => xs.forEach(x => { const z = k * (hw(x, y) + .02); ports.push(at(new THREE.BoxGeometry(.95, .85, .14), x, y, z));
          const lid = new THREE.BoxGeometry(.95, .9, .1); lid.translate(0, .45, 0); lid.rotateX(-k * 1.1); lid.translate(x, y + .42, z + k * .05); lids.push(lid);
          const b = cyl(.17, 2.2, 'z', 8, .13); b.translate(x, y - .05, z + k * .9); guns.push(b); });
        row(2.55, [...Array(10)].map((_, i) => -13 + i * 2.75)); row(6.3, [-12, -9]); });
      merged(g, ports, dk, false); merged(g, lids, paintR); merged(g, guns, std('#2b2b2b', .6, .1));
      // beakhead: projecting head platform with rails + generic carved lion figurehead (no arms)
      add(g, new THREE.BoxGeometry(4.2, .3, 2.2), deckM, 25.0, 6.2, 0).rotation.z = .12; [-1, 1].forEach(k => g.add(mesh(rodGeo(V(23.2, 8.6, k * .9), V(27, 6.9, k * .5), .12, 6), trim)));
      g.add(mesh(rodGeo(V(23.4, 4.8, 0), V(27.2, 6.4, 0), .32, 6), wale)); const lion = new THREE.Group(); add(lion, new THREE.SphereGeometry(.75, 10, 8), std('#b8342a', .6), 0, 0, 0); add(lion, new THREE.SphereGeometry(.9, 10, 8), trim, -.4, .15, 0).scale.set(1, 1.1, 1.25); add(lion, new THREE.SphereGeometry(.18, 6, 6), dk, .62, .2, .3); add(lion, new THREE.SphereGeometry(.18, 6, 6), dk, .62, .2, -.3); lion.position.set(27.4, 7.0, 0); lion.rotation.z = -.4; g.add(lion);
      // anchors at the bow + catheads
      [-1, 1].forEach(k => { const z = k * (hw(19, 6) + .35); add(g, new THREE.BoxGeometry(1.6, .35, .35), wale, 19.4, 7.4, z * 1.05); const an = new THREE.Group(); an.add(mesh(cyl(.13, 3.8), wale)); an.add(mesh(new THREE.TorusGeometry(1.0, .13, 6, 12, Math.PI).rotateZ(Math.PI).translate(0, -1.0, 0), wale)); an.add(mesh(cyl(.1, 2.2, 'z').translate(0, 1.7, 0), spar)); an.position.set(19.6, 5.0, z); an.rotation.x = -k * .25; g.add(an); });
      // channels (chain-wales) for the shrouds
      const chan = []; [[15, 6.6], [3, 6.3], [-12, 7.6]].forEach(([x, y]) => [-1, 1].forEach(k => chan.push(at(new THREE.BoxGeometry(3.6, .2, .7), x, y, k * (hw(x, y) + .3))))); merged(g, chan, wale, false);
      // masts (lower + top + topgallant), tops, yards, square sails billowed forward, lateen mizzen, spritsail
      const sails = [], spars = [], rig = [];
      const sqSail = (x, y, w, h, belly = 1) => { const sg = new THREE.PlaneGeometry(w, h, 8, 6), p = sg.attributes.position; for (let i = 0; i < p.count; i++) { const zz = p.getX(i), yy = p.getY(i), u = 1 - Math.pow(zz / (w / 2), 2), v = 1 - Math.pow((yy) / (h / 2), 2);
          const spread = 1 + (.5 - yy / h) * .18; p.setXYZ(i, Math.max(0, u) * Math.max(0, v * .7 + .3) * h * .16 * belly, yy, zz * spread); } sg.computeVertexNormals(); const m = add(g, sg, sailM, x + .3, y - h / 2 - .15, 0); m.castShadow = true; sails.push(m); return m; };
      const MAST = [[15, 26.0, [[13.8, 17, 7.5], [20.6, 11.5, 5.4], [25.2, 6.4, 3.2]], 6.6], [3, 30.5, [[15.6, 20.5, 8.8], [23.4, 13.5, 6.4], [28.6, 7.6, 3.8]], 6.3]];
      MAST.forEach(([x, H, yards, base]) => { spars.push(at(cyl(.42, H * .58, 'y', 10, .34), x, base - 2 + H * .29, 0)); spars.push(at(cyl(.28, H * .3, 'y', 8, .2), x, H * .58 + 1.0, 0)); spars.push(at(cyl(.17, H * .2, 'y', 8, .1), x, H * .82 + 1.2, 0));
        spars.push(at(new THREE.CylinderGeometry(1.6, 1.3, .5, 12), x, H * .58 - .4, 0)); spars.push(at(new THREE.CylinderGeometry(.9, .8, .35, 10), x, H * .84, 0));
        yards.forEach(([y, w, h]) => { spars.push(at(cyl(.22, w, 'z', 8, .12), x + .35, y, 0)); sqSail(x, y, w * .94, h); });
        // shrouds + ratlines to the channels, stays forward
        [-1, 1].forEach(k => { const cz = k * (hw(x, base) + .6), top = V(x, H * .58 - .6, 0); for (let i = 0; i < 5; i++) { const b = V(x - 1.6 + i * .8, base, cz); rig.push(rodGeo(b, top, .045, 3)); }
          for (let r = 1; r < 9; r++) { const kk = r / 9, y = base + (top.y - base) * kk, zz = cz * (1 - kk) + .2 * k; rig.push(rodGeo(V(x - 1.6 * (1 - kk), y, zz), V(x + 1.6 * (1 - kk), y, zz), .025, 3)); } }); });
      rig.push(rodGeo(V(3, 18, 0), V(15.6, 7.4, 0), .07, 4), rodGeo(V(15, 15.6, 0), V(26, 9.6, 0), .07, 4), rodGeo(V(3, 30.6, 0), V(15, 25.8, 0), .04, 3), rodGeo(V(15, 25.8, 0), V(31, 13.5, 0), .04, 3), rodGeo(V(-12, 19, 0), V(3, 16.5, 0), .05, 3));
      // mizzen: lower mast + lateen yard + triangular sail + small topsail
      spars.push(at(cyl(.32, 15, 'y', 10, .26), -12, 10.1 + 5, 0), at(cyl(.18, 6, 'y', 8, .1), -12, 21.5, 0), at(new THREE.CylinderGeometry(1.1, .9, .4, 10), -12, 17.8, 0));
      spars.push(rodGeo(V(-20, 11.0, 0), V(-4.5, 20.5, 0), .16, 6)); { const lt = new THREE.Shape(); lt.moveTo(-19, 11.6); lt.lineTo(-5.2, 20.2); lt.lineTo(-6.2, 9.2); lt.closePath(); const lg = new THREE.ShapeGeometry(lt, 6); const p = lg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 19) / 14 * Math.PI) * .8); lg.computeVertexNormals(); const m = add(g, lg, sailM, 0, 0, .3); sails.push(m); }
      spars.push(at(cyl(.15, 9, 'z', 8, .1), -11.7, 21.2, 0)); sqSail(-12, 21.2, 8.4, 3.6, .8);
      // bowsprit + spritsail
      spars.push(rodGeo(V(19, 7.6, 0), V(34.5, 14.6, 0), .38, 8)); spars.push(at(cyl(.16, 11, 'z', 8, .1), 30.2, 12.2, 0)); { const m = sqSail(29.9, 11.8, 10.4, 4.2, .7); m.rotation.z = -.15; }
      merged(g, spars, spar); merged(g, rig, rope, false);
      // flags: ensign at the stern staff, pennants on the mastheads
      const flags = []; [[-22.6, 16.4, 2.6, Math.PI], [3, 28.6, 1.8, Math.PI], [15, 24.5, 1.5, Math.PI]].forEach(([x, y, sc, ry]) => { const f = flag(o.flag || 'nl', 1.6 * sc, 1.05 * sc); f.position.set(x, y, 0); f.rotation.y = ry; g.add(f); flags.push(f); });
      spars.length = 0; merged(g, [rodGeo(V(-22.4, 13.2, 0), V(-23.2, 17.6, 0), .1, 5)], spar);
      // deck clutter: hatch gratings, capstan, ship's boat, barrels, coiled rope
      add(g, new THREE.BoxGeometry(3.2, .3, 2.4), dk, 7.5, 5.25, 0); add(g, new THREE.BoxGeometry(2.4, .3, 2.0), dk, -2.0, 5.25, 0); add(g, new THREE.CylinderGeometry(.6, .7, 1.2, 10), spar, -4.2, 5.7, 0);
      { const bt = new THREE.Group(); const bs = new THREE.Shape(); bs.moveTo(-3.2, 0); bs.quadraticCurveTo(0, -1.4, 3.4, 0); bs.lineTo(3.4, .9); bs.lineTo(-3.2, .9); bs.closePath(); bt.add(mesh(new THREE.ExtrudeGeometry(bs, { depth: 1.8, bevelEnabled: false }).translate(0, 0, -.9), std('#7a5a3a', .85))); bt.position.set(10.5, 6.3, 0); g.add(bt); }
      const brl = []; [[-15, 7.95, 1.6], [-15, 7.95, -1.6], [11.5, 5.6, 2.8], [11.9, 5.6, -2.6]].forEach(([x, y, z]) => brl.push(at(new THREE.CylinderGeometry(.42, .42, 1.1, 10), x, y, z))); merged(g, brl, std('#7a5634', .85));
      root.userData.flags = flags; root.userData.sails = sails; root.userData.real = { len: 56.6, beam: 10.5, draught: 5.1, air: 30.5 }; return root;
    }
    /* ---------------- nutmeg fruit split open: husk, red mace lattice, brown seed ---------------- */
    function nutmegV1() {
      const g = new THREE.Group(), husk = std('#e8c87a', .7), mace = std('#c8202a', .55), seed = std('#5a3a22', .6);
      const huskD = husk.clone(); huskD.side = THREE.DoubleSide; [-1, 1].forEach(k => { const h = new THREE.SphereGeometry(1, 24, 16, 0, Math.PI); h.scale(1, 1.15, 1); add(g, h, huskD, 0, -.1, k * .75, k * .45, k > 0 ? 0 : Math.PI, 0); });
      add(g, new THREE.SphereGeometry(.62, 20, 14), seed, 0, 0, 0).scale.set(1, 1.2, 1);
      merged(g, [...Array(9)].map((_, i) => { const a = i / 9 * Math.PI * 2; const c = new THREE.CatmullRomCurve3([V(0, -.72, 0), V(Math.cos(a) * .55, -.3, Math.sin(a) * .55), V(Math.cos(a + .4) * .66, .2, Math.sin(a + .4) * .66), V(Math.cos(a + .2) * .3, .7, Math.sin(a + .2) * .3)]); return new THREE.TubeGeometry(c, 12, .06, 5); }), mace);
      add(g, cyl(.05, .4), std('#4a3a22', .8), 0, 1.3, 0); add(g, new THREE.SphereGeometry(.5, 10, 6), std('#3f6b2a', .8, 0, { side: THREE.DoubleSide }), .4, 1.45, 0).scale.set(1, .12, .5);
      return g;
    }
    /* ---------------- nutmeg fruit (Myristica fragrans) 1:1 in shape: pear-shaped yellow drupe ±6–9 cm that splits along its
       suture into two fleshy valves, revealing a glossy brown seed wrapped in a scarlet lattice aril (mace); short woody stalk,
       elliptic glossy leaves. Unit ≈ 3.2 cm, so the fruit is ≈2.3 units tall like V1. o.open = gape (rad, default .42). ---------------- */
    function nutmeg(o = {}) {
      const g = new THREE.Group(), open = o.open ?? .62;
      const huskM = std('#e9c96e', .62, 0, { side: THREE.DoubleSide }), fleshM = std('#f3e6bf', .8), maceM = std('#c4161f', .42), seedM = std('#5b3820', .38), stalkM = std('#6a4a2e', .85), leafM = std('#2f5e2a', .35, 0, { side: THREE.DoubleSide });
      const prof = [[0, -1.12], [.42, -1.06], [.74, -.86], [.93, -.52], [1.0, -.12], [.97, .26], [.86, .62], [.64, .92], [.36, 1.12], [.14, 1.22], [0, 1.24]];
      const outline = prof.map(([r, y]) => new THREE.Vector2(r, y));
      const half = side => { const piv = new THREE.Group(); piv.position.y = 1.2; const inner = new THREE.Group(); inner.position.y = -1.2; piv.add(inner);   /* hinge at the stalk: valves gape open at the bottom, as on the tree */
        const lg = new THREE.LatheGeometry(outline, 28, side > 0 ? 0 : Math.PI, Math.PI); { const p = lg.attributes.position, c = new Float32Array(p.count * 3), col = new THREE.Color();
          for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.sin(x * 23 + y * 17) * Math.sin(z * 19 - y * 11); const k = 1 + n * .012; p.setXYZ(i, x * k, y, z * k);
            col.set('#e9c96e').lerp(new THREE.Color('#c9a24a'), Math.max(0, n) * .5 + (y < -.7 ? .25 : 0)).lerp(new THREE.Color('#d8b862'), Math.abs(x) < .12 ? .6 : 0); c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
          lg.setAttribute('color', new THREE.BufferAttribute(c, 3)); lg.computeVertexNormals(); } const hm = huskM.clone(); hm.vertexColors = true; hm.color.set('#ffffff'); inner.add(mesh(lg, hm));
        // flat cut face (cream flesh, ~1 cm thick ring) with the seed cavity
        const sh = new THREE.Shape(); sh.moveTo(0, -1.12); prof.forEach(([r, y]) => sh.lineTo(r, y)); prof.slice().reverse().forEach(([r, y]) => sh.lineTo(-r, y)); const hole = new THREE.Path(); hole.absellipse(0, .04, .64, .82, 0, Math.PI * 2, false); sh.holes.push(hole);
        const fg = new THREE.ShapeGeometry(sh, 16); fg.rotateY(side > 0 ? -Math.PI / 2 : Math.PI / 2); fg.translate(side > 0 ? .004 : -.004, 0, 0); inner.add(mesh(fg, fleshM));
        piv.rotation.z = side * open * .8; g.add(piv); return piv; };
      half(1); half(-1);
      // seed: glossy brown ovoid with fine wrinkles
      const sg = new THREE.SphereGeometry(.56, 28, 20); { const p = sg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + Math.sin(y * 30 + Math.atan2(z, x) * 5) * .015; p.setXYZ(i, x * k, y * 1.24 * k, z * k); } sg.computeVertexNormals(); }
      add(g, sg, seedM, 0, .02, 0);
      // mace: scarlet lattice strands from the base, forking towards the top
      const strands = []; const surf = (a, y) => { const ry = .56 * 1.24, rr = .56 * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2)) * 1.05 + .015; return V(Math.cos(a) * rr, y + .02, Math.sin(a) * rr); };
      for (let i = 0; i < 11; i++) { const a0 = i / 11 * Math.PI * 2, pts = []; for (let k = 0; k <= 8; k++) { const y = -.66 + k * .12; pts.push(surf(a0 + Math.sin(y * 5 + i) * .16, y)); }
        strands.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, .045, 5));
        [-1, 1].forEach(s => { const br = []; for (let k = 0; k <= 4; k++) { const y = .3 + k * .1; br.push(surf(a0 + s * k * .07 + Math.sin(y * 5 + i) * .16, Math.min(y, .64))); } strands.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(br), 8, .032, 5)); }); }
      strands.forEach(t => t.scale(1, 1, 1)); merged(g, strands, maceM);
      // stalk + two elliptic leaves
      add(g, cyl(.06, .5, 'y', 8, .045), stalkM, 0, 1.45, 0); add(g, new THREE.SphereGeometry(.12, 8, 6), stalkM, 0, 1.22, 0).scale.set(1, .5, 1);
      [[.55, .35], [-.5, -.5]].forEach(([dx, rz], i) => { const lf = new THREE.Shape(); lf.moveTo(0, 0); lf.quadraticCurveTo(.32, .55, 0, 1.25); lf.quadraticCurveTo(-.32, .55, 0, 0); const lg = new THREE.ShapeGeometry(lf, 10); const p = lg.attributes.position; for (let j = 0; j < p.count; j++) p.setZ(j, -Math.abs(p.getX(j)) * .35 + Math.sin(p.getY(j) * 2) * .05); lg.computeVertexNormals();
        const m = add(g, lg, leafM, dx * .2, 1.62, 0); m.rotation.set(.5, i * 2.4, rz * 1.6); });
      return g;
    }
    /* ---------------- balance scale (brass) — left pan / right pan, userData.setTilt(a) ---------------- */
    function balance() {
      const g = new THREE.Group(), brass = std('#c9a03a', .35, .15), wood = std('#5a3a22', .8);
      add(g, new THREE.BoxGeometry(1.6, .2, 1.0), wood, 0, .1, 0); add(g, cyl(.08, 2.4), brass, 0, 1.4, 0); add(g, new THREE.SphereGeometry(.14, 12, 8), brass, 0, 2.65, 0);
      const beam = new THREE.Group(); beam.position.y = 2.5; g.add(beam); add(beam, new THREE.BoxGeometry(3.2, .09, .09), brass); const pans = [];
      [-1, 1].forEach(k => { const hang = new THREE.Group(); hang.position.x = k * 1.55; beam.add(hang); merged(hang, [0, 1, 2].map(i => { const a = i / 3 * Math.PI * 2; return rodGeo(V(0, 0, 0), V(Math.cos(a) * .5, -1.2, Math.sin(a) * .5), .012, 3); }), brass, false);
        add(hang, cyl(.6, .06, 'y', 24), brass, 0, -1.22, 0); add(hang, new THREE.TorusGeometry(.6, .03, 6, 24).rotateX(Math.PI / 2), brass, 0, -1.18, 0); pans.push(hang); });
      g.userData.setTilt = a => { beam.rotation.z = a; pans.forEach(p => p.rotation.z = -a); }; g.userData.pans = pans; return g;
    }
    /* ---------------- 17th-century Dutch stepped-gable town house ---------------- */
    function dutchHouse(o = {}) {
      const g = new THREE.Group(), brick = K.M ? K.M(rep(TX.brick, 1.2, 2), o.color || '#b56a4e') : std(o.color || '#b56a4e'), white = std('#f2ece1', .7), dk = std('#2a3a2a', .7), roof = K.M ? K.M(rep(TX.roof, 2, 2), '#7a3a2a') : std('#7a3a2a');
      const W2 = 3.2, H = 6.5, D = 6;
      add(g, new THREE.BoxGeometry(W2, H, D), brick, 0, H / 2, 0);
      const gs = new THREE.Shape(); gs.moveTo(-W2 / 2, 0); const steps = 4; for (let i = 0; i < steps; i++) { const x = -W2 / 2 + i * W2 / 2 / steps, y = i * .7; gs.lineTo(x, y + .7); gs.lineTo(x + W2 / 2 / steps, y + .7); }
      gs.lineTo(0, steps * .7 + .5); for (let i = steps - 1; i >= 0; i--) { const x = W2 / 2 - i * W2 / 2 / steps, y = i * .7; gs.lineTo(x - W2 / 2 / steps, y + .7); gs.lineTo(x, y + .7); } gs.lineTo(W2 / 2, 0); gs.closePath();
      const gg = new THREE.ExtrudeGeometry(gs, { depth: .3, bevelEnabled: false }); add(g, gg, brick, 0, H, D / 2 - .3); add(g, gg, brick, 0, H, -D / 2);
      const rs = new THREE.Shape(); rs.moveTo(-W2 / 2 + .1, 0); rs.lineTo(W2 / 2 - .1, 0); rs.lineTo(0, 3.0); rs.closePath(); const rg = new THREE.ExtrudeGeometry(rs, { depth: D - .6, bevelEnabled: false }); rg.translate(0, 0, -(D - .6) / 2); add(g, rg, roof, 0, H, 0);
      const win = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) win.push(at(new THREE.BoxGeometry(.7, 1.0, .06), -.7 + c * 1.4, 1.6 + r * 1.7, D / 2 + .02)); merged(g, win, glass, false);
      merged(g, [...Array(6)].map((_, i) => { const r = Math.floor(i / 2), c = i % 2; return at(new THREE.BoxGeometry(.86, 1.16, .05), -.7 + c * 1.4, 1.6 + r * 1.7, D / 2 + .005); }), white, false);
      merged(g, [...Array(6)].map((_, i) => { const r = Math.floor(i / 2), c = i % 2; return at(new THREE.BoxGeometry(.05, 1.0, .08), -.7 + c * 1.4, 1.6 + r * 1.7, D / 2 + .05); }), white, false);
      add(g, new THREE.BoxGeometry(.9, 1.6, .06), dk, 0, .8, D / 2 + .03); add(g, cyl(.06, .5, 'z'), steelD, 0, H + 2.8, D / 2 - .2);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.06, 6.4, .06), k * W2 / 2, 3.2, D / 2 + .02)), white, false);
      return g;
    }
    /* ---------------- windmill (post/tower mill) — sails face +z ---------------- */
    function windmill() {
      const g = new THREE.Group(), wood = std('#6b4a2e', .85), wall = std('#5a4a3a', .9), sailM = std('#e8e2d0', .9, 0, { side: THREE.DoubleSide });
      add(g, cyl(2.2, 7, 'y', 8, 3.2), wall, 0, 3.5, 0); add(g, new THREE.ConeGeometry(2.6, 2.4, 8), std('#4a3a2a', .9), 0, 8.2, 0);
      add(g, new THREE.BoxGeometry(1.2, 2, .1), std('#2a2018'), 0, 1, 3.05); add(g, new THREE.TorusGeometry(2.9, .08, 4, 8).rotateX(Math.PI / 2), wood, 0, 3, 0);
      const hub = new THREE.Group(); hub.position.set(0, 7.6, 2.4); g.add(hub); add(hub, cyl(.25, .8, 'z', 10), wood);
      for (let i = 0; i < 4; i++) { const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 2; hub.add(arm); add(arm, new THREE.BoxGeometry(.18, 6.4, .15), wood, 0, 3.4, .1);
        add(arm, new THREE.PlaneGeometry(1.4, 5.0), sailM, .8, 3.8, .15); merged(arm, [...Array(6)].map((_, j) => at(new THREE.BoxGeometry(1.5, .05, .05), .8, 1.6 + j * .9, .12)), wood, false); }
      g.userData.hub = hub; return g;
    }
    /* ---------------- modern skyscraper (window-grid texture, setbacks, spire option) ---------------- */
    function skyscraperV1(o = {}) {
      const g = new THREE.Group(), w = o.w || 6, d = o.d || 6, h = o.h || 40;
      const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x2 = c.getContext('2d'); x2.fillStyle = o.color || '#7c8ea6'; x2.fillRect(0, 0, 64, 128);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) { x2.fillStyle = (x * 7 + y * 3) % 5 === 0 ? '#ffe9a8' : '#2c3a52'; x2.fillRect(3 + x * 10, 3 + y * 8, 7, 5); }
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
      const tiers = o.tiers || 3; let y0 = 0, ww = w, dd = d;
      for (let i = 0; i < tiers; i++) { const hh = h * (i === 0 ? .55 : .45 / (tiers - 1)); const m = tx.clone(); m.needsUpdate = true; m.repeat.set(ww / 6, hh / 12);
        add(g, new THREE.BoxGeometry(ww, hh, dd), new THREE.MeshStandardMaterial({ map: m, roughness: .4, metalness: .1 }), 0, y0 + hh / 2, 0); add(g, new THREE.BoxGeometry(ww + .3, .3, dd + .3), std('#d8dde6', .5), 0, y0 + hh, 0);
        y0 += hh; ww *= .72; dd *= .72; }
      if (o.spire) { add(g, new THREE.ConeGeometry(ww * .5, h * .25, 8), std('#d8dde6', .3, .2), 0, y0 + h * .125, 0); add(g, cyl(.08, h * .15), std('#d8dde6', .3, .2), 0, y0 + h * .3, 0); }
      return g;
    }
    /* ---------------- skyscraper v2: real façade depth (piers, spandrels, cornices at every setback), three styles:
       'deco' (1930s NYC setback tower, stepped crown + finial), 'modern' (glass curtain wall, mullions, mechanical penthouse),
       'slab' (1950–60s office block: ribbon windows, floor-slab lips, pilotis). Lit windows go into an emissive map (glow at night,
       not yellow squares in daylight). Rooftop water tanks on deco/modern (NYC). Units = metres; keeps V1 options (w,d,h,tiers,spire,color). */
    const _skyTex = {};
    function skyTex(style, col, seed) { const k = style + col + (seed % 4); if (_skyTex[k]) return _skyTex[k]; const c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = e.width = 128; c.height = e.height = 256;
      const g = c.getContext('2d'), ge = e.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, 128, 256); ge.fillStyle = '#000'; ge.fillRect(0, 0, 128, 256); let r = seed * 9301 + 49297; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
      if (style === 'slab') { for (let y = 0; y < 8; y++) { const yy = y * 32 + 10; const gr = g.createLinearGradient(0, yy, 0, yy + 16); gr.addColorStop(0, '#5f7590'); gr.addColorStop(1, '#2a3646'); g.fillStyle = gr; g.fillRect(0, yy, 128, 16);
          g.fillStyle = 'rgba(30,36,44,.8)'; for (let x = 0; x < 128; x += 16) g.fillRect(x, yy, 2, 16); for (let x = 0; x < 8; x++) if (rnd() < .22) { ge.fillStyle = '#ffd08a'; ge.fillRect(x * 16 + 2, yy + 2, 14, 12); } } }
      else { const cols = style === 'modern' ? 8 : 6, rows = style === 'modern' ? 16 : 14, cw = 128 / cols, rh = 256 / rows;
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const px = x * cw + (style === 'modern' ? 1 : cw * .22), py = y * rh + (style === 'modern' ? 1 : rh * .2), w = style === 'modern' ? cw - 2 : cw * .56, h = style === 'modern' ? rh - 2 : rh * .58;
          const gr = g.createLinearGradient(px, py, px + w, py + h); gr.addColorStop(0, style === 'modern' ? '#9cb6cc' : '#6c8299'); gr.addColorStop(1, style === 'modern' ? '#3b5168' : '#253142'); g.fillStyle = gr; g.fillRect(px, py, w, h);
          if (style !== 'modern') { g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(px + w / 2 - .5, py, 1, h); }
          if (rnd() < .18) { ge.fillStyle = rnd() < .5 ? '#ffd08a' : '#ffe6b8'; ge.fillRect(px, py, w, h); } }
        if (style === 'modern') { g.fillStyle = 'rgba(210,220,230,.9)'; for (let x = 0; x <= cols; x++) g.fillRect(x * cw - 1, 0, 2, 256); for (let y = 0; y <= rows; y++) g.fillRect(0, y * rh - 1, 128, 2); } }
      const t = new THREE.CanvasTexture(c), te = new THREE.CanvasTexture(e); [t, te].forEach(x => { x.colorSpace = THREE.SRGBColorSpace; x.wrapS = x.wrapT = THREE.RepeatWrapping; }); return (_skyTex[k] = [t, te]); }
    function skyscraper(o = {}) {
      const g = new THREE.Group(), seed = o.seed ?? Math.round((o.w || 6) * 13 + (o.h || 40) * 7), style = o.style || (o.tiers === 1 && (o.w || 6) > (o.h || 40) * .8 ? 'slab' : (seed % 3 === 0 ? 'modern' : 'deco'));
      const col = o.color || (style === 'deco' ? ['#c9b89a', '#b7a58a', '#d2c6ae', '#a99780'][seed % 4] : style === 'slab' ? '#c4c6c2' : '#8ea3b8'), [tx, txe] = skyTex(style, col, seed);
      const trim = std(style === 'deco' ? '#ddd2bc' : '#d6dade', .6), dark = std('#2b2f36', .7), stone = std(col, .8);
      const W = o.w || 6, D = o.d || 6, H = o.h || 40, tiers = style === 'slab' ? 1 : (o.tiers || (style === 'deco' ? 3 : 2)), floorH = style === 'slab' ? 3.6 : 3.4;
      const facade = (w, h, d, y0) => { const mk = (fw) => { const m = new THREE.MeshStandardMaterial({ map: tx.clone(), emissiveMap: txe.clone(), emissive: '#ffcf8a', emissiveIntensity: o.lit ?? .22, roughness: style === 'modern' ? .25 : .7, metalness: style === 'modern' ? .12 : 0 });
          const rx = fw / (style === 'slab' ? 16 : style === 'modern' ? 12 : 10), ry = h / (floorH * (style === 'slab' ? 8 : style === 'modern' ? 16 : 14)); m.map.repeat.set(rx, ry); m.emissiveMap.repeat.set(rx, ry); m.map.needsUpdate = m.emissiveMap.needsUpdate = true; return m; };
        const box = new THREE.BoxGeometry(w, h, d); const mats = [mk(d), mk(d), stone, stone, mk(w), mk(w)]; const m = new THREE.Mesh(box, mats); m.position.y = y0 + h / 2; m.castShadow = m.receiveShadow = true; g.add(m); };
      const ribs = [], caps = [];
      let y0 = 0, w = W, d = D;
      if (style === 'slab') { // pilotis ground floor + long body with floor-slab lips
        const piH = 4.2; for (let x = -w / 2 + 2; x <= w / 2 - 2; x += 6) [-d / 2 + 1.2, d / 2 - 1.2].forEach(z => ribs.push(at(new THREE.BoxGeometry(.7, piH, .7), x, piH / 2, z)));
        caps.push(at(new THREE.BoxGeometry(w * .7, piH - .4, d * .6), 0, (piH - .4) / 2, 0)); y0 = piH; const bh = H - piH; facade(w, bh, d, y0);
        const nf = Math.round(bh / floorH); for (let i = 0; i <= nf; i++) caps.push(at(new THREE.BoxGeometry(w + .6, .28, d + .6), 0, y0 + i * bh / nf, 0));
        for (let x = -w / 2; x <= w / 2 + .01; x += 6) [-1, 1].forEach(k => ribs.push(at(new THREE.BoxGeometry(.35, bh, .5), x, y0 + bh / 2, k * (d / 2 + .2))));
        caps.push(at(new THREE.BoxGeometry(w * .22, 3.2, d * .5), w * .2, H + 1.6, 0)); }
      else for (let i = 0; i < tiers; i++) { const hh = H * (i === 0 ? (tiers === 1 ? 1 : .58) : .42 / (tiers - 1)); facade(w, hh, d, y0);
        const step = style === 'modern' ? 3 : 2.4; // vertical piers (deco: proud stone piers; modern: thin metal fins at the corners only)
        if (style === 'deco') { for (let x = -w / 2; x <= w / 2 + .01; x += step) [-1, 1].forEach(k => ribs.push(at(new THREE.BoxGeometry(.42, hh, .36), x, y0 + hh / 2, k * (d / 2 + .12)))); for (let z = -d / 2 + step; z < d / 2 - .01; z += step) [-1, 1].forEach(k => ribs.push(at(new THREE.BoxGeometry(.36, hh, .42), k * (w / 2 + .12), y0 + hh / 2, z))); }
        else [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => ribs.push(at(new THREE.BoxGeometry(.5, hh, .5), a * w / 2, y0 + hh / 2, b * d / 2)));
        caps.push(at(new THREE.BoxGeometry(w + .7, .55, d + .7), 0, y0 + hh, 0)); if (style === 'deco') caps.push(at(new THREE.BoxGeometry(w + .35, .3, d + .35), 0, y0 + hh - .7, 0));
        if (i === 0) { const lb = Math.min(4.2, H * .07); caps.push(at(new THREE.BoxGeometry(w + .5, lb, d + .5), 0, lb / 2, 0)); } // stone base / lobby
        y0 += hh; w *= style === 'deco' ? .74 : .82; d *= style === 'deco' ? .74 : .82; }
      // crown
      if (style === 'deco') { let cw = w, cd = d, cy = y0; for (let i = 0; i < 3; i++) { const ch = 2.4 - i * .5; caps.push(at(new THREE.BoxGeometry(cw, ch, cd), 0, cy + ch / 2, 0)); cy += ch; cw *= .7; cd *= .7; }
        if (o.spire || seed % 4 === 1) { add(g, new THREE.ConeGeometry(cw * .55, H * .18, 8), std('#cfd4da', .3, .15), 0, cy + H * .09, 0); add(g, cyl(.12, H * .1), std('#cfd4da', .3, .15), 0, cy + H * .22, 0); }
        else { caps.push(at(new THREE.BoxGeometry(cw * .5, H * .06, cd * .5), 0, cy + H * .03, 0)); add(g, cyl(.08, H * .07), dark, 0, cy + H * .095, 0); } }
      else if (style === 'modern') { caps.push(at(new THREE.BoxGeometry(w * .55, 3.4, d * .55), 0, y0 + 1.7, 0)); if (o.spire) add(g, cyl(.15, H * .2), std('#cfd4da', .3, .15), 0, y0 + 3.4 + H * .1, 0); }
      // NYC rooftop water tank(s) on the first setback
      if (style !== 'slab' && seed % 2 === 0) { const tank = new THREE.Group(); tank.add(mesh(cyl(1.1, 2.4, 'y', 12).translate(0, 3.6, 0), std('#7a5a3c', .9))); tank.add(mesh(new THREE.ConeGeometry(1.2, .9, 12).translate(0, 5.25, 0), std('#4a3a2a', .9)));
        [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]].forEach(([x, z]) => tank.add(mesh(cyl(.08, 2.4).translate(x, 1.2, z), dark))); const ty = H * (tiers === 1 ? 1 : .58); tank.position.set(W * .28, ty, D * .22); g.add(tank); }
      if (ribs.length) merged(g, ribs, style === 'deco' ? trim : std('#9aa3ad', .4, .15)); if (caps.length) merged(g, caps, trim);
      const lm = []; g.traverse(m => { if (m.isMesh && Array.isArray(m.material)) m.material.forEach(x => x.emissiveMap && lm.push(x)); }); g.userData.style = style; g.userData.night = k => lm.forEach(x => x.emissiveIntensity = (o.lit ?? .22) + k * 1.1); return g;
    }
    /* ---------------- bronze muzzle-loading cannon on a naval truck carriage — x = muzzle ---------------- */
    function oldCannon() {
      const g = new THREE.Group(), bronze = std('#8a6a3a', .45, .2), wood = std('#6b4a2e', .85);
      add(g, prof([[-1.0, .3], [.6, .3], [.6, .7], [-.2, .95], [-1.0, .95]], 1.0, .05), wood); [-1, 1].forEach(k => [-.7, .4].forEach(x => { const w = add(g, cyl(.3, .14, 'z', 14), wood, x, .3, k * .52); }));
      const pr = [[-1.1, .02], [-1.05, .26], [-.9, .3], [-.5, .28], [0, .24], [1.2, .18], [1.3, .22], [1.36, .02]]; const bl = new THREE.LatheGeometry(pr.map(([x, r]) => new THREE.Vector2(r, x)), 18); bl.rotateZ(-Math.PI / 2); add(g, bl, bronze, 0, 1.05, 0);
      merged(g, [-.7, -.2, .5, 1.0].map(x => { const t = new THREE.TorusGeometry(.27, .03, 6, 16); t.rotateY(Math.PI / 2); return at(t, x, 1.05, 0); }), bronze, false); add(g, new THREE.SphereGeometry(.1, 8, 6), bronze, -1.2, 1.05, 0);
      g.userData.muzzle = V(1.4, 1.05, 0); return g;
    }


    /* ---------------- "Kryptos" (Jim Sanborn, 1990, CIA HQ courtyard), rebuilt 1:1 ----------------
       Real (CIA, GSA, Wikipedia): S-shaped copper screen ≈ 3.5 m tall, ≈ 6.1 m long, one end curling into a closed circle
       around a bubbling pool, the other opening like a scroll beside a vertical petrified tree trunk; ≈ 1,735–1,800 letters
       cut THROUGH the copper (perforated), patina streaks, granite slabs and flagstone plaza. x = along the scroll, y = up.
       API kept: userData.sheet, tex, canvas (1024×512 colour canvas, 4 vertical bands K1..K4 painted by episode 008). */
    function cipherSculpture(o = {}) {
      const g = new THREE.Group();
      const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x2 = c.getContext('2d');
      const grd = x2.createLinearGradient(0, 0, 0, 512); grd.addColorStop(0, '#b4693a'); grd.addColorStop(.55, '#9c5530'); grd.addColorStop(1, '#7d4426'); x2.fillStyle = grd; x2.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 140; i++) { const x = Math.random() * 1024, w = 2 + Math.random() * 6; const sg = x2.createLinearGradient(0, 0, 0, 512); sg.addColorStop(0, 'rgba(90,170,140,0)'); sg.addColorStop(.3 + Math.random() * .5, `rgba(${70 + Math.random() * 30},${150 + Math.random() * 50},${125 + Math.random() * 30},${.12 + Math.random() * .2})`); sg.addColorStop(1, 'rgba(90,170,140,0)'); x2.fillStyle = sg; x2.fillRect(x, 0, w, 512); }
      for (let i = 0; i < 500; i++) { x2.fillStyle = `rgba(${200 + Math.random() * 40},${120 + Math.random() * 40},${70 + Math.random() * 30},${Math.random() * .12})`; x2.fillRect(Math.random() * 1024, Math.random() * 512, 40 + Math.random() * 60, 2); }
      // perforated letters: alpha canvas (white = copper, black = hole); rows of capitals like the real cipher panels
      const a = document.createElement('canvas'); a.width = 2048; a.height = 1024; const ax = a.getContext('2d'); ax.fillStyle = '#fff'; ax.fillRect(0, 0, 2048, 1024);
      ax.font = '700 34px "Courier New", monospace'; ax.fillStyle = '#000'; const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; let rs = 12345; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
      for (let y = 70; y < 1000; y += 35) { let line = ''; for (let i = 0; i < 92; i++) line += rnd() < .015 ? '?' : AZ[Math.floor(rnd() * 26)]; ax.fillText(line, 30, y); }
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; const am = new THREE.CanvasTexture(a); am.anisotropy = 4;
      // S path in plan: closed curl around the pool (left), then the scroll opening to the right
      const CC = [-2.25, .2], R = .95, pts = [];
      for (let d = 200; d >= -60; d -= 20) { const r = d * Math.PI / 180; pts.push(V(CC[0] + Math.cos(r) * R, 0, CC[1] + Math.sin(r) * R)); }
      [[-1.25, -.72], [-.2, -.55], [.8, .05], [1.7, .7], [2.55, .9], [3.05, .75]].forEach(([x, z]) => pts.push(V(x, 0, z)));
      const curve = new THREE.CatmullRomCurve3(pts), N = 120, Y0 = .35, H = 3.5, cp = curve.getSpacedPoints(N);
      const pos = [], uv = [], idx = []; cp.forEach((p, i) => { const u = i / N, lean = .06 * Math.sin(u * Math.PI * 3); pos.push(p.x, Y0, p.z, p.x + lean, Y0 + H, p.z + lean * .5); uv.push(u, 0, u, 1); if (i) { const q = (i - 1) * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } });
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(idx); sg.computeVertexNormals();
      const cu = new THREE.MeshStandardMaterial({ map: tx, alphaMap: am, alphaTest: .5, roughness: .42, metalness: .35, side: THREE.DoubleSide });
      const sheet = add(g, sg, cu); sheet.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaMap: am, alphaTest: .5 });
      // rolled top/bottom edges + vertical seam straps between the copper plates
      const edge = y => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp.map((p, i) => V(p.x + (y > 1 ? .06 * Math.sin(i / N * Math.PI * 3) : 0), y, p.z + (y > 1 ? .03 * Math.sin(i / N * Math.PI * 3) : 0)))), 160, .04, 6);
      merged(g, [edge(Y0), edge(Y0 + H)], std('#6e3e22', .45, .4), false);
      merged(g, [.25, .5, .75].map(u => { const p = curve.getPointAt(u); return at(new THREE.BoxGeometry(.06, H, .06), p.x, Y0 + H / 2, p.z); }), std('#5e3520', .5, .4), false);
      // flagstone plaza + granite kerb under the scroll
      add(g, new THREE.BoxGeometry(8.4, .12, 4.2), std('#9a9690', .85), .3, .06, 0);
      merged(g, [...Array(13)].map((_, i) => at(new THREE.BoxGeometry(.015, .004, 4.2), -3.3 + i * .6, .122, 0)).concat([...Array(6)].map((_, i) => at(new THREE.BoxGeometry(8.4, .004, .015), .3, .122, -1.5 + i * .6))), std('#8d8984', .9), false);
      // bubbling pool inside the curl
      add(g, new THREE.CylinderGeometry(R * .86, R * .86, .26, 28), std('#6b4a44', .7), CC[0], .2, CC[1]);
      const water = add(g, new THREE.CircleGeometry(R * .8, 28).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#1e3a44', roughness: .08, metalness: .4 }), CC[0], .34, CC[1]);
      merged(g, [...Array(3)].map((_, i) => new THREE.TorusGeometry(.18 + i * .2, .012, 3, 24).rotateX(Math.PI / 2).translate(CC[0], .345, CC[1])), std('#8fb6be', .2), false);
      // petrified tree trunk at the open end: stony bark, growth rings on top
      const tg = new THREE.CylinderGeometry(.3, .4, 2.3, 11, 4); const tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) { const k = 1 + .08 * Math.sin(tp.getY(i) * 3 + i) ; tp.setX(i, tp.getX(i) * k); tp.setZ(i, tp.getZ(i) * k); } tg.computeVertexNormals();
      add(g, tg, std('#8a7258', .9, 0, { flatShading: true }), 3.35, 1.27, .85);
      add(g, new THREE.CircleGeometry(.3, 11).rotateX(-Math.PI / 2), std('#c8a77a', .7), 3.35, 2.43, .85);
      merged(g, [.1, .18, .25].map(r => new THREE.TorusGeometry(r, .01, 3, 16).rotateX(Math.PI / 2).translate(3.35, 2.435, .85)), std('#7a5c3c', .8), false);
      // layered granite slabs (red + green) beside the plaza
      merged(g, [[-3.9, -1.4, .3, '#7a4a44'], [4.2, -1.3, -.2, '#4e5a4e'], [-4.3, 1.5, .5, '#7a4a44']].map(([x, z, r]) => { const b = new THREE.BoxGeometry(.55, 2.0 + r, 1.5); b.rotateY(r); b.rotateZ(.08); return at(b, x, 1.0, z); }), std('#6e5c56', .75, 0, { flatShading: true }));
      g.userData.sheet = sheet; g.userData.tex = tx; g.userData.canvas = c; g.userData.water = water; return g;
    }
    /* ---------------- cipher sculpture V1 (generic, pre-1:1) ---------------- */
    function cipherSculptureV1(o = {}) {
      const g = new THREE.Group(); const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x2 = c.getContext('2d');
      x2.fillStyle = '#9a5a32'; x2.fillRect(0, 0, 1024, 512); for (let i = 0; i < 900; i++) { x2.fillStyle = `rgba(${60 + Math.random() * 40},${140 + Math.random() * 60},${120 + Math.random() * 40},${Math.random() * .25})`; x2.fillRect(Math.random() * 1024, Math.random() * 512, 30, 6); }
      x2.font = '700 26px "Courier New", monospace'; x2.fillStyle = '#1a0f0a'; const A2 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; let rs = 12345; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
      for (let y = 30; y < 512; y += 30) { let line = ''; for (let i = 0; i < 62; i++) line += A2[Math.floor(rnd() * 26)]; x2.fillText(line, 12, y); }
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
      const W = 6.5, H = 3.2, pg = new THREE.PlaneGeometry(W, H, 48, 8); const p = pg.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const f = x / W; p.setZ(i, Math.sin(f * Math.PI * 2) * .9 + Math.sin((y / H) * Math.PI) * .15 * f); p.setY(i, y + H / 2 + .5); }
      pg.computeVertexNormals(); const cu = new THREE.MeshStandardMaterial({ map: tx, roughness: .45, metalness: .25, side: THREE.DoubleSide }); const sheet = add(g, pg, cu);
      const edge = y => { const pts = []; for (let i = 0; i <= 48; i++) { const x = -W / 2 + W * i / 48, f = x / W; pts.push(V(x, y, Math.sin(f * Math.PI * 2) * .9 + Math.sin((y - .5) / H * Math.PI) * .15 * f)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .045, 6); };
      merged(g, [edge(.5), edge(.5 + H)], std('#6e3e22', .5, .2), false);
      add(g, new THREE.BoxGeometry(W + .6, .5, 2.4), std('#8a8d92', .7), 0, .25, 0);
      const log = add(g, cyl(.55, 3.6, 'x', 14), std('#a08a6a', .9, 0, { flatShading: true }), -1.4, .95, 1.8); log.rotation.y = .25; add(g, cyl(.56, .05, 'x', 14), std('#c9a46a', .6), .4, .95, 2.2).rotation.y = .25;
      merged(g, [[3.8, -1.2, .3], [4.6, 1.4, -.2], [-4.4, -1.6, .5]].map(([x, z, r]) => { const b = new THREE.BoxGeometry(.5, 2.2 + r, 1.4); b.rotateY(r); return at(b, x, 1.1, z); }), std('#7a7e84', .8));
      g.userData.sheet = sheet; g.userData.tex = tx; g.userData.canvas = c; return g;
    }
    /* ---------------- archive shelving with document boxes ---------------- */
    function archiveShelf(o = {}) {
      const g = new THREE.Group(), st = std('#9aa0a8', .5, .1), box = std('#c9b08a', .85), lab = std('#f2ece1', .8); const W = o.w || 4, L = o.levels || 5;
      merged(g, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => at(new THREE.BoxGeometry(.06, L * .5 + .2, .06), x * W / 2, (L * .5 + .2) / 2, z * .32)), st);
      merged(g, [...Array(L + 1)].map((_, i) => at(new THREE.BoxGeometry(W, .03, .66), 0, .08 + i * .5, 0)), st);
      const bx = [], lb = []; let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
      for (let l = 0; l < L; l++) { let x = -W / 2 + .05; while (x < W / 2 - .4) { const w = .3 + rnd() * .12; if (rnd() > .08) { bx.push(at(new THREE.BoxGeometry(w - .03, .32, .5), x + w / 2, .1 + l * .5 + .16, 0)); lb.push(at(new THREE.BoxGeometry(w * .6, .08, .01), x + w / 2, .1 + l * .5 + .2, .26)); } x += w; } }
      merged(g, bx, box); merged(g, lb, lab, false); return g;
    }
    /* ---------------- auction gavel + sound block ---------------- */
    function gavel() {
      const g = new THREE.Group(), wood = std('#6b3f26', .5);
      add(g, cyl(.18, .08, 'y', 20), wood, 0, .04, 0); const hd = new THREE.Group(); hd.position.set(0, .35, 0); g.add(hd);
      add(hd, cyl(.08, .3, 'x', 14), wood); merged(hd, [-1, 1].map(k => at(new THREE.TorusGeometry(.08, .012, 5, 14).rotateY(Math.PI / 2), k * .12, 0, 0)), std('#c9a03a', .4, .2), false);
      add(hd, cyl(.025, .6, 'z', 8), wood, 0, 0, .32); hd.position.set(0, .2, -.15); g.userData.head = hd; return g;
    }

    /* ---------------- loft helper: rings of [y,z] at x stations → faceted shell ---------------- */
    function loftGeo(st, close = true) { const pos = []; const P = (x, q) => [x, q[0], q[1]];
      for (let i = 0; i < st.length - 1; i++) { const A = st[i], B = st[i + 1], n = A.r.length; const m = close ? n : n - 1;
        for (let j = 0; j < m; j++) { const a0 = P(A.x, A.r[j]), a1 = P(A.x, A.r[(j + 1) % n]), b0 = P(B.x, B.r[j]), b1 = P(B.x, B.r[(j + 1) % n]); pos.push(...a0, ...b0, ...a1, ...a1, ...b0, ...b1); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; }
    function plate(pts, t = .06, bev = .05) { const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 1.4, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, -t / 2); return g; }
    /* ---------------- faceted stealth jet (generic F-117 style). x = nose, y = up, z = span ---------------- */
    /* ---------------- F-117A Nighthawk, rebuilt 1:1 from published dimensions (then scaled ×0.5 to fit the sets).
       Real: length 20.09 m, span 13.21 m, height 3.78 m, leading-edge sweep 67.5° from the nose apex, faceted body,
       forward-swept trailing edge with exhaust deck between, V-tail canted outboard, gold-tinted faceted canopy. x = nose. */
    function stealthJet(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale || .5); root.add(g);
      const skin = std(o.color || '#3b3f47', .5, .12, { flatShading: true, side: THREE.DoubleSide }), seam = std('#23262b', .7), glassG = std('#7a6630', .15, .45, { flatShading: true, side: THREE.DoubleSide }), dark = std('#141518', .85);
      const NOSE = 10.05, TAN = Math.tan(67.5 * Math.PI / 180), wLE = x => Math.max(0, (NOSE - x) / TAN);
      const lerpT = (T, x) => { for (let i = 1; i < T.length; i++) if (x >= T[i][0]) { const a = T[i - 1], b = T[i], k = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * k; } return T[T.length - 1][1]; };
      const BODY = [[NOSE, 0], [4.5, 2.3], [-5.6, 2.3], [-7.9, 2.2], [-10.05, 1.95]], TOP = [[NOSE, 0], [8.5, .42], [7.0, .92], [6.0, 1.5], [4.0, 1.62], [2.0, 1.52], [-1, 1.32], [-4, 1.08], [-6, .92], [-8, .7], [-10.05, .42]],
            LOW = [[NOSE, 0], [8, .34], [5, .58], [0, .64], [-5, .6], [-8, .46], [-10.05, .3]];
      const wB = x => Math.min(wLE(x), lerpT(BODY, x)), yTop = x => lerpT(TOP, x), yLow = x => lerpT(LOW, x);
      const ring = x => { const w = wB(x), h = yTop(x), l = yLow(x); if (w < .001) return [...Array(8)].map(() => [0, 0]);
        const zs = Math.min(w * .58, 1.35), ys = h * (x > 2 ? .66 : .6);
        return [[h, 0], [ys, zs], [.04, w], [-l * .55, w * .72], [-l, 0], [-l * .55, -w * .72], [.04, -w], [ys, -zs], [h, 0], [h, 0]].slice(0, 8); };
      const XS = [NOSE, 9.4, 8.5, 7.6, 7.0, 6.0, 5.0, 4.5, 3.0, 2.0, .5, -1, -2.5, -4, -5.6, -6.8, -7.9, -9, -10.05];
      add(g, loftGeo(XS.map(x => ({ x, r: ring(x) }))), skin);
      // tail cap
      { const r = ring(-10.05); const sh = new THREE.Shape(r.map(([y, z]) => new THREE.Vector2(z, y))); const cap = new THREE.ShapeGeometry(sh); cap.rotateY(Math.PI / 2); add(g, cap, skin, -10.05, 0, 0); }
      // wings: faceted panels outboard of the body (sharp leading edge, ridge at ~40% chord, forward-swept trailing edge)
      [-1, 1].forEach(k => { const rLE = [4.5, 0, 2.3], tLE = [NOSE - 6.6 * TAN, 0, 6.6], tTE = [-7.9, 0, 6.6], rTE = [-5.6, 0, 2.3];
        const rR = [rLE[0] + (rTE[0] - rLE[0]) * .4, .55, 2.3], tR = [tLE[0] + (tTE[0] - tLE[0]) * .45, .09, 6.6], lo = y => -y;
        const rLo = [rLE[0] + (rTE[0] - rLE[0]) * .4, -.12, 2.3], tLo = [tR[0], -.03, 6.6];
        const tri = [rLE, tLE, tR, rLE, tR, rR, rR, tR, tTE, rR, tTE, rTE, rLE, rLo, tLo, rLE, tLo, tLE, rLo, rTE, tTE, rLo, tTE, tLo, tLE, tLo, tR, tR, tLo, tTE];
        const pos = []; tri.forEach(([x, y, z]) => pos.push(x, y, z * k)); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
        add(g, geo, skin);
        // serrated panel seams on the wing upper facets
        const zz = []; for (let i = 0; i < 9; i++) { const t = .12 + i * .09; const x = rR[0] + (tR[0] - rR[0]) * t, z = (2.3 + (6.6 - 2.3) * t) * k, y = .55 + (.09 - .55) * t; zz.push(at(new THREE.BoxGeometry(.5, .02, .04).rotateY(i % 2 ? .6 : -.6), x - .6, y + .01, z)); }
        merged(g, zz, seam, false);
        const nav = add(g, new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: k > 0 ? '#34e07a' : '#ff3b30' }), -6.8, .02, k * 6.62); nav.layers.set(L_FX); });
      // canopy: gold-tinted faceted windscreen + side windows, with dark frames
      const cX = [7.15, 6.0, 4.9, 3.9], cs = cX.map((x, i) => { const w = wB(x), h = yTop(x), zs = Math.min(w * .58, 1.35), ys = h * .66, e = .025;
        return { x, r: [[ys + e + .02, -zs * .78], [h * .92 + e, -zs * .38], [h + e, 0], [h * .92 + e, zs * .38], [ys + e + .02, zs * .78]] }; });
      add(g, loftGeo(cs, false), glassG);
      merged(g, [6.0, 4.9].map(x => at(new THREE.BoxGeometry(.08, .06, wB(x) * .95), x, yTop(x) + .07, 0)), seam, false);
      merged(g, [-1, 1].map(k => rodGeo(V(7.1, yTop(7.1) * .7, k * .3), V(4.0, yTop(4.0) + .04, k * .55), .03, 4)), seam, false);
      // intakes (grilled) on the upper body behind the cockpit
      [-1, 1].forEach(k => { const ig = new THREE.Group(); ig.position.set(2.6, .92, k * 1.62); ig.rotation.x = k * .62; g.add(ig);
        add(ig, new THREE.BoxGeometry(1.9, .62, .08), dark, 0, 0, 0); merged(ig, [...Array(9)].map((_, i) => at(new THREE.BoxGeometry(.04, .6, .1), -.8 + i * .2, 0, k * .01)), seam, false);
        merged(ig, [...Array(4)].map((_, i) => at(new THREE.BoxGeometry(1.86, .03, .1), 0, -.24 + i * .16, k * .01)), seam, false); });
      // exhaust deck: wide slot + serrated lip
      add(g, new THREE.BoxGeometry(1.7, .06, 3.0), dark, -9.0, yTop(-9) - .02, 0);
      { const tz = []; for (let i = 0; i < 8; i++) { const z = -1.75 + i * .5; const sh = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(.5, 0), new THREE.Vector2(.25, .55)]); const tg = new THREE.ShapeGeometry(sh); tg.rotateX(-Math.PI / 2); tg.rotateY(-Math.PI / 2); tz.push(at(tg, -10.05, .3, z)); } merged(g, tz, skin, false); }
      // V-tail (ruddervators): swept, canted 40° outboard
      [-1, 1].forEach(k => { const t = plate([[0, 0], [-4.1, 0], [-4.7, 3.0], [-2.9, 3.0]], .1, .06); const m = add(g, t, skin, -5.0, yTop(-5.0) - .05, k * .85); m.rotation.x = k * (50 * Math.PI / 180); if (k < 0) m.position.z -= .1; });
      // pitot probes on the nose apex
      merged(g, [[.18, 0], [.06, .26], [.06, -.26], [-.08, 0]].map(([y, z]) => rodGeo(V(NOSE - .4, y, z), V(NOSE + .9, y, z), .022, 6)), steel, false);
      // bomb bay with outboard-hinged doors + bomb (API: bay(a))
      add(g, new THREE.BoxGeometry(4.6, .3, 1.9), std('#16181b', .8), -1.2, -yLow(-1.2) + .14, 0);
      const doors = [-1, 1].map(k => { const d = new THREE.Group(); d.position.set(-1.2, -yLow(-1.2) - .02, k * .96); g.add(d); add(d, new THREE.BoxGeometry(4.6, .05, .95), skin, 0, 0, -k * .48);
        merged(d, [...Array(7)].map((_, i) => at(new THREE.BoxGeometry(.34, .055, .06).rotateY(.8), -2.0 + i * .66, 0, -k * .95)), seam, false); return [d, k]; });
      const bomb = new THREE.Group(); add(bomb, cyl(.25, 2.8, 'x', 12), std('#6b6f4a', .6)); add(bomb, new THREE.ConeGeometry(.25, .7, 12).rotateZ(-Math.PI / 2), std('#6b6f4a', .6), 1.75, 0, 0);
      merged(bomb, [0, 1, 2, 3].map(i => at(new THREE.BoxGeometry(.55, .02, .38), -1.2, 0, 0).rotateX(i * Math.PI / 2)), seam, false); bomb.position.set(-1.2, -yLow(-1.2) - .2, 0); g.add(bomb); bomb.visible = false;
      root.userData.bay = a => { doors.forEach(([d, k]) => d.rotation.x = k * a * 1.4); bomb.visible = a > .3; };
      // landing gear (tricycle), wheels touch y = -1.96 (= -0.98 after ×0.5 scale)
      const gear = new THREE.Group(); g.add(gear);
      [[5.6, 0, .34], [-2.3, 2.0, .44], [-2.3, -2.0, .44]].forEach(([x, z, r]) => { const top = -yLow(x) + .05; merged(gear, [at(cyl(.09, (top - (-1.96 + r)), 'y', 8), x, (top + (-1.96 + r)) / 2, z), at(new THREE.BoxGeometry(.5, .05, .05), x - .2, -1.0, z)], steel);
        const w = wheel(r, .28); w.position.set(x, -1.96 + r, z); gear.add(w);
        add(gear, new THREE.BoxGeometry(1.2, .04, .5), skin, x, -yLow(x) - .2, z + (z ? Math.sign(z) * .34 : .34)).rotation.x = (z ? Math.sign(z) : 1) * 1.2; });
      root.userData.gear = gear; root.userData.seam = seam; return root;
    }
    function stealthJetV1(o = {}) {
      const g = new THREE.Group(), skin = std(o.color || '#3d424a', .55, .1, { flatShading: true, side: THREE.DoubleSide }), seam = std('#24272c', .7), glassG = std('#6a5a2e', .18, .15, { flatShading: true });
      const W = [[2.6, 0], [-2.6, 4.3], [-3.35, 4.05], [-2.45, 2.3], [-4.6, 1.25], [-3.95, 0], [-4.6, -1.25], [-2.45, -2.3], [-3.35, -4.05], [-2.6, -4.3]];
      const wing = plate(W, .05, .06); wing.rotateX(Math.PI / 2); add(g, wing, skin, 0, .05, 0);
      const S = [[5.0, 0, 0], [4.0, .34, .26], [2.8, .7, .58], [1.6, 1.0, .84], [.2, 1.35, .9], [-1.5, 1.5, .76], [-3.2, 1.3, .46], [-4.35, .85, .12]];
      const ring = (w, h) => w === 0 ? [[.06, 0], [.06, 0], [.06, 0], [.06, 0], [.06, 0], [.06, 0], [.06, 0]] : [[-.06, -w * .85], [h * .33, -w], [h * .8, -w * .45], [h, 0], [h * .8, w * .45], [h * .33, w], [-.06, w * .85]];
      const fus = loftGeo(S.map(([x, w, h]) => ({ x, r: ring(w, h) }))); add(g, fus, skin);
      const hAt = x => { for (let i = 1; i < S.length; i++) if (x >= S[i][0]) { const a = S[i - 1], b = S[i], k = (x - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; } return [.85, .12]; };
      const cs = [3.5, 2.7, 1.9].map((x, i) => { const [w, h] = hAt(x), e = [.02, .1, .03][i]; return { x, r: [[h * .8 + .01, -w * .46], [h * .93 + e, -w * .2], [h + e + .02, 0], [h * .93 + e, w * .2], [h * .8 + .01, w * .46]] }; });
      add(g, loftGeo(cs, false), glassG, 0, 0, 0);
      merged(g, [2.7, 1.9].map(x => { const [w, h] = hAt(x); return at(new THREE.BoxGeometry(.04, .05, w * .9), x, h + .06, 0); }), seam, false);
      // intakes with grilles, exhaust slots
      [-1, 1].forEach(k => { const ib = add(g, new THREE.BoxGeometry(.9, .32, .46), skin, .45, .62, k * .98, 0, 0, -k * .0); ib.rotation.x = k * .5;
        const gr = []; for (let i = 0; i < 7; i++) gr.push(at(new THREE.BoxGeometry(.02, .3, .44), .9 + .01, 0, 0).translate(0, 0, 0)); const grl = merged(g, [...Array(6)].map((_, i) => at(new THREE.BoxGeometry(.03, .03, .42), .91, .52 + i * .045, k * .98)), seam, false);
        add(g, new THREE.BoxGeometry(.02, .26, .4), std('#121315', .9), .905, .64, k * .98);
        add(g, new THREE.BoxGeometry(.9, .07, .62), std('#16171a', .8), -4.1, .2, k * .62, 0, k * .12, 0); add(g, new THREE.BoxGeometry(.95, .03, .7), seam, -4.1, .25, k * .62, 0, k * .12, 0); });
      // V tails
      [-1, 1].forEach(k => { const t = plate([[0, 0], [-1.25, 0], [-1.65, 1.5], [-1.05, 1.5]], .04, .04); t.rotateY(0); const m = add(g, t, skin, -3.0, .4, k * .55); m.rotation.x = -k * .7; });
      // pitot probes, nav lights, seams
      merged(g, [[0, .18, 0], [0, .1, .16], [0, .1, -.16], [0, .04, 0]].map(([_, y, z]) => rodGeo(V(4.7, y, z), V(5.35, y, z), .015, 6)), steel, false);
      [[-1, '#ff3b30'], [1, '#34e07a']].forEach(([k, c]) => { const l = add(g, new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: c }), -2.7, .08, k * 4.25); l.layers.set(L_FX); });
      const zz = []; [[-1.2, 1.1], [-1.2, -1.1]].forEach(([x, z]) => { for (let i = 0; i < 6; i++) zz.push(at(new THREE.BoxGeometry(.24, .01, .02), x + (i % 2) * .1, .135, z + i * .12 * Math.sign(z)).rotateY(0)); });
      [[0, 2.2], [0, -2.2], [-1, 3.2], [-1, -3.2]].forEach(([x, z]) => zz.push(at(new THREE.BoxGeometry(1.2, .012, .02), x, .085, z)));
      merged(g, zz, seam, false);
      // bomb bay (doors hinge outboard) + gear
      add(g, new THREE.BoxGeometry(2.4, .2, 1.0), std('#16181b', .8), 0, -.02, 0);
      const doors = [-1, 1].map(k => { const d = new THREE.Group(); d.position.set(0, -.07, k * .52); g.add(d); add(d, new THREE.BoxGeometry(2.4, .03, .5), skin, 0, 0, -k * .25);
        merged(d, [...Array(5)].map((_, i) => at(new THREE.BoxGeometry(.18, .032, .04).rotateY(.8), -1.0 + i * .5, 0, -k * .5)), seam, false); return [d, k]; });
      const bomb = new THREE.Group(); add(bomb, cyl(.13, 1.5, 'x', 10), std('#6b6f4a', .6), 0, 0, 0); add(bomb, new THREE.ConeGeometry(.13, .4, 10).rotateZ(-Math.PI / 2), std('#6b6f4a', .6), .95, 0, 0);
      merged(bomb, [0, 1, 2, 3].map(i => at(new THREE.BoxGeometry(.3, .01, .2), -.65, 0, 0).rotateX(i * Math.PI / 2)), seam, false); bomb.position.set(0, -.08, 0); g.add(bomb); bomb.visible = false;
      g.userData.bay = a => { doors.forEach(([d, k]) => d.rotation.x = k * a * 1.4); bomb.visible = a > .3; };
      const gear = new THREE.Group(); g.add(gear); [[3.0, 0], [-1.0, 1.1], [-1.0, -1.1]].forEach(([x, z]) => { merged(gear, [at(cyl(.05, .75, 'y', 8), x, -.42, z)], steel); const w = wheel(.2, .14); w.position.set(x, -.78, z); gear.add(w); });
      g.userData.gear = gear; g.userData.seam = seam; return g;
    }
    /* ---------------- SAM missile (generic S-125 style). x = nose ---------------- */
    function samMissile() {
      const g = new THREE.Group(), wht = painted('#dcdccd', .55), ol = painted('#5e6a4a', .7);
      add(g, cyl(.2, 2.6, 'x', 16), wht, .9, 0, 0); add(g, new THREE.ConeGeometry(.2, .9, 16).rotateZ(-Math.PI / 2), wht, 2.65, 0, 0);
      add(g, cyl(.31, 1.7, 'x', 16), ol, -1.25, 0, 0); add(g, cyl(.31, .12, 'x', 16, .2), ol, -.36, 0, 0); add(g, cyl(.24, .18, 'x', 12, .3), steelD, -2.15, 0, 0);
      const f = [], c = [], m = []; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4;
        f.push(at(plate([[0, 0], [-.8, 0], [-.9, .75], [-.55, .75]], .03, .02), -1.25, .25, 0).rotateX(a)); m.push(at(plate([[0, 0], [-.9, 0], [-.9, .32], [-.4, .32]], .025, .015), .2, .18, 0).rotateX(a)); c.push(at(plate([[0, 0], [-.3, 0], [-.3, .16]], .02, .01), 2.1, .18, 0).rotateX(a)); }
      merged(g, f, ol); merged(g, [...m, ...c], wht); merged(g, [-.3, 1.0, 2.0].map(x => { const t = new THREE.TorusGeometry(.205, .01, 4, 20); t.rotateY(Math.PI / 2); return at(t, x, 0, 0); }), steelD, false);
      return g;
    }
    /* ---------------- SAM launcher: outriggers, turntable, elevating arm with 2 missiles ---------------- */
    function samLauncher() {
      const g = new THREE.Group(), ol = painted('#59654a', .75), olD = painted('#46503a', .8);
      merged(g, [0, 1, 2, 3].map(i => { const b = new THREE.BoxGeometry(2.6, .18, .26); b.translate(1.3, .12, 0); b.rotateY(i * Math.PI / 2 + Math.PI / 4); return b; }), olD);
      merged(g, [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 + Math.PI / 4; return at(cyl(.22, .12, 'y', 12), Math.cos(a) * 2.5, .06, -Math.sin(a) * 2.5); }), steelD);
      add(g, cyl(1.0, .5, 'y', 20), olD, 0, .45, 0); const yaw = new THREE.Group(); yaw.position.y = .7; g.add(yaw);
      add(yaw, cyl(.9, .3, 'y', 20), ol, 0, .15, 0); add(yaw, new THREE.BoxGeometry(.8, .7, .6), ol, -.5, .6, .7); add(yaw, new THREE.BoxGeometry(.35, .3, .02), glass, -.3, .7, 1.01);
      merged(yaw, [-1, 1].map(k => at(new THREE.BoxGeometry(.6, 1.2, .14), .2, .9, k * .55)), ol);
      const el = new THREE.Group(); el.position.set(.2, 1.4, 0); yaw.add(el); add(el, cyl(.12, 1.3, 'z', 10), steelD);
      const ms = [-1, 1].map(k => { add(el, new THREE.BoxGeometry(5.2, .12, .16), ol, .6, .12, k * .55); merged(el, [-1.2, .4, 2.0].map(x => at(new THREE.BoxGeometry(.12, .3, .12), x, .3, k * .55)), steel, false); const m = samMissile(); m.position.set(.4, .62, k * .55); el.add(m); return m; });
      merged(yaw, [...Array(6)].map((_, i) => at(new THREE.BoxGeometry(.05, .05, .5), -.95, .2 + i * .18, .7)), steel, false);
      g.userData.yaw = yaw; g.userData.elev = el; g.userData.missiles = ms; return g;
    }
    /* ---------------- radar van: box body on wheels + rotating dish head ---------------- */
    function radarVan() {
      const g = new THREE.Group(), ol = painted('#56634a', .75), olD = painted('#444e38', .8);
      add(g, new THREE.BoxGeometry(5.2, .2, 2.2), olD, 0, .75, 0); add(g, new THREE.BoxGeometry(4.6, 1.9, 2.2), ol, -.3, 1.8, 0);
      merged(g, [-1.8, -.6, .6, 1.8].map(x => at(new THREE.BoxGeometry(.04, 1.8, 2.24), x - .3, 1.8, 0)), olD, false);
      add(g, new THREE.BoxGeometry(.8, 1.4, .05), olD, 1.2, 1.5, 1.11); add(g, cyl(.03, .1, 'z', 6), chrome, .9, 1.5, 1.16);
      merged(g, [[-1.7, 1.12], [1.4, 1.12], [-1.7, -1.12], [1.4, -1.12]].map(([x, z]) => at(new THREE.BoxGeometry(.9, .1, .1), x, .45, z)), steelD, false);
      [[-1.7, 1], [1.4, 1], [-1.7, -1], [1.4, -1]].forEach(([x, z]) => { const w = wheel(.45, .32); w.position.set(x, .45, z * 1.05); g.add(w); });
      add(g, new THREE.BoxGeometry(.9, .2, .2), steelD, 2.9, .6, 0); merged(g, [...Array(3)].map((_, i) => at(cyl(.04, .9, 'y', 6), 2.0 + i * .02, .3, -.95 + i * .95)), steel, false);
      const head = new THREE.Group(); head.position.set(-.3, 2.75, 0); g.add(head); add(head, cyl(.25, .5, 'y', 12), steelD, 0, .25, 0);
      const dish = new THREE.LatheGeometry([...Array(9)].map((_, i) => new THREE.Vector2(i * .16, (i * .16) ** 2 * .45)), 24); dish.rotateZ(Math.PI / 2);
      const dm = std('#cfd2cc', .5, .05, { side: THREE.DoubleSide }); add(head, dish, dm, .1, 1.2, 0);
      merged(head, [0, 1, 2].map(i => rodGeo(V(.1, 1.2 + Math.cos(i * 2.1) * 1.2, Math.sin(i * 2.1) * 1.2), V(-.55, 1.2, 0), .025)), steel); add(head, cyl(.1, .25, 'x', 8), steelD, -.6, 1.2, 0);
      add(head, new THREE.BoxGeometry(.2, .6, 2.4), ol, .2, .5, 0); merged(head, [...Array(8)].map((_, i) => at(new THREE.BoxGeometry(.22, .04, .02), .2, .3 + i * .06, -1.1 + i * .3)), steel, false);
      g.userData.head = head; return g;
    }
    /* ---------------- 1970s mainframe row: tape cabinets, light panels, console + CRT ---------------- */
    function mainframe(n = 4) {
      const g = new THREE.Group(), cab = std('#d9d2bd', .6), blu = std('#3b5d8a', .6), dk = std('#2a2c30', .7), reels = [], lights = [];
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 1.05, tape = i % 2 === 0;
        add(g, new THREE.BoxGeometry(1, 2, .8), cab, x, 1, 0); add(g, new THREE.BoxGeometry(1.02, .22, .82), blu, x, 1.92, 0); add(g, new THREE.BoxGeometry(1.02, .1, .82), dk, x, .05, 0);
        if (tape) { add(g, new THREE.BoxGeometry(.8, .95, .02), std('#9fb4c4', .15, .05, { transparent: true, opacity: .45 }), x, 1.3, .42);
          [1.55, 1.05].forEach(y => { const r = new THREE.Group(); r.position.set(x, y, .4); g.add(r); add(r, cyl(.2, .04, 'z', 20), std('#e8e4da', .4), 0, 0, 0); add(r, cyl(.12, .05, 'z', 16), std('#4a3a2a', .7)); merged(r, [0, 1, 2].map(k => at(new THREE.BoxGeometry(.03, .34, .01), 0, 0, .03).rotateZ(k * 2.09)), dk, false); reels.push(r); });
          add(g, new THREE.BoxGeometry(.6, .2, .05), dk, x, .55, .41); }
        else { const lm = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const l = mesh(new THREE.BoxGeometry(.06, .06, .03), new THREE.MeshBasicMaterial({ color: (r + c) % 3 ? '#ff5a3a' : '#ffd24a' }), false); l.position.set(x - .28 + c * .11, 1.65 - r * .11, .41); l.layers.set(L_FX); g.add(l); lights.push(l); }
          merged(g, [...Array(5)].map((_, k) => at(new THREE.BoxGeometry(.8, .02, .02), x, .4 + k * .12, .41)), dk, false); merged(g, [...Array(6)].map((_, k) => at(cyl(.025, .03, 'z', 8), x - .3 + k * .12, .95, .41)), chrome, false); } }
      const con = new THREE.Group(); con.position.set(0, 0, 1.6); g.add(con); add(con, new THREE.BoxGeometry(1.8, .75, .8), cab, 0, .375, 0); add(con, new THREE.BoxGeometry(1.8, .05, .85), blu, 0, .77, 0);
      add(con, new THREE.BoxGeometry(.9, .06, .3), dk, 0, .82, .15).rotation.x = .12; merged(con, [...Array(30)].map((_, k) => at(new THREE.BoxGeometry(.06, .03, .06), -.4 + (k % 10) * .09, .86, .07 + Math.floor(k / 10) * .08)), std('#ece7da', .5), false);
      add(con, new THREE.BoxGeometry(.6, .5, .5), cab, -.4, 1.05, -.15); const scr = mesh(new THREE.PlaneGeometry(.44, .34), new THREE.MeshBasicMaterial({ color: '#3cff7a' }), false); scr.position.set(-.4, 1.07, .105); scr.layers.set(L_FX); con.add(scr);
      g.userData.reels = reels; g.userData.lights = lights; g.userData.screen = scr; return g;
    }
    /* ---------------- hardened aircraft shelter: concrete half-barrel, ribs, back wall, doors ---------------- */
    function shelter(o = {}) {
      const g = new THREE.Group(), R = o.r || 6.5, L = o.l || 16, con = new THREE.MeshStandardMaterial({ map: rep(TX.stone, 4, 3), color: '#a8a59c', roughness: .9, side: THREE.DoubleSide });
      const sh = new THREE.CylinderGeometry(R, R, L, 28, 1, true, -Math.PI / 2, Math.PI); sh.rotateX(-Math.PI / 2); add(g, sh, con, 0, 0, 0);
      const sh2 = new THREE.CylinderGeometry(R + .6, R + .6, L, 28, 1, true, -Math.PI / 2, Math.PI); sh2.rotateX(-Math.PI / 2); add(g, sh2, con, 0, 0, 0);
      merged(g, [-L / 2, L / 2].map(z => at(new THREE.RingGeometry(R, R + .6, 28, 1, 0, Math.PI), 0, 0, z)), con);
      const back = new THREE.CircleGeometry(R, 28, 0, Math.PI); add(g, back, con, 0, 0, -L / 2 + .02);
      merged(g, [...Array(6)].map((_, i) => at(new THREE.TorusGeometry(R + .62, .1, 4, 28, Math.PI), 0, 0, -L / 2 + 1.5 + i * (L - 3) / 5)), std('#8e8b83', .9));
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.8, R + .4, .8), k * (R + .3), (R + .4) / 2, L / 2 + .2)), con);
      const lm = []; for (let i = 0; i < 5; i++) { const l = mesh(new THREE.BoxGeometry(.3, .12, .12), new THREE.MeshBasicMaterial({ color: '#ffe9a8' }), false); l.position.set(-R * .6 + i * R * .3, R * .9 - Math.abs(i - 2) * .6, -L / 2 + .3); l.layers.set(L_FX); g.add(l); lm.push(l); }
      return g;
    }
    /* ---------------- parachute: striped canopy + shroud lines ---------------- */
    function parachute(o = {}) {
      const g = new THREE.Group(), tx = stripeTex(o.a || '#f07a2a', o.b || '#f4efe4', 12, true); tx.repeat.set(1, 1);
      const cg = new THREE.SphereGeometry(2, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2.6); add(g, cg, new THREE.MeshStandardMaterial({ map: tx, roughness: .8, side: THREE.DoubleSide }), 0, 0, 0);
      const rr = 2 * Math.sin(Math.PI / 2.6), ry = 2 * Math.cos(Math.PI / 2.6); merged(g, [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return rodGeo(V(Math.cos(a) * rr, ry, Math.sin(a) * rr), V(0, -2.4, 0), .008, 4); }), std('#e8e2d6', .8), false);
      add(g, new THREE.TorusGeometry(rr, .03, 4, 24).rotateX(Math.PI / 2), std('#c9581a', .8), 0, ry, 0); return g;
    }

    /* ---------------- bat (x = nose, z = span). userData.flap(a), optional tiny incendiary ---------------- */
    function batV1(o = {}) {
      const g = new THREE.Group(), fur = std(o.fur || '#4a3428', .95), mem = std(o.wing || '#3a2a24', .85, 0, { side: THREE.DoubleSide }), bone = std('#241a16', .8);
      add(g, new THREE.SphereGeometry(1, 10, 8).scale(.17, .1, .09), fur); add(g, new THREE.SphereGeometry(.075, 10, 8), fur, .16, .03, 0);
      merged(g, [-1, 1].map(k => at(new THREE.ConeGeometry(.03, .09, 6), .15, .11, k * .04)), fur, false); add(g, new THREE.ConeGeometry(.02, .05, 6).rotateZ(-Math.PI / 2), fur, .24, .02, 0);
      merged(g, [-1, 1].map(k => at(new THREE.SphereGeometry(.012, 6, 4), .215, .05, k * .028)), std('#f2d36a', .3), false);
      const wings = [-1, 1].map(k => { const w = new THREE.Group(); w.position.set(.02, .02, k * .07); g.add(w);
        const pts = [[.1, 0], [.14, .26], [.05, .5], [-.02, .42], [-.09, .45], [-.12, .3], [-.18, .26], [-.14, .1], [-.16, 0]];
        const sh = plate(pts, .004, .002); sh.rotateX(Math.PI / 2); if (k < 0) sh.scale(1, 1, -1); add(w, sh, mem);
        merged(w, [[.12, .13], [.14, .26], [.05, .5], [-.09, .45], [-.18, .26]].map(([x, z]) => rodGeo(V(.02, 0, 0), V(x, .004, z * k), .006, 4)), bone, false); return [w, k]; });
      merged(g, [-1, 1].map(k => at(cyl(.008, .07, 'x', 4), -.2, -.02, k * .03)), bone, false);
      if (o.bomb) { add(g, cyl(.028, .14, 'x', 8), std('#8a8f96', .4, .15), -.02, -.1, 0); add(g, cyl(.006, .05, 'y', 4), std('#d23a2a', .5), -.08, -.1, 0); merged(g, [-1, 1].map(k => at(new THREE.TorusGeometry(.04, .006, 4, 10, Math.PI).rotateY(Math.PI / 2), -.02 + k * .03, -.07, 0)), std('#c9a46a', .6), false); }
      g.userData.flap = a => wings.forEach(([w, k]) => w.rotation.x = -k * a); return g;
    }
    /* ---- Mexican free-tailed bat (Tadarida brasiliensis), as used by Project X-Ray.
       real: head-body ~9 cm, span ~30 cm (×0.3 span/body ≈ 3.3), long narrow pointed wings (molossid), big forward ears joined at the brow,
       wrinkled lip, short snout, tail running free past the tail membrane. Model units: body length .3 → span ~1.0. API: flap(a), wings = child Groups. */
    function bat(o = {}) {
      const g = new THREE.Group(), fur = std(o.fur || '#4e392b', .95), furD = std('#33241b', .95), mem = std(o.wing || '#3b2b25', .8, 0, { side: THREE.DoubleSide }), bone = std('#2a1e19', .8), skin = std('#4a3830', .7);
      // body: tapered torso, belly a touch lighter
      add(g, new THREE.SphereGeometry(1, 14, 10).scale(.15, .085, .075), fur, -.01, 0, 0);
      add(g, new THREE.SphereGeometry(1, 12, 8).scale(.11, .05, .06), std('#7a5a40', .95), .0, -.03, 0);
      // head + snout + wrinkled lip
      add(g, new THREE.SphereGeometry(.068, 12, 10).scale(1.05, .9, 1), fur, .155, .03, 0);
      add(g, new THREE.SphereGeometry(.036, 10, 8).scale(1.3, .8, 1), skin, .215, .012, 0);
      merged(g, [-1, 1].map(k => at(new THREE.TorusGeometry(.016, .004, 4, 8, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI / 2), .222, .0, k * .012)), furD, false);
      add(g, new THREE.SphereGeometry(.007, 6, 4), std('#1b1519', .4), .262, .018, 0);
      // eyes: small, dark, glossy
      merged(g, [-1, 1].map(k => at(new THREE.SphereGeometry(.011, 8, 6), .2, .05, k * .033)), std('#120d0c', .15), false);
      merged(g, [-1, 1].map(k => at(new THREE.SphereGeometry(.0035, 4, 3), .208, .056, k * .036)), std('#ffffff', .2), false);
      // ears: broad, rounded, tipped forward, meeting over the brow
      [-1, 1].forEach(k => { const e = add(g, new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI * .5).scale(.05, .04, .01), skin, .175, .085, k * .032);
        e.rotation.order = 'YXZ'; e.rotation.set(k * .35, k * .5, -1.05); });
      // wings: narrow, pointed; leading edge shoulder→wrist→tip, trailing edge scallops between fingers to ankle
      const wings = [-1, 1].map(k => { const w = new THREE.Group(); w.position.set(.03, .025, k * .065); g.add(w);
        const pts = [[.05, 0], [.1, .2], [.06, .33], [-.03, .54], [-.06, .44], [-.08, .37], [-.1, .28], [-.13, .19], [-.15, .1], [-.19, .02], [-.12, 0]];
        const sh = plate(pts, .004, .002); sh.rotateX(Math.PI / 2); if (k < 0) sh.scale(1, 1, -1); add(w, sh, mem);
        const wr = V(.1, .004, .2 * k);
        merged(w, [rodGeo(V(.03, .004, 0), wr, .009, 5), rodGeo(wr, V(-.03, .004, .54 * k), .005, 4), rodGeo(wr, V(-.075, .004, .385 * k), .005, 4), rodGeo(wr, V(-.12, .004, .2 * k), .005, 4), rodGeo(wr, V(.125, .004, .23 * k), .007, 4)], bone, false);
        return [w, k]; });
      // legs + tail membrane + free tail
      merged(g, [-1, 1].map(k => rodGeo(V(-.13, -.02, k * .04), V(-.2, -.02, k * .05), .008, 4)), bone, false);
      const um = plate([[-.13, -.045], [-.2, -.05], [-.25, 0], [-.2, .05], [-.13, .045]], .003, .001); um.rotateX(Math.PI / 2); add(g, um, mem, 0, -.02, 0);
      add(g, rodGeo(V(-.14, -.018, 0), V(-.32, -.03, 0), .007, 5), skin);
      if (o.bomb) { add(g, cyl(.028, .14, 'x', 8), std('#8a8f96', .4, .15), -.02, -.1, 0); add(g, cyl(.006, .05, 'y', 4), std('#d23a2a', .5), -.08, -.1, 0); merged(g, [-1, 1].map(k => at(new THREE.TorusGeometry(.04, .006, 4, 10, Math.PI).rotateY(Math.PI / 2), -.02 + k * .03, -.07, 0)), std('#c9a46a', .6), false); }
      g.userData.flap = a => wings.forEach(([w, k]) => w.rotation.x = -k * a); return g;
    }
    /* ---------------- bat bomb canister: split shell, stacked "ice-tray" decks ---------------- */
    function batCanister() {
      const g = new THREE.Group(), sh = painted('#7c8466', .6), dk = std('#3a3c38', .7), tray = std('#d8cfb4', .8), batM = std('#3e2c24', .95);
      const halves = [-1, 1].map(k => { const h = new THREE.Group(); g.add(h); const c = new THREE.CylinderGeometry(.42, .42, 2.0, 24, 1, true, k > 0 ? 0 : Math.PI, Math.PI); c.rotateZ(-Math.PI / 2);
        add(h, c, new THREE.MeshStandardMaterial({ map: oliveTex, color: '#7c8466', roughness: .6, metalness: .06, side: THREE.DoubleSide }));
        merged(h, [-.8, -.2, .4].map(x => { const t = new THREE.TorusGeometry(.425, .012, 4, 24, Math.PI); t.rotateY(Math.PI / 2); if (k < 0) t.rotateX(Math.PI); return at(t, x, 0, 0); }), dk, false); return [h, k]; });
      add(g, new THREE.SphereGeometry(.42, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(-Math.PI / 2).scale(1.5, 1, 1), sh, 1.0, 0, 0);
      add(g, cyl(.42, .3, 'x', 20, .25), sh, -1.15, 0, 0); merged(g, [0, 1, 2, 3].map(i => at(plate([[0, 0], [-.5, 0], [-.6, .45], [-.3, .45]], .02, .01), -1.0, .2, 0).rotateX(i * Math.PI / 2 + Math.PI / 4)), sh);
      add(g, new THREE.TorusGeometry(.12, .02, 6, 12), steel, .3, .45, 0); add(g, cyl(.02, .16, 'y', 6), steel, .3, .36, 0);
      const trays = new THREE.Group(); g.add(trays); const tp = [], walls = [], bats = [];
      for (let i = 0; i < 9; i++) { const x = -.85 + i * .2; tp.push(at(cyl(.38, .02, 'x', 20), x, 0, 0));
        for (let r = -2; r <= 2; r++) { walls.push(at(new THREE.BoxGeometry(.005 + .07, .7 - Math.abs(r) * .1, .008), x + .045, 0, r * .14).rotateX(0)); walls.push(at(new THREE.BoxGeometry(.075, .008, .7 - Math.abs(r) * .1), x + .045, r * .14, 0)); }
        for (let a = 0; a < 9; a++) { const yy = (a % 3 - 1) * .14, zz = (Math.floor(a / 3) - 1) * .14; bats.push(at(new THREE.SphereGeometry(.045, 6, 4).scale(.6, .8, 1), x + .05, yy, zz)); } }
      merged(trays, tp, tray); merged(trays, walls, tray, false); merged(trays, bats, batM, false);
      g.userData.open = a => halves.forEach(([h, k]) => h.position.z = k * a * .7); g.userData.trays = trays; return g;
    }
    /* ---------------- fuel tank on saddles: ladder, catwalk, pipes, valve, seams ---------------- */
    function fuelTank(o = {}) {
      const g = new THREE.Group(), L = o.l || 7, R = o.r || 1.5, skin = std(o.color || '#d8d6cf', .45, .1), dk = std('#56544e', .6, .1), conc = std('#9b978d', .9);
      add(g, cyl(R, L, 'x', 28), skin, 0, R + .6, 0); [-1, 1].forEach(k => add(g, new THREE.SphereGeometry(R, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(.35, 1, 1).rotateZ(-k * Math.PI / 2), skin, k * L / 2, R + .6, 0));
      merged(g, [-L * .3, 0, L * .3].map(x => at(new THREE.BoxGeometry(.4, .9, R * 1.6), x, .45, 0)), conc);
      merged(g, [-L * .35, -L * .12, L * .12, L * .35].map(x => { const t = new THREE.TorusGeometry(R + .01, .025, 4, 28); t.rotateY(Math.PI / 2); return at(t, x, R + .6, 0); }), dk, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.04, 2 * R + .8, .04), L / 2 + .55, R + .2, k * .22)), steel); merged(g, [...Array(9)].map((_, i) => at(new THREE.BoxGeometry(.03, .03, .44), L / 2 + .55, .3 + i * .33, 0)), steel, false);
      add(g, new THREE.BoxGeometry(L * .6, .05, .5), steel, 0, 2 * R + .62, 0); merged(g, [...Array(7)].map((_, i) => at(cyl(.02, .5, 'y', 4), -L * .3 + i * L * .1, 2 * R + .87, .24)), steel, false); add(g, cyl(.02, L * .6, 'x', 4), steel, 0, 2 * R + 1.1, .24);
      merged(g, [rodGeo(V(-L / 2 + .3, .6 + .3, R * .7), V(-L / 2 + .3, .25, R + .8), .09), rodGeo(V(-L / 2 + .3, .25, R + .8), V(-L / 2 - 2, .25, R + .8), .09)], dk);
      add(g, new THREE.TorusGeometry(.18, .025, 6, 16), std('#b3262c', .5), -L / 2 + .3, .55, R + .82); add(g, new THREE.BoxGeometry(L * .4, .5, .02), std('#b3262c', .6), 0, R + .9, R * .99 + .01);
      return g;
    }
    /* ---------------- wooden barracks: siding, raised piers, windows, door + steps, chimney ---------------- */
    function barracks(o = {}) {
      const g = new THREE.Group(), L = o.l || 12, W = 4, H = 2.8, wood = new THREE.MeshStandardMaterial({ map: rep(TX.wood, 4, 2), color: o.color || '#c8b48c', roughness: .85 }), trim = std('#f1ece0', .7), roof = new THREE.MeshStandardMaterial({ map: rep(TX.roof, 6, 2), color: '#6a6e72', roughness: .8 });
      add(g, new THREE.BoxGeometry(L, H, W), wood, 0, .6 + H / 2, 0); merged(g, [...Array(Math.round(L / 2) + 1)].map((_, i) => at(new THREE.BoxGeometry(.4, .6, .4), -L / 2 + .2 + i * (L - .4) / Math.round(L / 2), .3, 0)), std('#8e8a80', .9));
      merged(g, [...Array(12)].map((_, i) => at(new THREE.BoxGeometry(L + .02, .025, W + .02), 0, .7 + i * .22, 0)), std('#a8946c', .9), false);
      const rf = prof([[-W / 2 - .3, 0], [W / 2 + .3, 0], [0, 1.4]], L + .4, .04); rf.rotateY(Math.PI / 2); add(g, rf, roof, 0, .6 + H, 0);
      const wins = [], fr = []; for (let i = 0; i < 5; i++) [-1, 1].forEach(k => { const x = -L / 2 + 1.4 + i * (L - 2.8) / 4; if (k > 0 && i === 2) return; wins.push(at(new THREE.BoxGeometry(.9, .8, .02), x, 2.1, k * (W / 2 + .01))); fr.push(at(new THREE.BoxGeometry(1.05, .08, .06), x, 2.5, k * (W / 2 + .02)), at(new THREE.BoxGeometry(1.05, .08, .06), x, 1.7, k * (W / 2 + .02)), at(new THREE.BoxGeometry(.06, .8, .06), x, 2.1, k * (W / 2 + .03))); });
      merged(g, wins, glass, false); merged(g, fr, trim, false);
      add(g, new THREE.BoxGeometry(1.1, 2.0, .06), std('#7a5536', .7), 0, 1.6, W / 2 + .03); merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(1.4, .2, .35), 0, .1 + i * .2, W / 2 + .9 - i * .3)), wood);
      add(g, cyl(.15, 1.4, 'y', 10), steelD, L / 2 - 1.5, .6 + H + 1.1, -.6); add(g, cyl(.22, .1, 'y', 10), steelD, L / 2 - 1.5, .6 + H + 1.8, -.6);
      return g;
    }
    /* ---------------- 1940s dental chair: pedestal, tilted back, headrest, lamp arm, tray ---------------- */
    function dentalChair() {
      const g = new THREE.Group(), cream = std('#e8e2d2', .5, .05), leather = std('#2f6a6a', .55), chromeM = chrome, dk = steelD;
      add(g, cyl(.45, .08, 'y', 20), cream, 0, .04, 0); add(g, cyl(.14, .55, 'y', 12), chromeM, 0, .35, 0);
      add(g, new THREE.BoxGeometry(.7, .14, .6), leather, 0, .68, 0); const back = add(g, new THREE.BoxGeometry(.14, .9, .56), leather, -.4, 1.1, 0); back.rotation.z = .3;
      add(g, new THREE.BoxGeometry(.18, .22, .3), leather, -.58, 1.62, 0).rotation.z = .3; add(g, new THREE.BoxGeometry(.6, .1, .5), leather, .55, .45, 0).rotation.z = -.5;
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.5, .06, .1), .05, .9, k * .33)), cream); merged(g, [-1, 1].map(k => at(cyl(.025, .2, 'y', 6), -.15, .8, k * .33)), chromeM, false);
      merged(g, [rodGeo(V(-.3, .6, -.5), V(-.3, 2.1, -.5), .035), rodGeo(V(-.3, 2.1, -.5), V(.4, 2.1, -.2), .03), rodGeo(V(.4, 2.1, -.2), V(.4, 1.9, -.05), .025)], chromeM);
      const lamp = add(g, cyl(.16, .14, 'y', 16, .08), cream, .4, 1.82, -.05); const bulb = mesh(new THREE.CircleGeometry(.13, 16).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff7d8' }), false); bulb.position.set(.4, 1.745, -.05); bulb.layers.set(L_FX); g.add(bulb);
      merged(g, [rodGeo(V(.2, .6, .5), V(.2, 1.2, .5), .03), rodGeo(V(.2, 1.2, .5), V(.6, 1.2, .4), .025)], chromeM); add(g, new THREE.BoxGeometry(.4, .03, .3), cream, .7, 1.22, .4);
      merged(g, [...Array(5)].map((_, i) => at(cyl(.008, .2, 'x', 4), .7, 1.25, .3 + i * .045)), chromeM, false);
      add(g, cyl(.2, .1, 'y', 16, .12), cream, -.1, 1.0, .6); add(g, cyl(.04, .4, 'y', 8), cream, -.1, .75, .6); return g;
    }
    /* ---------------- neoclassical government building: portico, columns, pediment ---------------- */
    function classicBuilding(o = {}) {
      const g = new THREE.Group(), W = o.w || 20, wht = new THREE.MeshStandardMaterial({ map: rep(TX.plaster || TX.stone, 4, 2), color: '#f2efe6', roughness: .8 }), win = std('#4a5868', .3, .05), trim = std('#dcd6c8', .7);
      add(g, new THREE.BoxGeometry(W, 7, 9), wht, 0, 3.5, 0); add(g, new THREE.BoxGeometry(W + .4, .4, 9.4), trim, 0, 7.2, 0); add(g, new THREE.BoxGeometry(W + .2, .5, 9.2), trim, 0, 2.6, 0);
      merged(g, [...Array(20)].map((_, i) => at(new THREE.BoxGeometry(.32, .7, .1), -W / 2 + .5 + i * (W - 1) / 19, 7.75, 4.6)), trim, false);
      const wl = [], wt = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = -W / 2 + 1.4 + i * (W - 2.8) / 8; if (Math.abs(x) < 3.4) continue; wl.push(at(new THREE.BoxGeometry(1, 1.7, .05), x, 1.5 + r * 3, 4.52)); wt.push(at(new THREE.BoxGeometry(1.3, .14, .2), x, 2.45 + r * 3, 4.55), at(new THREE.BoxGeometry(1.2, .1, .2), x, .6 + r * 3, 4.55)); }
      merged(g, wl, win, false); merged(g, wt, trim, false);
      const cols = []; for (let i = 0; i < 6; i++) { const x = -3 + i * 1.2; cols.push(at(cyl(.28, 5.6, 'y', 14, .32), x, 3.6, 6.4), at(new THREE.BoxGeometry(.8, .3, .8), x, .95, 6.4), at(new THREE.BoxGeometry(.75, .3, .75), x, 6.5, 6.4)); } merged(g, cols, wht);
      add(g, new THREE.BoxGeometry(7.6, .6, 2.6), trim, 0, 6.95, 5.8); const ped = prof([[-3.9, 0], [3.9, 0], [0, 1.6]], 2.6, .06); add(g, ped, wht, 0, 7.25, 5.8);
      merged(g, [0, 1, 2, 3].map(i => at(new THREE.BoxGeometry(8 - i * .2, .2, 1.2), 0, .1 + i * .2, 8.6 - i * .35)), trim);
      add(g, cyl(.05, 4, 'y', 6), steel, 0, 10, 0); return g;
    }

    /* ---------------- Lockheed U-2A (1955–60), rebuilt 1:1 from published dimensions (then ×0.43 to fit the sets).
       Real (USAF museum, blackbirds.net, CIA): length 15.11 m, span 24.38 m, height 4.57 m at the fin, wing area ≈ 52.5 m²
       (root ≈ 3.4 m, tip ≈ 1.0 m chord, almost unswept glider wing), long pointed nose, bubble canopy, half-round side intakes,
       tall swept fin, low tailplane, bicycle gear (main + twin tail wheels) with drop-off "pogo" outriggers and wingtip skids.
       Natural-metal finish (the early silver U-2s were the 1950s "UFO" glints). x = nose, y = up, z = span. Ground y ≈ −0.70. */
    function u2(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale || .43); root.add(g);
      const skin = std(o.color || '#d3d6da', .32, .25), skin2 = std('#c2c6cc', .36, .25), dk = std('#3a3d42', .55, .2), line = std('#7e838a', .5, .3),
        canopyM = std('#7fa8c4', .08, .2, { transparent: true, opacity: .8 }), black = std('#141518', .85), tyre = std('#1b1b1d', .95);
      const GROUND = -1.63, gear = new THREE.Group(); g.add(gear);
      // fuselage: lathe profile (r, x) from nose to jetpipe
      const pf = [[.02, 7.55], [.2, 7.3], [.38, 6.7], [.52, 5.8], [.62, 4.8], [.7, 3.6], [.76, 2.2], [.78, .8], [.77, -.8], [.72, -2.6], [.62, -4.4], [.5, -6.0], [.42, -7.1], [.4, -7.56]];
      const fus = new THREE.LatheGeometry([...pf].reverse().map(([r, x]) => new THREE.Vector2(r, x)), 28); fus.rotateZ(-Math.PI / 2); add(g, fus, skin);
      add(g, new THREE.CircleGeometry(.36, 20).rotateY(-Math.PI / 2), black, -7.57, 0, 0);
      add(g, new THREE.TorusGeometry(.4, .035, 6, 20).rotateY(Math.PI / 2), dk, -7.5, 0, 0);
      // bubble canopy with frame + sun-shade rail
      add(g, new THREE.SphereGeometry(.42, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.9, .95, 1), canopyM, 3.6, .55, 0);
      merged(g, [new THREE.TorusGeometry(.42, .03, 4, 18, Math.PI).rotateY(Math.PI / 2).scale(1, .95, 1).translate(3.15, .55, 0), new THREE.TorusGeometry(.42, .03, 4, 18, Math.PI).rotateY(Math.PI / 2).scale(1, .95, 1).translate(4.05, .55, 0), at(new THREE.BoxGeometry(1.9, .04, .05), 3.6, .56, 0)], dk, false);
      // half-round side intakes behind the cockpit + splitter, dark mouths
      [-1, 1].forEach(k => { add(g, new THREE.SphereGeometry(.42, 14, 10, 0, Math.PI).scale(1.9, .8, .7).rotateX(k > 0 ? 0 : Math.PI), skin2, 1.3, .1, k * .66);
        add(g, new THREE.CircleGeometry(.3, 14, 0, Math.PI).rotateY(Math.PI / 2).rotateX(k * Math.PI / 2), black, 2.1, .1, k * .74); });
      // camera "Q-bay" hatch + window under the fuselage, sextant blister, panel lines
      add(g, new THREE.BoxGeometry(1.8, .04, .9), skin2, 1.6, -.76, 0); add(g, new THREE.BoxGeometry(.5, .03, .4), std('#2a3644', .1, .3), 1.6, -.79, 0);
      add(g, new THREE.SphereGeometry(.13, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), canopyM, 2.6, .7, 0);
      merged(g, [4.9, .6, -3.4].map(x => { const r = (() => { for (let i = 1; i < pf.length; i++) if (x >= pf[i][1]) { const a = pf[i - 1], b = pf[i], t = (x - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; } return .4; })(); return new THREE.TorusGeometry(r + .002, .004, 3, 24).rotateY(Math.PI / 2).translate(x, 0, 0); }), line, false);
      // glider wing: root chord 3.4, tip 1.0, slight LE sweep, 1° dihedral; flaps/ailerons hinge lines; tip skids
      const half = 12.19, rLE = .6, rTE = -2.8, tLE = -.55, tTE = -1.55;
      [-1, 1].forEach(k => { const W = [[rLE, .6], [tLE, half - .25], [tLE - .25, half], [tTE, half], [rTE, .6]];
        const w = plate(W.map(([x, z]) => [x, z * k]), .14, .05); w.rotateX(Math.PI / 2); const wm = add(g, w, skin, 0, -.1, 0); wm.rotation.x = -k * .018;
        const hz = []; [[1.2, 6.2, 'flap'], [6.6, 11.6, 'ail']].forEach(([z0, z1]) => { const xa = z => rTE + (tTE - rTE) * (z / half) + .55; hz.push(rodGeo(V(xa(z0), .0, k * z0), V(xa(z1), .0 - .02 * z1 * .2, k * z1), .012, 3)); hz.push(at(new THREE.BoxGeometry(.03, .02, .3), xa(z0) - .25, -.01, k * z0)); });
        merged(g, hz, line, false);
        add(g, new THREE.BoxGeometry(.7, .12, .1), dk, (tLE + tTE) / 2 - .1, -.14, k * (half - .05));
        // drop-off pogo outrigger (wheel + strut) at 1/2 span
        const pz = 6.4 * k, px = -.9; merged(gear, [rodGeo(V(px, -.2 - .11, pz), V(px, GROUND + .22, pz), .045, 6)], dk); const pw = wheel(.22, .12, { tyre }); pw.position.set(px, GROUND + .22, pz); gear.add(pw); pw.userData.pogo = 1; });
      // tall swept fin + rudder line, low tailplane with elevators
      add(g, plate([[0, 0], [-2.7, 0], [-2.85, 2.95], [-1.55, 2.95]], .12, .05), skin, -4.3, .45, 0);
      add(g, new THREE.BoxGeometry(.03, 2.7, .14), line, -6.3, 1.85, 0).rotation.z = -.06;
      [-1, 1].forEach(k => { const t = plate([[0, .35], [-1.15, 3.05], [-1.85, 3.05], [-2.1, .35]].map(([x, z]) => [x, z * k]), .07, .03); t.rotateX(Math.PI / 2); add(g, t, skin, -5.0, -.05, 0);
        add(g, new THREE.BoxGeometry(.03, .02, 2.6), line, -6.55, .02, k * 1.65); });
      // bicycle gear: main twin wheels (x 1.4) + twin tail wheels (x -5.9), wheels touch GROUND
      [[1.4, .42, -.7], [-5.9, .2, -.45]].forEach(([x, r, top]) => { merged(gear, [rodGeo(V(x, top, 0), V(x, GROUND + r, 0), .07, 8)], dk); [-1, 1].forEach(s => { const w = wheel(r, r * .45, { tyre }); w.position.set(x, GROUND + r, s * r * .55); gear.add(w); }); });
      add(gear, new THREE.BoxGeometry(1.3, .03, .4), skin2, 1.4, -.8, .42).rotation.x = 1.2;
      const glint = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff1c8', transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending })); glint.layers.set(L_FX); root.add(glint);
      root.userData.gear = gear; root.userData.glint = glint; return root;
    }
    /* ---------------- U-2 V1 (generic, pre-1:1) ---------------- */
    function u2V1(o = {}) {
      const g = new THREE.Group(), skin = std(o.color || '#c9ccd0', .32, .15), dk = std('#4a4d52', .5, .1), line = std('#8a8e94', .5, .1), canopyM = std('#7fa8c4', .1, .1, { transparent: true, opacity: .85 });
      const pf = [[-3.3, .05], [-3.1, .16], [-2.2, .26], [-.8, .32], [.6, .34], [2.0, .3], [2.8, .2], [3.2, .06]];
      const fus = new THREE.LatheGeometry(pf.map(([x, r]) => new THREE.Vector2(r, x)), 20); fus.rotateZ(-Math.PI / 2); add(g, fus, skin);
      add(g, new THREE.SphereGeometry(.22, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.9, 1, 1), canopyM, 2.0, .26, 0); add(g, new THREE.TorusGeometry(.215, .02, 4, 16, Math.PI).rotateY(Math.PI / 2).scale(1, 1, 1), dk, 2.0, .26, 0);
      merged(g, [-1, 1].map(k => at(new THREE.SphereGeometry(.16, 10, 8).scale(1.6, .8, .7), 1.0, .1, k * .3)), skin); merged(g, [-1, 1].map(k => at(cyl(.11, .05, 'x', 10), 1.25, .1, k * .32)), std('#1b1b1d', .9), false);
      const W = [[.8, 0], [-.2, 5.2], [-.55, 5.2], [-.85, 0]]; [-1, 1].forEach(k => { const w = plate(W.map(([x, z]) => [x, z * k]), .05, .03); w.rotateX(Math.PI / 2); add(g, w, skin, 0, 0, 0); });
      merged(g, [-1, 1].flatMap(k => [1.2, 2.4, 3.6].map(z => at(new THREE.BoxGeometry(.5, .008, .015), -.45, .045, k * z))), line, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.5, .14, .04), -.35, -.08, k * 5.15)), dk, false);
      add(g, plate([[0, 0], [-1.0, 0], [-1.25, 1.3], [-.85, 1.3]], .04, .03), skin, -2.1, .2, 0);
      [-1, 1].forEach(k => { const st = plate([[0, 0], [-.55, 0], [-.7, 1.2], [-.45, 1.2]].map(([x, z]) => [x, z * k]), .03, .02); st.rotateX(Math.PI / 2); add(g, st, skin, -2.55, .1, 0); });
      add(g, cyl(.07, .25, 'x', 10), dk, -3.3, .02, 0);
      const gear = new THREE.Group(); g.add(gear); [[1.3, .26], [-2.4, .16]].forEach(([x, r]) => { const w = wheel(r, .12); w.position.set(x, -.34 - r * .5, 0); gear.add(w); });
      [-1, 1].forEach(k => { merged(gear, [at(cyl(.025, .5, 'y', 6), -.3, -.25, k * 3.2)], steel); const w = wheel(.12, .07); w.position.set(-.3, -.55, k * 3.2); gear.add(w); });
      const glint = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff1c8', transparent: true, opacity: .0, depthWrite: false, blending: THREE.AdditiveBlending })); glint.layers.set(L_FX); g.add(glint);
      g.userData.gear = gear; g.userData.glint = glint; return g;
    }
    /* ---------------- 1950s four-engine airliner (generic). x = nose ---------------- */
    function airliner(o = {}) {
      const g = new THREE.Group(), skin = std('#d9dbde', .4, .12), stripe = std(o.trim || '#2b5fa0', .5), dk = std('#2b2d31', .6), win = std('#2b3440', .2);
      const pf = [[-4.4, .08], [-3.6, .32], [-2.2, .46], [2.4, .48], [3.4, .42], [3.95, .26], [4.2, .05]]; const fus = new THREE.LatheGeometry(pf.map(([x, r]) => new THREE.Vector2(r, x)), 22); fus.rotateZ(-Math.PI / 2); add(g, fus, skin);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(7.2, .09, .02), -.1, .06, k * .475)), stripe, false);
      merged(g, [-1, 1].flatMap(k => [...Array(16)].map((_, i) => at(new THREE.BoxGeometry(.12, .14, .02), -2.6 + i * .34, .2, k * .47))), win, false);
      merged(g, [[3.75, .2, .12], [3.75, .2, -.12], [3.85, .16, 0]].map(([x, y, z]) => at(new THREE.BoxGeometry(.16, .1, .12), x, y, z)), win, false);
      [-1, 1].forEach(k => { const w = plate([[1.0, 0], [.6, 4.6], [.1, 4.6], [-.4, 0]].map(([x, z]) => [x, z * k]), .07, .04); w.rotateX(Math.PI / 2); add(g, w, skin, 0, -.18, 0); });
      add(g, plate([[0, 0], [-1.1, 0], [-1.5, 1.6], [-.95, 1.6]], .05, .03), skin, -3.0, .3, 0); add(g, new THREE.BoxGeometry(.9, .2, .02), stripe, -3.9, 1.0, .05);
      [-1, 1].forEach(k => { const st = plate([[0, 0], [-.7, 0], [-.9, 1.6], [-.5, 1.6]].map(([x, z]) => [x, z * k]), .04, .02); st.rotateX(Math.PI / 2); add(g, st, skin, -3.4, .2, 0); });
      const props = []; [-1, 1].forEach(k => [1.4, 2.9].forEach(z => { add(g, cyl(.2, 1.3, 'x', 14, .16), skin, .55, -.2, k * z); add(g, cyl(.21, .1, 'x', 14), dk, 1.2, -.2, k * z);
        const pr = new THREE.Group(); pr.position.set(1.28, -.2, k * z); g.add(pr); add(pr, new THREE.ConeGeometry(.08, .18, 10).rotateZ(-Math.PI / 2), dk, .07, 0, 0); merged(pr, [0, 1, 2].map(i => at(new THREE.BoxGeometry(.02, .9, .08), 0, .45, 0).rotateX(i * 2.094)), dk, false); props.push(pr); }));
      g.userData.props = props; return g;
    }
    /* ---------------- banknote bundles (100 × $100 = $10.000 each, 15.6 × 6.6 × 1.1 cm) stacked as a block; userData.setN(k) shows the first k bundles ---------------- */
    function cashBlock(o = {}) {
      if (o.solid) { // one textured block (for wide shots): top = two generic notes, sides = layered bundle edges + paper bands
        const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
        const side = mk(256, 96, (g, w, h) => { g.fillStyle = '#b2cf98'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6f8f62'; g.lineWidth = 2; for (let y = 4; y < h; y += 9.6) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = '#f1e6c6'; [0.18, 0.68].forEach(x => g.fillRect(x * w, 0, w * .12, h)); });
        const top = mk(256, 256, (g, w, h) => { [0, 1].forEach(i => { const x = i * w / 2; g.fillStyle = '#b5d396'; g.fillRect(x + 4, 4, w / 2 - 8, h - 8); g.strokeStyle = '#6f8a62'; g.lineWidth = 6; g.strokeRect(x + 12, 12, w / 2 - 24, h - 24); g.fillStyle = '#9bb38c'; g.beginPath(); g.ellipse(x + w / 4, h / 2, 26, 38, 0, 0, 7); g.fill(); g.fillStyle = '#5e7a55'; g.font = '900 34px sans-serif'; g.textAlign = 'center'; g.fillText('100', x + w / 4, 50); g.fillText('100', x + w / 4, h - 26); g.fillStyle = '#f1e6c6'; g.fillRect(x + 4, h * .22, w / 2 - 8, 22); g.fillRect(x + 4, h * .72, w / 2 - 8, 22); }); });
        const sm = new THREE.MeshStandardMaterial({ map: side, roughness: .8 }), tm = new THREE.MeshStandardMaterial({ map: top, roughness: .8 });
        const g = new THREE.Group(); const b = mesh(new THREE.BoxGeometry(.314, .112, .338), [sm, sm, tm, sm, sm, sm]); b.position.y = .056; g.add(b); g.userData.N = 100; g.userData.setN = () => {}; return g; }
      const g = new THREE.Group(), nx = o.nx ?? 2, nz = o.nz ?? 5, ny = o.ny ?? 10, N = nx * ny * nz, gap = .002;
      const body = new THREE.InstancedMesh(new THREE.BoxGeometry(.156, .0105, .066), std('#bfd0a8', .75, 0, { emissive: '#2c3a22', emissiveIntensity: .35 }), N), band = new THREE.InstancedMesh(new THREE.BoxGeometry(.03, .0112, .0675), std('#e9dcb8', .7), N), q = new THREE.Object3D();
      let i = 0; for (let y = 0; y < ny; y++) for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) { q.position.set((x - (nx - 1) / 2) * (.156 + gap), .0055 + y * .0112, (z - (nz - 1) / 2) * (.066 + gap)); q.rotation.y = ((i * 37) % 7 - 3) * .006; q.updateMatrix(); body.setMatrixAt(i, q.matrix); band.setMatrixAt(i, q.matrix); i++; }
      body.castShadow = band.castShadow = true; g.add(body, band); g.userData.N = N; g.userData.setN = k => { body.count = band.count = Math.max(0, Math.min(N, Math.round(k))); }; return g;
    }
    /* ---------------- generic 4-engine "jumbo" widebody jet (747-class, no airline marks): 70.6 m long, 59.6 m span, 19.4 m tall; nose = +x ---------------- */
    function jumboJet(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? 1); root.add(g);
      const skin = std('#e4e6e8', .4, .12), stripe = std(o.trim || '#2b5fa0', .5), dk = std('#2b2d31', .6), win = std('#2b3440', .2), eng = std('#c9ccd0', .35, .25), belly = std('#b9bdc2', .5, .1);
      const CY = 5.6, pf = [[-35.3, .35], [-31, 1.4], [-25, 2.8], [-19, 3.25], [25, 3.25], [30, 2.95], [33.4, 2.1], [35, 1.0], [35.4, .2]];
      const fus = new THREE.LatheGeometry(pf.map(([x, r]) => new THREE.Vector2(r, x)), 26); fus.rotateZ(-Math.PI / 2); add(g, fus, skin, 0, CY, 0);
      const hump = new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2); hump.scale(14, 3.4, 2.6); add(g, hump, skin, 21, CY + 1.9, 0);
      add(g, new THREE.BoxGeometry(17, 1.2, 4.9), skin, 21, CY + 1.4, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(58, .55, .05), -1, CY - .1, k * 3.24)), stripe, false);
      merged(g, [-1, 1].flatMap(k => [...Array(44)].map((_, i) => at(new THREE.BoxGeometry(.4, .45, .05), -22 + i * 1.05, CY + .9, k * 3.2))), win, false);
      merged(g, [-1, 1].flatMap(k => [...Array(12)].map((_, i) => at(new THREE.BoxGeometry(.4, .4, .05), 14 + i * 1.05, CY + 3.25, k * 2.3))), win, false);
      merged(g, [[33.2, CY + 1.7, .5], [33.2, CY + 1.7, -.5], [32.7, CY + 1.8, 1.3], [32.7, CY + 1.8, -1.3]].map(([x, y, z]) => at(new THREE.BoxGeometry(.6, .45, .7), x, y, z)), win, false);
      [-1, 1].forEach(k => { const w = plate([[9, 0], [-7, 0], [-21, 29.8 * k], [-17, 29.8 * k]].map(([x, z]) => [x, z]), .7, .15); w.rotateX(Math.PI / 2); add(g, w, skin, 0, CY - 1.6, 0);
        const hs = plate([[-27, 0], [-33.5, 0], [-37.2, 11 * k], [-34.6, 11 * k]], .4, .1); hs.rotateX(Math.PI / 2); add(g, hs, skin, 0, CY + .6, 0);
        [[3.0, 11.8], [-5.5, 21]].forEach(([x, z]) => { add(g, cyl(1.3, 5.6, 'x', 18, 1.15), eng, x, CY - 3.6, k * z); add(g, cyl(1.0, .1, 'x', 18), dk, x + 2.85, CY - 3.6, k * z); add(g, new THREE.BoxGeometry(4.6, 1.6, .35), skin, x - .8, CY - 2.4, k * z); }); });
      add(g, plate([[-22, 0], [-31, 0], [-35, 13.8], [-31.2, 13.8]], .5, .12), skin, 0, CY + 2.6, -.25); add(g, new THREE.BoxGeometry(4.5, 3.5, .56), stripe, -31.6, CY + 9, 0);
      add(g, new THREE.BoxGeometry(40, 1.5, 5.2), belly, -2, CY - 2.6, 0);
      [[28, 1], [-1, 2], [-5, 2]].forEach(([x, n]) => [...Array(n)].forEach((_, j) => { const z = n === 1 ? 0 : (j ? 1 : -1) * 2.2; add(g, cyl(.15, 2.3, 'y', 8), dk, x, 1.6, z); [-.5, .5].forEach(dz => add(g, cyl(.62, .45, 'z', 14), dk, x, .62, z + dz)); }));
      return root;
    }
    /* ---------------- 1950s suburban house: gable roof, porch, shutters, chimney, TV aerial ---------------- */
    function suburbHouse(o = {}) {
      const g = new THREE.Group(), wall = new THREE.MeshStandardMaterial({ map: rep(TX.plaster || TX.stone, 3, 2), color: o.color || '#e7d9b8', roughness: .85 }), roof = new THREE.MeshStandardMaterial({ map: rep(TX.roof, 4, 2), color: o.roof || '#5a4a44', roughness: .8 }), trim = std('#f4f1ea', .7), shut = std(o.shutter || '#3d6a4a', .7);
      const lit = new THREE.MeshBasicMaterial({ color: '#ffd98a' });
      add(g, new THREE.BoxGeometry(6, 3, 5), wall, 0, 1.5, 0); const rf = prof([[-3.4, 0], [3.4, 0], [0, 1.8]], 5.6, .04); rf.rotateY(Math.PI / 2); add(g, rf, roof, 0, 3, 0);
      const gab = prof([[-2.5, 0], [2.5, 0], [0, 1.7]], 6, .02); gab.rotateY(Math.PI / 2); add(g, gab, wall, 0, 3, 0);
      const wins = [[-1.8, 1.6], [1.8, 1.6]].map(([x, y]) => { const m = mesh(new THREE.BoxGeometry(1.1, 1.1, .04), lit, false); m.position.set(x, y, 2.51); g.add(m); return m; });
      const aw = mesh(new THREE.BoxGeometry(.9, .6, .04), lit, false); aw.position.set(0, 3.7, 2.31); g.add(aw); wins.push(aw);
      merged(g, [[-1.8, 1.6], [1.8, 1.6]].flatMap(([x, y]) => [at(new THREE.BoxGeometry(1.25, .1, .1), x, y + .6, 2.53), at(new THREE.BoxGeometry(1.25, .1, .14), x, y - .6, 2.55), at(new THREE.BoxGeometry(.05, 1.1, .06), x, y, 2.54), at(new THREE.BoxGeometry(1.1, .05, .06), x, y, 2.54)]), trim, false);
      merged(g, [[-1.8, 1.6], [1.8, 1.6]].flatMap(([x, y]) => [-1, 1].map(k => at(new THREE.BoxGeometry(.4, 1.2, .05), x + k * .8, y, 2.53))), shut, false);
      add(g, new THREE.BoxGeometry(.9, 2, .06), std(o.door || '#8a3a2a', .6), 0, 1.0, 2.52); add(g, cyl(.04, .05, 'z', 8), chrome, .3, 1.0, 2.57);
      add(g, new THREE.BoxGeometry(3, .12, 1.6), trim, 0, 2.6, 3.3); merged(g, [-1, 1].map(k => at(cyl(.07, 2.5, 'y', 8), k * 1.35, 1.35, 4.0)), trim); add(g, new THREE.BoxGeometry(3, .2, 1.6), std('#9b978d', .9), 0, .1, 3.3);
      add(g, new THREE.BoxGeometry(.6, 1.6, .6), new THREE.MeshStandardMaterial({ map: rep(TX.brick, 1, 2), color: '#b56a4e' }), 2.2, 4.2, -1);
      merged(g, [rodGeo(V(-1.5, 3.9, -.5), V(-1.5, 5.6, -.5), .02), rodGeo(V(-2.1, 5.3, -.5), V(-.9, 5.3, -.5), .015), rodGeo(V(-1.9, 5.0, -.5), V(-1.1, 5.0, -.5), .015), rodGeo(V(-1.5, 5.45, -.9), V(-1.5, 5.45, -.1), .015)], steel, false);
      merged(g, [...Array(13)].map((_, i) => at(new THREE.BoxGeometry(.08, .8, .04), -3 + i * .5 - (i > 5 ? -.5 : 0), .4, 5.6)).filter((_, i) => i !== 6), trim, false); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.5, .06, .04), k * 1.85, .55, 5.6)), trim, false);
      add(g, cyl(.04, 1.0, 'y', 6), steelD, 2.6, .5, 5.9); add(g, new THREE.BoxGeometry(.4, .25, .2), std('#3a5a8a', .5), 2.6, 1.1, 5.9);
      g.userData.windows = wins; return g;
    }
    /* ---------------- street lamp: cast pole, arm, glass head, bulb ---------------- */
    function streetLamp(h = 4.5) {
      const g = new THREE.Group(), iron = std('#2f3236', .6, .1);
      add(g, cyl(.18, .5, 'y', 10, .22), iron, 0, .25, 0); add(g, cyl(.07, h, 'y', 8, .09), iron, 0, h / 2, 0); merged(g, [rodGeo(V(0, h - .2, 0), V(.9, h + .1, 0), .04), rodGeo(V(0, h - .6, 0), V(.6, h + .05, 0), .025)], iron);
      add(g, new THREE.ConeGeometry(.35, .3, 12, 1, true), iron, .95, h + .1, 0); const b = mesh(new THREE.SphereGeometry(.13, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe6a0' }), false); b.position.set(.95, h - .05, 0); b.layers.set(L_FX); g.add(b);
      g.userData.bulb = b; return g;
    }
    /* ---------------- 1950s hangar: arched corrugated roof, side walls, open sliding doors ---------------- */
    function hangar(o = {}) {
      const g = new THREE.Group(), W = o.w || 16, L = o.l || 18, H = o.h || 5, cor = stripeTex('#b9bcc0', '#9fa3a8', 24, true); cor.repeat.set(6, 1);
      const met = new THREE.MeshStandardMaterial({ map: cor, color: '#ffffff', roughness: .55, metalness: .1, side: THREE.DoubleSide });
      add(g, new THREE.BoxGeometry(.25, H, L), met, -W / 2, H / 2, 0); add(g, new THREE.BoxGeometry(.25, H, L), met, W / 2, H / 2, 0); add(g, new THREE.BoxGeometry(W, H + 2.2, .25), met, 0, (H + 2.2) / 2, -L / 2);
      const arc = new THREE.CylinderGeometry(W * .62, W * .62, L, 24, 1, true, -.9, 1.8); arc.rotateX(-Math.PI / 2); arc.rotateZ(0); const am = add(g, arc, met, 0, H - W * .62 * Math.cos(.9) , 0); am.rotation.z = 0;
      merged(g, [...Array(7)].map((_, i) => { const t = new THREE.TorusGeometry(W * .62 + .05, .08, 4, 20, 1.8); t.rotateZ(Math.PI / 2 - .9); return at(t, 0, H - W * .62 * Math.cos(.9), -L / 2 + i * L / 6); }), steelD);
      [-1, 1].forEach(k => add(g, new THREE.BoxGeometry(W * .3, H, .2), met, k * (W / 2 + W * .14), H / 2, L / 2 - .2));
      add(g, new THREE.BoxGeometry(W + .4, .3, .3), steelD, 0, H, L / 2);
      const ls = []; for (let i = 0; i < 4; i++) { const l = mesh(new THREE.BoxGeometry(1.2, .1, .3), new THREE.MeshBasicMaterial({ color: '#fff3d6' }), false); l.position.set(-W * .3 + i * W * .2, H + 1.2, 0); l.layers.set(L_FX); g.add(l); }
      return g;
    }

    /* ---------------- five-sided defence HQ: concentric rings, window bands, courtyard ---------------- */
    function pentagonBld(o = {}) {
      const g = new THREE.Group(), R = o.r || 40, H = o.h || 7;
      const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#d9d3c4'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#4a5462';
      for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) x.fillRect(4 + i * 16, 6 + r * 15, 9, 9); const wt = new THREE.CanvasTexture(c); wt.colorSpace = THREE.SRGBColorSpace; wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(.06, .14);
      const wall = new THREE.MeshStandardMaterial({ map: wt, roughness: .8 }), roof = std('#8e9196', .85), lit = new THREE.MeshBasicMaterial({ color: '#ffe2a0' });
      const pent = r => [...Array(5)].map((_, i) => { const a = i / 5 * Math.PI * 2 + Math.PI / 2; return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r); });
      [[R, R * .84, H], [R * .78, R * .62, H + .4], [R * .56, R * .42, H + .8]].forEach(([ro, ri, h]) => { const sh = new THREE.Shape(pent(ro)); sh.holes.push(new THREE.Path(pent(ri).reverse()));
        const e = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }); e.rotateX(-Math.PI / 2); add(g, e, wall);
        const rs = new THREE.Shape(pent(ro + .3)); rs.holes.push(new THREE.Path(pent(ri - .3).reverse())); const rg = new THREE.ExtrudeGeometry(rs, { depth: .3, bevelEnabled: false }); rg.rotateX(-Math.PI / 2); add(g, rg, roof, 0, h, 0); });
      const cy = mesh(new THREE.CircleGeometry(R * .4, 5).rotateX(-Math.PI / 2).rotateY(Math.PI / 10), std('#6f9a4a', .9), false, true); cy.position.y = .05; g.add(cy);
      add(g, cyl(1.6, 2, 'y', 12), std('#e8e2d2', .7), 0, 1, 0); add(g, new THREE.ConeGeometry(2.2, 1.4, 12), std('#5a6a5a', .7), 0, 2.7, 0);
      const pk = mesh(new THREE.PlaneGeometry(R * 2.6, R * 2.6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: rep(TX.road, 30, 30), color: '#6a6b6e', roughness: .9 }), false, true); pk.position.y = .02; g.add(pk);
      const lw = []; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + Math.PI / 2 + Math.PI / 5; for (let k = -3; k <= 3; k++) { const b = new THREE.BoxGeometry(2.2, .8, .1); b.translate(k * 5, H * .5, 0); b.rotateY(-a + Math.PI / 2); b.translate(Math.cos(a) * R * .81 * 1.0, 0, -Math.sin(a) * R * .81); lw.push(b); } }
      const lights = mesh(mergeGeos(lw), lit, false); lights.layers.set(L_FX); lights.visible = false; g.add(lights); g.userData.lights = lights; return g;
    }
    /* ---------------- guard watchtower: braced legs, platform, hut, ladder, searchlight ---------------- */
    function watchtower(o = {}) {
      const g = new THREE.Group(), H = o.h || 6, wood = new THREE.MeshStandardMaterial({ map: rep(TX.wood, 1, 3), color: o.color || '#8a6a46', roughness: .85 }), roofM = std('#4a4440', .8);
      const L = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => [x * 1.4, z * 1.4]);
      merged(g, L.map(([x, z]) => rodGeo(V(x * 1.25, 0, z * 1.25), V(x, H, z), .1, 6)), wood);
      const br = []; for (let lv = 0; lv < 3; lv++) { const y0 = lv * H / 3 + .3, y1 = (lv + 1) * H / 3 - .2, f0 = 1.25 - .25 * lv / 3, f1 = 1.25 - .25 * (lv + 1) / 3;
        for (let i = 0; i < 4; i++) { const [ax, az] = L[i], [bx, bz] = L[(i + 1) % 4]; br.push(rodGeo(V(ax * f0, y0, az * f0), V(bx * f1, y1, bz * f1), .05, 4), rodGeo(V(bx * f0, y0, bz * f0), V(ax * f1, y1, az * f1), .05, 4)); } }
      merged(g, br, wood, false); add(g, new THREE.BoxGeometry(3.4, .15, 3.4), wood, 0, H, 0);
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(3.4, .9, .08), 0, H + .5, k * 1.66), at(new THREE.BoxGeometry(.08, .9, 3.4), k * 1.66, H + .5, 0)]), wood);
      merged(g, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, z]) => at(new THREE.BoxGeometry(.1, 2.2, .1), x * 1.6, H + 1.1, z * 1.6)), wood);
      const rf = new THREE.ConeGeometry(2.7, 1.1, 4); rf.rotateY(Math.PI / 4); add(g, rf, roofM, 0, H + 2.7, 0);
      merged(g, [...Array(Math.round(H / .4))].map((_, i) => at(new THREE.BoxGeometry(.6, .05, .05), 0, .3 + i * .4, 1.9 + (H - i * .4) * .0)), wood, false); merged(g, [-1, 1].map(k => rodGeo(V(k * .3, 0, 2.3), V(k * .3, H, 1.72), .04, 4)), wood, false);
      const sl = new THREE.Group(); sl.position.set(1.2, H + 1.2, 1.2); g.add(sl); add(sl, cyl(.25, .4, 'z', 12, .3), std('#3a3c40', .5, .1), 0, 0, .1); const lens = mesh(new THREE.CircleGeometry(.24, 12), new THREE.MeshBasicMaterial({ color: '#fff6d0' }), false); lens.position.z = .31; lens.layers.set(L_FX); sl.add(lens);
      g.userData.light = sl; g.userData.lens = lens; return g;
    }
    /* ---------------- barbed-wire fence (along x): posts, wires, barbs, concertina coil ---------------- */
    function barbedFence(len = 20, o = {}) {
      const g = new THREE.Group(), post = new THREE.MeshStandardMaterial({ map: rep(TX.wood, 1, 2), color: '#7a5a3a', roughness: .9 }), wire = std('#5a5a58', .5, .15); const n = Math.round(len / 2.5);
      merged(g, [...Array(n + 1)].map((_, i) => at(cyl(.07, 2.4, 'y', 6), -len / 2 + i * len / n, 1.2, 0)), post);
      merged(g, [.4, .9, 1.4, 1.9].map(y => at(cyl(.012, len, 'x', 4), 0, y, 0)), wire, false);
      const b = []; for (let i = 0; i < len * 2; i++) [.4, .9, 1.4, 1.9].forEach(y => { const x = -len / 2 + i * .5 + .25; b.push(at(new THREE.BoxGeometry(.012, .1, .012).rotateX(.8), x, y, 0), at(new THREE.BoxGeometry(.012, .1, .012).rotateX(-.8), x, y, 0)); });
      merged(g, b, wire, false); if (o.coil !== false) { const cs = []; for (let i = 0; i < len * 3; i++) { const t = new THREE.TorusGeometry(.28, .01, 3, 10); t.rotateY(Math.PI / 2 + .25); cs.push(at(t, -len / 2 + i / 3, 2.6, 0)); } merged(g, cs, wire, false); }
      return g;
    }

    /* ---------------- generic property-trading board game with a secret cavity ---------------- */
    function boardTex(o = {}) {
      const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#d9ead3'; g.fillRect(0, 0, 1024, 1024); const S = 1024, k = 130, n = 9, w = (S - 2 * k) / n;
      g.strokeStyle = '#1b1519'; g.lineWidth = 4; g.strokeRect(2, 2, S - 4, S - 4); g.strokeRect(k, k, S - 2 * k, S - 2 * k);
      const cols = ['#8a4a2a', '#9ad0f0', '#d0508a', '#f09a2a', '#d23a2a', '#f2d23a', '#2e9a4a', '#2b4a9a'];
      for (let side = 0; side < 4; side++) for (let i = 0; i < n; i++) { g.save(); g.translate(S / 2, S / 2); g.rotate(side * Math.PI / 2); g.translate(-S / 2, -S / 2); const x = k + i * w; g.strokeRect(x, S - k, w, k);
        if (i % 3 !== 1) { g.fillStyle = cols[(side * 2 + (i > 4 ? 1 : 0)) % 8]; g.fillRect(x + 2, S - k + 2, w - 4, 30); g.strokeRect(x, S - k, w, 32); } g.fillStyle = 'rgba(27,21,25,.5)'; g.fillRect(x + 12, S - k + 60, w - 24, 8); g.fillRect(x + 18, S - k + 90, w - 36, 8); g.restore(); }
      g.font = '900 24px Poppins, Arial'; g.fillStyle = '#1b1519'; g.textAlign = 'center';
      const corner = (x, y, a, l1, l2, col) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.fillRect(-k / 2 + 6, -k / 2 + 6, k - 12, k - 12); g.fillStyle = '#1b1519'; g.fillText(l1, 0, -6); g.fillText(l2, 0, 22); g.restore(); };
      corner(S - k / 2, S - k / 2, -Math.PI / 4, 'MULAI', '→', '#f4e6c0'); corner(k / 2, S - k / 2, Math.PI / 4, 'PENJARA', '', '#f0c9a0'); corner(k / 2, k / 2, Math.PI * .75, 'PARKIR', 'BEBAS', '#f4e6c0'); corner(S - k / 2, k / 2, -Math.PI * .75, 'MASUK', 'PENJARA', '#f0c9a0');
      if (o.dot) { g.fillStyle = '#d0141a'; g.beginPath(); g.arc(k / 2 + 30, k / 2 + 34, 6, 0, 7); g.fill(); }
      g.save(); g.translate(S / 2, S / 2); g.rotate(-Math.PI / 4); g.fillStyle = '#c0262c'; g.fillRect(-300, -60, 600, 120); g.strokeRect(-300, -60, 600, 120); g.fillStyle = '#fff'; g.font = '900 64px Poppins, Arial'; g.fillText('PAPAN DAGANG', 0, 22); g.restore();
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
    }
    function silkMapTex() {
      const c = document.createElement('canvas'); c.width = 512; c.height = 384; const g = c.getContext('2d'); g.fillStyle = '#efe3c8'; g.fillRect(0, 0, 512, 384); g.strokeStyle = 'rgba(120,90,60,.25)'; g.lineWidth = 1; for (let i = 0; i < 40; i++) { g.beginPath(); g.moveTo(0, i * 10); g.lineTo(512, i * 10 + 4); g.stroke(); }
      g.fillStyle = '#9fc2a4'; g.beginPath(); g.moveTo(40, 300); g.bezierCurveTo(120, 200, 200, 260, 260, 180); g.bezierCurveTo(320, 100, 420, 140, 480, 60); g.lineTo(500, 360); g.lineTo(30, 360); g.closePath(); g.fill();
      g.strokeStyle = '#3d6fb0'; g.lineWidth = 4; g.beginPath(); g.moveTo(60, 40); g.bezierCurveTo(160, 120, 140, 220, 260, 260); g.bezierCurveTo(340, 290, 400, 250, 470, 330); g.stroke();
      g.strokeStyle = '#c0262c'; g.lineWidth = 3; g.setLineDash([10, 7]); g.beginPath(); g.moveTo(90, 330); g.lineTo(200, 240); g.lineTo(300, 200); g.lineTo(430, 90); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#1b1519'; [[90, 330], [200, 240], [300, 200], [430, 90]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }); g.font = '700 18px Georgia, serif'; g.fillText('→ PERBATASAN', 360, 70);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    function silkMap(o = {}) { const g = new THREE.Group(), W = o.w || 1.2, H = W * .75, geo = new THREE.PlaneGeometry(W, H, 20, 14); const base = geo.attributes.position.array.slice();
      const m = mesh(geo, new THREE.MeshStandardMaterial({ map: silkMapTex(), roughness: .35, metalness: .05, side: THREE.DoubleSide }), true); g.add(m);
      g.userData.wave = (t, amp = .06, fold = 0) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; const f = Math.max(0, fold); const xs = x * (1 - f * .85); p.setX(i, xs); p.setZ(i, Math.sin(x * 4 + t * 3) * amp + Math.cos(y * 5 + t * 2.3) * amp * .6 + (f > 0 ? Math.abs(Math.sin(x * 12)) * f * .08 : 0)); } p.needsUpdate = true; geo.computeVertexNormals(); };
      g.userData.wave(0); return g; }
    function gameBoard(o = {}) {
      const g = new THREE.Group(), S = o.s || 1.0, boxM = std('#7a1e22', .6), card = std('#efe6cf', .8), dk = std('#2a2326', .7);
      const base = new THREE.Group(); g.add(base); add(base, new THREE.BoxGeometry(S, .05, S), boxM, 0, .025, 0); merged(base, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(S, .06, .02), 0, .05, k * (S / 2 - .01)), at(new THREE.BoxGeometry(.02, .06, S), k * (S / 2 - .01), .05, 0)]), boxM, false);
      const items = new THREE.Group(); base.add(items);
      const mp = silkMap({ w: S * .5 }); mp.rotation.x = -Math.PI / 2; mp.position.set(-S * .15, .062, -S * .12); mp.scale.set(1, 1, 1); items.add(mp);
      const cp = new THREE.Group(); cp.position.set(S * .28, .06, -S * .22); items.add(cp); add(cp, cyl(.06, .025, 'y', 20), std('#b8862a', .35, .15)); add(cp, cyl(.05, .005, 'y', 20), std('#f4f0e4', .5), 0, .014, 0); const nd = add(cp, new THREE.ConeGeometry(.008, .08, 4).rotateZ(-Math.PI / 2), std('#c0262c', .4), 0, .02, 0); cp.userData.needle = nd;
      const saw = new THREE.Group(); saw.position.set(S * .25, .062, S * .08); items.add(saw); add(saw, new THREE.BoxGeometry(.32, .006, .025), steel); merged(saw, [...Array(14)].map((_, i) => at(new THREE.ConeGeometry(.006, .012, 3).rotateZ(Math.PI), -.15 + i * .022, 0, .016)), steel, false); add(saw, new THREE.BoxGeometry(.08, .02, .03), std('#6b4a30', .7), -.19, 0, 0);
      const cash = new THREE.Group(); cash.position.set(-S * .12, .06, S * .25); items.add(cash); const bn = std('#9fb88a', .8), bn2 = std('#e8d6b0', .8); for (let i = 0; i < 6; i++) { add(cash, new THREE.BoxGeometry(.22, .004, .11), i < 3 ? bn : bn2, i * .01, i * .005, i * .008).rotation.y = i * .05; }
      const top = new THREE.Group(); top.position.y = .06; g.add(top); const tm = mesh(new THREE.BoxGeometry(S * .98, .025, S * .98), [card, card, new THREE.MeshStandardMaterial({ map: boardTex(o), roughness: .7 }), card, card, card]); tm.position.y = .012; top.add(tm);
      // real wartime escape boards (Waddington's, 1941): a 50 cm folding board — fold seam, card piles, dice, tokens, houses/hotels
      add(top, new THREE.BoxGeometry(S * .98, .002, .006), dk, 0, .026, 0);
      const play = new THREE.Group(); play.position.y = .025; top.add(play);
      [[-.13, -.13, '#f2a33a', .6], [.13, .13, '#5aa0d8', -.6]].forEach(([x, z, c, r]) => { const pile = new THREE.Group(); pile.position.set(x * S, 0, z * S); pile.rotation.y = r + Math.PI / 4; play.add(pile); for (let i = 0; i < 6; i++) add(pile, new THREE.BoxGeometry(.16 * S, .003, .1 * S), i === 5 ? std(c, .7) : card, (i % 2) * .002, .002 + i * .0032, 0); });
      const dieM = std('#f4f1e8', .5), pip = std('#1a1a1a', .6); [[.05, -.02, .3], [.11, -.06, 1.1]].forEach(([x, z, r]) => { const d = new THREE.Group(); d.position.set(x * S, .012 * S, z * S); d.rotation.y = r; play.add(d); add(d, new THREE.BoxGeometry(.024 * S, .024 * S, .024 * S), dieM);
        merged(d, [[0, 0], [-.006, -.006], [.006, .006]].map(([a, b]) => at(new THREE.CylinderGeometry(.0028 * S, .0028 * S, .002, 8), a * S, .0121 * S, b * S)), pip, false); });
      const tok = std('#9aa0a6', .3, .7); [[-.4, .44], [-.43, .41], [-.37, .45]].forEach(([x, z], i) => { const t = new THREE.Group(); t.position.set(x * S, 0, z * S); play.add(t); add(t, new THREE.CylinderGeometry(.008 * S, .012 * S, .004 * S, 12), tok, 0, .002 * S, 0);
        if (i === 0) { add(t, new THREE.CylinderGeometry(.006 * S, .008 * S, .02 * S, 10), tok, 0, .014 * S, 0); add(t, new THREE.CylinderGeometry(.012 * S, .012 * S, .002 * S, 12), tok, 0, .025 * S, 0); }
        else if (i === 1) { add(t, new THREE.BoxGeometry(.026 * S, .008 * S, .012 * S), tok, 0, .008 * S, 0); merged(t, [-1, 1].flatMap(k => [-1, 1].map(j => at(cyl(.004 * S, .003 * S, 'z', 8), k * .008 * S, .004 * S, j * .006 * S))), tok, false); }
        else { add(t, new THREE.ConeGeometry(.007 * S, .02 * S, 10), tok, 0, .013 * S, 0); add(t, new THREE.SphereGeometry(.006 * S, 10, 8), tok, 0, .025 * S, 0); } });
      const house = std('#3a8a3e', .55), hotel = std('#b8262a', .55); const bldg = (x, z, big) => { const h = new THREE.Group(); h.position.set(x * S, 0, z * S); play.add(h); const w = (big ? .03 : .014) * S;
        add(h, new THREE.BoxGeometry(w, .01 * S, .014 * S), big ? hotel : house, 0, .005 * S, 0); const rf = new THREE.CylinderGeometry(.001, .011 * S, w, 3); rf.rotateZ(Math.PI / 2); rf.scale(1, .55, 1); add(h, rf, big ? hotel : house, 0, .013 * S, 0); };
      [[.2, .46, 0], [.24, .46, 0], [.28, .46, 0], [-.46, -.2, 1], [-.46, .22, 0], [-.46, .26, 0]].forEach(([x, z, b]) => bldg(x, z, b));
      g.userData.play = play;
      g.userData.top = top; g.userData.items = items; g.userData.map = mp; g.userData.compass = cp; g.userData.saw = saw; g.userData.cash = cash;
      g.userData.open = a => { items.visible = a > .02; play.visible = a < .02; top.position.y = .06 + a * .5; top.rotation.x = -a * .5; top.position.z = -a * .25; }; g.userData.open(0); return g;
    }
    /* ---------------- printing press: frame, ink rollers, feed table, silk sheet ---------------- */
    function printPress() {
      const g = new THREE.Group(), iron = std('#3a3d42', .5, .12), green = painted('#4a5a4a', .6), brass = std('#b8862a', .35, .15), ink = std('#1b1519', .4);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.4, 1.8, .14), 0, .9, k * .8)), green); add(g, new THREE.BoxGeometry(2.6, .2, 1.8), iron, 0, .1, 0);
      const rollers = [[0, 1.3, .32], [-.6, 1.1, .2], [.6, 1.1, .2], [0, .8, .26]].map(([x, y, r]) => { const m = add(g, cyl(r, 1.5, 'z', 20), ink, x, y, 0); return m; });
      merged(g, rollers.map(m => at(cyl(.05, 1.8, 'z', 8), m.position.x, m.position.y, 0)), brass, false);
      add(g, new THREE.BoxGeometry(1.4, .06, 1.4), iron, 1.8, .95, 0); add(g, new THREE.BoxGeometry(1.4, .06, 1.4), iron, -1.8, .95, 0); merged(g, [[1.8, .5], [-1.8, .5]].flatMap(([x]) => [-1, 1].flatMap(a => [-1, 1].map(b => at(new THREE.BoxGeometry(.08, .95, .08), x + a * .6, .47, b * .6)))), iron);
      const wh = add(g, new THREE.TorusGeometry(.5, .05, 6, 20), iron, 0, 1.0, 1.0); merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(.9, .04, .04), 0, 1.0, 1.0).rotateZ(0)), iron, false); add(g, cyl(.08, .2, 'z', 10), brass, 0, 1.0, 1.0);
      const sheet = mesh(new THREE.PlaneGeometry(1.2, .9, 10, 6), new THREE.MeshStandardMaterial({ map: silkMapTex(), roughness: .35, side: THREE.DoubleSide }), false); sheet.rotation.x = -Math.PI / 2; sheet.position.set(-1.8, .99, 0); g.add(sheet);
      g.userData.rollers = rollers; g.userData.wheel = wh; g.userData.sheet = sheet; return g;
    }
    /* ---------------- relief parcel: cardboard box, twine cross, label, wax seal ---------------- */
    function parcel(o = {}) {
      const g = new THREE.Group(), W = o.w || .6, H = o.h || .35, D = o.d || .45, card = std(o.color || '#c9a46a', .95), tw = std('#d8c9a0', .9);
      add(g, new THREE.BoxGeometry(W, H, D), card, 0, H / 2, 0); add(g, new THREE.BoxGeometry(W * 1.01, .04, .03), std('#8a6a3a', .8), 0, H - .01, 0);
      merged(g, [at(new THREE.BoxGeometry(W + .01, H + .01, .015), 0, H / 2, 0), at(new THREE.BoxGeometry(.015, H + .01, D + .01), 0, H / 2, 0), at(new THREE.BoxGeometry(W + .01, .015, .015), 0, H + .005, 0)], tw, false);
      add(g, new THREE.TorusGeometry(.04, .01, 4, 10).rotateX(Math.PI / 2), tw, 0, H + .01, 0); const lab = mesh(new THREE.PlaneGeometry(W * .45, H * .45), new THREE.MeshStandardMaterial({ color: '#f4f0e4', roughness: .8 }), false); lab.position.set(-W * .2, H * .5, D / 2 + .002); g.add(lab);
      add(g, cyl(.035, .01, 'z', 12), std('#9a1e22', .5), W * .3, H * .3, D / 2 + .004); g.userData.label = lab; return g;
    }

    /* ---------------- "Pelican" glide bomb with 3-pigeon nose (generic). x = nose ---------------- */
    function pelicanBomb() {
      const g = new THREE.Group(), skin = painted('#8a9178', .6), dk = std('#2a2b2e', .6), glassM = std('#9ad0e8', .1, .05, { transparent: true, opacity: .55 });
      add(g, cyl(.5, 3.0, 'x', 20), skin, -.4, 0, 0); add(g, cyl(.5, .7, 'x', 20, .32), skin, -2.25, 0, 0);
      merged(g, [-1.6, -.6, .4].map(x => { const t = new THREE.TorusGeometry(.505, .015, 4, 24); t.rotateY(Math.PI / 2); return at(t, x, 0, 0); }), dk, false);
      // Bat/Pelican airframe (span ≈ 0.83 × length): high-mounted straight-tapered wing, H-tail with endplate fins top and bottom
      [-1, 1].forEach(k => { const w = plate([[.55, .3], [.3, 1.95], [-.2, 1.95], [-.45, .3]].map(([x, z]) => [x, z * k]), .07, .03); w.rotateX(Math.PI / 2); add(g, w, skin, -.25, .38, 0).rotation.x = k * -.04;
        const st = plate([[0, .2], [-.12, .85], [-.5, .85], [-.55, .2]].map(([x, z]) => [x, z * k]), .045, .02); st.rotateX(Math.PI / 2); add(g, st, skin, -2.0, .05, 0);
        add(g, plate([[0, -.42], [.12, -.3], [.12, .55], [-.06, .62], [-.5, .62], [-.5, -.42]], .04, .02), skin, -2.05, .05, k * .86); });
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.2, .05, .06), -.3, .45, k * .3)), dk, false);
      const nose = new THREE.Group(); nose.position.x = 1.1; g.add(nose);
      const shellM = std('#8a9178', .6, 0, { transparent: true, opacity: 1, side: THREE.DoubleSide });
      const shellG = new THREE.LatheGeometry([...Array(9)].map((_, i) => new THREE.Vector2(.5 - .2 * Math.pow(i / 8, 1.6), i / 8 * .85)), 24); shellG.rotateZ(-Math.PI / 2); add(nose, shellG, shellM);
      add(nose, new THREE.CircleGeometry(.3, 24).rotateY(Math.PI / 2), std('#5f6650', .7), .851, 0, 0);
      const slots = []; [[.17, 0], [-.09, .15], [-.09, -.15]].forEach(([y, z]) => { add(nose, cyl(.085, .04, 'x', 16), glassM, .86, y, z); add(nose, new THREE.TorusGeometry(.088, .016, 4, 16).rotateY(Math.PI / 2), dk, .875, y, z); slots.push(V(.45, y * 1.2, z * 1.3)); });
      const bays = new THREE.Group(); nose.add(bays); bays.visible = false;
      slots.forEach(v => { add(bays, new THREE.BoxGeometry(.34, .015, .22), std('#c9b892', .8), v.x, v.y - .1, v.z); add(bays, new THREE.BoxGeometry(.015, .2, .22), std('#b8a882', .8), v.x - .17, v.y, v.z); const sc = mesh(new THREE.PlaneGeometry(.12, .1), new THREE.MeshBasicMaterial({ color: '#7dffaa' }), false); sc.position.set(v.x + .175, v.y, v.z); sc.rotation.y = Math.PI / 2; sc.layers.set(L_FX); bays.add(sc); });
      const top = { set visible(v) { shellM.opacity = v ? 1 : .08; shellM.depthWrite = !!v; } };
      g.userData.open = a => { top.visible = a < .5; bays.visible = a >= .5; }; g.userData.slots = slots.map(v => v.clone().add(V(1.1, 0, 0))); g.userData.nose = nose; return g;
    }
    /* ---------------- operant chamber ("Skinner box") on a lab bench ---------------- */
    function skinnerBox() {
      const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: rep(TX.wood, 1, 1), color: '#8a6a46', roughness: .8 }), alu = std('#b8bcc0', .4, .12), glassM = std('#bfe0f0', .1, .05, { transparent: true, opacity: .12, depthWrite: false });
      add(g, new THREE.BoxGeometry(.7, .03, .5), wood, 0, .015, 0); [-1, 1].forEach(k => add(g, new THREE.BoxGeometry(.02, .45, .5), alu, k * .34, .25, 0)); add(g, new THREE.BoxGeometry(.7, .45, .02), alu, 0, .25, -.24); add(g, new THREE.BoxGeometry(.7, .02, .5), alu, 0, .47, 0);
      add(g, new THREE.BoxGeometry(.7, .45, .01), glassM, 0, .25, .245); const scr = mesh(new THREE.PlaneGeometry(.22, .16), new THREE.MeshBasicMaterial({ color: '#7dffaa' }), false); scr.position.set(0, .3, -.228); scr.layers.set(L_FX); g.add(scr);
      add(g, new THREE.BoxGeometry(.1, .08, .06), alu, .2, .08, -.2); add(g, cyl(.04, .14, 'y', 10, .02), alu, .2, .6, -.2); add(g, cyl(.005, .2, 'y', 4), steel, .2, .4, -.2);
      merged(g, [...Array(9)].map((_, i) => at(new THREE.SphereGeometry(.008, 4, 3), .17 + (i % 3) * .02, .06, -.2 + Math.floor(i / 3) * .02)), std('#d9b45a', .8), false);
      g.userData.screen = scr; return g;
    }
    /* ---------------- 25-pdr shell + wooden ammo crate ---------------- */
    function shell25() { const g = new THREE.Group(); add(g, cyl(.044, .26, 'y', 14), std('#c9a24a', .35, .15), 0, .13, 0); add(g, cyl(.045, .02, 'y', 14), std('#b06a3a', .4, .1), 0, .27, 0); add(g, new THREE.ConeGeometry(.044, .16, 14), std('#6a6e60', .5, .1), 0, .36, 0); add(g, cyl(.05, .015, 'y', 14), std('#a8803a', .4, .1), 0, .007, 0); return g; }
    function ammoCrate(o = {}) {
      const g = new THREE.Group(), w = new THREE.MeshStandardMaterial({ map: rep(TX.wood, 1, 1), color: o.color || '#8a6a3e', roughness: .85 }), dk = std('#5e4628', .85), rope = std('#c9b07a', .9);
      add(g, new THREE.BoxGeometry(.75, .32, .42), w, 0, .16, 0); merged(g, [-.3, .3].map(x => at(new THREE.BoxGeometry(.05, .34, .44), x, .16, 0)), dk); add(g, new THREE.BoxGeometry(.77, .04, .44), dk, 0, .33, 0);
      merged(g, [-1, 1].map(k => { const t = new THREE.TorusGeometry(.05, .012, 4, 10, Math.PI); t.rotateY(Math.PI / 2); return at(t, k * .39, .2, 0); }), rope, false);
      const lab = mesh(new THREE.PlaneGeometry(.3, .12), new THREE.MeshBasicMaterial({ color: '#e8d6a0' }), false); lab.position.set(0, .17, .212); g.add(lab);
      merged(g, [...Array(3)].map((_, i) => at(new THREE.BoxGeometry(.04, .02, .02), -.09 + i * .09, .17, .214)), dk, false); return g;
    }
    /* ---------------- hilltop monastery (generic), intact or ruined ---------------- */
    function abbeyRuins(o = {}) {
      const g = new THREE.Group(), ruined = o.ruined ?? true, stone = new THREE.MeshStandardMaterial({ map: rep(TX.stone, 4, 2), color: '#d8cfbe', roughness: .9 }), roof = new THREE.MeshStandardMaterial({ map: rep(TX.roof, 4, 2), color: '#a86048' }), dk = std('#3a332e', .9);
      const R = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(o.seed || 5); const wall = (x, z, len, rotY, h) => { const parts = [], n = Math.round(len / 2); for (let i = 0; i < n; i++) { const hh = ruined ? h * (.35 + R() * .65) : h; parts.push(at(new THREE.BoxGeometry(len / n + .02, hh, 1.2), -len / 2 + (i + .5) * len / n, hh / 2, 0)); } const m = merged(g, parts, stone); m.position.set(x, 0, z); m.rotation.y = rotY;
        const win = []; for (let i = 0; i < n; i += 2) win.push(at(new THREE.BoxGeometry(.9, 1.6, 1.25), -len / 2 + (i + .5) * len / n, h * .45, 0)); const wm = merged(g, win, dk, false); wm.position.copy(m.position); wm.rotation.y = rotY; };
      wall(0, -12, 36, 0, 9); wall(0, 12, 36, 0, 9); wall(-18, 0, 24, Math.PI / 2, 9); wall(18, 0, 24, Math.PI / 2, 9); wall(0, 0, 24, Math.PI / 2, 12);
      if (!ruined) { const rf = prof([[-13, 0], [13, 0], [0, 4]], 36, .05); rf.rotateY(Math.PI / 2); add(g, rf, roof, 0, 9, 0); }
      const tw = merged(g, [at(new THREE.BoxGeometry(4, ruined ? 11 : 18, 4), 0, ruined ? 5.5 : 9, 0)], stone); tw.position.set(-14, 0, -8); if (!ruined) add(g, new THREE.ConeGeometry(3.2, 4, 4).rotateY(Math.PI / 4), roof, -14, 20, -8);
      if (ruined) { const rb = []; for (let i = 0; i < 60; i++) { const s = new THREE.IcosahedronGeometry(.4 + R() * 1.1, 0); rb.push(at(s, (R() - .5) * 40, R() * .6, (R() - .5) * 28)); } merged(g, rb, std('#c9bfae', .95, 0, { flatShading: true })); }
      return g;
    }
    /* ---------------- Edgar-class first-class protected cruiser (HMS St George, 1892 — flagship at Zanzibar 1896), 1:1 ----------------
       Real (Conway's / Wikipedia): 118.1 m × 18.3 m, draught 7.3 m, low freeboard, ram bow, round counter stern, tumblehome sides,
       two upright buff funnels, two pole masts with fighting tops, 2 × 9.2-in guns in open-backed shields on the centreline fore & aft,
       10 × 6-in QF guns (3 per beam on the upper deck in sponsons + 2 per beam in main-deck casemates), boats amidships, cowl vents,
       Victorian livery: black hull, red below the waterline, white upperworks, buff funnels & masts. x = bow, y = up (waterline 0), z = beam.
       o.scale (default .59 = the old 70-unit troop ship). userData {smokeAt (funnel tops, local), L, B}. Generic: no ensign, no pennant. */
    function cruiser1896(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .59); root.add(g);
      const L = 118.1, B = 18.3, T = 7.3, F = 5.4;
      const hullM = std('#1d1e21', .62, .1, { side: THREE.DoubleSide }), red = std('#7d2b22', .8), white = std('#ece8dc', .66), buff = std('#c9a466', .6), deck = std('#a88a5e', .85),
        dk = std('#202124', .6, .2), gunM = std('#2e3033', .45, .45), brass = std('#a8843a', .4, .5), black = std('#0f1012', .8), canvas = std('#d9d2bf', .9), ventIn = std('#a8322a', .7);
      const xs = u => -L / 2 + u * L;
      const sheer = x => { const u = (x + L / 2) / L; return F + 1.4 * Math.pow(Math.max(0, u - .7) / .3, 1.6) + .6 * Math.pow(Math.max(0, .12 - u) / .12, 1.4); };
      const half = (x, y) => { const u = (x + L / 2) / L; let b = B / 2;
        if (u > .6) { const k = (u - .6) / .4; b *= Math.pow(Math.max(0, 1 - Math.pow(k, 1.9)), .6); }
        if (u < .16) { const k = (.16 - u) / .16; b *= Math.sqrt(Math.max(0, 1 - k * k * (y > -1 ? .92 : 1))); }
        const tumble = y > 0 ? 1 - .1 * y / F : 1, bilge = y < -T * .55 ? Math.sqrt(Math.max(0, 1 - Math.pow((-y - T * .55) / (T * .45), 2))) * .8 + .2 : 1;
        return Math.max(.05, b * tumble * bilge); };
      const keel = x => { const u = (x + L / 2) / L; return u < .06 ? -T * (.35 + .65 * u / .06) : -T; };
      const NS = 40, ysF = [1, .7, .35, 0, -.25, -.5, -.72, -.9, -1];
      const st = [...Array(NS + 1)].map((_, i) => { const x = xs(i / NS), sh = sheer(x), kb = keel(x), r = [];
        ysF.forEach(f => { const y = f >= 0 ? f * sh : -f * kb; r.push([y, half(x, y)]); }); r.push([kb, .05]);
        return { x, r: r.concat(r.slice(0, -1).reverse().map(([y, z]) => [y, -z])) }; });
      add(g, hullLoft(st, false), hullM);
      add(g, hullLoft(st.map(s => ({ x: s.x, r: [[s.r[3][0] + .02, s.r[3][1] + .04], [-T + .3, half(s.x, -T + .3) + .04]] })), false), red);
      add(g, hullLoft(st.map(s => ({ x: s.x, r: [[-T + .3, -half(s.x, -T + .3) - .04], [s.r[3][0] + .02, -s.r[3][1] - .04]] })), false), red);
      add(g, loftGeo(st.map(s => ({ x: s.x, r: [[s.r[0][0] + .03, s.r[0][1] - .05], [s.r[0][0] + .03, -s.r[0][1] + .05]] })), false), deck).material.side = THREE.DoubleSide;
      // ram bow below the waterline + stem bar, anchors in hawse
      { const rg = new THREE.ConeGeometry(1.4, 5.5, 10).rotateZ(-Math.PI / 2); rg.scale(1, 1.1, .55); add(g, rg, hullM, L / 2 + 1.5, -2.6, 0); }
      merged(g, [-1, 1].flatMap(k => { const x = L / 2 - 7, y = sheer(x) - 1.6, w = half(x, y); return [at(cyl(.45, .3, 'z', 12), x, y, k * (w + .1)), at(new THREE.BoxGeometry(.5, 2.4, .3), x - .1, y - 1.5, k * (w + .15)), at(new THREE.BoxGeometry(2.0, .35, .35), x - .1, y - 2.7, k * (w + .15))]; }), black);
      // white riband + portholes along the main deck
      add(g, hullLoft(st.map(s => ({ x: s.x, r: [[s.r[0][0] - .35, s.r[0][1] + .03], [s.r[0][0] - .55, half(s.x, s.r[0][0] - .55) + .03]] })), false), white);
      add(g, hullLoft(st.map(s => ({ x: s.x, r: [[s.r[0][0] - .55, -half(s.x, s.r[0][0] - .55) - .03], [s.r[0][0] - .35, -s.r[0][1] - .03]] })), false), white);
      { const ph = []; for (let x = -L / 2 + 10; x < L / 2 - 12; x += 2.6) { const y = 2.6, w = half(x, y); [-1, 1].forEach(k => ph.push(at(cyl(.2, .08, 'z', 10), x, y, k * (w + .02)))); } merged(g, ph, brass, false); }
      const dY = x => sheer(x);
      // forward & aft superstructure (white), conning tower, chart house, bridges
      const box = (x, y, z, w, h, d, m = white) => add(g, new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z);
      box(31, dY(31), 0, 7, 2.6, 7.5); box(31.5, dY(31) + 2.6, 0, 4, 2.2, 5); add(g, cyl(1.5, 2.6, 'y', 14), gunM, 35.5, dY(35.5) + 1.3, 0);
      add(g, new THREE.BoxGeometry(3, .25, 15.5), white, 32, dY(32) + 5.2, 0); merged(g, [-1, 1].flatMap(k => [rodGeo(V(32, dY(32), k * 7), V(32, dY(32) + 5.1, k * 7), .1, 6)]), dk, false);
      box(-28, dY(-28), 0, 8, 2.6, 7); add(g, new THREE.BoxGeometry(2.6, .25, 13), white, -28.5, dY(-28) + 4.8, 0); merged(g, [-1, 1].map(k => rodGeo(V(-28.5, dY(-28), k * 6), V(-28.5, dY(-28) + 4.7, k * 6), .1, 6)), dk, false);
      // boat deck (flying deck) between the bridges, boats on chocks, davits
      add(g, new THREE.BoxGeometry(46, .3, 12.5), deck, 2, dY(2) + 3.2, 0); merged(g, [-20, -10, 0, 10, 20].flatMap(x => [-1, 1].map(k => rodGeo(V(x + 2, dY(x), k * 5.8), V(x + 2, dY(x) + 3.1, k * 5.8), .14, 6))), white, false);
      const boat = (x, z, l) => { const bl = hullLoft([[-l / 2, .1], [-l / 2 + .7, .85], [0, 1.0], [l / 2 - 1, .78], [l / 2, .05]].map(([xx, w]) => ({ x: xx, r: [[.5, -w], [-.25, -w * .7], [-.45, 0], [-.25, w * .7], [.5, w]] })), false); add(g, bl, white, x, dY(x) + 3.95, z); add(g, new THREE.BoxGeometry(l - 1.2, .06, 1.6), canvas, x, dY(x) + 4.42, z); };
      [[-12, 4.2, 9], [-12, -4.2, 9], [16, 4.2, 8], [16, -4.2, 8], [2, 3.5, 6.5]].forEach(([x, z, l]) => boat(x, z, l));
      merged(g, [-16, -8, 12, 20].flatMap(x => [-1, 1].map(k => { const c = new THREE.TorusGeometry(1.3, .07, 5, 10, Math.PI / 2); c.rotateY(k > 0 ? 0 : Math.PI); return c.translate(x, dY(x) + 3.4, k * 8.2); })), dk, false);
      // two upright oval funnels (buff, black top band) + steam pipes + uptake casings
      const smokeAt = []; [[7, 0], [-6, 0]].forEach(([x]) => { const fg = new THREE.CylinderGeometry(1.9, 2.0, 15.5, 20, 1, true); fg.scale(1.35, 1, 1); add(g, fg, buff, x, dY(x) + 3.2 + 7.75, 0);
        const cap = new THREE.CylinderGeometry(1.93, 1.93, 1.4, 20, 1, true); cap.scale(1.35, 1, 1); add(g, cap, black, x, dY(x) + 3.2 + 15.0, 0);
        add(g, new THREE.CircleGeometry(1.85, 20).scale(1.35, 1, 1).rotateX(-Math.PI / 2), black, x, dY(x) + 3.2 + 15.6, 0);
        add(g, cyl(.22, 14.5, 'y', 8), buff, x - 2.6, dY(x) + 3.2 + 7.3, 0); box(x, dY(x) + 3.2, 0, 5.6, 1.4, 4.2, buff); smokeAt.push(V(x, dY(x) + 3.2 + 15.6, 0)); });
      // cowl ventilators around the funnels (white outside, red inside)
      [[12, 3.2], [12, -3.2], [1.5, 3.4], [1.5, -3.4], [-11, 3.2], [-11, -3.2], [-2, 0]].forEach(([x, z], i) => { const v = new THREE.Group(); v.position.set(x, dY(x) + 3.35, z); v.rotation.y = i % 2 ? Math.PI : 0; g.add(v); add(v, cyl(.42, 2.6, 'y', 12), white, 0, 1.3, 0);
        const bell = new THREE.SphereGeometry(.75, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2); bell.rotateZ(Math.PI / 2); add(v, bell, white, .1, 2.8, 0); add(v, new THREE.CircleGeometry(.62, 12).rotateY(Math.PI / 2), ventIn, .12, 2.8, 0); });
      // pole masts with fighting tops (buff), topmasts, yards, shrouds
      [[38, 29], [-33, 26]].forEach(([x, h]) => { const y0 = dY(x); add(g, cyl(.55, h, 'y', 10, .32), buff, x, y0 + h / 2, 0); add(g, cyl(2.0, 1.5, 'y', 16, 1.7), white, x, y0 + h * .5, 0); add(g, cyl(2.05, .15, 'y', 16), dk, x, y0 + h * .5 + .78, 0);
        add(g, cyl(1.3, 1.1, 'y', 14, 1.15), white, x, y0 + h * .72, 0); merged(g, [rodGeo(V(x, y0 + h * .82, -6), V(x, y0 + h * .82, 6), .12, 5), rodGeo(V(x, y0 + h * .93, -4), V(x, y0 + h * .93, 4), .1, 5)], buff, false);
        merged(g, [-1, 1].flatMap(k => [-3, 0, 3].map(dx => rodGeo(V(x + dx, y0 + .4, k * (half(x + dx, y0) - .3)), V(x, y0 + h * .5, k * 1.8), .04, 3))), dk, false); });
      merged(g, [rodGeo(V(38, dY(38) + 27, 0), V(L / 2 - 2, dY(L / 2 - 2) + 1.4, 0), .04, 3), rodGeo(V(38, dY(38) + 27, 0), V(-33, dY(-33) + 24.5, 0), .04, 3), rodGeo(V(-33, dY(-33) + 24, 0), V(-L / 2 + 3, dY(-L / 2 + 3) + 1.2, 0), .04, 3)], dk, false);
      // searchlights on the bridges + fighting tops
      [[32, dY(32) + 5.7, 6.2], [32, dY(32) + 5.7, -6.2], [-28.5, dY(-28) + 5.3, 5]].forEach(([x, y, z]) => { add(g, cyl(.5, .8, 'x', 12), dk, x, y, z); add(g, new THREE.CircleGeometry(.42, 12).rotateY(Math.PI / 2), std('#fff6d8', .2), x + .41, y, z); });
      // 9.2-in guns fore & aft: turntable, open-backed armoured shield, long barrel
      const big = (x, dir) => { const t = new THREE.Group(); t.position.set(x, dY(x), 0); t.rotation.y = dir > 0 ? 0 : Math.PI; g.add(t);
        add(t, cyl(3.2, .5, 'y', 20), gunM, 0, .25, 0); const sh = new THREE.CylinderGeometry(3.0, 3.2, 3.2, 20, 1, true, -Math.PI * .62, Math.PI * 1.24); sh.rotateY(Math.PI / 2); add(t, sh, gunM, 0, 2.1, 0);
        add(t, new THREE.CylinderGeometry(3.0, 3.0, .2, 20, 1, false, -Math.PI * .62, Math.PI * 1.24).rotateY(Math.PI / 2), gunM, 0, 3.7, 0);
        add(t, cyl(.42, 10, 'x', 12, .3), gunM, 5.4, 1.9, 0); add(t, cyl(.36, .5, 'x', 12), black, 10.4, 1.9, 0); return t; };
      const g92 = [big(46, 1), big(-46, -1)];
      // 6-in QF guns: upper-deck sponsons (3 per beam) + main-deck casemates (2 per beam)
      [-1, 1].forEach(k => { [18, 0, -18].forEach(x => { const y = dY(x), w = half(x, y); const sp = new THREE.CylinderGeometry(1.6, 1.6, 2.2, 14, 1, false, 0, Math.PI); sp.rotateY(k > 0 ? -Math.PI / 2 : Math.PI / 2); add(g, sp, white, x, y + 1.1, k * (w - .1));
          add(g, cyl(.2, 5.2, 'z', 10), gunM, x, y + 1.3, k * (w + 2.2)); add(g, new THREE.BoxGeometry(1.6, 1.4, .25), gunM, x, y + 1.3, k * (w + .9)); });
        [9, -9].forEach(x => { const y = 2.6, w = half(x, y); add(g, new THREE.BoxGeometry(2.8, 2.2, .6), hullM, x, y, k * (w + .15)); add(g, cyl(.2, 4.2, 'z', 10), gunM, x, y, k * (w + 2)); }); });
      // rails along the deck edge
      { const r = []; for (let x = -L / 2 + 4; x < L / 2 - 4; x += 3) [-1, 1].forEach(k => { const w = half(x, dY(x)) - .15; r.push(rodGeo(V(x, dY(x), k * w), V(x, dY(x) + 1.05, k * w), .04, 3)); r.push(rodGeo(V(x, dY(x) + 1.05, k * w), V(x + 3, dY(x + 3) + 1.05, k * (half(x + 3, dY(x + 3)) - .15)), .03, 3)); }); merged(g, r, dk, false); }
      root.userData.smokeAt = smokeAt.map(p => p.clone().multiplyScalar(g.scale.x)); root.userData.L = L * g.scale.x; root.userData.B = B * g.scale.x; root.userData.guns = g92; return root;
    }
    /* ---------------- cargo / troop / car-carrier ship. x = bow ---------------- */
    function cargoShip(o = {}) {
      const g = new THREE.Group(), L = o.l || 40, hullC = painted(o.hull || '#3a4a5a', .7), red = painted('#8a2a22', .7), wht = std(o.house || '#e8e4da', .6), dk = std('#2a2b2e', .7), steelM = std('#7a7e84', .5, .1);
      const hp = prof([[-L / 2, 0], [L / 2 - 4, 0], [L / 2, 4.2], [L / 2 - 2, 4.6], [-L / 2 + .6, 4.6], [-L / 2, 3]], 8, .1); hp.translate(0, 0, -4); add(g, hp, hullC, 0, -1.6, 0);
      const bt = prof([[-L / 2 + .2, 0], [L / 2 - 4, 0], [L / 2 - 2.6, 1.2], [-L / 2 + .2, 1.2]], 8.06, .05); bt.translate(0, 0, -4.03); add(g, bt, red, 0, -1.6, 0);
      add(g, new THREE.BoxGeometry(L - 3, .1, 7.6), std('#6a5a48', .9), -.5, 3.02, 0);
      if (o.kind === 'roro') { add(g, new THREE.BoxGeometry(L * .85, 9, 7.8), std(o.house || '#e8e4da', .6), -L * .03, 7.5, 0); merged(g, [...Array(6)].map((_, i) => at(new THREE.BoxGeometry(L * .85 + .02, .08, 7.82), -L * .03, 3.6 + i * 1.5, 0)), std('#c9c4b8', .7), false); add(g, new THREE.BoxGeometry(3, 2, 7.9), wht, L * .3, 13, 0); add(g, new THREE.BoxGeometry(3.05, .5, 7.95), glass, L * .3, 13.3, 0); }
      else { const hs = [-.25, 0, .25].map(f => at(new THREE.BoxGeometry(5, .9, 5.6), f * L, 3.5, 0)); merged(g, hs, steelM);
        const house = new THREE.Group(); house.position.set(-L * .38, 3, 0); g.add(house); add(house, new THREE.BoxGeometry(6, 5, 7), wht, 0, 2.5, 0); add(house, new THREE.BoxGeometry(4, 1.6, 7.4), wht, .5, 5.8, 0);
        merged(house, [...Array(5)].flatMap((_, i) => [-1, 1].map(k => at(new THREE.BoxGeometry(.6, .5, .05), -2 + i, 3.2, k * 3.52))), glass, false); add(house, new THREE.BoxGeometry(4.05, .5, 7.45), glass, .5, 6, 0);
        add(house, cyl(1, 4, 'y', 14), std('#2a2b2e', .7), -1.5, 7, 0); add(house, cyl(1.02, .8, 'y', 14), red, -1.5, 8.2, 0);
        merged(g, [-.1, .2].map(f => at(cyl(.18, 9, 'y', 8), f * L, 7.5, 0)), steelM); merged(g, [-.1, .2].flatMap(f => [-1, 1].map(k => rodGeo(V(f * L, 5, 0), V(f * L + 5.5, 7.5, k * .5), .08, 5))), steelM);
        if (o.kind === 'troop') merged(g, [...Array(8)].map((_, i) => at(cyl(.4, .6, 'z', 10), -L * .2 + i * 2.4, 3.8, 3.7)), std('#d8d0b8', .7)); }
      merged(g, [...Array(Math.round(L / 1.2))].map((_, i) => at(cyl(.03, .9, 'y', 4), -L / 2 + 1 + i * 1.2, 3.5, 3.85)), steelM, false); add(g, cyl(.03, L - 2, 'x', 4), steelM, 0, 3.95, 3.85);
      add(g, new THREE.BoxGeometry(.5, .5, .5), dk, L / 2 - 1.5, 3.4, 0); return g;
    }
    /* ---------------- port gantry crane + shipping container ---------------- */
    function portCrane() {
      const g = new THREE.Group(), y = painted('#d6a42a', .6), dk = std('#2a2b2e', .7);
      [-1, 1].forEach(a => [-1, 1].forEach(b => add(g, new THREE.BoxGeometry(.8, 22, .8), y, a * 7, 11, b * 5)));
      merged(g, [-1, 1].flatMap(b => [8, 15, 21.5].map(h => at(new THREE.BoxGeometry(14.8, .7, .7), 0, h, b * 5))), y); merged(g, [-1, 1].map(a => at(new THREE.BoxGeometry(.7, .7, 10.8), a * 7, 21.5, 0)), y);
      merged(g, [-1, 1].flatMap(b => [-1, 1].map(a => rodGeo(V(a * 7, 2, b * 5), V(-a * 7, 14, b * 5), .2, 5))), y);
      add(g, new THREE.BoxGeometry(44, 1.4, 2.4), y, 8, 23, 0); merged(g, [...Array(10)].map((_, i) => rodGeo(V(-12 + i * 4.4, 22.3, 0), V(-10 + i * 4.4, 23.7, 0), .12, 4)), y, false);
      add(g, new THREE.BoxGeometry(3, 2.4, 2.6), std('#e8e4da', .6), 2, 21.2, 0); add(g, new THREE.BoxGeometry(3.05, .9, 2.65), glass, 2, 21.4, 0);
      const trol = new THREE.Group(); trol.position.set(16, 22, 0); g.add(trol); add(trol, new THREE.BoxGeometry(2, .8, 2.6), dk); merged(trol, [-.6, .6].map(z => at(cyl(.03, 8, 'y', 4), 0, -4, z)), steel, false); add(trol, new THREE.BoxGeometry(2.6, .4, 1.6), y, 0, -8.2, 0);
      [-1, 1].forEach(a => [-1, 1].forEach(b => merged(g, [-.4, .4].map(x => at(cyl(.4, .4, 'z', 10), a * 7 + x, .4, b * 5)), dk)));
      g.userData.trolley = trol; return g;
    }
    function container(col = '#2b5fa0') { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ map: stripeTex(col, new THREE.Color(col).multiplyScalar(.8).getStyle(), 28, true), roughness: .7 });
      add(g, new THREE.BoxGeometry(6, 2.6, 2.4), m, 0, 1.3, 0); merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(6.04, .12, .12), 0, k > 0 ? 2.55 : .05, 1.2), at(new THREE.BoxGeometry(6.04, .12, .12), 0, k > 0 ? 2.55 : .05, -1.2)]), std('#2a2b2e', .7), false);
      merged(g, [-.5, -.2, .2, .5].map(z => at(cyl(.025, 2.4, 'y', 4), 3.03, 1.3, z * 2)), steel, false); return g; }
    /* ---------------- 1960s cab-forward pickup (generic). x = front ---------------- */
    function pickup60sV1(o = {}) {
      const g = new THREE.Group(), c1 = std(o.color || '#6a9ab0', .42, .18), c2 = std(o.color2 || '#efe9da', .45, .1), dk = std('#2a2b2e', .7), chromeM = chrome;
      const cab = prof([[0, 0], [1.6, 0], [1.75, .5], [1.7, 1.55], [1.3, 1.85], [0, 1.85]], 1.8, .12); cab.translate(0, 0, -.9); add(g, cab, c1, .6, .45, 0);
      const vee = new THREE.Group(); add(vee, new THREE.BoxGeometry(.04, .55, 1.4), c2, 0, 0, 0); vee.position.set(2.36, .95, 0); g.add(vee);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.04, .5, .62), 2.3, 1.75, k * .38)), glass, false); add(g, new THREE.BoxGeometry(.04, .55, .06), c1, 2.31, 1.75, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.7, .5, .04), 1.3, 1.7, k * .92)), glass, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.78, .32, .04), 1.45, .78, k * 1.03)), c2, false); add(g, new THREE.BoxGeometry(.04, .32, 1.9), c2, 2.39, .78, 0); merged(g, [-1, 1].flatMap(k => [1.8, -1.2].map(x => { const t = new THREE.TorusGeometry(.42, .06, 4, 14, Math.PI); return at(t, x, .33, k * 1.02); })), std('#2a2b2e', .7), false);
      add(g, new THREE.BoxGeometry(.12, .12, 1.7), chromeM, 2.4, .62, 0); merged(g, [-1, 1].map(k => at(cyl(.11, .05, 'x', 12), 2.38, 1.05, k * .62)), std('#fff6d0', .2), false);
      add(g, new THREE.BoxGeometry(2.4, .12, 1.9), dk, -.7, .55, 0); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.4, .5, .06), -.7, .85, k * .92)), c1); add(g, new THREE.BoxGeometry(.06, .5, 1.9), c1, -1.9, .85, 0);
      merged(g, [...Array(5)].map((_, i) => at(new THREE.BoxGeometry(2.3, .03, .04), -.7, .62, -.7 + i * .35)), steel, false);
      [[1.8, 1], [1.8, -1], [-1.2, 1], [-1.2, -1]].forEach(([x, k]) => { const w = wheel(.33, .2); w.position.set(x, .33, k * .86); g.add(w); }); return g;
    }
    /* ---- shared: rounded-box loft for car bodies. station = [x, halfWidth, yBottom, yTop, roundTop, roundBottom] ---- */
    function carLoft(ST) { const ring = ([x, w, y0, y1, rt, rb]) => { const pts = []; const arc = (cx, cy, r, a0, a1, n = 3) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cy + Math.sin(a) * r, cx + Math.cos(a) * r]); } };
        arc(w - rt, y1 - rt, rt, Math.PI / 2, 0); arc(w - rb, y0 + rb, rb, 0, -Math.PI / 2); arc(-w + rb, y0 + rb, rb, -Math.PI / 2, -Math.PI); arc(-w + rt, y1 - rt, rt, Math.PI, Math.PI / 2); return { x, r: pts.reverse() }; };
      return loftGeo(ST.map(ring)); }
    const carWheels = (g, xs, tz, r = .36, w = .19, bw) => xs.forEach(x => [-1, 1].forEach(k => { const wl = wheel(r, w, { rim: std('#e8e6e0', .35, .25) }); wl.position.set(x, r, k * tz); g.add(wl);
      if (bw) { const well = new THREE.CircleGeometry(r * 1.18, 20, 0, Math.PI); if (k < 0) well.rotateY(Math.PI); add(g, well, std('#121214', .9), x, r, k * (bw + .004)); } }));
    const capEnd = (g, ST, i, mat, dir) => { const s = ST[i], w = s[1], y0 = s[2], y1 = s[3]; add(g, new THREE.BoxGeometry(.02, y1 - y0 - .1, w * 2 - .1), mat, s[0] + dir * .005, (y0 + y1) / 2, 0); };
    /* ---- VW Type 2 (T1) "Kombi", 1950–67. Real: L 4.28 m, W 1.75 m, H 1.94 m, wheelbase 2.40 m.
       Rounded loaf body, split (two-pane) windscreen, V-shaped two-tone front, round headlights low, four side windows a side,
       rear engine louvres. No badges. x = front. API matches compactVan: userData.seats, setCargo(c). */
    function kombi(o = {}) {
      const g = new THREE.Group(), c1 = std(o.color || '#c9a24a', .42, .12), c2 = std(o.color2 || '#efe9da', .42, .08), dk = std('#2a2b2e', .7);
      const LO = [[-2.14, .82, .3, 1.15, .1, .12], [-2.08, .87, .28, 1.15, .1, .12], [1.98, .87, .28, 1.15, .1, .12], [2.12, .8, .32, 1.15, .1, .14]];
      const UP = [[-2.12, .8, 1.15, 1.9, .3, .02], [-2.04, .86, 1.15, 1.96, .34, .02], [1.86, .86, 1.15, 1.96, .34, .02], [2.08, .8, 1.15, 1.86, .3, .02], [2.13, .72, 1.15, 1.72, .26, .02]];
      add(g, carLoft(LO), c1); add(g, carLoft(UP), c2); capEnd(g, LO, 0, c1, -1); capEnd(g, LO, 3, c1, 1); capEnd(g, UP, 0, c2, -1); capEnd(g, UP, 4, c2, 1);
      // V on the front: colour-2 wedge pointing down into the lower body
      const v = new THREE.Shape([[-.62, 1.15], [.62, 1.15], [0, .62]].map(([z, y]) => new THREE.Vector2(z, y))); const vg = new THREE.ShapeGeometry(v); vg.rotateY(Math.PI / 2); add(g, vg, c2, 2.135, 0, 0);
      // split windscreen, side windows (4 a side), rear window
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.03, .5, .66).rotateZ(-.16), 2.1, 1.5, k * .36)), glass, false); add(g, new THREE.BoxGeometry(.05, .55, .06), c2, 2.12, 1.5, 0);
      merged(g, [-1, 1].flatMap(k => [1.25, .4, -.45, -1.3].map(x => at(new THREE.BoxGeometry(.72, .42, .03), x, 1.55, k * .875))), glass, false);
      const rearWin = merged(g, [-1, 1].flatMap(k => [.4, -.45, -1.3].map(x => at(new THREE.BoxGeometry(.72, .42, .035), x, 1.55, k * .878))), glass, false);
      const rearPanel = merged(g, [-1, 1].flatMap(k => [.4, -.45, -1.3].map(x => at(new THREE.BoxGeometry(.74, .44, .04), x, 1.55, k * .88))), c2, false); rearPanel.visible = false;
      add(g, new THREE.BoxGeometry(.03, .34, 1.0), glass, -2.13, 1.55, 0);
      // headlights, bumpers, louvres, door seams, wheel arches
      merged(g, [-1, 1].map(k => at(cyl(.1, .06, 'x', 14), 2.13, .88, k * .58)), std('#fff6d0', .2), false); merged(g, [-1, 1].map(k => at(new THREE.TorusGeometry(.105, .018, 4, 14).rotateY(Math.PI / 2), 2.15, .88, k * .58)), chrome, false);
      merged(g, [2.22, -2.2].map(x => at(new THREE.BoxGeometry(.08, .1, 1.72), x, .42, 0)), chrome, false);
      merged(g, [-1, 1].flatMap(k => [0, 1, 2, 3, 4].map(i => at(new THREE.BoxGeometry(.3, .025, .02), -1.85, .9 + i * .045, k * .885))), dk, false);
      merged(g, [-1, 1].flatMap(k => [.85, -.1, 1.75].map(x => at(new THREE.BoxGeometry(.012, .82, .012), x, .75, k * .885))), dk, false);
      carWheels(g, [1.2, -1.2], .8, .36, .19, .87);
      const seats = new THREE.Group(); g.add(seats); const sm = std('#3a3c44', .9); add(seats, new THREE.BoxGeometry(.5, .18, 1.4), sm, -.7, .75, 0); add(seats, new THREE.BoxGeometry(.14, .6, 1.4), sm, -.95, 1.1, 0);
      g.userData.seats = seats; g.userData.setCargo = c => { seats.visible = !c; rearWin.visible = !c; rearPanel.visible = !!c; }; return g;
    }
    /* ---- VW Type 2 (T1) single-cab pickup ("Pritsche"). Real: L 4.29 m, W 1.75 m, wheelbase 2.40 m; T1 cab front, flat drop-side bed.
       API kept from pickup60s: o.color, o.color2. x = front */
    function pickup60s(o = {}) {
      const g = new THREE.Group(), c1 = std(o.color || '#6a9ab0', .42, .12), c2 = std(o.color2 || '#efe9da', .42, .08), dk = std('#2a2b2e', .7);
      const LO = [[-2.14, .84, .3, .75, .06, .1], [.6, .87, .28, 1.15, .1, .12], [1.98, .87, .28, 1.15, .1, .12], [2.12, .8, .32, 1.15, .1, .14]];
      const CAB = [[.62, .84, 1.15, 1.92, .3, .02], [.7, .86, 1.15, 1.96, .34, .02], [1.86, .86, 1.15, 1.96, .34, .02], [2.08, .8, 1.15, 1.86, .3, .02], [2.13, .72, 1.15, 1.72, .26, .02]];
      add(g, carLoft(LO.slice(1)), c1); add(g, carLoft(CAB), c2); capEnd(g, LO, 1, c1, -1); capEnd(g, LO, 3, c1, 1); capEnd(g, CAB, 0, c2, -1); capEnd(g, CAB, 4, c2, 1);
      // lower body under the bed (lockers) + flat bed with drop sides
      add(g, new THREE.BoxGeometry(2.7, .5, 1.72), c1, -.75, .55, 0); add(g, new THREE.BoxGeometry(2.74, .06, 1.76), dk, -.75, .82, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.74, .36, .04), -.75, 1.0, k * .88)), c1); add(g, new THREE.BoxGeometry(.04, .36, 1.76), c1, -2.12, 1.0, 0); add(g, new THREE.BoxGeometry(.04, .36, 1.76), c1, .6, 1.0, 0);
      merged(g, [...Array(5)].map((_, i) => at(new THREE.BoxGeometry(2.6, .02, .04), -.75, .86, -.7 + i * .35)), steel, false);
      const v = new THREE.Shape([[-.62, 1.15], [.62, 1.15], [0, .62]].map(([z, y]) => new THREE.Vector2(z, y))); const vg = new THREE.ShapeGeometry(v); vg.rotateY(Math.PI / 2); add(g, vg, c2, 2.135, 0, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.03, .5, .66).rotateZ(-.16), 2.1, 1.5, k * .36)), glass, false); add(g, new THREE.BoxGeometry(.05, .55, .06), c2, 2.12, 1.5, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.7, .42, .03), 1.3, 1.55, k * .875)), glass, false); add(g, new THREE.BoxGeometry(.03, .3, 1.1), glass, .61, 1.55, 0);
      merged(g, [-1, 1].map(k => at(cyl(.1, .06, 'x', 14), 2.13, .88, k * .58)), std('#fff6d0', .2), false); merged(g, [2.22, -2.18].map(x => at(new THREE.BoxGeometry(.08, .1, 1.72), x, .42, 0)), chrome, false);
      const vee = new THREE.Group(); g.add(vee);
      carWheels(g, [1.2, -1.2], .8, .36, .19, .87); return g;
    }
    /* ---- US full-size pickup, early 1960s (Ford F-100 "Styleside" proportions; no badges). Real: L ≈ 4.9 m, W ≈ 2.0 m, H ≈ 1.75 m, wheelbase 2.92 m.
       Long flat hood, wraparound windscreen, slab sides with integrated bed, quad-style grille with twin round headlights, chrome bumpers. x = front */
    function pickupUS(o = {}) {
      const g = new THREE.Group(), c1 = std(o.color || '#2b5fa0', .4, .14), c2 = std(o.color2 || '#e8e4da', .42, .08), dk = std('#2a2b2e', .7);
      const BODY = [[-.2, 1.0, .36, 1.08, .05, .08], [1.95, 1.0, .36, 1.12, .08, .08], [2.38, .98, .4, 1.1, .1, .1], [2.45, .94, .44, 1.02, .08, .1]];
      add(g, carLoft(BODY), c1); capEnd(g, BODY, 3, c1, 1);
      // open Styleside bed: floor, double-wall sides flush with the cab, tailgate
      add(g, new THREE.BoxGeometry(2.3, .3, 2.0), c1, -1.35, .51, 0); add(g, new THREE.BoxGeometry(2.24, .04, 1.7), std('#3a3a3c', .8), -1.35, .68, 0);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.3, .42, .15), -1.35, .87, k * .925)), c1); add(g, new THREE.BoxGeometry(.1, .42, 2.0), c1, -2.45, .87, 0); add(g, new THREE.BoxGeometry(.1, .42, 2.0), c1, -.25, .87, 0);
      const CAB = [[-.15, .92, 1.08, 1.68, .14, .02], [-.05, .94, 1.08, 1.74, .16, .02], [.5, .94, 1.08, 1.74, .16, .02], [.95, .96, 1.08, 1.12, .04, .02]];
      add(g, carLoft(CAB), c2); capEnd(g, CAB, 0, c2, -1);
      add(g, new THREE.BoxGeometry(.03, .58, 1.7).rotateZ(.85), glass, .74, 1.42, 0); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.5, .38, .03), .22, 1.45, k * .945)), glass, false); add(g, new THREE.BoxGeometry(.03, .3, 1.2), glass, -.16, 1.45, 0);
      add(g, new THREE.BoxGeometry(.04, .34, 1.4), std('#cfd2d4', .3, .3), 2.46, .8, 0); merged(g, [-1, 1].map(k => at(cyl(.12, .06, 'x', 14), 2.47, .8, k * .72)), std('#fff6d0', .2), false);
      merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(.02, .02, 1.3), 2.48, .7 + i * .1, 0)), dk, false);
      merged(g, [2.55, -2.52].map(x => at(new THREE.BoxGeometry(.1, .14, 1.96), x, .48, 0)), chrome, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(4.6, .03, .02), .05, .9, k * 1.006)), c2, false);
      carWheels(g, [1.55, -1.4], .92, .38, .22, 1.0); return g;
    }
    /* ---------------- Compact van, 1:1 after the first-generation Ford Transit Connect (US 2010, the "Chicken Tax" van).
       Real: L 4.59 m, W 1.80 m, H 2.01 m (tall roof), wheelbase 2.91 m. Short sloping hood, steep raked windscreen, tall flat-sided box,
       sliding side door, split rear barn doors, black bumpers/mirrors/lower cladding, big swept headlights, no badges. x = front.
       API kept: userData.seats, setCargo(c) — passenger windows + rear seats (import) vs blank panels (after the seats come out). */
    function compactVan(o = {}) {
      const g = new THREE.Group(), c1 = std(o.color || '#e8e8ea', .36, .22), dk = std('#26272a', .75), trim = std('#3a3b3f', .6);
      const LO = [[-2.29, .86, .34, 1.12, .08, .14], [-2.22, .895, .3, 1.12, .08, .14], [1.35, .895, .3, 1.12, .08, .14], [1.9, .87, .3, .98, .14, .14], [2.22, .8, .32, .84, .16, .14], [2.29, .7, .38, .74, .12, .12]];
      const UP = [[-2.28, .84, 1.1, 1.95, .12, .02], [-2.22, .88, 1.1, 2.0, .14, .02], [.5, .88, 1.1, 2.0, .16, .02], [.95, .865, 1.1, 1.6, .14, .02], [1.36, .845, 1.1, 1.16, .06, .02]];
      const OPEN = !!o.open, cut = (ST, x0, x1) => { const lerpS = x => { for (let i = 1; i < ST.length; i++) if (x <= ST[i][0]) { const p = ST[i - 1], q = ST[i], t = (x - p[0]) / (q[0] - p[0]); return p.map((v, j) => v + (q[j] - v) * t); } return ST[ST.length - 1]; };
        return [lerpS(x0), ...ST.filter(st => st[0] > x0 && st[0] < x1), lerpS(x1)]; };
      if (!OPEN) { add(g, carLoft(LO), c1); add(g, carLoft(UP), c1); }
      else { // sliding door open on the +z side: body built as front + rear lofts and an open middle bay (floor, roof, far wall, sill)
        [[-2.29, -1.2], [-.05, 2.29]].forEach(([x0, x1]) => add(g, carLoft(cut(LO, x0, x1)), c1)); [[-2.28, -1.2], [-.05, 1.36]].forEach(([x0, x1]) => add(g, carLoft(cut(UP, x0, x1)), c1));
        const inner = std('#4a4c52', .9); add(g, new THREE.BoxGeometry(1.15, 1.7, .04), c1, -.625, 1.15, -.875); add(g, new THREE.BoxGeometry(1.15, .08, 1.62), c1, -.625, 1.96, 0); add(g, new THREE.BoxGeometry(1.15, .25, .04), c1, -.625, .43, .875);
        add(g, new THREE.BoxGeometry(1.15, .06, 1.72), inner, -.625, .56, 0); merged(g, [-1.2, -.05].map(x => at(new THREE.BoxGeometry(.02, 1.4, 1.7), x, 1.25, 0)), inner, false);
        add(g, new THREE.BoxGeometry(1.12, 1.38, .04), c1, -1.72, 1.22, .94); add(g, new THREE.BoxGeometry(.7, .5, .02), glass, -1.72, 1.6, .965); }
      capEnd(g, LO, 0, c1, -1); capEnd(g, LO, 5, c1, 1); capEnd(g, UP, 0, c1, -1);
      // windscreen on the rake from (1.36, 1.16) to (.5, 1.98)
      { const a = Math.atan2(1.98 - 1.16, .5 - 1.36), len = Math.hypot(.86, .82); add(g, new THREE.BoxGeometry(len, .03, 1.5), glass, (1.36 + .5) / 2 + .01, (1.16 + 1.98) / 2 + .01, 0).rotation.z = a; }
      // front door windows (trapezoid via two boxes), B-pillar, rear side windows / panels (setCargo), rear barn-door windows
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(.75, .55, .03), .45, 1.58, k * .885), at(new THREE.BoxGeometry(.3, .32, .03).rotateZ(.75), 1.0, 1.4, k * .875)]), glass, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.1, .7, .035), .02, 1.55, k * .888)), dk, false);
      const rearWin = merged(g, [-1, 1].flatMap(k => [-.75, -1.75].filter(x => !(OPEN && k > 0)).map(x => at(new THREE.BoxGeometry(.85, .55, .035), x, 1.6, k * .888))), glass, false);
      const rearPanel = merged(g, [-1, 1].flatMap(k => [-.75, -1.75].filter(x => !(OPEN && k > 0)).map(x => at(new THREE.BoxGeometry(.87, .57, .04), x, 1.6, k * .89))), c1, false); rearPanel.visible = false;
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.03, .5, .7), -2.3, 1.6, k * .4)), glass, false); add(g, new THREE.BoxGeometry(.04, 1.55, .02), dk, -2.31, 1.15, 0);
      // sliding-door track + seams, door handles, front door seam
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(1.5, .03, .02), -1.0, 1.32, k * .9), at(new THREE.BoxGeometry(.015, .85, .015), -.1, .82, k * .9), at(new THREE.BoxGeometry(.015, .85, .015), -1.55, .82, k * .9), at(new THREE.BoxGeometry(.015, 1.0, .015), 1.12, .82, k * .9), at(new THREE.BoxGeometry(.14, .04, .03), .15, 1.2, k * .91), at(new THREE.BoxGeometry(.14, .04, .03), -.3, 1.2, k * .91)]), dk, false);
      // black lower cladding, bumpers, grille (no badge), swept headlights, fog lamps, mirrors, tail lamps on the D-pillars
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(3.3, .18, .03), -.4, .42, k * .9)), trim, false);
      add(g, new THREE.BoxGeometry(.16, .3, 1.76), trim, 2.25, .5, 0); add(g, new THREE.BoxGeometry(.16, .28, 1.74), trim, -2.3, .5, 0);
      add(g, new THREE.BoxGeometry(.06, .22, 1.0), dk, 2.28, .74, 0); merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(.065, .025, .96), 2.29, .66 + i * .07, 0)), std('#8a8d92', .3, .6), false);
      merged(g, [-1, 1].map(k => { const h = new THREE.BoxGeometry(.5, .2, .34); h.rotateY(k * .35); return at(h, 2.05, .9, k * .6); }), std('#e8eef2', .15, .2), false);
      merged(g, [-1, 1].map(k => at(cyl(.06, .04, 'x', 12), 2.32, .45, k * .62)), std('#fff6d0', .2), false);
      merged(g, [-1, 1].flatMap(k => [at(new THREE.BoxGeometry(.18, .24, .08), 1.15, 1.45, k * 1.0), at(new THREE.BoxGeometry(.1, .04, .14), 1.18, 1.45, k * .93)]), dk, false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.05, .5, .1), -2.28, 1.55, k * .82)), std('#b83a32', .35), false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(2.4, .04, .04), -.9, 2.02, k * .6)), trim, false);
      carWheels(g, [1.46, -1.45], .78, .33, .2, .9);
      const seats = new THREE.Group(); g.add(seats); const sm = std('#3a3c44', .9); add(seats, new THREE.BoxGeometry(.5, .18, 1.5), sm, -.6, .75, 0); add(seats, new THREE.BoxGeometry(.14, .6, 1.5), sm, -.85, 1.1, 0);
      g.userData.seats = seats; g.userData.setCargo = c => { seats.visible = !c; rearWin.visible = !c; rearPanel.visible = !!c; }; return g;
    }
    /* ---- compact van V1 (generic, pre-1:1) ---- */
    function compactVanV1(o = {}) {
      const g = new THREE.Group(), c1 = std(o.color || '#e8e8ea', .38, .2), dk = std('#2a2b2e', .7);
      const body = prof([[0, 0], [4.3, 0], [4.4, .5], [4.2, .95], [3.4, 1.55], [3.1, 1.85], [.1, 1.85], [0, 1.6]], 1.8, .14); body.translate(0, 0, -.9); add(g, body, c1, -2.2, .35, 0);
      add(g, new THREE.BoxGeometry(1.02, .04, 1.6), glass, 1.62, 1.64, 0).rotation.z = 2.498; merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.75, .45, .04), .65, 1.82, k * 1.05)), glass, false);
      const rearWin = merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.7, .5, .04), -.9, 1.82, k * 1.05)), glass, false); const rearPanel = merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.72, .52, .05), -.9, 1.82, k * 1.055)), c1, false); rearPanel.visible = false;
      add(g, new THREE.BoxGeometry(.2, .2, 1.8), dk, 2.15, .5, 0); add(g, new THREE.BoxGeometry(.06, .35, 1.2), dk, 2.17, .8, 0); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(.06, .18, .32), 2.17, .98, k * .66)), std('#fff6d0', .2), false);
      const seats = new THREE.Group(); g.add(seats); const sm = std('#3a3c44', .9); add(seats, new THREE.BoxGeometry(.5, .18, 1.5), sm, -.9, .75, 0); add(seats, new THREE.BoxGeometry(.14, .6, 1.5), sm, -1.15, 1.1, 0);
      [[1.4, 1], [1.4, -1], [-1.4, 1], [-1.4, -1]].forEach(([x, k]) => { const w = wheel(.32, .2); w.position.set(x, .32, k * .86); g.add(w); });
      g.userData.seats = seats; g.userData.setCargo = c => { seats.visible = !c; rearWin.visible = !c; rearPanel.visible = !!c; }; return g;
    }
    /* ---------------- Lockheed SR-71A Blackbird, rebuilt 1:1 from published dimensions (then ×0.5 to fit the sets).
       Real (NASA FS-030, USAF museum, sr-71.org): length 32.74 m incl. 1.5 m nose probe, span 16.94 m, height 5.64 m
       (ground to fin tips), wing LE sweep 52.63°, wing root chord 18.45 m, fin root/tip chord 4.51/2.39 m canted 15° inboard,
       fuselage Ø1.62 m with wide chines, nacelles mid-wing with spike inlets, wheel track 5 m, wheelbase 12 m, 3-wheel main
       bogies, twin nose wheels. x = nose, y = up, z = span. Ground at y = -1.72 after scaling (same as the old model). */
    function sr71(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale || .5); g.position.y = -.77; root.add(g);
      const blk = std('#1c1f26', .55, .14, { side: THREE.DoubleSide }), blk2 = std('#262a33', .5, .14, { side: THREE.DoubleSide }), seam = std('#0b0c0f', .8),
        dk = std('#0e0f12', .6), glassM = std('#5d6e80', .08, .2), metal = std('#4a4d55', .35, .55), burn = std('#3b3a3c', .45, .5), lite = std('#8c929e', .5, .2);
      const GROUND = -1.9, NOSE = 14.87, TAN = Math.tan(52.63 * Math.PI / 180), NZ = 4.1, TIP = 8.47, TE = -13.2;
      const lerpT = (T, x) => { if (x >= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x >= T[i][0]) { const a = T[i - 1], b = T[i], k = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * k; } return T[T.length - 1][1]; };
      // fuselage + chines: body radius rb, chine half-width w, top/bottom heights
      const RB = [[NOSE, .02], [14, .24], [12.5, .44], [10.5, .6], [8.5, .7], [6.5, .76], [4.5, .8], [0, .81], [-6, .81], [-12, .74], [-14.5, .58], [-16.37, .2]];
      const W = [[NOSE, .03], [14, .4], [12.5, .78], [10.5, 1.12], [8.5, 1.42], [6.5, 1.66], [4.5, 1.84], [2.5, 1.95], [0, 1.5], [-3, 1.0], [-8, .92], [-12, .86], [-14.5, .66], [-16.37, .22]];
      const TOP = [[NOSE, .02], [13, .36], [11, .62], [9.6, .86], [8.4, .96], [6.5, .94], [4.5, .86], [0, .82], [-10, .8], [-14.5, .6], [-16.37, .2]];
      const LOW = [[NOSE, .02], [13, .22], [10, .38], [6, .5], [0, .56], [-10, .55], [-14.5, .4], [-16.37, .16]];
      const ring = x => { const rb = lerpT(RB, x), w = Math.max(lerpT(W, x), rb + .02), h = lerpT(TOP, x), l = lerpT(LOW, x);
        const half = [[h, 0], [h * .93, rb * .42], [h * .66, rb * .8], [h * .28, rb * 1.02], [.07, (rb + w) / 2], [.0, w], [-.05, (rb + w) / 2], [-l * .45, rb * .96], [-l * .85, rb * .55], [-l, 0]];
        return [...half, ...half.slice(1, -1).reverse().map(([y, z]) => [y, -z])]; };
      const XS = [NOSE, 14.4, 14, 13.3, 12.5, 11.5, 10.5, 9.5, 8.5, 7.5, 6.5, 5.5, 4.5, 3.5, 2.5, 1.2, 0, -1.5, -3, -5, -8, -10, -12, -13.4, -14.5, -15.5, -16.37];
      add(g, loftGeo(XS.map(x => ({ x, r: ring(x) }))), blk);
      { const r = ring(-16.37); const sh = new THREE.Shape(r.map(([y, z]) => new THREE.Vector2(z, y))); const cap = new THREE.ShapeGeometry(sh); cap.rotateY(Math.PI / 2); add(g, cap, dk, -16.37, 0, 0); }
      // nose probe (1.5 m) with pitot head
      merged(g, [rodGeo(V(NOSE - .2, 0, 0), V(NOSE + 1.5, 0, 0), .045, 8), at(cyl(.07, .25, 'x', 8), NOSE + .9, 0, 0)], metal, false);
      // chine edge strip (slightly lighter) so the spear silhouette reads in ink
      merged(g, [NOSE - .6, 13, 11.5, 10, 8.5, 7, 5.5, 4].flatMap((x, i, a) => i ? [-1, 1].map(k => { const x0 = a[i - 1]; const p0 = V(x0, 0, k * lerpT(W, x0)), p1 = V(x, 0, k * lerpT(W, x)); return rodGeo(p0, p1, .03, 4); }) : []), blk2, false);
      // tandem canopies: pilot (wide, framed) + RSO (small windows, flush)
      const can = (x0, x1, hw, hh) => { const xs = [x0, (x0 * 2 + x1) / 3, (x0 + x1 * 2) / 3, x1]; return xs.map((x, i) => { const b = lerpT(TOP, x), s = [.25, 1, 1, .55][i];
        return { x, r: [[b - .02, -hw * s], [b + hh * .6 * s, -hw * .7 * s], [b + hh * s, 0], [b + hh * .6 * s, hw * .7 * s], [b - .02, hw * s]] }; }); };
      add(g, loftGeo(can(9.9, 8.1, .52, .3), false), glassM); add(g, loftGeo(can(7.7, 6.7, .44, .14), false), glassM);
      merged(g, [9.35, 8.75, 7.25].map(x => at(new THREE.BoxGeometry(.06, .07, x > 8 ? .95 : .8), x, lerpT(TOP, x) + (x > 8 ? .27 : .12), 0)).concat([-1, 1].map(k => rodGeo(V(9.9, lerpT(TOP, 9.9) + .02, k * .1), V(8.2, lerpT(TOP, 8.2) + .17, k * .42), .025, 4))), seam, false);
      // air-refuelling receptacle + drag-chute door on the spine
      add(g, new THREE.BoxGeometry(.7, .04, .32), dk, 3.2, lerpT(TOP, 3.2) + .005, 0); add(g, new THREE.BoxGeometry(1.1, .03, .7), blk2, -9.5, lerpT(TOP, -9.5) + .005, 0);
      // panel seams around the body
      merged(g, [11, 8, 5, 2, -2, -6, -10, -13].map(x => { const r = ring(x); return new THREE.TorusGeometry(1, .008, 3, 24).scale(1, lerpT(TOP, x) * .98, lerpT(RB, x) * 1.01).rotateY(Math.PI / 2).translate(x, 0, 0); }), seam, false);
      // wings: inner panels (body ↔ nacelle) and outer panels (nacelle ↔ tip), LE sweep 52.63°
      const leOut = z => -12 + (TIP - z) * TAN;
      [-1, 1].forEach(k => {
        const inner = [[4.6, .6], [3.0, 1.75], [1.6, 2.35], [.6, 3.0], [-.4, NZ - .3], [-13.6, NZ - .3], [-13.6, .6]];
        const wi = plate(inner.map(([x, z]) => [x, z * k]), .1, .05); wi.rotateX(Math.PI / 2); add(g, wi, blk, 0, 0, 0);
        const outer = [[leOut(NZ), NZ], [leOut(6.5), 6.5], [leOut(8.2), 8.2], [-12.3, TIP], [-12.9, TIP - .05], [TE, 8.1], [TE, NZ]];
        const wo = plate(outer.map(([x, z]) => [x, z * k]), .09, .045); wo.rotateX(Math.PI / 2); add(g, wo, blk, 0, -.02, 0);
        // chordwise skin corrugations (the Blackbird's wing skins are corrugated to take thermal growth)
        const cr = []; for (let z = NZ + 1.3; z < TIP - .3; z += .32) { const x0 = leOut(z) - .25, x1 = TE + .2; cr.push(at(new THREE.BoxGeometry(x0 - x1, .012, .025), (x0 + x1) / 2, .075, z * k)); }
        for (let z = 1.2; z < NZ - 1.3; z += .32) { const x0 = Math.min(3.0 - (z - 1.75) * 2.3, 2.5), x1 = -13.3; cr.push(at(new THREE.BoxGeometry(x0 - x1, .012, .025), (x0 + x1) / 2, .085, z * k)); }
        merged(g, cr, blk2, false);
        // elevon / aileron hinge lines
        merged(g, [at(new THREE.BoxGeometry(.04, .02, NZ - 1.6), -12.2, .08, k * (NZ + .9) / 2), at(new THREE.BoxGeometry(.04, .02, 2.6), -12.0, .075, k * 6.9), at(new THREE.BoxGeometry(1.2, .02, .04), -12.6, .075, k * 5.6), at(new THREE.BoxGeometry(1.2, .02, .04), -12.6, .075, k * 8.2)], seam, false);
        const nav = add(g, new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: k > 0 ? '#34e07a' : '#ff3b30' }), -12.4, 0, k * (TIP + .02)); nav.layers.set(L_FX);
        // nacelle: lathe profile (r, x) from cowl lip to nozzle; spike inlet; cowl lip ring; bypass doors; ejector flaps
        const N = new THREE.Group(); N.position.set(0, 0, k * NZ); g.add(N);
        const prof = [[.93, .95], [1.02, .7], [1.1, -.5], [1.17, -3], [1.19, -7], [1.17, -11], [1.08, -13.4], [1.0, -15.0], [.95, -16.25]];
        const lg = new THREE.LatheGeometry([...prof].reverse().map(([r, x]) => new THREE.Vector2(r, x)), 28); lg.rotateZ(-Math.PI / 2); add(N, lg, blk);
        add(N, new THREE.TorusGeometry(.95, .045, 6, 28).rotateY(Math.PI / 2), burn, .95, 0, 0);
        add(N, new THREE.RingGeometry(.5, .95, 28).rotateY(-Math.PI / 2), dk, .8, 0, 0);
        const sp = new THREE.LatheGeometry([[0, 3.25], [.12, 2.9], [.34, 2.1], [.52, 1.2], [.62, .5], [.6, .2]].reverse().map(([r, x]) => new THREE.Vector2(r, x)), 24); sp.rotateZ(-Math.PI / 2); add(N, sp, burn);
        merged(N, [...Array(6)].map((_, i) => { const a = (i - 2.5) * .32 + (k > 0 ? 0 : Math.PI); return new THREE.BoxGeometry(.5, .02, .22).translate(0, 1.12, 0).rotateX(a).translate(-1.6, 0, 0); }), dk, false);
        merged(N, [...Array(16)].map((_, i) => new THREE.BoxGeometry(.9, .03, .34).translate(0, .93, 0).rotateX(i / 16 * Math.PI * 2).translate(-15.8, 0, 0)), burn, false);
        const ex = mesh(new THREE.CircleGeometry(.86, 24), new THREE.MeshBasicMaterial({ color: '#2a140a' }), false); ex.rotation.y = -Math.PI / 2; ex.position.set(-16.2, 0, 0); N.add(ex);
        merged(N, [-.6, -4, -8, -12].map(x => new THREE.TorusGeometry(1.18, .01, 3, 28).rotateY(Math.PI / 2).translate(x, 0, 0)), seam, false);
        // all-moving fin on the nacelle, canted 15° inboard
        const fin = plate([[0, 0], [-4.51, 0], [-4.3, 2.75], [-1.91, 2.75]], .1, .05); const fm = add(N, fin, blk, -9.4, 1.0, 0); fm.rotation.x = k * 15 * Math.PI / 180;
        add(N, new THREE.BoxGeometry(4.2, .22, .3), blk2, -11.6, 1.08, 0);
      });
      // FX: heat glow + afterburner flames (same API as before)
      const heat = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8).scale(17, 1.8, 6.5), new THREE.MeshBasicMaterial({ color: '#ff6a2a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); heat.position.set(-1, .3, 0); heat.layers.set(L_FX); g.add(heat);
      const flames = [-1, 1].map(k => { const f = mesh(new THREE.ConeGeometry(.85, 5.2, 14, 1, true).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffb05a', transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), false); f.position.set(-18.85, 0, NZ * k); f.layers.set(L_FX); f.visible = false; g.add(f); return f; });
      // landing gear: twin nose wheels at x 4.2, 3-wheel main bogies at x -7.8, track 5 m; wheels touch GROUND
      const gear = new THREE.Group(); g.add(gear);
      const leg = (x, z, top, r) => merged(gear, [rodGeo(V(x, top, z), V(x, GROUND + r, z), .1, 8), rodGeo(V(x + .9, top - .1, z), V(x, GROUND + r + .6, z), .05, 6)], metal);
      leg(4.2, 0, -.4, .37); [-.24, .24].forEach(dz => { const w = wheel(.37, .2); w.position.set(4.2, GROUND + .37, dz); gear.add(w); });
      add(gear, new THREE.BoxGeometry(1.6, .04, .5), blk, 4.6, -.62, .42).rotation.x = 1.25;
      [-1, 1].forEach(k => { const z = 2.5 * k; leg(-7.8, z, -.1, .42); [-1, 0, 1].forEach(j => { const w = wheel(.42, .24); w.position.set(-7.8, GROUND + .42, z + j * .3); gear.add(w); });
        add(gear, new THREE.BoxGeometry(.24, .08, 1.05), metal, -7.8, GROUND + .42, z); add(gear, new THREE.BoxGeometry(2.0, .04, .9), blk, -7.8, -.55, z + k * .7).rotation.x = k * 1.3; });
      root.userData.heat = heat; root.userData.flames = flames; root.userData.gear = gear; root.userData.drips = [[2, 1.5], [-1, -1.6], [-3, 1.8], [0, .4], [-4.5, -2.4]]; return root;
    }
    /* ---------------- SR-71 V1 (generic, pre-1:1) ---------------- */
    function sr71V1() {
      const g = new THREE.Group(), blk = std('#1e2128', .55, .12, { flatShading: false }), blk2 = std('#2a2e36', .5, .12), dk = std('#0e0f12', .6), glassM = std('#6a7a8a', .1, .1);
      const ring = (w, h, c) => [[-.05, -w], [h * .25, -w * .97], [h * .7, -w * .45], [h, 0], [h * .7, w * .45], [h * .25, w * .97], [-.05, w], [-h * .2, w * .3], [-h * .2, -w * .3]].map(([y, z]) => [y, z]);
      const S = [[9.5, .02, .02], [8, .45, .25], [6, .95, .45], [4, 1.35, .6], [2, 1.7, .62], [0, 1.9, .6], [-2.5, 1.9, .55], [-5, 1.5, .45], [-6.5, .9, .35]];
      add(g, loftGeo(S.map(([x, w, h]) => ({ x, r: ring(w, h) }))), blk);
      add(g, new THREE.SphereGeometry(.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(2.4, .8, 1), glassM, 5.4, .55, 0); add(g, new THREE.SphereGeometry(.28, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.8, .7, 1), glassM, 3.9, .58, 0);
      [-1, 1].forEach(k => { const w = plate([[2, 1.6], [-5.6, 5.2], [-6.6, 5.2], [-6.6, 1.4]].map(([x, z]) => [x, z * k]), .07, .05); w.rotateX(Math.PI / 2); add(g, w, blk2, 0, 0, 0);
        const nz = 3.0 * k; add(g, cyl(.62, 7.5, 'x', 18), blk, -2.6, .02, nz); add(g, new THREE.ConeGeometry(.42, 1.8, 18).rotateZ(-Math.PI / 2), std('#3a3d44', .4, .12), 1.9, .02, nz); add(g, new THREE.TorusGeometry(.63, .05, 6, 18).rotateY(Math.PI / 2), dk, 1.15, .02, nz);
        add(g, cyl(.56, .3, 'x', 18, .62), dk, -6.5, .02, nz); const ex = mesh(new THREE.CircleGeometry(.48, 18), new THREE.MeshBasicMaterial({ color: '#3a1a0a' }), false); ex.rotation.y = -Math.PI / 2; ex.position.set(-6.66, .02, nz); g.add(ex); ex.userData.k = k;
        const fin = plate([[0, 0], [-1.6, 0], [-2.1, 2.2], [-1.2, 2.2]], .05, .04); const fm = add(g, fin, blk2, -4.3, .5, nz); fm.rotation.x = -k * .26;
        merged(g, [...Array(8)].map((_, i) => at(new THREE.BoxGeometry(.6, .012, .03), -3.5 + i * .5, .645, nz)), dk, false); });
      merged(g, [...Array(14)].map((_, i) => at(new THREE.BoxGeometry(.02, .012, 2.6), 1.5 - i * .5, .07, 0)), dk, false);
      const heat = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8).scale(8.5, .9, 2.4), new THREE.MeshBasicMaterial({ color: '#ff6a2a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); heat.position.set(1, .2, 0); heat.layers.set(L_FX); g.add(heat);
      const flames = [-1, 1].map(k => { const f = mesh(new THREE.ConeGeometry(.45, 2.6, 14, 1, true).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffb05a', transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), false); f.position.set(-8.0, .02, 3 * k); f.layers.set(L_FX); f.visible = false; g.add(f); return f; });
      const gear = new THREE.Group(); g.add(gear); [[6, 0, .28], [-2.6, 2.1, .4], [-2.6, -2.1, .4]].forEach(([x, z, r]) => { merged(gear, [at(cyl(.06, 1.2, 'y', 8), x, -.65, z)], steel); const w = wheel(r, .22); w.position.set(x, -1.3 + (.4 - r), z); gear.add(w); });
      g.userData.heat = heat; g.userData.flames = flames; g.userData.gear = gear; g.userData.drips = [[2, 1.5], [-1, -1.6], [-3, 1.8], [0, .4], [-4.5, -2.4]]; return g;
    }
    /* ---------------- jet tanker with refuelling boom (generic). x = nose ---------------- */
    function jetTanker() {
      const g = new THREE.Group(), skin = std('#bfc4ca', .4, .12), dk = std('#2a2b2e', .6), win = std('#2b3440', .2);
      const pf = [[-9, .1], [-8, .5], [-6, .95], [6, 1.0], [7.5, .85], [8.6, .45], [9.1, .05]]; const fus = new THREE.LatheGeometry(pf.map(([x, r]) => new THREE.Vector2(r, x)), 22); fus.rotateZ(-Math.PI / 2); add(g, fus, skin);
      merged(g, [-1, 1].flatMap(k => [...Array(14)].map((_, i) => at(new THREE.BoxGeometry(.18, .2, .02), -4 + i * .7, .35, k * .97))), win, false);
      [-1, 1].forEach(k => { const w = plate([[2.2, 0], [-2.4, 8.6], [-3.6, 8.6], [-1.6, 0]].map(([x, z]) => [x, z * k]), .1, .05); w.rotateX(Math.PI / 2); add(g, w, skin, 0, -.4, 0);
        [3.2, 6].forEach(z => { const ex = 1.4 - z * .48; add(g, cyl(.38, 2.4, 'x', 14, .32), skin, ex - .4, -1.0, k * z); add(g, new THREE.TorusGeometry(.38, .04, 4, 14).rotateY(Math.PI / 2), dk, ex + .8, -1.0, k * z); add(g, new THREE.BoxGeometry(1.2, .5, .12), skin, ex - .2, -.68, k * z); }); });
      add(g, plate([[0, 0], [-2.2, 0], [-3, 3.6], [-2, 3.6]], .08, .05), skin, -6.4, .6, 0);
      [-1, 1].forEach(k => { const st = plate([[0, 0], [-1.6, 0], [-2.2, 3.4], [-1.4, 3.4]].map(([x, z]) => [x, z * k]), .06, .03); st.rotateX(Math.PI / 2); add(g, st, skin, -6.8, .4, 0); });
      const boom = new THREE.Group(); boom.position.set(-8.2, -.7, 0); g.add(boom); add(boom, cyl(.12, 6, 'x', 10), skin, -3, 0, 0); [-1, 1].forEach(k => add(boom, plate([[0, 0], [-.6, 0], [-.7, .7], [-.4, .7]].map(([x, z]) => [x, z * k]), .02, .01).rotateX(Math.PI / 2), skin, -1.2, 0, 0)); add(boom, cyl(.05, 1.2, 'x', 8), steel, -6.4, 0, 0);
      boom.rotation.z = .55; g.userData.boom = boom; return g;
    }
    /* ---------------- pykrete / ice blocks (with shatter shards) ---------------- */
    function pykreteTex() { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#cfd6d4'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 900; i++) { const a = (i * 137.5) % 256, b = (i * 59.3 + (i % 7) * 31) % 256; x.fillStyle = i % 3 ? 'rgba(150,120,80,.55)' : 'rgba(200,170,120,.5)'; x.fillRect(a, b, 2 + (i % 4), 1 + (i % 2)); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
    function iceBlock(kind = 'ice') { const g = new THREE.Group(); const geo = new THREE.BoxGeometry(.6, .6, .6, 2, 2, 2); const m = kind === 'ice' ? std('#bfe4f6', .08, .05, { transparent: true, opacity: .78 }) : new THREE.MeshStandardMaterial({ map: pykreteTex(), roughness: .7 });
      const b = add(g, geo, m, 0, .3, 0); const shards = new THREE.Group(); g.add(shards); shards.visible = false; const R = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(kind === 'ice' ? 11 : 17);
      for (let i = 0; i < 18; i++) { const sm = mesh(new THREE.TetrahedronGeometry(.08 + R() * .12, 0), m, false); sm.userData.v = V(R() - .5, R() * .8 + .2, R() - .5).normalize(); sm.userData.r = V(R(), R(), R()); shards.add(sm); }
      g.userData.block = b; g.userData.shatter = k => { b.visible = k <= 0; shards.visible = k > 0; shards.children.forEach(sm => { sm.position.copy(sm.userData.v).multiplyScalar(k * 1.6).add(V(0, .3 - k * k * .6, 0)); sm.rotation.set(sm.userData.r.x * k * 9, sm.userData.r.y * k * 9, 0); }); };
      g.userData.chip = k => { b.scale.setScalar(1 - k * .03); }; return g; }
    /* ---------------- Habakkuk ice carrier (generic) ---------------- */
    function iceCarrierV1(o = {}) {
      const g = new THREE.Group(), L = o.l || 120, W = 20, ice = new THREE.MeshStandardMaterial({ map: pykreteTex(), color: '#e6eef0', roughness: .6 }); ice.map.repeat.set(L / 6, 3);
      const hp = prof([[-L / 2, 0], [L / 2 - 8, 0], [L / 2, 6], [L / 2 - 1, 9], [-L / 2 + 1, 9], [-L / 2, 7]], W, .4); hp.translate(0, 0, -W / 2); add(g, hp, ice, 0, -5, 0);
      merged(g, [...Array(Math.round(L / 6))].map((_, i) => at(new THREE.BoxGeometry(.12, 9.2, W + .2), -L / 2 + 3 + i * 6, -.4, 0)), std('#b8c4c6', .7), false);
      merged(g, [...Array(4)].map((_, i) => at(new THREE.BoxGeometry(L - 2, .12, W + .2), 0, -3.5 + i * 2, 0)), std('#b8c4c6', .7), false);
      add(g, new THREE.BoxGeometry(L - 4, .3, W - 1), std('#5e6268', .8), 0, 4.15, 0); merged(g, [...Array(9)].map((_, i) => at(new THREE.BoxGeometry(3, .02, .3), -L / 2 + 10 + i * 11, 4.32, 0)), std('#f2efe6', .6), false);
      const isl = new THREE.Group(); isl.position.set(L * .1, 4.3, W / 2 - 3); g.add(isl); add(isl, new THREE.BoxGeometry(10, 6, 3), ice, 0, 3, 0); add(isl, new THREE.BoxGeometry(6, 2, 3.2), std('#5e6268', .7), 1, 6.6, 0); add(isl, new THREE.BoxGeometry(6.05, .7, 3.25), glass, 1, 6.8, 0); add(isl, cyl(.12, 5, 'y', 6), steel, 2, 9.5, 0);
      merged(g, [...Array(Math.round(L / 3))].map((_, i) => at(cyl(.18, W + .4, 'z', 6), -L / 2 + 2 + i * 3, -1.8, 0)), std('#8a9096', .4, .12), false);
      return g;
    }
    /* ---- Habakkuk II (Pyke / Admiralty design, 1943), rebuilt from the published design figures.
       Design: length 610 m (2,000 ft), beam 91 m (300 ft) → beam/length ≈ 0.15, pykrete walls ~12 m thick, flat flight deck,
       ship-shaped pointed bow, island on the starboard side, 26 electric motors in separate nacelles along both sides (13 a side).
       Never built — only the 1943 Patricia Lake model existed. Units: L given (default 120), deck top at y≈4.3. */
    function iceCarrier(o = {}) {
      const g = new THREE.Group(), L = o.l || 120, B = L * .15, h = B / 2, ice = new THREE.MeshStandardMaterial({ map: pykreteTex(), color: '#e6eef0', roughness: .6, side: THREE.DoubleSide }); ice.map.repeat.set(1, 1);
      const DY = 4.1, KY = -12, X0 = -L / 2, X1 = L / 2;
      const ST = [[X0, .78], [X0 + 2, .9], [X0 + 10, 1], [X1 - L * .22, 1], [X1 - L * .12, .82], [X1 - L * .05, .48], [X1 - .5, .04]];
      const ring = ([x, k]) => { const bowRise = Math.max(0, (x - (X1 - L * .12)) / (L * .12)), ky = KY + bowRise * 6;
        return { x, r: [[DY, 0], [DY, h * k], [DY - 3, h * k * 1.0], [-6, h * k * .96], [ky + 2, h * k * .7], [ky, 0], [ky + 2, -h * k * .7], [-6, -h * k * .96], [DY - 3, -h * k], [DY, -h * k]] }; };
      const hull = loftGeo(ST.map(ring)); { const p = hull.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / 9; uv[i * 2 + 1] = (p.getY(i) + Math.abs(p.getZ(i))) / 9; } hull.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
      add(g, hull, ice);
      { const r = ring(ST[0]).r; const sh = new THREE.Shape(r.map(([y, z]) => new THREE.Vector2(z, y))); const cap = new THREE.ShapeGeometry(sh); cap.rotateY(-Math.PI / 2); add(g, cap, ice, X0, 0, 0); }
      // ice-block coursing on the sides (darker joints)
      const jm = std('#b8c4c6', .7); [-1, 1].forEach(k => merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(L * .66, .14, .2), -L * .06, DY - 1.4 - i * 2.6, k * (h + .02))), jm, false));
      // flight deck: dark surface, white edge stripes + centre-line dashes
      const dsh = new THREE.Shape(); dsh.moveTo(X0 + 1, -h * .76); ST.slice(1).forEach(([x, k]) => dsh.lineTo(x, -h * k + .6)); for (let i = ST.length - 1; i >= 1; i--) dsh.lineTo(ST[i][0], h * ST[i][1] - .6); dsh.lineTo(X0 + 1, h * .76);
      const dg = new THREE.ShapeGeometry(dsh); dg.rotateX(-Math.PI / 2); add(g, dg, std('#5e6268', .8), 0, DY + .06, 0);
      merged(g, [...Array(Math.round(L / 11))].map((_, i) => at(new THREE.BoxGeometry(3, .03, .35), X0 + 10 + i * 11, DY + .1, 0)), std('#f2efe6', .6), false);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(L * .7, .03, .3), -L * .05, DY + .1, k * (h - 2.2))), std('#f2efe6', .6), false);
      // island (starboard): pykrete base, bridge, funnel, mast
      const isl = new THREE.Group(); isl.position.set(L * .08, DY, h - B * .14); g.add(isl);
      add(isl, new THREE.BoxGeometry(L * .1, 5, B * .14), ice, 0, 2.5, 0); add(isl, new THREE.BoxGeometry(L * .055, 2.2, B * .15), std('#5e6268', .7), L * .01, 6.1, 0);
      merged(isl, [...Array(6)].map((_, i) => at(new THREE.BoxGeometry(.8, .7, .05), L * .01 - L * .02 + i * L * .008, 6.3, -B * .075 - .01)), glass, false);
      add(isl, cyl(1.1, 3.4, 'y', 14), std('#4a4e54', .7), -L * .025, 7.4, 0); add(isl, cyl(.15, 7), std('#2b2e31', .6), L * .02, 10.4, 0); add(isl, new THREE.BoxGeometry(.2, .2, 3), std('#2b2e31', .6), L * .02, 12.6, 0);
      // 26 motor nacelles (13 a side) along the lower hull, each with a propeller
      const nm = std('#8a9096', .4, .15), pm = std('#4a4c50', .5, .2), NC = [], PR = [];
      [-1, 1].forEach(k => { for (let i = 0; i < 13; i++) { const x = X0 + L * .1 + i * L * .055, z = k * (h * .97 + 1.6), y = -7.5; NC.push(at(cyl(1.3, 6, 'x', 12), x, y, z), at(new THREE.SphereGeometry(1.3, 10, 6).scale(1.4, 1, 1), x + 3, y, z), at(new THREE.BoxGeometry(3, 1.5, 1.8), x, y + 1.2, z - k * 1.2));
        PR.push(at(new THREE.BoxGeometry(.3, 3.6, .5), x - 3.2, y, z), at(new THREE.BoxGeometry(.3, .5, 3.6), x - 3.2, y, z)); } });
      merged(g, NC, nm, false); merged(g, PR, pm, false);
      // AA gun sponsons along the deck edge
      merged(g, [-1, 1].flatMap(k => [-.36, -.18, .2, .32].map(f => at(cyl(1.4, 1.2, 'y', 12), L * f, DY - .8, k * (h + .9)))), std('#b8c4c6', .7));
      return g;
    }
    /* ---------------- 1943 lake prototype: boathouse over a pykrete block ---------------- */
    function protoHut() { const g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ map: rep(TX.wood, 4, 2), color: '#8a6a46', roughness: .85 }), roofM = std('#5a5a58', .8), ice = new THREE.MeshStandardMaterial({ map: pykreteTex(), roughness: .7 });
      add(g, new THREE.BoxGeometry(18, 2.2, 9), ice, 0, .2, 0); add(g, new THREE.BoxGeometry(17, 3.2, 8.4), wood, 0, 2.9, 0); const rf = prof([[-4.6, 0], [4.6, 0], [0, 2.2]], 18.4, .05); rf.rotateY(Math.PI / 2); add(g, rf, roofM, 0, 4.5, 0);
      merged(g, [...Array(5)].map((_, i) => at(new THREE.BoxGeometry(1.2, .9, .05), -6 + i * 3, 3.1, 4.22)), glass, false); merged(g, [...Array(4)].map((_, i) => at(new THREE.BoxGeometry(1.2, .9, .9), -6 + i * 4, 5.6, -2)), std('#7a7e84', .5, .1));
      merged(g, [...Array(9)].map((_, i) => at(cyl(.08, 9.2, 'z', 6), -8 + i * 2, 1.3, 0)), std('#9a9ea2', .4, .12), false); return g; }

    /* ===================== batch 019–028 (3 Des 2026) ===================== */
    // seeded random for props
    const prng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
    // side-projected UV loft: stations {x, r:[[y,z]...]} → geometry with uv=(x/L, (y-y0)/H) so painted schemes read on the hull sides
    function hullLoft(st, close = true) { const g = loftGeo(st, close), p = g.attributes.position, uv = new Float32Array(p.count * 2);
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < p.count; i++) { x0 = Math.min(x0, p.getX(i)); x1 = Math.max(x1, p.getX(i)); y0 = Math.min(y0, p.getY(i)); y1 = Math.max(y1, p.getY(i)); }
      for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) - x0) / (x1 - x0); uv[i * 2 + 1] = (p.getY(i) - y0) / (y1 - y0); } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g; }
    // WWI dazzle scheme texture (Wilkinson style: intersecting wedges, stripes, curves) — every seed is a unique scheme
    function dazzleTex(seed = 3, cols = ['#f2f0ea', '#1c1f26', '#5f7fa6', '#9aa7b4']) { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d'), r = prng(seed * 7919 + 1);
      g.fillStyle = cols[0]; g.fillRect(0, 0, 1024, 256);
      for (let k = 0; k < 9; k++) { g.save(); g.translate(r() * 1024, r() * 256); g.rotate((r() - .5) * 1.6); const w = 60 + r() * 220, n = 3 + Math.floor(r() * 5);
        for (let i = 0; i < n; i++) { g.fillStyle = cols[1 + ((i + k) % (cols.length - 1))]; g.fillRect(-w, i * 2 * (10 + r() * 14), w * 2, 10 + r() * 16); } g.restore(); }
      for (let k = 0; k < 7; k++) { g.fillStyle = cols[1 + Math.floor(r() * (cols.length - 1))]; g.beginPath(); const x = r() * 1024, y = r() * 256; g.moveTo(x, y); g.lineTo(x + (r() - .5) * 500, y + (r() - .5) * 300); g.lineTo(x + (r() - .5) * 500, y + (r() - .5) * 300); g.closePath(); g.fill(); }
      g.globalAlpha = .12; for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? '#000' : '#fff'; g.fillRect(r() * 1024, r() * 256, 4 + r() * 10, 1); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
    /* ---------------- generic steel ship. kind: 'dazzle' (WWI steamer ~120 m), 'frigate' (1970s ASW frigate ~113 m), 'coastguard' (~70 m).
       Built 1:1 in metres, then scaled by o.scale. x = bow, y = up, z = beam. userData.wake / smoke anchor */
    /* ---------------- railway gantry crane (Gustav assembly used two ≈110 t gantries straddling the twin track) ----------------
       lattice legs on rail trucks, box-truss bridge spanning z, trolley + 4-fall hoist with hook block, cab, ladders. x = along track. */
    function gantryCrane(o = {}) { const g = new THREE.Group(), span = o.span || 15, H = o.h || 19, P = painted(o.color || '#4f5446'), dk = std('#2a2b27', .6, .2), st = std('#6a6a64', .45, .3), cableM = std('#222', .6);
      const lat = []; [-1, 1].forEach(k => { const z = k * span / 2; [[-3, z], [3, z]].forEach(([x]) => lat.push(rodGeo(V(x, 1.1, z), V(x * .35, H, z), .22, 6)));
        for (let y = 2.5; y < H - 1; y += 2.2) { const q = (y - 1.1) / (H - 1.1), w = 3 * (1 - q) + 1.05 * q, w2 = 3 * (1 - (y + 2.2 - 1.1) / (H - 1.1)) + 1.05 * (y + 2.2 - 1.1) / (H - 1.1); lat.push(rodGeo(V(-w, y, z), V(w, y, z), .08, 4), rodGeo(V(-w, y, z), V(w2, y + 2.2, z), .06, 4)); }
        lat.push(at(new THREE.BoxGeometry(8, .8, 1.2), 0, .75, z)); });
      merged(g, lat, P).userData.noclip = 1;
      [-1, 1].forEach(k => [-3.2, -1.2, 1.2, 3.2].forEach(x => add(g, cyl(.42, .25, 'z', 16), dk, x, .42, k * span / 2)));
      // bridge: two box girders + truss
      const br = []; [-1.1, 1.1].forEach(x => { br.push(at(new THREE.BoxGeometry(.6, 1.6, span + 2), x, H + .4, 0)); for (let z = -span / 2; z < span / 2; z += 1.5) br.push(at(new THREE.BoxGeometry(.08, 1.5, .08), x + Math.sign(x) * .32, H + .4, z)); });
      br.push(at(new THREE.BoxGeometry(2.8, .2, span + 2.4), 0, H + 1.3, 0)); merged(g, br, P);
      merged(g, [-1, 1].flatMap(k => [rodGeo(V(-1.4, H + 1.4, k * (span / 2 + 1)), V(-1.4, H + 2.4, k * (span / 2 + 1)), .03, 4)]).concat([...Array(Math.floor(span / 1.2))].map((_, i) => rodGeo(V(-1.4, H + 1.4, -span / 2 + i * 1.2), V(-1.4, H + 2.4, -span / 2 + i * 1.2), .025, 4))).concat([rodGeo(V(-1.4, H + 2.4, -span / 2 - 1), V(-1.4, H + 2.4, span / 2 + 1), .03, 4)]), st).userData.noclip = 1;
      // trolley + hoist + hook block
      const trolley = new THREE.Group(); trolley.position.set(0, H + 1.6, o.trolley ?? 0); g.add(trolley); add(trolley, new THREE.BoxGeometry(2.6, 1.1, 2), dk); add(trolley, cyl(.45, 1.6, 'x', 14), st, 0, .2, 0);
      const drop = o.drop ?? 9; const hook = new THREE.Group(); hook.position.y = -drop; trolley.add(hook); add(hook, new THREE.BoxGeometry(1, .9, .5), std('#c8a02a', .6)); add(hook, new THREE.TorusGeometry(.35, .1, 6, 12, Math.PI * 1.4), dk, 0, -.8, 0).rotation.z = 2.4;
      merged(trolley, [-.35, -.12, .12, .35].map(x => rodGeo(V(x, -.4, 0), V(x * .8, -drop + .4, 0), .03, 4)), cableM).userData.noclip = 1;
      // cab + ladders
      add(g, new THREE.BoxGeometry(2, 2, 2), P, 2.2, H - 1.6, span / 2 - 1.5); merged(g, [-.5, .2].map(z => at(new THREE.BoxGeometry(.05, .8, .6), 3.22, H - 1.4, span / 2 - 1.5 + z)), glass, false);
      merged(g, [...Array(Math.floor(H / .35))].map((_, i) => at(cyl(.02, .5, 'x', 4), 3.4 - i * .35 / H * 2.2, 1 + i * .35, -span / 2 - .3)), st, false).userData.noclip = 1;
      g.userData = { trolley, hook, H, span }; return g; }
    /* ---------------- generic WWII heavy freight steam loco (2-10-0) + tender; x = forward ---------------- */
    function steamLoco(o = {}) { const g = new THREE.Group(), blk = std('#232425', .55, .25), red = std('#7a2a22', .7), st = std('#5a5a58', .45, .35), brass = std('#a8884a', .4, .45), coal = std('#151515', .95), glassM = glass;
      const bo = new THREE.LatheGeometry([[0, .9], [8.6, .95], [8.6, 0]].map(([x, r]) => new THREE.Vector2(r, x)), 24); bo.rotateZ(-Math.PI / 2); add(g, bo, blk, -2.6, 2.75, 0);
      add(g, cyl(1.02, 1.6, 'x', 24), blk, 6.4, 2.75, 0); add(g, cyl(.75, .1, 'x', 24), st, 7.25, 2.75, 0); merged(g, [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return at(cyl(.05, .06, 'x', 6), 7.3, 2.75 + Math.cos(a) * .6, Math.sin(a) * .6); }), st);
      add(g, cyl(.32, .9, 'y', 14, .28), blk, 6.3, 4.05, 0); add(g, cyl(.36, .12, 'y', 14), blk, 6.3, 4.5, 0); add(g, cyl(.42, .55, 'y', 16), blk, 3.2, 3.85, 0); add(g, new THREE.SphereGeometry(.42, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), blk, 3.2, 4.1, 0);
      add(g, cyl(.35, .45, 'y', 14), blk, .8, 3.8, 0); add(g, cyl(.06, .4, 'y', 8), brass, -1.4, 3.95, 0);
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(2.6, 2.4, .06), blk, 5.8, 3.2, k * 1.25); add(g, new THREE.BoxGeometry(12.5, .08, .6), blk, .8, 1.85, k * 1.3);
        for (let i = 0; i < 5; i++) { const x = -2.2 + i * 1.6; add(g, cyl(.7, .14, 'z', 22), red, x, .7, k * .78); add(g, new THREE.TorusGeometry(.66, .04, 4, 22), blk, x, .7, k * .86); add(g, cyl(.1, .1, 'z', 8), st, x + .25, .9, k * .9); }
        add(g, rodGeo(V(-1.95, .9, k * .95), V(4.4, .9, k * .95), .05, 5), st); add(g, cyl(.38, 1.6, 'x', 14), blk, 5.3, 1.1, k * 1.0); add(g, cyl(.45, .14, 'z', 16), red, 6.3, .45, k * .78);
        add(g, cyl(.22, .3, 'x', 12), st, 8.1, 1.15, k * .9); add(g, cyl(.06, .4, 'x', 6), st, 7.8, 1.15, k * .9); });
      add(g, new THREE.BoxGeometry(.3, .55, 2.8), red, 8, 1.15, 0); add(g, cyl(.16, .12, 'x', 12), std('#ffeeb0', .2, 0, { emissive: '#ffe08a' }), 7.42, 3.75, 0);
      const cab = prof([[0, 0], [0, 2.6], [.4, 3.0], [3.2, 3.0], [3.4, 2.6], [3.4, 0]], 2.9, .06); add(g, cab, blk, -6.4, 1.9, 0); merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.1, .9, .06), -4.6, 3.6, k * 1.46)), glassM, false);
      // tender
      const td = new THREE.Group(); td.position.x = -11.6; g.add(td); add(td, new THREE.BoxGeometry(8, 2.4, 2.9), blk, 0, 2.6, 0); add(td, new THREE.BoxGeometry(5.5, .7, 2.6), coal, 1, 4.1, 0).rotation.x = 0;
      [-1, 1].forEach(k => [-3, -1.8, 1.8, 3].forEach(x => add(td, cyl(.48, .12, 'z', 18), red, x, .5, k * .78))); add(td, new THREE.BoxGeometry(8.2, .4, 2.6), blk, 0, 1.1, 0);
      g.userData = { smokeAt: V(6.3, 4.6, 0) }; return g; }
    /* ---------------- flat wagon with load ('shells' | 'charges' | 'girder'); x = along ---------------- */
    function flatWagon(o = {}) { const g = new THREE.Group(), L = o.len || 12, P = painted('#4a4038'), blk = std('#232425', .6, .2), st = std('#5a5a58', .45, .35), brass = std('#9a7a3a', .45, .45), wood = painted('#6a5034', .85);
      add(g, new THREE.BoxGeometry(L, .22, 2.8), wood, 0, 1.25, 0); add(g, new THREE.BoxGeometry(L, .35, .25), P, 0, 1.0, 1.3); add(g, new THREE.BoxGeometry(L, .35, .25), P, 0, 1.0, -1.3);
      [-L / 2 + 2, L / 2 - 2].forEach(x => { add(g, new THREE.BoxGeometry(2.6, .4, 2.2), blk, x, .75, 0); [-1, 1].forEach(k => [-.7, .7].forEach(d => add(g, cyl(.45, .12, 'z', 16), blk, x + d, .45, k * .72))); });
      [-1, 1].forEach(e => [-.6, .6].forEach(z => { add(g, cyl(.18, .4, 'x', 12), st, e * (L / 2 + .2), 1.0, z); add(g, cyl(.22, .05, 'x', 12), st, e * (L / 2 + .42), 1.0, z); }));
      merged(g, [-1, 1].flatMap(k => [...Array(Math.floor(L / 2.4))].map((_, i) => at(new THREE.BoxGeometry(.1, .9, .1), -L / 2 + 1.2 + i * 2.4, 1.8, k * 1.35))), P);
      const kind = o.load || 'shells';
      if (kind === 'shells') { const sm = std('#6e6447', .5, .25); for (let i = 0; i < (o.n || 3); i++) { const x = -L / 2 + 2 + i * 3.6; add(g, cyl(.4, 2.4, 'x', 20), sm, x, 1.85, 0); add(g, new THREE.ConeGeometry(.4, 1.1, 20).rotateZ(-Math.PI / 2), sm, x + 1.75, 1.85, 0); add(g, cyl(.41, .12, 'x', 20), brass, x - .9, 1.85, 0); add(g, new THREE.BoxGeometry(.3, .3, 1.1), wood, x - .6, 1.45, 0); add(g, new THREE.BoxGeometry(.3, .3, 1.1), wood, x + .8, 1.45, 0); } }
      else if (kind === 'charges') { for (let i = 0; i < 8; i++) add(g, cyl(.45, 1.2, 'y', 16), std('#5a5240', .6, .2), -L / 2 + 1.2 + (i % 4) * 2.6, 1.95, i < 4 ? -.6 : .6); }
      else { add(g, new THREE.BoxGeometry(L * .8, .8, .6), painted('#5f6356'), 0, 1.8, 0); }
      return g; }
    /* ---------------- camouflage net on poles: sagging net with garland strips (alpha texture) ---------------- */
    function camoNet(o = {}) { const g = new THREE.Group(), W = o.w || 30, Lz = o.l || 16, H = o.h || 9, pole = painted('#5a4630');
      const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.clearRect(0, 0, 256, 256); x.strokeStyle = 'rgba(40,40,30,.9)'; x.lineWidth = 2; for (let i = 0; i <= 256; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); }
      const cols = ['#5f6a3c', '#4a5530', '#7a7044', '#3c442a', '#6e6a48']; let sd = 7; const rr = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 520; i++) { x.fillStyle = cols[i % 5]; x.save(); x.translate(rr() * 256, rr() * 256); x.rotate(rr() * 6.28); x.fillRect(-9, -3, 18 + rr() * 10, 6); x.restore(); }
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(W / 6, Lz / 6);
      const ng = new THREE.PlaneGeometry(W, Lz, 30, 16).rotateX(-Math.PI / 2), pp = ng.attributes.position; const poles = o.poles || [[-.45, -.4], [0, -.45], [.45, -.4], [-.45, .4], [0, .45], [.45, .4]];
      for (let i = 0; i < pp.count; i++) { const px = pp.getX(i) / W, pz = pp.getZ(i) / Lz; let h = H - 2.2 * (1 - Math.max(0, 1 - Math.min(...poles.map(([a, b]) => Math.hypot(px - a, pz - b))) * 3.2)) - 1.4 * Math.max(Math.abs(px) * 2, Math.abs(pz) * 2) ** 3; pp.setY(i, Math.max(.4, h)); }
      ng.computeVertexNormals(); const net = add(g, ng, new THREE.MeshStandardMaterial({ map: tx, transparent: true, alphaTest: .35, side: THREE.DoubleSide, roughness: .95 })); net.userData.noclip = 1;
      merged(g, poles.map(([a, b]) => at(cyl(.12, H, 'y', 6, .09), a * W, H / 2, b * Lz)), pole).userData.noclip = 1;
      return g; }
    /* ---------------- Ships 1:1, rebuilt with real proportions (3 Des 2026) ----------------
       kind 'dazzle'    : WWI three-island cargo steamer (~122 m × 16 m, draught 7.5 m): forecastle/bridge/poop, one tall
                          raked funnel, 2 masts with derricks & shrouds, 4 cargo hatches, cowl vents, lifeboats in davits.
       kind 'frigate'   : RN Leander-class frigate (113.4 m × 12.5 m, draught 4.5 m): flared bow, twin 4.5-in turret,
                          bridge, lattice foremast + bedstead radar, funnel with cap, hangar + flight deck.
       kind 'coastguard': Icelandic Ægir-class patrol vessel (70 m × 10 m, draught 4.6 m): light-grey hull with the
                          diagonal stripe, 57 mm Bofors forward, bridge, mast, funnel, helideck, trawl-wire cutter aft.
       x = bow, y = up, waterline y = 0, z = beam. API kept: userData {smokeAt, inner, L, B, draft, turret?, cutterAt?}. */
    function warship(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .25); root.add(g); const kind = o.kind || 'dazzle';
      const C = { dazzle: { L: 122, B: 16, T: 7.5, F: 5.6 }, frigate: { L: 113.4, B: 12.5, T: 4.5, F: 5.2 }, coastguard: { L: 70, B: 10, T: 4.6, F: 4.4 } }[kind], { L, B, T, F } = C;
      const dz = kind === 'dazzle' ? dazzleTex(o.seed ?? 3) : null;
      const hullM = new THREE.MeshStandardMaterial({ map: dz, color: dz ? '#ffffff' : (o.hull || (kind === 'coastguard' ? '#c9cdcb' : '#858c92')), roughness: .68, side: THREE.DoubleSide });
      const supM = new THREE.MeshStandardMaterial({ map: dz, color: dz ? '#ffffff' : (kind === 'coastguard' ? '#f1f0ea' : '#8d949a'), roughness: .7 });
      const deckM = std(kind === 'dazzle' ? '#8a7558' : '#5a5e62', .85), dk = std('#26282c', .65, .1), antif = std('#7a2c26', .8), steel2 = std('#4c5054', .55, .15),
        rail = std(kind === 'coastguard' ? '#e8e8e4' : '#3a3c40', .6), wood = std('#9a7a52', .8), canvas = std('#5d5a48', .9), white = std('#ecebe4', .7), black = std('#161616', .7), brass = std('#a8884a', .4, .4);
      const xs = u => -L / 2 + u * L;
      // ---------- hull form ----------
      const sheer = x => { const u = (x + L / 2) / L; return F + (kind === 'frigate' ? 2.6 * Math.pow(Math.max(0, u - .55) / .45, 1.8) : 1.9 * Math.pow(Math.max(0, u - .6) / .4, 1.6)) + .9 * Math.pow(Math.max(0, .15 - u) / .15, 1.5); };
      const half = (x, y) => { const u = (x + L / 2) / L; let b = B / 2;
        if (u > .62) { const k = (u - .62) / .38; b *= Math.pow(Math.max(0, 1 - Math.pow(k, 1.7)), .62); }
        if (u < .14) { const k = (.14 - u) / .14; b *= kind === 'frigate' || kind === 'coastguard' ? 1 - .25 * k : 1 - .55 * k * k; }
        const flare = kind === 'frigate' && u > .65 ? 1 + .22 * ((u - .65) / .35) * Math.max(0, y) / sheer(x) : 1; const tumble = y < -T * .6 ? .92 + .08 * (y + T) / (T * .4) : 1;
        return Math.max(.04, b * flare * tumble); };
      const keel = x => { const u = (x + L / 2) / L; return u > .9 ? -T * (1 - .85 * Math.pow((u - .9) / .1, 1.4)) : u < .07 ? (kind === 'dazzle' ? -T * (.25 + .75 * u / .07) : -T * (.55 + .45 * u / .07)) : -T; };
      const NS = 34, ys = k => [1, .82, .55, .25, 0, -.2, -.45, -.7, -.88, -1][k];
      const stH = [...Array(NS + 1)].map((_, i) => { const u = i / NS, x = xs(u), sh = sheer(x), kb = keel(x), r = [];
        for (let k = 0; k < 10; k++) { const y = ys(k) >= 0 ? ys(k) * sh : -ys(k) * kb; r.push([y, half(x, y) * (k === 9 ? .25 : k === 8 ? .82 : 1)]); }
        r.push([kb, 0]); const R = r.concat(r.slice(0, -1).reverse().map(([y, z]) => [y, -z])); return { x, r: R }; });
      add(g, hullLoft(stH, false), hullM);
      add(g, hullLoft(stH.map(s => ({ x: s.x, r: [s.r[0], s.r[s.r.length - 1]] })), false), deckM);
      // boot-topping (antifouling) + waterline stripe, transom plate, rubbing strakes, portholes
      add(g, hullLoft(stH.map(s => ({ x: s.x, r: [[.35, s.r[4][1] + .03], [-1.6, half(s.x, -1.6) + .03]] })), false), antif); add(g, hullLoft(stH.map(s => ({ x: s.x, r: [[-1.6, -half(s.x, -1.6) - .03], [.35, -s.r[4][1] - .03]] })), false), antif);
      const strk = []; for (let i = 2; i < NS - 1; i++) { const a = stH[i], b2 = stH[i + 1], x = (a.x + b2.x) / 2, y = sheer(x) - .9, w = half(x, y); [-1, 1].forEach(k => strk.push(at(new THREE.BoxGeometry(b2.x - a.x + .05, .22, .14), x, y, k * (w + .05)))); }
      merged(g, strk, kind === 'dazzle' ? dk : steel2).userData.noclip = 1;
      const anc = []; [-1, 1].forEach(k => { const x = L / 2 - 6.5, y = sheer(x) - 1.8, w = half(x, y); anc.push(at(cyl(.55, .3, 'z', 14), x, y, k * (w + .05))); anc.push(at(new THREE.BoxGeometry(.4, 2.2, .3), x - .1, y - 1.4, k * (w + .1))); anc.push(at(new THREE.BoxGeometry(1.6, .35, .3), x - .1, y - 2.5, k * (w + .1))); });
      merged(g, anc, black);
      // rudder + propeller (below water)
      add(g, new THREE.BoxGeometry(kind === 'dazzle' ? 3.2 : 2.6, T * .75, .35), dk, -L / 2 + (kind === 'dazzle' ? 3.4 : 2), -T * .55, 0);
      { const pg = new THREE.Group(); pg.position.set(-L / 2 + (kind === 'dazzle' ? 6.5 : 6), -T * .6, 0); g.add(pg); add(pg, cyl(.5, .9, 'x', 12), brass); for (let i = 0; i < 4; i++) { const b2 = add(pg, new THREE.BoxGeometry(.25, T * .32, 1.1), brass, 0, 0, 0); b2.rotation.x = i * Math.PI / 2; b2.position.set(0, Math.cos(i * Math.PI / 2) * T * .17, Math.sin(i * Math.PI / 2) * T * .17); b2.rotation.y = .5; } g.userData.prop = pg; }
      const deckY = x => sheer(x);
      // ---------- helpers ----------
      const railsAlong = (x0, x1, yfn, zfn, h = 1.1, step = 2) => { const r = []; for (let x = x0; x <= x1 + 1e-6; x += step) [-1, 1].forEach(k => r.push(rodGeo(V(x, yfn(x), k * zfn(x)), V(x, yfn(x) + h, k * zfn(x)), .045, 4)));
        [-1, 1].forEach(k => [h * .5, h].forEach(hh => { for (let x = x0; x < x1 - 1e-6; x += step) { const x2 = Math.min(x1, x + step); r.push(rodGeo(V(x, yfn(x) + hh, k * zfn(x)), V(x2, yfn(x2) + hh, k * zfn(x2)), .035, 4)); } })); return r; };
      const windows = (x0, x1, y, z, h = .9, w = 1.1, gap = .35) => { const r = []; for (let x = x0; x + w <= x1; x += w + gap) [-1, 1].forEach(k => r.push(at(new THREE.BoxGeometry(w, h, .06), x + w / 2, y, k * z))); return r; };
      const portholes = (x0, x1, y, step = 1.6) => { const r = []; for (let x = x0; x <= x1; x += step) { const w = half(x, y); [-1, 1].forEach(k => r.push(at(cyl(.22, .08, 'z', 10), x, y, k * (w + .02)))); } return r; };
      const vent = (x, y, z, h = 2.2, r = .38, face = 0) => { const v = new THREE.Group(); v.position.set(x, y, z); v.rotation.y = face; g.add(v); add(v, cyl(r, h, 'y', 12), white, 0, h / 2, 0); const tb = new THREE.TorusGeometry(r * 1.05, r, 8, 14, Math.PI / 2); tb.rotateZ(Math.PI / 2); add(v, tb, white, r * 1.05, h, 0); add(v, cyl(r * 1.45, .7, 'x', 14, r * 1.05), white, r * 1.05 + .3, h + r * 1.05, 0); add(v, cyl(r * 1.3, .05, 'x', 14), black, r * 1.05 + .66, h + r * 1.05, 0); };
      const boat = (x, y, z, l = 7.5) => { const bt = new THREE.Group(); bt.position.set(x, y, z); g.add(bt); const bl = hullLoft([[-l / 2, .1], [-l / 2 + .6, .85], [0, 1.05], [l / 2 - 1, .8], [l / 2, .05]].map(([xx, w]) => ({ x: xx, r: [[.5, -w], [-.2, -w * .9], [-.5, 0], [-.2, w * .9], [.5, w]] })), false); add(bt, bl, white); add(bt, new THREE.BoxGeometry(l - .8, .08, 1.8), canvas, 0, .52, 0);
        [-l / 2 + .8, l / 2 - .8].forEach(xx => { add(g, rodGeo(V(x + xx, y - 2.2, z + Math.sign(z) * -.6), V(x + xx, y + 1.4, z + Math.sign(z) * -.6), .1, 6), dk); add(g, rodGeo(V(x + xx, y + 1.4, z + Math.sign(z) * -.6), V(x + xx, y + 1.4, z), .08, 6), dk); }); };
      const mast = (x, h, top = .25) => { const y0 = deckY(x), parts = [at(cyl(.42, h, 'y', 10, top), x, y0 + h / 2, 0), at(cyl(.2, 3.2, 'y', 8, .1), x, y0 + h + 1.4, 0), at(new THREE.BoxGeometry(.25, .25, 4.6), x, y0 + h * .78, 0), at(new THREE.BoxGeometry(1.1, .6, 1.1), x, y0 + h * .78 - .5, 0)];
        const sh = []; [-1, 1].forEach(k => { for (let j = -1; j <= 1; j++) sh.push(rodGeo(V(x + j * 1.6, y0 + .5, k * (half(x, y0) - .3)), V(x, y0 + h * .78, k * .1), .035, 3)); });
        merged(g, parts, dk); merged(g, sh, dk, false).userData.noclip = 1; return y0; };
      const smoke = V(0, 0, 0);
      // ================= kinds =================
      if (kind === 'dazzle') {
        // three islands: forecastle, bridge deck, poop (raised 2.6 m, bulwarks)
        const isl = [[L / 2 - 15, L / 2 - .5], [-12, 12], [-L / 2 + .5, -L / 2 + 11]];
        isl.forEach(([x0, x1]) => { const st2 = []; for (let x = x0; x <= x1 + 1e-6; x += (x1 - x0) / 8) { const y = deckY(x), w = half(x, y) - .02; st2.push({ x, r: [[y + 2.6, -w], [y - .05, -w], [y - .05, w], [y + 2.6, w]] }); }
          add(g, hullLoft(st2, false), hullM); add(g, hullLoft(st2.map(s2 => ({ x: s2.x, r: [s2.r[0], s2.r[3]] })), false), deckM); });
        merged(g, portholes(-11, 11, deckY(0) + 1.3, 1.5).concat(portholes(L / 2 - 14, L / 2 - 4, deckY(L / 2 - 9) + 1.2, 1.7)), black, false);
        // cargo hatches with tarpaulins + battens
        const hz = [[L / 2 - 24, 8], [L / 2 - 38, 9], [-22, 9], [-36, 8]], hp = [], bt = [];
        hz.forEach(([x, l]) => { const y = deckY(x); hp.push(at(new THREE.BoxGeometry(l, .9, 7.5), x, y + .45, 0)); bt.push(at(new THREE.BoxGeometry(l + .1, .12, 7.7), x, y + .95, 0)); for (let j = 1; j < 4; j++) bt.push(at(new THREE.BoxGeometry(.12, .14, 7.8), x - l / 2 + j * l / 4, y + 1, 0)); });
        merged(g, hp, dk); merged(g, bt, canvas);
        // midship houses: shelter, boat deck, wheelhouse with bridge wings
        const Y = deckY(0) + 2.6; add(g, new THREE.BoxGeometry(18, 2.5, 10.5), supM, 0, Y + 1.25, 0); add(g, new THREE.BoxGeometry(12, 2.4, 8), supM, 2.5, Y + 3.7, 0);
        add(g, new THREE.BoxGeometry(5, 2.6, 7.5), supM, 6, Y + 6.2, 0); add(g, new THREE.BoxGeometry(3, .25, 15.6), supM, 7, Y + 4.95, 0); add(g, new THREE.BoxGeometry(5.6, .35, 8.3), dk, 6, Y + 7.65, 0);
        merged(g, windows(-8.5, 8.5, Y + 1.4, 5.28, .8, .9, .7).concat(windows(-3, 8, Y + 3.8, 4.03, .7, .8, .6)).concat([...Array(6)].map((_, j) => at(new THREE.BoxGeometry(.06, 1.1, .9), 8.53, Y + 6.5, -3 + j * 1.2))), glass, false);
        merged(g, railsAlong(5.6, 8.4, () => Y + 5.07, () => 7.7, 1, .7).concat(railsAlong(-8.8, 8.8, () => Y + 2.5, () => 5.1, 1, 1.4)), rail, false).userData.noclip = 1;
        // tall raked funnel (elliptic) + black top + whistle + steam pipe
        const fu = new THREE.Group(); fu.position.set(-4, Y + 2.5, 0); fu.rotation.z = .08; g.add(fu); const fg = cyl(1.0, 13, 'y', 20); fg.scale(1.7, 1, 1.15); add(fu, fg, supM, 0, 6.5, 0); const fb = cyl(1.03, 2, 'y', 20); fb.scale(1.7, 1, 1.15); add(fu, fb, black, 0, 12.1, 0);
        add(fu, cyl(.12, 13.5, 'y', 6), dk, 1.9, 6.8, 0); add(fu, cyl(.18, .9, 'y', 8), brass, 1.9, 13.6, 0); merged(fu, [0, 1, 2].map(j => at(new THREE.TorusGeometry(1.03, .05, 4, 20).rotateX(Math.PI / 2).scale(1.7, 1.15, 1), 0, 3 + j * 3.5, 0)), dk);
        smoke.set(-4 - 13 * Math.sin(.08), Y + 2.5 + 13.6, 0);
        // lifeboats in davits
        [-1, 1].forEach(k => [-1.5, 6.5].forEach(x => boat(x - 3, Y + 5.6, k * 4.9, 7)));
        // masts with derricks + kingposts + winches
        [[L / 2 - 31, 25], [-29, 23]].forEach(([x, h]) => { const y0 = mast(x, h); merged(g, [-1, 1].map(k => rodGeo(V(x + (x > 0 ? .8 : -.8), y0 + 1.2, k * .6), V(x + (x > 0 ? 10 : -10), y0 + 7.5, k * 2.3), .16, 6)), dk);
          merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(1.6, 1.1, 1.2), x + (x > 0 ? -2.2 : 2.2), y0 + .55, k * 1.8)), steel2); });
        // cowl ventilators
        [[10.5, 4.2], [10.5, -4.2], [-10.5, 4], [-10.5, -4], [L / 2 - 17, 2.5], [-L / 2 + 13, 2.2]].forEach(([x, z]) => vent(x, deckY(x) + (Math.abs(x) < 12 ? 2.6 : 0), z, 2.4, .42, x > 0 ? 0 : Math.PI));
        // windlass + bitts on forecastle, poop rails
        add(g, new THREE.BoxGeometry(2.5, 1.1, 3.6), steel2, L / 2 - 8, deckY(L / 2 - 8) + 3.15, 0); merged(g, [-1, 1].map(k => at(cyl(.32, 1, 'y', 10), L / 2 - 3.5, deckY(L / 2 - 3.5) + 3.1, k * 1.2)), dk);
        merged(g, railsAlong(L / 2 - 15, L / 2 - 2, x => deckY(x) + 2.6, x => half(x, deckY(x)) - .15, 1, 1.6).concat(railsAlong(-L / 2 + 1.5, -L / 2 + 11, x => deckY(x) + 2.6, x => half(x, deckY(x)) - .15, 1, 1.6)), rail, false).userData.noclip = 1;
        add(g, new THREE.BoxGeometry(3, 2, 4), supM, -L / 2 + 7, deckY(-L / 2 + 7) + 3.6, 0);
      } else {
        const fr = kind === 'frigate', s = fr ? 1 : .62, Y0 = deckY(0);
        // continuous superstructure block with stepped levels
        const hx0 = fr ? 30 : 14, hx1 = fr ? -26 : -12;
        add(g, new THREE.BoxGeometry(hx0 - hx1, 2.6, B * .78), supM, (hx0 + hx1) / 2, Y0 + 1.3, 0);
        add(g, new THREE.BoxGeometry(fr ? 16 : 9, 2.5, B * .7), supM, hx0 - (fr ? 8 : 4.5), Y0 + 3.85, 0);
        // bridge: raked front windows
        const bx = hx0 - (fr ? 3 : 2); add(g, prof([[0, 0], [0, 2.4], [-.8, 2.6], [-6, 2.6], [-6, 0]], B * .62, .1), supM, bx + .5, Y0 + 5.1, 0);
        merged(g, [...Array(fr ? 8 : 6)].map((_, j) => { const b2 = new THREE.BoxGeometry(.06, 1, .8); b2.rotateZ(.35); return at(b2, bx + .25, Y0 + 6.85, -B * .28 + j * (B * .56 / ((fr ? 8 : 6) - 1))); }).concat(windows(bx - 5.5, bx - .5, Y0 + 6.7, B * .31 + .01, .9, 1, .4)), glass, false);
        add(g, new THREE.BoxGeometry(2.2, .2, B * 1.02), supM, bx - 2.5, Y0 + 5.25, 0);
        merged(g, windows(hx1 + 2, hx0 - 2, Y0 + 1.5, B * .39 + .01, .55, .6, 1.9), black, false);
        merged(g, railsAlong(hx1, hx0, () => Y0 + 2.6, () => B * .39 - .1, 1, 2).concat(railsAlong(-L / 2 + 1, hx1 - 1, x => deckY(x), x => half(x, deckY(x)) - .2, 1, 2)).concat(railsAlong(hx0 + 1, L / 2 - 4, x => deckY(x), x => half(x, deckY(x)) - .2, 1, 2.4)), rail, false).userData.noclip = 1;
        // foremast: lattice tower + radar
        const mx = hx0 - (fr ? 13 : 7), mh = fr ? 15 : 9, my = Y0 + 2.6 + (fr ? 2.5 : 0);
        merged(g, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b2]) => rodGeo(V(mx + a * 1.5 * s, my, b2 * 1.5 * s), V(mx + a * .35, my + mh, b2 * .35), .12, 5)).concat([...Array(7)].flatMap((_, j) => { const q = j / 7, w = 1.5 * s * (1 - q) + .35 * q, yy = my + q * mh; return [rodGeo(V(mx - w, yy, -w), V(mx + w, yy + mh / 7, w), .06, 3), rodGeo(V(mx + w, yy, -w), V(mx - w, yy + mh / 7, w), .06, 3), at(new THREE.BoxGeometry(w * 2, .1, w * 2), mx, yy, 0)]; })), dk).userData.noclip = 1;
        const rad = new THREE.Group(); rad.position.set(mx, my + mh + .6, 0); g.add(rad); g.userData.radar = rad;
        if (fr) { add(rad, new THREE.BoxGeometry(.5, 3.2, 9), dk); merged(rad, [...Array(8)].map((_, j) => at(new THREE.BoxGeometry(.6, .08, 9), 0, -1.4 + j * .4, 0)), steel2); }
        else { add(rad, new THREE.BoxGeometry(.4, .4, 4.2), dk); add(rad, cyl(.5, .6, 'y', 10), white, 0, 1.2, 0); }
        // funnel
        const fx = fr ? 0 : -2; const fu = new THREE.Group(); fu.position.set(fx, Y0 + 2.6, 0); g.add(fu); const fg = prof([[2.4 * s, 0], [2 * s, 6 * s], [-2.4 * s, 6.4 * s], [-3 * s, 0]], 3.6 * s, .25); add(fu, fg, supM); add(fu, new THREE.BoxGeometry(4.4 * s, .5, 3.2 * s), black, -.5, 6.4 * s, 0);
        smoke.set(fx - .5, Y0 + 2.6 + 6.6 * s, 0);
        // main gun
        if (fr) { const tu = new THREE.Group(); tu.position.set(37, deckY(37), 0); g.add(tu); add(tu, cyl(2.4, .8, 'y', 18), steel2, 0, .4, 0); add(tu, prof([[3.2, 0], [2.4, 2.6], [-2.6, 2.6], [-3, 0]], 4.6, .2), supM, 0, .8, 0);
          [-1, 1].forEach(k => { add(tu, cyl(.18, 6, 'x', 10), dk, 5.6, 2, k * .75); add(tu, cyl(.32, .8, 'x', 10), dk, 3.2, 2, k * .75); }); g.userData.turret = tu;
          // hangar + flight deck + Seacat launcher + Limbo well
          add(g, new THREE.BoxGeometry(12, 4.6, B * .66), supM, -32, deckY(-32) + 2.3, 0); add(g, new THREE.BoxGeometry(.1, 3.8, B * .5), dk, -38.05, deckY(-32) + 1.9, 0);
          add(g, new THREE.BoxGeometry(1.6, 1.2, 1.6), steel2, -30, deckY(-32) + 5.2, 0); merged(g, [-1, 1].flatMap(k => [-1, 1].map(j => at(cyl(.12, 1.6, 'x', 8), -29.6, deckY(-32) + 5.9 + j * .3, k * .5))), white);
          add(g, new THREE.BoxGeometry(17, .15, B * .9), std('#4a4e52', .85), -47, deckY(-47) + .08, 0); merged(g, [at(new THREE.TorusGeometry(2.2, .08, 4, 24).rotateX(Math.PI / 2), -47, deckY(-47) + .17, 0), at(new THREE.BoxGeometry(14, .02, .15), -47, deckY(-47) + .17, 0)], white);
          [-1, 1].forEach(k => boat(-6, Y0 + 3.4, k * 5.5, 6.5));
        } else { const gp = new THREE.Group(); gp.position.set(24, deckY(24), 0); g.add(gp); add(gp, cyl(1.5, 1, 'y', 14), supM, 0, .5, 0); add(gp, prof([[1.4, 0], [.9, 1.3], [-1.2, 1.3], [-1.4, 0]], 1.8, .1), supM, 0, 1, 0); add(gp, cyl(.09, 4, 'x', 8), dk, 2.4, 1.7, 0); add(gp, cyl(.2, .6, 'x', 8), dk, 1, 1.7, 0); g.userData.turret = gp;
          add(g, new THREE.BoxGeometry(16, .15, B * .9), std('#5a5e62', .85), -26, deckY(-26) + .08, 0); merged(g, [at(new THREE.TorusGeometry(2, .08, 4, 24).rotateX(Math.PI / 2), -26, deckY(-26) + .17, 0)], white);
          // diagonal stripe (red / white / blue) near the bow
          [[0, '#c62a2a'], [1.6, '#f4f2ec'], [2.4, '#2a4f9a']].forEach(([dx, c]) => { const sm2 = std(c, .7); [-1, 1].forEach(k => { const x = 17 + dx, w = half(x, 1.5) + .06; const pl = add(g, new THREE.PlaneGeometry(dx === 1.6 ? .7 : 1.5, F + T * .2), sm2, x, F / 2 - .3, k * w); pl.rotation.set(0, k > 0 ? 0 : Math.PI, -.45 * k * (k > 0 ? 1 : -1)); }); });
          // trawl-wire cutter on a stern gallows
          const cx = -L / 2 + 3; merged(g, [rodGeo(V(cx, deckY(cx), -2.5), V(cx - .5, deckY(cx) + 4, -2.5), .15, 6), rodGeo(V(cx, deckY(cx), 2.5), V(cx - .5, deckY(cx) + 4, 2.5), .15, 6), rodGeo(V(cx - .5, deckY(cx) + 4, -2.5), V(cx - .5, deckY(cx) + 4, 2.5), .15, 6)], dk);
          add(g, cyl(.9, 2.4, 'z', 14), steel2, cx + 3, deckY(cx) + 1, 0); const hook = add(g, new THREE.TorusGeometry(.7, .15, 6, 12, Math.PI * 1.3), dk, cx - .7, deckY(cx) + 2.2, 0); hook.rotation.y = Math.PI / 2;
          g.userData.cutterAt = V(cx - .7, deckY(cx) + 1.6, 0);
          [-1, 1].forEach(k => boat(2, Y0 + 3, k * 4.3, 5));
        }
      }
      g.userData.smokeAt = smoke;
      root.userData = { ...g.userData, L: L * g.scale.x, B: B * g.scale.x, draft: T * g.scale.x, inner: g }; return root;
    }
    function warshipV1(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .25); root.add(g); const kind = o.kind || 'dazzle';
      const L = kind === 'dazzle' ? 120 : kind === 'frigate' ? 113 : 70, B = kind === 'dazzle' ? 16 : kind === 'frigate' ? 12.5 : 10, D = kind === 'dazzle' ? 10 : 8;
      const hullMap = kind === 'dazzle' ? dazzleTex(o.seed ?? 3) : null;
      const hullM = new THREE.MeshStandardMaterial({ map: hullMap || null, color: hullMap ? '#ffffff' : (o.hull || (kind === 'coastguard' ? '#e8e6e0' : '#7d848b')), roughness: .7, side: THREE.DoubleSide });
      const deckM = std(kind === 'dazzle' ? '#8a7a62' : '#5c6064', .8), sup = new THREE.MeshStandardMaterial({ map: hullMap || null, color: hullMap ? '#ffffff' : (kind === 'coastguard' ? '#f2f0ea' : '#8c939a'), roughness: .7 }), dk = std('#2a2c30', .7), red = std('#7a2a24', .8);
      // hull stations: half-breadth profile along x, sheer rising to bow, fine entry, cruiser/transom stern
      const N = 14, st = []; for (let i = 0; i <= N; i++) { const u = i / N, x = -L / 2 + u * L; const bw = B / 2 * (u > .7 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - .7) / .3, 2))) * .98 + .02 : u < .1 ? .55 + .45 * Math.sqrt(u / .1) : 1);
        const top = D * .5 + (u > .75 ? (u - .75) * D * .9 : 0) + (u < .08 ? (.08 - u) * D * .6 : 0); const bot = -D * .5 + (u > .9 ? (u - .9) * D * 2.6 : 0);
        st.push({ x, r: [[top, -bw], [bot * .2 + top * .0, -bw * .98], [bot, -bw * .55], [bot - .3, 0], [bot, bw * .55], [bot * .2, bw * .98], [top, bw]] }); }
      add(g, hullLoft(st, false), hullM); add(g, hullLoft(st.map(s => ({ x: s.x, r: [s.r[0], s.r[6]] })), false), deckM);
      // boot-topping band at the waterline
      add(g, new THREE.BoxGeometry(L * .98, .6, B * 1.01), red, -L * .01, -D * .5 + .9, 0).scale.set(1, 1, .98);
      if (kind === 'dazzle') { // tramp steamer: fwd well deck, central castle, one tall funnel, two masts with derricks
        add(g, new THREE.BoxGeometry(26, 6, B * .9), sup, -4, D * .5 + 3, 0); add(g, new THREE.BoxGeometry(14, 3.4, B * .7), sup, -2, D * .5 + 7.7, 0); add(g, new THREE.BoxGeometry(6, 2.4, B * .55), sup, 0, D * .5 + 10.6, 0);
        merged(g, [-1, 1].flatMap(k => [...Array(7)].map((_, i) => at(new THREE.BoxGeometry(1.2, .9, .1), -14 + i * 3.3, D * .5 + 4, k * B * .45))), glass, false);
        const fu = add(g, cyl(2.2, 14, 'y', 16), sup, -8, D * .5 + 13, 0); add(g, cyl(2.3, 1.4, 'y', 16), dk, -8, D * .5 + 20.3, 0);
        [[30, 26], [-36, 22]].forEach(([x, h]) => { add(g, cyl(.45, h, 'y', 8, .3), dk, x, D * .5 + h / 2, 0); add(g, cyl(.25, 14, 'z', 6), dk, x, D * .5 + h * .7, 0); [-1, 1].forEach(k => g.add(mesh(rodGeo(V(x, D * .5 + 1, 0), V(x + (x > 0 ? 9 : -9), D * .5 + h * .55, k * 3), .18), dk))); });
        merged(g, [-1, 1].flatMap(k => [-14, -8, 2].map(x => at(new THREE.CapsuleGeometry(.9, 5, 4, 8).rotateZ(Math.PI / 2), x, D * .5 + 6.6, k * B * .42))), std('#e8e2d2', .7));
        [18, 40, -26, -46].forEach(x => add(g, new THREE.BoxGeometry(7, 1.2, 6), dk, x, D * .5 + .6, 0));
        g.userData.smokeAt = V(-8, D * .5 + 21.2, 0);
      } else { // frigate / coastguard: forward gun, bridge block, lattice mast, funnel, hangar + flight deck aft
        const s = kind === 'frigate' ? 1 : .7;
        add(g, new THREE.BoxGeometry(18 * s, 5, B * .8), sup, 14 * s, D * .5 + 2.5, 0); add(g, new THREE.BoxGeometry(10 * s, 3, B * .7), sup, 16 * s, D * .5 + 6.3, 0);
        merged(g, [...Array(6)].map((_, i) => at(new THREE.BoxGeometry(.1, 1, 1.2), 21.2 * s, D * .5 + 6.6, -3.5 + i * 1.4)), glass, false);
        if (kind === 'frigate') { const tu = new THREE.Group(); tu.position.set(36, D * .5 + 1.6, 0); g.add(tu); add(tu, cyl(2.6, 2.4, 'y', 14, 3), sup); [-1, 1].forEach(k => add(tu, cyl(.22, 7, 'x', 8), dk, 4, .3, k * .7)); g.userData.turret = tu; }
        else { add(g, cyl(.15, 2.2, 'x', 6), dk, 24, D * .5 + 1.6, 0); add(g, cyl(.6, 1.2, 'y', 8), sup, 22.6, D * .5 + 1.1, 0); }
        const mx = 10 * s, mh = 20 * s; merged(g, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => rodGeo(V(mx + a * 1.6, D * .5 + 7.8, b * 1.6), V(mx + a * .3, D * .5 + 7.8 + mh, b * .3), .14)).concat([...Array(6)].map((_, i) => at(new THREE.BoxGeometry(3.2 - i * .45, .12, 3.2 - i * .45), mx, D * .5 + 9 + i * mh / 6.5, 0))), dk);
        add(g, new THREE.BoxGeometry(4, .6, 1), dk, mx, D * .5 + 8 + mh, 0); add(g, new THREE.BoxGeometry(7 * s, 6 * s, 5 * s), sup, -2 * s, D * .5 + 3 * s + 2, 0).rotation.z = .08;
        add(g, new THREE.BoxGeometry(14 * s, 5 * s, B * .7), sup, -16 * s, D * .5 + 2.5 * s, 0); add(g, new THREE.BoxGeometry(22 * s, .2, B * .95), painted('#4c5054'), -36 * s, D * .5 + .3, 0);
        if (kind === 'coastguard') { const band = std('#c0302f', .7); add(g, new THREE.BoxGeometry(5, D * .8, B * 1.02), band, L * .22, 0, 0).rotation.z = .5; add(g, new THREE.BoxGeometry(2.4, D * .8, B * 1.02), std('#2c5aa0', .7), L * .22 + 4.2, 0, 0).rotation.z = .5;
          // net-cutter winch on the stern
          const nc = add(g, cyl(1.2, 3.5, 'z', 12), dk, -L / 2 + 4, D * .5 + 1.4, 0); g.userData.cutterAt = V(-L / 2 + 1, D * .5 + 1, 0); }
        g.userData.smokeAt = V(-2 * s, D * .5 + 9 * s, 0);
      }
      merged(g, [-1, 1].flatMap(k => { const r = []; for (let x = -L / 2 + 2; x < L / 2 - 6; x += 2.4) r.push(rodGeo(V(x, D * .5 + .1, k * B * .47), V(x, D * .5 + 1.2, k * B * .47), .05)); r.push(rodGeo(V(-L / 2 + 2, D * .5 + 1.2, k * B * .47), V(L / 2 - 6, D * .5 + 1.2, k * B * .47), .06)); return r; }), dk, false);
      root.userData = { ...g.userData, L: L * g.scale.x, B: B * g.scale.x, draft: D * .5 * g.scale.x, inner: g }; return root;
    }
    /* ---------------- Great Seal carving (1945 gift): wooden disc ~0.6 m, eagle with shield; userData.bug (hidden cavity bug) & .cut (cutaway) ---------------- */
    /* ---------------- "The Thing" Great Seal carving (1945), rebuilt 1:1 ----------------
       data: hand-carved wooden plaque ≈ 0.6 m across (IEEE AESS history column), eagle in high relief after the Great Seal:
       wings displayed upward, 13-stripe shield on the breast, olive branch (13 leaves) and 13 arrows in the talons,
       scroll "E PLURIBUS UNUM" in the beak, glory of clouds/rays with 13 stars above the head; moulded rim.
       The bug (resonant cavity + antenna stub) sits in a cavity behind the eagle's beak. Faces +z. API: userData {bug}. */
    function greatSeal(o = {}) {
      const g = new THREE.Group(), wood = std('#6a4024', .55), woodD = std('#432814', .62), woodL = std('#8a5a32', .5), woodLL = std('#a06e3c', .48), gilt = std('#c8a04a', .35, .45);
      // plaque: back disc, recessed field, two-step moulded rim with bead ring
      add(g, cyl(.3, .035, 'z', 64), woodD, 0, 0, -.006); add(g, cyl(.268, .03, 'z', 64), wood, 0, 0, .0);
      add(g, new THREE.TorusGeometry(.284, .02, 10, 72), wood, 0, 0, .016); add(g, new THREE.TorusGeometry(.262, .007, 6, 72), woodL, 0, 0, .02);
      merged(g, [...Array(72)].map((_, i) => { const a = i / 72 * Math.PI * 2; return at(new THREE.SphereGeometry(.0055, 6, 4), Math.cos(a) * .3, Math.sin(a) * .3, .018); }), woodL, false);
      // glory: cloud ring, rays and 13 five-point stars above the head
      const GY = .155; merged(g, [...Array(15)].map((_, i) => { const a = Math.PI * (i / 14); const c = new THREE.SphereGeometry(.017, 8, 6); c.scale(1.2, 1, .5); return at(c, Math.cos(a) * .085, GY + Math.sin(a) * .06 - .02, .03); }), woodLL, false);
      merged(g, [...Array(17)].map((_, i) => { const a = Math.PI * (.08 + .84 * i / 16), b2 = new THREE.BoxGeometry(.004, .06, .004); b2.translate(0, .1, 0); b2.rotateZ(a - Math.PI / 2); return at(b2, 0, GY - .02, .026); }), gilt, false);
      const star = (r1, r2) => { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(sh, { depth: .004, bevelEnabled: false }); };
      const SP = [[0, .04], [-.022, .02], [.022, .02], [-.044, 0], [0, 0], [.044, 0], [-.066, -.02], [-.022, -.02], [.022, -.02], [.066, -.02], [-.033, .06], [.033, .06], [0, .08]];
      merged(g, SP.map(([x, y]) => at(star(.009, .0038), x, GY + y - .02, .034)), gilt, false);
      // eagle: body, neck, head with hooked beak and eye
      const body = add(g, new THREE.SphereGeometry(.085, 20, 14), woodL, 0, -.03, .035); body.scale.set(.82, 1.25, .5);
      add(g, cyl(.034, .06, 'y', 12, .042), woodL, .006, .07, .048); const hd = add(g, new THREE.SphereGeometry(.038, 16, 12), woodLL, .016, .1, .056); hd.scale.set(1.15, .95, .85);
      const bk = new THREE.Shape(); bk.moveTo(0, .012); bk.quadraticCurveTo(.04, .016, .05, -.008); bk.quadraticCurveTo(.034, 0, 0, -.01); bk.closePath(); add(g, new THREE.ExtrudeGeometry(bk, { depth: .016, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, bevelSegments: 2 }), gilt, .045, .096, .048);
      add(g, new THREE.SphereGeometry(.006, 8, 6), std('#1a120c', .3), .036, .108, .086); add(g, new THREE.TorusGeometry(.009, .0015, 4, 12), woodD, .036, .108, .084);
      // wings displayed: three feather tiers (coverts, secondaries, primaries) fanned up-and-out
      const fth = (len, w) => { const sh = new THREE.Shape(); sh.moveTo(-w * .5, 0); sh.lineTo(-w * .55, len * .75); sh.quadraticCurveTo(-w * .4, len, 0, len); sh.quadraticCurveTo(w * .4, len, w * .55, len * .75); sh.lineTo(w * .5, 0); sh.closePath();
        const gg = new THREE.ExtrudeGeometry(sh, { depth: .006, bevelEnabled: true, bevelSize: .002, bevelThickness: .003, bevelSegments: 1 }); return gg; };
      [-1, 1].forEach(k => { const tiers = [[9, .06, .02, .1, woodL, .028, .3, 1.3], [11, .105, .022, .07, wood, .022, .25, 1.5], [9, .15, .024, .1, woodL, .016, .2, 1.45]];
        tiers.forEach(([n, len, w, off, m, z, a0, a1], ti) => { const parts = []; for (let i = 0; i < n; i++) { const q = i / (n - 1), a = a0 + (a1 - a0) * q, l = len * (.72 + .28 * Math.sin(q * Math.PI * .9 + .2)) + (ti === 2 && q > .5 ? .02 : 0);
            const f = fth(l, w); f.translate(0, off * .4, 0); f.rotateZ(-k * (Math.PI / 2 - a)); parts.push(at(f, k * (.05 + q * .02 * ti), .04 - q * .01, z + (n - i) * .0005)); }
          merged(g, parts, m); });
        // feather shafts (carved grooves) on the primaries
        merged(g, [...Array(9)].map((_, i) => { const q = i / 8, a = .2 + 1.25 * q, b2 = new THREE.BoxGeometry(.0025, .12, .002); b2.translate(0, .08, 0); b2.rotateZ(-k * (Math.PI / 2 - a)); return at(b2, k * (.05 + q * .04), .04 - q * .01, .03); }), woodD, false); });
      // tail fan
      merged(g, [...Array(7)].map((_, i) => { const f = fth(.08, .02); f.rotateZ(Math.PI + (i - 3) * .14); return at(f, (i - 3) * .006, -.1, .03); }), wood);
      // shield on the breast: 13 stripes + chief (canvas), bevelled border
      const ss = new THREE.Shape(); ss.moveTo(-.058, .062); ss.lineTo(.058, .062); ss.lineTo(.058, -.01); ss.quadraticCurveTo(.054, -.072, 0, -.096); ss.quadraticCurveTo(-.054, -.072, -.058, -.01); ss.closePath();
      const sc = document.createElement('canvas'); sc.width = 64; sc.height = 96; const x = sc.getContext('2d'); x.fillStyle = '#e9dcc2'; x.fillRect(0, 0, 64, 96); x.fillStyle = '#9a3a2a'; for (let i = 0; i < 7; i++) x.fillRect(2 + i * 9.4, 24, 4.6, 72); x.fillStyle = '#2c3e6a'; x.fillRect(0, 0, 64, 24);
      const stx = new THREE.CanvasTexture(sc); stx.colorSpace = THREE.SRGBColorSpace; const sg = new THREE.ExtrudeGeometry(ss, { depth: .012, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, bevelSegments: 2 }); const pp = sg.attributes.position, uv = sg.attributes.uv;
      for (let i = 0; i < pp.count; i++) uv.setXY(i, (pp.getX(i) + .058) / .116, (pp.getY(i) + .096) / .158); add(g, sg, std('#ffffff', .55, 0, { map: stx }), 0, -.035, .072);
      add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ss.getPoints(30).map(p => V(p.x, p.y - .035, .088)), true), 60, .0035, 4, true), gilt);
      // legs + talons, olive branch (13 leaves + olives) and 13 arrows
      [-1, 1].forEach(k => { merged(g, [rodGeo(V(k * .03, -.1, .045), V(k * .07, -.15, .05), .01, 6)].concat([0, 1, 2, 3].map(j => rodGeo(V(k * .07, -.15, .05), V(k * (.07 + (j - 1.5) * .012), -.168, .056), .0045, 5))), woodLL); });
      { const stem = new THREE.CatmullRomCurve3([V(-.07, -.155, .055), V(-.12, -.15, .052), V(-.17, -.12, .048), V(-.2, -.08, .045)]); add(g, new THREE.TubeGeometry(stem, 20, .004, 5), woodD);
        merged(g, [...Array(13)].map((_, i) => { const q = .08 + .9 * i / 12, p = stem.getPoint(q), l = new THREE.SphereGeometry(.013, 8, 6); l.scale(1, .38, .3); l.rotateZ((i % 2 ? .9 : -.6) + q); return at(l, p.x + (i % 2 ? .008 : -.008), p.y + (i % 2 ? .008 : -.006), p.z + .004); }), woodLL);
        merged(g, [.3, .55, .8].map(q => { const p = stem.getPoint(q); return at(new THREE.SphereGeometry(.006, 8, 6), p.x, p.y - .01, p.z + .006); }), woodL); }
      merged(g, [...Array(13)].flatMap((_, i) => { const a = -.2 + i * .045, d = V(Math.cos(a), Math.sin(a), 0), p0 = V(.03, -.18, .055).add(d.clone().multiplyScalar(-.03)), p1 = V(.06, -.16, .055).add(d.clone().multiplyScalar(.085));
        const head = new THREE.ConeGeometry(.005, .016, 4); head.rotateZ(-Math.PI / 2 + a); return [rodGeo(p0, p1, .0022, 4), at(head, p1.x, p1.y, p1.z)]; }), woodLL);
      // scroll in the beak: ribbon both sides with the motto
      const rc = document.createElement('canvas'); rc.width = 512; rc.height = 48; const rx = rc.getContext('2d'); rx.fillStyle = '#d9b47a'; rx.fillRect(0, 0, 512, 48); rx.fillStyle = '#3a2412'; rx.font = 'bold 30px Georgia'; rx.textAlign = 'center'; rx.fillText('E PLURIBUS UNUM', 256, 34);
      const rt = new THREE.CanvasTexture(rc); rt.colorSpace = THREE.SRGBColorSpace; const rib = new THREE.PlaneGeometry(.36, .024, 40, 1), rp = rib.attributes.position;
      for (let i = 0; i < rp.count; i++) { const xx = rp.getX(i); rp.setY(i, rp.getY(i) + Math.sin(xx * 22) * .012 + Math.abs(xx) * .1); rp.setZ(i, Math.cos(xx * 22) * .008); } rib.computeVertexNormals();
      add(g, rib, new THREE.MeshStandardMaterial({ map: rt, roughness: .6, side: THREE.DoubleSide }), .02, .095, .095);
      // the bug: resonant cavity cup + membrane + antenna stub, in a cavity behind the beak
      const bug = new THREE.Group(); bug.position.set(.01, .085, .0); g.add(bug); add(bug, cyl(.0095, .02, 'z', 16), chrome); add(bug, cyl(.0012, .09, 'y', 6), chrome, 0, -.045, 0); add(bug, new THREE.CircleGeometry(.009, 14), std('#d9c27a', .3, .5), 0, 0, .0101);
      add(bug, cyl(.016, .022, 'z', 18), std('#1c140e', .9), 0, 0, -.004);
      g.userData.bug = bug; return g;
    }
    function greatSealV1(o = {}) {
      const g = new THREE.Group(), wood = std('#8a5a32', .6), woodD = std('#5e3a1e', .65), woodL = std('#b07c48', .55);
      add(g, cyl(.31, .05, 'z', 40), wood); add(g, new THREE.TorusGeometry(.305, .018, 8, 40), woodD, 0, 0, .025);
      const body = add(g, new THREE.SphereGeometry(.08, 16, 12), woodL, 0, -.01, .04); body.scale.set(.85, 1.25, .45);
      add(g, new THREE.SphereGeometry(.04, 12, 10), woodL, 0, .12, .05); const bk = add(g, new THREE.ConeGeometry(.018, .05, 8), std('#c9a06a', .5), .035, .11, .07); bk.rotation.z = -1.4;
      [-1, 1].forEach(k => { const fe = []; for (let i = 0; i < 9; i++) { const a = (.15 + i * .13), len = .1 + Math.sin(i / 8 * Math.PI) * .08 + (i > 5 ? .03 : 0); const f = new THREE.CapsuleGeometry(.014, len, 2, 6); f.translate(0, len / 2, 0); f.rotateZ(-k * (Math.PI / 2 - a) ); f.scale(1, 1, .5); f.translate(k * .05, .04 - i * .006, .035 + i * .001); fe.push(f); }
        for (let i = 0; i < 6; i++) { const f = new THREE.CapsuleGeometry(.012, .06, 2, 6); f.translate(0, .03, 0); f.rotateZ(-k * (Math.PI / 2 - .4 - i * .16)); f.scale(1, 1, .5); f.translate(k * .045, .03, .045); fe.push(f); } merged(g, fe, woodL);
        const tl = []; for (let i = 0; i < 5; i++) { const f = new THREE.CapsuleGeometry(.012, .07, 2, 6); f.rotateZ((i - 2) * .22); f.translate((i - 2) * .012, -.13, .04); tl.push(f); } if (k > 0) merged(g, tl, woodL); });
      const ss = new THREE.Shape(); ss.moveTo(-.06, .07); ss.lineTo(.06, .07); ss.lineTo(.06, -.02); ss.quadraticCurveTo(.05, -.09, 0, -.12); ss.quadraticCurveTo(-.05, -.09, -.06, -.02); ss.closePath();
      const sc = document.createElement('canvas'); sc.width = 64; sc.height = 96; const x = sc.getContext('2d'); x.fillStyle = '#e9dcc2'; x.fillRect(0, 0, 64, 96); x.fillStyle = '#9a3a2a'; for (let i = 0; i < 7; i++) x.fillRect(4 + i * 9, 26, 4.5, 70); x.fillStyle = '#3a4a6a'; x.fillRect(0, 0, 64, 26);
      const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; const sg = new THREE.ExtrudeGeometry(ss, { depth: .015, bevelEnabled: false }); sg.computeBoundingBox(); const p = sg.attributes.position, uv = sg.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + .06) / .12, (p.getY(i) + .12) / .19); add(g, sg, std('#ffffff', .6, 0, { map: st }), 0, -.02, .065);
      merged(g, [...Array(13)].map((_, i) => { const a = Math.PI * (.2 + .6 * i / 12); return at(new THREE.OctahedronGeometry(.012), Math.cos(a) * .25, Math.sin(a) * .25 - .02, .03); }), woodL);
      const bug = new THREE.Group(); bug.position.set(0, -.005, .0); g.add(bug); add(bug, cyl(.0095, .02, 'z', 14), chrome); add(bug, cyl(.0012, .09, 'y', 6), chrome, 0, -.045, 0); add(bug, new THREE.CircleGeometry(.009, 14), std('#d9c27a', .3, .5), 0, 0, .0105); bug.visible = !!o.showBug; g.userData.bug = bug; return g;
    }
    /* ---------------- KM ekranoplan "Caspian Sea Monster" — 1:1 m then scaled. L 92, span 37.6, 8 turbojets on nose canards + 2 on fin. x = nose ---------------- */
    /* ---------------- KM "Caspian Sea Monster" (Alexeyev, 1966), rebuilt 1:1 ----------------
       data: length 92.0 m, wingspan 37.6 m, tailplane span 37.0 m, height 21.8 m, wing area 662.5 m²,
       10 × VD-7 turbojets: 8 on two nose pylons right behind the cockpit (blowing under the wing), 2 high on the fin.
       Stepped flying-boat hull, very low aspect-ratio low wing with end-plate floats, giant T-tail.
       x = nose (+46), y up (keel = 0), z = span. API kept: userData {inner, jets:[x,y]}. */
    function ekranoplan(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .12); root.add(g);
      const skin = new THREE.MeshStandardMaterial({ color: o.color || '#d3d7d4', roughness: .5, metalness: .1, side: THREE.DoubleSide }),
        belly = new THREE.MeshStandardMaterial({ color: '#8e9696', roughness: .6, metalness: .08, side: THREE.DoubleSide }), dk = std('#24282c', .6), seam = std('#b4b9b6', .6),
        bl = std('#2f4f7a', .7), red = std('#a0302a', .7), gl = std('#2c3a46', .12, .2), nozzle = std('#3a3632', .45, .35), intake = std('#16181a', .9), lightR = std('#ff5040', .3, 0, { emissive: '#a02018' }), lightG = std('#40ff70', .3, 0, { emissive: '#18a030' });
      // ---- hull: loft of 12-point rings [y,z]; flat planing bottom with chines, near-vertical sides, rounded top ----
      const ring = (w, kb, kc, tp) => { const r = [[tp, 0], [tp - .18, w * .55], [tp - .7, w * .9], [tp - 1.6, w], [kc + .6, w], [kc, w * .96], [kb + .25, w * .35], [kb, 0]]; return r.concat(r.slice(1, -1).reverse().map(([y, z]) => [y, -z])); };
      const ST = [[46, .5, 2.4, 2.9, 3.6], [45, 1.6, 1.2, 1.9, 4.9], [43, 2.5, .55, 1.4, 6.0], [40, 3.15, .2, 1.1, 6.7], [36, 3.45, 0, 1.0, 7.0], [20, 3.55, 0, 1.0, 7.1], [-4, 3.55, 0, 1.0, 7.2], [-4.01, 3.5, .55, 1.4, 7.2],
        [-16, 3.3, 1.1, 1.9, 7.3], [-26, 2.8, 2.2, 2.9, 7.6], [-36, 2.0, 3.8, 4.4, 8.0], [-43, 1.2, 5.4, 5.8, 8.2], [-46, .5, 6.6, 6.9, 8.2]];
      add(g, hullLoft(ST.map(([x, w, kb, kc, tp]) => ({ x, r: ring(w, kb, kc, tp) }))), skin);
      const wAt = x => { for (let i = 0; i < ST.length - 1; i++) if (x <= ST[i][0] && x >= ST[i + 1][0]) { const k = (ST[i][0] - x) / Math.max(1e-6, ST[i][0] - ST[i + 1][0]); return ST[i].map((v, j) => v + (ST[i + 1][j] - v) * k); } return ST[ST.length - 1]; };
      // bottom paint (below the chine) + spray strakes + step + panel seams
      add(g, hullLoft([[43, 2.3, .55, 1.3], [36, 3.4, 0, .95], [-4, 3.5, 0, .95], [-4.01, 3.45, .55, 1.35], [-20, 3.15, 1.4, 2.2], [-32, 2.3, 3.0, 3.7]].map(([x, w, kb, kc]) => ({ x, r: [[kc, w + .02], [kb + .25, w * .37], [kb - .01, 0], [kb + .25, -w * .37], [kc, -w - .02]] })), false), belly);
      const sp = []; for (let x = 42; x > -30; x -= 2) { const [, w, , kc] = wAt(x); [-1, 1].forEach(k => sp.push(at(new THREE.BoxGeometry(2.05, .12, .22), x - 1, kc + .05, k * (w + .08)))); }
      merged(g, sp, skin);
      const sm = []; for (let x = 38; x > -44; x -= 5.5) { const [, w, kb, , tp] = wAt(x); sm.push(at(new THREE.BoxGeometry(.05, tp - kb - .5, w * 2 + .03), x, (tp + kb) / 2, 0)); } merged(g, sm, seam).userData.noclip = 1;
      add(g, new THREE.BoxGeometry(.25, .55, 7.1), dk, -4, .27, 0);
      // blue cheat line + portholes + doors + "KM"
      const cl = []; for (let x = 40; x > -40; x -= 2) { const [, w, , , tp] = wAt(x - 1); [-1, 1].forEach(k => cl.push(at(new THREE.BoxGeometry(2.04, .35, .04), x - 1, tp - 2.6, k * (w + .02)))); } merged(g, cl, bl).userData.noclip = 1;
      const ph = []; for (let x = 18; x > -18; x -= 1.7) { const [, w, , , tp] = wAt(x); [-1, 1].forEach(k => ph.push(at(cyl(.26, .06, 'z', 12), x, tp - 1.7, k * (w + .02)))); } merged(g, ph, gl, false);
      [-1, 1].forEach(k => { [[24, 3.0], [-12, 3.2]].forEach(([x, y]) => { const [, w] = wAt(x); add(g, new THREE.BoxGeometry(1.4, 2.4, .05), dk, x, y + 1.2, k * (w + .03)); add(g, new THREE.BoxGeometry(1.5, .08, .07), seam, x, y + 2.45, k * (w + .03)); }); });
      const kc2 = document.createElement('canvas'); kc2.width = 256; kc2.height = 128; const kx = kc2.getContext('2d'); kx.fillStyle = '#1c2a44'; kx.font = '900 110px Arial'; kx.fillText('KM', 20, 110); const kt = new THREE.CanvasTexture(kc2);
      [-1, 1].forEach(k => { const pl = add(g, new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: kt, transparent: true }), 8, 3.2, k * 3.58); pl.rotation.y = k > 0 ? 0 : Math.PI; });
      // ---- cockpit: raised glazed cabin with framed panes, astrodome, crew hatch ----
      add(g, hullLoft([[37.5, .3, 6.9], [36.6, 1.9, 6.9], [34, 2.3, 6.95], [29, 2.2, 7.0], [26, 1.2, 7.05], [25, .3, 7.1]].map(([x, w, y]) => ({ x, r: [[y + (w > .5 ? 1.25 : .4), 0], [y + .9, w * .7], [y, w], [y, -w], [y + .9, -w * .7]] }))), skin);
      const pane = []; [-1, 1].forEach(k => { for (let j = 0; j < 4; j++) pane.push(at(new THREE.BoxGeometry(1.05, .62, .05), 35.6 - j * 1.2, 7.55, k * 2.12)); });
      for (let j = 0; j < 5; j++) { const z = -1.6 + j * .8, b = new THREE.BoxGeometry(.05, .6, .7); b.rotateZ(-.55); pane.push(at(b, 36.95, 7.6, z)); }
      merged(g, pane, gl, false); add(g, new THREE.SphereGeometry(.45, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), gl, 31, 8.2, 0); add(g, cyl(.5, .1, 'y', 16), seam, 28, 8.15, 0);
      // ---- 8 nose turbojets on two pylon wings, tilted nose-down to blow under the main wing ----
      const VD7 = () => { const e = new THREE.Group(), pr = [[0, .55], [.25, .72], [.8, .78], [5.6, .74], [6.6, .6], [7.3, .5]].map(([x, r]) => new THREE.Vector2(r, x)), lg = new THREE.LatheGeometry(pr, 18); lg.rotateZ(Math.PI / 2); add(e, lg, skin);
        add(e, cyl(.56, .12, 'x', 18), intake, -.02, 0, 0); add(e, new THREE.ConeGeometry(.22, .5, 12).rotateZ(Math.PI / 2), dk, .05, 0, 0); add(e, cyl(.47, .5, 'x', 16, .5), nozzle, -7.45, 0, 0); add(e, new THREE.TorusGeometry(.75, .04, 6, 20).rotateY(Math.PI / 2), seam, -3, 0, 0); return e; };
      [-1, 1].forEach(k => { const pyl = plate([[30.5, 3.3], [24, 3.3], [25.2, 10.9], [29.6, 10.9]], .55, .12); pyl.rotateX(Math.PI / 2 * -k); add(g, pyl, skin, 0, 5.4, 0);
        for (let j = 0; j < 4; j++) { const e = VD7(); e.position.set(31.2, 6.35, k * (4.3 + j * 1.72)); e.rotation.z = .16; g.add(e); }
        add(g, new THREE.BoxGeometry(4.2, .9, .3), skin, 27, 5.8, k * 11); });
      // ---- main wing: low, thick, very low aspect ratio; flaps, fences, slight anhedral; end-plate floats ----
      [-1, 1].forEach(k => { const wg = new THREE.Group(); wg.position.set(0, 2.0, k * 3.4); wg.rotation.x = k * .03; g.add(wg);
        const wsh = plate([[4.5, 0], [-17.5, 0], [-16, 15.4], [-2.5, 15.4]], 1.05, .32); wsh.rotateX(Math.PI / 2 * -k); add(wg, wsh, skin);
        const fl = []; for (let j = 0; j < 4; j++) { const z0 = .6 + j * 3.7, z1 = z0 + 3.5, x0 = -17.5 + (z0 / 15.4) * 1.5; fl.push(at(new THREE.BoxGeometry(2.6, .28, 3.5), x0 + 1.2, -.08, k * (z0 + z1) / 2)); fl.push(at(new THREE.BoxGeometry(.06, .5, 3.55), x0 + 2.6, .02, k * (z0 + z1) / 2)); } merged(wg, fl, belly);
        merged(wg, [5, 10].map(z => at(new THREE.BoxGeometry(12, .55, .08), -6, .5, k * z)), skin);
        // end-plate float: lofted pontoon + vertical plate
        const fp = hullLoft([[3.2, .05, .1], [1.5, .45, .6], [-4, .55, .75], [-14, .5, .7], [-17.8, .1, .3]].map(([x, w, h]) => ({ x, r: [[h, 0], [h * .4, w], [-h, w * .7], [-h * 1.2, 0], [-h, -w * .7], [h * .4, -w]] })));
        add(wg, fp, skin, 0, -1.15, k * 15.6); add(wg, plate([[3, -.9], [-17.6, -.9], [-17, 1.6], [-1, 1.4]], .22, .06), skin, 0, 0, k * 15.6); add(wg, new THREE.BoxGeometry(16, .3, .7), red, -6, -1.95, k * 15.6);
        add(wg, new THREE.SphereGeometry(.18, 8, 6), k > 0 ? lightG : lightR, 3.1, .2, k * 15.7); });
      // ---- tail: tall swept fin with rudder, 2 cruise turbojets, 37 m T-tailplane with elevators ----
      const fin = plate([[-25, 7.6], [-46.5, 8.2], [-46.5, 21.0], [-36.5, 21.0]], 1.25, .28); add(g, fin, skin);
      add(g, plate([[-44.3, 9], [-46.6, 9], [-46.6, 20.6], [-44.6, 20.6]], 1.32, .06), belly); add(g, new THREE.BoxGeometry(.05, 11.6, 1.4), dk, -44.2, 14.8, 0);
      [-1, 1].forEach(k => { const e = VD7(); e.position.set(-31.5, 16.2, k * 1.75); g.add(e); add(g, plate([[-33, 15.6], [-39, 15.6], [-38.5, 16.9], [-34, 16.9]], .3, .06), skin, 0, 0, k * 1.1);
        const tp = plate([[-36.2, 0], [-46.8, 0], [-46.2, 18.5], [-40.6, 18.5]], .55, .16); tp.rotateX(Math.PI / 2 * -k); add(g, tp, skin, 0, 21.15, 0);
        merged(g, [0, 1, 2].map(j => at(new THREE.BoxGeometry(1.8, .4, 5.6), -45.9 + j * .1, 21.15, k * (2 + j * 5.9))), belly);
        add(g, new THREE.SphereGeometry(.16, 8, 6), k > 0 ? lightG : lightR, -43.5, 21.2, k * 18.4); });
      add(g, new THREE.BoxGeometry(3.2, .9, .4), dk, -42.5, 5.0, 0);                          // water rudder under the tail
      // deck furniture: handrail, masts, cleats, hatches
      const fx = []; for (let x = 22; x > -24; x -= 2) { const [, , , , tp] = wAt(x); fx.push(rodGeo(V(x, tp, .6), V(x, tp + .7, .6), .03, 5)); } fx.push(rodGeo(V(22, wAt(22)[4] + .7, .6), V(-24, wAt(-24)[4] + .7, .6), .03, 5));
      fx.push(rodGeo(V(18, 7.1, 0), V(17, 10.5, 0), .05, 6), rodGeo(V(-20, 7.4, 0), V(-20.5, 9.4, 0), .04, 6)); merged(g, fx, seam).userData.noclip = 1;
      merged(g, [40, 30, -30].flatMap(x => { const [, w, , , tp] = wAt(x); return [-1, 1].map(k => at(cyl(.12, .3, 'y', 8), x, tp - .45, k * (w * .8))); }), dk);
      merged(g, [12, -6].map(x => at(new THREE.BoxGeometry(1.6, .12, 1.6), x, 7.2, 0)), seam);
      root.userData = { inner: g, jets: [31.2, 6.35] }; return root;
    }
    function ekranoplanV1(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .12); root.add(g);
      const skin = new THREE.MeshStandardMaterial({ color: o.color || '#d4d7d3', roughness: .5, metalness: .12, side: THREE.DoubleSide }), dk = std('#2c2f33', .6), red = std('#a0302a', .7), bl = std('#2f4f7a', .7), gl = std('#3a4a58', .15, .3);
      const st = []; const N = 16; for (let i = 0; i <= N; i++) { const u = i / N, x = -46 + u * 92; const w = 3.4 * (u < .08 ? .4 + .6 * u / .08 : u > .82 ? Math.max(.15, 1 - (u - .82) / .18 * .85) : 1); const top = 4.2 + (u < .15 ? -1.2 * (1 - u / .15) : 0) + (u > .85 ? 1.2 * (u - .85) / .15 : 0); const keel = -3.2 + (u < .3 ? 0 : u > .8 ? 2.4 * (u - .8) / .2 : 0) + (u < .06 ? 1.6 * (1 - u / .06) : 0);
        st.push({ x, r: [[top, 0], [top - .4, w * .8], [0, w], [keel + .8, w * .9], [keel, 0], [keel + .8, -w * .9], [0, -w], [top - .4, -w * .8]] }); }
      add(g, hullLoft(st), skin);
      // stubby main wing with end-plate floats (ground-effect), slight anhedral
      const wing = new THREE.Shape(); wing.moveTo(8, 0); wing.lineTo(-10, 0); wing.lineTo(-12, 18.8); wing.lineTo(2, 18.8); wing.closePath();
      [-1, 1].forEach(k => { const wg = new THREE.ExtrudeGeometry(wing, { depth: 1.1, bevelEnabled: true, bevelThickness: .3, bevelSize: .3, bevelSegments: 1 }); wg.rotateX(Math.PI / 2 * k); wg.translate(0, -1.4, 0); const m = add(g, wg, skin); m.rotation.x = k * .05;
        add(g, new THREE.BoxGeometry(16, 3.4, .6), skin, -5, -2.2, k * 18.8); add(g, new THREE.BoxGeometry(16, .4, .9), red, -5, -3.9, k * 18.8); });
      // T-tail: huge fin, tailplane, 2 jets on the fin
      const fin = new THREE.Shape(); fin.moveTo(-46, 0); fin.lineTo(-30, 0); fin.lineTo(-38, 18); fin.lineTo(-46, 18); fin.closePath(); const fg = new THREE.ExtrudeGeometry(fin, { depth: .9, bevelEnabled: true, bevelThickness: .25, bevelSize: .25, bevelSegments: 1 }); fg.translate(0, 4, -.45); add(g, fg, skin);
      add(g, new THREE.BoxGeometry(10, .9, 37), skin, -42, 22, 0); [-1, 1].forEach(k => { add(g, cyl(1.1, 7, 'x', 14), skin, -40, 18.5, k * 2.4); add(g, cyl(.8, .4, 'x', 14), dk, -36.5, 18.5, k * 2.4); });
      // 8 turbojets on a canard pylon each side of the nose (blast under the wing)
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(6, .7, 7), skin, 28, 3, k * 6); [0, 1, 2, 3].forEach(j => { const z = k * (4.2 + j * 1.75); const e = add(g, cyl(.8, 7.5, 'x', 14), skin, 28, 3.9, z); e.rotation.z = -.3; add(g, cyl(.6, .3, 'x', 12), dk, 31.4, 4.9, z).rotation.z = -.3; }); });
      // cockpit glazing + markings
      merged(g, [...Array(7)].map((_, i) => at(new THREE.BoxGeometry(1.2, .8, .1), 38 - i * .2, 3.3, -2.6 + i * .86)), gl, false); add(g, new THREE.BoxGeometry(60, .5, 6.9), bl, -2, .6, 0);
      const kc = document.createElement('canvas'); kc.width = 256; kc.height = 128; const kx = kc.getContext('2d'); kx.fillStyle = '#1c2a44'; kx.font = '900 110px Arial'; kx.fillText('KM', 20, 110); const kt = new THREE.CanvasTexture(kc);
      [-1, 1].forEach(k => { const pl = add(g, new THREE.PlaneGeometry(10, 5), new THREE.MeshBasicMaterial({ map: kt, transparent: true }), 14, 1.8, k * 3.42); pl.rotation.y = k > 0 ? 0 : Math.PI; });
      root.userData = { inner: g, jets: [28, 3.9] }; return root;
    }
    /* ---------------- Berlin tunnel section (Operation Gold): 1.8 m bore of steel liner plates, sandbag floor, cable trays; x along tunnel ---------------- */
    function tunnel(o = {}) {
      const g = new THREE.Group(), L = o.len || 30, R = .95, liner = std('#5d5a54', .65, .2), rib = std('#3e3b37', .6, .2), floor = painted('#7a6a52'), cab = std('#1c1c1c', .6), lampM = std('#fff2c6', .4, 0, { emissive: '#a08a50' });
      const sh = add(g, cyl(R, L, 'x', 20), new THREE.MeshStandardMaterial({ map: oliveTex, color: '#6a665e', roughness: .7, side: THREE.BackSide }), 0, R, 0);
      merged(g, [...Array(Math.floor(L / .9))].map((_, i) => at(new THREE.TorusGeometry(R - .02, .04, 6, 22).rotateY(Math.PI / 2), -L / 2 + .45 + i * .9, R, 0)), rib);
      add(g, new THREE.BoxGeometry(L, .1, 1.3), floor, 0, .32, 0);
      merged(g, [-1, 1].map(k => at(cyl(.04, L, 'x', 6), 0, R + .5, k * .7)).concat([at(cyl(.06, L, 'x', 8), 0, R + .85, .1)]), cab);
      const lamps = []; for (let x = -L / 2 + 2; x < L / 2; x += 4) { lamps.push(add(g, new THREE.SphereGeometry(.06, 8, 6), lampM, x, R + .8, 0)); }
      merged(g, [...Array(Math.floor(L / 2.2))].map((_, i) => at(new THREE.BoxGeometry(.5, .25, .3), -L / 2 + 1 + i * 2.2, .5, .55)), painted('#8a7a5a'));
      g.userData = { lamps, R }; g.userData.hollow=1;return g;
    }
    /* ---------------- tap chamber end: three thick Soviet trunk cables with clamp taps and leads ---------------- */
    function cableTap() { const g = new THREE.Group(), lead = std('#2a2a2a', .5, .2), clamp = std('#a8a39a', .4, .4), wire = std('#c8302a', .6);
      [-.5, 0, .5].forEach((z, i) => { add(g, cyl(.11, 4, 'x', 12), lead, 0, 2.2, z); add(g, cyl(.15, .4, 'x', 12), clamp, -.2 + i * .3, 2.2, z); merged(g, [rodGeo(V(-.2 + i * .3, 2.05, z), V(-.6 + i * .2, .4, z * .3), .015)], wire, false); });
      add(g, new THREE.BoxGeometry(4.5, .15, 2.4), std('#4a4038', .7), 0, 2.6, 0); return g; }
    /* ---------------- 80 cm railway gun (Schwerer Gustav): 1:1 m then scaled. Length 47 m, width 7 m, height 11.6 m, barrel 32.5 m, on two double-track bogie trains.
       x = muzzle direction. userData.barrel (pivot at trunnion, rotate z to elevate), .recoil ---------------- */
    /* ---------------- 80 cm Schwerer Gustav, 1:1 (Krupp 1941) ----------------
       data: length 47.3 m, width 7.1 m, height 11.6 m, barrel 32.5 m (L/40.6), calibre 800 mm,
       8 bogies × 5 axles on two parallel standard-gauge tracks, elevation only (max 48°),
       two-part barrel joined by a junction nut, rear loading platform with two ammunition hoists.
       +x = muzzle, y up, z = across tracks. API kept from V1: userData {barrel, recoil, shell, inner}
       plus muzzleX (in recoil space), deckY / deckX0 / deckX1 (rear loading deck, inner space). */
    function railGun(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .2); root.add(g);
      const body = painted(o.color || '#5f6356', .72), bodyD = painted('#4a4d44', .75), dk = std('#2b2c28', .62, .12), iron = std('#3a3a36', .55, .14),
        rail = std('#7a7670', .38, .15), wheelM = std('#2c2b29', .5, .15), brass = std('#a88a4a', .45, .3), wood = painted('#5a4632', .9), ballast = painted('#6e675c', .95), bore = std('#0a0a0a', .95);
      const TZ = 2.55, GA = .7175, TL = o.track ?? 80, NS = Math.round(TL / .65);                                   // track centres, half gauge
      // ---- twin tracks: ballast, sleepers, flat-bottom rails (foot/web/head) ----
      [-TZ, TZ].forEach(z => { add(g, prof([[-TL / 2, 0], [-TL / 2, .32], [TL / 2, .32], [TL / 2, 0]], 3.4, .1).rotateY(0), ballast, 0, -.18, z);
        merged(g, [...Array(NS)].map((_, i) => at(new THREE.BoxGeometry(.26, .16, 2.6), -TL / 2 + i * .65, .22, z)), wood);
        merged(g, [-GA, GA].flatMap(d => [at(new THREE.BoxGeometry(TL, .02, .15), 0, .31, z + d), at(new THREE.BoxGeometry(TL, .11, .02), 0, .37, z + d), at(new THREE.BoxGeometry(TL, .045, .07), 0, .445, z + d)]), rail); });
      // ---- 8 bogies × 5 axles; pairs joined by span girders ----
      const BX = [-19.6, -11.4, 3.4, 11.6], RW = .5;
      const wheels = [], frames = [], boxes = [], springs = [];
      [-TZ, TZ].forEach(z => BX.forEach(bx => { for (let a = 0; a < 5; a++) { const x = bx - 3 + a * 1.5;
          [-GA, GA].forEach(d => { wheels.push(at(cyl(RW, .13, 'z', 22), x, RW + .47, z + d + Math.sign(d) * .02)); wheels.push(at(cyl(RW + .045, .03, 'z', 22), x, RW + .47, z + d - Math.sign(d) * .06)); wheels.push(at(cyl(.16, .16, 'z', 10), x, RW + .47, z + d + Math.sign(d) * .12)); });
          wheels.push(at(cyl(.08, GA * 2, 'z', 8), x, RW + .47, z));
          [-1, 1].forEach(k => { boxes.push(at(new THREE.BoxGeometry(.34, .42, .22), x, RW + .5, z + k * (GA + .3)));
            for (let l = 0; l < 5; l++) springs.push(at(new THREE.BoxGeometry(1.1 - l * .16, .045, .14), x, RW + .78 + l * .05, z + k * (GA + .3))); }); }
        [-1, 1].forEach(k => frames.push(at(prof([[-3.9, .55], [-3.9, 1.45], [3.9, 1.45], [3.9, .55], [3.3, .55], [3.2, .95], [-3.2, .95], [-3.3, .55]], .12, .02), bx, .45, z + k * (GA + .46))));
        frames.push(at(new THREE.BoxGeometry(7.4, .32, 1.9), bx, 1.95, z)); frames.push(at(cyl(.55, .3, 'y', 16), bx, 2.25, z)); }));
      merged(g, wheels, wheelM); merged(g, frames, bodyD); merged(g, boxes, dk); merged(g, springs, iron);
      [-TZ, TZ].forEach(z => [[-15.5], [7.5]].forEach(([cx]) => { add(g, prof([[-6.2, 0], [-5.6, .9], [5.6, .9], [6.2, 0]], 2.3, .06), bodyD, cx, 2.35, z); }));
      // ---- carriage: two tall box-girder halves (one over each track) ----
      const HP = [[-24, 3.25], [-24, 6.2], [-13.2, 6.2], [-9.2, 9.6], [3.6, 9.6], [7.2, 7.2], [13.8, 5.4], [18.2, 5.4], [18.2, 3.25]], HW = 2.05, HZ = 2.5;
      [-HZ, HZ].forEach(z => { add(g, prof(HP, HW, .1), body, 0, 0, z); });
      // stiffeners (vertical), edge flanges, rivet rows on the outer faces
      const topAt = x => { for (let i = 1; i < HP.length - 1; i++) { const [x0, y0] = HP[i], [x1, y1] = HP[i + 1]; if (x >= x0 && x <= x1) return y0 + (y1 - y0) * (x - x0) / Math.max(1e-6, x1 - x0); } return 6; };
      const stiff = [], fl = [], riv = [];
      [-1, 1].forEach(k => { const zf = k * (HZ + HW / 2 + .03);
        for (let x = -23.2; x < 18; x += 1.6) { const h = topAt(x) - 3.4; stiff.push(at(new THREE.BoxGeometry(.18, h, .1), x, 3.35 + h / 2, zf)); for (let y = 3.6; y < topAt(x) - .2; y += .45) riv.push(at(cyl(.035, .05, 'z', 6), x + .16, y, zf + k * .04)); }
        for (let i = 1; i < HP.length - 2; i++) { const [x0, y0] = HP[i], [x1, y1] = HP[i + 1], L = Math.hypot(x1 - x0, y1 - y0), b = new THREE.BoxGeometry(L, .22, .16); b.rotateZ(Math.atan2(y1 - y0, x1 - x0)); fl.push(at(b, (x0 + x1) / 2, (y0 + y1) / 2 - .1, zf));
          for (let q = .3; q < L; q += .32) riv.push(at(cyl(.03, .05, 'z', 6), x0 + (x1 - x0) * q / L, y0 + (y1 - y0) * q / L - .1, zf + k * .09)); }
        fl.push(at(new THREE.BoxGeometry(42.2, .26, .16), -2.9, 3.4, zf)); });
      merged(g, stiff, body).userData.noclip = 1; merged(g, fl, bodyD).userData.noclip = 1; merged(g, riv, iron).userData.noclip = 1;
      // cross girders + walkway gratings on top of each half
      [-21.5, -14.5, 12, 16.5].forEach(x => add(g, new THREE.BoxGeometry(1.2, 1.4, HZ * 2 - HW + .1), bodyD, x, 4.2, 0));
      const grat = []; [-HZ, HZ].forEach(z => { for (let i = 1; i < HP.length - 2; i++) { const [x0, y0] = HP[i], [x1, y1] = HP[i + 1], L = Math.hypot(x1 - x0, y1 - y0), b = new THREE.BoxGeometry(L, .06, HW - .2); b.rotateZ(Math.atan2(y1 - y0, x1 - x0)); grat.push(at(b, (x0 + x1) / 2, (y0 + y1) / 2 + .03, z)); } });
      merged(g, grat, dk).userData.noclip = 1;
      // railings along both outer edges + inner edges of the halves (posts + 2 rails, following the roof line)
      const rails2 = []; [-1, 1].forEach(k => [HZ + HW / 2 - .08, HZ - HW / 2 + .08].forEach(zz => { const z = k * zz;
        for (let x = -23.8; x <= 18; x += 1.3) rails2.push(rodGeo(V(x, topAt(x), z), V(x, topAt(x) + 1.05, z), .03, 5));
        for (let i = 1; i < HP.length - 2; i++) { const [x0, y0] = HP[i], [x1, y1] = HP[i + 1]; [.55, 1.05].forEach(h => rails2.push(rodGeo(V(x0, y0 + h, z), V(x1, y1 + h, z), .025, 5))); } }));
      merged(g, rails2, iron).userData.noclip = 1;
      // side ladders + access doors + tool boxes
      const lad = []; [-1, 1].forEach(k => [-17, -3, 10].forEach(x => { const zf = k * (HZ + HW / 2 + .2), top = topAt(x); [-.25, .25].forEach(d => lad.push(rodGeo(V(x + d, .5, zf), V(x + d, top + .9, zf), .035, 5))); for (let y = .9; y < top; y += .32) lad.push(at(cyl(.022, .5, 'x', 5), x, y, zf)); }));
      merged(g, lad, iron).userData.noclip = 1;
      [-1, 1].forEach(k => { [[-6, 5.4], [1.5, 5.4]].forEach(([x, y]) => { add(g, new THREE.BoxGeometry(1.1, 1.8, .06), dk, x, y, k * (HZ + HW / 2 + .04)); add(g, cyl(.06, .1, 'z', 8), brass, x + .4, y, k * (HZ + HW / 2 + .1)); });
        add(g, new THREE.BoxGeometry(2.4, .9, .5), bodyD, 9, 4.3, k * (HZ + HW / 2 + .28)); });
      // ---- trunnions: big round bosses on the outer faces ----
      const TX = -1, TY = 8.3;
      [-1, 1].forEach(k => { add(g, cyl(1.15, .35, 'z', 28), bodyD, TX, TY, k * (HZ + HW / 2 + .15)); add(g, cyl(.55, .5, 'z', 18), dk, TX, TY, k * (HZ + HW / 2 + .4));
        merged(g, [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return at(cyl(.07, .12, 'z', 6), TX + Math.cos(a) * .9, TY + Math.sin(a) * .9, k * (HZ + HW / 2 + .36)); }), iron); });
      // ---- rear loading platform, two ammunition hoists, stairs ----
      const DY = 6.2; add(g, new THREE.BoxGeometry(10.6, .25, 7.1), dk, -18.6, DY + .12, 0);
      const hoist = []; [-1, 1].forEach(k => { const z = k * 2.4, x0 = -22.4, x1 = -19.6, h = 6.4;
        [[x0, z - .5], [x0, z + .5], [x1, z - .5], [x1, z + .5]].forEach(([x, zz]) => hoist.push(rodGeo(V(x, DY, zz), V(x, DY + h, zz), .09, 6)));
        for (let y = DY + .8; y < DY + h; y += 1.3) { hoist.push(rodGeo(V(x0, y, z - .5), V(x1, y, z - .5), .05, 5)); hoist.push(rodGeo(V(x0, y, z + .5), V(x1, y, z + .5), .05, 5)); hoist.push(rodGeo(V(x0, y, z - .5), V(x1, y + 1.3, z - .5), .04, 5)); hoist.push(rodGeo(V(x0, y, z + .5), V(x1, y + 1.3, z + .5), .04, 5)); }
        hoist.push(rodGeo(V(x0, DY + h, z), V(-14.5, DY + h - 1.2, z), .12, 6)); hoist.push(rodGeo(V(x1, DY + h - 1.4, z), V(-14.5, DY + h - 1.2, z), .07, 6)); });
      merged(g, hoist, bodyD).userData.noclip = 1;
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(1.4, 1.1, 1.3), dk, -21, DY + 6.2, k * 2.4); add(g, cyl(.5, .9, 'z', 16), iron, -21, DY + 6.9, k * 2.4); add(g, rodGeo(V(-14.6, DY + 5.2, k * 2.4), V(-14.6, DY + 1.6, k * 2.4), .02, 4), iron); });
      const st2 = []; [-1, 1].forEach(k => { const z = k * 3.9; for (let i = 0; i < 16; i++) st2.push(at(new THREE.BoxGeometry(.32, .06, 1), -24.3 - i * .38, .5 + i * .36, z)); st2.push(rodGeo(V(-24.2, DY + .1, z + .5), V(-30.2, .5, z + .5), .05, 5)); st2.push(rodGeo(V(-24.2, DY + 1.1, z + .5), V(-30.2, 1.5, z + .5), .03, 5)); st2.push(rodGeo(V(-30.2, .3, z + .5), V(-30.2, 1.5, z + .5), .04, 5)); });
      merged(g, st2, iron).userData.noclip = 1;
      // front deck equipment: hydraulic accumulators, cable drums, control cabin
      [-1, 1].forEach(k => { add(g, cyl(.38, 3.2, 'x', 14), dk, 15, 5.95, k * 2.1); add(g, cyl(.6, .8, 'z', 16), bodyD, 11, 6.6, k * 2.6); });
      add(g, prof([[0, 0], [0, 1.9], [.3, 2.2], [2.4, 2.2], [2.4, 0]], 2.2, .06), body, 15.4, 5.4, 0); merged(g, [-.6, .6].map(z => at(new THREE.BoxGeometry(.06, .55, .7), 17.8, 6.7, z)), glass);
      // ---- barrel on cradle (elevation pivot = trunnion) ----
      const bp = new THREE.Group(); bp.position.set(TX, TY, 0); g.add(bp); const recoil = new THREE.Group(); bp.add(recoil);
      // cradle sleeve + recoil cylinders + elevating arcs (fixed to bp)
      add(bp, cyl(1.42, 9.4, 'x', 28), bodyD, -1.2, 0, 0); merged(bp, [-1, 1].flatMap(k => [at(cyl(.3, 8.2, 'x', 12), -1.6, k * 1.55, 0), at(cyl(.38, .5, 'x', 12), 2.6, k * 1.55, 0), at(cyl(.12, 1.8, 'x', 8), 3.5, k * 1.55, 0)]), dk);
      merged(bp, [-1, 1].map(k => at(new THREE.TorusGeometry(4.2, .16, 6, 18, 1.1).rotateZ(-2.1), -1.2, 0, k * 1.2)), iron);
      merged(bp, [...Array(14)].flatMap((_, i) => [-1, 1].map(k => at(cyl(.05, .08, 'z', 6), -5.4 + i * .64, 1.2, k * 1.42))), iron);
      // barrel: lathe profile along x (breech ring → jacket → junction nut → chase → muzzle swell)
      const BR = [[-8.6, 0], [-8.6, 1.32], [-6.4, 1.32], [-6.3, 1.24], [3.5, 1.1], [6.6, 1.04], [6.7, 1.28], [8.1, 1.28], [8.2, 1.0], [21.6, .84], [22.4, .9], [23.9, .9], [23.9, .42]];
      const lg = new THREE.LatheGeometry(BR.map(([x, r]) => new THREE.Vector2(r, x)), 36); lg.rotateZ(-Math.PI / 2); add(recoil, lg, std('#56574f', .5, .14));
      add(recoil, cyl(.4, .4, 'x', 28), bore, 23.75, 0, 0);
      merged(recoil, [...Array(18)].map((_, i) => { const a = i / 18 * Math.PI * 2; return at(new THREE.BoxGeometry(.5, .18, .12).rotateX(a), 7.4, Math.cos(a) * 1.2, Math.sin(a) * 1.2); }), iron);   // junction-nut lugs
      merged(recoil, [-4, -1, 2].map(x => at(cyl(1.08, .12, 'x', 30), x, 0, 0)), iron);
      // breech: rectangular breech ring + horizontal sliding block + handwheel
      add(recoil, new THREE.BoxGeometry(1.9, 3.0, 3.0), dk, -9.5, 0, 0); add(recoil, new THREE.BoxGeometry(.7, 1.5, 3.9), iron, -10.1, 0, -.4);
      add(recoil, new THREE.TorusGeometry(.42, .05, 6, 18), brass, -10.5, .9, 1.55); add(recoil, cyl(.05, .5, 'z', 6), iron, -10.5, .9, 1.35);
      merged(recoil, [...Array(16)].map((_, i) => at(cyl(.06, .1, 'x', 6), -10.48, -1.2 + (i % 4) * .8, -1.2 + Math.floor(i / 4) * .8)), iron);
      // shell (7.1 t AP shell, 80 cm × ±3.6 m) for loading shots
      const shell = new THREE.Group(); { const sm = std('#6e6447', .5, .25), pr = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pr.push(new THREE.Vector2(.4 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, a - .55) / .45, 2))), a * 1.6)); }
        const nose = new THREE.LatheGeometry(pr, 24); nose.rotateZ(-Math.PI / 2); add(shell, cyl(.4, 2, 'x', 24), sm, -1, 0, 0); add(shell, nose, sm); add(shell, cyl(.41, .14, 'x', 24), brass, -1.6, 0, 0); add(shell, cyl(.41, .1, 'x', 24), brass, -.3, 0, 0); }
      shell.position.set(-14.5, DY + .7, 0); g.add(shell);
      root.userData = { barrel: bp, recoil, shell, inner: g, muzzleX: 24, deckY: DY + .25, deckX0: -23.5, deckX1: -13.6, trunnion: V(TX, TY, 0) }; return root;
    }

    function railGunV1(o = {}) {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(o.scale ?? .2); root.add(g);
      const P = painted(o.color || '#5e6252', .7), dk = std('#2e2f2a', .6, .15), st = std('#6a6a64', .45, .25), wh = std('#2a2a28', .5, .3);
      // 4 rails (two parallel tracks) + sleepers
      merged(g, [-4.3, -2.86, 2.86, 4.3].map(z => at(new THREE.BoxGeometry(70, .18, .08), 0, .1, z)), st); merged(g, [...Array(50)].map((_, i) => at(new THREE.BoxGeometry(.25, .14, 10), -35 + i * 1.4, 0, 0)), painted('#4a3a2a'));
      // 4 bogie groups (each straddling one rail pair) with 5 axles each
      [[-17, -1], [-5, -1], [5, 1], [17, 1]].forEach(([x]) => [-3.58, 3.58].forEach(z => { add(g, new THREE.BoxGeometry(10, 1.4, 2.2), dk, x, 1.4, z); merged(g, [...Array(5)].map((_, i) => at(cyl(.5, 1.8, 'z', 14), x - 4 + i * 2, .6, z)), wh); }));
      // girder carriage
      add(g, new THREE.BoxGeometry(44, 3.2, 7), P, 0, 3.6, 0); add(g, new THREE.BoxGeometry(18, 5.5, 7.2), P, -2, 7.4, 0);
      merged(g, [-1, 1].flatMap(k => [...Array(12)].map((_, i) => at(new THREE.BoxGeometry(.3, 2.8, .2), -20 + i * 3.6, 3.6, k * 3.55))), dk);
      // barrel on trunnion
      const bp = new THREE.Group(); bp.position.set(-2, 9.6, 0); g.add(bp); const recoil = new THREE.Group(); bp.add(recoil);
      add(recoil, cyl(1.15, 32.5, 'x', 24, .95), st, 16, 0, 0); add(recoil, cyl(1.45, 6, 'x', 24), dk, 2, 0, 0); add(recoil, new THREE.BoxGeometry(5, 2.8, 3.2), dk, -2.4, 0, 0); add(recoil, cyl(.45, 1, 'x', 16), std('#0e0e0e', .9), 32.4, 0, 0);
      merged(recoil, [...Array(6)].map((_, i) => at(cyl(1.2 - i * .03, .25, 'x', 24), 6 + i * 4.5, 0, 0)), dk);
      // rear loading platform with stairs + shell hoist
      add(g, new THREE.BoxGeometry(8, .3, 9), P, -18, 9, 0); merged(g, [...Array(10)].map((_, i) => at(new THREE.BoxGeometry(.8, .12, 1.2), -22 - i * .5, 1 + i * .8, 4)), dk);
      const shell = new THREE.Group(); add(shell, cyl(.4, 3.6, 'x', 18), std('#7a6a3a', .5, .3)); add(shell, new THREE.ConeGeometry(.4, 1.2, 18).rotateZ(-Math.PI / 2), std('#7a6a3a', .5, .3), 2.4, 0, 0); shell.position.set(-14, 10, 0); g.add(shell);
      root.userData = { barrel: bp, recoil, shell, inner: g }; return root;
    }
    /* ---------------- Bushnell's Turtle (1775): oak shell ~2.3 m tall, brass conning tower, hand-cranked forward & vertical screws, rudder+tiller, auger on top, powder magazine ---------------- */
    /* ---------------- Bushnell's Turtle (1775), rebuilt 1:1 ----------------
       data (Bushnell / Gale letters, replicas at Gosport & Connecticut River Museum): ≤ 7.5 ft (2.3 m) stem to rudder,
       ≤ 6 ft (1.83 m) high, beam ≈ 0.9 m. Two "tortoise shells" of oak staves, tarred, bound with iron hoops; brass
       conning tower with six small glass ports and a hinged cap; two snorkel air pipes with float valves; glass depth
       gauge; forward horizontal paddle ("windmill") propeller and top vertical propeller, both hand-cranked; rudder +
       tiller; auger (wood screw) on top tied by rope to the oak powder magazine on the back; lead ballast keel.
       x = forward, y up (bottom of ballast = 0). API: userData {screwF, screwV, drill, mag, drillY, drillTop}. */
    function turtleSub(o = {}) {
      const g = new THREE.Group(), oak = std('#6e4c2c', .72), oakD = std('#4a321e', .8), tar = std('#231a14', .85), iron = std('#2c2a28', .55, .3), brass = std('#b8913a', .32, .65),
        glassM = std('#9cc4d8', .08, .1, { transparent: true, opacity: .75 }), lead = std('#55575a', .5, .4), rope = std('#a08a5a', .9), cork = std('#c8a070', .8);
      const SX = .86, SZ = .5, Y0 = .14, H = 1.5;                                       // hull: lathe radius .9 → 1.55 m long, .9 m beam
      const R = y => { const k = (y - Y0) / H; return .92 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, k * .97 + .015))), .62) * (1 - .12 * k); };
      const pr = []; for (let i = 0; i <= 22; i++) { const y = Y0 + H * i / 22; pr.push(new THREE.Vector2(Math.max(.02, R(y)), y)); }
      const hull = new THREE.LatheGeometry(pr, 32); hull.scale(SX, 1, SZ); add(g, hull, oak);
      // staves (raised seams along the meridians) + tarred seam at the joint of the two shells
      const sv = []; for (let a = 0; a < 24; a++) { const th = a / 24 * Math.PI * 2, pts = []; for (let i = 1; i < 22; i++) { const y = Y0 + H * i / 22, r = R(y) + .006; pts.push(V(Math.cos(th) * r * SX, y, Math.sin(th) * r * SZ)); }
        sv.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, .008, 3, false)); }
      merged(g, sv, oakD, false).userData.noclip = 1;
      { const pts = []; for (let i = 0; i <= 40; i++) { const y = Y0 + H * i / 40; pts.push(V(0, y, R(y) * SZ + .01)); } const back = pts.map(p => V(0, p.y, -p.z)); merged(g, [new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .025, 4), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(back), 40, .025, 4)], tar, false); }
      // iron hoops with bolt heads
      const hoops = [], bolts = []; [.42, .78, 1.12, 1.42].forEach(y => { const r = R(y) + .012; const tg = new THREE.TorusGeometry(r, .018, 5, 40).rotateX(Math.PI / 2); tg.scale(SX, 1, SZ); hoops.push(at(tg, 0, y, 0));
        for (let a = 0; a < 14; a++) { const th = a / 14 * Math.PI * 2; bolts.push(at(new THREE.SphereGeometry(.014, 5, 4), Math.cos(th) * r * SX, y, Math.sin(th) * (r * SZ + .01))); } });
      merged(g, hoops, iron); merged(g, bolts, iron, false);
      // lead ballast keel (fixed + detachable block) and pump outlet
      add(g, prof([[-.3, 0], [-.36, .16], [.36, .16], [.3, 0]], .3, .05), lead, 0, 0, 0); add(g, new THREE.BoxGeometry(.32, .09, .22), lead, -.05, -.03, 0); add(g, cyl(.025, .12, 'x', 8), brass, -.66, .32, 0);
      // conning tower: brass ring with six ports + hinged cap
      const TY = Y0 + H - .05; add(g, cyl(.27, .24, 'y', 22, .29), brass, 0, TY + .1, 0); add(g, new THREE.TorusGeometry(.29, .02, 6, 22).rotateX(Math.PI / 2), brass, 0, TY, 0);
      merged(g, [...Array(6)].map((_, i) => { const a = i / 6 * Math.PI * 2; const c = cyl(.045, .03, 'x', 12); c.rotateY(-a); return at(c, Math.cos(a) * .275, TY + .11, Math.sin(a) * .275); }), glassM, false);
      merged(g, [...Array(6)].map((_, i) => { const a = i / 6 * Math.PI * 2; const c = new THREE.TorusGeometry(.05, .008, 4, 12); c.rotateY(Math.PI / 2 - a); return at(c, Math.cos(a) * .285, TY + .11, Math.sin(a) * .285); }), brass, false);
      add(g, new THREE.SphereGeometry(.28, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), brass, 0, TY + .15, 0); add(g, cyl(.03, .1, 'z', 8), brass, -.27, TY + .24, 0); add(g, cyl(.04, .08, 'y', 8), brass, 0, TY + .44, 0);
      // snorkel air pipes (bent, with ball valves) + glass depth gauge
      [-1, 1].forEach(k => { const c = new THREE.CatmullRomCurve3([V(-.12, TY + .3, k * .1), V(-.12, TY + .56, k * .1), V(-.2, TY + .66, k * .1), V(-.3, TY + .62, k * .1)]); add(g, new THREE.TubeGeometry(c, 12, .02, 6), brass); add(g, new THREE.SphereGeometry(.035, 8, 6), cork, -.31, TY + .6, k * .1); });
      add(g, cyl(.018, .42, 'y', 8), glassM, .16, TY + .5, -.14); add(g, cyl(.012, .05, 'y', 6), cork, .16, TY + .44, -.14);
      // forward propeller: crank shaft through the bow, two flat "windmill" paddles
      const scF = new THREE.Group(); scF.position.set(.86 * SX + .06, Y0 + H * .46, 0); g.add(scF); add(scF, cyl(.02, .32, 'x', 8), iron, -.12, 0, 0); add(scF, cyl(.04, .05, 'x', 10), brass);
      [0, 1].forEach(k => { const b = add(scF, plate([[-.03, .04], [.03, .04], [.07, .27], [-.07, .27]], .012, .004), iron, .04, 0, 0); b.rotation.set(k * Math.PI, Math.PI / 2, 0); b.rotation.x += k ? 0 : 0; b.rotation.z = .35; b.rotateOnAxis(V(1, 0, 0), k * Math.PI); });
      // top vertical propeller (ascent / descent)
      const scV = new THREE.Group(); scV.position.set(.24, TY + .1, .16); g.add(scV); add(scV, cyl(.016, .32, 'y', 6), iron, 0, .12, 0);
      [0, 1].forEach(k => { const b = add(scV, plate([[.03, -.025], [.18, -.04], [.18, .04], [.03, .025]], .01, .003), iron, 0, .28, 0); b.rotation.set(Math.PI / 2 - .35, k * Math.PI, 0); });
      // rudder + tiller (stern)
      add(g, plate([[0, -.3], [-.32, -.24], [-.36, .26], [0, .3]], .04, .01), oakD, -.86 * SX - .02, Y0 + H * .45, 0); merged(g, [rodGeo(V(-.66, Y0 + H * .46, 0), V(-.85, Y0 + H * .46, 0), .018, 6), at(new THREE.BoxGeometry(.05, .04, .04), -.74, Y0 + H * .46, 0)], iron);
      // auger (wood screw) on top: helix around a shaft, with crank coupling
      const drill = new THREE.Group(); const DY = TY + .32; drill.position.set(.2, DY, -.12); g.add(drill); add(drill, cyl(.02, .38, 'y', 8), iron, 0, .19, 0);
      const hel = []; for (let i = 0; i <= 40; i++) { const q = i / 40; hel.push(V(Math.cos(q * Math.PI * 8) * .035 * (1 - q * .7), .2 + q * .2, Math.sin(q * Math.PI * 8) * .035 * (1 - q * .7))); } add(drill, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hel), 60, .008, 4), iron);
      add(drill, new THREE.ConeGeometry(.012, .05, 6), iron, 0, .43, 0); add(drill, cyl(.035, .05, 'y', 10), brass, 0, .02, 0);
      // powder magazine (oak keg) on the back, rope to the auger
      const mag = new THREE.Group(); mag.position.set(-.55, Y0 + H * .8, 0); g.add(mag); const kp = []; for (let i = 0; i <= 10; i++) { const q = i / 10; kp.push(new THREE.Vector2(.17 + .04 * Math.sin(q * Math.PI), q * .5 - .25)); }
      const keg = new THREE.LatheGeometry(kp, 16); keg.rotateZ(Math.PI / 2); add(mag, keg, oak); merged(mag, [-.2, 0, .2].map(x => at(new THREE.TorusGeometry(.19, .01, 4, 16).rotateY(Math.PI / 2), x, 0, 0)), iron); mag.rotation.z = -.35;
      add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.42, Y0 + H * .9, 0), V(-.15, TY + .28, -.05), V(.2, DY + .05, -.12)]), 16, .007, 4), rope);
      g.userData = { screwF: scF, screwV: scV, drill, mag, drillY: DY, drillTop: DY + .46, hullTop: TY + .5 }; return g;
    }
    function turtleSubV1(o = {}) {
      const g = new THREE.Group(), oak = new THREE.MeshStandardMaterial({ map: oliveTex, color: '#7a5634', roughness: .75 }), iron = std('#2c2a28', .6, .3), brass = std('#b8913a', .35, .6), gl = std('#9cc4d8', .1, .1, { transparent: true, opacity: .7 }), tar = std('#3a2c20', .8);
      const pr = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; pr.push(new THREE.Vector2(Math.sin(a) * .9 * (1 - .15 * Math.cos(a)), -Math.cos(a) * 1.15)); }
      const sh = new THREE.LatheGeometry(pr, 22); sh.scale(1, 1, .7); add(g, sh, oak, 0, 1.15, 0);
      merged(g, [-.6, -.1, .4, .8].map(y => { const r = Math.sqrt(Math.max(.05, 1 - Math.pow(y / 1.15, 2))) * .9; return at(new THREE.TorusGeometry(r, .03, 6, 26).rotateX(Math.PI / 2).scale(1, 1, .7), 0, 1.15 + y, 0); }), iron);
      add(g, cyl(.32, .35, 'y', 18), brass, 0, 2.38, 0); add(g, new THREE.SphereGeometry(.33, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), brass, 0, 2.55, 0);
      merged(g, [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return at(new THREE.SphereGeometry(.055, 8, 6), Math.cos(a) * .3, 2.4, Math.sin(a) * .3); }), gl);
      const scF = new THREE.Group(); scF.position.set(.95, 1.35, 0); g.add(scF); add(scF, cyl(.025, .3, 'x', 6), iron, -.1, 0, 0); [0, 1].forEach(k => { const b = add(scF, new THREE.BoxGeometry(.03, .45, .12), iron, .05, 0, 0); b.rotation.x = k * Math.PI / 2; b.rotation.y = .5; });
      const scV = new THREE.Group(); scV.position.set(.35, 2.55, .25); g.add(scV); add(scV, cyl(.02, .25, 'y', 6), iron); [0, 1].forEach(k => { const b = add(scV, new THREE.BoxGeometry(.32, .03, .09), iron, 0, .12, 0); b.rotation.y = k * Math.PI / 2; b.rotation.x = .5; });
      add(g, new THREE.BoxGeometry(.06, .7, .45), oak, -.98, 1.2, 0); add(g, cyl(.02, .6, 'x', 6), iron, -.75, 1.6, 0);
      const drill = new THREE.Group(); drill.position.set(.1, 2.75, 0); g.add(drill); add(drill, cyl(.025, .5, 'y', 8), iron, 0, .25, 0); add(drill, new THREE.ConeGeometry(.04, .14, 8), iron, 0, .56, 0);
      const mag = add(g, new THREE.CapsuleGeometry(.28, .35, 4, 12), tar, -.7, 2.05, 0); mag.rotation.z = Math.PI / 2;
      add(g, new THREE.BoxGeometry(.5, .2, .4), std('#4a4a4a', .5, .4), 0, .12, 0);
      g.userData = { screwF: scF, screwV: scV, drill, mag }; return g;
    }
    /* ---------------- WWII searchlight (60-inch) on a cruciform trailer: userData.head (aim), .beam (additive cone, FX layer, scale y = length) ---------------- */
    /* ---------------- 60-inch AA searchlight (Sperry M1941 type), 1:1 ----------------
       data: 60-in (1.52 m) parabolic mirror, carbon-arc lamp, 800 million candlepower; drum ≈ 1.75 m Ø × 1.8 m on a U-fork
       turntable, carried on a 4-wheel trailer with levelling jacks. Front door of vertical glass strips, rear arc-housing,
       ventilator chimney on top, carrying handles, elevation scale. API kept: userData {fork (yaw), head (elev rot.z), beam}. */
    function searchlight() { const g = new THREE.Group(), P = painted('#5e6448'), PD = painted('#4a4f38'), dk = std('#26282a', .6), steelL = std('#8a8c86', .45, .3), tyre = std('#1e1e1e', .92),
        lens = std('#fff6d8', .15, 0, { emissive: '#ffe9b0', emissiveIntensity: 1.3 }), strip = std('#cfd6da', .1, .2, { transparent: true, opacity: .55 });
      // trailer: frame, two axles with small wheels, drawbar, four levelling jacks
      merged(g, [at(new THREE.BoxGeometry(2.6, .14, .14), 0, .5, -.75), at(new THREE.BoxGeometry(2.6, .14, .14), 0, .5, .75), at(new THREE.BoxGeometry(.14, .14, 1.6), -1.2, .5, 0), at(new THREE.BoxGeometry(.14, .14, 1.6), 1.2, .5, 0), at(new THREE.BoxGeometry(1.6, .1, 1.6), 0, .58, 0)], PD);
      [-1, 1].forEach(a => [-1, 1].forEach(k => { const w = add(g, cyl(.28, .16, 'z', 18), tyre, a * .95, .28, k * .98); add(g, cyl(.15, .17, 'z', 14), P, a * .95, .28, k * .98); add(g, rodGeo(V(a * 1.25, .55, k * .8), V(a * 1.35, .06, k * .9), .04, 6), steelL); add(g, cyl(.12, .04, 'y', 12), dk, a * 1.35, .03, k * .9); }));
      add(g, rodGeo(V(1.3, .5, 0), V(2.4, .45, 0), .05, 6), PD); add(g, new THREE.TorusGeometry(.08, .02, 6, 12), dk, 2.45, .45, 0);
      // turntable + U-fork with trunnion bosses and elevation scale arc
      add(g, cyl(.5, .14, 'y', 24), dk, 0, .7, 0);
      const fork = new THREE.Group(); fork.position.y = .78; g.add(fork); add(fork, cyl(.45, .22, 'y', 22), P, 0, .1, 0);
      [-1, 1].forEach(k => { add(fork, prof([[-.32, 0], [-.18, 1.3], [.18, 1.3], [.32, 0]], .12, .03), P, 0, .15, k * 1.0); add(fork, cyl(.16, .1, 'z', 16), dk, 0, 1.35, k * 1.08); });
      add(fork, new THREE.TorusGeometry(.55, .025, 4, 20, Math.PI * .7), steelL, 0, 1.35, 1.12).rotation.z = -.2; add(fork, new THREE.BoxGeometry(.35, .3, .25), PD, .15, .45, -.95); add(fork, cyl(.1, .06, 'x', 12), steelL, .35, .45, -.95);
      // drum (axis = +x), front door with glass strips, rear arc housing, chimney, handles
      const head = new THREE.Group(); head.position.y = 1.35; fork.add(head);
      add(head, cyl(.88, 1.6, 'x', 32), P); merged(head, [-.7, -.2, .3, .72].map(x => at(new THREE.TorusGeometry(.885, .025, 4, 32).rotateY(Math.PI / 2), x, 0, 0)), PD);
      add(head, cyl(.84, .05, 'x', 32), lens, .79, 0, 0); merged(head, [...Array(15)].map((_, i) => at(new THREE.BoxGeometry(.02, Math.sqrt(Math.max(0, .84 * .84 - Math.pow(-.78 + i * .112, 2))) * 2, .1), .83, 0, -.78 + i * .112)), strip, false);
      add(head, new THREE.TorusGeometry(.86, .045, 6, 32).rotateY(Math.PI / 2), dk, .83, 0, 0); merged(head, [...Array(8)].map((_, i) => { const a = i / 8 * Math.PI * 2; return at(new THREE.BoxGeometry(.06, .08, .06), .86, Math.cos(a) * .88, Math.sin(a) * .88); }), steelL);
      add(head, cyl(.88, .5, 'x', 32, .55), PD, -1.05, 0, 0); add(head, cyl(.5, .3, 'x', 24), dk, -1.42, 0, 0); add(head, new THREE.BoxGeometry(.4, .5, .5), PD, -1.2, -.6, 0);
      add(head, cyl(.17, .5, 'y', 14), P, -.4, 1.05, 0); add(head, cyl(.26, .08, 'y', 14), PD, -.4, 1.33, 0); add(head, cyl(.12, .3, 'y', 12), P, .3, .98, 0);
      merged(head, [-1, 1].flatMap(k => [rodGeo(V(.2, .5, k * .9), V(.2, .35, k * 1.02), .025, 5), rodGeo(V(-.5, .5, k * .9), V(-.5, .35, k * 1.02), .025, 5), rodGeo(V(.2, .35, k * 1.02), V(-.5, .35, k * 1.02), .025, 5)]), steelL);
      const bm = new THREE.Mesh(new THREE.CylinderGeometry(.7, 6, 1, 20, 1, true).translate(0, .5, 0).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff1c8', transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      bm.position.x = .85; if (L_FX != null) bm.layers.set(L_FX); head.add(bm); g.userData = { fork, head, beam: bm }; return g; }
    /* ---------------- 3-inch AA gun M3 on mount M2A2 (US Coast Artillery, 1942), 1:1 ----------------
       data: 76.2 mm L/50 tube (3.81 m), cruciform base of four outriggers with screw levelling jacks, central pedestal,
       traversing carriage with two layer seats + handwheels, sight on the left, fuze setter on the right, recoil cylinders
       above/below the cradle, spring equilibrators. Olive drab. API kept: userData {yaw, barrel (elev rot.z, recoil = position.x), muzzle}. */
    function aaGun() { const g = new THREE.Group(), P = painted('#6a6c4a'), PD = painted('#545638'), dk = std('#2a2b26', .6, .2), st = std('#5a5a54', .45, .3), seatM = std('#2c2a26', .8);
      // cruciform outriggers (tapered box girders) with jack screws + round feet
      [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + .785, arm = prof([[0, 0], [0, .42], [.6, .42], [3.1, .22], [3.1, 0]], .32, .03); arm.rotateY(-a); add(g, arm, P, 0, .12, 0);
        const ex = Math.cos(a) * 3.05, ez = Math.sin(a) * 3.05; add(g, cyl(.05, .55, 'y', 8), st, ex, .28, ez); add(g, cyl(.24, .05, 'y', 16), dk, ex, .025, ez); add(g, new THREE.TorusGeometry(.1, .02, 4, 10).rotateX(Math.PI / 2), st, ex, .58, ez);
        merged(g, [...Array(5)].map((_, j) => at(cyl(.025, .03, 'y', 6), Math.cos(a) * (.8 + j * .45), .56 - j * .035, Math.sin(a) * (.8 + j * .45))), st); });
      add(g, cyl(.8, .5, 'y', 20), PD, 0, .37, 0); add(g, cyl(.55, .35, 'y', 18), P, 0, .78, 0);
      // traversing carriage
      const yaw = new THREE.Group(); yaw.position.y = .95; g.add(yaw); add(yaw, cyl(.62, .18, 'y', 20), dk, 0, .05, 0);
      [-1, 1].forEach(k => { add(yaw, prof([[-.55, 0], [-.35, 1.0], [.35, 1.0], [.55, 0]], .1, .02), P, 0, .12, k * .32);
        // layer seats on arms + handwheels
        add(yaw, rodGeo(V(-.2, .25, k * .4), V(-.55, .55, k * 1.1), .04, 6), st); add(yaw, new THREE.BoxGeometry(.36, .06, .32), seatM, -.6, .58, k * 1.15); add(yaw, new THREE.BoxGeometry(.06, .3, .3), seatM, -.78, .73, k * 1.15);
        add(yaw, new THREE.TorusGeometry(.16, .018, 6, 16), st, -.12, .85, k * .72).rotation.y = Math.PI / 2; add(yaw, cyl(.02, .3, 'z', 6), st, -.12, .85, k * .58); });
      add(yaw, new THREE.BoxGeometry(.35, .3, .2), dk, .15, 1.15, .55); add(yaw, cyl(.05, .45, 'x', 10), st, .2, 1.36, .55); add(yaw, cyl(.07, .05, 'x', 10), std('#7aa8c0', .1, .2), .44, 1.36, .55);
      add(yaw, new THREE.BoxGeometry(.4, .45, .35), PD, -.25, .6, -.85); add(yaw, cyl(.09, .2, 'y', 10), st, -.25, .92, -.85);
      // cradle + tube + recoil cylinders + equilibrators (elevating group; pivot = trunnion)
      const bar = new THREE.Group(); bar.position.set(0, 2.05, 0); yaw.add(bar); bar.rotation.z = .9;
      const tube = new THREE.LatheGeometry([[0, .095], [.6, .095], [.62, .085], [3.0, .07], [3.81, .065], [3.81, .02]].map(([x, r]) => new THREE.Vector2(r, x)), 16); tube.rotateZ(-Math.PI / 2); add(bar, tube, dk, -.6, 0, 0);
      add(bar, cyl(.045, .15, 'x', 10), std('#0a0a0a', .9), 3.15, 0, 0); add(bar, cyl(.18, 1.5, 'x', 14), P, -.1, 0, 0);
      merged(bar, [at(cyl(.08, 1.4, 'x', 10), -.1, .22, 0), at(cyl(.08, 1.4, 'x', 10), -.1, -.22, 0), at(new THREE.BoxGeometry(.5, .34, .3), -.9, 0, 0), at(new THREE.BoxGeometry(.7, .08, .22), -1.2, -.08, 0)], PD);
      merged(bar, [-1, 1].map(k => rodGeo(V(.2, 0, k * .2), V(-.5, -.55, k * .28), .05, 8)), st);
      g.userData = { yaw, barrel: bar, muzzle: V(3.2, 0, 0) }; return g; }
    function searchlightV1() { const g = new THREE.Group(), P = painted('#5e6448'), dk = std('#26282a', .6), lens = std('#fff6d8', .2, 0, { emissive: '#ffe9b0', emissiveIntensity: 1.2 });
      merged(g, [0, 1].map(k => at(new THREE.BoxGeometry(2.6, .14, .22).rotateY(k * Math.PI / 2), 0, .2, 0)), dk); add(g, cyl(.25, .9, 'y', 10), P, 0, .65, 0);
      const fork = new THREE.Group(); fork.position.y = 1.15; g.add(fork); [-1, 1].forEach(k => add(fork, new THREE.BoxGeometry(.1, .9, .1), P, 0, .3, k * .85));
      const head = new THREE.Group(); head.position.y = .65; fork.add(head); add(head, cyl(.78, 1.1, 'x', 20), P); add(head, cyl(.74, .04, 'x', 20), lens, .56, 0, 0); add(head, cyl(.3, .4, 'x', 10), dk, -.7, 0, 0);
      const bm = new THREE.Mesh(new THREE.CylinderGeometry(.7, 6, 1, 20, 1, true).translate(0, .5, 0).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff1c8', transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      bm.position.x = .6; if (L_FX != null) bm.layers.set(L_FX); head.add(bm); g.userData = { fork, head, beam: bm }; return g; }
    /* ---------------- 3-inch anti-aircraft gun on cruciform mount. userData.barrel (elevate rotation.z), .yaw ---------------- */
    function aaGunV1() { const g = new THREE.Group(), P = painted('#6a6c4a'), dk = std('#2a2b26', .6, .2);
      merged(g, [0, 1].map(k => at(new THREE.BoxGeometry(5, .25, .35).rotateY(k * Math.PI / 2 + .78), 0, .25, 0)), P); merged(g, [[2.5, 0], [-2.5, 0], [0, 2.5], [0, -2.5]].map(([x, z]) => at(cyl(.25, .1, 'y', 10), x * .7 - z * .7, .1, x * .7 + z * .7)), dk);
      const yaw = new THREE.Group(); yaw.position.y = .5; g.add(yaw); add(yaw, cyl(.6, .7, 'y', 14), P, 0, .3, 0); [-1, 1].forEach(k => add(yaw, new THREE.BoxGeometry(.8, 1.2, .12), P, 0, .9, k * .45)); add(yaw, new THREE.BoxGeometry(1.2, .1, 1.6), dk, -.6, .7, 0);
      const bar = new THREE.Group(); bar.position.set(0, 1.4, 0); yaw.add(bar); add(bar, cyl(.08, 5.2, 'x', 10), dk, 2, 0, 0); add(bar, cyl(.2, 1.8, 'x', 10), P, 0, 0, 0); add(bar, new THREE.BoxGeometry(1, .5, .5), dk, -.9, 0, 0);
      bar.rotation.z = .9; g.userData = { yaw, barrel: bar, muzzle: V(4.6, 0, 0) }; return g; }
    /* ---------------- trawl-wire cutter (Icelandic "klippur"): twin-hooked grapnel with shear blades, towed on a wire ---------------- */
    function netCutter() { const g = new THREE.Group(), st = std('#5a5650', .45, .4), bl = std('#b8b2a8', .3, .5);
      add(g, cyl(.08, 1.2, 'x', 8), st); [-1, 1].forEach(k => { const h = new THREE.TorusGeometry(.4, .07, 6, 12, Math.PI * 1.1); h.rotateX(Math.PI / 2); const m = add(g, h, st, -.4, 0, k * .2); m.rotation.y = k > 0 ? 0 : Math.PI; add(g, new THREE.BoxGeometry(.6, .04, .12), bl, -.2, 0, k * .52).rotation.y = k * .6; });
      add(g, new THREE.TorusGeometry(.12, .03, 6, 10), st, .65, 0, 0); return g; }
    /* ---------------- radome tower (NATO air base) ---------------- */
    function radome() { const g = new THREE.Group(), w = std('#eceae4', .6), dk = std('#3a3c40', .6);
      merged(g, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => rodGeo(V(a * 2, 0, b * 2), V(a * 1.2, 8, b * 1.2), .12)), dk); add(g, new THREE.BoxGeometry(3.2, .3, 3.2), dk, 0, 8, 0);
      add(g, new THREE.IcosahedronGeometry(2.6, 2), std('#f2f0ea', .5, 0, { flatShading: true }), 0, 10.4, 0); return g; }
    /* ---------------- office desk with lamp, papers; used for remote-viewing session & archive scenes ---------------- */
    function desk(o = {}) { const g = new THREE.Group(), wd = std(o.wood || '#6a4a30', .6), dk = std('#2a2422', .6), pap = std('#f4efe2', .8);
      add(g, new THREE.BoxGeometry(1.6, .06, .8), wd, 0, .76, 0); merged(g, [[-.75, -.35], [.75, -.35], [-.75, .35], [.75, .35]].map(([x, z]) => at(new THREE.BoxGeometry(.06, .76, .06), x, .38, z)), wd);
      add(g, new THREE.BoxGeometry(.5, .5, .7), wd, .5, .5, 0); const lamp = new THREE.Group(); lamp.position.set(-.6, .79, -.25); g.add(lamp); add(lamp, cyl(.08, .03, 'y', 10), dk); add(lamp, cyl(.012, .38, 'y', 6), dk, 0, .2, 0); add(lamp, new THREE.ConeGeometry(.12, .14, 12, 1, true), std('#2f5a3a', .5, 0, { side: THREE.DoubleSide }), .05, .4, 0).rotation.z = -.6;
      add(lamp, new THREE.SphereGeometry(.03, 8, 6), std('#fff2c0', .3, 0, { emissive: '#ffe0a0' }), .08, .36, 0);
      merged(g, [0, 1, 2].map(i => at(new THREE.BoxGeometry(.21, .004, .3), -.1 + i * .05, .795 + i * .004, .05 - i * .02)), pap); g.userData = { lamp }; return g; }
    /* ---------------- generic steel periscope (above water) + torpedo ---------------- */
    function periscope() { const g = new THREE.Group(), st = std('#4a4e52', .5, .3); add(g, cyl(.09, 2.6, 'y', 10), st, 0, 1.3, 0); add(g, new THREE.BoxGeometry(.22, .2, .16), st, .03, 2.62, 0); add(g, new THREE.PlaneGeometry(.1, .08), std('#9cc4d8', .1, .2), .14, 2.64, 0).rotation.y = Math.PI / 2; return g; }
    /* ---------------- 53 cm Soviet steam-gas torpedo (53-39 / 53-51 family, Whiskey-class armament), 1:1 then ×0.67 ----------------
       Real: Ø 533 mm, length ≈ 7.45 m; ogive warhead with contact pistol, air-vessel mid-body with section bands, afterbody tapering
       into a cruciform tail with horizontal + vertical fins and rudders, two contra-rotating 4-blade propellers, guide stud on top.
       x = nose, scaled so the overall length (5 units) and API match the old prop. userData.props (spin them). */
    function torpedo() {
      const root = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(.67); root.add(g);
      const body = std('#9aa0a6', .34, .4), head = std('#7a3a2a', .5, .25), band = std('#3e4246', .45, .5), br = std('#b08a3e', .35, .6), dk = std('#1e2022', .6, .3);
      const R = .2665, X0 = -3.6, X1 = 3.85;
      const pf = [[0, X1], [.07, X1 - .03], [.15, X1 - .12], [.21, X1 - .28], [.25, X1 - .5], [R, X1 - .8], [R, -1.9], [.25, -2.5], [.2, -3.0], [.14, -3.35], [.1, X0 + .1], [.07, X0]];
      const lg = new THREE.LatheGeometry([...pf].reverse().map(([r, x]) => new THREE.Vector2(r, x)), 28); lg.rotateZ(-Math.PI / 2); add(g, lg, body);
      // warhead (first 1.6 m) in a separate colour, pistol + whiskers
      const wh = new THREE.LatheGeometry([...pf.slice(0, 6), [R, X1 - 1.6]].reverse().map(([r, x]) => new THREE.Vector2(r + .004, x)), 28); wh.rotateZ(-Math.PI / 2); add(g, wh, head);
      add(g, cyl(.04, .14, 'x', 10), br, X1 + .05, 0, 0); merged(g, [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 + Math.PI / 4; return rodGeo(V(X1 - .18, Math.cos(a) * .12, Math.sin(a) * .12), V(X1 + .12, Math.cos(a) * .2, Math.sin(a) * .2), .008, 4); }), br, false);
      // section bands, guide stud, lifting lugs, access plate
      merged(g, [X1 - 1.6, X1 - 1.65, 1.1, -.6, -1.9].map(x => new THREE.TorusGeometry(R + .004, .012, 4, 28).rotateY(Math.PI / 2).translate(x, 0, 0)), band, false);
      add(g, new THREE.BoxGeometry(.18, .07, .06), band, .4, R + .03, 0); merged(g, [-.8, 1.6].map(x => new THREE.TorusGeometry(.04, .012, 4, 10).translate(x, R + .03, 0)), band, false);
      add(g, new THREE.BoxGeometry(.5, .01, .2), std('#80868c', .4, .4), -.2, 0, R + .002).rotation.x = Math.PI / 2;
      // cruciform tail: fins + rudders
      merged(g, [0, 1, 2, 3].map(i => { const f = plate([[0, 0], [-.55, 0], [-.6, .28], [-.25, .28]], .02, .01); f.translate(0, .08, 0); f.rotateX(i * Math.PI / 2); return f.translate(-2.95, 0, 0); }), body);
      merged(g, [0, 1, 2, 3].map(i => new THREE.BoxGeometry(.14, .2, .02).translate(0, .26, 0).rotateX(i * Math.PI / 2).translate(-3.47, 0, 0)), band);
      // two contra-rotating 4-blade propellers
      const props = [-3.62, -3.78].map((x, j) => { const p = new THREE.Group(); p.position.set(x, 0, 0); g.add(p); add(p, cyl(.05, .1, 'x', 10), br);
        merged(p, [0, 1, 2, 3].map(i => { const b = new THREE.BoxGeometry(.04, .17, .07); b.translate(0, .1, 0); b.rotateY(j ? -.5 : .5); return b.rotateX(i * Math.PI / 2 + j * Math.PI / 4); }), br); return p; });
      add(g, cyl(.03, .3, 'x', 8), br, -3.75, 0, 0);
      root.userData.props = props; root.userData.prop = props[0]; return root;
    }
    function torpedoV1() { const g = new THREE.Group(), st = std('#6a6e70', .4, .4), br = std('#a8843a', .4, .5); add(g, cyl(.27, 5, 'x', 16), st); add(g, new THREE.SphereGeometry(.27, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(-Math.PI / 2), br, 2.5, 0, 0);
      add(g, new THREE.ConeGeometry(.27, .8, 16).rotateZ(Math.PI / 2), st, -2.9, 0, 0); const pr = new THREE.Group(); pr.position.x = -3.35; g.add(pr); [0, 1, 2].forEach(i => { const b = add(pr, new THREE.BoxGeometry(.03, .5, .1), br); b.rotation.x = i * Math.PI / 1.5; }); g.userData = { prop: pr }; return g; }
    /* ---------------- air-raid / factory siren on a pole ---------------- */
    function sirenPole() { const g = new THREE.Group(), P = std('#6a6c6a', .5, .3), dk = std('#2a2a2a', .6); add(g, cyl(.12, 7, 'y', 8, .16), painted('#6a5a4a'), 0, 3.5, 0);
      const h = new THREE.Group(); h.position.y = 7.1; g.add(h); add(h, cyl(.35, .5, 'y', 14), P); [0, 1, 2, 3].forEach(i => { const c = add(h, new THREE.ConeGeometry(.3, .7, 12, 1, true).rotateZ(-Math.PI / 2), std('#7a7c7a', .4, .3, { side: THREE.DoubleSide }), .55, 0, 0); c.parent.remove(c); const pv = new THREE.Group(); pv.rotation.y = i * Math.PI / 2; pv.add(c); h.add(pv); });
      add(h, new THREE.ConeGeometry(.4, .3, 14), dk, 0, .4, 0); g.userData = { head: h }; return g; }

    /* ---------------- V-2 (A4) 1:1 in metres, y = up, nozzle exit at y=0 (14.0 m long, Ø1.65 m, fin span 3.56 m). Generic test-paint checker, no insignia. ---------------- */
    function v2(o = {}) { const g = new THREE.Group();
      const pr = [[0, .6], [.25, .68], [1.2, .76], [2.6, .81], [4.2, .825], [8.2, .825], [9.6, .79], [10.9, .66], [12.1, .46], [13.1, .24], [13.7, .09], [14, 0]];
      const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d'); x.fillStyle = o.light || '#efece4'; x.fillRect(0, 0, 512, 512); x.fillStyle = o.dark || '#1d1c1b';
      x.fillRect(0, 0, 128, 512); x.fillRect(256, 0, 128, 512); x.fillStyle = o.light || '#efece4'; x.fillRect(0, 0, 128, 70); x.fillRect(256, 0, 128, 70); x.fillStyle = o.dark || '#1d1c1b'; x.fillRect(128, 0, 128, 70); x.fillRect(384, 0, 128, 70);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const body = new THREE.LatheGeometry(pr.map(([y, r]) => new THREE.Vector2(r, y)), 32); add(g, body, new THREE.MeshStandardMaterial({ map: tx, roughness: .55, metalness: .1 }));
      // panel rings + rivet lines
      merged(g, [2.6, 4.2, 6.2, 8.2, 9.6].map(y => at(new THREE.TorusGeometry(pr.find(p => p[0] >= y)[1] + .004, .012, 4, 32).rotateX(Math.PI / 2), 0, y, 0)), std('#5a5854', .5, .2), false);
      // 4 fins (root along the tail, swept trailing edge), with a rudder hinge line and antenna fairing on the tip
      const fs = new THREE.Shape(); fs.moveTo(.6, 3.3); fs.lineTo(.6, .15); fs.lineTo(1.78, -.18); fs.lineTo(1.78, .5); fs.lineTo(1.15, 2.1); fs.closePath();
      const fg = new THREE.ExtrudeGeometry(fs, { depth: .07, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }); fg.translate(0, 0, -.035);
      const finM = new THREE.MeshStandardMaterial({ color: o.dark || '#1d1c1b', roughness: .55 });
      for (let i = 0; i < 4; i++) { const f = mesh(fg.clone(), finM); f.rotation.y = i * Math.PI / 2 + Math.PI / 4; g.add(f);
        const tip = mesh(cyl(.05, 1.0, 'y', 8), std('#2a2a28', .5)); tip.position.set(Math.cos(-(i * Math.PI / 2 + Math.PI / 4)) * 1.8, .25, Math.sin(-(i * Math.PI / 2 + Math.PI / 4)) * 1.8); g.add(tip); }
      // nozzle + 4 graphite jet vanes
      add(g, new THREE.CylinderGeometry(.42, .55, .6, 20, 1, true), std('#3a3634', .6, .3, { side: THREE.DoubleSide }), 0, .1, 0);
      merged(g, [0, 1, 2, 3].map(i => { const b = new THREE.BoxGeometry(.04, .35, .22); b.translate(0, -.1, .25); b.rotateY(i * Math.PI / 2); return b; }), std('#222', .8));
      g.userData.h = 14; return g; }
    /* ---------------- Saturn V 1:1 in metres, y = up, engine bell exits at y=0 (≈110 m, Ø10.1 m). Generic: no flags, no lettering. ---------------- */
    function saturnV(o = {}) { const g = new THREE.Group(), white = '#f2f1ec', blk = '#1c1c1c';
      const paint = (rows) => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d'); x.fillStyle = white; x.fillRect(0, 0, 256, 512);
        rows.forEach(([v0, v1, q]) => { x.fillStyle = blk; const y0 = 512 * (1 - v1), h = 512 * (v1 - v0); if (q === 'all') x.fillRect(0, y0, 256, h); else { x.fillRect(0, y0, 64, h); x.fillRect(128, y0, 64, h); } });
        x.globalAlpha = .08; for (let i = 0; i < 40; i++) { x.fillStyle = '#000'; x.fillRect(0, i * 13, 256, 1); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: .45, metalness: .08 }); };
      const R = 5.05;
      const sec = (y0, y1, r0, r1, mat, seg = 40) => { const m = mesh(new THREE.CylinderGeometry(r1, r0, y1 - y0, seg, 1, true), mat); m.position.y = (y0 + y1) / 2; g.add(m); return m; };
      sec(5.8, 47.9, R, R, paint([[0, .3, 'q'], [.82, .9, 'q'], [.96, 1, 'all']]));            // S-IC: roll pattern low + forward skirt
      sec(47.9, 73.3, R, R, paint([[0, .06, 'all']]));                                           // S-II
      sec(73.3, 77.3, R, 3.3, paint([]));                                                         // interstage taper
      sec(77.3, 95, 3.3, 3.3, paint([[0, .45, 'q']]));                                            // S-IVB
      sec(95, 95.9, 3.3, 3.3, std('#d9d6cc', .5, .2));                                             // IU
      sec(95.9, 104.4, 3.3, 1.96, paint([]));                                                     // SLA
      sec(104.4, 108.8, 1.96, 1.96, std('#d8d8d4', .35, .5));                                      // SM
      const cm = mesh(new THREE.ConeGeometry(1.96, 3.5, 32), std('#e8e8e4', .3, .5)); cm.position.y = 110.55; g.add(cm);
      // launch escape tower: truss + motor + nose
      const tw = []; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4; tw.push(rodGeo(V(Math.cos(a) * .9, 112, Math.sin(a) * .9), V(Math.cos(a) * .25, 115, Math.sin(a) * .25), .05, 5)); } merged(g, tw, std('#d33a2a', .5));
      add(g, cyl(.32, 4.2, 'y', 14), std('#e8e8e4', .4, .3), 0, 117.1, 0); add(g, new THREE.ConeGeometry(.32, 1.4, 14), std('#e8e8e4', .4, .3), 0, 119.9, 0);
      // ring frames on every joint
      merged(g, [5.8, 26, 47.9, 73.3, 95, 95.9].map(y => at(new THREE.TorusGeometry(y > 77 ? 3.31 : R + .02, .07, 4, 40).rotateX(Math.PI / 2), 0, y, 0)), std('#a9a69e', .5, .3), false);
      // thrust structure skirt, 5 F-1 engines with fairings + 4 fins
      sec(4.2, 5.8, R + .15, R, std('#3a3936', .6, .3));
      const bell = new THREE.LatheGeometry([[0, 1.85], [1.2, 1.5], [3, 1.0], [4.6, .62], [5.6, .55]].map(([y, r]) => new THREE.Vector2(r, y)), 24); const bellM = std('#2e2c2a', .55, .45, { side: THREE.DoubleSide });
      const eng = []; [[0, 0], ...[0, 1, 2, 3].map(i => [Math.cos(i * Math.PI / 2 + Math.PI / 4) * 3.3, Math.sin(i * Math.PI / 2 + Math.PI / 4) * 3.3])].forEach(([x, z]) => { const b = bell.clone(); b.translate(x, -1.4, z); eng.push(b); });
      merged(g, eng, bellM); g.userData.nozzles = [[0, 0], ...[0, 1, 2, 3].map(i => [Math.cos(i * Math.PI / 2 + Math.PI / 4) * 3.3, Math.sin(i * Math.PI / 2 + Math.PI / 4) * 3.3])];
      const fair = [], fin = []; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, x = Math.cos(a) * 4.6, z = Math.sin(a) * 4.6;
        const f = new THREE.CylinderGeometry(1.25, 1.75, 9, 16); f.translate(x, 6, z); fair.push(f); const nose = new THREE.ConeGeometry(1.25, 2.2, 16); nose.translate(x, 11.6, z); fair.push(nose);
        const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(3.2, -.8); sh.lineTo(3.2, 1.8); sh.lineTo(0, 5.6); sh.closePath(); const fg = new THREE.ExtrudeGeometry(sh, { depth: .25, bevelEnabled: false }); fg.translate(0, 1.6, -.125); fg.rotateY(-a); fg.translate(Math.cos(a) * 5.6, 0, Math.sin(a) * 5.6); fin.push(fg); }
      merged(g, fair, std(white, .45, .08)); merged(g, fin, std(blk, .5));
      g.userData.h = 120.6; return g; }

    /* ---------------- Whiskey-class (Project 613) diesel submarine, 1:1 in metres: L 76.0, beam 6.3. x = bow, y = up, waterline ≈ y 0 when surfaced. Generic, no numbers. ---------------- */
    function whiskey(o = {}) { const g = new THREE.Group(), hullM = std(o.hull || '#3a3e40', .7, .2), deckM = std('#2a2c2c', .85), sailM = std(o.hull || '#3a3e40', .65, .2), red = std('#6a2a24', .8), dk = std('#151617', .7), bronze = std('#8a6a3a', .4, .5);
      const pr = [[-38, .05], [-36.5, .8], [-33, 1.7], [-27, 2.5], [-18, 2.95], [-6, 3.12], [10, 3.12], [22, 2.95], [29, 2.5], [34, 1.7], [36.8, .9], [38, .1]];
      const hull = new THREE.LatheGeometry(pr.map(([x, r]) => new THREE.Vector2(r, x)), 36); hull.rotateZ(-Math.PI / 2); hull.scale(1, .95, 1); hull.translate(0, -.6, 0);
      const hp = hull.attributes.position, hc = new Float32Array(hp.count * 3); for (let i = 0; i < hp.count; i++) { const y = hp.getY(i); const c = y < -1.1 ? [.55, .24, .2] : [1, 1, 1]; hc.set(c, i * 3); } hull.setAttribute('color', new THREE.BufferAttribute(hc, 3));
      add(g, hull, std('#ffffff', .7, .2, { vertexColors: true, map: oliveTex, color: o.hull || '#4a4e50' }));
      // free-flooding casing on top with limber holes
      const cs = new THREE.Shape(); cs.moveTo(-33, 0); cs.lineTo(35.5, 0); cs.lineTo(37.6, -.9); cs.lineTo(35, .7); cs.lineTo(-31, .7); cs.closePath();
      const cg = new THREE.ExtrudeGeometry(cs, { depth: 2.6, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 1 }); cg.translate(0, 1.95, -1.3); add(g, cg, deckM);
      merged(g, [...Array(60)].map((_, i) => at(new THREE.BoxGeometry(.5, .22, .05), -30 + i * 1.08, 2.15, 1.36)).concat([...Array(60)].map((_, i) => at(new THREE.BoxGeometry(.5, .22, .05), -30 + i * 1.08, 2.15, -1.36))), dk, false);
      // sail: streamlined fairing with the stepped forward bridge
      const sl = new THREE.Shape(); sl.moveTo(-6.5, 0); sl.lineTo(5.6, 0); sl.quadraticCurveTo(6.6, 0, 6.6, 1.2); sl.lineTo(6.4, 2.6); sl.lineTo(3.0, 2.8); sl.lineTo(2.6, 4.9); sl.lineTo(-3.4, 5.1); sl.quadraticCurveTo(-5.8, 4.6, -6.5, 2.4); sl.closePath();
      const sg = new THREE.ExtrudeGeometry(sl, { depth: 2.0, bevelEnabled: true, bevelSize: .25, bevelThickness: .25, bevelSegments: 3 }); sg.translate(0, 2.65, -1.0); add(g, sg, sailM);
      merged(g, [-2.6, -1.6, -.6, .4, 1.4].map(x => at(new THREE.BoxGeometry(.45, .3, .05), x, 7.2, 1.27)).concat([-2.6, -1.6, -.6, .4, 1.4].map(x => at(new THREE.BoxGeometry(.45, .3, .05), x, 7.2, -1.27))), dk, false);
      add(g, cyl(.18, 3.2, 'y', 10), steel, -1.6, 9.2, 0); add(g, cyl(.12, 2.4, 'y', 8), steel, .2, 8.8, 0); add(g, new THREE.BoxGeometry(.5, .5, .3), steelD, .2, 10.1, 0); add(g, cyl(.08, 1.6, 'y', 6), steel, -3.2, 8.6, 0);
      // bow planes, stern planes + rudder, twin props
      [-1, 1].forEach(k => { add(g, new THREE.BoxGeometry(2.2, .12, 2.4), hullM, 31.5, .6, k * 2.6); add(g, new THREE.BoxGeometry(2.6, .14, 3.2), hullM, -35.2, -.5, k * 2.4); });
      add(g, new THREE.BoxGeometry(2.4, 4.2, .16), hullM, -36.6, -.6, 0);
      const props = []; [-1, 1].forEach(k => { const pg = new THREE.Group(); pg.position.set(-37.8, -1.0, k * 1.6); g.add(pg); add(pg, cyl(.12, .6, 'x', 8), bronze); for (let i = 0; i < 4; i++) { const b = add(pg, new THREE.BoxGeometry(.06, .9, .32), bronze, 0, 0, 0); b.geometry.translate(0, .45, 0); b.rotation.x = i * Math.PI / 2; } add(g, cyl(.1, 3, 'x', 8), steelD, -36.4, -1.0, k * 1.6); props.push(pg); });
      // torpedo doors at the bow + anchor
      merged(g, [[.5, .5], [.5, -.5], [-.5, .5], [-.5, -.5]].map(([y, z]) => at(new THREE.CylinderGeometry(.3, .3, .06, 14).rotateZ(Math.PI / 2).rotateY(.35 * Math.sign(z)), 35.8, y - .6, z * 1.5)), dk, false);
      g.userData.props = props; g.userData.spin = a => props.forEach(p => p.rotation.x = a); return g; }

    /* ---------------- DC-9-32 airliner 1:1 in metres (L 36.4, span 28.5, fuselage Ø3.35), x = nose, y = up, wheels on y = 0. Generic livery (white + cheatline, no logo/name). o.dc10 → widebody with tail engine (scaled). ---------------- */
    function dc9(o = {}) { const g = new THREE.Group(), white = std('#eeeeea', .38, .12), line = std(o.line || '#8a2a22', .5), dk = std('#2a2c30', .6), win = std('#22303c', .2), metal = std('#a8acb0', .35, .5);
      const L = 36.4, R = 1.67, pf = [[-18.2, .05], [-17, .45], [-13, 1.25], [-9, 1.6], [-5, R], [11, R], [14.5, 1.55], [16.4, 1.15], [17.6, .7], [18.2, .1]];
      const fus = new THREE.LatheGeometry(pf.map(([x, r]) => new THREE.Vector2(r, x)), 32); fus.rotateZ(-Math.PI / 2); fus.translate(0, 3.05, 0); add(g, fus, white);
      merged(g, [-1, 1].map(k => at(new THREE.BoxGeometry(30, .32, .03), -1.4, 3.25, k * 1.665)), line, false);
      merged(g, [-1, 1].flatMap(k => [...Array(26)].map((_, i) => at(new THREE.BoxGeometry(.26, .34, .03), -12 + i * .95, 3.6, k * 1.66))), win, false);
      merged(g, [[16.6, 3.75, .35], [16.6, 3.75, -.35], [16.95, 3.65, 0]].map(([x, y, z]) => at(new THREE.BoxGeometry(.4, .25, .3), x, y, z)), win, false);
      add(g, new THREE.BoxGeometry(.9, 1.8, .05), dk, 13.6, 3.0, 1.67).name = 'door';
      // wings: low, swept ~24°, root chord 6, tip 1.3
      [-1, 1].forEach(k => { const w = plate([[3.6, 1.4], [-.6, 14.25], [-1.9, 14.25], [-2.6, 1.4]].map(([x, z]) => [x, z * k]), .32, .1); w.rotateX(Math.PI / 2); add(g, w, white, 0, 1.75, 0); });
      // rear-mounted twin engines on pylons
      const nac = new THREE.LatheGeometry([[0, .62], [.3, .74], [3.2, .72], [4.6, .5], [4.8, .38]].map(([x, r]) => new THREE.Vector2(r, x)), 20); nac.rotateZ(Math.PI / 2);
      [-1, 1].forEach(k => { add(g, nac.clone(), white, -8.5, 4.1, k * 2.75); add(g, new THREE.BoxGeometry(2.4, .3, 1.3), white, -10.5, 4.0, k * 2.05); add(g, cyl(.6, .05, 'x', 18), dk, -8.48, 4.1, k * 2.75); });
      // T-tail: swept fin + stabiliser on top
      const fin = plate([[-12.5, 0], [-15.8, 6.4], [-18.4, 6.4], [-17.6, 0]], .3, .08); add(g, fin, white, 0, 4.4, 0);
      [-1, 1].forEach(k => { const st = plate([[-15.4, .3], [-17.4, 5.6], [-18.6, 5.6], [-18.4, .3]].map(([x, z]) => [x, z * k]), .16, .05); st.rotateX(Math.PI / 2); add(g, st, white, 0, 10.75, 0); });
      // gear: nose + two mains
      const gr1 = merged(g, [[14.2, 0], [-1.2, 2.6], [-1.2, -2.6]].flatMap(([x, z]) => [at(cyl(.08, 1.9, 'y', 8), x, 1.05, z)]), metal);
      const gr2 = merged(g, [[14.2, .18], [14.2, -.18], [-1.2, 2.45], [-1.2, 2.85], [-1.2, -2.45], [-1.2, -2.85]].map(([x, z]) => at(cyl(.42, .28, 'z', 16), x, .42, z)), rubber);
      g.userData.gear = [gr1, gr2].filter(Boolean); g.userData.setGear = on => g.userData.gear.forEach(m => m.visible = on);
      if (o.dc10) { add(g, nac.clone().scale(1.2, 1.2, 1.2), white, -16.6, 7.6, 0); }
      g.userData.door = g.getObjectByName('door'); return g; }
    return { dog, helicopterV1, compactVanV1, torpedoV1, cruiser1896, cipherSculptureV1, u2V1, sr71V1, dc9, whiskey, v2, saturnV, gantryCrane, steamLoco, flatWagon, camoNet, warship, warshipV1, greatSeal, greatSealV1, ekranoplan, ekranoplanV1, tunnel, cableTap, railGun, railGunV1, turtleSub, turtleSubV1, searchlight, searchlightV1, aaGun, aaGunV1, netCutter, radome, desk, periscope, torpedo, sirenPole, dazzleTex, stealthJetV1, pelicanBomb, skinnerBox, shell25, ammoCrate, abbeyRuins, cargoShip, portCrane, container, pickup60s, pickup60sV1, pickupUS, kombi, compactVan, sr71, jetTanker, iceBlock, iceCarrier, iceCarrierV1, protoHut, gameBoard, silkMap, printPress, parcel, pentagonBld, watchtower, barbedFence, u2, airliner, suburbHouse, streetLamp, hangar, bat, batV1, batCanister, fuelTank, barracks, dentalChair, classicBuilding, loftGeo, plate, stealthJet, samMissile, samLauncher, radarVan, mainframe, shelter, parachute, cipherSculpture, archiveShelf, gavel, flag, galleon, galleonV1, nutmeg, nutmegV1, balance, dutchHouse, windmill, skyscraper, skyscraperV1, oldCannon, cashBlock, jumboJet, sedan30s, truck30s, lewisGun, homestead, windpump, wheatClump, drillShip, drillShipV1, trawler, trawlerV1, submarine, submarineV1, claw, clawV1, stiltHouse, tent, helicopter, patrolBoat, patrolBoatV1, loudspeaker, reelRecorder, palm, jungleTree, fern, wheel, plane, dozer, compressor, fieldGun, gun25pdr, emu, pigeon, chicken, frozenChicken, bear, bearV2, bearSoft, landingCraft, winch, beachHut, umbrella, deckChair, rodGeo, stripeTex };
  };
})(typeof window !== 'undefined' ? window : globalThis);
