// ================= TIMELINE · scene12 (multidevice, 64 s) =================
// temi: 0 QW · 1 Minimal chiara · 2 Minimal scura · 3 Glass chiara · 4 Glass scura · 5 Aurora · 6 Premium · 7 Rosa · 8 Gialla · 9 Nazionale · 10 Peanuts · 11 BH6 · 12 One Piece · 13 Trilli

const OPEN=[7.6,11.4];
const openC=bez(0.42,0,0.38,1), popE=bez(0.2,0,0.1,1), whipOut=bez(0.6,0,1,1), whipIn=bez(0,0,0.2,1);
function alphaAt(t){
 if(t<OPEN[0]) return 0;
 if(t<OPEN[1]) return 180*openC(seg(t,OPEN[0],OPEN[1]));
 return track([[OPEN[1],180],[17.4,180],[18.6,75],[64,75]],t);
}
const K={
 Y:[[0,0],[6.0,0],[6.8,-10],[7.6,0],[11.8,3],[13.0,3],[13.8,0],[15.4,-3],[16.8,-3],[17.4,0],[18.6,65],[22.9,58],[64,58]],
 pn:[[0,0],[7.6,0],[11.4,1],[64,1]],
 rz:[[0,0],[17.4,0],[18.6,90],[64,90]],
 rx:[[0,0],[17.4,0],[18.6,-10],[22.9,-7],[64,-7]],
 wy:[[0,0],[17.4,0],[18.6,32],[22.9,20],[64,20]],
 s:[[0,0.6],[6.0,0.6],[7.4,1],[11.8,1],[13.0,1.03],[13.8,1],[17.4,1],[18.6,0.86],[22.9,0.89],[64,0.89]],
 ty:[[0,0],[17.4,0],[18.6,-150],[64,-150]],
 persp:[[0,2000],[64,2000]],
};
const SW=[[13.9,15.4,3,4]];
const WH=[23.0,27.6,32.2,36.8,48.0]; // frustate fra un eroe e il successivo
function velN(e,p){const h=0.008,a=Math.max(0,p-h),b=Math.min(1,p+h);return (e(b)-e(a))/(b-a);}
let _PIN=null,_POUT=null; function mbIn(p){if(_PIN==null)_PIN=velN(whipIn,0);return Math.min(22,22*velN(whipIn,p)/_PIN);} function mbOut(p){if(_POUT==null)_POUT=velN(whipOut,1);return Math.min(22,22*velN(whipOut,p)/_POUT);}
function whipX(t,tin,tout){ // x e mosso per un dispositivo visibile fra tin e tout
 if(t<tin||t>=tout) return null;
 if(t<tin+0.32){const p=seg(t,tin,tin+0.32);return {x:1900*(1-whipIn(p)),mb:mbIn(p)};}
 if(t>=tout-0.18){const p=seg(t,tout-0.18,tout);return {x:-1900*whipOut(p),mb:mbOut(p)};}
 return {x:0,mb:0};}

// ---- flussi di schermo (tempo locale τ in s dall'ingresso del telefono)
function tapA(t,t0){ return seg(t,t0,t0+0.45); }
function flowHero(nm,tau,vh){
 if(nm==='IP') return {scroll:470*io(seg(tau,0.42,1.3)), pg:'pat', mode:'zoom', r0:[16,348,370,160], rad0:24, p:seg(tau,1.62,2.22), pscroll:520*io(seg(tau,2.45,4.0)), tap:{x:201,y:428,a:tapA(tau,1.44)}, barDown:sm(seg(tau,1.62,2.02))};
 if(nm==='B2') return {scroll:360*io(seg(tau,0.55,1.45)), pg:'ope', mode:'tab', p:seg(tau,1.85,2.25), pscroll:900*io(seg(tau,2.55,3.95)), tap:{x:130,y:vh-40,a:tapA(tau,1.68)}};
 if(nm==='B1') return {scroll:0, pg:'bac', mode:'zoom', r0:[232,66,36,36], rad0:18, p:seg(tau,1.0,1.6), pscroll:280*io(seg(tau,1.95,3.6)), tap:{x:248,y:84,a:tapA(tau,0.82)}, barDown:sm(seg(tau,1.0,1.4))};
 return {scroll:0};}
