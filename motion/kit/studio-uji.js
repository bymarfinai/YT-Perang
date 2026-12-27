/* ============ [kit] STUDIO UJI ASET (alur "aset dulu", motion/arsip/SERAH-TERIMA.md §5 tahap A) ============
   Disisipkan sesudah isi adegan episode (sebelum `const SCENE`), lalu `ujiPasang()` dipanggil sesudah SCENE.
   Tiap aset dipotret sendirian di lantai cyc netral (abu hangat), dengan cahaya resep (PALET episode)
   dan efek layar episode yang sama persis (bloom, sinar, tilt-shift, AKHIR) — nilai efek tidak diubah.
   UJI_BIDIK = [{ket, pal, set:'studio'|'meja', tampil:[Object3D], kam:[x,y,z], lihat:[x,y,z], fov, fokus:[x,y,z], bay:[tx,ty,tz,r,jarak], siap(t)}]
   Satu bidikan per detik: potret di t = i + .5. */
const STUDIO = new THREE.Group(); S.add(STUDIO); STUDIO.visible = false;
const texCyc = kanvasTex(512, 512, (x, w, h) => { const r = rng(808); x.fillStyle = '#8C8880'; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 4000; k++) { x.fillStyle = `rgba(${r() < .5 ? '60,56,50' : '200,196,186'},${r() * .035})`; const s = 2 + r() * 24; x.fillRect(r() * w, r() * h, s, s); } }, [24, 24]);
const cyc = (() => { const g = new THREE.PlaneGeometry(120, 120, 120, 120); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const d = Math.max(0, Math.hypot(p.getX(i), p.getZ(i)) - 14); p.setY(i, .018 * d * d); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: C('#ffffff'), map: texCyc, roughness: .96})); m.receiveShadow = true; STUDIO.add(m); return m; })();
/* pindahkan objek ke induk baru tanpa mengubah posisinya di dunia (untuk "sebelum" dari adegan lama) */
const ujiPindah = (o, induk, x = 0, y = 0, z = 0, ry = 0) => { o.parent && o.parent.remove(o); induk.add(o); o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.visible = true; return o; };
const ujiKet = (() => { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:${AMAN.kiri}px;top:${AMAN.atas - 40}px;z-index:7;font:800 40px/1.2 'Schibsted Grotesk','Archivo',sans-serif;color:#F4EFE2;letter-spacing:.02em;text-shadow:0 3px 6px rgba(0,0,0,.8)`;
  (document.getElementById('stage') || document.body).appendChild(d); return d; })();
let UJI_BIDIK = [];
function gambarUji(t) {
  const i = clamp(Math.floor(t), 0, UJI_BIDIK.length - 1), b = UJI_BIDIK[i], diMeja = b.set === 'meja';
  pakaiPalet(b.pal || (diMeja ? 'meja' : 'siang'));
  S.children.forEach(o => { if (!o.isLight && o !== cam) o.visible = false; });
  STUDIO.visible = !diMeja; if (typeof SET_MEJA !== 'undefined') SET_MEJA.visible = diMeja; kubah.visible = false;
  (b.semua || []).forEach(o => { o.visible = false; }); (b.tampil || []).forEach(o => { o.visible = true; let p = o.parent; while (p && p !== S) { p.visible = true; p = p.parent; } });
  if (b.siap) b.siap(t - i);
  if (diMeja) { animMeja(t); if (typeof TOKOH !== 'undefined') for (const k in TOKOH) TOKOH[k].root.visible = false; }
  cam.up.set(0, 1, 0); cam.fov = b.fov || (diMeja ? 44 : 40); cam.near = diMeja ? .005 : .03; cam.far = diMeja ? 40 : 3000; cam.updateProjectionMatrix();
  cam.position.set(...b.kam); cam.lookAt(...b.lihat); cam.updateMatrixWorld();
  atasBayangan(...(b.bay || (diMeja ? [0, 0, .15, 1.1, 8] : [0, 1, 0, 9, 40])));
  REN.setRenderTarget(RT); REN.render(S, cam);
  pSalin.uniforms.t.value = RT.texture; lewat(pSalin, R2);
  pTerang.uniforms.t.value = R2.texture; pTerang.uniforms.th.value = 1.0; lewat(pTerang, B4a); blur2(B4a, B4b, 1.2); blur2(B4a, B4b, 2.4);
  pSalin.uniforms.t.value = B4a.texture; lewat(pSalin, B8a); blur2(B8a, B8b, 1.6); blur2(B8a, B8b, 3.2);
  pSalin.uniforms.t.value = R2.texture; lewat(pSalin, RTS); blur2(RTS, RTSb, 1.5); blur2(RTS, RTSb, 2.5);
  const U = AKHIR.uniforms, P = Object.assign({tilt: diMeja ? .6 : .38, ex: diMeja ? 1.0 : 1.08, bl: .5, sat: diMeja ? .96 : 1.0, vig: .45, hangat: .5}, UJI_PASCA, b.pasca || {});
  U.tS.value = RT.texture; U.tB1.value = B4a.texture; U.tB2.value = B8a.texture; U.tR.value = RRAY.texture; U.tT.value = RTS.texture; U.ry.value = 0;
  U.fok.value = 1 - clamp(proyeksiDunia(...(b.fokus || b.lihat))[1], 0, H) / H; U.tilt.value = P.tilt; U.ex.value = P.ex; U.bl.value = P.bl; U.sat.value = P.sat; U.vig.value = P.vig; U.hangat.value = P.hangat; U.gelap.value = 0;
  lewat(AKHIR, null);
  ujiKet.textContent = b.ket || ''; }
let UJI_PASCA = {};
function ujiPasang(bidik, pasca = {}) { UJI_BIDIK = bidik; UJI_PASCA = pasca;
  S.traverse(o => { if (o.material) [].concat(o.material).forEach(kabutkan); });
  SCENE.dur = bidik.length; SCENE.frame = gambarUji; SCENE.audio = {vo: [], sfx: [], music: null}; SCENE.sub = {gaya: 'mati'};
  SCENE.build = tl => { grainOn(.06); }; window.KARAKTER = null;
  window.BAB = bidik.map((b, i) => [i, b.ket]);
  document.querySelectorAll('.judul,.selubung,.tanya').forEach(e => { e.style.display = 'none'; }); }
