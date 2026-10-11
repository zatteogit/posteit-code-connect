# Set 05 · Glass scura (SECTION 2883:32) — stato al 08/10 (quota Figma MCP esaurita)

Script in `rollout/js56/`. Profilo Zenit Multi patrimonio.

## FATTO (in parte da giri precedenti, verificato con screenshot `05/now_*.png`)
- Home 2884:1147, Operazioni 2884:1396, Patrimonio 2884:1672, Carte 2884:1842, Duo chiuso 2884:1966, Duo aperto 2884:2217:
  contenuti Zenit già applicati (operazioni, consulente, Le tue attività con Abilita corretta, Patrimonio/Liquidità,
  Il mondo Poste, Potrebbe interessarti, Personalizza / Di cosa hai bisogno? / sezioni Zenit, Nascondi saldo, Andamento del
  portafoglio, Vai al dettaglio…).
- Bacheca 2884:1505: tab, «Cerca in posta in arrivo», «Seleziona», Filtra + chip Zenit già presenti. Promo Pay&Dream
  (2884:1582, 2884:1588) lasciata nascosta (Zenit Bacheca senza promo).
- **Prelogin 2884:1096** (riconosciuto): Operazioni rifatte clonando le tessere della Home (2884:1168) → carosello 3364:29293
  (Cerca ufficio e prenota · Spedisci pacco · Operazioni a sportello · P2P - Invia e ricevi denaro); la lista vetro del giro
  precedente 2886:56250 è nascosta. Pwallet PIENO: blocco 3364:29314 (stessa struttura del 04, card «Il tuo cashback»
  3369:9640 in testa); card Scopri 2884:1131 e titolo 3353:9665 nascosti; illustrazione delle card clonate nascosta. Frame
  874 → **2320**, Home Indicator 2884:1143 in fondo. Screenshot 05/after_prelogin.png.
- «Mappa» → «Mappe» nelle tab bar di Home, Operazioni, Patrimonio, Carte (Duo portrait e demo dicevano già «Mappe»).
- Pay&Dream → Pay&Win: Home 2884:1290, Duo chiuso 2884:2110, Duo aperto 2884:2431, Demo Home scroll 2969:10840.

## RESTA
1. `js56/icon_fibra.js` (icona Pwallet Zenit su Home, Operazioni, Patrimonio, Carte, Duo chiuso/aperto/portrait, Demo
   navigazione 2886:31763, Demo Home scroll 2886:55675; «Linee Fibra»).
2. **Duo portrait 3022:50535** (NON fatto): replicare il 04 (3007:50830): spostare «Section · Operazioni» 3022:50831 in testa al
   pannello 3022:50546; tessere → Cerca ufficio e prenota (location_on) · Richiesta passaporto (badge) · Ricarica Postepay
   (credit_card) · Bonifico SEPA (account_balance); colonna sinistra 3022:50548 «Pagamento ricorrente · Apple Bill» →
   «Il tuo consulente · Maria Cristina Bianchi · Contatta →» (testo «L’11/05…» nascosto); Patrimonio: «Privacy» nascosto,
   «valore totale» → «Valore totale»; Il mondo Poste: «Saldo disponibile» maiuscolo, «Posta e pacchi», Libretti senza
   «Scopri di più», «Totale Buoni e Depositi», «Linee Fibra».
3. Attività → appuntamento UP (Home, Duo chiuso/aperto) e promo online (Home, Duo chiuso/aperto, Demo Home) — vedi 04fix/STATO.md
   punti 2–3; `js56/inspect_promo.js` per gli id.
4. Demo navigazione 2886:31763 (Bacheca in scocca: «Cerca in bacheca», «Filtri», promo Pay&Dream visibile 2969:10612/10618) e
   Demo Home scroll 2886:55675 (Apple Bill, Inquadra codice QR…, «Privacy»): da allineare come Bacheca/Home 05 (non toccati
   salvo Pay&Win e icona).
5. Duo tenda 3022:50638 e laptop PST 3022:50683: contenuti di sistema, restano.
6. Riordino SECTION: prelogin finisce a y 188+2320=2508, titolo riga Duo a 2666 → nessuna sovrapposizione.

## Terza ripartenza (08/10 pomeriggio) — FATTO (allineato al CANONE 04; script rollout/js_r3/)
- Icona Pwallet Zenit su tutte le tab bar / rail (anche Demo navigazione e Demo Home) + «Linee Fibra».
- Home 2884:1147, Duo chiuso 2884:1966, Duo aperto 2884:2217: 14.664,12 €; promo 5 online (HC=ex PosteMobile, SP=ex Delivery Web,
  PW, PV=ex Perfetta, PEC=clone di SP; card «Buoni e Libretti» nascosta); card appuntamento MB601.
- Duo portrait 3022:50535: Operazioni in testa con le 4 voci Zenit, Apple Bill → Il tuo consulente · Maria Cristina Bianchi · Contatta,
  Privacy nascosto, Valore totale 14.664,12 €, «Nascondi saldo», Saldo disponibile, Posta e pacchi, Totale Buoni e Depositi.
