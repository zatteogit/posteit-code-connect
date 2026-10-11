# Set 11 · Peanuts (Under 18) — SECTION 2883:38 — stato 08/10 (FATTO)
Profilo **Junior** (SPEC «Under 18»). Script `rollout/11/p1–p5` (p4/p5 inline nel log). Utente resta «Alex» (Under 18, dati della versione).
- **Prelogin 2884:9569** (2477): Operazioni Under 18 (Cerca ufficio e prenota · Ricarica Postepay · P2P - Invia e ricevi denaro · Salvadanaio, icone raster Peanuts); promo/Novità/nota/Registrati nascosti; **Pwallet pieno** (clone 04, card col vetro Peanuts; nelle pile solo la card davanti in vetro, dietro superficie piena 90%; link nel rosso Peanuts; pallini 70%).
- **Home 2884:9643** (1356): hero «Postepay Green · Spese del mese» nascosto (niente Patrimonio); Operazioni Under 18 (voce «Wallet» tolta); **Le tue attività**: Prenotazione MB601 + Abilita (carosello); **Il mondo Poste**: Libretti 240,00 € · Risparmio 0,00 € «Totale Buoni e Depositi» · Carte Postepay 132,40 € · Posta e pacchi «1 · Spedizione in corso» + Nascondi saldo; **Potrebbe interessarti**: Piccoli passi per risparmiare · A scuola di economia (Scopri di più); disclaimer sotto; niente consulente.
- **Duo chiuso/aperto**: contenuto rifatto come copia scalata della Home (gruppo «contenuto Home Under 18…»); pannello sinistro Il mondo Poste a 4 righe. **Portrait**: saluto, Operazioni, poi riga «Le tue attività | Il mondo Poste».
- **Operazioni**: Personalizza (bottone allargato), Di cosa hai bisogno?, Bonifico / Postagiro permanenti.
- **Bacheca 2885:24675** (1678): Bacheca + Seleziona, tab segmentato (chip rosso attivo), 17 messaggi canone in righe piatte con filetto, promo e filtri nascosti, barra flottante Filtra + «Cerca in posta in arrivo».
- **Carte**: •••• 1234, Vai al dettaglio; operazioni Ricarica Postepay · P2P - Invia e ricevi denaro · Ricarica telefonica; movimento «P2P - Invia denaro».
- **Pwallet** remoto in 4 tab bar, 2 rail Duo, tab bar portrait (raster originale a opacità 0 come spaziatore).
- SECTION 3984 alta, riga Duo +257.
## Resta / dubbi
- Pagina Patrimonio Peanuts lasciata com'è (Under 18 «niente Patrimonio» vale per la Home; la pagina resta per decisione utente).
- Risparmio 0,00 € è un dato scelto per coerenza con la pagina Patrimonio (372,40 = 132,40 + 240,00).
- «Hai ancora molto da scoprire» non aggiunto ai Duo Peanuts (la Home Under 18 Zenit non lo ha).
- Fondale Glass allargato non applicato (nessun nodo fondale dedicato; il carosello sborda solo di 8 px).

## Giro sera 08/10 (CANONE sera + STRUTTURA.md + RICETTA_VETRO) — FATTO
- Bacheca **ricostruita** nella famiglia Glass: header Titolo + Seleziona + capsula ⋯/× (clone Rosa 2884:3359), tab a chip (Messaggi attivo rosso Peanuts), **17 card-messaggio in vetro** (fill bianco 75 %, filo di luce bianco 65 % INSIDE, GLASS Apple), testi canone (niente più «Eseguito pagamento…»), **banner Pay&Dream** dopo il 4°; barra flottante e home indicator in fondo (frame 1958).
- Home e Duo: **Abilita** tolta. Promo restano quelle Under 18 (niente Pay&Dream/Fai un gesto: profilo Junior).
- Prelogin Pwallet: ticket 3D, CTA dentro Postepass (link esterno tolto), carte design app (Postepay Green •••• 1234 davanti, Postepay dietro), pallini «••••,•• €».
- Carte: «•••• 1234» non più ripetuto sotto la carta (la carta resta l’immagine Postepay Green della versione).
- **Vetro**: su 104 livelli «Fill + Shadow» spenti i 3 DROP_SHADOW LINEAR_BURN a raggio 0 (il filo scuro) e aggiunto filo di luce bianco 60 % INSIDE.

