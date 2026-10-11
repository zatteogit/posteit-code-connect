# Set 09 · Glass · Giallo iridescente (SECTION 2883:34) — stato al 08/10 (stop per quota MCP)

**Nessuna scrittura fatta da questo giro** (quota use_figma esaurita). Censimento via REST in `../08/_full.json`;
screenshot «before» di tutte le schermate in questa cartella. Struttura **identica al 08** (stessi layer, id
spostati di +~1750): vale lo stesso piano di `../08/STATO.md`; script pronti in `../08/run_ops_0809.js` e
`../08/run_pwicon_0809.js` (contengono già gli id del 09).

## Già fatto
- Operazioni 2884:4819: sezioni Zenit complete e in ordine (3093:29338…3093:29526), «Inquadra QR Code».
- «Mappe» in tab bar su Home, Operazioni, Bacheca, Patrimonio, Carte, Duo portrait.

## Da fare (id del 09)
1. **Prelogin 2884:4488** (riconosciuto, «Ciao / Marina», composizione centrata): «Senza accedere puoi» 2887:32698 →
   «Operazioni», 4 bottoni tondi (glifi 2887:32702/08/14/20, label 2887:32705/11/17/23) → voci Zenit; card Novità
   Poste Plus (testi 2884:4544–4547) → nascosta + Pwallet pieno; «Registrati» 2887:32725 e nota 2887:32724 nascosti;
   crescita frame + riordino SECTION.
2. **Home 2884:4555**: come 08 (saluto «Ciao, Marina» resta). Card ricorrente (3032:10155, 2884:4598/4599) →
   consulente; operazioni 2884:4611/16/21/26 (glifi 2884:4610/15/20/25); Patrimonio 2884:4629…4640, privacy
   3032:10157/58; mondo Poste 3032:10162/63, «linee fibra» 2884:4672, «totale buoni» 2884:4696; attività UP
   2884:4715/4718/3032:10170 → Prenotazione MB601 + clone Abilita; Per te 2884:4722 → Potrebbe interessarti, promo
   online (Pay&Dream 2884:4733 → Pay&Win). Tab bar: icona Pwallet.
3. **Operazioni 2884:4819**: `run_ops_0809.js` (Modifica I2884:4928;5432:23127;5426:2011, campo 2884:4840, Novità
   2884:4857) + icona Pwallet.
4. **Bacheca 2884:4941**: «Filtri» 2884:4969 → «Filtra», chip Zenit, campo 2884:4963 → «Cerca in posta in arrivo» +
   «Seleziona» + tab Messaggi/Documenti e contratti, promo Pay&Dream 2884:5042 nascosta.
5. **Patrimonio 2884:5127**: «Mostra dettagli» 2884:5173 → «Nascondi saldo», righe e modulo «Andamento del
   portafoglio» come 08.
6. **Carte 2884:5301**: «Vai al dettaglio» come 08.
7. **Duo chiuso 2884:5418 / aperto 2884:5657 / portrait 3024:9584 / laptop 3024:28627 / Demo 2884:43578**: come 08.
8. Riordino SECTION 2883:34.

## Decisioni del coordinatore sui dubbi (08/10)
- Bacheca: la bottom bar esistente si **nasconde** (come 02/03 e Zenit).
- «Bolletino» → «Bollettino» (refuso, corretto anche sul 04 e sul 10).
- Patrimonio: si **aggiungono** Investimenti e Previdenza (SPEC: categorie Liquidità · Risparmio · Investimenti ·
  Previdenza; commento utente «schermate a tutta lunghezza»), clonando le righe esistenti.

## Giro 08/10 sera (agente a0710) — FATTO (canone Standard = 04)
- Come 08 (stesse funzioni). Prelogin 2884:4488: «Ciao, / Francesca Romana», 4 bottoni tondi con le voci Zenit,
  Pwallet pieno 3405:9855, frame 2403. Home 2884:4555: Ciao, Francesca Romana + moduli canone.
