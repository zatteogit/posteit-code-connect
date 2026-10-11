// ---------- GAMMA · Carte prepagate Postepay (contenuti reali)
const hero=al(root,'Hero gamma','HORIZONTAL',{w:CW,gap:40,pad:[28,0,40,0],ai:'CENTER'});
const hl=al(hero,'Testo','VERTICAL',{gap:20,grow:true}); crumbs(hl,['Home','Carte prepagate Postepay']).resize(500,20);
T(hl,'Carte prepagate Postepay',56,'Bold',th.ink,{ls:-1.5}); T(hl,'Le carte ricaricabili per fare acquisti online.',22,'Regular',th.ink);
const ha=al(hl,'Azioni','HORIZONTAL',{gap:12,ai:'CENTER'}); th.btn(ha,'La tua Postepay','p'); th.btn(ha,'Ricarica Postepay','s','arrow_forward');
const im=img(hero,'Immagine · gamma Postepay',IMG.gamma,420,420,{r:210});
const b=body(72,24);
const sc=al(b,'Scegli la tua Carta prepagata Postepay','VERTICAL',{fillW:true,gap:24}); head(sc,'Scegli la tua Carta prepagata Postepay');
const C=[[IMG.cEvo,'Postepay Evolution',['Con l\'IBAN accrediti stipendio o pensione direttamente sulla carta prepagata, invii e ricevi bonifici','Domicili le utenze e paghi i bollettini','Paghi contactless e online con Apple Pay e con Google Pay','Fai acquisti senza pensieri con la Ricarica Automatica'],'Canone annuo','19,00 €',true],
[IMG.cDig,'Postepay Digital',['Richiedila in App Poste Italiane o su poste.it anche tramite SPID','Paghi online e nei negozi, sia in Italia che all\'estero, utilizzando solo il tuo smartphone','Trasferisci denaro in tempo reale verso un’altra Carta Postepay con il servizio P2P'],'','Gratuita',true],
[IMG.cCon,'Postepay Connect',['L’offerta che unisce la Carta Postepay Evolution e la SIM PosteMobile','Canone annuo Postepay Evolution di 19,00 €','SIM PosteMobile con 200 Giga, min/SMS illimitati* a 10,00 € al mese'],'','',false],
[IMG.cStd,'Postepay Standard',['Fai shopping in Italia e all\'estero, e sui siti internet convenzionati VISA','Preleva denaro contante presso gli sportelli ATM Postamat e bancari','Non hai costi annuali di gestione'],'Costo di emissione','20,00 €',false],
[IMG.cGreen,'Postepay Green',['Per i ragazzi dai 10 ai 18 anni non ancora compiuti','La ricarichi o fai ricaricare in modo semplice e sei autonomo nei pagamenti','Con il P2P dividi le spese con gli amici','Puoi ricevere fino al 30% di sconto in cashback grazie al programma ScontiPoste'],'Costo di emissione','10,00 €',false],
[IMG.cIo,'IoStudio Postepay',['Per gli studenti delle scuole secondarie di II grado statali e paritarie','Puoi beneficiare di alcune agevolazioni presso gli esercenti convenzionati con il Ministero dell\'Istruzione e del Merito','Sfrutti i vantaggi di ScontiPoste'],'','Gratuita',false]];
for(let r=0;r<2;r++){const rw=al(sc,'Riga','HORIZONTAL',{fillW:true,gap:24}); for(const [h,t,bl,pl,pv,onl] of C.slice(r*3,r*3+3)){
 const k=th.surf(rw,'Carta · '+t,{grow:true,pad:[0,0,24,0],gap:16,clip:true}); img(k,'Immagine',h,384,230,{fillW:true}).fills=[{type:'IMAGE',imageHash:h,scaleMode:'FILL'}];
 const tx=al(k,'Testo','VERTICAL',{fillW:true,gap:14,pad:[4,24]}); const tr=al(tx,'Titolo e prezzo','HORIZONTAL',{fillW:true,ai:'MAX',gap:12}); T(tr,t,22,th.tw,th.ink,{grow:true});
 if(pv){const p=al(tr,'Prezzo','VERTICAL',{gap:0,ai:'MAX'}); if(pl) T(p,pl,12,'Medium',th.sub); T(p,pv,22,'Bold',th.title);}
 bullets(tx,bl,14); const sp=al(tx,'sp','VERTICAL',{}); sp.layoutGrow=1;
 const a=al(tx,'Azioni','HORIZONTAL',{gap:16,ai:'CENTER',pad:[6,0,0,0]}); if(onl) th.btn(a,'Richiedi online','p'); lnk(a,'Scopri di più');}
 fillRows(rw); rw.children.forEach(k=>{const tx=k.findOne(n=>n.name==='Testo'); if(tx){tx.layoutGrow=1;}});}
T(sc,'*Servizio soggetto a condizioni di uso personale',12,'Regular',th.sub);
const sm=al(b,'Scopri di più','VERTICAL',{fillW:true,gap:12}); head(sm,'Scopri di più');
['Ricarica Postepay','Rinnovo Carta Postepay','Orari dei servizi Postepay','Sicurezza delle transazioni','Impostazioni carta'].forEach((q,i)=>th.acc(sm,q,false));
const two=al(b,'Chiusura','HORIZONTAL',{fillW:true,gap:24});
const su=th.surf(two,'Aiutaci a migliorare',{grow:true,pad:[28,32,28,32],gap:10}); T(su,'Aiutaci a migliorare',24,th.tw,th.title); T(su,'Partecipa al sondaggio',18,'Semi Bold',th.ink); T(su,'La tua opinione è fondamentale. I servizi di Poste Italiane sono in continua evoluzione, anche grazie al tuo contributo.',15,'Regular',th.ink,{fillW:true,lh:22}); const sa=al(su,'Azioni','HORIZONTAL',{pad:[6,0,0,0]}); th.btn(sa,'Partecipa','s');
const lu=th.surf(two,'Link utili',{grow:true,pad:[28,32,28,32],gap:14}); T(lu,'Link utili',24,th.tw,th.title); ['Ricarica Postepay','Rinnova Postepay','Orari'].forEach(s=>lnk(lu,s));
fillRows(two);
await footer(); return root.id;
