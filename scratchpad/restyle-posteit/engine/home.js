// ---------- HOME (contenuti reali poste.it, 10/10/2026)
const camp=['Buono Premium','Poste Progetto Dinamico New','Quinto BancoPosta','Postepay Everyday'];
let heroWrap;
if(th.heroOuter){heroWrap=al(root,'Hero · campagna','HORIZONTAL',{fillW:true,h:470,ai:'CENTER',ji:'CENTER',fill:[S('#ed6fd5')]});}
else {heroWrap=al(root,'Hero','VERTICAL',{w:CW,pad:[32,0,0,0]});}
const hc=al(heroWrap,'Campagna · Postepay Everyday','HORIZONTAL',{w:CW,h:th.heroOuter?470:440,r:th.heroR,clip:true,fill:[S('#ed6fd5')]}); if(!th.heroOuter) hc.effects=[sh(40,0.12,8)];
const ht=al(hc,'Testo','VERTICAL',{gap:20,pad:[0,40,0,th.heroOuter?0:56],ji:'CENTER',grow:true}); ht.layoutSizingVertical='FILL';
T(ht,'Postepay Everyday',52,'Bold','#1a1c1e',{ls:-1.5,name:'h1'}); T(ht,'Postepay Evolution: unisciti alla community di oltre 30 milioni di carte Postepay.',22,'Regular','#1a1c1e',{fillW:true,lh:32});
const hb=al(ht,'Azioni','HORIZONTAL',{gap:12}); th.btn(hb,'Richiedila ora','p'); legal(ht,'Messaggio pubblicitario con finalità promozionale','#1a1c1e');
img(hc,'Soggetto · Postepay Evolution',IMG.hero,580,470).layoutSizingVertical='FILL';
const pg=al(root,'Pager','HORIZONTAL',{w:CW,pad:[16,0,0,0]}); th.pager(pg,camp,3);
const b=body(80,48);
// strumenti
const tools=al(b,'Strumenti','HORIZONTAL',{fillW:true,gap:24});
const s1=th.surf(tools,'Cerca spedizioni',{grow:true,pad:[28,32,28,32],gap:16}); T(s1,'Cerca spedizioni',24,th.tw,th.title);
const f1=al(s1,'Campo','HORIZONTAL',{fillW:true,gap:10,ai:'CENTER'}); const in1=al(f1,'Codice','HORIZONTAL',{h:52,r:th.name==='Quick Win'?8:100,pad:[0,20],ai:'CENTER',grow:true,fill:[S('#ffffff')]}); in1.strokes=[S('#c6c6c9')]; in1.strokeWeight=1; T(in1,'Inserisci codice spedizione',16,'Regular',th.sub); th.btn(f1,'Avvia la ricerca','p');
const s2=th.surf(tools,'Cerca un ufficio e prenota',{grow:true,pad:[28,32,28,32],gap:12}); const s2r=al(s2,'Riga','HORIZONTAL',{fillW:true,gap:16}); const s2t=al(s2r,'Testo','VERTICAL',{gap:14,grow:true}); T(s2t,'Cerca un ufficio e prenota',24,th.tw,th.title); lnk(s2t,'Cerca un Ufficio Postale o un Punto Poste'); lnk(s2t,'Scegli il servizio e prenota un appuntamento'); img(s2r,'Illustrazione · cerca ufficio',IMG.cercaup,160,96);
fillRows(tools);
// servizi in evidenza
const se=al(b,'Servizi in evidenza','VERTICAL',{fillW:true,gap:20}); head(se,'Servizi in evidenza');
const keys=Object.keys(IMG.ico); for(let r=0;r<2;r++){const rw=al(se,'Riga','HORIZONTAL',{fillW:true,gap:16}); keys.slice(r*5,r*5+5).forEach(k=>th.tile(rw,IMG.ico[k],k));}
// offerte e promozioni
const of=al(b,'Offerte e promozioni','VERTICAL',{fillW:true,gap:20}); head(of,'Offerte e promozioni');
const orow=al(of,'Campagne','HORIZONTAL',{fillW:true,gap:24});
for(const [h,t,p,l] of [[IMG.energy,'Il Gruppo Poste Italiane aderisce al contributo volontario','Un sostegno contro il caro energia','Messaggio pubblicitario con finalità promozionale'],[IMG.universo,'BancoPosta Universo Tematico','I tuoi investimenti entrano in una nuova orbita.','Messaggio pubblicitario con finalità promozionale'],[IMG.creami,'50 GB, minuti ed sms illimitati* a soli 5,99€/mese!','Esclusiva online fino al 31/10','Mess.pubb.fin.prom. *Servizio soggetto a condizioni d’uso personale.']]){
 const k=th.surf(orow,'Campagna · '+t,{grow:true,pad:[0,0,24,0],gap:12,clip:true}); img(k,'Immagine',h,376,260,{fillW:true}); const tx=al(k,'Testo','VERTICAL',{fillW:true,gap:10,pad:[0,24]}); T(tx,t,20,th.tw,th.ink,{fillW:true,lh:27}); T(tx,p,16,'Regular',th.ink,{fillW:true}); const a=al(tx,'Azioni','HORIZONTAL',{pad:[8,0,0,0]}); th.btn(a,'Scopri di più','p'); legal(tx,l);}
