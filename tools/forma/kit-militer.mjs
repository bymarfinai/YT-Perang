// Kit kendaraan militer & kapal generik seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, TANPA lambang/nomor/merek.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; di engine depan menghadap +z (motion/kit/forma.js).
// Badan statis di sini; bagian bergerak = node r_<id>_* (pivot diatur engine lewat opsi `poros`), detail halus tetap Three.js.
// Nama material = kontrak motion/kit/forma.js: paint, zinc, olive, black, trim, rust, rubber, chrome, glass, canvas, planks, …
// Pakai: node tools/forma/kit-militer.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, P, multi, cr, rrect, wheel } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const LONGGAR = new Set(['kapal-kargo', 'kapal-selam']);   // lambung tipis (bulwark): boolean Forma tidak selalu kedap → --no-strict (lihat tools/forma-build.mjs)
const PT = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const pl = a => `[${a.map(p => PT(...p)).join(',')}]`;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------- KAPAL KARGO BAJA generik 1940-an (kapal uap 3 palka depan + 2 belakang, bangunan tengah) ----------
   P 135 × L 17,4 m, tinggi lambung ke geladak utama 11,4 m, sarat 8,5 m (garis air di z = 8,5; engine menurunkan 8,5 m).
   Haluan miring, buritan "cruiser" membulat, forecastle + poop terangkat. Baling-baling = part r_prop (putar di sumbu panjang). */
