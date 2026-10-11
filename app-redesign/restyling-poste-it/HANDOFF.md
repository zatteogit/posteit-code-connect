# HANDOFF — restyling poste.it e card prenotazione (11/10)

Capitolo laterale del redesign app, **fuori dal perimetro della library** (non tocca `h5vaYJomRGgEPKXR1LsfYu`): si lavora
sul file **UI - APP - Benchmark Store Preview**, fileKey **`S0ylugrYCEhHT8Y7YB0bu0`**, page **H**
(`4055:30`). Sessione precedente chiusa perché i tool Figma (`use_figma`, `get_screenshot`) erano
spariti dalla sessione pur col connettore «connesso».

## Prossimo lavoro: la card «Prenotazione MA400»

Critica dell'utente: *«certo che la card prenotazione potrebbe avere una disposizione dei
contenuti migliore...»*, con allegata una card di riferimento scura (navy ~`#0a1c3a`, r≈40):
icona gialla + «Il tuo appuntamento» / «Prenotazione confermata» (verde) → «15:30» enorme con
«Giovedì / 8 ottobre 2026» accanto → ufficio in bold e indirizzo muted → divisore →
«Codice prenotazione» + «MA400» grande e pill gialla «Dettagli».

Card attuale: glass blu, chip «Prenotazione», **MA400 come titolo**, «08 Ott 2026, 15:30»,
«Ufficio Postale Roma 16», «Via Di San Giovanni In Laterano 96», link giallo «Vai al dettaglio →»,
icona biglietto/QR decorativa a destra.

### La proposta già data all'utente (da costruire)

Difetti: il codice è il dato più grande ma serve solo allo sportello; data+ora in una stringa sola;
il QR sembra un'azione e non lo è. Il riferimento esagera (15:30 e MA400 competono, verde su navy
al limite del contrasto, clessidra che non dice «appuntamento», fondo pieno fuori dal Glass).

Ordine di lettura:
1. **Testata** — label «Prenotazione» + stato a destra con pallino («Confermata» / «Tra 3 giorni» / «Oggi»).
2. **Quando** (blocco dominante) — tassello calendario GIO/08/OTT + **15:30** grande + «giovedì 8 ottobre».
3. **Dove** — «Ufficio Postale Roma 16» semibold, indirizzo sotto, link «Indicazioni» a destra.
4. **Perforazione da biglietto** — tratteggio con due tacche laterali.
5. **Allo sportello** — «Codice» + MA400 medio, lettere spaziate; a destra «Mostra QR» (azione vera).
6. **Secondarie** — «Aggiungi al calendario», «Dettagli».

Stati: **prossimo**, **oggi** (countdown «tra 45 min», «Mostra QR» primario), **passato**
(attenuata, «Prenota di nuovo»).

Da fare:
- costruire **su clone**, mai sugli originali: versione **Glass chiara** (bianco, ora `#0047BB`,
  stato con luce gialla, perforazione grigia) + **variante scura** ispirata al riferimento (una sola
  cifra protagonista, pill gialla «Dettagli»), nei tre stati, affiancate alla card attuale;
- screenshot all'utente **prima** di applicarla in giro;
- dove applicarla: chiedere/confermare — home app («Le tue attività») e/o area personale web.

### Dove sta la card
- App: `04 Glass chiara Home` **3725:238** › «Le tue attività» **3725:296** › Card **3725:304**
  (glass bianco r24, pad 16). Stesse card nelle altre home a tema delle page ★.
- Web: «Card · Prenotazione MA400» nelle pagine area personale Glass/QW/MN — **l'utente ha
  cancellato** le sezioni a contenuti inventati (frame 4079:3231 / 4079:3482 / 4082:3253): verificare
  se esistono ancora prima di citarle.

## Stato del restyling poste.it (completato fino alla home responsive)

Page H (`4055:30`), sezioni:
- «Glass · home responsive · barra riorganizzata (11/10)» **4141:937** — d 1440 / l 1024 / p 768 / m 390;
- «Glass · sfumatura dal colore della campagna (11/10)» **4133:36350**;
- «Oggi · poste.it com’è adesso (screenshot del 10/10)»;
- sezioni Glass / Quick Win / Minimal «contenuti reali» (home, gamma «Carte prepagate Postepay»,
  prodotto «Postepay Evolution»);
- «Asset · immagini reali da poste.it».

### Motore
Il sorgente **vivo** sta nel file: `page(4055:30).getSharedPluginData('restyle', key)` con chiavi
`engine, home, gamma, prodotto, home_param, resp, home_resp`. Si esegue con
`new (Object.getPrototypeOf(async function(){}).constructor)('RUN', src)`. In `engine/` qui accanto
ci sono le **copie di authoring**, più vecchie del vivo (nel file sono state patchate: footer su
4111:3277 / 4111:36672 / 4111:36924, stop `RUN.mid`, `RUN.noHeader`, icone Material via `IMG.ico`,
tint dell'header, bottoni e logo blu in Minimal). **Leggere dal file, non da qui.**

Regole decise con l'utente (non ri-discutere):
- fondale Glass: giallo pieno fino **sotto** l'header (l'header sta davanti alla sfumatura, i colori
  non si mischiano), poi il **colore della campagna** come stop centrale, poi `#f9f9f7`;
- header **glass con tint gialla piena**: fill `[white@a, #dddddd COLOR_BURN, #eedc00 DARKEN]` +
  effetto GLASS (r6, refraction .7, depth 30, dispersion .2, splay .2);
- **menu a sinistra**, logo centrato, a destra ricerca / Assistenza / Area personale come icona+label
  blu **senza pillola** (il «pillolone» col doppio raggio è stato bocciato); tablet portrait e mobile
  solo icone;
- creatività **mai ritagliate** (slot 580 con rettangolo 2:1 assoluto ancorato a x=0);
- Minimal: bottoni e logo **blu `#0047BB`**, mai neri;
- icone **Material Symbols** in stile app al posto delle illustrate (110 tile + 12 illustrazioni).

Offerti e non confermati: gamma e prodotto responsive; Menu aperto (Privati/Business/Premium/Chi
siamo); correttivi alla sfumatura viola di Quinto; tint del glass rosa.

### Trappole incontrate
- figlio `FILL` in card `HUG` ritagliato → calcolare l'altezza e `resize`;
- passando a `HORIZONTAL` le card perdono larghezza → `FILL` **dopo** il cambio di modo,
  `counterAxisSizingMode = 'AUTO'`;
- un footer sorgente cancellato dall'utente fa fallire il motore con «findOne of null».
