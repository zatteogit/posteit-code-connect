// ---------- PRODOTTO · Postepay Evolution (contenuti reali)
const cr=al(root,'Breadcrumb','VERTICAL',{w:CW,pad:[24,0,0,0]}); crumbs(cr,['Home','Carte prepagate Postepay','Postepay Evolution']);
const hero=al(root,'Hero prodotto','HORIZONTAL',{w:CW,gap:32,pad:[16,0,48,0],ai:'CENTER'});
const hl=al(hero,'Testo','VERTICAL',{gap:20,grow:true}); T(hl,'Postepay Evolution',56,'Bold',th.ink,{ls:-1.5});
bullets(hl,['Con l\'IBAN accrediti stipendio o pensione direttamente sulla carta prepagata, invii e ricevi bonifici','Domicili le utenze e paghi i bollettini','Paghi contactless e online con Apple Pay, Google Pay e Samsung Pay','Richiedila in App Poste Italiane, su poste.it o in Ufficio Postale'],16);
const pr=al(hl,'Prezzo e azioni','HORIZONTAL',{gap:24,ai:'CENTER',pad:[8,0,0,0]}); const pv=al(pr,'Prezzo','VERTICAL',{}); T(pv,'Canone annuo',13,'Medium',th.sub); const pt=T(pv,'19,00 €',36,'Bold',th.title); pt.setRangeFontSize(2,7,22);
th.btn(pr,'Richiedila ora','p'); th.btn(pr,'Ti richiamiamo noi','s','call');
const hi=img(hero,'Soggetto · Postepay Evolution',IMG.pEvo,600,300,{r:th.heroR}); if(th.name==='Glass') hi.effects=[sh(40,0.12,8)];
const b=body(72,24);
// più di una carta
const m1=th.surf(b,'La carta prepagata che è più di una carta',{pad:[32,40,32,40],gap:16}); (m1.parent===b?m1:m1.parent).layoutSizingHorizontal='FILL';
T(m1,'La carta prepagata che è più di una carta',30,th.tw,th.title,{fillW:true}); T(m1,'Acquisti e pagamenti online veloci e affidabili? Basta utilizzare la Carta prepagata Postepay Evolution!',17,'Regular',th.ink,{fillW:true});
const g2=al(m1,'Elenco su due colonne','HORIZONTAL',{fillW:true,gap:32}); bullets(g2,['È una carta con IBAN associato, che ti permette di ricevere bonifici e anche l’accredito dello stipendio.','Paghi cardless con il tuo smartphone o smartwatch.','Paghi contactless senza PIN per importi fino a 50,00 euro a transazione.']).layoutGrow=1; bullets(g2,['Accedi al programma ScontiPoste per avere fino al 30% di sconto in cashback sui tuoi acquisti.','Richiedi l\'Opzione Risparmio Smart: per aprire anche un Libretto Smart, collegarlo alla tua carta e gestire i tuoi risparmi.']).layoutGrow=1;
T(m1,'Hai voglia di comodità? Gestisci tutte queste funzionalità e le tue spese direttamente da App Poste Italiane.',15,'Medium',th.sub,{fillW:true});
// cosa puoi fare
const cf=al(b,'Cosa puoi fare','VERTICAL',{fillW:true,gap:20}); head(cf,'Cosa puoi fare con la tua carta prepagata');
const crw=al(cf,'Card','HORIZONTAL',{fillW:true,gap:24});
for(const [h,t,p] of [[IMG.app,'Gestione facile e completa da app','Da app controlli saldo e lista movimenti della tua carta prepagata, paghi i bollettini anche inquadrandoli con la fotocamera del tuo smartphone, scambi denaro con il P2P.'],[IMG.atm,'Prelievi in tutti gli sportelli automatici ATM Postamat','Puoi prelevare gratuitamente presso tutti gli sportelli automatici ATM Postamat, anche in modalità cardless utilizzando il tuo smartphone.'],[IMG.pay,'Pagamenti anche online in tutto il mondo','Puoi pagare cardless con il tuo smartphone o smartwatch, aggiungendo la carta nei Wallet di Apple Pay, Google Pay e Samsung Pay, o in modalità contactless.']]){
 const k=th.surf(crw,t,{grow:true,pad:[0,0,24,0],gap:14,clip:true}); img(k,'Immagine',h,384,160,{fillW:true}); const tx=al(k,'Testo','VERTICAL',{fillW:true,gap:10,pad:[0,24]}); T(tx,t,19,th.tw,th.ink,{fillW:true,lh:26}); T(tx,p,15,'Regular',th.ink,{fillW:true,lh:22});}
