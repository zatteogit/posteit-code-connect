# Schermate v25 dai frame Figma correnti (Base Glass 10/10) + metadati.  uso: python3 -I tools/screens25.py <radice_v25>
# Sorgenti (scaricate a scala 2 con tools/figdl.py in dl/new, dl/tab, dl/fasi):
#  - home senza barra di stato e tab bar: copie in ANIMAZIONI («… · senza barre · per multidevice v25»)
#  - home originali (per il colore della tab bar «ritagliata»), tab bar isolate (per la sua forma/alfa)
#  - Duo aperto (-> sets10 l/r, 1x) e Duo chiuso (-> sets22 c, 1x)
#  - pagine: Patrimonio (notte, nazionale), Operazioni (rosa) + barra con Operazioni attiva, Bacheca (giallo)
#  - Aurora: 40 fasi del fondale (-> sets16/aurora/fasi/fNN.jpg)
# Metadati (stessa semantica della v24, ricavata confrontando i file v24):
#  content_h = altezza px della home; bar_h = 220; home_h = content_h + bar_h; home_lum = luminanza media delle prime
#  120 righe px (decide il colore della barra di stato); ind_lum = luminanza media delle ultime 60 righe; rc = colore riga
#  per riga (una riga ogni pt = 2 px) misurato sul bordo sinistro (x 2..10 px), esadecimale 6 cifre per riga.
#  Pagine: h (pt), lum (prime 88 righe px), bg (mediana delle prime 20 righe px sul bordo sinistro), rc come sopra.
import json,os,sys
import numpy as np
from PIL import Image
R=sys.argv[1]; D=os.path.join(R,'dl'); S=os.path.join(R,'render')
def im(p): return Image.open(os.path.join(D,p))
def lum(a): return float((0.299*a[...,0]+0.587*a[...,1]+0.114*a[...,2]).mean())
def rcol(img):
    a=np.asarray(img.convert('RGB')).astype(float); h=a.shape[0]//2
    return ''.join('%02x%02x%02x'%tuple(int(round(v)) for v in a[2*y,2:10].mean(0)) for y in range(h))
THE={ # tema: (copia senza barre, home originale, tab isolata, duo aperto, duo chiuso)
 'glass':('3799_5899','3725_238','3725_515','3725_1752','3725_1449'),
 'glass-scura-giallo':('3799_6189','3725_2507','3725_2810','3725_3981','3725_3654'),
 'aurora':('3799_6507','3727_6492','3727_6794','3727_9003','3727_8580'),
 'notte':('3799_7005','3728_32861','3728_33163','3728_34575','3728_34220'),
 'rosa-iri':('3799_7326','3727_10242','3727_10517','3727_12106','3727_11771'),
 'giallo-iri':('3799_7623','3728_35521','3728_35796','3728_37372','3728_37031'),
 'nazionale':('3799_7932','3728_38360','3728_38662','3728_40368','3728_39963')}
meta=json.load(open(os.path.join(S,'sets16/meta.json'))); rc=json.load(open(os.path.join(S,'rowcol16s.json')))
def cutbar(full,tab):
    # tab bar flottante: colore dal frame completo (vetro sul suo fondale), forma e ombra dalla tab bar isolata
    F=np.asarray(full.convert('RGB')).astype(float); T=np.asarray(tab.convert('RGBA')).astype(float)
    pad=(T.shape[1]-804)//2; T=T[pad:pad+188, pad:pad+804]  # 94 pt x 2, senza il margine dell'ombra
    strip=F[-188:]; a=T[...,3:4]/255.0; inner=(T[...,3]>=200)[...,None]
    rgb=np.where(inner,strip,T[...,:3]); al=np.where(inner[...,0],255,T[...,3])
    out=np.zeros((220,804,4)); out[32:,:,:3]=rgb; out[32:,:,3]=al
    return Image.fromarray(out.round().astype(np.uint8),'RGBA')
for t,(cl,orig,tab,da,dc) in THE.items():
    c=im('new/%s.png'%cl).convert('RGB'); assert c.width==804, (t,c.size)
    d=os.path.join(S,'sets16',t); c.save(os.path.join(d,'content.png'))
    full=im('new/%s.png'%orig).convert('RGB'); b=cutbar(full,im('tab/%s.png'%tab))
    b.save(os.path.join(d,'bar_cut.png')); b.save(os.path.join(d,'bar_cut_ios.png'))
    fb=full.crop((0,full.height-220,804,full.height)); fb.save(os.path.join(d,'bar_and.png')); fb.save(os.path.join(d,'bar_ios.png'))
    a=np.asarray(c).astype(float)
    m=meta[t]; m.update(content_h=c.height, bar_h=220, home_h=c.height+220, home_lum=lum(a[:120]), ind_lum=lum(np.asarray(fb).astype(float)[-60:]))
    rc[t]=rcol(c)
    o=im('new/%s.png'%da).convert('RGB').resize((951,669),Image.LANCZOS)
    o.crop((0,0,477,669)).save(os.path.join(S,'sets10',t,'l.png')); o.crop((477,0,951,669)).save(os.path.join(S,'sets10',t,'r.png'))
    im('new/%s.png'%dc).convert('RGB').resize((466,678),Image.LANCZOS).save(os.path.join(S,'sets22',t,'c.png'))
    print(t,'home',c.size,'lum %.1f'%m['home_lum'])
json.dump(meta,open(os.path.join(S,'sets16/meta.json'),'w')); json.dump(rc,open(os.path.join(S,'rowcol16s.json'),'w'))
# pagine
PG=json.load(open(os.path.join(S,'pages23/meta.json')))
for t,k,src in [('notte','pat','3799_8301'),('nazionale','pat','3799_8455'),('rosa-iri','ope','3799_8657'),('giallo-iri','bac','3799_8833')]:
    p=im('new/%s.png'%src).convert('RGB'); p.save(os.path.join(S,'pages23',t,k+'_c.png')); a=np.asarray(p).astype(float)
    PG[t][k]={'h':p.height//2,'lum':lum(a[:88]),'bg':[int(v) for v in np.median(a[:20,2:10].reshape(-1,3),0)],'rc':rcol(p)}
    print('pagina',t,k,p.size)
# barra con «Operazioni» attiva (pagina Operazioni rosa): colore dalla home rosa (stesso fondale in basso), forma dalla tab isolata
cutbar(im('new/3727_10242.png'),im('tab/3727_10820.png')).save(os.path.join(S,'pages23/rosa-iri/ope_bar.png'))
json.dump(PG,open(os.path.join(S,'pages23/meta.json'),'w'))
# fasi del fondale animato di Aurora
fd=os.path.join(S,'sets16/aurora/fasi'); os.makedirs(fd,exist_ok=True)
FASI=[l.strip() for l in open(os.path.join(D,'fasi_ids.txt')).read().split(',')]
for i,f in enumerate(FASI):
    x=im('fasi/%s.png'%f.replace(':','_')).convert('RGB'); assert x.size==(804,1760),x.size
    x.save(os.path.join(fd,'f%02d.jpg'%i),quality=93,subsampling=0)
print('fasi',len(FASI))
