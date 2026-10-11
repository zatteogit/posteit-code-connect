# v25: stesso suono caldo della v24 (piano elettrico, pad morbidi, spazzole), durata 112,5 s e tempi della timeline v25.
# Le sezioni seguono tl25.js: intro fino a 16 s (apertura del libro), eroi da 36 s (Aurora), trio e coppie 79-100 s,
# chiusura spostata di +38 s rispetto alla v24. I tocchi e le pagine si leggono da eventi25.json (tools/eventi25.js).
import numpy as np, wave, os
# uscita: <radice pacchetto>/assets/audio/
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','audio'); os.makedirs(OUT,exist_ok=True)
from scipy.signal import fftconvolve, butter, lfilter, sosfilt
SR=48000; DUR=112.5; N=int(SR*DUR); BEAT=0.5
rng=np.random.default_rng(11)
BUS={'mus':[np.zeros(N),np.zeros(N)],'sfx':[np.zeros(N),np.zeros(N)]}
def mtof(m): return 440*2**((m-69)/12)
def add(sig,t0,pan=0.0,g=1.0,bus='mus'):
    i=int(t0*SR); j=min(N,i+len(sig))
    if i>=N or j<=i: return
    s=sig[:j-i]*g; L,R=BUS[bus]; L[i:j]+=s*np.sqrt(0.5*(1-pan)); R[i:j]+=s*np.sqrt(0.5*(1+pan))
def lp(x,fc,o=2): b,a=butter(o,fc/(SR/2)); return lfilter(b,a,x)
def hp(x,fc,o=2): b,a=butter(o,fc/(SR/2),'high'); return lfilter(b,a,x)
CH=[[50,57,61,64,66,69],[47,54,57,61,64,66],[43,50,54,57,62,66],[45,52,54,57,62,64]]
def chord_at(t): return CH[int(t//2)%4]
# pad caldo: sinusoidi leggermente stonate con vibrato lento, attacco morbido, filtrato
def pad(notes,dur,g):
    n=int(dur*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for m in notes:
        for dt,ph0 in ((-0.06,0.0),(0.0,1.3),(0.06,2.1)):
            f=mtof(m)*(1+dt*0.01); vib=0.0025*np.sin(2*np.pi*4.6*t+ph0)
            ph=2*np.pi*f*np.cumsum(1+vib)/SR+ph0
            x+=np.sin(ph)+0.18*np.sin(2*ph)+0.05*np.sin(3*ph)
    x/=(3*len(notes)); e=np.minimum(1,t/0.9)*np.clip((dur-t)/0.9,0,1); return lp(x*e,3300)*g
# piano elettrico (FM tipo Rhodes): portante e modulante 1:1 con indice che decade, tremolo lieve
def epiano(m,g=1.0,dur=1.8):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    I=1.6*np.exp(-t/0.25)+0.25; mod=np.sin(2*np.pi*f*t)
    x=np.sin(2*np.pi*f*t+I*mod)*np.exp(-t/0.9) + 0.12*np.sin(2*np.pi*f*14*t)*np.exp(-t/0.05)
    x*=np.minimum(1,t/0.004)*(1+0.08*np.sin(2*np.pi*5.2*t)); return lp(x,5200)*g
# vibrafono per gli accenti del marchio (piu' morbido delle campane)
def vibe(m,g=1.0):
    n=int(4*SR); t=np.arange(n)/SR; f=mtof(m)
    x=np.sin(2*np.pi*f*t)*np.exp(-t/1.8)+0.25*np.sin(2*np.pi*4*f*t)*np.exp(-t/0.35)
    return lp(x*np.minimum(1,t/0.003)*(1+0.12*np.sin(2*np.pi*5.5*t)),5000)*g
def kick(g=1.0):
    n=int(0.5*SR); t=np.arange(n)/SR; f=46+55*np.exp(-t/0.04); ph=2*np.pi*np.cumsum(f)/SR
    return lp(np.sin(ph)*np.exp(-t/0.2),900)*g
def brush(g=1.0,dur=0.16):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n)
    b,a=butter(2,[1200/(SR/2),6000/(SR/2)],'band'); x=lfilter(b,a,x); e=np.minimum(1,t/0.015)*np.exp(-t/0.06); return x*e*g
def shaker(g=1.0):
    n=int(0.09*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); b,a=butter(2,[4000/(SR/2),9000/(SR/2)],'band')
    return lfilter(b,a,x)*np.minimum(1,t/0.01)*np.exp(-t/0.025)*g
def bass(m,dur,g):
    n=int(dur*SR); t=np.arange(n)/SR; f=mtof(m)
    x=(np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t)+0.1*np.sin(6*np.pi*f*t))*np.minimum(1,t/0.012)*np.exp(-t/0.8)
    return lp(x,700)*g
# effetti (traccia a parte): soffi morbidi, piu' bassi e piu' scuri
def whoosh(dur=0.6,g=1.0,rev=False):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); out=np.zeros(n); sg=1024
    for k in range(0,n,sg):
        p=k/n; fc=350+1800*(p if not rev else 1-p); b,a=butter(2,[fc*0.6/(SR/2),min(0.95,fc*1.5/(SR/2))],'band'); out[k:k+sg]=lfilter(b,a,x[k:k+sg])
    e=np.sin(np.pi*np.clip(t/dur,0,1))**2 if not rev else np.exp(-t/(dur*0.35))*np.minimum(1,t/0.03); return out*e*g
