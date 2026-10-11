# Grafico della metrica dell'ombra a terra per fotogramma (v25) confrontata con la consegna v24.
# uso: python3 plot_ombre25.py <radice_v25> <ffmpeg> <video_v24>
import sys,os,subprocess
import numpy as np
from PIL import Image, ImageDraw
R,FF,V24=sys.argv[1:4]
M=np.loadtxt(os.path.join(R,'check/metrica_ombre.csv'),delimiter=','); M=M[np.argsort(M[:,0])]
# v24: stessa fascia (y 820-960 px CSS) dalla consegna 1920x1200, a 320x200 in grigio
raw=subprocess.run([FF,'-v','error','-i',V24,'-vf','scale=320:200,format=gray','-f','rawvideo','-'],capture_output=True).stdout
A=np.frombuffer(raw,np.uint8).reshape(-1,200,320).astype(float)[:,164:192]; v24=255-A.mean((1,2))
def jumps(x): d=np.abs(np.diff(x)); return d
def iso(x): return int(((np.abs(x[1:-1]-x[:-2])>0.6)&(np.abs(x[1:-1]-x[2:])>0.6)&(np.abs(x[2:]-x[:-2])<0.2)).sum())
W,H=1800,260; img=Image.new('RGB',(W,3*H+40),'white'); dr=ImageDraw.Draw(img)
def panel(k,series,title,ymax):
    y0=k*H+30; dr.rectangle((60,y0,W-20,y0+H-50),outline='#bbb'); dr.text((60,y0-22),title,fill='black')
    for t in range(0,121,10): x=60+(W-80)*t/120; dr.line((x,y0+H-50,x,y0+H-45),fill='#999'); dr.text((x-6,y0+H-42),str(t),fill='#666')
    for xs,ys,col in series:
        pts=[(60+(W-80)*x/120, y0+H-50-(H-55)*min(1,y/ymax)) for x,y in zip(xs,ys)]; dr.line(pts,fill=col,width=1)
t24=np.arange(len(v24))/60; t25=M[:,0]/60; d24=np.abs(np.diff(v24)); d25=np.abs(np.diff(M[:,1]))
ym=max(v24.max(),M[:,1].max())*1.05
panel(0,[(t24,v24,'#888888')],'v24 (consegna): scurimento medio della fascia del pavimento (grigio)',ym)
panel(1,[(t25,M[:,1],'#0047BB')],'v25: stessa metrica, fotogramma per fotogramma (blu)',ym)
panel(2,[(t24[1:],d24,'#888888'),(t25[1:],d25,'#0047BB')],'|differenza| fra fotogrammi consecutivi · salti isolati (>0,6 coi vicini uguali): v24 %d, v25 %d'%(iso(v24),iso(M[:,1])),max(d24.max(),d25.max()))
img.save(os.path.join(R,'check/ombre.png')); print('isolati v24',iso(v24),'v25',iso(M[:,1]))