- Bacheca 2884:1505: lista messaggi del 04 (12 tessere clonate «Messaggio · …», «Conferma Postagiro» 11 gen nascosta), layout rivisto
  (Seleziona in testata, tab, barra flottante = riga 2884:1509 spostata + bottone Filtra clonato), «• Eseguito» tolto; 992 → 1724.
- Prelogin/Carte/demo: pallini e «•••• 1234». Fondali estesi (rect + campo giallo 2884:1148, fondale Duo 2884:1967).
- Demo Home scroll 2886:55675 e Demo navigazione 2886:31763: allineamento a livello di testo (consulente, 4 operazioni, appuntamento,
  promo online, Privacy, Patrimonio/Carte/Operazioni/Bacheca/prelogin Zenit, Personalizza clonato dalla pagina Operazioni).
## RESTA
- Demo: ordine dei moduli della Home (consulente sopra Operazioni, attività dopo Il mondo Poste), card «Abilita» assente, Bacheca demo
  senza layout rivisto e prelogin demo con card «Scopri il Pwallet» invece del Pwallet pieno: le demo sono prototipi con evidenziazioni
  di tocco legate alle posizioni, non riordinate.

## Correzioni coordinatore (08/10 sera)
- Promo «Potrebbe interessarti»: titolo + descrizione + CTA visibili su tutte e cinque le card (Home, Duo chiuso/aperto, demo 05).
  Carosello allungato a un'altezza comune (telefono 290 → 356/357, Duo 276 → 339/340, demo 05 → 362); le foto (Hai un Conto,
  Poste Vita) restano a misura e scendono sotto il testo (imageTransform CROP ricalcolato); gli sfondi a grafico tagliati senza
  deformare; frecce CTA quasi invisibili portate al colore del titolo.

## Commenti utente, secondo giro (08/10 sera)
- Bacheca: righe messaggio piatte come WIP 1394:2667 (chiara) / 1394:2063 (scura): niente card né vetro (fondi/BG/Glass nascosti,
  raggio 0, padding laterali 0 con variabili sganciate, paddingBottom 16, gap 16), filetto in basso 1 px (nero 9% sul 04, bianco
  20% su 05/06). 17 righe, barra flottante ricollocata (04 H 2009, 05/06 H 1684).
