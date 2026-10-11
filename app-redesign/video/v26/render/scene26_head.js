<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:400;src:url(fonts/Inter-Regular.woff2)}@font-face{font-family:Inter;font-weight:600;src:url(fonts/Inter-SemiBold.woff2)}@font-face{font-family:Inter;font-weight:800;src:url(fonts/Inter-ExtraBold.woff2)}
html,body{margin:0;background:#F0EFEC;width:1600px;height:1000px;overflow:hidden;font-family:Inter}
#stage{position:absolute;inset:0;perspective:2400px;perspective-origin:800px 460px}
#dev{position:absolute;left:800px;top:172px;width:0;height:0;transform-style:preserve-3d;transform-origin:0 0}
.half{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;transform-origin:0 0}
.el{position:absolute;left:0;top:0;transform-origin:0 0 0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.face{overflow:hidden}
.glass{background:#050608}
.rim{position:absolute;top:0;bottom:0;pointer-events:none;box-shadow:inset 0 0 0 1.2px #6b7a98,inset 0 0 0 2.6px #232b3d,inset 0 0 0 4px #0b0d12}
.back{background:linear-gradient(160deg,#35415a 0%,#26304a 40%,#1b2235 100%)}
.asb{position:absolute;left:0;top:0;right:0;height:34px;pointer-events:none;font:600 14px/1 Inter;z-index:6}
.asb .tm{position:absolute;left:24px;top:12px}
.asb .ic{position:absolute;right:20px;top:11px;display:flex;gap:6px;align-items:center}
.hole{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 38%,#2a2d33 0 22%,#050506 40%);box-shadow:0 0 0 1.5px rgba(0,0,0,.55);z-index:7;pointer-events:none}
.scr{position:absolute;overflow:hidden}
.scr img{position:absolute;left:0;top:0}
.shade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
.sheen{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(105deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.22) 50%,rgba(255,255,255,0) 62%);background-size:300% 100%}
.fold{position:absolute;top:0;bottom:0;width:70px;opacity:0;pointer-events:none}
#floor{position:absolute;top:870px;height:44px;background:radial-gradient(ellipse at center,rgba(0,0,0,.16),rgba(0,0,0,0) 70%)}
#floor2{position:absolute;top:882px;height:12px;background:radial-gradient(ellipse at center,rgba(0,0,0,.18),rgba(0,0,0,0) 72%)}
</style></head><body><div id="stage">
<div id="floor"></div><div id="floor2"></div><div id="intro" style="position:absolute;inset:0;z-index:50;background:#F0EFEC;opacity:1;pointer-events:none"></div><div id="tag" style="position:absolute;z-index:51;left:0;right:0;top:44px;text-align:center;font-weight:800;font-size:76px;letter-spacing:-1.5px;color:#003575;opacity:0">45 milioni di esperienze</div><div id="capw" style="position:absolute;left:0;right:0;top:936px;height:40px;text-align:center"><span id="cap" style="font-weight:600;font-size:22px;color:#33373d;opacity:0"></span></div><img id="logo" src="logo.svg" style="position:absolute;left:640px;top:930px;width:320px;opacity:0">
<div id="dev"><div id="right" class="half"></div><div id="leaf" class="half"></div></div>
</div>
<script>
// ---------- geometria ----------
const W=498, H=715, T=14, R=76, RH=1.5;           // R=76: concentrico col display interno (54 + cornice 22, kit Apple)           // mezza scocca, spessore, raggio esterno, raggio lato cerniera
const BASE=[44,56,80];                          // titanio Night Sky
const LIGHT=norm([-0.45,-0.55,0.70]);           // luce da alto-sinistra-fronte
function norm(v){const l=Math.hypot(...v);return v.map(x=>x/l)}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function mat(X,Y,Z,O){return 'matrix3d('+[X[0],X[1],X[2],0,Y[0],Y[1],Y[2],0,Z[0],Z[1],Z[2],0,O[0],O[1],O[2],1].map(v=>(+v).toFixed(4)).join(',')+')'}
function mk(parent,cls){const e=document.createElement('div');e.className='el '+(cls||'');parent.appendChild(e);return e}
// perimetro di un rettangolo arrotondato, orario (y in giù); skip = lato da non murare
function perimeter(x0,y0,w,h,r,skipLeft){ // r=[tl,tr,br,bl]
 const P=[]; const arc=(cx,cy,rr,a0,a1)=>{const n=rr>20?28:3;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)])}};
 const [tl,tr,br,bl]=r, PI=Math.PI;
 arc(x0+tl,y0+tl,tl,PI,1.5*PI); arc(x0+w-tr,y0+tr,tr,1.5*PI,2*PI); arc(x0+w-br,y0+h-br,br,0,0.5*PI); arc(x0+bl,y0+h-bl,bl,0.5*PI,PI);
 const segs=[]; for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length];const d=[B[0]-A[0],B[1]-A[1]];const L=Math.hypot(d[0],d[1]);if(L<0.01)continue;
   const n=[d[1]/L,-d[0]/L]; if(skipLeft && n[0]<-0.999) continue; segs.push({A,B,n,L});}
 return segs;
}
// una striscia di parete: da z=z0 a z=z1 lungo il segmento, normale uscente n (nel piano xy)
function wall(parent,s,z0,z1,list){
 const Y=[0,0,Math.sign(z1-z0)], Z=[s.n[0],s.n[1],0], X=cross(Y,Z);
 const d=[s.B[0]-s.A[0],s.B[1]-s.A[1],0]; const O0= dot(d,X)>0? s.A : s.B; const ov=0.7;
 const e=mk(parent); e.style.width=(s.L+2*ov)+'px'; e.style.height=Math.abs(z1-z0)+'px';
 e.style.transform=mat(X,Y,Z,[O0[0]-X[0]*ov,O0[1]-X[1]*ov,z0]); list.push({e,n:Z}); return e;
}
function face(parent,w,h,X,Y,Z,O,radius,cls){const e=mk(parent,'face '+cls);e.style.width=w+'px';e.style.height=h+'px';e.style.borderRadius=radius;e.style.transform=mat(X,Y,Z,O);return e}
const walls={right:[],leaf:[],spineR:[],spineL:[]};
// ---------- metà destra (fissa): schermo interno a z=0 verso +z, dorso a z=-T ----------
const right=document.getElementById('right');
for(const s of perimeter(0,0,W,H,[RH,R,R,RH],true)) wall(right,s,0,-T,walls.right);
const rBack=face(right,W,H,[-1,0,0],[0,1,0],[0,0,-1],[W,0,-T],R+'px '+RH+'px '+RH+'px '+R+'px','back');
// modulo fotocamere sul dorso, in alto verso il bordo libero (generico)
const _n0=right.children.length;
{const px=W-40-150, py=34, pw=150, ph=150, pr=44, P=7;
 for(const s of perimeter(px,py,pw,ph,[pr,pr,pr,pr],false)) wall(right,s,-T,-T-P,walls.right);
 const pl=face(right,pw,ph,[-1,0,0],[0,1,0],[0,0,-1],[px+pw,py,-T-P],pr+'px','back');
 pl.style.background='linear-gradient(150deg,#3c4862,#222a3e)';
 for(const [cx,cy] of [[42,42],[108,42],[42,108]]){const l=document.createElement('div');l.style.cssText='position:absolute;width:44px;height:44px;border-radius:50%;left:'+(cx-22)+'px;top:'+(cy-22)+'px;background:radial-gradient(circle at 40% 38%,#3a4256 0 18%,#0b0d12 30% 62%,#2d3549 66% 100%)';pl.appendChild(l);} }