fillRows(orow);
// card trendy
const tr=al(b,'In evidenza','HORIZONTAL',{fillW:true,gap:24});
for(const [bg,sg,t,p] of [[IMG.vpBg,IMG.vpS,'Poste Vivere Protetti','Proteggi ciò che ami.'],[IMG.ppBg,IMG.ppS,'Personalizzare le consegne, come vuoi tu','Non è magia, è PostePlus']]){
 const k=al(tr,'Card · '+t,'VERTICAL',{r:th.name==='Quick Win'?16:24,pad:[32,32,0,32],gap:10,clip:true,grow:true,fill:[IF(bg)]}); k.effects=[sh(10,0.15)]; T(k,t,28,'Bold','#ffffff',{fillW:true,lh:36}); T(k,p,20,'Regular','#ffffff'); legal(k,'Messaggio pubblicitario con finalità promozionale','#ffffff'); lnk(k,'Scopri di più','#ffffff'); img(k,'Soggetto',sg,494,342,{fillW:true});}
// card picture
const cp=al(b,'Approfondimenti','HORIZONTAL',{fillW:true,gap:24});
const ed=th.surf(cp,'Educazione Finanziaria',{grow:true,pad:[0,0,28,0],gap:10,clip:true}); img(ed,'Immagine',IMG.edufin,588,154,{fillW:true}); const et=al(ed,'Testo','VERTICAL',{fillW:true,gap:10,pad:[12,28]}); T(et,'Educazione Finanziaria',22,th.tw,th.ink); T(et,'Partecipa ai prossimi webinar di educazione finanziaria.',16,'Regular',th.ink,{fillW:true}); lnk(et,'Iscriviti');
const col=al(cp,'Colonna','VERTICAL',{gap:24,grow:true});
for(const [h,t,p] of [[IMG.antifrode,'Le truffe aumentano. Non abbassare la guardia.','La tua attenzione è la prima difesa. Resta aggiornato con i nostri consigli.'],[IMG.voice,'Postemyvoice. La tua identità vocale.','La nuova modalità di riconoscimento biometrico per l\'assistenza clienti.']]){
 const k=th.surf(col,t,{pad:[0,24,0,0],gap:0,clip:true}); (k.parent===col?k:k.parent).layoutSizingHorizontal='FILL'; k.layoutMode='HORIZONTAL'; k.itemSpacing=24; k.counterAxisAlignItems='CENTER'; img(k,'Immagine',h,120,170); const kt=al(k,'Testo','VERTICAL',{gap:8,grow:true,pad:[16,0]}); T(kt,t,19,th.tw,th.ink,{fillW:true,lh:26}); T(kt,p,15,'Regular',th.ink,{fillW:true,lh:22}); lnk(kt,'Scopri di più');}
// avviso
const av=al(b,'Avviso','HORIZONTAL',{fillW:true,r:th.name==='Quick Win'?12:20,pad:[20,24,20,24],gap:14,fill:[S(th.name==='Minimal'?'#fcfbf7':'#f2f6fc')]}); I(av,'info',24,th.accent); const avt=al(av,'Testo','VERTICAL',{gap:4,grow:true}); T(avt,"Cessazione validità carta d'identità cartacea",16,'Semi Bold',th.ink); T(avt,"In relazione a quanto previsto dal Regolamento europeo n. 1208 del 12 giugno 2025, il Decreto Legge 108/2026 ha stabilito le condizioni di utilizzo delle carte di identità cartacee dal 3 agosto 2026. La carta di identità cartacea non può essere utilizzata per attivare nuovi rapporti contrattuali come, a titolo esemplificativo, Conti Correnti, Carte e Servizio di identità Digitale (SPID).",14,'Regular',th.ink,{fillW:true,lh:21});
// news
const nw=al(b,'News','VERTICAL',{fillW:true,gap:20}); head(nw,'News','Leggi tutte le news');
const nr=al(nw,'Elenco','HORIZONTAL',{fillW:true,gap:24});
for(const [d,t,p] of [['2 ottobre 2026','Variazione del capitale sociale','Poste Italiane S.p.A. comunica la variazione del capitale sociale a seguito dell\'esecuzione dell\'aumento di capitale al servizio dell\'Offerta…'],['1 ottobre 2026','Acquisti Post Offerta','Il presente documento non deve essere divulgato, pubblicato o distribuito, in tutto o in parte, direttamente o…'],['29 settembre 2026','Risultati definitivi della Riapertura dei Termini dell’Offerta','Poste Italiane S.p.A., ad esito della Riapertura dei Termini, raggiunge l’85,823% del capitale sociale di Telecom Italia S.p.A.']]){
 const k=th.surf(nr,t,{grow:true,pad:[24,24,24,24],gap:10}); T(k,d,14,'Medium',th.sub); T(k,t,19,th.tw,th.ink,{fillW:true,lh:26}); T(k,p,15,'Regular',th.sub,{fillW:true,lh:22}); lnk(k,'Leggi la notizia');}
fillRows(nr);
await footer(); return root.id;