fillRows(crw);
// come richiedere
const cr2=al(b,'Come richiedere','VERTICAL',{fillW:true,gap:20}); head(cr2,'Come richiedere Postepay Evolution');
const rr=al(cr2,'Modalità','HORIZONTAL',{fillW:true,gap:24});
const w1=th.surf(rr,'Da web e da app',{grow:true,pad:[28,32,28,32],gap:14}); img(w1,'Illustrazione',IMG.online,150,90); T(w1,'Da web e da app',22,th.tw,th.ink); T(w1,'Per ottenere la tua Carta Postepay Evolution è necessario accedere a poste.it o all\'App Poste Italiane:',15,'Regular',th.ink,{fillW:true,lh:22}); bullets(w1,['con SPID, e in pochi click potrai ottenere la tua Carta Postepay Evolution;','se hai già un prodotto BancoPosta o PostePay, accedi con le tue credenziali Poste.'],14);
const sp=al(w1,'sp','VERTICAL',{}); sp.layoutGrow=1; const wa=al(w1,'Azioni','HORIZONTAL',{gap:12}); th.btn(wa,'Richiedila ora','p'); th.btn(wa,'Ti richiamiamo noi','s');
const w2=th.surf(rr,'In Ufficio Postale',{grow:true,pad:[28,32,28,32],gap:14}); img(w2,'Illustrazione',IMG.ufficio,150,90); T(w2,'In Ufficio Postale',22,th.tw,th.ink); T(w2,'Effettuando la richiesta in ufficio riceverai la carta già attiva e pronta per i tuoi acquisti. Se vuoi risparmiare tempo allo sportello, prenota su poste.it o su App Poste Italiane.',15,'Regular',th.ink,{fillW:true,lh:22}); const sp2=al(w2,'sp','VERTICAL',{}); sp2.layoutGrow=1; const wb=al(w2,'Azioni','HORIZONTAL',{}); th.btn(wb,'Cerca ufficio e prenota','s','location_on');
fillRows(rr); rr.children.forEach(k=>{const i=k.children[0]&&k.children[0].name==='Superficie interna'?k.children[0]:k; i.children.forEach(c=>{});});
// come ricaricare
const ric=al(b,'Come ricaricare','VERTICAL',{fillW:true,gap:16}); head(ric,'Come ricaricare');
const chips=al(ric,'Modi','HORIZONTAL',{fillW:true,gap:12}); for(const [ic,s] of [['language','Da web'],['smartphone','Da app'],['autorenew','Con ricarica automatica'],['storefront','In Ufficio Postale'],['atm','Da ATM Postamat']]){const k=th.surf(chips,s,{grow:true,pad:[18,18,18,18],gap:10}); I(k,ic,28,th.accent); T(k,s,15,'Semi Bold',th.ink,{fillW:true});}
fillRows(chips);
// showcase 2x2
const showcase=[[IMG.shSmart,'Paga con il tuo smartphone','Abilita il servizio Apple Pay o Google Pay in App Poste Italiane, oppure Samsung Pay sul tuo dispositivo abilitato, per pagare contactless in negozio e online.'],[IMG.shRisp,'Opzione Risparmio Smart','Richiedi una Carta Postepay Evolution e aderisci all’Opzione Risparmio Smart: potrai aprire anche un Libretto Smart e collegarlo alla tua carta.'],[IMG.shTravel,'Postepay in Viaggio','Con le Carte Postepay hai ciò che ti serve per vivere le tue vacanze al massimo. Aggiorna le impostazioni della tua Carta e parti senza pensieri!'],[IMG.shAbb,'Monitora i tuoi abbonamenti','Con la nuova funzionalità di PostePay (Eletto Prodotto dell’Anno 2026) monitori gli addebiti ricorrenti in un unico cruscotto nell’App Poste Italiane.']];
for(let r=0;r<2;r++){const rw=al(b,'Vetrina','HORIZONTAL',{fillW:true,gap:24}); for(const [h,t,p] of showcase.slice(r*2,r*2+2)){const k=th.surf(rw,t,{grow:true,pad:[0,28,0,0],gap:0,clip:true}); k.layoutMode='HORIZONTAL'; k.itemSpacing=28; k.counterAxisAlignItems='CENTER'; img(k,'Immagine',h,180,260); const tx=al(k,'Testo','VERTICAL',{gap:12,grow:true,pad:[24,0]}); T(tx,t,22,th.tw,th.ink,{fillW:true}); T(tx,p,15,'Regular',th.ink,{fillW:true,lh:22}); lnk(tx,'Scopri di più');} fillRows(rw);}
legal(b,'Eletto Prodotto dell’Anno. Ricerca Circana (2026) su 12.000 consumatori in Italia, su servizi candidati. prodottodellanno.it, cat. Servizi finanziari di pagamento.');
// faq
const fq=al(b,'Scopri di più','VERTICAL',{fillW:true,gap:12}); head(fq,'Scopri di più');
['Condizioni economiche della Carta Postepay Evolution','Commissioni per prelievi e pagamenti','Prelievo cardless con App Poste Italiane','Monitora i tuoi abbonamenti','IBAN','Bonifici e Postagiro','Blocco carta per furto e smarrimento','Paga con Apple Pay'].forEach((q,i)=>{const it=th.acc(fq,q,i===0); if(i===0) T(it,'Consulta il Foglio Informativo per canone, commissioni e limiti di utilizzo della carta.',15,'Regular',th.sub,{fillW:true});});
T(fq,'Mostra tutte le 24 domande',16,'Semi Bold',th.link);
const doc=al(b,'Documentazione','VERTICAL',{fillW:true,gap:12}); head(doc,'Documentazione'); const dr=al(doc,'Riga','HORIZONTAL',{fillW:true,gap:24}); for(const [ic,s] of [['description','Documenti'],['menu_book','Guide']]){const k=th.surf(dr,s,{grow:true,pad:[20,24,20,24],gap:12}); const r=al(k,'Riga','HORIZONTAL',{fillW:true,gap:12,ai:'CENTER'}); I(r,ic,26,th.accent); T(r,s,18,'Semi Bold',th.ink,{grow:true}); I(r,'download',22,th.link);}
legal(b,'Messaggio pubblicitario con finalità promozionale. La Carta Postepay Evolution è lo strumento di moneta elettronica prepagato e ricaricabile, messo a disposizione da PostePay S.p.A. Per le condizioni contrattuali consulta il Foglio Informativo.');
await footer(); return root.id;