function kapalKargo() {
  const L = [], LP = 135, B = 17.4, D = 11.4, DR = 8.5, HB = B / 2;
  const HULL = M('paint', hex('#5f6466'), .7, .25), BOOT = M('black', [.05, .05, .055], .6), RED = M('rust', hex('#7a2e22'), .8),
    DECK = M('zinc', hex('#6e6a60'), .85, .1), HOUSE = M('olive', hex('#c9c4b4'), .75, .1), FUN = M('trim', hex('#3f4244'), .6, .2),
    GLASS = M('glass', [.1, .13, .16], .05, .3), CANV = M('canvas', hex('#6b6650'), .95), WOOD = M('planks', hex('#8a6c48'), .85), BRASS = M('brass', hex('#a8864a'), .35, .8);
  // garis air (waterline) pada ketinggian z: titik dari haluan (y = yb) ke buritan (y = ys), setengah lebar hb(t)
  const yb = z => -LP / 2 + 7.5 * Math.pow(1 - Math.min(z, D + 3) / (D + 3), 2.2) - 3.2 * Math.min(z, D + 5) / (D + 3);   // haluan miring + kaki haluan membulat
  const ys = z => LP / 2 - 9 + 9 * smooth(2, DR + 1.5, z);                                              // buritan menggantung (overhang) di atas air
  const gz = z => z < 2.6 ? 1 - .3 * Math.pow(1 - z / 2.6, 2) : 1;                                         // lengkung bilga
  const hb = (t, z) => { const tb = Math.min(1, t / (.36 - .1 * Math.min(1, z / D))), bow = Math.pow(Math.sin(Math.PI / 2 * tb), 1.25 + .5 * (1 - Math.min(1, z / D))) * (1 - .55 * Math.pow(1 - tb, 3)),
    st = t > .72 ? Math.cos(Math.PI / 2 * Math.pow((t - .72) / .28, 1.6)) * (1 - .3 * smooth(0, DR, z)) + .3 * smooth(0, DR, z) * Math.sqrt(Math.max(0, 1 - Math.pow((t - .72) / .28, 4))) : 1;
    return HB * gz(z) * bow * st; };
  const NW = 36, wl = z => { const a = [], y0 = yb(z), y1 = ys(z);
    for (let i = 0; i <= NW; i++) { const t = i / NW; a.push([Math.max(.02, hb(t, z)), y0 + (y1 - y0) * t]); }
    // buritan membulat: busur kecil di ujung
    const r = a[NW][0]; const out = [];
    a.forEach(([x, y]) => out.push([x, y])); for (let k = 1; k < 6; k++) { const ang = Math.PI / 2 * k / 6; out.push([r * Math.cos(ang), a[NW][1] + r * .35 * Math.sin(ang)]); }
    const half = out.slice(); const full = half.concat(half.slice(1, -1).reverse().map(([x, y]) => [-x, y]));
    return full; };
  // pastikan jumlah titik sama di semua garis air (loft)
  const lof = (zs, k = 1) => `loft([${zs.map(z => `(${f(z)}, ${pts2(wl(z).map(([x, y]) => [x * k, y]))})`).join(', ')}], segs=64)`;
  const Z = [8.88, 10.5, 12.5, 14.5, 16.5];
  L.push(`_loft = ${lof([0, .6, 1.4, 2.6, 4.5, 6.5, 8.5, 10.5, 12.5, 14.5, 16.5])}`);
  // profil samping (y,z): sheer + forecastle (depan) + poop (belakang)
  const sheer = t => D + 1.2 * Math.pow(1 - t / .5, 2) * (t < .5) + .8 * Math.pow((t - .5) / .5, 2) * (t > .5);
  const side = [[-LP / 2 - 8, -1]]; for (let i = 0; i <= 40; i++) { const t = i / 40, y = -LP / 2 - 3 + (LP + 6) * t;
    side.push([y, sheer(t) + (t < .13 ? 2.5 * smooth(.135, .12, t) : 0) + (t > .9 ? 2.4 * smooth(.895, .91, t) : 0)]); }
  side.push([LP / 2 + 8, -1]);
  const sideAt = (dz, g = 0) => `extrude2d(${pts2(side.map(([y, z], i) => i === 0 ? [y - g, z - g] : i === side.length - 1 ? [y + g, z - g] : [y, z + dz]))}, z0=${-15 - g}, z1=${15 + g}) | rot(90,0,90)`;
  L.push(`_H = _loft | intersect(${sideAt(0)})`);
  L.push(`_Hd = _loft | intersect(${sideAt(-.153)})`);
  L.push(`hull = ${lof(Z)} | intersect(${sideAt(-.153)}) | ${HULL}`);
  L.push(`boot = ${lof([8.08, 8.5, 8.92], 1.003)} | ${BOOT}`);
  L.push(`bottom = ${lof([0, .6, 1.4, 2.6, 4.5, 6.5, 8.1])} | ${RED}`);
  L.push(`deck = _loft | intersect(${sideAt(0)} | cut(${sideAt(-.153, 1)})) | ${DECK}`);
  // bulwark (dinding pagar) di forecastle & poop: kulit luar dinaikkan 1,1 m, dilubangi dalamnya
  L.push(`_bw = _loft | intersect(${sideAt(1.1)} | cut(${sideAt(-.05, 1)})) | cut(${lof([0, 4.5, 8.5, 12.5, 16.5], .965)} | scale(1,0.988,1.3) | move(0,0,-2))`);
  L.push(`bulwark = _bw | intersect(box(40,${f(LP * .2)},40) | move(0,${f(-LP / 2 + LP * .1 - 3)},0) | add(box(40,${f(LP * .14)},40) | move(0,${f(LP / 2 - LP * .07 + 3)},0))) | ${HULL}`);
  // pagar besi di geladak tengah: tiang + 2 rel
  const yR0 = -LP / 2 + LP * .14, yR1 = LP / 2 - LP * .11, rails = [];
  [-1, 1].forEach(s => { const xs = s * (HB - .25); rails.push(`tube(${pl([[xs, yR0, D + 1.05], [xs, yR1, D + .85]])}, r=0.03)`, `tube(${pl([[xs, yR0, D + .6], [xs, yR1, D + .45]])}, r=0.025)`); });
  const posts = []; for (let y = yR0; y <= yR1; y += 2.4) [-1, 1].forEach(s => posts.push([s * (HB - .25), y, D + .5 - .2 * ((y - yR0) / (yR1 - yR0))]));
  rails.forEach((r, i) => L.push(`rail${i} = ${r} | ${FUN}`));
  L.push(`railposts = ${multi('box(0.05,0.05,1.05)', posts)} | ${FUN}`);
  // palka: ambang (coaming) + terpal
  const hatches = [-.36, -.24, -.12, .2, .32].map(u => u * LP);
  L.push(`coaming = ${multi('box(8.4,10.5,1.3) | bevel(vertical,0.15)', hatches.map(y => [0, y, D + .6]))} | ${DECK}`);
  L.push(`tarp = ${multi('box(8.6,10.7,0.22) | bevel(sharp,0.08)', hatches.map(y => [0, y, D + 1.33]))} | ${CANV}`);
  L.push(`battens = ${multi('box(8.7,0.12,0.08)', hatches.flatMap(y => [-4.2, -1.4, 1.4, 4.2].map(d => [0, y + d, D + 1.47])))} | ${WOOD}`);
  // bangunan tengah (3 tingkat) + anjungan + jendela
  const yH = .04 * LP;
  L.push(`house = box(14.6,20,2.8) | bevel(vertical,0.35) | move(0,${f(yH)},${f(D + 1.4)}) | add(box(12.4,15,2.6) | bevel(vertical,0.3) | move(0,${f(yH + 1)},${f(D + 4.1)})) | add(box(10,8,2.6) | bevel(vertical,0.4) | move(0,${f(yH - 1.6)},${f(D + 6.7)})) | add(box(16.8,2.6,0.25) | move(0,${f(yH - 4.6)},${f(D + 8.05)})) | ${HOUSE}`);
  L.push(`bridgewin = box(10.08,0.1,0.9) | move(0,${f(yH - 5.6)},${f(D + 7.2)}) | add(box(0.1,6,0.9) | move(5.02,${f(yH - 2.2)},${f(D + 7.2)})) | add(box(0.1,6,0.9) | move(-5.02,${f(yH - 2.2)},${f(D + 7.2)})) | ${GLASS}`);
  const ports = []; for (let k = 0; k < 7; k++) [-1, 1].forEach(s => { ports.push([s * 7.32, yH - 8 + k * 2.6, D + 1.7]); if (k < 5) ports.push([s * 6.22, yH - 5 + k * 2.6, D + 4.3]); });
  L.push(`ports = ${multi('cyl(0.22,0.08,segs=14,axis=x)', ports)} | ${GLASS}`);
  L.push(`portrims = ${multi('cyl(0.29,0.06,segs=14,axis=x)', ports.map(([x, y, z]) => [x * .998, y, z]))} | ${BRASS}`);
  L.push(`bridgetop = box(10.4,8.4,0.22) | move(0,${f(yH - 1.6)},${f(D + 8.1)}) | ${FUN}`);
  // cerobong: oval, sedikit miring ke belakang, ujung hitam; jalur uap
  const yF = yH + 5.2;
  L.push(`_fun = cyl(2.3,10,segs=32) | scale(0.7,1,1) | rot(-6,0,0) | move(0,${f(yF)},${f(D + 10.6)})`);
  L.push(`funnel = _fun | cut(box(10,10,2) | move(0,${f(yF + .6)},${f(D + 15.4)})) | ${HOUSE}`);
  L.push(`funtop = _fun | intersect(box(10,10,2) | move(0,${f(yF + .6)},${f(D + 15.4)})) | scale(1.01,1.01,1) | cut(cyl(2,3,segs=32) | scale(0.68,1,1) | rot(-6,0,0) | move(0,${f(yF + 1)},${f(D + 15.5)})) | ${FUN}`);
  // ventilator ber-corong
  const vents = [[-3.8, yH - 9.6], [3.8, yH - 9.6], [-3.2, yH + 11], [3.2, yH + 11]];
  L.push(`vents = ${multi('cyl(0.32,2.6,segs=14)', vents.map(([x, y]) => [x, y, D + 1.3]))} | add(${multi('sphere(0.55) | scale(1,1,0.8) | cut(cyl(0.42,2,segs=14,axis=y) | move(0,-0.5,0.1))', vents.map(([x, y]) => [x, y - .1, D + 2.8]))}) | ${HOUSE}`);
  // sekoci di dewi-dewi (davit) kiri-kanan bangunan atas
  const boats = [[-1, yH - 1], [-1, yH + 6.5], [1, yH - 1], [1, yH + 6.5]];
  L.push(`boats = ${multi('sphere(1) | scale(0.95,3.4,0.55) | cut(box(4,10,2) | move(0,0,1.1))', boats.map(([s, y]) => [s * 5.4, y, D + 5.6]))} | ${HOUSE}`);
  L.push(`boatcovers = ${multi('box(1.7,6.2,0.12) | bevel(sharp,0.05)', boats.map(([s, y]) => [s * 5.4, y, D + 5.66]))} | ${CANV}`);
  L.push(`davits = ${multi('arc_tube(center=(0,0,0), rx=0.9, rz=1.6, start=-90, end=40, r=0.07)', boats.flatMap(([s, y]) => [[s * 6.1, y - 2.4, D + 5.4], [s * 6.1, y + 2.4, D + 5.4]]))} | ${FUN}`);
  // tiang (mast) + tiang derek (kingpost) + batang muat (boom)
  const mastY = [-.30 * LP, .26 * LP];
  L.push(`masts = ${multi('cyl(0.32,16,segs=16)', mastY.map(y => [0, y, D + 8]))} | add(${multi('cyl(0.18,6,segs=12)', mastY.map(y => [0, y, D + 19]))}) | add(${multi('box(5.6,0.4,0.4)', mastY.map(y => [0, y, D + 10.5]))}) | ${HOUSE}`);
  L.push(`kingposts = ${multi('cyl(0.3,9,segs=14)', [[-3.4, -.06 * LP], [3.4, -.06 * LP], [-3.4, .38 * LP], [3.4, .38 * LP]].map(([x, y]) => [x, y, D + 4.5]))} | ${HOUSE}`);
  const booms = [[0, -.30 * LP, -1], [0, .26 * LP, 1], [-3.4, -.06 * LP, -1], [3.4, -.06 * LP, -1], [-3.4, .38 * LP, -1], [3.4, .38 * LP, 1]];
  L.push(`booms = ${booms.map(([x, y, s], i) => `${i ? 'add(' : ''}tube(${pl([[x, y + s * .6, D + 2.2], [x * .85, y + s * 11.5, D + 6.8]])}, r=0.16)${i ? ')' : ''}`).join(' | ')} | ${FUN}`);
  // tali-temali utama (stay) dari haluan ke tiang depan, tiang belakang ke poop
  L.push(`stays = tube(${pl([[0, -LP / 2 + 1.5, D + 3.9], [0, mastY[0], D + 21.5]])}, r=0.035) | add(tube(${pl([[0, mastY[0], D + 21.5], [0, mastY[1], D + 21.5]])}, r=0.035)) | add(tube(${pl([[0, mastY[1], D + 21.5], [0, LP / 2 - 3, D + 3.4]])}, r=0.035)) | ${BOOT}`);
  // jangkar: lubang hawse (gelap) + jangkar di lambung depan
  L.push(`hawse = ${multi('cyl(0.55,0.5,segs=16,axis=x)', [[-3.6, -LP / 2 + 7.2, D + .6], [3.6, -LP / 2 + 7.2, D + .6]])} | ${BOOT}`);
  // kemudi + baling-baling (part r_prop, sumbu y)
  const yP = LP / 2 - 9.8;
  L.push(`rudder = box(0.5,4.2,6.8) | bevel(vertical,0.2) | move(0,${f(yP + 3.6)},3.6) | ${RED}`);
  L.push(`r_prop_hub = cyl(0.55,1.4,segs=20,axis=y) | move(0,${f(yP)},3.2) | ${BRASS}`);
  L.push(`r_prop_blades = box(0.18,0.5,2.3) | rot(0,0,0) | move(0,0,1.25) | rot(0,18,0) | radial(4, r=0, axis=y) | move(0,${f(yP)},3.2) | ${BRASS}`);
  L.push(`shaft = cyl(0.4,3,segs=16,axis=y) | move(0,${f(yP - 1.6)},3.2) | ${RED}`);
  return L;
}

