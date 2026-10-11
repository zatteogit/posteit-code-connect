# CANONE dei contenuti — coerenza assoluta fra le versioni (utente 08/10)
> «Le uniche differenze di contenuto devono essere sulle junior e sulla premium, per il resto, coerenza assoluta fra
> tutte le versioni.»

Tre profili, e dentro ogni profilo **testi, dati d’esempio, voci, ordine e numero dei moduli IDENTICI** in ogni
versione e in ogni formato (telefono, Duo chiuso/aperto/portrait). Cambia solo la grafica.

| profilo | versioni | canone di riferimento |
|---|---|---|
| **Standard** (Zenit Multi patrimonio) | 01 Quick Win · 02 Minimal chiara · 03 Minimal scura · 04 Glass chiara · 05 Glass scura · 06 Aurora · 08 Rosa · 09 Giallo | set **04** (SECTION 2883:31) + questa tabella |
| **Premium** | 07 Notte · 10 Nazionale | set **07** (SECTION 2883:35) + questa tabella |
| **Junior** (Under 18) | 11 Peanuts | SPEC «Under 18» |

Dump testuali di riferimento (REST, 08/10 12:15): `canone/sec_2883_31.txt` (04) e `canone/sec_2883_35.txt` (07).
Dove un set diverge dal canone, **vince il canone**, anche sui dati d’esempio (la regola vecchia «i dati restano quelli
della versione» è ABROGATA).

## Dati d’esempio — Standard
- Utente: **«Ciao, Francesca Romana»** (prelogin: «Buongiorno,» / «Ciao,» come nel 04, «Francesca Romana»);
  Patrimonio: «Di Francesca Romana Sallusti».
- Consulente: «Il tuo consulente» · «Maria Cristina Bianchi» · «Contatta».
- Le tue attività: «Prenotazione · MA400 · 08 Ott 2026, 15:30 · VIA RENZO DE FELICE SNC 2 · Vai al dettaglio» ·
  «Abilita il tuo Conto o la tua Carta · Per utilizzare tutti i servizi offerti dall’app · Abilita ora».
- Patrimonio (Home): «Liquidità» · **«14.664,12 €»** · «Valore totale» · «Vedi dettaglio» (deve coincidere con la
  riga Liquidità della pagina Patrimonio; il 04 oggi scrive 26.788,00: da correggere).
- Pagina Patrimonio: totale **26.788,00 €** · Liquidità 55% 14.664,12 € (Conti 12.987,89 € · Carte Postepay 1.676,23 €)
  · Risparmio 45% 12.123,88 € (Totale Buoni e Depositi 12.123,88 €) · «Andamento del portafoglio» · «Analisi dei
  rendimenti». (Se un set mostra anche Investimenti/Previdenza, si allinea al 04: solo Liquidità e Risparmio.)
- Il mondo Poste: Conti 12.987,89 € · Carte Postepay 1.676,23 € («Saldo disponibile») · Telefonia «2 · Linee Fibra» ·
  Posta e pacchi «PostePlus» · Libretti (icona) · Risparmio 12.123,88 € «Totale Buoni e Depositi» · «Hai ancora molto da
  scoprire · Tutto il mondo Poste» · «Mostra altro».
- Operazioni Home: Cerca ufficio e prenota · Richiesta passaporto · Ricarica Postepay · Bonifico SEPA.
- Potrebbe interessarti: **tutte e cinque** le promo online, in quest’ordine, nel carosello (quelle fuori schermo
  stanno a destra, oltre il bordo): Hai un Conto o una Evolution? · Spedisci da casa in un attimo · Postepay Pay&Win ·
  Poste Vita · PEC Postecertifica; poi «Messaggio pubblicitario con finalità promozionale».
- Carte Postepay (pagina): carta **«****1234»** · «Saldo disponibile 1.676,23 €» · «Vai al dettaglio» · Operazioni
  (Ricarica Postepay · Bollette e pagamenti · Ricarica telefonica · Bonifico SEPA) · «Ultimi movimenti» con i 4
  movimenti del 04 (Ricarica Postepay da carta +100,00 € 18 gen · Amazon Marketplace −39,90 € 15 gen · Ricarica
  telefonica −20,00 € 30 dic · Cashback del mese accreditato +5,20 € 12 gen).
- Pwallet del prelogin: carta **«•••• 1234»** (stessa carta della pagina Carte), saldo in pallini; il resto come SPEC.
- Bacheca: la lista messaggi del 04 (stessi messaggi, stesso ordine, stessi importi e date), senza «Eseguito» doppio,
  layout SPEC «Bacheca — layout rivisto».
- Numeri in privacy: pallini «••••,•• €» / «•••• 1234».
- Tab bar: MyPoste · Operazioni · Pwallet · Mappe · Menu, icona Pwallet remota Zenit.

