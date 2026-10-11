# v26: colonna sonora rifatta da zero (sintesi in numpy, deterministica, seme fisso).
# 120 BPM (1 battuta = 2 s), re maggiore. Un tema (hook) di 4 battute su I-vi-IV-V con condotta delle voci, arrangiamento
# che cresce: intro (apertura v7) -> groove (line-up, libro) -> sollevamento su Aurora (IV-V-iii-vi, mezzo tempo) ->
# groove pieno (eroi, flip; pausa «tic-tac» sull'orologio 17:55) -> crescendo (trio, coppie) -> culmine sul muro e
# «45 milioni» -> risoluzione sul giallo. Batteria calda ma presente con sidechain sui pad/piano/basso.
# Effetti su una traccia separata, sincronizzati con frustate, tocchi e pagine (eventi26.json da tools/eventi26.js).
# Master: compressione leggera, limitatore con lookahead, normalizzazione a -14 LUFS integrati (BS.1770, K-weighting).
import numpy as np, wave, os, json
from scipy.signal import fftconvolve, butter, lfilter, sosfilt, resample_poly
from scipy.ndimage import maximum_filter1d
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','assets','audio'); os.makedirs(OUT,exist_ok=True)
SR=48000; DUR=118.5; N=int(SR*DUR); BEAT=0.5; BAR=2.0
rng=np.random.default_rng(26)
BUSES=['drums','bass','keys','pad','lead','bells','sfx']
BUS={k:np.zeros((2,N)) for k in BUSES}
def add(sig,t0,pan=0.0,g=1.0,bus='keys'):
    i=int(round(t0*SR));
    if i>=N: return
    if i<0: sig=sig[-i:]; i=0
    j=min(N,i+len(sig)); s=sig[:j-i]*g
    BUS[bus][0,i:j]+=s*np.sqrt(0.5*(1-pan)); BUS[bus][1,i:j]+=s*np.sqrt(0.5*(1+pan))
def mtof(m): return 440.0*2**((m-69)/12)
def lp(x,fc,o=2): return sosfilt(butter(o,min(fc,SR*0.45)/(SR/2),output='sos'),x)
def hp(x,fc,o=2): return sosfilt(butter(o,fc/(SR/2),'high',output='sos'),x)
def bp(x,f1,f2,o=2): return sosfilt(butter(o,[f1/(SR/2),min(f2,SR*0.45)/(SR/2)],'band',output='sos'),x)
def env(n,a,d,s,r,dur):
    t=np.arange(n)/SR; e=np.where(t<a,t/max(a,1e-4),s+(1-s)*np.exp(-(t-a)/max(d,1e-4)))
    return e*np.clip((dur+r-t)/max(r,1e-4),0,1)

# ---------------- strumenti
_cache={}
def epiano(m,vel=0.8,dur=1.2):
    """Piano elettrico FM a due operatori (tine + corpo), indice che dipende dalla velocity, tremolo lieve."""
    k=('ep',m,round(vel,2),round(dur,2))
    if k in _cache: return _cache[k]
    n=int((dur+1.4)*SR); t=np.arange(n)/SR; f=mtof(m)
    I=(0.6+2.2*vel)*np.exp(-t/0.35)+0.35
    body=np.sin(2*np.pi*f*t+I*np.sin(2*np.pi*f*t))*np.exp(-t/(1.6-0.008*(m-60)))
    tine=0.22*vel*np.sin(2*np.pi*f*7.02*t)*np.exp(-t/0.06)
    x=(body+tine)*np.minimum(1,t/0.003)*(1+0.06*np.sin(2*np.pi*4.8*t))
    x*=np.clip((dur+0.35-t)/0.35,0,1)
    x=lp(x,2600+3500*vel)*vel; _cache[k]=x; return x
def pluck(m,vel=0.8,dur=0.6):
    """Corda pizzicata additiva: armoniche che decadono piu' in fretta in alto + transitorio di rumore."""
    k=('pl',m,round(vel,2),round(dur,2))
    if k in _cache: return _cache[k]
    n=int((dur+1.2)*SR); t=np.arange(n)/SR; f=mtof(m); x=np.zeros(n)
    for h in range(1,14):
        if f*h>15000: break
        x+=np.sin(2*np.pi*f*h*t+0.3*h)/(h**1.15)*np.exp(-t*(1.6+0.9*h**1.3))
    x+=0.25*bp(rng.standard_normal(n),2000,7000)*np.exp(-t/0.006)
    x*=np.minimum(1,t/0.002)*np.clip((dur+0.6-t)/0.6,0,1)*vel; _cache[k]=x; return x
