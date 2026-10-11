# Set 08 · Glass · Rosa iridescente (SECTION 2883:33) — stato al 08/10 (stop per quota MCP)

**Nessuna scrittura fatta da questo giro**: la quota use_figma è finita prima della prima scrittura. Censimento fatto
via REST (letture) su `_full.json` (dump completo delle SECTION 2883:33 e 2883:34). Screenshot «before» di tutte le
schermate in questa cartella (`before_*.png`, export REST scala 1).

Struttura: **gemella del 05 Glass scura** (stessi nomi di layer: Inner Section → Card / Search Section / Section…,
tab bar istanza `Separate Search`/`SeparateSearch`, Duo con rail verticale «voce · …»). Il 05 Home già fatto
(2884:1147) è il modello più vicino: ordine moduli e card consulente/attività/Abilita sono già risolti lì.
Script pronti (NON eseguiti, sintassi verificata): `08/run_ops_0809.js`, `08/run_pwicon_0809.js` (valgono per 08 e 09).

## Già fatto (da giri precedenti)
- Operazioni 2884:3099: sezioni Zenit complete e in ordine (salvate 3093:29061 → Ricarica → Vieni in UP → Invia
  denaro → Paga 3093:29139 → Spedisci e traccia 3093:29202 → Gestisci ricorrenti 3093:29249), «Inquadra QR Code».
- Tab bar: «Mappe» già presente su Home, Operazioni, Patrimonio, Carte, Duo portrait (rail Duo: «voce · Mappe»).

## Da fare, per schermata
1. **Prelogin 2884:2807** (riconosciuto, «Ciao, Francesca Romana»): titolo «Senza accedere puoi» 2886:59554 →
   «Operazioni»; griglia 2886:59555 → 4 voci Zenit (Cerca ufficio e prenota / Spedisci pacco / Operazioni a sportello /
   P2P - Invia e ricevi denaro; glifi location_on, inventory_2, storefront, swap_horiz); card Novità Poste Plus
   2884:2845 → nascosta e sostituita da Pwallet PIENO (cashback → A portata di mano → Carte di pagamento → Documenti
   personali + Postepass → Carte fedeltà): script modello `js56/pwallet.js` / `w0710/pwallet.js`, card sorgente
   2884:2845 (vetro bianco). Nascondere «Non hai un account? Registrati» 2886:59577; tenere la nota promo solo se resta
   una promo (no → nascondere 2886:59576). Frame cresce: allungare 2884:2807 e spostare Home Indicator 2884:2857;
   ricollocare la riga Duo (y 2666+) e allungare la SECTION.
2. **Home 2884:2861** (Inner Section 2884:2867, figli: Card 2884:2868 · Operazioni 2884:2880 · Patrimonio 2884:2907 ·
   Il mondo Poste 2884:2923 · Le tue attività 2884:2985 · Per te 2884:3000): come 05 → ordine Operazioni, consulente
   (Card 2884:2868: badge «Il tuo consulente» glifo person, titolo «Maria Cristina Bianchi», info nascosta, CTA
   «Contatta»), Le tue attività, Patrimonio, Il mondo Poste, Potrebbe interessarti. Operazioni voci
   2884:2891/2896/2901/2906 → Cerca ufficio e prenota / Richiesta passaporto / Ricarica Postepay / Bonifico SEPA
   (glifi location_on, badge, credit_card, account_balance). Attività: card UP → **Prenotazione · MB601 · 08 Ott 2026,
   15:30 · VIA RENZO DE FELICE SNC 2 · Vai al dettaglio →** (regola nuova) + card clonata «Abilita il tuo Conto o la tua
   Carta» / «Per utilizzare tutti i servizi offerti dall’app» / «Abilita ora». Patrimonio: «Liquidità» sopra
   l’importo, «valore totale» 2884:2920 → «Valore totale», Privacy 3032:10078/79 nascosto. Mondo Poste: Privacy
   3032:10083/84 → «Nascondi saldo» (visibility_off), «saldo disponibile» → «Saldo disponibile», «Posta e Pacchi» →
   «Posta e pacchi», «linee fibra» 2884:2952 → «Linee Fibra», «totale buoni» → «Totale Buoni e Depositi». Per te
   2884:3002 → «Potrebbe interessarti», promo online nell’ordine (Hai un Conto o una Evolution? · Spedisci da casa in
   un attimo · Postepay Pay&Win [dalla Pay&Dream 2884:3013] · Poste Vita · PEC Postecertifica), badge Concorso /
   Consenso nascosti. Tab bar: icona Pwallet remota (script run_pwicon).