const BACKSIDE=[...right.children].slice(_n0).concat([rBack]);
const rFront=face(right,W,H,[1,0,0],[0,1,0],[0,0,1],[0,0,0],RH+'px '+R+'px '+R+'px '+RH+'px','glass');
rFront.innerHTML='<div class="rim" style="left:-14px;right:0;border-radius:0 '+R+'px '+R+'px 0"></div><div id="rScr" class="scr" style="left:0;top:23px;width:474px;height:669px;border-radius:0 54px 54px 0"><img id="rImg" src="th0_r.png" style="transform-origin:50% 45%"><img id="rImg2" src="th1_r.png" style="opacity:0;transform-origin:50% 45%"><img id="rBlur" src="r_cont_blur.png"><div id="rDim" style="position:absolute;inset:0;background:#000;opacity:0"></div></div><div class="fold" id="rFold" style="left:0;background:linear-gradient(90deg,rgba(0,0,0,.16),rgba(0,0,0,0))"></div><div id="rShade" class="shade"></div>';
// ---------- anta (ruota): schermo interno a z=0 verso -z, display esterno a z=+T ----------
const leaf=document.getElementById('leaf');
for(const s of perimeter(0,0,W,H,[RH,R,R,RH],true)) wall(leaf,s,0,T,walls.leaf);
const lIn=face(leaf,W+1,H,[-1,0,0],[0,1,0],[0,0,-1],[W,0,0],R+'px '+RH+'px '+RH+'px '+R+'px','glass');
lIn.innerHTML='<div class="rim" style="left:0;right:-14px;border-radius:'+R+'px 0 0 '+R+'px"></div><div id="lScr" class="scr" style="left:21px;top:23px;width:478px;height:669px;border-radius:54px 0 0 54px"><img id="lImg" src="th0_l.png" style="width:478px;height:669px;transform-origin:50% 45%"><img id="lImg2" src="th1_l.png" style="width:478px;height:669px;opacity:0;transform-origin:50% 45%"><img id="lBlur" src="l_cont_blur.png" style="width:478px;height:669px"><div id="lDim" style="position:absolute;inset:0;background:#000;opacity:0"></div></div><div class="fold" id="lFold" style="right:0;background:linear-gradient(270deg,rgba(0,0,0,.20),rgba(0,0,0,0))"></div><div id="bShade" class="shade"></div><div id="bSheen" class="sheen"></div>';
const lOut=face(leaf,W,H,[1,0,0],[0,1,0],[0,0,1],[0,0,T],RH+'px '+R+'px '+R+'px '+RH+'px','glass');
lOut.innerHTML='<div class="rim" style="left:-14px;right:0;border-radius:0 '+R+'px '+R+'px 0"></div><div id="cScr" class="scr" style="left:16px;top:18px;width:466px;height:678px;border-radius:7.5px 60px 60px 7.5px"><img id="cImg" src="th0_c.png"><img id="cBlur" src="c_screen_blur.png" style="opacity:0"></div><img class="hwlens" src="lens.png" style="position:absolute;left:411.5px;top:43.5px;width:44px;height:44px;z-index:4;pointer-events:none"><div id="fShade" class="shade"></div><div id="fSheen" class="sheen"></div>';

// piani di rinforzo: copia di ogni faccia 0,6px verso l'interno, così le micro-fessure del compositing non mostrano lo sfondo
function backing(f,X,Y,Z,O,d){const c=f.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));c.querySelectorAll('.shade,.sheen,.fold').forEach(n=>n.remove());
 c.style.transform=mat(X,Y,Z,[O[0]-Z[0]*d,O[1]-Z[1]*d,O[2]-Z[2]*d]);c.classList.add('bk');f._bk=c;f.parentNode.insertBefore(c,f);return c;}
backing(rFront,[1,0,0],[0,1,0],[0,0,1],[0,0,0],0.6);
backing(lIn,[-1,0,0],[0,1,0],[0,0,-1],[W,0,0],0.6);
backing(lOut,[1,0,0],[0,1,0],[0,0,1],[0,0,T],0.6);
backing(rBack,[-1,0,0],[0,1,0],[0,0,-1],[W,0,-T],0.6);
// ---------- dorso cilindrico: due archi di raggio T attorno all'asse, ricalcolati a ogni fotogramma ----------
const NS=9, spR=[], spL=[];
for(let i=0;i<NS;i++){const a=mk(right);a.style.height=(H-2*RH)+'px';spR.push(a);const b=mk(leaf);b.style.height=(H-2*RH)+'px';spL.push(b);}
function spine(alpha){
 const span=(180-alpha)/2*Math.PI/180; // ogni metà copre metà del cuneo esterno
 const rr=T/Math.cos(span/NS/2);
 for(let i=0;i<NS;i++){
  const a0=span*i/NS, a1=span*(i+1)/NS, am=(a0+a1)/2;
  // metà destra: P=(-T sin, -T cos), normale (-sin,0,-cos)
  { const A=[-rr*Math.sin(a0),0,-rr*Math.cos(a0)], B=[-rr*Math.sin(a1),0,-rr*Math.cos(a1)], n=[-Math.sin(am),0,-Math.cos(am)];
    setSpine(spR[i],A,B,n); }
  { const A=[-rr*Math.sin(a0),0,rr*Math.cos(a0)], B=[-rr*Math.sin(a1),0,rr*Math.cos(a1)], n=[-Math.sin(am),0,Math.cos(am)];
    setSpine(spL[i],A,B,n); }
 }
}
function setSpine(e,A,B,n){const Y=[0,1,0], X=cross(Y,n); const d=[B[0]-A[0],0,B[2]-A[2]]; const L=Math.hypot(d[0],d[2]); const O= dot(d,X)>0?A:B; const ov=0.7;
 e.style.width=(L+2*ov)+'px'; e.style.transform=mat(X,Y,n,[O[0]-X[0]*ov,RH,O[2]-X[2]*ov]); e._n=n;}
// ---------- materiale: lambert + speculare, per normale in coordinate mondo ----------
function rotY(v,deg){const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]}
const HV=norm([LIGHT[0],LIGHT[1],LIGHT[2]+1]);
function metal(nw){const d=Math.max(0,dot(nw,LIGHT)), s=Math.pow(Math.max(0,dot(nw,HV)),28), f=Math.pow(1-Math.max(0,nw[2]),3);
 const k=0.42+0.85*d; const c=BASE.map(v=>Math.min(255,v*k+ s*150 + f*18)); return 'rgb('+c.map(v=>v|0).join(',')+')';}
function paint(list,deg){for(const w of list){w.e.style.background=metal(rotY(w.n,deg));}}
function paintSpine(arr,deg){for(const e of arr){e.style.background=metal(rotY(e._n,deg));}}
// ================= SCENE 9 · coreografia «pose Apple» + musica sincronizzata (120 BPM) =================
function bez(p1x,p1y,p2x,p2y){const cx=3*p1x,bx=3*(p2x-p1x)-cx,ax=1-cx-bx,cy=3*p1y,by=3*(p2y-p1y)-cy,ay=1-cy-by;
 const X=t=>((ax*t+bx)*t+cx)*t,Yf=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
 return x=>{if(x<=0)return 0;if(x>=1)return 1;let t=x;for(let i=0;i<10;i++){const e=X(t)-x;if(Math.abs(e)<1e-7)break;t-=e/dX(t);}return Yf(t);}}
