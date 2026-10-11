# Set 02 · Minimal chiara — SECTION 2884:42018 — stato al 08/10 (quota MCP esaurita)

Script in `scratchpad/zenit/rollout/js0203/`. Tutti idempotenti (controllano se il lavoro c'è già).

## Fatto
- **Prelogin Benvenuto 3052:15896** (da giro precedente): titolo, Accedi, Operazioni (4 voci, carosello), «Il tuo Pwallet» + card «Scopri il Pwallet», header Mappa · Bacheca · Cerca · Assistenza. Vettori icona fuori posto riparati.
- **Prelogin riconosciuto 3053:9706**: card «Scopri il Pwallet» 3353:29246 nascosta; **Pwallet pieno** gruppo 3360:9771:
  «Il tuo Pwallet» (i) · card **«Il tuo cashback»** 3369:9665 (Da inizio anno hai ricevuto: ****,** €, chevron) ·
  «A portata di mano» (Operazioni a sportello · Raccomandata dietro, Prenotazione · MA400 · 11 mag 2024, 10:40 · Via Roma EUR, 45 · Vai al dettaglio) ·
  «Carte di pagamento» (pila carte della versione, ****8241, Saldo disponibile ***,** €, «Inquadra QR Code per pagare») ·
  «Documenti personali» (+) pila Patente/Tessera sanitaria/Passaporto/Carta di identità Elettronica/Codice fiscale, card Postepass, «Inquadra QR Code per identificarti» ·
  «Carte fedeltà» (+) Equì/Esselunga/OVS/Tigotà. Frame e fondo giallo 3053:9707 portati a 2485.
- **Home 1C 3052:15944 / Home fondo bianco 3052:16177 / Home scrollata 2969:9369**: contenuti Zenit (giro precedente) +
  card «Il tuo Ufficio Postale preferito» → **Prenotazione · MB601 · 08 Ott 2026, 15:30 · VIA RENZO DE FELICE SNC 2 · Vai al dettaglio** (3353:28812, 3353:28978; schermata cresciuta di 24, sotto ricollocato);
  promo → **«Hai un Conto o una Evolution?»** (Scopri di più) + **«Spedisci da casa in un attimo»** (Scopri di più);
  «2 Linee Fibra»; tab «Mappe».
- **Operazioni 2969:9584**: campo «Di cosa hai bisogno?» non va più a capo (2969:9787). Voci già Zenit.
- **Bacheca 2969:9795**: tab «Messaggi» (attivo) / «Documenti e contratti» 3364:36; «Cerca in posta in arrivo» + «Seleziona» sulla stessa riga; riga «Filtra» + 7 filtri Zenit 3364:62; messaggi spostati di +81; **tab bar 3169:9730 nascosta** (Zenit non ce l'ha).
- **Patrimonio 2973:33615, Carte 2973:33799**: già Zenit (giro precedente); tab «Mappe».
- **Duo chiuso 2976:38920 / Duo aperto 2976:39189**: moduli dalla Home (giro precedente) + Carte Postepay, Mostra altro, Totale Buoni e Depositi, Linee Fibra, card appuntamento, promo online nei cloni.
- **Duo portrait 3021:51028**: Apple Bill → «Il tuo consulente · Maria Cristina Bianchi · Contatta»; Privacy nascosto; «Vedi dettaglio»; Operazioni Cerca ufficio e prenota / Richiesta passaporto / Ricarica Postepay; Carte Postepay, Totale Buoni e Depositi, Mostra altro, Linee Fibra; tab «Mappe». (Liquidità saltata: pannello a altezza fissa, come il pilota.)
- **Duo tenda 3021:51205, laptop 3021:51252**: contenuti di sistema, invariati.
- **Icona Pwallet**: istanza remota `generali/navigazione/pwallet` (outline s) in tutte le tab bar e rail (10 istanze, es. 3364:29588), colore delle sorelle, a 22 px.

## Resta (script pronto: `js0203/run_C2.js`, una chiamata)
1. Icona Pwallet alla misura delle sorelle (24 / 27,5) + tratto 0,4 px stesso colore (chiarimento del coordinatore).
2. **Ricollocare la riga Duo della SECTION**: il prelogin riconosciuto ora finisce a y 2721 e tocca le etichette Duo (2717): lo script sposta la riga Duo e allarga la SECTION, poi stampa le sovrapposizioni.
3. Verifica visiva finale (export REST di tutte le schermate).
- Facoltativo: nella pila Documenti personali Codice fiscale in primo piano con codice a barre (non fatto).

## Terza ripartenza (08/10 pomeriggio) — FATTO, 7 chiamate MCP in tutto per 02+03
Script in `rollout/c0203/js/` (run1–run4 + fix), letture/verifiche solo REST (`c0203/rest.py`, token passato da env).
- `js0203/run_C2.js` eseguito: icona Pwallet 24/27 + tratto 0,4 su tutte le tab bar/rail, vettori 03 riparati (71), Benvenuto 03 illustrazione 140 px, riga Duo ricollocata.
- **CANONE Standard** applicato: «Francesca Romana» ovunque (avatar «F»; Home 1C/fondo bianco: saluto su riga propria sotto l'header, contenuto +25/+29);
  Patrimonio Home 14.664,12 €; Il mondo Poste 12.987,89 / 1.676,23 / 12.123,88 €, ordine Conti·Carte / Telefonia·Posta e pacchi / Libretti(icona menu_book)·Risparmio (tessere scambiate);
  Operazioni Home 4ª voce «Bonifico SEPA» (glifo account_balance), prelogin 4ª voce «P2P - Invia e ricevi denaro» (swap_horiz); Duo portrait 4 voci FILL;
  promo: + Postepay Pay&Win (img promo «Hai un Conto») · Poste Vita (illustrazione Patrimonio, FIT) · PEC Postecertifica (img Spedisci) clonate a destra in Home ×3 e Duo;
  occhio doppio sul toggle «Nascondi saldo» nascosto.
- Pagina Patrimonio: «Di Francesca Romana Sallusti», 26.788,00 €, solo Liquidità 55% (Conti, Carte) e Risparmio 45%; ciambella 55/45; Libretti/Investimenti/Previdenza nascosti (frame 1105).
- Carte: 1.676,23 €, «•••• 1234». Prelogin riconosciuto: «Non sei tu?» sotto il nome (+22), carta «•••• 1234», saldi «•••,•• €» / cashback «••••,•• €», documenti «•••••••••» (scadenze nascoste, numero aggiunto al Codice fiscale).
- Bacheca 2969:9795: 17 messaggi del canone (clonate 6 righe), «Eseguito» doppio tolto (badge solo Da pagare/Verificato/Ricevuto), graffetta sui primi 5;
  titolo + «Seleziona» su una riga; tab segmentato (binario 370×40); fila chip e campo in alto nascosti; barra flottante in basso: «barra flottante · Filtra» (tondo 48) + capsula «Cerca in posta in arrivo» (314×48); frame 2192.
- Home: tab bar portata 40 px sotto il disclaimer (niente vuoto in fondo).
- ⚠ Benvenuto 3052:15896: un'altra sessione aveva rimesso «Benvenuto.» e creato il claim 3383:15181, e scritto «10,25 €» nel cashback 3369:9663: riportati a SPEC (titolo Zenit, claim nascosto, pallini).
## Resta
- Promo clonate: le immagini sono riusi della versione (nessuna immagine Pay&Win/Vita/PEC nel set).
- Nomi dei frame/etichette contengono ancora «Antonella» (nome della versione «Minimal Antonella»): non toccati.

## Secondo giro commenti (08/10) — FATTO (1 chiamata MCP, `c0203/js/c6.js`)
- Bacheca 2969:9795: righe piatte come WIP 1394:2667 — meta «Categoria • Tipo» semibold (+ «• Da pagare/Verificato/Ricevuto» nel colore del badge), ora in bold a destra + graffetta (ridotta a 18, senza cerchio) sui primi 5, anteprima regular su 2 righe a tutta larghezza, filetto fra le righe, passo 91; badge, puntini non letti e vecchie righe meta nascosti; frame 1865, barra flottante riallineata.
- Prelogin riconosciuto 3053:9706: «Ciao, / Francesca Romana» a 30 px (larghezza 271), uguale al 03.
- Home 3052:15944 e 3052:16177: avatar a x 16 centrato sulla capsula, capsula icone a margine 16 (251–386), saluto a x 16 sotto.
- Operazioni 2969:9584: icona riordina a 6 px da «Personalizza».
- Home 1C 3052:15944: la banda gialla 3052:15945 (rettangolo capovolto) era finita fuori frame (y −555) per una mia correzione precedente → transform raddrizzato, banda −23…510; card consulente con superficie/ombra delle card attività. «Le tue attività» a 33 px dal bordo della banda (ritmo dei moduli). Fondo bianco 3052:16177 e Duo già corretti, non toccati.

## Giro sera 08/10 (CANONE sera + STRUTTURA.md) — FATTO
- Home 1C, fondo bianco, scrollata, Duo chiuso/aperto: **Abilita** tolta (commento Gianluca «stato momentaneo») con ricollocamento; promo: **Pay&Dream + Fai un gesto d’amore** (cloni dei master 01, scalati 248×350, raggio della versione) **prima** delle 5 online.
- Bacheca: lista ricostruita come frame auto-layout «Lista messaggi» (17 righe piatte canone, stati in verde, graffetta sui primi 5) + **banner Pay&Dream** dopo il 4°; header Minimal invariato (uguale al 03).
- Prelogin riconosciuto: icona «Spedisci pacco» rimessa nella scatola; ticket 3D (3490:46) nella Prenotazione; CTA dentro Postepass, link esterno tolto; carte design app; cashback «12,33 €» (scritto da altri) → «••••,•• €».
- Carte: carta piatta; «•••• 1234» solo sulla carta. Duo portrait: Operazioni in testa (ordine Home).

- **Struttura (STRUTTURA.md)**: livelli nascosti cancellati (elenco in `cancellati.json`), nomi automatici ai primi 4 livelli = 0 (censimento REST), gruppi convertiti in frame (moduli e loro primi due livelli), note tolte dai nomi interni. Schermate telefono a struttura irregolare → albero canonico: schermata auto-layout verticale · `Fondale` (ABS, bloccato) · `Status bar` · `Header` · `Contenuto` (auto-layout verticale, un frame per modulo coi nomi canonici: Saluto, Operazioni, Il tuo consulente, Le tue attività, Patrimonio, Il mondo Poste, Potrebbe interessarti, Il tuo Pwallet, Tab, Lista messaggi, Ricerca + sezioni Operazioni…) · `Tab bar` / `Barra flottante` / `Home indicator` ABS. Dentro i moduli i figli restano a posizione assoluta (pixel invariati). Schermate già in auto-layout (Patrimonio, Carte, portrait, laptop, tenda) e Duo: solo pulizia, nomi, gruppi→frame.
- **Verifica**: render REST prima/dopo a scala 1, differenza 0,000 % su tutte le schermate (salvo i cambi voluti). Script: `rollout/sera/plan.py` (pianificatore da REST) + `exec.js`; diff `sera/diff.py`, render `sera/s/before|after`.
- Duo: struttura «leggera» (Fondale/Contenuto/Rail/Pannello sinistro/destro), moduli interni non riposizionati in auto-layout.
- Home scrollata: composizione «scorsa» congelata → solo pulizia/nomi/gruppi→frame, niente auto-layout di schermata.
- Commento di Gianluca «@Matteo questo?» sulla SECTION (2884:42018, 521,1724) non attribuibile a un nodo: non toccato.
- **Integrazione coordinatore (notte)**: carte disegnate a mano sostituite con cloni delle carte SVG Zenit del 04 (Postepay 3491:406 dietro, Evolution 3491:435 davanti con «•••• 1234» e «••••,•• €» sulla carta; pagina Carte: Evolution 3491:468 + Postepay 3491:499); tolto il blocco saldo esterno sotto la pila, schermata accorciata. Peanuts: nessuna Green fra le SVG Zenit → stesse due carte; pagina Carte Peanuts invariata (foto Green della versione).

## Giro notte 08/10 — commenti utente 16:44–17:27 + carte ufficiali Zenit — FATTO
Script e render in `rollout/u1008/` (lib `js/lib.js`, render prima `before/`, dopo `a1/`; diff dei cancellati `canc/diff.json`).
- **Carte = istanze della libreria Zenit · Asset App** (import per key, niente detach). Pwallet del prelogin: `Carta · Postepay` (overview postepay-standard, dietro) + `Carta · Postepay Evolution` (overview, davanti): ogni carta è un frame con l'istanza + `Saldo · mascherato` («Saldo disponibile» + «••••,•• €» Inter Semi Bold 24/17 in scala, colore originale); l'istanza annidata `.amount-*` resta a opacità 0; numero del componente «****1234». Pagina Carte: Evolution detail + Postepay standard detail con `.postepay-*` su `variant=data-hidden` e ultime cifre 1234. Carte SVG/disegnate cancellate (elenco in `cancellati.json`, chiave `giro_08_10_notte_carte_zenit`).
- **«Le tue attività» = card Prenotazione** con l'illustrazione `Illustrazione · Ticket prenotazione 3D` (immagine dell'asset 3490:46, 82×116 o in scala all'altezza della card, a destra, centrata) in Home e Duo chiuso/aperto (il portrait non ha la card).
- **Patrimonio** 2973:33615: 38.438,00 €, 4 archi e 4 categorie come sopra (1105→1313).
- **Icone**: una famiglia e un peso per set — Material Symbols Rounded **Regular**: 18 glifi Material Icons Round → Symbols Regular, **235 icone vettoriali** (chip «Operazioni a sportello»/«Prenotazione», tessere, header, tab bar, frecce, drag handle) sostituite dal glifo alla stessa scatola. Corrette a mano 3 icone del Duo portrait finite lontano dal testo (Contatta, Vedi dettaglio, Mostra altro).
- **Fondo giallo prelogin** 3053:9706: il campo giallo finisce 28 px sotto Accedi (y 370), da lì fondo bianco; +28 px di respiro sotto Accedi, schermata 2551→2579.
- **Benvenuto** 3052:15896: logo P (centrato in orizzontale, x 143,5) + titolo spostati di +31 px: centro del gruppo a y 455, cioè otticamente sopra il centro dello spazio status bar–piega (62–893, piega Pixel 8 a 402 px ≈ 893); Accedi resta sopra la piega (y ≈ 681–733); banda gialla e schermata +31. Nient’altro su questo punto.