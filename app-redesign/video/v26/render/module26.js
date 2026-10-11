// ================= MULTIDEVICE · scene12 =================
const SB_ICONS='<svg width="15" height="12" viewBox="0 0 15 12"><path d="M7.5 11.6 0.4 3.4A10.6 10.6 0 0 1 14.6 3.4Z" fill="currentColor"/></svg><svg width="12" height="12" viewBox="0 0 12 12"><path d="M11.6 .4V11.6H.4Z" fill="currentColor"/></svg><svg width="8" height="14" viewBox="0 0 8 14"><rect x=".5" y="2.2" width="7" height="11.3" rx="1.6" fill="currentColor"/><rect x="2.5" y=".3" width="3" height="2.2" rx=".6" fill="currentColor"/></svg>';
function sbar(time,icons,src){return '<div class="asb" data-src="'+src+'">'+(time?'<span class="tm">9:41</span>':'')+(icons?'<span class="ic">'+SB_ICONS+'</span>':'')+'</div>';}
function sbColor(l){return l>150?'#1A1C1E':'#FFFFFF';}
function holeHTML(x,y,d){return '<div class="hole" style="left:'+x+'px;top:'+y+'px;width:'+d+'px;height:'+d+'px"></div>';}
// --- libro: barra di stato Android e foro camera su schermi e composite
// --- schermo telefono (coordinate in pt, 402 di larghezza)
function phoneScreen(vh,hole,sr){const e=document.createElement('div');e.className='ps';const ios=hole==='di';if(ios)e.dataset.ios='1';
 e.style.cssText='position:absolute;left:0;top:0;width:402px;height:'+vh+'px;overflow:hidden;background:#000;transform-origin:0 0';
 e.innerHTML='<img class="pc" style="position:absolute;left:0;top:0;width:402px">'+
  '<img class="pb" style="position:absolute;left:0;bottom:0;width:402px;z-index:3;-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0) 0,#000 32%);mask-image:linear-gradient(180deg,rgba(0,0,0,0) 0,#000 32%)">'+
  '<img class="av1" style="position:absolute;left:0;top:0;width:402px;z-index:1;display:none"><img class="av2" style="position:absolute;left:0;top:0;width:402px;z-index:1;display:none">'+
  '<div class="cas" style="position:absolute;left:0;top:0;width:402px;height:'+vh+'px;display:none;z-index:1"></div>'+
  '<div class="pg" style="position:absolute;left:0;top:0;width:402px;height:'+vh+'px;overflow:hidden;display:none;z-index:2"><img class="pgi" style="position:absolute;left:0;top:0;width:402px;transform-origin:0 0"></div>'+
  '<img class="pb2" style="position:absolute;left:0;bottom:0;width:402px;opacity:0;z-index:3">'+
  '<div class="tap" style="position:absolute;left:0;top:0;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;opacity:0;z-index:4;pointer-events:none"></div>'+
  '<div class="pill" style="position:absolute;left:147px;bottom:9px;width:108px;height:4px;border-radius:2px;display:none"></div>'+
  '<div class="band" style="position:absolute;left:0;top:0;width:402px;height:'+(ios?56:42)+'px;z-index:5;opacity:0"></div>'+(ios?'<div class="hind" style="position:absolute;left:134px;bottom:8px;width:134px;height:5px;border-radius:3px;z-index:6"></div>'+sbar(true,true,'h')+'<div class="di" style="position:absolute;left:138.5px;top:11px;width:125px;height:37px;border-radius:19px;background:#000;z-index:7"></div>':sbar(true,true,'h')+holeHTML(hole==='l'?24:194.5,12,13));
 if(ios){const tm=e.querySelector('.asb .tm'),ic=e.querySelector('.asb .ic');tm.style.cssText='position:absolute;left:24px;width:92px;top:19px;text-align:center;font:600 17px/1 Inter;letter-spacing:-.2px';ic.style.right='30px';ic.style.top='20px';e.querySelector('.asb').style.height='54px';}
 if(!ios){const pad=Math.round(16+0.42*(sr||30)), top=Math.round(12+Math.max(0,(sr||30)-30)*0.12);const tm=e.querySelector('.asb .tm'),ic=e.querySelector('.asb .ic');
  tm.style.left=(hole==='l'?Math.max(pad,50):pad)+'px';tm.style.top=top+'px';ic.style.right=pad+'px';ic.style.top=(top-1)+'px';}
 return e;}
function setPhone(e,th,scroll){const pc=e.querySelector('.pc'),pb=e.querySelector('.pb'),ios=!!e.dataset.ios;setSrc(pc,th.home);setSrc(pb,th.cut?(ios?th.bar_cut_ios:th.bar_cut):(ios?th.bar_ios:th.bar_and)); pb.style.webkitMaskImage=pb.style.maskImage=th.cut?'none':'linear-gradient(180deg,rgba(0,0,0,0) 0,#000 32%)';
 const vh=parseFloat(e.style.height),bh=th.m.bar_h/2,ch=th.m.content_h/2,maxS=Math.max(0,ch-vh),y=Math.min(maxS,Math.max(0,scroll||0));
 pc.style.transform='translateY('+(-y).toFixed(2)+'px)';
 const band=e.querySelector('.band'), bandH=parseFloat(band.style.height), rc=RC12[th.d];
 let lum=th.m.home_lum;
 if(rc){ const row=Math.max(0,Math.min(rc.length/6-1,Math.round(y+bandH+4))); const hx=rc.substr(row*6,6); const c=[0,2,4].map(i=>parseInt(hx.substr(i,2),16));
  const op=Math.min(1,Math.max(0,(y-4)/26)); band.style.opacity=op.toFixed(3);
  band.style.background='linear-gradient(180deg,rgb('+c+') 0,rgb('+c+') '+(bandH-5)+'px,rgba('+c+',0) '+bandH+'px)';
  if(op>0.5) lum=0.299*c[0]+0.587*c[1]+0.114*c[2]; }
 const sb=e.querySelector('.asb'); if(sb) sb.style.color=sbColor(lum);
 const hi=e.querySelector('.hind'); if(hi) hi.style.background=(th.m.ind_lum>140?'#1A1C1E':'#FFFFFF');}