def riser(dur,g):
    n=int(dur*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); out=np.zeros(n); sg=2048
    for k in range(0,n,sg):
        fc=250+2200*(k/n)**2; b,a=butter(2,[fc*0.7/(SR/2),fc*1.4/(SR/2)],'band'); out[k:k+sg]=lfilter(b,a,x[k:k+sg])
    return out*(t/dur)**2*g
def tick(g):
    n=int(0.05*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*1800*t)*np.exp(-t/0.005)+0.3*rng.standard_normal(n)*np.exp(-t/0.002)
    return lp(hp(x,900),6000)*g
def thump(g): # impatto morbido per l'ingresso del giallo
    n=int(1.2*SR); t=np.arange(n)/SR; return lp(np.sin(2*np.pi*42*t)*np.minimum(1,t/0.01)*np.exp(-t/0.35),300)*g

# ---------------- musica
for bar in range(0,60):
    t0=bar*2.0
    if t0>=106.0: break
    add(pad(chord_at(t0),2.5,0.20 if t0<16 else 0.17),t0)
for i in range(int(DUR/0.25)):
    t=i*0.25; c=chord_at(t); seq=[c[1],c[3],c[4],c[5],c[4],c[3],c[2],c[3]]; m=seq[i%8]+12
    if t<0.25: continue
    if t<16.0:
        if i%2: continue
        g=0.08+0.10*(t/16)
    elif t<105.5: g=(0.16 if (i%2==0) else 0.10)*(0.8 if 36<=t<46 else 1.0)
    elif t<106.5: g=0.06 if i%2==0 else 0
    else: continue
    add(epiano(m,g),t,pan=0.3*np.sin(i*0.9))
for i in range(int(16/BEAT),int(105.5/BEAT)):
    t=i*BEAT; b=i%4
    if b in (0,2): add(kick(0.42),t)
    if t>=36 and b in (1,3): add(brush(0.10),t,pan=0.1)
    if t>=36: add(shaker(0.035),t+0.25,pan=-0.3)
    if t>=79 and t<100: add(shaker(0.022),t+0.125,pan=0.3); add(shaker(0.022),t+0.375,pan=0.3)
    if b==0: add(bass(chord_at(t)[0]-12,2.0,0.34),t)
# accenti musicali del marchio (vibrafono)
for tt,ms,gg in [(0.47,(81,74),0.06),(2.42,(86,74),0.06),(6.15,(86,),0.04),(16.0,(74,81),0.07),(107.03,(81,74),0.07)]:
    for k,mm in enumerate(ms): add(vibe(mm,gg*(1-0.2*k)),tt,0.15*(-1)**k)
