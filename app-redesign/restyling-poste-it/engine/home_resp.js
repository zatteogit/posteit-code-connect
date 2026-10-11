// ===== HOME responsive (Glass) — contenuti reali
root.resize(W,root.height); root.paddingTop=BP==='m'?12:20;
const camp=['Buono Premium','Poste Progetto Dinamico New','Quinto BancoPosta','Postepay Everyday'];
const gap=BP==='d'?72:(BP==='m'?40:56); const tGap=BP==='m'?12:(BP==='p'?16:24);
// hero
const heroWrap=al(root,'Hero','VERTICAL',{w:CWr,pad:[BP==='m'?16:28,0,0,0]});
const stacked=small;
const hc=al(heroWrap,'Campagna · Postepay Everyday',stacked?'VERTICAL':'HORIZONTAL',{w:CWr,r:BP==='m'?24:32,clip:true,fill:[S('#ed6fd5')]}); hc.effects=[sh(40,0.12,8)];
if(!stacked){hc.resize(CWr,BP==='d'?440:380); hc.counterAxisSizingMode='FIXED';}
const imgW=stacked?CWr:(BP==='d'?580:460); const imgH=stacked?Math.round(CWr/1.234*(BP==='p'?0.75:1)):(BP==='d'?440:380);
let sl;
if(stacked){ sl=img(hc,'Soggetto · Postepay Evolution',IMG.hero,CWr,imgH,{fillW:true}); }
const ht=al(hc,'Testo','VERTICAL',{gap:BP==='m'?12:18,pad:stacked?[24,24,28,24]:[0,32,0,48],ji:'CENTER',grow:!stacked}); if(stacked) ht.layoutSizingHorizontal='FILL'; else ht.layoutSizingVertical='FILL';
T(ht,'Postepay Everyday',BP==='m'?32:(BP==='d'?52:44),'Bold','#1a1c1e',{ls:-1.5,name:'h1',fillW:true});
T(ht,'Postepay Evolution: unisciti alla community di oltre 30 milioni di carte Postepay.',BP==='m'?17:(BP==='d'?22:19),'Regular','#1a1c1e',{fillW:true,lh:BP==='m'?24:30});
const hb=al(ht,'Azioni','HORIZONTAL',{gap:12}); th.btn(hb,'Richiedila ora','p'); legal(ht,'Messaggio pubblicitario con finalità promozionale','#1a1c1e');
if(!stacked){ sl=img(hc,'Soggetto · Postepay Evolution',IMG.hero,imgW,imgH); sl.layoutSizingVertical='FILL'; }
const pg=al(root,'Pager','HORIZONTAL',{w:CWr,pad:[14,0,0,0],ji:BP==='m'?'CENTER':'MIN'});
if(BP==='m'||BP==='p'){const c=al(pg,'Indicatori','HORIZONTAL',{r:100,pad:[8,12],gap:8,ai:'CENTER'}); th.glass(c,0.7); camp.forEach((s,i)=>{const d=figma.createRectangle(); d.name=s; d.resize(i===3?24:8,8); d.cornerRadius=4; d.fills=[S(i===3?'#0047bb':'#1a1c1e',i===3?1:0.25)]; c.appendChild(d);}); const p2=al(c,'Pausa','HORIZONTAL',{w:24,h:24,ai:'CENTER',ji:'CENTER'}); I(p2,'pause',18,'#0047bb');}
else th.pager(pg,camp,3);
const b=al(root,'Contenuti','VERTICAL',{w:CWr,gap,pad:[BP==='m'?32:48,0,BP==='m'?48:96,0]});
const hd=(par,t,link)=>head(par,t,link,BP==='m'?22:(BP==='p'?26:30));
// strumenti
const tools=al(b,'Strumenti',(BP==='d'||BP==='l')?'HORIZONTAL':'VERTICAL',{fillW:true,gap:tGap});
const s1=th.surf(tools,'Cerca spedizioni',{grow:(BP==='d'||BP==='l'),pad:BP==='m'?[20,20,20,20]:[28,32,28,32],gap:16}); if(small) s1.layoutSizingHorizontal='FILL'; T(s1,'Cerca spedizioni',BP==='m'?20:24,th.tw,th.title);
const f1=al(s1,'Campo',BP==='m'?'VERTICAL':'HORIZONTAL',{fillW:true,gap:10,ai:BP==='m'?'MIN':'CENTER'}); const in1=al(f1,'Codice','HORIZONTAL',{h:52,r:100,pad:[0,20],ai:'CENTER',fill:[S('#ffffff')]}); if(BP==='m') in1.layoutSizingHorizontal='FILL'; else in1.layoutGrow=1; in1.strokes=[S('#c6c6c9')]; in1.strokeWeight=1; T(in1,'Inserisci codice spedizione',16,'Regular',th.sub); const bt=th.btn(f1,'Avvia la ricerca','p'); if(BP==='m'){bt.layoutSizingHorizontal='FILL'; bt.primaryAxisAlignItems='CENTER';}
const s2=th.surf(tools,'Cerca un ufficio e prenota',{grow:(BP==='d'||BP==='l'),pad:BP==='m'?[20,20,20,20]:[28,32,28,32],gap:12}); if(small) s2.layoutSizingHorizontal='FILL'; const s2r=al(s2,'Riga','HORIZONTAL',{fillW:true,gap:16}); const s2t=al(s2r,'Testo','VERTICAL',{gap:14,grow:true}); T(s2t,'Cerca un ufficio e prenota',BP==='m'?20:24,th.tw,th.title,{fillW:true}); for(const s of ['Cerca un Ufficio Postale o un Punto Poste','Scegli il servizio e prenota un appuntamento']){const l=lnk(s2t,s); l.layoutSizingHorizontal='FILL'; const tt=l.children[1]; tt.layoutGrow=1; tt.textAutoResize='HEIGHT';} if(BP!=='m') img(s2r,'Illustrazione · cerca ufficio',IMG.cercaup,BP==='l'?120:160,BP==='l'?72:96);
if(BP==='d'||BP==='l') fillRows(tools);
// servizi
const se=al(b,'Servizi in evidenza','VERTICAL',{fillW:true,gap:BP==='m'?14:20}); hd(se,'Servizi in evidenza');
const keys=Object.keys(IMG.ico);
if(BP==='m'){const sc=scroller(se,'Servizi · scorrimento',10); keys.forEach(k=>{const t=th.tile(sc,IMG.ico[k],k); t.layoutGrow=0; t.resize(104,132);});}
else rows(se,'Riga',keys,5,BP==='d'?16:12,(rw,k)=>th.tile(rw,IMG.ico[k],k));
// offerte
const OF=[[IMG.energy,'Il Gruppo Poste Italiane aderisce al contributo volontario','Un sostegno contro il caro energia','Messaggio pubblicitario con finalità promozionale'],[IMG.universo,'BancoPosta Universo Tematico','I tuoi investimenti entrano in una nuova orbita.','Messaggio pubblicitario con finalità promozionale'],[IMG.creami,'50 GB, minuti ed sms illimitati* a soli 5,99€/mese!','Esclusiva online fino al 31/10','Mess.pubb.fin.prom. *Servizio soggetto a condizioni d’uso personale.']];
const of=al(b,'Offerte e promozioni','VERTICAL',{fillW:true,gap:BP==='m'?14:20}); hd(of,'Offerte e promozioni');
const offer=(par,[h,t,p,l],fixedW)=>{const k=th.surf(par,'Campagna · '+t,{grow:!fixedW,pad:[0,0,24,0],gap:12,clip:true}); if(fixedW){k.resize(fixedW,k.height); k.counterAxisSizingMode='FIXED';} img(k,'Immagine',h,fixedW||376,Math.round((fixedW||376)*0.69),{fillW:true}); const tx=al(k,'Testo','VERTICAL',{fillW:true,gap:10,pad:[0,20]}); T(tx,t,BP==='m'?18:20,th.tw,th.ink,{fillW:true,lh:BP==='m'?24:27}); T(tx,p,15,'Regular',th.ink,{fillW:true}); const a=al(tx,'Azioni','HORIZONTAL',{pad:[6,0,0,0]}); th.btn(a,'Scopri di più','p'); legal(tx,l); return k;};
if(small){const sc=scroller(of,'Offerte · scorrimento',tGap); OF.forEach(o=>offer(sc,o,BP==='m'?290:320));}
else {const orow=al(of,'Campagne','HORIZONTAL',{fillW:true,gap:tGap}); OF.forEach(o=>offer(orow,o)); fillRows(orow);}
// trendy
const tr=al(b,'In evidenza',BP==='m'?'VERTICAL':'HORIZONTAL',{fillW:true,gap:tGap});
for(const [bg,sg,t,p] of [[IMG.vpBg,IMG.vpS,'Poste Vivere Protetti','Proteggi ciò che ami.'],[IMG.ppBg,IMG.ppS,'Personalizzare le consegne, come vuoi tu','Non è magia, è PostePlus']]){
 const k=al(tr,'Card · '+t,'VERTICAL',{r:24,pad:BP==='m'?[24,24,0,24]:[32,32,0,32],gap:10,clip:true,grow:BP!=='m',fill:[IF(bg)]}); if(BP==='m') k.layoutSizingHorizontal='FILL'; k.effects=[sh(10,0.15)]; T(k,t,BP==='m'?24:(BP==='p'?24:28),'Bold','#ffffff',{fillW:true,lh:BP==='m'?30:34}); T(k,p,BP==='m'?17:20,'Regular','#ffffff',{fillW:true}); legal(k,'Messaggio pubblicitario con finalità promozionale','#ffffff'); lnk(k,'Scopri di più','#ffffff'); const iw=BP==='m'?CWr-48:((CWr-tGap)/2-64); img(k,'Soggetto',sg,iw,Math.round(iw*0.69),{fillW:true});}
