"""Kembalikan urutan dan nama simpul GLB bertekstur supaya sama persis dengan bentuk asalnya (dijalankan SESUDAH tanam-tekstur.py).
Blender mengurutkan ulang simpul menurut nama, padahal resep bongkar pesawat (`peta`) dan kapal (`pas`/`kotak`, simpul tanpa nama) membacanya menurut urutan dan nama asal.
Pakai: python tools/forma/massal/urut.py <folder asal> <folder hasil> kunci…   (butuh numpy; berkas di folder hasil ditimpa; kode keluar 1 kalau ada yang tidak berpasangan)
Pasangan dicari dari nama, lalu letak kotak batasnya (≤ 2 mm; ≤ 5 mm bila di asalnya simpul itu tanpa nama)."""
import sys,json,struct,re,numpy as np
from collections import defaultdict
CT={5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32,5120:np.int8}
def buka(f):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+L]),b[28+L:],b[20+L:]
def mat(n):
    if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
    x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]);M=np.eye(4);M[:3,:3]=R*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
def simpul(j,B):   # → [(indeks simpul, nama, kotak batas 6 angka)] menurut urutan jelajah
    O=[];ingat={}
    def titik(m):
        if m not in ingat:
            P=[]
            for p in j['meshes'][m]['primitives']:
                a=j['accessors'][p['attributes']['POSITION']];v=j['bufferViews'][a['bufferView']];t=CT[a['componentType']];s=np.dtype(t).itemsize*3;st=v.get('byteStride',s);o=v.get('byteOffset',0)+a.get('byteOffset',0)
                q=np.frombuffer(B,np.uint8,count=(a['count']-1)*st+s,offset=o);P.append(np.lib.stride_tricks.as_strided(q,(a['count'],s),(st,1)).copy().view(t).reshape(-1,3).astype(float))
            ingat[m]=np.concatenate(P)
        return ingat[m]
    def go(i,M):
        n=j['nodes'][i];M=M@mat(n)
        if 'mesh' in n: P=titik(n['mesh'])@M[:3,:3].T+M[:3,3];O.append((i,n.get('name') or '',np.concatenate([P.min(0),P.max(0)])))
        for c in n.get('children',[]): go(c,M)
    for r in j['scenes'][0]['nodes']: go(r,np.eye(4))
    return O
def urutkan(asal,hasil):
    ja,Ba,_=buka(asal);jb,Bb,sisa=buka(hasil);A,H=simpul(ja,Ba),simpul(jb,Bb)
    if len(A)!=len(H): return f'jumlah simpul {len(A)}→{len(H)}'
    if any(n.get('children') for n in jb['nodes']): return 'simpul bertingkat'
    sis=defaultdict(list)
    for i,(_,n,k) in enumerate(H): sis[n].append(i)
    bebas=set(range(len(H)));KH=np.array([h[2] for h in H]);pas=[None]*len(A);d=lambda i,q:float(np.abs(KH[q]-A[i][2]).max())
    asli=lambda n:n and not re.fullmatch(r'r_[a-z0-9]+_x',n)   # sudah dirapatkan: namanya dibuang atau dipendekkan jadi r_<id>_x
    for i in sorted(range(len(A)),key=lambda i:not asli(A[i][1])):
        n=A[i][1];C=[q for q in sis[n] if q in bebas] if asli(n) else []
        if not asli(n): id=re.match(r'r_[a-z0-9]+_',n);C=[q for q in bebas if (H[q][1].startswith(id[0]) if id else not H[q][1].startswith('r_'))]
        if not C: return f'tidak ada pasangan {n or i}'
        q=min(C,key=lambda q:(round(d(i,q),4),q))
        if d(i,q)>(.002 if asli(n) else .005): return f'{n or i} geser {d(i,q):.3f} m'
        pas[i]=q;bebas.discard(q)
    baru=[]
    for i,q in enumerate(pas):
        n=dict(jb['nodes'][H[q][0]]);n.pop('name',None)
        if A[i][1]: n['name']=A[i][1]
        baru.append(n)
    jb['nodes']=baru;jb['scenes']=[{**jb['scenes'][0],'nodes':list(range(len(baru)))}];jb['scene']=0
    s=json.dumps(jb,separators=(',',':')).encode();s+=b' '*(-len(s)%4);open(hasil,'wb').write(b'glTF'+struct.pack('<III',2,20+len(s)+len(sisa),len(s))+b'JSON'+s+sisa)
if __name__=='__main__':
    g=0
    for k in sys.argv[3:]:
        e=urutkan(f'{sys.argv[1]}/{k}.glb',f'{sys.argv[2]}/{k}.glb')
        if e: g+=1;print('✘',k,e)
    print(f'{len(sys.argv[3:])-g}/{len(sys.argv[3:])} urut');sys.exit(bool(g))