/* ---------- KAPAL SELAM diesel generik PD2 (bentuk umum, tanpa nomor/lambang) ----------
   P 67 × L 6,2 m; geladak casing z = 5,0; garis air muncul di permukaan ± z = 4,1 (engine menurunkan 4,1 m).
   Lambung = loft penampang sepanjang badan (dibuat di sumbu z lalu diputar ke y). Part: r_peri (periskop, naik-turun),
   r_pl / r_pr (baling-baling kiri/kanan, putar sumbu y), r_hd (sirip selam haluan). */
function kapalSelam() {
  const L = [], LP = 67, HB = 3.1, DK = 5.0;
  const HULL = M('paint', hex('#4f5652'), .65, .2), DARK = M('black', [.06, .065, .07], .6), RED = M('rust', hex('#5e2a22'), .8),
    DECK = M('planks', hex('#5d5246'), .9), TOWER = M('olive', hex('#59605b'), .65, .2), GLASS = M('glass', [.1, .13, .16], .05, .3),
    BRASS = M('brass', hex('#a8864a'), .35, .8), STEEL = M('trim', hex('#2d3134'), .5, .4);
  // penampang pada stasiun u (0 = haluan, 1 = buritan): superelips, dipangkas datar di geladak
  const prof = u => { const bw = Math.pow(Math.sin(Math.PI / 2 * Math.min(1, u / .22)), .9), sw = Math.pow(Math.sin(Math.PI / 2 * Math.min(1, (1 - u) / .3)), 1.1);
    const a = HB * Math.max(.04, bw * sw), zc = 2.6 + .4 * (1 - sw), b = 2.6 * Math.max(.18, Math.pow(Math.min(bw, 1), .35) * (.45 + .55 * sw)); return {a, zc, b}; };
  const sec = u => { const {a, zc, b} = prof(u), pts = [], N = 40;
    for (let i = 0; i < N; i++) { const th = i / N * 2 * Math.PI, c = Math.cos(th), s = Math.sin(th), e = 2.6;
      let x = a * Math.sign(c) * Math.pow(Math.abs(c), 2 / e), z = zc + b * Math.sign(s) * Math.pow(Math.abs(s), 2 / e);
      const top = DK - .15 * Math.pow(Math.abs(2 * u - 1), 6); z = Math.min(z, top); pts.push([x, Math.max(z, .02 + .25 * (1 - Math.min(1, Math.min(u, 1 - u) * 8)))]); }
    return pts; };
  const US = [0, .015, .04, .08, .14, .22, .35, .5, .65, .75, .83, .9, .95, .985, 1];
  const lofS = (k = 1, dz = 0) => `loft([${US.map(u => `(${f(-LP / 2 + u * LP)}, ${pts2(sec(u).map(([x, z]) => [x * k, z + dz]))})`).join(', ')}], segs=64) | rot(90,0,0)`;
  // catatan: rot(90,0,0) memetakan stasiun s → y = -s; haluan (u = 0, s = -LP/2) jatuh di y = +LP/2 → balik dengan mirror
  L.push(`_S = ${lofS()} | scale(1,-1,1)`);
  L.push(`hull = _S | cut(box(20,80,10) | move(0,0,-1.1)) | ${HULL}`);
  L.push(`belly = _S | intersect(box(20,80,10) | move(0,0,-1.1)) | scale(1.002,1,1) | ${RED}`);
  // geladak kayu di atas casing: lajur tengah datar
  L.push(`deck = _S | intersect(box(2.4,${f(LP * .78)},0.3) | move(0,${f(-LP * .03)},${f(DK - .1)})) | scale(1,1,1.02) | move(0,0,0.03) | ${DECK}`);
  // lubang limber (lubang banjir) di sisi casing: deretan celah gelap
  const lim = []; for (let k = 0; k < 34; k++) { const y = -LP * .36 + k * LP * .021; [-1, 1].forEach(s => lim.push([s * 3.02 * Math.pow(prof((y + LP / 2) / LP).a / HB, 1), y, 3.9])); }
  L.push(`limbers = ${multi('box(0.2,0.9,0.28) | bevel(sharp,0.1)', lim)} | ${DARK}`);
  // menara pengawas (conning tower) + anjungan terbuka + pelindung angin
  const yT = -LP * .06;
  const tw = cr([[0, -4.4], [.9, -4.0], [1.25, -2.6], [1.3, 0], [1.25, 2.6], [1.1, 3.6], [.6, 4.2], [0, 4.4], [-.6, 4.2], [-1.1, 3.6], [-1.25, 2.6], [-1.3, 0], [-1.25, -2.6], [-.9, -4.0]], 3, true);
  L.push(`_tw = extrude2d(${pts2(tw)}, z0=${f(DK - .3)}, z1=${f(DK + 3.2)}) | move(0,${f(yT)},0)`);
  L.push(`tower = _tw | cut(_tw | scale(0.88,0.92,1) | move(0,${f(yT * .08 - .1)},0.9)) | ${TOWER}`);
  L.push(`towerrim = _tw | intersect(box(4,10,0.12) | move(0,0,${f(DK + 3.18)})) | scale(1.02,1.01,1) | ${STEEL}`);
  L.push(`deflector = box(2.3,0.5,0.1) | rot(-30,0,0) | move(0,${f(yT - 4.25)},${f(DK + 3.25)}) | ${STEEL}`);
  // platform meriam AA di belakang menara (pagar)
  L.push(`aaplat = cyl(1.4,0.15,segs=28) | scale(1,1.3,1) | move(0,${f(yT + 5.2)},${f(DK + 1.9)}) | add(box(2.2,2.6,1.9) | bevel(vertical,0.4) | move(0,${f(yT + 4.4)},${f(DK + .95)})) | ${TOWER}`);
  const aar = []; for (let k = 0; k < 14; k++) { const a = Math.PI * (k / 13) - Math.PI / 2 + Math.PI; aar.push([1.35 * Math.sin(a), yT + 5.2 - 1.3 * 1.35 * Math.cos(a) * -1, DK + 2.4]); }
  L.push(`aarail = ${multi('cyl(0.03,0.9,segs=6)', aar)} | add(arc_tube(center=(0,${f(yT + 5.2)},${f(DK + 2.85)}), rx=1.35, rz=1.75, start=-90, end=90, r=0.035) | rot(0,0,0)) | ${STEEL}`);
  L.push(`aagun = cyl(0.25,0.5,segs=14) | move(0,${f(yT + 5.3)},${f(DK + 2.2)}) | add(cyl(0.05,2.1,segs=8,axis=y) | rot(-25,0,0) | move(0,${f(yT + 4.4)},${f(DK + 2.9)})) | add(box(0.6,0.12,0.5) | move(0,${f(yT + 5.0)},${f(DK + 2.6)})) | ${STEEL}`);
  // meriam geladak di depan menara (laras generik)
  const yG = yT - 9.5;
  L.push(`deckgun = cyl(0.35,0.9,segs=16) | move(0,${f(yG)},${f(DK + .45)}) | add(box(0.7,1.3,0.55) | bevel(sharp,0.12) | move(0,${f(yG - .2)},${f(DK + 1.1)})) | add(cyl(0.11,4.2,segs=14,axis=y) | rot(-8,0,0) | move(0,${f(yG - 2.4)},${f(DK + 1.35)})) | add(box(1.1,0.06,0.7) | move(0,${f(yG + .2)},${f(DK + 1.15)})) | ${STEEL}`);
  // tiang periskop + periskop (part, bisa dinaikkan)
  L.push(`standards = cyl(0.32,2.6,segs=16) | move(0,${f(yT + 1.2)},${f(DK + 4.3)}) | add(cyl(0.26,2.0,segs=16) | move(0,${f(yT - .6)},${f(DK + 4.0)})) | ${TOWER}`);
  L.push(`r_peri_tube = cyl(0.1,3.4,segs=12) | move(0,${f(yT + 1.2)},${f(DK + 6.6)}) | add(box(0.24,0.36,0.32) | bevel(sharp,0.06) | move(0,${f(yT + 1.12)},${f(DK + 8.4)})) | ${STEEL}`);
  L.push(`r_peri_lens = box(0.14,0.04,0.12) | move(0,${f(yT + .93)},${f(DK + 8.42)}) | ${GLASS}`);
  // kabel jaring (jumper wire) haluan → menara → buritan
  L.push(`jumper = tube(${pl([[0, -LP / 2 + 3, DK + .2], [0, yT - 3.6, DK + 5.4]])}, r=0.03) | add(tube(${pl([[0, yT + 6, DK + 4.2], [0, LP / 2 - 6, DK + .1]])}, r=0.03)) | ${DARK}`);
  // sirip selam haluan (part) & buritan + kemudi
  L.push(`r_hd_fins = box(1.6,1.1,0.12) | bevel(sharp,0.05) | move(3.4,${f(-LP / 2 + 6)},2.9) | add(box(1.6,1.1,0.12) | bevel(sharp,0.05) | move(-3.4,${f(-LP / 2 + 6)},2.9)) | ${STEEL}`);
  L.push(`sternplanes = box(5.6,1.4,0.14) | bevel(sharp,0.05) | move(0,${f(LP / 2 - 3.2)},2.4) | ${STEEL}`);
  L.push(`rudder = box(0.16,1.6,2.4) | bevel(vertical,0.1) | move(0,${f(LP / 2 - 1.6)},2.6) | ${STEEL}`);
  // poros & baling-baling kembar (part)
  [-1, 1].forEach(s => { const id = s < 0 ? 'pl' : 'pr', x = s * 1.25, y = LP / 2 - 5.2, z = 1.9;
    L.push(`shaft${id} = cyl(0.12,3.2,segs=10,axis=y) | move(${f(x)},${f(y - 1.4)},${f(z)}) | ${STEEL}`);
    L.push(`r_${id}_hub = cyl(0.2,0.5,segs=14,axis=y) | move(${f(x)},${f(y)},${f(z)}) | ${BRASS}`);
    L.push(`r_${id}_blades = box(0.08,0.24,0.8) | move(0,0,0.42) | rot(0,${s * 20},0) | radial(3, r=0, axis=y) | move(${f(x)},${f(y)},${f(z)}) | ${BRASS}`); });
  return L;
}