// approfondimenti
const cp=al(b,'Approfondimenti',small?'VERTICAL':'HORIZONTAL',{fillW:true,gap:tGap});
const ed=th.surf(cp,'Educazione Finanziaria',{grow:!small,pad:[0,0,24,0],gap:10,clip:true}); if(small) ed.layoutSizingHorizontal='FILL'; img(ed,'Immagine',IMG.edufin,588,Math.round((small?CWr:588)*0.262),{fillW:true}); const et=al(ed,'Testo','VERTICAL',{fillW:true,gap:10,pad:[8,24]}); T(et,'Educazione Finanziaria',20,th.tw,th.ink); T(et,'Partecipa ai prossimi webinar di educazione finanziaria.',15,'Regular',th.ink,{fillW:true}); lnk(et,'Iscriviti');
const col=al(cp,'Colonna','VERTICAL',{gap:tGap,grow:!small}); if(small) col.layoutSizingHorizontal='FILL';
for(const [h,t,p] of [[IMG.antifrode,'Le truffe aumentano. Non abbassare la guardia.','La tua attenzione è la prima difesa. Resta aggiornato con i nostri consigli.'],[IMG.voice,'Postemyvoice. La tua identità vocale.','La nuova modalità di riconoscimento biometrico per l\'assistenza clienti.']]){
 const k=th.surf(col,t,{pad:[0,20,0,0],gap:0,clip:true}); k.layoutMode='HORIZONTAL'; k.counterAxisSizingMode='AUTO'; k.layoutSizingHorizontal='FILL'; k.itemSpacing=BP==='m'?16:24; k.counterAxisAlignItems='CENTER'; img(k,'Immagine',h,BP==='m'?96:120,BP==='m'?150:170); const kt=al(k,'Testo','VERTICAL',{gap:8,grow:true,pad:[16,0]}); T(kt,t,BP==='m'?16:18,th.tw,th.ink,{fillW:true,lh:BP==='m'?22:25}); T(kt,p,14,'Regular',th.ink,{fillW:true,lh:20}); lnk(kt,'Scopri di più');}
