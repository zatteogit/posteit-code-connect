# Controllo dei fotogrammi di un blocco: trova i fotogrammi «isolati» (diversi da entrambi i vicini mentre i vicini
# si somigliano: un'ombra o uno strato che manca per un solo fotogramma) e registra la metrica dell'ombra a terra.
# uso: python3 flicker25.py <cartella_png> <i0> <i1> <metriche.csv>   -> stampa gli indici sospetti (uno per riga)
import sys,os
import numpy as np
from PIL import Image
d,i0,i1,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
def load(i):
    im=Image.open(os.path.join(d,'f%05d.png'%i)).convert('L').resize((320,200),Image.BILINEAR)
    return np.asarray(im).astype(np.float32)
F={i:load(i) for i in range(i0,i1) if os.path.exists(os.path.join(d,'f%05d.png'%i))}
sus=[]
with open(out,'a') as fo:
    for i in sorted(F):
        a=F[i]; band=a[164:192]          # fascia del pavimento (y 820-960 px CSS): dove cadono le ombre
        fo.write('%d,%.4f,%.4f\n'%(i,float(255-band.mean()),float(255-band.min())))
        if i-1 in F and i+1 in F:
            p,n=F[i-1],F[i+1]; dp=np.abs(a-p).mean(); dn=np.abs(a-n).mean(); ds=np.abs(p-n).mean()
            if min(dp,dn)>2.5*ds+0.35: sus.append(i)
for s in sus: print(s)