/* ---------- TANK MEDIUM generik 1940-an (bukan tiruan satu tipe; tanpa nomor/lambang) ----------
   Badan P 6,0 × L 2,9 × T 2,55 m (atap kubah), laras ±3 m. Rantai statis (gerak rantai = efek di engine bila perlu).
   Part: r_kubah (putar sumbu y engine, poros di tengah cincin), r_laras (anak kubah, angkat di mantel),
   r_w1l…r_w5l / r_w1r…r_w5r roda jalan, r_w0l/r_w0r sproket depan, r_w6l/r_w6r roda pemalas belakang (putar sumbu x). */
export const TANK_POROS = { kubah: [0, 2.0, .2], laras: [0, 2.38, 1.66] };   // koordinat engine (y atas, +z depan) untuk opsi `poros`
function tank() {
  const L = [], OL = M('paint', hex('#5a5f40'), .7, .15), RUB = M('rubber', [.07, .07, .07], .9), STEEL = M('iron', hex('#3b3a36'), .75, .3),
    DARK = M('black', [.05, .05, .05], .6), GLASS = M('skyglass', [.95, .9, .75], .2);
  const TX = 1.2;   // jarak tengah rantai dari sumbu
  // badan atas: profil samping ∩ denah bersudut
  const side = [[-3.08, 1.12], [3.02, 1.12], [3.02, 1.62], [2.62, 1.98], [-1.75, 1.98], [-3.08, 1.3]];
  L.push(`_side = extrude2d(${pts2(side)}, z0=-1.6, z1=1.6) | rot(90,0,90)`);
  L.push(`_plan = extrude2d(${pts2([[-1.45, -3.2], [1.45, -3.2], [1.45, 3.2], [-1.45, 3.2]])}, z0=0, z1=3)`);
  L.push(`upper = _side | intersect(_plan) | ${OL}`);
  L.push(`lower = box(1.86,5.6,0.8) | bevel(sharp,0.06) | move(0,0,0.78) | add(box(1.86,0.6,0.7) | rot(-35,0,0) | move(0,-2.85,0.9)) | ${OL}`);
  // spatbor di atas rantai
  L.push(`fenders = ${multi('box(0.6,6.5,0.04)', [[-TX, 0, 1.14], [TX, 0, 1.14]])} | ${OL}`);
  // rantai: sabuk menyapu lintasan sproket → bawah → pemalas → atas
  const path = []; const arc = (cy, cz, r, a0, a1, n) => { for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; path.push([cy + r * Math.cos(a), cz + r * Math.sin(a)]); } };
  arc(-2.72, .82, .36, Math.PI * .5, Math.PI * 1.32, 8); path.push([-2.2, .06], [2.25, .06]); arc(2.75, .72, .33, -Math.PI * .35, Math.PI * .5, 8); path.push([1.8, 1.08], [-2.2, 1.12]);
  const pp = path.map(([y, z]) => [0, y, z]);
  [-1, 1].forEach(s => L.push(`track${s < 0 ? 'l' : 'r'} = sweep([(-0.27,-0.045),(0.27,-0.045),(0.27,0.045),(-0.27,0.045)], ${pl(pp.map(([x, y, z]) => [s * TX, y, z]))}, closed=true) | ${STEEL}`));
  const gr = []; for (let y = -2.2; y <= 2.25; y += .16) [-1, 1].forEach(s => { gr.push([s * TX, y, .02]); gr.push([s * TX, y + .08, 1.165]); });
  L.push(`grousers = ${multi('box(0.56,0.06,0.04)', gr)} | ${STEEL}`);
  // roda jalan (ban karet + piringan), sproket bergigi, pemalas
  const RW = .37, ys = [-1.75, -.9, -.05, .8, 1.65];
  const wheelPart = (id, x, y, z, R, w, teeth) => { const s = Math.sign(x);
    L.push(`r_${id}_tyre = cyl(${f(R)},${f(w)},segs=28,axis=x) | cut(cyl(${f(R * .55)},${f(w + .2)},segs=20,axis=x)) | move(${f(x)},${f(y)},${f(z)}) | ${teeth ? STEEL : RUB}`);
    L.push(`r_${id}_disc = cyl(${f(R * .78)},${f(w * .9)},segs=24,axis=x) | add(cyl(${f(R * .25)},${f(w + .08)},segs=12,axis=x)) | move(${f(x)},${f(y)},${f(z)}) | ${OL}`);
    if (teeth) L.push(`r_${id}_teeth = box(${f(w * .6)},0.1,0.14) | move(0,0,${f(R + .04)}) | radial(12, r=0, axis=x) | move(${f(x)},${f(y)},${f(z)}) | ${STEEL}`); };
  [-1, 1].forEach(s => { const sd = s < 0 ? 'l' : 'r', x = s * TX;
    ys.forEach((y, i) => wheelPart(`w${i + 1}${sd}`, x, y, RW + .1, RW, .42));
    wheelPart(`w0${sd}`, x, -2.72, .82, .3, .36, true); wheelPart(`w6${sd}`, x, 2.75, .72, .27, .36); });
  L.push(`rollers = ${multi('cyl(0.1,0.3,segs=12,axis=x)', [-1.3, 0, 1.3].flatMap(y => [[-TX, y, 1.02], [TX, y, 1.02]]))} | ${STEEL}`);
  // kubah tuang membulat + cincin + kupola + palka
  const yK = -.2, ZT = 1.98;
  L.push(`r_kubah_ring = cyl(1.0,0.14,segs=32) | move(0,${f(yK)},${f(ZT + .04)}) | ${STEEL}`);
  L.push(`r_kubah_shell = sphere(1) | scale(1.1,1.4,1.0) | cut(box(4,4,2) | move(0,0,-1)) | cut(box(4,4,2) | move(0,0,1.68)) | move(0,${f(yK + .1)},${f(ZT)}) | ${OL}`);
  L.push(`r_kubah_cupola = cyl(0.33,0.32,segs=20) | move(0.42,${f(yK + .45)},${f(ZT + .78)}) | add(cyl(0.35,0.06,segs=20) | move(0.42,${f(yK + .45)},${f(ZT + .96)})) | ${OL}`);
  L.push(`r_kubah_hatch = box(0.6,0.55,0.05) | bevel(sharp,0.03) | move(-0.35,${f(yK + .6)},${f(ZT + .685)}) | ${OL}`);
  L.push(`r_kubah_bustle = box(1.4,0.8,0.55) | bevel(sharp,0.12) | move(0,${f(yK + 1.35)},${f(ZT + .32)}) | ${OL}`);
  L.push(`r_kubah_antenna = cyl(0.012,1.9,segs=6) | move(-0.6,${f(yK + 1.45)},${f(ZT + 1.5)}) | ${DARK}`);
  // mantel + laras (poros laras di mantel)
  L.push(`r_laras_mantlet = box(0.86,0.34,0.52) | bevel(sharp,0.1,segs=2) | move(0,-1.66,2.38) | ${OL}`);
  L.push(`r_laras_barrel = cyl(0.062,2.9,segs=16,axis=y) | move(0,-3.2,2.38) | add(cyl(0.085,0.9,segs=16,axis=y) | move(0,-2.15,2.38)) | add(cyl(0.085,0.22,segs=16,axis=y) | move(0,-4.6,2.38)) | ${OL}`);
  // detail badan: palka pengemudi, senapan bola, lampu, knalpot, kisi mesin, alat
  L.push(`hatches = ${multi('box(0.55,0.6,0.05) | bevel(sharp,0.03)', [[-.45, -1.5, 1.985], [.45, -1.5, 1.985]])} | ${OL}`);
  L.push(`visor = box(0.36,0.1,0.12) | rot(-63,0,0) | move(-0.45,-2.08,1.82) | ${DARK}`);
  L.push(`ballmg = sphere(0.13) | move(0.5,-2.5,1.6) | add(cyl(0.025,0.45,segs=8,axis=y) | move(0.5,-2.72,1.6)) | ${DARK}`);
  L.push(`lamps = ${multi('cyl(0.1,0.12,segs=14,axis=y)', [[-1.05, -2.95, 1.42], [1.05, -2.95, 1.42]])} | ${GLASS}`);
  L.push(`exhaust = ${multi('cyl(0.09,0.5,segs=12,axis=y)', [[-.55, 3.07, 1.36], [.55, 3.07, 1.36]])} | ${DARK}`);
  L.push(`grille = ${multi('box(1.3,0.05,0.03)', [1.4, 1.6, 1.8, 2.0, 2.2].map(y => [0, y, 1.985]))} | ${DARK}`);
  L.push(`tools = box(0.06,1.2,0.08) | move(1.48,0.6,1.55) | add(box(0.04,0.25,0.2) | move(1.48,1.25,1.55)) | add(cyl(0.035,1.4,segs=8,axis=y) | move(-1.48,0.4,1.55)) | ${STEEL}`);
  L.push(`hooks = ${multi('torus(0.07,0.025) | rot(90,0,0)', [[-.7, -3.05, .75], [.7, -3.05, .75], [-.7, 3.04, .85], [.7, 3.04, .85]])} | ${STEEL}`);
  return L;
}