// --- flussi di schermo alla 1C: entrata a cascata, card che diventa pagina, cambio tab «fade through», tocco
const easeC=bez(0.3,0,0,1), easeT=bez(0.2,0,0,1);
function rowColor(rc,row){row=Math.max(0,Math.min(rc.length/6-1,Math.round(row)));const hx=rc.substr(row*6,6);return [0,2,4].map(i=>parseInt(hx.substr(i,2),16));}
function setFlow(e,th,F){F=F||{}; setPhone(e,th,F.scroll||0);
 { const a1=e.querySelector('.av1'),a2=e.querySelector('.av2'); if(F.av!=null){ const ph=((F.av/AUR_LOOP)*AUR_N%AUR_N+AUR_N)%AUR_N, i=Math.floor(ph), f=ph-i, j=(i+1)%AUR_N;
   setSrc(a1,'sets16/aurora/fasi/f'+String(i).padStart(2,'0')+'.jpg'); setSrc(a2,'sets16/aurora/fasi/f'+String(j).padStart(2,'0')+'.jpg'); a1.style.display=a2.style.display='block'; a2.style.opacity=f.toFixed(3);
   e.querySelector('.pc').style.visibility='hidden'; } else { a1.style.display=a2.style.display='none'; } }
 const vh=parseFloat(e.style.height), pc=e.querySelector('.pc'), cas=e.querySelector('.cas'), pg=e.querySelector('.pg'), pgi=e.querySelector('.pgi'), pb=e.querySelector('.pb'), pb2=e.querySelector('.pb2'), tap=e.querySelector('.tap');
 // entrata a cascata della home (6 fasce che salgono in sequenza)
 if(F.cas!=null && F.cas<1){ if(!cas.children.length){for(let i=0;i<6;i++){const d=document.createElement('div');d.style.cssText='position:absolute;left:0;width:402px;background-repeat:no-repeat;background-size:402px auto';cas.appendChild(d);}}
  cas.style.display='block'; pc.style.visibility='hidden'; const sh=vh/6; const rc=RC12[th.d]; cas.style.background=rc?'rgb('+rowColor(rc,(F.scroll||0)+vh*0.6)+')':'#fff';
  [...cas.children].forEach((d,i)=>{const p=popE(seg(F.cas,i*0.085,i*0.085+0.5)); d.style.top=(i*sh)+'px'; d.style.height=(sh+1)+'px'; d.style.backgroundImage='url('+th.home+')';
   d.style.backgroundPosition='0 '+(-(i*sh+(F.scroll||0)))+'px'; d.style.transform='translateY('+(34*(1-p)).toFixed(2)+'px)'; d.style.opacity=p.toFixed(3);});
 } else { cas.style.display='none'; pc.style.visibility='visible'; }
 // pagina
 const PGM=(window.PGMETA||{})[th.d]; let barDown=F.barDown||0;
 if(F.pg && PGM && F.p>0){ const M=PGM[F.pg]; pg.style.display='block'; setSrc(pgi,'pages23/'+th.d+'/'+F.pg+'_c.png');
  const ps=Math.max(0,Math.min(M.h-vh,F.pscroll||0));
  if(F.mode==='tab'){ const q=F.p, out=sm(seg(q,0,0.3)), inn=easeT(seg(q,0.3,1));
   pg.style.left=pg.style.top='0px'; pg.style.width='402px'; pg.style.height=vh+'px'; pg.style.borderRadius='0';
   pg.style.background='rgba('+M.bg.join(',')+','+out.toFixed(3)+')'; pgi.style.opacity=inn.toFixed(3);
   pgi.style.transform='translateY('+(-ps).toFixed(2)+'px) translate(201px,'+(vh/2)+'px) scale('+(0.94+0.06*inn).toFixed(4)+') translate(-201px,'+(-vh/2)+'px)';
   pb2.style.display='block'; setSrc(pb2,'pages23/'+th.d+'/ope_bar.png'); pb2.style.opacity=sm(seg(q,0,0.35)).toFixed(3);
  } else { const q=easeC(cl(F.p,0,1)), r0=F.r0, R=[r0[0]*(1-q),r0[1]*(1-q),r0[2]+(402-r0[2])*q,r0[3]+(vh-r0[3])*q], k=R[2]/402;
   pg.style.left=R[0].toFixed(2)+'px'; pg.style.top=R[1].toFixed(2)+'px'; pg.style.width=R[2].toFixed(2)+'px'; pg.style.height=R[3].toFixed(2)+'px';
   pg.style.borderRadius=((F.rad0||24)*(1-q)).toFixed(2)+'px'; pg.style.background='rgb('+M.bg.join(',')+')';
   pgi.style.opacity=sm(seg(q,0.18,0.62)).toFixed(3); pgi.style.transform='scale('+k.toFixed(5)+') translateY('+(-ps).toFixed(2)+'px)';
   pb2.style.opacity='0'; }
  // fascia e colore della barra di stato sulla pagina
  if(F.p>0.6){ const band=e.querySelector('.band'), bandH=parseFloat(band.style.height), c=rowColor(M.rc,ps+bandH+4), op=Math.min(1,Math.max(0,(ps-4)/26));
   band.style.opacity=op.toFixed(3); band.style.background='linear-gradient(180deg,rgb('+c+') 0,rgb('+c+') '+(bandH-5)+'px,rgba('+c+',0) '+bandH+'px)';
   const lum=op>0.5?0.299*c[0]+0.587*c[1]+0.114*c[2]:M.lum; const sb=e.querySelector('.asb'); if(sb) sb.style.color=sbColor(lum);}
 } else { pg.style.display='none'; pb2.style.opacity='0'; }
 pb.style.transform='translateY('+(130*barDown).toFixed(1)+'px)'; pb2.style.transform=pb.style.transform;
 if(F.mode==='tab' && F.p>0) pb.style.opacity=(1-sm(seg(F.p,0,0.35))).toFixed(3); else pb.style.opacity='1';
 // tocco
 if(F.tap && F.tap.a>0 && F.tap.a<1){ const a=F.tap.a, r=0.25+0.75*easeT(a); tap.style.left=F.tap.x+'px'; tap.style.top=F.tap.y+'px'; tap.style.transform='scale('+r.toFixed(3)+')';
  tap.style.background=(th.m&&th.m.home_lum<150)?'rgba(255,255,255,.55)':'rgba(0,0,0,.30)'; tap.style.opacity=(a<0.25?a/0.25:1-sm(seg(a,0.25,1))).toFixed(3);} else tap.style.opacity='0';}
