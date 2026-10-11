# Set 06 · Aurora (SECTION 2883:36) — stato al 08/10 (quota Figma MCP esaurita)

Script in `rollout/js56/`. Profilo Zenit Multi patrimonio.

## FATTO (in parte da giri precedenti, verificato con screenshot `06/now_*.png`)
- Home 2884:7311, Operazioni 2885:45691, Patrimonio 2885:46643, Carte 2885:46836, Duo chiuso 2884:7579, Duo aperto 2884:7819:
  contenuti Zenit già applicati (come 05).
- Bacheca 2885:46452: tab, ricerca, Seleziona, chip Zenit già presenti; promo Pay&Dream 2885:46529/46535 lasciata nascosta.
- **Prelogin 2884:7252** (riconosciuto): Operazioni rifatte clonando le tessere della Home (2884:7336) → 3364:30147; chip del giro
  precedente 2886:60931 nascosti. Pwallet PIENO: blocco 3364:30168 (card «Il tuo cashback» 3369:9650 in testa); card Scopri
  2884:7295 e titolo 3353:9666 nascosti. Frame 874 → **2438**; fondale Aurora 2886:61004 allungato a 2438 (cielo ridimensionato,
  stelle prolungate con il clone 3364:30395); Home Indicator 2884:7307 in fondo. Screenshot 06/after_prelogin.png.
- «Mappa» → «Mappe» in Home, Operazioni, Patrimonio, Carte.
- Pay&Dream → Pay&Win: Home 2884:7457, Duo chiuso 2884:7727, Duo aperto 2884:8037.

## RESTA
1. `js56/icon_fibra.js` (icona Pwallet + «Linee Fibra»).
2. **Duo portrait 3021:8254** (NON fatto): come 05 punto 2 (stessa struttura Apple Bill | Patrimonio sopra le Operazioni,
   tessere Inquadra codice QR / Bonifico SEPA / Traccia spedizione / Fai una donazione, «saldo disponibile», «Scopri di più»,
   «totale buoni», «Privacy»).
3. **Duo chiuso/aperto**: il carosello Operazioni mostra solo 3 tessere (manca «Bonifico SEPA», presente nella Home): clonare la
   terza tessera e impostare Bonifico SEPA / account_balance.
4. Attività → appuntamento UP e promo online (Home, Duo chiuso/aperto) — vedi 04fix/STATO.md punti 2–3.
5. **Riordino SECTION**: il prelogin finisce a y 160+2438=2598 e il titolo della riga Duo (3021:51005) è a 2638 → nessuna
   sovrapposizione ma solo 40 px di aria: spostare di +160 la riga Duo (titolo 3021:51005, etichette, frame 2884:7579,
   2884:7819, 3021:8254, 3021:50752, guide 3021:51012/51015) e allungare la SECTION 2883:36 (h 3877 → 4037).

## Terza ripartenza (08/10 pomeriggio) — FATTO (allineato al CANONE 04; script rollout/js_r3/)
- Icona Pwallet Zenit + «Linee Fibra». Home 2884:7311, Duo chiuso 2884:7579, Duo aperto 2884:7819: 14.664,12 €; promo 5 online
  (HC=ex PosteMobile, SP=ex Delivery Web, PW, PV=ex Perfetta, PEC=clone di SP); card appuntamento MB601; Duo: tessera «Bonifico SEPA»
  aggiunta (3393:526, 3393:585).
- Duo portrait 3021:8254: come 05. Bacheca 2885:46452: come 05 (971 → 1724), fondale 2886:58822 allungato con stelle clonate.
- Prelogin/Carte: pallini, «•••• 1234». Tutti i fondali Aurora allargati (x −60, +120); Home 2884:7311 ora clipsContent.
- SECTION 2883:36: riga Duo spostata di +160, SECTION 3877 → 4037.
## RESTA
- Demo navigazione 2884:43588: ancora «DA COSTRUIRE».

## Correzioni coordinatore (08/10 sera)
- Promo «Potrebbe interessarti»: titolo + descrizione + CTA visibili su tutte e cinque le card (Home, Duo chiuso/aperto, demo 05).
  Carosello allungato a un'altezza comune (telefono 290 → 356/357, Duo 276 → 339/340, demo 05 → 362); le foto (Hai un Conto,
  Poste Vita) restano a misura e scendono sotto il testo (imageTransform CROP ricalcolato); gli sfondi a grafico tagliati senza
  deformare; frecce CTA quasi invisibili portate al colore del titolo.
- Duo portrait 3021:8254: card Patrimonio 3021:8580 da FIXED 370 a FILL (298), livelli assoluti ridimensionati: dentro il margine come il 04.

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
- **Patrimonio** 2885:46643: 38.438,00 €, 4 archi e 4 categorie (1074→1324).
- **Icone**: una famiglia e un peso per set — Material Symbols Rounded **Regular**: 78 glifi Material Icons Round → Symbols Regular; griglia 9 puntini invariata.
