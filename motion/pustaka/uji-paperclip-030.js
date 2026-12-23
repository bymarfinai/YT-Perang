/* Episode 030 — fixture studio asli; review visual belum dilaksanakan. */
{ const lama=SCENE.muat; SCENE.muat=()=>Promise.all([lama(),formaSiap()]); }
const P030_DEF=[
  [
    "roket-saturnus-pajangan",
    0.08,
    [
      0,
      46,
      0
    ],
    8
  ],
  [
    "wahana-modul-bulan",
    1.15,
    [
      0,
      3.6,
      1.1
    ],
    1.2
  ],
  [
    "menara-pameran-angkasa",
    0.09,
    [
      0,
      48,
      0
    ],
    9
  ],
  [
    "fasad-reruntuhan-eropa-1945",
    0.85,
    [
      0,
      2.8,
      3.4
    ],
    2
  ],
  [
    "terowongan-industri-lengkung",
    0.75,
    [
      0,
      5,
      0
    ],
    2.5
  ],
  [
    "barang-gangway-kapal-klasik",
    1,
    [
      0,
      0.8,
      2
    ],
    1.3
  ],
  [
    "perabot-timbangan-klasik",
    4,
    [
      0,
      0.7,
      0
    ],
    0.32
  ],
  [
    "barang-lilin-peringatan",
    12,
    [
      0,
      0.24,
      0
    ],
    0.08
  ],
  [
    "barang-paspor-klasik",
    20,
    [
      0,
      0.01,
      0
    ],
    0.06
  ],
  [
    "barang-klip-kertas",
    65,
    [
      0,
      0,
      0
    ],
    0.018
  ],
  [
    "barang-stempel-kayu",
    25,
    [
      0,
      0.05,
      0
    ],
    0.04
  ]
];
const P030_LAMPS=new Set(['menara-pameran-angkasa','terowongan-industri-lengkung','barang-lilin-peringatan']);
const P030_AS=P030_DEF.map(([k,s,target,r],i)=>({k,s,target,r,obj:formaAktor(k,{induk:STUDIO,s,benih:300+i,kotor:0,halus:20,poros:k==='perabot-timbangan-klasik'?{beam:[0,.70,0],pan0:[-.44,.69,0],pan1:[.44,.69,0]}:undefined})}));
const P030_ALL=P030_AS.map(a=>a.obj);
function p030Bidik(a,label,o={}){
  const b={ket:a.k+' — '+label,set:'studio',pal:o.pal||'siang',tampil:[a.obj],semua:P030_ALL,fov:40,kam:[0,5,10],lihat:[0,1,0]};
  b.siap=()=>{
    const parts=a.obj.userData.parts;
    if(parts.beam){
      const z=o.pose?.22:0;
      parts.beam.rotation.z=z;
      for(const [i,x] of [[0,-.44],[1,.44]])if(parts['pan'+i]){
        const p=parts['pan'+i];p.position.set(x*Math.cos(z),.70+x*Math.sin(z)-.01,0);
      }
    }
    a.obj.userData.malam(o.lampu||0);
    for(const id of ['lamps','flame'])if(parts[id])parts[id].traverse(m=>{if(m.isMesh)for(const mat of [].concat(m.material)){if(mat.emissiveIntensity!==undefined)mat.emissiveIntensity=o.lampu?1.2:0;}});
    a.obj.updateMatrixWorld(true);
    const bb=new THREE.Box3().setFromObject(a.obj);
    const c=o.detail?V3(...a.target).multiplyScalar(a.s):bb.getCenter(V3());
    const r=o.detail?a.r*a.s:bb.getBoundingSphere(new THREE.Sphere()).radius;
    const az=(o.az??38)*DEG,el=(o.el??22)*DEG,fh=2*Math.atan(Math.tan(20*DEG)*9/16),d=r/Math.sin(fh/2)*1.10;
    b.kam=[c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az)];
    b.lihat=[c.x,c.y,c.z];b.bay=[c.x,c.y,c.z,Math.max(4,r*1.4),Math.max(30,r*4)];
  };
  return b;
}
const P030_B=[];
for(const a of P030_AS){
  P030_B.push(p030Bidik(a,'¾ depan'),p030Bidik(a,'¾ belakang',{az:218}),p030Bidik(a,'atas',{el:72}),p030Bidik(a,'senja / padam',{pal:'senja'}),p030Bidik(a,'detail',{detail:true}));
  if(P030_LAMPS.has(a.k))P030_B.push(p030Bidik(a,'senja / nyala',{pal:'senja',lampu:1}));
  if(a.k==='perabot-timbangan-klasik')P030_B.push(p030Bidik(a,'pivot beam dan piring',{pose:true,detail:true}));
}
ujiPasang(P030_B);