// --- famiglia di scocche generiche (nessun modello riconoscibile)
const DEVS={
 B1:{sw:360,bez:9, r:46,sr:38,vh:868,hole:'c',T:15,col:[70,72,77],  rim:'#55585e',back:'linear-gradient(160deg,#3a3c41,#26282c)'},
 B2:{sw:362,bez:11,r:26,sr:16,vh:858,hole:'l',T:16,col:[178,181,187],rim:'#b9bcc2',back:'linear-gradient(160deg,#e4e5e8,#c9cbd0)'},
 B3:{sw:356,bez:10,r:58,sr:48,vh:880,hole:'c',T:17,col:[100,116,103],rim:'#73887a',back:'linear-gradient(160deg,#8fa492,#6c8170)'},
 F: {sw:360,bez:8, r:38,sr:30,vh:920,hole:'c',T:7, col:[64,70,80],rim:'#5d636d',back:'linear-gradient(160deg,#454b55,#2a2e35)'},
 IP:{sw:362,bez:9, r:56,sr:47,vh:874,hole:'di',T:15,col:[58,72,98],rim:'#5f6f8c',back:'linear-gradient(160deg,#3f5070,#27334b)'},
};
for(const k in DEVS){const d=DEVS[k];d.k=d.sw/402;d.sh=d.sw*d.vh/402;d.bw=d.sw+2*d.bez;d.bh=d.sh+2*d.bez;}
function floorPair(cont){const c=document.getElementById(cont);const a=document.createElement('div'),b=document.createElement('div');
 a.style.cssText='position:absolute;height:44px;background:radial-gradient(ellipse at center,rgba(0,0,0,.16),rgba(0,0,0,0) 70%);pointer-events:none;opacity:0';
 b.style.cssText='position:absolute;height:12px;background:radial-gradient(ellipse at center,rgba(0,0,0,.18),rgba(0,0,0,0) 72%);pointer-events:none;opacity:0';
 c.appendChild(a);c.appendChild(b);return [a,b];}
// --- mockup frontali 2D (line-up, gruppo, muro)
const FLATS={};
function flatPhone(name,type,ti){const d=DEVS[type];const e=document.createElement('div');
 e.style.cssText='position:absolute;left:0;top:0;width:'+d.bw+'px;height:'+d.bh+'px;border-radius:'+d.r+'px;background:#0b0c0e;transform-origin:50% 50%;display:none;box-shadow:0 0 0 2.5px '+d.rim+',0 0 0 3.6px rgba(0,0,0,.30)';
 const sc=document.createElement('div');sc.style.cssText='position:absolute;left:'+d.bez+'px;top:'+d.bez+'px;width:'+d.sw+'px;height:'+d.sh+'px;border-radius:'+d.sr+'px;overflow:hidden';
 const ps=phoneScreen(d.vh,d.hole,d.sr);ps.style.transform='scale('+d.k+')';sc.appendChild(ps);e.appendChild(sc);
 if(type==='F'){const cr=document.createElement('div');cr.style.cssText='position:absolute;left:'+d.bez+'px;right:'+d.bez+'px;top:'+(d.bh/2-7)+'px;height:14px;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.06) 42%,rgba(0,0,0,.10) 58%,rgba(0,0,0,0))';e.appendChild(cr);
  for(const sd of ['left','right']){const h=document.createElement('div');h.style.cssText='position:absolute;'+sd+':-4px;top:'+(d.bh/2-30)+'px;width:3.5px;height:60px;border-radius:2px;background:'+d.rim;e.appendChild(h);}}
 const b=document.createElement('div');b.style.cssText='position:absolute;right:-5.5px;top:'+(d.bh*0.21).toFixed(0)+'px;width:3.5px;height:'+(d.bh*0.13).toFixed(0)+'px;border-radius:2px;background:'+d.rim;e.appendChild(b);
 document.getElementById('flats').appendChild(e);e._bs=e.style.boxShadow;FLATS[name]={e,ps,d,type,ti,w:d.bw,h:d.bh,fl:floorPair('flatfl')};}
function flatBook(name,ti){const w=2*W,h=H;const e=document.createElement('div');
 e.style.cssText='position:absolute;left:0;top:0;width:'+w+'px;height:'+h+'px;border-radius:'+R+'px;background:#0b0c0e;transform-origin:50% 50%;display:none;box-shadow:0 0 0 2.5px #6b7a98,0 0 0 3.6px rgba(0,0,0,.30)';
 e.innerHTML='<div style="position:absolute;left:21px;top:23px;width:952px;height:669px;border-radius:54px;overflow:hidden"><img class="bl" style="position:absolute;left:0;top:0;width:478px;height:669px"><img class="br" style="position:absolute;left:478px;top:0;width:474px;height:669px">'+
  '<div style="position:absolute;left:470px;top:0;width:16px;height:669px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.08) 45%,rgba(255,255,255,.06) 55%,rgba(255,255,255,0))"></div></div>';
 document.getElementById('flats').appendChild(e);e._bs=e.style.boxShadow;FLATS[name]={e,book:true,ti,w,h,fl:floorPair('flatfl')};}
// --- telefoni 3D (lastra con pareti, illuminazione per normale)
function Rm(rx,ry,rz){const r=a=>a*Math.PI/180;const [cx,sx,cy,sy,cz,sz]=[Math.cos(r(rx)),Math.sin(r(rx)),Math.cos(r(ry)),Math.sin(r(ry)),Math.cos(r(rz)),Math.sin(r(rz))];
 return v=>{let [x,y,z]=v; let x1=x*cz-y*sz, y1=x*sz+y*cz, z1=z; let x2=x1*cy+z1*sy, y2=y1, z2=-x1*sy+z1*cy; return [x2, y2*cx-z2*sx, y2*sx+z2*cx];};}
function RxV(v,a){a=a*Math.PI/180;return [v[0],v[1]*Math.cos(a)-v[2]*Math.sin(a),v[1]*Math.sin(a)+v[2]*Math.cos(a)];}
function metalC(nw,col){const d=Math.max(0,dot(nw,LIGHT)),s=Math.pow(Math.max(0,dot(nw,HV)),28),f=Math.pow(1-Math.max(0,nw[2]),3);const k=0.42+0.85*d;return 'rgb('+col.map(v=>Math.min(255,v*k+s*150+f*18)|0).join(',')+')';}
const D3={};
function slab(parent,w,h,rr,T,d,list,screenY,cls){ // rr=[tl,tr,br,bl]
 for(const s of perimeter(0,0,w,h,rr,false)) wall(parent,s,0,-T,list);
 const fr=face(parent,w,h,[1,0,0],[0,1,0],[0,0,1],[0,0,0],rr.map(v=>v+'px').join(' '),'glass');
 fr.insertAdjacentHTML('beforeend','<div style="position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1.4px '+d.rim+',inset 0 0 0 2.8px #1c1d20;pointer-events:none;z-index:8"></div>');
 const bk=face(parent,w,h,[-1,0,0],[0,1,0],[0,0,-1],[w,0,-T],[rr[1],rr[0],rr[3],rr[2]].map(v=>v+'px').join(' '),'');bk.style.background=d.back;
 return {fr,bk};}