const soft=bez(0.4,0,0.2,1), io=bez(0.45,0,0.55,1), openE=bez(0.32,0,0.12,1), snap=bez(0.7,0,0.2,1);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)); const seg=(t,a,b)=>cl((t-a)/(b-a),0,1);
function track(K,t,e){e=e||io; if(t<=K[0][0])return K[0][1]; for(let i=0;i<K.length-1;i++){const [t0,v0]=K[i],[t1,v1]=K[i+1]; if(t<=t1) return v0+(v1-v0)*e(seg(t,t0,t1));} return K[K.length-1][1];}
const S='sets16/';
const THEMES=[
 ['qw','Quick Win','#EEDC00'],['minimal-chiara','Minimal chiara','#EEDC00'],['minimal-scura','Minimal scura','#EEDC00'],
 ['glass','Glass chiara','#EEDC00'],['glass-scura-giallo','Glass scura','#EEDC00'],['aurora','Aurora','#22A38F'],
 ['notte','Premium','#3D63C9'],['rosa-iri','Rosa iridescente','#E9A8C8'],['giallo-iri','Giallo iridescente','#F2D70A'],
 ['nazionale','Nazionale','#1560BD'],['peanuts','Peanuts','#F2E8C9'],['big-hero-6','Big Hero 6','#B5121B'],
 ['one-piece','One Piece','#2E7FC2'],['disney','Disney · Trilli','#5A5AD8']
].map(([d,n,g])=>({d,r:'sets10/'+d+'/r.png',l:'sets10/'+d+'/l.png',c:'sets22/'+d+'/c.png',home:S+d+'/content.png',bar:S+d+'/bar.png',home_ios:S+d+'/content_ios.png',bar_ios:S+d+'/bar_ios.png',bar_and:S+d+'/bar_and.png',cut:d!=='qw',bar_cut:S+d+'/bar_cut.png',bar_cut_ios:S+d+'/bar_cut_ios.png',pre:S+d+'/pre_a.png',n,g,m:META[d]}));
const TI={}; THEMES.forEach((t,i)=>TI[t.r.split('/')[1]]=i);
window.POSE=null; // per i test: oggetto con i parametri
const HOLDS=[];
function tin(t){ let off=0; for(const [h,d] of HOLDS){ if(t<h+off) return t-off; if(t<h+off+d) return h; off+=d; } return t-off; }
function poseAt(t){ return window.POSE || TL(tin(t)); }
function hexmix(a,b,p){const A=[1,3,5].map(i=>parseInt(a.substr(i,2),16)),B=[1,3,5].map(i=>parseInt(b.substr(i,2),16));return A.map((v,i)=>Math.round(v+(B[i]-v)*p));}
const sm=bez(0.4,0,0.2,1);
function setImg(id,src){const e=document.getElementById(id); if(!e.getAttribute('src')||!e.getAttribute('src').endsWith(src)) e.setAttribute('src',src);}
const ZOOM={rImg:1,rImg2:1,lImg:1,lImg2:1,cImg:1,cImg2:1};
function crossImg(idA,idB,fa,fb,pp,blurMax){blurMax=blurMax==null?14:blurMax;const zA=ZOOM[idA]||1,zB=ZOOM[idB]||1;const X=document.getElementById(idA),Z=document.getElementById(idB);
 setImg(idA,fa); setImg(idB,fb);
 const bA=blurMax*sm(seg(pp,0,0.5)), bB=blurMax*(1-sm(seg(pp,0.45,1))), oB=pp>0?sm(seg(pp,0.3,0.62)):0, dip=1-0.06*Math.sin(Math.PI*pp);
 X.style.filter=bA>0.05?'blur('+bA.toFixed(2)+'px) brightness('+dip.toFixed(3)+')':'none'; X.style.transform='scale('+((1+0.03*sm(seg(pp,0,0.5)))*zA).toFixed(4)+')';
 Z.style.opacity=oB.toFixed(3); Z.style.filter=bB>0.05?'blur('+bB.toFixed(2)+'px) brightness('+dip.toFixed(3)+')':'none'; Z.style.transform='scale('+((1.03-0.03*sm(seg(pp,0.45,1)))*zB).toFixed(4)+')';}
