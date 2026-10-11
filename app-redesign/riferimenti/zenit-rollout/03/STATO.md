# Set 03 · Minimal scura — SECTION 2885:48246 — stato al 08/10 (quota MCP esaurita)

Script in `scratchpad/zenit/rollout/js0203/`. Tutti idempotenti.

## Fatto
- **Prelogin riconosciuto 2969:29930** (era «copertina spenta» con promo): promo 2969:32470 e «Registrati» 2969:30002 nascosti;
  **Operazioni** 3381:9699 (Cerca ufficio e prenota · Spedisci pacco · Operazioni a sportello, carosello); header con Mappa;
  **Pwallet pieno** 3381:9963 con card «Il tuo cashback» 3381:9969 e le quattro sezioni (stessa struttura del 02, stile scuro). Frame 2476.
- **Prelogin Benvenuto 3007:8265**: «Benvenuto.» → «Benvenuto in Poste Italiane»; claim 3007:8311, «Non hai un account? Registrati» 3007:8300/3007:8276, «Senza accedere» 3007:8313 nascosti;
  Operazioni 3380:706 + «Il tuo Pwallet» + card «Scopri il Pwallet» 3380:755; header con Mappa. Frame 1090.
- **Home 2969:30044**: Apple Bill → «Il tuo consulente» (sotto Operazioni); Operazioni Cerca ufficio e prenota / Richiesta passaporto / Ricarica Postepay;
  «Le tue attività» con card appuntamento **Prenotazione · MB601 · 08 Ott 2026, 15:30 · VIA RENZO DE FELICE SNC 2** (3377:52) + «Abilita il tuo Conto o la tua Carta»;
  Patrimonio con «Liquidità», «Vedi dettaglio», «Nascondi saldo» accanto a «Il mondo Poste»; Carte Postepay, Linee Fibra, Totale Buoni e Depositi, Mostra altro;
  promo «Hai un Conto o una Evolution?» + «Spedisci da casa in un attimo»; fondo nero 2969:30045 riallineato. Frame 2604.
- **Operazioni 2969:30288**: «Personalizza», «Di cosa hai bisogno?». Voci già Zenit.
- **Bacheca 2969:30528**: «Bacheca» (senza 99+), tab Messaggi/Documenti e contratti 3377:123, ricerca «Cerca in posta in arrivo» + «Seleziona», Filtra + filtri 3377:149; tab bar 3170:9718 e vecchia barra 2969:30723 nascoste. Viewport 870 invariato.
- **Patrimonio 2975:12827**: Nascondi saldo; ciambella/legenda Liquidità 73 · Risparmio 6 · Investimenti 19 · Previdenza 2; Conti; Totale Buoni e Depositi; Totale polizze vita e altri investimenti; Previdenza/Totale previdenza; «Andamento del portafoglio» + riga-link «Analisi dei rendimenti ›».
- **Carte 2975:13015**: «Vai al dettaglio» (Dettagli 2975:13047 nascosto).
- **Duo chiuso 2976:39675 / Duo aperto 2976:39964**: contenuti dalla Home finita (gruppi 3380:343, 3380:628); pannello sinistro Carte Postepay / Mostra altro / Totale Buoni e Depositi / Linee Fibra.
- **Duo portrait 3009:37476**: come il 02 (consulente, Vedi dettaglio, Privacy nascosto, 3 voci Zenit, Il mondo Poste corretto, tab «Mappe»).
- **Tenda 3010:14045, laptop 3016:8298**: invariati (contenuti di sistema).

## Resta (script pronto: `js0203/run_C2.js`, una chiamata)
1. **Icona Pwallet** nelle tab bar e rail del 03 (ancora `account_balance_wallet`): istanza remota outline alla misura delle sorelle + tratto 0,4 px.
2. Card «Scopri il Pwallet» del Benvenuto: illustrazione troppo grande sopra il testo → 140 px, dietro al testo (nello script).
3. Riparazione vettori icona fuori dalla propria scatola nei frame del 03 (nello script).
4. **Ricollocare la riga Duo della SECTION**: la Home (fino a y 2840) e il prelogin riconosciuto (2712) ora sovrappongono titolo ed etichette Duo (2583/2663). Lo script sposta la riga e allarga la SECTION.
5. Cosmetico: nella Home lo stacco fra card consulente e «Le tue attività» è ~70 px (eredità dello script del 02 bianco).

## Terza ripartenza (08/10 pomeriggio) — FATTO (vedi 02/STATO.md, stessi script `c0203/js/`)
- run_C2: icona Pwallet remota nelle 9 tab bar/rail del 03, illustrazione Benvenuto 172×140 dietro al testo, 71 vettori riparati, riga Duo ricollocata.
- CANONE Standard come il 02 (Francesca Romana, importi, ordine Il mondo Poste + Libretti con icona, Bonifico SEPA / P2P, 5 promo, Patrimonio 55/45, Carte •••• 1234, pallini, documenti).
- Home 2969:30044: stacco consulente → «Le tue attività» riportato al ritmo dei moduli (−37), anche nei Duo chiuso/aperto (−35); tab bar sotto il disclaimer (frame 2387).
- Bacheca 2969:30528 a tutta lunghezza (2192, era 870), stesso layout rivisto del 02; sfumatura nera 2969:30722 spostata in fondo sotto la barra flottante.
- SECTION 3984×4051, riga Duo a +80 dalla riga 1, nessuna sovrapposizione (anche a livello di page).

