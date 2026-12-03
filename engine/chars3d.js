/* =====================================================================
   YTChars3D — 3D "bean" characters (segmentzero-style look) for YT-Perang.
   Same API surface as the 2D cards so story.js code keeps working:
     const c = C3.char3D('host', 1.95);   // THREE.Group, feet at y=0, faces +z
     c.userData.pose({expr, talk, blink, look, armL:[a,b], armR:[a,b], handL, handR, bob, turn})
   - armL = viewer's left (local -x), armR = viewer's right (local +x); a: 0 = hanging, + = out/up; b: elbow bend.
   - expr: neutral grin happy smirk smug shock sad angry deadpan wink focus worried stern sleepy proud dizzy
   Face is a canvas decal on the front hemisphere of the head (eyes, brows, mouth, moustache).
   Everything is plain geometry + MeshStandardMaterial: lit by the scene, casts shadows, gets DOF/AO.
   ===================================================================== */
(function (root) {
  function make(THREE, YT) {
    const LOOKS = YT.LOOKS, INK = '#241726', SKIN = '#f4eee4';
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const matCache = {};
    const std = (c, r = .72, m = 0) => { const k = c + r + m; return matCache[k] || (matCache[k] = new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m })); };
    const inkM = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
    const limbM = std(INK, .6);
    // outline shell: copy of the geometry pushed out along its normals, drawn back-faces only
    function shell(geo, w) {
      const g = geo.clone(); const p = g.attributes.position, n = g.attributes.normal;
      for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * w, p.getY(i) + n.getY(i) * w, p.getZ(i) + n.getZ(i) * w);
      return g;
    }
    function part(parent, geo, mat, x = 0, y = 0, z = 0, outline = 0) {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
      if (outline) { const s = new THREE.Mesh(shell(geo, outline), inkM); m.add(s); }
      return m;
    }
    const cyl = (r, h, seg = 10) => new THREE.CylinderGeometry(r, r, h, seg);

    // ---------------- face decal ----------------
    // canvas 512x256 = 180° x 136.8° of the head sphere. Draw in "degree space":
    // x: degrees right of centre, y: degrees below the equator.
    const FX = 512 / 180, FY = 256 / 136.8, F0 = (90 - 21.6) * FY;
    function drawFace(g, L, s) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 512, 256);
      g.setTransform(FX, 0, 0, FY, 256, F0); g.lineCap = 'round'; g.lineJoin = 'round';
      const E = s.expr || 'neutral', lk = (s.look || 0) * 2.2, ink = INK;
      const ex = 15.5, ey = -3;
      const eye = (k) => {
        const x = k * ex + lk, y = ey;
        if (s.blink && E !== 'shock') { g.beginPath(); g.moveTo(x - 4.5, y + .5); g.quadraticCurveTo(x, y + 2.6, x + 4.5, y + .5); g.lineWidth = 2; g.strokeStyle = ink; g.stroke(); return; }
        if (E === 'shock') { g.beginPath(); g.ellipse(k * ex, y, 7.4, 8, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 1.3; g.strokeStyle = ink; g.stroke();
          g.beginPath(); g.arc(k * ex + lk * .7, y + .4, 2.8, 0, 7); g.fillStyle = ink; g.fill(); return; }
        if (E === 'happy' || E === 'proud' || (E === 'wink' && k > 0)) { g.beginPath(); g.moveTo(x - 4.5, y + 1.5); g.quadraticCurveTo(x, y - 3.5, x + 4.5, y + 1.5); g.lineWidth = 1.6; g.strokeStyle = ink; g.stroke(); return; }
        if (E === 'sleepy') { g.beginPath(); g.moveTo(x - 4.5, y + 1); g.lineTo(x + 4.5, y + 1); g.lineWidth = 1.5; g.strokeStyle = ink; g.stroke(); return; }
        if (E === 'dizzy') { g.beginPath(); for (let a = 0; a < 11; a += .35) { const r = a * .45; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 1; g.strokeStyle = ink; g.stroke(); return; }
        // dot eye with a white glint
        const sq = { focus: .55, smug: .6, deadpan: .55, stern: .7, angry: .75, smirk: .75 }[E] ?? 1;
        g.beginPath(); g.ellipse(x, y, 3.6, 5 * sq, 0, 0, 7); g.fillStyle = ink; g.fill();
        g.beginPath(); g.arc(x + 1.2, y - 1.7 * sq, 1.15, 0, 7); g.fillStyle = '#fff'; g.fill();
        // upper lid line for half-closed moods
        const lid = { deadpan: 1, smug: 1, focus: 1, stern: .8, sad: .7 }[E];
        if (lid) { g.beginPath(); g.moveTo(x - 4.2, y - 2.2 * sq + (E === 'sad' ? k * -1 : 0)); g.lineTo(x + 4.2, y - 2.2 * sq + (E === 'sad' ? k * 1 : 0)); g.lineWidth = 1.4; g.strokeStyle = ink; g.stroke(); }
      };
      eye(-1); eye(1);
      // brows
      const bc = L.browC || L.hair || ink, by = -13.5;
      const brow = { angry: [2.6, -1], stern: [1.6, -1], worried: [-2.4, 1], sad: [-2.6, 1], shock: [0, -3], smirk: [0, 0], focus: [1.4, 0] }[E] || [0, 0];
      [-1, 1].forEach(k => { let tilt = brow[0]; if (E === 'smirk' && k > 0) tilt = -2; const x = k * ex, y = by + brow[1] - (E === 'smirk' && k > 0 ? 2 : 0);
        g.beginPath(); g.moveTo(x - 5 * k * -1, y - tilt * .5 * -1); g.moveTo(x - 5, y + (k < 0 ? -tilt : tilt) * .5); g.lineTo(x + 5, y + (k < 0 ? tilt : -tilt) * .5);
        g.lineWidth = L.old ? 3.2 : 2.4; g.strokeStyle = bc; g.stroke(); });
      // mouth
      const my = 16, t = Math.max(0, Math.min(1, s.talk || 0));
      g.strokeStyle = ink; g.lineWidth = 1.5;
      const open = (w, h, y0 = my) => { g.beginPath(); g.ellipse(lk * .4, y0 + h * .35, w, Math.max(.6, h), 0, 0, 7); g.fillStyle = '#5a1e24'; g.fill(); g.lineWidth = 1.3; g.stroke();
        if (h > 2.4) { g.save(); g.clip(); g.beginPath(); g.ellipse(lk * .4, y0 + h * 1.05, w * .6, h * .45, 0, 0, 7); g.fillStyle = '#d0505a'; g.fill(); g.restore(); } };
      if (t > .05) open(5 + t * 3, 1.6 + t * 5.2);
      else if (E === 'shock') open(4.2, 5.2);
      else if (E === 'grin' || E === 'happy' || E === 'proud') { g.beginPath(); g.moveTo(-9 + lk * .4, my - 1); g.quadraticCurveTo(lk * .4, my + 11, 9 + lk * .4, my - 1); g.closePath(); g.fillStyle = '#5a1e24'; g.fill(); g.stroke();
        g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(-9 + lk * .4, my - 2, 18, 3); g.restore(); }
      else if (E === 'sad' || E === 'worried') { g.beginPath(); g.moveTo(-4.5, my + 2.5); g.quadraticCurveTo(0, my - 2, 4.5, my + 2.5); g.stroke(); }
      else if (E === 'angry' || E === 'stern' || E === 'deadpan' || E === 'focus') { g.beginPath(); g.moveTo(-4, my + .5); g.lineTo(4, my + .5); g.stroke(); }
      else if (E === 'smirk' || E === 'smug' || E === 'wink') { g.beginPath(); g.moveTo(-4.5, my + .8); g.quadraticCurveTo(1, my + 2.4, 5.5, my - 1.6); g.stroke(); }
      else { g.beginPath(); g.moveTo(-4, my); g.quadraticCurveTo(0, my + 3, 4, my); g.stroke(); }
      // moustache (handlebar for Opa)
      if (L.moustache) {
        g.fillStyle = L.moustache; g.strokeStyle = ink; g.lineWidth = 1;
        [-1, 1].forEach(k => { g.beginPath(); g.moveTo(0, my - 7); g.quadraticCurveTo(k * 8, my - 10.5, k * 13, my - 5);
          if (L.handlebar) { g.quadraticCurveTo(k * 18, my - 4, k * 17.5, my - 10); g.quadraticCurveTo(k * 20, my - 2, k * 12.5, my - 1.6); }
          g.quadraticCurveTo(k * 6, my - 2, 0, my - 4.2); g.closePath(); g.fill(); g.stroke(); });
      }
      // old-age cheek lines
      if (L.old) { g.strokeStyle = 'rgba(36,23,38,.45)'; g.lineWidth = .9; [-1, 1].forEach(k => { g.beginPath(); g.moveTo(k * 26, 2); g.quadraticCurveTo(k * 28, 7, k * 25, 12); g.stroke(); }); }
    }

    // ---------------- hats ----------------
    function hat(head, L, R) {
      const kind = L.hat, c0 = L.hatC ? L.hatC[0] : '#555', c1 = L.hatC ? L.hatC[1] : '#333';
      const grp = new THREE.Group(); head.add(grp);
      const O = R * .035;
      if (kind === 'beret') {
        const b = part(grp, new THREE.SphereGeometry(R * .98, 24, 12), std(c0, .85), R * .06, R * .66, -R * .06, O); b.scale.set(1.04, .34, 1.02); b.rotation.z = -.2;
        part(grp, new THREE.TorusGeometry(R * .86, R * .06, 8, 28), std(c1, .85), 0, R * .56, 0).rotation.x = Math.PI / 2;
        const badge = part(grp, new THREE.CylinderGeometry(R * .14, R * .14, R * .05, 16), std('#e3bf55', .35, .6), -R * .42, R * .66, R * .72, 0); badge.rotation.x = Math.PI / 2 - .5; badge.rotation.z = .3;
        for (let i = 0; i < (L.stars || 0); i++) { const s = part(grp, new THREE.OctahedronGeometry(R * .05, 0), std('#f2d266', .3, .6), -R * .15 + i * R * .16, R * .78, R * .6); s.scale.z = .4; }
      } else if (kind === 'peaked' || kind === 'whitecap') {
        part(grp, new THREE.CylinderGeometry(R * 1.02, R * .9, R * .42, 24), std(c0, .7), 0, R * .78, 0, O).scale.set(1, 1, 1.05);
        part(grp, new THREE.CylinderGeometry(R * .92, R * .92, R * .14, 24), std(kind === 'whitecap' ? '#1b1d23' : c1, .6), 0, R * .56, 0);
        const v = part(grp, new THREE.CylinderGeometry(R * .7, R * .7, R * .05, 20, 1, false, -Math.PI / 2, Math.PI), std('#1b1519', .35), 0, R * .5, R * .35, O * .6); v.rotation.x = .25;
        part(grp, new THREE.SphereGeometry(R * .09, 10, 6), std('#e3bf55', .35, .6), 0, R * .66, R * .9);
      } else if (kind === 'm1' || kind === 'tankhelmet' || kind === 'pith' || kind === 'flighthelmet') {
        const hg = new THREE.SphereGeometry(R * 1.08, 28, 14, 0, Math.PI * 2, 0, Math.PI * (kind === 'flighthelmet' ? .55 : .48));
        part(grp, hg, std(c0, kind === 'm1' ? .9 : .7), 0, R * .05, 0, O);
        if (kind === 'm1' || kind === 'pith') part(grp, new THREE.TorusGeometry(R * 1.08, R * .06, 6, 30), std(c1, .85), 0, R * .1, 0).rotation.x = Math.PI / 2;
        if (kind === 'flighthelmet') { const vz = part(grp, new THREE.SphereGeometry(R * 1.12, 24, 8, Math.PI * .2, Math.PI * .6, Math.PI * .3, Math.PI * .14), new THREE.MeshStandardMaterial({ color: '#202a34', roughness: .1, metalness: .4 }), 0, 0, 0); vz.rotation.y = 0;
          [-1, 1].forEach(k => part(grp, cyl(R * .3, R * .14, 16).rotateZ(Math.PI / 2), std(c1, .7), k * R * 1.02, -R * .1, 0)); }
        if (kind === 'tankhelmet') for (let i = -2; i <= 2; i++) part(grp, new THREE.TorusGeometry(R * 1.1, R * .05, 4, 20, Math.PI), std(c1, .8), 0, R * .05, 0).rotation.set(0, i * .45 + Math.PI / 2, 0);
      } else if (kind === 'garrison' || kind === 'fieldcap' || kind === 'flatcap') {
        const c = part(grp, new THREE.SphereGeometry(R * 1.0, 24, 10, 0, Math.PI * 2, 0, Math.PI * .4), std(c0, .85), 0, R * .25, -R * .05, O); c.scale.set(1.04, kind === 'garrison' ? .9 : .7, 1.06);
        if (kind !== 'garrison') { const v = part(grp, new THREE.CylinderGeometry(R * .62, R * .62, R * .05, 20, 1, false, -Math.PI / 2, Math.PI), std(c1, .7), 0, R * .52, R * .55, O * .6); v.rotation.x = .2; }
      } else if (kind === 'sunhat' || kind === 'fedora' || kind === 'slouch' || kind === 'widebrim' || kind === 'cavalier' || kind === 'cloche') {
        const brimR = kind === 'cloche' ? 1.2 : kind === 'sunhat' ? 1.75 : 1.45;
        part(grp, new THREE.CylinderGeometry(R * brimR, R * brimR, R * .05, 28), std(c0, .85), 0, R * .55, 0, O * .6);
        part(grp, new THREE.CylinderGeometry(R * .78, R * .9, R * (kind === 'widebrim' ? .9 : .5), 24), std(c0, .85), 0, R * (kind === 'widebrim' ? 1.0 : .8), 0, O);
        part(grp, new THREE.CylinderGeometry(R * .91, R * .91, R * .12, 24), std(c1, .7), 0, R * .62, 0);
      }
      if (!kind) { // hair cap
        const hc = L.hair || '#3a2a22';
        const h = part(grp, new THREE.SphereGeometry(R * 1.03, 24, 12, 0, Math.PI * 2, 0, Math.PI * .42), std(hc, .9), 0, R * .02, -R * .04, O); h.rotation.x = -.18;
        for (let i = 0; i < 5; i++) { const sp = part(grp, new THREE.ConeGeometry(R * .16, R * .42, 6), std(hc, .9), (i - 2) * R * .26, R * .86 - Math.abs(i - 2) * R * .08, R * .05, O * .6); sp.rotation.z = (i - 2) * -.35; sp.rotation.x = -.5; }
      }
      return grp;
    }

    // ---------------- the character ----------------
    function char3D(look, hMeters = 1.9) {
      const L = LOOKS[look] || LOOKS.gi;
      const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
      const coat = L.coat ? L.coat[0] : '#777', coat2 = L.coat ? L.coat[1] : '#555';
      const O = .018;
      // legs + boots
      const legs = [-1, 1].map(k => { const lg = part(body, cyl(.032, .42, 8), limbM, k * .085, .23, 0); return lg; });
      const boots = [-1, 1].map(k => { const b = part(body, new THREE.SphereGeometry(.075, 14, 8), std(L.boots ? L.boots[0] : '#2a2426', .6), k * .095, .04, .04, O * .8); b.scale.set(1, .6, 1.5); return b; });
      // torso (bean)
      const prof = [[0, 0], [.17, .0], [.235, .07], [.26, .2], [.255, .36], [.23, .5], [.18, .6], [.1, .66], [0, .68]].map(([r, y]) => new THREE.Vector2(r, y));
      const torsoG = new THREE.LatheGeometry(prof, 32); torsoG.computeVertexNormals();
      const torso = part(body, torsoG, std(coat, .78), 0, .4, 0, O);
      torso.scale.set(1, 1, .82);
      // coat hem / lower band (darker) to read as a coat
      if ((L.coatLen || 560) > 580) { const hem = part(body, new THREE.CylinderGeometry(.245, .2, .1, 28, 1, true), std(coat2, .8), 0, .45, 0); hem.scale.z = .82; hem.material = hem.material.clone(); hem.material.side = THREE.DoubleSide; }
      if (L.belt) { const b = part(body, new THREE.TorusGeometry(.258, .022, 6, 32), std(L.belt, .6), 0, .62, 0); b.rotation.x = Math.PI / 2; b.scale.y = .82; part(body, new THREE.BoxGeometry(.07, .05, .02), std('#c9a44f', .35, .6), 0, .62, .215); }
      if (L.buttons) for (let i = 0; i < 4; i++) { const y = .6 + i * .095; const z = Math.sqrt(Math.max(0, .25 * .25 - 0)) * .82 * (1 - Math.pow((y - .6) / .5, 2) * .25); part(body, new THREE.SphereGeometry(.016, 8, 6), std(L.buttons, .3, .5), 0, y + .12, .2 - (i * .012)); }
      if (L.tie) part(body, new THREE.BoxGeometry(.05, .2, .015), std(L.tie, .6), 0, .9, .2);
      if (L.pockets) [-1, 1].forEach(k => part(body, new THREE.BoxGeometry(.09, .07, .02), std(coat2, .8), k * .11, .86, .19).rotation.y = k * .25);
      if (L.stripes) for (let i = 0; i < 4; i++) { const st = part(body, new THREE.TorusGeometry(.25 - Math.abs(i - 1.5) * .01, .01, 4, 32), std(L.stripes, .8), 0, .62 + i * .1, 0); st.rotation.x = Math.PI / 2; st.scale.y = .82; }
      // neck + scarf
      part(body, cyl(.07, .12, 12), std(SKIN, .8), 0, 1.08, 0);
      if (L.scarf) { const sc = part(body, new THREE.TorusGeometry(.12, .055, 10, 24), std(L.scarf[0], .9), 0, 1.06, 0, O * .7); sc.rotation.x = Math.PI / 2; sc.scale.y = .85;
        const tip = part(body, new THREE.BoxGeometry(.08, .2, .03), std(L.scarfTip || L.scarf[1], .85), .05, .95, .2, O * .5); tip.rotation.z = .15; }
      if (L.epaulettes) [-1, 1].forEach(k => { const e = part(body, new THREE.BoxGeometry(.13, .035, .14), std(L.epaulettes, .35, .55), k * .19, 1.0, 0, O * .6); e.rotation.z = -k * .35;
        for (let i = 0; i < (L.stars || 0); i++) { const s = part(e, new THREE.OctahedronGeometry(.016, 0), std('#fff2b0', .3, .5), -.035 + i * .035, .025, 0); s.scale.y = .4; } });
      if (L.ribbons) L.ribbons.forEach((c, i) => part(body, new THREE.BoxGeometry(.035, .02, .012), std(c, .6), -.13 + (i % 3) * .036, .9 - Math.floor(i / 3) * .024, .2));
      if (L.aiguillette) { const a = part(body, new THREE.TorusGeometry(.08, .008, 4, 16, Math.PI), std(L.aiguillette, .35, .55), .13, .9, .19); a.rotation.z = Math.PI; }
      if (L.binoculars) [-1, 1].forEach(k => part(body, cyl(.028, .09, 10), std('#2b2628', .5), k * .034, .78, .23).rotation.x = .2);
      if (L.strap) { const s = part(body, new THREE.TorusGeometry(.27, .014, 4, 30, Math.PI * .9), std(L.strap, .7), 0, .78, 0); s.rotation.set(Math.PI / 2, 0, .9); s.scale.y = .85; }
      // head
      const R = .36, head = new THREE.Group(); head.position.set(0, 1.42, 0); body.add(head);
      const skull = part(head, new THREE.SphereGeometry(R, 36, 24), std(SKIN, .85), 0, 0, 0, O); skull.scale.set(1, 1.02, .94);
      // face decal
      const fc = document.createElement('canvas'); fc.width = 512; fc.height = 256; const fg = fc.getContext('2d');
      const ftex = new THREE.CanvasTexture(fc); ftex.colorSpace = THREE.SRGBColorSpace; ftex.anisotropy = 4;
      const face = new THREE.Mesh(new THREE.SphereGeometry(R * 1.006, 48, 24, 0, Math.PI, Math.PI * .12, Math.PI * .76),
        new THREE.MeshStandardMaterial({ map: ftex, transparent: true, roughness: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      face.scale.set(1, 1.02, .94); face.renderOrder = 2; head.add(face);
      // ears
      [-1, 1].forEach(k => part(head, new THREE.SphereGeometry(R * .16, 10, 8), std(SKIN, .85), k * R * .96, -R * .05, 0, O * .7).scale.set(.5, 1, .8));
      // glasses (3D rings at the eyes)
      if (L.glasses) { const gc = typeof L.glasses === 'string' ? L.glasses : '#3a3436'; const gm = std(gc, .3, .6);
        [-1, 1].forEach(k => { const a = k * 15.5 * Math.PI / 180, b = 3 * Math.PI / 180; const p = V(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)).multiplyScalar(R * 1.07);
          p.y *= 1.02; p.z *= .94; const ring = part(head, new THREE.TorusGeometry(R * .2, R * .024, 6, 28), gm, p.x, p.y, p.z + R * .03); ring.lookAt(p.clone().multiplyScalar(3)); });
        part(head, cyl(R * .014, R * .12, 4).rotateZ(Math.PI / 2), gm, 0, R * .06, R * 1.02); }
      hat(head, L, R);
      // arms: shoulder → upper → elbow → fore → hand
      const mkArm = k => {
        const sh = new THREE.Group(); sh.position.set(k * .2, .98, 0); body.add(sh);
        part(sh, cyl(.03, .27, 8), limbM, 0, -.135, 0);
        const el = new THREE.Group(); el.position.set(0, -.27, 0); sh.add(el);
        part(el, cyl(.028, .25, 8), limbM, 0, -.125, 0);
        const hand = new THREE.Group(); hand.position.set(0, -.27, 0); el.add(hand);
        const mitt = part(hand, new THREE.SphereGeometry(.058, 14, 10), std('#f7f3ea', .8), 0, 0, 0, O * .7);
        const props = {};
        props.baton = part(hand, cyl(.018, .36, 8), std('#2a1e1a', .5), 0, -.02, .06); props.baton.rotation.x = Math.PI / 2 - .3;
        part(props.baton, cyl(.024, .04, 8), std('#e3bf55', .3, .6), 0, .18, 0); part(props.baton, cyl(.024, .04, 8), std('#e3bf55', .3, .6), 0, -.18, 0);
        props.point = part(hand, cyl(.016, .09, 6), std('#f7f3ea', .8), 0, -.07, 0);
        props.brush = part(hand, cyl(.012, .2, 6), std('#1b1519', .5), 0, -.04, .05); props.brush.rotation.x = Math.PI / 2 - .4;
        props.camera = part(hand, new THREE.BoxGeometry(.14, .09, .07), std('#2b2628', .5), 0, -.03, .05);
        return { sh, el, hand, mitt, props };
      };
      const arms = { L: mkArm(-1), R: mkArm(1) };
      root.scale.setScalar(hMeters / 1.9);
      root.traverse(o => { if (o.isMesh) o.layers.set(0); });
      let faceKey = '';
      const pose = (s = {}) => {
        const fk = [s.expr, +(s.talk || 0).toFixed(1), s.blink ? 1 : 0, +(s.look || 0).toFixed(2)].join('|');
        if (fk !== faceKey) { faceKey = fk; drawFace(fg, L, s); ftex.needsUpdate = true; }
        [['L', -1, s.armL || [.12, .1], s.handL], ['R', 1, s.armR || [.12, .1], s.handR]].forEach(([n, k, a, hnd]) => {
          const A = arms[n]; A.sh.rotation.set(-.18 - Math.max(0, a[0] - 1.2) * .1, 0, k * a[0]); A.el.rotation.set(-a[1] * .35, 0, k * a[1]);
          for (const key in A.props) A.props[key].visible = key === hnd;
          A.mitt.scale.setScalar(hnd === 'fist' ? .85 : hnd === 'open' ? 1.15 : 1);
        });
        body.position.y = (s.bob || 0) * .0025;
        head.rotation.set(s.expr === 'proud' ? -.12 : s.expr === 'sad' ? .12 : 0, (s.look || 0) * .25, (s.tilt || 0));
        root.userData.turn = s.turn || 0;
      };
      root.userData = { is3D: true, pose, look, turn: 0 };
      pose({ expr: 'neutral' });
      return root;
    }
    return { char3D, drawFace };
  }
  root.YTChars3D = { make };
})(typeof window !== 'undefined' ? window : globalThis);