def saw(f,t,ph): return 2*((f*t+ph)%1.0)-1
def pad(notes,dur,g,bright=1800,att=0.6,rel=1.2):
    """Pad: 4 seghe stonate per nota, coro stereo, filtro passa-basso, attacco e rilascio morbidi. Restituisce (L,R)."""
    n=int((dur+rel)*SR); t=np.arange(n)/SR; L=np.zeros(n); R=np.zeros(n)
    for m in notes:
        f=mtof(m)
        for j,dt in enumerate((-0.11,-0.04,0.04,0.11)):
            ff=f*2**(dt/12); v=saw(ff*(1+0.0018*np.sin(2*np.pi*(0.3+0.07*j)*t)),t,rng.random())
            (L if j%2==0 else R)[:]+=v; (R if j%2==0 else L)[:]+=0.35*v
    e=np.minimum(1,t/att)*np.clip((dur+rel-t)/rel,0,1)
    L=lp(L*e,bright,2); R=lp(R*e,bright,2); s=g/(4*len(notes)); return L*s,R*s
def addpad(notes,t0,dur,g,bright=1800,att=0.6,rel=1.2,bus='pad'):
    L,R=pad(notes,dur,g,bright,att,rel); i=int(t0*SR); j=min(N,i+len(L)); BUS[bus][0,i:j]+=L[:j-i]; BUS[bus][1,i:j]+=R[:j-i]
def bass(m,dur,vel=0.8):
    n=int((dur+0.2)*SR); t=np.arange(n)/SR; f=mtof(m)
    x=np.sin(2*np.pi*f*t)+0.35*np.sin(4*np.pi*f*t+0.5)*np.exp(-t/0.25)+0.12*saw(f,t,0)*np.exp(-t/0.08)
    x*=np.minimum(1,t/0.006)*np.clip((dur+0.12-t)/0.12,0,1)*(0.75+0.25*np.exp(-t/0.4))
    return lp(x,900)*vel
def bell(m,g=1.0,dur=3.5):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    x=np.sin(2*np.pi*f*t+1.2*np.exp(-t/0.5)*np.sin(2*np.pi*f*3.5*t))*np.exp(-t/1.4)+0.3*np.sin(2*np.pi*f*2*t)*np.exp(-t/0.5)
    return lp(x*np.minimum(1,t/0.002),7000)*g
# batteria
def kick(vel=1.0):
    n=int(0.45*SR); t=np.arange(n)/SR; f=48+110*np.exp(-t/0.035); ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph)*np.exp(-t/0.28)+0.25*np.tanh(3*np.sin(ph))*np.exp(-t/0.05)
    x+=0.12*hp(rng.standard_normal(n),3000)*np.exp(-t/0.004)
    return lp(x,4000)*vel
def snare(vel=1.0):
    n=int(0.35*SR); t=np.arange(n)/SR
    tone=np.sin(2*np.pi*190*t)*np.exp(-t/0.06)+0.5*np.sin(2*np.pi*330*t)*np.exp(-t/0.04)
    nz=bp(rng.standard_normal(n),1500,9000)*np.exp(-t/0.11)
    return (0.55*tone+0.8*nz)*np.minimum(1,t/0.001)*vel
def clap(vel=1.0):
    n=int(0.4*SR); t=np.arange(n)/SR; nz=bp(rng.standard_normal(n),900,6000); e=np.zeros(n)
    for k,d in enumerate((0,0.009,0.018)): e+=np.where(t>=d,np.exp(-(t-d)/(0.008 if k<2 else 0.16)),0)
    return nz*e*0.7*vel
def rim(vel=1.0):
    n=int(0.12*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*1700*t)*np.exp(-t/0.012)+0.6*bp(rng.standard_normal(n),2000,6000)*np.exp(-t/0.008))*vel
def hat(vel=1.0,open_=False):
    n=int((0.45 if open_ else 0.08)*SR); t=np.arange(n)/SR
    x=hp(rng.standard_normal(n),7500,3)*np.exp(-t/(0.16 if open_ else 0.022)); return x*vel
def shaker(vel=1.0):
    n=int(0.1*SR); t=np.arange(n)/SR; return bp(rng.standard_normal(n),4500,10000)*np.minimum(1,t/0.012)*np.exp(-t/0.03)*vel