function TL12(t){
 const P={}; for(const k in K) P[k]=track(K[k],t,io);
 P.alpha=alphaAt(t); P.mb=0; P.floor=1;
 // ---- libro (pieghevole a libro): line-up, eroe, tenda, uscita
 const enterB=popE(seg(t,2.54,3.24)); P.devO=enterB; P.ty+=60*(1-enterB); P.tx=0;
 if(t>=WH[0]-0.18){ const p=seg(t,WH[0]-0.18,WH[0]); P.tx=-1900*whipOut(p); if(t<WH[0]) P.mb=mbOut(p); else P.devO=0; }
 P.k=3; if(t>=14.35) P.k=4; P.k2=P.k; P.pr=0; P.pl=0; P.pc=0; P.qi=1; P.zi=1; P.dk=0; P.qc=1; P.zc=1; P.sbk=P.k;
 for(const [sa,sb_,from,to] of SW){ if(t>=sa && t<sb_){ const p=seg(t,sa,sb_); P.k=from; P.k2=to; P.pr=P.pl=P.pc=sm(p); P.gp=sm(p); P.qi=1; P.dk=0;
   P.zi=p<0.3?1:1+0.035*(1-sm(seg(p,0.74,1))); } }
 P.win=0;
 { const w0=OPEN[0]-0.05, w1=13.8; P.winFade=Math.max(sm(seg(t,13.35,13.8)),1-sm(seg(t,w0,w0+0.4))); P.wcB=sm(seg(t,w0+0.45,w0+1.1)); P.bsH=sm(seg(t,7.25,7.65))*(1-sm(seg(t,13.85,14.25))); if(t>=w0 && t<w1){ P.win=1; const al=P.alpha; const u=cl(al/90,0,1); P.cB=18*sm(u); P.cV=0.75*sm(cl(u*1.15,0,1));
   let v=cl((al-90)/90,0,1); const tail=seg(t,OPEN[1]-0.2,OPEN[1]+1.0);
   P.wE=Math.max(380*(1-sm(tail)),700*(1-sm(v))); if(al>=179.9) P.wE=380*(1-sm(tail)); P.wV= al>=179.9 ? 0.45*(1-sm(tail)) : 0.45+0.35*(1-v); P.zi=1+0.10*(1-sm(al>=179.9?1:v))*(al>=179.9?(1-sm(tail)):1);
   P.wE=0; P.cB=0; P.zi=1+0.12*(1-sm(cl(al/180,0,1))); { const dA=(alphaAt(t+0.02)-alphaAt(t-0.02))/0.04; P.wMB=0; P.cMB=0; } P.k2=P.k; P.pr=P.pl=P.pc=0; P.qi=1; P.qc=1; } }
 P.sb = sm(seg(t,18.6,19.1));
 // alone colorato del tema in primo piano
 P.glow = sm(seg(t,6.4,7.4));
 // ---- testi: solo «45 milioni di esperienze» in apertura, logo su grigio chiaro in chiusura
 P.tag = sm(seg(t,0.15,0.75))*(1-sm(seg(t,1.75,2.25))); P.tagS=1.06-0.06*soft(seg(t,0.15,2.2)); P.tagY=455; P.intro = 1-sm(seg(t,1.85,2.6));
 P.fade=0; P.cap=''; P.capO=0; P.gp=P.pr;
 // ---- line-up multidevice (con il libro chiuso al centro)
 P.FL={};
 const LU=[['L0',210,0],['L1',505,1],['L3',1095,3],['L4',1390,4]];
 for(const [nm,x,i] of LU){ const e=popE(seg(t,2.3+i*0.12,2.3+i*0.12+0.7)); if(e<=0) continue;
  const ex=Math.pow(seg(t,5.9,6.75),2.2), dir=x<800?-1:1; const o=e; if(ex>=1) continue;
  P.FL[nm]={x:x+dir*1250*ex, y:529+70*(1-e), s:0.545, o, F:{scroll:150*io(seg(t,3.7+i*0.15,5.7+i*0.15)), cas:seg(t,2.42+i*0.12,3.5+i*0.12)}}; }
 // ---- telefoni classici 3D: Premium, Rosa, Gialla
 P.B={};
 const HERO=[['IP',6,WH[0],WH[1],-16,10],['B2',7,WH[1],WH[2],14,-10],['B1',8,WH[2],WH[3],-12,8]];
 for(const [nm,th,a,b,y0,y1] of HERO){ const w=whipX(t,a,b); if(!w) continue; P.mb=Math.max(P.mb,w.mb);
  P.B[nm]={tx:w.x, ty:-8, s:0.92, rx:3, ry:y0+(y1-y0)*io(seg(t,a,b)), th, F:flowHero(nm,t-a,DEVS[nm].vh)}; P.k=th; }
 // ---- telefono a conchiglia: chiuso (display esterno), apertura, scroll, posa flex col titolo PST
 { const w=whipX(t,WH[3],WH[4]); if(w){ P.mb=Math.max(P.mb,w.mb); P.k=9;
   const fold= t<38.6?180 : t<40.6? 180*(1-openC(seg(t,38.6,40.6))) : track([[40.6,0],[43.0,0],[44.4,62],[49,62]],t);
   P.F={tx:w.x, ty:-6, th:9, fold,
    rx:track([[36.8,0],[43.0,0],[44.4,62],[49,62]],t),
    ry:track([[36.8,-18],[38.6,-6],[40.6,0],[43.0,0],[44.4,-14],[47.9,-7]],t),
    s:track([[36.8,1.15],[38.6,1.15],[40.6,0.9],[43.0,0.9],[44.4,1.1],[47.9,1.13]],t),
    F:{scroll:470*io(seg(t,40.45,41.1)), pg:'pat', mode:'zoom', r0:[16,348,370,160], rad0:24, p:seg(t,41.42,42.0), pscroll:500*io(seg(t,42.15,43.0)), tap:{x:201,y:428,a:tapA(t,41.25)}, barDown:sm(seg(t,41.42,41.8))}, flex:sm(seg(t,44.2,44.7))}; } }
 return P;}