function bar3d(name,type){const d=DEVS[type];const root=document.createElement('div');root.className='half';root.style.left='800px';root.style.top='500px';document.getElementById('d3').appendChild(root);
 const off=document.createElement('div');off.className='half';off.style.transform='translate3d('+(-d.bw/2)+'px,'+(-d.bh/2)+'px,'+(d.T/2)+'px)';root.appendChild(off);
 const walls=[];const {fr,bk}=slab(off,d.bw,d.bh,[d.r,d.r,d.r,d.r],d.T,d,walls);
 const sc=document.createElement('div');sc.style.cssText='position:absolute;left:'+d.bez+'px;top:'+d.bez+'px;width:'+d.sw+'px;height:'+d.sh+'px;border-radius:'+d.sr+'px;overflow:hidden';
 const ps=phoneScreen(d.vh,d.hole,d.sr);ps.style.transform='scale('+d.k+')';sc.appendChild(ps);fr.appendChild(sc);
 bk.insertAdjacentHTML('beforeend',type==='IP'?'<div style="position:absolute;left:16px;top:16px;right:16px;height:150px;border-radius:40px;background:rgba(0,0,0,.20)"></div>':'<div style="position:absolute;left:22px;top:22px;width:96px;height:96px;border-radius:26px;background:rgba(0,0,0,.18)"></div>');
 const fl=floorPair('d3floor');
 D3[name]={root,walls,ps,d,fl};}
let FLIP=null;
function flip3d(){const d=DEVS.F, L=d.bh/2;const root=document.createElement('div');root.className='half';root.style.left='800px';root.style.top='500px';document.getElementById('d3').appendChild(root);
 const off=document.createElement('div');off.className='half';off.style.transform='translate3d('+(-d.bw/2)+'px,0px,'+(d.T)+'px)';root.appendChild(off);
 const bot=document.createElement('div');bot.className='half';off.appendChild(bot);
 const top=document.createElement('div');top.className='half';off.appendChild(top);
 const wb=[],wt=[];
 const HR=12;const B=slab(bot,d.bw,L,[HR,HR,d.r,d.r],d.T,d,wb);
 const topIn=document.createElement('div');topIn.className='half';topIn.style.transform='translateY('+(-L)+'px)';top.appendChild(topIn);
 const Tp=slab(topIn,d.bw,L,[d.r,d.r,HR,HR],d.T,d,wt);
 const scr=(y0,rad)=>{const c=document.createElement('div');c.style.cssText='position:absolute;left:'+d.bez+'px;top:'+y0+'px;width:'+d.sw+'px;height:'+d.sh+'px;border-radius:'+d.sr+'px;overflow:hidden';const ps=phoneScreen(d.vh,d.hole,d.sr);ps.style.transform='scale('+d.k+')';c.appendChild(ps);return [c,ps];};
 const [ct,pt_]=scr(d.bez);Tp.fr.appendChild(ct);const [cb,pb_]=scr(d.bez-L);B.fr.appendChild(cb);
 // piega leggera
 Tp.fr.insertAdjacentHTML('beforeend','<div style="position:absolute;left:'+d.bez+'px;right:'+d.bez+'px;bottom:0;height:10px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.10));pointer-events:none"></div>');
 B.fr.insertAdjacentHTML('beforeend','<div style="position:absolute;left:'+d.bez+'px;right:'+d.bez+'px;top:0;height:10px;background:linear-gradient(0deg,rgba(0,0,0,0),rgba(255,255,255,.06));pointer-events:none"></div>');
 // overlay posa flex (titolo PST in alto, controlli in basso)
 Tp.fr.insertAdjacentHTML('beforeend','<div class="fxT" style="position:absolute;left:'+d.bez+'px;top:'+d.bez+'px;width:'+d.sw+'px;height:'+(L-d.bez)+'px;border-radius:'+d.sr+'px '+d.sr+'px 0 0;overflow:hidden;opacity:0">'+flexTop(d.sw,L-d.bez)+'</div>');
 B.fr.insertAdjacentHTML('beforeend','<div class="fxB" style="position:absolute;left:'+d.bez+'px;top:0;width:'+d.sw+'px;height:'+(L-d.bez)+'px;border-radius:0 0 '+d.sr+'px '+d.sr+'px;overflow:hidden;opacity:0">'+flexBase(d.sw,L-d.bez)+'</div>');
 // display esterno sul dorso della metà alta (diritto a telefono chiuso)
 const cov=face(top,d.bw,L,[1,0,0],[0,-1,0],[0,0,-1],[0,0,-d.T],HR+'px '+HR+'px '+d.r+'px '+d.r+'px','');cov.style.background=d.back;
 cov.innerHTML=coverHTML(d.bw,L);
 for(const f of [Tp.bk,B.bk]) f.style.visibility='hidden';
 const fl=floorPair('d3floor');
 FLIP={root,top,wb,wt,pt:pt_,pb:pb_,d,L,fl,cov};}
function coverHTML(w,h){const B='#003575';
 // vetro nero quasi a tutta faccia, cornice del corpo visibile, cerniera in alto (a telefono chiuso)
 const lens='<div style="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#3d4250 0 16%,#06070a 30% 60%,#22262e 64% 74%,#0d0f13 78%);box-shadow:0 0 0 2px #2a2e35"></div>';
 return '<div style="position:absolute;left:0;right:0;top:0;height:13px;background:linear-gradient(180deg,#1b1d21 0,#6b717b 30%,#9097a1 45%,#4b5059 70%,#25282d 100%)"></div>'+
  '<div style="position:absolute;left:7px;top:17px;width:'+(w-14)+'px;height:'+(h-24)+'px;border-radius:12px 12px 32px 32px;overflow:hidden;background:#050608;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)">'+
   '<div style="position:absolute;left:18px;top:18px;display:flex;gap:10px">'+lens+lens+'</div>'+
   '<div style="position:absolute;right:22px;top:20px;text-align:right;color:#fff"><div style="font:800 40px/1 Inter;letter-spacing:-1.5px">17:55</div><div style="margin-top:6px;font:600 13px/1 Inter;color:rgba(255,255,255,.72)">mer 7 ottobre</div></div>'+
   '<div style="position:absolute;left:14px;right:14px;bottom:14px;top:92px;border-radius:24px;overflow:hidden;background:radial-gradient(90% 80% at 20% 10%,rgba(255,255,255,.35),rgba(255,255,255,0) 60%),linear-gradient(135deg,#FAE700,#EEDC00 55%,#E4CF0C)">'+
    '<div style="position:absolute;left:18px;top:18px;padding:5px 11px;border-radius:11px;background:#fff;font:700 13px/1.2 Inter;color:'+B+'">In arrivo</div>'+
    '<img src="logo.svg" style="position:absolute;right:18px;top:20px;width:100px">'+
    '<div style="position:absolute;left:18px;top:66px;font:800 26px/1.1 Inter;letter-spacing:-.5px;color:'+B+'">Il tuo pacco</div>'+
    '<div style="position:absolute;left:18px;top:102px;font:700 17px/1.1 Inter;color:'+B+'">In consegna oggi</div>'+
    '<div style="position:absolute;left:18px;top:126px;font:600 16px/1.1 Inter;color:rgba(0,53,117,.78)">14:00 – 16:00</div>'+
    '<div style="position:absolute;left:18px;right:18px;top:166px;height:6px;border-radius:3px;background:rgba(0,53,117,.16)"><div style="width:72%;height:6px;border-radius:3px;background:'+B+'"></div></div>'+
    '<div style="position:absolute;right:18px;bottom:18px;padding:11px 22px;border-radius:22px;background:#0047BB;font:700 16px/1 Inter;color:#fff">Traccia</div></div></div>';}