- Prelogin, pile del Pwallet: sul 04 le card sono già superficie piena (niente GLASS). Su 05/06, in «A portata di mano» e «Documenti
  personali» le card dietro hanno Glass Effect nascosto, superficie piena 94% (05 #2A2A2C, 06 #16263A) e filo di luce in alto
  (bianco 18%, 1 px); vetro solo sulla card davanti. Carte di pagamento: immagini, nessun vetro. Offset della pila invariati (canone 04).
- Pallini dei documenti su una riga (textAutoResize WIDTH_AND_HEIGHT) in 04/05/06.
- Controllati senza modifiche: nome nei prelogin (sta su una riga in 04/05/06), header Home (capsula intera, nessun avatar),
  «Personalizza» in Operazioni (pillola senza icona, nessuna sovrapposizione).

## Giro di coerenza (08/10 sera) — contenuti + vetro + struttura (script in rollout/sera456/js, render in sera456/pre|post)
Contenuti (decisioni utente della sera):
- Home, Duo chiuso, Duo aperto: card «Abilita il tuo Conto o la tua Carta» nascosta e poi cancellata; «Le tue attività» = sola Prenotazione MB601.
- «Potrebbe interessarti»: Pay&Dream (Concorso) · «Fai un gesto d’amore · Acquista online la tua polizza vita.» (la card master che diceva
  «La perfetta soluzione assicurativa» su 05/06 è stata riscritta) · poi le 5 promo online nell’ordine del canone, riportate visibili e
  alla misura delle card master (204×290 telefono, 194×276 Duo: GPT aveva ridotto le card a 290 su richiesta dell’utente e nascosto le 5 online).
- Bacheca: card sotto ogni messaggio (05 `#1C1C1E` 72% · 06 `#132233` 72% · stroke bianco 16% · GLASS Apple; 04 come le card della
  Glass chiara: bianco pieno + ombra 12% y8 blur40), raggio 16, padding 12, righe in HUG (tolti minHeight/altezze fisse); banner compatto
  «Postepay Pay&Dream · Partecipa al concorso» clonato dalla WIP (1394:2927 chiara / 1394:2063 scura) dopo il 4° messaggio.
  Header invariato (già come Notte/Rosa). Altezza 2007 su tutti e tre.
- Prelogin (Pwallet pieno): cashback «••••,•• €» con decimali al 70%; illustrazione 3D in Prenotazione MA400 (asset F1 «3D trasparente ·
  calendario», 96×96, FIT); CTA «Inquadra il QR Code →» dentro la card Postepass (stile link della versione); carte di pagamento in
  design app (SVG delle carte Zenit 2821:6419 Postepay gialla / 2821:6444 Evolution nera, «•••• 1234», saldo «••••,•• €» dentro la carta
  davanti; foto Green/Evolution e saldo esterno rimossi).
- Carte Postepay: carosello con le stesse carte design app (Evolution davanti, Postepay gialla a destra) al posto delle foto.
- Tessere Operazioni: tutte con icona (controllato su prelogin, Home, Duo, Carte).
Vetro (RICETTA_VETRO.md): filo LINEAR_BURN spento sui livelli «Riempimento e ombra» (04: 6 · 05: 168 · 06: 158 nodi, istanze Apple comprese),
filo di luce bianco INSIDE 1 px (scure 14%, chiara 60%) dove mancava uno stroke (7 · 136 · 153).
Struttura (STRUTTURA.md): su 9 schermate per set — livelli nascosti cancellati (elenco in `cancellati.json`), decorazioni di fondo in
un frame `Fondale` bloccato, wrapper inutili fusi (Main Section > Inner Section → `Contenuto`/`Moduli`), prelogin con `Saluto`,
`Operazioni` e `Contenuto` in auto-layout, nomi in italiano (moduli coi nomi canonici, `Messaggio · <categoria> · <tipo>`,
`Lista messaggi`, `Barra flottante`, `Tab bar`, `Pannello sinistro/destro`, `Rail`), schermate rinominate `NN · Versione · Schermata`,
tab bar/barra flottante ancorate in basso. Render REST prima/dopo: 0,000% di pixel diversi su tutte le schermate (salvo la Bacheca
04, dove il cambio è voluto: minHeight tolto).
SECTION: riga Duo a 120 px sotto la schermata più alta, SECTION allungata, nessuna sovrapposizione (sul 05 il prelogin toccava il titolo).
## RESTA
- Home 04/06: il frame interno «Home» è stato fuso nella schermata (primo livello: Fondale · Saluto · Contenuto · Status bar · Tab bar ·
  Header, render identico). Struttura non del tutto canonica altrove: i Duo aperto non sono in auto-layout al primo livello (pannelli posizionati), l’ordine dei figli di primo livello non è stato
  cambiato (avrebbe alterato lo z-order); gruppi (GROUP) interni lasciati come sono.
- Demo navigazione / Demo Home / tenda / laptop non toccati.

## Chiarimenti del coordinatore (08/10 notte) — FATTO
- Prenotazione MA400 (prelogin): illustrazione = asset «Ticket prenotazione · 3D» (F · Asset 3490:46, stessa immagine per chiara e scure), 91×96 FIT.
- Postepass: resta solo la CTA «Inquadra il QR Code →» dentro la card; link esterno «Inquadra QR Code per identificarti» cancellato.
- «Hai un Conto o una Evolution?» (Home, Duo chiuso, Duo aperto): foto spostata in basso, 12 px sotto la freccia della CTA.
- Carte Postepay: «•••• 1234» solo sulla carta (riga sotto cancellata). Nota: il numero sulle carte design app è stato cancellato per
  errore e subito ricreato (nuovi nodi «Numero carta», stessa posizione e corpo). Verifica REST fatta.

## Giro notte 08/10 — commenti utente 16:44–17:27 + carte ufficiali Zenit — FATTO
Script e render in `rollout/u1008/` (lib `js/lib.js`, render prima `before/`, dopo `a1/`; diff dei cancellati `canc/diff.json`).
- **Carte = istanze della libreria Zenit · Asset App** (import per key, niente detach). Pwallet del prelogin: `Carta · Postepay` (overview postepay-standard, dietro) + `Carta · Postepay Evolution` (overview, davanti): ogni carta è un frame con l'istanza + `Saldo · mascherato` («Saldo disponibile» + «••••,•• €» Inter Semi Bold 24/17 in scala, colore originale); l'istanza annidata `.amount-*` resta a opacità 0; numero del componente «****1234». Pagina Carte: Evolution detail + Postepay standard detail con `.postepay-*` su `variant=data-hidden` e ultime cifre 1234. Carte SVG/disegnate cancellate (elenco in `cancellati.json`, chiave `giro_08_10_notte_carte_zenit`).
- **«Le tue attività» = card Prenotazione** con l'illustrazione `Illustrazione · Ticket prenotazione 3D` (immagine dell'asset 3490:46, 82×116 o in scala all'altezza della card, a destra, centrata) in Home e Duo chiuso/aperto (il portrait non ha la card). Ticket del prelogin aggiornato all’immagine attuale dell’asset.
- **Patrimonio** 2884:1672: 38.438,00 €, 4 archi e 4 categorie (1074→1324).
- **Icone**: una famiglia e un peso per set — Material Symbols Rounded **Regular**: 78 glifi Material Icons Round (tessere, Operazioni, rail Duo) → Symbols Regular; griglia 9 puntini invariata.