// ---- StandBy (schermo orizzontale nelle pose a laptop/tenda) ----
function sbHTML(kind,w,h){w=w||669;h=h||474;
 const F='font-family:Inter;'; const B='#003575';
 const clock=(x,y,fs)=>'<div style="position:absolute;left:'+x+'px;top:'+y+'px;'+F+'font-weight:800;font-size:'+fs+'px;line-height:1;color:'+B+';letter-spacing:'+(-fs/25)+'px">9:41</div><div style="position:absolute;left:'+(x+4)+'px;top:'+(y+fs+10)+'px;'+F+'font-weight:600;font-size:22px;line-height:1.25;width:190px;color:rgba(0,53,117,.82)">mercoledì<br>7 ottobre</div>';
 let body='';
 if(kind==='pst'){
  body=clock(36,52,96)+
  '<div style="position:absolute;left:250px;top:32px;width:385px;height:410px;border-radius:28px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.16)">'+
   '<img src="logo.svg" style="position:absolute;left:24px;top:24px;width:120px">'+
   '<div style="position:absolute;left:24px;top:58px;'+F+'font-weight:700;font-size:20px;color:#1A1C1E">Poste Italiane · PST</div>'+
   '<div style="position:absolute;left:24px;top:84px;'+F+'font-weight:500;font-size:15px;color:#6B6E76">Euronext Milan</div>'+
   '<div style="position:absolute;left:24px;top:116px;'+F+'font-weight:800;font-size:44px;line-height:1;color:'+B+';letter-spacing:-1px">24,68 €</div>'+
   '<div style="position:absolute;left:220px;top:124px;padding:5px 12px;border-radius:14px;background:#E3F3E8;'+F+'font-weight:700;font-size:18px;color:#12783D">▲ +0,78%</div>'+
   '<svg style="position:absolute;left:24px;top:180px" width="337" height="120" viewBox="0 0 337 120"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12783D" stop-opacity=".22"/><stop offset="1" stop-color="#12783D" stop-opacity="0"/></linearGradient></defs>'+
    '<line x1="0" y1="14" x2="337" y2="14" stroke="#C6C6C9" stroke-dasharray="4 4"/><line x1="0" y1="104" x2="337" y2="104" stroke="#C6C6C9" stroke-dasharray="4 4"/>'+
    '<path d="M0 62 L20 70 L40 84 L60 104 L80 92 L100 86 L120 74 L140 78 L160 60 L180 52 L200 58 L220 40 L240 34 L260 44 L280 26 L300 14 L320 22 L337 20 L337 120 L0 120Z" fill="url(#pg)"/>'+
    '<path d="M0 62 L20 70 L40 84 L60 104 L80 92 L100 86 L120 74 L140 78 L160 60 L180 52 L200 58 L220 40 L240 34 L260 44 L280 26 L300 14 L320 22 L337 20" fill="none" stroke="#12783D" stroke-width="3" stroke-linejoin="round"/>'+
    '<circle cx="337" cy="20" r="5" fill="#12783D"/></svg>'+
   '<div style="position:absolute;left:24px;top:306px;width:337px;display:flex;justify-content:space-between;'+F+'font-weight:500;font-size:13px;color:#6B6E76"><span>09:00</span><span>13:00</span><span>17:30</span></div>'+
   '<div style="position:absolute;left:24px;top:334px;'+F+'font-weight:600;font-size:16px;color:#1A1C1E">Min 24,38 · Max 24,71</div>'+
   '<div style="position:absolute;left:24px;top:362px;'+F+'font-weight:500;font-size:13px;color:#6B6E76">Dati illustrativi · chiusura 05/10</div></div>';
 } else if(kind==='pstbase'){
  const seg=['1G','1S','1M','1A','5A'].map((x,i)=>'<div style="flex:1;text-align:center;padding:12px 0;border-radius:22px;'+(i===0?'background:#fff;color:'+B+';box-shadow:0 2px 8px rgba(0,0,0,.12)':'color:rgba(0,53,117,.75)')+'">'+x+'</div>').join('');
  body='<div style="position:absolute;left:60px;top:60px;'+F+'font-weight:700;font-size:20px;color:'+B+'">Periodo</div>'+
  '<div style="position:absolute;left:60px;top:98px;width:549px;display:flex;gap:6px;padding:6px;border-radius:28px;background:rgba(255,255,255,.45);'+F+'font-weight:700;font-size:20px">'+seg+'</div>'+
  '<div style="position:absolute;left:60px;top:200px;width:268px;height:60px;border-radius:30px;background:#0047BB;color:#fff;'+F+'font-weight:700;font-size:20px;display:flex;align-items:center;justify-content:center">Apri in app</div>'+
  '<div style="position:absolute;left:341px;top:200px;width:268px;height:60px;border-radius:30px;background:#fff;color:#0047BB;'+F+'font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center">Imposta avviso di prezzo</div>';
 } else {
  const steps=['Accettato','In transito','In consegna','Consegnato'];
  const tl=steps.map((x,i)=>'<div style="position:absolute;left:'+(i*81)+'px;top:0;width:81px;text-align:center"><div style="margin:0 auto;width:'+(i===2?18:12)+'px;height:'+(i===2?18:12)+'px;border-radius:50%;background:'+(i<=2?'#0047BB':'#C6C6C9')+';'+(i===2?'box-shadow:0 0 0 5px rgba(0,71,187,.18);':'margin-top:3px;')+'"></div><div style="margin-top:10px;'+F+'font-weight:'+(i===2?700:500)+';font-size:12px;color:'+(i<=2?'#1A1C1E':'#6B6E76')+'">'+x+'</div></div>').join('');
  body=clock(34,44,104)+
  '<div style="position:absolute;right:30px;top:28px;width:368px;height:300px;border-radius:24px;background:#fff;box-shadow:0 8px 40px rgba(0,0,0,.12)">'+
   '<div style="position:absolute;left:22px;top:22px;padding:5px 12px;border-radius:12px;background:#EEDC00;'+F+'font-weight:700;font-size:14px;color:'+B+'">In arrivo</div>'+
   '<div style="position:absolute;left:22px;top:66px;'+F+'font-weight:700;font-size:24px;color:#1A1C1E">Il tuo pacco</div>'+
   '<div style="position:absolute;left:22px;top:102px;'+F+'font-weight:700;font-size:20px;color:'+B+'">In consegna oggi</div>'+
   '<div style="position:absolute;left:22px;top:130px;'+F+'font-weight:500;font-size:18px;color:#45474D">14:00 – 16:00</div>'+
   '<div style="position:absolute;left:22px;top:190px;width:324px;height:60px"><div style="position:absolute;left:40px;top:8px;width:243px;height:3px;background:#C6C6C9"></div><div style="position:absolute;left:40px;top:8px;width:162px;height:3px;background:#0047BB"></div>'+tl+'</div></div>'+
  '<div style="position:absolute;left:34px;bottom:34px;'+F+'font-weight:600;font-size:17px;color:rgba(0,53,117,.82)">Codice 3UW1C0458217</div>'+
  '<div style="position:absolute;right:84px;bottom:24px;padding:14px 30px;border-radius:26px;background:#0047BB;'+F+'font-weight:700;font-size:18px;color:#fff">Traccia</div>';
 }
 return '<div class="sb" style="position:absolute;left:0;top:0;width:'+w+'px;height:'+h+'px;transform-origin:0 0;transform:translate(0,'+w+'px) rotate(-90deg);opacity:0;overflow:hidden">'+
 '<div class="sbbg" style="position:absolute;inset:0"></div><div class="sbfg" style="position:absolute;inset:0">'+body+'</div></div>';}
// ---- muro di schermi finale ----
let WALL=[];
function buildWall(){const w=document.createElement('div');w.id='wall';w.style.cssText='position:absolute;inset:0;perspective:2200px;perspective-origin:800px 480px;pointer-events:none';
 const inner=document.createElement('div');inner.id='wallIn';inner.style.cssText='position:absolute;left:0;top:0;width:1600px;height:1000px;transform-style:preserve-3d';w.appendChild(inner);
 const order=[0,1,2,13,3,4,5,6,7,8,9,10,11,12]; const cols=7, cw=150, chh=218, gx=34, gy=34;
 const W0=cols*cw+(cols-1)*gx, H0=2*chh+1*gy, x0=800-W0/2, y0=470-H0/2;
 order.forEach((ti,i)=>{const c=document.createElement('div');const col=i%cols,row=Math.floor(i/cols);
  c.style.cssText='position:absolute;left:'+(x0+col*(cw+gx))+'px;top:'+(y0+row*(chh+gy))+'px;width:'+cw+'px;height:'+chh+'px;border-radius:26px;background:#14171f;box-shadow:0 18px 40px rgba(0,0,0,.22),inset 0 0 0 1.5px #6b7a98;opacity:0';
  c.innerHTML='<img src="'+THEMES[ti].c+'" style="position:absolute;left:6px;top:6px;width:'+(cw-12)+'px;height:'+(chh-12)+'px;border-radius:20px;object-fit:cover">';
  inner.appendChild(c); WALL.push({e:c,i,center:(row===0&&col===3)});});
 document.getElementById('stage').appendChild(w);}

// ---- sfocatura progressiva alla Apple: copie sfocate con maschera a gradiente + velo scuro ----
const PW={l:478,r:474,c:466};
function addProg(scrId,key,imgId,origin){const scr=document.getElementById(scrId)||document.getElementById(imgId).parentNode;
 const mk2=(id,blur)=>{const im=document.createElement('img');im.id=id;im.style.cssText='position:absolute;left:0;top:0;transform-origin:'+origin+';filter:blur('+blur+'px);opacity:0;pointer-events:none';
   if(key==='l'){im.style.width='478px';im.style.height='669px';} scr.insertBefore(im,scr.querySelector('.sb'));return im;};
 mk2(key+'BH',26); mk2(key+'BL',9);
 const dk=document.createElement('div');dk.id=key+'DK';dk.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0';scr.insertBefore(dk,scr.querySelector('.sb'));
 document.getElementById(imgId).style.transformOrigin=origin; document.getElementById(imgId+'2').style.transformOrigin=origin;}