add(pad([50,57,62,66,69],2.4,0.13),106.9)
# Aurora (36-46 s): velo alto e qualche nota di vibrafono mentre il fondale si muove
for tt,mm in [(36.5,(81,)),(38.5,(86,)),(40.5,(83,)),(42.5,(88,)),(44.5,(86,))]:
    add(vibe(mm[0],0.03),tt,0.35*(-1)**int(tt))
add(pad([74,78,81,85],9.8,0.06),36.2)
fin=[50,57,62,66,69,73]
add(pad(fin,4.6,0.24),108.7); add(vibe(86,0.11),108.92,0.15); add(vibe(74,0.10),108.92,-0.15); add(bass(38,3.5,0.32),108.92)
# ---------------- effetti (traccia a parte)
S='sfx'
add(whoosh(0.5,0.035,True),1.75,-0.2,bus=S); add(whoosh(1.4,0.05),3.0,0,bus=S); add(whoosh(0.7,0.06,True),7.9,0,bus=S)
add(riser(2.0,0.05),14.0,bus=S)
for w in [36,46,52,58,64,79,86,94]: add(whoosh(0.55,0.08),w-0.32,pan=0.4,bus=S); add(whoosh(0.5,0.04,True),w,pan=-0.4,bus=S)
add(whoosh(0.6,0.04),24.0,-0.2,bus=S)
import json
EV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'eventi25.json')))
for (tt,_),(pp,_) in zip(EV['taps'],EV['pages']):
    add(tick(0.07),tt,0.2,bus=S); add(whoosh(0.35,0.03,True),pp,-0.1,bus=S)
add(riser(2.2,0.05),104.6,bus=S); add(whoosh(0.6,0.07),106.35,0,bus=S); add(thump(0.22),106.95,bus=S); add(whoosh(0.5,0.04,True),108.3,-0.2,bus=S)

# ---------------- mix: riverbero caldo, calore sui medio-bassi, saturazione morbida
def reverb(L,R,mix,dec):
    n=int(2.8*SR); ti=np.arange(n)/SR
    irs=[lp(rng.standard_normal(n)*np.exp(-ti/dec),5000) for _ in range(2)]
    for ir in irs: ir[0]=0; ir/=np.sqrt((ir**2).sum())
    return L+mix*fftconvolve(L,irs[0])[:N], R+mix*fftconvolve(R,irs[1])[:N]
def peak(x,f0,gdb,q=0.8):
    A=10**(gdb/40); w=2*np.pi*f0/SR; al=np.sin(w)/(2*q)
    b=[1+al*A,-2*np.cos(w),1-al*A]; a=[1+al/A,-2*np.cos(w),1-al/A]; return lfilter(np.array(b)/a[0],np.array(a)/a[0],x)
def finish(L,R,name,fade=True,rv=0.30):
    L,R=reverb(L,R,rv,0.65)
    L=peak(L,220,2.5); R=peak(R,220,2.5); L=lp(L,9500,1); R=lp(R,9500,1)
    if fade:
        fe=np.ones(N); ft=np.arange(N)/SR; fe[ft>111.0]=np.clip((112.5-ft[ft>111.0])/1.5,0,1); L*=fe; R*=fe
    return L,R
mL,mR=finish(*BUS['mus'],'mus'); sL,sR=finish(*BUS['sfx'],'sfx',rv=0.18)
pk=max(np.abs(mL).max(),np.abs(mR).max()); g=0.86/pk
def tape(x,drive=1.35): return np.tanh(x*drive)/np.tanh(drive)
def write(path,L,R):
    st=np.stack([L,R],1); st=np.clip(st,-1,1)
    with wave.open(path,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
mus=(tape(mL*g),tape(mR*g)); sfx=(np.clip(sL*g,-1,1),np.clip(sR*g,-1,1))
write(os.path.join(OUT,'musica_v25.wav'),*mus); write(os.path.join(OUT,'effetti_v25.wav'),*sfx)
# mix di riferimento per il video: effetti a -4 dB rispetto alla musica
k=10**(-4/20); write(os.path.join(OUT,'mix_v25.wav'),tape(mL*g+sL*g*k,1.1),tape(mR*g+sR*g*k,1.1))
print('ok')
