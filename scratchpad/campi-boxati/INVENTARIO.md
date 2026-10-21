# Campi «boxed» — inventario di TUTTE le differenze dal kit (01/10, aggiornato il 02/10 notte)

**Stato di tutto ciò che sta qui: in prova, da validare dal gruppo di design.** Il kit HTML non è
stato modificato: le regole proposte vivono in `boxed.css`, un foglio di studio da aggiungere in coda
a `core.min.css` solo per misurare. In Figma lo stesso vale per i set `*_boxed` e le schermate della
page WIP.

Ogni voce dice: **com'è il regola attuale** (con la riga di `core.css`), **cosa si propone**, **perché**
(la misura che lo decide), **dove sta** la proposta nel CSS di studio e in Figma, e se è una
**proposta** o una **decisione aperta** (cioè una scelta che spetta al gruppo, con le opzioni).

Legenda della colonna «tipo»: **P** proposta motivata · **D** decisione aperta · **K** comportamento
del kit che resta com'è, documentato perché il boxed ci si appoggia · **A** accessibilità.

Rimandi: `README.md` (verbale dei due giri), `boxed.css` (regole commentate), sonde e stress test
in questa cartella.

---

## A. Il box del campo

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| A1 | forma | riga sotto: `border-bottom 1px #909194`, alto **40**, fondo bianco (`core.css:5087-5095`) | box chiuso alto **66**, bordo 1 px su 4 lati `#909194`, raggio **16**, fondo `#F5F5F7` → dal 02/10 **`#F7F7F9`** (Q1) | la bozza `test-form`; 66 = 1 + 8 + 20 + 4 + 24 + 8 + 1 | `boxed.css` § il box · Figma `box` (minHeight 66, `radius/large`, `color/neutral/97`, `color/neutral/60`) | P |
| A2 | colore del bordo | `#909194` | **lo stesso** (la bozza aveva `#CACCCE`) | `#CACCCE` fa 1,61:1 sul bianco e non passa WCAG 1.4.11; `#909194` fa 3,15:1. Il fondo (`#F5F5F7`, dal 02/10 `#F7F7F9`) sul bianco fa 1,1:1, quindi il campo lo delimita solo il bordo | idem | A |
| A3 | spazio del valore | `padding 0 8` | `32 / 16 / 8 / 16`: valore sulla seconda riga, 33 dalla cima | l'etichetta sta dentro, sopra il valore | `.form-group-boxed > .form-control` · Figma `text` column | P |
| A4 | banda sopra il campo | `.form-group-abs { margin-top: 1.75rem }` (28, `core.css:4816`): lì sale l'etichetta | **0** | l'etichetta resta dentro il box: la banda diventerebbe aria vuota | `.form-group.form-group-boxed` | P |
| A5 | spazio sotto il campo | `.form-group { padding-bottom: 1.5rem }` | **invariato** (24) | — | — | K |
| A6 | larghezza | `width: 100%` della colonna | **invariata**: il campo riempie la colonna, la colonna si sceglie sul contenuto (data, CAP, quantità in colonne strette) | coerenza con la griglia del kit | — | K |

## B. Etichetta, valore, nota

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| B1 | etichetta a riposo | dentro la riga, `left 8`, 16/24 (`core.css:4829, 4848`) | dentro il box, centrata: `top 21`, `left 17` (allineata al valore), 16/24 `#5D5E61` | — | § l'etichetta | P |
| B2 | etichetta alzata | sale **sopra** il campo, nella banda da 28, `left 0 !important` | resta **dentro**: `top 9`, `left 17`, **14/20** | — | stessi selettori del kit (`core.css:4868, 4896-4910`) | P |
| B3 | meccanismo | CSS puro, `label:has(+ .form-control:not(:placeholder-shown))` (`core.css:4896-4910`) | **lo stesso**: il boxed è un modificatore, stesso markup, nessun JS nuovo | — | — | K |
| B4 | etichetta lunga | una riga, puntini (`white-space: nowrap; text-overflow: ellipsis`, `core.css:4851`) | **invariato** + regola d'uso: **etichetta ≤ 30 caratteri**, la domanda lunga va fuori come legenda o testo | stress test: a riposo con icona 30 caratteri entrano interi anche a 320 (zoom 400%); andare a capo romperebbe il box da 66 e l'allineamento di riga | do/don't nella guida | P |
| B5 | larghezza dell'etichetta | `calc(100% - 16px)` | sottrae icone e freccia: icona in testa `100% − 74`, addon o freccia in coda `100% − 74`, **tutte e due** `100% − 114`, centesimi `100% − 78` | senza, un'etichetta lunga passava sotto l'icona in coda o usciva dal box (matrice di 256 combinazioni a 320) | § larghezza dell'etichetta | P |
| B6 | etichetta sempre alzata | solo con `.stable` o valore | anche quando c'è **contenuto visibile sulla riga del valore**: prefisso testuale (+39, €), prefisso a tendina, centesimi | a riposo l'etichetta ci finiva sopra. Il kit stesso mette `.stable` sui campi importo della vetrina | § prefisso visibile · § centesimi | P |
| B7 | colore dell'etichetta in **attenzione** | `#DF7400` (`core.css:5040`) | **dal 02/10 (decisione, M6·M7)**: etichetta e legenda nel colore del messaggio, **`#A85700`** (4,9:1 sul box; in scuro `#FFB95C`); bordo e icona restano `#DF7400`. Prima la proposta era l'etichetta neutra `#5D5E61`. Il **messaggio** sotto il campo scende anche lui a `#A85700` (Q3, Q4) | `#DF7400` fa 3,16:1 sul bianco e 2,91:1 sul fondo del box: non passa 1.4.3 (testo, 4,5:1). Errore `#BA1B1B` (5,92) e successo `#006D36` (5,95) passano e restano | § stati dell'etichetta | **D** · A |
| B8 | icona di stato nell'etichetta | `img` 14 con `vertical-align` | centrata sulla riga dell'etichetta (scarto < 0,5 px) | con l'allineamento del kit stava **4,6 px** sotto il centro a riposo e 3,6 da alzata | § icona di stato centrata | P |
| B9 | valore | `#1A1C1E` 16/24 | **invariato** (la bozza aveva nero Medium) | è la `.form-control` del kit | — | K |
| B10 | nota sotto il campo | **12/18 corsivo**, spaziatura 0,6, 2 sotto il campo (`core.css:4839`, `.form-group .note`) | **14/20 regolare**, spaziatura 0, **8** sotto il box, stesso grigio `#5D5E61` (6,48:1) | è il testo più piccolo della pagina e porta il formato atteso o i tentativi: leggibilità prima del registro | § la nota · Figma `supporting-text-container` (`body/small/regular`) | P · A |

## C. Stati

| # | stato | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| C1 | focus | `border-bottom 2px #0047BB` + focus ring `outline 3px #E47701` sull'input, solo da tastiera (`core.css:1437`) | bordo **2 px visivi** `#0047BB` su 4 lati + lo **stesso focus ring**, che segue il raggio. Dal 02/10 il bordo è 2 px su tutti i campi, OTP compresa (Q26), e il focus ring blu con distacco è una **proposta** per tutto il kit (Q27) | — | § stati | P |
| C2 | come si fa il bordo a 2 | lo spessore cambia (1 → 2) | bordo 1 colorato **+ ombra interna da 1**: resa identica, **il box non cambia misura** | col bordo a 2 valore ed etichetta si spostavano di 1 px su tutti i lati a ogni focus (misurato) | § stati | P |
| C3 | focus ring con addon | sta sull'`<input>` interno | sta sul **box** (`.input-group:has(.form-control:focus-visible:not(.focus-mouse))`) | dentro il box l'input è un pezzo: il focus ring disegnava un rettangolo a metà, e l'`overflow` lo tagliava | § focus ring sul box | P · A |
| C4 | errore · successo | `border-bottom` rosso / verde | bordo 2 px visivi su 4 lati, etichetta colorata | — | § stati | P |
| C5 | attenzione | `border-bottom` arancio, etichetta arancio | bordo arancio, etichetta `#A85700` (v. B7, deciso il 02/10) | — | — | P |
| C6 | disabilitato | `border-bottom 2px dashed #C6C6C9`, testo `#909194` (`core.css:5269-5277`) | box **tratteggiato 1 px** `#C6C6C9` su 4 lati, testo `#909194` | il tratteggio dice «non interagibile» anche col box | § stati | P |
| C7 | JS `focusInputGroup` | aggiunge `.focus-siblings` agli addon e l'addon prende un bordo blu 2 px (`core.css:4950`) | **inerte** nel box: gli addon hanno `border: 0 !important` | verificato con la sonda del focus, JS del kit attivo | — | K |

## D. Addon (pezzi accanto al valore)