- Duo chiuso 2884:5418 e aperto 2884:5657 (struttura a lista SF Symbols, diversa dalla 08): trasformati con funzione
  dedicata; il Patrimonio resta «protagonista» in testa (è l'impianto grafico della versione), con 14.664,12 € e
  «Valore totale»; promo «Personalizza le consegne» nascosta. Portrait 3024:9584 come 08.
- Bacheca 2884:4941 lista 04 + layout rivisto. SECTION 2883:34: riga Duo +45, altezza 3950.
- (decisioni coordinatore) Duo chiuso/aperto: il blocco Patrimonio è stato spostato nella lista al posto del canone
  (Operazioni · consulente · attività · Patrimonio · mondo Poste · promo), grafica a lista invariata. Portrait: saluto
  su una riga. Pallini ≥28 px al 70%.
- (commenti utente, secondo giro) Bacheca a righe piatte come WIP 1394:2667/2063 (niente card/vetro, filetto 1 px in
  basso, padding 16, gap 16; scura su 07/10, chiara su 08/09). Prelogin: nelle pile «A portata di mano» e «Documenti
  personali» solo la card davanti resta vetro, quelle dietro superficie piena 94% + filo di luce in alto, senza blur.
  Header Home e «Personalizza» controllati: ok. Duo aperto: «Nascondi saldo» del pannello sinistro aveva fill a
  opacità 0 (anche sul 07 e sul 08): reso visibile.
- Nome prelogin 09 su una riga (48→39 px), blocchi sotto risaliti di 48 px.

## Giro 08/10 notte (agente sera0710) — FATTO
- Carte: istanze dei componenti ufficiali Zenit Asset App importati per key — nelle pile del Pwallet Postepay standard (6f16d99b…) dietro ed Evolution (255f6830…) davanti; nella pagina Carte i detail attivi (Evolution 5cb85a0c…, Postepay 99d14b12…). Carte vecchie cancellate. Limite: i componenti non hanno testi modificabili (scritte vettoriali), quindi la Evolution di overview mostra «500,00 €» e «****1234» e il detail «9876/5876»: la privacy «••••,•• €» non si può applicare dentro la carta. Tolta la riga saldo duplicata sotto la pila.
- Ticket 3D (asset 3490:46, immagine chiara/scura per versione) in tutte le card Prenotazione: prelogin, Home, Duo chiuso, Duo aperto.
- Pagina Carte: niente «•••• 1234» ripetuto.
- Passata strutturale (STRUTTURA.md) su telefono e Duo (chiuso, aperto, portrait): livelli nascosti cancellati (elenco in cancellati.json), radice auto-layout VERTICAL con Fondale ABS bloccato + Contenuto + overlay ABS, nomi italiani dei moduli; render REST prima/dopo: differenze 0–0,9% (antialias). Non ristrutturati: Duo laptop e Demo (fuori perimetro schermate).
- Ricetta vetro (RICETTA_VETRO.md): fili LINEAR_BURN a blur 0 spenti (visible=false) e filo di luce INSIDE 1 px sul Fill + Shadow; card messaggi della Bacheca con GLASS Apple (0,7/30/0,2/0,2/0,25/0°/frost 6). Il frost 16 delle card esistenti è lasciato com’è, come sui set 04–06.
- SECTION riordinata: titolo riga Duo a +120 dal telefono più alto, etichette allineate, guide piega a +475, nessuna sovrapposizione, altezza = fondo + 80.
- Bacheca 2884:4941 portata da righe a card (fill 74%, stroke 65%, GLASS Apple), banner Pay&Dream dopo il 4°. Patrimonio Standard a 4 categorie come 08.
- Tessera «Posta e pacchi» Home 2884:4673 e Duo portrait 3024:9804 allineate al vetro delle sorelle.
- Il 09 non aveva fili LINEAR_BURN: nessun filo spento né aggiunto. Fondo giallo del prelogin: la versione è gialla a tutta pagina, la regola «finisce dopo Accedi» non si applica senza cambiare la versione (dubbio aperto). SECTION 2883:34 alta 4012.
- (coordinatore, privacy carte Zenit) Detail della pagina Carte: `.postepay-<tipo>` già su `variant=data-hidden`. Overview nella pila: istanza annidata `.amount-dark/.amount-light` portata a opacità 0 (nasconderla con visible=false faceva collassare la riga e spostava il logo Mastercard), sopra il testo «••••,•• €» (24/17, colore originale) e «Saldo disponibile»; carta + testi in un frame `Carta · Postepay` / `Carta · Postepay Evolution`. Nessun detach.
- (coordinatore) Patrimonio 09: archi e pallini con la sequenza dell'08 resa leggibile sul giallo — Liquidità #0047BB (6,5:1), Risparmio #5C7387 (4,0:1), Investimenti #8A6A00 (4,1:1, era #EEDC00 a 1,1:1), Previdenza #00857A (3,7:1). Fondo giallo del prelogin e lista del Duo 09 lasciati: identità della versione.