## Dati d’esempio — Premium (07 e 10 identici)
Come Standard, salvo: modulo Home «Patrimonio» · **«256.786,78 €»** · «Valore totale»; Conti **112.912,55 €** ·
Carte Postepay **1.874,23 €** · Risparmio **43.000,00 €**; pagina Patrimonio e Carte con i valori del 07. Utente
«Francesca Romana» (il 10 oggi dice «Antonella» e 284.867,22: da allineare al 07).

## Junior (Peanuts)
Contenuti Under 18 della SPEC; stessi testi comuni (tab bar, Bacheca, Pwallet del prelogin, promo solo quelle Under 18).

## Aggiunte del coordinatore (08/10 sera)
- Bacheca Premium = Bacheca Standard (17 messaggi del 04).
- Tutti i prelogin: header Mappa · Bacheca · Cerca · Assistenza.
- Duo: stesso ordine dei moduli della Home del profilo, qualunque sia l’impianto grafico.
- Pallini negli importi ≥28 px: corpo ~70% dell’importo, centrati sulla linea media delle cifre (passata finale su
  tutti i set, 02–06 compresi).
- Pannello sinistro dei Duo aperti: «Il mondo Poste» + «Hai ancora molto da scoprire · Tutto il mondo Poste».

## Decisioni dell'utente — 08/10 sera (dopo il passaggio di GPT). PREVALGONO su tutto quanto sopra.
Contesto: nel pomeriggio ha lavorato GPT sullo stesso file su indicazioni dell'utente (commenti Figma con le risposte
«GPT: …»). Quelle modifiche sono VOLUTE dove rispondono a un commento dell'utente; vanno solo rese coerenti fra i set.
1. **Bacheca – messaggi**: **card sotto ogni messaggio** in tutte le versioni Glass/temi (04, 05, 06, 07, 08, 09, 10, 11),
   nello stile di ciascuna (riferimento: Notte 2885:22806, Nazionale 2885:50980, Rosa 2884:3208 come le ha lasciate
   GPT); **righe piatte con filetto** solo in Quick Win (01) e Minimal (02, 03).
2. **Bacheca – banner**: il banner compatto «Postepay Pay&Dream · Partecipa al concorso» della WIP 1394:2667 (chiara) /
   1394:2063 (scura) va in TUTTE le Bacheche, **dopo il 4° messaggio**, declinato per versione. (Annulla «Bacheca senza promo».)
3. **Bacheca – header**: la soluzione più pulita **per famiglia** (Quick Win · Minimal · Glass/temi), con filtro e ricerca
   invariati (tab Messaggi/Documenti e contratti, «Seleziona», barra flottante Filtra + «Cerca in posta in arrivo»).
   Dentro la stessa famiglia l'header è identico.
4. **Home – «Potrebbe interessarti»**: prima le due card di design **Postepay Pay&Dream (Concorso)** e **«Fai un gesto
   d’amore · Acquista online la tua polizza vita.»** (modello: frame Notte 2369:26852, declinate per versione), **poi le 5
   promo online** nell'ordine del canone. Uguale in tutte le versioni Standard/Premium, Home e Duo. «La perfetta soluzione
   assicurativa» va tolta dove c'è.
5. **«Abilita il tuo Conto o la tua Carta»**: **nascosta** ovunque (Home e Duo). In «Le tue attività» resta la Prenotazione MA400.
6. **Bordi del vetro**: niente filo nero. Si fa **come nei file ufficiali Apple Liquid Glass (iOS 26 UI Kit)**: cercare nel
   file istanze/componenti ufficiali Apple con vetro (tab bar, bottoni, capsule del kit iOS 26 / iPhone 18 Pro / Duo) e
   copiarne la ricetta effetti (GLASS + ombre); in pratica il bordo è una luce chiara del vetro, non un contorno scuro.
   Vale su tutte le Glass, iOS e Android.
7. **Commenti di Gianluca, su TUTTE le versioni**: illustrazione 3D del ticket nella card Prenotazione di «A portata di
   mano» (come Zenit 2821:6061, nodo dell'illustrazione da cercare lì e importare come istanza se è un componente di
   libreria, altrimenti equivalente già presente nel file); CTA «Inquadra il QR Code» dentro la card Postepass; carte di
   pagamento in **design app** (come online: carta piatta BancoPosta/Postepay, cfr. prod/27.png), niente foto della
   Evolution; nessuna icona mancante nelle tessere Operazioni (es. «Spedisci pacco» nel prelogin 02).
8. **Privacy**: **«••••,•• €»** con i decimali più piccoli (NON «•••• €» di GPT, da riportare); carte «•••• 1234».
9. Errori da correggere: Libretti senza icona nel Duo aperto Nazionale 2884:9022; Bacheca Peanuts ancora «Eseguito
   pagamento…»; «fix taglio» sulla pagina Carte Nazionale 2885:51495 (e controllare ovunque i tagli); controllo «=» →
   griglia 9 puntini sulle Glass (fatto da GPT) da verificare coerente.

