// ===== Glass responsive helpers (header v3 + layout per breakpoint)
const BP=RUN.bp; const W={d:1440,l:1024,p:768,m:390}[BP]; const CWr={d:1200,l:944,p:704,m:358}[BP];
const small=(BP==='p'||BP==='m');
const TINT=(f,a=0.55)=>{f.fills=[S('#ffffff',a),S('#dddddd',1,'COLOR_BURN'),S('#eedc00',1,'DARKEN')]; f.strokes=[S('#ffffff')]; f.strokeWeight=1; f.strokeAlign='INSIDE'; f.effects=[sh(16,0.08,4),GL]; return f;};
function hdr3(root){
 const hw=al(root,'Header · barra vetro (tinta gialla)','HORIZONTAL',{w:BP==='m'?CWr:CWr+32,h:BP==='m'?52:60,r:100,pad:BP==='m'?[0,6,0,6]:[0,10,0,10],ai:'CENTER'}); TINT(hw);
 const L=al(hw,'Sinistra','HORIZONTAL',{gap:4,ai:'CENTER',grow:true}); const C=al(hw,'Logo','HORIZONTAL',{ai:'CENTER'}); const R=al(hw,'Destra','HORIZONTAL',{gap:4,ai:'CENTER',grow:true,ji:'MAX'});
 const tb=(par,ic,label,col='#1a1c1e',w=false)=>{const b=al(par,label||ic,'HORIZONTAL',{gap:6,ai:'CENTER',pad:label?[0,14,0,10]:[0,0,0,0],h:44,w:label?undefined:44,ji:'CENTER'}); I(b,ic,24,col); if(label) T(b,label,15,w?'Semi Bold':'Medium',col); return b;};
 tb(L,'menu',BP==='m'?null:'Menu');
 const lg=LOGO.clone(); C.appendChild(lg); lg.opacity=1; lg.rescale(BP==='m'?1.0:1.25);
 if(BP==='d'||BP==='l'){tb(R,'search',null); tb(R,'help','Assistenza'); tb(R,'account_circle','Area personale','#0047bb',true);}
 else if(BP==='p'){tb(R,'search',null); tb(R,'account_circle',null,'#0047bb');}
 else {tb(R,'account_circle',null,'#0047bb');}
 return hw;}
function rows(par,name,items,cols,gap,build){const out=[]; for(let i=0;i<items.length;i+=cols){const rw=al(par,name,'HORIZONTAL',{fillW:true,gap}); items.slice(i,i+cols).forEach(it=>build(rw,it)); const miss=cols-(items.length-i<cols?items.length-i:cols); for(let k=0;k<miss;k++){const sp=al(rw,'vuoto','VERTICAL',{grow:true});} out.push(rw);} return out;}
function scroller(par,name,gap){const s=al(par,name,'HORIZONTAL',{gap,clip:true}); s.layoutSizingHorizontal='FIXED'; s.resize(BP==='m'?CWr+16:CWr+ (W-CWr)/2,10); s.primaryAxisSizingMode='FIXED'; return s;}
function footerSmall(root){const ft=al(root,'Footer','VERTICAL',{fillW:true,pad:[24,(W-CWr)/2,32,(W-CWr)/2],fill:[S('#ffffff')]});
 for(const s of ['Poste Italiane','Privati','Assistenza','App']){const r=al(ft,'Voce · '+s,'HORIZONTAL',{fillW:true,pad:[16,0],ai:'CENTER'}); r.strokes=[S('#000000',0.06)]; r.strokeTopWeight=0; r.strokeLeftWeight=0; r.strokeRightWeight=0; r.strokeBottomWeight=1; T(r,s,16,'Semi Bold','#1a1c1e',{grow:true}); I(r,'expand_more',22,'#0047bb');}
 const fw=al(ft,'Note','VERTICAL',{pad:[20,0,0,0],gap:8}); const l=LOGO.clone(); fw.appendChild(l); l.opacity=1; T(fw,'© Poste Italiane S.p.A. 2026 · P.IVA 01114601006',12,'Regular','#46474a');}
