"""Cek hasil tanam tekstur terhadap bentuk asalnya: nama bagian, kotak batas tiap bagian (≤ 2 mm), jumlah segitiga, dan tiga gambar tekstur.
Pakai: python tools/forma/massal/cek-sama.py <folder asal> <folder hasil> kunci…   (butuh numpy; kode keluar 1 kalau ada yang beda)
Segitiga yang persis dobel di asalnya boleh hilang; bpy membuangnya."""
import sys,json,struct,numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
def buka(f):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+L]),b[28+L:]
def mat(n):
    if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
    x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]);M=np.eye(4);M[:3,:3]=R*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
def isi(f):
    j,B=buka(f);O={};S=[0]
    def jalan(i,M):
        n=j['nodes'][i];M=M@mat(n)
        if 'mesh' in n:
            P=[]
            for p in j['meshes'][n['mesh']]['primitives']:
                a=j['accessors'][p['attributes']['POSITION']];v=j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride',12)
                q=np.frombuffer(B,np.uint8,count=(a['count']-1)*st+12,offset=o);q=np.lib.stride_tricks.as_strided(q,(a['count'],12),(st,1)).copy().view(np.float32);P.append(q)
                S[0]+=(j['accessors'][p['indices']]['count'] if 'indices' in p else a['count'])//3
            P=np.concatenate(P)@M[:3,:3].T+M[:3,3];O.setdefault(n.get('name'),[]).append(np.concatenate([P.min(0),P.max(0)]))
        for c in n.get('children',[]): jalan(c,M)
    for r in j['scenes'][0]['nodes']: jalan(r,np.eye(4))
    return O,S[0],j
def unik(f):   # segitiga berbeda (letak dunia, dibulatkan 0,1 mm)
    j,B=buka(f);R=set()
    def rd(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);c={'SCALAR':1,'VEC3':3}[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or t.itemsize*c
        q=np.frombuffer(B,np.uint8,count=(a['count']-1)*st+t.itemsize*c,offset=o);return np.lib.stride_tricks.as_strided(q,(a['count'],t.itemsize*c),(st,1)).copy().view(t).reshape(-1,c)
    def go(i,M):
        n=j['nodes'][i];M=M@mat(n)
        for p in j['meshes'][n['mesh']]['primitives'] if 'mesh' in n else []:
            v=np.round(rd(p['attributes']['POSITION']).astype(float)@M[:3,:3].T+M[:3,3],4);x=rd(p['indices']).ravel() if 'indices' in p else np.arange(len(v));R.update(tuple(sorted(map(tuple,q))) for q in v[x].reshape(-1,3,3))
        for c in n.get('children',[]): go(c,M)
    for r in j['scenes'][0]['nodes']: go(r,np.eye(4))
    return len(R)
g=0
for k in sys.argv[3:]:
    a,sa,_=isi(f'{sys.argv[1]}/{k}.glb');b,sb,j=isi(f'{sys.argv[2]}/{k}.glb');m=[]
    na={n for n in a if n};nb={n for n in b if n}
    if na-nb or nb-na: m.append(f'nama hilang {sorted(na-nb)[:4]} baru {sorted(nb-na)[:4]}')
    d=max([float(np.abs(np.sort(np.array(a[n]),0)-np.sort(np.array(b[n]),0)).max()) if len(a[n])==len(b[n]) else 9. for n in na&nb],default=9.)
    if d>.002: m.append(f'geser {d:.3f} m')
    if abs(sa-sb)>sa*.02:
        ua,ub=(unik(f'{d}/{k}.glb') for d in sys.argv[1:3])
        if abs(ua-ub)>ua*.005: m.append(f'segitiga {sa}→{sb} (tanpa dobel {ua}→{ub})')
    if len(j.get('images',[]))!=3: m.append('tekstur?')
    if m: g+=1; print('✘',k,'; '.join(m))
print(f'{len(sys.argv[3:])-g}/{len(sys.argv[3:])} sama')
sys.exit(bool(g))