def crash(vel=1.0):
    n=int(3.0*SR); t=np.arange(n)/SR; x=hp(rng.standard_normal(n),4500,2)*np.exp(-t/1.1)+0.3*hp(rng.standard_normal(n),9000)*np.exp(-t/0.3)
    return x*np.minimum(1,t/0.002)*vel
def tom(f0,vel=1.0):
    n=int(0.5*SR); t=np.arange(n)/SR; f=f0*(1+0.5*np.exp(-t/0.04)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/0.22)*vel
def riser(dur,g):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); out=np.zeros(n); sg=2048
    for k in range(0,n,sg):
        fc=300+5000*(k/n)**2; out[k:k+sg]=lfilter(*butter(2,[fc*0.7/(SR/2),min(0.95,fc*1.4/(SR/2))],'band'),x[k:k+sg])
    return out*(t/dur)**2.2*g

# ---------------- armonia (voicing con condotta delle voci: note comuni tenute, il resto si muove di grado)
V={'D':[54,57,62,64],'Bm7':[54,57,59,62],'Gmaj7':[54,55,59,62],'Asus':[52,57,62,64],'A':[52,57,61,64],
   'F#m7':[52,57,61,66],'Em7':[55,59,62,64],'G':[55,59,62,67],'Dfin':[50,57,62,66,69,73]}
ROOT={'D':38,'Bm7':35,'Gmaj7':31,'Asus':33,'A':33,'F#m7':42,'Em7':40,'G':31}
PA=['D','Bm7','Gmaj7','A']          # I vi IV V
PB=['Gmaj7','A','F#m7','Bm7']       # IV V iii vi (sollevamento su Aurora)
# piano delle battute (60 battute da 2 s): (sezione, accordo)
PLAN=[]
for b in range(60):
    t=b*BAR
    if t<40 or 50<=t<106: ch=PA[b%4]
    elif t<50: ch=PB[(b-20)%4]
    else: ch=['Gmaj7','A','D','D','D','D','D'][min(6,b-53)]
    if ch=='A' and (b%8==3): ch='Asus'
    PLAN.append(ch)