- **Struttura (STRUTTURA.md)**: livelli nascosti cancellati (elenco in `cancellati.json`), nomi automatici ai primi 4 livelli = 0 (censimento REST), gruppi convertiti in frame (moduli e loro primi due livelli), note tolte dai nomi interni. Schermate telefono a struttura irregolare → albero canonico: schermata auto-layout verticale · `Fondale` (ABS, bloccato) · `Status bar` · `Header` · `Contenuto` (auto-layout verticale, un frame per modulo coi nomi canonici: Saluto, Operazioni, Il tuo consulente, Le tue attività, Patrimonio, Il mondo Poste, Potrebbe interessarti, Il tuo Pwallet, Tab, Lista messaggi, Ricerca + sezioni Operazioni…) · `Tab bar` / `Barra flottante` / `Home indicator` ABS. Dentro i moduli i figli restano a posizione assoluta (pixel invariati). Schermate già in auto-layout (Patrimonio, Carte, portrait, laptop, tenda) e Duo: solo pulizia, nomi, gruppi→frame.
- **Verifica**: render REST prima/dopo a scala 1, differenza 0,000 % su tutte le schermate (salvo i cambi voluti). Script: `rollout/sera/plan.py` (pianificatore da REST) + `exec.js`; diff `sera/diff.py`, render `sera/s/before|after`.
- Duo: struttura «leggera» (Fondale/Contenuto/Rail/Pannello sinistro/destro), moduli interni non riposizionati in auto-layout.
- SECTION: riga Duo spostata di +127 (il prelogin la toccava).
- **Integrazione coordinatore (notte)**: carte disegnate a mano sostituite con cloni delle carte SVG Zenit del 04 (Postepay 3491:406 dietro, Evolution 3491:435 davanti con «•••• 1234» e «••••,•• €» sulla carta; pagina Carte: Evolution 3491:468 + Postepay 3491:499); tolto il blocco saldo esterno sotto la pila, schermata accorciata. Peanuts: nessuna Green fra le SVG Zenit → stesse due carte; pagina Carte Peanuts invariata (foto Green della versione).

## Giro notte 08/10 — commenti utente 16:44–17:27 + carte ufficiali Zenit — FATTO
Script e render in `rollout/u1008/` (lib `js/lib.js`, render prima `before/`, dopo `a1/`; diff dei cancellati `canc/diff.json`).
- **Carte = istanze della libreria Zenit · Asset App** (import per key, niente detach). Pwallet del prelogin: `Carta · Postepay` (overview postepay-standard, dietro) + `Carta · Postepay Green` (overview, davanti): ogni carta è un frame con l'istanza + `Saldo · mascherato` («Saldo disponibile» + «••••,•• €» Inter Semi Bold 24/17 in scala, colore originale); l'istanza annidata `.amount-*` resta a opacità 0; numero del componente «****1234». Pagina Carte: Postepay Green detail (al posto della foto) con `.postepay-*` su `variant=data-hidden` e ultime cifre 1234. Carte SVG/disegnate cancellate (elenco in `cancellati.json`, chiave `giro_08_10_notte_carte_zenit`).
- **«Le tue attività» = card Prenotazione** con l'illustrazione `Illustrazione · Ticket prenotazione 3D` (immagine dell'asset 3490:46, 82×116 o in scala all'altezza della card, a destra, centrata) in Home e Duo chiuso/aperto e Duo portrait (nuvola decorativa tolta dalla card). Ticket del prelogin aggiornato all’immagine attuale dell’asset.
- Patrimonio Peanuts invariato (Under 18: Liquidità/Risparmio soli).
- **Icone**: una famiglia e un peso per set — Material Symbols Rounded **Regular**: 5 glifi Material Icons Round → Symbols Regular; le icone raster Peanuts (famiglia uniforme) restano.
