"""Seperti urut.py, untuk aset yang bentuknya sempat bergeser beberapa cm sebelum ditekstur: semua pasangan dicari sekaligus (jumlah geser terkecil).
Pakai: python tools/forma/massal/urut-longgar.py <folder asal> <folder hasil> kunci…  (butuh numpy + scipy; '?' = ada pasangan yang meragukan, jangan dipakai)"""
import sys,re,json,struct,numpy as np
from urut import buka,simpul
from scipy.optimize import linear_sum_assignment as LSA
asli=lambda n:n and not re.fullmatch(r'r_[a-z0-9]+_x',n)
def ntri(j,i): return sum(j['accessors'][p['indices']]['count']//3 for p in j['meshes'][j['nodes'][i]['mesh']]['primitives'])
for k in sys.argv[3:]:
    ja,Ba,_=buka(f'{sys.argv[1]}/{k}.glb');jb,Bb,sisa=buka(f'{sys.argv[2]}/{k}.glb');A,H=simpul(ja,Ba),simpul(jb,Bb);n=len(A)
    if n!=len(H): print('✘',k,'jumlah',n,len(H));continue
    KA=np.array([a[2] for a in A]);KH=np.array([h[2] for h in H]);D=np.abs(KA[:,None]-KH[None]).max(2)
    ta=np.array([ntri(ja,a[0]) for a in A]);th=np.array([ntri(jb,h[0]) for h in H]);C=D+.02*(np.abs(ta[:,None]-th[None])/np.maximum(ta[:,None],1)).clip(0,1)
    g=lambda s:(re.match(r'r_[a-z0-9]+_',s) or [''])[0]
    for i,a in enumerate(A):
        for q,h in enumerate(H):
            if (asli(a[1]) and a[1]!=h[1]) or (not asli(a[1]) and g(a[1])!=g(h[1])): C[i,q]=1e3
    r,c=LSA(C); d=D[r,c]; cc=C[r,c]
    # keraguan: ada simpul lain yang hampir sama cocoknya, padahal kotaknya berbeda nyata dari yang dipilih
    ragu=0
    for i in range(n):
        o=np.argsort(C[i])[:2]
        if n>1 and d[i]>.005 and C[i,[q for q in o if q!=c[i]][0]]<cc[i]+.01: ragu+=1
    st='✔' if cc.max()<900 and d.max()<=.25 and ragu==0 else '?'
    print(st,k,f'maks {d.max():.3f} >1cm {int((d>.01).sum())}/{n} ragu {ragu} tri beda {int((ta!=th[c]).sum())}')
    if cc.max()>=900: continue
    N=[]
    for i in range(n):
        x=dict(jb['nodes'][H[c[i]][0]]);x.pop('name',None)
        if A[i][1]: x['name']=A[i][1]
        N.append(x)
    jb['nodes']=N;jb['scenes']=[{**jb['scenes'][0],'nodes':list(range(n))}];jb['scene']=0
    s=json.dumps(jb,separators=(',',':')).encode();s+=b' '*(-len(s)%4);open(f'{sys.argv[2]}/{k}.glb','wb').write(b'glTF'+struct.pack('<III',2,20+len(s)+len(sisa),len(s))+b'JSON'+s+sisa)