## Secondo giro commenti (08/10) — FATTO (stessa chiamata del 02)
- Bacheca 2969:30528: righe piatte come WIP 1394:2063 (stati nel verde chiaro del badge), frame 1865, sfumatura e barra flottante in fondo.
- Prelogin 2969:29930: nome a 30 px su una riga. Operazioni 2969:30288: icona riordina non più sovrapposta (icona + 6 px + testo).
- Benvenuto e Duo: nomi e titoli già su una riga, invariati.

## Giro sera 08/10 (CANONE sera + STRUTTURA.md) — FATTO
- Come il 02 (stessa famiglia Minimal): Abilita tolta in Home e Duo; Pay&Dream + Fai un gesto d’amore prima delle 5 promo; Bacheca «Lista messaggi» + banner scuro (WIP 1394:2965); prelogin: icona Spedisci pacco, ticket 3D, CTA Postepass, carte design app, pallini; Carte senza «•••• 1234» ripetuto; Duo portrait con Operazioni in testa.
- Operazioni: la sfumatura sotto la tab bar era dentro il gruppo della ricerca → estratta come livello ABS sopra il contenuto.

- **Struttura (STRUTTURA.md)**: livelli nascosti cancellati (elenco in `cancellati.json`), nomi automatici ai primi 4 livelli = 0 (censimento REST), gruppi convertiti in frame (moduli e loro primi due livelli), note tolte dai nomi interni. Schermate telefono a struttura irregolare → albero canonico: schermata auto-layout verticale · `Fondale` (ABS, bloccato) · `Status bar` · `Header` · `Contenuto` (auto-layout verticale, un frame per modulo coi nomi canonici: Saluto, Operazioni, Il tuo consulente, Le tue attività, Patrimonio, Il mondo Poste, Potrebbe interessarti, Il tuo Pwallet, Tab, Lista messaggi, Ricerca + sezioni Operazioni…) · `Tab bar` / `Barra flottante` / `Home indicator` ABS. Dentro i moduli i figli restano a posizione assoluta (pixel invariati). Schermate già in auto-layout (Patrimonio, Carte, portrait, laptop, tenda) e Duo: solo pulizia, nomi, gruppi→frame.
- **Verifica**: render REST prima/dopo a scala 1, differenza 0,000 % su tutte le schermate (salvo i cambi voluti). Script: `rollout/sera/plan.py` (pianificatore da REST) + `exec.js`; diff `sera/diff.py`, render `sera/s/before|after`.
- Duo: struttura «leggera» (Fondale/Contenuto/Rail/Pannello sinistro/destro), moduli interni non riposizionati in auto-layout.
- **Integrazione coordinatore (notte)**: carte disegnate a mano sostituite con cloni delle carte SVG Zenit del 04 (Postepay 3491:406 dietro, Evolution 3491:435 davanti con «•••• 1234» e «••••,•• €» sulla carta; pagina Carte: Evolution 3491:468 + Postepay 3491:499); tolto il blocco saldo esterno sotto la pila, schermata accorciata. Peanuts: nessuna Green fra le SVG Zenit → stesse due carte; pagina Carte Peanuts invariata (foto Green della versione).

## Giro notte 08/10 — commenti utente 16:44–17:27 + carte ufficiali Zenit — FATTO
Script e render in `rollout/u1008/` (lib `js/lib.js`, render prima `before/`, dopo `a1/`; diff dei cancellati `canc/diff.json`).
- **Carte = istanze della libreria Zenit · Asset App** (import per key, niente detach). Pwallet del prelogin: `Carta · Postepay` (overview postepay-standard, dietro) + `Carta · Postepay Evolution` (overview, davanti): ogni carta è un frame con l'istanza + `Saldo · mascherato` («Saldo disponibile» + «••••,•• €» Inter Semi Bold 24/17 in scala, colore originale); l'istanza annidata `.amount-*` resta a opacità 0; numero del componente «****1234». Pagina Carte: Evolution detail + Postepay standard detail con `.postepay-*` su `variant=data-hidden` e ultime cifre 1234. Carte SVG/disegnate cancellate (elenco in `cancellati.json`, chiave `giro_08_10_notte_carte_zenit`).
- **«Le tue attività» = card Prenotazione** con l'illustrazione `Illustrazione · Ticket prenotazione 3D` (immagine dell'asset 3490:46, 82×116 o in scala all'altezza della card, a destra, centrata) in Home e Duo chiuso/aperto (il portrait non ha la card).
- **Patrimonio** 2975:12827: 38.438,00 €, 4 archi e 4 categorie (1105→1313).
- **Icone**: una famiglia e un peso per set — Material Symbols Rounded **Regular**: 18 glifi → Symbols Regular, 191 icone vettoriali sostituite dal glifo.
- **Benvenuto** 3007:8265 (stessa logica del 02): logo + titolo +101 px, centro del gruppo a y 455; Accedi sopra la piega; copertina scura e schermata +101 (1090→1191).