/* ---------- TRUK MILITER 6×6 generik 1940-an (kap mesin panjang, kabin baja, bak kayu berterpal) ----------
   P 6,9 × L 2,25 × T 2,95 m (terpal). Roda Ø 1,06 m. Part roda: r_fl/r_fr (depan), r_rl/r_rr, r_rl2/r_rr2 (tandem belakang). */
function truk() {
  const L = [], OL = M('paint', hex('#55593c'), .7, .15), CANV = M('canvas', hex('#6d6a52'), .95), WOOD = M('planks', hex('#6e6146'), .85),
    RUB = M('rubber', [.07, .07, .07], .9), DARK = M('black', [.05, .05, .05], .6), STEEL = M('iron', hex('#3b3a36'), .75, .3),
    GLASS = M('glass', [.1, .13, .16], .05, .3), LAMP = M('skyglass', [.95, .9, .75], .2);
  const R = .53, W = .3, TX = .86, YF = -2.55, YR = [1.25, 2.5];
  // rangka
  L.push(`frame = ${multi('box(0.12,6.4,0.22)', [[-.42, .1, .82], [.42, .1, .82]])} | add(${multi('box(0.96,0.1,0.18)', [-2.9, -1.5, 0, 1.9, 3.1].map(y => [0, y, .82]))}) | ${DARK}`);
  // kap mesin: profil samping ∩ penampang membulat; gril di depan
  L.push(`_hs = extrude2d(${pts2([[-3.45, .95], [-3.45, 1.62], [-3.3, 1.72], [-1.95, 1.78], [-1.95, .95]])}, z0=-1, z1=1) | rot(90,0,90)`);
  L.push(`_hx = extrude2d(${pts2(cr([[-.52, .95], [.52, .95], [.55, 1.5], [.48, 1.7], [.3, 1.78], [-.3, 1.78], [-.48, 1.7], [-.55, 1.5]], 3, true))}, z0=0, z1=4) | rot(90,0,0)`);
  L.push(`hood = _hs | intersect(_hx) | ${OL}`);
  L.push(`grille = box(0.9,0.06,0.62) | move(0,-3.48,1.28) | ${DARK}`);
  L.push(`grillebars = ${multi('box(0.03,0.04,0.6)', Array.from({length: 11}, (_, k) => [-.4 + k * .08, -3.52, 1.28]))} | ${OL}`);
  L.push(`bumper = box(2.1,0.18,0.2) | bevel(sharp,0.04) | move(0,-3.62,0.82) | add(${multi('box(0.1,0.2,0.18)', [[-.42, -3.5, .82], [.42, -3.5, .82]])}) | ${OL}`);
  // spatbor depan (lengkung) + papan injakan
  const fp = []; for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12; fp.push([YF + .78 * Math.cos(a), .53 + .7 * Math.sin(a)]); }
  const fpi = fp.map(([y, z]) => [YF + (y - YF) * .9, .53 + (z - .53) * .9]).reverse();
  L.push(`fenders = ${[-1, 1].map((s, i) => `${i ? 'add(' : ''}extrude2d(${pts2(fp.concat(fpi))}, z0=-0.22, z1=0.22) | rot(90,0,90) | move(${f(s * .98)},0,0)${i ? ')' : ''}`).join(' | ')} | ${OL}`);
  L.push(`steps = ${multi('box(0.3,1.2,0.05)', [[-1.05, -1.3, .9], [1.05, -1.3, .9]])} | ${OL}`);
  L.push(`lamps = ${multi('cyl(0.11,0.1,segs=16,axis=y)', [[-.78, -3.25, 1.42], [.78, -3.25, 1.42]])} | ${LAMP}`);
  L.push(`lamphouse = ${multi('cyl(0.13,0.2,segs=16,axis=y)', [[-.78, -3.16, 1.42], [.78, -3.16, 1.42]])} | ${OL}`);
  // kabin baja + jendela
  L.push(`_cab = box(2.0,1.25,1.2) | bevel(vertical,0.06) | move(0,-1.35,1.6)`);
  L.push(`cab = _cab | cut(box(1.7,0.3,0.5) | move(0,-1.95,1.92)) | cut(box(2.4,0.7,0.48) | move(0,-1.45,1.92)) | add(box(2.04,1.3,0.06) | move(0,-1.35,2.22)) | ${OL}`);
  L.push(`windows = box(1.72,0.04,0.48) | move(0,-1.9,1.92) | add(box(2.0,0.66,0.44) | move(0,-1.45,1.92)) | ${GLASS}`);
  L.push(`cabfloor = box(2.0,1.25,0.08) | move(0,-1.35,1.0) | ${DARK}`);
  L.push(`mirrors = ${multi('box(0.04,0.18,0.24)', [[-1.2, -1.95, 2.0], [1.2, -1.95, 2.0]])} | add(${multi('cyl(0.015,0.3,segs=6,axis=x)', [[-1.07, -1.95, 2.0], [1.07, -1.95, 2.0]])}) | ${DARK}`);
  // bak kayu + terpal ber-busur
  L.push(`bed = box(2.2,3.9,0.1) | move(0,1.2,1.2) | ${WOOD}`);
  L.push(`bedsides = box(0.06,3.9,0.55) | move(-1.07,1.2,1.52) | add(box(0.06,3.9,0.55) | move(1.07,1.2,1.52)) | add(box(2.2,0.06,0.55) | move(0,3.12,1.52)) | add(box(2.2,0.06,0.55) | move(0,-0.72,1.52)) | ${WOOD}`);
  const arch = [[-1.1, 1.75], [1.1, 1.75]]; for (let k = 0; k <= 10; k++) { const a = Math.PI * k / 10; arch.push([1.1 * Math.cos(a) * (k ? 1 : 1), 2.55 + .4 * Math.sin(a)]); }
  arch.splice(1, 0); const archO = [[-1.12, 1.74], [1.12, 1.74]].concat(Array.from({length: 11}, (_, k) => { const a = Math.PI * k / 10; return [1.12 * Math.cos(a), 2.55 + .42 * Math.sin(a)]; }));
  L.push(`_tarp = extrude2d(${pts2([[-1.12, 1.74], [1.12, 1.74], ...Array.from({length: 25}, (_, k) => { const a = Math.PI * k / 24; return [1.12 * Math.cos(a), 2.55 + .42 * Math.sin(a)]; })])}, z0=-3.12, z1=0.68) | rot(90,0,0)`);
  L.push(`tarp = _tarp | ${CANV}`);
  L.push(`tarpribs = ${[-.2, .75, 1.7, 2.65].map((y, i) => `${i ? 'add(' : ''}_tarp | intersect(box(3,0.07,4) | move(0,${f(y)},1)) | scale(1.012,1,1.006)${i ? ')' : ''}`).join(' | ')} | ${CANV}`);
  L.push(`tarpflap = box(2.1,0.04,0.7) | move(0,3.14,2.55) | ${CANV}`);
  // ban serep + jeriken di samping
  L.push(`spare = cyl(0.5,0.28,segs=24,axis=x) | cut(cyl(0.27,0.4,segs=16,axis=x)) | move(1.18,-0.5,1.55) | ${RUB}`);
  L.push(`jerry = box(0.16,0.36,0.48) | bevel(sharp,0.03) | move(-1.2,-0.5,1.42) | ${OL}`);
  // roda (part) — lebar & tapak kasar ala ban militer
  const wo = { rubber: RUB, hub: M('olive', hex('#4d5236'), .7, .2), rim: R * .58 };
  wheel(L, 'fl', -TX, YF, R, W, wo); wheel(L, 'fr', TX, YF, R, W, wo);
  wheel(L, 'rl', -TX, YR[0], R, W, wo); wheel(L, 'rr', TX, YR[0], R, W, wo); wheel(L, 'rl2', -TX, YR[1], R, W, wo); wheel(L, 'rr2', TX, YR[1], R, W, wo);
  L.push(`axles = ${multi('cyl(0.08,1.6,segs=10,axis=x)', [[0, YF, R], [0, YR[0], R], [0, YR[1], R]])} | add(${multi('box(0.4,0.4,0.3) | bevel(sharp,0.08)', [[0, YR[0], R], [0, YR[1], R]])}) | ${DARK}`);
  L.push(`rearguard = ${multi('box(0.5,0.9,0.05)', [[-1.0, 1.88, 1.12], [1.0, 1.88, 1.12]])} | ${OL}`);
  return L;
}

