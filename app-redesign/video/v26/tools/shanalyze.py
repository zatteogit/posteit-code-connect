# Analisi della sonda delle ombre: salti fotogramma per fotogramma (cx, larghezza, top, opacita').
# uso: python3 shanalyze.py <prefisso_probe.json> [soglia]
import json,sys,glob
import numpy as np
pre=sys.argv[1]; D={}
for f in glob.glob(pre+'.*'): D.update({int(k):v for k,v in json.load(open(f)).items()})
N=max(D)+1; ne=len(D[0])
names=['floor','floor2']+[f'{d}{s}' for d in ['B1','B2','B3','IP','FLIP'] for s in 'ab']
flat=['L0','L1','L3','L4','P0','P1','P2','P3']+[f'W{r}_{c}' for r in range(2) for c in range(7)]
names+= [f'{d}{s}' for d in flat for s in 'ab']+['ENDa','ENDb']
names+= ['x%d'%i for i in range(ne-len(names))]
out=[]
for e in range(ne):
  if names[e].endswith('b'): continue
  A=np.full((N,4),np.nan)
  for i in range(N):
    v=D.get(i,[None]*ne)[e]
    if v: A[i]=v
  cx=A[:,0]+A[:,1]/2
  for i in range(2,N):
    o0,o1=A[i-1,3],A[i,3]
    # pop di opacita'
    if (np.isnan(o0) and not np.isnan(o1) and o1>0.15) or (np.isnan(o1) and not np.isnan(o0) and o0>0.15):
      out.append((i/60,names[e],'pop',float(np.nan_to_num(o0)),float(np.nan_to_num(o1))))
    if not np.isnan(A[i-2:i+1,0]).any():
      for j,lab in [(None,'cx'),(1,'w'),(2,'top')]:
        s=cx[i-2:i+1] if j is None else A[i-2:i+1,j]
        acc=abs(s[2]-2*s[1]+s[0])
        if acc>float(sys.argv[2] if len(sys.argv)>2 else 3): out.append((i/60,names[e],lab+' acc',round(float(acc),1),round(float(s[2]-s[1]),1)))
      do=abs(A[i,3]-A[i-1,3])
      if do>0.08: out.append((i/60,names[e],'dO',round(float(A[i-1,3]),3),round(float(A[i,3]),3)))
for r in sorted(out): print('%7.3f %-6s %-8s %s %s'%r)