// E = bordo della sfocatura in coordinate «composite» (0 = bordo sinistro del pannello sinistro, 952 = bordo destro del destro)
function progSet(key,src,zoom,E,amt,dark,off){ // off = x del pannello nella composita
 const H=document.getElementById(key+'BH'),Lb=document.getElementById(key+'BL'),D=document.getElementById(key+'DK');
 for(const im of [H,Lb]){ if(!im.getAttribute('src')||!im.getAttribute('src').endsWith(src)) im.setAttribute('src',src); im.style.transform='scale('+zoom.toFixed(4)+')'; }
 const e=E-off, f=150; // larghezza della sfumatura
 const g=(a,b)=>'linear-gradient(90deg,#000 '+a.toFixed(1)+'px,rgba(0,0,0,0) '+b.toFixed(1)+'px)';
 H.style.webkitMaskImage=g(e-2*f,e-f); H.style.maskImage=H.style.webkitMaskImage; H.style.opacity=(amt).toFixed(3);
 Lb.style.webkitMaskImage=g(e-f,e+0.4*f); Lb.style.maskImage=Lb.style.webkitMaskImage; Lb.style.opacity=(amt).toFixed(3);
 D.style.background='linear-gradient(90deg,rgba(0,0,0,'+(0.55*dark).toFixed(3)+') '+(e-2.2*f-off*0).toFixed(1)+'px,rgba(0,0,0,0) '+(e+0.2*f).toFixed(1)+'px)'; D.style.opacity=dark>0.001?'1':'0';}

// ---- modalità «finestra» (come il viewer Apple): il contenuto interno resta diritto e allineato alla camera,
//      gli schermi lo ritagliano; dove il pannello in prospettiva è più alto restano bande nere sopra e sotto ----
const CW=952, CH=669; // composita sinistra (478) + destra (474)
function addProbes(scrId,key,w,h){const scr=document.getElementById(scrId);
 for(const [c,x,y] of [['tl',0,0],['tr',w,0],['bl',0,h],['br',w,h]]){const d=document.createElement('div');d.id=key+'_'+c;d.style.cssText='position:absolute;width:1px;height:1px;left:'+(x-0.5)+'px;top:'+(y-0.5)+'px;pointer-events:none';scr.appendChild(d);}}
function pt(id){const r=document.getElementById(id).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];}
function hull(P){const cx=P.reduce((a,p)=>a+p[0],0)/P.length, cy=P.reduce((a,p)=>a+p[1],0)/P.length;return P.slice().sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx));}
function makeComp(parent,tag){const c=document.createElement('div');c.className='comp';c.style.cssText='position:absolute;left:0;top:0;width:'+CW+'px;height:'+CH+'px;transform-origin:0 0';
 const inner=document.createElement('div');inner.className='inner';inner.style.cssText='position:absolute;inset:0;transform-origin:478px 50%';c.appendChild(inner);
 const im=(cls,x,w,f)=>{const e=document.createElement('img');e.className=cls;e.style.cssText='position:absolute;left:'+x+'px;top:0;width:'+w+'px;height:'+CH+'px;'+(f||'');inner.appendChild(e);return e;};
 im('aL',0,478); im('aR',478,474); im('bL',0,478,'opacity:0'); im('bR',478,474,'opacity:0');
 im('hL',0,478,'filter:blur(26px)'); im('hR',478,474,'filter:blur(26px)'); im('lL',0,478,'filter:blur(9px)'); im('lR',478,474,'filter:blur(9px)');
 const dk=document.createElement('div');dk.className='dk';dk.style.cssText='position:absolute;inset:0';inner.appendChild(dk);
 parent.appendChild(c);return c;}
function setSrc(e,src){if(!e.getAttribute('src')||!e.getAttribute('src').endsWith(src))e.setAttribute('src',src);}
// rettangolo arrotondato (coordinate locali dello schermo) proiettato sullo schermo con l'omografia dei 4 angoli misurati
function homog(p0,p1,p2,p3){const dx1=p1[0]-p2[0],dx2=p3[0]-p2[0],dx3=p0[0]-p1[0]+p2[0]-p3[0],dy1=p1[1]-p2[1],dy2=p3[1]-p2[1],dy3=p0[1]-p1[1]+p2[1]-p3[1];
 let g=0,hh=0; const den=dx1*dy2-dx2*dy1; if(Math.abs(dx3)>1e-6||Math.abs(dy3)>1e-6){g=(dx3*dy2-dx2*dy3)/den; hh=(dx1*dy3-dx3*dy1)/den;}
 const a=p1[0]-p0[0]+g*p1[0], b=p3[0]-p0[0]+hh*p3[0], c=p0[0], d=p1[1]-p0[1]+g*p1[1], e=p3[1]-p0[1]+hh*p3[1], f=p0[1];
 return (u,v)=>{const w=g*u+hh*v+1;return[(a*u+b*v+c)/w,(d*u+e*v+f)/w];};}
function quadMatrix(q,w,h){const [p0,p1,p2,p3]=q; const dx1=p1[0]-p2[0],dx2=p3[0]-p2[0],dx3=p0[0]-p1[0]+p2[0]-p3[0],dy1=p1[1]-p2[1],dy2=p3[1]-p2[1],dy3=p0[1]-p1[1]+p2[1]-p3[1];
 let g=0,hh=0; const den=dx1*dy2-dx2*dy1; if(Math.abs(dx3)>1e-6||Math.abs(dy3)>1e-6){g=(dx3*dy2-dx2*dy3)/den; hh=(dx1*dy3-dx3*dy1)/den;}
 const a=p1[0]-p0[0]+g*p1[0], b=p3[0]-p0[0]+hh*p3[0], c=p0[0], d=p1[1]-p0[1]+g*p1[1], e=p3[1]-p0[1]+hh*p3[1], f=p0[1];
 return 'matrix3d('+[a/w,d/w,0,g/w, b/h,e/h,0,hh/h, 0,0,1,0, c,f,0,1].map(v=>v.toFixed(8)).join(',')+')';}
function roundQuad(key,w,h,r){const M=homog(pt(key+'_tl'),pt(key+'_tr'),pt(key+'_br'),pt(key+'_bl')); const P=[];
 const arc=(cx,cy,rr,a0,a1)=>{ if(rr<0.5){P.push([cx,cy]);return;} const n=12; for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n; P.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)]);} };
 const PI=Math.PI; arc(r[0],r[0],r[0],PI,1.5*PI); arc(w-r[1],r[1],r[1],1.5*PI,2*PI); arc(w-r[2],h-r[2],r[2],0,0.5*PI); arc(r[3],h-r[3],r[3],0.5*PI,PI);
 return 'polygon('+P.map(([x,y])=>M(x/w,y/h)).map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')';}
