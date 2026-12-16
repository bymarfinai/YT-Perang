/* P9 / 025 Cod Wars — Gerbang 1, fixture resmi; tidak mengganti renderer/efek.
   GLB_UJI=motion/pustaka/glb-codwars.txt UJI_JS=motion/pustaka/uji-codwars.js motion/tools/uji-aset.sh 002-ghost-army forma
   Belum dieksekusi di template motion-format; jangan klaim approved.
*/
{ const lama = SCENE.muat; SCENE.muat = () => Promise.all([lama(), formaSiap()]); }
const P9_DEF = [
  [
    "kapal-penjaga-pantai-islandia",
    "Kapal penjaga pantai Islandia",
    0.13
  ],
  [
    "kapal-fregat-inggris",
    "Fregat Inggris",
    0.075
  ],
  [
    "kapal-pukat-inggris",
    "Kapal pukat Inggris",
    0.14
  ],
  [
    "alat-pemotong-jaring",
    "Properti pemotong jaring (nonfungsional)",
    5
  ],
  [
    "barang-jaring-pukat",
    "Jaring pukat",
    1.3
  ],
  [
    "ikan-kod",
    "Ikan kod",
    5
  ],
  [
    "fasad-islandia",
    "Rumah Islandia",
    0.65
  ],
  [
    "gudang-ikan-islandia",
    "Gudang ikan Islandia",
    0.35
  ],
  [
    "gudang-ikan-inggris",
    "Gudang ikan Inggris",
    0.35
  ],
  [
    "fasad-inggris-pesisir",
    "Rumah Inggris",
    0.65
  ],
  [
    "pesawat-patroli-maritim",
    "Pesawat patroli maritim",
    0.22
  ],
  [
    "menara-radar-kubah",
    "Menara radar kubah",
    0.6
  ],
  [
    "kapal-selam-soviet",
    "Kapal selam Soviet",
    0.09
  ],
  [
    "barang-peti-ikan",
    "Peti ikan",
    4
  ],
  [
    "barang-pelampung",
    "Pelampung jaring",
    3
  ],
  [
    "barang-bolder",
    "Bolder",
    5
  ],
  [
    "barang-winch-kapal",
    "Winch kapal",
    2.5
  ],
  [
    "barang-tali-gulung",
    "Gulungan tali",
    4
  ],
  [
    "barang-pelampung-ring",
    "Pelampung ring",
    5
  ]
];
const P9_ASET = P9_DEF.map(([k, judul, s], i) => ({
  k, judul, s, obj: formaAktor(k, {induk: STUDIO, s, benih: 250+i, kotor: 0, halus: 14})
}));
const P9_SEMUA = P9_ASET.map(a => a.obj);
const P9_BIDIK = (a, label, az, el, k=1.06, target=null) => ({
  ket: a.judul+' — '+label, set: 'studio', pal: 'siang', tampil:[a.obj], semua:P9_SEMUA,
  fov: 40, kam:[0,5,10], lihat:[0,1,0],
  siap: () => {
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=bb.getCenter(V3()), dim=bb.getSize(V3()), r=bb.getBoundingSphere(new THREE.Sphere()).radius;
    if (target) c.set(bb.min.x+dim.x*target[0], bb.min.y+dim.y*target[1], bb.min.z+dim.z*target[2]);
    const A=az*DEG, E=el*DEG, fh=2*Math.atan(Math.tan(20*DEG)*9/16), d=r/Math.sin(fh/2)*k;
    const b=P9_BIDIK_LIST.find(x=>x.ket===a.judul+' — '+label);
    b.kam=[c.x+d*Math.cos(E)*Math.sin(A), c.y+d*Math.sin(E), c.z+d*Math.cos(E)*Math.cos(A)];
    b.lihat=[c.x,c.y,c.z];
    b.bay=[c.x,c.y,c.z,Math.max(4,r*1.3),Math.max(30,r*4)];
  }
});
const P9_BIDIK_LIST=P9_ASET.flatMap(a=>[
  P9_BIDIK(a,'utuh ¾ depan',38,23),
  P9_BIDIK(a,'utuh ¾ belakang',218,23),
  P9_BIDIK(a,'sisi kiri',-90,12),
  P9_BIDIK(a,'sisi kanan',90,12),
  P9_BIDIK(a,'detail depan',32,18,.50,[.5,.6,.73]),
  P9_BIDIK(a,'detail belakang',145,24,.50,[.5,.58,.27])
]);
ujiPasang(P9_BIDIK_LIST);