## Chiarimenti del coordinatore (08/10 notte) — dubbi degli agenti risolti per coerenza
- **Illustrazione del ticket** nella card Prenotazione (A portata di mano): usare OVUNQUE l'asset
  **«Ticket prenotazione · 3D · raster trasparente»** della page F · Asset: frame 3490:46, riempimento immagine da
  **3490:49** (versioni chiare) / **3490:51** (versioni scure). Niente calendario 3D, niente illustrazione piatta Zenit.
- **Postepass**: CTA «Inquadra il QR Code →» DENTRO la card; il link esterno «Inquadra QR Code per identificarti» si
  toglie (era un doppione).
- **Card promo 204×290 (telefono) / 194×276 (Duo)**: la foto non deve toccare la CTA — almeno 12 px fra freccia e foto.
- **Pagina Carte**: «•••• 1234» solo sulla carta, non ripetuto nella riga sotto.

## Commenti utente 08/10 16:44–17:27 + carte ufficiali Zenit — PREVALGONO
1. **Carte = componenti ufficiali della libreria Zenit · Asset App** (file c0Wf9nYsqz8h18Duqwjo4t, page «✅ Carte»).
   Si importano con `figma.importComponentByKeyAsync(key)` (provato: funziona) e si usano come ISTANZE, mai
   ridisegnate né SVG copiati. Le carte attuali (disegnate o SVG) si cancellano.
   - Overview (Pwallet del prelogin, pile): Postepay standard `6f16d99b8e4e8864c02e04bbb3d55e8ecb0f2562` (dietro) ·
     Evolution `255f6830e86b0c23b63dd7109f1e171a3a992b42` (davanti) · BancoPosta Postepay
     `ce45569a9ce1bc13a39fece60c808ac657adf47e` · Green `ec795cc3dd51c2e37b68274997fa2967eb917847` (Peanuts, davanti).
   - Detail (pagina Carte Postepay): Evolution active `5cb85a0cc27df0d62c4962d0876307c049f73882` (principale) ·
     Postepay standard active `99d14b12d63f24d8759d91d5939cba1bf3e24d48` (accanto) · BancoPosta active
     `09e0512f80853676aff30cc10d9955cad6034cf7` · Green active `9df3eb64ab9b205c4eaabf0cacc2f53d282d188b` (Peanuts).
   - Misura nativa 350×221: si scala in proporzione alla larghezza utile della versione. Numero e saldo si impostano
     con le property/testi del componente (•••• 1234, «••••,•• €» se c’è il campo saldo).
2. **Card «Le tue attività» = card Prenotazione** (commento su 02 Home, «vale per tutte»): stessa card della Prenotazione
   del Pwallet: riga piccola «Prenotazione», codice «MA400», «08 Ott 2026, 15:30», «VIA RENZO DE FELICE SNC 2»,
   «Vai al dettaglio →», **illustrazione Ticket 3D** (asset 3490:46) a destra. In Home e Duo, tutte le versioni.
3. **Patrimonio con le voci come Notte** (vale per tutti): categorie Liquidità · Risparmio · Investimenti · Previdenza.
   Standard: totale **38.438,00 €**; Liquidità 38% **14.664,12 €** (Conti 12.987,89 € · Carte Postepay 1.676,23 €);
   Risparmio 32% **12.123,88 €** (Totale Buoni e Depositi); Investimenti 22% **8.450,00 €** (Totale polizze vita e altri
   investimenti); Previdenza 8% **3.200,00 €** (Totale previdenza). Ciambella con 4 archi (colori come Notte).
   Premium invariato (07). Peanuts: Liquidità e Risparmio soli (Under 18).
4. **Fondo giallo nei prelogin** (commento su 02): il campo giallo finisce subito dopo il blocco Accedi, come la banda della
   Home; da lì in giù fondo della versione (bianco/scuro), così le card non stanno su giallo. Vale per ogni prelogin con
   fondo giallo pieno.
5. **Icone di spessore uniforme** (commento su 02): tutte le icone di un set (chip, tessere, azioni) dalla STESSA
   famiglia e dello stesso peso/spessore; niente mix di glifi di famiglie diverse.
6. Nazionale: **«distanza?»** in Home 10 (vuoto fra consulente e Le tue attività: riportare al ritmo dei moduli) e
   **«check sfondi»** nel prelogin 10 (GPT li ha schiariti troppo: riportarli all’intensità del fondale della Home 10).