window.renderPose=renderPose; window.render=render;

// ================= scene13: tempo nuovo (griglia 120 BPM) =================
const TEND24=74.5;
const MAP=[[0,0],[8,7.6],[12,11.4],[14,13.8],[15.2,15.0],[18,17.4],[23,22.5],[24,23.0],[28,27.6],[32,32.2],[36,36.8],[47,48.0]];
const lin=x=>x;
function mapOld(t){ return t>=47 ? 48.0+(t-47) : track(MAP,t,lin); }
const PAIRS=[[47.0,52.0,['P0','P1'],10],[52.0,57.0,['P2','P3'],12]];
function TLb(t){
 const P=TL12(mapOld(t));
 // ---- extra a coppie, grandi
 for(const [a,b,nms,k] of PAIRS){ if(t<a-0.01||t>=b+0.6) continue;
  const last=(b>=57.0);
  let gx=0, o=1, s=0.9, sp=0;
  if(t<a+0.32){const p=seg(t,a,a+0.32); gx=1900*(1-whipIn(p)); P.mb=Math.max(P.mb,mbIn(p));}
  if(!last && t>=b) continue;
  if(!last && t>=b-0.18){const p=seg(t,b-0.18,b); gx=-1900*whipOut(p); P.mb=Math.max(P.mb,mbOut(p));}
  if(last){ const e=sm(seg(t,56.6,57.3)); o=1-e; s=0.9*(1-0.35*e); sp=e; }
  P.k=k; P.k2=k;
  nms.forEach((nm,i)=>{ const x=i?1060:540; const cas=seg(t,a+0.22+i*0.18,a+1.25+i*0.18);
  if(nm==='P0') P.FL[nm]={x:x+gx+(x-800)*0.6*sp, y:505, s, o, F:{scroll:0, cas, pg:'ope', mode:'tab', p:seg(t,a+2.05,a+2.45), pscroll:760*io(seg(t,a+2.7,b-0.35)), tap:{x:128,y:DEVS.B3.vh-51,a:tapA(t,a+1.88)}}};
  else P.FL[nm]={x:x+gx+(x-800)*0.6*sp, y:505, s, o, F:{scroll:420*io(seg(t,a+1.3+i*0.35,b-0.9+i*0.2)), cas}}; });
 }
 if(t>=47 && t<57.3) P.glow=1;
 // ---- muro finale
 if(t>=56.9){ if(!WL) WL=wallLayout(); let r=0;
  for(const nm in WL){ const st=WL[nm]; const p=popE(seg(t,57.0+r*0.14,57.0+r*0.14+0.5)); r++; if(p<=0) continue;
   P.FL[nm]={x:st.x, y:st.y+30*(1-p), s:WALL_S*(0.85+0.15*p), o:p, sc:0}; }
  P.glow=1-sm(seg(t,57.0,57.8)); }
 // ---- chiusura: il muro si sfoca, torna «45 milioni di esperienze» con il logo
 P.wallDim=sm(seg(t,61.5,62.5));
 if(t>=62.0){ P.tag=sm(seg(t,62.3,63.0)); P.tagY=372; P.tagS=1.04-0.04*soft(seg(t,62.3,64.5)); }
 P.logo=sm(seg(t,63.0,63.7));
 return P;}


