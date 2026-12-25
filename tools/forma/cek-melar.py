#!/usr/bin/env python3
"""Cek tekstur melar: bagian yang gambarnya tertarik ke satu arah lebih dari 2,5 kali.
Pakai: python tools/forma/cek-melar.py <kunci atau berkas.glb ...>   (butuh numpy; dijalankan SESUDAH tanam-tekstur)
Lulus bila di bawah 1% luas permukaan. Kode keluar 1 kalau ada yang tidak lulus."""
import sys,json,struct,numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
def buka(f):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+L]),b[28+L:]
def mat(n):
    if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
    x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]);M=np.eye(4);M[:3,:3]=R*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
def cek(f,batas=2.5):
    j,B=buka(f);R=[]
    def rd(i,c):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or t.itemsize*c
        q=np.frombuffer(B,np.uint8,count=(a['count']-1)*st+t.itemsize*c,offset=o);return np.lib.stride_tricks.as_strided(q,(a['count'],t.itemsize*c),(st,1)).copy().view(t).reshape(-1,c)
    def go(i,M):
        n=j['nodes'][i];M=M@mat(n)
        if 'mesh' in n:
            for p in j['meshes'][n['mesh']]['primitives']:
                if 'TEXCOORD_0' not in p['attributes']: continue
                v=rd(p['attributes']['POSITION'],3).astype(float)@M[:3,:3].T;u=rd(p['attributes']['TEXCOORD_0'],2).astype(float);x=rd(p['indices'],1).ravel().reshape(-1,3)
                e1,e2=v[x[:,1]]-v[x[:,0]],v[x[:,2]]-v[x[:,0]];l=np.linalg.norm(e1,axis=1)+1e-12;X=e1/l[:,None];N=np.cross(e1,e2);ar=np.linalg.norm(N,axis=1);Y=np.cross(N/(ar[:,None]+1e-15),X)
                P=np.stack([np.stack([l,0*l],1),np.stack([(e2*X).sum(1),(e2*Y).sum(1)],1)],2);U=np.stack([u[x[:,1]]-u[x[:,0]],u[x[:,2]]-u[x[:,0]]],2);ok=ar>1e-7
                J=U[ok]@np.linalg.inv(P[ok]);s=np.linalg.svd(J,compute_uv=False);r=s[:,0]/np.maximum(s[:,1],1e-9);a=ar[ok]/2
                R.append((n.get('name'),float((a*(r>batas)).sum()),float(a.sum()),float(np.average(np.minimum(r,50),weights=a))))
        for c in n.get('children',[]): go(c,M)
    for r in j['scenes'][0]['nodes']: go(r,np.eye(4))
    return R

if __name__ == '__main__':
    import os
    akar = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); jelek = 0
    for f in sys.argv[1:]:
        if not f.endswith('.glb'): f = f'{akar}/assets/forma/{f}.glb'
        R = cek(f); t = sum(r[2] for r in R); k = os.path.basename(f)[:-4]
        if not t: print(f'{k}: belum bertekstur'); jelek += 1; continue
        p = 100 * sum(r[1] for r in R) / t; jelek += p >= 1; w = sorted(R, key=lambda r: -r[1])[:4]
        print(f"{'✔' if p < 1 else '✘'} {k} {p:.1f}%", ', '.join(f'{n} x{r:.0f}' for n, q, _, r in w if q > .005 * t))
    sys.exit(1 if jelek else 0)