def chord(t): return PLAN[min(59,int(t//BAR))]
def sec(t):
    if t<8: return 'intro'
    if t<12.5: return 'tag'
    if t<20: return 'groove1'
    if t<40: return 'groove2'
    if t<50: return 'aurora'
    if t<80: return 'full'
    if t<84.5: return 'clock'
    if t<106: return 'build'
    if t<110.5: return 'climax'
    if t<112.4: return 'tag2'
    return 'end'

# ---------------- tema (hook): 4 battute, battiti da 0 a 16; risposta con chiusura sulla tonica
HOOK=[(0,.5,69),(.5,.5,74),(1,1,78),(2,.5,76),(2.5,.5,74),(3,1,76),
      (4,.5,74),(4.5,.5,71),(5,1,71),(6,.5,69),(6.5,.5,71),(7,1,74),
      (8,.5,71),(8.5,.5,74),(9,1,79),(10,.5,78),(10.5,.5,76),(11,1,74),
      (12,1.5,76),(13.5,.5,73),(14,2,76)]
ANSWER=HOOK[:12]+[(8,.5,71),(8.5,.5,74),(9,.5,79),(9.5,.5,81),(10,1,83),(11,1,81),(12,1,78),(13,1,76),(14,2,74)]
def play_hook(t0,notes,oct_=0,vel=0.75,pl=True,ep=True,g=1.0):
    for b,d,m in notes:
        tt=t0+b*BEAT; mm=m+12*oct_
        if ep: add(epiano(mm,vel,d*BEAT*0.95),tt,0.12,0.55*g,'lead')
        if pl: add(pluck(mm+12,vel*0.8,d*BEAT),tt,-0.15,0.22*g,'lead')

# ---------------- arrangiamento
# pad: per battuta, con sezioni diverse
for b in range(59):
    t=b*BAR; s=sec(t); ch=V[chord(t)]
    if s=='end': continue
    g={'intro':0.40,'tag':0.36,'groove1':0.22,'groove2':0.22,'aurora':0.34,'full':0.22,'clock':0.30,'build':0.26,'climax':0.40,'tag2':0.32}[s]
    br={'intro':1300,'tag':1600,'aurora':2600,'climax':3200,'tag2':2400}.get(s,1900)
    addpad(ch,t,BAR+0.05,g,br,att=0.5 if s!='aurora' else 0.9,rel=0.8)
    if s in ('aurora','climax'): addpad([n+12 for n in ch[1:]],t,BAR+0.05,0.12 if s=='aurora' else 0.16,4200,att=1.2 if s=='aurora' else 0.3,rel=1.0)
# finale: accordo pieno sul giallo
addpad(V['Dfin'],112.35,5.6,0.36,2600,att=0.25,rel=1.5)
# piano elettrico: accompagnamento ritmico (1, 2+, 4) dal groove; nell'intro accordi lunghi
for b in range(56):
    t=b*BAR; s=sec(t); ch=V[chord(t)]
    if s in ('intro','tag'):
        if b%1==0:
            for k,m in enumerate(ch): add(epiano(m+12,0.45,1.8),t+0.02*k,0.25*(-1)**k,0.16,'keys')
        continue
    if s=='clock':
        for k,m in enumerate(ch): add(epiano(m+12,0.4,1.6),t+0.01*k,0.3*(-1)**k,0.12,'keys')
        continue
    for pos,vel in ((0,0.6),(1.5,0.45),(3,0.5)) if s!='aurora' else ((0,0.5),(2,0.35)):
        for k,m in enumerate(ch): add(epiano(m+12,vel,0.4 if s!='aurora' else 1.4),t+pos*BEAT+0.008*k,0.3*(-1)**k,0.13,'keys')
# arpeggio pizzicato in sedicesimi (groove2, full, build, climax) e lento su Aurora
for i in range(int(DUR/0.25)):
    t=i*0.25; s=sec(t); ch=V[chord(t)]
    if s in ('groove2','full','build','climax'):
        seq=[ch[0],ch[2],ch[3],ch[1]+12,ch[3],ch[2],ch[1],ch[2]]; m=seq[i%8]+12
        add(pluck(m,0.55 if i%2==0 else 0.4,0.2),t,0.45*np.sin(i*0.7),0.10 if s!='build' else 0.12,'keys')
    elif s=='aurora' and i%2==0:
        seq=[ch[1]+12,ch[2]+12,ch[3]+12,ch[2]+24]; add(bell(seq[(i//2)%4],0.6,2.5),t,0.5*np.sin(i*0.37),0.05,'bells')
# basso
for i in range(int(12/BEAT),int(110.5/BEAT)):
    t=i*BEAT; s=sec(t); r=ROOT[chord(t).replace('Asus','A')]; b=i%4
    if s=='tag':
        if b==0: add(bass(r,1.6,0.7),t,0,0.42,'bass'); continue
    if s=='aurora':
        if b==0: add(bass(r,1.9,0.75),t,0,0.45,'bass'); continue
    if s=='clock':
        if b==0: add(bass(r,0.4,0.6),t,0,0.4,'bass'); continue
    pat={0:(r,0.45,0.85),1:None,2:(r+12,0.22,0.55),3:(r+7 if b==3 else r,0.22,0.6)}
    # ritmo: 1, (2+), 3, 4+
    for off,(mm,dd,vv) in [(0,(r,0.42,0.85)),(1.5,(r,0.2,0.5)),(2,(r+12,0.2,0.55)),(3.5,(r+7,0.2,0.55))]:
        if b==0: add(bass(mm,dd,vv),t+off*BEAT,0,0.48 if s not in ('build','climax') else 0.52,'bass')
# batteria
KICKS=[]
def drum(fn,t,g,pan=0.0): add(fn,t,pan,g,'drums')
for i in range(int(12/BEAT),int(112.4/BEAT)):
    t=i*BEAT; s=sec(t); b=i%4; bar=int(t//BAR)
    if s=='tag':
        if b==0 and t>=10: drum(kick(0.7),t,0.5); KICKS.append(t)
        continue
    if s=='aurora':      # mezzo tempo: cassa sull'1, rullante sul 3, charleston morbido
        if b==0: drum(kick(0.8),t,0.62); KICKS.append(t)
        if b==2: drum(snare(0.6),t,0.30)
        drum(hat(0.5),t+0.25,0.05,0.25); continue
    if s=='clock':       # tic-tac: solo rim alternato sinistra/destra
        drum(rim(0.8),t,0.16,-0.5 if b%2==0 else 0.5); continue
    if s=='tag2':
        if b==0 and t<111.5: drum(kick(0.9),t,0.7); KICKS.append(t)
        continue
    # groove
    if b in (0,2) or (s in ('build','climax') and b==3 and i%8==7): drum(kick(1.0),t,{'groove1':0.6,'groove2':0.7,'full':0.8}.get(s,0.92)); KICKS.append(t)
    if s=='groove1':
        if b in (1,3): drum(rim(0.9),t,0.2,0.15)
    else:
        if b in (1,3): drum(snare(0.85),t,0.34,0.05);
        if b in (1,3) and s in ('full','build','climax'): drum(clap(0.8),t,0.30,-0.05)
    for h in (0,0.25):
        drum(hat(0.8 if h==0 else 0.5),t+h,{'groove1':0.06,'groove2':0.08}.get(s,0.10),0.3)
    if s in ('full','build','climax') and b in (1,3): drum(hat(0.6,True),t+0.25,0.06,-0.3)
    if s in ('build','climax'): drum(shaker(0.8),t+0.125,0.07,-0.4); drum(shaker(0.6),t+0.375,0.06,-0.4)
# piatti e rullate sui cambi di sezione
for tc in (12.6,20.0,40.0,50.0,68.0,85.0,92.0,100.0,106.0): drum(crash(0.8),tc,0.22,0.2)
for tf in (19.0,39.0,49.0,84.0,105.0,109.6):
    for k,(f0,pan) in enumerate(((200,-0.3),(160,0),(120,0.3),(95,0.4))): drum(tom(f0,0.9),tf+k*0.25*(0.5 if tf==109.6 else 1),0.3,pan)
# tema: line-up, libro, eroi, trio/coppie (ottava sopra), culmine
for t0,notes,o,v,g in [(12.0,HOOK,0,0.65,0.8),(20.0,ANSWER,0,0.7,0.85),(28.0,HOOK,0,0.6,0.7),(50.0,HOOK,0,0.75,1.0),(58.0,ANSWER,0,0.75,1.0),
                       (68.0,HOOK,0,0.7,0.9),(86.0,HOOK,1,0.75,0.85),(94.0,ANSWER,1,0.78,0.9),(102.0,HOOK,1,0.8,0.95)]:
    play_hook(t0,notes,o,v,g=g)
# culmine: ultima frase del tema in ottava piena sul muro, chiusa sulla tonica a «45 milioni»
play_hook(106.0,[(0,.5,69),(.5,.5,74),(1,1,78),(2,.5,76),(2.5,.5,74),(3,1,76),(4,1,79),(5,1,78),(6,2,74)],1,0.85,g=1.0)
# orologio 17:55: il tema in campane sopra il tic-tac
for b,d,m in HOOK[:6]: add(bell(m+12,0.5,2.2),80.0+b*BEAT,0.3*np.sin(b),0.09,'bells')
for b,d,m in HOOK[6:12]: add(bell(m+12,0.5,2.2),82.0+b*BEAT-2.0,0.3*np.sin(b),0.09,'bells')
# accenti del marchio (campane) sull'apertura v7 e sulla chiusura
for tt,ms,gg in [(0.62,(81,74),0.10),(2.3,(86,78),0.09),(4.2,(86,),0.07),(10.15,(86,81),0.09),(110.6,(86,81),0.09),(113.0,(81,74),0.11),(115.7,(86,74,78),0.10)]:
    for k,mm in enumerate(ms): add(bell(mm,gg*(1-0.15*k)),tt+0.03*k,0.2*(-1)**k,1.0,'bells')
add(riser(3.6,0.10),8.4,0,1.0,'pad'); add(riser(1.9,0.07),110.4,0,1.0,'pad')
add(bass(38,4.5,0.9),112.35,0,0.5,'bass')

# ---------------- effetti (traccia a parte)
EV=json.load(open(os.path.join(HERE,'eventi26.json')))
def whoosh(dur,g,f0=300,f1=2400,shape='in'):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); out=np.zeros(n); sg=1024
    for k in range(0,n,sg):
        p=k/n; fc=f0+(f1-f0)*(p if shape!='down' else 1-p)
        out[k:k+sg]=lfilter(*butter(2,[fc*0.55/(SR/2),min(0.95,fc*1.6/(SR/2))],'band'),x[k:k+sg])
    if shape=='in': e=(t/dur)**2.5
    elif shape=='down': e=np.minimum(1,t/0.015)*np.exp(-t/(dur*0.28))
    else: e=np.sin(np.pi*np.clip(t/dur,0,1))**2
    return out*e*g
def tick(g,f=1800):
    n=int(0.05*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*f*t)*np.exp(-t/0.005)+0.3*rng.standard_normal(n)*np.exp(-t/0.002)
    return lp(hp(x,900),7000)*g
def woodclick(g,f):
    n=int(0.08*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)*np.exp(-t/0.018)+0.3*bp(rng.standard_normal(n),1500,5000)*np.exp(-t/0.004))*g
def thump(g):
    n=int(1.2*SR); t=np.arange(n)/SR; return lp(np.sin(2*np.pi*42*t)*np.minimum(1,t/0.01)*np.exp(-t/0.35),300)*g
S='sfx'
# bullet time: frustata d'ingresso = soffio che arriva di colpo e si spegne lentamente (scende di tono); uscita = soffio che sale
for w in [40,50,56,62,68,85,92,100]:
    add(whoosh(0.5,0.10,400,2600,'in'),w-0.5,0.4,1.0,S)          # uscita del precedente (accelera)
    add(whoosh(1.6,0.11,2600,250,'down'),w,-0.3,1.0,S)          # ingresso (frena)
add(whoosh(0.5,0.08,400,2600,'in'),39.5,0.4,1.0,S)
for (tt,_),(pp,_) in zip(EV['taps'],EV['pages']):
    add(tick(0.10),tt,0.2,1.0,S); add(whoosh(0.4,0.035,1800,600,'down'),pp,-0.1,1.0,S)
# apertura: zoom nello schermo, iride sul line-up; cambio tema del libro
add(whoosh(1.5,0.06,250,1800,'mid'),7.0,0,1.0,S); add(whoosh(0.7,0.06,2200,400,'down'),11.9,0,1.0,S); add(whoosh(0.8,0.05,300,1600,'mid'),28.0,-0.2,1.0,S)
# orologio 17:55: tic-tac di legno dal momento in cui il telefono gira, piccolo rintocco quando segna l'ora
for k in range(10): add(woodclick(0.07,1450 if k%2==0 else 1150),80.0+k*0.5,-0.4 if k%2==0 else 0.4,1.0,S)
add(bell(93,0.05,2.0),83.0,0.1,1.0,S); add(bell(88,0.04,2.0),83.06,-0.1,1.0,S)
# chiusura
add(whoosh(0.6,0.08,300,2400,'mid'),112.35,0,1.0,S); add(thump(0.25),112.95,0,1.0,S); add(whoosh(0.5,0.04,2000,500,'down'),114.3,-0.2,1.0,S)

# ---------------- mix
KICKS=np.array(sorted(set(KICKS)))
def sidechain(depth,rel=0.16):
    g=np.ones(N); t=np.arange(N)/SR
    for k in KICKS:
        i=int(k*SR); j=min(N,i+int(0.6*SR)); tt=t[i:j]-k; g[i:j]=np.minimum(g[i:j],1-depth*np.exp(-tt/rel)*np.minimum(1,tt/0.004+0.3))
    return g
def reverb_ir(dur,dec,seed,lpf=6000):
    r=np.random.default_rng(seed); n=int(dur*SR); t=np.arange(n)/SR
    ir=lp(r.standard_normal(n)*np.exp(-t/dec),lpf); ir[:int(0.012*SR)]*=np.linspace(0,1,int(0.012*SR)); return ir/np.sqrt((ir**2).sum())
IRL,IRR=reverb_ir(3.2,0.75,1),reverb_ir(3.2,0.75,2)
def verb(x,mix): return np.stack([fftconvolve(x[0],IRL)[:N],fftconvolve(x[1],IRR)[:N]])*mix
def delay(x,dt,fb,mix):
    d=int(dt*SR); y=np.zeros_like(x); src=x.copy()
    for k in range(1,6):
        sh=np.zeros_like(x); sh[:,d*k:]=src[:,:N-d*k] if d*k<N else 0; g=mix*fb**(k-1)
        y+= (sh[::-1] if k%2 else sh)*g   # ping-pong
    return lp(y,4500)
def peak(x,f0,gdb,q=0.8):
    A=10**(gdb/40); w=2*np.pi*f0/SR; al=np.sin(w)/(2*q)
    b=np.array([1+al*A,-2*np.cos(w),1-al*A]); a=np.array([1+al/A,-2*np.cos(w),1-al/A]); return lfilter(b/a[0],a/a[0],x)
def shelf(x,f0,gdb,high=True):
    A=10**(gdb/40); w=2*np.pi*f0/SR; al=np.sin(w)/2*np.sqrt(2); c=np.cos(w); s=2*np.sqrt(A)*al
    if high: b=[A*((A+1)+(A-1)*c+s),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-s)]; a=[(A+1)-(A-1)*c+s,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-s]
    else: b=[A*((A+1)-(A-1)*c+s),2*A*((A-1)-(A+1)*c),A*((A+1)-(A-1)*c-s)]; a=[(A+1)+(A-1)*c+s,-2*((A-1)+(A+1)*c),(A+1)+(A-1)*c-s]
    b=np.array(b); a=np.array(a); return lfilter(b/a[0],a/a[0],x)
sc_soft,sc_hard=sidechain(0.35),sidechain(0.55)
D=BUS['drums']; D=np.stack([peak(D[c],90,2.0) for c in range(2)])
Bs=BUS['bass']*sc_hard
K=BUS['keys']*sc_soft; P=BUS['pad']*sc_hard; Ld=BUS['lead']*(0.85+0.15*sc_soft); Bl=BUS['bells']
music=0.95*D+0.9*Bs+0.75*K+0.8*P+0.95*Ld+0.8*Bl
music+=verb(0.35*K+0.6*P+0.5*Ld+0.9*Bl+0.12*D,0.55)+delay(Ld,0.375,0.38,0.22)
music=np.stack([shelf(shelf(peak(music[c],250,-1.5),120,1.0,False),9000,1.5,True) for c in range(2)])
sfx=BUS['sfx']+verb(BUS['sfx'],0.25)
# ---------------- master
def kweight(x):
    b1=[1.53512485958697,-2.69169618940638,1.19839281085285]; a1=[1,-1.69065929318241,0.73248077421585]
    b2=[1.0,-2.0,1.0]; a2=[1,-1.99004745483398,0.99007225036621]; return lfilter(b2,a2,lfilter(b1,a1,x))
def lufs(x):
    y=np.stack([kweight(x[0]),kweight(x[1])]); bl=int(0.4*SR); hopn=int(0.1*SR); z=[]
    for i in range(0,N-bl,hopn): z.append((y[:,i:i+bl]**2).mean(1).sum())
    z=np.array(z); L=-0.691+10*np.log10(z+1e-12); z=z[L>-70]; Lr=-0.691+10*np.log10(z.mean())-10
    z=z[-0.691+10*np.log10(z+1e-12)>Lr]; return -0.691+10*np.log10(z.mean())
def glue(x,thr_db=-16,ratio=2.0):
    m=np.sqrt(lp(((x[0]**2+x[1]**2)/2),8,1).clip(1e-12)); ldb=20*np.log10(m)
    gr=np.where(ldb>thr_db,(thr_db-ldb)*(1-1/ratio),0); g=10**(lfilter([0.002],[1,-0.998],gr)/20); return x*g
def limiter(x,ceil_db=-1.0,look=0.005,rel=0.08):
    c=10**(ceil_db/20); up=np.stack([resample_poly(x[k],4,1) for k in range(2)]); pk=np.abs(up).max(0).reshape(-1,4).max(1)[:N]
    need=np.minimum(1,c/np.maximum(pk,1e-9)); gr=1-need; L=int(look*SR)
    hold=maximum_filter1d(gr,2*L+1); a=np.exp(-1/(rel*SR)); sm=lfilter([1-a],[1,-a],hold); g=1-np.maximum(sm,hold)
    return x*g
def master(x,target=-14.0):
    x=glue(x)
    for _ in range(3):
        x=x*10**((target-lufs(x))/20); x=limiter(x)
    fe=np.ones(N); ft=np.arange(N)/SR; m=ft>DUR-1.6; fe[m]=np.clip((DUR-ft[m])/1.6,0,1); return x*fe
def write(path,x):
    st=np.clip(x.T,-1,1)
    with wave.open(path,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
mix=master(music+0.75*sfx)
mus=master(music); k=np.abs(mix).max()
write(os.path.join(OUT,'musica_v26.wav'),mus); write(os.path.join(OUT,'effetti_v26.wav'),np.clip(sfx/np.abs(sfx).max()*0.7,-1,1)); write(os.path.join(OUT,'mix_v26.wav'),mix)
print('LUFS mix %.2f  musica %.2f  picco mix %.3f'%(lufs(mix),lufs(mus),k))