// ================= v23: apertura nello smartphone Android (zoom dentro lo schermo), chiusura su giallo =================
const OFF=6.0, EI=0.2, E0=68.75;
function TL24(u){
 const P=TLb(u-OFF);
 P.intro=0; P.ic0=0; P.logo=0;
 // apertura: lo smartphone su giallo lancia l'app (intro 1C), si entra nello schermo, «Un'unica app» → «45 milioni di esperienze», il giallo si chiude a iride sul line-up
 if(u<8.7){ const z=io(seg(u,3.0,4.5)), iris=bez(0.55,0,0.85,1)(seg(u,7.9,8.55));
  P.ph={t:u-EI, z:1-z, S0:4.7, w:1-iris, fade:1-sm(seg(u,4.55,4.9)), bare:false};
  P.endBg = u<7.9?1:0; }
 P.t1=sm(seg(u,4.85,5.3))*(1-sm(seg(u,5.75,6.1))); P.t1Y=455+14*(1-sm(seg(u,4.85,5.3)))-12*sm(seg(u,5.75,6.1));
 // chiusura
 P.wallDim=sm(seg(u,66.4,67.2));
 if(u>=66.0){ P.tag=sm(seg(u,66.6,67.3))*(1-sm(seg(u,68.25,68.65))); P.tagY=455; P.tagS=1.04-0.04*soft(seg(u,66.6,68.6)); }
 if(u>=68.3){ P.ph={t:u-E0, z:0, S0:2.6, w:1, fade:1, bare:true}; P.endBg=1; P.endBgW=bez(0.55,0,0.35,1)(seg(u,68.35,68.95)); }
 return P;}

// ================= v25: tempi piu' lunghi per ogni proposta, eroe Aurora col fondale animato, trio Quick Win/Minimal =================
// Il tempo nuovo w (secondi del video v25) si mappa sul tempo v24 u con una spezzata: le frustate restano a velocita' 1,
// le pose fra una frustata e l'altra si allungano. Nei due tratti «inseriti» (Aurora, trio) u resta fermo e la scena
// v24 a quell'istante e' vuota (un dispositivo e' appena uscito, il successivo non e' ancora entrato).
const WARP=[[0,0],[8.6,8.6],[16,14],[20.5,18],[24,20.1],[25.6,21.4],[30,24],[31.6,25.4],[35.64,29.64],[36,30],
 [46,30],[46.32,30.32],[51.84,33.84],[52,34],[52.32,34.32],[57.84,37.84],[58,38],[58.32,38.32],[63.84,41.84],[64,42],
 [64.32,42.32],[78.82,52.82],[79,53],
 [86,53],[86.32,53.32],[93.82,57.82],[94,58],[94.32,58.32],[100,62.6],[104,66],[112.5,74.5]];