function renderWin(P,A,B,lFacing,fFacing){
 const win=document.getElementById('win'); const on=(P.win||0)>0.001; win.style.display=on?'block':'none'; if(!on){ for(const id of ['rScr','lScr','cScr']) holes(id,false); return; }
 const poly=q=>'polygon('+q.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')';
 const qL=hull([pt('pl_tl'),pt('pl_tr'),pt('pl_br'),pt('pl_bl')]), qR=hull([pt('pr_tl'),pt('pr_tr'),pt('pr_br'),pt('pr_bl')]);
 // composita interna: alta quanto il lato cerniera dello schermo fisso, ancorata a meta' cerniera, sempre diritta
 const Ht=pt('pr_tl'), Hb=pt('pr_bl'); const h=Math.hypot(Hb[0]-Ht[0],Hb[1]-Ht[1]); const k=h/CH; const hx=(Ht[0]+Hb[0])/2, hy=(Ht[1]+Hb[1])/2;
 const wl=document.getElementById('winL'), wr=document.getElementById('winR');
 wl.style.clipPath=roundQuad('pl',478,669,[54,0,0,54]); wr.style.clipPath=roundQuad('pr',474,669,[0,54,54,0]); wl.style.display=lFacing>0.02?'block':'none';
 const pc=sm(seg(P.pl||0,0,1)), z=P.zi||1, E=(P.wE==null?0:P.wE), f=150, V=P.wV||0;
 for(const w of [wl,wr]){const c=w.querySelector('.comp'); c.style.transform='translate('+(hx-478*k).toFixed(2)+'px,'+(hy-CH/2*k).toFixed(2)+'px) scale('+k.toFixed(5)+')';
  const inner=c.querySelector('.inner'); inner.style.transform='scale('+z.toFixed(4)+')';
  const [aL,aR,bL,bR,hL,hR,lL,lR]=['aL','aR','bL','bR','hL','hR','lL','lR'].map(n=>c.querySelector('.'+n));
  setSrc(aL,A.l);setSrc(aR,A.r);setSrc(bL,B.l);setSrc(bR,B.r); bL.style.opacity=bR.style.opacity=pc.toFixed(3);
  const D=pc>0.5?B:A; setSrc(hL,D.l);setSrc(hR,D.r);setSrc(lL,D.l);setSrc(lR,D.r);
  // sfocatura e velo di PROFONDITA', misurati sullo SCHERMO: il bordo verticale che appare piu' alto e' il piu' vicino, ed e' fuori fuoco
  const eH=(q)=>{const s=q.slice().sort((a,b)=>a[0]-b[0]); const L=[s[0],s[1]], R=[s[2],s[3]]; const hh=p=>Math.abs(p[0][1]-p[1][1]); return [hh(L),hh(R)];};
  const [lhL,lhR]=eH([pt('pl_tl'),pt('pl_tr'),pt('pl_br'),pt('pl_bl')]);
  const nearLeft=lhL>=lhR, dK=lFacing>0.02?cl((Math.max(lhL,lhR)/Math.max(1,Math.min(lhL,lhR))-1)*4.5,0,1):0;
  const W1=478*(0.42+0.45*dK), W2=Math.min(478,W1*1.5);
  const gm=(w)=>'linear-gradient('+(nearLeft?'90deg':'270deg')+',#000 0px,rgba(0,0,0,0) '+w.toFixed(1)+'px)';
  hL.style.webkitMaskImage=hL.style.maskImage=gm(W1); lL.style.webkitMaskImage=lL.style.maskImage=gm(W2);
  hL.style.opacity=Math.pow(dK,0.8).toFixed(3); lL.style.opacity=Math.min(1,1.6*dK).toFixed(3); hR.style.opacity=lR.style.opacity='0';
  // velo: scuro dal bordo vicino dell'anta; il pannello destro, quando e' lui a guardare via (appena svelato), e' dimmato
  const Vl=0.6*dK, Dr=0.6*(1-sm(cl(((P.alpha||0)-40)/140,0,1)));
  const lg=nearLeft?'rgba(0,0,0,'+Vl.toFixed(3)+') 0px,rgba(0,0,0,0) '+(W1*0.9).toFixed(1)+'px,rgba(0,0,0,0) 476px':'rgba(0,0,0,0) 0px,rgba(0,0,0,0) '+(478-W1*0.9).toFixed(1)+'px,rgba(0,0,0,'+Vl.toFixed(3)+') 476px';
  const dk=c.querySelector('.dk'); dk.style.background='linear-gradient(90deg,'+lg+',rgba(0,0,0,'+Dr.toFixed(3)+') 480px,rgba(0,0,0,'+Dr.toFixed(3)+') 952px)';}
 // schermo esterno: immagine diritta, alta quanto il lato cerniera; dove l'anta in prospettiva e' piu' alta restano bande nere
 const wc=document.getElementById('winC'); const cOn=false;
 wc.style.display=cOn?'block':'none';
 if(cOn){const qC=hull([pt('pc_tl'),pt('pc_tr'),pt('pc_br'),pt('pc_bl')]); wc.style.clipPath=roundQuad('pc',466,678,[7.5,60,60,7.5]);
  const Ct=pt('pc_tl'), Cb=pt('pc_bl'); const hc=Math.hypot(Cb[0]-Ct[0],Cb[1]-Ct[1]); const kc=hc/678;
  const cc=wc.querySelector('.cc'); const Q=[pt('pc_tl'),pt('pc_tr'),pt('pc_br'),pt('pc_bl')], bq=(P.wcB==null?1:P.wcB), R0=[Ct,[Ct[0]+466*kc,Ct[1]],[Ct[0]+466*kc,Ct[1]+678*kc],[Ct[0],Ct[1]+678*kc]];
   cc.style.transform=quadMatrix(Q.map((q,i)=>[q[0]+(R0[i][0]-q[0])*bq,q[1]+(R0[i][1]-q[1])*bq]),466,678);
  const ci=wc.querySelector('.ci'); setSrc(ci,(P.pc>0.5?B:A).c); ci.style.filter='none'; const cbl=wc.querySelector('.cbl'); setSrc(cbl,(P.pc>0.5?B:A).c);
  const [hl,hr]=(()=>{const s=[pt('pc_tl'),pt('pc_tr'),pt('pc_br'),pt('pc_bl')].sort((a,b)=>a[0]-b[0]); return [Math.abs(s[0][1]-s[1][1]),Math.abs(s[2][1]-s[3][1])];})(); const farR=hr>hl; const dC=cl((1-Math.min(hl,hr)/Math.max(hl,hr,1))*8,0,1); const dir=farR?'270deg':'90deg';
  cbl.style.webkitMaskImage=cbl.style.maskImage='linear-gradient('+dir+',#000 0%,#000 '+(18*dC).toFixed(1)+'%,rgba(0,0,0,0) '+(42+40*dC).toFixed(1)+'%)'; cbl.style.opacity=(Math.pow(dC,0.8)*bq).toFixed(3);
  const cv=wc.querySelector('.cv'); const cV=0.35*dC/0.75*bq; cv.style.background='linear-gradient('+dir+',rgba(0,0,0,'+(0.75*cV).toFixed(3)+') 0%,rgba(0,0,0,'+(0.35*cV).toFixed(3)+') 45%,rgba(0,0,0,'+(0.08*cV).toFixed(3)+') 100%)';
  wc.style.filter='none';}
 // lo schermo esterno resta nativo e opaco: ruota con l'anta, copre l'interno, nessun crossfade e nessun foro
 for(const id of ['rScr','lScr']) holes(id,true); holes('cScr',false);
 const wf=P.winFade||0; if(wf>0.001) for(const id of ((P.alpha||0)<90?[]:['rScr','lScr'])){const e=document.getElementById(id); e.style.visibility='visible'; e.style.opacity=Math.min(0.999,wf).toFixed(3);}
}
function holes(id,on){
const scr=document.getElementById(id), face=scr.parentNode;
 scr.style.visibility=on?'hidden':'visible'; scr.style.opacity='0.999';
 face.style.background=on?'transparent':''; if(face._bk) face._bk.style.visibility=on?'hidden':'visible';
 let bz=face.querySelector('.bz'); if(!bz){bz=document.createElement('div');bz.className='bz';const r=scr.style;bz.style.cssText='position:absolute;pointer-events:none;left:'+r.left+';top:'+r.top+';width:'+r.width+';height:'+r.height+';border-radius:'+r.borderRadius+';box-shadow:0 0 0 60px #050608';
   // niente cornice sul lato cerniera: il display interno e' continuo, la piega non si vede
   if(id==='rScr') bz.style.clipPath='inset(-80px -80px -80px 0px)'; if(id==='lScr') bz.style.clipPath='inset(-80px 0px -80px -80px)';
   face.insertBefore(bz,face.firstChild);}
 bz.style.display=on?'block':'none';
 const fold=face.querySelector('.fold'); if(fold&&on) fold.style.opacity='0';
 const rim=face.querySelector('.rim'); if(rim) rim.style.visibility='';}