| # | caso | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| D1 | larghezza degli addon | Bootstrap 3: `width: 1%` (table-cell) | `width: auto`, `flex: 0 0 auto` | in flex l'1% collassa l'addon a 16 px | § il box | P |
| D2 | icona in testa (calendario…) | etichetta spostata **in JS** (`utilita.js:738 labelrePosition`, `left = addon + 12`) | in **CSS** con `:has()`: etichetta a **57** (1 + 16 + 24 + 16) | niente JS; il `left` inline del JS lo batte l'`!important` | § icona in testa | P |
| D3 | icona o bottone in coda (occhio password, localizzami, calendario, info) | icona 30 sulla riga; il kit mette il calendario sia in testa (D2) sia in coda | icona 24, centrata sul box, 16 dal bordo. **Regola dell'app** (commento di Marina, applicata il 01/10): in testa l'icona che dice che cosa si scrive (il calendario di una data), in coda solo un comando sul valore (occhio della password, × che svuota, cartella del caricamento file — **dal 02/10 sera la cartella è in testa, in coda va il cestino**, Q19). **Dal 02/10 (C12) consiglio: la «i» fuori dal box** (nota sotto il campo e, se serve di più, un link che apre la spiegazione); prove A/B/C aperte per il gruppo | la coda resta ai comandi sul valore; la combinazione calendario in testa + icona in coda è già nella matrice di 256 (pulita) | Figma `has-prefix-icon` + `Prefix Icon Type`, `has-trailing-icon` + `Icon Type` | P |
| D4 | prefisso testuale (+39) | addon sulla riga, etichetta spostata dal JS | sulla **riga del valore**, 8 prima del numero; etichetta **sempre alzata** a 17 | v. B6 | § prefisso testuale · Figma `has-prefix` | P |
| D5 | prefisso a **tendina** (+39 / +00…) | `select` con la riga sotto, larga 5,725rem | testo sulla riga del valore con freccia 24 e un **filetto** `#C6C6C9` alto 24 che lo separa dal numero | il filetto alto tutto il box tagliava l'etichetta alzata (provino) | § prefisso a tendina | P |
| D6 | addon testuale **in coda** (€) | centrato verticalmente | sulla **riga del valore** | al centro del box stava a metà fra etichetta e valore | § addon testuale in coda | P |
| D7 | **centesimi** | secondo input separato da un bordo bianco da 16 usato come spaziatore, virgola in `::before`; l'intero allineato a sinistra («€ 21 ………… ,00») | virgola sulla riga del valore, sotto-input trasparente largo due cifre; **intero allineato a destra** («€ ……… 21,00») | nel box la distanza fra intero e centesimi si vede di più: si legge come un numero solo | § centesimi · § importo con centesimi | **D** |
| D8 | frecce di `input[type=number]` | visibili al passaggio, occupano spazio | nascoste | riservavano 15 px fra «21» e «,00» | § spin | P |
| D9 | addon disabilitato | riga tratteggiata propria | solo testo grigio: il tratteggio è il bordo del box | — | § addon disabilitati | P |
| D10 | corpo del testo degli addon | `font-size: 16px` in **px** (`core.css:5156`) | `1rem` | col testo ingrandito «+39», «€» e la virgola restavano piccoli accanto al valore (prova col root a 32 px). Oggi non morde, v. G6 | § addon in rem | P · A |
| D11 | bottone accanto a un campo (es. «Verifica», `btn-xs`) | — | colonna del bottone con `paddingTop` = (66 − 36) / 2 = **15**: centrato sul box | allineamento di riga (09.03) | Figma: `form-row` Column 2 `paddingTop 15` | P |
| D12 | **azione testuale in coda** (codice sconto: «Applica» / «Rimuovi») | non c'è | `has-action`: il `link` della library in coda (16/24 semibold `#0047BB`, `Is Link` spento: è un bottone), nel box dopo il valore e prima dell'icona; testo nell'istanza annidata esposta `action`. Applicato = esito **valid**, codice sbagliato = esito **error**, scaduto = **warning**. Tutte le 16 varianti la portano: nel **disabilitato** l'azione è `#909194` senza sottolineatura (`color/interaction/default/label/disabled`, come `.btn-default[disabled]`, `core.css:10364`); riposo, hover, premuto e focus ring da tastiera sono gli stati del `link` (property `State` e `Focus Ring` dell'istanza `action`). «Rimuovi» solo con un codice scritto | richiesta dell'utente dopo il confronto coi consulenti (M14). Nel kit va portato come `.btn-link` dentro `.input-group`: oggi nessuna ancora | Figma `text-field_boxed` `has-action` (spenta di default, 85 consumatori invariati) | P · **D** (lo stato «applicato» col fondo azzurro dell'app resta da decidere) |

## E. Altri tipi di controllo

| # | tipo | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| E1 | select | freccia 20 a destra (`core.css:5103`) | freccia **24**, rientrata **16**, **sulla riga del valore** (33–57 nel box da 66, non centrata sul box), valore a sinistra a 17 | misura della bozza; la riga del valore perché la tendina ha sempre due righe (etichetta e valore) e la freccia centrata cadeva fra le due — rilievo dell’utente, 01/10. Nel campo di testo invece le icone restano centrate: a riposo l’etichetta sta lì | § select · Figma `select_boxed` | P |
| E2 | text area | raggio 8, bordo sotto, altezza da `rows` (`core.css:5538`) | stesso box, **altezza da `rows`** (min 66), etichetta sempre in cima, ridimensionabile in verticale | senza regola dedicata la text area era schiacciata a 66 | § text area | P |
| E3 | caricamento file (`.input-upload`) | campo di sola lettura con la riga sotto, etichetta con fondo bianco, area di click in `::after` | box con icona cartella in coda (**dal 02/10 sera in testa**, con il cestino in coda quando c'è un file: Q19); etichetta senza fondo; area di click stesa su **tutto il box** | il fondo bianco dell'etichetta faceva una toppa sul grigio del box | § caricamento file | P |
| E4 | sola lettura (`.label-like` + `.form-control-static`) | etichetta in alto, valore grigio `#5D5E61` | **nessun box** (un box promette un campo modificabile); etichetta 14/20 e valore `#1A1C1E` rientrati di 17, allineati al testo dei campi boxed | — | § sola lettura | **D** |
| E5 | file-upload (zona di trascinamento), lista file | componente proprio | **invariati** | non sono campi | — | K |
| E6 | radio e checkbox | `.form-check` del kit | **invariati nella resa**; cambia solo il ritmo attorno (v. G2) | — | — | K |

## F. OTP

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| F1 | caselle | larghe 2rem, riga sotto, stacco 8 (4 a xs), raggio 0 (`core.css:5700, 6710`) | box alti **66**, larghi **fino a 48** (si stringono solo se la colonna non basta), stacco **4** a ogni banda (la bozza aveva 8: riportato a 4 dall'utente, 01/10) | una cifra in una casella da 69-138 px si perde | § OTP · Figma `text-field-otp_boxed` (slot `Digits`, `spacing/gap/extrasmall`) | P |
| F2 | raggio | — | **16 su ogni casella**: caselle tutte uguali, come la bozza (commento di Marina, design, 01/10: «preferivo la versione con tutte le buche uguali»). La prova precedente aveva il tondo solo all'esterno della fila, per leggerla come un valore solo (proposta dell'utente): tolta, con l'asse `position` | preferenza del design | § OTP: caselle tutte uguali | **D** |
| F3 | numero di caselle | 6 o 8 nel markup | in Figma lo **slot `Digits`** con le caselle: se ne mettono quante cifre ha il codice. Le caselle sono tutte uguali, quindi nessuna regola di posizione | il numero di cifre è contenuto, non struttura: niente varianti per numero di caselle (rilievo dell’utente, 01/10) | Figma `text-field-otp_boxed` · `.input-otp_boxed` | P |
| F4 | larghezza del gruppo | `.form-otp .form-group` 24 px più stretto della colonna | il gruppo riempie la colonna; le caselle **non** si allargano oltre 48 | — | § OTP | P |
| F5 | legenda | `legend` con icona di stato | icona in `inline-flex` alta 24: la legenda resta 24 | con l'icona diventava 145,19 invece di 144 | § OTP | P |
| F6 | stati | riga colorata | bordo 2 px visivi su ogni casella; in attenzione la legenda è `#A85700` (v. B7, deciso il 02/10) | — | § OTP negli stati | P |
| F7 | area di tocco | — | a 320: **46 × 66** con 6 caselle, **33,5 × 66** con 8; il raggio 16 resta sotto metà larghezza, quindi la casella non diventa una pillola | WCAG 2.5.8 chiede 24 × 24 | — | A |

## G. Layout del form (non campi)

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| G1 | **etichetta esterna accanto a interna** (OTP con legenda + select boxed nella stessa riga) | tutti i campi hanno la banda da 28, quindi i box sono già allineati | da sm il campo boxed **scende di 28** quando nella riga c'è un controllo con l'etichetta fuori: si allineano i **box**, non le etichette | rilievo dell'utente (screenshot OTP / select disallineati) | `@media (min-width:768px) .row:has(> [class*=col-] > .form-otp-boxed) …` · Figma `component/form/boxed/align-offset` (0 · 28 · 28 · 28) su `paddingTop` della colonna | P |
| G2 | **ritmo dei gruppi di scelta** (domanda → radio) | `.form-inline .form-check { margin-top: 8 }`; `toggle-group` di libreria: 0 sopra, 24 sotto, stacco 4 | domanda → opzioni **15** d'inchiostro; gruppo → campo successivo ≥ **32**; nel `toggle-group`: `paddingTop 8`, `paddingBottom 32`, stacco 0 | misurato su 05.02: gli stacchi d'inchiostro erano tutti 25-33 px, dentro i gruppi come fra i gruppi. Regola di vicinanza: dentro un gruppo 8-12, fra gruppi ≥ 32 | CSS: `form:has(.form-group-boxed) .form-inline:not(.form-otp)` · Figma: override su 7 `toggle-group` in 4 schermate | **D** (dove vive la regola: variante/densità del `toggle-group` o regola di form) |
| G3 | prima riga di campi dopo un titolo | il titolo è seguito dalla banda da 28 dell'etichetta | **8** sopra (il `row.mt-2` del kit) | senza la banda il box attaccava il titolo | Figma `form-row paddingTop 8` (11.01, 04.01.02) | P |
| G4 | blocco con titolo + testo + link + scelte (PEP) | — | `form-fieldset`: 24 sopra, stacco 8 fra titolo, testo, link e radio | stesso principio di vicinanza | Figma: override su `form-fieldset` (05.02) | P |
| G5 | testo di paragrafo dentro il pannello | `p` con i margini del kit | righe di testo dentro `form-row columns=1`, 16 sotto, stacco 8 | per evitare la somma fra la banda del campo (24) e lo stacco dello slot (16) | Figma (10.02, 04.01.02) | P |
| G6 | stacco fra i blocchi del pannello | `panel` Content: 0 | 16 (09.03, 11.01) · 8 (04.01.02) | messaggio, titolo, testo e campi stavano attaccati | Figma: override dello slot `Content` | P |
| G7 | riepilogo (`summary-field`) fra i campi | — | 24 sotto, come un campo | ritmo uniforme | Figma (05.02) | P |
| G8 | **illustrazione del minore** | nessuna (era incollata come vettori nella tavola dei colleghi) | asset **`avatar-minore`** 60×60 nella page `Image assets`, messo nello slot `Media` del `panel` | cascata degli asset: non è in library, quindi si aggiunge alla page `Image assets` | Figma 24479:82 | P |
| G9 | separatore `hr.separator` | 8 px `#F0F0F3`, 20 di margine sopra (`core.css:4798`) | **invariato** | — | — | K |
| G10 | bottoni del form | `button-group` | **invariati** | — | — | K |

## H. Accessibilità, misurata (riepilogo)

| coppia | contrasto | esito |
|---|---:|---|
| valore `#1A1C1E` su `#F5F5F7` | 15,7 | passa |
| etichetta / nota `#5D5E61` su `#F5F5F7` · su bianco | 5,95 · 6,48 | passa |
| errore `#BA1B1B` · successo `#006D36` su `#F5F5F7` | 5,92 · 5,95 | passa |
| bordo `#909194` sul bianco (1.4.11) | 3,15 | passa |
| bordo della bozza `#CACCCE` | 1,61 | **non passa**, sostituito |
| etichetta in attenzione `#DF7400` (kit) | 3,16 | **non passa 1.4.3** → B7 |
| focus `#0047BB` · focus ring `#E47701` sul bianco | 8,02 · 3,03 | passa |
| focus ring `#E47701` sul fondo pagina `#FDFDFD` · sul campo `#F7F7F9` (02/10) | 2,98 · 2,78 | **non passa 1.4.11** → Q27, CENSIMENTO §50 |
| testo d'attenzione `#DF7400` · `#A85700` sul bianco (02/10) | 3,16 · 5,21 | **non passa** · passa → Q4 |
| bordo `#909194` sul fondo pagina · sulla card (02/10) | 3,10 · 3,15 | passa |
| disabilitato `#909194` su `#F5F5F7` | 2,89 | esente |

**Reflow e zoom (1.4.10, 1.4.4).** Zoom pagina vero (1280 × 1024 al 200% = 640 × 512 a ×2; al
400% = 320 × 256 a ×4): vetrina 37/37 e matrice 256/256 senza sovrapposizioni.

⚠ **Fatto del kit, non del boxed**: `html, body { font-size: 16px }` (`core.css:133`) blocca
l'impostazione «dimensione caratteri» del browser su **tutto** il kit, perché il rem non cresce. 1.4.4
oggi si regge solo sullo zoom pagina. Va segnalato al kit a prescindere dal boxed.

**Scatti reali (01/10, `sonda-zoom-reale.mjs`, form-01 di produzione).** Due prove diverse, filetto e boxed:
- **zoom dell'interfaccia**, finestra 1280×800 al 100 · 200 · 400% (1280 · 640 · 320 px CSS): tutti e due reggono, nessuna
  etichetta tagliata; al 400% ci stanno 2 campi in vista. Il «torna su» del kit (`.back-to-top`) compare solo mentre si scorre e sparisce dopo 2 s fermi (`poste-it.js:79-112`): copre l’angolo del campo solo in quel momento — la sonda scatta a pagina ferma;
- **testo ingrandito al 200% come Chrome su Android** (moltiplica i caratteri, px compresi, e lascia le altezze): il
  **filetto del kit si rompe** (campo fermo a 40, l'etichetta finisce sulla riga, in errore si sovrappone al valore) e
  **anche il boxed si rompeva** (box fermo a 66). Corretto il foglio: `min-height` invece di `height`, spazio sopra il
  valore e posizione dell'etichetta in `em` (A7). A grandezza normale **niente cambia** (vetrina 37 campi × 4 larghezze,
  box identici al pixel);
- **impostazione «dimensione caratteri» del browser**: sulla regola attuale non ha effetto (`core.css:133`); se il kit passasse al
  rem, il boxed crescerebbe a 132 e il filetto a 80.
- La pagina form-01 a 414 scorre in orizzontale di 6 px per una `.row` più larga del contenitore: difetto del kit.

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| A7 | altezza e spazi del boxed col testo ingrandito | — | `min-height: 66` (non `height`), `padding` del valore e `top` dell'etichetta in `em` | col testo al 200% di Android il box fisso tagliava etichetta e valore | `boxed.css` § il box, § l'etichetta | A |

## I. Decisioni aperte (per il gruppo di design)

1. **Dove vivono i campi boxed in libreria**: set separati `*_boxed` (oggi, in WIP) **oppure** un asse
   `appearance=underline|boxed` sui set esistenti. Set separati: zero rischio sui consumatori attuali,
   doppia manutenzione. Asse: una famiglia sola, ma tocca tutte le istanze vive. **Indicazione
   dell'utente (01/10): i due set devono poter viaggiare in parallelo** — oggi set separati con lo stesso
   contratto di property e di varianti (sezione L), che è anche ciò che renderebbe possibile l'asse.
2. ~~**Etichetta in attenzione neutra**~~ (B7, C5, F6) — **decisa il 02/10**: l'arancio più scuro `#A85700` per etichetta
   e messaggio (4,9:1 sul box), bordo e icona `#DF7400`. Il gradino va aggiunto alla palette.
3. **Ritmo dei gruppi di scelta** (G2): variante/densità del `toggle-group`, oppure regola del form che
   vale solo con i campi boxed.
4. **Intero a destra nei centesimi** (D7).
5. **Sola lettura senza box** (E4), oppure un box «spento» senza bordo.
6. **Stato di focus della text area a linea** (L11): rinominare `focused` in `active` sul set a filetto,
   così lo scambio con la text area boxed conserva anche il focus. Tocca la libreria, non la WIP.
7. **Raggio delle caselle OTP** (F2): tutte uguali (commento di Marina, applicato in WIP) oppure tondo solo
   all'esterno della fila (proposta dell'utente del 01/10). In Figma tornare indietro vuol dire rimettere l'asse
   `position`.
8. ~~**Icone in testa o in coda**~~ (D3) — **applicata il 01/10** su indicazione dell'utente: regola dell'app, calendario in
   testa e coda libera per la «i». Cambiati i 4 campi data di 05.02 e 10.02, la guida, l'anatomia e gli esempi di motion;
   la tavola di stress resta com'è perché prova apposta tutte le combinazioni.

## K. Motion (misurato con `sonda-motion.mjs`, campioni ogni ~16 ms)

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| K1 | salita dell'etichetta | `transition: 0.2s ease-out` su tutto (`core.css:4865`); l'etichetta sale di `translateY(-116%)` sopra il campo | **stessa transizione**: dentro il box va da 21 a 9 px dalla cima e da 16/24 a 14/20 in **200 ms ease-out**; scende uguale quando il campo si svuota | nessun valore nuovo: si eredita la curva del kit | regole dell'etichetta | K |
| K2 | bordo al focus e agli esiti | `border-color, box-shadow 0.15s ease-in-out` (Bootstrap) | **stessa transizione**: il bordo passa a blu e l'ombra interna a 1 px insieme, in **150 ms ease-in-out** | — | § stati | K |
| K3 | spessore del focus sul campo nudo | `.form-group .form-control:focus { box-shadow: none !important }` (`core.css:4945`) | ombra interna con `!important` nel boxed | senza, il bordo del focus restava da **1 px** invece di 2 (campione: `box-shadow: none` per tutta la transizione) | § MOTION 1 | P · A |
| K4 | box con addon | nessuna transizione (`0s`): il bordo cambia di colpo | stessa transizione del campo nudo | il campo nudo si animava e quello con icona no | § MOTION 2 | P |
| K5 | riduci movimento | il kit ferma solo lo slider (`core.css:6514`); l'etichetta si anima anche con `prefers-reduced-motion: reduce` | etichetta e bordi cambiano **senza animazione** | WCAG 2.3.3 (AAA) e buona pratica: la salita è un movimento di 12 px non richiesto | § MOTION 3 | P · A |
| K6 | OTP | bordo 150 ms come i campi | invariato; fuori da «riduci movimento» come gli altri | — | — | K |

In Figma il motion non è un dato del componente: sta nella sezione «Comportamento» dell'anatomia, con le durate e le curve qui sopra.

## L. In parallelo coi set a filetto (01/10, indicazione dell'utente: «i due set devono poter viaggiare parallelamente»)

I set `*_boxed` e i set a filetto della libreria (`text-field`, `select`, `text-area`, `text-field-otp`,
`.input-otp`) **convivono** e si scambiano con lo scambio d'istanza. Figma conserva i valori **per nome di
property e di variante**, quindi il contratto è questo: stessi nomi, stessi valori. Provato con istanze
usa-e-getta nei due versi su tutte e quattro le coppie: **passano** etichetta, valore, testo suggerito, testo di
supporto, `state`, `feedback`, `content`, centesimi, icona in coda (anche scelta a mano, e resta remota),
`Focus Ring`.

| # | elemento | set a filetto | set boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| L1 | nomi delle property | `label`, `value`, `placeholder`, `has-supporting-text`, `supporting-text`, `has-prefix`, `has-suffix`, `has-trailing-icon`, `Icon Type`, `has-cents-field`, `cents`, `Focus Ring` | **gli stessi** | lo scambio d'istanza aggancia per nome | `text-field_boxed`, `select_boxed`, `text-area_boxed` | P |
| L2 | `content` | `none` (etichetta nella riga) · `placeholder` (`.stable` + segnaposto) · `value` | **gli stessi tre**; prima il boxed aveva `placeholder` col significato di `none` | nel kit sono due pattern di campo diversi (form-01 li usa tutti e due: il Telefono è il secondo; DIARIO.md:10717): con lo stesso nome lo scambio sbagliava variante | idem | P |
| L3 | `content=placeholder` nel kit | `label.stable` + `placeholder` vero | **nessun CSS nuovo**: etichetta a 9 px dalla cima, testo suggerito a 33, `#5D5E61`, nessuna sovrapposizione a 414 e 1440, anche con prefisso | misurato con `sonda-placeholder.mjs` | `boxed.css` § etichetta (`label.stable`) | K |
| L4 | combinazioni | `text-field` 16, `text-area` 15 (stato × esito × contenuto) | **le stesse** 16 e 15: in più gli stati vuoti in errore, attenzione e valido e il testo suggerito in ogni esito | il campo vuoto in errore («campo obbligatorio») è il caso più comune e mancava | idem | P |
| L5 | `Icon Type` | l'icona **in coda** | era l'icona in testa → ora `Icon Type` è quella in coda e l'icona in testa si chiama `Prefix Icon Type`; stessi valori preferiti del set a filetto | con lo stesso nome e un altro posto lo scambio spostava l'icona dall'altra parte | `text-field_boxed` | P |
| L6 | centesimi | `has-cents-field` + `cents`; la virgola è un testo fisso | era `has-decimals` + `decimals` = «,30» → ora come il set a filetto, virgola fissa nel gruppo `cents` (stacco 0); **i centesimi fissi sono sempre «,00»** (indicazione dell'utente, 01/10): default di `cents` = «00» | il valore passa nei due versi senza virgole doppie o mancanti | `text-field_boxed` | P |
| L7 | `Focus Ring` | booleano, focus ring 3 px `#E47701` sulle varianti `active` (il blu con distacco è una proposta per tutto il kit: Q27; in Figma la property disegna ancora l'arancione) | **lo stesso**: focus ring 3 px sul box, raggio 19 (16 + 3, segue il raggio come l'`outline` del kit), legato a `color/accessibility/border/focus` e `stroke/focus-ring`, spento di default | è il focus ring da tastiera di C1: mancava come property | tre set boxed, varianti `active` | P · A |
| L8 | OTP | `.input-otp`: `status` default·active·disabled, `feedback` none·error·warning·valid; `text-field-otp`: `status` + `feedback` | caselle: **gli stessi** valori (aggiunti `disabled` e `valid`); campo: `feedback` con `valid` | stessi esiti dell'altro set | `.input-otp_boxed`, `text-field-otp_boxed` | P |
| L9 | cosa NON passa, per scelta del modello | — | da filetto a boxed: `cent-placeholder`, `has-link` e `has-button` (nel set a filetto dicono se l'icona in coda è un link o un bottone), `show-label` della tendina (nel box l'etichetta serve sempre), lo `status` del campo OTP (nel boxed lo stato sta sulle caselle, nello slot). Da boxed a filetto: icona in testa, prefisso a tendina, testo di prefisso e unità (nel set a filetto sono istanze), `has-action` (l'azione testuale in coda), lo slot `Digits` | sono differenze di modello dichiarate, non nomi diversi per la stessa cosa | descrizioni dei set | K |
| L10 | default diversi | icona in coda `062a-my-location-m`; OTP con nota accesa («tentativo 1 di 3») | icona `012a-calendar-month-m`; nota spenta | contano solo dove l'istanza non ha scelto il valore; allinearli cambierebbe i consumatori boxed che si appoggiano al default | — | K |
| L11 | stato di focus della text area | `text-area` lo chiama **`focused`** (gli altri set a filetto `active`) | `active`, come tutti gli altri campi | nello scambio `focused` non passa: è un'incoerenza del set a filetto | — | D |

## Q. Pezzi e regole del 02/10 (nuova UI dei moduli)

Stesse colonne e stessi codici delle sezioni sopra. Fonti: `consegna/nuova-ui-moduli/README.md` (misure e markup),
`consegna/nuova-ui-moduli/PIANO-02-10.md` (richieste e decisioni, §1, §5, §6, §7), i commit del 02/10. Dove una voce corregge
una riga più sopra, la riga è aggiornata e rimanda qui. Il KIT HTML non è toccato: i fogli stanno in
`consegna/nuova-ui-moduli/assets-da/core/` (`form-boxed.css`, `form-boxed.js`, `focus-ring-proposta.css`, `hover-proposta.css`,
`fondi-proposta.css`, `tema-scuro-proposta.css`). Voci Q1–Q29 del pomeriggio e della sera, Q30–Q55 della notte.

### Colori e messaggi sotto il campo

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q1 | fondo dei campi | bianco; nel boxed del 01/10 `#F5F5F7` (A1) | **`#F7F7F9`** | `#FDFDFD` è troppo chiaro: sul fondo pagina il campo sparisce. Confronto di quattro fondi (CIEDE2000, sotto ~1 non si vede): `#F7F7F9` dà ΔE 1,6 sul fondo pagina e 1,9 sulla card, bordo `#909194` / fondo interno 2,95:1, e si stacca di 3,2 dal disabilitato `#E8E8EB`. Il 3:1 di WCAG 1.4.11 si chiede al bordo verso l'**esterno** (3,10 sul fondo pagina, 3,15 sulla card) e non cambia | `form-boxed.css` · Figma gradino nuovo `color/neutral/98`, token `…/surface/field` · scatti `prova-fondo-campi-414.png`, `-1024.png` | P · D |
| Q2 | campo **valido**: due messaggi | solo bordo e etichetta verdi (C4); nessun testo di conferma | sotto il box l'**esito** in verde (`.help-block.help-block-success`) **sopra** la nota grigia, che resta; l'esito si toglie appena il valore cambia | un colore da solo non basta (WCAG 1.4.1) e la nota, che dice il formato atteso, serve ancora | `.help-block-success` + `.note` · Figma set e istanze (richiesta 109) | P · A |
| Q3 | **errore** e **attenzione**: due messaggi | un messaggio colorato (`.help-block`, `core.css:5026`, `:5039`); la nota resta grigia (M5) | come il valido: **esito colorato + nota grigia** che non sparisce. Vale per campo e gruppo (`fieldset`) | dopo l'errore chi corregge ha ancora bisogno del formato; l'esito dice che cosa è andato storto, la nota come si scrive | `form-boxed.css` · Figma property sulle varianti error e warning (non ancora sull'OTP, PIANO 123j) | P · A |
| Q4 | testo d'**attenzione** | `#DF7400` (`core.css:5039`): **3,16:1** sul bianco, 2,96 su `#F7F7F9` | il **testo** scende a **`#A85700`**: 5,21:1 sul bianco, 4,87 su `#F7F7F9`, 4,88 su `#F2F8FF`; bordo e icona restano `#DF7400` | un testo da 14 px chiede 4,5:1 (WCAG 1.4.3); bordo e icona non sono testo e reggono col 3:1. È la stessa tinta più scura: serve un gradino nuovo nella palette. Dal 02/10 anche l'**etichetta** prende `#A85700` (B7) | `.has-warning .help-block` · Figma (colore del messaggio) | A · D |

### Controlli nuovi

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q5 | **tendina custom** (bandiera, icona, carta, dati ricchi) | `select` nativa: la voce è solo testo, la lista la disegna il sistema (E1) | `[data-tendina]` con `role=combobox` (select-only combobox, W3C APG), voci in un JSON, valore in un input nascosto. La voce può avere **bandiera**, **icona**, **mini illustrazione della carta** (`payments-*.png`, le carte Postepay Evolution e BancoPosta) o **dati ricchi** (due righe). `data-tendina-mostra="valore"` per i prefissi (+39) | il nativo non disegna niente dentro le voci; il prefisso e la carta vanno riconosciuti a colpo d'occhio. L'icona o la bandiera della voce scelta sta **in testa** al box (regola Q21) | Figma `select_boxed` con icona o bandiera in testa, C9 e C15; bandiere e carte mancanti in `SEGNALAZIONE-LIBRARY.md` §23 | P · A (da provare con i lettori di schermo) |
| Q6 | **lista delle opzioni** | non c'è: l'autocomplete esiste solo come esempio commentato nel kit | elenco sotto il box, voce in quattro forme (testo, bandiera, icona, dati ricchi), corrispondenza in grassetto, voce attiva campita, riga «nessun risultato»; frecce, Invio, Esc (due volte svuota), numero di risultati annunciato | un solo disegno per tutti i casi (tendina, autocomplete, campo misto) invece di un frame a mano in ogni caso | Figma `option_boxed` (state default · hover · active · empty × selected), `listbox_boxed` (slot `Items`) | P · A |
| Q7 | **campi misti** (scrivi o scegli) con «Elenco» | non ci sono: o testo libero o `select` | testo libero con una **freccia in coda** che apre l'elenco intero. Con autocomplete: `data-autocomplete` + `data-autocomplete-tutte` e `[data-apri-elenco]`. Senza: `data-autocomplete-filtro="no"` (l'elenco si apre con la freccia o Freccia giù e non si filtra). La freccia porta l'etichetta **«Elenco»** (facoltativa; sul Paese e sul Motivo) e il nome accessibile contiene la parola visibile | senza parola, la freccia non dice che apre una lista; con la parola nel nome accessibile regge WCAG 2.5.3 | Figma C9 · README «Pezzi aggiunti il 02/10» | P · A |
| Q8 | **autocomplete sulla ricerca** | `input type=search` senza suggerimenti | `data-autocomplete` con la **lente in testa** e la **×** in coda (`data-cancella`, visibile solo con un valore) più una nota | il kit ha già la base (accessible-autocomplete, esempio commentato); qui la si accende | Figma C8 | P |
| Q9 | **orario** | non c'è un campo orario | **dal 02/10 notte** campo di testo con l'**orologio in testa** e `data-orario` (apertura e passo) + `data-orari-esclusi`: il tocco sul box apre un **pannello degli orari** come il calendario (mattina / pomeriggio, passo 15, orari pieni barrati, frecce, Invio, Esc); il campo si scrive in 24 ore coi due punti automatici e controlla apertura, passo e disponibilità. La prima versione era `input type=time` con `showPicker()` | il selettore di sistema non sa dire quali orari sono pieni né il passo; fasce a chip solo se l'ora non è libera | Figma C10 (ancora il campo di sistema) | P · A |
| Q10 | **password solo con l'occhio** | icona occhio in coda (D3) | resta **solo l'icona** (niente parola «Mostra»): l'occhio cambia, `aria-pressed` segue lo stato, il nome accessibile resta «Mostra la password» | un comando che cambia nome a ogni tocco confonde chi usa il lettore di schermo; l'icona basta (prima era stata provata con la parola) | `[data-mostra-password]` · Figma C11 | P · A |
| Q11 | **scelte in box a checkbox** | `.box-rack` › `.form-check.form-boxed` solo con radio (N6) | stesso markup con `type=checkbox`; `.box-recommended` per la scelta evidenziata. Risponde tutto il box | la scelta multipla finora era solo a chip; per testi lunghi il box regge (N6) | Figma C13; l'asse `control=radio\|checkbox` sul set `toggle-boxed-group` **non ancora** (page di libreria fuori dal WIP) | P · D |
| Q12 | **messaggio medio con la ×**, piccolo senza | il grande ha `box-messages-dismiss` (O3); nella vetrina la porta anche **un** medio, il successo (`pills-light-genericform-message.html:233`); il piccolo mai | `.box-messages-medium` + `.box-messages-dismiss`; il **piccolo resta senza** ×. La × chiude e porta il focus al titolo della sezione | nel piccolo (8 di padding) la × non regge; la ×, dove c'è, ha area 48 × 48 | Figma C14 · decisione del 02/10 sera | P · D |
| Q13 | **× dei messaggi: hover tinto** | nessun cambiamento in hover (l'icona ha un colore suo) | solo con `(hover: hover)`: disco tondo da 40 al 10% **tinto dallo stato** del messaggio (info `#0047BB`, successo `#006D36`, attenzione `#DF7400`, errore `#BA1B1B`, neutro `#1A1C1E`), centrato sull'icona | un hover che non cambia niente non dice che è cliccabile; la tinta lo lega al messaggio. Modello: strato di stato all'8% di Material | `form-boxed.css` · Figma varianti hover ancora da fare | P |
| Q14 | **riepilogo errori** | non c'è (kit verificato il 01/10: nessun riepilogo) | box in cima (`[data-riepilogo-errori]`), **senza pallini**: la **freccia** rossa (`001b-arrow-forward-m`) sta nella colonna dell'icona del titolo, la voce è un link sottolineato 1 px (3 px in hover) che porta **al campo**; il conteggio sta nel titolo; la voce **esce** appena il campo è corretto e, all'ultima, il riepilogo si chiude («Tutti i campi sono a posto») | a chi arriva col lettore di schermo il riepilogo dà l'elenco, a tutti il percorso al campo (GOV.UK Error summary; WCAG 3.3.1, 3.3.3) | `form[data-valida]` · Figma ancora da fare (PIANO 129) | P · A |

### Campi che cambiano mentre si scrive

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q15 | **maiuscolo automatico sui codici** + nota | nessuno | `data-maiuscolo`: lo script converte mentre si scrive **senza spostare il cursore**; `autocapitalize="characters"` per le tastiere del telefono; `text-transform: uppercase` perché non ci sia un lampo minuscolo prima dello script. Nota sotto il campo: «Puoi scrivere anche in minuscolo» (nel piano la formula era «Scrivi pure in minuscolo…», poi allineata). **Solo codici**: IBAN, codice fiscale, codice sconto | il solo CSS non basta: il valore inviato resterebbe minuscolo | `form-boxed.css` §maiuscolo · Figma C16 | P |
| Q16 | **IBAN che conta e controlla a fine** | campo di testo semplice, nessun feedback | la nota conta i caratteri **solo nella propria parte**; a IBAN completo il controllo delle cifre (mod 97) dice subito se torna; **prima** di completarlo nessun errore. Il prefisso «IT» è fisso nel box (P1) | decisione del 02/10: feedback mentre si scrive = **solo aiuti**, gli errori a valore completo | `form-boxed.js` · Figma C16 | P |
| Q17 | **requisiti della password** | nessuna lista; i pezzi (`.box-rack` small, `box-grey`, `box-green`, `object-state`) ci sono già nel kit | sotto il campo, **un box rack small del kit per requisito**: grigio con l'icona «da fare», verde con la spunta quando è soddisfatto; si spuntano uno alla volta mentre si scrive; transizione 0,2 s ease-out (spenta con `prefers-reduced-motion`) | riuso della grammatica del kit invece di una lista nuova: «Deve avere» somiglia a ciò che si vede già; testo e icona, non solo colore | `.requisiti` · Figma `requirement_boxed` (todo \| done), C16 | P · A |

### Campo congelato, icone, aiuto

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q18 | **campo congelato** (codice sconto applicato) | `.label-like` + `.form-control-static` esistono per la sola lettura (E4); l'«Applica / Rimuovi» in coda non c'è (D12) | `data-codice-sconto`: «Applica» → «Verifica…» → applicato. Applicato = **niente box**, etichetta `.label-like` e valore `.form-control-static` (`.sconto-applicato`) in verde, **«Rimuovi»** (`.btn-addon-text.sconto-rimuovi`) accanto al valore. «Rimuovi» riporta il campo, vuoto, col focus dentro. Il lettore ha `aria-describedby` su esito e valore | un box promette un campo che si scrive (E4): il codice applicato non si modifica, si toglie. Grammatica del kit (sola lettura + comando) invece di un campo spento | Figma `text-field_boxed` `has-action` (D12), caso ancora da fare · verifica contro `data-codici-validi` (demo) | P · D (fondo azzurro dell'app, M14) |
| Q19 | **cartella del caricamento in testa, cestino in coda** | cartella in **coda** (E3) | cartella in **testa**, indicativa (`aria-hidden`); tutto il box apre la scelta del file. Con un file scelto compare in coda il **cestino «Togli il file»**, comando sul valore (non la ×); annuncio «File tolto» e focus alla scelta del file | in coda la cartella sembra un comando e non lo è (Q21). Il cestino è un comando vero e ha il nome dell'azione | `.input-upload` · Figma C12 | P · A |
| Q20 | **«i» informativa: prove A / B / C** | non c'è | tre prove affiancate sullo stesso campo in fondo al modulo («Prove da decidere»): **A** «i» cliccabile in coda nel box, **B** «i» cliccabile fuori dal box sulla stessa riga, **C** link sotto la nota (`.aiuto-campo` con `aria-expanded` + `.aiuto-testo`). In A e B il clic apre il **popover del KIT HTML attuale** (Bootstrap, sopra la «i»; Esc e clic fuori lo chiudono), in C la spiegazione si apre sotto il campo, nel flusso. **Consiglio C** (D3). M9 (colore della «i», oggi `#1A1C1E` come gli altri comandi) resta aperta | l'aiuto fuori dal box non occupa la coda, che resta ai comandi sul valore | HTML sezione prove · Figma C12 | D |
| Q21 | regola **«a sinistra indica, a destra si clicca»** | il calendario sta sia in testa sia in coda (D3); le icone hanno un colore suo | **in testa** icona di tipo (calendario, orologio, lente, bandiera, carta, cartella, voce scelta): neutra `#5D5E61`/`#1A1C1E`, `aria-hidden`, niente hover né focus, il tocco su tutto il box fa la cosa giusta. **In coda** comandi sul valore (×, occhio, «Applica», freccia dei campi misti, cestino, − e +): icone **`#1A1C1E` come nel KIT HTML attuale** (decisione del 02/10; in scuro bianche; il blu resta alle parole d'azione «Applica», «Elenco» e al focus), hover a disco da 40 (10% su ×, occhio e cestino; 8% su «i» e stepper), focus ring, area 48 × 48, nome accessibile. Fino al 02/10 sera i comandi erano blu `#0047BB`. **Fuori dal box** l'aiuto. Un'icona che è insieme tipo e comando non esiste | chi guarda deve capire senza provare che cosa è cliccabile; i casi limite (icona di stato nell'etichetta, icone nelle voci e nei messaggi) sono indicativi, con testo alternativo | README «Icone nel campo» · guida in Figma ancora da aggiornare | P |

### Stati di caricamento asincrono

Il kit non ha né spinner né skeleton: la grammatica è nuova e minima. **Spinner** 16, tratto 2, traccia `#C6C6C9`, arco `#0047BB`;
**skeleton** `#F0F0F3` (il grigio di superficie del kit) con un'onda lenta; con `prefers-reduced-motion` lo spinner gira più
piano e lo skeleton sta fermo.

| # | caso | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q22 | **interruttore che salva subito** | scatta e basta, nessun segnale di attesa né di errore | **ottimista**: scatta al tocco, nel pomello lo spinner, la nota dice «Salvataggio…»; riuscito, «Salvato» in verde per 2,5 s; fallito, **torna indietro** e sotto «Non siamo riusciti a salvare: riprova». `aria-busy` durante, `aria-invalid` se fallisce | una risposta che arriva dopo non deve far aspettare il tocco, ma l'errore non deve restare nascosto | HTML notifiche · Figma ancora da fare | P · D |
| Q23 | **autocomplete su un servizio** («Cerco…») | niente (nel kit l'autocomplete non c'è) | la lista si apre **subito** con la riga «Cerco gli uffici…» e lo spinner, poi arrivano le voci; annuncio «Ricerca in corso», poi il numero di risultati | l'attesa si vede dove comparirà il risultato | HTML ufficio · Figma ancora da fare | P · A |
| Q24 | **skeleton nel campo** (dati dal profilo) | niente | nel box: etichetta vera, **barra** `#F0F0F3` al posto del valore, niente freccia; non si apre finché non arrivano i dati; la nota dice «Carichiamo i tuoi conti». `aria-busy` e `aria-disabled` | si vede quale campo si sta riempiendo, senza far saltare il layout | HTML conto da addebitare · Figma ancora da fare | P · A |

### Interruttore e focus ring

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q25 | **interruttore 28 × 18** | binario 36 × 16, pomello 20 che sborda dal binario e tocca l'etichetta; testo a 40–44 contro 36 di checkbox e radio (O2) | binario **28 × 14**, pomello **18** (come casella e radio), spunta della checkbox in scala 0,86 centrata **sull'inchiostro**, «−» come la checkbox; testo a 36, riga 28, area 48; da disabilitato e spento anche il bordo del pomello è grigio. Il segno non eredita più il `border-radius: 50%` del pomello (le gambette diventavano una virgola) | accanto a checkbox e radio i tre controlli devono partire alla stessa x e avere lo stesso ritmo; la prova A/B/C sul pomello ha scelto la C | `form-boxed.css` · Figma set `toggle-element-switch_boxed`, `toggle-single-switch_boxed` · O2 aggiornata | D |
| Q26 | **bordo al focus a 2 px ovunque** | campo semplice **3 px** (bordo a 2 + ombra interna 1), box con addon 2, casella OTP **1** (`core.css` annulla l'ombra con `!important`) | **2 px visivi** su campo, tendina, area di testo, data, box con addon, OTP, in ogni esito: bordo 1 + ombra interna 1, il testo non si sposta | rilievo sull'OTP; in Figma era già 2 (`stroke/strong`) | `form-boxed.css` · K3 | P |
| Q27 | **focus ring blu con distacco** | `outline: 3px solid #E47701` attaccato (`core.css:1367`): 2,98:1 sul fondo pagina `#FDFDFD`, 2,78 sul campo, 2,14 sulla navbar gialla, 2,65 sul blu dei bottoni (CENSIMENTO §50) | **`#0047BB`**, 3 px, **distacco 2**, **alone bianco** di 2 px nel distacco (tecnica W3C C40): 7,88:1 sul fondo pagina, 7,5 sul campo, 5,68 sulla navbar; sul blu lavora il bianco (8,02:1). Verificato su 28 fondi di `core.css` (peggiore 3,15). Nei box dei campi **niente alone** (il bordo da 2 px del focus lo disegna già l'ombra). Caselle OTP a 8 px l'una dall'altra | WCAG 1.4.11 e 2.4.13 chiedono 3:1; il distacco tiene il focus ring leggibile come «focus» su chip e scelte già bordate. Va cambiato in tutto il kit o in nessun posto: in Figma la property `Focus Ring` disegna ancora l'arancione | `focus-ring-proposta.css`, foglio a parte ma **sempre caricato** dalla pagina d'esempio e dall'artefatto (dal 02/10 l'interruttore «Focus ring e hover» è tolto: solo la proposta) · C1, L7, M4 rimandano qui | P · A · D |
| Q28 | **hover** dei controlli nuovi o toccati | chip: pieno `#4270E4` (sembra una selezione); campi, tendina, caricamento senza cambiamento; link `#4270E4` 4,21:1 su `#F2F8FF` | solo con `(hover: hover)`: chip non scelta `#F2F8FF` con bordo e testo blu; chip scelta a **scelta multipla** fondo che resta `#0047BB` col testo sottolineato da 2 px, a **scelta singola** (radio, segmentato) nessun hover e cursore normale (fino al 02/10 sera `#1456C0`, che sembrava un secondo stato); ×, calendario e × del messaggio con disco da 40 all'8%; campi e scelte in box con bordo `#909194` → `#5D5E61` (non col focus, non con un esito); manina sul caricamento e sulla tendina. **Per il kit** (`hover-proposta.css`): link con sottolineatura da 3 px, primario `#1456C0` (6,73:1), secondario `#F2F8FF` | l'hover non deve far perdere contrasto né confondersi con focus e selezione (W3C, 1.4.11) | `form-boxed.css`, `hover-proposta.css` | P · A |
| Q29 | **aree di tocco a 48** | comandi nel campo 24 × 24, checkbox e radio alti 28, passo delle scelte 38, titolo → opzioni 16 o 8 | comandi nel campo **48 × 64**, × del messaggio **48 × 48**, checkbox, radio e interruttori alti **48** (larghi quanto l'etichetta), passo fra le scelte **48**, titolo → opzioni **8** | lo standard più severo fra quelli verificati (Material/Android 48 dp; WCAG 2.5.8 chiede 24, 2.5.5 AAA 44) | `form-boxed.css` · Figma ancora da portare nei set (PIANO §6) | P · A |

### Controlli e pattern aggiunti la sera e la notte del 02/10

Integrati nel modulo dai gruppi di `consegna/nuova-ui-moduli/nuovi/` (le `NOTE.md` hanno le misure) e dalla relazione
`ZENIT-PATTERN.md`. Fonti delle righe «regola attuale»: le stesse note, che citano le righe del KIT HTML attuale.

| # | elemento | regola attuale | proposta boxed | perché | dove | tipo |
|---|---|---|---|---|---|---|
| Q30 | **stepper − / +** | non c'è: quantità e importi sono `input type="number"` con le frecce del browser | box da 200 × 66, valore in cifre tabulari al centro, − e + sulla riga del valore (area 48, fuori dal Tab), spinbutton W3C (`aria-valuemin/max/now`, frecce, Home/Fine), campo scrivibile; al limite il comando è grigio e senza hover; l'errore resta col valore scritto, non si corregge in silenzio | GOV.UK sconsiglia `type="number"`; Carbon «Number input» per piccoli aggiustamenti | «Quantità e scelte brevi» · `nuovi/numeri/NOTE.md` §1 | P · A |
| Q31 | **cursore con campo collegato** | `.form-range` solo in vetrina, bolla del valore sopra il pomello, `rangeBar()` che usa il valore come percentuale (giusto solo con 0–100), `datalist` sbagliato su due esempi su tre, focus del pomello arancione `#E47701` (`core.css:1458`; il blocco commentato a `:6377` è un doppione morto) | classe propria (`.cursore-boxed .cursore-range`), parte piena calcolata dallo script, **campo collegato** per il valore preciso al posto della bolla, focus ring sul pomello; restano pomello 24 `#0047BB` e pista sottile | i difetti del kit sono in `CENSIMENTO.md`; il campo collegato è la raccomandazione di Baymard | «Quantità e scelte brevi» · `nuovi/numeri/NOTE.md` §2 | P · A |
| Q32 | **controllo segmentato** | CSS di `.radio-segmented-control-wrapper` e `.ctrl-btn-*` (pillola `#EEF0FF`, raggio 20) senza markup; `ctrl-btn-*` gestore JS senza bersaglio | gruppo di radio con l'aspetto delle chip, 2-3 opzioni su una riga, alto 48; la scelta cambia il campo sotto (Privato → codice fiscale, Azienda → partita IVA) | l'app lo usa già; come radio la semantica è giusta | «Quantità e scelte brevi» · Figma M37 (decisione del gruppo) | P · **D** |
| Q33 | **intervallo di date con un calendario** | «Dal» e «Al» di testo con l'icona del calendario dentro un `<a href="#">` che non apre niente (`bacheca.shtml:119-150`) | Dal e Al scrivibili in cifre (barre automatiche); toccando un box si apre **un** calendario per tutti e due: primo tocco l'inizio, secondo la fine; giorni barrati, limiti; «Al» non prima di «Dal», errore sul campo che sbaglia | il modo principale resta scrivere; il calendario serve quando c'è disponibilità | «Date: periodo e scadenza» · `nuovi/date/NOTE.md` | P · A |
| Q34 | **fascia del periodo e cerchi** | — | fascia `#F2F8FF` alta 36 (32 a xs) **col filo** sopra e sotto `#4270E4` (4,50:1: la sola fascia faceva 1,07:1); estremi cerchio pieno `#0047BB`; hover e fine in anteprima cerchio azzurro col contorno blu da 2; mezza fascia solo se il giorno accanto è nella stessa riga | WCAG 1.4.11: la forma del periodo deve vedersi | README «Calendario del periodo» | P · A |
| Q35 | **calendario del periodo con conferma** (alternativa B) | — | il calendario resta aperto dopo il secondo tocco; «Annulla» e «Conferma» (spento con `aria-disabled` finché manca un estremo); i campi si scrivono solo alla conferma. **Consiglio B per il periodo, A per la data singola** | richiesta dell'utente; la scelta è del gruppo | «Prove da decidere · calendario del periodo, con conferma» | **D** |
| Q36 | **periodo a chip + «Altro periodo»** | — | chip dei periodi più usati; «Altro periodo» apre Dal / Al in cifre **senza calendario** (data che non esiste, dopo oggi, oltre 12 mesi, Al prima di Dal) | chi sceglie un periodo suo sa già le date | «Movimenti da scaricare» | P |
| Q37 | **mese e anno** (scadenza) | non c'è | due box «Mese» e «Anno», mai `type="month"` né un campo unico MM/AA; mese che non esiste e carta scaduta come errori | GOV.UK «Payment card details» | «Date: periodo e scadenza» | P |
| Q38 | **selezione multipla da elenco** | non c'è; l'autocomplete del kit è commentato e a scelta singola | combobox con `aria-multiselectable`, le scelte come chip con la ×, massimo dichiarato; senza script restano le chip a checkbox | quando le opzioni sono troppe per le chip | «Più scelte e codice» · `nuovi/selezione/NOTE.md` | P · A |
| Q39 | **codice via SMS: reinvio, attesa, scadenza** | `.form-otp` a 8 caselle solo in vetrina, nessun reinvio | «Non hai ricevuto il codice? Invialo di nuovo» dopo un'attesa (annunciata una volta, non ogni secondo), codice scaduto e tentativi rimasti come esito + nota; senza script il bottone invia il modulo. Prova: **campo unico** (GOV.UK) accanto alle caselle, senza `maxlength` | GOV.UK «Confirm a phone number» | «Più scelte e codice» | P · **D** (caselle o campo unico) |
| Q40 | **barra di ricerca della pagina** | `.form-searchbar` (`core.css:5118`, 13 pagine): pillola alta 60, raggio 30, bottone tondo blu con lente, etichetta nascosta | box 66 raggio 16, lente in testa, × e «Cerca» testuale in coda, etichetta visibile; quattro varianti in prova (A default, B, C bottone fuori dal box, D sola lente). **Consiglio C** dove la ricerca è il compito della pagina, **A** nei moduli | una sola grammatica di campo nella pagina | «Ricerca e indirizzo», «Prove da decidere · la barra di ricerca» | **D** |
| Q41 | **indirizzo: ricerca + campi** | non c'è un pattern | ricerca dell'indirizzo che compila via, CAP, comune e provincia; «Inseriscilo a mano» sempre possibile; `autocomplete` corretti (la provincia è `address-level1`) | GOV.UK «Addresses» | «Ricerca e indirizzo» | P · A |
| Q42 | **filtri a chip** | filtri a bottoni in un `fieldset role="radiogroup"` (`cerca-mappa.shtml:109`) o in un pannello con «Applica e cerca»; i filtri attivi non si vedono a pannello chiuso | **A** (default): le chip in pagina sono il filtro, sotto il conteggio annunciato e «Azzera filtri»; **B** (prova): pannello «Filtri (n)» con tessere, chip e importo, fuori le chip applicate con la ×. Si applicano subito; la spunta solo sulle chip a scelta multipla | una strada sola, senza dire due volte la stessa cosa | «Ricerca e indirizzo», «Prove da decidere · filtri…» | P · **D** (A o B) |
| Q43 | **scelta non disponibile col motivo** (Zenit) | radio `disabled` grigia senza motivo; nessuna voce spenta nelle tendine | `aria-disabled` (non `disabled`), motivo in un `.tag` del kit neutro collegato con `aria-describedby`; nella tendina le frecce ci passano ma Invio e clic non la scelgono; testi `#5D5E61`, box `#E8E8EB` senza bordo, niente hover | W3C APG: le opzioni spente restano raggiungibili; chi legge deve sapere perché | «Pagamento» · README «Pattern dalla libreria app Zenit» | P · A |
| Q44 | **indirizzi salvati con «Un altro indirizzo»** (Zenit) | non c'è | scelte in box a radio coi badge «Preferito» e «Consigliato» nell'etichetta; l'ultima apre sotto (filetto a sinistra) la ricerca e i campi, spenti finché è chiusa | GOV.UK, risposta che si apre sotto la scelta | «Ricerca e indirizzo» | P · A |
| Q45 | **importo «Da» / «A»** (Zenit) | «Importo minimo» e «massimo» in conti e carte: € prima del numero, `type="number"` con «540.00», nessuna regola fra i due | due box importo (cifre a destra, € dopo, max 200, a capo sotto 144); cifre all'italiana; «A» non sotto «Da», errore sul solo «A» e nel riepilogo | alternativa al cursore a due maniglie (Baymard) | «Ricerca e indirizzo», pannello B | P · A |
| Q46 | **tessere a icona** (Zenit) | `.square-control` solo in vetrina | scelte in box a checkbox in griglia (2 per riga, 3 da 768), icona di tipo, casella con la spunta in alto a destra; primo livello del pannello filtri | non solo il colore dice la scelta | pannello B | P |
| Q47 | **caricamento di più file** | `.dragging-upload` solo in vetrina; icona deformata | area di trascinamento col raggio dei box, «Scegli i file» bottone vero, un box per file (nome, peso, barra, esito, cestino), controlli di formato, peso e numero; icona 62 × 48 come l'immagine del kit | sul telefono non si trascina: resta il bottone | «Documenti e accesso» | P · A |
| Q48 | **prefisso con bandiera** | `select` del prefisso | box del prefisso largo 160: «+353» e «+1268» stanno interi | il prefisso era tagliato («+3…») | «Contatti» | P |
| Q49 | **note solo dove servono** | la nota grigia c'è dove l'autore la scrive | 10 note tolte; restano dove spiegano un formato, uno stato o una differenza dal kit | una nota su ogni campo non si legge più | tutto il modulo | P |
| Q50 | **stacco fra i campi** (prova) | 24 dal `.form-group` (~26 nel kit) | resta **24** finché il gruppo non decide; in prova 24 · 16 · «16 a xs, 24 da sm» (consiglio misto: −588 px sul modulo a 414) | commento in Figma su M0 | «Prove da decidere · stacco…» | **D** |
| Q51 | **icona dell'errore** (prova) | pillola rossa con la × (si confonde con la × che svuota); pillola d'attenzione `#E47701` a 2,8:1 sul box | resta l'attuale finché il gruppo non decide; in prova A (pillola «!»), **B** (icone del kit cerchio, triangolo, spunta: consiglio), C (ottagono); A e C chiederebbero un asset alla library | commento in Figma su M5 | «Prove da decidere · l'icona dell'errore» · `SEGNALAZIONE-LIBRARY.md` §26 | **D** |
| Q52 | **campi su fondi diversi** | i campi stanno su bianco, fondo pagina, motivo, grigio e azzurro (51 pagine, `sonda_fondi_campi.mjs`) | sull'azzurro il bordo scende a `#8A8B8E` (3,2:1; `#909194` fa 2,95); su giallo e blu i campi stanno nel pannello bianco | WCAG 1.4.11 | `fondi-proposta.css`, sezione «Campi su fondi diversi» | P · A |
| Q53 | **tema scuro** | non esiste (nessun `prefers-color-scheme` in `core.css`; `.mode-dark` sono fondi blu di Concept B) | proposta sui colori dell'app: superficie `#252628`, box `#313335`, bordo `#989B9F`, testo bianco, interazione `#EEDC00`, errore `#F2A6A6`, valido `#7DD9A0`, attenzione `#FFB95C`; interruttore «Tema scuro» nella fascia dell'artefatto (ricorda la scelta, segue il sistema). Icone d'esito chiare in attesa della library | richiesta dell'utente; contrasti misurati (axe pulito) | `tema-scuro-proposta.css` · `SEGNALAZIONE-LIBRARY.md` §25 | **D** |
| Q54 | **footer della pagina d'esempio** | footer completo con fascia logo e social e il marchio «Crescere sostenibili» | la riga in fondo del kit (come cerca e assistenza), senza fascia e senza marchio | pagina di prova, non di servizio | `form-boxed.shtml` | P |
| Q55 | **hover accessibili** | nessuna regola del kit è in `@media (hover: hover)` | 51 elementi × 2 temi: etichetta nel box che non ferma il puntatore (`pointer-events: none`), link del riepilogo alti 24, 6 hover portati dentro `(hover: hover)`, niente hover sui comandi dei campi disabilitati | WCAG 1.4.11, 2.5.8 | README «Hover accessibili» | P · A |

## J. Come si rifà la verifica

```
python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
python3 tools/ssi_inline.py /pages/ui-elements-form.shtml __uiform.html
python3 scratchpad/campi-boxati/costruisci.py            # scrive __boxed.css e le tre pagine di prova
python3 scratchpad/campi-boxati/combinazioni.py          # matrice di 256 campi
(cd kit_posteit_current && python3 -m http.server 8077 &)
export NODE_PATH=$(npm root -g)
node scratchpad/campi-boxati/sonda.mjs                   # form-01: misure dei box, etichette, blocchi
node scratchpad/campi-boxati/stress.mjs                  # etichette lunghe 320-1440
node scratchpad/campi-boxati/stress-vetrina.mjs          # vetrina, 37 campi, 4 larghezze + focus da tastiera
SRC=__combo.html node scratchpad/campi-boxati/stress-vetrina.mjs     # combinazioni
ZOOM=1 W=320,640 node scratchpad/campi-boxati/stress-vetrina.mjs     # zoom pagina vero
TESTO=2 W=414,1440 node scratchpad/campi-boxati/stress-vetrina.mjs   # ipotesi: root a 32 px
node scratchpad/campi-boxati/sonda-motion.mjs                        # transizioni, con e senza riduci movimento
node scratchpad/campi-boxati/sonda-placeholder.mjs                   # content=placeholder: .stable + segnaposto
python3 scratchpad/campi-boxati/provino.py [vetrina|vetrina-zoom|vetrina-testo2|combo]
```

I file `__*` nel kit sono temporanei: le sonde li cancellano a fine corsa. Il kit non va committato.

## M. Confronto coi campi dei consulenti (app, 01/10 — commento di Marina: «stabilire le razionali»)

Fonte: file `UI - POLO - Nuovo Conto` (`SIfKRy1bIsBDh6EUelAXR9`), page «input & chips», sezione «Prova preferita»
(`345:99970`): le schermate F24, SCA, «Richiede denaro», la raccolta `Input per orion` (`481:3131`) e i codici sconto
(`556:82382`, colonna scelta col pallino verde). Componente: `draft_input v1`, due set (`310:88399` e `345:100110`, il
secondo in stato d'errore di Figma). Misure lette dai nodi, non dagli screenshot.

**Prima il fatto che conta: la struttura coincide.** Box 66, raggio 16, padding 8/16, etichetta alzata 14/20 sopra
valore 16/24 con stacco 4, nota 14/20 a 8 sotto il box, allineata al bordo: sono le misure della bozza `test-form`
da cui siamo partiti, e le abbiamo tenute. Le differenze stanno quasi tutte in tre punti: **fondamenta** (pesi e colori: l'app ha i suoi token, il web quelli del kit; il carattere, Inter, è lo stesso), **accessibilità** e **casi che il kit ha e l'app no** (o viceversa).

| # | elemento | consulenti (app) | boxed web (WIP) | razionale | tipo |
|---|---|---|---|---|---|
| M1 | colori e pesi del testo | Inter; etichetta `#62656A`; valore Medium `#000000` | Inter (è anche il carattere del kit, `core.css:24`); etichetta `#5D5E61`, valore Regular `#1A1C1E` | il carattere è lo stesso; cambiano pesi e colori, che vengono dai token: il web usa quelli del kit, l'app i suoi. Non è una scelta del campo | K |
| M2 | fondo del box | `#F9F9FA` (`card-ticket/neutral/top`) | `#F5F5F7` (`color/neutral/97`), dal 02/10 `#F7F7F9` (`color/neutral/98`, Q1) | stessa idea, palette diverse. Tutti e due quasi invisibili sul bianco (1,05 e 1,1:1): il campo lo disegna il bordo | K |
| M3 | bordo a riposo | `#989B9F`, 1 px (il primo set aveva `#CACCCE`) | `#909194`, 1 px | `#989B9F` fa **2,79:1** sul bianco e 2,65 sul fondo: **non passa WCAG 1.4.11** (3:1). `#909194` è il bordo della `.form-control` del kit e fa 3,15 | **A** |
| M4 | focus | bordo blu `#0047BB` da **1 px**, etichetta **blu** | bordo blu da **2 px visivi** (1 + ombra interna), etichetta neutra, focus ring arancio 3 px da tastiera | il kit al focus ingrossa il bordo (1 → 2) e mette il focus ring `#E47701` (`core.css:1437`): sul web serve chi naviga da tastiera. Con 1 px il focus è solo un cambio di colore (WCAG 1.4.1). Etichetta blu: nel kit al focus non cambia colore | **A** · K |
| M5 | errore | bordo rosso 1 px, etichetta e nota rosse, icona errore in coda | bordo rosso 2 px visivi, etichetta rossa, **nota grigia**, icona di stato **nell'etichetta** (kit) | spessore come M4. L'icona: nel kit lo stato sta nell'etichetta; la coda resta alla «i» e ai comandi (D3). La nota: nel kit il rosso va su `.help-block` e `.control-label`, non sulla `.note` (`core.css:5026`) | K · A |
| M6 | attenzione e valido | non disegnati | bordo arancio / verde, etichetta `#A85700` in attenzione (B7, deciso il 02/10) | sono stati del kit (`has-warning`, `has-success`): esistono già nelle pagine | K |
| M7 | disabilitato | non disegnato | tratteggio 1 px `#C6C6C9` | stato del kit | K |
| M8 | etichetta a riposo | **Medium** 16/24 | Regular 16/24 | nel kit l'etichetta non cambia peso salendo; cambiarlo vuol dire due pesi per lo stesso testo durante la salita animata (K1) | K |
| M9 | icona in testa · in coda | segnaposto grigio in testa (stacco 16), «i» **blu** in coda | **da decidere con le prove A/B/C** (02/10 sera): «i» dentro il box, fuori dal box, link sotto la nota; consiglio C (C12) | il colore della «i» dipende dalla prova scelta; oggi `#1A1C1E` come tutti i comandi nel box (02/10) | **D** |
| M10 | tendina (select) | freccia **blu** `#0047BB` | freccia 24 `#1A1C1E` | nel kit la freccia è `007a-expand-more-m.svg`, `#1A1C1E` (`core.css:5103`); blu = interattivo solo se lo diventa per tutto il kit | **D** |
| M11 | prefisso a tendina (+39) | «+39 ⌄» grigio dentro lo stesso box del numero, nessun separatore, stacco 10 | **due box**: tendina «Prefisso» (140) e «Numero», ognuno con etichetta e focus, legenda sopra (01/10, regola dell’utente: ciò che si sceglie ha il suo box) | un box è un controllo: due controlli in un box hanno focus ambiguo, area di tocco piccola per la tendina, un’etichetta per due valori (GOV.UK Date input; WCAG 2.5.8, 3.3.2) | D |
| M12 | importo | «10,00 €» come un valore unico, € dopo la cifra | **due casi** (01/10, distinzione dell’utente). *Centesimi fissi* (arrotondamento forzato): «,00» a 14 nel grigio dell’etichetta, non modificabile, attaccato alla cifra, € dopo, la nota lo dice. *Centesimi da scrivere*: un campo solo (`type="text"`, `inputmode="decimal"`), formattato a due decimali all’uscita; se il kit tiene i due input, **due box** con la loro etichetta, virgola fra i due, € dopo i centesimi. Sempre: **€ dopo la cifra**, campo corto, cifre a destra | in italiano € dopo la cifra (Manuale interistituzionale UE §7.3.3); campo corto + cifre a destra = «,00» ed € attaccati alla cifra col solo CSS (un «,00» che segue la cifra a sinistra chiede JS o `field-sizing`, Baseline solo da giugno 2026); il grigio dice «non lo scrivi tu» ma da solo non basta (WCAG 1.4.1, 3.3.2); NN/g Sherwin 2014 sul grigio scambiato per valore | D |
| M13 | OTP | caselle **44 × 54**, raggio **8**, stacco **16**, margini 24 | caselle fino a **48 × 66**, raggio **16**, stacco **4** | (a) 66 = altezza degli altri campi, così OTP e campi stanno in riga (G1); (b) con stacco 16 e caselle da 44, **8 caselle non entrano nemmeno a 414** (464 contro 366) e 6 non entrano a 320 (344 contro 272): il kit usa codici da 6 e da 8; (c) raggio 16 come il box (preferenza di Marina: caselle tutte uguali) | **A** · K |
| M14 | codice sconto con «Applica / Rimuovi» | bottone testuale in coda; stato validato con **solo il fondo azzurro** `#F2F8FF`, senza bordo né spunta (la spunta verde c’è solo nella loro versione a filetto); in errore anche loro mettono «Rimuovi» | ✓ **fatto (01/10)**: `has-action` (D12), applicato = esito valid, sbagliato = esito error | il bottone in coda ora c'è; il fondo azzurro sarebbe un quinto esito che il kit non ha: resta da decidere | **D** |
| M15 | tema scuro | c'è (esempi dark) | no | il kit web non ha un tema scuro | K |

**Tipo**: K = lo decide il kit (fondamenta o comportamento già presenti), A = accessibilità misurata, D = decisione del
gruppo di design. Contrasti calcolati con la formula WCAG 2.x sugli esadecimali letti dai nodi.

**Da portare alla chiamata con Marina**: M9 (con le prove A/B/C), M10, M11, M12, M14 (le cinque D). M3, M4 e M13 non sono gusto: con i
valori dell'app il campo web non passa 1.4.11 o non contiene i codici da 8 cifre del kit.

In Figma: tavola `confronto · campi dei consulenti` nella page WIP (01/10), una sezione per voce con la replica del campo
dell'app accanto all'istanza boxed, zoom ×4 su bordo e focus, OTP a 6 e 8 caselle.

## N. Selettore boxed (01/10, asset dei consulenti «draft_chips»)

| # | elemento | regola attuale | app (consulenti) | proposta boxed | perché | tipo |
|---|---|---|---|---|---|---|
| N1 | che cos'è | chip `.switch` in `.container-switch`, input radio o checkbox vero (`core.css:5818-5915`) | `draft_chips`, stessa resa per scelta unica e multipla | le chip del kit con un modificatore `.switch-boxed` | il componente c'è già: cambia la misura, non il controllo | P |
| N2 | misura | alta 35, pillola, 14/29 semibold, padding 2/20 | alta 48, raggio 8, 16/24, padding 12/16 | **48, raggio 8, 16/24**, padding 11/15 + bordo 1 | area di tocco e ritmo dei campi boxed | P |
| N3 | a riposo | bianca, bordo e testo `#0047BB` | fondo `#F2F8FF`, **nessun bordo**, testo nero | quella del kit | il fondo azzurro sul bianco fa 1,05:1: la chip non si vede come controllo (1.4.11) | A |
| N4 | scelta | blu piena, testo bianco; checkbox con la spunta (a sinistra o `.switch-right`) | bordo e testo blu + **×**, anche sulla multipla | quella del kit; spunta sulla multipla; la × solo sulla risposta di una domanda chiusa (N9) | la spunta dice «se ne prendono più d'una»; la × ha un significato solo se annulla una risposta | A · K |
| N5 | a capo | `list-inline-basic`: 12,5 fra le chip (4 + 4 + lo spazio inline), 13 fra le righe | 8 e 8 | **8 e 8** (flex con `gap`) | misurato: con `display: flex` sparisce lo spazio di riga sotto la chip | P |
| N6 | opzione lunga | etichetta mai a capo (`nowrap`) | va su più righe (72 di altezza) | **scelte in box** (`.box-rack` › `.form-check.form-boxed`, `toggle-boxed-group`) per tutta la domanda | una chip su più righe non è più una chip; le scelte in box reggono testo e descrizione | **D** |
| N7 | focus | focus ring `#E47701` 3 px da tastiera sulla `.lever` | — | invariato; in Figma `Focus Ring` | — | K |
| N8 | Figma | `button-group-chip` (riga che scorre), `-single`, `-multiple` | — | `button-group-chip_boxed` (Selection, slot Items che va a capo), `-single_boxed`, `-multiple_boxed`: stessi nomi di property | parallelo coi set della libreria | P |

| N9 | quando la domanda si chiude | — (il kit non ha domande concatenate) | flusso QAV: la scelta unica si chiude sulla risposta con la ×, le altre opzioni spariscono, sotto compare la domanda che ne dipende; la multipla resta aperta con la × su ogni scelta; Sì/No restano due box affiancati con la spunta nell'angolo. **La regola non è scritta e i disegni non la seguono sempre**: «Vivo da solo/a · Convivo» è binaria ma si chiude; la × sta ora in riga ora nell'angolo; una scelta unica con tre risposte e la × insieme | **binaria** (due opzioni) = due box affiancati, sempre aperti; **unica fra tre o più** = si chiude sulla risposta con la × (`has-close`); **multipla** = sempre aperta, con la spunta, niente × | vedi sotto | **D** · A |

Misure: `sonda-chip.mjs` (kit), verifica del modificatore a 360 e 414: 48 · 8 · 8, spunta a 15 dal bordo.

**N9 — il meccanismo, per intero** (proposta, da validare col gruppo di design; tavola di confronto, M22). **Dal 02/10 è anche in HTML**: `fieldset[data-chiudi-risposta][data-dipende]`, chip scelta con la ×, frecce che non chiudono (M17 + M22 uniti); il messaggio del piccolo senza × è in Q12:

1. *Binaria* (esattamente due opzioni, una risposta: Sì/No, Vivo da solo/a · Convivo): due box affiancati
   50/50 (`toggle-boxed-group`, `.box-rack` › `.form-check.form-boxed`), sempre aperti; la scelta ha il bordo
   blu e il punto del radio; si cambia toccando l'altro. Mai ×, mai chiusura: chiudere non risparmia spazio
   (sta su una riga) e l'altra opzione serve a capire la domanda.
2. *Unica fra tre o più opzioni*: chip. Al tocco la domanda si chiude: resta la chip scelta con la ×
   (`has-close`), le altre spariscono, sotto compare la domanda che ne dipende. La × **annulla** la
   risposta: tornano tutte le opzioni senza scelta, le domande che ne dipendevano spariscono e si svuotano.
3. *Multipla*: chip, sempre aperta (si sta ancora scegliendo); ogni scelta con la spunta, si toglie
   toccandola di nuovo. Niente ×: la × è riservata alla risposta chiusa.

Sul web, in più:
- **tastiera**: in un gruppo di radio le frecce spostano *e* selezionano; se la domanda si chiudesse al
  `change`, la prima freccia la chiuderebbe. Si chiude al clic, al tocco o con Spazio, mai con le frecce;
- **focus**: chiusa la domanda resta sulla risposta; riaperta, va sulla prima opzione;
- **lettore di schermo**: la risposta chiusa resta dentro il `fieldset` con la domanda come `legend`; la ×
  è un `button` «Annulla risposta: <valore>»; le opzioni nascoste sono tolte (`hidden`), non trasparenti;
  la domanda nuova si annuncia (`aria-live="polite"`);
- **WCAG 3.2.2**: mostrare la domanda successiva sotto è un cambio di contenuto, non di contesto, finché
  il focus non si sposta da solo e la pagina non scorre (interpretazione);
- tornando indietro, le domande già risposte si mostrano chiuse.

**Da decidere** (D): se sul web la chiusura vale sempre o solo nei questionari a domande concatenate
(dove tiene corta la pagina); in un modulo con una domanda sola le opzioni possono restare aperte.

## O. Altri controlli di modulo, app ⇄ kit (01/10)

| # | controllo | app | kit | consiglio | tipo |
|---|---|---|---|---|---|
| O1 | checkbox e radio | casella 16 in un'icona 24, tratto grigio `#62656A` da 1,5 e raggio 2, piena blu con la spunta bianca da accesa, riga 48; **nell'app il radio non c'è** (nel file solo quello della «Prova Web COM»: cerchio 16 col filo blu, punto 6) | casella 18 blu, riga 28 + 8, etichetta cliccabile | tenere il kit; nice to have: riga a 48 nei moduli boxed | K · nice |
| O2 | interruttore | traccia 34×14 **al 40% di opacità** (grigia da spenta, azzurra da accesa), pomello 20 con ombra, da acceso blu con la spunta bianca | binario 36×16, pomello 20, stati del kit | tenere il kit; nei moduli checkbox per ciò che si conferma, interruttore per ciò che vale subito | K | **Accanto a checkbox e radio** (01/10, rilievo dell’utente): testo dello switch a 45 in Figma e 40 nel kit, di checkbox e radio a 36; righe 32 contro 28; nel kit il pomello (20) sborda dal binario (16) e tocca l’etichetta. Proposta (01/10, dopo la prova dell’utente con lo switch rimpicciolito): switch con controllo largo 28 (binario 28×12, pomello 16; **dal 02/10 binario 28×14 e pomello 18, la proposta C: Q25**) centrato sull’asse della casella da 18, testo a 36 per tutti e tre, 8 fra pomello ed etichetta, riga 28 — set `toggle-element-switch_boxed` e `toggle-single-switch_boxed` in WIP (colori del kit verificati, icone del pomello in proporzione: spunta 70%, «−» 50%), i due switch di M19 puntati lì, libreria non toccata; prova A/B pomello 16 contro 18 (`prova · pomello 16 o 18`); da decidere se vale ovunque o solo nelle pile miste. Consiglio: switch e checkbox non nella stessa pila (checkbox per ciò che si conferma, NN/g Kendrick 2018); se capita, lo switch in un gruppo suo; nel kit 8 fra pomello ed etichetta (testo a 44) e riga 28. Misura: `kit-switch-check-radio.png`, tavola M19.
| O3 | messaggio | raggio 16, padding 16, fondo tinto senza bordo, titolo e testo 14/20, × per chiudere | il gemello è il **grande** (`box-messages-large` + `box-messages-dismiss`): titolo 20/30 Semi Bold, testo 16/24, rientro 56 per lato (icona a sinistra, × a destra), bordo e fondo dell’esito, raggio **8** (il 6,4 scritto prima era il quadratino dell’icona del messaggio piccolo, non il messaggio); il **medio** ha la × ma non il titolo (01/10: la tavola confrontava prima col piccolo, poi col medio — rilievi dell’utente). In Figma il titolo del grande non è una property | tenere il kit; da decidere il rientro 56 in colonne strette e il raggio 16 accanto ai campi. **Dal 02/10**: il medio ha la × (`box-messages-dismiss`, hover tinto dallo stato), il piccolo no (Q12, Q13) | K · nice |
| O4 | bottone in fondo | 48, pillola, barra fissa | `button-solid` 52, pillola, a tutta larghezza a xs | tenere il kit; niente barra fissa (al 400% coprirebbe i campi) | K |

**Piano degli interventi**: principale / necessariamente correlati / nice to have, in testa alla tavola di
confronto e in `docs/campi-boxati-adeguamento-kit.md` §0.


## P. Casistiche dei campi e altre decisioni (01/10)

Tavola Figma `casistiche · campi di modulo` (page WIP): ogni casistica con quando, come, perché, accessibilità, fattibilità
e fonti con link. Regola generale proposta: **ciò che si scrive o si sceglie ha il suo box; ciò che è fisso sta dentro il
box, nel grigio dell’etichetta.**

| # | casistica | proposta | fonti |
|---|---|---|---|
| P1 | prefisso e suffisso **fissi** (IT dell’IBAN, %, mesi, €) | nel box, grigio dell’etichetta (#5D5E61), stesso corpo; numeri in campo corto e cifre a destra | GOV.UK Text input; WCAG 1.4.1; Manuale UE §7.3.3 |
| P2 | prefisso e suffisso **compilabili** (+39, unità di una durata, centesimi) | un box per controllo, sulla stessa riga, legenda sopra | GOV.UK Date input; WCAG 2.5.8, 3.3.2 |
| P3 | **date e ore** | data che si conosce: tre box, niente calendario · data con solo min/max: `type="date"` di sistema · data con giorni non disponibili: chip se poche, calendario nostro se molte (pattern W3C date picker dialog) · periodo libero: chip di periodi + due date di sistema · periodo con disponibilità: calendario nostro con intervallo · mese/anno: due box, mai `type="month"` · ora: fasce a chip; `type="time"` solo se libera · data e ora: due controlli | GOV.UK Dates pattern e Date input; NN/g Li 2017; W3C APG Date Picker Dialog (non pronto per la produzione); caniuse; MDN `month`, `date`, `autocomplete` |
| P4 | **allineamento del valore** | a sinistra sempre; a destra solo importi e quantità, solo in campo corto; mai a destra in un campo largo | W3C Low Vision Needs §3.6.2 (vicinanza etichetta–valore); GOV.UK Text input; UX Patterns e Orbeon (convenzione, non norma) |
| P5 | **autocomplete** (combobox) | campo boxed + lista sotto, corrispondenza in grassetto, voce attiva campita, «nessun risultato»; base: accessible-autocomplete di GOV.UK già nel kit (esempio commentato), anche su una select vera | W3C APG Combobox; alphagov/accessible-autocomplete; WCAG 4.1.3, 1.3.5 |
| P6 | password, ricerca, cancella, contatore, verifica in corso, codici e formati, quantità, slider | tabella C6 della tavola | GOV.UK Password input, Character count, Text input; MDN autocomplete; WCAG 1.3.5, 4.1.3, 2.5.7 |
| P7 | modulo intero | «(facoltativo)», riepilogo errori, validare all’invio, autocomplete/inputmode ovunque, niente `type="number"`, bottone d’invio sempre attivo | GOV.UK Question pages, Error summary, Validation, Text input, Button; WCAG 1.3.5, 3.3.1 |
| P8 | **disabilitato** (M23) | prima la sola lettura se il valore serve; se serve un campo spento: fondo pieno senza bordo, testi #909194, nota che dice come sbloccarlo. Il tratteggio del kit è accettabile ma nel box sembra un’area di caricamento | Carbon Disabled states e Read-only states; GOV.UK Button; WCAG 1.4.11 |

**Kit, verificato (01/10)**: nessun campo ha `autocomplete` né `inputmode`; `type="number"` su 19 campi; la data è un campo
di testo con l’icona del calendario, che su telefono diventa `type="date"` e su desktop non apre niente; l’autocomplete esiste
solo come esempio commentato; nessun segno per i facoltativi, nessun riepilogo degli errori. Nel kit il «,00» fisso non
esiste: i centesimi sono sempre un secondo input.

**Motion, fotogrammi reali** (`sonda-motion-fotogrammi.mjs`, tavola `motion · fotogrammi dal browser`, GIF in
`scatti/motion/`): etichetta 200 ms ease-out, bordo 150 ms. Difetto trovato e corretto nel foglio: sui box con addon
il focus ring arancio compariva anche al clic (per un campo di testo `:focus-visible` è vero anche col mouse); ora la regola del
box esclude `.focus-mouse`, come fa il kit.

### P-bis. Raggio, switch e glifi (01/10, sera)

**Raggio 8 o 16 — tavola `raggio · 8 o 16 nel modulo` in WIP** (quattro pannelli: regola attuale, proposta attuale, tutto il
modulo a 16, tutto a 8). Fatti: nel kit (censimento DOM 51 pagine × 4 larghezze, `scratchpad/radius/`) 8 è il raggio di
pannelli, card, messaggi, modali, `box-frame`, scelte in box (`.box-rack .form-boxed`, 0.5rem) — ~2 600 nodi dipinti
per larghezza su 49 pagine; i campi sono a 0, i bottoni a pillola, i piccoli a 10, frecce e addon a 4. Nel CSS l’8 è
scritto a mano in circa 100–127 regole, non c’è una variabile. Valutazione: la coerenza che serve è **per ruolo**, non un
numero unico (NN/g, Harley 2020, similarità; Material 3 usa una scala per dimensione). Se il 16 va nel kit: obbligatori
tutti i controlli che si compilano (testo, tendina, area di testo, OTP, prefisso, centesimi, caricamento), consigliate
le scelte in box; restano a 8 pannelli, card, modali e messaggi. Il campo a 16 dentro un pannello a 8 non viola la
regola dei raggi concentrici: col padding 16–24 più grande del raggio, il raggio interno «concentrico» sarebbe 0.
Consiglio: 16 su tutti i controlli del modulo, scelte in box comprese; alternativa: tutto a 8.

**Switch nella colonna di checkbox e radio** — set `toggle-element-switch_boxed` e `toggle-single-switch_boxed` in WIP;
prova `prova · pomello 16 o 18` con la colonna «regola attuale»: A pomello 16 (applicata), B pomello 18 come casella e radio,
**C = B con lo stesso glifo della checkbox** (spunta 9,3 × 6,3 tratto 2, «−» 8 tratto 2). Nel kit i due glifi sono
diversi: la checkbox disegna la spunta in CSS (bordi da 2 px), lo switch usa l’icona `010a-check-m` più sottile, e il
«−» da 8 si legge appena. Consiglio C. M19 ha ora il pannello «regola attuale» sopra quello della nuova UI.

**Regola dell’utente (01/10): per ogni cosa che cambia rispetto al KIT HTML, il confronto visivo col kit così com’è.**

