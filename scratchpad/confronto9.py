import json
W=[414,768,1024,1334]; B=['xs','sm','md','lg']
K={w:json.load(open(f'scratchpad/k9-{w}.json')) for w in W}
F=json.load(open('scratchpad/figma9.json'))
NAME={'pag':'serv-online-pagamenti','spe':'serv-online-spedizioni','hubi':'hub-indice','hubs':'hub-scheda',
      'app':'appuntamenti-home','land':'landing','prem':'premium','pid':'posteid','mico':'milano-cortina'}
SKIP={'land':1,'prem':1,'mico':1}   # il blocco sr-only del kit (h=1) non e' modellato
print(f"{'pagina':<22}{'banda':<5}{'testata':>16}{'main':>18}{'footer':>16}{'TOTALE':>18}")
tot={}
for nick,fname in NAME.items():
    for w,b in zip(W,B):
        k=K[w][nick]; f=F[fname][b]
        kh=k['header']['h']; kf=k['footer']['h']; km=k['main']['h']
        fh=None
        print()
print('--- per blocco ---')
for nick,fname in NAME.items():
    off=SKIP.get(nick,0)
    print('==',nick,'/',fname)
    kb0=K[414][nick]['blocchi'][off:]
    for i in range(len(kb0)):
        row=[]
        for w,b in zip(W,B):
            kb=K[w][nick]['blocchi'][off:]
            fb=F[fname][b]
            kv=kb[i]['h'] if i<len(kb) else None
            fv=fb[i]['h'] if i<len(fb) else None
            row.append((kv,fv,None if kv is None or fv is None else round(fv-kv,2)))
        cls=kb0[i]['cls'][:44]
        d=' '.join(f"{str(r[2]):>9}" for r in row)
        kk=' '.join(f"{str(r[0]):>9}" for r in row)
        ff=' '.join(f"{str(r[1]):>9}" for r in row)
        print(f"  [{i}] {cls}")
        print(f"      kit   {kk}")
        print(f"      figma {ff}")
        print(f"      delta {d}")
