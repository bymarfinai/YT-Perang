"""Cek rantai menembus spatbor: dilihat lurus dari atas, adakah mata rantai yang muncul di atas pelat badan yang seharusnya menutupinya?
Pakai: python tools/forma/cek-rantai.py <folder glb> kunci…   (butuh numpy)
Keluaran per aset: dalam tembusan (cm, persentil 98), luas yang tembus (dm²), bagian badan yang ditembus, jumlah sisi. Di atas 0,3 cm dan 1 dm² = tembus (kode keluar 1)."""
import sys,json,struct,re,numpy as np
from collections import Counter
CT={5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32}
def buka(f):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+L]),b[28+L:]
def acc(j,B,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);n={'VEC3':3,'SCALAR':1}[a['type']]
    return np.ndarray((a['count'],n),t,B,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride') or t.itemsize*n,t.itemsize)).copy()
def mat(n):
    x,y,z,w=n.get('rotation',[0,0,0,1]);M=np.eye(4)
    if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
    M[:3,:3]=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
KAKI=re.compile(r'^(r_)?(\w*_)?(rantai|rol|lengan|bogi|per|daun|as|poros|w\d+)[a-z]*\d*(_|$)|^r_[a-z]*w\d+')
S=.02
def tinggi(T,x0,z0,nx,nz):   # peta tinggi dari segitiga (n,3,3): titik contoh rapat per segitiga
    H=np.full((nx,nz),-9.,np.float32);e=np.linalg.norm(T[:,[1,2,0]]-T,axis=2).max(1);N=np.clip(np.ceil(e/(S*.9)).astype(int),1,900)
    for lv in (1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,600,900):
        lo={1:0,2:1,3:2,4:3,6:4,8:6,12:8,16:12,24:16,32:24,48:32,64:48,96:64,128:96,192:128,256:192,384:256,600:384,900:600}[lv];Q=T[(N>lo)&(N<=lv)]
        if not len(Q): continue
        a,b=np.meshgrid(np.arange(lv+1),np.arange(lv+1));m=a+b<=lv;u,v=a[m]/lv,b[m]/lv;w=np.stack([1-u-v,u,v],1)
        for c in range(0,len(Q),max(1,2000000//len(w))):
            P=np.einsum('sk,tkd->tsd',w,Q[c:c+max(1,2000000//len(w))]).reshape(-1,3);i=((P[:,0]-x0)/S).astype(int);k=((P[:,2]-z0)/S).astype(int);o=(i>=0)&(k>=0)&(i<nx)&(k<nz);np.maximum.at(H,(i[o],k[o]),P[o,1])
    return H
def ukur(f):
    j,B=buka(f);R=[];L=[];nama=[];ch={}
    def go(i,M,nm):
        n=j['nodes'][i];M=M@mat(n);nm=n.get('name') or nm
        if 'mesh' in n:
            for p in j['meshes'][n['mesh']]['primitives']:
                P=acc(j,B,p['attributes']['POSITION'])@M[:3,:3].T+M[:3,3];T=P[acc(j,B,p['indices'])[:,0]].reshape(-1,3,3)
                if re.match(r'^(r_)?rantai(?!_cadangan)',nm): R.append(T)
                elif not KAKI.match(nm): L.append((nm,T))
        for c in n.get('children',[]): go(c,M,nm)
    for r in j['scenes'][0]['nodes']: go(r,np.eye(4),'')
    if not R or not L: return None
    R=np.concatenate(R);mn,mx=R.reshape(-1,3).min(0),R.reshape(-1,3).max(0);nx,nz=((mx-mn)[[0,2]]/S).astype(int)+2;arg=(mn[0],mn[2],nx,nz)
    HR=tinggi(R,*arg);HL=np.full((nx,nz),-9.,np.float32);ID=np.zeros((nx,nz),int)
    for q,(nm,T) in enumerate(L):
        a,b=T.reshape(-1,3).min(0),T.reshape(-1,3).max(0)
        if a[0]>mx[0] or b[0]<mn[0] or a[2]>mx[2] or b[2]<mn[2]: continue
        p,r=T.min(1),T.max(1);T=T[(p[:,0]<mx[0])&(r[:,0]>mn[0])&(r[:,1]>(mn[1]+mx[1])/2)]
        if not len(T): continue
        h=tinggi(T,*arg);m=h>HL;HL[m]=h[m];ID[m]=q
    t=mn[1]+(mx[1]-mn[1])*.5;d=HR-HL;ok=(HL>t)&(d>.002)&(d<.2)          # pelat di paruh atas rantai, tertembus 2 mm – 20 cm
    if not ok.any(): return 0,0,'-',''
    c=Counter(L[q][0] for q in ID[ok]);return float(np.percentile(d[ok],98))*100,ok.sum()*S*S*100,' '.join(f'{a}:{n*S*S*100:.1f}' for a,n in c.most_common(3)),''
if __name__=='__main__':
    g=0
    for k in sys.argv[2:]:
        try: r=ukur(f'{sys.argv[1]}/{k}.glb')
        except Exception as e: print('GALAT',k,repr(e)[:100]);continue
        if r is None: continue
        x=r[0]>.3 and r[1]>1;g+=x;print(f"{'✘' if x else '✔'} {k} {r[0]:.1f} cm {r[1]:.1f} dm2 {r[2]}",flush=True)
    sys.exit(g>0)