3. **Operazioni 2884:3099**: `run_ops_0809.js` (Modifica I2884:3195;5432:23127;5426:2011 → Personalizza; campo
   2884:3107 → «Di cosa hai bisogno?»; badge Novità 2884:3124 nascosto) + icona Pwallet.
4. **Bacheca 2884:3208** (Inner Section 2884:3210, top 2884:3354, bottom bar `2905:22697`): «Filtri» 2884:3223 →
   «Filtra», chip nell’ordine Zenit (Autorizzazioni · Pagamenti · Promemoria · Novità e offerte · Comunicazioni
   contrattuali · Prodotti · Periodo), campo «Cerca in bacheca» 2884:3217 → «Cerca in posta in arrivo» + link
   «Seleziona» + tab «Messaggi / Documenti e contratti» (modello `js2/bach_tabs.js`), promo Pay&Dream 2884:3299
   nascosta, «Bolletino» 2884:3346 è un refuso del dato (lasciare o correggere in «Bollettino»: da decidere).
   Bacheca ha una bottom bar 2905:22697: in Zenit non c’è tab bar → valutare con il coordinatore (non aggiungere,
   ma qui c’è già).
5. **Patrimonio 2884:3387**: «Mostra dettagli» 2884:3412 → «Nascondi saldo»; righe «Conti BancoPosta» 2884:3454 →
   «Conti», «Portafoglio Buoni» 2884:3476 → «Totale Buoni e Depositi»; modulo «Operazioni in corso» 2884:3514… →
   «Andamento del portafoglio» · «Visualizza il rendimento generale dei tuoi prodotti di Risparmio e Investimenti.» ·
   riga-link «Analisi dei rendimenti» (come 04); categorie Investimenti/Previdenza: assenti nella versione (non
   aggiungere se non c’è struttura). Icona Pwallet.
6. **Carte 2884:3546**: «Gestisci»/«Dettagli» 2884:3569/3571 → un solo «Vai al dettaglio» (nascondere il secondo);
   movimento «Cashback del mese accreditato» è un movimento → resta. Icona Pwallet.
7. **Duo chiuso 2884:3654 / Duo aperto 2884:3895 / Duo portrait 3022:51095 / laptop 3022:51414 / Demo 2884:43573**:
   stesse sostituzioni della Home (consulente, operazioni, attività con Prenotazione MB601 + Abilita, Patrimonio
   «Liquidità», mondo Poste, Potrebbe interessarti); rail «voce · Pwallet» 2884:3881 / 2884:4194 → icona remota.
   Portrait: verificare il pannello a altezza fissa prima di aggiungere «Liquidità».
8. Riordino SECTION 2883:33 dopo la crescita del prelogin (e eventualmente Bacheca/Home).

## Decisioni del coordinatore sui dubbi (08/10)
- Bacheca: la bottom bar esistente si **nasconde** (come 02/03 e Zenit).
- «Bolletino» → «Bollettino» (refuso, corretto anche sul 04 e sul 10).
- Patrimonio: si **aggiungono** Investimenti e Previdenza (SPEC: categorie Liquidità · Risparmio · Investimenti ·
  Previdenza; commento utente «schermate a tutta lunghezza»), clonando le righe esistenti.

## Giro 08/10 sera (agente a0710) — FATTO (canone Standard = 04, CANONE.md)
- Prelogin 2884:2807: «Operazioni» con le 4 voci Zenit nella griglia 2×2; Pwallet pieno 3400:9811 (cashback,
  A portata di mano, Carte di pagamento •••• 1234, Documenti + Postepass, Carte fedeltà), card Novità/Registrati/nota
  nascoste; frame 874→2381. Non fatto: icona Mappa nell'header (la capsula ha 3 posti).
- Home 2884:2861: ordine Operazioni · consulente · Le tue attività (Prenotazione MB601 + Abilita) · Patrimonio
  (Liquidità 14.664,12 €) · Il mondo Poste · Potrebbe interessarti (5 promo online, Pay&Dream→Pay&Win), privacy
  nascosta, «Nascondi saldo», vocabolario Zenit; tab bar e Duo con icona Pwallet remota 24 px + tratto 0,4.