// ---------- render di una posa ----------
function renderPose(P){
 const {Y,alpha,pn,s,rx,rz,tx,ty}=P, a=alpha/180;
 const shift=(W/2)*(1-pn);
 document.getElementById('dev').style.transform='translate('+tx.toFixed(2)+'px,'+ty.toFixed(2)+'px) scale('+s.toFixed(4)+') rotateX('+rx.toFixed(3)+'deg) rotateY('+((P.wy||0)).toFixed(3)+'deg) rotateZ('+rz.toFixed(3)+'deg) rotateY('+Y.toFixed(3)+'deg) translateX('+(-shift).toFixed(2)+'px)';
 document.getElementById('dev').style.opacity=(P.devO==null?1:P.devO).toFixed(3);
 document.getElementById('leaf').style.transform='rotateY('+(-alpha).toFixed(3)+'deg)';
 spine(alpha); paint(walls.right,Y); paint(walls.leaf,Y-alpha); paintSpine(spR,Y); paintSpine(spL,Y-alpha);
 const L=v=>0.5*(1-cl(v,0,1));
 const tiltK=Math.cos(rx*Math.PI/180);
 const rF=Math.cos(Y*Math.PI/180)*tiltK, lF=-Math.cos((Y-alpha)*Math.PI/180)*tiltK, fF=Math.cos((Y-alpha)*Math.PI/180)*tiltK;
 document.getElementById('rShade').style.opacity=(L(rF)*0.8).toFixed(3);
 document.getElementById('bShade').style.opacity=(L(lF)*0.8).toFixed(3);
 document.getElementById('fShade').style.opacity=(L(fF)*0.8).toFixed(3);
 for(const id of ['fSheen','bSheen']){const e=document.getElementById(id);const sh=P.sheen!=null?P.sheen:0.8*Math.sin(Math.PI*a);e.style.opacity=sh.toFixed(3);e.style.backgroundPosition=(P.sheenPos!=null?P.sheenPos:(100-100*a)).toFixed(1)+'% 0';}
 const fo=Math.sin(Math.PI*a)**1.5; document.getElementById('lFold').style.opacity=fo.toFixed(3); document.getElementById('rFold').style.opacity=(fo*0.7).toFixed(3);
 // temi
 const A=THEMES[P.k], B=THEMES[P.k2==null?P.k:P.k2];
 const zi=P.zi||1, zc=P.zc||1; ZOOM.rImg=ZOOM.rImg2=ZOOM.lImg=ZOOM.lImg2=zi; ZOOM.cImg=ZOOM.cImg2=zc;
 crossImg('rImg','rImg2',A.r,B.r,P.pr||0); crossImg('lImg','lImg2',A.l,B.l,P.pl||0); crossImg('cImg','cImg2',A.c,B.c,P.pc||0,P.cBlur);
 const dom=(p)=>p>0.5?B:A;
 // interno: E scorre da destra (tutto sfocato) a sinistra (tutto nitido) col progresso q
 const qi=P.qi==null?1:P.qi, Ei=-420+1600*(1-qi)*(P.qdir==null?1:1);
 progSet('l',dom(P.pl||0).l,zi,Ei,qi<1?1:0,(1-qi)*(P.dk==null?1:P.dk),0);
 progSet('r',dom(P.pr||0).r,zi,Ei,qi<1?1:0,(1-qi)*(P.dk==null?1:P.dk),478);
 // esterno (schermo sull'anta): scurisce e sfoca dal lato della cerniera mentre gira via
 const qc=P.qc==null?1:P.qc; progSet('c',dom(P.pc||0).c,zc,-80+1000*(1-qc),qc<1?1:0,(1-qc)*1.2,0);
 // standby
 document.querySelectorAll('.sb').forEach(e=>{e.style.opacity=(P.sb||0).toFixed(3); const T=THEMES[P.sbk==null?P.k:P.sbk]; const c=hexmix(T.g,'#000000',0.35), c2=hexmix(T.g,'#000000',0.7);
   e.querySelector('.sbbg').style.background='radial-gradient(90% 120% at 18% 12%,rgba(255,255,255,.35) 0%,rgba(255,255,255,0) 55%),linear-gradient(135deg,#FAE700 0%,#EEDC00 55%,#E4CF0C 100%)';});
 // alone, sfocatura di camera, testi
 const g=document.getElementById('glow'); const gc=P.gcol||hexmix(A.g,B.g,P.gp||0);
 g.style.background='radial-gradient(ellipse at center,rgba('+gc.join(',')+',0.22) 0%,rgba(240,239,236,0) 62%)'; g.style.opacity=(P.glow||0).toFixed(3);
 document.getElementById('stage').style.perspective=(P.persp||2400).toFixed(0)+'px'; document.getElementById('stage').style.filter=(P.mb||0)>0.1?'blur('+P.mb.toFixed(2)+'px)':'none';
 const tg=document.getElementById('tag'); tg.style.top=(P.tagY==null?44:P.tagY)+'px'; document.getElementById('fade').style.opacity=(P.fade||0).toFixed(3); tg.style.opacity=(P.tag||0).toFixed(3); document.getElementById('intro').style.opacity=(P.intro||0).toFixed(3); tg.style.transform='translateY('+(14*(1-(P.tag||0))).toFixed(1)+'px) scale('+(P.tagS||1).toFixed(3)+')';
 const cp=document.getElementById('cap'); const nm=P.cap||''; if(cp.textContent!==nm) cp.textContent=nm; cp.style.opacity=(P.capO||0).toFixed(3);
 document.getElementById('logo').style.opacity=(P.logo||0).toFixed(3);
 // muro
 renderWin(P,A,B,lF,fF); renderSplash(P);
 { const bo=(1-(P.bsH||0)).toFixed(3); BACKSIDE.forEach(e=>{e.style.opacity=bo; if(e._bk) e._bk.style.opacity=bo;}); if(rBack._bk) rBack._bk.style.opacity=bo; }
 // ombra a terra: dal riquadro proiettato delle facce, attaccata al bordo basso del dispositivo
 setFloorFrom(document.getElementById('floor'),document.getElementById('floor2'),[rFront,lIn,lOut,rBack],((P.floor==null?1:P.floor)*(P.devO==null?1:P.devO)),'book');
}
function renderSplash(P){ const p=P.spl;
 document.querySelectorAll('.spl').forEach(sp=>{
  if(p==null||p<=0||p>=1){sp.style.display='none';return;} sp.style.display='block';
  const y=sp.querySelector('.spY'); const r=650*(1-Math.pow(1-seg(p,0,0.24),3)); y.style.clipPath='circle('+r.toFixed(1)+'px at 476px 334px)'; y.style.opacity=(1-sm(seg(p,0.8,1))).toFixed(3);
  const a=sm(seg(p,0.16,0.3)), m=io(seg(p,0.36,0.62)), s=(1.55+0.2*popE(seg(p,0.16,0.34)))*(1-m)+1*m;
  const cx=476+(344.8-476)*m, L=cx-18.8*s, T=(334-21.4*s)+((307)-(334-21.4))*m-10*sm(seg(p,0.8,1));
  const lw=sp.querySelector('.spL'); lw.style.transform='translate('+L.toFixed(2)+'px,'+T.toFixed(2)+'px) scale('+s.toFixed(4)+')'; lw.style.opacity=(a*(1-sm(seg(p,0.72,0.86)))).toFixed(3);
  sp.querySelector('.spM').style.width=(34.88+(300-34.88)*m).toFixed(2)+'px'; });}
