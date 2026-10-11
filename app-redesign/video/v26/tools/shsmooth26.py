# Smussamento nel tempo dei rettangoli grezzi registrati da render/shrec26.js -> tabella delle ombre a terra.
# (la v24 aveva fatto questo passo con un comando mai salvato: questo e' lo script, rifatto e conservato)
# uso: python3 shsmooth26.py <render_dir> <chiave>[,<chiave>...]
#  - legge render/shrec26_*.json ({fotogramma: {chiave: [cx, w, y1]}}), 60 fps, tempo v26 (w)
#  - per ogni tratto contiguo visibile: riempie i buchi, smussa cx (gaussiana sigma 1,5 fotogrammi: deve seguire le
#    frustate), larghezza e base (sigma 6: niente salti di prospettiva), bordi trattati con 'nearest'
#  - scrive render/shtab26.json = tabelle v24 (indicizzate col tempo v24 u, da shtab26_base.json) + queste (tb:'w')
import json,glob,os,sys
import numpy as np
from scipy.ndimage import gaussian_filter1d
R=sys.argv[1]; keys=sys.argv[2].split(',')
raw={}
for f in glob.glob(os.path.join(R,'shrec26_*.json')):
    for k,v in json.load(open(f)).items(): raw[int(k)]=v or {}
i0,i1=min(raw),max(raw); tab=json.load(open(os.path.join(R,'shtab26_base.json')))
for key in keys:
    A=np.full((i1-i0+1,3),np.nan)
    for i in range(i0,i1+1):
        v=raw.get(i,{}).get(key)
        if v: A[i-i0]=v
    ok=~np.isnan(A[:,0]); D=[None]*len(A)
    idx=np.nonzero(ok)[0]
    if len(idx):
        # tratti contigui (buchi fino a 3 fotogrammi colmati per interpolazione)
        runs=[]; s=idx[0]; p=idx[0]
        for j in idx[1:]:
            if j-p>4: runs.append((s,p)); s=j
            p=j
        runs.append((s,p))
        for s,e in runs:
            seg=A[s:e+1].copy(); x=np.arange(len(seg))
            for c in range(3):
                m=~np.isnan(seg[:,c]); seg[:,c]=np.interp(x,x[m],seg[m,c])
            seg[:,0]=gaussian_filter1d(seg[:,0],1.5,mode='nearest')
            seg[:,1]=gaussian_filter1d(seg[:,1],6,mode='nearest')
            seg[:,2]=gaussian_filter1d(seg[:,2],6,mode='nearest')
            for j in range(len(seg)): D[s+j]=[round(float(v),2) for v in seg[j]]
    tab[key]={'t0':i0/60,'dt':1/60,'tb':'w','d':D}
    print(key,'fotogrammi visibili',int(ok.sum()))
json.dump(tab,open(os.path.join(R,'shtab26.json'),'w'),separators=(',',':'))