// avviso
const av=al(b,'Avviso','HORIZONTAL',{fillW:true,r:20,pad:BP==='m'?[16,16,16,16]:[20,24,20,24],gap:12,fill:[S('#f2f6fc')]}); I(av,'info',24,th.accent); const avt=al(av,'Testo','VERTICAL',{gap:4,grow:true}); T(avt,"Cessazione validità carta d'identità cartacea",15,'Semi Bold',th.ink,{fillW:true}); T(avt,"In relazione a quanto previsto dal Regolamento europeo n. 1208 del 12 giugno 2025, il Decreto Legge 108/2026 ha stabilito le condizioni di utilizzo delle carte di identità cartacee dal 3 agosto 2026. La carta di identità cartacea non può essere utilizzata per attivare nuovi rapporti contrattuali come, a titolo esemplificativo, Conti Correnti, Carte e Servizio di identità Digitale (SPID).",13,'Regular',th.ink,{fillW:true,lh:20});
// news
const NW=[['2 ottobre 2026','Variazione del capitale sociale','Poste Italiane S.p.A. comunica la variazione del capitale sociale a seguito dell\'esecuzione dell\'aumento di capitale al servizio dell\'Offerta…'],['1 ottobre 2026','Acquisti Post Offerta','Il presente documento non deve essere divulgato, pubblicato o distribuito, in tutto o in parte, direttamente o…'],['29 settembre 2026','Risultati definitivi della Riapertura dei Termini dell’Offerta','Poste Italiane S.p.A., ad esito della Riapertura dei Termini, raggiunge l’85,823% del capitale sociale di Telecom Italia S.p.A.']];
const nw=al(b,'News','VERTICAL',{fillW:true,gap:BP==='m'?14:20}); hd(nw,'News',BP==='m'?'Tutte':'Leggi tutte le news');
const news=(par,[d,t,p],grow)=>{const k=th.surf(par,t,{grow,pad:[20,20,20,20],gap:8}); if(!grow) k.layoutSizingHorizontal='FILL'; T(k,d,13,'Medium',th.sub); T(k,t,BP==='m'?17:18,th.tw,th.ink,{fillW:true,lh:24}); if(BP!=='m') T(k,p,14,'Regular',th.sub,{fillW:true,lh:20}); lnk(k,'Leggi la notizia'); return k;};
if(BP==='m'||BP==='p'){NW.forEach(n=>news(nw,n,false));}
else {const nr=al(nw,'Elenco','HORIZONTAL',{fillW:true,gap:tGap}); NW.forEach(n=>news(nr,n,true)); fillRows(nr);}
if(BP==='d'||BP==='l') await footer(); else footerSmall(root);
return root.id;