function unionRect(els){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=0;for(const e of els){if(!e)continue;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)continue;n++;x0=Math.min(x0,r.left);y0=Math.min(y0,r.top);x1=Math.max(x1,r.right);y1=Math.max(y1,r.bottom);}return n?{x0,y0,x1,y1,w:x1-x0,h:y1-y0}:null;}
// ombre a terra: per i dispositivi 3D si legge una tabella precalcolata e smussata nel tempo (niente salti di prospettiva)
function shLookup(key,t){const T=(window.SHTAB||{})[key]; if(!T) return null; if(T.tb!=='w' && window.CUR_U!=null) t=window.CUR_U; const x=(t-T.t0)/T.dt, i=Math.floor(x), f=x-i; const a=T.d[i], b=T.d[i+1];
 if(!a&&!b) return null; if(!a) return {cx:b[0],w:b[1],y1:b[2]}; if(!b) return {cx:a[0],w:a[1],y1:a[2]}; return {cx:a[0]+(b[0]-a[0])*f,w:a[1]+(b[1]-a[1])*f,y1:a[2]+(b[2]-a[2])*f};}
function setFloorFrom(big,contact,els,o,key){
 let r=null;
 if(o>0.002){ const raw=unionRect(els); if(window.SHREC&&key&&raw) window.SHREC[key]=[(raw.x0+raw.x1)/2,raw.w,raw.y1];
  r= (key&&window.SHTAB&&window.SHTAB[key]) ? shLookup(key,window.CUR_T||0) : (raw?{cx:(raw.x0+raw.x1)/2,w:raw.w,y1:raw.y1}:null); }
 if(!r){big.style.opacity=contact.style.opacity='0';return;}
 const w=r.w*1.12+40, w2=r.w*0.86;
 big.style.width=w+'px';big.style.left=(r.cx-w/2)+'px';big.style.top=(r.y1-20)+'px';big.style.opacity=Math.min(1,o).toFixed(3);
 contact.style.width=w2+'px';contact.style.left=(r.cx-w2/2)+'px';contact.style.top=(r.y1-5)+'px';contact.style.opacity=Math.min(1,o).toFixed(3);}
function render(t){window.CUR_T=t; if(window.SHREC) window.SHREC={}; const P=poseAt(t); renderPose(P); renderOthers(P,t); renderEnds(P,t);}
// setup
(function(){const g=document.createElement('div');g.id='glow';g.style.cssText='position:absolute;left:250px;top:110px;width:1100px;height:820px;opacity:0;pointer-events:none';
 const st=document.getElementById('stage'); st.insertBefore(g,st.firstChild);
 const c=document.getElementById('cImg'); const c2=document.createElement('img'); c2.id='cImg2'; c2.style.opacity='0'; c.parentNode.insertBefore(c2,c.nextSibling);
 for(const id of ['rBlur','lBlur','cBlur','rDim','lDim']) document.getElementById(id).style.display='none';
 addProg('rScr','r','rImg','0% 50%'); addProg('lScr','l','lImg','100% 50%'); addProg(null,'c','cImg','50% 50%');
 c.parentNode.insertAdjacentHTML('beforeend',sbHTML('ship',678,466));
 document.getElementById('dev').style.transformOrigin='0 357px';
 document.getElementById('tag').style.zIndex=51; document.getElementById('logo').style.zIndex=5; document.getElementById('capw').style.zIndex=5;
{const sp=off=>'<div class="spl" style="position:absolute;left:'+(-off)+'px;top:0;width:952px;height:669px;pointer-events:none;z-index:8;display:none"><div class="spY" style="position:absolute;inset:0;background:linear-gradient(135deg,#FAE700,#EEDC00 55%,#E4CF0C)"></div><div class="spL" style="position:absolute;left:0;top:0;transform-origin:0 0"><div class="spM" style="position:relative;overflow:hidden;width:300px;height:54px"><img src="logo.svg" style="width:300px;height:54px;display:block;max-width:none"></div></div></div>';
  document.getElementById('lScr').insertAdjacentHTML('beforeend',sp(0)); document.getElementById('rScr').insertAdjacentHTML('beforeend',sp(478));}
 for(const id of ['rScr','lScr','cScr']){const e=document.getElementById(id); e.style.opacity='0.999'; e.style.willChange='opacity';}
 document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute"><defs><filter id="hbL" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur id="hbLg" stdDeviation="0 0" edgeMode="duplicate"/></filter><filter id="hbC" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur id="hbCg" stdDeviation="0 0" edgeMode="duplicate"/></filter></defs></svg>');
 addProbes('rScr','pr',474,669); addProbes('lScr','pl',478,669); addProbes('cScr','pc',466,678);
 {const w=document.createElement('div');w.id='win';w.style.cssText='position:absolute;inset:0;pointer-events:none;display:none';
  for(const id of ['winL','winR']){const d=document.createElement('div');d.id=id;d.style.cssText='position:absolute;inset:0;background:#000';makeComp(d);w.appendChild(d);}
  {const d=document.createElement('div');d.id='winC';d.style.cssText='position:absolute;inset:0;background:#000;display:none';d.innerHTML='<div class="cc" style="position:absolute;left:0;top:0;width:466px;height:678px;transform-origin:0 0"><img class="ci" style="position:absolute;left:0;top:0;width:466px;height:678px"><img class="cbl" style="position:absolute;left:0;top:0;width:466px;height:678px;filter:blur(24px)"><div class="cv" style="position:absolute;inset:0"></div></div>';w.appendChild(d);}
  const st=document.getElementById('stage'); st.insertBefore(w,document.getElementById('dev'));}
 const fd=document.createElement('div');fd.id='fade';fd.style.cssText='position:absolute;inset:0;background:#F0EFEC;opacity:0;z-index:9;pointer-events:none';document.getElementById('stage').appendChild(fd);
 document.getElementById('logo').style.top='462px'; document.getElementById('logo').style.left='590px'; document.getElementById('logo').style.width='420px'; document.getElementById('logo').style.zIndex=6; document.getElementById('tag').style.zIndex=51;
 for(const th of THEMES)for(const x of ['r','l','c']){const im=new Image();im.src=th[x];}})();