- Operazioni: Personalizza (bottone allargato), «Di cosa hai bisogno?», badge Novità nascosto.
- Bacheca 2884:3208: lista messaggi del 04 (17), layout rivisto, Conferma Postagiro e promo nascoste, Bollettino.
- Patrimonio: Nascondi saldo, Conti, Totale Buoni e Depositi, «Andamento del portafoglio» + riga «Analisi dei
  rendimenti». Carte: «Vai al dettaglio», •••• 1234.
- Duo chiuso/aperto/portrait: stessi contenuti della Home (portrait senza attività/promo, come la versione).
- SECTION 2883:33: riga Duo +23, altezza 3928.
- (decisioni coordinatore) Header prelogin: icona Mappa aggiunta (Icon · Mappa, capsula 160→216). Pallini ≥28 px al 70%.
- (commenti utente, secondo giro) Bacheca a righe piatte come WIP 1394:2667/2063 (niente card/vetro, filetto 1 px in
  basso, padding 16, gap 16; scura su 07/10, chiara su 08/09). Prelogin: nelle pile «A portata di mano» e «Documenti
  personali» solo la card davanti resta vetro, quelle dietro superficie piena 94% + filo di luce in alto, senza blur.
  Header Home e «Personalizza» controllati: ok. Duo aperto: «Nascondi saldo» del pannello sinistro aveva fill a
  opacità 0 (anche sul 07 e sul 08): reso visibile.

## Giro 08/10 notte (agente sera0710) — FATTO
- Carte: istanze dei componenti ufficiali Zenit Asset App importati per key — nelle pile del Pwallet Postepay standard (6f16d99b…) dietro ed Evolution (255f6830…) davanti; nella pagina Carte i detail attivi (Evolution 5cb85a0c…, Postepay 99d14b12…). Carte vecchie cancellate. Limite: i componenti non hanno testi modificabili (scritte vettoriali), quindi la Evolution di overview mostra «500,00 €» e «****1234» e il detail «9876/5876»: la privacy «••••,•• €» non si può applicare dentro la carta. Tolta la riga saldo duplicata sotto la pila.
- Ticket 3D (asset 3490:46, immagine chiara/scura per versione) in tutte le card Prenotazione: prelogin, Home, Duo chiuso, Duo aperto.
- Pagina Carte: niente «•••• 1234» ripetuto.
- Passata strutturale (STRUTTURA.md) su telefono e Duo (chiuso, aperto, portrait): livelli nascosti cancellati (elenco in cancellati.json), radice auto-layout VERTICAL con Fondale ABS bloccato + Contenuto + overlay ABS, nomi italiani dei moduli; render REST prima/dopo: differenze 0–0,9% (antialias). Non ristrutturati: Duo laptop e Demo (fuori perimetro schermate).
- Ricetta vetro (RICETTA_VETRO.md): fili LINEAR_BURN a blur 0 spenti (visible=false) e filo di luce INSIDE 1 px sul Fill + Shadow; card messaggi della Bacheca con GLASS Apple (0,7/30/0,2/0,2/0,25/0°/frost 6). Il frost 16 delle card esistenti è lasciato com’è, come sui set 04–06.
- SECTION riordinata: titolo riga Duo a +120 dal telefono più alto, etichette allineate, guide piega a +475, nessuna sovrapposizione, altezza = fondo + 80.
- Bacheca 2884:3208 a card (fill 75%, stroke 65%), banner Pay&Dream dopo il 4°. Patrimonio Standard a 4 categorie (38.438,00 €: Liquidità 38% 14.664,12 · Risparmio 32% 12.123,88 · Investimenti 22% 8.450,00 · Previdenza 8% 3.200,00), ciambella a 4 archi.
- Tessera «Posta e pacchi» della Home (2884:2953) e del Duo portrait (3022:51313) era bianca piena: ora vetro come le sorelle.
- Fili spenti 150, fili di luce 150 (60%). SECTION 2883:33 alta 4038.
- (coordinatore, privacy carte Zenit) Detail della pagina Carte: `.postepay-<tipo>` già su `variant=data-hidden`. Overview nella pila: istanza annidata `.amount-dark/.amount-light` portata a opacità 0 (nasconderla con visible=false faceva collassare la riga e spostava il logo Mastercard), sopra il testo «••••,•• €» (24/17, colore originale) e «Saldo disponibile»; carta + testi in un frame `Carta · Postepay` / `Carta · Postepay Evolution`. Nessun detach.