function flexTop(w,h){const B='#003575';
 return '<div style="position:absolute;inset:0;background:radial-gradient(90% 80% at 20% 10%,rgba(255,255,255,.35),rgba(255,255,255,0) 60%),linear-gradient(135deg,#FAE700,#EEDC00 55%,#E4CF0C)">'+
  '<div style="position:absolute;left:24px;top:30px;font:600 15px/1 Inter;color:rgba(0,53,117,.85)">mercoledì 7 ottobre · 17:55</div>'+
  '<div style="position:absolute;left:16px;right:16px;top:62px;bottom:16px;border-radius:24px;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.12)">'+
   '<img src="logo.svg" style="position:absolute;right:18px;top:18px;width:100px">'+
   '<div style="position:absolute;left:18px;top:18px;font:700 17px/1.1 Inter;color:#1A1C1E">Poste Italiane · PST</div>'+
   '<div style="position:absolute;left:18px;top:40px;font:500 13px/1 Inter;color:#6B6E76">Euronext Milan</div>'+
   '<div style="position:absolute;left:18px;top:66px;font:800 40px/1 Inter;letter-spacing:-1px;color:'+B+'">24,68 €</div>'+
   '<div style="position:absolute;left:200px;top:74px;padding:4px 10px;border-radius:12px;background:#E3F3E8;font:700 15px/1.2 Inter;color:#12783D">▲ +0,78%</div>'+
   '<svg style="position:absolute;left:18px;top:124px" width="'+(w-68)+'" height="120" viewBox="0 0 292 120" preserveAspectRatio="none"><defs><linearGradient id="pgf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12783D" stop-opacity=".22"/><stop offset="1" stop-color="#12783D" stop-opacity="0"/></linearGradient></defs>'+
    '<line x1="0" y1="12" x2="292" y2="12" stroke="#C6C6C9" stroke-dasharray="4 4"/><line x1="0" y1="104" x2="292" y2="104" stroke="#C6C6C9" stroke-dasharray="4 4"/>'+
    '<path d="M0 60 L18 68 L36 82 L52 104 L70 92 L88 86 L106 74 L124 78 L142 60 L160 52 L176 58 L194 40 L212 34 L228 44 L246 26 L262 12 L278 22 L292 20 L292 120 L0 120Z" fill="url(#pgf)"/>'+
    '<path d="M0 60 L18 68 L36 82 L52 104 L70 92 L88 86 L106 74 L124 78 L142 60 L160 52 L176 58 L194 40 L212 34 L228 44 L246 26 L262 12 L278 22 L292 20" fill="none" stroke="#12783D" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>'+
   '<div style="position:absolute;left:18px;right:18px;top:252px;display:flex;justify-content:space-between;font:500 12px/1 Inter;color:#6B6E76"><span>09:00</span><span>13:00</span><span>17:30</span></div>'+
   '<div style="position:absolute;left:18px;top:276px;font:600 15px/1 Inter;color:#1A1C1E">Min 24,38 · Max 24,71</div>'+
   '<div style="position:absolute;left:18px;top:300px;font:500 12px/1 Inter;color:#6B6E76">Dati illustrativi · chiusura 05/10</div></div></div>';}
function flexBase(w,h){const B='#003575';
 const seg=['1G','1S','1M','1A','5A'].map((x,i)=>'<div style="flex:1;text-align:center;padding:12px 0;border-radius:22px;'+(i===0?'background:#fff;color:'+B+';box-shadow:0 2px 8px rgba(0,0,0,.12)':'color:rgba(0,53,117,.75)')+'">'+x+'</div>').join('');
 return '<div style="position:absolute;inset:0;background:linear-gradient(135deg,#F6E200,#E8D40A)">'+
  '<div style="position:absolute;left:24px;right:24px;top:70px;font:700 17px/1 Inter;color:'+B+'">Periodo</div>'+
  '<div style="position:absolute;left:24px;right:24px;top:100px;display:flex;gap:4px;padding:5px;border-radius:28px;background:rgba(255,255,255,.45);font:700 17px/1 Inter">'+seg+'</div>'+
  '<div style="position:absolute;left:24px;right:24px;top:190px;height:56px;border-radius:28px;background:#0047BB;color:#fff;font:700 18px/56px Inter;text-align:center">Apri in app</div>'+
  '<div style="position:absolute;left:24px;right:24px;top:260px;height:56px;border-radius:28px;background:#fff;color:#0047BB;font:700 17px/56px Inter;text-align:center">Imposta avviso di prezzo</div></div>';}
// --- passata solo dispositivi (alfa) per l'export modificabile
{const q=location.search;let css='';
 if(q.includes('pass=dev')) css='html,body{background:transparent!important}#intro,#tag,#logo,#glow,#fade,#capw,#icon0,#t1,#endbg{display:none!important}';
 if(q.includes('pass=bg')) css='#intro,#tag,#logo,#fade,#capw,#floor,#floor2,#d3floor,#d3,#flats,#dev,#win,#flatfl,#endph,#endfl,#icon0,#t1{display:none!important}#stage{filter:none!important}';
 if(q.includes('pass=top')) css='html,body{background:transparent!important}#glow,#floor,#floor2,#d3floor,#d3,#flats,#dev,#win,#flatfl,#endph,#endfl,#endbg{display:none!important}#stage{filter:none!important}';
 if(css){const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}}
