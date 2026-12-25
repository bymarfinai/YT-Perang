// Kit 041 Tanker Ohio (Operasi Pedestal, Malta, Agustus 1942).
// Aset diturunkan dari sumber stok alutsista (kit-alut-laut-32/37); aset stoknya sendiri TIDAK diubah.
// Frame Sculta: x = lebar, HALUAN = -y, z = atas, lunas z = 0. Sisi KIRI kapal = +x. Di engine haluan menghadap +z.
//   tanker-ohio-42   157 × 20,8 m menurut data Ohio (stok T2 159,6 × 20,7 m; beda 1,6% dibiarkan). Tambahan:
//     lubang torpedo di sisi kiri tengah kapal, ±7 × 8 m (ukuran dari sumber), bentuk robeknya perkiraan
//     r_tambal_…  kulit utuh yang menutup lubang: tampak sebelum torpedo, disembunyikan sesudahnya
//     r_robek_…   pelat robek terlipat ke dalam + rusuk + dinding hangus: sembunyi sebelum torpedo
//     r_retak_…   garis retak di geladak: sembunyi sampai "Her back is broken" (skala x = menjalar)
//   perusak-pengapit-40 (kecil), perusak-penarik-39 (besar): bentuk stok, dibuat ulang supaya bisa ditanam tekstur
// Pakai: node tools/forma/kit-pedestal.mjs → forma-build → cek-kedip → BESAR=1 tanam-tekstur
import fs from 'node:fs';
const SRC = 'assets/forma/src';
const KOP = kunci => `# Kit 041 — "${kunci}" (dibuat oleh tools/forma/kit-pedestal.mjs dari sumber kit-alut-laut-*; edit generatornya, bukan file ini)`;
const baca = kunci => fs.readFileSync(`${SRC}/${kunci}.forma`, 'utf8').split('\n').slice(1);
const f = n => +n.toFixed(3);
const CAT = 'mat("paint", color=(0.4667,0.5176,0.5451), roughness=0.62, metallic=0.1)';
const GELAP = 'mat("black", color=(0.06,0.06,0.065), roughness=0.95, metallic=0.05)';
const BAJA = 'mat("iron", color=(0.23,0.2,0.18), roughness=0.85, metallic=0.4)';

// pusat lubang: belakang rumah anjungan, memotong garis air
const LUBANG = { y: 4, z: 7.6, ry: 4, rz: 3.5 };