const TEND25=112.5;
const AUR=[36,46], TRIO=[79,86], AUR_LOOP=10, AUR_N=40;
function w2u(w){ return track(WARP.map(([a,b])=>[a,b]),w,x=>x); }
function TL25raw(w){
 const u=w2u(w); window.CUR_U=u;
 const P=TL24(u);
 // ---- eroe Aurora: telefono 3D col fondale animato (40 fasi esportate da Figma, loop 10 s)
 if(w>=AUR[0]-0.01 && w<AUR[1]){ const wx=whipX(w,AUR[0],AUR[1]); if(P.B) delete P.B.IP; P.B=P.B||{}; P.mb=0;
  if(wx){ P.mb=Math.max(P.mb||0,wx.mb); const q=io(seg(w,AUR[0],AUR[1]));
   P.B.B3={tx:wx.x, ty:-8+6*q, s:0.92+0.08*soft(seg(w,AUR[0]+0.3,AUR[1]-0.4)), rx:3, ry:-15+24*q, th:5, F:{scroll:0, av:(w-AUR[0])}}; }
  P.k=5; P.k2=5; P.glow=1; }
 // ---- trio: Quick Win, Minimal chiara, Minimal scura
 if(w>=TRIO[0]-0.01 && w<TRIO[1]+0.01){ delete P.FL.P0; delete P.FL.P1; P.mb=0; P.k=1; P.k2=1; P.glow=1;
  const a=TRIO[0], b=TRIO[1]; let gx=0;
  if(w<a+0.32){const p=seg(w,a,a+0.32); gx=1900*(1-whipIn(p)); P.mb=Math.max(P.mb||0,mbIn(p));}
  if(w>=b-0.18){const p=seg(w,b-0.18,b); gx=-1900*whipOut(p); P.mb=Math.max(P.mb||0,mbOut(p));}
  if(w<b) [['P4',420],['P5',800],['P6',1180]].forEach(([nm,x],i)=>{ const cas=seg(w,a+0.22+i*0.16,a+1.25+i*0.16);
   P.FL[nm]={x:x+gx, y:505, s:0.8, o:1, F:{scroll:520*io(seg(w,a+1.6+i*0.3,b-1.1+i*0.25)), cas}}; }); }
 return P;}
// alone: il colore del tema non scatta alla frustata, sfuma (media triangolare su ±0,4 s)
function TL25(w){ const P=TL25raw(w); const u=window.CUR_U; let acc=[0,0,0], ws=0;
 for(let i=-6;i<=6;i++){ const wt=7-Math.abs(i); const k=TLk(w+i*0.4/6); const c=hexmix(THEMES[k].g,THEMES[k].g,0); acc=acc.map((v,j)=>v+wt*c[j]); ws+=wt; }
 P.gcol=acc.map(v=>Math.round(v/ws)); window.CUR_U=u; return P;}
function TLk(w){ const u=window.CUR_U; const P=TL25raw(Math.max(0,Math.min(TEND25,w))); window.CUR_U=u; return P.k; }


// ================= v26: apertura con l'animazione 1C v7, «bullet time», orologio 17:55 sul flip =================
// Tempo v26 w -> tempo v25: 0-7 s apertura v7 (scena v25 ferma a 2,9 s, prima dello zoom), poi +4 s fino all'orologio,
// 2 s inseriti nella posa flex del flip (scena v25 ferma), poi +6 s. Tutte le frustate restano su battute pari.
const TEND=118.5; window.TEND=TEND;
const V7_HOLD=7.0, CK=[80,82], SH1=4, SH2=6;
function w2w25(w){ if(w<V7_HOLD) return 2.9; if(w<CK[0]) return w-SH1; if(w<CK[1]) return CK[0]-SH1; return w-SH2; }
// segmenti dei dispositivi in tempo v26 [entrata, uscita]
const SEG26={IP:[50,56],B2:[56,62],B1:[62,68],B3:[40,50],FLIP:[68,85]};
const FLSEG26=[[85,92,['P4','P5','P6']],[92,100,['P0','P1']],[100,106.6,['P2','P3']]];
// bullet time: entra velocissimo e frena fino quasi a fermarsi (due esponenziali: frenata 0,075 s + coda lenta 1,4 s),
// esce accelerando (ultimi 0,5 s, quarta potenza). Velocita' continua: niente scatti.
function bulX(w,a,b){ const t=w-a; let x=1900*(0.965*Math.exp(-t/0.075)+0.035*Math.exp(-t/1.4));
 if(w>b-0.5){ const p=seg(w,b-0.5,b); x+=-1900*p*p*p*p; } return x; }