// --- costruzione
(function(){const st=document.getElementById('stage');
 const fl=document.createElement('div');fl.id='d3floor';fl.style.cssText='position:absolute;inset:0;pointer-events:none';st.insertBefore(fl,document.getElementById('dev'));

 // v26: quadrante dell'orologio dietro al flip (posa 17:55): 60 tacche, 12 piu' marcate
 { const dl=document.createElement('div'); dl.id='dial'; dl.style.cssText='position:absolute;left:0;top:0;width:1600px;height:1000px;pointer-events:none;opacity:0';
   let s='<svg width="1600" height="1000" viewBox="0 0 1600 1000"><g transform="translate(805 457)">';
   for(let i=0;i<60;i++){ const a=i*6*Math.PI/180, big=i%5===0, r1=big?440:452, r2=468, x1=Math.sin(a)*r1,y1=-Math.cos(a)*r1,x2=Math.sin(a)*r2,y2=-Math.cos(a)*r2;
     s+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="#003575" stroke-opacity="'+(big?0.55:0.22)+'" stroke-width="'+(big?5:2)+'" stroke-linecap="round"/>'; }
   s+='<circle r="16" fill="#003575" fill-opacity=".0"/></g></svg>'; dl.innerHTML=s; st.insertBefore(dl,document.getElementById('dev')); }
 const d3=document.createElement('div');d3.id='d3';d3.style.cssText='position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d';st.insertBefore(d3,document.getElementById('dev').nextSibling);
 const ff=document.createElement('div');ff.id='flatfl';ff.style.cssText='position:absolute;inset:0;pointer-events:none';st.insertBefore(ff,d3.nextSibling);
 const fs=document.createElement('div');fs.id='flats';fs.style.cssText='position:absolute;inset:0;pointer-events:none';st.insertBefore(fs,ff.nextSibling);
 bar3d('B1','B1');bar3d('B2','B2');bar3d('B3','B3');bar3d('IP','IP');flip3d();
 // line-up (il libro 3D sta al centro)
 flatPhone('L0','B1',0);flatPhone('L1','B3',1);flatPhone('L3','F',2);flatPhone('L4','IP',4);
 // gruppo junior/teen
 flatPhone('P0','B3',10);flatPhone('P1','B1',11);flatPhone('P2','B2',12);flatPhone('P3','IP',13);
 // v25: trio Quick Win / Minimal chiara / Minimal scura
 flatPhone('P4','B2',0);flatPhone('P5','B3',1);flatPhone('P6','IP',2);
 // muro finale: 2 file, altezza uniforme
 const R1=[['B1',0],['B3',1],['F',2],['BOOK',3],['IP',4],['B1',5],['B3',6]], R2=[['F',7],['B2',8],['B1',9],['B3',10],['B2',11],['F',12],['IP',13]];
 [R1,R2].forEach((row,ri)=>row.forEach(([ty,ti],ci)=>{const nm='W'+ri+'_'+ci; if(ty==='BOOK') flatBook(nm,ti); else flatPhone(nm,ty,ti);}));
 document.getElementById('logo').style.zIndex=12; setTimeout(()=>{const lg=document.getElementById('logo');lg.style.top='512px';lg.style.left='640px';lg.style.width='320px';},0); document.getElementById('fade').style.zIndex=11;
 for(const th of THEMES){for(const x of ['home','bar_and','bar_ios','bar_cut','bar_cut_ios']){const im=new Image();im.src=th[x];}}})();
const WALL_S=0.27, WALL_GAP=34;
function wallLayout(){const out={};const rows=[[0,1,2,3,4,5,6],[0,1,2,3,4,5,6]];
 rows.forEach((row,ri)=>{const items=row.map(ci=>FLATS['W'+ri+'_'+ci]);const ws=items.map(f=>f.w*WALL_S);const tot=ws.reduce((a,b)=>a+b,0)+WALL_GAP*(items.length-1);
  let x=800-tot/2; const yc= ri===0? 352 : 640; items.forEach((f,i)=>{out['W'+ri+'_'+i]={x:x+ws[i]/2,y:yc};x+=ws[i]+WALL_GAP;});});
 return out;}
let WL=null;
// --- render degli altri dispositivi
function renderOthers(P,t){
 { const dl=document.getElementById('dial'); if(dl){ dl.style.opacity=(P.dial||0).toFixed(3); dl.style.transform='rotate('+(-4*(1-(P.dial||0))).toFixed(2)+'deg)'; dl.style.transformOrigin='805px 457px'; } }
 const kk=(P.pl||0)>0.5?(P.k2==null?P.k:P.k2):P.k, thB=THEMES[kk];
  for(const nm in FLATS){const f=FLATS[nm],st=(P.FL||{})[nm];
  if(!st||st.o<=0.002){f.e.style.display='none';continue;} f.e.style.display='block';
  if(f.book){const th=THEMES[f.ti];setSrc(f.e.querySelector('.bl'),th.l);setSrc(f.e.querySelector('.br'),th.r);}
  else setFlow(f.ps,THEMES[f.ti],st.F||{scroll:st.sc||0});
  f.e.style.transform='translate('+(st.x-f.w/2).toFixed(2)+'px,'+(st.y-f.h/2).toFixed(2)+'px) scale('+st.s.toFixed(4)+')'+(st.rot?' rotate('+st.rot.toFixed(3)+'deg)':''); f.e.style.opacity=st.o.toFixed(3);
  const wall=nm[0]==='W'; f.e.style.boxShadow=f.e._bs+(wall?',0 16px 30px rgba(0,0,0,.14)':'');
  if(wall){f.fl[0].style.opacity=f.fl[1].style.opacity='0';} else setFloorFrom(f.fl[0],f.fl[1],[f.e],st.o);}
 for(const nm in FLATS){const f=FLATS[nm],st=(P.FL||{})[nm]; if(!st||st.o<=0.002){f.fl[0].style.opacity=f.fl[1].style.opacity='0';}}
 const fs=document.getElementById('flats'); const wd=P.wallDim||0; fs.style.filter=wd>0.001?'blur('+(28*wd).toFixed(2)+'px)':'none'; fs.style.opacity=(1-wd).toFixed(3);
 for(const nm in D3){const D=D3[nm],st=(P.B||{})[nm];
  if(!st){D.root.style.display='none';D.fl[0].style.opacity=D.fl[1].style.opacity='0';continue;} D.root.style.display='block';
  D.root.style.transform='translate3d('+st.tx.toFixed(2)+'px,'+st.ty.toFixed(2)+'px,0) scale('+st.s.toFixed(4)+') rotateX('+st.rx.toFixed(3)+'deg) rotateY('+st.ry.toFixed(3)+'deg) rotateZ('+(st.rz||0).toFixed(3)+'deg)';
  const M=Rm(st.rx,st.ry,st.rz||0); for(const w of D.walls) w.e.style.background=metalC(M(w.n),D.d.col);
  setFlow(D.ps,THEMES[st.th],st.F||{scroll:st.sc||0});
  setFloorFrom(D.fl[0],D.fl[1],[...D.root.querySelectorAll('.face')],1,'D3_'+nm);}
 if(FLIP){const F=FLIP,st=P.F; if(!st){F.root.style.display='none';F.fl[0].style.opacity=F.fl[1].style.opacity='0';} else {F.root.style.display='block';
  const L=F.L,f=st.fold,rx=st.rx, ys=[0,-L*Math.cos((f-rx)*Math.PI/180),L*Math.cos(rx*Math.PI/180)], c=(Math.min(...ys)+Math.max(...ys))/2;
  F.root.style.transform='translate3d('+st.tx.toFixed(2)+'px,'+(st.ty-c*st.s).toFixed(2)+'px,0) scale('+st.s.toFixed(4)+') rotateZ('+(st.rz||0).toFixed(3)+'deg) rotateY('+st.ry.toFixed(3)+'deg) rotateX('+rx.toFixed(3)+'deg)';
  F.top.style.transform='rotateX('+(-f).toFixed(3)+'deg)';
  const M=v=>rotY(RxV(v,rx),st.ry); for(const w of F.wb) w.e.style.background=metalC(M(w.n),F.d.col); for(const w of F.wt) w.e.style.background=metalC(M(RxV(w.n,-f)),F.d.col);
  setFlow(F.pt,THEMES[st.th],st.F||{scroll:st.sc||0}); setFlow(F.pb,THEMES[st.th],st.F||{scroll:st.sc||0});
  F.root.querySelectorAll('.fxT,.fxB').forEach(e=>e.style.opacity=(st.flex||0).toFixed(3));
  setFloorFrom(F.fl[0],F.fl[1],[...F.root.querySelectorAll('.face')],1,'FLIP');}}
}
// ================= v22 · apertura (launcher) e chiusura (intro 1C in uno smartphone Android) =================
// icona dell'app: quadrato giallo (sfumatura di marca) con la P del logo, ricostruita in vettoriale
const V7_LAST=366; // v7: fermo a 6,1 s, prima del tocco su «Accedi»
const LOGO_W=255, LOGO_H=45.9, P_WIN=29.61, /* v26: era 29,3 e tagliava il bordo destro della P (inchiostro della P fino a 29,60 pt, «o» da 29,80) */ P_CX=15.9, P_CY=18.2; // logo in pt dell'intro 1C (402×870): P = finestra sul logo
function iconHTML(sz){const q=sz/116, ps=2.0*q;
 return '<div class="icq" style="position:absolute;left:0;top:0;width:'+sz+'px;height:'+sz+'px;border-radius:'+(26*q).toFixed(2)+'px;background:linear-gradient(160deg,#FAE700 0%,#EEDC00 55%,#E4CF0C 100%);box-shadow:0 '+(5*q).toFixed(1)+'px '+(14*q).toFixed(1)+'px rgba(110,90,0,.28),inset 0 '+(1.5*q).toFixed(2)+'px 0 rgba(255,255,255,.55),inset 0 0 0 '+(1*q).toFixed(2)+'px rgba(255,255,255,.35)"></div>'+
  '<div class="icp" style="position:absolute;left:'+(sz/2+3*q-P_CX*ps).toFixed(2)+'px;top:'+(sz/2-P_CY*ps).toFixed(2)+'px;width:'+((P_WIN+3)*ps).toFixed(2)+'px;height:'+(LOGO_H*ps).toFixed(2)+'px;overflow:hidden"><img src="logo_p.svg" style="position:absolute;left:0;top:0;width:'+(LOGO_W*ps).toFixed(2)+'px"></div>';}
let ENDP=null;
(function(){const st=document.getElementById('stage');
 // apertura
 const ic=document.createElement('div');ic.id='icon0';ic.style.cssText='position:absolute;z-index:52;left:'+(800-66)+'px;top:'+(340-66)+'px;width:132px;height:132px;transform-origin:50% 50%;opacity:0;pointer-events:none';ic.innerHTML=iconHTML(132);st.appendChild(ic);
 const t1=document.createElement('div');t1.id='t1';t1.style.cssText='position:absolute;z-index:51;left:0;right:0;top:455px;text-align:center;font-weight:800;font-size:76px;letter-spacing:-1.5px;color:#003575;opacity:0;pointer-events:none';t1.textContent='Un’app unica';st.appendChild(t1);
 // chiusura: fondo giallo (passata fondo), ombra e smartphone (passata dispositivi)
 const bg=document.createElement('div');bg.id='endbg';bg.style.cssText='position:absolute;inset:0;background:#EEDC00;opacity:0;pointer-events:none';
 const g=document.getElementById('glow'); st.insertBefore(bg,g?g.nextSibling:st.firstChild);
 const ef=document.createElement('div');ef.id='endfl';ef.style.cssText='position:absolute;inset:0;pointer-events:none';st.appendChild(ef);
 const d=DEVS.B1; const e=document.createElement('div');e.id='endph';
 e.style.cssText='position:absolute;left:0;top:0;width:'+d.bw+'px;height:'+d.bh+'px;border-radius:'+d.r+'px;background:#0b0c0e;transform-origin:0 0;display:none;pointer-events:none;box-shadow:0 0 0 2.5px '+d.rim+',0 0 0 3.6px rgba(0,0,0,.30)';
 const sc=document.createElement('div');sc.style.cssText='position:absolute;left:'+d.bez+'px;top:'+d.bez+'px;width:'+d.sw+'px;height:'+d.sh+'px;border-radius:'+d.sr+'px;overflow:hidden';
 const ps=phoneScreen(d.vh,d.hole,d.sr);ps.style.transform='scale('+d.k+')';ps.querySelectorAll('.pc,.pb,.band').forEach(x=>x.remove());ps.style.background='#EEDC00';
 ps.querySelector('.asb').style.color='#1A1C1E';
 ps.insertAdjacentHTML('beforeend','<img class="ev7" style="position:absolute;left:0;top:0;width:402px;z-index:20;display:none"><div class="ey7" style="position:absolute;inset:0;background:#EEDC00;z-index:21;display:none"></div>');
 ps.insertAdjacentHTML('afterbegin','<div class="eic" style="position:absolute;left:143.5px;top:317px;width:116px;height:117px;transform-origin:50% 50%;opacity:0">'+iconHTML(116).split('<div class="icp"')[0]+'</div>'+
  '<div class="elg" style="position:absolute;left:0;top:0;transform-origin:0 0;opacity:0"><div class="emk" style="position:relative;overflow:hidden;width:'+P_WIN+'px;height:'+LOGO_H+'px"><img class="lfull" src="logo.svg" style="position:absolute;left:0;top:0;width:'+LOGO_W+'px"><img class="lp" src="logo_p.svg" style="position:absolute;left:0;top:0;width:'+LOGO_W+'px"></div></div>');
 sc.appendChild(ps);e.appendChild(sc);
 const b=document.createElement('div');b.style.cssText='position:absolute;right:-5.5px;top:'+(d.bh*0.21).toFixed(0)+'px;width:3.5px;height:'+(d.bh*0.13).toFixed(0)+'px;border-radius:2px;background:'+d.rim;e.appendChild(b);
 st.appendChild(e); e._b=b;
 const fa=document.createElement('div'),fb=document.createElement('div');
 fa.style.cssText='position:absolute;height:60px;background:radial-gradient(ellipse at center,rgba(120,98,0,.30),rgba(120,98,0,0) 70%);opacity:0';
 fb.style.cssText='position:absolute;height:14px;background:radial-gradient(ellipse at center,rgba(90,72,0,.34),rgba(90,72,0,0) 72%);opacity:0';ef.appendChild(fa);ef.appendChild(fb);
 ENDP={e,ps,d,btn:b,bs:e.style.boxShadow,fl:[fa,fb],ic:ps.querySelector('.eic'),lg:ps.querySelector('.elg'),mk:ps.querySelector('.emk')};})();
// coreografia dell'intro 1C (misurata fotogramma per fotogramma sull'animazione di riferimento, tempi in s)
const lin1=x=>x;
function introAt(t){
 const icIn=popE(seg(t,0.27,0.55)), icOut=sm(seg(t,1.55,1.9));
 const icO=sm(seg(t,0.27,0.45))*(1-icOut), icS=(0.55+0.45*icIn)*(1-0.4*icOut);
 // P: centro e scala (1 = misura finale nel logo)
 const PS=t<1.55? 2.0*(0.55+0.45*icIn) : track([[1.55,2.0],[1.9,1.41],[1.97,1.31],[2.03,1.18],[2.10,1.12],[2.17,1.05],[2.3,1.0]],t,lin1);
 const PX=t<1.55? 204.5 : track([[1.55,204.5],[1.9,129.5],[1.97,113.5],[2.03,101],[2.10,91],[2.17,85.4],[2.3,82.7]],t,lin1);
 const PY=t<1.55? 375.5 : track([[1.55,375.5],[1.9,374.0],[2.3,374.0]],t,lin1);
 const PO=sm(seg(t,0.27,0.45));
 // apertura della maschera: larghezza della finestra sul logo
 const MW=t<2.17? P_WIN : track([[2.17,P_WIN],[2.23,65],[2.30,92],[2.37,116],[2.50,162],[2.63,201],[2.87,251],[2.98,LOGO_W]],t,lin1);
 return {icO,icS,PS,PX,PY,PO,MW};}
function renderEnds(P,t){
 const ic=document.getElementById('icon0'); ic.style.opacity=(P.ic0||0).toFixed(3); ic.style.transform='scale('+(P.ic0S||1).toFixed(4)+')';
 const t1=document.getElementById('t1'); t1.style.opacity=(P.t1||0).toFixed(3); t1.style.top=(P.t1Y||455).toFixed(1)+'px';
 const eb=document.getElementById('endbg'); eb.style.opacity=(P.endBg||0).toFixed(3); const bw=P.endBgW==null?1:P.endBgW; eb.style.clipPath=bw<1?'circle('+(960*bw).toFixed(1)+'px at 800px 500px)':'none';
 const E=ENDP, Q=P.ph; if(!Q){E.e.style.display='none';E.fl[0].style.opacity=E.fl[1].style.opacity='0';return;}
 E.e.style.display='block';
 // bare: solo lo schermo giallo, senza scocca (chiusura a tutto schermo)
 E.e.style.background=Q.bare?'transparent':'#0b0c0e'; E.e.style.boxShadow=Q.bare?'none':E.bs; E.btn.style.display=Q.bare?'none':'block';
 E.ps.querySelectorAll('.asb,.hole').forEach(x=>x.style.visibility=Q.bare?'hidden':'visible'); E.ps.style.background=Q.bare?'transparent':'#EEDC00';
 const z=Q.z||0, S1=0.9, S=Math.exp(Math.log(Q.S0)*(1-z)+Math.log(S1)*z);
 const ax=E.d.bez+201.5*E.d.k, ay=E.d.bez+375*E.d.k;
 const fy1=500+(ay-E.d.bh/2)*S1, Ay=500*(1-z)+fy1*z;
 E.e.style.transform='translate('+(800-ax*S).toFixed(2)+'px,'+(Ay-ay*S).toFixed(2)+'px) scale('+S.toFixed(5)+')';
 const w=Q.w==null?1:Q.w, R0=980/S; E.e.style.clipPath=w<1?'circle('+(R0*w).toFixed(1)+'px at '+ax.toFixed(1)+'px '+ay.toFixed(1)+'px)':'none';
 const I=introAt(Q.t), fd=Q.fade==null?1:Q.fade;
 { const v=E.ps.querySelector('.ev7'), y=E.ps.querySelector('.ey7'); if(Q.v7!=null){ const i=Math.max(0,Math.min(V7_LAST,Math.round(Q.v7*60)));
   setSrc(v,'v7/f'+String(i).padStart(3,'0')+'.jpg'); v.style.display='block'; y.style.display=fd<0.999?'block':'none'; y.style.opacity=(1-fd).toFixed(3);
   E.ps.querySelectorAll('.asb,.hole').forEach(x=>x.style.visibility='hidden'); } else { v.style.display='none'; y.style.display='none'; } }
 E.ic.style.opacity=(I.icO*fd).toFixed(3); E.ic.style.transform='scale('+I.icS.toFixed(4)+')';
 E.lg.style.opacity=(I.PO*fd).toFixed(3); E.lg.style.transform='translate('+(I.PX-P_CX*I.PS).toFixed(3)+'px,'+(I.PY-P_CY*I.PS).toFixed(3)+'px) scale('+I.PS.toFixed(4)+')';
 { const pOnly=I.MW<=P_WIN+0.001; E.mk.style.width=(pOnly?P_WIN+3:I.MW).toFixed(2)+'px';  // v26: a finestra chiusa si mostra la sola P (logo_p.svg): nessuna «o» che si affaccia, nessun bordo tagliato
   E.mk.querySelector('.lfull').style.visibility=pOnly?'hidden':'visible'; E.mk.querySelector('.lp').style.visibility=pOnly?'visible':'hidden'; }
 const fo=Q.bare?0:sm(seg(z,0.35,1)); if(fo>0.002) setFloorFrom(E.fl[0],E.fl[1],[E.e],fo); else E.fl[0].style.opacity=E.fl[1].style.opacity='0';}