function acak(benih) {
  let s = benih;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// tepi lubang bergerigi, titik (y, z)
function tepiLubang(k = 1) {
  const r = acak(41);
  return Array.from({ length: 22 }, (_, i) => {
    const a = i / 22 * Math.PI * 2;
    const g = k * (i % 2 ? .84 + r() * .1 : 1 + r() * .14);
    return [f(LUBANG.y + Math.cos(a) * LUBANG.ry * g), f(LUBANG.z + Math.sin(a) * LUBANG.rz * g)];
  });
}

function tanker() {
  const teks = l => `[${l.map(p => `(${p[0]},${p[1]})`).join(',')}]`;
  const isi = baca('kapal-tangki-konvoi-42');
  const keluar = [KOP('tanker-ohio-42'),
    // extrude2d menghasilkan bidang x-y tebal z; rot(90,0,90) memetakan (y,z) ke dunia dan tebalnya ke x
    `_lubang = extrude2d(${teks(tepiLubang())}, z0=5.5, z1=13) | rot(90,0,90)`];
  for (const baris of isi) {
    const m = baris.match(/^(lunas|garis_air) = (.*)( \| mat\(.*\))$/);
    if (baris.startsWith('lambung = ')) {
      keluar.push(baris.replace('_kulit |', '_kulit | cut(_lubang) |'));
      keluar.push(`r_tambal_atas = _kulit | intersect(_lubang) | ${CAT}`);
    } else if (m) {
      keluar.push(`_${m[1]} = ${m[2]}`);
      keluar.push(`${m[1]} = _${m[1]} | cut(_lubang)${m[3]}`);
      keluar.push(`r_tambal_${m[1]} = _${m[1]} | intersect(_lubang)${m[3]}`);
    } else keluar.push(baris);
  }
  // setengah lebar lambung di (y, z), dibaca dari irisan loft sumbernya supaya pelat menempel tepat di kulit
  const iris = isi.filter(b => /^(_atas|lunas) = /.test(b)).flatMap(b => [...b.matchAll(/\(([\d.]+),\[((?:\([^)]*\),?)+)\]\)/g)]
    .map(m => ({ z: +m[1], p: [...m[2].matchAll(/\(([-\d.]+),([-\d.]+)\)/g)].map(q => [+q[1], +q[2]]).filter(q => q[0] > 0).sort((u, v) => u[1] - v[1]) })))
    .sort((u, v) => u.z - v.z);
  const lebar = (cincin, y) => {
    const i = cincin.p.findIndex(q => q[1] >= y), [x0, y0] = cincin.p[i - 1], [x1, y1] = cincin.p[i];
    return x0 + (x1 - x0) * (y - y0) / (y1 - y0);
  };
  const kulitX = (y, z) => {
    const i = Math.max(1, iris.findIndex(c => c.z >= z)), c0 = iris[i - 1], c1 = iris[i];
    const t = c1.z === c0.z ? 0 : (z - c0.z) / (c1.z - c0.z);
    return lebar(c0, y) + (lebar(c1, y) - lebar(c0, y)) * t;
  };
  // pelat robek: akarnya sisi lubang itu sendiri. Ledakan dari luar mendorong pelat ke DALAM; hanya beberapa yang tertekuk keluar
  const r = acak(7), T = tepiLubang();
  const pelat = T.map((A, i) => {
    const B = T[(i + 1) % T.length], c = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const d = Math.hypot(c[0] - LUBANG.y, c[1] - LUBANG.z), u = [(c[0] - LUBANG.y) / d, (c[1] - LUBANG.z) / d], l = .5 + r() * 1.2, arah = r() < .22 ? .6 : -1;
    const titik = (P, k, x, s) => {
      const y = c[0] + (P[0] - c[0]) * s + u[0] * k * arah, z = c[1] + (P[1] - c[1]) * s + u[1] * k * arah;
      return `(${f(kulitX(P[0], P[1]) - .04 + x * arah)},${f(y)},${f(z)})`;
    };
    const sisi = P => `[${titik(P, 0, 0, 1)},${titik(P, l * .12, l * .4, .86)},${titik(P, l * .4, l * .72, .5)},${titik(P, l * .75, l * .85, .1)}]`;
    return `sheet([${sisi(A)},${sisi(B)}], 0.06)`;
  });
  keluar.push(`r_robek_pelat = ${pelat[0]}${pelat.slice(1).map(p => ` | add(${p})`).join('')} | ${BAJA}`);
  // dinding dalam hangus: selongsong gelap di dalam lubang + dinding belakang
  keluar.push(`r_robek_dalam = extrude2d(${teks(tepiLubang(.995))}, z0=5.52, z1=9.9) | cut(extrude2d(${teks(tepiLubang(.95))}, z0=5.8, z1=11)) | rot(90,0,90) | ${GELAP}`);
  // rusuk dan pipa pompa di dalam lubang
  const rusuk = [-2.6, -.9, .8, 2.5].map(d => `box(.3,.16,6.4) | move(7.4,${f(LUBANG.y + d)},${LUBANG.z})`);
  keluar.push(`r_robek_rusuk = ${rusuk[0]}${rusuk.slice(1).map(p => ` | add(${p})`).join('')} | add(cyl(.32,7,axis=y,segs=16) | move(6.6,${LUBANG.y},${LUBANG.z - 1.2})) | add(cyl(.22,7,axis=y,segs=16) | move(6.9,${LUBANG.y},${LUBANG.z + 1.3})) | ${BAJA}`);
  // retak melintang: zig-zag tipis 4 cm di atas geladak
  const zig = (n, a, b, lebar, benih) => {
    const q = acak(benih), atas = [], bawah = [];
    for (let i = 0; i <= n; i++) {
      const p = a + (b - a) * i / n, g = (i % 2 ? .55 : -.55) + (q() - .5) * .7, w = lebar * (.5 + q() * .8) * (i % n ? 1 : .3);
      atas.push([f(p), f(g + w)]); bawah.unshift([f(p), f(g - w)]);
    }
    return teks([...bawah.reverse(), ...atas.reverse()]);
  };
  keluar.push(`r_retak_dek = extrude2d(${zig(18, -10.1, 10.1, .3, 19)}, z0=12.2, z1=12.26) | move(0,${LUBANG.y},0) | ${GELAP}`);
  fs.writeFileSync(`${SRC}/tanker-ohio-42.forma`, keluar.join('\n'));
}

function salin(asal, kunci) {
  fs.writeFileSync(`${SRC}/${kunci}.forma`, [KOP(kunci), ...baca(asal)].join('\n'));
}

tanker();
salin('perusak-pengawal-pendek-40', 'perusak-pengapit-40');
salin('perusak-satu-cerobong-armada-39', 'perusak-penarik-39');