function bulR(w,a,b){ const t=w-a; return 0.72*Math.exp(-t/0.16)+0.28*Math.exp(-t/2.6); } // 1 -> 0: quota di rotazione ancora da fare
function bulOut(w,b){ return w>b-0.5 ? Math.pow(seg(w,b-0.5,b),3) : 0; }
function blurOf(fx,w){ const v=Math.abs(fx(w+1/120)-fx(w-1/120))*60; return Math.min(22,22*v/(1900*0.965/0.075/60*60)*1.0); }
const CLOCK={rx:0, ry:48, fold:-34, rz:-2.5, s:1.02, ty:-6}; // tarato con tools/clock26.js: la meta' bassa indica le 6, l'alta le 11
function TL(w){
 const w25=w2w25(w); const P=TL25(w25); let mb=0;
 // ---- apertura: lo schermo dello smartphone mostra l'animazione v7 (P -> logo col caricamento -> Benvenuto), ferma prima del tocco su Accedi
 if(P.ph && !P.ph.bare){ P.ph.v7=Math.min(6.1,Math.max(0,w-0.2)); }
 if(w<V7_HOLD){ P.ph.z=1; P.ph.fade=1; P.ph.w=1; P.endBg=1; P.t1=0; }
 // ---- eroi 3D: entrata e uscita in bullet time (la rotazione parte veloce e rallenta, la posizione frena dolcemente)
 const HERO26={IP:[-16,10],B2:[14,-10],B1:[-12,8],B3:[-15,9]};
 for(const nm in (P.B||{})){ const sg=SEG26[nm], st=P.B[nm]; if(!sg) continue; const [a,b]=sg, [y0,y1]=HERO26[nm];
  if(w<a||w>=b){ delete P.B[nm]; continue; }
  st.tx=bulX(w,a,b); mb=Math.max(mb,blurOf(x=>bulX(x,a,b),w));
  const dir=y1>y0?1:-1, R=bulR(w,a,b);
  st.ry = y1 - (y1-y0+dir*55)*R*(1) + dir*0 ; st.ry += -dir*30*bulOut(w,b);
  st.rz = (dir*-7)*R; st.s=(st.s||0.92)*(1+0.06*R); }
 // ---- flip
 if(P.F){ const [a,b]=SEG26.FLIP; if(w<a||w>=b) P.F=null; else { const st=P.F; st.tx=bulX(w,a,b); mb=Math.max(mb,blurOf(x=>bulX(x,a,b),w));
   const R=bulR(w,a,b); st.ry+= -60*R; st.rz=8*R;
   // orologio: dalla posa flex il telefono continua a girare piano in senso antiorario fino a segnare le 17:55
   const e=io(seg(w,79.4,83.0)); if(e>0){ for(const k of ['rx','ry','fold','s']) st[k]=st[k]+(CLOCK[k]-st[k])*e; st.rz=(st.rz||0)*(1-e)+CLOCK.rz*e+ 6*(1-e)*e*0; st.ty=st.ty+(CLOCK.ty-st.ty)*e; st.flex=1; }
   st.rz=(st.rz||0)-25*bulOut(w,b); } }
 // ---- telefoni piatti (trio e coppie): stessa entrata frenata, con una leggera inclinazione che si raddrizza.
 // Dalla x della scena v25 si toglie la sua frustata (whipIn 0,32 s / whipOut 0,18 s) e si mette quella in bullet time.
 for(const [a,b,nms] of FLSEG26){ const last=(b===106.6); for(const nm of nms){ const st=P.FL[nm]; if(!st) continue;
  if(w<a||(!last&&w>=b)){ delete P.FL[nm]; continue; }
  const t=w-a; let g=0; if(t<0.32) g=1900*(1-whipIn(t/0.32)); if(!last&&w>=b-0.18) g=-1900*whipOut(seg(w,b-0.18,b));
  const i=nms.indexOf(nm), bb=last?1e9:b, k=1+0.05*i;
  st.x = st.x - g + bulX(w,a,bb)*k; st.rot=(-9+3*i)*bulR(w,a,bb) + (last?0:-8*bulOut(w,b));
  mb=Math.max(mb,0.8*blurOf(x=>bulX(x,a,bb)*k,w)); } }
 P.dial=sm(seg(w,82.4,83.3))*(1-sm(seg(w,84.25,84.7)));
 P.mb=Math.max(mb, (w>=40&&w<107)?0:(P.mb||0));
 return P;}