/* ---------- PESAWAT TEMPUR BALING-BALING generik PD2 (sayap rendah, posisi terbang, roda masuk) ----------
   P 9,2 × bentang 11,2 m; sumbu badan di z = 0 (engine menaruh di udara). Atas hijau zaitun, bawah abu muda, TANPA lambang.
   Part: r_prop (spinner + 3 bilah, putar di sumbu panjang). Kanopi kaca berbingkai. */
function pesawat() {
  const L = [], TOP = M('paint', hex('#56603f'), .6, .2), BOT = M('zinc', hex('#a3abab'), .6, .2), DARK = M('black', [.05, .05, .05], .6),
    GLASS = M('glass', [.1, .13, .16], .05, .3), FRAME = M('trim', hex('#3a4030'), .6, .2), STEEL = M('iron', hex('#2f2f2d'), .6, .4);
  const LF = 9.2;
  // badan: penampang elips per stasiun u (0 = hidung, 1 = ekor)
  const st = [[0, .5, .52, 0], [.06, .62, .64, 0], [.18, .62, .66, .02], [.32, .56, .7, .05], [.45, .5, .66, .06], [.58, .42, .55, .06],
    [.72, .3, .42, .08], [.86, .18, .3, .12], [.97, .08, .2, .16], [1, .04, .12, .17]];
  const ell = (a, b, zc) => Array.from({length: 32}, (_, i) => { const t = i / 32 * 2 * Math.PI; return [a * Math.cos(t), zc + b * Math.sin(t)]; });
  L.push(`_F = loft([${st.map(([u, a, b, zc]) => `(${f(-LF / 2 + u * LF)}, ${pts2(ell(a, b, zc))})`).join(', ')}], segs=48) | rot(90,0,0) | scale(1,-1,1)`);
  L.push(`fuse = _F | cut(box(4,12,2) | move(0,0,-1.0)) | ${TOP}`);
  L.push(`belly = _F | intersect(box(4,12,2) | move(0,0,-1.0)) | ${BOT}`);
  // sayap: loft profil sayap sepanjang bentang (diputar ke sumbu x), dihedral 5°
  const foil = (c, tk) => { const P = []; const N = 14; for (let i = 0; i <= N; i++) { const x = i / N, yt = 5 * tk * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4); P.push([x * c, yt * c]); }
    const up = P, lo = P.slice(1, -1).reverse().map(([x, y]) => [x, -y]); return up.concat(lo); };
  const wst = [-5.6, -4.2, -2.6, -1.0, 0, 1.0, 2.6, 4.2, 5.6].map(x => { const k = Math.abs(x) / 5.6, c = 2.25 - 1.2 * k ** 1.4, le = -1.35 + .25 * k + .1 * k * k, z = -.42 + Math.abs(x) * Math.tan(5 * Math.PI / 180);
    return [x, foil(c, .15 - .05 * k).map(([cx, cy]) => [-(z + cy), le + cx])]; });
  L.push(`_W = loft([${wst.map(([x, pts]) => `(${f(x)}, ${pts2(pts)})`).join(', ')}], segs=40) | rot(0,90,0)`);
  L.push(`wing = _W | cut(box(14,6,2) | move(0,0,-1.4)) | ${TOP}`);
  L.push(`wingunder = _W | intersect(box(14,6,2) | move(0,0,-1.4)) | ${BOT}`);
  // ekor: stabilisator horizontal + sirip tegak
  const tst = [-1.9, -.9, 0, .9, 1.9].map(x => { const k = Math.abs(x) / 1.9, c = 1.0 - .45 * k; return [x, foil(c, .1).map(([cx, cy]) => [-(.15 + cy), 3.55 + .2 * k + cx])]; });
  L.push(`tailplane = loft([${tst.map(([x, pts]) => `(${f(x)}, ${pts2(pts)})`).join(', ')}], segs=24) | rot(0,90,0) | ${TOP}`);
  L.push(`fin = extrude2d(${pts2(cr([[3.35, .1], [3.7, .55], [4.0, 1.25], [4.3, 1.42], [4.55, 1.3], [4.62, .6], [4.6, .1]], 3))}, z0=-0.06, z1=0.06) | rot(90,0,90) | ${TOP}`);
  L.push(`rudderline = box(0.14,0.03,1.2) | move(0,4.42,0.75) | ${FRAME}`);
  // kanopi: gelembung kaca + bingkai + sandaran belakang
  L.push(`_C = sphere(1) | scale(0.42,1.15,0.5) | cut(box(2,3,2) | move(0,0,-1)) | move(0,-0.15,0.52)`);
  L.push(`canopy = _C | ${GLASS}`);
  L.push(`canframe = _C | intersect(${multi('box(1,0.05,2)', [[0, -.85, .5], [0, -.35, .5], [0, .25, .5], [0, .75, .5]])} | add(box(0.05,3,2) | move(0,0,0.5))) | scale(1.03,1.01,1.03) | ${FRAME}`);
  // baling-baling (part): spinner + 3 bilah, sumbu panjang
  L.push(`r_prop_spinner = cone(0.36,0.02,0.75) | rot(90,0,0) | move(0,${f(-LF / 2 - .3)},0) | ${DARK}`);
  L.push(`r_prop_blades = box(0.2,0.06,1.45) | bevel(sharp,0.025) | rot(0,0,0) | move(0,0,0.85) | rot(0,15,0) | radial(3, r=0, axis=y) | move(0,${f(-LF / 2 - .15)},0) | ${DARK}`);
  // detail: knalpot berderet, saluran radiator di perut, laras senapan sayap, tiang antena, pitot
  L.push(`exhausts = ${multi('box(0.1,0.12,0.08)', [0, 1, 2, 3, 4, 5].flatMap(k => [[-.6, -3.9 + k * .16, .12], [.6, -3.9 + k * .16, .12]]))} | ${STEEL}`);
  L.push(`scoop = box(0.66,1.6,0.34) | bevel(sharp,0.12) | move(0,0.1,-0.6) | ${BOT}`);
  L.push(`scoopmouth = box(0.52,0.04,0.2) | move(0,-0.71,-0.62) | ${DARK}`);
  L.push(`guns = ${multi('cyl(0.035,0.7,segs=8,axis=y)', [[-2.5, -1.38, -.2], [-2.8, -1.34, -.18], [2.5, -1.38, -.2], [2.8, -1.34, -.18]])} | ${STEEL}`);
  L.push(`mast = box(0.04,0.3,0.45) | rot(-20,0,0) | move(0,1.25,0.75) | ${FRAME}`);
  L.push(`pitot = cyl(0.015,0.5,segs=6,axis=y) | move(4.3,-1.6,-0.15) | ${STEEL}`);
  return L;
}

export const MILITER = { 'kapal-kargo': kapalKargo, 'kapal-selam': kapalSelam, tank, truk, pesawat };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(MILITER)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit militer YT-Perang — "${k}" (dibuat oleh tools/forma/kit-militer.mjs; edit generatornya, bukan file ini)\n` + (LONGGAR.has(k) ? '# forma: no-strict\n' : '') + fn().join('\n') + '\n');
  console.log('✔', Object.keys(MILITER).length, 'aset →', OUT);
}