## Privacy dentro le carte Zenit (coordinatore 08/10 notte)
- **Detail** (pagina Carte): il componente detail contiene un'istanza annidata `.postepay-<tipo>` con la variante
  **`variant=data-hidden`** (dati mascherati): impostarla sull'istanza annidata (property del nested), niente detach.
- **Overview** (pile del Pwallet): l'importo è l'istanza annidata `.amount-dark` / `.amount-light`, che ha solo
  `amount=visible`. Si **nasconde** quell'istanza annidata (override di visibilità, niente detach) e si mette un testo
  «••••,•• €» (decimali più piccoli, stesso colore e posizione) come fratello sopra la carta, raggruppati in un frame
  `Carta · <tipo>`. Il numero «****1234» del componente resta (è già mascherato).

## Commenti utente 08/10 17:32–18:57 (tutte le versioni salvo dove indicato) — PREVALGONO
1. **Pile di card (Carte di pagamento, A portata di mano, Documenti personali)**: la sovrapposizione deve vedersi
   (commenti su Nazionale prelogin e Peanuts prelogin). La card davanti getta un'ombra morbida verso l'alto sulla card
   dietro (y −4, blur 16, nero 12–16% su fondi chiari / 30% su scuri) + filo di luce/bordo 1 px sul bordo superiore; le
   card dietro leggermente più scure/sature della davanti. Stessa ricetta in tutte le versioni.
2. **Carte detail senza logo** (pagina Carte, «vale per tutte»): la variante usata non mostra il logo Postepay. Cercare
   nella libreria Zenit Asset App la combinazione di varianti/property che mostra **logo + numero mascherato** (es.
   variante dati visibili, che ha già «•••• •••• •••• 1234»); se nessuna la dà, usare quella col logo e il numero già
   mascherato del componente. Mai detach.
3. **Bacheca Glass – card troppo scure** (Nazionale) e **ritmo irregolare** (Notte, «vale su tutte le bacheche glass»):
   card dei messaggi con lo stesso vetro chiaro delle altre card della versione (non navy pieno), stessa altezza minima,
   **gap verticale costante 12** fra card e 12 prima/dopo il banner Pay&Dream.
4. **Ticket 3D** (asset 3490:46): stessa misura ovunque, **96×100 circa** (non più piccolo come nella Home Minimal
   chiara), **specchiato orizzontalmente** e allineato al margine destro della card, centrato verticalmente sul blocco
   testo; vale per Prelogin, Home e Duo di tutte le versioni.
5. **Separatori**: niente filetti bianchi su fondo giallo (Patrimonio Giallo): usare nero 8–10% o il separatore standard
   della versione. Nelle Bacheche a righe piatte (Quick Win, Minimal) **niente filetto sopra e sotto il banner
   Pay&Dream**.
6. **Card su fondo dello stesso colore** (Carte Quick Win: carta gialla su fondo giallo): dare evidenza al bordo con
   ombra morbida (y 4, blur 16, nero 12%) + contorno interno 1 px nero 8%; vale per ogni carta/card che poggia su un fondo
   del suo stesso colore.
7. **Demo navigazione / animazioni** («vanno aggiornate le animazioni, vale per tutte»): giro separato, dopo.

## Decisioni del coordinatore · 08/10 sera

- **Prenotazione: MA400 su tutti** (Pwallet e «Le tue attività»). Sostituiti 62 testi MB601 + 26 nomi di layer, iOS e Android.
- **Carta Green: ****1234** anche nelle carte semplificate di Big Hero 6 (4 istanze + Duo aperto).
- **BH6 Duo aperto 2886:49548**: foto della carta sostituita con l'overview Zenit Green (istanza 3595:15153).
- **Numerazione Android = iOS**: Glass chiara 04 · Glass scura 05 · Aurora 06 · Notte 07 · Rosa 08 · Giallo 09 · Nazionale 10 · Peanuts 11 (sezioni + 82 frame).
- **Logo Visa sulla card Pay&Win** ovunque (aggiunto su 07–10, iOS Home e Duo, Android Home e Foldable).
- **Logo Poste** ripristinato nella prelogin di 04 (iOS) e del gemello Android (era a opacità 0 da un giro di agenti). **05 Glass scura resta senza piastra logo: voluto.**
- **Patrimonio Peanuts: si tiene.**
- Nomi dei layer delle promo riallineati al titolo (la card «Fai un gesto d’amore» si chiamava «Poste Vita» in 04/05/06).

## 08/10 notte — Apple Bill al posto del consulente
- In Home e Duo, al posto della card «Il tuo consulente» (spenta, non cancellata): **«Pagamento ricorrente» · Apple Bill ·
  «L’11/05 riceverai un addebito ricorrente, se ancora attivo.»** — icona `autorenew` (Material) o glifo SF del team.
  Tutti i set iOS 01–10 e Android 04–10 (61 card); Peanuts non aveva il consulente.
